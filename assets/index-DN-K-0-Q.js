const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/HomeView-BtVuaIXG.js","assets/HomeView-dNpgCbcA.css","assets/EditarView-Du6tJKxF.js","assets/EditarView-D4eEGGyR.css","assets/LoginView-DVM9wPvW.js","assets/LoginView-DUnjrebA.css","assets/RegisterView-BGoNp_jx.js","assets/RegisterView-CKPC1oqD.css"])))=>i.map(i=>d[i]);
(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))r(s);new MutationObserver(s=>{for(const i of s)if(i.type==="childList")for(const o of i.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&r(o)}).observe(document,{childList:!0,subtree:!0});function n(s){const i={};return s.integrity&&(i.integrity=s.integrity),s.referrerPolicy&&(i.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?i.credentials="include":s.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function r(s){if(s.ep)return;s.ep=!0;const i=n(s);fetch(s.href,i)}})();/**
* @vue/shared v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function So(t){const e=Object.create(null);for(const n of t.split(","))e[n]=1;return n=>n in e}const ce={},xn=[],yt=()=>{},Pl=()=>!1,Gs=t=>t.charCodeAt(0)===111&&t.charCodeAt(1)===110&&(t.charCodeAt(2)>122||t.charCodeAt(2)<97),Ao=t=>t.startsWith("onUpdate:"),Oe=Object.assign,Po=(t,e)=>{const n=t.indexOf(e);n>-1&&t.splice(n,1)},Ch=Object.prototype.hasOwnProperty,se=(t,e)=>Ch.call(t,e),G=Array.isArray,Mn=t=>Js(t)==="[object Map]",Rl=t=>Js(t)==="[object Set]",Y=t=>typeof t=="function",Ee=t=>typeof t=="string",on=t=>typeof t=="symbol",he=t=>t!==null&&typeof t=="object",Cl=t=>(he(t)||Y(t))&&Y(t.then)&&Y(t.catch),kl=Object.prototype.toString,Js=t=>kl.call(t),kh=t=>Js(t).slice(8,-1),Ol=t=>Js(t)==="[object Object]",Ro=t=>Ee(t)&&t!=="NaN"&&t[0]!=="-"&&""+parseInt(t,10)===t,ar=So(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),Ys=t=>{const e=Object.create(null);return(n=>e[n]||(e[n]=t(n)))},Oh=/-\w/g,et=Ys(t=>t.replace(Oh,e=>e.slice(1).toUpperCase())),Nh=/\B([A-Z])/g,In=Ys(t=>t.replace(Nh,"-$1").toLowerCase()),Qs=Ys(t=>t.charAt(0).toUpperCase()+t.slice(1)),gi=Ys(t=>t?`on${Qs(t)}`:""),Xt=(t,e)=>!Object.is(t,e),fs=(t,...e)=>{for(let n=0;n<t.length;n++)t[n](...e)},Nl=(t,e,n,r=!1)=>{Object.defineProperty(t,e,{configurable:!0,enumerable:!1,writable:r,value:n})},Bi=t=>{const e=parseFloat(t);return isNaN(e)?t:e};let Pa;const Xs=()=>Pa||(Pa=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});function Co(t){if(G(t)){const e={};for(let n=0;n<t.length;n++){const r=t[n],s=Ee(r)?Mh(r):Co(r);if(s)for(const i in s)e[i]=s[i]}return e}else if(Ee(t)||he(t))return t}const Dh=/;(?![^(]*\))/g,Vh=/:([^]+)/,xh=/\/\*[^]*?\*\//g;function Mh(t){const e={};return t.replace(xh,"").split(Dh).forEach(n=>{if(n){const r=n.split(Vh);r.length>1&&(e[r[0].trim()]=r[1].trim())}}),e}function ko(t){let e="";if(Ee(t))e=t;else if(G(t))for(let n=0;n<t.length;n++){const r=ko(t[n]);r&&(e+=r+" ")}else if(he(t))for(const n in t)t[n]&&(e+=n+" ");return e.trim()}const Lh="itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly",Fh=So(Lh);function Dl(t){return!!t||t===""}const Vl=t=>!!(t&&t.__v_isRef===!0),xl=t=>Ee(t)?t:t==null?"":G(t)||he(t)&&(t.toString===kl||!Y(t.toString))?Vl(t)?xl(t.value):JSON.stringify(t,Ml,2):String(t),Ml=(t,e)=>Vl(e)?Ml(t,e.value):Mn(e)?{[`Map(${e.size})`]:[...e.entries()].reduce((n,[r,s],i)=>(n[_i(r,i)+" =>"]=s,n),{})}:Rl(e)?{[`Set(${e.size})`]:[...e.values()].map(n=>_i(n))}:on(e)?_i(e):he(e)&&!G(e)&&!Ol(e)?String(e):e,_i=(t,e="")=>{var n;return on(t)?`Symbol(${(n=t.description)!=null?n:e})`:t};/**
* @vue/reactivity v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let Pe;class Ll{constructor(e=!1){this.detached=e,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this.parent=Pe,!e&&Pe&&(this.index=(Pe.scopes||(Pe.scopes=[])).push(this)-1)}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let e,n;if(this.scopes)for(e=0,n=this.scopes.length;e<n;e++)this.scopes[e].pause();for(e=0,n=this.effects.length;e<n;e++)this.effects[e].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let e,n;if(this.scopes)for(e=0,n=this.scopes.length;e<n;e++)this.scopes[e].resume();for(e=0,n=this.effects.length;e<n;e++)this.effects[e].resume()}}run(e){if(this._active){const n=Pe;try{return Pe=this,e()}finally{Pe=n}}}on(){++this._on===1&&(this.prevScope=Pe,Pe=this)}off(){this._on>0&&--this._on===0&&(Pe=this.prevScope,this.prevScope=void 0)}stop(e){if(this._active){this._active=!1;let n,r;for(n=0,r=this.effects.length;n<r;n++)this.effects[n].stop();for(this.effects.length=0,n=0,r=this.cleanups.length;n<r;n++)this.cleanups[n]();if(this.cleanups.length=0,this.scopes){for(n=0,r=this.scopes.length;n<r;n++)this.scopes[n].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!e){const s=this.parent.scopes.pop();s&&s!==this&&(this.parent.scopes[this.index]=s,s.index=this.index)}this.parent=void 0}}}function Fl(t){return new Ll(t)}function Ul(){return Pe}function Uh(t,e=!1){Pe&&Pe.cleanups.push(t)}let ue;const yi=new WeakSet;class $l{constructor(e){this.fn=e,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,Pe&&Pe.active&&Pe.effects.push(this)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,yi.has(this)&&(yi.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||Bl(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,Ra(this),Hl(this);const e=ue,n=rt;ue=this,rt=!0;try{return this.fn()}finally{Wl(this),ue=e,rt=n,this.flags&=-3}}stop(){if(this.flags&1){for(let e=this.deps;e;e=e.nextDep)Do(e);this.deps=this.depsTail=void 0,Ra(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?yi.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){Hi(this)&&this.run()}get dirty(){return Hi(this)}}let jl=0,cr,lr;function Bl(t,e=!1){if(t.flags|=8,e){t.next=lr,lr=t;return}t.next=cr,cr=t}function Oo(){jl++}function No(){if(--jl>0)return;if(lr){let e=lr;for(lr=void 0;e;){const n=e.next;e.next=void 0,e.flags&=-9,e=n}}let t;for(;cr;){let e=cr;for(cr=void 0;e;){const n=e.next;if(e.next=void 0,e.flags&=-9,e.flags&1)try{e.trigger()}catch(r){t||(t=r)}e=n}}if(t)throw t}function Hl(t){for(let e=t.deps;e;e=e.nextDep)e.version=-1,e.prevActiveLink=e.dep.activeLink,e.dep.activeLink=e}function Wl(t){let e,n=t.depsTail,r=n;for(;r;){const s=r.prevDep;r.version===-1?(r===n&&(n=s),Do(r),$h(r)):e=r,r.dep.activeLink=r.prevActiveLink,r.prevActiveLink=void 0,r=s}t.deps=e,t.depsTail=n}function Hi(t){for(let e=t.deps;e;e=e.nextDep)if(e.dep.version!==e.version||e.dep.computed&&(ql(e.dep.computed)||e.dep.version!==e.version))return!0;return!!t._dirty}function ql(t){if(t.flags&4&&!(t.flags&16)||(t.flags&=-17,t.globalVersion===Sr)||(t.globalVersion=Sr,!t.isSSR&&t.flags&128&&(!t.deps&&!t._dirty||!Hi(t))))return;t.flags|=2;const e=t.dep,n=ue,r=rt;ue=t,rt=!0;try{Hl(t);const s=t.fn(t._value);(e.version===0||Xt(s,t._value))&&(t.flags|=128,t._value=s,e.version++)}catch(s){throw e.version++,s}finally{ue=n,rt=r,Wl(t),t.flags&=-3}}function Do(t,e=!1){const{dep:n,prevSub:r,nextSub:s}=t;if(r&&(r.nextSub=s,t.prevSub=void 0),s&&(s.prevSub=r,t.nextSub=void 0),n.subs===t&&(n.subs=r,!r&&n.computed)){n.computed.flags&=-5;for(let i=n.computed.deps;i;i=i.nextDep)Do(i,!0)}!e&&!--n.sc&&n.map&&n.map.delete(n.key)}function $h(t){const{prevDep:e,nextDep:n}=t;e&&(e.nextDep=n,t.prevDep=void 0),n&&(n.prevDep=e,t.nextDep=void 0)}let rt=!0;const zl=[];function Vt(){zl.push(rt),rt=!1}function xt(){const t=zl.pop();rt=t===void 0?!0:t}function Ra(t){const{cleanup:e}=t;if(t.cleanup=void 0,e){const n=ue;ue=void 0;try{e()}finally{ue=n}}}let Sr=0;class jh{constructor(e,n){this.sub=e,this.dep=n,this.version=n.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}}class Vo{constructor(e){this.computed=e,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(e){if(!ue||!rt||ue===this.computed)return;let n=this.activeLink;if(n===void 0||n.sub!==ue)n=this.activeLink=new jh(ue,this),ue.deps?(n.prevDep=ue.depsTail,ue.depsTail.nextDep=n,ue.depsTail=n):ue.deps=ue.depsTail=n,Kl(n);else if(n.version===-1&&(n.version=this.version,n.nextDep)){const r=n.nextDep;r.prevDep=n.prevDep,n.prevDep&&(n.prevDep.nextDep=r),n.prevDep=ue.depsTail,n.nextDep=void 0,ue.depsTail.nextDep=n,ue.depsTail=n,ue.deps===n&&(ue.deps=r)}return n}trigger(e){this.version++,Sr++,this.notify(e)}notify(e){Oo();try{for(let n=this.subs;n;n=n.prevSub)n.sub.notify()&&n.sub.dep.notify()}finally{No()}}}function Kl(t){if(t.dep.sc++,t.sub.flags&4){const e=t.dep.computed;if(e&&!t.dep.subs){e.flags|=20;for(let r=e.deps;r;r=r.nextDep)Kl(r)}const n=t.dep.subs;n!==t&&(t.prevSub=n,n&&(n.nextSub=t)),t.dep.subs=t}}const bs=new WeakMap,dn=Symbol(""),Wi=Symbol(""),Ar=Symbol("");function Re(t,e,n){if(rt&&ue){let r=bs.get(t);r||bs.set(t,r=new Map);let s=r.get(n);s||(r.set(n,s=new Vo),s.map=r,s.key=n),s.track()}}function Rt(t,e,n,r,s,i){const o=bs.get(t);if(!o){Sr++;return}const a=c=>{c&&c.trigger()};if(Oo(),e==="clear")o.forEach(a);else{const c=G(t),l=c&&Ro(n);if(c&&n==="length"){const u=Number(r);o.forEach((f,d)=>{(d==="length"||d===Ar||!on(d)&&d>=u)&&a(f)})}else switch((n!==void 0||o.has(void 0))&&a(o.get(n)),l&&a(o.get(Ar)),e){case"add":c?l&&a(o.get("length")):(a(o.get(dn)),Mn(t)&&a(o.get(Wi)));break;case"delete":c||(a(o.get(dn)),Mn(t)&&a(o.get(Wi)));break;case"set":Mn(t)&&a(o.get(dn));break}}No()}function Bh(t,e){const n=bs.get(t);return n&&n.get(e)}function Pn(t){const e=te(t);return e===t?e:(Re(e,"iterate",Ar),Xe(t)?e:e.map(Ae))}function Zs(t){return Re(t=te(t),"iterate",Ar),t}const Hh={__proto__:null,[Symbol.iterator](){return vi(this,Symbol.iterator,Ae)},concat(...t){return Pn(this).concat(...t.map(e=>G(e)?Pn(e):e))},entries(){return vi(this,"entries",t=>(t[1]=Ae(t[1]),t))},every(t,e){return St(this,"every",t,e,void 0,arguments)},filter(t,e){return St(this,"filter",t,e,n=>n.map(Ae),arguments)},find(t,e){return St(this,"find",t,e,Ae,arguments)},findIndex(t,e){return St(this,"findIndex",t,e,void 0,arguments)},findLast(t,e){return St(this,"findLast",t,e,Ae,arguments)},findLastIndex(t,e){return St(this,"findLastIndex",t,e,void 0,arguments)},forEach(t,e){return St(this,"forEach",t,e,void 0,arguments)},includes(...t){return Ei(this,"includes",t)},indexOf(...t){return Ei(this,"indexOf",t)},join(t){return Pn(this).join(t)},lastIndexOf(...t){return Ei(this,"lastIndexOf",t)},map(t,e){return St(this,"map",t,e,void 0,arguments)},pop(){return er(this,"pop")},push(...t){return er(this,"push",t)},reduce(t,...e){return Ca(this,"reduce",t,e)},reduceRight(t,...e){return Ca(this,"reduceRight",t,e)},shift(){return er(this,"shift")},some(t,e){return St(this,"some",t,e,void 0,arguments)},splice(...t){return er(this,"splice",t)},toReversed(){return Pn(this).toReversed()},toSorted(t){return Pn(this).toSorted(t)},toSpliced(...t){return Pn(this).toSpliced(...t)},unshift(...t){return er(this,"unshift",t)},values(){return vi(this,"values",Ae)}};function vi(t,e,n){const r=Zs(t),s=r[e]();return r!==t&&!Xe(t)&&(s._next=s.next,s.next=()=>{const i=s._next();return i.done||(i.value=n(i.value)),i}),s}const Wh=Array.prototype;function St(t,e,n,r,s,i){const o=Zs(t),a=o!==t&&!Xe(t),c=o[e];if(c!==Wh[e]){const f=c.apply(t,i);return a?Ae(f):f}let l=n;o!==t&&(a?l=function(f,d){return n.call(this,Ae(f),d,t)}:n.length>2&&(l=function(f,d){return n.call(this,f,d,t)}));const u=c.call(o,l,r);return a&&s?s(u):u}function Ca(t,e,n,r){const s=Zs(t);let i=n;return s!==t&&(Xe(t)?n.length>3&&(i=function(o,a,c){return n.call(this,o,a,c,t)}):i=function(o,a,c){return n.call(this,o,Ae(a),c,t)}),s[e](i,...r)}function Ei(t,e,n){const r=te(t);Re(r,"iterate",Ar);const s=r[e](...n);return(s===-1||s===!1)&&Lo(n[0])?(n[0]=te(n[0]),r[e](...n)):s}function er(t,e,n=[]){Vt(),Oo();const r=te(t)[e].apply(t,n);return No(),xt(),r}const qh=So("__proto__,__v_isRef,__isVue"),Gl=new Set(Object.getOwnPropertyNames(Symbol).filter(t=>t!=="arguments"&&t!=="caller").map(t=>Symbol[t]).filter(on));function zh(t){on(t)||(t=String(t));const e=te(this);return Re(e,"has",t),e.hasOwnProperty(t)}class Jl{constructor(e=!1,n=!1){this._isReadonly=e,this._isShallow=n}get(e,n,r){if(n==="__v_skip")return e.__v_skip;const s=this._isReadonly,i=this._isShallow;if(n==="__v_isReactive")return!s;if(n==="__v_isReadonly")return s;if(n==="__v_isShallow")return i;if(n==="__v_raw")return r===(s?i?nd:Zl:i?Xl:Ql).get(e)||Object.getPrototypeOf(e)===Object.getPrototypeOf(r)?e:void 0;const o=G(e);if(!s){let c;if(o&&(c=Hh[n]))return c;if(n==="hasOwnProperty")return zh}const a=Reflect.get(e,n,_e(e)?e:r);if((on(n)?Gl.has(n):qh(n))||(s||Re(e,"get",n),i))return a;if(_e(a)){const c=o&&Ro(n)?a:a.value;return s&&he(c)?zi(c):c}return he(a)?s?zi(a):$r(a):a}}class Yl extends Jl{constructor(e=!1){super(!1,e)}set(e,n,r,s){let i=e[n];if(!this._isShallow){const c=rn(i);if(!Xe(r)&&!rn(r)&&(i=te(i),r=te(r)),!G(e)&&_e(i)&&!_e(r))return c||(i.value=r),!0}const o=G(e)&&Ro(n)?Number(n)<e.length:se(e,n),a=Reflect.set(e,n,r,_e(e)?e:s);return e===te(s)&&(o?Xt(r,i)&&Rt(e,"set",n,r):Rt(e,"add",n,r)),a}deleteProperty(e,n){const r=se(e,n);e[n];const s=Reflect.deleteProperty(e,n);return s&&r&&Rt(e,"delete",n,void 0),s}has(e,n){const r=Reflect.has(e,n);return(!on(n)||!Gl.has(n))&&Re(e,"has",n),r}ownKeys(e){return Re(e,"iterate",G(e)?"length":dn),Reflect.ownKeys(e)}}class Kh extends Jl{constructor(e=!1){super(!0,e)}set(e,n){return!0}deleteProperty(e,n){return!0}}const Gh=new Yl,Jh=new Kh,Yh=new Yl(!0);const qi=t=>t,ns=t=>Reflect.getPrototypeOf(t);function Qh(t,e,n){return function(...r){const s=this.__v_raw,i=te(s),o=Mn(i),a=t==="entries"||t===Symbol.iterator&&o,c=t==="keys"&&o,l=s[t](...r),u=n?qi:e?Is:Ae;return!e&&Re(i,"iterate",c?Wi:dn),{next(){const{value:f,done:d}=l.next();return d?{value:f,done:d}:{value:a?[u(f[0]),u(f[1])]:u(f),done:d}},[Symbol.iterator](){return this}}}}function rs(t){return function(...e){return t==="delete"?!1:t==="clear"?void 0:this}}function Xh(t,e){const n={get(s){const i=this.__v_raw,o=te(i),a=te(s);t||(Xt(s,a)&&Re(o,"get",s),Re(o,"get",a));const{has:c}=ns(o),l=e?qi:t?Is:Ae;if(c.call(o,s))return l(i.get(s));if(c.call(o,a))return l(i.get(a));i!==o&&i.get(s)},get size(){const s=this.__v_raw;return!t&&Re(te(s),"iterate",dn),s.size},has(s){const i=this.__v_raw,o=te(i),a=te(s);return t||(Xt(s,a)&&Re(o,"has",s),Re(o,"has",a)),s===a?i.has(s):i.has(s)||i.has(a)},forEach(s,i){const o=this,a=o.__v_raw,c=te(a),l=e?qi:t?Is:Ae;return!t&&Re(c,"iterate",dn),a.forEach((u,f)=>s.call(i,l(u),l(f),o))}};return Oe(n,t?{add:rs("add"),set:rs("set"),delete:rs("delete"),clear:rs("clear")}:{add(s){!e&&!Xe(s)&&!rn(s)&&(s=te(s));const i=te(this);return ns(i).has.call(i,s)||(i.add(s),Rt(i,"add",s,s)),this},set(s,i){!e&&!Xe(i)&&!rn(i)&&(i=te(i));const o=te(this),{has:a,get:c}=ns(o);let l=a.call(o,s);l||(s=te(s),l=a.call(o,s));const u=c.call(o,s);return o.set(s,i),l?Xt(i,u)&&Rt(o,"set",s,i):Rt(o,"add",s,i),this},delete(s){const i=te(this),{has:o,get:a}=ns(i);let c=o.call(i,s);c||(s=te(s),c=o.call(i,s)),a&&a.call(i,s);const l=i.delete(s);return c&&Rt(i,"delete",s,void 0),l},clear(){const s=te(this),i=s.size!==0,o=s.clear();return i&&Rt(s,"clear",void 0,void 0),o}}),["keys","values","entries",Symbol.iterator].forEach(s=>{n[s]=Qh(s,t,e)}),n}function xo(t,e){const n=Xh(t,e);return(r,s,i)=>s==="__v_isReactive"?!t:s==="__v_isReadonly"?t:s==="__v_raw"?r:Reflect.get(se(n,s)&&s in r?n:r,s,i)}const Zh={get:xo(!1,!1)},ed={get:xo(!1,!0)},td={get:xo(!0,!1)};const Ql=new WeakMap,Xl=new WeakMap,Zl=new WeakMap,nd=new WeakMap;function rd(t){switch(t){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function sd(t){return t.__v_skip||!Object.isExtensible(t)?0:rd(kh(t))}function $r(t){return rn(t)?t:Mo(t,!1,Gh,Zh,Ql)}function eu(t){return Mo(t,!1,Yh,ed,Xl)}function zi(t){return Mo(t,!0,Jh,td,Zl)}function Mo(t,e,n,r,s){if(!he(t)||t.__v_raw&&!(e&&t.__v_isReactive))return t;const i=sd(t);if(i===0)return t;const o=s.get(t);if(o)return o;const a=new Proxy(t,i===2?r:n);return s.set(t,a),a}function Zt(t){return rn(t)?Zt(t.__v_raw):!!(t&&t.__v_isReactive)}function rn(t){return!!(t&&t.__v_isReadonly)}function Xe(t){return!!(t&&t.__v_isShallow)}function Lo(t){return t?!!t.__v_raw:!1}function te(t){const e=t&&t.__v_raw;return e?te(e):t}function Fo(t){return!se(t,"__v_skip")&&Object.isExtensible(t)&&Nl(t,"__v_skip",!0),t}const Ae=t=>he(t)?$r(t):t,Is=t=>he(t)?zi(t):t;function _e(t){return t?t.__v_isRef===!0:!1}function Uo(t){return tu(t,!1)}function id(t){return tu(t,!0)}function tu(t,e){return _e(t)?t:new od(t,e)}class od{constructor(e,n){this.dep=new Vo,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=n?e:te(e),this._value=n?e:Ae(e),this.__v_isShallow=n}get value(){return this.dep.track(),this._value}set value(e){const n=this._rawValue,r=this.__v_isShallow||Xe(e)||rn(e);e=r?e:te(e),Xt(e,n)&&(this._rawValue=e,this._value=r?e:Ae(e),this.dep.trigger())}}function He(t){return _e(t)?t.value:t}const ad={get:(t,e,n)=>e==="__v_raw"?t:He(Reflect.get(t,e,n)),set:(t,e,n,r)=>{const s=t[e];return _e(s)&&!_e(n)?(s.value=n,!0):Reflect.set(t,e,n,r)}};function nu(t){return Zt(t)?t:new Proxy(t,ad)}function cd(t){const e=G(t)?new Array(t.length):{};for(const n in t)e[n]=ud(t,n);return e}class ld{constructor(e,n,r){this._object=e,this._key=n,this._defaultValue=r,this.__v_isRef=!0,this._value=void 0}get value(){const e=this._object[this._key];return this._value=e===void 0?this._defaultValue:e}set value(e){this._object[this._key]=e}get dep(){return Bh(te(this._object),this._key)}}function ud(t,e,n){const r=t[e];return _e(r)?r:new ld(t,e,n)}class fd{constructor(e,n,r){this.fn=e,this.setter=n,this._value=void 0,this.dep=new Vo(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=Sr-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!n,this.isSSR=r}notify(){if(this.flags|=16,!(this.flags&8)&&ue!==this)return Bl(this,!0),!0}get value(){const e=this.dep.track();return ql(this),e&&(e.version=this.dep.version),this._value}set value(e){this.setter&&this.setter(e)}}function hd(t,e,n=!1){let r,s;return Y(t)?r=t:(r=t.get,s=t.set),new fd(r,s,n)}const ss={},Ts=new WeakMap;let fn;function dd(t,e=!1,n=fn){if(n){let r=Ts.get(n);r||Ts.set(n,r=[]),r.push(t)}}function pd(t,e,n=ce){const{immediate:r,deep:s,once:i,scheduler:o,augmentJob:a,call:c}=n,l=U=>s?U:Xe(U)||s===!1||s===0?Ct(U,1):Ct(U);let u,f,d,w,P=!1,k=!1;if(_e(t)?(f=()=>t.value,P=Xe(t)):Zt(t)?(f=()=>l(t),P=!0):G(t)?(k=!0,P=t.some(U=>Zt(U)||Xe(U)),f=()=>t.map(U=>{if(_e(U))return U.value;if(Zt(U))return l(U);if(Y(U))return c?c(U,2):U()})):Y(t)?e?f=c?()=>c(t,2):t:f=()=>{if(d){Vt();try{d()}finally{xt()}}const U=fn;fn=u;try{return c?c(t,3,[w]):t(w)}finally{fn=U}}:f=yt,e&&s){const U=f,Q=s===!0?1/0:s;f=()=>Ct(U(),Q)}const L=Ul(),F=()=>{u.stop(),L&&L.active&&Po(L.effects,u)};if(i&&e){const U=e;e=(...Q)=>{U(...Q),F()}}let V=k?new Array(t.length).fill(ss):ss;const j=U=>{if(!(!(u.flags&1)||!u.dirty&&!U))if(e){const Q=u.run();if(s||P||(k?Q.some((fe,y)=>Xt(fe,V[y])):Xt(Q,V))){d&&d();const fe=fn;fn=u;try{const y=[Q,V===ss?void 0:k&&V[0]===ss?[]:V,w];V=Q,c?c(e,3,y):e(...y)}finally{fn=fe}}}else u.run()};return a&&a(j),u=new $l(f),u.scheduler=o?()=>o(j,!1):j,w=U=>dd(U,!1,u),d=u.onStop=()=>{const U=Ts.get(u);if(U){if(c)c(U,4);else for(const Q of U)Q();Ts.delete(u)}},e?r?j(!0):V=u.run():o?o(j.bind(null,!0),!0):u.run(),F.pause=u.pause.bind(u),F.resume=u.resume.bind(u),F.stop=F,F}function Ct(t,e=1/0,n){if(e<=0||!he(t)||t.__v_skip||(n=n||new Map,(n.get(t)||0)>=e))return t;if(n.set(t,e),e--,_e(t))Ct(t.value,e,n);else if(G(t))for(let r=0;r<t.length;r++)Ct(t[r],e,n);else if(Rl(t)||Mn(t))t.forEach(r=>{Ct(r,e,n)});else if(Ol(t)){for(const r in t)Ct(t[r],e,n);for(const r of Object.getOwnPropertySymbols(t))Object.prototype.propertyIsEnumerable.call(t,r)&&Ct(t[r],e,n)}return t}/**
* @vue/runtime-core v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function jr(t,e,n,r){try{return r?t(...r):t()}catch(s){ei(s,e,n)}}function It(t,e,n,r){if(Y(t)){const s=jr(t,e,n,r);return s&&Cl(s)&&s.catch(i=>{ei(i,e,n)}),s}if(G(t)){const s=[];for(let i=0;i<t.length;i++)s.push(It(t[i],e,n,r));return s}}function ei(t,e,n,r=!0){const s=e?e.vnode:null,{errorHandler:i,throwUnhandledErrorInProduction:o}=e&&e.appContext.config||ce;if(e){let a=e.parent;const c=e.proxy,l=`https://vuejs.org/error-reference/#runtime-${n}`;for(;a;){const u=a.ec;if(u){for(let f=0;f<u.length;f++)if(u[f](t,c,l)===!1)return}a=a.parent}if(i){Vt(),jr(i,null,10,[t,c,l]),xt();return}}md(t,n,s,r,o)}function md(t,e,n,r=!0,s=!1){if(s)throw t;console.error(t)}const Ve=[];let dt=-1;const Ln=[];let qt=null,Cn=0;const ru=Promise.resolve();let Ss=null;function $o(t){const e=Ss||ru;return t?e.then(this?t.bind(this):t):e}function gd(t){let e=dt+1,n=Ve.length;for(;e<n;){const r=e+n>>>1,s=Ve[r],i=Pr(s);i<t||i===t&&s.flags&2?e=r+1:n=r}return e}function jo(t){if(!(t.flags&1)){const e=Pr(t),n=Ve[Ve.length-1];!n||!(t.flags&2)&&e>=Pr(n)?Ve.push(t):Ve.splice(gd(e),0,t),t.flags|=1,su()}}function su(){Ss||(Ss=ru.then(ou))}function _d(t){G(t)?Ln.push(...t):qt&&t.id===-1?qt.splice(Cn+1,0,t):t.flags&1||(Ln.push(t),t.flags|=1),su()}function ka(t,e,n=dt+1){for(;n<Ve.length;n++){const r=Ve[n];if(r&&r.flags&2){if(t&&r.id!==t.uid)continue;Ve.splice(n,1),n--,r.flags&4&&(r.flags&=-2),r(),r.flags&4||(r.flags&=-2)}}}function iu(t){if(Ln.length){const e=[...new Set(Ln)].sort((n,r)=>Pr(n)-Pr(r));if(Ln.length=0,qt){qt.push(...e);return}for(qt=e,Cn=0;Cn<qt.length;Cn++){const n=qt[Cn];n.flags&4&&(n.flags&=-2),n.flags&8||n(),n.flags&=-2}qt=null,Cn=0}}const Pr=t=>t.id==null?t.flags&2?-1:1/0:t.id;function ou(t){try{for(dt=0;dt<Ve.length;dt++){const e=Ve[dt];e&&!(e.flags&8)&&(e.flags&4&&(e.flags&=-2),jr(e,e.i,e.i?15:14),e.flags&4||(e.flags&=-2))}}finally{for(;dt<Ve.length;dt++){const e=Ve[dt];e&&(e.flags&=-2)}dt=-1,Ve.length=0,iu(),Ss=null,(Ve.length||Ln.length)&&ou()}}let qe=null,au=null;function As(t){const e=qe;return qe=t,au=t&&t.type.__scopeId||null,e}function hs(t,e=qe,n){if(!e||t._n)return t;const r=(...s)=>{r._d&&Cs(-1);const i=As(e);let o;try{o=t(...s)}finally{As(i),r._d&&Cs(1)}return o};return r._n=!0,r._c=!0,r._d=!0,r}function zw(t,e){if(qe===null)return t;const n=si(qe),r=t.dirs||(t.dirs=[]);for(let s=0;s<e.length;s++){let[i,o,a,c=ce]=e[s];i&&(Y(i)&&(i={mounted:i,updated:i}),i.deep&&Ct(o),r.push({dir:i,instance:n,value:o,oldValue:void 0,arg:a,modifiers:c}))}return t}function ln(t,e,n,r){const s=t.dirs,i=e&&e.dirs;for(let o=0;o<s.length;o++){const a=s[o];i&&(a.oldValue=i[o].value);let c=a.dir[r];c&&(Vt(),It(c,n,8,[t.el,a,t,e]),xt())}}const yd=Symbol("_vte"),vd=t=>t.__isTeleport,Ed=Symbol("_leaveCb");function Bo(t,e){t.shapeFlag&6&&t.component?(t.transition=e,Bo(t.component.subTree,e)):t.shapeFlag&128?(t.ssContent.transition=e.clone(t.ssContent),t.ssFallback.transition=e.clone(t.ssFallback)):t.transition=e}function cu(t,e){return Y(t)?Oe({name:t.name},e,{setup:t}):t}function lu(t){t.ids=[t.ids[0]+t.ids[2]+++"-",0,0]}const Ps=new WeakMap;function ur(t,e,n,r,s=!1){if(G(t)){t.forEach((P,k)=>ur(P,e&&(G(e)?e[k]:e),n,r,s));return}if(fr(r)&&!s){r.shapeFlag&512&&r.type.__asyncResolved&&r.component.subTree.component&&ur(t,e,n,r.component.subTree);return}const i=r.shapeFlag&4?si(r.component):r.el,o=s?null:i,{i:a,r:c}=t,l=e&&e.r,u=a.refs===ce?a.refs={}:a.refs,f=a.setupState,d=te(f),w=f===ce?Pl:P=>se(d,P);if(l!=null&&l!==c){if(Oa(e),Ee(l))u[l]=null,w(l)&&(f[l]=null);else if(_e(l)){l.value=null;const P=e;P.k&&(u[P.k]=null)}}if(Y(c))jr(c,a,12,[o,u]);else{const P=Ee(c),k=_e(c);if(P||k){const L=()=>{if(t.f){const F=P?w(c)?f[c]:u[c]:c.value;if(s)G(F)&&Po(F,i);else if(G(F))F.includes(i)||F.push(i);else if(P)u[c]=[i],w(c)&&(f[c]=u[c]);else{const V=[i];c.value=V,t.k&&(u[t.k]=V)}}else P?(u[c]=o,w(c)&&(f[c]=o)):k&&(c.value=o,t.k&&(u[t.k]=o))};if(o){const F=()=>{L(),Ps.delete(t)};F.id=-1,Ps.set(t,F),Be(F,n)}else Oa(t),L()}}}function Oa(t){const e=Ps.get(t);e&&(e.flags|=8,Ps.delete(t))}Xs().requestIdleCallback;Xs().cancelIdleCallback;const fr=t=>!!t.type.__asyncLoader,uu=t=>t.type.__isKeepAlive;function wd(t,e){fu(t,"a",e)}function bd(t,e){fu(t,"da",e)}function fu(t,e,n=Ce){const r=t.__wdc||(t.__wdc=()=>{let s=n;for(;s;){if(s.isDeactivated)return;s=s.parent}return t()});if(ti(e,r,n),n){let s=n.parent;for(;s&&s.parent;)uu(s.parent.vnode)&&Id(r,e,n,s),s=s.parent}}function Id(t,e,n,r){const s=ti(e,t,r,!0);hu(()=>{Po(r[e],s)},n)}function ti(t,e,n=Ce,r=!1){if(n){const s=n[t]||(n[t]=[]),i=e.__weh||(e.__weh=(...o)=>{Vt();const a=Br(n),c=It(e,n,t,o);return a(),xt(),c});return r?s.unshift(i):s.push(i),i}}const Ut=t=>(e,n=Ce)=>{(!Cr||t==="sp")&&ti(t,(...r)=>e(...r),n)},Td=Ut("bm"),Sd=Ut("m"),Ad=Ut("bu"),Pd=Ut("u"),Rd=Ut("bum"),hu=Ut("um"),Cd=Ut("sp"),kd=Ut("rtg"),Od=Ut("rtc");function Nd(t,e=Ce){ti("ec",t,e)}const Dd="components";function Vd(t,e){return Md(Dd,t,!0,e)||t}const xd=Symbol.for("v-ndc");function Md(t,e,n=!0,r=!1){const s=qe||Ce;if(s){const i=s.type;{const a=Tp(i,!1);if(a&&(a===e||a===et(e)||a===Qs(et(e))))return i}const o=Na(s[t]||i[t],e)||Na(s.appContext[t],e);return!o&&r?i:o}}function Na(t,e){return t&&(t[e]||t[et(e)]||t[Qs(et(e))])}function Kw(t,e,n,r){let s;const i=n,o=G(t);if(o||Ee(t)){const a=o&&Zt(t);let c=!1,l=!1;a&&(c=!Xe(t),l=rn(t),t=Zs(t)),s=new Array(t.length);for(let u=0,f=t.length;u<f;u++)s[u]=e(c?l?Is(Ae(t[u])):Ae(t[u]):t[u],u,void 0,i)}else if(typeof t=="number"){s=new Array(t);for(let a=0;a<t;a++)s[a]=e(a+1,a,void 0,i)}else if(he(t))if(t[Symbol.iterator])s=Array.from(t,(a,c)=>e(a,c,void 0,i));else{const a=Object.keys(t);s=new Array(a.length);for(let c=0,l=a.length;c<l;c++){const u=a[c];s[c]=e(t[u],u,c,i)}}else s=[];return s}const Ki=t=>t?Du(t)?si(t):Ki(t.parent):null,hr=Oe(Object.create(null),{$:t=>t,$el:t=>t.vnode.el,$data:t=>t.data,$props:t=>t.props,$attrs:t=>t.attrs,$slots:t=>t.slots,$refs:t=>t.refs,$parent:t=>Ki(t.parent),$root:t=>Ki(t.root),$host:t=>t.ce,$emit:t=>t.emit,$options:t=>pu(t),$forceUpdate:t=>t.f||(t.f=()=>{jo(t.update)}),$nextTick:t=>t.n||(t.n=$o.bind(t.proxy)),$watch:t=>sp.bind(t)}),wi=(t,e)=>t!==ce&&!t.__isScriptSetup&&se(t,e),Ld={get({_:t},e){if(e==="__v_skip")return!0;const{ctx:n,setupState:r,data:s,props:i,accessCache:o,type:a,appContext:c}=t;let l;if(e[0]!=="$"){const w=o[e];if(w!==void 0)switch(w){case 1:return r[e];case 2:return s[e];case 4:return n[e];case 3:return i[e]}else{if(wi(r,e))return o[e]=1,r[e];if(s!==ce&&se(s,e))return o[e]=2,s[e];if((l=t.propsOptions[0])&&se(l,e))return o[e]=3,i[e];if(n!==ce&&se(n,e))return o[e]=4,n[e];Gi&&(o[e]=0)}}const u=hr[e];let f,d;if(u)return e==="$attrs"&&Re(t.attrs,"get",""),u(t);if((f=a.__cssModules)&&(f=f[e]))return f;if(n!==ce&&se(n,e))return o[e]=4,n[e];if(d=c.config.globalProperties,se(d,e))return d[e]},set({_:t},e,n){const{data:r,setupState:s,ctx:i}=t;return wi(s,e)?(s[e]=n,!0):r!==ce&&se(r,e)?(r[e]=n,!0):se(t.props,e)||e[0]==="$"&&e.slice(1)in t?!1:(i[e]=n,!0)},has({_:{data:t,setupState:e,accessCache:n,ctx:r,appContext:s,propsOptions:i,type:o}},a){let c,l;return!!(n[a]||t!==ce&&a[0]!=="$"&&se(t,a)||wi(e,a)||(c=i[0])&&se(c,a)||se(r,a)||se(hr,a)||se(s.config.globalProperties,a)||(l=o.__cssModules)&&l[a])},defineProperty(t,e,n){return n.get!=null?t._.accessCache[e]=0:se(n,"value")&&this.set(t,e,n.value,null),Reflect.defineProperty(t,e,n)}};function Da(t){return G(t)?t.reduce((e,n)=>(e[n]=null,e),{}):t}let Gi=!0;function Fd(t){const e=pu(t),n=t.proxy,r=t.ctx;Gi=!1,e.beforeCreate&&Va(e.beforeCreate,t,"bc");const{data:s,computed:i,methods:o,watch:a,provide:c,inject:l,created:u,beforeMount:f,mounted:d,beforeUpdate:w,updated:P,activated:k,deactivated:L,beforeDestroy:F,beforeUnmount:V,destroyed:j,unmounted:U,render:Q,renderTracked:fe,renderTriggered:y,errorCaptured:h,serverPrefetch:p,expose:v,inheritAttrs:E,components:b,directives:g,filters:Ne}=e;if(l&&Ud(l,r,null),o)for(const X in o){const ne=o[X];Y(ne)&&(r[X]=ne.bind(n))}if(s){const X=s.call(n,n);he(X)&&(t.data=$r(X))}if(Gi=!0,i)for(const X in i){const ne=i[X],Tt=Y(ne)?ne.bind(n,n):Y(ne.get)?ne.get.bind(n,n):yt,jt=!Y(ne)&&Y(ne.set)?ne.set.bind(n):yt,ct=Je({get:Tt,set:jt});Object.defineProperty(r,X,{enumerable:!0,configurable:!0,get:()=>ct.value,set:Me=>ct.value=Me})}if(a)for(const X in a)du(a[X],r,n,X);if(c){const X=Y(c)?c.call(n):c;Reflect.ownKeys(X).forEach(ne=>{ds(ne,X[ne])})}u&&Va(u,t,"c");function de(X,ne){G(ne)?ne.forEach(Tt=>X(Tt.bind(n))):ne&&X(ne.bind(n))}if(de(Td,f),de(Sd,d),de(Ad,w),de(Pd,P),de(wd,k),de(bd,L),de(Nd,h),de(Od,fe),de(kd,y),de(Rd,V),de(hu,U),de(Cd,p),G(v))if(v.length){const X=t.exposed||(t.exposed={});v.forEach(ne=>{Object.defineProperty(X,ne,{get:()=>n[ne],set:Tt=>n[ne]=Tt,enumerable:!0})})}else t.exposed||(t.exposed={});Q&&t.render===yt&&(t.render=Q),E!=null&&(t.inheritAttrs=E),b&&(t.components=b),g&&(t.directives=g),p&&lu(t)}function Ud(t,e,n=yt){G(t)&&(t=Ji(t));for(const r in t){const s=t[r];let i;he(s)?"default"in s?i=st(s.from||r,s.default,!0):i=st(s.from||r):i=st(s),_e(i)?Object.defineProperty(e,r,{enumerable:!0,configurable:!0,get:()=>i.value,set:o=>i.value=o}):e[r]=i}}function Va(t,e,n){It(G(t)?t.map(r=>r.bind(e.proxy)):t.bind(e.proxy),e,n)}function du(t,e,n,r){let s=r.includes(".")?Pu(n,r):()=>n[r];if(Ee(t)){const i=e[t];Y(i)&&dr(s,i)}else if(Y(t))dr(s,t.bind(n));else if(he(t))if(G(t))t.forEach(i=>du(i,e,n,r));else{const i=Y(t.handler)?t.handler.bind(n):e[t.handler];Y(i)&&dr(s,i,t)}}function pu(t){const e=t.type,{mixins:n,extends:r}=e,{mixins:s,optionsCache:i,config:{optionMergeStrategies:o}}=t.appContext,a=i.get(e);let c;return a?c=a:!s.length&&!n&&!r?c=e:(c={},s.length&&s.forEach(l=>Rs(c,l,o,!0)),Rs(c,e,o)),he(e)&&i.set(e,c),c}function Rs(t,e,n,r=!1){const{mixins:s,extends:i}=e;i&&Rs(t,i,n,!0),s&&s.forEach(o=>Rs(t,o,n,!0));for(const o in e)if(!(r&&o==="expose")){const a=$d[o]||n&&n[o];t[o]=a?a(t[o],e[o]):e[o]}return t}const $d={data:xa,props:Ma,emits:Ma,methods:sr,computed:sr,beforeCreate:De,created:De,beforeMount:De,mounted:De,beforeUpdate:De,updated:De,beforeDestroy:De,beforeUnmount:De,destroyed:De,unmounted:De,activated:De,deactivated:De,errorCaptured:De,serverPrefetch:De,components:sr,directives:sr,watch:Bd,provide:xa,inject:jd};function xa(t,e){return e?t?function(){return Oe(Y(t)?t.call(this,this):t,Y(e)?e.call(this,this):e)}:e:t}function jd(t,e){return sr(Ji(t),Ji(e))}function Ji(t){if(G(t)){const e={};for(let n=0;n<t.length;n++)e[t[n]]=t[n];return e}return t}function De(t,e){return t?[...new Set([].concat(t,e))]:e}function sr(t,e){return t?Oe(Object.create(null),t,e):e}function Ma(t,e){return t?G(t)&&G(e)?[...new Set([...t,...e])]:Oe(Object.create(null),Da(t),Da(e??{})):e}function Bd(t,e){if(!t)return e;if(!e)return t;const n=Oe(Object.create(null),t);for(const r in e)n[r]=De(t[r],e[r]);return n}function mu(){return{app:null,config:{isNativeTag:Pl,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}let Hd=0;function Wd(t,e){return function(r,s=null){Y(r)||(r=Oe({},r)),s!=null&&!he(s)&&(s=null);const i=mu(),o=new WeakSet,a=[];let c=!1;const l=i.app={_uid:Hd++,_component:r,_props:s,_container:null,_context:i,_instance:null,version:Ap,get config(){return i.config},set config(u){},use(u,...f){return o.has(u)||(u&&Y(u.install)?(o.add(u),u.install(l,...f)):Y(u)&&(o.add(u),u(l,...f))),l},mixin(u){return i.mixins.includes(u)||i.mixins.push(u),l},component(u,f){return f?(i.components[u]=f,l):i.components[u]},directive(u,f){return f?(i.directives[u]=f,l):i.directives[u]},mount(u,f,d){if(!c){const w=l._ceVNode||ke(r,s);return w.appContext=i,d===!0?d="svg":d===!1&&(d=void 0),t(w,u,d),c=!0,l._container=u,u.__vue_app__=l,si(w.component)}},onUnmount(u){a.push(u)},unmount(){c&&(It(a,l._instance,16),t(null,l._container),delete l._container.__vue_app__)},provide(u,f){return i.provides[u]=f,l},runWithContext(u){const f=pn;pn=l;try{return u()}finally{pn=f}}};return l}}let pn=null;function ds(t,e){if(Ce){let n=Ce.provides;const r=Ce.parent&&Ce.parent.provides;r===n&&(n=Ce.provides=Object.create(r)),n[t]=e}}function st(t,e,n=!1){const r=Nu();if(r||pn){let s=pn?pn._context.provides:r?r.parent==null||r.ce?r.vnode.appContext&&r.vnode.appContext.provides:r.parent.provides:void 0;if(s&&t in s)return s[t];if(arguments.length>1)return n&&Y(e)?e.call(r&&r.proxy):e}}function qd(){return!!(Nu()||pn)}const gu={},_u=()=>Object.create(gu),yu=t=>Object.getPrototypeOf(t)===gu;function zd(t,e,n,r=!1){const s={},i=_u();t.propsDefaults=Object.create(null),vu(t,e,s,i);for(const o in t.propsOptions[0])o in s||(s[o]=void 0);n?t.props=r?s:eu(s):t.type.props?t.props=s:t.props=i,t.attrs=i}function Kd(t,e,n,r){const{props:s,attrs:i,vnode:{patchFlag:o}}=t,a=te(s),[c]=t.propsOptions;let l=!1;if((r||o>0)&&!(o&16)){if(o&8){const u=t.vnode.dynamicProps;for(let f=0;f<u.length;f++){let d=u[f];if(ni(t.emitsOptions,d))continue;const w=e[d];if(c)if(se(i,d))w!==i[d]&&(i[d]=w,l=!0);else{const P=et(d);s[P]=Yi(c,a,P,w,t,!1)}else w!==i[d]&&(i[d]=w,l=!0)}}}else{vu(t,e,s,i)&&(l=!0);let u;for(const f in a)(!e||!se(e,f)&&((u=In(f))===f||!se(e,u)))&&(c?n&&(n[f]!==void 0||n[u]!==void 0)&&(s[f]=Yi(c,a,f,void 0,t,!0)):delete s[f]);if(i!==a)for(const f in i)(!e||!se(e,f))&&(delete i[f],l=!0)}l&&Rt(t.attrs,"set","")}function vu(t,e,n,r){const[s,i]=t.propsOptions;let o=!1,a;if(e)for(let c in e){if(ar(c))continue;const l=e[c];let u;s&&se(s,u=et(c))?!i||!i.includes(u)?n[u]=l:(a||(a={}))[u]=l:ni(t.emitsOptions,c)||(!(c in r)||l!==r[c])&&(r[c]=l,o=!0)}if(i){const c=te(n),l=a||ce;for(let u=0;u<i.length;u++){const f=i[u];n[f]=Yi(s,c,f,l[f],t,!se(l,f))}}return o}function Yi(t,e,n,r,s,i){const o=t[n];if(o!=null){const a=se(o,"default");if(a&&r===void 0){const c=o.default;if(o.type!==Function&&!o.skipFactory&&Y(c)){const{propsDefaults:l}=s;if(n in l)r=l[n];else{const u=Br(s);r=l[n]=c.call(null,e),u()}}else r=c;s.ce&&s.ce._setProp(n,r)}o[0]&&(i&&!a?r=!1:o[1]&&(r===""||r===In(n))&&(r=!0))}return r}const Gd=new WeakMap;function Eu(t,e,n=!1){const r=n?Gd:e.propsCache,s=r.get(t);if(s)return s;const i=t.props,o={},a=[];let c=!1;if(!Y(t)){const u=f=>{c=!0;const[d,w]=Eu(f,e,!0);Oe(o,d),w&&a.push(...w)};!n&&e.mixins.length&&e.mixins.forEach(u),t.extends&&u(t.extends),t.mixins&&t.mixins.forEach(u)}if(!i&&!c)return he(t)&&r.set(t,xn),xn;if(G(i))for(let u=0;u<i.length;u++){const f=et(i[u]);La(f)&&(o[f]=ce)}else if(i)for(const u in i){const f=et(u);if(La(f)){const d=i[u],w=o[f]=G(d)||Y(d)?{type:d}:Oe({},d),P=w.type;let k=!1,L=!0;if(G(P))for(let F=0;F<P.length;++F){const V=P[F],j=Y(V)&&V.name;if(j==="Boolean"){k=!0;break}else j==="String"&&(L=!1)}else k=Y(P)&&P.name==="Boolean";w[0]=k,w[1]=L,(k||se(w,"default"))&&a.push(f)}}const l=[o,a];return he(t)&&r.set(t,l),l}function La(t){return t[0]!=="$"&&!ar(t)}const Ho=t=>t==="_"||t==="_ctx"||t==="$stable",Wo=t=>G(t)?t.map(gt):[gt(t)],Jd=(t,e,n)=>{if(e._n)return e;const r=hs((...s)=>Wo(e(...s)),n);return r._c=!1,r},wu=(t,e,n)=>{const r=t._ctx;for(const s in t){if(Ho(s))continue;const i=t[s];if(Y(i))e[s]=Jd(s,i,r);else if(i!=null){const o=Wo(i);e[s]=()=>o}}},bu=(t,e)=>{const n=Wo(e);t.slots.default=()=>n},Iu=(t,e,n)=>{for(const r in e)(n||!Ho(r))&&(t[r]=e[r])},Yd=(t,e,n)=>{const r=t.slots=_u();if(t.vnode.shapeFlag&32){const s=e._;s?(Iu(r,e,n),n&&Nl(r,"_",s,!0)):wu(e,r)}else e&&bu(t,e)},Qd=(t,e,n)=>{const{vnode:r,slots:s}=t;let i=!0,o=ce;if(r.shapeFlag&32){const a=e._;a?n&&a===1?i=!1:Iu(s,e,n):(i=!e.$stable,wu(e,s)),o=e}else e&&(bu(t,e),o={default:1});if(i)for(const a in s)!Ho(a)&&o[a]==null&&delete s[a]},Be=hp;function Xd(t){return Zd(t)}function Zd(t,e){const n=Xs();n.__VUE__=!0;const{insert:r,remove:s,patchProp:i,createElement:o,createText:a,createComment:c,setText:l,setElementText:u,parentNode:f,nextSibling:d,setScopeId:w=yt,insertStaticContent:P}=t,k=(m,_,I,S=null,R=null,T=null,D=void 0,N=null,O=!!_.dynamicChildren)=>{if(m===_)return;m&&!tr(m,_)&&(S=A(m),Me(m,R,T,!0),m=null),_.patchFlag===-2&&(O=!1,_.dynamicChildren=null);const{type:C,ref:q,shapeFlag:M}=_;switch(C){case ri:L(m,_,I,S);break;case sn:F(m,_,I,S);break;case Ii:m==null&&V(_,I,S,D);break;case mt:b(m,_,I,S,R,T,D,N,O);break;default:M&1?Q(m,_,I,S,R,T,D,N,O):M&6?g(m,_,I,S,R,T,D,N,O):(M&64||M&128)&&C.process(m,_,I,S,R,T,D,N,O,B)}q!=null&&R?ur(q,m&&m.ref,T,_||m,!_):q==null&&m&&m.ref!=null&&ur(m.ref,null,T,m,!0)},L=(m,_,I,S)=>{if(m==null)r(_.el=a(_.children),I,S);else{const R=_.el=m.el;_.children!==m.children&&l(R,_.children)}},F=(m,_,I,S)=>{m==null?r(_.el=c(_.children||""),I,S):_.el=m.el},V=(m,_,I,S)=>{[m.el,m.anchor]=P(m.children,_,I,S,m.el,m.anchor)},j=({el:m,anchor:_},I,S)=>{let R;for(;m&&m!==_;)R=d(m),r(m,I,S),m=R;r(_,I,S)},U=({el:m,anchor:_})=>{let I;for(;m&&m!==_;)I=d(m),s(m),m=I;s(_)},Q=(m,_,I,S,R,T,D,N,O)=>{_.type==="svg"?D="svg":_.type==="math"&&(D="mathml"),m==null?fe(_,I,S,R,T,D,N,O):p(m,_,R,T,D,N,O)},fe=(m,_,I,S,R,T,D,N)=>{let O,C;const{props:q,shapeFlag:M,transition:W,dirs:J}=m;if(O=m.el=o(m.type,T,q&&q.is,q),M&8?u(O,m.children):M&16&&h(m.children,O,null,S,R,bi(m,T),D,N),J&&ln(m,null,S,"created"),y(O,m,m.scopeId,D,S),q){for(const le in q)le!=="value"&&!ar(le)&&i(O,le,null,q[le],T,S);"value"in q&&i(O,"value",null,q.value,T),(C=q.onVnodeBeforeMount)&&ht(C,S,m)}J&&ln(m,null,S,"beforeMount");const Z=ep(R,W);Z&&W.beforeEnter(O),r(O,_,I),((C=q&&q.onVnodeMounted)||Z||J)&&Be(()=>{C&&ht(C,S,m),Z&&W.enter(O),J&&ln(m,null,S,"mounted")},R)},y=(m,_,I,S,R)=>{if(I&&w(m,I),S)for(let T=0;T<S.length;T++)w(m,S[T]);if(R){let T=R.subTree;if(_===T||Cu(T.type)&&(T.ssContent===_||T.ssFallback===_)){const D=R.vnode;y(m,D,D.scopeId,D.slotScopeIds,R.parent)}}},h=(m,_,I,S,R,T,D,N,O=0)=>{for(let C=O;C<m.length;C++){const q=m[C]=N?zt(m[C]):gt(m[C]);k(null,q,_,I,S,R,T,D,N)}},p=(m,_,I,S,R,T,D)=>{const N=_.el=m.el;let{patchFlag:O,dynamicChildren:C,dirs:q}=_;O|=m.patchFlag&16;const M=m.props||ce,W=_.props||ce;let J;if(I&&un(I,!1),(J=W.onVnodeBeforeUpdate)&&ht(J,I,_,m),q&&ln(_,m,I,"beforeUpdate"),I&&un(I,!0),(M.innerHTML&&W.innerHTML==null||M.textContent&&W.textContent==null)&&u(N,""),C?v(m.dynamicChildren,C,N,I,S,bi(_,R),T):D||ne(m,_,N,null,I,S,bi(_,R),T,!1),O>0){if(O&16)E(N,M,W,I,R);else if(O&2&&M.class!==W.class&&i(N,"class",null,W.class,R),O&4&&i(N,"style",M.style,W.style,R),O&8){const Z=_.dynamicProps;for(let le=0;le<Z.length;le++){const oe=Z[le],Le=M[oe],Fe=W[oe];(Fe!==Le||oe==="value")&&i(N,oe,Le,Fe,R,I)}}O&1&&m.children!==_.children&&u(N,_.children)}else!D&&C==null&&E(N,M,W,I,R);((J=W.onVnodeUpdated)||q)&&Be(()=>{J&&ht(J,I,_,m),q&&ln(_,m,I,"updated")},S)},v=(m,_,I,S,R,T,D)=>{for(let N=0;N<_.length;N++){const O=m[N],C=_[N],q=O.el&&(O.type===mt||!tr(O,C)||O.shapeFlag&198)?f(O.el):I;k(O,C,q,null,S,R,T,D,!0)}},E=(m,_,I,S,R)=>{if(_!==I){if(_!==ce)for(const T in _)!ar(T)&&!(T in I)&&i(m,T,_[T],null,R,S);for(const T in I){if(ar(T))continue;const D=I[T],N=_[T];D!==N&&T!=="value"&&i(m,T,N,D,R,S)}"value"in I&&i(m,"value",_.value,I.value,R)}},b=(m,_,I,S,R,T,D,N,O)=>{const C=_.el=m?m.el:a(""),q=_.anchor=m?m.anchor:a("");let{patchFlag:M,dynamicChildren:W,slotScopeIds:J}=_;J&&(N=N?N.concat(J):J),m==null?(r(C,I,S),r(q,I,S),h(_.children||[],I,q,R,T,D,N,O)):M>0&&M&64&&W&&m.dynamicChildren?(v(m.dynamicChildren,W,I,R,T,D,N),(_.key!=null||R&&_===R.subTree)&&Tu(m,_,!0)):ne(m,_,I,q,R,T,D,N,O)},g=(m,_,I,S,R,T,D,N,O)=>{_.slotScopeIds=N,m==null?_.shapeFlag&512?R.ctx.activate(_,I,S,D,O):Ne(_,I,S,R,T,D,O):tt(m,_,O)},Ne=(m,_,I,S,R,T,D)=>{const N=m.component=vp(m,S,R);if(uu(m)&&(N.ctx.renderer=B),Ep(N,!1,D),N.asyncDep){if(R&&R.registerDep(N,de,D),!m.el){const O=N.subTree=ke(sn);F(null,O,_,I),m.placeholder=O.el}}else de(N,m,_,I,R,T,D)},tt=(m,_,I)=>{const S=_.component=m.component;if(up(m,_,I))if(S.asyncDep&&!S.asyncResolved){X(S,_,I);return}else S.next=_,S.update();else _.el=m.el,S.vnode=_},de=(m,_,I,S,R,T,D)=>{const N=()=>{if(m.isMounted){let{next:M,bu:W,u:J,parent:Z,vnode:le}=m;{const ut=Su(m);if(ut){M&&(M.el=le.el,X(m,M,D)),ut.asyncDep.then(()=>{m.isUnmounted||N()});return}}let oe=M,Le;un(m,!1),M?(M.el=le.el,X(m,M,D)):M=le,W&&fs(W),(Le=M.props&&M.props.onVnodeBeforeUpdate)&&ht(Le,Z,M,le),un(m,!0);const Fe=Ua(m),lt=m.subTree;m.subTree=Fe,k(lt,Fe,f(lt.el),A(lt),m,R,T),M.el=Fe.el,oe===null&&fp(m,Fe.el),J&&Be(J,R),(Le=M.props&&M.props.onVnodeUpdated)&&Be(()=>ht(Le,Z,M,le),R)}else{let M;const{el:W,props:J}=_,{bm:Z,m:le,parent:oe,root:Le,type:Fe}=m,lt=fr(_);un(m,!1),Z&&fs(Z),!lt&&(M=J&&J.onVnodeBeforeMount)&&ht(M,oe,_),un(m,!0);{Le.ce&&Le.ce._def.shadowRoot!==!1&&Le.ce._injectChildStyle(Fe);const ut=m.subTree=Ua(m);k(null,ut,I,S,m,R,T),_.el=ut.el}if(le&&Be(le,R),!lt&&(M=J&&J.onVnodeMounted)){const ut=_;Be(()=>ht(M,oe,ut),R)}(_.shapeFlag&256||oe&&fr(oe.vnode)&&oe.vnode.shapeFlag&256)&&m.a&&Be(m.a,R),m.isMounted=!0,_=I=S=null}};m.scope.on();const O=m.effect=new $l(N);m.scope.off();const C=m.update=O.run.bind(O),q=m.job=O.runIfDirty.bind(O);q.i=m,q.id=m.uid,O.scheduler=()=>jo(q),un(m,!0),C()},X=(m,_,I)=>{_.component=m;const S=m.vnode.props;m.vnode=_,m.next=null,Kd(m,_.props,S,I),Qd(m,_.children,I),Vt(),ka(m),xt()},ne=(m,_,I,S,R,T,D,N,O=!1)=>{const C=m&&m.children,q=m?m.shapeFlag:0,M=_.children,{patchFlag:W,shapeFlag:J}=_;if(W>0){if(W&128){jt(C,M,I,S,R,T,D,N,O);return}else if(W&256){Tt(C,M,I,S,R,T,D,N,O);return}}J&8?(q&16&&Ge(C,R,T),M!==C&&u(I,M)):q&16?J&16?jt(C,M,I,S,R,T,D,N,O):Ge(C,R,T,!0):(q&8&&u(I,""),J&16&&h(M,I,S,R,T,D,N,O))},Tt=(m,_,I,S,R,T,D,N,O)=>{m=m||xn,_=_||xn;const C=m.length,q=_.length,M=Math.min(C,q);let W;for(W=0;W<M;W++){const J=_[W]=O?zt(_[W]):gt(_[W]);k(m[W],J,I,null,R,T,D,N,O)}C>q?Ge(m,R,T,!0,!1,M):h(_,I,S,R,T,D,N,O,M)},jt=(m,_,I,S,R,T,D,N,O)=>{let C=0;const q=_.length;let M=m.length-1,W=q-1;for(;C<=M&&C<=W;){const J=m[C],Z=_[C]=O?zt(_[C]):gt(_[C]);if(tr(J,Z))k(J,Z,I,null,R,T,D,N,O);else break;C++}for(;C<=M&&C<=W;){const J=m[M],Z=_[W]=O?zt(_[W]):gt(_[W]);if(tr(J,Z))k(J,Z,I,null,R,T,D,N,O);else break;M--,W--}if(C>M){if(C<=W){const J=W+1,Z=J<q?_[J].el:S;for(;C<=W;)k(null,_[C]=O?zt(_[C]):gt(_[C]),I,Z,R,T,D,N,O),C++}}else if(C>W)for(;C<=M;)Me(m[C],R,T,!0),C++;else{const J=C,Z=C,le=new Map;for(C=Z;C<=W;C++){const je=_[C]=O?zt(_[C]):gt(_[C]);je.key!=null&&le.set(je.key,C)}let oe,Le=0;const Fe=W-Z+1;let lt=!1,ut=0;const Zn=new Array(Fe);for(C=0;C<Fe;C++)Zn[C]=0;for(C=J;C<=M;C++){const je=m[C];if(Le>=Fe){Me(je,R,T,!0);continue}let ft;if(je.key!=null)ft=le.get(je.key);else for(oe=Z;oe<=W;oe++)if(Zn[oe-Z]===0&&tr(je,_[oe])){ft=oe;break}ft===void 0?Me(je,R,T,!0):(Zn[ft-Z]=C+1,ft>=ut?ut=ft:lt=!0,k(je,_[ft],I,null,R,T,D,N,O),Le++)}const Ta=lt?tp(Zn):xn;for(oe=Ta.length-1,C=Fe-1;C>=0;C--){const je=Z+C,ft=_[je],Sa=_[je+1],Aa=je+1<q?Sa.el||Sa.placeholder:S;Zn[C]===0?k(null,ft,I,Aa,R,T,D,N,O):lt&&(oe<0||C!==Ta[oe]?ct(ft,I,Aa,2):oe--)}}},ct=(m,_,I,S,R=null)=>{const{el:T,type:D,transition:N,children:O,shapeFlag:C}=m;if(C&6){ct(m.component.subTree,_,I,S);return}if(C&128){m.suspense.move(_,I,S);return}if(C&64){D.move(m,_,I,B);return}if(D===mt){r(T,_,I);for(let M=0;M<O.length;M++)ct(O[M],_,I,S);r(m.anchor,_,I);return}if(D===Ii){j(m,_,I);return}if(S!==2&&C&1&&N)if(S===0)N.beforeEnter(T),r(T,_,I),Be(()=>N.enter(T),R);else{const{leave:M,delayLeave:W,afterLeave:J}=N,Z=()=>{m.ctx.isUnmounted?s(T):r(T,_,I)},le=()=>{T._isLeaving&&T[Ed](!0),M(T,()=>{Z(),J&&J()})};W?W(T,Z,le):le()}else r(T,_,I)},Me=(m,_,I,S=!1,R=!1)=>{const{type:T,props:D,ref:N,children:O,dynamicChildren:C,shapeFlag:q,patchFlag:M,dirs:W,cacheIndex:J}=m;if(M===-2&&(R=!1),N!=null&&(Vt(),ur(N,null,I,m,!0),xt()),J!=null&&(_.renderCache[J]=void 0),q&256){_.ctx.deactivate(m);return}const Z=q&1&&W,le=!fr(m);let oe;if(le&&(oe=D&&D.onVnodeBeforeUnmount)&&ht(oe,_,m),q&6)ts(m.component,I,S);else{if(q&128){m.suspense.unmount(I,S);return}Z&&ln(m,null,_,"beforeUnmount"),q&64?m.type.remove(m,_,I,B,S):C&&!C.hasOnce&&(T!==mt||M>0&&M&64)?Ge(C,_,I,!1,!0):(T===mt&&M&384||!R&&q&16)&&Ge(O,_,I),S&&Sn(m)}(le&&(oe=D&&D.onVnodeUnmounted)||Z)&&Be(()=>{oe&&ht(oe,_,m),Z&&ln(m,null,_,"unmounted")},I)},Sn=m=>{const{type:_,el:I,anchor:S,transition:R}=m;if(_===mt){An(I,S);return}if(_===Ii){U(m);return}const T=()=>{s(I),R&&!R.persisted&&R.afterLeave&&R.afterLeave()};if(m.shapeFlag&1&&R&&!R.persisted){const{leave:D,delayLeave:N}=R,O=()=>D(I,T);N?N(m.el,T,O):O()}else T()},An=(m,_)=>{let I;for(;m!==_;)I=d(m),s(m),m=I;s(_)},ts=(m,_,I)=>{const{bum:S,scope:R,job:T,subTree:D,um:N,m:O,a:C}=m;Fa(O),Fa(C),S&&fs(S),R.stop(),T&&(T.flags|=8,Me(D,m,_,I)),N&&Be(N,_),Be(()=>{m.isUnmounted=!0},_)},Ge=(m,_,I,S=!1,R=!1,T=0)=>{for(let D=T;D<m.length;D++)Me(m[D],_,I,S,R)},A=m=>{if(m.shapeFlag&6)return A(m.component.subTree);if(m.shapeFlag&128)return m.suspense.next();const _=d(m.anchor||m.el),I=_&&_[yd];return I?d(I):_};let $=!1;const x=(m,_,I)=>{m==null?_._vnode&&Me(_._vnode,null,null,!0):k(_._vnode||null,m,_,null,null,null,I),_._vnode=m,$||($=!0,ka(),iu(),$=!1)},B={p:k,um:Me,m:ct,r:Sn,mt:Ne,mc:h,pc:ne,pbc:v,n:A,o:t};return{render:x,hydrate:void 0,createApp:Wd(x)}}function bi({type:t,props:e},n){return n==="svg"&&t==="foreignObject"||n==="mathml"&&t==="annotation-xml"&&e&&e.encoding&&e.encoding.includes("html")?void 0:n}function un({effect:t,job:e},n){n?(t.flags|=32,e.flags|=4):(t.flags&=-33,e.flags&=-5)}function ep(t,e){return(!t||t&&!t.pendingBranch)&&e&&!e.persisted}function Tu(t,e,n=!1){const r=t.children,s=e.children;if(G(r)&&G(s))for(let i=0;i<r.length;i++){const o=r[i];let a=s[i];a.shapeFlag&1&&!a.dynamicChildren&&((a.patchFlag<=0||a.patchFlag===32)&&(a=s[i]=zt(s[i]),a.el=o.el),!n&&a.patchFlag!==-2&&Tu(o,a)),a.type===ri&&a.patchFlag!==-1&&(a.el=o.el),a.type===sn&&!a.el&&(a.el=o.el)}}function tp(t){const e=t.slice(),n=[0];let r,s,i,o,a;const c=t.length;for(r=0;r<c;r++){const l=t[r];if(l!==0){if(s=n[n.length-1],t[s]<l){e[r]=s,n.push(r);continue}for(i=0,o=n.length-1;i<o;)a=i+o>>1,t[n[a]]<l?i=a+1:o=a;l<t[n[i]]&&(i>0&&(e[r]=n[i-1]),n[i]=r)}}for(i=n.length,o=n[i-1];i-- >0;)n[i]=o,o=e[o];return n}function Su(t){const e=t.subTree.component;if(e)return e.asyncDep&&!e.asyncResolved?e:Su(e)}function Fa(t){if(t)for(let e=0;e<t.length;e++)t[e].flags|=8}const np=Symbol.for("v-scx"),rp=()=>st(np);function dr(t,e,n){return Au(t,e,n)}function Au(t,e,n=ce){const{immediate:r,deep:s,flush:i,once:o}=n,a=Oe({},n),c=e&&r||!e&&i!=="post";let l;if(Cr){if(i==="sync"){const w=rp();l=w.__watcherHandles||(w.__watcherHandles=[])}else if(!c){const w=()=>{};return w.stop=yt,w.resume=yt,w.pause=yt,w}}const u=Ce;a.call=(w,P,k)=>It(w,u,P,k);let f=!1;i==="post"?a.scheduler=w=>{Be(w,u&&u.suspense)}:i!=="sync"&&(f=!0,a.scheduler=(w,P)=>{P?w():jo(w)}),a.augmentJob=w=>{e&&(w.flags|=4),f&&(w.flags|=2,u&&(w.id=u.uid,w.i=u))};const d=pd(t,e,a);return Cr&&(l?l.push(d):c&&d()),d}function sp(t,e,n){const r=this.proxy,s=Ee(t)?t.includes(".")?Pu(r,t):()=>r[t]:t.bind(r,r);let i;Y(e)?i=e:(i=e.handler,n=e);const o=Br(this),a=Au(s,i.bind(r),n);return o(),a}function Pu(t,e){const n=e.split(".");return()=>{let r=t;for(let s=0;s<n.length&&r;s++)r=r[n[s]];return r}}const ip=(t,e)=>e==="modelValue"||e==="model-value"?t.modelModifiers:t[`${e}Modifiers`]||t[`${et(e)}Modifiers`]||t[`${In(e)}Modifiers`];function op(t,e,...n){if(t.isUnmounted)return;const r=t.vnode.props||ce;let s=n;const i=e.startsWith("update:"),o=i&&ip(r,e.slice(7));o&&(o.trim&&(s=n.map(u=>Ee(u)?u.trim():u)),o.number&&(s=n.map(Bi)));let a,c=r[a=gi(e)]||r[a=gi(et(e))];!c&&i&&(c=r[a=gi(In(e))]),c&&It(c,t,6,s);const l=r[a+"Once"];if(l){if(!t.emitted)t.emitted={};else if(t.emitted[a])return;t.emitted[a]=!0,It(l,t,6,s)}}const ap=new WeakMap;function Ru(t,e,n=!1){const r=n?ap:e.emitsCache,s=r.get(t);if(s!==void 0)return s;const i=t.emits;let o={},a=!1;if(!Y(t)){const c=l=>{const u=Ru(l,e,!0);u&&(a=!0,Oe(o,u))};!n&&e.mixins.length&&e.mixins.forEach(c),t.extends&&c(t.extends),t.mixins&&t.mixins.forEach(c)}return!i&&!a?(he(t)&&r.set(t,null),null):(G(i)?i.forEach(c=>o[c]=null):Oe(o,i),he(t)&&r.set(t,o),o)}function ni(t,e){return!t||!Gs(e)?!1:(e=e.slice(2).replace(/Once$/,""),se(t,e[0].toLowerCase()+e.slice(1))||se(t,In(e))||se(t,e))}function Ua(t){const{type:e,vnode:n,proxy:r,withProxy:s,propsOptions:[i],slots:o,attrs:a,emit:c,render:l,renderCache:u,props:f,data:d,setupState:w,ctx:P,inheritAttrs:k}=t,L=As(t);let F,V;try{if(n.shapeFlag&4){const U=s||r,Q=U;F=gt(l.call(Q,U,u,f,w,d,P)),V=a}else{const U=e;F=gt(U.length>1?U(f,{attrs:a,slots:o,emit:c}):U(f,null)),V=e.props?a:cp(a)}}catch(U){pr.length=0,ei(U,t,1),F=ke(sn)}let j=F;if(V&&k!==!1){const U=Object.keys(V),{shapeFlag:Q}=j;U.length&&Q&7&&(i&&U.some(Ao)&&(V=lp(V,i)),j=jn(j,V,!1,!0))}return n.dirs&&(j=jn(j,null,!1,!0),j.dirs=j.dirs?j.dirs.concat(n.dirs):n.dirs),n.transition&&Bo(j,n.transition),F=j,As(L),F}const cp=t=>{let e;for(const n in t)(n==="class"||n==="style"||Gs(n))&&((e||(e={}))[n]=t[n]);return e},lp=(t,e)=>{const n={};for(const r in t)(!Ao(r)||!(r.slice(9)in e))&&(n[r]=t[r]);return n};function up(t,e,n){const{props:r,children:s,component:i}=t,{props:o,children:a,patchFlag:c}=e,l=i.emitsOptions;if(e.dirs||e.transition)return!0;if(n&&c>=0){if(c&1024)return!0;if(c&16)return r?$a(r,o,l):!!o;if(c&8){const u=e.dynamicProps;for(let f=0;f<u.length;f++){const d=u[f];if(o[d]!==r[d]&&!ni(l,d))return!0}}}else return(s||a)&&(!a||!a.$stable)?!0:r===o?!1:r?o?$a(r,o,l):!0:!!o;return!1}function $a(t,e,n){const r=Object.keys(e);if(r.length!==Object.keys(t).length)return!0;for(let s=0;s<r.length;s++){const i=r[s];if(e[i]!==t[i]&&!ni(n,i))return!0}return!1}function fp({vnode:t,parent:e},n){for(;e;){const r=e.subTree;if(r.suspense&&r.suspense.activeBranch===t&&(r.el=t.el),r===t)(t=e.vnode).el=n,e=e.parent;else break}}const Cu=t=>t.__isSuspense;function hp(t,e){e&&e.pendingBranch?G(t)?e.effects.push(...t):e.effects.push(t):_d(t)}const mt=Symbol.for("v-fgt"),ri=Symbol.for("v-txt"),sn=Symbol.for("v-cmt"),Ii=Symbol.for("v-stc"),pr=[];let ze=null;function Dn(t=!1){pr.push(ze=t?null:[])}function dp(){pr.pop(),ze=pr[pr.length-1]||null}let Rr=1;function Cs(t,e=!1){Rr+=t,t<0&&ze&&e&&(ze.hasOnce=!0)}function ku(t){return t.dynamicChildren=Rr>0?ze||xn:null,dp(),Rr>0&&ze&&ze.push(t),t}function Qi(t,e,n,r,s,i){return ku(qo(t,e,n,r,s,i,!0))}function Xi(t,e,n,r,s){return ku(ke(t,e,n,r,s,!0))}function ks(t){return t?t.__v_isVNode===!0:!1}function tr(t,e){return t.type===e.type&&t.key===e.key}const Ou=({key:t})=>t??null,ps=({ref:t,ref_key:e,ref_for:n})=>(typeof t=="number"&&(t=""+t),t!=null?Ee(t)||_e(t)||Y(t)?{i:qe,r:t,k:e,f:!!n}:t:null);function qo(t,e=null,n=null,r=0,s=null,i=t===mt?0:1,o=!1,a=!1){const c={__v_isVNode:!0,__v_skip:!0,type:t,props:e,key:e&&Ou(e),ref:e&&ps(e),scopeId:au,slotScopeIds:null,children:n,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:i,patchFlag:r,dynamicProps:s,dynamicChildren:null,appContext:null,ctx:qe};return a?(zo(c,n),i&128&&t.normalize(c)):n&&(c.shapeFlag|=Ee(n)?8:16),Rr>0&&!o&&ze&&(c.patchFlag>0||i&6)&&c.patchFlag!==32&&ze.push(c),c}const ke=pp;function pp(t,e=null,n=null,r=0,s=null,i=!1){if((!t||t===xd)&&(t=sn),ks(t)){const a=jn(t,e,!0);return n&&zo(a,n),Rr>0&&!i&&ze&&(a.shapeFlag&6?ze[ze.indexOf(t)]=a:ze.push(a)),a.patchFlag=-2,a}if(Sp(t)&&(t=t.__vccOpts),e){e=mp(e);let{class:a,style:c}=e;a&&!Ee(a)&&(e.class=ko(a)),he(c)&&(Lo(c)&&!G(c)&&(c=Oe({},c)),e.style=Co(c))}const o=Ee(t)?1:Cu(t)?128:vd(t)?64:he(t)?4:Y(t)?2:0;return qo(t,e,n,r,s,o,i,!0)}function mp(t){return t?Lo(t)||yu(t)?Oe({},t):t:null}function jn(t,e,n=!1,r=!1){const{props:s,ref:i,patchFlag:o,children:a,transition:c}=t,l=e?gp(s||{},e):s,u={__v_isVNode:!0,__v_skip:!0,type:t.type,props:l,key:l&&Ou(l),ref:e&&e.ref?n&&i?G(i)?i.concat(ps(e)):[i,ps(e)]:ps(e):i,scopeId:t.scopeId,slotScopeIds:t.slotScopeIds,children:a,target:t.target,targetStart:t.targetStart,targetAnchor:t.targetAnchor,staticCount:t.staticCount,shapeFlag:t.shapeFlag,patchFlag:e&&t.type!==mt?o===-1?16:o|16:o,dynamicProps:t.dynamicProps,dynamicChildren:t.dynamicChildren,appContext:t.appContext,dirs:t.dirs,transition:c,component:t.component,suspense:t.suspense,ssContent:t.ssContent&&jn(t.ssContent),ssFallback:t.ssFallback&&jn(t.ssFallback),placeholder:t.placeholder,el:t.el,anchor:t.anchor,ctx:t.ctx,ce:t.ce};return c&&r&&Bo(u,c.clone(u)),u}function ms(t=" ",e=0){return ke(ri,null,t,e)}function Ti(t="",e=!1){return e?(Dn(),Xi(sn,null,t)):ke(sn,null,t)}function gt(t){return t==null||typeof t=="boolean"?ke(sn):G(t)?ke(mt,null,t.slice()):ks(t)?zt(t):ke(ri,null,String(t))}function zt(t){return t.el===null&&t.patchFlag!==-1||t.memo?t:jn(t)}function zo(t,e){let n=0;const{shapeFlag:r}=t;if(e==null)e=null;else if(G(e))n=16;else if(typeof e=="object")if(r&65){const s=e.default;s&&(s._c&&(s._d=!1),zo(t,s()),s._c&&(s._d=!0));return}else{n=32;const s=e._;!s&&!yu(e)?e._ctx=qe:s===3&&qe&&(qe.slots._===1?e._=1:(e._=2,t.patchFlag|=1024))}else Y(e)?(e={default:e,_ctx:qe},n=32):(e=String(e),r&64?(n=16,e=[ms(e)]):n=8);t.children=e,t.shapeFlag|=n}function gp(...t){const e={};for(let n=0;n<t.length;n++){const r=t[n];for(const s in r)if(s==="class")e.class!==r.class&&(e.class=ko([e.class,r.class]));else if(s==="style")e.style=Co([e.style,r.style]);else if(Gs(s)){const i=e[s],o=r[s];o&&i!==o&&!(G(i)&&i.includes(o))&&(e[s]=i?[].concat(i,o):o)}else s!==""&&(e[s]=r[s])}return e}function ht(t,e,n,r=null){It(t,e,7,[n,r])}const _p=mu();let yp=0;function vp(t,e,n){const r=t.type,s=(e?e.appContext:t.appContext)||_p,i={uid:yp++,vnode:t,type:r,parent:e,appContext:s,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new Ll(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:e?e.provides:Object.create(s.provides),ids:e?e.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:Eu(r,s),emitsOptions:Ru(r,s),emit:null,emitted:null,propsDefaults:ce,inheritAttrs:r.inheritAttrs,ctx:ce,data:ce,props:ce,attrs:ce,slots:ce,refs:ce,setupState:ce,setupContext:null,suspense:n,suspenseId:n?n.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return i.ctx={_:i},i.root=e?e.root:i,i.emit=op.bind(null,i),t.ce&&t.ce(i),i}let Ce=null;const Nu=()=>Ce||qe;let Os,Zi;{const t=Xs(),e=(n,r)=>{let s;return(s=t[n])||(s=t[n]=[]),s.push(r),i=>{s.length>1?s.forEach(o=>o(i)):s[0](i)}};Os=e("__VUE_INSTANCE_SETTERS__",n=>Ce=n),Zi=e("__VUE_SSR_SETTERS__",n=>Cr=n)}const Br=t=>{const e=Ce;return Os(t),t.scope.on(),()=>{t.scope.off(),Os(e)}},ja=()=>{Ce&&Ce.scope.off(),Os(null)};function Du(t){return t.vnode.shapeFlag&4}let Cr=!1;function Ep(t,e=!1,n=!1){e&&Zi(e);const{props:r,children:s}=t.vnode,i=Du(t);zd(t,r,i,e),Yd(t,s,n||e);const o=i?wp(t,e):void 0;return e&&Zi(!1),o}function wp(t,e){const n=t.type;t.accessCache=Object.create(null),t.proxy=new Proxy(t.ctx,Ld);const{setup:r}=n;if(r){Vt();const s=t.setupContext=r.length>1?Ip(t):null,i=Br(t),o=jr(r,t,0,[t.props,s]),a=Cl(o);if(xt(),i(),(a||t.sp)&&!fr(t)&&lu(t),a){if(o.then(ja,ja),e)return o.then(c=>{Ba(t,c)}).catch(c=>{ei(c,t,0)});t.asyncDep=o}else Ba(t,o)}else Vu(t)}function Ba(t,e,n){Y(e)?t.type.__ssrInlineRender?t.ssrRender=e:t.render=e:he(e)&&(t.setupState=nu(e)),Vu(t)}function Vu(t,e,n){const r=t.type;t.render||(t.render=r.render||yt);{const s=Br(t);Vt();try{Fd(t)}finally{xt(),s()}}}const bp={get(t,e){return Re(t,"get",""),t[e]}};function Ip(t){const e=n=>{t.exposed=n||{}};return{attrs:new Proxy(t.attrs,bp),slots:t.slots,emit:t.emit,expose:e}}function si(t){return t.exposed?t.exposeProxy||(t.exposeProxy=new Proxy(nu(Fo(t.exposed)),{get(e,n){if(n in e)return e[n];if(n in hr)return hr[n](t)},has(e,n){return n in e||n in hr}})):t.proxy}function Tp(t,e=!0){return Y(t)?t.displayName||t.name:t.name||e&&t.__name}function Sp(t){return Y(t)&&"__vccOpts"in t}const Je=(t,e)=>hd(t,e,Cr);function xu(t,e,n){try{Cs(-1);const r=arguments.length;return r===2?he(e)&&!G(e)?ks(e)?ke(t,null,[e]):ke(t,e):ke(t,null,e):(r>3?n=Array.prototype.slice.call(arguments,2):r===3&&ks(n)&&(n=[n]),ke(t,e,n))}finally{Cs(1)}}const Ap="3.5.22";/**
* @vue/runtime-dom v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let eo;const Ha=typeof window<"u"&&window.trustedTypes;if(Ha)try{eo=Ha.createPolicy("vue",{createHTML:t=>t})}catch{}const Mu=eo?t=>eo.createHTML(t):t=>t,Pp="http://www.w3.org/2000/svg",Rp="http://www.w3.org/1998/Math/MathML",Pt=typeof document<"u"?document:null,Wa=Pt&&Pt.createElement("template"),Cp={insert:(t,e,n)=>{e.insertBefore(t,n||null)},remove:t=>{const e=t.parentNode;e&&e.removeChild(t)},createElement:(t,e,n,r)=>{const s=e==="svg"?Pt.createElementNS(Pp,t):e==="mathml"?Pt.createElementNS(Rp,t):n?Pt.createElement(t,{is:n}):Pt.createElement(t);return t==="select"&&r&&r.multiple!=null&&s.setAttribute("multiple",r.multiple),s},createText:t=>Pt.createTextNode(t),createComment:t=>Pt.createComment(t),setText:(t,e)=>{t.nodeValue=e},setElementText:(t,e)=>{t.textContent=e},parentNode:t=>t.parentNode,nextSibling:t=>t.nextSibling,querySelector:t=>Pt.querySelector(t),setScopeId(t,e){t.setAttribute(e,"")},insertStaticContent(t,e,n,r,s,i){const o=n?n.previousSibling:e.lastChild;if(s&&(s===i||s.nextSibling))for(;e.insertBefore(s.cloneNode(!0),n),!(s===i||!(s=s.nextSibling)););else{Wa.innerHTML=Mu(r==="svg"?`<svg>${t}</svg>`:r==="mathml"?`<math>${t}</math>`:t);const a=Wa.content;if(r==="svg"||r==="mathml"){const c=a.firstChild;for(;c.firstChild;)a.appendChild(c.firstChild);a.removeChild(c)}e.insertBefore(a,n)}return[o?o.nextSibling:e.firstChild,n?n.previousSibling:e.lastChild]}},kp=Symbol("_vtc");function Op(t,e,n){const r=t[kp];r&&(e=(e?[e,...r]:[...r]).join(" ")),e==null?t.removeAttribute("class"):n?t.setAttribute("class",e):t.className=e}const qa=Symbol("_vod"),Np=Symbol("_vsh"),Dp=Symbol(""),Vp=/(?:^|;)\s*display\s*:/;function xp(t,e,n){const r=t.style,s=Ee(n);let i=!1;if(n&&!s){if(e)if(Ee(e))for(const o of e.split(";")){const a=o.slice(0,o.indexOf(":")).trim();n[a]==null&&gs(r,a,"")}else for(const o in e)n[o]==null&&gs(r,o,"");for(const o in n)o==="display"&&(i=!0),gs(r,o,n[o])}else if(s){if(e!==n){const o=r[Dp];o&&(n+=";"+o),r.cssText=n,i=Vp.test(n)}}else e&&t.removeAttribute("style");qa in t&&(t[qa]=i?r.display:"",t[Np]&&(r.display="none"))}const za=/\s*!important$/;function gs(t,e,n){if(G(n))n.forEach(r=>gs(t,e,r));else if(n==null&&(n=""),e.startsWith("--"))t.setProperty(e,n);else{const r=Mp(t,e);za.test(n)?t.setProperty(In(r),n.replace(za,""),"important"):t[r]=n}}const Ka=["Webkit","Moz","ms"],Si={};function Mp(t,e){const n=Si[e];if(n)return n;let r=et(e);if(r!=="filter"&&r in t)return Si[e]=r;r=Qs(r);for(let s=0;s<Ka.length;s++){const i=Ka[s]+r;if(i in t)return Si[e]=i}return e}const Ga="http://www.w3.org/1999/xlink";function Ja(t,e,n,r,s,i=Fh(e)){r&&e.startsWith("xlink:")?n==null?t.removeAttributeNS(Ga,e.slice(6,e.length)):t.setAttributeNS(Ga,e,n):n==null||i&&!Dl(n)?t.removeAttribute(e):t.setAttribute(e,i?"":on(n)?String(n):n)}function Ya(t,e,n,r,s){if(e==="innerHTML"||e==="textContent"){n!=null&&(t[e]=e==="innerHTML"?Mu(n):n);return}const i=t.tagName;if(e==="value"&&i!=="PROGRESS"&&!i.includes("-")){const a=i==="OPTION"?t.getAttribute("value")||"":t.value,c=n==null?t.type==="checkbox"?"on":"":String(n);(a!==c||!("_value"in t))&&(t.value=c),n==null&&t.removeAttribute(e),t._value=n;return}let o=!1;if(n===""||n==null){const a=typeof t[e];a==="boolean"?n=Dl(n):n==null&&a==="string"?(n="",o=!0):a==="number"&&(n=0,o=!0)}try{t[e]=n}catch{}o&&t.removeAttribute(s||e)}function kn(t,e,n,r){t.addEventListener(e,n,r)}function Lp(t,e,n,r){t.removeEventListener(e,n,r)}const Qa=Symbol("_vei");function Fp(t,e,n,r,s=null){const i=t[Qa]||(t[Qa]={}),o=i[e];if(r&&o)o.value=r;else{const[a,c]=Up(e);if(r){const l=i[e]=Bp(r,s);kn(t,a,l,c)}else o&&(Lp(t,a,o,c),i[e]=void 0)}}const Xa=/(?:Once|Passive|Capture)$/;function Up(t){let e;if(Xa.test(t)){e={};let r;for(;r=t.match(Xa);)t=t.slice(0,t.length-r[0].length),e[r[0].toLowerCase()]=!0}return[t[2]===":"?t.slice(3):In(t.slice(2)),e]}let Ai=0;const $p=Promise.resolve(),jp=()=>Ai||($p.then(()=>Ai=0),Ai=Date.now());function Bp(t,e){const n=r=>{if(!r._vts)r._vts=Date.now();else if(r._vts<=n.attached)return;It(Hp(r,n.value),e,5,[r])};return n.value=t,n.attached=jp(),n}function Hp(t,e){if(G(e)){const n=t.stopImmediatePropagation;return t.stopImmediatePropagation=()=>{n.call(t),t._stopped=!0},e.map(r=>s=>!s._stopped&&r&&r(s))}else return e}const Za=t=>t.charCodeAt(0)===111&&t.charCodeAt(1)===110&&t.charCodeAt(2)>96&&t.charCodeAt(2)<123,Wp=(t,e,n,r,s,i)=>{const o=s==="svg";e==="class"?Op(t,r,o):e==="style"?xp(t,n,r):Gs(e)?Ao(e)||Fp(t,e,n,r,i):(e[0]==="."?(e=e.slice(1),!0):e[0]==="^"?(e=e.slice(1),!1):qp(t,e,r,o))?(Ya(t,e,r),!t.tagName.includes("-")&&(e==="value"||e==="checked"||e==="selected")&&Ja(t,e,r,o,i,e!=="value")):t._isVueCE&&(/[A-Z]/.test(e)||!Ee(r))?Ya(t,et(e),r,i,e):(e==="true-value"?t._trueValue=r:e==="false-value"&&(t._falseValue=r),Ja(t,e,r,o))};function qp(t,e,n,r){if(r)return!!(e==="innerHTML"||e==="textContent"||e in t&&Za(e)&&Y(n));if(e==="spellcheck"||e==="draggable"||e==="translate"||e==="autocorrect"||e==="form"||e==="list"&&t.tagName==="INPUT"||e==="type"&&t.tagName==="TEXTAREA")return!1;if(e==="width"||e==="height"){const s=t.tagName;if(s==="IMG"||s==="VIDEO"||s==="CANVAS"||s==="SOURCE")return!1}return Za(e)&&Ee(n)?!1:e in t}const ec=t=>{const e=t.props["onUpdate:modelValue"]||!1;return G(e)?n=>fs(e,n):e};function zp(t){t.target.composing=!0}function tc(t){const e=t.target;e.composing&&(e.composing=!1,e.dispatchEvent(new Event("input")))}const Pi=Symbol("_assign"),Gw={created(t,{modifiers:{lazy:e,trim:n,number:r}},s){t[Pi]=ec(s);const i=r||s.props&&s.props.type==="number";kn(t,e?"change":"input",o=>{if(o.target.composing)return;let a=t.value;n&&(a=a.trim()),i&&(a=Bi(a)),t[Pi](a)}),n&&kn(t,"change",()=>{t.value=t.value.trim()}),e||(kn(t,"compositionstart",zp),kn(t,"compositionend",tc),kn(t,"change",tc))},mounted(t,{value:e}){t.value=e??""},beforeUpdate(t,{value:e,oldValue:n,modifiers:{lazy:r,trim:s,number:i}},o){if(t[Pi]=ec(o),t.composing)return;const a=(i||t.type==="number")&&!/^0\d/.test(t.value)?Bi(t.value):t.value,c=e??"";a!==c&&(document.activeElement===t&&t.type!=="range"&&(r&&e===n||s&&t.value.trim()===c)||(t.value=c))}},Kp=["ctrl","shift","alt","meta"],Gp={stop:t=>t.stopPropagation(),prevent:t=>t.preventDefault(),self:t=>t.target!==t.currentTarget,ctrl:t=>!t.ctrlKey,shift:t=>!t.shiftKey,alt:t=>!t.altKey,meta:t=>!t.metaKey,left:t=>"button"in t&&t.button!==0,middle:t=>"button"in t&&t.button!==1,right:t=>"button"in t&&t.button!==2,exact:(t,e)=>Kp.some(n=>t[`${n}Key`]&&!e.includes(n))},Jw=(t,e)=>{const n=t._withMods||(t._withMods={}),r=e.join(".");return n[r]||(n[r]=((s,...i)=>{for(let o=0;o<e.length;o++){const a=Gp[e[o]];if(a&&a(s,e))return}return t(s,...i)}))},Jp=Oe({patchProp:Wp},Cp);let nc;function Yp(){return nc||(nc=Xd(Jp))}const Qp=((...t)=>{const e=Yp().createApp(...t),{mount:n}=e;return e.mount=r=>{const s=Zp(r);if(!s)return;const i=e._component;!Y(i)&&!i.render&&!i.template&&(i.template=s.innerHTML),s.nodeType===1&&(s.textContent="");const o=n(s,!1,Xp(s));return s instanceof Element&&(s.removeAttribute("v-cloak"),s.setAttribute("data-v-app","")),o},e});function Xp(t){if(t instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&t instanceof MathMLElement)return"mathml"}function Zp(t){return Ee(t)?document.querySelector(t):t}/*!
 * pinia v3.0.3
 * (c) 2025 Eduardo San Martin Morote
 * @license MIT
 */let Lu;const ii=t=>Lu=t,Fu=Symbol();function to(t){return t&&typeof t=="object"&&Object.prototype.toString.call(t)==="[object Object]"&&typeof t.toJSON!="function"}var mr;(function(t){t.direct="direct",t.patchObject="patch object",t.patchFunction="patch function"})(mr||(mr={}));function em(){const t=Fl(!0),e=t.run(()=>Uo({}));let n=[],r=[];const s=Fo({install(i){ii(s),s._a=i,i.provide(Fu,s),i.config.globalProperties.$pinia=s,r.forEach(o=>n.push(o)),r=[]},use(i){return this._a?n.push(i):r.push(i),this},_p:n,_a:null,_e:t,_s:new Map,state:e});return s}const Uu=()=>{};function rc(t,e,n,r=Uu){t.push(e);const s=()=>{const i=t.indexOf(e);i>-1&&(t.splice(i,1),r())};return!n&&Ul()&&Uh(s),s}function Rn(t,...e){t.slice().forEach(n=>{n(...e)})}const tm=t=>t(),sc=Symbol(),Ri=Symbol();function no(t,e){t instanceof Map&&e instanceof Map?e.forEach((n,r)=>t.set(r,n)):t instanceof Set&&e instanceof Set&&e.forEach(t.add,t);for(const n in e){if(!e.hasOwnProperty(n))continue;const r=e[n],s=t[n];to(s)&&to(r)&&t.hasOwnProperty(n)&&!_e(r)&&!Zt(r)?t[n]=no(s,r):t[n]=r}return t}const nm=Symbol();function rm(t){return!to(t)||!Object.prototype.hasOwnProperty.call(t,nm)}const{assign:Wt}=Object;function sm(t){return!!(_e(t)&&t.effect)}function im(t,e,n,r){const{state:s,actions:i,getters:o}=e,a=n.state.value[t];let c;function l(){a||(n.state.value[t]=s?s():{});const u=cd(n.state.value[t]);return Wt(u,i,Object.keys(o||{}).reduce((f,d)=>(f[d]=Fo(Je(()=>{ii(n);const w=n._s.get(t);return o[d].call(w,w)})),f),{}))}return c=$u(t,l,e,n,r,!0),c}function $u(t,e,n={},r,s,i){let o;const a=Wt({actions:{}},n),c={deep:!0};let l,u,f=[],d=[],w;const P=r.state.value[t];!i&&!P&&(r.state.value[t]={}),Uo({});let k;function L(h){let p;l=u=!1,typeof h=="function"?(h(r.state.value[t]),p={type:mr.patchFunction,storeId:t,events:w}):(no(r.state.value[t],h),p={type:mr.patchObject,payload:h,storeId:t,events:w});const v=k=Symbol();$o().then(()=>{k===v&&(l=!0)}),u=!0,Rn(f,p,r.state.value[t])}const F=i?function(){const{state:p}=n,v=p?p():{};this.$patch(E=>{Wt(E,v)})}:Uu;function V(){o.stop(),f=[],d=[],r._s.delete(t)}const j=(h,p="")=>{if(sc in h)return h[Ri]=p,h;const v=function(){ii(r);const E=Array.from(arguments),b=[],g=[];function Ne(X){b.push(X)}function tt(X){g.push(X)}Rn(d,{args:E,name:v[Ri],store:Q,after:Ne,onError:tt});let de;try{de=h.apply(this&&this.$id===t?this:Q,E)}catch(X){throw Rn(g,X),X}return de instanceof Promise?de.then(X=>(Rn(b,X),X)).catch(X=>(Rn(g,X),Promise.reject(X))):(Rn(b,de),de)};return v[sc]=!0,v[Ri]=p,v},U={_p:r,$id:t,$onAction:rc.bind(null,d),$patch:L,$reset:F,$subscribe(h,p={}){const v=rc(f,h,p.detached,()=>E()),E=o.run(()=>dr(()=>r.state.value[t],b=>{(p.flush==="sync"?u:l)&&h({storeId:t,type:mr.direct,events:w},b)},Wt({},c,p)));return v},$dispose:V},Q=$r(U);r._s.set(t,Q);const y=(r._a&&r._a.runWithContext||tm)(()=>r._e.run(()=>(o=Fl()).run(()=>e({action:j}))));for(const h in y){const p=y[h];if(_e(p)&&!sm(p)||Zt(p))i||(P&&rm(p)&&(_e(p)?p.value=P[h]:no(p,P[h])),r.state.value[t][h]=p);else if(typeof p=="function"){const v=j(p,h);y[h]=v,a.actions[h]=p}}return Wt(Q,y),Wt(te(Q),y),Object.defineProperty(Q,"$state",{get:()=>r.state.value[t],set:h=>{L(p=>{Wt(p,h)})}}),r._p.forEach(h=>{Wt(Q,o.run(()=>h({store:Q,app:r._a,pinia:r,options:a})))}),P&&i&&n.hydrate&&n.hydrate(Q.$state,P),l=!0,u=!0,Q}/*! #__NO_SIDE_EFFECTS__ */function ju(t,e,n){let r;const s=typeof e=="function";r=s?n:e;function i(o,a){const c=qd();return o=o||(c?st(Fu,null):null),o&&ii(o),o=Lu,o._s.has(t)||(s?$u(t,e,r,o):im(t,r,o)),o._s.get(t)}return i.$id=t,i}/*!
  * vue-router v4.5.1
  * (c) 2025 Eduardo San Martin Morote
  * @license MIT
  */const On=typeof document<"u";function Bu(t){return typeof t=="object"||"displayName"in t||"props"in t||"__vccOpts"in t}function om(t){return t.__esModule||t[Symbol.toStringTag]==="Module"||t.default&&Bu(t.default)}const re=Object.assign;function Ci(t,e){const n={};for(const r in e){const s=e[r];n[r]=it(s)?s.map(t):t(s)}return n}const gr=()=>{},it=Array.isArray,Hu=/#/g,am=/&/g,cm=/\//g,lm=/=/g,um=/\?/g,Wu=/\+/g,fm=/%5B/g,hm=/%5D/g,qu=/%5E/g,dm=/%60/g,zu=/%7B/g,pm=/%7C/g,Ku=/%7D/g,mm=/%20/g;function Ko(t){return encodeURI(""+t).replace(pm,"|").replace(fm,"[").replace(hm,"]")}function gm(t){return Ko(t).replace(zu,"{").replace(Ku,"}").replace(qu,"^")}function ro(t){return Ko(t).replace(Wu,"%2B").replace(mm,"+").replace(Hu,"%23").replace(am,"%26").replace(dm,"`").replace(zu,"{").replace(Ku,"}").replace(qu,"^")}function _m(t){return ro(t).replace(lm,"%3D")}function ym(t){return Ko(t).replace(Hu,"%23").replace(um,"%3F")}function vm(t){return t==null?"":ym(t).replace(cm,"%2F")}function kr(t){try{return decodeURIComponent(""+t)}catch{}return""+t}const Em=/\/$/,wm=t=>t.replace(Em,"");function ki(t,e,n="/"){let r,s={},i="",o="";const a=e.indexOf("#");let c=e.indexOf("?");return a<c&&a>=0&&(c=-1),c>-1&&(r=e.slice(0,c),i=e.slice(c+1,a>-1?a:e.length),s=t(i)),a>-1&&(r=r||e.slice(0,a),o=e.slice(a,e.length)),r=Sm(r??e,n),{fullPath:r+(i&&"?")+i+o,path:r,query:s,hash:kr(o)}}function bm(t,e){const n=e.query?t(e.query):"";return e.path+(n&&"?")+n+(e.hash||"")}function ic(t,e){return!e||!t.toLowerCase().startsWith(e.toLowerCase())?t:t.slice(e.length)||"/"}function Im(t,e,n){const r=e.matched.length-1,s=n.matched.length-1;return r>-1&&r===s&&Bn(e.matched[r],n.matched[s])&&Gu(e.params,n.params)&&t(e.query)===t(n.query)&&e.hash===n.hash}function Bn(t,e){return(t.aliasOf||t)===(e.aliasOf||e)}function Gu(t,e){if(Object.keys(t).length!==Object.keys(e).length)return!1;for(const n in t)if(!Tm(t[n],e[n]))return!1;return!0}function Tm(t,e){return it(t)?oc(t,e):it(e)?oc(e,t):t===e}function oc(t,e){return it(e)?t.length===e.length&&t.every((n,r)=>n===e[r]):t.length===1&&t[0]===e}function Sm(t,e){if(t.startsWith("/"))return t;if(!t)return e;const n=e.split("/"),r=t.split("/"),s=r[r.length-1];(s===".."||s===".")&&r.push("");let i=n.length-1,o,a;for(o=0;o<r.length;o++)if(a=r[o],a!==".")if(a==="..")i>1&&i--;else break;return n.slice(0,i).join("/")+"/"+r.slice(o).join("/")}const Bt={path:"/",name:void 0,params:{},query:{},hash:"",fullPath:"/",matched:[],meta:{},redirectedFrom:void 0};var Or;(function(t){t.pop="pop",t.push="push"})(Or||(Or={}));var _r;(function(t){t.back="back",t.forward="forward",t.unknown=""})(_r||(_r={}));function Am(t){if(!t)if(On){const e=document.querySelector("base");t=e&&e.getAttribute("href")||"/",t=t.replace(/^\w+:\/\/[^\/]+/,"")}else t="/";return t[0]!=="/"&&t[0]!=="#"&&(t="/"+t),wm(t)}const Pm=/^[^#]+#/;function Rm(t,e){return t.replace(Pm,"#")+e}function Cm(t,e){const n=document.documentElement.getBoundingClientRect(),r=t.getBoundingClientRect();return{behavior:e.behavior,left:r.left-n.left-(e.left||0),top:r.top-n.top-(e.top||0)}}const oi=()=>({left:window.scrollX,top:window.scrollY});function km(t){let e;if("el"in t){const n=t.el,r=typeof n=="string"&&n.startsWith("#"),s=typeof n=="string"?r?document.getElementById(n.slice(1)):document.querySelector(n):n;if(!s)return;e=Cm(s,t)}else e=t;"scrollBehavior"in document.documentElement.style?window.scrollTo(e):window.scrollTo(e.left!=null?e.left:window.scrollX,e.top!=null?e.top:window.scrollY)}function ac(t,e){return(history.state?history.state.position-e:-1)+t}const so=new Map;function Om(t,e){so.set(t,e)}function Nm(t){const e=so.get(t);return so.delete(t),e}let Dm=()=>location.protocol+"//"+location.host;function Ju(t,e){const{pathname:n,search:r,hash:s}=e,i=t.indexOf("#");if(i>-1){let a=s.includes(t.slice(i))?t.slice(i).length:1,c=s.slice(a);return c[0]!=="/"&&(c="/"+c),ic(c,"")}return ic(n,t)+r+s}function Vm(t,e,n,r){let s=[],i=[],o=null;const a=({state:d})=>{const w=Ju(t,location),P=n.value,k=e.value;let L=0;if(d){if(n.value=w,e.value=d,o&&o===P){o=null;return}L=k?d.position-k.position:0}else r(w);s.forEach(F=>{F(n.value,P,{delta:L,type:Or.pop,direction:L?L>0?_r.forward:_r.back:_r.unknown})})};function c(){o=n.value}function l(d){s.push(d);const w=()=>{const P=s.indexOf(d);P>-1&&s.splice(P,1)};return i.push(w),w}function u(){const{history:d}=window;d.state&&d.replaceState(re({},d.state,{scroll:oi()}),"")}function f(){for(const d of i)d();i=[],window.removeEventListener("popstate",a),window.removeEventListener("beforeunload",u)}return window.addEventListener("popstate",a),window.addEventListener("beforeunload",u,{passive:!0}),{pauseListeners:c,listen:l,destroy:f}}function cc(t,e,n,r=!1,s=!1){return{back:t,current:e,forward:n,replaced:r,position:window.history.length,scroll:s?oi():null}}function xm(t){const{history:e,location:n}=window,r={value:Ju(t,n)},s={value:e.state};s.value||i(r.value,{back:null,current:r.value,forward:null,position:e.length-1,replaced:!0,scroll:null},!0);function i(c,l,u){const f=t.indexOf("#"),d=f>-1?(n.host&&document.querySelector("base")?t:t.slice(f))+c:Dm()+t+c;try{e[u?"replaceState":"pushState"](l,"",d),s.value=l}catch(w){console.error(w),n[u?"replace":"assign"](d)}}function o(c,l){const u=re({},e.state,cc(s.value.back,c,s.value.forward,!0),l,{position:s.value.position});i(c,u,!0),r.value=c}function a(c,l){const u=re({},s.value,e.state,{forward:c,scroll:oi()});i(u.current,u,!0);const f=re({},cc(r.value,c,null),{position:u.position+1},l);i(c,f,!1),r.value=c}return{location:r,state:s,push:a,replace:o}}function Mm(t){t=Am(t);const e=xm(t),n=Vm(t,e.state,e.location,e.replace);function r(i,o=!0){o||n.pauseListeners(),history.go(i)}const s=re({location:"",base:t,go:r,createHref:Rm.bind(null,t)},e,n);return Object.defineProperty(s,"location",{enumerable:!0,get:()=>e.location.value}),Object.defineProperty(s,"state",{enumerable:!0,get:()=>e.state.value}),s}function Lm(t){return typeof t=="string"||t&&typeof t=="object"}function Yu(t){return typeof t=="string"||typeof t=="symbol"}const Qu=Symbol("");var lc;(function(t){t[t.aborted=4]="aborted",t[t.cancelled=8]="cancelled",t[t.duplicated=16]="duplicated"})(lc||(lc={}));function Hn(t,e){return re(new Error,{type:t,[Qu]:!0},e)}function At(t,e){return t instanceof Error&&Qu in t&&(e==null||!!(t.type&e))}const uc="[^/]+?",Fm={sensitive:!1,strict:!1,start:!0,end:!0},Um=/[.+*?^${}()[\]/\\]/g;function $m(t,e){const n=re({},Fm,e),r=[];let s=n.start?"^":"";const i=[];for(const l of t){const u=l.length?[]:[90];n.strict&&!l.length&&(s+="/");for(let f=0;f<l.length;f++){const d=l[f];let w=40+(n.sensitive?.25:0);if(d.type===0)f||(s+="/"),s+=d.value.replace(Um,"\\$&"),w+=40;else if(d.type===1){const{value:P,repeatable:k,optional:L,regexp:F}=d;i.push({name:P,repeatable:k,optional:L});const V=F||uc;if(V!==uc){w+=10;try{new RegExp(`(${V})`)}catch(U){throw new Error(`Invalid custom RegExp for param "${P}" (${V}): `+U.message)}}let j=k?`((?:${V})(?:/(?:${V}))*)`:`(${V})`;f||(j=L&&l.length<2?`(?:/${j})`:"/"+j),L&&(j+="?"),s+=j,w+=20,L&&(w+=-8),k&&(w+=-20),V===".*"&&(w+=-50)}u.push(w)}r.push(u)}if(n.strict&&n.end){const l=r.length-1;r[l][r[l].length-1]+=.7000000000000001}n.strict||(s+="/?"),n.end?s+="$":n.strict&&!s.endsWith("/")&&(s+="(?:/|$)");const o=new RegExp(s,n.sensitive?"":"i");function a(l){const u=l.match(o),f={};if(!u)return null;for(let d=1;d<u.length;d++){const w=u[d]||"",P=i[d-1];f[P.name]=w&&P.repeatable?w.split("/"):w}return f}function c(l){let u="",f=!1;for(const d of t){(!f||!u.endsWith("/"))&&(u+="/"),f=!1;for(const w of d)if(w.type===0)u+=w.value;else if(w.type===1){const{value:P,repeatable:k,optional:L}=w,F=P in l?l[P]:"";if(it(F)&&!k)throw new Error(`Provided param "${P}" is an array but it is not repeatable (* or + modifiers)`);const V=it(F)?F.join("/"):F;if(!V)if(L)d.length<2&&(u.endsWith("/")?u=u.slice(0,-1):f=!0);else throw new Error(`Missing required param "${P}"`);u+=V}}return u||"/"}return{re:o,score:r,keys:i,parse:a,stringify:c}}function jm(t,e){let n=0;for(;n<t.length&&n<e.length;){const r=e[n]-t[n];if(r)return r;n++}return t.length<e.length?t.length===1&&t[0]===80?-1:1:t.length>e.length?e.length===1&&e[0]===80?1:-1:0}function Xu(t,e){let n=0;const r=t.score,s=e.score;for(;n<r.length&&n<s.length;){const i=jm(r[n],s[n]);if(i)return i;n++}if(Math.abs(s.length-r.length)===1){if(fc(r))return 1;if(fc(s))return-1}return s.length-r.length}function fc(t){const e=t[t.length-1];return t.length>0&&e[e.length-1]<0}const Bm={type:0,value:""},Hm=/[a-zA-Z0-9_]/;function Wm(t){if(!t)return[[]];if(t==="/")return[[Bm]];if(!t.startsWith("/"))throw new Error(`Invalid path "${t}"`);function e(w){throw new Error(`ERR (${n})/"${l}": ${w}`)}let n=0,r=n;const s=[];let i;function o(){i&&s.push(i),i=[]}let a=0,c,l="",u="";function f(){l&&(n===0?i.push({type:0,value:l}):n===1||n===2||n===3?(i.length>1&&(c==="*"||c==="+")&&e(`A repeatable param (${l}) must be alone in its segment. eg: '/:ids+.`),i.push({type:1,value:l,regexp:u,repeatable:c==="*"||c==="+",optional:c==="*"||c==="?"})):e("Invalid state to consume buffer"),l="")}function d(){l+=c}for(;a<t.length;){if(c=t[a++],c==="\\"&&n!==2){r=n,n=4;continue}switch(n){case 0:c==="/"?(l&&f(),o()):c===":"?(f(),n=1):d();break;case 4:d(),n=r;break;case 1:c==="("?n=2:Hm.test(c)?d():(f(),n=0,c!=="*"&&c!=="?"&&c!=="+"&&a--);break;case 2:c===")"?u[u.length-1]=="\\"?u=u.slice(0,-1)+c:n=3:u+=c;break;case 3:f(),n=0,c!=="*"&&c!=="?"&&c!=="+"&&a--,u="";break;default:e("Unknown state");break}}return n===2&&e(`Unfinished custom RegExp for param "${l}"`),f(),o(),s}function qm(t,e,n){const r=$m(Wm(t.path),n),s=re(r,{record:t,parent:e,children:[],alias:[]});return e&&!s.record.aliasOf==!e.record.aliasOf&&e.children.push(s),s}function zm(t,e){const n=[],r=new Map;e=mc({strict:!1,end:!0,sensitive:!1},e);function s(f){return r.get(f)}function i(f,d,w){const P=!w,k=dc(f);k.aliasOf=w&&w.record;const L=mc(e,f),F=[k];if("alias"in f){const U=typeof f.alias=="string"?[f.alias]:f.alias;for(const Q of U)F.push(dc(re({},k,{components:w?w.record.components:k.components,path:Q,aliasOf:w?w.record:k})))}let V,j;for(const U of F){const{path:Q}=U;if(d&&Q[0]!=="/"){const fe=d.record.path,y=fe[fe.length-1]==="/"?"":"/";U.path=d.record.path+(Q&&y+Q)}if(V=qm(U,d,L),w?w.alias.push(V):(j=j||V,j!==V&&j.alias.push(V),P&&f.name&&!pc(V)&&o(f.name)),Zu(V)&&c(V),k.children){const fe=k.children;for(let y=0;y<fe.length;y++)i(fe[y],V,w&&w.children[y])}w=w||V}return j?()=>{o(j)}:gr}function o(f){if(Yu(f)){const d=r.get(f);d&&(r.delete(f),n.splice(n.indexOf(d),1),d.children.forEach(o),d.alias.forEach(o))}else{const d=n.indexOf(f);d>-1&&(n.splice(d,1),f.record.name&&r.delete(f.record.name),f.children.forEach(o),f.alias.forEach(o))}}function a(){return n}function c(f){const d=Jm(f,n);n.splice(d,0,f),f.record.name&&!pc(f)&&r.set(f.record.name,f)}function l(f,d){let w,P={},k,L;if("name"in f&&f.name){if(w=r.get(f.name),!w)throw Hn(1,{location:f});L=w.record.name,P=re(hc(d.params,w.keys.filter(j=>!j.optional).concat(w.parent?w.parent.keys.filter(j=>j.optional):[]).map(j=>j.name)),f.params&&hc(f.params,w.keys.map(j=>j.name))),k=w.stringify(P)}else if(f.path!=null)k=f.path,w=n.find(j=>j.re.test(k)),w&&(P=w.parse(k),L=w.record.name);else{if(w=d.name?r.get(d.name):n.find(j=>j.re.test(d.path)),!w)throw Hn(1,{location:f,currentLocation:d});L=w.record.name,P=re({},d.params,f.params),k=w.stringify(P)}const F=[];let V=w;for(;V;)F.unshift(V.record),V=V.parent;return{name:L,path:k,params:P,matched:F,meta:Gm(F)}}t.forEach(f=>i(f));function u(){n.length=0,r.clear()}return{addRoute:i,resolve:l,removeRoute:o,clearRoutes:u,getRoutes:a,getRecordMatcher:s}}function hc(t,e){const n={};for(const r of e)r in t&&(n[r]=t[r]);return n}function dc(t){const e={path:t.path,redirect:t.redirect,name:t.name,meta:t.meta||{},aliasOf:t.aliasOf,beforeEnter:t.beforeEnter,props:Km(t),children:t.children||[],instances:{},leaveGuards:new Set,updateGuards:new Set,enterCallbacks:{},components:"components"in t?t.components||null:t.component&&{default:t.component}};return Object.defineProperty(e,"mods",{value:{}}),e}function Km(t){const e={},n=t.props||!1;if("component"in t)e.default=n;else for(const r in t.components)e[r]=typeof n=="object"?n[r]:n;return e}function pc(t){for(;t;){if(t.record.aliasOf)return!0;t=t.parent}return!1}function Gm(t){return t.reduce((e,n)=>re(e,n.meta),{})}function mc(t,e){const n={};for(const r in t)n[r]=r in e?e[r]:t[r];return n}function Jm(t,e){let n=0,r=e.length;for(;n!==r;){const i=n+r>>1;Xu(t,e[i])<0?r=i:n=i+1}const s=Ym(t);return s&&(r=e.lastIndexOf(s,r-1)),r}function Ym(t){let e=t;for(;e=e.parent;)if(Zu(e)&&Xu(t,e)===0)return e}function Zu({record:t}){return!!(t.name||t.components&&Object.keys(t.components).length||t.redirect)}function Qm(t){const e={};if(t===""||t==="?")return e;const r=(t[0]==="?"?t.slice(1):t).split("&");for(let s=0;s<r.length;++s){const i=r[s].replace(Wu," "),o=i.indexOf("="),a=kr(o<0?i:i.slice(0,o)),c=o<0?null:kr(i.slice(o+1));if(a in e){let l=e[a];it(l)||(l=e[a]=[l]),l.push(c)}else e[a]=c}return e}function gc(t){let e="";for(let n in t){const r=t[n];if(n=_m(n),r==null){r!==void 0&&(e+=(e.length?"&":"")+n);continue}(it(r)?r.map(i=>i&&ro(i)):[r&&ro(r)]).forEach(i=>{i!==void 0&&(e+=(e.length?"&":"")+n,i!=null&&(e+="="+i))})}return e}function Xm(t){const e={};for(const n in t){const r=t[n];r!==void 0&&(e[n]=it(r)?r.map(s=>s==null?null:""+s):r==null?r:""+r)}return e}const Zm=Symbol(""),_c=Symbol(""),Go=Symbol(""),Jo=Symbol(""),io=Symbol("");function nr(){let t=[];function e(r){return t.push(r),()=>{const s=t.indexOf(r);s>-1&&t.splice(s,1)}}function n(){t=[]}return{add:e,list:()=>t.slice(),reset:n}}function Kt(t,e,n,r,s,i=o=>o()){const o=r&&(r.enterCallbacks[s]=r.enterCallbacks[s]||[]);return()=>new Promise((a,c)=>{const l=d=>{d===!1?c(Hn(4,{from:n,to:e})):d instanceof Error?c(d):Lm(d)?c(Hn(2,{from:e,to:d})):(o&&r.enterCallbacks[s]===o&&typeof d=="function"&&o.push(d),a())},u=i(()=>t.call(r&&r.instances[s],e,n,l));let f=Promise.resolve(u);t.length<3&&(f=f.then(l)),f.catch(d=>c(d))})}function Oi(t,e,n,r,s=i=>i()){const i=[];for(const o of t)for(const a in o.components){let c=o.components[a];if(!(e!=="beforeRouteEnter"&&!o.instances[a]))if(Bu(c)){const u=(c.__vccOpts||c)[e];u&&i.push(Kt(u,n,r,o,a,s))}else{let l=c();i.push(()=>l.then(u=>{if(!u)throw new Error(`Couldn't resolve component "${a}" at "${o.path}"`);const f=om(u)?u.default:u;o.mods[a]=u,o.components[a]=f;const w=(f.__vccOpts||f)[e];return w&&Kt(w,n,r,o,a,s)()}))}}return i}function yc(t){const e=st(Go),n=st(Jo),r=Je(()=>{const c=He(t.to);return e.resolve(c)}),s=Je(()=>{const{matched:c}=r.value,{length:l}=c,u=c[l-1],f=n.matched;if(!u||!f.length)return-1;const d=f.findIndex(Bn.bind(null,u));if(d>-1)return d;const w=vc(c[l-2]);return l>1&&vc(u)===w&&f[f.length-1].path!==w?f.findIndex(Bn.bind(null,c[l-2])):d}),i=Je(()=>s.value>-1&&sg(n.params,r.value.params)),o=Je(()=>s.value>-1&&s.value===n.matched.length-1&&Gu(n.params,r.value.params));function a(c={}){if(rg(c)){const l=e[He(t.replace)?"replace":"push"](He(t.to)).catch(gr);return t.viewTransition&&typeof document<"u"&&"startViewTransition"in document&&document.startViewTransition(()=>l),l}return Promise.resolve()}return{route:r,href:Je(()=>r.value.href),isActive:i,isExactActive:o,navigate:a}}function eg(t){return t.length===1?t[0]:t}const tg=cu({name:"RouterLink",compatConfig:{MODE:3},props:{to:{type:[String,Object],required:!0},replace:Boolean,activeClass:String,exactActiveClass:String,custom:Boolean,ariaCurrentValue:{type:String,default:"page"},viewTransition:Boolean},useLink:yc,setup(t,{slots:e}){const n=$r(yc(t)),{options:r}=st(Go),s=Je(()=>({[Ec(t.activeClass,r.linkActiveClass,"router-link-active")]:n.isActive,[Ec(t.exactActiveClass,r.linkExactActiveClass,"router-link-exact-active")]:n.isExactActive}));return()=>{const i=e.default&&eg(e.default(n));return t.custom?i:xu("a",{"aria-current":n.isExactActive?t.ariaCurrentValue:null,href:n.href,onClick:n.navigate,class:s.value},i)}}}),ng=tg;function rg(t){if(!(t.metaKey||t.altKey||t.ctrlKey||t.shiftKey)&&!t.defaultPrevented&&!(t.button!==void 0&&t.button!==0)){if(t.currentTarget&&t.currentTarget.getAttribute){const e=t.currentTarget.getAttribute("target");if(/\b_blank\b/i.test(e))return}return t.preventDefault&&t.preventDefault(),!0}}function sg(t,e){for(const n in e){const r=e[n],s=t[n];if(typeof r=="string"){if(r!==s)return!1}else if(!it(s)||s.length!==r.length||r.some((i,o)=>i!==s[o]))return!1}return!0}function vc(t){return t?t.aliasOf?t.aliasOf.path:t.path:""}const Ec=(t,e,n)=>t??e??n,ig=cu({name:"RouterView",inheritAttrs:!1,props:{name:{type:String,default:"default"},route:Object},compatConfig:{MODE:3},setup(t,{attrs:e,slots:n}){const r=st(io),s=Je(()=>t.route||r.value),i=st(_c,0),o=Je(()=>{let l=He(i);const{matched:u}=s.value;let f;for(;(f=u[l])&&!f.components;)l++;return l}),a=Je(()=>s.value.matched[o.value]);ds(_c,Je(()=>o.value+1)),ds(Zm,a),ds(io,s);const c=Uo();return dr(()=>[c.value,a.value,t.name],([l,u,f],[d,w,P])=>{u&&(u.instances[f]=l,w&&w!==u&&l&&l===d&&(u.leaveGuards.size||(u.leaveGuards=w.leaveGuards),u.updateGuards.size||(u.updateGuards=w.updateGuards))),l&&u&&(!w||!Bn(u,w)||!d)&&(u.enterCallbacks[f]||[]).forEach(k=>k(l))},{flush:"post"}),()=>{const l=s.value,u=t.name,f=a.value,d=f&&f.components[u];if(!d)return wc(n.default,{Component:d,route:l});const w=f.props[u],P=w?w===!0?l.params:typeof w=="function"?w(l):w:null,L=xu(d,re({},P,e,{onVnodeUnmounted:F=>{F.component.isUnmounted&&(f.instances[u]=null)},ref:c}));return wc(n.default,{Component:L,route:l})||L}}});function wc(t,e){if(!t)return null;const n=t(e);return n.length===1?n[0]:n}const ef=ig;function og(t){const e=zm(t.routes,t),n=t.parseQuery||Qm,r=t.stringifyQuery||gc,s=t.history,i=nr(),o=nr(),a=nr(),c=id(Bt);let l=Bt;On&&t.scrollBehavior&&"scrollRestoration"in history&&(history.scrollRestoration="manual");const u=Ci.bind(null,A=>""+A),f=Ci.bind(null,vm),d=Ci.bind(null,kr);function w(A,$){let x,B;return Yu(A)?(x=e.getRecordMatcher(A),B=$):B=A,e.addRoute(B,x)}function P(A){const $=e.getRecordMatcher(A);$&&e.removeRoute($)}function k(){return e.getRoutes().map(A=>A.record)}function L(A){return!!e.getRecordMatcher(A)}function F(A,$){if($=re({},$||c.value),typeof A=="string"){const I=ki(n,A,$.path),S=e.resolve({path:I.path},$),R=s.createHref(I.fullPath);return re(I,S,{params:d(S.params),hash:kr(I.hash),redirectedFrom:void 0,href:R})}let x;if(A.path!=null)x=re({},A,{path:ki(n,A.path,$.path).path});else{const I=re({},A.params);for(const S in I)I[S]==null&&delete I[S];x=re({},A,{params:f(I)}),$.params=f($.params)}const B=e.resolve(x,$),ae=A.hash||"";B.params=u(d(B.params));const m=bm(r,re({},A,{hash:gm(ae),path:B.path})),_=s.createHref(m);return re({fullPath:m,hash:ae,query:r===gc?Xm(A.query):A.query||{}},B,{redirectedFrom:void 0,href:_})}function V(A){return typeof A=="string"?ki(n,A,c.value.path):re({},A)}function j(A,$){if(l!==A)return Hn(8,{from:$,to:A})}function U(A){return y(A)}function Q(A){return U(re(V(A),{replace:!0}))}function fe(A){const $=A.matched[A.matched.length-1];if($&&$.redirect){const{redirect:x}=$;let B=typeof x=="function"?x(A):x;return typeof B=="string"&&(B=B.includes("?")||B.includes("#")?B=V(B):{path:B},B.params={}),re({query:A.query,hash:A.hash,params:B.path!=null?{}:A.params},B)}}function y(A,$){const x=l=F(A),B=c.value,ae=A.state,m=A.force,_=A.replace===!0,I=fe(x);if(I)return y(re(V(I),{state:typeof I=="object"?re({},ae,I.state):ae,force:m,replace:_}),$||x);const S=x;S.redirectedFrom=$;let R;return!m&&Im(r,B,x)&&(R=Hn(16,{to:S,from:B}),ct(B,B,!0,!1)),(R?Promise.resolve(R):v(S,B)).catch(T=>At(T)?At(T,2)?T:jt(T):ne(T,S,B)).then(T=>{if(T){if(At(T,2))return y(re({replace:_},V(T.to),{state:typeof T.to=="object"?re({},ae,T.to.state):ae,force:m}),$||S)}else T=b(S,B,!0,_,ae);return E(S,B,T),T})}function h(A,$){const x=j(A,$);return x?Promise.reject(x):Promise.resolve()}function p(A){const $=An.values().next().value;return $&&typeof $.runWithContext=="function"?$.runWithContext(A):A()}function v(A,$){let x;const[B,ae,m]=ag(A,$);x=Oi(B.reverse(),"beforeRouteLeave",A,$);for(const I of B)I.leaveGuards.forEach(S=>{x.push(Kt(S,A,$))});const _=h.bind(null,A,$);return x.push(_),Ge(x).then(()=>{x=[];for(const I of i.list())x.push(Kt(I,A,$));return x.push(_),Ge(x)}).then(()=>{x=Oi(ae,"beforeRouteUpdate",A,$);for(const I of ae)I.updateGuards.forEach(S=>{x.push(Kt(S,A,$))});return x.push(_),Ge(x)}).then(()=>{x=[];for(const I of m)if(I.beforeEnter)if(it(I.beforeEnter))for(const S of I.beforeEnter)x.push(Kt(S,A,$));else x.push(Kt(I.beforeEnter,A,$));return x.push(_),Ge(x)}).then(()=>(A.matched.forEach(I=>I.enterCallbacks={}),x=Oi(m,"beforeRouteEnter",A,$,p),x.push(_),Ge(x))).then(()=>{x=[];for(const I of o.list())x.push(Kt(I,A,$));return x.push(_),Ge(x)}).catch(I=>At(I,8)?I:Promise.reject(I))}function E(A,$,x){a.list().forEach(B=>p(()=>B(A,$,x)))}function b(A,$,x,B,ae){const m=j(A,$);if(m)return m;const _=$===Bt,I=On?history.state:{};x&&(B||_?s.replace(A.fullPath,re({scroll:_&&I&&I.scroll},ae)):s.push(A.fullPath,ae)),c.value=A,ct(A,$,x,_),jt()}let g;function Ne(){g||(g=s.listen((A,$,x)=>{if(!ts.listening)return;const B=F(A),ae=fe(B);if(ae){y(re(ae,{replace:!0,force:!0}),B).catch(gr);return}l=B;const m=c.value;On&&Om(ac(m.fullPath,x.delta),oi()),v(B,m).catch(_=>At(_,12)?_:At(_,2)?(y(re(V(_.to),{force:!0}),B).then(I=>{At(I,20)&&!x.delta&&x.type===Or.pop&&s.go(-1,!1)}).catch(gr),Promise.reject()):(x.delta&&s.go(-x.delta,!1),ne(_,B,m))).then(_=>{_=_||b(B,m,!1),_&&(x.delta&&!At(_,8)?s.go(-x.delta,!1):x.type===Or.pop&&At(_,20)&&s.go(-1,!1)),E(B,m,_)}).catch(gr)}))}let tt=nr(),de=nr(),X;function ne(A,$,x){jt(A);const B=de.list();return B.length?B.forEach(ae=>ae(A,$,x)):console.error(A),Promise.reject(A)}function Tt(){return X&&c.value!==Bt?Promise.resolve():new Promise((A,$)=>{tt.add([A,$])})}function jt(A){return X||(X=!A,Ne(),tt.list().forEach(([$,x])=>A?x(A):$()),tt.reset()),A}function ct(A,$,x,B){const{scrollBehavior:ae}=t;if(!On||!ae)return Promise.resolve();const m=!x&&Nm(ac(A.fullPath,0))||(B||!x)&&history.state&&history.state.scroll||null;return $o().then(()=>ae(A,$,m)).then(_=>_&&km(_)).catch(_=>ne(_,A,$))}const Me=A=>s.go(A);let Sn;const An=new Set,ts={currentRoute:c,listening:!0,addRoute:w,removeRoute:P,clearRoutes:e.clearRoutes,hasRoute:L,getRoutes:k,resolve:F,options:t,push:U,replace:Q,go:Me,back:()=>Me(-1),forward:()=>Me(1),beforeEach:i.add,beforeResolve:o.add,afterEach:a.add,onError:de.add,isReady:Tt,install(A){const $=this;A.component("RouterLink",ng),A.component("RouterView",ef),A.config.globalProperties.$router=$,Object.defineProperty(A.config.globalProperties,"$route",{enumerable:!0,get:()=>He(c)}),On&&!Sn&&c.value===Bt&&(Sn=!0,U(s.location).catch(ae=>{}));const x={};for(const ae in Bt)Object.defineProperty(x,ae,{get:()=>c.value[ae],enumerable:!0});A.provide(Go,$),A.provide(Jo,eu(x)),A.provide(io,c);const B=A.unmount;An.add(A),A.unmount=function(){An.delete(A),An.size<1&&(l=Bt,g&&g(),g=null,c.value=Bt,Sn=!1,X=!1),B()}}};function Ge(A){return A.reduce(($,x)=>$.then(()=>p(x)),Promise.resolve())}return ts}function ag(t,e){const n=[],r=[],s=[],i=Math.max(e.matched.length,t.matched.length);for(let o=0;o<i;o++){const a=e.matched[o];a&&(t.matched.find(l=>Bn(l,a))?r.push(a):n.push(a));const c=t.matched[o];c&&(e.matched.find(l=>Bn(l,c))||s.push(c))}return[n,r,s]}function Yw(t){return st(Jo)}const cg=()=>{};var bc={};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const tf=function(t){const e=[];let n=0;for(let r=0;r<t.length;r++){let s=t.charCodeAt(r);s<128?e[n++]=s:s<2048?(e[n++]=s>>6|192,e[n++]=s&63|128):(s&64512)===55296&&r+1<t.length&&(t.charCodeAt(r+1)&64512)===56320?(s=65536+((s&1023)<<10)+(t.charCodeAt(++r)&1023),e[n++]=s>>18|240,e[n++]=s>>12&63|128,e[n++]=s>>6&63|128,e[n++]=s&63|128):(e[n++]=s>>12|224,e[n++]=s>>6&63|128,e[n++]=s&63|128)}return e},lg=function(t){const e=[];let n=0,r=0;for(;n<t.length;){const s=t[n++];if(s<128)e[r++]=String.fromCharCode(s);else if(s>191&&s<224){const i=t[n++];e[r++]=String.fromCharCode((s&31)<<6|i&63)}else if(s>239&&s<365){const i=t[n++],o=t[n++],a=t[n++],c=((s&7)<<18|(i&63)<<12|(o&63)<<6|a&63)-65536;e[r++]=String.fromCharCode(55296+(c>>10)),e[r++]=String.fromCharCode(56320+(c&1023))}else{const i=t[n++],o=t[n++];e[r++]=String.fromCharCode((s&15)<<12|(i&63)<<6|o&63)}}return e.join("")},nf={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(t,e){if(!Array.isArray(t))throw Error("encodeByteArray takes an array as a parameter");this.init_();const n=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,r=[];for(let s=0;s<t.length;s+=3){const i=t[s],o=s+1<t.length,a=o?t[s+1]:0,c=s+2<t.length,l=c?t[s+2]:0,u=i>>2,f=(i&3)<<4|a>>4;let d=(a&15)<<2|l>>6,w=l&63;c||(w=64,o||(d=64)),r.push(n[u],n[f],n[d],n[w])}return r.join("")},encodeString(t,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(t):this.encodeByteArray(tf(t),e)},decodeString(t,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(t):lg(this.decodeStringToByteArray(t,e))},decodeStringToByteArray(t,e){this.init_();const n=e?this.charToByteMapWebSafe_:this.charToByteMap_,r=[];for(let s=0;s<t.length;){const i=n[t.charAt(s++)],a=s<t.length?n[t.charAt(s)]:0;++s;const l=s<t.length?n[t.charAt(s)]:64;++s;const f=s<t.length?n[t.charAt(s)]:64;if(++s,i==null||a==null||l==null||f==null)throw new ug;const d=i<<2|a>>4;if(r.push(d),l!==64){const w=a<<4&240|l>>2;if(r.push(w),f!==64){const P=l<<6&192|f;r.push(P)}}}return r},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let t=0;t<this.ENCODED_VALS.length;t++)this.byteToCharMap_[t]=this.ENCODED_VALS.charAt(t),this.charToByteMap_[this.byteToCharMap_[t]]=t,this.byteToCharMapWebSafe_[t]=this.ENCODED_VALS_WEBSAFE.charAt(t),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[t]]=t,t>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(t)]=t,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(t)]=t)}}};class ug extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const fg=function(t){const e=tf(t);return nf.encodeByteArray(e,!0)},Ns=function(t){return fg(t).replace(/\./g,"")},rf=function(t){try{return nf.decodeString(t,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function hg(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const dg=()=>hg().__FIREBASE_DEFAULTS__,pg=()=>{if(typeof process>"u"||typeof bc>"u")return;const t=bc.__FIREBASE_DEFAULTS__;if(t)return JSON.parse(t)},mg=()=>{if(typeof document>"u")return;let t;try{t=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const e=t&&rf(t[1]);return e&&JSON.parse(e)},Yo=()=>{try{return cg()||dg()||pg()||mg()}catch(t){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${t}`);return}},sf=t=>Yo()?.emulatorHosts?.[t],gg=t=>{const e=sf(t);if(!e)return;const n=e.lastIndexOf(":");if(n<=0||n+1===e.length)throw new Error(`Invalid host ${e} with no separate hostname and port!`);const r=parseInt(e.substring(n+1),10);return e[0]==="["?[e.substring(1,n-1),r]:[e.substring(0,n),r]},of=()=>Yo()?.config,af=t=>Yo()?.[`_${t}`];/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class _g{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,n)=>{this.resolve=e,this.reject=n})}wrapCallback(e){return(n,r)=>{n?this.reject(n):this.resolve(r),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(n):e(n,r))}}}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Kn(t){try{return(t.startsWith("http://")||t.startsWith("https://")?new URL(t).hostname:t).endsWith(".cloudworkstations.dev")}catch{return!1}}async function cf(t){return(await fetch(t,{credentials:"include"})).ok}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function yg(t,e){if(t.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');const n={alg:"none",type:"JWT"},r=e||"demo-project",s=t.iat||0,i=t.sub||t.user_id;if(!i)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");const o={iss:`https://securetoken.google.com/${r}`,aud:r,iat:s,exp:s+3600,auth_time:s,sub:i,user_id:i,firebase:{sign_in_provider:"custom",identities:{}},...t};return[Ns(JSON.stringify(n)),Ns(JSON.stringify(o)),""].join(".")}const yr={};function vg(){const t={prod:[],emulator:[]};for(const e of Object.keys(yr))yr[e]?t.emulator.push(e):t.prod.push(e);return t}function Eg(t){let e=document.getElementById(t),n=!1;return e||(e=document.createElement("div"),e.setAttribute("id",t),n=!0),{created:n,element:e}}let Ic=!1;function lf(t,e){if(typeof window>"u"||typeof document>"u"||!Kn(window.location.host)||yr[t]===e||yr[t]||Ic)return;yr[t]=e;function n(d){return`__firebase__banner__${d}`}const r="__firebase__banner",i=vg().prod.length>0;function o(){const d=document.getElementById(r);d&&d.remove()}function a(d){d.style.display="flex",d.style.background="#7faaf0",d.style.position="fixed",d.style.bottom="5px",d.style.left="5px",d.style.padding=".5em",d.style.borderRadius="5px",d.style.alignItems="center"}function c(d,w){d.setAttribute("width","24"),d.setAttribute("id",w),d.setAttribute("height","24"),d.setAttribute("viewBox","0 0 24 24"),d.setAttribute("fill","none"),d.style.marginLeft="-6px"}function l(){const d=document.createElement("span");return d.style.cursor="pointer",d.style.marginLeft="16px",d.style.fontSize="24px",d.innerHTML=" &times;",d.onclick=()=>{Ic=!0,o()},d}function u(d,w){d.setAttribute("id",w),d.innerText="Learn more",d.href="https://firebase.google.com/docs/studio/preview-apps#preview-backend",d.setAttribute("target","__blank"),d.style.paddingLeft="5px",d.style.textDecoration="underline"}function f(){const d=Eg(r),w=n("text"),P=document.getElementById(w)||document.createElement("span"),k=n("learnmore"),L=document.getElementById(k)||document.createElement("a"),F=n("preprendIcon"),V=document.getElementById(F)||document.createElementNS("http://www.w3.org/2000/svg","svg");if(d.created){const j=d.element;a(j),u(L,k);const U=l();c(V,F),j.append(V,P,L,U),document.body.appendChild(j)}i?(P.innerText="Preview backend disconnected.",V.innerHTML=`<g clip-path="url(#clip0_6013_33858)">
<path d="M4.8 17.6L12 5.6L19.2 17.6H4.8ZM6.91667 16.4H17.0833L12 7.93333L6.91667 16.4ZM12 15.6C12.1667 15.6 12.3056 15.5444 12.4167 15.4333C12.5389 15.3111 12.6 15.1667 12.6 15C12.6 14.8333 12.5389 14.6944 12.4167 14.5833C12.3056 14.4611 12.1667 14.4 12 14.4C11.8333 14.4 11.6889 14.4611 11.5667 14.5833C11.4556 14.6944 11.4 14.8333 11.4 15C11.4 15.1667 11.4556 15.3111 11.5667 15.4333C11.6889 15.5444 11.8333 15.6 12 15.6ZM11.4 13.6H12.6V10.4H11.4V13.6Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6013_33858">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`):(V.innerHTML=`<g clip-path="url(#clip0_6083_34804)">
<path d="M11.4 15.2H12.6V11.2H11.4V15.2ZM12 10C12.1667 10 12.3056 9.94444 12.4167 9.83333C12.5389 9.71111 12.6 9.56667 12.6 9.4C12.6 9.23333 12.5389 9.09444 12.4167 8.98333C12.3056 8.86111 12.1667 8.8 12 8.8C11.8333 8.8 11.6889 8.86111 11.5667 8.98333C11.4556 9.09444 11.4 9.23333 11.4 9.4C11.4 9.56667 11.4556 9.71111 11.5667 9.83333C11.6889 9.94444 11.8333 10 12 10ZM12 18.4C11.1222 18.4 10.2944 18.2333 9.51667 17.9C8.73889 17.5667 8.05556 17.1111 7.46667 16.5333C6.88889 15.9444 6.43333 15.2611 6.1 14.4833C5.76667 13.7056 5.6 12.8778 5.6 12C5.6 11.1111 5.76667 10.2833 6.1 9.51667C6.43333 8.73889 6.88889 8.06111 7.46667 7.48333C8.05556 6.89444 8.73889 6.43333 9.51667 6.1C10.2944 5.76667 11.1222 5.6 12 5.6C12.8889 5.6 13.7167 5.76667 14.4833 6.1C15.2611 6.43333 15.9389 6.89444 16.5167 7.48333C17.1056 8.06111 17.5667 8.73889 17.9 9.51667C18.2333 10.2833 18.4 11.1111 18.4 12C18.4 12.8778 18.2333 13.7056 17.9 14.4833C17.5667 15.2611 17.1056 15.9444 16.5167 16.5333C15.9389 17.1111 15.2611 17.5667 14.4833 17.9C13.7167 18.2333 12.8889 18.4 12 18.4ZM12 17.2C13.4444 17.2 14.6722 16.6944 15.6833 15.6833C16.6944 14.6722 17.2 13.4444 17.2 12C17.2 10.5556 16.6944 9.32778 15.6833 8.31667C14.6722 7.30555 13.4444 6.8 12 6.8C10.5556 6.8 9.32778 7.30555 8.31667 8.31667C7.30556 9.32778 6.8 10.5556 6.8 12C6.8 13.4444 7.30556 14.6722 8.31667 15.6833C9.32778 16.6944 10.5556 17.2 12 17.2Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6083_34804">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`,P.innerText="Preview backend running in this workspace."),P.setAttribute("id",w)}document.readyState==="loading"?window.addEventListener("DOMContentLoaded",f):f()}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function xe(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function wg(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(xe())}function bg(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function Ig(){const t=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof t=="object"&&t.id!==void 0}function Tg(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function Sg(){const t=xe();return t.indexOf("MSIE ")>=0||t.indexOf("Trident/")>=0}function Ag(){try{return typeof indexedDB=="object"}catch{return!1}}function Pg(){return new Promise((t,e)=>{try{let n=!0;const r="validate-browser-context-for-indexeddb-analytics-module",s=self.indexedDB.open(r);s.onsuccess=()=>{s.result.close(),n||self.indexedDB.deleteDatabase(r),t(!0)},s.onupgradeneeded=()=>{n=!1},s.onerror=()=>{e(s.error?.message||"")}}catch(n){e(n)}})}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Rg="FirebaseError";class $t extends Error{constructor(e,n,r){super(n),this.code=e,this.customData=r,this.name=Rg,Object.setPrototypeOf(this,$t.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,Hr.prototype.create)}}class Hr{constructor(e,n,r){this.service=e,this.serviceName=n,this.errors=r}create(e,...n){const r=n[0]||{},s=`${this.service}/${e}`,i=this.errors[e],o=i?Cg(i,r):"Error",a=`${this.serviceName}: ${o} (${s}).`;return new $t(s,a,r)}}function Cg(t,e){return t.replace(kg,(n,r)=>{const s=e[r];return s!=null?String(s):`<${r}?>`})}const kg=/\{\$([^}]+)}/g;function Og(t){for(const e in t)if(Object.prototype.hasOwnProperty.call(t,e))return!1;return!0}function gn(t,e){if(t===e)return!0;const n=Object.keys(t),r=Object.keys(e);for(const s of n){if(!r.includes(s))return!1;const i=t[s],o=e[s];if(Tc(i)&&Tc(o)){if(!gn(i,o))return!1}else if(i!==o)return!1}for(const s of r)if(!n.includes(s))return!1;return!0}function Tc(t){return t!==null&&typeof t=="object"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Wr(t){const e=[];for(const[n,r]of Object.entries(t))Array.isArray(r)?r.forEach(s=>{e.push(encodeURIComponent(n)+"="+encodeURIComponent(s))}):e.push(encodeURIComponent(n)+"="+encodeURIComponent(r));return e.length?"&"+e.join("&"):""}function ir(t){const e={};return t.replace(/^\?/,"").split("&").forEach(r=>{if(r){const[s,i]=r.split("=");e[decodeURIComponent(s)]=decodeURIComponent(i)}}),e}function or(t){const e=t.indexOf("?");if(!e)return"";const n=t.indexOf("#",e);return t.substring(e,n>0?n:void 0)}function Ng(t,e){const n=new Dg(t,e);return n.subscribe.bind(n)}class Dg{constructor(e,n){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=n,this.task.then(()=>{e(this)}).catch(r=>{this.error(r)})}next(e){this.forEachObserver(n=>{n.next(e)})}error(e){this.forEachObserver(n=>{n.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,n,r){let s;if(e===void 0&&n===void 0&&r===void 0)throw new Error("Missing Observer.");Vg(e,["next","error","complete"])?s=e:s={next:e,error:n,complete:r},s.next===void 0&&(s.next=Ni),s.error===void 0&&(s.error=Ni),s.complete===void 0&&(s.complete=Ni);const i=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?s.error(this.finalError):s.complete()}catch{}}),this.observers.push(s),i}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let n=0;n<this.observers.length;n++)this.sendOne(n,e)}sendOne(e,n){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{n(this.observers[e])}catch(r){typeof console<"u"&&console.error&&console.error(r)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}}function Vg(t,e){if(typeof t!="object"||t===null)return!1;for(const n of e)if(n in t&&typeof t[n]=="function")return!0;return!1}function Ni(){}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ie(t){return t&&t._delegate?t._delegate:t}class _n{constructor(e,n,r){this.name=e,this.instanceFactory=n,this.type=r,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const hn="[DEFAULT]";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class xg{constructor(e,n){this.name=e,this.container=n,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){const n=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(n)){const r=new _g;if(this.instancesDeferred.set(n,r),this.isInitialized(n)||this.shouldAutoInitialize())try{const s=this.getOrInitializeService({instanceIdentifier:n});s&&r.resolve(s)}catch{}}return this.instancesDeferred.get(n).promise}getImmediate(e){const n=this.normalizeInstanceIdentifier(e?.identifier),r=e?.optional??!1;if(this.isInitialized(n)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:n})}catch(s){if(r)return null;throw s}else{if(r)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(Lg(e))try{this.getOrInitializeService({instanceIdentifier:hn})}catch{}for(const[n,r]of this.instancesDeferred.entries()){const s=this.normalizeInstanceIdentifier(n);try{const i=this.getOrInitializeService({instanceIdentifier:s});r.resolve(i)}catch{}}}}clearInstance(e=hn){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){const e=Array.from(this.instances.values());await Promise.all([...e.filter(n=>"INTERNAL"in n).map(n=>n.INTERNAL.delete()),...e.filter(n=>"_delete"in n).map(n=>n._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=hn){return this.instances.has(e)}getOptions(e=hn){return this.instancesOptions.get(e)||{}}initialize(e={}){const{options:n={}}=e,r=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(r))throw Error(`${this.name}(${r}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const s=this.getOrInitializeService({instanceIdentifier:r,options:n});for(const[i,o]of this.instancesDeferred.entries()){const a=this.normalizeInstanceIdentifier(i);r===a&&o.resolve(s)}return s}onInit(e,n){const r=this.normalizeInstanceIdentifier(n),s=this.onInitCallbacks.get(r)??new Set;s.add(e),this.onInitCallbacks.set(r,s);const i=this.instances.get(r);return i&&e(i,r),()=>{s.delete(e)}}invokeOnInitCallbacks(e,n){const r=this.onInitCallbacks.get(n);if(r)for(const s of r)try{s(e,n)}catch{}}getOrInitializeService({instanceIdentifier:e,options:n={}}){let r=this.instances.get(e);if(!r&&this.component&&(r=this.component.instanceFactory(this.container,{instanceIdentifier:Mg(e),options:n}),this.instances.set(e,r),this.instancesOptions.set(e,n),this.invokeOnInitCallbacks(r,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,r)}catch{}return r||null}normalizeInstanceIdentifier(e=hn){return this.component?this.component.multipleInstances?e:hn:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}}function Mg(t){return t===hn?void 0:t}function Lg(t){return t.instantiationMode==="EAGER"}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Fg{constructor(e){this.name=e,this.providers=new Map}addComponent(e){const n=this.getProvider(e.name);if(n.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);n.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);const n=new xg(e,this);return this.providers.set(e,n),n}getProviders(){return Array.from(this.providers.values())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ie;(function(t){t[t.DEBUG=0]="DEBUG",t[t.VERBOSE=1]="VERBOSE",t[t.INFO=2]="INFO",t[t.WARN=3]="WARN",t[t.ERROR=4]="ERROR",t[t.SILENT=5]="SILENT"})(ie||(ie={}));const Ug={debug:ie.DEBUG,verbose:ie.VERBOSE,info:ie.INFO,warn:ie.WARN,error:ie.ERROR,silent:ie.SILENT},$g=ie.INFO,jg={[ie.DEBUG]:"log",[ie.VERBOSE]:"log",[ie.INFO]:"info",[ie.WARN]:"warn",[ie.ERROR]:"error"},Bg=(t,e,...n)=>{if(e<t.logLevel)return;const r=new Date().toISOString(),s=jg[e];if(s)console[s](`[${r}]  ${t.name}:`,...n);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)};class Qo{constructor(e){this.name=e,this._logLevel=$g,this._logHandler=Bg,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in ie))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?Ug[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,ie.DEBUG,...e),this._logHandler(this,ie.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,ie.VERBOSE,...e),this._logHandler(this,ie.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,ie.INFO,...e),this._logHandler(this,ie.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,ie.WARN,...e),this._logHandler(this,ie.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,ie.ERROR,...e),this._logHandler(this,ie.ERROR,...e)}}const Hg=(t,e)=>e.some(n=>t instanceof n);let Sc,Ac;function Wg(){return Sc||(Sc=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function qg(){return Ac||(Ac=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const uf=new WeakMap,oo=new WeakMap,ff=new WeakMap,Di=new WeakMap,Xo=new WeakMap;function zg(t){const e=new Promise((n,r)=>{const s=()=>{t.removeEventListener("success",i),t.removeEventListener("error",o)},i=()=>{n(en(t.result)),s()},o=()=>{r(t.error),s()};t.addEventListener("success",i),t.addEventListener("error",o)});return e.then(n=>{n instanceof IDBCursor&&uf.set(n,t)}).catch(()=>{}),Xo.set(e,t),e}function Kg(t){if(oo.has(t))return;const e=new Promise((n,r)=>{const s=()=>{t.removeEventListener("complete",i),t.removeEventListener("error",o),t.removeEventListener("abort",o)},i=()=>{n(),s()},o=()=>{r(t.error||new DOMException("AbortError","AbortError")),s()};t.addEventListener("complete",i),t.addEventListener("error",o),t.addEventListener("abort",o)});oo.set(t,e)}let ao={get(t,e,n){if(t instanceof IDBTransaction){if(e==="done")return oo.get(t);if(e==="objectStoreNames")return t.objectStoreNames||ff.get(t);if(e==="store")return n.objectStoreNames[1]?void 0:n.objectStore(n.objectStoreNames[0])}return en(t[e])},set(t,e,n){return t[e]=n,!0},has(t,e){return t instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in t}};function Gg(t){ao=t(ao)}function Jg(t){return t===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...n){const r=t.call(Vi(this),e,...n);return ff.set(r,e.sort?e.sort():[e]),en(r)}:qg().includes(t)?function(...e){return t.apply(Vi(this),e),en(uf.get(this))}:function(...e){return en(t.apply(Vi(this),e))}}function Yg(t){return typeof t=="function"?Jg(t):(t instanceof IDBTransaction&&Kg(t),Hg(t,Wg())?new Proxy(t,ao):t)}function en(t){if(t instanceof IDBRequest)return zg(t);if(Di.has(t))return Di.get(t);const e=Yg(t);return e!==t&&(Di.set(t,e),Xo.set(e,t)),e}const Vi=t=>Xo.get(t);function Qg(t,e,{blocked:n,upgrade:r,blocking:s,terminated:i}={}){const o=indexedDB.open(t,e),a=en(o);return r&&o.addEventListener("upgradeneeded",c=>{r(en(o.result),c.oldVersion,c.newVersion,en(o.transaction),c)}),n&&o.addEventListener("blocked",c=>n(c.oldVersion,c.newVersion,c)),a.then(c=>{i&&c.addEventListener("close",()=>i()),s&&c.addEventListener("versionchange",l=>s(l.oldVersion,l.newVersion,l))}).catch(()=>{}),a}const Xg=["get","getKey","getAll","getAllKeys","count"],Zg=["put","add","delete","clear"],xi=new Map;function Pc(t,e){if(!(t instanceof IDBDatabase&&!(e in t)&&typeof e=="string"))return;if(xi.get(e))return xi.get(e);const n=e.replace(/FromIndex$/,""),r=e!==n,s=Zg.includes(n);if(!(n in(r?IDBIndex:IDBObjectStore).prototype)||!(s||Xg.includes(n)))return;const i=async function(o,...a){const c=this.transaction(o,s?"readwrite":"readonly");let l=c.store;return r&&(l=l.index(a.shift())),(await Promise.all([l[n](...a),s&&c.done]))[0]};return xi.set(e,i),i}Gg(t=>({...t,get:(e,n,r)=>Pc(e,n)||t.get(e,n,r),has:(e,n)=>!!Pc(e,n)||t.has(e,n)}));/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class e_{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(n=>{if(t_(n)){const r=n.getImmediate();return`${r.library}/${r.version}`}else return null}).filter(n=>n).join(" ")}}function t_(t){return t.getComponent()?.type==="VERSION"}const co="@firebase/app",Rc="0.14.3";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Mt=new Qo("@firebase/app"),n_="@firebase/app-compat",r_="@firebase/analytics-compat",s_="@firebase/analytics",i_="@firebase/app-check-compat",o_="@firebase/app-check",a_="@firebase/auth",c_="@firebase/auth-compat",l_="@firebase/database",u_="@firebase/data-connect",f_="@firebase/database-compat",h_="@firebase/functions",d_="@firebase/functions-compat",p_="@firebase/installations",m_="@firebase/installations-compat",g_="@firebase/messaging",__="@firebase/messaging-compat",y_="@firebase/performance",v_="@firebase/performance-compat",E_="@firebase/remote-config",w_="@firebase/remote-config-compat",b_="@firebase/storage",I_="@firebase/storage-compat",T_="@firebase/firestore",S_="@firebase/ai",A_="@firebase/firestore-compat",P_="firebase",R_="12.3.0";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const lo="[DEFAULT]",C_={[co]:"fire-core",[n_]:"fire-core-compat",[s_]:"fire-analytics",[r_]:"fire-analytics-compat",[o_]:"fire-app-check",[i_]:"fire-app-check-compat",[a_]:"fire-auth",[c_]:"fire-auth-compat",[l_]:"fire-rtdb",[u_]:"fire-data-connect",[f_]:"fire-rtdb-compat",[h_]:"fire-fn",[d_]:"fire-fn-compat",[p_]:"fire-iid",[m_]:"fire-iid-compat",[g_]:"fire-fcm",[__]:"fire-fcm-compat",[y_]:"fire-perf",[v_]:"fire-perf-compat",[E_]:"fire-rc",[w_]:"fire-rc-compat",[b_]:"fire-gcs",[I_]:"fire-gcs-compat",[T_]:"fire-fst",[A_]:"fire-fst-compat",[S_]:"fire-vertex","fire-js":"fire-js",[P_]:"fire-js-all"};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ds=new Map,k_=new Map,uo=new Map;function Cc(t,e){try{t.container.addComponent(e)}catch(n){Mt.debug(`Component ${e.name} failed to register with FirebaseApp ${t.name}`,n)}}function Wn(t){const e=t.name;if(uo.has(e))return Mt.debug(`There were multiple attempts to register component ${e}.`),!1;uo.set(e,t);for(const n of Ds.values())Cc(n,t);for(const n of k_.values())Cc(n,t);return!0}function Zo(t,e){const n=t.container.getProvider("heartbeat").getImmediate({optional:!0});return n&&n.triggerHeartbeat(),t.container.getProvider(e)}function Ye(t){return t==null?!1:t.settings!==void 0}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const O_={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},tn=new Hr("app","Firebase",O_);/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class N_{constructor(e,n,r){this._isDeleted=!1,this._options={...e},this._config={...n},this._name=n.name,this._automaticDataCollectionEnabled=n.automaticDataCollectionEnabled,this._container=r,this.container.addComponent(new _n("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw tn.create("app-deleted",{appName:this._name})}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Gn=R_;function hf(t,e={}){let n=t;typeof e!="object"&&(e={name:e});const r={name:lo,automaticDataCollectionEnabled:!0,...e},s=r.name;if(typeof s!="string"||!s)throw tn.create("bad-app-name",{appName:String(s)});if(n||(n=of()),!n)throw tn.create("no-options");const i=Ds.get(s);if(i){if(gn(n,i.options)&&gn(r,i.config))return i;throw tn.create("duplicate-app",{appName:s})}const o=new Fg(s);for(const c of uo.values())o.addComponent(c);const a=new N_(n,r,o);return Ds.set(s,a),a}function df(t=lo){const e=Ds.get(t);if(!e&&t===lo&&of())return hf();if(!e)throw tn.create("no-app",{appName:t});return e}function nn(t,e,n){let r=C_[t]??t;n&&(r+=`-${n}`);const s=r.match(/\s|\//),i=e.match(/\s|\//);if(s||i){const o=[`Unable to register library "${r}" with version "${e}":`];s&&o.push(`library name "${r}" contains illegal characters (whitespace or "/")`),s&&i&&o.push("and"),i&&o.push(`version name "${e}" contains illegal characters (whitespace or "/")`),Mt.warn(o.join(" "));return}Wn(new _n(`${r}-version`,()=>({library:r,version:e}),"VERSION"))}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const D_="firebase-heartbeat-database",V_=1,Nr="firebase-heartbeat-store";let Mi=null;function pf(){return Mi||(Mi=Qg(D_,V_,{upgrade:(t,e)=>{switch(e){case 0:try{t.createObjectStore(Nr)}catch(n){console.warn(n)}}}}).catch(t=>{throw tn.create("idb-open",{originalErrorMessage:t.message})})),Mi}async function x_(t){try{const n=(await pf()).transaction(Nr),r=await n.objectStore(Nr).get(mf(t));return await n.done,r}catch(e){if(e instanceof $t)Mt.warn(e.message);else{const n=tn.create("idb-get",{originalErrorMessage:e?.message});Mt.warn(n.message)}}}async function kc(t,e){try{const r=(await pf()).transaction(Nr,"readwrite");await r.objectStore(Nr).put(e,mf(t)),await r.done}catch(n){if(n instanceof $t)Mt.warn(n.message);else{const r=tn.create("idb-set",{originalErrorMessage:n?.message});Mt.warn(r.message)}}}function mf(t){return`${t.name}!${t.options.appId}`}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const M_=1024,L_=30;class F_{constructor(e){this.container=e,this._heartbeatsCache=null;const n=this.container.getProvider("app").getImmediate();this._storage=new $_(n),this._heartbeatsCachePromise=this._storage.read().then(r=>(this._heartbeatsCache=r,r))}async triggerHeartbeat(){try{const n=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),r=Oc();if(this._heartbeatsCache?.heartbeats==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null)||this._heartbeatsCache.lastSentHeartbeatDate===r||this._heartbeatsCache.heartbeats.some(s=>s.date===r))return;if(this._heartbeatsCache.heartbeats.push({date:r,agent:n}),this._heartbeatsCache.heartbeats.length>L_){const s=j_(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(s,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(e){Mt.warn(e)}}async getHeartbeatsHeader(){try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null||this._heartbeatsCache.heartbeats.length===0)return"";const e=Oc(),{heartbeatsToSend:n,unsentEntries:r}=U_(this._heartbeatsCache.heartbeats),s=Ns(JSON.stringify({version:2,heartbeats:n}));return this._heartbeatsCache.lastSentHeartbeatDate=e,r.length>0?(this._heartbeatsCache.heartbeats=r,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),s}catch(e){return Mt.warn(e),""}}}function Oc(){return new Date().toISOString().substring(0,10)}function U_(t,e=M_){const n=[];let r=t.slice();for(const s of t){const i=n.find(o=>o.agent===s.agent);if(i){if(i.dates.push(s.date),Nc(n)>e){i.dates.pop();break}}else if(n.push({agent:s.agent,dates:[s.date]}),Nc(n)>e){n.pop();break}r=r.slice(1)}return{heartbeatsToSend:n,unsentEntries:r}}class $_{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return Ag()?Pg().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){const n=await x_(this.app);return n?.heartbeats?n:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){if(await this._canUseIndexedDBPromise){const r=await this.read();return kc(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??r.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){if(await this._canUseIndexedDBPromise){const r=await this.read();return kc(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??r.lastSentHeartbeatDate,heartbeats:[...r.heartbeats,...e.heartbeats]})}else return}}function Nc(t){return Ns(JSON.stringify({version:2,heartbeats:t})).length}function j_(t){if(t.length===0)return-1;let e=0,n=t[0].date;for(let r=1;r<t.length;r++)t[r].date<n&&(n=t[r].date,e=r);return e}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function B_(t){Wn(new _n("platform-logger",e=>new e_(e),"PRIVATE")),Wn(new _n("heartbeat",e=>new F_(e),"PRIVATE")),nn(co,Rc,t),nn(co,Rc,"esm2020"),nn("fire-js","")}B_("");function gf(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}const H_=gf,_f=new Hr("auth","Firebase",gf());/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Vs=new Qo("@firebase/auth");function W_(t,...e){Vs.logLevel<=ie.WARN&&Vs.warn(`Auth (${Gn}): ${t}`,...e)}function _s(t,...e){Vs.logLevel<=ie.ERROR&&Vs.error(`Auth (${Gn}): ${t}`,...e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ot(t,...e){throw ea(t,...e)}function vt(t,...e){return ea(t,...e)}function yf(t,e,n){const r={...H_(),[e]:n};return new Hr("auth","Firebase",r).create(e,{appName:t.name})}function Nt(t){return yf(t,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function ea(t,...e){if(typeof t!="string"){const n=e[0],r=[...e.slice(1)];return r[0]&&(r[0].appName=t.name),t._errorFactory.create(n,...r)}return _f.create(t,...e)}function z(t,e,...n){if(!t)throw ea(e,...n)}function kt(t){const e="INTERNAL ASSERTION FAILED: "+t;throw _s(e),new Error(e)}function Lt(t,e){t||kt(e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function fo(){return typeof self<"u"&&self.location?.href||""}function q_(){return Dc()==="http:"||Dc()==="https:"}function Dc(){return typeof self<"u"&&self.location?.protocol||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function z_(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(q_()||Ig()||"connection"in navigator)?navigator.onLine:!0}function K_(){if(typeof navigator>"u")return null;const t=navigator;return t.languages&&t.languages[0]||t.language||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class qr{constructor(e,n){this.shortDelay=e,this.longDelay=n,Lt(n>e,"Short delay should be less than long delay!"),this.isMobile=wg()||Tg()}get(){return z_()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ta(t,e){Lt(t.emulator,"Emulator should always be set here");const{url:n}=t.emulator;return e?`${n}${e.startsWith("/")?e.slice(1):e}`:n}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class vf{static initialize(e,n,r){this.fetchImpl=e,n&&(this.headersImpl=n),r&&(this.responseImpl=r)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;kt("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;kt("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;kt("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const G_={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const J_=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],Y_=new qr(3e4,6e4);function an(t,e){return t.tenantId&&!e.tenantId?{...e,tenantId:t.tenantId}:e}async function cn(t,e,n,r,s={}){return Ef(t,s,async()=>{let i={},o={};r&&(e==="GET"?o=r:i={body:JSON.stringify(r)});const a=Wr({key:t.config.apiKey,...o}).slice(1),c=await t._getAdditionalHeaders();c["Content-Type"]="application/json",t.languageCode&&(c["X-Firebase-Locale"]=t.languageCode);const l={method:e,headers:c,...i};return bg()||(l.referrerPolicy="no-referrer"),t.emulatorConfig&&Kn(t.emulatorConfig.host)&&(l.credentials="include"),vf.fetch()(await wf(t,t.config.apiHost,n,a),l)})}async function Ef(t,e,n){t._canInitEmulator=!1;const r={...G_,...e};try{const s=new X_(t),i=await Promise.race([n(),s.promise]);s.clearNetworkTimeout();const o=await i.json();if("needConfirmation"in o)throw is(t,"account-exists-with-different-credential",o);if(i.ok&&!("errorMessage"in o))return o;{const a=i.ok?o.errorMessage:o.error.message,[c,l]=a.split(" : ");if(c==="FEDERATED_USER_ID_ALREADY_LINKED")throw is(t,"credential-already-in-use",o);if(c==="EMAIL_EXISTS")throw is(t,"email-already-in-use",o);if(c==="USER_DISABLED")throw is(t,"user-disabled",o);const u=r[c]||c.toLowerCase().replace(/[_\s]+/g,"-");if(l)throw yf(t,u,l);ot(t,u)}}catch(s){if(s instanceof $t)throw s;ot(t,"network-request-failed",{message:String(s)})}}async function zr(t,e,n,r,s={}){const i=await cn(t,e,n,r,s);return"mfaPendingCredential"in i&&ot(t,"multi-factor-auth-required",{_serverResponse:i}),i}async function wf(t,e,n,r){const s=`${e}${n}?${r}`,i=t,o=i.config.emulator?ta(t.config,s):`${t.config.apiScheme}://${s}`;return J_.includes(n)&&(await i._persistenceManagerAvailable,i._getPersistenceType()==="COOKIE")?i._getPersistence()._getFinalTarget(o).toString():o}function Q_(t){switch(t){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}class X_{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((n,r)=>{this.timer=setTimeout(()=>r(vt(this.auth,"network-request-failed")),Y_.get())})}}function is(t,e,n){const r={appName:t.name};n.email&&(r.email=n.email),n.phoneNumber&&(r.phoneNumber=n.phoneNumber);const s=vt(t,e,r);return s.customData._tokenResponse=n,s}function Vc(t){return t!==void 0&&t.enterprise!==void 0}class Z_{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(const n of this.recaptchaEnforcementState)if(n.provider&&n.provider===e)return Q_(n.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}}async function ey(t,e){return cn(t,"GET","/v2/recaptchaConfig",an(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function ty(t,e){return cn(t,"POST","/v1/accounts:delete",e)}async function xs(t,e){return cn(t,"POST","/v1/accounts:lookup",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function vr(t){if(t)try{const e=new Date(Number(t));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function ny(t,e=!1){const n=Ie(t),r=await n.getIdToken(e),s=na(r);z(s&&s.exp&&s.auth_time&&s.iat,n.auth,"internal-error");const i=typeof s.firebase=="object"?s.firebase:void 0,o=i?.sign_in_provider;return{claims:s,token:r,authTime:vr(Li(s.auth_time)),issuedAtTime:vr(Li(s.iat)),expirationTime:vr(Li(s.exp)),signInProvider:o||null,signInSecondFactor:i?.sign_in_second_factor||null}}function Li(t){return Number(t)*1e3}function na(t){const[e,n,r]=t.split(".");if(e===void 0||n===void 0||r===void 0)return _s("JWT malformed, contained fewer than 3 sections"),null;try{const s=rf(n);return s?JSON.parse(s):(_s("Failed to decode base64 JWT payload"),null)}catch(s){return _s("Caught error parsing JWT payload as JSON",s?.toString()),null}}function xc(t){const e=na(t);return z(e,"internal-error"),z(typeof e.exp<"u","internal-error"),z(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Dr(t,e,n=!1){if(n)return e;try{return await e}catch(r){throw r instanceof $t&&ry(r)&&t.auth.currentUser===t&&await t.auth.signOut(),r}}function ry({code:t}){return t==="auth/user-disabled"||t==="auth/user-token-expired"}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class sy{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){if(e){const n=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),n}else{this.errorBackoff=3e4;const r=(this.user.stsTokenManager.expirationTime??0)-Date.now()-3e5;return Math.max(0,r)}}schedule(e=!1){if(!this.isRunning)return;const n=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},n)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){e?.code==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ho{constructor(e,n){this.createdAt=e,this.lastLoginAt=n,this._initializeTime()}_initializeTime(){this.lastSignInTime=vr(this.lastLoginAt),this.creationTime=vr(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Ms(t){const e=t.auth,n=await t.getIdToken(),r=await Dr(t,xs(e,{idToken:n}));z(r?.users.length,e,"internal-error");const s=r.users[0];t._notifyReloadListener(s);const i=s.providerUserInfo?.length?bf(s.providerUserInfo):[],o=oy(t.providerData,i),a=t.isAnonymous,c=!(t.email&&s.passwordHash)&&!o?.length,l=a?c:!1,u={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:o,metadata:new ho(s.createdAt,s.lastLoginAt),isAnonymous:l};Object.assign(t,u)}async function iy(t){const e=Ie(t);await Ms(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function oy(t,e){return[...t.filter(r=>!e.some(s=>s.providerId===r.providerId)),...e]}function bf(t){return t.map(({providerId:e,...n})=>({providerId:e,uid:n.rawId||"",displayName:n.displayName||null,email:n.email||null,phoneNumber:n.phoneNumber||null,photoURL:n.photoUrl||null}))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function ay(t,e){const n=await Ef(t,{},async()=>{const r=Wr({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:s,apiKey:i}=t.config,o=await wf(t,s,"/v1/token",`key=${i}`),a=await t._getAdditionalHeaders();a["Content-Type"]="application/x-www-form-urlencoded";const c={method:"POST",headers:a,body:r};return t.emulatorConfig&&Kn(t.emulatorConfig.host)&&(c.credentials="include"),vf.fetch()(o,c)});return{accessToken:n.access_token,expiresIn:n.expires_in,refreshToken:n.refresh_token}}async function cy(t,e){return cn(t,"POST","/v2/accounts:revokeToken",an(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Fn{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){z(e.idToken,"internal-error"),z(typeof e.idToken<"u","internal-error"),z(typeof e.refreshToken<"u","internal-error");const n="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):xc(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,n)}updateFromIdToken(e){z(e.length!==0,"internal-error");const n=xc(e);this.updateTokensAndExpiration(e,null,n)}async getToken(e,n=!1){return!n&&this.accessToken&&!this.isExpired?this.accessToken:(z(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,n){const{accessToken:r,refreshToken:s,expiresIn:i}=await ay(e,n);this.updateTokensAndExpiration(r,s,Number(i))}updateTokensAndExpiration(e,n,r){this.refreshToken=n||null,this.accessToken=e||null,this.expirationTime=Date.now()+r*1e3}static fromJSON(e,n){const{refreshToken:r,accessToken:s,expirationTime:i}=n,o=new Fn;return r&&(z(typeof r=="string","internal-error",{appName:e}),o.refreshToken=r),s&&(z(typeof s=="string","internal-error",{appName:e}),o.accessToken=s),i&&(z(typeof i=="number","internal-error",{appName:e}),o.expirationTime=i),o}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new Fn,this.toJSON())}_performRefresh(){return kt("not implemented")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ht(t,e){z(typeof t=="string"||typeof t>"u","internal-error",{appName:e})}class nt{constructor({uid:e,auth:n,stsTokenManager:r,...s}){this.providerId="firebase",this.proactiveRefresh=new sy(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=e,this.auth=n,this.stsTokenManager=r,this.accessToken=r.accessToken,this.displayName=s.displayName||null,this.email=s.email||null,this.emailVerified=s.emailVerified||!1,this.phoneNumber=s.phoneNumber||null,this.photoURL=s.photoURL||null,this.isAnonymous=s.isAnonymous||!1,this.tenantId=s.tenantId||null,this.providerData=s.providerData?[...s.providerData]:[],this.metadata=new ho(s.createdAt||void 0,s.lastLoginAt||void 0)}async getIdToken(e){const n=await Dr(this,this.stsTokenManager.getToken(this.auth,e));return z(n,this.auth,"internal-error"),this.accessToken!==n&&(this.accessToken=n,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),n}getIdTokenResult(e){return ny(this,e)}reload(){return iy(this)}_assign(e){this!==e&&(z(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(n=>({...n})),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){const n=new nt({...this,auth:e,stsTokenManager:this.stsTokenManager._clone()});return n.metadata._copy(this.metadata),n}_onReload(e){z(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,n=!1){let r=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),r=!0),n&&await Ms(this),await this.auth._persistUserIfCurrent(this),r&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(Ye(this.auth.app))return Promise.reject(Nt(this.auth));const e=await this.getIdToken();return await Dr(this,ty(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return{uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>({...e})),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId,...this.metadata.toJSON(),apiKey:this.auth.config.apiKey,appName:this.auth.name}}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,n){const r=n.displayName??void 0,s=n.email??void 0,i=n.phoneNumber??void 0,o=n.photoURL??void 0,a=n.tenantId??void 0,c=n._redirectEventId??void 0,l=n.createdAt??void 0,u=n.lastLoginAt??void 0,{uid:f,emailVerified:d,isAnonymous:w,providerData:P,stsTokenManager:k}=n;z(f&&k,e,"internal-error");const L=Fn.fromJSON(this.name,k);z(typeof f=="string",e,"internal-error"),Ht(r,e.name),Ht(s,e.name),z(typeof d=="boolean",e,"internal-error"),z(typeof w=="boolean",e,"internal-error"),Ht(i,e.name),Ht(o,e.name),Ht(a,e.name),Ht(c,e.name),Ht(l,e.name),Ht(u,e.name);const F=new nt({uid:f,auth:e,email:s,emailVerified:d,displayName:r,isAnonymous:w,photoURL:o,phoneNumber:i,tenantId:a,stsTokenManager:L,createdAt:l,lastLoginAt:u});return P&&Array.isArray(P)&&(F.providerData=P.map(V=>({...V}))),c&&(F._redirectEventId=c),F}static async _fromIdTokenResponse(e,n,r=!1){const s=new Fn;s.updateFromServerResponse(n);const i=new nt({uid:n.localId,auth:e,stsTokenManager:s,isAnonymous:r});return await Ms(i),i}static async _fromGetAccountInfoResponse(e,n,r){const s=n.users[0];z(s.localId!==void 0,"internal-error");const i=s.providerUserInfo!==void 0?bf(s.providerUserInfo):[],o=!(s.email&&s.passwordHash)&&!i?.length,a=new Fn;a.updateFromIdToken(r);const c=new nt({uid:s.localId,auth:e,stsTokenManager:a,isAnonymous:o}),l={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:i,metadata:new ho(s.createdAt,s.lastLoginAt),isAnonymous:!(s.email&&s.passwordHash)&&!i?.length};return Object.assign(c,l),c}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Mc=new Map;function Ot(t){Lt(t instanceof Function,"Expected a class definition");let e=Mc.get(t);return e?(Lt(e instanceof t,"Instance stored in cache mismatched with class"),e):(e=new t,Mc.set(t,e),e)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class If{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,n){this.storage[e]=n}async _get(e){const n=this.storage[e];return n===void 0?null:n}async _remove(e){delete this.storage[e]}_addListener(e,n){}_removeListener(e,n){}}If.type="NONE";const Lc=If;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ys(t,e,n){return`firebase:${t}:${e}:${n}`}class Un{constructor(e,n,r){this.persistence=e,this.auth=n,this.userKey=r;const{config:s,name:i}=this.auth;this.fullUserKey=ys(this.userKey,s.apiKey,i),this.fullPersistenceKey=ys("persistence",s.apiKey,i),this.boundEventHandler=n._onStorageEvent.bind(n),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){const e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){const n=await xs(this.auth,{idToken:e}).catch(()=>{});return n?nt._fromGetAccountInfoResponse(this.auth,n,e):null}return nt._fromJSON(this.auth,e)}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;const n=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,n)return this.setCurrentUser(n)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,n,r="authUser"){if(!n.length)return new Un(Ot(Lc),e,r);const s=(await Promise.all(n.map(async l=>{if(await l._isAvailable())return l}))).filter(l=>l);let i=s[0]||Ot(Lc);const o=ys(r,e.config.apiKey,e.name);let a=null;for(const l of n)try{const u=await l._get(o);if(u){let f;if(typeof u=="string"){const d=await xs(e,{idToken:u}).catch(()=>{});if(!d)break;f=await nt._fromGetAccountInfoResponse(e,d,u)}else f=nt._fromJSON(e,u);l!==i&&(a=f),i=l;break}}catch{}const c=s.filter(l=>l._shouldAllowMigration);return!i._shouldAllowMigration||!c.length?new Un(i,e,r):(i=c[0],a&&await i._set(o,a.toJSON()),await Promise.all(n.map(async l=>{if(l!==i)try{await l._remove(o)}catch{}})),new Un(i,e,r))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Fc(t){const e=t.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(Pf(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(Tf(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(Cf(e))return"Blackberry";if(kf(e))return"Webos";if(Sf(e))return"Safari";if((e.includes("chrome/")||Af(e))&&!e.includes("edge/"))return"Chrome";if(Rf(e))return"Android";{const n=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,r=t.match(n);if(r?.length===2)return r[1]}return"Other"}function Tf(t=xe()){return/firefox\//i.test(t)}function Sf(t=xe()){const e=t.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function Af(t=xe()){return/crios\//i.test(t)}function Pf(t=xe()){return/iemobile/i.test(t)}function Rf(t=xe()){return/android/i.test(t)}function Cf(t=xe()){return/blackberry/i.test(t)}function kf(t=xe()){return/webos/i.test(t)}function ra(t=xe()){return/iphone|ipad|ipod/i.test(t)||/macintosh/i.test(t)&&/mobile/i.test(t)}function ly(t=xe()){return ra(t)&&!!window.navigator?.standalone}function uy(){return Sg()&&document.documentMode===10}function Of(t=xe()){return ra(t)||Rf(t)||kf(t)||Cf(t)||/windows phone/i.test(t)||Pf(t)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Nf(t,e=[]){let n;switch(t){case"Browser":n=Fc(xe());break;case"Worker":n=`${Fc(xe())}-${t}`;break;default:n=t}const r=e.length?e.join(","):"FirebaseCore-web";return`${n}/JsCore/${Gn}/${r}`}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class fy{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,n){const r=i=>new Promise((o,a)=>{try{const c=e(i);o(c)}catch(c){a(c)}});r.onAbort=n,this.queue.push(r);const s=this.queue.length-1;return()=>{this.queue[s]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;const n=[];try{for(const r of this.queue)await r(e),r.onAbort&&n.push(r.onAbort)}catch(r){n.reverse();for(const s of n)try{s()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:r?.message})}}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function hy(t,e={}){return cn(t,"GET","/v2/passwordPolicy",an(t,e))}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const dy=6;class py{constructor(e){const n=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=n.minPasswordLength??dy,n.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=n.maxPasswordLength),n.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=n.containsLowercaseCharacter),n.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=n.containsUppercaseCharacter),n.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=n.containsNumericCharacter),n.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=n.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=e.allowedNonAlphanumericCharacters?.join("")??"",this.forceUpgradeOnSignin=e.forceUpgradeOnSignin??!1,this.schemaVersion=e.schemaVersion}validatePassword(e){const n={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,n),this.validatePasswordCharacterOptions(e,n),n.isValid&&(n.isValid=n.meetsMinPasswordLength??!0),n.isValid&&(n.isValid=n.meetsMaxPasswordLength??!0),n.isValid&&(n.isValid=n.containsLowercaseLetter??!0),n.isValid&&(n.isValid=n.containsUppercaseLetter??!0),n.isValid&&(n.isValid=n.containsNumericCharacter??!0),n.isValid&&(n.isValid=n.containsNonAlphanumericCharacter??!0),n}validatePasswordLengthOptions(e,n){const r=this.customStrengthOptions.minPasswordLength,s=this.customStrengthOptions.maxPasswordLength;r&&(n.meetsMinPasswordLength=e.length>=r),s&&(n.meetsMaxPasswordLength=e.length<=s)}validatePasswordCharacterOptions(e,n){this.updatePasswordCharacterOptionsStatuses(n,!1,!1,!1,!1);let r;for(let s=0;s<e.length;s++)r=e.charAt(s),this.updatePasswordCharacterOptionsStatuses(n,r>="a"&&r<="z",r>="A"&&r<="Z",r>="0"&&r<="9",this.allowedNonAlphanumericCharacters.includes(r))}updatePasswordCharacterOptionsStatuses(e,n,r,s,i){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=n)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=r)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=s)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=i))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class my{constructor(e,n,r,s){this.app=e,this.heartbeatServiceProvider=n,this.appCheckServiceProvider=r,this.config=s,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new Uc(this),this.idTokenSubscription=new Uc(this),this.beforeStateQueue=new fy(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=_f,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=s.sdkClientVersion,this._persistenceManagerAvailable=new Promise(i=>this._resolvePersistenceManagerAvailable=i)}_initializeWithPersistence(e,n){return n&&(this._popupRedirectResolver=Ot(n)),this._initializationPromise=this.queue(async()=>{if(!this._deleted&&(this.persistenceManager=await Un.create(this,e),this._resolvePersistenceManagerAvailable?.(),!this._deleted)){if(this._popupRedirectResolver?._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(n),this.lastNotifiedUid=this.currentUser?.uid||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;const e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{const n=await xs(this,{idToken:e}),r=await nt._fromGetAccountInfoResponse(this,n,e);await this.directlySetCurrentUser(r)}catch(n){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",n),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){if(Ye(this.app)){const i=this.app.settings.authIdToken;return i?new Promise(o=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(i).then(o,o))}):this.directlySetCurrentUser(null)}const n=await this.assertedPersistence.getCurrentUser();let r=n,s=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();const i=this.redirectUser?._redirectEventId,o=r?._redirectEventId,a=await this.tryRedirectSignIn(e);(!i||i===o)&&a?.user&&(r=a.user,s=!0)}if(!r)return this.directlySetCurrentUser(null);if(!r._redirectEventId){if(s)try{await this.beforeStateQueue.runMiddleware(r)}catch(i){r=n,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(i))}return r?this.reloadAndSetCurrentUserOrClear(r):this.directlySetCurrentUser(null)}return z(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===r._redirectEventId?this.directlySetCurrentUser(r):this.reloadAndSetCurrentUserOrClear(r)}async tryRedirectSignIn(e){let n=null;try{n=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return n}async reloadAndSetCurrentUserOrClear(e){try{await Ms(e)}catch(n){if(n?.code!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=K_()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(Ye(this.app))return Promise.reject(Nt(this));const n=e?Ie(e):null;return n&&z(n.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(n&&n._clone(this))}async _updateCurrentUser(e,n=!1){if(!this._deleted)return e&&z(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),n||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return Ye(this.app)?Promise.reject(Nt(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return Ye(this.app)?Promise.reject(Nt(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(Ot(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();const n=this._getPasswordPolicyInternal();return n.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):n.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){const e=await hy(this),n=new py(e);this.tenantId===null?this._projectPasswordPolicy=n:this._tenantPasswordPolicies[this.tenantId]=n}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new Hr("auth","Firebase",e())}onAuthStateChanged(e,n,r){return this.registerStateListener(this.authStateSubscription,e,n,r)}beforeAuthStateChanged(e,n){return this.beforeStateQueue.pushCallback(e,n)}onIdTokenChanged(e,n,r){return this.registerStateListener(this.idTokenSubscription,e,n,r)}authStateReady(){return new Promise((e,n)=>{if(this.currentUser)e();else{const r=this.onAuthStateChanged(()=>{r(),e()},n)}})}async revokeAccessToken(e){if(this.currentUser){const n=await this.currentUser.getIdToken(),r={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:n};this.tenantId!=null&&(r.tenantId=this.tenantId),await cy(this,r)}}toJSON(){return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:this._currentUser?.toJSON()}}async _setRedirectUser(e,n){const r=await this.getOrInitRedirectPersistenceManager(n);return e===null?r.removeCurrentUser():r.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){const n=e&&Ot(e)||this._popupRedirectResolver;z(n,this,"argument-error"),this.redirectPersistenceManager=await Un.create(this,[Ot(n._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){return this._isInitialized&&await this.queue(async()=>{}),this._currentUser?._redirectEventId===e?this._currentUser:this.redirectUser?._redirectEventId===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);const e=this.currentUser?.uid??null;this.lastNotifiedUid!==e&&(this.lastNotifiedUid=e,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,n,r,s){if(this._deleted)return()=>{};const i=typeof n=="function"?n:n.next.bind(n);let o=!1;const a=this._isInitialized?Promise.resolve():this._initializationPromise;if(z(a,this,"internal-error"),a.then(()=>{o||i(this.currentUser)}),typeof n=="function"){const c=e.addObserver(n,r,s);return()=>{o=!0,c()}}else{const c=e.addObserver(n);return()=>{o=!0,c()}}}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return z(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=Nf(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){const e={"X-Client-Version":this.clientVersion};this.app.options.appId&&(e["X-Firebase-gmpid"]=this.app.options.appId);const n=await this.heartbeatServiceProvider.getImmediate({optional:!0})?.getHeartbeatsHeader();n&&(e["X-Firebase-Client"]=n);const r=await this._getAppCheckToken();return r&&(e["X-Firebase-AppCheck"]=r),e}async _getAppCheckToken(){if(Ye(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;const e=await this.appCheckServiceProvider.getImmediate({optional:!0})?.getToken();return e?.error&&W_(`Error while retrieving App Check token: ${e.error}`),e?.token}}function Tn(t){return Ie(t)}class Uc{constructor(e){this.auth=e,this.observer=null,this.addObserver=Ng(n=>this.observer=n)}get next(){return z(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let ai={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function gy(t){ai=t}function Df(t){return ai.loadJS(t)}function _y(){return ai.recaptchaEnterpriseScript}function yy(){return ai.gapiScript}function vy(t){return`__${t}${Math.floor(Math.random()*1e6)}`}class Ey{constructor(){this.enterprise=new wy}ready(e){e()}execute(e,n){return Promise.resolve("token")}render(e,n){return""}}class wy{ready(e){e()}execute(e,n){return Promise.resolve("token")}render(e,n){return""}}const by="recaptcha-enterprise",Vf="NO_RECAPTCHA";class Iy{constructor(e){this.type=by,this.auth=Tn(e)}async verify(e="verify",n=!1){async function r(i){if(!n){if(i.tenantId==null&&i._agentRecaptchaConfig!=null)return i._agentRecaptchaConfig.siteKey;if(i.tenantId!=null&&i._tenantRecaptchaConfigs[i.tenantId]!==void 0)return i._tenantRecaptchaConfigs[i.tenantId].siteKey}return new Promise(async(o,a)=>{ey(i,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(c=>{if(c.recaptchaKey===void 0)a(new Error("recaptcha Enterprise site key undefined"));else{const l=new Z_(c);return i.tenantId==null?i._agentRecaptchaConfig=l:i._tenantRecaptchaConfigs[i.tenantId]=l,o(l.siteKey)}}).catch(c=>{a(c)})})}function s(i,o,a){const c=window.grecaptcha;Vc(c)?c.enterprise.ready(()=>{c.enterprise.execute(i,{action:e}).then(l=>{o(l)}).catch(()=>{o(Vf)})}):a(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new Ey().execute("siteKey",{action:"verify"}):new Promise((i,o)=>{r(this.auth).then(a=>{if(!n&&Vc(window.grecaptcha))s(a,i,o);else{if(typeof window>"u"){o(new Error("RecaptchaVerifier is only supported in browser"));return}let c=_y();c.length!==0&&(c+=a),Df(c).then(()=>{s(a,i,o)}).catch(l=>{o(l)})}}).catch(a=>{o(a)})})}}async function $c(t,e,n,r=!1,s=!1){const i=new Iy(t);let o;if(s)o=Vf;else try{o=await i.verify(n)}catch{o=await i.verify(n,!0)}const a={...e};if(n==="mfaSmsEnrollment"||n==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in a){const c=a.phoneEnrollmentInfo.phoneNumber,l=a.phoneEnrollmentInfo.recaptchaToken;Object.assign(a,{phoneEnrollmentInfo:{phoneNumber:c,recaptchaToken:l,captchaResponse:o,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in a){const c=a.phoneSignInInfo.recaptchaToken;Object.assign(a,{phoneSignInInfo:{recaptchaToken:c,captchaResponse:o,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return a}return r?Object.assign(a,{captchaResp:o}):Object.assign(a,{captchaResponse:o}),Object.assign(a,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(a,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),a}async function po(t,e,n,r,s){if(t._getRecaptchaConfig()?.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){const i=await $c(t,e,n,n==="getOobCode");return r(t,i)}else return r(t,e).catch(async i=>{if(i.code==="auth/missing-recaptcha-token"){console.log(`${n} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);const o=await $c(t,e,n,n==="getOobCode");return r(t,o)}else return Promise.reject(i)})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ty(t,e){const n=Zo(t,"auth");if(n.isInitialized()){const s=n.getImmediate(),i=n.getOptions();if(gn(i,e??{}))return s;ot(s,"already-initialized")}return n.initialize({options:e})}function Sy(t,e){const n=e?.persistence||[],r=(Array.isArray(n)?n:[n]).map(Ot);e?.errorMap&&t._updateErrorMap(e.errorMap),t._initializeWithPersistence(r,e?.popupRedirectResolver)}function Ay(t,e,n){const r=Tn(t);z(/^https?:\/\//.test(e),r,"invalid-emulator-scheme");const s=!1,i=xf(e),{host:o,port:a}=Py(e),c=a===null?"":`:${a}`,l={url:`${i}//${o}${c}/`},u=Object.freeze({host:o,port:a,protocol:i.replace(":",""),options:Object.freeze({disableWarnings:s})});if(!r._canInitEmulator){z(r.config.emulator&&r.emulatorConfig,r,"emulator-config-failed"),z(gn(l,r.config.emulator)&&gn(u,r.emulatorConfig),r,"emulator-config-failed");return}r.config.emulator=l,r.emulatorConfig=u,r.settings.appVerificationDisabledForTesting=!0,Kn(o)?(cf(`${i}//${o}${c}`),lf("Auth",!0)):Ry()}function xf(t){const e=t.indexOf(":");return e<0?"":t.substr(0,e+1)}function Py(t){const e=xf(t),n=/(\/\/)?([^?#/]+)/.exec(t.substr(e.length));if(!n)return{host:"",port:null};const r=n[2].split("@").pop()||"",s=/^(\[[^\]]+\])(:|$)/.exec(r);if(s){const i=s[1];return{host:i,port:jc(r.substr(i.length+1))}}else{const[i,o]=r.split(":");return{host:i,port:jc(o)}}}function jc(t){if(!t)return null;const e=Number(t);return isNaN(e)?null:e}function Ry(){function t(){const e=document.createElement("p"),n=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",n.position="fixed",n.width="100%",n.backgroundColor="#ffffff",n.border=".1em solid #000000",n.color="#b50000",n.bottom="0px",n.left="0px",n.margin="0px",n.zIndex="10000",n.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",t):t())}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class sa{constructor(e,n){this.providerId=e,this.signInMethod=n}toJSON(){return kt("not implemented")}_getIdTokenResponse(e){return kt("not implemented")}_linkToIdToken(e,n){return kt("not implemented")}_getReauthenticationResolver(e){return kt("not implemented")}}async function Cy(t,e){return cn(t,"POST","/v1/accounts:signUp",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function ky(t,e){return zr(t,"POST","/v1/accounts:signInWithPassword",an(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Oy(t,e){return zr(t,"POST","/v1/accounts:signInWithEmailLink",an(t,e))}async function Ny(t,e){return zr(t,"POST","/v1/accounts:signInWithEmailLink",an(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Vr extends sa{constructor(e,n,r,s=null){super("password",r),this._email=e,this._password=n,this._tenantId=s}static _fromEmailAndPassword(e,n){return new Vr(e,n,"password")}static _fromEmailAndCode(e,n,r=null){return new Vr(e,n,"emailLink",r)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){const n=typeof e=="string"?JSON.parse(e):e;if(n?.email&&n?.password){if(n.signInMethod==="password")return this._fromEmailAndPassword(n.email,n.password);if(n.signInMethod==="emailLink")return this._fromEmailAndCode(n.email,n.password,n.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":const n={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return po(e,n,"signInWithPassword",ky);case"emailLink":return Oy(e,{email:this._email,oobCode:this._password});default:ot(e,"internal-error")}}async _linkToIdToken(e,n){switch(this.signInMethod){case"password":const r={idToken:n,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return po(e,r,"signUpPassword",Cy);case"emailLink":return Ny(e,{idToken:n,email:this._email,oobCode:this._password});default:ot(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function $n(t,e){return zr(t,"POST","/v1/accounts:signInWithIdp",an(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Dy="http://localhost";class yn extends sa{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){const n=new yn(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(n.idToken=e.idToken),e.accessToken&&(n.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(n.nonce=e.nonce),e.pendingToken&&(n.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(n.accessToken=e.oauthToken,n.secret=e.oauthTokenSecret):ot("argument-error"),n}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){const n=typeof e=="string"?JSON.parse(e):e,{providerId:r,signInMethod:s,...i}=n;if(!r||!s)return null;const o=new yn(r,s);return o.idToken=i.idToken||void 0,o.accessToken=i.accessToken||void 0,o.secret=i.secret,o.nonce=i.nonce,o.pendingToken=i.pendingToken||null,o}_getIdTokenResponse(e){const n=this.buildRequest();return $n(e,n)}_linkToIdToken(e,n){const r=this.buildRequest();return r.idToken=n,$n(e,r)}_getReauthenticationResolver(e){const n=this.buildRequest();return n.autoCreate=!1,$n(e,n)}buildRequest(){const e={requestUri:Dy,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{const n={};this.idToken&&(n.id_token=this.idToken),this.accessToken&&(n.access_token=this.accessToken),this.secret&&(n.oauth_token_secret=this.secret),n.providerId=this.providerId,this.nonce&&!this.pendingToken&&(n.nonce=this.nonce),e.postBody=Wr(n)}return e}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Vy(t){switch(t){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function xy(t){const e=ir(or(t)).link,n=e?ir(or(e)).deep_link_id:null,r=ir(or(t)).deep_link_id;return(r?ir(or(r)).link:null)||r||n||e||t}class ia{constructor(e){const n=ir(or(e)),r=n.apiKey??null,s=n.oobCode??null,i=Vy(n.mode??null);z(r&&s&&i,"argument-error"),this.apiKey=r,this.operation=i,this.code=s,this.continueUrl=n.continueUrl??null,this.languageCode=n.lang??null,this.tenantId=n.tenantId??null}static parseLink(e){const n=xy(e);try{return new ia(n)}catch{return null}}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Jn{constructor(){this.providerId=Jn.PROVIDER_ID}static credential(e,n){return Vr._fromEmailAndPassword(e,n)}static credentialWithLink(e,n){const r=ia.parseLink(n);return z(r,"argument-error"),Vr._fromEmailAndCode(e,r.code,r.tenantId)}}Jn.PROVIDER_ID="password";Jn.EMAIL_PASSWORD_SIGN_IN_METHOD="password";Jn.EMAIL_LINK_SIGN_IN_METHOD="emailLink";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Mf{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Kr extends Mf{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Gt extends Kr{constructor(){super("facebook.com")}static credential(e){return yn._fromParams({providerId:Gt.PROVIDER_ID,signInMethod:Gt.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Gt.credentialFromTaggedObject(e)}static credentialFromError(e){return Gt.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return Gt.credential(e.oauthAccessToken)}catch{return null}}}Gt.FACEBOOK_SIGN_IN_METHOD="facebook.com";Gt.PROVIDER_ID="facebook.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Jt extends Kr{constructor(){super("google.com"),this.addScope("profile")}static credential(e,n){return yn._fromParams({providerId:Jt.PROVIDER_ID,signInMethod:Jt.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:n})}static credentialFromResult(e){return Jt.credentialFromTaggedObject(e)}static credentialFromError(e){return Jt.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthIdToken:n,oauthAccessToken:r}=e;if(!n&&!r)return null;try{return Jt.credential(n,r)}catch{return null}}}Jt.GOOGLE_SIGN_IN_METHOD="google.com";Jt.PROVIDER_ID="google.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Yt extends Kr{constructor(){super("github.com")}static credential(e){return yn._fromParams({providerId:Yt.PROVIDER_ID,signInMethod:Yt.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Yt.credentialFromTaggedObject(e)}static credentialFromError(e){return Yt.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return Yt.credential(e.oauthAccessToken)}catch{return null}}}Yt.GITHUB_SIGN_IN_METHOD="github.com";Yt.PROVIDER_ID="github.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Qt extends Kr{constructor(){super("twitter.com")}static credential(e,n){return yn._fromParams({providerId:Qt.PROVIDER_ID,signInMethod:Qt.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:n})}static credentialFromResult(e){return Qt.credentialFromTaggedObject(e)}static credentialFromError(e){return Qt.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthAccessToken:n,oauthTokenSecret:r}=e;if(!n||!r)return null;try{return Qt.credential(n,r)}catch{return null}}}Qt.TWITTER_SIGN_IN_METHOD="twitter.com";Qt.PROVIDER_ID="twitter.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function My(t,e){return zr(t,"POST","/v1/accounts:signUp",an(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class vn{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,n,r,s=!1){const i=await nt._fromIdTokenResponse(e,r,s),o=Bc(r);return new vn({user:i,providerId:o,_tokenResponse:r,operationType:n})}static async _forOperation(e,n,r){await e._updateTokensIfNecessary(r,!0);const s=Bc(r);return new vn({user:e,providerId:s,_tokenResponse:r,operationType:n})}}function Bc(t){return t.providerId?t.providerId:"phoneNumber"in t?"phone":null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ls extends $t{constructor(e,n,r,s){super(n.code,n.message),this.operationType=r,this.user=s,Object.setPrototypeOf(this,Ls.prototype),this.customData={appName:e.name,tenantId:e.tenantId??void 0,_serverResponse:n.customData._serverResponse,operationType:r}}static _fromErrorAndOperation(e,n,r,s){return new Ls(e,n,r,s)}}function Lf(t,e,n,r){return(e==="reauthenticate"?n._getReauthenticationResolver(t):n._getIdTokenResponse(t)).catch(i=>{throw i.code==="auth/multi-factor-auth-required"?Ls._fromErrorAndOperation(t,i,e,r):i})}async function Ly(t,e,n=!1){const r=await Dr(t,e._linkToIdToken(t.auth,await t.getIdToken()),n);return vn._forOperation(t,"link",r)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Fy(t,e,n=!1){const{auth:r}=t;if(Ye(r.app))return Promise.reject(Nt(r));const s="reauthenticate";try{const i=await Dr(t,Lf(r,s,e,t),n);z(i.idToken,r,"internal-error");const o=na(i.idToken);z(o,r,"internal-error");const{sub:a}=o;return z(t.uid===a,r,"user-mismatch"),vn._forOperation(t,s,i)}catch(i){throw i?.code==="auth/user-not-found"&&ot(r,"user-mismatch"),i}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Ff(t,e,n=!1){if(Ye(t.app))return Promise.reject(Nt(t));const r="signIn",s=await Lf(t,r,e),i=await vn._fromIdTokenResponse(t,r,s);return n||await t._updateCurrentUser(i.user),i}async function Uy(t,e){return Ff(Tn(t),e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Uf(t){const e=Tn(t);e._getPasswordPolicyInternal()&&await e._updatePasswordPolicy()}async function $y(t,e,n){if(Ye(t.app))return Promise.reject(Nt(t));const r=Tn(t),o=await po(r,{returnSecureToken:!0,email:e,password:n,clientType:"CLIENT_TYPE_WEB"},"signUpPassword",My).catch(c=>{throw c.code==="auth/password-does-not-meet-requirements"&&Uf(t),c}),a=await vn._fromIdTokenResponse(r,"signIn",o);return await r._updateCurrentUser(a.user),a}function jy(t,e,n){return Ye(t.app)?Promise.reject(Nt(t)):Uy(Ie(t),Jn.credential(e,n)).catch(async r=>{throw r.code==="auth/password-does-not-meet-requirements"&&Uf(t),r})}function By(t,e,n,r){return Ie(t).onIdTokenChanged(e,n,r)}function Hy(t,e,n){return Ie(t).beforeAuthStateChanged(e,n)}function Wy(t,e,n,r){return Ie(t).onAuthStateChanged(e,n,r)}function qy(t){return Ie(t).signOut()}const Fs="__sak";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class $f{constructor(e,n){this.storageRetriever=e,this.type=n}_isAvailable(){try{return this.storage?(this.storage.setItem(Fs,"1"),this.storage.removeItem(Fs),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,n){return this.storage.setItem(e,JSON.stringify(n)),Promise.resolve()}_get(e){const n=this.storage.getItem(e);return Promise.resolve(n?JSON.parse(n):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const zy=1e3,Ky=10;class jf extends $f{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,n)=>this.onStorageEvent(e,n),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=Of(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(const n of Object.keys(this.listeners)){const r=this.storage.getItem(n),s=this.localCache[n];r!==s&&e(n,s,r)}}onStorageEvent(e,n=!1){if(!e.key){this.forAllChangedKeys((o,a,c)=>{this.notifyListeners(o,c)});return}const r=e.key;n?this.detachListener():this.stopPolling();const s=()=>{const o=this.storage.getItem(r);!n&&this.localCache[r]===o||this.notifyListeners(r,o)},i=this.storage.getItem(r);uy()&&i!==e.newValue&&e.newValue!==e.oldValue?setTimeout(s,Ky):s()}notifyListeners(e,n){this.localCache[e]=n;const r=this.listeners[e];if(r)for(const s of Array.from(r))s(n&&JSON.parse(n))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,n,r)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:n,newValue:r}),!0)})},zy)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,n){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(n)}_removeListener(e,n){this.listeners[e]&&(this.listeners[e].delete(n),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,n){await super._set(e,n),this.localCache[e]=JSON.stringify(n)}async _get(e){const n=await super._get(e);return this.localCache[e]=JSON.stringify(n),n}async _remove(e){await super._remove(e),delete this.localCache[e]}}jf.type="LOCAL";const Gy=jf;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Bf extends $f{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,n){}_removeListener(e,n){}}Bf.type="SESSION";const Hf=Bf;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Jy(t){return Promise.all(t.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(n){return{fulfilled:!1,reason:n}}}))}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ci{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){const n=this.receivers.find(s=>s.isListeningto(e));if(n)return n;const r=new ci(e);return this.receivers.push(r),r}isListeningto(e){return this.eventTarget===e}async handleEvent(e){const n=e,{eventId:r,eventType:s,data:i}=n.data,o=this.handlersMap[s];if(!o?.size)return;n.ports[0].postMessage({status:"ack",eventId:r,eventType:s});const a=Array.from(o).map(async l=>l(n.origin,i)),c=await Jy(a);n.ports[0].postMessage({status:"done",eventId:r,eventType:s,response:c})}_subscribe(e,n){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(n)}_unsubscribe(e,n){this.handlersMap[e]&&n&&this.handlersMap[e].delete(n),(!n||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}}ci.receivers=[];/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function oa(t="",e=10){let n="";for(let r=0;r<e;r++)n+=Math.floor(Math.random()*10);return t+n}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Yy{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,n,r=50){const s=typeof MessageChannel<"u"?new MessageChannel:null;if(!s)throw new Error("connection_unavailable");let i,o;return new Promise((a,c)=>{const l=oa("",20);s.port1.start();const u=setTimeout(()=>{c(new Error("unsupported_event"))},r);o={messageChannel:s,onMessage(f){const d=f;if(d.data.eventId===l)switch(d.data.status){case"ack":clearTimeout(u),i=setTimeout(()=>{c(new Error("timeout"))},3e3);break;case"done":clearTimeout(i),a(d.data.response);break;default:clearTimeout(u),clearTimeout(i),c(new Error("invalid_response"));break}}},this.handlers.add(o),s.port1.addEventListener("message",o.onMessage),this.target.postMessage({eventType:e,eventId:l,data:n},[s.port2])}).finally(()=>{o&&this.removeMessageHandler(o)})}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Et(){return window}function Qy(t){Et().location.href=t}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Wf(){return typeof Et().WorkerGlobalScope<"u"&&typeof Et().importScripts=="function"}async function Xy(){if(!navigator?.serviceWorker)return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function Zy(){return navigator?.serviceWorker?.controller||null}function ev(){return Wf()?self:null}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const qf="firebaseLocalStorageDb",tv=1,Us="firebaseLocalStorage",zf="fbase_key";class Gr{constructor(e){this.request=e}toPromise(){return new Promise((e,n)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{n(this.request.error)})})}}function li(t,e){return t.transaction([Us],e?"readwrite":"readonly").objectStore(Us)}function nv(){const t=indexedDB.deleteDatabase(qf);return new Gr(t).toPromise()}function mo(){const t=indexedDB.open(qf,tv);return new Promise((e,n)=>{t.addEventListener("error",()=>{n(t.error)}),t.addEventListener("upgradeneeded",()=>{const r=t.result;try{r.createObjectStore(Us,{keyPath:zf})}catch(s){n(s)}}),t.addEventListener("success",async()=>{const r=t.result;r.objectStoreNames.contains(Us)?e(r):(r.close(),await nv(),e(await mo()))})})}async function Hc(t,e,n){const r=li(t,!0).put({[zf]:e,value:n});return new Gr(r).toPromise()}async function rv(t,e){const n=li(t,!1).get(e),r=await new Gr(n).toPromise();return r===void 0?null:r.value}function Wc(t,e){const n=li(t,!0).delete(e);return new Gr(n).toPromise()}const sv=800,iv=3;class Kf{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await mo(),this.db)}async _withRetries(e){let n=0;for(;;)try{const r=await this._openDb();return await e(r)}catch(r){if(n++>iv)throw r;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return Wf()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=ci._getInstance(ev()),this.receiver._subscribe("keyChanged",async(e,n)=>({keyProcessed:(await this._poll()).includes(n.key)})),this.receiver._subscribe("ping",async(e,n)=>["keyChanged"])}async initializeSender(){if(this.activeServiceWorker=await Xy(),!this.activeServiceWorker)return;this.sender=new Yy(this.activeServiceWorker);const e=await this.sender._send("ping",{},800);e&&e[0]?.fulfilled&&e[0]?.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||Zy()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;const e=await mo();return await Hc(e,Fs,"1"),await Wc(e,Fs),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,n){return this._withPendingWrite(async()=>(await this._withRetries(r=>Hc(r,e,n)),this.localCache[e]=n,this.notifyServiceWorker(e)))}async _get(e){const n=await this._withRetries(r=>rv(r,e));return this.localCache[e]=n,n}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(n=>Wc(n,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){const e=await this._withRetries(s=>{const i=li(s,!1).getAll();return new Gr(i).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];const n=[],r=new Set;if(e.length!==0)for(const{fbase_key:s,value:i}of e)r.add(s),JSON.stringify(this.localCache[s])!==JSON.stringify(i)&&(this.notifyListeners(s,i),n.push(s));for(const s of Object.keys(this.localCache))this.localCache[s]&&!r.has(s)&&(this.notifyListeners(s,null),n.push(s));return n}notifyListeners(e,n){this.localCache[e]=n;const r=this.listeners[e];if(r)for(const s of Array.from(r))s(n)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),sv)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,n){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(n)}_removeListener(e,n){this.listeners[e]&&(this.listeners[e].delete(n),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}}Kf.type="LOCAL";const ov=Kf;new qr(3e4,6e4);/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function av(t,e){return e?Ot(e):(z(t._popupRedirectResolver,t,"argument-error"),t._popupRedirectResolver)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class aa extends sa{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return $n(e,this._buildIdpRequest())}_linkToIdToken(e,n){return $n(e,this._buildIdpRequest(n))}_getReauthenticationResolver(e){return $n(e,this._buildIdpRequest())}_buildIdpRequest(e){const n={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(n.idToken=e),n}}function cv(t){return Ff(t.auth,new aa(t),t.bypassAuthState)}function lv(t){const{auth:e,user:n}=t;return z(n,e,"internal-error"),Fy(n,new aa(t),t.bypassAuthState)}async function uv(t){const{auth:e,user:n}=t;return z(n,e,"internal-error"),Ly(n,new aa(t),t.bypassAuthState)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Gf{constructor(e,n,r,s,i=!1){this.auth=e,this.resolver=r,this.user=s,this.bypassAuthState=i,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(n)?n:[n]}execute(){return new Promise(async(e,n)=>{this.pendingPromise={resolve:e,reject:n};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(r){this.reject(r)}})}async onAuthEvent(e){const{urlResponse:n,sessionId:r,postBody:s,tenantId:i,error:o,type:a}=e;if(o){this.reject(o);return}const c={auth:this.auth,requestUri:n,sessionId:r,tenantId:i||void 0,postBody:s||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(a)(c))}catch(l){this.reject(l)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return cv;case"linkViaPopup":case"linkViaRedirect":return uv;case"reauthViaPopup":case"reauthViaRedirect":return lv;default:ot(this.auth,"internal-error")}}resolve(e){Lt(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){Lt(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const fv=new qr(2e3,1e4);class Vn extends Gf{constructor(e,n,r,s,i){super(e,n,s,i),this.provider=r,this.authWindow=null,this.pollId=null,Vn.currentPopupAction&&Vn.currentPopupAction.cancel(),Vn.currentPopupAction=this}async executeNotNull(){const e=await this.execute();return z(e,this.auth,"internal-error"),e}async onExecution(){Lt(this.filter.length===1,"Popup operations only handle one event");const e=oa();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(n=>{this.reject(n)}),this.resolver._isIframeWebStorageSupported(this.auth,n=>{n||this.reject(vt(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){return this.authWindow?.associatedEvent||null}cancel(){this.reject(vt(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,Vn.currentPopupAction=null}pollUserCancellation(){const e=()=>{if(this.authWindow?.window?.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(vt(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,fv.get())};e()}}Vn.currentPopupAction=null;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const hv="pendingRedirect",vs=new Map;class dv extends Gf{constructor(e,n,r=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],n,void 0,r),this.eventId=null}async execute(){let e=vs.get(this.auth._key());if(!e){try{const r=await pv(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(r)}catch(n){e=()=>Promise.reject(n)}vs.set(this.auth._key(),e)}return this.bypassAuthState||vs.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){const n=await this.auth._redirectUserForId(e.eventId);if(n)return this.user=n,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}}async function pv(t,e){const n=_v(e),r=gv(t);if(!await r._isAvailable())return!1;const s=await r._get(n)==="true";return await r._remove(n),s}function mv(t,e){vs.set(t._key(),e)}function gv(t){return Ot(t._redirectPersistence)}function _v(t){return ys(hv,t.config.apiKey,t.name)}async function yv(t,e,n=!1){if(Ye(t.app))return Promise.reject(Nt(t));const r=Tn(t),s=av(r,e),o=await new dv(r,s,n).execute();return o&&!n&&(delete o.user._redirectEventId,await r._persistUserIfCurrent(o.user),await r._setRedirectUser(null,e)),o}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const vv=600*1e3;class Ev{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let n=!1;return this.consumers.forEach(r=>{this.isEventForConsumer(e,r)&&(n=!0,this.sendToConsumer(e,r),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!wv(e)||(this.hasHandledPotentialRedirect=!0,n||(this.queuedRedirectEvent=e,n=!0)),n}sendToConsumer(e,n){if(e.error&&!Jf(e)){const r=e.error.code?.split("auth/")[1]||"internal-error";n.onError(vt(this.auth,r))}else n.onAuthEvent(e)}isEventForConsumer(e,n){const r=n.eventId===null||!!e.eventId&&e.eventId===n.eventId;return n.filter.includes(e.type)&&r}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=vv&&this.cachedEventUids.clear(),this.cachedEventUids.has(qc(e))}saveEventToCache(e){this.cachedEventUids.add(qc(e)),this.lastProcessedEventTime=Date.now()}}function qc(t){return[t.type,t.eventId,t.sessionId,t.tenantId].filter(e=>e).join("-")}function Jf({type:t,error:e}){return t==="unknown"&&e?.code==="auth/no-auth-event"}function wv(t){switch(t.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return Jf(t);default:return!1}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function bv(t,e={}){return cn(t,"GET","/v1/projects",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Iv=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,Tv=/^https?/;async function Sv(t){if(t.config.emulator)return;const{authorizedDomains:e}=await bv(t);for(const n of e)try{if(Av(n))return}catch{}ot(t,"unauthorized-domain")}function Av(t){const e=fo(),{protocol:n,hostname:r}=new URL(e);if(t.startsWith("chrome-extension://")){const o=new URL(t);return o.hostname===""&&r===""?n==="chrome-extension:"&&t.replace("chrome-extension://","")===e.replace("chrome-extension://",""):n==="chrome-extension:"&&o.hostname===r}if(!Tv.test(n))return!1;if(Iv.test(t))return r===t;const s=t.replace(/\./g,"\\.");return new RegExp("^(.+\\."+s+"|"+s+")$","i").test(r)}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Pv=new qr(3e4,6e4);function zc(){const t=Et().___jsl;if(t?.H){for(const e of Object.keys(t.H))if(t.H[e].r=t.H[e].r||[],t.H[e].L=t.H[e].L||[],t.H[e].r=[...t.H[e].L],t.CP)for(let n=0;n<t.CP.length;n++)t.CP[n]=null}}function Rv(t){return new Promise((e,n)=>{function r(){zc(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{zc(),n(vt(t,"network-request-failed"))},timeout:Pv.get()})}if(Et().gapi?.iframes?.Iframe)e(gapi.iframes.getContext());else if(Et().gapi?.load)r();else{const s=vy("iframefcb");return Et()[s]=()=>{gapi.load?r():n(vt(t,"network-request-failed"))},Df(`${yy()}?onload=${s}`).catch(i=>n(i))}}).catch(e=>{throw Es=null,e})}let Es=null;function Cv(t){return Es=Es||Rv(t),Es}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const kv=new qr(5e3,15e3),Ov="__/auth/iframe",Nv="emulator/auth/iframe",Dv={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},Vv=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function xv(t){const e=t.config;z(e.authDomain,t,"auth-domain-config-required");const n=e.emulator?ta(e,Nv):`https://${t.config.authDomain}/${Ov}`,r={apiKey:e.apiKey,appName:t.name,v:Gn},s=Vv.get(t.config.apiHost);s&&(r.eid=s);const i=t._getFrameworks();return i.length&&(r.fw=i.join(",")),`${n}?${Wr(r).slice(1)}`}async function Mv(t){const e=await Cv(t),n=Et().gapi;return z(n,t,"internal-error"),e.open({where:document.body,url:xv(t),messageHandlersFilter:n.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:Dv,dontclear:!0},r=>new Promise(async(s,i)=>{await r.restyle({setHideOnLeave:!1});const o=vt(t,"network-request-failed"),a=Et().setTimeout(()=>{i(o)},kv.get());function c(){Et().clearTimeout(a),s(r)}r.ping(c).then(c,()=>{i(o)})}))}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Lv={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},Fv=500,Uv=600,$v="_blank",jv="http://localhost";class Kc{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}}function Bv(t,e,n,r=Fv,s=Uv){const i=Math.max((window.screen.availHeight-s)/2,0).toString(),o=Math.max((window.screen.availWidth-r)/2,0).toString();let a="";const c={...Lv,width:r.toString(),height:s.toString(),top:i,left:o},l=xe().toLowerCase();n&&(a=Af(l)?$v:n),Tf(l)&&(e=e||jv,c.scrollbars="yes");const u=Object.entries(c).reduce((d,[w,P])=>`${d}${w}=${P},`,"");if(ly(l)&&a!=="_self")return Hv(e||"",a),new Kc(null);const f=window.open(e||"",a,u);z(f,t,"popup-blocked");try{f.focus()}catch{}return new Kc(f)}function Hv(t,e){const n=document.createElement("a");n.href=t,n.target=e;const r=document.createEvent("MouseEvent");r.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),n.dispatchEvent(r)}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Wv="__/auth/handler",qv="emulator/auth/handler",zv=encodeURIComponent("fac");async function Gc(t,e,n,r,s,i){z(t.config.authDomain,t,"auth-domain-config-required"),z(t.config.apiKey,t,"invalid-api-key");const o={apiKey:t.config.apiKey,appName:t.name,authType:n,redirectUrl:r,v:Gn,eventId:s};if(e instanceof Mf){e.setDefaultLanguage(t.languageCode),o.providerId=e.providerId||"",Og(e.getCustomParameters())||(o.customParameters=JSON.stringify(e.getCustomParameters()));for(const[u,f]of Object.entries({}))o[u]=f}if(e instanceof Kr){const u=e.getScopes().filter(f=>f!=="");u.length>0&&(o.scopes=u.join(","))}t.tenantId&&(o.tid=t.tenantId);const a=o;for(const u of Object.keys(a))a[u]===void 0&&delete a[u];const c=await t._getAppCheckToken(),l=c?`#${zv}=${encodeURIComponent(c)}`:"";return`${Kv(t)}?${Wr(a).slice(1)}${l}`}function Kv({config:t}){return t.emulator?ta(t,qv):`https://${t.authDomain}/${Wv}`}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Fi="webStorageSupport";class Gv{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=Hf,this._completeRedirectFn=yv,this._overrideRedirectResult=mv}async _openPopup(e,n,r,s){Lt(this.eventManagers[e._key()]?.manager,"_initialize() not called before _openPopup()");const i=await Gc(e,n,r,fo(),s);return Bv(e,i,oa())}async _openRedirect(e,n,r,s){await this._originValidation(e);const i=await Gc(e,n,r,fo(),s);return Qy(i),new Promise(()=>{})}_initialize(e){const n=e._key();if(this.eventManagers[n]){const{manager:s,promise:i}=this.eventManagers[n];return s?Promise.resolve(s):(Lt(i,"If manager is not set, promise should be"),i)}const r=this.initAndGetManager(e);return this.eventManagers[n]={promise:r},r.catch(()=>{delete this.eventManagers[n]}),r}async initAndGetManager(e){const n=await Mv(e),r=new Ev(e);return n.register("authEvent",s=>(z(s?.authEvent,e,"invalid-auth-event"),{status:r.onEvent(s.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:r},this.iframes[e._key()]=n,r}_isIframeWebStorageSupported(e,n){this.iframes[e._key()].send(Fi,{type:Fi},s=>{const i=s?.[0]?.[Fi];i!==void 0&&n(!!i),ot(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){const n=e._key();return this.originValidationPromises[n]||(this.originValidationPromises[n]=Sv(e)),this.originValidationPromises[n]}get _shouldInitProactively(){return Of()||Sf()||ra()}}const Jv=Gv;var Jc="@firebase/auth",Yc="1.11.0";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Yv{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){return this.assertAuthConfigured(),this.auth.currentUser?.uid||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;const n=this.auth.onIdTokenChanged(r=>{e(r?.stsTokenManager.accessToken||null)});this.internalListeners.set(e,n),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();const n=this.internalListeners.get(e);n&&(this.internalListeners.delete(e),n(),this.updateProactiveRefresh())}assertAuthConfigured(){z(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Qv(t){switch(t){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function Xv(t){Wn(new _n("auth",(e,{options:n})=>{const r=e.getProvider("app").getImmediate(),s=e.getProvider("heartbeat"),i=e.getProvider("app-check-internal"),{apiKey:o,authDomain:a}=r.options;z(o&&!o.includes(":"),"invalid-api-key",{appName:r.name});const c={apiKey:o,authDomain:a,clientPlatform:t,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:Nf(t)},l=new my(r,s,i,c);return Sy(l,n),l},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,n,r)=>{e.getProvider("auth-internal").initialize()})),Wn(new _n("auth-internal",e=>{const n=Tn(e.getProvider("auth").getImmediate());return(r=>new Yv(r))(n)},"PRIVATE").setInstantiationMode("EXPLICIT")),nn(Jc,Yc,Qv(t)),nn(Jc,Yc,"esm2020")}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Zv=300,eE=af("authIdTokenMaxAge")||Zv;let Qc=null;const tE=t=>async e=>{const n=e&&await e.getIdTokenResult(),r=n&&(new Date().getTime()-Date.parse(n.issuedAtTime))/1e3;if(r&&r>eE)return;const s=n?.token;Qc!==s&&(Qc=s,await fetch(t,{method:s?"POST":"DELETE",headers:s?{Authorization:`Bearer ${s}`}:{}}))};function nE(t=df()){const e=Zo(t,"auth");if(e.isInitialized())return e.getImmediate();const n=Ty(t,{popupRedirectResolver:Jv,persistence:[ov,Gy,Hf]}),r=af("authTokenSyncURL");if(r&&typeof isSecureContext=="boolean"&&isSecureContext){const i=new URL(r,location.origin);if(location.origin===i.origin){const o=tE(i.toString());Hy(n,o,()=>o(n.currentUser)),By(n,a=>o(a))}}const s=sf("auth");return s&&Ay(n,`http://${s}`),n}function rE(){return document.getElementsByTagName("head")?.[0]??document}gy({loadJS(t){return new Promise((e,n)=>{const r=document.createElement("script");r.setAttribute("src",t),r.onload=e,r.onerror=s=>{const i=vt("internal-error");i.customData=s,n(i)},r.type="text/javascript",r.charset="UTF-8",rE().appendChild(r)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});Xv("Browser");var sE="firebase",iE="12.3.0";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */nn(sE,iE,"app");var Xc=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var Yf;(function(){var t;/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/function e(y,h){function p(){}p.prototype=h.prototype,y.F=h.prototype,y.prototype=new p,y.prototype.constructor=y,y.D=function(v,E,b){for(var g=Array(arguments.length-2),Ne=2;Ne<arguments.length;Ne++)g[Ne-2]=arguments[Ne];return h.prototype[E].apply(v,g)}}function n(){this.blockSize=-1}function r(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.C=Array(this.blockSize),this.o=this.h=0,this.u()}e(r,n),r.prototype.u=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function s(y,h,p){p||(p=0);const v=Array(16);if(typeof h=="string")for(var E=0;E<16;++E)v[E]=h.charCodeAt(p++)|h.charCodeAt(p++)<<8|h.charCodeAt(p++)<<16|h.charCodeAt(p++)<<24;else for(E=0;E<16;++E)v[E]=h[p++]|h[p++]<<8|h[p++]<<16|h[p++]<<24;h=y.g[0],p=y.g[1],E=y.g[2];let b=y.g[3],g;g=h+(b^p&(E^b))+v[0]+3614090360&4294967295,h=p+(g<<7&4294967295|g>>>25),g=b+(E^h&(p^E))+v[1]+3905402710&4294967295,b=h+(g<<12&4294967295|g>>>20),g=E+(p^b&(h^p))+v[2]+606105819&4294967295,E=b+(g<<17&4294967295|g>>>15),g=p+(h^E&(b^h))+v[3]+3250441966&4294967295,p=E+(g<<22&4294967295|g>>>10),g=h+(b^p&(E^b))+v[4]+4118548399&4294967295,h=p+(g<<7&4294967295|g>>>25),g=b+(E^h&(p^E))+v[5]+1200080426&4294967295,b=h+(g<<12&4294967295|g>>>20),g=E+(p^b&(h^p))+v[6]+2821735955&4294967295,E=b+(g<<17&4294967295|g>>>15),g=p+(h^E&(b^h))+v[7]+4249261313&4294967295,p=E+(g<<22&4294967295|g>>>10),g=h+(b^p&(E^b))+v[8]+1770035416&4294967295,h=p+(g<<7&4294967295|g>>>25),g=b+(E^h&(p^E))+v[9]+2336552879&4294967295,b=h+(g<<12&4294967295|g>>>20),g=E+(p^b&(h^p))+v[10]+4294925233&4294967295,E=b+(g<<17&4294967295|g>>>15),g=p+(h^E&(b^h))+v[11]+2304563134&4294967295,p=E+(g<<22&4294967295|g>>>10),g=h+(b^p&(E^b))+v[12]+1804603682&4294967295,h=p+(g<<7&4294967295|g>>>25),g=b+(E^h&(p^E))+v[13]+4254626195&4294967295,b=h+(g<<12&4294967295|g>>>20),g=E+(p^b&(h^p))+v[14]+2792965006&4294967295,E=b+(g<<17&4294967295|g>>>15),g=p+(h^E&(b^h))+v[15]+1236535329&4294967295,p=E+(g<<22&4294967295|g>>>10),g=h+(E^b&(p^E))+v[1]+4129170786&4294967295,h=p+(g<<5&4294967295|g>>>27),g=b+(p^E&(h^p))+v[6]+3225465664&4294967295,b=h+(g<<9&4294967295|g>>>23),g=E+(h^p&(b^h))+v[11]+643717713&4294967295,E=b+(g<<14&4294967295|g>>>18),g=p+(b^h&(E^b))+v[0]+3921069994&4294967295,p=E+(g<<20&4294967295|g>>>12),g=h+(E^b&(p^E))+v[5]+3593408605&4294967295,h=p+(g<<5&4294967295|g>>>27),g=b+(p^E&(h^p))+v[10]+38016083&4294967295,b=h+(g<<9&4294967295|g>>>23),g=E+(h^p&(b^h))+v[15]+3634488961&4294967295,E=b+(g<<14&4294967295|g>>>18),g=p+(b^h&(E^b))+v[4]+3889429448&4294967295,p=E+(g<<20&4294967295|g>>>12),g=h+(E^b&(p^E))+v[9]+568446438&4294967295,h=p+(g<<5&4294967295|g>>>27),g=b+(p^E&(h^p))+v[14]+3275163606&4294967295,b=h+(g<<9&4294967295|g>>>23),g=E+(h^p&(b^h))+v[3]+4107603335&4294967295,E=b+(g<<14&4294967295|g>>>18),g=p+(b^h&(E^b))+v[8]+1163531501&4294967295,p=E+(g<<20&4294967295|g>>>12),g=h+(E^b&(p^E))+v[13]+2850285829&4294967295,h=p+(g<<5&4294967295|g>>>27),g=b+(p^E&(h^p))+v[2]+4243563512&4294967295,b=h+(g<<9&4294967295|g>>>23),g=E+(h^p&(b^h))+v[7]+1735328473&4294967295,E=b+(g<<14&4294967295|g>>>18),g=p+(b^h&(E^b))+v[12]+2368359562&4294967295,p=E+(g<<20&4294967295|g>>>12),g=h+(p^E^b)+v[5]+4294588738&4294967295,h=p+(g<<4&4294967295|g>>>28),g=b+(h^p^E)+v[8]+2272392833&4294967295,b=h+(g<<11&4294967295|g>>>21),g=E+(b^h^p)+v[11]+1839030562&4294967295,E=b+(g<<16&4294967295|g>>>16),g=p+(E^b^h)+v[14]+4259657740&4294967295,p=E+(g<<23&4294967295|g>>>9),g=h+(p^E^b)+v[1]+2763975236&4294967295,h=p+(g<<4&4294967295|g>>>28),g=b+(h^p^E)+v[4]+1272893353&4294967295,b=h+(g<<11&4294967295|g>>>21),g=E+(b^h^p)+v[7]+4139469664&4294967295,E=b+(g<<16&4294967295|g>>>16),g=p+(E^b^h)+v[10]+3200236656&4294967295,p=E+(g<<23&4294967295|g>>>9),g=h+(p^E^b)+v[13]+681279174&4294967295,h=p+(g<<4&4294967295|g>>>28),g=b+(h^p^E)+v[0]+3936430074&4294967295,b=h+(g<<11&4294967295|g>>>21),g=E+(b^h^p)+v[3]+3572445317&4294967295,E=b+(g<<16&4294967295|g>>>16),g=p+(E^b^h)+v[6]+76029189&4294967295,p=E+(g<<23&4294967295|g>>>9),g=h+(p^E^b)+v[9]+3654602809&4294967295,h=p+(g<<4&4294967295|g>>>28),g=b+(h^p^E)+v[12]+3873151461&4294967295,b=h+(g<<11&4294967295|g>>>21),g=E+(b^h^p)+v[15]+530742520&4294967295,E=b+(g<<16&4294967295|g>>>16),g=p+(E^b^h)+v[2]+3299628645&4294967295,p=E+(g<<23&4294967295|g>>>9),g=h+(E^(p|~b))+v[0]+4096336452&4294967295,h=p+(g<<6&4294967295|g>>>26),g=b+(p^(h|~E))+v[7]+1126891415&4294967295,b=h+(g<<10&4294967295|g>>>22),g=E+(h^(b|~p))+v[14]+2878612391&4294967295,E=b+(g<<15&4294967295|g>>>17),g=p+(b^(E|~h))+v[5]+4237533241&4294967295,p=E+(g<<21&4294967295|g>>>11),g=h+(E^(p|~b))+v[12]+1700485571&4294967295,h=p+(g<<6&4294967295|g>>>26),g=b+(p^(h|~E))+v[3]+2399980690&4294967295,b=h+(g<<10&4294967295|g>>>22),g=E+(h^(b|~p))+v[10]+4293915773&4294967295,E=b+(g<<15&4294967295|g>>>17),g=p+(b^(E|~h))+v[1]+2240044497&4294967295,p=E+(g<<21&4294967295|g>>>11),g=h+(E^(p|~b))+v[8]+1873313359&4294967295,h=p+(g<<6&4294967295|g>>>26),g=b+(p^(h|~E))+v[15]+4264355552&4294967295,b=h+(g<<10&4294967295|g>>>22),g=E+(h^(b|~p))+v[6]+2734768916&4294967295,E=b+(g<<15&4294967295|g>>>17),g=p+(b^(E|~h))+v[13]+1309151649&4294967295,p=E+(g<<21&4294967295|g>>>11),g=h+(E^(p|~b))+v[4]+4149444226&4294967295,h=p+(g<<6&4294967295|g>>>26),g=b+(p^(h|~E))+v[11]+3174756917&4294967295,b=h+(g<<10&4294967295|g>>>22),g=E+(h^(b|~p))+v[2]+718787259&4294967295,E=b+(g<<15&4294967295|g>>>17),g=p+(b^(E|~h))+v[9]+3951481745&4294967295,y.g[0]=y.g[0]+h&4294967295,y.g[1]=y.g[1]+(E+(g<<21&4294967295|g>>>11))&4294967295,y.g[2]=y.g[2]+E&4294967295,y.g[3]=y.g[3]+b&4294967295}r.prototype.v=function(y,h){h===void 0&&(h=y.length);const p=h-this.blockSize,v=this.C;let E=this.h,b=0;for(;b<h;){if(E==0)for(;b<=p;)s(this,y,b),b+=this.blockSize;if(typeof y=="string"){for(;b<h;)if(v[E++]=y.charCodeAt(b++),E==this.blockSize){s(this,v),E=0;break}}else for(;b<h;)if(v[E++]=y[b++],E==this.blockSize){s(this,v),E=0;break}}this.h=E,this.o+=h},r.prototype.A=function(){var y=Array((this.h<56?this.blockSize:this.blockSize*2)-this.h);y[0]=128;for(var h=1;h<y.length-8;++h)y[h]=0;h=this.o*8;for(var p=y.length-8;p<y.length;++p)y[p]=h&255,h/=256;for(this.v(y),y=Array(16),h=0,p=0;p<4;++p)for(let v=0;v<32;v+=8)y[h++]=this.g[p]>>>v&255;return y};function i(y,h){var p=a;return Object.prototype.hasOwnProperty.call(p,y)?p[y]:p[y]=h(y)}function o(y,h){this.h=h;const p=[];let v=!0;for(let E=y.length-1;E>=0;E--){const b=y[E]|0;v&&b==h||(p[E]=b,v=!1)}this.g=p}var a={};function c(y){return-128<=y&&y<128?i(y,function(h){return new o([h|0],h<0?-1:0)}):new o([y|0],y<0?-1:0)}function l(y){if(isNaN(y)||!isFinite(y))return f;if(y<0)return L(l(-y));const h=[];let p=1;for(let v=0;y>=p;v++)h[v]=y/p|0,p*=4294967296;return new o(h,0)}function u(y,h){if(y.length==0)throw Error("number format error: empty string");if(h=h||10,h<2||36<h)throw Error("radix out of range: "+h);if(y.charAt(0)=="-")return L(u(y.substring(1),h));if(y.indexOf("-")>=0)throw Error('number format error: interior "-" character');const p=l(Math.pow(h,8));let v=f;for(let b=0;b<y.length;b+=8){var E=Math.min(8,y.length-b);const g=parseInt(y.substring(b,b+E),h);E<8?(E=l(Math.pow(h,E)),v=v.j(E).add(l(g))):(v=v.j(p),v=v.add(l(g)))}return v}var f=c(0),d=c(1),w=c(16777216);t=o.prototype,t.m=function(){if(k(this))return-L(this).m();let y=0,h=1;for(let p=0;p<this.g.length;p++){const v=this.i(p);y+=(v>=0?v:4294967296+v)*h,h*=4294967296}return y},t.toString=function(y){if(y=y||10,y<2||36<y)throw Error("radix out of range: "+y);if(P(this))return"0";if(k(this))return"-"+L(this).toString(y);const h=l(Math.pow(y,6));var p=this;let v="";for(;;){const E=U(p,h).g;p=F(p,E.j(h));let b=((p.g.length>0?p.g[0]:p.h)>>>0).toString(y);if(p=E,P(p))return b+v;for(;b.length<6;)b="0"+b;v=b+v}},t.i=function(y){return y<0?0:y<this.g.length?this.g[y]:this.h};function P(y){if(y.h!=0)return!1;for(let h=0;h<y.g.length;h++)if(y.g[h]!=0)return!1;return!0}function k(y){return y.h==-1}t.l=function(y){return y=F(this,y),k(y)?-1:P(y)?0:1};function L(y){const h=y.g.length,p=[];for(let v=0;v<h;v++)p[v]=~y.g[v];return new o(p,~y.h).add(d)}t.abs=function(){return k(this)?L(this):this},t.add=function(y){const h=Math.max(this.g.length,y.g.length),p=[];let v=0;for(let E=0;E<=h;E++){let b=v+(this.i(E)&65535)+(y.i(E)&65535),g=(b>>>16)+(this.i(E)>>>16)+(y.i(E)>>>16);v=g>>>16,b&=65535,g&=65535,p[E]=g<<16|b}return new o(p,p[p.length-1]&-2147483648?-1:0)};function F(y,h){return y.add(L(h))}t.j=function(y){if(P(this)||P(y))return f;if(k(this))return k(y)?L(this).j(L(y)):L(L(this).j(y));if(k(y))return L(this.j(L(y)));if(this.l(w)<0&&y.l(w)<0)return l(this.m()*y.m());const h=this.g.length+y.g.length,p=[];for(var v=0;v<2*h;v++)p[v]=0;for(v=0;v<this.g.length;v++)for(let E=0;E<y.g.length;E++){const b=this.i(v)>>>16,g=this.i(v)&65535,Ne=y.i(E)>>>16,tt=y.i(E)&65535;p[2*v+2*E]+=g*tt,V(p,2*v+2*E),p[2*v+2*E+1]+=b*tt,V(p,2*v+2*E+1),p[2*v+2*E+1]+=g*Ne,V(p,2*v+2*E+1),p[2*v+2*E+2]+=b*Ne,V(p,2*v+2*E+2)}for(y=0;y<h;y++)p[y]=p[2*y+1]<<16|p[2*y];for(y=h;y<2*h;y++)p[y]=0;return new o(p,0)};function V(y,h){for(;(y[h]&65535)!=y[h];)y[h+1]+=y[h]>>>16,y[h]&=65535,h++}function j(y,h){this.g=y,this.h=h}function U(y,h){if(P(h))throw Error("division by zero");if(P(y))return new j(f,f);if(k(y))return h=U(L(y),h),new j(L(h.g),L(h.h));if(k(h))return h=U(y,L(h)),new j(L(h.g),h.h);if(y.g.length>30){if(k(y)||k(h))throw Error("slowDivide_ only works with positive integers.");for(var p=d,v=h;v.l(y)<=0;)p=Q(p),v=Q(v);var E=fe(p,1),b=fe(v,1);for(v=fe(v,2),p=fe(p,2);!P(v);){var g=b.add(v);g.l(y)<=0&&(E=E.add(p),b=g),v=fe(v,1),p=fe(p,1)}return h=F(y,E.j(h)),new j(E,h)}for(E=f;y.l(h)>=0;){for(p=Math.max(1,Math.floor(y.m()/h.m())),v=Math.ceil(Math.log(p)/Math.LN2),v=v<=48?1:Math.pow(2,v-48),b=l(p),g=b.j(h);k(g)||g.l(y)>0;)p-=v,b=l(p),g=b.j(h);P(b)&&(b=d),E=E.add(b),y=F(y,g)}return new j(E,y)}t.B=function(y){return U(this,y).h},t.and=function(y){const h=Math.max(this.g.length,y.g.length),p=[];for(let v=0;v<h;v++)p[v]=this.i(v)&y.i(v);return new o(p,this.h&y.h)},t.or=function(y){const h=Math.max(this.g.length,y.g.length),p=[];for(let v=0;v<h;v++)p[v]=this.i(v)|y.i(v);return new o(p,this.h|y.h)},t.xor=function(y){const h=Math.max(this.g.length,y.g.length),p=[];for(let v=0;v<h;v++)p[v]=this.i(v)^y.i(v);return new o(p,this.h^y.h)};function Q(y){const h=y.g.length+1,p=[];for(let v=0;v<h;v++)p[v]=y.i(v)<<1|y.i(v-1)>>>31;return new o(p,y.h)}function fe(y,h){const p=h>>5;h%=32;const v=y.g.length-p,E=[];for(let b=0;b<v;b++)E[b]=h>0?y.i(b+p)>>>h|y.i(b+p+1)<<32-h:y.i(b+p);return new o(E,y.h)}r.prototype.digest=r.prototype.A,r.prototype.reset=r.prototype.u,r.prototype.update=r.prototype.v,o.prototype.add=o.prototype.add,o.prototype.multiply=o.prototype.j,o.prototype.modulo=o.prototype.B,o.prototype.compare=o.prototype.l,o.prototype.toNumber=o.prototype.m,o.prototype.toString=o.prototype.toString,o.prototype.getBits=o.prototype.i,o.fromNumber=l,o.fromString=u,Yf=o}).apply(typeof Xc<"u"?Xc:typeof self<"u"?self:typeof window<"u"?window:{});const Zc="4.9.2";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ue{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}}Ue.UNAUTHENTICATED=new Ue(null),Ue.GOOGLE_CREDENTIALS=new Ue("google-credentials-uid"),Ue.FIRST_PARTY=new Ue("first-party-uid"),Ue.MOCK_USER=new Ue("mock-user");/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Yn="12.3.0";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const qn=new Qo("@firebase/firestore");function $s(t,...e){if(qn.logLevel<=ie.DEBUG){const n=e.map(la);qn.debug(`Firestore (${Yn}): ${t}`,...n)}}function ca(t,...e){if(qn.logLevel<=ie.ERROR){const n=e.map(la);qn.error(`Firestore (${Yn}): ${t}`,...n)}}function Qf(t,...e){if(qn.logLevel<=ie.WARN){const n=e.map(la);qn.warn(`Firestore (${Yn}): ${t}`,...n)}}function la(t){if(typeof t=="string")return t;try{/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/return(function(n){return JSON.stringify(n)})(t)}catch{return t}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function pe(t,e,n){let r="Unexpected state";typeof e=="string"?r=e:n=e,Xf(t,r,n)}function Xf(t,e,n){let r=`FIRESTORE (${Yn}) INTERNAL ASSERTION FAILED: ${e} (ID: ${t.toString(16)})`;if(n!==void 0)try{r+=" CONTEXT: "+JSON.stringify(n)}catch{r+=" CONTEXT: "+n}throw ca(r),new Error(r)}function Ke(t,e,n,r){let s="Unexpected state";typeof n=="string"?s=n:r=n,t||Xf(e,s,r)}function Jr(t,e){return t}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const el="ok",oE="cancelled",Er="unknown",K="invalid-argument",aE="deadline-exceeded",cE="not-found",lE="permission-denied",go="unauthenticated",uE="resource-exhausted",zn="failed-precondition",fE="aborted",hE="out-of-range",Zf="unimplemented",dE="internal",pE="unavailable";class H extends $t{constructor(e,n){super(e,n),this.code=e,this.message=n,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class eh{constructor(e,n){this.user=n,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}}class mE{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,n){e.enqueueRetryable((()=>n(Ue.UNAUTHENTICATED)))}shutdown(){}}class gE{constructor(e){this.token=e,this.changeListener=null}getToken(){return Promise.resolve(this.token)}invalidateToken(){}start(e,n){this.changeListener=n,e.enqueueRetryable((()=>n(this.token.user)))}shutdown(){this.changeListener=null}}class _E{constructor(e){this.auth=null,e.onInit((n=>{this.auth=n}))}getToken(){return this.auth?this.auth.getToken().then((e=>e?(Ke(typeof e.accessToken=="string",42297,{t:e}),new eh(e.accessToken,new Ue(this.auth.getUid()))):null)):Promise.resolve(null)}invalidateToken(){}start(e,n){}shutdown(){}}class yE{constructor(e,n,r){this.i=e,this.o=n,this.u=r,this.type="FirstParty",this.user=Ue.FIRST_PARTY,this.l=new Map}h(){return this.u?this.u():null}get headers(){this.l.set("X-Goog-AuthUser",this.i);const e=this.h();return e&&this.l.set("Authorization",e),this.o&&this.l.set("X-Goog-Iam-Authorization-Token",this.o),this.l}}class vE{constructor(e,n,r){this.i=e,this.o=n,this.u=r}getToken(){return Promise.resolve(new yE(this.i,this.o,this.u))}start(e,n){e.enqueueRetryable((()=>n(Ue.FIRST_PARTY)))}shutdown(){}invalidateToken(){}}class tl{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}}class EE{constructor(e,n){this.m=n,this.appCheck=null,this.T=null,Ye(e)&&e.settings.appCheckToken&&(this.T=e.settings.appCheckToken),n.onInit((r=>{this.appCheck=r}))}getToken(){return this.T?Promise.resolve(new tl(this.T)):this.appCheck?this.appCheck.getToken().then((e=>e?(Ke(typeof e.token=="string",3470,{tokenResult:e}),new tl(e.token)):null)):Promise.resolve(null)}invalidateToken(){}start(e,n){}shutdown(){}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class wE{constructor(e,n,r,s,i,o,a,c,l,u){this.databaseId=e,this.appId=n,this.persistenceKey=r,this.host=s,this.ssl=i,this.forceLongPolling=o,this.autoDetectLongPolling=a,this.longPollingOptions=c,this.useFetchStreams=l,this.isUsingEmulator=u}}const _o="(default)";class xr{constructor(e,n){this.projectId=e,this.database=n||_o}static empty(){return new xr("","")}get isDefaultDatabase(){return this.database===_o}isEqual(e){return e instanceof xr&&e.projectId===this.projectId&&e.database===this.database}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function bE(t){const e=typeof self<"u"&&(self.crypto||self.msCrypto),n=new Uint8Array(t);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(n);else for(let r=0;r<t;r++)n[r]=Math.floor(256*Math.random());return n}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class IE{static newId(){const e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",n=62*Math.floor(4.129032258064516);let r="";for(;r.length<20;){const s=bE(40);for(let i=0;i<s.length;++i)r.length<20&&s[i]<n&&(r+=e.charAt(s[i]%62))}return r}}function ye(t,e){return t<e?-1:t>e?1:0}function yo(t,e){const n=Math.min(t.length,e.length);for(let r=0;r<n;r++){const s=t.charAt(r),i=e.charAt(r);if(s!==i)return Ui(s)===Ui(i)?ye(s,i):Ui(s)?1:-1}return ye(t.length,e.length)}const TE=55296,SE=57343;function Ui(t){const e=t.charCodeAt(0);return e>=TE&&e<=SE}function th(t,e,n){return t.length===e.length&&t.every(((r,s)=>n(r,e[s])))}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const nl="__name__";class pt{constructor(e,n,r){n===void 0?n=0:n>e.length&&pe(637,{offset:n,range:e.length}),r===void 0?r=e.length-n:r>e.length-n&&pe(1746,{length:r,range:e.length-n}),this.segments=e,this.offset=n,this.len=r}get length(){return this.len}isEqual(e){return pt.comparator(this,e)===0}child(e){const n=this.segments.slice(this.offset,this.limit());return e instanceof pt?e.forEach((r=>{n.push(r)})):n.push(e),this.construct(n)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let n=0;n<this.length;n++)if(this.get(n)!==e.get(n))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let n=0;n<this.length;n++)if(this.get(n)!==e.get(n))return!1;return!0}forEach(e){for(let n=this.offset,r=this.limit();n<r;n++)e(this.segments[n])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,n){const r=Math.min(e.length,n.length);for(let s=0;s<r;s++){const i=pt.compareSegments(e.get(s),n.get(s));if(i!==0)return i}return ye(e.length,n.length)}static compareSegments(e,n){const r=pt.isNumericId(e),s=pt.isNumericId(n);return r&&!s?-1:!r&&s?1:r&&s?pt.extractNumericId(e).compare(pt.extractNumericId(n)):yo(e,n)}static isNumericId(e){return e.startsWith("__id")&&e.endsWith("__")}static extractNumericId(e){return Yf.fromString(e.substring(4,e.length-2))}}class me extends pt{construct(e,n,r){return new me(e,n,r)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){const n=[];for(const r of e){if(r.indexOf("//")>=0)throw new H(K,`Invalid segment (${r}). Paths must not contain // in them.`);n.push(...r.split("/").filter((s=>s.length>0)))}return new me(n)}static emptyPath(){return new me([])}}const AE=/^[_a-zA-Z][_a-zA-Z0-9]*$/;class $e extends pt{construct(e,n,r){return new $e(e,n,r)}static isValidIdentifier(e){return AE.test(e)}canonicalString(){return this.toArray().map((e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),$e.isValidIdentifier(e)||(e="`"+e+"`"),e))).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===nl}static keyField(){return new $e([nl])}static fromServerFormat(e){const n=[];let r="",s=0;const i=()=>{if(r.length===0)throw new H(K,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);n.push(r),r=""};let o=!1;for(;s<e.length;){const a=e[s];if(a==="\\"){if(s+1===e.length)throw new H(K,"Path has trailing escape character: "+e);const c=e[s+1];if(c!=="\\"&&c!=="."&&c!=="`")throw new H(K,"Path has invalid escape sequence: "+e);r+=c,s+=2}else a==="`"?(o=!o,s++):a!=="."||o?(r+=a,s++):(i(),s++)}if(i(),o)throw new H(K,"Unterminated ` in path: "+e);return new $e(n)}static emptyPath(){return new $e([])}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class be{constructor(e){this.path=e}static fromPath(e){return new be(me.fromString(e))}static fromName(e){return new be(me.fromString(e).popFirst(5))}static empty(){return new be(me.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&me.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,n){return me.comparator(e.path,n.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new be(new me(e.slice()))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function nh(t,e,n){if(!n)throw new H(K,`Function ${t}() cannot be called with an empty ${e}.`)}function rl(t){if(!be.isDocumentKey(t))throw new H(K,`Invalid document reference. Document references must have an even number of segments, but ${t} has ${t.length}.`)}function sl(t){if(be.isDocumentKey(t))throw new H(K,`Invalid collection reference. Collection references must have an odd number of segments, but ${t} has ${t.length}.`)}function rh(t){return typeof t=="object"&&t!==null&&(Object.getPrototypeOf(t)===Object.prototype||Object.getPrototypeOf(t)===null)}function ui(t){if(t===void 0)return"undefined";if(t===null)return"null";if(typeof t=="string")return t.length>20&&(t=`${t.substring(0,20)}...`),JSON.stringify(t);if(typeof t=="number"||typeof t=="boolean")return""+t;if(typeof t=="object"){if(t instanceof Array)return"an array";{const e=(function(r){return r.constructor?r.constructor.name:null})(t);return e?`a custom ${e} object`:"an object"}}return typeof t=="function"?"a function":pe(12329,{type:typeof t})}function Qn(t,e){if("_delegate"in t&&(t=t._delegate),!(t instanceof e)){if(e.name===t.constructor.name)throw new H(K,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{const n=ui(t);throw new H(K,`Expected type '${e.name}', but it was: ${n}`)}}return t}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function sh(t){const e={};return t.timeoutSeconds!==void 0&&(e.timeoutSeconds=t.timeoutSeconds),e}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let os=null;function PE(){return os===null?os=(function(){return 268435456+Math.round(2147483648*Math.random())})():os++,"0x"+os.toString(16)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function RE(t){return t==null}function js(t){return t===0&&1/t==-1/0}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const $i="RestConnection",CE={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery"};class kE{get P(){return!1}constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;const n=e.ssl?"https":"http",r=encodeURIComponent(this.databaseId.projectId),s=encodeURIComponent(this.databaseId.database);this.A=n+"://"+e.host,this.R=`projects/${r}/databases/${s}`,this.V=this.databaseId.database===_o?`project_id=${r}`:`project_id=${r}&database_id=${s}`}I(e,n,r,s,i){const o=PE(),a=this.p(e,n.toUriEncodedString());$s($i,`Sending RPC '${e}' ${o}:`,a,r);const c={"google-cloud-resource-prefix":this.R,"x-goog-request-params":this.V};this.F(c,s,i);const{host:l}=new URL(a),u=Kn(l);return this.v(e,a,c,r,u).then((f=>($s($i,`Received RPC '${e}' ${o}: `,f),f)),(f=>{throw Qf($i,`RPC '${e}' ${o} failed with error: `,f,"url: ",a,"request:",r),f}))}D(e,n,r,s,i,o){return this.I(e,n,r,s,i)}F(e,n,r){e["X-Goog-Api-Client"]=(function(){return"gl-js/ fire/"+Yn})(),e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),n&&n.headers.forEach(((s,i)=>e[i]=s)),r&&r.headers.forEach(((s,i)=>e[i]=s))}p(e,n){const r=CE[e];return`${this.A}/v1/${n}:${r}`}terminate(){}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var il,ee;function ol(t){if(t===void 0)return ca("RPC_ERROR","HTTP error has no status"),Er;switch(t){case 200:return el;case 400:return zn;case 401:return go;case 403:return lE;case 404:return cE;case 409:return fE;case 416:return hE;case 429:return uE;case 499:return oE;case 500:return Er;case 501:return Zf;case 503:return pE;case 504:return aE;default:return t>=200&&t<300?el:t>=400&&t<500?zn:t>=500&&t<600?dE:Er}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */(ee=il||(il={}))[ee.OK=0]="OK",ee[ee.CANCELLED=1]="CANCELLED",ee[ee.UNKNOWN=2]="UNKNOWN",ee[ee.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",ee[ee.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",ee[ee.NOT_FOUND=5]="NOT_FOUND",ee[ee.ALREADY_EXISTS=6]="ALREADY_EXISTS",ee[ee.PERMISSION_DENIED=7]="PERMISSION_DENIED",ee[ee.UNAUTHENTICATED=16]="UNAUTHENTICATED",ee[ee.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",ee[ee.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",ee[ee.ABORTED=10]="ABORTED",ee[ee.OUT_OF_RANGE=11]="OUT_OF_RANGE",ee[ee.UNIMPLEMENTED=12]="UNIMPLEMENTED",ee[ee.INTERNAL=13]="INTERNAL",ee[ee.UNAVAILABLE=14]="UNAVAILABLE",ee[ee.DATA_LOSS=15]="DATA_LOSS";class OE extends kE{S(e,n){throw new Error("Not supported by FetchConnection")}async v(e,n,r,s,i){const o=JSON.stringify(s);let a;try{const c={method:"POST",headers:r,body:o};i&&(c.credentials="include"),a=await fetch(n,c)}catch(c){const l=c;throw new H(ol(l.status),"Request failed with error: "+l.statusText)}if(!a.ok){let c=await a.json();Array.isArray(c)&&(c=c[0]);const l=c?.error?.message;throw new H(ol(a.status),`Request failed with error: ${l??a.statusText}`)}return a.json()}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function al(t){let e=0;for(const n in t)Object.prototype.hasOwnProperty.call(t,n)&&e++;return e}function Yr(t,e){for(const n in t)Object.prototype.hasOwnProperty.call(t,n)&&e(n,t[n])}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class NE extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ft{constructor(e){this.binaryString=e}static fromBase64String(e){const n=(function(s){try{return atob(s)}catch(i){throw typeof DOMException<"u"&&i instanceof DOMException?new NE("Invalid base64 string: "+i):i}})(e);return new Ft(n)}static fromUint8Array(e){const n=(function(s){let i="";for(let o=0;o<s.length;++o)i+=String.fromCharCode(s[o]);return i})(e);return new Ft(n)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return(function(n){return btoa(n)})(this.binaryString)}toUint8Array(){return(function(n){const r=new Uint8Array(n.length);for(let s=0;s<n.length;s++)r[s]=n.charCodeAt(s);return r})(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return ye(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}}Ft.EMPTY_BYTE_STRING=new Ft("");const DE=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function En(t){if(Ke(!!t,39018),typeof t=="string"){let e=0;const n=DE.exec(t);if(Ke(!!n,46558,{timestamp:t}),n[1]){let s=n[1];s=(s+"000000000").substr(0,9),e=Number(s)}const r=new Date(t);return{seconds:Math.floor(r.getTime()/1e3),nanos:e}}return{seconds:ve(t.seconds),nanos:ve(t.nanos)}}function ve(t){return typeof t=="number"?t:typeof t=="string"?Number(t):0}function Mr(t){return typeof t=="string"?Ft.fromBase64String(t):Ft.fromUint8Array(t)}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ze(t,e){const n={typeString:t};return e&&(n.value=e),n}function Qr(t,e){if(!rh(t))throw new H(K,"JSON must be an object");let n;for(const r in e)if(e[r]){const s=e[r].typeString,i="value"in e[r]?{value:e[r].value}:void 0;if(!(r in t)){n=`JSON missing required field: '${r}'`;break}const o=t[r];if(s&&typeof o!==s){n=`JSON field '${r}' must be a ${s}.`;break}if(i!==void 0&&o!==i.value){n=`Expected '${r}' field to equal '${i.value}'`;break}}if(n)throw new H(K,n);return!0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const cl=-62135596800,ll=1e6;class we{static now(){return we.fromMillis(Date.now())}static fromDate(e){return we.fromMillis(e.getTime())}static fromMillis(e){const n=Math.floor(e/1e3),r=Math.floor((e-1e3*n)*ll);return new we(n,r)}constructor(e,n){if(this.seconds=e,this.nanoseconds=n,n<0)throw new H(K,"Timestamp nanoseconds out of range: "+n);if(n>=1e9)throw new H(K,"Timestamp nanoseconds out of range: "+n);if(e<cl)throw new H(K,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new H(K,"Timestamp seconds out of range: "+e)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/ll}_compareTo(e){return this.seconds===e.seconds?ye(this.nanoseconds,e.nanoseconds):ye(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:we._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(e){if(Qr(e,we._jsonSchema))return new we(e.seconds,e.nanoseconds)}valueOf(){const e=this.seconds-cl;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}}we._jsonSchemaVersion="firestore/timestamp/1.0",we._jsonSchema={type:Ze("string",we._jsonSchemaVersion),seconds:Ze("number"),nanoseconds:Ze("number")};function ih(t){return(t?.mapValue?.fields||{}).__type__?.stringValue==="server_timestamp"}function oh(t){const e=t.mapValue.fields.__previous_value__;return ih(e)?oh(e):e}function Lr(t){const e=En(t.mapValue.fields.__local_write_time__.timestampValue);return new we(e.seconds,e.nanos)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ah="__type__",VE="__max__",as={},ch="__vector__",Bs="value";function wn(t){return"nullValue"in t?0:"booleanValue"in t?1:"integerValue"in t||"doubleValue"in t?2:"timestampValue"in t?3:"stringValue"in t?5:"bytesValue"in t?6:"referenceValue"in t?7:"geoPointValue"in t?8:"arrayValue"in t?9:"mapValue"in t?ih(t)?4:(function(n){return(((n.mapValue||{}).fields||{}).__type__||{}).stringValue===VE})(t)?9007199254740991:(function(n){return(n?.mapValue?.fields||{})[ah]?.stringValue===ch})(t)?10:11:pe(28295,{value:t})}function Hs(t,e){if(t===e)return!0;const n=wn(t);if(n!==wn(e))return!1;switch(n){case 0:case 9007199254740991:return!0;case 1:return t.booleanValue===e.booleanValue;case 4:return Lr(t).isEqual(Lr(e));case 3:return(function(s,i){if(typeof s.timestampValue=="string"&&typeof i.timestampValue=="string"&&s.timestampValue.length===i.timestampValue.length)return s.timestampValue===i.timestampValue;const o=En(s.timestampValue),a=En(i.timestampValue);return o.seconds===a.seconds&&o.nanos===a.nanos})(t,e);case 5:return t.stringValue===e.stringValue;case 6:return(function(s,i){return Mr(s.bytesValue).isEqual(Mr(i.bytesValue))})(t,e);case 7:return t.referenceValue===e.referenceValue;case 8:return(function(s,i){return ve(s.geoPointValue.latitude)===ve(i.geoPointValue.latitude)&&ve(s.geoPointValue.longitude)===ve(i.geoPointValue.longitude)})(t,e);case 2:return(function(s,i){if("integerValue"in s&&"integerValue"in i)return ve(s.integerValue)===ve(i.integerValue);if("doubleValue"in s&&"doubleValue"in i){const o=ve(s.doubleValue),a=ve(i.doubleValue);return o===a?js(o)===js(a):isNaN(o)&&isNaN(a)}return!1})(t,e);case 9:return th(t.arrayValue.values||[],e.arrayValue.values||[],Hs);case 10:case 11:return(function(s,i){const o=s.mapValue.fields||{},a=i.mapValue.fields||{};if(al(o)!==al(a))return!1;for(const c in o)if(o.hasOwnProperty(c)&&(a[c]===void 0||!Hs(o[c],a[c])))return!1;return!0})(t,e);default:return pe(52216,{left:t})}}function Fr(t,e){return(t.values||[]).find((n=>Hs(n,e)))!==void 0}function Ws(t,e){if(t===e)return 0;const n=wn(t),r=wn(e);if(n!==r)return ye(n,r);switch(n){case 0:case 9007199254740991:return 0;case 1:return ye(t.booleanValue,e.booleanValue);case 2:return(function(i,o){const a=ve(i.integerValue||i.doubleValue),c=ve(o.integerValue||o.doubleValue);return a<c?-1:a>c?1:a===c?0:isNaN(a)?isNaN(c)?0:-1:1})(t,e);case 3:return ul(t.timestampValue,e.timestampValue);case 4:return ul(Lr(t),Lr(e));case 5:return yo(t.stringValue,e.stringValue);case 6:return(function(i,o){const a=Mr(i),c=Mr(o);return a.compareTo(c)})(t.bytesValue,e.bytesValue);case 7:return(function(i,o){const a=i.split("/"),c=o.split("/");for(let l=0;l<a.length&&l<c.length;l++){const u=ye(a[l],c[l]);if(u!==0)return u}return ye(a.length,c.length)})(t.referenceValue,e.referenceValue);case 8:return(function(i,o){const a=ye(ve(i.latitude),ve(o.latitude));return a!==0?a:ye(ve(i.longitude),ve(o.longitude))})(t.geoPointValue,e.geoPointValue);case 9:return fl(t.arrayValue,e.arrayValue);case 10:return(function(i,o){const a=i.fields||{},c=o.fields||{},l=a[Bs]?.arrayValue,u=c[Bs]?.arrayValue,f=ye(l?.values?.length||0,u?.values?.length||0);return f!==0?f:fl(l,u)})(t.mapValue,e.mapValue);case 11:return(function(i,o){if(i===as&&o===as)return 0;if(i===as)return 1;if(o===as)return-1;const a=i.fields||{},c=Object.keys(a),l=o.fields||{},u=Object.keys(l);c.sort(),u.sort();for(let f=0;f<c.length&&f<u.length;++f){const d=yo(c[f],u[f]);if(d!==0)return d;const w=Ws(a[c[f]],l[u[f]]);if(w!==0)return w}return ye(c.length,u.length)})(t.mapValue,e.mapValue);default:throw pe(23264,{C:n})}}function ul(t,e){if(typeof t=="string"&&typeof e=="string"&&t.length===e.length)return ye(t,e);const n=En(t),r=En(e),s=ye(n.seconds,r.seconds);return s!==0?s:ye(n.nanos,r.nanos)}function fl(t,e){const n=t.values||[],r=e.values||[];for(let s=0;s<n.length&&s<r.length;++s){const i=Ws(n[s],r[s]);if(i)return i}return ye(n.length,r.length)}function hl(t,e){return{referenceValue:`projects/${t.projectId}/databases/${t.database}/documents/${e.path.canonicalString()}`}}function lh(t){return!!t&&"arrayValue"in t}function dl(t){return!!t&&"nullValue"in t}function pl(t){return!!t&&"doubleValue"in t&&isNaN(Number(t.doubleValue))}function ji(t){return!!t&&"mapValue"in t}function wr(t){if(t.geoPointValue)return{geoPointValue:{...t.geoPointValue}};if(t.timestampValue&&typeof t.timestampValue=="object")return{timestampValue:{...t.timestampValue}};if(t.mapValue){const e={mapValue:{fields:{}}};return Yr(t.mapValue.fields,((n,r)=>e.mapValue.fields[n]=wr(r))),e}if(t.arrayValue){const e={arrayValue:{values:[]}};for(let n=0;n<(t.arrayValue.values||[]).length;++n)e.arrayValue.values[n]=wr(t.arrayValue.values[n]);return e}return{...t}}class ml{constructor(e,n){this.position=e,this.inclusive=n}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class uh{}class at extends uh{constructor(e,n,r){super(),this.field=e,this.op=n,this.value=r}static create(e,n,r){return e.isKeyField()?n==="in"||n==="not-in"?this.createKeyFieldInFilter(e,n,r):new xE(e,n,r):n==="array-contains"?new FE(e,r):n==="in"?new UE(e,r):n==="not-in"?new $E(e,r):n==="array-contains-any"?new jE(e,r):new at(e,n,r)}static createKeyFieldInFilter(e,n,r){return n==="in"?new ME(e,r):new LE(e,r)}matches(e){const n=e.data.field(this.field);return this.op==="!="?n!==null&&n.nullValue===void 0&&this.matchesComparison(Ws(n,this.value)):n!==null&&wn(this.value)===wn(n)&&this.matchesComparison(Ws(n,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return pe(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}}class Xr extends uh{constructor(e,n){super(),this.filters=e,this.op=n,this.N=null}static create(e,n){return new Xr(e,n)}matches(e){return(function(r){return r.op==="and"})(this)?this.filters.find((n=>!n.matches(e)))===void 0:this.filters.find((n=>n.matches(e)))!==void 0}getFlattenedFilters(){return this.N!==null||(this.N=this.filters.reduce(((e,n)=>e.concat(n.getFlattenedFilters())),[])),this.N}getFilters(){return Object.assign([],this.filters)}}class xE extends at{constructor(e,n,r){super(e,n,r),this.key=be.fromName(r.referenceValue)}matches(e){const n=be.comparator(e.key,this.key);return this.matchesComparison(n)}}class ME extends at{constructor(e,n){super(e,"in",n),this.keys=fh("in",n)}matches(e){return this.keys.some((n=>n.isEqual(e.key)))}}class LE extends at{constructor(e,n){super(e,"not-in",n),this.keys=fh("not-in",n)}matches(e){return!this.keys.some((n=>n.isEqual(e.key)))}}function fh(t,e){return(e.arrayValue?.values||[]).map((n=>be.fromName(n.referenceValue)))}class FE extends at{constructor(e,n){super(e,"array-contains",n)}matches(e){const n=e.data.field(this.field);return lh(n)&&Fr(n.arrayValue,this.value)}}class UE extends at{constructor(e,n){super(e,"in",n)}matches(e){const n=e.data.field(this.field);return n!==null&&Fr(this.value.arrayValue,n)}}class $E extends at{constructor(e,n){super(e,"not-in",n)}matches(e){if(Fr(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;const n=e.data.field(this.field);return n!==null&&n.nullValue===void 0&&!Fr(this.value.arrayValue,n)}}class jE extends at{constructor(e,n){super(e,"array-contains-any",n)}matches(e){const n=e.data.field(this.field);return!(!lh(n)||!n.arrayValue.values)&&n.arrayValue.values.some((r=>Fr(this.value.arrayValue,r)))}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class vo{constructor(e,n="asc"){this.field=e,this.dir=n}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Te{static fromTimestamp(e){return new Te(e)}static min(){return new Te(new we(0,0))}static max(){return new Te(new we(253402300799,999999999))}constructor(e){this.timestamp=e}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class qs{constructor(e,n){this.comparator=e,this.root=n||Se.EMPTY}insert(e,n){return new qs(this.comparator,this.root.insert(e,n,this.comparator).copy(null,null,Se.BLACK,null,null))}remove(e){return new qs(this.comparator,this.root.remove(e,this.comparator).copy(null,null,Se.BLACK,null,null))}get(e){let n=this.root;for(;!n.isEmpty();){const r=this.comparator(e,n.key);if(r===0)return n.value;r<0?n=n.left:r>0&&(n=n.right)}return null}indexOf(e){let n=0,r=this.root;for(;!r.isEmpty();){const s=this.comparator(e,r.key);if(s===0)return n+r.left.size;s<0?r=r.left:(n+=r.left.size+1,r=r.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal(((n,r)=>(e(n,r),!1)))}toString(){const e=[];return this.inorderTraversal(((n,r)=>(e.push(`${n}:${r}`),!1))),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new cs(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new cs(this.root,e,this.comparator,!1)}getReverseIterator(){return new cs(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new cs(this.root,e,this.comparator,!0)}}class cs{constructor(e,n,r,s){this.isReverse=s,this.nodeStack=[];let i=1;for(;!e.isEmpty();)if(i=n?r(e.key,n):1,n&&s&&(i*=-1),i<0)e=this.isReverse?e.left:e.right;else{if(i===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop();const n={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return n}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;const e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}}class Se{constructor(e,n,r,s,i){this.key=e,this.value=n,this.color=r??Se.RED,this.left=s??Se.EMPTY,this.right=i??Se.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,n,r,s,i){return new Se(e??this.key,n??this.value,r??this.color,s??this.left,i??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,n,r){let s=this;const i=r(e,s.key);return s=i<0?s.copy(null,null,null,s.left.insert(e,n,r),null):i===0?s.copy(null,n,null,null,null):s.copy(null,null,null,null,s.right.insert(e,n,r)),s.fixUp()}removeMin(){if(this.left.isEmpty())return Se.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,n){let r,s=this;if(n(e,s.key)<0)s.left.isEmpty()||s.left.isRed()||s.left.left.isRed()||(s=s.moveRedLeft()),s=s.copy(null,null,null,s.left.remove(e,n),null);else{if(s.left.isRed()&&(s=s.rotateRight()),s.right.isEmpty()||s.right.isRed()||s.right.left.isRed()||(s=s.moveRedRight()),n(e,s.key)===0){if(s.right.isEmpty())return Se.EMPTY;r=s.right.min(),s=s.copy(r.key,r.value,null,null,s.right.removeMin())}s=s.copy(null,null,null,null,s.right.remove(e,n))}return s.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){const e=this.copy(null,null,Se.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){const e=this.copy(null,null,Se.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){const e=this.left.copy(null,null,!this.left.color,null,null),n=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,n)}checkMaxDepth(){const e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw pe(43730,{key:this.key,value:this.value});if(this.right.isRed())throw pe(14113,{key:this.key,value:this.value});const e=this.left.check();if(e!==this.right.check())throw pe(27949);return e+(this.isRed()?0:1)}}Se.EMPTY=null,Se.RED=!0,Se.BLACK=!1;Se.EMPTY=new class{constructor(){this.size=0}get key(){throw pe(57766)}get value(){throw pe(16141)}get color(){throw pe(16727)}get left(){throw pe(29726)}get right(){throw pe(36894)}copy(e,n,r,s,i){return this}insert(e,n,r){return new Se(e,n)}remove(e,n){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ur{constructor(e){this.comparator=e,this.data=new qs(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal(((n,r)=>(e(n),!1)))}forEachInRange(e,n){const r=this.data.getIteratorFrom(e[0]);for(;r.hasNext();){const s=r.getNext();if(this.comparator(s.key,e[1])>=0)return;n(s.key)}}forEachWhile(e,n){let r;for(r=n!==void 0?this.data.getIteratorFrom(n):this.data.getIterator();r.hasNext();)if(!e(r.getNext().key))return}firstAfterOrEqual(e){const n=this.data.getIteratorFrom(e);return n.hasNext()?n.getNext().key:null}getIterator(){return new gl(this.data.getIterator())}getIteratorFrom(e){return new gl(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let n=this;return n.size<e.size&&(n=e,e=this),e.forEach((r=>{n=n.add(r)})),n}isEqual(e){if(!(e instanceof Ur)||this.size!==e.size)return!1;const n=this.data.getIterator(),r=e.data.getIterator();for(;n.hasNext();){const s=n.getNext().key,i=r.getNext().key;if(this.comparator(s,i)!==0)return!1}return!0}toArray(){const e=[];return this.forEach((n=>{e.push(n)})),e}toString(){const e=[];return this.forEach((n=>e.push(n))),"SortedSet("+e.toString()+")"}copy(e){const n=new Ur(this.comparator);return n.data=e,n}}class gl{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class bn{constructor(e){this.fields=e,e.sort($e.comparator)}static empty(){return new bn([])}unionWith(e){let n=new Ur($e.comparator);for(const r of this.fields)n=n.add(r);for(const r of e)n=n.add(r);return new bn(n.toArray())}covers(e){for(const n of this.fields)if(n.isPrefixOf(e))return!0;return!1}isEqual(e){return th(this.fields,e.fields,((n,r)=>n.isEqual(r)))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class We{constructor(e){this.value=e}static empty(){return new We({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let n=this.value;for(let r=0;r<e.length-1;++r)if(n=(n.mapValue.fields||{})[e.get(r)],!ji(n))return null;return n=(n.mapValue.fields||{})[e.lastSegment()],n||null}}set(e,n){this.getFieldsMap(e.popLast())[e.lastSegment()]=wr(n)}setAll(e){let n=$e.emptyPath(),r={},s=[];e.forEach(((o,a)=>{if(!n.isImmediateParentOf(a)){const c=this.getFieldsMap(n);this.applyChanges(c,r,s),r={},s=[],n=a.popLast()}o?r[a.lastSegment()]=wr(o):s.push(a.lastSegment())}));const i=this.getFieldsMap(n);this.applyChanges(i,r,s)}delete(e){const n=this.field(e.popLast());ji(n)&&n.mapValue.fields&&delete n.mapValue.fields[e.lastSegment()]}isEqual(e){return Hs(this.value,e.value)}getFieldsMap(e){let n=this.value;n.mapValue.fields||(n.mapValue={fields:{}});for(let r=0;r<e.length;++r){let s=n.mapValue.fields[e.get(r)];ji(s)&&s.mapValue.fields||(s={mapValue:{fields:{}}},n.mapValue.fields[e.get(r)]=s),n=s}return n.mapValue.fields}applyChanges(e,n,r){Yr(n,((s,i)=>e[s]=i));for(const s of r)delete e[s]}clone(){return new We(wr(this.value))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class _t{constructor(e,n,r,s,i,o,a){this.key=e,this.documentType=n,this.version=r,this.readTime=s,this.createTime=i,this.data=o,this.documentState=a}static newInvalidDocument(e){return new _t(e,0,Te.min(),Te.min(),Te.min(),We.empty(),0)}static newFoundDocument(e,n,r,s){return new _t(e,1,n,Te.min(),r,s,0)}static newNoDocument(e,n){return new _t(e,2,n,Te.min(),Te.min(),We.empty(),0)}static newUnknownDocument(e,n){return new _t(e,3,n,Te.min(),Te.min(),We.empty(),2)}convertToFoundDocument(e,n){return!this.createTime.isEqual(Te.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=n,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=We.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=We.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=Te.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof _t&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new _t(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class BE{constructor(e,n=null,r=[],s=[],i=null,o=null,a=null){this.path=e,this.collectionGroup=n,this.orderBy=r,this.filters=s,this.limit=i,this.startAt=o,this.endAt=a,this.O=null}}function _l(t,e=null,n=[],r=[],s=null,i=null,o=null){return new BE(t,e,n,r,s,i,o)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class hh{constructor(e,n=null,r=[],s=[],i=null,o="F",a=null,c=null){this.path=e,this.collectionGroup=n,this.explicitOrderBy=r,this.filters=s,this.limit=i,this.limitType=o,this.startAt=a,this.endAt=c,this.q=null,this.B=null,this.$=null,this.startAt,this.endAt}}function HE(t){return t.collectionGroup!==null}function WE(t){const e=Jr(t);if(e.q===null){e.q=[];const n=new Set;for(const i of e.explicitOrderBy)e.q.push(i),n.add(i.field.canonicalString());const r=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(o){let a=new Ur($e.comparator);return o.filters.forEach((c=>{c.getFlattenedFilters().forEach((l=>{l.isInequality()&&(a=a.add(l.field))}))})),a})(e).forEach((i=>{n.has(i.canonicalString())||i.isKeyField()||e.q.push(new vo(i,r))})),n.has($e.keyField().canonicalString())||e.q.push(new vo($e.keyField(),r))}return e.q}function qE(t){const e=Jr(t);return e.B||(e.B=zE(e,WE(t))),e.B}function zE(t,e){if(t.limitType==="F")return _l(t.path,t.collectionGroup,e,t.filters,t.limit,t.startAt,t.endAt);{e=e.map((s=>{const i=s.dir==="desc"?"asc":"desc";return new vo(s.field,i)}));const n=t.endAt?new ml(t.endAt.position,t.endAt.inclusive):null,r=t.startAt?new ml(t.startAt.position,t.startAt.inclusive):null;return _l(t.path,t.collectionGroup,e,t.filters,t.limit,n,r)}}function Eo(t,e){const n=t.filters.concat([e]);return new hh(t.path,t.collectionGroup,t.explicitOrderBy.slice(),n,t.limit,t.limitType,t.startAt,t.endAt)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function dh(t,e){if(t.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:js(e)?"-0":e}}function KE(t,e){return(function(r){return typeof r=="number"&&Number.isInteger(r)&&!js(r)&&r<=Number.MAX_SAFE_INTEGER&&r>=Number.MIN_SAFE_INTEGER})(e)?(function(r){return{integerValue:""+r}})(e):dh(t,e)}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class fi{constructor(){this._=void 0}}class GE extends fi{}class JE extends fi{constructor(e){super(),this.elements=e}}class YE extends fi{constructor(e){super(),this.elements=e}}class QE extends fi{constructor(e,n){super(),this.serializer=e,this.k=n}}class mn{constructor(e,n){this.updateTime=e,this.exists=n}static none(){return new mn}static exists(e){return new mn(void 0,e)}static updateTime(e){return new mn(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}}class hi{}class ph extends hi{constructor(e,n,r,s=[]){super(),this.key=e,this.value=n,this.precondition=r,this.fieldTransforms=s,this.type=0}getFieldMask(){return null}}class ua extends hi{constructor(e,n,r,s,i=[]){super(),this.key=e,this.data=n,this.fieldMask=r,this.precondition=s,this.fieldTransforms=i,this.type=1}getFieldMask(){return this.fieldMask}}class mh extends hi{constructor(e,n){super(),this.key=e,this.precondition=n,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}}class XE extends hi{constructor(e,n){super(),this.key=e,this.precondition=n,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ZE={asc:"ASCENDING",desc:"DESCENDING"},ew={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},tw={and:"AND",or:"OR"};class nw{constructor(e,n){this.databaseId=e,this.useProto3Json=n}}function wo(t,e){return t.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function rw(t,e){return t.useProto3Json?e.toBase64():e.toUint8Array()}function sw(t,e){return wo(t,e.toTimestamp())}function br(t){return Ke(!!t,49232),Te.fromTimestamp((function(n){const r=En(n);return new we(r.seconds,r.nanos)})(t))}function fa(t,e){return bo(t,e).canonicalString()}function bo(t,e){const n=(function(s){return new me(["projects",s.projectId,"databases",s.database])})(t).child("documents");return e===void 0?n:n.child(e)}function zs(t,e){return fa(t.databaseId,e.path)}function Io(t,e){const n=(function(s){const i=me.fromString(s);return Ke(_h(i),10190,{key:i.toString()}),i})(e);if(n.get(1)!==t.databaseId.projectId)throw new H(K,"Tried to deserialize key from different project: "+n.get(1)+" vs "+t.databaseId.projectId);if(n.get(3)!==t.databaseId.database)throw new H(K,"Tried to deserialize key from different database: "+n.get(3)+" vs "+t.databaseId.database);return new be((function(s){return Ke(s.length>4&&s.get(4)==="documents",29091,{key:s.toString()}),s.popFirst(5)})(n))}function yl(t,e,n){return{name:zs(t,e),fields:n.value.mapValue.fields}}function iw(t,e){return"found"in e?(function(r,s){Ke(!!s.found,43571),s.found.name,s.found.updateTime;const i=Io(r,s.found.name),o=br(s.found.updateTime),a=s.found.createTime?br(s.found.createTime):Te.min(),c=new We({mapValue:{fields:s.found.fields}});return _t.newFoundDocument(i,o,a,c)})(t,e):"missing"in e?(function(r,s){Ke(!!s.missing,3894),Ke(!!s.readTime,22933);const i=Io(r,s.missing),o=br(s.readTime);return _t.newNoDocument(i,o)})(t,e):pe(7234,{result:e})}function ow(t,e){let n;if(e instanceof ph)n={update:yl(t,e.key,e.value)};else if(e instanceof mh)n={delete:zs(t,e.key)};else if(e instanceof ua)n={update:yl(t,e.key,e.data),updateMask:fw(e.fieldMask)};else{if(!(e instanceof XE))return pe(16599,{L:e.type});n={verify:zs(t,e.key)}}return e.fieldTransforms.length>0&&(n.updateTransforms=e.fieldTransforms.map((r=>(function(i,o){const a=o.transform;if(a instanceof GE)return{fieldPath:o.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(a instanceof JE)return{fieldPath:o.field.canonicalString(),appendMissingElements:{values:a.elements}};if(a instanceof YE)return{fieldPath:o.field.canonicalString(),removeAllFromArray:{values:a.elements}};if(a instanceof QE)return{fieldPath:o.field.canonicalString(),increment:a.k};throw pe(20930,{transform:o.transform})})(0,r)))),e.precondition.isNone||(n.currentDocument=(function(s,i){return i.updateTime!==void 0?{updateTime:sw(s,i.updateTime)}:i.exists!==void 0?{exists:i.exists}:pe(27497)})(t,e.precondition)),n}function aw(t,e){const n={structuredQuery:{}},r=e.path;let s;e.collectionGroup!==null?(s=r,n.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(s=r.popLast(),n.structuredQuery.from=[{collectionId:r.lastSegment()}]),n.parent=(function(l,u){return fa(l.databaseId,u)})(t,s);const i=(function(l){if(l.length!==0)return gh(Xr.create(l,"and"))})(e.filters);i&&(n.structuredQuery.where=i);const o=(function(l){if(l.length!==0)return l.map((u=>(function(d){return{field:Nn(d.field),direction:cw(d.dir)}})(u)))})(e.orderBy);o&&(n.structuredQuery.orderBy=o);const a=(function(l,u){return l.useProto3Json||RE(u)?u:{value:u}})(t,e.limit);return a!==null&&(n.structuredQuery.limit=a),e.startAt&&(n.structuredQuery.startAt=(function(l){return{before:l.inclusive,values:l.position}})(e.startAt)),e.endAt&&(n.structuredQuery.endAt=(function(l){return{before:!l.inclusive,values:l.position}})(e.endAt)),{M:n,parent:s}}function cw(t){return ZE[t]}function lw(t){return ew[t]}function uw(t){return tw[t]}function Nn(t){return{fieldPath:t.canonicalString()}}function gh(t){return t instanceof at?(function(n){if(n.op==="=="){if(pl(n.value))return{unaryFilter:{field:Nn(n.field),op:"IS_NAN"}};if(dl(n.value))return{unaryFilter:{field:Nn(n.field),op:"IS_NULL"}}}else if(n.op==="!="){if(pl(n.value))return{unaryFilter:{field:Nn(n.field),op:"IS_NOT_NAN"}};if(dl(n.value))return{unaryFilter:{field:Nn(n.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:Nn(n.field),op:lw(n.op),value:n.value}}})(t):t instanceof Xr?(function(n){const r=n.getFilters().map((s=>gh(s)));return r.length===1?r[0]:{compositeFilter:{op:uw(n.op),filters:r}}})(t):pe(54877,{filter:t})}function fw(t){const e=[];return t.fields.forEach((n=>e.push(n.canonicalString()))),{fieldPaths:e}}function _h(t){return t.length>=4&&t.get(0)==="projects"&&t.get(2)==="databases"}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ha(t){return new nw(t,!0)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class hw{}class dw extends hw{constructor(e,n,r,s){super(),this.authCredentials=e,this.appCheckCredentials=n,this.connection=r,this.serializer=s,this.et=!1}rt(){if(this.et)throw new H(zn,"The client has already been terminated.")}I(e,n,r,s){return this.rt(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([i,o])=>this.connection.I(e,bo(n,r),s,i,o))).catch((i=>{throw i.name==="FirebaseError"?(i.code===go&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),i):new H(Er,i.toString())}))}D(e,n,r,s,i){return this.rt(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([o,a])=>this.connection.D(e,bo(n,r),s,o,a,i))).catch((o=>{throw o.name==="FirebaseError"?(o.code===go&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),o):new H(Er,o.toString())}))}terminate(){this.et=!0,this.connection.terminate()}}async function da(t,e){const n=Jr(t),r={writes:e.map((s=>ow(n.serializer,s)))};await n.I("Commit",n.serializer.databaseId,me.emptyPath(),r)}async function pw(t,e){const n=Jr(t),r={documents:e.map((a=>zs(n.serializer,a)))},s=await n.D("BatchGetDocuments",n.serializer.databaseId,me.emptyPath(),r,e.length),i=new Map;s.forEach((a=>{const c=iw(n.serializer,a);i.set(c.key.toString(),c)}));const o=[];return e.forEach((a=>{const c=i.get(a.toString());Ke(!!c,55234,{key:a}),o.push(c)})),o}async function mw(t,e){const n=Jr(t),{M:r,parent:s}=aw(n.serializer,qE(e));return(await n.D("RunQuery",n.serializer.databaseId,s,{structuredQuery:r.structuredQuery})).filter((i=>!!i.document)).map((i=>(function(a,c,l){const u=Io(a,c.name),f=br(c.updateTime),d=c.createTime?br(c.createTime):Te.min(),w=new We({mapValue:{fields:c.fields}}),P=_t.newFoundDocument(u,f,d,w);return l?P.setHasCommittedMutations():P})(n.serializer,i.document,void 0)))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const yh="ComponentProvider",Ir=new Map;function Zr(t){if(t._terminated)throw new H(zn,"The client has already been terminated.");if(!Ir.has(t)){$s(yh,"Initializing Datastore");const e=(function(i){return new OE(i)})((function(i,o,a,c){return new wE(i,o,a,c.host,c.ssl,c.experimentalForceLongPolling,c.experimentalAutoDetectLongPolling,sh(c.experimentalLongPollingOptions),c.useFetchStreams,c.isUsingEmulator)})(t._databaseId,t.app.options.appId||"",t._persistenceKey,t._freezeSettings())),n=ha(t._databaseId),r=(function(i,o,a,c){return new dw(i,o,a,c)})(t._authCredentials,t._appCheckCredentials,e,n);Ir.set(t,r)}return Ir.get(t)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const gw=1048576,vh="firestore.googleapis.com",vl=!0;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class El{constructor(e){if(e.host===void 0){if(e.ssl!==void 0)throw new H(K,"Can't provide ssl option if host option is not set");this.host=vh,this.ssl=vl}else this.host=e.host,this.ssl=e.ssl??vl;if(this.isUsingEmulator=e.emulatorOptions!==void 0,this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e.cacheSizeBytes===void 0)this.cacheSizeBytes=41943040;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<gw)throw new H(K,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}(function(r,s,i,o){if(s===!0&&o===!0)throw new H(K,`${r} and ${i} cannot be used together.`)})("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=sh(e.experimentalLongPollingOptions??{}),(function(r){if(r.timeoutSeconds!==void 0){if(isNaN(r.timeoutSeconds))throw new H(K,`invalid long polling timeout: ${r.timeoutSeconds} (must not be NaN)`);if(r.timeoutSeconds<5)throw new H(K,`invalid long polling timeout: ${r.timeoutSeconds} (minimum allowed value is 5)`);if(r.timeoutSeconds>30)throw new H(K,`invalid long polling timeout: ${r.timeoutSeconds} (maximum allowed value is 30)`)}})(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&(function(r,s){return r.timeoutSeconds===s.timeoutSeconds})(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams}}class di{constructor(e,n,r,s){this._authCredentials=e,this._appCheckCredentials=n,this._databaseId=r,this._app=s,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new El({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new H(zn,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new H(zn,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new El(e),this._emulatorOptions=e.emulatorOptions||{},e.credentials!==void 0&&(this._authCredentials=(function(r){if(!r)return new mE;switch(r.type){case"firstParty":return new vE(r.sessionIndex||"0",r.iamToken||null,r.authTokenFactory||null);case"provider":return r.client;default:throw new H(K,"makeAuthCredentialsProvider failed due to invalid credential type")}})(e.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return(function(n){const r=Ir.get(n);r&&($s(yh,"Removing Datastore"),Ir.delete(n),r.terminate())})(this),Promise.resolve()}}function _w(t,e){const n=df(),r="(default)",s=Zo(n,"firestore/lite").getImmediate({identifier:r});if(!s._initialized){const i=gg("firestore");i&&yw(s,...i)}return s}function yw(t,e,n,r={}){t=Qn(t,di);const s=Kn(e),i=t._getSettings(),o={...i,emulatorOptions:t._getEmulatorOptions()},a=`${e}:${n}`;s&&(cf(`https://${a}`),lf("Firestore",!0)),i.host!==vh&&i.host!==a&&Qf("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used.");const c={...i,host:a,ssl:s,emulatorOptions:r};if(!gn(c,o)&&(t._setSettings(c),r.mockUserToken)){let l,u;if(typeof r.mockUserToken=="string")l=r.mockUserToken,u=Ue.MOCK_USER;else{l=yg(r.mockUserToken,t._app?.options.projectId);const f=r.mockUserToken.sub||r.mockUserToken.user_id;if(!f)throw new H(K,"mockUserToken must contain 'sub' or 'user_id' field!");u=new Ue(f)}t._authCredentials=new gE(new eh(l,u))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Xn{constructor(e,n,r){this.converter=n,this._query=r,this.type="query",this.firestore=e}withConverter(e){return new Xn(this.firestore,e,this._query)}}class ge{constructor(e,n,r){this.converter=n,this._key=r,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new Dt(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new ge(this.firestore,e,this._key)}toJSON(){return{type:ge._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(e,n,r){if(Qr(n,ge._jsonSchema))return new ge(e,r||null,new be(me.fromString(n.referencePath)))}}ge._jsonSchemaVersion="firestore/documentReference/1.0",ge._jsonSchema={type:Ze("string",ge._jsonSchemaVersion),referencePath:Ze("string")};class Dt extends Xn{constructor(e,n,r){super(e,n,(function(i){return new hh(i)})(r)),this._path=r,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){const e=this._path.popLast();return e.isEmpty()?null:new ge(this.firestore,null,new be(e))}withConverter(e){return new Dt(this.firestore,e,this._path)}}function wl(t,e,...n){if(t=Ie(t),nh("collection","path",e),t instanceof di){const r=me.fromString(e,...n);return sl(r),new Dt(t,null,r)}{if(!(t instanceof ge||t instanceof Dt))throw new H(K,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const r=t._path.child(me.fromString(e,...n));return sl(r),new Dt(t.firestore,null,r)}}function ws(t,e,...n){if(t=Ie(t),arguments.length===1&&(e=IE.newId()),nh("doc","path",e),t instanceof di){const r=me.fromString(e,...n);return rl(r),new ge(t,null,new be(r))}{if(!(t instanceof ge||t instanceof Dt))throw new H(K,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const r=t._path.child(me.fromString(e,...n));return rl(r),new ge(t.firestore,t instanceof Dt?t.converter:null,new be(r))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Qe{constructor(e){this._byteString=e}static fromBase64String(e){try{return new Qe(Ft.fromBase64String(e))}catch(n){throw new H(K,"Failed to construct data from Base64 string: "+n)}}static fromUint8Array(e){return new Qe(Ft.fromUint8Array(e))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(e){return this._byteString.isEqual(e._byteString)}toJSON(){return{type:Qe._jsonSchemaVersion,bytes:this.toBase64()}}static fromJSON(e){if(Qr(e,Qe._jsonSchema))return Qe.fromBase64String(e.bytes)}}Qe._jsonSchemaVersion="firestore/bytes/1.0",Qe._jsonSchema={type:Ze("string",Qe._jsonSchemaVersion),bytes:Ze("string")};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class pi{constructor(...e){for(let n=0;n<e.length;++n)if(e[n].length===0)throw new H(K,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new $e(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class pa{constructor(e){this._methodName=e}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class wt{constructor(e,n){if(!isFinite(e)||e<-90||e>90)throw new H(K,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(n)||n<-180||n>180)throw new H(K,"Longitude must be a number between -180 and 180, but was: "+n);this._lat=e,this._long=n}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}_compareTo(e){return ye(this._lat,e._lat)||ye(this._long,e._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:wt._jsonSchemaVersion}}static fromJSON(e){if(Qr(e,wt._jsonSchema))return new wt(e.latitude,e.longitude)}}wt._jsonSchemaVersion="firestore/geoPoint/1.0",wt._jsonSchema={type:Ze("string",wt._jsonSchemaVersion),latitude:Ze("number"),longitude:Ze("number")};/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class bt{constructor(e){this._values=(e||[]).map((n=>n))}toArray(){return this._values.map((e=>e))}isEqual(e){/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/return(function(r,s){if(r.length!==s.length)return!1;for(let i=0;i<r.length;++i)if(r[i]!==s[i])return!1;return!0})(this._values,e._values)}toJSON(){return{type:bt._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(e){if(Qr(e,bt._jsonSchema)){if(Array.isArray(e.vectorValues)&&e.vectorValues.every((n=>typeof n=="number")))return new bt(e.vectorValues);throw new H(K,"Expected 'vectorValues' field to be a number array")}}}bt._jsonSchemaVersion="firestore/vectorValue/1.0",bt._jsonSchema={type:Ze("string",bt._jsonSchemaVersion),vectorValues:Ze("object")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const vw=/^__.*__$/;class Ew{constructor(e,n,r){this.data=e,this.fieldMask=n,this.fieldTransforms=r}toMutation(e,n){return this.fieldMask!==null?new ua(e,this.data,this.fieldMask,n,this.fieldTransforms):new ph(e,this.data,n,this.fieldTransforms)}}class Eh{constructor(e,n,r){this.data=e,this.fieldMask=n,this.fieldTransforms=r}toMutation(e,n){return new ua(e,this.data,this.fieldMask,n,this.fieldTransforms)}}function wh(t){switch(t){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw pe(40011,{it:t})}}class ma{constructor(e,n,r,s,i,o){this.settings=e,this.databaseId=n,this.serializer=r,this.ignoreUndefinedProperties=s,i===void 0&&this.st(),this.fieldTransforms=i||[],this.fieldMask=o||[]}get path(){return this.settings.path}get it(){return this.settings.it}ot(e){return new ma({...this.settings,...e},this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}ut(e){const n=this.path?.child(e),r=this.ot({path:n,_t:!1});return r.ct(e),r}lt(e){const n=this.path?.child(e),r=this.ot({path:n,_t:!1});return r.st(),r}ht(e){return this.ot({path:void 0,_t:!0})}ft(e){return Ks(e,this.settings.methodName,this.settings.dt||!1,this.path,this.settings.Et)}contains(e){return this.fieldMask.find((n=>e.isPrefixOf(n)))!==void 0||this.fieldTransforms.find((n=>e.isPrefixOf(n.field)))!==void 0}st(){if(this.path)for(let e=0;e<this.path.length;e++)this.ct(this.path.get(e))}ct(e){if(e.length===0)throw this.ft("Document fields must not be empty");if(wh(this.it)&&vw.test(e))throw this.ft('Document fields cannot begin and end with "__"')}}class ww{constructor(e,n,r){this.databaseId=e,this.ignoreUndefinedProperties=n,this.serializer=r||ha(e)}Tt(e,n,r,s=!1){return new ma({it:e,methodName:n,Et:r,path:$e.emptyPath(),_t:!1,dt:s},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}}function ga(t){const e=t._freezeSettings(),n=ha(t._databaseId);return new ww(t._databaseId,!!e.ignoreUndefinedProperties,n)}function bw(t,e,n,r,s,i={}){const o=t.Tt(i.merge||i.mergeFields?2:0,e,n,s);_a("Data must be an object, but it was:",o,r);const a=bh(r,o);let c,l;if(i.merge)c=new bn(o.fieldMask),l=o.fieldTransforms;else if(i.mergeFields){const u=[];for(const f of i.mergeFields){const d=To(e,f,n);if(!o.contains(d))throw new H(K,`Field '${d}' is specified in your field mask but missing from your input data.`);Th(u,d)||u.push(d)}c=new bn(u),l=o.fieldTransforms.filter((f=>c.covers(f.field)))}else c=null,l=o.fieldTransforms;return new Ew(new We(a),c,l)}class mi extends pa{_toFieldTransform(e){if(e.it!==2)throw e.it===1?e.ft(`${this._methodName}() can only appear at the top level of your update data`):e.ft(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return e.fieldMask.push(e.path),null}isEqual(e){return e instanceof mi}}function Iw(t,e,n,r){const s=t.Tt(1,e,n);_a("Data must be an object, but it was:",s,r);const i=[],o=We.empty();Yr(r,((c,l)=>{const u=ya(e,c,n);l=Ie(l);const f=s.lt(u);if(l instanceof mi)i.push(u);else{const d=es(l,f);d!=null&&(i.push(u),o.set(u,d))}}));const a=new bn(i);return new Eh(o,a,s.fieldTransforms)}function Tw(t,e,n,r,s,i){const o=t.Tt(1,e,n),a=[To(e,r,n)],c=[s];if(i.length%2!=0)throw new H(K,`Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let d=0;d<i.length;d+=2)a.push(To(e,i[d])),c.push(i[d+1]);const l=[],u=We.empty();for(let d=a.length-1;d>=0;--d)if(!Th(l,a[d])){const w=a[d];let P=c[d];P=Ie(P);const k=o.lt(w);if(P instanceof mi)l.push(w);else{const L=es(P,k);L!=null&&(l.push(w),u.set(w,L))}}const f=new bn(l);return new Eh(u,f,o.fieldTransforms)}function Sw(t,e,n,r=!1){return es(n,t.Tt(r?4:3,e))}function es(t,e){if(Ih(t=Ie(t)))return _a("Unsupported field value:",e,t),bh(t,e);if(t instanceof pa)return(function(r,s){if(!wh(s.it))throw s.ft(`${r._methodName}() can only be used with update() and set()`);if(!s.path)throw s.ft(`${r._methodName}() is not currently supported inside arrays`);const i=r._toFieldTransform(s);i&&s.fieldTransforms.push(i)})(t,e),null;if(t===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),t instanceof Array){if(e.settings._t&&e.it!==4)throw e.ft("Nested arrays are not supported");return(function(r,s){const i=[];let o=0;for(const a of r){let c=es(a,s.ht(o));c==null&&(c={nullValue:"NULL_VALUE"}),i.push(c),o++}return{arrayValue:{values:i}}})(t,e)}return(function(r,s){if((r=Ie(r))===null)return{nullValue:"NULL_VALUE"};if(typeof r=="number")return KE(s.serializer,r);if(typeof r=="boolean")return{booleanValue:r};if(typeof r=="string")return{stringValue:r};if(r instanceof Date){const i=we.fromDate(r);return{timestampValue:wo(s.serializer,i)}}if(r instanceof we){const i=new we(r.seconds,1e3*Math.floor(r.nanoseconds/1e3));return{timestampValue:wo(s.serializer,i)}}if(r instanceof wt)return{geoPointValue:{latitude:r.latitude,longitude:r.longitude}};if(r instanceof Qe)return{bytesValue:rw(s.serializer,r._byteString)};if(r instanceof ge){const i=s.databaseId,o=r.firestore._databaseId;if(!o.isEqual(i))throw s.ft(`Document reference is for database ${o.projectId}/${o.database} but should be for database ${i.projectId}/${i.database}`);return{referenceValue:fa(r.firestore._databaseId||s.databaseId,r._key.path)}}if(r instanceof bt)return(function(o,a){return{mapValue:{fields:{[ah]:{stringValue:ch},[Bs]:{arrayValue:{values:o.toArray().map((l=>{if(typeof l!="number")throw a.ft("VectorValues must only contain numeric values.");return dh(a.serializer,l)}))}}}}}})(r,s);throw s.ft(`Unsupported field value: ${ui(r)}`)})(t,e)}function bh(t,e){const n={};return(function(s){for(const i in s)if(Object.prototype.hasOwnProperty.call(s,i))return!1;return!0})(t)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):Yr(t,((r,s)=>{const i=es(s,e.ut(r));i!=null&&(n[r]=i)})),{mapValue:{fields:n}}}function Ih(t){return!(typeof t!="object"||t===null||t instanceof Array||t instanceof Date||t instanceof we||t instanceof wt||t instanceof Qe||t instanceof ge||t instanceof pa||t instanceof bt)}function _a(t,e,n){if(!Ih(n)||!rh(n)){const r=ui(n);throw r==="an object"?e.ft(t+" a custom object"):e.ft(t+" "+r)}}function To(t,e,n){if((e=Ie(e))instanceof pi)return e._internalPath;if(typeof e=="string")return ya(t,e);throw Ks("Field path arguments must be of type string or ",t,!1,void 0,n)}const Aw=new RegExp("[~\\*/\\[\\]]");function ya(t,e,n){if(e.search(Aw)>=0)throw Ks(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,t,!1,void 0,n);try{return new pi(...e.split("."))._internalPath}catch{throw Ks(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,t,!1,void 0,n)}}function Ks(t,e,n,r,s){const i=r&&!r.isEmpty(),o=s!==void 0;let a=`Function ${e}() called with invalid data`;n&&(a+=" (via `toFirestore()`)"),a+=". ";let c="";return(i||o)&&(c+=" (found",i&&(c+=` in field ${r}`),o&&(c+=` in document ${s}`),c+=")"),new H(K,a+t+c)}function Th(t,e){return t.some((n=>n.isEqual(e)))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Sh{constructor(e,n,r,s,i){this._firestore=e,this._userDataWriter=n,this._key=r,this._document=s,this._converter=i}get id(){return this._key.path.lastSegment()}get ref(){return new ge(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){const e=new Ah(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}get(e){if(this._document){const n=this._document.data.field(Rw("DocumentSnapshot.get",e));if(n!==null)return this._userDataWriter.convertValue(n)}}}class Ah extends Sh{data(){return super.data()}}class Pw{constructor(e,n){this._docs=n,this.query=e}get docs(){return[...this._docs]}get size(){return this.docs.length}get empty(){return this.docs.length===0}forEach(e,n){this._docs.forEach(e,n)}}function Rw(t,e){return typeof e=="string"?ya(t,e):e instanceof pi?e._internalPath:e._delegate._internalPath}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class va{}class Cw extends va{}function kw(t,e,...n){let r=[];e instanceof va&&r.push(e),r=r.concat(n),(function(i){const o=i.filter((c=>c instanceof wa)).length,a=i.filter((c=>c instanceof Ea)).length;if(o>1||o>0&&a>0)throw new H(K,"InvalidQuery. When using composite filters, you cannot use more than one filter at the top level. Consider nesting the multiple filters within an `and(...)` statement. For example: change `query(query, where(...), or(...))` to `query(query, and(where(...), or(...)))`.")})(r);for(const s of r)t=s._apply(t);return t}class Ea extends Cw{constructor(e,n,r){super(),this._field=e,this._op=n,this._value=r,this.type="where"}static _create(e,n,r){return new Ea(e,n,r)}_apply(e){const n=this._parse(e);return Ph(e._query,n),new Xn(e.firestore,e.converter,Eo(e._query,n))}_parse(e){const n=ga(e.firestore);return(function(i,o,a,c,l,u,f){let d;if(l.isKeyField()){if(u==="array-contains"||u==="array-contains-any")throw new H(K,`Invalid Query. You can't perform '${u}' queries on documentId().`);if(u==="in"||u==="not-in"){Il(f,u);const P=[];for(const k of f)P.push(bl(c,i,k));d={arrayValue:{values:P}}}else d=bl(c,i,f)}else u!=="in"&&u!=="not-in"&&u!=="array-contains-any"||Il(f,u),d=Sw(a,o,f,u==="in"||u==="not-in");return at.create(l,u,d)})(e._query,"where",n,e.firestore._databaseId,this._field,this._op,this._value)}}class wa extends va{constructor(e,n){super(),this.type=e,this._queryConstraints=n}static _create(e,n){return new wa(e,n)}_parse(e){const n=this._queryConstraints.map((r=>r._parse(e))).filter((r=>r.getFilters().length>0));return n.length===1?n[0]:Xr.create(n,this._getOperator())}_apply(e){const n=this._parse(e);return n.getFilters().length===0?e:((function(s,i){let o=s;const a=i.getFlattenedFilters();for(const c of a)Ph(o,c),o=Eo(o,c)})(e._query,n),new Xn(e.firestore,e.converter,Eo(e._query,n)))}_getQueryConstraints(){return this._queryConstraints}_getOperator(){return this.type==="and"?"and":"or"}}function bl(t,e,n){if(typeof(n=Ie(n))=="string"){if(n==="")throw new H(K,"Invalid query. When querying with documentId(), you must provide a valid document ID, but it was an empty string.");if(!HE(e)&&n.indexOf("/")!==-1)throw new H(K,`Invalid query. When querying a collection by documentId(), you must provide a plain document ID, but '${n}' contains a '/' character.`);const r=e.path.child(me.fromString(n));if(!be.isDocumentKey(r))throw new H(K,`Invalid query. When querying a collection group by documentId(), the value provided must result in a valid document path, but '${r}' is not because it has an odd number of segments (${r.length}).`);return hl(t,new be(r))}if(n instanceof ge)return hl(t,n._key);throw new H(K,`Invalid query. When querying with documentId(), you must provide a valid string or a DocumentReference, but it was: ${ui(n)}.`)}function Il(t,e){if(!Array.isArray(t)||t.length===0)throw new H(K,`Invalid Query. A non-empty array is required for '${e.toString()}' filters.`)}function Ph(t,e){const n=(function(s,i){for(const o of s)for(const a of o.getFlattenedFilters())if(i.indexOf(a.op)>=0)return a.op;return null})(t.filters,(function(s){switch(s){case"!=":return["!=","not-in"];case"array-contains-any":case"in":return["not-in"];case"not-in":return["array-contains-any","in","not-in","!="];default:return[]}})(e.op));if(n!==null)throw n===e.op?new H(K,`Invalid query. You cannot use more than one '${e.op.toString()}' filter.`):new H(K,`Invalid query. You cannot use '${e.op.toString()}' filters with '${n.toString()}' filters.`)}class Ow{convertValue(e,n="none"){switch(wn(e)){case 0:return null;case 1:return e.booleanValue;case 2:return ve(e.integerValue||e.doubleValue);case 3:return this.convertTimestamp(e.timestampValue);case 4:return this.convertServerTimestamp(e,n);case 5:return e.stringValue;case 6:return this.convertBytes(Mr(e.bytesValue));case 7:return this.convertReference(e.referenceValue);case 8:return this.convertGeoPoint(e.geoPointValue);case 9:return this.convertArray(e.arrayValue,n);case 11:return this.convertObject(e.mapValue,n);case 10:return this.convertVectorValue(e.mapValue);default:throw pe(62114,{value:e})}}convertObject(e,n){return this.convertObjectMap(e.fields,n)}convertObjectMap(e,n="none"){const r={};return Yr(e,((s,i)=>{r[s]=this.convertValue(i,n)})),r}convertVectorValue(e){const n=e.fields?.[Bs].arrayValue?.values?.map((r=>ve(r.doubleValue)));return new bt(n)}convertGeoPoint(e){return new wt(ve(e.latitude),ve(e.longitude))}convertArray(e,n){return(e.values||[]).map((r=>this.convertValue(r,n)))}convertServerTimestamp(e,n){switch(n){case"previous":const r=oh(e);return r==null?null:this.convertValue(r,n);case"estimate":return this.convertTimestamp(Lr(e));default:return null}}convertTimestamp(e){const n=En(e);return new we(n.seconds,n.nanos)}convertDocumentKey(e,n){const r=me.fromString(e);Ke(_h(r),9688,{name:e});const s=new xr(r.get(1),r.get(3)),i=new be(r.popFirst(5));return s.isEqual(n)||ca(`Document ${i} contains a document reference within a different database (${s.projectId}/${s.database}) which is not supported. It will be treated as a reference in the current database (${n.projectId}/${n.database}) instead.`),i}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Nw(t,e,n){let r;return r=t?t.toFirestore(e):e,r}class Rh extends Ow{constructor(e){super(),this.firestore=e}convertBytes(e){return new Qe(e)}convertReference(e){const n=this.convertDocumentKey(e,this.firestore._databaseId);return new ge(this.firestore,null,n)}}function Dw(t){const e=Zr((t=Qn(t,ge)).firestore),n=new Rh(t.firestore);return pw(e,[t._key]).then((r=>{Ke(r.length===1,15618);const s=r[0];return new Sh(t.firestore,n,t._key,s.isFoundDocument()?s:null,t.converter)}))}function Vw(t){(function(s){if(s.limitType==="L"&&s.explicitOrderBy.length===0)throw new H(Zf,"limitToLast() queries require specifying at least one orderBy() clause")})((t=Qn(t,Xn))._query);const e=Zr(t.firestore),n=new Rh(t.firestore);return mw(e,t._query).then((r=>{const s=r.map((i=>new Ah(t.firestore,n,i.key,i,t.converter)));return t._query.limitType==="L"&&s.reverse(),new Pw(t,s)}))}function xw(t,e,n,...r){const s=ga((t=Qn(t,ge)).firestore);let i;return i=typeof(e=Ie(e))=="string"||e instanceof pi?Tw(s,"updateDoc",t._key,e,n,r):Iw(s,"updateDoc",t._key,e),da(Zr(t.firestore),[i.toMutation(t._key,mn.exists(!0))])}function Mw(t){return da(Zr((t=Qn(t,ge)).firestore),[new mh(t._key,mn.none())])}function Lw(t,e){const n=ws(t=Qn(t,Dt)),r=Nw(t.converter,e),s=bw(ga(t.firestore),"addDoc",n._key,r,n.converter!==null,{});return da(Zr(t.firestore),[s.toMutation(n._key,mn.exists(!1))]).then((()=>n))}(function(){(function(n){Yn=n})(`${Gn}_lite`),Wn(new _n("firestore/lite",((e,{instanceIdentifier:n,options:r})=>{const s=e.getProvider("app").getImmediate(),i=new di(new _E(e.getProvider("auth-internal")),new EE(s,e.getProvider("app-check-internal")),(function(a,c){if(!Object.prototype.hasOwnProperty.apply(a.options,["projectId"]))throw new H(K,'"projectId" not provided in firebase.initializeApp.');return new xr(a.options.projectId,c)})(s,n),s);return r&&i._setSettings(r),i}),"PUBLIC").setMultipleInstances(!0)),nn("firestore-lite",Zc,""),nn("firestore-lite",Zc,"esm2020")})();const Fw={apiKey:"AIzaSyDEjrIme5TCdnflAooLs9rsCpmFR82TtBo",authDomain:"vue-prueba-b6421.firebaseapp.com",projectId:"vue-prueba-b6421",storageBucket:"vue-prueba-b6421.firebasestorage.app",messagingSenderId:"757577292865",appId:"1:757577292865:web:f99fa36a899f5d0fd0bac0"},Uw=hf(Fw),ls=nE(Uw),rr=_w(),$w="modulepreload",jw=function(t){return"/FinalM8.2/"+t},Tl={},us=function(e,n,r){let s=Promise.resolve();if(n&&n.length>0){let c=function(l){return Promise.all(l.map(u=>Promise.resolve(u).then(f=>({status:"fulfilled",value:f}),f=>({status:"rejected",reason:f}))))};document.getElementsByTagName("link");const o=document.querySelector("meta[property=csp-nonce]"),a=o?.nonce||o?.getAttribute("nonce");s=c(n.map(l=>{if(l=jw(l),l in Tl)return;Tl[l]=!0;const u=l.endsWith(".css"),f=u?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${l}"]${f}`))return;const d=document.createElement("link");if(d.rel=u?"stylesheet":$w,u||(d.as="script"),d.crossOrigin="",d.href=l,a&&d.setAttribute("nonce",a),document.head.appendChild(d),u)return new Promise((w,P)=>{d.addEventListener("load",w),d.addEventListener("error",()=>P(new Error(`Unable to preload CSS for ${l}`)))})}))}function i(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return s.then(o=>{for(const a of o||[])a.status==="rejected"&&i(a.reason);return e().catch(i)})},Sl=async(t,e,n)=>{await ba().currentUser()?n():n({name:"login"})},Tr=og({history:Mm("/FinalM8.2/"),routes:[{path:"/",name:"home",component:()=>us(()=>import("./HomeView-BtVuaIXG.js"),__vite__mapDeps([0,1])),beforeEnter:Sl},{path:"/editar/:id",name:"editar",component:()=>us(()=>import("./EditarView-Du6tJKxF.js"),__vite__mapDeps([2,3])),beforeEnter:Sl},{path:"/login",name:"login",component:()=>us(()=>import("./LoginView-DVM9wPvW.js"),__vite__mapDeps([4,5]))},{path:"/register",name:"register",component:()=>us(()=>import("./RegisterView-BGoNp_jx.js"),__vite__mapDeps([6,7]))}]}),Al=ju("database",{state:()=>({documents:[],loadingDoc:!1}),actions:{async getUrls(){if(this.documents.length===0){this.loadingDoc=!0;try{const t=kw(wl(rr,"Cursos"));(await Vw(t)).forEach(n=>{this.documents.push({id:n.id,...n.data()})})}catch(t){console.log(t)}finally{this.loadingDoc=!1}}},async addUrl(t,e="",n="",r="9990"){try{const s={nombre:t,descripcion:e,duracion:n,precio:r,codigo:`000${this.documents.length+1}`,cupos:"10",estado:!0,img:"",inscritos:"0"},i=await Lw(wl(rr,"Cursos"),s);this.documents.push({...s,id:i.id})}catch(s){console.log(s)}},async leerUrl(t){try{const e=ws(rr,"Cursos",t);return(await Dw(e)).data().name}catch(e){console.log("leerUrl",e)}},async updateUrl(t,e,n,r,s){try{const i=ws(rr,"Cursos",t);await xw(i,{nombre:e,descripcion:n,duracion:r,precio:s}),this.documents=this.documents.map(o=>o.id===t?{...o,nombre:e,descripcion:n,duracion:r,precio:s}:o),Tr.push({name:"home"})}catch(i){console.log("updateUrl error:",i)}},async deleteUrl(t){try{const e=ws(rr,"Cursos",t);await Mw(e),this.documents=this.documents.filter(n=>n.id!==t)}catch(e){console.log(e)}}}}),ba=ju("userStore",{state:()=>({userData:null,loadingUser:!1}),actions:{async registerUser(t,e){this.loadingUser=!0;try{const{user:n}=await $y(ls,t,e);this.userData={email:n.email,uid:n.uid},Tr.push({name:"home"})}catch(n){console.log(n)}finally{this.loadingUser=!1}},async loginUser(t,e){this.loadingUser=!0;try{const{user:n}=await jy(ls,t,e);this.userData={email:n.email,uid:n.uid},Tr.push({name:"home"})}catch(n){console.log(n)}finally{this.loadingUser=!1}},async logoutUser(){Al().$reset();try{await qy(ls),this.userData=null,Tr.push({name:"login"})}catch(e){console.log(e)}},currentUser(){return new Promise((t,e)=>{const n=Wy(ls,r=>{r?this.userData={email:r.email,uid:r.uid}:(this.userData=null,Al().$reset()),t(r),n()})})}}}),Bw=(t,e)=>{const n=t.__vccOpts||t;for(const[r,s]of e)n[r]=s;return n},Hw={__name:"NavBar",setup(t){const e=ba();return(n,r)=>{const s=Vd("router-link");return Dn(),Qi("nav",null,[ke(s,{to:"/"},{default:hs(()=>[...r[1]||(r[1]=[ms("Home |",-1)])]),_:1}),qo("h3",null,xl(He(e).userData?.email),1),He(e).userData?.email?(Dn(),Qi("button",{key:0,onClick:r[0]||(r[0]=(...i)=>He(e).logoutUser&&He(e).logoutUser(...i))}," Logout ")):Ti("",!0),He(e).userData?.email?Ti("",!0):(Dn(),Xi(s,{key:1,to:"/register"},{default:hs(()=>[...r[2]||(r[2]=[ms(" Register | ",-1)])]),_:1})),He(e).userData?.email?Ti("",!0):(Dn(),Xi(s,{key:2,to:"/login"},{default:hs(()=>[...r[3]||(r[3]=[ms(" Login ",-1)])]),_:1}))])}}},Ww=Bw(Hw,[["__scopeId","data-v-55fdd2b6"]]),qw={__name:"App",setup(t){return ba(),(e,n)=>(Dn(),Qi(mt,null,[ke(Ww),ke(He(ef))],64))}},Ia=Qp(qw);Ia.use(em());Ia.use(Tr);Ia.mount("#app");export{mt as F,Bw as _,qo as a,Jw as b,Qi as c,ba as d,Ti as e,ke as f,He as g,Kw as h,ms as i,Tr as j,Sd as k,Yw as l,Dn as o,Uo as r,xl as t,Al as u,Gw as v,zw as w};
