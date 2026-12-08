<!DOCTYPE html>
<!-- セキュリティ強化：ユーザーHTMLの許可リスト無害化と画像URL検証を適用。認証・暗号鍵方式は変更しない。 -->

<html lang="ja">
<head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" name="viewport"/>
<title>でじ帖 - Offline Diary</title>
<script>
const lucideSVGs = {
    "lock": `<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-lock-keyhole-open-icon lucide-lock-keyhole-open"><circle cx="12" cy="16" r="1"/><rect width="18" height="12" x="3" y="10" rx="2"/><path d="M7 10V7a5 5 0 0 1 9.33-2.5"/></svg>`,
    
    "shield-alert": `<svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-shield-alert-icon lucide-shield-alert"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="M12 8v4"/><path d="M12 16h.01"/></svg>`,
    
    "trash-2": `<svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2 2 2 0 0 1 2 2 2 2 0 0 1 2 2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>`,
    
    "calendar-search": `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-calendar-search-icon lucide-calendar-search"><path d="M16 2v4"/><path d="M21 11.75V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h7.25"/><path d="m22 22-1.875-1.875"/><path d="M3 10h18"/><path d="M8 2v4"/><circle cx="18" cy="18" r="3"/></svg>`,
    
    "home": `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>`,
    
    "camera": `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-camera-icon lucide-camera"><path d="M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"/><circle cx="12" cy="13" r="3"/></svg>`,

    "book-open": `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path></svg>`,

    "calendar": `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>`,

    "image": `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>`,

    "tag": `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"></path><line x1="7" y1="7" x2="7.01" y2="7"></line></svg>`,

    "settings": `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-settings-icon lucide-settings"><path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"/><circle cx="12" cy="12" r="3"/></svg>`,

    "calendar-plus": `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line><line x1="15" y1="16" x2="21" y2="16"></line><line x1="18" y1="13" x2="18" y2="19"></line></svg>`,

    "pen": `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>`,

    "pen-tool": `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 22 22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-pen-tool-icon lucide-pen-tool"><path d="M15.707 21.293a1 1 0 0 1-1.414 0l-1.586-1.586a1 1 0 0 1 0-1.414l5.586-5.586a1 1 0 0 1 1.414 0l1.586 1.586a1 1 0 0 1 0 1.414z"/><path d="m18 13-1.375-6.874a1 1 0 0 0-.746-.776L3.235 2.028a1 1 0 0 0-1.207 1.207L5.35 15.879a1 1 0 0 0 .776.746L13 18"/><path d="m2.3 2.3 7.286 7.286"/><circle cx="11" cy="11" r="2"/></svg>`,

    "chevron-left": `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chevron-left"><path d="m15 18-6-6 6-6"/></svg>`,
    "chevron-right": `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chevron-right"><path d="m9 18 6-6-6-6"/></svg>`,
    "edit-3": `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"></path><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z"></path></svg>`,
    "arrow-left": `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5"></path><path d="m12 19-7-7 7-7"></path></svg>`,
    "x": `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg>`,
    "more-vertical": `<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="5" r="1.7"></circle><circle cx="12" cy="12" r="1.7"></circle><circle cx="12" cy="19" r="1.7"></circle></svg>`,
    "memo": `<svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="18" rx="2"></rect><path d="M8 8h8"></path><path d="M8 12h8"></path><path d="M8 16h5"></path></svg>`,
    "bookmark": `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1z"></path></svg>`,
    "download": `<svg xmlns="http://www.w3.org/2000/svg" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/></svg>`
};


function createIcons(root = document) {
    // 画面遷移時は対象ビュー内だけを走査し、全画面の再スキャンを避ける。
    const scope = root && typeof root.querySelectorAll === 'function' ? root : document;
    if (scope.matches && scope.matches('[data-lucide]')) {
        const name = scope.getAttribute('data-lucide');
        if (lucideSVGs[name]) {
            scope.innerHTML = lucideSVGs[name];
            scope.removeAttribute('data-lucide');
        }
    }
    scope.querySelectorAll('[data-lucide]').forEach(el => {
        const name = el.getAttribute('data-lucide');
        if (lucideSVGs[name]) {
            el.innerHTML = lucideSVGs[name];
            el.removeAttribute('data-lucide');
        }
    });
}
</script>
<script>
!function(t,e){"object"==typeof exports&&"undefined"!=typeof module?module.exports=e():"function"==typeof define&&define.amd?define(e):(t="undefined"!=typeof globalThis?globalThis:t||self).Chart=e()}(this,(function(){"use strict";var t=Object.freeze({__proto__:null,get Colors(){return Jo},get Decimation(){return ta},get Filler(){return ba},get Legend(){return Ma},get SubTitle(){return Pa},get Title(){return ka},get Tooltip(){return Na}});function e(){}const i=(()=>{let t=0;return()=>t++})();function s(t){return null==t}function n(t){if(Array.isArray&&Array.isArray(t))return!0;const e=Object.prototype.toString.call(t);return"[object"===e.slice(0,7)&&"Array]"===e.slice(-6)}function o(t){return null!==t&&"[object Object]"===Object.prototype.toString.call(t)}function a(t){return("number"==typeof t||t instanceof Number)&&isFinite(+t)}function r(t,e){return a(t)?t:e}function l(t,e){return void 0===t?e:t}const h=(t,e)=>"string"==typeof t&&t.endsWith("%")?parseFloat(t)/100:+t/e,c=(t,e)=>"string"==typeof t&&t.endsWith("%")?parseFloat(t)/100*e:+t;function d(t,e,i){if(t&&"function"==typeof t.call)return t.apply(i,e)}function u(t,e,i,s){let a,r,l;if(n(t))if(r=t.length,s)for(a=r-1;a>=0;a--)e.call(i,t[a],a);else for(a=0;a<r;a++)e.call(i,t[a],a);else if(o(t))for(l=Object.keys(t),r=l.length,a=0;a<r;a++)e.call(i,t[l[a]],l[a])}function f(t,e){let i,s,n,o;if(!t||!e||t.length!==e.length)return!1;for(i=0,s=t.length;i<s;++i)if(n=t[i],o=e[i],n.datasetIndex!==o.datasetIndex||n.index!==o.index)return!1;return!0}function g(t){if(n(t))return t.map(g);if(o(t)){const e=Object.create(null),i=Object.keys(t),s=i.length;let n=0;for(;n<s;++n)e[i[n]]=g(t[i[n]]);return e}return t}function p(t){return-1===["__proto__","prototype","constructor"].indexOf(t)}function m(t,e,i,s){if(!p(t))return;const n=e[t],a=i[t];o(n)&&o(a)?x(n,a,s):e[t]=g(a)}function x(t,e,i){const s=n(e)?e:[e],a=s.length;if(!o(t))return t;const r=(i=i||{}).merger||m;let l;for(let e=0;e<a;++e){if(l=s[e],!o(l))continue;const n=Object.keys(l);for(let e=0,s=n.length;e<s;++e)r(n[e],t,l,i)}return t}function b(t,e){return x(t,e,{merger:_})}function _(t,e,i){if(!p(t))return;const s=e[t],n=i[t];o(s)&&o(n)?b(s,n):Object.prototype.hasOwnProperty.call(e,t)||(e[t]=g(n))}const y={"":t=>t,x:t=>t.x,y:t=>t.y};function v(t){const e=t.split("."),i=[];let s="";for(const t of e)s+=t,s.endsWith("\\")?s=s.slice(0,-1)+".":(i.push(s),s="");return i}function M(t,e){const i=y[e]||(y[e]=function(t){const e=v(t);return t=>{for(const i of e){if(""===i)break;t=t&&t[i]}return t}}(e));return i(t)}function w(t){return t.charAt(0).toUpperCase()+t.slice(1)}const k=t=>void 0!==t,S=t=>"function"==typeof t,P=(t,e)=>{if(t.size!==e.size)return!1;for(const i of t)if(!e.has(i))return!1;return!0};function D(t){return"mouseup"===t.type||"click"===t.type||"contextmenu"===t.type}const C=Math.PI,O=2*C,A=O+C,T=Number.POSITIVE_INFINITY,L=C/180,E=C/2,R=C/4,I=2*C/3,z=Math.log10,F=Math.sign;function V(t,e,i){return Math.abs(t-e)<i}function B(t){const e=Math.round(t);t=V(t,e,t/1e3)?e:t;const i=Math.pow(10,Math.floor(z(t))),s=t/i;return(s<=1?1:s<=2?2:s<=5?5:10)*i}function W(t){const e=[],i=Math.sqrt(t);let s;for(s=1;s<i;s++)t%s==0&&(e.push(s),e.push(t/s));return i===(0|i)&&e.push(i),e.sort(((t,e)=>t-e)).pop(),e}function N(t){return!function(t){return"symbol"==typeof t||"object"==typeof t&&null!==t&&!(Symbol.toPrimitive in t||"toString"in t||"valueOf"in t)}(t)&&!isNaN(parseFloat(t))&&isFinite(t)}function H(t,e){const i=Math.round(t);return i-e<=t&&i+e>=t}function j(t,e,i){let s,n,o;for(s=0,n=t.length;s<n;s++)o=t[s][i],isNaN(o)||(e.min=Math.min(e.min,o),e.max=Math.max(e.max,o))}function $(t){return t*(C/180)}function Y(t){return t*(180/C)}function U(t){if(!a(t))return;let e=1,i=0;for(;Math.round(t*e)/e!==t;)e*=10,i++;return i}function X(t,e){const i=e.x-t.x,s=e.y-t.y,n=Math.sqrt(i*i+s*s);let o=Math.atan2(s,i);return o<-.5*C&&(o+=O),{angle:o,distance:n}}function q(t,e){return Math.sqrt(Math.pow(e.x-t.x,2)+Math.pow(e.y-t.y,2))}function K(t,e){return(t-e+A)%O-C}function G(t){return(t%O+O)%O}function J(t,e,i,s){const n=G(t),o=G(e),a=G(i),r=G(o-n),l=G(a-n),h=G(n-o),c=G(n-a);return n===o||n===a||s&&o===a||r>l&&h<c}function Z(t,e,i){return Math.max(e,Math.min(i,t))}function Q(t){return Z(t,-32768,32767)}function tt(t,e,i,s=1e-6){return t>=Math.min(e,i)-s&&t<=Math.max(e,i)+s}function et(t,e,i){i=i||(i=>t[i]<e);let s,n=t.length-1,o=0;for(;n-o>1;)s=o+n>>1,i(s)?o=s:n=s;return{lo:o,hi:n}}const it=(t,e,i,s)=>et(t,i,s?s=>{const n=t[s][e];return n<i||n===i&&t[s+1][e]===i}:s=>t[s][e]<i),st=(t,e,i)=>et(t,i,(s=>t[s][e]>=i));function nt(t,e,i){let s=0,n=t.length;for(;s<n&&t[s]<e;)s++;for(;n>s&&t[n-1]>i;)n--;return s>0||n<t.length?t.slice(s,n):t}const ot=["push","pop","shift","splice","unshift"];function at(t,e){t._chartjs?t._chartjs.listeners.push(e):(Object.defineProperty(t,"_chartjs",{configurable:!0,enumerable:!1,value:{listeners:[e]}}),ot.forEach((e=>{const i="_onData"+w(e),s=t[e];Object.defineProperty(t,e,{configurable:!0,enumerable:!1,value(...e){const n=s.apply(this,e);return t._chartjs.listeners.forEach((t=>{"function"==typeof t[i]&&t[i](...e)})),n}})})))}function rt(t,e){const i=t._chartjs;if(!i)return;const s=i.listeners,n=s.indexOf(e);-1!==n&&s.splice(n,1),s.length>0||(ot.forEach((e=>{delete t[e]})),delete t._chartjs)}function lt(t){const e=new Set(t);return e.size===t.length?t:Array.from(e)}const ht="undefined"==typeof window?function(t){return t()}:window.requestAnimationFrame;function ct(t,e){let i=[],s=!1;return function(...n){i=n,s||(s=!0,ht.call(window,(()=>{s=!1,t.apply(e,i)})))}}function dt(t,e){let i;return function(...s){return e?(clearTimeout(i),i=setTimeout(t,e,s)):t.apply(this,s),e}}const ut=t=>"start"===t?"left":"end"===t?"right":"center",ft=(t,e,i)=>"start"===t?e:"end"===t?i:(e+i)/2,gt=(t,e,i,s)=>t===(s?"left":"right")?i:"center"===t?(e+i)/2:e;function pt(t,e,i){const n=e.length;let o=0,a=n;if(t._sorted){const{iScale:r,vScale:l,_parsed:h}=t,c=t.dataset&&t.dataset.options?t.dataset.options.spanGaps:null,d=r.axis,{min:u,max:f,minDefined:g,maxDefined:p}=r.getUserBounds();if(g){if(o=Math.min(it(h,d,u).lo,i?n:it(e,d,r.getPixelForValue(u)).lo),c){const t=h.slice(0,o+1).reverse().findIndex((t=>!s(t[l.axis])));o-=Math.max(0,t)}o=Z(o,0,n-1)}if(p){let t=Math.max(it(h,r.axis,f,!0).hi+1,i?0:it(e,d,r.getPixelForValue(f),!0).hi+1);if(c){const e=h.slice(t-1).findIndex((t=>!s(t[l.axis])));t+=Math.max(0,e)}a=Z(t,o,n)-o}else a=n-o}return{start:o,count:a}}function mt(t){const{xScale:e,yScale:i,_scaleRanges:s}=t,n={xmin:e.min,xmax:e.max,ymin:i.min,ymax:i.max};if(!s)return t._scaleRanges=n,!0;const o=s.xmin!==e.min||s.xmax!==e.max||s.ymin!==i.min||s.ymax!==i.max;return Object.assign(s,n),o}class xt{constructor(){this._request=null,this._charts=new Map,this._running=!1,this._lastDate=void 0}_notify(t,e,i,s){const n=e.listeners[s],o=e.duration;n.forEach((s=>s({chart:t,initial:e.initial,numSteps:o,currentStep:Math.min(i-e.start,o)})))}_refresh(){this._request||(this._running=!0,this._request=ht.call(window,(()=>{this._update(),this._request=null,this._running&&this._refresh()})))}_update(t=Date.now()){let e=0;this._charts.forEach(((i,s)=>{if(!i.running||!i.items.length)return;const n=i.items;let o,a=n.length-1,r=!1;for(;a>=0;--a)o=n[a],o._active?(o._total>i.duration&&(i.duration=o._total),o.tick(t),r=!0):(n[a]=n[n.length-1],n.pop());r&&(s.draw(),this._notify(s,i,t,"progress")),n.length||(i.running=!1,this._notify(s,i,t,"complete"),i.initial=!1),e+=n.length})),this._lastDate=t,0===e&&(this._running=!1)}_getAnims(t){const e=this._charts;let i=e.get(t);return i||(i={running:!1,initial:!0,items:[],listeners:{complete:[],progress:[]}},e.set(t,i)),i}listen(t,e,i){this._getAnims(t).listeners[e].push(i)}add(t,e){e&&e.length&&this._getAnims(t).items.push(...e)}has(t){return this._getAnims(t).items.length>0}start(t){const e=this._charts.get(t);e&&(e.running=!0,e.start=Date.now(),e.duration=e.items.reduce(((t,e)=>Math.max(t,e._duration)),0),this._refresh())}running(t){if(!this._running)return!1;const e=this._charts.get(t);return!!(e&&e.running&&e.items.length)}stop(t){const e=this._charts.get(t);if(!e||!e.items.length)return;const i=e.items;let s=i.length-1;for(;s>=0;--s)i[s].cancel();e.items=[],this._notify(t,e,Date.now(),"complete")}remove(t){return this._charts.delete(t)}}var bt=new xt;

function _t(t){return t+.5|0}const yt=(t,e,i)=>Math.max(Math.min(t,i),e);function vt(t){return yt(_t(2.55*t),0,255)}function Mt(t){return yt(_t(255*t),0,255)}function wt(t){return yt(_t(t/2.55)/100,0,1)}function kt(t){return yt(_t(100*t),0,100)}const St={0:0,1:1,2:2,3:3,4:4,5:5,6:6,7:7,8:8,9:9,A:10,B:11,C:12,D:13,E:14,F:15,a:10,b:11,c:12,d:13,e:14,f:15},Pt=[..."0123456789ABCDEF"],Dt=t=>Pt[15&t],Ct=t=>Pt[(240&t)>>4]+Pt[15&t],Ot=t=>(240&t)>>4==(15&t);function At(t){var e=(t=>Ot(t.r)&&Ot(t.g)&&Ot(t.b)&&Ot(t.a))(t)?Dt:Ct;return t?"#"+e(t.r)+e(t.g)+e(t.b)+((t,e)=>t<255?e(t):"")(t.a,e):void 0}const Tt=/^(hsla?|hwb|hsv)\(\s*([-+.e\d]+)(?:deg)?[\s,]+([-+.e\d]+)%[\s,]+([-+.e\d]+)%(?:[\s,]+([-+.e\d]+)(%)?)?\s*\)$/;function Lt(t,e,i){const s=e*Math.min(i,1-i),n=(e,n=(e+t/30)%12)=>i-s*Math.max(Math.min(n-3,9-n,1),-1);return[n(0),n(8),n(4)]}function Et(t,e,i){const s=(s,n=(s+t/60)%6)=>i-i*e*Math.max(Math.min(n,4-n,1),0);return[s(5),s(3),s(1)]}function Rt(t,e,i){const s=Lt(t,1,.5);let n;for(e+i>1&&(n=1/(e+i),e*=n,i*=n),n=0;n<3;n++)s[n]*=1-e-i,s[n]+=e;return s}function It(t){const e=t.r/255,i=t.g/255,s=t.b/255,n=Math.max(e,i,s),o=Math.min(e,i,s),a=(n+o)/2;let r,l,h;return n!==o&&(h=n-o,l=a>.5?h/(2-n-o):h/(n+o),r=function(t,e,i,s,n){return t===n?(e-i)/s+(e<i?6:0):e===n?(i-t)/s+2:(t-e)/s+4}(e,i,s,h,n),r=60*r+.5),[0|r,l||0,a]}function zt(t,e,i,s){return(Array.isArray(e)?t(e[0],e[1],e[2]):t(e,i,s)).map(Mt)}function Ft(t,e,i){return zt(Lt,t,e,i)}function Vt(t){return(t%360+360)%360}function Bt(t){const e=Tt.exec(t);let i,s=255;if(!e)return;e[5]!==i&&(s=e[6]?vt(+e[5]):Mt(+e[5]));const n=Vt(+e[2]),o=+e[3]/100,a=+e[4]/100;return i="hwb"===e[1]?function(t,e,i){return zt(Rt,t,e,i)}(n,o,a):"hsv"===e[1]?function(t,e,i){return zt(Et,t,e,i)}(n,o,a):Ft(n,o,a),{r:i[0],g:i[1],b:i[2],a:s}}const Wt={x:"dark",Z:"light",Y:"re",X:"blu",W:"gr",V:"medium",U:"slate",A:"ee",T:"ol",S:"or",B:"ra",C:"lateg",D:"ights",R:"in",Q:"turquois",E:"hi",P:"ro",O:"al",N:"le",M:"de",L:"yello",F:"en",K:"ch",G:"arks",H:"ea",I:"ightg",J:"wh"},Nt={OiceXe:"f0f8ff",antiquewEte:"faebd7",aqua:"ffff",aquamarRe:"7fffd4",azuY:"f0ffff",beige:"f5f5dc",bisque:"ffe4c4",black:"0",blanKedOmond:"ffebcd",Xe:"ff",XeviTet:"8a2be2",bPwn:"a52a2a",burlywood:"deb887",caMtXe:"5f9ea0",KartYuse:"7fff00",KocTate:"d2691e",cSO:"ff7f50",cSnflowerXe:"6495ed",cSnsilk:"fff8dc",crimson:"dc143c",cyan:"ffff",xXe:"8b",xcyan:"8b8b",xgTMnPd:"b8860b",xWay:"a9a9a9",xgYF:"6400",xgYy:"a9a9a9",xkhaki:"bdb76b",xmagFta:"8b008b",xTivegYF:"556b2f",xSange:"ff8c00",xScEd:"9932cc",xYd:"8b0000",xsOmon:"e9967a",xsHgYF:"8fbc8f",xUXe:"483d8b",xUWay:"2f4f4f",xUgYy:"2f4f4f",xQe:"ced1",xviTet:"9400d3",dAppRk:"ff1493",dApskyXe:"bfff",dimWay:"696969",dimgYy:"696969",dodgerXe:"1e90ff",fiYbrick:"b22222",flSOwEte:"fffaf0",foYstWAn:"228b22",fuKsia:"ff00ff",gaRsbSo:"dcdcdc",ghostwEte:"f8f8ff",gTd:"ffd700",gTMnPd:"daa520",Way:"808080",gYF:"8000",gYFLw:"adff2f",gYy:"808080",honeyMw:"f0fff0",hotpRk:"ff69b4",RdianYd:"cd5c5c",Rdigo:"4b0082",ivSy:"fffff0",khaki:"f0e68c",lavFMr:"e6e6fa",lavFMrXsh:"fff0f5",lawngYF:"7cfc00",NmoncEffon:"fffacd",ZXe:"add8e6",ZcSO:"f08080",Zcyan:"e0ffff",ZgTMnPdLw:"fafad2",ZWay:"d3d3d3",ZgYF:"90ee90",ZgYy:"d3d3d3",ZpRk:"ffb6c1",ZsOmon:"ffa07a",ZsHgYF:"20b2aa",ZskyXe:"87cefa",ZUWay:"778899",ZUgYy:"778899",ZstAlXe:"b0c4de",ZLw:"ffffe0",lime:"ff00",limegYF:"32cd32",lRF:"faf0e6",magFta:"ff00ff",maPon:"800000",VaquamarRe:"66cdaa",VXe:"cd",VScEd:"ba55d3",VpurpN:"9370db",VsHgYF:"3cb371",VUXe:"7b68ee",VsprRggYF:"fa9a",VQe:"48d1cc",VviTetYd:"c71585",midnightXe:"191970",mRtcYam:"f5fffa",mistyPse:"ffe4e1",moccasR:"ffe4b5",navajowEte:"ffdead",navy:"80",Tdlace:"fdf5e6",Tive:"808000",TivedBb:"6b8e23",Sange:"ffa500",SangeYd:"ff4500",ScEd:"da70d6",pOegTMnPd:"eee8aa",pOegYF:"98fb98",pOeQe:"afeeee",pOeviTetYd:"db7093",papayawEp:"ffefd5",pHKpuff:"ffdab9",peru:"cd853f",pRk:"ffc0cb",plum:"dda0dd",powMrXe:"b0e0e6",purpN:"800080",YbeccapurpN:"663399",Yd:"ff0000",Psybrown:"bc8f8f",PyOXe:"4169e1",saddNbPwn:"8b4513",sOmon:"fa8072",sandybPwn:"f4a460",sHgYF:"2e8b57",sHshell:"fff5ee",siFna:"a0522d",silver:"c0c0c0",skyXe:"87ceeb",UXe:"6a5acd",UWay:"708090",UgYy:"708090",snow:"fffafa",sprRggYF:"ff7f",stAlXe:"4682b4",tan:"d2b48c",teO:"8080",tEstN:"d8bfd8",tomato:"ff6347",Qe:"40e0d0",viTet:"ee82ee",JHt:"f5deb3",wEte:"ffffff",wEtesmoke:"f5f5f5",Lw:"ffff00",LwgYF:"9acd32"};let Ht;function jt(t){Ht||(Ht=function(){const t={},e=Object.keys(Nt),i=Object.keys(Wt);let s,n,o,a,r;for(s=0;s<e.length;s++){for(a=r=e[s],n=0;n<i.length;n++)o=i[n],r=r.replace(o,Wt[o]);o=parseInt(Nt[a],16),t[r]=[o>>16&255,o>>8&255,255&o]}return t}(),Ht.transparent=[0,0,0,0]);const e=Ht[t.toLowerCase()];return e&&{r:e[0],g:e[1],b:e[2],a:4===e.length?e[3]:255}}const $t=/^rgba?\(\s*([-+.\d]+)(%)?[\s,]+([-+.e\d]+)(%)?[\s,]+([-+.e\d]+)(%)?(?:[\s,/]+([-+.e\d]+)(%)?)?\s*\)$/;const Yt=t=>t<=.0031308?12.92*t:1.055*Math.pow(t,1/2.4)-.055,Ut=t=>t<=.04045?t/12.92:Math.pow((t+.055)/1.055,2.4);function Xt(t,e,i){if(t){let s=It(t);s[e]=Math.max(0,Math.min(s[e]+s[e]*i,0===e?360:1)),s=Ft(s),t.r=s[0],t.g=s[1],t.b=s[2]}}function qt(t,e){return t?Object.assign(e||{},t):t}function Kt(t){var e={r:0,g:0,b:0,a:255};return Array.isArray(t)?t.length>=3&&(e={r:t[0],g:t[1],b:t[2],a:255},t.length>3&&(e.a=Mt(t[3]))):(e=qt(t,{r:0,g:0,b:0,a:1})).a=Mt(e.a),e}function Gt(t){return"r"===t.charAt(0)?function(t){const e=$t.exec(t);let i,s,n,o=255;if(e){if(e[7]!==i){const t=+e[7];o=e[8]?vt(t):yt(255*t,0,255)}return i=+e[1],s=+e[3],n=+e[5],i=255&(e[2]?vt(i):yt(i,0,255)),s=255&(e[4]?vt(s):yt(s,0,255)),n=255&(e[6]?vt(n):yt(n,0,255)),{r:i,g:s,b:n,a:o}}}(t):Bt(t)}class Jt{constructor(t){if(t instanceof Jt)return t;const e=typeof t;let i;var s,n,o;"object"===e?i=Kt(t):"string"===e&&(o=(s=t).length,"#"===s[0]&&(4===o||5===o?n={r:255&17*St[s[1]],g:255&17*St[s[2]],b:255&17*St[s[3]],a:5===o?17*St[s[4]]:255}:7!==o&&9!==o||(n={r:St[s[1]]<<4|St[s[2]],g:St[s[3]]<<4|St[s[4]],b:St[s[5]]<<4|St[s[6]],a:9===o?St[s[7]]<<4|St[s[8]]:255})),i=n||jt(t)||Gt(t)),this._rgb=i,this._valid=!!i}get valid(){return this._valid}get rgb(){var t=qt(this._rgb);return t&&(t.a=wt(t.a)),t}set rgb(t){this._rgb=Kt(t)}rgbString(){return this._valid?(t=this._rgb)&&(t.a<255?`rgba(${t.r}, ${t.g}, ${t.b}, ${wt(t.a)})`:`rgb(${t.r}, ${t.g}, ${t.b})`):void 0;var t}hexString(){return this._valid?At(this._rgb):void 0}hslString(){return this._valid?function(t){if(!t)return;const e=It(t),i=e[0],s=kt(e[1]),n=kt(e[2]);return t.a<255?`hsla(${i}, ${s}%, ${n}%, ${wt(t.a)})`:`hsl(${i}, ${s}%, ${n}%)`}(this._rgb):void 0}mix(t,e){if(t){const i=this.rgb,s=t.rgb;let n;const o=e===n?.5:e,a=2*o-1,r=i.a-s.a,l=((a*r==-1?a:(a+r)/(1+a*r))+1)/2;n=1-l,i.r=255&l*i.r+n*s.r+.5,i.g=255&l*i.g+n*s.g+.5,i.b=255&l*i.b+n*s.b+.5,i.a=o*i.a+(1-o)*s.a,this.rgb=i}return this}interpolate(t,e){return t&&(this._rgb=function(t,e,i){const s=Ut(wt(t.r)),n=Ut(wt(t.g)),o=Ut(wt(t.b));return{r:Mt(Yt(s+i*(Ut(wt(e.r))-s))),g:Mt(Yt(n+i*(Ut(wt(e.g))-n))),b:Mt(Yt(o+i*(Ut(wt(e.b))-o))),a:t.a+i*(e.a-t.a)}}(this._rgb,t._rgb,e)),this}clone(){return new Jt(this.rgb)}alpha(t){return this._rgb.a=Mt(t),this}clearer(t){return this._rgb.a*=1-t,this}greyscale(){const t=this._rgb,e=_t(.3*t.r+.59*t.g+.11*t.b);return t.r=t.g=t.b=e,this}opaquer(t){return this._rgb.a*=1+t,this}negate(){const t=this._rgb;return t.r=255-t.r,t.g=255-t.g,t.b=255-t.b,this}lighten(t){return Xt(this._rgb,2,t),this}darken(t){return Xt(this._rgb,2,-t),this}saturate(t){return Xt(this._rgb,1,t),this}desaturate(t){return Xt(this._rgb,1,-t),this}rotate(t){return function(t,e){var i=It(t);i[0]=Vt(i[0]+e),i=Ft(i),t.r=i[0],t.g=i[1],t.b=i[2]}(this._rgb,t),this}}function Zt(t){if(t&&"object"==typeof t){const e=t.toString();return"[object CanvasPattern]"===e||"[object CanvasGradient]"===e}return!1}function Qt(t){return Zt(t)?t:new Jt(t)}function te(t){return Zt(t)?t:new Jt(t).saturate(.5).darken(.1).hexString()}const ee=["x","y","borderWidth","radius","tension"],ie=["color","borderColor","backgroundColor"];const se=new Map;function ne(t,e,i){return function(t,e){e=e||{};const i=t+JSON.stringify(e);let s=se.get(i);return s||(s=new Intl.NumberFormat(t,e),se.set(i,s)),s}(e,i).format(t)}const oe={values:t=>n(t)?t:""+t,numeric(t,e,i){if(0===t)return"0";const s=this.chart.options.locale;let n,o=t;if(i.length>1){const e=Math.max(Math.abs(i[0].value),Math.abs(i[i.length-1].value));(e<1e-4||e>1e15)&&(n="scientific"),o=function(t,e){let i=e.length>3?e[2].value-e[1].value:e[1].value-e[0].value;Math.abs(i)>=1&&t!==Math.floor(t)&&(i=t-Math.floor(t));return i}(t,i)}const a=z(Math.abs(o)),r=isNaN(a)?1:Math.max(Math.min(-1*Math.floor(a),20),0),l={notation:n,minimumFractionDigits:r,maximumFractionDigits:r};return Object.assign(l,this.options.ticks.format),ne(t,s,l)},logarithmic(t,e,i){if(0===t)return"0";const s=i[e].significand||t/Math.pow(10,Math.floor(z(t)));return[1,2,3,5,10,15].includes(s)||e>.8*i.length?oe.numeric.call(this,t,e,i):""}};var ae={formatters:oe};const re=Object.create(null),le=Object.create(null);function he(t,e){if(!e)return t;const i=e.split(".");for(let e=0,s=i.length;e<s;++e){const s=i[e];t=t[s]||(t[s]=Object.create(null))}return t}function ce(t,e,i){return"string"==typeof e?x(he(t,e),i):x(he(t,""),e)}class de{constructor(t,e){this.animation=void 0,this.backgroundColor="rgba(0,0,0,0.1)",this.borderColor="rgba(0,0,0,0.1)",this.color="#666",this.datasets={},this.devicePixelRatio=t=>t.chart.platform.getDevicePixelRatio(),this.elements={},this.events=["mousemove","mouseout","click","touchstart","touchmove"],this.font={family:"'Helvetica Neue', 'Helvetica', 'Arial', sans-serif",size:12,style:"normal",lineHeight:1.2,weight:null},this.hover={},this.hoverBackgroundColor=(t,e)=>te(e.backgroundColor),this.hoverBorderColor=(t,e)=>te(e.borderColor),this.hoverColor=(t,e)=>te(e.color),this.indexAxis="x",this.interaction={mode:"nearest",intersect:!0,includeInvisible:!1},this.maintainAspectRatio=!0,this.onHover=null,this.onClick=null,this.parsing=!0,this.plugins={},this.responsive=!0,this.scale=void 0,this.scales={},this.showLine=!0,this.drawActiveElementsOnTop=!0,this.describe(t),this.apply(e)}set(t,e){return ce(this,t,e)}get(t){return he(this,t)}describe(t,e){return ce(le,t,e)}override(t,e){return ce(re,t,e)}route(t,e,i,s){const n=he(this,t),a=he(this,i),r="_"+e;Object.defineProperties(n,{[r]:{value:n[e],writable:!0},[e]:{enumerable:!0,get(){const t=this[r],e=a[s];return o(t)?Object.assign({},e,t):l(t,e)},set(t){this[r]=t}}})}apply(t){t.forEach((t=>t(this)))}}var ue=new de({_scriptable:t=>!t.startsWith("on"),_indexable:t=>"events"!==t,hover:{_fallback:"interaction"},interaction:{_scriptable:!1,_indexable:!1}},[function(t){t.set("animation",{delay:void 0,duration:1e3,easing:"easeOutQuart",fn:void 0,from:void 0,loop:void 0,to:void 0,type:void 0}),t.describe("animation",{_fallback:!1,_indexable:!1,_scriptable:t=>"onProgress"!==t&&"onComplete"!==t&&"fn"!==t}),t.set("animations",{colors:{type:"color",properties:ie},numbers:{type:"number",properties:ee}}),t.describe("animations",{_fallback:"animation"}),t.set("transitions",{active:{animation:{duration:400}},resize:{animation:{duration:0}},show:{animations:{colors:{from:"transparent"},visible:{type:"boolean",duration:0}}},hide:{animations:{colors:{to:"transparent"},visible:{type:"boolean",easing:"linear",fn:t=>0|t}}}})},function(t){t.set("layout",{autoPadding:!0,padding:{top:0,right:0,bottom:0,left:0}})},function(t){t.set("scale",{display:!0,offset:!1,reverse:!1,beginAtZero:!1,bounds:"ticks",clip:!0,grace:0,grid:{display:!0,lineWidth:1,drawOnChartArea:!0,drawTicks:!0,tickLength:8,tickWidth:(t,e)=>e.lineWidth,tickColor:(t,e)=>e.color,offset:!1},border:{display:!0,dash:[],dashOffset:0,width:1},title:{display:!1,text:"",padding:{top:4,bottom:4}},ticks:{minRotation:0,maxRotation:50,mirror:!1,textStrokeWidth:0,textStrokeColor:"",padding:3,display:!0,autoSkip:!0,autoSkipPadding:3,labelOffset:0,callback:ae.formatters.values,minor:{},major:{},align:"center",crossAlign:"near",showLabelBackdrop:!1,backdropColor:"rgba(255, 255, 255, 0.75)",backdropPadding:2}}),t.route("scale.ticks","color","","color"),t.route("scale.grid","color","","borderColor"),t.route("scale.border","color","","borderColor"),t.route("scale.title","color","","color"),t.describe("scale",{_fallback:!1,_scriptable:t=>!t.startsWith("before")&&!t.startsWith("after")&&"callback"!==t&&"parser"!==t,_indexable:t=>"borderDash"!==t&&"tickBorderDash"!==t&&"dash"!==t}),t.describe("scales",{_fallback:"scale"}),t.describe("scale.ticks",{_scriptable:t=>"backdropPadding"!==t&&"callback"!==t,_indexable:t=>"backdropPadding"!==t})}]);function fe(){return"undefined"!=typeof window&&"undefined"!=typeof document}function ge(t){let e=t.parentNode;return e&&"[object ShadowRoot]"===e.toString()&&(e=e.host),e}function pe(t,e,i){let s;return"string"==typeof t?(s=parseInt(t,10),-1!==t.indexOf("%")&&(s=s/100*e.parentNode[i])):s=t,s}const me=t=>t.ownerDocument.defaultView.getComputedStyle(t,null);function xe(t,e){return me(t).getPropertyValue(e)}const be=["top","right","bottom","left"];function _e(t,e,i){const s={};i=i?"-"+i:"";for(let n=0;n<4;n++){const o=be[n];s[o]=parseFloat(t[e+"-"+o+i])||0}return s.width=s.left+s.right,s.height=s.top+s.bottom,s}const ye=(t,e,i)=>(t>0||e>0)&&(!i||!i.shadowRoot);function ve(t,e){if("native"in t)return t;const{canvas:i,currentDevicePixelRatio:s}=e,n=me(i),o="border-box"===n.boxSizing,a=_e(n,"padding"),r=_e(n,"border","width"),{x:l,y:h,box:c}=function(t,e){const i=t.touches,s=i&&i.length?i[0]:t,{offsetX:n,offsetY:o}=s;let a,r,l=!1;if(ye(n,o,t.target))a=n,r=o;else{const t=e.getBoundingClientRect();a=s.clientX-t.left,r=s.clientY-t.top,l=!0}return{x:a,y:r,box:l}}(t,i),d=a.left+(c&&r.left),u=a.top+(c&&r.top);let{width:f,height:g}=e;return o&&(f-=a.width+r.width,g-=a.height+r.height),{x:Math.round((l-d)/f*i.width/s),y:Math.round((h-u)/g*i.height/s)}}const Me=t=>Math.round(10*t)/10;function we(t,e,i,s){const n=me(t),o=_e(n,"margin"),a=pe(n.maxWidth,t,"clientWidth")||T,r=pe(n.maxHeight,t,"clientHeight")||T,l=function(t,e,i){let s,n;if(void 0===e||void 0===i){const o=t&&ge(t);if(o){const t=o.getBoundingClientRect(),a=me(o),r=_e(a,"border","width"),l=_e(a,"padding");e=t.width-l.width-r.width,i=t.height-l.height-r.height,s=pe(a.maxWidth,o,"clientWidth"),n=pe(a.maxHeight,o,"clientHeight")}else e=t.clientWidth,i=t.clientHeight}return{width:e,height:i,maxWidth:s||T,maxHeight:n||T}}(t,e,i);let{width:h,height:c}=l;if("content-box"===n.boxSizing){const t=_e(n,"border","width"),e=_e(n,"padding");h-=e.width+t.width,c-=e.height+t.height}h=Math.max(0,h-o.width),c=Math.max(0,s?h/s:c-o.height),h=Me(Math.min(h,a,l.maxWidth)),c=Me(Math.min(c,r,l.maxHeight)),h&&!c&&(c=Me(h/2));return(void 0!==e||void 0!==i)&&s&&l.height&&c>l.height&&(c=l.height,h=Me(Math.floor(c*s))),{width:h,height:c}}function ke(t,e,i){const s=e||1,n=Math.floor(t.height*s),o=Math.floor(t.width*s);t.height=Math.floor(t.height),t.width=Math.floor(t.width);const a=t.canvas;return a.style&&(i||!a.style.height&&!a.style.width)&&(a.style.height=`${t.height}px`,a.style.width=`${t.width}px`),(t.currentDevicePixelRatio!==s||a.height!==n||a.width!==o)&&(t.currentDevicePixelRatio=s,a.height=n,a.width=o,t.ctx.setTransform(s,0,0,s,0,0),!0)}const Se=function(){let t=!1;try{const e={get passive(){return t=!0,!1}};fe()&&(window.addEventListener("test",null,e),window.removeEventListener("test",null,e))}catch(t){}return t}();function Pe(t,e){const i=xe(t,e),s=i&&i.match(/^(\d+)(\.\d+)?px$/);return s?+s[1]:void 0}function De(t){return!t||s(t.size)||s(t.family)?null:(t.style?t.style+" ":"")+(t.weight?t.weight+" ":"")+t.size+"px "+t.family}function Ce(t,e,i,s,n){let o=e[n];return o||(o=e[n]=t.measureText(n).width,i.push(n)),o>s&&(s=o),s}function Oe(t,e,i,s){let o=(s=s||{}).data=s.data||{},a=s.garbageCollect=s.garbageCollect||[];s.font!==e&&(o=s.data={},a=s.garbageCollect=[],s.font=e),t.save(),t.font=e;let r=0;const l=i.length;let h,c,d,u,f;for(h=0;h<l;h++)if(u=i[h],null==u||n(u)){if(n(u))for(c=0,d=u.length;c<d;c++)f=u[c],null==f||n(f)||(r=Ce(t,o,a,r,f))}else r=Ce(t,o,a,r,u);t.restore();const g=a.length/2;if(g>i.length){for(h=0;h<g;h++)delete o[a[h]];a.splice(0,g)}return r}function Ae(t,e,i){const s=t.currentDevicePixelRatio,n=0!==i?Math.max(i/2,.5):0;return Math.round((e-n)*s)/s+n}function Te(t,e){(e||t)&&((e=e||t.getContext("2d")).save(),e.resetTransform(),e.clearRect(0,0,t.width,t.height),e.restore())}function Le(t,e,i,s){Ee(t,e,i,s,null)}function Ee(t,e,i,s,n){let o,a,r,l,h,c,d,u;const f=e.pointStyle,g=e.rotation,p=e.radius;let m=(g||0)*L;if(f&&"object"==typeof f&&(o=f.toString(),"[object HTMLImageElement]"===o||"[object HTMLCanvasElement]"===o))return t.save(),t.translate(i,s),t.rotate(m),t.drawImage(f,-f.width/2,-f.height/2,f.width,f.height),void t.restore();if(!(isNaN(p)||p<=0)){switch(t.beginPath(),f){default:n?t.ellipse(i,s,n/2,p,0,0,O):t.arc(i,s,p,0,O),t.closePath();break;case"triangle":c=n?n/2:p,t.moveTo(i+Math.sin(m)*c,s-Math.cos(m)*p),m+=I,t.lineTo(i+Math.sin(m)*c,s-Math.cos(m)*p),m+=I,t.lineTo(i+Math.sin(m)*c,s-Math.cos(m)*p),t.closePath();break;case"rectRounded":h=.516*p,l=p-h,a=Math.cos(m+R)*l,d=Math.cos(m+R)*(n?n/2-h:l),r=Math.sin(m+R)*l,u=Math.sin(m+R)*(n?n/2-h:l),t.arc(i-d,s-r,h,m-C,m-E),t.arc(i+u,s-a,h,m-E,m),t.arc(i+d,s+r,h,m,m+E),t.arc(i-u,s+a,h,m+E,m+C),t.closePath();break;case"rect":if(!g){l=Math.SQRT1_2*p,c=n?n/2:l,t.rect(i-c,s-l,2*c,2*l);break}m+=R;case"rectRot":d=Math.cos(m)*(n?n/2:p),a=Math.cos(m)*p,r=Math.sin(m)*p,u=Math.sin(m)*(n?n/2:p),t.moveTo(i-d,s-r),t.lineTo(i+u,s-a),t.lineTo(i+d,s+r),t.lineTo(i-u,s+a),t.closePath();break;case"crossRot":m+=R;case"cross":d=Math.cos(m)*(n?n/2:p),a=Math.cos(m)*p,r=Math.sin(m)*p,u=Math.sin(m)*(n?n/2:p),t.moveTo(i-d,s-r),t.lineTo(i+d,s+r),t.moveTo(i+u,s-a),t.lineTo(i-u,s+a);break;case"star":d=Math.cos(m)*(n?n/2:p),a=Math.cos(m)*p,r=Math.sin(m)*p,u=Math.sin(m)*(n?n/2:p),t.moveTo(i-d,s-r),t.lineTo(i+d,s+r),t.moveTo(i+u,s-a),t.lineTo(i-u,s+a),m+=R,d=Math.cos(m)*(n?n/2:p),a=Math.cos(m)*p,r=Math.sin(m)*p,u=Math.sin(m)*(n?n/2:p),t.moveTo(i-d,s-r),t.lineTo(i+d,s+r),t.moveTo(i+u,s-a),t.lineTo(i-u,s+a);break;case"line":a=n?n/2:Math.cos(m)*p,r=Math.sin(m)*p,t.moveTo(i-a,s-r),t.lineTo(i+a,s+r);break;case"dash":t.moveTo(i,s),t.lineTo(i+Math.cos(m)*(n?n/2:p),s+Math.sin(m)*p);break;case!1:t.closePath()}t.fill(),e.borderWidth>0&&t.stroke()}}function Re(t,e,i){return i=i||.5,!e||t&&t.x>e.left-i&&t.x<e.right+i&&t.y>e.top-i&&t.y<e.bottom+i}function Ie(t,e){t.save(),t.beginPath(),t.rect(e.left,e.top,e.right-e.left,e.bottom-e.top),t.clip()}function ze(t){t.restore()}function Fe(t,e,i,s,n){if(!e)return t.lineTo(i.x,i.y);if("middle"===n){const s=(e.x+i.x)/2;t.lineTo(s,e.y),t.lineTo(s,i.y)}else"after"===n!=!!s?t.lineTo(e.x,i.y):t.lineTo(i.x,e.y);t.lineTo(i.x,i.y)}function Ve(t,e,i,s){if(!e)return t.lineTo(i.x,i.y);t.bezierCurveTo(s?e.cp1x:e.cp2x,s?e.cp1y:e.cp2y,s?i.cp2x:i.cp1x,s?i.cp2y:i.cp1y,i.x,i.y)}function Be(t,e,i,s,n){if(n.strikethrough||n.underline){const o=t.measureText(s),a=e-o.actualBoundingBoxLeft,r=e+o.actualBoundingBoxRight,l=i-o.actualBoundingBoxAscent,h=i+o.actualBoundingBoxDescent,c=n.strikethrough?(l+h)/2:h;t.strokeStyle=t.fillStyle,t.beginPath(),t.lineWidth=n.decorationWidth||2,t.moveTo(a,c),t.lineTo(r,c),t.stroke()}}function We(t,e){const i=t.fillStyle;t.fillStyle=e.color,t.fillRect(e.left,e.top,e.width,e.height),t.fillStyle=i}function Ne(t,e,i,o,a,r={}){const l=n(e)?e:[e],h=r.strokeWidth>0&&""!==r.strokeColor;let c,d;for(t.save(),t.font=a.string,function(t,e){e.translation&&t.translate(e.translation[0],e.translation[1]),s(e.rotation)||t.rotate(e.rotation),e.color&&(t.fillStyle=e.color),e.textAlign&&(t.textAlign=e.textAlign),e.textBaseline&&(t.textBaseline=e.textBaseline)}(t,r),c=0;c<l.length;++c)d=l[c],r.backdrop&&We(t,r.backdrop),h&&(r.strokeColor&&(t.strokeStyle=r.strokeColor),s(r.strokeWidth)||(t.lineWidth=r.strokeWidth),t.strokeText(d,i,o,r.maxWidth)),t.fillText(d,i,o,r.maxWidth),Be(t,i,o,d,r),o+=Number(a.lineHeight);t.restore()}function He(t,e){const{x:i,y:s,w:n,h:o,radius:a}=e;t.arc(i+a.topLeft,s+a.topLeft,a.topLeft,1.5*C,C,!0),t.lineTo(i,s+o-a.bottomLeft),t.arc(i+a.bottomLeft,s+o-a.bottomLeft,a.bottomLeft,C,E,!0),t.lineTo(i+n-a.bottomRight,s+o),t.arc(i+n-a.bottomRight,s+o-a.bottomRight,a.bottomRight,E,0,!0),t.lineTo(i+n,s+a.topRight),t.arc(i+n-a.topRight,s+a.topRight,a.topRight,0,-E,!0),t.lineTo(i+a.topLeft,s)}function je(t,e=[""],i,s,n=(()=>t[0])){const o=i||t;void 0===s&&(s=ti("_fallback",t));const a={[Symbol.toStringTag]:"Object",_cacheable:!0,_scopes:t,_rootScopes:o,_fallback:s,_getTarget:n,override:i=>je([i,...t],e,o,s)};return new Proxy(a,{deleteProperty:(e,i)=>(delete e[i],delete e._keys,delete t[0][i],!0),get:(i,s)=>qe(i,s,(()=>function(t,e,i,s){let n;for(const o of e)if(n=ti(Ue(o,t),i),void 0!==n)return Xe(t,n)?Ze(i,s,t,n):n}(s,e,t,i))),getOwnPropertyDescriptor:(t,e)=>Reflect.getOwnPropertyDescriptor(t._scopes[0],e),getPrototypeOf:()=>Reflect.getPrototypeOf(t[0]),has:(t,e)=>ei(t).includes(e),ownKeys:t=>ei(t),set(t,e,i){const s=t._storage||(t._storage=n());return t[e]=s[e]=i,delete t._keys,!0}})}function $e(t,e,i,s){const a={_cacheable:!1,_proxy:t,_context:e,_subProxy:i,_stack:new Set,_descriptors:Ye(t,s),setContext:e=>$e(t,e,i,s),override:n=>$e(t.override(n),e,i,s)};return new Proxy(a,{deleteProperty:(e,i)=>(delete e[i],delete t[i],!0),get:(t,e,i)=>qe(t,e,(()=>function(t,e,i){const{_proxy:s,_context:a,_subProxy:r,_descriptors:l}=t;let h=s[e];S(h)&&l.isScriptable(e)&&(h=function(t,e,i,s){const{_proxy:n,_context:o,_subProxy:a,_stack:r}=i;if(r.has(t))throw new Error("Recursion detected: "+Array.from(r).join("->")+"->"+t);r.add(t);let l=e(o,a||s);r.delete(t),Xe(t,l)&&(l=Ze(n._scopes,n,t,l));return l}(e,h,t,i));n(h)&&h.length&&(h=function(t,e,i,s){const{_proxy:n,_context:a,_subProxy:r,_descriptors:l}=i;if(void 0!==a.index&&s(t))return e[a.index%e.length];if(o(e[0])){const i=e,s=n._scopes.filter((t=>t!==i));e=[];for(const o of i){const i=Ze(s,n,t,o);e.push($e(i,a,r&&r[t],l))}}return e}(e,h,t,l.isIndexable));Xe(e,h)&&(h=$e(h,a,r&&r[e],l));return h}(t,e,i))),getOwnPropertyDescriptor:(e,i)=>e._descriptors.allKeys?Reflect.has(t,i)?{enumerable:!0,configurable:!0}:void 0:Reflect.getOwnPropertyDescriptor(t,i),getPrototypeOf:()=>Reflect.getPrototypeOf(t),has:(e,i)=>Reflect.has(t,i),ownKeys:()=>Reflect.ownKeys(t),set:(e,i,s)=>(t[i]=s,delete e[i],!0)})}function Ye(t,e={scriptable:!0,indexable:!0}){const{_scriptable:i=e.scriptable,_indexable:s=e.indexable,_allKeys:n=e.allKeys}=t;return{allKeys:n,scriptable:i,indexable:s,isScriptable:S(i)?i:()=>i,isIndexable:S(s)?s:()=>s}}const Ue=(t,e)=>t?t+w(e):e,Xe=(t,e)=>o(e)&&"adapters"!==t&&(null===Object.getPrototypeOf(e)||e.constructor===Object);function qe(t,e,i){if(Object.prototype.hasOwnProperty.call(t,e)||"constructor"===e)return t[e];const s=i();return t[e]=s,s}function Ke(t,e,i){return S(t)?t(e,i):t}const Ge=(t,e)=>!0===t?e:"string"==typeof t?M(e,t):void 0;function Je(t,e,i,s,n){for(const o of e){const e=Ge(i,o);if(e){t.add(e);const o=Ke(e._fallback,i,n);if(void 0!==o&&o!==i&&o!==s)return o}else if(!1===e&&void 0!==s&&i!==s)return null}return!1}function Ze(t,e,i,s){const a=e._rootScopes,r=Ke(e._fallback,i,s),l=[...t,...a],h=new Set;h.add(s);let c=Qe(h,l,i,r||i,s);return null!==c&&((void 0===r||r===i||(c=Qe(h,l,r,c,s),null!==c))&&je(Array.from(h),[""],a,r,(()=>function(t,e,i){const s=t._getTarget();e in s||(s[e]={});const a=s[e];if(n(a)&&o(i))return i;return a||{}}(e,i,s))))}function Qe(t,e,i,s,n){for(;i;)i=Je(t,e,i,s,n);return i}function ti(t,e){for(const i of e){if(!i)continue;const e=i[t];if(void 0!==e)return e}}function ei(t){let e=t._keys;return e||(e=t._keys=function(t){const e=new Set;for(const i of t)for(const t of Object.keys(i).filter((t=>!t.startsWith("_"))))e.add(t);return Array.from(e)}(t._scopes)),e}function ii(t,e,i,s){const{iScale:n}=t,{key:o="r"}=this._parsing,a=new Array(s);let r,l,h,c;for(r=0,l=s;r<l;++r)h=r+i,c=e[h],a[r]={r:n.parse(M(c,o),h)};return a}const si=Number.EPSILON||1e-14,ni=(t,e)=>e<t.length&&!t[e].skip&&t[e],oi=t=>"x"===t?"y":"x";function ai(t,e,i,s){const n=t.skip?e:t,o=e,a=i.skip?e:i,r=q(o,n),l=q(a,o);let h=r/(r+l),c=l/(r+l);h=isNaN(h)?0:h,c=isNaN(c)?0:c;const d=s*h,u=s*c;return{previous:{x:o.x-d*(a.x-n.x),y:o.y-d*(a.y-n.y)},next:{x:o.x+u*(a.x-n.x),y:o.y+u*(a.y-n.y)}}}function ri(t,e="x"){const i=oi(e),s=t.length,n=Array(s).fill(0),o=Array(s);let a,r,l,h=ni(t,0);for(a=0;a<s;++a)if(r=l,l=h,h=ni(t,a+1),l){if(h){const t=h[e]-l[e];n[a]=0!==t?(h[i]-l[i])/t:0}o[a]=r?h?F(n[a-1])!==F(n[a])?0:(n[a-1]+n[a])/2:n[a-1]:n[a]}!function(t,e,i){const s=t.length;let n,o,a,r,l,h=ni(t,0);for(let c=0;c<s-1;++c)l=h,h=ni(t,c+1),l&&h&&(V(e[c],0,si)?i[c]=i[c+1]=0:(n=i[c]/e[c],o=i[c+1]/e[c],r=Math.pow(n,2)+Math.pow(o,2),r<=9||(a=3/Math.sqrt(r),i[c]=n*a*e[c],i[c+1]=o*a*e[c])))}(t,n,o),function(t,e,i="x"){const s=oi(i),n=t.length;let o,a,r,l=ni(t,0);for(let h=0;h<n;++h){if(a=r,r=l,l=ni(t,h+1),!r)continue;const n=r[i],c=r[s];a&&(o=(n-a[i])/3,r[`cp1${i}`]=n-o,r[`cp1${s}`]=c-o*e[h]),l&&(o=(l[i]-n)/3,r[`cp2${i}`]=n+o,r[`cp2${s}`]=c+o*e[h])}}(t,o,e)}function li(t,e,i){return Math.max(Math.min(t,i),e)}function hi(t,e,i,s,n){let o,a,r,l;if(e.spanGaps&&(t=t.filter((t=>!t.skip))),"monotone"===e.cubicInterpolationMode)ri(t,n);else{let i=s?t[t.length-1]:t[0];for(o=0,a=t.length;o<a;++o)r=t[o],l=ai(i,r,t[Math.min(o+1,a-(s?0:1))%a],e.tension),r.cp1x=l.previous.x,r.cp1y=l.previous.y,r.cp2x=l.next.x,r.cp2y=l.next.y,i=r}e.capBezierPoints&&function(t,e){let i,s,n,o,a,r=Re(t[0],e);for(i=0,s=t.length;i<s;++i)a=o,o=r,r=i<s-1&&Re(t[i+1],e),o&&(n=t[i],a&&(n.cp1x=li(n.cp1x,e.left,e.right),n.cp1y=li(n.cp1y,e.top,e.bottom)),r&&(n.cp2x=li(n.cp2x,e.left,e.right),n.cp2y=li(n.cp2y,e.top,e.bottom)))}(t,i)}const ci=t=>0===t||1===t,di=(t,e,i)=>-Math.pow(2,10*(t-=1))*Math.sin((t-e)*O/i),ui=(t,e,i)=>Math.pow(2,-10*t)*Math.sin((t-e)*O/i)+1,fi={linear:t=>t,easeInQuad:t=>t*t,easeOutQuad:t=>-t*(t-2),easeInOutQuad:t=>(t/=.5)<1?.5*t*t:-.5*(--t*(t-2)-1),easeInCubic:t=>t*t*t,easeOutCubic:t=>(t-=1)*t*t+1,easeInOutCubic:t=>(t/=.5)<1?.5*t*t*t:.5*((t-=2)*t*t+2),easeInQuart:t=>t*t*t*t,easeOutQuart:t=>-((t-=1)*t*t*t-1),easeInOutQuart:t=>(t/=.5)<1?.5*t*t*t*t:-.5*((t-=2)*t*t*t-2),easeInQuint:t=>t*t*t*t*t,easeOutQuint:t=>(t-=1)*t*t*t*t+1,easeInOutQuint:t=>(t/=.5)<1?.5*t*t*t*t*t:.5*((t-=2)*t*t*t*t+2),easeInSine:t=>1-Math.cos(t*E),easeOutSine:t=>Math.sin(t*E),easeInOutSine:t=>-.5*(Math.cos(C*t)-1),easeInExpo:t=>0===t?0:Math.pow(2,10*(t-1)),easeOutExpo:t=>1===t?1:1-Math.pow(2,-10*t),easeInOutExpo:t=>ci(t)?t:t<.5?.5*Math.pow(2,10*(2*t-1)):.5*(2-Math.pow(2,-10*(2*t-1))),easeInCirc:t=>t>=1?t:-(Math.sqrt(1-t*t)-1),easeOutCirc:t=>Math.sqrt(1-(t-=1)*t),easeInOutCirc:t=>(t/=.5)<1?-.5*(Math.sqrt(1-t*t)-1):.5*(Math.sqrt(1-(t-=2)*t)+1),easeInElastic:t=>ci(t)?t:di(t,.075,.3),easeOutElastic:t=>ci(t)?t:ui(t,.075,.3),easeInOutElastic(t){const e=.1125;return ci(t)?t:t<.5?.5*di(2*t,e,.45):.5+.5*ui(2*t-1,e,.45)},easeInBack(t){const e=1.70158;return t*t*((e+1)*t-e)},easeOutBack(t){const e=1.70158;return(t-=1)*t*((e+1)*t+e)+1},easeInOutBack(t){let e=1.70158;return(t/=.5)<1?t*t*((1+(e*=1.525))*t-e)*.5:.5*((t-=2)*t*((1+(e*=1.525))*t+e)+2)},easeInBounce:t=>1-fi.easeOutBounce(1-t),easeOutBounce(t){const e=7.5625,i=2.75;return t<1/i?e*t*t:t<2/i?e*(t-=1.5/i)*t+.75:t<2.5/i?e*(t-=2.25/i)*t+.9375:e*(t-=2.625/i)*t+.984375},easeInOutBounce:t=>t<.5?.5*fi.easeInBounce(2*t):.5*fi.easeOutBounce(2*t-1)+.5};function gi(t,e,i,s){return{x:t.x+i*(e.x-t.x),y:t.y+i*(e.y-t.y)}}function pi(t,e,i,s){return{x:t.x+i*(e.x-t.x),y:"middle"===s?i<.5?t.y:e.y:"after"===s?i<1?t.y:e.y:i>0?e.y:t.y}}function mi(t,e,i,s){const n={x:t.cp2x,y:t.cp2y},o={x:e.cp1x,y:e.cp1y},a=gi(t,n,i),r=gi(n,o,i),l=gi(o,e,i),h=gi(a,r,i),c=gi(r,l,i);return gi(h,c,i)}const xi=/^(normal|(\d+(?:\.\d+)?)(px|em|%)?)$/,bi=/^(normal|italic|initial|inherit|unset|(oblique( -?[0-9]?[0-9]deg)?))$/;function _i(t,e){const i=(""+t).match(xi);if(!i||"normal"===i[1])return 1.2*e;switch(t=+i[2],i[3]){case"px":return t;case"%":t/=100}return e*t}const yi=t=>+t||0;function vi(t,e){const i={},s=o(e),n=s?Object.keys(e):e,a=o(t)?s?i=>l(t[i],t[e[i]]):e=>t[e]:()=>t;for(const t of n)i[t]=yi(a(t));return i}function Mi(t){return vi(t,{top:"y",right:"x",bottom:"y",left:"x"})}function wi(t){return vi(t,["topLeft","topRight","bottomLeft","bottomRight"])}function ki(t){const e=Mi(t);return e.width=e.left+e.right,e.height=e.top+e.bottom,e}function Si(t,e){t=t||{},e=e||ue.font;let i=l(t.size,e.size);"string"==typeof i&&(i=parseInt(i,10));let s=l(t.style,e.style);s&&!(""+s).match(bi)&&(console.warn('Invalid font style specified: "'+s+'"'),s=void 0);const n={family:l(t.family,e.family),lineHeight:_i(l(t.lineHeight,e.lineHeight),i),size:i,style:s,weight:l(t.weight,e.weight),string:""};return n.string=De(n),n}function Pi(t,e,i,s){let o,a,r,l=!0;for(o=0,a=t.length;o<a;++o)if(r=t[o],void 0!==r&&(void 0!==e&&"function"==typeof r&&(r=r(e),l=!1),void 0!==i&&n(r)&&(r=r[i%r.length],l=!1),void 0!==r))return s&&!l&&(s.cacheable=!1),r}function Di(t,e,i){const{min:s,max:n}=t,o=c(e,(n-s)/2),a=(t,e)=>i&&0===t?0:t+e;return{min:a(s,-Math.abs(o)),max:a(n,o)}}function Ci(t,e){return Object.assign(Object.create(t),e)}function Oi(t,e,i){return t?function(t,e){return{x:i=>t+t+e-i,setWidth(t){e=t},textAlign:t=>"center"===t?t:"right"===t?"left":"right",xPlus:(t,e)=>t-e,leftForLtr:(t,e)=>t-e}}(e,i):{x:t=>t,setWidth(t){},textAlign:t=>t,xPlus:(t,e)=>t+e,leftForLtr:(t,e)=>t}}function Ai(t,e){let i,s;"ltr"!==e&&"rtl"!==e||(i=t.canvas.style,s=[i.getPropertyValue("direction"),i.getPropertyPriority("direction")],i.setProperty("direction",e,"important"),t.prevTextDirection=s)}function Ti(t,e){void 0!==e&&(delete t.prevTextDirection,t.canvas.style.setProperty("direction",e[0],e[1]))}function Li(t){return"angle"===t?{between:J,compare:K,normalize:G}:{between:tt,compare:(t,e)=>t-e,normalize:t=>t}}function Ei({start:t,end:e,count:i,loop:s,style:n}){return{start:t%i,end:e%i,loop:s&&(e-t+1)%i==0,style:n}}function Ri(t,e,i){if(!i)return[t];const{property:s,start:n,end:o}=i,a=e.length,{compare:r,between:l,normalize:h}=Li(s),{start:c,end:d,loop:u,style:f}=function(t,e,i){const{property:s,start:n,end:o}=i,{between:a,normalize:r}=Li(s),l=e.length;let h,c,{start:d,end:u,loop:f}=t;if(f){for(d+=l,u+=l,h=0,c=l;h<c&&a(r(e[d%l][s]),n,o);++h)d--,u--;d%=l,u%=l}return u<d&&(u+=l),{start:d,end:u,loop:f,style:t.style}}(t,e,i),g=[];let p,m,x,b=!1,_=null;const y=()=>b||l(n,x,p)&&0!==r(n,x),v=()=>!b||0===r(o,p)||l(o,x,p);for(let t=c,i=c;t<=d;++t)m=e[t%a],m.skip||(p=h(m[s]),p!==x&&(b=l(p,n,o),null===_&&y()&&(_=0===r(p,n)?t:i),null!==_&&v()&&(g.push(Ei({start:_,end:t,loop:u,count:a,style:f})),_=null),i=t,x=p));return null!==_&&g.push(Ei({start:_,end:d,loop:u,count:a,style:f})),g}function Ii(t,e){const i=[],s=t.segments;for(let n=0;n<s.length;n++){const o=Ri(s[n],t.points,e);o.length&&i.push(...o)}return i}function zi(t,e){const i=t.points,s=t.options.spanGaps,n=i.length;if(!n)return[];const o=!!t._loop,{start:a,end:r}=function(t,e,i,s){let n=0,o=e-1;if(i&&!s)for(;n<e&&!t[n].skip;)n++;for(;n<e&&t[n].skip;)n++;for(n%=e,i&&(o+=n);o>n&&t[o%e].skip;)o--;return o%=e,{start:n,end:o}}(i,n,o,s);if(!0===s)return Fi(t,[{start:a,end:r,loop:o}],i,e);return Fi(t,function(t,e,i,s){const n=t.length,o=[];let a,r=e,l=t[e];for(a=e+1;a<=i;++a){const i=t[a%n];i.skip||i.stop?l.skip||(s=!1,o.push({start:e%n,end:(a-1)%n,loop:s}),e=r=i.stop?a:null):(r=a,l.skip&&(e=a)),l=i}return null!==r&&o.push({start:e%n,end:r%n,loop:s}),o}(i,a,r<a?r+n:r,!!t._fullLoop&&0===a&&r===n-1),i,e)}function Fi(t,e,i,s){return s&&s.setContext&&i?function(t,e,i,s){const n=t._chart.getContext(),o=Vi(t.options),{_datasetIndex:a,options:{spanGaps:r}}=t,l=i.length,h=[];let c=o,d=e[0].start,u=d;function f(t,e,s,n){const o=r?-1:1;if(t!==e){for(t+=l;i[t%l].skip;)t-=o;for(;i[e%l].skip;)e+=o;t%l!=e%l&&(h.push({start:t%l,end:e%l,loop:s,style:n}),c=n,d=e%l)}}for(const t of e){d=r?d:t.start;let e,o=i[d%l];for(u=d+1;u<=t.end;u++){const r=i[u%l];e=Vi(s.setContext(Ci(n,{type:"segment",p0:o,p1:r,p0DataIndex:(u-1)%l,p1DataIndex:u%l,datasetIndex:a}))),Bi(e,c)&&f(d,u-1,t.loop,c),o=r,c=e}d<u-1&&f(d,u-1,t.loop,c)}return h}(t,e,i,s):e}function Vi(t){return{backgroundColor:t.backgroundColor,borderCapStyle:t.borderCapStyle,borderDash:t.borderDash,borderDashOffset:t.borderDashOffset,borderJoinStyle:t.borderJoinStyle,borderWidth:t.borderWidth,borderColor:t.borderColor}}function Bi(t,e){if(!e)return!1;const i=[],s=function(t,e){return Zt(e)?(i.includes(e)||i.push(e),i.indexOf(e)):e};return JSON.stringify(t,s)!==JSON.stringify(e,s)}function Wi(t,e,i){return t.options.clip?t[i]:e[i]}function Ni(t,e){const i=e._clip;if(i.disabled)return!1;const s=function(t,e){const{xScale:i,yScale:s}=t;return i&&s?{left:Wi(i,e,"left"),right:Wi(i,e,"right"),top:Wi(s,e,"top"),bottom:Wi(s,e,"bottom")}:e}(e,t.chartArea);return{left:!1===i.left?0:s.left-(!0===i.left?0:i.left),right:!1===i.right?t.width:s.right+(!0===i.right?0:i.right),top:!1===i.top?0:s.top-(!0===i.top?0:i.top),bottom:!1===i.bottom?t.height:s.bottom+(!0===i.bottom?0:i.bottom)}}var Hi=Object.freeze({__proto__:null,HALF_PI:E,INFINITY:T,PI:C,PITAU:A,QUARTER_PI:R,RAD_PER_DEG:L,TAU:O,TWO_THIRDS_PI:I,_addGrace:Di,_alignPixel:Ae,_alignStartEnd:ft,_angleBetween:J,_angleDiff:K,_arrayUnique:lt,_attachContext:$e,_bezierCurveTo:Ve,_bezierInterpolation:mi,_boundSegment:Ri,_boundSegments:Ii,_capitalize:w,_computeSegments:zi,_createResolver:je,_decimalPlaces:U,_deprecated:function(t,e,i,s){void 0!==e&&console.warn(t+': "'+i+'" is deprecated. Please use "'+s+'" instead')},_descriptors:Ye,_elementsEqual:f,_factorize:W,_filterBetween:nt,_getParentNode:ge,_getStartAndCountOfVisiblePoints:pt,_int16Range:Q,_isBetween:tt,_isClickEvent:D,_isDomSupported:fe,_isPointInArea:Re,_limitValue:Z,_longestText:Oe,_lookup:et,_lookupByKey:it,_measureText:Ce,_merger:m,_mergerIf:_,_normalizeAngle:G,_parseObjectDataRadialScale:ii,_pointInLine:gi,_readValueToProps:vi,_rlookupByKey:st,_scaleRangesChanged:mt,_setMinAndMaxByKey:j,_splitKey:v,_steppedInterpolation:pi,_steppedLineTo:Fe,_textX:gt,_toLeftRightCenter:ut,_updateBezierControlPoints:hi,addRoundedRectPath:He,almostEquals:V,almostWhole:H,callback:d,clearCanvas:Te,clipArea:Ie,clone:g,color:Qt,createContext:Ci,debounce:dt,defined:k,distanceBetweenPoints:q,drawPoint:Le,drawPointLegend:Ee,each:u,easingEffects:fi,finiteOrDefault:r,fontString:function(t,e,i){return e+" "+t+"px "+i},formatNumber:ne,getAngleFromPoint:X,getDatasetClipArea:Ni,getHoverColor:te,getMaximumSize:we,getRelativePosition:ve,getRtlAdapter:Oi,getStyle:xe,isArray:n,isFinite:a,isFunction:S,isNullOrUndef:s,isNumber:N,isObject:o,isPatternOrGradient:Zt,listenArrayEvents:at,log10:z,merge:x,mergeIf:b,niceNum:B,noop:e,overrideTextDirection:Ai,readUsedSize:Pe,renderText:Ne,requestAnimFrame:ht,resolve:Pi,resolveObjectKey:M,restoreTextDirection:Ti,retinaScale:ke,setsEqual:P,sign:F,splineCurve:ai,splineCurveMonotone:ri,supportsEventListenerOptions:Se,throttled:ct,toDegrees:Y,toDimension:c,toFont:Si,toFontString:De,toLineHeight:_i,toPadding:ki,toPercentage:h,toRadians:$,toTRBL:Mi,toTRBLCorners:wi,uid:i,unclipArea:ze,unlistenArrayEvents:rt,valueOrDefault:l});function ji(t,e,i,n){const{controller:o,data:a,_sorted:r}=t,l=o._cachedMeta.iScale,h=t.dataset&&t.dataset.options?t.dataset.options.spanGaps:null;if(l&&e===l.axis&&"r"!==e&&r&&a.length){const r=l._reversePixels?st:it;if(!n){const n=r(a,e,i);if(h){const{vScale:e}=o._cachedMeta,{_parsed:i}=t,a=i.slice(0,n.lo+1).reverse().findIndex((t=>!s(t[e.axis])));n.lo-=Math.max(0,a);const r=i.slice(n.hi).findIndex((t=>!s(t[e.axis])));n.hi+=Math.max(0,r)}return n}if(o._sharedOptions){const t=a[0],s="function"==typeof t.getRange&&t.getRange(e);if(s){const t=r(a,e,i-s),n=r(a,e,i+s);return{lo:t.lo,hi:n.hi}}}}return{lo:0,hi:a.length-1}}function $i(t,e,i,s,n){const o=t.getSortedVisibleDatasetMetas(),a=i[e];for(let t=0,i=o.length;t<i;++t){const{index:i,data:r}=o[t],{lo:l,hi:h}=ji(o[t],e,a,n);for(let t=l;t<=h;++t){const e=r[t];e.skip||s(e,i,t)}}}function Yi(t,e,i,s,n){const o=[];if(!n&&!t.isPointInArea(e))return o;return $i(t,i,e,(function(i,a,r){(n||Re(i,t.chartArea,0))&&i.inRange(e.x,e.y,s)&&o.push({element:i,datasetIndex:a,index:r})}),!0),o}function Ui(t,e,i,s,n,o){let a=[];const r=function(t){const e=-1!==t.indexOf("x"),i=-1!==t.indexOf("y");return function(t,s){const n=e?Math.abs(t.x-s.x):0,o=i?Math.abs(t.y-s.y):0;return Math.sqrt(Math.pow(n,2)+Math.pow(o,2))}}(i);let l=Number.POSITIVE_INFINITY;return $i(t,i,e,(function(i,h,c){const d=i.inRange(e.x,e.y,n);if(s&&!d)return;const u=i.getCenterPoint(n);if(!(!!o||t.isPointInArea(u))&&!d)return;const f=r(e,u);f<l?(a=[{element:i,datasetIndex:h,index:c}],l=f):f===l&&a.push({element:i,datasetIndex:h,index:c})})),a}function Xi(t,e,i,s,n,o){return o||t.isPointInArea(e)?"r"!==i||s?Ui(t,e,i,s,n,o):function(t,e,i,s){let n=[];return $i(t,i,e,(function(t,i,o){const{startAngle:a,endAngle:r}=t.getProps(["startAngle","endAngle"],s),{angle:l}=X(t,{x:e.x,y:e.y});J(l,a,r)&&n.push({element:t,datasetIndex:i,index:o})})),n}(t,e,i,n):[]}function qi(t,e,i,s,n){const o=[],a="x"===i?"inXRange":"inYRange";let r=!1;return $i(t,i,e,((t,s,l)=>{t[a]&&t[a](e[i],n)&&(o.push({element:t,datasetIndex:s,index:l}),r=r||t.inRange(e.x,e.y,n))})),s&&!r?[]:o}var Ki={evaluateInteractionItems:$i,modes:{index(t,e,i,s){const n=ve(e,t),o=i.axis||"x",a=i.includeInvisible||!1,r=i.intersect?Yi(t,n,o,s,a):Xi(t,n,o,!1,s,a),l=[];return r.length?(t.getSortedVisibleDatasetMetas().forEach((t=>{const e=r[0].index,i=t.data[e];i&&!i.skip&&l.push({element:i,datasetIndex:t.index,index:e})})),l):[]},dataset(t,e,i,s){const n=ve(e,t),o=i.axis||"xy",a=i.includeInvisible||!1;let r=i.intersect?Yi(t,n,o,s,a):Xi(t,n,o,!1,s,a);if(r.length>0){const e=r[0].datasetIndex,i=t.getDatasetMeta(e).data;r=[];for(let t=0;t<i.length;++t)r.push({element:i[t],datasetIndex:e,index:t})}return r},point:(t,e,i,s)=>Yi(t,ve(e,t),i.axis||"xy",s,i.includeInvisible||!1),nearest(t,e,i,s){const n=ve(e,t),o=i.axis||"xy",a=i.includeInvisible||!1;return Xi(t,n,o,i.intersect,s,a)},x:(t,e,i,s)=>qi(t,ve(e,t),"x",i.intersect,s),y:(t,e,i,s)=>qi(t,ve(e,t),"y",i.intersect,s)}};const Gi=["left","top","right","bottom"];function Ji(t,e){return t.filter((t=>t.pos===e))}function Zi(t,e){return t.filter((t=>-1===Gi.indexOf(t.pos)&&t.box.axis===e))}function Qi(t,e){return t.sort(((t,i)=>{const s=e?i:t,n=e?t:i;return s.weight===n.weight?s.index-n.index:s.weight-n.weight}))}function ts(t,e){const i=function(t){const e={};for(const i of t){const{stack:t,pos:s,stackWeight:n}=i;if(!t||!Gi.includes(s))continue;const o=e[t]||(e[t]={count:0,placed:0,weight:0,size:0});o.count++,o.weight+=n}return e}(t),{vBoxMaxWidth:s,hBoxMaxHeight:n}=e;let o,a,r;for(o=0,a=t.length;o<a;++o){r=t[o];const{fullSize:a}=r.box,l=i[r.stack],h=l&&r.stackWeight/l.weight;r.horizontal?(r.width=h?h*s:a&&e.availableWidth,r.height=n):(r.width=s,r.height=h?h*n:a&&e.availableHeight)}return i}function es(t,e,i,s){return Math.max(t[i],e[i])+Math.max(t[s],e[s])}function is(t,e){t.top=Math.max(t.top,e.top),t.left=Math.max(t.left,e.left),t.bottom=Math.max(t.bottom,e.bottom),t.right=Math.max(t.right,e.right)}function ss(t,e,i,s){const{pos:n,box:a}=i,r=t.maxPadding;if(!o(n)){i.size&&(t[n]-=i.size);const e=s[i.stack]||{size:0,count:1};e.size=Math.max(e.size,i.horizontal?a.height:a.width),i.size=e.size/e.count,t[n]+=i.size}a.getPadding&&is(r,a.getPadding());const l=Math.max(0,e.outerWidth-es(r,t,"left","right")),h=Math.max(0,e.outerHeight-es(r,t,"top","bottom")),c=l!==t.w,d=h!==t.h;return t.w=l,t.h=h,i.horizontal?{same:c,other:d}:{same:d,other:c}}function ns(t,e){const i=e.maxPadding;function s(t){const s={left:0,top:0,right:0,bottom:0};return t.forEach((t=>{s[t]=Math.max(e[t],i[t])})),s}return s(t?["left","right"]:["top","bottom"])}function os(t,e,i,s){const n=[];let o,a,r,l,h,c;for(o=0,a=t.length,h=0;o<a;++o){r=t[o],l=r.box,l.update(r.width||e.w,r.height||e.h,ns(r.horizontal,e));const{same:a,other:d}=ss(e,i,r,s);h|=a&&n.length,c=c||d,l.fullSize||n.push(r)}return h&&os(n,e,i,s)||c}function as(t,e,i,s,n){t.top=i,t.left=e,t.right=e+s,t.bottom=i+n,t.width=s,t.height=n}function rs(t,e,i,s){const n=i.padding;let{x:o,y:a}=e;for(const r of t){const t=r.box,l=s[r.stack]||{count:1,placed:0,weight:1},h=r.stackWeight/l.weight||1;if(r.horizontal){const s=e.w*h,o=l.size||t.height;k(l.start)&&(a=l.start),t.fullSize?as(t,n.left,a,i.outerWidth-n.right-n.left,o):as(t,e.left+l.placed,a,s,o),l.start=a,l.placed+=s,a=t.bottom}else{const s=e.h*h,a=l.size||t.width;k(l.start)&&(o=l.start),t.fullSize?as(t,o,n.top,a,i.outerHeight-n.bottom-n.top):as(t,o,e.top+l.placed,a,s),l.start=o,l.placed+=s,o=t.right}}e.x=o,e.y=a}var ls={addBox(t,e){t.boxes||(t.boxes=[]),e.fullSize=e.fullSize||!1,e.position=e.position||"top",e.weight=e.weight||0,e._layers=e._layers||function(){return[{z:0,draw(t){e.draw(t)}}]},t.boxes.push(e)},removeBox(t,e){const i=t.boxes?t.boxes.indexOf(e):-1;-1!==i&&t.boxes.splice(i,1)},configure(t,e,i){e.fullSize=i.fullSize,e.position=i.position,e.weight=i.weight},update(t,e,i,s){if(!t)return;const n=ki(t.options.layout.padding),o=Math.max(e-n.width,0),a=Math.max(i-n.height,0),r=function(t){const e=function(t){const e=[];let i,s,n,o,a,r;for(i=0,s=(t||[]).length;i<s;++i)n=t[i],({position:o,options:{stack:a,stackWeight:r=1}}=n),e.push({index:i,box:n,pos:o,horizontal:n.isHorizontal(),weight:n.weight,stack:a&&o+a,stackWeight:r});return e}(t),i=Qi(e.filter((t=>t.box.fullSize)),!0),s=Qi(Ji(e,"left"),!0),n=Qi(Ji(e,"right")),o=Qi(Ji(e,"top"),!0),a=Qi(Ji(e,"bottom")),r=Zi(e,"x"),l=Zi(e,"y");return{fullSize:i,leftAndTop:s.concat(o),rightAndBottom:n.concat(l).concat(a).concat(r),chartArea:Ji(e,"chartArea"),vertical:s.concat(n).concat(l),horizontal:o.concat(a).concat(r)}}(t.boxes),l=r.vertical,h=r.horizontal;u(t.boxes,(t=>{"function"==typeof t.beforeLayout&&t.beforeLayout()}));const c=l.reduce(((t,e)=>e.box.options&&!1===e.box.options.display?t:t+1),0)||1,d=Object.freeze({outerWidth:e,outerHeight:i,padding:n,availableWidth:o,availableHeight:a,vBoxMaxWidth:o/2/c,hBoxMaxHeight:a/2}),f=Object.assign({},n);is(f,ki(s));const g=Object.assign({maxPadding:f,w:o,h:a,x:n.left,y:n.top},n),p=ts(l.concat(h),d);os(r.fullSize,g,d,p),os(l,g,d,p),os(h,g,d,p)&&os(l,g,d,p),function(t){const e=t.maxPadding;function i(i){const s=Math.max(e[i]-t[i],0);return t[i]+=s,s}t.y+=i("top"),t.x+=i("left"),i("right"),i("bottom")}(g),rs(r.leftAndTop,g,d,p),g.x+=g.w,g.y+=g.h,rs(r.rightAndBottom,g,d,p),t.chartArea={left:g.left,top:g.top,right:g.left+g.w,bottom:g.top+g.h,height:g.h,width:g.w},u(r.chartArea,(e=>{const i=e.box;Object.assign(i,t.chartArea),i.update(g.w,g.h,{left:0,top:0,right:0,bottom:0})}))}};class hs{acquireContext(t,e){}releaseContext(t){return!1}addEventListener(t,e,i){}removeEventListener(t,e,i){}getDevicePixelRatio(){return 1}getMaximumSize(t,e,i,s){return e=Math.max(0,e||t.width),i=i||t.height,{width:e,height:Math.max(0,s?Math.floor(e/s):i)}}isAttached(t){return!0}updateConfig(t){}}class cs extends hs{acquireContext(t){return t&&t.getContext&&t.getContext("2d")||null}updateConfig(t){t.options.animation=!1}}const ds="$chartjs",us={touchstart:"mousedown",touchmove:"mousemove",touchend:"mouseup",pointerenter:"mouseenter",pointerdown:"mousedown",pointermove:"mousemove",pointerup:"mouseup",pointerleave:"mouseout",pointerout:"mouseout"},fs=t=>null===t||""===t;const gs=!!Se&&{passive:!0};function ps(t,e,i){t&&t.canvas&&t.canvas.removeEventListener(e,i,gs)}function ms(t,e){for(const i of t)if(i===e||i.contains(e))return!0}function xs(t,e,i){const s=t.canvas,n=new MutationObserver((t=>{let e=!1;for(const i of t)e=e||ms(i.addedNodes,s),e=e&&!ms(i.removedNodes,s);e&&i()}));return n.observe(document,{childList:!0,subtree:!0}),n}function bs(t,e,i){const s=t.canvas,n=new MutationObserver((t=>{let e=!1;for(const i of t)e=e||ms(i.removedNodes,s),e=e&&!ms(i.addedNodes,s);e&&i()}));return n.observe(document,{childList:!0,subtree:!0}),n}const _s=new Map;let ys=0;function vs(){const t=window.devicePixelRatio;t!==ys&&(ys=t,_s.forEach(((e,i)=>{i.currentDevicePixelRatio!==t&&e()})))}function Ms(t,e,i){const s=t.canvas,n=s&&ge(s);if(!n)return;const o=ct(((t,e)=>{const s=n.clientWidth;i(t,e),s<n.clientWidth&&i()}),window),a=new ResizeObserver((t=>{const e=t[0],i=e.contentRect.width,s=e.contentRect.height;0===i&&0===s||o(i,s)}));return a.observe(n),function(t,e){_s.size||window.addEventListener("resize",vs),_s.set(t,e)}(t,o),a}function ws(t,e,i){i&&i.disconnect(),"resize"===e&&function(t){_s.delete(t),_s.size||window.removeEventListener("resize",vs)}(t)}function ks(t,e,i){const s=t.canvas,n=ct((e=>{null!==t.ctx&&i(function(t,e){const i=us[t.type]||t.type,{x:s,y:n}=ve(t,e);return{type:i,chart:e,native:t,x:void 0!==s?s:null,y:void 0!==n?n:null}}(e,t))}),t);return function(t,e,i){t&&t.addEventListener(e,i,gs)}(s,e,n),n}class Ss extends hs{acquireContext(t,e){const i=t&&t.getContext&&t.getContext("2d");return i&&i.canvas===t?(function(t,e){const i=t.style,s=t.getAttribute("height"),n=t.getAttribute("width");if(t[ds]={initial:{height:s,width:n,style:{display:i.display,height:i.height,width:i.width}}},i.display=i.display||"block",i.boxSizing=i.boxSizing||"border-box",fs(n)){const e=Pe(t,"width");void 0!==e&&(t.width=e)}if(fs(s))if(""===t.style.height)t.height=t.width/(e||2);else{const e=Pe(t,"height");void 0!==e&&(t.height=e)}}(t,e),i):null}releaseContext(t){const e=t.canvas;if(!e[ds])return!1;const i=e[ds].initial;["height","width"].forEach((t=>{const n=i[t];s(n)?e.removeAttribute(t):e.setAttribute(t,n)}));const n=i.style||{};return Object.keys(n).forEach((t=>{e.style[t]=n[t]})),e.width=e.width,delete e[ds],!0}addEventListener(t,e,i){this.removeEventListener(t,e);const s=t.$proxies||(t.$proxies={}),n={attach:xs,detach:bs,resize:Ms}[e]||ks;s[e]=n(t,e,i)}removeEventListener(t,e){const i=t.$proxies||(t.$proxies={}),s=i[e];if(!s)return;({attach:ws,detach:ws,resize:ws}[e]||ps)(t,e,s),i[e]=void 0}getDevicePixelRatio(){return window.devicePixelRatio}getMaximumSize(t,e,i,s){return we(t,e,i,s)}isAttached(t){const e=t&&ge(t);return!(!e||!e.isConnected)}}function Ps(t){return!fe()||"undefined"!=typeof OffscreenCanvas&&t instanceof OffscreenCanvas?cs:Ss}var Ds=Object.freeze({__proto__:null,BasePlatform:hs,BasicPlatform:cs,DomPlatform:Ss,_detectPlatform:Ps});const Cs="transparent",Os={boolean:(t,e,i)=>i>.5?e:t,color(t,e,i){const s=Qt(t||Cs),n=s.valid&&Qt(e||Cs);return n&&n.valid?n.mix(s,i).hexString():e},number:(t,e,i)=>t+(e-t)*i};class As{constructor(t,e,i,s){const n=e[i];s=Pi([t.to,s,n,t.from]);const o=Pi([t.from,n,s]);this._active=!0,this._fn=t.fn||Os[t.type||typeof o],this._easing=fi[t.easing]||fi.linear,this._start=Math.floor(Date.now()+(t.delay||0)),this._duration=this._total=Math.floor(t.duration),this._loop=!!t.loop,this._target=e,this._prop=i,this._from=o,this._to=s,this._promises=void 0}active(){return this._active}update(t,e,i){if(this._active){this._notify(!1);const s=this._target[this._prop],n=i-this._start,o=this._duration-n;this._start=i,this._duration=Math.floor(Math.max(o,t.duration)),this._total+=n,this._loop=!!t.loop,this._to=Pi([t.to,e,s,t.from]),this._from=Pi([t.from,s,e])}}cancel(){this._active&&(this.tick(Date.now()),this._active=!1,this._notify(!1))}tick(t){const e=t-this._start,i=this._duration,s=this._prop,n=this._from,o=this._loop,a=this._to;let r;if(this._active=n!==a&&(o||e<i),!this._active)return this._target[s]=a,void this._notify(!0);e<0?this._target[s]=n:(r=e/i%2,r=o&&r>1?2-r:r,r=this._easing(Math.min(1,Math.max(0,r))),this._target[s]=this._fn(n,a,r))}wait(){const t=this._promises||(this._promises=[]);return new Promise(((e,i)=>{t.push({res:e,rej:i})}))}_notify(t){const e=t?"res":"rej",i=this._promises||[];for(let t=0;t<i.length;t++)i[t][e]()}}class Ts{constructor(t,e){this._chart=t,this._properties=new Map,this.configure(e)}configure(t){if(!o(t))return;const e=Object.keys(ue.animation),i=this._properties;Object.getOwnPropertyNames(t).forEach((s=>{const a=t[s];if(!o(a))return;const r={};for(const t of e)r[t]=a[t];(n(a.properties)&&a.properties||[s]).forEach((t=>{t!==s&&i.has(t)||i.set(t,r)}))}))}_animateOptions(t,e){const i=e.options,s=function(t,e){if(!e)return;let i=t.options;if(!i)return void(t.options=e);i.$shared&&(t.options=i=Object.assign({},i,{$shared:!1,$animations:{}}));return i}(t,i);if(!s)return[];const n=this._createAnimations(s,i);return i.$shared&&function(t,e){const i=[],s=Object.keys(e);for(let e=0;e<s.length;e++){const n=t[s[e]];n&&n.active()&&i.push(n.wait())}return Promise.all(i)}(t.options.$animations,i).then((()=>{t.options=i}),(()=>{})),n}_createAnimations(t,e){const i=this._properties,s=[],n=t.$animations||(t.$animations={}),o=Object.keys(e),a=Date.now();let r;for(r=o.length-1;r>=0;--r){const l=o[r];if("$"===l.charAt(0))continue;if("options"===l){s.push(...this._animateOptions(t,e));continue}const h=e[l];let c=n[l];const d=i.get(l);if(c){if(d&&c.active()){c.update(d,h,a);continue}c.cancel()}d&&d.duration?(n[l]=c=new As(d,t,l,h),s.push(c)):t[l]=h}return s}update(t,e){if(0===this._properties.size)return void Object.assign(t,e);const i=this._createAnimations(t,e);return i.length?(bt.add(this._chart,i),!0):void 0}}function Ls(t,e){const i=t&&t.options||{},s=i.reverse,n=void 0===i.min?e:0,o=void 0===i.max?e:0;return{start:s?o:n,end:s?n:o}}function Es(t,e){const i=[],s=t._getSortedDatasetMetas(e);let n,o;for(n=0,o=s.length;n<o;++n)i.push(s[n].index);return i}function Rs(t,e,i,s={}){const n=t.keys,o="single"===s.mode;let r,l,h,c;if(null===e)return;let d=!1;for(r=0,l=n.length;r<l;++r){if(h=+n[r],h===i){if(d=!0,s.all)continue;break}c=t.values[h],a(c)&&(o||0===e||F(e)===F(c))&&(e+=c)}return d||s.all?e:0}function Is(t,e){const i=t&&t.options.stacked;return i||void 0===i&&void 0!==e.stack}function zs(t,e,i){const s=t[e]||(t[e]={});return s[i]||(s[i]={})}function Fs(t,e,i,s){for(const n of e.getMatchingVisibleMetas(s).reverse()){const e=t[n.index];if(i&&e>0||!i&&e<0)return n.index}return null}function Vs(t,e){const{chart:i,_cachedMeta:s}=t,n=i._stacks||(i._stacks={}),{iScale:o,vScale:a,index:r}=s,l=o.axis,h=a.axis,c=function(t,e,i){return`${t.id}.${e.id}.${i.stack||i.type}`}(o,a,s),d=e.length;let u;for(let t=0;t<d;++t){const i=e[t],{[l]:o,[h]:d}=i;u=(i._stacks||(i._stacks={}))[h]=zs(n,c,o),u[r]=d,u._top=Fs(u,a,!0,s.type),u._bottom=Fs(u,a,!1,s.type);(u._visualValues||(u._visualValues={}))[r]=d}}function Bs(t,e){const i=t.scales;return Object.keys(i).filter((t=>i[t].axis===e)).shift()}function Ws(t,e){const i=t.controller.index,s=t.vScale&&t.vScale.axis;if(s){e=e||t._parsed;for(const t of e){const e=t._stacks;if(!e||void 0===e[s]||void 0===e[s][i])return;delete e[s][i],void 0!==e[s]._visualValues&&void 0!==e[s]._visualValues[i]&&delete e[s]._visualValues[i]}}}const Ns=t=>"reset"===t||"none"===t,Hs=(t,e)=>e?t:Object.assign({},t);class js{static defaults={};static datasetElementType=null;static dataElementType=null;constructor(t,e){this.chart=t,this._ctx=t.ctx,this.index=e,this._cachedDataOpts={},this._cachedMeta=this.getMeta(),this._type=this._cachedMeta.type,this.options=void 0,this._parsing=!1,this._data=void 0,this._objectData=void 0,this._sharedOptions=void 0,this._drawStart=void 0,this._drawCount=void 0,this.enableOptionSharing=!1,this.supportsDecimation=!1,this.$context=void 0,this._syncList=[],this.datasetElementType=new.target.datasetElementType,this.dataElementType=new.target.dataElementType,this.initialize()}initialize(){const t=this._cachedMeta;this.configure(),this.linkScales(),t._stacked=Is(t.vScale,t),this.addElements(),this.options.fill&&!this.chart.isPluginEnabled("filler")&&console.warn("Tried to use the 'fill' option without the 'Filler' plugin enabled. Please import and register the 'Filler' plugin and make sure it is not disabled in the options")}updateIndex(t){this.index!==t&&Ws(this._cachedMeta),this.index=t}linkScales(){const t=this.chart,e=this._cachedMeta,i=this.getDataset(),s=(t,e,i,s)=>"x"===t?e:"r"===t?s:i,n=e.xAxisID=l(i.xAxisID,Bs(t,"x")),o=e.yAxisID=l(i.yAxisID,Bs(t,"y")),a=e.rAxisID=l(i.rAxisID,Bs(t,"r")),r=e.indexAxis,h=e.iAxisID=s(r,n,o,a),c=e.vAxisID=s(r,o,n,a);e.xScale=this.getScaleForId(n),e.yScale=this.getScaleForId(o),e.rScale=this.getScaleForId(a),e.iScale=this.getScaleForId(h),e.vScale=this.getScaleForId(c)}getDataset(){return this.chart.data.datasets[this.index]}getMeta(){return this.chart.getDatasetMeta(this.index)}getScaleForId(t){return this.chart.scales[t]}_getOtherScale(t){const e=this._cachedMeta;return t===e.iScale?e.vScale:e.iScale}reset(){this._update("reset")}_destroy(){const t=this._cachedMeta;this._data&&rt(this._data,this),t._stacked&&Ws(t)}_dataCheck(){const t=this.getDataset(),e=t.data||(t.data=[]),i=this._data;if(o(e)){const t=this._cachedMeta;this._data=function(t,e){const{iScale:i,vScale:s}=e,n="x"===i.axis?"x":"y",o="x"===s.axis?"x":"y",a=Object.keys(t),r=new Array(a.length);let l,h,c;for(l=0,h=a.length;l<h;++l)c=a[l],r[l]={[n]:c,[o]:t[c]};return r}(e,t)}else if(i!==e){if(i){rt(i,this);const t=this._cachedMeta;Ws(t),t._parsed=[]}e&&Object.isExtensible(e)&&at(e,this),this._syncList=[],this._data=e}}addElements(){const t=this._cachedMeta;this._dataCheck(),this.datasetElementType&&(t.dataset=new this.datasetElementType)}buildOrUpdateElements(t){const e=this._cachedMeta,i=this.getDataset();let s=!1;this._dataCheck();const n=e._stacked;e._stacked=Is(e.vScale,e),e.stack!==i.stack&&(s=!0,Ws(e),e.stack=i.stack),this._resyncElements(t),(s||n!==e._stacked)&&(Vs(this,e._parsed),e._stacked=Is(e.vScale,e))}configure(){const t=this.chart.config,e=t.datasetScopeKeys(this._type),i=t.getOptionScopes(this.getDataset(),e,!0);this.options=t.createResolver(i,this.getContext()),this._parsing=this.options.parsing,this._cachedDataOpts={}}parse(t,e){const{_cachedMeta:i,_data:s}=this,{iScale:a,_stacked:r}=i,l=a.axis;let h,c,d,u=0===t&&e===s.length||i._sorted,f=t>0&&i._parsed[t-1];if(!1===this._parsing)i._parsed=s,i._sorted=!0,d=s;else{d=n(s[t])?this.parseArrayData(i,s,t,e):o(s[t])?this.parseObjectData(i,s,t,e):this.parsePrimitiveData(i,s,t,e);const a=()=>null===c[l]||f&&c[l]<f[l];for(h=0;h<e;++h)i._parsed[h+t]=c=d[h],u&&(a()&&(u=!1),f=c);i._sorted=u}r&&Vs(this,d)}parsePrimitiveData(t,e,i,s){const{iScale:n,vScale:o}=t,a=n.axis,r=o.axis,l=n.getLabels(),h=n===o,c=new Array(s);let d,u,f;for(d=0,u=s;d<u;++d)f=d+i,c[d]={[a]:h||n.parse(l[f],f),[r]:o.parse(e[f],f)};return c}parseArrayData(t,e,i,s){const{xScale:n,yScale:o}=t,a=new Array(s);let r,l,h,c;for(r=0,l=s;r<l;++r)h=r+i,c=e[h],a[r]={x:n.parse(c[0],h),y:o.parse(c[1],h)};return a}parseObjectData(t,e,i,s){const{xScale:n,yScale:o}=t,{xAxisKey:a="x",yAxisKey:r="y"}=this._parsing,l=new Array(s);let h,c,d,u;for(h=0,c=s;h<c;++h)d=h+i,u=e[d],l[h]={x:n.parse(M(u,a),d),y:o.parse(M(u,r),d)};return l}getParsed(t){return this._cachedMeta._parsed[t]}getDataElement(t){return this._cachedMeta.data[t]}applyStack(t,e,i){const s=this.chart,n=this._cachedMeta,o=e[t.axis];return Rs({keys:Es(s,!0),values:e._stacks[t.axis]._visualValues},o,n.index,{mode:i})}updateRangeFromParsed(t,e,i,s){const n=i[e.axis];let o=null===n?NaN:n;const a=s&&i._stacks[e.axis];s&&a&&(s.values=a,o=Rs(s,n,this._cachedMeta.index)),t.min=Math.min(t.min,o),t.max=Math.max(t.max,o)}getMinMax(t,e){const i=this._cachedMeta,s=i._parsed,n=i._sorted&&t===i.iScale,o=s.length,r=this._getOtherScale(t),l=((t,e,i)=>t&&!e.hidden&&e._stacked&&{keys:Es(i,!0),values:null})(e,i,this.chart),h={min:Number.POSITIVE_INFINITY,max:Number.NEGATIVE_INFINITY},{min:c,max:d}=function(t){const{min:e,max:i,minDefined:s,maxDefined:n}=t.getUserBounds();return{min:s?e:Number.NEGATIVE_INFINITY,max:n?i:Number.POSITIVE_INFINITY}}(r);let u,f;function g(){f=s[u];const e=f[r.axis];return!a(f[t.axis])||c>e||d<e}for(u=0;u<o&&(g()||(this.updateRangeFromParsed(h,t,f,l),!n));++u);if(n)for(u=o-1;u>=0;--u)if(!g()){this.updateRangeFromParsed(h,t,f,l);break}return h}getAllParsedValues(t){const e=this._cachedMeta._parsed,i=[];let s,n,o;for(s=0,n=e.length;s<n;++s)o=e[s][t.axis],a(o)&&i.push(o);return i}getMaxOverflow(){return!1}getLabelAndValue(t){const e=this._cachedMeta,i=e.iScale,s=e.vScale,n=this.getParsed(t);return{label:i?""+i.getLabelForValue(n[i.axis]):"",value:s?""+s.getLabelForValue(n[s.axis]):""}}_update(t){const e=this._cachedMeta;this.update(t||"default"),e._clip=function(t){let e,i,s,n;return o(t)?(e=t.top,i=t.right,s=t.bottom,n=t.left):e=i=s=n=t,{top:e,right:i,bottom:s,left:n,disabled:!1===t}}(l(this.options.clip,function(t,e,i){if(!1===i)return!1;const s=Ls(t,i),n=Ls(e,i);return{top:n.end,right:s.end,bottom:n.start,left:s.start}}(e.xScale,e.yScale,this.getMaxOverflow())))}update(t){}draw(){const t=this._ctx,e=this.chart,i=this._cachedMeta,s=i.data||[],n=e.chartArea,o=[],a=this._drawStart||0,r=this._drawCount||s.length-a,l=this.options.drawActiveElementsOnTop;let h;for(i.dataset&&i.dataset.draw(t,n,a,r),h=a;h<a+r;++h){const e=s[h];e.hidden||(e.active&&l?o.push(e):e.draw(t,n))}for(h=0;h<o.length;++h)o[h].draw(t,n)}getStyle(t,e){const i=e?"active":"default";return void 0===t&&this._cachedMeta.dataset?this.resolveDatasetElementOptions(i):this.resolveDataElementOptions(t||0,i)}getContext(t,e,i){const s=this.getDataset();let n;if(t>=0&&t<this._cachedMeta.data.length){const e=this._cachedMeta.data[t];n=e.$context||(e.$context=function(t,e,i){return Ci(t,{active:!1,dataIndex:e,parsed:void 0,raw:void 0,element:i,index:e,mode:"default",type:"data"})}(this.getContext(),t,e)),n.parsed=this.getParsed(t),n.raw=s.data[t],n.index=n.dataIndex=t}else n=this.$context||(this.$context=function(t,e){return Ci(t,{active:!1,dataset:void 0,datasetIndex:e,index:e,mode:"default",type:"dataset"})}(this.chart.getContext(),this.index)),n.dataset=s,n.index=n.datasetIndex=this.index;return n.active=!!e,n.mode=i,n}resolveDatasetElementOptions(t){return this._resolveElementOptions(this.datasetElementType.id,t)}resolveDataElementOptions(t,e){return this._resolveElementOptions(this.dataElementType.id,e,t)}_resolveElementOptions(t,e="default",i){const s="active"===e,n=this._cachedDataOpts,o=t+"-"+e,a=n[o],r=this.enableOptionSharing&&k(i);if(a)return Hs(a,r);const l=this.chart.config,h=l.datasetElementScopeKeys(this._type,t),c=s?[`${t}Hover`,"hover",t,""]:[t,""],d=l.getOptionScopes(this.getDataset(),h),u=Object.keys(ue.elements[t]),f=l.resolveNamedOptions(d,u,(()=>this.getContext(i,s,e)),c);return f.$shared&&(f.$shared=r,n[o]=Object.freeze(Hs(f,r))),f}_resolveAnimations(t,e,i){const s=this.chart,n=this._cachedDataOpts,o=`animation-${e}`,a=n[o];if(a)return a;let r;if(!1!==s.options.animation){const s=this.chart.config,n=s.datasetAnimationScopeKeys(this._type,e),o=s.getOptionScopes(this.getDataset(),n);r=s.createResolver(o,this.getContext(t,i,e))}const l=new Ts(s,r&&r.animations);return r&&r._cacheable&&(n[o]=Object.freeze(l)),l}getSharedOptions(t){if(t.$shared)return this._sharedOptions||(this._sharedOptions=Object.assign({},t))}includeOptions(t,e){return!e||Ns(t)||this.chart._animationsDisabled}_getSharedOptions(t,e){const i=this.resolveDataElementOptions(t,e),s=this._sharedOptions,n=this.getSharedOptions(i),o=this.includeOptions(e,n)||n!==s;return this.updateSharedOptions(n,e,i),{sharedOptions:n,includeOptions:o}}updateElement(t,e,i,s){Ns(s)?Object.assign(t,i):this._resolveAnimations(e,s).update(t,i)}updateSharedOptions(t,e,i){t&&!Ns(e)&&this._resolveAnimations(void 0,e).update(t,i)}_setStyle(t,e,i,s){t.active=s;const n=this.getStyle(e,s);this._resolveAnimations(e,i,s).update(t,{options:!s&&this.getSharedOptions(n)||n})}removeHoverStyle(t,e,i){this._setStyle(t,i,"active",!1)}setHoverStyle(t,e,i){this._setStyle(t,i,"active",!0)}_removeDatasetHoverStyle(){const t=this._cachedMeta.dataset;t&&this._setStyle(t,void 0,"active",!1)}_setDatasetHoverStyle(){const t=this._cachedMeta.dataset;t&&this._setStyle(t,void 0,"active",!0)}_resyncElements(t){const e=this._data,i=this._cachedMeta.data;for(const[t,e,i]of this._syncList)this[t](e,i);this._syncList=[];const s=i.length,n=e.length,o=Math.min(n,s);o&&this.parse(0,o),n>s?this._insertElements(s,n-s,t):n<s&&this._removeElements(n,s-n)}_insertElements(t,e,i=!0){const s=this._cachedMeta,n=s.data,o=t+e;let a;const r=t=>{for(t.length+=e,a=t.length-1;a>=o;a--)t[a]=t[a-e]};for(r(n),a=t;a<o;++a)n[a]=new this.dataElementType;this._parsing&&r(s._parsed),this.parse(t,e),i&&this.updateElements(n,t,e,"reset")}updateElements(t,e,i,s){}_removeElements(t,e){const i=this._cachedMeta;if(this._parsing){const s=i._parsed.splice(t,e);i._stacked&&Ws(i,s)}i.data.splice(t,e)}_sync(t){if(this._parsing)this._syncList.push(t);else{const[e,i,s]=t;this[e](i,s)}this.chart._dataChanges.push([this.index,...t])}_onDataPush(){const t=arguments.length;this._sync(["_insertElements",this.getDataset().data.length-t,t])}_onDataPop(){this._sync(["_removeElements",this._cachedMeta.data.length-1,1])}_onDataShift(){this._sync(["_removeElements",0,1])}_onDataSplice(t,e){e&&this._sync(["_removeElements",t,e]);const i=arguments.length-2;i&&this._sync(["_insertElements",t,i])}_onDataUnshift(){this._sync(["_insertElements",0,arguments.length])}}class $s{static defaults={};static defaultRoutes=void 0;x;y;active=!1;options;$animations;tooltipPosition(t){const{x:e,y:i}=this.getProps(["x","y"],t);return{x:e,y:i}}hasValue(){return N(this.x)&&N(this.y)}getProps(t,e){const i=this.$animations;if(!e||!i)return this;const s={};return t.forEach((t=>{s[t]=i[t]&&i[t].active()?i[t]._to:this[t]})),s}}function Ys(t,e){const i=t.options.ticks,n=function(t){const e=t.options.offset,i=t._tickSize(),s=t._length/i+(e?0:1),n=t._maxLength/i;return Math.floor(Math.min(s,n))}(t),o=Math.min(i.maxTicksLimit||n,n),a=i.major.enabled?function(t){const e=[];let i,s;for(i=0,s=t.length;i<s;i++)t[i].major&&e.push(i);return e}(e):[],r=a.length,l=a[0],h=a[r-1],c=[];if(r>o)return function(t,e,i,s){let n,o=0,a=i[0];for(s=Math.ceil(s),n=0;n<t.length;n++)n===a&&(e.push(t[n]),o++,a=i[o*s])}(e,c,a,r/o),c;const d=function(t,e,i){const s=function(t){const e=t.length;let i,s;if(e<2)return!1;for(s=t[0],i=1;i<e;++i)if(t[i]-t[i-1]!==s)return!1;return s}(t),n=e.length/i;if(!s)return Math.max(n,1);const o=W(s);for(let t=0,e=o.length-1;t<e;t++){const e=o[t];if(e>n)return e}return Math.max(n,1)}(a,e,o);if(r>0){let t,i;const n=r>1?Math.round((h-l)/(r-1)):null;for(Us(e,c,d,s(n)?0:l-n,l),t=0,i=r-1;t<i;t++)Us(e,c,d,a[t],a[t+1]);return Us(e,c,d,h,s(n)?e.length:h+n),c}return Us(e,c,d),c}function Us(t,e,i,s,n){const o=l(s,0),a=Math.min(l(n,t.length),t.length);let r,h,c,d=0;for(i=Math.ceil(i),n&&(r=n-s,i=r/Math.floor(r/i)),c=o;c<0;)d++,c=Math.round(o+d*i);for(h=Math.max(o,0);h<a;h++)h===c&&(e.push(t[h]),d++,c=Math.round(o+d*i))}const Xs=(t,e,i)=>"top"===e||"left"===e?t[e]+i:t[e]-i,qs=(t,e)=>Math.min(e||t,t);function Ks(t,e){const i=[],s=t.length/e,n=t.length;let o=0;for(;o<n;o+=s)i.push(t[Math.floor(o)]);return i}function Gs(t,e,i){const s=t.ticks.length,n=Math.min(e,s-1),o=t._startPixel,a=t._endPixel,r=1e-6;let l,h=t.getPixelForTick(n);if(!(i&&(l=1===s?Math.max(h-o,a-h):0===e?(t.getPixelForTick(1)-h)/2:(h-t.getPixelForTick(n-1))/2,h+=n<e?l:-l,h<o-r||h>a+r)))return h}function Js(t){return t.drawTicks?t.tickLength:0}function Zs(t,e){if(!t.display)return 0;const i=Si(t.font,e),s=ki(t.padding);return(n(t.text)?t.text.length:1)*i.lineHeight+s.height}function Qs(t,e,i){let s=ut(t);return(i&&"right"!==e||!i&&"right"===e)&&(s=(t=>"left"===t?"right":"right"===t?"left":t)(s)),s}class tn extends $s{constructor(t){super(),this.id=t.id,this.type=t.type,this.options=void 0,this.ctx=t.ctx,this.chart=t.chart,this.top=void 0,this.bottom=void 0,this.left=void 0,this.right=void 0,this.width=void 0,this.height=void 0,this._margins={left:0,right:0,top:0,bottom:0},this.maxWidth=void 0,this.maxHeight=void 0,this.paddingTop=void 0,this.paddingBottom=void 0,this.paddingLeft=void 0,this.paddingRight=void 0,this.axis=void 0,this.labelRotation=void 0,this.min=void 0,this.max=void 0,this._range=void 0,this.ticks=[],this._gridLineItems=null,this._labelItems=null,this._labelSizes=null,this._length=0,this._maxLength=0,this._longestTextCache={},this._startPixel=void 0,this._endPixel=void 0,this._reversePixels=!1,this._userMax=void 0,this._userMin=void 0,this._suggestedMax=void 0,this._suggestedMin=void 0,this._ticksLength=0,this._borderValue=0,this._cache={},this._dataLimitsCached=!1,this.$context=void 0}init(t){this.options=t.setContext(this.getContext()),this.axis=t.axis,this._userMin=this.parse(t.min),this._userMax=this.parse(t.max),this._suggestedMin=this.parse(t.suggestedMin),this._suggestedMax=this.parse(t.suggestedMax)}parse(t,e){return t}getUserBounds(){let{_userMin:t,_userMax:e,_suggestedMin:i,_suggestedMax:s}=this;return t=r(t,Number.POSITIVE_INFINITY),e=r(e,Number.NEGATIVE_INFINITY),i=r(i,Number.POSITIVE_INFINITY),s=r(s,Number.NEGATIVE_INFINITY),{min:r(t,i),max:r(e,s),minDefined:a(t),maxDefined:a(e)}}getMinMax(t){let e,{min:i,max:s,minDefined:n,maxDefined:o}=this.getUserBounds();if(n&&o)return{min:i,max:s};const a=this.getMatchingVisibleMetas();for(let r=0,l=a.length;r<l;++r)e=a[r].controller.getMinMax(this,t),n||(i=Math.min(i,e.min)),o||(s=Math.max(s,e.max));return i=o&&i>s?s:i,s=n&&i>s?i:s,{min:r(i,r(s,i)),max:r(s,r(i,s))}}getPadding(){return{left:this.paddingLeft||0,top:this.paddingTop||0,right:this.paddingRight||0,bottom:this.paddingBottom||0}}getTicks(){return this.ticks}getLabels(){const t=this.chart.data;return this.options.labels||(this.isHorizontal()?t.xLabels:t.yLabels)||t.labels||[]}getLabelItems(t=this.chart.chartArea){return this._labelItems||(this._labelItems=this._computeLabelItems(t))}beforeLayout(){this._cache={},this._dataLimitsCached=!1}beforeUpdate(){d(this.options.beforeUpdate,[this])}update(t,e,i){const{beginAtZero:s,grace:n,ticks:o}=this.options,a=o.sampleSize;this.beforeUpdate(),this.maxWidth=t,this.maxHeight=e,this._margins=i=Object.assign({left:0,right:0,top:0,bottom:0},i),this.ticks=null,this._labelSizes=null,this._gridLineItems=null,this._labelItems=null,this.beforeSetDimensions(),this.setDimensions(),this.afterSetDimensions(),this._maxLength=this.isHorizontal()?this.width+i.left+i.right:this.height+i.top+i.bottom,this._dataLimitsCached||(this.beforeDataLimits(),this.determineDataLimits(),this.afterDataLimits(),this._range=Di(this,n,s),this._dataLimitsCached=!0),this.beforeBuildTicks(),this.ticks=this.buildTicks()||[],this.afterBuildTicks();const r=a<this.ticks.length;this._convertTicksToLabels(r?Ks(this.ticks,a):this.ticks),this.configure(),this.beforeCalculateLabelRotation(),this.calculateLabelRotation(),this.afterCalculateLabelRotation(),o.display&&(o.autoSkip||"auto"===o.source)&&(this.ticks=Ys(this,this.ticks),this._labelSizes=null,this.afterAutoSkip()),r&&this._convertTicksToLabels(this.ticks),this.beforeFit(),this.fit(),this.afterFit(),this.afterUpdate()}configure(){let t,e,i=this.options.reverse;this.isHorizontal()?(t=this.left,e=this.right):(t=this.top,e=this.bottom,i=!i),this._startPixel=t,this._endPixel=e,this._reversePixels=i,this._length=e-t,this._alignToPixels=this.options.alignToPixels}afterUpdate(){d(this.options.afterUpdate,[this])}beforeSetDimensions(){d(this.options.beforeSetDimensions,[this])}setDimensions(){this.isHorizontal()?(this.width=this.maxWidth,this.left=0,this.right=this.width):(this.height=this.maxHeight,this.top=0,this.bottom=this.height),this.paddingLeft=0,this.paddingTop=0,this.paddingRight=0,this.paddingBottom=0}afterSetDimensions(){d(this.options.afterSetDimensions,[this])}_callHooks(t){this.chart.notifyPlugins(t,this.getContext()),d(this.options[t],[this])}beforeDataLimits(){this._callHooks("beforeDataLimits")}determineDataLimits(){}afterDataLimits(){this._callHooks("afterDataLimits")}beforeBuildTicks(){this._callHooks("beforeBuildTicks")}buildTicks(){return[]}afterBuildTicks(){this._callHooks("afterBuildTicks")}beforeTickToLabelConversion(){d(this.options.beforeTickToLabelConversion,[this])}generateTickLabels(t){const e=this.options.ticks;let i,s,n;for(i=0,s=t.length;i<s;i++)n=t[i],n.label=d(e.callback,[n.value,i,t],this)}afterTickToLabelConversion(){d(this.options.afterTickToLabelConversion,[this])}beforeCalculateLabelRotation(){d(this.options.beforeCalculateLabelRotation,[this])}calculateLabelRotation(){const t=this.options,e=t.ticks,i=qs(this.ticks.length,t.ticks.maxTicksLimit),s=e.minRotation||0,n=e.maxRotation;let o,a,r,l=s;if(!this._isVisible()||!e.display||s>=n||i<=1||!this.isHorizontal())return void(this.labelRotation=s);const h=this._getLabelSizes(),c=h.widest.width,d=h.highest.height,u=Z(this.chart.width-c,0,this.maxWidth);o=t.offset?this.maxWidth/i:u/(i-1),c+6>o&&(o=u/(i-(t.offset?.5:1)),a=this.maxHeight-Js(t.grid)-e.padding-Zs(t.title,this.chart.options.font),r=Math.sqrt(c*c+d*d),l=Y(Math.min(Math.asin(Z((h.highest.height+6)/o,-1,1)),Math.asin(Z(a/r,-1,1))-Math.asin(Z(d/r,-1,1)))),l=Math.max(s,Math.min(n,l))),this.labelRotation=l}afterCalculateLabelRotation(){d(this.options.afterCalculateLabelRotation,[this])}afterAutoSkip(){}beforeFit(){d(this.options.beforeFit,[this])}fit(){const t={width:0,height:0},{chart:e,options:{ticks:i,title:s,grid:n}}=this,o=this._isVisible(),a=this.isHorizontal();if(o){const o=Zs(s,e.options.font);if(a?(t.width=this.maxWidth,t.height=Js(n)+o):(t.height=this.maxHeight,t.width=Js(n)+o),i.display&&this.ticks.length){const{first:e,last:s,widest:n,highest:o}=this._getLabelSizes(),r=2*i.padding,l=$(this.labelRotation),h=Math.cos(l),c=Math.sin(l);if(a){const e=i.mirror?0:c*n.width+h*o.height;t.height=Math.min(this.maxHeight,t.height+e+r)}else{const e=i.mirror?0:h*n.width+c*o.height;t.width=Math.min(this.maxWidth,t.width+e+r)}this._calculatePadding(e,s,c,h)}}this._handleMargins(),a?(this.width=this._length=e.width-this._margins.left-this._margins.right,this.height=t.height):(this.width=t.width,this.height=this._length=e.height-this._margins.top-this._margins.bottom)}_calculatePadding(t,e,i,s){const{ticks:{align:n,padding:o},position:a}=this.options,r=0!==this.labelRotation,l="top"!==a&&"x"===this.axis;if(this.isHorizontal()){const a=this.getPixelForTick(0)-this.left,h=this.right-this.getPixelForTick(this.ticks.length-1);let c=0,d=0;r?l?(c=s*t.width,d=i*e.height):(c=i*t.height,d=s*e.width):"start"===n?d=e.width:"end"===n?c=t.width:"inner"!==n&&(c=t.width/2,d=e.width/2),this.paddingLeft=Math.max((c-a+o)*this.width/(this.width-a),0),this.paddingRight=Math.max((d-h+o)*this.width/(this.width-h),0)}else{let i=e.height/2,s=t.height/2;"start"===n?(i=0,s=t.height):"end"===n&&(i=e.height,s=0),this.paddingTop=i+o,this.paddingBottom=s+o}}_handleMargins(){this._margins&&(this._margins.left=Math.max(this.paddingLeft,this._margins.left),this._margins.top=Math.max(this.paddingTop,this._margins.top),this._margins.right=Math.max(this.paddingRight,this._margins.right),this._margins.bottom=Math.max(this.paddingBottom,this._margins.bottom))}afterFit(){d(this.options.afterFit,[this])}isHorizontal(){const{axis:t,position:e}=this.options;return"top"===e||"bottom"===e||"x"===t}isFullSize(){return this.options.fullSize}_convertTicksToLabels(t){let e,i;for(this.beforeTickToLabelConversion(),this.generateTickLabels(t),e=0,i=t.length;e<i;e++)s(t[e].label)&&(t.splice(e,1),i--,e--);this.afterTickToLabelConversion()}_getLabelSizes(){let t=this._labelSizes;if(!t){const e=this.options.ticks.sampleSize;let i=this.ticks;e<i.length&&(i=Ks(i,e)),this._labelSizes=t=this._computeLabelSizes(i,i.length,this.options.ticks.maxTicksLimit)}return t}_computeLabelSizes(t,e,i){const{ctx:o,_longestTextCache:a}=this,r=[],l=[],h=Math.floor(e/qs(e,i));let c,d,f,g,p,m,x,b,_,y,v,M=0,w=0;for(c=0;c<e;c+=h){if(g=t[c].label,p=this._resolveTickFontOptions(c),o.font=m=p.string,x=a[m]=a[m]||{data:{},gc:[]},b=p.lineHeight,_=y=0,s(g)||n(g)){if(n(g))for(d=0,f=g.length;d<f;++d)v=g[d],s(v)||n(v)||(_=Ce(o,x.data,x.gc,_,v),y+=b)}else _=Ce(o,x.data,x.gc,_,g),y=b;r.push(_),l.push(y),M=Math.max(_,M),w=Math.max(y,w)}!function(t,e){u(t,(t=>{const i=t.gc,s=i.length/2;let n;if(s>e){for(n=0;n<s;++n)delete t.data[i[n]];i.splice(0,s)}}))}(a,e);const k=r.indexOf(M),S=l.indexOf(w),P=t=>({width:r[t]||0,height:l[t]||0});return{first:P(0),last:P(e-1),widest:P(k),highest:P(S),widths:r,heights:l}}getLabelForValue(t){return t}getPixelForValue(t,e){return NaN}getValueForPixel(t){}getPixelForTick(t){const e=this.ticks;return t<0||t>e.length-1?null:this.getPixelForValue(e[t].value)}getPixelForDecimal(t){this._reversePixels&&(t=1-t);const e=this._startPixel+t*this._length;return Q(this._alignToPixels?Ae(this.chart,e,0):e)}getDecimalForPixel(t){const e=(t-this._startPixel)/this._length;return this._reversePixels?1-e:e}getBasePixel(){return this.getPixelForValue(this.getBaseValue())}getBaseValue(){const{min:t,max:e}=this;return t<0&&e<0?e:t>0&&e>0?t:0}getContext(t){const e=this.ticks||[];if(t>=0&&t<e.length){const i=e[t];return i.$context||(i.$context=function(t,e,i){return Ci(t,{tick:i,index:e,type:"tick"})}(this.getContext(),t,i))}return this.$context||(this.$context=Ci(this.chart.getContext(),{scale:this,type:"scale"}))}_tickSize(){const t=this.options.ticks,e=$(this.labelRotation),i=Math.abs(Math.cos(e)),s=Math.abs(Math.sin(e)),n=this._getLabelSizes(),o=t.autoSkipPadding||0,a=n?n.widest.width+o:0,r=n?n.highest.height+o:0;return this.isHorizontal()?r*i>a*s?a/i:r/s:r*s<a*i?r/i:a/s}_isVisible(){const t=this.options.display;return"auto"!==t?!!t:this.getMatchingVisibleMetas().length>0}_computeGridLineItems(t){const e=this.axis,i=this.chart,s=this.options,{grid:n,position:a,border:r}=s,h=n.offset,c=this.isHorizontal(),d=this.ticks.length+(h?1:0),u=Js(n),f=[],g=r.setContext(this.getContext()),p=g.display?g.width:0,m=p/2,x=function(t){return Ae(i,t,p)};let b,_,y,v,M,w,k,S,P,D,C,O;if("top"===a)b=x(this.bottom),w=this.bottom-u,S=b-m,D=x(t.top)+m,O=t.bottom;else if("bottom"===a)b=x(this.top),D=t.top,O=x(t.bottom)-m,w=b+m,S=this.top+u;else if("left"===a)b=x(this.right),M=this.right-u,k=b-m,P=x(t.left)+m,C=t.right;else if("right"===a)b=x(this.left),P=t.left,C=x(t.right)-m,M=b+m,k=this.left+u;else if("x"===e){if("center"===a)b=x((t.top+t.bottom)/2+.5);else if(o(a)){const t=Object.keys(a)[0],e=a[t];b=x(this.chart.scales[t].getPixelForValue(e))}D=t.top,O=t.bottom,w=b+m,S=w+u}else if("y"===e){if("center"===a)b=x((t.left+t.right)/2);else if(o(a)){const t=Object.keys(a)[0],e=a[t];b=x(this.chart.scales[t].getPixelForValue(e))}M=b-m,k=M-u,P=t.left,C=t.right}const A=l(s.ticks.maxTicksLimit,d),T=Math.max(1,Math.ceil(d/A));for(_=0;_<d;_+=T){const t=this.getContext(_),e=n.setContext(t),s=r.setContext(t),o=e.lineWidth,a=e.color,l=s.dash||[],d=s.dashOffset,u=e.tickWidth,g=e.tickColor,p=e.tickBorderDash||[],m=e.tickBorderDashOffset;y=Gs(this,_,h),void 0!==y&&(v=Ae(i,y,o),c?M=k=P=C=v:w=S=D=O=v,f.push({tx1:M,ty1:w,tx2:k,ty2:S,x1:P,y1:D,x2:C,y2:O,width:o,color:a,borderDash:l,borderDashOffset:d,tickWidth:u,tickColor:g,tickBorderDash:p,tickBorderDashOffset:m}))}return this._ticksLength=d,this._borderValue=b,f}_computeLabelItems(t){const e=this.axis,i=this.options,{position:s,ticks:a}=i,r=this.isHorizontal(),l=this.ticks,{align:h,crossAlign:c,padding:d,mirror:u}=a,f=Js(i.grid),g=f+d,p=u?-d:g,m=-$(this.labelRotation),x=[];let b,_,y,v,M,w,k,S,P,D,C,O,A="middle";if("top"===s)w=this.bottom-p,k=this._getXAxisLabelAlignment();else if("bottom"===s)w=this.top+p,k=this._getXAxisLabelAlignment();else if("left"===s){const t=this._getYAxisLabelAlignment(f);k=t.textAlign,M=t.x}else if("right"===s){const t=this._getYAxisLabelAlignment(f);k=t.textAlign,M=t.x}else if("x"===e){if("center"===s)w=(t.top+t.bottom)/2+g;else if(o(s)){const t=Object.keys(s)[0],e=s[t];w=this.chart.scales[t].getPixelForValue(e)+g}k=this._getXAxisLabelAlignment()}else if("y"===e){if("center"===s)M=(t.left+t.right)/2-g;else if(o(s)){const t=Object.keys(s)[0],e=s[t];M=this.chart.scales[t].getPixelForValue(e)}k=this._getYAxisLabelAlignment(f).textAlign}"y"===e&&("start"===h?A="top":"end"===h&&(A="bottom"));const T=this._getLabelSizes();for(b=0,_=l.length;b<_;++b){y=l[b],v=y.label;const t=a.setContext(this.getContext(b));S=this.getPixelForTick(b)+a.labelOffset,P=this._resolveTickFontOptions(b),D=P.lineHeight,C=n(v)?v.length:1;const e=C/2,i=t.color,o=t.textStrokeColor,h=t.textStrokeWidth;let d,f=k;if(r?(M=S,"inner"===k&&(f=b===_-1?this.options.reverse?"left":"right":0===b?this.options.reverse?"right":"left":"center"),O="top"===s?"near"===c||0!==m?-C*D+D/2:"center"===c?-T.highest.height/2-e*D+D:-T.highest.height+D/2:"near"===c||0!==m?D/2:"center"===c?T.highest.height/2-e*D:T.highest.height-C*D,u&&(O*=-1),0===m||t.showLabelBackdrop||(M+=D/2*Math.sin(m))):(w=S,O=(1-C)*D/2),t.showLabelBackdrop){const e=ki(t.backdropPadding),i=T.heights[b],s=T.widths[b];let n=O-e.top,o=0-e.left;switch(A){case"middle":n-=i/2;break;case"bottom":n-=i}switch(k){case"center":o-=s/2;break;case"right":o-=s;break;case"inner":b===_-1?o-=s:b>0&&(o-=s/2)}d={left:o,top:n,width:s+e.width,height:i+e.height,color:t.backdropColor}}x.push({label:v,font:P,textOffset:O,options:{rotation:m,color:i,strokeColor:o,strokeWidth:h,textAlign:f,textBaseline:A,translation:[M,w],backdrop:d}})}return x}_getXAxisLabelAlignment(){const{position:t,ticks:e}=this.options;if(-$(this.labelRotation))return"top"===t?"left":"right";let i="center";return"start"===e.align?i="left":"end"===e.align?i="right":"inner"===e.align&&(i="inner"),i}_getYAxisLabelAlignment(t){const{position:e,ticks:{crossAlign:i,mirror:s,padding:n}}=this.options,o=t+n,a=this._getLabelSizes().widest.width;let r,l;return"left"===e?s?(l=this.right+n,"near"===i?r="left":"center"===i?(r="center",l+=a/2):(r="right",l+=a)):(l=this.right-o,"near"===i?r="right":"center"===i?(r="center",l-=a/2):(r="left",l=this.left)):"right"===e?s?(l=this.left+n,"near"===i?r="right":"center"===i?(r="center",l-=a/2):(r="left",l-=a)):(l=this.left+o,"near"===i?r="left":"center"===i?(r="center",l+=a/2):(r="right",l=this.right)):r="right",{textAlign:r,x:l}}_computeLabelArea(){if(this.options.ticks.mirror)return;const t=this.chart,e=this.options.position;return"left"===e||"right"===e?{top:0,left:this.left,bottom:t.height,right:this.right}:"top"===e||"bottom"===e?{top:this.top,left:0,bottom:this.bottom,right:t.width}:void 0}drawBackground(){const{ctx:t,options:{backgroundColor:e},left:i,top:s,width:n,height:o}=this;e&&(t.save(),t.fillStyle=e,t.fillRect(i,s,n,o),t.restore())}getLineWidthForValue(t){const e=this.options.grid;if(!this._isVisible()||!e.display)return 0;const i=this.ticks.findIndex((e=>e.value===t));if(i>=0){return e.setContext(this.getContext(i)).lineWidth}return 0}drawGrid(t){const e=this.options.grid,i=this.ctx,s=this._gridLineItems||(this._gridLineItems=this._computeGridLineItems(t));let n,o;const a=(t,e,s)=>{s.width&&s.color&&(i.save(),i.lineWidth=s.width,i.strokeStyle=s.color,i.setLineDash(s.borderDash||[]),i.lineDashOffset=s.borderDashOffset,i.beginPath(),i.moveTo(t.x,t.y),i.lineTo(e.x,e.y),i.stroke(),i.restore())};if(e.display)for(n=0,o=s.length;n<o;++n){const t=s[n];e.drawOnChartArea&&a({x:t.x1,y:t.y1},{x:t.x2,y:t.y2},t),e.drawTicks&&a({x:t.tx1,y:t.ty1},{x:t.tx2,y:t.ty2},{color:t.tickColor,width:t.tickWidth,borderDash:t.tickBorderDash,borderDashOffset:t.tickBorderDashOffset})}}drawBorder(){const{chart:t,ctx:e,options:{border:i,grid:s}}=this,n=i.setContext(this.getContext()),o=i.display?n.width:0;if(!o)return;const a=s.setContext(this.getContext(0)).lineWidth,r=this._borderValue;let l,h,c,d;this.isHorizontal()?(l=Ae(t,this.left,o)-o/2,h=Ae(t,this.right,a)+a/2,c=d=r):(c=Ae(t,this.top,o)-o/2,d=Ae(t,this.bottom,a)+a/2,l=h=r),e.save(),e.lineWidth=n.width,e.strokeStyle=n.color,e.beginPath(),e.moveTo(l,c),e.lineTo(h,d),e.stroke(),e.restore()}drawLabels(t){if(!this.options.ticks.display)return;const e=this.ctx,i=this._computeLabelArea();i&&Ie(e,i);const s=this.getLabelItems(t);for(const t of s){const i=t.options,s=t.font;Ne(e,t.label,0,t.textOffset,s,i)}i&&ze(e)}drawTitle(){const{ctx:t,options:{position:e,title:i,reverse:s}}=this;if(!i.display)return;const a=Si(i.font),r=ki(i.padding),l=i.align;let h=a.lineHeight/2;"bottom"===e||"center"===e||o(e)?(h+=r.bottom,n(i.text)&&(h+=a.lineHeight*(i.text.length-1))):h+=r.top;const{titleX:c,titleY:d,maxWidth:u,rotation:f}=function(t,e,i,s){const{top:n,left:a,bottom:r,right:l,chart:h}=t,{chartArea:c,scales:d}=h;let u,f,g,p=0;const m=r-n,x=l-a;if(t.isHorizontal()){if(f=ft(s,a,l),o(i)){const t=Object.keys(i)[0],s=i[t];g=d[t].getPixelForValue(s)+m-e}else g="center"===i?(c.bottom+c.top)/2+m-e:Xs(t,i,e);u=l-a}else{if(o(i)){const t=Object.keys(i)[0],s=i[t];f=d[t].getPixelForValue(s)-x+e}else f="center"===i?(c.left+c.right)/2-x+e:Xs(t,i,e);g=ft(s,r,n),p="left"===i?-E:E}return{titleX:f,titleY:g,maxWidth:u,rotation:p}}(this,h,e,l);Ne(t,i.text,0,0,a,{color:i.color,maxWidth:u,rotation:f,textAlign:Qs(l,e,s),textBaseline:"middle",translation:[c,d]})}draw(t){this._isVisible()&&(this.drawBackground(),this.drawGrid(t),this.drawBorder(),this.drawTitle(),this.drawLabels(t))}_layers(){const t=this.options,e=t.ticks&&t.ticks.z||0,i=l(t.grid&&t.grid.z,-1),s=l(t.border&&t.border.z,0);return this._isVisible()&&this.draw===tn.prototype.draw?[{z:i,draw:t=>{this.drawBackground(),this.drawGrid(t),this.drawTitle()}},{z:s,draw:()=>{this.drawBorder()}},{z:e,draw:t=>{this.drawLabels(t)}}]:[{z:e,draw:t=>{this.draw(t)}}]}getMatchingVisibleMetas(t){const e=this.chart.getSortedVisibleDatasetMetas(),i=this.axis+"AxisID",s=[];let n,o;for(n=0,o=e.length;n<o;++n){const o=e[n];o[i]!==this.id||t&&o.type!==t||s.push(o)}return s}_resolveTickFontOptions(t){return Si(this.options.ticks.setContext(this.getContext(t)).font)}_maxDigits(){const t=this._resolveTickFontOptions(0).lineHeight;return(this.isHorizontal()?this.width:this.height)/t}}class en{constructor(t,e,i){this.type=t,this.scope=e,this.override=i,this.items=Object.create(null)}isForType(t){return Object.prototype.isPrototypeOf.call(this.type.prototype,t.prototype)}register(t){const e=Object.getPrototypeOf(t);let i;(function(t){return"id"in t&&"defaults"in t})(e)&&(i=this.register(e));const s=this.items,n=t.id,o=this.scope+"."+n;if(!n)throw new Error("class does not have id: "+t);return n in s||(s[n]=t,function(t,e,i){const s=x(Object.create(null),[i?ue.get(i):{},ue.get(e),t.defaults]);ue.set(e,s),t.defaultRoutes&&function(t,e){Object.keys(e).forEach((i=>{const s=i.split("."),n=s.pop(),o=[t].concat(s).join("."),a=e[i].split("."),r=a.pop(),l=a.join(".");ue.route(o,n,l,r)}))}(e,t.defaultRoutes);t.descriptors&&ue.describe(e,t.descriptors)}(t,o,i),this.override&&ue.override(t.id,t.overrides)),o}get(t){return this.items[t]}unregister(t){const e=this.items,i=t.id,s=this.scope;i in e&&delete e[i],s&&i in ue[s]&&(delete ue[s][i],this.override&&delete re[i])}}class sn{constructor(){this.controllers=new en(js,"datasets",!0),this.elements=new en($s,"elements"),this.plugins=new en(Object,"plugins"),this.scales=new en(tn,"scales"),this._typedRegistries=[this.controllers,this.scales,this.elements]}add(...t){this._each("register",t)}remove(...t){this._each("unregister",t)}addControllers(...t){this._each("register",t,this.controllers)}addElements(...t){this._each("register",t,this.elements)}addPlugins(...t){this._each("register",t,this.plugins)}addScales(...t){this._each("register",t,this.scales)}getController(t){return this._get(t,this.controllers,"controller")}getElement(t){return this._get(t,this.elements,"element")}getPlugin(t){return this._get(t,this.plugins,"plugin")}getScale(t){return this._get(t,this.scales,"scale")}removeControllers(...t){this._each("unregister",t,this.controllers)}removeElements(...t){this._each("unregister",t,this.elements)}removePlugins(...t){this._each("unregister",t,this.plugins)}removeScales(...t){this._each("unregister",t,this.scales)}_each(t,e,i){[...e].forEach((e=>{const s=i||this._getRegistryForType(e);i||s.isForType(e)||s===this.plugins&&e.id?this._exec(t,s,e):u(e,(e=>{const s=i||this._getRegistryForType(e);this._exec(t,s,e)}))}))}_exec(t,e,i){const s=w(t);d(i["before"+s],[],i),e[t](i),d(i["after"+s],[],i)}_getRegistryForType(t){for(let e=0;e<this._typedRegistries.length;e++){const i=this._typedRegistries[e];if(i.isForType(t))return i}return this.plugins}_get(t,e,i){const s=e.get(t);if(void 0===s)throw new Error('"'+t+'" is not a registered '+i+".");return s}}var nn=new sn;class on{constructor(){this._init=[]}notify(t,e,i,s){"beforeInit"===e&&(this._init=this._createDescriptors(t,!0),this._notify(this._init,t,"install"));const n=s?this._descriptors(t).filter(s):this._descriptors(t),o=this._notify(n,t,e,i);return"afterDestroy"===e&&(this._notify(n,t,"stop"),this._notify(this._init,t,"uninstall")),o}_notify(t,e,i,s){s=s||{};for(const n of t){const t=n.plugin;if(!1===d(t[i],[e,s,n.options],t)&&s.cancelable)return!1}return!0}invalidate(){s(this._cache)||(this._oldCache=this._cache,this._cache=void 0)}_descriptors(t){if(this._cache)return this._cache;const e=this._cache=this._createDescriptors(t);return this._notifyStateChanges(t),e}_createDescriptors(t,e){const i=t&&t.config,s=l(i.options&&i.options.plugins,{}),n=function(t){const e={},i=[],s=Object.keys(nn.plugins.items);for(let t=0;t<s.length;t++)i.push(nn.getPlugin(s[t]));const n=t.plugins||[];for(let t=0;t<n.length;t++){const s=n[t];-1===i.indexOf(s)&&(i.push(s),e[s.id]=!0)}return{plugins:i,localIds:e}}(i);return!1!==s||e?function(t,{plugins:e,localIds:i},s,n){const o=[],a=t.getContext();for(const r of e){const e=r.id,l=an(s[e],n);null!==l&&o.push({plugin:r,options:rn(t.config,{plugin:r,local:i[e]},l,a)})}return o}(t,n,s,e):[]}_notifyStateChanges(t){const e=this._oldCache||[],i=this._cache,s=(t,e)=>t.filter((t=>!e.some((e=>t.plugin.id===e.plugin.id))));this._notify(s(e,i),t,"stop"),this._notify(s(i,e),t,"start")}}function an(t,e){return e||!1!==t?!0===t?{}:t:null}function rn(t,{plugin:e,local:i},s,n){const o=t.pluginScopeKeys(e),a=t.getOptionScopes(s,o);return i&&e.defaults&&a.push(e.defaults),t.createResolver(a,n,[""],{scriptable:!1,indexable:!1,allKeys:!0})}function ln(t,e){const i=ue.datasets[t]||{};return((e.datasets||{})[t]||{}).indexAxis||e.indexAxis||i.indexAxis||"x"}function hn(t){if("x"===t||"y"===t||"r"===t)return t}function cn(t,...e){if(hn(t))return t;for(const s of e){const e=s.axis||("top"===(i=s.position)||"bottom"===i?"x":"left"===i||"right"===i?"y":void 0)||t.length>1&&hn(t[0].toLowerCase());if(e)return e}var i;throw new Error(`Cannot determine type of '${t}' axis. Please provide 'axis' or 'position' option.`)}function dn(t,e,i){if(i[e+"AxisID"]===t)return{axis:e}}function un(t,e){const i=re[t.type]||{scales:{}},s=e.scales||{},n=ln(t.type,e),a=Object.create(null);return Object.keys(s).forEach((e=>{const r=s[e];if(!o(r))return console.error(`Invalid scale configuration for scale: ${e}`);if(r._proxy)return console.warn(`Ignoring resolver passed as options for scale: ${e}`);const l=cn(e,r,function(t,e){if(e.data&&e.data.datasets){const i=e.data.datasets.filter((e=>e.xAxisID===t||e.yAxisID===t));if(i.length)return dn(t,"x",i[0])||dn(t,"y",i[0])}return{}}(e,t),ue.scales[r.type]),h=function(t,e){return t===e?"_index_":"_value_"}(l,n),c=i.scales||{};a[e]=b(Object.create(null),[{axis:l},r,c[l],c[h]])})),t.data.datasets.forEach((i=>{const n=i.type||t.type,o=i.indexAxis||ln(n,e),r=(re[n]||{}).scales||{};Object.keys(r).forEach((t=>{const e=function(t,e){let i=t;return"_index_"===t?i=e:"_value_"===t&&(i="x"===e?"y":"x"),i}(t,o),n=i[e+"AxisID"]||e;a[n]=a[n]||Object.create(null),b(a[n],[{axis:e},s[n],r[t]])}))})),Object.keys(a).forEach((t=>{const e=a[t];b(e,[ue.scales[e.type],ue.scale])})),a}function fn(t){const e=t.options||(t.options={});e.plugins=l(e.plugins,{}),e.scales=un(t,e)}function gn(t){return(t=t||{}).datasets=t.datasets||[],t.labels=t.labels||[],t}const pn=new Map,mn=new Set;function xn(t,e){let i=pn.get(t);return i||(i=e(),pn.set(t,i),mn.add(i)),i}const bn=(t,e,i)=>{const s=M(e,i);void 0!==s&&t.add(s)};class _n{constructor(t){this._config=function(t){return(t=t||{}).data=gn(t.data),fn(t),t}(t),this._scopeCache=new Map,this._resolverCache=new Map}get platform(){return this._config.platform}get type(){return this._config.type}set type(t){this._config.type=t}get data(){return this._config.data}set data(t){this._config.data=gn(t)}get options(){return this._config.options}set options(t){this._config.options=t}get plugins(){return this._config.plugins}update(){const t=this._config;this.clearCache(),fn(t)}clearCache(){this._scopeCache.clear(),this._resolverCache.clear()}datasetScopeKeys(t){return xn(t,(()=>[[`datasets.${t}`,""]]))}datasetAnimationScopeKeys(t,e){return xn(`${t}.transition.${e}`,(()=>[[`datasets.${t}.transitions.${e}`,`transitions.${e}`],[`datasets.${t}`,""]]))}datasetElementScopeKeys(t,e){return xn(`${t}-${e}`,(()=>[[`datasets.${t}.elements.${e}`,`datasets.${t}`,`elements.${e}`,""]]))}pluginScopeKeys(t){const e=t.id;return xn(`${this.type}-plugin-${e}`,(()=>[[`plugins.${e}`,...t.additionalOptionScopes||[]]]))}_cachedScopes(t,e){const i=this._scopeCache;let s=i.get(t);return s&&!e||(s=new Map,i.set(t,s)),s}getOptionScopes(t,e,i){const{options:s,type:n}=this,o=this._cachedScopes(t,i),a=o.get(e);if(a)return a;const r=new Set;e.forEach((e=>{t&&(r.add(t),e.forEach((e=>bn(r,t,e)))),e.forEach((t=>bn(r,s,t))),e.forEach((t=>bn(r,re[n]||{},t))),e.forEach((t=>bn(r,ue,t))),e.forEach((t=>bn(r,le,t)))}));const l=Array.from(r);return 0===l.length&&l.push(Object.create(null)),mn.has(e)&&o.set(e,l),l}chartOptionScopes(){const{options:t,type:e}=this;return[t,re[e]||{},ue.datasets[e]||{},{type:e},ue,le]}resolveNamedOptions(t,e,i,s=[""]){const o={$shared:!0},{resolver:a,subPrefixes:r}=yn(this._resolverCache,t,s);let l=a;if(function(t,e){const{isScriptable:i,isIndexable:s}=Ye(t);for(const o of e){const e=i(o),a=s(o),r=(a||e)&&t[o];if(e&&(S(r)||vn(r))||a&&n(r))return!0}return!1}(a,e)){o.$shared=!1;l=$e(a,i=S(i)?i():i,this.createResolver(t,i,r))}for(const t of e)o[t]=l[t];return o}createResolver(t,e,i=[""],s){const{resolver:n}=yn(this._resolverCache,t,i);return o(e)?$e(n,e,void 0,s):n}}function yn(t,e,i){let s=t.get(e);s||(s=new Map,t.set(e,s));const n=i.join();let o=s.get(n);if(!o){o={resolver:je(e,i),subPrefixes:i.filter((t=>!t.toLowerCase().includes("hover")))},s.set(n,o)}return o}const vn=t=>o(t)&&Object.getOwnPropertyNames(t).some((e=>S(t[e])));const Mn=["top","bottom","left","right","chartArea"];function wn(t,e){return"top"===t||"bottom"===t||-1===Mn.indexOf(t)&&"x"===e}function kn(t,e){return function(i,s){return i[t]===s[t]?i[e]-s[e]:i[t]-s[t]}}function Sn(t){const e=t.chart,i=e.options.animation;e.notifyPlugins("afterRender"),d(i&&i.onComplete,[t],e)}function Pn(t){const e=t.chart,i=e.options.animation;d(i&&i.onProgress,[t],e)}function Dn(t){return fe()&&"string"==typeof t?t=document.getElementById(t):t&&t.length&&(t=t[0]),t&&t.canvas&&(t=t.canvas),t}const Cn={},On=t=>{const e=Dn(t);return Object.values(Cn).filter((t=>t.canvas===e)).pop()};function An(t,e,i){const s=Object.keys(t);for(const n of s){const s=+n;if(s>=e){const o=t[n];delete t[n],(i>0||s>e)&&(t[s+i]=o)}}}class Tn{static defaults=ue;static instances=Cn;static overrides=re;static registry=nn;static version="4.5.0";static getChart=On;static register(...t){nn.add(...t),Ln()}static unregister(...t){nn.remove(...t),Ln()}constructor(t,e){const s=this.config=new _n(e),n=Dn(t),o=On(n);if(o)throw new Error("Canvas is already in use. Chart with ID '"+o.id+"' must be destroyed before the canvas with ID '"+o.canvas.id+"' can be reused.");const a=s.createResolver(s.chartOptionScopes(),this.getContext());this.platform=new(s.platform||Ps(n)),this.platform.updateConfig(s);const r=this.platform.acquireContext(n,a.aspectRatio),l=r&&r.canvas,h=l&&l.height,c=l&&l.width;this.id=i(),this.ctx=r,this.canvas=l,this.width=c,this.height=h,this._options=a,this._aspectRatio=this.aspectRatio,this._layers=[],this._metasets=[],this._stacks=void 0,this.boxes=[],this.currentDevicePixelRatio=void 0,this.chartArea=void 0,this._active=[],this._lastEvent=void 0,this._listeners={},this._responsiveListeners=void 0,this._sortedMetasets=[],this.scales={},this._plugins=new on,this.$proxies={},this._hiddenIndices={},this.attached=!1,this._animationsDisabled=void 0,this.$context=void 0,this._doResize=dt((t=>this.update(t)),a.resizeDelay||0),this._dataChanges=[],Cn[this.id]=this,r&&l?(bt.listen(this,"complete",Sn),bt.listen(this,"progress",Pn),this._initialize(),this.attached&&this.update()):console.error("Failed to create chart: can't acquire context from the given item")}get aspectRatio(){const{options:{aspectRatio:t,maintainAspectRatio:e},width:i,height:n,_aspectRatio:o}=this;return s(t)?e&&o?o:n?i/n:null:t}get data(){return this.config.data}set data(t){this.config.data=t}get options(){return this._options}set options(t){this.config.options=t}get registry(){return nn}_initialize(){return this.notifyPlugins("beforeInit"),this.options.responsive?this.resize():ke(this,this.options.devicePixelRatio),this.bindEvents(),this.notifyPlugins("afterInit"),this}clear(){return Te(this.canvas,this.ctx),this}stop(){return bt.stop(this),this}resize(t,e){bt.running(this)?this._resizeBeforeDraw={width:t,height:e}:this._resize(t,e)}_resize(t,e){const i=this.options,s=this.canvas,n=i.maintainAspectRatio&&this.aspectRatio,o=this.platform.getMaximumSize(s,t,e,n),a=i.devicePixelRatio||this.platform.getDevicePixelRatio(),r=this.width?"resize":"attach";this.width=o.width,this.height=o.height,this._aspectRatio=this.aspectRatio,ke(this,a,!0)&&(this.notifyPlugins("resize",{size:o}),d(i.onResize,[this,o],this),this.attached&&this._doResize(r)&&this.render())}ensureScalesHaveIDs(){u(this.options.scales||{},((t,e)=>{t.id=e}))}buildOrUpdateScales(){const t=this.options,e=t.scales,i=this.scales,s=Object.keys(i).reduce(((t,e)=>(t[e]=!1,t)),{});let n=[];e&&(n=n.concat(Object.keys(e).map((t=>{const i=e[t],s=cn(t,i),n="r"===s,o="x"===s;return{options:i,dposition:n?"chartArea":o?"bottom":"left",dtype:n?"radialLinear":o?"category":"linear"}})))),u(n,(e=>{const n=e.options,o=n.id,a=cn(o,n),r=l(n.type,e.dtype);void 0!==n.position&&wn(n.position,a)===wn(e.dposition)||(n.position=e.dposition),s[o]=!0;let h=null;if(o in i&&i[o].type===r)h=i[o];else{h=new(nn.getScale(r))({id:o,type:r,ctx:this.ctx,chart:this}),i[h.id]=h}h.init(n,t)})),u(s,((t,e)=>{t||delete i[e]})),u(i,(t=>{ls.configure(this,t,t.options),ls.addBox(this,t)}))}_updateMetasets(){const t=this._metasets,e=this.data.datasets.length,i=t.length;if(t.sort(((t,e)=>t.index-e.index)),i>e){for(let t=e;t<i;++t)this._destroyDatasetMeta(t);t.splice(e,i-e)}this._sortedMetasets=t.slice(0).sort(kn("order","index"))}_removeUnreferencedMetasets(){const{_metasets:t,data:{datasets:e}}=this;t.length>e.length&&delete this._stacks,t.forEach(((t,i)=>{0===e.filter((e=>e===t._dataset)).length&&this._destroyDatasetMeta(i)}))}buildOrUpdateControllers(){const t=[],e=this.data.datasets;let i,s;for(this._removeUnreferencedMetasets(),i=0,s=e.length;i<s;i++){const s=e[i];let n=this.getDatasetMeta(i);const o=s.type||this.config.type;if(n.type&&n.type!==o&&(this._destroyDatasetMeta(i),n=this.getDatasetMeta(i)),n.type=o,n.indexAxis=s.indexAxis||ln(o,this.options),n.order=s.order||0,n.index=i,n.label=""+s.label,n.visible=this.isDatasetVisible(i),n.controller)n.controller.updateIndex(i),n.controller.linkScales();else{const e=nn.getController(o),{datasetElementType:s,dataElementType:a}=ue.datasets[o];Object.assign(e,{dataElementType:nn.getElement(a),datasetElementType:s&&nn.getElement(s)}),n.controller=new e(this,i),t.push(n.controller)}}return this._updateMetasets(),t}_resetElements(){u(this.data.datasets,((t,e)=>{this.getDatasetMeta(e).controller.reset()}),this)}reset(){this._resetElements(),this.notifyPlugins("reset")}update(t){const e=this.config;e.update();const i=this._options=e.createResolver(e.chartOptionScopes(),this.getContext()),s=this._animationsDisabled=!i.animation;if(this._updateScales(),this._checkEventBindings(),this._updateHiddenIndices(),this._plugins.invalidate(),!1===this.notifyPlugins("beforeUpdate",{mode:t,cancelable:!0}))return;const n=this.buildOrUpdateControllers();this.notifyPlugins("beforeElementsUpdate");let o=0;for(let t=0,e=this.data.datasets.length;t<e;t++){const{controller:e}=this.getDatasetMeta(t),i=!s&&-1===n.indexOf(e);e.buildOrUpdateElements(i),o=Math.max(+e.getMaxOverflow(),o)}o=this._minPadding=i.layout.autoPadding?o:0,this._updateLayout(o),s||u(n,(t=>{t.reset()})),this._updateDatasets(t),this.notifyPlugins("afterUpdate",{mode:t}),this._layers.sort(kn("z","_idx"));const{_active:a,_lastEvent:r}=this;r?this._eventHandler(r,!0):a.length&&this._updateHoverStyles(a,a,!0),this.render()}_updateScales(){u(this.scales,(t=>{ls.removeBox(this,t)})),this.ensureScalesHaveIDs(),this.buildOrUpdateScales()}_checkEventBindings(){const t=this.options,e=new Set(Object.keys(this._listeners)),i=new Set(t.events);P(e,i)&&!!this._responsiveListeners===t.responsive||(this.unbindEvents(),this.bindEvents())}_updateHiddenIndices(){const{_hiddenIndices:t}=this,e=this._getUniformDataChanges()||[];for(const{method:i,start:s,count:n}of e){An(t,s,"_removeElements"===i?-n:n)}}_getUniformDataChanges(){const t=this._dataChanges;if(!t||!t.length)return;this._dataChanges=[];const e=this.data.datasets.length,i=e=>new Set(t.filter((t=>t[0]===e)).map(((t,e)=>e+","+t.splice(1).join(",")))),s=i(0);for(let t=1;t<e;t++)if(!P(s,i(t)))return;return Array.from(s).map((t=>t.split(","))).map((t=>({method:t[1],start:+t[2],count:+t[3]})))}_updateLayout(t){if(!1===this.notifyPlugins("beforeLayout",{cancelable:!0}))return;ls.update(this,this.width,this.height,t);const e=this.chartArea,i=e.width<=0||e.height<=0;this._layers=[],u(this.boxes,(t=>{i&&"chartArea"===t.position||(t.configure&&t.configure(),this._layers.push(...t._layers()))}),this),this._layers.forEach(((t,e)=>{t._idx=e})),this.notifyPlugins("afterLayout")}_updateDatasets(t){if(!1!==this.notifyPlugins("beforeDatasetsUpdate",{mode:t,cancelable:!0})){for(let t=0,e=this.data.datasets.length;t<e;++t)this.getDatasetMeta(t).controller.configure();for(let e=0,i=this.data.datasets.length;e<i;++e)this._updateDataset(e,S(t)?t({datasetIndex:e}):t);this.notifyPlugins("afterDatasetsUpdate",{mode:t})}}_updateDataset(t,e){const i=this.getDatasetMeta(t),s={meta:i,index:t,mode:e,cancelable:!0};!1!==this.notifyPlugins("beforeDatasetUpdate",s)&&(i.controller._update(e),s.cancelable=!1,this.notifyPlugins("afterDatasetUpdate",s))}render(){!1!==this.notifyPlugins("beforeRender",{cancelable:!0})&&(bt.has(this)?this.attached&&!bt.running(this)&&bt.start(this):(this.draw(),Sn({chart:this})))}draw(){let t;if(this._resizeBeforeDraw){const{width:t,height:e}=this._resizeBeforeDraw;this._resizeBeforeDraw=null,this._resize(t,e)}if(this.clear(),this.width<=0||this.height<=0)return;if(!1===this.notifyPlugins("beforeDraw",{cancelable:!0}))return;const e=this._layers;for(t=0;t<e.length&&e[t].z<=0;++t)e[t].draw(this.chartArea);for(this._drawDatasets();t<e.length;++t)e[t].draw(this.chartArea);this.notifyPlugins("afterDraw")}_getSortedDatasetMetas(t){const e=this._sortedMetasets,i=[];let s,n;for(s=0,n=e.length;s<n;++s){const n=e[s];t&&!n.visible||i.push(n)}return i}getSortedVisibleDatasetMetas(){return this._getSortedDatasetMetas(!0)}_drawDatasets(){if(!1===this.notifyPlugins("beforeDatasetsDraw",{cancelable:!0}))return;const t=this.getSortedVisibleDatasetMetas();for(let e=t.length-1;e>=0;--e)this._drawDataset(t[e]);this.notifyPlugins("afterDatasetsDraw")}_drawDataset(t){const e=this.ctx,i={meta:t,index:t.index,cancelable:!0},s=Ni(this,t);!1!==this.notifyPlugins("beforeDatasetDraw",i)&&(s&&Ie(e,s),t.controller.draw(),s&&ze(e),i.cancelable=!1,this.notifyPlugins("afterDatasetDraw",i))}isPointInArea(t){return Re(t,this.chartArea,this._minPadding)}getElementsAtEventForMode(t,e,i,s){const n=Ki.modes[e];return"function"==typeof n?n(this,t,i,s):[]}getDatasetMeta(t){const e=this.data.datasets[t],i=this._metasets;let s=i.filter((t=>t&&t._dataset===e)).pop();return s||(s={type:null,data:[],dataset:null,controller:null,hidden:null,xAxisID:null,yAxisID:null,order:e&&e.order||0,index:t,_dataset:e,_parsed:[],_sorted:!1},i.push(s)),s}getContext(){return this.$context||(this.$context=Ci(null,{chart:this,type:"chart"}))}getVisibleDatasetCount(){return this.getSortedVisibleDatasetMetas().length}isDatasetVisible(t){const e=this.data.datasets[t];if(!e)return!1;const i=this.getDatasetMeta(t);return"boolean"==typeof i.hidden?!i.hidden:!e.hidden}setDatasetVisibility(t,e){this.getDatasetMeta(t).hidden=!e}toggleDataVisibility(t){this._hiddenIndices[t]=!this._hiddenIndices[t]}getDataVisibility(t){return!this._hiddenIndices[t]}_updateVisibility(t,e,i){const s=i?"show":"hide",n=this.getDatasetMeta(t),o=n.controller._resolveAnimations(void 0,s);k(e)?(n.data[e].hidden=!i,this.update()):(this.setDatasetVisibility(t,i),o.update(n,{visible:i}),this.update((e=>e.datasetIndex===t?s:void 0)))}hide(t,e){this._updateVisibility(t,e,!1)}show(t,e){this._updateVisibility(t,e,!0)}_destroyDatasetMeta(t){const e=this._metasets[t];e&&e.controller&&e.controller._destroy(),delete this._metasets[t]}_stop(){let t,e;for(this.stop(),bt.remove(this),t=0,e=this.data.datasets.length;t<e;++t)this._destroyDatasetMeta(t)}destroy(){this.notifyPlugins("beforeDestroy");const{canvas:t,ctx:e}=this;this._stop(),this.config.clearCache(),t&&(this.unbindEvents(),Te(t,e),this.platform.releaseContext(e),this.canvas=null,this.ctx=null),delete Cn[this.id],this.notifyPlugins("afterDestroy")}toBase64Image(...t){return this.canvas.toDataURL(...t)}bindEvents(){this.bindUserEvents(),this.options.responsive?this.bindResponsiveEvents():this.attached=!0}bindUserEvents(){const t=this._listeners,e=this.platform,i=(i,s)=>{e.addEventListener(this,i,s),t[i]=s},s=(t,e,i)=>{t.offsetX=e,t.offsetY=i,this._eventHandler(t)};u(this.options.events,(t=>i(t,s)))}bindResponsiveEvents(){this._responsiveListeners||(this._responsiveListeners={});const t=this._responsiveListeners,e=this.platform,i=(i,s)=>{e.addEventListener(this,i,s),t[i]=s},s=(i,s)=>{t[i]&&(e.removeEventListener(this,i,s),delete t[i])},n=(t,e)=>{this.canvas&&this.resize(t,e)};let o;const a=()=>{s("attach",a),this.attached=!0,this.resize(),i("resize",n),i("detach",o)};o=()=>{this.attached=!1,s("resize",n),this._stop(),this._resize(0,0),i("attach",a)},e.isAttached(this.canvas)?a():o()}unbindEvents(){u(this._listeners,((t,e)=>{this.platform.removeEventListener(this,e,t)})),this._listeners={},u(this._responsiveListeners,((t,e)=>{this.platform.removeEventListener(this,e,t)})),this._responsiveListeners=void 0}updateHoverStyle(t,e,i){const s=i?"set":"remove";let n,o,a,r;for("dataset"===e&&(n=this.getDatasetMeta(t[0].datasetIndex),n.controller["_"+s+"DatasetHoverStyle"]()),a=0,r=t.length;a<r;++a){o=t[a];const e=o&&this.getDatasetMeta(o.datasetIndex).controller;e&&e[s+"HoverStyle"](o.element,o.datasetIndex,o.index)}}getActiveElements(){return this._active||[]}setActiveElements(t){const e=this._active||[],i=t.map((({datasetIndex:t,index:e})=>{const i=this.getDatasetMeta(t);if(!i)throw new Error("No dataset found at index "+t);return{datasetIndex:t,element:i.data[e],index:e}}));!f(i,e)&&(this._active=i,this._lastEvent=null,this._updateHoverStyles(i,e))}notifyPlugins(t,e,i){return this._plugins.notify(this,t,e,i)}isPluginEnabled(t){return 1===this._plugins._cache.filter((e=>e.plugin.id===t)).length}_updateHoverStyles(t,e,i){const s=this.options.hover,n=(t,e)=>t.filter((t=>!e.some((e=>t.datasetIndex===e.datasetIndex&&t.index===e.index)))),o=n(e,t),a=i?t:n(t,e);o.length&&this.updateHoverStyle(o,s.mode,!1),a.length&&s.mode&&this.updateHoverStyle(a,s.mode,!0)}_eventHandler(t,e){const i={event:t,replay:e,cancelable:!0,inChartArea:this.isPointInArea(t)},s=e=>(e.options.events||this.options.events).includes(t.native.type);if(!1===this.notifyPlugins("beforeEvent",i,s))return;const n=this._handleEvent(t,e,i.inChartArea);return i.cancelable=!1,this.notifyPlugins("afterEvent",i,s),(n||i.changed)&&this.render(),this}_handleEvent(t,e,i){const{_active:s=[],options:n}=this,o=e,a=this._getActiveElements(t,s,i,o),r=D(t),l=function(t,e,i,s){return i&&"mouseout"!==t.type?s?e:t:null}(t,this._lastEvent,i,r);i&&(this._lastEvent=null,d(n.onHover,[t,a,this],this),r&&d(n.onClick,[t,a,this],this));const h=!f(a,s);return(h||e)&&(this._active=a,this._updateHoverStyles(a,s,e)),this._lastEvent=l,h}_getActiveElements(t,e,i,s){if("mouseout"===t.type)return[];if(!i)return e;const n=this.options.hover;return this.getElementsAtEventForMode(t,n.mode,n,s)}}function Ln(){return u(Tn.instances,(t=>t._plugins.invalidate()))}function En(){throw new Error("This method is not implemented: Check that a complete date adapter is provided.")}class Rn{static override(t){Object.assign(Rn.prototype,t)}options;constructor(t){this.options=t||{}}init(){}formats(){return En()}parse(){return En()}format(){return En()}add(){return En()}diff(){return En()}startOf(){return En()}endOf(){return En()}}var In={_date:Rn};function zn(t){const e=t.iScale,i=function(t,e){if(!t._cache.$bar){const i=t.getMatchingVisibleMetas(e);let s=[];for(let e=0,n=i.length;e<n;e++)s=s.concat(i[e].controller.getAllParsedValues(t));t._cache.$bar=lt(s.sort(((t,e)=>t-e)))}return t._cache.$bar}(e,t.type);let s,n,o,a,r=e._length;const l=()=>{32767!==o&&-32768!==o&&(k(a)&&(r=Math.min(r,Math.abs(o-a)||r)),a=o)};for(s=0,n=i.length;s<n;++s)o=e.getPixelForValue(i[s]),l();for(a=void 0,s=0,n=e.ticks.length;s<n;++s)o=e.getPixelForTick(s),l();return r}function Fn(t,e,i,s){return n(t)?function(t,e,i,s){const n=i.parse(t[0],s),o=i.parse(t[1],s),a=Math.min(n,o),r=Math.max(n,o);let l=a,h=r;Math.abs(a)>Math.abs(r)&&(l=r,h=a),e[i.axis]=h,e._custom={barStart:l,barEnd:h,start:n,end:o,min:a,max:r}}(t,e,i,s):e[i.axis]=i.parse(t,s),e}function Vn(t,e,i,s){const n=t.iScale,o=t.vScale,a=n.getLabels(),r=n===o,l=[];let h,c,d,u;for(h=i,c=i+s;h<c;++h)u=e[h],d={},d[n.axis]=r||n.parse(a[h],h),l.push(Fn(u,d,o,h));return l}function Bn(t){return t&&void 0!==t.barStart&&void 0!==t.barEnd}function Wn(t,e,i,s){let n=e.borderSkipped;const o={};if(!n)return void(t.borderSkipped=o);if(!0===n)return void(t.borderSkipped={top:!0,right:!0,bottom:!0,left:!0});const{start:a,end:r,reverse:l,top:h,bottom:c}=function(t){let e,i,s,n,o;return t.horizontal?(e=t.base>t.x,i="left",s="right"):(e=t.base<t.y,i="bottom",s="top"),e?(n="end",o="start"):(n="start",o="end"),{start:i,end:s,reverse:e,top:n,bottom:o}}(t);"middle"===n&&i&&(t.enableBorderRadius=!0,(i._top||0)===s?n=h:(i._bottom||0)===s?n=c:(o[Nn(c,a,r,l)]=!0,n=h)),o[Nn(n,a,r,l)]=!0,t.borderSkipped=o}function Nn(t,e,i,s){var n,o,a;return s?(a=i,t=Hn(t=(n=t)===(o=e)?a:n===a?o:n,i,e)):t=Hn(t,e,i),t}function Hn(t,e,i){return"start"===t?e:"end"===t?i:t}function jn(t,{inflateAmount:e},i){t.inflateAmount="auto"===e?1===i?.33:0:e}class $n extends js{static id="doughnut";static defaults={datasetElementType:!1,dataElementType:"arc",animation:{animateRotate:!0,animateScale:!1},animations:{numbers:{type:"number",properties:["circumference","endAngle","innerRadius","outerRadius","startAngle","x","y","offset","borderWidth","spacing"]}},cutout:"50%",rotation:0,circumference:360,radius:"100%",spacing:0,indexAxis:"r"};static descriptors={_scriptable:t=>"spacing"!==t,_indexable:t=>"spacing"!==t&&!t.startsWith("borderDash")&&!t.startsWith("hoverBorderDash")};static overrides={aspectRatio:1,plugins:{legend:{labels:{generateLabels(t){const e=t.data;if(e.labels.length&&e.datasets.length){const{labels:{pointStyle:i,color:s}}=t.legend.options;return e.labels.map(((e,n)=>{const o=t.getDatasetMeta(0).controller.getStyle(n);return{text:e,fillStyle:o.backgroundColor,strokeStyle:o.borderColor,fontColor:s,lineWidth:o.borderWidth,pointStyle:i,hidden:!t.getDataVisibility(n),index:n}}))}return[]}},onClick(t,e,i){i.chart.toggleDataVisibility(e.index),i.chart.update()}}}};constructor(t,e){super(t,e),this.enableOptionSharing=!0,this.innerRadius=void 0,this.outerRadius=void 0,this.offsetX=void 0,this.offsetY=void 0}linkScales(){}parse(t,e){const i=this.getDataset().data,s=this._cachedMeta;if(!1===this._parsing)s._parsed=i;else{let n,a,r=t=>+i[t];if(o(i[t])){const{key:t="value"}=this._parsing;r=e=>+M(i[e],t)}for(n=t,a=t+e;n<a;++n)s._parsed[n]=r(n)}}_getRotation(){return $(this.options.rotation-90)}_getCircumference(){return $(this.options.circumference)}_getRotationExtents(){let t=O,e=-O;for(let i=0;i<this.chart.data.datasets.length;++i)if(this.chart.isDatasetVisible(i)&&this.chart.getDatasetMeta(i).type===this._type){const s=this.chart.getDatasetMeta(i).controller,n=s._getRotation(),o=s._getCircumference();t=Math.min(t,n),e=Math.max(e,n+o)}return{rotation:t,circumference:e-t}}update(t){const e=this.chart,{chartArea:i}=e,s=this._cachedMeta,n=s.data,o=this.getMaxBorderWidth()+this.getMaxOffset(n)+this.options.spacing,a=Math.max((Math.min(i.width,i.height)-o)/2,0),r=Math.min(h(this.options.cutout,a),1),l=this._getRingWeight(this.index),{circumference:d,rotation:u}=this._getRotationExtents(),{ratioX:f,ratioY:g,offsetX:p,offsetY:m}=function(t,e,i){let s=1,n=1,o=0,a=0;if(e<O){const r=t,l=r+e,h=Math.cos(r),c=Math.sin(r),d=Math.cos(l),u=Math.sin(l),f=(t,e,s)=>J(t,r,l,!0)?1:Math.max(e,e*i,s,s*i),g=(t,e,s)=>J(t,r,l,!0)?-1:Math.min(e,e*i,s,s*i),p=f(0,h,d),m=f(E,c,u),x=g(C,h,d),b=g(C+E,c,u);s=(p-x)/2,n=(m-b)/2,o=-(p+x)/2,a=-(m+b)/2}return{ratioX:s,ratioY:n,offsetX:o,offsetY:a}}(u,d,r),x=(i.width-o)/f,b=(i.height-o)/g,_=Math.max(Math.min(x,b)/2,0),y=c(this.options.radius,_),v=(y-Math.max(y*r,0))/this._getVisibleDatasetWeightTotal();this.offsetX=p*y,this.offsetY=m*y,s.total=this.calculateTotal(),this.outerRadius=y-v*this._getRingWeightOffset(this.index),this.innerRadius=Math.max(this.outerRadius-v*l,0),this.updateElements(n,0,n.length,t)}_circumference(t,e){const i=this.options,s=this._cachedMeta,n=this._getCircumference();return e&&i.animation.animateRotate||!this.chart.getDataVisibility(t)||null===s._parsed[t]||s.data[t].hidden?0:this.calculateCircumference(s._parsed[t]*n/O)}updateElements(t,e,i,s){const n="reset"===s,o=this.chart,a=o.chartArea,r=o.options.animation,l=(a.left+a.right)/2,h=(a.top+a.bottom)/2,c=n&&r.animateScale,d=c?0:this.innerRadius,u=c?0:this.outerRadius,{sharedOptions:f,includeOptions:g}=this._getSharedOptions(e,s);let p,m=this._getRotation();for(p=0;p<e;++p)m+=this._circumference(p,n);for(p=e;p<e+i;++p){const e=this._circumference(p,n),i=t[p],o={x:l+this.offsetX,y:h+this.offsetY,startAngle:m,endAngle:m+e,circumference:e,outerRadius:u,innerRadius:d};g&&(o.options=f||this.resolveDataElementOptions(p,i.active?"active":s)),m+=e,this.updateElement(i,p,o,s)}}calculateTotal(){const t=this._cachedMeta,e=t.data;let i,s=0;for(i=0;i<e.length;i++){const n=t._parsed[i];null===n||isNaN(n)||!this.chart.getDataVisibility(i)||e[i].hidden||(s+=Math.abs(n))}return s}calculateCircumference(t){const e=this._cachedMeta.total;return e>0&&!isNaN(t)?O*(Math.abs(t)/e):0}getLabelAndValue(t){const e=this._cachedMeta,i=this.chart,s=i.data.labels||[],n=ne(e._parsed[t],i.options.locale);return{label:s[t]||"",value:n}}getMaxBorderWidth(t){let e=0;const i=this.chart;let s,n,o,a,r;if(!t)for(s=0,n=i.data.datasets.length;s<n;++s)if(i.isDatasetVisible(s)){o=i.getDatasetMeta(s),t=o.data,a=o.controller;break}if(!t)return 0;for(s=0,n=t.length;s<n;++s)r=a.resolveDataElementOptions(s),"inner"!==r.borderAlign&&(e=Math.max(e,r.borderWidth||0,r.hoverBorderWidth||0));return e}getMaxOffset(t){let e=0;for(let i=0,s=t.length;i<s;++i){const t=this.resolveDataElementOptions(i);e=Math.max(e,t.offset||0,t.hoverOffset||0)}return e}_getRingWeightOffset(t){let e=0;for(let i=0;i<t;++i)this.chart.isDatasetVisible(i)&&(e+=this._getRingWeight(i));return e}_getRingWeight(t){return Math.max(l(this.chart.data.datasets[t].weight,1),0)}_getVisibleDatasetWeightTotal(){return this._getRingWeightOffset(this.chart.data.datasets.length)||1}}class Yn extends js{static id="polarArea";static defaults={dataElementType:"arc",animation:{animateRotate:!0,animateScale:!0},animations:{numbers:{type:"number",properties:["x","y","startAngle","endAngle","innerRadius","outerRadius"]}},indexAxis:"r",startAngle:0};static overrides={aspectRatio:1,plugins:{legend:{labels:{generateLabels(t){const e=t.data;if(e.labels.length&&e.datasets.length){const{labels:{pointStyle:i,color:s}}=t.legend.options;return e.labels.map(((e,n)=>{const o=t.getDatasetMeta(0).controller.getStyle(n);return{text:e,fillStyle:o.backgroundColor,strokeStyle:o.borderColor,fontColor:s,lineWidth:o.borderWidth,pointStyle:i,hidden:!t.getDataVisibility(n),index:n}}))}return[]}},onClick(t,e,i){i.chart.toggleDataVisibility(e.index),i.chart.update()}}},scales:{r:{type:"radialLinear",angleLines:{display:!1},beginAtZero:!0,grid:{circular:!0},pointLabels:{display:!1},startAngle:0}}};constructor(t,e){super(t,e),this.innerRadius=void 0,this.outerRadius=void 0}getLabelAndValue(t){const e=this._cachedMeta,i=this.chart,s=i.data.labels||[],n=ne(e._parsed[t].r,i.options.locale);return{label:s[t]||"",value:n}}parseObjectData(t,e,i,s){return ii.bind(this)(t,e,i,s)}update(t){const e=this._cachedMeta.data;this._updateRadius(),this.updateElements(e,0,e.length,t)}getMinMax(){const t=this._cachedMeta,e={min:Number.POSITIVE_INFINITY,max:Number.NEGATIVE_INFINITY};return t.data.forEach(((t,i)=>{const s=this.getParsed(i).r;!isNaN(s)&&this.chart.getDataVisibility(i)&&(s<e.min&&(e.min=s),s>e.max&&(e.max=s))})),e}_updateRadius(){const t=this.chart,e=t.chartArea,i=t.options,s=Math.min(e.right-e.left,e.bottom-e.top),n=Math.max(s/2,0),o=(n-Math.max(i.cutoutPercentage?n/100*i.cutoutPercentage:1,0))/t.getVisibleDatasetCount();this.outerRadius=n-o*this.index,this.innerRadius=this.outerRadius-o}updateElements(t,e,i,s){const n="reset"===s,o=this.chart,a=o.options.animation,r=this._cachedMeta.rScale,l=r.xCenter,h=r.yCenter,c=r.getIndexAngle(0)-.5*C;let d,u=c;const f=360/this.countVisibleElements();for(d=0;d<e;++d)u+=this._computeAngle(d,s,f);for(d=e;d<e+i;d++){const e=t[d];let i=u,g=u+this._computeAngle(d,s,f),p=o.getDataVisibility(d)?r.getDistanceFromCenterForValue(this.getParsed(d).r):0;u=g,n&&(a.animateScale&&(p=0),a.animateRotate&&(i=g=c));const m={x:l,y:h,innerRadius:0,outerRadius:p,startAngle:i,endAngle:g,options:this.resolveDataElementOptions(d,e.active?"active":s)};this.updateElement(e,d,m,s)}}countVisibleElements(){const t=this._cachedMeta;let e=0;return t.data.forEach(((t,i)=>{!isNaN(this.getParsed(i).r)&&this.chart.getDataVisibility(i)&&e++})),e}_computeAngle(t,e,i){return this.chart.getDataVisibility(t)?$(this.resolveDataElementOptions(t,e).angle||i):0}}var Un=Object.freeze({__proto__:null,BarController:class extends js{static id="bar";static defaults={datasetElementType:!1,dataElementType:"bar",categoryPercentage:.8,barPercentage:.9,grouped:!0,animations:{numbers:{type:"number",properties:["x","y","base","width","height"]}}};static overrides={scales:{_index_:{type:"category",offset:!0,grid:{offset:!0}},_value_:{type:"linear",beginAtZero:!0}}};parsePrimitiveData(t,e,i,s){return Vn(t,e,i,s)}parseArrayData(t,e,i,s){return Vn(t,e,i,s)}parseObjectData(t,e,i,s){const{iScale:n,vScale:o}=t,{xAxisKey:a="x",yAxisKey:r="y"}=this._parsing,l="x"===n.axis?a:r,h="x"===o.axis?a:r,c=[];let d,u,f,g;for(d=i,u=i+s;d<u;++d)g=e[d],f={},f[n.axis]=n.parse(M(g,l),d),c.push(Fn(M(g,h),f,o,d));return c}updateRangeFromParsed(t,e,i,s){super.updateRangeFromParsed(t,e,i,s);const n=i._custom;n&&e===this._cachedMeta.vScale&&(t.min=Math.min(t.min,n.min),t.max=Math.max(t.max,n.max))}getMaxOverflow(){return 0}getLabelAndValue(t){const e=this._cachedMeta,{iScale:i,vScale:s}=e,n=this.getParsed(t),o=n._custom,a=Bn(o)?"["+o.start+", "+o.end+"]":""+s.getLabelForValue(n[s.axis]);return{label:""+i.getLabelForValue(n[i.axis]),value:a}}initialize(){this.enableOptionSharing=!0,super.initialize();this._cachedMeta.stack=this.getDataset().stack}update(t){const e=this._cachedMeta;this.updateElements(e.data,0,e.data.length,t)}updateElements(t,e,i,n){const o="reset"===n,{index:a,_cachedMeta:{vScale:r}}=this,l=r.getBasePixel(),h=r.isHorizontal(),c=this._getRuler(),{sharedOptions:d,includeOptions:u}=this._getSharedOptions(e,n);for(let f=e;f<e+i;f++){const e=this.getParsed(f),i=o||s(e[r.axis])?{base:l,head:l}:this._calculateBarValuePixels(f),g=this._calculateBarIndexPixels(f,c),p=(e._stacks||{})[r.axis],m={horizontal:h,base:i.base,enableBorderRadius:!p||Bn(e._custom)||a===p._top||a===p._bottom,x:h?i.head:g.center,y:h?g.center:i.head,height:h?g.size:Math.abs(i.size),width:h?Math.abs(i.size):g.size};u&&(m.options=d||this.resolveDataElementOptions(f,t[f].active?"active":n));const x=m.options||t[f].options;Wn(m,x,p,a),jn(m,x,c.ratio),this.updateElement(t[f],f,m,n)}}_getStacks(t,e){const{iScale:i}=this._cachedMeta,n=i.getMatchingVisibleMetas(this._type).filter((t=>t.controller.options.grouped)),o=i.options.stacked,a=[],r=this._cachedMeta.controller.getParsed(e),l=r&&r[i.axis],h=t=>{const e=t._parsed.find((t=>t[i.axis]===l)),n=e&&e[t.vScale.axis];if(s(n)||isNaN(n))return!0};for(const i of n)if((void 0===e||!h(i))&&((!1===o||-1===a.indexOf(i.stack)||void 0===o&&void 0===i.stack)&&a.push(i.stack),i.index===t))break;return a.length||a.push(void 0),a}_getStackCount(t){return this._getStacks(void 0,t).length}_getAxisCount(){return this._getAxis().length}getFirstScaleIdForIndexAxis(){const t=this.chart.scales,e=this.chart.options.indexAxis;return Object.keys(t).filter((i=>t[i].axis===e)).shift()}_getAxis(){const t={},e=this.getFirstScaleIdForIndexAxis();for(const i of this.chart.data.datasets)t[l("x"===this.chart.options.indexAxis?i.xAxisID:i.yAxisID,e)]=!0;return Object.keys(t)}_getStackIndex(t,e,i){const s=this._getStacks(t,i),n=void 0!==e?s.indexOf(e):-1;return-1===n?s.length-1:n}_getRuler(){const t=this.options,e=this._cachedMeta,i=e.iScale,s=[];let n,o;for(n=0,o=e.data.length;n<o;++n)s.push(i.getPixelForValue(this.getParsed(n)[i.axis],n));const a=t.barThickness;return{min:a||zn(e),pixels:s,start:i._startPixel,end:i._endPixel,stackCount:this._getStackCount(),scale:i,grouped:t.grouped,ratio:a?1:t.categoryPercentage*t.barPercentage}}_calculateBarValuePixels(t){const{_cachedMeta:{vScale:e,_stacked:i,index:n},options:{base:o,minBarLength:a}}=this,r=o||0,l=this.getParsed(t),h=l._custom,c=Bn(h);let d,u,f=l[e.axis],g=0,p=i?this.applyStack(e,l,i):f;p!==f&&(g=p-f,p=f),c&&(f=h.barStart,p=h.barEnd-h.barStart,0!==f&&F(f)!==F(h.barEnd)&&(g=0),g+=f);const m=s(o)||c?g:o;let x=e.getPixelForValue(m);if(d=this.chart.getDataVisibility(t)?e.getPixelForValue(g+p):x,u=d-x,Math.abs(u)<a){u=function(t,e,i){return 0!==t?F(t):(e.isHorizontal()?1:-1)*(e.min>=i?1:-1)}(u,e,r)*a,f===r&&(x-=u/2);const t=e.getPixelForDecimal(0),s=e.getPixelForDecimal(1),o=Math.min(t,s),h=Math.max(t,s);x=Math.max(Math.min(x,h),o),d=x+u,i&&!c&&(l._stacks[e.axis]._visualValues[n]=e.getValueForPixel(d)-e.getValueForPixel(x))}if(x===e.getPixelForValue(r)){const t=F(u)*e.getLineWidthForValue(r)/2;x+=t,u-=t}return{size:u,base:x,head:d,center:d+u/2}}_calculateBarIndexPixels(t,e){const i=e.scale,n=this.options,o=n.skipNull,a=l(n.maxBarThickness,1/0);let r,h;const c=this._getAxisCount();if(e.grouped){const i=o?this._getStackCount(t):e.stackCount,d="flex"===n.barThickness?function(t,e,i,s){const n=e.pixels,o=n[t];let a=t>0?n[t-1]:null,r=t<n.length-1?n[t+1]:null;const l=i.categoryPercentage;null===a&&(a=o-(null===r?e.end-e.start:r-o)),null===r&&(r=o+o-a);const h=o-(o-Math.min(a,r))/2*l;return{chunk:Math.abs(r-a)/2*l/s,ratio:i.barPercentage,start:h}}(t,e,n,i*c):function(t,e,i,n){const o=i.barThickness;let a,r;return s(o)?(a=e.min*i.categoryPercentage,r=i.barPercentage):(a=o*n,r=1),{chunk:a/n,ratio:r,start:e.pixels[t]-a/2}}(t,e,n,i*c),u="x"===this.chart.options.indexAxis?this.getDataset().xAxisID:this.getDataset().yAxisID,f=this._getAxis().indexOf(l(u,this.getFirstScaleIdForIndexAxis())),g=this._getStackIndex(this.index,this._cachedMeta.stack,o?t:void 0)+f;r=d.start+d.chunk*g+d.chunk/2,h=Math.min(a,d.chunk*d.ratio)}else r=i.getPixelForValue(this.getParsed(t)[i.axis],t),h=Math.min(a,e.min*e.ratio);return{base:r-h/2,head:r+h/2,center:r,size:h}}draw(){const t=this._cachedMeta,e=t.vScale,i=t.data,s=i.length;let n=0;for(;n<s;++n)null===this.getParsed(n)[e.axis]||i[n].hidden||i[n].draw(this._ctx)}},BubbleController:class extends js{static id="bubble";static defaults={datasetElementType:!1,dataElementType:"point",animations:{numbers:{type:"number",properties:["x","y","borderWidth","radius"]}}};static overrides={scales:{x:{type:"linear"},y:{type:"linear"}}};initialize(){this.enableOptionSharing=!0,super.initialize()}parsePrimitiveData(t,e,i,s){const n=super.parsePrimitiveData(t,e,i,s);for(let t=0;t<n.length;t++)n[t]._custom=this.resolveDataElementOptions(t+i).radius;return n}parseArrayData(t,e,i,s){const n=super.parseArrayData(t,e,i,s);for(let t=0;t<n.length;t++){const s=e[i+t];n[t]._custom=l(s[2],this.resolveDataElementOptions(t+i).radius)}return n}parseObjectData(t,e,i,s){const n=super.parseObjectData(t,e,i,s);for(let t=0;t<n.length;t++){const s=e[i+t];n[t]._custom=l(s&&s.r&&+s.r,this.resolveDataElementOptions(t+i).radius)}return n}getMaxOverflow(){const t=this._cachedMeta.data;let e=0;for(let i=t.length-1;i>=0;--i)e=Math.max(e,t[i].size(this.resolveDataElementOptions(i))/2);return e>0&&e}getLabelAndValue(t){const e=this._cachedMeta,i=this.chart.data.labels||[],{xScale:s,yScale:n}=e,o=this.getParsed(t),a=s.getLabelForValue(o.x),r=n.getLabelForValue(o.y),l=o._custom;return{label:i[t]||"",value:"("+a+", "+r+(l?", "+l:"")+")"}}update(t){const e=this._cachedMeta.data;this.updateElements(e,0,e.length,t)}updateElements(t,e,i,s){const n="reset"===s,{iScale:o,vScale:a}=this._cachedMeta,{sharedOptions:r,includeOptions:l}=this._getSharedOptions(e,s),h=o.axis,c=a.axis;for(let d=e;d<e+i;d++){const e=t[d],i=!n&&this.getParsed(d),u={},f=u[h]=n?o.getPixelForDecimal(.5):o.getPixelForValue(i[h]),g=u[c]=n?a.getBasePixel():a.getPixelForValue(i[c]);u.skip=isNaN(f)||isNaN(g),l&&(u.options=r||this.resolveDataElementOptions(d,e.active?"active":s),n&&(u.options.radius=0)),this.updateElement(e,d,u,s)}}resolveDataElementOptions(t,e){const i=this.getParsed(t);let s=super.resolveDataElementOptions(t,e);s.$shared&&(s=Object.assign({},s,{$shared:!1}));const n=s.radius;return"active"!==e&&(s.radius=0),s.radius+=l(i&&i._custom,n),s}},DoughnutController:$n,LineController:class extends js{static id="line";static defaults={datasetElementType:"line",dataElementType:"point",showLine:!0,spanGaps:!1};static overrides={scales:{_index_:{type:"category"},_value_:{type:"linear"}}};initialize(){this.enableOptionSharing=!0,this.supportsDecimation=!0,super.initialize()}update(t){const e=this._cachedMeta,{dataset:i,data:s=[],_dataset:n}=e,o=this.chart._animationsDisabled;let{start:a,count:r}=pt(e,s,o);this._drawStart=a,this._drawCount=r,mt(e)&&(a=0,r=s.length),i._chart=this.chart,i._datasetIndex=this.index,i._decimated=!!n._decimated,i.points=s;const l=this.resolveDatasetElementOptions(t);this.options.showLine||(l.borderWidth=0),l.segment=this.options.segment,this.updateElement(i,void 0,{animated:!o,options:l},t),this.updateElements(s,a,r,t)}updateElements(t,e,i,n){const o="reset"===n,{iScale:a,vScale:r,_stacked:l,_dataset:h}=this._cachedMeta,{sharedOptions:c,includeOptions:d}=this._getSharedOptions(e,n),u=a.axis,f=r.axis,{spanGaps:g,segment:p}=this.options,m=N(g)?g:Number.POSITIVE_INFINITY,x=this.chart._animationsDisabled||o||"none"===n,b=e+i,_=t.length;let y=e>0&&this.getParsed(e-1);for(let i=0;i<_;++i){const g=t[i],_=x?g:{};if(i<e||i>=b){_.skip=!0;continue}const v=this.getParsed(i),M=s(v[f]),w=_[u]=a.getPixelForValue(v[u],i),k=_[f]=o||M?r.getBasePixel():r.getPixelForValue(l?this.applyStack(r,v,l):v[f],i);_.skip=isNaN(w)||isNaN(k)||M,_.stop=i>0&&Math.abs(v[u]-y[u])>m,p&&(_.parsed=v,_.raw=h.data[i]),d&&(_.options=c||this.resolveDataElementOptions(i,g.active?"active":n)),x||this.updateElement(g,i,_,n),y=v}}getMaxOverflow(){const t=this._cachedMeta,e=t.dataset,i=e.options&&e.options.borderWidth||0,s=t.data||[];if(!s.length)return i;const n=s[0].size(this.resolveDataElementOptions(0)),o=s[s.length-1].size(this.resolveDataElementOptions(s.length-1));return Math.max(i,n,o)/2}draw(){const t=this._cachedMeta;t.dataset.updateControlPoints(this.chart.chartArea,t.iScale.axis),super.draw()}},PieController:class extends $n{static id="pie";static defaults={cutout:0,rotation:0,circumference:360,radius:"100%"}},PolarAreaController:Yn,RadarController:class extends js{static id="radar";static defaults={datasetElementType:"line",dataElementType:"point",indexAxis:"r",showLine:!0,elements:{line:{fill:"start"}}};static overrides={aspectRatio:1,scales:{r:{type:"radialLinear"}}};getLabelAndValue(t){const e=this._cachedMeta.vScale,i=this.getParsed(t);return{label:e.getLabels()[t],value:""+e.getLabelForValue(i[e.axis])}}parseObjectData(t,e,i,s){return ii.bind(this)(t,e,i,s)}update(t){const e=this._cachedMeta,i=e.dataset,s=e.data||[],n=e.iScale.getLabels();if(i.points=s,"resize"!==t){const e=this.resolveDatasetElementOptions(t);this.options.showLine||(e.borderWidth=0);const o={_loop:!0,_fullLoop:n.length===s.length,options:e};this.updateElement(i,void 0,o,t)}this.updateElements(s,0,s.length,t)}updateElements(t,e,i,s){const n=this._cachedMeta.rScale,o="reset"===s;for(let a=e;a<e+i;a++){const e=t[a],i=this.resolveDataElementOptions(a,e.active?"active":s),r=n.getPointPositionForValue(a,this.getParsed(a).r),l=o?n.xCenter:r.x,h=o?n.yCenter:r.y,c={x:l,y:h,angle:r.angle,skip:isNaN(l)||isNaN(h),options:i};this.updateElement(e,a,c,s)}}},ScatterController:class extends js{static id="scatter";static defaults={datasetElementType:!1,dataElementType:"point",showLine:!1,fill:!1};static overrides={interaction:{mode:"point"},scales:{x:{type:"linear"},y:{type:"linear"}}};getLabelAndValue(t){const e=this._cachedMeta,i=this.chart.data.labels||[],{xScale:s,yScale:n}=e,o=this.getParsed(t),a=s.getLabelForValue(o.x),r=n.getLabelForValue(o.y);return{label:i[t]||"",value:"("+a+", "+r+")"}}update(t){const e=this._cachedMeta,{data:i=[]}=e,s=this.chart._animationsDisabled;let{start:n,count:o}=pt(e,i,s);if(this._drawStart=n,this._drawCount=o,mt(e)&&(n=0,o=i.length),this.options.showLine){this.datasetElementType||this.addElements();const{dataset:n,_dataset:o}=e;n._chart=this.chart,n._datasetIndex=this.index,n._decimated=!!o._decimated,n.points=i;const a=this.resolveDatasetElementOptions(t);a.segment=this.options.segment,this.updateElement(n,void 0,{animated:!s,options:a},t)}else this.datasetElementType&&(delete e.dataset,this.datasetElementType=!1);this.updateElements(i,n,o,t)}addElements(){const{showLine:t}=this.options;!this.datasetElementType&&t&&(this.datasetElementType=this.chart.registry.getElement("line")),super.addElements()}updateElements(t,e,i,n){const o="reset"===n,{iScale:a,vScale:r,_stacked:l,_dataset:h}=this._cachedMeta,c=this.resolveDataElementOptions(e,n),d=this.getSharedOptions(c),u=this.includeOptions(n,d),f=a.axis,g=r.axis,{spanGaps:p,segment:m}=this.options,x=N(p)?p:Number.POSITIVE_INFINITY,b=this.chart._animationsDisabled||o||"none"===n;let _=e>0&&this.getParsed(e-1);for(let c=e;c<e+i;++c){const e=t[c],i=this.getParsed(c),p=b?e:{},y=s(i[g]),v=p[f]=a.getPixelForValue(i[f],c),M=p[g]=o||y?r.getBasePixel():r.getPixelForValue(l?this.applyStack(r,i,l):i[g],c);p.skip=isNaN(v)||isNaN(M)||y,p.stop=c>0&&Math.abs(i[f]-_[f])>x,m&&(p.parsed=i,p.raw=h.data[c]),u&&(p.options=d||this.resolveDataElementOptions(c,e.active?"active":n)),b||this.updateElement(e,c,p,n),_=i}this.updateSharedOptions(d,n,c)}getMaxOverflow(){const t=this._cachedMeta,e=t.data||[];if(!this.options.showLine){let t=0;for(let i=e.length-1;i>=0;--i)t=Math.max(t,e[i].size(this.resolveDataElementOptions(i))/2);return t>0&&t}const i=t.dataset,s=i.options&&i.options.borderWidth||0;if(!e.length)return s;const n=e[0].size(this.resolveDataElementOptions(0)),o=e[e.length-1].size(this.resolveDataElementOptions(e.length-1));return Math.max(s,n,o)/2}}});function Xn(t,e,i,s){const n=vi(t.options.borderRadius,["outerStart","outerEnd","innerStart","innerEnd"]);const o=(i-e)/2,a=Math.min(o,s*e/2),r=t=>{const e=(i-Math.min(o,t))*s/2;return Z(t,0,Math.min(o,e))};return{outerStart:r(n.outerStart),outerEnd:r(n.outerEnd),innerStart:Z(n.innerStart,0,a),innerEnd:Z(n.innerEnd,0,a)}}function qn(t,e,i,s){return{x:i+t*Math.cos(e),y:s+t*Math.sin(e)}}function Kn(t,e,i,s,n,o){const{x:a,y:r,startAngle:l,pixelMargin:h,innerRadius:c}=e,d=Math.max(e.outerRadius+s+i-h,0),u=c>0?c+s+i+h:0;let f=0;const g=n-l;if(s){const t=((c>0?c-s:0)+(d>0?d-s:0))/2;f=(g-(0!==t?g*t/(t+s):g))/2}const p=(g-Math.max(.001,g*d-i/C)/d)/2,m=l+p+f,x=n-p-f,{outerStart:b,outerEnd:_,innerStart:y,innerEnd:v}=Xn(e,u,d,x-m),M=d-b,w=d-_,k=m+b/M,S=x-_/w,P=u+y,D=u+v,O=m+y/P,A=x-v/D;if(t.beginPath(),o){const e=(k+S)/2;if(t.arc(a,r,d,k,e),t.arc(a,r,d,e,S),_>0){const e=qn(w,S,a,r);t.arc(e.x,e.y,_,S,x+E)}const i=qn(D,x,a,r);if(t.lineTo(i.x,i.y),v>0){const e=qn(D,A,a,r);t.arc(e.x,e.y,v,x+E,A+Math.PI)}const s=(x-v/u+(m+y/u))/2;if(t.arc(a,r,u,x-v/u,s,!0),t.arc(a,r,u,s,m+y/u,!0),y>0){const e=qn(P,O,a,r);t.arc(e.x,e.y,y,O+Math.PI,m-E)}const n=qn(M,m,a,r);if(t.lineTo(n.x,n.y),b>0){const e=qn(M,k,a,r);t.arc(e.x,e.y,b,m-E,k)}}else{t.moveTo(a,r);const e=Math.cos(k)*d+a,i=Math.sin(k)*d+r;t.lineTo(e,i);const s=Math.cos(S)*d+a,n=Math.sin(S)*d+r;t.lineTo(s,n)}t.closePath()}function Gn(t,e,i,s,n){const{fullCircles:o,startAngle:a,circumference:r,options:l}=e,{borderWidth:h,borderJoinStyle:c,borderDash:d,borderDashOffset:u,borderRadius:f}=l,g="inner"===l.borderAlign;if(!h)return;t.setLineDash(d||[]),t.lineDashOffset=u,g?(t.lineWidth=2*h,t.lineJoin=c||"round"):(t.lineWidth=h,t.lineJoin=c||"bevel");let p=e.endAngle;if(o){Kn(t,e,i,s,p,n);for(let e=0;e<o;++e)t.stroke();isNaN(r)||(p=a+(r%O||O))}g&&function(t,e,i){const{startAngle:s,pixelMargin:n,x:o,y:a,outerRadius:r,innerRadius:l}=e;let h=n/r;t.beginPath(),t.arc(o,a,r,s-h,i+h),l>n?(h=n/l,t.arc(o,a,l,i+h,s-h,!0)):t.arc(o,a,n,i+E,s-E),t.closePath(),t.clip()}(t,e,p),l.selfJoin&&p-a>=C&&0===f&&"miter"!==c&&function(t,e,i){const{startAngle:s,x:n,y:o,outerRadius:a,innerRadius:r,options:l}=e,{borderWidth:h,borderJoinStyle:c}=l,d=Math.min(h/a,G(s-i));if(t.beginPath(),t.arc(n,o,a-h/2,s+d/2,i-d/2),r>0){const e=Math.min(h/r,G(s-i));t.arc(n,o,r+h/2,i-e/2,s+e/2,!0)}else{const e=Math.min(h/2,a*G(s-i));if("round"===c)t.arc(n,o,e,i-C/2,s+C/2,!0);else if("bevel"===c){const a=2*e*e,r=-a*Math.cos(i+C/2)+n,l=-a*Math.sin(i+C/2)+o,h=a*Math.cos(s+C/2)+n,c=a*Math.sin(s+C/2)+o;t.lineTo(r,l),t.lineTo(h,c)}}t.closePath(),t.moveTo(0,0),t.rect(0,0,t.canvas.width,t.canvas.height),t.clip("evenodd")}(t,e,p),o||(Kn(t,e,i,s,p,n),t.stroke())}function Jn(t,e,i=e){t.lineCap=l(i.borderCapStyle,e.borderCapStyle),t.setLineDash(l(i.borderDash,e.borderDash)),t.lineDashOffset=l(i.borderDashOffset,e.borderDashOffset),t.lineJoin=l(i.borderJoinStyle,e.borderJoinStyle),t.lineWidth=l(i.borderWidth,e.borderWidth),t.strokeStyle=l(i.borderColor,e.borderColor)}function Zn(t,e,i){t.lineTo(i.x,i.y)}function Qn(t,e,i={}){const s=t.length,{start:n=0,end:o=s-1}=i,{start:a,end:r}=e,l=Math.max(n,a),h=Math.min(o,r),c=n<a&&o<a||n>r&&o>r;return{count:s,start:l,loop:e.loop,ilen:h<l&&!c?s+h-l:h-l}}function to(t,e,i,s){const{points:n,options:o}=e,{count:a,start:r,loop:l,ilen:h}=Qn(n,i,s),c=function(t){return t.stepped?Fe:t.tension||"monotone"===t.cubicInterpolationMode?Ve:Zn}(o);let d,u,f,{move:g=!0,reverse:p}=s||{};for(d=0;d<=h;++d)u=n[(r+(p?h-d:d))%a],u.skip||(g?(t.moveTo(u.x,u.y),g=!1):c(t,f,u,p,o.stepped),f=u);return l&&(u=n[(r+(p?h:0))%a],c(t,f,u,p,o.stepped)),!!l}function eo(t,e,i,s){const n=e.points,{count:o,start:a,ilen:r}=Qn(n,i,s),{move:l=!0,reverse:h}=s||{};let c,d,u,f,g,p,m=0,x=0;const b=t=>(a+(h?r-t:t))%o,_=()=>{f!==g&&(t.lineTo(m,g),t.lineTo(m,f),t.lineTo(m,p))};for(l&&(d=n[b(0)],t.moveTo(d.x,d.y)),c=0;c<=r;++c){if(d=n[b(c)],d.skip)continue;const e=d.x,i=d.y,s=0|e;s===u?(i<f?f=i:i>g&&(g=i),m=(x*m+e)/++x):(_(),t.lineTo(e,i),u=s,x=0,f=g=i),p=i}_()}function io(t){const e=t.options,i=e.borderDash&&e.borderDash.length;return!(t._decimated||t._loop||e.tension||"monotone"===e.cubicInterpolationMode||e.stepped||i)?eo:to}const so="function"==typeof Path2D;function no(t,e,i,s){so&&!e.options.segment?function(t,e,i,s){let n=e._path;n||(n=e._path=new Path2D,e.path(n,i,s)&&n.closePath()),Jn(t,e.options),t.stroke(n)}(t,e,i,s):function(t,e,i,s){const{segments:n,options:o}=e,a=io(e);for(const r of n)Jn(t,o,r.style),t.beginPath(),a(t,e,r,{start:i,end:i+s-1})&&t.closePath(),t.stroke()}(t,e,i,s)}class oo extends $s{static id="line";static defaults={borderCapStyle:"butt",borderDash:[],borderDashOffset:0,borderJoinStyle:"miter",borderWidth:3,capBezierPoints:!0,cubicInterpolationMode:"default",fill:!1,spanGaps:!1,stepped:!1,tension:0};static defaultRoutes={backgroundColor:"backgroundColor",borderColor:"borderColor"};static descriptors={_scriptable:!0,_indexable:t=>"borderDash"!==t&&"fill"!==t};constructor(t){super(),this.animated=!0,this.options=void 0,this._chart=void 0,this._loop=void 0,this._fullLoop=void 0,this._path=void 0,this._points=void 0,this._segments=void 0,this._decimated=!1,this._pointsUpdated=!1,this._datasetIndex=void 0,t&&Object.assign(this,t)}updateControlPoints(t,e){const i=this.options;if((i.tension||"monotone"===i.cubicInterpolationMode)&&!i.stepped&&!this._pointsUpdated){const s=i.spanGaps?this._loop:this._fullLoop;hi(this._points,i,t,s,e),this._pointsUpdated=!0}}set points(t){this._points=t,delete this._segments,delete this._path,this._pointsUpdated=!1}get points(){return this._points}get segments(){return this._segments||(this._segments=zi(this,this.options.segment))}first(){const t=this.segments,e=this.points;return t.length&&e[t[0].start]}last(){const t=this.segments,e=this.points,i=t.length;return i&&e[t[i-1].end]}interpolate(t,e){const i=this.options,s=t[e],n=this.points,o=Ii(this,{property:e,start:s,end:s});if(!o.length)return;const a=[],r=function(t){return t.stepped?pi:t.tension||"monotone"===t.cubicInterpolationMode?mi:gi}(i);let l,h;for(l=0,h=o.length;l<h;++l){const{start:h,end:c}=o[l],d=n[h],u=n[c];if(d===u){a.push(d);continue}const f=r(d,u,Math.abs((s-d[e])/(u[e]-d[e])),i.stepped);f[e]=t[e],a.push(f)}return 1===a.length?a[0]:a}pathSegment(t,e,i){return io(this)(t,this,e,i)}path(t,e,i){const s=this.segments,n=io(this);let o=this._loop;e=e||0,i=i||this.points.length-e;for(const a of s)o&=n(t,this,a,{start:e,end:e+i-1});return!!o}draw(t,e,i,s){const n=this.options||{};(this.points||[]).length&&n.borderWidth&&(t.save(),no(t,this,i,s),t.restore()),this.animated&&(this._pointsUpdated=!1,this._path=void 0)}}function ao(t,e,i,s){const n=t.options,{[i]:o}=t.getProps([i],s);return Math.abs(e-o)<n.radius+n.hitRadius}function ro(t,e){const{x:i,y:s,base:n,width:o,height:a}=t.getProps(["x","y","base","width","height"],e);let r,l,h,c,d;return t.horizontal?(d=a/2,r=Math.min(i,n),l=Math.max(i,n),h=s-d,c=s+d):(d=o/2,r=i-d,l=i+d,h=Math.min(s,n),c=Math.max(s,n)),{left:r,top:h,right:l,bottom:c}}function lo(t,e,i,s){return t?0:Z(e,i,s)}function ho(t){const e=ro(t),i=e.right-e.left,s=e.bottom-e.top,n=function(t,e,i){const s=t.options.borderWidth,n=t.borderSkipped,o=Mi(s);return{t:lo(n.top,o.top,0,i),r:lo(n.right,o.right,0,e),b:lo(n.bottom,o.bottom,0,i),l:lo(n.left,o.left,0,e)}}(t,i/2,s/2),a=function(t,e,i){const{enableBorderRadius:s}=t.getProps(["enableBorderRadius"]),n=t.options.borderRadius,a=wi(n),r=Math.min(e,i),l=t.borderSkipped,h=s||o(n);return{topLeft:lo(!h||l.top||l.left,a.topLeft,0,r),topRight:lo(!h||l.top||l.right,a.topRight,0,r),bottomLeft:lo(!h||l.bottom||l.left,a.bottomLeft,0,r),bottomRight:lo(!h||l.bottom||l.right,a.bottomRight,0,r)}}(t,i/2,s/2);return{outer:{x:e.left,y:e.top,w:i,h:s,radius:a},inner:{x:e.left+n.l,y:e.top+n.t,w:i-n.l-n.r,h:s-n.t-n.b,radius:{topLeft:Math.max(0,a.topLeft-Math.max(n.t,n.l)),topRight:Math.max(0,a.topRight-Math.max(n.t,n.r)),bottomLeft:Math.max(0,a.bottomLeft-Math.max(n.b,n.l)),bottomRight:Math.max(0,a.bottomRight-Math.max(n.b,n.r))}}}}function co(t,e,i,s){const n=null===e,o=null===i,a=t&&!(n&&o)&&ro(t,s);return a&&(n||tt(e,a.left,a.right))&&(o||tt(i,a.top,a.bottom))}function uo(t,e){t.rect(e.x,e.y,e.w,e.h)}function fo(t,e,i={}){const s=t.x!==i.x?-e:0,n=t.y!==i.y?-e:0,o=(t.x+t.w!==i.x+i.w?e:0)-s,a=(t.y+t.h!==i.y+i.h?e:0)-n;return{x:t.x+s,y:t.y+n,w:t.w+o,h:t.h+a,radius:t.radius}}var go=Object.freeze({__proto__:null,ArcElement:class extends $s{static id="arc";static defaults={borderAlign:"center",borderColor:"#fff",borderDash:[],borderDashOffset:0,borderJoinStyle:void 0,borderRadius:0,borderWidth:2,offset:0,spacing:0,angle:void 0,circular:!0,selfJoin:!1};static defaultRoutes={backgroundColor:"backgroundColor"};static descriptors={_scriptable:!0,_indexable:t=>"borderDash"!==t};circumference;endAngle;fullCircles;innerRadius;outerRadius;pixelMargin;startAngle;constructor(t){super(),this.options=void 0,this.circumference=void 0,this.startAngle=void 0,this.endAngle=void 0,this.innerRadius=void 0,this.outerRadius=void 0,this.pixelMargin=0,this.fullCircles=0,t&&Object.assign(this,t)}inRange(t,e,i){const s=this.getProps(["x","y"],i),{angle:n,distance:o}=X(s,{x:t,y:e}),{startAngle:a,endAngle:r,innerRadius:h,outerRadius:c,circumference:d}=this.getProps(["startAngle","endAngle","innerRadius","outerRadius","circumference"],i),u=(this.options.spacing+this.options.borderWidth)/2,f=l(d,r-a),g=J(n,a,r)&&a!==r,p=f>=O||g,m=tt(o,h+u,c+u);return p&&m}getCenterPoint(t){const{x:e,y:i,startAngle:s,endAngle:n,innerRadius:o,outerRadius:a}=this.getProps(["x","y","startAngle","endAngle","innerRadius","outerRadius"],t),{offset:r,spacing:l}=this.options,h=(s+n)/2,c=(o+a+l+r)/2;return{x:e+Math.cos(h)*c,y:i+Math.sin(h)*c}}tooltipPosition(t){return this.getCenterPoint(t)}draw(t){const{options:e,circumference:i}=this,s=(e.offset||0)/4,n=(e.spacing||0)/2,o=e.circular;if(this.pixelMargin="inner"===e.borderAlign?.33:0,this.fullCircles=i>O?Math.floor(i/O):0,0===i||this.innerRadius<0||this.outerRadius<0)return;t.save();const a=(this.startAngle+this.endAngle)/2;t.translate(Math.cos(a)*s,Math.sin(a)*s);const r=s*(1-Math.sin(Math.min(C,i||0)));t.fillStyle=e.backgroundColor,t.strokeStyle=e.borderColor,function(t,e,i,s,n){const{fullCircles:o,startAngle:a,circumference:r}=e;let l=e.endAngle;if(o){Kn(t,e,i,s,l,n);for(let e=0;e<o;++e)t.fill();isNaN(r)||(l=a+(r%O||O))}Kn(t,e,i,s,l,n),t.fill()}(t,this,r,n,o),Gn(t,this,r,n,o),t.restore()}},BarElement:class extends $s{static id="bar";static defaults={borderSkipped:"start",borderWidth:0,borderRadius:0,inflateAmount:"auto",pointStyle:void 0};static defaultRoutes={backgroundColor:"backgroundColor",borderColor:"borderColor"};constructor(t){super(),this.options=void 0,this.horizontal=void 0,this.base=void 0,this.width=void 0,this.height=void 0,this.inflateAmount=void 0,t&&Object.assign(this,t)}draw(t){const{inflateAmount:e,options:{borderColor:i,backgroundColor:s}}=this,{inner:n,outer:o}=ho(this),a=(r=o.radius).topLeft||r.topRight||r.bottomLeft||r.bottomRight?He:uo;var r;t.save(),o.w===n.w&&o.h===n.h||(t.beginPath(),a(t,fo(o,e,n)),t.clip(),a(t,fo(n,-e,o)),t.fillStyle=i,t.fill("evenodd")),t.beginPath(),a(t,fo(n,e)),t.fillStyle=s,t.fill(),t.restore()}inRange(t,e,i){return co(this,t,e,i)}inXRange(t,e){return co(this,t,null,e)}inYRange(t,e){return co(this,null,t,e)}getCenterPoint(t){const{x:e,y:i,base:s,horizontal:n}=this.getProps(["x","y","base","horizontal"],t);return{x:n?(e+s)/2:e,y:n?i:(i+s)/2}}getRange(t){return"x"===t?this.width/2:this.height/2}},LineElement:oo,PointElement:class extends $s{static id="point";parsed;skip;stop;static defaults={borderWidth:1,hitRadius:1,hoverBorderWidth:1,hoverRadius:4,pointStyle:"circle",radius:3,rotation:0};static defaultRoutes={backgroundColor:"backgroundColor",borderColor:"borderColor"};constructor(t){super(),this.options=void 0,this.parsed=void 0,this.skip=void 0,this.stop=void 0,t&&Object.assign(this,t)}inRange(t,e,i){const s=this.options,{x:n,y:o}=this.getProps(["x","y"],i);return Math.pow(t-n,2)+Math.pow(e-o,2)<Math.pow(s.hitRadius+s.radius,2)}inXRange(t,e){return ao(this,t,"x",e)}inYRange(t,e){return ao(this,t,"y",e)}getCenterPoint(t){const{x:e,y:i}=this.getProps(["x","y"],t);return{x:e,y:i}}size(t){let e=(t=t||this.options||{}).radius||0;e=Math.max(e,e&&t.hoverRadius||0);return 2*(e+(e&&t.borderWidth||0))}draw(t,e){const i=this.options;this.skip||i.radius<.1||!Re(this,e,this.size(i)/2)||(t.strokeStyle=i.borderColor,t.lineWidth=i.borderWidth,t.fillStyle=i.backgroundColor,Le(t,i,this.x,this.y))}getRange(){const t=this.options||{};return t.radius+t.hitRadius}}});function po(t,e,i,s){const n=t.indexOf(e);if(-1===n)return((t,e,i,s)=>("string"==typeof e?(i=t.push(e)-1,s.unshift({index:i,label:e})):isNaN(e)&&(i=null),i))(t,e,i,s);return n!==t.lastIndexOf(e)?i:n}function mo(t){const e=this.getLabels();return t>=0&&t<e.length?e[t]:t}function xo(t,e,{horizontal:i,minRotation:s}){const n=$(s),o=(i?Math.sin(n):Math.cos(n))||.001,a=.75*e*(""+t).length;return Math.min(e/o,a)}class bo extends tn{constructor(t){super(t),this.start=void 0,this.end=void 0,this._startValue=void 0,this._endValue=void 0,this._valueRange=0}parse(t,e){return s(t)||("number"==typeof t||t instanceof Number)&&!isFinite(+t)?null:+t}handleTickRangeOptions(){const{beginAtZero:t}=this.options,{minDefined:e,maxDefined:i}=this.getUserBounds();let{min:s,max:n}=this;const o=t=>s=e?s:t,a=t=>n=i?n:t;if(t){const t=F(s),e=F(n);t<0&&e<0?a(0):t>0&&e>0&&o(0)}if(s===n){let e=0===n?1:Math.abs(.05*n);a(n+e),t||o(s-e)}this.min=s,this.max=n}getTickLimit(){const t=this.options.ticks;let e,{maxTicksLimit:i,stepSize:s}=t;return s?(e=Math.ceil(this.max/s)-Math.floor(this.min/s)+1,e>1e3&&(console.warn(`scales.${this.id}.ticks.stepSize: ${s} would result generating up to ${e} ticks. Limiting to 1000.`),e=1e3)):(e=this.computeTickLimit(),i=i||11),i&&(e=Math.min(i,e)),e}computeTickLimit(){return Number.POSITIVE_INFINITY}buildTicks(){const t=this.options,e=t.ticks;let i=this.getTickLimit();i=Math.max(2,i);const n=function(t,e){const i=[],{bounds:n,step:o,min:a,max:r,precision:l,count:h,maxTicks:c,maxDigits:d,includeBounds:u}=t,f=o||1,g=c-1,{min:p,max:m}=e,x=!s(a),b=!s(r),_=!s(h),y=(m-p)/(d+1);let v,M,w,k,S=B((m-p)/g/f)*f;if(S<1e-14&&!x&&!b)return[{value:p},{value:m}];k=Math.ceil(m/S)-Math.floor(p/S),k>g&&(S=B(k*S/g/f)*f),s(l)||(v=Math.pow(10,l),S=Math.ceil(S*v)/v),"ticks"===n?(M=Math.floor(p/S)*S,w=Math.ceil(m/S)*S):(M=p,w=m),x&&b&&o&&H((r-a)/o,S/1e3)?(k=Math.round(Math.min((r-a)/S,c)),S=(r-a)/k,M=a,w=r):_?(M=x?a:M,w=b?r:w,k=h-1,S=(w-M)/k):(k=(w-M)/S,k=V(k,Math.round(k),S/1e3)?Math.round(k):Math.ceil(k));const P=Math.max(U(S),U(M));v=Math.pow(10,s(l)?P:l),M=Math.round(M*v)/v,w=Math.round(w*v)/v;let D=0;for(x&&(u&&M!==a?(i.push({value:a}),M<a&&D++,V(Math.round((M+D*S)*v)/v,a,xo(a,y,t))&&D++):M<a&&D++);D<k;++D){const t=Math.round((M+D*S)*v)/v;if(b&&t>r)break;i.push({value:t})}return b&&u&&w!==r?i.length&&V(i[i.length-1].value,r,xo(r,y,t))?i[i.length-1].value=r:i.push({value:r}):b&&w!==r||i.push({value:w}),i}({maxTicks:i,bounds:t.bounds,min:t.min,max:t.max,precision:e.precision,step:e.stepSize,count:e.count,maxDigits:this._maxDigits(),horizontal:this.isHorizontal(),minRotation:e.minRotation||0,includeBounds:!1!==e.includeBounds},this._range||this);return"ticks"===t.bounds&&j(n,this,"value"),t.reverse?(n.reverse(),this.start=this.max,this.end=this.min):(this.start=this.min,this.end=this.max),n}configure(){const t=this.ticks;let e=this.min,i=this.max;if(super.configure(),this.options.offset&&t.length){const s=(i-e)/Math.max(t.length-1,1)/2;e-=s,i+=s}this._startValue=e,this._endValue=i,this._valueRange=i-e}getLabelForValue(t){return ne(t,this.chart.options.locale,this.options.ticks.format)}}class _o extends bo{static id="linear";static defaults={ticks:{callback:ae.formatters.numeric}};determineDataLimits(){const{min:t,max:e}=this.getMinMax(!0);this.min=a(t)?t:0,this.max=a(e)?e:1,this.handleTickRangeOptions()}computeTickLimit(){const t=this.isHorizontal(),e=t?this.width:this.height,i=$(this.options.ticks.minRotation),s=(t?Math.sin(i):Math.cos(i))||.001,n=this._resolveTickFontOptions(0);return Math.ceil(e/Math.min(40,n.lineHeight/s))}getPixelForValue(t){return null===t?NaN:this.getPixelForDecimal((t-this._startValue)/this._valueRange)}getValueForPixel(t){return this._startValue+this.getDecimalForPixel(t)*this._valueRange}}const yo=t=>Math.floor(z(t)),vo=(t,e)=>Math.pow(10,yo(t)+e);function Mo(t){return 1===t/Math.pow(10,yo(t))}function wo(t,e,i){const s=Math.pow(10,i),n=Math.floor(t/s);return Math.ceil(e/s)-n}function ko(t,{min:e,max:i}){e=r(t.min,e);const s=[],n=yo(e);let o=function(t,e){let i=yo(e-t);for(;wo(t,e,i)>10;)i++;for(;wo(t,e,i)<10;)i--;return Math.min(i,yo(t))}(e,i),a=o<0?Math.pow(10,Math.abs(o)):1;const l=Math.pow(10,o),h=n>o?Math.pow(10,n):0,c=Math.round((e-h)*a)/a,d=Math.floor((e-h)/l/10)*l*10;let u=Math.floor((c-d)/Math.pow(10,o)),f=r(t.min,Math.round((h+d+u*Math.pow(10,o))*a)/a);for(;f<i;)s.push({value:f,major:Mo(f),significand:u}),u>=10?u=u<15?15:20:u++,u>=20&&(o++,u=2,a=o>=0?1:a),f=Math.round((h+d+u*Math.pow(10,o))*a)/a;const g=r(t.max,f);return s.push({value:g,major:Mo(g),significand:u}),s}class So extends tn{static id="logarithmic";static defaults={ticks:{callback:ae.formatters.logarithmic,major:{enabled:!0}}};constructor(t){super(t),this.start=void 0,this.end=void 0,this._startValue=void 0,this._valueRange=0}parse(t,e){const i=bo.prototype.parse.apply(this,[t,e]);if(0!==i)return a(i)&&i>0?i:null;this._zero=!0}determineDataLimits(){const{min:t,max:e}=this.getMinMax(!0);this.min=a(t)?Math.max(0,t):null,this.max=a(e)?Math.max(0,e):null,this.options.beginAtZero&&(this._zero=!0),this._zero&&this.min!==this._suggestedMin&&!a(this._userMin)&&(this.min=t===vo(this.min,0)?vo(this.min,-1):vo(this.min,0)),this.handleTickRangeOptions()}handleTickRangeOptions(){const{minDefined:t,maxDefined:e}=this.getUserBounds();let i=this.min,s=this.max;const n=e=>i=t?i:e,o=t=>s=e?s:t;i===s&&(i<=0?(n(1),o(10)):(n(vo(i,-1)),o(vo(s,1)))),i<=0&&n(vo(s,-1)),s<=0&&o(vo(i,1)),this.min=i,this.max=s}buildTicks(){const t=this.options,e=ko({min:this._userMin,max:this._userMax},this);return"ticks"===t.bounds&&j(e,this,"value"),t.reverse?(e.reverse(),this.start=this.max,this.end=this.min):(this.start=this.min,this.end=this.max),e}getLabelForValue(t){return void 0===t?"0":ne(t,this.chart.options.locale,this.options.ticks.format)}configure(){const t=this.min;super.configure(),this._startValue=z(t),this._valueRange=z(this.max)-z(t)}getPixelForValue(t){return void 0!==t&&0!==t||(t=this.min),null===t||isNaN(t)?NaN:this.getPixelForDecimal(t===this.min?0:(z(t)-this._startValue)/this._valueRange)}getValueForPixel(t){const e=this.getDecimalForPixel(t);return Math.pow(10,this._startValue+e*this._valueRange)}}function Po(t){const e=t.ticks;if(e.display&&t.display){const t=ki(e.backdropPadding);return l(e.font&&e.font.size,ue.font.size)+t.height}return 0}function Do(t,e,i,s,n){return t===s||t===n?{start:e-i/2,end:e+i/2}:t<s||t>n?{start:e-i,end:e}:{start:e,end:e+i}}function Co(t){const e={l:t.left+t._padding.left,r:t.right-t._padding.right,t:t.top+t._padding.top,b:t.bottom-t._padding.bottom},i=Object.assign({},e),s=[],o=[],a=t._pointLabels.length,r=t.options.pointLabels,l=r.centerPointLabels?C/a:0;for(let u=0;u<a;u++){const a=r.setContext(t.getPointLabelContext(u));o[u]=a.padding;const f=t.getPointPosition(u,t.drawingArea+o[u],l),g=Si(a.font),p=(h=t.ctx,c=g,d=n(d=t._pointLabels[u])?d:[d],{w:Oe(h,c.string,d),h:d.length*c.lineHeight});s[u]=p;const m=G(t.getIndexAngle(u)+l),x=Math.round(Y(m));Oo(i,e,m,Do(x,f.x,p.w,0,180),Do(x,f.y,p.h,90,270))}var h,c,d;t.setCenterPoint(e.l-i.l,i.r-e.r,e.t-i.t,i.b-e.b),t._pointLabelItems=function(t,e,i){const s=[],n=t._pointLabels.length,o=t.options,{centerPointLabels:a,display:r}=o.pointLabels,l={extra:Po(o)/2,additionalAngle:a?C/n:0};let h;for(let o=0;o<n;o++){l.padding=i[o],l.size=e[o];const n=Ao(t,o,l);s.push(n),"auto"===r&&(n.visible=To(n,h),n.visible&&(h=n))}return s}(t,s,o)}function Oo(t,e,i,s,n){const o=Math.abs(Math.sin(i)),a=Math.abs(Math.cos(i));let r=0,l=0;s.start<e.l?(r=(e.l-s.start)/o,t.l=Math.min(t.l,e.l-r)):s.end>e.r&&(r=(s.end-e.r)/o,t.r=Math.max(t.r,e.r+r)),n.start<e.t?(l=(e.t-n.start)/a,t.t=Math.min(t.t,e.t-l)):n.end>e.b&&(l=(n.end-e.b)/a,t.b=Math.max(t.b,e.b+l))}function Ao(t,e,i){const s=t.drawingArea,{extra:n,additionalAngle:o,padding:a,size:r}=i,l=t.getPointPosition(e,s+n+a,o),h=Math.round(Y(G(l.angle+E))),c=function(t,e,i){90===i||270===i?t-=e/2:(i>270||i<90)&&(t-=e);return t}(l.y,r.h,h),d=function(t){if(0===t||180===t)return"center";if(t<180)return"left";return"right"}(h),u=function(t,e,i){"right"===i?t-=e:"center"===i&&(t-=e/2);return t}(l.x,r.w,d);return{visible:!0,x:l.x,y:c,textAlign:d,left:u,top:c,right:u+r.w,bottom:c+r.h}}function To(t,e){if(!e)return!0;const{left:i,top:s,right:n,bottom:o}=t;return!(Re({x:i,y:s},e)||Re({x:i,y:o},e)||Re({x:n,y:s},e)||Re({x:n,y:o},e))}function Lo(t,e,i){const{left:n,top:o,right:a,bottom:r}=i,{backdropColor:l}=e;if(!s(l)){const i=wi(e.borderRadius),s=ki(e.backdropPadding);t.fillStyle=l;const h=n-s.left,c=o-s.top,d=a-n+s.width,u=r-o+s.height;Object.values(i).some((t=>0!==t))?(t.beginPath(),He(t,{x:h,y:c,w:d,h:u,radius:i}),t.fill()):t.fillRect(h,c,d,u)}}function Eo(t,e,i,s){const{ctx:n}=t;if(i)n.arc(t.xCenter,t.yCenter,e,0,O);else{let i=t.getPointPosition(0,e);n.moveTo(i.x,i.y);for(let o=1;o<s;o++)i=t.getPointPosition(o,e),n.lineTo(i.x,i.y)}}class Ro extends bo{static id="radialLinear";static defaults={display:!0,animate:!0,position:"chartArea",angleLines:{display:!0,lineWidth:1,borderDash:[],borderDashOffset:0},grid:{circular:!1},startAngle:0,ticks:{showLabelBackdrop:!0,callback:ae.formatters.numeric},pointLabels:{backdropColor:void 0,backdropPadding:2,display:!0,font:{size:10},callback:t=>t,padding:5,centerPointLabels:!1}};static defaultRoutes={"angleLines.color":"borderColor","pointLabels.color":"color","ticks.color":"color"};static descriptors={angleLines:{_fallback:"grid"}};constructor(t){super(t),this.xCenter=void 0,this.yCenter=void 0,this.drawingArea=void 0,this._pointLabels=[],this._pointLabelItems=[]}setDimensions(){const t=this._padding=ki(Po(this.options)/2),e=this.width=this.maxWidth-t.width,i=this.height=this.maxHeight-t.height;this.xCenter=Math.floor(this.left+e/2+t.left),this.yCenter=Math.floor(this.top+i/2+t.top),this.drawingArea=Math.floor(Math.min(e,i)/2)}determineDataLimits(){const{min:t,max:e}=this.getMinMax(!1);this.min=a(t)&&!isNaN(t)?t:0,this.max=a(e)&&!isNaN(e)?e:0,this.handleTickRangeOptions()}computeTickLimit(){return Math.ceil(this.drawingArea/Po(this.options))}generateTickLabels(t){bo.prototype.generateTickLabels.call(this,t),this._pointLabels=this.getLabels().map(((t,e)=>{const i=d(this.options.pointLabels.callback,[t,e],this);return i||0===i?i:""})).filter(((t,e)=>this.chart.getDataVisibility(e)))}fit(){const t=this.options;t.display&&t.pointLabels.display?Co(this):this.setCenterPoint(0,0,0,0)}setCenterPoint(t,e,i,s){this.xCenter+=Math.floor((t-e)/2),this.yCenter+=Math.floor((i-s)/2),this.drawingArea-=Math.min(this.drawingArea/2,Math.max(t,e,i,s))}getIndexAngle(t){return G(t*(O/(this._pointLabels.length||1))+$(this.options.startAngle||0))}getDistanceFromCenterForValue(t){if(s(t))return NaN;const e=this.drawingArea/(this.max-this.min);return this.options.reverse?(this.max-t)*e:(t-this.min)*e}getValueForDistanceFromCenter(t){if(s(t))return NaN;const e=t/(this.drawingArea/(this.max-this.min));return this.options.reverse?this.max-e:this.min+e}getPointLabelContext(t){const e=this._pointLabels||[];if(t>=0&&t<e.length){const i=e[t];return function(t,e,i){return Ci(t,{label:i,index:e,type:"pointLabel"})}(this.getContext(),t,i)}}getPointPosition(t,e,i=0){const s=this.getIndexAngle(t)-E+i;return{x:Math.cos(s)*e+this.xCenter,y:Math.sin(s)*e+this.yCenter,angle:s}}getPointPositionForValue(t,e){return this.getPointPosition(t,this.getDistanceFromCenterForValue(e))}getBasePosition(t){return this.getPointPositionForValue(t||0,this.getBaseValue())}getPointLabelPosition(t){const{left:e,top:i,right:s,bottom:n}=this._pointLabelItems[t];return{left:e,top:i,right:s,bottom:n}}drawBackground(){const{backgroundColor:t,grid:{circular:e}}=this.options;if(t){const i=this.ctx;i.save(),i.beginPath(),Eo(this,this.getDistanceFromCenterForValue(this._endValue),e,this._pointLabels.length),i.closePath(),i.fillStyle=t,i.fill(),i.restore()}}drawGrid(){const t=this.ctx,e=this.options,{angleLines:i,grid:s,border:n}=e,o=this._pointLabels.length;let a,r,l;if(e.pointLabels.display&&function(t,e){const{ctx:i,options:{pointLabels:s}}=t;for(let n=e-1;n>=0;n--){const e=t._pointLabelItems[n];if(!e.visible)continue;const o=s.setContext(t.getPointLabelContext(n));Lo(i,o,e);const a=Si(o.font),{x:r,y:l,textAlign:h}=e;Ne(i,t._pointLabels[n],r,l+a.lineHeight/2,a,{color:o.color,textAlign:h,textBaseline:"middle"})}}(this,o),s.display&&this.ticks.forEach(((t,e)=>{if(0!==e||0===e&&this.min<0){r=this.getDistanceFromCenterForValue(t.value);const i=this.getContext(e),a=s.setContext(i),l=n.setContext(i);!function(t,e,i,s,n){const o=t.ctx,a=e.circular,{color:r,lineWidth:l}=e;!a&&!s||!r||!l||i<0||(o.save(),o.strokeStyle=r,o.lineWidth=l,o.setLineDash(n.dash||[]),o.lineDashOffset=n.dashOffset,o.beginPath(),Eo(t,i,a,s),o.closePath(),o.stroke(),o.restore())}(this,a,r,o,l)}})),i.display){for(t.save(),a=o-1;a>=0;a--){const s=i.setContext(this.getPointLabelContext(a)),{color:n,lineWidth:o}=s;o&&n&&(t.lineWidth=o,t.strokeStyle=n,t.setLineDash(s.borderDash),t.lineDashOffset=s.borderDashOffset,r=this.getDistanceFromCenterForValue(e.reverse?this.min:this.max),l=this.getPointPosition(a,r),t.beginPath(),t.moveTo(this.xCenter,this.yCenter),t.lineTo(l.x,l.y),t.stroke())}t.restore()}}drawBorder(){}drawLabels(){const t=this.ctx,e=this.options,i=e.ticks;if(!i.display)return;const s=this.getIndexAngle(0);let n,o;t.save(),t.translate(this.xCenter,this.yCenter),t.rotate(s),t.textAlign="center",t.textBaseline="middle",this.ticks.forEach(((s,a)=>{if(0===a&&this.min>=0&&!e.reverse)return;const r=i.setContext(this.getContext(a)),l=Si(r.font);if(n=this.getDistanceFromCenterForValue(this.ticks[a].value),r.showLabelBackdrop){t.font=l.string,o=t.measureText(s.label).width,t.fillStyle=r.backdropColor;const e=ki(r.backdropPadding);t.fillRect(-o/2-e.left,-n-l.size/2-e.top,o+e.width,l.size+e.height)}Ne(t,s.label,0,-n,l,{color:r.color,strokeColor:r.textStrokeColor,strokeWidth:r.textStrokeWidth})})),t.restore()}drawTitle(){}}const Io={millisecond:{common:!0,size:1,steps:1e3},second:{common:!0,size:1e3,steps:60},minute:{common:!0,size:6e4,steps:60},hour:{common:!0,size:36e5,steps:24},day:{common:!0,size:864e5,steps:30},week:{common:!1,size:6048e5,steps:4},month:{common:!0,size:2628e6,steps:12},quarter:{common:!1,size:7884e6,steps:4},year:{common:!0,size:3154e7}},zo=Object.keys(Io);function Fo(t,e){return t-e}function Vo(t,e){if(s(e))return null;const i=t._adapter,{parser:n,round:o,isoWeekday:r}=t._parseOpts;let l=e;return"function"==typeof n&&(l=n(l)),a(l)||(l="string"==typeof n?i.parse(l,n):i.parse(l)),null===l?null:(o&&(l="week"!==o||!N(r)&&!0!==r?i.startOf(l,o):i.startOf(l,"isoWeek",r)),+l)}function Bo(t,e,i,s){const n=zo.length;for(let o=zo.indexOf(t);o<n-1;++o){const t=Io[zo[o]],n=t.steps?t.steps:Number.MAX_SAFE_INTEGER;if(t.common&&Math.ceil((i-e)/(n*t.size))<=s)return zo[o]}return zo[n-1]}function Wo(t,e,i){if(i){if(i.length){const{lo:s,hi:n}=et(i,e);t[i[s]>=e?i[s]:i[n]]=!0}}else t[e]=!0}function No(t,e,i){const s=[],n={},o=e.length;let a,r;for(a=0;a<o;++a)r=e[a],n[r]=a,s.push({value:r,major:!1});return 0!==o&&i?function(t,e,i,s){const n=t._adapter,o=+n.startOf(e[0].value,s),a=e[e.length-1].value;let r,l;for(r=o;r<=a;r=+n.add(r,1,s))l=i[r],l>=0&&(e[l].major=!0);return e}(t,s,n,i):s}class Ho extends tn{static id="time";static defaults={bounds:"data",adapters:{},time:{parser:!1,unit:!1,round:!1,isoWeekday:!1,minUnit:"millisecond",displayFormats:{}},ticks:{source:"auto",callback:!1,major:{enabled:!1}}};constructor(t){super(t),this._cache={data:[],labels:[],all:[]},this._unit="day",this._majorUnit=void 0,this._offsets={},this._normalized=!1,this._parseOpts=void 0}init(t,e={}){const i=t.time||(t.time={}),s=this._adapter=new In._date(t.adapters.date);s.init(e),b(i.displayFormats,s.formats()),this._parseOpts={parser:i.parser,round:i.round,isoWeekday:i.isoWeekday},super.init(t),this._normalized=e.normalized}parse(t,e){return void 0===t?null:Vo(this,t)}beforeLayout(){super.beforeLayout(),this._cache={data:[],labels:[],all:[]}}determineDataLimits(){const t=this.options,e=this._adapter,i=t.time.unit||"day";let{min:s,max:n,minDefined:o,maxDefined:r}=this.getUserBounds();function l(t){o||isNaN(t.min)||(s=Math.min(s,t.min)),r||isNaN(t.max)||(n=Math.max(n,t.max))}o&&r||(l(this._getLabelBounds()),"ticks"===t.bounds&&"labels"===t.ticks.source||l(this.getMinMax(!1))),s=a(s)&&!isNaN(s)?s:+e.startOf(Date.now(),i),n=a(n)&&!isNaN(n)?n:+e.endOf(Date.now(),i)+1,this.min=Math.min(s,n-1),this.max=Math.max(s+1,n)}_getLabelBounds(){const t=this.getLabelTimestamps();let e=Number.POSITIVE_INFINITY,i=Number.NEGATIVE_INFINITY;return t.length&&(e=t[0],i=t[t.length-1]),{min:e,max:i}}buildTicks(){const t=this.options,e=t.time,i=t.ticks,s="labels"===i.source?this.getLabelTimestamps():this._generate();"ticks"===t.bounds&&s.length&&(this.min=this._userMin||s[0],this.max=this._userMax||s[s.length-1]);const n=this.min,o=nt(s,n,this.max);return this._unit=e.unit||(i.autoSkip?Bo(e.minUnit,this.min,this.max,this._getLabelCapacity(n)):function(t,e,i,s,n){for(let o=zo.length-1;o>=zo.indexOf(i);o--){const i=zo[o];if(Io[i].common&&t._adapter.diff(n,s,i)>=e-1)return i}return zo[i?zo.indexOf(i):0]}(this,o.length,e.minUnit,this.min,this.max)),this._majorUnit=i.major.enabled&&"year"!==this._unit?function(t){for(let e=zo.indexOf(t)+1,i=zo.length;e<i;++e)if(Io[zo[e]].common)return zo[e]}(this._unit):void 0,this.initOffsets(s),t.reverse&&o.reverse(),No(this,o,this._majorUnit)}afterAutoSkip(){this.options.offsetAfterAutoskip&&this.initOffsets(this.ticks.map((t=>+t.value)))}initOffsets(t=[]){let e,i,s=0,n=0;this.options.offset&&t.length&&(e=this.getDecimalForValue(t[0]),s=1===t.length?1-e:(this.getDecimalForValue(t[1])-e)/2,i=this.getDecimalForValue(t[t.length-1]),n=1===t.length?i:(i-this.getDecimalForValue(t[t.length-2]))/2);const o=t.length<3?.5:.25;s=Z(s,0,o),n=Z(n,0,o),this._offsets={start:s,end:n,factor:1/(s+1+n)}}_generate(){const t=this._adapter,e=this.min,i=this.max,s=this.options,n=s.time,o=n.unit||Bo(n.minUnit,e,i,this._getLabelCapacity(e)),a=l(s.ticks.stepSize,1),r="week"===o&&n.isoWeekday,h=N(r)||!0===r,c={};let d,u,f=e;if(h&&(f=+t.startOf(f,"isoWeek",r)),f=+t.startOf(f,h?"day":o),t.diff(i,e,o)>1e5*a)throw new Error(e+" and "+i+" are too far apart with stepSize of "+a+" "+o);const g="data"===s.ticks.source&&this.getDataTimestamps();for(d=f,u=0;d<i;d=+t.add(d,a,o),u++)Wo(c,d,g);return d!==i&&"ticks"!==s.bounds&&1!==u||Wo(c,d,g),Object.keys(c).sort(Fo).map((t=>+t))}getLabelForValue(t){const e=this._adapter,i=this.options.time;return i.tooltipFormat?e.format(t,i.tooltipFormat):e.format(t,i.displayFormats.datetime)}format(t,e){const i=this.options.time.displayFormats,s=this._unit,n=e||i[s];return this._adapter.format(t,n)}_tickFormatFunction(t,e,i,s){const n=this.options,o=n.ticks.callback;if(o)return d(o,[t,e,i],this);const a=n.time.displayFormats,r=this._unit,l=this._majorUnit,h=r&&a[r],c=l&&a[l],u=i[e],f=l&&c&&u&&u.major;return this._adapter.format(t,s||(f?c:h))}generateTickLabels(t){let e,i,s;for(e=0,i=t.length;e<i;++e)s=t[e],s.label=this._tickFormatFunction(s.value,e,t)}getDecimalForValue(t){return null===t?NaN:(t-this.min)/(this.max-this.min)}getPixelForValue(t){const e=this._offsets,i=this.getDecimalForValue(t);return this.getPixelForDecimal((e.start+i)*e.factor)}getValueForPixel(t){const e=this._offsets,i=this.getDecimalForPixel(t)/e.factor-e.end;return this.min+i*(this.max-this.min)}_getLabelSize(t){const e=this.options.ticks,i=this.ctx.measureText(t).width,s=$(this.isHorizontal()?e.maxRotation:e.minRotation),n=Math.cos(s),o=Math.sin(s),a=this._resolveTickFontOptions(0).size;return{w:i*n+a*o,h:i*o+a*n}}_getLabelCapacity(t){const e=this.options.time,i=e.displayFormats,s=i[e.unit]||i.millisecond,n=this._tickFormatFunction(t,0,No(this,[t],this._majorUnit),s),o=this._getLabelSize(n),a=Math.floor(this.isHorizontal()?this.width/o.w:this.height/o.h)-1;return a>0?a:1}getDataTimestamps(){let t,e,i=this._cache.data||[];if(i.length)return i;const s=this.getMatchingVisibleMetas();if(this._normalized&&s.length)return this._cache.data=s[0].controller.getAllParsedValues(this);for(t=0,e=s.length;t<e;++t)i=i.concat(s[t].controller.getAllParsedValues(this));return this._cache.data=this.normalize(i)}getLabelTimestamps(){const t=this._cache.labels||[];let e,i;if(t.length)return t;const s=this.getLabels();for(e=0,i=s.length;e<i;++e)t.push(Vo(this,s[e]));return this._cache.labels=this._normalized?t:this.normalize(t)}normalize(t){return lt(t.sort(Fo))}}function jo(t,e,i){let s,n,o,a,r=0,l=t.length-1;i?(e>=t[r].pos&&e<=t[l].pos&&({lo:r,hi:l}=it(t,"pos",e)),({pos:s,time:o}=t[r]),({pos:n,time:a}=t[l])):(e>=t[r].time&&e<=t[l].time&&({lo:r,hi:l}=it(t,"time",e)),({time:s,pos:o}=t[r]),({time:n,pos:a}=t[l]));const h=n-s;return h?o+(a-o)*(e-s)/h:o}var $o=Object.freeze({__proto__:null,CategoryScale:class extends tn{static id="category";static defaults={ticks:{callback:mo}};constructor(t){super(t),this._startValue=void 0,this._valueRange=0,this._addedLabels=[]}init(t){const e=this._addedLabels;if(e.length){const t=this.getLabels();for(const{index:i,label:s}of e)t[i]===s&&t.splice(i,1);this._addedLabels=[]}super.init(t)}parse(t,e){if(s(t))return null;const i=this.getLabels();return((t,e)=>null===t?null:Z(Math.round(t),0,e))(e=isFinite(e)&&i[e]===t?e:po(i,t,l(e,t),this._addedLabels),i.length-1)}determineDataLimits(){const{minDefined:t,maxDefined:e}=this.getUserBounds();let{min:i,max:s}=this.getMinMax(!0);"ticks"===this.options.bounds&&(t||(i=0),e||(s=this.getLabels().length-1)),this.min=i,this.max=s}buildTicks(){const t=this.min,e=this.max,i=this.options.offset,s=[];let n=this.getLabels();n=0===t&&e===n.length-1?n:n.slice(t,e+1),this._valueRange=Math.max(n.length-(i?0:1),1),this._startValue=this.min-(i?.5:0);for(let i=t;i<=e;i++)s.push({value:i});return s}getLabelForValue(t){return mo.call(this,t)}configure(){super.configure(),this.isHorizontal()||(this._reversePixels=!this._reversePixels)}getPixelForValue(t){return"number"!=typeof t&&(t=this.parse(t)),null===t?NaN:this.getPixelForDecimal((t-this._startValue)/this._valueRange)}getPixelForTick(t){const e=this.ticks;return t<0||t>e.length-1?null:this.getPixelForValue(e[t].value)}getValueForPixel(t){return Math.round(this._startValue+this.getDecimalForPixel(t)*this._valueRange)}getBasePixel(){return this.bottom}},LinearScale:_o,LogarithmicScale:So,RadialLinearScale:Ro,TimeScale:Ho,TimeSeriesScale:class extends Ho{static id="timeseries";static defaults=Ho.defaults;constructor(t){super(t),this._table=[],this._minPos=void 0,this._tableRange=void 0}initOffsets(){const t=this._getTimestampsForTable(),e=this._table=this.buildLookupTable(t);this._minPos=jo(e,this.min),this._tableRange=jo(e,this.max)-this._minPos,super.initOffsets(t)}buildLookupTable(t){const{min:e,max:i}=this,s=[],n=[];let o,a,r,l,h;for(o=0,a=t.length;o<a;++o)l=t[o],l>=e&&l<=i&&s.push(l);if(s.length<2)return[{time:e,pos:0},{time:i,pos:1}];for(o=0,a=s.length;o<a;++o)h=s[o+1],r=s[o-1],l=s[o],Math.round((h+r)/2)!==l&&n.push({time:l,pos:o/(a-1)});return n}_generate(){const t=this.min,e=this.max;let i=super.getDataTimestamps();return i.includes(t)&&i.length||i.splice(0,0,t),i.includes(e)&&1!==i.length||i.push(e),i.sort(((t,e)=>t-e))}_getTimestampsForTable(){let t=this._cache.all||[];if(t.length)return t;const e=this.getDataTimestamps(),i=this.getLabelTimestamps();return t=e.length&&i.length?this.normalize(e.concat(i)):e.length?e:i,t=this._cache.all=t,t}getDecimalForValue(t){return(jo(this._table,t)-this._minPos)/this._tableRange}getValueForPixel(t){const e=this._offsets,i=this.getDecimalForPixel(t)/e.factor-e.end;return jo(this._table,i*this._tableRange+this._minPos,!0)}}});const Yo=["rgb(54, 162, 235)","rgb(255, 99, 132)","rgb(255, 159, 64)","rgb(255, 205, 86)","rgb(75, 192, 192)","rgb(153, 102, 255)","rgb(201, 203, 207)"],Uo=Yo.map((t=>t.replace("rgb(","rgba(").replace(")",", 0.5)")));function Xo(t){return Yo[t%Yo.length]}function qo(t){return Uo[t%Uo.length]}function Ko(t){let e=0;return(i,s)=>{const n=t.getDatasetMeta(s).controller;n instanceof $n?e=function(t,e){return t.backgroundColor=t.data.map((()=>Xo(e++))),e}(i,e):n instanceof Yn?e=function(t,e){return t.backgroundColor=t.data.map((()=>qo(e++))),e}(i,e):n&&(e=function(t,e){return t.borderColor=Xo(e),t.backgroundColor=qo(e),++e}(i,e))}}function Go(t){let e;for(e in t)if(t[e].borderColor||t[e].backgroundColor)return!0;return!1}var Jo={id:"colors",defaults:{enabled:!0,forceOverride:!1},beforeLayout(t,e,i){if(!i.enabled)return;const{data:{datasets:s},options:n}=t.config,{elements:o}=n,a=Go(s)||(r=n)&&(r.borderColor||r.backgroundColor)||o&&Go(o)||"rgba(0,0,0,0.1)"!==ue.borderColor||"rgba(0,0,0,0.1)"!==ue.backgroundColor;var r;if(!i.forceOverride&&a)return;const l=Ko(t);s.forEach(l)}};function Zo(t){if(t._decimated){const e=t._data;delete t._decimated,delete t._data,Object.defineProperty(t,"data",{configurable:!0,enumerable:!0,writable:!0,value:e})}}function Qo(t){t.data.datasets.forEach((t=>{Zo(t)}))}var ta={id:"decimation",defaults:{algorithm:"min-max",enabled:!1},beforeElementsUpdate:(t,e,i)=>{if(!i.enabled)return void Qo(t);const n=t.width;t.data.datasets.forEach(((e,o)=>{const{_data:a,indexAxis:r}=e,l=t.getDatasetMeta(o),h=a||e.data;if("y"===Pi([r,t.options.indexAxis]))return;if(!l.controller.supportsDecimation)return;const c=t.scales[l.xAxisID];if("linear"!==c.type&&"time"!==c.type)return;if(t.options.parsing)return;let{start:d,count:u}=function(t,e){const i=e.length;let s,n=0;const{iScale:o}=t,{min:a,max:r,minDefined:l,maxDefined:h}=o.getUserBounds();return l&&(n=Z(it(e,o.axis,a).lo,0,i-1)),s=h?Z(it(e,o.axis,r).hi+1,n,i)-n:i-n,{start:n,count:s}}(l,h);if(u<=(i.threshold||4*n))return void Zo(e);let f;switch(s(a)&&(e._data=h,delete e.data,Object.defineProperty(e,"data",{configurable:!0,enumerable:!0,get:function(){return this._decimated},set:function(t){this._data=t}})),i.algorithm){case"lttb":f=function(t,e,i,s,n){const o=n.samples||s;if(o>=i)return t.slice(e,e+i);const a=[],r=(i-2)/(o-2);let l=0;const h=e+i-1;let c,d,u,f,g,p=e;for(a[l++]=t[p],c=0;c<o-2;c++){let s,n=0,o=0;const h=Math.floor((c+1)*r)+1+e,m=Math.min(Math.floor((c+2)*r)+1,i)+e,x=m-h;for(s=h;s<m;s++)n+=t[s].x,o+=t[s].y;n/=x,o/=x;const b=Math.floor(c*r)+1+e,_=Math.min(Math.floor((c+1)*r)+1,i)+e,{x:y,y:v}=t[p];for(u=f=-1,s=b;s<_;s++)f=.5*Math.abs((y-n)*(t[s].y-v)-(y-t[s].x)*(o-v)),f>u&&(u=f,d=t[s],g=s);a[l++]=d,p=g}return a[l++]=t[h],a}(h,d,u,n,i);break;case"min-max":f=function(t,e,i,n){let o,a,r,l,h,c,d,u,f,g,p=0,m=0;const x=[],b=e+i-1,_=t[e].x,y=t[b].x-_;for(o=e;o<e+i;++o){a=t[o],r=(a.x-_)/y*n,l=a.y;const e=0|r;if(e===h)l<f?(f=l,c=o):l>g&&(g=l,d=o),p=(m*p+a.x)/++m;else{const i=o-1;if(!s(c)&&!s(d)){const e=Math.min(c,d),s=Math.max(c,d);e!==u&&e!==i&&x.push({...t[e],x:p}),s!==u&&s!==i&&x.push({...t[s],x:p})}o>0&&i!==u&&x.push(t[i]),x.push(a),h=e,m=0,f=g=l,c=d=u=o}}return x}(h,d,u,n);break;default:throw new Error(`Unsupported decimation algorithm '${i.algorithm}'`)}e._decimated=f}))},destroy(t){Qo(t)}};function ea(t,e,i,s){if(s)return;let n=e[t],o=i[t];return"angle"===t&&(n=G(n),o=G(o)),{property:t,start:n,end:o}}function ia(t,e,i){for(;e>t;e--){const t=i[e];if(!isNaN(t.x)&&!isNaN(t.y))break}return e}function sa(t,e,i,s){return t&&e?s(t[i],e[i]):t?t[i]:e?e[i]:0}function na(t,e){let i=[],s=!1;return n(t)?(s=!0,i=t):i=function(t,e){const{x:i=null,y:s=null}=t||{},n=e.points,o=[];return e.segments.forEach((({start:t,end:e})=>{e=ia(t,e,n);const a=n[t],r=n[e];null!==s?(o.push({x:a.x,y:s}),o.push({x:r.x,y:s})):null!==i&&(o.push({x:i,y:a.y}),o.push({x:i,y:r.y}))})),o}(t,e),i.length?new oo({points:i,options:{tension:0},_loop:s,_fullLoop:s}):null}function oa(t){return t&&!1!==t.fill}function aa(t,e,i){let s=t[e].fill;const n=[e];let o;if(!i)return s;for(;!1!==s&&-1===n.indexOf(s);){if(!a(s))return s;if(o=t[s],!o)return!1;if(o.visible)return s;n.push(s),s=o.fill}return!1}function ra(t,e,i){const s=function(t){const e=t.options,i=e.fill;let s=l(i&&i.target,i);void 0===s&&(s=!!e.backgroundColor);if(!1===s||null===s)return!1;if(!0===s)return"origin";return s}(t);if(o(s))return!isNaN(s.value)&&s;let n=parseFloat(s);return a(n)&&Math.floor(n)===n?function(t,e,i,s){"-"!==t&&"+"!==t||(i=e+i);if(i===e||i<0||i>=s)return!1;return i}(s[0],e,n,i):["origin","start","end","stack","shape"].indexOf(s)>=0&&s}function la(t,e,i){const s=[];for(let n=0;n<i.length;n++){const o=i[n],{first:a,last:r,point:l}=ha(o,e,"x");if(!(!l||a&&r))if(a)s.unshift(l);else if(t.push(l),!r)break}t.push(...s)}function ha(t,e,i){const s=t.interpolate(e,i);if(!s)return{};const n=s[i],o=t.segments,a=t.points;let r=!1,l=!1;for(let t=0;t<o.length;t++){const e=o[t],s=a[e.start][i],h=a[e.end][i];if(tt(n,s,h)){r=n===s,l=n===h;break}}return{first:r,last:l,point:s}}class ca{constructor(t){this.x=t.x,this.y=t.y,this.radius=t.radius}pathSegment(t,e,i){const{x:s,y:n,radius:o}=this;return e=e||{start:0,end:O},t.arc(s,n,o,e.end,e.start,!0),!i.bounds}interpolate(t){const{x:e,y:i,radius:s}=this,n=t.angle;return{x:e+Math.cos(n)*s,y:i+Math.sin(n)*s,angle:n}}}function da(t){const{chart:e,fill:i,line:s}=t;if(a(i))return function(t,e){const i=t.getDatasetMeta(e),s=i&&t.isDatasetVisible(e);return s?i.dataset:null}(e,i);if("stack"===i)return function(t){const{scale:e,index:i,line:s}=t,n=[],o=s.segments,a=s.points,r=function(t,e){const i=[],s=t.getMatchingVisibleMetas("line");for(let t=0;t<s.length;t++){const n=s[t];if(n.index===e)break;n.hidden||i.unshift(n.dataset)}return i}(e,i);r.push(na({x:null,y:e.bottom},s));for(let t=0;t<o.length;t++){const e=o[t];for(let t=e.start;t<=e.end;t++)la(n,a[t],r)}return new oo({points:n,options:{}})}(t);if("shape"===i)return!0;const n=function(t){const e=t.scale||{};if(e.getPointPositionForValue)return function(t){const{scale:e,fill:i}=t,s=e.options,n=e.getLabels().length,a=s.reverse?e.max:e.min,r=function(t,e,i){let s;return s="start"===t?i:"end"===t?e.options.reverse?e.min:e.max:o(t)?t.value:e.getBaseValue(),s}(i,e,a),l=[];if(s.grid.circular){const t=e.getPointPositionForValue(0,a);return new ca({x:t.x,y:t.y,radius:e.getDistanceFromCenterForValue(r)})}for(let t=0;t<n;++t)l.push(e.getPointPositionForValue(t,r));return l}(t);return function(t){const{scale:e={},fill:i}=t,s=function(t,e){let i=null;return"start"===t?i=e.bottom:"end"===t?i=e.top:o(t)?i=e.getPixelForValue(t.value):e.getBasePixel&&(i=e.getBasePixel()),i}(i,e);if(a(s)){const t=e.isHorizontal();return{x:t?s:null,y:t?null:s}}return null}(t)}(t);return n instanceof ca?n:na(n,s)}function ua(t,e,i){const s=da(e),{chart:n,index:o,line:a,scale:r,axis:l}=e,h=a.options,c=h.fill,d=h.backgroundColor,{above:u=d,below:f=d}=c||{},g=n.getDatasetMeta(o),p=Ni(n,g);s&&a.points.length&&(Ie(t,i),function(t,e){const{line:i,target:s,above:n,below:o,area:a,scale:r,clip:l}=e,h=i._loop?"angle":e.axis;t.save();let c=o;o!==n&&("x"===h?(fa(t,s,a.top),pa(t,{line:i,target:s,color:n,scale:r,property:h,clip:l}),t.restore(),t.save(),fa(t,s,a.bottom)):"y"===h&&(ga(t,s,a.left),pa(t,{line:i,target:s,color:o,scale:r,property:h,clip:l}),t.restore(),t.save(),ga(t,s,a.right),c=n));pa(t,{line:i,target:s,color:c,scale:r,property:h,clip:l}),t.restore()}(t,{line:a,target:s,above:u,below:f,area:i,scale:r,axis:l,clip:p}),ze(t))}function fa(t,e,i){const{segments:s,points:n}=e;let o=!0,a=!1;t.beginPath();for(const r of s){const{start:s,end:l}=r,h=n[s],c=n[ia(s,l,n)];o?(t.moveTo(h.x,h.y),o=!1):(t.lineTo(h.x,i),t.lineTo(h.x,h.y)),a=!!e.pathSegment(t,r,{move:a}),a?t.closePath():t.lineTo(c.x,i)}t.lineTo(e.first().x,i),t.closePath(),t.clip()}function ga(t,e,i){const{segments:s,points:n}=e;let o=!0,a=!1;t.beginPath();for(const r of s){const{start:s,end:l}=r,h=n[s],c=n[ia(s,l,n)];o?(t.moveTo(h.x,h.y),o=!1):(t.lineTo(i,h.y),t.lineTo(h.x,h.y)),a=!!e.pathSegment(t,r,{move:a}),a?t.closePath():t.lineTo(i,c.y)}t.lineTo(i,e.first().y),t.closePath(),t.clip()}function pa(t,e){const{line:i,target:s,property:n,color:o,scale:a,clip:r}=e,l=function(t,e,i){const s=t.segments,n=t.points,o=e.points,a=[];for(const t of s){let{start:s,end:r}=t;r=ia(s,r,n);const l=ea(i,n[s],n[r],t.loop);if(!e.segments){a.push({source:t,target:l,start:n[s],end:n[r]});continue}const h=Ii(e,l);for(const e of h){const s=ea(i,o[e.start],o[e.end],e.loop),r=Ri(t,n,s);for(const t of r)a.push({source:t,target:e,start:{[i]:sa(l,s,"start",Math.max)},end:{[i]:sa(l,s,"end",Math.min)}})}}return a}(i,s,n);for(const{source:e,target:h,start:c,end:d}of l){const{style:{backgroundColor:l=o}={}}=e,u=!0!==s;t.save(),t.fillStyle=l,ma(t,a,r,u&&ea(n,c,d)),t.beginPath();const f=!!i.pathSegment(t,e);let g;if(u){f?t.closePath():xa(t,s,d,n);const e=!!s.pathSegment(t,h,{move:f,reverse:!0});g=f&&e,g||xa(t,s,c,n)}t.closePath(),t.fill(g?"evenodd":"nonzero"),t.restore()}}function ma(t,e,i,s){const n=e.chart.chartArea,{property:o,start:a,end:r}=s||{};if("x"===o||"y"===o){let e,s,l,h;"x"===o?(e=a,s=n.top,l=r,h=n.bottom):(e=n.left,s=a,l=n.right,h=r),t.beginPath(),i&&(e=Math.max(e,i.left),l=Math.min(l,i.right),s=Math.max(s,i.top),h=Math.min(h,i.bottom)),t.rect(e,s,l-e,h-s),t.clip()}}function xa(t,e,i,s){const n=e.interpolate(i,s);n&&t.lineTo(n.x,n.y)}var ba={id:"filler",afterDatasetsUpdate(t,e,i){const s=(t.data.datasets||[]).length,n=[];let o,a,r,l;for(a=0;a<s;++a)o=t.getDatasetMeta(a),r=o.dataset,l=null,r&&r.options&&r instanceof oo&&(l={visible:t.isDatasetVisible(a),index:a,fill:ra(r,a,s),chart:t,axis:o.controller.options.indexAxis,scale:o.vScale,line:r}),o.$filler=l,n.push(l);for(a=0;a<s;++a)l=n[a],l&&!1!==l.fill&&(l.fill=aa(n,a,i.propagate))},beforeDraw(t,e,i){const s="beforeDraw"===i.drawTime,n=t.getSortedVisibleDatasetMetas(),o=t.chartArea;for(let e=n.length-1;e>=0;--e){const i=n[e].$filler;i&&(i.line.updateControlPoints(o,i.axis),s&&i.fill&&ua(t.ctx,i,o))}},beforeDatasetsDraw(t,e,i){if("beforeDatasetsDraw"!==i.drawTime)return;const s=t.getSortedVisibleDatasetMetas();for(let e=s.length-1;e>=0;--e){const i=s[e].$filler;oa(i)&&ua(t.ctx,i,t.chartArea)}},beforeDatasetDraw(t,e,i){const s=e.meta.$filler;oa(s)&&"beforeDatasetDraw"===i.drawTime&&ua(t.ctx,s,t.chartArea)},defaults:{propagate:!0,drawTime:"beforeDatasetDraw"}};const _a=(t,e)=>{let{boxHeight:i=e,boxWidth:s=e}=t;return t.usePointStyle&&(i=Math.min(i,e),s=t.pointStyleWidth||Math.min(s,e)),{boxWidth:s,boxHeight:i,itemHeight:Math.max(e,i)}};class ya extends $s{constructor(t){super(),this._added=!1,this.legendHitBoxes=[],this._hoveredItem=null,this.doughnutMode=!1,this.chart=t.chart,this.options=t.options,this.ctx=t.ctx,this.legendItems=void 0,this.columnSizes=void 0,this.lineWidths=void 0,this.maxHeight=void 0,this.maxWidth=void 0,this.top=void 0,this.bottom=void 0,this.left=void 0,this.right=void 0,this.height=void 0,this.width=void 0,this._margins=void 0,this.position=void 0,this.weight=void 0,this.fullSize=void 0}update(t,e,i){this.maxWidth=t,this.maxHeight=e,this._margins=i,this.setDimensions(),this.buildLabels(),this.fit()}setDimensions(){this.isHorizontal()?(this.width=this.maxWidth,this.left=this._margins.left,this.right=this.width):(this.height=this.maxHeight,this.top=this._margins.top,this.bottom=this.height)}buildLabels(){const t=this.options.labels||{};let e=d(t.generateLabels,[this.chart],this)||[];t.filter&&(e=e.filter((e=>t.filter(e,this.chart.data)))),t.sort&&(e=e.sort(((e,i)=>t.sort(e,i,this.chart.data)))),this.options.reverse&&e.reverse(),this.legendItems=e}fit(){const{options:t,ctx:e}=this;if(!t.display)return void(this.width=this.height=0);const i=t.labels,s=Si(i.font),n=s.size,o=this._computeTitleHeight(),{boxWidth:a,itemHeight:r}=_a(i,n);let l,h;e.font=s.string,this.isHorizontal()?(l=this.maxWidth,h=this._fitRows(o,n,a,r)+10):(h=this.maxHeight,l=this._fitCols(o,s,a,r)+10),this.width=Math.min(l,t.maxWidth||this.maxWidth),this.height=Math.min(h,t.maxHeight||this.maxHeight)}_fitRows(t,e,i,s){const{ctx:n,maxWidth:o,options:{labels:{padding:a}}}=this,r=this.legendHitBoxes=[],l=this.lineWidths=[0],h=s+a;let c=t;n.textAlign="left",n.textBaseline="middle";let d=-1,u=-h;return this.legendItems.forEach(((t,f)=>{const g=i+e/2+n.measureText(t.text).width;(0===f||l[l.length-1]+g+2*a>o)&&(c+=h,l[l.length-(f>0?0:1)]=0,u+=h,d++),r[f]={left:0,top:u,row:d,width:g,height:s},l[l.length-1]+=g+a})),c}_fitCols(t,e,i,s){const{ctx:n,maxHeight:o,options:{labels:{padding:a}}}=this,r=this.legendHitBoxes=[],l=this.columnSizes=[],h=o-t;let c=a,d=0,u=0,f=0,g=0;return this.legendItems.forEach(((t,o)=>{const{itemWidth:p,itemHeight:m}=function(t,e,i,s,n){const o=function(t,e,i,s){let n=t.text;n&&"string"!=typeof n&&(n=n.reduce(((t,e)=>t.length>e.length?t:e)));return e+i.size/2+s.measureText(n).width}(s,t,e,i),a=function(t,e,i){let s=t;"string"!=typeof e.text&&(s=va(e,i));return s}(n,s,e.lineHeight);return{itemWidth:o,itemHeight:a}}(i,e,n,t,s);o>0&&u+m+2*a>h&&(c+=d+a,l.push({width:d,height:u}),f+=d+a,g++,d=u=0),r[o]={left:f,top:u,col:g,width:p,height:m},d=Math.max(d,p),u+=m+a})),c+=d,l.push({width:d,height:u}),c}adjustHitBoxes(){if(!this.options.display)return;const t=this._computeTitleHeight(),{legendHitBoxes:e,options:{align:i,labels:{padding:s},rtl:n}}=this,o=Oi(n,this.left,this.width);if(this.isHorizontal()){let n=0,a=ft(i,this.left+s,this.right-this.lineWidths[n]);for(const r of e)n!==r.row&&(n=r.row,a=ft(i,this.left+s,this.right-this.lineWidths[n])),r.top+=this.top+t+s,r.left=o.leftForLtr(o.x(a),r.width),a+=r.width+s}else{let n=0,a=ft(i,this.top+t+s,this.bottom-this.columnSizes[n].height);for(const r of e)r.col!==n&&(n=r.col,a=ft(i,this.top+t+s,this.bottom-this.columnSizes[n].height)),r.top=a,r.left+=this.left+s,r.left=o.leftForLtr(o.x(r.left),r.width),a+=r.height+s}}isHorizontal(){return"top"===this.options.position||"bottom"===this.options.position}draw(){if(this.options.display){const t=this.ctx;Ie(t,this),this._draw(),ze(t)}}_draw(){const{options:t,columnSizes:e,lineWidths:i,ctx:s}=this,{align:n,labels:o}=t,a=ue.color,r=Oi(t.rtl,this.left,this.width),h=Si(o.font),{padding:c}=o,d=h.size,u=d/2;let f;this.drawTitle(),s.textAlign=r.textAlign("left"),s.textBaseline="middle",s.lineWidth=.5,s.font=h.string;const{boxWidth:g,boxHeight:p,itemHeight:m}=_a(o,d),x=this.isHorizontal(),b=this._computeTitleHeight();f=x?{x:ft(n,this.left+c,this.right-i[0]),y:this.top+c+b,line:0}:{x:this.left+c,y:ft(n,this.top+b+c,this.bottom-e[0].height),line:0},Ai(this.ctx,t.textDirection);const _=m+c;this.legendItems.forEach(((y,v)=>{s.strokeStyle=y.fontColor,s.fillStyle=y.fontColor;const M=s.measureText(y.text).width,w=r.textAlign(y.textAlign||(y.textAlign=o.textAlign)),k=g+u+M;let S=f.x,P=f.y;r.setWidth(this.width),x?v>0&&S+k+c>this.right&&(P=f.y+=_,f.line++,S=f.x=ft(n,this.left+c,this.right-i[f.line])):v>0&&P+_>this.bottom&&(S=f.x=S+e[f.line].width+c,f.line++,P=f.y=ft(n,this.top+b+c,this.bottom-e[f.line].height));if(function(t,e,i){if(isNaN(g)||g<=0||isNaN(p)||p<0)return;s.save();const n=l(i.lineWidth,1);if(s.fillStyle=l(i.fillStyle,a),s.lineCap=l(i.lineCap,"butt"),s.lineDashOffset=l(i.lineDashOffset,0),s.lineJoin=l(i.lineJoin,"miter"),s.lineWidth=n,s.strokeStyle=l(i.strokeStyle,a),s.setLineDash(l(i.lineDash,[])),o.usePointStyle){const a={radius:p*Math.SQRT2/2,pointStyle:i.pointStyle,rotation:i.rotation,borderWidth:n},l=r.xPlus(t,g/2);Ee(s,a,l,e+u,o.pointStyleWidth&&g)}else{const o=e+Math.max((d-p)/2,0),a=r.leftForLtr(t,g),l=wi(i.borderRadius);s.beginPath(),Object.values(l).some((t=>0!==t))?He(s,{x:a,y:o,w:g,h:p,radius:l}):s.rect(a,o,g,p),s.fill(),0!==n&&s.stroke()}s.restore()}(r.x(S),P,y),S=gt(w,S+g+u,x?S+k:this.right,t.rtl),function(t,e,i){Ne(s,i.text,t,e+m/2,h,{strikethrough:i.hidden,textAlign:r.textAlign(i.textAlign)})}(r.x(S),P,y),x)f.x+=k+c;else if("string"!=typeof y.text){const t=h.lineHeight;f.y+=va(y,t)+c}else f.y+=_})),Ti(this.ctx,t.textDirection)}drawTitle(){const t=this.options,e=t.title,i=Si(e.font),s=ki(e.padding);if(!e.display)return;const n=Oi(t.rtl,this.left,this.width),o=this.ctx,a=e.position,r=i.size/2,l=s.top+r;let h,c=this.left,d=this.width;if(this.isHorizontal())d=Math.max(...this.lineWidths),h=this.top+l,c=ft(t.align,c,this.right-d);else{const e=this.columnSizes.reduce(((t,e)=>Math.max(t,e.height)),0);h=l+ft(t.align,this.top,this.bottom-e-t.labels.padding-this._computeTitleHeight())}const u=ft(a,c,c+d);o.textAlign=n.textAlign(ut(a)),o.textBaseline="middle",o.strokeStyle=e.color,o.fillStyle=e.color,o.font=i.string,Ne(o,e.text,u,h,i)}_computeTitleHeight(){const t=this.options.title,e=Si(t.font),i=ki(t.padding);return t.display?e.lineHeight+i.height:0}_getLegendItemAt(t,e){let i,s,n;if(tt(t,this.left,this.right)&&tt(e,this.top,this.bottom))for(n=this.legendHitBoxes,i=0;i<n.length;++i)if(s=n[i],tt(t,s.left,s.left+s.width)&&tt(e,s.top,s.top+s.height))return this.legendItems[i];return null}handleEvent(t){const e=this.options;if(!function(t,e){if(("mousemove"===t||"mouseout"===t)&&(e.onHover||e.onLeave))return!0;if(e.onClick&&("click"===t||"mouseup"===t))return!0;return!1}(t.type,e))return;const i=this._getLegendItemAt(t.x,t.y);if("mousemove"===t.type||"mouseout"===t.type){const o=this._hoveredItem,a=(n=i,null!==(s=o)&&null!==n&&s.datasetIndex===n.datasetIndex&&s.index===n.index);o&&!a&&d(e.onLeave,[t,o,this],this),this._hoveredItem=i,i&&!a&&d(e.onHover,[t,i,this],this)}else i&&d(e.onClick,[t,i,this],this);var s,n}}function va(t,e){return e*(t.text?t.text.length:0)}var Ma={id:"legend",_element:ya,start(t,e,i){const s=t.legend=new ya({ctx:t.ctx,options:i,chart:t});ls.configure(t,s,i),ls.addBox(t,s)},stop(t){ls.removeBox(t,t.legend),delete t.legend},beforeUpdate(t,e,i){const s=t.legend;ls.configure(t,s,i),s.options=i},afterUpdate(t){const e=t.legend;e.buildLabels(),e.adjustHitBoxes()},afterEvent(t,e){e.replay||t.legend.handleEvent(e.event)},defaults:{display:!0,position:"top",align:"center",fullSize:!0,reverse:!1,weight:1e3,onClick(t,e,i){const s=e.datasetIndex,n=i.chart;n.isDatasetVisible(s)?(n.hide(s),e.hidden=!0):(n.show(s),e.hidden=!1)},onHover:null,onLeave:null,labels:{color:t=>t.chart.options.color,boxWidth:40,padding:10,generateLabels(t){const e=t.data.datasets,{labels:{usePointStyle:i,pointStyle:s,textAlign:n,color:o,useBorderRadius:a,borderRadius:r}}=t.legend.options;return t._getSortedDatasetMetas().map((t=>{const l=t.controller.getStyle(i?0:void 0),h=ki(l.borderWidth);return{text:e[t.index].label,fillStyle:l.backgroundColor,fontColor:o,hidden:!t.visible,lineCap:l.borderCapStyle,lineDash:l.borderDash,lineDashOffset:l.borderDashOffset,lineJoin:l.borderJoinStyle,lineWidth:(h.width+h.height)/4,strokeStyle:l.borderColor,pointStyle:s||l.pointStyle,rotation:l.rotation,textAlign:n||l.textAlign,borderRadius:a&&(r||l.borderRadius),datasetIndex:t.index}}),this)}},title:{color:t=>t.chart.options.color,display:!1,position:"center",text:""}},descriptors:{_scriptable:t=>!t.startsWith("on"),labels:{_scriptable:t=>!["generateLabels","filter","sort"].includes(t)}}};class wa extends $s{constructor(t){super(),this.chart=t.chart,this.options=t.options,this.ctx=t.ctx,this._padding=void 0,this.top=void 0,this.bottom=void 0,this.left=void 0,this.right=void 0,this.width=void 0,this.height=void 0,this.position=void 0,this.weight=void 0,this.fullSize=void 0}update(t,e){const i=this.options;if(this.left=0,this.top=0,!i.display)return void(this.width=this.height=this.right=this.bottom=0);this.width=this.right=t,this.height=this.bottom=e;const s=n(i.text)?i.text.length:1;this._padding=ki(i.padding);const o=s*Si(i.font).lineHeight+this._padding.height;this.isHorizontal()?this.height=o:this.width=o}isHorizontal(){const t=this.options.position;return"top"===t||"bottom"===t}_drawArgs(t){const{top:e,left:i,bottom:s,right:n,options:o}=this,a=o.align;let r,l,h,c=0;return this.isHorizontal()?(l=ft(a,i,n),h=e+t,r=n-i):("left"===o.position?(l=i+t,h=ft(a,s,e),c=-.5*C):(l=n-t,h=ft(a,e,s),c=.5*C),r=s-e),{titleX:l,titleY:h,maxWidth:r,rotation:c}}draw(){const t=this.ctx,e=this.options;if(!e.display)return;const i=Si(e.font),s=i.lineHeight/2+this._padding.top,{titleX:n,titleY:o,maxWidth:a,rotation:r}=this._drawArgs(s);Ne(t,e.text,0,0,i,{color:e.color,maxWidth:a,rotation:r,textAlign:ut(e.align),textBaseline:"middle",translation:[n,o]})}}var ka={id:"title",_element:wa,start(t,e,i){!function(t,e){const i=new wa({ctx:t.ctx,options:e,chart:t});ls.configure(t,i,e),ls.addBox(t,i),t.titleBlock=i}(t,i)},stop(t){const e=t.titleBlock;ls.removeBox(t,e),delete t.titleBlock},beforeUpdate(t,e,i){const s=t.titleBlock;ls.configure(t,s,i),s.options=i},defaults:{align:"center",display:!1,font:{weight:"bold"},fullSize:!0,padding:10,position:"top",text:"",weight:2e3},defaultRoutes:{color:"color"},descriptors:{_scriptable:!0,_indexable:!1}};const Sa=new WeakMap;var Pa={id:"subtitle",start(t,e,i){const s=new wa({ctx:t.ctx,options:i,chart:t});ls.configure(t,s,i),ls.addBox(t,s),Sa.set(t,s)},stop(t){ls.removeBox(t,Sa.get(t)),Sa.delete(t)},beforeUpdate(t,e,i){const s=Sa.get(t);ls.configure(t,s,i),s.options=i},defaults:{align:"center",display:!1,font:{weight:"normal"},fullSize:!0,padding:0,position:"top",text:"",weight:1500},defaultRoutes:{color:"color"},descriptors:{_scriptable:!0,_indexable:!1}};const Da={average(t){if(!t.length)return!1;let e,i,s=new Set,n=0,o=0;for(e=0,i=t.length;e<i;++e){const i=t[e].element;if(i&&i.hasValue()){const t=i.tooltipPosition();s.add(t.x),n+=t.y,++o}}if(0===o||0===s.size)return!1;return{x:[...s].reduce(((t,e)=>t+e))/s.size,y:n/o}},nearest(t,e){if(!t.length)return!1;let i,s,n,o=e.x,a=e.y,r=Number.POSITIVE_INFINITY;for(i=0,s=t.length;i<s;++i){const s=t[i].element;if(s&&s.hasValue()){const t=q(e,s.getCenterPoint());t<r&&(r=t,n=s)}}if(n){const t=n.tooltipPosition();o=t.x,a=t.y}return{x:o,y:a}}};function Ca(t,e){return e&&(n(e)?Array.prototype.push.apply(t,e):t.push(e)),t}function Oa(t){return("string"==typeof t||t instanceof String)&&t.indexOf("\n")>-1?t.split("\n"):t}function Aa(t,e){const{element:i,datasetIndex:s,index:n}=e,o=t.getDatasetMeta(s).controller,{label:a,value:r}=o.getLabelAndValue(n);return{chart:t,label:a,parsed:o.getParsed(n),raw:t.data.datasets[s].data[n],formattedValue:r,dataset:o.getDataset(),dataIndex:n,datasetIndex:s,element:i}}function Ta(t,e){const i=t.chart.ctx,{body:s,footer:n,title:o}=t,{boxWidth:a,boxHeight:r}=e,l=Si(e.bodyFont),h=Si(e.titleFont),c=Si(e.footerFont),d=o.length,f=n.length,g=s.length,p=ki(e.padding);let m=p.height,x=0,b=s.reduce(((t,e)=>t+e.before.length+e.lines.length+e.after.length),0);if(b+=t.beforeBody.length+t.afterBody.length,d&&(m+=d*h.lineHeight+(d-1)*e.titleSpacing+e.titleMarginBottom),b){m+=g*(e.displayColors?Math.max(r,l.lineHeight):l.lineHeight)+(b-g)*l.lineHeight+(b-1)*e.bodySpacing}f&&(m+=e.footerMarginTop+f*c.lineHeight+(f-1)*e.footerSpacing);let _=0;const y=function(t){x=Math.max(x,i.measureText(t).width+_)};return i.save(),i.font=h.string,u(t.title,y),i.font=l.string,u(t.beforeBody.concat(t.afterBody),y),_=e.displayColors?a+2+e.boxPadding:0,u(s,(t=>{u(t.before,y),u(t.lines,y),u(t.after,y)})),_=0,i.font=c.string,u(t.footer,y),i.restore(),x+=p.width,{width:x,height:m}}function La(t,e,i,s){const{x:n,width:o}=i,{width:a,chartArea:{left:r,right:l}}=t;let h="center";return"center"===s?h=n<=(r+l)/2?"left":"right":n<=o/2?h="left":n>=a-o/2&&(h="right"),function(t,e,i,s){const{x:n,width:o}=s,a=i.caretSize+i.caretPadding;return"left"===t&&n+o+a>e.width||"right"===t&&n-o-a<0||void 0}(h,t,e,i)&&(h="center"),h}function Ea(t,e,i){const s=i.yAlign||e.yAlign||function(t,e){const{y:i,height:s}=e;return i<s/2?"top":i>t.height-s/2?"bottom":"center"}(t,i);return{xAlign:i.xAlign||e.xAlign||La(t,e,i,s),yAlign:s}}function Ra(t,e,i,s){const{caretSize:n,caretPadding:o,cornerRadius:a}=t,{xAlign:r,yAlign:l}=i,h=n+o,{topLeft:c,topRight:d,bottomLeft:u,bottomRight:f}=wi(a);let g=function(t,e){let{x:i,width:s}=t;return"right"===e?i-=s:"center"===e&&(i-=s/2),i}(e,r);const p=function(t,e,i){let{y:s,height:n}=t;return"top"===e?s+=i:s-="bottom"===e?n+i:n/2,s}(e,l,h);return"center"===l?"left"===r?g+=h:"right"===r&&(g-=h):"left"===r?g-=Math.max(c,u)+n:"right"===r&&(g+=Math.max(d,f)+n),{x:Z(g,0,s.width-e.width),y:Z(p,0,s.height-e.height)}}function Ia(t,e,i){const s=ki(i.padding);return"center"===e?t.x+t.width/2:"right"===e?t.x+t.width-s.right:t.x+s.left}function za(t){return Ca([],Oa(t))}function Fa(t,e){const i=e&&e.dataset&&e.dataset.tooltip&&e.dataset.tooltip.callbacks;return i?t.override(i):t}const Va={beforeTitle:e,title(t){if(t.length>0){const e=t[0],i=e.chart.data.labels,s=i?i.length:0;if(this&&this.options&&"dataset"===this.options.mode)return e.dataset.label||"";if(e.label)return e.label;if(s>0&&e.dataIndex<s)return i[e.dataIndex]}return""},afterTitle:e,beforeBody:e,beforeLabel:e,label(t){if(this&&this.options&&"dataset"===this.options.mode)return t.label+": "+t.formattedValue||t.formattedValue;let e=t.dataset.label||"";e&&(e+=": ");const i=t.formattedValue;return s(i)||(e+=i),e},labelColor(t){const e=t.chart.getDatasetMeta(t.datasetIndex).controller.getStyle(t.dataIndex);return{borderColor:e.borderColor,backgroundColor:e.backgroundColor,borderWidth:e.borderWidth,borderDash:e.borderDash,borderDashOffset:e.borderDashOffset,borderRadius:0}},labelTextColor(){return this.options.bodyColor},labelPointStyle(t){const e=t.chart.getDatasetMeta(t.datasetIndex).controller.getStyle(t.dataIndex);return{pointStyle:e.pointStyle,rotation:e.rotation}},afterLabel:e,afterBody:e,beforeFooter:e,footer:e,afterFooter:e};function Ba(t,e,i,s){const n=t[e].call(i,s);return void 0===n?Va[e].call(i,s):n}class Wa extends $s{static positioners=Da;constructor(t){super(),this.opacity=0,this._active=[],this._eventPosition=void 0,this._size=void 0,this._cachedAnimations=void 0,this._tooltipItems=[],this.$animations=void 0,this.$context=void 0,this.chart=t.chart,this.options=t.options,this.dataPoints=void 0,this.title=void 0,this.beforeBody=void 0,this.body=void 0,this.afterBody=void 0,this.footer=void 0,this.xAlign=void 0,this.yAlign=void 0,this.x=void 0,this.y=void 0,this.height=void 0,this.width=void 0,this.caretX=void 0,this.caretY=void 0,this.labelColors=void 0,this.labelPointStyles=void 0,this.labelTextColors=void 0}initialize(t){this.options=t,this._cachedAnimations=void 0,this.$context=void 0}_resolveAnimations(){const t=this._cachedAnimations;if(t)return t;const e=this.chart,i=this.options.setContext(this.getContext()),s=i.enabled&&e.options.animation&&i.animations,n=new Ts(this.chart,s);return s._cacheable&&(this._cachedAnimations=Object.freeze(n)),n}getContext(){return this.$context||(this.$context=(t=this.chart.getContext(),e=this,i=this._tooltipItems,Ci(t,{tooltip:e,tooltipItems:i,type:"tooltip"})));var t,e,i}getTitle(t,e){const{callbacks:i}=e,s=Ba(i,"beforeTitle",this,t),n=Ba(i,"title",this,t),o=Ba(i,"afterTitle",this,t);let a=[];return a=Ca(a,Oa(s)),a=Ca(a,Oa(n)),a=Ca(a,Oa(o)),a}getBeforeBody(t,e){return za(Ba(e.callbacks,"beforeBody",this,t))}getBody(t,e){const{callbacks:i}=e,s=[];return u(t,(t=>{const e={before:[],lines:[],after:[]},n=Fa(i,t);Ca(e.before,Oa(Ba(n,"beforeLabel",this,t))),Ca(e.lines,Ba(n,"label",this,t)),Ca(e.after,Oa(Ba(n,"afterLabel",this,t))),s.push(e)})),s}getAfterBody(t,e){return za(Ba(e.callbacks,"afterBody",this,t))}getFooter(t,e){const{callbacks:i}=e,s=Ba(i,"beforeFooter",this,t),n=Ba(i,"footer",this,t),o=Ba(i,"afterFooter",this,t);let a=[];return a=Ca(a,Oa(s)),a=Ca(a,Oa(n)),a=Ca(a,Oa(o)),a}_createItems(t){const e=this._active,i=this.chart.data,s=[],n=[],o=[];let a,r,l=[];for(a=0,r=e.length;a<r;++a)l.push(Aa(this.chart,e[a]));return t.filter&&(l=l.filter(((e,s,n)=>t.filter(e,s,n,i)))),t.itemSort&&(l=l.sort(((e,s)=>t.itemSort(e,s,i)))),u(l,(e=>{const i=Fa(t.callbacks,e);s.push(Ba(i,"labelColor",this,e)),n.push(Ba(i,"labelPointStyle",this,e)),o.push(Ba(i,"labelTextColor",this,e))})),this.labelColors=s,this.labelPointStyles=n,this.labelTextColors=o,this.dataPoints=l,l}update(t,e){const i=this.options.setContext(this.getContext()),s=this._active;let n,o=[];if(s.length){const t=Da[i.position].call(this,s,this._eventPosition);o=this._createItems(i),this.title=this.getTitle(o,i),this.beforeBody=this.getBeforeBody(o,i),this.body=this.getBody(o,i),this.afterBody=this.getAfterBody(o,i),this.footer=this.getFooter(o,i);const e=this._size=Ta(this,i),a=Object.assign({},t,e),r=Ea(this.chart,i,a),l=Ra(i,a,r,this.chart);this.xAlign=r.xAlign,this.yAlign=r.yAlign,n={opacity:1,x:l.x,y:l.y,width:e.width,height:e.height,caretX:t.x,caretY:t.y}}else 0!==this.opacity&&(n={opacity:0});this._tooltipItems=o,this.$context=void 0,n&&this._resolveAnimations().update(this,n),t&&i.external&&i.external.call(this,{chart:this.chart,tooltip:this,replay:e})}drawCaret(t,e,i,s){const n=this.getCaretPosition(t,i,s);e.lineTo(n.x1,n.y1),e.lineTo(n.x2,n.y2),e.lineTo(n.x3,n.y3)}getCaretPosition(t,e,i){const{xAlign:s,yAlign:n}=this,{caretSize:o,cornerRadius:a}=i,{topLeft:r,topRight:l,bottomLeft:h,bottomRight:c}=wi(a),{x:d,y:u}=t,{width:f,height:g}=e;let p,m,x,b,_,y;return"center"===n?(_=u+g/2,"left"===s?(p=d,m=p-o,b=_+o,y=_-o):(p=d+f,m=p+o,b=_-o,y=_+o),x=p):(m="left"===s?d+Math.max(r,h)+o:"right"===s?d+f-Math.max(l,c)-o:this.caretX,"top"===n?(b=u,_=b-o,p=m-o,x=m+o):(b=u+g,_=b+o,p=m+o,x=m-o),y=b),{x1:p,x2:m,x3:x,y1:b,y2:_,y3:y}}drawTitle(t,e,i){const s=this.title,n=s.length;let o,a,r;if(n){const l=Oi(i.rtl,this.x,this.width);for(t.x=Ia(this,i.titleAlign,i),e.textAlign=l.textAlign(i.titleAlign),e.textBaseline="middle",o=Si(i.titleFont),a=i.titleSpacing,e.fillStyle=i.titleColor,e.font=o.string,r=0;r<n;++r)e.fillText(s[r],l.x(t.x),t.y+o.lineHeight/2),t.y+=o.lineHeight+a,r+1===n&&(t.y+=i.titleMarginBottom-a)}}_drawColorBox(t,e,i,s,n){const a=this.labelColors[i],r=this.labelPointStyles[i],{boxHeight:l,boxWidth:h}=n,c=Si(n.bodyFont),d=Ia(this,"left",n),u=s.x(d),f=l<c.lineHeight?(c.lineHeight-l)/2:0,g=e.y+f;if(n.usePointStyle){const e={radius:Math.min(h,l)/2,pointStyle:r.pointStyle,rotation:r.rotation,borderWidth:1},i=s.leftForLtr(u,h)+h/2,o=g+l/2;t.strokeStyle=n.multiKeyBackground,t.fillStyle=n.multiKeyBackground,Le(t,e,i,o),t.strokeStyle=a.borderColor,t.fillStyle=a.backgroundColor,Le(t,e,i,o)}else{t.lineWidth=o(a.borderWidth)?Math.max(...Object.values(a.borderWidth)):a.borderWidth||1,t.strokeStyle=a.borderColor,t.setLineDash(a.borderDash||[]),t.lineDashOffset=a.borderDashOffset||0;const e=s.leftForLtr(u,h),i=s.leftForLtr(s.xPlus(u,1),h-2),r=wi(a.borderRadius);Object.values(r).some((t=>0!==t))?(t.beginPath(),t.fillStyle=n.multiKeyBackground,He(t,{x:e,y:g,w:h,h:l,radius:r}),t.fill(),t.stroke(),t.fillStyle=a.backgroundColor,t.beginPath(),He(t,{x:i,y:g+1,w:h-2,h:l-2,radius:r}),t.fill()):(t.fillStyle=n.multiKeyBackground,t.fillRect(e,g,h,l),t.strokeRect(e,g,h,l),t.fillStyle=a.backgroundColor,t.fillRect(i,g+1,h-2,l-2))}t.fillStyle=this.labelTextColors[i]}drawBody(t,e,i){const{body:s}=this,{bodySpacing:n,bodyAlign:o,displayColors:a,boxHeight:r,boxWidth:l,boxPadding:h}=i,c=Si(i.bodyFont);let d=c.lineHeight,f=0;const g=Oi(i.rtl,this.x,this.width),p=function(i){e.fillText(i,g.x(t.x+f),t.y+d/2),t.y+=d+n},m=g.textAlign(o);let x,b,_,y,v,M,w;for(e.textAlign=o,e.textBaseline="middle",e.font=c.string,t.x=Ia(this,m,i),e.fillStyle=i.bodyColor,u(this.beforeBody,p),f=a&&"right"!==m?"center"===o?l/2+h:l+2+h:0,y=0,M=s.length;y<M;++y){for(x=s[y],b=this.labelTextColors[y],e.fillStyle=b,u(x.before,p),_=x.lines,a&&_.length&&(this._drawColorBox(e,t,y,g,i),d=Math.max(c.lineHeight,r)),v=0,w=_.length;v<w;++v)p(_[v]),d=c.lineHeight;u(x.after,p)}f=0,d=c.lineHeight,u(this.afterBody,p),t.y-=n}drawFooter(t,e,i){const s=this.footer,n=s.length;let o,a;if(n){const r=Oi(i.rtl,this.x,this.width);for(t.x=Ia(this,i.footerAlign,i),t.y+=i.footerMarginTop,e.textAlign=r.textAlign(i.footerAlign),e.textBaseline="middle",o=Si(i.footerFont),e.fillStyle=i.footerColor,e.font=o.string,a=0;a<n;++a)e.fillText(s[a],r.x(t.x),t.y+o.lineHeight/2),t.y+=o.lineHeight+i.footerSpacing}}drawBackground(t,e,i,s){const{xAlign:n,yAlign:o}=this,{x:a,y:r}=t,{width:l,height:h}=i,{topLeft:c,topRight:d,bottomLeft:u,bottomRight:f}=wi(s.cornerRadius);e.fillStyle=s.backgroundColor,e.strokeStyle=s.borderColor,e.lineWidth=s.borderWidth,e.beginPath(),e.moveTo(a+c,r),"top"===o&&this.drawCaret(t,e,i,s),e.lineTo(a+l-d,r),e.quadraticCurveTo(a+l,r,a+l,r+d),"center"===o&&"right"===n&&this.drawCaret(t,e,i,s),e.lineTo(a+l,r+h-f),e.quadraticCurveTo(a+l,r+h,a+l-f,r+h),"bottom"===o&&this.drawCaret(t,e,i,s),e.lineTo(a+u,r+h),e.quadraticCurveTo(a,r+h,a,r+h-u),"center"===o&&"left"===n&&this.drawCaret(t,e,i,s),e.lineTo(a,r+c),e.quadraticCurveTo(a,r,a+c,r),e.closePath(),e.fill(),s.borderWidth>0&&e.stroke()}_updateAnimationTarget(t){const e=this.chart,i=this.$animations,s=i&&i.x,n=i&&i.y;if(s||n){const i=Da[t.position].call(this,this._active,this._eventPosition);if(!i)return;const o=this._size=Ta(this,t),a=Object.assign({},i,this._size),r=Ea(e,t,a),l=Ra(t,a,r,e);s._to===l.x&&n._to===l.y||(this.xAlign=r.xAlign,this.yAlign=r.yAlign,this.width=o.width,this.height=o.height,this.caretX=i.x,this.caretY=i.y,this._resolveAnimations().update(this,l))}}_willRender(){return!!this.opacity}draw(t){const e=this.options.setContext(this.getContext());let i=this.opacity;if(!i)return;this._updateAnimationTarget(e);const s={width:this.width,height:this.height},n={x:this.x,y:this.y};i=Math.abs(i)<.001?0:i;const o=ki(e.padding),a=this.title.length||this.beforeBody.length||this.body.length||this.afterBody.length||this.footer.length;e.enabled&&a&&(t.save(),t.globalAlpha=i,this.drawBackground(n,t,s,e),Ai(t,e.textDirection),n.y+=o.top,this.drawTitle(n,t,e),this.drawBody(n,t,e),this.drawFooter(n,t,e),Ti(t,e.textDirection),t.restore())}getActiveElements(){return this._active||[]}setActiveElements(t,e){const i=this._active,s=t.map((({datasetIndex:t,index:e})=>{const i=this.chart.getDatasetMeta(t);if(!i)throw new Error("Cannot find a dataset at index "+t);return{datasetIndex:t,element:i.data[e],index:e}})),n=!f(i,s),o=this._positionChanged(s,e);(n||o)&&(this._active=s,this._eventPosition=e,this._ignoreReplayEvents=!0,this.update(!0))}handleEvent(t,e,i=!0){if(e&&this._ignoreReplayEvents)return!1;this._ignoreReplayEvents=!1;const s=this.options,n=this._active||[],o=this._getActiveElements(t,n,e,i),a=this._positionChanged(o,t),r=e||!f(o,n)||a;return r&&(this._active=o,(s.enabled||s.external)&&(this._eventPosition={x:t.x,y:t.y},this.update(!0,e))),r}_getActiveElements(t,e,i,s){const n=this.options;if("mouseout"===t.type)return[];if(!s)return e.filter((t=>this.chart.data.datasets[t.datasetIndex]&&void 0!==this.chart.getDatasetMeta(t.datasetIndex).controller.getParsed(t.index)));const o=this.chart.getElementsAtEventForMode(t,n.mode,n,i);return n.reverse&&o.reverse(),o}_positionChanged(t,e){const{caretX:i,caretY:s,options:n}=this,o=Da[n.position].call(this,t,e);return!1!==o&&(i!==o.x||s!==o.y)}}var Na={id:"tooltip",_element:Wa,positioners:Da,afterInit(t,e,i){i&&(t.tooltip=new Wa({chart:t,options:i}))},beforeUpdate(t,e,i){t.tooltip&&t.tooltip.initialize(i)},reset(t,e,i){t.tooltip&&t.tooltip.initialize(i)},afterDraw(t){const e=t.tooltip;if(e&&e._willRender()){const i={tooltip:e};if(!1===t.notifyPlugins("beforeTooltipDraw",{...i,cancelable:!0}))return;e.draw(t.ctx),t.notifyPlugins("afterTooltipDraw",i)}},afterEvent(t,e){if(t.tooltip){const i=e.replay;t.tooltip.handleEvent(e.event,i,e.inChartArea)&&(e.changed=!0)}},defaults:{enabled:!0,external:null,position:"average",backgroundColor:"rgba(0,0,0,0.8)",titleColor:"#fff",titleFont:{weight:"bold"},titleSpacing:2,titleMarginBottom:6,titleAlign:"left",bodyColor:"#fff",bodySpacing:2,bodyFont:{},bodyAlign:"left",footerColor:"#fff",footerSpacing:2,footerMarginTop:6,footerFont:{weight:"bold"},footerAlign:"left",padding:6,caretPadding:2,caretSize:5,cornerRadius:6,boxHeight:(t,e)=>e.bodyFont.size,boxWidth:(t,e)=>e.bodyFont.size,multiKeyBackground:"#fff",displayColors:!0,boxPadding:0,borderColor:"rgba(0,0,0,0)",borderWidth:0,animation:{duration:400,easing:"easeOutQuart"},animations:{numbers:{type:"number",properties:["x","y","width","height","caretX","caretY"]},opacity:{easing:"linear",duration:200}},callbacks:Va},defaultRoutes:{bodyFont:"font",footerFont:"font",titleFont:"font"},descriptors:{_scriptable:t=>"filter"!==t&&"itemSort"!==t&&"external"!==t,_indexable:!1,callbacks:{_scriptable:!1,_indexable:!1},animation:{_fallback:!1},animations:{_fallback:"animation"}},additionalOptionScopes:["interaction"]};return Tn.register(Un,$o,go,t),Tn.helpers={...Hi},Tn._adapters=In,Tn.Animation=As,Tn.Animations=Ts,Tn.animator=bt,Tn.controllers=nn.controllers.items,Tn.DatasetController=js,Tn.Element=$s,Tn.elements=go,Tn.Interaction=Ki,Tn.layouts=ls,Tn.platforms=Ds,Tn.Scale=tn,Tn.Ticks=ae,Object.assign(Tn,Un,$o,go,t,Ds),Tn.Chart=Tn,"undefined"!=typeof window&&(window.Chart=Tn),Tn}));

</script>
<style>
        :root {
            --bg-color: #f4f1ea;
            --card-bg: #fffef9;
            --text-color: #4b3621;
            --primary-color: #8b5a2b;
            --accent-color: #d2b48c;
            --border-radius: 16px;
            --shadow: 0 4px 12px rgba(0,0,0,0.05);
            --font-family: 'Helvetica Neue', Arial, 'Hiragino Kaku Gothic ProN', 'Hiragino Sans', Meiryo, sans-serif;
        }
       #diary-content {
    line-height: 1.6 !important;
    white-space: pre-wrap;
    outline: none;
    min-height: 280px;
    overflow-wrap: anywhere;
    word-break: break-word;
}


#diary-content > div,
#diary-content > p {
    display: block;
    line-height: 1.6 !important;
    min-height: 1.6em;
    margin: 0 !important;
    padding: 0 !important;
}

#diary-content > br {
    line-height: 1.6 !important;
}

#diary-content * {
    line-height: inherit !important;
}
.diary-item,
.diary-title,
.diary-date {
    user-select: none;
    -webkit-user-select: none;
    -webkit-touch-callout: none;
}
button,
.tab-item {
    user-select: none;
    -webkit-user-select: none;
    -webkit-touch-callout: none;
}
.tag-chip {
    user-select: none;
    -webkit-user-select: none;
    -webkit-touch-callout: none;
}
        .card {
    user-select: none;
    -webkit-user-select: none;
    -webkit-touch-callout: none;
}
        [data-theme="night"] {
            --bg-color: #1a1a2e;
            --card-bg: #16213e;
            --text-color: #ffffff;
            --primary-color: #f5e7a1;
            --accent-color: #f5e7a1;
        }
        [data-theme="night"] #diary-title {
    color: #f5e7a1; 
}
        [data-theme="night"] .tab-item.active {
    color: #f5e7a1 !important;
}
        [data-theme="yumekawa"] {
            --bg-color: #fdf6f9;
            --card-bg: #ffffff;
            --text-color: #5d4a4a;
            --primary-color: #ffb7c5;
            --accent-color: #a2d2ff;
        }
        [data-theme="dark"] {
            --bg-color: #121212;
            --card-bg: #1e1e1e;
            --text-color: #fcfcfc;
            --primary-color: #bb86fc;
            --accent-color: #03dac6;
        }


[data-theme="night"] #diary-content {
    background: rgba(22, 33, 62, 0.92) !important;
    color: #ffffff !important;
    border: 1px solid rgba(245, 231, 161, 0.35) !important;
    box-shadow: inset 0 0 12px rgba(0,0,0,0.35),
                0 0 10px rgba(245,231,161,0.08);
}
[data-theme="night"] .notification-bar {
    background: #fff79a;
    color: #2b2f4a;
}
[data-theme="night"] .toolbar {
    background: rgba(15, 52, 96, 0.75) !important;

    border: 1px solid rgba(245,231,161,0.18);
    -webkit-backdrop-filter: blur(3px);
    backdrop-filter: blur(6px);
}

[data-theme="night"] .tool-btn {
    background: rgba(22, 33, 62, 0.95);

    color: #ffffff;

    border: 1px solid rgba(245,231,161,0.25);

    transition: all 0.18s ease;
}

[data-theme="night"] .tool-btn:hover {
    background: rgba(245,231,161,0.12);

    transform: translateY(-1px);
}

[data-theme="night"] input,
[data-theme="night"] textarea,
[data-theme="night"] select {
    background: rgba(22, 33, 62, 0.88) !important;

    color: #ffffff !important;

    border: 1px solid rgba(245,231,161,0.25);
}

[data-theme="night"] input::placeholder,
[data-theme="night"] textarea::placeholder {
    color: rgba(255,255,255,0.45);
}

[data-theme="dark"] #diary-content {
    background-color: #1c1c1c !important;
    color: #e8e8e8 !important;
    border: 1px solid #555 !important;
    box-shadow: inset 0 2px 6px rgba(0,0,0,0.3);
    font-size: 1.05rem;
}

[data-theme="dark"] #diary-content:empty::before {
    color: #777 !important;
    content: attr(placeholder);
}

[data-theme="dark"] #diary-content:focus {
    border-color: var(--accent-color);
    box-shadow: 0 0 0 3px rgba(187, 134, 252, 0.2);
}


[data-theme="dark"] input,
[data-theme="dark"] textarea,
[data-theme="dark"] select {
    background: #1c1c1c !important;
    color: #e8e8e8 !important;

    border: 1px solid #555 !important;

    box-shadow:
        inset 0 2px 6px rgba(0,0,0,0.25);
}

[data-theme="dark"] input::placeholder,
[data-theme="dark"] textarea::placeholder {
    color: #777 !important;
}
[data-theme="dark"] .toolbar {
    background: #252525 !important;

    border: 1px solid #444;

    box-shadow:
        inset 0 1px 0 rgba(255,255,255,0.03);
}

[data-theme="dark"] .tool-btn {
    background: #2b2b2b;

    color: #e8e8e8;

    border: 1px solid #555;

    transition: all 0.18s ease;
}

[data-theme="dark"] .tool-btn:hover {
    background: #3a3a3a;

    border-color: var(--accent-color);

    transform: translateY(-1px);
}

[data-theme="dark"] #search-input {
    background: #1c1c1c !important;

    color: #e8e8e8 !important;

    border: 1px solid #555 !important;
}

[data-theme="dark"] .date-picker-trigger {
    background: #252525;

    border: 1px solid #555;

    color: #e8e8e8;
}

[data-theme="dark"] .kawaii-select {
    background-color: #252525;

    color: #e8e8e8;

    border: 1px solid #555;
} 

[data-theme="legend"] {
    --bg-color: rgba(18, 18, 18, 0.98);
    --card-bg: #121212; 
    --text-color: #f9e79f;
    --primary-color: #d4af37; 
    --accent-color: #f39c12; 
    --shadow: 0 10px 40px rgba(0, 0, 0, 0.8); 
    --border-radius: 12px; 
    
    font-family: 'Sawarabi Mincho', "Yu Mincho", "YuMincho", "Hiragino Mincho ProN", serif;
}

[data-theme="legend"] .card {
    border: 1px solid rgba(212, 175, 55, 0.2);
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5), 0 0 10px rgba(212, 175, 55, 0.1);
    background-image: linear-gradient(180deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0) 100%); 
}


[data-theme="legend"] .container,
[data-theme="legend"] .lock-container {
    border: 1px solid #d4af37;
    background: rgba(18, 18, 18, 0.98);
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.8), 0 0 20px rgba(212, 175, 55, 0.2);
}

[data-theme="legend"] input[type="password"],
[data-theme="legend"] input[type="text"],
[data-theme="legend"] input[type="date"],
[data-theme="legend"] #diary-content {
    border: 1px solid #d4af37;
    background-color: #1a1a1a;
    color: #f9e79f;
}
[data-theme="legend"] .cell-0 { background: #333344; }

[data-theme="legend"] nav#tab-bar {
    background: #1a1a1a;
    border-top: 1px solid rgba(212, 175, 55, 0.3);
}
[data-theme="legend"] .tab-item { color: #888899; }
[data-theme="legend"] .tab-item.active { color: #f9e79f; }

[data-theme="legend"] .fab {
    background: linear-gradient(135deg, #d4af37 0%, #f39c12 100%);
    box-shadow: 0 4px 15px rgba(243, 156, 18, 0.4);
}
[data-theme="legend"] .fab-menu-item {
    border: 1px solid #d4af37;
    background: #1c1c1c;
    color: #f9e79f;
}

[data-theme="edamame"] {
    --bg-color: linear-gradient(135deg, #f7fff3 0%, #ecffd9 100%);
    --card-bg: rgba(255,255,255,0.88);
    --text-color: #4f6f3c;
    --primary-color: #8bcf5b;
    --accent-color: #b7ec77;
    --shadow: 0 6px 20px rgba(139,207,91,0.18);

    background-size: 200% 200%;
}

body[data-theme="edamame"] {
    background: var(--bg-color);
    min-height: 100vh;
    overflow-x: hidden;
}


.edamame-floating-layer {
    position: fixed;
    inset: 0;
    overflow: hidden;
    pointer-events: none;
    z-index: 0;
    contain: layout style paint;
}

.edamame-float-char {
    position: absolute;
    will-change: transform;
    user-select: none;
    white-space: nowrap;
    line-height: 1;
    filter: blur(.1px);
    animation: edamameFloatMove linear forwards, edamameFloatSpin linear infinite;
}

@keyframes edamameFloatMove {
    from {
        transform: translate(var(--sx), var(--sy)) rotate(0deg);
        opacity: 0;
    }
    10% { opacity: var(--opacity); }
    90% { opacity: var(--opacity); }
    to {
        transform: translate(var(--ex), var(--ey)) rotate(var(--r));
        opacity: 0;
    }
}

@keyframes edamameFloatSpin {
    from { rotate: 0deg; }
    to { rotate: 360deg; }
}

body[data-theme="edamame"] .edamame-floating-layer {
    z-index: 0;
}

[data-theme="edamame"] .card,
[data-theme="edamame"] header,
[data-theme="edamame"] nav#tab-bar {
    background: var(--card-bg);
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
    border-radius: 28px;
    border: 2px solid rgba(139,207,91,0.15);
    box-shadow: var(--shadow);
    transition: transform 0.25s ease, box-shadow 0.25s ease;
}

[data-theme="edamame"] .card:hover {
    transform: none;
    box-shadow: var(--shadow);
}

[data-theme="edamame"] .btn,
[data-theme="edamame"] .fab,
[data-theme="edamame"] .chart-btn,
[data-theme="edamame"] .tool-btn {
    border-radius: 999px;
    transition: all 0.2s ease;
}

[data-theme="edamame"] .btn:hover,
[data-theme="edamame"] .fab:hover,
[data-theme="edamame"] .chart-btn:hover {
    transform: scale(1.08) rotate(-2deg);
}

[data-theme="edamame"] .mood-btn {
    transition: transform 0.18s ease;
}

[data-theme="edamame"] .mood-btn:hover {
    transform: scale(1.25) rotate(8deg);
}

[data-theme="edamame"] .mood-btn.active {
    animation: edamameBounce 0.6s ease;
    background: rgba(183,236,119,0.35);
}

[data-theme="edamame"] .tab-item.active {
    color: #7cb342 !important;
    animation: beanPop 0.5s ease;
}

[data-theme="edamame"] input,
[data-theme="edamame"] #diary-content {
    border-radius: 18px;
    border: 2px solid rgba(139,207,91,0.25);
    background: rgba(255,255,255,0.75);
}

@keyframes edamameBounce {
    0%   { transform: scale(0.8) rotate(-10deg); }
    40%  { transform: scale(1.25) rotate(8deg); }
    60%  { transform: scale(0.95) rotate(-4deg); }
    100% { transform: scale(1.1); }
}

@keyframes beanPop {
    0% { transform: scale(0.7); opacity: 0.5; }
    70% { transform: scale(1.15); }
    100% { transform: scale(1); opacity: 1; }
}

[data-theme="scholar"]{
    --bg:#f6f7f8;
    --text:#111;
    --line:rgba(0,0,0,.08);

    background:
        radial-gradient(circle at top, rgba(0,0,0,.03), transparent 60%),
        linear-gradient(to bottom,#ffffff,#f3f4f6);

    color:var(--text);
    overflow-x:hidden;
    position:relative;
}

.scholar-floating-layer{
    position:fixed;
    inset:0;
    overflow:hidden;
    pointer-events:none;
    z-index:0;
    contain: layout style paint;
}

.scholar-char{
    position:absolute;
    will-change: transform;
    color:rgba(0,0,0,.16);

    font-family:
        "Times New Roman",
        "Georgia",
        serif;

    font-weight:700;

    user-select:none;
    white-space:nowrap;

    animation:
        scholarMove linear forwards,
        scholarSpin linear infinite;

    filter:blur(.2px);
}

.scholar-char.small{
    font-size:18px;
}

.scholar-char.medium{
    font-size:32px;
}

.scholar-char.large{
    font-size:64px;
}

@keyframes scholarMove{
    from{
        transform:
            translate(var(--sx),var(--sy))
            rotate(0deg);
        opacity:0;
    }

    10%{
        opacity:1;
    }

    90%{
        opacity:1;
    }

    to{
        transform:
            translate(var(--ex),var(--ey))
            rotate(var(--r));
        opacity:0;
    }
}

@keyframes scholarSpin{
    from{
        rotate:0deg;
    }

    to{
        rotate:360deg;
    }
}

[data-theme="terminal"] {
    --bg-color: #0b0f0c;
    --card-bg: rgba(10, 14, 12, 0.88);

    --text-color: #c8ffd1;
    --primary-color: #6bff9a;
    --accent-color: #3cff7a;

    --shadow: 0 0 18px rgba(60, 255, 120, 0.08);

    font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace;
}

body[data-theme="terminal"] {
    background: var(--bg-color);
    color: var(--text-color);
    overflow-x: hidden;
    position: relative;
}
[data-theme="terminal"] ::selection {
    background: var(--primary-color);
    color: var(--bg-color);
}
body[data-theme="terminal"]::before {
    content: "";
    position: fixed;
    inset: 0;

    background:
        repeating-linear-gradient(
            to bottom,
            rgba(255,255,255,0.03) 0px,
            rgba(255,255,255,0.03) 1px,
            transparent 2px,
            transparent 4px
        );

    pointer-events: none;
    opacity: 0.25;
}

body[data-theme="terminal"]::after {
    content: "";
    position: fixed;
    inset: 0;

    background-image:
        radial-gradient(rgba(255,255,255,0.05) 1px, transparent 1px);

    background-size: 3px 3px;

    opacity: 0.08;
    pointer-events: none;
}
[data-theme="terminal"] .notification,
[data-theme="terminal"] .toast {
    background: #062a16;
    color: #c8ffd1;
    border: 1px solid #3cff7a;
}

[data-theme="terminal"] header,
[data-theme="terminal"] #tab-bar {
    transform: translateY(0) !important;
    opacity: 1 !important;
    transition: none !important;

    background: rgba(5, 8, 6, 0.95);
    border: 1px solid rgba(60, 255, 120, 0.12);

    box-shadow: none;

    color: var(--text-color);
}

[data-theme="terminal"] .card,
[data-theme="terminal"] .section,
[data-theme="terminal"] .panel {
    position: relative;

    background: var(--card-bg);

    border: 1px solid rgba(60, 255, 120, 0.18);
    border-radius: 10px;

    box-shadow: var(--shadow);

    padding: 12px;
}

[data-theme="terminal"] .card::before {
    content: "user@deji:~";
    display: block;

    font-size: 12px;
    opacity: 0.7;

    margin-bottom: 6px;
}


[data-theme="terminal"] h1,
[data-theme="terminal"] h2,
[data-theme="terminal"] h3 {
    color: var(--primary-color);
    font-weight: 500;
}

[data-theme="terminal"] h1::after,
[data-theme="terminal"] h2::after {
    content: "■";
    animation: blink 1s infinite;
    margin-left: 6px;
}


[data-theme="terminal"] .btn,
[data-theme="terminal"] .fab,
[data-theme="terminal"] button {
    background: transparent;
    color: var(--text-color);

    border: 1px solid rgba(60, 255, 120, 0.25);

    border-radius: 6px;

    transition: all 0.15s ease;
}

[data-theme="terminal"] .btn:hover,
[data-theme="terminal"] .fab:hover,
[data-theme="terminal"] button:hover {
    background: rgba(60, 255, 120, 0.08);
}


[data-theme="terminal"] textarea,
[data-theme="terminal"] input {
    background: rgba(0,0,0,0.4);
    color: var(--text-color);

    border: 1px solid rgba(60, 255, 120, 0.2);

    border-radius: 6px;

    font-family: inherit;
}


@keyframes blink {
    0%, 50% { opacity: 1; }
    51%, 100% { opacity: 0; }
}

[data-theme="terminal"] #diary-content {
    background: rgba(0, 0, 0, 0.72) !important;
    color: #c8ffd1 !important;

    border: 1px solid rgba(60,255,120,0.22);

    caret-color: #6bff9a;

    box-shadow:
        inset 0 0 12px rgba(0,0,0,0.45),
        0 0 8px rgba(60,255,120,0.04);
}

[data-theme="terminal"] #diary-content:empty::before,
[data-theme="terminal"] textarea::placeholder,
[data-theme="terminal"] input::placeholder {
    color: rgba(200,255,209,0.42) !important;
}

[data-theme="terminal"] input,
[data-theme="terminal"] textarea,
[data-theme="terminal"] select {
    background: rgba(0,0,0,0.55) !important;
    color: #c8ffd1 !important;

    border: 1px solid rgba(60,255,120,0.22);
}

[data-theme="terminal"] input:focus,
[data-theme="terminal"] textarea:focus,
[data-theme="terminal"] #diary-content:focus {
    outline: none;

    border-color: #6bff9a;

    box-shadow:
        0 0 0 2px rgba(60,255,120,0.12);
}

[data-theme="terminal"] .toolbar {
    background: rgba(0,0,0,0.45);
    border: 1px solid rgba(60,255,120,0.14);
}

[data-theme="terminal"] .tool-btn {
    background: rgba(0,0,0,0.55);
    color: #c8ffd1;

    border: 1px solid rgba(60,255,120,0.18);
}

[data-theme="terminal"] .notification,
[data-theme="terminal"] .toast,
[data-theme="terminal"] .notification-bar {
    background: #062a16 !important;
    color: #c8ffd1 !important;

    border: 1px solid rgba(60,255,120,0.22);
}

[data-theme="terminal"] #search-input {
    background: rgba(0,0,0,0.6) !important;
    color: #c8ffd1 !important;
}

[data-theme="terminal"] .date-picker-trigger {
    background: rgba(0,0,0,0.5);
    border: 1px solid rgba(60,255,120,0.18);
    color: #c8ffd1;
}

[data-theme="lucky"] {

    --bg-color:
        linear-gradient(
            135deg,
            #fff6c9 0%,
            #ffe27a 45%,
            #ffd700 100%
        );

    --card-bg:
        rgba(255,255,245,0.82);

    --text-color:
        #5a4300;

    --primary-color:
        #ffb300;

    --accent-color:
        #ffec6e;

    --shadow:
        0 0 25px rgba(255,215,0,0.28);

    --border-radius: 24px;
}


body[data-theme="lucky"] {

    background:
        var(--bg-color);

    background-attachment: fixed;

    overflow-x: hidden;

    position: relative;
}

body[data-theme="lucky"]::before {

    content: "";

    position: fixed;
    inset: 0;

    background:
        radial-gradient(circle at 20% 30%, rgba(255,255,255,0.7) 0px, transparent 5%),
        radial-gradient(circle at 70% 20%, rgba(255,255,255,0.6) 0px, transparent 6%),
        radial-gradient(circle at 80% 70%, rgba(255,255,255,0.7) 0px, transparent 5%),
        radial-gradient(circle at 35% 80%, rgba(255,255,255,0.6) 0px, transparent 5%);

    animation:
        luckySparkle 8s linear infinite;

    opacity: 0.6;

    pointer-events: none;
}

@keyframes luckySparkle {

    0% {
        transform: translateY(0px);
    }

    100% {
        transform: translateY(-20px);
    }
}


[data-theme="lucky"] header,
[data-theme="lucky"] #tab-bar {

    transform: none !important;

    background:
        rgba(255,255,240,0.85);
    -webkit-backdrop-filter: blur(10px);
    backdrop-filter:
        blur(10px);

    border:
        1px solid rgba(255,215,0,0.18);

    box-shadow:
        0 0 18px rgba(255,215,0,0.15);
}


[data-theme="lucky"] .card {

    position: relative;

    overflow: hidden;

    background:
        linear-gradient(
            145deg,
            rgba(255,255,255,0.92),
            rgba(255,248,210,0.88)
        );

    border:
        1px solid rgba(255,215,0,0.20);

    border-radius:
        var(--border-radius);

    box-shadow:
        var(--shadow);

    transition:
        transform 0.2s ease,
        box-shadow 0.2s ease;
}

[data-theme="lucky"] .card:hover {
    transform: none;
    box-shadow: var(--shadow);
}

[data-theme="lucky"] .card::before {

    content: "✨";

    position: absolute;

    top: 10px;
    right: 12px;

    font-size: 1rem;

    opacity: 0.28;

    transform: rotate(10deg);
}
 
[data-theme="lucky"] h1,
[data-theme="lucky"] h2,
[data-theme="lucky"] h3 {

    color:
        #9c6a00;

    text-shadow:
        0 0 8px rgba(255,215,0,0.25);
}

[data-theme="lucky"] .btn,
[data-theme="lucky"] .fab,
[data-theme="lucky"] button {

    background:
        linear-gradient(
            135deg,
            #ffd700,
            #ffb300
        );

    color:
        #5a4300;

    border:
        none;

    border-radius:
        18px;

    box-shadow:
        0 0 15px rgba(255,200,0,0.28);

    transition:
        all 0.18s ease;
}

[data-theme="lucky"] .btn:hover,
[data-theme="lucky"] .fab:hover,
[data-theme="lucky"] button:hover {

    transform:
        scale(1.05)
        rotate(-1deg);

    filter:
        brightness(1.05);
}


[data-theme="lucky"] .mood-btn {

    transition:
        all 0.18s ease;
}

[data-theme="lucky"] .mood-btn:hover {

    transform:
        scale(1.25)
        rotate(8deg);
}

[data-theme="lucky"] .mood-btn.active {

    background:
        rgba(255,215,0,0.18);

    transform:
        scale(1.42);

    box-shadow:
        0 0 14px rgba(255,215,0,0.35);
}


[data-theme="lucky"] .mood-filter-item {

    opacity: 0.45;

    transition:
        all 0.18s ease;
}

[data-theme="lucky"] .mood-filter-item.active {

    opacity: 1;

    background:
        rgba(255,215,0,0.18);

    box-shadow:
        0 0 12px rgba(255,215,0,0.28);

    transform:
        scale(1.12);
}

[data-theme="lucky"] input,
[data-theme="lucky"] textarea,
[data-theme="lucky"] #diary-content {

    background:
        rgba(255,255,255,0.75);

    color:
        #5a4300;

    border:
        1px solid rgba(255,215,0,0.25);

    border-radius:
        16px;
}


[data-theme="lucky"] .tab-item {

    color:
        #9c8455;
}

[data-theme="lucky"] .tab-item.active {

    color:
        #ffb300 !important;

    text-shadow:
        0 0 10px rgba(255,200,0,0.35);
}

[data-theme="edamame"] .cell-1 {
    background: #a2d2ff;
}
[data-theme="edamame"] .cell-2 {
    background: #ff8a80;
}
[data-theme="edamame"] .cell-3 {
    background: #c8e6c9;
}
[data-theme="edamame"] .cell-4 {
    background: #ffb7c5;
}
[data-theme="edamame"] .cell-5 {
    background: #ffd700;
}

[data-theme="lucky"] .cell-0 {
    background: #fff9e0;
}

[data-theme="lucky"] .cell-1 {
    background: #a2d2ff;
}
[data-theme="lucky"] .cell-2 {
    background: #ff8a80;
}
[data-theme="lucky"] .cell-3 {
    background: #c8e6c9;
}
[data-theme="lucky"] .cell-4 {
    background: #ffb7c5;
}
[data-theme="lucky"] .cell-5 {
    background: #ffd700;
}

[data-theme="lucky"] .fab {

    background:
        linear-gradient(
            135deg,
            #ffd700,
            #ff9800
        );

    box-shadow:
        0 0 22px rgba(255,180,0,0.35);
}

[data-theme="lucky"] .notification-bar {

    background:
        linear-gradient(
            135deg,
            #fff7d6,
            #ffe9a8
        );

    color:
        #6b5200;

    border:
        1px solid rgba(255,215,0,0.25);

    box-shadow:
        0 4px 12px rgba(255,215,0,0.18);
}

[data-theme="lucky"] #app-header::after {

    content: " 🍀";

    opacity: 0.85;
}

[data-theme="master"] {
    --bg-color:
        linear-gradient(
            135deg,
            #f5ead9 0%,
            #ead7bf 100%
        );

    --card-bg:
        rgba(255,250,243,0.82);

    --text-color:
        #4f4032;

    --primary-color:
        #b07a4f;

    --accent-color:
        #e6b85c;

    --memo-color:
        #ffe79a;

    --sticky-pink:
        #ffc9d6;

    --sticky-blue:
        #cde7ff;

    --shadow:
        0 8px 20px rgba(80,60,40,0.08);
}


body[data-theme="master"] {
    background: var(--bg-color);
    color: var(--text-color);

    overflow-x: hidden;

    position: relative;
}

body[data-theme="master"]::before {
    content: "";

    position: fixed;
    inset: 0;

    opacity: 0.06;

    background:
        repeating-linear-gradient(
            90deg,
            rgba(120,90,60,0.08) 0px,
            rgba(120,90,60,0.08) 2px,
            transparent 2px,
            transparent 80px
        );

    pointer-events: none;
}

body[data-theme="master"] .page::before,
body[data-theme="master"] main::before {
    content: "";

    position: fixed;

    top: 0;
    bottom: 0;
    left: 72px;

    width: 2px;

    background:
        rgba(255,120,120,0.18);

    pointer-events: none;
}
body[data-theme="master"]::after {
    content: "";

    position: fixed;
    inset: 0;

    background-image:
        linear-gradient(
            rgba(120,150,190,0.10) 1px,
            transparent 1px
        ),
        linear-gradient(
            90deg,
            rgba(120,150,190,0.10) 1px,
            transparent 1px
        );

    background-size: 32px 32px;

    opacity: 0.45;

    pointer-events: none;
}
[data-theme="master"] .card,
[data-theme="master"] .section,
[data-theme="master"] .panel {
    background-image:
        repeating-linear-gradient(
            to bottom,
            transparent 0px,
            transparent 30px,
            rgba(120,150,190,0.06) 31px
        );
}
[data-theme="master"] #diary-content {
    text-shadow: 0 0 0.3px rgba(80,60,40,0.1); 
}
[data-theme="master"] header,
[data-theme="master"] #tab-bar {
    transform: translateY(0) !important;
    opacity: 1 !important;
    transition: none !important;

    background:
        rgba(255,248,240,0.82);

    -webkit-backdrop-filter: blur(8px);
    backdrop-filter: blur(8px);

    border:
        1px solid rgba(0,0,0,0.04);

    box-shadow:
        0 4px 14px rgba(0,0,0,0.05);
}

[data-theme="master"] .card,
[data-theme="master"] .section,
[data-theme="master"] .panel {
    position: relative;

    background: var(--card-bg);

    border-radius: 24px;

    border:
        1px solid rgba(0,0,0,0.04);

    box-shadow: var(--shadow);

    backdrop-filter: blur(5px);
    -webkit-backdrop-filter: blur(5px);
    overflow: hidden;

    transition:
        transform 0.18s ease,
        box-shadow 0.18s ease;
}

[data-theme="master"] .card:hover,
[data-theme="master"] .section:hover,
[data-theme="master"] .panel:hover {
    transform: none;
    box-shadow: var(--shadow);
}

[data-theme="master"] .card::before,
[data-theme="master"] .section::before,
[data-theme="master"] .panel::before {
    content: "";

    position: absolute;

    top: 18px;
    left: -10px;

    width: 42px;
    height: 20px;

    background: var(--sticky-pink);

    border-radius: 6px;

    transform: rotate(-8deg);

    box-shadow:
        0 3px 8px rgba(0,0,0,0.08);
}

[data-theme="master"] .card:nth-child(even)::before,
[data-theme="master"] .section:nth-child(even)::before,
[data-theme="master"] .panel:nth-child(even)::before {
    background: var(--sticky-blue);

    transform: rotate(6deg);
}

[data-theme="master"] h1,
[data-theme="master"] h2,
[data-theme="master"] h3 {
    position: relative;

    display: inline-block;

    z-index: 1;
}

[data-theme="master"] h1::after,
[data-theme="master"] h2::after,
[data-theme="master"] h3::after {
    content: "";

    position: absolute;

    left: -4px;
    bottom: 2px;

    width: calc(100% + 8px);
    height: 12px;

    background:
        rgba(230,184,92,0.32);

    border-radius: 999px;

    z-index: -1;

    transform:
        rotate(-1deg);
}

[data-theme="master"] .btn,
[data-theme="master"] .fab,
[data-theme="master"] button {
    background:
        linear-gradient(
            135deg,
            #f3c977,
            #d89d4b
        );

    color: #4f4032;

    border: none;

    border-radius: 16px;

    box-shadow:
        0 4px 12px rgba(216,157,75,0.16);

    transition:
        transform 0.16s ease;
}

[data-theme="master"] .btn:hover,
[data-theme="master"] .fab:hover,
[data-theme="master"] button:hover {
    transform:
        rotate(-1deg)
        scale(1.03);
}

[data-theme="master"] textarea,
[data-theme="master"] input {
    background:
        rgba(255,255,255,0.55);

    border:
        2px dashed rgba(176,122,79,0.20);

    border-radius: 16px;

    color: var(--text-color);
}


[data-theme="master"] .tab-item.active {
    position: relative;

    color: #b07a4f !important;

    font-weight: 600;
}

[data-theme="master"] .tab-item.active::after {
    content: none;
}

[data-theme="devil"] {

    --bg-color:
        radial-gradient(
            circle at top,
            #2b0038 0%,
            #17001f 45%,
            #09000d 100%
        );

    --card-bg:
        rgba(35, 0, 45, 0.82);

    --text-color:
        #f6d6ff;

    --primary-color:
        #b300ff;

    --accent-color:
        #ff2dfb;

    --shadow:
        0 0 25px rgba(179,0,255,0.45);

    --border-radius: 22px;
}


body[data-theme="devil"] {

    background:
        var(--bg-color);

    background-attachment: fixed;

    overflow-x: hidden;

    position: relative;
}

body[data-theme="devil"]::before {

    content: "";

    position: fixed;
    inset: 0;

    background:
        radial-gradient(
            circle at 20% 20%,
            rgba(255,0,255,0.08),
            transparent 30%
        ),
        radial-gradient(
            circle at 80% 70%,
            rgba(170,0,255,0.10),
            transparent 35%
        );

    filter: blur(50px);

    animation: devilFog 12s ease-in-out infinite alternate;

    pointer-events: none;
}

body[data-theme="devil"]::after {

    content: "";

    position: fixed;
    inset: 0;

    opacity: 0.06;

    background-image:
        repeating-linear-gradient(
            0deg,
            rgba(255,255,255,0.06) 0px,
            rgba(255,255,255,0.06) 1px,
            transparent 1px,
            transparent 4px
        );

    pointer-events: none;
}

@keyframes devilFog {

    0% {
        transform: translateY(0px) scale(1);
    }

    100% {
        transform: translateY(-20px) scale(1.08);
    }
}

[data-theme="devil"] header,
[data-theme="devil"] #tab-bar {

    transform: none !important;

    background:
        rgba(20,0,30,0.88);

    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border:
        1px solid rgba(255,0,255,0.15);

    box-shadow:
        0 0 18px rgba(179,0,255,0.22);
}

[data-theme="devil"] .card {

    position: relative;

    overflow: hidden;

    background:
        linear-gradient(
            145deg,
            rgba(50,0,70,0.90),
            rgba(20,0,35,0.95)
        );

    border:
        1px solid rgba(255,0,255,0.18);

    border-radius:
        var(--border-radius);

    box-shadow:
        var(--shadow);
    -webkit-backdrop-filter: blur(10px);
    backdrop-filter:
        blur(10px);

    transition:
        transform 0.2s ease,
        box-shadow 0.2s ease;
}

[data-theme="devil"] .card:hover {
    transform: none;
    box-shadow: var(--shadow);
}

[data-theme="devil"] .card::before {

    content: "☠️";

    position: absolute;

    top: 10px;
    right: 12px;

    font-size: 1rem;

    opacity: 0.18;

    transform: rotate(12deg);
}

[data-theme="devil"] h1,
[data-theme="devil"] h2,
[data-theme="devil"] h3 {

    color:
        #f3b8ff;

    text-shadow:
        0 0 10px rgba(255,0,255,0.45);
}

[data-theme="devil"] .btn,
[data-theme="devil"] .fab,
[data-theme="devil"] button {

    background:
        linear-gradient(
            135deg,
            #7000ff,
            #ff00c8
        );

    color:
        white;

    border:
        none;

    border-radius:
        18px;

    box-shadow:
        0 0 18px rgba(179,0,255,0.35);

    transition:
        all 0.2s ease;
}

[data-theme="devil"] .btn:hover,
[data-theme="devil"] .fab:hover,
[data-theme="devil"] button:hover {

    transform:
        scale(1.06);

    filter:
        brightness(1.12);
}

[data-theme="devil"] .mood-btn {

    transition:
        all 0.18s ease;
}

[data-theme="devil"] .mood-btn:hover {

    transform:
        scale(1.28)
        rotate(-6deg);
}
        
[data-theme="devil"] .mood-btn.active {

    background:
        rgba(255,0,255,0.22);

    box-shadow:
        0 0 18px rgba(255,0,255,0.45);

    transform:
        scale(1.45);
}

[data-theme="devil"] .mood-filter-item {

    opacity: 0.45;

    transition:
        all 0.18s ease;
}

[data-theme="devil"] .mood-filter-item.active {

    opacity: 1;

    background:
        rgba(179,0,255,0.25);

    box-shadow:
        0 0 15px rgba(255,0,255,0.35);

    transform:
        scale(1.15);
}

[data-theme="devil"] input,
[data-theme="devil"] textarea,
[data-theme="devil"] #diary-content {

    background:
        rgba(10,0,20,0.75);

    color:
        #ffdfff;

    border:
        1px solid rgba(255,0,255,0.28);

    border-radius:
        16px;
}
        
[data-theme="devil"] .tab-item {

    color:
        #9a7aa8;
}

[data-theme="devil"] .tab-item.active {

    color:
        #ff5cff !important;

    text-shadow:
        0 0 12px rgba(255,0,255,0.6);
}


[data-theme="devil"] .cell-0 {
    background: #1a1020;
}

[data-theme="devil"] .cell-1 {
    background: #a2d2ff;
}
[data-theme="devil"] .cell-2 {
    background: #ff8a80;
}
[data-theme="devil"] .cell-3 {
    background: #c8e6c9;
}
[data-theme="devil"] .cell-4 {
    background: #ffb7c5;
}
[data-theme="devil"] .cell-5 {
    background: #ffd700;
}


[data-theme="devil"] .fab {

    background:
        linear-gradient(
            135deg,
            #8a00ff,
            #ff00f2
        );

    box-shadow:
        0 0 24px rgba(255,0,255,0.45);
}


[data-theme="devil"] #app-header::after {

    content: " 😈";

    opacity: 0.8;
}
[data-theme="cosmos"] {
 --bg-color: linear-gradient(125deg, #000005 0%, #050010 25%, #1a0033 50%, #050010 75%, #000005 100%);
    
    --card-bg: rgba(10, 10, 20, 0.7);    
    --text-color: #e0f7fa; 
    
    --primary-color: #7e57c2; 
    
    --accent-color: #26a69a;
    
    --shadow: 0 0 20px rgba(126, 87, 194, 0.3);
    
    --border-radius: 20px;
    
    font-family: 'Inter', 'Helvetica Neue', sans-serif;
}

body[data-theme="cosmos"] {
    background: var(--bg-color) fixed; 
    background-size: 400% 400%;
    animation: cosmosGradient 15s ease infinite;
    min-height: 100vh;
}

@keyframes cosmosGradient {
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
}

[data-theme="cosmos"] .card,
[data-theme="cosmos"] header, 
[data-theme="cosmos"] nav#tab-bar { 
    background-color: var(--card-bg) !important;
    border: 1px solid rgba(224, 247, 252, 0.1);
    backdrop-filter: blur(10px); 
    -webkit-backdrop-filter: blur(10px);
    background-image: radial-gradient(circle at center, rgba(255,255,255,0.03) 1px, transparent 1px);
    background-size: 20px 20px; 
    color: var(--text-color);
}

[data-theme="cosmos"] .lock-container {
    background-color: rgba(10, 10, 20, 0.9) !important;
    border: 1px solid rgba(126, 87, 194, 0.4);
    box-shadow: 0 0 30px rgba(126, 87, 194, 0.5);
}

[data-theme="cosmos"] input[type="password"],
[data-theme="cosmos"] input[type="text"],
[data-theme="cosmos"] input[type="date"],
[data-theme="cosmos"] #diary-content,
[data-theme="cosmos"] #search-input {
    border: 1px solid rgba(126, 87, 194, 0.5);
    background-color: rgba(0, 0, 0, 0.4) !important;
    color: #e0f7fa;
    box-sizing: border-box; 
}

[data-theme="cosmos"] .heatmap-cell {
    border: 1px solid rgba(255, 255, 255, 0.05);
}
[data-theme="cosmos"] .cell-0 { background: rgba(255, 255, 255, 0.05); }

[data-theme="cosmos"] .fab {
    background: linear-gradient(135deg, #7e57c2 0%, #26a69a 100%);
    box-shadow: 0 0 15px rgba(38, 166, 154, 0.5);
}

[data-theme="cosmos"] header,
[data-theme="cosmos"] .tab-item,
[data-theme="cosmos"] #current-date-display,
[data-theme="cosmos"] #status-greeting,
[data-theme="cosmos"] .diary-preview,
[data-theme="cosmos"] #lock-msg {
    color: var(--text-color) !important;
}

[data-theme="cosmos"] .tab-item.active {
    color: var(--accent-color) !important;
}
        body {
    margin: 0;
    padding: 0;
    background-color: var(--bg-color);
    color: var(--text-color);
    font-family: var(--font-family);
    transition: all 0.3s ease;
    overflow-x: hidden;
    display: block; 
    align-items: center;
}
        .lock-brand {
            position: absolute;
            left: 50%;
            bottom: calc(50% + 225px);
            transform: translateX(-50%);
            text-align: center;
            white-space: nowrap;
            pointer-events: none;
            color: var(--text-color);
        }
        .lock-brand-main {
            font-size: 2rem;
            font-weight: 700;
            letter-spacing: 0.08em;
            line-height: 1.15;
        }
        .lock-brand-sub {
            margin-top: 6px;
            font-size: 0.62rem;
            font-weight: 600;
            letter-spacing: 0.24em;
            opacity: 0.58;
            line-height: 1;
        }
        .lock-credit { position: absolute; left: 50%; top: calc(50% + 235px); transform: translateX(-50%); text-align: center; white-space: nowrap; pointer-events: none; color: var(--text-color); opacity: 0.48; }
        .lock-credit-main { font-size: 0.68rem; font-weight: 600; letter-spacing: 0.08em; line-height: 1; }
        @media (max-height: 650px) {
            .lock-brand { bottom: calc(50% + 190px); }
            .lock-brand-main { font-size: 1.7rem; }
        }

        #lock-screen {
            position: fixed;
            top: 0; left: 0; width: 100%; height: 100%;
            background: var(--bg-color);
            z-index: 9999;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            transition: transform 0.5s ease;
        }
        .lock-container {
            text-align: center;
            padding: 2rem;
            background: var(--card-bg);
            border-radius: var(--border-radius);
            box-shadow: var(--shadow);
            max-width: 90%;
            width: 320px;
        }
        input[type="password"], input[type="text"] {
            padding: 12px;
            border: 2px solid var(--primary-color);
            border-radius: 8px;
            font-size: 1.1rem;
            width: 100%;
            box-sizing: border-box;
            text-align: center;
            margin: 0.5rem 0;
            outline: none;
        }
        /* 通常ログインと初期パスコード設定の入力欄をカード背景に統一 */
        #pass-input {
            background-color: var(--card-bg);
            color: var(--text-color);
        }
        header {
    width: 100%;
    padding: 1rem;
    box-sizing: border-box;
    background: var(--card-bg);
    box-shadow: var(--shadow);
    text-align: center;
    font-weight: bold;
    font-size: 1.2rem;
    position: sticky;
    top: 0;
    z-index: 100;
    box-sizing: border-box;
}
       main {
    flex: 1;
    overflow-y: auto;
    padding: 0.5rem 1rem 5rem 1rem;
    overflow-x: hidden;
    max-width: 600px;
    margin: 0 auto !important; 
    width: 100%;
    box-sizing: border-box;
    align-self: center;
    align-items: center;
}
        .view {
            display: none;
            animation: fadeIn 0.15s ease-out;
        }
        .view.active {
            display: block;
        }

        
        .tag-selection-transition {
            animation: fadeIn 0.3s ease;
        }
        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
        }
        nav#tab-bar {
            width: 100%;
            position: fixed;
            bottom: 0;
            left: 0;
            width: 100%;
            background: var(--card-bg);
            box-shadow: 0 -2px 10px rgba(0,0,0,0.05);
            display: flex;
            justify-content: space-around;
            padding: 0.8rem 0;
            z-index: 1000;
        }
        .tab-item {
            display: flex;
            flex-direction: column;
            align-items: center;
            font-size: 0.7rem;
            color: #888;
            cursor: pointer;
            transition: color 0.2s;
        }
        .tab-item.active {
            color: var(--primary-color);
        }
     
        .card {
            background: var(--card-bg);
            width: 100%;
            box-sizing: border-box;
            border-radius: var(--border-radius);
            padding: 1rem;
            margin-bottom: 1rem;
            box-shadow: var(--shadow);
        }
        .notification-bar {
    background: var(--accent-color);
    color: white;
    padding: 12px;
    border-radius: var(--border-radius);
    margin-bottom: 1rem;
    font-size: 0.85rem;
    display: none;
    animation: slideDown 0.4s ease;
    position: relative;
    cursor: pointer;
}
        @keyframes slideDown {
            from { opacity: 0; transform: translateY(-20px); }
            to { opacity: 1; transform: translateY(0); }
        }

        .dashboard-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 1rem;
        }
        .heatmap-container {
            display: grid;
            grid-template-columns: repeat(25, 1fr);
            gap: 3px;
            margin-top: 0;
            justify-content: center;
            box-sizing: border-box;
            width: 100%;
        }
        .heatmap-cell {
            aspect-ratio: 1;
            border-radius: 3px;
            background: #eee;
            cursor: pointer;
            min-width: 0;
            transition: transform 0.1s;
        }
        .heatmap-cell:hover {
            transform: scale(1.1);
            z-index: 1;
        }
.cell-0 { background: #f0f0f0; }        
.cell-1 { background: #a2d2ff; }      
.cell-2 { background: #ff8a80; }     
.cell-3 { background: #c8e6c9; }         
.cell-4 { background: #ffb7c5; }     
.cell-5 { background: #ffd700; }    
        
        .mood-btn {
    font-size: 1.5rem; 
    background: none;
    border: none;
    outline: none;
    cursor: pointer;
    padding: 10px;
    transition: all 0.2s; 
    -webkit-tap-highlight-color: transparent;
    border-radius: 50%; 
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 35px;  
    height: 35px; 
}

.mood-btn:hover {
    transform: scale(1.2);   
}

.mood-btn.active {
    background-color: #ffb700;
    color: #333;
    transform: scale(1.5);   
    box-shadow: 0 4px 10px rgba(255,215,0,0.4); 
}
        .diary-item {
            border-left: 5px solid var(--primary-color);
            padding-left: 1rem;
            margin-bottom: 1.5rem;
            cursor: pointer;
        }
        .diary-date { font-size: 0.8rem; opacity: 0.7; }
        .diary-title { font-weight: bold; font-size: 1.1rem; margin: 4px 0; }
        .diary-preview { font-size: 0.9rem; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
        
        .fab-container {
            position: fixed;
            right: 20px;
            bottom: 80px;
            z-index: 500;
        }
        .fab {
            width: 60px;
            height: 60px;
            background: var(--primary-color);
            color: white;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow: 0 4px 15px rgba(0,0,0,0.2);
            cursor: pointer;
        }
        .fab-menu {
            position: absolute;
            bottom: 70px;
            right: 0;
            display: flex;
            flex-direction: column;
            gap: 10px;
            pointer-events: none;
            opacity: 0;
            transform: translateY(10px);
            transition: all 0.3s ease;
        }
        .fab-menu.active {
            pointer-events: auto;
            opacity: 1;
            transform: translateY(0);
        }
        .fab-menu-item {
            background: var(--card-bg);
            color: var(--text-color);
            padding: 10px 15px;
            border-radius: 20px;
            box-shadow: var(--shadow);
            white-space: nowrap;
            display: flex;
            align-items: center;
            gap: 8px;
            font-size: 0.9rem;
            cursor: pointer;
            border: 2px solid var(--primary-color);
        }

      
        .editor-container {
            display: flex;
            flex-direction: column;
            gap: 10px;
        }
        .toolbar {
            display: flex;
            gap: 5px;
            flex-wrap: wrap;
            padding: 5px;
            background: #f0f0f0;
            border-radius: 8px;
        }
        .tool-btn {
            background: white;
            border: 1px solid #ddd;
            padding: 4px 8px;
            border-radius: 4px;
            font-size: 0.8rem;
            cursor: pointer;
        }
        #diary-content {
            min-height: 300px;
            border: 1px solid #ddd;
            padding: 1rem;
            border-radius: 8px;
            outline: none;
            background: white;
            color: #333;
        }
        .has-diary:not(.calendar-day) {
    background: var(--primary-color);
    color: white !important;
    font-weight: bold;
    border-radius: 12px;
}

.has-diary:not(.calendar-day) * {
    color: white !important;
}
        .mood-selector {
            display: flex;
            gap: 15px;
            font-size: 1.5rem;
            margin: 10px 0;
            justify-content: center;
        }
        .mood-item { cursor: pointer; opacity: 0.3; transition: 0.2s; }
        .mood-item.active { opacity: 1; transform: scale(1.2); }
    
        .mood-filter-container {
            display: flex;
            gap: 10px;
            margin-top: 8px;
            justify-content: center;
            font-size: 1.3rem;
        }
        .mood-filter-item {
            cursor: pointer;
            opacity: 0.4;
            transition: 0.2s;
            padding: 5px;
            border-radius: 50%;
        }
        .mood-filter-item.active {
            opacity: 1;
            background: var(--primary-color);
            transform: scale(1.1);
        }

        .calendar-grid {
            display: grid;
            grid-template-columns: repeat(7, 1fr);
            gap: 5px;
            text-align: center;
        }
        .calendar-day {
            padding: 10px 0;
            border-radius: 8px;
            cursor: pointer;
            position: relative;
            transition: 0.2s;
        }
        
        .calendar-day:hover {
            background: color-mix(in srgb, var(--primary-color) 22%, var(--card-bg)) !important;
            color: var(--text-color) !important;
        }

        
        .calendar-day.calendar-day-selected {
            background: color-mix(in srgb, var(--primary-color) 18%, var(--card-bg)) !important;
            color: var(--text-color) !important;
            box-shadow: inset 0 0 0 2px var(--primary-color);
        }

        
        #view-calendar .calendar-day.has-diary.calendar-day-selected {
            background: var(--primary-color) !important;
            color: white !important;
            box-shadow:
                inset 0 0 0 2px var(--primary-color),
                0 0 0 2px color-mix(in srgb, var(--primary-color) 28%, transparent);
            transform: scale(0.96);
        }

        
        #view-calendar .calendar-day.has-diary.calendar-day-selected:hover {
            background: var(--primary-color) !important;
            color: white !important;
            filter: brightness(0.92);
        }

        
        #view-calendar .calendar-day.has-diary.calendar-day-selected {
            transform: none;
            filter: none;
            box-shadow:
                inset 0 0 0 2px var(--primary-color),
                0 0 0 3px var(--card-bg),
                0 0 0 5px color-mix(in srgb, var(--primary-color) 55%, transparent);
            z-index: 2;
        }

        #view-calendar .calendar-day.has-diary.calendar-day-selected:hover {
            transform: none;
            filter: brightness(0.94);
            box-shadow:
                inset 0 0 0 2px var(--primary-color),
                0 0 0 3px var(--card-bg),
                0 0 0 5px color-mix(in srgb, var(--primary-color) 70%, transparent);
        }

        /* 今日の日付：塗りつぶしなし、アクセントカラーの太めの円枠 */
        #view-calendar .calendar-day.calendar-day-today {
            isolation: isolate;
        }

        #view-calendar .calendar-day.calendar-day-today::before {
            content: '';
            position: absolute;
            left: 50%;
            top: 50%;
            width: 30px;
            height: 30px;
            box-sizing: border-box;
            transform: translate(-50%, -50%);
            border: 3px solid var(--primary-color);
            border-radius: 50%;
            background: transparent;
            pointer-events: none;
            z-index: -1;
        }

        /* 今日の日付の円枠は、クリックして選択状態になっても常に表示する */
        #view-calendar .calendar-day.calendar-day-today.calendar-day-selected::before {
            opacity: 1;
            background: transparent;
            border-color: var(--primary-color);
        }

        #view-calendar .calendar-day.calendar-day-selected {
            transition: box-shadow 0.16s ease, filter 0.16s ease;
        }

        
        #view-calendar .calendar-day:not(.has-diary).calendar-day-selected:hover {
            background: color-mix(in srgb, var(--primary-color) 26%, var(--card-bg)) !important;
        }

        
        @keyframes calendarSelectionFadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        #selected-day-entries {
            transition: opacity 180ms ease-out;
        }
        #selected-day-entries.calendar-selection-fade-out {
            opacity: 0;
            pointer-events: none;
        }
        #selected-day-entries.calendar-selection-fade-in > * {
            animation: calendarSelectionFadeIn 240ms ease-out both;
        }
        #selected-day-entries.calendar-selection-fade-in > *:nth-child(2) {
            animation-delay: 20ms;
        }
        #selected-day-entries.calendar-selection-fade-in > *:nth-child(3) {
            animation-delay: 40ms;
        }
        #selected-day-entries.calendar-selection-fade-in > *:nth-child(4) {
            animation-delay: 60ms;
        }
        @media (prefers-reduced-motion: reduce) {
            #selected-day-entries.calendar-selection-fade-in > * {
                animation: none !important;
            }
            #img-modal img {
                transition: none !important;
            }
        }


.has-diary:not(.calendar-day):hover {
    background: color-mix(in srgb, var(--primary-color) 70%, var(--card-bg)) !important;
    color: var(--text-color) !important;
}

.has-diary:not(.calendar-day):hover * {
    color: var(--text-color) !important;
}
        .has-schedule::after {
    content: '';
    width: 8px;
    height: 8px;
    background: var(--accent-color);
    border-radius: 50%;
    position: absolute;

    bottom: 4px;
    left: 50%;
    transform: translateX(-50%);
}
        .setting-row {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 0.8rem 0;
            border-bottom: 1px solid #eee;
        }
        
        #view-settings .data-management-card .setting-row {
            justify-content: space-between;
            gap: 20px;
        }
        #view-settings .data-management-card .setting-row .data-management-description {
            flex: 1;
            min-width: 0;
        }
        #view-settings .data-management-card .setting-row > button,
        #view-settings .data-management-card .setting-row > label {
            margin-left: auto;
            flex-shrink: 0;
            white-space: nowrap;
        }
        #view-settings .data-management-card .data-management-help {
            margin-top: 3px;
            font-size: 0.78rem;
            opacity: 0.65;
            line-height: 1.4;
            font-weight: normal;
        }
        .kawaii-select {
            appearance: none;
            background-color: var(--card-bg);
            border: 2px solid var(--accent-color);
            border-radius: 20px;
            padding: 8px 30px 8px 15px;
            color: var(--text-color);
            font-weight: bold;
            cursor: pointer;
            outline: none;
            background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='%23ffb7c5' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E");
            background-repeat: no-repeat;
            background-position: right 8px center;
            background-size: 16px;
            transition: 0.2s;
        }
        
        .image-pick-btn {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            background-color: var(--primary-color);
            color: white;
            padding: 10px 20px;
            border-radius: 25px;
            font-weight: bold;
            cursor: pointer;
            transition: transform 0.16s ease, box-shadow 0.16s ease;
            box-shadow: 0 4px 0 #ff9db0;
            margin-top: 10px;
            -webkit-tap-highlight-color: transparent;
            touch-action: manipulation;
            user-select: none;
        }

        .image-pick-btn:active {
            transform: translateY(3px) scale(0.98);
            box-shadow: 0 1px 0 #ff9db0;
            transition-duration: 0.06s;
        }
       .tag-badge {
    display: inline-block;
    background: var(--accent-color);
    color: #1e293b;
    padding: 2px 10px;
    border-radius: 20px;
    font-size: 0.85rem;
    font-weight: 700;           
    margin: 4px 6px 4px 0;
    cursor: pointer;
    transition: all 0.2s ease;
    line-height: 1.4;
}
    
.tag-page-badge {
    font-size: 1rem;
    padding: 3px 10px;
    margin: 6px 8px 6px 0;
    border-radius: 24px;
}

.tag-badge strong {
    font-weight: 700;          
}


#tag-sort {
    margin-left: auto;
}
        .gallery-grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 8px;
        }
        .gallery-img {
            width: 100%;
            aspect-ratio: 1;
            object-fit: cover;
            border-radius: 8px;
            cursor: pointer;
        }
        
        .viewer-images-wrap {
            position: relative;
            width: 100%;
            max-width: 100%;
            margin-top: 14px;
            margin-bottom: 1rem;
        }
        .viewer-images {
            position: relative;
            display: flex;
            flex-direction: row;
            align-items: stretch;
            gap: 0;
            width: 100%;
            max-width: 100%;
            box-sizing: border-box;
            margin: 0;
            overflow-x: auto;
            overflow-y: hidden;
            padding: 0;
            scroll-snap-type: none;
            scroll-snap-stop: normal;
            -webkit-overflow-scrolling: auto;
            overscroll-behavior-x: contain;
            touch-action: pan-y;
            scrollbar-width: none;
            scroll-behavior: auto;
            border-radius: 14px;
            clip-path: inset(0 round 14px);
        }
        .viewer-images::-webkit-scrollbar {
            display: none;
        }
        .viewer-images-counter {
            position: absolute;
            top: 8px;
            right: 8px;
            z-index: 5;
            display: flex;
            align-items: center;
            justify-content: center;
            min-width: 34px;
            height: 20px;
            padding: 0 5px;
            box-sizing: border-box;
            border-radius: 999px;
            background: rgba(0, 0, 0, 0.55);
            color: #fff;
            font-size: 10px;
            font-weight: 600;
            line-height: 1;
            letter-spacing: 0;
            pointer-events: none;
            backdrop-filter: blur(6px);
            -webkit-backdrop-filter: blur(3px);
        }
        .viewer-img {
            display: block;
            flex: 0 0 100%;
            width: 100%;
            min-width: 100%;
            height: auto;
            aspect-ratio: 3 / 4;
            object-fit: cover;
            border-radius: 14px;
            cursor: zoom-in;
            box-sizing: border-box;
            scroll-snap-align: none;
            scroll-snap-stop: normal;
            background: var(--surface-color, #f3f3f3);
            user-select: none;
            -webkit-user-drag: none;
        }
        @media (max-width: 600px) {
            .viewer-images {
                margin-left: 0;
                margin-right: 0;
                border-radius: 14px;
            }
            .viewer-img {
                flex: 0 0 100%;
                width: 100%;
                min-width: 100%;
                aspect-ratio: 3 / 4;
                border-radius: 14px;
            }
        }
        #img-modal {
            position: fixed;
            top: 0; left: 0; width: 100%; height: 100%;
            background: rgba(0,0,0,0.9);
            z-index: 2000;
            display: none;
            align-items: center;
            justify-content: center;
            overflow: hidden;
    opacity: 0;
    transition: opacity 220ms ease-out;
        }
        #gallery-open-diary-btn {
            position: absolute;
            left: 16px;
            right: auto;
            bottom: 16px;
            z-index: 22;
            width: 34px;
            height: 34px;
            display: none;
            align-items: center;
            justify-content: center;
            border: 1px solid rgba(255,255,255,0.22);
            border-radius: 50%;
            background: rgba(0,0,0,0.42);
            color: rgba(255,255,255,0.9);
            cursor: pointer;
            padding: 0;
            box-shadow: 0 6px 18px rgba(0,0,0,0.35);
            backdrop-filter: blur(6px);
            -webkit-backdrop-filter: blur(6px);
            -webkit-tap-highlight-color: transparent;
        }
        #gallery-open-diary-btn:hover { background: rgba(255,255,255,0.16); color: #fff; }
        #gallery-open-diary-btn:active { transform: scale(0.94); }
        #gallery-open-diary-btn svg { width: 18px; height: 18px; pointer-events: none; }
        
        #img-modal-close-btn {
            position: absolute;
            top: 12px;
            right: 16px;
            z-index: 30;
            width: 42px;
            height: 42px;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 0;
            border: 1px solid rgba(255,255,255,0.25);
            border-radius: 50%;
            background: rgba(0,0,0,0.58);
            color: #fff;
            cursor: pointer;
            box-shadow: 0 6px 20px rgba(0,0,0,0.38);
            -webkit-tap-highlight-color: transparent;
            touch-action: manipulation;
        }
        #img-modal-close-btn:hover { background: rgba(255,255,255,0.18); }
        #img-modal-close-btn:active { transform: scale(0.94); }
        #img-modal-close-btn svg {
            width: 22px;
            height: 22px;
            pointer-events: none;
        }
        #img-modal-date {
            position: absolute;
            top: 14px;
            left: 16px;
            z-index: 21;
            color: rgba(255,255,255,0.82);
            font-size: 12px;
            line-height: 1.2;
            font-weight: 500;
            letter-spacing: 0.02em;
            pointer-events: none;
            text-shadow: 0 1px 4px rgba(0,0,0,0.65);
        }
        #img-modal img {
            max-width: 95%;
            max-height: 95%;
            object-fit: contain;
            transition: opacity 180ms ease-out, transform 190ms cubic-bezier(0.22, 0.8, 0.28, 1);
            will-change: opacity, transform;
        }
        #img-modal.gallery-navigation-active #modal-img {
            max-width: calc(100% - 150px);
        }
        .gallery-nav-btn {
            position: absolute;
            top: 50%;
            transform: translateY(-50%);
            width: 48px;
            height: 48px;
            border: 1px solid rgba(255,255,255,0.24);
            border-radius: 50%;
            background: rgba(20,20,20,0.62);
            color: #fff;
            display: none;
            align-items: center;
            justify-content: center;
            padding: 0;
            cursor: pointer;
            z-index: 20;
            box-shadow: 0 6px 20px rgba(0,0,0,0.35);
            backdrop-filter: blur(8px);
            -webkit-backdrop-filter: blur(8px);
            transition: background 140ms ease, opacity 140ms ease, transform 140ms ease;
            -webkit-tap-highlight-color: transparent;
        }
        .gallery-nav-btn:hover:not(:disabled) {
            background: rgba(255,255,255,0.18);
            transform: translateY(-50%) scale(1.05);
        }
        .gallery-nav-btn:active:not(:disabled) {
            transform: translateY(-50%) scale(0.96);
        }
        .gallery-nav-btn:disabled {
            opacity: 0.22;
            cursor: default;
        }
        .gallery-nav-btn svg {
            width: 25px;
            height: 25px;
            pointer-events: none;
        }
        #gallery-prev-image-btn { right: 70px; left: auto; bottom: 16px; top: auto; transform: none; }
        #gallery-next-image-btn { right: 16px; left: auto; bottom: 16px; top: auto; transform: none; }
        #gallery-open-diary-btn { position: absolute; left: 16px; right: auto; bottom: 16px; top: auto; }

        @media (max-width: 600px) {
            
            #img-modal.gallery-navigation-active #modal-img {
                max-width: 94%;
                max-height: calc(100vh - 110px);
            }
            .gallery-nav-btn {
                top: max(14px, env(safe-area-inset-top));
                transform: none;
                width: 46px;
                height: 46px;
            }
            .gallery-nav-btn:hover:not(:disabled) {
                transform: scale(1.04);
            }
            .gallery-nav-btn:active:not(:disabled) {
                transform: scale(0.96);
            }
            #gallery-prev-image-btn {
                right: 72px;
                left: auto;
                bottom: max(14px, env(safe-area-inset-bottom));
                top: auto;
                margin: 0;
            }
            #gallery-next-image-btn {
                right: 16px;
                left: auto;
                bottom: max(14px, env(safe-area-inset-bottom));
                top: auto;
                margin: 0;
            }
            #gallery-open-diary-btn {
                left: 16px;
                right: auto;
                bottom: max(14px, env(safe-area-inset-bottom));
                top: auto;
            }
        }

        .flashback-item {
            padding: 8px 0;
            border-bottom: 1px dashed #eee;
            cursor: pointer;
        }
        .flashback-item:last-child { border-bottom: none; }
        .flashback-label { font-size: 0.7rem; font-weight: bold; color: var(--primary-color); text-transform: uppercase; }

        
        #view-home .card:has(#moodChart) { padding: 20px; }
        #view-home .card:has(#moodChart) .stats-chart-header {
            display: flex; align-items: center; justify-content: space-between;
            gap: 12px; margin-bottom: 12px;
        }
        #view-home .card:has(#moodChart) .stats-chart-main {
            display: flex; align-items: center; justify-content: flex-start; gap: 4px; min-width: 0;
            font-size: 1.17em; font-weight: bold;
        }
        #view-home .card:has(#moodChart) .stats-chart-title { min-width: 0; }
        #view-home .card:has(#moodChart) .stats-chart-period { flex: 0 0 auto; }
        #view-home .card:has(#moodChart) .stats-chart-period select {
            font-size: 1em !important; font-weight: bold !important;
        }
        #view-home .card:has(#moodChart) #stats-title {
            font-size: 1em !important; font-weight: bold !important;
        }
        #view-home .card:has(#moodChart) .chart-controls {
            flex: 0 0 auto; gap: 4px; margin: 0; justify-content: center;
        }
        #view-home .card:has(#moodChart) .chart-btn {
            box-sizing: border-box; width: 42px; min-width: 42px; height: 30px;
            padding: 3px 4px; border-radius: 10px; font-size: 0.72rem;
            line-height: 1; display: inline-flex; align-items: center;
            justify-content: center; white-space: nowrap;
        }
          
       @media (min-width: 601px) {
            #view-home .card:has(#moodChart) > div:last-child {
                height: 330px !important;
                overflow: hidden;
            }
            #view-home .card:has(#moodChart) #mood-chart-scroll {
                width: 100%;
                max-width: 760px;
                margin-left: auto;
                margin-right: auto;
            }
            #view-home .card:has(#moodChart) #mood-chart-inner {
                box-sizing: border-box;
                width: 320px !important;
                height: 320px !important;
                min-width: 320px !important;
                max-width: 320px !important;
                aspect-ratio: 1 / 1;
                margin-left: auto;
                margin-right: auto;
            }
            #view-home .card:has(#moodChart) #mood-chart-inner #moodChart {
                display: block;
                width: 320px !important;
                height: 320px !important;
                max-width: 320px !important;
                max-height: 320px !important;
                aspect-ratio: 1 / 1;
            }
        }

        @media (max-width: 600px) {
            #view-home .card:has(#moodChart) { padding: 14px; }
            /* モバイルでもタイトル類とグラフ切り替えボタンを同じ行にし、ボタンを右端へ寄せる。 */
            #view-home .card:has(#moodChart) .stats-chart-header {
                display: flex;
                align-items: center;
                justify-content: space-between;
                flex-wrap: nowrap;
                gap: 6px;
            }

            #view-home .card:has(#moodChart) .stats-chart-main {
                min-width: 0;
                width: auto;
                flex: 0 1 auto;
                display: flex;
                align-items: center;
                justify-content: flex-start;
                gap: 3px;
                text-align: left;
            }

            #view-home .card:has(#moodChart) .stats-chart-period {
                margin-left: 0;
                flex: 0 1 auto;
                min-width: 0;
            }
            #view-home .card:has(#moodChart) .stats-chart-period select {
                max-width: 112px;
                padding: 4px 3px !important;
                font-size: 0.78rem !important;
            }

            #view-home .card:has(#moodChart) .stats-chart-title {
                min-width: 0;
                text-align: left;
            }
            #view-home .card:has(#moodChart) #stats-title {
                font-size: 1em !important;
            }

            #view-home .card:has(#moodChart) .chart-controls {
                width: auto;
                flex: 0 0 auto;
                margin-left: auto;
                gap: 3px;
                justify-content: flex-end;
            }
            #view-home .card:has(#moodChart) .chart-btn {
                width: 30px; min-width: 30px; height: 29px; padding: 2px;
                font-size: 0.68rem;
            }
            
            #view-home .card:has(#moodChart) > div:last-child {
                height: min(calc(100vw - 28px), 340px) !important;
                max-height: 340px;
            }
            #view-home .card:has(#moodChart) #mood-chart-scroll,
            #view-home .card:has(#moodChart) #mood-chart-inner {
                width: min(100%, 340px);
                aspect-ratio: 1 / 1;
                height: auto;
                margin-left: auto;
                margin-right: auto;
            }
            #view-home .card:has(#moodChart) #mood-chart-inner #moodChart {
                width: 100% !important;
                height: 100% !important;
                aspect-ratio: 1 / 1;
            }
        }

        /* 棒グラフ・折れ線グラフは統計画面の幅に合わせ、縦方向にも余裕を持たせる。
           円グラフの320px正方形サイズには影響させない。 */
        #view-home .card:has(#moodChart) #mood-chart-scroll:is(.stats-period-wide, .stats-period-7, .stats-bar-chart) {
            width: 100%;
            max-width: 100%;
            overflow-x: hidden;
            overflow-y: hidden;
        }
        #view-home .card:has(#moodChart) #mood-chart-scroll:is(.stats-period-wide, .stats-period-7, .stats-bar-chart) #mood-chart-inner {
            width: 100% !important;
            min-width: 0 !important;
            max-width: 100% !important;
            height: clamp(460px, 65vh, 620px) !important;
            min-height: 360px !important;
            margin-left: 0 !important;
            margin-right: 0 !important;
        }
        #view-home .card:has(#moodChart) #mood-chart-scroll:is(.stats-period-wide, .stats-period-7, .stats-bar-chart) #moodChart {
            display: block;
            width: 100% !important;
            min-width: 0 !important;
            max-width: 100% !important;
            height: calc(clamp(360px, 58vh, 520px) - 30px) !important;
            max-height: none !important;
            aspect-ratio: auto !important;
        }

        @media (max-width: 600px) {
            #view-home .card:has(#moodChart) #mood-chart-scroll:is(.stats-period-wide, .stats-period-7, .stats-bar-chart) {
                width: 100%;
                max-width: 100%;
                overflow-x: hidden;
                overflow-y: hidden;
            }
            #view-home .card:has(#moodChart) #mood-chart-scroll:is(.stats-period-wide, .stats-period-7, .stats-bar-chart) #mood-chart-inner {
                width: 100% !important;
                min-width: 0 !important;
                max-width: 100% !important;
                height: clamp(420px, 68vh, 560px) !important;
                min-height: 330px !important;
                aspect-ratio: auto !important;
            }
            #view-home .card:has(#moodChart) #mood-chart-scroll:is(.stats-period-wide, .stats-period-7, .stats-bar-chart) #moodChart {
                width: 100% !important;
                min-width: 0 !important;
                max-width: 100% !important;
                height: calc(clamp(330px, 52vh, 460px) - 30px) !important;
                max-height: none !important;
                aspect-ratio: auto !important;
            }
        }

        /* 折れ線グラフ本体を320pxにし、下の日付ラベルが見える余白を確保する。 */
        #view-home .card:has(#moodChart) #mood-chart-scroll:is(.stats-period-wide, .stats-period-7) #mood-chart-inner {
            height: 370px !important;
        }
        #view-home .card:has(#moodChart) #mood-chart-scroll:is(.stats-period-wide, .stats-period-7) #moodChart {
            height: 315px !important;
        }
        @media (max-width: 600px) {
            #view-home .card:has(#moodChart) #mood-chart-scroll:is(.stats-period-wide, .stats-period-7) #mood-chart-inner {
                height: 370px !important;
                min-height: 315px !important;
            }
            #view-home .card:has(#moodChart) #mood-chart-scroll:is(.stats-period-wide, .stats-period-7) #moodChart {
                height: 315px !important;
            }
        }

        .chart-controls {
            display: flex; gap: 5px; margin-bottom: 10px; justify-content: center;
        }
        .chart-btn {
            background: #eee; border: none; padding: 4px 10px; border-radius: 12px;
            font-size: 0.7rem; cursor: pointer; transition: 0.2s;
        }
        .chart-btn.active { background: var(--primary-color); color: white; }

        .search-container {
            display: flex;
            flex-direction: column;
            gap: 8px;
        }
        .search-row-1 { display: flex; gap: 8px; width: 100%; }
        .date-picker-trigger {
            background: var(--card-bg);
            border: 1px solid #ddd;
            border-radius: 8px;
            padding: 8px;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            position: relative;
        }
        .date-picker-trigger::before {
            content: "";
            position: absolute;
            inset: -10px;
            background: transparent;
            pointer-events: auto;
        }
        .date-picker-trigger i,
        .date-picker-trigger svg {
            pointer-events: none;
        }
        .date-picker-trigger input[type="month"] {
            position: absolute;
            opacity: 0;
            width: 100%;
            height: 100%;
            inset: 0;
            cursor: pointer;
        }

        .btn {
            padding: 10px 20px;
            border-radius: 8px;
            border: none;
            cursor: pointer;
            font-weight: bold;
            transition: opacity 0.2s;
        }
        .btn-primary { background: var(--primary-color); color: white; }
        #manual-backup-button.manual-backup-disabled,
        #manual-backup-button.manual-backup-disabled:hover,
        #manual-backup-button.manual-backup-disabled:active,
        #manual-backup-button.manual-backup-disabled:focus,
        #manual-backup-button.manual-backup-disabled:focus-visible {
            background: #9a9a9a !important;
            color: #eeeeee !important;
            border-color: #9a9a9a !important;
            box-shadow: none !important;
            transform: none !important;
            opacity: 1 !important;
            cursor: not-allowed !important;
            pointer-events: none !important;
            filter: none !important;
        }
        .btn-danger { background: #ff4d4d; color: white; }
        .hidden { display: none !important; }
        .forget-btn {
            background: transparent;
            border: none;
            color: #888;
            font-size: 0.8rem;
            text-decoration: underline;
            margin-top: 15px;
            cursor: pointer;
        }

        @media (max-width: 500px) { .heatmap-container { grid-template-columns: repeat(20, 1fr); } }
        @media (max-width: 400px) { .heatmap-container { grid-template-columns: repeat(10, 1fr); } }

.firework-particle {
    position: fixed;
    top: 0;
    left: 0;
    width: 20px;
    height: 20px;
    border-radius: 50%;
    pointer-events: none;
    z-index: 1; 
    animation: firework-fade 1.2s ease-out forwards;
}

@keyframes firework-fade {
    0% { transform: translate(0, 0) scale(1); opacity: 1; }
    100% { transform: translate(var(--dx), var(--dy)) scale(0); opacity: 0; }
}

        @keyframes streakFade {
    0%, 100% {
        opacity: 5;
    }
    50% {
        opacity: 0;
    }
}

.streak-today .streak-number {
    animation: streakFade 1.55s ease-in-out infinite;
    color: var(--accent-color) !important;
    font-weight: bold;
    display: inline-block;
}


.streak-today {
    color: inherit; 
}
.diary-preview, 
.diary-entry-body, 
#view-diary-content,
.view-content {
    white-space: pre-wrap !important; 
    line-height: 1.5 !important;      
    word-break: break-all;          
}
#viewer-content {
    margin-bottom: 5px;
    line-height: 1.6;
}

#viewer-char-count {
    margin: 8px 0 20px 0;     
    font-size: 0.9rem;
    text-align: left;
    opacity: 0.85;
}

.viewer-container {     
    padding-bottom: 20px;
}

.diary-preview div, .diary-preview p,
#view-diary-content div, #view-diary-content p {
    margin: 0 !important;
    padding: 0 !important;
}
* {
    -webkit-tap-highlight-color: transparent;
}
        html {
    scroll-behavior: smooth;
    overscroll-behavior: none;
}
    button:active,
.tab-button:active,
.tag-badge:active {
    transform: scale(0.97);
}
    
        
        .notification-bar {
            opacity: 1;
        }
        .notification-bar.notification-special-fade-out {
            opacity: 0;
            transform: translateY(-6px);
            transition: opacity 0.28s ease-out, transform 0.28s ease-out;
            pointer-events: none;
        }

        
        .backup-notification-skip-btn {
            display: flex;
            align-items: center;
            justify-content: center;
            width: max-content;
            height: 30px;
            min-height: 30px;
            padding: 0 14px;
            margin: 8px 0 0 auto;
            box-sizing: border-box;
            border: 1px solid rgba(60, 60, 60, 0.78);
            border-radius: 999px;
            background: rgba(70, 70, 70, 0.55);
            color: #fff;
            font: inherit;
            font-size: 0.74rem;
            font-weight: 600;
            line-height: 1;
            cursor: pointer;
            box-shadow: 0 1px 3px rgba(0,0,0,0.10);
            transition: background-color .15s ease, border-color .15s ease, transform .12s ease;
        }
        .backup-notification-skip-btn:hover {
            background: rgba(60, 60, 60, 0.64);
            border-color: rgba(50, 50, 50, 0.88);
        }
        .backup-notification-skip-btn:active {
            background: rgba(50, 50, 50, 0.72);
            transform: scale(0.97);
        }


        .storage-protection-card {
            margin-top: 16px;
        }
        .storage-protection-title {
            margin: 0 0 8px;
        }
        .storage-protection-description {
            margin: 0 0 14px;
            font-size: 13px;
            line-height: 1.6;
            opacity: 0.78;
        }
        .storage-protection-row {
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 12px;
            padding: 9px 0;
            border-top: 1px solid var(--border-color, rgba(128, 128, 128, 0.14));
            font-size: 14px;
        }
        .storage-status-value {
            font-weight: 700;
        }
        .storage-status-good { color: #188038; }
        .storage-status-warning { color: #b06000; }
        .storage-status-unknown { opacity: 0.65; }
        .backup-management-actions { display:flex; gap:8px; flex-wrap:wrap; justify-content:flex-end; margin-top:10px; }
        .backup-management-actions .btn { white-space:nowrap; }


        /* ホームの「最近の日記」と「これからの予定」の空状態を同じ寸法に統一 */
        #view-home .home-empty-state {
            box-sizing: border-box;
            width: 100%;
            min-height: 64px;
            margin: 0;
            padding: 20px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 0.9rem;
            opacity: 0.6;
            text-align: center;
        }
</style>
<style id="bookmark-styles">
.bookmark-toggle-btn {
    min-width:132px;
    display:inline-flex;
    align-items:center;
    justify-content:center;
    gap:6px;
}
.bookmark-toggle-btn.is-bookmarked {
    background:var(--primary-color);
    color:#fff;
    border-color:var(--primary-color);
}
.bookmark-card-mark {
    display:inline-flex;
    align-items:center;
    margin-left:6px;
    color:var(--primary-color);
    vertical-align:middle;
}
</style>
<style id="diary-schedule-editor-match-memo">
/* 日記・予定の本文欄を、メモ本文欄と同じ枠なしデザインに統一 */
html body #view-editor #diary-content {
    min-height: 280px !important;
    padding: 12px 2px !important;
    border: none !important;
    border-radius: 0 !important;
    background: transparent !important;
    color: var(--text-color, inherit) !important;
    line-height: 1.75 !important;
    outline: none !important;
    box-shadow: none !important;
    white-space: pre-wrap;
    word-break: normal;
    overflow-wrap: anywhere;
}
html body #view-editor #diary-content:focus {
    border: none !important;
    outline: none !important;
    box-shadow: none !important;
}
html body #view-editor #diary-content:empty::before,
html body #view-editor #diary-content.diary-content-empty::before {
    content: attr(data-placeholder);
    color: var(--text-color, currentColor);
    opacity: 0.42;
    pointer-events: none;
    -webkit-user-select: none;
    user-select: none;
}
</style>
<style id="anti-accidental-selection">

.view:not(#view-editor) * {
    -webkit-user-select: none !important;
    user-select: none !important;
    -webkit-touch-callout: none !important;
}

#view-editor,
#view-editor * {
    -webkit-user-select: text !important;
    user-select: text !important;
    -webkit-touch-callout: default !important;
}


#view-editor button,
#view-editor .btn,
#view-editor input[type="file"],
#view-editor input[type="checkbox"],
#view-editor input[type="radio"],
#view-editor select {
    -webkit-user-select: none !important;
    user-select: none !important;
}


#view-editor #diary-content {
    -webkit-user-select: text !important;
    user-select: text !important;
    -webkit-touch-callout: default !important;
    cursor: text;
    caret-color: currentColor;
    touch-action: auto !important;
    -webkit-user-modify: read-write;
    user-modify: read-write;
}


#viewer-content .auto-link {
    color: #06c !important;
    text-decoration: underline !important;
    cursor: pointer;
    -webkit-user-select: none !important;
    user-select: none !important;
}


.viewer-photo-counter,
#viewer-photo-counter {
  font-size: 12px !important;
}
</style>
<style id="schedule-char-count-match-memo">
#char-count.schedule-char-count,
#viewer-char-count.schedule-char-count {
    margin: 12px 0 20px !important;
    text-align: left !important;
    color: var(--primary-color) !important;
    font-size: .82rem !important;
    font-weight: 700 !important;
    opacity: .82 !important;
}
</style>
<script>

(function () {
    const normalizeDiaryBlocks = () => {
        const editor = document.getElementById('diary-content');
        if (!editor || !editor.closest('#view-editor')) return;

        editor.querySelectorAll(':scope > div, :scope > p').forEach(block => {
            block.style.lineHeight = '1.6';
            block.style.minHeight = '0';
            block.style.margin = '0';
            block.style.padding = '0';
        });
    };

    document.addEventListener('input', function (e) {
        if (e.target && e.target.closest &&
            e.target.closest('#diary-content')) {
            normalizeDiaryBlocks();
        }
    }, true);

    document.addEventListener('keyup', function (e) {
        if (e.target && e.target.closest &&
            e.target.closest('#diary-content')) {
            normalizeDiaryBlocks();
        }
    }, true);

    document.addEventListener('focusin', normalizeDiaryBlocks, true);
})();
</script>

<script>


(function () {
    const isInsideActiveEditor = (node) => {
        if (!node) return false;
        const el = node.nodeType === 1 ? node : node.parentElement;
        if (!el || !el.closest) return false;
        const editor = el.closest('#view-editor, #view-memo-editor');
        if (!editor) return false;
        return editor.classList.contains('active') &&
               !!el.closest('#diary-content, #memo-content, input, textarea, [contenteditable="true"]');
    };

    
    
    document.addEventListener('selectstart', function (e) {
        if (!isInsideActiveEditor(e.target)) e.preventDefault();
    }, true);

    document.addEventListener('selectionchange', function () {
        const sel = window.getSelection && window.getSelection();
        if (!sel || sel.rangeCount === 0 || sel.isCollapsed) return;

        const range = sel.getRangeAt(0);
        const common = range.commonAncestorContainer;

        
        if (isInsideActiveEditor(common)) return;

        sel.removeAllRanges();
    }, true);

    
    
    
    const placeCaretAtPoint = (event) => {
        const content = document.getElementById('diary-content');
        const editor = document.getElementById('view-editor');
        if (!content || !editor || !editor.classList.contains('active')) return;
        if (!event.target || !event.target.closest || !event.target.closest('#diary-content')) return;

        let range = null;
        if (document.caretRangeFromPoint) {
            range = document.caretRangeFromPoint(event.clientX, event.clientY);
        } else if (document.caretPositionFromPoint) {
            const pos = document.caretPositionFromPoint(event.clientX, event.clientY);
            if (pos) {
                range = document.createRange();
                range.setStart(pos.offsetNode, pos.offset);
                range.collapse(true);
            }
        }

        if (!range || !content.contains(range.startContainer)) return;
        const sel = window.getSelection();
        if (!sel) return;
        sel.removeAllRanges();
        sel.addRange(range);
        content.focus({ preventScroll: true });
    };

    document.addEventListener('mouseup', function (event) {
        if (event.button === 0) placeCaretAtPoint(event);
    }, true);

    document.addEventListener('touchend', function (event) {
        const touch = event.changedTouches && event.changedTouches[0];
        if (!touch) return;
        placeCaretAtPoint({
            target: event.target,
            clientX: touch.clientX,
            clientY: touch.clientY
        });
    }, true);
})();
</script>
<style id="large-calendar-override">

#view-calendar .card {
    width: 100%;
    box-sizing: border-box;
}

#view-calendar .calendar-grid {
    width: 100%;
    grid-template-columns: repeat(7, minmax(0, 1fr)) !important;
    gap: 4px !important;
}

#view-calendar .calendar-day {
    min-height: 56px !important;
    padding: 8px 2px !important;
    font-size: 1.25rem !important;
    font-weight: 600 !important;
    box-sizing: border-box;
}

#view-calendar #calendar-header {
    font-size: 0.95rem !important;
}

#view-calendar #calendar-month-year {
    font-size: 1.05rem;
}

@media (min-width: 900px) {
    #view-calendar .calendar-day {
        min-height: 72px !important;
        padding: 9px 3px !important;
        font-size: 1.35rem !important;
        font-weight: 600 !important;
    }

    #view-calendar #calendar-header {
        font-size: 1rem !important;
    }
}

@media (max-width: 600px) {
    #view-calendar .calendar-grid {
        gap: 2px !important;
    }

    #view-calendar .calendar-day {
        min-height: 48px !important;
        padding: 6px 1px !important;
        font-size: 1.1rem !important;
        font-weight: 600 !important;
    }
}
</style>
<style id="calendar-final-fix">

#view-calendar .calendar-day {
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    min-height: 56px !important;
    padding: 8px 2px !important;
    box-sizing: border-box !important;
    font-size: 1.25rem !important;
    font-weight: 600 !important;
}

@media (min-width: 900px) {
    #view-calendar .calendar-day {
        min-height: 60px !important;
        padding: 7px 3px !important;
        font-size: 1.2rem !important;
    }
}

@media (max-width: 600px) {
    
    #view-calendar .calendar-grid {
        gap: 3px !important;
    }
    #view-calendar .calendar-day {
        min-height: 64px !important;
        padding: 8px 2px !important;
        font-size: 1.2rem !important;
    }
}


#view-calendar .calendar-day {
    -webkit-tap-highlight-color: transparent;
}
</style>
<style id="stats-horizontal-scroll">

#mood-chart-scroll {
    width: 100%;
    max-width: 100%;
    height: 310px;
    overflow-x: hidden;
    overflow-y: hidden;
    box-sizing: border-box;
    position: relative;
}


#mood-chart-scroll.line-chart-scroll {
    overflow-x: auto;
    overflow-y: hidden;
    -webkit-overflow-scrolling: touch;
    overscroll-behavior-x: contain;
    scrollbar-width: auto;
}


#mood-chart-inner {
    position: relative;
    height: 310px;
    width: 100%;
    min-width: 0;
    max-width: none;
    box-sizing: border-box;
}

#mood-chart-inner #moodChart {
    display: block;
    width: 100% !important;
    height: 280px !important;
    max-width: none !important;
}


#mood-chart-scroll.stats-period-7 {
    overflow-x: hidden;
}

#mood-chart-scroll.stats-period-7 #mood-chart-inner {
    width: 100% !important;
    min-width: 0 !important;
    max-width: 100% !important;
}


#mood-chart-scroll.stats-period-wide {
    overflow-x: auto;
    overflow-y: hidden;
}

#mood-chart-scroll.stats-period-wide #mood-chart-inner {
    min-width: 0;
    max-width: none !important;
    height: 310px !important;
    aspect-ratio: auto !important;
    box-sizing: border-box;
}

#mood-chart-scroll.stats-period-wide #mood-chart-inner #moodChart {
    height: 280px !important;
    aspect-ratio: auto !important;
}
</style>
<style id="html-export-ui">
.page-bottom-action{display:flex;justify-content:center;margin:28px 0 12px;padding-bottom:max(8px,env(safe-area-inset-bottom))}
.export-icon-btn{width:42px;height:42px;min-width:42px;padding:0;display:inline-flex;align-items:center;justify-content:center;border-radius:13px;box-shadow:none}
.export-icon-btn svg{width:18px;height:18px}.export-icon-btn:active{transform:scale(.95)}
.export-settings-row{justify-content:flex-start}.export-settings-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:42px;padding:9px 15px;border-radius:13px;font-weight:700;box-shadow:none}.export-settings-btn svg{width:17px;height:17px}.export-settings-btn:active{transform:scale(.98)}
</style>
<style>

#view-about .support-accordion {
    margin: 0 0 10px 0;
    border: 1px solid var(--border-color, rgba(128,128,128,.22));
    border-radius: 12px;
    background: color-mix(in srgb, var(--card-color, transparent) 92%, transparent);
    overflow: hidden;
}
#view-about .support-accordion-summary {
    position: relative;
    display: flex;
    align-items: center;
    min-height: 46px;
    padding: 11px 42px 11px 14px;
    cursor: pointer;
    list-style: none;
    font-size: .96rem;
    font-weight: 700;
    line-height: 1.45;
    user-select: none;
    transition: background .18s ease;
}
#view-about .support-accordion-summary::-webkit-details-marker { display: none; }
#view-about .support-accordion-summary::marker { display: none; }
#view-about .support-accordion-summary::after {
    content: "›";
    position: absolute;
    right: 16px;
    top: 50%;
    transform: translateY(-58%) rotate(90deg);
    font-size: 1.35rem;
    line-height: 1;
    color: var(--accent-color);
    transition: transform .2s ease;
}
#view-about .support-accordion[open] > .support-accordion-summary {
    background: color-mix(in srgb, var(--accent-color) 7%, transparent);
}
#view-about .support-accordion[open] > .support-accordion-summary::after {
    transform: translateY(-42%) rotate(-90deg);
}
#view-about .support-accordion-summary:focus-visible {
    outline: 2px solid var(--accent-color);
    outline-offset: -2px;
}
#view-about .support-accordion-body {
    padding: 0 14px 14px;
    line-height: 1.8;
}
#view-about .support-accordion-body > :first-child {
    margin-top: 10px;
}
#view-about .support-accordion-body p:last-child,
#view-about .support-accordion-body ul:last-child {
    margin-bottom: 0;
}
</style><style id="support-accordion-group-style">

#view-about details.support-accordion-group {
    margin: 14px 0;
    border: 1px solid var(--border-color, rgba(0,0,0,.12));
    border-radius: 14px;
    overflow: hidden;
    background: color-mix(in srgb, var(--card-bg, #fff) 94%, var(--primary-color, #888) 6%);
}
#view-about details.support-accordion-group > summary {
    list-style: none;
    cursor: pointer;
    padding: 14px 16px;
    font-weight: 700;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    user-select: none;
}
#view-about details.support-accordion-group > summary::-webkit-details-marker { display:none; }
#view-about details.support-accordion-group > summary::after {
    content: '⌄';
    font-size: 1.05rem;
    opacity: .65;
    transition: transform .18s ease;
    flex: 0 0 auto;
}
#view-about details.support-accordion-group[open] > summary::after { transform: rotate(180deg); }
#view-about details.support-accordion-group > summary:focus-visible {
    outline: 2px solid var(--primary-color, #888);
    outline-offset: -2px;
}
#view-about .support-accordion-group-body {
    padding: 0 16px 16px;
}
#view-about .support-accordion-group-body > h4 { margin-top: 20px; }
#view-about .support-accordion-group-body > h4:first-child { margin-top: 8px; }
#setup-fix-pass::placeholder,
#setup-keyword::placeholder,
#setup-hint::placeholder {
    opacity: 0.5;
}

#setup-fix-pass:focus,
#setup-keyword:focus,
#setup-hint:focus {
    border-bottom: 1px solid var(--primary-color);
    outline: none;
    box-shadow: none;
    border-radius: 0;
}
#search-input::placeholder {
    opacity: 0.5;
}

#search-input:focus {
    border-bottom: 1px solid var(--primary-color) !important;
    outline: none !important;
    box-shadow: none !important;
    border-radius: 0 !important;
}
#diary-tags::placeholder {
    opacity: 0.5;
}

#diary-tags:focus {
    border-radius: 0;
    border-bottom: 1px solid var(--primary-color);
    outline: none;
    box-shadow: none;
}
</style>

<link href="manifest.json" rel="manifest"/>
<script id="dejicho-native-update-check">
(() => {
  if (!('serviceWorker' in navigator)) return;

  let registrationRef = null;
  let updatePromptShown = false;
  let updateAccepted = false;
  let reloadStarted = false;
  let pendingHtmlHash = null;
  let lastHtmlCheck = 0;
  let htmlCheckRunning = false;

  const HTML_CHECK_TIMEOUT_MS = 8000;
  const UPDATE_STATE_CACHE = 'dejicho-update-state-v1';

  function reloadOnce() {
    if (reloadStarted) return;
    reloadStarted = true;
    window.location.reload();
  }

  function activateWaitingWorkerOrReload() {
    const waitingWorker = registrationRef && registrationRef.waiting;
    if (!waitingWorker) {
      reloadOnce();
      return;
    }

    updateAccepted = true;
    waitingWorker.postMessage({ type: 'SKIP_WAITING' });
    window.setTimeout(() => {
      if (updateAccepted) {
        updateAccepted = false;
        reloadOnce();
      }
    }, 10000);
  }

  function getUpdateStateUrl() {
    return new URL('__dejicho_update_state__', registrationRef.scope).href;
  }

  async function readAcceptedHtmlHash() {
    if (!('caches' in window)) return null;
    const cache = await caches.open(UPDATE_STATE_CACHE);
    const response = await cache.match(getUpdateStateUrl());
    return response ? (await response.text()).trim() : null;
  }

  async function saveAcceptedHtmlHash(hash) {
    if (!hash || !('caches' in window)) return;
    const cache = await caches.open(UPDATE_STATE_CACHE);
    await cache.put(getUpdateStateUrl(), new Response(hash, {
      headers: { 'Content-Type': 'text/plain; charset=utf-8' }
    }));
  }

  async function fetchWithTimeout(url, options, timeoutMs = HTML_CHECK_TIMEOUT_MS) {
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), timeoutMs);
    try {
      const response = await fetch(url, { ...options, signal: controller.signal });
      const body = options.method === 'GET' && response.ok
        ? await response.text()
        : null;
      return { response, body };
    } finally {
      window.clearTimeout(timeoutId);
    }
  }

  async function fetchCurrentHtml() {
    const indexUrl = new URL('index.html', registrationRef.scope);
    indexUrl.searchParams.set('__dejicho_update_check', String(Date.now()));
    const result = await fetchWithTimeout(indexUrl.href, {
      method: 'GET',
      cache: 'no-store',
      credentials: 'same-origin',
      headers: {
        'Cache-Control': 'no-cache',
        'Pragma': 'no-cache'
      }
    });
    if (!result.response.ok) {
      throw new Error(`HTML更新確認に失敗しました: ${result.response.status}`);
    }
    return result.body ?? '';
  }

  async function hashHtml(html) {
    const bytes = new TextEncoder().encode(html);
    const digest = await crypto.subtle.digest('SHA-256', bytes);
    return Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, '0')).join('');
  }

  async function getLoadedHtmlBaseline() {
    try {
      if (!('caches' in window)) return null;
      const cache = await caches.open('dejicho-app-v2');
      const candidates = [
        window.location.href,
        new URL('./', registrationRef.scope).href,
        new URL('index.html', registrationRef.scope).href
      ];
      for (const url of candidates) {
        const cachedResponse = await cache.match(url, { ignoreSearch: true });
        if (cachedResponse && cachedResponse.ok) {
          return await cachedResponse.clone().text();
        }
      }
    } catch (error) {
      console.warn('読み込み済みHTMLの確認を保留しました:', error);
    }
    return null;
  }

  async function getLatestHtmlHash() {
    return await hashHtml(await fetchCurrentHtml());
  }

  async function notifyUpdate(versionHash = null) {
    if (updatePromptShown || !navigator.serviceWorker.controller) return;
    updatePromptShown = true;
    window.alert('でじ帖の新しいバージョンが公開されました。更新するため、ページを再読み込みします。');

    // OKを押した時点の最新版を永続保存し、次回起動時に同じ通知を繰り返さない。
    try {
      const acceptedHash = versionHash || await getLatestHtmlHash();
      await saveAcceptedHtmlHash(acceptedHash);
    } catch (error) {
      console.warn('更新済みバージョンの保存を保留しました:', error);
    }
    activateWaitingWorkerOrReload();
  }

  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (updateAccepted) {
      updateAccepted = false;
      reloadOnce();
    }
  });

  async function checkHtmlUpdate() {
    if (htmlCheckRunning || updatePromptShown || !registrationRef) return;
    htmlCheckRunning = true;
    lastHtmlCheck = Date.now();
    try {
      const latestHtml = await fetchCurrentHtml();
      const latestHash = await hashHtml(latestHtml);
      const acceptedHash = await readAcceptedHtmlHash();

      if (acceptedHash === null) {
        // 既存利用者の初回移行時は、旧アプリキャッシュが残っていれば比較に使う。
        const loadedHtml = await getLoadedHtmlBaseline();
        if (loadedHtml !== null) {
          const loadedHash = await hashHtml(loadedHtml);
          if (loadedHash !== latestHash) {
            pendingHtmlHash = latestHash;
            await notifyUpdate(latestHash);
            return;
          }
        }
        // 初回だけ現在の公開版を基準として保存。以降はアプリ終了後もこの値を保持する。
        await saveAcceptedHtmlHash(latestHash);
        return;
      }

      if (latestHash !== acceptedHash) {
        pendingHtmlHash = latestHash;
        await notifyUpdate(latestHash);
      }
    } catch (error) {
      console.warn('HTMLの更新確認を保留しました:', error);
    } finally {
      htmlCheckRunning = false;
    }
  }

  window.addEventListener('load', async () => {
    try {
      registrationRef = await navigator.serviceWorker.register('sw.js?v=20261208-update-notice', {
        updateViaCache: 'none'
      });

      // Service Worker自体の更新も検知し、承認時に現在のHTMLバージョンを保存する。
      if (registrationRef.waiting && navigator.serviceWorker.controller) {
        await notifyUpdate();
      }

      registrationRef.addEventListener('updatefound', () => {
        const installingWorker = registrationRef.installing;
        if (!installingWorker) return;
        installingWorker.addEventListener('statechange', () => {
          if (installingWorker.state === 'installed' && navigator.serviceWorker.controller) {
            notifyUpdate();
          }
        });
      });

      // 起動時に永続保存済みのバージョンと公開版を比較する。
      await checkHtmlUpdate();
      window.setInterval(() => {
        if (document.visibilityState === 'visible' && Date.now() - lastHtmlCheck >= 10 * 60 * 1000) {
          checkHtmlUpdate();
        }
      }, 60 * 1000);

      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible' && Date.now() - lastHtmlCheck >= 60 * 1000) {
          checkHtmlUpdate();
        }
      });

      await registrationRef.update();
    } catch (error) {
      console.warn('Service Workerの登録・更新確認を保留しました:', error);
    }
  }, { once: true });
})();
</script>
<style id="support-accordion-static-style">
/* 静的ガイド項目の余白を通常の<p>と同じ程度に統一 */
#view-about .support-accordion-static-item{padding:0;margin:0;border:none;border-radius:0;background:transparent;}
#view-about .support-accordion-static-title{padding:0;margin:1em 0;font-weight:700;font-size:.93rem;}
#view-about .support-accordion-static-item > :not(.support-accordion-static-title){margin-top:1em;}
</style><style id="support-one-level-no-inner-frame">

#view-about details.support-one-level > .support-accordion-body,
#view-about details.support-one-level > .support-accordion-group-body {
    border: none !important;
    box-shadow: none !important;
    background: transparent !important;
    border-radius: 0 !important;
}
#view-about details.support-one-level > .support-accordion-body > *,
#view-about details.support-one-level > .support-accordion-group-body > * {
    border: none !important;
    box-shadow: none !important;
    background: transparent !important;
    border-radius: 0 !important;
}
#view-about details.support-one-level .support-accordion-static-item,
#view-about details.support-one-level .support-accordion-static-title {
    border: none !important;
    box-shadow: none !important;
    background: transparent !important;
    border-radius: 0 !important;
}
</style>
<style id="english-word-wrap-fix">

#diary-content,
.diary-preview,
.diary-entry-body,
#view-diary-content,
.view-content,
#viewer-content {
    white-space: pre-wrap !important;
    word-break: normal !important;
    overflow-wrap: normal !important;
    hyphens: none !important;
}


#diary-content a,
.diary-preview a,
.diary-entry-body a,
#view-diary-content a,
.view-content a,
#viewer-content a {
    overflow-wrap: anywhere !important;
    word-break: normal !important;
}
#viewer-content a.hashtag-link {
    color: #06c !important;
    text-decoration: underline !important;
    cursor: pointer;
}
</style>


<style id="icon-navigation-styles">
.icon-only-btn {
    width:40px; height:40px; min-width:40px; padding:0;
    display:inline-flex; align-items:center; justify-content:center;
    border-radius:10px;
}
.home-quick-actions {
    display:none;
    position:absolute; top:50%; right:10px; transform:translateY(-50%);
    align-items:center; gap:4px; z-index:10;
}
.home-quick-actions .icon-only-btn { width:38px; height:38px; min-width:38px; }
#app-header {
    position:relative;
    padding-left:48px;
    padding-right:48px;
    text-align:center;
}
.viewer-header-bookmark {
    position:absolute !important;
    top:50%;
    right:10px;
    transform:translateY(-50%);
    width:32px !important;
    height:32px !important;
    min-width:32px !important;
    padding:0 !important;
    margin:0 !important;
    display:inline-flex;
    align-items:center;
    justify-content:center;
    border-radius:8px;
    z-index:11;
}
.viewer-header-bookmark svg { width:18px; height:18px; }

.viewer-export-header-btn { position:absolute !important; top:50%; left:10px; transform:translateY(-50%); width:32px !important; height:32px !important; min-width:32px !important; padding:0 !important; margin:0 !important; display:inline-flex; align-items:center; justify-content:center; border-radius:50% !important; z-index:11; }
.viewer-export-header-btn svg { width:18px; height:18px; }
.viewer-export-header-btn.is-exported { background:var(--primary-color) !important; color:#fff !important; border-color:var(--primary-color) !important; }
.viewer-export-header-btn:hover, .viewer-export-header-btn:active, .viewer-export-header-btn:focus, .viewer-export-header-btn:focus-visible { transform:translateY(-50%) !important; }

.back-icon-btn { width:40px; height:40px; min-width:40px; padding:0; display:inline-flex; align-items:center; justify-content:center; }
.back-text-btn { display:inline-flex; align-items:center; justify-content:center; }
.viewer-card { position:relative; padding-bottom:76px !important; }
.viewer-bookmark-icon-btn { width:46px; height:46px; min-width:46px; padding:0; display:inline-flex; align-items:center; justify-content:center; border-radius:50%; }
.viewer-bookmark-icon-btn.is-bookmarked { background:var(--primary-color); color:#fff; border-color:var(--primary-color); }
</style>

<style id="bookmark-button-no-jump">

.viewer-header-bookmark:hover,
.viewer-header-bookmark:active,
.viewer-header-bookmark:focus,
.viewer-header-bookmark:focus-visible {
    transform: translateY(-50%) !important;
}


[data-theme="edamame"] .viewer-header-bookmark:hover,
[data-theme="lucky"] .viewer-header-bookmark:hover,
[data-theme="master"] .viewer-header-bookmark:hover,
[data-theme="devil"] .viewer-header-bookmark:hover,
[data-theme="edamame"] .viewer-header-bookmark:active,
[data-theme="lucky"] .viewer-header-bookmark:active,
[data-theme="master"] .viewer-header-bookmark:active,
[data-theme="devil"] .viewer-header-bookmark:active {
    transform: translateY(-50%) !important;
}
</style>


<style id="bookmark-page-readability">

#view-bookmarks .page-title {
  margin-bottom: 8px;
}
/* 日記・写真・ブックマーク・メモ・タグの件数表示を同じサイズとデザインに統一 */
#view-diaries #diary-total-count,
#view-gallery #gallery-total-count,
#view-bookmarks #bookmark-total-count,
#view-memos #memo-total-count,
#view-tags #tag-total-count {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 42px;
  min-height: 42px;
  padding: 0 14px;
  border: 0;
  border-radius: 999px;
  background: color-mix(in srgb, var(--primary-color) 10%, transparent);
  color: var(--primary-color);
  font-weight: 700;
  font-size: 1.05rem;
  line-height: 1.4;
  box-sizing: border-box;
  white-space: nowrap;
}
#view-diaries #diary-total-count { margin: 0; }
#view-gallery #gallery-total-count { margin: 0; }
#view-bookmarks #bookmark-total-count {
  margin: 0;
  /* 他ページの件数表示と視覚的な大きさをそろえる */
  font-size: 1rem;
  height: 40px;
  min-height: 40px;
  padding: 0 12px;
}
#view-memos #memo-total-count { margin: 0; }
#view-tags #tag-total-count { margin: 0; }
#view-bookmarks #bookmark-sort { margin-left:auto; }
#view-bookmarks #bookmark-list {
  display:block;
}
#view-bookmarks #bookmark-list .diary-item,
#view-bookmarks #bookmark-list .bookmark-diary-item {
  position:relative;
  display:block !important;
  width:100% !important;
  height:auto !important;
  min-height:0 !important;
  max-height:none !important;
  box-sizing:border-box !important;
  padding:12px 16px 10px !important;
  margin:0 0 16px !important;
  cursor:pointer;
  overflow:hidden;
}
#view-bookmarks #bookmark-list .diary-item:hover,
#view-bookmarks #bookmark-list .diary-item:active {
  transform:none !important;
}
#view-bookmarks #bookmark-list .bookmark-diary-item > div {
  max-height:none;
}
#view-bookmarks #bookmark-list .bookmark-diary-item .diary-date {
  line-height:1.2 !important;
}
#view-bookmarks #bookmark-list .bookmark-diary-item .diary-title {
  margin:4px 0 3px !important;
  line-height:1.3 !important;
}
#view-bookmarks #bookmark-list .bookmark-diary-item .diary-preview {
  margin:0 !important;
  line-height:1.35 !important;
  min-height:0 !important;
}
#view-bookmarks #bookmark-list .bookmark-diary-item > div:last-child {
  margin-top:4px !important;
  min-height:0 !important;
}
#view-bookmarks .bookmark-card-mark {
  width:30px; height:30px; flex:0 0 30px;
  display:inline-flex; align-items:center; justify-content:center;
  border-radius:50%;
  background:color-mix(in srgb, var(--primary-color) 11%, transparent);
  color:var(--primary-color);
}
#view-bookmarks .bookmark-card-mark svg { width:16px; height:16px; }
#view-bookmarks #bookmark-list .diary-date {
  font-size:.82rem; opacity:.72; font-variant-numeric:tabular-nums;
}
#view-bookmarks #bookmark-list .diary-title {
  margin:2px 0 !important; font-size:1.05rem; line-height:1.35; font-weight:800;
  overflow:hidden; text-overflow:ellipsis; white-space:nowrap;
  padding-right:2px;
}
#view-bookmarks #bookmark-list .diary-preview {
  margin:0 !important; font-size:.86rem; line-height:1.5; opacity:.78;
  display:-webkit-box; -webkit-box-orient:vertical; -webkit-line-clamp:2; overflow:hidden;
  min-height:0 !important;
}
#view-bookmarks #bookmark-list .tag-badge {
  display:inline-flex; margin:6px 5px 0 0; font-size:.72rem;
}
#view-bookmarks #bookmark-pagination-area {
  margin-top:22px;
}
@media (max-width:700px) {
  #view-bookmarks #bookmark-sort { margin-left:auto; }
  #view-bookmarks #bookmark-list .diary-title { font-size:1rem; }
  #view-bookmarks #bookmark-list .diary-preview { font-size:.86rem; }
}
@media (prefers-reduced-motion:reduce) {
  #view-bookmarks #bookmark-list .diary-item { transition:none !important; }
}
</style>

<style id="memo-feature-style">
#view-memos .memo-page-card,
#view-memo-editor .memo-editor-card { padding: 18px; }

.memo-page-header {
    display:flex; align-items:center; justify-content:space-between; gap:10px;
    margin-bottom:16px;
}
.memo-back-btn { white-space:nowrap; }
.memo-new-btn { white-space:nowrap; display:inline-flex; align-items:center; gap:6px; }

#memo-list { display:block; }
.memo-card {
    position:relative; display:block; width:100%; box-sizing:border-box;
    padding:14px 16px 13px; margin:0 0 14px; border-radius:14px;
    background:var(--card-bg,#fff); border:1px solid var(--border-color,#ddd);
    box-shadow:0 5px 18px rgba(0,0,0,.045); cursor:pointer;
}
.memo-card:hover, .memo-card:active { transform:none !important; }
.memo-card-top {
    display:flex; align-items:center; justify-content:space-between; gap:10px;
    margin-bottom:5px;
}
.memo-card-title {
    margin:0; min-width:0; font-size:1.05rem; line-height:1.35; font-weight:800;
    overflow:hidden; text-overflow:ellipsis; white-space:nowrap;
}
.memo-card-date { font-size:.75rem; opacity:.58; white-space:nowrap; }
.memo-card-preview {
    margin:0; font-size:.86rem; line-height:1.5; opacity:.78;
    white-space:nowrap; overflow:hidden; text-overflow:ellipsis;
}
.memo-card-checklist {
    display:inline-flex; align-items:center; gap:5px; margin-top:7px; font-size:.73rem;
    color:var(--primary-color); font-weight:700;
}
.memo-empty-new {
    margin-top:8px;
}

.memo-editor-top {
    display:flex; justify-content:space-between; align-items:center; gap:10px; margin-bottom:14px;
}
.memo-title-input {
    width:100%; box-sizing:border-box; font-size:1.2rem; padding:10px;
    border:none; border-bottom:2px solid var(--primary-color); outline:none;
    background:transparent; color:var(--text-color,inherit);
}
.memo-editor-tools {
    display:flex; align-items:center; gap:6px; flex-wrap:wrap; margin:12px 0 10px;
}
.memo-checklist-toggle.active {
    background:color-mix(in srgb,var(--primary-color) 14%,transparent);
    border-color:var(--primary-color); color:var(--primary-color);
}
.memo-content-editor {
    min-height:280px; padding:12px 2px; line-height:1.75;
    outline:none; white-space:pre-wrap; word-break:normal; overflow-wrap:anywhere;
}
.memo-content-editor:empty::before,
.memo-content-editor.memo-content-empty::before { content:attr(data-placeholder); opacity:.42; pointer-events:none; -webkit-user-select:none; user-select:none; }
.memo-checklist-panel {
    margin-top:12px; padding:13px; border-radius:12px;
    background:color-mix(in srgb,var(--primary-color) 5%,transparent);
    border:1px solid color-mix(in srgb,var(--primary-color) 12%,transparent);
}
.memo-checklist-heading {
    display:flex; justify-content:space-between; align-items:center; gap:10px; margin-bottom:8px;
}
.memo-checklist-add { white-space:nowrap; display:inline-flex; align-items:center; gap:5px; }
#memo-checklist-items {
    display:flex;
    flex-direction:column;
    width:100%;
}
.memo-checklist-item {
    display:flex; align-items:center; gap:10px; margin:8px 0; padding:4px 2px;
    width:100%; box-sizing:border-box;
}
.memo-checklist-item input[type="checkbox"] {
    width:20px; height:20px; flex:0 0 20px; accent-color:var(--primary-color); cursor:pointer;
}
.memo-checklist-item input[type="text"] {
    flex:1; min-width:0; box-sizing:border-box; padding:10px 2px;
    border:none; border-bottom:1px solid var(--primary-color); border-radius:0;
    background:transparent; color:var(--text-color,inherit);
    font-size:.92rem; line-height:1.45; outline:none; box-shadow:none;
}
.memo-checklist-item input[type="text"]:focus {
    border-bottom:1px solid var(--primary-color); outline:none; box-shadow:none;
}
.memo-checklist-item.is-done input[type="text"] { text-decoration:line-through; opacity:.52; }
.memo-checklist-remove {
    flex:0 0 34px; width:34px; height:34px; border:0; border-radius:8px;
    background:transparent; color:var(--text-color); opacity:.55; cursor:pointer;
    font-size:20px; line-height:1;
}
.memo-checklist-remove:hover { opacity:1; background:rgba(127,127,127,.12); }
.memo-checklist-add { margin-top:10px; }

.memo-new-btn:disabled,
.memo-new-btn[aria-disabled="true"] {
    background:#b8b8b8 !important;
    border-color:#b8b8b8 !important;
    color:#fff !important;
    opacity:1 !important;
    cursor:not-allowed !important;
    box-shadow:none !important;
    transform:none !important;
}
.memo-content-editor {
    user-select:text !important;
    -webkit-user-select:text !important;
    -webkit-touch-callout:default !important;
    cursor:text;
}

.memo-char-count { margin:12px 0 20px; text-align:left; color:var(--primary-color); font-size:.82rem; font-weight:700; opacity:.82; }
.memo-content-editor a, .memo-viewer-content a { color:#06c !important; text-decoration:underline; cursor:pointer; }
.memo-viewer-top {
    display:flex; align-items:center; justify-content:space-between; gap:10px; margin-bottom:16px;
}
.memo-viewer-date { font-size:.8rem; opacity:.58; margin-bottom:5px; }
.memo-viewer-title { margin:8px 0 20px; font-size:1.35rem; line-height:1.4; }
.memo-viewer-content {
    line-height:1.75; white-space:pre-wrap; word-break:break-word; overflow-wrap:anywhere;
    user-select:text; -webkit-user-select:text;
}
.memo-viewer-checklist {
    margin-top:20px; padding:15px; border-radius:13px;
    background:color-mix(in srgb,var(--primary-color) 5%,transparent);
    border:1px solid color-mix(in srgb,var(--primary-color) 12%,transparent);
}
.memo-viewer-checklist-heading { margin-bottom:8px; }
#memo-viewer-checklist-items {
    display:flex;
    flex-direction:column;
    width:100%;
}
.memo-viewer-checklist-item {
    display:flex; align-items:center; gap:11px; padding:11px 4px;
    width:100%; box-sizing:border-box;
    border-bottom:1px solid color-mix(in srgb,var(--border-color,#ddd) 70%,transparent);
}
.memo-viewer-checklist-item:last-child { border-bottom:none; }
.memo-viewer-checklist-item input[type="checkbox"] {
    width:22px; height:22px; flex:0 0 22px; accent-color:var(--primary-color); cursor:pointer;
}
.memo-viewer-checklist-item span {
    flex:0 1 auto; min-width:0; max-width:calc(100% - 33px);
    line-height:1.5; font-size:.94rem; word-break:break-word;
}
@media (max-width:700px) {
    .memo-viewer-top { margin-bottom:14px; }
    .memo-viewer-title { font-size:1.2rem; }
    .memo-viewer-checklist-item { padding:12px 2px; }
}

@media (max-width:700px) {
    #view-memos .memo-page-card, #view-memo-editor .memo-editor-card { padding:14px; }
    /* モバイルでは「戻る／件数／新規作成」を1行に固定し、件数を中央・作成を右端へ */
    .memo-page-header {
        display:grid;
        grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);
        align-items:center;
        gap:6px;
        flex-wrap:nowrap;
    }
    #view-memos .memo-page-header .memo-back-btn {
        justify-self:start;
        /* ボタン本来のサイズ・余白を維持し、配置だけ左端に固定 */
    }
    /* 件数バッジは文字幅のまま中央に配置 */
    #view-memos .memo-page-header #memo-total-count {
        justify-self:center;
        width:max-content;
        max-width:100%;
        min-width:0;
        text-align:center;
        padding-left:10px;
        padding-right:10px;
        font-size:.92rem;
    }
    #view-memos .memo-page-header .memo-new-btn {
        justify-self:end;
        /* ボタン本来の高さ・左右余白を維持し、配置だけ右端に固定 */
    }
    #view-memos .memo-page-header .memo-new-btn i,
    #view-memos .memo-page-header .memo-new-btn svg {
        width:16px;
        height:16px;
        flex:0 0 16px;
    }
    .memo-card { padding:13px 14px; }
    .memo-card-title { font-size:1rem; }
    .memo-card-preview { font-size:.84rem; }
    .memo-content-editor { min-height:240px; }
}
</style>


<style id="memo-viewer-checklist-strike-fix">

.memo-viewer-checklist-item.is-done span {
  opacity: .5;
  position: relative;
  display: inline;
  text-decoration-line: line-through;
  text-decoration-thickness: 1.5px;
  text-decoration-color: currentColor;
  text-decoration-skip-ink: none;
}


.memo-viewer-checklist-item.animate-strike span {
  animation: memoChecklistStrikeText .32s ease-out forwards;
}

@keyframes memoChecklistStrikeText {
  0% {
    text-decoration-color: transparent;
  }
  100% {
    text-decoration-color: currentColor;
  }
}
</style>



<style id="dejicho-dark-themes-comfort-only">

body[data-theme="dark"] .heatmap-cell.cell-0,
body[data-theme="night"] .heatmap-cell.cell-0,
body[data-theme="terminal"] .heatmap-cell.cell-0,
body[data-theme="cosmos"] .heatmap-cell.cell-0,
body[data-theme="devil"] .heatmap-cell.cell-0 {
    filter: brightness(.72);
}


body[data-theme="dark"] button.btn:not(.btn-primary):not(.btn-danger):not(.fab),
body[data-theme="night"] button.btn:not(.btn-primary):not(.btn-danger):not(.fab),
body[data-theme="terminal"] button.btn:not(.btn-primary):not(.btn-danger):not(.fab),
body[data-theme="cosmos"] button.btn:not(.btn-primary):not(.btn-danger):not(.fab),
body[data-theme="devil"] button.btn:not(.btn-primary):not(.btn-danger):not(.fab),
body[data-theme="dark"] .tool-btn,
body[data-theme="night"] .tool-btn,
body[data-theme="terminal"] .tool-btn,
body[data-theme="cosmos"] .tool-btn,
body[data-theme="devil"] .tool-btn {
    filter: brightness(.84);
}


body[data-theme="dark"] button.btn:not(.btn-primary):not(.btn-danger):not(.fab) *,
body[data-theme="night"] button.btn:not(.btn-primary):not(.btn-danger):not(.fab) *,
body[data-theme="terminal"] button.btn:not(.btn-primary):not(.btn-danger):not(.fab) *,
body[data-theme="cosmos"] button.btn:not(.btn-primary):not(.btn-danger):not(.fab) *,
body[data-theme="devil"] button.btn:not(.btn-primary):not(.btn-danger):not(.fab) *,
body[data-theme="dark"] .tool-btn *,
body[data-theme="night"] .tool-btn *,
body[data-theme="terminal"] .tool-btn *,
body[data-theme="cosmos"] .tool-btn *,
body[data-theme="devil"] .tool-btn * {
    filter: none;
}
</style>


<style>
/* 棒グラフの外枠を円グラフと同じ高さにそろえる */
#view-home .card:has(#moodChart) > div:has(> #mood-chart-scroll.stats-bar-chart) {
    height: 330px !important;
    min-height: 0 !important;
    max-height: none !important;
    overflow: hidden;
    box-sizing: border-box;
}
#view-home .card:has(#moodChart) #mood-chart-scroll.stats-bar-chart {
    width: 100% !important;
    max-width: 100% !important;
    min-width: 0 !important;
    overflow: hidden !important;
    box-sizing: border-box;
}
#view-home .card:has(#moodChart) #mood-chart-scroll.stats-bar-chart #mood-chart-inner {
    width: 100% !important;
    min-width: 0 !important;
    max-width: 100% !important;
    height: 100% !important;
    min-height: 0 !important;
    box-sizing: border-box;
}
#view-home .card:has(#moodChart) #mood-chart-scroll.stats-bar-chart #moodChart {
    display: block;
    width: 100% !important;
    max-width: 100% !important;
    min-width: 0 !important;
    height: 100% !important;
    max-height: 100% !important;
    box-sizing: border-box;
}
@media (max-width: 600px) {
    #view-home .card:has(#moodChart) > div:has(> #mood-chart-scroll.stats-bar-chart) {
        height: min(calc(100vw - 28px), 340px) !important;
        max-height: 340px !important;
    }
}
</style>
  <style>
    /* 棒グラフは円グラフと同じ外枠サイズのまま、内部の描画領域を最大限使う。 */
    #view-home .card:has(#moodChart) > div:has(> #mood-chart-scroll.stats-bar-chart) {
      height: 330px !important;
      min-height: 0 !important;
      max-height: 330px !important;
      overflow: hidden !important;
      box-sizing: border-box !important;
    }
    #view-home .card:has(#moodChart) #mood-chart-scroll.stats-bar-chart,
    #view-home .card:has(#moodChart) #mood-chart-scroll.stats-bar-chart #mood-chart-inner {
      width: 100% !important;
      min-width: 0 !important;
      max-width: 100% !important;
      height: 100% !important;
      min-height: 0 !important;
      max-height: 100% !important;
      overflow: hidden !important;
      box-sizing: border-box !important;
    }
    #view-home .card:has(#moodChart) #mood-chart-scroll.stats-bar-chart #moodChart {
      display: block !important;
      width: 100% !important;
      min-width: 0 !important;
      max-width: 100% !important;
      height: 100% !important;
      max-height: 100% !important;
      box-sizing: border-box !important;
    }
  </style>

<style id="final-bar-chart-fit-fix">
/* 棒グラフ：外枠の内側に描画領域を収め、PC・モバイル双方で横幅と高さを親枠に追従させる */
#view-home .card:has(#moodChart) > div:has(> #mood-chart-scroll.stats-bar-chart) {
  height: 330px !important;
  min-height: 0 !important;
  max-height: 330px !important;
  overflow: hidden !important;
  box-sizing: border-box !important;
}
#view-home .card:has(#moodChart) #mood-chart-scroll.stats-bar-chart {
  display: block !important;
  width: 100% !important;
  min-width: 0 !important;
  max-width: 100% !important;
  height: 100% !important;
  min-height: 0 !important;
  max-height: 100% !important;
  padding: 0 !important;
  margin: 0 !important;
  overflow: hidden !important;
  box-sizing: border-box !important;
}
#view-home .card:has(#moodChart) #mood-chart-scroll.stats-bar-chart #mood-chart-inner {
  display: block !important;
  width: 100% !important;
  min-width: 0 !important;
  max-width: 100% !important;
  height: 100% !important;
  min-height: 0 !important;
  max-height: 100% !important;
  padding: 0 !important;
  margin: 0 !important;
  overflow: hidden !important;
  box-sizing: border-box !important;
}
#view-home .card:has(#moodChart) #mood-chart-scroll.stats-bar-chart #moodChart {
  display: block !important;
  width: 100% !important;
  min-width: 0 !important;
  max-width: 100% !important;
  height: 100% !important;
  min-height: 0 !important;
  max-height: 100% !important;
  aspect-ratio: auto !important;
  box-sizing: border-box !important;
}
@media (max-width: 600px) {
  #view-home .card:has(#moodChart) > div:has(> #mood-chart-scroll.stats-bar-chart) {
    height: min(calc(100vw - 28px), 340px) !important;
    min-height: 0 !important;
    max-height: 340px !important;
  }
}
</style>


<style id="calendar-mood-selection-colors">
/* 日記のある日は、ホバー時も選択中も感情ヒートマップと同じ色相を維持する。
   選択中の囲い・影は既存ルールをそのまま使用する。 */
/* 日記がある日付マスの通常時の塗りつぶしにも、算出した感情カラーを適用する */
#view-calendar .calendar-day.has-diary {
    background: var(--calendar-mood-color) !important;
}
/* ホバー時も感情カラーの色相を維持する */
#view-calendar .calendar-day.has-diary:hover {
    background: color-mix(in srgb, var(--calendar-mood-color) 42%, var(--card-bg)) !important;
    color: var(--text-color) !important;
}
#view-calendar .calendar-day.has-diary.calendar-day-selected,
#view-calendar .calendar-day.has-diary.calendar-day-selected:hover {
    background: var(--calendar-mood-color) !important;
    /* 選択前後で日付の数字の文字色を変えない */
    color: var(--text-color) !important;
}
</style>

<style id="stats-line-chart-scroll-fix">
/* 過去1週間以外の折れ線グラフは、データ点7件分の幅を保って横スクロールする。 */
#view-home .card:has(#moodChart) #mood-chart-scroll.stats-period-wide {
    overflow-x: auto !important;
    overflow-y: hidden !important;
}
#view-home .card:has(#moodChart) #mood-chart-scroll.stats-period-wide #mood-chart-inner {
    width: var(--line-chart-width) !important;
    min-width: var(--line-chart-width) !important;
    max-width: none !important;
    flex: 0 0 auto !important;
}
#view-home .card:has(#moodChart) #mood-chart-scroll.stats-period-wide #moodChart {
    width: 100% !important;
    min-width: 0 !important;
    max-width: none !important;
}
/* 過去1週間は横スクロールせず、7件を画面幅内に収める。 */
#view-home .card:has(#moodChart) #mood-chart-scroll.stats-period-7 {
    overflow-x: hidden !important;
}
#view-home .card:has(#moodChart) #mood-chart-scroll.stats-period-7 #mood-chart-inner {
    width: 100% !important;
    min-width: 0 !important;
    max-width: 100% !important;
}
#view-home .card:has(#moodChart) #mood-chart-scroll.stats-period-7 #moodChart {
    width: 100% !important;
    min-width: 0 !important;
    max-width: 100% !important;
}
</style>

  <!-- PWA Essential Settings (Auto-generated) -->
  <link rel="manifest" href="manifest.json">

<style id="editor-mood-color-fix">
/* 編集画面の感情選択色をテーマに依存せず固定する */
#view-editor .mood-selector > .mood-btn:nth-child(1).active { background-color: #a2d2ff !important; background: #a2d2ff !important; box-shadow: 0 4px 10px rgba(162,210,255,.65) !important; }
#view-editor .mood-selector > .mood-btn:nth-child(2).active { background-color: #ff8a80 !important; background: #ff8a80 !important; box-shadow: 0 4px 10px rgba(255,138,128,.65) !important; }
#view-editor .mood-selector > .mood-btn:nth-child(3).active { background-color: #c8e6c9 !important; background: #c8e6c9 !important; box-shadow: 0 4px 10px rgba(200,230,201,.75) !important; }
#view-editor .mood-selector > .mood-btn:nth-child(4).active { background-color: #ffb7c5 !important; background: #ffb7c5 !important; box-shadow: 0 4px 10px rgba(255,183,197,.7) !important; }
#view-editor .mood-selector > .mood-btn:nth-child(5).active { background-color: #ffd700 !important; background: #ffd700 !important; box-shadow: 0 4px 10px rgba(255,215,0,.65) !important; }
</style>
<style id="scholar-viewer-background-unification">
/* Scholarテーマの背景をビューポート全体で単色に固定し、コンテンツ領域の境界で色が分かれるのを防ぐ */
html:has(body[data-theme="scholar"]) {
    background-color: #f1f2f4 !important;
}
body[data-theme="scholar"] {
    background: #f1f2f4 !important;
    background-color: #f1f2f4 !important;
    background-image: none !important;
    background-attachment: fixed !important;
}
body[data-theme="scholar"] main,
body[data-theme="scholar"] .view,
body[data-theme="scholar"] .view.active,
body[data-theme="scholar"] #view-viewer {
    background: transparent !important;
    background-color: transparent !important;
    background-image: none !important;
}
</style>

<style id="stats-chart-header-mobile-final-fix">
@media (max-width: 600px) {
  #view-home .card:has(#moodChart) .stats-chart-header {
    display: grid !important;
    grid-template-columns: auto minmax(0, 1fr) auto !important;
    align-items: center !important;
    justify-content: initial !important;
    column-gap: 6px !important;
    row-gap: 0 !important;
    flex-wrap: initial !important;
  }
  /* 期間選択・「〜の統計」・グラフ切り替えを明示的に同じ行へ配置 */
  #view-home .card:has(#moodChart) .stats-chart-main {
    display: contents !important;
  }
  #view-home .card:has(#moodChart) .stats-chart-period {
    grid-column: 1 !important;
    grid-row: 1 !important;
    min-width: 0 !important;
  }
  #view-home .card:has(#moodChart) .stats-chart-title {
    grid-column: 2 !important;
    grid-row: 1 !important;
    min-width: 0 !important;
    overflow: hidden !important;
  }
  #view-home .card:has(#moodChart) .chart-controls {
    grid-column: 3 !important;
    grid-row: 1 !important;
    display: flex !important;
    align-items: center !important;
    justify-content: flex-end !important;
    width: auto !important;
    min-width: 0 !important;
    margin: 0 !important;
    gap: 3px !important;
  }
}
</style>

<style id="stats-period-select-size-restore">
@media (max-width: 600px) {
  /* 期間選択バーは元の大きさに戻し、配置だけを維持する */
  #view-home .card:has(#moodChart) .stats-chart-period select {
    max-width: none !important;
    padding: 5px 8px !important;
    font-size: 1em !important;
  }
}
</style>

<style id="calendar-selection-cancel-complete-reset">
/* 同じ日付を再タップして選択解除した後は、タッチ端末に残る hover/active/focus 表示も通常状態へ戻す */
#view-calendar .calendar-day.calendar-selection-cleared,
#view-calendar .calendar-day.calendar-selection-cleared:hover,
#view-calendar .calendar-day.calendar-selection-cleared:active,
#view-calendar .calendar-day.calendar-selection-cleared:focus,
#view-calendar .calendar-day.calendar-selection-cleared:focus-visible {
    background: transparent !important;
    color: var(--text-color) !important;
    box-shadow: none !important;
    filter: none !important;
    transform: none !important;
    outline: none !important;
}
#view-calendar .calendar-day.has-diary.calendar-selection-cleared,
#view-calendar .calendar-day.has-diary.calendar-selection-cleared:hover,
#view-calendar .calendar-day.has-diary.calendar-selection-cleared:active,
#view-calendar .calendar-day.has-diary.calendar-selection-cleared:focus,
#view-calendar .calendar-day.has-diary.calendar-selection-cleared:focus-visible {
    background: var(--calendar-mood-color) !important;
    color: var(--text-color) !important;
}
/* 今日の日付の枠は維持し、選択による装飾だけを解除する */
#view-calendar .calendar-day.calendar-day-today.calendar-selection-cleared::before {
    pointer-events: none;
}
</style>
<style id="memo-title-match-diary-schedule">
/* メモのタイトル欄を日記・予定と同じ下線のみのデザインに統一 */
html body #view-memo-editor #memo-title-input {
    width: 100% !important;
    box-sizing: border-box !important;
    font-size: 1.2rem !important;
    padding: 10px !important;
    border: none !important;
    border-bottom: 2px solid var(--primary-color) !important;
    border-radius: 0 !important;
    outline: none !important;
    background: transparent !important;
    color: var(--text-color, inherit) !important;
    box-shadow: none !important;
}
</style>
<style id="editor-line-break-fix">
/* 編集欄の元の折り返しと行高を維持する */
html body #view-editor #diary-content,
html body #view-memo-editor #memo-content {
    white-space: pre-wrap !important;
    overflow-wrap: anywhere !important;
    word-break: normal !important;
    line-height: 1.6 !important;
}
html body #view-editor #diary-content > div,
html body #view-editor #diary-content > p,
html body #view-memo-editor #memo-content > div,
html body #view-memo-editor #memo-content > p {
    display: block !important;
    margin: 0 !important;
    padding: 0 !important;
    min-height: 0 !important;
    line-height: 1.6 !important;
}
html body #view-editor #diary-content > br,
html body #view-memo-editor #memo-content > br {
    line-height: 1.6 !important;
}
html body #view-editor #diary-content *,
html body #view-memo-editor #memo-content * {
    line-height: inherit !important;
}
</style>

<!-- Removed custom Enter interception: use native contenteditable/IME behavior. -->
<script id="placeholder-never-caret-fix">
(function () {
    // 半透明プレースホルダーは疑似要素であり、本文やカーソル位置の対象にしない。
    // 本文が空（br や空要素だけを含む場合も含む）のときにクリックされたら、
    // 空の編集領域の先頭へカーソルを置く。
    function isVisiblyEmpty(editor) {
        if (!editor) return true;
        const text = (editor.textContent || '').replace(/[\u200B\uFEFF\s]/g, '');
        const meaningfulNode = editor.querySelector('img, video, audio, iframe, table, input, .memo-checklist-item');
        return text.length === 0 && !meaningfulNode;
    }

    document.addEventListener('mousedown', function (event) {
        const editor = event.target && event.target.closest
            ? event.target.closest('#diary-content, #memo-content') : null;
        if (!editor || editor.classList.contains('editor-empty-line') || !isVisiblyEmpty(editor)) return;

        // 疑似プレースホルダー上のクリックをブラウザの仮想テキスト位置に任せない。
        event.preventDefault();
        editor.innerHTML = '';
        editor.focus({ preventScroll: true });
        const range = document.createRange();
        range.setStart(editor, 0);
        range.collapse(true);
        const selection = window.getSelection();
        if (selection) {
            selection.removeAllRanges();
            selection.addRange(range);
        }
    }, true);
})();
</script>

<script id="empty-editor-caret-left-fix">
(function () {
    function isActuallyEmpty(editor) {
        if (!editor) return false;
        // An intentional empty line is content for caret/placeholder purposes;
        // do not let the cleanup listener erase the BR inserted by Enter.
        if (editor.classList.contains('editor-empty-line')) return false;
        const text = (editor.textContent || '').replace(/[\u200B\uFEFF\s]/g, '');
        const meaningful = editor.querySelector('img, video, audio, iframe, table, input, .memo-checklist-item');
        return text.length === 0 && !meaningful;
    }
    function moveCaretToLeft(editor) {
        if (!editor || !editor.isContentEditable || !isActuallyEmpty(editor)) return;
        // Remove browser-generated BR/div nodes left behind by select-all + delete.
        editor.innerHTML = '';
        editor.classList.remove('editor-empty-line');
        if (editor.id === 'diary-content') {
            editor.classList.add('diary-content-empty');
            if (typeof updateCharCount === 'function') updateCharCount();
        } else {
            editor.classList.add('memo-content-empty');
            if (typeof updateMemoCharCount === 'function') updateMemoCharCount();
        }
        // ::before placeholder is visual only. Explicitly reset selection to host offset 0.
        editor.focus({ preventScroll: true });
        const range = document.createRange();
        range.setStart(editor, 0);
        range.collapse(true);
        const selection = window.getSelection();
        if (selection) { selection.removeAllRanges(); selection.addRange(range); }
    }
    document.addEventListener('input', function (event) {
        const editor = event.target && event.target.closest
            ? event.target.closest('#diary-content, #memo-content') : null;
        if (!editor || !isActuallyEmpty(editor)) return;
        // Run after the app's own input handlers so they cannot restore the old caret.
        setTimeout(function () { moveCaretToLeft(editor); }, 0);
    }, true);
    document.addEventListener('keyup', function (event) {
        const editor = event.target && event.target.closest
            ? event.target.closest('#diary-content, #memo-content') : null;
        if (!editor || !['Backspace', 'Delete'].includes(event.key)) return;
        if (isActuallyEmpty(editor)) setTimeout(function () { moveCaretToLeft(editor); }, 0);
    }, true);
})();
</script>




<style id="all-theme-classic-layout-unification">
/* 全テーマ共通：Classicを基準に形状・余白・枠線・操作部品の構造を統一。
   テーマ固有の色、フォント、背景演出、アクセントは維持する。 */
body[data-theme] .card,
body[data-theme] .memo-card,
body[data-theme] .memo-editor-card,
body[data-theme] .memo-page-card,
body[data-theme] .memo-viewer-checklist,
body[data-theme] .memo-checklist-panel {
  box-sizing: border-box;
  border-radius: var(--border-radius, 16px) !important;
  box-shadow: var(--shadow, 0 4px 12px rgba(0,0,0,.05)) !important;
}
body[data-theme] .card { border: 1px solid var(--border-color, rgba(127,127,127,.22)); }
body[data-theme] .memo-card,
body[data-theme] .memo-editor-card,
body[data-theme] .memo-page-card,
body[data-theme] .memo-viewer-checklist,
body[data-theme] .memo-checklist-panel { border: 1px solid var(--border-color, rgba(127,127,127,.22)); }

/* 入力欄：Classicと同じ角丸・標準的な枠線。テーマの配色はテーマ側の変数を使用。 */
body[data-theme] input:not([type="checkbox"]):not([type="radio"]):not([type="file"]):not(#theme-select),
body[data-theme] textarea,
body[data-theme] .date-picker-trigger {
  box-sizing: border-box;
  border-radius: 8px !important;
  font: inherit;
}
body[data-theme] input:not([type="checkbox"]):not([type="radio"]):not([type="file"]):not(#theme-select):focus,
body[data-theme] textarea:focus {
  outline: 2px solid color-mix(in srgb, var(--primary-color, #777) 35%, transparent);
  outline-offset: 1px;
}
body[data-theme] #diary-content {
  border-radius: 0 !important;
  box-shadow: none !important;
}
body[data-theme] .memo-title-input,
body[data-theme] .memo-checklist-item input[type="text"] {
  border-radius: 0 !important;
  box-shadow: none !important;
}

/* ダーク・夜空テーマでも、選択バーのピンク色の下向き矢印を表示する */
body[data-theme="dark"] .kawaii-select {
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='%23ffb7c5' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E") !important;
  background-repeat: no-repeat !important;
  background-position: right 8px center !important;
  background-size: 16px !important;
}
body[data-theme="night"] .kawaii-select {
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='%23ffb7c5' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E") !important;
  background-repeat: no-repeat !important;
  background-position: right 8px center !important;
  background-size: 16px !important;
}

/* ツールバー・選択バー・ボタンの既存デザインは変更しない。 */

/* チェックリストの配置・間隔を統一。チェック色はテーマのアクセント色。 */
body[data-theme] .memo-checklist-panel { padding: 13px !important; }
body[data-theme] .memo-checklist-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 4px 2px;
}
body[data-theme] .memo-checklist-item input[type="checkbox"],
body[data-theme] .memo-viewer-checklist-item input[type="checkbox"] {
  width: 20px;
  height: 20px;
  flex: 0 0 20px;
  accent-color: var(--primary-color);
}
body[data-theme] .memo-checklist-item input[type="text"] {
  border: 0 !important;
  border-bottom: 1px solid var(--primary-color) !important;
  background: transparent !important;
}
body[data-theme] .memo-viewer-checklist-item {
  border-radius: 0 !important;
  box-shadow: none !important;
}
</style>

<style id="remove-arrow-from-stats-period-select-final">
/* 「今月」「過去1週間」「過去1ヶ月間」などを選ぶ期間バーの矢印だけを完全に消す */
html body #view-home .card:has(#moodChart) .stats-chart-period select#stats-period-select {
  -webkit-appearance: none !important;
  -moz-appearance: none !important;
  appearance: none !important;
  background-image: none !important;
  background: var(--card-bg, #fff) !important;
  padding-right: 8px !important;
}
html body #view-home .card:has(#moodChart) .stats-chart-period::before,
html body #view-home .card:has(#moodChart) .stats-chart-period::after,
html body #view-home .card:has(#moodChart) .stats-chart-period select#stats-period-select::before,
html body #view-home .card:has(#moodChart) .stats-chart-period select#stats-period-select::after {
  content: none !important;
  display: none !important;
  background-image: none !important;
}
</style>
<style id="actual-main-select-arrow-size-fix">
/* メイン画面の選択バー矢印を実際の画面で縮小。既存テーマの矢印色・形は維持する。 */
html body select.kawaii-select,
html body .kawaii-select,
html body[data-theme="dark"] .kawaii-select,
html body[data-theme="night"] .kawaii-select {
  background-size: 7px 7px !important;
  background-position: right 8px center !important;
  padding-right: 23px !important;
}
/* 統計期間セレクトは矢印なしのまま維持 */
html body #view-home .card:has(#moodChart) .stats-chart-period select#stats-period-select {
  background-image: none !important;
  -webkit-appearance: none !important;
  -moz-appearance: none !important;
  appearance: none !important;
  padding-right: 8px !important;
}
</style>

<style id="shared-select-bar-design-all-themes">
/* 全テーマ共通の選択バー構造。テーマ固有の背景・文字色・枠色・影・エフェクトは上書きしない。 */
html body select.kawaii-select,
html body .kawaii-select {
  box-sizing: border-box !important;
  min-height: 40px;
  padding: 8px 30px 8px 15px !important;
  border-radius: 20px !important;
  font-family: inherit !important;
  font-size: 0.95rem !important;
  line-height: 1.4 !important;
  font-weight: bold;
  text-align: left;
  -webkit-appearance: none !important;
  -moz-appearance: none !important;
  appearance: none !important;
  background-repeat: no-repeat !important;
  background-size: auto !important;
  background-position: right 12px center !important;
}
/* 矢印の描画方法・形状・表示領域を共通化。色は各テーマの文字色(currentColor)に追従。 */
html body select.kawaii-select,
html body .kawaii-select {
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1.5 6 6.5 11 1.5' fill='none' stroke='%23ffffff' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") !important;
  background-size: 12px 8px !important;
}
/* ライト系テーマでは矢印を文字色に近づけるため、CSSマスクで色を継承させる。 */
html body select.kawaii-select,
html body .kawaii-select {
  background-image: none !important;
  position: relative;
}
/* 背景画像で矢印を表示する方式を全テーマ共通化。矢印の色は視認性を優先したテーマ共通色。 */
html body select.kawaii-select,
html body .kawaii-select {
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1.5 6 6.5 11 1.5' fill='none' stroke='%23777777' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") !important;
  background-size: 12px 8px !important;
  background-position: right 12px center !important;
}
/* 統計期間セレクトは従来どおり矢印なし・専用レイアウトを維持 */
html body #view-home .card:has(#moodChart) .stats-chart-period select#stats-period-select {
  background-image: none !important;
  -webkit-appearance: none !important;
  -moz-appearance: none !important;
  appearance: none !important;
  min-height: 0 !important;
  padding: 4px 8px !important;
  border-radius: inherit !important;
}
</style>

<style id="tag-input-straight-underline-high-priority">
/* タグ入力欄専用の最優先ルール。テーマ別・汎用inputルールより優先させる。 */
html body.font-standard input#diary-tags,
html body input#diary-tags,
html body input#diary-tags:focus,
html body input#diary-tags:hover,
html body[data-theme] input#diary-tags,
html body[data-theme] input#diary-tags:focus,
html body[data-theme] input#diary-tags:hover {
  -webkit-appearance: none !important;
  appearance: none !important;
  border: 0 !important;
  border-top: 0 !important;
  border-left: 0 !important;
  border-right: 0 !important;
  border-bottom: 2px solid var(--primary-color, currentColor) !important;
  border-radius: 0 !important;
  background: transparent !important;
  background-image: none !important;
  box-shadow: none !important;
  outline: 0 !important;
}
</style>

<style id="auth-input-text-size">
/* 拡大対象は本人確認パスコード・合言葉・設定時のヒント欄のみ。起動時パスコード欄は変更しない */
html body #lock-screen #recovery-fix-pass,
html body #lock-screen #recovery-keyword,
html body #recovery-setup-ui #setup-fix-pass,
html body #recovery-setup-ui #setup-keyword,
html body #recovery-setup-ui #setup-hint {
  font-size: 1rem !important;
}
</style>

<style id="auth-fields-hard-straight-underline">
/* 認証・本人確認・合言葉・ヒント入力欄：実ページ側に適用し、下辺を直線で描画 */
html body #lock-screen #recovery-fix-pass,
html body #lock-screen #recovery-keyword,
html body #recovery-setup-ui #setup-fix-pass,
html body #recovery-setup-ui #setup-keyword,
html body #recovery-setup-ui #setup-hint,
html body #lock-screen #recovery-fix-pass:hover,
html body #lock-screen #recovery-keyword:hover,
html body #recovery-setup-ui #setup-fix-pass:hover,
html body #recovery-setup-ui #setup-keyword:hover,
html body #recovery-setup-ui #setup-hint:hover,
html body #lock-screen #recovery-fix-pass:focus,
html body #lock-screen #recovery-keyword:focus,
html body #recovery-setup-ui #setup-fix-pass:focus,
html body #recovery-setup-ui #setup-keyword:focus,
html body #recovery-setup-ui #setup-hint:focus,
html body #lock-screen #recovery-fix-pass:focus-visible,
html body #lock-screen #recovery-keyword:focus-visible,
html body #recovery-setup-ui #setup-fix-pass:focus-visible,
html body #recovery-setup-ui #setup-keyword:focus-visible,
html body #recovery-setup-ui #setup-hint:focus-visible {
  -webkit-appearance: none !important;
  appearance: none !important;
  border: 0 !important;
  border-radius: 0 !important;
  border-bottom: 0 !important;
  background-color: transparent !important;
  background-image: linear-gradient(to right, var(--primary-color, #888), var(--primary-color, #888)) !important;
  background-repeat: no-repeat !important;
  background-position: left bottom !important;
  background-size: 100% 1px !important;
  box-shadow: none !important;
  outline: none !important;
  clip-path: none !important;
  transform: none !important;
}
</style>

<style id="stats-period-dropdown-options-black-text">
/* ダーク・夜空テーマでも、統計グラフの期間選択を開いた選択肢は黒文字に固定 */
html body[data-theme="dark"] #view-home #stats-period-select option,
html body[data-theme="night"] #view-home #stats-period-select option,
html body #view-home .card:has(#moodChart) .stats-chart-period select#stats-period-select option {
  color: #000000 !important;
  -webkit-text-fill-color: #000000 !important;
  background-color: #ffffff !important;
}
</style>
<style id="startup-theme-visibility-gate">
/* 保存済みテーマの読み込み前にクラシック配色を一瞬表示しない */
html body:not([data-theme]) {
    visibility: hidden !important;
}
</style>

<style id="dejicho-final-theme-colored-links">
/* 閲覧画面の自動リンクは、現在選択されているテーマのメインカラーを必ず使用する。 */
html body[data-theme] #viewer-content a.auto-link,
html body[data-theme] #viewer-content a.hashtag-link,
html body[data-theme] #memo-viewer-content a.auto-link,
html body[data-theme] #memo-viewer-content a.hashtag-link {
    color: var(--primary-color, #8b5a2b) !important;
    -webkit-text-fill-color: var(--primary-color, #8b5a2b) !important;
    text-decoration: underline !important;
    text-decoration-color: currentColor !important;
    text-underline-offset: 2px;
    cursor: pointer !important;
}
</style>

<style id="dark-night-format-toolbar-border-cleanup">
/* ダーク・夜空テーマ：太字／斜体ボタン周辺の余分な枠線を除去 */
html body[data-theme="dark"] .toolbar,
html body[data-theme="night"] .toolbar {
    border: 0 !important;
    box-shadow: none !important;
}
html body[data-theme="dark"] .toolbar button.tool-btn[onclick*="execCmd('bold')"],
html body[data-theme="dark"] .toolbar button.tool-btn[onclick*="execCmd('italic')"],
html body[data-theme="night"] .toolbar button.tool-btn[onclick*="execCmd('bold')"],
html body[data-theme="night"] .toolbar button.tool-btn[onclick*="execCmd('italic')"],
html body[data-theme="dark"] .memo-editor-tools button.tool-btn[onclick*="execCmd('bold')"],
html body[data-theme="dark"] .memo-editor-tools button.tool-btn[onclick*="execCmd('italic')"],
html body[data-theme="night"] .memo-editor-tools button.tool-btn[onclick*="execCmd('bold')"],
html body[data-theme="night"] .memo-editor-tools button.tool-btn[onclick*="execCmd('italic')"] {
    border: 0 !important;
    box-shadow: none !important;
    outline: none;
}
html body[data-theme="dark"] .toolbar button.tool-btn.active,
html body[data-theme="night"] .toolbar button.tool-btn.active,
html body[data-theme="dark"] .memo-editor-tools button.tool-btn.active,
html body[data-theme="night"] .memo-editor-tools button.tool-btn.active {
    border: 0 !important;
    box-shadow: none !important;
    padding: 4px 8px !important;
}
</style>


<style id="dejicho-viewer-support-transition-animation">
/* 閲覧ページとサポートページにも、他のページと同じ軽量な遷移アニメーションを適用する。 */
#view-viewer {
    animation: fadeIn 0.2s ease-out both !important;
}
#view-about {
    animation: fadeIn 0.28s ease-out both !important;
}
/* サポートページは表示切替後に専用クラスで確実にアニメーションを開始する。 */
#view-about.view.active.support-page-enter {
    animation: fadeIn 0.28s ease-out both !important;
}
</style>


<style id="dejicho-interaction-animation-230ms">
/* 操作に伴うUIのトランジション時間を230msに統一。常時ループする演出には適用しない。 */
/* パスコード解除（#lock-screen）とサポートページの遷移は個別設定を維持する。 */
body *:not(#lock-screen) { transition-duration: 230ms !important; }
/* ページ切替など、操作によって開始する有限アニメーション。サポートページは除外。 */
body .view:not(#view-about),
body .tag-selection-transition,
body .notification-bar,
body .mood-btn.active,
body .tab-item.active,
body #recovery-setup-ui,
body #backup-destination-setup-ui {
    animation-duration: 230ms !important;
}
</style>
</head>
<body class="font-standard">
<div id="lock-screen">
<div class="lock-brand hidden" id="lock-brand" aria-label="で じ 帖 DEJICHO・OFFLINE DIARY">
<div class="lock-brand-main">で じ 帖</div>
<div class="lock-brand-sub">DEJICHO・OFFLINE DIARY</div>
</div>
<div class="lock-credit hidden" id="lock-credit" aria-label="northern maiko / 北の舞妓さん"><div class="lock-credit-main">northern maiko / 北の舞妓さん</div></div>
<div class="lock-container hidden" id="lock-standard">
<i data-lucide="lock" style="width: 48px; height: 48px; color: var(--primary-color);"></i>
<h2 id="lock-title">パスコードを入力</h2>
<p id="lock-msg">※アプリを保護しています</p>
<input id="pass-input" placeholder="••••" type="password" enterkeyhint="go"/>
<br/>
<button class="btn btn-primary" onclick="unlockApp()">決定</button>
<div class="hidden" id="first-setup-msg" style="margin-top:10px; font-size: 0.8rem;">
                ※初回起動です。お好きなパスコードを設定し、次回のログイン時までに忘れないようにしてください。
            </div>
<button class="forget-btn" id="forget-trigger" onclick="showRecovery()">パスコードを忘れた場合</button>
</div>
<div class="lock-container hidden" id="lock-recovery">
<i data-lucide="shield-alert" style="width: 48px; height: 48px; color: var(--accent-color);"></i>
<h3>本人確認</h3>
<p style="font-size: 0.8rem; margin-bottom: 10px;">本人確認パスコードと合言葉を入力してください</p>
<input id="recovery-fix-pass" placeholder="本人確認パスコード" type="password"/>
<input id="recovery-keyword" placeholder="合言葉" type="text"/>
<br/>
<button class="btn btn-primary" onclick="verifyRecovery()">確認</button>
<br/>
<button class="forget-btn" aria-label="戻る" title="戻る" onclick="hideRecovery()" style="text-decoration: underline;">戻る</button>
</div>
</div>
<div id="img-modal">
<div aria-label="日記に画像を追加した日" id="img-modal-date"></div>
<button aria-label="この画像の日記を開く" id="gallery-open-diary-btn" onclick="openCurrentImageDiary(event)" title="この画像の日記を開く" type="button">
<i data-lucide="book-open"></i>
</button>
<button aria-label="前の画像" class="gallery-nav-btn" id="gallery-prev-image-btn" onclick="navigateGalleryImage(-1, event)" type="button">
<i data-lucide="chevron-left"></i>
</button>
<button aria-label="次の画像" class="gallery-nav-btn" id="gallery-next-image-btn" onclick="navigateGalleryImage(1, event)" type="button">
<i data-lucide="chevron-right"></i>
</button>
<img alt="拡大画像" id="modal-img" src="" style="
                max-width: 100%;
                max-height: 100vh;
                object-fit: contain;
                border-radius: 3px;
                box-shadow: 0 10px 30px rgba(0,0,0,0.6);
                touch-action: none;
                user-select: none;
                -webkit-user-select: none;
                will-change: transform;
            "/>
</div>
<header id="app-header"><span id="app-header-title">ホーム</span>
<button class="btn viewer-export-header-btn" id="viewer-export-btn" onclick="exportCurrentViewerDiaryHtml(event)" type="button" aria-label="この日記をHTMLとして書き出す" title="この日記をHTMLとして書き出す" style="display:none !important;"><i data-lucide="download"></i></button>
<button class="btn viewer-bookmark-icon-btn viewer-header-bookmark" id="viewer-bookmark-btn" onclick="toggleCurrentViewerBookmark(event)" type="button" aria-label="ブックマークに追加" title="ブックマークに追加" style="display:none !important;"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1z"></path></svg></button>
<div class="home-quick-actions" aria-label="クイック操作">
<button class="btn icon-only-btn" type="button" aria-label="メモ" title="メモ" onclick="openMemoPage()"><i data-lucide="memo"></i></button>
<button class="btn icon-only-btn" type="button" aria-label="ブックマーク" title="ブックマーク" onclick="openBookmarkPage()"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1z"></path></svg></button>
</div>
</header>
<main id="app-main">
<section class="view active" id="view-home">
<div class="notification-bar" id="notification-area"></div>
<div class="dashboard-header">
<div>
<h2 id="current-date-display">
    2026年3月16日
</h2>
<p id="status-greeting" style="
    margin:1;
">
    今日はどんな1日だったかな？さっそく記録しよう！
</p>
</div>
</div>
<div class="card">
<div style="display:flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
<div style="display:flex; align-items:center; gap:8px; min-width:0; flex-wrap:wrap;"><h3 id="home-list-title" style="margin:0;">最近の日記</h3></div>
<div class="chart-controls" style="margin:0;">
<button class="chart-btn active" id="btn-show-diaries" onclick="switchHomeList('diary')">📝</button>
<button class="chart-btn" id="btn-show-schedules" onclick="switchHomeList('schedule')">📅</button>
</div>
</div>
<div id="recent-diaries"></div>
<div class="hidden" id="recent-schedules"></div>
</div>
<div class="card" id="flashback-card" style="display:none;">
<h3 style="margin:0 0 10px 0;">過去の日記</h3>
<div id="flashback-container"></div>
</div>
<div class="card">
<h3 style="margin-top: 0; margin-bottom: 0;">感情ヒートマップ</h3>
<div id="streak-display" style="text-align: right; margin-top: 0; margin-bottom: 8px; font-weight: bold; font-size: 0.9em; line-height: 1.2; min-height: 1.2em; visibility: hidden;"></div>
<div class="heatmap-container" id="heatmap"></div>
<div style="font-size: 0.7rem; margin-top:10px; display:flex; gap:10px; justify-content: center;">
<div id="streak-container" style="text-align: right; margin-bottom: 8px; font-weight: bold; color: var(--primary-color);">
</div>
</div>
<b><span>今日の記録が、明日の彩りになる。</span></b>
</div>
<div class="card">
<div class="stats-chart-header">
<div class="stats-chart-main">
<div class="stats-chart-period">
<select aria-label="統計期間" id="stats-period-select" onchange="setChartPeriod(this.value)" style="padding:5px 8px; border-radius:7px; border:1px solid var(--border-color, #ddd); background:var(--card-bg, #fff); color:var(--text-color, inherit); font-size:1em; font-weight:bold; cursor:pointer;">
<option value="month">今月</option>
<option value="7">過去1週間</option>
<option value="30">過去1ヶ月間</option>
<option value="100">過去100日間</option>
<option value="all">すべての期間</option>
</select>
</div>
<div class="stats-chart-title">
<h3 id="stats-title" style="margin:0; white-space:nowrap; font-size:1em; font-weight:bold;">の統計</h3>
</div>
</div>
<div class="chart-controls">
<button class="chart-btn active" onclick="setChartType('doughnut', this)">◯</button>
<button class="chart-btn" onclick="setChartType('bar', this)">| |</button>
<button class="chart-btn" onclick="setChartType('line', this)">/\/</button>
</div>
</div>
<p style="font-size: 0.8rem; margin-bottom: 5px;">投稿数: <span id="stat-count-month">0</span>件</p>
<div style="height: 370px; position: relative;">
<div class="mood-chart-scroll" id="mood-chart-scroll">
<div class="mood-chart-inner" id="mood-chart-inner">
<canvas id="moodChart"></canvas>
</div>
</div>
</div>
</div>
</section>
<section class="view" id="view-diaries">
<div class="card search-container">
<div class="search-row-1">
<input id="search-input" placeholder="日記を検索..." style="flex:1; min-width:0; padding:10px 2px; border:none; border-bottom:1px solid var(--primary-color); border-radius:0; background:transparent; color:var(--text-color, inherit); outline:none; box-shadow:none;" type="text"/>
<div class="date-picker-trigger" onclick="event.preventDefault(); const picker=this.querySelector('input[type=month]'); if (picker) { try { if (picker.showPicker) picker.showPicker(); else picker.focus(); } catch (e) { picker.focus(); } }">
<i data-lucide="calendar-search" style="width:20px; height:20px;"></i>
<input id="search-date-input" onchange="filterBySpecificDate(this.value)" type="month" aria-label="月で絞り込む"/>
</div>
</div>
<div class="mood-filter-container">
<span class="mood-filter-item" data-filter-mood="1" onclick="toggleMoodFilter(1)">😭</span>
<span class="mood-filter-item" data-filter-mood="2" onclick="toggleMoodFilter(2)">😡</span>
<span class="mood-filter-item" data-filter-mood="3" onclick="toggleMoodFilter(3)">😐</span>
<span class="mood-filter-item" data-filter-mood="4" onclick="toggleMoodFilter(4)">😊</span>
<span class="mood-filter-item" data-filter-mood="5" onclick="toggleMoodFilter(5)">🤩</span>
</div>
</div>
<div id="diary-controls" style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px; flex-wrap:wrap; gap:10px;">
<h3 id="diary-total-count" style="margin:0;"> 0 件</h3>
<select class="kawaii-select" id="diary-sort" onchange="changeDiarySort(this.value)">
<option value="new">新しい順</option>
<option value="old">古い順</option>
<option value="titleAsc">タイトル昇順</option>
<option value="latestViewed">最近見た順</option>
</select>
</div>
<div id="diary-pagination-top-area" style="display:none; justify-content:center; gap:12px; margin-bottom:20px; flex-wrap:wrap;">
<button class="btn" id="diary-prev-top-btn" onclick="prevDiaryPage()">◀ 前へ</button>
<span id="diary-page-info-top"></span>
<button class="btn" id="diary-next-top-btn" onclick="nextDiaryPage()">次へ ▶</button>
</div>
<div id="all-diaries-list"></div>
<div id="diary-pagination-area" style="display:flex; justify-content:center; gap:12px; margin-top:20px; flex-wrap:wrap;">
<button class="btn" id="diary-prev-btn" onclick="prevDiaryPage()">◀ 前へ</button>
<span id="diary-page-info"></span>
<button class="btn" id="diary-next-btn" onclick="nextDiaryPage()">次へ ▶</button>
</div>
</section>
<section class="view" id="view-bookmarks">
<div class="card">
<div id="bookmark-controls" style="display:flex; justify-content:space-between; align-items:center; margin-bottom:1rem; gap:10px; flex-wrap:wrap;">
<div style="display:flex; align-items:center; gap:8px;">
<button class="btn back-text-btn" aria-label="戻る" title="戻る" onclick="switchTab('home')" type="button">戻る</button>
<h3 id="bookmark-total-count" style="margin:0;"> 0 件のブックマーク</h3>
</div>
<select class="kawaii-select" id="bookmark-sort" onchange="changeBookmarkSort(this.value)">
<option value="new">新しい順</option>
<option value="old">古い順</option>
<option value="titleAsc">タイトル昇順</option>
<option value="latestViewed">最近見た順</option>
</select>
</div>
<div id="bookmark-pagination-top" style="display:none; justify-content:center; gap:12px; margin:0 0 20px; flex-wrap:wrap;">
<button class="btn" id="bookmark-top-prev-btn" onclick="prevBookmarkPage()">◀ 前へ</button>
<span id="bookmark-top-page-info"></span>
<button class="btn" id="bookmark-top-next-btn" onclick="nextBookmarkPage()">次へ ▶</button>
</div>
<div id="bookmark-list"></div>
<div id="bookmark-pagination-area" style="display:none; justify-content:center; gap:12px; margin-top:20px; flex-wrap:wrap;">
<button class="btn" id="bookmark-prev-btn" onclick="prevBookmarkPage()">◀ 前へ</button>
<span id="bookmark-page-info"></span>
<button class="btn" id="bookmark-next-btn" onclick="nextBookmarkPage()">次へ ▶</button>
</div>
</div>
</section>

<section class="view" id="view-memos">
<div class="card memo-page-card">
    <div class="memo-page-header">
        <button class="btn memo-back-btn" type="button" onclick="closeMemoPage()" aria-label="戻る" title="戻る">戻る</button>
        <h3 id="memo-total-count" style="margin:0;">メモ 0 件</h3>
        <button class="btn btn-primary memo-new-btn" type="button" onclick="openMemoEditor()" aria-label="新規作成" title="新規作成">新規作成</button>
    </div>

    <div id="memo-list"></div>
    <div id="memo-empty" style="display:none; text-align:center; opacity:.6; padding:40px 20px;">
        まだメモはありません
    </div>
</div>
</section>

<section class="view" id="view-memo-editor">
<div class="card memo-editor-card">
    <div class="memo-editor-top">
        <button class="btn" type="button" onclick="cancelMemoEditor()" aria-label="戻る" title="戻る">戻る</button>
        <button class="btn btn-primary" type="button" onclick="saveMemo()">保存</button>
    </div>

    <input id="memo-title-input" class="memo-title-input" type="text" placeholder="タイトル" autocomplete="off"/>
    <div class="memo-editor-tools">
        <button class="tool-btn" type="button" onclick="execCmd('bold')"><b>B</b></button>
        <button class="tool-btn" type="button" onclick="execCmd('italic')"><i>I</i></button>
        <button class="tool-btn memo-checklist-toggle" id="memo-checklist-toggle" type="button" onclick="toggleMemoChecklistMode()">
            <span aria-hidden="true">☑</span> チェックリスト
        </button>
    </div>

    <div id="memo-content" class="memo-content-editor" contenteditable="true" data-placeholder="ここにメモを書きましょう..."></div>
    <div id="memo-editor-char-count" class="memo-char-count">0文字</div>

    <div id="memo-checklist-panel" class="memo-checklist-panel" style="display:none;">
        <div class="memo-checklist-heading">
            <strong>チェックリスト</strong>
            <button class="btn memo-checklist-add" type="button" onclick="addMemoChecklistItem()"><i data-lucide="plus"></i> 項目を追加</button>
        </div>
        <div id="memo-checklist-items"></div>
    </div>

    <div id="memo-delete-area" style="display:none; margin-top:1.25rem; padding-top:1rem; border-top:1px solid var(--border-color, #ddd);">
        <button class="btn btn-danger" id="memo-delete-btn" style="width:100%;" type="button">削除</button>
    </div>
</div>
</section>

<section class="view" id="view-memo-viewer">
<div class="card memo-viewer-card">
    <div class="memo-viewer-top">
        <button class="btn" type="button" onclick="closeMemoViewer()" aria-label="戻る" title="戻る">戻る</button>
        <button class="btn btn-primary" id="memo-viewer-edit-btn" type="button" onclick="editCurrentMemo()">
            編集する
        </button>
    </div>
    <div class="memo-viewer-date" id="memo-viewer-date"></div>
    <h2 id="memo-viewer-title" class="memo-viewer-title"></h2>
    <div id="memo-viewer-content" class="memo-viewer-content"></div>
    <div id="memo-viewer-checklist" class="memo-viewer-checklist" style="display:none;">
        <div class="memo-viewer-checklist-heading"><strong>チェックリスト</strong></div>
        <div id="memo-viewer-checklist-items"></div>
    </div>
    <div id="memo-viewer-char-count" class="memo-char-count">0文字</div>
</div>
</section>

<section class="view" id="view-viewer">
<div class="card">
<div style="display:flex; justify-content: space-between; margin-bottom:1rem;">
<button class="btn" onclick="switchTab(viewerReturnTabId || 'lastTabId')">戻る</button>
<div style="display:flex; align-items:center; gap:8px;">

<button class="btn btn-primary" id="viewer-edit-btn">編集する</button>
</div>
</div>
<div style="display:flex; justify-content: space-between; align-items: center;">
<span class="diary-date" id="viewer-date"></span>
<span id="viewer-mood" style="font-size: 1.5rem;"></span>
</div>
<h2 id="viewer-title" style="margin: 8px 0 10px 0;"></h2>
<div id="viewer-tags" style="margin-bottom: 1rem;"></div>
<div style="
    display:flex;
    flex-direction:column;
">
<div id="viewer-content" style="
        line-height:1.65;
        white-space:pre-wrap;
        word-break:normal;
        overflow-wrap:normal;
        max-width:100%;
        box-sizing:border-box;
    "></div>

<div class="viewer-images-wrap">
<div class="viewer-images" id="viewer-images"></div>
<div aria-live="polite" class="viewer-images-counter" id="viewer-images-counter">1 / 1</div>
</div>
<div id="viewer-char-count" style="
    margin-top:8px;
    color:var(--primary-color);
    font-size:0.83rem;
    font-weight:700;
    opacity:0.85;

    width:100%;
    display:flex;
    justify-content:flex-start;
">
    0文字
</div>
</div>
</div>
</section>
<section class="view" id="view-calendar">
<div class="card">
<div style="display:flex; justify-content: space-between; align-items: center; margin-bottom:1rem;">
<button class="btn" onclick="changeMonth(-1)">&lt;</button>
<div style="position:relative; text-align:center;">
<h3 id="calendar-month-year" style="margin:0; cursor:pointer;">2024年3月</h3>
<input id="calendar-goto-input" onchange="gotoCalendarMonth(this.value)" style="position:absolute; top:0; left:0; width:100%; height:100%; opacity:0; cursor:pointer;" type="month"/>
</div>
<button class="btn" onclick="changeMonth(1)">&gt;</button>
</div>
<div class="calendar-grid" id="calendar-header">
<div>日</div><div>月</div><div>火</div><div>水</div><div>木</div><div>金</div><div>土</div>
</div>
<div class="calendar-grid" id="calendar-body"></div>
</div>
<div id="selected-day-entries" style="margin-top:1rem;"></div>
</section>
<section class="view" id="view-gallery">
<div id="gallery-header-row" style="display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap; margin-bottom:12px;">
<h3 id="gallery-total-count" style="margin:0;"> 0 枚のギャラリー</h3>
<div id="gallery-sort-area" style="display:flex; justify-content:flex-end; align-items:center; gap:10px; flex-wrap:wrap; margin-left:auto;">
<select class="kawaii-select" id="gallery-sort" onchange="changeGallerySort(this.value)">
<option value="new">新しい順</option>
<option value="old">古い順</option>
<option value="latestViewed">最近見た順</option>
</select>
</div>
</div>
<div class="gallery-grid" id="gallery-container"></div>
<div id="gallery-pagination-area" style="
        display:flex;
        justify-content:center;
        align-items:center;
        gap:12px;
        margin-top:20px;
        flex-wrap:wrap;
    ">
<div style="display:flex; justify-content:center; align-items:center; gap:12px; margin-top:20px; flex-wrap:wrap;">
<button class="btn" id="gallery-prev-btn" onclick="prevGalleryPage()">◀ 前へ</button>
<span id="gallery-page-info"></span>
<button class="btn" id="gallery-next-btn" onclick="nextGalleryPage()">次へ ▶</button>
</div>
</div></section>
<section class="view" id="view-tags">
<div id="tag-header-row" style="display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap; margin-bottom:12px;">
<h3 id="tag-total-count" style="margin:0;"> 0 件のタグ</h3>
<div id="tag-cloud-sort-area" style="display:none; justify-content:flex-end; align-items:center; gap:10px; margin-left:auto; margin-bottom:0;">
<select class="kawaii-select" id="tag-cloud-sort" onchange="changeTagCloudSort(this.value)" aria-label="タグの並び替え">
<option value="countDesc">件数の多い順</option>
<option value="countAsc">件数の少ない順</option>
<option value="titleAsc">タイトル昇順</option>
</select>
</div>
<div class="hidden" id="tag-filter-area" style="display:flex; justify-content:flex-end; align-items:center; gap:10px; flex-wrap:wrap; margin-left:auto; margin-bottom:0;">
<select class="kawaii-select" id="tag-sort" onchange="changeTagSort(this.value)">
<option value="new">新しい順</option>
<option value="old">古い順</option>
<option value="titleAsc">タイトル昇順</option>
<option value="latestViewed">最近見た順</option>
</select>
</div>
</div>
<div class="hidden" id="tag-back-area" style="margin-bottom:12px;">
<button class="btn back-text-btn" aria-label="戻る" title="戻る" onclick="backToTagList()">戻る</button>
</div>
<div class="card" id="tags-cloud"></div>
<div id="tag-pagination-top-area" style="display:none; justify-content:center; gap:12px; margin-bottom:20px; flex-wrap:wrap;">
<button class="btn" id="tag-prev-top-btn" onclick="prevTagPage()">◀ 前へ</button>
<span id="tag-page-info-top"></span>
<button class="btn" id="tag-next-top-btn" onclick="nextTagPage()">次へ ▶</button>
</div>
<div id="tag-filtered-results"></div>
<div class="hidden" id="tag-pagination-area" style="display:flex; justify-content:center; gap:12px; margin-top:20px; flex-wrap:wrap;">
<button class="btn" id="tag-prev-btn" onclick="prevTagPage()">◀ 前へ</button>
<span id="tag-page-info"></span>
<button class="btn" id="tag-next-btn" onclick="nextTagPage()">次へ ▶</button>
</div>
</section>
<section class="view" id="view-settings">

<div class="card">
<div class="setting-row">
<span><strong>テーマデザイン</strong></span>
<select class="kawaii-select" id="theme-select" onchange="setTheme(this.value)">
<option value="default">クラシック</option>
<option value="yumekawa">ゆめかわ</option>
<option value="dark">ダーク</option>
<option value="night">夜空</option>
<option id="option-edamame" style="display: none;" value="edamame">えだまめ</option>
<option id="option-lucky" style="display: none;" value="lucky">ラッキー</option>
<option id="option-devil" style="display: none;" value="devil">デビル</option>
<option id="option-scholar" style="display:none;" value="scholar">アルファベータ</option>
<option id="option-terminal" style="display:none;" value="terminal">タイムテーブル
</option>
<option id="option-master" style="display: none;" value="master">モダンノート</option>
<option id="option-legend" style="display: none;" value="legend">レジェンド</option>
<option id="option-cosmos" style="display: none;" value="cosmos">ギャラクシー</option>
</select>
</div>
<div class="card data-management-card">
<h4>データ管理</h4>





<div class="setting-row" id="auto-sync-row" style="display:none;">
<div class="data-management-description">
<strong>データ自動保存</strong>
<div class="data-management-help">設定済みのJSONバックアップへ、現在のデータをすぐに上書きします。</div>
</div>
<div class="data-management-actions" style="display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end;">
<button class="btn btn-primary" onclick="retryAutoBackup()" type="button">今すぐ接続</button>

</div>
</div>

<div class="setting-row" id="manual-backup-row" style="display:none;">
<div class="data-management-description">
<strong>バックアップ</strong>
<div class="data-management-help">データ自動保存を利用できない環境では、JSONファイルを手動で保存できます。</div>
</div>
<button id="manual-backup-button" class="btn btn-primary" onclick="exportData()" type="button">今すぐ保存</button>
</div>

<div class="setting-row">
<div class="data-management-description">
<strong>JSONから復元</strong>
<div class="data-management-help">既存のJSONバックアップを選択して、この端末のデータを復元します。</div>
</div>
<button class="btn btn-primary" onclick="restoreFromAutoBackupPicker()" type="button">データ復元</button>
<input class="hidden" id="restore-backup-file" accept=".json,application/json" onchange="restoreFromAutoBackup(event)" type="file"/>
</div>

<div class="setting-row export-settings-row">
<div class="data-management-description">
<strong>エクスポート</strong>
<div class="data-management-help">日記を読み返せるHTMLとして書き出します。</div>
</div>
<button class="btn export-settings-btn" onclick="exportAllDiariesHtml()" type="button">
<span>データ書出し</span>
</button>
</div>

<div class="setting-row">
<div class="data-management-description">
<strong>全データ初期化</strong>
<div class="data-management-help">日記や予定など、すべての記録を削除します。設定済みのJSONバックアップファイル自体は削除しません。</div>
</div>
<button class="btn btn-danger" onclick="startFullInitialization()" style="background-color: #e94560; color: white;">
    初期化する
</button>
</div>
</div>
<div class="card">
<h4>セキュリティ</h4>
<div class="setting-row">
<span>パスコード変更</span>
<button class="btn" onclick="changePassword()">設定する</button>
</div>
<div class="setting-row">
<span>パスコード画面</span>
<select class="kawaii-select" id="startup-password-select" onchange="setStartupPasswordRequirement(this.value)">
<option value="required">表示する</option>
<option value="skip">スキップする</option>
</select>
</div>
<div style="font-size:0.78rem; opacity:0.7; margin: -2px 0 10px;">
                    「スキップする」を選ぶと、次回起動・更新時からパスコード画面を省略します。
                </div>
</div>
<div class="card">
<h4>サポート</h4>

<div class="setting-row" onclick="switchTab('about')" style="cursor: pointer;">
<span><strong>このアプリについて / 使い方ガイド</strong></span>
<i data-lucide="chevron-right"></i>
</div>
</div>
<div id="storageProtectionCard" class="card storage-protection-card">
                    <h4 class="storage-protection-title">データ保護確認</h4>
                    <p class="storage-protection-description">永続ストレージを利用し、ブラウザによるストレージの自動削除からデータを保護します。</p>
                    <div class="storage-protection-row">
    <span>自動バックアップ</span>
    <span style="text-align:right;">
        <span id="autoBackupStatus" class="storage-status-value storage-status-warning">未設定</span>
        <span id="autoBackupLastSync" class="data-management-help" style="display:block;">—</span>
    </span>
</div>
<div class="storage-protection-row">
                        <span>永続ストレージ</span>
                        <span id="storageProtectionStatus" class="storage-status-value">有効化を確認中…</span>
                    </div>
                    <div class="storage-protection-row">
                        <span title="保存済みの日記・予定・メモの暗号化済みレコードサイズの合計">使用容量</span>
                        <span id="storageUsageStatus">—</span>
                    </div>
                    <div class="storage-protection-row">
                        <span>保存可能容量</span>
                        <span id="storageQuotaStatus">—</span>
                    </div>
                    
                </div></div></section>
<section class="view" id="view-about">
<div class="card">
<div style="display:flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;">
<button class="btn back-text-btn" aria-label="戻る" title="戻る" onclick="handleSupportBack()">戻る</button>
</div>
<div style="line-height: 1.8; font-size: 0.95rem;">

<div class="support-accordion-group support-overview-fixed"><div class="support-accordion-summary">📓 でじ帖 - Offline Diary とは</div><div class="support-accordion-group-body">
<p>
        「でじ帖(でじちょう)」は、インターネット上の喧騒から切り離された、あなただけのために用意された<strong>「オフライン完結型ダイアリー」</strong>です。
        SNSで誰かの反応を気にしたり、クラウドサービスに個人データを預けたりすることに、ふと疲れを感じることはありませんか？
    </p>
<p>
        本アプリは、そんな現代において、自分の思考と純粋に向き合える「静かな場所」を提供することを目指して開発されました。
        単なる日記帳としての機能を超え、あなたの日常を記録し、自己理解を深めるためのパートナーとなることを意図しています。
    </p>
<p>このアプリ名の由来は「デジタル」を意味する「でじ」と、手帳や記録帳を表す「帖」を組み合わせて作られています。
単なるメモアプリや作業ツールではなく、<strong>“自分の日常や感情、思い出を静かに積み重ねていく記録帳”</strong>のような雰囲気を表した名前です。</p>
</div></div><details class="support-accordion-group support-one-level"><summary>💡 でじ帖の基本理念</summary><div class="support-accordion-body">
<h4 style="margin: 16px 0 8px;">1. なぜ「オフライン」なのか</h4>
<p>
            一般的な日記アプリの多くは、データを運営会社のサーバーに送信します。しかし「でじ帖」は、あなたが入力した一文字、添付した一枚の写真を、決して外へは出しません。
            データはすべて、あなたがお使いのデバイスの内部（ブラウザの保存領域）にのみ、隔離保存されます。<br/>
            この「手元にしかない」という不自由さこそが、「誰にも絶対に見られない」という安心感をつくり、あなたの最も素直な言葉を引き出す鍵となります。<br/>
            ( ※このように説明しておりますが、実際は開発者である私の技術力不足により外部接続のような開発を進めることができない、ということがオフラインである最大の理由となります。これによって利用者の皆様には少々不便な思いをお掛けしてしまう機能が一部存在しておりますが、何卒ご了承ください。)
        </p>
<h4 style="margin: 16px 0 8px;">2. 記憶の彩りを可視化する</h4>
<p>
            私たちは、毎日たくさんの感情を抱いて生きています。しかし、その多くは時間の経過とともに霧散してしまいます。
            「でじ帖」は、文章だけでなく「5段階の感情アイコン」や「写真」を組み合わせることで、その時の心の色彩を鮮明に保存します。<br/>
            積み重ねた日々は「ヒートマップ」や「グラフ」として可視化され、数ヶ月後に振り返ったとき、自分でも気づかなかった心のバイオリズムやパターンなどを、客観的なデータとして発見できるはずです。
        </p>
<h4 style="margin: 16px 0 8px;">3. 自由で心地よい空間づくり</h4>
<p>
            長く使い続けていただくために、デザインやゲーミフィケーションにもこだわりました。
            あなたの今の気分にフィットする多彩な<strong>テーマデザイン(全12種類)</strong>を用意しています。
            また、連続更新カウント機能や特定のアクションを起こすことによって新しいカラーテーマが解放される仕組みも実装しているので、日記を書くモチベーションを高めることができます。
            お気に入りの喫茶店でノートを広げるような感覚で、いつでもどこでも、自分だけの日記”帖”を開いてください。
        </p>
</div>
</details><details class="support-accordion-group support-one-level"><summary>📖 使い方と機能の詳細ガイド</summary><div class="support-accordion-group-body">
<p>「でじ帖」は、単なる日記帳以上の体験を提供するために設計されています。主な4つの機能について、その詳細な活用方法を解説します。</p>
<div>
<div class="support-accordion-static-item"><div class="support-accordion-static-title">1. 感情と記憶を刻む「日記保存」</div>
<p>
                画面右下の万年筆ボタン、またはカレンダーの各日付から日記を作成できます。
                最大の特徴は、その日の気分を5段階のアイコンで選択できる点です。言葉にできないモヤモヤや、最高にハッピーな瞬間を直感的に記録してください。
                テキストエリアでは文字数制限を気にせず、思いのままに綴ることができます。また、画像は複数枚の同時添付に対応しており、日常の風景を視覚的にも残せます。(ただし、お使いのデバイスによっては日記1枚につき大量の枚数の写真保存や数千文字を超える文字数などが原因で、本アプリ及びデバイスの動作が重くなる可能性があります。)
                入力されたデータは、保存ボタンを押した瞬間にブラウザのIndexedDBという高速なデータベースに書き込まれます。
                <br/>また、保存した日記は「日記」ページから振り返ることができます。アプリ内動作の高速化と一覧の見やすさを両立するため、日記は1ページにつき30件、タグは15件、ギャラリーは30件ずつ表示するページネーション形式を採用しています。さらに検索機能やその日の感情フィルターで日記を絞ることができるため、より詳しく過去の日記を検索することができます。
            </p>
</div><div class="support-accordion-static-item"><div class="support-accordion-static-title">2. 予定を自由にデザインできる「カレンダーと予定管理」</div>
<p>
                カレンダー画面では、過去の記録を振り返るだけでなく、未来の予定を「タスク」として登録できます。
                予定がある日にはカレンダー上にドットが表示され、一目でスケジュールの密度が把握可能です。
                過去の日記と未来の予定が一つの時間軸でつながることで、あなたの生活の全体像を可視化します。
            </p>
</div><div class="support-accordion-static-item"><div class="support-accordion-static-title">3. 自己理解を深める「統計と分析」</div>
<p>
                記録が蓄積されると、ホーム画面の「統計」タブが真価を発揮します。
            </p>
            <p>
                <strong>・感情ヒートマップ：</strong> 100日間の記録頻度と感情の起伏が、タイルの色（5種類）で表現されます。どの時期に自分が活動的だったか、あるいは休息が必要だったかが視覚的に分かります。
            </p>
            <p>
                <strong>・感情推移グラフ：</strong> 一定期間の気分の波をラインチャートで表示します。週単位、月単位でのメンタルの安定度を確認するセルフケアツールとして活用してください。
            </p>
            <p>
                これらのデータは、すべて端末内でリアルタイムに計算・生成されており、プライバシーを保ったまま高度な分析が可能です。
            </p>
</div><div class="support-accordion-static-item"><div class="support-accordion-static-title">4. あなたらしさを彩る「カスタマイズ機能」</div>
<p>
                設定画面の「テーマ変更」から、アプリ全体の雰囲気を一瞬で切り替えることができます。
                気分転換の「夜空」、集中力を高めるシンプルな「ダーク」、明るくポップな「ゆめかわ」など、その時の気分や周囲の明るさに合わせて最適なUIを選択してください。
                また、フォントサイズや表示の細部も、あなたが長く使い続けたいと思える心地よい空間になるよう調整されています。
            </p>
</div></div>
</div></details><details class="support-accordion-group support-one-level"><summary>🧭 さらに詳しい機能ガイド</summary><div class="support-accordion-group-body">
<p>
        「でじ帖」には、日記を書く・読むだけではなく、長期間にわたって記録を整理し、探し、振り返り、保存するための細かな機能が用意されています。
        ここでは、通常の紹介では説明しきれていない便利な機能や、知っておくとより快適に使える仕組みをまとめます。
    </p>
<div style="margin-bottom: 2rem;">
<details class="support-accordion-group support-accordion-nested"><summary class="support-accordion-summary">📝 記録を探す・整理する</summary><div class="support-accordion-body">
<h4 style="margin: 16px 0 8px;">1. 日記を「探す」ための検索・絞り込み</h4>
<p>
            日記が増えても目的の記録を見つけやすいよう、「日記」ページには検索機能が用意されています。
            タイトルや本文だけでなく、登録したタグなども活用して、過去の記録を絞り込めます。
            さらに、その日の気分によるフィルターにも対応しているため、「あのとき何を書いたか」だけでなく、
            「どんな気分だった日に何を書いたか」という探し方もできます。
        </p>
<p>
            日記本文などに「#キーワード」と入力すると、表示されたハッシュタグをタップしてブラウザで検索できます。たとえば「#旅行」と書いておけば、「旅行」の検索結果をブラウザで開けます。
        </p>
<p>
            検索文字列は入力された表記をそのまま比較するだけではなく、検索用の正規化処理を通して扱われます。
            そのため、ひらがな・カタカナの表記ゆれや英字の大文字・小文字などを意識しすぎずに検索できるよう工夫されています。
        </p>

<h4 style="margin: 16px 0 8px;">2. タグで記録を「分類」する</h4>
<p>
            日記には複数のタグを付けることができ、タグ一覧から特定のテーマだけをまとめて振り返れます。
            例えば「学校」「旅行」「音楽」「勉強」など、自分なりの分類を作っておくと、
            日付順だけでは見つけにくい記録をテーマ単位で読み返せます。
            タグ一覧にも並び替え・ページ移動の仕組みがあり、記録量が増えても一覧が一度に膨大にならないよう設計されています。
        </p>
<h4 style="margin: 16px 0 8px;">3. 日記・タグ・写真の「ページネーション」</h4>
<p>
            記録が何百件、何千件と増えた場合でも、すべてを一画面に一度に表示しない仕組みを採用しています。
            日記一覧とタグ一覧はページ単位で表示され、ギャラリーも別のページ単位で写真を表示します。
            これにより、長期間使い続けた場合でも画面の情報量を抑え、目的のページへ移動しやすくしています。
        </p>
<p>
            一覧には並び替え機能もあり、新しい順・古い順などから目的に合った見方へ切り替えられます。
        </p>
<h4 style="margin: 16px 0 8px;">4. 「最近見た順」で写真を振り返るギャラリー</h4>
<p>
            ギャラリーでは、日記に添付した写真を日記本文とは別に一覧で振り返れます。
            新しい順・古い順に加えて「最近見た順」に切り替えられるため、
            さっき見返した写真や、最近気になった思い出をもう一度探すときにも便利です。
        </p>
<p>
            写真は拡大表示にも対応しており、拡大画面では前後の画像へ移動できます。
            PC・スマートフォンのどちらでも写真を大きく確認しやすいように作られています。
        </p>
<h4 style="margin: 16px 0 8px;">5. カレンダーは「記録」と「予定」を同じ時間軸で管理</h4>
<p>
            カレンダーから特定の日付を選んで、その日の日記を新規作成することもできます。
            「今日は何を書こう」と思ったときだけでなく、特定の日付の記録を先に用意したい場合にも利用できます。
        </p>
      <h4 style="margin: 16px 0 8px;">6. ブックマークで大切な日記をすぐ見つける</h4>
<p>
            「あとでもう一度読み返したい」「特に大切な記録として残しておきたい」という日記には、ブックマークを付けられます。
            日記の閲覧画面にあるブックマークボタンから追加・解除でき、ブックマークした日記は専用の「ブックマーク」ページにまとめて表示されます。
        </p>
<p>
            ブックマーク一覧では、日付順などの並び替えにも対応しているため、保存しておきたい記録が増えても目的の日記を探しやすくなっています。
            ブックマークは日記そのものに紐づいて保存されるため、日記を編集してもブックマーク状態は維持されます。
        </p>
      <h4 style="margin: 16px 0 8px;">7. すぐに残したい情報を保存する「メモ」</h4>
<p>
        「メモ」は、日記とは分けて、ちょっとした文章や一時的に残しておきたい情報をすぐ保存できる独立した記録機能です。
        ホーム画面のメモボタンから開くことができ、メモにはタイトルと本文を付けて保存できます。
        メモ一覧では更新日時の新しいものから表示され、メモをタップすると閲覧画面で本文を読み返せます。
    </p>
<p>
        メモにはチェックリストも追加でき、項目ごとの完了状態を閲覧画面から切り替えられます。
        本文中にURLを入力した場合は閲覧時にリンクとして扱われるため、参照先をすぐ開くこともできます。
        作成できるメモは最大5個までで、不要になったメモは編集画面から削除できます。
        日記とは別枠で管理されるため、「日記として残すほどではないが、今すぐ手元に置いておきたい情報」を記録する用途に向いています。
    </p>
</div></details><details class="support-accordion-group support-accordion-nested"><summary class="support-accordion-summary">📊 記録を振り返る</summary><div class="support-accordion-body">
<h4 style="margin: 16px 0 8px;">8. 統計画面は「記録量」と「気分」の両方を見る</h4>
<p>
            グラフには表示期間や表示方法を切り替えるための機能もあり、
            短期間の変化を細かく見る使い方と、長期間の傾向を見る使い方を切り替えられます。
            ヒートマップの各日付を操作して、その日の記録を確認することもできます。
        </p>
<h4 style="margin: 16px 0 8px;">9. 日記作成を助ける「テンプレート」</h4>
<p>
            編集画面にはテンプレート機能があり、毎回ゼロから文章を考えなくても、
            決まった形式の記録を書き始められます。
            日常の記録、簡単なメモ、一言記録など、複数のテンプレートから選択して本文へ挿入できます。
        </p>
<p>
            テンプレートは現在のカーソル位置を考慮して挿入されるため、
            すでに書き始めた文章の途中へ追加したり、必要な場所から記録を続けたりできます。
        </p>
<h4 style="margin: 16px 0 8px;">10. 写真は保存時に軽量化して容量を抑える</h4>
<p>
            写真を添付するときは、画像プレビューで保存前の状態を確認できます。
            不要な写真はプレビュー段階で取り除くこともできます。
            また、保存時には画像をそのまま巨大なデータとして保持し続けないよう、リサイズ処理が行われます。
        </p>
<p>
            写真を多用する場合でも、アプリ側で一定の軽量化を行うことで、
            長期間の利用に伴うストレージ負荷を抑えることを意識した設計になっています。
        </p>
<h4 style="margin: 16px 0 8px;">11. 閲覧画面から写真・本文をまとめて振り返る</h4>
<p>
            保存した日記は閲覧画面で、日付・気分・本文・タグ・添付画像をまとめて確認できます。
            本文中のURLなどは閲覧時にリンクとして扱えるようになっており、
            記録の中に残しておいたWeb上の情報へアクセスしやすくしています。
        </p>
</div></details><details class="support-accordion-group support-accordion-nested"><summary class="support-accordion-summary">💾 記録を保存・守る</summary><div class="support-accordion-body">
<h4 style="margin: 16px 0 8px;">12. 日記をエクスポート</h4>
<p>
            「日記をエクスポート」では、蓄積した<strong>すべての日記</strong>を、アプリのデータそのものとは別に、
            後からブラウザで読み返せるHTML形式としてひとつにまとめて保存できます。
            自分の記録集として、いつでも読み返せる形で残せます。
        </p>
<p>
            書き出されたHTMLは単体で開くことができ、日記ページと同じ仕組みの検索バー、
            表記揺れに配慮した検索、日付による絞り込み、感情による絞り込みに対応しています。
        </p>
<p>
            このHTML書き出しは「復元用バックアップ」とは目的が異なります。
            アプリへ戻すためのデータ保存には「バックアップ」を、
            人が読み返すための保存版を作るには「日記をエクスポート」を使い分けてください。
        </p>
<h4 style="margin: 16px 0 8px;">13. JSONバックアップの使い分け</h4>
<p>
            でじ帖のJSONバックアップには、<strong>自動バックアップ（ファイル上書き）</strong>と<strong>手動バックアップ（ファイル別途保存）</strong>があります。
            自動保存に対応している環境では、設定した <strong>dejicho_auto_backup.json</strong> を最新データへ自動更新でき、「今すぐ接続」から任意のタイミングで同期することもできます。
            自動保存に対応していない環境や、上書きを利用できない状態では、「バックアップ」から新しいJSONファイルを保存してください。
        </p>
<p>
            JSONバックアップは、機種変更時のデータ移行や、万一のデータ消失に備えた復元用として利用できます。
            保存したJSONファイルを「バックアップから復元」から読み込むことで、日記・メモ・予定などのデータを引き継げます。
            HTML書き出しは「読むため」、JSONバックアップは「戻すため」と考えると分かりやすいです。
        </p>
<h4 style="margin: 16px 0 8px;">14. バックアップ通知は「あとで保存する」にも対応</h4>
<p>
            自動保存が利用できない状態で、最後のバックアップから<strong>2週間以上</strong>経過すると、ホーム画面に「バックアップのお願い」が表示されます。
            すぐに保存できない場合は「あとで保存する」を利用でき、その日は通知を抑えつつ、翌日以降はバックアップ状況に応じて再び確認できます。
        </p>
<h4 style="margin: 16px 0 8px;">15. パスコード・本人確認・起動時スキップ</h4>
<p>
            アプリには起動時のパスコード保護があり、設定からパスコードを変更できます。
            さらに本人確認用のパスコード・合言葉・ヒントを設定しておくことで、
            パスコードを忘れた場合に備えた復旧手段を用意できます。
        </p>
<p>
            一方、毎回の認証が不要だと感じる場合は、設定から起動時のパスコード画面をスキップする設定も選択できます。
            これは利便性を優先するための機能なので、共有端末などでは利用環境をよく確認して設定してください。
        </p>
<h4 style="margin: 16px 0 8px;">16. 「全データ初期化」は意図しない削除を防ぐ多段階確認</h4>
<p>
            アプリ内の全データを消去する機能は、通常の削除とは区別されています。
            現在のパスコード、設定した本人確認パスコード、さらに最終確認の入力を順番に求めることで、
            誤操作による全記録の消去を防ぐ仕組みになっています。
        </p>
<p>
            この操作はバックアップとは完全に別物で、一度実行するとアプリ内の記録をまとめて消去するため、
            実行前には必ず必要なバックアップが残っていることを確認してください。
        </p>
</div></details><details class="support-accordion-group support-accordion-nested"><summary class="support-accordion-summary">🎨 自分好みに使い続ける</summary><div class="support-accordion-body">
<h4 style="margin: 16px 0 8px;">17. 気分・連続記録・行動によって解放されるテーマ</h4>
<p>
            「でじ帖」には、使い続けるほど選択肢が増えていくテーマ解放システムがあります。
            一定日数の連続記録、特定の気分の記録数、長文の日記、予定の登録数など、
            アプリ内でさまざまな条件を達成すると新しいテーマが解放されます。
        </p>
<p>
            つまり、テーマ変更は単なる色変更ではなく、「記録を続けた結果として新しいデザインが増える」
            小さなコレクション要素としても機能しています。
            解放されたテーマは設定画面から選択できます。
        </p>
<h4 style="margin: 16px 0 8px;">18. 気分に合わせてテーマとフォントを変更</h4>
<p>
            また、文字の表示設定も用意されているため、長時間使う場合は読みやすさを優先した設定に調整できます。
        </p>
<h4 style="margin: 16px 0 8px;">19. ホーム画面は「今日の記録」だけでなく継続状況も確認</h4>
<p>
            ホームでは、保存した日記の状況や連続記録など、現在の利用状況をまとめて確認できます。
            今日まだ日記を書いていない場合と、すでに今日の記録を残している場合で表示内容が変わるため、
            「今日はまだ書いていない」ということにも気づきやすくなっています。
        </p>
<h4 style="margin: 16px 0 8px;">20. オフライン完結だからこそ、処理も端末内で完結</h4>
<p>
            日記の保存、検索、タグ整理、統計の計算などは、基本的に利用している端末側で処理されます。
            外部サービスに依存せず、インターネット接続がない環境でも記録を扱えることが、
            「でじ帖」の大きな特徴です。
        </p>
<p>
            その一方で、端末やブラウザの保存領域・性能の影響を直接受けるため、
            「便利だから何も管理しなくてよいアプリ」ではありません。
            大切な記録ほど定期的にバックアップを取り、写真や不要なデータを整理しながら使うことをおすすめします。
        </p>
</div></details>
</div>
</div></details>
<details class="support-accordion-group support-one-level"><summary>⚠️ 安全に使い続けるための重要事項</summary><div class="support-accordion-group-body">
<p>
        「でじ帖」を長期間使い続けるためには、オフラインアプリ特有の性質を理解し、適切な管理を行う必要があります。以下の5つのポイントを必ず守ってください。
    </p>

<div style="margin-bottom: 2rem;">
<div class="support-accordion-static-item"><div class="support-accordion-static-title">1. データのバックアップと「消失」のリスク回避</div>
<p>
            本アプリは、Googleなどの外部サーバーにデータを保存しません。データはすべて、お使いのブラウザ内の「IndexedDB」という領域に隔離されて保存されています。これは高いプライバシーを保証する一方で、以下のような場合にデータが完全に消失するリスクを伴います。
        </p>
<ul>
<li><strong>ブラウザ閲覧履歴の「Cookieと他のサイトデータ」の削除を実行したとき。(要注意)</strong></li>
<li>お使いのデバイスのストレージが極端に不足し、OSによってキャッシュが強制削除されたとき。</li>
<li>デバイスの紛失、水没、故障により、端末自体が操作不能になったとき。</li>
<li><strong>言うまでもありませんが、設定に置かれている「全データ初期化」ボタンは禁断の果実です。紛失防止で4段階認証を設けていますが、取扱いに十分気をつけてください。</strong></li>
</ul>
<p>
<strong>【バックアップの仕組み】</strong><br/>
            でじ帖のバックアップには、<strong>自動バックアップ（同期）</strong>と<strong>手動バックアップ</strong>の2つの方法があります。使える方法は端末・ブラウザによって異なります。
        </p>
<ul>
<li><strong>自動バックアップに対応している環境：</strong> 初回設定で保存先のフォルダとJSONファイルを指定すると、<strong>dejicho_auto_backup.json</strong>へ最新のデータを自動的に上書きします。設定画面の「今すぐ接続」から、必要なときに手動で最新状態へ同期することもできます。自動保存が利用できる間は、手動の「バックアップ」は利用できません。</li>
<li><strong>自動バックアップに対応していない環境：</strong> 保存先を選択する自動保存は利用できません。その代わり、設定の「バックアップ」から、その時点のデータを新しいJSONファイルとして保存できます。ホーム画面には、最後のバックアップから<strong>2週間以上</strong>経過すると「バックアップのお願い」が表示されます。</li>
<li><strong>自動保存が一時的に利用できない場合：</strong> 保存先へのアクセス権が失われた場合なども、自動保存が利用できない状態として扱われ、手動バックアップを利用できます。</li>
</ul>
<p>
            自動保存で使用する <strong>dejicho_auto_backup.json</strong> は、毎回新しいファイルを増やすのではなく、同じファイルを最新データで更新します。一方、手動の「バックアップ」は、その都度新しいJSONバックアップファイルを保存します。
        <br/><br/>
            どちらの方法でも、バックアップファイル自体が端末の故障・紛失などで失われる可能性があります。大切な記録は、必要に応じてUSBメモリ、外付けストレージ、信頼できるクラウドストレージなど、別の場所にもコピーして保管してください。別の端末へ移行するときは、保存しておいたJSONバックアップを「データ復元」から読み込むことで、日記・メモ・予定などのデータを復元できます。
        </p>
</div><div class="support-accordion-static-item"><div class="support-accordion-static-title">2. パスコードと本人確認設定の厳重管理</div>
<p>
            あなたのプライバシーを守る「パスコード」は、強力な暗号化の役割を果たしています。開発者であっても、あなたの端末内のパスコードを外部からリセットすることは物理的に不可能です。
        </p>
<p>
            もしパスコードを忘れてしまった場合、あらかじめ設定した「本人確認（合言葉）」が最後のパスとなります。
            合言葉やヒントを設定する際は、「自分にとってずっと変わることのない事実」かつ「他人が推測しにくいもの」を選んでください。
            また、パスコード自体を忘れないよう、物理的なノートやパスワード管理アプリに控えておくことを強く推奨します。
        </p>
</div><div class="support-accordion-static-item"><div class="support-accordion-static-title">3. 動作環境の維持とブラウザの互換性</div>
<p>
            ブラウザの技術は日々進化しています。現在は快適に動作していても、数年後のブラウザアップデートにより挙動が変わる可能性があります。
        </p>
<ul>
<li><strong>推奨環境：</strong> 常に最新バージョンのブラウザ（Chrome、Safari等）を使用してください。</li>
<li><strong>機種変更時の移行：</strong> 新しい端末へ移行する際は、保存しておいた <strong>dejicho_auto_backup.json</strong> を新しい端末で「バックアップから復元」から読み込むことで、これまでの記録を引き継ぐことができます。</li>
<li><strong>ストレージの空き容量：</strong> 画像を多く保存する場合、ブラウザの保存容量制限に達することがあります。定期的に不要な画像を整理するか、端末のストレージに余裕を持たせてください。</li>
</ul>
</div><div class="support-accordion-static-item"><div class="support-accordion-static-title">4. 長文・写真データの蓄積による「動作の重さ」と「容量制限」</div>
<p>
            「でじ帖」を数年使い続け、数千件の日記や数ギガバイトに及ぶ写真データを保存した場合、オフラインアプリ特有の挙動が発生することがあります。
        </p>
<div>
<p><strong>【ストレージ容量の壁】</strong><br/>
            ブラウザの保存領域（IndexedDB）には、端末の空き容量に応じた制限があります(一般的にデバイス本体の50%に相当する容量)。特に高画質な写真を毎日複数枚保存し続けると、数ヶ月から数年で上限に達する可能性があります。容量が一杯になると、新しい日記が保存できなくなる、あるいは古いデータから破損するリスクが生じます。</p>
<p><strong>【動作速度への影響】</strong><br/>
            日記の件数が膨大になると、起動時の読み込みや、統計グラフの生成、キーワード検索に時間がかかるようになります。これは、クラウドサーバーではなく、あなたのスマホやPCのパワーだけで全ての計算処理を行っているためです。</p>
<p><strong>【推奨する使用方法】</strong></p>
<ul>
<li><strong>写真の最適化：</strong> 記録に残す写真は、そのままのサイズではなく、スクリーンショットやリサイズした軽量なものを添付することを推奨します。また、このアプリ内でも画像保存時に画質を0.7倍にリサイズする処理を行っています。</li>
<li><strong>不要な写真の整理：</strong> 定期的に過去の日記を振り返り、重要度の低い添付画像を削除することで、ストレージの健康状態を保つことができます。</li>
<li><strong>書き出し機能の活用：</strong> 数年分のデータが溜まったら、一度「バックアップ」して外部デバイスなどに永久保存版として保管し、アプリ内を整理して「第2章」として新しく使い始めるのも、動作を軽快に保つための一つのテクニックです。</li>
</ul>
</div>
<div class="support-accordion-static-item"><div class="support-accordion-static-title">5. ホーム画面に追加して使う（推奨）</div>
<p>
    でじ帖を本来の使い勝手で利用するために、まず<strong>ホーム画面にアイコンを追加し、アプリとして使える状態にしてください。</strong>
    ブラウザのタブから開くだけで済ませず、ホーム画面に追加したアイコンから起動する使い方を基本としてください。対応している環境では、アプリとしてインストールできます。
</p>
<p>
    <strong>Chrome（Android）</strong><br/>
    1. Chromeででじ帖を開きます。<br/>
    2. 画面右上の「︙」（3つの点）をタップします。<br/>
    3. メニューから「ホーム画面に追加」または「アプリをインストール」を選びます。<br/>
    4. 表示された確認画面で「追加」または「インストール」をタップします。
</p>
<p>
    <strong>Safari（iPhone・iPad）</strong><br/>
    1. Safariででじ帖を開きます。<br/>
    2. 画面下部（iPadでは画面上部の場合もあります）の共有ボタン（四角から上向き矢印）をタップします。<br/>
    3. 共有メニューを上にスクロールし、「ホーム画面に追加」を選びます。<br/>
    4. 表示名などを確認し、右上の「追加」をタップします。
</p>
<p>
    <strong>Chrome（iPhone・iPad）</strong><br/>
    1. Chromeででじ帖を開きます。<br/>
    2. メニューの共有アイコン、または「共有」をタップします。<br/>
    3. 共有メニューから「ホーム画面に追加」を選び、画面の案内に従って追加します。<br/>
    ※表示位置や項目名は、ChromeやiOSのバージョンによって異なる場合があります。
</p>
<p>
    <strong>ご注意：</strong> ホーム画面への追加は、日記データのバックアップや端末間の同期の代わりにはなりません。
    でじ帖の記録は利用中の端末・ブラウザの保存領域に保管されるため、引き続き定期的なバックアップをおすすめします。
</p>
</div>
</div></div>
</div></details>
<details class="support-accordion-group support-one-level"><summary>⚖️ 利用ガイドラインと免責事項</summary><div class="support-accordion-group-body">
<p>
        「でじ帖」をご利用いただくにあたり、以下のガイドラインを遵守してください。本アプリは、ユーザーと開発者の信頼関係に基づいた安全な空間を目指しています。
    </p>
<div style="margin-bottom: 2rem;">
<div class="support-accordion-static-item"><div class="support-accordion-static-title">1. 著作権と知的財産権の取り扱い</div>
<p>
            本アプリ「でじ帖」を構成するプログラム、デザイン等の知的財産権は、開発者に帰属します。ユーザーは個人利用の範囲内で自由に本アプリを使用できますが、以下の行為を禁止します。
        </p>
<ul>
<li>本アプリのプログラム（HTML/JS/CSS）を無断で改変し、自身のサービスとして再配布・販売すること。</li>
<li>「でじ帖」の名称を使用して、公式であるかのように誤認させる活動を行うこと。</li>
</ul>
</div><div class="support-accordion-static-item"><div class="support-accordion-static-title">2. 自己責任の原則（重要）</div>
<p>
            「でじ帖」は、利便性とプライバシーを追求するために「オフライン完結型」を採用しています。そのため、以下の事項についてはユーザー自身の責任となります。
        </p>
<ul>
<li><strong>データ消失への対応：</strong> 端末の故障、ブラウザのキャッシュ削除、誤操作によるデータ消失。</li>
<li><strong>パスワード管理：</strong> 本人確認設定やパスコードの紛失により、データにアクセスできなくなった場合。</li>
<li><strong>物理的な盗難：</strong> 端末が物理的に盗難され、内容が第三者に閲覧された場合。</li>
</ul>
<p>
            開発者は、本アプリの使用によって生じた直接的、間接的な損害（精神的苦痛、情報の流出、金銭的損失など）について、一切の賠償責任を負わないものとします。
        </p>
</div><div class="support-accordion-static-item"><div class="support-accordion-static-title">3. データの取り扱いとプライバシー方針</div>
<p>
            本アプリは、設計思想として「ユーザーのデータを収集しない」ことを掲げています。
        </p>
<ul>
<li><strong>外部通信の不在：</strong> 日記の内容、写真、設定情報はすべてお使いのブラウザ内部にのみ保存され、外部サーバーへ送信されることはありません。</li>
<li><strong>クッキー（Cookie）等の利用：</strong> 解析や広告のためのクッキーは使用していません。プライバシーを侵害する追跡は一切行われません。</li>
</ul>
</div>
</div>
</div></details>
<p style="text-align: center; margin-top: 2rem; opacity: 0.6;">
                Dedicated to Poteto 🐾 (愛犬・ぽてとへ)
            <br/>To my beloved companion, who filled my life with love and happiness.
    <br/><br/>ver 3.7.2 © 2026 でじ帖プロジェクト
    <br/>Developed by northern maiko (北の舞妓さん)
            </p>
</div>
</div></section>
<section class="view" id="view-editor">
<div class="card editor-container">
<div style="display:flex; justify-content: space-between;">
<button class="btn" onclick="cancelEditor()">キャンセル</button>
<button class="btn btn-primary" onclick="saveDiary()">保存</button>
</div>
<input id="diary-title" placeholder="タイトル" style="font-size:1.2rem; padding:10px; border:none; border-bottom:2px solid var(--primary-color); outline:none; background:transparent;" type="text"/>
<input id="diary-date-input" type="date"/>
<div id="diary-only-fields">
<div class="mood-selector">
<button class="mood-btn" onclick="setMood(1)" type="button">😭</button>
<button class="mood-btn" onclick="setMood(2)" type="button">😡</button>
<button class="mood-btn" onclick="setMood(3)" type="button">😐</button>
<button class="mood-btn" onclick="setMood(4)" type="button">😊</button>
<button class="mood-btn" onclick="setMood(5)" type="button">🤩</button>
</div>
<div class="toolbar">
<button class="tool-btn" onclick="execCmd('bold')"><b>B</b></button>
<button class="tool-btn" onclick="execCmd('italic')"><i>I</i></button>
<select class="tool-btn" id="templateSelect">
<option value="">テンプレートを選択</option>
<optgroup label="日常">
<option value="daily">日常テンプレ</option>
<option value="memo">記録テンプレ</option>
<option value="once">一言テンプレ</option>
</optgroup>
　　<optgroup label="タスク">
<option value="study">勉強テンプレ</option>
<option value="work">仕事テンプレ</option>
 　　　 <option value="activity">作業テンプレ</option>
</optgroup>
<optgroup label="健康">
<option value="health">体調テンプレ</option>
<option value="exercise">運動テンプレ</option>
<option value="meal">食事テンプレ</option>
</optgroup>
<optgroup label="趣味">
<option value="hobby">遊びテンプレ</option>
<option value="recommend">推し活テンプレ</option>
<option value="travel">旅行テンプレ</option>
　　　　</optgroup>
<optgroup label="ネタ">
<option value="sense">五感テンプレ</option>
<option value="frustrate">愚痴テンプレ</option>
<option value="last">遺言テンプレ</option>　　
    </optgroup>
</select>
<button class="tool-btn" onclick="insertSelectedTemplate()" type="button">
テンプレ挿入
</button>
<button class="tool-btn" onclick="toggleCustomTemplateManager()" type="button" style="display:none !important;">オリジナルテンプレート作成</button>
</div>
<style>
#custom-template-manager {
  opacity: 0;
  transform: translateY(-6px);
  transition: opacity .22s ease, transform .22s ease;
  will-change: opacity, transform;
}
#custom-template-manager.custom-template-panel-visible {
  opacity: 1;
  transform: translateY(0);
}
#custom-template-manager.custom-template-panel-closing {
  opacity: 0;
  transform: translateY(-6px);
  pointer-events: none;
}
.custom-template-panel-heading {
  display:flex; align-items:center; justify-content:space-between; gap:12px;
  margin-bottom:8px; font-weight:700;
}
.custom-template-close {
  flex:0 0 auto; display:inline-flex; align-items:center; justify-content:center;
  min-width:32px; min-height:32px; padding:4px 10px;
  border:1px solid color-mix(in srgb, var(--primary-color, #98602e) 20%, transparent);
  border-radius:999px; background:color-mix(in srgb, var(--primary-color, #98602e) 8%, var(--card-bg, #fff));
  color:var(--primary-color, #98602e); font:inherit; font-size:.82rem; font-weight:600;
  cursor:pointer; transition:background .18s ease, transform .18s ease;
}
.custom-template-close:hover { background:color-mix(in srgb, var(--primary-color, #98602e) 15%, var(--card-bg, #fff)); }
.custom-template-close:active { transform:scale(.97); }
@media (prefers-reduced-motion: reduce) {
  #custom-template-manager { transition:none; }
}
.custom-template-delete,
.custom-template-edit {
  flex: 0 0 auto;
  border: 1px solid color-mix(in srgb, var(--primary-color, #98602e) 22%, transparent);
  border-radius: 999px;
  padding: 6px 13px;
  background: color-mix(in srgb, var(--primary-color, #98602e) 10%, var(--card-bg, #fff));
  color: var(--primary-color, #98602e);
  font: inherit;
  font-size: .82rem;
  font-weight: 600;
  cursor: pointer;
  transition: background .18s ease, transform .18s ease, border-color .18s ease;
}
.custom-template-edit { margin-right:0; }
.custom-template-delete:hover,
.custom-template-edit:hover {
  background: color-mix(in srgb, var(--primary-color, #98602e) 17%, var(--card-bg, #fff));
  border-color: color-mix(in srgb, var(--primary-color, #98602e) 34%, transparent);
}
.custom-template-delete:active,
.custom-template-edit:active { transform: scale(.97); }
</style>
<div id="custom-template-manager" class="hidden" aria-hidden="true" style="margin:10px 0 14px;padding:14px;border:1px solid var(--border-color,#ddd);border-radius:12px;background:var(--card-bg,rgba(255,255,255,.5));">
  <div class="custom-template-panel-heading"><span>オリジナルテンプレを作成</span><button class="custom-template-close" type="button" onclick="closeCustomTemplateManager()" aria-label="オリジナルテンプレート画面を閉じる">閉じる ×</button></div>
  <input id="custom-template-name" type="text" maxlength="40" placeholder="テンプレート名" style="width:100%;box-sizing:border-box;margin-bottom:8px;padding:9px;border:1px solid #ccc;border-radius:8px;background:var(--bg-color,white);color:var(--text-color,inherit);">
  <textarea id="custom-template-content" rows="5" maxlength="8000" placeholder="挿入したい文章を入力（改行もそのまま使えます）" style="width:100%;box-sizing:border-box;margin-bottom:8px;padding:9px;border:1px solid #ccc;border-radius:8px;resize:vertical;background:var(--bg-color,white);color:var(--text-color,inherit);"></textarea>
  <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
    <button id="custom-template-save-button" class="btn btn-primary" type="button" onclick="addCustomDiaryTemplate()">テンプレートを保存</button>
    <button id="custom-template-cancel-edit" class="custom-template-delete" type="button" onclick="cancelEditCustomDiaryTemplate()" hidden>編集をキャンセル</button>
  </div>
  <div id="custom-template-list" style="margin-top:12px;"></div>
</div>
</div>
<div class="toolbar" id="schedule-format-toolbar" style="display:none;">
<button class="tool-btn" type="button" onclick="execCmd('bold')" aria-label="太字" title="太字"><b>B</b></button>
<button class="tool-btn" type="button" onclick="execCmd('italic')" aria-label="斜体" title="斜体"><i>I</i></button>
</div>
<div contenteditable="true" id="diary-content" placeholder="ここに本文を入力しましょう"></div>
<div id="char-count" style="text-align: left; font-size: 0.85rem; color: var(--primary-color); margin-top: 6px; font-weight: 500;">
    0 文字
</div>
<div id="diary-only-footer">
<span id="diary-tags-underline-wrap" style="display:inline-block; position:relative; width:60%; margin-top:10px; vertical-align:middle;"><input id="diary-tags" placeholder="タグ (カンマ[,]区切り)" style="display:block; box-sizing:border-box; width:100%; padding:6px 2px; font-size:0.8rem; border:0; border-radius:0; background:transparent; color:var(--text-color, inherit); margin:0; outline:none; box-shadow:none;" type="text"/></span>
<div id="image-upload-zone">
<p style="font-size:0.8rem; margin-bottom:0;">添付は複数枚可能です
                        </p>
<label class="image-pick-btn">
<i data-lucide="camera" style="width:25px; height:25px;"></i>
                            写真を選ぶ
                            <input accept="image/*" class="hidden" id="diary-images" multiple="" onchange="handleImagePreview(event)" type="file"/>
</label>
<div id="image-previews" style="display:flex; gap:5px; margin-top:15px; overflow-x:auto;"></div>
</div>
</div>
<div id="editor-delete-area" style="display:none; margin-top:1.25rem; padding-top:1rem; border-top:1px solid var(--border-color, #ddd);">
<button class="btn btn-danger" id="editor-delete-btn" style="width:100%;" type="button">削除</button>
</div>
</div>
</section>
</main>
<div class="fab-container">
<div class="fab-menu" id="fab-menu">
<div class="fab-menu-item" onclick="openEditor('schedule')"><i data-lucide="calendar-plus"></i>予定を立てる</div>
<div class="fab-menu-item" onclick="openEditor('diary')"><i data-lucide="pen"></i>日記を書く</div>
</div>
<div class="fab" id="fab-main" onclick="toggleFabMenu()"><i data-lucide="pen-tool"></i></div>
</div>
<nav id="tab-bar">
<div class="tab-item active" onclick="switchTab('home')"><i data-lucide="home"></i><span>ホーム</span></div>
<div class="tab-item" onclick="switchTab('diaries')"><i data-lucide="book-open"></i><span>日記</span></div>
<div class="tab-item" onclick="switchTab('calendar')"><i data-lucide="calendar"></i><span>カレンダー</span></div>
<div class="tab-item" onclick="switchTab('gallery')"><i data-lucide="image"></i><span>ギャラリー</span></div>
<div class="tab-item" onclick="switchTab('tags')"><i data-lucide="tag"></i><span>タグ</span></div>
<div class="tab-item" onclick="switchTab('settings')"><i data-lucide="settings"></i><span>設定</span></div>
</nav>
<script>
        let diaries = [];
        let schedules = [];
        // 起動時認証が有効な場合、ユーザーデータの読み込みを認証完了まで待機させる。
        let startupUnlockResolver = null;
        let startupDataReadyResolver = null;
        let startupDataReadyPromise = Promise.resolve();
        // 起動時は背景CSSと認証・データ読み込みを優先し、テーマ演出は最後に一度だけ開始する。
        let startupThemeEffectsReady = false;
        let themeEffectsFrame = 0;
        
        let cachedSortedDiaries = null; 
        let diaryMap = new Map();      
        let scheduleMap = new Map();   
        let diaryDateMap = new Map();
        let scheduleDateMap = new Map();
        
        let config = { password: '', startupPasswordRequired: true, theme: 'default', font: 'font-standard', customColors: null, chartType: 'doughnut', chartPeriod: 'month', homeListMode: 'diary', lastBackup: null, backupReminderSkippedAt: null, autoSyncReminderSkippedAt: null, backupFileHandle: null, backupDirectoryHandle: null, autoBackupEnabled: false, backupSyncStatus: 'unconfigured', backupLastSync: null, backupDisconnectedSince: null, recoverySet: false, recoveryReminderDismissed: false, customRecoveryHint: '', authPasswordHash: null, authRecoveryPassHash: null, authRecoveryWordHash: null, hasUnlockedLegend: false, hasUnlockedEdamame: false, hasUnlockedMaster: false, hasUnlockedDevil: false, hasUnlockedLucky: false, hasUnlockedTerminal: false, hasUnlockedScholar: false, hasUnlockedOriginalTemplates: false, scheduleCreationCount: 0 };
        let currentEditingId = null;
        let bookmarkPage = 1;
        const BOOKMARK_PAGE_SIZE = 30;
        let bookmarkSortOrder = 'new';
        let memos = [];
        let memoTabs = [];
        let activeMemoTabId = null;
        let currentEditingMemoId = null;
        let memoEditorReturnViewId = 'memos';
        let memoChecklistDraft = [];
        // チェックリストの表示・保存を項目データとは独立して管理する。
        let memoChecklistEnabled = false;
        
        let viewerReturnTabId = 'lastTabId';


        
        function dismissNotificationImmediately(area, callback) {
            if (!area) {
                if (callback) callback();
                return;
            }

            area.onclick = null;
            area.style.display = 'none';
            area.innerHTML = '';

            if (callback) callback();
        }

        
        
        function fadeOutSpecialNotification(area, callback) {
            if (!area) {
                if (callback) callback();
                return;
            }

            area.classList.add('notification-special-fade-out');
            area.onclick = null;

            setTimeout(() => {
                area.style.display = 'none';
                area.innerHTML = '';
                area.classList.remove('notification-special-fade-out');
                area.style.transform = '';
                if (callback) callback();
            }, 280);
        }

        
        
        function supportsAutomaticBackup() {
            return typeof window.showDirectoryPicker === 'function';
        }

        function hasAutomaticBackupConfigured() {
            return supportsAutomaticBackup() && !!config.backupFileHandle && typeof config.backupFileHandle.createWritable === 'function';
        }

        // 自動バックアップが「設定されている」だけでなく、現在この端末から
        // 実際に保存先へアクセスできる状態かを確認する。
        // 設定画面を開いた際、手動バックアップUIと状態表示が同時に
        // 同じFileSystemHandleへ問い合わせないよう、進行中の確認だけ共有する。
        let automaticBackupPermissionCheck = null;
        async function queryAutomaticBackupPermission(handle) {
            if (!handle || typeof handle.queryPermission !== 'function') return 'denied';
            if (!automaticBackupPermissionCheck) {
                automaticBackupPermissionCheck = Promise.resolve()
                    .then(() => handle.queryPermission({ mode: 'readwrite' }))
                    .finally(() => { automaticBackupPermissionCheck = null; });
            }
            return automaticBackupPermissionCheck;
        }

        async function isAutomaticBackupUsable() {
            if (!hasAutomaticBackupConfigured()) return false;
            const handle = config.backupFileHandle;
            if (typeof handle.queryPermission !== 'function') return false;
            try {
                return (await queryAutomaticBackupPermission(handle)) === 'granted';
            } catch (error) {
                console.warn('自動バックアップのアクセス権確認に失敗しました:', error);
                return false;
            }
        }

        // 設定アイコンの連打などで権限確認が重複した場合、
        // 古い非同期処理が新しい表示状態を上書きしないようにする。
        let manualBackupUIRequestId = 0;

        async function updateManualBackupUI() {
            const requestId = ++manualBackupUIRequestId;
            const manualRow = document.getElementById('manual-backup-row');
            const manualButton = document.getElementById('manual-backup-button');
            const autoRow = document.getElementById('auto-sync-row');

            // 手動バックアップの項目自体は常に残す。
            if (manualRow) manualRow.style.display = 'flex';

            // 権限確認が終わるまでボタンの現在の状態を維持する。
            // 保存先が「設定済み」という理由だけで先に無効化すると、
            // 実際にはアクセス権がない場合、確認完了後に有効へ戻って点滅する。
            const usable = await isAutomaticBackupUsable();

            // 後から開始した確認がある場合、この古い結果ではUIを更新しない。
            if (requestId !== manualBackupUIRequestId) return;

            // 権限確認後に最終状態を一度だけ反映する。
            const manualLocked = usable || autoBackupSyncInProgress;
            if (manualButton) {
                manualButton.disabled = manualLocked;
                manualButton.setAttribute('aria-disabled', manualLocked ? 'true' : 'false');
                manualButton.classList.toggle('manual-backup-disabled', manualLocked);
                manualButton.title = manualLocked
                    ? '自動バックアップが利用可能または同期中のため、手動バックアップは現在利用できません。'
                    : '現在のデータを新しいJSONバックアップとして保存します。';
            }

            if (autoRow) {
                // 権限を「許可しない」にしても保存先情報を保持している限り、
                // 再接続待機中として「今すぐ同期」を表示し続ける。
                // 保存先ハンドルが残っている限り、権限喪失・書き込み失敗・
                // ハンドルの無効化のいずれでも再接続UIを隠さない。
                // 以前は pending の場合だけ表示していたため、error状態や
                // queryPermission失敗時に再接続手段そのものが消えていた。
                const reconnectAvailable = !!config.backupFileHandle;
                autoRow.style.display = (usable || reconnectAvailable) ? 'flex' : 'none';
            }
        }

        function skipBackupNotification(event) {
            if (event) event.stopPropagation();

            
            
            config.backupReminderSkippedAt = Date.now();
            saveConfig();

            const area = document.getElementById('notification-area');
            fadeOutSpecialNotification(area);
        }
        function skipAutoSyncNotification(event) {
            if (event) event.stopPropagation();
            config.autoSyncReminderSkippedAt = Date.now();
            saveConfig();
            const area = document.getElementById('notification-area');
            fadeOutSpecialNotification(area);
        }
        let lastTabId = 'home';
        let editorReturnViewId = 'home';
        let currentEditingType = 'diary';
        let selectedMood = 4;
        let activeMoodFilter = null; 
        let tempImages = [];
        let currentGalleryImage = null;
let galleryNavigationItems = null;
let diaryViewerNavigationItems = null;
        let calendarDate = new Date();
        let galleryPage = 1;
const GALLERY_PAGE_SIZE = 30;
let gallerySortOrder = 'new';
let diaryPage = 1;
let tagPage = 1;
const DIARY_PAGE_SIZE = 30;
let diarySortOrder = 'new';
const TAG_PAGE_SIZE = 15;
let tagSortOrder = 'new';
let tagCloudSortOrder = 'countDesc';
let currentTag = null;
        
        const DB_NAME = 'dejichoDB';
        const DB_VERSION = 4;
        let db;
        // 全データ初期化中にバックグラウンド処理がDBを再接続・再作成しないための保護フラグ。
        let fullInitializationInProgress = false;
        // 同じでじ帖を開いている別タブにも初期化を通知し、古いメモリ上のデータが再保存されるのを防ぐ。
        const fullResetChannel = (typeof BroadcastChannel !== 'undefined')
            ? new BroadcastChannel('dejicho-full-reset') : null;
        if (fullResetChannel) {
            fullResetChannel.addEventListener('message', (event) => {
                if (event.data?.type === 'prepare') {
                    fullInitializationInProgress = true;
                    if (db) { try { db.close(); } catch (_) {} db = null; }
                } else if (event.data?.type === 'complete') {
                    location.reload();
                }
            });
        }

        function setMood(n) {
    selectedMood = n;
    
 
    document.querySelectorAll('.mood-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
   
    const buttons = document.querySelectorAll('.mood-btn');
    if(buttons[n-1]) {
        buttons[n-1].classList.add('active');
    }
}
     function getLocalDateString(dateObj) {
    return `${dateObj.getFullYear()}-${
        String(dateObj.getMonth()+1).padStart(2,'0')
    }-${
        String(dateObj.getDate()).padStart(2,'0')
    }`;
}

// このページを開いた時点の日付。ページを閉じていた間に過ぎた日付では解放しない。
const flashbackSessionStartDate = getLocalDateString(new Date());

function isPastLocalDate(dateStr) {
    if (!dateStr) return false;
    return dateStr < getLocalDateString(new Date());
}

function isFutureLocalDate(dateStr) {
    if (!dateStr) return false;
    return dateStr > getLocalDateString(new Date());
}

// YYYY-MM-DD形式と実際の年月日が一致するかを厳密に確認する。
// input[type="date"]で不正な手入力が空文字として扱われた場合も保存時に検知する。
function isValidCalendarDate(dateStr) {
    if (typeof dateStr !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return false;
    const [year, month, day] = dateStr.split('-').map(Number);
    const date = new Date(Date.UTC(year, month - 1, day));
    return date.getUTCFullYear() === year
        && date.getUTCMonth() === month - 1
        && date.getUTCDate() === day;
}
   
function invalidateCaches() {
    cachedSortedDiaries = null;
    diaryMap = new Map(diaries.map(d => [d.id, d]));
    scheduleMap = new Map(schedules.map(s => [s.id, s]));
    
    diaryDateMap = new Map();
    diaries.forEach(d => {
        if (!diaryDateMap.has(d.date)) {
            diaryDateMap.set(d.date, []);
        }
        diaryDateMap.get(d.date).push(d);
    });
    
    scheduleDateMap = new Map(schedules.map(s => [s.date, s]));

    if (config.hasUnlockedLegend) {
        const opt = document.getElementById('option-legend');
        if (opt) opt.style.display = 'block';
    }
if (config.hasUnlockedEdamame) {
    const opt = document.getElementById('option-edamame');
    if (opt) opt.style.display = 'block';
}
if (config.hasUnlockedLucky) {
    const opt = document.getElementById('option-lucky');
    if (opt) opt.style.display = 'block';
}
if (config.hasUnlockedDevil) {
    const opt = document.getElementById('option-devil');
    if (opt) opt.style.display = 'block';
}
if (config.hasUnlockedTerminal) {
    const opt = document.getElementById('option-terminal');
    if (opt) opt.style.display = 'block';
}
if (config.hasUnlockedScholar) {
    const opt = document.getElementById('option-scholar');
    if (opt) opt.style.display = 'block';
}
if (config.hasUnlockedMaster) {
    const opt = document.getElementById('option-master');
    if (opt) opt.style.display = 'block';
}
}
        function getSortedDiaries() {
            if (!cachedSortedDiaries) {
                cachedSortedDiaries = [...diaries].sort((a,b) => b.date.localeCompare(a.date));
            }
            return cachedSortedDiaries;
        }

        
        
        let autoBackupSyncInProgress = false;
        let autoBackupSyncQueued = false;
        // ユーザーが権限確認などをキャンセルした場合は、接続失敗通知を出さない。
        let autoBackupLastAttemptCancelled = false;
        let autoBackupInternalWrite = false;
        // ホーム画面の描画で解放条件を検出しても、その場では保存しない。
        // 次に日記・予定・メモが実際に変更されたときだけ設定をまとめて保存する。
        let pendingDashboardUnlockConfigSave = false;

        function bytesToBase64(bytes) {
            let binary = '';
            const chunk = 0x8000;
            for (let i = 0; i < bytes.length; i += chunk) binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
            return btoa(binary);
        }
        function base64ToBytes(base64) {
            const binary = atob(base64);
            const bytes = new Uint8Array(binary.length);
            for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
            return bytes;
        }
        async function deriveBackupAuthKey(recoveryPass, recoveryWord, salt) {
            const material = new TextEncoder().encode(String(recoveryPass) + '\u0000' + String(recoveryWord));
            const baseKey = await crypto.subtle.importKey('raw', material, 'PBKDF2', false, ['deriveKey']);
            return crypto.subtle.deriveKey({name:'PBKDF2', salt, iterations:250000, hash:'SHA-256'}, baseKey, {name:'AES-GCM', length:256}, false, ['encrypt','decrypt']);
        }
        async function encryptBackupAuth(configSource, recoveryPass, recoveryWord) {
            if (!configSource.recoverySet || !configSource.authRecoveryPassHash || !configSource.authRecoveryWordHash || !configSource.authPasswordHash) return null;
            if (recoveryPass == null || recoveryWord == null) return null;
            const salt = crypto.getRandomValues(new Uint8Array(16));
            const iv = crypto.getRandomValues(new Uint8Array(12));
            const key = await deriveBackupAuthKey(recoveryPass, recoveryWord, salt);
            const plain = JSON.stringify({
                authPasswordHash: configSource.authPasswordHash,
                authRecoveryPassHash: configSource.authRecoveryPassHash,
                authRecoveryWordHash: configSource.authRecoveryWordHash,
                recoverySet: !!configSource.recoverySet,
                customRecoveryHint: configSource.customRecoveryHint || ''
            });
            const ciphertext = await crypto.subtle.encrypt({name:'AES-GCM', iv}, key, new TextEncoder().encode(plain));
            return {version:1, algorithm:'AES-GCM', kdf:'PBKDF2-SHA-256', iterations:250000, salt:bytesToBase64(salt), iv:bytesToBase64(iv), ciphertext:bytesToBase64(new Uint8Array(ciphertext)), hint:configSource.customRecoveryHint || ''};
        }
        async function encryptPrimaryPasswordUpdate(passwordHash, recoveryPass) {
            if (!passwordHash || recoveryPass == null) return null;
            const salt = crypto.getRandomValues(new Uint8Array(16));
            const iv = crypto.getRandomValues(new Uint8Array(12));
            const key = await deriveBackupAuthKey(recoveryPass, '', salt);
            const ciphertext = await crypto.subtle.encrypt(
                {name:'AES-GCM', iv},
                key,
                new TextEncoder().encode(JSON.stringify(passwordHash))
            );
            return {version:1, algorithm:'AES-GCM', kdf:'PBKDF2-SHA-256', iterations:250000, salt:bytesToBase64(salt), iv:bytesToBase64(iv), ciphertext:bytesToBase64(new Uint8Array(ciphertext))};
        }
        async function decryptPrimaryPasswordUpdate(update, recoveryPass) {
            if (!update || update.version !== 1 || recoveryPass == null) return null;
            const salt = base64ToBytes(update.salt);
            const iv = base64ToBytes(update.iv);
            const ciphertext = base64ToBytes(update.ciphertext);
            const key = await deriveBackupAuthKey(recoveryPass, '', salt);
            const plain = await crypto.subtle.decrypt({name:'AES-GCM', iv}, key, ciphertext);
            const decoded = new TextDecoder().decode(plain);
            const passwordHash = JSON.parse(decoded);
            if (!isValidAuthHash(passwordHash)) throw new Error('最新パスコード情報が不正です');
            return passwordHash;
        }
        async function decryptBackupAuth(encryptedAuth, suppliedRecoveryPass = null, suppliedRecoveryWord = null) {
            if (!encryptedAuth || encryptedAuth.version !== 1) throw new Error('対応していない暗号化認証情報です');
            // バックアップ本体の復号時に入力済みの本人確認パスコードを再利用する。
            // 同じパスコードを二度入力させない。旧形式などで値が渡らない場合のみ入力を求める。
            const recoveryPass = suppliedRecoveryPass !== null
                ? suppliedRecoveryPass
                : prompt('バックアップから認証設定を復元します。\n本人確認パスコードを入力してください。');
            if (recoveryPass === null) throw new Error('認証情報の復元をキャンセルしました');
            const backupHint = encryptedAuth.hint ? `\n合言葉のヒント：${encryptedAuth.hint}` : '\n合言葉のヒント：設定されていません。';
            const recoveryWord = suppliedRecoveryWord !== null
                ? suppliedRecoveryWord
                : prompt(`本人確認の合言葉を入力してください。${backupHint}`);
            if (recoveryWord === null) throw new Error('認証情報の復元をキャンセルしました');
            try {
                const salt = base64ToBytes(encryptedAuth.salt);
                const iv = base64ToBytes(encryptedAuth.iv);
                const ciphertext = base64ToBytes(encryptedAuth.ciphertext);
                const key = await deriveBackupAuthKey(recoveryPass, recoveryWord, salt);
                const plain = await crypto.subtle.decrypt({name:'AES-GCM', iv}, key, ciphertext);
                const auth = JSON.parse(new TextDecoder().decode(plain));
                if (!auth.authPasswordHash || !auth.authRecoveryPassHash || !auth.authRecoveryWordHash) throw new Error('認証情報が不完全です');

                // 新形式では、パスコード変更時に本人確認パスコードを要求せず更新できるよう、
                // 最新の起動用パスコード検証ハッシュをメタデータとして保持する。
                // 旧形式の暗号化更新情報も後方互換のため引き続き読み込む。
                if (isValidAuthHash(encryptedAuth.primaryPasswordUpdateHash)) {
                    auth.authPasswordHash = encryptedAuth.primaryPasswordUpdateHash;
                } else if (encryptedAuth.primaryPasswordUpdate) {
                    try {
                        const latestHash = await decryptPrimaryPasswordUpdate(
                            encryptedAuth.primaryPasswordUpdate,
                            recoveryPass
                        );
                        if (latestHash) auth.authPasswordHash = latestHash;
                    } catch (updateError) {
                        console.warn('最新パスコード更新情報を復元できませんでした。バックアップ本体の認証情報を使用します。', updateError);
                    }
                }

                return auth;
            } catch (error) {
                if (error && error.message === '認証情報が不完全です') throw error;
                throw new Error('本人確認パスコードまたは合言葉が一致しないため、認証設定を復元できませんでした。');
            }
        }
        async function ensureEncryptedAuthBackup() {
            if (config.encryptedAuthBackup || !config.recoverySet || !config.authPasswordHash || !config.authRecoveryPassHash || !config.authRecoveryWordHash) return config.encryptedAuthBackup || null;
            const recoveryPass = prompt('既存の本人確認設定を安全にバックアップへ保存するため、本人確認パスコードを一度入力してください。\nこの入力自体は保存されません。');
            if (recoveryPass === null) return null;
            const recoveryWord = prompt('本人確認の合言葉を入力してください。');
            if (recoveryWord === null) return null;
            const encrypted = await encryptBackupAuth(config, recoveryPass, recoveryWord);
            if (encrypted) {
                config.encryptedAuthBackup = encrypted;
                await saveConfig();
            }
            return encrypted;
        }
        async function buildAutoBackupPayload() {
            const encryptedAuth = await ensureEncryptedAuthBackup();
            const backupConfig = { ...config };
            delete backupConfig.password;
            delete backupConfig.customRecoveryPass;
            delete backupConfig.customRecoveryWord;
            delete backupConfig.authPasswordHash;
            delete backupConfig.authRecoveryPassHash;
            delete backupConfig.authRecoveryWordHash;
            delete backupConfig.recoverySet;
            delete backupConfig.customRecoveryHint;
            delete backupConfig.encryptedAuthBackup;
            // 復号鍵本体・鍵ラップ情報はバックアップ本文の設定領域へ重複保存しない。
            // 鍵ラップ情報は暗号化エンベロープ側にのみ格納する。
            delete backupConfig.manualBackupKey;
            delete backupConfig.manualBackupKeyWrap;
            delete backupConfig.backupFileHandle;
            delete backupConfig.backupDirectoryHandle;
            const backupDiaries = (Array.isArray(diaries) ? diaries : []).map(diary => {
                const cleanDiary = { ...diary };
                delete cleanDiary.searchText;
                return cleanDiary;
            });
            return { version: 2, exportedAt: new Date().toISOString(), diaries: backupDiaries, schedules: Array.isArray(schedules) ? schedules : [], memos: Array.isArray(memos) ? memos : [], config: backupConfig, encryptedAuth: encryptedAuth || null, internalDataKeyEnvelope: await getInternalDataKeyBackupEnvelope() };
        }
        function formatAutoBackupTime(timestamp) {
            if (!timestamp) return '—';
            try { return new Date(timestamp).toLocaleString('ja-JP',{year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit'}); } catch(e) { return '—'; }
        }
        async function updateAutoBackupStatus() {

            const statusEl=document.getElementById('autoBackupStatus'), lastEl=document.getElementById('autoBackupLastSync');
            if(!statusEl||!lastEl)return;
            const handle=config.backupFileHandle;
            if(!handle||typeof handle.queryPermission!=='function'){statusEl.textContent='未設定';statusEl.className='storage-status-value storage-status-warning';lastEl.textContent='—';return;}
            try{
                const permission=await queryAutomaticBackupPermission(handle);
                if(permission!=='granted'){statusEl.textContent='再接続待機中';statusEl.className='storage-status-value storage-status-warning';}
                else if(config.backupSyncStatus==='error'){statusEl.textContent='再接続が必要です';statusEl.className='storage-status-value storage-status-warning';}
                else if(permission==='granted'&&config.backupSyncStatus==='ok'){statusEl.textContent='最新';statusEl.className='storage-status-value storage-status-good';}
                else if(permission==='granted'){statusEl.textContent='設定済み';statusEl.className='storage-status-value storage-status-good';}
                else{statusEl.textContent='再接続待機中';statusEl.className='storage-status-value storage-status-warning';}
            }catch(e){statusEl.textContent='再接続待機中';statusEl.className='storage-status-value storage-status-warning';}
            lastEl.textContent=formatAutoBackupTime(config.backupLastSync);
        }
        async function configureAutoBackupFile(){
    if(!supportsAutomaticBackup()){
        alert('このブラウザでは自動バックアップ用のフォルダ選択機能に対応していません。ChromeまたはEdgeの最新版でご利用ください。');
        return false;
    }
    try{
        const directoryHandle=await window.showDirectoryPicker({mode:'readwrite'});
        const permission=await directoryHandle.requestPermission({mode:'readwrite'});
        if(permission!=='granted'){
            alert('バックアップフォルダへのアクセスが許可されませんでした。');
            return false;
        }

        const fileName='dejicho_auto_backup.json';
        const fileHandle=await directoryHandle.getFileHandle(fileName,{create:true});
        const filePermission=await fileHandle.requestPermission({mode:'readwrite'});
        if(filePermission!=='granted'){
            alert('バックアップJSONファイルへのアクセスが許可されませんでした。');
            return false;
        }

        config.backupDirectoryHandle=directoryHandle;
        config.backupFileHandle=fileHandle;
        config.backupFileName=fileName;
        config.autoBackupEnabled=true;
        config.backupSyncStatus='pending';
        // 保存先を新しく指定したため、以前の保存先の切断カウントは引き継がない。
        config.backupDisconnectedSince=null;

        // PWA/ChromeのHandle・IndexedDB設定を長期保持しやすくする。
        // これはFile System Accessの権限そのものを強制付与するものではない。
        await requestPersistentStorageSilently();

        const success=await syncAutoBackupFile(false, true);
        if(!success){
            // 初回同期に失敗しても保存先を破棄せず、再接続待機状態で保持する。
            config.backupSyncStatus='pending';
            autoBackupInternalWrite=true;
            try{
                await saveDataToDB('config',{key:'main',...config}).catch(()=>{});
            }finally{
                autoBackupInternalWrite=false;
            }
            await updateAutoBackupStatus();
            await updateManualBackupUI();
            return false;
        }

        await updateAutoBackupStatus();
        await updateManualBackupUI();
        return true;
    }catch(error){
        if(error&&error.name==='AbortError') return false;
        console.error('自動バックアップ保存先の設定に失敗しました:',error);
        await updateAutoBackupStatus();
        await updateManualBackupUI();
        alert('バックアップ保存先への接続に失敗しました。「今すぐ接続」からもう一度お試しください。');
        return false;
    }
}
        async function syncAutoBackupFile(force=false, silentFailure=false, allowPermissionRequest=false){
            if(fullInitializationInProgress) return false;
            if(autoBackupSyncInProgress){autoBackupSyncQueued=true;return false;}
            autoBackupLastAttemptCancelled = false;
            const handle=config.backupFileHandle;if(!handle||typeof handle.createWritable!=='function')return false;
            autoBackupSyncInProgress=true;
            // 同期中は手動バックアップをロックする。
            updateManualBackupUI();
            try{
                const directoryHandle=config.backupDirectoryHandle;
                let directoryPermission='granted';
                if(directoryHandle && typeof directoryHandle.queryPermission==='function'){
                    directoryPermission=await directoryHandle.queryPermission({mode:'readwrite'});
                }
                let permission=await handle.queryPermission({mode:'readwrite'});
                if(directoryPermission!=='granted' || permission!=='granted'){
                    // 権限要求は「今すぐ接続」など明示的な操作からだけ行う。
                    // フォルダとファイルの両方の権限を確認し、片方だけ失効した
                    // 状態でも同じ保存先へ再接続できるようにする。
                    if(!force){
                        config.backupSyncStatus='pending';
                        if(!Number(config.backupDisconnectedSince)) config.backupDisconnectedSince=Date.now();
                        autoBackupInternalWrite=true;
                        try { await saveDataToDB('config',{key:'main',...config}).catch(()=>{}); }
                        finally { autoBackupInternalWrite=false; }
                        await updateAutoBackupStatus();
                        return false;
                    }
                    if(directoryPermission!=='granted' && directoryHandle && typeof directoryHandle.requestPermission==='function'){
                        directoryPermission=await directoryHandle.requestPermission({mode:'readwrite'});
                        if(directoryPermission!=='granted'){
                            autoBackupLastAttemptCancelled=true;
                            return false;
                        }
                    }
                    if(permission!=='granted'){
                        permission=await handle.requestPermission({mode:'readwrite'});
                        if(permission!=='granted'){
                            autoBackupLastAttemptCancelled=true;
                            return false;
                        }
                    }
                }
                if(directoryPermission!=='granted' || permission!=='granted')throw new Error('バックアップ保存先へのアクセスが許可されていません');
                // 旧バージョンから更新した既存ユーザーは、明示的な同期操作時に一度だけ
                // 本人確認パスコードを確認して、端末内鍵からポータブル鍵へ移行する。
                if (force && config.recoverySet && config.authRecoveryPassHash && (
                    !config.manualBackupKeyWrap || !(await hasPortableBackupKey()) || !(await getInternalDataKeyBackupEnvelope())
                )) {
                    const recoveryPass = prompt('別の端末でも自動バックアップを復元できるように暗号化方式を更新します。初期設定時の本人確認パスコードを入力してください。');
                    if (recoveryPass === null) return false;
                    if (!recoveryPass || !await verifyAuthSecret(recoveryPass, config.authRecoveryPassHash)) {
                        alert('本人確認パスコードが一致しないため、バックアップ方式の更新を中止しました。');
                        return false;
                    }
                    if (!config.manualBackupKeyWrap || !(await hasPortableBackupKey())) {
                        const portableKey = await createPortableBackupKey(recoveryPass);
                        await storePortableBackupKey(portableKey.rawKey);
                        config.manualBackupKeyWrap = portableKey.keyWrap;
                        delete config.manualBackupKey;
                    }
                    if (!(await getInternalDataKeyBackupEnvelope())) {
                        await ensureInternalDataKeyRecoveryWrap(recoveryPass);
                    }
                    autoBackupInternalWrite = true;
                    try { await saveConfig(); } finally { autoBackupInternalWrite = false; }
                }
                const writable=await handle.createWritable();
                await writable.write(JSON.stringify(await encryptAutoBackupPayload(await buildAutoBackupPayload()),null,2));
                await writable.close();
                config.backupSyncStatus='ok';
                config.backupLastSync=Date.now();
                // 実際の書き込みとcloseが成功したときだけ、切断状態を解除する。
                config.backupDisconnectedSince=null;
                autoBackupInternalWrite = true;
                try { await saveDataToDB('config',{key:'main',...config}); } finally { autoBackupInternalWrite = false; }
                await updateAutoBackupStatus();
                await updateManualBackupUI();
                return true;
            }catch(error){
                // ファイル選択・権限確認でユーザーがキャンセルした場合は、
                // 接続失敗とは扱わず、失敗通知や切断記録を追加しない。
                if(error && error.name==='AbortError'){
                    autoBackupLastAttemptCancelled = true;
                    return false;
                }
                console.error('自動バックアップの同期に失敗しました:',error);
                config.backupSyncStatus=silentFailure?'pending':'error';
                // 権限がgrantedでも、ファイル取得・書き込み・closeの失敗を切断として記録。
                // 既存の時刻を維持するため、失敗が続いても14日カウントは最初からやり直さない。
                if(!Number(config.backupDisconnectedSince)) config.backupDisconnectedSince=Date.now();
                autoBackupInternalWrite = true;
                try { await saveDataToDB('config',{key:'main',...config}).catch(()=>{}); } finally { autoBackupInternalWrite = false; }
                await updateAutoBackupStatus();
                await updateManualBackupUI();
                return false;
            }finally{
                autoBackupSyncInProgress=false;
                await updateManualBackupUI();
                if(autoBackupSyncQueued){autoBackupSyncQueued=false;queueAutoBackupSync();}
            }
        }

        // 自動バックアップは日記・予定・メモの実データが変更された時だけ実行する。
        // 起動・閲覧・画面復帰・定期タイマーからの同期やファイル書き換えは行わない。
        function queueAutoBackupSync(){
            if(fullInitializationInProgress || !config.backupFileHandle) return;
            if(autoBackupSyncInProgress){
                autoBackupSyncQueued=true;
                return;
            }
            void syncAutoBackupFile(false, true, false);
        }
        async function retryAutoBackup(){
    await requestPersistentStorageSilently();
    if(!config.backupFileHandle){
        alert('自動バックアップの保存先がまだ設定されていません。\nホーム画面の「データ保存先を決定」から設定してください。');
        return false;
    }
    const success=await syncAutoBackupFile(true, true, true);
    if(!success){
        // 「許可しない」が選択されても保存先情報は保持し、
        // 再接続待機中として「今すぐ同期」を表示し続ける。
        config.backupSyncStatus='pending';
        autoBackupInternalWrite=true;
        try{
            await saveDataToDB('config',{key:'main',...config}).catch(()=>{});
        }finally{
            autoBackupInternalWrite=false;
        }
        await updateAutoBackupStatus();
        await updateManualBackupUI();
    }
    if(autoBackupLastAttemptCancelled){
        // ユーザーがキャンセルしただけなので、失敗ポップアップは表示しない。
        return false;
    }
    alert(success?'バックアップを最新の状態に更新しました。':'バックアップの更新に失敗しました。保存先へのアクセス許可が必要です。');
    return success;
}
        async function restoreFromAutoBackupPicker(){
    if ('showOpenFilePicker' in window) {
        try {
            const handles = await window.showOpenFilePicker({
                multiple: false,
                types: [{description:'でじ帖 JSONバックアップ',accept:{'application/json':['.json']}}]
            });
            if (handles && handles[0]) {
                const backupFileHandle = handles[0];
                await restoreFromBackupFileObject(await backupFileHandle.getFile(), backupFileHandle);
            }
        } catch (error) {
            if (error && error.name === 'AbortError') return;
            console.error('JSONバックアップ選択に失敗しました:', error);
            alert('バックアップファイルを選択できませんでした。');
        }
        return;
    }
    document.getElementById('restore-backup-file')?.click();
}
async function restoreFromBackupFileObject(file, restoredBackupFileHandle = null){
    if (!file) return;
    try {
        let imported = JSON.parse(await file.text());

        // 既存の入力方法を維持する。新しい入力画面は作らず、
        // バックアップ本体の復号時に従来どおり prompt で本人確認パスコードを受け取る。
        if (imported && imported.format === 'dejicho-encrypted-backup') {
            const password = prompt('このバックアップを作成したときに設定されていた「本人確認パスコード」を入力してください。');
            if (password === null) return;
            try {
                imported = await decryptBackupWithPassword(imported, password);
                // 認証情報の復元時に同じ本人確認パスコードを再入力させない。
                imported.__recoveryPassForAuth = password;
            } catch (decryptError) {
                console.error('バックアップの復号に失敗しました:', decryptError);
                alert('本人確認パスコードが違うか、バックアップファイルが破損しています。データは変更されていません。');
                return;
            }
        } else if (imported && imported.format === 'dejicho-local-encrypted-auto-backup') {
            try {
                imported = await decryptAutoBackupPayload(imported);
            } catch (decryptError) {
                console.error('自動バックアップの復号に失敗しました:', decryptError);
                alert('この自動バックアップは別のブラウザ環境で作成されたか、復号鍵が見つかりません。データは変更されていません。');
                return;
            }
        }

        if (!Array.isArray(imported.diaries) || !Array.isArray(imported.schedules) || !Array.isArray(imported.memos)) {
            throw new Error('バックアップ形式が正しくありません');
        }

        // 既存の prompt で本人確認パスコード・合言葉を順番に入力する。
        // 先に認証を完了させ、最後に「復元しますか？」だけを表示する。
        if (imported.encryptedAuth) {
            imported.__restoredAuthForImport = await decryptBackupAuth(
                imported.encryptedAuth,
                imported.__recoveryPassForAuth !== undefined ? imported.__recoveryPassForAuth : null
            );
        }

        if (!confirm('JSONバックアップの復元に成功しました\n現在のでじ帖データはバックアップの内容に置き換わります。')) return;

        await importDataObject(imported, restoredBackupFileHandle);
        // 復元後は再読み込みするため、成功通知の追加ポップアップは表示しない。
        location.reload();
    } catch (error) {
        const cancelled = error && (
            error.name === 'AbortError' ||
            error.name === 'NotAllowedError' ||
            /cancel(?:led|ed)?|キャンセル|中止/i.test(String(error.message || ''))
        );
        if (cancelled) return;
        console.error('JSONバックアップの復元に失敗しました:', error);
        alert('バックアップを復元できませんでした。正しいでじ帖のJSONファイルを選択してください。');
    }
}
async function restoreFromAutoBackup(event){
    const file = event.target.files && event.target.files[0];
    event.target.value = '';
    await restoreFromBackupFileObject(file);
}
async function importDataObject(imported, restoredBackupFileHandle = null){
    const previousAutoBackupInternalWrite = autoBackupInternalWrite;
    autoBackupInternalWrite = true;
    let currentBackupFileHandle = null;
    try {
        // 復元内容・認証情報・暗号鍵をすべてメモリ上で準備する。
        // この段階ではIndexedDBにも、現在のアプリ内鍵状態にも変更を加えない。
        const importedConfig=(imported.config&&typeof imported.config==='object')?{...imported.config}:{};

        delete importedConfig.password;
        delete importedConfig.customRecoveryPass;
        delete importedConfig.customRecoveryWord;
        delete importedConfig.authPasswordHash;
        delete importedConfig.authRecoveryPassHash;
        delete importedConfig.authRecoveryWordHash;
        delete importedConfig.recoverySet;
        delete importedConfig.customRecoveryHint;

        if (imported.encryptedAuth) {
            // 復元前に確認済みの認証情報があれば再利用し、認証入力を繰り返さない。
            const restoredAuth = imported.__restoredAuthForImport || await decryptBackupAuth(
                imported.encryptedAuth,
                imported.__recoveryPassForAuth !== undefined ? imported.__recoveryPassForAuth : null,
                imported.__recoveryWordForAuth !== undefined ? imported.__recoveryWordForAuth : null
            );
            Object.assign(importedConfig, restoredAuth);
            importedConfig.encryptedAuthBackup = imported.encryptedAuth;
        } else if (hasPrimaryAuth()) {
            importedConfig.authPasswordHash = config.authPasswordHash;
            importedConfig.authRecoveryPassHash = config.authRecoveryPassHash;
            importedConfig.authRecoveryWordHash = config.authRecoveryWordHash;
            importedConfig.recoverySet = config.recoverySet;
            importedConfig.customRecoveryHint = config.customRecoveryHint || '';
            importedConfig.encryptedAuthBackup = config.encryptedAuthBackup || null;
        }

        // 復元後に保存する暗号鍵を準備する。グローバル鍵状態はコミット成功後にだけ切り替える。
        let nextInternalKeyMaterial = null;
        let nextInternalKeyRawBytes = internalDataKeyRawBytes;
        let nextInternalKeyRecord = null;
        if (imported.__internalDataKeyRawBytes && imported.__internalDataKeyEnvelope) {
            nextInternalKeyRawBytes = base64ToBytes(imported.__internalDataKeyRawBytes);
            nextInternalKeyMaterial = await importInternalRawKey(nextInternalKeyRawBytes);
            nextInternalKeyRecord = {
                key: INTERNAL_DATA_KEY_ID,
                version: 3,
                primaryWrap: imported.__internalDataKeyEnvelope.primaryWrap || null,
                // primaryWrap がない旧形式バックアップでは、元端末専用の親鍵チェーンを
                // 別端末へ持ち込めないため破棄する。復元した本人確認鍵を使い、初回ログイン時に
                // 新端末のパスコードで直接ラップし直す。
                primaryKeyWraps: imported.__internalDataKeyEnvelope.primaryWrap
                    ? (Array.isArray(imported.__internalDataKeyEnvelope.primaryKeyWraps)
                        ? imported.__internalDataKeyEnvelope.primaryKeyWraps
                        : (imported.__internalDataKeyEnvelope.primaryKeyWrap ? [imported.__internalDataKeyEnvelope.primaryKeyWrap] : []))
                    : [],
                recoveryWrap: imported.__internalDataKeyEnvelope.recoveryWrap || null,
                recoveryKeyWraps: Array.isArray(imported.__internalDataKeyEnvelope.recoveryKeyWraps)
                    ? imported.__internalDataKeyEnvelope.recoveryKeyWraps
                    : (imported.__internalDataKeyEnvelope.recoveryKeyWrap ? [imported.__internalDataKeyEnvelope.recoveryKeyWrap] : [])
            };
            if (importedConfig.startupPasswordRequired === false || !nextInternalKeyRecord.primaryWrap) {
                nextInternalKeyRecord.localKeyMaterial = nextInternalKeyMaterial;
            }
        } else {
            // 旧形式バックアップとの互換性を維持するため、現在の端末鍵を維持する。
            nextInternalKeyMaterial = await getInternalDataKey();
            nextInternalKeyRecord = await readInternalKeyRecord() || { key: INTERNAL_DATA_KEY_ID, version: 2 };
            nextInternalKeyRecord = { ...nextInternalKeyRecord, key: INTERNAL_DATA_KEY_ID };
            nextInternalKeyRecord.localKeyMaterial = nextInternalKeyMaterial;
            nextInternalKeyRecord.legacyLocalKeyFallback = true;
        }

        // ポータブルバックアップ鍵も保存前にCryptoKey化する。失敗しても既存データは変更されない。
        let nextPortableBackupKeyMaterial = null;
        if (imported.__portableBackupKey && imported.__portableBackupKeyWrap) {
            const portableRaw = base64ToBytes(imported.__portableBackupKey);
            nextPortableBackupKeyMaterial = await crypto.subtle.importKey(
                'raw', portableRaw, { name: 'AES-GCM' }, false, ['encrypt', 'decrypt']
            );
            importedConfig.manualBackupKeyWrap = imported.__portableBackupKeyWrap;
            delete importedConfig.manualBackupKey;
        }

        // 一時的な秘密情報を、設定・保存データへ混入させない。
        delete imported.__internalDataKeyRawBytes;
        delete imported.__internalDataKeyEnvelope;
        delete imported.__recoveryPassForAuth;
        delete imported.__recoveryWordForAuth;
        delete imported.__restoredAuthForImport;
        delete imported.__portableBackupKey;
        delete imported.__portableBackupKeyWrap;

        delete importedConfig.backupFileHandle;
        delete importedConfig.backupDirectoryHandle;
        delete importedConfig.backupFileName;
        delete importedConfig.backupSyncStatus;
        delete importedConfig.backupLastSync;
        delete importedConfig.backupDisconnectedSince;

        // 既存と同じ暗号鍵で全レコードを事前暗号化する。
        // JSON化・AES-GCM暗号化・容量エラーなどは、既存DBに触れる前にここで検出する。
        const nextDiaries = imported.diaries.map(d => {
            const record = { ...d };
            delete record.searchText;
            return record;
        });
        const nextSchedules = imported.schedules.map(x => ({ ...x }));
        const nextMemos = imported.memos.map(m => ({ ...m }));
        const encryptedDiaries = [];
        const encryptedSchedules = [];
        const encryptedMemos = [];
        for (const record of nextDiaries) encryptedDiaries.push(await encryptRecordWithKey(record, nextInternalKeyMaterial));
        for (const record of nextSchedules) encryptedSchedules.push(await encryptRecordWithKey(record, nextInternalKeyMaterial));
        for (const record of nextMemos) encryptedMemos.push(await encryptRecordWithKey(record, nextInternalKeyMaterial));

        currentBackupFileHandle = config.backupFileHandle || null;
        const currentBackupDirectoryHandle = config.backupDirectoryHandle;
        const currentBackupFileName = config.backupFileName;
        const currentBackupSyncStatus = config.backupSyncStatus;
        const currentBackupLastSync = config.backupLastSync;
        const currentBackupDisconnectedSince = config.backupDisconnectedSince;

        const nextConfig = { ...config, ...importedConfig };
        if (restoredBackupFileHandle && typeof restoredBackupFileHandle.createWritable === 'function') {
            nextConfig.backupFileHandle = restoredBackupFileHandle;
            nextConfig.backupFileName = restoredBackupFileHandle.name || 'dejicho_auto_backup.json';
            delete nextConfig.backupDirectoryHandle;
            nextConfig.backupSyncStatus = 'pending';
            delete nextConfig.backupLastSync;
            nextConfig.backupDisconnectedSince = null;
            if (isValidAuthHash(nextConfig.authPasswordHash)) nextConfig.recoveryReminderDismissed = true;
        } else {
            nextConfig.backupFileHandle = currentBackupFileHandle;
            nextConfig.backupDirectoryHandle = currentBackupDirectoryHandle;
            nextConfig.backupFileName = currentBackupFileName;
            nextConfig.backupSyncStatus = currentBackupSyncStatus;
            nextConfig.backupLastSync = currentBackupLastSync;
            nextConfig.backupDisconnectedSince = currentBackupDisconnectedSince;
        }

        // データ3種・暗号鍵・設定を単一readwriteトランザクションで一括切替する。
        // どれか1件でも書き込みに失敗すれば、IndexedDBがトランザクション全体をロールバックする。
        if (!db) await initDB();
        await new Promise((resolve, reject) => {
            let settled = false;
            let tx;
            try {
                tx = db.transaction(['diaries', 'schedules', 'memos', 'cryptoKeys', 'config'], 'readwrite');
                const diaryStore = tx.objectStore('diaries');
                const scheduleStore = tx.objectStore('schedules');
                const memoStore = tx.objectStore('memos');
                const cryptoStore = tx.objectStore('cryptoKeys');
                const configStore = tx.objectStore('config');

                diaryStore.clear();
                scheduleStore.clear();
                memoStore.clear();
                for (const record of encryptedDiaries) diaryStore.put(record);
                for (const record of encryptedSchedules) scheduleStore.put(record);
                for (const record of encryptedMemos) memoStore.put(record);
                cryptoStore.put(nextInternalKeyRecord);
                cryptoStore.delete('internal-data-key');
                if (nextPortableBackupKeyMaterial) {
                    cryptoStore.put({ key: 'portable-backup-key-v2', keyMaterial: nextPortableBackupKeyMaterial });
                }
                configStore.put({ key: 'main', ...nextConfig });
            } catch (error) {
                if (tx) {
                    try { tx.abort(); } catch (_) {}
                }
                reject(error);
                return;
            }
            tx.oncomplete = () => {
                if (settled) return;
                settled = true;
                resolve();
            };
            tx.onerror = () => {
                if (settled) return;
                settled = true;
                reject(tx.error || new Error('復元データの保存に失敗しました'));
            };
            tx.onabort = () => {
                if (settled) return;
                settled = true;
                reject(tx.error || new Error('復元処理が中断されました。既存データは維持されています。'));
            };
        });

        // IndexedDBの一括切替が成功してから、画面内の状態も新しいデータへ切り替える。
        internalDataKeyRawBytes = nextInternalKeyRawBytes;
        internalDataKeyPromise = Promise.resolve(nextInternalKeyMaterial);
        if (nextPortableBackupKeyMaterial) portableBackupKeyPromise = Promise.resolve(nextPortableBackupKeyMaterial);
        config = nextConfig;
        diaries = nextDiaries;
        schedules = nextSchedules;
        memos = nextMemos;
        invalidateCaches();
        void refreshStorageUsageDisplay();
    } finally {
        autoBackupInternalWrite = previousAutoBackupInternalWrite;
    }

    if (restoredBackupFileHandle || currentBackupFileHandle) {
        await syncAutoBackupFile(true, true, false);
    }
}
        let storageProtectionRetryInstalled = false;
        let storageProtectionInProgress = false;
        let storageProtectionLastAttempt = 0;

        // 権限の昇格は保存先設定・「今すぐ同期」など明示的ユーザー操作からのみ行う。
function isInstalledPWA(){
            try{
                return !!(window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) ||
                       window.navigator.standalone === true;
            }catch(e){ return false; }
        }

        async function requestPersistentStorageSilently(){
            if(!navigator.storage || typeof navigator.storage.persisted!=='function' || typeof navigator.storage.persist!=='function') return false;
            const now=Date.now();
            if(now-storageProtectionLastAttempt < 60000) return false;
            storageProtectionLastAttempt=now;
            try{
                if(await navigator.storage.persisted()) return true;
                return await navigator.storage.persist();
            }catch(error){
                console.warn('永続ストレージの要求に失敗しました:',error);
                return false;
            }
        }
        async function protectStorage() {
            if (!navigator.storage) {
                await updateStorageProtectionStatus();
                return { supported: false, persisted: false };
            }

            try {
                let persisted = false;

                if (typeof navigator.storage.persisted === 'function') {
                    persisted = await navigator.storage.persisted();
                }

                
                if (!persisted) {
                    persisted = await requestPersistentStorageSilently();
                }

                await updateStorageProtectionStatus();

                
                
                if (!persisted && !storageProtectionRetryInstalled) {
                    storageProtectionRetryInstalled = true;

                    const retry = async () => {
                        let result = false;
                        try {
                            if (typeof navigator.storage.persisted === 'function') {
                                result = await navigator.storage.persisted();
                            }
                            if (!result && typeof navigator.storage.persist === 'function') {
                                result = await navigator.storage.persist();
                            }
                        } catch (error) {
                            console.warn('永続ストレージの再要求に失敗しました:', error);
                        }

                        await updateStorageProtectionStatus();

                        if (result) {
                            window.removeEventListener('pointerdown', retry);
                            window.removeEventListener('keydown', retry);
                            window.removeEventListener('touchstart', retry);
                            window.removeEventListener('click', retry);
                        }
                    };

                    window.addEventListener('pointerdown', retry, { passive: true });
                    window.addEventListener('keydown', retry);
                    window.addEventListener('touchstart', retry, { passive: true });
                    window.addEventListener('click', retry);
                }

                return { supported: true, persisted };
            } catch (error) {
                console.warn('ストレージ保護状態の確認に失敗しました:', error);
                await updateStorageProtectionStatus();
                return { supported: true, persisted: false };
            }
        }

        // IndexedDBに保存されているレコード1件のサイズを計測する。
        // JSON UTF-8バイト数によるアプリ内管理値で、IndexedDB内部管理領域等は含まない。
        function calculateStoredRecordBytes(record) {
            if (record === undefined) return 0;
            const serialized = JSON.stringify(record);
            return serialized === undefined ? 0 : new TextEncoder().encode(serialized).byteLength;
        }

        // IndexedDBに保存されている暗号化済みレコードを1件ずつ計測して合計する。
        // 個別サイズは削除時の差し引き計算にのみ使用し、画面には表示しない。
        let savedUserDataBytesCache = null;
        let savedUserDataBytesCacheAt = 0;
        let storageUsageMeasureRequestId = 0;

        async function calculateSavedUserDataBytes() {
            if (!db) await initDB();
            const storeNames = ['diaries', 'schedules', 'memos'];
            let totalBytes = 0;
            for (const storeName of storeNames) {
                if (!db.objectStoreNames.contains(storeName)) continue;
                const records = await new Promise((resolve, reject) => {
                    try {
                        const tx = db.transaction(storeName, 'readonly');
                        const request = tx.objectStore(storeName).getAll();
                        request.onsuccess = () => resolve(request.result || []);
                        request.onerror = () => reject(request.error || tx.error || new Error('保存データの容量計測に失敗しました'));
                        tx.onerror = () => reject(tx.error || new Error('保存データの容量計測に失敗しました'));
                        tx.onabort = () => reject(tx.error || new Error('保存データの容量計測が中断されました'));
                    } catch (error) { reject(error); }
                });
                records.forEach(record => { totalBytes += calculateStoredRecordBytes(record); });
            }
            const result = { totalBytes };
            savedUserDataBytesCache = result;
            savedUserDataBytesCacheAt = Date.now();
            return result;
        }

        function formatSavedDataBytes(bytes) {
            if (!Number.isFinite(bytes) || bytes <= 0) return '0 B';
            const units = ['B', 'KB', 'MB', 'GB', 'TB'];
            let value = bytes;
            let unit = 0;
            while (value >= 1024 && unit < units.length - 1) { value /= 1024; unit++; }
            return `${value.toFixed(unit >= 2 ? 1 : 0)} ${units[unit]}`;
        }

        // 保存済みデータ量を再計測して表示する。削除後は削除済みレコードが集計から外れるため、
        // ブラウザ側の容量解放タイミングを待たずに表示へ即時反映できる。
        async function refreshStorageUsageDisplay() {
            const usageEl = document.getElementById('storageUsageStatus');
            const quotaEl = document.getElementById('storageQuotaStatus');
            if (!usageEl || !quotaEl) return;

            try {
                const savedData = await calculateSavedUserDataBytes();
                const estimate = navigator.storage && typeof navigator.storage.estimate === 'function'
                    ? await navigator.storage.estimate()
                    : {};
                usageEl.textContent = formatSavedDataBytes(savedData.totalBytes);
                if (estimate.quota != null) quotaEl.textContent = formatSavedDataBytes(Number(estimate.quota || 0));
            } catch (error) {
                console.warn('保存済みデータ容量の更新に失敗しました:', error);
            }
        }

        async function updateStorageProtectionStatus() {
            const statusEl = document.getElementById('storageProtectionStatus');
            const usageEl = document.getElementById('storageUsageStatus');
            const quotaEl = document.getElementById('storageQuotaStatus');
            if (!statusEl || !usageEl || !quotaEl) return;
            await updateAutoBackupStatus();

            try {
                if (!navigator.storage) {
                    statusEl.textContent = '確認できません';
                    statusEl.className = 'storage-status-value storage-status-unknown';
                    usageEl.textContent = '—';
                    quotaEl.textContent = '—';
                    return;
                }

                let persisted = false;
                if (typeof navigator.storage.persisted === 'function') {
                    persisted = await navigator.storage.persisted();
                }

                if (persisted) {
                    statusEl.textContent = '有効';
                    statusEl.className = 'storage-status-value storage-status-good';
                } else {
                    statusEl.textContent = '未確認';
                    statusEl.className = 'storage-status-value storage-status-warning';
                }

                if (typeof navigator.storage.estimate === 'function') {
                    const estimate = await navigator.storage.estimate();
                    quotaEl.textContent = formatSavedDataBytes(Number(estimate.quota || 0));

                    // IndexedDB全件走査とJSON化は、画面表示を優先してアイドル時に実行する。
                    const cacheIsFresh = savedUserDataBytesCache &&
                        Date.now() - savedUserDataBytesCacheAt < 30000;
                    if (cacheIsFresh) {
                        usageEl.textContent = formatSavedDataBytes(savedUserDataBytesCache.totalBytes);
                    } else {
                        usageEl.textContent = '計測中…';
                        const requestId = ++storageUsageMeasureRequestId;
                        const runMeasurement = () => {
                            if (requestId !== storageUsageMeasureRequestId) return;
                            calculateSavedUserDataBytes().then(savedData => {
                                if (requestId === storageUsageMeasureRequestId &&
                                    document.getElementById('view-settings')?.classList.contains('active')) {
                                    usageEl.textContent = formatSavedDataBytes(savedData.totalBytes);
                                }
                            }).catch(error => {
                                console.warn('保存済みデータ容量の計測に失敗しました:', error);
                                if (requestId === storageUsageMeasureRequestId &&
                                    document.getElementById('view-settings')?.classList.contains('active')) {
                                    usageEl.textContent = '確認できません';
                                }
                            });
                        };
                        if (typeof window.requestIdleCallback === 'function') {
                            window.requestIdleCallback(runMeasurement, { timeout: 1800 });
                        } else {
                            setTimeout(runMeasurement, 350);
                        }
                    }
                }
            } catch (error) {
                console.warn('ストレージ保護状態の表示に失敗しました:', error);
                statusEl.textContent = '確認できません';
                statusEl.className = 'storage-status-value storage-status-unknown';
                usageEl.textContent = '—';
                quotaEl.textContent = '—';
            }
        }

        
        async function refreshStorageProtectionOnSettingsOpen() {
            // 設定ページを開くだけでは永続ストレージの要求を行わない。
            // ページ移動は状態の読み取り・表示更新だけにし、保存領域へ影響する
            // ブラウザ権限要求は起動時または明示的な設定操作に限定する。
            await updateStorageProtectionStatus();
        }

        async function checkStorageHealth() {
            if (!navigator.storage || typeof navigator.storage.estimate !== 'function') return;

            try {
                const estimate = await navigator.storage.estimate();
                const usage = Number(estimate.usage || 0);
                const quota = Number(estimate.quota || 0);

                if (quota > 0) {
                    const ratio = usage / quota;

                    if (ratio >= 0.9) {
                        console.warn(
                            'ブラウザの保存領域が90%以上使用されています。' +
                            '設定ページのデータ保護状態を確認してください。'
                        );
                    }
                }
            } catch (error) {
                console.warn('ストレージ容量の確認に失敗しました:', error);
            }
        }

        async function initDB() {
            if (fullInitializationInProgress) {
                throw new Error('全データ初期化中のため、データベースへの再接続を停止しています。');
            }
            return new Promise((resolve, reject) => {
                const request = indexedDB.open(DB_NAME, DB_VERSION);
                request.onupgradeneeded = (e) => {
                    const db = e.target.result;
                    if (!db.objectStoreNames.contains('diaries')) db.createObjectStore('diaries', { keyPath: 'id' });
                    if (!db.objectStoreNames.contains('config')) db.createObjectStore('config', { keyPath: 'key' });
                    if (!db.objectStoreNames.contains('schedules')) db.createObjectStore('schedules', { keyPath: 'id' });
                    if (!db.objectStoreNames.contains('memos')) db.createObjectStore('memos', { keyPath: 'id' });
                    if (!db.objectStoreNames.contains('cryptoKeys')) db.createObjectStore('cryptoKeys', { keyPath: 'key' });
                };
                request.onsuccess = (e) => {
                    db = e.target.result;
                    db.onversionchange = () => {
                        db.close();
                        db = null;
                    };
                    db.onclose = () => {
                        db = null;
                    };
                    resolve();
                };
                request.onerror = (e) => reject(e.target.error || new Error('IndexedDBの初期化に失敗しました'));
            });
        }


const AUTH_HASH_ITERATIONS = 210000;
const AUTH_HASH_ALGORITHM = 'PBKDF2-SHA-256';

function ensureAuthCryptoAvailable() {
    if (!window.crypto || !window.crypto.subtle || typeof TextEncoder === 'undefined') {
        throw new Error('このブラウザでは安全な認証機能を利用できません。HTTPS環境の最新版ブラウザで開いてください。');
    }
}

function bytesToBase64(bytes) {
    let binary = '';
    const chunkSize = 0x8000;
    for (let i = 0; i < bytes.length; i += chunkSize) {
        binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
    }
    return btoa(binary);
}

function base64ToBytes(base64) {
    const binary = atob(base64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
    return bytes;
}

async function hashAuthSecret(secret) {
    ensureAuthCryptoAvailable();
    const value = String(secret ?? '');
    const salt = crypto.getRandomValues(new Uint8Array(16));
    const keyMaterial = await crypto.subtle.importKey(
        'raw',
        new TextEncoder().encode(value),
        'PBKDF2',
        false,
        ['deriveBits']
    );
    const bits = await crypto.subtle.deriveBits(
        { name: 'PBKDF2', salt, iterations: AUTH_HASH_ITERATIONS, hash: 'SHA-256' },
        keyMaterial,
        256
    );
    return {
        algorithm: AUTH_HASH_ALGORITHM,
        iterations: AUTH_HASH_ITERATIONS,
        salt: bytesToBase64(salt),
        hash: bytesToBase64(new Uint8Array(bits))
    };
}

function constantTimeEqual(a, b) {
    if (!(a instanceof Uint8Array) || !(b instanceof Uint8Array) || a.length !== b.length) return false;
    let diff = 0;
    for (let i = 0; i < a.length; i++) diff |= a[i] ^ b[i];
    return diff === 0;
}

async function verifyAuthSecret(secret, stored) {
    try {
        ensureAuthCryptoAvailable();
        if (!isValidAuthHash(stored)) return false;

        const keyMaterial = await crypto.subtle.importKey(
            'raw',
            new TextEncoder().encode(String(secret ?? '')),
            'PBKDF2',
            false,
            ['deriveBits']
        );
        const bits = await crypto.subtle.deriveBits(
            { name: 'PBKDF2', salt: base64ToBytes(stored.salt), iterations: stored.iterations, hash: 'SHA-256' },
            keyMaterial,
            256
        );
        return constantTimeEqual(new Uint8Array(bits), base64ToBytes(stored.hash));
    } catch (error) {
        console.error('認証情報の検証に失敗しました:', error);
        return false;
    }
}

function isValidAuthHash(stored) {
    if (!stored ||
        !Number.isInteger(stored.iterations) || stored.iterations < 100000 ||
        typeof stored.salt !== 'string' || stored.salt.length === 0 ||
        typeof stored.hash !== 'string' || stored.hash.length === 0) {
        return false;
    }
    if (stored.algorithm === AUTH_HASH_ALGORITHM) return true;

    
    
    
    return !Object.prototype.hasOwnProperty.call(stored, 'algorithm') &&
        stored.iterations === AUTH_HASH_ITERATIONS;
}

function isLegacyAuthHash(stored) {
    return !!stored &&
        !Object.prototype.hasOwnProperty.call(stored, 'algorithm') &&
        Number.isInteger(stored.iterations) &&
        stored.iterations === AUTH_HASH_ITERATIONS &&
        typeof stored.salt === 'string' && stored.salt.length > 0 &&
        typeof stored.hash === 'string' && stored.hash.length > 0;
}

async function migrateLegacyAuthConfig() {
    let changed = false;

    
    
    
    
    if (typeof config.password === 'string' && config.password.length > 0 && !isValidAuthHash(config.authPasswordHash)) {
        config.authPasswordHash = await hashAuthSecret(config.password);
        changed = true;
    }
    if (typeof config.customRecoveryPass === 'string' && config.customRecoveryPass.length > 0 && !isValidAuthHash(config.authRecoveryPassHash)) {
        config.authRecoveryPassHash = await hashAuthSecret(config.customRecoveryPass);
        changed = true;
    }
    if (typeof config.customRecoveryWord === 'string' && config.customRecoveryWord.length > 0 && !isValidAuthHash(config.authRecoveryWordHash)) {
        config.authRecoveryWordHash = await hashAuthSecret(config.customRecoveryWord);
        changed = true;
    }

    
    if (Object.prototype.hasOwnProperty.call(config, 'password')) {
        delete config.password;
        changed = true;
    }
    if (Object.prototype.hasOwnProperty.call(config, 'customRecoveryPass')) {
        delete config.customRecoveryPass;
        changed = true;
    }
    if (Object.prototype.hasOwnProperty.call(config, 'customRecoveryWord')) {
        delete config.customRecoveryWord;
        changed = true;
    }

    if (changed) await saveConfig();
}

function hasPrimaryAuth() {
    // 認証情報が存在するだけでなく、実際に有効なハッシュ形式かを確認する。
    // 壊れた/空の認証情報が残っていても、初期パスコード設定画面を確実に表示する。
    return isValidAuthHash(config.authPasswordHash);
}

function hasRecoveryAuth() {
    return !!(config.authRecoveryPassHash && config.authRecoveryWordHash);
}

async function loadConfigBeforeUserData() {
    const storedConfig = await getFromDB('config', 'main');
    if (storedConfig) {
        delete storedConfig.key;
        config = { ...config, ...storedConfig };
    }
    await migrateLegacyAuthConfig();
}

async function loadData() {
    diaries = await getAllFromDB('diaries');
    schedules = await getAllFromDB('schedules');
    memos = await getAllFromDB('memos');
   for (let d of diaries) {
        if (Object.prototype.hasOwnProperty.call(d, 'searchText')) {
            delete d.searchText;
        }
        if (!d.lastViewed) {
            d.lastViewed = d.updatedAt || new Date(d.date).getTime();
        }
        // 読み込み時のデータ整理はメモリ上だけで行う。
        // ページ表示・起動だけを理由にIndexedDBへ書き戻さない。
   }

    
    
    
    
    // 起動・ログイン時は予定件数をメモリ上で補正するだけにし、
    // 閲覧のための読み込みでconfigストアへ書き込まない。
    // 予定数の上限は30なので、既存予定が30件を超えていても値は30に固定する。
    const existingScheduleCount = schedules.length;
    const storedScheduleCreationCount = Number(config.scheduleCreationCount);
    const normalizedScheduleCreationCount = Number.isFinite(storedScheduleCreationCount)
        ? Math.min(30, Math.max(0, Math.floor(storedScheduleCreationCount)))
        : 0;
    config.scheduleCreationCount = Math.min(
        30,
        Math.max(normalizedScheduleCreationCount, Math.min(existingScheduleCount, 30))
    );

    // 読み込み時・閲覧時に過去の予定を自動削除しない。
    invalidateCaches();
    // データ読み込み完了後、ブックマーク件数に基づいて作成ボタンの表示を確定する。
    renderCustomDiaryTemplates();
}

        // 日記・予定・メモはAES-GCM 256bitで暗号化する。
        // 日記・予定・メモのデータ鍵は、起動時パスコードと本人確認パスコードの
        // それぞれから復元できるように保護する。省略設定では端末内CryptoKeyを保持しつつ、
        // 本人確認パスコードによるポータブルな復元経路も必ず維持する。
        let internalDataKeyPromise = null;
        let internalDataKeyRawBytes = null;
        const INTERNAL_DATA_KEY_ID = 'internal-data-key-v2';
        const INTERNAL_KEY_KDF_ITERATIONS = 310000;
        function isUserDataStore(storeName) {
            return storeName === 'diaries' || storeName === 'schedules' || storeName === 'memos';
        }
        function bytesToHex(bytes) {
            return Array.from(bytes, b => b.toString(16).padStart(2, '0')).join('');
        }
        async function readInternalKeyRecord() {
            // 旧版では暗号鍵を 'internal-data-key' というIDで保存していた。
            // 新方式への初回移行時に旧IDを見落とすと、既存データが暗号化済みでも
            // 鍵がないと誤判定して移行を中止してしまうため、旧IDも読み込む。
            const readById = id => new Promise((resolve, reject) => {
                const tx = db.transaction('cryptoKeys', 'readonly');
                const req = tx.objectStore('cryptoKeys').get(id);
                req.onsuccess = () => resolve(req.result || null);
                req.onerror = () => reject(req.error || new Error('暗号鍵の読み込みに失敗しました'));
            });
            const currentRecord = await readById(INTERNAL_DATA_KEY_ID);
            if (currentRecord) return currentRecord;
            const legacyRecord = await readById('internal-data-key');
            if (!legacyRecord) return null;
            // 保存時には新IDへ正規化し、saveInternalKeyRecord() で旧IDを削除できるようにする。
            return { ...legacyRecord, key: INTERNAL_DATA_KEY_ID, version: legacyRecord.version || 1 };
        }
        function deriveInternalWrapKey(password, salt, usages) {
            const material = crypto.subtle.importKey('raw', new TextEncoder().encode(String(password)), 'PBKDF2', false, ['deriveKey']);
            return material.then(key => crypto.subtle.deriveKey(
                { name: 'PBKDF2', salt, iterations: INTERNAL_KEY_KDF_ITERATIONS, hash: 'SHA-256' },
                key, { name: 'AES-GCM', length: 256 }, false, usages
            ));
        }
        async function wrapInternalRawKey(rawBytes, password) {
            const salt = crypto.getRandomValues(new Uint8Array(16));
            const iv = crypto.getRandomValues(new Uint8Array(12));
            const wrappingKey = await deriveInternalWrapKey(password, salt, ['encrypt']);
            const wrapped = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, wrappingKey, rawBytes);
            return { algorithm: 'PBKDF2-SHA-256/AES-256-GCM', iterations: INTERNAL_KEY_KDF_ITERATIONS,
                salt: bytesToBase64(salt), iv: bytesToBase64(iv), data: bytesToBase64(new Uint8Array(wrapped)) };
        }
        async function unwrapInternalRawKey(wrap, password) {
            if (!wrap || !wrap.salt || !wrap.iv || !wrap.data) throw new Error('暗号鍵の保護情報が見つかりません');
            const iterations = Number(wrap.iterations) || INTERNAL_KEY_KDF_ITERATIONS;
            const material = await crypto.subtle.importKey('raw', new TextEncoder().encode(String(password)), 'PBKDF2', false, ['deriveKey']);
            const wrappingKey = await crypto.subtle.deriveKey(
                { name: 'PBKDF2', salt: base64ToBytes(wrap.salt), iterations, hash: 'SHA-256' },
                material, { name: 'AES-GCM', length: 256 }, false, ['decrypt']
            );
            const raw = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: base64ToBytes(wrap.iv) }, wrappingKey, base64ToBytes(wrap.data));
            return new Uint8Array(raw);
        }
        // 既存の抽出不可CryptoKeyを親鍵として使い、新しいデータ鍵をラップする。
        // パスコード省略中でも鍵を再生成でき、あとから起動時認証を有効にした場合は
        // primaryWrap → primaryKeyWraps の順にたどって新しいデータ鍵を復元できる。
        async function wrapInternalRawKeyWithCryptoKey(rawBytes, wrappingKey) {
            const iv = crypto.getRandomValues(new Uint8Array(12));
            const wrapped = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, wrappingKey, rawBytes);
            return { algorithm: 'AES-256-GCM-KEY-WRAP', iv: bytesToBase64(iv), data: bytesToBase64(new Uint8Array(wrapped)) };
        }
        async function unwrapInternalRawKeyWithCryptoKey(wrap, wrappingKey) {
            if (!wrap || !wrap.iv || !wrap.data) throw new Error('連結された暗号鍵の保護情報が見つかりません');
            const raw = await crypto.subtle.decrypt(
                { name: 'AES-GCM', iv: base64ToBytes(wrap.iv) }, wrappingKey, base64ToBytes(wrap.data)
            );
            return new Uint8Array(raw);
        }
        function getInternalKeyWrapChain(record, kind) {
            if (!record) return [];
            const plural = record[`${kind}KeyWraps`];
            if (Array.isArray(plural)) return plural.slice();
            const singular = record[`${kind}KeyWrap`];
            return singular ? [singular] : [];
        }
        async function unwrapInternalKeyWrapChain(rawBytes, wraps) {
            let currentRaw = rawBytes;
            let currentKey = await importInternalRawKey(currentRaw);
            for (const wrap of (Array.isArray(wraps) ? wraps : [])) {
                currentRaw = await unwrapInternalRawKeyWithCryptoKey(wrap, currentKey);
                currentKey = await importInternalRawKey(currentRaw);
            }
            return { rawBytes: currentRaw, keyMaterial: currentKey };
        }
        async function importInternalRawKey(rawBytes) {
            return crypto.subtle.importKey('raw', rawBytes, { name: 'AES-GCM' }, false, ['encrypt', 'decrypt']);
        }
        async function saveInternalKeyRecord(record) {
            await new Promise((resolve, reject) => {
                const tx = db.transaction('cryptoKeys', 'readwrite');
                tx.objectStore('cryptoKeys').put(record);
                tx.objectStore('cryptoKeys').delete('internal-data-key');
                tx.oncomplete = resolve;
                tx.onerror = () => reject(tx.error || new Error('暗号鍵の保存に失敗しました'));
                tx.onabort = () => reject(tx.error || new Error('暗号鍵の保存が中断されました'));
            });
        }
        let portableBackupKeyPromise = null;
        async function storePortableBackupKey(rawKeyBase64) {
            const raw = base64ToBytes(rawKeyBase64);
            const keyMaterial = await crypto.subtle.importKey('raw', raw, { name: 'AES-GCM' }, false, ['encrypt', 'decrypt']);
            await new Promise((resolve, reject) => {
                const tx = db.transaction('cryptoKeys', 'readwrite');
                tx.objectStore('cryptoKeys').put({ key: 'portable-backup-key-v2', keyMaterial });
                tx.oncomplete = resolve;
                tx.onerror = () => reject(tx.error || new Error('バックアップ鍵の保存に失敗しました'));
                tx.onabort = () => reject(tx.error || new Error('バックアップ鍵の保存が中断されました'));
            });
            portableBackupKeyPromise = Promise.resolve(keyMaterial);
            if (Object.prototype.hasOwnProperty.call(config, 'manualBackupKey')) delete config.manualBackupKey;
            return keyMaterial;
        }
        async function getPortableBackupKey() {
            if (portableBackupKeyPromise) return portableBackupKeyPromise;
            const stored = await new Promise((resolve, reject) => {
                const tx = db.transaction('cryptoKeys', 'readonly');
                const req = tx.objectStore('cryptoKeys').get('portable-backup-key-v2');
                req.onsuccess = () => resolve(req.result || null);
                req.onerror = () => reject(req.error || new Error('バックアップ鍵の読み込みに失敗しました'));
            });
            if (stored && stored.keyMaterial) {
                portableBackupKeyPromise = Promise.resolve(stored.keyMaterial);
                return portableBackupKeyPromise;
            }
            // 旧版で設定に平文保存されていた鍵は、初回利用時に抽出不可CryptoKeyへ移行する。
            if (typeof config.manualBackupKey === 'string' && config.manualBackupKey) {
                const key = await storePortableBackupKey(config.manualBackupKey);
                await saveConfig();
                return key;
            }
            throw new Error('バックアップ用の暗号鍵が見つかりません。本人確認設定から再設定してください。');
        }
        async function hasPortableBackupKey() {
            try { await getPortableBackupKey(); return true; } catch (_) { return false; }
        }
        async function readRawUserRecords() {
            const names = ['diaries', 'schedules', 'memos'];
            const result = {};
            for (const name of names) {
                result[name] = await new Promise((resolve, reject) => {
                    const tx = db.transaction(name, 'readonly');
                    const req = tx.objectStore(name).getAll();
                    req.onsuccess = () => resolve(req.result || []);
                    req.onerror = () => reject(req.error || new Error('既存データの読み込みに失敗しました'));
                });
            }
            return result;
        }
        async function decryptRawRecordWithKey(record, oldKey) {
            if (!record || record.__encryptedRecord !== true) return record;
            if (!oldKey) throw new Error('既存データの暗号鍵が見つからないため、安全な移行を中止しました。データは変更していません。');
            const plaintext = await crypto.subtle.decrypt(
                { name: 'AES-GCM', iv: base64ToBytes(record.iv) }, oldKey, base64ToBytes(record.cipher)
            );
            return JSON.parse(new TextDecoder().decode(plaintext));
        }
        async function encryptRecordWithKey(record, keyMaterial) {
            const iv = crypto.getRandomValues(new Uint8Array(12));
            const plaintext = new TextEncoder().encode(JSON.stringify(record));
            const cipher = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, keyMaterial, plaintext);
            return { id: record.id, __encryptedRecord: true, iv: bytesToBase64(iv), cipher: bytesToBase64(new Uint8Array(cipher)) };
        }
        async function migrateInternalDataKey(oldKey, primaryPassword = null, recoveryPassword = null, keepLocalKey = false, previousRecord = null) {
            ensureAuthCryptoAvailable();
            const rawStores = await readRawUserRecords();
            const decoded = {};
            for (const name of ['diaries', 'schedules', 'memos']) {
                decoded[name] = [];
                for (const record of rawStores[name]) decoded[name].push(await decryptRawRecordWithKey(record, oldKey));
            }

            // 旧鍵で全レコードを復号できたことを確認してから、新しいランダム鍵で再暗号化する。
            const rawBytes = crypto.getRandomValues(new Uint8Array(32));
            const newKey = await importInternalRawKey(rawBytes);
            const encrypted = {};
            for (const name of ['diaries', 'schedules', 'memos']) {
                encrypted[name] = [];
                for (const record of decoded[name]) encrypted[name].push(await encryptRecordWithKey(record, newKey));
            }

            const record = { key: INTERNAL_DATA_KEY_ID, version: 3 };
            if (primaryPassword !== null) {
                record.primaryWrap = await wrapInternalRawKey(rawBytes, primaryPassword);
            } else if (oldKey) {
                // 既存のパスコード保護を残し、その親鍵から新鍵へつなぐ。
                if (previousRecord && previousRecord.primaryWrap) {
                    record.primaryWrap = previousRecord.primaryWrap;
                    const chain = getInternalKeyWrapChain(previousRecord, 'primary');
                    chain.push(await wrapInternalRawKeyWithCryptoKey(rawBytes, oldKey));
                    record.primaryKeyWraps = chain;
                } else {
                    const chain = getInternalKeyWrapChain(previousRecord, 'primary');
                    chain.push(await wrapInternalRawKeyWithCryptoKey(rawBytes, oldKey));
                    record.primaryKeyWraps = chain;
                    record.primaryUnlockKeyMaterial = previousRecord?.primaryUnlockKeyMaterial || oldKey;
                }
            }

            if (recoveryPassword !== null) {
                record.recoveryWrap = await wrapInternalRawKey(rawBytes, recoveryPassword);
            } else if (previousRecord && previousRecord.recoveryWrap && oldKey) {
                // 本人確認パスコードを再入力できない処理でも、既存の回復経路を切らさない。
                record.recoveryWrap = previousRecord.recoveryWrap;
                const chain = getInternalKeyWrapChain(previousRecord, 'recovery');
                chain.push(await wrapInternalRawKeyWithCryptoKey(rawBytes, oldKey));
                record.recoveryKeyWraps = chain;
            }

            if (keepLocalKey) record.localKeyMaterial = newKey;
            await new Promise((resolve, reject) => {
                const tx = db.transaction(['diaries', 'schedules', 'memos', 'cryptoKeys'], 'readwrite');
                for (const name of ['diaries', 'schedules', 'memos']) {
                    const store = tx.objectStore(name);
                    store.clear();
                    for (const item of encrypted[name]) store.put(item);
                }
                const keys = tx.objectStore('cryptoKeys');
                keys.put(record);
                keys.delete('internal-data-key');
                tx.oncomplete = resolve;
                tx.onerror = () => reject(tx.error || new Error('暗号鍵の安全な移行に失敗しました'));
                tx.onabort = () => reject(tx.error || new Error('暗号鍵の移行が中断されました'));
            });
            internalDataKeyRawBytes = rawBytes;
            internalDataKeyPromise = Promise.resolve(newKey);
            return newKey;
        }
        async function unlockInternalDataKeyWithPrimaryPassword(password) {
            ensureAuthCryptoAvailable();
            const record = await readInternalKeyRecord();
            if (record && record.primaryWrap) {
                try {
                    const rootRaw = await unwrapInternalRawKey(record.primaryWrap, password);
                    const rootKey = await importInternalRawKey(rootRaw);
                    const chain = getInternalKeyWrapChain(record, 'primary');
                    let raw = rootRaw;
                    let key = rootKey;
                    if (chain.length) {
                        const unwrapped = await unwrapInternalKeyWrapChain(rootRaw, chain);
                        raw = unwrapped.rawBytes;
                        key = unwrapped.keyMaterial;
                        // 一度正常に復元できたら、次回以降は新しい鍵を直接パスコードで保護する。
                        record.primaryWrap = await wrapInternalRawKey(raw, password);
                        delete record.primaryKeyWraps;
                        delete record.primaryKeyWrap;
                        delete record.primaryUnlockKeyMaterial;
                        delete record.localKeyMaterial;
                        await saveInternalKeyRecord(record);
                    } else if (record.localKeyMaterial) {
                        delete record.localKeyMaterial;
                        await saveInternalKeyRecord(record);
                    }
                    internalDataKeyRawBytes = raw;
                    internalDataKeyPromise = Promise.resolve(key);
                    return key;
                } catch (error) {
                    // パスコード照合自体は unlockApp() 側で完了している。
                    // 旧版から残った端末内鍵がある場合は、それを使ってデータ鍵を再構成し、
                    // 正しいパスコードで新しい primaryWrap を作り直す。
                    // localKeyMaterial がない場合は誤った鍵で上書きしない。
                    if (record.localKeyMaterial) {
                        console.warn('保存済みの起動用鍵ラップを復元できないため、端末内鍵から安全に再構成します。', error);
                        return migrateInternalDataKey(record.localKeyMaterial, password, null, false, record);
                    }
                    throw new Error('暗号鍵を復元できませんでした。パスコードと暗号鍵の保護情報が一致しません。');
                }
            }

            // 旧形式または省略設定中に作成された鍵チェーンは、本人パスコード照合後に
            // 新しい鍵を直接ラップし直して、次回から通常の起動認証だけで復元できるようにする。
            const chain = getInternalKeyWrapChain(record, 'primary');
            const chainRoot = record && record.primaryUnlockKeyMaterial;
            if (record && chain.length && chainRoot) {
                let key = chainRoot;
                let raw = null;
                for (const wrap of chain) {
                    raw = await unwrapInternalRawKeyWithCryptoKey(wrap, key);
                    key = await importInternalRawKey(raw);
                }
                if (!raw) throw new Error('暗号鍵の連結情報が不完全です');
                record.primaryWrap = await wrapInternalRawKey(raw, password);
                delete record.primaryKeyWraps;
                delete record.primaryKeyWrap;
                delete record.primaryUnlockKeyMaterial;
                delete record.localKeyMaterial;
                await saveInternalKeyRecord(record);
                internalDataKeyRawBytes = raw;
                internalDataKeyPromise = Promise.resolve(key);
                return key;
            }

            const legacyKey = record && (record.keyMaterial || record.localKeyMaterial);
            if (legacyKey) return migrateInternalDataKey(legacyKey, password, null, false, record);
            return migrateInternalDataKey(null, password, null, false, record);
        }
        async function unlockInternalDataKeyWithoutPassword() {
            ensureAuthCryptoAvailable();
            const record = await readInternalKeyRecord();
            if (record && record.localKeyMaterial) {
                internalDataKeyPromise = Promise.resolve(record.localKeyMaterial);
                internalDataKeyRawBytes = null;
                return record.localKeyMaterial;
            }
            if (record && record.primaryUnlockKeyMaterial && getInternalKeyWrapChain(record, 'primary').length) {
                let key = record.primaryUnlockKeyMaterial;
                let raw = null;
                for (const wrap of getInternalKeyWrapChain(record, 'primary')) {
                    raw = await unwrapInternalRawKeyWithCryptoKey(wrap, key);
                    key = await importInternalRawKey(raw);
                }
                internalDataKeyRawBytes = raw;
                internalDataKeyPromise = Promise.resolve(key);
                return key;
            }
            if (record && record.keyMaterial) {
                internalDataKeyPromise = Promise.resolve(record.keyMaterial);
                internalDataKeyRawBytes = null;
                return record.keyMaterial;
            }
            if (record && record.primaryWrap) {
                throw new Error('端末内の暗号鍵が見つかりません。起動時パスコードを一時的に有効にして認証してください。');
            }
            return migrateInternalDataKey(null, null, null, true, record);
        }
        async function unlockInternalDataKeyWithRecoveryPassword(password) {
            ensureAuthCryptoAvailable();
            const record = await readInternalKeyRecord();
            if (record && record.recoveryWrap) {
                let raw = await unwrapInternalRawKey(record.recoveryWrap, password);
                let key = await importInternalRawKey(raw);
                const chain = getInternalKeyWrapChain(record, 'recovery');
                if (chain.length) {
                    const unwrapped = await unwrapInternalKeyWrapChain(raw, chain);
                    raw = unwrapped.rawBytes;
                    key = unwrapped.keyMaterial;
                }
                internalDataKeyRawBytes = raw;
                internalDataKeyPromise = Promise.resolve(key);
                return key;
            }
            const legacyKey = record && (record.keyMaterial || record.localKeyMaterial);
            if (legacyKey) {
                internalDataKeyPromise = Promise.resolve(legacyKey);
                internalDataKeyRawBytes = null;
                return legacyKey;
            }
            throw new Error('本人確認用の暗号鍵情報がありません。');
        }
        async function rewrapInternalDataKeyWithPrimaryPassword(newPassword, recoveryPassword = null) {
            if (!internalDataKeyPromise) throw new Error('暗号鍵がまだ読み込まれていません');
            if (!internalDataKeyRawBytes) {
                const oldKey = await internalDataKeyPromise;
                const record = await readInternalKeyRecord();
                return migrateInternalDataKey(oldKey, newPassword, recoveryPassword, config.startupPasswordRequired === false, record);
            }
            const record = await readInternalKeyRecord() || { key: INTERNAL_DATA_KEY_ID, version: 3 };
            record.primaryWrap = await wrapInternalRawKey(internalDataKeyRawBytes, newPassword);
            delete record.primaryKeyWraps;
            delete record.primaryKeyWrap;
            delete record.primaryUnlockKeyMaterial;
            if (config.startupPasswordRequired === false) {
                record.localKeyMaterial = await internalDataKeyPromise;
            } else {
                delete record.localKeyMaterial;
            }
            await saveInternalKeyRecord(record);
        }
        async function ensureInternalDataKeyRecoveryWrap(recoveryPassword) {
            if (!internalDataKeyPromise) throw new Error('暗号鍵がまだ読み込まれていません');
            if (!internalDataKeyRawBytes) {
                const oldKey = await internalDataKeyPromise;
                const existingRecord = await readInternalKeyRecord();
                // 省略設定でも既存CryptoKeyを捨てず、新しいデータ鍵へ安全に移行する。
                // 起動時パスコード用の親鍵チェーンは維持し、本人確認パスコード用の
                // recoveryWrap は新しいデータ鍵を直接復元できる形で作成する。
                await migrateInternalDataKey(oldKey, null, recoveryPassword, config.startupPasswordRequired === false, existingRecord);
                return true;
            }
            const record = await readInternalKeyRecord() || { key: INTERNAL_DATA_KEY_ID, version: 3 };
            record.recoveryWrap = await wrapInternalRawKey(internalDataKeyRawBytes, recoveryPassword);
            delete record.recoveryKeyWraps;
            delete record.recoveryKeyWrap;
            await saveInternalKeyRecord(record);
            return true;
        }
        async function getInternalDataKeyBackupEnvelope() {
            const record = await readInternalKeyRecord();
            if (!record || !record.recoveryWrap) return null;
            return {
                version: 2,
                primaryWrap: record.primaryWrap || null,
                primaryKeyWraps: getInternalKeyWrapChain(record, 'primary'),
                recoveryWrap: record.recoveryWrap,
                recoveryKeyWraps: getInternalKeyWrapChain(record, 'recovery')
            };
        }
        async function getInternalDataKey() {
            ensureAuthCryptoAvailable();
            if (!internalDataKeyPromise) throw new Error('暗号鍵が認証後に読み込まれていません');
            return internalDataKeyPromise;
        }
        async function encryptInternalRecord(storeName, record) {
            if (!isUserDataStore(storeName)) return record;
            const keyMaterial = await getInternalDataKey();
            return encryptRecordWithKey(record, keyMaterial);
        }
        async function decryptInternalRecord(storeName, record) {
            if (!isUserDataStore(storeName) || !record || record.__encryptedRecord !== true) return record;
            const keyMaterial = await getInternalDataKey();
            const plaintext = await crypto.subtle.decrypt(
                { name: 'AES-GCM', iv: base64ToBytes(record.iv) }, keyMaterial, base64ToBytes(record.cipher)
            );
            return JSON.parse(new TextDecoder().decode(plaintext));
        }
        async function deriveBackupKeyFromPassword(password, salt, usages) {
            const material = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveKey']);
            return crypto.subtle.deriveKey(
                { name: 'PBKDF2', salt, iterations: 310000, hash: 'SHA-256' },
                material, { name: 'AES-GCM', length: 256 }, false, usages
            );
        }
        async function wrapManualBackupKey(rawKeyBytes, password) {
            const salt = crypto.getRandomValues(new Uint8Array(16));
            const iv = crypto.getRandomValues(new Uint8Array(12));
            const key = await deriveBackupKeyFromPassword(password, salt, ['encrypt']);
            const wrapped = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, rawKeyBytes);
            return { salt: bytesToBase64(salt), iv: bytesToBase64(iv), data: bytesToBase64(new Uint8Array(wrapped)), iterations: 310000 };
        }
        async function createPortableBackupKey(password) {
            ensureAuthCryptoAvailable();
            const rawKey = crypto.getRandomValues(new Uint8Array(32));
            return {
                rawKey: bytesToBase64(rawKey),
                keyWrap: await wrapManualBackupKey(rawKey, password)
            };
        }
        async function encryptBackupWithLocalKey(payload) {
            ensureAuthCryptoAvailable();
            if (!config.manualBackupKeyWrap) throw new Error('自動暗号化キーが未設定です');
            const key = await getPortableBackupKey();
            const iv = crypto.getRandomValues(new Uint8Array(12));
            const cipher = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, new TextEncoder().encode(JSON.stringify(payload)));
            return { format: 'dejicho-encrypted-backup', version: 2, algorithm: 'AES-256-GCM', iv: bytesToBase64(iv), data: bytesToBase64(new Uint8Array(cipher)), keyWrap: config.manualBackupKeyWrap };
        }
        async function encryptBackupWithPassword(payload, password) {
            ensureAuthCryptoAvailable();
            const salt = crypto.getRandomValues(new Uint8Array(16));
            const iv = crypto.getRandomValues(new Uint8Array(12));
            const key = await deriveBackupKeyFromPassword(password, salt, ['encrypt']);
            const cipher = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, new TextEncoder().encode(JSON.stringify(payload)));
            return { format: 'dejicho-encrypted-backup', version: 1, algorithm: 'AES-256-GCM', kdf: 'PBKDF2-SHA-256', iterations: 310000, salt: bytesToBase64(salt), iv: bytesToBase64(iv), data: bytesToBase64(new Uint8Array(cipher)) };
        }
        async function attachPortableInternalDataKey(payload, password) {
            const envelope = payload && payload.internalDataKeyEnvelope;
            if (!envelope || !envelope.recoveryWrap) return payload;
            let raw = await unwrapInternalRawKey(envelope.recoveryWrap, password);
            const chain = Array.isArray(envelope.recoveryKeyWraps)
                ? envelope.recoveryKeyWraps
                : (envelope.recoveryKeyWrap ? [envelope.recoveryKeyWrap] : []);
            if (chain.length) {
                const unwrapped = await unwrapInternalKeyWrapChain(raw, chain);
                raw = unwrapped.rawBytes;
            }
            payload.__internalDataKeyRawBytes = bytesToBase64(raw);
            payload.__internalDataKeyEnvelope = envelope;
            return payload;
        }
        async function decryptBackupWithPassword(envelope, password) {
            if (!envelope || envelope.format !== 'dejicho-encrypted-backup') return envelope;
            ensureAuthCryptoAvailable();
            if (envelope.version === 2 && envelope.keyWrap) {
                const wrap = envelope.keyWrap;
                const wrapKey = await deriveBackupKeyFromPassword(password, base64ToBytes(wrap.salt), ['decrypt']);
                const rawKey = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: base64ToBytes(wrap.iv) }, wrapKey, base64ToBytes(wrap.data));
                const key = await crypto.subtle.importKey('raw', rawKey, { name: 'AES-GCM' }, false, ['decrypt']);
                const plaintext = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: base64ToBytes(envelope.iv) }, key, base64ToBytes(envelope.data));
                const payload = JSON.parse(new TextDecoder().decode(plaintext));
                await attachPortableInternalDataKey(payload, password);
                // 復元先端末でも以後の自動バックアップを同じ本人確認パスコードで
                // 作成できるよう、復号した鍵を端末内設定へ引き継ぐため一時的に添付する。
                payload.__portableBackupKey = bytesToBase64(new Uint8Array(rawKey));
                payload.__portableBackupKeyWrap = wrap;
                payload.__recoveryPassForAuth = String(password);
                return payload;
            }
            if (envelope.version !== 1) return envelope;
            const key = await deriveBackupKeyFromPassword(password, base64ToBytes(envelope.salt), ['decrypt']);
            const plaintext = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: base64ToBytes(envelope.iv) }, key, base64ToBytes(envelope.data));
            const payload = JSON.parse(new TextDecoder().decode(plaintext));
            await attachPortableInternalDataKey(payload, password);
            payload.__recoveryPassForAuth = String(password);
            return payload;
        }

        async function encryptAutoBackupPayload(payload) {
            // 自動バックアップは別端末でも本人確認パスコードで復元できる形式に統一する。
            // ポータブル鍵が未設定の場合、端末固有鍵へ黙ってフォールバックすると
            // 「自動同期できているのに別端末では復元できない」状態になるため、保存自体を中止する。
            if (!config.manualBackupKeyWrap) {
                throw new Error('自動バックアップの共通暗号鍵が未設定です。本人確認設定を完了してから自動バックアップを利用してください。');
            }
            const key = await getPortableBackupKey();
            const iv = crypto.getRandomValues(new Uint8Array(12));
            const cipher = await crypto.subtle.encrypt(
                { name: 'AES-GCM', iv }, key,
                new TextEncoder().encode(JSON.stringify(payload))
            );
            return {
                format: 'dejicho-encrypted-backup',
                version: 2,
                algorithm: 'AES-256-GCM',
                iv: bytesToBase64(iv),
                data: bytesToBase64(new Uint8Array(cipher)),
                keyWrap: config.manualBackupKeyWrap,
                backupType: 'automatic'
            };
        }
        async function decryptAutoBackupPayload(envelope) {
            if (!envelope || envelope.format !== 'dejicho-local-encrypted-auto-backup' || envelope.version !== 1) return envelope;
            // 旧形式は作成元ブラウザのIndexedDB鍵でのみ復号可能。旧データの救出用に残す。
            const keyMaterial = await getInternalDataKey();
            const plaintext = await crypto.subtle.decrypt(
                { name: 'AES-GCM', iv: base64ToBytes(envelope.iv) },
                keyMaterial, base64ToBytes(envelope.data)
            );
            return JSON.parse(new TextDecoder().decode(plaintext));
        }


async function saveDataToDB(storeName, data) {
            if (fullInitializationInProgress) {
                throw new Error('全データ初期化中のため、データの保存を停止しています。');
            }
            // 編集画面での入力・写真添付・プレビュー中は、明示的な保存操作以外の
            // 日記・予定・メモのIndexedDB書き込みを禁止する。下書きはメモリ上に保持する。
            const activeEditor = document.querySelector('#view-editor.active, #view-memo-editor.active');
            if (activeEditor && isUserDataStore(storeName) && !explicitEditorCommitInProgress) {
                throw new Error('編集中のデータは「保存」を押すまでデータベースへ書き込みません。');
            }
            if (!db || !db.objectStoreNames.contains(storeName)) await initDB();
            // 同一内容の再保存は行わない。特にconfigはログイン時の補正処理などから
            // 同じ値が渡されてもIndexedDBのputを発生させない。
            if (data && ((isUserDataStore(storeName) && data.id != null) || (storeName === 'config' && data.key != null))) {
                try {
                    const recordKey = isUserDataStore(storeName) ? data.id : data.key;
                    const existingRaw = await new Promise((resolve, reject) => {
                        const tx = db.transaction(storeName, 'readonly');
                        const request = tx.objectStore(storeName).get(recordKey);
                        request.onsuccess = () => resolve(request.result || null);
                        request.onerror = () => reject(request.error || tx.error);
                        tx.onerror = () => reject(tx.error);
                    });
                    if (existingRaw) {
                        if (isUserDataStore(storeName) && existingRaw.__encryptedRecord === true) {
                            const existingData = await decryptInternalRecord(storeName, existingRaw);
                            if (JSON.stringify(existingData) === JSON.stringify(data)) return;
                        } else if (storeName === 'config' && JSON.stringify(existingRaw) === JSON.stringify(data)) {
                            return;
                        }
                    }
                } catch (comparisonError) {
                    // 比較に失敗した場合は保存を止めず、従来どおり安全に保存する。
                    console.warn('既存データとの比較を省略しました:', comparisonError);
                }
            }
            const storedData = await encryptInternalRecord(storeName, data);
            return new Promise((resolve, reject) => {
                try {
                    const tx = db.transaction(storeName, 'readwrite');
                    tx.objectStore(storeName).put(storedData);
                    tx.oncomplete = () => {
                        resolve();
                        if (isUserDataStore(storeName)) {
                            // 保存トランザクション完了後にのみ、保存済みデータ容量を再計測する。
                            void refreshStorageUsageDisplay();
                        }
                        if (!autoBackupInternalWrite && isUserDataStore(storeName)) {
                            queueAutoBackupSync();
                            if (pendingDashboardUnlockConfigSave) {
                                pendingDashboardUnlockConfigSave = false;
                                void saveDataToDB('config', { key: 'main', ...config }).catch(error => {
                                    pendingDashboardUnlockConfigSave = true;
                                    console.warn('テーマ解放設定の保存を次回のデータ変更まで延期します:', error);
                                });
                            }
                        }
                    };
                    tx.onerror = () => reject(tx.error || new Error('保存に失敗しました'));
                    tx.onabort = () => reject(tx.error || new Error('保存処理が中断されました'));
                } catch (error) { reject(error); }
            });
        }

        // 日付重複の確認と保存を同じreadwriteトランザクション内で行い、
        // 複数タブから同時に保存された場合も同じ日付への重複登録を防ぐ。
        async function saveDiaryToDBWithUniqueDate(entry, editingId) {
            const storedDiaries = await getAllFromDB('diaries');
            const editingDiary = editingId != null
                ? storedDiaries.find(d => String(d.id) === String(editingId))
                : null;
            const isKeepingExistingDate = editingDiary
                && String(editingDiary.date || '').slice(0, 10) === String(entry.date || '').slice(0, 10);
            const duplicateDate = !isKeepingExistingDate && storedDiaries.some(d =>
                String(d.date || '').slice(0, 10) === String(entry.date || '').slice(0, 10)
                && (editingId == null || String(d.id) !== String(editingId))
            );
            if (duplicateDate) return false;
            await saveDataToDB('diaries', entry);
            return true;
        }

async function deleteFromDB(storeName, id) {
            if (!db || !db.objectStoreNames.contains(storeName)) await initDB();

            // 削除前に、削除対象レコード自身の保存サイズと全体合計を取得する。
            // 削除後は「削除前合計 − 対象レコードサイズ」を容量表示へ反映する。
            let deletedRecordBytes = 0;
            let usageBeforeDelete = null;
            if (isUserDataStore(storeName)) {
                const before = await calculateSavedUserDataBytes();
                usageBeforeDelete = before.totalBytes;
                const targetRecord = await new Promise((resolve, reject) => {
                    try {
                        const tx = db.transaction(storeName, 'readonly');
                        const request = tx.objectStore(storeName).get(id);
                        request.onsuccess = () => resolve(request.result);
                        request.onerror = () => reject(request.error || tx.error || new Error('削除対象のサイズ取得に失敗しました'));
                        tx.onerror = () => reject(tx.error || new Error('削除対象のサイズ取得に失敗しました'));
                        tx.onabort = () => reject(tx.error || new Error('削除対象のサイズ取得が中断されました'));
                    } catch (error) { reject(error); }
                });
                if (targetRecord !== undefined) deletedRecordBytes = calculateStoredRecordBytes(targetRecord);
            }

            // 指定IDのレコードが実在することを同じreadwriteトランザクション内で確認してから削除する。
            // IDを文字列化して照合すると別キーを誤って扱う可能性があるため、型も含めてそのまま照合する。
            await new Promise((resolve, reject) => {
                let targetExists = false;
                let settled = false;
                const tx = db.transaction(storeName, 'readwrite');
                const store = tx.objectStore(storeName);
                const getRequest = store.get(id);
                getRequest.onsuccess = () => {
                    targetExists = getRequest.result !== undefined;
                    if (targetExists) store.delete(id);
                };
                getRequest.onerror = () => reject(getRequest.error || tx.error || new Error('削除対象の確認に失敗しました'));
                tx.oncomplete = () => {
                    if (settled) return;
                    settled = true;
                    if (targetExists) resolve();
                    else reject(new Error('削除対象のデータが見つかりません。画面を更新して、もう一度お試しください。'));
                };
                tx.onerror = () => {
                    if (settled) return;
                    settled = true;
                    reject(tx.error || new Error('データの削除に失敗しました'));
                };
                tx.onabort = () => {
                    if (settled) return;
                    settled = true;
                    reject(tx.error || new Error('データの削除処理が中断されました'));
                };
            });

            // 削除トランザクション完了後、同じキーが残っていないことを再確認する。
            const remaining = await new Promise((resolve, reject) => {
                const tx = db.transaction(storeName, 'readonly');
                const request = tx.objectStore(storeName).get(id);
                request.onsuccess = () => resolve(request.result);
                request.onerror = () => reject(request.error || tx.error || new Error('削除結果の確認に失敗しました'));
                tx.onerror = () => reject(tx.error || new Error('削除結果の確認に失敗しました'));
                tx.onabort = () => reject(tx.error || new Error('削除結果の確認が中断されました'));
            });
            if (remaining !== undefined) throw new Error('削除後もデータが残っています。画面を更新して、もう一度お試しください。');

            // 削除対象の実測サイズを削除前合計から差し引き、まず表示へ即時反映する。
            // 削除後のIndexedDBを再走査して合計との差異を補正する。
            if (isUserDataStore(storeName) && usageBeforeDelete !== null) {
                const usageEl = document.getElementById('storageUsageStatus');
                if (usageEl) usageEl.textContent = formatSavedDataBytes(Math.max(0, usageBeforeDelete - deletedRecordBytes));
            }
            try {
                const after = await calculateSavedUserDataBytes();
                const usageEl = document.getElementById('storageUsageStatus');
                if (usageEl) usageEl.textContent = formatSavedDataBytes(after.totalBytes);
                // 計測値が差し引き計算と一致しない場合は、実際の残存レコード合計を正として表示する。
                const expected = Math.max(0, (usageBeforeDelete ?? after.totalBytes) - deletedRecordBytes);
                if (isUserDataStore(storeName) && after.totalBytes !== expected) {
                    console.warn('削除サイズ差分と残存データ合計に差異があるため、残存データの再計測値を採用しました。', { expected, actual: after.totalBytes, deletedRecordBytes });
                }
            } catch (error) { console.warn('削除後の容量表示を更新できませんでした:', error); }
            if (!autoBackupInternalWrite && isUserDataStore(storeName)) queueAutoBackupSync();
        }

        async function getAllFromDB(storeName) {
            if (!db) await initDB();
            const raw = await new Promise((resolve, reject) => {
                try {
                    const tx = db.transaction(storeName, 'readonly');
                    const request = tx.objectStore(storeName).getAll();
                    request.onsuccess = () => resolve(request.result || []);
                    request.onerror = () => reject(request.error || tx.error || new Error('データの読み込みに失敗しました'));
                    tx.onerror = () => reject(tx.error || new Error('データの読み込みに失敗しました'));
                    tx.onabort = () => reject(tx.error || new Error('データの読み込みが中断されました'));
                } catch (error) { reject(error); }
            });
            if (!isUserDataStore(storeName)) return raw;
            const result = [];
            for (const record of raw) {
                const decoded = await decryptInternalRecord(storeName, record);
                result.push(decoded);
            }
            // 読み込みだけではIndexedDBへ書き戻さない。
            // 旧形式の平文レコードは復号・表示だけ行い、ユーザーが実際に
            // 保存操作をしたときに、そのレコードを暗号化形式で保存する。
            return result;
        }

        async function getFromDB(storeName, id) {
            if (!db) await initDB();
            const raw = await new Promise((resolve, reject) => {
                try {
                    const tx = db.transaction(storeName, 'readonly');
                    const request = tx.objectStore(storeName).get(id);
                    request.onsuccess = () => resolve(request.result);
                    request.onerror = () => reject(request.error || tx.error || new Error('データの読み込みに失敗しました'));
                    tx.onerror = () => reject(tx.error || new Error('データの読み込みに失敗しました'));
                    tx.onabort = () => reject(tx.error || new Error('データの読み込みが中断されました'));
                } catch (error) { reject(error); }
            });
            if (!raw || !isUserDataStore(storeName)) return raw;
            // 単件読み込み時も、閲覧だけで旧形式データを書き換えない。
            // 実際の編集・保存時に saveDataToDB() が暗号化形式で保存する。
            return await decryptInternalRecord(storeName, raw);
        }

function launchFirework() {
    const x = Math.random() * window.innerWidth;
    const y = Math.random() * (window.innerHeight * 0.83); 
    const colors = ['#ff8a80', '#ffd700', '#a2d2ff', '#ffb7c5', '#ffffff', '#008000','#ffc0cb', '#ffa500', '#00ff00', '#ffd700', '#165e83', '#b7282e', '#68be8d', '#39ff14', '#663399', '#bf00ff', '#00f3ff', '#b3e5fc', '#c8e6c9', '#fff9c4', '#e1bee7', '#ffe0b2', '#fffff0', '#f0fff0', '#f0f8ff', '#ff34e1', '#b0e0e6', '#e0eadd'];
    const color = colors[Math.floor(Math.random() * colors.length)];
    
    for (let i = 0; i < 120; i++) {
        const particle = document.createElement('div');
        particle.className = 'firework-particle';
        particle.style.backgroundColor = color;
        particle.style.left = x + 'px';
        particle.style.top = y + 'px';
        
        const angle = Math.random() * Math.PI * 2;
        const velocity = Math.random() * 100 + 50;
        particle.style.setProperty('--dx', Math.cos(angle) * velocity + 'px');
        particle.style.setProperty('--dy', Math.sin(angle) * velocity + 'px');
        
        document.body.appendChild(particle);
        
        setTimeout(() => particle.remove(), 1200);
    }
}


function launchMultipleFireworks() {
    const count = Math.floor(Math.random() * 2) + 1;
    
    for (let i = 0; i < count; i++) {

        setTimeout(launchFirework, Math.random() * 1000);
    }
}
        
        function startRandomFireworks() {
    launchMultipleFireworks();

    const nextInterval = Math.random() * 3000 + 1000;
    
    setTimeout(startRandomFireworks, nextInterval);
}
function checkNewYearFireworks() {
    const now = new Date();
    const month = now.getMonth() + 1;
    const date = now.getDate();
    const todayStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    const birthday = schedules.find(s => s.date === todayStr && s.title.includes('誕生日'));
    if ((month === 12 && date === 31) || (month === 1 && date === 1) || (birthday)) {
        startRandomFireworks();
    }
}

window.__dejichoUserDataReady = false;

window.onload = async () => {
    // 認証待機中でもロック画面のアイコンを先に描画する。
    // createIcons() をデータ読み込み後まで遅らせると、認証画面では data-lucide が未変換のまま残る。
    createIcons();
    try {
        await initDB();
    } catch (dbOpenError) {
        console.error('IndexedDBを開けませんでした。データベースは自動削除していません。', dbOpenError);
        const message = document.createElement('div');
        message.id = 'indexeddb-open-recovery';
        message.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:rgba(0,0,0,.82);display:flex;align-items:center;justify-content:center;padding:22px;box-sizing:border-box;';
        message.innerHTML = `
            <section style="width:min(100%,520px);background:var(--card-bg,#fff);color:var(--text-color,#222);border-radius:18px;padding:24px;box-sizing:border-box;box-shadow:0 12px 40px rgba(0,0,0,.3);">
                <h2 style="margin:0 0 12px;font-size:1.25rem;">保存データを開けません</h2>
                <p style="line-height:1.7;">ブラウザが日記の保存領域（IndexedDB）を開けませんでした。日記データを守るため、データベースの削除や初期化は行っていません。</p>
                <p style="line-height:1.7;">このHTMLをAndroidのファイルアプリ経由（content://）で開いている場合は、でじ帖のHTTPS版をChromeで開いてください。ローカル版を使い続ける場合は、Chromeを完全に終了して再起動してから再試行してください。</p>
                <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:18px;">
                    <button id="indexeddb-retry-open" type="button" style="border:0;border-radius:10px;padding:12px 16px;cursor:pointer;">もう一度試す</button>
                    <a href="https://northernmaiko08-npl.github.io/terima-kasih/" style="display:inline-flex;align-items:center;border-radius:10px;padding:12px 16px;text-decoration:none;background:#e8e8e8;color:#222;">HTTPS版を開く</a>
                </div>
            </section>`;
        document.body.appendChild(message);
        document.getElementById('indexeddb-retry-open').addEventListener('click', () => location.reload());
        return;
    }
    // 認証設定だけを先に読み込み、起動時パスコードが有効なら
    // 日記・予定・メモの復号／読み込みを認証完了まで行わない。
    await loadConfigBeforeUserData();

    // まず背景テーマのCSSだけを同期的に反映する。
    // テーマ固有の浮遊アニメーションは、パスコード省略判定と初回描画が
    // 完了するまで開始せず、モバイル端末での起動時負荷を分散する。
    applyTheme({ deferEffects: true });

    // 背景テーマの変更を先に画面へ描画させてから、パスコード自動スキップへ進む。
    // requestAnimationFrameでテーマ反映後の描画機会を確保し、その後わずかに待機する。
    await new Promise(resolve => {
        requestAnimationFrame(() => setTimeout(resolve, 320));
    });

    const needsStartupUnlock = !hasPrimaryAuth() || config.startupPasswordRequired !== false;
    let unlockPromise = null;
    if (needsStartupUnlock) {
        startupDataReadyPromise = new Promise(resolve => { startupDataReadyResolver = resolve; });
        unlockPromise = new Promise(resolve => { startupUnlockResolver = resolve; });
    }
    // パスコード省略設定の場合も、従来どおりロック画面を閉じる。
    checkSecurity();
    if (unlockPromise) await unlockPromise;
    else await unlockInternalDataKeyWithoutPassword();

    // 認証設定は loadConfigBeforeUserData() で取得済み。
    // 日記・予定・メモの読み込みを待たず、セキュリティ設定のお願いだけ先にDOMへ反映する。
    renderSecurityReminderImmediately();

    // 画面表示に不要なストレージ保護・容量確認・バックアップ再接続は、
    // 初回描画を待たせないようバックグラウンドで実行する。
    await loadData();
    // 自動下書き復元がDB未読込の状態で走らないよう、データ準備完了を明示する。
    window.__dejichoUserDataReady = true;
    // 通常の予定・バックアップ通知はデータ読み込み後に更新する。
    renderNotifications();
    // 起動しただけで過去の予定を削除しない。予定の削除はユーザー操作時のみ行う。

    // データ読み込み直後に画面と通知を描画する。
    createIcons();
    renderAll();
    const startupViewerBookmarkBtn = document.getElementById('viewer-bookmark-btn');
    if (startupViewerBookmarkBtn) startupViewerBookmarkBtn.style.setProperty('display', 'none', 'important');

    // 初回描画後に認証画面を閉じる。ここではテーマ演出をまだ開始しない。
    const startupLockScreen = document.getElementById('lock-screen');
    if (startupLockScreen) startupLockScreen.style.transform = 'translateY(-100%)';

    // 認証処理側の画面遷移を解放してから、テーマ演出を開始可能にする。
    if (startupDataReadyResolver) {
        startupDataReadyResolver();
        startupDataReadyResolver = null;
    }

    // 背景テーマ→自動ロック判定/解除→データ読込→初回描画の順序を崩さず、
    // 最後にテーマ演出だけを1回予約する。
    startupThemeEffectsReady = true;
    scheduleThemeEffects();

    // 保存領域の保護・容量確認・自動バックアップの状態更新は描画後に行う。
    void (async () => {
        try {
            await protectStorage();
            await checkStorageHealth();
            await updateAutoBackupStatus();
        } catch (startupMaintenanceError) {
            console.warn('起動後のバックグラウンド確認に失敗しました:', startupMaintenanceError);
        }
    })();

    
    requestAnimationFrame(() => {
        window.scrollTo(0, 0);
        setTimeout(() => window.scrollTo(0, 0), 50);
    });

    checkNewYearFireworks(); 

};

        function checkSecurity() {
            const lockScreen = document.getElementById('lock-screen');
            const select = document.getElementById('startup-password-select');

            if (!hasPrimaryAuth()) {
                // 認証状態の判定が終わった時点で、ブランド・開発者名・初期設定画面を同時に表示する。
                lockScreen.style.transform = '';
                document.getElementById('lock-brand')?.classList.remove('hidden');
                document.getElementById('lock-credit')?.classList.remove('hidden');
                document.getElementById('lock-standard')?.classList.remove('hidden');
                document.getElementById('lock-recovery')?.classList.add('hidden');
                document.getElementById('lock-title').innerText = '初期パスコード設定';
                document.getElementById('lock-msg').innerText = '※お好きなパスコードを設定してください';
                document.getElementById('first-setup-msg').classList.remove('hidden');
                document.getElementById('forget-trigger').classList.add('hidden');
                if (select) select.value = 'required';
                return;
            }

            // 既存ユーザーの場合のみ、認証情報の読み込み完了後に通常ログイン画面を表示する。
            const standardLock = document.getElementById('lock-standard');
            // ブランド・開発者名・ログイン画面を同じタイミングで表示する。
            document.getElementById('lock-brand')?.classList.remove('hidden');
            document.getElementById('lock-credit')?.classList.remove('hidden');
            standardLock?.classList.remove('hidden');
            document.getElementById('lock-recovery')?.classList.add('hidden');
            document.getElementById('first-setup-msg')?.classList.add('hidden');
            document.getElementById('forget-trigger')?.classList.remove('hidden');
            document.getElementById('lock-title').innerText = 'パスコードを入力';
            document.getElementById('lock-msg').innerText = '※アプリを保護しています';

            const requireAtStartup = config.startupPasswordRequired !== false;
            if (select) select.value = requireAtStartup ? 'required' : 'skip';
            lockScreen.style.transform = requireAtStartup ? '' : 'translateY(-100%)';
        }

        async function setStartupPasswordRequirement(value) {
            if (!hasPrimaryAuth()) {
                const select = document.getElementById('startup-password-select');
                if (select) select.value = 'required';
                alert('まずパスコードを設定してください。');
                return;
            }

            const requirePassword = value === 'required';
            const keyRecord = await readInternalKeyRecord();
            if (!requirePassword) {
                const keyMaterial = await getInternalDataKey();
                const nextRecord = keyRecord || { key: INTERNAL_DATA_KEY_ID, version: 3 };
                nextRecord.localKeyMaterial = keyMaterial;
                await saveInternalKeyRecord(nextRecord);
            } else if (keyRecord && (keyRecord.primaryWrap || keyRecord.primaryUnlockKeyMaterial || getInternalKeyWrapChain(keyRecord, 'primary').length)) {
                // 起動時パスコードで復元できる親鍵または鍵チェーンがある場合だけ、
                // 省略用の端末内データ鍵を削除する。旧形式の鍵しかない場合はロックアウト防止で保持。
                delete keyRecord.localKeyMaterial;
                await saveInternalKeyRecord(keyRecord);
            }
            config.startupPasswordRequired = requirePassword;
            await saveConfig();
        }

        function hidePasscodeKeyboard() {
            const passInput = document.getElementById('pass-input');
            if (passInput) passInput.blur();
            if (document.activeElement && typeof document.activeElement.blur === 'function') document.activeElement.blur();
        }

        async function unlockApp() {
            const passInput = document.getElementById('pass-input');
            const input = passInput ? passInput.value : '';
            if (!input) return;

            // 入力内容は認証結果が確定するまで保持する。
            // 成功時は各成功処理内で消去し、失敗時はポップアップ確認後に消去する。
            try {
                if (!hasPrimaryAuth()) {
                    config.authPasswordHash = await hashAuthSecret(input);
                    await saveConfig();
                    await unlockInternalDataKeyWithPrimaryPassword(input);
                    passInput.value = '';
                    hidePasscodeKeyboard();
                    // ロック画面はデータ読み込みと初回描画が完了するまで表示したままにする。
                    if (startupUnlockResolver) { const resolve = startupUnlockResolver; startupUnlockResolver = null; resolve(); await startupDataReadyPromise; }
                    // 初回設定時も通常ログインと同様に、日記・予定・メモの読み込みと初回描画が
                    // 完了するまで画面遷移を待つ。空の配列で画面が先に描画される競合を防ぐ。
                    // 初回のパスコード設定完了後は、サポートページを一度だけ表示する。
                    const showSupportOnFirstLogin = config.supportIntroShown !== true;
                    window.supportIntroFirstLoginActive = showSupportOnFirstLogin;
                    if (showSupportOnFirstLogin) {
                        config.supportIntroShown = true;
                        await saveConfig();
                    }
                    // ログインによる画面遷移では、未保存確認だけを抑止し、下書きは保持する。
                    // 遷移直前に既存の一時保存関数で同期保存し、遷移ラッパーへ理由を明示する。
                    if (typeof window.__dejichoPersistEditorDraft === 'function') {
                        window.__dejichoPersistEditorDraft();
                    }
                    window.__dejichoLoginTransition = true;
                    bypassUnsavedEditorGuard = true;
                    switchTab(showSupportOnFirstLogin ? 'about' : 'home');
                    window.scrollTo(0, 0);
                    return;
                }

                if (await verifyAuthSecret(input, config.authPasswordHash)) {
                    if (isLegacyAuthHash(config.authPasswordHash)) {
                        config.authPasswordHash = await hashAuthSecret(input);
                        await saveConfig();
                    }
                    await unlockInternalDataKeyWithPrimaryPassword(input);
                    if (passInput) passInput.value = '';
                    hidePasscodeKeyboard();
                    // ロック画面はデータ読み込みと初回描画が完了するまで表示したままにする。
                    if (startupUnlockResolver) { const resolve = startupUnlockResolver; startupUnlockResolver = null; resolve(); await startupDataReadyPromise; }
                    // サポート説明は、初回の認証成功時に限って表示する。
                    const showSupportOnFirstLogin = config.supportIntroShown !== true;
                    window.supportIntroFirstLoginActive = showSupportOnFirstLogin;
                    if (showSupportOnFirstLogin) {
                        config.supportIntroShown = true;
                        await saveConfig();
                    }
                    // ログインによる画面遷移では、未保存確認だけを抑止し、下書きは保持する。
                    // 遷移直前に既存の一時保存関数で同期保存し、遷移ラッパーへ理由を明示する。
                    if (typeof window.__dejichoPersistEditorDraft === 'function') {
                        window.__dejichoPersistEditorDraft();
                    }
                    window.__dejichoLoginTransition = true;
                    bypassUnsavedEditorGuard = true;
                    switchTab(showSupportOnFirstLogin ? 'about' : 'home');
                    window.scrollTo(0, 0);
                } else {
                    alert('パスコードが一致しません。');
                    if (passInput) passInput.value = '';
                }
            } catch (error) {
                console.error(error);
                
                if (passInput) passInput.value = '';
                hidePasscodeKeyboard();
                alert(error.message || '認証処理に失敗しました。');
            }
        }

        document.getElementById('pass-input')?.addEventListener('keydown', function (e) {
            if (e.key === 'Enter' || e.keyCode === 13) {
                e.preventDefault();
                unlockApp();
            }
        });

        function showRecovery() {
            document.getElementById('lock-standard').classList.add('hidden');
            document.getElementById('lock-recovery').classList.remove('hidden');
            let hintEl = document.getElementById('recovery-hint-display');

            if (!hintEl) {
                hintEl = document.createElement('p');
                hintEl.id = 'recovery-hint-display';
                hintEl.style.color = '#888';
                hintEl.style.fontSize = '0.75rem';
                hintEl.style.marginTop = '10px';
                hintEl.style.marginBottom = '2px';
                hintEl.style.fontStyle = 'italic';
                const keywordInput = document.getElementById('recovery-keyword');
                keywordInput.parentNode.insertBefore(hintEl, keywordInput);
            }

            hintEl.textContent = config.customRecoveryHint ? `ヒント: ${config.customRecoveryHint}` : 'ヒントは設定されていません。';
        }

        function hideRecovery() {
            document.getElementById('lock-standard').classList.remove('hidden');
            document.getElementById('lock-recovery').classList.add('hidden');
        }

        async function verifyRecovery() {
            const passEl = document.getElementById('recovery-fix-pass');
            const wordEl = document.getElementById('recovery-keyword');
            const inputPass = passEl ? passEl.value : '';
            const inputWord = wordEl ? wordEl.value : '';

            
            if (passEl) passEl.value = '';
            if (wordEl) wordEl.value = '';

            if (!config.recoverySet || !hasRecoveryAuth()) {
                alert('本人確認設定が完了していません。');
                return;
            }

            const passOK = await verifyAuthSecret(inputPass, config.authRecoveryPassHash);
            const wordOK = await verifyAuthSecret(inputWord, config.authRecoveryWordHash);

            if (passOK && wordOK) {
                const newPass = prompt('本人確認が完了しました。新しいパスコードを入力してください。');
                if (!newPass) return;
                try {
                    if (isLegacyAuthHash(config.authRecoveryPassHash)) {
                        config.authRecoveryPassHash = await hashAuthSecret(inputPass);
                    }
                    if (isLegacyAuthHash(config.authRecoveryWordHash)) {
                        config.authRecoveryWordHash = await hashAuthSecret(inputWord);
                    }
                    await unlockInternalDataKeyWithRecoveryPassword(inputPass);
                    await rewrapInternalDataKeyWithPrimaryPassword(newPass, inputPass);
                    config.authPasswordHash = await hashAuthSecret(newPass);
                    await saveConfig();
                    alert('パスコードを更新しました。');
                    hideRecovery();
                    document.getElementById('pass-input').value = '';
                    checkSecurity();
                } catch (error) {
                    console.error(error);
                    alert(error.message || 'パスコードの更新に失敗しました。');
                }
            } else {
                alert('入力内容が登録されている情報と一致しません。');
            }
        }

        // 画面内だけで使う一時状態。sessionStorageへ書き込まず、閲覧・画面移動で容量を増やさない。
        const transientViewState = new Map();
        function viewStateSet(key, value) { transientViewState.set(String(key), String(value)); }
        function viewStateGet(key) { return transientViewState.has(String(key)) ? transientViewState.get(String(key)) : null; }
        function viewStateRemove(key) { transientViewState.delete(String(key)); }

        function saveDiaryListScroll() {
    viewStateSet('savedDiaryScroll', window.scrollY);
    viewStateSet('returningFromViewer', '1');
}

// 編集中の未保存変更を検知する（日記・予定・メモ）。
let pendingEditorSnapshot = null;
let bypassUnsavedEditorGuard = false;
let editorNavigationPromptOpen = false;
let editorSaveInProgress = false;
// 編集画面では、明示的に「保存」を押した処理だけが日記・予定・メモを書き込める。
let explicitEditorCommitInProgress = false;
function normalizeEditorHtml(value) {
    // contenteditable はフォーカス・ブラウザー差によって末尾の <br> や
    // 空のブロックを自動挿入することがある。これらは入力変更として扱わない。
    const template = document.createElement('template');
    template.innerHTML = String(value ?? '');

    const root = template.content;

    // URL・#キーワードの自動リンクは、表示上の文字が同じでも
    // 貼り付け元やブラウザーによって <a> の有無・属性が変わる。
    // 未編集判定ではリンク装飾を除き、文字列そのものを比較する。
    root.querySelectorAll('a.auto-link, a.hashtag-link').forEach(link => {
        link.replaceWith(document.createTextNode(link.textContent || ''));
    });
    root.querySelectorAll('a').forEach(link => {
        const text = (link.textContent || '').trim();
        const href = (link.getAttribute('href') || '').trim();
        const isUrlText = /^(?:(?:https?:)?\/\/|www\.)\S+$/i.test(text) ||
            /^(?:[\p{L}\p{N}-]+\.)+[\p{L}]{2,}(?:\/\S*)?$/iu.test(text);
        const isHashtagText = /^#[^\s]+$/u.test(text);
        const isGeneratedHashtag = isHashtagText &&
            /^https?:\/\/(?:www\.)?google\.com\/search\?/i.test(href);
        if (isUrlText || isGeneratedHashtag) {
            link.replaceWith(document.createTextNode(link.textContent || ''));
        }
    });

    // 空白だけのテキストノードはHTMLの整形差として除外する。
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const whitespaceNodes = [];
    while (walker.nextNode()) {
        if (!walker.currentNode.nodeValue.trim()) whitespaceNodes.push(walker.currentNode);
    }
    whitespaceNodes.forEach(node => node.remove());

    // contenteditable が末尾に付加する空行・終端 <br> を除外する。
    const isEmptyFiller = node => {
        if (!node || node.nodeType !== Node.ELEMENT_NODE) return false;
        if (node.tagName === 'BR') return true;
        return ['DIV', 'P'].includes(node.tagName) &&
            !node.textContent.trim() &&
            !node.querySelector('img, video, audio, table, hr') &&
            [...node.childNodes].every(child =>
                child.nodeType === Node.TEXT_NODE ? !child.nodeValue.trim() :
                child.nodeType === Node.ELEMENT_NODE && child.tagName === 'BR'
            );
    };
    while (root.lastChild && isEmptyFiller(root.lastChild)) root.lastChild.remove();

    // ブラウザーが単一の文章を自動的に <div> で包んだだけの場合は、
    // 包装の有無を差分として扱わない（内部の装飾タグは維持する）。
    if (root.childNodes.length === 1 && root.firstChild.nodeType === Node.ELEMENT_NODE &&
        root.firstChild.tagName === 'DIV' && root.firstChild.attributes.length === 0 &&
        !root.firstChild.querySelector('div, p, ul, ol, blockquote, table')) {
        const wrapper = root.firstChild;
        while (wrapper.firstChild) root.insertBefore(wrapper.firstChild, wrapper);
        wrapper.remove();
    }

    return template.innerHTML
        .replace(/\u00a0/g, ' ')
        .replace(/>\s+</g, '><')
        .trim();
}
function normalizeScheduleContent(element) {
    // 予定欄はHTMLタグや装飾の差ではなく、入力された文字内容で比較する。
    // contenteditable がHTML構造だけを書き換えても未編集と判定する。
    return String(element?.textContent ?? '')
        .replace(/\u00a0/g, ' ')
        .replace(/[\r\n\t ]+/g, ' ')
        .trim();
}
function captureEditorSnapshot(kind) {
    const read = id => document.getElementById(id)?.value ?? '';
    if (kind === 'memo') {
        pendingEditorSnapshot = {
            kind,
            title: read('memo-title-input'),
            content: normalizeEditorHtml(document.getElementById('memo-content')?.innerHTML ?? ''),
            checklistEnabled: !!memoChecklistEnabled,
            checklist: JSON.stringify((memoChecklistDraft || []).map(i => ({text:String(i.text||''),done:!!i.done})))
        };
    } else if (kind === 'schedule') {
        // 予定では日記専用のタグ・気分・画像欄を変更判定に含めない。
        pendingEditorSnapshot = {
            kind,
            title: read('diary-title'),
            date: read('diary-date-input'),
            content: normalizeScheduleContent(document.getElementById('diary-content'))
        };
    } else {
        pendingEditorSnapshot = {
            kind,
            title: read('diary-title'),
            date: read('diary-date-input'),
            content: normalizeEditorHtml(document.getElementById('diary-content')?.innerHTML ?? ''),
            tags: read('diary-tags'),
            mood: String(selectedMood),
            images: JSON.stringify(tempImages || [])
        };
    }
}
function hasUnsavedEditorChanges() {
    if (!pendingEditorSnapshot) return false;
    const s = pendingEditorSnapshot;
    const read = id => document.getElementById(id)?.value ?? '';

    // 編集後の内容が完全に空なら、空の下書きを離れる警告は出さない。
    // contenteditable の <br> や空の div は文字として扱わない。
    const editorContent = document.getElementById(s.kind === 'memo' ? 'memo-content' : 'diary-content');
    const plainContent = String(editorContent?.textContent ?? '')
        .replace(/\u00a0/g, ' ')
        .replace(/[\s\u200b\u200c\u200d\ufeff]+/g, '');
    const hasImages = s.kind === 'memo'
        ? false
        : (Array.isArray(tempImages) && tempImages.length > 0);
    const hasChecklistText = s.kind === 'memo' && memoChecklistEnabled
        && (memoChecklistDraft || []).some(item => String(item.text || '').trim() !== '');
    const hasAnyUserContent = s.kind === 'memo'
        ? (String(read('memo-title-input')).trim() !== '' || plainContent !== '' || hasChecklistText)
        : (String(read('diary-title')).trim() !== '' || plainContent !== '' || String(read('diary-tags')).trim() !== '' || hasImages);
    if (!hasAnyUserContent && s.kind !== 'schedule') return false;
    if (s.kind === 'memo' && !document.getElementById('view-memo-editor')?.classList.contains('active')) return false;
    if (s.kind !== 'memo' && !document.getElementById('view-editor')?.classList.contains('active')) return false;

    let now;
    if (s.kind === 'memo') {
        now = {
            title: read('memo-title-input'),
            content: normalizeEditorHtml(document.getElementById('memo-content')?.innerHTML ?? ''),
            checklistEnabled: !!memoChecklistEnabled,
            checklist: JSON.stringify((memoChecklistDraft || []).map(i => ({text:String(i.text||''),done:!!i.done})))
        };
    } else if (s.kind === 'schedule') {
        // 予定の判定対象は、予定で実際に編集するタイトル・日付・内容だけ。
        now = {
            title: read('diary-title'),
            date: read('diary-date-input'),
            content: normalizeScheduleContent(document.getElementById('diary-content'))
        };
    } else {
        now = {
            title: read('diary-title'),
            date: read('diary-date-input'),
            content: normalizeEditorHtml(document.getElementById('diary-content')?.innerHTML ?? ''),
            tags: read('diary-tags'),
            mood: String(selectedMood),
            images: JSON.stringify(tempImages || [])
        };
    }
    return Object.keys(now).some(k => now[k] !== s[k]);
}
function confirmEditorLeave(destination = 'page') {
    // 認証直後の復元処理中は、復元先を開くための内部遷移を確認対象にしない。
    // このフラグはログイン遷移ラッパーが復元処理の完了後に解除する。
    if (window.__dejichoLoginTransition === true) return true;
    if (!hasUnsavedEditorChanges()) return true;
    if (editorNavigationPromptOpen) return false;
    editorNavigationPromptOpen = true;
    const s = pendingEditorSnapshot;
    const isNew = s && (s.kind === 'memo' ? currentEditingMemoId == null : currentEditingId == null);
    let message;
    if (destination === 'cancel') {
        message = isNew
          ? '作成中の内容は保存されていません。作成を取り消して内容を破棄しますか？'
          : '編集内容が保存されていません。変更を破棄して編集を終了しますか？';
    } else {
        message = isNew
          ? '作成中の内容が保存されていません。この画面を離れると作成中の内容は失われます。移動しますか？'
          : '編集内容が保存されていません。この画面を離れると変更内容は失われます。移動しますか？';
    }
    const answer = confirm(message);
    editorNavigationPromptOpen = false;
    return answer;
}
window.addEventListener('beforeunload', () => {
    // 終了・再読み込みの直前にも下書きを同期保存する。
    // 下書き復元を行うため、未保存警告でアプリの終了を妨げない。
    if (!editorSaveInProgress && typeof window.__dejichoPersistEditorDraft === 'function') {
        try { window.__dejichoPersistEditorDraft(); } catch (error) {}
    }
});

// 背景テーマの解放通知は、保存処理中に即時表示せず、画面遷移が完了してから表示する。
const pendingThemeUnlockNotices = [];
let themeUnlockNoticeTimer = null;
function queueThemeUnlockNotice(message) {
    pendingThemeUnlockNotices.push(message);
}
function flushThemeUnlockNotices() {
    if (!pendingThemeUnlockNotices.length || themeUnlockNoticeTimer !== null) return;
    themeUnlockNoticeTimer = setTimeout(() => {
        themeUnlockNoticeTimer = null;
        const message = pendingThemeUnlockNotices.shift();
        if (message) alert(message);
        if (pendingThemeUnlockNotices.length) flushThemeUnlockNotices();
    }, 180);
}

function handleSupportBack() {
    if (window.supportIntroFirstLoginActive) {
        window.supportIntroFirstLoginActive = false;
        switchTab('home');
    } else {
        switchTab('settings');
    }
}

function switchTab(tabId) {
    const targetId = (tabId === 'lastTabId') ? lastTabId : tabId;
    const current = document.querySelector('.view.active');
    const target = document.getElementById(`view-${targetId}`);

    // 表示中の画面が再指定された場合は、確認・再描画・アニメーションを行わない。
    if (current && target && current === target) return;
    const leavingEditor = current && target && current !== target &&
        (current.id === 'view-editor' || current.id === 'view-memo-editor');
    if (!bypassUnsavedEditorGuard && leavingEditor && !confirmEditorLeave('page')) return;
    // 編集画面から別ページへ移動するときは、オリジナルテンプレート欄を閉じる。
    // 移動先が編集画面以外の場合に限り、表示状態を持ち越さない。
    if (current && current.id === 'view-editor' && targetId !== 'editor') {
        closeCustomTemplateManager();
    }
    bypassUnsavedEditorGuard = false;

    const mainTabs = ['home', 'diaries', 'calendar', 'gallery', 'tags', 'settings'];
    const currentActiveView = document.querySelector('.view.active');
    
    if (currentActiveView) {
        const currentId = currentActiveView.id.replace('view-', '');
        if (mainTabs.includes(currentId)) {
            lastTabId = currentId;
        }
    }

    if (targetId !== 'editor' && targetId !== 'memo-editor') pendingEditorSnapshot = null;
    // 画面遷移時は、表示状態が残った別ビューも含めてすべて非表示にする。
    // 元の動作を維持し、常に表示中のビューを1つだけにする。
    document.querySelectorAll('.view.active').forEach(view => view.classList.remove('active'));
    
    if (targetId !== 'calendar') {
        const entriesContainer = document.getElementById('selected-day-entries');
        if (entriesContainer) {
            entriesContainer.innerHTML = '';
        }
    }

    const targetView = document.getElementById(`view-${targetId}`);
    if (targetView) {
        // サポートページは、非表示状態で付与済みのCSSアニメーションに依存せず、
        // active化と同時に専用クラスを付けて遷移アニメーションを確実に開始する。
        if (targetId === 'about') {
            targetView.classList.remove('support-page-enter');
            targetView.classList.add('support-page-enter');
        }
        targetView.classList.add('active');
        if (targetId === 'about') {
            targetView.addEventListener('animationend', function onSupportPageAnimationEnd(event) {
                if (event.target !== targetView) return;
                targetView.classList.remove('support-page-enter');
                targetView.removeEventListener('animationend', onSupportPageAnimationEnd);
            });
        }

        // 画面遷移アニメーションはCSS側に一本化する。
        // Web Animations APIとの二重実行を避け、ページ表示時の負荷を抑える。
    } else {
        const homeView = document.getElementById('view-home');
        homeView.classList.add('active');
    }

    if (
        currentTag &&
        targetId !== 'tags' &&
        targetId !== 'viewer'
    ) {
        currentTag = null;

        viewStateRemove('savedTag');
        viewStateRemove('savedTagPage');
        viewStateRemove('savedTagSort');
        viewStateRemove('savedTagScroll');

        document.getElementById('tag-filter-area').classList.add('hidden');
        document.getElementById('tag-filtered-results').innerHTML = '';
        document.getElementById('tag-pagination-area').classList.add('hidden');
    }

    if (
        targetId !== 'diaries' &&
        targetId !== 'tags' &&
        targetId !== 'memos'
    ) {
        window.scrollTo(0, 0);
    }

    const activeTabItem = document.querySelector('.tab-item.active');
    if (activeTabItem) activeTabItem.classList.remove('active');
    const targetIndex = mainTabs.indexOf(targetId);
    if (targetIndex !== -1) {
        const tabItems = document.querySelectorAll('.tab-item');
        if (tabItems[targetIndex]) tabItems[targetIndex].classList.add('active');
    }

    const titles = { 
        home: 'ホーム', diaries: '日記一覧', calendar: 'カレンダー', 
        gallery: 'ギャラリー', tags: 'タグ一覧', settings: '設定', bookmarks: 'ブックマーク', 
        memos: 'メモ', 'memo-editor': 'メモを編集', 'memo-viewer': '記録を見る', editor: '編集する', viewer: '記録を見る',
        about: 'サポート' 
    };
    const appHeaderTitle = document.getElementById('app-header-title');
    if (appHeaderTitle) appHeaderTitle.innerText = titles[targetId] || '記録を見る';
    const homeQuickActions = document.querySelector('.home-quick-actions');
    if (homeQuickActions) homeQuickActions.style.display = (targetId === 'home') ? 'flex' : 'none';

    
    const viewingDiaryForHeader = targetId === 'viewer'
        && window.currentViewerDiaryId != null
        && diaryMap.has(window.currentViewerDiaryId);
    const viewerExportBtn = document.getElementById('viewer-export-btn');
    if (viewerExportBtn) {
        viewerExportBtn.style.setProperty('display', viewingDiaryForHeader ? 'inline-flex' : 'none', 'important');
        const exportedDiaryIds = Array.isArray(config.viewerHtmlExportedDiaryIds) ? config.viewerHtmlExportedDiaryIds.map(String) : [];
        const thisDiaryExported = window.currentViewerDiaryId != null && exportedDiaryIds.includes(String(window.currentViewerDiaryId));
        viewerExportBtn.classList.toggle('is-exported', thisDiaryExported);
        viewerExportBtn.setAttribute('aria-pressed', thisDiaryExported ? 'true' : 'false');
    }
    const viewerBookmarkBtn = document.getElementById('viewer-bookmark-btn');
    if (viewerBookmarkBtn) {
        viewerBookmarkBtn.style.setProperty('display', viewingDiaryForHeader ? 'inline-flex' : 'none', 'important');
    }
    if (targetId === 'bookmarks') {
        renderBookmarkList();
    }

    if (targetId === 'memos') {
        renderMemoPage();
    }

    if (targetId === 'settings') {
        updateManualBackupUI();
        const themeSelect = document.getElementById('theme-select');
        if (themeSelect) themeSelect.value = config.theme || 'default';

        const startupPasswordSelect = document.getElementById('startup-password-select');
        if (startupPasswordSelect) {
            startupPasswordSelect.value = hasPrimaryAuth() && config.startupPasswordRequired === false
                ? 'skip'
                : 'required';
        }
    refreshStorageProtectionOnSettingsOpen();
    }

    if (targetId === 'home') {
        renderDashboard();  
    }
    if (targetId === 'diaries') {
        const savedPage = parseInt(viewStateGet('savedDiaryPage') || '1');
        diaryPage = savedPage;
        renderDiaryList();

        if (viewStateGet('returningFromViewer') === '1') {
            const savedScroll = parseInt(viewStateGet('savedDiaryScroll') || '0');
            setTimeout(() => {
                const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
                window.scrollTo(0, Math.min(savedScroll, maxScroll));
                if (maxScroll - savedScroll < 120) {
                    window.scrollTo(0, maxScroll);
                }
            }, 50);
            viewStateRemove('returningFromViewer');
        }
    }
    if (targetId === 'calendar') renderCalendar();
    if (targetId === 'gallery') renderGallery();
    if (targetId === 'tags') {
        const savedTag = viewStateGet('savedTag');
        if (savedTag) {
            currentTag = savedTag;
            tagPage = parseInt(viewStateGet('savedTagPage') || '1');
            tagSortOrder = viewStateGet('savedTagSort') || 'new';
        } else {
            currentTag = null;   
        }
        renderTags(); 
    }
    
    document.getElementById('fab-menu').classList.remove('active');
    createIcons(targetView || document.getElementById('view-home'));

    // 目的の画面が切り替わった後に、保留中のテーマ解放通知を表示する。
    flushThemeUnlockNotices();
}
function updateDiaryPlaceholderState(content = document.getElementById('diary-content')) {
    if (!content) return;
    // Enterで作った意図的な空行は、疑似プレースホルダーを隠したままにする。
    const intentionalBlankLine = content.classList.contains('editor-empty-line');
    const hasVisibleContent = intentionalBlankLine || (content.textContent || '').trim().length > 0 ||
        !!content.querySelector('img, video, audio, iframe, table, input');
    content.classList.toggle('diary-content-empty', !hasVisibleContent);
}

function updateCharCount() {
    const content = document.getElementById('diary-content');
    const countEl = document.getElementById('char-count');
    if (!content || !countEl) return;
    updateDiaryPlaceholderState(content);

    
    if (currentEditingType === 'schedule') {
        // 予定ページはメモと同じ方式で、本文のテキスト文字数を表示する。
        countEl.classList.add('schedule-char-count');
        countEl.style.display = 'block';
        countEl.textContent = `${countMemoText(content.innerHTML)}文字`;
        return;
    }
    countEl.classList.remove('schedule-char-count');
    countEl.style.display = 'block';

    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = content.innerHTML;
    const plainText = tempDiv.textContent || tempDiv.innerText || '';
    
    const count = plainText.length;
    countEl.textContent = `${count} 文字`;
    
    if (count >= 1200) {
        countEl.style.color = '#e94560';
    } else if (count >= 800) {
        countEl.style.color = '#ffb300';
    } else {
        countEl.style.color = '#22C55E';
    }
}

function openEditor(type = 'diary', id = null) {
    // 日記・予定の編集ボタンから別の記録へ移る場合も、現在の編集内容を先に確認する。
    // この判定は currentEditingId / currentEditingType を変更する前に行う。
    const activeView = document.querySelector('.view.active');
    if (activeView && (activeView.id === 'view-editor' || activeView.id === 'view-memo-editor')) {
        if (!confirmEditorLeave('page')) return false;
    }

    // 日記編集と予定編集を切り替える場合も、万年筆メニューを必ず閉じる。
    // 未保存確認でキャンセルされた場合は、メニューの状態を変更しない。
    const fabMenu = document.getElementById('fab-menu');
    if (fabMenu) fabMenu.classList.remove('active');

    const activeViewId = activeView ? activeView.id.replace('view-', '') : '';
    editorReturnViewId = (activeViewId && activeViewId !== 'editor') ? activeViewId : (lastTabId || 'home');

    currentEditingId = id; 
    currentEditingType = type;
    
    const titleInput = document.getElementById('diary-title');
    const dateInput = document.getElementById('diary-date-input');
    const contentDiv = document.getElementById('diary-content');
    contentDiv.setAttribute('data-placeholder', type === 'schedule' ? 'ここに予定を入力しましょう...' : 'ここに日記を入力しましょう...');
    const tagsInput = document.getElementById('diary-tags');
    const diaryFields = document.getElementById('diary-only-fields');
    const diaryFooter = document.getElementById('diary-only-footer');
    const scheduleFormatToolbar = document.getElementById('schedule-format-toolbar');
    const charCountEl = document.getElementById('char-count');
    if (charCountEl) charCountEl.classList.toggle('schedule-char-count', type === 'schedule');

    if (type === 'diary') { 
        renderCustomDiaryTemplates();
        dateInput.removeAttribute('min');
        diaryFields.classList.remove('hidden'); 
        diaryFooter.classList.remove('hidden'); 
        if (scheduleFormatToolbar) scheduleFormatToolbar.style.display = 'none';
        if (charCountEl) charCountEl.style.display = 'block';
        titleInput.placeholder = "タイトル"; 
    } else { 
        // 予定は今日より前の日を選択できないようにする。
        dateInput.min = getLocalDateString(new Date());
        diaryFields.classList.add('hidden'); 
        diaryFooter.classList.add('hidden'); 
        if (scheduleFormatToolbar) scheduleFormatToolbar.style.display = 'flex';
        if (charCountEl) charCountEl.style.display = 'none';
        titleInput.placeholder = "タイトル"; 
    }

    const editorDeleteArea = document.getElementById('editor-delete-area');
    const editorDeleteBtn = document.getElementById('editor-delete-btn');
    if (editorDeleteArea && editorDeleteBtn) {
        if (id) {
            editorDeleteArea.style.display = 'block';
            editorDeleteBtn.onclick = () => deleteEntry(type, id);
        } else {
            editorDeleteArea.style.display = 'none';
            editorDeleteBtn.onclick = null;
        }
    }

    if (id) {
        const item = type === 'diary' ? diaryMap.get(id) : scheduleMap.get(id);
        titleInput.value = item.title; 
        dateInput.value = item.date; 
        contentDiv.innerHTML = removeGeneratedLinksForEditing(item.content || '');
        
        if (type === 'diary') { 
            tagsInput.value = item.tags ? item.tags.join(', ') : ''; 
            setMood(item.mood || 4); 
            tempImages = item.images ? [...item.images] : []; 
        }
    } else {
        titleInput.value = ''; 
        dateInput.value = getLocalDateString(new Date());
        
        if (type === 'diary') { 
            contentDiv.innerHTML = ''; 
            tagsInput.value = ''; 
            setMood(4); 
            tempImages = []; 
        } else { 
            contentDiv.innerHTML = `<div>場所：</div><div>時間：</div><div>計画：</div><div>持ち物：</div><div>備考：</div>`; 
        }
    }

    updateDiaryPlaceholderState(contentDiv);
    updateImagePreviews(); 

    // 編集画面を切り替える前に文字数カウントを確定し、表示後に要素が追加されて
    // 削除ボタンが押し下げられるレイアウトの跳ねを防ぐ。
    const contentArea = document.getElementById('diary-content');
    if (contentArea) {
        updateCharCount();

        contentArea.removeEventListener('input', updateCharCount);
        contentArea.addEventListener('input', updateCharCount);

        contentArea.removeEventListener('keyup', updateCharCount);
        contentArea.addEventListener('keyup', updateCharCount);

        // paste用リスナーを使い回し、編集画面を開くたびに増殖しないようにする。
        if (!contentArea._charCountPasteHandler) {
            contentArea._charCountPasteHandler = () => setTimeout(updateCharCount, 10);
        }
        contentArea.removeEventListener('paste', contentArea._charCountPasteHandler);
        contentArea.addEventListener('paste', contentArea._charCountPasteHandler);
    }

    captureEditorSnapshot(type === 'memo' ? 'memo' : type);
    switchTab('editor');
}

function cancelEditor() {
    if (!confirmEditorLeave('cancel')) return;
    bypassUnsavedEditorGuard = true;
    const returnView = editorReturnViewId || lastTabId || 'home';
    switchTab(returnView);
}
        
        
        function getStableNotificationMessage(messages, scheduleId, dateObj) {
            const dateStr = getLocalDateString(dateObj);
            const parts = dateStr.split('-').map(Number);
            const utcDay = Math.floor(Date.UTC(parts[0], parts[1] - 1, parts[2]) / 86400000);
            const dayBucket = Math.floor(utcDay / 2);
            const key = `${dayBucket}:${scheduleId ?? ''}`;

            let hash = 2166136261;
            for (let i = 0; i < key.length; i++) {
                hash ^= key.charCodeAt(i);
                hash = Math.imul(hash, 16777619);
            }
            hash >>>= 0;
            return messages[hash % messages.length];
        }

        // 起動時のセキュリティ設定リマインダー専用の同期描画。
        // loadData() や renderDashboard() の完了を待たずに表示する。
        function renderSecurityReminderImmediately() {
            const area = document.getElementById('notification-area');
            if (!area || !hasPrimaryAuth() || config.recoverySet || config.recoveryReminderDismissed) return;

            area.classList.remove('notification-special-fade-out');
            area.innerHTML = `<strong>⚠️ セキュリティ設定のお願い</strong><br>パスコードを忘れた時のための「本人確認パスコード」が未設定です。ここをタップして設定してください。`;
            area.style.display = 'block';
            area.style.background = '#ff8a80';
            area.onclick = () => showRecoverySetup();
        }

        // 通知の再描画が短時間に複数回呼ばれた場合、最後の描画だけを反映するための世代番号。
        // renderDashboard() などから並行して呼ばれても、古い非同期処理が通知カードを追加しないようにする。
        let notificationRenderVersion = 0;

        async function renderNotifications() {
    const area = document.getElementById('notification-area');
    if (!area) return;

    const renderVersion = ++notificationRenderVersion;
    area.classList.remove('notification-special-fade-out');
    area.innerHTML = "";
    area.onclick = null;

    const today = new Date();
    today.setHours(0,0,0,0);
            const isFirstSetup = !hasPrimaryAuth();
    
    if (hasPrimaryAuth() && !config.recoverySet && !config.recoveryReminderDismissed) {
        area.innerHTML = `<strong>⚠️ セキュリティ設定のお願い</strong><br>パスコードを忘れた時のための「本人確認パスコード」が未設定です。ここをタップして設定してください。`;
        area.style.display = 'block';
        area.style.background = '#ff8a80'; 
        area.onclick = () => showRecoverySetup();
        return;
    }

    // 通知の表示判定に保存先の権限確認は不要。
    // 権限確認の応答待ちで予定通知まで遅れないよう、表示と状態確認を分離する。
    updateManualBackupUI();

    area.style.background = 'var(--accent-color)';

    // 保存先が指定され、実際の同期失敗またはアクセス権喪失を最初に検知した時刻から14日を数える。
    // queryPermission()だけでは書き込み成功を保証できないため、同期処理そのものの失敗記録を使う。
    const FOURTEEN_DAYS = 14 * 24 * 60 * 60 * 1000;
    const hasConfiguredAutoSync = !!config.backupFileHandle && config.autoBackupEnabled !== false;
    const disconnectedSince = Number(config.backupDisconnectedSince) || 0;
    const autoSyncDisconnectedFor14Days = hasConfiguredAutoSync && disconnectedSince > 0 &&
        (Date.now() - disconnectedSince) >= FOURTEEN_DAYS &&
        config.backupSyncStatus !== 'ok';
    const autoSyncSkippedAt = config.autoSyncReminderSkippedAt ? Number(config.autoSyncReminderSkippedAt) : null;
    const autoSyncSkippedToday = autoSyncSkippedAt &&
        getLocalDateString(new Date(autoSyncSkippedAt)) === getLocalDateString(today);

    if (autoSyncDisconnectedFor14Days && !autoSyncSkippedToday) {
        area.innerHTML = `
            <div><strong>自動保存の再接続のお願い</strong><br>自動保存が2週間以上接続されていません。大切な思い出を守るためにここをタップして再接続してください。</div>
            <button type="button" class="backup-notification-skip-btn">あとで保存する</button>
        `;
        area.style.display = 'block';
        const skipButton = area.querySelector('.backup-notification-skip-btn');
        if (skipButton) skipButton.addEventListener('click', skipAutoSyncNotification);
        area.onclick = async (event) => {
            if (event.target.closest('.backup-notification-skip-btn')) return;
            // 再接続を試す間はいったん通知を閉じるが、失敗した場合は
            // エラーポップアップを閉じたあとに同じ通知を再表示する。
            dismissNotificationImmediately(area);
            const success = await retryAutoBackup();
            if (!success) {
                await renderNotifications();
            }
        };
        return;
    }

if (diaries.length === 0 && schedules.length === 0) {
    area.style.display = 'none';
    area.onclick = null;
    return;
}

    // 自動保存先が設定済みなら、接続切れ・アクセス権喪失中でも
    // 手動バックアップの通知は表示しない。再接続通知だけを優先する。
    // 手動バックアップの通知は、自動保存先が未設定の場合に限って表示する。
    if (!config.backupFileHandle) {
        const lastBackupDate = config.lastBackup ? new Date(config.lastBackup) : null;
        const FOURTEEN_DAYS = 14 * 24 * 60 * 60 * 1000;
        const skippedAt = config.backupReminderSkippedAt ? Number(config.backupReminderSkippedAt) : null;
        const hasBeenSkippedToday = skippedAt && getLocalDateString(new Date(skippedAt)) === getLocalDateString(today);
        const needsFollowupAfterSkip = skippedAt && !hasBeenSkippedToday && (!config.lastBackup || Number(config.lastBackup) <= skippedAt);
        const normalBackupReminderDue = !lastBackupDate || (today - lastBackupDate) >= FOURTEEN_DAYS;

        // 「2週間以上前の日記」が実際に存在するときだけ、2週間バックアップ通知を出す。
        // 直近14日以内にしか日記がない場合は、バックアップ通知を表示しない。
        const backupReminderCutoff = new Date(today);
        backupReminderCutoff.setTime(backupReminderCutoff.getTime() - FOURTEEN_DAYS);
        const hasDiaryOlderThanBackupRange = Array.isArray(diaries) && diaries.some(diary => {
            if (!diary || !diary.date) return false;
            const diaryDate = new Date(diary.date);
            if (Number.isNaN(diaryDate.getTime())) return false;
            diaryDate.setHours(0, 0, 0, 0);
            return diaryDate < backupReminderCutoff;
        });

        // スキップ後の再通知も、2週間より前の日記がある場合だけ許可する。
        const backupReminderEligible = hasDiaryOlderThanBackupRange;

        if (backupReminderEligible && !hasBeenSkippedToday && (needsFollowupAfterSkip || normalBackupReminderDue)) {
            area.innerHTML = `
                <div><strong>バックアップのお願い</strong><br>前回の保存から2週間以上経過しています。大切な思い出を守るためにここをタップして保存してください</div>
                <button type="button" class="backup-notification-skip-btn">あとで保存する</button>
            `;
            area.style.display = 'block';
            const skipButton = area.querySelector('.backup-notification-skip-btn');
            if (skipButton) skipButton.addEventListener('click', skipBackupNotification);
            area.onclick = (event) => {
                if (event.target.closest('.backup-notification-skip-btn')) return;
                dismissNotificationImmediately(area, () => exportData());
            };
            return;
        }
    }

    const monthLater = new Date(today);
    monthLater.setDate(today.getDate() + 183);

    const activeSchedules = schedules.filter(s => {
        const d = new Date(s.date);
        d.setHours(0,0,0,0);
        return d >= today && d <= monthLater;
    });

    const notificationTargets = [0, 1, 2, 7, 30, 92, 183];

    const targetSchedules = activeSchedules.filter(s => {
        const sDate = new Date(s.date);
        sDate.setHours(0,0,0,0);
        const diffDays = Math.round((sDate - today) / (1000 * 60 * 60 * 24));
        return notificationTargets.includes(diffDays);
    });

    if (targetSchedules.length === 0) {
        area.style.display = 'none';
        return;
    }


// 初期設定のフェードアウト処理などで通知エリアに opacity:0 が残っていても、
// 予定通知を表示するときは必ず可視状態へ戻す。透明でもクリックだけできる症状を防ぐ。
area.style.opacity = '1';
area.style.transform = 'translateY(0)';
area.style.transition = '';
area.style.display = 'block';

    // データに同一IDが重複していても、同じ予定の通知カードを一つだけ描画する。
    const uniqueTargetSchedules = Array.from(
        new Map(targetSchedules.map(schedule => [String(schedule.id), schedule])).values()
    );

    uniqueTargetSchedules.forEach(s => {
        const sDate = new Date(s.date);
        sDate.setHours(0,0,0,0);
        const diffDays = Math.round((sDate - today) / (1000 * 60 * 60 * 24));

let dayText = "";

if (diffDays === 0) dayText = "今日は";
else if (diffDays === 1) dayText = "明日は";
else if (diffDays === 2) dayText = "明後日は";
else if (diffDays === 7) dayText = "1週間後に";
else if (diffDays === 30) dayText = "1ヶ月後に";
else if (diffDays === 92) dayText = "3ヶ月後に";
else if (diffDays === 183) dayText = "6ヶ月後に";
        if (dayText !== "") {
            const messages = ["万全の準備を整えましょう！","もちろん準備万端だよね...？","最高の1日になりますように！","通知があってよかったね！","予定があるっていいね👍️","君の予定って面白いよね🤭","僕も参加したいな！🫣","ここをタップして予定を確認しよう！","カウントダウン刻む？","通知を送る仕事も疲れるのよ...🥱","🫥(一言メッセージサボり中...)","↑この予定って具体的に何をするの？👀","君、けっこうマメだねぇ🤔","いつだってゆるく生きていこう👊","でじ帖って使いやすい？🤨","いつもお疲れ様だよ🐣","1ヶ月連続で日記書いたらご褒美あるらしいよ...🤫","ヒートマップ全部埋めたらご褒美あるらしいよ...🤫","予定に「誕生日」を設定したら何かが起こるかもよ...🤫","👁️ 👁️(君の動向を把握中...)","ずっと君を監視しているよ🥺","いってらっしゃい！🫡","もしかして、忘れてた？😏","健闘を祈る！🫡","予定管理はバッチリだね！","僕も予定の通知を頑張るから、君も頑張って！😇","加油〜！🔥","君、また会ったね！😉","テーマデザインは12種類あるんだよ！","たまには長文日記も書いてみない？","テンプレは15種類あるんだよ！","本人確認パスコードって覚えてるよね？？","↑そんなに大事な予定なのかい？👀","でじ帖って神アプリだよね！","100日連続で日記書いたらご褒美あるらしいよ...","予定たくさん立てるとご褒美もらえるらしいよ...","今日も生存確認っと...。","はいはいおつかれ〜👋","すっぽかし注意！","通知してくれる僕に感謝してほしいね😕","うへへ、おつ〜🤗","おっ、この予定キマってるね😎","大丈夫だぁ、自信持っていけぇ🌝","✌切り替えピースでいこう✌","無理しすぎないでね🤒","へぇ、僕を置いていくんだ...。👀","実は、スマホよりパソコンの方が使いやすいの...🥺","なんだ、この予定は楽勝だね！😀","↑あ、なるほどね😅","相変わらず変な予定だねぇ😌","人生は急勾配のロングマラソンだよ🏃","一日一善を心がけてみよう！","北の舞妓さんの他のアプリ使ってみてね！","でじ帖は気に入っていただけましたか？","充実してるねぇ......","でじ帖は85万文字のコードで作られているんだ！🔥","コード1.5万行超のアツさを感じているかな？🔥","体調管理しっかりしてね〜🤧","でじ帖は僕以外に誰にも見られないんだよ！👀","いつもでじ帖をつかってくれてありがとう✨️","👁️👄👁️(..........................。)","スラマッ・プタン！この予定楽しそうだね！😀","🅿️てめぇ、ピざけんな！！！🍕","もちろん君はAndorid勢だよね？😳","💃🍮絶望プリンちゃんの舞🍮🕺","💃🍮羨望プリンちゃんの舞🍮🕺","💃🍮渇望プリンちゃんの舞🍮🕺","ブックマークで思い出を整理しよう！📖","あら、素敵✨️","んにゃっち！🐱","思い出を、記録から記憶へ。"];
            const randomMsg = getStableNotificationMessage(messages, s.id, today);
            
            const card = document.createElement('div');
            card.style.borderBottom = "1px solid rgba(255,255,255,0.3)";
            card.style.padding = "4px 0";
            card.style.lineHeight = "1.4";
            card.style.cursor = "pointer";
            card.innerHTML = `<strong>${escapeHTML(dayText)}「${escapeHTML(s.title)}」の予定があります。</strong><br>${escapeHTML(randomMsg)}`;　
            
            card.onclick = (e) => {
                e.stopPropagation();
                dismissNotificationImmediately(area, () => openViewer(s.id));
            };
            area.appendChild(card);
        }
    });
    if (area.lastElementChild) {
        area.lastElementChild.style.borderBottom = "none";
    }
}

        function toggleFabMenu() {
            const menu = document.getElementById('fab-menu');
            if (!menu) return;

            // メニュー開閉時のスクロール位置の変動を抑え、固定タスクバーの表示位置を維持する。
            const main = document.getElementById('app-main');
            const scrollElement = document.scrollingElement;
            const mainScrollTop = main ? main.scrollTop : null;
            const pageScrollTop = scrollElement ? scrollElement.scrollTop : null;
            const pageScrollLeft = scrollElement ? scrollElement.scrollLeft : null;

            menu.classList.toggle('active');

            // レイアウト反映後に、開閉前から変化した場合だけ元の位置へ戻す。
            requestAnimationFrame(() => {
                if (main && mainScrollTop !== null && main.scrollTop !== mainScrollTop) {
                    main.scrollTop = mainScrollTop;
                }
                if (scrollElement && pageScrollTop !== null &&
                    (scrollElement.scrollTop !== pageScrollTop || scrollElement.scrollLeft !== pageScrollLeft)) {
                    scrollElement.scrollTo(pageScrollLeft, pageScrollTop);
                }
            });
        }

        // 万年筆メニューは、メニュー／ボタン以外をクリック・タップしたら閉じる。
        // メニュー項目のクリックは既存の onclick に任せ、ここでは二重実行しない。
        if (!window.__fabOutsideDismissBound) {
            window.__fabOutsideDismissBound = true;
            document.addEventListener('click', function(event) {
                const container = document.querySelector('.fab-container');
                const menu = document.getElementById('fab-menu');
                if (!container || !menu || !menu.classList.contains('active')) return;
                if (!container.contains(event.target)) menu.classList.remove('active');
            });
        }
function saveCurrentListPageByDiary(id) {
    const diary = diaries.find(d => d.id == id);
    if (!diary) return;

if (document.getElementById('view-tags').classList.contains('active') && currentTag) {

    viewStateSet('savedTagScroll', window.scrollY);

    let filtered = diaries.filter(d => d.tags && d.tags.includes(currentTag));

    filtered.sort((a, b) =>
        tagSortOrder === 'new'
            ? b.date.localeCompare(a.date)
            : a.date.localeCompare(b.date)
    );
    viewStateSet('savedTagScroll', window.scrollY);
    const index = filtered.findIndex(d => d.id == id);
    if (index !== -1) {
        const page = Math.floor(index / TAG_PAGE_SIZE) + 1;
        tagPage = page;
        viewStateSet('savedTagPage', page);
    }
}
    if (document.getElementById('view-diaries').classList.contains('active')) {
        const search = normalizeSearchText(document.getElementById('search-input').value);
        const searchDate = document.getElementById('search-date-input').value;

        let filtered = diaries.filter(d => {
            if (searchDate && !String(d.date || '').startsWith(searchDate)) return false;
            if (activeMoodFilter !== null && d.mood !== activeMoodFilter) return false;

            if (search) {
                // 一覧と同じく、タイトル・タグ・本文を日記データから直接検索する。
                return getDiarySearchableText(d).includes(search);
            }
            return true;
        });

        if (diarySortOrder === 'latestViewed') {
            filtered.sort((a, b) => (b.lastViewed || 0) - (a.lastViewed || 0));
        } else if (diarySortOrder === 'new') {
            filtered.sort((a, b) => b.date.localeCompare(a.date));
        } else {
            filtered.sort((a, b) => a.date.localeCompare(b.date));
        }

        const index = filtered.findIndex(d => d.id == id);
        if (index !== -1) {
            const page = Math.floor(index / DIARY_PAGE_SIZE) + 1;
            diaryPage = page;
            viewStateSet('savedDiaryPage', page);
        }
    }

    if (document.getElementById('view-tags').classList.contains('active') && currentTag) {
        let filtered = diaries.filter(d => d.tags && d.tags.includes(currentTag));

        filtered.sort((a, b) =>
            tagSortOrder === 'new'
                ? b.date.localeCompare(a.date)
                : a.date.localeCompare(b.date)
        );

        const index = filtered.findIndex(d => d.id == id);
        if (index !== -1) {
            const page = Math.floor(index / TAG_PAGE_SIZE) + 1;
            tagPage = page;
            viewStateSet('savedTagPage', page);
        }
    }
}
       function linkifyViewerContent(html) {
    const wrapper = document.createElement('div');
    wrapper.innerHTML = sanitizeRichHtml(html || '');

    // 閲覧画面だけで URL と #キーワードをリンク化する。
    // 英数入力時にブラウザーが英字部分だけを span 等で囲んでも、
    // 同じ段落内の隣接テキストとしてまとめて判定する。
    const blockTags = new Set(['DIV','P','LI','BLOCKQUOTE','H1','H2','H3','H4','H5','H6','TD','TH']);
    const excludedTags = new Set(['A','SCRIPT','STYLE','CODE','PRE','TEXTAREA']);
    const runs = [];
    let currentRun = [];
    const flushRun = () => {
        if (currentRun.length) runs.push(currentRun);
        currentRun = [];
    };
    const collectRuns = node => {
        if (node.nodeType === Node.TEXT_NODE) {
            if (node.nodeValue) currentRun.push(node);
            return;
        }
        if (node.nodeType !== Node.ELEMENT_NODE && node !== wrapper) return;
        if (node !== wrapper && excludedTags.has(node.tagName)) return;
        if (node !== wrapper && (node.tagName === 'BR' || node.tagName === 'HR' || blockTags.has(node.tagName))) {
            flushRun();
            if (node.tagName !== 'BR' && node.tagName !== 'HR') {
                Array.from(node.childNodes).forEach(collectRuns);
            }
            flushRun();
            return;
        }
        Array.from(node.childNodes || []).forEach(collectRuns);
    };
    collectRuns(wrapper);
    flushRun();

    const tokenRegex = /(?:https?:\/\/|www\.)[^\s<>"'“”‘’]+|(?<![\p{L}\p{N}@_-])(?:[\p{L}\p{N}-]+\.)+[\p{L}]{2,}(?:\/[^\s<>"'“”‘’]*)?|(?<![\p{L}\p{N}_@])#[^\s]+/giu;

    runs.forEach(nodes => {
        const segments = [];
        let combined = '';
        nodes.forEach(node => {
            const value = node.nodeValue || '';
            if (!value) return;
            segments.push({ node, start: combined.length, end: combined.length + value.length });
            combined += value;
        });
        if (!combined) return;

        const matches = [];
        tokenRegex.lastIndex = 0;
        let match;
        while ((match = tokenRegex.exec(combined)) !== null) {
            let token = match[0];
            const isUrl = /^(?:https?:\/\/|www\.)/i.test(token) || /^(?:[\p{L}\p{N}-]+\.)+[\p{L}]{2,}(?:\/.*)?$/iu.test(token);
            let end = match.index + token.length;
            if (isUrl) {
                while (/[.,!?;:，．、。！？；：)\]}〉》」』】）］]$/.test(token)) {
                    token = token.slice(0, -1);
                    end--;
                }
            }
            if (token) matches.push({ token, start: match.index, end, isUrl });
            if (match[0].length === 0) tokenRegex.lastIndex++;
        }

        const locate = (offset, isEnd) => {
            for (let i = 0; i < segments.length; i++) {
                const segment = segments[i];
                if (isEnd) {
                    if (offset > segment.start && offset <= segment.end) {
                        return { node: segment.node, offset: offset - segment.start };
                    }
                } else if (offset >= segment.start && offset < segment.end) {
                    return { node: segment.node, offset: offset - segment.start };
                }
            }
            return null;
        };

        // 後ろから処理することで、先に挿入したリンクが前方の文字位置に影響しない。
        matches.reverse().forEach(item => {
            const startPoint = locate(item.start, false);
            const endPoint = locate(item.end, true);
            if (!startPoint || !endPoint) return;
            const range = document.createRange();
            range.setStart(startPoint.node, startPoint.offset);
            range.setEnd(endPoint.node, endPoint.offset);

            const link = document.createElement('a');
            if (item.isUrl) {
                try {
                    const parsed = new URL(/^https?:\/\//i.test(item.token) ? item.token : `https://${item.token}`);
                    if (!['http:', 'https:'].includes(parsed.protocol)) return;
                    link.href = parsed.href;
                } catch (_) { return; }
                link.className = 'auto-link';
                link.target = '_blank';
                link.rel = 'noopener noreferrer';
            } else {
                const keyword = item.token.slice(1);
                link.className = 'hashtag-link';
                link.href = `https://www.google.com/search?q=${encodeURIComponent(keyword)}`;
                link.target = '_blank';
                link.rel = 'noopener noreferrer';
                link.setAttribute('aria-label', `${keyword}をGoogleで検索`);
            }
            // Range.extractContents() は、英字部分が span 等で分割されていても
            // 文字装飾を保ったままリンク内へ移動できる。
            link.appendChild(range.extractContents());
            range.insertNode(link);
        });
    });

    // ブラウザーや貼り付け元が先に <a> を生成していた場合も、
    // 自動リンクとして扱い、テーマカラー用クラスと安全な属性を付与する。
    wrapper.querySelectorAll('a').forEach(link => {
        const rawHref = (link.getAttribute('href') || '').trim();
        const visibleText = (link.textContent || '').trim();
        const candidate = rawHref || visibleText;
        if (!candidate) return;
        // 既存の mailto・アプリ内リンク・アンカーリンクは変更しない。
        if (rawHref && !/^https?:\/\//i.test(rawHref)) return;
        if (!rawHref && !/^(?:https?:\/\/|www\.)|^(?:[\p{L}\p{N}-]+\.)+[\p{L}]{2,}/iu.test(visibleText)) return;
        try {
            const normalized = new URL(
                /^https?:\/\//i.test(candidate) ? candidate : `https://${candidate}`
            );
            if (!['http:', 'https:'].includes(normalized.protocol)) return;
            link.href = normalized.href;
            link.classList.add('auto-link');
            link.target = '_blank';
            link.rel = 'noopener noreferrer';
        } catch (_) {}
    });

    return wrapper.innerHTML;
}

async function openViewer(id, immediate = false, selectedImageIndex = null) {
    // 閲覧画面を開く直前の画面を記録する。
    // 特にブックマーク画面から開いた場合は、戻るボタンでブックマーク画面へ戻す。
    const activeView = document.querySelector('.view.active');
    if (activeView && activeView.id !== 'view-viewer') {
        const sourceViewId = activeView.id.replace(/^view-/, '');

        // 編集画面から保存した直後に閲覧画面を開く場合、
        // 「戻る」の戻り先を編集画面にしてしまわない。
        // 編集開始時に記録した、編集前の画面へ戻す。
        if (sourceViewId === 'editor') {
            const editorSourceViewId = editorReturnViewId || lastTabId || 'home';
            // 閲覧画面から日記を編集・保存した場合は、編集前に閲覧画面へ来た元の画面を維持する。
            // ここで 'viewer' を戻り先として上書きすると、戻るボタンが同じ閲覧画面に留まってしまう。
            if (editorSourceViewId !== 'viewer') {
                viewerReturnTabId = editorSourceViewId === 'editor'
                    ? (lastTabId || 'home')
                    : editorSourceViewId;
            }
        } else {
            viewerReturnTabId = sourceViewId || 'lastTabId';
        }
    }

    window.currentViewerDiaryId = id;
    saveCurrentListPageByDiary(id);
    let item = diaryMap.get(id)
        || diaries.find(d => String(d.id) === String(id));
    let isDiary = true;
    if (!item) { 
        item = scheduleMap.get(id); 
        isDiary = false; 
    }
    if (!item) {
        const viewerExportBtn = document.getElementById('viewer-export-btn');
        if (viewerExportBtn) viewerExportBtn.style.setProperty('display', 'none', 'important');
        const viewerBookmarkBtn = document.getElementById('viewer-bookmark-btn');
        if (viewerBookmarkBtn) viewerBookmarkBtn.style.setProperty('display', 'none', 'important');
        return;
    }

    const viewerExportBtn = document.getElementById('viewer-export-btn');
    if (viewerExportBtn) {
        viewerExportBtn.style.setProperty('display', isDiary ? 'inline-flex' : 'none', 'important');
        const exportedDiaryIds = Array.isArray(config.viewerHtmlExportedDiaryIds) ? config.viewerHtmlExportedDiaryIds.map(String) : [];
        const thisDiaryExported = window.currentViewerDiaryId != null && exportedDiaryIds.includes(String(window.currentViewerDiaryId));
        viewerExportBtn.classList.toggle('is-exported', thisDiaryExported);
        viewerExportBtn.setAttribute('aria-pressed', thisDiaryExported ? 'true' : 'false');
    }

    const viewerBookmarkBtn = document.getElementById('viewer-bookmark-btn');
    if (viewerBookmarkBtn) {
        viewerBookmarkBtn.style.setProperty('display', isDiary ? 'inline-flex' : 'none', 'important');
        const bookmarked = isDiary && !!item.bookmarked;
        viewerBookmarkBtn.classList.toggle('is-bookmarked', bookmarked);
        viewerBookmarkBtn.setAttribute('aria-pressed', bookmarked ? 'true' : 'false');
        viewerBookmarkBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1z"></path></svg>`;
        viewerBookmarkBtn.setAttribute('aria-label', bookmarked ? 'ブックマークを解除' : 'ブックマークに追加');
        viewerBookmarkBtn.setAttribute('title', bookmarked ? 'ブックマークを解除' : 'ブックマークに追加');
    }

    // 閲覧データをすべてDOMへ反映してから、画面を一度だけ切り替える。
    // immediate は既存呼び出しとの互換性のため引数として維持する。

    // 閲覧日時は記録しない。日記を開くだけでIndexedDBへ書き込まない。

    document.getElementById('viewer-title').innerText = item.title;
    document.getElementById('viewer-date').innerText = item.date;

    const charCountEl = document.getElementById('viewer-char-count');

    if (isDiary) {
        document.getElementById('viewer-mood').innerText = ['', '😭', '😡', '😐', '😊', '🤩'][item.mood] || '';
        
       const viewerImagesContainer = document.getElementById('viewer-images');
        viewerImagesContainer.replaceChildren();
        (Array.isArray(item.images) ? item.images : []).forEach((rawSrc, imageIndex) => {
            const src = getSafeImageSource(rawSrc);
            if (!src) return;
            const image = document.createElement('img');
            image.src = src;
            image.loading = 'lazy';
            image.referrerPolicy = 'no-referrer';
            image.className = 'viewer-img';
            image.dataset.imageIndex = String(imageIndex);
            image.addEventListener('click', () => zoomImage(src, Number(item.id), imageIndex));
            viewerImagesContainer.appendChild(image);
        });

        // ギャラリーから「この写真の日記に移動」で開いた場合は、
        // 選択していた写真が画面の中心付近に直接表示されるようにする。
        if (selectedImageIndex != null) {
            requestAnimationFrame(() => {
                const viewerImages = document.querySelectorAll('#viewer-images .viewer-img');
                const targetImage = document.querySelector(`#viewer-images .viewer-img[data-image-index="${Number(selectedImageIndex)}"]`);
                if (targetImage) {
                    targetImage.scrollIntoView({ behavior: 'auto', block: 'center' });
                }
            });
        }

        document.getElementById('viewer-content').innerHTML = linkifyViewerContent(item.content || '');
        document.getElementById('viewer-tags').innerHTML = (item.tags || [])
            .map(t => `<span class="tag-badge">${escapeHTML(t)}</span>`).join('');

        
        charCountEl.classList.remove('schedule-char-count');
        charCountEl.style.display = 'block';
        updateViewerCharCount(item.content);

        document.getElementById('viewer-edit-btn').onclick = () => openEditor('diary', id);
    } else {
        document.getElementById('viewer-mood').innerText = '📅';
        document.getElementById('viewer-content').innerHTML = linkifyViewerContent(item.content || '');
        document.getElementById('viewer-tags').innerHTML = '';
        document.getElementById('viewer-images').innerHTML = '';

        charCountEl.classList.add('schedule-char-count');
        charCountEl.style.display = 'block';
        charCountEl.textContent = `${countMemoText(item.content || '')}文字`;

        document.getElementById('viewer-edit-btn').onclick = () => openEditor('schedule', id);
    }

    switchTab('viewer');
}

      function getGalleryImageList() {
    const imgs = [];

    diaries.forEach(d => {
        (d.images || []).forEach((src, index) => {
            const viewed = d.imageViewHistory?.[src] || 0;
            imgs.push({
                src,
                id: d.id,
                date: d.date,
                addedIndex: index,
                lastViewed: viewed
            });
        });
    });

    if (gallerySortOrder === 'latestViewed') {
        imgs.sort((a, b) => {
            if (b.lastViewed !== a.lastViewed) return b.lastViewed - a.lastViewed;
            return b.date.localeCompare(a.date);
        });
    } else if (gallerySortOrder === 'new') {
        imgs.sort((a, b) => {
            const dateCompare = b.date.localeCompare(a.date);
            return dateCompare !== 0 ? dateCompare : b.addedIndex - a.addedIndex;
        });
    } else {
        imgs.sort((a, b) => {
            const dateCompare = a.date.localeCompare(b.date);
            return dateCompare !== 0 ? dateCompare : a.addedIndex - b.addedIndex;
        });
    }

    return imgs;
}

function updateGalleryNavigation() {
    const modal = document.getElementById('img-modal');
    const prevBtn = document.getElementById('gallery-prev-image-btn');
    const nextBtn = document.getElementById('gallery-next-image-btn');
    if (!modal || !prevBtn || !nextBtn) return;

    const isGallery = document.getElementById('view-gallery')?.classList.contains('active');
    const isViewer = document.getElementById('view-viewer')?.classList.contains('active');
    const isEditor = document.getElementById('view-editor')?.classList.contains('active') && currentGalleryImage?.sourceType === 'editor';

    const images = isGallery
        ? (galleryNavigationItems || getGalleryImageList())
        : (isViewer ? (diaryViewerNavigationItems || []) : (isEditor ? tempImages.map((src, index) => ({src, id: null, addedIndex: index})) : []));

    if ((!isGallery && !isViewer && !isEditor) || !currentGalleryImage || images.length <= 1) {
        prevBtn.style.display='none';
        nextBtn.style.display='none';
        modal.classList.remove('gallery-navigation-active');
        return;
    }

    let index = Number.isInteger(currentGalleryImage.galleryIndex)
        ? currentGalleryImage.galleryIndex : -1;

    if (index < 0 || index >= images.length ||
        images[index].src !== currentGalleryImage.src ||
        String(images[index].id) !== String(currentGalleryImage.diaryId)) {
        index=images.findIndex(img =>
            img.src===currentGalleryImage.src &&
            String(img.id)===String(currentGalleryImage.diaryId));
    }

    if (index<0) {
        prevBtn.style.display='none'; nextBtn.style.display='none';
        modal.classList.remove('gallery-navigation-active');
        return;
    }

    currentGalleryImage.galleryIndex=index;
    prevBtn.style.display='flex';
    nextBtn.style.display='flex';
    prevBtn.disabled=index<=0;
    nextBtn.disabled=index>=images.length-1;
    modal.classList.add('gallery-navigation-active');
}

function closeImageModalDirect(event, immediate = false) {
    if (event) event.stopPropagation();

    const modal = document.getElementById('img-modal');
    if (!modal) return;

    // ギャラリーで「最近見た順」を使用中なら、
    // 拡大表示を閉じた瞬間に閲覧履歴を反映して並び順を更新する。
    // zoomImage() / navigateGalleryImage() が diaries 側の履歴を同期更新しているため、
    // ここではDBの保存完了を待たず、画面を即時再描画する。
    const isGallery = document.getElementById('view-gallery')?.classList.contains('active');
    const shouldRefreshGallery = isGallery && gallerySortOrder === 'latestViewed';

    if (immediate) {
        modal.style.opacity = '0';
        modal.style.display = 'none';
    } else {
        modal.style.opacity = '0';
        setTimeout(() => {
            // 閉じる途中で再び開かれていたら、古いタイマーでは隠さない。
            if (modal.style.opacity === '0') modal.style.display = 'none';
        }, 220);
    }
    modal.classList.remove('gallery-navigation-active');

    const modalImg = document.getElementById('modal-img');
    if (modalImg) {
        modalImg.style.opacity = '1';
        modalImageTranslateX = 0;
        modalImageTranslateY = 0;
        modalImg.style.transform = 'translate3d(0,0,0) scale(1)';
    }

    const prevBtn = document.getElementById('gallery-prev-image-btn');
    const nextBtn = document.getElementById('gallery-next-image-btn');
    const modalDate = document.getElementById('img-modal-date');
    const openDiaryBtn = document.getElementById('gallery-open-diary-btn');
    if (modalDate) modalDate.textContent = '';
    if (openDiaryBtn) openDiaryBtn.style.display = 'none';
    if (prevBtn) { prevBtn.style.display = 'none'; prevBtn.disabled = false; }
    if (nextBtn) { nextBtn.style.display = 'none'; nextBtn.disabled = false; }

    diaryViewerNavigationItems = null;
    galleryNavigationItems = null;
    currentGalleryImage = null;

    // モーダルを閉じた直後に「最近見た順」を再計算する。
    if (shouldRefreshGallery) {
        renderGallery();
    }
}

let modalImageScale = 1;
let pinchStartDistance = null;
let pinchStartScale = 1;
let modalImageGestureActive = false;
let modalImageTranslateX = 0;
let modalImageTranslateY = 0;

function clampModalImageScale(scale) {
    return Math.min(4, Math.max(1, scale));
}

function clampModalImageTranslation(x, y) {
    const modal = document.getElementById('img-modal');
    const modalImg = document.getElementById('modal-img');
    if (!modal || !modalImg || modalImageScale <= 1) return { x: 0, y: 0 };

    // transform前の表示サイズを基準に、画像が画面から完全に飛び出しすぎない範囲に制限。
    const rect = modalImg.getBoundingClientRect();
    const baseWidth = rect.width / Math.max(modalImageScale, 1);
    const baseHeight = rect.height / Math.max(modalImageScale, 1);
    const scaledWidth = baseWidth * modalImageScale;
    const scaledHeight = baseHeight * modalImageScale;
    const maxX = Math.max(0, (scaledWidth - modal.clientWidth) / 2);
    const maxY = Math.max(0, (scaledHeight - modal.clientHeight) / 2);

    return {
        x: Math.max(-maxX, Math.min(maxX, x)),
        y: Math.max(-maxY, Math.min(maxY, y))
    };
}

function applyModalImageTransform() {
    const modalImg = document.getElementById('modal-img');
    if (!modalImg) return;
    const clamped = clampModalImageTranslation(modalImageTranslateX, modalImageTranslateY);
    modalImageTranslateX = clamped.x;
    modalImageTranslateY = clamped.y;
    modalImg.style.transform =
        `translate3d(${modalImageTranslateX}px, ${modalImageTranslateY}px, 0) scale(${modalImageScale})`;
}

function applyModalImageScale(scale) {
    const modalImg = document.getElementById('modal-img');
    if (!modalImg) return;
    const oldScale = modalImageScale;
    modalImageScale = clampModalImageScale(scale);
    // 1倍まで戻したら、移動位置も中央へ戻す。
    if (modalImageScale <= 1) {
        modalImageTranslateX = 0;
        modalImageTranslateY = 0;
    }
    applyModalImageTransform();
}

function getTouchDistance(t1, t2) {
    const dx = t2.clientX - t1.clientX;
    const dy = t2.clientY - t1.clientY;
    return Math.hypot(dx, dy);
}

function zoomImage(src, diaryId = null, galleryIndex = null, sourceType = 'diary') {
    src = getSafeImageSource(src);
    if (!src) return;
    const modal=document.getElementById('img-modal');
    const modalImg=document.getElementById('modal-img');

    modal.style.display='flex';
    modal.style.opacity='0';
    // 拡大表示した瞬間に、画像そのものをふわっとフェードインさせる。
    modalImg.style.transition='none';
    modalImg.style.opacity='0';
    modalImageScale=1;
    modalImageTranslateX = 0;
    modalImageTranslateY = 0;
    modalImg.style.transform='translate3d(0,0,0) scale(1)';
    modalImg.src=src;

    // reflow後にopacityを戻して、既存の拡大画像用トランジションでフェードイン。
    void modalImg.offsetWidth;
    modalImg.style.transition='opacity 220ms ease-out, transform 190ms cubic-bezier(0.22, 0.8, 0.28, 1)';
    requestAnimationFrame(() => {
        modal.style.opacity='1';
        modalImg.style.opacity='1';
    });

    const modalDate = document.getElementById('img-modal-date');
    const sourceDiary = diaryId != null
        ? diaries.find(d => String(d.id) === String(diaryId))
        : null;
    if (modalDate) {
        const addedDate = sourceDiary?.date || '';
        modalDate.textContent = /^\d{4}-\d{2}-\d{2}$/.test(addedDate) ? addedDate : '';
    }

    const isGallery=document.getElementById('view-gallery')?.classList.contains('active');
    const isViewer=document.getElementById('view-viewer')?.classList.contains('active');
    const isEditor=sourceType === 'editor';

    galleryNavigationItems=isGallery ? getGalleryImageList() : null;

    if (isViewer && diaryId != null) {
        const diary=diaries.find(d=>String(d.id)===String(diaryId));
        diaryViewerNavigationItems=diary
            ? (diary.images||[]).map((imageSrc,index)=>({src:imageSrc,id:diary.id,addedIndex:index}))
            : [];
    } else {
        diaryViewerNavigationItems=null;
    }

    currentGalleryImage={src,diaryId,galleryIndex:Number.isInteger(galleryIndex)?galleryIndex:null,sourceType};

    const editorNavigationItems=isEditor ? tempImages.map((imageSrc,index)=>({src:imageSrc,id:null,addedIndex:index})) : null;
    const activeImages=isGallery ? galleryNavigationItems : (isViewer ? diaryViewerNavigationItems : (isEditor ? editorNavigationItems : null));
    if (currentGalleryImage.galleryIndex==null && activeImages) {
        currentGalleryImage.galleryIndex=activeImages.findIndex(img =>
            img.src===src && String(img.id)===String(diaryId));
    }

    const openDiaryBtn = document.getElementById('gallery-open-diary-btn');
    if (openDiaryBtn) openDiaryBtn.style.display = (isGallery && diaryId != null) ? 'flex' : 'none';

    // 画像を開いた履歴は保存しない。画像閲覧だけで日記データを書き換えない。
    updateGalleryNavigation();
    createIcons();
}

// 拡大画像専用のズーム・パン操作
// 写真を「タップ」したときは拡大表示を閉じ、ドラッグ・ピンチ中は閉じない。
(function setupModalImageZoom() {
    const modal = document.getElementById('img-modal');
    const img = document.getElementById('modal-img');
    if (!modal || !img) return;

    let touchMoved = false;
    let touchStartX = 0;
    let touchStartY = 0;
    let lastTouchX = 0;
    let lastTouchY = 0;
    let pinchStartDistance = null;
    let pinchStartScale = 1;
    let mouseDown = false;
    let mouseMoved = false;
    let lastMouseX = 0;
    let lastMouseY = 0;
    let modalSwipeStartX = 0;
    let modalSwipeStartY = 0;
    let modalSwipeAxis = null;

    function render() {
        img.style.transform = `translate3d(${modalImageTranslateX}px, ${modalImageTranslateY}px, 0) scale(${modalImageScale})`;
    }

    function reset() {
        modalImageScale = 1;
        modalImageTranslateX = 0;
        modalImageTranslateY = 0;
        pinchStartDistance = null;
        pinchStartScale = 1;
        render();
    }

    window.applyModalImageScale = function(scale) {
        modalImageScale = clampModalImageScale(scale);
        if (modalImageScale <= 1) {
            modalImageTranslateX = 0;
            modalImageTranslateY = 0;
        }
        render();
    };

    // 写真を単純にタップした場合だけ閉じる。
    // ドラッグ／ピンチ後のclickは閉じない。
    img.addEventListener('click', function(event) {
        event.preventDefault();
        event.stopPropagation();
        if (touchMoved || mouseMoved) {
            touchMoved = false;
            mouseMoved = false;
            return;
        }
        closeImageModalDirect(event);
    });

    // 写真の外側の黒い背景をクリック／タップしたら拡大表示を閉じる。
    // 写真・前後移動ボタン・日記を開くボタンなどの操作要素は対象外。
    modal.addEventListener('click', function(event) {
        if (event.target !== modal) return;
        closeImageModalDirect(event);
    });

    modal.addEventListener('touchend', function(event) {
        if (event.target !== modal) return;
        if (touchMoved || mouseMoved) {
            touchMoved = false;
            mouseMoved = false;
            return;
        }
        closeImageModalDirect(event);
    }, { passive: false });

    img.addEventListener('wheel', function(event) {
        event.preventDefault();
        event.stopPropagation();
        const factor = event.deltaY < 0 ? 1.12 : 0.89;
        window.applyModalImageScale(modalImageScale * factor);
    }, { passive: false });

    img.addEventListener('touchstart', function(event) {
        event.stopPropagation();
        touchMoved = false;

        if (event.touches.length === 1) {
            touchStartX = lastTouchX = event.touches[0].clientX;
            touchStartY = lastTouchY = event.touches[0].clientY;
            modalSwipeStartX = event.touches[0].clientX;
            modalSwipeStartY = event.touches[0].clientY;
            modalSwipeAxis = null;
            pinchStartDistance = null;
        } else if (event.touches.length === 2) {
            pinchStartDistance = getTouchDistance(event.touches[0], event.touches[1]);
            pinchStartScale = modalImageScale;
            touchMoved = true;
        }
    }, { passive: false });

    img.addEventListener('touchmove', function(event) {
        event.preventDefault();
        event.stopPropagation();

        if (event.touches.length === 2) {
            const distance = getTouchDistance(event.touches[0], event.touches[1]);
            if (pinchStartDistance) {
                window.applyModalImageScale(pinchStartScale * (distance / pinchStartDistance));
            }
            return;
        }

        if (event.touches.length === 1 && modalImageScale > 1) {
            const x = event.touches[0].clientX;
            const y = event.touches[0].clientY;
            const dx = x - lastTouchX;
            const dy = y - lastTouchY;
            if (Math.abs(x - touchStartX) > 6 || Math.abs(y - touchStartY) > 6) touchMoved = true;
            modalImageTranslateX += dx;
            modalImageTranslateY += dy;
            const clamped = clampModalImageTranslation(modalImageTranslateX, modalImageTranslateY);
            modalImageTranslateX = clamped.x;
            modalImageTranslateY = clamped.y;
            lastTouchX = x;
            lastTouchY = y;
            render();
        } else if (event.touches.length === 1) {
            const x = event.touches[0].clientX;
            const y = event.touches[0].clientY;
            const dx = x - modalSwipeStartX;
            const dy = y - modalSwipeStartY;
            if (!modalSwipeAxis && (Math.abs(dx) > 8 || Math.abs(dy) > 8)) {
                modalSwipeAxis = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y';
            }
            if (Math.abs(x - touchStartX) > 6 || Math.abs(y - touchStartY) > 6) touchMoved = true;
            // 1倍のときだけ、横スワイプを写真移動として扱う。
            // 2倍以上では従来どおり画像のパンを優先する。
        }
    }, { passive: false });

    img.addEventListener('touchend', function(event) {
        event.stopPropagation();
        if (event.touches.length < 2) pinchStartDistance = null;

        // 拡大率1倍のときだけ、横スワイプで次/前の写真へ1枚だけ移動。
        if (event.touches.length === 0 && modalImageScale <= 1.0001 && modalSwipeAxis === 'x') {
            const t = event.changedTouches[0];
            const dx = t.clientX - modalSwipeStartX;
            const threshold = 48;
            if (Math.abs(dx) >= threshold) {
                touchMoved = true;
                navigateGalleryImage(dx < 0 ? 1 : -1, event);
            }
        }
        modalSwipeAxis = null;
    }, { passive: false });

    img.addEventListener('touchcancel', function() {
        pinchStartDistance = null;
        touchMoved = true;
    }, { passive: false });

    img.addEventListener('mousedown', function(event) {
        if (event.button !== 0) return;
        event.preventDefault();
        event.stopPropagation();
        mouseDown = true;
        mouseMoved = false;
        lastMouseX = event.clientX;
        lastMouseY = event.clientY;
    });

    img.addEventListener('mousemove', function(event) {
        if (!mouseDown || modalImageScale <= 1) return;
        event.preventDefault();
        event.stopPropagation();
        const dx = event.clientX - lastMouseX;
        const dy = event.clientY - lastMouseY;
        if (Math.abs(dx) > 0 || Math.abs(dy) > 0) mouseMoved = true;
        modalImageTranslateX += dx;
        modalImageTranslateY += dy;
        const clamped = clampModalImageTranslation(modalImageTranslateX, modalImageTranslateY);
        modalImageTranslateX = clamped.x;
        modalImageTranslateY = clamped.y;
        lastMouseX = event.clientX;
        lastMouseY = event.clientY;
        render();
    });

    function finishMouse() {
        if (!mouseDown) return;
        mouseDown = false;
    }
    img.addEventListener('mouseup', finishMouse);
    img.addEventListener('mouseleave', finishMouse);

    // モーダルが開くたびに1倍・中央へ戻す。
    const observer = new MutationObserver(function() {
        if (modal.style.display === 'flex') reset();
    });
    observer.observe(modal, { attributes: true, attributeFilter: ['style'] });

    reset();
})();

async function openCurrentImageDiary(event) {
    if (event) event.stopPropagation();
    if (!currentGalleryImage || currentGalleryImage.diaryId == null) return;

    const diaryId = currentGalleryImage.diaryId;
    const targetSrc = currentGalleryImage.src;
    const diary = diaries.find(d => String(d.id) === String(diaryId));
    if (!diary) return;

    // 選択中の写真を保持したまま日記ビューへ移動する。
    // モーダルの通常終了処理による余計な再描画・保存待ちを挟まない。
    const imageIndex = (diary.images || []).findIndex(src => src === targetSrc);

    const modal = document.getElementById('img-modal');
    if (modal) {
        modal.style.display = 'none';
        modal.style.opacity = '0';
    }

    await openViewer(diaryId, true);

    // 日記が描画されたあと、選択していた写真へ一度だけ滑らかに移動。
    if (imageIndex >= 0) {
        requestAnimationFrame(() => {
            const images = document.querySelectorAll('#viewer-images .viewer-img');
            const target = images[imageIndex];
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        });
    }
}

function navigateGalleryImage(direction,event) {
    if(event) event.stopPropagation();
    const modal=document.getElementById('img-modal');
    const modalImg=document.getElementById('modal-img');
    if(!modal || modal.style.display==='none' || !currentGalleryImage) return;

    const isGallery=document.getElementById('view-gallery')?.classList.contains('active');
    const isViewer=document.getElementById('view-viewer')?.classList.contains('active');
    const isEditor=document.getElementById('view-editor')?.classList.contains('active') && currentGalleryImage.sourceType === 'editor';
    if(!isGallery && !isViewer && !isEditor) return;

    const images=isGallery
        ? (galleryNavigationItems || getGalleryImageList())
        : (isViewer ? (diaryViewerNavigationItems || []) : tempImages.map((src,index)=>({src,id:null,addedIndex:index})));
    if(images.length<=1) return;

    let currentIndex=Number.isInteger(currentGalleryImage.galleryIndex)
        ? currentGalleryImage.galleryIndex : -1;

    if(currentIndex<0 || currentIndex>=images.length ||
       images[currentIndex].src!==currentGalleryImage.src ||
       String(images[currentIndex].id)!==String(currentGalleryImage.diaryId)) {
        currentIndex=images.findIndex(img =>
            img.src===currentGalleryImage.src &&
            String(img.id)===String(currentGalleryImage.diaryId));
    }
    if(currentIndex<0) return;

    const nextIndex=currentIndex+direction;
    if(nextIndex<0 || nextIndex>=images.length) return;

    const nextImage=images[nextIndex];
    currentGalleryImage={src:nextImage.src,diaryId:nextImage.id,galleryIndex:nextIndex,sourceType:isEditor?'editor':(isGallery?'gallery':'diary')};

    const modalDate=document.getElementById('img-modal-date');
    if(modalDate) {
        const nextDiary=diaries.find(d=>String(d.id)===String(nextImage.id));
        const addedDate=nextDiary?.date || '';
        modalDate.textContent=/^\d{4}-\d{2}-\d{2}$/.test(addedDate) ? addedDate : '';
    }

    const openDiaryBtn = document.getElementById('gallery-open-diary-btn');
    if (openDiaryBtn) openDiaryBtn.style.display = (isGallery && nextImage.id != null) ? 'flex' : 'none';

    modalImageScale = 1;
    modalImageTranslateX = 0;
    modalImageTranslateY = 0;
    modalImg.style.transition='none';
    modalImg.style.opacity='0.72';
    modalImg.style.transform=`translate3d(${direction>0?'34px':'-34px'},0,0) scale(0.985)`;
    void modalImg.offsetWidth;
    modalImg.style.transition='opacity 180ms ease-out, transform 190ms cubic-bezier(0.22, 0.8, 0.28, 1)';
    let finished=false;
    const reveal=()=>{
        if(finished) return;
        finished=true;
        modalImg.style.opacity='1';
        modalImg.style.transform='translate3d(0,0,0) scale(1)';
    };
    modalImg.onload=reveal;
    modalImg.onerror=reveal;
    modalImg.src=nextImage.src;
    if(modalImg.complete) requestAnimationFrame(reveal);


    // ギャラリー内の画像切り替えは閲覧操作なので、日記データへ保存しない。
    updateGalleryNavigation();
}

function handleGalleryModalKeydown(event) {
    const modal=document.getElementById('img-modal');
    if(!modal || modal.style.display==='none') return;
    const isGallery=document.getElementById('view-gallery')?.classList.contains('active');
    const isViewer=document.getElementById('view-viewer')?.classList.contains('active');
    const isEditor=document.getElementById('view-editor')?.classList.contains('active') && currentGalleryImage?.sourceType === 'editor';
    if(!isGallery && !isViewer && !isEditor) return;

    if(event.key==='ArrowLeft') {
        event.preventDefault(); event.stopPropagation();
        navigateGalleryImage(-1,event);
    } else if(event.key==='ArrowRight') {
        event.preventDefault(); event.stopPropagation();
        navigateGalleryImage(1,event);
    } else if(event.key==='Escape') {
        event.preventDefault(); event.stopPropagation();
        closeImageModalDirect(event);
    }
}

document.addEventListener('keydown', handleGalleryModalKeydown);

document.addEventListener('click', function(event) {
    if (event.target && event.target.id === 'img-modal') {
        diaryViewerNavigationItems = null;
        galleryNavigationItems = null;
        currentGalleryImage = null;
    }
});


       async function deleteEntry(type, id) {
    if (confirm(`この${type === 'diary' ? '日記' : '予定'}を削除してもよろしいですか？`)) {
        const store = type === 'diary' ? 'diaries' : 'schedules';
        try {
            await deleteFromDB(store, id);
        } catch (error) {
            console.error('データの削除に失敗しました:', error);
            alert(error && error.message ? error.message : 'データを削除できませんでした。もう一度お試しください。');
            return;
        }

        if (type === 'diary') {
            diaries = diaries.filter(d => String(d.id) !== String(id));
        } else {
            // IndexedDBから取得したIDと画面側のIDが数値／文字列で異なる場合も確実に除外する。
            schedules = schedules.filter(s => String(s.id) !== String(id));
        }

        invalidateCaches();

        if (type === 'schedule');

        if (document.getElementById('view-home').classList.contains('active')) {
            renderDashboard();
        } else {
            renderAll();
        }

        // 削除を確定した場合は、日記・予定とも未保存変更確認を表示せずに移動する。
        pendingEditorSnapshot = null;
        bypassUnsavedEditorGuard = true;
        switchTab('home');
    }
}

function updatePaginationButtons(prevBtnId, nextBtnId, currentPage, totalPages) {
    const prevBtn = document.getElementById(prevBtnId);
    const nextBtn = document.getElementById(nextBtnId);
    
    if (!prevBtn || !nextBtn) return;

    const primaryColor = 'var(--primary-color)';
    const disabledColor = '#cccccc';
    const textColor = '#000b17';      

    
    if (currentPage <= 1) {
        prevBtn.style.background = disabledColor;
        prevBtn.style.color = textColor;
        prevBtn.style.borderColor = '#aaa';
        prevBtn.style.opacity = '0.7';
        prevBtn.style.cursor = 'not-allowed';
    } else {
        prevBtn.style.background = primaryColor;
        prevBtn.style.color = textColor;
        prevBtn.style.borderColor = primaryColor;
        prevBtn.style.opacity = '1';
        prevBtn.style.cursor = 'pointer';
    }

    
    if (currentPage >= totalPages) {
        nextBtn.style.background = disabledColor;
        nextBtn.style.color = textColor;
        nextBtn.style.borderColor = '#aaa';
        nextBtn.style.opacity = '0.7';
        nextBtn.style.cursor = 'not-allowed';
    } else {
        nextBtn.style.background = primaryColor;
        nextBtn.style.color = textColor;
        nextBtn.style.borderColor = primaryColor;
        nextBtn.style.opacity = '1';
        nextBtn.style.cursor = 'pointer';
    }
}
        function selectMood(m) {
            selectedMood = m;
            document.querySelectorAll('.mood-item').forEach(el => el.classList.toggle('active', parseInt(el.dataset.mood) === m));
        }

        function toggleMoodFilter(m) {
            if (activeMoodFilter === m) activeMoodFilter = null;
            else activeMoodFilter = m;
            document.querySelectorAll('.mood-filter-item').forEach(el => el.classList.toggle('active', parseInt(el.dataset.filterMood) === activeMoodFilter));
            diaryPage = 1;
            viewStateSet('savedDiaryPage', '1');
            renderDiaryList();
        }

        // 書式のオン・オフはブラウザの一時的な queryCommandState だけに任せず、
        // 編集欄ごとの明示的な状態として管理する。削除後も「オフ」が勝手にオンへ戻らない。
        const formatToggleStates = new WeakMap();
        function getActiveFormattingEditor() {
            if (document.getElementById('view-memo-editor')?.classList.contains('active')) {
                return document.getElementById('memo-content');
            }
            if (document.getElementById('view-editor')?.classList.contains('active')) {
                return document.getElementById('diary-content');
            }
            return null;
        }

        function getFormatState(editor) {
            if (!editor) return { bold: false, italic: false };
            let state = formatToggleStates.get(editor);
            if (!state) {
                state = {
                    bold: !!document.queryCommandState('bold'),
                    italic: !!document.queryCommandState('italic')
                };
                formatToggleStates.set(editor, state);
            }
            return state;
        }

        function updateFormatButtonState(editor, cmd, active) {
            const editorView = editor?.id === 'memo-content' ? '#view-memo-editor' : '#view-editor';
            const buttonSelector = editor?.id === 'diary-content' && currentEditingType === 'schedule'
                ? `#schedule-format-toolbar button[onclick="execCmd('${cmd}')"]`
                : `${editorView} button[onclick="execCmd('${cmd}')"]`;
            const button = document.querySelector(buttonSelector);
            if (button) {
                button.classList.toggle('active', !!active);
                button.setAttribute('aria-pressed', active ? 'true' : 'false');
            }
        }

        function syncFormatButtonStates(editor) {
            if (!editor) return;
            const state = getFormatState(editor);
            updateFormatButtonState(editor, 'bold', state.bold);
            updateFormatButtonState(editor, 'italic', state.italic);
        }

        function removeEmptyFormatWrappers(editor) {
            if (!editor) return;
            const formattingNodes = editor.querySelectorAll(
                'b, strong, i, em, span[style*="font-weight"], span[style*="font-style"]'
            );
            formattingNodes.forEach(node => {
                const hasRealContent = (node.textContent || '').length > 0 || node.querySelector('img');
                if (!hasRealContent) node.replaceWith(...node.childNodes);
            });
        }

        function setBrowserFormatState(cmd, wanted) {
            // ブラウザの入力書式が明示的なオン・オフ状態と食い違う場合だけ同期する。
            if (!!document.queryCommandState(cmd) !== !!wanted) {
                document.execCommand(cmd, false, null);
            }
        }

        function execCmd(cmd) {
            const editor = getActiveFormattingEditor();
            if (!editor || !['bold', 'italic'].includes(cmd)) return;
            const selection = window.getSelection();
            const hasSelection = selection && selection.rangeCount > 0 &&
                !selection.isCollapsed && editor.contains(selection.anchorNode) &&
                editor.contains(selection.focusNode);
            editor.focus();
            const state = getFormatState(editor);

            if (hasSelection) {
                // 選択文字だけに適用。選択後の入力書式は必ず通常へ戻す。
                const range = selection.getRangeAt(0).cloneRange();
                selection.removeAllRanges();
                selection.addRange(range);
                document.execCommand(cmd, false, null);
                const endRange = document.createRange();
                endRange.setStart(range.endContainer, range.endOffset);
                endRange.collapse(true);
                selection.removeAllRanges();
                selection.addRange(endRange);
                state.bold = false;
                state.italic = false;
                setBrowserFormatState('bold', false);
                setBrowserFormatState('italic', false);
                removeEmptyFormatWrappers(editor);
                syncFormatButtonStates(editor);
                return;
            }

            // クリックするたびに明示的な状態を反転し、ブラウザの状態も一致させる。
            state[cmd] = !state[cmd];
            setBrowserFormatState(cmd, state[cmd]);
            syncFormatButtonStates(editor);
        }

        // 文字入力の直前に状態を合わせる。削除後にブラウザが古い装飾を復元しても、
        // 次の入力前に必ず現在のオン・オフ設定へ戻す。
        document.addEventListener('beforeinput', function (event) {
            const editor = getActiveFormattingEditor();
            if (!editor || (event.target !== editor && !editor.contains(event.target))) return;
            if (!['insertText', 'insertCompositionText', 'insertFromPaste', 'insertLineBreak', 'insertParagraph'].includes(event.inputType)) return;
            const state = getFormatState(editor);

            // 通常のキー入力は、カーソル左右の既存装飾ではなく、
            // ツールバーで最後に指定したオン・オフ状態を優先して挿入する。
            // 太字・斜体の外側にいる文字の間へ入力した場合も、明示的な通常書式で上書きする。
            if (event.inputType === 'insertText' && !event.isComposing && typeof event.data === 'string' && event.data.length) {
                const selection = window.getSelection();
                if (selection && selection.rangeCount && editor.contains(selection.anchorNode) && editor.contains(selection.focusNode)) {
                    event.preventDefault();
                    const range = selection.getRangeAt(0).cloneRange();
                    range.deleteContents();

                    const span = document.createElement('span');
                    span.style.fontWeight = state.bold ? 'bold' : 'normal';
                    span.style.fontStyle = state.italic ? 'italic' : 'normal';
                    span.appendChild(document.createTextNode(event.data));
                    range.insertNode(span);

                    const caret = document.createRange();
                    caret.setStart(span.firstChild, span.firstChild.textContent.length);
                    caret.collapse(true);
                    selection.removeAllRanges();
                    selection.addRange(caret);

                    // preventDefaultで発生しなくなるinputを通知し、既存の保存・文字数処理を維持する。
                    editor.dispatchEvent(new InputEvent('input', {
                        bubbles: true,
                        inputType: 'insertText',
                        data: event.data
                    }));
                    syncFormatButtonStates(editor);
                    return;
                }
            }

            setBrowserFormatState('bold', state.bold);
            setBrowserFormatState('italic', state.italic);
        }, true);

        document.addEventListener('input', function (event) {
            const editor = getActiveFormattingEditor();
            if (!editor || (event.target !== editor && !editor.contains(event.target))) return;
            removeEmptyFormatWrappers(editor);
            syncFormatButtonStates(editor);
        }, true);

        // カーソルをタップ・移動しても、ツールバーで指定した書式状態は変更しない。
        // ブラウザが移動先の文字の書式に合わせて入力状態を変えてしまう場合だけ、
        // 保存してある明示的なオン・オフ状態へ戻す。状態の変更は execCmd のクリック時のみ。
        document.addEventListener('mouseup', function (event) {
            const editor = getActiveFormattingEditor();
            if (!editor || (event.target !== editor && !editor.contains(event.target))) return;
            const selection = window.getSelection();
            if (!selection || !selection.rangeCount || !editor.contains(selection.anchorNode) || !selection.isCollapsed) return;
            const state = getFormatState(editor);
            setBrowserFormatState('bold', state.bold);
            setBrowserFormatState('italic', state.italic);
            syncFormatButtonStates(editor);
        }, true);
        document.addEventListener('keyup', function (event) {
            if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End', 'PageUp', 'PageDown'].includes(event.key)) return;
            const editor = getActiveFormattingEditor();
            if (!editor || (event.target !== editor && !editor.contains(event.target))) return;
            const selection = window.getSelection();
            if (!selection || !selection.rangeCount || !editor.contains(selection.anchorNode) || !selection.isCollapsed) return;
            // 矢印キーなどでカーソルを移動しても、移動先の既存文字の書式で
            // ツールバーの明示的なオン・オフ状態を上書きしない。
            // カーソル位置でブラウザ側の入力書式だけを現在の設定へ戻す。
            const state = getFormatState(editor);
            setBrowserFormatState('bold', state.bold);
            setBrowserFormatState('italic', state.italic);
            syncFormatButtonStates(editor);
        }, true);

        // ツールボタン操作時に選択範囲・カーソル位置を維持する。
        document.addEventListener('pointerdown', function (event) {
            const button = event.target.closest('.toolbar button[onclick*="execCmd"], .memo-editor-tools button[onclick*="execCmd"]');
            if (!button) return;
            const match = (button.getAttribute('onclick') || '').match(/execCmd\('([^']+)'\)/);
            if (!match || !['bold', 'italic'].includes(match[1])) return;
            event.preventDefault();
        }, true);

        function insertTemplate(type) {
    const temps = {
        daily: "・今日の出来事：\n・よかったこと：\n・大変だったこと：\n・明日の目標：",
        study: "・今日の学習内容：\n・科目：\n・勉強時間：\n・理解できたこと：\n・難しかったこと：\n・間違えた問題：\n・次に取り組むこと：",
        work: "・取り組んだ仕事：\n・学び・発見：\n・課題：\n・次への計画：\n・対人記録：",
        activity: "・取り組んだ作業：\n・うまくいったところ：\n・詰まったところ：\n・原因,改善：\n・次やること：",
        travel: "・旅行先：\n・移動手段,ルート：\n・行ったスポット,景色：\n・思い出：\n・グルメ：\n・ハプニング：",
        hobby: "・遊んだこと：\n・どこで：\n・楽しかったこと：\n・次にやりたいこと：",
        exercise: "・運動メニュー：\n・種目：\n・場所：\n・距離,時間：\n・天候,気温：\n・メモ：",
        health: "・今日の体調：\n・睡眠時間：\n・起床時間：\n・就寝時間：\n・気になる症状：\n・気分：\n・体調に影響したと思うこと：\n・メモ：",
        meal: "・朝食：\n・昼食：\n・夕食：\n・間食：\n・飲み物：\n・今日の一番おいしかったもの：\n・メモ：",
        recommend: "・今日の供給：\n・致命傷ポイント：\n・スクショ枚数：\n・今日のMVP：\n・動画,サイト等のリンク：",
        sense: "・今日の色：\n・今日の音：\n・今日の匂い：\n・今日の空気：\n・今日の触感：\n・気に入った感覚：",
        frustrate: "・何があった：\n・誰がやった：\n・本音：\n・今の気持ち：",
        last: "・今日の死因：\n・最期の晩餐：\n・未練：\n・遺す言葉：\n・明日復活する確率：　％",
        memo: "・記録したいもの：\n・内容,概要：\n・URL,出典：\n・気になった言葉：\n・感想,気づき：\n・タグ,キーワード：",
        once: "・今日やったこと：\n・食べた：\n・見た：\n・今ここにいる：\n・今日の一言："
    };

    const customTemplates = Array.isArray(config.customDiaryTemplates) ? config.customDiaryTemplates : [];
    const customTemplate = String(type).startsWith('custom:')
        ? customTemplates.find(item => String(item.id) === String(type.slice(7)))
        : null;
    const contentArea = document.getElementById('diary-content');
    const templateText = customTemplate ? customTemplate.content : temps[type];
    if (!contentArea || !templateText) return;

    // 文字列中の改行を <br> として安全に挿入。
    // 末尾に余計な <br><br> を足さないため、テンプレート挿入時の
    // 「一段空いてから下に入る」挙動をなくす。
    const insertTemplateAtSelection = () => {
        const sel = window.getSelection();
        let range = null;

        if (sel && sel.rangeCount > 0 && contentArea.contains(sel.anchorNode)) {
            range = sel.getRangeAt(0).cloneRange();
        } else {
            range = document.createRange();
            range.selectNodeContents(contentArea);
            range.collapse(false);
        }

        range.deleteContents();

        const fragment = document.createDocumentFragment();
        const lines = templateText.split('\n');

        lines.forEach((line, index) => {
            if (line) fragment.appendChild(document.createTextNode(line));
            if (index < lines.length - 1) {
                fragment.appendChild(document.createElement('br'));
            }
        });

        const lastNode = fragment.lastChild;
        range.insertNode(fragment);

        // 挿入直後のカーソルをテンプレート末尾へ。
        const newRange = document.createRange();
        if (lastNode) {
            if (lastNode.nodeType === Node.TEXT_NODE) {
                newRange.setStart(lastNode, lastNode.nodeValue.length);
            } else {
                newRange.setStartAfter(lastNode);
            }
        } else {
            newRange.selectNodeContents(contentArea);
            newRange.collapse(false);
        }
        newRange.collapse(true);

        sel.removeAllRanges();
        sel.addRange(newRange);
        contentArea.focus();
    };

    insertTemplateAtSelection();
    updateCharCount();
}

function isOriginalTemplateUnlocked() {
    // 解放状態は保存済みフラグではなく、現在のブックマーク件数だけで判定する。
    // 古い hasUnlockedOriginalTemplates=true が残っていても、5件未満なら未解放。
    const bookmarkCount = (Array.isArray(diaries) ? diaries : []).filter(item => item && item.bookmarked).length;
    return bookmarkCount >= 5;
}

function toggleCustomTemplateManager() {
    const panel = document.getElementById('custom-template-manager');
    if (!isOriginalTemplateUnlocked()) {
        return;
    }
    if (!panel) return;
    if (!panel.classList.contains('hidden') && !panel.classList.contains('custom-template-panel-closing')) {
        closeCustomTemplateManager();
        return;
    }
    if (panel._customTemplateCloseTimer) {
        clearTimeout(panel._customTemplateCloseTimer);
        panel._customTemplateCloseTimer = null;
    }
    panel.classList.remove('hidden', 'custom-template-panel-closing');
    panel.setAttribute('aria-hidden', 'false');
    // Force layout so the fade-in starts from its initial state.
    void panel.offsetHeight;
    requestAnimationFrame(() => panel.classList.add('custom-template-panel-visible'));
    renderCustomDiaryTemplates();
    document.getElementById('custom-template-name')?.focus();
}

function closeCustomTemplateManager() {
    const panel = document.getElementById('custom-template-manager');
    if (!panel || panel.classList.contains('hidden')) return;
    panel.classList.remove('custom-template-panel-visible');
    panel.classList.add('custom-template-panel-closing');
    panel.setAttribute('aria-hidden', 'true');
    if (panel._customTemplateCloseTimer) clearTimeout(panel._customTemplateCloseTimer);
    panel._customTemplateCloseTimer = setTimeout(() => {
        panel.classList.add('hidden');
        panel.classList.remove('custom-template-panel-closing');
        panel._customTemplateCloseTimer = null;
    }, 240);
}

let customDiaryTemplateEditingId = null;

function renderCustomDiaryTemplates() {
    const select = document.getElementById('templateSelect');
    const list = document.getElementById('custom-template-list');
    if (!select) return;
    const previousValue = select.value;
    select.querySelectorAll('optgroup[data-custom-template-group="true"]').forEach(node => node.remove());
    select.querySelectorAll('option[data-custom-template-locked="true"]').forEach(node => node.remove());
    const templates = Array.isArray(config.customDiaryTemplates) ? config.customDiaryTemplates : [];
    const unlocked = isOriginalTemplateUnlocked();
    const createButtons = document.querySelectorAll('button[onclick="toggleCustomTemplateManager()"]');
    createButtons.forEach(createButton => {
        // 保存済みの解放フラグは使わず、現在のブックマーク5件以上でのみ表示する。
        if (unlocked) {
            // 初期HTMLの display:none !important を確実に上書きして表示する。
            createButton.style.setProperty('display', 'inline-flex', 'important');
            createButton.style.setProperty('visibility', 'visible', 'important');
            createButton.textContent = 'オリジナルテンプレート作成';
            createButton.title = 'オリジナルテンプレート作成';
        } else {
            createButton.style.setProperty('display', 'none', 'important');
            createButton.style.setProperty('visibility', 'hidden', 'important');
        }
        createButton.setAttribute('aria-label', createButton.title || 'オリジナルテンプレート作成');
    });
    // 未解放時は、選択欄にもオリジナルテンプレート関連の項目を一切表示しない。
    if (unlocked && templates.length) {
        const group = document.createElement('optgroup');
        group.label = 'オリジナル';
        group.dataset.customTemplateGroup = 'true';
        templates.forEach(item => {
            const option = document.createElement('option');
            option.value = 'custom:' + item.id;
            option.textContent = item.name + 'テンプレ';
            group.appendChild(option);
        });
        select.appendChild(group);
    }
    if (unlocked && templates.some(item => 'custom:' + item.id === previousValue)) select.value = previousValue;
    if (list) {
        list.replaceChildren();
        if (!templates.length) {
            const empty = document.createElement('div');
            empty.textContent = '作成したテンプレートはまだありません。';
            empty.style.cssText = 'font-size:.85rem;opacity:.7;padding:6px 0;';
            list.appendChild(empty);
        } else {
            templates.forEach(item => {
                const row = document.createElement('div');
                row.style.cssText = 'display:flex;align-items:center;gap:8px;padding:8px 0;border-top:1px solid rgba(128,128,128,.2);';
                const label = document.createElement('span');
                label.textContent = item.name + 'テンプレ';
                label.style.cssText = 'flex:1;min-width:0;overflow-wrap:anywhere;font-size:.9rem;';
                const edit = document.createElement('button');
                edit.type = 'button';
                edit.className = 'custom-template-edit custom-template-delete';
                edit.textContent = '編集';
                edit.setAttribute('aria-label', item.name + 'テンプレを編集');
                edit.addEventListener('click', () => editCustomDiaryTemplate(item.id));
                const remove = document.createElement('button');
                remove.type = 'button';
                remove.className = 'custom-template-delete';
                remove.textContent = '削除';
                remove.setAttribute('aria-label', item.name + 'テンプレを削除');
                remove.addEventListener('click', () => deleteCustomDiaryTemplate(item.id));
                row.append(label, edit, remove); list.appendChild(row);
            });
        }
    }
}

function editCustomDiaryTemplate(id) {
    const item = (config.customDiaryTemplates || []).find(entry => String(entry.id) === String(id));
    if (!item) return;
    customDiaryTemplateEditingId = String(item.id);
    const nameInput = document.getElementById('custom-template-name');
    const contentInput = document.getElementById('custom-template-content');
    if (nameInput) nameInput.value = item.name;
    if (contentInput) contentInput.value = item.content;
    const saveButton = document.getElementById('custom-template-save-button');
    if (saveButton) saveButton.textContent = '変更を保存';
    const cancelButton = document.getElementById('custom-template-cancel-edit');
    if (cancelButton) cancelButton.hidden = false;
    nameInput?.focus();
}

function cancelEditCustomDiaryTemplate() {
    customDiaryTemplateEditingId = null;
    const nameInput = document.getElementById('custom-template-name');
    const contentInput = document.getElementById('custom-template-content');
    if (nameInput) nameInput.value = '';
    if (contentInput) contentInput.value = '';
    const saveButton = document.getElementById('custom-template-save-button');
    if (saveButton) saveButton.textContent = 'テンプレートを保存';
    const cancelButton = document.getElementById('custom-template-cancel-edit');
    if (cancelButton) cancelButton.hidden = true;
}

async function addCustomDiaryTemplate() {
    if (!isOriginalTemplateUnlocked()) {
        alert('オリジナルテンプレートは、ブックマークを5件保存すると解放されます。');
        return;
    }
    const nameInput = document.getElementById('custom-template-name');
    const contentInput = document.getElementById('custom-template-content');
    const name = nameInput?.value.trim();
    const content = contentInput?.value ?? '';
    if (!name) { alert('テンプレート名を入力してください。'); nameInput?.focus(); return; }
    if (!content.trim()) { alert('テンプレート本文を入力してください。'); contentInput?.focus(); return; }
    if (!Array.isArray(config.customDiaryTemplates)) config.customDiaryTemplates = [];

    const editingId = customDiaryTemplateEditingId;
    const previous = config.customDiaryTemplates.map(item => ({ ...item }));
    if (editingId !== null) {
        const index = config.customDiaryTemplates.findIndex(item => String(item.id) === editingId);
        if (index < 0) {
            cancelEditCustomDiaryTemplate();
            renderCustomDiaryTemplates();
            alert('編集するテンプレートが見つかりませんでした。');
            return;
        }
        config.customDiaryTemplates[index] = { ...config.customDiaryTemplates[index], name, content };
        try {
            await saveConfig();
            cancelEditCustomDiaryTemplate();
            renderCustomDiaryTemplates();
            alert('オリジナルテンプレートを更新しました。');
        } catch (error) {
            config.customDiaryTemplates = previous;
            console.error('テンプレート更新エラー:', error);
            renderCustomDiaryTemplates();
            alert('テンプレートを更新できませんでした。');
        }
        return;
    }

    if (config.customDiaryTemplates.length >= 30) { alert('オリジナルテンプレートは30件まで保存できます。'); return; }
    const id = (Date.now().toString(36) + Math.random().toString(36).slice(2, 8));
    config.customDiaryTemplates.push({ id, name, content });
    try {
        await saveConfig();
        nameInput.value = ''; contentInput.value = '';
        renderCustomDiaryTemplates();
        document.getElementById('templateSelect').value = 'custom:' + id;
        // Keep the custom-template panel open after adding a template so more templates can be created.
        renderCustomDiaryTemplates();
        document.getElementById('custom-template-name')?.focus();
        alert('オリジナルテンプレートを保存しました。');
    } catch (error) {
        config.customDiaryTemplates = config.customDiaryTemplates.filter(item => String(item.id) !== id);
        console.error('テンプレート保存エラー:', error);
        alert('テンプレートを保存できませんでした。');
    }
}

async function deleteCustomDiaryTemplate(id) {
    const item = (config.customDiaryTemplates || []).find(entry => String(entry.id) === String(id));
    if (!item || !confirm('「' + item.name + '」を削除しますか？')) return;
    const previous = config.customDiaryTemplates.slice();
    config.customDiaryTemplates = previous.filter(entry => String(entry.id) !== String(id));
    try { await saveConfig(); renderCustomDiaryTemplates(); }
    catch (error) {
        config.customDiaryTemplates = previous;
        console.error('テンプレート削除エラー:', error);
        alert('テンプレートを削除できませんでした。');
        renderCustomDiaryTemplates();
    }
}

        function insertSelectedTemplate() {
    const select = document.getElementById("templateSelect");
    const type = select.value;

    if (!type) return;
    if (String(type).startsWith('custom:') && !isOriginalTemplateUnlocked()) {
        alert('オリジナルテンプレートは、ブックマークを5件保存すると解放されます。');
        return;
    }

    insertTemplate(type);
}

        async function resizeImage(base64Str, maxWidth = 800, maxHeight = 800) {
    return new Promise((resolve) => {
        const img = new Image();
        img.src = base64Str;
        img.onload = () => {
            let width = img.width;
            let height = img.height;
            if (width > height) {
                if (width > maxWidth) {
                    height *= maxWidth / width;
                    width = maxWidth;
                }
            } else {
                if (height > maxHeight) {
                    width *= maxHeight / height;
                    height = maxHeight;
                }
            }

            const canvas = document.createElement('canvas');
            canvas.width = width;
            canvas.height = height;
            const ctx = canvas.getContext('2d');
            ctx.drawImage(img, 0, 0, width, height);
            
            resolve(canvas.toDataURL('image/jpeg', 0.7));
        };
    });
}
       async function handleImagePreview(event) {
    const files = event.target.files;
    const previewContainer = document.getElementById('image-previews');

    for (let file of files) {
        if (!file.type.startsWith('image/')) continue;
        
        const reader = new FileReader();
        reader.onload = async (e) => {
            const originalBase64 = e.target.result;
            const resizedBase64 = await resizeImage(originalBase64, 800, 800);
            
            tempImages.push(resizedBase64);
        
            updateImagePreviews(); 
        };
        reader.readAsDataURL(file);
    }
    event.target.value = ''; 
}

       function updateImagePreviews() {
    const container = document.getElementById('image-previews');
    if (!container) return;
    container.replaceChildren();

    tempImages.forEach((rawSrc, idx) => {
        const src = getSafeImageSource(rawSrc);
        if (!src) return;
        const wrapper = document.createElement('div');
        wrapper.style.position = 'relative';

        const image = document.createElement('img');
        image.src = src;
        image.loading = 'lazy';
        image.referrerPolicy = 'no-referrer';
        image.style.cssText = 'width:150px;height:150px;object-fit:cover;border-radius:4px;cursor:pointer;';
        image.addEventListener('click', () => zoomImage(src, null, idx, 'editor'));

        const removeButton = document.createElement('span');
        removeButton.textContent = '×';
        removeButton.setAttribute('role', 'button');
        removeButton.setAttribute('tabindex', '0');
        removeButton.setAttribute('aria-label', '写真を削除');
        removeButton.style.cssText = 'position:absolute;top:0;right:0;background:rgba(0,0,0,0.5);color:white;border-radius:50%;width:30px;height:30px;text-align:center;font-size:27px;line-height:30px;cursor:pointer;';
        removeButton.addEventListener('click', () => removeTempImg(idx));
        removeButton.addEventListener('keydown', event => {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                removeTempImg(idx);
            }
        });

        wrapper.append(image, removeButton);
        container.appendChild(wrapper);
    });
}

        function removeTempImg(idx) { tempImages.splice(idx, 1); updateImagePreviews(); }

       async function saveDiary() {
    if (editorSaveInProgress) return;
    editorSaveInProgress = true;
    explicitEditorCommitInProgress = true;
    try {
        await saveDiaryInternal();
    } catch (error) {
        console.error('保存エラー:', error);
        alert('保存できませんでした。データベースへの書き込みでエラーが発生しました。\nもう一度お試しください。');
    } finally {
        explicitEditorCommitInProgress = false;
        editorSaveInProgress = false;
    }
}

async function saveDiaryInternal() {
    updateCharCount();
    const title = document.getElementById('diary-title').value || '無題';
    const content = sanitizeRichHtml(document.getElementById('diary-content').innerHTML);
    const date = document.getElementById('diary-date-input').value;

    // 日記・予定共通：存在しない日付や未入力の日付は保存しない。
    if (!isValidCalendarDate(date)) {
        alert('日付が正しくありません。実在する日付を選択してください。');
        const dateInput = document.getElementById('diary-date-input');
        if (dateInput) {
            dateInput.focus();
            try { if (dateInput.showPicker) dateInput.showPicker(); } catch (error) {}
        }
        return;
    }

    if (currentEditingType === 'diary') {
        // 日記は未来の日付では保存できない。画面操作だけでなく保存時にも検証する。
        if (isFutureLocalDate(date)) {
            alert('未来の日付の日記は保存できません。今日までの日付を選択してください。');
            return;
        }

        // 保存直前にDB上の日記を確認し、同じ日付への新規作成・日付変更を防ぐ。
        // 既存の日記を日付を変えずに編集する操作は許可する。
        const storedDiaries = await getAllFromDB('diaries');
        const editingDiary = currentEditingId != null
            ? storedDiaries.find(d => String(d.id) === String(currentEditingId))
            : null;
        const isKeepingExistingDate = editingDiary
            && String(editingDiary.date || '').slice(0, 10) === date;
        if (!isKeepingExistingDate) {
            const duplicateDiary = storedDiaries.find(d =>
                String(d.date || '').slice(0, 10) === date
                && (currentEditingId == null || String(d.id) !== String(currentEditingId))
            );
            if (duplicateDiary) {
                alert('日記は1日につき1件までです。この日付にはすでに日記があります。');
                return;
            }
        }

        const tags = document.getElementById('diary-tags').value.split(',').map(t => t.trim()).filter(t => t);
        
        const existingDiary = currentEditingId
            ? diaries.find(d => String(d.id) === String(currentEditingId))
            : null;

        const entry = { 
            id: currentEditingId || Date.now(), 
            title, 
            content, 
            date, 
            tags, 
            mood: selectedMood, 
            images: tempImages, 
            bookmarked: existingDiary ? !!existingDiary.bookmarked : false,
            updatedAt: Date.now()
        };

        const diarySaved = await saveDiaryToDBWithUniqueDate(entry, currentEditingId);
        if (!diarySaved) {
            alert('日記は1日につき1件までです。この日付にはすでに日記があります。');
            return;
        }

        if (currentEditingId) {
            const idx = diaries.findIndex(d => d.id === currentEditingId);
            if (idx !== -1) diaries[idx] = entry;
        } else {
            diaries.push(entry);
        }

        const plainText = content.replace(/<[^>]*>/g, '').trim();
        const contentLength = plainText.length;
        
        if (contentLength >= 1200 && !config.hasUnlockedScholar) {
            config.hasUnlockedScholar = true;
            
            const opt = document.getElementById('option-scholar');
            if (opt) opt.style.display = 'block';
            
            await saveConfig();
            
            queueThemeUnlockNotice('【おしゃべり？作家さん？】\n1200文字以上の長文日記を書きました！\n新しいテーマデザイン「アルファベータ」が解除されました✒️\nさっそく設定ページで確認しましょう');
        }
        invalidateCaches();   

        renderTags();                   
        if (document.getElementById('view-tags').classList.contains('active')) {
            renderTagPage();
        }
        const isToday = date === getLocalDateString(new Date());
        
        if (isToday || document.getElementById('view-home').classList.contains('active')) {
            renderDashboard(); 
        } else {
            setTimeout(() => {
                if (document.getElementById('view-home').classList.contains('active')) {
                    renderDashboard();
                }
            }, 150);
        }

        pendingEditorSnapshot = null; bypassUnsavedEditorGuard = true;
        // 保存したばかりの本文を閲覧画面へ渡し、画面遷移完了後に必ず自動リンク化する。
        await openViewer(entry.id);
        const savedViewerContent = document.getElementById('viewer-content');
        if (savedViewerContent) savedViewerContent.innerHTML = linkifyViewerContent(entry.content || '');
} else {
    // 予定は今日より前の日には保存できない。
    // UIだけでなく、日付入力を書き換えた場合もここで確実に拒否する。
    if (isPastLocalDate(date)) {
        alert('今日より前の日には予定を立てることはできません。');
        return;
    }

    const entry = { 
        id: currentEditingId || Date.now(), 
        title, 
        content, 
        date, 
        updatedAt: Date.now()
    };

    await saveDataToDB('schedules', entry);

    if (currentEditingId) {
        const idx = schedules.findIndex(s => s.id === currentEditingId);
        if (idx !== -1) schedules[idx] = entry;
    } else {
        schedules.push(entry);
        // 30件に到達するまでは累計作成数を記録する。
        // 30件到達後はカウンターを増やさず、アンロック状態だけを保持する。
        const currentCreationCount = Number(config.scheduleCreationCount);
        const normalizedCreationCount = Number.isFinite(currentCreationCount)
            ? Math.max(0, Math.floor(currentCreationCount))
            : 0;
        if (normalizedCreationCount < 30) {
            config.scheduleCreationCount = Math.min(30, normalizedCreationCount + 1);
        }

        // 30件目を作成した瞬間にアンロックを確定・保存する。
        // 画面の再描画や別ページへの移動に依存せず、予定作成処理だけで完結させる。
        if (config.scheduleCreationCount >= 30 && !config.hasUnlockedTerminal) {
            config.hasUnlockedTerminal = true;
            await saveConfig();
            const opt = document.getElementById('option-terminal');
            if (opt) opt.style.display = 'block';
            queueThemeUnlockNotice("【予定管理のプロ？】\n30件の予定を立てました！\n新しいテーマデザイン「タイムテーブル」が解放されました📆\nさっそく設定ページで確認しましょう");
        } else if (normalizedCreationCount < 30) {
            await saveConfig();
        }
    }

    // 予定を保存した直後は、ホーム画面の一覧を「これからの予定」に切り替える。
    // 初期設定が「最近の日記」のままだと、保存・再描画が成功していても
    // 新しい予定がホーム画面に表示されていないように見えるため。
    config.homeListMode = 'schedule';
    homeDisplayMode = 'schedule';
    await saveConfig();

    invalidateCaches();

    if (document.getElementById('view-home').classList.contains('active')) {
        renderDashboard();
        // renderDashboard 内の描画タイミングに依存せず、予定一覧を明示的に更新する。
        switchHomeList('schedule');
        renderSchedules();
    } else {
        renderAll();
    }

    if (document.getElementById('view-calendar')?.classList.contains('active')) {
        invalidateCaches();
        renderCalendar();
        showCalendarEntries(date);
    }
    pendingEditorSnapshot = null; bypassUnsavedEditorGuard = true;
    // 予定本文も、保存直後の閲覧画面で同じ自動リンク化処理を行う。
    await openViewer(entry.id);
    const savedViewerContent = document.getElementById('viewer-content');
    if (savedViewerContent) savedViewerContent.innerHTML = linkifyViewerContent(entry.content || '');
}
}   

        function renderDashboard() {
            // ホームの「最近の日記」件数表示は使用しない。旧HTML由来の要素があれば確実に除去する。
            document.getElementById('home-diary-count')?.remove();
            homeDisplayMode = config.homeListMode === 'schedule' ? 'schedule' : 'diary';
            switchHomeList(homeDisplayMode, false);
            function getStreak() {
                if (diaries.length === 0) return 0;

                const diaryDates = new Set(diaries.map(d => d.date));
                
                let streak = 0;
                let checkDate = new Date();
                checkDate.setHours(0, 0, 0, 0);
                 renderSchedules();
                let skipped = 0;
                while (skipped < 2) {   
                    const dateStr = getLocalDateString(checkDate);
                    if (diaryDates.has(dateStr)) {
                        break;  
                    }
                    checkDate.setDate(checkDate.getDate() - 1);
                    skipped++;
                }

                while (true) {
                    const dateStr = getLocalDateString(checkDate);

                    if (diaryDates.has(dateStr)) {
                        streak++;
                    } else {
                        break;  
                    }

                    checkDate.setDate(checkDate.getDate() - 1);
                }

                return streak;
            }

const happyCount = diaries.filter(d => d.mood === 4 || d.mood === 5).length;

if (happyCount >= 50 && !config.hasUnlockedLucky) {
    config.hasUnlockedLucky = true;

    const opt = document.getElementById('option-lucky');
    if (opt) opt.style.display = 'block';

    pendingDashboardUnlockConfigSave = true;

    queueThemeUnlockNotice('【とてもハッピーなお知らせです！】\nハッピーな記録(🤩・😊)が合計50個に達しました！\n 新しいテーマデザイン「ラッキー」が解放されました！☘\nさっそく設定ページで確認しましょう！');
} 
const heibonCount = diaries.filter(d => d.mood === 3).length;

if (heibonCount >= 50 && !config.hasUnlockedEdamame) {
    config.hasUnlockedEdamame = true;

    const opt = document.getElementById('option-edamame');
    if (opt) opt.style.display = 'block';

    pendingDashboardUnlockConfigSave = true;

    queueThemeUnlockNotice('【でじ帖は気に入っていただけましたか？】\n穏やかな日常の記録(😐️)が合計50個に達しました！\n 新しいテーマデザイン「えだまめ」が解放されました🟢\nさっそく設定ページで確認しましょう！');
} 
const devilCount = diaries.filter(d => d.mood === 1 || d.mood === 2).length;

if (devilCount >= 50 && !config.hasUnlockedDevil) {
    config.hasUnlockedDevil = true;

    const opt = document.getElementById('option-devil');
    if (opt) opt.style.display = 'block';

    pendingDashboardUnlockConfigSave = true;

    queueThemeUnlockNotice('\n【アンハッピーなお知らせです...】\nネガティブな記録(😭・😡)が合計50個に達しました...\n新しいテーマデザイン「デビル」が解放されました😈\nさっそく設定ページで確認しましょう');
}
const scheduleCount = Number.isFinite(Number(config.scheduleCreationCount))
    ? Math.min(30, Math.max(0, Math.floor(Number(config.scheduleCreationCount))))
    : 0;

if (scheduleCount >= 30 && !config.hasUnlockedTerminal) {

    config.hasUnlockedTerminal = true;

    const opt = document.getElementById('option-terminal');
    if (opt) opt.style.display = 'block';

    pendingDashboardUnlockConfigSave = true;

    alert("【予定管理のプロ？】\n30件の予定を立てました！\n新しいテーマデザイン「タイムテーブル」が解放されました📆\nさっそく設定ページで確認しましょう" );
}
           
const streakCount = getStreak();
    
    if (streakCount >= 30|| config.hasUnlockedLegend) {
        if (!config.hasUnlockedLegend) {
            config.hasUnlockedLegend = true;
            pendingDashboardUnlockConfigSave = true;
            queueThemeUnlockNotice("1ヶ月連続達成おめでとう！ \n新しいテーマデザイン「レジェンド」が解放されました🥇\nさっそく設定ページで確認しましょう！");
        }
        
        const legendOption = document.getElementById('option-legend');
        if (legendOption) {
            legendOption.style.display = 'block';
        }
    }
        if (streakCount >= 100 || config.hasUnlockedCosmos) {
    if (!config.hasUnlockedCosmos) {
        config.hasUnlockedCosmos = true;
        pendingDashboardUnlockConfigSave = true;
        queueThemeUnlockNotice('100日連続達成おめでとう！\n新しいテーマデザイン「ギャラクシー」が解放されました🛸\n「でじ帖」を毎日つかってくれて本当にありがとう！\nさっそく設定ページで確認しましょう！');
    }
    
    const cosmosOption = document.getElementById('option-cosmos');
    if (cosmosOption) {
        cosmosOption.style.display = 'block';
    }
}
   if (streakCount >= 50|| config.hasUnlockedMaster) {
        if (!config.hasUnlockedMaster) {
            config.hasUnlockedMaster = true;
            pendingDashboardUnlockConfigSave = true;
            queueThemeUnlockNotice("50日連続達成おめでとう！\n新しいテーマデザイン「モダンノート」が解放されました📓\nさっそく設定ページで確認しましょう！");
        }
        
        const masterOption = document.getElementById('option-master');
        if (masterOption) {
            masterOption.style.display = 'block';
        }
    }
   const streakDisplay = document.getElementById('streak-display');

if (streakDisplay && window.__dejichoUserDataReady === true) {
    if (streakCount > 0) {
        streakDisplay.style.display = 'block';
        streakDisplay.style.visibility = 'visible';

        const todayStr = getLocalDateString(new Date());
        const todayDiaryExists = diaries.some(d => d.date === todayStr);

        const streakIcon = streakCount >= 100 ? '🏆' : '🔥';
        const html = `${streakIcon} <span class="streak-number" style="font-size: 1.28em; color: var(--accent-color); font-weight: bold;">${streakCount}</span> 日連続更新中`;

        streakDisplay.innerHTML = html;
        if (todayDiaryExists) {
            streakDisplay.classList.add('streak-today');
        } else {
            streakDisplay.classList.remove('streak-today');
        }
    } else {
        // 連続更新表示の文字だけを隠し、表示時と同じ高さ・余白を維持する。
        streakDisplay.style.display = 'block';
        streakDisplay.style.visibility = 'hidden';
        streakDisplay.innerHTML = '';
        streakDisplay.classList.remove('streak-today');
    }
}
            const now = new Date();
            const weekdays = ['日', '月', '火', '水', '木', '金', '土'];
            document.getElementById('current-date-display').innerText = `${now.getFullYear()}年${now.getMonth()+1}月${now.getDate()}日 (${weekdays[now.getDay()]})`;
            renderNotifications();
            
            const sortedDiaries = getSortedDiaries();
            let greetingText = sortedDiaries.length === 0 ? "はじめまして！でじ帖へようこそ✨" : "継続は力なり！積み重ねが超大事🔥";
const todayStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
const birthdaySchedule = schedules.find(s => s.date === todayStr && s.title.includes('誕生日'));
const month = now.getMonth() + 1;
const date = now.getDate();
const monthDate = `${month}/${date}`;
const events = {
    "1/1": "あけましておめでとう！今年はどんな素敵な年にする？🎍",
    "1/5": "正月太りには気をつけようね...🍡🍡🍡",
    "2/14": "ハッピーバレンタイン！チョコっと甘い思い出残せた？🍫",
    "2/22":"にゃにゃにゃ！？今日は猫の日だよ！🐾",
    "3/3": "今日は桃の節句。春の訪れを感じるね！🌸",
    "3/14": "πの日だ！円周率何桁まで知ってる？🥧",
    "4/1": "今日友だちが話してたこと、全部ウソじゃないよね？🤡",
    "4/4": "今日は404の日。アプリのバックアップ取ってるかな？",
    "5/1": "メーデーメーデー！頑張りすぎなときは休憩しよう！👷",
    "5/5": "今日は端午の節句！元気に過ごせているかな？🎏🐾",
    "6/30": "今日で1年の半分が終了！今までの記録を振り返ってみる？",
    "7/7": "今日は七夕！願い事が叶いますように...🎋",
    "7/23": "1年で暑さが厳しくなる時期だね。こまめに水分補給をしよう！",
    "8/13": "お盆休みだね！でも今日は海には行かないでね...",
    "9/25": "今日は中秋の名月！夜空に月は輝いてるかな？🐇",
    "10/31": "ハッピーハロウィン！お菓子をくれなきゃ日記に悪戯するぞ🎃",
    "11/11": "今日はポッキーの日！帰りにポッキー買ってこない？",
    "11/22": "今日はいい夫婦の日！社交ダンスでも踊る？🕺💃",
    "12/24": "メリークリスマス・イブ！素敵な夜を過ごしてね🎅",
    "12/25": "メリークリスマス！自分へのご褒美も忘れずに🎁",
    "12/31": "今年最後の日！1年間の思い出をゆっくり振り返ってみよう✨"
};

if (birthdaySchedule) {
    greetingText = "🎂ハッピーバースデー！\n ✨️素敵な1日になりますように✨";
} else {
    const sortedDiaries = getSortedDiaries();
    const isNotFirstTime = sortedDiaries.length > 0;

    if (isNotFirstTime) {
        const lastEntryDate = new Date(sortedDiaries[0].date);
        lastEntryDate.setHours(0, 0, 0, 0);
        const todayDate = new Date();
        todayDate.setHours(0, 0, 0, 0);
   
        const diffDays = Math.floor((todayDate - lastEntryDate) / (1000 * 60 * 60 * 24));
       
            if (diffDays >= 4) {
            greetingText = `おーい、もう${diffDays}日間記録が止まってるよ！いますぐ今日の日記を書こう⏳️`;
            }else if (events[monthDate]) {
            greetingText = events[monthDate];
            }else if (diffDays === 1) {
            greetingText = `今日はどんな1日だった？さっそく記録しよう！`;
            } else if (diffDays === 2) {
            greetingText = `おかえり！昨日はどんなことがあったかな？`;
            } else if (diffDays === 3) {
            greetingText = "おっと、連続記録が途切れてしまったみたいだね。\nでも大丈夫、今日から挽回していこう！"; 
            } else if (sortedDiaries.length >= 3) {
            const last3 = sortedDiaries.slice(0, 3); 
            const moods = last3.map(d => d.mood); 
            const uniqueMoods = new Set(moods);
            
            if (uniqueMoods.has(5) && uniqueMoods.has(1) && uniqueMoods.has(2)) {
                greetingText = "もしかして情緒ジェットコースター？😀";
       } else if (uniqueMoods.has(4) && uniqueMoods.has(1) && uniqueMoods.has(2)) {
                  greetingText = "もしかして情緒ジェットコースター？🙄";
            } else if (moods.every(m => m === moods[0])) {
                const mood = moods[0];
                if (mood === 5) greetingText = "素敵な日々が続いているね！このまま幸せな日々を送り続けよう👍️";
                else if (mood === 4) greetingText = "いい日を送る秘訣は笑顔かな？😊";
                else if (mood === 3) greetingText = "穏やかな生活を送ることができてなにより🕊️";
                else if (mood === 1) greetingText = "最近悲しい感情ばかりだよ！つらいときは無理しないで休もう😭";
                else if (mood === 2) greetingText = "もう頭は大噴火！今日はクールダウンしよう🌋🙀";
            }
        }
    }
} 
            
document.getElementById('status-greeting').innerText = greetingText;

            const threeDaysAgo = new Date(); threeDaysAgo.setDate(now.getDate() - 2); threeDaysAgo.setHours(0,0,0,0);
            const recentFiltered = sortedDiaries.filter(d => { 
                const entryDate = new Date(d.date); 
                entryDate.setHours(0,0,0,0); 
                return entryDate >= threeDaysAgo; 
            });
            document.getElementById('recent-diaries').innerHTML = recentFiltered.length ? recentFiltered.map(d => `<div class="diary-item" onclick="openViewer(${d.id})"><div class="diary-date">${escapeHTML(d.date)}</div><div class="diary-title">${escapeHTML(d.title)}</div><div class="diary-preview">${diaryPreviewHtml(d.content)}</div></div>`).join('') : '<p class="home-empty-state">過去3日間の日記はありません</p>';

            const flashbackContainer = document.getElementById('flashback-container');
            const flashbackCard = document.getElementById('flashback-card');
            // 条件に合う過去の日記が初めて見つかった時点で解放し、以後は常時表示する。
            const flashbackVisibilityKey = 'dejicho_flashback_card_unlocked_v3';
            const periods = [{ label: '1週間前', days: 7 }, { label: '1ヶ月前', months: 1 }, { label: '3ヶ月前', months: 3 }, { label: '6ヶ月前', months: 6 }, { label: '1年前', years: 1 }, { label: '2年前', years: 2 }, { label: '3年前', years: 3 },{ label: '4年前', years: 4 }, { label: '5年前', years: 5 }, { label: '7年前', years: 7 }, { label: '10年前', years: 10 }, { label: '15年前', years: 15 },{ label: '20年前', years: 20 }];
            let flashbackHtml = ''; let foundCount = 0;
            
            periods.forEach(p => {
                const targetDate = new Date();
                if (p.days) targetDate.setDate(targetDate.getDate() - p.days);
                if (p.months) targetDate.setMonth(targetDate.getMonth() - p.months);
                if (p.years) targetDate.setFullYear(targetDate.getFullYear() - p.years);
                const iso = getLocalDateString(targetDate);
        
                const entry = diaryDateMap.get(iso); 
if (entry && entry.length > 0) {
  const d = entry[0];

  foundCount++; 
  flashbackHtml += `
    <div class="flashback-item" onclick="openViewer(${d.id})">
      <div class="flashback-label">${escapeHTML(p.label)} (${escapeHTML(d.date)})</div>
      <div style="font-weight:bold;">${escapeHTML(d.title)}</div>
    </div>`;
}
});
// 該当する過去の日記があるときだけカードを表示する。
            if (flashbackCard) flashbackCard.style.display = foundCount > 0 ? '' : 'none';
            flashbackContainer.innerHTML = flashbackHtml;

const heatmap = document.getElementById('heatmap');

let html = '';

for (let i = 0; i < 100; i++) {
    const d = new Date(); 
    d.setDate(d.getDate() - i); 
    const isoStr = getLocalDateString(d);
    
    const entries = diaryDateMap.get(isoStr); 
    const entry = (entries && entries.length > 0) ? entries[0] : null;
    
    const moodClass = entry ? `cell-${entry.mood}` : 'cell-0';
    const clickHandler = entry ? `openViewer(${entry.id})` : `handleHeatmapClick('${isoStr}')`;
    
    html += `<div class="heatmap-cell ${moodClass}" title="${isoStr}" onclick="${clickHandler}"></div>`;
}
            heatmap.innerHTML = html;
            renderMoodChart();
        }
let homeDisplayMode = 'diary'; 

function switchHomeList(type, persistSelection = true) {
    const normalizedType = type === 'schedule' ? 'schedule' : 'diary';
    homeDisplayMode = normalizedType;

    // 描画のために呼ばれた場合は設定を変更・保存しない。
    // ユーザーが表示切替を操作した場合だけ、実際に値が変わったときに保存する。
    if (persistSelection && config.homeListMode !== normalizedType) {
        config.homeListMode = normalizedType;
        void saveDataToDB('config', { key: 'main', ...config }).catch(error => {
            console.warn('ホーム表示設定を保存できませんでした:', error);
        });
    }

    const diaryList = document.getElementById('recent-diaries');
    const scheduleList = document.getElementById('recent-schedules');
    const title = document.getElementById('home-list-title');
  
    const btnDiary = document.getElementById('btn-show-diaries');
    const btnSched = document.getElementById('btn-show-schedules');
    
    if(btnDiary) btnDiary.classList.toggle('active', normalizedType === 'diary');
    if(btnSched) btnSched.classList.toggle('active', normalizedType === 'schedule');

    if (normalizedType === 'diary') {
        if(diaryList) diaryList.classList.remove('hidden');
        if(scheduleList) scheduleList.classList.add('hidden');
        if(title) title.innerText = '最近の日記';
    } else {
        if(diaryList) diaryList.classList.add('hidden');
        if(scheduleList) scheduleList.classList.remove('hidden');
        if(title) title.innerText = 'これからの予定';
        renderSchedules(); 
    }
}

function renderSchedules() {
    const container = document.getElementById('recent-schedules');
    if (!container) return;

    const today = getLocalDateString(new Date());
    
    const upcoming = schedules
        .filter(s => s.date >= today)
        // 直近の日付（今日に近い予定）から上に表示する。
        .sort((a, b) => a.date.localeCompare(b.date))
        .slice(0, 5);

    if (upcoming.length === 0) {
        container.innerHTML = '<p class="home-empty-state">予定はありません</p>';
        return;
    }

    container.innerHTML = upcoming.map(s => `
        <div class="diary-item" style="border-left: 4px solid var(--accent-color); cursor:pointer;" onclick="openViewer(${s.id})">
            <div class="diary-date">${escapeHTML(s.date)}</div>
            <div class="diary-title">${escapeHTML(s.title)}</div>
        </div>
    `).join('');
}

        function handleHeatmapClick(date) { if (confirm(`${date} の日記を新規作成しますか？`)) { openEditor('diary'); document.getElementById('diary-date-input').value = date; } }

        async function setChartType(type, btn) {
    config.chartType = type;
    await saveConfig();
    document.querySelectorAll('.chart-btn[onclick*="setChartType"]').forEach(b => {
        const match = b.getAttribute('onclick').match(/setChartType\('([^']+)'/);
        b.classList.toggle('active', !!match && match[1] === type);
    });
    renderMoodChart();
}

        function updateChartPeriodSummary(period, count) {
            const select = document.getElementById('stats-period-select');
            const title = document.getElementById('stats-title');
            const countEl = document.getElementById('stat-count-month');
            if (select) select.value = period;
            if (title) title.textContent = 'の統計';
            if (countEl) countEl.textContent = count;
        }

        async function setChartPeriod(period) {
            config.chartPeriod = period;
            await saveConfig();
            renderMoodChart();
        }

        function getChartPeriodDiaries() {
            const period = config.chartPeriod || 'month';
            // 全データは新しい→古い順のキャッシュを使い、再描画のたびに全件sortしない。
            const sortedDiaries = getSortedDiaries();
            if (period === 'all') return sortedDiaries;

            const now = new Date();
            if (period === 'month') {
                const year = now.getFullYear();
                const month = String(now.getMonth() + 1).padStart(2, '0');
                const key = `${year}-${month}`;
                return sortedDiaries.filter(d => d.date && d.date.startsWith(key));
            }

            const days = Number(period);
            const end = new Date(now.getFullYear(), now.getMonth(), now.getDate());
            const start = new Date(end);
            start.setDate(start.getDate() - (days - 1));
            const startKey = `${start.getFullYear()}-${String(start.getMonth()+1).padStart(2,'0')}-${String(start.getDate()).padStart(2,'0')}`;
            const endKey = `${end.getFullYear()}-${String(end.getMonth()+1).padStart(2,'0')}-${String(end.getDate()).padStart(2,'0')}`;
            // キャッシュが新しい→古い順なので、filterだけで順序を維持できる。
            return sortedDiaries.filter(d => d.date && d.date >= startKey && d.date <= endKey);
        }

        function updateMoodChartLayout(periodDiaries) {
            const chartScroll = document.getElementById('mood-chart-scroll');
            const chartInner = document.getElementById('mood-chart-inner');
            if (!chartScroll || !chartInner) return;

            const period = config.chartPeriod || 'month';
            const isLineChart = config.chartType === 'line';
            const isBarChart = config.chartType === 'bar';
            const isSevenDays = period === '7';

            // 折れ線グラフと棒グラフは統計画面の横幅に合わせて表示する。
            chartScroll.classList.toggle('line-chart-scroll', isLineChart && !isSevenDays);
            chartScroll.classList.toggle('stats-period-7', isLineChart && isSevenDays);
            chartScroll.classList.toggle('stats-period-wide', isLineChart && !isSevenDays);
            chartScroll.classList.toggle('stats-bar-chart', isBarChart);

            if (isLineChart || isBarChart) {
                // 折れ線グラフは、過去1週間もそれ以外の期間も7件分を基準に表示。
                // 8件目以降は横スクロールで確認できる。
                // 棒グラフや円グラフのサイズ指定には触れない。
                if (isLineChart) {
                    const viewportWidth = chartScroll.clientWidth
                        || chartScroll.parentElement?.clientWidth
                        || window.innerWidth;
                    const pointCount = periodDiaries.length;
                    const lineWidth = isSevenDays
                        ? viewportWidth
                        : viewportWidth * Math.max(1, pointCount / 7);
                    chartInner.style.setProperty('--line-chart-width', `${lineWidth}px`);
                    chartInner.style.width = `${lineWidth}px`;
                    chartInner.style.minWidth = `${lineWidth}px`;
                    chartInner.style.maxWidth = 'none';
                    chartScroll.scrollLeft = 0;
                } else {
                    chartInner.style.width = '100%';
                    chartInner.style.minWidth = '0';
                    chartInner.style.maxWidth = '100%';
                }
                chartInner.style.height = isLineChart
                ? '370px'
                : (window.innerWidth <= 600 ? 'clamp(330px, 52vh, 460px)' : 'clamp(360px, 58vh, 520px)');
                chartInner.style.marginLeft = '';
                chartInner.style.marginRight = '';
            } else if (config.chartType === 'doughnut' && window.innerWidth > 600) {
                // PCの円グラフは横長の描画領域に引き伸ばさず、
                // キャンバス自体を正方形にして完全な円として表示する。
                chartInner.style.width = '320px';
                chartInner.style.minWidth = '320px';
                chartInner.style.maxWidth = '320px';
                chartInner.style.height = '320px';
                chartInner.style.marginLeft = 'auto';
                chartInner.style.marginRight = 'auto';
            } else {
                chartInner.style.width = '100%';
                chartInner.style.minWidth = '0';
                chartInner.style.maxWidth = '100%';
                chartInner.style.height = '310px';
                chartInner.style.marginLeft = '';
                chartInner.style.marginRight = '';
            }
        }

        function renderMoodChart() {
    document.querySelectorAll('.chart-btn[onclick*="setChartType"]').forEach(b => {
        const match = b.getAttribute('onclick').match(/setChartType\('([^']+)'/);
        b.classList.toggle('active', !!match && match[1] === (config.chartType || 'doughnut'));
    });
    const canvas = document.getElementById('moodChart');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const period = config.chartPeriod || 'month';
    const periodDiaries = getChartPeriodDiaries();

    // 折れ線グラフでは集計値を使わないため、不要な全件ループを行わない。
    let moodCounts = null;
    if (config.chartType !== 'line') {
        moodCounts = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
        periodDiaries.forEach(d => {
            if (moodCounts[d.mood] !== undefined) moodCounts[d.mood]++;
        });
    }

    updateMoodChartLayout(periodDiaries);

    let chartData;
    if (config.chartType === 'line') {
        chartData = {
            // getChartPeriodDiaries() は新しい→古い順。
            // その順序をそのまま描画データに渡し、左→右を未来→今日→過去にする。
            labels: periodDiaries.map(d => d.date),
            datasets: [{
                label: '感情推移',
                data: periodDiaries.map(d => d.mood),
                borderColor: '#ffca28',
                backgroundColor: 'rgba(255, 202, 40, 0.2)',
                fill: true,
                tension: 0.3,
                pointRadius: 6,
                pointHoverRadius: 9,
                pointHitRadius: 14,
                borderWidth: 2
            }]
        };
    } else {
        chartData = {
            labels: ['😭 最悪', '😡 怒り', '😐 普通', '😊 良好', '🤩 最高'],
            datasets: [{
                data: [moodCounts[1], moodCounts[2], moodCounts[3], moodCounts[4], moodCounts[5]],
                backgroundColor: ['#a2d2ff', '#ff8a80', '#c8e6c9', '#ffb7c5', '#ffd700']
            }]
        };
    }

    const chartOptions = {
        responsive: true,
        maintainAspectRatio: false,
        // 折れ線のアニメーションは既存の動きを維持しつつ、
        // データ点の開始だけを左→右へ少しずつずらす。最大180msで頭打ちにして負荷と待ち時間を抑える。
        ...(config.chartType === 'line' ? {
            animation: {
                delay: context => (
                    context.type === 'data'
                        ? Math.min(context.dataIndex * 15, 180)
                        : 0
                )
            }
        } : {}),
        // 棒グラフは外枠の高さを円グラフと同じ330pxに保ったまま、
        // 描画領域を圧迫する余白を減らして棒そのものを縦に長く見せる。
        ...(config.chartType === 'bar' ? {
            layout: { padding: { top: 2, bottom: 0, left: 0, right: 0 } }
        } : {}),
        plugins: {
            legend: {
                display: config.chartType !== 'line',
                position: 'bottom',
                labels: {
                    boxWidth: 8,
                    padding: config.chartType === 'bar' ? 2 : 6,
                    font: { size: 9 },
                    usePointStyle: false
                }
            }
        },
        scales: config.chartType === 'line'
            ? {
                x: {
                    offset: false,
                    ticks: {
                        autoSkip: true,
                        maxTicksLimit: period === '7' ? 7 : 15,
                        maxRotation: 0,
                        minRotation: 0,
                        // 軸ラベルは短い日付にして、長い期間でも画面端からはみ出さないようにする。
                        callback: function(value) {
                            const rawDate = this.getLabelForValue(value);
                            const match = String(rawDate).match(/^\d{4}-(\d{2})-(\d{2})$/);
                            return match ? `${match[1]}/${match[2]}` : rawDate;
                        }
                    }
                },
                y: {
                    // 最上段・最下段のドットが画面端に触れないよう上下に余白を確保。
                    min: 0.65,
                    max: 5.35,
                    ticks: {
                        stepSize: 1,
                        callback: v => {
                            const labels = {1: '😭', 2: '😡', 3: '😐', 4: '😊', 5: '🤩'};
                            return labels[v] || '';
                        }
                    }
                }
            }
            : (config.chartType === 'bar'
                ? { y: { beginAtZero: true, ticks: { stepSize: 1 } } }
                : {})
    };

    // 同じデータ・設定のグラフは再描画せず、ホーム再訪時のChart.js更新負荷を抑える。
    const chartRenderSignature = JSON.stringify({
        type: config.chartType,
        period,
        data: chartData,
        options: chartOptions
    });
    if (window.myChart && window.myChart.config.type === config.chartType &&
        window.__dejichoMoodChartSignature === chartRenderSignature) {
        updateChartPeriodSummary(period, periodDiaries.length);
        return;
    }

    // 期間変更・データ変更では既存Chartを更新して、毎回destroy→newする重い処理を避ける。
    // グラフ種類を変更した場合だけ再生成する。
    if (window.myChart && window.myChart.config.type === config.chartType) {
        window.myChart.data = chartData;
        window.myChart.options = chartOptions;
        window.myChart.update();
    } else {
        if (window.myChart) {
            window.myChart.destroy();
            window.myChart = null;
        }

        window.myChart = new Chart(ctx, {
            type: config.chartType,
            data: chartData,
            options: chartOptions
        });
    }
    window.__dejichoMoodChartSignature = chartRenderSignature;

    updateChartPeriodSummary(period, periodDiaries.length);
}

let statsChartResizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(statsChartResizeTimer);
    statsChartResizeTimer = setTimeout(() => {
        if (document.getElementById('view-stats')?.style.display !== 'none' && window.myChart) {
            // リサイズ時はChart.jsを破棄・再生成せず、レイアウトだけ更新してサイズを再計算する。
            updateMoodChartLayout(getChartPeriodDiaries());
            window.myChart.resize();
        }
    }, 120);
});


/* 日記一覧検索用の文字正規化
   ・ひらがな ⇔ カタカナ
   ・半角/全角英数字
   ・英字の大文字/小文字
   ・全角スペース等
   を同一視する。 */
function normalizeSearchText(value) {
    return String(value ?? '')
        .normalize('NFKC')
        .toLowerCase()
        .replace(/[\u3041-\u3096]/g, ch =>
            String.fromCharCode(ch.charCodeAt(0) + 0x60)
        )
        .replace(/\s+/g, ' ')
        .trim();
}

// 保存済みの検索用文字列は使わず、日記本文HTML内の全テキストノードを検索対象にする。
// 正規表現でタグを除去すると「A < B > C」のような本文まで欠落するため、DOMとして解析する。
function diaryContentToSearchText(value) {
    const source = String(value ?? '');
    if (!source) return '';

    const template = document.createElement('template');
    template.innerHTML = source;

    // 本文として表示されない要素は検索対象から除外する。
    template.content.querySelectorAll('script, style, template, noscript').forEach(node => node.remove());

    const blockTags = new Set([
        'ADDRESS', 'ARTICLE', 'ASIDE', 'BLOCKQUOTE', 'DD', 'DIV', 'DL', 'DT',
        'FIELDSET', 'FIGCAPTION', 'FIGURE', 'FOOTER', 'FORM', 'H1', 'H2', 'H3',
        'H4', 'H5', 'H6', 'HEADER', 'HR', 'LI', 'MAIN', 'NAV', 'OL', 'P',
        'SECTION', 'TABLE', 'TBODY', 'TD', 'TFOOT', 'TH', 'THEAD', 'TR', 'UL'
    ]);

    const collectText = node => {
        if (node.nodeType === Node.TEXT_NODE) return node.nodeValue || '';
        if (node.nodeType !== Node.ELEMENT_NODE && node.nodeType !== Node.DOCUMENT_FRAGMENT_NODE) return '';
        if (node.nodeType === Node.ELEMENT_NODE && node.tagName === 'BR') return ' ';

        const isBlock = node.nodeType === Node.ELEMENT_NODE && blockTags.has(node.tagName);
        const content = Array.from(node.childNodes, collectText).join('');
        return isBlock ? ` ${content} ` : content;
    };

    return collectText(template.content).replace(/\s+/g, ' ').trim();
}

function getDiarySearchableText(diary) {
    return normalizeSearchText([
        diary?.title ?? '',
        Array.isArray(diary?.tags) ? diary.tags.join(' ') : '',
        diaryContentToSearchText(diary?.content ?? '')
    ].join(' '));
}

function escapeHTML(value) {
    return String(value ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/\"/g, '&quot;')
        .replace(/'/g, '&#39;');
}


// ユーザー入力・バックアップ由来のHTMLを、表示前に許可リスト方式で無害化する。
// contenteditable の基本的な書式は維持し、スクリプト・イベント属性・危険なURLを除去する。
function getSafeImageSource(value) {
    const src = String(value ?? '').trim();
    if (!src || src.length > 20000000) return '';
    if (/^data:image\/(?:png|jpeg|jpg|gif|webp);base64,[a-z0-9+/=]+$/i.test(src)) return src;
    try {
        const parsed = new URL(src, location.href);
        return (parsed.protocol === 'https:' || parsed.protocol === 'http:') ? parsed.href : '';
    } catch (_) {
        return '';
    }
}

function sanitizeRichHtml(value) {
    const template = document.createElement('template');
    template.innerHTML = String(value ?? '');
    const allowedTags = new Set([
        'A','B','STRONG','I','EM','U','S','STRIKE','BR','DIV','P','UL','OL','LI',
        'BLOCKQUOTE','SPAN','IMG','H1','H2','H3','H4','H5','H6','PRE','CODE',
        'SUB','SUP','MARK','HR','TABLE','THEAD','TBODY','TFOOT','TR','TH','TD'
    ]);
    const blockedTags = new Set([
        'SCRIPT','STYLE','IFRAME','FRAME','FRAMESET','OBJECT','EMBED','APPLET',
        'SVG','MATH','FORM','INPUT','BUTTON','TEXTAREA','SELECT','OPTION',
        'VIDEO','AUDIO','SOURCE','TRACK','LINK','META','BASE','TEMPLATE'
    ]);

    const safeStyleValue = (property, rawValue) => {
        const v = String(rawValue || '').trim();
        if (!v || /url\s*\(|expression\s*\(|javascript:|\\|[<>]/i.test(v)) return '';
        if (property === 'font-weight') return /^(normal|bold|[1-9]00)$/i.test(v) ? v : '';
        if (property === 'font-style') return /^(normal|italic|oblique)$/i.test(v) ? v : '';
        if (property === 'text-decoration') return /^(none|underline|line-through|overline)(\s+(underline|line-through|overline))*$/i.test(v) ? v : '';
        if (property === 'color' || property === 'background-color') {
            return /^(#[0-9a-f]{3,8}|[a-z]{1,20}|rgba?\([0-9.% ,]+\)|hsla?\([0-9.% ,]+\))$/i.test(v) ? v : '';
        }
        return '';
    };

    const cleanChildren = parent => {
        Array.from(parent.childNodes).forEach(node => {
            if (node.nodeType === Node.COMMENT_NODE) {
                node.remove();
                return;
            }
            if (node.nodeType !== Node.ELEMENT_NODE) return;
            const tag = node.tagName;
            if (blockedTags.has(tag)) {
                node.remove();
                return;
            }
            cleanChildren(node);
            if (!allowedTags.has(tag)) {
                node.replaceWith(...Array.from(node.childNodes));
                return;
            }

            const originalAttributes = Array.from(node.attributes);
            originalAttributes.forEach(attr => node.removeAttribute(attr.name));

            if (tag === 'A') {
                const hrefAttr = originalAttributes.find(a => a.name.toLowerCase() === 'href');
                const titleAttr = originalAttributes.find(a => a.name.toLowerCase() === 'title');
                if (hrefAttr) {
                    const raw = hrefAttr.value.trim();
                    try {
                        const parsed = new URL(raw, location.href);
                        if (['http:', 'https:', 'mailto:'].includes(parsed.protocol)) {
                            node.setAttribute('href', parsed.href);
                            node.setAttribute('target', '_blank');
                            node.setAttribute('rel', 'noopener noreferrer');
                        }
                    } catch (_) {}
                }
                if (titleAttr) node.setAttribute('title', titleAttr.value.slice(0, 300));
            } else if (tag === 'IMG') {
                const srcAttr = originalAttributes.find(a => a.name.toLowerCase() === 'src');
                const altAttr = originalAttributes.find(a => a.name.toLowerCase() === 'alt');
                const safeSrc = srcAttr ? getSafeImageSource(srcAttr.value) : '';
                if (!safeSrc) {
                    node.remove();
                    return;
                }
                node.setAttribute('src', safeSrc);
                node.setAttribute('loading', 'lazy');
                node.setAttribute('referrerpolicy', 'no-referrer');
                if (altAttr) node.setAttribute('alt', altAttr.value.slice(0, 500));
                ['width','height'].forEach(name => {
                    const attr = originalAttributes.find(a => a.name.toLowerCase() === name);
                    if (attr && /^\d{1,4}$/.test(attr.value)) node.setAttribute(name, String(Math.min(2000, Number(attr.value))));
                });
            } else if (tag === 'SPAN') {
                const styleAttr = originalAttributes.find(a => a.name.toLowerCase() === 'style');
                if (styleAttr) {
                    const safeDeclarations = [];
                    styleAttr.value.split(';').forEach(declaration => {
                        const colon = declaration.indexOf(':');
                        if (colon < 1) return;
                        const property = declaration.slice(0, colon).trim().toLowerCase();
                        if (!['color','background-color','font-weight','font-style','text-decoration'].includes(property)) return;
                        const safeValue = safeStyleValue(property, declaration.slice(colon + 1));
                        if (safeValue) safeDeclarations.push(`${property}:${safeValue}`);
                    });
                    if (safeDeclarations.length) node.setAttribute('style', safeDeclarations.join(';'));
                }
            }
        });
    };

    cleanChildren(template.content);
    return template.innerHTML;
}


// 日記本文のプレビュー用に、HTML上の改行・段落境界を表示用テキストへ反映する。
// 正規表現でタグを削ると本文中の「<」「>」まで誤認するため、DOMとして解析する。
function diaryPreviewText(value) {
    const source = String(value ?? '');
    if (!source) return '';

    const template = document.createElement('template');
    template.innerHTML = source;
    template.content.querySelectorAll('script, style, template, noscript').forEach(node => node.remove());

    const blockTags = new Set([
        'ADDRESS', 'ARTICLE', 'ASIDE', 'BLOCKQUOTE', 'DD', 'DIV', 'DL', 'DT',
        'FIELDSET', 'FIGCAPTION', 'FIGURE', 'FOOTER', 'FORM', 'H1', 'H2', 'H3',
        'H4', 'H5', 'H6', 'HEADER', 'HR', 'LI', 'MAIN', 'NAV', 'OL', 'P',
        'SECTION', 'TABLE', 'TBODY', 'TD', 'TFOOT', 'TH', 'THEAD', 'TR', 'UL'
    ]);

    const collectText = node => {
        if (node.nodeType === Node.TEXT_NODE) return node.nodeValue || '';
        if (node.nodeType !== Node.ELEMENT_NODE && node.nodeType !== Node.DOCUMENT_FRAGMENT_NODE) return '';
        if (node.nodeType === Node.ELEMENT_NODE && node.tagName === 'BR') return '\n';

        const content = Array.from(node.childNodes, collectText).join('');
        return node.nodeType === Node.ELEMENT_NODE && blockTags.has(node.tagName)
            ? `${content}\n`
            : content;
    };

    return collectText(template.content)
        .replace(/\r\n?/g, '\n')
        .replace(/\n{3,}/g, '\n\n')
        .trim();
}

// 日記一覧専用：本文HTMLの明示的な改行（<br>・段落/ブロック境界）を
// 実際の<br>としてプレビューへ出力する。文字列は必ずHTMLエスケープする。
function diaryPreviewHtml(value) {
    const source = String(value ?? '');
    if (!source) return '';

    const template = document.createElement('template');
    template.innerHTML = source;
    template.content.querySelectorAll('script, style, template, noscript').forEach(node => node.remove());

    const blockTags = new Set([
        'ADDRESS', 'ARTICLE', 'ASIDE', 'BLOCKQUOTE', 'DD', 'DIV', 'DL', 'DT',
        'FIELDSET', 'FIGCAPTION', 'FIGURE', 'FOOTER', 'FORM', 'H1', 'H2', 'H3',
        'H4', 'H5', 'H6', 'HEADER', 'HR', 'LI', 'MAIN', 'NAV', 'OL', 'P',
        'SECTION', 'TABLE', 'TBODY', 'TD', 'TFOOT', 'TH', 'THEAD', 'TR', 'UL'
    ]);

    const parts = [];
    const addBreak = () => {
        if (parts.length && parts[parts.length - 1] !== '<br>') parts.push('<br>');
    };
    const walk = node => {
        if (node.nodeType === Node.TEXT_NODE) {
            parts.push(escapeHTML(node.nodeValue || ''));
            return;
        }
        if (node.nodeType !== Node.ELEMENT_NODE && node.nodeType !== Node.DOCUMENT_FRAGMENT_NODE) return;
        if (node.nodeType === Node.ELEMENT_NODE) {
            if (node.tagName === 'BR') {
                addBreak();
                return;
            }
            if (['SCRIPT', 'STYLE', 'TEMPLATE', 'NOSCRIPT'].includes(node.tagName)) return;
            const isBlock = blockTags.has(node.tagName);
            if (isBlock) addBreak();
            Array.from(node.childNodes).forEach(walk);
            if (isBlock) addBreak();
            return;
        }
        Array.from(node.childNodes).forEach(walk);
    };

    walk(template.content);
    while (parts[0] === '<br>') parts.shift();
    while (parts[parts.length - 1] === '<br>') parts.pop();
    return parts.join('');
}

function renderDiaryList() {
    const search = normalizeSearchText(document.getElementById('search-input').value);
    const searchDate = document.getElementById('search-date-input').value;

    let filtered = diaries.filter(d => {
        if (searchDate && !String(d.date || '').startsWith(searchDate)) return false;
        if (activeMoodFilter !== null && d.mood !== activeMoodFilter) return false;

        if (search) {
            // タイトル・タグ・本文を、保存済み検索用データではなく日記データから直接検索する。
            return getDiarySearchableText(d).includes(search);
        }
        return true;
    });

    if (diarySortOrder === 'latestViewed') {
        filtered.sort((a, b) => (b.lastViewed || 0) - (a.lastViewed || 0));
    } else if (diarySortOrder === 'new') {
        filtered.sort((a, b) => b.date.localeCompare(a.date));
    } else if (diarySortOrder === 'titleAsc') {
        const collator = new Intl.Collator('ja', { numeric: true, sensitivity: 'base' });
        filtered.sort((a, b) => collator.compare(String(a.title ?? '無題'), String(b.title ?? '無題')));
    } else {
        filtered.sort((a, b) => a.date.localeCompare(b.date));
    }

    
    
    const diaryControls = document.getElementById('diary-controls');
    const diaryPaginationArea = document.getElementById('diary-pagination-area');
    const diaryPaginationTopArea = document.getElementById('diary-pagination-top-area');

    const diarySortSelect = document.getElementById('diary-sort');

    if (diarySortSelect) diarySortSelect.style.display = ((diaries && diaries.length > 0) ? '' : 'none');

    if (diaries.length === 0) {
        document.getElementById('all-diaries-list').innerHTML =
            '<p style="opacity:0.6; text-align:center; padding:40px 20px;">まだ日記が保存されていません</p>';
        document.getElementById('diary-total-count').textContent = ' 0 件の日記';
        // 件数表示は日記が0件でも常に見せ、並び替えなどの操作だけを隠す。
        if (diaryControls) diaryControls.style.display = 'flex';
        if (diarySortSelect) diarySortSelect.style.display = 'none';
        if (diaryPaginationArea) diaryPaginationArea.style.display = 'none';
        if (diaryPaginationTopArea) diaryPaginationTopArea.style.display = 'none';
        return;
    }

    if (diaryControls) diaryControls.style.display = 'flex';

    
    if (diaryPaginationArea) {
        diaryPaginationArea.style.display = filtered.length <= DIARY_PAGE_SIZE ? 'none' : 'flex';
    }

    const totalPages = Math.max(1, Math.ceil(filtered.length / DIARY_PAGE_SIZE));
    if (diaryPage > totalPages) diaryPage = totalPages;

    const start = (diaryPage - 1) * DIARY_PAGE_SIZE;
    const visible = filtered.slice(start, start + DIARY_PAGE_SIZE);

    
    if (diaryPaginationTopArea) {
        const showTopPagination = totalPages > 1 && visible.length >= 7;
        diaryPaginationTopArea.style.display = showTopPagination ? 'flex' : 'none';
    }

    document.getElementById('all-diaries-list').innerHTML =
        visible.map(d => {
            const title = String(d.title ?? '無題');
            const date = String(d.date ?? '');
            const content = String(d.content ?? '');
            const tags = Array.isArray(d.tags) ? d.tags : [];
            const previewHtml = diaryPreviewHtml(content);

            return `
            <div class="card diary-item" onclick="saveDiaryListScroll(); openViewer(${d.id})">
                <div style="display:flex; justify-content:space-between;">
                    <span class="diary-date">${escapeHTML(date)}</span>
                    <span>${['','😭','😡','😐','😊','🤩'][d.mood] || ''}</span>
                </div>
                <div class="diary-title">${escapeHTML(title)}</div>
                <div class="diary-preview">${previewHtml}</div>
                <div style="margin-top:5px;">${tags.map(t=>`<span class="tag-badge">${escapeHTML(t)}</span>`).join('')}</div>
            </div>
            `;
        }).join('');

    document.getElementById('diary-total-count').textContent =
    ` ${filtered.length} 件の日記`;

document.getElementById('diary-page-info').innerText =
    `${diaryPage} / ${totalPages}`;

updatePaginationButtons(
    'diary-prev-btn',
    'diary-next-btn',
    diaryPage,
    totalPages
);

const diaryPageInfoTop = document.getElementById('diary-page-info-top');
if (diaryPageInfoTop) {
    diaryPageInfoTop.innerText = `${diaryPage} / ${totalPages}`;
}

updatePaginationButtons(
    'diary-prev-top-btn',
    'diary-next-top-btn',
    diaryPage,
    totalPages
);}
async function toggleBookmark(id, event) {
    if (event) {
        event.stopPropagation();
        event.preventDefault();
    }

    const diary = diaries.find(d => String(d.id) === String(id));
    if (!diary) return;

    const bookmarkCountBefore = (Array.isArray(diaries) ? diaries : []).filter(item => item && item.bookmarked).length;
    diary.bookmarked = !diary.bookmarked;
    await saveDataToDB('diaries', diary);
    const bookmarkCountAfter = (Array.isArray(diaries) ? diaries : []).filter(item => item && item.bookmarked).length;
    // 9件以下から10件以上になった瞬間に、解放のお知らせをポップアップ表示する。
    if (bookmarkCountBefore < 5 && bookmarkCountAfter >= 5) {
        window.alert('【機能追加のお知らせ！】\nブックマークが合計5件に達しました！\n 日記の編集画面において「オリジナルテンプレート作成」が解放されました！📋️\nさっそく「日記を書く」から確認しましょう！');
    }
    diaryMap.set(diary.id, diary);
    invalidateCaches();
    renderCustomDiaryTemplates();
    if (!isOriginalTemplateUnlocked()) closeCustomTemplateManager();

    if (document.getElementById('view-bookmarks')?.classList.contains('active')) {
        renderBookmarkList();
    }

    if (String(window.currentViewerDiaryId) === String(diary.id)) {
        const btn = document.getElementById('viewer-bookmark-btn');
        if (btn) {
            btn.classList.toggle('is-bookmarked', !!diary.bookmarked);
            btn.setAttribute('aria-pressed', diary.bookmarked ? 'true' : 'false');
            btn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1z"></path></svg>`;
            btn.setAttribute('aria-label', diary.bookmarked ? 'ブックマークを解除' : 'ブックマークに追加');
            btn.setAttribute('title', diary.bookmarked ? 'ブックマークを解除' : 'ブックマークに追加');
            createIcons();
        }
    }

    if (document.getElementById('view-diaries')?.classList.contains('active')) {
        renderDiaryList();
    }
}

function toggleCurrentViewerBookmark(event) {
    if (event) event.stopPropagation();
    const id = window.currentViewerDiaryId;
    if (id == null) return;
    toggleBookmark(id, event);
}



/* ===== 日記一覧・ブックマーク一覧 共通処理 ===== */
function sortDiaryLikeItems(items, order) {
    const list = Array.isArray(items) ? items.slice() : [];
    if (order === 'latestViewed') {
        return list.sort((a, b) => (Number(b?.lastViewed) || 0) - (Number(a?.lastViewed) || 0));
    }
    if (order === 'titleAsc') {
        const collator = new Intl.Collator('ja', { numeric: true, sensitivity: 'base' });
        return list.sort((a, b) => collator.compare(String(a?.title ?? '無題'), String(b?.title ?? '無題')));
    }
    if (order === 'old') {
        return list.sort((a, b) => String(a?.date || '').localeCompare(String(b?.date || '')));
    }
    return list.sort((a, b) => String(b?.date || '').localeCompare(String(a?.date || '')));
}

function renderCommonPagination({
    pagination,
    pageInfo,
    prevBtn,
    nextBtn,
    page,
    totalPages,
    totalItems,
    pageSize
}) {
    if (pagination) {
        pagination.style.display = totalItems > pageSize ? 'flex' : 'none';
    }
    if (pageInfo) {
        pageInfo.innerText = `${page} / ${totalPages}`;
    }
    updatePaginationButtons(prevBtn, nextBtn, page, totalPages);
}

function getCommonPage(items, page, pageSize) {
    const totalPages = Math.max(1, Math.ceil(items.length / pageSize));
    const safePage = Math.min(Math.max(1, page), totalPages);
    const start = (safePage - 1) * pageSize;
    return {
        items: items.slice(start, start + pageSize),
        page: safePage,
        totalPages
    };
}

function openBookmarkPage() {
    bookmarkPage = 1;
    lastTabId = 'bookmarks';
    switchTab('bookmarks');
    const sortSelect = document.getElementById('bookmark-sort');
    if (sortSelect) sortSelect.value = bookmarkSortOrder || 'new';
    renderBookmarkList();
}

function renderBookmarkList() {
    const container = document.getElementById('bookmark-list');
    const countEl = document.getElementById('bookmark-total-count');
    const pagination = document.getElementById('bookmark-pagination-area');
    const topPagination = document.getElementById('bookmark-pagination-top');
    const controls = document.getElementById('bookmark-controls');
    const sortSelect = document.getElementById('bookmark-sort');

    if (!container) return;

    const bookmarked = sortDiaryLikeItems(
        (Array.isArray(diaries) ? diaries : []).filter(d => !!d && !!d.bookmarked),
        bookmarkSortOrder
    );

    if (countEl) countEl.textContent = ` ${bookmarked.length} 件のブックマーク`;

    // ブックマークが0件のときは並び替えを非表示。
    // 1件以上になったら再び表示する。
    if (sortSelect) {
        sortSelect.style.display = bookmarked.length > 0 ? '' : 'none';
        sortSelect.value = bookmarkSortOrder || 'new';
    }

    if (bookmarked.length === 0) {
        if (controls) controls.style.display = 'flex';
        container.innerHTML = '<p style="opacity:0.6; text-align:center; padding:40px 20px;">まだブックマークが追加されていません</p>';
        if (pagination) pagination.style.display = 'none';
        if (topPagination) topPagination.style.display = 'none';
        return;
    }

    if (controls) controls.style.display = 'flex';

    const bookmarkPageData = getCommonPage(bookmarked, bookmarkPage, BOOKMARK_PAGE_SIZE);
    bookmarkPage = bookmarkPageData.page;
    const totalPages = bookmarkPageData.totalPages;
    const visible = bookmarkPageData.items;

    container.innerHTML = visible.map(d => {
        const title = String(d.title ?? '無題');
        const date = String(d.date ?? '');
        const content = String(d.content ?? '');
        const tags = Array.isArray(d.tags) ? d.tags : [];
        const plain = diaryPreviewText(content).trim();

        return `
        <div class="card diary-item bookmark-diary-item" onclick="openViewer(${d.id})" style="height:auto !important; min-height:0 !important; max-height:none !important; padding:12px 16px 10px !important; margin-bottom:16px !important; box-sizing:border-box;">
            <div style="display:flex; justify-content:space-between; align-items:center; height:30px;">
                <span class="diary-date">${escapeHTML(date)}</span>
                <span class="bookmark-card-mark" aria-label="ブックマーク済み"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1z"></path></svg></span>
            </div>
            <div class="diary-title">${escapeHTML(title)}</div>
            <div class="diary-preview">${escapeHTML(plain)}</div>
            <div style="margin-top:5px;">${tags.map(t => `<span class="tag-badge">${escapeHTML(t)}</span>`).join('')}</div>
        </div>`;
    }).join('');

    if (sortSelect) sortSelect.value = bookmarkSortOrder || 'new';

    // 下部ページネーションは従来どおり、30件を超えると表示。
    renderCommonPagination({
        pagination,
        pageInfo: document.getElementById('bookmark-page-info'),
        prevBtn: 'bookmark-prev-btn',
        nextBtn: 'bookmark-next-btn',
        page: bookmarkPage,
        totalPages,
        totalItems: bookmarked.length,
        pageSize: BOOKMARK_PAGE_SIZE
    });

    // 上部ページネーション：
    // 1ページ目は30件を超えた場合、2ページ目以降はそのページの日記が7件以上ある場合に表示。
    const topVisible = bookmarkPage === 1
        ? bookmarked.length > BOOKMARK_PAGE_SIZE
        : visible.length >= 7;

    if (topPagination) {
        topPagination.style.display = topVisible ? 'flex' : 'none';
    }

    if (topVisible) {
        renderCommonPagination({
            pagination: topPagination,
            pageInfo: document.getElementById('bookmark-top-page-info'),
            prevBtn: 'bookmark-top-prev-btn',
            nextBtn: 'bookmark-top-next-btn',
            page: bookmarkPage,
            totalPages,
            totalItems: bookmarked.length,
            pageSize: BOOKMARK_PAGE_SIZE
        });
    }

    createIcons();
}

function nextBookmarkPage() {
    const total = Math.max(1, Math.ceil(diaries.filter(d => !!d.bookmarked).length / BOOKMARK_PAGE_SIZE));
    if (bookmarkPage < total) bookmarkPage++;
    renderBookmarkList();
}

function prevBookmarkPage() {
    if (bookmarkPage > 1) bookmarkPage--;
    renderBookmarkList();
}

function changeBookmarkSort(order) {
    bookmarkSortOrder = order;
    bookmarkPage = 1;
    renderBookmarkList();
}

        function nextDiaryPage() {
    diaryPage++;

    viewStateSet(
        'savedDiaryPage',
        diaryPage
    );

    renderDiaryList();
}

function prevDiaryPage() {

    if (diaryPage > 1) {
        diaryPage--;

        viewStateSet(
            'savedDiaryPage',
            diaryPage
        );
    }

    renderDiaryList();
}

function changeDiarySort(order) {
    diarySortOrder = order;
    diaryPage = 1;
    viewStateSet('savedDiaryPage', '1');
    renderDiaryList();
}

function filterBySpecificDate(date) {
    diaryPage = 1;
    viewStateSet('savedDiaryPage', '1');
    renderDiaryList();
}

        async function renderCalendar() {
            // カレンダー閲覧時に予定データを削除・更新しない。
            // 既存の感情ヒートマップと同じテーマ別カラーをカレンダーでも参照する。
            const calendarMoodColors = {};
            for (let mood = 0; mood <= 5; mood++) {
                const sample = document.createElement('div');
                sample.className = `heatmap-cell cell-${mood}`;
                sample.style.position = 'absolute';
                sample.style.visibility = 'hidden';
                document.body.appendChild(sample);
                calendarMoodColors[mood] = getComputedStyle(sample).backgroundColor;
                sample.remove();
            }
            const year = calendarDate.getFullYear(); const month = calendarDate.getMonth();
            document.getElementById('calendar-month-year').innerText = `${year}年${month + 1}月`;
            const firstDay = new Date(year, month, 1).getDay(); const daysInMonth = new Date(year, month + 1, 0).getDate();
            const body = document.getElementById('calendar-body'); body.innerHTML = '';
            for (let i = 0; i < firstDay; i++) body.innerHTML += '<div></div>';
            for (let day = 1; day <= daysInMonth; day++) {
                const dateStr = `${year}-${String(month+1).padStart(2,'0')}-${String(day).padStart(2,'0')}`;
                const diaryEntries = diaryDateMap.get(dateStr);
const hasDiary = !!(diaryEntries && diaryEntries.length > 0);
const mood = hasDiary ? Number(diaryEntries[0].mood) : null;
const moodClass = hasDiary ? `cell-${mood}` : '';
const baseMoodColor = hasDiary ? (calendarMoodColors[mood] || calendarMoodColors[0]) : '';
const moodColor = hasDiary && document.body.getAttribute('data-theme') === 'legend'
    ? `color-mix(in srgb, ${baseMoodColor} 85%, #000 15%)`
    : baseMoodColor;
const hasSchedule = scheduleDateMap.has(dateStr);
const isToday = dateStr === getLocalDateString(new Date());

body.innerHTML += `
<div class="calendar-day
    ${hasDiary ? 'has-diary' : ''}
    ${moodClass}
    ${isToday ? 'calendar-day-today' : ''}
    ${hasSchedule ? 'has-schedule' : ''}"
style="${hasDiary ? `--calendar-mood-color: ${moodColor};` : ''}"
onclick="showCalendarEntries('${dateStr}')">
    ${day}
</div>`;
            }
        }

        function changeMonth(offset) {
    calendarDate.setDate(1); 
    calendarDate.setMonth(calendarDate.getMonth() + offset);
    renderCalendar();
}
        function gotoCalendarMonth(val) { if(!val) return; const [year, month] = val.split('-'); calendarDate = new Date(year, parseInt(month)-1, 1); renderCalendar(); }

        function clearCalendarSelection() {
    document.querySelectorAll('#view-calendar .calendar-day.calendar-day-selected').forEach(el => {
        el.classList.remove('calendar-day-selected');
        // タッチ端末では :hover がタップ後も残ることがあるため、解除直後の残留色を抑止する。
        el.classList.add('calendar-selection-cleared');
    });

    const selectedEntries = document.getElementById('selected-day-entries');
    if (!selectedEntries || !selectedEntries.innerHTML.trim()) return;

    selectedEntries.classList.remove('calendar-selection-fade-in');
    selectedEntries.classList.add('calendar-selection-fade-out');
    const finishFadeOut = () => {
        selectedEntries.innerHTML = '';
        selectedEntries.classList.remove('calendar-selection-fade-out');
        selectedEntries.removeEventListener('transitionend', onFadeEnd);
    };
    const onFadeEnd = event => {
        if (event.target === selectedEntries && event.propertyName === 'opacity') finishFadeOut();
    };
    selectedEntries.addEventListener('transitionend', onFadeEnd);
    // transitionendが発生しない環境でも内容を確実に片付ける。
    setTimeout(finishFadeOut, 220);
}

        function showCalendarEntries(date) {
    const clickedDay = Array.from(document.querySelectorAll('#view-calendar .calendar-day')).find(el =>
        el.getAttribute('onclick') === `showCalendarEntries('${date}')`
    );

    // 選択中の日付をもう一度タップしたら選択解除する。
    if (clickedDay && clickedDay.classList.contains('calendar-day-selected')) {
        clearCalendarSelection();
        return;
    }

    // 新しい日付を選ぶときは、解除時に付けた残留ホバー抑止クラスを外す。
    document.querySelectorAll('#view-calendar .calendar-day.calendar-selection-cleared').forEach(el => {
        el.classList.remove('calendar-selection-cleared');
    });

    // 別の日付を選んだ場合は、以前の選択を解除して新しい日付を選択する。
    document.querySelectorAll('#view-calendar .calendar-day.calendar-day-selected').forEach(el => {
        el.classList.remove('calendar-day-selected');
    });
    document.querySelectorAll('#view-calendar .calendar-day').forEach(el => {
        if (el.getAttribute('onclick') === `showCalendarEntries('${date}')`) {
            el.classList.add('calendar-day-selected');
        }
    });

    const selectionPanel = document.getElementById('selected-day-entries');
    if (selectionPanel) {
        selectionPanel.classList.remove('calendar-selection-fade-out');
        selectionPanel.style.opacity = '';
    }

    const dEntries = diaries.filter(d => d.date === date); 
    const sEntries = schedules.filter(s => s.date === date);
    
    let html = `<h4>${escapeHTML(date)} の記録</h4>`;
    
    if (dEntries.length === 0 && sEntries.length === 0) {
        html += `
            <div style="display:flex; gap:10px; margin-top:10px;" id="calendar-empty-actions">
                ${isFutureLocalDate(date) ? '' : `<button class="btn btn-primary" onclick="openEditorWithDate('diary', '${date}')">日記を書く</button>`}
                ${isPastLocalDate(date) ? '' : `<button class="btn btn-primary" onclick="openEditorWithDate('schedule', '${date}')">予定を立てる</button>`}
            </div>`;
    } else {
        dEntries.forEach(d => { 
            html += `<div class="card diary-item" onclick="openViewer(${d.id})">
                <span style="font-size:0.8rem; color:var(--primary-color);">[日記]</span> ${escapeHTML(d.title)}
            </div>`; 
        });
        sEntries.forEach(s => { 
            html += `<div class="card diary-item" onclick="openViewer(${s.id})">
                <span style="font-size:0.8rem; color:var(--accent-color);">[予定]</span> ${escapeHTML(s.title)}
            </div>`; 
        });
    }
    
    const selectedEntries = document.getElementById('selected-day-entries');
    if (selectedEntries) {
        selectedEntries.classList.remove('calendar-selection-fade-in');
        // class再付与前にreflowして、同じ日に再タップした場合も毎回アニメーションさせる。
        void selectedEntries.offsetWidth;
        selectedEntries.innerHTML = html;
        selectedEntries.classList.add('calendar-selection-fade-in');
    }
}

// 選択解除直後だけ残留するタッチ hover を抑止し、カーソルを合わせ直したら通常の hover エフェクトを復帰させる。
const calendarHoverResetView = document.getElementById('view-calendar');
if (calendarHoverResetView && !calendarHoverResetView.dataset.hoverResetHandlerAdded) {
    calendarHoverResetView.dataset.hoverResetHandlerAdded = 'true';
    calendarHoverResetView.addEventListener('pointerenter', event => {
        const day = event.target.closest && event.target.closest('.calendar-day.calendar-selection-cleared');
        if (day) day.classList.remove('calendar-selection-cleared');
    }, true);
    calendarHoverResetView.addEventListener('pointermove', event => {
        const day = event.target.closest && event.target.closest('.calendar-day.calendar-selection-cleared');
        if (day) day.classList.remove('calendar-selection-cleared');
    }, true);
}

// カレンダー内の空白部分をクリックした場合も、日付の選択を解除する。
const calendarViewForDeselect = document.getElementById('view-calendar');
if (calendarViewForDeselect && !calendarViewForDeselect.dataset.deselectHandlerAdded) {
    calendarViewForDeselect.dataset.deselectHandlerAdded = 'true';
    calendarViewForDeselect.addEventListener('click', event => {
        if (event.target.closest('.calendar-day')) return;
        if (event.target.closest('#selected-day-entries')) return;
        if (event.target.closest('button, input, select, textarea, a, [role="button"]')) return;
        clearCalendarSelection();
    });
}

// カレンダー表示中、カレンダー領域の外側の背景をタップしても選択を解除する。
if (!document.documentElement.dataset.calendarOutsideDeselectHandlerAdded) {
    document.documentElement.dataset.calendarOutsideDeselectHandlerAdded = 'true';
    document.addEventListener('click', event => {
        const calendarView = document.getElementById('view-calendar');
        if (!calendarView || !calendarView.classList.contains('active')) return;
        if (event.target.closest('#view-calendar')) return;
        // ほかのボタンや入力欄などの操作は妨げない。
        if (event.target.closest('button, input, select, textarea, a, [role="button"]')) return;
        clearCalendarSelection();
    });
}

function openEditorWithDate(type, date) {
    // 予定は今日より前の日には新規作成できない。
    if (type === 'schedule' && isPastLocalDate(date)) {
        return;
    }
    // カレンダーから新規作成した場合、種別と日付を確実にセットする。
    openEditor(type, null);
    currentEditingType = type;
    currentEditingId = null;
    const dateInput = document.getElementById('diary-date-input');
    if (dateInput) dateInput.value = date;
    // openEditor() 後に日付を変更するため、ここで基準スナップショットを更新する。
    // これにより、カレンダーで選んだ日付自体を「未保存変更」と誤判定しない。
    captureEditorSnapshot(type);
}

        function renderGallery() {
    const savedOrder = viewStateGet('gallerySortOrder');
    if (savedOrder && ['latestViewed', 'new', 'old'].includes(savedOrder)) {
        gallerySortOrder = savedOrder;
    }

    const imgs = getGalleryImageList();
    const gallerySortArea = document.getElementById('gallery-sort-area');
    const galleryPaginationArea = document.getElementById('gallery-pagination-area');

    // ギャラリーに写真がまだ1枚も保存されていない場合は、タグページと同様の空状態UIにする。
    // この状態では並び替え・ページネーションは表示しない。
    if (imgs.length === 0) {
        document.getElementById('gallery-container').innerHTML =
            '<p style="opacity:0.6; text-align:center; padding:40px 20px; grid-column:1 / -1;">まだ写真が保存されていません</p>';
        document.getElementById('gallery-total-count').textContent = ' 0 枚のギャラリー';
        if (gallerySortArea) gallerySortArea.style.display = 'none';
        if (galleryPaginationArea) galleryPaginationArea.style.display = 'none';
        return;
    }

    if (gallerySortArea) gallerySortArea.style.display = 'flex';

    // 写真が30枚以下ならページネーションボタン自体を非表示
    if (galleryPaginationArea) {
        galleryPaginationArea.style.display = imgs.length <= GALLERY_PAGE_SIZE ? 'none' : 'flex';
    }

    const totalPages = Math.max(1, Math.ceil(imgs.length / GALLERY_PAGE_SIZE));
    if (galleryPage > totalPages) galleryPage = totalPages;

    const start = (galleryPage - 1) * GALLERY_PAGE_SIZE;
    const visibleImgs = imgs.slice(start, start + GALLERY_PAGE_SIZE);

    const galleryContainer = document.getElementById('gallery-container');
    galleryContainer.replaceChildren();
    visibleImgs.forEach((obj, index) => {
        const src = getSafeImageSource(obj && obj.src);
        if (!src) return;
        const image = document.createElement('img');
        image.src = src;
        image.className = 'gallery-img';
        image.loading = 'lazy';
        image.referrerPolicy = 'no-referrer';
        image.addEventListener('click', () => zoomImage(src, Number(obj.id), start + index));
        galleryContainer.appendChild(image);
    });

    document.getElementById('gallery-total-count').textContent = ` ${imgs.length} 枚のギャラリー`;
    document.getElementById('gallery-page-info').innerText = `${galleryPage} / ${totalPages}`;

    updatePaginationButtons('gallery-prev-btn', 'gallery-next-btn', galleryPage, totalPages);
}

function scrollGalleryToBottom() {
    // ギャラリーのページ切り替えでは「スクロール」ではなく、
    // 現在のドキュメント最下部へ瞬時にジャンプする。
    // ページ全体に scroll-behavior:smooth が指定されていても
    // この処理だけはアニメーションさせない。
    const root = document.documentElement;
    const body = document.body;
    const previousRootBehavior = root.style.scrollBehavior;
    const previousBodyBehavior = body ? body.style.scrollBehavior : '';

    root.style.scrollBehavior = 'auto';
    if (body) body.style.scrollBehavior = 'auto';

    const bottom = Math.max(0, root.scrollHeight - window.innerHeight);
    window.scrollTo({
        left: 0,
        top: bottom,
        behavior: 'instant'
    });

    // ブラウザ実装差に備えてスクロール要素にも直接設定。
    if (document.scrollingElement) {
        document.scrollingElement.scrollTop = bottom;
    }
    if (body) {
        body.scrollTop = bottom;
    }

    root.style.scrollBehavior = previousRootBehavior;
    if (body) body.style.scrollBehavior = previousBodyBehavior;
}

function nextGalleryPage() {

    let totalImages = 0;

    diaries.forEach(d => {
        totalImages += (d.images || []).length;
    });

    const totalPages = Math.ceil(
        totalImages / GALLERY_PAGE_SIZE
    );

    if (galleryPage < totalPages) {
        galleryPage++;
    }

    renderGallery();
    scrollGalleryToBottom();
}

function prevGalleryPage() {
    if (galleryPage > 1) {
        galleryPage--;
    }

    renderGallery();
    scrollGalleryToBottom();
}

function changeGallerySort(order) {
    gallerySortOrder = order;
    galleryPage = 1;
    viewStateSet('gallerySortOrder', order);
    
    renderGallery();   
    window.scrollTo(0, 0);
}
        async function deleteGalleryImage(event) {
    event.stopPropagation();

    if (!currentGalleryImage) return;

    const confirmed = confirm('この写真を削除しますか？');
    if (!confirmed) return;

    const diary = diaries.find(d => String(d.id) === String(currentGalleryImage.diaryId));
    if (!diary) return;

    const imageToDelete = currentGalleryImage.src;
    const updatedDiary = {
        ...diary,
        images: (diary.images || []).filter(img => img !== imageToDelete)
    };

    try {
        // IndexedDBへの保存が完了してから、画面側のデータと表示を更新する。
        await saveDataToDB('diaries', updatedDiary);
        // 写真データの削除保存が完了した直後に、ブラウザの使用容量表示を更新する。
        await refreshStorageUsageDisplay();
    } catch (error) {
        console.error('写真の削除に失敗しました:', error);
        alert('写真を削除できませんでした。データは画面上で確定せず、もう一度お試しください。');
        return;
    }

    const diaryIndex = diaries.findIndex(d => String(d.id) === String(updatedDiary.id));
    if (diaryIndex !== -1) diaries[diaryIndex] = updatedDiary;
    invalidateCaches();
    renderGallery();
    renderDiaryList();

    document.getElementById('img-modal').style.display = 'none';
    document.getElementById('img-modal').classList.remove('gallery-navigation-active');

    const prevBtn = document.getElementById('gallery-prev-image-btn');
    const nextBtn = document.getElementById('gallery-next-image-btn');
    if (prevBtn) prevBtn.style.display = 'none';
    if (nextBtn) nextBtn.style.display = 'none';

    currentGalleryImage = null;
    galleryNavigationItems = null;
}
      function renderTags() {
    const tagMap = {};
    diaries.forEach(d => {
        if (d.tags && Array.isArray(d.tags)) {
            d.tags.forEach(t => {
                if (t && t.trim() !== '') {
                    if (!tagMap[t]) {
                        tagMap[t] = { count: 0, newestDate: '', oldestDate: '' };
                    }
                    tagMap[t].count++;
                    const diaryDate = String(d.date || '');
                    if (diaryDate) {
                        if (!tagMap[t].newestDate || diaryDate > tagMap[t].newestDate) {
                            tagMap[t].newestDate = diaryDate;
                        }
                        if (!tagMap[t].oldestDate || diaryDate < tagMap[t].oldestDate) {
                            tagMap[t].oldestDate = diaryDate;
                        }
                    }
                }
            });
        }
    });

    const totalTagCountEl = document.getElementById('tag-total-count');
    if (totalTagCountEl) {
        totalTagCountEl.textContent = ` ${Object.keys(tagMap).length} 件のタグ`;
    }

    const cloudSortArea = document.getElementById('tag-cloud-sort-area');
    if (cloudSortArea) {
        // タグが1件以上登録されている場合に限り、一覧の並び替えを表示する。
        cloudSortArea.style.display = Object.keys(tagMap).length > 0 && !currentTag ? 'flex' : 'none';
    }

    const cloudSortSelect = document.getElementById('tag-cloud-sort');
    if (cloudSortSelect) {
        if (!['countDesc', 'countAsc', 'titleAsc'].includes(tagCloudSortOrder)) tagCloudSortOrder = 'countDesc';
        cloudSortSelect.value = tagCloudSortOrder;
    }

    const collator = new Intl.Collator('ja', { numeric: true, sensitivity: 'base' });
    const sortedTags = Object.keys(tagMap).sort((a, b) => {
        const aInfo = tagMap[a];
        const bInfo = tagMap[b];
        if (tagCloudSortOrder === 'countAsc') {
            return aInfo.count - bInfo.count || collator.compare(a, b);
        }
        if (tagCloudSortOrder === 'titleAsc') {
            return collator.compare(a, b);
        }
        return bInfo.count - aInfo.count || collator.compare(a, b);
    });

    const html = sortedTags.map(tag => {
        const safeTag = tag.replace(/'/g, "\\'");
        return `<span class="tag-badge tag-page-badge" onclick="filterByTag('${safeTag}')">${escapeHTML(tag)} (${tagMap[tag].count})</span>`;
    }).join('');

    document.getElementById('tags-cloud').innerHTML =
        html || '<p style="opacity:0.6; text-align:center; padding:40px 20px;">まだタグが登録されていません</p>';

    const savedTag = viewStateGet('savedTag');

    if (savedTag && currentTag) {
        const sortSelect = document.getElementById('tag-sort');
        if (sortSelect) sortSelect.value = tagSortOrder || 'new';

        setTimeout(() => {
            renderTagPage();

            const savedScroll = viewStateGet('savedTagScroll');
            if (savedScroll !== null) {
                setTimeout(() => {
                    window.scrollTo(0, parseInt(savedScroll));
                }, 30);
            }
        }, 60);
    } else {
        currentTag = null;
        viewStateRemove('savedTag');
        viewStateRemove('savedTagPage');
        viewStateRemove('savedTagScroll');

        document.getElementById('tags-cloud').classList.remove('hidden');
        document.getElementById('tag-filter-area').classList.add('hidden');
        document.getElementById('tag-pagination-area').classList.add('hidden');
        const tagPaginationTopArea = document.getElementById('tag-pagination-top-area');
        if (tagPaginationTopArea) tagPaginationTopArea.style.display = 'none';
        document.getElementById('tag-back-area').classList.add('hidden');
        document.getElementById('tag-filtered-results').innerHTML = '';
    }
}

function changeTagCloudSort(order) {
    tagCloudSortOrder = order;
    renderTags();
}

       function filterByTag(tag) {
    currentTag = tag;
    tagPage = 1;

    const cloudSortArea = document.getElementById('tag-cloud-sort-area');
    if (cloudSortArea) cloudSortArea.style.display = 'none';

    if (!tagSortOrder || !['latestViewed','new','old','titleAsc'].includes(tagSortOrder)) {
        tagSortOrder = 'latestViewed';
    }

    viewStateSet('savedTag', tag);
    viewStateSet('savedTagPage', tagPage);
    viewStateSet('savedTagSort', tagSortOrder);

    document.getElementById('tags-cloud').classList.add('hidden');
    document.getElementById('tag-back-area').classList.remove('hidden');

    const sortSelect = document.getElementById('tag-sort');
    if (sortSelect) sortSelect.value = tagSortOrder;

    renderTagPage();
    window.scrollTo({ top: 0, behavior: "smooth" });
}
function backToTagList() {

    currentTag = null;

    const cloudSortArea = document.getElementById('tag-cloud-sort-area');
    const tagCount = document.querySelectorAll('#tags-cloud .tag-page-badge').length;
    if (cloudSortArea) cloudSortArea.style.display = tagCount > 0 ? 'flex' : 'none';

    viewStateRemove('savedTag');
    viewStateRemove('savedTagPage');
    viewStateRemove('savedTagScroll');

    document.getElementById('tags-cloud')
        .classList.remove('hidden');

    document.getElementById('tag-back-area')
        .classList.add('hidden');

    document.getElementById('tag-filter-area')
        .classList.add('hidden');

    document.getElementById('tag-pagination-area')
        .classList.add('hidden');

    const tagPaginationTopArea = document.getElementById('tag-pagination-top-area');
    if (tagPaginationTopArea) tagPaginationTopArea.style.display = 'none';

    document.getElementById('tag-filtered-results')
        .innerHTML='';

    window.scrollTo({
        top:0,
        behavior:"smooth"
    });
}
function renderTagPage() {
    if (!currentTag) return;

    const tagResults = document.getElementById('tag-filtered-results');
    const tagPaginationTopArea = document.getElementById('tag-pagination-top-area');
    const tagPaginationArea = document.getElementById('tag-pagination-area');
    const tagPageInfoTop = document.getElementById('tag-page-info-top');

    let filtered = diaries.filter(d => d.tags && d.tags.includes(currentTag));


    if (tagSortOrder === 'latestViewed') {
        filtered.sort((a, b) => (b.lastViewed || 0) - (a.lastViewed || 0));
    } else if (tagSortOrder === 'new') {
        filtered.sort((a, b) => b.date.localeCompare(a.date));
    } else if (tagSortOrder === 'titleAsc') {
        const collator = new Intl.Collator('ja', { numeric: true, sensitivity: 'base' });
        filtered.sort((a, b) => collator.compare(String(a.title ?? '無題'), String(b.title ?? '無題')));
    } else {
        filtered.sort((a, b) => a.date.localeCompare(b.date));
    }

    const totalPages = Math.max(1, Math.ceil(filtered.length / TAG_PAGE_SIZE));
    if (tagPage > totalPages) tagPage = totalPages;

    const start = (tagPage - 1) * TAG_PAGE_SIZE;
    const visible = filtered.slice(start, start + TAG_PAGE_SIZE);

    
    
    if (tagPaginationTopArea) {
        const showTopPagination = totalPages > 1 && visible.length >= 7;
        tagPaginationTopArea.style.display = showTopPagination ? 'flex' : 'none';
    }

    let resultsHTML = visible.map(d => `
        <div class="card diary-item" onclick="openViewer(${d.id})">
            <div style="display:flex; justify-content:space-between; align-items:center;">
                <span class="diary-date">${escapeHTML(d.date)}</span>
                <span>${['','😭','😡','😐','😊','🤩'][d.mood] || ''}</span>
            </div>
            <div class="diary-title">${escapeHTML(d.title)}</div>
        </div>
    `).join('');

    
    tagResults.classList.remove('tag-selection-transition');
    void tagResults.offsetWidth;
    tagResults.innerHTML = `
        <h4>タグ: ${escapeHTML(currentTag)} (${filtered.length}件)</h4>
        ${resultsHTML || '<p style="opacity:0.6; padding:20px;">該当する日記はありません</p>'}
    `;
    tagResults.classList.add('tag-selection-transition');

    document.getElementById('tag-filter-area').classList.remove('hidden');

    
    if (tagPaginationArea) {
        tagPaginationArea.classList.toggle('hidden', filtered.length <= TAG_PAGE_SIZE);
        tagPaginationArea.style.display = filtered.length <= TAG_PAGE_SIZE ? 'none' : 'flex';
    }

    document.getElementById('tag-page-info').innerText = `${tagPage} / ${totalPages}`;

    updatePaginationButtons('tag-prev-btn', 'tag-next-btn', tagPage, totalPages);

    if (tagPageInfoTop) {
        tagPageInfoTop.innerText = `${tagPage} / ${totalPages}`;
    }

    updatePaginationButtons(
        'tag-prev-top-btn',
        'tag-next-top-btn',
        tagPage,
        totalPages
    );

    const savedScroll = viewStateGet('savedTagScroll');
    if (savedScroll !== null) {
        requestAnimationFrame(() => {
            const scroll = parseInt(savedScroll);
            const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
            window.scrollTo(0, Math.min(scroll, maxScroll));
            if (maxScroll - scroll < 120) window.scrollTo(0, maxScroll);
            viewStateRemove('savedTagScroll');
        });
    }
}

function nextTagPage() {
    viewStateRemove('savedTagScroll');

    tagPage++;
    viewStateSet('savedTagPage', tagPage);
    renderTagPage();
}

function prevTagPage() {
    viewStateRemove('savedTagScroll');

    if (tagPage > 1) {
        tagPage--;
        viewStateSet('savedTagPage', tagPage);
        renderTagPage();
    }
}

function changeTagSort(order) {
    tagSortOrder = order;
    tagPage = 1;

    viewStateSet('savedTagSort', order);
    viewStateSet('savedTagPage', tagPage);

    renderTagPage();
}

        async function setTheme(t) {
            config.theme = t;
            await saveConfig();
            applyTheme();
            const themeSelect = document.getElementById('theme-select');
            if (themeSelect) themeSelect.value = config.theme;
        }
        async function setFont(f) { config.font = f; await saveConfig(); applyTheme(); }
async function changePassword() {
    // 本人確認パスコードは要求せず、現在の起動用パスコードで本人確認する。
    const currentPassInput = prompt('現在使用中のパスコードを入力してください。');
    if (currentPassInput === null) return;
    if (!currentPassInput || !await verifyAuthSecret(currentPassInput, config.authPasswordHash)) {
        alert('現在のパスコードが一致しません。');
        return;
    }

    const newPass = prompt('新しいパスコードを入力してください。');
    if (newPass === null) return;
    if (!newPass) {
        alert('新しいパスコードを入力してください。');
        return;
    }

    const confirmPass = prompt('確認のため、新しいパスコードをもう一度入力してください。');
    if (confirmPass === null) return;
    if (newPass !== confirmPass) {
        alert('新しいパスコードが一致しません。もう一度やり直してください。');
        return;
    }

    try {
        // データ鍵そのものは維持し、起動用パスコードで保護するラップだけを更新する。
        // 旧形式の鍵では内部移行処理が既存の本人確認用復旧経路も引き継ぐ。
        await rewrapInternalDataKeyWithPrimaryPassword(newPass, null);
        const newHash = await hashAuthSecret(newPass);
        config.authPasswordHash = newHash;

        // 本人確認パスコードを再入力できないため、更新済みの検証ハッシュを
        // バックアップの認証メタデータへ保存する。生のパスコードは保存しない。
        // 復元時はこの値を優先し、旧形式の primaryPasswordUpdate も読み込み可能にする。
        if (config.encryptedAuthBackup && config.recoverySet) {
            config.encryptedAuthBackup.primaryPasswordUpdateHash = newHash;
        }

        await saveConfig();
        if (config.backupFileHandle || config.backupDirectoryHandle) {
            await syncAutoBackupFile(true, true, false);
        }
        alert('パスコードを変更しました。\n同じバックアップから復元した場合も、今回変更したパスコードが適用されます。');
    } catch (e) {
        console.error(e);
        alert(e.message || 'パスコードの変更中にエラーが発生しました。');
    }
}

        async function saveConfig() { await saveDataToDB('config', { key: 'main', ...config }); }


        function escapeExportHtml(value){return String(value??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');}
function buildDiaryExportCard(entry){
 const moods=['','😭','😡','😐','😊','🤩'],mood=moods[entry.mood]||'';
 const tagsArray=Array.isArray(entry.tags)?entry.tags:[];
 const tags=tagsArray.map(t=>`<span class="export-tag">${escapeExportHtml(t)}</span>`).join('');
 const imgs=entry.images||[];
 const images=imgs.map((src,i)=>{const safeSrc=getSafeImageSource(src);return safeSrc?`<figure class="export-photo"><img src="${escapeExportHtml(safeSrc)}" alt="日記の写真 ${i+1}" loading="lazy" referrerpolicy="no-referrer"><figcaption>${i+1}</figcaption></figure>`:'';}).join('');
 return `<article class="export-diary-card export-searchable-card" data-search-date="${escapeExportHtml(entry.date||'')}" data-search-mood="${Number(entry.mood)||0}" data-sort-title="${escapeExportHtml(entry.title||'無題')}"><div class="export-card-top"><div class="export-date">${escapeExportHtml(entry.date||'')}</div><div class="export-mood" aria-label="感情">${mood}</div></div><div class="export-heading"><h2 class="export-title">${escapeExportHtml(entry.title||'無題')}</h2>${tags?`<div class="export-tags">${tags}</div>`:''}</div><div class="export-content">${linkifyViewerContent(entry.content||'')}</div>${images?`<div class="export-photo-album count-${Math.min(imgs.length,9)}">${images}</div>`:''}</article>`;
}
function buildDiaryExportHtml(entries,{title='A Certain Day\'s Memories',includeSearch=true}={}){
  const exportedDate=getLocalDateString(new Date());
  const cards=entries.map(buildDiaryExportCard).join('\n');
  const exportSearchControls=includeSearch ? `<section class="export-search-panel" aria-label="日記の検索と絞り込み"><div class="export-search-row"><input id="export-search-input" type="text" placeholder="日記を検索..." aria-label="日記を検索"><label class="export-date-picker" aria-label="日付で絞り込む" onclick="event.preventDefault(); const picker=this.querySelector('input[type=month]'); if (picker) { try { if (picker.showPicker) picker.showPicker(); else picker.focus(); } catch (e) { picker.focus(); } }"><span aria-hidden="true">📅</span><input id="export-search-date" type="month"></label></div><div class="export-mood-filter-container" aria-label="感情で絞り込む"><span class="export-mood-filter-item" data-filter-mood="1" role="button" tabindex="0" aria-label="😭で絞り込む">😭</span><span class="export-mood-filter-item" data-filter-mood="2" role="button" tabindex="0" aria-label="😡で絞り込む">😡</span><span class="export-mood-filter-item" data-filter-mood="3" role="button" tabindex="0" aria-label="😐で絞り込む">😐</span><span class="export-mood-filter-item" data-filter-mood="4" role="button" tabindex="0" aria-label="😊で絞り込む">😊</span><span class="export-mood-filter-item" data-filter-mood="5" role="button" tabindex="0" aria-label="🤩で絞り込む">🤩</span></div><div class="export-search-result" id="export-search-result"></div></section><div class="export-sort-row"><select id="export-diary-sort" class="export-diary-sort" aria-label="日記の並び替え"><option value="new">新しい順</option><option value="old">古い順</option><option value="titleAsc">タイトル昇順</option></select></div>` : '';
  return `<!DOCTYPE html><html lang="ja"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no"><title>${escapeExportHtml(title)}</title><style>
:root{color-scheme:light;--bg-color:#f4f1ea;--card-bg:#fffef9;--text-color:#4b3621;--primary-color:#8b5a2b;--accent-color:#d2b48c;--border-radius:16px;--shadow:0 4px 12px rgba(0,0,0,.05);--font-family:"Helvetica Neue",Arial,"Hiragino Kaku Gothic ProN","Hiragino Sans",Meiryo,sans-serif}html{scroll-behavior:smooth}body{margin:0;min-height:100vh;background:var(--bg-color);color:var(--text-color);font-family:var(--font-family),system-ui,sans-serif;-webkit-tap-highlight-color:transparent}.export-search-panel{margin:0 0 12px;padding:16px;background:var(--card-bg,#fff);border:1px solid color-mix(in srgb,var(--text-color,#333) 10%,transparent);border-radius:22px;box-shadow:0 10px 28px rgba(0,0,0,.045)}.export-search-row{display:flex;align-items:center;gap:9px;max-width:560px;margin:0 auto;justify-content:center}.export-search-row>input{text-align:center}.export-sort-row{display:flex;justify-content:flex-end;align-items:center;margin:0 auto 18px}.export-diary-sort{appearance:none;-webkit-appearance:none;flex:0 0 auto;max-width:140px;min-width:112px;height:34px;box-sizing:border-box;padding:4px 26px 4px 10px;border:1.5px solid var(--accent-color);border-radius:19px;background-color:var(--card-bg);background-image:url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%2724%27 height=%2724%27 viewBox=%270 0 24 24%27 fill=%27none%27 stroke=%27%238b5a2b%27 stroke-width=%272%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27%3E%3Cpath d=%27m6 9 6 6 6-6%27/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:right 7px center;background-size:14px;color:var(--text-color);font:inherit;font-size:.85rem;font-weight:700;cursor:pointer;outline:none;transition:transform .18s ease,box-shadow .18s ease;-webkit-tap-highlight-color:transparent}.export-diary-sort:active{transform:scale(.97)}.export-diary-sort:focus-visible{box-shadow:0 0 0 2px rgba(210,180,140,.28)}.export-search-row>input{flex:1;min-width:0;height:42px;box-sizing:border-box;padding:10px 12px;border-radius:8px;border:1px solid color-mix(in srgb,var(--text-color,#333) 16%,transparent);background:var(--bg-color,#fff);color:var(--text-color,#333);font:inherit;outline:none}.export-search-row>input:focus,.export-date-picker:focus-within{border-color:var(--accent-color,#777);box-shadow:0 0 0 2px color-mix(in srgb,var(--accent-color,#777) 15%,transparent)}.export-date-picker{width:46px;height:42px;box-sizing:border-box;display:flex;align-items:center;justify-content:center;position:relative;border:1px solid color-mix(in srgb,var(--text-color,#333) 16%,transparent);border-radius:8px;background:var(--bg-color,#fff);cursor:pointer;overflow:visible}.export-date-picker:before{content:"";position:absolute;inset:-10px;background:transparent;pointer-events:auto}.export-date-picker span{font-size:19px;pointer-events:none}.export-date-picker input{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer}.export-mood-filter-container{display:flex;justify-content:center;gap:10px;margin-top:12px}.export-mood-filter-item{width:38px;height:38px;display:flex;align-items:center;justify-content:center;border-radius:50%;cursor:pointer;user-select:none;font-size:1.35rem;transition:transform 120ms ease,background 120ms ease,box-shadow 120ms ease}.export-mood-filter-item,.export-date-picker,.export-search-row input,.export-diary-sort,.export-lb-btn{-webkit-tap-highlight-color:transparent}.export-mood-filter-item:hover{transform:translateY(-1px)}.export-mood-filter-item.active{background:color-mix(in srgb,var(--accent-color,#777) 16%,transparent);box-shadow:inset 0 0 0 2px color-mix(in srgb,var(--accent-color,#777) 42%,transparent);transform:scale(1.05)}.export-search-result{margin-top:10px;text-align:center;font-size:.72rem;opacity:.55;min-height:1em}.export-searchable-card.is-search-hidden{display:none!important}.export-page{width:min(980px,calc(100% - 32px));margin:0 auto;padding:34px 0 72px}.export-header{position:relative;text-align:center;padding:24px 22px 25px;margin:0 0 30px;background:var(--card-bg,#fff);border:1px solid color-mix(in srgb,var(--text-color,#333) 10%,transparent);border-radius:32px;box-shadow:0 14px 35px rgba(0,0,0,.06);overflow:hidden}.export-header-brand{margin:0 0 8px;color:var(--text-color,#333);font-family:"Arial Rounded MT Bold","Trebuchet MS","Segoe UI",sans-serif;font-size:.68rem;font-weight:900;letter-spacing:.18em;line-height:1;text-transform:uppercase;opacity:.58}.export-header h1{margin:0;color:var(--primary-color,#333);font-size:clamp(1.65rem,4vw,2.45rem);line-height:1.2;letter-spacing:.025em}.export-header p{margin:10px 0 0;opacity:.55;font-size:.75rem}.export-header:after{content:"";display:block;margin:17px auto 0;width:58px;height:2px;background:var(--accent-color,var(--primary-color,#777));border-radius:99px}.export-diary-card{position:relative;margin:0 0 26px;padding:26px clamp(20px,4vw,34px);background:var(--card-bg,#fff);color:var(--text-color,#333);border:1px solid color-mix(in srgb,var(--text-color,#333) 10%,transparent);border-radius:24px;box-shadow:0 12px 35px rgba(0,0,0,.055);overflow:hidden}.export-card-top{display:flex;align-items:center;justify-content:space-between;gap:16px;margin-bottom:14px}.export-date{font-size:.78rem;font-weight:800;letter-spacing:.08em;opacity:.62}.export-mood{font-size:2rem;line-height:1}.export-heading{padding-bottom:16px;border-bottom:1px solid color-mix(in srgb,var(--text-color,#333) 10%,transparent);margin-bottom:18px}.export-title{margin:0 0 12px;color:var(--primary-color,#333);font-size:clamp(1.35rem,3vw,1.8rem);line-height:1.35;word-break:break-word}.export-content{line-height:1.95;word-break:break-word;overflow-wrap:normal;font-size:.96rem}.export-content p{margin:0 0 1em}.export-content a{color:var(--accent-color,#06c)}.export-tags{display:flex;flex-wrap:wrap;gap:7px}.export-tag{display:inline-block;padding:4px 9px;border-radius:999px;background:color-mix(in srgb,var(--accent-color,#ddd) 18%,transparent);border:1px solid color-mix(in srgb,var(--accent-color,#ddd) 32%,transparent);color:var(--text-color,#333);font-size:.72rem;font-weight:700}.export-photo-album{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));grid-auto-rows:minmax(90px,8vw);grid-auto-flow:dense;gap:8px;margin-top:24px;padding:8px;border-radius:20px;background:color-mix(in srgb,var(--text-color,#333) 4%,transparent)}.export-photo{position:relative;margin:0;min-width:0;overflow:hidden;border-radius:13px;background:var(--bg-color,#eee);box-shadow:0 3px 12px rgba(0,0,0,.08);cursor:zoom-in}.export-photo img{display:block;width:100%;height:100%;object-fit:cover}.export-photo figcaption{position:absolute;right:7px;bottom:7px;min-width:21px;height:21px;padding:0 5px;display:flex;align-items:center;justify-content:center;border-radius:999px;background:rgba(0,0,0,.55);color:#fff;font-size:.65rem;font-weight:800}.export-photo-album.count-1 .export-photo{grid-column:span 6;grid-row:span 4}.export-photo-album.count-2 .export-photo{grid-column:span 3;grid-row:span 4}.export-photo-album.count-3 .export-photo:first-child{grid-column:span 4;grid-row:span 5}.export-photo-album.count-3 .export-photo:nth-child(n+2){grid-column:span 2;grid-row:span 2}.export-photo-album.count-4 .export-photo:first-child{grid-column:span 4;grid-row:span 4}.export-photo-album.count-4 .export-photo:nth-child(n+2){grid-column:span 2;grid-row:span 2}.export-photo-album.count-5 .export-photo:first-child{grid-column:span 4;grid-row:span 4}.export-photo-album.count-5 .export-photo:nth-child(n+2){grid-column:span 2;grid-row:span 2}.export-photo-album.count-6 .export-photo{grid-column:span 2;grid-row:span 2}.export-photo-album.count-7 .export-photo:first-child{grid-column:span 4;grid-row:span 4}.export-photo-album.count-7 .export-photo:nth-child(n+2){grid-column:span 2;grid-row:span 2}.export-photo-album.count-8 .export-photo,.export-photo-album.count-9 .export-photo{grid-column:span 2;grid-row:span 2}.export-footer{text-align:center;margin-top:36px;font-size:.72rem;opacity:.45}.export-lightbox{position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,.9);z-index:2000;display:none;align-items:center;justify-content:center;overflow:hidden}.export-lightbox.gallery-navigation-active .export-lb-img{max-width:calc(100% - 150px)}.export-lb-img{max-width:95%;max-height:95%;object-fit:contain;transition:opacity 180ms ease-out,transform 190ms cubic-bezier(.22,.8,.28,1);will-change:opacity,transform;border-radius:3px;box-shadow:0 10px 30px rgba(0,0,0,.6);touch-action:none;user-select:none;-webkit-user-select:none;cursor:default}.export-lb-btn{position:absolute;width:48px;height:48px;border:1px solid rgba(255,255,255,.24);border-radius:50%;background:rgba(20,20,20,.62);color:#fff;display:none;align-items:center;justify-content:center;padding:0;cursor:pointer;z-index:20;box-shadow:0 6px 20px rgba(0,0,0,.35);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);transition:background 140ms ease,opacity 140ms ease;-webkit-tap-highlight-color:transparent;font-size:30px;line-height:1}.export-lb-btn:hover:not(:disabled){background:rgba(255,255,255,.18)}.export-lb-btn:active:not(:disabled){transform:none}.export-lb-btn:disabled{opacity:.22;cursor:default}.export-lb-prev{right:70px;left:auto;bottom:16px;top:auto;transform:none}.export-lb-next{right:16px;left:auto;bottom:16px;top:auto;transform:none}.export-no-scroll{overflow:hidden}@media(max-width:600px){.export-search-row{gap:6px;max-width:100%}.export-diary-sort{max-width:160px;min-width:128px;height:36px;padding:5px 28px 5px 11px;font-size:.85rem}.export-date-picker{flex:0 0 42px;width:42px}.export-page{width:min(100% - 20px,980px);padding-top:20px}.export-header{padding:21px 17px 22px;border-radius:26px}.export-diary-card{padding:20px 16px;border-radius:19px}.export-photo-album{grid-template-columns:repeat(2,minmax(0,1fr));grid-auto-rows:minmax(100px,30vw);gap:6px;padding:6px;border-radius:16px}.export-photo-album .export-photo{grid-column:span 1!important;grid-row:span 1!important}.export-photo-album.count-1 .export-photo{grid-column:span 2!important;grid-row:span 3!important}.export-photo-album.count-2 .export-photo{grid-row:span 2!important}.export-photo-album.count-3 .export-photo:first-child,.export-photo-album.count-4 .export-photo:first-child,.export-photo-album.count-5 .export-photo:first-child{grid-column:span 2!important;grid-row:span 2!important}.export-lightbox.gallery-navigation-active .export-lb-img{max-width:94%;max-height:calc(100vh - 110px)}.export-lb-btn{width:46px;height:46px}.export-lb-prev{right:72px;left:auto;bottom:max(14px,env(safe-area-inset-bottom));top:auto;transform:none}.export-lb-next{right:16px;left:auto;bottom:max(14px,env(safe-area-inset-bottom));top:auto;transform:none}.export-lb-counter{bottom:22px}}@media print{body{background:#fff!important}.export-page{width:auto;padding:0}.export-diary-card{break-inside:avoid;box-shadow:none}.export-photo img{print-color-adjust:exact;-webkit-print-color-adjust:exact}}
</style>

<style id="dejicho-viewer-auto-link-restored">
/* 自動リンクは閲覧画面だけで表示。通常テーマは黄色、ナイトテーマは紫。 */
#viewer-content a.auto-link,
#viewer-content a.hashtag-link,
#memo-viewer-content a.auto-link,
#memo-viewer-content a.hashtag-link {
    color: #d4a900 !important;
    text-decoration: underline !important;
    text-decoration-color: currentColor !important;
    text-underline-offset: 2px;
    cursor: pointer !important;
    transition: color 280ms ease, text-decoration-color 280ms ease;
    overflow-wrap: anywhere;
}
[data-theme="night"] #viewer-content a.auto-link,
[data-theme="night"] #viewer-content a.hashtag-link,
[data-theme="night"] #memo-viewer-content a.auto-link,
[data-theme="night"] #memo-viewer-content a.hashtag-link {
    color: #b78aff !important;
}
@media (prefers-reduced-motion: reduce) {
    #viewer-content a.auto-link,
    #viewer-content a.hashtag-link,
    #memo-viewer-content a.auto-link,
    #memo-viewer-content a.hashtag-link {
        transition: none !important;
    }
}
</style>

</head><body><main class="export-page"><header class="export-header"><div class="export-header-brand">DEJICHO · OFFLINE DIARY</div><h1>${escapeExportHtml(title)}</h1><p>書き出し日 ${escapeExportHtml(exportedDate)}</p></header>${exportSearchControls}${cards||'<p style="text-align:center;opacity:.6">日記はありません</p>'}<div class="export-footer">このページは「でじ帖」から書き出されました</div></main><div class="export-lightbox" id="export-lightbox" aria-hidden="true"><button class="export-lb-btn export-lb-prev" id="export-lb-prev" aria-label="前の画像">‹</button><button class="export-lb-btn export-lb-next" id="export-lb-next" aria-label="次の画像">›</button><img id="export-lb-img" class="export-lb-img" src="" alt="拡大画像"></div><script>(function(){
function normalizeExportSearchText(value){return String(value??'').normalize('NFKC').toLowerCase().replace(/[\u3041-\u3096]/g,ch=>String.fromCharCode(ch.charCodeAt(0)+0x60)).replace(/\s+/g,' ').trim();}
const searchInput=document.getElementById('export-search-input'),searchDate=document.getElementById('export-search-date'),searchResult=document.getElementById('export-search-result'),sortSelect=document.getElementById('export-diary-sort');
const diaryContainer=document.querySelector('.export-page');
const searchableCards=Array.from(document.querySelectorAll('.export-searchable-card'));
let activeMoodFilter=null;
function sortExportDiaries(){
 const mode=sortSelect?sortSelect.value:'new';
 const titleCollator=new Intl.Collator('ja',{numeric:true,sensitivity:'base'});
 const sorted=[...searchableCards].sort((a,b)=>{
   if(mode==='titleAsc'){
     const titleCompare=titleCollator.compare(a.dataset.sortTitle||'',b.dataset.sortTitle||'');
     return titleCompare || (b.dataset.searchDate||'').localeCompare(a.dataset.searchDate||'');
   }
   if(mode==='old') return (a.dataset.searchDate||'').localeCompare(b.dataset.searchDate||'');
   return (b.dataset.searchDate||'').localeCompare(a.dataset.searchDate||'');
 });
 const footer=diaryContainer?diaryContainer.querySelector('.export-footer'):null;
 sorted.forEach(card=>diaryContainer.insertBefore(card,footer||null));
}
function applyExportDiaryFilters(){
 const search=normalizeExportSearchText(searchInput?searchInput.value:'');
 const date=searchDate?searchDate.value:'';
 let visible=0;
 searchableCards.forEach(card=>{
   const searchableText = [
     card.querySelector('.export-title')?.textContent || '',
     card.querySelector('.export-tags')?.textContent || '',
     card.querySelector('.export-content')?.textContent || ''
   ].join(' ');
   const matchesSearch=!search||normalizeExportSearchText(searchableText).includes(search);
   const matchesDate=!date||card.dataset.searchDate.startsWith(date);
   const cardMood=Number(card.dataset.searchMood||0);
   const matchesMood=activeMoodFilter===null||cardMood===activeMoodFilter;
   const show=matchesSearch&&matchesDate&&matchesMood;
   card.classList.toggle('is-search-hidden',!show);
   if(show)visible++;
 });
 if(searchResult)searchResult.textContent=(search||date||activeMoodFilter!==null)?(' '+visible+' 件の日記'):(' '+searchableCards.length+' 件の日記');
}
if(searchInput)searchInput.addEventListener('input',applyExportDiaryFilters);
if(searchDate)searchDate.addEventListener('change',applyExportDiaryFilters);
if(sortSelect)sortSelect.addEventListener('change',sortExportDiaries);
sortExportDiaries();
document.querySelectorAll('.export-mood-filter-item').forEach(el=>{
 const toggle=()=>{const mood=Number(el.dataset.filterMood);activeMoodFilter=activeMoodFilter===mood?null:mood;document.querySelectorAll('.export-mood-filter-item').forEach(x=>x.classList.toggle('active',Number(x.dataset.filterMood)===activeMoodFilter));applyExportDiaryFilters();};
 el.addEventListener('click',toggle);el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();toggle();}});
});
applyExportDiaryFilters();
const modal=document.getElementById('export-lightbox'),img=document.getElementById('export-lb-img'),prevBtn=document.getElementById('export-lb-prev'),nextBtn=document.getElementById('export-lb-next');
if(!modal||!img)return;
const images=Array.from(document.querySelectorAll('.export-photo img'));
let currentIndex=-1,modalImageScale=1,pinchStartDistance=null,pinchStartScale=1,modalImageTranslateX=0,modalImageTranslateY=0,touchMoved=false,touchStartX=0,touchStartY=0,lastTouchX=0,lastTouchY=0,mouseDown=false,mouseMoved=false,lastMouseX=0,lastMouseY=0,modalSwipeStartX=0,modalSwipeStartY=0,modalSwipeAxis=null;
function clampModalImageScale(scale){return Math.min(4,Math.max(1,scale));}
function clampModalImageTranslation(x,y){if(!modal||!img||modalImageScale<=1)return{x:0,y:0};const rect=img.getBoundingClientRect(),baseWidth=rect.width/Math.max(modalImageScale,1),baseHeight=rect.height/Math.max(modalImageScale,1),scaledWidth=baseWidth*modalImageScale,scaledHeight=baseHeight*modalImageScale,maxX=Math.max(0,(scaledWidth-modal.clientWidth)/2),maxY=Math.max(0,(scaledHeight-modal.clientHeight)/2);return{x:Math.max(-maxX,Math.min(maxX,x)),y:Math.max(-maxY,Math.min(maxY,y))};}
function applyModalImageTransform(){const c=clampModalImageTranslation(modalImageTranslateX,modalImageTranslateY);modalImageTranslateX=c.x;modalImageTranslateY=c.y;img.style.transform=\`translate3d(\${modalImageTranslateX}px, \${modalImageTranslateY}px, 0) scale(\${modalImageScale})\`;}
function applyModalImageScale(scale){modalImageScale=clampModalImageScale(scale);if(modalImageScale<=1){modalImageTranslateX=0;modalImageTranslateY=0;}applyModalImageTransform();}
function reset(){modalImageScale=1;modalImageTranslateX=0;modalImageTranslateY=0;pinchStartDistance=null;pinchStartScale=1;applyModalImageTransform();}
function getTouchDistance(t1,t2){const dx=t2.clientX-t1.clientX,dy=t2.clientY-t1.clientY;return Math.hypot(dx,dy);}
function updateNavigation(){if(images.length<=1){prevBtn.style.display='none';nextBtn.style.display='none';modal.classList.remove('gallery-navigation-active');return;}prevBtn.style.display='flex';nextBtn.style.display='flex';prevBtn.disabled=currentIndex<=0;nextBtn.disabled=currentIndex>=images.length-1;modal.classList.add('gallery-navigation-active');}
function closeModal(event){if(event){event.stopPropagation();}modal.style.display='none';modal.classList.remove('gallery-navigation-active');reset();document.body.classList.remove('export-no-scroll');currentIndex=-1;}
function showImage(index){if(index<0||index>=images.length)return;currentIndex=index;const src=images[index].src;reset();img.style.opacity='1';img.src=src;modal.style.display='flex';document.body.classList.add('export-no-scroll');updateNavigation();}
function navigate(direction,event){if(event)event.stopPropagation();if(modal.style.display==='none'||images.length<=1)return;const nextIndex=currentIndex+direction;if(nextIndex<0||nextIndex>=images.length)return;currentIndex=nextIndex;modalImageScale=1;modalImageTranslateX=0;modalImageTranslateY=0;img.style.transition='none';img.style.opacity='.72';img.style.transform=\`translate3d(\${direction>0?'34px':'-34px'},0,0) scale(.985)\`;void img.offsetWidth;img.style.transition='opacity 180ms ease-out, transform 190ms cubic-bezier(.22,.8,.28,1)';let finished=false;const reveal=()=>{if(finished)return;finished=true;img.style.opacity='1';img.style.transform='translate3d(0,0,0) scale(1)';};img.onload=reveal;img.onerror=reveal;img.src=images[currentIndex].src;if(img.complete)requestAnimationFrame(reveal);updateNavigation();}
images.forEach((el,index)=>el.parentElement.addEventListener('click',()=>showImage(index)));
prevBtn.addEventListener('click',e=>navigate(-1,e));nextBtn.addEventListener('click',e=>navigate(1,e));modal.addEventListener('click',e=>{if(e.target===modal)closeModal(e);});
img.addEventListener('click',function(event){event.preventDefault();event.stopPropagation();if(touchMoved||mouseMoved){touchMoved=false;mouseMoved=false;return;}closeModal(event);});
img.addEventListener('wheel',function(event){event.preventDefault();event.stopPropagation();const factor=event.deltaY<0?1.12:.89;applyModalImageScale(modalImageScale*factor);},{passive:false});
img.addEventListener('touchstart',function(event){event.stopPropagation();touchMoved=false;if(event.touches.length===1){touchStartX=lastTouchX=event.touches[0].clientX;touchStartY=lastTouchY=event.touches[0].clientY;modalSwipeStartX=event.touches[0].clientX;modalSwipeStartY=event.touches[0].clientY;modalSwipeAxis=null;pinchStartDistance=null;}else if(event.touches.length===2){pinchStartDistance=getTouchDistance(event.touches[0],event.touches[1]);pinchStartScale=modalImageScale;touchMoved=true;}},{passive:false});
img.addEventListener('touchmove',function(event){event.preventDefault();event.stopPropagation();if(event.touches.length===2){const distance=getTouchDistance(event.touches[0],event.touches[1]);if(pinchStartDistance)applyModalImageScale(pinchStartScale*(distance/pinchStartDistance));return;}if(event.touches.length===1&&modalImageScale>1){const x=event.touches[0].clientX,y=event.touches[0].clientY,dx=x-lastTouchX,dy=y-lastTouchY;if(Math.abs(x-touchStartX)>6||Math.abs(y-touchStartY)>6)touchMoved=true;modalImageTranslateX+=dx;modalImageTranslateY+=dy;const c=clampModalImageTranslation(modalImageTranslateX,modalImageTranslateY);modalImageTranslateX=c.x;modalImageTranslateY=c.y;lastTouchX=x;lastTouchY=y;applyModalImageTransform();}else if(event.touches.length===1){const x=event.touches[0].clientX,y=event.touches[0].clientY,dx=x-modalSwipeStartX,dy=y-modalSwipeStartY;if(!modalSwipeAxis&&(Math.abs(dx)>8||Math.abs(dy)>8))modalSwipeAxis=Math.abs(dx)>Math.abs(dy)?'x':'y';if(Math.abs(x-touchStartX)>6||Math.abs(y-touchStartY)>6)touchMoved=true;}},{passive:false});
img.addEventListener('touchend',function(event){event.stopPropagation();if(event.touches.length<2)pinchStartDistance=null;if(event.touches.length===0&&modalImageScale<=1.0001&&modalSwipeAxis==='x'){const t=event.changedTouches[0],dx=t.clientX-modalSwipeStartX,threshold=48;if(Math.abs(dx)>=threshold){touchMoved=true;navigate(dx<0?1:-1,event);}}modalSwipeAxis=null;},{passive:false});
img.addEventListener('touchcancel',function(){pinchStartDistance=null;touchMoved=true;},{passive:false});
img.addEventListener('mousedown',function(event){if(event.button!==0)return;event.preventDefault();event.stopPropagation();mouseDown=true;mouseMoved=false;lastMouseX=event.clientX;lastMouseY=event.clientY;});
img.addEventListener('mousemove',function(event){if(!mouseDown||modalImageScale<=1)return;event.preventDefault();event.stopPropagation();const dx=event.clientX-lastMouseX,dy=event.clientY-lastMouseY;if(Math.abs(dx)>0||Math.abs(dy)>0)mouseMoved=true;modalImageTranslateX+=dx;modalImageTranslateY+=dy;const c=clampModalImageTranslation(modalImageTranslateX,modalImageTranslateY);modalImageTranslateX=c.x;modalImageTranslateY=c.y;lastMouseX=event.clientX;lastMouseY=event.clientY;applyModalImageTransform();});
function finishMouse(){if(!mouseDown)return;mouseDown=false;}img.addEventListener('mouseup',finishMouse);img.addEventListener('mouseleave',finishMouse);
window.addEventListener('keydown',function(event){if(modal.style.display==='none')return;if(event.key==='ArrowLeft'){event.preventDefault();event.stopPropagation();navigate(-1,event);}else if(event.key==='ArrowRight'){event.preventDefault();event.stopPropagation();navigate(1,event);}else if(event.key==='Escape'){event.preventDefault();event.stopPropagation();closeModal(event);}});
reset();
})();<\/script>
<style>
/* ダークテーマを含む全画面の部品形状をClassic基準に統一。各テーマの色変数は保持する。 */

/* Classic基準の最終統一。夜空／ダーク固有の配色指定は残し、部品の形状と編集画面の見た目だけを揃える。 */
html body[data-theme] #search-input {
  box-sizing: border-box !important;
  width: 100% !important;
  min-width: 0 !important;
  padding: 10px 12px !important;
  border: 1px solid var(--border-color, rgba(127,127,127,.3)) !important;
  border-radius: 8px !important;
  background: var(--card-bg, transparent) !important;
  color: var(--text-color, inherit) !important;
  box-shadow: none !important;
  outline: none !important;
  font: inherit !important;
}
html body[data-theme] #search-input:focus {
  border: 1px solid var(--primary-color, #777) !important;
  border-radius: 8px !important;
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--primary-color, #777) 18%, transparent) !important;
  outline: none !important;
}
html body[data-theme] #diary-title,
html body[data-theme] #memo-title-input,
html body[data-theme] .memo-title-input {
  box-sizing: border-box !important;
  width: 100% !important;
  padding: 10px !important;
  border: 0 !important;
  border-bottom: 2px solid var(--primary-color) !important;
  border-radius: 0 !important;
  background: transparent !important;
  color: var(--text-color, inherit) !important;
  box-shadow: none !important;
  outline: none !important;
  font-size: 1.2rem !important;
}
html body[data-theme] #diary-title:focus,
html body[data-theme] #memo-title-input:focus,
html body[data-theme] .memo-title-input:focus {
  border-bottom: 2px solid var(--primary-color) !important;
  border-radius: 0 !important;
  box-shadow: none !important;
  outline: none !important;
}
html body[data-theme] #view-editor #diary-content,
html body[data-theme] #view-memo-editor #memo-content {
  box-sizing: border-box !important;
  width: 100% !important;
  min-height: 280px !important;
  padding: 12px 2px !important;
  border: 0 !important;
  border-radius: 0 !important;
  background: transparent !important;
  color: var(--text-color, inherit) !important;
  box-shadow: none !important;
  outline: none !important;
  font: inherit !important;
  line-height: 1.75 !important;
  white-space: pre-wrap !important;
  word-break: normal !important;
  overflow-wrap: anywhere !important;
}
html body[data-theme] #view-editor #diary-content:focus,
html body[data-theme] #view-memo-editor #memo-content:focus {
  border: 0 !important;
  border-radius: 0 !important;
  box-shadow: none !important;
  outline: none !important;
}
html body[data-theme] #diary-content:empty::before,
html body[data-theme] #diary-content.diary-content-empty::before,
html body[data-theme] #memo-content:empty::before,
html body[data-theme] #memo-content.memo-content-empty::before {
  color: var(--text-color, currentColor) !important;
  opacity: .42 !important;
}
/* 検索・タイトルのプレースホルダーも各テーマの文字色に合わせる */
html body[data-theme] #search-input::placeholder,
html body[data-theme] #diary-title::placeholder,
html body[data-theme] #memo-title-input::placeholder {
  color: var(--text-color, currentColor) !important;
  opacity: .55 !important;
}

</style>
<style>
/* すべての選択バーの矢印は元のピンク色に統一。背景・文字色は各テーマの変数を維持する。 */
html body[data-theme] select {
  -webkit-appearance: none !important;
  appearance: none !important;
  padding-right: 2.4em !important;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' fill='none' stroke='%23ec4899' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") !important;
  background-repeat: no-repeat !important;
  background-position: right 12px center !important;
  background-size: 12px 8px !important;
}
</style>

<style id="all-theme-shared-ui-consistency-final">
/* 全12テーマ共通：画面やテーマをまたいで共通部品の寸法・操作感を統一。色・装飾・テーマ固有の演出は維持。 */
html body {
  --ui-control-radius: 9px;
  --ui-control-height: 40px;
  --ui-focus-ring: color-mix(in srgb, var(--accent-color, var(--primary-color, #888)) 22%, transparent);
}
html body .card,
html body .section,
html body .panel,
html body .settings-section,
html body .content-section {
  box-sizing: border-box;
}
html body input:not([type="checkbox"]):not([type="radio"]):not([type="range"]):not([type="color"]),
html body textarea,
html body select,
html body .kawaii-select,
html body .date-picker-trigger {
  box-sizing: border-box;
  font: inherit;
  line-height: 1.4;
}
html body input:not([type="checkbox"]):not([type="radio"]):not([type="range"]):not([type="color"]),
html body select:not(#stats-period-select),
html body .date-picker-trigger {
  min-height: var(--ui-control-height);
}
html body button,
html body .btn,
html body .tool-btn,
html body .tab-item,
html body .chart-btn {
  box-sizing: border-box;
  line-height: 1.35;
  -webkit-tap-highlight-color: transparent;
}
html body input:not([type="checkbox"]):not([type="radio"]):not([type="range"]):not([type="color"]):focus-visible,
html body textarea:focus-visible,
html body select:focus-visible,
html body button:focus-visible,
html body .btn:focus-visible,
html body .tool-btn:focus-visible,
html body .date-picker-trigger:focus-visible {
  outline: 2px solid var(--accent-color, var(--primary-color, currentColor));
  outline-offset: 2px;
}
/* 太字・斜体の書式ボタン：オン状態を枠線で明示 */
html body .tool-btn.active {
  border: 2px solid var(--primary-color, var(--accent-color, #4f8f72)) !important;
  padding: 3px 7px;
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--primary-color, var(--accent-color, #4f8f72)) 18%, transparent);
}
/* テーマごとの矢印色は残し、サイズと配置だけ全テーマ共通で小さくする */
html body select.kawaii-select,
html body .kawaii-select {
  background-size: 7px 7px !important;
  background-position: right 8px center !important;
  padding-right: 25px !important;
  min-height: var(--ui-control-height);
}
html body[data-theme="dark"] .kawaii-select,
html body[data-theme="night"] .kawaii-select {
  background-size: 7px 7px !important;
  background-position: right 8px center !important;
}
/* 統計期間バーは矢印なし。スマホ表示でもサイズ指定を上書きさせない */
html body #view-home .card:has(#moodChart) .stats-chart-period select#stats-period-select {
  -webkit-appearance: none !important;
  -moz-appearance: none !important;
  appearance: none !important;
  background-image: none !important;
  padding-right: 8px !important;
  min-height: 0 !important;
}
@media (max-width: 600px) {
  html body #view-home .card:has(#moodChart) .stats-chart-period select#stats-period-select {
    padding: 5px 8px !important;
    font-size: 1em !important;
  }
}
</style>


<style id="memo-checklist-all-states-straight-underline-override">
/* 最終上書き：未選択・選択中・完了済み・hover・focus の全状態で、下線を水平な背景線に統一。 */
html body[data-theme] #memo-checklist-items .memo-checklist-item:not(.is-done) input[type="text"],
html body[data-theme] #memo-checklist-items .memo-checklist-item:not(.is-done) input[type="text"]:focus,
html body[data-theme] #memo-checklist-items .memo-checklist-item:not(.is-done) input[type="text"]:hover,
html body[data-theme] #memo-checklist-items .memo-checklist-item.is-done input[type="text"],
html body[data-theme] #memo-checklist-items .memo-checklist-item.is-done input[type="text"]:focus,
html body[data-theme] #memo-checklist-items .memo-checklist-item.is-done input[type="text"]:hover,
html body #memo-checklist-items .memo-checklist-item input[type="text"],
html body #memo-checklist-items .memo-checklist-item input[type="text"]:focus,
html body #memo-checklist-items .memo-checklist-item input[type="text"]:hover {
  -webkit-appearance: none !important;
  appearance: none !important;
  border: 0 !important;
  border-bottom: 0 !important;
  border-radius: 0 !important;
  background-color: transparent !important;
  background-image: linear-gradient(to right, var(--primary-color, currentColor), var(--primary-color, currentColor)) !important;
  background-size: 100% 1px !important;
  background-position: left bottom !important;
  background-repeat: no-repeat !important;
  box-shadow: none !important;
  outline: none !important;
  transform: none !important;
  clip-path: none !important;
}
</style>

<style id="auth-inputs-straight-underline-match">
/* 初期パスコード・本人確認パスコード・合言葉・ヒント欄の下線を直線に統一 */
html body #recovery-fix-pass,
html body #recovery-keyword,
html body #setup-fix-pass,
html body #setup-keyword,
html body #setup-hint {
  border: 0 !important;
  border-bottom: 1px solid var(--primary-color, #888) !important;
  border-radius: 0 !important;
  box-shadow: none !important;
  outline: none !important;
  background-image: none !important;
}
html body #recovery-fix-pass:focus,
html body #recovery-keyword:focus,
html body #setup-fix-pass:focus,
html body #setup-keyword:focus,
html body #setup-hint:focus,
html body #recovery-fix-pass:focus-visible,
html body #recovery-keyword:focus-visible,
html body #setup-fix-pass:focus-visible,
html body #setup-keyword:focus-visible,
html body #setup-hint:focus-visible {
  border: 0 !important;
  border-bottom: 1px solid var(--primary-color, #888) !important;
  border-radius: 0 !important;
  box-shadow: none !important;
  outline: none !important;
}
</style>


<style id="restore-first-passcode-screen-input-original-underline">
/* 最初のパスコード照合画面だけ、入力欄を元の枠線デザインに戻す。他の認証入力欄は直線下線のまま維持。 */
html body #lock-screen #pass-input,
html body #lock-screen #pass-input:hover,
html body #lock-screen #pass-input:focus,
html body #lock-screen #pass-input:focus-visible {
  -webkit-appearance: auto !important;
  appearance: auto !important;
  border: 2px solid var(--primary-color) !important;
  border-radius: 8px !important;
  background-color: var(--card-bg) !important;
  background-image: none !important;
  color: var(--text-color) !important;
  box-shadow: none !important;
  outline: none !important;
}
</style>


<style id="schedule-format-toolbar-no-gray-background">
/* 予定ページの太字・斜体ツールバー背面の灰色をなくす */
#schedule-format-toolbar {
    background: transparent !important;
    padding: 0 !important;
    border-radius: 0 !important;
}
</style>




<style id="diary-list-two-line-preview-with-linebreaks">
/* 日記一覧の本文プレビュー：実際の改行を保持し、表示は最大2行 */
#all-diaries-list .diary-preview {
    white-space: normal !important;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    overflow: hidden;
}
#all-diaries-list .diary-preview br {
    display: block;
    content: "";
}
</style>

</body></html>`;
}
function downloadHtmlFile(html,filename){const blob=new Blob([html],{type:'text/html;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=filename;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);}
async function exportCurrentViewerDiaryHtml(event){
 if(event){event.stopPropagation();event.preventDefault();}
 const id=window.currentViewerDiaryId;
 if(id==null)return;
 const diary=diaryMap.get(id)||diaries.find(d=>String(d.id)===String(id));
 if(!diary)return;
 const title=diary.title||'無題';
 const date=diary.date||getLocalDateString(new Date());
 downloadHtmlFile(
   buildDiaryExportHtml([diary],{title:'いちにち日記',includeSearch:false}),
   `dejicho_${date}_${sanitizeFilename(title)||'diary'}.html`
 );
 const exportedDiaryIds = Array.isArray(config.viewerHtmlExportedDiaryIds) ? config.viewerHtmlExportedDiaryIds.map(String) : [];
 const exportedId = String(id);
 if (!exportedDiaryIds.includes(exportedId)) exportedDiaryIds.push(exportedId);
 config.viewerHtmlExportedDiaryIds = exportedDiaryIds;
 await saveConfig();
 const exportButton = document.getElementById('viewer-export-btn');
 if (exportButton && String(window.currentViewerDiaryId) === exportedId) {
   exportButton.classList.add('is-exported');
   exportButton.setAttribute('aria-pressed', 'true');
 }
 alert('この日記をHTML形式で書き出しました。');
}

function sanitizeFilename(value){
 return String(value||'').replace(/[\\/:*?"<>|]/g,'_').replace(/[\x00-\x1F]/g,'_').trim().slice(0,80);
}

async function exportAllDiariesHtml(){
 downloadHtmlFile(buildDiaryExportHtml(diaries||[],{title:'すべての日記'}),`dejicho_all_diaries_${getLocalDateString(new Date())}.html`);
 config.lastBackup=Date.now();await saveConfig();if(document.getElementById('view-home')?.classList.contains('active'))renderNotifications();alert('全日記をHTML形式で書き出しました。');
}

async function exportData(){
 // UI上のdisabledだけに依存せず、実行時にも自動同期の利用状態を確認する。
 if (autoBackupSyncInProgress || await isAutomaticBackupUsable()) return;
 try {
   if (!config.recoverySet || !config.authRecoveryPassHash) {
     alert('JSONバックアップには「本人確認パスコード」の認証が必要です。先に設定してください。');
     return;
   }
   // バックアップ用鍵と端末内データ鍵の両方を、本人確認パスコードで復元できるようにする。
   if (!config.manualBackupKeyWrap || !(await hasPortableBackupKey()) || !(await getInternalDataKeyBackupEnvelope())) {
     const password = prompt('バックアップと端末間移行の暗号鍵を保護するため、本人確認パスコードを入力してください。復元時にも必要です。');
     if (password === null) return;
     if (!password || !await verifyAuthSecret(password, config.authRecoveryPassHash)) {
       alert('本人確認パスコードが一致しません。バックアップを中止しました。');
       return;
     }
     if (!config.manualBackupKeyWrap || !(await hasPortableBackupKey())) {
       const portableKey = await createPortableBackupKey(password);
       await storePortableBackupKey(portableKey.rawKey);
       config.manualBackupKeyWrap = portableKey.keyWrap;
       delete config.manualBackupKey;
     }
     if (!(await getInternalDataKeyBackupEnvelope())) await ensureInternalDataKeyRecoveryWrap(password);
     await saveConfig();
   }
   const backupConfig={...config};
   delete backupConfig.password;
   delete backupConfig.customRecoveryPass;
   delete backupConfig.customRecoveryWord;
   delete backupConfig.authPasswordHash;
   delete backupConfig.authRecoveryPassHash;
   delete backupConfig.authRecoveryWordHash;
   delete backupConfig.recoverySet;
   delete backupConfig.customRecoveryHint;
   delete backupConfig.encryptedAuthBackup;
   delete backupConfig.manualBackupKey;
   delete backupConfig.manualBackupKeyWrap;
   const backupDiaries=diaries.map(diary=>{const cleanDiary={...diary};delete cleanDiary.searchText;return cleanDiary;});
   const payload={version:2,exportedAt:new Date().toISOString(),diaries:backupDiaries,schedules,memos,config:backupConfig,encryptedAuth:config.encryptedAuthBackup||null,internalDataKeyEnvelope:await getInternalDataKeyBackupEnvelope()};
   const envelope=await encryptBackupWithLocalKey(payload);
   const blob=new Blob([JSON.stringify(envelope)],{type:'application/json'});
   const a=document.createElement('a'),dateStr=getLocalDateString(new Date());
   a.href=URL.createObjectURL(blob);a.download=`dejicho_manual_backup_${dateStr}.json`;document.body.appendChild(a);a.click();a.remove();
   setTimeout(()=>URL.revokeObjectURL(a.href),1000);
   config.lastBackup=Date.now();await saveConfig();
   await updateManualBackupUI();
   alert('バックアップをダウンロードしました。\n復元には本人確認パスコードが必要です。');
   if(document.getElementById('view-home')?.classList.contains('active'))renderNotifications();
 } catch (error) {
   console.error('バックアップの作成に失敗しました。:', error);
   alert('バックアップを作成できませんでした。データは変更されていません。');
 }
}

async function importData(e) {
    const file = e.target.files[0];
    e.target.value = '';
    if (!file) return;
    try {
        let imported = JSON.parse(await file.text());
        if (imported && imported.format === 'dejicho-encrypted-backup') {
            const password = prompt('このバックアップを作成したときに設定されていた「本人確認パスコード」を入力してください。');
            if (password === null) return;
            try {
                imported = await decryptBackupWithPassword(imported, password);
            } catch (decryptError) {
                console.error('バックアップの復号に失敗しました。:', decryptError);
                alert('本人確認パスコードが違うか、バックアップファイルが破損しています。データは変更されていません。');
                return;
            }
        }
        if (!Array.isArray(imported.diaries) || !Array.isArray(imported.schedules) || !Array.isArray(imported.memos)) throw new Error('バックアップ形式が正しくありません');
        if (!confirm('データを上書きしますか？現在のデータはバックアップ内容に置き換わります。')) return;
        await importDataObject(imported);
        alert('データの読み込みが完了しました。');
        location.reload();
    } catch (err) { console.error(err); alert('無効なファイル形式です。データは変更されていません。'); }
}

async function startFullInitialization() {
    if (!confirm("【警告】\nすべてのデータを完全に消去しますか？\nこの操作は取り消せません。")) return;

    const currentPassInput = prompt("【パスコード認証】\n現在使用中のパスコードを入力してください。");
    if (!currentPassInput || !await verifyAuthSecret(currentPassInput, config.authPasswordHash)) {
        alert("現在のパスコードが一致しない、またはキャンセルされました。初期化を中止します。");
        return;
    }

    const userInput = prompt("【本人確認パスコード認証】\n本人確認が必要です。\n設定した「本人確認パスコード」を入力してください。");
    if (!userInput || !await verifyAuthSecret(userInput, config.authRecoveryPassHash)) {
        alert("本人確認パスコードが一致しない、またはキャンセルされました。初期化を中止します。");
        return;
    }

    const recoveryHint = (typeof config.customRecoveryHint === 'string' && config.customRecoveryHint.trim())
        ? config.customRecoveryHint.trim()
        : 'ヒントは設定されていません。';
    const recoveryWordInput = prompt(`【合言葉認証】\n設定した合言葉を入力してください。\n合言葉のヒント：${recoveryHint}`);
    if (!recoveryWordInput || !config.authRecoveryWordHash || !await verifyAuthSecret(recoveryWordInput, config.authRecoveryWordHash)) {
        alert("合言葉が一致しない、またはキャンセルされました。初期化を中止します。");
        return;
    }

    const finalCheck = prompt("【最終確認】\n認証されました。\n本当に全データを削除する場合は大文字で「DELETE」と入力してください。\n記録をすべて抹消する準備は整いましたか？");
    if (finalCheck !== "DELETE") {
        alert("初期化を中止しました。");
        return;
    }

    try {
        // 全データ削除はバックアップ保存先の接続状態に依存させない。
        // 削除前の強制同期や鍵移行の認証要求が、削除そのものを妨げないようにする。
        fullInitializationInProgress = true;
        autoBackupSyncQueued = false;

        // 進行中の同期だけを完了させてからDBを閉じる。新しい同期は上のフラグで停止済み。
        if (autoBackupSyncInProgress) {
            await new Promise((resolve, reject) => {
                const started = Date.now();
                const check = () => {
                    if (!autoBackupSyncInProgress) return resolve();
                    if (Date.now() - started > 10000) return reject(new Error('自動バックアップ処理が終了しませんでした'));
                    setTimeout(check, 100);
                };
                check();
            });
        }

        // DB接続はclearDatabase()内で全ストアを消去した後に閉じる。
        // ここで先に閉じると、消去トランザクションを開始できず初期化が失敗する。
        await clearDatabase();
        alert("すべてのデータが初期化されました。次回起動時は初期パスコード設定から始まります。既存のバックアップJSONファイル自体は削除されません。");
        if (fullResetChannel) { try { fullResetChannel.postMessage({ type: 'complete' }); } catch (_) {} }
        location.reload();
    } catch (error) {
        console.error("全データ初期化に失敗しました:", error);
        fullInitializationInProgress = false;
        if (!db) {
            try { await initDB(); } catch (reopenError) {
                console.error('初期化失敗後のDB再接続にも失敗しました:', reopenError);
            }
        }
        alert("削除を完了できませんでした。ほかのでじ帖のタブを閉じてから、ページを再読み込みしてもう一度お試しください。");
    }
}

function clearDatabase() {
    return new Promise((resolve, reject) => {
        // 先に全タブへ停止を通知する。受信側はDB接続を閉じ、完了通知で再読み込みする。
        if (fullResetChannel) {
            try { fullResetChannel.postMessage({ type: 'prepare' }); } catch (_) {}
        }

        const finish = (error) => {
            if (error) reject(error);
            else {
                db = null;
                // このページに残っているメモリ上のデータ・鍵も破棄する。
                diaries = [];
                schedules = [];
                memos = [];
                config = {};
                internalDataKeyPromise = null;
                internalDataKeyRawBytes = null;
                if (typeof portableBackupKeyPromise !== 'undefined') portableBackupKeyPromise = null;
                if (typeof invalidateCaches === 'function') invalidateCaches();
                if (typeof refreshStorageUsageDisplay === 'function') void refreshStorageUsageDisplay();
                console.log('でじ帖の全ストアを空にし、暗号鍵と設定を含む保存データを初期化しました。');
                resolve();
            }
        };

        // DB全体の削除だけに頼ると、他タブの接続でdeleteDatabaseがblockedになり、
        // 削除が完了しない場合がある。まず全ストアを1トランザクションで空にする。
        // これにより、DB削除が遅延しても日記・予定・メモ・設定・暗号鍵は残らない。
        const clearAllStores = () => {
            if (!db) return Promise.reject(new Error('初期化対象のデータベース接続がありません'));
            return new Promise((resolveClear, rejectClear) => {
                let tx;
                try {
                    const storeNames = Array.from(db.objectStoreNames);
                    if (!storeNames.length) return resolveClear();
                    tx = db.transaction(storeNames, 'readwrite');
                    for (const name of storeNames) tx.objectStore(name).clear();
                    tx.oncomplete = () => resolveClear();
                    tx.onerror = () => rejectClear(tx.error || new Error('保存データの消去に失敗しました'));
                    tx.onabort = () => rejectClear(tx.error || new Error('保存データの消去が中断されました'));
                } catch (error) { rejectClear(error); }
            });
        };

        (async () => {
            try {
                // 他タブがprepare通知を受け取ってDBを閉じる時間を確保。
                await new Promise(resolveWait => setTimeout(resolveWait, 250));
                await clearAllStores();

                // 全ストアの消去が確定してからDB自体も削除する。
                if (db) { try { db.close(); } catch (_) {} db = null; }
                let request;
                try { request = indexedDB.deleteDatabase(DB_NAME); }
                catch (error) { return finish(error); }

                let settled = false;
                let blockedTimer = null;
                const complete = (error) => {
                    if (settled) return;
                    settled = true;
                    if (blockedTimer) clearTimeout(blockedTimer);
                    // deleteDatabaseがblockedでも、先行する全ストアclearは完了済み。
                    // 空DBが残るだけなので、初期化成功として次回起動時に新規設定へ進める。
                    finish(error || null);
                };
                request.onsuccess = () => complete();
                request.onerror = () => complete(request.error || new Error('データベースの削除に失敗しました'));
                request.onblocked = () => {
                    console.warn('別タブのDB接続が残っています。全ストアの消去は完了しているため、接続解放を待っています。');
                    blockedTimer = setTimeout(() => complete(), 3000);
                };
            } catch (error) {
                finish(error);
            }
        })();
    });
}


        let searchTimer;

document.getElementById('search-input').addEventListener('input', () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
        diaryPage = 1;
        viewStateSet('savedDiaryPage', '1');
        renderDiaryList();
    }, 300);
});
    
function showRecoverySetup() {
    if (document.getElementById('recovery-setup-ui')) return;

    const recoveryHtml = `
        <div id="recovery-setup-ui" class="card" style="border: 2px solid var(--primary-color); animation: fadeIn 0.3s; margin-top: 10px;">
            <h3 style="color:var(--primary-color); margin-top:0;">🛡️ 本人確認の設定</h3>
            <p style="font-size: 0.85rem; color: #d32f2f; font-weight: bold; background: #ffebee; padding: 10px; border-radius: 8px;">
                【重要】この設定は一度しか行えません。忘れると二度と復旧できないため、必ずスクリーンショットなどで記録を残してください。
            </p>
            <div style="margin-bottom:10px;">
                <input type="text" id="setup-fix-pass" placeholder="本人確認パスコード" style="width:100%; padding:8px 2px; border:none; border-bottom:1px solid var(--primary-color); border-radius:0; background:transparent; color:var(--text-color, inherit); outline:none; box-shadow:none; box-sizing:border-box;">
            </div>
            <div style="margin-bottom:10px;">
                <input type="text" id="setup-keyword" placeholder="合言葉" style="width:100%; padding:8px 2px; border:none; border-bottom:1px solid var(--primary-color); border-radius:0; background:transparent; color:var(--text-color, inherit); outline:none; box-shadow:none; box-sizing:border-box;">
            </div>
            <div style="margin-bottom:10px;">
                <input type="text" id="setup-hint" placeholder="合言葉のヒント" style="width:100%; padding:8px 2px; border:none; border-bottom:1px solid var(--primary-color); border-radius:0; background:transparent; color:var(--text-color, inherit); outline:none; box-shadow:none; box-sizing:border-box;">
            </div>
            <button class="btn btn-primary" style="width:100%; margin-bottom:8px;" onclick="saveRecoverySettings()">設定を確定して保存</button>
            <button class="forget-btn" style="width:100%;" onclick="hideRecoverySetup()">あとで設定する</button>
        </div>
    `;


    const area = document.getElementById('notification-area');
    area.onclick = null;
    area.style.cursor = 'default';
    area.insertAdjacentHTML('beforeend', recoveryHtml);

    // 本人確認設定の入力欄では、Enterで次の欄へ順番に移動する。
    const setupFields = [
        document.getElementById('setup-fix-pass'),
        document.getElementById('setup-keyword'),
        document.getElementById('setup-hint')
    ].filter(Boolean);

    setupFields.forEach((field, index) => {
        field.addEventListener('keydown', event => {
            if (event.key !== 'Enter' || event.isComposing) return;
            event.preventDefault();

            const nextField = setupFields[index + 1];
            if (nextField) {
                nextField.focus();
            } else {
                // 最後の入力欄では、次の操作である保存ボタンへフォーカスする。
                const saveButton = document.querySelector('#recovery-setup-ui button[onclick="saveRecoverySettings()"]');
                if (saveButton) saveButton.focus();
            }
        });
    });

    const ui = document.getElementById('recovery-setup-ui');
    if (ui) {
        ui.style.opacity = '0';
        setTimeout(() => {
            ui.style.transition = 'opacity 0.2s ease-in';
            ui.style.opacity = '1';
        }, 10);
    }
}

       function hideRecoverySetup() {
    const ui = document.getElementById('recovery-setup-ui');
    const area = document.getElementById('notification-area');
    
    if (!ui || !area) return;

    ui.style.transition = 'opacity 0.2s ease-out';
    area.style.transition = 'opacity 0.2s ease-out';
    
    ui.style.opacity = '0';
    area.style.opacity = '0';

    setTimeout(() => {
        ui.remove();
        
        renderNotifications();
        
        setTimeout(() => {
            area.style.transition = 'opacity 0.4s ease-in';
            area.style.opacity = '1';
        }, 50);
    }, 320);
}
async function saveRecoverySettings() {
    const pass = document.getElementById('setup-fix-pass').value;
    const word = document.getElementById('setup-keyword').value;
    const hint = document.getElementById('setup-hint').value;

    if (!pass || !word || !hint) {
        alert('本人確認パスコード、合言葉、ヒントのすべてを入力してください。');
        return;
    }

    if (!confirm('一度設定すると変更できません。忘却防止の記録を残しましたか？')) return;

    try {
        // ここではまだ本人確認設定を「完了」にしない。
        // データ保存先の設定まで成功した時点で初めて完了とする。
        const portableKey = await createPortableBackupKey(pass);
        await ensureInternalDataKeyRecoveryWrap(pass);
        const pending = {
            authRecoveryPassHash: await hashAuthSecret(pass),
            authRecoveryWordHash: await hashAuthSecret(word),
            customRecoveryHint: hint,
            recoveryPassForBackup: pass,
            recoveryWordForBackup: word,
            manualBackupKey: portableKey.rawKey,
            manualBackupKeyWrap: portableKey.keyWrap
        };
        window.pendingRecoverySetup = pending;

        const ui = document.getElementById('recovery-setup-ui');
        if (ui) {
            ui.style.transition = 'opacity 0.2s ease-out';
            ui.style.opacity = '0';
            setTimeout(() => {
                ui.remove();
                showBackupDestinationSetup();
            }, 220);
        } else {
            showBackupDestinationSetup();
        }
    } catch (error) {
        console.error(error);
        alert(error.message || '本人確認情報の準備に失敗しました。');
    }
}

async function completeRecoverySetupWithoutAutoBackup() {
    const pending = window.pendingRecoverySetup;
    if (!pending) {
        renderNotifications();
        return;
    }
    try {
        config.recoverySet = true;
        config.authRecoveryPassHash = pending.authRecoveryPassHash;
        config.authRecoveryWordHash = pending.authRecoveryWordHash;
        config.customRecoveryHint = pending.customRecoveryHint;
        await storePortableBackupKey(pending.manualBackupKey);
        config.manualBackupKeyWrap = pending.manualBackupKeyWrap;
        delete config.manualBackupKey;
        config.encryptedAuthBackup = await encryptBackupAuth(config, pending.recoveryPassForBackup, pending.recoveryWordForBackup);
        if (config.encryptedAuthBackup) {
            config.encryptedAuthBackup.primaryPasswordUpdate = await encryptPrimaryPasswordUpdate(config.authPasswordHash, pending.recoveryPassForBackup);
        }
        delete config.customRecoveryPass;
        delete config.customRecoveryWord;
        delete pending.recoveryPassForBackup;
        delete pending.recoveryWordForBackup;
        delete pending.manualBackupKey;
        delete pending.manualBackupKeyWrap;
        await saveConfig();
        window.pendingRecoverySetup = null;
        renderNotifications();
        alert('本人確認の設定が完了しました。\nこのブラウザでは自動バックアップを利用できないため、設定画面の「バックアップ」から手動で保存できます。');
    } catch (error) {
        console.error(error);
        alert(error.message || '本人確認設定を完了できませんでした。');
    }
}

function showBackupDestinationSetup() {
    if (!supportsAutomaticBackup()) {
        completeRecoverySetupWithoutAutoBackup();
        return;
    }
    const area = document.getElementById('notification-area');
    if (!area) return;

    area.onclick = null;
    area.style.cursor = 'default';
    area.style.background = 'var(--accent-color)';
    area.style.transition = 'opacity 0.2s ease-out, transform 0.2s ease-out';
    area.style.opacity = '1';
    area.style.transform = 'translateY(0)';

    area.innerHTML = `
        <div id="backup-destination-setup-ui" class="card" style="border:2px solid var(--primary-color); animation:fadeIn 0.3s; margin-top:10px; color:var(--text-color);">
            <h3 style="color:var(--primary-color); margin-top:0;">💾 データ保存先を決定</h3>

            <p style="font-size:0.88rem; line-height:1.7; margin-bottom:10px; color:var(--text-color);">
                本人確認の設定を完了する前に、でじ帖の大切なデータを自動保存する場所を決めます。
            </p>

            <p style="font-size:0.84rem; line-height:1.7; opacity:0.9; margin-bottom:14px; color:var(--text-color);">
                「保存フォルダを選択」を押すとフォルダ選択画面が開きます。
                選択したフォルダに <strong>dejicho_auto_backup.json</strong> を自動作成し、
                日記・メモ・予定などの変更があるたびに最新の状態へ自動保存します。
                一度設定すれば、次回から保存先を指定する必要はありません。
            </p>

            <button class="btn btn-primary" style="width:100%; margin-bottom:8px;" onclick="completeBackupDestinationSetup()">保存フォルダを選択</button>
        </div>
    `;
    area.style.display = 'block';
}

async function completeBackupDestinationSetup() {
    const pending = window.pendingRecoverySetup;
    if (!pending) {
        renderNotifications();
        return;
    }

    const button = document.querySelector('#backup-destination-setup-ui button');
    if (button) {
        button.disabled = true;
        button.textContent = '保存先を設定中…';
    }

    try {
        // 保存先の初回作成時点から、本人確認パスコードで復号できる鍵を使用する。
        // 失敗してもpending内に鍵を保持するため、設定をやり直せる。
        await storePortableBackupKey(pending.manualBackupKey);
        config.manualBackupKeyWrap = pending.manualBackupKeyWrap;
        delete config.manualBackupKey;
        const success = await configureAutoBackupFile();
        if (!success) {
            if (button) {
                button.disabled = false;
                button.textContent = '保存フォルダを選択';
            }
            return;
        }

        // JSONへの初回保存に加えて、IndexedDBへの本人確認設定保存まで
        // 成功してからセットアップ完了として扱う。
        config.recoverySet = true;
        config.authRecoveryPassHash = pending.authRecoveryPassHash;
        config.authRecoveryWordHash = pending.authRecoveryWordHash;
        config.customRecoveryHint = pending.customRecoveryHint;
        config.manualBackupKeyWrap = pending.manualBackupKeyWrap;
        delete config.manualBackupKey;
        config.encryptedAuthBackup = await encryptBackupAuth(config, pending.recoveryPassForBackup, pending.recoveryWordForBackup);
        if (config.encryptedAuthBackup) {
            config.encryptedAuthBackup.primaryPasswordUpdate =
                await encryptPrimaryPasswordUpdate(config.authPasswordHash, pending.recoveryPassForBackup);
        }
        delete config.customRecoveryPass;
        delete config.customRecoveryWord;
        delete pending.recoveryPassForBackup;
        delete pending.recoveryWordForBackup;
        delete pending.manualBackupKey;
        delete pending.manualBackupKeyWrap;

        try {
            await saveConfig();
        } catch (saveError) {
            // DB保存に失敗した場合は、本人確認設定を未確定へ戻す。
            config.recoverySet = false;
            delete config.authRecoveryPassHash;
            delete config.authRecoveryWordHash;
            delete config.customRecoveryHint;
            throw saveError;
        }

        // IndexedDB保存まで成功してからpending状態を解除。
        window.pendingRecoverySetup = null;

        // 初回同期時は本人確認設定の確定前なので、確定後に認証情報も含めて再同期する。
        await syncAutoBackupFile(true, true, false);

        // 自動バックアップ設定後は手動バックアップUIを非表示にする。
        updateManualBackupUI();

        // 先に完了ダイアログを表示し、ユーザーがOKを押した後に
        // 初期設定の通知をフェードアウトさせる。
        alert('本人確認とデータ保存先の設定が完了しました。\n以後、データの変更は自動的にJSONへ同期されます。');

        const area = document.getElementById('notification-area');
        const ui = document.getElementById('backup-destination-setup-ui');

        if (area) {
            // 他の通知フェードアウトと同じ 0.28 秒に統一。
            area.style.transition = 'opacity 0.28s ease-out, transform 0.28s ease-out';
            area.style.opacity = '0';
            area.style.transform = 'translateY(-6px)';
        }
        if (ui) {
            ui.style.transition = 'opacity 0.28s ease-out, transform 0.28s ease-out';
            ui.style.opacity = '0';
            ui.style.transform = 'translateY(-6px)';
        }

        // フェードアウト完了後、通知エリアを透明のまま再描画する。
        // 先にopacityを戻すと、再描画前の古い通知が一瞬だけ再表示されることがある。
        setTimeout(async () => {
            if (!area) {
                await renderNotifications();
                return;
            }

            // 再描画時のCSS slideDownとopacity切替が競合しないよう、アニメーションを一時停止。
            area.style.animation = 'none';
            area.style.transition = 'none';
            area.style.opacity = '0';
            area.style.transform = '';
            area.onclick = null;
            void area.offsetHeight;

            await renderNotifications();

            if (area.style.display !== 'none') {
                // animationを空文字に戻すとCSSのslideDownが再実行され、
                // フェードイン後に二度目の表示アニメーションが起きる。
                // 初期設定完了後はこの通知エリアでCSSアニメーションを再発火させない。
                area.style.animation = 'none';
                area.style.opacity = '0';
                area.style.transform = 'translateY(0)';
                void area.offsetHeight;
                area.style.transition = 'opacity 0.2s ease-in';
                requestAnimationFrame(() => {
                    area.style.opacity = '1';
                    setTimeout(() => {
                        // transitionだけ解除し、animation:noneは維持する。
                        area.style.transition = '';
                        area.style.opacity = '1';
                        area.style.transform = 'translateY(0)';
                    }, 220);
                });
            } else {
                area.style.opacity = '0';
                area.style.transform = 'translateY(0)';
                area.style.transition = 'none';
                area.style.animation = 'none';
            }
        }, 280);

    } catch (error) {
        console.error(error);
        alert(error.message || 'データ保存先の設定を完了できませんでした。');
        if (button) {
            button.disabled = false;
            button.textContent = '保存フォルダを選択';
        }
    }
}


/* ===== メモ機能 ===== */
function getMemoTabName(tabId) {
    const tab = memoTabs.find(t => t.id === tabId);
    return tab ? tab.name : 'メモ';
}

function normalizeMemoPlainText(htmlContent) {
    const div = document.createElement('div');
    div.innerHTML = htmlContent || '';

    // 編集画面で入力した改行（br・ブロック要素）を一覧プレビューにも反映する。
    div.querySelectorAll('br').forEach(br => br.replaceWith(document.createTextNode('\n')));

    const blockTags = new Set(['DIV', 'P', 'LI', 'BLOCKQUOTE', 'H1', 'H2', 'H3', 'H4', 'H5', 'H6']);
    function collectText(node) {
        if (node.nodeType === Node.TEXT_NODE) return node.nodeValue || '';
        if (node.nodeType !== Node.ELEMENT_NODE && node.nodeType !== Node.DOCUMENT_FRAGMENT_NODE) return '';

        let text = '';
        node.childNodes.forEach(child => { text += collectText(child); });
        if (node.nodeType === Node.ELEMENT_NODE && blockTags.has(node.tagName)) text += '\n';
        return text;
    }

    return collectText(div)
        .replace(/\r\n?/g, '\n')
        .replace(/[\t ]+\n/g, '\n')
        .replace(/\n[\t ]+/g, '\n')
        .replace(/^\n+|\n+$/g, '')
        .trim();
}

function formatMemoDate(timestamp) {
    const d = new Date(Number(timestamp) || Date.now());
    const pad = n => String(n).padStart(2, '0');
    return `${d.getFullYear()}/${pad(d.getMonth()+1)}/${pad(d.getDate())}`;
}

function renderMemoTabs() {
    // メモはタブを使わず、全件を1つの一覧で管理します。
}

function sortMemos(items) {
    // 作成日時の古い順に並べ、新しいメモは一覧の下に追加されるようにします。
    // 編集しても並び順が変わらないよう、更新日時ではなく作成日時を基準にします。
    return [...items].sort((a, b) => {
        const at = Number(a.createdAt || a.updatedAt || 0);
        const bt = Number(b.createdAt || b.updatedAt || 0);
        return at - bt;
    });
}

function renderMemoPage() {
    const current = sortMemos(memos.filter(m => m));
    const countEl = document.getElementById('memo-total-count');
    const list = document.getElementById('memo-list');
    const empty = document.getElementById('memo-empty');
    if (!list || !empty) return;

    if (countEl) countEl.textContent = `メモ ${current.length} / 5 件`;

    const newBtn = document.querySelector('.memo-new-btn');
    if (newBtn) {
        const limitReached = memos.length >= 5;
        newBtn.disabled = limitReached;
        newBtn.setAttribute('aria-disabled', limitReached ? 'true' : 'false');
        newBtn.title = limitReached ? 'メモは最大5個までです' : '新規作成';
    }

    if (!current.length) {
        list.innerHTML = '';
        empty.style.display = 'block';
        return;
    }

    empty.style.display = 'none';
    list.innerHTML = current.map(m => {
        // 一覧プレビューでは本文構造を変更せず、正規化したテキストの1行目だけを表示する。
        const normalizedPreview = normalizeMemoPlainText(m.content || '');
        const preview = normalizedPreview.split('\n', 1)[0];
        const checklist = Array.isArray(m.checklist) ? m.checklist : [];
        const done = checklist.filter(i => i && i.done).length;
        return `
            <article class="memo-card" onclick="openMemoViewer(${Number(m.id)})">
                <div class="memo-card-top">
                    <h4 class="memo-card-title">${escapeHTML(m.title || '無題')}</h4>
                    <span class="memo-card-date">${escapeHTML(formatMemoDate(m.updatedAt))}</span>
                </div>
                <p class="memo-card-preview">${escapeHTML(preview || '本文はありません')}</p>
                ${checklist.length ? `<div class="memo-card-checklist">☑ ${done}/${checklist.length} 完了</div>` : ''}
            </article>`;
    }).join('');
}

function openMemoPage() {
    switchTab('memos');
}

function closeMemoPage() {
    switchTab(lastTabId && lastTabId !== 'memos' ? lastTabId : 'home');
}

async function switchMemoTab() {
    renderMemoPage();
    window.scrollTo(0,0);
}

async function saveMemoTabsConfig() {
    // 旧バージョンのタブ設定との互換性のため関数だけ残します。
}

function countMemoText(htmlContent) {
    const temp = document.createElement('div');
    temp.innerHTML = htmlContent || '';
    return (temp.textContent || temp.innerText || '').length;
}

function updateMemoPlaceholderState(content = document.getElementById('memo-content')) {
    if (!content) return;
    // Enterで作った意図的な空行は、疑似プレースホルダーを隠したままにする。
    const intentionalBlankLine = content.classList.contains('editor-empty-line');
    const hasVisibleContent = intentionalBlankLine || (content.textContent || '').trim().length > 0 ||
        !!content.querySelector('img, video, audio, iframe, table, input, .memo-checklist-item');
    content.classList.toggle('memo-content-empty', !hasVisibleContent);
}

function updateMemoCharCount() {
    const content = document.getElementById('memo-content');
    const count = document.getElementById('memo-editor-char-count');
    if (content && count) count.textContent = `${countMemoText(content.innerHTML)}文字`;
    updateMemoPlaceholderState(content);
}

function updateMemoViewerCharCount(htmlContent) {
    const count = document.getElementById('memo-viewer-char-count');
    if (count) count.textContent = `${countMemoText(htmlContent)}文字`;
}

function linkifyMemoHTML(html) {
    return linkifyViewerContent(html || '');
}

// 編集画面では自動リンクを解除し、通常の文字として編集できるようにする。
function removeGeneratedLinksForEditing(html) {
    const box = document.createElement('div');
    box.innerHTML = sanitizeRichHtml(html || '');
    box.querySelectorAll('a').forEach(link => {
        const text = link.textContent || '';
        const href = (link.getAttribute('href') || '').trim();
        const generatedHashtag = /^#[\p{L}\p{N}_-]+(?:（[^（）\s]*）|\([^()\s]*\))?$/u.test(text) &&
            /^https?:\/\/(?:www\.)?google\.com\/search\?/i.test(href);
        const generatedUrl = /^(?:(?:https?:)?\/\/|www\.)\S+$/i.test(text) && !!href;
        if (link.classList.contains('auto-link') || link.classList.contains('hashtag-link') || generatedHashtag || generatedUrl) {
            link.replaceWith(document.createTextNode(text));
        }
    });
    return box.innerHTML;
}

function openMemoViewer(id) {
    const memo = memos.find(m => String(m.id) === String(id));
    if (!memo) return;
    currentViewingMemoId = memo.id;
    memoViewerReturnViewId = 'memos';
    const title = document.getElementById('memo-viewer-title');
    const date = document.getElementById('memo-viewer-date');
    const content = document.getElementById('memo-viewer-content');
    const panel = document.getElementById('memo-viewer-checklist');
    const items = document.getElementById('memo-viewer-checklist-items');

    if (title) title.textContent = memo.title || '無題';
    if (date) date.textContent = formatMemoDate(memo.updatedAt);
    const linkedContent = linkifyMemoHTML(memo.content || '');
    if (content) content.innerHTML = linkedContent;
    updateMemoViewerCharCount(linkedContent);
    const checklist = Array.isArray(memo.checklist) ? memo.checklist : [];
    if (panel && items) {
        panel.style.display = checklist.length ? 'block' : 'none';
        items.innerHTML = checklist.map((item, idx) => `
            <label class="memo-viewer-checklist-item ${item.done ? 'is-done' : ''}">
                <input type="checkbox" ${item.done ? 'checked' : ''} onchange="toggleMemoViewerChecklist(${idx}, this.checked)">
                <span>${escapeHTML(item.text || '')}</span>
            </label>
        `).join('');
    }
    switchTab('memo-viewer');
    window.scrollTo(0,0);
}

let currentViewingMemoId = null;
let memoViewerReturnViewId = 'memos';

function toggleMemoViewerChecklist(index, done) {
    const memo = memos.find(m => String(m.id) === String(currentViewingMemoId));
    if (!memo || !Array.isArray(memo.checklist) || !memo.checklist[index]) return;
    memo.checklist[index].done = !!done;
    memo.updatedAt = Date.now();
    saveDataToDB('memos', memo).catch(()=>{});
    renderMemoViewerChecklistOnly(memo);
    if (done) {
        requestAnimationFrame(() => {
            const item = document.querySelector(`#memo-viewer-checklist-items .memo-viewer-checklist-item:nth-child(${index + 1})`);
            if (item) item.classList.add('animate-strike');
        });
    }
    renderMemoPage();
}

function renderMemoViewerChecklistOnly(memo) {
    const items = document.getElementById('memo-viewer-checklist-items');
    if (!items) return;
    const checklist = Array.isArray(memo.checklist) ? memo.checklist : [];
    items.innerHTML = checklist.map((item, idx) => `
        <label class="memo-viewer-checklist-item ${item.done ? 'is-done' : ''}">
            <input type="checkbox" ${item.done ? 'checked' : ''} onchange="toggleMemoViewerChecklist(${idx}, this.checked)">
            <span>${escapeHTML(item.text || '')}</span>
        </label>
    `).join('');
}

function editCurrentMemo() {
    if (currentViewingMemoId == null) return;
    openMemoEditor(currentViewingMemoId);
}

function closeMemoViewer() {
    currentViewingMemoId = null;
    switchTab(memoViewerReturnViewId || 'memos');
}

function openMemoEditor(id = null) {
    // メモ編集ボタンから別画面・別メモへ移る場合も、編集中の内容を先に確認する。
    const activeView = document.querySelector('.view.active');
    if (activeView && (activeView.id === 'view-editor' || activeView.id === 'view-memo-editor')) {
        if (!confirmEditorLeave('page')) return false;
    }
    const activeId = activeView ? activeView.id.replace('view-', '') : 'memos';
    // 編集画面の「戻る」は保存を行わず、必ずメモ一覧へ戻す。
    // 未保存の入力内容を閲覧画面として表示してしまわないよう、
    // 編集開始元が閲覧画面だった場合も一覧へ戻す。
    memoEditorReturnViewId = 'memos';
    currentEditingMemoId = id;
    memoChecklistDraft = [];
    memoChecklistEnabled = false;

    const title = document.getElementById('memo-title-input');
    const content = document.getElementById('memo-content');
    const panel = document.getElementById('memo-checklist-panel');
    const toggle = document.getElementById('memo-checklist-toggle');
    const deleteArea = document.getElementById('memo-delete-area');
    const deleteBtn = document.getElementById('memo-delete-btn');

    if (id != null) {
        const memo = memos.find(m => String(m.id) === String(id));
        if (!memo) return;
        // 編集画面を開いただけでは保存しない。実際の保存操作時にのみ書き込む。
        title.value = memo.title || '';
        content.innerHTML = removeGeneratedLinksForEditing(memo.content || '');
        memoChecklistDraft = Array.isArray(memo.checklist)
            ? memo.checklist.map(i => ({ text: i.text || '', done: !!i.done }))
            : [];
    } else {
        title.value = '';
        content.innerHTML = '';
            memoChecklistDraft = [];
    }

    memoChecklistEnabled = memoChecklistDraft.length > 0;
    panel.style.display = memoChecklistEnabled ? 'block' : 'none';
    toggle.classList.toggle('active', memoChecklistEnabled);
    renderMemoChecklistItems();
    updateMemoCharCount();
    updateMemoPlaceholderState(content);

    if (deleteArea && deleteBtn) {
        deleteArea.style.display = id != null ? 'block' : 'none';
        deleteBtn.onclick = id != null ? () => deleteMemo(id) : null;
    }

    captureEditorSnapshot('memo');
    switchTab('memo-editor');
    setTimeout(() => title.focus(), 80);
}

function toggleMemoChecklistMode() {
    const panel = document.getElementById('memo-checklist-panel');
    const toggle = document.getElementById('memo-checklist-toggle');
    if (!panel || !toggle) return;
    memoChecklistEnabled = !memoChecklistEnabled;
    panel.style.display = memoChecklistEnabled ? 'block' : 'none';
    toggle.classList.toggle('active', memoChecklistEnabled);
    // オフにしても編集中の項目データは保持するが、保存対象からは除外する。
    if (memoChecklistEnabled && !memoChecklistDraft.length) {
        memoChecklistDraft.push({ text: '', done: false });
    }
    renderMemoChecklistItems();
}

function renderMemoChecklistItems() {
    const wrap = document.getElementById('memo-checklist-items');
    if (!wrap) return;
    wrap.innerHTML = memoChecklistDraft.map((item, idx) => `
        <div class="memo-checklist-item ${item.done ? 'is-done' : ''}">
            <input type="checkbox" ${item.done ? 'checked' : ''} onchange="updateMemoChecklistDone(${idx}, this.checked)" aria-label="チェック項目を完了にする">
            <input type="text" value="${escapeHTML(item.text || '')}" placeholder="チェック項目"
                   oninput="updateMemoChecklistText(${idx}, this.value)">
            <button class="memo-checklist-remove" type="button" onclick="removeMemoChecklistItem(${idx})" aria-label="この項目を削除" title="この項目を削除">×</button>
        </div>
    `).join('');
}

function updateMemoChecklistDone(index, done) {
    if (!memoChecklistDraft[index]) return;
    memoChecklistDraft[index].done = !!done;
    renderMemoChecklistItems();
}

function updateMemoChecklistText(index, value) {
    if (!memoChecklistDraft[index]) return;
    memoChecklistDraft[index].text = value;
}

function addMemoChecklistItem() {
    memoChecklistDraft.push({ text: '', done: false });
    const panel = document.getElementById('memo-checklist-panel');
    const toggle = document.getElementById('memo-checklist-toggle');
    memoChecklistEnabled = true;
    panel.style.display = 'block';
    toggle.classList.add('active');
    renderMemoChecklistItems();
    const inputs = document.querySelectorAll('#memo-checklist-items input[type="text"]');
    if (inputs.length) inputs[inputs.length - 1].focus();
}

function removeMemoChecklistItem(index) {
    memoChecklistDraft.splice(index, 1);

    // 最後の項目が削除されたら、チェックリスト機能自体を解除する
    if (memoChecklistDraft.length === 0) {
        const panel = document.getElementById('memo-checklist-panel');
        const toggle = document.getElementById('memo-checklist-toggle');
        memoChecklistEnabled = false;
        if (panel) panel.style.display = 'none';
        if (toggle) toggle.classList.remove('active');
    }

    renderMemoChecklistItems();
}

async function saveMemo() {
    if (editorSaveInProgress) return;
    editorSaveInProgress = true;
    explicitEditorCommitInProgress = true;
    try {
        return await saveMemoInternal();
    } catch (error) {
        console.error('メモ保存エラー:', error);
        alert('メモを保存できませんでした。入力内容はそのまま残しています。\nもう一度お試しください。');
        return false;
    } finally {
        explicitEditorCommitInProgress = false;
        editorSaveInProgress = false;
    }
}

async function saveMemoInternal() {
    const titleEl = document.getElementById('memo-title-input');
    const contentEl = document.getElementById('memo-content');
    if (!titleEl || !contentEl) return;

    const title = titleEl.value.trim() || '無題';
    const content = sanitizeRichHtml(removeGeneratedLinksForEditing(contentEl.innerHTML));
    updateMemoCharCount();
    const checklist = memoChecklistEnabled
        ? memoChecklistDraft
            .map(i => ({ text: String(i.text || '').trim(), done: !!i.done }))
            .filter(i => i.text)
        : [];

    const existing = currentEditingMemoId != null
        ? memos.find(m => String(m.id) === String(currentEditingMemoId))
        : null;

    if (currentEditingMemoId == null && memos.length >= 5) {
        alert('メモは最大5個まで作成できます。');
        return;
    }

    const entry = {
        id: currentEditingMemoId != null ? Number(currentEditingMemoId) : Date.now(),
        tabId: existing ? existing.tabId : null,
        title,
        content,
        checklist,
        createdAt: existing ? (existing.createdAt || Date.now()) : Date.now(),
        updatedAt: Date.now(),
        lastViewed: existing ? (existing.lastViewed || Date.now()) : Date.now()
    };

    await saveDataToDB('memos', entry);
    if (existing) {
        const idx = memos.findIndex(m => String(m.id) === String(currentEditingMemoId));
        if (idx >= 0) memos[idx] = entry;
    } else {
        memos.push(entry);
    }

    // 保存した場合は、新規作成・既存メモの編集を問わず、
    // 保存したメモの閲覧画面へ移動する。
    currentEditingMemoId = null;
    memoChecklistDraft = [];
    memoChecklistEnabled = false;
    pendingEditorSnapshot = null; bypassUnsavedEditorGuard = true;
    renderMemoPage();
    openMemoViewer(entry.id);
}

function cancelMemoEditor() {
    // 編集破棄の確認は未保存の変更がある場合のみ表示する。
    if (!confirmEditorLeave('cancel')) return;
    currentEditingMemoId = null;
    memoChecklistDraft = [];
    memoChecklistEnabled = false;
    bypassUnsavedEditorGuard = true;
    switchTab('memos');
    renderMemoPage();
}

async function deleteMemo(id) {
    if (!confirm('このメモを削除してもよろしいですか？')) return;
    try {
        await deleteFromDB('memos', id);
    } catch (error) {
        console.error('メモの削除に失敗しました:', error);
        alert(error && error.message ? error.message : 'メモを削除できませんでした。もう一度お試しください。');
        return;
    }
    memos = memos.filter(m => String(m.id) !== String(id));
    currentEditingMemoId = null;
    memoChecklistDraft = [];
    memoChecklistEnabled = false;
    // 削除確定後は、編集中の未保存内容を理由に画面遷移を確認しない。
    pendingEditorSnapshot = null;
    bypassUnsavedEditorGuard = true;
    renderMemoPage();
    switchTab('memos');
}

        
// でじ帖内のコピーはプレーンテキストに統一し、背景色・文字色などの書式をコピーしない。
document.addEventListener('copy', function(e) {
    if (!e.clipboardData) return;

    const active = document.activeElement;
    let copiedText = '';

    // input / textarea の選択範囲
    if (active && (active.tagName === 'INPUT' || active.tagName === 'TEXTAREA') &&
        typeof active.selectionStart === 'number' &&
        active.selectionEnd > active.selectionStart) {
        copiedText = active.value.slice(active.selectionStart, active.selectionEnd);
    } else {
        // 通常の文章・contenteditable・閲覧画面の選択範囲
        const selection = window.getSelection();
        if (selection && !selection.isCollapsed) {
            copiedText = selection.toString();
        }
    }

    if (!copiedText) return;

    e.preventDefault();
    e.clipboardData.setData('text/plain', copiedText);
    // text/html は設定しないため、色・背景色・フォント等の装飾は含まれない。
}, true);

document.addEventListener('input', function(e) {
    if (e.target && e.target.id === 'memo-content') updateMemoCharCount();
});
document.addEventListener('paste', function(e) {
    const content = document.getElementById('memo-content');
    if (!content || !e.target || !e.target.closest || !e.target.closest('#memo-content')) return;

    const clipboard = e.clipboardData;
    if (!clipboard) return;
    const text = clipboard.getData('text/plain');
    if (typeof text !== 'string' || text.length === 0) return;

    // HTML全体の再代入や execCommand に頼らず、貼り付け時点の選択範囲へ直接挿入する。
    // innerHTML の再設定はカーソル位置を失わせ、先頭へ戻る原因になる。
    e.preventDefault();
    const selection = window.getSelection();
    let range = null;
    if (selection && selection.rangeCount > 0) {
        const currentRange = selection.getRangeAt(0);
        const startNode = currentRange.startContainer;
        const endNode = currentRange.endContainer;
        if (content.contains(startNode) && content.contains(endNode)) {
            range = currentRange.cloneRange();
        }
    }

    // 選択範囲が取得できない場合も、先頭ではなく本文末尾へ挿入する。
    if (!range) {
        range = document.createRange();
        range.selectNodeContents(content);
        range.collapse(false);
    }

    range.deleteContents();
    const fragment = document.createDocumentFragment();
    const lines = text.replace(/\r\n?/g, '\n').split('\n');
    lines.forEach((line, index) => {
        if (index > 0) fragment.appendChild(document.createElement('br'));
        if (line.length) fragment.appendChild(document.createTextNode(line));
    });

    const lastInsertedNode = fragment.lastChild;
    range.insertNode(fragment);
    if (lastInsertedNode) {
        range.setStartAfter(lastInsertedNode);
    } else {
        range.collapse(true);
    }
    range.collapse(true);
    if (selection) {
        selection.removeAllRanges();
        selection.addRange(range);
    }

    content.dispatchEvent(new InputEvent('input', {
        bubbles: true,
        inputType: 'insertFromPaste',
        data: text
    }));
    updateMemoCharCount();
});

function renderAll() { renderDashboard(); renderDiaryList(); renderCalendar(); renderGallery(); renderTags(); renderBookmarkList(); renderMemoPage(); }

// でじ帖を開いている間の日付変更だけを検知し、過去の日記の表示判定を更新する。
let flashbackObservedDate = getLocalDateString(new Date());
setInterval(() => {
    if (document.visibilityState !== 'visible') return;
    const currentDate = getLocalDateString(new Date());
    if (currentDate === flashbackObservedDate) return;
    flashbackObservedDate = currentDate;
    if (typeof renderDashboard === 'function') renderDashboard();
}, 30000);
        
        function updateViewerCharCount(htmlContent) {
    const countEl = document.getElementById('viewer-char-count');
    if (!countEl) return;
    
    if (countEl.style.display === 'none') return;

    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = htmlContent || '';
    const plainText = tempDiv.textContent || tempDiv.innerText || '';
    
    const count = plainText.length;
    countEl.textContent = `${count} 文字`;
}


let edamameLayer = null;
let edamameInterval = null;
let edamamePaused = false;

const EDAMAME_MAX_CHARS = window.innerWidth < 768 ? 25 : 58;
const EDAMAME_INTERVAL = 450;

function createEdamameChar() {
    if (!edamameLayer) return;
    if (document.body.dataset.theme !== "edamame") return;
    if (document.hidden || edamamePaused) return;
    if (edamameLayer.childElementCount >= EDAMAME_MAX_CHARS) return;

    const el = document.createElement("div");
    el.className = "edamame-float-char";

    // 🟢を基本にし、3%だけ💚にする
    el.textContent = Math.random() < 0.03 ? "💚" : "🟢";

    const size = random(16, 32);
    el.style.fontSize = `${size}px`;

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const side = Math.floor(random(0, 4));
    let sx, sy, ex, ey;

    switch (side) {
        case 0:
            sx = -80; sy = random(-80, vh + 80);
            ex = vw + 80; ey = random(-80, vh + 80);
            break;
        case 1:
            sx = vw + 80; sy = random(-80, vh + 80);
            ex = -80; ey = random(-80, vh + 80);
            break;
        case 2:
            sx = random(-80, vw + 80); sy = -80;
            ex = random(-80, vw + 80); ey = vh + 80;
            break;
        default:
            sx = random(-80, vw + 80); sy = vh + 80;
            ex = random(-80, vw + 80); ey = -80;
            break;
    }

    el.style.setProperty("--sx", `${sx}px`);
    el.style.setProperty("--sy", `${sy}px`);
    el.style.setProperty("--ex", `${ex}px`);
    el.style.setProperty("--ey", `${ey}px`);
    el.style.setProperty("--r", `${random(-360, 360)}deg`);
    el.style.setProperty("--opacity", random(0.28, 0.68));

    const moveDur = random(24, 48);
    const spinDur = random(45, 100);
    el.style.animationDuration = `${moveDur}s, ${spinDur}s`;

    edamameLayer.appendChild(el);
    el.addEventListener("animationend", () => el.remove(), { once: true });
}

function startEdamameFloating() {
    if (edamameLayer) return;

    edamameLayer = document.createElement("div");
    edamameLayer.id = "edamameFloating";
    edamameLayer.className = "edamame-floating-layer";
    document.body.appendChild(edamameLayer);

    // 初期から一気に出し切らず、少しずつ投入して常に「ぽろぽろ」出現するようにする
    const initialCount = edamameIsMobile
        ? Math.min(6, Math.floor(window.innerWidth / 75))
        : Math.min(20, Math.floor(window.innerWidth / 42));
    for (let i = 0; i < initialCount; i++) {
        const timer = setTimeout(() => createEdamameChar(), i * (edamameIsMobile ? 700 : 450));
        edamameInitialTimers.push(timer);
    }

    // 初期投入後も一定間隔で補充し、出現と消滅の波を作らない
    edamameInterval = setInterval(createEdamameChar, EDAMAME_INTERVAL);
}

function stopEdamameFloating() {
    edamameInitialTimers.forEach(timer => clearTimeout(timer));
    edamameInitialTimers = [];
    if (edamameInterval) {
        clearInterval(edamameInterval);
        edamameInterval = null;
    }
    if (edamameLayer) {
        edamameLayer.innerHTML = "";
        edamameLayer.remove();
        edamameLayer = null;
    }
}

let scholarLayer = null;
let scholarInterval = null;
let scholarPaused = false;

const scholarChars =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz" +
    "αβγδεζηθικλμνξοπρστυφχψω!?#$%&¥@.,€0123456789";

const isMobile = window.innerWidth < 768;

const SCHOLAR_MAX_CHARS = isMobile ? 18 : 120;
const SCHOLAR_INTERVAL = isMobile ? 110 : 80;

function random(min, max) {
    return Math.random() * (max - min) + min;
}

function createScholarChar() {
    if (!scholarLayer) return;
    if (document.body.dataset.theme !== "scholar") return;
    if (document.hidden) return;
    if (scholarPaused) return;

    const currentCount = scholarLayer.childElementCount;

    if (currentCount >= SCHOLAR_MAX_CHARS) {
        return;
    }

    const el = document.createElement("div");
    el.className = "scholar-char";

    const sizes = [
        "small",
        "small",
        "medium",
        "medium",
        "medium",
        "large",
        "large"
    ];

    el.classList.add(
        sizes[Math.floor(Math.random() * sizes.length)]
    );

    let text = scholarChars[
        Math.floor(Math.random() * scholarChars.length)
    ];

    if (Math.random() < 0.018) {
        text = ["で", "じ", "帖", "でじ帖"][
            Math.floor(Math.random() * 4)
        ];
    }

    el.textContent = text;

    const side = Math.floor(random(0, 4));
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    let sx, sy, ex, ey;

    switch (side) {
        case 0:
            sx = -200;
            sy = random(-100, vh + 100);
            ex = vw + 200;
            ey = random(-100, vh + 100);
            break;

        case 1:
            sx = vw + 200;
            sy = random(-100, vh + 100);
            ex = -200;
            ey = random(-100, vh + 100);
            break;

        case 2:
            sx = random(-100, vw + 100);
            sy = -200;
            ex = random(-100, vw + 100);
            ey = vh + 200;
            break;

        case 3:
            sx = random(-100, vw + 100);
            sy = vh + 200;
            ex = random(-100, vw + 100);
            ey = -200;
            break;
    }

    el.style.setProperty("--sx", `${sx}px`);
    el.style.setProperty("--sy", `${sy}px`);
    el.style.setProperty("--ex", `${ex}px`);
    el.style.setProperty("--ey", `${ey}px`);
    el.style.setProperty("--r", `${random(-720, 720)}deg`);

    const moveDur = random(18, 45);
    const spinDur = random(40, 120);

    el.style.animationDuration = `${moveDur}s, ${spinDur}s`;
    el.style.opacity = random(0.25, 0.9);

    scholarLayer.appendChild(el);

    el.addEventListener(
        "animationend",
        () => {
            el.remove();
        },
        { once: true }
    );
}

function startScholarFloating() {
    if (scholarLayer) return;

    scholarLayer = document.createElement("div");
    scholarLayer.id = "scholarFloating";
    scholarLayer.className = "scholar-floating-layer";

    document.body.appendChild(scholarLayer);

    const initialCount = isMobile
        ? Math.min(4, Math.floor(window.innerWidth / 90))
        : Math.min(45, Math.floor(window.innerWidth / 24));

    for (let i = 0; i < initialCount; i++) {
        requestAnimationFrame(() => {
            createScholarChar();
        });
    }

    scholarInterval = setInterval(() => {
        createScholarChar();
    }, SCHOLAR_INTERVAL);
}

function stopScholarFloating() {
    if (scholarInterval) {
        clearInterval(scholarInterval);
        scholarInterval = null;
    }

    if (scholarLayer) {
        scholarLayer.innerHTML = "";
        scholarLayer.remove();
        scholarLayer = null;
    }
}


document.addEventListener("visibilitychange", () => {
    scholarPaused = document.hidden;
    edamamePaused = document.hidden;
});

function scheduleThemeEffects() {
    // 起動処理が終わるまでは演出を開始しない。
    if (!startupThemeEffectsReady || themeEffectsFrame) return;

    themeEffectsFrame = requestAnimationFrame(() => {
        themeEffectsFrame = 0;
        const activeTheme = config.theme;

        // 先に不要な演出を停止し、現在のテーマの演出だけを維持する。
        if (activeTheme === "scholar") {
            stopEdamameFloating();
            startScholarFloating();
        } else if (activeTheme === "edamame") {
            stopScholarFloating();
            startEdamameFloating();
        } else {
            stopScholarFloating();
            stopEdamameFloating();
        }
    });
}

function applyTheme() {
    const currentTheme = config.theme;

    // 第1段階：背景・配色・フォントのみ即時反映。認証処理より先に完了させる。
    document.body.setAttribute('data-theme', currentTheme);
    document.body.className = config.font || 'font-standard';

    // 第2段階：起動完了後だけ演出を予約。起動中の重複実行は発生させない。
    scheduleThemeEffects();
}
</script>
<script>


(function setupViewerPhotoPager() {
    const strip = document.getElementById('viewer-images');
    const counter = document.getElementById('viewer-images-counter');
    if (!strip) return;

    let startX = 0;
    let startY = 0;
    let startScroll = 0;
    let baseIndex = 0;
    let axis = null;
    let moved = false;
    let animFrame = 0;
    let suppressClickUntil = 0;
    let wheelLock = false;

    const images = () => Array.from(strip.querySelectorAll('.viewer-img'));
    const width = () => Math.max(strip.clientWidth, 1);
    const maxIndex = () => Math.max(images().length - 1, 0);
    const clampIndex = i => Math.max(0, Math.min(maxIndex(), i));
    const indexFromScroll = () => clampIndex(Math.round(strip.scrollLeft / width()));

    function updateCounter(index = indexFromScroll()) {
        const total = images().length;
        if (!counter) return;
        if (!total) {
            counter.style.display = 'none';
            return;
        }
        counter.style.display = 'flex';
        counter.textContent = `${clampIndex(index) + 1} / ${total}`;
    }

    function cancelAnimation() {
        if (animFrame) {
            cancelAnimationFrame(animFrame);
            animFrame = 0;
        }
    }

    
    
    function goTo(index, animate = true) {
        const targetIndex = clampIndex(index);
        const target = targetIndex * width();
        cancelAnimation();

        if (!animate) {
            strip.scrollLeft = target;
            updateCounter(targetIndex);
            return;
        }

        const from = strip.scrollLeft;
        const distance = target - from;
        if (Math.abs(distance) < 1) {
            strip.scrollLeft = target;
            updateCounter(targetIndex);
            return;
        }

        const duration = 190;
        const started = performance.now();
        function tick(now) {
            const t = Math.min(1, (now - started) / duration);
            
            const eased = 1 - Math.pow(1 - t, 3);
            strip.scrollLeft = from + distance * eased;
            updateCounter(Math.round(strip.scrollLeft / width()));
            if (t < 1) {
                animFrame = requestAnimationFrame(tick);
            } else {
                animFrame = 0;
                strip.scrollLeft = target;
                updateCounter(targetIndex);
            }
        }
        animFrame = requestAnimationFrame(tick);
    }

    
    
    strip.addEventListener('scroll', () => updateCounter(), { passive: true });

    strip.addEventListener('touchstart', event => {
        if (event.touches.length !== 1) return;
        cancelAnimation();
        const t = event.touches[0];
        startX = t.clientX;
        startY = t.clientY;
        baseIndex = indexFromScroll();
        startScroll = baseIndex * width();
        axis = null;
        moved = false;
    }, { passive: true });

    strip.addEventListener('touchmove', event => {
        if (event.touches.length !== 1) return;
        const t = event.touches[0];
        const dx = t.clientX - startX;
        const dy = t.clientY - startY;

        if (!axis && (Math.abs(dx) > 7 || Math.abs(dy) > 7)) {
            axis = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y';
        }
        if (axis !== 'x') return;

        
        event.preventDefault();
        moved = Math.abs(dx) > 8;

        
        const page = width();
        const min = Math.max(0, startScroll - page);
        const max = Math.min(maxIndex() * page, startScroll + page);
        strip.scrollLeft = Math.max(min, Math.min(max, startScroll - dx));
        updateCounter(Math.round(strip.scrollLeft / page));
    }, { passive: false });

    strip.addEventListener('touchend', event => {
        if (axis !== 'x') {
            axis = null;
            return;
        }

        const t = event.changedTouches[0];
        const dx = t.clientX - startX;
        const threshold = Math.max(38, width() * 0.14);
        let target = baseIndex;

        if (moved && Math.abs(dx) >= threshold) {
            target = baseIndex + (dx < 0 ? 1 : -1);
        }

        if (moved) suppressClickUntil = Date.now() + 450;
        goTo(target, true);
        axis = null;
        moved = false;
    }, { passive: true });

    strip.addEventListener('touchcancel', () => {
        if (axis === 'x') goTo(baseIndex, true);
        axis = null;
        moved = false;
        suppressClickUntil = Date.now() + 450;
    }, { passive: true });

    
    strip.addEventListener('click', event => {
        if (Date.now() < suppressClickUntil) {
            event.preventDefault();
            event.stopPropagation();
            suppressClickUntil = 0;
        }
    }, true);

    
    strip.addEventListener('wheel', event => {
        if (Math.abs(event.deltaX) <= Math.abs(event.deltaY) || Math.abs(event.deltaX) < 2) return;
        event.preventDefault();
        if (wheelLock) return;
        wheelLock = true;
        const dir = event.deltaX > 0 ? 1 : -1;
        goTo(indexFromScroll() + dir, true);
        window.setTimeout(() => { wheelLock = false; }, 205);
    }, { passive: false });

    
    const observer = new MutationObserver(() => {
        updateCounter();
    });
    observer.observe(strip, { childList: true });

    window.addEventListener('resize', () => {
        if (document.getElementById('view-viewer')?.classList.contains('active')) {
            requestAnimationFrame(() => goTo(indexFromScroll(), false));
        }
    });

    updateCounter();
})();
</script>

<script>
(function setupPaginationFade() {
    const paginationSelector = '.pagination button, .pagination a, [class*="pagination"] button, [class*="pagination"] a';
    document.addEventListener('click', function(e) {
        const target = e.target.closest(paginationSelector);
        if (!target) return;
        
        const label = (target.textContent || '').trim();
        const aria = target.getAttribute('aria-label') || '';
        const cls = target.className || '';
        const isPageNav = /^(次|前|‹|›|«|»|<|>|\d+)$/.test(label) ||
                          /next|prev|page|ページ|次|前/i.test(label + ' ' + aria + ' ' + cls);
        if (!isPageNav) return;
        requestAnimationFrame(function() {
            const container = target.closest('.view, main, section, .container, [id^="view-"]');
            if (!container) return;
            container.classList.remove('page-content-fade-in');
            void container.offsetWidth;
            container.classList.add('page-content-fade-in');
        });
    }, true);
})();
</script>


<script>
(function setupSupportNavigationFade() {
    document.addEventListener('click', function(e) {
        const link = e.target.closest(
            '#view-support a, .support a, [id*="support"] a, a[href^="#support"], a[href*="support"]'
        );
        if (!link) return;
        requestAnimationFrame(function() {
            const href = link.getAttribute('href') || '';
            let destination = null;
            if (href.startsWith('#')) destination = document.querySelector(href);
            if (!destination) {
                destination = document.querySelector(
                    '#view-support, .support, [id*="support"]'
                );
            }
            if (!destination) return;
            destination.classList.remove('page-content-fade-in');
            void destination.offsetWidth;
            destination.classList.add('page-content-fade-in');
        });
    }, true);
})();
</script>


<script>

document.addEventListener('DOMContentLoaded', function () {
    const actions = document.querySelector('.home-quick-actions');
    if (actions) {
        const active = document.querySelector('.view.active');
        actions.style.display = active && active.id === 'view-home' ? 'flex' : 'none';
    }
});
</script>

<style>
/* ダークテーマを含む全画面の部品形状をClassic基準に統一。各テーマの色変数は保持する。 */

/* Classic基準の最終統一。夜空／ダーク固有の配色指定は残し、部品の形状と編集画面の見た目だけを揃える。 */
html body[data-theme] #search-input {
  box-sizing: border-box !important;
  width: 100% !important;
  min-width: 0 !important;
  padding: 10px 12px !important;
  border: 1px solid var(--border-color, rgba(127,127,127,.3)) !important;
  border-radius: 8px !important;
  background: var(--card-bg, transparent) !important;
  color: var(--text-color, inherit) !important;
  box-shadow: none !important;
  outline: none !important;
  font: inherit !important;
}
html body[data-theme] #search-input:focus {
  border: 1px solid var(--primary-color, #777) !important;
  border-radius: 8px !important;
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--primary-color, #777) 18%, transparent) !important;
  outline: none !important;
}
html body[data-theme] #diary-title,
html body[data-theme] #memo-title-input,
html body[data-theme] .memo-title-input {
  box-sizing: border-box !important;
  width: 100% !important;
  padding: 10px !important;
  border: 0 !important;
  border-bottom: 2px solid var(--primary-color) !important;
  border-radius: 0 !important;
  background: transparent !important;
  color: var(--text-color, inherit) !important;
  box-shadow: none !important;
  outline: none !important;
  font-size: 1.2rem !important;
}
html body[data-theme] #diary-title:focus,
html body[data-theme] #memo-title-input:focus,
html body[data-theme] .memo-title-input:focus {
  border-bottom: 2px solid var(--primary-color) !important;
  border-radius: 0 !important;
  box-shadow: none !important;
  outline: none !important;
}
html body[data-theme] #view-editor #diary-content,
html body[data-theme] #view-memo-editor #memo-content {
  box-sizing: border-box !important;
  width: 100% !important;
  min-height: 280px !important;
  padding: 12px 2px !important;
  border: 0 !important;
  border-radius: 0 !important;
  background: transparent !important;
  color: var(--text-color, inherit) !important;
  box-shadow: none !important;
  outline: none !important;
  font: inherit !important;
  line-height: 1.75 !important;
  white-space: pre-wrap !important;
  word-break: normal !important;
  overflow-wrap: anywhere !important;
}
html body[data-theme] #view-editor #diary-content:focus,
html body[data-theme] #view-memo-editor #memo-content:focus {
  border: 0 !important;
  border-radius: 0 !important;
  box-shadow: none !important;
  outline: none !important;
}
html body[data-theme] #diary-content:empty::before,
html body[data-theme] #diary-content.diary-content-empty::before,
html body[data-theme] #memo-content:empty::before,
html body[data-theme] #memo-content.memo-content-empty::before {
  color: var(--text-color, currentColor) !important;
  opacity: .42 !important;
}
/* 検索・タイトルのプレースホルダーも各テーマの文字色に合わせる */
html body[data-theme] #search-input::placeholder,
html body[data-theme] #diary-title::placeholder,
html body[data-theme] #memo-title-input::placeholder {
  color: var(--text-color, currentColor) !important;
  opacity: .55 !important;
}

</style>
<style>
/* すべての選択バーの矢印は元のピンク色に統一。背景・文字色は各テーマの変数を維持する。 */
html body[data-theme] select {
  -webkit-appearance: none !important;
  appearance: none !important;
  padding-right: 2.4em !important;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' fill='none' stroke='%23ec4899' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") !important;
  background-repeat: no-repeat !important;
  background-position: right 12px center !important;
  background-size: 12px 8px !important;
}
</style>


<style id="requested-search-and-dark-tags-underline-fix">
/* 全テーマ共通：日記検索欄をClassicと同じ下線型にする */
html body[data-theme] #search-input {
  box-sizing: border-box !important;
  min-width: 0 !important;
  padding: 10px 2px !important;
  border: 0 !important;
  border-bottom: 1px solid var(--primary-color) !important;
  border-radius: 0 !important;
  background: transparent !important;
  color: var(--text-color, inherit) !important;
  box-shadow: none !important;
  outline: none !important;
  font: inherit !important;
}
html body[data-theme] #search-input:focus {
  border: 0 !important;
  border-bottom: 1px solid var(--primary-color) !important;
  border-radius: 0 !important;
  background: transparent !important;
  box-shadow: none !important;
  outline: none !important;
}
/* ダークテーマのみ：タグ入力欄を下線型にする */
html body[data-theme="dark"] #diary-tags {
  box-sizing: border-box !important;
  border: 0 !important;
  border-bottom: 1px solid var(--primary-color) !important;
  border-radius: 0 !important;
  background: transparent !important;
  color: var(--text-color, inherit) !important;
  box-shadow: none !important;
  outline: none !important;
}
html body[data-theme="dark"] #diary-tags:focus {
  border: 0 !important;
  border-bottom: 1px solid var(--primary-color) !important;
  border-radius: 0 !important;
  background: transparent !important;
  box-shadow: none !important;
  outline: none !important;
}
</style>
<style id="unify-select-arrows-7px">
/* すべての選択バーの矢印を7pxに統一。色・形・配置・欄本体は変更しない。 */
html body select,
html body .kawaii-select,
html body select.kawaii-select,
html body[data-theme] select,
html body[data-theme] .kawaii-select {
  background-size: 7px 7px !important;
}
</style>
<style id="final-unified-select-arrow-geometry-fix">
/* 原因修正：ダーク・夜空だけ24×24の別SVGを使っていたため、同じ7px指定でも矢印の線が小さく見えていた。
   全テーマで同一の12×8 SVGを使い、色・形・表示寸法を統一する。統計期間バーは対象外。 */
html body[data-theme] select.kawaii-select,
html body[data-theme] .kawaii-select,
html body[data-theme] select:not(#stats-period-select) {
  -webkit-appearance: none !important;
  -moz-appearance: none !important;
  appearance: none !important;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' fill='none' stroke='%23ec4899' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") !important;
  background-repeat: no-repeat !important;
  background-size: 7px 7px !important;
  background-position: right 8px center !important;
  padding-right: 25px !important;
}
html body #view-home .card:has(#moodChart) .stats-chart-period select#stats-period-select {
  background-image: none !important;
  -webkit-appearance: none !important;
  -moz-appearance: none !important;
  appearance: none !important;
  padding-right: 8px !important;
}
</style>

<style id="select-bars-compact-final-verified">
/* 最終上書き：統計グラフの期間選択以外をひと回りコンパクトにする。テーマ色・影・枠線は変更しない。 */
html body select:not(#stats-period-select),
html body select.kawaii-select:not(#stats-period-select),
html body .kawaii-select:not(#stats-period-select) {
  box-sizing: border-box !important; min-height: 32px !important; height: auto !important;
  padding: 5px 22px 5px 10px !important; border-radius: 14px !important;
  font-size: 0.88rem !important; line-height: 1.25 !important;
  background-position: right 7px center !important; background-size: 8px 6px !important;
}
/* 統計グラフの期間選択欄はサイズ・表示を変更しない */
html body #view-home .card:has(#moodChart) .stats-chart-period select#stats-period-select {
  min-height: initial !important; height: auto !important; padding: 5px 8px !important;
  border-radius: initial !important; font-size: 1em !important; line-height: normal !important;
  background-image: none !important; background-size: auto !important; background-position: initial !important;
}
</style>
<style id="final-three-input-underline-fix">
/* 最終統一：全テーマの個別 input ルールより優先。テーマ色変数はそのまま使用する。 */
html body[data-theme] #view-diaries #search-input,
html body[data-theme] #view-diaries #search-input:focus {
  -webkit-appearance: none !important; appearance: none !important;
  box-sizing: border-box !important; width: 100% !important; min-width: 0 !important;
  border: 0 !important; border-bottom: 2px solid var(--primary-color, currentColor) !important;
  border-radius: 0 !important; background: transparent !important; background-image: none !important;
  box-shadow: none !important; outline: none !important; padding: 10px 2px !important;
  color: var(--text-color, inherit) !important; font: inherit !important;
}
html body[data-theme] #diary-tags,
html body[data-theme] #diary-tags:focus {
  -webkit-appearance: none !important; appearance: none !important;
  box-sizing: border-box !important; width: 60% !important; min-width: 0 !important;
  border: 0 !important; border-bottom: 1px solid var(--primary-color, currentColor) !important;
  border-radius: 0 !important; background: transparent !important; background-image: none !important;
  box-shadow: none !important; outline: none !important; padding: 6px 2px !important;
  color: var(--text-color, inherit) !important; font-size: .8rem !important;
}
html body[data-theme] #memo-checklist-items .memo-checklist-item input[type="text"],
html body[data-theme] #memo-checklist-items .memo-checklist-item input[type="text"]:focus,
html body[data-theme] #memo-checklist-items .memo-checklist-item.is-done input[type="text"],
html body[data-theme] #memo-checklist-items .memo-checklist-item.is-done input[type="text"]:focus {
  -webkit-appearance: none !important; appearance: none !important;
  box-sizing: border-box !important; display: block !important; flex: 1 1 0% !important;
  width: 0 !important; min-width: 0 !important; height: 42px !important; min-height: 42px !important;
  margin: 0 !important; padding: 10px 2px 8px !important; line-height: 1.45 !important;
  border: 0 !important; border-bottom: 2px solid var(--primary-color, currentColor) !important;
  border-radius: 0 !important; background: transparent !important; background-image: none !important;
  box-shadow: none !important; outline: none !important; color: var(--text-color, inherit) !important;
  transform: none !important; clip-path: none !important; opacity: 1 !important;
}
html body[data-theme] #memo-checklist-items .memo-checklist-item,
html body[data-theme] #memo-checklist-items .memo-checklist-item.is-done { align-items: center !important; }
html body[data-theme] #memo-checklist-items .memo-checklist-item input[type="text"]::placeholder,
html body[data-theme] #view-diaries #search-input::placeholder,
html body[data-theme] #diary-tags::placeholder { color: var(--text-color, currentColor) !important; opacity: .55 !important; }
</style>

<style id="diary-tags-independent-straight-line">
/* タグ欄の下線はinputのborderではなく、親要素の疑似要素で水平線として描画する。 */
html body #diary-tags-underline-wrap {
  display: inline-block !important; position: relative !important; width: 60% !important;
  margin-top: 10px !important; vertical-align: middle !important; padding: 0 !important;
  border: 0 !important; border-radius: 0 !important; background: transparent !important;
  box-shadow: none !important; transform: none !important; clip-path: none !important;
}
html body #diary-tags-underline-wrap::after {
  content: "" !important; position: absolute !important; left: 0 !important; right: 0 !important;
  bottom: 0 !important; display: block !important; height: 1px !important;
  border: 0 !important; border-radius: 0 !important; background: var(--primary-color, currentColor) !important;
  box-shadow: none !important; transform: none !important; clip-path: none !important; pointer-events: none !important;
}
html body #diary-tags-underline-wrap > input#diary-tags,
html body #diary-tags-underline-wrap > input#diary-tags:focus,
html body #diary-tags-underline-wrap > input#diary-tags:hover {
  display: block !important; box-sizing: border-box !important; width: 100% !important; min-width: 0 !important;
  margin: 0 !important; border: 0 !important; border-radius: 0 !important; background: transparent !important;
  background-image: none !important; box-shadow: none !important; outline: none !important;
  transform: none !important; clip-path: none !important;
}
</style>

<style id="memo-checklist-independent-straight-underlines-final">
/* メモのチェック項目：border-bottomを使わず、背景の水平線で下線を描画する。 */
html body #memo-checklist-items .memo-checklist-item input[type="text"],
html body #memo-checklist-items .memo-checklist-item input[type="text"]:focus,
html body #memo-checklist-items .memo-checklist-item input[type="text"]:hover,
html body #memo-checklist-items .memo-checklist-item.is-done input[type="text"],
html body #memo-checklist-items .memo-checklist-item.is-done input[type="text"]:focus,
html body #memo-checklist-items .memo-checklist-item.is-done input[type="text"]:hover {
  -webkit-appearance: none !important;
  appearance: none !important;
  border: 0 !important;
  border-bottom: 0 !important;
  border-radius: 0 !important;
  background-color: transparent !important;
  background-image: linear-gradient(to right, var(--primary-color, currentColor), var(--primary-color, currentColor)) !important;
  background-size: 100% 1px !important;
  background-position: left bottom !important;
  background-repeat: no-repeat !important;
  box-shadow: none !important;
  outline: none !important;
  transform: none !important;
  clip-path: none !important;
}
</style>


<style id="editor-date-select-match-stats-period">
/* 日記・予定の編集画面の日付選択を、統計グラフの期間選択と同じ輪郭・配色・質感に統一。ネイティブのカレンダー操作は維持。 */
html body[data-theme] #view-editor #diary-date-input {
  box-sizing: border-box !important;
  padding: 4px 8px !important;
  border: 1px solid color-mix(in srgb, var(--primary-color, #777) 58%, transparent) !important;
  border-radius: 8px !important;
  background-color: var(--card-bg, #fff) !important;
  color: var(--text-color, inherit) !important;
  font: inherit !important;
  font-weight: bold !important;
  box-shadow: none !important;
  outline: none !important;
  outline-offset: 0 !important;
  transition: none !important;
}
html body[data-theme] #view-editor #diary-date-input:hover,
html body[data-theme] #view-editor #diary-date-input:focus,
html body[data-theme] #view-editor #diary-date-input:focus-visible,
html body[data-theme] #view-editor #diary-date-input:active {
  border: 1px solid color-mix(in srgb, var(--primary-color, #777) 58%, transparent) !important;
  border-radius: 8px !important;
  background-color: var(--card-bg, #fff) !important;
  color: var(--text-color, inherit) !important;
  box-shadow: none !important;
  outline: none !important;
  outline-offset: 0 !important;
}
</style>


<style id="restore-first-passcode-screen-input-original-underline">
/* 最初のパスコード照合画面だけ、入力欄を元の枠線デザインに戻す。他の認証入力欄は直線下線のまま維持。 */
html body #lock-screen #pass-input,
html body #lock-screen #pass-input:hover,
html body #lock-screen #pass-input:focus,
html body #lock-screen #pass-input:focus-visible {
  -webkit-appearance: auto !important;
  appearance: auto !important;
  border: 2px solid var(--primary-color) !important;
  border-radius: 8px !important;
  background-color: var(--card-bg) !important;
  background-image: none !important;
  color: var(--text-color) !important;
  box-shadow: none !important;
  outline: none !important;
}
</style>


<style id="dejicho-card-primary-left-edge-final">
/* 日記・タグで絞り込んだ日記・ブックマークの各カード左端にメインカラーの縦ラインを追加。 */
html body #all-diaries-list .diary-item,
html body #tag-filtered-results .diary-item,
html body #view-tags .diary-item,
html body #view-bookmarks #bookmark-list .diary-item,
html body #view-bookmarks #bookmark-list .bookmark-diary-item {
  border-left: 5px solid var(--primary-color) !important;
  box-sizing: border-box !important;
}
/* メモ一覧カード */
html body #memo-list .memo-card,
html body #view-memos .memo-card,
html body .memo-list .memo-card {
  border-left: 5px solid var(--primary-color) !important;
  box-sizing: border-box !important;
}
/* カレンダーで日付を選択した際に表示される日記・予定カード */
html body #view-calendar #selected-day-entries .diary-item {
  border-left: 5px solid var(--primary-color) !important;
  box-sizing: border-box !important;
}
</style>

<script id="title-enter-focus-body">
(function () {
    // タイトル欄でIME変換を確定するEnterは除外し、通常のEnterだけ本文へ移動する。
    function moveTitleFocusToBody(event) {
        const title = event.target;
        if (!(title instanceof HTMLInputElement)) return;

        let body = null;
        if (title.id === 'diary-title') {
            // 日記と予定は共通の編集画面・タイトル欄・本文欄を使用する。
            body = document.getElementById('diary-content');
        } else if (title.id === 'memo-title-input') {
            body = document.getElementById('memo-content');
        } else {
            return;
        }

        if (event.key !== 'Enter') return;
        if (event.isComposing || event.keyCode === 229) return;
        if (!body || !body.isContentEditable) return;

        event.preventDefault();
        body.focus();

        // 既存本文がある場合は末尾にカーソルを置き、続けて入力できるようにする。
        const selection = window.getSelection();
        if (selection) {
            const range = document.createRange();
            range.selectNodeContents(body);
            range.collapse(false);
            selection.removeAllRanges();
            selection.addRange(range);
        }
    }

    document.addEventListener('keydown', moveTitleFocusToBody);
})();
</script>


<style id="schedule-format-toolbar-no-gray-background">
/* 予定ページの太字・斜体ツールバー背面の灰色をなくす */
#schedule-format-toolbar {
    background: transparent !important;
    padding: 0 !important;
    border-radius: 0 !important;
}
</style>

<!-- でじ帖：スマートフォン／ブラウザの戻る操作による誤終了を防止 -->
<script id="dejicho-back-navigation-guard">
(function installDejichoBackNavigationGuard() {
    'use strict';

    // Android PWA の戻る要求は、履歴を大量に積んで妨害しない。
    // Chrome の History Manipulation Intervention により、ユーザー操作なしで
    // pushState() した同一ドキュメント履歴は戻るボタンからまとめてスキップされ得る。
    // CloseWatcher が使える環境では、ブラウザー標準の Close Request 経路を利用する。
    const isStandalonePWA = (() => {
        try {
            return !!(window.matchMedia && (
                window.matchMedia('(display-mode: standalone)').matches ||
                window.matchMedia('(display-mode: fullscreen)').matches
            )) || window.navigator.standalone === true;
        } catch (_) { return false; }
    })();

    let closeWatcher = null;
    let cancelEvents = 0;
    let closeEvents = 0;
    let lastEvent = 'not-installed';

    function persistEditingDraft() {
        try {
            if (typeof window.__dejichoPersistEditorDraft === 'function') {
                window.__dejichoPersistEditorDraft();
            }
        } catch (_) {}
    }

    function installCloseWatcher() {
        if (!isStandalonePWA || typeof window.CloseWatcher !== 'function') {
            lastEvent = isStandalonePWA ? 'unsupported' : 'not-standalone';
            return false;
        }
        if (closeWatcher) return true;

        try {
            // ページにつき1つだけ作る。常時作り直すと、ユーザーが終了できなくなる
            // ため、close イベント後には再生成しない。
            const watcher = new window.CloseWatcher();
            closeWatcher = watcher;

            watcher.addEventListener('cancel', event => {
                cancelEvents++;
                lastEvent = 'cancel';
                persistEditingDraft();
                // CloseWatcher の anti-abuse 制限に従い、ユーザー操作が有効な
                // 場合に限ってこの戻る要求を1回保留する。
                event.preventDefault();
            });

            watcher.addEventListener('close', () => {
                closeEvents++;
                lastEvent = 'close';
                persistEditingDraft();
                closeWatcher = null;
                // ここで再生成しない。連続して戻る操作したユーザーが
                // アプリから抜けられなくなるのを防ぐ。
            });
            lastEvent = 'installed';
            return true;
        } catch (error) {
            closeWatcher = null;
            lastEvent = 'install-failed';
            return false;
        }
    }

    // 初期化時に1つだけ登録する。以後の戻る操作はブラウザー標準の履歴処理に任せる。
    installCloseWatcher();

    // CloseWatcher が使えない環境でも、履歴を改変せず、既存のライフサイクル保存
    // （pagehide / beforeunload / visibilitychange）に任せる。
    window.__dejichoBackGuardInfo = {
        isStandalonePWA,
        getCancelEvents: () => cancelEvents,
        getCloseEvents: () => closeEvents,
        getLastEvent: () => lastEvent,
        isCloseWatcherActive: () => !!closeWatcher
    };
})();
</script>

<!-- でじ帖：バックグラウンド移行・復帰時の画面状態保護（アプリ本体） -->
<script id="dejicho-background-lifecycle-protection">
(function installDejichoBackgroundLifecycleProtection() {
    'use strict';
    const VIEW_STATE_KEY = 'dejicho-background-state-v3';
    const EDITOR_DRAFT_KEY = 'dejicho-editor-autodraft-v1';
    const VALID_VIEWS = new Set(['home','diaries','calendar','gallery','tags','settings','editor','viewer','memos','memo-editor','about','support']);
    let backgrounded = false;
    let restoring = false;
    let pausedDecorativeAnimations = [];
    let draftTimer = null;
    let draftRestored = false;
    let restoringDraft = false;

    function getActiveViewId() {
        const active = document.querySelector('.view.active');
        if (!active || !active.id || !active.id.startsWith('view-')) return null;
        const id = active.id.slice(5);
        return VALID_VIEWS.has(id) ? id : null;
    }
    function saveViewState() {
        try {
            localStorage.setItem(VIEW_STATE_KEY, JSON.stringify({
                view: getActiveViewId(), scrollX: Number(window.scrollX) || 0,
                scrollY: Number(window.scrollY) || 0, savedAt: Date.now(), backgrounded: true
            }));
        } catch (error) {}
    }
    function readViewState() {
        try {
            const state = JSON.parse(localStorage.getItem(VIEW_STATE_KEY) || 'null');
            if (!state || !state.backgrounded || !Number.isFinite(state.savedAt) || Date.now() - state.savedAt > 7 * 86400000) return null;
            return state;
        } catch (error) { return null; }
    }
    function restoreScroll(state) {
        if (!state || restoring) return;
        restoring = true;
        requestAnimationFrame(() => {
            window.scrollTo(Number(state.scrollX) || 0, Number(state.scrollY) || 0);
            requestAnimationFrame(() => { restoring = false; });
        });
    }
    function activeEditorKind() {
        if (document.getElementById('view-memo-editor')?.classList.contains('active')) return 'memo';
        if (document.getElementById('view-editor')?.classList.contains('active')) {
            return (typeof currentEditingType !== 'undefined' && currentEditingType === 'schedule') ? 'schedule' : 'diary';
        }
        return null;
    }
    function buildDraft() {
        const kind = activeEditorKind();
        if (!kind) return null;
        const common = {
            version: 1,
            savedAt: Date.now(),
            kind,
            view: kind === 'memo' ? 'memo-editor' : 'editor',
            scrollX: Number(window.scrollX) || 0,
            scrollY: Number(window.scrollY) || 0
        };
        if (kind === 'memo') {
            const title = document.getElementById('memo-title-input');
            const content = document.getElementById('memo-content');
            return {
                ...common,
                id: typeof currentEditingMemoId !== 'undefined' ? currentEditingMemoId : null,
                title: title?.value ?? '',
                content: content?.innerHTML ?? '',
                checklistEnabled: typeof memoChecklistEnabled !== 'undefined' ? !!memoChecklistEnabled : false,
                checklist: (typeof memoChecklistDraft !== 'undefined' && Array.isArray(memoChecklistDraft))
                    ? memoChecklistDraft.map(item => ({ text: String(item.text || ''), done: !!item.done })) : []
            };
        }
        const title = document.getElementById('diary-title');
        const date = document.getElementById('diary-date-input');
        const content = document.getElementById('diary-content');
        const tags = document.getElementById('diary-tags');
        let images = [];
        try { images = Array.isArray(tempImages) ? tempImages.slice() : []; } catch (error) {}
        return {
            ...common,
            id: typeof currentEditingId !== 'undefined' ? currentEditingId : null,
            type: typeof currentEditingType !== 'undefined' ? currentEditingType : kind,
            title: title?.value ?? '',
            date: date?.value ?? '',
            content: content?.innerHTML ?? '',
            tags: tags?.value ?? '',
            mood: typeof selectedMood !== 'undefined' ? selectedMood : 4,
            images
        };
    }
    function persistEditorDraft() {
        try {
            // IME変換中の未確定文字列は確定扱いで保存しない。
            // 直前の有効な下書きがあれば保持し、compositionend後の入力で更新する。
            if (imeComposing) return false;
            const draft = buildDraft();
            if (!draft) return false;
            const serialized = JSON.stringify(draft);
            try {
                localStorage.setItem(EDITOR_DRAFT_KEY, serialized);
            } catch (quotaError) {
                // 写真が容量上限を超えた場合も、本文・入力内容を優先して保存する。
                if (Array.isArray(draft.images) && draft.images.length) {
                    draft.images = [];
                    draft.imagesOmittedForStorageLimit = true;
                    localStorage.setItem(EDITOR_DRAFT_KEY, JSON.stringify(draft));
                } else {
                    throw quotaError;
                }
            }
            return true;
        } catch (error) {
            console.warn('編集中の自動下書き保存に失敗しました:', error);
            return false;
        }
    }
    let imeComposing = false;
    function scheduleDraftSave() {
        // IME変換中は保存を割り込ませない。compositionend後に確定文字列を保存する。
        if (restoringDraft || imeComposing || !activeEditorKind()) return;
        if (draftTimer) clearTimeout(draftTimer);
        // 入力のたびに同期ストレージへ書き込まず、入力が落ち着いてから一度だけ保存。
        draftTimer = setTimeout(() => {
            draftTimer = null;
            if (!imeComposing && activeEditorKind()) persistEditorDraft();
        }, 500);
    }
    function clearEditorDraft() {
        try { localStorage.removeItem(EDITOR_DRAFT_KEY); } catch (error) {}
        if (draftTimer) { clearTimeout(draftTimer); draftTimer = null; }
    }
    function readEditorDraft() {
        try {
            const draft = JSON.parse(localStorage.getItem(EDITOR_DRAFT_KEY) || 'null');
            if (!draft || draft.version !== 1 || !['memo','diary','schedule'].includes(draft.kind)) return null;
            return draft;
        } catch (error) { return null; }
    }
    function appIsUnlocked() {
        // ロック画面が非表示でも、ユーザーデータ読込前は復元してはいけない。
        // 特に起動パスコード省略時は、checkSecurity() が loadData() より先に
        // ロック画面を閉じるため、データ準備完了フラグも必須にする。
        if (window.__dejichoUserDataReady !== true) return false;
        const lockScreen = document.getElementById('lock-screen');
        if (!lockScreen) return true;
        return String(lockScreen.style.transform || '').includes('translateY(-100%)');
    }
    function restoreEditorDraft() {
        if (draftRestored || restoringDraft || !appIsUnlocked() || activeEditorKind()) return false;
        const draft = readEditorDraft();
        if (!draft) { draftRestored = true; return false; }
        // 認証・DB読み込みが完了してから呼ばれる switchTab の後でのみ復元する。
        restoringDraft = true;
        try {
            if (draft.kind === 'memo') {
                if (draft.id != null && !(Array.isArray(memos) && memos.some(item => String(item.id) === String(draft.id)))) {
                    clearEditorDraft(); draftRestored = true; return false;
                }
                if (typeof openMemoEditor !== 'function') return false;
                openMemoEditor(draft.id == null ? null : draft.id);
                const title = document.getElementById('memo-title-input');
                const content = document.getElementById('memo-content');
                if (title) title.value = String(draft.title ?? '');
                if (content) content.innerHTML = typeof sanitizeRichHtml === 'function'
                    ? sanitizeRichHtml(String(draft.content ?? '')) : String(draft.content ?? '');
                if (typeof memoChecklistDraft !== 'undefined') {
                    memoChecklistDraft = Array.isArray(draft.checklist)
                        ? draft.checklist.map(item => ({ text: String(item.text || ''), done: !!item.done })) : [];
                }
                const panel = document.getElementById('memo-checklist-panel');
                const toggle = document.getElementById('memo-checklist-toggle');
                memoChecklistEnabled = typeof draft.checklistEnabled === 'boolean'
                    ? draft.checklistEnabled : (Array.isArray(memoChecklistDraft) && memoChecklistDraft.length > 0);
                if (panel) panel.style.display = memoChecklistEnabled ? 'block' : 'none';
                if (toggle) toggle.classList.toggle('active', memoChecklistEnabled);
                if (typeof renderMemoChecklistItems === 'function') renderMemoChecklistItems();
                if (typeof updateMemoCharCount === 'function') updateMemoCharCount();
                if (typeof updateMemoPlaceholderState === 'function' && content) updateMemoPlaceholderState(content);
            } else {
                const type = draft.kind === 'schedule' ? 'schedule' : 'diary';
                if (draft.id != null) {
                    const map = type === 'schedule' ? scheduleMap : diaryMap;
                    const found = map && (map.has(draft.id) || Array.from(map.keys()).some(key => String(key) === String(draft.id)));
                    if (!found) { clearEditorDraft(); draftRestored = true; return false; }
                    const matchedKey = Array.from(map.keys()).find(key => String(key) === String(draft.id));
                    if (matchedKey !== undefined) draft.id = matchedKey;
                }
                if (typeof openEditor !== 'function') return false;
                openEditor(type, draft.id == null ? null : draft.id);
                const title = document.getElementById('diary-title');
                const date = document.getElementById('diary-date-input');
                const content = document.getElementById('diary-content');
                const tags = document.getElementById('diary-tags');
                if (title) title.value = String(draft.title ?? '');
                if (date) date.value = String(draft.date ?? '');
                if (content) content.innerHTML = typeof sanitizeRichHtml === 'function'
                    ? sanitizeRichHtml(String(draft.content ?? '')) : String(draft.content ?? '');
                if (tags) tags.value = String(draft.tags ?? '');
                if (type === 'diary') {
                    if (typeof setMood === 'function') setMood(Number(draft.mood) || 4);
                    if (typeof tempImages !== 'undefined') {
                        tempImages = Array.isArray(draft.images) ? draft.images.filter(src => typeof src === 'string' && /^data:image\//i.test(src)) : [];
                    }
                    if (typeof updateImagePreviews === 'function') updateImagePreviews();
                }
                if (typeof updateDiaryPlaceholderState === 'function' && content) updateDiaryPlaceholderState(content);
                if (typeof updateCharCount === 'function') updateCharCount();
            }
            // openEditor/openMemoEditor が作った「保存前の基準スナップショット」は残す。
            // 復元した値との差分があるため、未保存編集として正しく検知される。
            draftRestored = true;
            requestAnimationFrame(() => {
                window.scrollTo(Number(draft.scrollX) || 0, Number(draft.scrollY) || 0);
            });
            return true;
        } catch (error) {
            console.error('編集中の下書き復元に失敗しました:', error);
            return false;
        } finally {
            restoringDraft = false;
        }
    }

    // 他の処理からも終了直前に同期保存できるよう公開する。
    window.__dejichoPersistEditorDraft = persistEditorDraft;
    window.__dejichoClearEditorDraft = clearEditorDraft;

    // 編集画面の入力変更だけを監視する。keyup/clickでは保存せず、IME変換中も触らない。
    document.addEventListener('compositionstart', event => {
        const target = event.target;
        if (target && target.closest && target.closest('#view-editor, #view-memo-editor')) {
            imeComposing = true;
            if (draftTimer) { clearTimeout(draftTimer); draftTimer = null; }
        }
    }, true);
    document.addEventListener('compositionend', event => {
        const target = event.target;
        if (target && target.closest && target.closest('#view-editor, #view-memo-editor')) {
            imeComposing = false;
            scheduleDraftSave();
        }
    }, true);
    ['input','change'].forEach(type => {
        document.addEventListener(type, event => {
            const target = event.target;
            if (!target || !target.closest || imeComposing) return;
            if (target.closest('#view-editor, #view-memo-editor')) scheduleDraftSave();
        }, true);
    });
    // 写真の読み込み完了・削除など、tempImages の更新後にも保存する。
    if (typeof window.updateImagePreviews === 'function' && !window.updateImagePreviews.__draftWrapped) {
        const originalUpdateImagePreviews = window.updateImagePreviews;
        const wrappedUpdateImagePreviews = function () {
            const result = originalUpdateImagePreviews.apply(this, arguments);
            scheduleDraftSave();
            return result;
        };
        wrappedUpdateImagePreviews.__draftWrapped = true;
        window.updateImagePreviews = wrappedUpdateImagePreviews;
    }

    // 編集画面から通常の画面へ移動した場合は、従来の確認に従って下書きを破棄。
    // アプリがバックグラウンドへ移るだけでは switchTab が呼ばれないため、下書きは保持される。
    if (typeof window.switchTab === 'function' && !window.switchTab.__dejichoLifecycleWrapped) {
        const originalSwitchTab = window.switchTab;
        const wrappedSwitchTab = function (tabId) {
            const before = document.querySelector('.view.active');
            const resolvedTarget = tabId === 'lastTabId' && typeof lastTabId !== 'undefined' ? lastTabId : tabId;
            const leavingEditor = before && (before.id === 'view-editor' || before.id === 'view-memo-editor')
                && resolvedTarget !== 'editor' && resolvedTarget !== 'memo-editor';
            // ログイン処理由来の遷移かどうかを、画面表示状態ではなく明示フラグで判定する。
            // フラグは switchTab の中だけで解除せず、下書き復元が終わるまで維持する。
            // openEditor/openMemoEditor 側にも確認処理があるため、復元中の内部遷移も抑止する。
            const isLoginTransition = window.__dejichoLoginTransition === true;
            if (isLoginTransition && readEditorDraft()) draftRestored = false;
            const result = originalSwitchTab.apply(this, arguments);
            const after = document.querySelector('.view.active');
            // ログイン時は下書きを保持。それ以外の通常遷移では従来どおり破棄する。
            if (leavingEditor && after !== before && !isLoginTransition) clearEditorDraft();
            if (isLoginTransition) {
                // 認証・DB読込完了後の画面切替を受けて、既存の復元処理を一度だけ実行。
                // 復元中に openEditor が確認処理を通っても、ログインフラグで抑止される。
                setTimeout(() => {
                    try {
                        if (!restoringDraft && !draftRestored && appIsUnlocked()) restoreEditorDraft();
                    } finally {
                        window.__dejichoLoginTransition = false;
                    }
                }, 0);
            } else if (!restoringDraft && !draftRestored && appIsUnlocked()) {
                setTimeout(() => restoreEditorDraft(), 0);
            }
            return result;
        };
        wrappedSwitchTab.__dejichoLifecycleWrapped = true;
        window.switchTab = wrappedSwitchTab;
    }

    // 起動時パスコードを省略している場合は unlockApp() が呼ばれないため、
    // 初回データ読み込みとロック画面の終了を確認してから下書き復元を試みる。
    let startupRestoreAttempts = 0;
    const startupRestoreTimer = setInterval(() => {
        startupRestoreAttempts++;
        if (!draftRestored && appIsUnlocked()) {
            restoreEditorDraft();
        }
        if (draftRestored || startupRestoreAttempts >= 600) clearInterval(startupRestoreTimer);
    }, 200);

    function saveBackgroundState() {
        saveViewState();
        // 下書き保存は、離脱直前にも編集画面が開いている場合だけ。
        if (activeEditorKind()) {
            if (draftTimer) { clearTimeout(draftTimer); draftTimer = null; }
            persistEditorDraft();
        }
    }
    document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'hidden') {
            backgrounded = true;
            saveBackgroundState();
            try {
                pausedDecorativeAnimations = [];
                ['#scholarFloating', '#edamameFloating'].forEach(selector => {
                    const layer = document.querySelector(selector);
                    if (!layer) return;
                    layer.getAnimations({ subtree: true }).forEach(animation => {
                        if (animation.playState === 'running') {
                            animation.pause();
                            pausedDecorativeAnimations.push(animation);
                        }
                    });
                });
            } catch (error) {}
        } else if (backgrounded) {
            backgrounded = false;
            // バックグラウンドから戻っただけなら確認を出さず、編集状態をそのまま維持する。
            restoreScroll(readViewState());
            try {
                pausedDecorativeAnimations.forEach(animation => animation.play());
                pausedDecorativeAnimations = [];
            } catch (error) {}
        }
    });
    window.addEventListener('pagehide', saveBackgroundState, { capture: true });
    window.addEventListener('beforeunload', saveBackgroundState, { capture: true });
    window.addEventListener('pageshow', event => {
        if (event.persisted) restoreScroll(readViewState());
        // 同じドキュメントの復帰では編集画面を変更しない。
        // OSによりプロセスが破棄されて再起動した場合は、認証成功後の switchTab で下書きを復元。
    });

    // 起動時の一般画面復元。編集中の下書きがある場合は、認証後に下書き復元を優先する。
    const savedState = readViewState();
    if (savedState && savedState.view && typeof window.switchTab === 'function') {
        const originalSwitchTabForView = window.switchTab;
        const wrappedViewRestore = function (tabId) {
            if (!restoringDraft && !draftRestored && appIsUnlocked() && readEditorDraft()) {
                return originalSwitchTabForView.apply(this, arguments);
            }
            const result = originalSwitchTabForView.apply(this, arguments);
            if (!restoringDraft && !draftRestored && appIsUnlocked()) setTimeout(() => restoreEditorDraft(), 0);
            return result;
        };
        // 下書き復元ラッパーを重ねるだけで、既存の履歴ガードは変更しない。
        // ただし上の switchTab ラッパーが同じ役割を担うため、ここでは二重ラップしない。
    }
})();
</script>


<style id="home-recent-diaries-two-line-explicit-breaks">
/* ホーム画面「最近の日記」も、本文に入力された明示的な改行を保持して最大2行表示 */
#recent-diaries .diary-preview {
    white-space: normal !important;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    overflow: hidden;
}
#recent-diaries .diary-preview br {
    display: block;
}
</style>

</body>


</html>


<style id="stats-period-select-polished-design">
/* 統計グラフの期間選択：サイズ・余白・配置は維持し、見た目だけを上品に調整 */
html body #view-home .card:has(#moodChart) .stats-chart-period select#stats-period-select {
  box-sizing: border-box !important;
  color: var(--text-color, inherit) !important;
  background: linear-gradient(
    145deg,
    color-mix(in srgb, var(--primary-color, #777) 7%, var(--card-bg, #fff)),
    var(--card-bg, #fff)
  ) !important;
  border: 1px solid color-mix(in srgb, var(--primary-color, #777) 30%, transparent) !important;
  border-radius: 10px !important;
  box-shadow:
    0 2px 5px rgba(0, 0, 0, 0.045),
    inset 0 1px 0 rgba(255, 255, 255, 0.18) !important;
  font-weight: 650 !important;
  letter-spacing: 0.015em !important;
  -webkit-appearance: none !important;
  -moz-appearance: none !important;
  appearance: none !important;
  background-image: none !important;
  transition: border-color .18s ease, box-shadow .18s ease, background-color .18s ease !important;
}
html body #view-home .card:has(#moodChart) .stats-chart-period select#stats-period-select:hover {
  border-color: color-mix(in srgb, var(--primary-color, #777) 58%, transparent) !important;
  box-shadow: 0 3px 8px rgba(0, 0, 0, 0.07) !important;
}
html body #view-home .card:has(#moodChart) .stats-chart-period select#stats-period-select:focus-visible {
  outline: 2px solid color-mix(in srgb, var(--primary-color, #777) 55%, transparent) !important;
  outline-offset: 2px !important;
}
</style>


<style id="stats-period-subtle-down-arrow">
/* 統計グラフの期間選択バー：サイズを変えず、右端に控えめな下向きマークを重ねる */
html body #view-home .card:has(#moodChart) .stats-chart-period {
  position: relative !important;
}
html body #view-home .card:has(#moodChart) .stats-chart-period::after {
  content: "⌄" !important;
  display: block !important;
  position: absolute !important;
  right: 7px !important;
  top: 50% !important;
  transform: translateY(-58%) !important;
  color: var(--primary-color, currentColor) !important;
  opacity: 0.72 !important;
  font-size: 15px !important;
  font-weight: 600 !important;
  line-height: 1 !important;
  pointer-events: none !important;
  background: none !important;
  width: auto !important;
  height: auto !important;
}
</style>


<style id="stats-period-arrow-refined-with-reserved-space">
/* 統計グラフの期間選択：右側に専用スペースを確保し、細いシェブロンを上品に表示 */
html body #view-home .card:has(#moodChart) .stats-chart-period {
  position: relative !important;
}
html body #view-home .card:has(#moodChart) .stats-chart-period select#stats-period-select {
  padding-right: 34px !important;
  background-image: none !important;
}
html body #view-home .card:has(#moodChart) .stats-chart-period::before {
  content: "" !important;
  position: absolute !important;
  right: 5px !important;
  top: 50% !important;
  transform: translateY(-50%) !important;
  width: 22px !important;
  height: 22px !important;
  border-radius: 7px !important;
  background: color-mix(in srgb, var(--primary-color, #777) 9%, transparent) !important;
  pointer-events: none !important;
}
html body #view-home .card:has(#moodChart) .stats-chart-period::after {
  content: "" !important;
  position: absolute !important;
  right: 13px !important;
  top: calc(50% - 3px) !important;
  width: 6px !important;
  height: 6px !important;
  border-right: 1.8px solid var(--primary-color, currentColor) !important;
  border-bottom: 1.8px solid var(--primary-color, currentColor) !important;
  border-radius: 0 0 1px 0 !important;
  transform: rotate(45deg) !important;
  opacity: .82 !important;
  pointer-events: none !important;
  background: none !important;
}
</style>


<style id="stats-period-hover-focus-always-visible">
/* 統計グラフの期間選択：ホバー時・フォーカス時の強調を常時表示 */
html body #view-home .card:has(#moodChart) .stats-chart-period select#stats-period-select {
  border-color: color-mix(in srgb, var(--primary-color, #777) 58%, transparent) !important;
  box-shadow: 0 3px 8px rgba(0, 0, 0, 0.07) !important;
  outline: 2px solid color-mix(in srgb, var(--primary-color, #777) 35%, transparent) !important;
  outline-offset: 2px !important;
}
html body #view-home .card:has(#moodChart) .stats-chart-period select#stats-period-select:hover,
html body #view-home .card:has(#moodChart) .stats-chart-period select#stats-period-select:focus,
html body #view-home .card:has(#moodChart) .stats-chart-period select#stats-period-select:focus-visible {
  border-color: color-mix(in srgb, var(--primary-color, #777) 58%, transparent) !important;
  box-shadow: 0 3px 8px rgba(0, 0, 0, 0.07) !important;
  outline: 2px solid color-mix(in srgb, var(--primary-color, #777) 35%, transparent) !important;
  outline-offset: 2px !important;
}
</style>


<style id="stats-period-no-shadow-smaller-arrow">
/* 期間選択：影を取り除き、矢印をひと回り小さくする */
html body #view-home .card:has(#moodChart) .stats-chart-period select#stats-period-select,
html body #view-home .card:has(#moodChart) .stats-chart-period select#stats-period-select:hover,
html body #view-home .card:has(#moodChart) .stats-chart-period select#stats-period-select:focus,
html body #view-home .card:has(#moodChart) .stats-chart-period select#stats-period-select:focus-visible {
  box-shadow: none !important;
}
html body #view-home .card:has(#moodChart) .stats-chart-period::after {
  content: "" !important;
  display: block !important;
  position: absolute !important;
  right: 14px !important;
  top: calc(50% - 2px) !important;
  width: 4px !important;
  height: 4px !important;
  font-size: 0 !important;
  line-height: 0 !important;
  border-right: 1.4px solid var(--primary-color, currentColor) !important;
  border-bottom: 1.4px solid var(--primary-color, currentColor) !important;
  border-radius: 0 0 1px 0 !important;
  transform: rotate(45deg) !important;
  opacity: .82 !important;
  pointer-events: none !important;
  background: none !important;
}
</style>


<style id="stats-period-compact-arrow-space">
/* 小さくした矢印に合わせ、右側の予約スペースも縮小 */
html body #view-home .card:has(#moodChart) .stats-chart-period select#stats-period-select {
  padding-right: 26px !important;
}
html body #view-home .card:has(#moodChart) .stats-chart-period::before {
  right: 5px !important;
  width: 16px !important;
  height: 16px !important;
  border-radius: 5px !important;
}
html body #view-home .card:has(#moodChart) .stats-chart-period::after {
  right: 10px !important;
  top: calc(50% - 2px) !important;
  width: 4px !important;
  height: 4px !important;
}
</style>


<style id="stats-period-tighter-space-no-focus">
/* 期間選択：矢印用の右余白をさらに縮小し、常時表示のフォーカス輪郭を解除 */
html body #view-home .card:has(#moodChart) .stats-chart-period select#stats-period-select,
html body #view-home .card:has(#moodChart) .stats-chart-period select#stats-period-select:hover,
html body #view-home .card:has(#moodChart) .stats-chart-period select#stats-period-select:focus,
html body #view-home .card:has(#moodChart) .stats-chart-period select#stats-period-select:focus-visible {
  padding-right: 18px !important;
  box-shadow: none !important;
  outline: none !important;
  outline-offset: 0 !important;
}
html body #view-home .card:has(#moodChart) .stats-chart-period select#stats-period-select:focus,
html body #view-home .card:has(#moodChart) .stats-chart-period select#stats-period-select:focus-visible {
  border-color: revert !important;
}
html body #view-home .card:has(#moodChart) .stats-chart-period::before {
  right: 3px !important;
  width: 14px !important;
  height: 14px !important;
  border-radius: 4px !important;
}
html body #view-home .card:has(#moodChart) .stats-chart-period::after {
  right: 8px !important;
  top: calc(50% - 2px) !important;
  width: 4px !important;
  height: 4px !important;
}
</style>


<style id="memo-checklist-force-straight-underline-all-states">
/* メモのチェック項目：全テーマ・通常/ホバー/フォーカス・完了状態で、曲線になり得る枠線を除去して水平線のみ表示 */
html body[data-theme] #memo-checklist-items .memo-checklist-item input[type="text"],
html body[data-theme] #memo-checklist-items .memo-checklist-item input[type="text"]:hover,
html body[data-theme] #memo-checklist-items .memo-checklist-item input[type="text"]:focus,
html body[data-theme] #memo-checklist-items .memo-checklist-item input[type="text"]:focus-visible,
html body[data-theme] #memo-checklist-items .memo-checklist-item.is-done input[type="text"],
html body[data-theme] #memo-checklist-items .memo-checklist-item.is-done input[type="text"]:hover,
html body[data-theme] #memo-checklist-items .memo-checklist-item.is-done input[type="text"]:focus,
html body[data-theme] #memo-checklist-items .memo-checklist-item.is-done input[type="text"]:focus-visible {
  -webkit-appearance: none !important;
  appearance: none !important;
  border: 0 !important;
  border-bottom: 0 !important;
  border-radius: 0 !important;
  background-color: transparent !important;
  background-image: linear-gradient(to right, var(--primary-color, currentColor), var(--primary-color, currentColor)) !important;
  background-size: 100% 1px !important;
  background-position: left bottom !important;
  background-repeat: no-repeat !important;
  box-shadow: none !important;
  outline: none !important;
  transform: none !important;
  clip-path: none !important;
}
</style>

<style id="format-toggle-button-border-final">
/* 太字・斜体のオン状態は既存の枠線色と控えめな発光で示す。枠線幅・寸法は変更しない */
html body button.tool-btn.active[onclick*="execCmd('bold')"],
html body button.tool-btn.active[onclick*='execCmd("bold")'],
html body button.tool-btn.active[onclick*="execCmd('italic')"],
html body button.tool-btn.active[onclick*='execCmd("italic")'],
html body button.tool-btn[aria-pressed="true"][onclick*="execCmd('bold')"],
html body button.tool-btn[aria-pressed="true"][onclick*="execCmd('italic')"] {
  border-color: var(--primary-color, var(--accent-color, #4f8f72)) !important;
  box-shadow: 0 0 6px color-mix(in srgb, var(--primary-color, var(--accent-color, #4f8f72)) 55%, transparent),
              inset 0 0 0 1px color-mix(in srgb, var(--primary-color, var(--accent-color, #4f8f72)) 35%, transparent) !important;
}
</style>
