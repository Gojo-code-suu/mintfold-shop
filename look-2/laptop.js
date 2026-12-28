(()=>{var Hl=0,wo=1,Gl=2;var Ao=1,Wl=2,ze=3,pn=0,Ee=1,Ve=2,_n=0,Xn=1,Co=2,Ro=3,Io=4,Xl=5,Cn=100,ql=101,Yl=102,Zl=103,Jl=104,$l=200,Kl=201,Ql=202,jl=203,lr=204,cr=205,tc=206,ec=207,nc=208,ic=209,sc=210,rc=211,ac=212,oc=213,lc=214,Vr=0,kr=1,Hr=2,qn=3,Gr=4,Wr=5,Xr=6,qr=7,Po=0,cc=1,hc=2,xn=0,uc=1,dc=2,fc=3,Yr=4,pc=5,mc=6,gc=7;var Lo=300,jn=301,ti=302,Zr=303,Jr=304,ws=306,hr=1e3,An=1001,ur=1002,Re=1003,_c=1004;var As=1005;var Ye=1006,$r=1007;var Fn=1008;var $e=1009,Do=1010,Uo=1011,Di=1012,Kr=1013,On=1014,Ke=1015,Ui=1016,Qr=1017,jr=1018,Ni=1020,No=35902,Fo=35899,Oo=1021,Bo=1022,ke=1023,Si=1026,Fi=1027,ta=1028,ea=1029,zo=1030,na=1031;var ia=1033,Cs=33776,Rs=33777,Is=33778,Ps=33779,sa=35840,ra=35841,aa=35842,oa=35843,la=36196,ca=37492,ha=37496,ua=37808,da=37809,fa=37810,pa=37811,ma=37812,ga=37813,_a=37814,xa=37815,va=37816,ya=37817,Ma=37818,Sa=37819,ba=37820,Ta=37821,Ea=36492,wa=36494,Aa=36495,Ca=36283,Ra=36284,Ia=36285,Pa=36286;var ts=2300,dr=2301,ar=2302,po=2400,mo=2401,go=2402;var xc=3200,vc=3201;var Vo=0,yc=1,vn="",Me="srgb",Yn="srgb-linear",es="linear",Qt="srgb";var Wn=7680;var _o=519,Mc=512,Sc=513,bc=514,ko=515,Tc=516,Ec=517,wc=518,Ac=519,xo=35044;var Ho="300 es",qe=2e3,ns=2001;var mn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},ge=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Va=Math.PI/180,fr=180/Math.PI;function Oi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ge[i&255]+ge[i>>8&255]+ge[i>>16&255]+ge[i>>24&255]+"-"+ge[t&255]+ge[t>>8&255]+"-"+ge[t>>16&15|64]+ge[t>>24&255]+"-"+ge[e&63|128]+ge[e>>8&255]+"-"+ge[e>>16&255]+ge[e>>24&255]+ge[n&255]+ge[n>>8&255]+ge[n>>16&255]+ge[n>>24&255]).toLowerCase()}function Gt(i,t,e){return Math.max(t,Math.min(e,i))}function vh(i,t){return(i%t+t)%t}function ka(i,t,e){return(1-e)*i+e*t}function Wi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ae(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var dt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Gt(this.x,t.x,e.x),this.y=Gt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Gt(this.x,t,e),this.y=Gt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Gt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Gt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},gn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],p=r[a+0],f=r[a+1],g=r[a+2],v=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=p,t[e+1]=f,t[e+2]=g,t[e+3]=v;return}if(u!==v||c!==p||l!==f||h!==g){let m=1-o,d=c*p+l*f+h*g+u*v,E=d>=0?1:-1,T=1-d*d;if(T>Number.EPSILON){let R=Math.sqrt(T),C=Math.atan2(R,d*E);m=Math.sin(m*C)/R,o=Math.sin(o*C)/R}let M=o*E;if(c=c*m+p*M,l=l*m+f*M,h=h*m+g*M,u=u*m+v*M,m===1-o){let R=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=R,l*=R,h*=R,u*=R}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],p=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+h*u+c*f-l*p,t[e+1]=c*g+h*p+l*u-o*f,t[e+2]=l*g+h*f+o*p-c*u,t[e+3]=h*g-o*u-c*p-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),p=c(n/2),f=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=p*h*u+l*f*g,this._y=l*f*u-p*h*g,this._z=l*h*g+p*f*u,this._w=l*h*u-p*f*g;break;case"YXZ":this._x=p*h*u+l*f*g,this._y=l*f*u-p*h*g,this._z=l*h*g-p*f*u,this._w=l*h*u+p*f*g;break;case"ZXY":this._x=p*h*u-l*f*g,this._y=l*f*u+p*h*g,this._z=l*h*g+p*f*u,this._w=l*h*u-p*f*g;break;case"ZYX":this._x=p*h*u-l*f*g,this._y=l*f*u+p*h*g,this._z=l*h*g-p*f*u,this._w=l*h*u+p*f*g;break;case"YZX":this._x=p*h*u+l*f*g,this._y=l*f*u+p*h*g,this._z=l*h*g-p*f*u,this._w=l*h*u-p*f*g;break;case"XZY":this._x=p*h*u-l*f*g,this._y=l*f*u-p*h*g,this._z=l*h*g+p*f*u,this._w=l*h*u+p*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],p=n+o+u;if(p>0){let f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Gt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-e)*h)/l,p=Math.sin(e*h)/l;return this._w=a*u+this._w*p,this._x=n*u+this._x*p,this._y=s*u+this._y*p,this._z=r*u+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(_l.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(_l.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Gt(this.x,t.x,e.x),this.y=Gt(this.y,t.y,e.y),this.z=Gt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Gt(this.x,t,e),this.y=Gt(this.y,t,e),this.z=Gt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Gt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ha.copy(this).projectOnVector(t),this.sub(Ha)}reflect(t){return this.sub(Ha.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Gt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ha=new L,_l=new gn,zt=class i{constructor(t,e,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],p=n[2],f=n[5],g=n[8],v=s[0],m=s[3],d=s[6],E=s[1],T=s[4],M=s[7],R=s[2],C=s[5],I=s[8];return r[0]=a*v+o*E+c*R,r[3]=a*m+o*T+c*C,r[6]=a*d+o*M+c*I,r[1]=l*v+h*E+u*R,r[4]=l*m+h*T+u*C,r[7]=l*d+h*M+u*I,r[2]=p*v+f*E+g*R,r[5]=p*m+f*T+g*C,r[8]=p*d+f*M+g*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,p=o*c-h*r,f=l*r-a*c,g=e*u+n*p+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=u*v,t[1]=(s*l-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=p*v,t[4]=(h*e-s*c)*v,t[5]=(s*r-o*e)*v,t[6]=f*v,t[7]=(n*c-l*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Ga.makeScale(t,e)),this}rotate(t){return this.premultiply(Ga.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ga.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ga=new zt;function Go(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function bi(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Cc(){let i=bi("canvas");return i.style.display="block",i}var xl={};function Ti(i){i in xl||(xl[i]=!0,console.warn(i))}function Rc(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var vl=new zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yl=new zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function yh(){let i={enabled:!0,workingColorSpace:Yn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Qt&&(s.r=fn(s.r),s.g=fn(s.g),s.b=fn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Qt&&(s.r=Mi(s.r),s.g=Mi(s.g),s.b=Mi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===vn?es:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ti("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ti("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Yn]:{primaries:t,whitePoint:n,transfer:es,toXYZ:vl,fromXYZ:yl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Me},outputColorSpaceConfig:{drawingBufferColorSpace:Me}},[Me]:{primaries:t,whitePoint:n,transfer:Qt,toXYZ:vl,fromXYZ:yl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Me}}}),i}var Zt=yh();function fn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Mi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var oi,pr=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{oi===void 0&&(oi=bi("canvas")),oi.width=t.width,oi.height=t.height;let s=oi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=oi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=bi("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=fn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(fn(e[n]/255)*255):e[n]=fn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Mh=0,Ei=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Mh++}),this.uuid=Oi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Wa(s[a].image)):r.push(Wa(s[a]))}else r=Wa(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Wa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?pr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Sh=0,Xa=new L,be=class i extends mn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=An,s=An,r=Ye,a=Fn,o=ke,c=$e,l=i.DEFAULT_ANISOTROPY,h=vn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sh++}),this.uuid=Oi(),this.name="",this.source=new Ei(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Xa).x}get height(){return this.source.getSize(Xa).y}get depth(){return this.source.getSize(Xa).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Lo)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case hr:t.x=t.x-Math.floor(t.x);break;case An:t.x=t.x<0?0:1;break;case ur:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case hr:t.y=t.y-Math.floor(t.y);break;case An:t.y=t.y<0?0:1;break;case ur:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};be.DEFAULT_IMAGE=null;be.DEFAULT_MAPPING=Lo;be.DEFAULT_ANISOTROPY=1;var ce=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],p=c[1],f=c[5],g=c[9],v=c[2],m=c[6],d=c[10];if(Math.abs(h-p)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(l+1)/2,M=(f+1)/2,R=(d+1)/2,C=(h+p)/4,I=(u+v)/4,F=(g+m)/4;return T>M&&T>R?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=C/n,r=I/n):M>R?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=C/s,r=F/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=I/r,s=F/r),this.set(n,s,r,e),this}let E=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(p-h)*(p-h));return Math.abs(E)<.001&&(E=1),this.x=(m-g)/E,this.y=(u-v)/E,this.z=(p-h)/E,this.w=Math.acos((l+f+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Gt(this.x,t.x,e.x),this.y=Gt(this.y,t.y,e.y),this.z=Gt(this.z,t.z,e.z),this.w=Gt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Gt(this.x,t,e),this.y=Gt(this.y,t,e),this.z=Gt(this.z,t,e),this.w=Gt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Gt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},mr=class extends mn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ye,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ce(0,0,t,e),this.scissorTest=!1,this.viewport=new ce(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new be(s);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Ye,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ei(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},nn=class extends mr{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},is=class extends be{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Re,this.minFilter=Re,this.wrapR=An,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var gr=class extends be{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Re,this.minFilter=Re,this.wrapR=An,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var sn=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ge.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ge.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ge.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ge):Ge.fromBufferAttribute(r,a),Ge.applyMatrix4(t.matrixWorld),this.expandByPoint(Ge);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Bs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Bs.copy(n.boundingBox)),Bs.applyMatrix4(t.matrixWorld),this.union(Bs)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ge),Ge.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Xi),zs.subVectors(this.max,Xi),li.subVectors(t.a,Xi),ci.subVectors(t.b,Xi),hi.subVectors(t.c,Xi),yn.subVectors(ci,li),Mn.subVectors(hi,ci),Vn.subVectors(li,hi);let e=[0,-yn.z,yn.y,0,-Mn.z,Mn.y,0,-Vn.z,Vn.y,yn.z,0,-yn.x,Mn.z,0,-Mn.x,Vn.z,0,-Vn.x,-yn.y,yn.x,0,-Mn.y,Mn.x,0,-Vn.y,Vn.x,0];return!qa(e,li,ci,hi,zs)||(e=[1,0,0,0,1,0,0,0,1],!qa(e,li,ci,hi,zs))?!1:(Vs.crossVectors(yn,Mn),e=[Vs.x,Vs.y,Vs.z],qa(e,li,ci,hi,zs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ge).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ge).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ln[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ln[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ln[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ln[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ln[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ln[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ln[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ln[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ln),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ln=[new L,new L,new L,new L,new L,new L,new L,new L],Ge=new L,Bs=new sn,li=new L,ci=new L,hi=new L,yn=new L,Mn=new L,Vn=new L,Xi=new L,zs=new L,Vs=new L,kn=new L;function qa(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){kn.fromArray(i,r);let o=s.x*Math.abs(kn.x)+s.y*Math.abs(kn.y)+s.z*Math.abs(kn.z),c=t.dot(kn),l=e.dot(kn),h=n.dot(kn);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var bh=new sn,qi=new L,Ya=new L,Rn=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):bh.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;qi.subVectors(t,this.center);let e=qi.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(qi,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ya.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(qi.copy(t.center).add(Ya)),this.expandByPoint(qi.copy(t.center).sub(Ya))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},cn=new L,Za=new L,ks=new L,Sn=new L,Ja=new L,Hs=new L,$a=new L,_r=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,cn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=cn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(cn.copy(this.origin).addScaledVector(this.direction,e),cn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Za.copy(t).add(e).multiplyScalar(.5),ks.copy(e).sub(t).normalize(),Sn.copy(this.origin).sub(Za);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ks),o=Sn.dot(this.direction),c=-Sn.dot(ks),l=Sn.lengthSq(),h=Math.abs(1-a*a),u,p,f,g;if(h>0)if(u=a*c-o,p=a*o-c,g=r*h,u>=0)if(p>=-g)if(p<=g){let v=1/h;u*=v,p*=v,f=u*(u+a*p+2*o)+p*(a*u+p+2*c)+l}else p=r,u=Math.max(0,-(a*p+o)),f=-u*u+p*(p+2*c)+l;else p=-r,u=Math.max(0,-(a*p+o)),f=-u*u+p*(p+2*c)+l;else p<=-g?(u=Math.max(0,-(-a*r+o)),p=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+p*(p+2*c)+l):p<=g?(u=0,p=Math.min(Math.max(-r,-c),r),f=p*(p+2*c)+l):(u=Math.max(0,-(a*r+o)),p=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+p*(p+2*c)+l);else p=a>0?-r:r,u=Math.max(0,-(a*p+o)),f=-u*u+p*(p+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Za).addScaledVector(ks,p),f}intersectSphere(t,e){cn.subVectors(t.center,this.origin);let n=cn.dot(this.direction),s=cn.dot(cn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return l>=0?(n=(t.min.x-p.x)*l,s=(t.max.x-p.x)*l):(n=(t.max.x-p.x)*l,s=(t.min.x-p.x)*l),h>=0?(r=(t.min.y-p.y)*h,a=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,a=(t.min.y-p.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-p.z)*u,c=(t.max.z-p.z)*u):(o=(t.max.z-p.z)*u,c=(t.min.z-p.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,cn)!==null}intersectTriangle(t,e,n,s,r){Ja.subVectors(e,t),Hs.subVectors(n,t),$a.crossVectors(Ja,Hs);let a=this.direction.dot($a),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Sn.subVectors(this.origin,t);let c=o*this.direction.dot(Hs.crossVectors(Sn,Hs));if(c<0)return null;let l=o*this.direction.dot(Ja.cross(Sn));if(l<0||c+l>a)return null;let h=-o*Sn.dot($a);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ee=class i{constructor(t,e,n,s,r,a,o,c,l,h,u,p,f,g,v,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,u,p,f,g,v,m)}set(t,e,n,s,r,a,o,c,l,h,u,p,f,g,v,m){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=c,d[2]=l,d[6]=h,d[10]=u,d[14]=p,d[3]=f,d[7]=g,d[11]=v,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/ui.setFromMatrixColumn(t,0).length(),r=1/ui.setFromMatrixColumn(t,1).length(),a=1/ui.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let p=a*h,f=a*u,g=o*h,v=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+g*l,e[5]=p-v*l,e[9]=-o*c,e[2]=v-p*l,e[6]=g+f*l,e[10]=a*c}else if(t.order==="YXZ"){let p=c*h,f=c*u,g=l*h,v=l*u;e[0]=p+v*o,e[4]=g*o-f,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=v+p*o,e[10]=a*c}else if(t.order==="ZXY"){let p=c*h,f=c*u,g=l*h,v=l*u;e[0]=p-v*o,e[4]=-a*u,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=v-p*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let p=a*h,f=a*u,g=o*h,v=o*u;e[0]=c*h,e[4]=g*l-f,e[8]=p*l+v,e[1]=c*u,e[5]=v*l+p,e[9]=f*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let p=a*c,f=a*l,g=o*c,v=o*l;e[0]=c*h,e[4]=v-p*u,e[8]=g*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=f*u+g,e[10]=p-v*u}else if(t.order==="XZY"){let p=a*c,f=a*l,g=o*c,v=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=p*u+v,e[5]=a*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=o*h,e[10]=v*u+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Th,t,Eh)}lookAt(t,e,n){let s=this.elements;return Le.subVectors(t,e),Le.lengthSq()===0&&(Le.z=1),Le.normalize(),bn.crossVectors(n,Le),bn.lengthSq()===0&&(Math.abs(n.z)===1?Le.x+=1e-4:Le.z+=1e-4,Le.normalize(),bn.crossVectors(n,Le)),bn.normalize(),Gs.crossVectors(Le,bn),s[0]=bn.x,s[4]=Gs.x,s[8]=Le.x,s[1]=bn.y,s[5]=Gs.y,s[9]=Le.y,s[2]=bn.z,s[6]=Gs.z,s[10]=Le.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],p=n[9],f=n[13],g=n[2],v=n[6],m=n[10],d=n[14],E=n[3],T=n[7],M=n[11],R=n[15],C=s[0],I=s[4],F=s[8],S=s[12],x=s[1],A=s[5],N=s[9],B=s[13],z=s[2],G=s[6],H=s[10],et=s[14],X=s[3],ht=s[7],_t=s[11],yt=s[15];return r[0]=a*C+o*x+c*z+l*X,r[4]=a*I+o*A+c*G+l*ht,r[8]=a*F+o*N+c*H+l*_t,r[12]=a*S+o*B+c*et+l*yt,r[1]=h*C+u*x+p*z+f*X,r[5]=h*I+u*A+p*G+f*ht,r[9]=h*F+u*N+p*H+f*_t,r[13]=h*S+u*B+p*et+f*yt,r[2]=g*C+v*x+m*z+d*X,r[6]=g*I+v*A+m*G+d*ht,r[10]=g*F+v*N+m*H+d*_t,r[14]=g*S+v*B+m*et+d*yt,r[3]=E*C+T*x+M*z+R*X,r[7]=E*I+T*A+M*G+R*ht,r[11]=E*F+T*N+M*H+R*_t,r[15]=E*S+T*B+M*et+R*yt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],p=t[10],f=t[14],g=t[3],v=t[7],m=t[11],d=t[15];return g*(+r*c*u-s*l*u-r*o*p+n*l*p+s*o*f-n*c*f)+v*(+e*c*f-e*l*p+r*a*p-s*a*f+s*l*h-r*c*h)+m*(+e*l*u-e*o*f-r*a*u+n*a*f+r*o*h-n*l*h)+d*(-s*o*h-e*c*u+e*o*p+s*a*u-n*a*p+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],p=t[10],f=t[11],g=t[12],v=t[13],m=t[14],d=t[15],E=u*m*l-v*p*l+v*c*f-o*m*f-u*c*d+o*p*d,T=g*p*l-h*m*l-g*c*f+a*m*f+h*c*d-a*p*d,M=h*v*l-g*u*l+g*o*f-a*v*f-h*o*d+a*u*d,R=g*u*c-h*v*c-g*o*p+a*v*p+h*o*m-a*u*m,C=e*E+n*T+s*M+r*R;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/C;return t[0]=E*I,t[1]=(v*p*r-u*m*r-v*s*f+n*m*f+u*s*d-n*p*d)*I,t[2]=(o*m*r-v*c*r+v*s*l-n*m*l-o*s*d+n*c*d)*I,t[3]=(u*c*r-o*p*r-u*s*l+n*p*l+o*s*f-n*c*f)*I,t[4]=T*I,t[5]=(h*m*r-g*p*r+g*s*f-e*m*f-h*s*d+e*p*d)*I,t[6]=(g*c*r-a*m*r-g*s*l+e*m*l+a*s*d-e*c*d)*I,t[7]=(a*p*r-h*c*r+h*s*l-e*p*l-a*s*f+e*c*f)*I,t[8]=M*I,t[9]=(g*u*r-h*v*r-g*n*f+e*v*f+h*n*d-e*u*d)*I,t[10]=(a*v*r-g*o*r+g*n*l-e*v*l-a*n*d+e*o*d)*I,t[11]=(h*o*r-a*u*r-h*n*l+e*u*l+a*n*f-e*o*f)*I,t[12]=R*I,t[13]=(h*v*s-g*u*s+g*n*p-e*v*p-h*n*m+e*u*m)*I,t[14]=(g*o*s-a*v*s-g*n*c+e*v*c+a*n*m-e*o*m)*I,t[15]=(a*u*s-h*o*s+h*n*c-e*u*c-a*n*p+e*o*p)*I,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,p=r*l,f=r*h,g=r*u,v=a*h,m=a*u,d=o*u,E=c*l,T=c*h,M=c*u,R=n.x,C=n.y,I=n.z;return s[0]=(1-(v+d))*R,s[1]=(f+M)*R,s[2]=(g-T)*R,s[3]=0,s[4]=(f-M)*C,s[5]=(1-(p+d))*C,s[6]=(m+E)*C,s[7]=0,s[8]=(g+T)*I,s[9]=(m-E)*I,s[10]=(1-(p+v))*I,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=ui.set(s[0],s[1],s[2]).length(),a=ui.set(s[4],s[5],s[6]).length(),o=ui.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],We.copy(this);let l=1/r,h=1/a,u=1/o;return We.elements[0]*=l,We.elements[1]*=l,We.elements[2]*=l,We.elements[4]*=h,We.elements[5]*=h,We.elements[6]*=h,We.elements[8]*=u,We.elements[9]*=u,We.elements[10]*=u,e.setFromRotationMatrix(We),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=qe,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(n-s),p=(e+t)/(e-t),f=(n+s)/(n-s),g,v;if(c)g=r/(a-r),v=a*r/(a-r);else if(o===qe)g=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===ns)g=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=qe,c=!1){let l=this.elements,h=2/(e-t),u=2/(n-s),p=-(e+t)/(e-t),f=-(n+s)/(n-s),g,v;if(c)g=1/(a-r),v=a/(a-r);else if(o===qe)g=-2/(a-r),v=-(a+r)/(a-r);else if(o===ns)g=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=p,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ui=new L,We=new ee,Th=new L(0,0,0),Eh=new L(1,1,1),bn=new L,Gs=new L,Le=new L,Ml=new ee,Sl=new gn,Ze=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],p=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Gt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Gt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Gt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Gt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Gt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ml.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ml,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Sl.setFromEuler(this),this.setFromQuaternion(Sl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ze.DEFAULT_ORDER="XYZ";var ss=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},wh=0,bl=new L,di=new gn,hn=new ee,Ws=new L,Yi=new L,Ah=new L,Ch=new gn,Tl=new L(1,0,0),El=new L(0,1,0),wl=new L(0,0,1),Al={type:"added"},Rh={type:"removed"},fi={type:"childadded",child:null},Ka={type:"childremoved",child:null},Te=class i extends mn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wh++}),this.uuid=Oi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new L,e=new Ze,n=new gn,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ee},normalMatrix:{value:new zt}}),this.matrix=new ee,this.matrixWorld=new ee,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ss,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return di.setFromAxisAngle(t,e),this.quaternion.multiply(di),this}rotateOnWorldAxis(t,e){return di.setFromAxisAngle(t,e),this.quaternion.premultiply(di),this}rotateX(t){return this.rotateOnAxis(Tl,t)}rotateY(t){return this.rotateOnAxis(El,t)}rotateZ(t){return this.rotateOnAxis(wl,t)}translateOnAxis(t,e){return bl.copy(t).applyQuaternion(this.quaternion),this.position.add(bl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Tl,t)}translateY(t){return this.translateOnAxis(El,t)}translateZ(t){return this.translateOnAxis(wl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(hn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ws.copy(t):Ws.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Yi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hn.lookAt(Yi,Ws,this.up):hn.lookAt(Ws,Yi,this.up),this.quaternion.setFromRotationMatrix(hn),s&&(hn.extractRotation(s.matrixWorld),di.setFromRotationMatrix(hn),this.quaternion.premultiply(di.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Al),fi.child=t,this.dispatchEvent(fi),fi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Rh),Ka.child=t,this.dispatchEvent(Ka),Ka.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),hn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),hn.multiply(t.parent.matrixWorld)),t.applyMatrix4(hn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Al),fi.child=t,this.dispatchEvent(fi),fi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yi,t,Ah),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yi,Ch,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),p=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),p.length>0&&(n.skeletons=p),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Te.DEFAULT_UP=new L(0,1,0);Te.DEFAULT_MATRIX_AUTO_UPDATE=!0;Te.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Xe=new L,un=new L,Qa=new L,dn=new L,pi=new L,mi=new L,Cl=new L,ja=new L,to=new L,eo=new L,no=new ce,io=new ce,so=new ce,wn=class i{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Xe.subVectors(t,e),s.cross(Xe);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Xe.subVectors(s,e),un.subVectors(n,e),Qa.subVectors(t,e);let a=Xe.dot(Xe),o=Xe.dot(un),c=Xe.dot(Qa),l=un.dot(un),h=un.dot(Qa),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let p=1/u,f=(l*c-o*h)*p,g=(a*h-o*c)*p;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,dn)===null?!1:dn.x>=0&&dn.y>=0&&dn.x+dn.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,dn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,dn.x),c.addScaledVector(a,dn.y),c.addScaledVector(o,dn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return no.setScalar(0),io.setScalar(0),so.setScalar(0),no.fromBufferAttribute(t,e),io.fromBufferAttribute(t,n),so.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(no,r.x),a.addScaledVector(io,r.y),a.addScaledVector(so,r.z),a}static isFrontFacing(t,e,n,s){return Xe.subVectors(n,e),un.subVectors(t,e),Xe.cross(un).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Xe.subVectors(this.c,this.b),un.subVectors(this.a,this.b),Xe.cross(un).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;pi.subVectors(s,n),mi.subVectors(r,n),ja.subVectors(t,n);let c=pi.dot(ja),l=mi.dot(ja);if(c<=0&&l<=0)return e.copy(n);to.subVectors(t,s);let h=pi.dot(to),u=mi.dot(to);if(h>=0&&u<=h)return e.copy(s);let p=c*u-h*l;if(p<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(pi,a);eo.subVectors(t,r);let f=pi.dot(eo),g=mi.dot(eo);if(g>=0&&f<=g)return e.copy(r);let v=f*l-c*g;if(v<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(n).addScaledVector(mi,o);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Cl.subVectors(r,s),o=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(Cl,o);let d=1/(m+v+p);return a=v*d,o=p*d,e.copy(n).addScaledVector(pi,a).addScaledVector(mi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ic={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Tn={h:0,s:0,l:0},Xs={h:0,s:0,l:0};function ro(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var kt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Me){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Zt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Zt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Zt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Zt.workingColorSpace){if(t=vh(t,1),e=Gt(e,0,1),n=Gt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=ro(a,r,t+1/3),this.g=ro(a,r,t),this.b=ro(a,r,t-1/3)}return Zt.colorSpaceToWorking(this,s),this}setStyle(t,e=Me){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Me){let n=Ic[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=fn(t.r),this.g=fn(t.g),this.b=fn(t.b),this}copyLinearToSRGB(t){return this.r=Mi(t.r),this.g=Mi(t.g),this.b=Mi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Me){return Zt.workingToColorSpace(_e.copy(this),t),Math.round(Gt(_e.r*255,0,255))*65536+Math.round(Gt(_e.g*255,0,255))*256+Math.round(Gt(_e.b*255,0,255))}getHexString(t=Me){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Zt.workingColorSpace){Zt.workingToColorSpace(_e.copy(this),e);let n=_e.r,s=_e.g,r=_e.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Zt.workingColorSpace){return Zt.workingToColorSpace(_e.copy(this),e),t.r=_e.r,t.g=_e.g,t.b=_e.b,t}getStyle(t=Me){Zt.workingToColorSpace(_e.copy(this),t);let e=_e.r,n=_e.g,s=_e.b;return t!==Me?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Tn),this.setHSL(Tn.h+t,Tn.s+e,Tn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Tn),t.getHSL(Xs);let n=ka(Tn.h,Xs.h,e),s=ka(Tn.s,Xs.s,e),r=ka(Tn.l,Xs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_e=new kt;kt.NAMES=Ic;var Ih=0,In=class extends mn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ih++}),this.uuid=Oi(),this.name="",this.type="Material",this.blending=Xn,this.side=pn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=lr,this.blendDst=cr,this.blendEquation=Cn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new kt(0,0,0),this.blendAlpha=0,this.depthFunc=qn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_o,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wn,this.stencilZFail=Wn,this.stencilZPass=Wn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Xn&&(n.blending=this.blending),this.side!==pn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==lr&&(n.blendSrc=this.blendSrc),this.blendDst!==cr&&(n.blendDst=this.blendDst),this.blendEquation!==Cn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==qn&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==_o&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Wn&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Wn&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Wn&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Pn=class extends In{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ze,this.combine=Po,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ue=new L,qs=new dt,Ph=0,Ce=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ph++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=xo,this.updateRanges=[],this.gpuType=Ke,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)qs.fromBufferAttribute(this,e),qs.applyMatrix3(t),this.setXY(e,qs.x,qs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ue.fromBufferAttribute(this,e),ue.applyMatrix3(t),this.setXYZ(e,ue.x,ue.y,ue.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ue.fromBufferAttribute(this,e),ue.applyMatrix4(t),this.setXYZ(e,ue.x,ue.y,ue.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ue.fromBufferAttribute(this,e),ue.applyNormalMatrix(t),this.setXYZ(e,ue.x,ue.y,ue.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ue.fromBufferAttribute(this,e),ue.transformDirection(t),this.setXYZ(e,ue.x,ue.y,ue.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Wi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ae(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Wi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ae(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Wi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ae(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Wi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ae(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Wi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ae(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ae(e,this.array),n=Ae(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ae(e,this.array),n=Ae(n,this.array),s=Ae(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ae(e,this.array),n=Ae(n,this.array),s=Ae(s,this.array),r=Ae(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==xo&&(t.usage=this.usage),t}};var rs=class extends Ce{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var as=class extends Ce{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Se=class extends Ce{constructor(t,e,n){super(new Float32Array(t),e,n)}},Lh=0,Be=new ee,ao=new Te,gi=new L,De=new sn,Zi=new sn,pe=new L,rn=class i extends mn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Lh++}),this.uuid=Oi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Go(t)?as:rs)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Be.makeRotationFromQuaternion(t),this.applyMatrix4(Be),this}rotateX(t){return Be.makeRotationX(t),this.applyMatrix4(Be),this}rotateY(t){return Be.makeRotationY(t),this.applyMatrix4(Be),this}rotateZ(t){return Be.makeRotationZ(t),this.applyMatrix4(Be),this}translate(t,e,n){return Be.makeTranslation(t,e,n),this.applyMatrix4(Be),this}scale(t,e,n){return Be.makeScale(t,e,n),this.applyMatrix4(Be),this}lookAt(t){return ao.lookAt(t),ao.updateMatrix(),this.applyMatrix4(ao.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gi).negate(),this.translate(gi.x,gi.y,gi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Se(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new sn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];De.setFromBufferAttribute(r),this.morphTargetsRelative?(pe.addVectors(this.boundingBox.min,De.min),this.boundingBox.expandByPoint(pe),pe.addVectors(this.boundingBox.max,De.max),this.boundingBox.expandByPoint(pe)):(this.boundingBox.expandByPoint(De.min),this.boundingBox.expandByPoint(De.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(De.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Zi.setFromBufferAttribute(o),this.morphTargetsRelative?(pe.addVectors(De.min,Zi.min),De.expandByPoint(pe),pe.addVectors(De.max,Zi.max),De.expandByPoint(pe)):(De.expandByPoint(Zi.min),De.expandByPoint(Zi.max))}De.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)pe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(pe));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)pe.fromBufferAttribute(o,l),c&&(gi.fromBufferAttribute(t,l),pe.add(gi)),s=Math.max(s,n.distanceToSquared(pe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ce(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let F=0;F<n.count;F++)o[F]=new L,c[F]=new L;let l=new L,h=new L,u=new L,p=new dt,f=new dt,g=new dt,v=new L,m=new L;function d(F,S,x){l.fromBufferAttribute(n,F),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,x),p.fromBufferAttribute(r,F),f.fromBufferAttribute(r,S),g.fromBufferAttribute(r,x),h.sub(l),u.sub(l),f.sub(p),g.sub(p);let A=1/(f.x*g.y-g.x*f.y);isFinite(A)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(A),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(A),o[F].add(v),o[S].add(v),o[x].add(v),c[F].add(m),c[S].add(m),c[x].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let F=0,S=E.length;F<S;++F){let x=E[F],A=x.start,N=x.count;for(let B=A,z=A+N;B<z;B+=3)d(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let T=new L,M=new L,R=new L,C=new L;function I(F){R.fromBufferAttribute(s,F),C.copy(R);let S=o[F];T.copy(S),T.sub(R.multiplyScalar(R.dot(S))).normalize(),M.crossVectors(C,S);let A=M.dot(c[F])<0?-1:1;a.setXYZW(F,T.x,T.y,T.z,A)}for(let F=0,S=E.length;F<S;++F){let x=E[F],A=x.start,N=x.count;for(let B=A,z=A+N;B<z;B+=3)I(t.getX(B+0)),I(t.getX(B+1)),I(t.getX(B+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ce(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,f=n.count;p<f;p++)n.setXYZ(p,0,0,0);let s=new L,r=new L,a=new L,o=new L,c=new L,l=new L,h=new L,u=new L;if(t)for(let p=0,f=t.count;p<f;p+=3){let g=t.getX(p+0),v=t.getX(p+1),m=t.getX(p+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let p=0,f=e.count;p<f;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)pe.fromBufferAttribute(t,e),pe.normalize(),t.setXYZ(e,pe.x,pe.y,pe.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,u=o.normalized,p=new l.constructor(c.length*h),f=0,g=0;for(let v=0,m=c.length;v<m;v++){o.isInterleavedBufferAttribute?f=c[v]*o.data.stride+o.offset:f=c[v]*h;for(let d=0;d<h;d++)p[g++]=l[f++]}return new Ce(p,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let p=l[h],f=t(p,n);c.push(f)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,p=l.length;u<p;u++){let f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let p=0,f=u.length;p<f;p++)h.push(u[p].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rl=new ee,Hn=new _r,Ys=new Rn,Il=new L,Zs=new L,Js=new L,$s=new L,oo=new L,Ks=new L,Pl=new L,Qs=new L,me=class extends Te{constructor(t=new rn,e=new Pn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Ks.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(oo.fromBufferAttribute(u,t),a?Ks.addScaledVector(oo,h):Ks.addScaledVector(oo.sub(e),h))}e.add(Ks)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ys.copy(n.boundingSphere),Ys.applyMatrix4(r),Hn.copy(t.ray).recast(t.near),!(Ys.containsPoint(Hn.origin)===!1&&(Hn.intersectSphere(Ys,Il)===null||Hn.origin.distanceToSquared(Il)>(t.far-t.near)**2))&&(Rl.copy(r).invert(),Hn.copy(t.ray).applyMatrix4(Rl),!(n.boundingBox!==null&&Hn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Hn)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,p=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=p.length;g<v;g++){let m=p[g],d=a[m.materialIndex],E=Math.max(m.start,f.start),T=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let M=E,R=T;M<R;M+=3){let C=o.getX(M),I=o.getX(M+1),F=o.getX(M+2);s=js(this,d,t,n,l,h,u,C,I,F),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=g,d=v;m<d;m+=3){let E=o.getX(m),T=o.getX(m+1),M=o.getX(m+2);s=js(this,a,t,n,l,h,u,E,T,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,v=p.length;g<v;g++){let m=p[g],d=a[m.materialIndex],E=Math.max(m.start,f.start),T=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let M=E,R=T;M<R;M+=3){let C=M,I=M+1,F=M+2;s=js(this,d,t,n,l,h,u,C,I,F),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let m=g,d=v;m<d;m+=3){let E=m,T=m+1,M=m+2;s=js(this,a,t,n,l,h,u,E,T,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Dh(i,t,e,n,s,r,a,o){let c;if(t.side===Ee?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===pn,o),c===null)return null;Qs.copy(o),Qs.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Qs);return l<e.near||l>e.far?null:{distance:l,point:Qs.clone(),object:i}}function js(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,Zs),i.getVertexPosition(c,Js),i.getVertexPosition(l,$s);let h=Dh(i,t,e,n,Zs,Js,$s,Pl);if(h){let u=new L;wn.getBarycoord(Pl,Zs,Js,$s,u),s&&(h.uv=wn.getInterpolatedAttribute(s,o,c,l,u,new dt)),r&&(h.uv1=wn.getInterpolatedAttribute(r,o,c,l,u,new dt)),a&&(h.normal=wn.getInterpolatedAttribute(a,o,c,l,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a:o,b:c,c:l,normal:new L,materialIndex:0};wn.getNormal(Zs,Js,$s,p.normal),h.face=p,h.barycoord=u}return h}var Ln=class i extends rn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],p=0,f=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Se(l,3)),this.setAttribute("normal",new Se(h,3)),this.setAttribute("uv",new Se(u,2));function g(v,m,d,E,T,M,R,C,I,F,S){let x=M/I,A=R/F,N=M/2,B=R/2,z=C/2,G=I+1,H=F+1,et=0,X=0,ht=new L;for(let _t=0;_t<H;_t++){let yt=_t*A-B;for(let Bt=0;Bt<G;Bt++){let qt=Bt*x-N;ht[v]=qt*E,ht[m]=yt*T,ht[d]=z,l.push(ht.x,ht.y,ht.z),ht[v]=0,ht[m]=0,ht[d]=C>0?1:-1,h.push(ht.x,ht.y,ht.z),u.push(Bt/I),u.push(1-_t/F),et+=1}}for(let _t=0;_t<F;_t++)for(let yt=0;yt<I;yt++){let Bt=p+yt+G*_t,qt=p+yt+G*(_t+1),Kt=p+(yt+1)+G*(_t+1),Yt=p+(yt+1)+G*_t;c.push(Bt,qt,Yt),c.push(qt,Kt,Yt),X+=6}o.addGroup(f,X,S),f+=X,p+=et}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ei(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function ve(i){let t={};for(let e=0;e<i.length;e++){let n=ei(i[e]);for(let s in n)t[s]=n[s]}return t}function Uh(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Wo(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Zt.workingColorSpace}var Pc={clone:ei,merge:ve},Nh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Fh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Je=class extends In{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Nh,this.fragmentShader=Fh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ei(t.uniforms),this.uniformsGroups=Uh(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},os=class extends Te{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ee,this.projectionMatrix=new ee,this.projectionMatrixInverse=new ee,this.coordinateSystem=qe,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},En=new L,Ll=new dt,Dl=new dt,xe=class extends os{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=fr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Va*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return fr*2*Math.atan(Math.tan(Va*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){En.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(En.x,En.y).multiplyScalar(-t/En.z),En.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(En.x,En.y).multiplyScalar(-t/En.z)}getViewSize(t,e){return this.getViewBounds(t,Ll,Dl),e.subVectors(Dl,Ll)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Va*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},_i=-90,xi=1,xr=class extends Te{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new xe(_i,xi,t,e);s.layers=this.layers,this.add(s);let r=new xe(_i,xi,t,e);r.layers=this.layers,this.add(r);let a=new xe(_i,xi,t,e);a.layers=this.layers,this.add(a);let o=new xe(_i,xi,t,e);o.layers=this.layers,this.add(o);let c=new xe(_i,xi,t,e);c.layers=this.layers,this.add(c);let l=new xe(_i,xi,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===qe)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ns)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),p=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,p,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ls=class extends be{constructor(t=[],e=jn,n,s,r,a,o,c,l,h){super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},vr=class extends nn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ls(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ln(5,5,5),r=new Je({name:"CubemapFromEquirect",uniforms:ei(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ee,blending:_n});r.uniforms.tEquirect.value=e;let a=new me(s,r),o=e.minFilter;return e.minFilter===Fn&&(e.minFilter=Ye),new xr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},tn=class extends Te{constructor(){super(),this.isGroup=!0,this.type="Group"}},Oh={type:"move"},wi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new tn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new tn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new tn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),d=this._getHandJoint(l,v);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],p=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&p>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&p<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Oh)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new tn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var Ai=class extends Te{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ze,this.environmentIntensity=1,this.environmentRotation=new Ze,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var yr=class extends be{constructor(t=null,e=1,n=1,s,r,a,o,c,l=Re,h=Re,u,p){super(null,a,o,c,l,h,s,r,u,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var cs=class extends Ce{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},vi=new ee,Ul=new ee,tr=[],Nl=new sn,Bh=new ee,Ji=new me,$i=new Rn,hs=class extends me{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new cs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Bh)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new sn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,vi),Nl.copy(t.boundingBox).applyMatrix4(vi),this.boundingBox.union(Nl)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Rn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,vi),$i.copy(t.boundingSphere).applyMatrix4(vi),this.boundingSphere.union($i)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ji.geometry=this.geometry,Ji.material=this.material,Ji.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$i.copy(this.boundingSphere),$i.applyMatrix4(n),t.ray.intersectsSphere($i)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,vi),Ul.multiplyMatrices(n,vi),Ji.matrixWorld=Ul,Ji.raycast(t,tr);for(let a=0,o=tr.length;a<o;a++){let c=tr[a];c.instanceId=r,c.object=this,e.push(c)}tr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new cs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new yr(new Float32Array(s*this.count),s,this.count,ta,Ke));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},lo=new L,zh=new L,Vh=new zt,je=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=lo.subVectors(n,e).cross(zh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(lo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Vh.getNormalMatrix(t),s=this.coplanarPoint(lo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Gn=new Rn,kh=new dt(.5,.5),er=new L,Ci=class{constructor(t=new je,e=new je,n=new je,s=new je,r=new je,a=new je){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=qe,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],p=r[6],f=r[7],g=r[8],v=r[9],m=r[10],d=r[11],E=r[12],T=r[13],M=r[14],R=r[15];if(s[0].setComponents(l-a,f-h,d-g,R-E).normalize(),s[1].setComponents(l+a,f+h,d+g,R+E).normalize(),s[2].setComponents(l+o,f+u,d+v,R+T).normalize(),s[3].setComponents(l-o,f-u,d-v,R-T).normalize(),n)s[4].setComponents(c,p,m,M).normalize(),s[5].setComponents(l-c,f-p,d-m,R-M).normalize();else if(s[4].setComponents(l-c,f-p,d-m,R-M).normalize(),e===qe)s[5].setComponents(l+c,f+p,d+m,R+M).normalize();else if(e===ns)s[5].setComponents(c,p,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Gn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Gn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Gn)}intersectsSprite(t){Gn.center.set(0,0,0);let e=kh.distanceTo(t.center);return Gn.radius=.7071067811865476+e,Gn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Gn)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(er.x=s.normal.x>0?t.max.x:t.min.x,er.y=s.normal.y>0?t.max.y:t.min.y,er.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(er)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var us=class extends be{constructor(t,e,n=On,s,r,a,o=Re,c=Re,l,h=Si,u=1){if(h!==Si&&h!==Fi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:u};super(p,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ei(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},ds=class extends be{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Ue=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],p=n[s+1]-h,f=(a-h)/p;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new dt:new L);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new L,s=[],r=[],a=[],o=new L,c=new ee;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new L)}r[0]=new L,a[0]=new L;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),p<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Gt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Gt(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Ri=class extends Ue{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new dt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=c-this.aX,f=l-this.aY;c=p*h-f*u+this.aX,l=p*u+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Mr=class extends Ri{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Xo(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let p=(a-r)/l-(o-r)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+u)+(c-o)/u;p*=h,f*=h,s(a,o,p,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var nr=new L,co=new Xo,ho=new Xo,uo=new Xo,Sr=class extends Ue{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(nr.subVectors(s[0],s[1]).add(s[0]),l=nr);let u=s[o%r],p=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(nr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=nr),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(p),f),m=Math.pow(p.distanceToSquared(h),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),co.initNonuniformCatmullRom(l.x,u.x,p.x,h.x,g,v,m),ho.initNonuniformCatmullRom(l.y,u.y,p.y,h.y,g,v,m),uo.initNonuniformCatmullRom(l.z,u.z,p.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(co.initCatmullRom(l.x,u.x,p.x,h.x,this.tension),ho.initCatmullRom(l.y,u.y,p.y,h.y,this.tension),uo.initCatmullRom(l.z,u.z,p.z,h.z,this.tension));return n.set(co.calc(c),ho.calc(c),uo.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Fl(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function Hh(i,t){let e=1-i;return e*e*t}function Gh(i,t){return 2*(1-i)*i*t}function Wh(i,t){return i*i*t}function Qi(i,t,e,n){return Hh(i,t)+Gh(i,e)+Wh(i,n)}function Xh(i,t){let e=1-i;return e*e*e*t}function qh(i,t){let e=1-i;return 3*e*e*i*t}function Yh(i,t){return 3*(1-i)*i*i*t}function Zh(i,t){return i*i*i*t}function ji(i,t,e,n,s){return Xh(i,t)+qh(i,e)+Yh(i,n)+Zh(i,s)}var fs=class extends Ue{constructor(t=new dt,e=new dt,n=new dt,s=new dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new dt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ji(t,s.x,r.x,a.x,o.x),ji(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},br=class extends Ue{constructor(t=new L,e=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ji(t,s.x,r.x,a.x,o.x),ji(t,s.y,r.y,a.y,o.y),ji(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ps=class extends Ue{constructor(t=new dt,e=new dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new dt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Tr=class extends Ue{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ms=class extends Ue{constructor(t=new dt,e=new dt,n=new dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new dt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Qi(t,s.x,r.x,a.x),Qi(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Er=class extends Ue{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Qi(t,s.x,r.x,a.x),Qi(t,s.y,r.y,a.y),Qi(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},gs=class extends Ue{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new dt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Fl(o,c.x,l.x,h.x,u.x),Fl(o,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new dt().fromArray(s))}return this}},vo=Object.freeze({__proto__:null,ArcCurve:Mr,CatmullRomCurve3:Sr,CubicBezierCurve:fs,CubicBezierCurve3:br,EllipseCurve:Ri,LineCurve:ps,LineCurve3:Tr,QuadraticBezierCurve:ms,QuadraticBezierCurve3:Er,SplineCurve:gs}),wr=class extends Ue{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new vo[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new vo[s.type]().fromJSON(s))}return this}},_s=class extends wr{constructor(t){super(),this.type="Path",this.currentPoint=new dt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ps(this.currentPoint.clone(),new dt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new ms(this.currentPoint.clone(),new dt(t,e),new dt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new fs(this.currentPoint.clone(),new dt(t,e),new dt(n,s),new dt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new gs(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,a,o,c),this}absellipse(t,e,n,s,r,a,o,c){let l=new Ri(t,e,n,s,r,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Zn=class extends _s{constructor(t){super(t),this.uuid=Oi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new _s().fromJSON(s))}return this}};function Jh(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Lc(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=tu(i,t,r,e)),i.length>80*e){o=1/0,c=1/0;let h=-1/0,u=-1/0;for(let p=e;p<s;p+=e){let f=i[p],g=i[p+1];f<o&&(o=f),g<c&&(c=g),f>h&&(h=f),g>u&&(u=g)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return xs(r,a,e,o,c,l,0),a}function Lc(i,t,e,n,s){let r;if(s===uu(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Ol(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Ol(a/n|0,i[a],i[a+1],r);return r&&Ii(r,r.next)&&(ys(r),r=r.next),r}function Jn(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ii(e,e.next)||le(e.prev,e,e.next)===0)){if(ys(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function xs(i,t,e,n,s,r,a){if(!i)return;!a&&r&&ru(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?Kh(i,n,s,r):$h(i)){t.push(c.i,i.i,l.i),ys(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=Qh(Jn(i),t),xs(i,t,e,n,s,r,2)):a===2&&jh(i,t,e,n,s,r):xs(Jn(i),t,e,n,s,r,1);break}}}function $h(i){let t=i.prev,e=i,n=i.next;if(le(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,c=e.y,l=n.y,h=Math.min(s,r,a),u=Math.min(o,c,l),p=Math.max(s,r,a),f=Math.max(o,c,l),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=p&&g.y>=u&&g.y<=f&&Ki(s,o,r,c,a,l,g.x,g.y)&&le(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Kh(i,t,e,n){let s=i.prev,r=i,a=i.next;if(le(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,u=r.y,p=a.y,f=Math.min(o,c,l),g=Math.min(h,u,p),v=Math.max(o,c,l),m=Math.max(h,u,p),d=yo(f,g,t,e,n),E=yo(v,m,t,e,n),T=i.prevZ,M=i.nextZ;for(;T&&T.z>=d&&M&&M.z<=E;){if(T.x>=f&&T.x<=v&&T.y>=g&&T.y<=m&&T!==s&&T!==a&&Ki(o,h,c,u,l,p,T.x,T.y)&&le(T.prev,T,T.next)>=0||(T=T.prevZ,M.x>=f&&M.x<=v&&M.y>=g&&M.y<=m&&M!==s&&M!==a&&Ki(o,h,c,u,l,p,M.x,M.y)&&le(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;T&&T.z>=d;){if(T.x>=f&&T.x<=v&&T.y>=g&&T.y<=m&&T!==s&&T!==a&&Ki(o,h,c,u,l,p,T.x,T.y)&&le(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;M&&M.z<=E;){if(M.x>=f&&M.x<=v&&M.y>=g&&M.y<=m&&M!==s&&M!==a&&Ki(o,h,c,u,l,p,M.x,M.y)&&le(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Qh(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Ii(n,s)&&Uc(n,e,e.next,s)&&vs(n,s)&&vs(s,n)&&(t.push(n.i,e.i,s.i),ys(e),ys(e.next),e=i=s),e=e.next}while(e!==i);return Jn(e)}function jh(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&lu(a,o)){let c=Nc(a,o);a=Jn(a,a.next),c=Jn(c,c.next),xs(a,t,e,n,s,r,0),xs(c,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function tu(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,c=r<a-1?t[r+1]*n:i.length,l=Lc(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(ou(l))}s.sort(eu);for(let r=0;r<s.length;r++)e=nu(s[r],e);return e}function eu(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function nu(i,t){let e=iu(i,t);if(!e)return t;let n=Nc(e,i);return Jn(n,n.next),Jn(e,e.next)}function iu(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Ii(i,e))return e;do{if(Ii(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Dc(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);vs(e,i)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&su(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function su(i,t){return le(i.prev,i,t.prev)<0&&le(t.next,i,i.next)<0}function ru(i,t,e,n){let s=i;do s.z===0&&(s.z=yo(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,au(s)}function au(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let l=0;l<e&&(o++,a=a.nextZ,!!a);l++);let c=e;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function yo(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function ou(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Dc(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Ki(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Dc(i,t,e,n,s,r,a,o)}function lu(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!cu(i,t)&&(vs(i,t)&&vs(t,i)&&hu(i,t)&&(le(i.prev,i,t.prev)||le(i,t.prev,t))||Ii(i,t)&&le(i.prev,i,i.next)>0&&le(t.prev,t,t.next)>0)}function le(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ii(i,t){return i.x===t.x&&i.y===t.y}function Uc(i,t,e,n){let s=sr(le(i,t,e)),r=sr(le(i,t,n)),a=sr(le(e,n,i)),o=sr(le(e,n,t));return!!(s!==r&&a!==o||s===0&&ir(i,e,t)||r===0&&ir(i,n,t)||a===0&&ir(e,i,n)||o===0&&ir(e,t,n))}function ir(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function sr(i){return i>0?1:i<0?-1:0}function cu(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Uc(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function vs(i,t){return le(i.prev,i,i.next)<0?le(i,t,i.next)>=0&&le(i,i.prev,t)>=0:le(i,t,i.prev)<0||le(i,i.next,t)<0}function hu(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Nc(i,t){let e=Mo(i.i,i.x,i.y),n=Mo(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Ol(i,t,e,n){let s=Mo(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ys(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Mo(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function uu(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var So=class{static triangulate(t,e,n=2){return Jh(t,e,n)}},en=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Bl(t),zl(n,t);let a=t.length;e.forEach(Bl);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,zl(n,e[c]);let o=So.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Bl(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function zl(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ms=class i extends rn{constructor(t=new Zn([new dt(.5,.5),new dt(-.5,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,c=t.length;o<c;o++){let l=t[o];a(l)}this.setAttribute("position",new Se(s,3)),this.setAttribute("uv",new Se(r,2)),this.computeVertexNormals();function a(o){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,d=e.extrudePath,E=e.UVGenerator!==void 0?e.UVGenerator:du,T,M=!1,R,C,I,F;d&&(T=d.getSpacedPoints(h),M=!0,p=!1,R=d.computeFrenetFrames(h,!1),C=new L,I=new L,F=new L),p||(m=0,f=0,g=0,v=0);let S=o.extractPoints(l),x=S.shape,A=S.holes;if(!en.isClockWise(x)){x=x.reverse();for(let j=0,$=A.length;j<$;j++){let J=A[j];en.isClockWise(J)&&(A[j]=J.reverse())}}function B(j){let J=10000000000000001e-36,Z=j[0];for(let lt=1;lt<=j.length;lt++){let nt=lt%j.length,ct=j[nt],Ft=ct.x-Z.x,Nt=ct.y-Z.y,b=Ft*Ft+Nt*Nt,_=Math.max(Math.abs(ct.x),Math.abs(ct.y),Math.abs(Z.x),Math.abs(Z.y)),O=J*_*_;if(b<=O){j.splice(nt,1),lt--;continue}Z=ct}}B(x),A.forEach(B);let z=A.length,G=x;for(let j=0;j<z;j++){let $=A[j];x=x.concat($)}function H(j,$,J){return $||console.error("THREE.ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector($,J)}let et=x.length;function X(j,$,J){let Z,lt,nt,ct=j.x-$.x,Ft=j.y-$.y,Nt=J.x-j.x,b=J.y-j.y,_=ct*ct+Ft*Ft,O=ct*b-Ft*Nt;if(Math.abs(O)>Number.EPSILON){let W=Math.sqrt(_),Q=Math.sqrt(Nt*Nt+b*b),q=$.x-Ft/W,At=$.y+ct/W,ot=J.x-b/Q,Tt=J.y+Nt/Q,Et=((ot-q)*b-(Tt-At)*Nt)/(ct*b-Ft*Nt);Z=q+ct*Et-j.x,lt=At+Ft*Et-j.y;let it=Z*Z+lt*lt;if(it<=2)return new dt(Z,lt);nt=Math.sqrt(it/2)}else{let W=!1;ct>Number.EPSILON?Nt>Number.EPSILON&&(W=!0):ct<-Number.EPSILON?Nt<-Number.EPSILON&&(W=!0):Math.sign(Ft)===Math.sign(b)&&(W=!0),W?(Z=-Ft,lt=ct,nt=Math.sqrt(_)):(Z=ct,lt=Ft,nt=Math.sqrt(_/2))}return new dt(Z/nt,lt/nt)}let ht=[];for(let j=0,$=G.length,J=$-1,Z=j+1;j<$;j++,J++,Z++)J===$&&(J=0),Z===$&&(Z=0),ht[j]=X(G[j],G[J],G[Z]);let _t=[],yt,Bt=ht.concat();for(let j=0,$=z;j<$;j++){let J=A[j];yt=[];for(let Z=0,lt=J.length,nt=lt-1,ct=Z+1;Z<lt;Z++,nt++,ct++)nt===lt&&(nt=0),ct===lt&&(ct=0),yt[Z]=X(J[Z],J[nt],J[ct]);_t.push(yt),Bt=Bt.concat(yt)}let qt;if(m===0)qt=en.triangulateShape(G,A);else{let j=[],$=[];for(let J=0;J<m;J++){let Z=J/m,lt=f*Math.cos(Z*Math.PI/2),nt=g*Math.sin(Z*Math.PI/2)+v;for(let ct=0,Ft=G.length;ct<Ft;ct++){let Nt=H(G[ct],ht[ct],nt);Rt(Nt.x,Nt.y,-lt),Z===0&&j.push(Nt)}for(let ct=0,Ft=z;ct<Ft;ct++){let Nt=A[ct];yt=_t[ct];let b=[];for(let _=0,O=Nt.length;_<O;_++){let W=H(Nt[_],yt[_],nt);Rt(W.x,W.y,-lt),Z===0&&b.push(W)}Z===0&&$.push(b)}}qt=en.triangulateShape(j,$)}let Kt=qt.length,Yt=g+v;for(let j=0;j<et;j++){let $=p?H(x[j],Bt[j],Yt):x[j];M?(I.copy(R.normals[0]).multiplyScalar($.x),C.copy(R.binormals[0]).multiplyScalar($.y),F.copy(T[0]).add(I).add(C),Rt(F.x,F.y,F.z)):Rt($.x,$.y,0)}for(let j=1;j<=h;j++)for(let $=0;$<et;$++){let J=p?H(x[$],Bt[$],Yt):x[$];M?(I.copy(R.normals[j]).multiplyScalar(J.x),C.copy(R.binormals[j]).multiplyScalar(J.y),F.copy(T[j]).add(I).add(C),Rt(F.x,F.y,F.z)):Rt(J.x,J.y,u/h*j)}for(let j=m-1;j>=0;j--){let $=j/m,J=f*Math.cos($*Math.PI/2),Z=g*Math.sin($*Math.PI/2)+v;for(let lt=0,nt=G.length;lt<nt;lt++){let ct=H(G[lt],ht[lt],Z);Rt(ct.x,ct.y,u+J)}for(let lt=0,nt=A.length;lt<nt;lt++){let ct=A[lt];yt=_t[lt];for(let Ft=0,Nt=ct.length;Ft<Nt;Ft++){let b=H(ct[Ft],yt[Ft],Z);M?Rt(b.x,b.y+T[h-1].y,T[h-1].x+J):Rt(b.x,b.y,u+J)}}}Y(),tt();function Y(){let j=s.length/3;if(p){let $=0,J=et*$;for(let Z=0;Z<Kt;Z++){let lt=qt[Z];bt(lt[2]+J,lt[1]+J,lt[0]+J)}$=h+m*2,J=et*$;for(let Z=0;Z<Kt;Z++){let lt=qt[Z];bt(lt[0]+J,lt[1]+J,lt[2]+J)}}else{for(let $=0;$<Kt;$++){let J=qt[$];bt(J[2],J[1],J[0])}for(let $=0;$<Kt;$++){let J=qt[$];bt(J[0]+et*h,J[1]+et*h,J[2]+et*h)}}n.addGroup(j,s.length/3-j,0)}function tt(){let j=s.length/3,$=0;vt(G,$),$+=G.length;for(let J=0,Z=A.length;J<Z;J++){let lt=A[J];vt(lt,$),$+=lt.length}n.addGroup(j,s.length/3-j,1)}function vt(j,$){let J=j.length;for(;--J>=0;){let Z=J,lt=J-1;lt<0&&(lt=j.length-1);for(let nt=0,ct=h+m*2;nt<ct;nt++){let Ft=et*nt,Nt=et*(nt+1),b=$+Z+Ft,_=$+lt+Ft,O=$+lt+Nt,W=$+Z+Nt;Wt(b,_,O,W)}}}function Rt(j,$,J){c.push(j),c.push($),c.push(J)}function bt(j,$,J){ne(j),ne($),ne(J);let Z=s.length/3,lt=E.generateTopUV(n,s,Z-3,Z-2,Z-1);w(lt[0]),w(lt[1]),w(lt[2])}function Wt(j,$,J,Z){ne(j),ne($),ne(Z),ne($),ne(J),ne(Z);let lt=s.length/3,nt=E.generateSideWallUV(n,s,lt-6,lt-3,lt-2,lt-1);w(nt[0]),w(nt[1]),w(nt[3]),w(nt[1]),w(nt[2]),w(nt[3])}function ne(j){s.push(c[j*3+0]),s.push(c[j*3+1]),s.push(c[j*3+2])}function w(j){r.push(j.x),r.push(j.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return fu(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new vo[s.type]().fromJSON(s)),new i(n,t.options)}},du={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new dt(r,a),new dt(o,c),new dt(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],p=t[s*3],f=t[s*3+1],g=t[s*3+2],v=t[r*3],m=t[r*3+1],d=t[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new dt(a,1-c),new dt(l,1-u),new dt(p,1-g),new dt(v,1-d)]:[new dt(o,1-c),new dt(h,1-u),new dt(f,1-g),new dt(m,1-d)]}};function fu(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var $n=class i extends rn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=t/o,p=e/c,f=[],g=[],v=[],m=[];for(let d=0;d<h;d++){let E=d*p-a;for(let T=0;T<l;T++){let M=T*u-r;g.push(M,-E,0),v.push(0,0,1),m.push(T/o),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let E=0;E<o;E++){let T=E+l*d,M=E+l*(d+1),R=E+1+l*(d+1),C=E+1+l*d;f.push(T,M,C),f.push(M,R,C)}this.setIndex(f),this.setAttribute("position",new Se(g,3)),this.setAttribute("normal",new Se(v,3)),this.setAttribute("uv",new Se(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Dn=class i extends rn{constructor(t=new Zn([new dt(0,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new Se(s,3)),this.setAttribute("normal",new Se(r,3)),this.setAttribute("uv",new Se(a,2));function l(h){let u=s.length/3,p=h.extractPoints(e),f=p.shape,g=p.holes;en.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,d=g.length;m<d;m++){let E=g[m];en.isClockWise(E)===!0&&(g[m]=E.reverse())}let v=en.triangulateShape(f,g);for(let m=0,d=g.length;m<d;m++){let E=g[m];f=f.concat(E)}for(let m=0,d=f.length;m<d;m++){let E=f[m];s.push(E.x,E.y,0),r.push(0,0,1),a.push(E.x,E.y)}for(let m=0,d=v.length;m<d;m++){let E=v[m],T=E[0]+u,M=E[1]+u,R=E[2]+u;n.push(T,M,R),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return pu(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function pu(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Kn=class extends In{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vo,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ze,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Pi=class extends Kn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new dt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Gt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new kt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new kt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new kt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Ar=class extends In{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Cr=class extends In{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function rr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function mu(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Qn=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Rr=class extends Qn{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:po,endingEnd:po}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case mo:r=t,o=2*e-n;break;case go:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case mo:a=t,c=2*n-e;break;case go:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),v=g*g,m=v*g,d=-p*m+2*p*v-p*g,E=(1+p)*m+(-1.5-2*p)*v+(-.5+p)*g+1,T=(-1-f)*m+(1.5+f)*v+.5*g,M=f*m-f*v;for(let R=0;R!==o;++R)r[R]=d*a[h+R]+E*a[l+R]+T*a[c+R]+M*a[u+R];return r}},Ir=class extends Qn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(s-e),u=1-h;for(let p=0;p!==o;++p)r[p]=a[l+p]*u+a[c+p]*h;return r}},Pr=class extends Qn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ne=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=rr(e,this.TimeBufferType),this.values=rr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:rr(t.times,Array),values:rr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Pr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ir(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Rr(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ts:e=this.InterpolantFactoryMethodDiscrete;break;case dr:e=this.InterpolantFactoryMethodLinear;break;case ar:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ts;case this.InterpolantFactoryMethodLinear:return dr;case this.InterpolantFactoryMethodSmooth:return ar}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&mu(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ar,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let u=o*n,p=u-n,f=u+n;for(let g=0;g!==n;++g){let v=e[u+g];if(v!==e[p+g]||v!==e[f+g]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let u=o*n,p=a*n;for(let f=0;f!==n;++f)e[p+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Ne.prototype.ValueTypeName="";Ne.prototype.TimeBufferType=Float32Array;Ne.prototype.ValueBufferType=Float32Array;Ne.prototype.DefaultInterpolation=dr;var Un=class extends Ne{constructor(t,e,n){super(t,e,n)}};Un.prototype.ValueTypeName="bool";Un.prototype.ValueBufferType=Array;Un.prototype.DefaultInterpolation=ts;Un.prototype.InterpolantFactoryMethodLinear=void 0;Un.prototype.InterpolantFactoryMethodSmooth=void 0;var Lr=class extends Ne{constructor(t,e,n,s){super(t,e,n,s)}};Lr.prototype.ValueTypeName="color";var Dr=class extends Ne{constructor(t,e,n,s){super(t,e,n,s)}};Dr.prototype.ValueTypeName="number";var Ur=class extends Qn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)gn.slerpFlat(r,0,a,l-o,a,l,c);return r}},Ss=class extends Ne{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ur(this.times,this.values,this.getValueSize(),t)}};Ss.prototype.ValueTypeName="quaternion";Ss.prototype.InterpolantFactoryMethodSmooth=void 0;var Nn=class extends Ne{constructor(t,e,n){super(t,e,n)}};Nn.prototype.ValueTypeName="string";Nn.prototype.ValueBufferType=Array;Nn.prototype.DefaultInterpolation=ts;Nn.prototype.InterpolantFactoryMethodLinear=void 0;Nn.prototype.InterpolantFactoryMethodSmooth=void 0;var Nr=class extends Ne{constructor(t,e,n,s){super(t,e,n,s)}};Nr.prototype.ValueTypeName="vector";var or={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Fr=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,p=l.length;u<p;u+=2){let f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Fc=new Fr,Li=class{constructor(t){this.manager=t!==void 0?t:Fc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Li.DEFAULT_MATERIAL_NAME="__DEFAULT";var yi=new WeakMap,Or=class extends Li{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=or.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let u=yi.get(a);u===void 0&&(u=[],yi.set(a,u)),u.push({onLoad:e,onError:s})}return a}let o=bi("img");function c(){h(),e&&e(this);let u=yi.get(this)||[];for(let p=0;p<u.length;p++){let f=u[p];f.onLoad&&f.onLoad(this)}yi.delete(this),r.manager.itemEnd(t)}function l(u){h(),s&&s(u),or.remove(`image:${t}`);let p=yi.get(this)||[];for(let f=0;f<p.length;f++){let g=p[f];g.onError&&g.onError(u)}yi.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),or.add(`image:${t}`,o),r.manager.itemStart(t),o.src=t,o}};var bs=class extends Li{constructor(t){super(t)}load(t,e,n,s){let r=new be,a=new Or(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Br=class extends Te{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new kt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}};var fo=new ee,Vl=new L,kl=new L,bo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new dt(512,512),this.mapType=$e,this.map=null,this.mapPass=null,this.matrix=new ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ci,this._frameExtents=new dt(1,1),this._viewportCount=1,this._viewports=[new ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Vl.setFromMatrixPosition(t.matrixWorld),e.position.copy(Vl),kl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(kl),e.updateMatrixWorld(),fo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(fo,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(fo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Ts=class extends os{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},To=class extends bo{constructor(){super(new Ts(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Es=class extends Br{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.target=new Te,this.shadow=new To}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var zr=class extends xe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var qo="\\[\\]\\.:\\/",gu=new RegExp("["+qo+"]","g"),Yo="[^"+qo+"]",_u="[^"+qo.replace("\\.","")+"]",xu=/((?:WC+[\/:])*)/.source.replace("WC",Yo),vu=/(WCOD+)?/.source.replace("WCOD",_u),yu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yo),Mu=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yo),Su=new RegExp("^"+xu+vu+yu+Mu+"$"),bu=["material","materials","bones","map"],Eo=class{constructor(t,e,n){let s=n||re.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},re=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(gu,"")}static parseTrackName(t){let e=Su.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);bu.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};re.Composite=Eo;re.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};re.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};re.prototype.GetterByBindingType=[re.prototype._getValue_direct,re.prototype._getValue_array,re.prototype._getValue_arrayElement,re.prototype._getValue_toArray];re.prototype.SetterByBindingTypeAndVersioning=[[re.prototype._setValue_direct,re.prototype._setValue_direct_setNeedsUpdate,re.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[re.prototype._setValue_array,re.prototype._setValue_array_setNeedsUpdate,re.prototype._setValue_array_setMatrixWorldNeedsUpdate],[re.prototype._setValue_arrayElement,re.prototype._setValue_arrayElement_setNeedsUpdate,re.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[re.prototype._setValue_fromArray,re.prototype._setValue_fromArray_setNeedsUpdate,re.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var rg=new Float32Array(1);function Zo(i,t,e,n){let s=Tu(n);switch(e){case Oo:return i*t;case ta:return i*t/s.components*s.byteLength;case ea:return i*t/s.components*s.byteLength;case zo:return i*t*2/s.components*s.byteLength;case na:return i*t*2/s.components*s.byteLength;case Bo:return i*t*3/s.components*s.byteLength;case ke:return i*t*4/s.components*s.byteLength;case ia:return i*t*4/s.components*s.byteLength;case Cs:case Rs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Is:case Ps:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ra:case oa:return Math.max(i,16)*Math.max(t,8)/4;case sa:case aa:return Math.max(i,8)*Math.max(t,8)/2;case la:case ca:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ha:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ua:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case da:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case fa:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case pa:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ma:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ga:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case _a:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case xa:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case va:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ya:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ma:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Sa:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ba:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ta:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ea:case wa:case Aa:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ca:case Ra:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ia:case Pa:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Tu(i){switch(i){case $e:case Do:return{byteLength:1,components:1};case Di:case Uo:case Ui:return{byteLength:2,components:1};case Qr:case jr:return{byteLength:2,components:4};case On:case Kr:case Ke:return{byteLength:4,components:1};case No:case Fo:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function ah(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function wu(i){let t=new WeakMap;function e(o,c){let l=o.array,h=o.usage,u=l.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let p=0;for(let f=1;f<u.length;f++){let g=u[p],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++p,u[p]=v)}u.length=p+1;for(let f=0,g=u.length;f<g;f++){let v=u[f];i.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Au=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Cu=`#ifdef USE_ALPHAHASH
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
#endif`,Ru=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Iu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Lu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Du=`#ifdef USE_AOMAP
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
#endif`,Uu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Nu=`#ifdef USE_BATCHING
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
#endif`,Fu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ou=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Vu=`#ifdef USE_IRIDESCENCE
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
#endif`,ku=`#ifdef USE_BUMPMAP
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
#endif`,Hu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Gu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Yu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Zu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ju=`#if defined( USE_COLOR_ALPHA )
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
#endif`,$u=`#define PI 3.141592653589793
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
} // validated`,Ku=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Qu=`vec3 transformedNormal = objectNormal;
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
#endif`,ju=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,td=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ed=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,nd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,id="gl_FragColor = linearToOutputTexel( gl_FragColor );",sd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,rd=`#ifdef USE_ENVMAP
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
#endif`,ad=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,od=`#ifdef USE_ENVMAP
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
#endif`,ld=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cd=`#ifdef USE_ENVMAP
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
#endif`,hd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ud=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,dd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,pd=`#ifdef USE_GRADIENTMAP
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
}`,md=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,gd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_d=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xd=`uniform bool receiveShadow;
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
#endif`,vd=`#ifdef USE_ENVMAP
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
#endif`,yd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Md=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Sd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,bd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Td=`PhysicalMaterial material;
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
#endif`,Ed=`struct PhysicalMaterial {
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
}`,wd=`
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
#endif`,Ad=`#if defined( RE_IndirectDiffuse )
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
#endif`,Cd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Rd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Id=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ld=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Dd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ud=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Nd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Fd=`#if defined( USE_POINTS_UV )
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
#endif`,Od=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Bd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Vd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,kd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hd=`#ifdef USE_MORPHTARGETS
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
#endif`,Gd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Xd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,qd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Jd=`#ifdef USE_NORMALMAP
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
#endif`,$d=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Kd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Qd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,tf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ef=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,nf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,af=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,of=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,lf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,cf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,uf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,df=`float getShadowMask() {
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
}`,ff=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,pf=`#ifdef USE_SKINNING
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
#endif`,mf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gf=`#ifdef USE_SKINNING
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
#endif`,_f=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,yf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Mf=`#ifdef USE_TRANSMISSION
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
#endif`,Sf=`#ifdef USE_TRANSMISSION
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
#endif`,bf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ef=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Af=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Cf=`uniform sampler2D t2D;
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
}`,Rf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,If=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Pf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Df=`#include <common>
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
}`,Uf=`#if DEPTH_PACKING == 3200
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
}`,Nf=`#define DISTANCE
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
}`,Ff=`#define DISTANCE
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
}`,Of=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Bf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zf=`uniform float scale;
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
}`,Vf=`uniform vec3 diffuse;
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
}`,kf=`#include <common>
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
}`,Hf=`uniform vec3 diffuse;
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
}`,Gf=`#define LAMBERT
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
}`,Wf=`#define LAMBERT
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
}`,Xf=`#define MATCAP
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
}`,qf=`#define MATCAP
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
}`,Yf=`#define NORMAL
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
}`,Zf=`#define NORMAL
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
}`,Jf=`#define PHONG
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
}`,$f=`#define PHONG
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
}`,Kf=`#define STANDARD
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
}`,Qf=`#define STANDARD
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
}`,jf=`#define TOON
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
}`,tp=`#define TOON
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
}`,ep=`uniform float size;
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
}`,np=`uniform vec3 diffuse;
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
}`,ip=`#include <common>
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
}`,sp=`uniform vec3 color;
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
}`,rp=`uniform float rotation;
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
}`,ap=`uniform vec3 diffuse;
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
}`,Ht={alphahash_fragment:Au,alphahash_pars_fragment:Cu,alphamap_fragment:Ru,alphamap_pars_fragment:Iu,alphatest_fragment:Pu,alphatest_pars_fragment:Lu,aomap_fragment:Du,aomap_pars_fragment:Uu,batching_pars_vertex:Nu,batching_vertex:Fu,begin_vertex:Ou,beginnormal_vertex:Bu,bsdfs:zu,iridescence_fragment:Vu,bumpmap_pars_fragment:ku,clipping_planes_fragment:Hu,clipping_planes_pars_fragment:Gu,clipping_planes_pars_vertex:Wu,clipping_planes_vertex:Xu,color_fragment:qu,color_pars_fragment:Yu,color_pars_vertex:Zu,color_vertex:Ju,common:$u,cube_uv_reflection_fragment:Ku,defaultnormal_vertex:Qu,displacementmap_pars_vertex:ju,displacementmap_vertex:td,emissivemap_fragment:ed,emissivemap_pars_fragment:nd,colorspace_fragment:id,colorspace_pars_fragment:sd,envmap_fragment:rd,envmap_common_pars_fragment:ad,envmap_pars_fragment:od,envmap_pars_vertex:ld,envmap_physical_pars_fragment:vd,envmap_vertex:cd,fog_vertex:hd,fog_pars_vertex:ud,fog_fragment:dd,fog_pars_fragment:fd,gradientmap_pars_fragment:pd,lightmap_pars_fragment:md,lights_lambert_fragment:gd,lights_lambert_pars_fragment:_d,lights_pars_begin:xd,lights_toon_fragment:yd,lights_toon_pars_fragment:Md,lights_phong_fragment:Sd,lights_phong_pars_fragment:bd,lights_physical_fragment:Td,lights_physical_pars_fragment:Ed,lights_fragment_begin:wd,lights_fragment_maps:Ad,lights_fragment_end:Cd,logdepthbuf_fragment:Rd,logdepthbuf_pars_fragment:Id,logdepthbuf_pars_vertex:Pd,logdepthbuf_vertex:Ld,map_fragment:Dd,map_pars_fragment:Ud,map_particle_fragment:Nd,map_particle_pars_fragment:Fd,metalnessmap_fragment:Od,metalnessmap_pars_fragment:Bd,morphinstance_vertex:zd,morphcolor_vertex:Vd,morphnormal_vertex:kd,morphtarget_pars_vertex:Hd,morphtarget_vertex:Gd,normal_fragment_begin:Wd,normal_fragment_maps:Xd,normal_pars_fragment:qd,normal_pars_vertex:Yd,normal_vertex:Zd,normalmap_pars_fragment:Jd,clearcoat_normal_fragment_begin:$d,clearcoat_normal_fragment_maps:Kd,clearcoat_pars_fragment:Qd,iridescence_pars_fragment:jd,opaque_fragment:tf,packing:ef,premultiplied_alpha_fragment:nf,project_vertex:sf,dithering_fragment:rf,dithering_pars_fragment:af,roughnessmap_fragment:of,roughnessmap_pars_fragment:lf,shadowmap_pars_fragment:cf,shadowmap_pars_vertex:hf,shadowmap_vertex:uf,shadowmask_pars_fragment:df,skinbase_vertex:ff,skinning_pars_vertex:pf,skinning_vertex:mf,skinnormal_vertex:gf,specularmap_fragment:_f,specularmap_pars_fragment:xf,tonemapping_fragment:vf,tonemapping_pars_fragment:yf,transmission_fragment:Mf,transmission_pars_fragment:Sf,uv_pars_fragment:bf,uv_pars_vertex:Tf,uv_vertex:Ef,worldpos_vertex:wf,background_vert:Af,background_frag:Cf,backgroundCube_vert:Rf,backgroundCube_frag:If,cube_vert:Pf,cube_frag:Lf,depth_vert:Df,depth_frag:Uf,distanceRGBA_vert:Nf,distanceRGBA_frag:Ff,equirect_vert:Of,equirect_frag:Bf,linedashed_vert:zf,linedashed_frag:Vf,meshbasic_vert:kf,meshbasic_frag:Hf,meshlambert_vert:Gf,meshlambert_frag:Wf,meshmatcap_vert:Xf,meshmatcap_frag:qf,meshnormal_vert:Yf,meshnormal_frag:Zf,meshphong_vert:Jf,meshphong_frag:$f,meshphysical_vert:Kf,meshphysical_frag:Qf,meshtoon_vert:jf,meshtoon_frag:tp,points_vert:ep,points_frag:np,shadow_vert:ip,shadow_frag:sp,sprite_vert:rp,sprite_frag:ap},ft={common:{diffuse:{value:new kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new zt}},envmap:{envMap:{value:null},envMapRotation:{value:new zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new zt},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0},uvTransform:{value:new zt}},sprite:{diffuse:{value:new kt(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}}},an={basic:{uniforms:ve([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.fog]),vertexShader:Ht.meshbasic_vert,fragmentShader:Ht.meshbasic_frag},lambert:{uniforms:ve([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new kt(0)}}]),vertexShader:Ht.meshlambert_vert,fragmentShader:Ht.meshlambert_frag},phong:{uniforms:ve([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new kt(0)},specular:{value:new kt(1118481)},shininess:{value:30}}]),vertexShader:Ht.meshphong_vert,fragmentShader:Ht.meshphong_frag},standard:{uniforms:ve([ft.common,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.roughnessmap,ft.metalnessmap,ft.fog,ft.lights,{emissive:{value:new kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag},toon:{uniforms:ve([ft.common,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.gradientmap,ft.fog,ft.lights,{emissive:{value:new kt(0)}}]),vertexShader:Ht.meshtoon_vert,fragmentShader:Ht.meshtoon_frag},matcap:{uniforms:ve([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,{matcap:{value:null}}]),vertexShader:Ht.meshmatcap_vert,fragmentShader:Ht.meshmatcap_frag},points:{uniforms:ve([ft.points,ft.fog]),vertexShader:Ht.points_vert,fragmentShader:Ht.points_frag},dashed:{uniforms:ve([ft.common,ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ht.linedashed_vert,fragmentShader:Ht.linedashed_frag},depth:{uniforms:ve([ft.common,ft.displacementmap]),vertexShader:Ht.depth_vert,fragmentShader:Ht.depth_frag},normal:{uniforms:ve([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,{opacity:{value:1}}]),vertexShader:Ht.meshnormal_vert,fragmentShader:Ht.meshnormal_frag},sprite:{uniforms:ve([ft.sprite,ft.fog]),vertexShader:Ht.sprite_vert,fragmentShader:Ht.sprite_frag},background:{uniforms:{uvTransform:{value:new zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ht.background_vert,fragmentShader:Ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new zt}},vertexShader:Ht.backgroundCube_vert,fragmentShader:Ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ht.cube_vert,fragmentShader:Ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ht.equirect_vert,fragmentShader:Ht.equirect_frag},distanceRGBA:{uniforms:ve([ft.common,ft.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ht.distanceRGBA_vert,fragmentShader:Ht.distanceRGBA_frag},shadow:{uniforms:ve([ft.lights,ft.fog,{color:{value:new kt(0)},opacity:{value:1}}]),vertexShader:Ht.shadow_vert,fragmentShader:Ht.shadow_frag}};an.physical={uniforms:ve([an.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new zt},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new zt},sheen:{value:0},sheenColor:{value:new kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new zt},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new zt},attenuationDistance:{value:0},attenuationColor:{value:new kt(0)},specularColor:{value:new kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new zt},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new zt}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag};var La={r:0,b:0,g:0},ni=new Ze,op=new ee;function lp(i,t,e,n,s,r,a){let o=new kt(0),c=r===!0?0:1,l,h,u=null,p=0,f=null;function g(T){let M=T.isScene===!0?T.background:null;return M&&M.isTexture&&(M=(T.backgroundBlurriness>0?e:t).get(M)),M}function v(T){let M=!1,R=g(T);R===null?d(o,c):R&&R.isColor&&(d(R,1),M=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,a):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(T,M){let R=g(M);R&&(R.isCubeTexture||R.mapping===ws)?(h===void 0&&(h=new me(new Ln(1,1,1),new Je({name:"BackgroundCubeMaterial",uniforms:ei(an.backgroundCube.uniforms),vertexShader:an.backgroundCube.vertexShader,fragmentShader:an.backgroundCube.fragmentShader,side:Ee,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,I,F){this.matrixWorld.copyPosition(F.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ni.copy(M.backgroundRotation),ni.x*=-1,ni.y*=-1,ni.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(ni.y*=-1,ni.z*=-1),h.material.uniforms.envMap.value=R,h.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(op.makeRotationFromEuler(ni)),h.material.toneMapped=Zt.getTransfer(R.colorSpace)!==Qt,(u!==R||p!==R.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=R,p=R.version,f=i.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):R&&R.isTexture&&(l===void 0&&(l=new me(new $n(2,2),new Je({name:"BackgroundMaterial",uniforms:ei(an.background.uniforms),vertexShader:an.background.vertexShader,fragmentShader:an.background.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=R,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Zt.getTransfer(R.colorSpace)!==Qt,R.matrixAutoUpdate===!0&&R.updateMatrix(),l.material.uniforms.uvTransform.value.copy(R.matrix),(u!==R||p!==R.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=R,p=R.version,f=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function d(T,M){T.getRGB(La,Wo(i)),n.buffers.color.setClear(La.r,La.g,La.b,M,a)}function E(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(T,M=1){o.set(T),c=M,d(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(T){c=T,d(o,c)},render:v,addToRenderList:m,dispose:E}}function cp(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,a=!1;function o(x,A,N,B,z){let G=!1,H=u(B,N,A);r!==H&&(r=H,l(r.object)),G=f(x,B,N,z),G&&g(x,B,N,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,M(x,A,N,B),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function c(){return i.createVertexArray()}function l(x){return i.bindVertexArray(x)}function h(x){return i.deleteVertexArray(x)}function u(x,A,N){let B=N.wireframe===!0,z=n[x.id];z===void 0&&(z={},n[x.id]=z);let G=z[A.id];G===void 0&&(G={},z[A.id]=G);let H=G[B];return H===void 0&&(H=p(c()),G[B]=H),H}function p(x){let A=[],N=[],B=[];for(let z=0;z<e;z++)A[z]=0,N[z]=0,B[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:N,attributeDivisors:B,object:x,attributes:{},index:null}}function f(x,A,N,B){let z=r.attributes,G=A.attributes,H=0,et=N.getAttributes();for(let X in et)if(et[X].location>=0){let _t=z[X],yt=G[X];if(yt===void 0&&(X==="instanceMatrix"&&x.instanceMatrix&&(yt=x.instanceMatrix),X==="instanceColor"&&x.instanceColor&&(yt=x.instanceColor)),_t===void 0||_t.attribute!==yt||yt&&_t.data!==yt.data)return!0;H++}return r.attributesNum!==H||r.index!==B}function g(x,A,N,B){let z={},G=A.attributes,H=0,et=N.getAttributes();for(let X in et)if(et[X].location>=0){let _t=G[X];_t===void 0&&(X==="instanceMatrix"&&x.instanceMatrix&&(_t=x.instanceMatrix),X==="instanceColor"&&x.instanceColor&&(_t=x.instanceColor));let yt={};yt.attribute=_t,_t&&_t.data&&(yt.data=_t.data),z[X]=yt,H++}r.attributes=z,r.attributesNum=H,r.index=B}function v(){let x=r.newAttributes;for(let A=0,N=x.length;A<N;A++)x[A]=0}function m(x){d(x,0)}function d(x,A){let N=r.newAttributes,B=r.enabledAttributes,z=r.attributeDivisors;N[x]=1,B[x]===0&&(i.enableVertexAttribArray(x),B[x]=1),z[x]!==A&&(i.vertexAttribDivisor(x,A),z[x]=A)}function E(){let x=r.newAttributes,A=r.enabledAttributes;for(let N=0,B=A.length;N<B;N++)A[N]!==x[N]&&(i.disableVertexAttribArray(N),A[N]=0)}function T(x,A,N,B,z,G,H){H===!0?i.vertexAttribIPointer(x,A,N,z,G):i.vertexAttribPointer(x,A,N,B,z,G)}function M(x,A,N,B){v();let z=B.attributes,G=N.getAttributes(),H=A.defaultAttributeValues;for(let et in G){let X=G[et];if(X.location>=0){let ht=z[et];if(ht===void 0&&(et==="instanceMatrix"&&x.instanceMatrix&&(ht=x.instanceMatrix),et==="instanceColor"&&x.instanceColor&&(ht=x.instanceColor)),ht!==void 0){let _t=ht.normalized,yt=ht.itemSize,Bt=t.get(ht);if(Bt===void 0)continue;let qt=Bt.buffer,Kt=Bt.type,Yt=Bt.bytesPerElement,Y=Kt===i.INT||Kt===i.UNSIGNED_INT||ht.gpuType===Kr;if(ht.isInterleavedBufferAttribute){let tt=ht.data,vt=tt.stride,Rt=ht.offset;if(tt.isInstancedInterleavedBuffer){for(let bt=0;bt<X.locationSize;bt++)d(X.location+bt,tt.meshPerAttribute);x.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let bt=0;bt<X.locationSize;bt++)m(X.location+bt);i.bindBuffer(i.ARRAY_BUFFER,qt);for(let bt=0;bt<X.locationSize;bt++)T(X.location+bt,yt/X.locationSize,Kt,_t,vt*Yt,(Rt+yt/X.locationSize*bt)*Yt,Y)}else{if(ht.isInstancedBufferAttribute){for(let tt=0;tt<X.locationSize;tt++)d(X.location+tt,ht.meshPerAttribute);x.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let tt=0;tt<X.locationSize;tt++)m(X.location+tt);i.bindBuffer(i.ARRAY_BUFFER,qt);for(let tt=0;tt<X.locationSize;tt++)T(X.location+tt,yt/X.locationSize,Kt,_t,yt*Yt,yt/X.locationSize*tt*Yt,Y)}}else if(H!==void 0){let _t=H[et];if(_t!==void 0)switch(_t.length){case 2:i.vertexAttrib2fv(X.location,_t);break;case 3:i.vertexAttrib3fv(X.location,_t);break;case 4:i.vertexAttrib4fv(X.location,_t);break;default:i.vertexAttrib1fv(X.location,_t)}}}}E()}function R(){F();for(let x in n){let A=n[x];for(let N in A){let B=A[N];for(let z in B)h(B[z].object),delete B[z];delete A[N]}delete n[x]}}function C(x){if(n[x.id]===void 0)return;let A=n[x.id];for(let N in A){let B=A[N];for(let z in B)h(B[z].object),delete B[z];delete A[N]}delete n[x.id]}function I(x){for(let A in n){let N=n[A];if(N[x.id]===void 0)continue;let B=N[x.id];for(let z in B)h(B[z].object),delete B[z];delete N[x.id]}}function F(){S(),a=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:F,resetDefaultState:S,dispose:R,releaseStatesOfGeometry:C,releaseStatesOfProgram:I,initAttributes:v,enableAttribute:m,disableUnusedAttributes:E}}function hp(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function o(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,n,1)}function c(l,h,u,p){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)a(l[g],h[g],p[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,p,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*p[v];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function up(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(I){return!(I!==ke&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(I){let F=I===Ui&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==$e&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==Ke&&!F)}function c(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:E,maxVaryings:T,maxFragmentUniforms:M,vertexTextures:R,maxSamples:C}}function dp(i){let t=this,e=null,n=0,s=!1,r=!1,a=new je,o=new zt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){let f=u.length!==0||p||n!==0||s;return s=p,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,p){e=h(u,p,0)},this.setState=function(u,p,f){let g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,d=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let E=r?0:n,T=E*4,M=d.clippingState||null;c.value=M,M=h(g,p,T,f);for(let R=0;R!==T;++R)M[R]=e[R];d.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=E}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,p,f,g){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=c.value,g!==!0||m===null){let d=f+v*4,E=p.matrixWorldInverse;o.getNormalMatrix(E),(m===null||m.length<d)&&(m=new Float32Array(d));for(let T=0,M=f;T!==v;++T,M+=4)a.copy(u[T]).applyMatrix4(E,o),a.normal.toArray(m,M),m[M+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function fp(i){let t=new WeakMap;function e(a,o){return o===Zr?a.mapping=jn:o===Jr&&(a.mapping=ti),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Zr||o===Jr)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new vr(c.height);return l.fromEquirectangularTexture(i,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var zi=4,Oc=[.125,.215,.35,.446,.526,.582],ri=20,Jo=new Ts,Bc=new kt,$o=null,Ko=0,Qo=0,jo=!1,si=(1+Math.sqrt(5))/2,Bi=1/si,zc=[new L(-si,Bi,0),new L(si,Bi,0),new L(-Bi,0,si),new L(Bi,0,si),new L(0,si,-Bi),new L(0,si,Bi),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],pp=new L,ki=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=pp}=r;$o=this._renderer.getRenderTarget(),Ko=this._renderer.getActiveCubeFace(),Qo=this._renderer.getActiveMipmapLevel(),jo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,o),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=kc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget($o,Ko,Qo),this._renderer.xr.enabled=jo,t.scissorTest=!1,Da(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===jn||t.mapping===ti?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),$o=this._renderer.getRenderTarget(),Ko=this._renderer.getActiveCubeFace(),Qo=this._renderer.getActiveMipmapLevel(),jo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ye,minFilter:Ye,generateMipmaps:!1,type:Ui,format:ke,colorSpace:Yn,depthBuffer:!1},s=Vc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Vc(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=mp(r)),this._blurMaterial=gp(r,t,e)}return s}_compileMaterial(t){let e=new me(this._lodPlanes[0],t);this._renderer.compile(e,Jo)}_sceneToCubeUV(t,e,n,s,r){let c=new xe(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,p=u.autoClear,f=u.toneMapping;u.getClearColor(Bc),u.toneMapping=xn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let v=new Pn({name:"PMREM.Background",side:Ee,depthWrite:!1,depthTest:!1}),m=new me(new Ln,v),d=!1,E=t.background;E?E.isColor&&(v.color.copy(E),t.background=null,d=!0):(v.color.copy(Bc),d=!0);for(let T=0;T<6;T++){let M=T%3;M===0?(c.up.set(0,l[T],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[T],r.y,r.z)):M===1?(c.up.set(0,0,l[T]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[T],r.z)):(c.up.set(0,l[T],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[T]));let R=this._cubeSize;Da(s,M*R,T>2?R:0,R,R),u.setRenderTarget(s),d&&u.render(m,c),u.render(t,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=p,t.background=E}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===jn||t.mapping===ti;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=kc());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new me(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;Da(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,Jo)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=zc[(s-r-1)%zc.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new me(this._lodPlanes[s],l),p=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ri-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):ri;m>ri&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ri}`);let d=[],E=0;for(let I=0;I<ri;++I){let F=I/v,S=Math.exp(-F*F/2);d.push(S),I===0?E+=S:I<m&&(E+=2*S)}for(let I=0;I<d.length;I++)d[I]=d[I]/E;p.envMap.value=t.texture,p.samples.value=m,p.weights.value=d,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);let{_lodMax:T}=this;p.dTheta.value=g,p.mipInt.value=T-n;let M=this._sizeLods[s],R=3*M*(s>T-zi?s-T+zi:0),C=4*(this._cubeSize-M);Da(e,R,C,3*M,2*M),c.setRenderTarget(e),c.render(u,Jo)}};function mp(i){let t=[],e=[],n=[],s=i,r=i-zi+1+Oc.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>i-zi?c=Oc[a-i+zi-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,u=1+l,p=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,v=3,m=2,d=1,E=new Float32Array(v*g*f),T=new Float32Array(m*g*f),M=new Float32Array(d*g*f);for(let C=0;C<f;C++){let I=C%3*2/3-1,F=C>2?0:-1,S=[I,F,0,I+2/3,F,0,I+2/3,F+1,0,I,F,0,I+2/3,F+1,0,I,F+1,0];E.set(S,v*g*C),T.set(p,m*g*C);let x=[C,C,C,C,C,C];M.set(x,d*g*C)}let R=new rn;R.setAttribute("position",new Ce(E,v)),R.setAttribute("uv",new Ce(T,m)),R.setAttribute("faceIndex",new Ce(M,d)),t.push(R),s>zi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Vc(i,t,e){let n=new nn(i,t,e);return n.texture.mapping=ws,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Da(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function gp(i,t,e){let n=new Float32Array(ri),s=new L(0,1,0);return new Je({name:"SphericalGaussianBlur",defines:{n:ri,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:cl(),fragmentShader:`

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
		`,blending:_n,depthTest:!1,depthWrite:!1})}function kc(){return new Je({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:cl(),fragmentShader:`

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
		`,blending:_n,depthTest:!1,depthWrite:!1})}function Hc(){return new Je({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:cl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:_n,depthTest:!1,depthWrite:!1})}function cl(){return`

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
	`}function _p(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===Zr||c===Jr,h=c===jn||c===ti;if(l||h){let u=t.get(o),p=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return e===null&&(e=new ki(i)),u=l?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return l&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new ki(i)),u=l?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function xp(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ti("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function vp(i,t,e,n){let s={},r=new WeakMap;function a(u){let p=u.target;p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",a),delete s[p.id];let f=r.get(p);f&&(t.remove(f),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function o(u,p){return s[p.id]===!0||(p.addEventListener("dispose",a),s[p.id]=!0,e.memory.geometries++),p}function c(u){let p=u.attributes;for(let f in p)t.update(p[f],i.ARRAY_BUFFER)}function l(u){let p=[],f=u.index,g=u.attributes.position,v=0;if(f!==null){let E=f.array;v=f.version;for(let T=0,M=E.length;T<M;T+=3){let R=E[T+0],C=E[T+1],I=E[T+2];p.push(R,C,C,I,I,R)}}else if(g!==void 0){let E=g.array;v=g.version;for(let T=0,M=E.length/3-1;T<M;T+=3){let R=T+0,C=T+1,I=T+2;p.push(R,C,C,I,I,R)}}else return;let m=new(Go(p)?as:rs)(p,1);m.version=v;let d=r.get(u);d&&t.remove(d),r.set(u,m)}function h(u){let p=r.get(u);if(p){let f=u.index;f!==null&&p.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function yp(i,t,e){let n;function s(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function c(p,f){i.drawElements(n,f,r,p*a),e.update(f,n,1)}function l(p,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,p*a,g),e.update(f,n,g))}function h(p,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,p,0,g);let m=0;for(let d=0;d<g;d++)m+=f[d];e.update(m,n,1)}function u(p,f,g,v){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<p.length;d++)l(p[d]/a,f[d],v[d]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,p,0,v,0,g);let d=0;for(let E=0;E<g;E++)d+=f[E]*v[E];e.update(d,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Mp(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Sp(i,t,e){let n=new WeakMap,s=new ce;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,p=n.get(o);if(p===void 0||p.count!==u){let S=function(){I.dispose(),n.delete(o),o.removeEventListener("dispose",S)};p!==void 0&&p.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],E=o.morphAttributes.color||[],T=0;f===!0&&(T=1),g===!0&&(T=2),v===!0&&(T=3);let M=o.attributes.position.count*T,R=1;M>t.maxTextureSize&&(R=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let C=new Float32Array(M*R*4*u),I=new is(C,M,R,u);I.type=Ke,I.needsUpdate=!0;let F=T*4;for(let x=0;x<u;x++){let A=m[x],N=d[x],B=E[x],z=M*R*4*x;for(let G=0;G<A.count;G++){let H=G*F;f===!0&&(s.fromBufferAttribute(A,G),C[z+H+0]=s.x,C[z+H+1]=s.y,C[z+H+2]=s.z,C[z+H+3]=0),g===!0&&(s.fromBufferAttribute(N,G),C[z+H+4]=s.x,C[z+H+5]=s.y,C[z+H+6]=s.z,C[z+H+7]=0),v===!0&&(s.fromBufferAttribute(B,G),C[z+H+8]=s.x,C[z+H+9]=s.y,C[z+H+10]=s.z,C[z+H+11]=B.itemSize===4?s.w:1)}}p={count:u,texture:I,size:new dt(M,R)},n.set(o,p),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let v=0;v<l.length;v++)f+=l[v];let g=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function bp(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let p=c.skeleton;s.get(p)!==l&&(p.update(),s.set(p,l))}return u}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}var oh=new be,Gc=new us(1,1),lh=new is,ch=new gr,hh=new ls,Wc=[],Xc=[],qc=new Float32Array(16),Yc=new Float32Array(9),Zc=new Float32Array(4);function Hi(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Wc[s];if(r===void 0&&(r=new Float32Array(s),Wc[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function de(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function fe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Fa(i,t){let e=Xc[t];e===void 0&&(e=new Int32Array(t),Xc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Tp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Ep(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(de(e,t))return;i.uniform2fv(this.addr,t),fe(e,t)}}function wp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(de(e,t))return;i.uniform3fv(this.addr,t),fe(e,t)}}function Ap(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(de(e,t))return;i.uniform4fv(this.addr,t),fe(e,t)}}function Cp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(de(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),fe(e,t)}else{if(de(e,n))return;Zc.set(n),i.uniformMatrix2fv(this.addr,!1,Zc),fe(e,n)}}function Rp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(de(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),fe(e,t)}else{if(de(e,n))return;Yc.set(n),i.uniformMatrix3fv(this.addr,!1,Yc),fe(e,n)}}function Ip(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(de(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),fe(e,t)}else{if(de(e,n))return;qc.set(n),i.uniformMatrix4fv(this.addr,!1,qc),fe(e,n)}}function Pp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Lp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(de(e,t))return;i.uniform2iv(this.addr,t),fe(e,t)}}function Dp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(de(e,t))return;i.uniform3iv(this.addr,t),fe(e,t)}}function Up(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(de(e,t))return;i.uniform4iv(this.addr,t),fe(e,t)}}function Np(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Fp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(de(e,t))return;i.uniform2uiv(this.addr,t),fe(e,t)}}function Op(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(de(e,t))return;i.uniform3uiv(this.addr,t),fe(e,t)}}function Bp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(de(e,t))return;i.uniform4uiv(this.addr,t),fe(e,t)}}function zp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Gc.compareFunction=ko,r=Gc):r=oh,e.setTexture2D(t||r,s)}function Vp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ch,s)}function kp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||hh,s)}function Hp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||lh,s)}function Gp(i){switch(i){case 5126:return Tp;case 35664:return Ep;case 35665:return wp;case 35666:return Ap;case 35674:return Cp;case 35675:return Rp;case 35676:return Ip;case 5124:case 35670:return Pp;case 35667:case 35671:return Lp;case 35668:case 35672:return Dp;case 35669:case 35673:return Up;case 5125:return Np;case 36294:return Fp;case 36295:return Op;case 36296:return Bp;case 35678:case 36198:case 36298:case 36306:case 35682:return zp;case 35679:case 36299:case 36307:return Vp;case 35680:case 36300:case 36308:case 36293:return kp;case 36289:case 36303:case 36311:case 36292:return Hp}}function Wp(i,t){i.uniform1fv(this.addr,t)}function Xp(i,t){let e=Hi(t,this.size,2);i.uniform2fv(this.addr,e)}function qp(i,t){let e=Hi(t,this.size,3);i.uniform3fv(this.addr,e)}function Yp(i,t){let e=Hi(t,this.size,4);i.uniform4fv(this.addr,e)}function Zp(i,t){let e=Hi(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Jp(i,t){let e=Hi(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function $p(i,t){let e=Hi(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Kp(i,t){i.uniform1iv(this.addr,t)}function Qp(i,t){i.uniform2iv(this.addr,t)}function jp(i,t){i.uniform3iv(this.addr,t)}function tm(i,t){i.uniform4iv(this.addr,t)}function em(i,t){i.uniform1uiv(this.addr,t)}function nm(i,t){i.uniform2uiv(this.addr,t)}function im(i,t){i.uniform3uiv(this.addr,t)}function sm(i,t){i.uniform4uiv(this.addr,t)}function rm(i,t,e){let n=this.cache,s=t.length,r=Fa(e,s);de(n,r)||(i.uniform1iv(this.addr,r),fe(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||oh,r[a])}function am(i,t,e){let n=this.cache,s=t.length,r=Fa(e,s);de(n,r)||(i.uniform1iv(this.addr,r),fe(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||ch,r[a])}function om(i,t,e){let n=this.cache,s=t.length,r=Fa(e,s);de(n,r)||(i.uniform1iv(this.addr,r),fe(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||hh,r[a])}function lm(i,t,e){let n=this.cache,s=t.length,r=Fa(e,s);de(n,r)||(i.uniform1iv(this.addr,r),fe(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||lh,r[a])}function cm(i){switch(i){case 5126:return Wp;case 35664:return Xp;case 35665:return qp;case 35666:return Yp;case 35674:return Zp;case 35675:return Jp;case 35676:return $p;case 5124:case 35670:return Kp;case 35667:case 35671:return Qp;case 35668:case 35672:return jp;case 35669:case 35673:return tm;case 5125:return em;case 36294:return nm;case 36295:return im;case 36296:return sm;case 35678:case 36198:case 36298:case 36306:case 35682:return rm;case 35679:case 36299:case 36307:return am;case 35680:case 36300:case 36308:case 36293:return om;case 36289:case 36303:case 36311:case 36292:return lm}}var el=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Gp(e.type)}},nl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=cm(e.type)}},il=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},tl=/(\w+)(\])?(\[|\.)?/g;function Jc(i,t){i.seq.push(t),i.map[t.id]=t}function hm(i,t,e){let n=i.name,s=n.length;for(tl.lastIndex=0;;){let r=tl.exec(n),a=tl.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Jc(e,l===void 0?new el(o,i,t):new nl(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new il(o),Jc(e,u)),e=u}}}var Vi=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);hm(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function $c(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var um=37297,dm=0;function fm(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Kc=new zt;function pm(i){Zt._getMatrix(Kc,Zt.workingColorSpace,i);let t=`mat3( ${Kc.elements.map(e=>e.toFixed(4))} )`;switch(Zt.getTransfer(i)){case es:return[t,"LinearTransferOETF"];case Qt:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Qc(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+fm(i.getShaderSource(t),o)}else return r}function mm(i,t){let e=pm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function gm(i,t){let e;switch(t){case uc:e="Linear";break;case dc:e="Reinhard";break;case fc:e="Cineon";break;case Yr:e="ACESFilmic";break;case mc:e="AgX";break;case gc:e="Neutral";break;case pc:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ua=new L;function _m(){Zt.getLuminanceCoefficients(Ua);let i=Ua.x.toFixed(4),t=Ua.y.toFixed(4),e=Ua.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function xm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ls).join(`
`)}function vm(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ym(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ls(i){return i!==""}function jc(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function th(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Mm=/^[ \t]*#include +<([\w\d./]+)>/gm;function sl(i){return i.replace(Mm,bm)}var Sm=new Map;function bm(i,t){let e=Ht[t];if(e===void 0){let n=Sm.get(t);if(n!==void 0)e=Ht[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return sl(e)}var Tm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function eh(i){return i.replace(Tm,Em)}function Em(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function nh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function wm(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ao?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Wl?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ze&&(t="SHADOWMAP_TYPE_VSM"),t}function Am(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case jn:case ti:t="ENVMAP_TYPE_CUBE";break;case ws:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Cm(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===ti&&(t="ENVMAP_MODE_REFRACTION"),t}function Rm(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Po:t="ENVMAP_BLENDING_MULTIPLY";break;case cc:t="ENVMAP_BLENDING_MIX";break;case hc:t="ENVMAP_BLENDING_ADD";break}return t}function Im(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Pm(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=wm(e),l=Am(e),h=Cm(e),u=Rm(e),p=Im(e),f=xm(e),g=vm(r),v=s.createProgram(),m,d,E=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ls).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ls).join(`
`),d.length>0&&(d+=`
`)):(m=[nh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ls).join(`
`),d=[nh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==xn?"#define TONE_MAPPING":"",e.toneMapping!==xn?Ht.tonemapping_pars_fragment:"",e.toneMapping!==xn?gm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ht.colorspace_pars_fragment,mm("linearToOutputTexel",e.outputColorSpace),_m(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ls).join(`
`)),a=sl(a),a=jc(a,e),a=th(a,e),o=sl(o),o=jc(o,e),o=th(o,e),a=eh(a),o=eh(o),e.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===Ho?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ho?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let T=E+m+a,M=E+d+o,R=$c(s,s.VERTEX_SHADER,T),C=$c(s,s.FRAGMENT_SHADER,M);s.attachShader(v,R),s.attachShader(v,C),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function I(A){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(v)||"",B=s.getShaderInfoLog(R)||"",z=s.getShaderInfoLog(C)||"",G=N.trim(),H=B.trim(),et=z.trim(),X=!0,ht=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,R,C);else{let _t=Qc(s,R,"vertex"),yt=Qc(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+G+`
`+_t+`
`+yt)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(H===""||et==="")&&(ht=!1);ht&&(A.diagnostics={runnable:X,programLog:G,vertexShader:{log:H,prefix:m},fragmentShader:{log:et,prefix:d}})}s.deleteShader(R),s.deleteShader(C),F=new Vi(s,v),S=ym(s,v)}let F;this.getUniforms=function(){return F===void 0&&I(this),F};let S;this.getAttributes=function(){return S===void 0&&I(this),S};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(v,um)),x},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=dm++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=R,this.fragmentShader=C,this}var Lm=0,rl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new al(t),e.set(t,n)),n}},al=class{constructor(t){this.id=Lm++,this.code=t,this.usedTimes=0}};function Dm(i,t,e,n,s,r,a){let o=new ss,c=new rl,l=new Set,h=[],u=s.logarithmicDepthBuffer,p=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,x,A,N,B){let z=N.fog,G=B.geometry,H=S.isMeshStandardMaterial?N.environment:null,et=(S.isMeshStandardMaterial?e:t).get(S.envMap||H),X=et&&et.mapping===ws?et.image.height:null,ht=g[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));let _t=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,yt=_t!==void 0?_t.length:0,Bt=0;G.morphAttributes.position!==void 0&&(Bt=1),G.morphAttributes.normal!==void 0&&(Bt=2),G.morphAttributes.color!==void 0&&(Bt=3);let qt,Kt,Yt,Y;if(ht){let $t=an[ht];qt=$t.vertexShader,Kt=$t.fragmentShader}else qt=S.vertexShader,Kt=S.fragmentShader,c.update(S),Yt=c.getVertexShaderID(S),Y=c.getFragmentShaderID(S);let tt=i.getRenderTarget(),vt=i.state.buffers.depth.getReversed(),Rt=B.isInstancedMesh===!0,bt=B.isBatchedMesh===!0,Wt=!!S.map,ne=!!S.matcap,w=!!et,j=!!S.aoMap,$=!!S.lightMap,J=!!S.bumpMap,Z=!!S.normalMap,lt=!!S.displacementMap,nt=!!S.emissiveMap,ct=!!S.metalnessMap,Ft=!!S.roughnessMap,Nt=S.anisotropy>0,b=S.clearcoat>0,_=S.dispersion>0,O=S.iridescence>0,W=S.sheen>0,Q=S.transmission>0,q=Nt&&!!S.anisotropyMap,At=b&&!!S.clearcoatMap,ot=b&&!!S.clearcoatNormalMap,Tt=b&&!!S.clearcoatRoughnessMap,Et=O&&!!S.iridescenceMap,it=O&&!!S.iridescenceThicknessMap,gt=W&&!!S.sheenColorMap,Dt=W&&!!S.sheenRoughnessMap,Ct=!!S.specularMap,pt=!!S.specularColorMap,Vt=!!S.specularIntensityMap,P=Q&&!!S.transmissionMap,at=Q&&!!S.thicknessMap,ut=!!S.gradientMap,Mt=!!S.alphaMap,st=S.alphaTest>0,K=!!S.alphaHash,wt=!!S.extensions,Ot=xn;S.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(Ot=i.toneMapping);let ie={shaderID:ht,shaderType:S.type,shaderName:S.name,vertexShader:qt,fragmentShader:Kt,defines:S.defines,customVertexShaderID:Yt,customFragmentShaderID:Y,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:bt,batchingColor:bt&&B._colorsTexture!==null,instancing:Rt,instancingColor:Rt&&B.instanceColor!==null,instancingMorph:Rt&&B.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:tt===null?i.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:Yn,alphaToCoverage:!!S.alphaToCoverage,map:Wt,matcap:ne,envMap:w,envMapMode:w&&et.mapping,envMapCubeUVHeight:X,aoMap:j,lightMap:$,bumpMap:J,normalMap:Z,displacementMap:p&&lt,emissiveMap:nt,normalMapObjectSpace:Z&&S.normalMapType===yc,normalMapTangentSpace:Z&&S.normalMapType===Vo,metalnessMap:ct,roughnessMap:Ft,anisotropy:Nt,anisotropyMap:q,clearcoat:b,clearcoatMap:At,clearcoatNormalMap:ot,clearcoatRoughnessMap:Tt,dispersion:_,iridescence:O,iridescenceMap:Et,iridescenceThicknessMap:it,sheen:W,sheenColorMap:gt,sheenRoughnessMap:Dt,specularMap:Ct,specularColorMap:pt,specularIntensityMap:Vt,transmission:Q,transmissionMap:P,thicknessMap:at,gradientMap:ut,opaque:S.transparent===!1&&S.blending===Xn&&S.alphaToCoverage===!1,alphaMap:Mt,alphaTest:st,alphaHash:K,combine:S.combine,mapUv:Wt&&v(S.map.channel),aoMapUv:j&&v(S.aoMap.channel),lightMapUv:$&&v(S.lightMap.channel),bumpMapUv:J&&v(S.bumpMap.channel),normalMapUv:Z&&v(S.normalMap.channel),displacementMapUv:lt&&v(S.displacementMap.channel),emissiveMapUv:nt&&v(S.emissiveMap.channel),metalnessMapUv:ct&&v(S.metalnessMap.channel),roughnessMapUv:Ft&&v(S.roughnessMap.channel),anisotropyMapUv:q&&v(S.anisotropyMap.channel),clearcoatMapUv:At&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:ot&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Tt&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Et&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:it&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:gt&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:Dt&&v(S.sheenRoughnessMap.channel),specularMapUv:Ct&&v(S.specularMap.channel),specularColorMapUv:pt&&v(S.specularColorMap.channel),specularIntensityMapUv:Vt&&v(S.specularIntensityMap.channel),transmissionMapUv:P&&v(S.transmissionMap.channel),thicknessMapUv:at&&v(S.thicknessMap.channel),alphaMapUv:Mt&&v(S.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(Z||Nt),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!G.attributes.uv&&(Wt||Mt),fog:!!z,useFog:S.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:vt,skinning:B.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:yt,morphTextureStride:Bt,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ot,decodeVideoTexture:Wt&&S.map.isVideoTexture===!0&&Zt.getTransfer(S.map.colorSpace)===Qt,decodeVideoTextureEmissive:nt&&S.emissiveMap.isVideoTexture===!0&&Zt.getTransfer(S.emissiveMap.colorSpace)===Qt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Ve,flipSided:S.side===Ee,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:wt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(wt&&S.extensions.multiDraw===!0||bt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return ie.vertexUv1s=l.has(1),ie.vertexUv2s=l.has(2),ie.vertexUv3s=l.has(3),l.clear(),ie}function d(S){let x=[];if(S.shaderID?x.push(S.shaderID):(x.push(S.customVertexShaderID),x.push(S.customFragmentShaderID)),S.defines!==void 0)for(let A in S.defines)x.push(A),x.push(S.defines[A]);return S.isRawShaderMaterial===!1&&(E(x,S),T(x,S),x.push(i.outputColorSpace)),x.push(S.customProgramCacheKey),x.join()}function E(S,x){S.push(x.precision),S.push(x.outputColorSpace),S.push(x.envMapMode),S.push(x.envMapCubeUVHeight),S.push(x.mapUv),S.push(x.alphaMapUv),S.push(x.lightMapUv),S.push(x.aoMapUv),S.push(x.bumpMapUv),S.push(x.normalMapUv),S.push(x.displacementMapUv),S.push(x.emissiveMapUv),S.push(x.metalnessMapUv),S.push(x.roughnessMapUv),S.push(x.anisotropyMapUv),S.push(x.clearcoatMapUv),S.push(x.clearcoatNormalMapUv),S.push(x.clearcoatRoughnessMapUv),S.push(x.iridescenceMapUv),S.push(x.iridescenceThicknessMapUv),S.push(x.sheenColorMapUv),S.push(x.sheenRoughnessMapUv),S.push(x.specularMapUv),S.push(x.specularColorMapUv),S.push(x.specularIntensityMapUv),S.push(x.transmissionMapUv),S.push(x.thicknessMapUv),S.push(x.combine),S.push(x.fogExp2),S.push(x.sizeAttenuation),S.push(x.morphTargetsCount),S.push(x.morphAttributeCount),S.push(x.numDirLights),S.push(x.numPointLights),S.push(x.numSpotLights),S.push(x.numSpotLightMaps),S.push(x.numHemiLights),S.push(x.numRectAreaLights),S.push(x.numDirLightShadows),S.push(x.numPointLightShadows),S.push(x.numSpotLightShadows),S.push(x.numSpotLightShadowsWithMaps),S.push(x.numLightProbes),S.push(x.shadowMapType),S.push(x.toneMapping),S.push(x.numClippingPlanes),S.push(x.numClipIntersection),S.push(x.depthPacking)}function T(S,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),x.gradientMap&&o.enable(22),S.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reversedDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),S.push(o.mask)}function M(S){let x=g[S.type],A;if(x){let N=an[x];A=Pc.clone(N.uniforms)}else A=S.uniforms;return A}function R(S,x){let A;for(let N=0,B=h.length;N<B;N++){let z=h[N];if(z.cacheKey===x){A=z,++A.usedTimes;break}}return A===void 0&&(A=new Pm(i,x,S,r),h.push(A)),A}function C(S){if(--S.usedTimes===0){let x=h.indexOf(S);h[x]=h[h.length-1],h.pop(),S.destroy()}}function I(S){c.remove(S)}function F(){c.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:M,acquireProgram:R,releaseProgram:C,releaseShaderCache:I,programs:h,dispose:F}}function Um(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Nm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function ih(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function sh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,p,f,g,v,m){let d=i[t];return d===void 0?(d={id:u.id,object:u,geometry:p,material:f,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},i[t]=d):(d.id=u.id,d.object=u,d.geometry=p,d.material=f,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=v,d.group=m),t++,d}function o(u,p,f,g,v,m){let d=a(u,p,f,g,v,m);f.transmission>0?n.push(d):f.transparent===!0?s.push(d):e.push(d)}function c(u,p,f,g,v,m){let d=a(u,p,f,g,v,m);f.transmission>0?n.unshift(d):f.transparent===!0?s.unshift(d):e.unshift(d)}function l(u,p){e.length>1&&e.sort(u||Nm),n.length>1&&n.sort(p||ih),s.length>1&&s.sort(p||ih)}function h(){for(let u=t,p=i.length;u<p;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function Fm(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new sh,i.set(n,[a])):s>=r.length?(a=new sh,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Om(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new kt};break;case"SpotLight":e={position:new L,direction:new L,color:new kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new kt,groundColor:new kt};break;case"RectAreaLight":e={color:new kt,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function Bm(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var zm=0;function Vm(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function km(i){let t=new Om,e=Bm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new L);let s=new L,r=new ee,a=new ee;function o(l){let h=0,u=0,p=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,g=0,v=0,m=0,d=0,E=0,T=0,M=0,R=0,C=0,I=0;l.sort(Vm);for(let S=0,x=l.length;S<x;S++){let A=l[S],N=A.color,B=A.intensity,z=A.distance,G=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=N.r*B,u+=N.g*B,p+=N.b*B;else if(A.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(A.sh.coefficients[H],B);I++}else if(A.isDirectionalLight){let H=t.get(A);if(H.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let et=A.shadow,X=e.get(A);X.shadowIntensity=et.intensity,X.shadowBias=et.bias,X.shadowNormalBias=et.normalBias,X.shadowRadius=et.radius,X.shadowMapSize=et.mapSize,n.directionalShadow[f]=X,n.directionalShadowMap[f]=G,n.directionalShadowMatrix[f]=A.shadow.matrix,E++}n.directional[f]=H,f++}else if(A.isSpotLight){let H=t.get(A);H.position.setFromMatrixPosition(A.matrixWorld),H.color.copy(N).multiplyScalar(B),H.distance=z,H.coneCos=Math.cos(A.angle),H.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),H.decay=A.decay,n.spot[v]=H;let et=A.shadow;if(A.map&&(n.spotLightMap[R]=A.map,R++,et.updateMatrices(A),A.castShadow&&C++),n.spotLightMatrix[v]=et.matrix,A.castShadow){let X=e.get(A);X.shadowIntensity=et.intensity,X.shadowBias=et.bias,X.shadowNormalBias=et.normalBias,X.shadowRadius=et.radius,X.shadowMapSize=et.mapSize,n.spotShadow[v]=X,n.spotShadowMap[v]=G,M++}v++}else if(A.isRectAreaLight){let H=t.get(A);H.color.copy(N).multiplyScalar(B),H.halfWidth.set(A.width*.5,0,0),H.halfHeight.set(0,A.height*.5,0),n.rectArea[m]=H,m++}else if(A.isPointLight){let H=t.get(A);if(H.color.copy(A.color).multiplyScalar(A.intensity),H.distance=A.distance,H.decay=A.decay,A.castShadow){let et=A.shadow,X=e.get(A);X.shadowIntensity=et.intensity,X.shadowBias=et.bias,X.shadowNormalBias=et.normalBias,X.shadowRadius=et.radius,X.shadowMapSize=et.mapSize,X.shadowCameraNear=et.camera.near,X.shadowCameraFar=et.camera.far,n.pointShadow[g]=X,n.pointShadowMap[g]=G,n.pointShadowMatrix[g]=A.shadow.matrix,T++}n.point[g]=H,g++}else if(A.isHemisphereLight){let H=t.get(A);H.skyColor.copy(A.color).multiplyScalar(B),H.groundColor.copy(A.groundColor).multiplyScalar(B),n.hemi[d]=H,d++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ft.LTC_FLOAT_1,n.rectAreaLTC2=ft.LTC_FLOAT_2):(n.rectAreaLTC1=ft.LTC_HALF_1,n.rectAreaLTC2=ft.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=p;let F=n.hash;(F.directionalLength!==f||F.pointLength!==g||F.spotLength!==v||F.rectAreaLength!==m||F.hemiLength!==d||F.numDirectionalShadows!==E||F.numPointShadows!==T||F.numSpotShadows!==M||F.numSpotMaps!==R||F.numLightProbes!==I)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=T,n.pointShadowMap.length=T,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=T,n.spotLightMatrix.length=M+R-C,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=I,F.directionalLength=f,F.pointLength=g,F.spotLength=v,F.rectAreaLength=m,F.hemiLength=d,F.numDirectionalShadows=E,F.numPointShadows=T,F.numSpotShadows=M,F.numSpotMaps=R,F.numLightProbes=I,n.version=zm++)}function c(l,h){let u=0,p=0,f=0,g=0,v=0,m=h.matrixWorldInverse;for(let d=0,E=l.length;d<E;d++){let T=l[d];if(T.isDirectionalLight){let M=n.directional[u];M.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),u++}else if(T.isSpotLight){let M=n.spot[f];M.position.setFromMatrixPosition(T.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),f++}else if(T.isRectAreaLight){let M=n.rectArea[g];M.position.setFromMatrixPosition(T.matrixWorld),M.position.applyMatrix4(m),a.identity(),r.copy(T.matrixWorld),r.premultiply(m),a.extractRotation(r),M.halfWidth.set(T.width*.5,0,0),M.halfHeight.set(0,T.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),g++}else if(T.isPointLight){let M=n.point[p];M.position.setFromMatrixPosition(T.matrixWorld),M.position.applyMatrix4(m),p++}else if(T.isHemisphereLight){let M=n.hemi[v];M.direction.setFromMatrixPosition(T.matrixWorld),M.direction.transformDirection(m),v++}}}return{setup:o,setupView:c,state:n}}function rh(i){let t=new km(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function Hm(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new rh(i),t.set(s,[o])):r>=a.length?(o=new rh(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Gm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Wm=`uniform sampler2D shadow_pass;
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
}`;function Xm(i,t,e){let n=new Ci,s=new dt,r=new dt,a=new ce,o=new Ar({depthPacking:vc}),c=new Cr,l={},h=e.maxTextureSize,u={[pn]:Ee,[Ee]:pn,[Ve]:Ve},p=new Je({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:Gm,fragmentShader:Wm}),f=p.clone();f.defines.HORIZONTAL_PASS=1;let g=new rn;g.setAttribute("position",new Ce(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new me(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ao;let d=this.type;this.render=function(C,I,F){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;let S=i.getRenderTarget(),x=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),N=i.state;N.setBlending(_n),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let B=d!==ze&&this.type===ze,z=d===ze&&this.type!==ze;for(let G=0,H=C.length;G<H;G++){let et=C[G],X=et.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",et,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let ht=X.getFrameExtents();if(s.multiply(ht),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ht.x),s.x=r.x*ht.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ht.y),s.y=r.y*ht.y,X.mapSize.y=r.y)),X.map===null||B===!0||z===!0){let yt=this.type!==ze?{minFilter:Re,magFilter:Re}:{};X.map!==null&&X.map.dispose(),X.map=new nn(s.x,s.y,yt),X.map.texture.name=et.name+".shadowMap",X.camera.updateProjectionMatrix()}i.setRenderTarget(X.map),i.clear();let _t=X.getViewportCount();for(let yt=0;yt<_t;yt++){let Bt=X.getViewport(yt);a.set(r.x*Bt.x,r.y*Bt.y,r.x*Bt.z,r.y*Bt.w),N.viewport(a),X.updateMatrices(et,yt),n=X.getFrustum(),M(I,F,X.camera,et,this.type)}X.isPointLightShadow!==!0&&this.type===ze&&E(X,F),X.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(S,x,A)};function E(C,I){let F=t.update(v);p.defines.VSM_SAMPLES!==C.blurSamples&&(p.defines.VSM_SAMPLES=C.blurSamples,f.defines.VSM_SAMPLES=C.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new nn(s.x,s.y)),p.uniforms.shadow_pass.value=C.map.texture,p.uniforms.resolution.value=C.mapSize,p.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(I,null,F,p,v,null),f.uniforms.shadow_pass.value=C.mapPass.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(I,null,F,f,v,null)}function T(C,I,F,S){let x=null,A=F.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(A!==void 0)x=A;else if(x=F.isPointLight===!0?c:o,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let N=x.uuid,B=I.uuid,z=l[N];z===void 0&&(z={},l[N]=z);let G=z[B];G===void 0&&(G=x.clone(),z[B]=G,I.addEventListener("dispose",R)),x=G}if(x.visible=I.visible,x.wireframe=I.wireframe,S===ze?x.side=I.shadowSide!==null?I.shadowSide:I.side:x.side=I.shadowSide!==null?I.shadowSide:u[I.side],x.alphaMap=I.alphaMap,x.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,x.map=I.map,x.clipShadows=I.clipShadows,x.clippingPlanes=I.clippingPlanes,x.clipIntersection=I.clipIntersection,x.displacementMap=I.displacementMap,x.displacementScale=I.displacementScale,x.displacementBias=I.displacementBias,x.wireframeLinewidth=I.wireframeLinewidth,x.linewidth=I.linewidth,F.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let N=i.properties.get(x);N.light=F}return x}function M(C,I,F,S,x){if(C.visible===!1)return;if(C.layers.test(I.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&x===ze)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,C.matrixWorld);let B=t.update(C),z=C.material;if(Array.isArray(z)){let G=B.groups;for(let H=0,et=G.length;H<et;H++){let X=G[H],ht=z[X.materialIndex];if(ht&&ht.visible){let _t=T(C,ht,S,x);C.onBeforeShadow(i,C,I,F,B,_t,X),i.renderBufferDirect(F,null,B,_t,C,X),C.onAfterShadow(i,C,I,F,B,_t,X)}}}else if(z.visible){let G=T(C,z,S,x);C.onBeforeShadow(i,C,I,F,B,G,null),i.renderBufferDirect(F,null,B,G,C,null),C.onAfterShadow(i,C,I,F,B,G,null)}}let N=C.children;for(let B=0,z=N.length;B<z;B++)M(N[B],I,F,S,x)}function R(C){C.target.removeEventListener("dispose",R);for(let F in l){let S=l[F],x=C.target.uuid;x in S&&(S[x].dispose(),delete S[x])}}}var qm={[Vr]:kr,[Hr]:Xr,[Gr]:qr,[qn]:Wr,[kr]:Vr,[Xr]:Hr,[qr]:Gr,[Wr]:qn};function Ym(i,t){function e(){let P=!1,at=new ce,ut=null,Mt=new ce(0,0,0,0);return{setMask:function(st){ut!==st&&!P&&(i.colorMask(st,st,st,st),ut=st)},setLocked:function(st){P=st},setClear:function(st,K,wt,Ot,ie){ie===!0&&(st*=Ot,K*=Ot,wt*=Ot),at.set(st,K,wt,Ot),Mt.equals(at)===!1&&(i.clearColor(st,K,wt,Ot),Mt.copy(at))},reset:function(){P=!1,ut=null,Mt.set(-1,0,0,0)}}}function n(){let P=!1,at=!1,ut=null,Mt=null,st=null;return{setReversed:function(K){if(at!==K){let wt=t.get("EXT_clip_control");K?wt.clipControlEXT(wt.LOWER_LEFT_EXT,wt.ZERO_TO_ONE_EXT):wt.clipControlEXT(wt.LOWER_LEFT_EXT,wt.NEGATIVE_ONE_TO_ONE_EXT),at=K;let Ot=st;st=null,this.setClear(Ot)}},getReversed:function(){return at},setTest:function(K){K?tt(i.DEPTH_TEST):vt(i.DEPTH_TEST)},setMask:function(K){ut!==K&&!P&&(i.depthMask(K),ut=K)},setFunc:function(K){if(at&&(K=qm[K]),Mt!==K){switch(K){case Vr:i.depthFunc(i.NEVER);break;case kr:i.depthFunc(i.ALWAYS);break;case Hr:i.depthFunc(i.LESS);break;case qn:i.depthFunc(i.LEQUAL);break;case Gr:i.depthFunc(i.EQUAL);break;case Wr:i.depthFunc(i.GEQUAL);break;case Xr:i.depthFunc(i.GREATER);break;case qr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Mt=K}},setLocked:function(K){P=K},setClear:function(K){st!==K&&(at&&(K=1-K),i.clearDepth(K),st=K)},reset:function(){P=!1,ut=null,Mt=null,st=null,at=!1}}}function s(){let P=!1,at=null,ut=null,Mt=null,st=null,K=null,wt=null,Ot=null,ie=null;return{setTest:function($t){P||($t?tt(i.STENCIL_TEST):vt(i.STENCIL_TEST))},setMask:function($t){at!==$t&&!P&&(i.stencilMask($t),at=$t)},setFunc:function($t,on,Qe){(ut!==$t||Mt!==on||st!==Qe)&&(i.stencilFunc($t,on,Qe),ut=$t,Mt=on,st=Qe)},setOp:function($t,on,Qe){(K!==$t||wt!==on||Ot!==Qe)&&(i.stencilOp($t,on,Qe),K=$t,wt=on,Ot=Qe)},setLocked:function($t){P=$t},setClear:function($t){ie!==$t&&(i.clearStencil($t),ie=$t)},reset:function(){P=!1,at=null,ut=null,Mt=null,st=null,K=null,wt=null,Ot=null,ie=null}}}let r=new e,a=new n,o=new s,c=new WeakMap,l=new WeakMap,h={},u={},p=new WeakMap,f=[],g=null,v=!1,m=null,d=null,E=null,T=null,M=null,R=null,C=null,I=new kt(0,0,0),F=0,S=!1,x=null,A=null,N=null,B=null,z=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,et=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(X)[1]),H=et>=1):X.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),H=et>=2);let ht=null,_t={},yt=i.getParameter(i.SCISSOR_BOX),Bt=i.getParameter(i.VIEWPORT),qt=new ce().fromArray(yt),Kt=new ce().fromArray(Bt);function Yt(P,at,ut,Mt){let st=new Uint8Array(4),K=i.createTexture();i.bindTexture(P,K),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let wt=0;wt<ut;wt++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(at,0,i.RGBA,1,1,Mt,0,i.RGBA,i.UNSIGNED_BYTE,st):i.texImage2D(at+wt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,st);return K}let Y={};Y[i.TEXTURE_2D]=Yt(i.TEXTURE_2D,i.TEXTURE_2D,1),Y[i.TEXTURE_CUBE_MAP]=Yt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[i.TEXTURE_2D_ARRAY]=Yt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Y[i.TEXTURE_3D]=Yt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),tt(i.DEPTH_TEST),a.setFunc(qn),J(!1),Z(wo),tt(i.CULL_FACE),j(_n);function tt(P){h[P]!==!0&&(i.enable(P),h[P]=!0)}function vt(P){h[P]!==!1&&(i.disable(P),h[P]=!1)}function Rt(P,at){return u[P]!==at?(i.bindFramebuffer(P,at),u[P]=at,P===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=at),P===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=at),!0):!1}function bt(P,at){let ut=f,Mt=!1;if(P){ut=p.get(at),ut===void 0&&(ut=[],p.set(at,ut));let st=P.textures;if(ut.length!==st.length||ut[0]!==i.COLOR_ATTACHMENT0){for(let K=0,wt=st.length;K<wt;K++)ut[K]=i.COLOR_ATTACHMENT0+K;ut.length=st.length,Mt=!0}}else ut[0]!==i.BACK&&(ut[0]=i.BACK,Mt=!0);Mt&&i.drawBuffers(ut)}function Wt(P){return g!==P?(i.useProgram(P),g=P,!0):!1}let ne={[Cn]:i.FUNC_ADD,[ql]:i.FUNC_SUBTRACT,[Yl]:i.FUNC_REVERSE_SUBTRACT};ne[Zl]=i.MIN,ne[Jl]=i.MAX;let w={[$l]:i.ZERO,[Kl]:i.ONE,[Ql]:i.SRC_COLOR,[lr]:i.SRC_ALPHA,[sc]:i.SRC_ALPHA_SATURATE,[nc]:i.DST_COLOR,[tc]:i.DST_ALPHA,[jl]:i.ONE_MINUS_SRC_COLOR,[cr]:i.ONE_MINUS_SRC_ALPHA,[ic]:i.ONE_MINUS_DST_COLOR,[ec]:i.ONE_MINUS_DST_ALPHA,[rc]:i.CONSTANT_COLOR,[ac]:i.ONE_MINUS_CONSTANT_COLOR,[oc]:i.CONSTANT_ALPHA,[lc]:i.ONE_MINUS_CONSTANT_ALPHA};function j(P,at,ut,Mt,st,K,wt,Ot,ie,$t){if(P===_n){v===!0&&(vt(i.BLEND),v=!1);return}if(v===!1&&(tt(i.BLEND),v=!0),P!==Xl){if(P!==m||$t!==S){if((d!==Cn||M!==Cn)&&(i.blendEquation(i.FUNC_ADD),d=Cn,M=Cn),$t)switch(P){case Xn:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Co:i.blendFunc(i.ONE,i.ONE);break;case Ro:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Io:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}else switch(P){case Xn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Co:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ro:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Io:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}E=null,T=null,R=null,C=null,I.set(0,0,0),F=0,m=P,S=$t}return}st=st||at,K=K||ut,wt=wt||Mt,(at!==d||st!==M)&&(i.blendEquationSeparate(ne[at],ne[st]),d=at,M=st),(ut!==E||Mt!==T||K!==R||wt!==C)&&(i.blendFuncSeparate(w[ut],w[Mt],w[K],w[wt]),E=ut,T=Mt,R=K,C=wt),(Ot.equals(I)===!1||ie!==F)&&(i.blendColor(Ot.r,Ot.g,Ot.b,ie),I.copy(Ot),F=ie),m=P,S=!1}function $(P,at){P.side===Ve?vt(i.CULL_FACE):tt(i.CULL_FACE);let ut=P.side===Ee;at&&(ut=!ut),J(ut),P.blending===Xn&&P.transparent===!1?j(_n):j(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let Mt=P.stencilWrite;o.setTest(Mt),Mt&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),nt(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?tt(i.SAMPLE_ALPHA_TO_COVERAGE):vt(i.SAMPLE_ALPHA_TO_COVERAGE)}function J(P){x!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),x=P)}function Z(P){P!==Hl?(tt(i.CULL_FACE),P!==A&&(P===wo?i.cullFace(i.BACK):P===Gl?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):vt(i.CULL_FACE),A=P}function lt(P){P!==N&&(H&&i.lineWidth(P),N=P)}function nt(P,at,ut){P?(tt(i.POLYGON_OFFSET_FILL),(B!==at||z!==ut)&&(i.polygonOffset(at,ut),B=at,z=ut)):vt(i.POLYGON_OFFSET_FILL)}function ct(P){P?tt(i.SCISSOR_TEST):vt(i.SCISSOR_TEST)}function Ft(P){P===void 0&&(P=i.TEXTURE0+G-1),ht!==P&&(i.activeTexture(P),ht=P)}function Nt(P,at,ut){ut===void 0&&(ht===null?ut=i.TEXTURE0+G-1:ut=ht);let Mt=_t[ut];Mt===void 0&&(Mt={type:void 0,texture:void 0},_t[ut]=Mt),(Mt.type!==P||Mt.texture!==at)&&(ht!==ut&&(i.activeTexture(ut),ht=ut),i.bindTexture(P,at||Y[P]),Mt.type=P,Mt.texture=at)}function b(){let P=_t[ht];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function _(){try{i.compressedTexImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function O(){try{i.compressedTexImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function W(){try{i.texSubImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Q(){try{i.texSubImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function q(){try{i.compressedTexSubImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function At(){try{i.compressedTexSubImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ot(){try{i.texStorage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Tt(){try{i.texStorage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Et(){try{i.texImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function it(){try{i.texImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function gt(P){qt.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),qt.copy(P))}function Dt(P){Kt.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),Kt.copy(P))}function Ct(P,at){let ut=l.get(at);ut===void 0&&(ut=new WeakMap,l.set(at,ut));let Mt=ut.get(P);Mt===void 0&&(Mt=i.getUniformBlockIndex(at,P.name),ut.set(P,Mt))}function pt(P,at){let Mt=l.get(at).get(P);c.get(at)!==Mt&&(i.uniformBlockBinding(at,Mt,P.__bindingPointIndex),c.set(at,Mt))}function Vt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ht=null,_t={},u={},p=new WeakMap,f=[],g=null,v=!1,m=null,d=null,E=null,T=null,M=null,R=null,C=null,I=new kt(0,0,0),F=0,S=!1,x=null,A=null,N=null,B=null,z=null,qt.set(0,0,i.canvas.width,i.canvas.height),Kt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:tt,disable:vt,bindFramebuffer:Rt,drawBuffers:bt,useProgram:Wt,setBlending:j,setMaterial:$,setFlipSided:J,setCullFace:Z,setLineWidth:lt,setPolygonOffset:nt,setScissorTest:ct,activeTexture:Ft,bindTexture:Nt,unbindTexture:b,compressedTexImage2D:_,compressedTexImage3D:O,texImage2D:Et,texImage3D:it,updateUBOMapping:Ct,uniformBlockBinding:pt,texStorage2D:ot,texStorage3D:Tt,texSubImage2D:W,texSubImage3D:Q,compressedTexSubImage2D:q,compressedTexSubImage3D:At,scissor:gt,viewport:Dt,reset:Vt}}function Zm(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new dt,h=new WeakMap,u,p=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(b,_){return f?new OffscreenCanvas(b,_):bi("canvas")}function v(b,_,O){let W=1,Q=Nt(b);if((Q.width>O||Q.height>O)&&(W=O/Math.max(Q.width,Q.height)),W<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){let q=Math.floor(W*Q.width),At=Math.floor(W*Q.height);u===void 0&&(u=g(q,At));let ot=_?g(q,At):u;return ot.width=q,ot.height=At,ot.getContext("2d").drawImage(b,0,0,q,At),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+q+"x"+At+")."),ot}else return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),b;return b}function m(b){return b.generateMipmaps}function d(b){i.generateMipmap(b)}function E(b){return b.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?i.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(b,_,O,W,Q=!1){if(b!==null){if(i[b]!==void 0)return i[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let q=_;if(_===i.RED&&(O===i.FLOAT&&(q=i.R32F),O===i.HALF_FLOAT&&(q=i.R16F),O===i.UNSIGNED_BYTE&&(q=i.R8)),_===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(q=i.R8UI),O===i.UNSIGNED_SHORT&&(q=i.R16UI),O===i.UNSIGNED_INT&&(q=i.R32UI),O===i.BYTE&&(q=i.R8I),O===i.SHORT&&(q=i.R16I),O===i.INT&&(q=i.R32I)),_===i.RG&&(O===i.FLOAT&&(q=i.RG32F),O===i.HALF_FLOAT&&(q=i.RG16F),O===i.UNSIGNED_BYTE&&(q=i.RG8)),_===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(q=i.RG8UI),O===i.UNSIGNED_SHORT&&(q=i.RG16UI),O===i.UNSIGNED_INT&&(q=i.RG32UI),O===i.BYTE&&(q=i.RG8I),O===i.SHORT&&(q=i.RG16I),O===i.INT&&(q=i.RG32I)),_===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(q=i.RGB8UI),O===i.UNSIGNED_SHORT&&(q=i.RGB16UI),O===i.UNSIGNED_INT&&(q=i.RGB32UI),O===i.BYTE&&(q=i.RGB8I),O===i.SHORT&&(q=i.RGB16I),O===i.INT&&(q=i.RGB32I)),_===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),O===i.UNSIGNED_INT&&(q=i.RGBA32UI),O===i.BYTE&&(q=i.RGBA8I),O===i.SHORT&&(q=i.RGBA16I),O===i.INT&&(q=i.RGBA32I)),_===i.RGB&&(O===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),O===i.UNSIGNED_INT_10F_11F_11F_REV&&(q=i.R11F_G11F_B10F)),_===i.RGBA){let At=Q?es:Zt.getTransfer(W);O===i.FLOAT&&(q=i.RGBA32F),O===i.HALF_FLOAT&&(q=i.RGBA16F),O===i.UNSIGNED_BYTE&&(q=At===Qt?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function M(b,_){let O;return b?_===null||_===On||_===Ni?O=i.DEPTH24_STENCIL8:_===Ke?O=i.DEPTH32F_STENCIL8:_===Di&&(O=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===On||_===Ni?O=i.DEPTH_COMPONENT24:_===Ke?O=i.DEPTH_COMPONENT32F:_===Di&&(O=i.DEPTH_COMPONENT16),O}function R(b,_){return m(b)===!0||b.isFramebufferTexture&&b.minFilter!==Re&&b.minFilter!==Ye?Math.log2(Math.max(_.width,_.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?_.mipmaps.length:1}function C(b){let _=b.target;_.removeEventListener("dispose",C),F(_),_.isVideoTexture&&h.delete(_)}function I(b){let _=b.target;_.removeEventListener("dispose",I),x(_)}function F(b){let _=n.get(b);if(_.__webglInit===void 0)return;let O=b.source,W=p.get(O);if(W){let Q=W[_.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&S(b),Object.keys(W).length===0&&p.delete(O)}n.remove(b)}function S(b){let _=n.get(b);i.deleteTexture(_.__webglTexture);let O=b.source,W=p.get(O);delete W[_.__cacheKey],a.memory.textures--}function x(b){let _=n.get(b);if(b.depthTexture&&(b.depthTexture.dispose(),n.remove(b.depthTexture)),b.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(_.__webglFramebuffer[W]))for(let Q=0;Q<_.__webglFramebuffer[W].length;Q++)i.deleteFramebuffer(_.__webglFramebuffer[W][Q]);else i.deleteFramebuffer(_.__webglFramebuffer[W]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[W])}else{if(Array.isArray(_.__webglFramebuffer))for(let W=0;W<_.__webglFramebuffer.length;W++)i.deleteFramebuffer(_.__webglFramebuffer[W]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let W=0;W<_.__webglColorRenderbuffer.length;W++)_.__webglColorRenderbuffer[W]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[W]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let O=b.textures;for(let W=0,Q=O.length;W<Q;W++){let q=n.get(O[W]);q.__webglTexture&&(i.deleteTexture(q.__webglTexture),a.memory.textures--),n.remove(O[W])}n.remove(b)}let A=0;function N(){A=0}function B(){let b=A;return b>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+s.maxTextures),A+=1,b}function z(b){let _=[];return _.push(b.wrapS),_.push(b.wrapT),_.push(b.wrapR||0),_.push(b.magFilter),_.push(b.minFilter),_.push(b.anisotropy),_.push(b.internalFormat),_.push(b.format),_.push(b.type),_.push(b.generateMipmaps),_.push(b.premultiplyAlpha),_.push(b.flipY),_.push(b.unpackAlignment),_.push(b.colorSpace),_.join()}function G(b,_){let O=n.get(b);if(b.isVideoTexture&&ct(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&O.__version!==b.version){let W=b.image;if(W===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(O,b,_);return}}else b.isExternalTexture&&(O.__webglTexture=b.sourceTexture?b.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+_)}function H(b,_){let O=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&O.__version!==b.version){Y(O,b,_);return}e.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+_)}function et(b,_){let O=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&O.__version!==b.version){Y(O,b,_);return}e.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+_)}function X(b,_){let O=n.get(b);if(b.version>0&&O.__version!==b.version){tt(O,b,_);return}e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+_)}let ht={[hr]:i.REPEAT,[An]:i.CLAMP_TO_EDGE,[ur]:i.MIRRORED_REPEAT},_t={[Re]:i.NEAREST,[_c]:i.NEAREST_MIPMAP_NEAREST,[As]:i.NEAREST_MIPMAP_LINEAR,[Ye]:i.LINEAR,[$r]:i.LINEAR_MIPMAP_NEAREST,[Fn]:i.LINEAR_MIPMAP_LINEAR},yt={[Mc]:i.NEVER,[Ac]:i.ALWAYS,[Sc]:i.LESS,[ko]:i.LEQUAL,[bc]:i.EQUAL,[wc]:i.GEQUAL,[Tc]:i.GREATER,[Ec]:i.NOTEQUAL};function Bt(b,_){if(_.type===Ke&&t.has("OES_texture_float_linear")===!1&&(_.magFilter===Ye||_.magFilter===$r||_.magFilter===As||_.magFilter===Fn||_.minFilter===Ye||_.minFilter===$r||_.minFilter===As||_.minFilter===Fn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(b,i.TEXTURE_WRAP_S,ht[_.wrapS]),i.texParameteri(b,i.TEXTURE_WRAP_T,ht[_.wrapT]),(b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY)&&i.texParameteri(b,i.TEXTURE_WRAP_R,ht[_.wrapR]),i.texParameteri(b,i.TEXTURE_MAG_FILTER,_t[_.magFilter]),i.texParameteri(b,i.TEXTURE_MIN_FILTER,_t[_.minFilter]),_.compareFunction&&(i.texParameteri(b,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(b,i.TEXTURE_COMPARE_FUNC,yt[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Re||_.minFilter!==As&&_.minFilter!==Fn||_.type===Ke&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let O=t.get("EXT_texture_filter_anisotropic");i.texParameterf(b,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function qt(b,_){let O=!1;b.__webglInit===void 0&&(b.__webglInit=!0,_.addEventListener("dispose",C));let W=_.source,Q=p.get(W);Q===void 0&&(Q={},p.set(W,Q));let q=z(_);if(q!==b.__cacheKey){Q[q]===void 0&&(Q[q]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,O=!0),Q[q].usedTimes++;let At=Q[b.__cacheKey];At!==void 0&&(Q[b.__cacheKey].usedTimes--,At.usedTimes===0&&S(_)),b.__cacheKey=q,b.__webglTexture=Q[q].texture}return O}function Kt(b,_,O){return Math.floor(Math.floor(b/O)/_)}function Yt(b,_,O,W){let q=b.updateRanges;if(q.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,O,W,_.data);else{q.sort((it,gt)=>it.start-gt.start);let At=0;for(let it=1;it<q.length;it++){let gt=q[At],Dt=q[it],Ct=gt.start+gt.count,pt=Kt(Dt.start,_.width,4),Vt=Kt(gt.start,_.width,4);Dt.start<=Ct+1&&pt===Vt&&Kt(Dt.start+Dt.count-1,_.width,4)===pt?gt.count=Math.max(gt.count,Dt.start+Dt.count-gt.start):(++At,q[At]=Dt)}q.length=At+1;let ot=i.getParameter(i.UNPACK_ROW_LENGTH),Tt=i.getParameter(i.UNPACK_SKIP_PIXELS),Et=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let it=0,gt=q.length;it<gt;it++){let Dt=q[it],Ct=Math.floor(Dt.start/4),pt=Math.ceil(Dt.count/4),Vt=Ct%_.width,P=Math.floor(Ct/_.width),at=pt,ut=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Vt),i.pixelStorei(i.UNPACK_SKIP_ROWS,P),e.texSubImage2D(i.TEXTURE_2D,0,Vt,P,at,ut,O,W,_.data)}b.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ot),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Tt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Et)}}function Y(b,_,O){let W=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(W=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(W=i.TEXTURE_3D);let Q=qt(b,_),q=_.source;e.bindTexture(W,b.__webglTexture,i.TEXTURE0+O);let At=n.get(q);if(q.version!==At.__version||Q===!0){e.activeTexture(i.TEXTURE0+O);let ot=Zt.getPrimaries(Zt.workingColorSpace),Tt=_.colorSpace===vn?null:Zt.getPrimaries(_.colorSpace),Et=_.colorSpace===vn||ot===Tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);let it=v(_.image,!1,s.maxTextureSize);it=Ft(_,it);let gt=r.convert(_.format,_.colorSpace),Dt=r.convert(_.type),Ct=T(_.internalFormat,gt,Dt,_.colorSpace,_.isVideoTexture);Bt(W,_);let pt,Vt=_.mipmaps,P=_.isVideoTexture!==!0,at=At.__version===void 0||Q===!0,ut=q.dataReady,Mt=R(_,it);if(_.isDepthTexture)Ct=M(_.format===Fi,_.type),at&&(P?e.texStorage2D(i.TEXTURE_2D,1,Ct,it.width,it.height):e.texImage2D(i.TEXTURE_2D,0,Ct,it.width,it.height,0,gt,Dt,null));else if(_.isDataTexture)if(Vt.length>0){P&&at&&e.texStorage2D(i.TEXTURE_2D,Mt,Ct,Vt[0].width,Vt[0].height);for(let st=0,K=Vt.length;st<K;st++)pt=Vt[st],P?ut&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,pt.width,pt.height,gt,Dt,pt.data):e.texImage2D(i.TEXTURE_2D,st,Ct,pt.width,pt.height,0,gt,Dt,pt.data);_.generateMipmaps=!1}else P?(at&&e.texStorage2D(i.TEXTURE_2D,Mt,Ct,it.width,it.height),ut&&Yt(_,it,gt,Dt)):e.texImage2D(i.TEXTURE_2D,0,Ct,it.width,it.height,0,gt,Dt,it.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){P&&at&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Mt,Ct,Vt[0].width,Vt[0].height,it.depth);for(let st=0,K=Vt.length;st<K;st++)if(pt=Vt[st],_.format!==ke)if(gt!==null)if(P){if(ut)if(_.layerUpdates.size>0){let wt=Zo(pt.width,pt.height,_.format,_.type);for(let Ot of _.layerUpdates){let ie=pt.data.subarray(Ot*wt/pt.data.BYTES_PER_ELEMENT,(Ot+1)*wt/pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,Ot,pt.width,pt.height,1,gt,ie)}_.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,pt.width,pt.height,it.depth,gt,pt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,st,Ct,pt.width,pt.height,it.depth,0,pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else P?ut&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,pt.width,pt.height,it.depth,gt,Dt,pt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,st,Ct,pt.width,pt.height,it.depth,0,gt,Dt,pt.data)}else{P&&at&&e.texStorage2D(i.TEXTURE_2D,Mt,Ct,Vt[0].width,Vt[0].height);for(let st=0,K=Vt.length;st<K;st++)pt=Vt[st],_.format!==ke?gt!==null?P?ut&&e.compressedTexSubImage2D(i.TEXTURE_2D,st,0,0,pt.width,pt.height,gt,pt.data):e.compressedTexImage2D(i.TEXTURE_2D,st,Ct,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):P?ut&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,pt.width,pt.height,gt,Dt,pt.data):e.texImage2D(i.TEXTURE_2D,st,Ct,pt.width,pt.height,0,gt,Dt,pt.data)}else if(_.isDataArrayTexture)if(P){if(at&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Mt,Ct,it.width,it.height,it.depth),ut)if(_.layerUpdates.size>0){let st=Zo(it.width,it.height,_.format,_.type);for(let K of _.layerUpdates){let wt=it.data.subarray(K*st/it.data.BYTES_PER_ELEMENT,(K+1)*st/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,K,it.width,it.height,1,gt,Dt,wt)}_.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,gt,Dt,it.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ct,it.width,it.height,it.depth,0,gt,Dt,it.data);else if(_.isData3DTexture)P?(at&&e.texStorage3D(i.TEXTURE_3D,Mt,Ct,it.width,it.height,it.depth),ut&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,gt,Dt,it.data)):e.texImage3D(i.TEXTURE_3D,0,Ct,it.width,it.height,it.depth,0,gt,Dt,it.data);else if(_.isFramebufferTexture){if(at)if(P)e.texStorage2D(i.TEXTURE_2D,Mt,Ct,it.width,it.height);else{let st=it.width,K=it.height;for(let wt=0;wt<Mt;wt++)e.texImage2D(i.TEXTURE_2D,wt,Ct,st,K,0,gt,Dt,null),st>>=1,K>>=1}}else if(Vt.length>0){if(P&&at){let st=Nt(Vt[0]);e.texStorage2D(i.TEXTURE_2D,Mt,Ct,st.width,st.height)}for(let st=0,K=Vt.length;st<K;st++)pt=Vt[st],P?ut&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,gt,Dt,pt):e.texImage2D(i.TEXTURE_2D,st,Ct,gt,Dt,pt);_.generateMipmaps=!1}else if(P){if(at){let st=Nt(it);e.texStorage2D(i.TEXTURE_2D,Mt,Ct,st.width,st.height)}ut&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,gt,Dt,it)}else e.texImage2D(i.TEXTURE_2D,0,Ct,gt,Dt,it);m(_)&&d(W),At.__version=q.version,_.onUpdate&&_.onUpdate(_)}b.__version=_.version}function tt(b,_,O){if(_.image.length!==6)return;let W=qt(b,_),Q=_.source;e.bindTexture(i.TEXTURE_CUBE_MAP,b.__webglTexture,i.TEXTURE0+O);let q=n.get(Q);if(Q.version!==q.__version||W===!0){e.activeTexture(i.TEXTURE0+O);let At=Zt.getPrimaries(Zt.workingColorSpace),ot=_.colorSpace===vn?null:Zt.getPrimaries(_.colorSpace),Tt=_.colorSpace===vn||At===ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);let Et=_.isCompressedTexture||_.image[0].isCompressedTexture,it=_.image[0]&&_.image[0].isDataTexture,gt=[];for(let K=0;K<6;K++)!Et&&!it?gt[K]=v(_.image[K],!0,s.maxCubemapSize):gt[K]=it?_.image[K].image:_.image[K],gt[K]=Ft(_,gt[K]);let Dt=gt[0],Ct=r.convert(_.format,_.colorSpace),pt=r.convert(_.type),Vt=T(_.internalFormat,Ct,pt,_.colorSpace),P=_.isVideoTexture!==!0,at=q.__version===void 0||W===!0,ut=Q.dataReady,Mt=R(_,Dt);Bt(i.TEXTURE_CUBE_MAP,_);let st;if(Et){P&&at&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Mt,Vt,Dt.width,Dt.height);for(let K=0;K<6;K++){st=gt[K].mipmaps;for(let wt=0;wt<st.length;wt++){let Ot=st[wt];_.format!==ke?Ct!==null?P?ut&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,wt,0,0,Ot.width,Ot.height,Ct,Ot.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,wt,Vt,Ot.width,Ot.height,0,Ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):P?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,wt,0,0,Ot.width,Ot.height,Ct,pt,Ot.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,wt,Vt,Ot.width,Ot.height,0,Ct,pt,Ot.data)}}}else{if(st=_.mipmaps,P&&at){st.length>0&&Mt++;let K=Nt(gt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Mt,Vt,K.width,K.height)}for(let K=0;K<6;K++)if(it){P?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,gt[K].width,gt[K].height,Ct,pt,gt[K].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Vt,gt[K].width,gt[K].height,0,Ct,pt,gt[K].data);for(let wt=0;wt<st.length;wt++){let ie=st[wt].image[K].image;P?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,wt+1,0,0,ie.width,ie.height,Ct,pt,ie.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,wt+1,Vt,ie.width,ie.height,0,Ct,pt,ie.data)}}else{P?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Ct,pt,gt[K]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Vt,Ct,pt,gt[K]);for(let wt=0;wt<st.length;wt++){let Ot=st[wt];P?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,wt+1,0,0,Ct,pt,Ot.image[K]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,wt+1,Vt,Ct,pt,Ot.image[K])}}}m(_)&&d(i.TEXTURE_CUBE_MAP),q.__version=Q.version,_.onUpdate&&_.onUpdate(_)}b.__version=_.version}function vt(b,_,O,W,Q,q){let At=r.convert(O.format,O.colorSpace),ot=r.convert(O.type),Tt=T(O.internalFormat,At,ot,O.colorSpace),Et=n.get(_),it=n.get(O);if(it.__renderTarget=_,!Et.__hasExternalTextures){let gt=Math.max(1,_.width>>q),Dt=Math.max(1,_.height>>q);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,q,Tt,gt,Dt,_.depth,0,At,ot,null):e.texImage2D(Q,q,Tt,gt,Dt,0,At,ot,null)}e.bindFramebuffer(i.FRAMEBUFFER,b),nt(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,W,Q,it.__webglTexture,0,lt(_)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,W,Q,it.__webglTexture,q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Rt(b,_,O){if(i.bindRenderbuffer(i.RENDERBUFFER,b),_.depthBuffer){let W=_.depthTexture,Q=W&&W.isDepthTexture?W.type:null,q=M(_.stencilBuffer,Q),At=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=lt(_);nt(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ot,q,_.width,_.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,ot,q,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,q,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,At,i.RENDERBUFFER,b)}else{let W=_.textures;for(let Q=0;Q<W.length;Q++){let q=W[Q],At=r.convert(q.format,q.colorSpace),ot=r.convert(q.type),Tt=T(q.internalFormat,At,ot,q.colorSpace),Et=lt(_);O&&nt(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Et,Tt,_.width,_.height):nt(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Et,Tt,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,Tt,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function bt(b,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,b),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let W=n.get(_.depthTexture);W.__renderTarget=_,(!W.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),G(_.depthTexture,0);let Q=W.__webglTexture,q=lt(_);if(_.depthTexture.format===Si)nt(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0);else if(_.depthTexture.format===Fi)nt(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Wt(b){let _=n.get(b),O=b.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==b.depthTexture){let W=b.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),W){let Q=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,W.removeEventListener("dispose",Q)};W.addEventListener("dispose",Q),_.__depthDisposeCallback=Q}_.__boundDepthTexture=W}if(b.depthTexture&&!_.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");let W=b.texture.mipmaps;W&&W.length>0?bt(_.__webglFramebuffer[0],b):bt(_.__webglFramebuffer,b)}else if(O){_.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[W]),_.__webglDepthbuffer[W]===void 0)_.__webglDepthbuffer[W]=i.createRenderbuffer(),Rt(_.__webglDepthbuffer[W],b,!1);else{let Q=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=_.__webglDepthbuffer[W];i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,q)}}else{let W=b.texture.mipmaps;if(W&&W.length>0?e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),Rt(_.__webglDepthbuffer,b,!1);else{let Q=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,q)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ne(b,_,O){let W=n.get(b);_!==void 0&&vt(W.__webglFramebuffer,b,b.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&Wt(b)}function w(b){let _=b.texture,O=n.get(b),W=n.get(_);b.addEventListener("dispose",I);let Q=b.textures,q=b.isWebGLCubeRenderTarget===!0,At=Q.length>1;if(At||(W.__webglTexture===void 0&&(W.__webglTexture=i.createTexture()),W.__version=_.version,a.memory.textures++),q){O.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(_.mipmaps&&_.mipmaps.length>0){O.__webglFramebuffer[ot]=[];for(let Tt=0;Tt<_.mipmaps.length;Tt++)O.__webglFramebuffer[ot][Tt]=i.createFramebuffer()}else O.__webglFramebuffer[ot]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){O.__webglFramebuffer=[];for(let ot=0;ot<_.mipmaps.length;ot++)O.__webglFramebuffer[ot]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(At)for(let ot=0,Tt=Q.length;ot<Tt;ot++){let Et=n.get(Q[ot]);Et.__webglTexture===void 0&&(Et.__webglTexture=i.createTexture(),a.memory.textures++)}if(b.samples>0&&nt(b)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let ot=0;ot<Q.length;ot++){let Tt=Q[ot];O.__webglColorRenderbuffer[ot]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[ot]);let Et=r.convert(Tt.format,Tt.colorSpace),it=r.convert(Tt.type),gt=T(Tt.internalFormat,Et,it,Tt.colorSpace,b.isXRRenderTarget===!0),Dt=lt(b);i.renderbufferStorageMultisample(i.RENDERBUFFER,Dt,gt,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,O.__webglColorRenderbuffer[ot])}i.bindRenderbuffer(i.RENDERBUFFER,null),b.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),Rt(O.__webglDepthRenderbuffer,b,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(q){e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture),Bt(i.TEXTURE_CUBE_MAP,_);for(let ot=0;ot<6;ot++)if(_.mipmaps&&_.mipmaps.length>0)for(let Tt=0;Tt<_.mipmaps.length;Tt++)vt(O.__webglFramebuffer[ot][Tt],b,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Tt);else vt(O.__webglFramebuffer[ot],b,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);m(_)&&d(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(At){for(let ot=0,Tt=Q.length;ot<Tt;ot++){let Et=Q[ot],it=n.get(Et),gt=i.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(gt=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(gt,it.__webglTexture),Bt(gt,Et),vt(O.__webglFramebuffer,b,Et,i.COLOR_ATTACHMENT0+ot,gt,0),m(Et)&&d(gt)}e.unbindTexture()}else{let ot=i.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(ot=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ot,W.__webglTexture),Bt(ot,_),_.mipmaps&&_.mipmaps.length>0)for(let Tt=0;Tt<_.mipmaps.length;Tt++)vt(O.__webglFramebuffer[Tt],b,_,i.COLOR_ATTACHMENT0,ot,Tt);else vt(O.__webglFramebuffer,b,_,i.COLOR_ATTACHMENT0,ot,0);m(_)&&d(ot),e.unbindTexture()}b.depthBuffer&&Wt(b)}function j(b){let _=b.textures;for(let O=0,W=_.length;O<W;O++){let Q=_[O];if(m(Q)){let q=E(b),At=n.get(Q).__webglTexture;e.bindTexture(q,At),d(q),e.unbindTexture()}}}let $=[],J=[];function Z(b){if(b.samples>0){if(nt(b)===!1){let _=b.textures,O=b.width,W=b.height,Q=i.COLOR_BUFFER_BIT,q=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=n.get(b),ot=_.length>1;if(ot)for(let Et=0;Et<_.length;Et++)e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer);let Tt=b.texture.mipmaps;Tt&&Tt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let Et=0;Et<_.length;Et++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),ot){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,At.__webglColorRenderbuffer[Et]);let it=n.get(_[Et]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,it,0)}i.blitFramebuffer(0,0,O,W,0,0,O,W,Q,i.NEAREST),c===!0&&($.length=0,J.length=0,$.push(i.COLOR_ATTACHMENT0+Et),b.depthBuffer&&b.resolveDepthBuffer===!1&&($.push(q),J.push(q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,J)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,$))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ot)for(let Et=0;Et<_.length;Et++){e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,At.__webglColorRenderbuffer[Et]);let it=n.get(_[Et]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,it,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.resolveDepthBuffer===!1&&c){let _=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function lt(b){return Math.min(s.maxSamples,b.samples)}function nt(b){let _=n.get(b);return b.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function ct(b){let _=a.render.frame;h.get(b)!==_&&(h.set(b,_),b.update())}function Ft(b,_){let O=b.colorSpace,W=b.format,Q=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||O!==Yn&&O!==vn&&(Zt.getTransfer(O)===Qt?(W!==ke||Q!==$e)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),_}function Nt(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(l.width=b.naturalWidth||b.width,l.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(l.width=b.displayWidth,l.height=b.displayHeight):(l.width=b.width,l.height=b.height),l}this.allocateTextureUnit=B,this.resetTextureUnits=N,this.setTexture2D=G,this.setTexture2DArray=H,this.setTexture3D=et,this.setTextureCube=X,this.rebindTextures=ne,this.setupRenderTarget=w,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=Z,this.setupDepthRenderbuffer=Wt,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=nt}function Jm(i,t){function e(n,s=vn){let r,a=Zt.getTransfer(s);if(n===$e)return i.UNSIGNED_BYTE;if(n===Qr)return i.UNSIGNED_SHORT_4_4_4_4;if(n===jr)return i.UNSIGNED_SHORT_5_5_5_1;if(n===No)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Fo)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Do)return i.BYTE;if(n===Uo)return i.SHORT;if(n===Di)return i.UNSIGNED_SHORT;if(n===Kr)return i.INT;if(n===On)return i.UNSIGNED_INT;if(n===Ke)return i.FLOAT;if(n===Ui)return i.HALF_FLOAT;if(n===Oo)return i.ALPHA;if(n===Bo)return i.RGB;if(n===ke)return i.RGBA;if(n===Si)return i.DEPTH_COMPONENT;if(n===Fi)return i.DEPTH_STENCIL;if(n===ta)return i.RED;if(n===ea)return i.RED_INTEGER;if(n===zo)return i.RG;if(n===na)return i.RG_INTEGER;if(n===ia)return i.RGBA_INTEGER;if(n===Cs||n===Rs||n===Is||n===Ps)if(a===Qt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Cs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Rs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Is)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ps)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Cs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Rs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Is)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ps)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===sa||n===ra||n===aa||n===oa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===sa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ra)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===aa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===oa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===la||n===ca||n===ha)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===la||n===ca)return a===Qt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ha)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ua||n===da||n===fa||n===pa||n===ma||n===ga||n===_a||n===xa||n===va||n===ya||n===Ma||n===Sa||n===ba||n===Ta)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ua)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===da)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===fa)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===pa)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ma)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ga)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===_a)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xa)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===va)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ya)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ma)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Sa)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ba)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ta)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ea||n===wa||n===Aa)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ea)return a===Qt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===wa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Aa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ca||n===Ra||n===Ia||n===Pa)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ca)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ra)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ia)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Pa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ni?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var $m=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Km=`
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

}`,ol=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ds(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Je({vertexShader:$m,fragmentShader:Km,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new me(new $n(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ll=class extends mn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,p=null,f=null,g=null,v=typeof XRWebGLBinding<"u",m=new ol,d={},E=e.getContextAttributes(),T=null,M=null,R=[],C=[],I=new dt,F=null,S=new xe;S.viewport=new ce;let x=new xe;x.viewport=new ce;let A=[S,x],N=new zr,B=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let tt=R[Y];return tt===void 0&&(tt=new wi,R[Y]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(Y){let tt=R[Y];return tt===void 0&&(tt=new wi,R[Y]=tt),tt.getGripSpace()},this.getHand=function(Y){let tt=R[Y];return tt===void 0&&(tt=new wi,R[Y]=tt),tt.getHandSpace()};function G(Y){let tt=C.indexOf(Y.inputSource);if(tt===-1)return;let vt=R[tt];vt!==void 0&&(vt.update(Y.inputSource,Y.frame,l||a),vt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function H(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",et);for(let Y=0;Y<R.length;Y++){let tt=C[Y];tt!==null&&(C[Y]=null,R[Y].disconnect(tt))}B=null,z=null,m.reset();for(let Y in d)delete d[Y];t.setRenderTarget(T),f=null,p=null,u=null,s=null,M=null,Yt.stop(),n.isPresenting=!1,t.setPixelRatio(F),t.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",H),s.addEventListener("inputsourceschange",et),E.xrCompatible!==!0&&await e.makeXRCompatible(),F=t.getPixelRatio(),t.getSize(I),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let vt=null,Rt=null,bt=null;E.depth&&(bt=E.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=E.stencil?Fi:Si,Rt=E.stencil?Ni:On);let Wt={colorFormat:e.RGBA8,depthFormat:bt,scaleFactor:r};u=this.getBinding(),p=u.createProjectionLayer(Wt),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),M=new nn(p.textureWidth,p.textureHeight,{format:ke,type:$e,depthTexture:new us(p.textureWidth,p.textureHeight,Rt,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:E.stencil,colorSpace:t.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let vt={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,vt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new nn(f.framebufferWidth,f.framebufferHeight,{format:ke,type:$e,colorSpace:t.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Yt.setContext(s),Yt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function et(Y){for(let tt=0;tt<Y.removed.length;tt++){let vt=Y.removed[tt],Rt=C.indexOf(vt);Rt>=0&&(C[Rt]=null,R[Rt].disconnect(vt))}for(let tt=0;tt<Y.added.length;tt++){let vt=Y.added[tt],Rt=C.indexOf(vt);if(Rt===-1){for(let Wt=0;Wt<R.length;Wt++)if(Wt>=C.length){C.push(vt),Rt=Wt;break}else if(C[Wt]===null){C[Wt]=vt,Rt=Wt;break}if(Rt===-1)break}let bt=R[Rt];bt&&bt.connect(vt)}}let X=new L,ht=new L;function _t(Y,tt,vt){X.setFromMatrixPosition(tt.matrixWorld),ht.setFromMatrixPosition(vt.matrixWorld);let Rt=X.distanceTo(ht),bt=tt.projectionMatrix.elements,Wt=vt.projectionMatrix.elements,ne=bt[14]/(bt[10]-1),w=bt[14]/(bt[10]+1),j=(bt[9]+1)/bt[5],$=(bt[9]-1)/bt[5],J=(bt[8]-1)/bt[0],Z=(Wt[8]+1)/Wt[0],lt=ne*J,nt=ne*Z,ct=Rt/(-J+Z),Ft=ct*-J;if(tt.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Ft),Y.translateZ(ct),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),bt[10]===-1)Y.projectionMatrix.copy(tt.projectionMatrix),Y.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{let Nt=ne+ct,b=w+ct,_=lt-Ft,O=nt+(Rt-Ft),W=j*w/b*Nt,Q=$*w/b*Nt;Y.projectionMatrix.makePerspective(_,O,W,Q,Nt,b),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function yt(Y,tt){tt===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(tt.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let tt=Y.near,vt=Y.far;m.texture!==null&&(m.depthNear>0&&(tt=m.depthNear),m.depthFar>0&&(vt=m.depthFar)),N.near=x.near=S.near=tt,N.far=x.far=S.far=vt,(B!==N.near||z!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),B=N.near,z=N.far),N.layers.mask=Y.layers.mask|6,S.layers.mask=N.layers.mask&3,x.layers.mask=N.layers.mask&5;let Rt=Y.parent,bt=N.cameras;yt(N,Rt);for(let Wt=0;Wt<bt.length;Wt++)yt(bt[Wt],Rt);bt.length===2?_t(N,S,x):N.projectionMatrix.copy(S.projectionMatrix),Bt(Y,N,Rt)};function Bt(Y,tt,vt){vt===null?Y.matrix.copy(tt.matrixWorld):(Y.matrix.copy(vt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(tt.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(tt.projectionMatrix),Y.projectionMatrixInverse.copy(tt.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=fr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(p===null&&f===null))return c},this.setFoveation=function(Y){c=Y,p!==null&&(p.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(Y){return d[Y]};let qt=null;function Kt(Y,tt){if(h=tt.getViewerPose(l||a),g=tt,h!==null){let vt=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let Rt=!1;vt.length!==N.cameras.length&&(N.cameras.length=0,Rt=!0);for(let w=0;w<vt.length;w++){let j=vt[w],$=null;if(f!==null)$=f.getViewport(j);else{let Z=u.getViewSubImage(p,j);$=Z.viewport,w===0&&(t.setRenderTargetTextures(M,Z.colorTexture,Z.depthStencilTexture),t.setRenderTarget(M))}let J=A[w];J===void 0&&(J=new xe,J.layers.enable(w),J.viewport=new ce,A[w]=J),J.matrix.fromArray(j.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(j.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set($.x,$.y,$.width,$.height),w===0&&(N.matrix.copy(J.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Rt===!0&&N.cameras.push(J)}let bt=s.enabledFeatures;if(bt&&bt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let w=u.getDepthInformation(vt[0]);w&&w.isValid&&w.texture&&m.init(w,s.renderState)}if(bt&&bt.includes("camera-access")&&v){t.state.unbindTexture(),u=n.getBinding();for(let w=0;w<vt.length;w++){let j=vt[w].camera;if(j){let $=d[j];$||($=new ds,d[j]=$);let J=u.getCameraImage(j);$.sourceTexture=J}}}}for(let vt=0;vt<R.length;vt++){let Rt=C[vt],bt=R[vt];Rt!==null&&bt!==void 0&&bt.update(Rt,tt,l||a)}qt&&qt(Y,tt),tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:tt}),g=null}let Yt=new ah;Yt.setAnimationLoop(Kt),this.setAnimationLoop=function(Y){qt=Y},this.dispose=function(){}}},ii=new Ze,Qm=new ee;function jm(i,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,Wo(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,E,T,M){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),u(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),p(m,d),d.isMeshPhysicalMaterial&&f(m,d,M)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),v(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?c(m,d,E,T):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Ee&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Ee&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let E=t.get(d),T=E.envMap,M=E.envMapRotation;T&&(m.envMap.value=T,ii.copy(M),ii.x*=-1,ii.y*=-1,ii.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(ii.y*=-1,ii.z*=-1),m.envMapRotation.value.setFromMatrix4(Qm.makeRotationFromEuler(ii)),m.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,E,T){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*E,m.scale.value=T*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function p(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function f(m,d,E){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Ee&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function v(m,d){let E=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function tg(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(E,T){let M=T.program;n.uniformBlockBinding(E,M)}function l(E,T){let M=s[E.id];M===void 0&&(g(E),M=h(E),s[E.id]=M,E.addEventListener("dispose",m));let R=T.program;n.updateUBOMapping(E,R);let C=t.render.frame;r[E.id]!==C&&(p(E),r[E.id]=C)}function h(E){let T=u();E.__bindingPointIndex=T;let M=i.createBuffer(),R=E.__size,C=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,R,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,T,M),M}function u(){for(let E=0;E<o;E++)if(a.indexOf(E)===-1)return a.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(E){let T=s[E.id],M=E.uniforms,R=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let C=0,I=M.length;C<I;C++){let F=Array.isArray(M[C])?M[C]:[M[C]];for(let S=0,x=F.length;S<x;S++){let A=F[S];if(f(A,C,S,R)===!0){let N=A.__offset,B=Array.isArray(A.value)?A.value:[A.value],z=0;for(let G=0;G<B.length;G++){let H=B[G],et=v(H);typeof H=="number"||typeof H=="boolean"?(A.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,N+z,A.__data)):H.isMatrix3?(A.__data[0]=H.elements[0],A.__data[1]=H.elements[1],A.__data[2]=H.elements[2],A.__data[3]=0,A.__data[4]=H.elements[3],A.__data[5]=H.elements[4],A.__data[6]=H.elements[5],A.__data[7]=0,A.__data[8]=H.elements[6],A.__data[9]=H.elements[7],A.__data[10]=H.elements[8],A.__data[11]=0):(H.toArray(A.__data,z),z+=et.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(E,T,M,R){let C=E.value,I=T+"_"+M;if(R[I]===void 0)return typeof C=="number"||typeof C=="boolean"?R[I]=C:R[I]=C.clone(),!0;{let F=R[I];if(typeof C=="number"||typeof C=="boolean"){if(F!==C)return R[I]=C,!0}else if(F.equals(C)===!1)return F.copy(C),!0}return!1}function g(E){let T=E.uniforms,M=0,R=16;for(let I=0,F=T.length;I<F;I++){let S=Array.isArray(T[I])?T[I]:[T[I]];for(let x=0,A=S.length;x<A;x++){let N=S[x],B=Array.isArray(N.value)?N.value:[N.value];for(let z=0,G=B.length;z<G;z++){let H=B[z],et=v(H),X=M%R,ht=X%et.boundary,_t=X+ht;M+=ht,_t!==0&&R-_t<et.storage&&(M+=R-_t),N.__data=new Float32Array(et.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=M,M+=et.storage}}}let C=M%R;return C>0&&(M+=R-C),E.__size=M,E.__cache={},this}function v(E){let T={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(T.boundary=4,T.storage=4):E.isVector2?(T.boundary=8,T.storage=8):E.isVector3||E.isColor?(T.boundary=16,T.storage=12):E.isVector4?(T.boundary=16,T.storage=16):E.isMatrix3?(T.boundary=48,T.storage=48):E.isMatrix4?(T.boundary=64,T.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),T}function m(E){let T=E.target;T.removeEventListener("dispose",m);let M=a.indexOf(T.__bindingPointIndex);a.splice(M,1),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function d(){for(let E in s)i.deleteBuffer(s[E]);a=[],s={},r={}}return{bind:c,update:l,dispose:d}}var Na=class{constructor(t={}){let{canvas:e=Cc(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let g=new Uint32Array(4),v=new Int32Array(4),m=null,d=null,E=[],T=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,R=!1;this._outputColorSpace=Me;let C=0,I=0,F=null,S=-1,x=null,A=new ce,N=new ce,B=null,z=new kt(0),G=0,H=e.width,et=e.height,X=1,ht=null,_t=null,yt=new ce(0,0,H,et),Bt=new ce(0,0,H,et),qt=!1,Kt=new Ci,Yt=!1,Y=!1,tt=new ee,vt=new L,Rt=new ce,bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Wt=!1;function ne(){return F===null?X:1}let w=n;function j(y,D){return e.getContext(y,D)}try{let y={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",ut,!1),e.addEventListener("webglcontextrestored",Mt,!1),e.addEventListener("webglcontextcreationerror",st,!1),w===null){let D="webgl2";if(w=j(D,y),w===null)throw j(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(y){throw console.error("THREE.WebGLRenderer: "+y.message),y}let $,J,Z,lt,nt,ct,Ft,Nt,b,_,O,W,Q,q,At,ot,Tt,Et,it,gt,Dt,Ct,pt,Vt;function P(){$=new xp(w),$.init(),Ct=new Jm(w,$),J=new up(w,$,t,Ct),Z=new Ym(w,$),J.reversedDepthBuffer&&p&&Z.buffers.depth.setReversed(!0),lt=new Mp(w),nt=new Um,ct=new Zm(w,$,Z,nt,J,Ct,lt),Ft=new fp(M),Nt=new _p(M),b=new wu(w),pt=new cp(w,b),_=new vp(w,b,lt,pt),O=new bp(w,_,b,lt),it=new Sp(w,J,ct),ot=new dp(nt),W=new Dm(M,Ft,Nt,$,J,pt,ot),Q=new jm(M,nt),q=new Fm,At=new Hm($),Et=new lp(M,Ft,Nt,Z,O,f,c),Tt=new Xm(M,O,J),Vt=new tg(w,lt,J,Z),gt=new hp(w,$,lt),Dt=new yp(w,$,lt),lt.programs=W.programs,M.capabilities=J,M.extensions=$,M.properties=nt,M.renderLists=q,M.shadowMap=Tt,M.state=Z,M.info=lt}P();let at=new ll(M,w);this.xr=at,this.getContext=function(){return w},this.getContextAttributes=function(){return w.getContextAttributes()},this.forceContextLoss=function(){let y=$.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=$.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(y){y!==void 0&&(X=y,this.setSize(H,et,!1))},this.getSize=function(y){return y.set(H,et)},this.setSize=function(y,D,V=!0){if(at.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=y,et=D,e.width=Math.floor(y*X),e.height=Math.floor(D*X),V===!0&&(e.style.width=y+"px",e.style.height=D+"px"),this.setViewport(0,0,y,D)},this.getDrawingBufferSize=function(y){return y.set(H*X,et*X).floor()},this.setDrawingBufferSize=function(y,D,V){H=y,et=D,X=V,e.width=Math.floor(y*V),e.height=Math.floor(D*V),this.setViewport(0,0,y,D)},this.getCurrentViewport=function(y){return y.copy(A)},this.getViewport=function(y){return y.copy(yt)},this.setViewport=function(y,D,V,k){y.isVector4?yt.set(y.x,y.y,y.z,y.w):yt.set(y,D,V,k),Z.viewport(A.copy(yt).multiplyScalar(X).round())},this.getScissor=function(y){return y.copy(Bt)},this.setScissor=function(y,D,V,k){y.isVector4?Bt.set(y.x,y.y,y.z,y.w):Bt.set(y,D,V,k),Z.scissor(N.copy(Bt).multiplyScalar(X).round())},this.getScissorTest=function(){return qt},this.setScissorTest=function(y){Z.setScissorTest(qt=y)},this.setOpaqueSort=function(y){ht=y},this.setTransparentSort=function(y){_t=y},this.getClearColor=function(y){return y.copy(Et.getClearColor())},this.setClearColor=function(){Et.setClearColor(...arguments)},this.getClearAlpha=function(){return Et.getClearAlpha()},this.setClearAlpha=function(){Et.setClearAlpha(...arguments)},this.clear=function(y=!0,D=!0,V=!0){let k=0;if(y){let U=!1;if(F!==null){let rt=F.texture.format;U=rt===ia||rt===na||rt===ea}if(U){let rt=F.texture.type,mt=rt===$e||rt===On||rt===Di||rt===Ni||rt===Qr||rt===jr,St=Et.getClearColor(),xt=Et.getClearAlpha(),Lt=St.r,Ut=St.g,It=St.b;mt?(g[0]=Lt,g[1]=Ut,g[2]=It,g[3]=xt,w.clearBufferuiv(w.COLOR,0,g)):(v[0]=Lt,v[1]=Ut,v[2]=It,v[3]=xt,w.clearBufferiv(w.COLOR,0,v))}else k|=w.COLOR_BUFFER_BIT}D&&(k|=w.DEPTH_BUFFER_BIT),V&&(k|=w.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),w.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ut,!1),e.removeEventListener("webglcontextrestored",Mt,!1),e.removeEventListener("webglcontextcreationerror",st,!1),Et.dispose(),q.dispose(),At.dispose(),nt.dispose(),Ft.dispose(),Nt.dispose(),O.dispose(),pt.dispose(),Vt.dispose(),W.dispose(),at.dispose(),at.removeEventListener("sessionstart",Qe),at.removeEventListener("sessionend",ul),Bn.stop()};function ut(y){y.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function Mt(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let y=lt.autoReset,D=Tt.enabled,V=Tt.autoUpdate,k=Tt.needsUpdate,U=Tt.type;P(),lt.autoReset=y,Tt.enabled=D,Tt.autoUpdate=V,Tt.needsUpdate=k,Tt.type=U}function st(y){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function K(y){let D=y.target;D.removeEventListener("dispose",K),wt(D)}function wt(y){Ot(y),nt.remove(y)}function Ot(y){let D=nt.get(y).programs;D!==void 0&&(D.forEach(function(V){W.releaseProgram(V)}),y.isShaderMaterial&&W.releaseShaderCache(y))}this.renderBufferDirect=function(y,D,V,k,U,rt){D===null&&(D=bt);let mt=U.isMesh&&U.matrixWorld.determinant()<0,St=fh(y,D,V,k,U);Z.setMaterial(k,mt);let xt=V.index,Lt=1;if(k.wireframe===!0){if(xt=_.getWireframeAttribute(V),xt===void 0)return;Lt=2}let Ut=V.drawRange,It=V.attributes.position,Xt=Ut.start*Lt,jt=(Ut.start+Ut.count)*Lt;rt!==null&&(Xt=Math.max(Xt,rt.start*Lt),jt=Math.min(jt,(rt.start+rt.count)*Lt)),xt!==null?(Xt=Math.max(Xt,0),jt=Math.min(jt,xt.count)):It!=null&&(Xt=Math.max(Xt,0),jt=Math.min(jt,It.count));let he=jt-Xt;if(he<0||he===1/0)return;pt.setup(U,k,St,V,xt);let se,te=gt;if(xt!==null&&(se=b.get(xt),te=Dt,te.setIndex(se)),U.isMesh)k.wireframe===!0?(Z.setLineWidth(k.wireframeLinewidth*ne()),te.setMode(w.LINES)):te.setMode(w.TRIANGLES);else if(U.isLine){let Pt=k.linewidth;Pt===void 0&&(Pt=1),Z.setLineWidth(Pt*ne()),U.isLineSegments?te.setMode(w.LINES):U.isLineLoop?te.setMode(w.LINE_LOOP):te.setMode(w.LINE_STRIP)}else U.isPoints?te.setMode(w.POINTS):U.isSprite&&te.setMode(w.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)Ti("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),te.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if($.get("WEBGL_multi_draw"))te.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{let Pt=U._multiDrawStarts,ae=U._multiDrawCounts,Jt=U._multiDrawCount,Ie=xt?b.get(xt).bytesPerElement:1,ai=nt.get(k).currentProgram.getUniforms();for(let Pe=0;Pe<Jt;Pe++)ai.setValue(w,"_gl_DrawID",Pe),te.render(Pt[Pe]/Ie,ae[Pe])}else if(U.isInstancedMesh)te.renderInstances(Xt,he,U.count);else if(V.isInstancedBufferGeometry){let Pt=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,ae=Math.min(V.instanceCount,Pt);te.renderInstances(Xt,he,ae)}else te.render(Xt,he)};function ie(y,D,V){y.transparent===!0&&y.side===Ve&&y.forceSinglePass===!1?(y.side=Ee,y.needsUpdate=!0,Os(y,D,V),y.side=pn,y.needsUpdate=!0,Os(y,D,V),y.side=Ve):Os(y,D,V)}this.compile=function(y,D,V=null){V===null&&(V=y),d=At.get(V),d.init(D),T.push(d),V.traverseVisible(function(U){U.isLight&&U.layers.test(D.layers)&&(d.pushLight(U),U.castShadow&&d.pushShadow(U))}),y!==V&&y.traverseVisible(function(U){U.isLight&&U.layers.test(D.layers)&&(d.pushLight(U),U.castShadow&&d.pushShadow(U))}),d.setupLights();let k=new Set;return y.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;let rt=U.material;if(rt)if(Array.isArray(rt))for(let mt=0;mt<rt.length;mt++){let St=rt[mt];ie(St,V,U),k.add(St)}else ie(rt,V,U),k.add(rt)}),d=T.pop(),k},this.compileAsync=function(y,D,V=null){let k=this.compile(y,D,V);return new Promise(U=>{function rt(){if(k.forEach(function(mt){nt.get(mt).currentProgram.isReady()&&k.delete(mt)}),k.size===0){U(y);return}setTimeout(rt,10)}$.get("KHR_parallel_shader_compile")!==null?rt():setTimeout(rt,10)})};let $t=null;function on(y){$t&&$t(y)}function Qe(){Bn.stop()}function ul(){Bn.start()}let Bn=new ah;Bn.setAnimationLoop(on),typeof self<"u"&&Bn.setContext(self),this.setAnimationLoop=function(y){$t=y,at.setAnimationLoop(y),y===null?Bn.stop():Bn.start()},at.addEventListener("sessionstart",Qe),at.addEventListener("sessionend",ul),this.render=function(y,D){if(D!==void 0&&D.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(at.cameraAutoUpdate===!0&&at.updateCamera(D),D=at.getCamera()),y.isScene===!0&&y.onBeforeRender(M,y,D,F),d=At.get(y,T.length),d.init(D),T.push(d),tt.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),Kt.setFromProjectionMatrix(tt,qe,D.reversedDepth),Y=this.localClippingEnabled,Yt=ot.init(this.clippingPlanes,Y),m=q.get(y,E.length),m.init(),E.push(m),at.enabled===!0&&at.isPresenting===!0){let rt=M.xr.getDepthSensingMesh();rt!==null&&Ba(rt,D,-1/0,M.sortObjects)}Ba(y,D,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(ht,_t),Wt=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,Wt&&Et.addToRenderList(m,y),this.info.render.frame++,Yt===!0&&ot.beginShadows();let V=d.state.shadowsArray;Tt.render(V,y,D),Yt===!0&&ot.endShadows(),this.info.autoReset===!0&&this.info.reset();let k=m.opaque,U=m.transmissive;if(d.setupLights(),D.isArrayCamera){let rt=D.cameras;if(U.length>0)for(let mt=0,St=rt.length;mt<St;mt++){let xt=rt[mt];fl(k,U,y,xt)}Wt&&Et.render(y);for(let mt=0,St=rt.length;mt<St;mt++){let xt=rt[mt];dl(m,y,xt,xt.viewport)}}else U.length>0&&fl(k,U,y,D),Wt&&Et.render(y),dl(m,y,D);F!==null&&I===0&&(ct.updateMultisampleRenderTarget(F),ct.updateRenderTargetMipmap(F)),y.isScene===!0&&y.onAfterRender(M,y,D),pt.resetDefaultState(),S=-1,x=null,T.pop(),T.length>0?(d=T[T.length-1],Yt===!0&&ot.setGlobalState(M.clippingPlanes,d.state.camera)):d=null,E.pop(),E.length>0?m=E[E.length-1]:m=null};function Ba(y,D,V,k){if(y.visible===!1)return;if(y.layers.test(D.layers)){if(y.isGroup)V=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(D);else if(y.isLight)d.pushLight(y),y.castShadow&&d.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||Kt.intersectsSprite(y)){k&&Rt.setFromMatrixPosition(y.matrixWorld).applyMatrix4(tt);let mt=O.update(y),St=y.material;St.visible&&m.push(y,mt,St,V,Rt.z,null)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||Kt.intersectsObject(y))){let mt=O.update(y),St=y.material;if(k&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Rt.copy(y.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),Rt.copy(mt.boundingSphere.center)),Rt.applyMatrix4(y.matrixWorld).applyMatrix4(tt)),Array.isArray(St)){let xt=mt.groups;for(let Lt=0,Ut=xt.length;Lt<Ut;Lt++){let It=xt[Lt],Xt=St[It.materialIndex];Xt&&Xt.visible&&m.push(y,mt,Xt,V,Rt.z,It)}}else St.visible&&m.push(y,mt,St,V,Rt.z,null)}}let rt=y.children;for(let mt=0,St=rt.length;mt<St;mt++)Ba(rt[mt],D,V,k)}function dl(y,D,V,k){let U=y.opaque,rt=y.transmissive,mt=y.transparent;d.setupLightsView(V),Yt===!0&&ot.setGlobalState(M.clippingPlanes,V),k&&Z.viewport(A.copy(k)),U.length>0&&Fs(U,D,V),rt.length>0&&Fs(rt,D,V),mt.length>0&&Fs(mt,D,V),Z.buffers.depth.setTest(!0),Z.buffers.depth.setMask(!0),Z.buffers.color.setMask(!0),Z.setPolygonOffset(!1)}function fl(y,D,V,k){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[k.id]===void 0&&(d.state.transmissionRenderTarget[k.id]=new nn(1,1,{generateMipmaps:!0,type:$.has("EXT_color_buffer_half_float")||$.has("EXT_color_buffer_float")?Ui:$e,minFilter:Fn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Zt.workingColorSpace}));let rt=d.state.transmissionRenderTarget[k.id],mt=k.viewport||A;rt.setSize(mt.z*M.transmissionResolutionScale,mt.w*M.transmissionResolutionScale);let St=M.getRenderTarget(),xt=M.getActiveCubeFace(),Lt=M.getActiveMipmapLevel();M.setRenderTarget(rt),M.getClearColor(z),G=M.getClearAlpha(),G<1&&M.setClearColor(16777215,.5),M.clear(),Wt&&Et.render(V);let Ut=M.toneMapping;M.toneMapping=xn;let It=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),d.setupLightsView(k),Yt===!0&&ot.setGlobalState(M.clippingPlanes,k),Fs(y,V,k),ct.updateMultisampleRenderTarget(rt),ct.updateRenderTargetMipmap(rt),$.has("WEBGL_multisampled_render_to_texture")===!1){let Xt=!1;for(let jt=0,he=D.length;jt<he;jt++){let se=D[jt],te=se.object,Pt=se.geometry,ae=se.material,Jt=se.group;if(ae.side===Ve&&te.layers.test(k.layers)){let Ie=ae.side;ae.side=Ee,ae.needsUpdate=!0,pl(te,V,k,Pt,ae,Jt),ae.side=Ie,ae.needsUpdate=!0,Xt=!0}}Xt===!0&&(ct.updateMultisampleRenderTarget(rt),ct.updateRenderTargetMipmap(rt))}M.setRenderTarget(St,xt,Lt),M.setClearColor(z,G),It!==void 0&&(k.viewport=It),M.toneMapping=Ut}function Fs(y,D,V){let k=D.isScene===!0?D.overrideMaterial:null;for(let U=0,rt=y.length;U<rt;U++){let mt=y[U],St=mt.object,xt=mt.geometry,Lt=mt.group,Ut=mt.material;Ut.allowOverride===!0&&k!==null&&(Ut=k),St.layers.test(V.layers)&&pl(St,D,V,xt,Ut,Lt)}}function pl(y,D,V,k,U,rt){y.onBeforeRender(M,D,V,k,U,rt),y.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),U.onBeforeRender(M,D,V,k,y,rt),U.transparent===!0&&U.side===Ve&&U.forceSinglePass===!1?(U.side=Ee,U.needsUpdate=!0,M.renderBufferDirect(V,D,k,U,y,rt),U.side=pn,U.needsUpdate=!0,M.renderBufferDirect(V,D,k,U,y,rt),U.side=Ve):M.renderBufferDirect(V,D,k,U,y,rt),y.onAfterRender(M,D,V,k,U,rt)}function Os(y,D,V){D.isScene!==!0&&(D=bt);let k=nt.get(y),U=d.state.lights,rt=d.state.shadowsArray,mt=U.state.version,St=W.getParameters(y,U.state,rt,D,V),xt=W.getProgramCacheKey(St),Lt=k.programs;k.environment=y.isMeshStandardMaterial?D.environment:null,k.fog=D.fog,k.envMap=(y.isMeshStandardMaterial?Nt:Ft).get(y.envMap||k.environment),k.envMapRotation=k.environment!==null&&y.envMap===null?D.environmentRotation:y.envMapRotation,Lt===void 0&&(y.addEventListener("dispose",K),Lt=new Map,k.programs=Lt);let Ut=Lt.get(xt);if(Ut!==void 0){if(k.currentProgram===Ut&&k.lightsStateVersion===mt)return gl(y,St),Ut}else St.uniforms=W.getUniforms(y),y.onBeforeCompile(St,M),Ut=W.acquireProgram(St,xt),Lt.set(xt,Ut),k.uniforms=St.uniforms;let It=k.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(It.clippingPlanes=ot.uniform),gl(y,St),k.needsLights=mh(y),k.lightsStateVersion=mt,k.needsLights&&(It.ambientLightColor.value=U.state.ambient,It.lightProbe.value=U.state.probe,It.directionalLights.value=U.state.directional,It.directionalLightShadows.value=U.state.directionalShadow,It.spotLights.value=U.state.spot,It.spotLightShadows.value=U.state.spotShadow,It.rectAreaLights.value=U.state.rectArea,It.ltc_1.value=U.state.rectAreaLTC1,It.ltc_2.value=U.state.rectAreaLTC2,It.pointLights.value=U.state.point,It.pointLightShadows.value=U.state.pointShadow,It.hemisphereLights.value=U.state.hemi,It.directionalShadowMap.value=U.state.directionalShadowMap,It.directionalShadowMatrix.value=U.state.directionalShadowMatrix,It.spotShadowMap.value=U.state.spotShadowMap,It.spotLightMatrix.value=U.state.spotLightMatrix,It.spotLightMap.value=U.state.spotLightMap,It.pointShadowMap.value=U.state.pointShadowMap,It.pointShadowMatrix.value=U.state.pointShadowMatrix),k.currentProgram=Ut,k.uniformsList=null,Ut}function ml(y){if(y.uniformsList===null){let D=y.currentProgram.getUniforms();y.uniformsList=Vi.seqWithValue(D.seq,y.uniforms)}return y.uniformsList}function gl(y,D){let V=nt.get(y);V.outputColorSpace=D.outputColorSpace,V.batching=D.batching,V.batchingColor=D.batchingColor,V.instancing=D.instancing,V.instancingColor=D.instancingColor,V.instancingMorph=D.instancingMorph,V.skinning=D.skinning,V.morphTargets=D.morphTargets,V.morphNormals=D.morphNormals,V.morphColors=D.morphColors,V.morphTargetsCount=D.morphTargetsCount,V.numClippingPlanes=D.numClippingPlanes,V.numIntersection=D.numClipIntersection,V.vertexAlphas=D.vertexAlphas,V.vertexTangents=D.vertexTangents,V.toneMapping=D.toneMapping}function fh(y,D,V,k,U){D.isScene!==!0&&(D=bt),ct.resetTextureUnits();let rt=D.fog,mt=k.isMeshStandardMaterial?D.environment:null,St=F===null?M.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:Yn,xt=(k.isMeshStandardMaterial?Nt:Ft).get(k.envMap||mt),Lt=k.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Ut=!!V.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),It=!!V.morphAttributes.position,Xt=!!V.morphAttributes.normal,jt=!!V.morphAttributes.color,he=xn;k.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(he=M.toneMapping);let se=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,te=se!==void 0?se.length:0,Pt=nt.get(k),ae=d.state.lights;if(Yt===!0&&(Y===!0||y!==x)){let ye=y===x&&k.id===S;ot.setState(k,y,ye)}let Jt=!1;k.version===Pt.__version?(Pt.needsLights&&Pt.lightsStateVersion!==ae.state.version||Pt.outputColorSpace!==St||U.isBatchedMesh&&Pt.batching===!1||!U.isBatchedMesh&&Pt.batching===!0||U.isBatchedMesh&&Pt.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&Pt.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&Pt.instancing===!1||!U.isInstancedMesh&&Pt.instancing===!0||U.isSkinnedMesh&&Pt.skinning===!1||!U.isSkinnedMesh&&Pt.skinning===!0||U.isInstancedMesh&&Pt.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&Pt.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&Pt.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&Pt.instancingMorph===!1&&U.morphTexture!==null||Pt.envMap!==xt||k.fog===!0&&Pt.fog!==rt||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==ot.numPlanes||Pt.numIntersection!==ot.numIntersection)||Pt.vertexAlphas!==Lt||Pt.vertexTangents!==Ut||Pt.morphTargets!==It||Pt.morphNormals!==Xt||Pt.morphColors!==jt||Pt.toneMapping!==he||Pt.morphTargetsCount!==te)&&(Jt=!0):(Jt=!0,Pt.__version=k.version);let Ie=Pt.currentProgram;Jt===!0&&(Ie=Os(k,D,U));let ai=!1,Pe=!1,Gi=!1,oe=Ie.getUniforms(),Fe=Pt.uniforms;if(Z.useProgram(Ie.program)&&(ai=!0,Pe=!0,Gi=!0),k.id!==S&&(S=k.id,Pe=!0),ai||x!==y){Z.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),oe.setValue(w,"projectionMatrix",y.projectionMatrix),oe.setValue(w,"viewMatrix",y.matrixWorldInverse);let we=oe.map.cameraPosition;we!==void 0&&we.setValue(w,vt.setFromMatrixPosition(y.matrixWorld)),J.logarithmicDepthBuffer&&oe.setValue(w,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&oe.setValue(w,"isOrthographic",y.isOrthographicCamera===!0),x!==y&&(x=y,Pe=!0,Gi=!0)}if(U.isSkinnedMesh){oe.setOptional(w,U,"bindMatrix"),oe.setOptional(w,U,"bindMatrixInverse");let ye=U.skeleton;ye&&(ye.boneTexture===null&&ye.computeBoneTexture(),oe.setValue(w,"boneTexture",ye.boneTexture,ct))}U.isBatchedMesh&&(oe.setOptional(w,U,"batchingTexture"),oe.setValue(w,"batchingTexture",U._matricesTexture,ct),oe.setOptional(w,U,"batchingIdTexture"),oe.setValue(w,"batchingIdTexture",U._indirectTexture,ct),oe.setOptional(w,U,"batchingColorTexture"),U._colorsTexture!==null&&oe.setValue(w,"batchingColorTexture",U._colorsTexture,ct));let Oe=V.morphAttributes;if((Oe.position!==void 0||Oe.normal!==void 0||Oe.color!==void 0)&&it.update(U,V,Ie),(Pe||Pt.receiveShadow!==U.receiveShadow)&&(Pt.receiveShadow=U.receiveShadow,oe.setValue(w,"receiveShadow",U.receiveShadow)),k.isMeshGouraudMaterial&&k.envMap!==null&&(Fe.envMap.value=xt,Fe.flipEnvMap.value=xt.isCubeTexture&&xt.isRenderTargetTexture===!1?-1:1),k.isMeshStandardMaterial&&k.envMap===null&&D.environment!==null&&(Fe.envMapIntensity.value=D.environmentIntensity),Pe&&(oe.setValue(w,"toneMappingExposure",M.toneMappingExposure),Pt.needsLights&&ph(Fe,Gi),rt&&k.fog===!0&&Q.refreshFogUniforms(Fe,rt),Q.refreshMaterialUniforms(Fe,k,X,et,d.state.transmissionRenderTarget[y.id]),Vi.upload(w,ml(Pt),Fe,ct)),k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(Vi.upload(w,ml(Pt),Fe,ct),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&oe.setValue(w,"center",U.center),oe.setValue(w,"modelViewMatrix",U.modelViewMatrix),oe.setValue(w,"normalMatrix",U.normalMatrix),oe.setValue(w,"modelMatrix",U.matrixWorld),k.isShaderMaterial||k.isRawShaderMaterial){let ye=k.uniformsGroups;for(let we=0,za=ye.length;we<za;we++){let zn=ye[we];Vt.update(zn,Ie),Vt.bind(zn,Ie)}}return Ie}function ph(y,D){y.ambientLightColor.needsUpdate=D,y.lightProbe.needsUpdate=D,y.directionalLights.needsUpdate=D,y.directionalLightShadows.needsUpdate=D,y.pointLights.needsUpdate=D,y.pointLightShadows.needsUpdate=D,y.spotLights.needsUpdate=D,y.spotLightShadows.needsUpdate=D,y.rectAreaLights.needsUpdate=D,y.hemisphereLights.needsUpdate=D}function mh(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(y,D,V){let k=nt.get(y);k.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),nt.get(y.texture).__webglTexture=D,nt.get(y.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:V,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,D){let V=nt.get(y);V.__webglFramebuffer=D,V.__useDefaultFramebuffer=D===void 0};let gh=w.createFramebuffer();this.setRenderTarget=function(y,D=0,V=0){F=y,C=D,I=V;let k=!0,U=null,rt=!1,mt=!1;if(y){let xt=nt.get(y);if(xt.__useDefaultFramebuffer!==void 0)Z.bindFramebuffer(w.FRAMEBUFFER,null),k=!1;else if(xt.__webglFramebuffer===void 0)ct.setupRenderTarget(y);else if(xt.__hasExternalTextures)ct.rebindTextures(y,nt.get(y.texture).__webglTexture,nt.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let It=y.depthTexture;if(xt.__boundDepthTexture!==It){if(It!==null&&nt.has(It)&&(y.width!==It.image.width||y.height!==It.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ct.setupDepthRenderbuffer(y)}}let Lt=y.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&(mt=!0);let Ut=nt.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Ut[D])?U=Ut[D][V]:U=Ut[D],rt=!0):y.samples>0&&ct.useMultisampledRTT(y)===!1?U=nt.get(y).__webglMultisampledFramebuffer:Array.isArray(Ut)?U=Ut[V]:U=Ut,A.copy(y.viewport),N.copy(y.scissor),B=y.scissorTest}else A.copy(yt).multiplyScalar(X).floor(),N.copy(Bt).multiplyScalar(X).floor(),B=qt;if(V!==0&&(U=gh),Z.bindFramebuffer(w.FRAMEBUFFER,U)&&k&&Z.drawBuffers(y,U),Z.viewport(A),Z.scissor(N),Z.setScissorTest(B),rt){let xt=nt.get(y.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_CUBE_MAP_POSITIVE_X+D,xt.__webglTexture,V)}else if(mt){let xt=D;for(let Lt=0;Lt<y.textures.length;Lt++){let Ut=nt.get(y.textures[Lt]);w.framebufferTextureLayer(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0+Lt,Ut.__webglTexture,V,xt)}}else if(y!==null&&V!==0){let xt=nt.get(y.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,xt.__webglTexture,V)}S=-1},this.readRenderTargetPixels=function(y,D,V,k,U,rt,mt,St=0){if(!(y&&y.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xt=nt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&mt!==void 0&&(xt=xt[mt]),xt){Z.bindFramebuffer(w.FRAMEBUFFER,xt);try{let Lt=y.textures[St],Ut=Lt.format,It=Lt.type;if(!J.textureFormatReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!J.textureTypeReadable(It)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=y.width-k&&V>=0&&V<=y.height-U&&(y.textures.length>1&&w.readBuffer(w.COLOR_ATTACHMENT0+St),w.readPixels(D,V,k,U,Ct.convert(Ut),Ct.convert(It),rt))}finally{let Lt=F!==null?nt.get(F).__webglFramebuffer:null;Z.bindFramebuffer(w.FRAMEBUFFER,Lt)}}},this.readRenderTargetPixelsAsync=async function(y,D,V,k,U,rt,mt,St=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xt=nt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&mt!==void 0&&(xt=xt[mt]),xt)if(D>=0&&D<=y.width-k&&V>=0&&V<=y.height-U){Z.bindFramebuffer(w.FRAMEBUFFER,xt);let Lt=y.textures[St],Ut=Lt.format,It=Lt.type;if(!J.textureFormatReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!J.textureTypeReadable(It))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Xt=w.createBuffer();w.bindBuffer(w.PIXEL_PACK_BUFFER,Xt),w.bufferData(w.PIXEL_PACK_BUFFER,rt.byteLength,w.STREAM_READ),y.textures.length>1&&w.readBuffer(w.COLOR_ATTACHMENT0+St),w.readPixels(D,V,k,U,Ct.convert(Ut),Ct.convert(It),0);let jt=F!==null?nt.get(F).__webglFramebuffer:null;Z.bindFramebuffer(w.FRAMEBUFFER,jt);let he=w.fenceSync(w.SYNC_GPU_COMMANDS_COMPLETE,0);return w.flush(),await Rc(w,he,4),w.bindBuffer(w.PIXEL_PACK_BUFFER,Xt),w.getBufferSubData(w.PIXEL_PACK_BUFFER,0,rt),w.deleteBuffer(Xt),w.deleteSync(he),rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,D=null,V=0){let k=Math.pow(2,-V),U=Math.floor(y.image.width*k),rt=Math.floor(y.image.height*k),mt=D!==null?D.x:0,St=D!==null?D.y:0;ct.setTexture2D(y,0),w.copyTexSubImage2D(w.TEXTURE_2D,V,0,0,mt,St,U,rt),Z.unbindTexture()};let _h=w.createFramebuffer(),xh=w.createFramebuffer();this.copyTextureToTexture=function(y,D,V=null,k=null,U=0,rt=null){rt===null&&(U!==0?(Ti("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),rt=U,U=0):rt=0);let mt,St,xt,Lt,Ut,It,Xt,jt,he,se=y.isCompressedTexture?y.mipmaps[rt]:y.image;if(V!==null)mt=V.max.x-V.min.x,St=V.max.y-V.min.y,xt=V.isBox3?V.max.z-V.min.z:1,Lt=V.min.x,Ut=V.min.y,It=V.isBox3?V.min.z:0;else{let Oe=Math.pow(2,-U);mt=Math.floor(se.width*Oe),St=Math.floor(se.height*Oe),y.isDataArrayTexture?xt=se.depth:y.isData3DTexture?xt=Math.floor(se.depth*Oe):xt=1,Lt=0,Ut=0,It=0}k!==null?(Xt=k.x,jt=k.y,he=k.z):(Xt=0,jt=0,he=0);let te=Ct.convert(D.format),Pt=Ct.convert(D.type),ae;D.isData3DTexture?(ct.setTexture3D(D,0),ae=w.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(ct.setTexture2DArray(D,0),ae=w.TEXTURE_2D_ARRAY):(ct.setTexture2D(D,0),ae=w.TEXTURE_2D),w.pixelStorei(w.UNPACK_FLIP_Y_WEBGL,D.flipY),w.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),w.pixelStorei(w.UNPACK_ALIGNMENT,D.unpackAlignment);let Jt=w.getParameter(w.UNPACK_ROW_LENGTH),Ie=w.getParameter(w.UNPACK_IMAGE_HEIGHT),ai=w.getParameter(w.UNPACK_SKIP_PIXELS),Pe=w.getParameter(w.UNPACK_SKIP_ROWS),Gi=w.getParameter(w.UNPACK_SKIP_IMAGES);w.pixelStorei(w.UNPACK_ROW_LENGTH,se.width),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,se.height),w.pixelStorei(w.UNPACK_SKIP_PIXELS,Lt),w.pixelStorei(w.UNPACK_SKIP_ROWS,Ut),w.pixelStorei(w.UNPACK_SKIP_IMAGES,It);let oe=y.isDataArrayTexture||y.isData3DTexture,Fe=D.isDataArrayTexture||D.isData3DTexture;if(y.isDepthTexture){let Oe=nt.get(y),ye=nt.get(D),we=nt.get(Oe.__renderTarget),za=nt.get(ye.__renderTarget);Z.bindFramebuffer(w.READ_FRAMEBUFFER,we.__webglFramebuffer),Z.bindFramebuffer(w.DRAW_FRAMEBUFFER,za.__webglFramebuffer);for(let zn=0;zn<xt;zn++)oe&&(w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,nt.get(y).__webglTexture,U,It+zn),w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,nt.get(D).__webglTexture,rt,he+zn)),w.blitFramebuffer(Lt,Ut,mt,St,Xt,jt,mt,St,w.DEPTH_BUFFER_BIT,w.NEAREST);Z.bindFramebuffer(w.READ_FRAMEBUFFER,null),Z.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else if(U!==0||y.isRenderTargetTexture||nt.has(y)){let Oe=nt.get(y),ye=nt.get(D);Z.bindFramebuffer(w.READ_FRAMEBUFFER,_h),Z.bindFramebuffer(w.DRAW_FRAMEBUFFER,xh);for(let we=0;we<xt;we++)oe?w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,Oe.__webglTexture,U,It+we):w.framebufferTexture2D(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,Oe.__webglTexture,U),Fe?w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,ye.__webglTexture,rt,he+we):w.framebufferTexture2D(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,ye.__webglTexture,rt),U!==0?w.blitFramebuffer(Lt,Ut,mt,St,Xt,jt,mt,St,w.COLOR_BUFFER_BIT,w.NEAREST):Fe?w.copyTexSubImage3D(ae,rt,Xt,jt,he+we,Lt,Ut,mt,St):w.copyTexSubImage2D(ae,rt,Xt,jt,Lt,Ut,mt,St);Z.bindFramebuffer(w.READ_FRAMEBUFFER,null),Z.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else Fe?y.isDataTexture||y.isData3DTexture?w.texSubImage3D(ae,rt,Xt,jt,he,mt,St,xt,te,Pt,se.data):D.isCompressedArrayTexture?w.compressedTexSubImage3D(ae,rt,Xt,jt,he,mt,St,xt,te,se.data):w.texSubImage3D(ae,rt,Xt,jt,he,mt,St,xt,te,Pt,se):y.isDataTexture?w.texSubImage2D(w.TEXTURE_2D,rt,Xt,jt,mt,St,te,Pt,se.data):y.isCompressedTexture?w.compressedTexSubImage2D(w.TEXTURE_2D,rt,Xt,jt,se.width,se.height,te,se.data):w.texSubImage2D(w.TEXTURE_2D,rt,Xt,jt,mt,St,te,Pt,se);w.pixelStorei(w.UNPACK_ROW_LENGTH,Jt),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,Ie),w.pixelStorei(w.UNPACK_SKIP_PIXELS,ai),w.pixelStorei(w.UNPACK_SKIP_ROWS,Pe),w.pixelStorei(w.UNPACK_SKIP_IMAGES,Gi),rt===0&&D.generateMipmaps&&w.generateMipmap(ae),Z.unbindTexture()},this.initRenderTarget=function(y){nt.get(y).__webglFramebuffer===void 0&&ct.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?ct.setTextureCube(y,0):y.isData3DTexture?ct.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?ct.setTexture2DArray(y,0):ct.setTexture2D(y,0),Z.unbindTexture()},this.resetState=function(){C=0,I=0,F=null,Z.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qe}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Zt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Zt._getUnpackColorSpace()}};var Ds=new L;function He(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;Ds.copy(t),Ds[n]=0,Ds.normalize();let l=.5*a/(a+o),h=1-Ds.angleTo(i)/c;return Math.sign(Ds[e])===1?h*l:o/(a+o)+l+l*(1-h)}var Oa=class i extends Ln{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let c=new L,l=new L,h=new L(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,p=this.attributes.normal.array,f=this.attributes.uv.array,g=u.length/6,v=new L,m=.5/a;for(let d=0,E=0;d<u.length;d+=3,E+=2)switch(c.fromArray(u,d),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),u[d+0]=h.x*Math.sign(c.x)+l.x*r,u[d+1]=h.y*Math.sign(c.y)+l.y*r,u[d+2]=h.z*Math.sign(c.z)+l.z*r,p[d+0]=l.x,p[d+1]=l.y,p[d+2]=l.z,Math.floor(d/g)){case 0:v.set(1,0,0),f[E+0]=He(v,l,"z","y",r,n),f[E+1]=1-He(v,l,"y","z",r,e);break;case 1:v.set(-1,0,0),f[E+0]=1-He(v,l,"z","y",r,n),f[E+1]=1-He(v,l,"y","z",r,e);break;case 2:v.set(0,1,0),f[E+0]=1-He(v,l,"x","z",r,t),f[E+1]=He(v,l,"z","x",r,n);break;case 3:v.set(0,-1,0),f[E+0]=1-He(v,l,"x","z",r,t),f[E+1]=1-He(v,l,"z","x",r,n);break;case 4:v.set(0,0,1),f[E+0]=1-He(v,l,"x","y",r,t),f[E+1]=1-He(v,l,"y","x",r,e);break;case 5:v.set(0,0,-1),f[E+0]=He(v,l,"x","y",r,t),f[E+1]=1-He(v,l,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var uh="data:image/webp;base64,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";var dh=document.documentElement,Us=document.querySelector(".hero"),Ns=document.querySelector(".lap canvas"),hl=()=>dh.classList.remove("live");function ig(i){let t=new Ai,e=new Ai;e.background=new kt(397325);let n=(x,A,N,B,z,G,H=16777215)=>{let et=new me(new $n(B,z),new Pn({color:new kt(H).multiplyScalar(G),side:Ve}));et.position.set(x,A,N),et.lookAt(0,0,0),e.add(et)};n(0,7,1,9,4,2.6),n(-7,2.5,2,2.2,6,7,14679017),n(7,3,1,1.6,6,5),n(0,2,8,8,2,1.2),n(0,3,-8,10,3,2.5,12576976);let s=new ki(i);t.environment=s.fromScene(e,.02).texture,s.dispose();let r=new Es(16777215,2.2);r.position.set(-.8,8,2.2),r.castShadow=!0,r.shadow.mapSize.set(1024,1024),r.shadow.radius=7,r.shadow.blurSamples=16,r.shadow.bias=-5e-4,Object.assign(r.shadow.camera,{left:-2.4,right:2.4,top:2.4,bottom:-2.4}),t.add(r);let a=new Pi({color:870967,metalness:.5,roughness:.46,clearcoat:.25,clearcoatRoughness:.5}),o=new Kn({color:463887,roughness:.35,metalness:.2}),c=3.3,l=2.2,h=.0862,u=(x,A,N)=>{let B=new Zn,z=-x/2,G=-A/2,H=Math.PI/2;return B.moveTo(z+N,G),B.lineTo(z+x-N,G),B.absarc(z+x-N,G+N,N,-H,0),B.lineTo(z+x,G+A-N),B.absarc(z+x-N,G+A-N,N,0,H),B.lineTo(z+N,G+A),B.absarc(z+N,G+A-N,N,H,2*H),B.lineTo(z,G+N),B.absarc(z+N,G+N,N,2*H,3*H),B},p=(x,A,N,B)=>new Ms(u(x-.028,A-.028,B),{depth:N-.028,bevelSize:.014,bevelThickness:.014,bevelSegments:5,curveSegments:20}).translate(0,0,.014),f=(x,A,N,B=!0)=>{let z=new me(x,A);return z.castShadow=B,z.receiveShadow=!0,N.add(z),z},g=(x,A,N,B)=>{let z=f(x,A,t,!1);return z.rotation.x=-Math.PI/2,z.position.set(0,N,B),z};f(p(c,l,.085,.13),a,t).rotation.x=-Math.PI/2,g(new Dn(u(2.86,1.06,.04)),o,h,-.36),g(new Dn(u(1.16,.66,.05)),new Pi({color:737071,metalness:.5,roughness:.3}),h,.62);let v=[];[14,14,14,13,12].forEach((x,A)=>{let N=2.8/x;for(let B=0;B<x;B++)v.push([-1.4+N*(B+.5),-.76+A*.172,N])});let m=-1.4;for(let x of[.2,.2,.2,.26,1.08,.26,.2,.2,.2])v.push([m+x/2,.1,x]),m+=x;let d=new hs(new Oa(.176,.03,.15,2,.012),new Kn({color:399891,roughness:.7}),v.length);v.forEach(([x,A,N],B)=>d.setMatrixAt(B,new ee().makeScale((N-.024)/.176,1,1).setPosition(x,h+.006,A))),d.receiveShadow=!0,t.add(d);let E=new tn,T=new tn;E.position.set(0,.085,-l/2+.03),T.position.y=l/2*.985,t.add(E),E.add(T),f(p(c,l,.05,.13),a,T).position.z=-.05,f(new Dn(u(c-.05,l-.05,.11)),o,T,!1).position.z=.001;let M=c-.2,R=M*750/1180,C=new Dn(u(M,R,.045)),I=C.attributes.uv,F=C.attributes.position;for(let x=0;x<F.count;x++)I.setXY(x,F.getX(x)/M+.5,F.getY(x)/R+.5);let S=new me(C,new Pn({toneMapped:!1}));return S.position.set(0,.02,.003),T.add(S),{S:t,hinge:E,glass:S}}async function sg(){let i=new Na({canvas:Ns,antialias:!0,alpha:!0,failIfMajorPerformanceCaveat:!0,powerPreference:"high-performance"});i.toneMapping=Yr,i.setClearColor(0,0),i.shadowMap.enabled=!0,i.shadowMap.type=ze,i.shadowMap.autoUpdate=!1;let{S:t,hinge:e,glass:n}=ig(i),s=await new bs().loadAsync(uh);s.colorSpace=Me,s.anisotropy=Math.min(8,i.capabilities.getMaxAnisotropy()),n.material.map=s;let r=new xe(2*Math.atan(Math.tan(17.5/2*Math.PI/180)*1.24)*180/Math.PI,1,.1,60),a=new L(0,1.03,0),o=new L(0,.72,8.8),c=o.length(),l=Math.asin(o.y/c),h=Math.min(devicePixelRatio,2),u=0,p=()=>{let x=Ns.clientWidth,A=Ns.clientHeight;!x||x===u||(u=x,i.setPixelRatio(h),i.setSize(x,A,!1),r.aspect=x/A,r.updateProjectionMatrix())},f={turn:0,tilt:0,scroll:0},g={turn:0,tilt:0,scroll:0},v=!1,m=0,d=!1,E=!0,T=-1,M=0,R=0,C=x=>{let A=m?x-m:16,N=Math.min(A,50)/1e3;if(m=x,R++>3&&(M=A>26&&A<250?M+1:Math.max(0,M-.5)),M>14){if(h<=1)return i.dispose(),E=d=!1,hl();h=Math.max(1,h*.7),u=M=0,p()}let B=!1;for(let H in f)f[H]+=(g[H]-f[H])*(1-Math.exp(-N*(H==="scroll"?12:4))),Math.abs(g[H]-f[H])>4e-4&&(B=!0);let z=108-26*f.scroll;Math.abs(z-T)>.05&&(e.rotation.x=(90-z)*Math.PI/180,T=z,i.shadowMap.needsUpdate=!0);let G=l+f.tilt+f.scroll*.3;r.position.set(Math.sin(f.turn)*Math.cos(G),Math.sin(G),Math.cos(f.turn)*Math.cos(G)).multiplyScalar(c).add(a),r.lookAt(a),t.environmentRotation.y=f.turn*-1.6,i.render(t,r),d=B&&E,d?requestAnimationFrame(C):m=0},I=()=>{!d&&E&&(d=!0,R=0,requestAnimationFrame(C))};Us.addEventListener("pointermove",x=>{x.pointerType==="mouse"&&v&&(g.turn=-(x.clientX/innerWidth-.5)*.62,g.tilt=(x.clientY/innerHeight-.5)*.2,I())});let F=()=>{g.turn=g.tilt=0,I()};Us.addEventListener("pointerleave",F);let S=null;Ns.addEventListener("pointerdown",x=>{x.pointerType!=="mouse"&&(S=x.clientX)}),addEventListener("pointermove",x=>{S!==null&&(g.turn=Math.max(-.5,Math.min(.5,(S-x.clientX)/innerWidth*1.3)),I())});for(let x of["pointerup","pointercancel"])addEventListener(x,()=>{S!==null&&(S=null,F())});addEventListener("scroll",()=>{g.scroll=Math.min(1,scrollY/Us.offsetHeight),I()},{passive:!0}),addEventListener("resize",()=>{p(),I()}),new IntersectionObserver(([x])=>{E=x.isIntersecting,I()}).observe(Us),Ns.addEventListener("webglcontextlost",()=>{E=!1,hl()}),p(),await i.compileAsync(t,r),g.scroll=f.scroll=Math.min(1,scrollY/Us.offsetHeight),i.shadowMap.needsUpdate=!0,i.render(t,r),dh.classList.add("live"),setTimeout(()=>{v=!0,!g.turn&&!g.scroll&&(g.turn=-.3,g.tilt=.05,I(),setTimeout(()=>{g.turn===-.3&&F()},750))},900)}sg().catch(hl);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
