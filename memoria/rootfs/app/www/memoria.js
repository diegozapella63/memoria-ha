/* MemorIA · Lit (BSD-3), Lucide icons (ISC), Barlow, Barlow Condensed & Caveat (OFL) */
window.litDisableBundleWarning=true;
(()=>{(()=>{if(typeof window>"u"||window.__selectSheet)return;let o=window.__selectSheet={theme:null,icon:null,isOpen:()=>!!t},t=null,e=8,a=0,i=null,r=`
select:not([multiple]){pointer-events:none}
.ss-wrap{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:flex-end;justify-content:center;font-family:var(--ss-font);-webkit-tap-highlight-color:transparent}
dialog.ss-wrap{width:auto;height:auto;max-width:none;max-height:none;margin:0;padding:0;border:0;background:transparent;color:inherit;overflow:visible}
dialog.ss-wrap::backdrop{background:transparent}
.ss-back{position:absolute;inset:0;background:var(--ss-scrim);opacity:0;transition:opacity .18s}
.ss-sheet{position:relative;box-sizing:border-box;width:100%;max-width:560px;max-height:min(72vh,640px);max-height:min(72dvh,640px);display:flex;flex-direction:column;background:var(--ss-bg);color:var(--ss-fg);border-radius:28px 28px 0 0;box-shadow:0 -8px 32px rgba(0,0,0,.25);transform:translateY(100%);transition:transform .2s cubic-bezier(.2,.8,.2,1);padding-bottom:env(safe-area-inset-bottom)}
.ss-wrap.out{pointer-events:none}
.ss-wrap.in .ss-back{opacity:1}
.ss-wrap.in .ss-sheet{transform:none}
.ss-grab{width:40px;height:4px;border-radius:2px;background:var(--ss-line2);margin:10px auto 2px;flex:none}
.ss-head{display:flex;align-items:center;gap:10px;padding:6px 10px 8px 16px;flex:none}
.ss-ic{display:grid;place-items:center;flex:none;width:32px;height:32px;border-radius:9px;background:var(--ss-soft);color:var(--ss-a)}
.ss-ic svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.ss-head b{flex:1;font-size:17px;font-weight:600;line-height:1.25;overflow:hidden;text-overflow:ellipsis;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}
.ss-x{width:40px;height:40px;border-radius:50%;border:0;background:transparent;color:var(--ss-mut);display:grid;place-items:center;cursor:pointer;flex:none}
.ss-x:focus-visible{outline:2px solid var(--ss-a);outline-offset:2px}
.ss-x svg,.ss-opt svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
.ss-list{flex:1 1 auto;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:0 10px 12px}
.ss-busca{position:relative;flex:none;margin:0 10px 8px}
.ss-busca .ss-lupa{position:absolute;left:15px;top:50%;width:20px;height:20px;margin-top:-10px;color:var(--ss-mut);pointer-events:none;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.ss-wrap .ss-busca input[type="search"]{box-sizing:border-box;display:block;width:100%;min-width:0;height:50px;min-height:50px;margin:0;padding:0 46px;border:1px solid color-mix(in srgb,var(--ss-fg) 22%,var(--ss-bg));border-radius:12px;background:color-mix(in srgb,var(--ss-fg) 6%,var(--ss-bg));box-shadow:none;color:var(--ss-fg);font:inherit;font-size:16px;line-height:normal;outline:none;-webkit-appearance:none;appearance:none}
.ss-wrap .ss-busca input[type="search"]::placeholder{color:var(--ss-mut);opacity:1}
.ss-wrap .ss-busca input[type="search"]:focus,.ss-wrap .ss-busca input[type="search"]:focus-visible{border-color:var(--ss-a);outline:none}
.ss-wrap .ss-busca input[type="search"]::-webkit-search-cancel-button,.ss-wrap .ss-busca input[type="search"]::-webkit-search-decoration{-webkit-appearance:none;appearance:none;display:none}
.ss-wrap .ss-limpa{position:absolute;right:7px;top:50%;width:36px;height:36px;min-height:0;margin-top:-18px;padding:0;border:0;border-radius:50%;background:transparent;box-shadow:none;color:var(--ss-mut);display:grid;place-items:center;cursor:pointer}
.ss-wrap .ss-limpa svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
.ss-wrap .ss-limpa[hidden],.ss-opt[hidden],.ss-group[hidden],.ss-nada[hidden]{display:none}
.ss-nada{margin:0;padding:6px 22px 16px;color:var(--ss-mut);font-size:15px}
.ss-group{font-size:12px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:var(--ss-mut);padding:12px 12px 4px}
.ss-opt{display:flex;align-items:center;gap:12px;width:100%;min-height:50px;padding:10px 12px;border:0;border-radius:14px;background:transparent;color:inherit;font:inherit;font-size:16px;line-height:1.3;text-align:left;cursor:pointer}
.ss-opt span{flex:1;min-width:0;overflow-wrap:anywhere}
.ss-opt:focus-visible{outline:none}
html[data-foco="teclado"] .ss-opt:focus-visible{background:var(--ss-soft2)}
html:not([data-foco="teclado"]) .ss-wrap :focus-visible{outline:none}
.ss-opt.on{background:var(--ss-soft);font-weight:600}
.ss-opt.on svg{color:var(--ss-a)}
.ss-opt:not(.on) svg{visibility:hidden}
.ss-opt:disabled{opacity:.45;cursor:default}
@media (min-width:700px){.ss-wrap{align-items:center}.ss-sheet{max-width:440px;border-radius:28px;transform:translateY(16px) scale(.98);opacity:0;transition:transform .16s,opacity .16s}.ss-wrap.in .ss-sheet{opacity:1}.ss-grab{display:none}.ss-head{padding-top:14px}}
@media (prefers-reduced-motion:reduce){.ss-back,.ss-sheet{transition:none}}
`,s='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>',n='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',l='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg>',c='<svg class="ss-lupa" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',p=u=>String(u||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/\s+/g," ").trim(),m=()=>{if(document.getElementById("ss-css"))return;let u=document.createElement("style");u.id="ss-css",u.textContent=r,(document.head||document.documentElement).appendChild(u)};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",m):m();let h=u=>u.parentNode&&u.parentNode.host&&u.parentNode.nodeType===11?u.parentNode.host:u.parentNode||(u.host?u.host:null),b=u=>{let _=/rgba?\(([^)]+)\)/.exec(u||"");if(!_)return null;let y=_[1].split(/[ ,/]+/).filter(Boolean).map(Number);return{r:y[0],g:y[1],b:y[2],a:y.length>3?y[3]:1}},f=({r:u,g:_,b:y})=>(.2126*u+.7152*_+.0722*y)/255,v=(u,_)=>{let y=b(u)||(/^#([0-9a-f]{6})$/i.test(u)?{r:parseInt(u.slice(1,3),16),g:parseInt(u.slice(3,5),16),b:parseInt(u.slice(5,7),16)}:{r:100,g:160,b:240});return`rgba(${y.r},${y.g},${y.b},${_})`};function w(u){let _=getComputedStyle(u),y=et=>{for(let H of et){let O=_.getPropertyValue(H).trim();if(O)return O}return""},C=null;for(let et=u;et&&et.nodeType===1;et=h(et)){let H=b(getComputedStyle(et).backgroundColor);if(H&&H.a>.5){C=f(H)<.45;break}}C===null&&(C=!!(window.matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches));let R=o.theme&&o.theme()||{};C=R.dark??C;let P=R.accent||y(["--rv-accent","--a","--accent","--cor"])||"#64b5f6",W=R.bg||y(["--rv-surface","--surface","--card"]),it=R.fg||y(["--rv-text","--text","--fg","--ink"]),at=R.muted||y(["--rv-muted","--muted","--mut"]);return{"--ss-bg":W||(C?"#1b2229":"#ffffff"),"--ss-fg":it||(C?"#e8edf3":"#141a22"),"--ss-mut":at||(C?"#9aa6b4":"#5b6573"),"--ss-line2":C?"rgba(255,255,255,.18)":"rgba(0,0,0,.14)","--ss-a":P,"--ss-soft":v(P,C?.22:.16),"--ss-soft2":C?"rgba(255,255,255,.06)":"rgba(0,0,0,.05)","--ss-scrim":y(["--rv-scrim","--scrim"])||"rgba(0,0,0,.45)","--ss-font":_.fontFamily||"system-ui, sans-serif"}}function E(u){let _=u.getAttribute("aria-label");if(_)return _;let y=u.getRootNode(),C=u.getAttribute("aria-labelledby");if(C&&y.getElementById){let P=C.split(/\s+/).map(W=>(y.getElementById(W)||{}).textContent||"").join(" ").trim();if(P)return P}if(u.id&&y.querySelector){let P=y.querySelector(`label[for="${CSS.escape(u.id)}"]`);if(P)return P.textContent.trim()}let R=u.closest("label, .field");if(R){let P=R.querySelector(".flabel, .label, legend, b, span");if(P&&!P.contains(u))return P.textContent.trim()}return""}function k(u){try{let P=o.icon&&o.icon(u);if(P)return P}catch{}let _=u.getRootNode(),y=[],C=u.getAttribute("aria-labelledby");C&&_.getElementById&&C.split(/\s+/).forEach(P=>y.push(_.getElementById(P))),u.id&&_.querySelector&&y.push(_.querySelector(`label[for="${CSS.escape(u.id)}"]`));let R=u.closest("label, .field, .campo");R&&y.push(R.querySelector("label, .lbl, .flabel, .label, legend, b, span"));for(let P of y){let W=P&&!P.contains(u)&&P.querySelector("svg");if(W)return W.outerHTML}return l}function I(u){let _=u.closest?u.closest("dialog"):null;if(!_||!_.open)return!1;try{return _.matches(":modal")}catch{return!0}}function S(u){if(t||!u||u.disabled||u.multiple)return;let _=I(u),y=document.createElement(_?"dialog":"div");y.className="ss-wrap";for(let[M,q]of Object.entries(w(u)))y.style.setProperty(M,q);let C=E(u),R=document.createElement("div");R.className="ss-sheet",R.setAttribute("role","dialog"),R.setAttribute("aria-modal","true"),C&&R.setAttribute("aria-label",C),R.innerHTML=`<div class="ss-grab"></div><div class="ss-head"><span class="ss-ic" aria-hidden="true">${k(u)}</span><b></b><button type="button" class="ss-x" tabindex="-1" aria-label="Fechar">${s}</button></div><div class="ss-list" role="listbox"></div>`,R.querySelector(".ss-head b").textContent=C;let P=R.querySelector(".ss-list"),W=null,it="",at=M=>{let q=document.createElement("button");q.type="button",q.className=`ss-opt${M.selected?" on":""}`,q.setAttribute("role","option"),q.setAttribute("aria-selected",M.selected?"true":"false"),q.disabled=M.disabled,q.innerHTML=`<span></span>${n}`,q.firstChild.textContent=M.label||M.textContent,q.dataset.ssTexto=p(`${q.firstChild.textContent} ${it}`),q.addEventListener("click",()=>$(M.value)),M.selected&&(W=q),P.appendChild(q)};for(let M of u.children)if(M.tagName==="OPTGROUP"){let q=document.createElement("div");q.className="ss-group",q.textContent=M.label,P.appendChild(q),it=M.label||"";for(let L of M.children)L.tagName==="OPTION"&&!L.hidden&&at(L);it=""}else M.tagName==="OPTION"&&!M.hidden&&at(M);let et=[...P.querySelectorAll(".ss-opt")],H=null;if(et.length>=e){let M=document.createElement("div");M.className="ss-busca";let q=(C?`Procurar em ${C}`:"Procurar").replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;");M.innerHTML=`${c}<input type="search" placeholder="Procurar" aria-label="${q}" autocomplete="off" spellcheck="false" enterkeyhint="search"><button type="button" class="ss-limpa" tabindex="-1" aria-label="Limpar a busca" hidden>${s}</button>`,H=M.querySelector("input");let L=M.querySelector(".ss-limpa"),z=document.createElement("p");z.className="ss-nada",z.setAttribute("role","status"),z.textContent="Nada encontrado.",z.hidden=!0;let j=()=>{let U=p(H.value),K=U?U.split(" "):[],Y=!1;for(let Z of et){let X=K.every(nt=>Z.dataset.ssTexto.includes(nt));Z.hidden=!X,X&&(Y=!0)}for(let Z of P.querySelectorAll(".ss-group")){let X=Z.nextElementSibling,nt=!1;for(;X&&!X.classList.contains("ss-group");X=X.nextElementSibling)X.hidden||(nt=!0);Z.hidden=!nt}z.hidden=Y,L.hidden=!H.value,P.scrollTop=0};H.addEventListener("input",j),H.addEventListener("keydown",U=>{if(U.key==="Enter"){U.preventDefault();let K=et.find(Y=>!Y.hidden&&!Y.disabled);K&&H.value.trim()&&K.click()}}),L.addEventListener("mousedown",U=>U.preventDefault()),L.addEventListener("click",()=>{H.value="",j(),matchMedia("(hover: hover) and (pointer: fine)").matches&&H.focus({preventScroll:!0})}),R.insertBefore(M,P),M.after(z),P.setAttribute("aria-label",C||"Op\xE7\xF5es")}let O=document.createElement("div");if(O.className="ss-back",y.append(O,R),document.body.appendChild(y),t={sel:u,wrap:y,pending:null,closing:!1},_){try{y.showModal()}catch{}y.addEventListener("cancel",M=>{M.preventDefault(),A()})}O.addEventListener("click",()=>A()),R.querySelector(".ss-x").addEventListener("click",()=>A()),y.addEventListener("keydown",M=>{if(M.key==="Escape")M.preventDefault(),M.stopPropagation(),A();else if(M.key==="ArrowDown"||M.key==="ArrowUp"){let q=[...P.querySelectorAll(".ss-opt:not(:disabled):not([hidden])")],L=q.indexOf(document.activeElement);if(H&&M.key==="ArrowUp"&&L<=0&&document.activeElement!==H){M.preventDefault(),H.focus();return}let z=document.activeElement===H?M.key==="ArrowDown"?q[0]:null:q[Math.max(0,Math.min(q.length-1,L+(M.key==="ArrowDown"?1:-1)))];z&&(M.preventDefault(),z.focus())}else H&&document.activeElement!==H&&M.key.length===1&&M.key!==" "&&!M.ctrlKey&&!M.metaKey&&!M.altKey&&H.focus({preventScroll:!0})});try{history.pushState(history.state,"")}catch{}requestAnimationFrame(()=>{H&&(R.style.height=`${R.offsetHeight}px`),y.classList.add("in"),W?(W.scrollIntoView({block:"center"}),W.focus({preventScroll:!0})):R.querySelector(".ss-x").focus({preventScroll:!0})})}function A(u=null){if(!t||t.closing)return;t.closing=!0,t.pending=u;let _=t,y=()=>{if(t!==_)return;t=null,_.wrap.open&&_.wrap.close(),_.wrap.classList.remove("in"),_.wrap.classList.add("out"),setTimeout(()=>_.wrap.remove(),220);let C=_.sel;_.pending!==null&&C.value!==_.pending&&(C.value=_.pending,C.dispatchEvent(new Event("input",{bubbles:!0,composed:!0})),C.dispatchEvent(new Event("change",{bubbles:!0,composed:!0})));try{C.focus({preventScroll:!0})}catch{}};if(_.finish=y,_.byBack)return y();history.back(),setTimeout(y,400)}let $=u=>A(u);window.addEventListener("popstate",u=>{if(t){if(u.stopImmediatePropagation(),t.closing)return t.finish&&t.finish();t.byBack=!0,A()}});function T(u){let _=u.composedPath?u.composedPath():[u.target],y=_[0];if(y&&y.tagName==="SELECT")return y;if(typeof u.clientX!="number")return null;for(let C of _.slice(0,6)){if(!C||C.nodeType!==1||C===document.body||C===document.documentElement)break;for(let R of C.querySelectorAll("select")){if(R.disabled||R.multiple)continue;let P=R.getBoundingClientRect();if(P.width&&u.clientX>=P.left&&u.clientX<=P.right&&u.clientY>=P.top&&u.clientY<=P.bottom&&F(R,u.clientX,u.clientY))return R}}return null}function F(u,_,y){let C=u.style.getPropertyValue("pointer-events");u.style.setProperty("pointer-events","auto","important");let R=null;try{let P=u.getRootNode();R=(P.elementFromPoint?P:document).elementFromPoint(_,y)}catch{}return C?u.style.setProperty("pointer-events",C):u.style.removeProperty("pointer-events"),R===u}let D=u=>{let _=u.composedPath?u.composedPath()[0]:u.target;return _&&_.tagName==="SELECT"&&!_.disabled&&!_.multiple?_:null};window.addEventListener("touchstart",u=>{let _=u.touches[0];i=_?{x:_.clientX,y:_.clientY}:null},{capture:!0,passive:!0}),window.addEventListener("touchend",u=>{let _=D(u);if(!_||t)return;let y=u.changedTouches[0];i&&y&&Math.hypot(y.clientX-i.x,y.clientY-i.y)>10||(u.preventDefault(),a=Date.now(),S(_))},{capture:!0,passive:!1}),window.addEventListener("mousedown",u=>{D(u)&&u.preventDefault()},!0),window.addEventListener("click",u=>{if(t)return;let _=T(u);_&&(u.preventDefault(),u.stopPropagation(),Date.now()-a>600&&S(_))},!0),window.addEventListener("keydown",u=>{let _=D(u);!_||t||(u.key==="Enter"||u.key===" "||u.key==="F4"||u.altKey&&(u.key==="ArrowDown"||u.key==="ArrowUp"))&&(u.preventDefault(),S(_))},!0),o.open=S,o.close=()=>A()})();(function(){if(window.__haTema)return;var o={light:{bg:"#fafafa",card:"#ffffff"},dark:{bg:"#111111",card:"#1c1c1c"}},t={cores:{light:o.light,dark:o.dark},doHA:null,aplicar:s};window.__haTema=t;function e(){var h=[];try{window.parent&&window.parent!==window&&h.push(window.parent)}catch{}try{window.top&&window.top!==window&&h.indexOf(window.top)<0&&h.push(window.top)}catch{}for(var b=0;b<h.length;b++)try{var f=h[b].document,v=f&&f.querySelector("home-assistant");if(v)return{win:h[b],doc:f,el:v}}catch{}return null}function a(h){var b=document.createElement("canvas").getContext("2d");if(!b)return!1;b.fillStyle="#000",b.fillStyle=h;var f=/^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})/i.exec(b.fillStyle),v=f?[parseInt(f[1],16),parseInt(f[2],16),parseInt(f[3],16)]:(b.fillStyle.match(/\d+(\.\d+)?/g)||[0,0,0]).map(Number);return(.2126*v[0]+.7152*v[1]+.0722*v[2])/255<.5}function i(h,b){try{var f=document.createElement("canvas");f.width=f.height=1;var v=f.getContext("2d");if(!v)return h;v.fillStyle="#010203",v.fillStyle=h;var w=String(v.fillStyle);if(w.charAt(0)==="#"||w==="#010203"||!/^rgba?\(/.test(w))return h;v.fillStyle=b,v.fillRect(0,0,1,1),v.fillStyle=h,v.fillRect(0,0,1,1);var E=v.getImageData(0,0,1,1).data;return"#"+[E[0],E[1],E[2]].map(function(k){return(k<16?"0":"")+k.toString(16)}).join("")}catch{return h}}function r(){var h=e();if(!h)return null;try{var b=h.win.getComputedStyle(h.doc.documentElement),f=b.getPropertyValue("--primary-background-color").trim(),v=b.getPropertyValue("--ha-card-background").trim()||b.getPropertyValue("--card-background-color").trim();if(!f)return null;var w=h.el.hass&&h.el.hass.themes,E=w&&typeof w.darkMode=="boolean"?w.darkMode:a(f),k=o[E?"dark":"light"];return f=i(f,k.bg),{modo:E?"dark":"light",bg:f,card:v?i(v,f):k.card}}catch{return null}}function s(){var h=r(),b=document.documentElement.style;t.doHA=h?h.modo:null,["light","dark"].forEach(function(f){var v=h&&h.modo===f?{bg:h.bg,card:h.card}:o[f];t.cores[f]=v,b.getPropertyValue("--ha-bg-"+f)!==v.bg&&b.setProperty("--ha-bg-"+f,v.bg),b.getPropertyValue("--ha-card-"+f)!==v.card&&b.setProperty("--ha-card-"+f,v.card)}),p()}var n=null,l=0;function c(){l||(l=setTimeout(function(){l=0,s()},60))}function p(){var h=e();if(!(!h||n===h.doc.documentElement||typeof MutationObserver!="function"))try{new MutationObserver(c).observe(h.doc.documentElement,{attributes:!0,attributeFilter:["style","class"]}),n=h.doc.documentElement}catch{}}s();try{var m=window.matchMedia&&matchMedia("(prefers-color-scheme: dark)");m&&m.addEventListener&&m.addEventListener("change",c)}catch{}document.addEventListener("visibilitychange",function(){document.hidden||c()}),setTimeout(s,400),setTimeout(s,2e3)})();function Fa(o=window){if(!o||o.__tecladoCalmo)return;o.__tecladoCalmo=!0;let t=o.matchMedia&&o.matchMedia("(hover: none) and (pointer: coarse)"),e=o.HTMLElement&&o.HTMLElement.prototype;if(t&&t.matches&&e&&e.focus){let s=null,n=0,l=null,c=0,p=v=>!v||!v.tagName||v.disabled||v.readOnly?!1:v.isContentEditable||v.tagName==="TEXTAREA"?!0:v.tagName==="INPUT"&&/^(text|search|email|number|tel|url|password|)$/.test((v.getAttribute("type")||"").toLowerCase()),m=v=>v.composedPath&&v.composedPath()[0]||v.target,h=()=>!!s||Date.now()-n<1e3,b=v=>{if(!l||Date.now()-c>1500)return!1;if(l===v||v.contains&&v.contains(l))return!0;let w=l.closest&&l.closest("label");return!!(w&&(w.contains(v)||w.htmlFor&&w.htmlFor===v.id))||!!(l.closest&&l.closest("[data-escrever]"))};o.addEventListener("pointerdown",v=>{l=m(v),c=Date.now()},!0),o.addEventListener("focusin",v=>{let w=m(v);if(!p(w)){s=null;return}if(!h()&&!b(w)){w.blur();return}s=w},!0),o.addEventListener("focusout",v=>{let w=m(v);p(w)&&(w===s&&(n=Date.now()),s=null)},!0);let f=e.focus;e.focus=function(){if(!(p(this)&&!h()&&!b(this)))return f.apply(this,arguments)}}let a=()=>{for(let s of[o.parent,o.top])try{if(!s||s===o)continue;let n=s.document&&s.document.scrollingElement;(s.scrollY||n&&n.scrollTop)&&s.scrollTo(0,0)}catch{}},i=0,r=()=>{a(),Date.now()<i&&o.setTimeout(r,60)};o.addEventListener("focusin",s=>{let n=s.composedPath&&s.composedPath()[0]||s.target;if(!n||!/^(INPUT|TEXTAREA)$/.test(n.tagName||""))return;let l=Date.now()>=i;i=Date.now()+900,l&&r()},!0),o.visualViewport&&o.visualViewport.addEventListener("resize",a)}function Ia(o,t=window){if(!o)return"";if(t.matchMedia&&t.matchMedia("(hover: hover) and (pointer: fine)").matches)return o.focus({preventScroll:!0}),o.scrollIntoView({block:"center"}),"foco";let e=o.getBoundingClientRect();return e.top<0||e.bottom>(t.innerHeight||0)?(o.scrollIntoView({block:"center"}),"rolou"):""}(()=>{if(window.__textareas)return;let o=()=>`textareas:${(document.title||"app").split(/[·|-]/)[0].trim()}:`,t=m=>m.dataset.size||m.id||m.name||m.getAttribute("aria-label")||m.placeholder||"",e=m=>{try{return Number(localStorage.getItem(o()+m))||0}catch{return 0}},a=(m,h)=>{try{localStorage.setItem(o()+m,String(Math.round(h)))}catch{}},i=new WeakMap,r=typeof ResizeObserver=="function"?new ResizeObserver(m=>m.forEach(({target:h})=>{let b=parseFloat(h.style.height);!b||b===h.__tsSet||(clearTimeout(i.get(h)),i.set(h,setTimeout(()=>{let f=t(h),v=parseFloat(h.style.height);f&&v&&a(f,v),h.__tsSet=v},400)))})):null,s=m=>{if(!(m instanceof HTMLTextAreaElement)||m.dataset.size==="off"||m.__tsDone)return;m.__tsDone=!0,m.style.resize="vertical";let h=t(m),b=h&&e(h);b&&(m.style.height=`${b}px`,m.__tsSet=b),r&&r.observe(m)},n=new WeakSet,l=m=>{!m||m.nodeType!==1||(m.tagName==="TEXTAREA"&&s(m),m.shadowRoot&&c(m.shadowRoot),m.querySelectorAll&&(m.querySelectorAll("textarea").forEach(s),m.querySelectorAll("*").forEach(h=>h.shadowRoot&&c(h.shadowRoot))))};function c(m){n.has(m)||(n.add(m),new MutationObserver(h=>h.forEach(b=>b.addedNodes.forEach(l))).observe(m,{childList:!0,subtree:!0}),m.querySelectorAll("textarea").forEach(s),m.querySelectorAll("*").forEach(h=>h.shadowRoot&&c(h.shadowRoot)))}window.__textareas={fit:s,keyOf:t};let p=()=>c(document.body||document.documentElement);document.body?p():document.addEventListener("DOMContentLoaded",p)})();var de=globalThis,Qe=de.ShadowRoot&&(de.ShadyCSS===void 0||de.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Ge=Symbol(),Da=new WeakMap,pe=class{constructor(t,e,a){if(this._$cssResult$=!0,a!==Ge)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.i,e=this.t;if(Qe&&t===void 0){let a=e!==void 0&&e.length===1;a&&(t=Da.get(e)),t===void 0&&((this.i=t=new CSSStyleSheet).replaceSync(this.cssText),a&&Da.set(e,t))}return t}toString(){return this.cssText}},rt=o=>new pe(typeof o=="string"?o:o+"",void 0,Ge),Gt=(o,...t)=>{let e=o.length===1?o[0]:t.reduce((a,i,r)=>a+(s=>{if(s._$cssResult$===!0)return s.cssText;if(typeof s=="number")return s;throw Error("Value passed to 'css' function must be a 'css' function result: "+s+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+o[r+1],o[0]);return new pe(e,o,Ge)},hs=(o,t)=>{if(Qe)o.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of t){let a=document.createElement("style"),i=de.litNonce;i!==void 0&&a.setAttribute("nonce",i),a.textContent=e.cssText,o.appendChild(a)}},Na=Qe?o=>o:o=>o instanceof CSSStyleSheet?(t=>{let e="";for(let a of t.cssRules)e+=a.cssText;return rt(e)})(o):o,{is:us,defineProperty:ms,getOwnPropertyDescriptor:fs,getOwnPropertyNames:gs,getOwnPropertySymbols:bs,getPrototypeOf:vs}=Object,ye=globalThis,La=ye.trustedTypes,xs=La?La.emptyScript:"",_s=ye.reactiveElementPolyfillSupport,Ut=(o,t)=>o,Ke={toAttribute(o,t){switch(t){case Boolean:o=o?xs:null;break;case Object:case Array:o=o==null?o:JSON.stringify(o)}return o},fromAttribute(o,t){let e=o;switch(t){case Boolean:e=o!==null;break;case Number:e=o===null?null:Number(o);break;case Object:case Array:try{e=JSON.parse(o)}catch{e=null}}return e}},ii=(o,t)=>!us(o,t),ja={attribute:!0,type:String,converter:Ke,reflect:!1,useDefault:!1,hasChanged:ii};Symbol.metadata??=Symbol("metadata"),ye.litPropertyMetadata??=new WeakMap;var vt=class extends HTMLElement{static addInitializer(t){this.o(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this.u&&[...this.u.keys()]}static createProperty(t,e=ja){if(e.state&&(e.attribute=!1),this.o(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){let a=Symbol(),i=this.getPropertyDescriptor(t,a,e);i!==void 0&&ms(this.prototype,t,i)}}static getPropertyDescriptor(t,e,a){let{get:i,set:r}=fs(this.prototype,t)??{get(){return this[e]},set(s){this[e]=s}};return{get:i,set(s){let n=i?.call(this);r?.call(this,s),this.requestUpdate(t,n,a)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??ja}static o(){if(this.hasOwnProperty(Ut("elementProperties")))return;let t=vs(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(Ut("finalized")))return;if(this.finalized=!0,this.o(),this.hasOwnProperty(Ut("properties"))){let e=this.properties,a=[...gs(e),...bs(e)];for(let i of a)this.createProperty(i,e[i])}let t=this[Symbol.metadata];if(t!==null){let e=litPropertyMetadata.get(t);if(e!==void 0)for(let[a,i]of e)this.elementProperties.set(a,i)}this.u=new Map;for(let[e,a]of this.elementProperties){let i=this.p(e,a);i!==void 0&&this.u.set(i,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let e=[];if(Array.isArray(t)){let a=new Set(t.flat(1/0).reverse());for(let i of a)e.unshift(Na(i))}else t!==void 0&&e.push(Na(t));return e}static p(t,e){let a=e.attribute;return a===!1?void 0:typeof a=="string"?a:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this.v=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this.m=null,this._()}_(){this.S=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this.$(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this.P??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this.P?.delete(t)}$(){let t=new Map,e=this.constructor.elementProperties;for(let a of e.keys())this.hasOwnProperty(a)&&(t.set(a,this[a]),delete this[a]);t.size>0&&(this.v=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return hs(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this.P?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this.P?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,a){this._$AK(t,a)}C(t,e){let a=this.constructor.elementProperties.get(t),i=this.constructor.p(t,a);if(i!==void 0&&a.reflect===!0){let r=(a.converter?.toAttribute!==void 0?a.converter:Ke).toAttribute(e,a.type);this.m=t,r==null?this.removeAttribute(i):this.setAttribute(i,r),this.m=null}}_$AK(t,e){let a=this.constructor,i=a.u.get(t);if(i!==void 0&&this.m!==i){let r=a.getPropertyOptions(i),s=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:Ke;this.m=i;let n=s.fromAttribute(e,r.type);this[i]=n??this.T?.get(i)??n,this.m=null}}requestUpdate(t,e,a,i=!1,r){if(t!==void 0){let s=this.constructor;if(i===!1&&(r=this[t]),a??=s.getPropertyOptions(t),!((a.hasChanged??ii)(r,e)||a.useDefault&&a.reflect&&r===this.T?.get(t)&&!this.hasAttribute(s.p(t,a))))return;this.M(t,e,a)}this.isUpdatePending===!1&&(this.S=this.k())}M(t,e,{useDefault:a,reflect:i,wrapped:r},s){a&&!(this.T??=new Map).has(t)&&(this.T.set(t,s??e??this[t]),r!==!0||s!==void 0)||(this._$AL.has(t)||(this.hasUpdated||a||(e=void 0),this._$AL.set(t,e)),i===!0&&this.m!==t&&(this.A??=new Set).add(t))}async k(){this.isUpdatePending=!0;try{await this.S}catch(e){Promise.reject(e)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this.v){for(let[i,r]of this.v)this[i]=r;this.v=void 0}let a=this.constructor.elementProperties;if(a.size>0)for(let[i,r]of a){let{wrapped:s}=r,n=this[i];s!==!0||this._$AL.has(i)||n===void 0||this.M(i,void 0,r,n)}}let t=!1,e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this.P?.forEach(a=>a.hostUpdate?.()),this.update(e)):this.U()}catch(a){throw t=!1,this.U(),a}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this.P?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}U(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this.S}shouldUpdate(t){return!0}update(t){this.A&&=this.A.forEach(e=>this.C(e,this[e])),this.U()}updated(t){}firstUpdated(t){}};vt.elementStyles=[],vt.shadowRootOptions={mode:"open"},vt[Ut("elementProperties")]=new Map,vt[Ut("finalized")]=new Map,_s?.({ReactiveElement:vt}),(ye.reactiveElementVersions??=[]).push("2.1.2");var ta=globalThis,Ba=o=>o,he=ta.trustedTypes,Ha=he?he.createPolicy("lit-html",{createHTML:o=>o}):void 0,ea="$lit$",mt=`lit$${Math.random().toFixed(9).slice(2)}$`,aa="?"+mt,ws=`<${aa}>`,At=document,Yt=()=>At.createComment(""),Jt=o=>o===null||typeof o!="object"&&typeof o!="function",ia=Array.isArray,oi=o=>ia(o)||typeof o?.[Symbol.iterator]=="function",We=`[ 	
\f\r]`,Vt=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Va=/-->/g,Ua=/>/g,kt=RegExp(`>|${We}(?:([^\\s"'>=/]+)(${We}*=${We}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Wa=/'/g,Ya=/"/g,si=/^(?:script|style|textarea|title)$/i,oa=o=>(t,...e)=>({_$litType$:o,strings:t,values:e}),d=oa(1),ys=oa(2),Hr=oa(3),J=Symbol.for("lit-noChange"),x=Symbol.for("lit-nothing"),Ja=new WeakMap,St=At.createTreeWalker(At,129);function ri(o,t){if(!ia(o)||!o.hasOwnProperty("raw"))throw Error("invalid template strings array");return Ha!==void 0?Ha.createHTML(t):t}var ni=(o,t)=>{let e=o.length-1,a=[],i,r=t===2?"<svg>":t===3?"<math>":"",s=Vt;for(let n=0;n<e;n++){let l=o[n],c,p,m=-1,h=0;for(;h<l.length&&(s.lastIndex=h,p=s.exec(l),p!==null);)h=s.lastIndex,s===Vt?p[1]==="!--"?s=Va:p[1]!==void 0?s=Ua:p[2]!==void 0?(si.test(p[2])&&(i=RegExp("</"+p[2],"g")),s=kt):p[3]!==void 0&&(s=kt):s===kt?p[0]===">"?(s=i??Vt,m=-1):p[1]===void 0?m=-2:(m=s.lastIndex-p[2].length,c=p[1],s=p[3]===void 0?kt:p[3]==='"'?Ya:Wa):s===Ya||s===Wa?s=kt:s===Va||s===Ua?s=Vt:(s=kt,i=void 0);let b=s===kt&&o[n+1].startsWith("/>")?" ":"";r+=s===Vt?l+ws:m>=0?(a.push(c),l.slice(0,m)+ea+l.slice(m)+mt+b):l+mt+(m===-2?n:b)}return[ri(o,r+(o[e]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),a]},Kt=class o{constructor({strings:t,_$litType$:e},a){let i;this.parts=[];let r=0,s=0,n=t.length-1,l=this.parts,[c,p]=ni(t,e);if(this.el=o.createElement(c,a),St.currentNode=this.el.content,e===2||e===3){let m=this.el.content.firstChild;m.replaceWith(...m.childNodes)}for(;(i=St.nextNode())!==null&&l.length<n;){if(i.nodeType===1){if(i.hasAttributes())for(let m of i.getAttributeNames())if(m.endsWith(ea)){let h=p[s++],b=i.getAttribute(m).split(mt),f=/([.?@])?(.*)/.exec(h);l.push({type:1,index:r,name:f[2],strings:b,ctor:f[1]==="."?me:f[1]==="?"?fe:f[1]==="@"?ge:Ct}),i.removeAttribute(m)}else m.startsWith(mt)&&(l.push({type:6,index:r}),i.removeAttribute(m));if(si.test(i.tagName)){let m=i.textContent.split(mt),h=m.length-1;if(h>0){i.textContent=he?he.emptyScript:"";for(let b=0;b<h;b++)i.append(m[b],Yt()),St.nextNode(),l.push({type:2,index:++r});i.append(m[h],Yt())}}}else if(i.nodeType===8)if(i.data===aa)l.push({type:2,index:r});else{let m=-1;for(;(m=i.data.indexOf(mt,m+1))!==-1;)l.push({type:7,index:r}),m+=mt.length-1}r++}}static createElement(t,e){let a=At.createElement("template");return a.innerHTML=t,a}};function Mt(o,t,e=o,a){if(t===J)return t;let i=a!==void 0?e.N?.[a]:e.O,r=Jt(t)?void 0:t._$litDirective$;return i?.constructor!==r&&(i?._$AO?.(!1),r===void 0?i=void 0:(i=new r(o),i._$AT(o,e,a)),a!==void 0?(e.N??=[])[a]=i:e.O=i),i!==void 0&&(t=Mt(o,i._$AS(o,t.values),i,a)),t}var ue=class{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}R(t){let{el:{content:e},parts:a}=this._$AD,i=(t?.creationScope??At).importNode(e,!0);St.currentNode=i;let r=St.nextNode(),s=0,n=0,l=a[0];for(;l!==void 0;){if(s===l.index){let c;l.type===2?c=new $e(r,r.nextSibling,this,t):l.type===1?c=new l.ctor(r,l.name,l.strings,this,t):l.type===6&&(c=new be(r,this,t)),this._$AV.push(c),l=a[++n]}s!==l?.index&&(r=St.nextNode(),s++)}return St.currentNode=At,i}V(t){let e=0;for(let a of this._$AV)a!==void 0&&(a.strings!==void 0?(a._$AI(t,a,e),e+=a.strings.length-2):a._$AI(t[e])),e++}},$e=class li{get _$AU(){return this._$AM?._$AU??this.D}constructor(t,e,a,i){this.type=2,this._$AH=x,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=a,this.options=i,this.D=i?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,e=this._$AM;return e!==void 0&&t?.nodeType===11&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=Mt(this,t,e),Jt(t)?t===x||t==null||t===""?(this._$AH!==x&&this._$AR(),this._$AH=x):t!==this._$AH&&t!==J&&this.L(t):t._$litType$!==void 0?this.j(t):t.nodeType!==void 0?this.I(t):oi(t)?this.H(t):this.L(t)}B(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}I(t){this._$AH!==t&&(this._$AR(),this._$AH=this.B(t))}L(t){this._$AH!==x&&Jt(this._$AH)?this._$AA.nextSibling.data=t:this.I(At.createTextNode(t)),this._$AH=t}j(t){let{values:e,_$litType$:a}=t,i=typeof a=="number"?this._$AC(t):(a.el===void 0&&(a.el=Kt.createElement(ri(a.h,a.h[0]),this.options)),a);if(this._$AH?._$AD===i)this._$AH.V(e);else{let r=new ue(i,this),s=r.R(this.options);r.V(e),this.I(s),this._$AH=r}}_$AC(t){let e=Ja.get(t.strings);return e===void 0&&Ja.set(t.strings,e=new Kt(t)),e}H(t){ia(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,a,i=0;for(let r of t)i===e.length?e.push(a=new li(this.B(Yt()),this.B(Yt()),this,this.options)):a=e[i],a._$AI(r),i++;i<e.length&&(this._$AR(a&&a._$AB.nextSibling,i),e.length=i)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){let a=Ba(t).nextSibling;Ba(t).remove(),t=a}}setConnected(t){this._$AM===void 0&&(this.D=t,this._$AP?.(t))}},Ct=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,a,i,r){this.type=1,this._$AH=x,this._$AN=void 0,this.element=t,this.name=e,this._$AM=i,this.options=r,a.length>2||a[0]!==""||a[1]!==""?(this._$AH=Array(a.length-1).fill(new String),this.strings=a):this._$AH=x}_$AI(t,e=this,a,i){let r=this.strings,s=!1;if(r===void 0)t=Mt(this,t,e,0),s=!Jt(t)||t!==this._$AH&&t!==J,s&&(this._$AH=t);else{let n=t,l,c;for(t=r[0],l=0;l<r.length-1;l++)c=Mt(this,n[a+l],e,l),c===J&&(c=this._$AH[l]),s||=!Jt(c)||c!==this._$AH[l],c===x?t=x:t!==x&&(t+=(c??"")+r[l+1]),this._$AH[l]=c}s&&!i&&this.W(t)}W(t){t===x?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},me=class extends Ct{constructor(){super(...arguments),this.type=3}W(t){this.element[this.name]=t===x?void 0:t}},fe=class extends Ct{constructor(){super(...arguments),this.type=4}W(t){this.element.toggleAttribute(this.name,!!t&&t!==x)}},ge=class extends Ct{constructor(t,e,a,i,r){super(t,e,a,i,r),this.type=5}_$AI(t,e=this){if((t=Mt(this,t,e,0)??x)===J)return;let a=this._$AH,i=t===x&&a!==x||t.capture!==a.capture||t.once!==a.once||t.passive!==a.passive,r=t!==x&&(a===x||i);i&&this.element.removeEventListener(this.name,this,a),r&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},be=class{constructor(t,e,a){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=a}get _$AU(){return this._$AM._$AU}_$AI(t){Mt(this,t)}},$s={q:ea,J:mt,Z:aa,F:1,G:ni,K:ue,X:oi,Y:Mt,tt:$e,st:Ct,it:fe,et:ge,ht:me,ot:be},ks=ta.litHtmlPolyfillSupport;ks?.(Kt,$e),(ta.litHtmlVersions??=[]).push("3.3.3");var ci=(o,t,e)=>{let a=e?.renderBefore??t,i=a._$litPart$;if(i===void 0){let r=e?.renderBefore??null;a._$litPart$=i=new $e(t.insertBefore(Yt(),r),r,void 0,e??{})}return i._$AI(o),i},sa=globalThis;var _t=class extends vt{constructor(){super(...arguments),this.renderOptions={host:this},this.rt=void 0}createRenderRoot(){let t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this.rt=ci(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this.rt?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this.rt?.setConnected(!1)}render(){return J}};_t._$litElement$=!0,_t.finalized=!0,sa.litElementHydrateSupport?.({LitElement:_t});var Ss=sa.litElementPolyfillSupport;Ss?.({LitElement:_t});(sa.litElementVersions??=[]).push("4.2.2");var{tt:As}=$s,Ka=o=>o,Ms=o=>o===null||typeof o!="object"&&typeof o!="function";var Za=(o,t)=>t===void 0?o?._$litType$!==void 0:o?._$litType$===t,Cs=o=>o?._$litType$?.h!=null;var di=o=>o.strings===void 0,Xa=()=>document.createComment(""),xt=(o,t,e)=>{let a=o._$AA.parentNode,i=t===void 0?o._$AB:t._$AA;if(e===void 0){let r=a.insertBefore(Xa(),i),s=a.insertBefore(Xa(),i);e=new As(r,s,o,o.options)}else{let r=e._$AB.nextSibling,s=e._$AM,n=s!==o;if(n){let l;e._$AQ?.(o),e._$AM=o,e._$AP!==void 0&&(l=o._$AU)!==s._$AU&&e._$AP(l)}if(r!==i||n){let l=e._$AA;for(;l!==r;){let c=Ka(l).nextSibling;Ka(a).insertBefore(l,i),l=c}}}return e},bt=(o,t,e=o)=>(o._$AI(t,e),o),Es={},Zt=(o,t=Es)=>o._$AH=t,Ze=o=>o._$AH,Ye=o=>{o._$AR(),o._$AA.remove()},pi=o=>{o._$AR()};var ot=o=>(...t)=>({_$litDirective$:o,values:t}),lt=class{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,e,a){this.nt=t,this._$AM=e,this.ct=a}_$AS(t,e){return this.update(t,e)}update(t,e){return this.render(...e)}};var Wt=(o,t)=>{let e=o._$AN;if(e===void 0)return!1;for(let a of e)a._$AO?.(t,!1),Wt(a,t);return!0},ve=o=>{let t,e;do{if((t=o._$AM)===void 0)break;e=t._$AN,e.delete(o),o=t}while(e?.size===0)},hi=o=>{for(let t;t=o._$AM;o=t){let e=t._$AN;if(e===void 0)t._$AN=e=new Set;else if(e.has(o))break;e.add(o),Ps(t)}};function qs(o){this._$AN!==void 0?(ve(this),this._$AM=o,hi(this)):this._$AM=o}function Ts(o,t=!1,e=0){let a=this._$AH,i=this._$AN;if(i!==void 0&&i.size!==0)if(t)if(Array.isArray(a))for(let r=e;r<a.length;r++)Wt(a[r],!1),ve(a[r]);else a!=null&&(Wt(a,!1),ve(a));else Wt(this,o)}var Ps=o=>{o.type==2&&(o._$AP??=Ts,o._$AQ??=qs)},Xt=class extends lt{constructor(){super(...arguments),this._$AN=void 0}_$AT(t,e,a){super._$AT(t,e,a),hi(this),this.isConnected=t._$AU}_$AO(t,e=!0){t!==this.isConnected&&(this.isConnected=t,t?this.reconnected?.():this.disconnected?.()),e&&(Wt(this,t),ve(this))}setValue(t){if(di(this.nt))this.nt._$AI(t,this);else{let e=[...this.nt._$AH];e[this.ct]=t,this.nt._$AI(e,this,0)}}disconnected(){}reconnected(){}};var xe=class{constructor(t){this.lt=t}disconnect(){this.lt=void 0}reconnect(t){this.lt=t}deref(){return this.lt}},_e=class{constructor(){this.ut=void 0,this.dt=void 0}get(){return this.ut}pause(){this.ut??=new Promise(t=>this.dt=t)}resume(){this.dt?.(),this.ut=this.dt=void 0}};var we=class extends Xt{constructor(){super(...arguments),this.ft=new xe(this),this.vt=new _e}render(t,e){return J}update(t,[e,a]){if(this.isConnected||this.disconnected(),e===this.yt)return J;this.yt=e;let i=0,{ft:r,vt:s}=this;return(async(n,l)=>{for await(let c of n)if(await l(c)===!1)return})(e,async n=>{for(;s.get();)await s.get();let l=r.deref();if(l!==void 0){if(l.yt!==e)return!1;a!==void 0&&(n=a(n,i)),l.commitValue(n,i),i++}return!0}),J}commitValue(t,e){this.setValue(t)}disconnected(){this.ft.disconnect(),this.vt.pause()}reconnected(){this.ft.reconnect(this),this.vt.resume()}},Vr=ot(we),Ur=ot(class extends we{constructor(o){if(super(o),o.type!==2)throw Error("asyncAppend can only be used in child expressions")}update(o,t){return this.rt=o,super.update(o,t)}commitValue(o,t){t===0&&pi(this.rt);let e=xt(this.rt);bt(e,o)}}),Qa=o=>Cs(o)?o._$litType$.h:o.strings,Wr=ot(class extends lt{constructor(o){super(o),this.bt=new WeakMap}render(o){return[o]}update(o,[t]){let e=Za(this.gt)?Qa(this.gt):null,a=Za(t)?Qa(t):null;if(e!==null&&(a===null||e!==a)){let i=Ze(o).pop(),r=this.bt.get(e);if(r===void 0){let s=document.createDocumentFragment();r=ci(x,s),r.setConnected(!1),this.bt.set(e,r)}Zt(r,[i]),xt(r,void 0,i)}if(a!==null){if(e===null||e!==a){let i=this.bt.get(a);if(i!==void 0){let r=Ze(i).pop();pi(o),xt(o,void 0,r),Zt(o,[r])}}this.gt=t}else this.gt=void 0;return this.render(t)}});var Yr=ot(class extends lt{constructor(o){if(super(o),o.type!==1||o.name!=="class"||o.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(o){return" "+Object.keys(o).filter(t=>o[t]).join(" ")+" "}update(o,[t]){if(this.wt===void 0){this.wt=new Set,o.strings!==void 0&&(this._t=new Set(o.strings.join(" ").split(/\s/).filter(a=>a!=="")));for(let a in t)t[a]&&!this._t?.has(a)&&this.wt.add(a);return this.render(t)}let e=o.element.classList;for(let a of this.wt)a in t||(e.remove(a),this.wt.delete(a));for(let a in t){let i=!!t[a];i===this.wt.has(a)||this._t?.has(a)||(i?(e.add(a),this.wt.add(a)):(e.remove(a),this.wt.delete(a)))}return J}}),Os={},Jr=ot(class extends lt{constructor(){super(...arguments),this.St=Os}render(o,t){return t()}update(o,[t,e]){if(Array.isArray(t)){if(Array.isArray(this.St)&&this.St.length===t.length&&t.every((a,i)=>a===this.St[i]))return J}else if(this.St===t)return J;return this.St=Array.isArray(t)?Array.from(t):t,this.render(t,e)}});var Kr=ot(class extends lt{constructor(){super(...arguments),this.key=x}render(o,t){return this.key=o,t}update(o,[t,e]){return t!==this.key&&(Zt(o),this.key=t),e}}),ui=ot(class extends lt{constructor(o){if(super(o),o.type!==3&&o.type!==1&&o.type!==4)throw Error("The `live` directive is not allowed on child or event bindings");if(!di(o))throw Error("`live` bindings can only contain a single expression")}render(o){return o}update(o,[t]){if(t===J||t===x)return t;let e=o.element,a=o.name;if(o.type===3){if(t===e[a])return J}else if(o.type===4){if(!!t===e.hasAttribute(a))return J}else if(o.type===1&&e.getAttribute(a)===t+"")return J;return Zt(o),t}});var Je=new WeakMap,Zr=ot(class extends Xt{render(o){return x}update(o,[t]){let e=t!==this.lt;return e&&this.$t(void 0),(e||this.Tt!==this.xt)&&(this.lt=t,this.Et=o.options?.host,this.$t(this.xt=o.element)),x}$t(o){if(this.lt!==void 0)if(this.isConnected||(o=void 0),typeof this.lt=="function"){let t=this.Et??globalThis,e=Je.get(t);e===void 0&&(e=new WeakMap,Je.set(t,e)),e.get(this.lt)!==void 0&&this.lt.call(this.Et,void 0),e.set(this.lt,o),o!==void 0&&this.lt.call(this.Et,o)}else this.lt.value=o}get Tt(){return typeof this.lt=="function"?Je.get(this.Et??globalThis)?.get(this.lt):this.lt?.value}disconnected(){this.Tt===this.xt&&this.$t(void 0)}reconnected(){this.$t(this.xt)}}),Ga=(o,t,e)=>{let a=new Map;for(let i=t;i<=e;i++)a.set(o[i],i);return a},Et=ot(class extends lt{constructor(o){if(super(o),o.type!==2)throw Error("repeat() can only be used in text expressions")}Ct(o,t,e){let a;e===void 0?e=t:t!==void 0&&(a=t);let i=[],r=[],s=0;for(let n of o)i[s]=a?a(n,s):s,r[s]=e(n,s),s++;return{values:r,keys:i}}render(o,t,e){return this.Ct(o,t,e).values}update(o,[t,e,a]){let i=Ze(o),{values:r,keys:s}=this.Ct(t,e,a);if(!Array.isArray(i))return this.Pt=s,r;let n=this.Pt??=[],l=[],c,p,m=0,h=i.length-1,b=0,f=r.length-1;for(;m<=h&&b<=f;)if(i[m]===null)m++;else if(i[h]===null)h--;else if(n[m]===s[b])l[b]=bt(i[m],r[b]),m++,b++;else if(n[h]===s[f])l[f]=bt(i[h],r[f]),h--,f--;else if(n[m]===s[f])l[f]=bt(i[m],r[f]),xt(o,l[f+1],i[m]),m++,f--;else if(n[h]===s[b])l[b]=bt(i[h],r[b]),xt(o,i[m],i[h]),h--,b++;else if(c===void 0&&(c=Ga(s,b,f),p=Ga(n,m,h)),c.has(n[m]))if(c.has(n[h])){let v=p.get(s[b]),w=v!==void 0?i[v]:null;if(w===null){let E=xt(o,i[m]);bt(E,r[b]),l[b]=E}else l[b]=bt(w,r[b]),xt(o,i[m],w),i[v]=null;b++}else Ye(i[h]),h--;else Ye(i[m]),m++;for(;b<=f;){let v=xt(o,l[f+1]);bt(v,r[b]),l[b++]=v}for(;m<=h;){let v=i[m++];v!==null&&Ye(v)}return this.Pt=s,Zt(o,l),J}}),mi="important",Rs=" !"+mi,Xr=ot(class extends lt{constructor(o){if(super(o),o.type!==1||o.name!=="style"||o.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(o){return Object.keys(o).reduce((t,e)=>{let a=o[e];return a==null?t:t+`${e=e.includes("-")?e:e.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${a};`},"")}update(o,[t]){let{style:e}=o.element;if(this.Mt===void 0)return this.Mt=new Set(Object.keys(t)),this.render(t);for(let a of this.Mt)t[a]==null&&(this.Mt.delete(a),a.includes("-")?e.removeProperty(a):e[a]=null);for(let a in t){let i=t[a];if(i!=null){this.Mt.add(a);let r=typeof i=="string"&&i.endsWith(Rs);a.includes("-")||r?e.setProperty(a,r?i.slice(0,-11):i,r?mi:""):e[a]=i}}return J}}),Qr=ot(class extends lt{constructor(o){if(super(o),o.type!==2)throw Error("templateContent can only be used in child bindings")}render(o){return this.At===o?J:(this.At=o,document.importNode(o.content,!0))}}),Ot=class extends lt{constructor(t){if(super(t),this.gt=x,t.type!==2)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(t){if(t===x||t==null)return this.kt=void 0,this.gt=t;if(t===J)return t;if(typeof t!="string")throw Error(this.constructor.directiveName+"() called with a non-string value");if(t===this.gt)return this.kt;this.gt=t;let e=[t];return e.raw=e,this.kt={_$litType$:this.constructor.resultType,strings:e,values:[]}}};Ot.directiveName="unsafeHTML",Ot.resultType=1;var Gr=ot(Ot);var Qt=class extends Ot{};Qt.directiveName="unsafeSVG",Qt.resultType=2;var ct=ot(Qt),ti=o=>!Ms(o)&&typeof o.then=="function",ei=1073741823;var Xe=class extends Xt{constructor(){super(...arguments),this.Ot=ei,this.Ut=[],this.ft=new xe(this),this.vt=new _e}render(...t){return t.find(e=>!ti(e))??J}update(t,e){let a=this.Ut,i=a.length;this.Ut=e;let r=this.ft,s=this.vt;this.isConnected||this.disconnected();for(let n=0;n<e.length&&!(n>this.Ot);n++){let l=e[n];if(!ti(l))return this.Ot=n,l;n<i&&l===a[n]||(this.Ot=ei,i=0,Promise.resolve(l).then(async c=>{for(;s.get();)await s.get();let p=r.deref();if(p!==void 0){let m=p.Ut.indexOf(l);m>-1&&m<p.Ot&&(p.Ot=m,p.setValue(c))}}))}return J}disconnected(){this.ft.disconnect(),this.vt.pause()}reconnected(){this.ft.reconnect(this),this.vt.resume()}},tn=ot(Xe);var zs=Symbol.for(""),Fs=o=>{if(o?.r===zs)return o?._$litStatic$};var ai=new Map,fi=o=>(t,...e)=>{let a=e.length,i,r,s=[],n=[],l,c=0,p=!1;for(;c<a;){for(l=t[c];c<a&&(r=e[c],(i=Fs(r))!==void 0);)l+=i+t[++c],p=!0;c!==a&&n.push(r),s.push(l),c++}if(c===a&&s.push(t[a]),p){let m=s.join("$$lit$$");(t=ai.get(m))===void 0&&(s.raw=s,ai.set(m,t=s)),e=n}return o(t,...e)},en=fi(d),an=fi(ys);window.litDisableBundleWarning||console.warn("Lit has been loaded from a bundle that combines all core features into a single file. To reduce transfer size and parsing cost, consider using the `lit` npm package directly in your project.");(function(){if(typeof window>"u"||window.tecladoComputador)return;let o='a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]',t={ArrowLeft:-1,ArrowUp:-1,ArrowRight:1,ArrowDown:1,Home:-1/0,End:1/0},e=".btn.primary, .btn.pri, .sair-salvar, [data-principal]",a="rgb(30, 142, 62)",i="form, section, .panel, .card, .sec, [role=dialog]";function r(){let h=document.activeElement;for(;h&&h.shadowRoot&&h.shadowRoot.activeElement;)h=h.shadowRoot.activeElement;return h}let s=h=>!!h&&h.getClientRects().length>0&&getComputedStyle(h).visibility!=="hidden";function n(h){return[...h.querySelectorAll(o)].filter(b=>b.tabIndex>=0&&!b.hasAttribute("data-sem-tab")&&!b.closest("[inert]")&&s(b))}function l(h,b){if(!h||!b)return null;let f=[...h.querySelectorAll(b)].filter(s);return f.length?f[f.length-1]:null}let c=(h,b)=>{for(let f=b;f;f=f.parentNode||f.host)if(f===h)return!0;return!1},p=()=>!!document.querySelector(".ss-wrap"),m=h=>!!h&&!!h.matches&&h.matches('textarea, [contenteditable]:not([contenteditable="false"]), input:not([type="checkbox"]):not([type="radio"]):not([type="button"]):not([type="submit"]):not([type="reset"]):not([type="range"]):not([type="color"]):not([type="file"])');window.tecladoComputador=function(h){let b=Object.assign({raiz:()=>document,janelas:"",grupos:".chip-row, .seg, [role=radiogroup], [role=group]",adicionar:"",principal:e,resultados:"[data-resultados]"},h||{}),f=u=>{let _=b.raiz();for(let y of[document.documentElement,_&&_.host])y&&y.getAttribute("data-foco")!==u&&y.setAttribute("data-foco",u)};window.addEventListener("pointerdown",()=>f("ponteiro"),!0),window.addEventListener("keydown",u=>{(u.key==="Tab"||/^(Arrow|Page)|^(Home|End)$/.test(u.key)&&!m(r()))&&f("teclado")},!0);let v=u=>!!u&&!!u.matches&&u.matches('input[type="search"], input[data-busca], [data-busca] input'),w=u=>b.janelas&&u.closest&&u.closest(b.janelas)||b.raiz(),E=u=>{let _=w(u);return _&&[..._.querySelectorAll(b.resultados)].find(y=>u.compareDocumentPosition(y)&Node.DOCUMENT_POSITION_FOLLOWING&&A(y).length)||null},k=u=>{let _=w(u),y=_?[..._.querySelectorAll('input[type="search"], input[data-busca], [data-busca] input')].filter(C=>s(C)&&C.compareDocumentPosition(u)&Node.DOCUMENT_POSITION_FOLLOWING):[];return y.length?y[y.length-1]:null},I="li, [role=listitem], [role=option], tr, [data-resultado]",S=u=>[...u.querySelectorAll(o)].filter(_=>!!_.closest(I)&&c(u,_.closest(I))&&!_.matches("input, select, textarea")),A=u=>{let _=new Set;return S(u).filter(y=>{if(y.disabled||!s(y)||y.tabIndex<0&&!y.hasAttribute("data-res"))return!1;let C=y.closest(I);return _.has(C)?!1:(_.add(C),!0)})},$=()=>{let u=b.raiz();if(u)for(let _ of u.querySelectorAll(b.resultados))for(let y of S(_))y.tabIndex>=0&&(y.tabIndex=-1,y.setAttribute("data-res",""))},T=()=>{if(!b.adicionar||typeof b.adicionar!="string")return null;let u=b.raiz(),_=u?[...u.querySelectorAll(b.adicionar)].filter(y=>!y.disabled):[];return _.find(s)||_[0]||null},F=()=>{let u=b.raiz(),_=l(u,b.janelas);if(!_){let R=r();if(_=R&&R.closest&&R!==document.body?R.closest(i):null,!_||!c(u,_))return null}let y=[..._.querySelectorAll(b.principal)].filter(R=>!R.disabled&&R.getAttribute("aria-disabled")!=="true"&&!R.closest("[inert]")&&s(R)),C=y.filter(R=>getComputedStyle(R).backgroundColor===a);return C[C.length-1]||(_.matches(b.janelas||":not(*)")?y[y.length-1]:null)||null},D=(u,_)=>{let y=(u.getAttribute("aria-label")||u.textContent||"").replace(/\s+/g," ").trim(),C=y?`${y} (${_})`:_;u.title!==C&&(u.title=C)};window.addEventListener("pointerover",u=>{if(u.pointerType&&u.pointerType!=="mouse")return;let _=u.composedPath().find(y=>y instanceof Element&&y.matches("button, a[href], [role=button]"));_&&(_===T()?D(_,"F2"):_===F()&&D(_,"F4"))},!0),window.addEventListener("keydown",u=>{if(u.defaultPrevented||u.ctrlKey||u.metaKey||u.altKey||p())return;let _=b.raiz(),y=l(_,b.janelas),C=r();if(u.key==="F2"||u.key==="F4"){if(u.shiftKey||u.repeat)return;if(u.key==="F2"){if(y||!b.adicionar)return;if(u.preventDefault(),typeof b.adicionar=="function")b.adicionar();else{let q=T();q&&q.click()}return}let M=F();if(!M)return;u.preventDefault(),u.stopPropagation(),C&&C!==M&&C.matches&&C.matches("input, textarea, select, [contenteditable]")&&C.blur(),setTimeout(()=>{let q=F()||M;q.isConnected&&q.click()},0);return}let R=M=>M&&M.closest&&M.matches("button, [role=radio]")?M.closest(b.grupos):null,P=(M,q=!0,L=C)=>{let z=new Set,j=[];for(let Y of n(y)){let Z=R(Y);if(!Z){j.push(Y);continue}if(z.has(Z))continue;z.add(Z);let X=n(Z).filter(nt=>R(nt)===Z);j.push(X.find(nt=>nt.classList.contains("on")||nt.getAttribute("aria-checked")==="true"||nt.getAttribute("aria-pressed")==="true")||X[0]||Y)}if(!j.length)return null;let U=c(y,L)?R(L):null,K=U?j.findIndex(Y=>R(Y)===U):j.indexOf(L);return K<0&&!c(y,L)&&(K=M?0:-1),!q&&(M?K<=0:K>=j.length-1)?null:M?j[(K<=0?j.length:K)-1]:j[(K+1)%j.length]},W=C&&C.closest&&C.closest(I)?C.closest(b.resultados):null;if(u.key==="Tab"){if($(),W){let q=k(W);if(u.shiftKey&&q){u.preventDefault(),q.focus();return}if(!y)return;let L=P(!1,!0,q||C);if(!L)return;u.preventDefault(),L.focus();return}if(!y)return;let M=P(u.shiftKey);if(!M)return;u.preventDefault(),M.focus();return}if(!(u.key in t)||!C||!C.closest)return;if(u.key==="ArrowDown"&&v(C)){let M=E(C),q=M?A(M):[];if(!q.length)return;$(),u.preventDefault(),u.stopPropagation(),f("teclado"),q[0].focus();return}if(W&&(u.key==="ArrowUp"||u.key==="ArrowDown"||u.key==="Home"||u.key==="End")){let M=A(W),q=M.findIndex(L=>L===C||L.contains(C));if(q<0)return;if(u.preventDefault(),u.stopPropagation(),u.key==="Home")M[0].focus();else if(u.key==="End")M[M.length-1].focus();else if(u.key==="ArrowDown")M[Math.min(M.length-1,q+1)].focus();else if(q>0)M[q-1].focus();else{let L=k(W);L&&L.focus()}return}if(C.matches('input:not([type="checkbox"]):not([type="radio"]), textarea, select, [contenteditable]'))return;let it=C.closest(b.grupos);if(!it||y&&!c(y,it))return;let at=[...it.querySelectorAll("button:not([disabled]), [role=radio], [role=tab]")].filter(M=>s(M)&&M.closest(b.grupos)===it),et=at.indexOf(C);if(et<0||at.length<2)return;if(u.key==="ArrowUp"||u.key==="ArrowDown"){let M=u.key==="ArrowDown",q=C.getBoundingClientRect(),L=q.top+q.height/2,z=q.left+q.width/2,j=Y=>{let Z=Y.getBoundingClientRect();return[Z.left+Z.width/2,Z.top+Z.height/2]},U=at.filter(Y=>Y!==C).map(Y=>[Y,...j(Y)]).filter(([,,Y])=>M?Y>L+q.height/2:Y<L-q.height/2);if(U.length){let Y=M?Math.min(...U.map(X=>X[2])):Math.max(...U.map(X=>X[2])),Z=U.filter(X=>Math.abs(X[2]-Y)<q.height/2);Z.sort((X,nt)=>Math.abs(X[1]-z)-Math.abs(nt[1]-z)),u.preventDefault(),u.stopPropagation(),Z[0][0].focus();return}if(!y)return;let K=P(!M,!1);u.preventDefault(),u.stopPropagation(),K&&K.focus();return}u.preventDefault(),u.stopPropagation();let H=t[u.key],O=H===-1/0?0:H===1/0?at.length-1:Math.max(0,Math.min(at.length-1,et+H));at[O].focus()},!0)}})();(function(){if(typeof window>"u"||window.abaNova)return;let o=/^\/(?:(?:app|hassio\/ingress)\/[^/]+|[a-z0-9]+_[a-z0-9_.-]+(?=\/|$))/,t=/^\/api\/hassio_ingress\//;function e(){let n=[];try{window.parent&&window.parent!==window&&n.push(window.parent)}catch{}try{window.top&&window.top!==window&&window.top!==window.parent&&n.push(window.top)}catch{}for(let l of n){let c;try{c=String(l.location.pathname)}catch{continue}if(t.test(c))return null;let p=o.exec(c);if(p)return l.location.origin+p[0]}return null}function a(n){let l=e();if(!l)return null;let c=String(n||"").trim();return!c||c==="/"?l:l+(c[0]==="/"?c:"/"+c)}function i(n){let l=n.composedPath?n.composedPath():[];for(let c of l)if(c&&c.nodeType===1&&c.hasAttribute("data-caminho"))return c;return null}function r(n){let l=a(n.getAttribute("data-caminho"));return l?(window.open(l,"_blank","noopener"),!0):!1}function s(n){n=n||document,!n.__abaNova&&(n.__abaNova=!0,n.addEventListener("mousedown",l=>{l.button===1&&i(l)&&e()&&l.preventDefault()},!0),n.addEventListener("auxclick",l=>{if(l.button!==1)return;let c=i(l);c&&r(c)&&(l.preventDefault(),l.stopPropagation())},!0),n.addEventListener("click",l=>{if(l.button!==0||!(l.ctrlKey||l.metaKey))return;let c=i(l);c&&r(c)&&(l.preventDefault(),l.stopImmediatePropagation())},!0))}window.abaNova={ligar:s,endereco:a}})();(function(){if(typeof window>"u"||window.dobrarTudo)return;let o=f=>`<svg class="dt-ic" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${f}</svg>`,t=o('<path d="m7 20 5-5 5 5"/><path d="m7 4 5 5 5-5"/>'),e=o('<path d="m7 15 5 5 5-5"/><path d="m7 9 5-5 5 5"/>'),a=f=>f.getClientRects().length>0,i=f=>f.getAttribute("aria-expanded")!=="false",r=f=>f.getRootNode();function s(f,v=r(f),w=null){let E=f.getAttribute("data-escopo"),k=E&&E[0]==="^"?w||f.closest(E.slice(1)):E&&v.querySelector&&v.querySelector(E)||v;return!k||!k.querySelectorAll?[]:[...k.querySelectorAll(f.getAttribute("data-cabecas")||"[aria-expanded]")].filter(I=>I!==f&&I.hasAttribute("aria-expanded")&&a(I))}function n(f){for(let v of l.get(f)||[])for(let w of f.querySelectorAll(v.janela)){if(w.hasAttribute("data-sem-dobrar"))continue;let E=w.querySelector(".dobrar-linha > .dobrar-tudo");if(E&&!E.parentElement.classList.contains("dt-janela"))continue;let k=v.cabeca?w.querySelector(v.cabeca):null;if(E){let A=E.parentElement;if(k?A.previousElementSibling===k:A.parentElement===w)continue;A.remove()}let I=document.createElement("div");I.className="dobrar-linha dt-janela";let S=document.createElement("button");S.type="button",S.className="dobrar-tudo",S.tabIndex=-1,S.hidden=!0,S.setAttribute("data-cabecas",v.cabecas),S.setAttribute("data-escopo","^"+v.janela),I.appendChild(S),k?k.after(I):w.prepend(I)}}let l=new WeakMap;function c(f){if(!(!f||!f.querySelectorAll)){n(f);for(let v of f.querySelectorAll(".dobrar-tudo")){let w=s(v,f),E=w.some(i),k=E?"Fechar tudo":"Abrir tudo",I=w.length<(Number(v.getAttribute("data-min"))||(v.hasAttribute("data-todas")?1:2));v.hidden!==I&&(v.hidden=I),v.getAttribute("tabindex")!=="-1"&&v.setAttribute("tabindex","-1"),v.getAttribute("data-estado")!==(E?"fechar":"abrir")&&(v.setAttribute("data-estado",E?"fechar":"abrir"),v.innerHTML=`${E?t:e}<span class="dt-l">${k}</span>`),v.title!==k&&(v.title=k)}}}async function p(f){let v=r(f),w=f.getAttribute("data-escopo")||"",E=w[0]==="^"?w.slice(1):"",k=E?[...v.querySelectorAll(E)].indexOf(f.closest(E)):-1,I=()=>E?f.isConnected?f.closest(E):v.querySelectorAll(E)[k]||null:null,S=s(f,v).some(i),A=f.hasAttribute("data-todas");A&&await m(v,!0);let $=new Set;for(let T=0;T<400;T++){let F=I();if(E&&!F)break;let D=s(f,v,F).find(u=>i(u)===S&&!$.has(u));if(!D)break;$.add(D),D.click()}A&&await m(v,!1),c(v),setTimeout(()=>c(v),80)}async function m(f,v){let w=new CustomEvent("dobrartudo-todas",{detail:{liga:v,espera:null}});f.dispatchEvent(w),w.detail.espera&&await w.detail.espera}let h=new WeakSet;function b(f,v={}){if(!f)return;if(v.janelas&&l.set(f,[...l.get(f)||[],...v.janelas]),h.has(f))return c(f);h.add(f);let w=!1,E=()=>{w||(w=!0,requestAnimationFrame(()=>{w=!1,c(f)}))};new MutationObserver(E).observe(f,{subtree:!0,childList:!0,attributes:!0,attributeFilter:["aria-expanded","hidden"]}),f.addEventListener("click",k=>{let I=k.target&&k.target.closest&&k.target.closest(".dobrar-tudo");I&&(k.preventDefault(),p(I))}),E()}window.dobrarTudo={observar:b,rotular:c,alternar:p}})();(function(){"use strict";if(typeof window>"u"||window.semCorte)return;var o=".seg > button, .btn, .chip, .pick, .pk, .escolha",t=.8,e=.05,a=["sc-sem-ic","sc-quebra","sc-parte"],i=`.sc-sem-ic > svg, .sc-sem-ic > .ic { display: none !important; }
.sc-quebra { white-space: normal !important; height: auto !important; text-overflow: clip !important; line-height: 1.15 !important; }
.sc-quebra * { white-space: normal !important; text-overflow: clip !important; }
.sc-parte, .sc-parte * { overflow-wrap: anywhere !important; word-break: break-word !important; }
`,r=new WeakMap,s=new WeakSet,n=new WeakMap;function l(S){return!!(S.textContent||"").trim()}function c(S){if(!S.getClientRects().length)return!1;if(S.scrollWidth>S.clientWidth+1||S.scrollHeight>S.clientHeight+2)return!0;for(var A=S.querySelectorAll("*"),$=0;$<A.length;$++){var T=A[$];if(!(T.closest("svg")||T.closest("[data-sc-fora]"))){var F=T.clientWidth;if(F&&T.scrollWidth>F+1)return!0}}return!1}function p(S,A){A.antes||(A.antes=["font-size","min-height"].map(function($){return[$,S.style.getPropertyValue($),S.style.getPropertyPriority($)]}))}function m(S){var A=n.get(S);A&&(a.forEach(function($){S.classList.contains($)&&S.classList.remove($)}),A.antes&&A.antes.forEach(function($){$[1]?S.style.setProperty($[0],$[1],$[2]):S.style.removeProperty($[0])}),n.delete(S))}function h(S,A,$){var T=n.get(S);if(T||(T={n:0,k:1,letra:0,antes:null},n.set(S,T)),A>=1&&!S.classList.contains("sc-sem-ic")&&S.classList.add("sc-sem-ic"),A>=2&&!S.classList.contains("sc-quebra")){p(S,T);var F=S.offsetHeight;F&&S.style.setProperty("min-height",F+"px","important"),S.classList.add("sc-quebra")}A>=3&&T.k!==$&&(p(S,T),T.letra||(T.letra=parseFloat(getComputedStyle(S).fontSize)||0),T.letra&&S.style.setProperty("font-size",(T.letra*$).toFixed(2)+"px","important"),T.k=$),A>=4&&!S.classList.contains("sc-parte")&&S.classList.add("sc-parte"),A>T.n&&(T.n=A)}function b(S,A,$){S.forEach(function(T){h(T,A,$)})}function f(S){return S.some(c)}function v(S,A,$){for(b(S,A,$);A<4&&f(S);)A<3?A++:$-e>=t-1e-9?$=Math.round(($-e)*100)/100:A=4,A===3&&$===1&&($=1-e),b(S,A,$)}function w(S){var A=r.get(S);return A||(A={botoes:o,pedido:!1,tudo:!0,mo:null,folha:null,tag:null,largura:-1},r.set(S,A)),A}function E(S,A){if(S.nodeType!==9&&"adoptedStyleSheets"in S&&typeof CSSStyleSheet=="function"){if(A.folha&&S.adoptedStyleSheets.indexOf(A.folha)>=0)return;try{var $=A.folha||new CSSStyleSheet;A.folha||$.replaceSync(i),A.folha=$,S.adoptedStyleSheets=S.adoptedStyleSheets.concat([$]);return}catch{A.folha=null}}var T=S.nodeType===9?S.head||S.documentElement:S;if(!(A.tag&&A.tag.parentNode===T)){var F=S.nodeType===9?S:S.ownerDocument||document;A.tag=F.createElement("style"),A.tag.setAttribute("data-semcorte",""),A.tag.textContent=i,T.appendChild(A.tag)}}function k(S,A){A===void 0&&(A=!0);var $=w(S);E(S,$);var T=new Map;Array.prototype.forEach.call(S.querySelectorAll($.botoes),function(D){if(D.closest("[data-sc-fora]")||!l(D))return m(D);A&&m(D);var u=D.parentNode;T.has(u)||T.set(u,[]),T.get(u).push(D)});var F=0;return T.forEach(function(D){var u=0,_=1;if(D.forEach(function(y){var C=n.get(y);C&&C.n>u&&(u=C.n),C&&C.k<_&&(_=C.k)}),u)v(D,u,_);else if(f(D))v(D,1,1);else return;F++}),$.mo&&$.mo.takeRecords(),F}function I(S,A){if(!S||s.has(S))return;var $=w(S);A&&A.botoes&&($.botoes=A.botoes),s.add(S);var T=window.requestAnimationFrame?function(_){window.requestAnimationFrame(_)}:function(_){setTimeout(_,16)};function F(_){_&&($.tudo=!0),!$.pedido&&($.pedido=!0,T(function(){var y=$.tudo;$.pedido=!1,$.tudo=!1,k(S,y)}))}typeof MutationObserver=="function"&&($.mo=new MutationObserver(function(){F(!1)}),$.mo.observe(S,{subtree:!0,childList:!0,characterData:!0,attributes:!0,attributeFilter:["class","hidden","open","aria-pressed","aria-expanded"]}));var D=S.host||S.documentElement;typeof ResizeObserver=="function"&&D&&new ResizeObserver(function(_){var y=Math.round(_[0].contentRect.width);y!==$.largura&&($.largura=y,F(!0))}).observe(D);var u=S.nodeType===9?S:S.ownerDocument;u&&u.fonts&&u.fonts.ready&&u.fonts.ready.then(function(){F(!0)},function(){}),F(!0)}window.semCorte={observar:I,conferir:k,corta:c,SELETOR:o}})();var Is=typeof HTMLElement>"u"?class{}:HTMLElement,ra=class extends Is{set html(t){let e=String(t??"");this.shadowRoot||this.attachShadow({mode:"open"}),this._html!==e&&(this._html=e,this.shadowRoot.innerHTML=e)}get html(){return this._html||""}};typeof customElements<"u"&&!customElements.get("rel-corpo")&&customElements.define("rel-corpo",ra);function gi(o){let t=o&&o.currentTarget;if(!t||!t.href)return!1;try{let e=window.top.document,a=e.createElement("a");return a.href=t.href,a.download=t.getAttribute("download")||"",a.target="_blank",a.style.display="none",e.body.appendChild(a),a.dispatchEvent(new MouseEvent("click")),e.body.removeChild(a),o.preventDefault(),!0}catch{return!1}}function bi(o){let t=/<main\b[^>]*>/.exec(String(o||"")),e=(a,i)=>{let r=t&&new RegExp(`\\sdata-${a}="([^"]*)"`).exec(t[0]);if(!r)return i;let s=r[1].replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&amp;/g,"&");try{return JSON.parse(s)}catch{return i}};return{escolhas:e("escolhas",null),faltam:e("faltam",[])}}function vi(o){let e={};try{let a=document.createElement("canvas");a.width=a.height=48;let i=a.getContext("2d",{willReadFrequently:!0});for(let r of o||[]){i.clearRect(0,0,48,48),i.font='38px "Noto Color Emoji","Apple Color Emoji","Segoe UI Emoji","Twemoji Mozilla",sans-serif',i.textAlign="center",i.textBaseline="middle",i.fillStyle="#141a22",i.fillText(r,48/2,48/2+2);let s=i.getImageData(0,0,48,48).data,n=!1;for(let c=3;c<s.length;c+=4)if(s[c]>8){n=!0;break}if(!n)continue;let l="";for(let c=0;c<s.length;c++)l+=String.fromCharCode(s[c]);e[r]=btoa(l)}}catch{return{}}return e}var G={"map-pin":'<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',car:'<path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/>',"door-open":'<path d="M11 20H2"/><path d="M11 4.562v16.157a1 1 0 0 0 1.242.97L19 20V5.562a2 2 0 0 0-1.515-1.94l-4-1A2 2 0 0 0 11 4.561z"/><path d="M11 4H8a2 2 0 0 0-2 2v14"/><path d="M14 12h.01"/><path d="M22 20h-3"/>',cpu:'<path d="M12 20v2"/><path d="M12 2v2"/><path d="M17 20v2"/><path d="M17 2v2"/><path d="M2 12h2"/><path d="M2 17h2"/><path d="M2 7h2"/><path d="M20 12h2"/><path d="M20 17h2"/><path d="M20 7h2"/><path d="M7 20v2"/><path d="M7 2v2"/><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="8" y="8" width="8" height="8" rx="1"/>',clapperboard:'<path d="M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3Z"/><path d="m6.2 5.3 3.1 3.9"/><path d="m12.4 3.4 3.1 4"/><path d="M3 11h18v8a2 2 0 01-2 2H5a2 2 0 01-2-2Z"/>',"layout-grid":'<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',"message-circle":'<path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"/>',send:'<path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"/><path d="m21.854 2.147-10.94 10.939"/>',mic:'<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" x2="12" y1="19" y2="22"/>',link:'<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',"clipboard-list":'<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M12 11h4"/><path d="M12 16h4"/><path d="M8 11h.01"/><path d="M8 16h.01"/>',tag:'<path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/>',activity:'<path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"/>',"toggle-right":'<circle cx="15" cy="12" r="3"/><rect width="20" height="14" x="2" y="5" rx="7"/>',smartphone:'<rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/>',contrast:'<circle cx="12" cy="12" r="10"/><path d="M12 18a6 6 0 0 0 0-12v12z"/>',blocks:'<path d="M10 22V7a1 1 0 0 0-1-1H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5a1 1 0 0 0-1-1H2" /><rect x="14" y="2" width="8" height="8" rx="1" />',download:'<path d="M12 15V3"/><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/>',database:'<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5V19A9 3 0 0 0 21 19V5"/><path d="M3 12A9 3 0 0 0 21 12"/>',archive:'<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"/><path d="M10 12h4"/>',users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><path d="M16 3.128a4 4 0 0 1 0 7.744"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><circle cx="9" cy="7" r="4"/>',"user-round":'<circle cx="12" cy="8" r="5"/><path d="M20 21a8 8 0 0 0-16 0"/>',"archive-restore":'<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h2"/><path d="M20 8v11a2 2 0 0 1-2 2h-2"/><path d="m9 15 3-3 3 3"/><path d="M12 12v9"/>',sheet:'<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><line x1="3" x2="21" y1="9" y2="9"/><line x1="3" x2="21" y1="15" y2="15"/><line x1="9" x2="9" y1="9" y2="21"/><line x1="15" x2="15" y1="9" y2="21"/>',braces:'<path d="M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5c0 1.1.9 2 2 2h1"/><path d="M16 21h1a2 2 0 0 0 2-2v-5c0-1.1.9-2 2-2a2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1"/>',upload:'<path d="M12 3v12"/><path d="m17 8-5-5-5 5"/><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>',menu:'<path d="M4 5h16"/><path d="M4 12h16"/><path d="M4 19h16"/>',"chevron-left":'<path d="m15 18-6-6 6-6"/>',"chevron-right":'<path d="m9 18 6-6-6-6"/>',"chevron-down":'<path d="m6 9 6 6 6-6"/>',plus:'<path d="M5 12h14"/><path d="M12 5v14"/>',search:'<path d="m21 21-4.34-4.34"/><circle cx="11" cy="11" r="8"/>',paperclip:'<path d="m16 6-8.414 8.586a2 2 0 0 0 2.829 2.829l8.414-8.586a4 4 0 1 0-5.657-5.657l-8.379 8.551a6 6 0 1 0 8.485 8.485l8.379-8.551"/>',"file-text":'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',"a-arrow-up":'<path d="M3.5 13h6"/><path d="m2 16 4.5-9 4.5 9"/><path d="M18 16V7"/><path d="m14 11 4-4 4 4"/>',maximize:'<path d="M8 3H5a2 2 0 0 0-2 2v3"/><path d="M21 8V5a2 2 0 0 0-2-2h-3"/><path d="M3 16v3a2 2 0 0 0 2 2h3"/><path d="M16 21h3a2 2 0 0 0 2-2v-3"/>',minimize:'<path d="M8 3v3a2 2 0 0 1-2 2H3"/><path d="M21 8h-3a2 2 0 0 1-2-2V3"/><path d="M3 16h3a2 2 0 0 1 2 2v3"/><path d="M16 21v-3a2 2 0 0 1 2-2h3"/>',bold:'<path d="M6 12h9a4 4 0 0 1 0 8H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h7a4 4 0 0 1 0 8"/>',x:'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',check:'<path d="M20 6 9 17l-5-5"/>',clock:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',moon:'<path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"/>',sunrise:'<path d="M12 2v8"/><path d="m4.93 10.93 1.41 1.41"/><path d="M2 18h2"/><path d="M20 18h2"/><path d="m19.07 10.93-1.41 1.41"/><path d="M22 22H2"/><path d="m8 6 4-4 4 4"/><path d="M16 18a4 4 0 0 0-8 0"/>',sunset:'<path d="M12 10V2"/><path d="m4.93 10.93 1.41 1.41"/><path d="M2 18h2"/><path d="M20 18h2"/><path d="m19.07 10.93-1.41 1.41"/><path d="M22 22H2"/><path d="m16 6-4 4-4-4"/><path d="M16 18a4 4 0 0 0-8 0"/>',notebook:'<path d="M2 6h4"/><path d="M2 10h4"/><path d="M2 14h4"/><path d="M2 18h4"/><rect width="16" height="20" x="4" y="2" rx="2"/><path d="M16 2v20"/>',"notebook-pen":'<path d="M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4"/><path d="M2 6h4"/><path d="M2 10h4"/><path d="M2 14h4"/><path d="M2 18h4"/><path d="M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z"/>',"notebook-text":'<path d="M2 6h4"/><path d="M2 10h4"/><path d="M2 14h4"/><path d="M2 18h4"/><rect width="16" height="20" x="4" y="2" rx="2"/><path d="M9.5 8h5"/><path d="M9.5 12H16"/><path d="M9.5 16H14"/>',"book-open":'<path d="M12 5v16"/><path d="M20.001 19A2 2 0 0022 17V5a2 2 0 00-1.999-2L16 3.002A5 5 0 0012 5a5 5 0 00-4-2H4a2 2 0 00-2 2v12a2 2 0 001.999 2H8a5 5 0 014 2 5 5 0 014-2z"/>',library:'<path d="m16 6 4 14"/><path d="M12 6v14"/><path d="M8 8v12"/><path d="M4 4v16"/>',pin:'<path d="M12 17v5"/><path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"/>',"pin-off":'<path d="M12 17v5"/><path d="M15 9.34V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H7.89"/><path d="m2 2 20 20"/><path d="M9 9v1.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h11"/>',"pen-line":'<path d="M13 21h8"/><path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/>',trash:'<path d="M10 11v6"/><path d="M14 11v6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',"chart-column":'<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',ellipsis:'<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',"sliders-horizontal":'<path d="M10 5H3"/><path d="M12 19H3"/><path d="M14 3v4"/><path d="M16 17v4"/><path d="M21 12h-9"/><path d="M21 19h-5"/><path d="M21 5h-7"/><path d="M8 10v4"/><path d="M8 12H3"/>',palette:'<path d="M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"/><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/>',"sun-moon":'<path d="M12 2v2"/><path d="M14.837 16.385a6 6 0 1 1-7.223-7.222c.624-.147.97.66.715 1.248a4 4 0 0 0 5.26 5.259c.589-.255 1.396.09 1.248.715"/><path d="M16 12a4 4 0 0 0-4-4"/><path d="m19 5-1.256 1.256"/><path d="M20 12h2"/>',type:'<path d="M12 4v16"/><path d="M4 7V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2"/><path d="M9 20h6"/>',"grid-3x3":'<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M3 15h18"/><path d="M9 3v18"/><path d="M15 3v18"/>',list:'<path d="M3 5h.01"/><path d="M3 12h.01"/><path d="M3 19h.01"/><path d="M8 5h13"/><path d="M8 12h13"/><path d="M8 19h13"/>',layers:'<path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"/><path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"/><path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"/>',copy:'<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',"share-2":'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" x2="15.42" y1="13.51" y2="17.49"/><line x1="15.41" x2="8.59" y1="6.51" y2="10.49"/>',eraser:'<path d="M21 21H8a2 2 0 0 1-1.42-.587l-3.994-3.999a2 2 0 0 1 0-2.828l10-10a2 2 0 0 1 2.829 0l5.999 6a2 2 0 0 1 0 2.828L12.834 21"/><path d="m5.082 11.09 8.828 8.828"/>',"circle-alert":'<circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/>',sparkles:'<path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"/><path d="M20 2v4"/><path d="M22 4h-4"/><circle cx="4" cy="20" r="2"/>',"clipboard-paste":'<path d="M11 14h10"/><path d="M16 4h2a2 2 0 0 1 2 2v1.344"/><path d="m17 18 4-4-4-4"/><path d="M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 1.793-1.113"/><rect x="8" y="2" width="8" height="4" rx="1"/>',images:'<path d="m22 11-1.296-1.296a2.4 2.4 0 0 0-3.408 0L11 16"/><path d="M4 8a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2"/><circle cx="13" cy="7" r="1" fill="currentColor"/><rect x="8" y="2" width="14" height="14" rx="2"/>',camera:'<path d="M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"/><circle cx="12" cy="13" r="3"/>',"scan-text":'<path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M7 8h8"/><path d="M7 12h10"/><path d="M7 16h6"/>',"message-square-text":'<path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"/><path d="M7 11h10"/><path d="M7 15h6"/><path d="M7 7h8"/>',"loader-circle":'<path d="M21 12a9 9 0 1 1-6.219-8.56"/>',zap:'<path d="M15.914 4a1.5 1.5 0 00-2.474-1.561l-9 9A1.5 1.5 0 005.5 14h4.002a.5.5 0 01.471.666L8.086 20a1.5 1.5 0 002.475 1.56l9-9A1.5 1.5 0 0018.5 10h-3.997a.5.5 0 01-.472-.667z"/>',"wifi-off":'<path d="M12 20h.01"/><path d="M8.5 16.429a5 5 0 0 1 7 0"/><path d="M5 12.859a10 10 0 0 1 5.17-2.69"/><path d="M19 12.859a10 10 0 0 0-2.007-1.523"/><path d="M2 8.82a15 15 0 0 1 4.177-2.643"/><path d="M22 8.82a15 15 0 0 0-11.288-3.764"/><path d="m2 2 20 20"/>',"calendar-clock":'<path d="M16 14v2.2l1.6 1"/><path d="M16 2v3"/><path d="M21 7.338V5a2 2 0 00-2-2H5a2 2 0 00-2 2v14a2 2 0 002 2h2.338"/><path d="M3 9h5.859"/><path d="M8 2v3"/><circle cx="16" cy="16" r="6"/>',"clock-3":'<circle cx="12" cy="12" r="10"/><path d="M12 6v6h4"/>',"arrow-right-left":'<path d="m16 3 4 4-4 4"/><path d="M20 7H4"/><path d="m8 21-4-4 4-4"/><path d="M4 17h16"/>',"rotate-ccw":'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',"list-plus":'<path d="M16 5H3"/><path d="M11 12H3"/><path d="M16 19H3"/><path d="M18 9v6"/><path d="M21 12h-6"/>',"external-link":'<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',house:'<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',heart:'<path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"/>',star:'<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/>',briefcase:'<path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><rect width="20" height="14" x="2" y="6" rx="2"/>',dumbbell:'<path d="M17.596 12.768a2 2 0 1 0 2.829-2.829l-1.768-1.767a2 2 0 0 0 2.828-2.829l-2.828-2.828a2 2 0 0 0-2.829 2.828l-1.767-1.768a2 2 0 1 0-2.829 2.829z"/><path d="m2.5 21.5 1.4-1.4"/><path d="m20.1 3.9 1.4-1.4"/><path d="M5.343 21.485a2 2 0 1 0 2.829-2.828l1.767 1.768a2 2 0 1 0 2.829-2.829l-6.364-6.364a2 2 0 1 0-2.829 2.829l1.768 1.767a2 2 0 0 0-2.828 2.829z"/><path d="m9.6 14.4 4.8-4.8"/>',lightbulb:'<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/>',"graduation-cap":'<path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/>',"book-open-text":'<path d="M12 5v16"/><path d="M16 13h2"/><path d="M16 9h2"/><path d="M20.001 19A2 2 0 0022 17V5a2 2 0 00-1.999-2L16 3.002A5 5 0 0012 5a5 5 0 00-4-2H4a2 2 0 00-2 2v12a2 2 0 001.999 2H8a5 5 0 014 2 5 5 0 014-2z"/><path d="M6 13h2"/><path d="M6 9h2"/>',coffee:'<path d="M10 2v2"/><path d="M14 2v2"/><path d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1"/><path d="M6 2v2"/>',bed:'<path d="M2 4v16"/><path d="M2 8h18a2 2 0 0 1 2 2v10"/><path d="M2 17h20"/><path d="M6 8v9"/>',utensils:'<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>',headphones:'<path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/>',plane:'<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/>',"flower-2":'<path d="M12 5a3 3 0 1 1 3 3m-3-3a3 3 0 1 0-3 3m3-3v1M9 8a3 3 0 1 0 3 3M9 8h1m5 0a3 3 0 1 1-3 3m3-3h-1m-2 3v-1"/><circle cx="12" cy="8" r="2"/><path d="M12 10v12"/><path d="M12 22c4.2 0 7-1.667 7-5-4.2 0-7 1.667-7 5Z"/><path d="M12 22c-4.2 0-7-1.667-7-5 4.2 0 7 1.667 7 5Z"/>',wallet:'<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>',baby:'<path d="M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5"/><path d="M15 12h.01"/><path d="M19.38 6.813A9 9 0 0 1 20.8 10.2a2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1"/><path d="M9 12h.01"/>',dog:'<path d="M11.25 16.25h1.5L12 17z"/><path d="M16 14v.5"/><path d="M4.42 11.247A13.152 13.152 0 0 0 4 14.556C4 18.728 7.582 21 12 21s8-2.272 8-6.444a11.702 11.702 0 0 0-.493-3.309"/><path d="M8 14v.5"/><path d="M8.5 8.5c-.384 1.05-1.083 2.028-2.344 2.5-1.931.722-3.576-.297-3.656-1-.113-.994 1.177-6.53 4-7 1.923-.321 3.651.845 3.651 2.235A7.497 7.497 0 0 1 14 5.277c0-1.39 1.844-2.598 3.767-2.277 2.823.47 4.113 6.006 4 7-.08.703-1.725 1.722-3.656 1-1.261-.472-1.855-1.45-2.239-2.5"/>',pencil:'<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/>',info:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',hourglass:'<path d="M5 22h14"/><path d="M5 2h14"/><path d="M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22"/><path d="M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2"/>',"calendar-days":'<path d="M8 2v3"/><path d="M16 2v3"/><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/><path d="M8 13h.01"/><path d="M12 13h.01"/><path d="M16 13h.01"/><path d="M8 17h.01"/><path d="M12 17h.01"/><path d="M16 17h.01"/>',"square-check":'<rect width="18" height="18" x="3" y="3" rx="2"/><path d="m9 12 2 2 4-4"/>',smile:'<circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" x2="9.01" y1="9" y2="9"/><line x1="15" x2="15.01" y1="9" y2="9"/>',"list-checks":'<path d="M13 5h8"/><path d="M13 12h8"/><path d="M13 19h8"/><path d="m3 17 2 2 4-4"/><path d="m3 7 2 2 4-4"/>',package:'<path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z"/><path d="M12 22V12"/><polyline points="3.29 7 12 12 20.71 7"/><path d="m7.5 4.27 9 5.15"/>',receipt:'<path d="M12 17V7"/><path d="M16 8h-6a2 2 0 0 0 0 4h4a2 2 0 0 1 0 4H8"/><path d="M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z"/>'};var na=(o,t="")=>d`<svg class="i ${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ct(G[o]||G.star||"")}</svg>`,Ds=3e4,Ns="Uma mem\xF3ria s\xF3, da casa, compartilhada por todos os apps: o que voc\xEA escreve aqui a IA lembra em toda conversa, em qualquer um deles.";function Ls(o){let t=/^(\d{4})-(\d\d)-(\d\d)T(\d\d):(\d\d)/.exec(o&&o.em||"");return[t?`${t[3]}/${t[2]}/${t[1]} ${t[4]}:${t[5]}`:"",o&&o.app,o&&o.quem].filter(Boolean).join(" \xB7 ")}var xi=`
  .mem-ia .mem-campo { display: flex; flex-direction: column; gap: 8px; margin-top: 4px; }
  .mem-ia .mem-campo .label { display: flex; align-items: center; gap: 8px; }
  .mem-ia textarea { width: 100%; box-sizing: border-box; height: auto; min-height: 50px; max-height: 40vh; field-sizing: content; resize: vertical; padding: 12px 14px; border-radius: 12px;
    border: 1px solid var(--rv-line-strong); background: var(--rv-surface-2); color: var(--rv-text); font: inherit; }
  .mem-ia textarea::placeholder { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .mem-ia textarea:focus { outline: none; border-color: var(--rv-accent); }
  .mem-ia .ai-actions { margin-top: 10px; }
  .mem-ia .mem-lista { list-style: none; margin: 14px 0 0; padding: 0; }
  .mem-ia .busca-rapida { margin: 14px 0 0; }
  .mem-ia .busca-nada { margin: 10px 0 0; }
  .mem-ia .mem-lista li { display: flex; align-items: center; gap: 10px; padding: 10px 0; border-top: 1px solid var(--rv-line); }
  .mem-ia .mem-lista li:first-child { border-top: 0; padding-top: 0; }
  .mem-ia .mem-lista li > span { flex: 1; min-width: 0; display: flex; flex-direction: column; overflow-wrap: anywhere; }
  .mem-ia .mem-lista small { color: var(--rv-muted); font-size: 13px; }
  /* PADROES.md, \xABApagar sempre em vermelho\xBB: o contorno e a lixeira vermelhos */
  .mem-ia .mem-del { flex: none; width: 44px; height: 44px; padding: 0; display: grid; place-items: center; border-radius: 12px;
    border: 1.5px solid color-mix(in srgb, var(--rv-late) 55%, transparent); background: transparent; color: var(--rv-late); cursor: pointer; }
  .mem-ia .mem-del svg { width: 20px; height: 20px; }
`,_i=o=>class extends o{_memoriaIaLoad(t=Date.now()){this._memIaAt&&t-this._memIaAt<Ds||(this._memIaAt=t,this._memIa===void 0&&(this._memIa=null),this._memoriaIaDo("get"))}async _memoriaIaDo(t,e={}){try{let a=await this._memoriaIaCall(t,e);this._memIa={lista:Array.isArray(a&&a.lista)?a.lista:[],max:a&&a.max||60}}catch(a){return t!=="get"&&this._showToast(a&&a.message||"N\xE3o consegui salvar"),!1}return this.requestUpdate(),!0}async _memoriaIaAdd(){let t=this.renderRoot&&this.renderRoot.querySelector("#mem-ia-texto");t&&await this._memoriaIaDo("add",{texto:t.value})&&(t.value="",this._showToast("A IA vai lembrar"))}async _memoriaIaDel(t){await this._memoriaIaDo("del",{frase:t})&&this._showToast("Apagado da mem\xF3ria")}_renderMemoriaIa(){this._memoriaIaLoad();let t=this._memIa&&this._memIa.lista||[],e=this._casa?t.filter(a=>this._casa("mem",a.texto,a.app||"",a.quem||"")):t;return d`<div class="panel mem-ia" id="memoria-ia">
        ${this._secHead("sparkles","Mem\xF3ria da IA",Ns)}
        <div class="mem-campo">
          <label class="label" for="mem-ia-texto">${na("star","lbl-ic")}O que lembrar</label>
          <textarea id="mem-ia-texto" rows="1" maxlength="240" placeholder="O café é sempre o da marca azul" aria-label="O que lembrar"></textarea>
        </div>
        <div class="ai-actions"><button class="btn nova" id="mem-ia-salvar" @click=${()=>this._memoriaIaAdd()}>${na("plus")}Adicionar na memória</button></div>
        ${t.length>1&&this._buscaCampo?this._buscaCampo("mem","Procurar na mem\xF3ria",!e.length,"Nenhuma frase com isso."):x}
        ${e.length?d`<ul class="mem-lista">${e.map(a=>d`<li><span><b>${a.texto}</b><small>${Ls(a)}</small></span><button class="mem-del" tabindex="-1" aria-label="Apagar" @click=${()=>this._memoriaIaDel(a.id)}>${na("trash")}</button></li>`)}</ul>`:x}
      </div>`}};var wi=(o,t="")=>d`<svg class="i ${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ct(G[o]||G.star||"")}</svg>`,te=o=>String(o??"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/\s+/g," ").trim(),yi=`
  .busca-rapida { display: flex; align-items: center; position: relative; margin: 0 0 18px; }
  .busca-rapida > .i { position: absolute; left: 14px; top: 50%; transform: translateY(-50%); width: 18px; height: 18px; color: var(--rv-muted); pointer-events: none; }
  .busca-rapida input { flex: 1; min-width: 0; box-sizing: border-box; height: 50px; padding: 0 46px 0 42px; border-radius: 12px;
    border: 1px solid var(--rv-line-strong); background: var(--rv-surface-2); color: var(--rv-text); font: inherit; font-size: 16px; }
  .busca-rapida input:focus { outline: none; border-color: var(--rv-accent); }
  .busca-rapida input::-webkit-search-cancel-button { display: none; }
  .busca-rapida .busca-x { position: absolute; right: 4px; top: 50%; transform: translateY(-50%); width: 42px; height: 42px; padding: 0;
    display: grid; place-items: center; border: 0; border-radius: 50%; background: none; color: var(--rv-muted); cursor: pointer;
    -webkit-tap-highlight-color: transparent; }
  .busca-rapida .busca-x .i { width: 18px; height: 18px; }
  .busca-nada { color: var(--rv-muted); margin: 0 0 18px; }
  .busca-linha { display: flex; align-items: center; gap: 12px; margin: 0 0 18px; }
  .busca-linha > .busca-rapida { flex: 1; min-width: 0; margin: 0; }
  .busca-linha > .dobrar-tudo { flex: none; }
  .busca-linha input { text-overflow: ellipsis; }
  [data-busca-fora] { display: none !important; }
`,$i=o=>class extends o{_buscando(t){return!!this._busca&&!!te(this._busca[t])}_casa(t,...e){return this._buscando(t)?te(e.join(" ")).includes(te(this._busca[t])):!0}_buscaCampo(t,e,a=!1,i="Nada encontrado.",r=x){let s=this._busca&&this._busca[t]||"",n=d`<div class="busca-rapida">${wi("search")}<input id=${`busca-${t}`} type="search" autocomplete="off" enterkeyhint="search" placeholder="Procurar" aria-label=${e}
          .value=${s} @input=${l=>this._busca={...this._busca||{},[t]:l.target.value}}
          @keydown=${l=>{l.key==="Escape"&&s&&(l.stopPropagation(),this._buscaLimpar(t))}} />
        ${s?d`<button type="button" class="busca-x" aria-label="Limpar a busca" @click=${()=>this._buscaLimpar(t)}>${wi("x")}</button>`:x}</div>`;return d`${r===x?n:d`<div class="busca-linha">${n}${r}</div>`}
        ${a&&this._buscando(t)?d`<p class="busca-nada" role="status">${i}</p>`:x}`}_buscaLimpar(t){let e={...this._busca||{}};delete e[t],this._busca=e}_buscaSaiu(){this._busca&&Object.keys(this._busca).length&&(this._busca={})}_buscaCartoes(t,e){let a=[...t.querySelectorAll(".panel")].filter(s=>!s.parentElement.closest(".panel")),i=!1,r=this._buscando(e)?te(this._busca[e]):"";for(let s of a)!r||te(s.textContent).includes(r)?(s.removeAttribute("data-busca-fora"),i=!0):s.setAttribute("data-busca-fora","");return i}};var la=(o,t="")=>d`<svg class="i ${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ct(G[o]||G.star||"")}</svg>`,js=/(Q|More|Adding|Busy|Open|Shut)$|^(busy|err|erro|step|rec|shut|aberto|loading)$/,Si=`
  .sair-fundo { position: fixed; inset: 0; z-index: 60; background: rgba(0, 0, 0, .45); display: flex; align-items: center; justify-content: center; padding: 20px; }
  .sair-caixa { width: 100%; max-width: 420px; box-sizing: border-box; background: var(--rv-surface, var(--rv-bg)); color: var(--rv-text); border-radius: 22px; padding: 20px 18px 18px; box-shadow: 0 20px 60px rgba(0, 0, 0, .4); }
  .sair-caixa .sair-cab { display: flex; align-items: center; gap: 12px; margin-bottom: 8px; }
  .sair-caixa .sair-cab .ic { flex: none; width: 38px; height: 38px; border-radius: 12px; display: grid; place-items: center; background: var(--rv-accent-soft); color: var(--rv-accent-ink); }
  .sair-caixa .sair-cab .ic .i { width: 20px; height: 20px; }
  .sair-caixa h2 { margin: 0; font-family: var(--rv-display); font-size: 23px; font-weight: 700; line-height: 1.1; }
  .sair-caixa p { margin: 0 0 16px; color: var(--rv-muted); }
  .sair-caixa .sair-bts { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
  .sair-caixa .sair-bts button { height: 50px; border-radius: 12px; font: inherit; font-weight: 600; display: flex; align-items: center; justify-content: center; gap: 8px; cursor: pointer; }
  .sair-caixa .sair-bts .i { width: 18px; height: 18px; }
  .sair-caixa .sair-descartar { background: transparent; border: 1.5px solid color-mix(in srgb, var(--rv-late) 55%, transparent); color: var(--rv-late); }
  .sair-caixa .sair-salvar { background: var(--acao, #1e8e3e); border: 0; color: #fff; }
`,ki=(o,t)=>JSON.stringify(t.map(e=>o?o[e]:void 0)),Ai=o=>class extends o{_guardaAbriu(){let t=this._form;if(!this._sheet||!t||!this._guardaSalvar(this._sheet)){this._guarda=null;return}let e=Object.keys(t).filter(a=>!js.test(a));this._guarda={sheet:this._sheet,chaves:e,sinal:ki(t,e)},this._sair=!1}_mudou(){let t=this._guarda;return!!(t&&this._sheet===t.sheet&&this._form&&ki(this._form,t.chaves)!==t.sinal)}_fechar(){if(this._mudou()){this._sair=!0,this.requestUpdate();return}this._closeSheet()}_guardaPop(){return this._guardaPula?(this._guardaPula=!1,this.requestUpdate(),!0):this._mudou()?this._sair?(this._sair=!1,this._guarda=null,!1):(this._guardaPula=!0,this._sair=!0,history.forward(),setTimeout(()=>{this._guardaPula&&(this._guardaPula=!1,this.requestUpdate())},800),!0):!1}_sairDescartar(){this._sair=!1,this._guarda=null,this._closeSheet()}async _sairSalvar(){this._sair=!1;let t=this._guardaSalvar(this._sheet);this.requestUpdate(),t&&typeof this[t]=="function"&&await this[t]()}_renderSair(){return!this._sair||!this._mudou()?x:d`<div class="sair-fundo" @click=${t=>{t.target===t.currentTarget&&(this._sair=!1,this.requestUpdate())}}>
        <div class="sair-caixa" role="alertdialog" aria-modal="true" aria-labelledby="sair-t">
          <div class="sair-cab"><span class="ic">${la("circle-alert")}</span><h2 id="sair-t">Salvar as mudanças?</h2></div>
          <p>Você mudou e ainda não salvou.</p>
          <div class="sair-bts">
            <button class="sair-descartar" @click=${()=>this._sairDescartar()}>${la("x")}Descartar</button>
            <button class="sair-salvar" @click=${()=>this._sairSalvar()}>${la("check")}Salvar</button>
          </div>
        </div>
      </div>`}};var Bs=":scope > .flabel, :scope > .flabel-row > .flabel";var Se=o=>(o||"").replace(/\s+/g," ").trim(),Hs="small, .pick-sub, .sub, .imp-sub, .badge, .count",ke=o=>Se([...o.childNodes].filter(t=>t.nodeType===3||t.nodeType===1&&!t.matches(Hs)).map(t=>t.textContent).join(" "));function Vs(o){let t=n=>n.closest(".field")===o&&!n.closest(".flabel, .flabel-row"),e=[...o.querySelectorAll(".eq-sel .eq-tx > b")].filter(t).map(ke).filter(Boolean);if(e.length)return e.length===1?e[0]:o.getAttribute("data-varios")||"V\xE1rios equipamentos";let a=[...o.querySelectorAll("input[type='checkbox']")].filter(n=>t(n)&&n.checked).map(n=>n.getAttribute("aria-label")||ke(n.closest(".row, li, label")||n)),i=[...o.querySelectorAll(".on, .sel, [aria-pressed='true'], [aria-checked='true'], [aria-selected='true']")].filter(n=>t(n)&&n.matches("button, [role='radio'], [role='checkbox'], [role='option'], .pick, .pk, .chip, .swatch, .sw")).map(n=>ke(n)||n.getAttribute("title")||n.getAttribute("aria-label")||"").concat([...o.querySelectorAll(".time-chip")].filter(t).map(ke)).concat(a).filter(Boolean);if(i.length)return[...new Set(i)].join(", ");let r=[...o.querySelectorAll("textarea, input:not([type='checkbox']):not([type='radio']):not([type='file']):not([type='hidden']):not([type='range']), select")].filter(t).map(n=>n.tagName==="SELECT"?(n.selectedOptions[0]||{}).textContent:(n.value||"").split(`
`)[0]).map(Se).filter(Boolean);return r.length?r.join(" "):[...o.querySelectorAll(".pickf .pf-v")].filter(t).map(n=>Se(n.textContent)).filter(n=>n&&!/^--/.test(n)).join(" at\xE9 ")||o.getAttribute("data-vazio")||""}var Us=/^(notas?|observaç|lista|cor\b|fotos?|descriç|data|hora|dose|frequência|zona|duraç|pessoa|repetiç|categoria|opç)/i;function Ws(o){let t=Se(o);return/^categoria/i.test(t)?"Sem categoria":/^quem\b/i.test(t)?"Ningu\xE9m":Us.test(t)?"Nenhuma":"Nenhum"}function ca(o){if(!(!o||!o.querySelectorAll))for(let t of o.querySelectorAll(".sheet .field.dobravel")){let e=t.querySelector(Bs);if(!e)continue;let a=e.querySelector(".fl-val")?"":Vs(t)||Ws(e.textContent),i=a.length>48?a.slice(0,47)+"\u2026":a;i?e.getAttribute("data-val")!==i&&e.setAttribute("data-val",i):e.hasAttribute("data-val")&&e.removeAttribute("data-val")}}var Mi="./fonts/barlow-400.woff2";var Ci="./fonts/barlow-500.woff2";var Ei="./fonts/barlow-600.woff2";var qi="./fonts/barlow-condensed-500.woff2";var Ti="./fonts/barlow-condensed-600.woff2";var Pi="./fonts/barlow-condensed-700.woff2";var Oi="./fonts/caveat-var.woff2";var Ri='system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',zi=`"MM Barlow", ${Ri}`,Fi=`"MM Barlow Condensed", ${Ri}`,Ii='"MM Caveat", "Segoe Print", "Bradley Hand", cursive';function Di(){if(document.getElementById("memoria-fonts"))return;let o=(e,a,i)=>`@font-face{font-family:"${e}";src:url(${JSON.stringify(a)}) format("woff2");font-weight:${i};font-style:normal;font-display:swap}`,t=document.createElement("style");t.id="memoria-fonts",t.textContent=[o("MM Barlow",Mi,400),o("MM Barlow",Ci,500),o("MM Barlow",Ei,"600 900"),o("MM Barlow Condensed",qi,500),o("MM Barlow Condensed",Ti,600),o("MM Barlow Condensed",Pi,"700 900"),o("MM Caveat",Oi,"400 700")].join(`
`),document.head.appendChild(t)}var Ni=Gt`
  :host {
    --rv-body: ${rt(zi)};
    --rv-display: ${rt(Fi)};
    --mm-hand: ${rt(Ii)};
    /* paper (light) */
    --paper: #fffcf3;
    --paper-back: #f4eddb;
    --paper-edge: #e3d9bf;
    --ink: #253354;
    --ink-soft: #7a7f90;
    --rule: rgba(72, 125, 200, 0.3);
    --rule-dot: rgba(72, 105, 160, 0.38);
    --margin: rgba(226, 88, 88, 0.55);
    --wire: #9ba1aa;
    /* the background and the cards are the ones of the Home Assistant theme (hatema.js, the same in all the apps); the
       grays come from them and the text, so every app of the family has the same background */
    --rv-bg: var(--ha-bg-light, #fafafa);
    --rv-surface: var(--ha-card-light, #ffffff);
    --rv-surface-2: color-mix(in srgb, var(--rv-surface) 95%, var(--rv-text));
    --rv-line: color-mix(in srgb, var(--rv-surface) 91%, var(--rv-text));
    --rv-line-strong: color-mix(in srgb, var(--rv-surface) 81%, var(--rv-text));
    --rv-text: #1f1a26;
    --rv-text-2: #453d4f;
    --rv-muted: #736b7f;
    --rv-faint: #a69eb2;
    --rv-nav: var(--rv-surface);
    --rv-scrim: rgba(24, 18, 34, 0.42);
    --rv-shadow: 0 18px 50px rgba(45, 30, 80, 0.18);
    --rv-on-accent: #17111f;
    --rv-late: #d92d20;
    --rv-late-soft: rgba(217, 45, 32, 0.1);
    --rv-today: #b45309;
    --rv-today-soft: rgba(245, 158, 11, 0.14);
    --rv-skeleton: color-mix(in srgb, var(--rv-surface) 92%, var(--rv-text));
    --rv-header-bg: var(--app-header-background-color, var(--rv-bg));
    --rv-header-fg: var(--app-header-text-color, #1f1a26);
    --rv-nav-h: 68px;
    --rv-side-w: 272px;
    color-scheme: light;
    display: block;
    height: 100%;
    position: relative;
    font-family: var(--rv-body);
    color: var(--rv-text);
    -webkit-tap-highlight-color: transparent;
    font-size: 16px;
    line-height: 1.5;
  }
  :host([dark]) {
    --rv-bg: var(--ha-bg-dark, #111111);
    --rv-surface: var(--ha-card-dark, #1c1c1c);
    --rv-text: #f3f0f7;
    --rv-text-2: #d8d2e0;
    --rv-muted: #a097ab;
    --rv-faint: #6d6577;
    --rv-scrim: rgba(0, 0, 0, 0.6);
    --rv-shadow: 0 18px 50px rgba(0, 0, 0, 0.55);
    --rv-late: #ff6b5e;
    --rv-late-soft: rgba(255, 107, 94, 0.14);
    --rv-today: #ffb547;
    --rv-today-soft: rgba(255, 181, 71, 0.14);
    --rv-header-fg: var(--app-header-text-color, #f3f0f7);
    /* paper (dark): easy on the eyes at night */
    --paper: #2a2622;
    --paper-back: #221f1c;
    --paper-edge: #3b3631;
    --ink: #f1e8d6;
    --ink-soft: #a99f8e;
    --rule: rgba(150, 180, 235, 0.15);
    --rule-dot: rgba(170, 190, 235, 0.24);
    --margin: rgba(240, 110, 110, 0.36);
    --wire: #8d9198;
    color-scheme: dark;
  }
  :host([vh]) {
    height: 100vh;
    height: 100dvh;
  }
  * {
    box-sizing: border-box;
  }
  button {
    font: inherit;
    color: inherit;
    background: none;
    border: 0;
    padding: 0;
    cursor: pointer;
  }
  button:disabled {
    cursor: default;
  }
  input,
  textarea {
    font: inherit;
    color: inherit;
  }
  :focus-visible {
    outline: 2px solid var(--rv-accent-ink);
    outline-offset: 2px;
  }
  .i {
    width: 22px;
    height: 22px;
    flex: none;
    display: block;
  }
  .sr {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip: rect(0 0 0 0);
    white-space: nowrap;
  }

  /* 1.70.2 (o dono: "esses scrolls dos apps são muito feios, não tem como melhorar?"; o PADROES.md, «Rolagem fina»): no
     computador (o mouse), toda rolagem fina, sem as setas, a barra na cor do texto bem clara e o fundo transparente; no
     celular, a do aparelho. Nada de scrollbar-width fora do @supports: no Chrome, ele passa por cima destas e as setas
     voltam. O que rola sem barra de propósito (as abas, a linha do dia) continua sem ela. */
  @media (hover: hover) and (pointer: fine) {
    *::-webkit-scrollbar {
      width: 10px;
      height: 10px;
    }
    *::-webkit-scrollbar-track,
    *::-webkit-scrollbar-corner {
      background: transparent;
    }
    *::-webkit-scrollbar-thumb {
      background: color-mix(in srgb, currentColor 22%, transparent);
      border: 3px solid transparent;
      border-radius: 99px;
      background-clip: padding-box;
    }
    *::-webkit-scrollbar-button {
      display: none;
    }
    @supports not selector(::-webkit-scrollbar) {
      * {
        scrollbar-width: thin;
        scrollbar-color: color-mix(in srgb, currentColor 25%, transparent) transparent;
      }
    }
  }

  /* ---------- shell ---------- */
  .root {
    display: contents;
  }
  .app {
    height: 100%;
    display: flex;
    flex-direction: column;
    background: var(--rv-bg);
    overflow: hidden;
  }
  .topbar {
    flex: none;
    height: var(--header-height, 56px);
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 0 8px 0 4px;
    background: var(--rv-header-bg);
    color: var(--rv-header-fg);
  }
  .topbar .title {
    font-size: 21px;
    font-weight: 600;
    letter-spacing: 0;
    margin-left: 12px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    font-family: var(--rv-display);
  }
  .topbar .title b {
    font-weight: 700;
  }
  .icon-btn {
    width: 48px;
    height: 48px;
    border-radius: 50%;
    display: grid;
    place-items: center;
    flex: none;
  }
  .icon-btn:active {
    background: rgba(127, 127, 127, 0.16);
  }
  main {
    flex: 1;
    overflow-y: auto;
    overflow-x: hidden;
    overscroll-behavior: contain;
    scroll-behavior: smooth;
  }
  .page {
    max-width: 720px;
    margin: 0 auto;
    padding: 18px 18px 36px;
    animation: rv-in 0.28s ease both;
  }
  @keyframes rv-in {
    from {
      opacity: 0;
      transform: translateY(6px);
    }
  }

  .display {
    font-family: var(--rv-display);
    font-weight: 700;
    letter-spacing: 0;
    line-height: 1.05;
    margin: 0;
  }
  .page-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    margin: 2px 2px 12px;
  }
  .page-head h1 {
    font-size: 21px;
    font-weight: 600;
    line-height: 1.2;
  }
  .page-sub {
    color: var(--rv-muted);
    font-size: 16px;
    line-height: 1.5;
    margin: -8px 2px 20px;
  }
  .overline {
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--rv-muted);
  }

  /* ---------- hero (spiral notebook page) ---------- */
  .hero {
    position: relative;
    margin: 28px 4px 30px;
    transform: rotate(-1.4deg);
  }
  .hero-card {
    position: relative;
    background-color: var(--rv-accent);
    background-image: repeating-linear-gradient(
      to bottom,
      transparent 0 33px,
      rgba(0, 0, 0, 0.075) 33px 34.5px
    );
    background-position: 0 30px;
    color: var(--rv-on-accent);
    border-radius: 8px 8px 8px 8px;
    padding: 36px 22px 20px 28px;
    clip-path: polygon(0 0, 100% 0, 100% calc(100% - 30px), calc(100% - 30px) 100%, 0 100%);
    min-height: 160px;
  }
  .hero-card::before {
    content: "";
    position: absolute;
    top: 0;
    bottom: 0;
    left: 18px;
    width: 2px;
    background: rgba(0, 0, 0, 0.12);
  }
  .hero-fold {
    position: absolute;
    right: 0;
    bottom: 0;
    width: 30px;
    height: 30px;
    background: linear-gradient(135deg, rgba(0, 0, 0, 0.28) 0 50%, transparent 50%);
    border-radius: 0 0 0 6px;
    filter: drop-shadow(-2px -2px 3px rgba(0, 0, 0, 0.12));
  }
  .rings {
    position: absolute;
    left: 26px;
    right: 26px;
    top: -14px;
    display: flex;
    justify-content: space-between;
    z-index: 2;
    pointer-events: none;
  }
  .ring {
    position: relative;
    width: 12px;
    height: 34px;
  }
  .ring::before {
    /* the hole punched in the page */
    content: "";
    position: absolute;
    left: 1px;
    top: 21px;
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: var(--rv-bg);
    box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.35);
  }
  .ring::after {
    /* the wire loop */
    content: "";
    position: absolute;
    left: 2px;
    top: 0;
    width: 8px;
    height: 27px;
    border-radius: 6px;
    border: 2.5px solid var(--rv-text-2);
    border-bottom-color: transparent;
    opacity: 0.85;
  }
  .hero-kicker {
    font-weight: 500;
    font-size: 15px;
    opacity: 0.75;
    margin-bottom: 8px;
  }
  .hero-big {
    font-family: var(--rv-display);
    font-weight: 700;
    font-size: clamp(48px, 14vw, 76px);
    line-height: 0.95;
    letter-spacing: 0;
    display: flex;
    align-items: baseline;
    gap: 10px;
    flex-wrap: wrap;
    font-variant-numeric: tabular-nums;
  }
  .hero-big small {
    font-size: 25px;
    letter-spacing: 0;
    font-weight: 600;
  }
  .hero-sub {
    margin-top: 12px;
    font-size: 14px;
    font-weight: 500;
    opacity: 0.78;
  }
  .stamp {
    position: absolute;
    right: 20px;
    top: 40px;
    transform: rotate(9deg);
    border: 3.5px solid currentColor;
    border-radius: 10px;
    padding: 4px 10px 3px;
    font-family: var(--rv-display);
    font-weight: 700;
    font-size: 22px;
    letter-spacing: 1.5px;
    opacity: 0.32;
    color: var(--rv-on-accent);
    animation: rv-stamp 0.45s cubic-bezier(0.2, 1.6, 0.4, 1) both;
  }
  @keyframes rv-stamp {
    from {
      transform: rotate(9deg) scale(1.6);
      opacity: 0;
    }
  }

  /* ---------- cards / panels ---------- */
  .sec-head {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    margin: 0 2px 12px;
  }
  .sec-head h2 {
    font-size: 25px;
    font-weight: 600;
    line-height: 1.1;
  }
  .text-btn {
    color: var(--rv-accent-ink);
    font-weight: 600;
    font-size: 14px;
    padding: 8px 4px;
  }
  .panel {
    background: var(--rv-surface);
    border: 1px solid var(--rv-line);
    border-radius: 22px;
    padding: 6px 18px;
    margin-bottom: 18px;
  }
  .panel > .overline {
    padding: 16px 0 6px;
  }
  .panel-title {
    font-size: 25px;
    padding: 18px 0 2px;
    font-weight: 600;
    line-height: 1.1;
  }

  .list-card {
    width: 100%;
    display: flex;
    align-items: center;
    gap: 13px;
    padding: 14px 0;
    text-align: left;
    border-top: 1px solid var(--rv-line);
  }
  .panel > .overline + .list-card,
  .panel > .list-card:first-child {
    border-top: 0;
  }
  .list-card.off {
    opacity: 0.5;
  }
  .tile {
    width: 42px;
    height: 42px;
    border-radius: 14px;
    display: grid;
    place-items: center;
    background: var(--cs);
    color: var(--ci);
    flex: none;
  }
  .tile .i {
    width: 21px;
    height: 21px;
  }
  .lc-main {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 4px;
  }
  .lc-title {
    font-size: 16px;
    font-weight: 600;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .lc-meta {
    font-size: 14px;
    color: var(--rv-muted);
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
  }
  .bar {
    height: 5px;
    border-radius: 3px;
    background: var(--rv-surface-2);
    overflow: hidden;
    margin-top: 4px;
  }
  .bar > i {
    display: block;
    height: 100%;
    border-radius: inherit;
    background: var(--c, var(--rv-accent));
    transition: width 0.5s cubic-bezier(0.2, 0.8, 0.2, 1);
  }
  .lc-num {
    font-family: var(--rv-display);
    font-weight: 600;
    font-size: 19px;
    line-height: 1;
    min-width: 26px;
    text-align: right;
    font-variant-numeric: tabular-nums;
  }
  .lc-num.zero {
    color: var(--ci);
  }
  .lc-num .i {
    width: 20px;
    height: 20px;
    margin-left: auto;
  }

  .tag {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    border: 1px solid var(--rv-line-strong);
    border-radius: 8px;
    padding: 2px 8px;
    font-size: 12px;
    font-weight: 600;
    color: var(--rv-text-2);
    white-space: nowrap;
  }
  .tag .i {
    width: 13px;
    height: 13px;
  }
  .tag.late {
    border-color: transparent;
    background: var(--rv-late-soft);
    color: var(--rv-late);
  }
  .tag.today {
    border-color: transparent;
    background: var(--rv-today-soft);
    color: var(--rv-today);
  }
  .tag.rep {
    border-color: transparent;
    background: var(--rv-surface-2);
    color: var(--rv-text-2);
  }
  .item.done .tag.rep {
    background: var(--cs, var(--rv-accent-soft));
    color: var(--ci, var(--rv-accent-ink));
  }
  .field-hint {
    display: flex;
    align-items: flex-start;
    gap: 8px;
    font-size: 13px;
    line-height: 1.45;
    color: var(--rv-muted);
    margin-top: 2px;
  }
  .field-hint .i {
    width: 17px;
    height: 17px;
    margin-top: 1px;
    color: var(--rv-accent-ink);
  }
  .field input.num {
    width: 84px;
    border: 1.5px solid var(--rv-line-strong);
    background: var(--rv-bg);
    border-radius: 12px;
    padding: 9px 12px;
    font-size: 16px;
    outline: 0;
    text-align: center;
  }
  .field input.num:focus {
    border-color: var(--rv-accent);
  }
  .offline {
    flex: none;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    padding: 9px 16px;
    font-size: 15px;
    font-weight: 500;
    background: var(--rv-late-soft);
    color: var(--rv-late);
  }
  .offline .i {
    width: 17px;
    height: 17px;
  }
  .tag.list {
    border-color: transparent;
    background: var(--cs);
    color: var(--ci);
  }

  /* ---------- list detail ---------- */
  /* a block's screen: Voltar and the buttons on the first row; the line about it and the name below, with all the
     width (a name never breaks inside a word: it shrinks to fit, see _fitTitles) */
  .detail-head {
    margin: -6px -8px 6px -12px;
  }
  .detail-head .dh-row {
    display: flex;
    align-items: center;
    gap: 6px;
  }
  .detail-head .dh-row .grow {
    flex: 1;
  }
  .detail-head .dh-text {
    min-width: 0;
    padding: 2px 8px 0 14px;
  }
  .detail-head .dh-brand {
    margin: 0 8px 4px 12px;
  }
  .detail-head .dh-title-row {
    align-items: flex-start;
  }
  .detail-head .dh-title-row .dh-text {
    flex: 1;
    padding: 4px 4px 0 2px;
  }
  /* 1.81.0: o ícone do bloco ao lado do nome, do tamanho do ícone do título das outras telas */
  .detail-head .dh-title-row > .dh-ic {
    width: 44px;
    height: 44px;
    border-radius: 12px;
    margin: 2px 8px 0 0;
  }
  .detail-head .dh-title-row > .dh-ic .i {
    width: 23px;
    height: 23px;
  }
  .detail-head h1 {
    font-size: clamp(34px, 9vw, 46px);
    overflow-wrap: normal;
    word-break: normal;
    font-weight: 700;
    line-height: 1.02;
    text-wrap: balance;
  }
  /* 1.73.1: numa tela baixa (até 640 px), o nome do bloco um pouco menor: com o Voltar ao lado (1.70.0), um nome comprido
     em 320 × 600 ocupava cinco linhas, e a tela do bloco rolava (1.41.0: ela não rola, e a folha fica com 170 px ou mais) */
  @media (max-height: 640px) {
    .detail-head h1 {
      font-size: clamp(28px, 8vw, 46px);
    }
  }
  .fit-title {
    min-width: 0;
    overflow-wrap: normal;
    word-break: normal;
    hyphens: manual;
  }
  .detail-head .overline {
    margin-bottom: 6px;
  }
  .progress {
    display: flex;
    align-items: center;
    gap: 12px;
    margin: 8px 2px 16px;
    font-size: 14px;
    color: var(--rv-muted);
    font-weight: 500;
    font-variant-numeric: tabular-nums;
  }
  .progress .bar {
    flex: 1;
    margin: 0;
    height: 6px;
  }

  .quick {
    position: sticky;
    top: 0;
    z-index: 3;
    margin: 0 -18px 14px;
    padding: 6px 18px 10px;
    background: linear-gradient(var(--rv-bg) 78%, transparent);
  }
  .quick form {
    display: flex;
    align-items: center;
    gap: 8px;
    background: var(--rv-surface);
    border: 1.5px solid var(--rv-line-strong);
    border-radius: 18px;
    padding: 6px 6px 6px 16px;
    transition: border-color 0.15s;
  }
  .quick form:focus-within {
    border-color: var(--rv-accent);
  }
  .quick input {
    flex: 1;
    min-width: 0;
    border: 0;
    outline: 0;
    background: none;
    font-size: 16px;
    padding: 10px 0;
  }
  .quick input::placeholder {
    color: var(--rv-faint);
  }
  .add-btn {
    width: 42px;
    height: 42px;
    border-radius: 14px;
    background: var(--rv-accent);
    color: var(--rv-on-accent);
    display: grid;
    place-items: center;
    flex: none;
    transition: transform 0.12s;
  }
  .add-btn:active {
    transform: scale(0.92);
  }

  .panel.items {
    padding-top: 2px;
    padding-bottom: 2px;
  }
  .item {
    position: relative;
    display: flex;
    align-items: flex-start;
    gap: 12px;
    padding: 13px 0;
    border-top: 1px solid var(--rv-line);
  }
  .items > .item:first-child,
  .panel > .overline + .item {
    border-top: 0;
  }
  .item.dragging {
    z-index: 2;
    background: var(--rv-surface);
    border-radius: 14px;
    box-shadow: var(--rv-shadow), 0 0 0 10px var(--rv-surface);
    border-top-color: transparent;
    transition: none !important;
  }
  .item.shifting {
    transition: transform 0.18s ease;
  }
  .check {
    width: 24px;
    height: 24px;
    margin-top: -1px;
    border-radius: 9px;
    border: 2.2px solid var(--rv-line-strong);
    display: grid;
    place-items: center;
    flex: none;
    color: transparent;
    position: relative;
    transition: background 0.18s, border-color 0.18s, transform 0.12s;
  }
  .check::after {
    /* bigger touch target */
    content: "";
    position: absolute;
    inset: -10px;
  }
  .check .i {
    width: 16px;
    height: 16px;
    stroke-width: 3.2;
  }
  .check:active {
    transform: scale(0.88);
  }
  .check.on {
    background: var(--c, var(--rv-accent));
    border-color: var(--c, var(--rv-accent));
    color: var(--rv-on-accent);
    animation: rv-pop 0.32s cubic-bezier(0.2, 1.8, 0.4, 1);
  }
  @keyframes rv-pop {
    40% {
      transform: scale(1.18);
    }
  }
  .it-body {
    flex: 1;
    min-width: 0;
    cursor: pointer;
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .it-text {
    font-size: 16px;
    font-weight: 500;
    line-height: 1.4;
    overflow-wrap: anywhere;
    transition: color 0.2s;
  }
  .item.done .it-text {
    color: var(--rv-faint);
    text-decoration: line-through;
    text-decoration-thickness: 1.5px;
  }
  .it-desc {
    font-size: 14px;
    color: var(--rv-muted);
    line-height: 1.45;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
    overflow-wrap: anywhere;
  }
  .chips {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }
  .lnk {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    max-width: 100%;
    vertical-align: bottom;
    color: var(--ci, var(--rv-accent-ink));
    font-weight: 600;
    text-decoration: none;
    background: var(--cs, var(--rv-accent-soft));
    border-radius: 8px;
    padding: 1px 8px 1px 6px;
    margin: 1px 0;
  }
  .lnk span {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .lnk .i {
    width: 14px;
    height: 14px;
  }
  .item.done .lnk {
    opacity: 0.6;
  }
  mark {
    background: var(--rv-accent-soft);
    color: inherit;
    border-radius: 4px;
    padding: 0 1px;
  }
  .grip {
    width: 36px;
    height: 36px;
    margin: -5px -8px -5px 0;
    display: grid;
    place-items: center;
    color: var(--rv-faint);
    touch-action: none;
    cursor: grab;
    flex: none;
  }
  .grip:active {
    cursor: grabbing;
  }

  .done-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin: 24px 2px 10px;
  }
  .done-toggle {
    display: flex;
    align-items: center;
    gap: 6px;
    font-family: var(--rv-display);
    font-weight: 600;
    font-size: 25px;
    line-height: 1.1;
  }
  .done-toggle .count {
    color: var(--rv-muted);
  }
  /* PADROES.md (setas): fechado, para o lado; aberto, para baixo */
  .done-toggle .i {
    transition: transform 0.2s;
    color: var(--rv-muted);
    transform: rotate(-90deg);
  }
  .done-toggle.open .i {
    transform: none;
  }

  .empty {
    text-align: center;
    padding: 34px 20px 30px;
    color: var(--rv-muted);
  }
  .empty .big-stamp {
    display: inline-block;
    transform: rotate(-6deg);
    border: 4px solid var(--rv-accent-ink);
    color: var(--rv-accent-ink);
    border-radius: 12px;
    padding: 6px 16px 4px;
    font-family: var(--rv-display);
    font-weight: 700;
    font-size: 28px;
    letter-spacing: 2px;
    margin-bottom: 16px;
    animation: rv-stamp2 0.5s cubic-bezier(0.2, 1.6, 0.4, 1) both;
  }
  @keyframes rv-stamp2 {
    from {
      transform: rotate(-6deg) scale(1.7);
      opacity: 0;
    }
  }
  .empty .em-icon {
    width: 50px;
    height: 50px;
    border-radius: 18px;
    background: var(--rv-accent-soft);
    color: var(--rv-accent-ink);
    display: grid;
    place-items: center;
    margin: 0 auto 14px;
  }
  .empty h3 {
    color: var(--rv-text);
    font-family: var(--rv-display);
    font-size: 22px;
    font-weight: 600;
    margin: 0 0 6px;
    line-height: 1.1;
  }
  .empty p {
    margin: 0 auto;
    max-width: 340px;
    line-height: 1.5;
    font-size: 16px;
  }

  .skeleton {
    height: 18px;
    border-radius: 6px;
    margin: 20px 0;
    background: linear-gradient(90deg, var(--rv-skeleton), var(--rv-surface-2), var(--rv-skeleton));
    background-size: 200% 100%;
    animation: rv-shimmer 1.2s linear infinite;
  }
  @keyframes rv-shimmer {
    to {
      background-position: -200% 0;
    }
  }

  /* ---------- search ---------- */
  /* 1.72.0 (o PADROES.md, «Toda busca igual»; o dono: "falta de padrão dos buscar… o buscar deve ser aquele com fundo mais
     cinza"): a busca do Buscar (era branca) com o visual do Procurar das Configurações (o .busca-rapida do busca.js): o
     fundo cinza, a borda fina, os cantos de 12 px, 50 px e a lupa dentro, à esquerda */
  .search-box {
    display: flex;
    align-items: center;
    gap: 10px;
    box-sizing: border-box;
    min-height: 50px;
    background: var(--rv-surface-2);
    border: 1px solid var(--rv-line-strong);
    border-radius: 12px;
    padding: 0 4px 0 14px;
    margin-bottom: 14px;
    color: var(--rv-muted);
  }
  .search-box > .i {
    width: 18px;
    height: 18px;
    flex: none;
  }
  /* 1.67.0 (o dono: "o adicionar link, copiar texto deve ficar dentro de uma sessão retraível chamado Opções, igual no
     resolvia"): o campo Opções da janela da folha, os itens num quadro recuado (o PADROES.md, «Itens dentro de um campo») */
  .page-opts .opt-rows {
    margin: 4px 0 0 26px;
    padding: 0 12px;
    border: 1px solid var(--rv-line);
    border-radius: 14px;
  }
  .page-opts .opt-rows .menu-row + .menu-row {
    border-top: 1px solid var(--rv-line);
  }
  /* 1.67.0 (o dono, com o print da barra lateral: "um botão procurar aqui igual no correria para pesquisar conteudos"):
     o Procurar dos blocos */
  /* 1.72.0 («Toda busca igual»): o fundo cinza, a borda e os cantos do Procurar das Configurações */
  .side-busca {
    display: flex;
    align-items: center;
    gap: 8px;
    margin: 0 4px 8px;
    padding: 0 10px;
    min-height: 40px;
    border: 1px solid var(--rv-line-strong);
    border-radius: 12px;
    background: var(--rv-surface-2);
    color: var(--rv-muted);
  }
  .side-busca:focus-within {
    border-color: var(--rv-accent);
  }
  .side-busca .i {
    width: 18px;
    height: 18px;
    flex: none;
  }
  .side-busca input {
    flex: 1;
    min-width: 0;
    border: 0;
    background: none;
    font: inherit;
    font-size: 14px;
    color: var(--rv-text);
    outline: none;
  }
  .side-vazio {
    margin: 0;
    padding: 6px 10px;
    color: var(--rv-muted);
    font-size: 14px;
  }
  /* 1.66.0: no Buscar, a busca com o Abrir tudo e o Fechar tudo à direita (a .busca-linha do busca.js) */
  .busca-linha > .search-box {
    flex: 1;
    min-width: 0;
    margin: 0;
  }
  .search-box:focus-within {
    border-color: var(--rv-accent);
  }
  .search-box input {
    flex: 1;
    min-width: 0;
    border: 0;
    outline: 0;
    background: none;
    font-size: 16px;
    padding: 12px 0;
    color: var(--rv-text);
  }
  /* O X no fim de toda busca (o dono: "Cadê o x no final das buscas… quando eu começo a digitar?"; o PADROES.md): o do próprio
     campo, à vista com algo escrito, também com o teclado fechado; onde o app desenha o X dele, o do campo fica escondido */
  input[type="search"]::-webkit-search-decoration { -webkit-appearance: none; appearance: none; }
  input[type="search"]::-webkit-search-cancel-button { -webkit-appearance: none; appearance: none; flex: none; width: 36px; height: 36px; margin: -8px -10px -8px 4px; opacity: 1; pointer-events: auto; cursor: pointer; background: var(--rv-muted); -webkit-mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.2' stroke-linecap='round'%3E%3Cpath d='M18 6 6 18M6 6l12 12'/%3E%3C/svg%3E") center / 18px 18px no-repeat; mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.2' stroke-linecap='round'%3E%3Cpath d='M18 6 6 18M6 6l12 12'/%3E%3C/svg%3E") center / 18px 18px no-repeat; }
  .search-box input::-webkit-search-cancel-button {
    display: none;
  }
  .filters {
    display: flex;
    gap: 8px;
    margin: 0 0 18px;
    flex-wrap: wrap;
  }

  /* ---------- chips / pickers ---------- */
  .pick {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    border: 1.5px solid var(--rv-line-strong);
    border-radius: 12px;
    padding: 8px 13px;
    font-size: 14px;
    font-weight: 500;
    color: var(--rv-text-2);
    white-space: nowrap;
    max-width: 100%;
    position: relative;
  }
  .pick > span {
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .pick .i {
    width: 16px;
    height: 16px;
  }
  .pick.on {
    background: var(--rv-accent);
    border-color: var(--rv-accent);
    color: var(--rv-on-accent);
    font-weight: 600;
  }
  .pick.list .dot {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: var(--c);
    flex: none;
  }
  .pick.list.on {
    background: var(--cs);
    border-color: var(--c);
    color: var(--rv-text);
  }
  .pick.ghost {
    border-style: dashed;
  }
  .chip-row {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }

  /* ---------- settings ---------- */
  .row {
    display: flex;
    align-items: center;
    gap: 14px;
    padding: 13px 0;
    border-top: 1px solid var(--rv-line);
    width: 100%;
    text-align: left;
    min-height: 54px;
  }
  .panel > .overline + .row,
  .panel > .row:first-child,
  .panel > .bl-linha:first-child > .row {
    border-top: 0;
  }
  .row.col {
    flex-direction: column;
    align-items: stretch;
  }
  .row .grow {
    flex: 1;
    min-width: 0;
  }
  .row .label {
    font-size: 16px;
    font-weight: 500;
  }
  .row .hint {
    font-size: 14px;
    color: var(--rv-muted);
    margin-top: 2px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .row .tile {
    width: 40px;
    height: 40px;
    border-radius: 12px;
  }
  .row .tile .i {
    width: 20px;
    height: 20px;
  }
  /* 1.75.0 (o dono, na CronologIA, com o print do O placar fecha: "colocar os botões no modelo padrão, isso tem que estar
     no nosso padroes.md, esse jeito sem borda não fica bom"; à pergunta, "Em todo lugar"): a barra de escolhas é feita dos
     mesmos botões das escolhas (o .pick), com a borda, do mesmo tamanho, lado a lado; a marcada cheia na cor do app.
     Nunca a barra cinza com a escolhida em branco. */
  .seg {
    display: flex;
    gap: 8px;
  }
  .seg button {
    flex: 1;
    padding: 9px 6px;
    border: 1.5px solid var(--rv-line-strong);
    border-radius: 12px;
    font-weight: 500;
    font-size: 14px;
    color: var(--rv-text-2);
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
  }
  .seg button .i {
    width: 17px;
    height: 17px;
  }
  .seg button.on {
    background: var(--rv-accent);
    border-color: var(--rv-accent);
    color: var(--rv-on-accent);
    font-weight: 600;
  }
  /* 1.51.0: Agrupar por, no padrão da família (o dos Consumíveis do InventarIA): o título pequeno que fecha o bloco (fechado,
     o escolhido ao lado), as escolhas numa barra só, do mesmo tamanho; cada grupo com o ícone, o nome e quantos */
  /* 1.52.0 (PADROES.md, "O alto das listas"): o Filtros e o Agrupar por, uma linha cada, iguais nos apps: 40 px, o ícone de
     18 px na cor do app, o nome em 15 px, peso 500, na cor do texto; fechado, o escolhido em cinza; a seta no fim. Um embaixo
     do outro, sem vão; o conteúdo aberto logo abaixo e 8 px até a linha seguinte */
  /* 1.66.0 (o dono: "colocar os filtros e o agrupar por dentro de algum card para ficar com as bordas padrões dos apps"):
     os dois num cartão só, o .panel (o fundo, a borda, os cantos e o respiro de dentro dele), com o que mostram abertos */
  .panel.alto-lista {
    margin: 0 0 18px;
  }
  .agrupar {
    display: grid;
    gap: 4px;
    margin: 0;
  }
  .agrupar:not(.fechado) {
    margin-bottom: 8px;
  }
  .agrupar.fechado {
    gap: 0;
  }
  .agrupar-l,
  .filters-label {
    display: flex;
    align-items: center;
    gap: 8px;
    width: 100%;
    min-height: 40px;
    margin: 0;
    padding: 0 2px;
    border: 0;
    background: none;
    color: var(--rv-text);
    font: inherit;
    font-size: 15px;
    font-weight: 500;
    text-align: left;
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
  }
  .agrupar-l > .lbl-ic,
  .filters-label > .lbl-ic {
    width: 18px;
    height: 18px;
    color: var(--rv-accent-ink);
  }
  .agrupar-l > .seta {
    width: 18px;
    height: 18px;
    margin-left: auto;
    color: var(--rv-muted);
    transition: transform 0.2s;
  }
  .agrupar.fechado > .agrupar-l > .seta {
    transform: rotate(-90deg);
  }
  .agrupar-l > .agrupar-val,
  .filters-label > .filters-val {
    min-width: 0;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
    color: var(--rv-muted);
    font-weight: 500;
  }
  .alto-lista > .filtros {
    margin: 4px 0 8px;
  }
  .alto-lista > .filtros > .chip-row.who-filter,
  .alto-lista > .filtros > .chip-row.cat-filter {
    margin-top: 0;
    margin-bottom: 8px;
  }
  .alto-lista > .filtros > :last-child {
    margin-bottom: 0;
  }
  .seg.agrupar-seg {
    display: grid;
    grid-template-columns: repeat(var(--n, 3), minmax(0, 1fr));
  }
  .seg.agrupar-seg button {
    min-width: 0;
    min-height: 42px;
    /* 1.66.0: dentro do cartão, «De quem é» ainda cabe com 390 px */
    padding-inline: 4px;
  }
  .seg.agrupar-seg button > span {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  /* 1.85.0 (o dono: "organizar melhor essas sub opções"): no celular, quatro escolhas ou mais em duas por linha, com o ícone e o
     nome inteiro («Categoria» e «De quem é» não cabiam em quatro colunas) */
  @media (max-width: 440px) {
    .seg.agrupar-seg[style*="--n:4"],
    .seg.agrupar-seg[style*="--n:5"],
    .seg.agrupar-seg[style*="--n:6"] {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
    .seg.agrupar-seg[style*="--n:4"] button,
    .seg.agrupar-seg[style*="--n:5"] button,
    .seg.agrupar-seg[style*="--n:6"] button {
      min-height: 50px;
    }
  }
  @media (max-width: 380px) {
    .seg.agrupar-seg:not([style*="--n:4"]):not([style*="--n:5"]):not([style*="--n:6"]) button .i {
      display: none;
    }
  }
  .shelf-grp > .grp-h {
    display: flex;
    align-items: center;
    gap: 12px;
    width: 100%;
    margin: 4px 0 12px;
    padding: 0 2px;
    border: 0;
    background: none;
    color: var(--rv-text);
    font: inherit;
    text-align: left;
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
  }
  .shelf-grp > .grp-h .tile {
    width: 36px;
    height: 36px;
    border-radius: 11px;
    flex: none;
  }
  .shelf-grp > .grp-h:not([style*="--c"]) .tile {
    background: var(--rv-accent-soft);
    color: var(--rv-accent-ink);
  }
  .shelf-grp > .grp-h .tile .i {
    width: 19px;
    height: 19px;
  }
  .shelf-grp > .grp-h b {
    flex: 1;
    min-width: 0;
    font-family: var(--rv-display);
    font-size: 20px;
    font-weight: 600;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  /* 1.72.0 (o dono: "seu dia deixa na mesma fonte e tamanho do de cima"): o título do Seu dia como o dos grupos de Blocos
     (Manhã, Tarde, Noite): a fonte condensada em 20 px, peso 600 */
  .panel.seu-dia > .mais-head h2 {
    font-size: 20px;
    font-weight: 600;
    letter-spacing: normal;
  }
  .shelf-grp > .grp-h .grp-n {
    flex: none;
    color: var(--rv-muted);
    font-size: 14px;
  }
  .shelf-grp > .grp-h > .seta {
    flex: none;
    width: 20px;
    height: 20px;
    color: var(--rv-muted);
    transition: transform 0.2s;
  }
  .shelf-grp.shut > .grp-h > .seta {
    transform: rotate(-90deg);
  }
  .shelf-grp.shut > .grp-h {
    margin-bottom: 14px;
  }
  /* 1.66.0 (o dono, com o print de um grupo de Blocos: "deve estar tudo dentro de um card para não ficar solto assim, igual
     o app resolvia"): cada grupo é um cartão, como o .panel (o fundo, a borda, os cantos), com o título dentro e a linha fina
     embaixo dele quando aberto; em lista, as linhas ficam no mesmo cartão (sem um cartão dentro do outro) */
  .shelf-grp {
    background: var(--rv-surface);
    border: 1px solid var(--rv-line);
    border-radius: 22px;
    padding: 0 18px 18px;
    margin-bottom: 18px;
  }
  .shelf-grp > .grp-h {
    margin: 0;
    padding: 12px 2px;
  }
  .shelf-grp:not(.shut) > .grp-h {
    border-bottom: 1px solid var(--rv-line);
    margin-bottom: 16px;
  }
  .shelf-grp.shut {
    padding-bottom: 0;
  }
  .shelf-grp.shut > .grp-h {
    margin-bottom: 0;
  }
  .shelf-grp > .panel.shelf-list {
    margin: -16px 0 -18px;
    padding: 0;
    background: none;
    border: 0;
    border-radius: 0;
  }
  .switch {
    position: relative;
    width: 50px;
    height: 30px;
    flex: none;
  }
  .switch input {
    position: absolute;
    inset: 0;
    opacity: 0;
    margin: 0;
    cursor: pointer;
    z-index: 1;
  }
  .switch .track {
    position: absolute;
    inset: 0;
    border-radius: 15px;
    background: var(--rv-line-strong);
    transition: background 0.18s;
  }
  .switch .track::after {
    content: "";
    position: absolute;
    top: 3px;
    left: 3px;
    width: 24px;
    height: 24px;
    border-radius: 50%;
    background: #fff;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
    transition: transform 0.2s cubic-bezier(0.3, 1.4, 0.5, 1);
  }
  .switch input:checked + .track {
    background: var(--rv-accent);
  }
  .switch input:checked + .track::after {
    transform: translateX(20px);
  }
  .switch input:focus-visible + .track {
    outline: 2px solid var(--rv-accent-ink);
    outline-offset: 2px;
  }
  .swatches {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
  }
  .sw {
    width: 38px;
    height: 38px;
    border-radius: 50%;
    background: var(--c);
    display: grid;
    place-items: center;
    color: var(--rv-on-accent);
    box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.08);
    transition: transform 0.12s;
  }
  .sw.on {
    box-shadow: 0 0 0 3px var(--rv-surface), 0 0 0 5px var(--c);
  }
  .sw .i {
    width: 19px;
    height: 19px;
    stroke-width: 3;
  }
  .icon-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(46px, 1fr));
    gap: 8px;
  }
  .ig {
    aspect-ratio: 1;
    border-radius: 13px;
    display: grid;
    place-items: center;
    color: var(--rv-muted);
    background: var(--rv-surface-2);
  }
  .ig.on {
    background: var(--cs);
    color: var(--ci);
    box-shadow: inset 0 0 0 2px var(--c);
  }
  .foot {
    text-align: center;
    color: var(--rv-faint);
    font-size: 13px;
    margin: 26px 0 8px;
    line-height: 1.6;
  }
  .foot b {
    font-family: var(--rv-display);
    font-size: 19px;
    color: var(--rv-muted);
    letter-spacing: 0.3px;
    font-weight: 600;
  }

  /* ---------- bottom nav ---------- */
  nav {
    position: relative;
    flex: none;
    background: var(--rv-nav);
    border-top: 1px solid var(--rv-line);
    padding-bottom: env(safe-area-inset-bottom, 0px);
  }
  nav .tabs {
    max-width: 600px;
    margin: 0 auto;
    height: var(--rv-nav-h);
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    align-items: center;
  }
  .tab {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
    font-size: 12px;
    font-weight: 500;
    color: var(--rv-muted);
    padding: 8px 0;
    position: relative;
  }
  .tab .i {
    width: 23px;
    height: 23px;
  }
  .tab.on {
    color: var(--rv-text);
    font-weight: 600;
  }
  .tab.on .i {
    color: var(--rv-accent-ink);
  }
  .tab .badge {
    position: absolute;
    top: 0;
    left: calc(50% + 5px);
    min-width: 22px;
    height: 20px;
    padding: 0 6px;
    border-radius: 11px;
    background: var(--rv-late);
    color: #fff;
    font-family: var(--rv-display);
    font-size: 13px;
    font-weight: 600;
    line-height: 1;
    font-variant-numeric: tabular-nums;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 0 0 2px var(--rv-nav);
    box-sizing: border-box;
  }
  /* Adicionar: only the + (1.21.0, every app of the family): the button stands out already, no text under it */
  .tab.fab {
    color: var(--rv-text);
    font-weight: 600;
    justify-content: center;
  }
  .tab.fab .pill {
    width: 62px;
    height: 44px;
    border-radius: 15px;
    background: var(--rv-accent);
    color: var(--rv-on-accent);
    display: grid;
    place-items: center;
    transition: transform 0.12s;
  }
  .tab.fab:active .pill {
    transform: scale(0.92);
  }
  .tab.fab .pill .i {
    width: 24px;
    height: 24px;
    stroke-width: 2.4;
  }

  /* ---------- 1.35.0: computador (1000 px ou mais, fora da Tela cheia): a barra lateral dos outros apps (a mesma do
     CronologIA e do ResolvIA) no lugar da barra de baixo ---------- */
  .side {
    display: none;
  }
  .side-brand {
    font-family: var(--rv-display);
    font-size: 25px;
    font-weight: 700;
    line-height: 1;
    padding: 4px 10px 18px;
    color: var(--rv-text);
  }
  .side-brand span {
    color: var(--rv-accent-ink);
  }
  /* o ícone e o nome do app são um botão que leva ao Agora */
  button.marca {
    background: none;
    border: 0;
    cursor: pointer;
    text-align: left;
    -webkit-tap-highlight-color: transparent;
  }
  button.brand.marca {
    padding: 0;
  }
  button.side-brand.marca {
    display: block;
  }
  .app-ic {
    display: inline-block;
    width: 1.15em;
    height: 1.15em;
    margin-right: 0.28em;
    vertical-align: -0.2em;
    color: var(--rv-text);
    overflow: visible;
  }
  /* .side: the .btn of the app grows (flex: 1) */
  .side .side-add {
    flex: none;
    width: 100%;
    height: 50px;
    min-height: 50px;
    margin: 0 0 14px;
  }
  .side-nav,
  .side-lists {
    display: grid;
    gap: 2px;
  }
  .side-link,
  .side-list {
    display: flex;
    align-items: center;
    gap: 12px;
    width: 100%;
    min-height: 40px;
    padding: 8px 10px;
    border-radius: 10px;
    text-align: left;
    color: var(--rv-text);
    font-weight: 500;
  }
  .side-link .i {
    width: 20px;
    height: 20px;
    flex: none;
    color: var(--rv-muted);
  }
  .side-link:hover,
  .side-list:hover {
    background: var(--rv-surface-2);
  }
  .side-link[aria-current="page"],
  .side-list[aria-current="page"] {
    background: var(--rv-surface);
    box-shadow: inset 3px 0 0 var(--rv-accent);
    font-weight: 600;
  }
  .side-link[aria-current="page"] .i {
    color: var(--rv-accent-ink);
  }
  .side-h {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    padding: 22px 10px 8px;
  }
  .side-h span {
    font-family: var(--rv-display);
    font-size: 17px;
    font-weight: 600;
    color: var(--rv-text);
  }
  .side-h small {
    font-size: 13px;
    color: var(--rv-muted);
  }
  .side-list {
    min-height: 38px;
    padding: 5px 10px;
    font-weight: 400;
  }
  .side-tile {
    width: 26px;
    height: 26px;
    border-radius: 8px;
    display: grid;
    place-items: center;
    flex: none;
    background: var(--cs);
    color: var(--ci);
  }
  .side-tile .i {
    width: 15px;
    height: 15px;
  }
  .sl-name {
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .sl-num {
    font-family: var(--rv-display);
    font-size: 15px;
    font-weight: 500;
    color: var(--rv-muted);
    font-variant-numeric: tabular-nums;
  }
  .side-foot {
    margin-top: auto;
    padding: 18px 10px 0;
    font-size: 13px;
    color: var(--rv-faint);
  }
  @media (min-width: 1000px) {
    :host(:not([full])) .app {
      position: relative;
      padding-left: var(--rv-side-w);
    }
    :host(:not([full])) .side {
      position: absolute;
      inset: 0 auto 0 0;
      width: var(--rv-side-w);
      display: flex;
      flex-direction: column;
      gap: 2px;
      padding: 22px 14px 18px;
      overflow-y: auto;
      border-right: 1px solid var(--rv-line);
      background: var(--rv-bg);
    }
    /* a barra de baixo sai (a de escrever fica) */
    :host(:not([full])) nav:not(.write) {
      display: none;
    }
    /* 1.70.0 (o dono: "no memoria aumentar para ele caber mais em telas maiores nas laterais, deixa da mesma largura do
       resolvia"): a tela com 1040 px, como a do ResolvIA no computador (era 880) */
    /* 1.79.0 (o dono: "quero que a tela inteira se adeque a tela do notebook, igual o correria faz"; "os outros ficam presos e sobram os lados"): a tela na largura toda, ao lado da barra lateral, como a Conversa do CorrerIA */
    :host(:not([full])) .page {
      max-width: none;
      padding: 30px 40px 56px;
    }
    :host(:not([full])) .page:has(.pad.spread) {
      max-width: none;
    }
    /* 1.70.1 (o dono: "no memoria em telas grandes também quebrar em 2 colunas"; no ResolvIA, o modelo: "o que é duas
       colunas é os itens dentro de cada lista" e "deixa sem as linhas, fica mais bonito"): cada grupo de Blocos (em Lista)
       e do Buscar na largura toda, com os blocos dele em duas colunas, na ordem de sempre (uma linha e depois a outra), sem
       as linhas entre eles; um bloco sozinho fica na coluna da esquerda. As capas ficam na grade delas */
    :host(:not([full])) .shelf-grp > .panel.shelf-list {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      column-gap: 28px;
      align-content: start;
    }
    :host(:not([full])) .shelf-grp > .panel.shelf-list > .row,
    :host(:not([full])) .shelf-grp > .panel.shelf-list > .bl-linha {
      min-width: 0;
      border-top: 0;
    }
    :host(:not([full])) .shelf-grp > .panel.shelf-list > .bl-linha > .row {
      border-top: 0;
    }
    /* o nome do app já está na barra lateral: no alto, o "Olá, Ana" */
    :host(:not([full])) .eyebrow .brand,
    :host(:not([full])) .eyebrow .sep {
      display: none;
    }
    /* fora do Home Assistant: o nome já está na barra lateral */
    :host(:not([full])) .topbar {
      display: none;
    }
    /* as janelas de baixo viram uma janela no meio da tela */
    :host(:not([full])) .sheet {
      left: var(--rv-side-w);
      top: 0;
      bottom: 0;
      height: fit-content;
      max-height: 86%;
      margin: auto;
      border-radius: 24px;
      padding-bottom: 22px;
      animation-name: rv-win;
    }
    :host(:not([full])) .sheet .grab {
      display: none;
    }
    :host(:not([full])) .toast,
    :host(:not([full])) .toast.has-sheet {
      left: calc(50% + var(--rv-side-w) / 2);
      bottom: 24px;
    }
  }
  @keyframes rv-win {
    from {
      opacity: 0;
      transform: translateY(14px) scale(0.98);
    }
  }

  /* ---------- sheet ---------- */
  .scrim {
    position: fixed;
    inset: 0;
    background: var(--rv-scrim);
    z-index: 20;
    animation: rv-fade 0.2s ease both;
  }
  @keyframes rv-fade {
    from {
      opacity: 0;
    }
  }
  .sheet {
    position: fixed;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 21;
    max-width: 640px;
    margin: 0 auto;
    max-height: 90%;
    overflow-y: auto;
    overscroll-behavior: contain;
    background: var(--rv-surface);
    border-radius: 28px 28px 0 0;
    padding: 10px 20px calc(22px + env(safe-area-inset-bottom, 0px));
    box-shadow: var(--rv-shadow);
    animation: rv-up 0.3s cubic-bezier(0.2, 0.9, 0.25, 1) both;
  }
  @keyframes rv-up {
    from {
      transform: translateY(100%);
    }
  }
  .grab {
    width: 42px;
    height: 5px;
    border-radius: 3px;
    background: var(--rv-line-strong);
    margin: 0 auto 12px;
  }
  .sheet-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    margin-bottom: 14px;
  }
  .sheet-head h3 {
    font-size: 22px;
    font-weight: 600;
    line-height: 1.15;
  }
  .sheet-head .icon-btn {
    width: 42px;
    height: 42px;
    margin-right: -8px;
    color: var(--rv-muted);
  }
  .field {
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin-bottom: 18px;
  }
  /* 1.41.0: os campos de escolhas de uma janela fecham e abrem num toque no título (a seta no fim), como no ResolvIA */
  .sheet .field.dobravel > .flabel {
    display: flex;
    align-items: center;
    gap: 8px;
    cursor: pointer;
    user-select: none;
    -webkit-tap-highlight-color: transparent;
  }
  .sheet .field.dobravel > .flabel::after {
    content: "";
    flex: none;
    width: 18px;
    height: 18px;
    margin-left: auto;
    background: var(--rv-muted);
    -webkit-mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E") center / 18px no-repeat;
    mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E") center / 18px no-repeat;
    transition: transform 0.2s;
  }
  .sheet .field.dobravel.shut > .flabel::after {
    transform: rotate(-90deg);
  }
  /* 1.49.0: closed, what is chosen comes after the title, in one line (campovalor.js: data-val) */
  .sheet .field.dobravel > .flabel::after {
    order: 2;
  }
  .sheet .field.dobravel.shut > .flabel[data-val]::before {
    content: "· " attr(data-val);
    order: 1;
    flex: 0 1 auto;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    color: var(--rv-muted);
    font-weight: 500;
  }
  .sheet .field.dobravel.shut > :not(.flabel) {
    display: none !important;
  }
  .sheet .field.dobravel > .flabel:focus-visible {
    outline: 2px solid var(--rv-accent);
    outline-offset: 2px;
    border-radius: 8px;
  }
  .field > .flabel {
    font-size: 14px;
    font-weight: 500;
    letter-spacing: 0;
    text-transform: none;
    color: var(--rv-text-2);
  }
  .field textarea,
  .field input[type="text"],
  .field input[type="url"],
  .field input[type="time"] {
    width: 100%;
    border: 1.5px solid var(--rv-line-strong);
    background: var(--rv-bg);
    border-radius: 14px;
    padding: 12px 14px;
    font-size: 16px;
    outline: 0;
    resize: none;
    line-height: 1.4;
  }
  /* 1.22.0: a text of one line that can be long (a link, its name) shows all of it, growing with the text */
  .field textarea.grow {
    field-sizing: content;
    min-height: 50px;
    max-height: 40vh;
  }
  .field textarea:focus,
  .field input:focus {
    border-color: var(--rv-accent);
  }
  /* 1.72.0 (o PADROES.md, «Campo obrigatório»; o dono: "campos obrigatórios deve ter talvez uma borda diferente"): o
     campo que o Salvar recusa vazio (o nome de uma categoria) tem a borda na cor do app, com a mesma espessura; recusado
     (aria-invalid), a borda vermelha, a do Apagar, até a pessoa escrever */
  .field textarea[aria-required="true"],
  .field input[aria-required="true"] {
    border-color: color-mix(in srgb, var(--rv-accent) 55%, var(--rv-line-strong));
  }
  .field textarea[aria-required="true"]:focus,
  .field input[aria-required="true"]:focus {
    border-color: var(--rv-accent);
  }
  .field textarea[aria-invalid="true"],
  .field input[aria-invalid="true"],
  .field textarea[aria-invalid="true"]:focus,
  .field input[aria-invalid="true"]:focus {
    border-color: var(--rv-late);
  }
  .field .time-row {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-top: 4px;
  }
  .field .time-row input {
    width: auto;
    padding: 9px 12px;
    font-size: 16px;
  }
  .field .time-row .tl {
    color: var(--rv-muted);
    font-weight: 500;
    font-size: 14px;
  }
  .sheet-actions {
    display: flex;
    gap: 10px;
    margin-top: 8px;
  }
  .btn {
    flex: 1;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    min-height: 48px;
    /* the same border on every button, so two side by side come out the same width */
    border: 1.5px solid transparent;
    border-radius: 15px;
    font-weight: 500;
    font-size: 15px;
    padding: 0 18px;
    transition: transform 0.12s;
  }
  .btn:active {
    transform: scale(0.97);
  }
  /* PADROES.md (o dono: "os botões de adicionar/salvar devem ficar com outra cor, verde talvez… um verde padrão que não tenha nas cores dos temas"): a ação principal em verde, as escolhas na cor do app */
  .btn.primary {
    background: var(--acao, #1e8e3e);
    color: #fff;
    font-weight: 600;
  }
  /* PADROES.md (o dono: "Em todas as telas de configurações, algum atalho para expandir e retrair TUDO"): o Abrir tudo e o
     Fechar tudo (o dobrartudo.js), na cor do app, sem caixa, à direita */
  .dobrar-tudo {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    min-height: 40px;
    padding: 0 2px;
    background: none;
    border: 0;
    color: var(--rv-accent-ink);
    font: inherit;
    font-size: 15px;
    font-weight: 600;
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
  }
  .dobrar-tudo[hidden] {
    display: none;
  }
  /* PADROES.md (o dono: "não deixa ele avulso, coloca uma linha e na direita coloca a opção"): sem a busca ao lado, no fim
     de uma linha fina; escondido o botão, a linha some junto */
  .dobrar-linha {
    display: flex;
    align-items: center;
    gap: 12px;
    margin: 0 0 10px;
  }
  .dobrar-linha::before {
    content: "";
    flex: 1;
    height: 1px;
    background: var(--rv-line);
  }
  .dobrar-linha:has(> .dobrar-tudo[hidden]) {
    display: none;
  }
  /* 1.65.0: nas janelas, logo depois do título (o dobrartudo.js põe) */
  .sheet .dobrar-linha.dt-janela {
    margin: -6px 0 8px;
  }
  /* PADROES.md (o dono: "Botões de novo/adicionar xxxxx deve ter uma cor fixa entre os apps, pode ser cor laranja que não
     temos em nossos temas"): o Nova <coisa> e o Adicionar <coisa> das telas em laranja, #d9480f, fora da paleta */
  .btn.nova {
    background: var(--nova, #d9480f);
    border-color: transparent;
    color: #fff;
    font-weight: 600;
  }
  .btn.outline {
    border: 1.5px solid var(--rv-line-strong);
  }
  /* PADROES.md: Apagar sempre em vermelho, o contorno e o texto */
  .btn.danger {
    flex: none;
    color: var(--rv-late);
    border: 1.5px solid color-mix(in srgb, var(--rv-late) 55%, transparent);
  }
  .menu-row {
    display: flex;
    align-items: center;
    gap: 14px;
    width: 100%;
    padding: 13px 4px;
    font-size: 16px;
    font-weight: 500;
    text-align: left;
    border-top: 1px solid var(--rv-line);
  }
  .menu-row:first-of-type {
    border-top: 0;
  }
  .menu-row .i {
    color: var(--rv-muted);
  }
  .menu-row.danger,
  .menu-row.danger .i {
    color: var(--rv-late);
  }
  .menu-row .sub {
    margin-left: auto;
    color: var(--rv-muted);
    font-weight: 400;
    font-size: 14px;
  }
  .preview-tile {
    display: flex;
    align-items: center;
    gap: 14px;
    padding: 14px;
    border-radius: 18px;
    background: var(--rv-bg);
    margin-bottom: 18px;
  }
  .preview-tile .lc-title {
    font-size: 17px;
  }
  .confirm-text {
    color: var(--rv-text-2);
    font-size: 16px;
    line-height: 1.5;
    margin: -4px 0 20px;
  }

  /* ---------- import ---------- */
  .imp-btn {
    width: 42px;
    height: 42px;
    border-radius: 13px;
    display: grid;
    place-items: center;
    flex: none;
    color: var(--rv-accent-ink);
    background: var(--rv-accent-soft);
  }
  .imp-btn .i {
    width: 20px;
    height: 20px;
  }
  .imp-strip {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 8px;
    margin: -4px 0 18px;
  }
  .imp-strip button {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
    padding: 11px 6px;
    border-radius: 14px;
    background: var(--rv-surface-2);
    font-size: 13px;
    font-weight: 500;
    color: var(--rv-text-2);
  }
  .imp-strip span {
    text-wrap: balance;
    text-align: center;
    line-height: 1.3;
  }
  .imp-strip .i {
    width: 21px;
    height: 21px;
    color: var(--rv-accent-ink);
  }
  .imp-options {
    display: flex;
    flex-direction: column;
    gap: 10px;
    margin-bottom: 14px;
  }
  .imp-opt {
    display: flex;
    align-items: center;
    gap: 13px;
    padding: 13px 14px;
    border-radius: 16px;
    border: 1.5px solid var(--rv-line-strong);
    text-align: left;
  }
  .imp-opt:disabled {
    opacity: 0.45;
  }
  .imp-opt > .i {
    color: var(--rv-faint);
    width: 18px;
    height: 18px;
  }
  .imp-ic {
    width: 42px;
    height: 42px;
    border-radius: 13px;
    display: grid;
    place-items: center;
    background: var(--rv-accent-soft);
    color: var(--rv-accent-ink);
    flex: none;
  }
  .imp-ic .i {
    width: 21px;
    height: 21px;
  }
  .imp-tx {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
  .imp-tx b {
    font-size: 16px;
    font-weight: 600;
  }
  .imp-tx small {
    font-size: 13px;
    color: var(--rv-muted);
  }
  .imp-error {
    display: flex;
    gap: 9px;
    align-items: flex-start;
    padding: 11px 13px;
    border-radius: 13px;
    background: var(--rv-late-soft);
    color: var(--rv-late);
    font-size: 13px;
    line-height: 1.45;
    margin-bottom: 14px;
  }
  .imp-error.soft {
    background: var(--rv-surface-2);
    color: var(--rv-text-2);
  }
  .imp-error .i {
    width: 17px;
    height: 17px;
    margin-top: 1px;
    flex: none;
  }
  .imp-error.soft .i {
    color: var(--rv-accent-ink);
  }
  .thumbs {
    display: flex;
    gap: 8px;
    overflow-x: auto;
    margin: -2px 0 14px;
    padding-bottom: 2px;
  }
  .thumbs img {
    width: 64px;
    height: 64px;
    object-fit: cover;
    border-radius: 12px;
    flex: none;
    border: 1px solid var(--rv-line);
  }
  /* 1.26.0: o PDF lido (Escolher fotos ou PDF) */
  .thumbs .thumb-pdf {
    width: 64px;
    height: 64px;
    border-radius: 12px;
    flex: none;
    display: grid;
    place-items: center;
    border: 1px solid var(--rv-line);
    color: var(--rv-accent-ink, var(--rv-accent));
  }
  .imp-loading {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 12px;
    padding: 26px 0 30px;
    color: var(--rv-muted);
    font-weight: 500;
    font-size: 15px;
  }
  .spin {
    color: var(--rv-accent-ink);
    animation: rv-spin 0.9s linear infinite;
  }
  .spin .i {
    width: 34px;
    height: 34px;
  }
  @keyframes rv-spin {
    to {
      transform: rotate(360deg);
    }
  }
  .imp-list {
    border: 1px solid var(--rv-line);
    border-radius: 16px;
    padding: 4px 6px 10px 12px;
    margin-bottom: 18px;
  }
  .imp-row {
    display: flex;
    align-items: center;
    gap: 10px;
    border-bottom: 1px solid var(--rv-line);
    padding: 4px 0;
  }
  .imp-row .check {
    width: 22px;
    height: 22px;
    border-radius: 7px;
    margin: 0;
  }
  .imp-row .check .i {
    width: 14px;
    height: 14px;
  }
  .imp-row input {
    flex: 1;
    min-width: 0;
    border: 0;
    outline: 0;
    background: none;
    font-size: 16px;
    padding: 10px 0;
  }
  .imp-row.off input {
    color: var(--rv-faint);
    text-decoration: line-through;
  }
  .icon-btn.mini {
    width: 36px;
    height: 36px;
    color: var(--rv-faint);
  }
  .icon-btn.mini .i {
    width: 18px;
    height: 18px;
  }
  .imp-list .add-row {
    margin-top: 10px;
  }
  .sheet-note {
    color: var(--rv-muted);
    font-size: 13px;
    line-height: 1.5;
    margin: 12px 2px 0;
  }
  .sheet-note.top {
    margin: -6px 2px 14px;
  }
  .sheet-head .back {
    width: 40px;
    height: 40px;
    margin-left: -10px;
    margin-right: -6px;
    color: var(--rv-text);
  }
  .sheet-head h3 {
    flex: 1;
  }
  .btn:disabled {
    opacity: 0.5;
  }

  /* ---------- page header (same values as EconomIA / InventarIA) ---------- */
  .brand-head {
    margin: 2px 2px 18px;
  }
  .eyebrow {
    margin: 0;
    font-size: 12px;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--rv-muted);
    font-weight: 600;
  }
  .brand {
    font-family: var(--rv-display);
    font-size: 21px;
    font-weight: 600;
    letter-spacing: 0;
    text-transform: none;
    color: var(--rv-text);
  }
  .brand span {
    color: var(--rv-accent-ink);
  }
  .page-title {
    font-family: var(--rv-display);
    font-size: clamp(34px, 8vw, 46px);
    font-weight: 700;
    line-height: 1.02;
    margin: 4px 0 0;
    text-wrap: balance;
  }
  .status {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 4px 10px;
    margin: 12px 0 0;
    color: var(--rv-muted);
    font-size: 14px;
  }
  .status .dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    flex: none;
    background: var(--rv-accent);
    box-shadow: 0 0 0 3px var(--rv-accent-soft);
  }
  .status .dot.late {
    background: var(--rv-late);
    box-shadow: 0 0 0 3px var(--rv-late-soft);
  }
  .status .dot.off {
    background: var(--rv-faint);
    box-shadow: 0 0 0 3px rgba(127, 127, 127, 0.18);
  }
  /* a screen of Mais (Sobre): "‹ Mais" above the title, back to Mais */
  .uplink {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    min-height: 36px;
    margin: 12px 0 0 -6px;
    padding: 6px 10px 6px 4px;
    border-radius: 10px;
    color: var(--rv-text-2);
    font-weight: 500;
  }
  .uplink .i {
    width: 18px;
    height: 18px;
  }
  .uplink:active {
    background: var(--rv-surface-2);
  }
  /* the last row of Mais (Sobre): opens its screen */
  .go-row .chev {
    width: 20px;
    height: 20px;
    color: var(--rv-muted);
  }
  .go-row:active {
    opacity: 0.7;
  }
  /* section headings of Sobre (the same as the other apps): icon in a soft square + big title */
  .mais-head {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 16px 0 10px;
  }
  .mais-head h2 {
    margin: 0;
    font-family: var(--rv-display);
    font-size: 23px;
    font-weight: 700;
    line-height: 1.1;
    letter-spacing: 0.005em;
    color: var(--rv-text);
  }
  .mais-ic {
    display: grid;
    place-items: center;
    flex: none;
    width: 38px;
    height: 38px;
    border-radius: 11px;
    background: var(--rv-accent-soft);
    color: var(--rv-accent-ink);
  }
  .mais-ic .i {
    width: 21px;
    height: 21px;
    stroke-width: 1.9;
  }

  .mais-head + .panel-lead {
    margin-top: 0;
  }
  .panel > .panel-lead:last-child {
    margin-bottom: 18px;
  }
  /* a site named in a text opens it (1.40.2) */
  a.site {
    color: var(--accent);
    font-weight: 600;
  }
  .sec-actions {
    padding-bottom: 16px;
  }
  /* Mais: the menu (Configurações, Sobre), like the other apps */
  .more-menu ul {
    list-style: none;
    margin: 0;
    padding: 0;
  }
  .more-row {
    display: flex;
    align-items: center;
    gap: 14px;
    width: 100%;
    min-height: 76px;
    padding: 12px 0;
    border-top: 1px solid var(--rv-line);
    text-align: left;
  }
  .more-menu li:first-child .more-row {
    border-top: 0;
  }
  .more-row .mb {
    flex: 1;
    min-width: 0;
    display: grid;
    gap: 2px;
  }
  .more-row b {
    font-size: 17px;
    font-weight: 600;
    line-height: 1.25;
  }
  .more-row .mb span {
    color: var(--rv-muted);
    font-size: 14px;
    line-height: 1.35;
  }
  .more-row .chev {
    width: 20px;
    height: 20px;
    color: var(--rv-muted);
  }
  .more-row:active {
    opacity: 0.7;
  }
  /* Mais › Configurações: tabs at the top (the same as the other apps) */
  .seg.compact button {
    font-size: 14px;
    gap: 5px;
  }
  .seg.compact .i {
    width: 16px;
    height: 16px;
  }
  .more-tabs {
    position: sticky;
    top: 0;
    z-index: 4;
    margin: 0 0 18px;
    box-shadow: 0 0 0 6px var(--rv-bg);
    overflow-x: auto;
    scrollbar-width: none;
    overscroll-behavior-x: contain;
  }
  .more-tabs::-webkit-scrollbar {
    display: none;
  }
  .more-tabs button {
    flex: 1 0 auto;
    padding-left: 6px;
    padding-right: 6px;
    white-space: nowrap;
  }
  /* the icons only where there is room for them */
  @media (max-width: 600px) {
    .more-tabs .i {
      display: none;
    }
  }
  /* phones: smaller so the four fit (below ~340 px the bar scrolls sideways) */
  @media (max-width: 440px) {
    .more-tabs {
      gap: 1px;
    }
    .more-tabs button {
      font-size: 13px;
      padding-left: 4px;
      padding-right: 4px;
    }
  }
  /* Dados: one line per file, what it is and its button; every button the same width */
  .opts {
    list-style: none;
    margin: 0 0 6px;
    padding: 0;
    border-top: 1px solid var(--rv-line);
  }
  .opts > li {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 14px;
    padding: 14px 0;
    border-bottom: 1px solid var(--rv-line);
  }
  .opts > li:last-child {
    border-bottom: 0;
  }
  .opts .ot {
    flex: 1;
    min-width: min(100%, 13em);
  }
  .opts .ot b {
    display: block;
    font-weight: 600;
    font-size: 15px;
  }
  /* 1.53.1: o formato do Exportar com o ícone pequeno antes do nome, e a frase embaixo dele */
  .opts .ot b:has(> .lbl-ic) {
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .opts .ot:has(> b > .lbl-ic) > span {
    padding-left: 26px;
  }
  .opts .ot span {
    display: block;
    margin-top: 2px;
    font-size: 13.5px;
    line-height: 1.4;
    color: var(--rv-muted);
  }
  /* Dados: the buttons of the family (the GerencIA is the model): the width of the card on the phone (250 px from
     1000 px on), the same height, the icon beside the text; Criar backup full, the others with a border, Apagar tudo red */
  .opts .btn,
  #dados .opts .btn,
  #dados .sec-actions .btn {
    flex: 1 1 100%;
    width: 100%;
    min-height: 50px;
    font-size: 15px;
    padding: 0 18px;
    justify-content: center;
    white-space: nowrap;
  }
  @media (min-width: 1000px) {
    .opts .btn,
    #dados .opts .btn,
    #dados .sec-actions .btn {
      flex: none;
      width: 280px;
    }
    #dados .sec-actions:not(.two) {
      display: flex;
      justify-content: flex-end;
    }
  }
  #dados .sec-actions .btn.danger {
    color: var(--rv-late);
    border-color: color-mix(in srgb, var(--rv-late) 55%, transparent);
  }
  /* 1.55.0: Criar backup and Ver backups side by side, the same size */
  #dados .sec-actions.two {
    display: grid;
    grid-template-columns: 1fr 1fr;
  }
  #dados .sec-actions.two .btn {
    width: auto;
    min-width: 0;
  }
  @media (min-width: 1000px) {
    #dados .sec-actions.two {
      grid-template-columns: 280px 280px;
      justify-content: end;
    }
  }
  .panel code {
    font-size: 13px;
    padding: 1px 5px;
    border-radius: 6px;
    background: var(--rv-line);
  }

  /* Blocos: the categories (the chosen one is kept on this device); 1.62.4 (o dono: "se tem muitos ele se perde… o
     certo é ele descer para uma nova linha"): the buttons go down to new lines, nothing scrolls sideways */
  .chip-row.cat-filter,
  .chip-row.who-filter {
    flex-wrap: wrap;
    overflow: visible;
    margin: -4px 0 16px;
    padding: 2px 0;
  }
  /* Blocos de quem (1.10.0): above the categories */
  .chip-row.who-filter {
    margin-bottom: 10px;
  }
  .chip-row.who-filter .pick {
    flex: none;
  }
  /* De quem and the categories: every button the same size, 3 to a line (more go down to the next line); in a wide row,
     as many of at least 170 px as fit; a long name ends in «…» */
  .chip-row.who-filter,
  .chip-row.cat-filter {
    display: block;
    container-type: inline-size;
  }
  /* 1.86.1 (o dono: "deixar os botões atendendo a largura da tela, igual nos outros botoões ali"): a grade estica até a
     borda, sem vão no fim da linha, como o Agrupar por: com menos botões que colunas, só as colunas deles (o --c3 e o
     --c2, do colunas()); no cartão largo, auto-fit (as colunas vazias somem e os botões crescem) */
  .chip-track {
    display: grid;
    grid-template-columns: repeat(var(--c3, 3), minmax(0, 1fr));
    gap: 8px;
    width: 100%;
  }
  @container (min-width: 560px) {
    .chip-track {
      grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));
    }
  }
  /* 1.85.0 (o dono: "organizar melhor essas sub opções igual dos outros apps"): no celular, duas por linha, com o nome inteiro
     («Sem categoria» e «Todos» cortavam em três colunas) */
  @container (max-width: 380px) {
    .chip-track {
      grid-template-columns: repeat(var(--c2, 2), minmax(0, 1fr));
    }
  }
  .chip-track .pick {
    justify-content: center;
    min-width: 0;
    padding-inline: 10px;
  }
  .chip-track .pick > span:not(.dot) {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  /* Buscar: Incluir arquivados embaixo, com a largura toda (alinhado com o De quem) */
  .chip-row.search-opts .pick {
    flex: 1;
    justify-content: center;
  }
  .chip-row.who-filter .pick .i {
    width: 17px;
    height: 17px;
  }
  .chip-row.cat-filter .pick {
    flex: none;
  }
  /* Blocos › Arquivados (N): folded at the end of the shelf, like the inactive lists of the ResolvIA */
  /* Blocos: em blocos ou em lista (1.10.0), at the right of the count */
  .shelf-list {
    padding-top: 2px;
    padding-bottom: 2px;
  }
  .block-row .label,
  .block-row .hint {
    display: block;
  }
  .block-row .label {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .block-row .chev {
    width: 20px;
    height: 20px;
    flex: none;
    color: var(--rv-muted);
  }
  /* Buscar › os blocos e Selecionar (1.15.0), como no ResolvIA: X, quantos, Todos/Nenhum; embaixo, Alterar */
  .sel-head {
    display: flex;
    align-items: center;
    gap: 8px;
    min-height: 40px;
    margin: 2px 0 6px;
  }
  /* o PADROES.md, «Espaçamentos»: a linha da contagem, sem cartão, a 8 px do bloco de cima e do de baixo (os botões dela
     já têm o respiro); os blocos ficam a 18 px uns dos outros */
  .page > .sel-head {
    margin: -10px 0 8px;
  }
  .sel-head .sel-n {
    flex: 1;
    min-width: 0;
    color: var(--rv-muted);
    font-size: 15px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .sel-head.on .sel-n {
    color: var(--rv-text);
    font-size: 16px;
    font-weight: 600;
  }
  .sel-head .text-btn {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    min-height: 44px;
    padding: 0 6px;
  }
  .sel-head .text-btn .i {
    width: 18px;
    height: 18px;
  }
  .sel-head .icon-btn {
    margin-left: -8px;
  }
  /* 1.69.0: o Abrir tudo e o Fechar tudo dos grupos, colado à esquerda do Selecionar */
  .sel-head > .dobrar-tudo {
    flex: none;
    margin-right: 8px;
  }
  .search-blocks {
    margin-bottom: 16px;
  }
  .block-row.selr {
    margin: 0 -10px;
    padding-inline: 10px;
    width: calc(100% + 20px);
    border-radius: 14px;
  }
  .block-row.selr.on {
    background: var(--rv-accent-soft);
    border-top-color: transparent;
  }
  .block-row.selr.on + .block-row {
    border-top-color: transparent;
  }
  /* 1.73.2: a caixinha do Selecionar (1.77.0: na ponta esquerda da linha): vazia (a borda das linhas) e, marcada, cheia na cor do app com o ✓ */
  .block-row.selr .sel-mark {
    flex: none;
    display: grid;
    place-items: center;
    width: 24px;
    height: 24px;
    box-sizing: border-box;
    border-radius: 7px;
    border: 2px solid var(--rv-line-strong);
    color: transparent;
  }
  .block-row.selr .sel-mark .i {
    width: 15px;
    height: 15px;
    stroke-width: 3;
  }
  .block-row.selr.on .sel-mark {
    background: var(--mm-cor-app, var(--rv-accent));
    border-color: var(--mm-cor-app, var(--rv-accent));
    color: var(--rv-on-accent);
  }
  .sel-bar {
    position: sticky;
    bottom: 12px;
    z-index: 5;
    display: grid;
    margin-top: 12px;
  }
  .sel-bar .btn {
    width: 100%;
    box-shadow: var(--rv-shadow);
  }
  .sel-bar .btn:disabled {
    opacity: 1;
    background: var(--rv-surface-2);
    color: var(--rv-muted);
  }
  .block-row.add .tile {
    background: transparent;
    border: 1.5px dashed var(--rv-line-strong, var(--rv-line));
    color: var(--rv-muted);
  }
  .block-row.add .label {
    color: var(--rv-muted);
  }
  .block-row:active {
    opacity: 0.7;
  }
  .arch-panel {
    padding-top: 2px;
    padding-bottom: 2px;
  }
  .arch-head .tile.muted {
    background: color-mix(in srgb, var(--rv-muted) 16%, transparent);
    color: var(--rv-muted);
  }
  .arch-row .tile {
    background: var(--cs);
    color: var(--ci);
    opacity: 0.75;
  }
  .arch-head .label .count {
    display: inline-block;
    min-width: 1.6em;
    margin-left: 6px;
    padding: 0 7px;
    border-radius: 999px;
    background: color-mix(in srgb, var(--rv-muted) 16%, transparent);
    color: var(--rv-muted);
    font-size: 13px;
    font-weight: 600;
    text-align: center;
  }
  .arch-head .chev,
  .arch-row .chev {
    width: 20px;
    height: 20px;
    flex: none;
    color: var(--rv-muted);
    transition: transform 0.2s;
  }
  .arch-head:not(.open) .chev {
    transform: rotate(-90deg);
  }
  .arch-row .label,
  .arch-row .hint {
    display: block;
  }
  .arch-row .label {
    color: var(--rv-text-2);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .arch-row:active,
  .arch-head:active {
    opacity: 0.7;
  }
  /* the block's screen, archived: in place of "Abre sozinho" */
  .hint-card.arch-card {
    background: var(--rv-surface-2);
  }
  .hint-card.arch-card > span {
    flex: 1;
    min-width: 0;
  }
  .hint-card.arch-card > .i,
  .hint-card.arch-card > .arch-txt > .i {
    flex: none;
    color: var(--rv-muted);
  }
  /* 1.70.0: sem o botão dos ajustes no alto, o texto do arquivado abre o Ajustes do bloco (como o Abre sozinho) */
  .hint-card.arch-card > .arch-txt {
    flex: 1;
    min-width: 0;
    display: flex;
    align-items: center;
    gap: 12px;
    text-align: left;
    line-height: inherit;
    -webkit-tap-highlight-color: transparent;
  }
  /* 1.80.0: Ajustes do bloco › Opções: a chave Arquivar com a frase do que faz, no quadro recuado (como no ResolvIA) */
  .block-opts .opt-rows {
    margin: 4px 0 0 26px;
    padding: 0 12px;
    border: 1px solid var(--rv-line);
    border-radius: 14px;
  }
  .block-opts .opt-rows .row {
    padding: 8px 0;
    border: 0;
  }
  .block-opts .opt-rows .row + .row {
    border-top: 1px solid var(--rv-line);
  }
  .block-opts .opt-rows .row .label {
    font-size: 14px;
    font-weight: 500;
    color: var(--rv-text-2);
  }
  .block-opts .opt-rows .row .hint {
    white-space: normal;
  }
  /* the choices of a sheet (Categoria, De quem é, the periods, the blocks): a grid of buttons of the same size, like the
     other apps; a long name goes to a second line inside its button */
  .chip-row.grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 8em), 1fr));
    gap: 8px;
  }
  .chip-row.grid .pick {
    justify-content: center;
    min-height: 44px;
    padding: 8px 10px;
    min-width: 0;
    white-space: normal;
    text-align: center;
    line-height: 1.2;
  }
  .chip-row.grid .pick > span {
    overflow: visible;
    text-overflow: clip;
    overflow-wrap: break-word;
    min-width: 0;
  }
  /* Manhã, Tarde and Noite always side by side, the hour under the name */
  .chip-row.grid.periods-pick {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
  .chip-row.grid.periods-pick .pick {
    flex-wrap: wrap;
    column-gap: 6px;
    row-gap: 2px;
  }
  .chip-row.grid.periods-pick .pick-sub {
    flex-basis: 100%;
  }
  .chip-row.grid.two {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  /* 1.75.0 (o PADROES.md, «Escolhas em botões»: as pessoas duas por linha, na largura do campo) */
  .chip-row.grid.owner-pick {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  /* Blocos: whose the block is, on its sticker */
  .cover .sticker .owner {
    white-space: nowrap;
  }
  /* the buttons under an empty Agora: one line each, even at 320 px */
  .page > .sheet-actions .btn {
    padding: 0 10px;
    gap: 6px;
    white-space: nowrap;
  }
  /* Agora with nothing with a time: whose the blocks with a time are */
  .now-empty .now-whose {
    margin-top: 10px;
    font-size: 14px;
  }
  /* Buscar: Incluir arquivados */
  .search-opts {
    margin: -6px 0 16px;
  }
  .alto-lista .search-opts {
    margin-top: 0;
  }
  /* Buscar › Filtros (1.25.0): o título fecha e abre De quem e Incluir arquivados, com a seta no canto */
  .filters-label::after {
    content: "";
    flex: none;
    width: 18px;
    height: 18px;
    margin-left: auto;
    background: var(--rv-muted);
    -webkit-mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E") center / 18px no-repeat;
    mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E") center / 18px no-repeat;
    transition: transform 0.15s;
  }
  .filters-label[aria-expanded="false"]::after {
    transform: rotate(-90deg);
  }
  /* Mais › Categorias */
  .cat-row .chev {
    width: 20px;
    height: 20px;
    color: var(--rv-muted);
  }
  .cat-row:active {
    opacity: 0.7;
  }
  .cats-panel .empty {
    padding-top: 18px;
  }
  .cats-panel .panel-lead {
    margin-top: 14px;
  }
  .cats-panel .panel-lead + .row {
    border-top: 0;
  }
  /* the block's sheet: Nova categoria written there */
  .new-cat input {
    width: 100%;
    margin-top: 2px;
    border: 1.5px solid var(--rv-line-strong);
    background: var(--rv-bg);
    border-radius: 14px;
    padding: 12px 14px;
    font-size: 16px;
    outline: 0;
  }
  .new-cat input:focus {
    border-color: var(--rv-accent);
  }

  /* Falar and Conversar: the buttons at the top right of the screens (like the other apps) */
  .head-row {
    display: flex;
    align-items: center;
    gap: 10px;
    min-height: 26px;
  }
  .head-row .eyebrow {
    flex: 1;
    min-width: 0;
  }
  .mic-top {
    flex: none;
    width: 44px;
    height: 44px;
    margin: -6px -2px -6px 0;
    border-radius: 50%;
    display: grid;
    place-items: center;
    background: var(--rv-accent-soft);
    color: var(--rv-accent-ink);
  }
  .mic-top .i {
    width: 22px;
    height: 22px;
  }
  .mic-top:active {
    transform: scale(0.94);
  }
  .top-lbl {
    display: none;
  }
  /* 1.63.0: o Adicionar do alto, só no computador (fora da Tela cheia), à direita; 1.73.1 (o PADROES.md, «uma altura só,
     50 px»): com 50 px, como o Adicionar do alto do InventarIA (o Conversar e o Falar ficam com 44) */
  /* 1.78.0: os botões do alto juntos (no celular, como se não houvesse a caixa) */
  .head-row > .top-acts {
    display: contents;
  }
  .head-row .add-top {
    display: none;
  }
  @media (min-width: 1000px) {
    :host(:not([full])) .head-row .add-top {
      display: inline-flex;
      flex: none;
      width: auto;
      min-height: 50px;
      height: 50px;
      padding: 0 18px 0 14px;
      border-radius: 10px;
      font-size: 14px;
    }
  }
  /* 1.60.0 (o PADROES.md; o dono: "quando aberto em tela grande os botões lá de cima pode deixar com labels e não só o
     ícone"): no computador, o Conversar e o Falar com o nome */
  @media (min-width: 1000px) {
    .head-row .mic-top {
      display: inline-flex;
      align-items: center;
      width: auto;
      height: 44px;
      padding: 0 16px 0 12px;
      border-radius: 10px;
      gap: 8px;
      font-size: 14px;
      font-weight: 600;
      line-height: 1;
    }
    .head-row .mic-top .top-lbl {
      display: inline;
    }
    /* 1.78.0 (o dono: "deixar o cabeçalho dos outros apps igual do correria, onde ele se adequa ao tamanho da tela, do
       zoom"): o alto é uma grade; à esquerda o MemorIA e o título, à direita os botões, que guardam o lugar deles só com
       o ícone (284 px): um título comprido quebra a linha. Sem lugar, o nome dos botões some (fica o ícone, o Adicionar
       com o nome) e, por último, os botões quebram a linha. Nunca por cima do título. */
    :host(:not([full])) .brand-head {
      display: grid;
      grid-template-columns: minmax(0, max-content) minmax(284px, 1fr);
      column-gap: 20px;
      align-items: start;
    }
    :host(:not([full])) .brand-head > *,
    :host(:not([full])) .brand-head > .head-row > * {
      grid-column: 1;
    }
    :host(:not([full])) .brand-head > .head-row {
      display: contents;
    }
    .head-row > .top-acts {
      display: flex;
      flex: 1 1 0;
      flex-wrap: wrap;
      justify-content: flex-end;
      align-items: center;
      align-content: flex-start;
      gap: 8px;
      min-width: 0;
      container-type: inline-size;
    }
    :host(:not([full])) .brand-head > .head-row > .top-acts {
      grid-column: 2;
      grid-row: 1 / span 4;
      justify-self: stretch;
    }
    .head-row > .top-acts .mic-top {
      margin: 0;
    }
    .head-row.dh-brand > .eyebrow {
      flex: 0 1 auto;
    }
  }
  @container (max-width: 372px) {
    .head-row > .top-acts .mic-top .top-lbl {
      display: none;
    }
    .head-row > .top-acts .mic-top {
      width: 44px;
      padding: 0;
      justify-content: center;
      border-radius: 50%;
    }
  }
  /* in a block: on the line of Voltar and the settings, at the top */
  .detail-head .mic-top {
    margin: 0;
  }
  .panel .ai-switch {
    border-top: 0;
    padding-top: 0;
  }
  /* Integrações › CorrerIA: who used it last */
  .ai-state.correria-uso {
    margin-top: 12px;
  }
  /* Falar: the microphone, with a ring that follows the voice */
  .voice {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
    padding: 18px 8px 8px;
    text-align: center;
  }
  .voice-mic {
    position: relative;
    width: 96px;
    height: 96px;
    border-radius: 50%;
    display: grid;
    place-items: center;
    background: var(--rv-accent);
    color: var(--rv-on-accent);
    box-shadow: 0 6px 22px var(--rv-accent-soft);
  }
  .voice-mic .i {
    position: relative;
    width: 40px;
    height: 40px;
  }
  .voice-ring {
    position: absolute;
    inset: -10px;
    border-radius: 50%;
    background: var(--rv-accent-soft);
    transform: scale(calc(0.85 + var(--lvl, 0) * 0.45));
    transition: transform 0.12s ease-out;
  }
  .voice.on .voice-ring {
    animation: mm-breathe 1.6s ease-in-out infinite;
  }
  @keyframes mm-breathe {
    50% {
      opacity: 0.6;
    }
  }
  .voice-state {
    font-family: var(--rv-display);
    font-size: 21px;
    font-weight: 600;
    margin-top: 6px;
  }
  .voice-time {
    color: var(--rv-muted);
    font-variant-numeric: tabular-nums;
  }
  .voice-hint {
    margin: 0;
    max-width: 34ch;
    color: var(--rv-muted);
    font-size: 14px;
    line-height: 1.45;
  }
  /* the review after Falar: what was heard */
  .heard {
    display: flex;
    align-items: flex-start;
    gap: 8px;
    margin: 4px 0 10px;
    padding: 10px 12px;
    border-radius: 12px;
    background: var(--rv-surface-2);
    font-size: 14.5px;
    line-height: 1.4;
  }
  .heard .i {
    flex: none;
    width: 17px;
    height: 17px;
    margin-top: 2px;
    color: var(--rv-accent-ink);
  }

  /* ---------- camera ("Digitalizar com IA") ---------- */
  .cam {
    position: fixed;
    inset: 0;
    z-index: 40;
    background: #000;
    color: #fff;
    display: flex;
    flex-direction: column;
    animation: rv-fade 0.2s ease both;
  }
  .cam video {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  .cam-flash {
    position: absolute;
    inset: 0;
    background: #fff;
    animation: rv-flash 0.35s ease-out both;
    pointer-events: none;
  }
  @keyframes rv-flash {
    from {
      opacity: 0.85;
    }
    to {
      opacity: 0;
    }
  }
  .cam-top {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: calc(10px + env(safe-area-inset-top, 0px)) 12px 10px;
    background: linear-gradient(rgba(0, 0, 0, 0.55), transparent);
  }
  .cam-title {
    font-family: var(--rv-display);
    font-weight: 600;
    font-size: 21px;
  }
  .cam-btn {
    width: 46px;
    height: 46px;
    border-radius: 50%;
    display: grid;
    place-items: center;
    background: rgba(0, 0, 0, 0.35);
    color: #fff;
  }
  .cam-btn.on {
    background: #ffd54a;
    color: #1d0f10;
  }
  .cam-btn.ghost {
    background: none;
  }
  .cam-frame {
    position: relative;
    flex: 1;
    margin: 18px 26px 6px;
    pointer-events: none;
  }
  .cam-frame i {
    position: absolute;
    width: 38px;
    height: 38px;
    border: 4px solid rgba(255, 255, 255, 0.92);
    filter: drop-shadow(0 1px 3px rgba(0, 0, 0, 0.5));
  }
  .cam-frame i:nth-child(1) {
    top: 0;
    left: 0;
    border-right: 0;
    border-bottom: 0;
    border-radius: 14px 0 0 0;
  }
  .cam-frame i:nth-child(2) {
    top: 0;
    right: 0;
    border-left: 0;
    border-bottom: 0;
    border-radius: 0 14px 0 0;
  }
  .cam-frame i:nth-child(3) {
    bottom: 0;
    left: 0;
    border-right: 0;
    border-top: 0;
    border-radius: 0 0 0 14px;
  }
  .cam-frame i:nth-child(4) {
    bottom: 0;
    right: 0;
    border-left: 0;
    border-top: 0;
    border-radius: 0 0 14px 0;
  }
  .cam-hint {
    position: relative;
    text-align: center;
    margin: 6px 24px 10px;
    font-size: 15px;
    font-weight: 500;
    text-shadow: 0 1px 4px rgba(0, 0, 0, 0.7);
  }
  .cam-msg {
    position: relative;
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 14px;
    padding: 0 32px;
    text-align: center;
    font-size: 16px;
    line-height: 1.5;
  }
  .cam-msg > .i {
    width: 44px;
    height: 44px;
    opacity: 0.8;
  }
  .cam-msg .btn {
    flex: none;
  }
  .cam-bottom {
    position: relative;
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    align-items: center;
    gap: 12px;
    padding: 18px 20px calc(22px + env(safe-area-inset-bottom, 0px));
    background: linear-gradient(transparent, rgba(0, 0, 0, 0.6));
  }
  .cam-shots {
    display: flex;
    align-items: center;
  }
  .cam-shots img {
    width: 44px;
    height: 56px;
    object-fit: cover;
    border-radius: 8px;
    border: 2px solid #fff;
    margin-right: -18px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.5);
  }
  .cam-shots span {
    margin-left: 24px;
    font-weight: 600;
    font-size: 14px;
  }
  .cam-shutter {
    width: 76px;
    height: 76px;
    border-radius: 50%;
    border: 4px solid #fff;
    display: grid;
    place-items: center;
  }
  .cam-shutter span {
    width: 60px;
    height: 60px;
    border-radius: 50%;
    background: var(--rv-accent);
    transition: transform 0.1s;
  }
  .cam-shutter:active span {
    transform: scale(0.88);
  }
  .cam-shutter:disabled {
    opacity: 0.4;
  }
  .cam-done {
    justify-self: end;
    padding: 12px 16px;
    border-radius: 14px;
    background: var(--rv-accent);
    color: var(--rv-on-accent);
    font-weight: 600;
    font-size: 15px;
  }
  .cam-done:disabled {
    background: rgba(255, 255, 255, 0.18);
    color: rgba(255, 255, 255, 0.6);
  }
  .extra-row {
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
    margin: -6px 0 18px;
  }

  /* ---------- toast ---------- */
  .toast {
    position: fixed;
    left: 50%;
    bottom: calc(var(--rv-nav-h) + 16px + env(safe-area-inset-bottom, 0px));
    transform: translateX(-50%);
    z-index: 30;
    display: flex;
    align-items: center;
    gap: 14px;
    max-width: min(560px, calc(100% - 28px));
    width: max-content;
    padding: 12px 12px 12px 18px;
    border-radius: 16px;
    background: #2b2223;
    color: #f5eeee;
    font-size: 15px;
    font-weight: 500;
    box-shadow: 0 12px 34px rgba(0, 0, 0, 0.35);
    animation: rv-toast 0.28s cubic-bezier(0.2, 1.3, 0.4, 1) both;
  }
  :host([dark]) .toast {
    background: #f5eeee;
    color: #231a1b;
  }
  @keyframes rv-toast {
    from {
      opacity: 0;
      transform: translate(-50%, 14px);
    }
  }
  .toast span {
    min-width: 0;
    overflow: hidden;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    line-height: 1.35;
  }
  .toast button {
    flex: none;
    color: var(--rv-accent);
    font-weight: 600;
    padding: 6px 8px;
    border-radius: 8px;
  }
  :host([dark]) .toast button {
    color: var(--rv-accent-ink-light);
  }
  .toast.has-sheet {
    bottom: calc(24px + env(safe-area-inset-bottom, 0px));
  }

  @media (min-width: 700px) {
    .page {
      padding-top: 30px;
    }
    .hero {
      margin-left: 10px;
      margin-right: 10px;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
      animation: none !important;
      transition: none !important;
    }
  }
`,Li=Gt`
  /* ---------- timeline of the day ---------- */
  .tline {
    display: flex;
    gap: 4px;
    overflow-x: auto;
    margin: -2px -18px 12px;  /* o PADROES.md, «Espaçamentos»: os cartões a 18 px do alto e da folha (o respiro de 2 e 6 px é da sombra) */
    padding: 2px 18px 6px;
    scrollbar-width: none;
  }
  .tline::-webkit-scrollbar {
    display: none;
  }
  /* 1.86.1 (o dono: "mesma coisa esses botões"): os cartões do Agora esticam até a borda, do mesmo tamanho onde dá (a
     base 0 e, de mínimo, o que cabe dentro); sem lugar, a linha rola como antes */
  .tchip {
    flex: 1 0 0;
    min-width: max-content;
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 7px 12px 7px 10px;
    border-radius: 12px;
    border: 1.5px solid var(--rv-line-strong);
    font-size: 14px;
    font-weight: 500;
    color: var(--rv-text-2);
  }
  .tchip b {
    font-family: var(--rv-display);
    font-weight: 600;
    font-size: 16px;
    font-variant-numeric: tabular-nums;
    color: var(--rv-text);
  }
  .tchip span {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .tchip .dot {
    width: 9px;
    height: 9px;
    border-radius: 50%;
    background: var(--c, var(--rv-accent));
    flex: none;
  }
  .tchip .i {
    width: 15px;
    height: 15px;
    color: var(--rv-muted);
  }
  .tchip.on {
    background: var(--rv-accent);
    border-color: var(--rv-accent);
    color: var(--rv-on-accent);
  }
  .tchip.on b,
  .tchip.on .i {
    color: var(--rv-on-accent);
  }
  .tchip.on .dot {
    box-shadow: 0 0 0 2px var(--rv-on-accent);
  }
  .tchip.peek {
    border-color: var(--rv-accent);
  }
  /* 1.74.0: o modo janela (?novo=<tipo>&janela=1, dentro do CorrerIA): a janela é a página toda, sem o fundo escuro, a
     alça, os cantos e a sombra; o CorrerIA põe a moldura */
  :host([janela]) .root .sheet {
    position: fixed;
    inset: 0;
    width: auto;
    height: auto;
    max-width: none;
    max-height: none;
    margin: 0;
    border-radius: 0;
    box-shadow: none;
    animation: none;
    padding: 16px 20px calc(22px + env(safe-area-inset-bottom, 0px));
  }
  :host([janela]) .root .scrim,
  :host([janela]) .root .sheet .grab {
    display: none;
  }
  /* 1.73.4: a seta entre um cartão e o seguinte (o próximo é o do lado): fina, sem caixa, cinza, no meio da altura */
  .tseta {
    flex: none;
    align-self: center;
    display: grid;
    place-items: center;
    width: 16px;
    color: var(--rv-faint);
  }
  .tseta .i {
    width: 16px;
    height: 16px;
    stroke-width: 2.25;
  }
  .switcher {
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
    margin: -6px 0 14px;
  }

  /* ---------- the notepad ---------- */
  .pad {
    position: relative;
    margin: 4px 8px 26px 14px;
    perspective: 1900px;
    --page-h: clamp(420px, calc(100vh - 330px), 980px);
  }
  .pad.tall {
    --page-h: clamp(440px, calc(100vh - 250px), 1000px);
  }
  /* 1.43.0: Modo de ver › Rolar: the sheets as plain pages one under the other; the screen scrolls, the sheet doesn't */
  .pad.roll {
    padding: 0;
    margin: 0;
    display: flex;
    flex-direction: column;
    gap: 14px;
  }
  .pad.roll .leaf {
    height: auto;
    min-height: 0;
    border-radius: 11px;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.14);
  }
  .pad.roll .leaf.on {
    box-shadow: 0 0 0 2px var(--rv-accent-ink), 0 1px 3px rgba(0, 0, 0, 0.14);
  }
  .pad.roll .ink {
    flex: none;
    overflow: visible;
    padding: 4px 18px 22px 20px;
    border-radius: 0 0 11px 11px;
    min-height: 96px;
  }
  .pad.roll .ink.still {
    cursor: pointer;
  }
  .pad.roll textarea.ink:not(.behind) {
    field-sizing: content;
    min-height: 160px;
    overflow: hidden;
  }
  .pad.roll .leaf-top {
    padding-left: 20px;
  }
  .roll-new {
    align-self: stretch;
    min-height: 50px;
  }

  .pad-cover {
    position: absolute;
    inset: 8px -8px -10px 6px;
    border-radius: 6px 16px 16px 6px;
    background: linear-gradient(135deg, rgba(255, 255, 255, 0.14), transparent 45%), var(--c, var(--rv-accent));
    box-shadow: 0 14px 34px rgba(0, 0, 0, 0.32);
  }
  .pad-stack {
    position: absolute;
    inset: 3px -3px -4px 2px;
    border-radius: 4px 11px 11px 4px;
    background: var(--paper-back);
    box-shadow: 1px 1px 0 var(--paper-edge), 2px 2px 0 var(--paper-back), 3px 3px 0 var(--paper-edge);
  }
  .leaf {
    position: relative;
    z-index: 1;
    min-height: var(--page-h);
    height: var(--page-h);
    display: flex;
    flex-direction: column;
    border-radius: 4px 11px 11px 4px;
    background: var(--paper);
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
  }
  .leaf.pautado::before {
    /* red margin line */
    content: "";
    position: absolute;
    top: 0;
    bottom: 0;
    left: 56px;
    width: 1.5px;
    background: var(--margin);
    pointer-events: none;
    z-index: 1;
  }
  .leaf-top {
    flex: none;
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 2px;
    height: 44px;
    padding: 0 6px 0 64px;
    color: var(--ink-soft);
    font-family: var(--mm-hand);
    font-size: 19px;
    position: relative;
    z-index: 5;
  }
  .leaf-top .when {
    margin-right: auto;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .leaf-top .pin {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    color: var(--rv-accent-ink);
    margin-right: 6px;
  }
  .leaf-top .pin .i {
    width: 15px;
    height: 15px;
  }
  .leaf-top .icon-btn {
    width: 40px;
    height: 40px;
    color: var(--ink-soft);
  }
  .ink {
    flex: 1;
    min-height: 0;
    width: 100%;
    display: block;
    border: 0;
    outline: 0;
    resize: none;
    margin: 0;
    background-color: transparent;
    color: var(--ink);
    caret-color: var(--rv-accent-ink);
    font-family: var(--mm-hand);
    font-size: 25px;
    font-weight: 500;
    line-height: 32px;
    padding: 4px 44px 40px 68px;
    background-attachment: local;
    background-position: 0 4px;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    overflow-y: auto;
    border-radius: 0 0 11px 4px;
  }
  /* a sheet with links, outside the editor: the same paper and letters, the links as chips */
  .ink-view {
    cursor: text;
    overflow-x: hidden;
  }
  .ink-view:focus-visible {
    outline: 2px solid var(--rv-accent-ink);
    outline-offset: -4px;
  }
  .lnk {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    max-width: min(100%, 17em);
    height: 26px;
    padding: 0 10px 0 8px;
    margin: 0 1px;
    border-radius: 9px;
    vertical-align: 2px;
    background: var(--cs);
    color: var(--ci);
    border: 1px solid color-mix(in srgb, var(--c) 45%, transparent);
    font-family: var(--rv-body);
    font-size: 15px;
    font-weight: 600;
    line-height: 1;
    text-decoration: none;
    white-space: nowrap;
    -webkit-tap-highlight-color: transparent;
  }
  :host([dark]) .lnk {
    color: var(--c);
  }
  .lnk .i {
    width: 15px;
    height: 15px;
    flex: none;
  }
  .lnk span {
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .lnk:active {
    filter: brightness(0.95);
  }
  /* Caixas de marcar: ☐ a fazer, ☑ feito; na vista da folha, um toque marca (e o texto fica riscado) */
  .chk {
    display: inline-grid;
    place-items: center;
    width: 22px;
    height: 22px;
    margin: 0 9px 0 0;
    padding: 0;
    vertical-align: -3px;
    border: 2px solid var(--ink-soft);
    border-radius: 6px;
    background: transparent;
    color: transparent;
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
  }
  .chk .i {
    width: 15px;
    height: 15px;
    stroke-width: 3;
  }
  .chk-line.done .chk {
    background: var(--rv-accent-ink);
    border-color: var(--rv-accent-ink);
    color: var(--paper);
  }
  .chk-line.done .chk ~ * {
    text-decoration: line-through;
    text-decoration-thickness: 2px;
    opacity: 0.55;
  }
  .chk:focus-visible {
    outline: 2px solid var(--rv-accent-ink);
    outline-offset: 2px;
  }
  /* no alto da folha: Caixa de marcar (e Pronto, escrevendo) */
  .leaf-top .tool {
    width: 36px;
    height: 40px;
    border-radius: 10px;
  }
  .leaf-top .tool .i {
    width: 21px;
    height: 21px;
  }
  .leaf-top .tool.on {
    color: var(--rv-accent-ink);
  }
  /* Pronto (1.21.0): out of the editor in one tap; since 1.28.0 at the end of the bar of the writing, at the bottom */
  .ink-done {
    flex: none;
    display: inline-flex;
    align-items: center;
    gap: 4px;
    height: 34px;
    margin-left: 4px;
    padding: 0 12px 0 9px;
    border: 0;
    border-radius: 17px;
    background: var(--rv-accent);
    color: var(--rv-on-accent, #fff);
    font-family: var(--rv-display);
    font-size: 15px;
    font-weight: 600;
    cursor: pointer;
  }
  .ink-done .i {
    width: 17px;
    height: 17px;
    stroke-width: 2.6;
  }
  .ink-done:active {
    transform: scale(0.96);
  }
  /* the editor waits behind the view (it gets the focus at the tap, so the keyboard opens) */
  textarea.ink.behind {
    position: absolute;
    left: 0;
    top: 0;
    width: 1px;
    height: 1px;
    flex: none;
    padding: 0;
    opacity: 0;
    pointer-events: none;
  }
  .field-error {
    font-size: 13.5px;
    color: var(--rv-late);
  }
  .ink::placeholder {
    color: var(--ink-soft);
    opacity: 0.7;
  }
  .ink.normal {
    font-family: var(--rv-body);
    font-size: 17px;
    font-weight: 400;
  }
  .pautado .ink {
    background-image: repeating-linear-gradient(to bottom, transparent 0 31px, var(--rule) 31px 32px);
  }
  .quadriculado .ink {
    background-image: linear-gradient(var(--rule) 1px, transparent 1px), linear-gradient(90deg, var(--rule) 1px, transparent 1px);
    background-size: 32px 32px;
    background-position: 4px 3px;
  }
  .pontilhado .ink {
    background-image: radial-gradient(circle at 1px 1px, var(--rule-dot) 1.4px, transparent 1.9px);
    background-size: 32px 32px;
    background-position: 14px 34px;
  }
  .leaf-num {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 8px;
    text-align: center;
    font-family: var(--mm-hand);
    font-size: 18px;
    color: var(--ink-soft);
    pointer-events: none;
    z-index: 2;
  }
  .spiral {
    position: absolute;
    left: -13px;
    top: 16px;
    bottom: 16px;
    width: 36px;
    display: flex;
    flex-direction: column;
    justify-content: space-around;
    z-index: 9;
    pointer-events: none;
  }
  .spiral i {
    position: relative;
    height: 12px;
  }
  .spiral i::before {
    content: "";
    position: absolute;
    left: 21px;
    top: 1px;
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: var(--rv-bg);
    box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.4);
  }
  .spiral i::after {
    content: "";
    position: absolute;
    left: 0;
    top: 1px;
    width: 29px;
    height: 9px;
    border-radius: 6px;
    border: 2.6px solid var(--wire);
    border-right-color: transparent;
    transform: rotate(-9deg);
  }
  .edge {
    position: absolute;
    top: 44px;
    bottom: 0;
    z-index: 4;
    padding: 0;
    border: 0;
    background: none;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--ink-soft);
  }
  .edge.prev {
    left: 0;
    width: 50px;
  }
  .edge.next {
    right: 0;
    width: 40px;
  }
  .edge .hint {
    width: 26px;
    height: 26px;
    border-radius: 50%;
    display: grid;
    place-items: center;
    opacity: 0.45;
    transition: opacity 0.15s, background 0.15s;
  }
  .edge:active .hint {
    opacity: 1;
    background: var(--rv-accent-soft);
    color: var(--rv-accent-ink);
  }
  .edge .hint .i {
    width: 18px;
    height: 18px;
  }
  /* 1.27.0: Negrito e cor numa parte do texto (as marcas só aparecem ao escrever) e a barra do Formatar */
  .fmt.b {
    font-weight: 700;
  }
  .ink.normal .fmt.b {
    font-weight: 700;
  }
  .fmt[class*="c-"] {
    color: var(--fc);
  }
  /* 1.29.0: Maior, para um título: na mesma linha do papel (a altura da linha não muda) */
  .fmt.big {
    font-size: 1.35em;
  }
  /* escrevendo, o tamanho só aparece no Pronto (as letras desenhadas por cima do editor têm a largura das dele): até lá,
     a parte maior fica sublinhada */
  .ink-mirror .lg {
    text-decoration: underline dotted;
    text-decoration-thickness: 1.5px;
    text-underline-offset: 5px;
  }
  .c-vermelho { --fc: #c42a1f; }
  .c-laranja { --fc: #b45309; }
  .c-verde { --fc: #3f7a17; }
  .c-azul { --fc: #0b67a8; }
  .c-lilas { --fc: #6d3fd6; }
  :host([dark]) .c-vermelho { --fc: #ff7a70; }
  :host([dark]) .c-laranja { --fc: #ffa23e; }
  :host([dark]) .c-verde { --fc: #8bd45f; }
  :host([dark]) .c-azul { --fc: #62b5ff; }
  :host([dark]) .c-lilas { --fc: #b99bff; }
  /* 1.28.0: escrevendo, a barra de baixo (no lugar das abas, acima do teclado) com a Caixa de marcar, o Negrito, a Cor, o
     Emoji e o Pronto; a Cor e o Emoji abrem logo acima dela */
  nav.write {
    position: relative;
    margin-bottom: var(--kb, 0px);
  }
  .wtools {
    max-width: 600px;
    margin: 0 auto;
    height: var(--rv-nav-h);
    display: flex;
    align-items: center;
    gap: 2px;
    padding: 0 12px;
  }
  .wbtn {
    width: 46px;
    height: 46px;
    flex: none;
    border: 0;
    border-radius: 12px;
    display: grid;
    place-items: center;
    background: none;
    color: var(--rv-text);
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
  }
  .wbtn .i {
    width: 23px;
    height: 23px;
  }
  .wbtn:active,
  .wbtn.on {
    background: var(--rv-accent-soft);
    color: var(--rv-accent-ink);
  }
  .wtools .ink-done {
    margin-left: auto;
    height: 42px;
    padding: 0 18px 0 14px;
    border-radius: 21px;
    font-size: 16px;
  }
  @media (max-width: 380px) {
    .wtools {
      padding: 0 8px;
      gap: 0;
    }
    .wbtn {
      width: 40px;
    }
    .wtools .ink-done {
      padding: 0 12px 0 10px;
    }
  }
  .wpop {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 100%;
    max-width: 600px;
    margin: 0 auto;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    gap: 6px;
    padding: 10px 12px;
    background: var(--rv-nav);
    border-top: 1px solid var(--rv-line);
    box-shadow: 0 -8px 18px rgba(0, 0, 0, 0.1);
  }
  .wpop button {
    width: 44px;
    height: 44px;
    border: 0;
    border-radius: 12px;
    display: grid;
    place-items: center;
    background: none;
    color: var(--rv-text);
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
  }
  .wpop button:active {
    background: var(--rv-accent-soft);
  }
  .wpop .i {
    width: 22px;
    height: 22px;
  }
  .wpop .fmt-c span {
    width: 26px;
    height: 26px;
    border-radius: 50%;
    background: var(--fc);
    box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.12);
  }
  .wpop.emojis {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(40px, 1fr));
    gap: 2px;
  }
  .wpop .emo {
    width: auto;
    height: 42px;
    font-size: 24px;
    line-height: 1;
    font-family: "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif;
  }
  /* 1.28.0: escrevendo, o negrito e as cores já aparecem: o texto desenhado por cima do editor (as letras dele ficam
     transparentes; o cursor e a seleção continuam), com as marcas apagadas; o negrito é um contorno, que não muda a
     largura das letras */
  .ink.live {
    color: transparent;
    -webkit-text-fill-color: transparent;
  }
  .ink.live::selection {
    color: transparent;
    -webkit-text-fill-color: transparent;
    background: color-mix(in srgb, var(--rv-accent) 32%, transparent);
  }
  .ink.live,
  .ink-mirror {
    scrollbar-gutter: stable;
  }
  .leaf .ink.ink-mirror {
    position: absolute;
    left: 0;
    right: 0;
    top: 44px;
    bottom: 0;
    z-index: 2;
    overflow: hidden;
    pointer-events: none;
    background: none;
    color: var(--ink);
  }
  .ink-mirror .mk {
    opacity: 0.3;
  }
  .ink-mirror .lb {
    -webkit-text-stroke: 0.04em currentColor;
  }
  .ink-mirror .lc {
    color: var(--fc);
  }
  /* escrevendo, um arrasto passa do alto do app: a página do Home Assistant em volta, que o teclado empurrou, volta */
  :host([writing]) main {
    overscroll-behavior-y: auto;
  }
  /* 1.27.0: no celular, as margens da folha menores, para caber mais texto em cada linha (a espiral e as bordas de virar
     a folha continuam onde estavam) */
  @media (max-width: 600px) {
    .pad {
      margin: 4px 2px 26px 10px;
    }
    .ink {
      padding: 4px 22px 40px 42px;
    }
    .leaf-top {
      padding-left: 40px;
    }
    .leaf.pautado::before {
      left: 34px;
    }
    .edge.prev {
      width: 32px;
    }
    .edge.next {
      width: 22px;
    }
  }
  /* 1.30.0: Tela cheia (telas largas): só o caderno. Somem a linha dos botões e a de quando abre sozinho; a barra de
     baixo fica escondida, com uma faixa fina à vista, e aparece com o mouse nela */
  :host([full]) .detail-head .dh-brand,
  :host([full]) .detail-head .dh-row > .icon-btn,
  :host([full]) .brand-head .head-row,
  :host([full]) .arch-card {
    display: none;
  }
  :host([full]) .page,
  :host([full]) .page:has(.pad.spread) {
    max-width: none;
    padding: 12px 24px 24px;
  }
  :host([full]) .pad {
    --page-h: clamp(420px, calc(100vh - 200px), 1600px);
  }
  :host([full]) .pad.tall {
    --page-h: clamp(420px, calc(100vh - 150px), 1600px);
  }
  :host([full]) nav {
    position: fixed;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 30;
    transform: translateY(calc(100% - 8px));
    transition: transform 0.18s ease;
  }
  :host([full]) nav:hover,
  :host([full]) nav:focus-within {
    transform: none;
  }
  /* só leitura: o texto não chama para escrever */
  :host([full]) .pad .ink-view,
  :host([full]) .pad .ink.blank {
    cursor: default;
  }
  /* 1.74.2: o Sair da tela cheia no alto à direita, como o do CorrerIA: o Conversar e o Falar do computador (44 px, o nome
     ao lado do ícone), por cima do canto vazio da linha do título */
  .full-sair {
    position: fixed;
    top: 12px;
    right: 16px;
    z-index: 30;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    width: auto;
    height: 44px;
    margin: 0;
    padding: 0 16px 0 12px;
    border-radius: 10px;
    font: inherit;
    font-size: 14px;
    font-weight: 600;
    line-height: 1;
  }
  .full-sair .top-lbl {
    display: inline;
  }
  .full-exit {
    position: absolute;
    right: 16px;
    top: 50%;
    transform: translateY(-50%);
    display: inline-flex;
    align-items: center;
    gap: 8px;
    height: 40px;
    padding: 0 14px;
    border: 1px solid var(--rv-line);
    border-radius: 20px;
    background: var(--rv-surface);
    color: var(--rv-text);
    font: inherit;
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;
  }
  .full-exit .i {
    width: 18px;
    height: 18px;
  }
  /* 1.29.1: numa tela larga, o caderno aberto: a página da esquerda não rola (as linhas que não cabem vão para a da
     direita, que rola); as duas com um número inteiro de linhas (a espiral no meio); 1.79.0: na largura toda */
  .page:has(.pad.spread) {
    max-width: none;
  }
  .pad.spread {
    display: grid;
    /* 1.35.0: the two pages always the same width (a long line of the left one made it grow, under the spiral) */
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    column-gap: 30px;
    margin-left: 8px;
  }
  .pad.spread .leaf {
    min-height: 0;
    height: calc(48px + round(down, var(--page-h) - 48px, 32px));
  }
  .pad.spread .leaf.left {
    border-radius: 11px 4px 4px 11px;
  }
  .pad.spread .spiral {
    left: calc(50% - 22px);
  }
  .pad.spread .ink {
    scrollbar-gutter: stable;
  }
  .pad.spread .leaf.left .ink {
    overflow: hidden;
    padding-bottom: 0;
  }
  .pad.spread .ink.blank {
    cursor: text;
  }
  /* a cópia escondida da folha toda, linha por linha, que diz quantas cabem na esquerda (sem altura: o texto dela, por
     mais comprido, não estica a tela) */
  .leaf .ink.measure {
    position: absolute;
    left: 0;
    right: 0;
    top: 44px;
    height: 0;
    min-height: 0;
    padding-bottom: 0;
    overflow: hidden;
    visibility: hidden;
    pointer-events: none;
    background: none;
  }
  .edge.next::after {
    /* turned-up page corner */
    content: "";
    position: absolute;
    right: 0;
    bottom: 0;
    width: 30px;
    height: 30px;
    border-radius: 0 0 11px 0;
    background: linear-gradient(315deg, var(--rv-bg) 0 48%, var(--paper-edge) 50%, var(--paper-back) 66%, transparent 67%);
    filter: drop-shadow(-2px -2px 2px rgba(0, 0, 0, 0.12));
    transition: width 0.15s, height 0.15s;
  }
  .edge.next:active::after {
    width: 40px;
    height: 40px;
  }
  .edge.next.new .hint {
    opacity: 0.8;
    color: var(--rv-accent-ink);
  }

  /* page turning around the spiral */
  .turn {
    position: absolute;
    inset: 0;
    z-index: 8;
    transform-origin: 0 50%;
    transform-style: preserve-3d;
    pointer-events: none;
  }
  .turn .face {
    position: absolute;
    inset: 0;
    border-radius: 4px 11px 11px 4px;
    backface-visibility: hidden;
    -webkit-backface-visibility: hidden;
    overflow: hidden;
    background: var(--paper);
    display: flex;
    flex-direction: column;
  }
  .turn .face.back {
    transform: rotateY(180deg);
    background: var(--paper-back);
  }
  .turn .face .ink {
    overflow: hidden;
  }
  .turn .shade {
    position: absolute;
    inset: 0;
    background: linear-gradient(90deg, rgba(0, 0, 0, 0.18), transparent 60%);
    opacity: 0;
    animation: mm-shade 0.6s ease both;
  }
  .turn.next {
    animation: mm-turn-next 0.6s cubic-bezier(0.45, 0.05, 0.3, 1) both;
  }
  .turn.prev {
    animation: mm-turn-prev 0.6s cubic-bezier(0.45, 0.05, 0.3, 1) both;
  }
  @keyframes mm-turn-next {
    from {
      transform: rotateY(0deg);
    }
    to {
      transform: rotateY(-178deg);
    }
  }
  @keyframes mm-turn-prev {
    from {
      transform: rotateY(-178deg);
    }
    to {
      transform: rotateY(0deg);
    }
  }
  @keyframes mm-shade {
    50% {
      opacity: 1;
    }
  }

  /* ---------- shelf of notebooks ---------- */
  .shelf {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
    gap: 18px 16px;
    margin-bottom: 22px;
  }
  .cover {
    position: relative;
    aspect-ratio: 3 / 4;
    border-radius: 5px 14px 14px 5px;
    background: linear-gradient(135deg, rgba(255, 255, 255, 0.16), transparent 50%), linear-gradient(90deg, rgba(0, 0, 0, 0.18) 0 14px, transparent 14px), var(--c);
    box-shadow: 3px 3px 0 var(--paper-edge), 0 12px 26px rgba(0, 0, 0, 0.28);
    color: var(--rv-on-accent);
    text-align: left;
    padding: 14px 12px 12px 26px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  .cover::before {
    /* spiral on the cover */
    content: "";
    position: absolute;
    left: 3px;
    top: 10px;
    bottom: 10px;
    width: 12px;
    background: repeating-linear-gradient(to bottom, transparent 0 7px, var(--wire) 7px 10px, transparent 10px 15px);
    border-radius: 6px;
    opacity: 0.85;
  }
  .cover .sticker {
    background: var(--paper);
    color: var(--ink);
    border-radius: 6px;
    padding: 8px 10px 6px;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);
    transform: rotate(-1.5deg);
  }
  .cover .sticker b {
    display: block;
    font-family: var(--mm-hand);
    font-size: 25px;
    font-weight: 700;
    line-height: 1.05;
    overflow-wrap: anywhere;
  }
  .cover .sticker small {
    display: block;
    font-size: 12px;
    font-weight: 600;
    color: var(--ink-soft);
    margin-top: 2px;
  }
  .cover .when {
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
  }
  .cover .when span {
    display: inline-flex;
    align-items: center;
    gap: 3px;
    font-size: 12px;
    font-weight: 600;
    background: rgba(0, 0, 0, 0.16);
    color: var(--rv-on-accent);
    border-radius: 7px;
    padding: 2px 6px;
    font-variant-numeric: tabular-nums;
  }
  .cover .when .i {
    width: 12px;
    height: 12px;
  }
  /* 1.73.3: o lápis do bloco (Editar bloco): no caderno, embaixo à direita, na altura dos horários (que deixam o lugar
     dele); na lista, no fim da linha, antes da seta (a linha guarda o lugar, .lapis-lugar); na Tela cheia, não há */
  .capa,
  .bl-linha {
    position: relative;
    min-width: 0;
  }
  .capa {
    display: grid;
  }
  .capa > .cover .when {
    padding-right: 34px;
  }
  .lapis {
    position: absolute;
    display: grid;
    place-items: center;
    border-radius: 50%;
  }
  .lapis.na-capa {
    right: 8px;
    bottom: 7px;
    width: 30px;
    height: 30px;
    background: rgba(0, 0, 0, 0.16);
    color: var(--rv-on-accent);
  }
  .lapis.na-capa .i {
    width: 15px;
    height: 15px;
  }
  .lapis.na-linha {
    right: 34px;
    top: 50%;
    width: 38px;
    height: 38px;
    margin-top: -19px;
    background: var(--rv-surface-2);
    color: var(--rv-muted);
  }
  .lapis.na-linha .i {
    width: 18px;
    height: 18px;
  }
  .block-row .lapis-lugar {
    flex: none;
    width: 38px;
  }
  :host([full]) .lapis {
    display: none;
  }
  :host([full]) .capa > .cover .when {
    padding-right: 0;
  }
  .cover.add {
    background: none;
    border: 2px dashed var(--rv-line-strong);
    box-shadow: none;
    color: var(--rv-muted);
    align-items: center;
    justify-content: center;
    gap: 8px;
    padding: 12px;
    font-weight: 600;
    font-size: 15px;
  }
  .cover.add::before {
    display: none;
  }
  .cover.add .i {
    width: 28px;
    height: 28px;
  }

  /* ---------- page results ---------- */
  .result {
    display: flex;
    gap: 12px;
    align-items: flex-start;
    width: 100%;
    padding: 13px 0;
    text-align: left;
    border-top: 1px solid var(--rv-line);
  }
  .panel > .overline + .result,
  .panel > .result:first-child {
    border-top: 0;
  }
  .result .dot {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: var(--c);
    margin-top: 6px;
    flex: none;
  }
  .result .r-main {
    flex: 1;
    min-width: 0;
  }
  .result .r-title {
    font-weight: 600;
    font-size: 16px;
  }
  .result .r-snip {
    font-size: 14px;
    color: var(--rv-muted);
    line-height: 1.45;
    margin-top: 2px;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
  .result .r-meta {
    font-size: 13px;
    color: var(--rv-faint);
    margin-top: 4px;
  }

  /* paper choice previews */
  .papers {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 8px;
  }
  .paper-opt {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
    font-size: 13px;
    font-weight: 500;
    color: var(--rv-text-2);
  }
  .paper-opt .sw-paper {
    width: 100%;
    aspect-ratio: 1;
    border-radius: 10px;
    background-color: var(--paper);
    border: 2px solid var(--rv-line-strong);
  }
  .paper-opt.on .sw-paper {
    border-color: var(--rv-accent);
    box-shadow: 0 0 0 2px var(--rv-accent-soft);
  }
  .paper-opt.on {
    color: var(--rv-text);
    font-weight: 600;
  }
  .sw-paper.pautado {
    background-image: repeating-linear-gradient(to bottom, transparent 0 9px, var(--rule) 9px 10px), linear-gradient(90deg, transparent 12px, var(--margin) 12px 13px, transparent 13px);
  }
  .sw-paper.quadriculado {
    background-image: linear-gradient(var(--rule) 1px, transparent 1px), linear-gradient(90deg, var(--rule) 1px, transparent 1px);
    background-size: 10px 10px;
  }
  .sw-paper.pontilhado {
    background-image: radial-gradient(circle at 1px 1px, var(--rule-dot) 1.2px, transparent 1.6px);
    background-size: 10px 10px;
  }
  /* the times and Escolher horário: the grid of the choices, as in the other apps (1.23.0) */
  .time-list {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 8em), 1fr));
    gap: 8px;
    align-items: stretch;
  }
  .time-list .add-time {
    justify-content: center;
  }
  /* Quando abrir sozinho: Horário exato and the times the same size as Manhã, Tarde and Noite */
  .chip-row.grid.periods-pick .pick {
    min-height: 58px;
  }
  .periods-pick + .time-list {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
  .periods-pick + .time-list .add-time,
  .periods-pick + .time-list .time-chip {
    min-height: 58px;
  }
  .periods-pick + .time-list .add-time {
    min-width: 0;
    padding: 6px 8px;
    gap: 6px;
  }
  .periods-pick + .time-list .add-time > span {
    white-space: normal;
    overflow: visible;
    text-overflow: clip;
    text-align: center;
    line-height: 1.15;
  }
  .time-list .time-chip {
    justify-content: space-between;
    min-height: 50px;
  }
  .time-chip {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 6px 6px 6px 12px;
    border-radius: 12px;
    background: var(--rv-accent-soft);
    color: var(--rv-accent-ink);
    font-family: var(--rv-display);
    font-weight: 600;
    font-size: 17px;
    font-variant-numeric: tabular-nums;
  }
  .time-chip button {
    width: 26px;
    height: 26px;
    border-radius: 50%;
    display: grid;
    place-items: center;
    color: inherit;
  }
  .time-chip .i {
    width: 15px;
    height: 15px;
  }
  /* + Horário: the hour and the minutes in the sheets of selectsheet.js; their two boxes never show */
  .add-time-wrap {
    display: contents;
  }
  .tp-box {
    display: none;
  }
  /* 1.50.0: Digitar o horário, no lugar do + Horário */
  .tp-digitar {
    grid-column: 1 / -1;
    display: flex;
    align-items: center;
    gap: 6px;
    min-width: 0;
  }
  .tp-input {
    flex: 1;
    min-width: 0;
    height: 50px;
    padding: 0 14px;
    border: 1.5px solid var(--rv-accent);
    border-radius: 14px;
    background: var(--rv-bg);
    color: var(--rv-text);
    font: inherit;
    font-size: 18px;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
    outline: 0;
  }
  .tp-digitar .icon-btn {
    flex: none;
    width: 44px;
    height: 44px;
  }
  .review-text {
    width: 100%;
    min-height: 220px;
    border: 1.5px solid var(--rv-line-strong);
    border-radius: 14px;
    padding: 4px 14px 14px 18px;
    background-color: var(--paper);
    color: var(--ink);
    font-family: var(--mm-hand);
    font-size: 23px;
    line-height: 30px;
    background-image: repeating-linear-gradient(to bottom, transparent 0 29px, var(--rule) 29px 30px);
    background-attachment: local;
    background-position: 0 4px;
    outline: 0;
    resize: vertical;
  }
  .review-text:focus {
    border-color: var(--rv-accent);
  }
  .new-strip {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 8px;
    margin-bottom: 18px;
  }
  .field > .new-strip {
    margin-bottom: 0;
  }
  .new-strip button {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 13px 12px;
    border-radius: 14px;
    background: var(--rv-surface-2);
    font-size: 15px;
    font-weight: 500;
    text-align: left;
    color: var(--rv-text);
  }
  .new-strip button.main {
    grid-column: 1 / -1;
    background: var(--rv-accent);
    color: var(--rv-on-accent);
    font-weight: 600;
  }
  .new-strip .i {
    width: 21px;
    height: 21px;
    color: var(--rv-accent-ink);
    flex: none;
  }
  .new-strip button.main .i {
    color: var(--rv-on-accent);
  }
  .new-strip button:disabled {
    opacity: 0.45;
  }

  /* ---------- MemorIA bits ---------- */
  .boot-msg {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    min-height: 60vh;
    padding: 24px;
    color: var(--rv-muted);
    text-align: center;
  }
  .leaf-top .num {
    font-family: var(--rv-display);
    font-size: 14px;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
    color: var(--ink-soft);
    padding: 0 2px;
  }
  .icon-btn.ghost {
    pointer-events: none;
  }
  .result .r-title,
  .result .r-meta {
    display: block;
  }
  .status .now-btn {
    padding: 0 2px;
  }
  .hint-card {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px 14px;
    margin: -2px 0 16px;
    border-radius: 16px;
    background: var(--rv-accent-soft);
    color: var(--rv-text-2);
    font-size: 14px;
    line-height: 1.4;
  }
  .hint-card > .i {
    color: var(--rv-accent-ink);
  }
  .hint-card .text-btn {
    flex: none;
  }
  .day-row {
    display: flex;
    align-items: center;
    gap: 12px;
    width: 100%;
    padding: 12px 0;
    text-align: left;
    border-top: 1px solid var(--rv-line);
  }
  .panel > .overline + .day-row {
    border-top: 0;
  }
  /* 1.81.0: o Seu dia como os grupos de Blocos; a primeira linha sem a linha fina (a do título já separa) */
  .shelf-grp.seu-dia > .dia-linhas {
    margin: -16px 0 -6px;
  }
  .shelf-grp.seu-dia > .dia-linhas > .day-row:first-child {
    border-top: 0;
  }
  /* 1.82.0: o horário que já passou hoje, apagado, com o ✓ verde (o verde do feito da CronologIA) */
  .day-row.passou > b,
  .day-row.passou > .dot,
  .day-row.passou .grow {
    opacity: 0.5;
  }
  .day-row.passou .label {
    text-decoration: line-through;
    text-decoration-color: var(--rv-faint);
  }
  .day-row .feito {
    display: grid;
    place-items: center;
    flex: none;
    width: 24px;
    height: 24px;
    border-radius: 50%;
    background: #1f9d63;
    color: #fff;
  }
  :host([dark]) .day-row .feito {
    background: #4fd18f;
    color: #10251a;
  }
  .day-row .feito .i {
    width: 15px;
    height: 15px;
    stroke-width: 3;
  }
  .day-row > b {
    font-family: var(--rv-display);
    font-size: 19px;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
    width: 48px;
  }
  .day-row .dot {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: var(--c);
    flex: none;
  }
  .day-row .grow {
    flex: 1;
    min-width: 0;
  }
  .day-row .label {
    display: block;
    font-weight: 600;
  }
  .day-row .hint {
    display: block;
    font-size: 13px;
    color: var(--rv-muted);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .day-row > .i {
    color: var(--rv-faint);
    width: 18px;
    height: 18px;
  }
  .now-tag {
    font-size: 12px;
    font-weight: 600;
    padding: 3px 8px;
    border-radius: 8px;
    background: var(--cs);
    color: var(--ci);
  }
  .pick .pick-sub {
    font-size: 12px;
    font-weight: 500;
    opacity: 0.75;
    font-variant-numeric: tabular-nums;
  }
  code {
    font-family: ui-monospace, "SFMono-Regular", Menlo, monospace;
    font-size: 0.92em;
    background: var(--rv-surface-2);
    padding: 1px 5px;
    border-radius: 6px;
  }

  /* ---------- Leitura por IA ---------- */
  .panel-lead {
    margin: 0 0 14px;
    font-size: 14px;
    line-height: 1.5;
    color: var(--rv-muted);
  }
  .ai-state {
    display: flex;
    gap: 12px;
    align-items: flex-start;
    padding: 12px 14px;
    border-radius: 14px;
    background: var(--rv-surface-2);
  }
  .ai-state .dot {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    margin-top: 6px;
    flex: none;
    background: var(--rv-faint);
  }
  .ai-state.ok .dot {
    background: #2fb67c;
    box-shadow: 0 0 0 3px rgba(47, 182, 124, 0.2);
  }
  .ai-state.warn .dot {
    background: #e8a317;
    box-shadow: 0 0 0 3px rgba(232, 163, 23, 0.2);
  }
  .ai-state.bad .dot {
    background: var(--rv-late);
    box-shadow: 0 0 0 3px var(--rv-late-soft);
  }
  .ai-state b {
    display: block;
    font-weight: 600;
  }
  .ai-state span {
    display: block;
    font-size: 14px;
    color: var(--rv-muted);
    line-height: 1.45;
  }
  /* the boxes open the sheet of selectsheet.js, never the window of the phone */
  select:not([multiple]) {
    pointer-events: none;
  }
  .select {
    width: 100%;
    font: inherit;
    font-size: 16px;
    color: var(--rv-text);
    background-color: var(--rv-surface-2);
    border: 1.5px solid var(--rv-line-strong);
    border-radius: 14px;
    padding: 12px 40px 12px 14px;
    appearance: none;
    -webkit-appearance: none;
    background-image: linear-gradient(45deg, transparent 50%, var(--rv-muted) 50%), linear-gradient(135deg, var(--rv-muted) 50%, transparent 50%);
    background-position: calc(100% - 20px) 52%, calc(100% - 14px) 52%;
    background-size: 6px 6px;
    background-repeat: no-repeat;
  }
  .select:focus {
    outline: 0;
    border-color: var(--rv-accent);
  }
  /* a time (Períodos do dia): the same box, as wide as the time */
  .select.time-select {
    width: auto;
    flex: none;
    font-variant-numeric: tabular-nums;
  }
  .ai-actions {
    display: flex;
    margin: 14px 0 6px;
  }
  /* Verificar de novo (IA, Falar): the width of the card on the phone, like the buttons of Dados (1.21.0) */
  .ai-actions .btn {
    flex: 1 1 100%;
    width: 100%;
    min-height: 50px;
  }
  /* 1.60.0 (o PADROES.md; o dono: "em nova linha mas à direita, gostei, faz assim"; "segue o padrão do adicionar na memória
     que ficou bom, o tamanho dele e na direita"): no computador, o botão numa linha embaixo do texto, à direita, com 280 px */
  @media (min-width: 1000px) {
    .ai-actions {
      justify-content: flex-end;
    }
    .ai-actions .btn {
      flex: none;
      width: 280px;
    }
  }
  .steps-box {
    margin: 10px 0 14px;
    font-size: 14px;
  }
  .steps {
    margin: 6px 0 0;
    padding-left: 20px;
    color: var(--rv-text-2);
    line-height: 1.5;
  }
  .steps li + li {
    margin-top: 4px;
  }
  .text-btn.inline {
    display: inline;
    padding: 0 0 0 4px;
    font-size: inherit;
  }

  /* ---------- Dados ---------- */
  .data-row {
    padding: 14px 0;
    border-top: 1px solid var(--rv-line);
  }
  .panel > .overline + .data-row {
    border-top: 0;
    padding-top: 4px;
  }
  .data-row > b {
    display: block;
    font-weight: 600;
  }
  .data-row > p {
    margin: 2px 0 10px;
    font-size: 14px;
    line-height: 1.45;
    color: var(--rv-muted);
  }
  .btn-row {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }
  /* 1.58.0 (o PADROES.md, «Nova coisa no fim da lista»; o dono: "gostei do padrão do ResolvIA, considera ele como o
     padrão"): a Nova categoria e o Novo bloco são o botão com contorno no fim da lista, como a Nova lista do ResolvIA */
  .nova-fim {
    margin-top: 12px;
  }
  .nova-fim .btn {
    flex: 1;
  }
  /* 1.58.1 (o dono: "a borda entre nova categoria e o final do card está muito próxima"): no fim do cartão, o mesmo vão
     dos lados */
  .panel > .nova-fim:last-child {
    margin-bottom: 12px;
  }
  /* solto na tela (depois das capas ou dos grupos), o mesmo vão até o cartão seguinte */
  .page > .nova-fim {
    margin-bottom: 18px;
  }
  /* 1.58.1 (o dono: "a opção de ver em lista ou card, coloca na mesma linha onde tá o título Blocos") */
  .title-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
  }
  .title-row > .page-title {
    min-width: 0;
  }
  .btn.sm {
    flex: none;
    min-height: 40px;
    font-size: 14px;
    padding: 0 14px;
    border-radius: 12px;
    gap: 6px;
    text-decoration: none;
    color: var(--rv-text);
  }
  .btn.sm .i {
    width: 18px;
    height: 18px;
  }
  .btn.primary.sm {
    color: #fff;
  }
  .btn.danger.sm {
    color: var(--rv-late);
  }
  .data-note {
    margin: 8px 0 0;
    font-size: 13px;
    color: var(--rv-late);
  }
  .data-list {
    margin-top: 10px;
  }
  .data-item {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 10px 0;
    border-top: 1px solid var(--rv-line);
  }
  .data-item > div {
    flex: 1;
    min-width: 0;
  }
  .data-item b {
    display: block;
    font-weight: 600;
    font-size: 15px;
    font-variant-numeric: tabular-nums;
  }
  .data-item span {
    display: block;
    font-size: 13px;
    color: var(--rv-muted);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .sheet .data-list {
    margin: 0 0 8px;
  }
  .sheet .data-item:first-child {
    border-top: 0;
  }
  /* ---------- one height, the same in every app of the family (50 px): buttons, fields, boxes of choice and the
     choices in buttons (the tabs of Configurações, Tema, the periods and the times of now). Out of it: the buttons with
     only an icon, the tiles of the AI, the rows of the lists, the switches and the colors. */
  .btn,
  .btn.sm,
  .select,
  .field input[type="text"],
  .field input.num,
  .search-box,
  .tchip,
  .new-strip button {
    min-height: 50px;
  }
  .new-strip button {
    padding-top: 0;
    padding-bottom: 0;
  }
  .seg {
    min-height: 50px;
    align-items: stretch;
  }
  .seg button {
    padding-top: 0;
    padding-bottom: 0;
  }
  .pick,
  .chip-row.grid .pick {
    min-height: 50px;
  }
  .chip-row.grid .pick {
    padding-top: 6px;
    padding-bottom: 6px;
  }
  /* Nova folha: the box of 50, with the + inside */
  .quick form {
    min-height: 50px;
    padding: 3px 4px 3px 16px;
  }
  .quick input {
    padding: 0;
    align-self: stretch;
  }
  .quick .add-btn {
    width: 40px;
    height: 40px;
    border-radius: 12px;
  }
  /* Opções › Atalho no celular: the steps, and the path on the whole width (never cut) with Copiar under it */
  .shortcut .steps {
    margin: 0 0 14px;
    padding-left: 22px;
    color: var(--rv-text-2);
    font-size: 14px;
    line-height: 1.5;
  }
  .shortcut .steps b {
    color: var(--rv-text);
    font-weight: 600;
  }
  .shortcut .field {
    margin-bottom: 0;
  }
  .copy-row {
    display: grid;
    gap: 8px;
  }
  .copy-row input[type="text"] {
    min-width: 0;
    font-family: ui-monospace, monospace;
    font-size: 14px;
  }
  /* 1.23.0 (the family): the tabs that don't fit show an arrow at the end where there are more */
  .tabs-wrap {
    position: sticky;
    top: 0;
    z-index: 4;
    margin: 0 0 18px;
  }
  .tabs-wrap > .more-tabs {
    position: relative;
    top: auto;
    z-index: 0;
    margin: 0;
  }
  .tabs-fim {
    position: absolute;
    top: 1px;
    bottom: 1px;
    z-index: 1;
    width: 48px;
    display: none;
    align-items: center;
    pointer-events: none;
    color: var(--rv-text);
  }
  .tabs-fim.dir {
    right: 1px;
    justify-content: flex-end;
    padding-right: 6px;
    border-radius: 0 12px 12px 0;
    background: linear-gradient(to right, transparent, var(--rv-bg) 62%);
  }
  .tabs-fim.esq {
    left: 1px;
    padding-left: 6px;
    border-radius: 12px 0 0 12px;
    background: linear-gradient(to left, transparent, var(--rv-bg) 62%);
  }
  .tabs-fim .i {
    width: 18px;
    height: 18px;
    display: block !important;
  }
  .tabs-wrap.tem-dir > .tabs-fim.dir,
  .tabs-wrap.tem-esq > .tabs-fim.esq {
    display: flex;
  }

  /* 1.80.1 (o dono, com o print das abas das Configurações: "Pq os botões ali da aba do Resolvia ficaram tão feios?
     Padronizar em todos os apps da tela de config o padrão ali do correria"): as abas são uma barra, como no CorrerIA, e
     não escolhas em botões: o fundo cinza com a borda fina e a escolhida um tom acima, sem a cor do app */
  .tabs-wrap > .seg.compact.more-tabs {
    display: flex;
    gap: 2px;
    padding: 4px;
    min-height: 50px;
    align-items: center;
    border: 1px solid var(--rv-line);
    border-radius: 14px;
    background: var(--rv-surface-2);
  }
  .tabs-wrap > .seg.compact.more-tabs > button {
    flex: 1 0 auto;
    height: 40px;
    min-height: 0;
    padding: 0 10px;
    border: 0;
    border-radius: 10px;
    background: none;
    color: var(--rv-muted);
    font-size: 15px;
    font-weight: 500;
    gap: 6px;
  }
  .tabs-wrap > .seg.compact.more-tabs > button.on {
    background: var(--rv-surface);
    color: var(--rv-text);
    font-weight: 600;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.18);
  }
  :host([dark]) .tabs-wrap > .seg.compact.more-tabs > button.on {
    background: color-mix(in srgb, var(--rv-surface) 84%, var(--rv-text));
  }
  .tabs-wrap > .tabs-fim.dir {
    border-radius: 0 13px 13px 0;
    background: linear-gradient(to right, transparent, var(--rv-surface-2) 62%);
  }
  .tabs-wrap > .tabs-fim.esq {
    border-radius: 13px 0 0 13px;
    background: linear-gradient(to left, transparent, var(--rv-surface-2) 62%);
  }
  @media (max-width: 400px) {
    .tabs-wrap > .seg.compact.more-tabs > button {
      padding: 0 6px;
      font-size: 14.5px;
    }
  }
  @media (max-width: 360px) {
    .tabs-wrap > .seg.compact.more-tabs {
      gap: 0;
      padding: 3px;
    }
    .tabs-wrap > .seg.compact.more-tabs > button {
      padding: 0 4px;
      font-size: 13.5px;
    }
  }
  /* every row with a title has its icon before it; no line between the options of a section (the icon marks where
     each one starts); the lists of data (with the square of the icon) keep the line */
  .label:has(> .lbl-ic),
  .flabel:has(> .lbl-ic) {
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .lbl-ic {
    flex: none;
    width: 18px;
    height: 18px;
    color: var(--rv-accent-ink, var(--rv-accent));
  }
  .row .grow:has(> .label > .lbl-ic) > .hint {
    padding-left: 26px;
    white-space: normal;
  }
  .panel > .row:not(:has(> .tile)):not(:has(> .em-icon)),
  #periodos > .row {
    border-top: 0;
  }
  /* the sub-options (the state and the choice of the AI under Usar IA, the last use under the CorrerIA): in a box
     under the switch, to see whose they are */
  .sub-op {
    padding: 0 0 14px 26px;
  }
  .sub-box {
    padding: 12px 14px 14px;
    border: 1px solid var(--rv-line);
    border-radius: 14px;
    background: var(--rv-surface-2);
  }
  .sub-box > .ai-state {
    padding: 0;
    margin: 0;
    background: none;
  }
  .sub-box .steps-box {
    margin-top: 14px;
  }
  .sub-box > .ai-actions {
    margin-top: 12px;
  }
  @media (max-width: 360px) {
    .sub-op {
      padding-left: 10px;
    }
    .sub-box {
      padding: 10px;
    }
  }
  /* the title of each screen and each window with its icon */
  .page-title:has(> .page-ic) {
    display: flex;
    align-items: center;
    gap: 12px;
  }
  .page-title > .page-ic {
    width: 42px;
    height: 42px;
    border-radius: 12px;
  }
  .page-title > .page-ic .i {
    width: 23px;
    height: 23px;
  }
  .sheet-head h3:has(> .sh-ic) {
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .sh-ic {
    flex: none;
    width: 30px;
    height: 30px;
    padding: 6px;
    border-radius: 9px;
    background: var(--rv-accent-soft);
    color: var(--rv-accent-ink, var(--rv-accent));
  }
  .text-btn:has(> .i) {
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }
  .text-btn > .i {
    width: 16px;
    height: 16px;
    flex: none;
  }
  .text-btn.inline:has(> .i) {
    vertical-align: middle;
  }
  .pick > .i + span {
    min-width: 0;
  }
  .toast button,
  .cam-done {
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }
  .toast button .i,
  .cam-done .i {
    width: 18px;
    height: 18px;
  }
  /* every card with a heading folds: a tap on the heading, the arrow at the end (kept on the device) */
  .panel.dobra > .mais-head {
    cursor: pointer;
    user-select: none;
    -webkit-tap-highlight-color: transparent;
  }
  .panel.dobra > .mais-head::after {
    content: "";
    flex: none;
    width: 20px;
    height: 20px;
    margin-left: auto;
    background: var(--rv-muted);
    -webkit-mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E") center / 20px no-repeat;
    mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E") center / 20px no-repeat;
    transition: transform 0.2s;
  }
  .panel.dobra > .mais-head:has(> .mh-count)::after {
    margin-left: 0;
  }
  .panel.dobra.fechada > .mais-head::after {
    transform: rotate(-90deg);
  }
  .panel.dobra.fechada > :not(.mais-head) {
    display: none !important;
  }
  .panel.dobra.fechada > .mais-head {
    padding-bottom: 16px;
  }
  .panel.dobra > .mais-head:focus-visible {
    outline: 2px solid var(--rv-accent);
    outline-offset: 2px;
    border-radius: 10px;
  }
  /* Sensores no Home Assistant: the entities, one per line, in the box under Criar sensores (like the ResolvIA) */
  .sensor-list {
    display: grid;
    gap: 2px;
  }
  .sub-box.sensor-list {
    padding: 4px 14px;
  }
  .sensor-row {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 2px 10px;
    padding: 9px 0;
    border-top: 1px solid var(--rv-line);
    font-size: 13.5px;
    color: var(--rv-muted);
  }
  .sensor-row:first-child {
    border-top: 0;
  }
  .sensor-row code {
    font-size: 13px;
    padding: 1px 6px;
    border-radius: 6px;
    background: var(--rv-bg);
    color: var(--rv-text);
    overflow-wrap: anywhere;
  }
  /* 1.23.0: three buttons (Colar, Como está, Organizar): the two first side by side and the main one under them, all
     of the same height, as in the other apps */
  .sheet-actions.tri {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
  }
  .sheet-actions.tri > .btn {
    min-width: 0;
    white-space: nowrap;
  }
  .sheet-actions.tri > .btn.primary {
    grid-column: 1 / -1;
  }

  /* 1.61.0: no computador, o foco do teclado aparece nas escolhas das janelas (as setas andam entre elas) */
  .sheet:focus {
    outline: none;
  }
  .sheet button:focus-visible,
  .sheet [role="radio"]:focus-visible {
    outline: 2px solid var(--rv-accent);
    outline-offset: 2px;
  }

  /* 1.73.0 (o PADROES.md, «O contorno do foco só com o teclado»; o dono: "percebi que o foco em vários campos fica muito
     estranho", com o print de uma linha de categoria e do Adicionar link): o contorno só com o teclado (o data-foco="teclado"
     que o teclas.js põe no host), na cor do app, 2 px, com os cantos do próprio elemento; nas linhas de lista, por dentro.
     Com o mouse e o dedo, e no foco que o app põe de volta depois de desenhar a tela, nada (o campo de texto fica com a borda). */
  .more-row:focus-visible,
  .cat-row:focus-visible,
  .side-link:focus-visible,
  .side-list:focus-visible,
  .row:focus-visible,
  .menu-row:focus-visible,
  .day-row:focus-visible,
  .grp-h:focus-visible {
    outline-offset: -2px;
  }
  :host(:not([data-foco="teclado"])) :focus-visible,
  :host(:not([data-foco="teclado"])) .switch input:focus-visible + .track {
    outline: none !important;
  }

  /* 1.73.0 (o dono: "pq o relatório do inventaria trás e deixa o menu lateral…"; "Igual ao InventarIA"): a tela do
     Relatório, como a do InventarIA: as escolhas e o Baixar PDF lado a lado, e o relatório embaixo (o <rel-corpo>) */
  .rep-tools {
    display: grid;
    grid-template-columns: repeat(var(--n, 2), minmax(0, 1fr));
    gap: 18px 8px;  /* 1.84.0: um embaixo do outro, 18 px, como entre os blocos (o PADROES.md, «Espaçamentos») */
    margin: 0;
    max-width: calc(280px * var(--n, 2));
  }
  .rep-tools .btn {
    justify-content: center;
    min-width: 0;
    text-decoration: none;
  }
  .rep-tools .btn[aria-disabled="true"] {
    opacity: 0.6;
    pointer-events: none;
  }
  .rep-tools .select {
    min-width: 0;
    width: 100%;
  }
  @media (max-width: 560px) {
    .rep-tools {
      grid-template-columns: minmax(0, 1fr);
    }
  }
  rel-corpo {
    display: block;
    margin-top: 18px;
  }

  /* 1.79.1 (o dono, com o print do alto: "os botoes tem tamanhos diferentes (altura diferente)"): no computador, o
     Conversar, o Falar e os outros botões redondos do alto com 50 px, a altura do Adicionar (o PADROES.md, «uma altura
     só»); sem o nome, o círculo também com 50. O nome de todos com a mesma letra (14 px, peso 600) e, no Adicionar, o texto
     branco no laranja (o .btn.sm, que vem depois do .btn.nova, deixava o texto escuro) */
  @media (min-width: 1000px) {
    .top-acts .mic-top {
      height: 50px;
      min-width: 50px;
      font-size: 14px;
      font-weight: 600;
      line-height: 1;
    }
  }
  .btn.nova.sm {
    color: #fff;
  }

  /* 1.84.0 (o dono, com o print da tela de uma lista do ResolvIA: "Gostei dessa linha abaixo do título principal lá em
     cima… coloca esse divisor do título em todos os apps"; o PADROES.md, «O alto das telas»): embaixo do título (e do nome do
     bloco), a linha de 6 px, com os cantos redondos, no cinza dos campos, na largura toda. Na Tela cheia, não. */
  :host(:not([full])) .page > .detail-head::after {
    margin: 14px 8px 0 12px;
  }
  :host(:not([full])) .page > .detail-head {
    margin-bottom: 18px;
  }
  :host(:not([full])) .page > .brand-head::after,
  :host(:not([full])) .page > .detail-head::after {
    content: "";
    display: block;
    grid-column: 1 / -1;
    height: 6px;
    margin-top: 14px;
    border-radius: 3px;
    background: var(--rv-surface-2);
  }
`;var ji="https://github.com/diegozapella63",tr=[["CronologIA","cronologia-ha","calendar-days","Agenda da fam\xEDlia, rem\xE9dios, rotinas e placar."],["ResolvIA","resolvia-ha","list-checks","Listas de tarefas com prazos, pontos e repeti\xE7\xE3o."],["GerencIA","gerencia-ha","wallet","Finan\xE7as da casa: caixa, cart\xF5es e investimentos."],["InventarIA","inventario-ha","package","Invent\xE1rio da casa: c\xF4modos, itens e valores."],["EconomIA","economia-ha","receipt","Lista de compras com o melhor pre\xE7o perto de casa."],["MemorIA","memoria-ha","book-open","Cadernos de anota\xE7\xE3o que abrem na hora certa."],["OdisseIA","odisseia","clapperboard","Filmes, s\xE9ries e jogos: o que ver, jogar e onde."],["CorrerIA","correria-ha","message-circle","Pergunte e pe\xE7a a qualquer app, no chat ou no WhatsApp."]],Rt=o=>d`<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ct(G[o]||G.info)}</svg>`,er=o=>d`<span class="ab-wm">${o.slice(0,-2)}<span>${o.slice(-2)}</span></span>`,Bi=(o,t,e)=>d`<a class=${e} href=${o} target="_blank" rel="noopener">${t}</a>`;function Hi({app:o,version:t}){return d`<div class="about">
    <div class="about-hero">
      <span class="ab-mark" aria-hidden="true">${Rt("zap")}</span>
      <h2 class="ab-name">Correr<span>IA</span> Code</h2>
      <p class="ab-what">desenvolvimento de softwares</p>
      <p class="ab-tag">Feito na correria, rodado pela IA.</p>
    </div>

    <div class="panel about-why">
      <div class="mais-head"><span class="mais-ic" aria-hidden="true">${Rt("hourglass")}</span><h2>Por que CorrerIA?</h2></div>
      <p>Porque eu sou um programador sem tempo: vivo na correria. Então eu uso a IA para rodar tudo isso aqui. Ela escreve, testa e publica; eu dou as ideias e reclamo dos botões tortos.</p>
    </div>

    <div class="panel">
      <div class="mais-head"><span class="mais-ic" aria-hidden="true">${Rt("layers")}</span><h2>Os apps</h2></div>
      <ul class="about-apps" aria-label="Os apps">
        ${tr.map(([e,a,i,r])=>d`<li>
            ${Bi(`${ji}/${a}`,d`<span class="mais-ic" aria-hidden="true">${Rt(i)}</span>
                <span class="mb"><b class="ab-app">${er(e)}${e===o?d`<em class="ab-here">Este app · v${t}</em>`:""}</b><span>${r}</span></span>
                ${Rt("external-link")}`,`ab-row${e===o?" here":""}`)}
          </li>`)}
      </ul>
    </div>

    ${Bi(ji,d`${Rt("external-link")}Meu GitHub`,"btn primary ab-github")}
  </div>`}var Vi=Gt`
  .about-hero {
    position: relative;
    overflow: hidden;
    text-align: center;
    padding: 30px 20px 26px;
    margin-bottom: 18px;
    border-radius: 22px;
    border: 1px solid var(--rv-line);
    background:
      radial-gradient(120% 90% at 50% 0%, var(--rv-accent-soft), transparent 70%),
      var(--rv-surface);
  }
  .ab-mark {
    display: inline-grid;
    place-items: center;
    width: 58px;
    height: 58px;
    border-radius: 18px;
    background: var(--rv-accent);
    color: var(--rv-on-accent);
    transform: rotate(-8deg);
    box-shadow: 0 10px 24px -12px var(--rv-accent);
  }
  .ab-mark .i {
    width: 30px;
    height: 30px;
    fill: currentColor;
    stroke-width: 1.4;
  }
  .ab-name {
    margin: 16px 0 4px;
    font-family: var(--rv-display);
    font-size: 34px;
    font-weight: 700;
    line-height: 1.05;
    color: var(--rv-text);
  }
  .ab-name span,
  .ab-wm span {
    color: var(--rv-accent-ink);
  }
  .ab-what {
    margin: 0;
    color: var(--rv-muted);
    font-size: 13px;
    font-weight: 600;
    letter-spacing: 0.14em;
    text-transform: uppercase;
  }
  @media (max-width: 360px) {
    .ab-what {
      font-size: 11px;
      letter-spacing: 0.06em;
    }
  }
  .ab-tag {
    margin: 14px 0 0;
    color: var(--rv-text);
    font-size: 16px;
    font-style: italic;
  }
  .about-why p {
    margin: 0 0 16px;
    color: var(--rv-text);
    font-size: 15.5px;
    line-height: 1.55;
  }
  .about-apps {
    list-style: none;
    margin: 0 0 6px;
    padding: 0;
  }
  .ab-row {
    display: flex;
    align-items: center;
    gap: 14px;
    min-height: 68px;
    padding: 10px 0;
    color: inherit;
    text-decoration: none;
    border-top: 1px solid var(--rv-line);
  }
  .about-apps > li:first-child > .ab-row {
    border-top: 0;
  }
  .ab-row .mb {
    flex: 1;
    min-width: 0;
    display: grid;
    gap: 2px;
  }
  .ab-row b {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 4px 8px;
    font-family: var(--rv-display);
    font-size: 18px;
    font-weight: 600;
    line-height: 1.2;
  }
  .ab-row .mb > span {
    color: var(--rv-muted);
    font-size: 14px;
    line-height: 1.35;
  }
  .ab-row > .i {
    flex: none;
    width: 18px;
    height: 18px;
    color: var(--rv-faint);
  }
  .ab-here {
    font-family: var(--rv-body, inherit);
    font-size: 12px;
    font-style: normal;
    font-weight: 600;
    color: var(--rv-accent-ink);
    background: var(--rv-accent-soft);
    border-radius: 999px;
    padding: 2px 8px;
  }
  .ab-github {
    display: flex;
    width: 100%;
    margin: 4px 0 8px;
    text-decoration: none;
  }
  .ab-github .i {
    width: 19px;
    height: 19px;
  }
`;var da="M8 0h20a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8L0 13V7z",ar="M9.7 10a2.7 2.7 0 1 0-5.4 0a2.7 2.7 0 1 0 5.4 0z";function Ui(o,t=new Date){let e=o.filter(i=>i.id!=="grafite"),a=Math.floor(Date.UTC(t.getFullYear(),t.getMonth(),t.getDate())/864e5);return e[(a%e.length+e.length)%e.length]}function Wi({theme:o,onTheme:t,icon:e}){return d`<div class="seg themes" role="radiogroup" aria-label="Tema">
    ${[["auto","Sistema","smartphone"],["light","Claro","sun"],["dark","Escuro","moon"]].map(([a,i,r])=>d`<button type="button" class=${o===a?"on":""} role="radio" aria-checked=${o===a?"true":"false"} @click=${()=>t(a)}>${e(r)}<span>${i}</span></button>`)}
  </div>`}function Yi({palette:o,value:t,onPick:e}){return d`<div class="tag-swatches" role="radiogroup" aria-label="Cor do app">
    ${o.map(a=>d`<button type="button" class="tsw ${t===a.id?"on":""}" role="radio" aria-checked=${t===a.id?"true":"false"} style="--a:${a.fill}" @click=${()=>e(a.id)}>
        <svg viewBox="-5 -5 40 30" aria-hidden="true"><path class="sw-ring" d=${da}></path><path class="sw-gap" d=${da}></path><path class="sw-fill" d=${da+ar}></path><path class="sw-check" d="m14.6 10.3 3.2 3.2 6.5-6.9"></path></svg>
        <span>${a.label}</span>
      </button>`)}
  </div>`}var Ji=`
  .seg.themes { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); width: 100%; margin: 2px 0 18px; }
  .seg.themes { min-height: 50px; }
  .seg.themes button { display: flex; flex-direction: row; align-items: center; justify-content: center; gap: 7px; height: auto; min-height: 0; padding: 0 6px; font-size: 15px; }
  .seg.themes button .i { width: 18px; height: 18px; margin: 0; flex: none; }
  @media (max-width: 380px) { .seg.themes button .i { display: none; } }
  .seg.themes button.on .i { color: inherit; }
  .tag-swatches { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 4px; margin: 0 -6px 14px; } /* 4 por linha: as 12 em 3 linhas cheias (o PADROES.md) */
  .tsw { --sw-bg: var(--rv-surface); position: relative; display: grid; justify-items: center; gap: 4px; padding: 8px 2px 7px; border-radius: 10px; background: var(--sw-bg); cursor: pointer; -webkit-tap-highlight-color: transparent; min-width: 0; }
  .tsw svg { width: 48px; height: 36px; overflow: visible; }
  .tsw .sw-fill { fill: var(--a); fill-rule: evenodd; stroke: color-mix(in srgb, var(--a) 80%, #000); stroke-width: 1; }
  .tsw .sw-ring, .tsw .sw-gap, .tsw .sw-check { fill: none; stroke-linejoin: round; stroke-linecap: round; visibility: hidden; }
  .tsw .sw-ring { stroke: var(--rv-text); stroke-width: 7; }
  .tsw .sw-gap { stroke: var(--sw-bg); stroke-width: 3.6; }
  .tsw .sw-check { stroke: rgba(20, 20, 20, 0.85); stroke-width: 2.4; }
  .tsw span { font-size: 13px; line-height: 1.2; color: var(--rv-muted); white-space: nowrap; letter-spacing: -0.01em; }
  @media (max-width: 420px) { .tsw span { font-size: 12px; } .tag-swatches { margin: 0 -10px 14px; gap: 2px; } }
  .tsw.on .sw-ring, .tsw.on .sw-gap, .tsw.on .sw-check { visibility: visible; }
  .tsw.on span { color: var(--rv-text); font-weight: 600; }
  .tsw:focus-visible { outline: 2px solid var(--rv-accent); outline-offset: 0; }
`;var ir="(min-width: 1000px)";function Ki(o,t=""){if(!o.touches||o.touches.length!==1||window.matchMedia&&window.matchMedia(ir).matches)return null;let e=o.touches[0];if(e.clientX<24||e.clientX>window.innerWidth-24)return null;let a=`input, textarea, select, [contenteditable], .grip, [data-noswipe]${t?`, ${t}`:""}`;for(let i of o.composedPath()){if(i===o.currentTarget)break;if(!(i instanceof Element))continue;if(i.matches(a))return null;let r=getComputedStyle(i);if((r.overflowX==="auto"||r.overflowX==="scroll")&&i.scrollWidth>i.clientWidth+2)return null}return{x:e.clientX,y:e.clientY,at:Date.now()}}function Zi(o,t){if(!t||!o.changedTouches||!o.changedTouches.length)return 0;let e=o.changedTouches[0],a=e.clientX-t.x,i=e.clientY-t.y;return Math.abs(a)<70||Math.abs(a)<Math.abs(i)*2||Date.now()-t.at>800?0:a<0?1:-1}async function pa(o,t,e){for(let i=0;i<30&&o._view().name!==t;i++)await new Promise(r=>setTimeout(r,16));await o.updateComplete;let a=o.renderRoot.querySelector("main > .page, main > section");!a||!a.animate||window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches||a.animate([{opacity:0,transform:`translateX(${e>0?40:-40}px)`},{opacity:1,transform:"none"}],{duration:280,easing:"cubic-bezier(0.2, 0.8, 0.2, 1)"})}var Q={quick:!1,editing:null,menu:!1,fonte:""},Ae=()=>Object.assign(Q,{quick:!1,editing:null,menu:!1}),Gi=()=>!!(Q.quick||Q.editing||Q.menu),Xi=()=>typeof matchMedia=="function"&&matchMedia("(hover: none) and (pointer: coarse)").matches,qt=6;function to(o){let t=Array.from(o&&o.clipboardData&&o.clipboardData.files||[]).filter(e=>/^image\//.test(e.type)||e.type==="application/pdf");return t.length?(o.preventDefault(),Q.fonte||(Q.fonte="arquivo"),t):null}async function Me(o,t=[]){let e=t.slice(),a=r=>new Promise((s,n)=>{let l=new FileReader;l.onload=()=>s(String(l.result).split(",")[1]||""),l.onerror=()=>n(l.error),l.readAsDataURL(r)}),i=[];for(let r of Array.from(o||[])){let s=r.type==="application/pdf"||/\.pdf$/i.test(r.name||"");if(!s&&r.type&&!/^image\//.test(r.type)){i.push("Escolha uma foto ou um PDF.");continue}if(e.length>=qt){i.push(`At\xE9 ${qt} arquivos por mensagem.`);break}if(s){if(r.size>15*1024*1024){i.push("Arquivo grande demais (at\xE9 15 MB).");continue}e.push({nome:r.name||"arquivo.pdf",pdf:!0,mime:"application/pdf",data:await a(r),url:""});continue}try{let n=await createImageBitmap(r,{imageOrientation:"from-image"}),l=Math.min(1,1600/Math.max(n.width,n.height)),c=document.createElement("canvas");c.width=Math.max(1,Math.round(n.width*l)),c.height=Math.max(1,Math.round(n.height*l));let p=c.getContext("2d");p.fillStyle="#fff",p.fillRect(0,0,c.width,c.height),p.drawImage(n,0,0,c.width,c.height),n.close&&n.close();let m=await new Promise(h=>c.toBlob(h,"image/jpeg",.86));e.push({nome:r.name||`Foto ${e.length+1}.jpg`,pdf:!1,mime:"image/jpeg",data:await a(m),url:URL.createObjectURL(m)})}catch{i.push("N\xE3o deu para abrir esta foto. Use JPG ou PNG.")}}return{files:e,error:i[0]||""}}function or(o,t=[]){try{let e=JSON.parse(localStorage.getItem(`${o}-perguntas`)||"null");if(Array.isArray(e))return e.filter(a=>typeof a=="string"&&a.trim())}catch{}return t}function Qi(o,t){try{t==null?localStorage.removeItem(`${o}-perguntas`):localStorage.setItem(`${o}-perguntas`,JSON.stringify(t))}catch{}}function eo(o){try{let t=JSON.parse(localStorage.getItem(`${o}-perguntas-fechadas`)||"[]");return new Set(Array.isArray(t)?t:[])}catch{return new Set}}function sr(o,t){let e=eo(o);e.has(t)?e.delete(t):e.add(t);try{localStorage.setItem(`${o}-perguntas-fechadas`,JSON.stringify([...e]))}catch{}}function ao({lit:o,icon:t,app:e="",messages:a=[],draft:i="",busy:r=!1,error:s="",voice:n=null,examples:l=[],models:c=[],files:p=[],onDraft:m,onSend:h,onMic:b,onMicCancel:f,onAction:v,onAll:w,onClear:E,onClose:k,onAttach:I=null,onFileRemove:S=()=>{},onRedraw:A=()=>{}}){let{html:$,nothing:T}=o,F=()=>{let O=(i||"").trim();(O||p.length)&&!r&&h(O)},D=e?or(e,l):l,u=O=>(Object.assign(Q,O),A()),_=O=>{u({quick:!1}),h(O)},y=()=>{let O=Q.editing;if(O){let M=z=>{let j=(O.draft||"").trim(),U=z&&z.closest(".chat-ed-new")&&z.closest(".chat-ed-new").querySelector("input");U&&(U.value=""),j&&u({editing:{list:[...O.list,j],draft:""}})},q=eo(e),L=(z,j,U,K="")=>$`<button type="button" class="chat-ed-h chat-ed-dobra ${K}" data-dobra=${z} aria-expanded=${q.has(z)?"false":"true"} @click=${()=>(sr(e,z),u({}))}>${t(j)}<span>${U}</span><span class="chat-ed-seta">${t("chevron-down")}</span></button>`;return $`<div class="chat-ed">
        ${L("prontas","pencil",`Perguntas prontas (${O.list.length})`)}
        ${q.has("prontas")?T:$`${O.list.map((z,j)=>$`<div class="chat-ed-row">
            <textarea class="chat-ed-txt" rows=${Math.min(4,Math.max(1,Math.ceil(z.length/32)))} maxlength="120" data-size="off" enterkeyhint="done" aria-label=${`Mudar \u201C${z}\u201D`} .value=${z}
              @input=${U=>O.list[j]=U.target.value} @keydown=${U=>{U.key==="Enter"&&(U.preventDefault(),U.target.blur())}}></textarea>
            <button type="button" class="icon-btn" aria-label=${`Tirar \u201C${z}\u201D`} @click=${()=>u({editing:{...O,list:O.list.filter((U,K)=>K!==j)}})}>${t("x")}</button></div>`)}
        <div class="chat-ed-new">
          <input type="text" maxlength="120" .value=${O.draft||""} placeholder="Nova pergunta" aria-label="Nova pergunta" enterkeyhint="done"
            @input=${z=>O.draft=z.target.value} @keydown=${z=>{z.key==="Enter"&&(z.preventDefault(),M(z.target))}} />
          <button type="button" class="btn nova sm" @click=${z=>M(z.currentTarget)}>${t("plus")}Adicionar</button>
        </div>`}
        ${(z=>z.length?$`${L("mais","sparkles",`Mais perguntas (${z.length})`,"chat-ed-mais")}
          ${q.has("mais")?T:z.map(j=>$`<button type="button" class="chat-ed-row chat-ed-modelo" aria-label=${`P\xF4r \u201C${j}\u201D`} @click=${()=>u({editing:{...O,list:[...O.list,j]}})}><span>${j}</span><span class="chat-ed-mais-ic">${t("plus")}</span></button>`)}`:T)(c.filter((z,j)=>c.indexOf(z)===j&&!O.list.includes(z)))}
        <div class="chat-ed-acts">
          <button type="button" class="btn outline sm" @click=${()=>(Qi(e,null),u({editing:{list:l.slice(),draft:""}}))}>${t("rotate-ccw")}Padrão</button>
          <button type="button" class="btn primary sm" @click=${()=>{let z=O.list.map(j=>String(j||"").trim()).filter(Boolean).concat((O.draft||"").trim()?[(O.draft||"").trim()]:[]);Qi(e,z.join(`
`)===l.join(`
`)?null:z),u({editing:null})}}>${t("check")}Pronto</button>
        </div>
      </div>`}return $`<div class="chat-ex">${D.map(M=>$`<button type="button" class="pick" @click=${()=>_(M)}>${t("sparkles")}<span>${M}</span></button>`)}</div>
      ${e?$`<button type="button" class="text-btn chat-ed-open" @click=${()=>u({editing:{list:D.slice(),draft:""}})}>${t("pencil")}Editar perguntas</button>`:T}`},C=(O,M,q,L)=>$`<div class="chat-act ${q.state||"todo"}">
    <span class="chat-act-ic">${t(q.state==="done"?"check":q.state==="failed"?"circle-alert":q.icon||"sparkles")}</span>
    <span class="chat-act-tx">${q.label}${q.note?$`<small>${q.note}</small>`:T}</span>
    ${q.state==="done"?$`<span class="chat-act-ok">Feito</span>`:q.state==="doing"?$`<span class="chat-act-ok">…</span>`:$`<button type="button" class="btn primary sm" @click=${()=>v(M,L)}>${t(q.state==="failed"?"rotate-ccw":"check")}${q.state==="failed"?"Tentar de novo":"Fazer"}</button>`}
  </div>`,R=(O,M)=>{let q=(O.actions||[]).filter(z=>z.state!=="done"&&z.state!=="doing").length,L=O.role==="user"&&Array.isArray(O.anexos)?O.anexos:[];return $`<div class="chat-msg ${O.role==="user"?"me":"ia"}">
      ${O.text||L.length?$`<div class="chat-bubble">${L.map(z=>$`<span class="chat-arq">${t("paperclip")}${z}</span>`)}${O.text||""}</div>`:T}
      ${(O.actions||[]).length?$`<div class="chat-acts">
            ${O.actions.map((z,j)=>C(O,M,z,j))}
            ${q>1?$`<button type="button" class="btn outline sm chat-all" @click=${()=>w(M)}>${t("check")}Fazer todas (${q})</button>`:T}
          </div>`:T}
    </div>`},P=n&&n.on,W=!!I&&!P,it=W&&Q.menu,at=O=>(u({menu:!1,fonte:O}),I(O)),et=!!(n&&n.ready)&&(P||!(i||"").trim()&&!p.length),H=!!(n&&n.ready)&&!P&&p.length>0&&!(i||"").trim();return $`<div class="chat">
    <div class="chat-head">
      <span class="chat-title">${t("message-circle")}Conversa</span>
      ${a.length?$`<button type="button" class="text-btn chat-nova" aria-label="Nova conversa" @click=${()=>E()}>${t("plus")}<span>Nova conversa</span></button>`:T}
      <button type="button" class="icon-btn" tabindex="-1" aria-label="Fechar" @click=${()=>k()}>${t("x")}</button>
    </div>
    <div class="chat-log">
      ${a.length?a.map(R):D.length||e?$`<div class="chat-empty">${y()}</div>`:T}
      ${r?$`<div class="chat-msg ia"><div class="chat-bubble typing"><i></i><i></i><i></i></div></div>`:T}
      ${s?$`<div class="chat-error">${t("circle-alert")}<span>${s}</span></div>`:T}
    </div>
    ${a.length&&(Q.quick||Q.editing)?$`<div class="chat-quick">${y()}</div>`:T}
    ${it?$`<div class="chat-menu" role="menu">
          <button type="button" class="chat-op" role="menuitem" @click=${()=>at("camera")}>${t("camera")}Tirar foto</button>
          <button type="button" class="chat-op" role="menuitem" @click=${()=>at("fotos")}>${t("images")}Escolher fotos</button>
          <button type="button" class="chat-op" role="menuitem" @click=${()=>at("arquivo")}>${t("file-text")}Escolher arquivo</button>
        </div>`:T}
    ${p.length?$`<div class="chat-files">${p.map((O,M)=>$`<div class="chat-file">${O.pdf?$`<span class="chat-pdf">${t("file-text")}</span>`:$`<img src=${O.url} alt="" />`}<span class="chat-file-n">${O.nome}</span><button type="button" class="icon-btn" aria-label=${`Tirar ${O.nome}`} @click=${()=>S(M)}>${t("x")}</button></div>`)}${W&&p.length<qt?$`<button type="button" class="chat-mais" @click=${()=>I(Q.fonte||"fotos")}>${t("plus")}<span>Adicionar mais</span></button>`:T}</div>`:T}
    <form class="chat-input" @submit=${O=>(O.preventDefault(),F())}>
      ${W?$`<button type="button" class="icon-btn chat-clip ${it?"on":""}" aria-label="Anexar" title="Anexar" aria-expanded=${it?"true":"false"} ?disabled=${r} @click=${()=>u({menu:!Q.menu,quick:!1,editing:null})}>${t("paperclip")}<span class="cb-n">Anexar</span></button>`:T}
      ${P&&f?$`<button type="button" class="icon-btn chat-cancel" aria-label="Cancelar: não enviar o que falei" title="Cancelar" @click=${()=>f()}>${t("x")}<span class="cb-n">Cancelar</span></button>`:T}
      <textarea rows="1" data-size="off" .value=${i} placeholder=${P?"Ouvindo\u2026":"Pergunte o que quiser"} aria-label="Mensagem para a IA" ?disabled=${P}
        enterkeyhint=${Xi()?"enter":"send"}
        @input=${O=>m(O.target.value)}
        @keydown=${O=>{O.key==="Enter"&&!O.shiftKey&&!O.isComposing&&!Xi()&&(O.preventDefault(),F())}}></textarea>
      ${a.length&&(D.length||e)&&!P&&!p.length?$`<button type="button" class="icon-btn chat-qbtn ${Q.quick||Q.editing?"on":""}" aria-label="Perguntas prontas" aria-expanded=${Q.quick||Q.editing?"true":"false"} title="Perguntas prontas" @click=${()=>u({quick:!(Q.quick||Q.editing),editing:null,menu:!1})}>${t("sparkles")}<span class="cb-n">Perguntas prontas</span></button>`:T}
      ${H?$`<button type="button" class="icon-btn chat-mic chat-falar2" aria-label="Falar: junto com os arquivos" title="Falar" ?disabled=${r||n.starting} @click=${()=>b()}>${t("mic")}<span class="cb-n">Falar</span></button>`:T}
      ${et?$`<button type="button" class="icon-btn chat-mic ${P?"on":""}" aria-label=${P?"Pronto: enviar o que falei":"Falar"} ?disabled=${r||n.starting} @click=${()=>b()}>${t(P?"check":"mic")}<span class="cb-n">${P?"Pronto":"Falar"}</span></button>`:$`<button type="submit" class="icon-btn chat-send" aria-label="Enviar" ?disabled=${r||P||!((i||"").trim()||p.length)}>${t("send")}<span class="cb-n">Enviar</span></button>`}
    </form>
  </div>`}var io=`
  .chat { display: flex; flex-direction: column; height: min(78vh, 680px); margin: -4px -4px 0; }
  /* o PADROES.md (o dono: "o bot\xE3o de conversar deve abrir na lateral e n\xE3o em tela nova"): no computador, a Conversa \xE9 um
     painel na lateral direita, da altura da tela; a tela continua \xE0 vista. O app p\xF5e as classes sheet-chat e chat-scrim. */
  @keyframes chat-lado { from { transform: translateX(48px); opacity: 0; } to { transform: none; opacity: 1; } }
  @media (min-width: 1000px) {
    .sheet.sheet-chat { left: auto !important; right: 0 !important; top: 0 !important; bottom: 0 !important; width: 440px !important; max-width: 440px !important; height: auto !important; max-height: none !important; margin: 0 !important; border-radius: 0 !important; padding: 18px 20px 20px !important; border-left: 1px solid var(--rv-line); display: flex; flex-direction: column; animation-name: chat-lado !important; }
    .sheet.sheet-chat > .grab { display: none; }
    .sheet.sheet-chat .chat { flex: 1; min-height: 0; height: auto; margin: 0; }
    .scrim.chat-scrim { background: rgba(0, 0, 0, 0.12) !important; backdrop-filter: none !important; }
  }
  .chat-head { display: flex; align-items: center; gap: 10px; padding: 0 0 10px; }
  .chat-title { display: inline-flex; align-items: center; gap: 8px; flex: 1; font-weight: 700; font-size: 18px; }
  .chat-title .i { width: 30px; height: 30px; padding: 6px; border-radius: 9px; background: var(--rv-accent-soft); color: var(--rv-accent-ink, var(--rv-accent)); }
  .chat-head .text-btn { display: inline-flex; align-items: center; gap: 6px; white-space: nowrap; }
  @media (max-width: 340px) { .chat-nova span { display: none; } }
  .chat-head .text-btn .i { width: 16px; height: 16px; }
  .chat-log { flex: 1; overflow-y: auto; display: flex; flex-direction: column; gap: 10px; padding: 6px 2px 12px; overscroll-behavior: contain; }
  /* as perguntas prontas no meio da largura, uma por linha, como no CorrerIA (igual em todos os apps) */
  .chat-empty { margin: auto 0 0; color: var(--rv-muted); font-size: 15px; line-height: 1.45; text-align: center; }
  .chat-empty p { margin: 0 0 12px; }
  .chat-ex { display: flex; flex-direction: column; align-items: center; gap: 8px; }
  .chat-ex .pick { font-size: 14px; padding: 8px 12px; min-height: 0; max-width: 100%; display: inline-flex; align-items: center; gap: 6px; text-align: left; }
  .chat-ex .pick .i { width: 16px; height: 16px; flex: none; color: var(--rv-accent-ink, var(--rv-accent)); }
  .chat-msg { display: flex; flex-direction: column; gap: 6px; max-width: 88%; }
  .chat-msg.me { align-self: flex-end; align-items: flex-end; }
  .chat-msg.ia { align-self: flex-start; }
  .chat-bubble { padding: 10px 14px; border-radius: 18px; font-size: 15.5px; line-height: 1.42; white-space: pre-wrap; overflow-wrap: anywhere; }
  .chat-msg.me .chat-bubble { background: var(--rv-accent); color: var(--rv-on-accent, #fff); border-bottom-right-radius: 6px; }
  .chat-msg.ia .chat-bubble { background: color-mix(in srgb, var(--rv-muted) 14%, transparent); color: var(--rv-text); border-bottom-left-radius: 6px; }
  .chat-bubble.typing { display: inline-flex; gap: 5px; padding: 14px 16px; }
  .chat-bubble.typing i { width: 7px; height: 7px; border-radius: 50%; background: var(--rv-muted); animation: chat-dot 1.2s infinite ease-in-out; }
  .chat-bubble.typing i:nth-child(2) { animation-delay: 0.15s; }
  .chat-bubble.typing i:nth-child(3) { animation-delay: 0.3s; }
  @keyframes chat-dot { 0%, 80%, 100% { opacity: 0.25; transform: translateY(0); } 40% { opacity: 1; transform: translateY(-3px); } }
  .chat-acts { display: grid; gap: 8px; width: 100%; min-width: min(300px, 80vw); }
  .chat-act { display: flex; align-items: center; gap: 10px; padding: 8px 8px 8px 10px; border-radius: 14px; border: 1.5px solid var(--rv-line); }
  .chat-act.done { opacity: 0.7; }
  .chat-act.failed { border-color: var(--rv-late, #e5484d); }
  .chat-act-ic { width: 30px; height: 30px; border-radius: 9px; display: grid; place-items: center; flex: none; background: var(--rv-accent-soft); color: var(--rv-accent-ink, var(--rv-accent)); }
  .chat-act-ic .i { width: 16px; height: 16px; }
  .chat-act-tx { flex: 1; min-width: 0; display: flex; flex-direction: column; font-size: 14.5px; font-weight: 600; }
  .chat-act-tx small { font-weight: 400; font-size: 12.5px; color: var(--rv-muted); }
  .chat-act-ok { font-size: 13px; font-weight: 600; color: var(--rv-muted); padding: 0 8px; }
  .chat-act .btn.sm { min-height: 36px; padding: 0 14px; gap: 6px; }
  .chat-act .btn.sm .i, .chat-all .i { width: 16px; height: 16px; }
  .chat-all { justify-self: start; }
  .chat-error { display: flex; gap: 8px; align-items: flex-start; font-size: 14px; color: var(--rv-late, #e5484d); }
  .chat-error .i { width: 18px; height: 18px; flex: none; }
  .chat-input { display: flex; align-items: flex-end; gap: 8px; padding-top: 10px; border-top: 1px solid var(--rv-line); }
  .chat-input textarea { flex: 1; min-width: 0; resize: none; max-height: 120px; min-height: 46px; padding: 12px 14px; border-radius: 16px; border: 1.5px solid var(--rv-line-strong, var(--rv-line)); background: var(--rv-input-bg, transparent); color: var(--rv-text); font: inherit; font-size: 16px; line-height: 1.35; field-sizing: content; }
  .chat-input textarea:focus { outline: none; border-color: var(--rv-accent); }
  .chat-input .icon-btn { width: 46px; height: 46px; flex: none; border-radius: 14px; }
  /* PADROES.md (o dono, com o print da barra da Conversa larga: "em modo tela cheia pode colocar os labels nos bot\xF5es, isso vale para
     todos os apps"): com a barra larga (600 px ou mais), cada bot\xE3o com o nome ao lado do \xEDcone; estreita (o celular, a
     Conversa na lateral do computador), s\xF3 o \xEDcone */
  .chat-input { container-type: inline-size; }
  .chat-input .cb-n { display: none; }
  @container (min-width: 600px) {
    .chat-input .icon-btn:has(> .cb-n) { width: auto; display: inline-flex; align-items: center; justify-content: center; gap: 8px; padding: 0 16px 0 12px; font-size: 14px; font-weight: 600; line-height: 1; white-space: nowrap; }
    .chat-input .cb-n { display: inline; }
  }
  .chat-send { background: var(--rv-accent); color: var(--rv-on-accent, #fff); }
  .chat-send:disabled { opacity: 0.4; }
  .chat-mic.on { background: var(--rv-late, #e5484d); color: #fff; }
  .chat-qbtn.on, .chat-clip.on { background: var(--rv-accent-soft); color: var(--rv-accent-ink, var(--rv-accent)); }
  .chat-input textarea::placeholder { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .chat-menu { display: grid; gap: 2px; margin-top: 8px; padding: 6px; border-radius: 16px; border: 1.5px solid var(--rv-line); }
  .chat-op { display: flex; align-items: center; gap: 12px; min-height: 50px; padding: 0 12px; border-radius: 12px; font: inherit; font-size: 16px; color: var(--rv-text); text-align: left; background: none; border: 0; cursor: pointer; }
  .chat-op:active { background: var(--rv-accent-soft); }
  .chat-op .i { width: 20px; height: 20px; color: var(--rv-accent-ink, var(--rv-accent)); }
  .chat-files { display: grid; gap: 6px; margin-top: 8px; }
  .chat-file { display: flex; align-items: center; gap: 10px; padding: 4px 4px 4px 6px; border-radius: 12px; border: 1.5px solid var(--rv-line); font-size: 14px; }
  .chat-file img, .chat-file .chat-pdf { width: 36px; height: 36px; border-radius: 8px; object-fit: cover; flex: none; display: grid; place-items: center; color: var(--rv-accent-ink, var(--rv-accent)); }
  .chat-file-n { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .chat-file .icon-btn { width: 36px; height: 36px; flex: none; }
  .chat-mais { display: flex; align-items: center; justify-content: center; gap: 6px; min-height: 46px; border-radius: 12px; border: 1.5px dashed var(--rv-line-strong, var(--rv-line)); background: transparent; color: var(--rv-accent-ink, var(--rv-accent)); font: inherit; font-size: 14px; font-weight: 600; cursor: pointer; }
  .chat-mais svg { width: 18px; height: 18px; }
  .chat-arq { display: flex; align-items: center; gap: 6px; font-weight: 600; font-size: 14px; }
  .chat-arq .i { width: 15px; height: 15px; flex: none; }
  .chat-quick { max-height: 42vh; overflow-y: auto; padding: 10px 2px; border-top: 1px solid var(--rv-line); text-align: center; }
  .chat-ed-open { display: inline-flex; align-items: center; gap: 6px; margin-top: 10px; }
  .chat-ed-open .i { width: 16px; height: 16px; }
  .chat-ed { display: grid; gap: 8px; color: var(--rv-text); text-align: left; }
  .chat-ed-h { display: inline-flex; align-items: center; gap: 8px; font-weight: 700; font-size: 15px; }
  .chat-ed-h .i { width: 18px; height: 18px; color: var(--rv-accent-ink, var(--rv-accent)); }
  .chat-ed-dobra { display: flex; width: 100%; min-height: 40px; padding: 0; border: 0; background: none; color: inherit; font: inherit; font-weight: 700; font-size: 15px; text-align: left; cursor: pointer; -webkit-tap-highlight-color: transparent; }
  .chat-ed-dobra > span:not(.chat-ed-seta) { flex: 1; min-width: 0; }
  .chat-ed-seta { flex: none; display: grid; place-items: center; transition: transform 0.2s; }
  .chat-ed-dobra .chat-ed-seta .i { width: 20px; height: 20px; color: var(--rv-muted); }
  .chat-ed-dobra[aria-expanded="false"] .chat-ed-seta { transform: rotate(-90deg); }
  .chat-ed-dobra:focus-visible { outline: 2px solid var(--rv-accent); outline-offset: 4px; border-radius: 12px; }
  .chat-ed-row { display: flex; align-items: center; gap: 8px; padding: 4px 0 4px 12px; border-radius: 12px; border: 1.5px solid var(--rv-line); font-size: 14.5px; }
  .chat-ed-row span { flex: 1; min-width: 0; overflow-wrap: anywhere; }
  .chat-ed-txt { flex: 1; min-width: 0; min-height: 24px; padding: 6px 0; border: 0; background: none; color: inherit; font: inherit; font-size: 14.5px; line-height: 1.35; resize: none; field-sizing: content; overflow-wrap: anywhere; }
  .chat-ed-txt:focus { outline: none; }
  .chat-ed-row:has(.chat-ed-txt:focus) { border-color: var(--rv-accent); }
  .chat-ed-row .icon-btn { width: 40px; height: 40px; flex: none; }
  .chat-ed-new { display: flex; gap: 8px; }
  .chat-ed-mais { margin-top: 6px; }
  .chat-ed-modelo { width: 100%; background: none; color: inherit; font: inherit; font-size: 14.5px; text-align: left; cursor: pointer; border-style: dashed; padding-right: 0; }
  .chat-ed-mais-ic { width: 40px; height: 40px; flex: none !important; display: grid; place-items: center; color: var(--rv-accent-ink, var(--rv-accent)); }
  .chat-ed-mais-ic .i { width: 20px; height: 20px; }
  .chat-ed-new input { flex: 1; min-width: 0; min-height: 44px; padding: 0 12px; border-radius: 12px; border: 1.5px solid var(--rv-line-strong, var(--rv-line)); background: var(--rv-input-bg, transparent); color: var(--rv-text); font: inherit; font-size: 15px; }
  .chat-ed-new input:focus { outline: none; border-color: var(--rv-accent); }
  .chat-ed-acts { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
  .chat-ed .btn.sm { min-height: 44px; justify-content: center; gap: 6px; }
  .chat-ed .btn.sm .i { width: 16px; height: 16px; }
`;var oo=["dom","seg","ter","qua","qui","sex","s\xE1b"],so={mensagem:"Mensagens",fotos:"Fotos",sugestao:"Sugest\xF5es",conversa:"Conversa"},ro={erro:"erro",cota:"sem cota",formato:"resposta fora do formato"},wt=o=>String(o).padStart(2,"0"),ha=o=>`${o.getFullYear()}-${wt(o.getMonth()+1)}-${wt(o.getDate())}`,Ce=o=>{let[t,e,a]=o.split("-").map(Number);return new Date(t,e-1,a)},co=o=>String(Math.round(o*10)/10).replace(".",","),no=o=>o>=1e3?`${co(o/1e3)} mil`:String(Math.round(o||0)),lo=o=>`${o} ${o===1?"chamada":"chamadas"}`,rr=(o,t={})=>t[o]||(o||"").replace(/^ai_task\./,"").replace(/_/g," ")||"padr\xE3o do Home Assistant",nr=(o,t)=>{let e=new Date(o);if(!Number.isFinite(e.getTime()))return"";let a=`${wt(e.getHours())}:${wt(e.getMinutes())}`;return ha(e)===ha(t)?`hoje ${a}`:`${wt(e.getDate())}/${wt(e.getMonth()+1)} ${a}`},Ee=(o,t)=>d`<a href=${o} target="_blank" rel="noopener">${t}</a>`,lr=[[/google|gemini/,()=>d`Gemini: consumo e cota no ${Ee("https://aistudio.google.com/","Google AI Studio")}, em Dashboard › Usage; o saldo dos créditos, em Billing.`],[/openai|chatgpt|gpt/,()=>d`OpenAI: consumo e custo em ${Ee("https://platform.openai.com/usage","platform.openai.com/usage")}.`],[/anthropic|claude/,()=>d`Claude: consumo e custo no ${Ee("https://platform.claude.com/usage","Claude Console")}; o saldo dos créditos, em ${Ee("https://platform.claude.com/settings/billing","Billing")}.`]];function cr(o,t={}){let e=o.map(i=>`${i} ${t[i]||""}`).join(" ").toLowerCase(),a=lr.filter(([i])=>i.test(e));return a.length?a.map(([,i])=>d`<p class="uso-note">${i()}</p>`):d`<p class="uso-note">O consumo exato fica no painel do provedor da IA.</p>`}function po({u:o,day:t,onDay:e,head:a,app:i,using:r="",names:s={}}){if(!o||!o.hoje)return d`<div class="panel uso-panel" id="uso-ia">${a}<p class="panel-lead">Carregando…</p></div>`;let n=new Date,l=ha(n),c=k=>k.cota?d`<span class="s alert">${k.cota} ${k.cota>1?"vezes":"vez"} sem cota</span>`:k.erros?d`<span class="s alert">${k.erros} com erro</span>`:d`<span class="s">≈ ${no(k.tokens)} tokens</span>`,p=(k,I)=>d`<div class="uso-tile"><span class="k">${k}</span><span class="v">${I.chamadas||0}</span>${c(I)}</div>`,m=o.dias||[],h=Math.max(1,...m.map(k=>k.chamadas||0)),b=m.find(k=>k.dia===t)||m.find(k=>k.dia===l)||{dia:l,chamadas:0,erros:0,cota:0},f=k=>k.dia===l?"hoje":oo[Ce(k.dia).getDay()],v=o.semana&&o.semana.tipos||{},w=[...Object.keys(o.mes&&o.mes.ias||{}),...Object.keys(o.semana&&o.semana.ias||{}),...[].concat(r)].filter(Boolean),E=o.ultimas||[];return d`<div class="panel uso-panel" id="uso-ia">
    ${a}
    <div class="uso-tiles">${p("Hoje",o.hoje)}${p("7 dias",o.semana)}${p("Este m\xEAs",o.mes)}</div>
    <div class="uso-chart" role="group" aria-label="Chamadas de IA nos últimos 7 dias">
      ${m.map(k=>{let I=k.chamadas?Math.max(4,Math.round(k.chamadas/h*100)):0;return d`<button type="button" class="uso-bar ${k.dia===l?"today":""}" aria-pressed=${k.dia===b.dia?"true":"false"} aria-label="${f(k)}: ${lo(k.chamadas)}" @click=${()=>e(k.dia)}><i style="height:${I}%"></i></button>`})}
    </div>
    <div class="uso-days" aria-hidden="true">${m.map(k=>d`<span>${f(k)}</span>`)}</div>
    <p class="uso-cap" aria-live="polite">${b.dia===l?"Hoje":`${oo[Ce(b.dia).getDay()]}, ${wt(Ce(b.dia).getDate())}/${wt(Ce(b.dia).getMonth()+1)}`}: <b>${lo(b.chamadas)}</b>${b.erros?`, ${b.erros} com erro`:""}${b.cota?`, ${b.cota} sem cota`:""}.</p>
    ${Object.keys(v).length?d`<ul class="uso-kinds">${Object.keys(v).sort((k,I)=>v[I]-v[k]).map(k=>d`<li>${so[k]||k} <b>${v[k]}</b></li>`)}</ul>`:x}
    <details class="uso-last">
      <summary><svg class="uso-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" /><path d="M3 3v5h5" /><path d="M12 7v5l4 2" /></svg><span>Últimas chamadas${E.length?` (${E.length})`:""}</span><svg class="uso-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg></summary>
      <ul>
        ${E.length?E.map(k=>d`<li><b>${so[k.tipo]||k.tipo}</b><span>${rr(k.ia,s)}</span>${ro[k.resultado]?d`<span class="r-err">${ro[k.resultado]}</span>`:x}
                <span class="t">${co(k.segundos)} s · ≈ ${no(k.tokens)} tokens${k.imagens?` \xB7 ${k.imagens} ${k.imagens>1?"imagens":"imagem"}`:""} · ${nr(k.quando,n)}</span></li>`):d`<li>Nenhuma chamada ainda.</li>`}
      </ul>
    </details>
    ${cr(w,s)}
  </div>`}var ho=`
  .uso-tiles { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; padding: 4px 0 12px; }
  .uso-tile { background: var(--rv-bg); border-radius: 12px; padding: 10px 12px; display: flex; flex-direction: column; gap: 2px; min-width: 0; }
  .uso-tile .k { font-size: 12px; font-weight: 600; letter-spacing: 0.06em; text-transform: uppercase; color: var(--rv-muted); }
  .uso-tile .v { font-family: var(--rv-display); font-weight: 700; font-size: 30px; line-height: 1.05; color: var(--rv-text); font-variant-numeric: tabular-nums; }
  .uso-tile .s { font-size: 12.5px; color: var(--rv-muted); line-height: 1.3; }
  .uso-tile .s.alert { color: var(--rv-late); font-weight: 600; }
  .uso-chart { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 2px; align-items: end; height: 118px; padding-top: 6px; border-bottom: 1px solid var(--rv-line); }
  .uso-bar { display: flex; flex-direction: column; justify-content: flex-end; align-items: center; height: 100%; background: none; border: 0; padding: 0 4px; cursor: pointer; -webkit-tap-highlight-color: transparent; }
  .uso-bar i { display: block; width: 100%; max-width: 26px; min-height: 2px; border-radius: 4px 4px 0 0; background: var(--rv-accent); opacity: 0.45; }
  .uso-bar.today i, .uso-bar[aria-pressed="true"] i { opacity: 1; }
  .uso-bar:focus-visible { outline: 2px solid var(--rv-accent); outline-offset: 2px; border-radius: 4px; }
  .uso-days { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 2px; font-size: 12px; color: var(--rv-muted); text-align: center; padding-top: 4px; }
  .uso-cap { font-size: 13.5px; color: var(--rv-muted); margin: 0; padding: 8px 0 10px; }
  .uso-cap b { color: var(--rv-text); font-weight: 600; }
  .uso-kinds { display: flex; flex-wrap: wrap; gap: 5px; padding: 0 0 10px; margin: 0; list-style: none; }
  .uso-kinds li { font-size: 12.5px; padding: 2px 8px; border: 1px solid var(--rv-line); border-radius: 6px; color: var(--rv-muted); }
  .uso-kinds b { color: var(--rv-text); font-weight: 600; }
  .uso-last { padding: 2px 0 8px; }
  .uso-last summary { display: flex; align-items: center; gap: 8px; list-style: none; font-size: 14.5px; font-weight: 600; color: var(--rv-accent-ink); cursor: pointer; padding: 6px 0; }
  .uso-last summary::-webkit-details-marker { display: none; }
  .uso-last summary .uso-ic { width: 18px; height: 18px; flex: none; }
  .uso-last summary .uso-chev { width: 18px; height: 18px; flex: none; margin-left: auto; color: var(--rv-muted); transition: transform 0.2s; transform: rotate(-90deg); }
  .uso-last[open] summary .uso-chev { transform: none; } /* PADROES.md: fechado, a seta para o lado; aberto, para baixo */
  .uso-last ul { list-style: none; margin: 0; padding: 0; }
  .uso-last li { display: flex; flex-wrap: wrap; gap: 2px 10px; align-items: baseline; font-size: 13px; padding: 7px 0; border-top: 1px solid var(--rv-line); color: var(--rv-muted); }
  .uso-last li b { color: var(--rv-text); font-weight: 600; }
  .uso-last li .r-err { color: var(--rv-late); font-weight: 600; }
  .uso-last li .t { flex-basis: 100%; font-size: 12.5px; }
  .uso-note { font-size: 13px; line-height: 1.5; color: var(--rv-muted); margin: 0 0 10px; }
  .uso-note:last-child { margin-bottom: 16px; }
  .uso-note a { color: var(--rv-accent-ink); }
  .uso-note code { font-size: 12px; }
`;var zt=class{constructor(t){this.onLevel=t,this.chunks=[],this.length=0,this.rate=16e3}async start(){let t=navigator.mediaDevices;if(!t||!t.getUserMedia)throw Object.assign(new Error("no_api"),{name:"NoApi"});this.stream=await t.getUserMedia({audio:{channelCount:1,echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}});let e=window.AudioContext||window.webkitAudioContext;try{this.ctx=new e({sampleRate:16e3})}catch{this.ctx=new e}this.ctx.state==="suspended"&&await this.ctx.resume().catch(()=>{}),this.rate=this.ctx.sampleRate,this.src=this.ctx.createMediaStreamSource(this.stream),this.node=this.ctx.createScriptProcessor(4096,1,1),this.node.onaudioprocess=a=>{let i=a.inputBuffer.getChannelData(0);this.chunks.push(new Float32Array(i)),this.length+=i.length;let r=0;for(let s=0;s<i.length;s+=4)r+=i[s]*i[s];this.onLevel&&this.onLevel(Math.min(1,Math.sqrt(r/(i.length/4))*5))},this.src.connect(this.node),this.node.connect(this.ctx.destination)}seconds(){return this.length/this.rate}stop(){this._close();let t=new Float32Array(this.length),e=0;for(let s of this.chunks)t.set(s,e),e+=s.length;this.chunks=[];let a=this.rate/16e3,i=Math.floor(t.length/a),r=new Int16Array(i);for(let s=0;s<i;s++){let n=Math.floor(s*a),l=Math.max(n+1,Math.min(t.length,Math.floor((s+1)*a))),c=0;for(let m=n;m<l;m++)c+=t[m];let p=Math.max(-1,Math.min(1,c/(l-n)));r[s]=p<0?p*32768:p*32767}return r}cancel(){this._close(),this.chunks=[],this.length=0}_close(){try{this.node&&(this.node.onaudioprocess=null),this.src&&this.src.disconnect(),this.node&&this.node.disconnect()}catch{}if(this.stream)for(let t of this.stream.getTracks())t.stop();this.ctx&&this.ctx.state!=="closed"&&this.ctx.close().catch(()=>{}),this.stream=null,this.node=null,this.src=null}};function qe(o){let t=o&&o.name||"";return t==="NotAllowedError"||t==="SecurityError"?"O microfone est\xE1 bloqueado. Permita o microfone para o Home Assistant (no navegador, no cadeado ao lado do endere\xE7o; no app do celular, nas permiss\xF5es do app Home Assistant) e tente de novo.":t==="NotFoundError"||t==="OverconstrainedError"?"N\xE3o achei um microfone neste aparelho.":t==="NotReadableError"?"O microfone est\xE1 sendo usado por outro app. Feche o outro e tente de novo.":t==="NoApi"?window.isSecureContext===!1?"Aqui, o microfone s\xF3 funciona num endere\xE7o seguro (https), como o do Home Assistant Cloud ou o seu endere\xE7o externo. Neste endere\xE7o (http), o celular e o navegador n\xE3o deixam usar o microfone, nem no app do Home Assistant.":"Este navegador n\xE3o deixa usar o microfone aqui.":`N\xE3o consegui abrir o microfone (${o&&o.message||t||"erro"}).`}var Tt=["vermelho","laranja","verde","azul","lilas"];var Pe=Tt.join("|"),ua=()=>new RegExp(`\\*\\*(?=\\S)([^\\n]*?\\S)\\*\\*|\\+\\+(?=\\S)([^\\n]*?\\S)\\+\\+|\\{(${Pe}):([^{}\\n]+)\\}`,"g"),mo={negrito:"**",maior:"++"},Oe=o=>o.replace(/[*+]/g,"\\$&"),ee=o=>ua().test(String(o||""));function It(o,t=0,e={}){let a=String(o||""),i=[],r=ua(),s=0,n,l=(c,p)=>{p>c&&i.push({text:a.slice(c,p),start:t+c,bold:!!e.bold,big:!!e.big,color:e.color||""})};for(;n=r.exec(a);)l(s,n.index),n[1]!=null?i.push(...It(n[1],t+n.index+2,{...e,bold:!0})):n[2]!=null?i.push(...It(n[2],t+n.index+2,{...e,big:!0})):i.push(...It(n[4],t+n.index+n[3].length+2,{...e,color:n[3]})),s=n.index+n[0].length;return l(s,a.length),i}function Re(o,t={}){let e=String(o||""),a=[],i=ua(),r=0,s,n=(l,c,p)=>l&&a.push({text:l,mark:c,bold:!!p.bold,big:!!p.big,color:p.color||""});for(;s=i.exec(e);){if(n(e.slice(r,s.index),!1,t),s[1]!=null||s[2]!=null){let l=s[1]!=null?"**":"++",c={...t,[s[1]!=null?"bold":"big"]:!0};n(l,!0,c),a.push(...Re(s[1]!=null?s[1]:s[2],c)),n(l,!0,c)}else{let l={...t,color:s[3]};n(`{${s[3]}:`,!0,l),a.push(...Re(s[4],l)),n("}",!0,l)}r=s.index+s[0].length}return n(e.slice(r),!1,t),a}var fo=o=>It(o).map(t=>t.text).join("");function uo(o,t,e,a){let r=o.slice(t,e).split(`
`).map(s=>{let n=/^(\s*)([\s\S]*?)(\s*)$/.exec(s);return n[2]?n[1]+a(n[2])+n[3]:s}).join(`
`);return{text:o.slice(0,t)+r+o.slice(e),s:t,e:t+r.length}}function Ft(o,t,e,a){o=String(o||""),t=Math.max(0,Math.min(t,o.length)),e=Math.max(t,Math.min(e,o.length));let i=o.slice(t,e),r=Tt.includes(a)?a:"",s=mo[a];if(s)return o.slice(t-2,t)===s&&o.slice(e,e+2)===s?{text:o.slice(0,t-2)+i+o.slice(e+2),s:t-2,e:e-2}:new RegExp(`^${Oe(s)}[\\s\\S]+${Oe(s)}$`).test(i)?{text:o.slice(0,t)+i.slice(2,-2)+o.slice(e),s:t,e:e-4}:t===e?{text:`${o.slice(0,t)}${s}${s}${o.slice(e)}`,s:t+2,e:t+2}:uo(o,t,e,m=>`${s}${m}${s}`);if(!r&&a!=="sem-cor")return{text:o,s:t,e};let n=/\{([a-z]+):$/.exec(o.slice(Math.max(0,t-12),t));if(n&&Tt.includes(n[1])&&o[e]==="}"){let m=t-n[0].length;if(!r||r===n[1])return{text:o.slice(0,m)+i+o.slice(e+1),s:m,e:m+i.length};let h=`{${r}:`;return{text:o.slice(0,m)+h+i+o.slice(e),s:m+h.length,e:m+h.length+i.length}}let l=new RegExp(`^\\{(${Pe}):([^{}\\n]+)\\}$`).exec(i);if(l){if(!r||r===l[1])return{text:o.slice(0,t)+l[2]+o.slice(e),s:t,e:t+l[2].length};let m=`{${r}:${l[2]}}`;return{text:o.slice(0,t)+m+o.slice(e),s:t,e:t+m.length}}let c=i.replace(new RegExp(`\\{(?:${Pe}):([^{}\\n]+)\\}`,"g"),"$1");if(!r)return{text:o.slice(0,t)+c+o.slice(e),s:t,e:t+c.length};if(t===e){let m=`{${r}:`;return{text:`${o.slice(0,t)}${m}}${o.slice(e)}`,s:t+m.length,e:t+m.length}}let p=o.slice(0,t)+c+o.slice(e);return uo(p,t,t+c.length,m=>`{${r}:${m.replace(/[{}]/g,"")}}`)}var Te=/[\p{L}\p{M}\p{N}_]/u;function go(o,t,e){o=String(o||""),t=Math.max(0,Math.min(t,o.length));let a=Tt.includes(e)?e:"",i=mo[e];if(!i&&!a&&e!=="sem-cor")return{text:o,s:t,e:t};let r=i?new RegExp(`${Oe(i)}(?=\\S)([^\\n]*?\\S)${Oe(i)}`,"g"):new RegExp(`\\{(${Pe}):([^{}\\n]+)\\}`,"g"),s;for(;s=r.exec(o);){let h=s.index,b=h+s[0].length;if(t<h||t>b||t===h&&h>0&&Te.test(o[h-1])||t===b&&b<o.length&&Te.test(o[b]))continue;let f=i?2:s[1].length+2,v=i?s[1]:s[2],w=I=>Math.max(h,Math.min(h+v.length,I-f));if(i||!a||a===s[1])return{text:o.slice(0,h)+v+o.slice(b),s:w(t),e:w(t)};let E=`{${a}:${v}}`,k=t+(a.length-s[1].length);return{text:o.slice(0,h)+E+o.slice(b),s:Math.max(h,k),e:Math.max(h,k)}}if(!a&&e==="sem-cor")return{text:o,s:t,e:t};if(e==="maior"){let h=o.lastIndexOf(`
`,t-1)+1,b=o.indexOf(`
`,t)<0?o.length:o.indexOf(`
`,t),f=o.slice(h,b);if(!f.trim())return Ft(o,t,t,e);let v=f.length-f.trimStart().length,w=Ft(o,h+v,h+f.trimEnd().length,e),E=t<h+v?t:t+2;return{text:w.text,s:E,e:E}}let n=t,l=t;for(;n>0&&Te.test(o[n-1]);)n--;for(;l<o.length&&Te.test(o[l]);)l++;if(n===l)return Ft(o,t,t,e);let c=Ft(o,n,l,e),p=c.text.indexOf(o.slice(n,l),n)-n,m=t+Math.max(0,p);return{text:c.text,s:m,e:m}}var bo=120,dr=/[.,;:!?…'"»”’*]$/,ze=/\[([^[\]\n]{1,200})\]\((https?:\/\/[^\s()<>]+(?:\([^\s()<>]*\)[^\s()<>]*)*)\)|((?:https?:\/\/|www\.)[^\s<>"]+)/gi,Fe=(o,t)=>o.split(t).length-1;function ae(o){let t;try{t=new URL(o)}catch{return null}if(t.protocol!=="http:"&&t.protocol!=="https:")return null;let e=t.hostname;return!e||!e.includes(".")&&e!=="localhost"||e.split(".").some(a=>!a||/^-|-$/.test(a))?null:t.href}function pr(o){let t=o;for(;;){let e=t.slice(-1);if(dr.test(t))t=t.slice(0,-1);else if(e===")"&&Fe(t,"(")<Fe(t,")"))t=t.slice(0,-1);else if(e==="]"&&Fe(t,"[")<Fe(t,"]"))t=t.slice(0,-1);else break}return t}var hr=o=>{try{return decodeURIComponent(o)}catch{return o}},Dt=(o,t)=>o.length>t?`${o.slice(0,t-1).trimEnd()}\u2026`:o;function ur(o){try{return new URL(o).hostname.replace(/^www\./,"")}catch{return""}}function mr(o){let t;try{t=new URL(o)}catch{return Dt(String(o||""),32)}let e=t.host.replace(/^www\./,""),a=["q","query","search_query","p","k"].map(s=>t.searchParams.get(s)).find(s=>s&&s.trim());if(a)return Dt(`${e} \xB7 ${a.trim().replace(/\s+/g," ")}`,40);let i=t.pathname.split("/").filter(Boolean).map(hr);if(!i.length)return Dt(e+(t.search||t.hash?"/\u2026":""),36);let r=i.length>1?`${e}/\u2026/${i[i.length-1]}`:`${e}/${i[0]}`;return Dt(r+(r.length<36&&(t.search||t.hash)?"\u2026":""),36)}function Ie(o){let t=String(o||""),e=[],a=0,i=s=>{s>a&&e.push({type:"text",text:t.slice(a,s),start:a})};ze.lastIndex=0;let r;for(;r=ze.exec(t);){let s=r.index,n=s+r[0].length,l=null,c="";if(r[2]){if(l=ae(r[2]),c=r[1].replace(/\s+/g," ").trim(),!c||!l){ze.lastIndex=s+1;continue}}else{if(s>0&&/[\p{L}\p{N}@/]/u.test(t[s-1]))continue;let p=pr(r[3]);n=s+p.length,/^www\./i.test(p)?l=p.length>4?ae(`https://${p}`):null:l=ae(p),ze.lastIndex=n}l&&(i(s),e.push({type:"link",url:l,name:Dt(c,bo),label:c?Dt(c,40):mr(l),start:s,end:n}),a=n)}return i(t.length),e}var ma=o=>Ie(o).some(t=>t.type==="link");function dt(o,{domain:t=!1,marks:e=!1}={}){return Ie(o).map(a=>a.type==="text"?e?a.text:fo(a.text):a.name?t?`${a.name} (${ur(a.url)})`:a.name:a.label).join("")}function vo(o){let t=String(o||"").trim();return!t||/\s/.test(t)?null:/^https?:\/\//i.test(t)?ae(t):/^[a-z][a-z0-9+.-]*:/i.test(t)&&!/^[^:/]+:\d+(\/|$)/.test(t)?null:ae(`https://${t.replace(/^\/+/,"")}`)}function xo(o,t=""){let e=String(t||"").replace(/[[\]]/g,"").replace(/\s+/g," ").trim().slice(0,bo);return e?`[${e}](${String(o).replace(/\(/g,"%28").replace(/\)/g,"%29")})`:o}var st=o=>(o||"").normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase(),ht=o=>((o||"").split(`
`).find(t=>t.trim())||"").trim();function fa(o,t){let e=String(o||"").replace(/\s+$/,"");return e?`${e}
${t}`:String(t)}var _o=(o,t,e="")=>fa(o,xo(t,e)),wo=/^([ \t]*)(☐|☑|\[ \]|\[[xX]\])[ \t]?/,ie="\u2610",yo="\u2611";function Nt(o){let t=wo.exec(String(o||""));return t?{indent:t[1],done:t[2]===yo||/x/i.test(t[2]),len:t[0].length}:null}var ga=o=>String(o||"").split(`
`).some(t=>wo.test(t));function $o(o,t){let e=String(o||"").split(`
`),a=e[t]!=null?Nt(e[t]):null;return a?(e[t]=`${a.indent}${a.done?ie:yo} ${e[t].slice(a.len)}`,e.join(`
`)):String(o||"")}function ba(o,t,e){let a=new Set((o||[]).map(i=>i.color));return t.find(i=>!a.has(i))||e}var yt=[{id:"vermelho",label:"Vermelho",fill:"#FF5A4F",ink:"#C42A1F"},{id:"coral",label:"Coral",fill:"#FF8A65",ink:"#C2410C"},{id:"laranja",label:"Laranja",fill:"#FFA23E",ink:"#B45309"},{id:"ouro",label:"Ouro",fill:"#F2C14E",ink:"#8A6100"},{id:"verde",label:"Verde",fill:"#8BD45F",ink:"#3F7A17"},{id:"menta",label:"Menta",fill:"#4ED3A6",ink:"#0E7A57"},{id:"turquesa",label:"Turquesa",fill:"#3CCBDA",ink:"#0B7285"},{id:"azul",label:"Azul",fill:"#62B5FF",ink:"#0B67A8"},{id:"indigo",label:"\xCDndigo",fill:"#8F9BFF",ink:"#3D4BC2"},{id:"lilas",label:"Lil\xE1s",fill:"#B99BFF",ink:"#6D3FD6"},{id:"rosa",label:"Rosa",fill:"#FF77A9",ink:"#BE185D"},{id:"grafite",label:"Grafite",fill:"#B5B9C2",ink:"#4E5560"}],tt=o=>yt.find(t=>t.id===o);function Ne(o,t){let e=o.replace("#",""),a=parseInt(e.length===3?e.replace(/./g,i=>i+i):e,16);return`rgba(${a>>16&255}, ${a>>8&255}, ${a&255}, ${t})`}function $t(o,t,e="c"){return`--${e}:${o.fill};--${e}i:${t?o.fill:o.ink};--${e}s:${Ne(o.fill,t?.17:.15)};`}var va=o=>Array.from(o||"",t=>{let e=t.normalize("NFD")[0]||t;return e.toLowerCase().length===1?e.toLowerCase():t}).join(""),V=(o,t,e)=>`${o} ${o===1?t:e}`,B=(o,t=38)=>o.length>t?o.slice(0,t-1).trimEnd()+"\u2026":o,fr=["Domingo","Segunda","Ter\xE7a","Quarta","Quinta","Sexta","S\xE1bado"],gr=["jan","fev","mar","abr","mai","jun","jul","ago","set","out","nov","dez"],ko=o=>String(o).padStart(2,"0");var De=o=>`${ko(o.getHours())}:${ko(o.getMinutes())}`;function xa(o,t=new Date){let e=new Date(o),a=Math.round((new Date(t.getFullYear(),t.getMonth(),t.getDate())-new Date(e.getFullYear(),e.getMonth(),e.getDate()))/864e5);if(a===0)return`hoje, ${De(e)}`;if(a===1)return`ontem, ${De(e)}`;let r=`${fr[e.getDay()].slice(0,3).toLowerCase()}, ${e.getDate()} ${gr[e.getMonth()]}`;return e.getFullYear()===t.getFullYear()?r:`${r} ${e.getFullYear()}`}var Pt=()=>Array.from(crypto.getRandomValues(new Uint8Array(6)),o=>o.toString(16).padStart(2,"0")).join("");async function _a(o,t=1800){let e=a=>new Promise((i,r)=>{let s=new FileReader;s.onload=()=>i(String(s.result).split(",")[1]||""),s.onerror=()=>r(s.error),s.readAsDataURL(a)});try{let a=await createImageBitmap(o,{imageOrientation:"from-image"}),i=Math.min(1,t/Math.max(a.width,a.height)),r=document.createElement("canvas");r.width=Math.round(a.width*i),r.height=Math.round(a.height*i),r.getContext("2d").drawImage(a,0,0,r.width,r.height),a.close&&a.close();let s=await new Promise(n=>r.toBlob(n,"image/jpeg",.86));return{mime:"image/jpeg",data:await e(s),url:URL.createObjectURL(s)}}catch{return{mime:o.type||"image/jpeg",data:await e(o),url:URL.createObjectURL(o)}}}var ft=[{id:"manha",label:"Manh\xE3",icon:"sunrise"},{id:"tarde",label:"Tarde",icon:"sun"},{id:"noite",label:"Noite",icon:"moon"}],br={manha:"05:00",tarde:"12:00",noite:"18:00"},Ao=["pautado","quadriculado","pontilhado","liso"],jt=o=>String(o).padStart(2,"0"),Mo=/^([01]?\d|2[0-3]):([0-5]\d)$/;var gt=o=>{let t=Mo.exec(o||"");return t?`${jt(Number(t[1]))}:${t[2]}`:null},Lt=o=>{let t=Mo.exec(o||"");return t?Number(t[1])*60+Number(t[2]):null},Bt=o=>`${jt(Math.floor(o/60))}:${jt(o%60)}`,$a=[0,60,120,180,240,360,480],vr=o=>Number.isInteger(o)&&o>=5&&o<=1440&&o%5===0,wa=o=>o&&vr(o.dur)?o.dur:0,Le=o=>o<60?`${o} min`:o%60?`${Math.floor(o/60)} h ${jt(o%60)}`:`${o/60} h`,xr=o=>o.some(t=>!t.dur)?0:Math.max(...o.map(t=>t.dur)),ka=o=>o.getHours()*60+o.getMinutes();function ut(o){return{...br,...o&&o.periods||{}}}var ya=o=>String(o||"").normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().replace(/\s+/g," ").trim(),pt=(o,t)=>ya(o)===ya(t),oe=o=>{let t=typeof o=="string"?o.replace(/\s+/g," ").trim().slice(0,80):"";return ya(t)==="todos"?"":t},Sa=(o,t="")=>!!o&&!o.archived&&(!t||!o.owner||pt(o.owner,t));function Ht(o,t){let e=ft.map(i=>({id:i.id,min:Lt(t[i.id])})).filter(i=>i.min!=null);e.sort((i,r)=>i.min-r.min);let a=e[e.length-1];for(let i of e)i.min<=o&&(a=i);return a?a.id:"manha"}var So={page:0,time:1,period:2};function Co(o,{person:t=""}={}){let e=ut(o),a=o&&o.app&&o.app.owners_off===!0?"":t,i=(o&&o.blocks||[]).filter(l=>Sa(l,a)),r=new Map(i.map((l,c)=>[l.id,l.order!=null?l.order:c])),s=[];for(let l of i){for(let c of l.periods||[]){let p=Lt(e[c]);p!=null&&s.push({min:p,block:l.id,page:null,kind:"period",period:c,dur:wa(l)})}for(let c of l.times||[]){let p=Lt(c);p!=null&&s.push({min:p,block:l.id,page:null,kind:"time",dur:wa(l)})}}for(let l of o&&o.pages||[])if(r.has(l.block))for(let c of l.times||[]){let p=Lt(c);p!=null&&s.push({min:p,block:l.block,page:l.id,kind:"page",dur:wa(l)})}s.sort((l,c)=>l.min-c.min||So[l.kind]-So[c.kind]||r.get(l.block)-r.get(c.block));let n=new Set;return s.filter(l=>{let c=`${l.min}|${l.block}|${l.page||""}`;return n.has(c)?!1:(n.add(c),!0)})}function je(o,t){if(!o.length)return null;let e=null;for(let s of o)s.min<=t&&(e=s.min);e==null&&(e=o[o.length-1].min);let a=(t-e+1440)%1440,i=o.filter(s=>s.min===e&&(!s.dur||a<s.dur));if(!i.length)return null;let r=xr(i);return{min:e,entries:i,main:i[0],end:r?(e+r)%1440:null}}function Eo(o,t){if(!o.length)return null;let e=[...new Set(o.map(s=>s.min))],a=e.find(s=>s>t),i=a??e[0];if(e.length===1&&je(o,t))return null;let r=o.filter(s=>s.min===i);return{min:i,entries:r,main:r[0],tomorrow:a==null}}function Aa(o){let t=[];for(let e of o){let a=t[t.length-1];a&&a.min===e.min?a.entries.push(e):t.push({min:e.min,entries:[e],main:e})}return t}function Ma(o,t,e=3){let a=Aa(o);if(!a.length)return[];let i=je(o,t),r=i?a.findIndex(n=>n.min===i.min):a.findIndex(n=>n.min>t);r<0&&(r=0);let s=[];for(let n=0;n<Math.min(e,a.length);n++){let l=a[(r+n)%a.length];s.push(n===0&&i?{...l,now:!0,yesterday:l.min>t,tomorrow:!1,end:i.end}:{...l,now:!1,yesterday:!1,tomorrow:l.min<=t})}return s}function qo(o,t=new Date,e=!0){let a=ka(t),i=new Date(t.getFullYear(),t.getMonth(),t.getDate());return e&&o>a&&i.setDate(i.getDate()-1),!e&&o<=a&&i.setDate(i.getDate()+1),`${i.getFullYear()}-${jt(i.getMonth()+1)}-${jt(i.getDate())}T${Bt(o)}`}var To=(o,t="")=>d`<svg class="i ${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ct(G[o]||G.notebook)}</svg>`,Po="memoria-conversa",Oo=o=>String(o).padStart(2,"0"),_r=o=>{let t=new Date(o);return`${t.getFullYear()}-${Oo(t.getMonth()+1)}-${Oo(t.getDate())}`},Ro=o=>class extends o{_chatState(){if(!this._chat){let t=[];try{t=JSON.parse(sessionStorage.getItem(Po)||"[]")}catch{}this._chat={messages:Array.isArray(t)?t:[],draft:"",busy:!1,error:"",rec:null,files:[]}}return this._chat}_setChat(t){if(this._chat={...this._chatState(),...t},"messages"in t)try{sessionStorage.setItem(Po,JSON.stringify(this._chat.messages.slice(-30)))}catch{}this.requestUpdate()}_renderChatBtn(){return!this._aiOn()||!this.api||!this.api.chat?x:d`<button class="mic-top chat-top" aria-label="Conversar com a IA" title="Conversar com a IA" @click=${()=>this._openChat()}>${To("message-circle")}<span class="top-lbl">Conversar</span></button>`}_openChat(){this._haptic("light"),Ae(),this._colar||(this._colar=t=>{let e=this._chatState();if(this._sheet!=="chat"||e.busy||e.rec)return;let a=to(t);a&&this._chatAddFiles(a)},document.addEventListener?.("paste",this._colar)),this._openSheet("chat",{}),this._chatScroll=!0,this.updateComplete.then(()=>{let t=this.renderRoot.querySelector(".chat-input textarea");t&&window.matchMedia&&window.matchMedia("(hover: hover) and (pointer: fine)").matches&&t.focus()})}_renderChatSheet(){let t=this._chatState(),e=this._voice||{};return ao({lit:{html:d,nothing:x},icon:To,app:"memoria",onRedraw:()=>this.requestUpdate(),messages:t.messages,draft:t.draft,busy:t.busy,error:t.error,voice:{ready:!!e.ready&&this._micOk(),on:t.rec==="on",starting:t.rec==="starting"},examples:this._chatExamples(),models:this._chatModels(),onDraft:a=>this._setChat({draft:a}),onSend:a=>this._chatSend(a),onMic:()=>this._chatMic(),onMicCancel:()=>this._chatMicCancel(),onAction:(a,i)=>this._chatDo(a,i),onAll:a=>this._chatDoAll(a),onClear:()=>this._setChat({messages:[],error:""}),onClose:()=>this._closeSheet(),files:t.files||[],onAttach:a=>this._chatAttach(a),onFileRemove:a=>this._setChat({files:(t.files||[]).filter((i,r)=>r!==a)})})}_chatAttach(t){if(t==="camera")return this._openCamera({chat:!0});let e=document.createElement("input");e.type="file",e.accept=t==="fotos"?"image/*":"image/*,application/pdf",e.multiple=!this._isHaAndroid(),e.style.display="none",e.addEventListener("change",()=>{let a=Array.from(e.files||[]);e.remove(),a.length&&this._chatAddFiles(a)}),document.body.appendChild(e),e.click()}async _chatAddFiles(t){let{files:e,error:a}=await Me(t,this._chatState().files||[]);this._setChat({files:e,error:a}),this._chatScroll=!0}_chatAddShots(t){let e=this._chatState().files||[],a=[...e,...t.map((i,r)=>({nome:`Foto ${e.length+r+1}.jpg`,pdf:!1,mime:i.mime||"image/jpeg",data:i.data,url:i.url}))];this._setChat({files:a.slice(0,qt),error:a.length>qt?`At\xE9 ${qt} arquivos por mensagem.`:""}),this._sheet!=="chat"&&this._openChat()}_micOk(){return!!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia)}_chatPool(){return["O que abre agora?","O que eu anotei esta semana?","Quais blocos s\xE3o meus?","Qual foi a \xFAltima coisa que eu anotei?","O que abre amanh\xE3 de manh\xE3?","Procura um telefone nas minhas anota\xE7\xF5es","O que eu anotei ontem?","Quais folhas t\xEAm hor\xE1rio hoje?","Quais blocos abrem \xE0 noite?","Lista os blocos por categoria","Quantas folhas tem cada bloco?","Quais blocos est\xE3o arquivados?","Escreve um resumo da semana","O que ficou sem marcar nas minhas listas?","Transforma a \xFAltima folha numa lista de tarefas","Junta as listas das minhas anota\xE7\xF5es numa s\xF3","Quais assuntos aparecem mais nas minhas anota\xE7\xF5es?","O que eu anotei este m\xEAs?","Quais anota\xE7\xF5es viram tarefas?","Cria uma folha com as ideias desta conversa","O que abre no fim de semana?","Quais blocos s\xE3o da casa toda?","Resume cada bloco em uma frase","Quais s\xE3o as anota\xE7\xF5es mais antigas?","Quais blocos est\xE3o parados h\xE1 mais tempo?","Organiza as anota\xE7\xF5es desta semana"]}_chatExamples(){let t=this._chatOpenBlock(),e=t?[`Resuma o bloco ${B(t.name,24)}`,"O que eu anotei de mais importante?"]:[];return[...new Set([...e,...this._chatPool()])].slice(0,6)}_chatModels(){let t=this._chatExamples();return this._chatPool().filter(e=>!t.includes(e)).slice(0,20)}_chatOpenBlock(){let t=this._view();return t.name==="block"?this._block(t.id):t.name==="now"&&this._pad?this._block(this._pad.block):null}_chatScreen(){let t=this._view(),e=()=>{if(!this._pad)return"";let a=this._pagesOf(this._pad.block),i=this._pad.page!=="new"?this._page(this._pad.page):null;return i?`, na folha ${a.indexOf(i)+1} de ${a.length}`:", numa folha nova"};if(t.name==="block"){let a=this._block(t.id);return a?`o bloco "${a.name}"${e()}`:"um bloco"}if(t.name==="now"){let a=this._pad&&this._block(this._pad.block);return a?`Agora, com o bloco "${a.name}" aberto${e()}`:"Agora (nenhum bloco)"}return t.name==="shelf"?"Blocos (a estante com todos os blocos e o Seu dia)":t.name==="search"?this._query?`Buscar, procurando "${this._query}"`:"Buscar":t.name==="more"?"Mais (o menu: Categorias, Relat\xF3rio de anota\xE7\xF5es, Configura\xE7\xF5es e Sobre)":t.name==="categorias"?"Mais \u203A Categorias (as categorias dos blocos)":t.name==="config"?"Mais \u203A Configura\xE7\xF5es (integra\xE7\xF5es, dados, apar\xEAncia e op\xE7\xF5es)":t.name==="sobre"?"Mais \u203A Sobre (CorrerIA Code, quem faz o app, os outros apps da fam\xEDlia e o GitHub)":"o MemorIA"}_chatContext(){let t=this._chatOpenBlock(),e=ut(this._data),a=new Date(this._now),i=a.getHours()*60+a.getMinutes(),r=ft.find(c=>c.id===Ht(i,e)),{cur:s}=this._slot(),n=s&&s.entries[0]?this._block(s.entries[0].block):null,l=this._allBlocks().slice();return l.sort((c,p)=>+(p===t)-+(c===t)||+!!c.archived-+!!p.archived),{tela:this._chatScreen(),eu:this._me?this._me():"",agora:`${r?r.label.toLowerCase():""}${n?`; o bloco do momento \xE9 "${n.name}"`:""}`,blocos:l.map(c=>{let p=this._pagesOf(c.id),m=this._cat(c.category);return{id:c.id,nome:c.name,categoria:m?m.name:"",dono:c.owner||"",abre:this._whenParts(c,!1).map(h=>h.icon==="clock"?`\xE0s ${h.label}`:`${h.label.toLowerCase()} (${h.time})`).join(", ").replace(/^(.)/,h=>h&&`abre ${h}`),aberto:c===t,arquivado:!!c.archived,total:p.length,folhas:p.slice(-(c===t?60:c.archived?10:30)).map(h=>({n:p.indexOf(h)+1,titulo:ht(dt(h.text)),texto:dt(h.text,{domain:!0}),escrita:_r(h.created),horarios:(h.times||[]).join(", ")}))}})}}async _chatSend(t){let e=this._chatState();if(e.busy)return;let a=e.files||[],i=a.length?{role:"user",text:t,anexos:a.map(s=>s.nome)}:{role:"user",text:t},r=[...e.messages,i];this._setChat({messages:r,draft:"",busy:!0,error:"",files:[]}),this._chatScroll=!0;try{let s=await this.api.chat(r.map(l=>({role:l.role,text:l.text||(l.actions||[]).map(c=>c.label).join("; "),...l.anexos?{anexos:l.anexos}:{}})),this._chatContext(),a.map(l=>({data:l.data,mime:l.mime,nome:l.nome})));for(let l of a)l.url&&URL.revokeObjectURL(l.url);let n=(s.actions||[]).map(l=>({...l,label:this._chatLabel(l),icon:l.tipo==="acrescentar"?"list-plus":"notebook-pen",state:"todo"}));this._setChat({messages:[...this._chatState().messages,{role:"ia",text:s.reply||"",actions:n}],busy:!1})}catch(s){this._setChat({busy:!1,error:s.message||"A IA n\xE3o respondeu. Tente de novo.",...a.length?{files:a,messages:this._chatState().messages.filter(n=>n!==i)}:{}})}this._chatScroll=!0}_chatLabel(t){let e=B(ht(dt(t.texto))||"",50);return t.tipo==="acrescentar"?`Acrescentar "${e}" na folha ${t.folha} de ${B(t.nome,24)}`:`Criar folha "${e}" em ${B(t.nome,24)}`}_setAction(t,e,a){let i=this._chatState().messages.map((r,s)=>s===t?{...r,actions:r.actions.map((n,l)=>l===e?{...n,...a}:n)}:r);this._setChat({messages:i})}async _chatDo(t,e){let a=((this._chatState().messages[t]||{}).actions||[])[e];if(!a||a.state==="done"||a.state==="doing")return;this._setAction(t,e,{state:"doing",note:""});let i=this._block(a.bloco),r=!1,s="";if(!i)s="Esse bloco n\xE3o existe mais.";else if(a.tipo==="criar"){let n=Date.now(),l={id:Pt(),block:i.id,text:a.texto,times:[],created:n,updated:n};this._putPage(l),this._queueSave(l.id,0),r=!0}else{let n=this._pagesOf(i.id)[a.folha-1];!n||st(ht(dt(n.text)))!==st(a.titulo)?s="Essa folha mudou. Pe\xE7a de novo.":(this._putPage({...n,text:fa(n.text,a.texto)}),this._queueSave(n.id,0),r=!0)}this._setAction(t,e,{state:r?"done":"failed",note:r?"":s||"N\xE3o deu certo."}),r&&this._haptic("success")}async _chatDoAll(t){let e=(this._chatState().messages[t]||{}).actions||[];for(let a=0;a<e.length;a++)e[a].state!=="done"&&await this._chatDo(t,a)}async _chatMic(){let t=this._chatState();if(t.rec==="on"){let a=this._chatRec;if(this._chatRec=null,clearTimeout(this._chatRecTimer),!a)return this._setChat({rec:null});let i=a.stop();if(this._setChat({rec:null}),i.length<16e3*.4)return this._setChat({error:"N\xE3o ouvi nada. Toque no microfone e fale."});this._setChat({busy:!0,error:""});try{let r=await this.api.voiceText(i);this._setChat({busy:!1}),r&&r.text&&this._chatSend(r.text)}catch(r){this._setChat({busy:!1,error:r.message||"N\xE3o consegui transcrever."})}return}if(t.rec)return;let e=new zt(()=>{});this._chatRec=e,this._setChat({rec:"starting",error:""});try{await e.start()}catch(a){return e.cancel(),this._chatRec=null,this._setChat({rec:null,error:qe(a)})}if(this._chatRec!==e)return e.cancel();this._setChat({rec:"on"}),this._chatRecTimer=setTimeout(()=>this._chatState().rec==="on"&&this._chatMic(),120*1e3)}_chatMicCancel(){clearTimeout(this._chatRecTimer),this._chatRec&&this._chatRec.cancel(),this._chatRec=null,this._setChat({rec:null,error:""})}_chatStop(){clearTimeout(this._chatRecTimer),this._chatRec&&this._chatRec.cancel(),this._chatRec=null,this._chat&&this._chat.rec&&(this._chat={...this._chat,rec:null})}_chatAfterRender(){if(!this._chatScroll||this._sheet!=="chat")return;this._chatScroll=!1;let t=this.renderRoot.querySelector(".chat-log");t&&(t.scrollTop=t.scrollHeight)}};var zo=()=>d`<svg class="app-ic" viewBox="0 0 32 32" aria-hidden="true">
  <path d="M9.5 3h14.5a5 5 0 0 1 5 5v14.5L21.5 30H9.5a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5z" fill="var(--rv-accent)" />
  <path d="M21.5 30v-5.6a1.9 1.9 0 0 1 1.9-1.9H29z" fill="#000" fill-opacity=".28" />
  <g fill="#000" fill-opacity=".55">
    <rect x="11" y="8" width="13" height="2.3" rx="1.15" /><rect x="11" y="12.8" width="10" height="2.3" rx="1.15" /><rect x="11" y="17.6" width="5" height="2.3" rx="1.15" />
  </g>
  <circle cx="20.2" cy="21" r="4.6" fill="#000" fill-opacity=".72" />
  <path d="M20.2 18.6V21h2" fill="none" stroke="var(--rv-accent)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
  <g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round">
    <path d="M7.2 7.2H4.2a1.3 1.3 0 0 0 0 2.6h3" /><path d="M7.2 13.2H4.2a1.3 1.3 0 0 0 0 2.6h3" /><path d="M7.2 19.2H4.2a1.3 1.3 0 0 0 0 2.6h3" /><path d="M7.2 25.2H4.2a1.3 1.3 0 0 0 0 2.6h3" />
  </g>
</svg>`;var wr=/[̀-ͯ]/g,Fo=o=>o.normalize("NFD").replace(wr,"").toLowerCase()||o.toLowerCase(),Be=o=>[...String(o||"")].map(Fo).join("");function yr(o,{room:t=null,query:e=""}={}){let a=Be(e).split(/\s+/).filter(Boolean),i=l=>Be(`${l.nome} ${l.zona||""} ${l.roomName||""}`),r=l=>a.every(c=>i(l).includes(c)),s=l=>{if(!a.length)return 0;let c=Be(l.nome);return c.startsWith(a[0])?0:c.includes(a[0])?1:2},n=o.filter(r).sort((l,c)=>s(l)-s(c)||l.nome.localeCompare(c.nome,"pt-BR"));return t?{inRoom:n.filter(l=>l.roomId===t),others:a.length?n.filter(l=>l.roomId!==t):[]}:{inRoom:[],others:a.length?n:[]}}function $r(o,t,e){let a=Be(e).split(/\s+/).filter(Boolean)[0];if(!a)return t;let i=[...t],r=i.map(Fo),s=-1,n=-1;for(let l=0;l<i.length&&s<0;l++){let c="";for(let p=l;p<i.length;p++){if(c+=r[p],c===a){s=l,n=p+1;break}if(!a.startsWith(c))break}}return s<0?t:o`${i.slice(0,s).join("")}<mark>${i.slice(s,n).join("")}</mark>${i.slice(n).join("")}`}function Io({lit:o,icon:t,items:e,room:a=null,roomName:i="",value:r=null,query:s="",more:n=!1,onQuery:l,onPick:c,onMore:p,onRemove:m,onAdd:h,adding:b=!1,autofocus:f=!1,bens:v=!1}){let{html:w,nothing:E}=o,k=(A,$)=>w`<div class="eq-sel">
      <span class="eq-ic">${t("package")}</span>
      <span class="eq-tx"><b>${A.nome}</b><small>${[A.zona,A.roomName].filter(Boolean).join(" \xB7 ")||"Sem c\xF4modo"}</small></span>
      <button type="button" class="icon-btn mini" aria-label="Tirar ${A.nome}" @click=${$}>${t("x")}</button>
    </div>`;if(Array.isArray(r)){let A=r.map(F=>e.find(D=>D.id===F)).filter(Boolean),$=A.map(F=>k(F,()=>m(F.id)));if(A.length&&!b)return w`<div class="eq-pick">${$}<button type="button" class="eq-more eq-add" @click=${()=>h()}>${t("plus")}${v?"Outro bem":"Outro equipamento"}</button></div>`;let T=e.filter(F=>!r.includes(F.id));return w`<div class="eq-pick">${$}${S(T,A.length>0||f)}</div>`}let I=r?e.find(A=>A.id===r):null;if(I)return k(I,()=>c(null));return S(e,f);function S(A,$){let{inRoom:T,others:F}=yr(A,{room:a,query:s}),D=n||!p?1/0:10,u=(P,W)=>w`<button type="button" class="eq-row" data-resultado @click=${()=>c(P.id)}>
    <span class="eq-ic">${t("package")}</span>
    <span class="eq-tx"><b>${$r(w,P.nome,s)}</b>${[P.zona,W?P.roomName:""].filter(Boolean).length?w`<small>${[P.zona,W?P.roomName:""].filter(Boolean).join(" \xB7 ")}</small>`:E}</span>
  </button>`,_=T.slice(0,D),y=F.slice(0,Math.max(0,D-_.length)),C=T.length+F.length-_.length-y.length,R=E;return!s&&!a?R=w`<p class="eq-hint">Escolha o cômodo ou busque entre ${A.length} ${A.length===1?"equipamento":"equipamentos"}.</p>`:!s&&a&&!T.length?R=w`<p class="eq-hint">${v?"Nenhum bem no InventarIA.":`Nenhum equipamento em ${i}. Busque nos outros c\xF4modos.`}</p>`:s&&!T.length&&!F.length&&(R=w`<p class="eq-hint">Nada com “${s}”.</p>`),w`<div class="eq-pick">
    <label class="eq-search">${t("search")}<input type="search" .value=${s} placeholder="Procurar" aria-label=${a?`Procurar em ${i}`:"Procurar equipamento"} ?autofocus=${$} @input=${P=>l(P.target.value)} /></label>
    <div class="eq-res" data-resultados>
    ${_.length?w`<div class="eq-list">${_.map(P=>u(P,!1))}</div>`:E}
    ${y.length?w`${a?w`<div class="eq-head">Em outros cômodos</div>`:E}<div class="eq-list">${y.map(P=>u(P,!0))}</div>`:E}
    </div>
    ${C>0?w`<button type="button" class="eq-more eq-ver" @click=${()=>p()}>${t("chevron-down")}Ver mais (${C})</button>`:E}
    ${R}
  </div>`}}var Do=`
  .eq-pick { display: grid; grid-template-columns: minmax(0, 1fr); gap: 8px; }
  .eq-search { display: flex; align-items: center; gap: 10px; padding: 0 14px; min-height: 50px; box-sizing: border-box; border-radius: 12px; border: 1px solid var(--rv-line-strong, var(--rv-line)); background: var(--rv-surface-2, var(--rv-input-bg, transparent)); color: var(--rv-muted); }
  .eq-search:focus-within { border-color: var(--rv-accent); }
  .eq-search .i { width: 18px; height: 18px; flex: none; }
  .eq-search input { flex: 1; min-width: 0; border: 0 !important; outline: 0; background: none !important; padding: 12px 0 !important; font: inherit; font-size: 16px; color: var(--rv-text); box-shadow: none !important; }
  .eq-search input::-webkit-search-cancel-button { filter: grayscale(1); }
  .eq-res { display: contents; }
  .eq-list { display: grid; border: 1px solid var(--rv-line); border-radius: 14px; overflow: hidden; }
  .eq-row { display: flex; align-items: center; gap: 12px; width: 100%; padding: 10px 12px; text-align: left; border-top: 1px solid var(--rv-line); background: none; color: var(--rv-text); }
  .eq-row:first-child { border-top: 0; }
  .eq-row:active { background: var(--rv-accent-soft); }
  .eq-ic { width: 34px; height: 34px; border-radius: 10px; display: grid; place-items: center; flex: none; background: color-mix(in srgb, var(--rv-muted) 14%, transparent); color: var(--rv-text-2, var(--rv-muted)); }
  .eq-ic .i { width: 18px; height: 18px; }
  .eq-tx { display: flex; flex-direction: column; min-width: 0; flex: 1; }
  .eq-tx b { font-weight: 600; font-size: 15px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .eq-tx small { font-size: 12.5px; color: var(--rv-muted); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .eq-tx mark { background: none; color: var(--rv-accent-ink); font-weight: 700; }
  .eq-head { font-size: 12px; font-weight: 600; letter-spacing: 0.06em; text-transform: uppercase; color: var(--rv-muted); padding: 4px 2px 0; }
  .eq-more { justify-self: start; padding: 4px 2px; font-weight: 600; font-size: 14px; color: var(--rv-accent-ink); background: none; }
  .eq-hint { margin: 0; padding: 2px; font-size: 13px; color: var(--rv-muted); }
  .eq-sel { display: flex; align-items: center; gap: 12px; min-width: 0; padding: 10px 6px 10px 12px; border-radius: 14px; border: 1.5px solid var(--rv-accent); background: var(--rv-accent-soft); }
  .eq-sel .eq-ic { background: var(--rv-accent); color: var(--rv-on-accent, #fff); }
  .eq-pick > .eq-pick { gap: 8px; }
  .eq-more, .eq-add { display: inline-flex; align-items: center; gap: 6px; }
  .eq-more .i, .eq-add .i { width: 16px; height: 16px; flex: none; }
`;function No({rooms:o=[],items:t=[],sel:e=[],eqs:a=[],where:i=""}={}){let r=(o.find(c=>c.tipo==="bens")||{}).id||null,s=c=>(t.find(p=>p.id===c)||{}).roomId,n=r?i||(e.includes(r)||a.some(c=>s(c)===r)?"bens":e.length||a.length?"casa":"nenhum"):"casa",l=n==="bens";return{bensId:r,now:n,bens:l,rooms:n==="casa"?o.filter(c=>c.id!==r):[],items:n==="nenhum"?[]:r?t.filter(c=>c.roomId===r===l):t}}function Lo(o,{bensId:t=null,items:e=[],eqs:a=[]}={}){let i=o==="nenhum"?[]:a.filter(r=>(e.find(s=>s.id===r)||{}).roomId===t==(o==="bens"));return{where:o,equips:i,eqQ:"",eqAdding:!1,rooms:o==="bens"&&t?[t]:[]}}function jo(o=""){let t=new URLSearchParams(o);return t.get("janela")!=="1"?null:{tipo:String(t.get("novo")||"").slice(0,40)}}function Bo(o=window){let t=o.history,e=[null],a=0,i=s=>s==null?null:JSON.parse(JSON.stringify(s)),r=()=>setTimeout(()=>{let s=o.PopStateEvent||o.Event;o.dispatchEvent(new s("popstate",{state:e[a]}))},0);return Object.defineProperty(t,"state",{configurable:!0,get:()=>e[a]}),t.pushState=s=>{e.splice(a+1),e.push(i(s)),a=e.length-1},t.replaceState=s=>{e[a]=i(s)},t.go=(s=0)=>{let n=Math.max(0,Math.min(e.length-1,a+(Number(s)||0)));n!==a&&(a=n,r())},t.back=()=>t.go(-1),t.forward=()=>t.go(1),{tamanho:()=>e.length,onde:()=>a}}function qa(o,t=window){if(!t.parent||t.parent===t)return!1;try{return t.parent.postMessage(o,t.location.origin),!0}catch{return!1}}function Ho(o,t=window){let e=a=>{t.parent===t||a.source!==t.parent||a.origin!==t.location.origin||a.data&&typeof a.data=="object"&&a.data.novo==="fechar"&&o()};return t.addEventListener("message",e),()=>t.removeEventListener("message",e)}var Ta=class{constructor(t,e){this.url=t,this.onStatus=e,this.nextId=1,this.pending=new Map,this.subs=new Set,this.byId=new Map,this.queue=[],this.open=!1,this.everOpened=!1,this.backoff=1e3,this.reconnectHandlers=[],this._connect()}_connect(){let t=new WebSocket(this.url);this.ws=t,t.onopen=()=>{this.open=!0,this.backoff=1e3;let e=this.everOpened;this.everOpened=!0;for(let a of this.subs)this._startSub(a);for(let a of this.queue.splice(0))t.send(a);if(this.onStatus&&this.onStatus(!0),e)for(let a of this.reconnectHandlers)a()},t.onmessage=e=>{let a;try{a=JSON.parse(e.data)}catch{return}if(a.type==="result"){let i=this.pending.get(a.id);if(!i)return;if(this.pending.delete(a.id),a.success)i.resolve(a.result);else{let r=new Error(a.error&&a.error.message||"Falhou");r.code=a.error&&a.error.code,a.error&&a.error.page&&(r.page=a.error.page),i.reject(r)}}else if(a.type==="event"){let i=this.byId.get(a.id);i&&i.cb(a.event)}},t.onclose=()=>{let e=this.open;this.open=!1,this.byId.clear();for(let[,a]of this.pending){let i=new Error("Sem conex\xE3o com o MemorIA");i.code="disconnected",a.reject(i)}this.pending.clear(),e&&this.onStatus&&this.onStatus(!1),setTimeout(()=>this._connect(),this.backoff),this.backoff=Math.min(this.backoff*2,15e3)}}onReconnect(t){this.reconnectHandlers.push(t)}_send(t){let e=JSON.stringify(t);this.open?this.ws.send(e):this.queue.push(e)}sendMessagePromise(t){let e=this.nextId++;return new Promise((a,i)=>{this.pending.set(e,{resolve:a,reject:i}),this._send({...t,id:e})})}subscribeMessage(t,e){let a={cb:t,msg:e,id:null,first:null};this.subs.add(a);let i=new Promise((r,s)=>{a.first={resolve:r,reject:s}});return this.open&&this._startSub(a),i.then(()=>async()=>{this.subs.delete(a),a.id!=null&&(this.byId.delete(a.id),this.open&&this.sendMessagePromise({type:"unsubscribe_events",subscription:a.id}).catch(()=>{}))})}_startSub(t){let e=this.nextId++;t.id=e,this.byId.set(e,t),this.pending.set(e,{resolve:()=>{t.first&&t.first.resolve(),t.first=null},reject:a=>{a.code!=="disconnected"&&(this.byId.delete(e),this.subs.delete(t),t.first&&t.first.reject(a),t.first=null)}}),this.ws.send(JSON.stringify({...t.msg,id:e}))}};function Pa(){try{if(window.parent===window)return null;let o=window.parent.document.querySelector("home-assistant");return o&&o.hass||null}catch{return null}}var Vo=window.matchMedia?window.matchMedia("(prefers-color-scheme: dark)"):null;function Uo(){let o=Pa();if(o&&o.themes&&typeof o.themes.darkMode=="boolean")return o.themes.darkMode;let t=document.documentElement.getAttribute("data-theme");return t==="dark"||t==="light"?t==="dark":!!(Vo&&Vo.matches)}function Wo(){return{topbar:!(window.parent!==window),haptic(t){try{let e=window.parent;e!==window&&e.dispatchEvent(new e.CustomEvent("haptic",{detail:t}))}catch{}},openInHA(t){try{let e=window.parent;if(e!==window&&e.document){e.history.pushState(null,"",t),e.dispatchEvent(new e.CustomEvent("location-changed",{detail:{replace:!1}}));return}}catch{}window.open(t,"_top")}}}var He=class{constructor(){let t=new URL("ws",location.href);t.protocol=location.protocol==="https:"?"wss:":"ws:",this.statusHandlers=[],this.conn=new Ta(t.href,e=>this.statusHandlers.forEach(a=>a(e)))}onStatus(t){this.statusHandlers.push(t)}onReconnect(t){this.conn.onReconnect(t)}call(t,e={}){return this.conn.sendMessagePromise({type:t,...e})}memoriaIa(t,e={}){return this.call(`memoria/memoria_ia/${t}`,e)}bootstrap(){return this.call("memoria/bootstrap")}subscribe(t){return this.conn.subscribeMessage(t,{type:"memoria/subscribe"})}savePage(t){return this.call("memoria/page/save",{page:t})}deletePage(t){return this.call("memoria/page/delete",{page_id:t})}saveBlock(t){return this.call("memoria/block/save",{block:t})}saveMarks(t,e,a){return this.call("memoria/marks/save",{page_id:t,at:e,lines:a})}deleteBlock(t){return this.call("memoria/block/delete",{block_id:t})}rooms(t=!1){return this.call(t?"memoria/rooms/refresh":"memoria/rooms/get")}people(){return this.call("memoria/people")}saveCategory(t){return this.call("memoria/category/save",{category:t})}deleteCategory(t){return this.call("memoria/category/delete",{category_id:t})}aiStatus(){return this.call("memoria/ai/status")}usage(){return this.call("memoria/usage")}voiceStatus(t=!1){return this.call("memoria/voice/status",t?{fresh:!0}:{})}async voiceText(t){let e=await fetch(new URL("api/voice",location.href),{method:"POST",headers:{"content-type":"application/octet-stream"},body:t.buffer.slice(t.byteOffset,t.byteOffset+t.byteLength)}),a=await e.json().catch(()=>({}));if(!e.ok){let i=new Error(a.error||`Erro ${e.status}`);throw i.code=a.code,i}return a}async chat(t,e,a=[]){if(!a.length)return this.call("memoria/ai/chat",{messages:t,context:e});let i=await fetch(new URL("api/chat",location.href),{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({messages:t,context:e,files:a})}),r=await i.json().catch(()=>({}));if(!i.ok){let s=new Error(r.error||`Erro ${i.status}`);throw s.code=r.code,s}return r}reportUrl(t){return new URL(`relatorio?${t}`,location.href).href}saveSettings(t){return this.call("memoria/settings/save",t)}exportUrl(t){return new URL(`api/export/${t}`,location.href).href}async importFile(t){let e=await fetch(new URL("api/import",location.href),{method:"POST",headers:{"content-type":"application/octet-stream","x-file-name":encodeURIComponent(t.name||"")},body:t}),a=await e.json().catch(()=>({}));if(!e.ok)throw new Error(a.error||`Erro ${e.status}`);return a}versions(){return this.call("memoria/versions/list")}restoreVersion(t){return this.call("memoria/versions/restore",{name:t})}backups(){return this.call("memoria/backups/list")}createBackup(){return this.call("memoria/backups/create")}restoreBackup(t){return this.call("memoria/backups/restore",{name:t})}eraseAll(){return this.call("memoria/data/erase")}async extract(t){let e=await fetch(new URL("api/extract",location.href),{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(t)}),a=await e.json().catch(()=>({}));if(!e.ok){let i=new Error(a.error||`Erro ${e.status}`);throw i.code=a.code,i}return a}};var Yo="memoria.theme",kr=600,Sr=600,Jo=4,Ar={pautado:"Pautado",quadriculado:"Quadriculado",pontilhado:"Pontilhado",liso:"Liso"},Mr=Array.from({length:14},()=>d`<i></i>`),se=["categorias","relatorio","config","sobre"],Cr=["/relatorio"],re="memoria.blocos.categoria",Ko="memoria.buscar.agrupar",Zo="memoria.buscar.agrupar.fechado",Xo="memoria.buscar.grupos",Qo="memoria.blocos.vista",Ve="memoria.blocos.pessoa",Go="memoria.blocos.agrupar",Er="memoria.blocos.agrupar-fechado",qr="memoria.blocos.ver-fechado",ne="memoria.blocos.grupos-fechados",ts="memoria.buscar.pessoa",Oa="memoria.relatorio",es="memoria.buscar.arquivados",Tr="memoria.buscar.filtros",Pr="memoria.blocos.filtros",as="memoria.buscar.categoria",Ra="memoria.emojis",Or=["\u2705","\u274C","\u2B50","\u2764\uFE0F","\u{1F44D}","\u{1F64F}","\u{1F60A}","\u{1F602}","\u{1F389}","\u{1F4A1}","\u{1F4CC}","\u26A0\uFE0F","\u2757","\u2753","\u{1F449}","\u{1F4C5}","\u23F0","\u{1F6D2}","\u{1F48A}","\u{1F34E}","\u2615","\u{1F3E0}","\u{1F697}","\u{1F4B0}"];function Rr(){let o=0;try{let t=window,e=t.visualViewport;for(e&&(o=t.innerHeight-(e.offsetTop+e.height));t.frameElement&&t.parent&&t.parent!==t;){let a=t.frameElement.getBoundingClientRect(),i=t.parent,r=i.visualViewport;o=Math.max(o,a.bottom-(r?r.offsetTop+r.height:i.innerHeight)),t=i}}catch{}return o>1?Math.round(o):0}var g=(o,t="")=>d`<svg class="i ${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ct(G[o]||G.notebook)}</svg>`,N={get(o,t){try{let e=localStorage.getItem(o);return e==null?t:JSON.parse(e)}catch{return t}},set(o,t){try{localStorage.setItem(o,JSON.stringify(t))}catch{}}},is={Agora:"clock-3",Blocos:"library",Buscar:"search",Mais:"ellipsis",Categorias:"tag",Configura\u00E7\u00F5es:"sliders-horizontal",Sobre:"info",Relat\u00F3rio:"clipboard-list"},zr=(o="")=>/^Novo|^Nova/.test(o)?"plus":/^Folha/.test(o)?"notebook-text":/^Alterar/.test(o)?"pencil":/^Ajustes/.test(o)?"sliders-horizontal":{"Adicionar link":"link",Categoria:"tag","Colar mensagem":"clipboard-paste",Falar:"mic","Lendo\u2026":"scan-text","Revisar folha":"list-checks","Vers\xF5es anteriores":"archive-restore",Backups:"archive"}[o]||"notebook",Fr=(o="")=>/^Apagar/.test(o)?"trash":/^Restaurar/.test(o)?"archive-restore":/^Importar/.test(o)?"upload":"circle-alert",os="memoria-fechadas",ss="memoria-campos",rs=o=>{let t=o&&o.querySelector(":scope > .flabel");return t&&o.dataset&&o.dataset.chave?o.dataset.chave:t?t.textContent.trim().replace(/\s*\(.*\)$/,""):""},ns=o=>{if(!o)return"";let t=o.querySelector(":scope > .mais-head h2");return o.id||o.dataset&&o.dataset.card||(t?t.textContent.trim():"")},ls=(o,t)=>o.created-t.created||(o.id<t.id?-1:1),cs=o=>{let t=String(o||"").replace(/\D/g,"").slice(0,4);return t.length>2?`${t.slice(0,t.length-2)}:${t.slice(-2)}`:t},le=o=>String(o).padStart(2,"0"),ds=o=>`--c3:${Math.max(1,Math.min(3,o))};--c2:${Math.max(1,Math.min(2,o))}`,ce=o=>ft.find(t=>t.id===o),Ir=1100,Dr=1200,Nr=1e3,Lr=()=>!!(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches),za=class extends Ai($i(_i(Ro(_t)))){static properties={janela:{attribute:!1},_busca:{state:!0},_sair:{state:!0},api:{attribute:!1},env:{attribute:!1},_data:{state:!0},_ready:{state:!0},_bootError:{state:!0},_online:{state:!0},_path:{state:!0},_sel:{state:!0},_sheet:{state:!0},_form:{state:!0},_falta:{state:!0},_toast:{state:!0},_query:{state:!0},_sideQ:{state:!0},_theme:{state:!0},_cam:{state:!0},_pad:{state:!0},_wide:{state:!0},_spreadWide:{state:!0},_sideWide:{state:!0},_full:{state:!0},_turn:{state:!0},_peek:{state:!0},_choice:{state:!0},_now:{state:!0},_dark:{state:!0},_editing:{state:!0},_correria:{state:!0}};static styles=[Ni,Li,Vi,rt(Ji),rt(io),rt(ho),rt(xi),rt(yi),rt(Si),rt(Do)];constructor(){super(),this._busca={},this.api=null,this.env=null,this._data=null,this._correria={ultimo:null},this._ready=!1,this._bootError=null,this._online=!0,this._path=history.state&&history.state.rvPath||"",this._sheet=null,this._form=null,this._toast=null,this._query="",this._theme=N.get(Yo,"auto"),this._cam=null,this._pad=null,this._turn=null,this._peek=null,this._choice=null,this._now=Date.now(),this._dark=!1,this._editing=null,this._user={name:""},this._people=[],this._archOpen=!1,this._ai={ready:!1,images:!1,entities:[]},this._aiAt=0,this._voice=null,this._backups=null,this._version="",this._saving=new Map,this._base=new Map,this._dropped=new Set,this._slotKey=null,this._lastTyped=0,this._cache={data:null,pages:new Map,schedule:[]},this._onPopState=this._onPopState.bind(this),this._onVisible=this._onVisible.bind(this),this._onResize=()=>(this._fitTitles(),this._fitPad(),this._measureSplit()),this._mql=window.matchMedia?window.matchMedia("(prefers-color-scheme: dark)"):null,this._wideMq=window.matchMedia?window.matchMedia(`(min-width: ${Ir}px)`):null,this._wide=!!(this._wideMq&&this._wideMq.matches),this._spreadMq=window.matchMedia?window.matchMedia(`(min-width: ${Dr}px)`):null,this._sideMq=window.matchMedia?window.matchMedia(`(min-width: ${Nr}px)`):null,this._onWide=()=>{this._wide=!!(this._wideMq&&this._wideMq.matches),this._spreadWide=!!(this._spreadMq&&this._spreadMq.matches),this._sideWide=!!(this._sideMq&&this._sideMq.matches)},this._onWide(),this._onFullKey=t=>{if(!this._full||this._sheet||t.altKey||t.ctrlKey||t.metaKey)return;if(t.key==="Escape")return this._setFull(!1);if(t.key!=="ArrowRight"&&t.key!=="ArrowLeft"||!this._fullOn())return;let e=t.composedPath()[0];e&&/^(INPUT|SELECT)$/.test(e.tagName||"")||(t.preventDefault(),this._flip(t.key==="ArrowRight"?1:-1))},this._onFsChange=()=>{let t=this._fsDoc;t&&t.fullscreenElement?this._fsOn=!0:this._fsOn&&(this._fsOn=!1,this._full=!1,this._fullAgora())},this._onScheme=()=>this._syncDark()}connectedCallback(){super.connectedCallback(),Di(),window.addEventListener("popstate",this._onPopState),document.addEventListener("visibilitychange",this._onVisible),window.addEventListener("resize",this._onResize),this._mql&&this._mql.addEventListener&&this._mql.addEventListener("change",this._onScheme),this._wideMq&&this._wideMq.addEventListener&&this._wideMq.addEventListener("change",this._onWide),this._spreadMq&&this._spreadMq.addEventListener&&this._spreadMq.addEventListener("change",this._onWide),this._sideMq&&this._sideMq.addEventListener&&this._sideMq.addEventListener("change",this._onWide),window.addEventListener("keydown",this._onFullKey),this._tickTimer=setInterval(()=>this._tick(),2e4),this._themeTimer=setInterval(()=>this._theme==="auto"&&this._syncDark(),1500),window.MutationObserver&&(this._hostTheme=new MutationObserver(()=>this._syncDark()),this._hostTheme.observe(document.documentElement,{attributes:!0,attributeFilter:["data-theme"]})),this._syncDark(),this.api&&!this._started&&this._start()}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("popstate",this._onPopState),document.removeEventListener("visibilitychange",this._onVisible),window.removeEventListener("resize",this._onResize),this._mql&&this._mql.removeEventListener&&this._mql.removeEventListener("change",this._onScheme),this._wideMq&&this._wideMq.removeEventListener&&this._wideMq.removeEventListener("change",this._onWide),this._spreadMq&&this._spreadMq.removeEventListener&&this._spreadMq.removeEventListener("change",this._onWide),this._sideMq&&this._sideMq.removeEventListener&&this._sideMq.removeEventListener("change",this._onWide),window.removeEventListener("keydown",this._onFullKey),this._fsDoc&&this._fsDoc.removeEventListener("fullscreenchange",this._onFsChange),clearInterval(this._tickTimer),clearInterval(this._themeTimer),clearInterval(this._kbTimer),this._hostTheme&&this._hostTheme.disconnect(),clearTimeout(this._toastTimer),clearTimeout(this._turnTimer),clearTimeout(this._peopleRetry),this._stopStream(),this._stopVoice(),this._chatStop();for(let t of[...this._saving.keys()])this._flushSave(t)}willUpdate(t){t.has("api")&&this.api&&!this._started&&this.isConnected&&this._start(),this._data&&this._cache.data!==this._data&&this._reindex()}_markTabs(){let t=this.renderRoot&&this.renderRoot.querySelector(".tabs-wrap > .more-tabs");if(t&&(t.parentElement.classList.toggle("tem-esq",t.scrollLeft>2),t.parentElement.classList.toggle("tem-dir",t.scrollLeft+t.clientWidth<t.scrollWidth-2),window.ResizeObserver&&(!this._tabsRo||this._tabsRo.t!==t))){this._tabsRo&&this._tabsRo.ro.disconnect();let e=new ResizeObserver(()=>this._markTabs());e.observe(t),t.querySelectorAll("button").forEach(a=>e.observe(a)),this._tabsRo={t,ro:e}}}_closedCards(){if(!this._fechadas)try{this._fechadas=new Set(JSON.parse(localStorage.getItem(os)||"[]"))}catch{this._fechadas=new Set}return this._fechadas}_applyFolds(){let t=this.renderRoot;if(!t||!t.querySelectorAll)return;let e=this._closedCards();for(let a of t.querySelectorAll(".panel > .mais-head")){let i=a.parentElement,r=ns(i);if(!r)continue;let s=e.has(r);i.classList.add("dobra"),i.classList.toggle("fechada",s),a.setAttribute("role","button"),a.setAttribute("tabindex","-1"),a.setAttribute("aria-expanded",s?"false":"true")}}_closedFields(){if(!this._camposFechados)try{this._camposFechados=new Set(JSON.parse(localStorage.getItem(ss)||"[]"))}catch{this._camposFechados=new Set}return this._camposFechados}_applyFieldFolds(){let t=this.renderRoot;if(!t||!t.querySelectorAll)return;let e=this._closedFields();for(let a of t.querySelectorAll(".sheet .field")){let i=a.querySelector(":scope > .flabel");if(!i||!a.querySelector(":scope > .chip-row, :scope > .swatches, :scope > .papers, :scope > .time-list, :scope > .opt-rows, :scope > .eq-pick, :scope > .eq-sel, :scope > .seg.where"))continue;let r=rs(a);if(!r)continue;let s=e.has(r);a.classList.add("dobravel"),a.classList.toggle("shut",s),i.setAttribute("role","button"),i.setAttribute("tabindex","-1"),i.setAttribute("aria-expanded",s?"false":"true")}ca(t)}_toggleField(t){let e=rs(t.parentElement);if(!e)return;let a=this._closedFields();a.has(e)?a.delete(e):a.add(e);try{localStorage.setItem(ss,JSON.stringify([...a]))}catch{}this._haptic("light"),this._applyFieldFolds()}_toggleFold(t){let e=ns(t.parentElement);if(!e)return;let a=this._closedCards();a.has(e)?a.delete(e):a.add(e);try{localStorage.setItem(os,JSON.stringify([...a]))}catch{}this._haptic("light"),this._applyFolds()}firstUpdated(){window.tecladoComputador({raiz:()=>this.renderRoot,janelas:".sheet, .sair-caixa",adicionar:".add-top, .tab.fab"}),window.dobrarTudo.observar(this.renderRoot,{janelas:[{janela:".sheet",cabeca:".sheet-head",cabecas:".field > .flabel[aria-expanded]"}]}),this.renderRoot.addEventListener("dobrartudo-todas",a=>{this._cfgTodas=!!a.detail.liga,this.requestUpdate(),a.detail.espera=this.updateComplete}),window.semCorte&&window.semCorte.observar(this.renderRoot,{botoes:".seg > button, .btn, .pick, .chip"}),window.abaNova.ligar(this.renderRoot),this.janela?(this.toggleAttribute("janela",!0),Ho(()=>this._janelaFechar())):this._olharHaPath();let t=a=>{let i=a.target.closest&&a.target.closest(".panel.dobra > .mais-head");return i&&!a.target.closest("button, a, input, select, textarea, label")?i:null},e=a=>a.target.closest&&a.target.closest(".sheet .field.dobravel > .flabel")||null;this.renderRoot.addEventListener("click",a=>{let i=t(a);if(i)return this._toggleFold(i);let r=e(a);r&&(a.preventDefault(),this._toggleField(r))}),this.renderRoot.addEventListener("keydown",a=>{if(a.key!=="Enter"&&a.key!==" ")return;let i=t(a)||e(a);i&&(a.preventDefault(),i.classList.contains("flabel")?this._toggleField(i):this._toggleFold(i))})}updated(t){this.toggleAttribute("dark",this._dark);let e=this._janelaEst;e&&e.aberta&&!e.fim&&!this._sheet&&!this._cam&&this._janelaFim({novo:"fechou",tipo:e.tipo}),this._repLoad(),this._buscaConfig(),this._overSync(),this.toggleAttribute("full",this._fullOn());for(let a of this.renderRoot.querySelectorAll("textarea.ink.live"))this._syncMirror(a);if(this._fitPad(),this._measureSplit(),this._markTabs(),this._applyFolds(),this._applyFieldFolds(),requestAnimationFrame(()=>ca(this.renderRoot)),this._chatAfterRender(),t.has("_dark")&&(document.documentElement.style.colorScheme=this._dark?"dark":"light",document.body.style.background=this._dark?"var(--ha-bg-dark, #111111)":"var(--ha-bg-light, #fafafa)"),this._turn&&t.has("_turn")){let a=this.renderRoot.querySelector(".turn .face.front .ink");a&&(a.scrollTop=this._turn.snap.scroll||0)}if(this._fitTitles(),this._scrollChip){this._scrollChip=!1;let a=this.renderRoot.querySelector(".tchip.on, .tchip.peek");a&&a.scrollIntoView&&a.scrollIntoView({inline:"center",block:"nearest",behavior:"instant"})}}_fitTitles(){for(let t of this.renderRoot.querySelectorAll(".fit-title")){let e=`${t.textContent}|${t.clientWidth}`;if(t.dataset.fit===e)continue;t.style.fontSize="";let a=parseFloat(getComputedStyle(t).fontSize)||34;for(;t.scrollWidth>t.clientWidth+1&&a>12;)a-=2,t.style.fontSize=`${a}px`;t.dataset.fit=e}}_onVisible(){if(document.visibilityState==="visible")this._syncDark(),this._tick();else for(let[t,e]of this._saving)e.timer&&this._flushSave(t)}_syncDark(){let t;this._theme==="dark"?t=!0:this._theme==="light"?t=!1:t=Uo(),t!==this._dark&&(this._dark=t)}_setTheme(t){this._theme=t,N.set(Yo,t),this._syncDark()}async _start(){this._started=!0,this.api.onStatus(t=>{this._online=t}),this.api.onReconnect(()=>this._boot(!0)),await this._boot(!1),this.api.subscribe(t=>this._onEvent(t)).catch(()=>{})}async _boot(t){try{let e=await this.api.bootstrap();this._version=e.version||"",this._atalho=e.atalho||null,this._user=e.user||{name:""},this._people=Array.isArray(e.people)?e.people:[],!this._people.length&&!this._peopleRetry&&(this._peopleRetry=setTimeout(()=>this._loadPeople(),5e3)),this._ai=e.ai||{ready:!1,images:!1,entities:[]},this._aiAt=Date.now(),this._correria=e.correria||{ultimo:null},this._rooms=e.rooms||null;let a=e.data,i=a.pages.filter(r=>!this._dropped.has(r.id));for(let r of i)this._isDirty(r.id)||this._base.set(r.id,r.updated);for(let[r,s]of this._saving){let n=this._page(r);if(!n||!(s.dirty||s.inflight))continue;let l=i.findIndex(c=>c.id===r);l>=0?i[l]={...i[l],text:n.text}:i.push(n)}if(this._data={...a,pages:i},this._ready=!0,this._bootError=null,this._aiOn()&&!this._voiceAsked&&(this._voiceAsked=!0,this._loadVoice()),(!this._pad||!this._block(this._pad.block))&&this._enterView(),this.janela)this._janelaAbrir();else if(this._novoDepois){let r=this._novoDepois;this._novoDepois=null,this._abrirNovo(r)}if(t)for(let[r,s]of this._saving)s.dirty&&this._flushSave(r);this._tick()}catch(e){this._ready||(this._bootError=e.message||String(e)),t||setTimeout(()=>this._boot(!1),3e3)}}_reindex(){let t=new Map;for(let a of this._data.pages)t.has(a.block)||t.set(a.block,[]),t.get(a.block).push(a);for(let a of t.values())a.sort(ls);let e=this._agoraPerson();this._cache={data:this._data,person:e,pages:t,schedule:Co(this._data,{person:e})}}_allBlocks(){return[...this._data&&this._data.blocks||[]].sort((t,e)=>t.order-e.order||t.created-e.created)}_blocks(){return this._allBlocks().filter(t=>!t.archived)}_me(){return this._user&&this._user.person||""}_mine(t){return Sa(t,this._agoraPerson())}_agoraPerson(){return this._ownersOn()&&!(this._full&&this._wide)?this._me():""}_catsOn(){return this._app("cats_off",!1)!==!0}_ownersOn(){return this._app("owners_off",!1)!==!0}_roomsOn(){return this._app("rooms_on",!1)===!0}_equipsOn(){return this._app("equips_on",!1)===!0}_invRooms(){return this._rooms&&this._rooms.comodos||[]}_invItems(){let t=this._rooms;if(this._itemsMemo&&this._itemsMemo.src===t)return this._itemsMemo.list;let e=this._invRooms(),a=r=>{let s=e.findIndex(n=>n.id===r);return s<0?e.length:s},i=(t&&t.itens||[]).map(r=>({...r,roomId:r.comodo,roomName:(e.find(s=>s.id===r.comodo)||{}).nome||""})).sort((r,s)=>a(r.roomId)-a(s.roomId)||r.nome.localeCompare(s.nome,"pt-BR"));return this._itemsMemo={src:t,list:i},i}_roomsOfBlock(t){if(t.rooms&&t.rooms.length)return t.rooms;let e=this._invItems();return[...new Set((t.equips||[]).map(a=>(e.find(i=>i.id===a)||{}).roomId).filter(Boolean))]}_equipNames(t){if(!this._equipsOn()||!(t.equips&&t.equips.length))return[];let e=this._invItems();return t.equips.map(a=>(e.find(i=>i.id===a)||{}).nome).filter(Boolean)}_owner(t){return this._ownersOn()&&t&&t.owner||""}_block(t){return this._data&&this._data.blocks.find(e=>e.id===t)}_cats(){return[...this._data&&this._data.categories||[]].sort((t,e)=>t.order-e.order||t.name.localeCompare(e.name,"pt-BR"))}_cat(t){return t?this._cats().find(e=>e.id===t):null}_page(t){return this._data&&this._data.pages.find(e=>e.id===t)}_pagesOf(t){return this._data&&this._cache.data!==this._data&&this._reindex(),this._cache.pages.get(t)||[]}_schedule(){return this._data&&(this._cache.data!==this._data||this._cache.person!==this._agoraPerson())&&this._reindex(),this._cache.schedule}_app(t,e){let a=this._data&&this._data.app?this._data.app[t]:void 0;return a===void 0?e:a}_accentDaily(){return this._app("accent_daily",!0)!==!1}_accent(){return this._accentDaily()?Ui(yt,new Date(this._now)):tt(this._app("accent","lilas"))||tt("lilas")}_colorOf(t){return t&&tt(t.color)||tt("lilas")}_cv(t){return $t(this._colorOf(t),this._dark)}_putPage(t){let e=this._data.pages.slice(),a=e.findIndex(i=>i.id===t.id);a>=0?e[a]=t:e.push(t),this._data={...this._data,pages:e}}_removePage(t){this._data={...this._data,pages:this._data.pages.filter(e=>e.id!==t)}}_putBlock(t){let e=this._data.blocks.slice(),a=e.findIndex(i=>i.id===t.id);a>=0?e[a]=t:e.push(t),this._data={...this._data,blocks:e}}_isDirty(t){let e=this._saving.get(t);return!!(e&&(e.dirty||e.inflight||e.timer))}_onEvent(t){if(!(!this._data||!t)){if(t.kind==="page"){let e=t.page;if(this._dropped.has(e.id))return;let a=this._page(e.id);if(this._isDirty(e.id)&&a){e.text===a.text&&this._putPage({...e});return}this._base.set(e.id,e.updated),this._putPage(e)}else if(t.kind==="page_deleted")this._dropPageLocally(t.id);else if(t.kind==="marks"){let e={...this._data.marks||{}};t.marks?e[t.id]=t.marks:delete e[t.id],this._data={...this._data,marks:e}}else if(t.kind==="block"){this._putBlock(t.block);let e=this._pad&&this._block(this._pad.block);this._view().name==="now"&&(!e||!this._mine(e))&&(this._peek=null,this._choice=null,this._setPad(this._nowPad()))}else if(t.kind==="block_deleted")this._data={...this._data,blocks:this._data.blocks.filter(e=>e.id!==t.id),pages:this._data.pages.filter(e=>e.block!==t.id)},this._pad&&this._pad.block===t.id&&(this._view().name==="block"?this._go("/blocos",!0):this._enterView());else if(t.kind==="category"){let e=this._cats().slice(),a=e.findIndex(i=>i.id===t.category.id);a>=0?e[a]=t.category:e.push(t.category),this._data={...this._data,categories:e}}else if(t.kind==="category_deleted"){let e=this._data.blocks.map(a=>a.category===t.id?Object.fromEntries(Object.entries(a).filter(([i])=>i!=="category")):a);this._data={...this._data,categories:this._cats().filter(a=>a.id!==t.id),blocks:e}}else if(t.kind==="reset"){this._applyReset(t.data);return}else if(t.kind==="correria")this._correria={...this._correria,ultimo:t.ultimo||null};else if(t.kind==="rooms")this._rooms=t.rooms||null;else if(t.kind==="settings"){let e=(t.app&&t.app.ai_entity)!==this._app("ai_entity",void 0)||(t.app&&t.app.ai_photos)!==this._app("ai_photos",void 0),a=this._aiOn();this._data={...this._data,periods:t.periods,app:t.app},e&&this._refreshAi(),!a&&this._aiOn()&&this._loadVoice()}this._tick()}}_applyReset(t){for(let a of this._saving.values())clearTimeout(a.timer);this._saving.clear(),this._dropped.clear(),this._base=new Map(t.pages.map(a=>[a.id,a.updated])),this._data=t,this._pad=null,this._peek=null,this._choice=null,this._slotKey=null;let e=this._view();e.name==="block"&&!this._block(e.id)?this._go("/blocos",!0):this._enterView(),this._tick()}_dropPageLocally(t){let e=this._saving.get(t);e&&clearTimeout(e.timer),this._saving.delete(t),this._base.delete(t);let a=this._page(t);if(a&&(this._removePage(t),this._pad&&this._pad.page===t)){let i=this._pagesOf(a.block),r=i.filter(s=>ls(s,a)<0);this._pad={...this._pad,page:r.length?r[r.length-1].id:i.length?i[0].id:"new"}}}_onInk(t){let e=this._spreadText();e!=null&&(this._caretAbs=this._absOf(t.target,t.target.selectionStart)),this._onInkText(e??t.target.value)}_onInkText(t){let e=this._pad;if(!e)return;this._lastTyped=Date.now();let a=e.page!=="new"?this._page(e.page):null;if(a)this._putPage({...a,text:t});else{if(!t.trim())return;let i=Date.now();a={id:Pt(),block:e.block,text:t,times:[],created:i,updated:i},this._putPage(a),this._pad={...e,page:a.id},this._editing==="new"&&(this._editing=a.id)}this._queueSave(a.id)}_queueSave(t,e=kr){let a=this._saving.get(t)||{timer:null,inflight:!1,dirty:!1};a.dirty=!0,clearTimeout(a.timer),a.timer=setTimeout(()=>this._flushSave(t),e),this._saving.set(t,a)}async _flushSave(t){let e=this._saving.get(t);if(!e||(clearTimeout(e.timer),e.timer=null,e.inflight||!e.dirty))return;let a=this._page(t);if(!a){this._saving.delete(t);return}e.dirty=!1,e.inflight=!0,e.sentText=a.text;let i={id:t,block:a.block,text:a.text};this._base.has(t)?i.base=this._base.get(t):i.created=a.created;let r=!1;try{let s=await this.api.savePage(i);this._base.set(t,s.updated);let n=this._page(t);n&&!this._dropped.has(t)&&this._putPage({...s,text:n.text,times:n.times,block:n.block})}catch(s){s.code==="conflict"&&s.page?this._resolveConflict(t,s.page,e):s.code==="disconnected"?e.dirty=!0:(e.dirty=!0,this._showToast(`N\xE3o consegui salvar a folha: ${s.message}`)),r=s.code!=="disconnected"&&s.code!=="conflict"}finally{e.inflight=!1}if(e.deleteAfter){this._saving.delete(t),this.api.deletePage(t).catch(()=>{});return}e.dirty&&this._online&&!r?this._queueSave(t,200):!e.dirty&&!e.timer&&this._saving.delete(t)}_resolveConflict(t,e,a){let i=this._page(t),r=i?i.text:"";if(a.dirty=!1,this._base.set(t,e.updated),this._putPage(e),r.trim()&&r!==e.text){let s=Date.now(),n={id:Pt(),block:e.block,text:r,times:[],created:s,updated:s};this._putPage(n),this._queueSave(n.id,0),this._showToast("Esta folha mudou em outro aparelho. Sua vers\xE3o virou uma folha nova.",{label:"Ver",run:()=>this._openPage(e.block,n.id)})}}async _savePageMeta(t,e){let a=this._page(t);if(!a)return null;this._putPage({...a,...e});let i=this._saving.get(t);i&&(i.timer||i.dirty)&&await this._flushSave(t);try{let r=await this.api.savePage({id:t,block:a.block,...e,...this._base.has(t)?{}:{text:a.text,created:a.created}});this._base.set(t,r.updated);let s=this._page(t);return this._putPage({...r,text:s?s.text:r.text}),r}catch(r){return this._putPage(a),this._showToast(`N\xE3o consegui salvar: ${r.message}`),null}}_deletePage(t){let e=this._saving.get(t),a=this._base.has(t);if(this._dropped.add(t),this._dropPageLocally(t),e&&e.inflight){e.deleteAfter=!0,this._saving.set(t,e);return}a&&this.api.deletePage(t).catch(()=>{})}_leave(t){if(!t||!t.page||t.page==="new")return;let e=this._page(t.page);e&&(!e.text.trim()&&!(e.times||[]).length?this._deletePage(e.id):this._saving.has(e.id)&&this._flushSave(e.id))}_lastPad(t){let e=this._pagesOf(t);return{block:t,page:e.length?e[e.length-1].id:"new"}}_setPad(t,{keepTurn:e=!1}={}){let a=this._pad;a&&t&&a.block===t.block&&a.page===t.page||(e||(clearTimeout(this._turnTimer),this._turn=null,this._pendingPad=null),this._pad=t,a&&this._leave(a))}_padEntryPad(t){return t?t.page&&this._page(t.page)?{block:t.block,page:t.page}:this._lastPad(t.block):null}_slot(){let t=this._schedule(),e=ka(new Date(this._now));return{entries:t,min:e,cur:je(t,e),next:Eo(t,e)}}_keyOf(t){return t?`${t.min}|${t.block}|${t.page||""}`:""}_pickIn(t){return t?t.entries.find(e=>this._keyOf(e)===this._choice)||t.main:null}_nowPad(){let{cur:t}=this._slot();if(this._peek){let e=this._padEntryPad(this._pickIn(this._peek));if(e)return e}return t?this._padEntryPad(this._pickIn(t)):null}_enterView(){if(!this._data)return;let t=this._view();if(t.name!=="search"&&(this._sel=null),t.name==="block"){if(!this._block(t.id))return;let e=this._openAt&&this._openAt.block===t.id?this._openAt.page:null;this._openAt=null,this._setPad(e&&(e==="new"||this._page(e))?{block:t.id,page:e}:this._lastPad(t.id))}else t.name==="now"?(this._peek=null,this._choice=null,this._setPad(this._nowPad()),this._scrollChip=!0):this._pad&&this._leave(this._pad);if(t.name==="config"){let e=this._configTab();e==="integracoes"&&(this._refreshAi(!1),this._aiOn()&&!this._voice&&this._loadVoice(),this._aiOn()&&this._loadUsage()),e==="dados"&&this._loadBackups()}}_tick(){if(this._now=Date.now(),!this._data)return;let{cur:t}=this._slot(),e=t?`${t.min}|${t.entries.map(s=>this._keyOf(s)).join(",")}`:"";if(e===this._slotKey)return;let i=!(this._slotKey==null)&&this._view().name==="now"&&!this._peek,r=this.renderRoot&&this.renderRoot.querySelector("textarea.ink");i&&r&&this.renderRoot.activeElement===r||(this._slotKey=e,this._choice=null,this._scrollChip=!0,i&&this._setPad(this._nowPad()))}_peekAt(t){let{cur:e}=this._slot();this._choice=null;let a=e&&t.min===e.min?null:t;if(!a)return this._backToNow();this._peek=a;try{history.state&&history.state.rvPeek||history.pushState({...history.state||{},rvPeek:!0},"")}catch{}this._setPad(this._nowPad()),this._haptic("light")}_backToNow(){if(this._peek&&history.state&&history.state.rvPeek&&!history.state.rvSheet)return history.back();this._peekOff()}_peekOff(){this._peek=null,this._choice=null,this._scrollChip=!0,this._setPad(this._nowPad())}_choose(t){this._choice=this._keyOf(t),this._setPad(this._padEntryPad(t))}_snap(t){let e=this._block(t.block),a=this._pagesOf(t.block),i=t.page!=="new"?this._page(t.page):null,r=i?a.indexOf(i):a.length,s=this.renderRoot.querySelector("textarea.ink");return{text:i?i.text:"",paper:e?e.paper:"pautado",created:i?i.created:null,times:i?i.times:[],num:r+1,total:a.length+(i?0:1),scroll:s&&this._pad&&this._pad.page===t.page?s.scrollTop:0}}_flip(t){if(this._turn||!this._pad)return;let e=this._pad,a=this._pagesOf(e.block),i=e.page==="new"||!this._page(e.page),r=i?a.length:a.findIndex(c=>c.id===e.page),s=this._fullOn()&&a.length>1,n;if(s&&!i&&t>0&&r>=a.length-1)n=a[0].id;else if(s&&t<0&&r<=0)n=a[a.length-1].id;else{if(this._fullOn()&&t>0&&(i||r>=a.length-1))return this._haptic("light");if(t>0){if(i)return this._haptic("light");if(r>=a.length-1){if(!a[r].text.trim())return this._showToast("Esta folha ainda est\xE1 em branco");n="new"}else n=a[r+1].id}else{if(r<=0)return this._haptic("light");n=a[r-1].id}}this._haptic("light");let l={block:e.block,page:n};if(this._spread()){let c=this.renderRoot.querySelector("textarea.ink");c&&this.renderRoot.activeElement===c&&n!=="new"&&c.blur(),this._setPad(l),n==="new"&&this.updateComplete.then(()=>(this.renderRoot.querySelector("textarea.ink")||{focus(){}}).focus({preventScroll:!0}));return}if(n==="new"){let c=this.renderRoot.querySelector("textarea.ink");c&&c.focus({preventScroll:!0})}else{let c=this.renderRoot.querySelector("textarea.ink");c&&this.renderRoot.activeElement===c&&c.blur()}if(Lr()){this._setPad(l);return}if(t>0){let c=this._snap(e);this._setPad(l),this._turn={dir:"next",snap:c,key:Date.now()}}else this._turn={dir:"prev",snap:this._snap(l),key:Date.now()},this._pendingPad=l;clearTimeout(this._turnTimer),this._turnTimer=setTimeout(()=>{let c=this._pendingPad;this._pendingPad=null,c&&this._setPad(c,{keepTurn:!0}),this._turn=null;let p=this.renderRoot.querySelector("textarea.ink");p&&!this._turn&&(p.scrollTop=0)},Sr)}_touchStart(t){let e=t.touches&&t.touches[0];this._tx=e?{x:e.clientX,y:e.clientY,at:Date.now()}:null}_touchEnd(t){let e=this._tx;this._tx=null;let a=t.changedTouches&&t.changedTouches[0];if(!e||!a||Date.now()-e.at>600)return;let i=a.clientX-e.x,r=a.clientY-e.y;Math.abs(i)>60&&Math.abs(r)<45&&this._flip(i<0?1:-1)}async _openPage(t,e=null){this._closeSheet();let a=this._view();a.name==="block"&&a.id===t||a.name==="now"&&this._pad&&this._pad.block===t?this._setPad(e?{block:t,page:e}:this._lastPad(t)):(this._openAt={block:t,page:e},await this._go(`/bloco/${t}`)),e==="new"&&this.updateComplete.then(()=>{let i=this.renderRoot.querySelector("textarea.ink");i&&i.focus({preventScroll:!0})})}_view(){let t=(this._path||"").replace(/\/+$/,""),e;return(e=t.match(/^\/bloco\/([a-z0-9]+)$/i))?{name:"block",id:e[1]}:t==="/blocos"?{name:"shelf"}:t==="/buscar"?{name:"search"}:t==="/mais"?{name:"more"}:t==="/relatorio"?{name:"relatorio"}:t==="/categorias"?{name:"categorias"}:t==="/sobre"?{name:"sobre"}:(e=t.match(/^\/config(?:\/(integracoes|dados|aparencia|opcoes))?$/))?{name:"config",tab:e[1]||"integracoes"}:{name:"now"}}async _go(t,e=!1,a=null){this._sheet&&this._closeSheet(),this._buscaSaiu(),this._popping&&await this._popping;let i=!e&&!!(history.state&&history.state.rvPeek&&!history.state.rvSheet),r=(history.state&&history.state.rvDepth||0)+(e||i?0:1),s={...a||{},rvDepth:r,rvPath:t};e||i?history.replaceState(s,""):history.pushState(s,""),this._path=t,this._enterView();let n=this.renderRoot&&this.renderRoot.querySelector("main");n&&n.scrollTo({top:0,behavior:"instant"})}_back(){history.state&&history.state.rvDepth>0?history.back():this._go("",!0)}_openFromMenu(t){this._haptic("light"),this._go(t,!1,{rvUp:!0})}_openReport(){this._view().name!=="relatorio"&&this._go("/relatorio")}_repQuery(t){let e=N.get(Oa,{})||{},a=new URLSearchParams;return t&&a.set("parte","1"),e.categoria&&(e.categoria==="sem"||this._cat(e.categoria))&&a.set("categoria",e.categoria),e.bloco&&this._block(e.bloco)&&a.set("bloco",e.bloco),t&&a.set("tema",this._dark?"escuro":"claro"),a.set("cor",this._accent().fill),a.toString()}_repEscolher(t,e){let a={...N.get(Oa,{})||{}};a[t]=e||"",t==="categoria"&&(a.bloco=""),N.set(Oa,a),this.requestUpdate()}_repLoad(){if(this._view().name!=="relatorio"){this._repKey=null;return}let t=a=>`<p style="color:var(--rv-text-2,#888);margin:16px 0">${a}</p>`;if(!this.api.reportUrl){this._repKey!=="previa"&&(this._repKey="previa",this._repHtml=t("Na pr\xE9via, o relat\xF3rio n\xE3o abre."),this.requestUpdate());return}let e=this._repQuery(!0);this._repKey!==e&&(this._repKey=e,this._repHtml||(this._repHtml=t("Abrindo o relat\xF3rio\u2026")),fetch(this.api.reportUrl(e)).then(a=>a.ok?a.text():Promise.reject(new Error(String(a.status)))).then(a=>{if(this._repKey!==e)return;let i=bi(a);this._repHtml=a,this._repEscolhas=i.escolhas,this.requestUpdate(),this._repEmojis(i.faltam)}).catch(()=>{this._repKey===e&&(this._repKey=null,this._repHtml=t("N\xE3o deu para abrir o relat\xF3rio. Tente de novo."),this.requestUpdate())}))}_repEmojis(t){let e=t&&t.length?vi(t):{};if(!Object.keys(e).length)return;let a=()=>{clearTimeout(i),this._repEsperando=!1,this.requestUpdate()},i=setTimeout(a,4e3);this._repEsperando=!0,this.requestUpdate(),fetch(new URL("relatorio/emojis",location.href),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({glifos:e})}).then(a,a)}_baixarPdf(t){if(!this.api.reportUrl)return t.preventDefault(),this._showToast("Na pr\xE9via o PDF n\xE3o \xE9 baixado.");if(this._repEsperando)return t.preventDefault();gi(t)&&this._showToast("Baixando o PDF\u2026")}_renderReport(){let t=this._repEscolhas,e=this.api.reportUrl?this.api.reportUrl(this._repQuery(!1)).replace(/\/relatorio\?/,"/relatorio.pdf?"):"#",a=n=>d`<option value=${n.id} ?selected=${t.bloco===n.id}>${n.nome}</option>`,i=t?t.blocos.filter(n=>n.arquivado):[],r=t?d`${t.categorias.length?d`<select class="select" aria-label="Categoria" @change=${n=>this._repEscolher("categoria",n.target.value)}>
                <option value="" ?selected=${!t.categoria}>Todas as categorias</option>
                ${t.categorias.map(n=>d`<option value=${n.id} ?selected=${t.categoria===n.id}>${n.nome}</option>`)}
                ${t.sem?d`<option value="sem" ?selected=${t.categoria==="sem"}>Sem categoria</option>`:x}
              </select>`:x}
          <select class="select" aria-label="Bloco" @change=${n=>this._repEscolher("bloco",n.target.value)}>
            <option value="" ?selected=${!t.bloco}>${t.categoria?"Todos os blocos dela":"Todos os blocos"}</option>
            ${t.blocos.filter(n=>!n.arquivado).map(a)}
            ${i.length?d`<optgroup label=${`Arquivados (${i.length})`}>${i.map(a)}</optgroup>`:x}
          </select>`:x,s=t?t.categorias.length?3:2:1;return d`<section class="page relatorio-tela">
      ${this._renderHead("Relat\xF3rio",null,!this._sideOn())}
      <div class="rep-tools" style=${`--n:${s}`}>
        ${r}
        <a class="btn primary" href=${e} download=${t&&t.pdf||"anotacoes.pdf"} aria-disabled=${this._repEsperando?"true":"false"} @click=${n=>this._baixarPdf(n)}>${g("download")}Baixar PDF</a>
      </div>
      <rel-corpo class="rep-corpo" .html=${this._repHtml||""}></rel-corpo>
    </section>`}_fromMenu(){return se.includes(this._view().name)&&!!(history.state&&history.state.rvUp)}_toMenu(){this._fromMenu()?history.back():this._go("/mais",!0)}_onSwipeStart(t){this._sw=this._sheet||this._cam||this._turn?null:Ki(t,".pad")}_onSwipeEnd(t){let e=Zi(t,this._sw);if(this._sw=null,!e||this._sheet||this._cam)return;let a=[["now",""],["shelf","/blocos"],["search","/buscar"],["more","/mais"]],i=this._view().name;if(i==="block"){if(e>0)return;this._haptic("light"),this._back();return}if(se.includes(i)){if(e>0)return;this._haptic("light"),this._toMenu(),pa(this,"more",e);return}let r=a.findIndex(([n])=>n===i),s=r+e;r<0||s<0||s>=a.length||(this._haptic("light"),this._goTab(a[s][1]),pa(this,a[s][0],e))}_popEntry(t,e=1){if(!(history.state&&history.state[t]))return Promise.resolve();let a=new Promise(i=>{let r=()=>{clearTimeout(s),this._popWaiters=(this._popWaiters||[]).filter(n=>n!==r),this._popping===a&&(this._popping=null),i()},s=setTimeout(r,600);this._popWaiters=[...this._popWaiters||[],r]});return this._popping=a,history.go(-e),a}_goTab(t){let e=this._view().name;if(se.includes(e)){if(t==="/mais")return this._toMenu();if(t!==""&&this._fromMenu()){this._afterPop=t,history.back();return}}if(t===""){if(e==="now"){this._peek&&this._backToNow();let i=this.renderRoot.querySelector("main");i&&i.scrollTo({top:0});return}let a=history.state&&history.state.rvDepth||0;a>0?history.go(-a):this._go("",!0);return}if(t==="/blocos"&&e==="block"){this._go(t,!0);return}this._go(t,e!=="now")}_overWant(){return!!(this._sheet&&(this._rec||this._chatRec||this._sheet==="chat"&&Gi()))}_overSync(){if(!this._sheet||this._cam)return;let t=!!(history.state&&history.state.rvOver),e=this._overWant();if(e&&!t)try{history.pushState({...history.state||{},rvOver:!0},"")}catch{}else!e&&t&&!this._overPop&&(this._overPop=!0,history.back())}_onPopState(){if(this._sobra=!1,this._overPop){this._overPop=!1;for(let a of[...this._popWaiters||[]])a();return}if(this._passo&&!(history.state&&history.state.rvStep)&&(this._passo=!1,this._sheet==="new"&&history.state&&history.state.rvSheet&&!this._cam)){this._stopVoice(),this._importToken=0,this._setForm({step:"pick",error:null,note:null,rec:"off"});for(let a of[...this._popWaiters||[]])a();return}if(this._sheet&&history.state&&history.state.rvSheet&&!history.state.rvOver&&!this._cam&&this._overWant()){let a=!!this._rec;a&&this._stopVoice(),this._chatRec&&this._chatMicCancel(),Ae(),a&&this._form&&this._form.step==="voice"&&this._setForm({rec:"off"}),this.requestUpdate();for(let i of[...this._popWaiters||[]])i();return}if(this._sheet&&!this._parentSheet&&(this._guardaPula||!(history.state&&history.state.rvSheet))&&!this._cam&&this._guardaPop()){for(let a of[...this._popWaiters||[]])a();return}if(this._cam&&!(history.state&&history.state.rvCam)&&this._closeCamera(!0),this._parentSheet&&!(history.state&&history.state.rvSub)){let a=this._parentSheet;this._parentSheet=null,this._sheet&&history.state&&history.state.rvSheet&&(this._sheet=a.sheet,this._form=a.form)}this._sheet&&!(history.state&&history.state.rvSheet)&&(this._stopVoice(),this._chatStop(),this._sheet=null,this._form=null),this._peek&&!(history.state&&history.state.rvPeek)&&!this._sheet&&this._peekOff(),this._sel&&!(history.state&&history.state.rvSel)&&!this._sheet&&(this._sel=null);let t=history.state&&history.state.rvPath||"";if(t!==this._path){this._path=t;let a=this._view();a.name==="block"&&this._data&&!this._block(a.id)?this._go("/blocos",!0):this._enterView()}for(let a of[...this._popWaiters||[]])a();let e=this._afterPop;this._afterPop=null,e!=null&&this._go(e,!0)}async _openSheet(t,e=null){let a=!!this._sheet;if(!a&&this._popping&&await this._popping,this._sheet=t,this._form=e,this._falta="",this._guardaAbriu(),!a&&matchMedia("(hover: hover) and (pointer: fine)").matches&&this.updateComplete.then(()=>{let i=this.renderRoot&&this.renderRoot.querySelector(".sheet");i&&!i.contains(this.renderRoot.activeElement)&&i.focus({preventScroll:!0})}),!a)try{history.pushState({...history.state||{},rvSheet:!0},"")}catch{}}_closeSheet(){if(!this._sheet)return Promise.resolve();this._releaseImages(),this._stopVoice(),this._sheet==="chat"&&this._chatStop();let t=!!this._parentSheet,e=!!(history.state&&history.state.rvStep);this._parentSheet=null,this._passo=!1,this._sheet=null,this._form=null;let a=this._sobra&&!e;return this._sobra=!1,this._popEntry("rvSheet",(t?2:1)+(e||a?1:0)+(history.state&&history.state.rvOver?1:0))}_passoEntra(t=!1){if(this._sheet!=="new"||history.state&&history.state.rvStep)return;let e={...history.state||{},rvStep:!0,rvOver:!1,rvCam:!1};try{t||this._sobra?history.replaceState(e,""):history.pushState(e,""),this._passo=!0}catch{}this._sobra=!1}_sobraSai(){this._sobra&&(this._sobra=!1,history.state&&history.state.rvSheet&&!history.state.rvStep&&history.back())}_openSubSheet(t,e){if(!this._sheet)return this._openSheet(t,e);this._parentSheet={sheet:this._sheet,form:this._form},this._sheet=t,this._form=e;try{history.pushState({...history.state||{},rvSheet:!0,rvSub:!0},"")}catch{}}_sheetBack(){this._parentSheet&&history.state&&history.state.rvSub?history.back():this._fechar()}_guardaSalvar(t){return{block:"_saveBlockSheet",category:"_saveCategorySheet",bulk:"_applyBulk",pagemenu:"_savePageMenu"}[t]||null}_openConfirm(t){return this._openSubSheet("confirm",t)}_setForm(t){this._falta&&this._falta in t&&(this._falta=""),this._form={...this._form,...t}}async _recusar(t){this._falta=t,await this.updateComplete,Ia(this.renderRoot&&this.renderRoot.querySelector(`.sheet [data-obrigatorio="${t}"]`))}_haptic(t){this.env&&this.env.haptic&&this.env.haptic(t)}_showToast(t,e=null){clearTimeout(this._toastTimer),this._toast={text:t,action:e,id:Date.now()},this._toastTimer=setTimeout(()=>this._toast=null,e?5e3:2600)}_userName(){let t=Pa();return(this._user&&this._user.name||t&&t.user&&t.user.name||"").trim().split(/\s+/)[0]}_aiOn(){return this._app("ai_off",!1)!==!0}_aiEff(){return this._aiOn()?this._ai||{}:{ready:!1,images:!1,entities:[],off:!0}}async _setAiOn(t){await this._saveSettings({app:{ai_off:t?null:!0}}),t&&(this._refreshAi(),this._loadVoice(!0))}async _loadVoice(t=!1){if(!(!this.api||!this.api.voiceStatus)){try{this._voice=await this.api.voiceStatus(t)}catch(e){this._voice={ready:!1,reason:e.message}}this.requestUpdate()}}async _chooseVoice(t){await this._saveSettings({app:{voice_engine:t||null}}),await this._loadVoice(!0),this._showToast("Fala para texto atualizada")}_renderMicBtn(){return!this._aiOn()||!this._voice||!this._voice.ready?x:d`<button class="mic-top" aria-label="Falar: adicionar folha falando" title="Falar" @click=${()=>this._openNew("voice")}>${g("mic")}<span class="top-lbl">Falar</span></button>`}async _startVoice(){if(this._rec||!this._form)return;this._setForm({step:"voice",rec:"starting",secs:0,level:0,error:null});let t=new zt(e=>this._voiceLevel=e);this._rec=t;try{await t.start()}catch(e){t.cancel(),this._rec===t&&(this._rec=null),this._form&&this._form.step==="voice"&&this._setForm({rec:"off",error:qe(e)});return}if(this._rec!==t||!this._form||this._form.step!=="voice")return t.cancel();this._setForm({rec:"on"}),clearInterval(this._recTimer),this._recTimer=setInterval(()=>{if(this._rec!==t)return clearInterval(this._recTimer);let e=t.seconds();this._setForm({secs:e,level:this._voiceLevel||0}),e>=120&&this._finishVoice()},120)}_stopVoice(){clearInterval(this._recTimer),this._rec&&this._rec.cancel(),this._rec=null}async _finishVoice(){let t=this._rec;if(!t)return;clearInterval(this._recTimer),this._rec=null;let e=t.stop();if(e.length<16e3*.4){this._setForm({rec:"off",error:"N\xE3o ouvi nada. Toque no microfone e fale."});return}let a=this._importToken=Date.now();this._setForm({step:"loading",error:null,prevStep:"voice",loadingText:"Transcrevendo o que voc\xEA disse\u2026"});try{let i=await this.api.voiceText(e);if(this._importToken!==a||this._sheet!=="new")return;this._setForm({text:i.text,heard:i.text}),this._readText(!0)}catch(i){if(this._importToken!==a||this._sheet!=="new")return;this._setForm({step:"voice",rec:"off",error:i.message||"N\xE3o consegui transcrever."})}}_renderVoiceStep(t){let e=this._form,a=e.rec==="on",i=Math.floor((e.secs||0)/60),r=String(Math.floor((e.secs||0)%60)).padStart(2,"0"),s=this._block(e.target);return d`
      ${t}
      <div class="voice ${a?"on":""}">
        <button class="voice-mic" style="--lvl:${a?(e.level||0).toFixed(2):0}" aria-label=${a?"Pronto: usar o que falei":"Come\xE7ar a falar"} @click=${()=>a?this._finishVoice():this._startVoice()}>
          <span class="voice-ring"></span>${g(a?"check":"mic")}
        </button>
        <div class="voice-state">${a?d`<b>Ouvindo…</b> <span class="voice-time">${i}:${r}</span>`:e.rec==="starting"?"Abrindo o microfone\u2026":"Toque no microfone e fale"}</div>
        <p class="voice-hint">${a?"Toque de novo quando terminar.":d`Por exemplo: <i>“Reunião de sexta: levar o orçamento e confirmar o horário com a Ana”</i>.`}</p>
        ${s?d`<p class="voice-hint">Vai para <b>${s.name}</b> (dá para trocar na revisão).</p>`:x}
      </div>
      ${e.error?d`<div class="imp-error">${g("circle-alert")}<span>${e.error}</span></div>`:x}
      <div class="sheet-actions">
        <button class="btn primary" ?disabled=${!a} @click=${()=>this._finishVoice()}>${g("sparkles")}Pronto</button>
      </div>
    `}_renderVoicePanel(){let t=this._voice,e=this._app("voice_engine","")||"",a=t&&t.options||[],i=!t||this._voiceChecking,r=i?"off":t.ready&&!t.missing?"ok":t.ready?"warn":"bad",s=i?"Verificando\u2026":t.ready?"Pronto para ouvir":"Sem fala para texto",n=i?"":t.ready?`Transcreve com ${t.name}.${t.missing?" O escolhido n\xE3o foi encontrado: usando o autom\xE1tico.":""}`:t.reason||"",l=async()=>{this._voiceChecking=!0,this.requestUpdate(),await this._loadVoice(!0),this._voiceChecking=!1,this.requestUpdate()};return d`<div class="panel" id="falar">
      ${this._secHead("mic","Falar","Quem transforma a fala em texto. N\xE3o muda o assistente de voz do Home Assistant.")}
      <div class="ai-state ${r}"><span class="dot"></span><div><b>${s}</b>${n?d`<span>${n}</span>`:x}</div></div>
      ${a.length||e?d`<label class="field" style="margin:14px 0 0">
            <span class="flabel">${g("mic","lbl-ic")}Fala para texto</span>
            <select class="select" aria-label="Fala para texto" @change=${c=>this._chooseVoice(c.target.value)}>
              <option value="" ?selected=${!e}>Automático${t&&t.auto?`: ${t.auto.name}`:""}</option>
              ${a.map(c=>d`<option value=${c.id} ?selected=${c.id===e}>${c.name}</option>`)}
              ${e&&!a.some(c=>c.id===e)?d`<option value=${e} selected>${e} (não encontrado)</option>`:x}
            </select>
          </label>`:x}
      <div class="ai-actions"><button class="btn outline" ?disabled=${i} @click=${l}>${g("rotate-ccw")}Verificar de novo</button></div>
      ${t&&!t.ready?d`<div class="steps-box">
            <b>Como configurar</b>
            <ol class="steps">
              <li>Com o <a class="site" href="https://www.nabucasa.com/" target="_blank" rel="noopener noreferrer">Home Assistant Cloud</a>, a fala para texto já vem pronta.</li>
              <li>Sem ele, instale um motor de fala: o app Whisper (local, de graça) com a integração Wyoming, ou a fala para texto de uma IA como Google Gemini ou OpenAI.</li>
              <li>Volte aqui, toque em Verificar de novo e escolha o motor na lista.</li>
            </ol>
          </div>`:x}
    </div>`}async _loadUsage(){if(this.api.usage){try{this._usage=await this.api.usage()}catch{this._usage=null}this.requestUpdate()}}_renderUsage(){let t=this._ai||{};return po({u:this._usage,day:this._usageDay,onDay:e=>(this._usageDay=e,this.requestUpdate()),head:this._secHead("chart-column","Uso da IA","As chamadas do app para a IA. Os tokens s\xE3o estimados."),app:"MemorIA",using:[t.using&&t.using.id,t.photos&&t.photos.id],names:Object.fromEntries((t.entities||[]).map(e=>[e.id,e.name]))})}async _refreshAi(t=!0){if(!(!t&&Date.now()-this._aiAt<6e4)){this._aiChecking=!0,this.requestUpdate();try{this._ai=await this.api.aiStatus()}catch(e){this._ai={...this._ai,ready:!1,images:!1,reason:e.message}}this._aiAt=Date.now(),this._aiChecking=!1,this.requestUpdate()}}async _chooseAi(t,e="ai_entity"){await this._saveSettings({app:{[e]:t}}),await this._refreshAi(),this._showToast("IA do app atualizada")}_openAiSettings(){this._closeSheet(),this._go("/config",this._view().name!=="now").then(()=>this.updateComplete.then(()=>{let t=this.renderRoot.querySelector("#leitura-ia");t&&t.scrollIntoView({block:"start",behavior:"smooth"})}))}async _loadBackups(){try{this._backups=await this.api.backups()}catch(t){this._backups={available:!1,error:t.message,backups:[]}}this.requestUpdate()}async _createBackup(){this._busy="backup",this.requestUpdate();try{let t=await this.api.createBackup();this._showToast(`Backup salvo em ${t.folder}/${t.name}`),this._haptic("success"),await this._loadBackups()}catch(t){this._showToast(`N\xE3o consegui criar o backup. ${t.message}`)}this._busy=null,this.requestUpdate()}_export(t,e){this.api.exportUrl(t)||(e.preventDefault(),this._showToast("Na pr\xE9via os arquivos n\xE3o s\xE3o baixados."))}_pickImport(){let t=this.renderRoot.querySelector("#mm-import");t&&(t.value="",t.click())}_onImportFile(t){let e=t.target.files&&t.target.files[0];t.target.value="",e&&this._openConfirm({title:"Importar arquivo?",text:`Os blocos e folhas de agora s\xE3o trocados pelos de \u201C${B(e.name,40)}\u201D. Antes, o app guarda uma c\xF3pia do que existe hoje em Vers\xF5es anteriores.`,label:"Importar",run:async()=>{this._closeSheet();try{let a=await this.api.importFile(e);this._haptic("success"),this._showToast(`Importado: ${V(a.blocks,"bloco","blocos")} e ${V(a.pages,"folha","folhas")}`)}catch(a){this._showToast(`N\xE3o consegui importar. ${a.message}`)}}})}_confirmRestoreBackup(t){this._openConfirm({title:"Restaurar este backup?",text:`Os blocos e folhas de agora s\xE3o trocados pelos do backup de ${this._dateTime(t.date)}. Antes, o app guarda uma c\xF3pia do que existe hoje.`,label:"Restaurar",run:async()=>{this._closeSheet();try{let e=await this.api.restoreBackup(t.name);this._showToast(`Backup restaurado: ${V(e.pages,"folha","folhas")}`)}catch(e){this._showToast(e.message)}}})}async _openVersions(){this._openSheet("versions",{list:null,error:null});try{let t=await this.api.versions();this._sheet==="versions"&&this._setForm({list:t})}catch(t){this._sheet==="versions"&&this._setForm({error:t.message})}}_confirmRestoreVersion(t){this._openConfirm({title:"Restaurar esta vers\xE3o?",text:`Os blocos e folhas de agora s\xE3o trocados pelos de ${this._dateTime(t.when)}. Antes, o app guarda uma c\xF3pia do que existe hoje.`,label:"Restaurar",run:async()=>{this._closeSheet();try{await this.api.restoreVersion(t.name),this._showToast("Vers\xE3o restaurada")}catch(e){this._showToast(e.message)}}})}_confirmErase(){let t=this._data;this._openConfirm({title:"Apagar tudo?",text:`Saem ${V(t.blocks.length,"bloco","blocos")} e ${V(t.pages.length,"folha","folhas")}. As categorias, os hor\xE1rios e os ajustes ficam, e uma c\xF3pia vai para Vers\xF5es anteriores.`,label:"Apagar tudo",danger:!0,run:async()=>{this._closeSheet();try{await this.api.eraseAll(),this._showToast("Tudo apagado. Uma c\xF3pia ficou em Vers\xF5es anteriores.")}catch(e){this._showToast(e.message)}}})}_dateTime(t){let e=new Date(t),a=i=>String(i).padStart(2,"0");return`${a(e.getDate())}/${a(e.getMonth()+1)}/${e.getFullYear()} \xE0s ${a(e.getHours())}:${a(e.getMinutes())}`}_openBlockSheet(t){let e=t||null;this._openSheet("block",{id:e?e.id:null,name:e?e.name:"",color:e?e.color:ba(this._data.blocks,yt.map(a=>a.id),"lilas"),paper:e?e.paper:"pautado",periods:e?[...e.periods||[]]:[],times:e?[...e.times||[]]:[],dur:e&&e.dur||0,category:e?e.category||"":this._shelfCat()&&this._shelfCat()!=="sem"?this._shelfCat():"",newCat:null,owner:e?e.owner||"":this._novoDono(),archived:!!(e&&e.archived),rooms:e?[...e.rooms||[]]:[],equips:e?[...e.equips||[]]:[],eqQ:"",eqAdding:!1}),this._loadPeople(),e||this.updateComplete.then(()=>{let a=this.renderRoot.querySelector(".sheet input[type=text]");a&&a.focus()})}async _loadPeople(){if(this.api.people)try{let t=await this.api.people();Array.isArray(t.people)&&(this._people=t.people),(t.person||"")!==this._me()&&(this._user={...this._user,person:t.person||""},this._cache={...this._cache,data:null},this._view().name==="now"&&!this._sheet&&this._enterView()),this.requestUpdate()}catch{}}async _saveBlockSheet(t={}){let e=this._form;e.id&&!("archived"in t)&&!!e.archived!=!!(this._block(e.id)||{}).archived&&(t={...t,archived:!!e.archived});let a={name:(e.name||"").trim()||"Novo bloco",color:e.color,paper:e.paper,periods:e.periods,times:e.times,dur:(e.periods.length||e.times.length)&&e.dur||0,category:e.category||"",owner:oe(e.owner||""),...this._roomsOn()&&this._invRooms().length?{rooms:e.rooms||[]}:{},...this._equipsOn()&&this._invItems().length?{equips:e.equips||[]}:{},...t};e.id&&(a.id=e.id);try{if(e.newCat!=null&&e.newCat.trim()){let r=e.newCat.trim(),s=this._cats().find(l=>st(l.name).trim()===st(r)),n=s||await this.api.saveCategory({name:r,color:this._cats().some(l=>l.color===e.color)?this._freeCatColor():e.color});s||this._putCategory(n),a.category=n.id,this._setForm({category:n.id,newCat:null})}let i=await this.api.saveBlock(a);this._janelaSalvou(i.name),await this._closeSheet(),this._onEvent({kind:"block",block:i}),this._haptic("success"),"archived"in t?this._afterArchive(i,!!t.archived):e.id?this._showToast("Bloco salvo"):this.janela||this._openPage(i.id,"new")}catch(i){this._showToast(`N\xE3o consegui salvar o bloco: ${i.message}`)}}_afterArchive(t,e){if(!e)return this._showToast("Bloco de volta aos blocos");let a=this._view();a.name==="block"&&a.id===t.id&&this._go("/blocos",!0),this._showToast("Bloco arquivado",{label:"Desfazer",run:()=>this._setArchived(t,!1)})}async _setArchived(t,e){try{let a=await this.api.saveBlock({id:t.id,archived:e});this._onEvent({kind:"block",block:a}),this._haptic("success"),this._afterArchive(a,e)}catch(a){this._showToast(`N\xE3o consegui ${e?"arquivar":"desarquivar"}: ${a.message}`)}}_confirmDeleteBlock(){let t=this._form,e=this._block(t.id);if(!e)return;let a=this._pagesOf(e.id).length;this._openConfirm({title:`Apagar \u201C${B(e.name,24)}\u201D?`,text:a?`As ${V(a,"folha","folhas")} deste bloco tamb\xE9m ser\xE3o apagadas. N\xE3o d\xE1 para desfazer.`:"Este bloco est\xE1 vazio.",label:"Apagar bloco",danger:!0,run:async()=>{this._closeSheet();try{await this.api.deleteBlock(e.id),this._onEvent({kind:"block_deleted",id:e.id}),this._showToast("Bloco exclu\xEDdo")}catch(i){this._showToast(`N\xE3o consegui apagar: ${i.message}`)}}})}_freeCatColor(){return ba(this._cats(),yt.map(t=>t.id),"grafite")}_openCategorySheet(t){this._openSheet("category",{id:t?t.id:null,name:t?t.name:"",color:t?t.color:this._freeCatColor()}),t||this.updateComplete.then(()=>{let e=this.renderRoot.querySelector(".sheet input[type=text]");e&&e.focus()})}_putCategory(t){this._onEvent({kind:"category",category:t})}async _saveCategorySheet(){let t=this._form,e=(t.name||"").trim();if(!t.busy){if(!e)return this._recusar("name");this._setForm({busy:!0});try{let a=await this.api.saveCategory({...t.id?{id:t.id}:{},name:e,color:t.color});this._putCategory(a),this._janelaSalvou(a.name),this._closeSheet(),this._haptic("success"),this._showToast(t.id?"Categoria salva":"Categoria criada")}catch(a){this._sheet==="category"&&this._setForm({busy:!1}),this._showToast(a.message)}}}_confirmDeleteCategory(){let t=this._cat(this._form.id);if(!t)return;let e=this._data.blocks.filter(a=>a.category===t.id).length;this._openConfirm({title:`Apagar \u201C${B(t.name,24)}\u201D?`,text:e?`${e===1?"O bloco dela fica":`Os ${e} blocos dela ficam`} sem categoria. As folhas n\xE3o mudam.`:"Nenhum bloco usa esta categoria.",label:"Apagar categoria",danger:!0,run:async()=>{this._closeSheet();try{await this.api.deleteCategory(t.id),this._onEvent({kind:"category_deleted",id:t.id}),N.get(re,"")===t.id&&N.set(re,""),this._showToast("Categoria apagada")}catch(a){this._showToast(`N\xE3o consegui apagar: ${a.message}`)}}})}async _saveSettings(t){let e={periods:this._data.periods,app:this._data.app},a={...this._data.app,...t.app||{}},i={...this._data.periods,...t.periods||{}};this._data={...this._data,app:a,periods:i};try{let r=await this.api.saveSettings(t);this._data={...this._data,...r}}catch(r){this._data={...this._data,...e},this._showToast(`N\xE3o consegui salvar: ${r.message}`)}this._tick()}_whenParts(t,e=!0){let a=ut(this._data),i=[];for(let r of t.periods||[]){let s=ce(r);s&&i.push({icon:s.icon,label:s.label,time:a[r]})}for(let r of t.times||[])i.push({icon:"clock",label:r,time:r});if(e){let r=this._pagesOf(t.id).filter(s=>(s.times||[]).length).length;r&&i.push({icon:"pin",label:V(r,"trecho","trechos")})}return i}async _openPageMenu(t=null){let e=this._pad;t&&e&&e.page!==t&&(this._rollOpen(e.block,t),await this.updateComplete);let a=this._pad,i=a&&a.page!=="new"?this._page(a.page):null;i&&this._openSheet("pagemenu",{page:i.id,times:[...i.times||[]],dur:i.dur||0,block:i.block})}async _savePageMenu(){let t=this._form,e=t&&this._page(t.page);if(!e)return this._closeSheet();let a=[...new Set((t.times||[]).map(gt).filter(Boolean))].sort(),i={};if(a.join()!==[...e.times||[]].sort().join()&&(i.times=a),(t.dur||0)!==(e.dur||0)&&(i.dur=a.length&&t.dur||0),Object.keys(i).length&&(await this._savePageMeta(e.id,i),this._tick()),t.block&&t.block!==e.block)return this._movePage(e.id,t.block);this._closeSheet(),this._showToast("Folha salva")}async _setPageDur(t,e){await this._savePageMeta(t,{dur:e}),this._tick()}_durPick(t,e){let a=t&&!$a.includes(t),i=n=>n.closest(".dur-pick").querySelectorAll("select.tp-box"),r=n=>{let[l,c]=i(n.currentTarget);l.value="",c.value="",this._dpHour="",window.__selectSheet&&window.__selectSheet.open&&window.__selectSheet.open(l)},s=Number(this._dpHour||0);return d`<div class="field">
      <span class="flabel" id="dur-l">${g("hourglass","lbl-ic")}Fica no Agora</span>
      <div class="chip-row grid dur-pick" role="radiogroup" aria-labelledby="dur-l">
        ${$a.map(n=>d`<button class="pick ${t===n?"on":""}" role="radio" aria-checked=${t===n?"true":"false"} @click=${()=>e(n)}>${g(n?"hourglass":"arrow-right-left")}<span>${n?Le(n):"At\xE9 o pr\xF3ximo"}</span></button>`)}
        <button class="pick ${a?"on":""}" role="radio" aria-checked=${a?"true":"false"} @click=${r}>${g(a?"hourglass":"plus")}<span>${a?Le(t):"Outro tempo"}</span></button>
        <select class="tp-box" tabindex="-1" aria-label="Horas" @change=${n=>{this._dpHour=n.target.value,this.requestUpdate();let l=i(n.target)[1];this.updateComplete.then(()=>window.__selectSheet&&window.__selectSheet.open(l))}}><option value="" hidden selected></option>${Array.from({length:25},(n,l)=>d`<option value=${l}>${l} h</option>`)}</select>
        <select class="tp-box" tabindex="-1" aria-label="Minutos" @change=${n=>{let l=Number(this._dpHour||0)*60+Number(n.target.value||0),[c,p]=i(n.target);c.value="",p.value="",l>=5&&l<=1440&&e(l)}}><option value="" hidden selected></option>${(s===24?[0]:Array.from({length:12},(n,l)=>l*5)).filter(n=>s||n).map(n=>d`<option value=${n}>${Le(s*60+n)}</option>`)}</select>
      </div>
    </div>`}async _setPageTimes(t,e){let a=[...new Set(e.map(gt).filter(Boolean))].sort();await this._savePageMeta(t,{times:a}),this._tick()}async _movePage(t,e){let a=this._page(t),i=this._block(e);if(!a||!i||a.block===e)return;let r=a.block,s=this._pagesOf(r),n=s.indexOf(a),l=s[n-1]||s[n+1];this._closeSheet();let c=this._pad&&this._pad.page===t;if(c&&(this._pad={block:r,page:l?l.id:"new"}),!await this._savePageMeta(t,{block:e})){c&&(this._pad={block:r,page:t});return}this._showToast(`Folha movida para ${B(i.name,22)}`,{label:"Ver",run:()=>this._openPage(e,t)})}_confirmDeletePage(t){let e=this._page(t);e&&this._openConfirm({title:"Arrancar esta folha?",text:e.text.trim()?`\u201C${B(ht(dt(e.text)),60)}\u201D ser\xE1 apagada.`:"A folha em branco ser\xE1 removida.",label:"Apagar folha",danger:!0,run:()=>{this._closeSheet();let a={...e};this._deletePage(t),this._haptic("medium"),this._showToast("Folha apagada",{label:"Desfazer",run:()=>{this._dropped.delete(a.id),this._putPage(a),this._base.delete(a.id),this._queueSave(a.id,0),this._setPad({block:a.block,page:a.id})}})}})}_openLinkSheet(t){this._openSubSheet("link",{page:t,url:"",name:"",error:""}),this.updateComplete.then(()=>{let e=this.renderRoot.querySelector('.sheet textarea[aria-label="Link"]');e&&e.focus()})}_renderLinkSheet(){let t=this._form;return d`
      ${this._sheetHead("Adicionar link")}
      <label class="field">
        <span class="flabel">${g("link","lbl-ic")}Link</span>
        <textarea class="grow" rows="1" inputmode="url" autocomplete="off" autocapitalize="off" spellcheck="false" .value=${t.url} placeholder="https://…" aria-label="Link" @input=${e=>this._setForm({url:e.target.value,error:""})} @keydown=${e=>e.key==="Enter"&&(e.preventDefault(),this._addLink())}></textarea>
        ${t.error?d`<span class="field-error">${t.error}</span>`:x}
      </label>
      <label class="field">
        <span class="flabel">${g("pencil","lbl-ic")}Nome (opcional)</span>
        <textarea class="grow" rows="1" maxlength="120" .value=${t.name} placeholder="Ex.: Receita do bolo" aria-label="Nome do link" @input=${e=>this._setForm({name:e.target.value})} @keydown=${e=>e.key==="Enter"&&(e.preventDefault(),this._addLink())}></textarea>
      </label>
      <div class="sheet-actions">
        <button class="btn primary" ?disabled=${!(t.url||"").trim()} @click=${()=>this._addLink()}>${g("plus")}Adicionar</button>
      </div>
    `}async _addLink(){let t=this._form,e=this._page(t.page);if(!e)return this._closeSheet();let a=vo(t.url);if(!a){this._setForm({error:"Esse link n\xE3o abre. Use um endere\xE7o como https://site.com.br"});return}this._putPage({...e,text:_o(e.text,a,t.name)}),this._queueSave(e.id,0),this._closeSheet(),this._haptic("success"),this._showToast("Link adicionado")}async _copyPage(t){let e=this._page(t);if(e){try{await navigator.clipboard.writeText(e.text),this._showToast("Texto copiado")}catch{this._showToast("N\xE3o consegui copiar")}this._closeSheet()}}_defaultTarget(){let t=this._pad,e=t&&this._block(t.block);if(e&&!e.archived)return e.id;let a=this._blocks().find(i=>this._mine(i))||this._blocks()[0];return a?a.id:null}_addHere(t){return t.name==="shelf"?this._openBlockSheet(null):t.name==="categorias"?this._openCategorySheet(null):this._openNew()}_addLabel(t){return t.name==="shelf"?"Novo bloco":t.name==="categorias"?"Nova categoria":"Adicionar"}async _openNew(t="pick"){let e=this._defaultTarget();if(!e){this._openBlockSheet(null);return}this._releaseImages(),this._importToken=0;let a=this._openSheet("new",{target:e,step:t==="text"?"text":t==="voice"?"voice":"pick",text:"",images:[],result:"",provider:null,error:null,note:null});return t==="voice"&&this.updateComplete.then(()=>this._startVoice()),t==="photos"&&this._pickFiles("photos"),t==="scan"&&this._openCamera(),t==="text"&&this._focusSheetText(),a}_write(){if(this.janela){this._passoEntra(),this._setForm({step:"escrever",result:"",error:null,note:null});return}let t=this._form.target;this._closeSheet(),this._openPage(t,"new")}_focusSheetText(){this.updateComplete.then(()=>{let t=this.renderRoot.querySelector(".sheet textarea");t&&t.focus()})}_pickFiles(t){let e=this.renderRoot.querySelector(t==="scan"?"#mm-scan":"#mm-photos");e&&(e.value="",e.click())}_releaseImages(){let t=this._form;if(t&&t.images)for(let e of t.images)e.url&&URL.revokeObjectURL(e.url)}_isHaAndroid(){return/Home Assistant\//.test(navigator.userAgent)&&/Android/.test(navigator.userAgent)}async _onFiles(t){let e=s=>s.type==="application/pdf"||/\.pdf$/i.test(s.name||""),a=[...t.target.files||[]].filter(s=>!s.type||s.type.startsWith("image/")||e(s)).slice(0,6);if(t.target.value="",a.some(e)&&(a=[a.find(e)]),!a.length)return this._sobraSai();this._sheet!=="new"&&await this._openNew("pick");let i=this._form.step==="review";this._setForm({step:"loading",error:null,loadingText:"Preparando as fotos\u2026",prevStep:i?"review":"pick"});let r=[];for(let s of a)if(e(s)){let{files:n}=await Me([s]);n[0]&&r.push({mime:"application/pdf",data:n[0].data,url:"",pdf:!0,nome:n[0].nome})}else r.push(await _a(s));this._readImages(r,i)}_readImages(t,e){if(this._sheet!=="new"||!t.length)return;e||this._passoEntra();let a=e?[...this._form.images||[],...t]:(this._releaseImages(),t);this._setForm({step:"loading",images:a,prevStep:e?"review":"pick",loadingText:t.some(i=>i.pdf)?"Lendo o PDF com IA\u2026":t.length>1?`Lendo ${t.length} fotos com IA\u2026`:"Lendo a foto com IA\u2026"}),this._runExtract({images:t,appending:e})}async _runExtract({text:t,images:e,appending:a=!1}){let i=this._importToken=Date.now(),r=()=>i===this._importToken&&this._sheet==="new",s=a?(this._form.result||"").trim():"";try{let n=await this.api.extract({text:t,images:e?e.map(({data:c,mime:p})=>({data:c,mime:p})):void 0});if(!r())return;let l=(n.text||"").trim();if(!l){let c=t?"A IA n\xE3o devolveu nada para essa mensagem.":"N\xE3o consegui ler essa foto. Tente mais de perto e com boa luz.";a?this._setForm({step:"review",note:c}):this._setForm({step:t?"text":"pick",error:c});return}this._haptic("success"),this._setForm({step:"review",result:s?`${s}

${l}`:l,provider:n.provider||null,note:null,error:null})}catch(n){if(!r())return;if(t){this._setForm({step:"review",result:t.trim(),provider:"local",note:"A IA n\xE3o respondeu, ent\xE3o mantive o texto como veio."});return}a?this._setForm({step:"review",note:n.message||"Algo deu errado"}):this._setForm({step:"pick",error:n.message||"Algo deu errado"})}}_readText(t){let e=(this._form.text||"").trim();if(!e){this._focusSheetText();return}if(t&&this._aiEff().ready){this._setForm({step:"loading",error:null,note:null,prevStep:this._form.heard?"voice":"text",loadingText:"Organizando com IA\u2026"}),this._runExtract({text:e});return}this._createFromText(e)}async _pasteClipboard(){try{let t=await navigator.clipboard.readText();if(!t)throw new Error("empty");this._setForm({text:t,error:null})}catch{this._focusSheetText(),this._showToast("Toque e segure no campo para colar")}}_createFromText(t){let e=this._form.target;if(!this._block(e)||!t.trim())return;if(this.janela)return this._janelaCriarFolha(e,t);let a=Date.now(),i={id:Pt(),block:e,text:t.trim(),times:[],created:a,updated:a};this._putPage(i),this._queueSave(i.id,0),this._haptic("success"),this._closeSheet(),this._openPage(e,i.id),this._showToast("Folha criada")}async _openCamera(t={}){let e=navigator.mediaDevices,a=!!t.chat;if(!e||!e.getUserMedia){if(a)return this._chatAttach("fotos");this._pickFiles("scan");return}let i=!a&&!!(this._form&&this._form.step==="review");this._cam={status:"starting",shots:[],torch:!1,torchOk:!1,appending:i,chat:a,flash:0};try{history.pushState({...history.state||{},rvCam:!0},"")}catch{}try{let r=await e.getUserMedia({audio:!1,video:{facingMode:{ideal:"environment"},width:{ideal:1920},height:{ideal:1440}}});if(!this._cam){r.getTracks().forEach(c=>c.stop());return}this._stream=r;let s=r.getVideoTracks()[0],n=s&&s.getCapabilities?s.getCapabilities():{};this._cam={...this._cam,status:"live",torchOk:!!n.torch},await this.updateComplete;let l=this.renderRoot.querySelector(".cam video");l&&(l.srcObject=r,l.play().catch(()=>{}))}catch(r){if(!this._cam)return;let s=r&&(r.name==="NotAllowedError"||r.name==="SecurityError");this._cam={...this._cam,status:"error",error:s?"Sem permiss\xE3o para usar a c\xE2mera. Libere a c\xE2mera para o app do Home Assistant nas configura\xE7\xF5es do celular, ou escolha uma foto.":"N\xE3o consegui abrir a c\xE2mera. Voc\xEA pode escolher uma foto da galeria."}}}_stopStream(){this._stream&&this._stream.getTracks().forEach(t=>t.stop()),this._stream=null}_closeCamera(t=!1){if(!this._cam)return;this._stopStream();let e=this._cam.shots||[];if(!this._cam.used)for(let a of e)URL.revokeObjectURL(a.url);this._cam=null,t||this._popEntry("rvCam")}async _toggleTorch(){let t=this._stream&&this._stream.getVideoTracks()[0];if(!t)return;let e=!this._cam.torch;try{await t.applyConstraints({advanced:[{torch:e}]}),this._cam={...this._cam,torch:e}}catch{this._cam={...this._cam,torchOk:!1}}}async _shoot(){let t=this.renderRoot.querySelector(".cam video");if(!t||!t.videoWidth||!this._cam||this._cam.shots.length>=6)return;let e=1800,a=Math.min(1,e/Math.max(t.videoWidth,t.videoHeight)),i=document.createElement("canvas");i.width=Math.round(t.videoWidth*a),i.height=Math.round(t.videoHeight*a),i.getContext("2d").drawImage(t,0,0,i.width,i.height);let r=await new Promise(n=>i.toBlob(n,"image/jpeg",.86));if(!r||!this._cam)return;let s=await _a(r,e);this._haptic("light"),this._cam={...this._cam,shots:[...this._cam.shots,s],flash:Date.now()}}async _useShots(){if(!this._cam||!this._cam.shots.length)return;let t=this._cam.shots,e=this._cam.appending,a=this._cam.chat;if(this._cam={...this._cam,used:!0},!a&&!e&&this._sheet==="new"&&history.state&&history.state.rvCam&&!history.state.rvStep)return this._closeCamera(!0),this._passoEntra(!0),this._readImages(t,!1);if(this._closeCamera(),this._popping&&await this._popping,a)return this._chatAddShots(t);this._sheet!=="new"&&await this._openNew("pick"),this._readImages(t,e&&this._form.step==="review")}_cameraFallback(){let t=this._cam&&this._cam.appending;if(this._cam&&this._cam.chat)return this._closeCamera(),this._chatAttach("fotos");if(!t&&this._sheet==="new"&&history.state&&history.state.rvCam&&!history.state.rvStep){this._closeCamera(!0);try{history.replaceState({...history.state,rvCam:!1},""),this._sobra=!0}catch{}return this._pickFiles("scan")}this._closeCamera(),t&&this._form&&this._setForm({step:"review"}),this._pickFiles("scan")}render(){if(!this._ready)return d`<div class="root"><div class="app"><main><div class="boot-msg">${this._bootError?d`${g("circle-alert")}<span>Não consegui abrir o MemorIA: ${this._bootError}. Tentando de novo…</span>`:d`<span class="spin">${g("loader-circle")}</span><span>Abrindo o caderno…</span>`}</div></main></div></div>`;let t=this._view(),e=(t.name==="now"||t.name==="block")&&this._pad?this._block(this._pad.block):null,a=e?this._colorOf(e):this._accent(),i=this._dark,r=this._accent(),s=`--rv-accent:${a.fill};--rv-accent-ink:${i?a.fill:a.ink};--rv-accent-soft:${Ne(a.fill,i?.18:.14)};--rv-accent-ink-light:${a.ink};--mm-cor-app:${r.fill};`;if(this.janela)return d`<div class="root" style=${s}>
        ${this._renderSheet()} ${this._renderToast()} ${this._renderCamera()}
        <input id="mm-photos" class="sr" type="file" accept="image/*,application/pdf" ?multiple=${!this._isHaAndroid()} tabindex="-1" aria-hidden="true" @change=${l=>this._onFiles(l)} @cancel=${()=>this._sobraSai()} />
        <input id="mm-scan" class="sr" type="file" accept="image/*" capture="environment" tabindex="-1" aria-hidden="true" @change=${l=>this._onFiles(l)} @cancel=${()=>this._sobraSai()} />
      </div>`;let n;return t.name==="block"?n=this._renderBlock(t.id):t.name==="shelf"?n=this._renderShelf():t.name==="search"?n=this._renderSearch():t.name==="more"?n=this._renderMore():t.name==="config"?n=this._renderConfig():t.name==="categorias"?n=this._renderCategories():t.name==="relatorio"?n=this._renderReport():t.name==="sobre"?n=this._renderAbout():n=this._renderNow(),d`
      <div class="root" style=${s}>
        <div class="app">
          ${!this.env||this.env.topbar?d`<header class="topbar"><div class="title">Memor<b>IA</b></div></header>`:x}
          ${this._online?x:d`<div class="offline">${g("wifi-off")}<span>Sem conexão com o MemorIA. Reconectando…</span></div>`}
          ${this._renderSide(t)}
          <main @touchstart=${l=>this._onSwipeStart(l)} @touchend=${l=>this._onSwipeEnd(l)}>${n}</main>
          ${""}
          ${this._fullOn()?d`<button class="mic-top full-sair" @click=${()=>this._setFull(!1)} aria-label="Sair da tela cheia" title="Sair da tela cheia (Esc)">${g("minimize")}<span class="top-lbl">Sair da tela cheia</span></button>`:x}
          ${this._editing!=null?this._renderWriteBar():this._renderNav(t)}
        </div>
        ${this._renderSheet()} ${this._renderToast()} ${this._renderCamera()}
        <input id="mm-photos" class="sr" type="file" accept="image/*,application/pdf" ?multiple=${!this._isHaAndroid()} tabindex="-1" aria-hidden="true" @change=${l=>this._onFiles(l)} @cancel=${()=>this._sobraSai()} />
        <input id="mm-scan" class="sr" type="file" accept="image/*" capture="environment" tabindex="-1" aria-hidden="true" @change=${l=>this._onFiles(l)} @cancel=${()=>this._sobraSai()} />
        <input id="mm-import" class="sr" type="file" accept=".zip,.json,application/zip,application/x-zip-compressed,application/json" tabindex="-1" aria-hidden="true" @change=${l=>this._onImportFile(l)} />
      </div>
    `}_marca(t){return d`<button type="button" class="${t} marca" tabindex="-1" aria-label="Ir para o Agora" title="Agora" @click=${()=>this._goTab("")}>${zo()}Memor<span>IA</span></button>`}_renderSide(t){let e=this._shelfWho(),a=this._blocks().filter(c=>this._ofWho(c,e)),i=st((this._sideQ||"").trim()),r=i?a.filter(c=>st(c.name).includes(i)||this._pagesOf(c.id).some(p=>st(dt(p.text)).includes(i))):a,s=t.name==="block"&&a.some(c=>c.id===t.id),n=t.name==="block"?s?"":"shelf":t.name==="relatorio"?"relatorio":se.includes(t.name)?"more":t.name,l=(c,p,m,h)=>d`<button class="side-link" data-caminho=${p||"/"} aria-current=${n===c?"page":"false"} @click=${()=>this._goTab(p)}>${g(h)}<span>${m}</span></button>`;return d`<aside class="side" aria-label="Navegação">
      ${this._marca("side-brand")}
      <div class="side-nav">
        ${l("now","","Agora","clock-3")} ${l("search","/buscar","Buscar","search")}
        ${l("shelf","/blocos","Blocos","library")}
        ${l("relatorio","/relatorio","Relat\xF3rio","clipboard-list")}
        ${l("more","/mais","Mais","ellipsis")}
      </div>
      ${a.length?d`<div class="side-h"><span>Blocos</span><small>${a.length}</small></div>
            ${x}
            <label class="side-busca">${g("search")}<input type="search" placeholder="Procurar" aria-label="Procurar nos blocos" .value=${this._sideQ||""} @input=${c=>this._sideQ=c.target.value} /></label>
            <div class="side-lists">
              ${r.length?x:d`<p class="side-vazio">Nenhum bloco com isso.</p>`}
              ${Et(r,c=>c.id,c=>d`<button class="side-list" data-caminho=${`/bloco/${c.id}`} aria-current=${t.name==="block"&&t.id===c.id?"page":"false"} style=${this._cv(c)} @click=${()=>this._sideOpen(c.id)}>
                  <span class="side-tile">${g("notebook")}</span><span class="sl-name">${c.name}</span><span class="sl-num">${this._pagesOf(c.id).length||""}</span>
                </button>`)}
            </div>`:x}
      <div class="side-foot">MemorIA${this._version?` ${this._version}`:""}</div>
    </aside>`}_olharHaPath(){if(window.parent===window)return;let t=null;window.addEventListener("message",e=>{if(e.source!==window.parent||!e.data||e.data.type!=="home-assistant/properties")return;let a=String(e.data.route&&e.data.route.path||"").replace(/\/+$/,"");if(a===t||(t=a,!a))return;let i=/^\/bloco\/([a-z0-9]+)$/i.exec(a);if(i)return this._sideOpen(i[1]);let r=/^\/novo\/([a-z_]{1,20})$/.exec(a);if(r)return this._abrirNovo(r[1]);let s=a==="/agora"?"":/^\/(blocos|buscar|mais|categorias|relatorio|sobre|config(\/(integracoes|dados|aparencia|opcoes))?)$/.test(a)?a:null;s!==null&&s!==this._path&&this._go(s)});try{window.parent.postMessage({type:"home-assistant/subscribe-properties"},"*")}catch{}}_abridorDe(t){switch(t){case"folha":return()=>this._openNew();case"bloco":return()=>this._openBlockSheet(null);case"categoria":return this._catsOn()?()=>this._openCategorySheet(null):null;default:return null}}_abrirNovo(t){if(!this._ready){this._novoDepois=t;return}let e=this._abridorDe(t);e&&(this._closeSheet(),e())}async _janelaAbrir(){this._janelaEst||(this._janelaEst={tipo:this.janela.tipo,aberta:!1,fim:!1});let t=this._janelaEst;if(t.aberta||t.fim)return;let e=this._abridorDe(t.tipo);if(!e)return this._janelaFim({novo:"fechou",tipo:t.tipo,erro:"tipo"});t.aberta=!0,await e(),await this.updateComplete,t.fim||qa({novo:"pronto",tipo:t.tipo})}_janelaFim(t){let e=this._janelaEst||(this._janelaEst={tipo:this.janela.tipo,aberta:!1,fim:!1});e.fim||(e.fim=!0,qa(t),this.requestUpdate())}_janelaSalvou(t){this.janela&&this._janelaFim({novo:"salvo",tipo:this.janela.tipo,...t?{nome:String(t).slice(0,80)}:{}})}async _janelaCriarFolha(t,e){if(this._form.busy)return;this._setForm({busy:!0});let a=Date.now(),i={id:Pt(),block:t,text:e.trim(),times:[],created:a,updated:a};try{let r=await this.api.savePage({id:i.id,block:t,text:i.text,created:a});this._base.set(i.id,r.updated),this._putPage({...i,...r}),this._haptic("success"),this._janelaSalvou(ht(dt(i.text))||"Folha"),this._closeSheet()}catch(r){this._sheet==="new"&&this._setForm({busy:!1}),this._showToast(`N\xE3o consegui salvar a folha: ${r.message}`)}}async _janelaFechar(){let t=this._janelaEst;if(!(!this.janela||t&&t.fim)){if(!t||!t.aberta||!this._sheet)return this._janelaFim({novo:"fechou",tipo:this.janela.tipo});if(this._sair&&this._mudou())return this._sairDescartar();this._cam&&this._closeCamera(),this._parentSheet&&await this._popEntry("rvSub"),this._fechar()}}_sideOpen(t){let e=this._view();e.name==="block"&&e.id===t||(this._closeSheet(),this._openAt={block:t,page:null},this._go(`/bloco/${t}`,e.name==="block"))}_renderNav(t){let e=(a,i,r,s)=>d`
      <button class="tab ${a.includes(t.name)?"on":""}" @click=${()=>this._goTab(i)} aria-label=${r}>${g(s)}<span>${r}</span></button>
    `;return d`
      <nav>
        <div class="tabs">
          ${e(["now"],"","Agora","clock-3")} ${e(["search"],"/buscar","Buscar","search")}
          <button class="tab fab" @click=${()=>this._addHere(t)} aria-label=${this._addLabel(t)}>
            <span class="pill">${g("plus")}</span>
          </button>
          ${e(["shelf","block"],"/blocos","Blocos","library")} ${e(["more",...se],"/mais","Mais","ellipsis")}
        </div>
        ${this._full&&this._wide?d`<button class="full-exit" @click=${()=>this._setFull(!1)}>${g("minimize")}<span>Sair da tela cheia</span></button>`:x}
      </nav>
    `}_renderAddTop(){let t=this._view();return d`<button class="btn nova add-top" aria-label=${this._addLabel(t)} @click=${()=>this._addHere(t)}>${g("plus")}Adicionar</button>`}_renderHead(t,e,a=!1,i=!1,r="",s=!1,n=x){let l=this._userName(),c=this._online?e&&e.extra?e:null:{text:"Reconectando ao MemorIA\u2026",tone:"off"};return d`<header class="brand-head">
      <div class="head-row"><p class="eyebrow">${this._marca("brand")}${l?d`<span class="sep"> · </span>Olá, ${l}`:""}</p><div class="top-acts">${this._renderChatBtn()}${this._renderMicBtn()}${s?this._renderFullBtn():x}${this._renderAddTop()}</div></div>
      ${a?d`<button class="uplink" @click=${()=>this._toMenu()}>${g("chevron-left")}Mais</button>`:x}
      ${n!==x?d`<div class="title-row"><h1 class="page-title ${i?"fit-title":""}"><span class="mais-ic page-ic" aria-hidden="true">${g(is[r||t]||"notebook")}</span>${t}</h1>${n}</div>`:d`<h1 class="page-title ${i?"fit-title":""}"><span class="mais-ic page-ic" aria-hidden="true">${g(is[r||t]||"notebook")}</span>${t}</h1>`}
      ${c?d`<p class="status"><span class="dot ${c.tone||""}" aria-hidden="true"></span><span>${c.text}</span>${c.extra||x}</p>`:x}
    </header>`}_renderNowEmpty(t,e,a,i=!1){return d`<section class="page">
      ${this._renderHead("Agora",t,!1,!1,"",!0)}
      <div class="panel now-empty"><div class="empty"><div class="em-icon">${g(i?"notebook-pen":"calendar-clock")}</div><h3>${e}</h3>${a}</div></div>
      <div class="sheet-actions" style="padding:0">
        ${i?d`<button class="btn outline" @click=${()=>this._pickImport()}>${g("upload")}Importar backup</button>`:d`<button class="btn outline" @click=${()=>this._goTab("/blocos")}>${g("library")}Ver blocos</button>`}
        <button class="btn nova" @click=${()=>this._openBlockSheet(null)}>${g("plus")}Novo bloco</button>
      </div>
    </section>`}_othersTimed(){let t=e=>(e.periods||[]).length||(e.times||[]).length||this._pagesOf(e.id).some(a=>(a.times||[]).length);return this._blocks().filter(e=>e.owner&&!this._mine(e)&&t(e))}_renderNow(){let{entries:t,min:e,cur:a}=this._slot(),i=this._pad,r=i?this._block(i.block):null;if(!r){if(!this._data.blocks.length)return this._renderNowEmpty(null,"Comece um bloco",d`<p>Crie um bloco de anotações e escolha quando ele abre sozinho: de manhã, à tarde, à noite ou num horário exato.</p>`,!0);if(!this._blocks().some(b=>this._mine(b)))return this._renderNowEmpty(null,"Nada para agora",d`<p>Os blocos arquivados e os de outras pessoas ficam em Blocos.</p>`);if(t.length&&!a)return d`<section class="page">
          ${this._renderHead("Agora",null,!1,!1,"",!0)}
          ${this._renderTline(Ma(t,e,Jo),null)}
          <div class="panel now-empty now-idle"><div class="empty"><div class="em-icon">${g("calendar-clock")}</div><h3>Nada agora</h3><p>Toque num horário para espiar.</p></div></div>
        </section>`;let p=ce(Ht(e,ut(this._data))),m=this._othersTimed(),h=m.length===1?`${B(m[0].name,30)} \xE9 de ${m[0].owner}: s\xF3 abre no Agora de ${m[0].owner}.`:m.length?`Os blocos de outras pessoas (${m.slice(0,3).map(b=>B(b.name,24)).join(", ")}${m.length>3?"\u2026":""}) s\xF3 abrem no Agora delas.`:"";return this._renderNowEmpty({text:p.label,tone:"off"},"Nada com hor\xE1rio",d`<p>Um bloco ou uma folha com horário abre aqui sozinho. Escolha o horário na tela do bloco ou no ⋯ da folha.</p>${h?d`<p class="now-whose">${h}</p>`:x}`)}let s=ce(Ht(e,ut(this._data))),n=Ma(t,e,Jo),l=this._peek||a,c;return this._peek?c={text:`Espiando ${Bt(this._peek.min)}`,tone:"off",extra:d`<button class="text-btn now-btn" @click=${()=>this._backToNow()}>${g("clock-3")}Voltar para agora</button>`}:a?c=null:c={text:s.label,tone:"off"},d`
      <section class="page">
        ${this._renderHead(r.name,c,!1,!0,"Agora",!0)}
        ${this._renderTline(n,a)}
        ${l&&l.entries.length>1?d`<div class="switcher">
              ${l.entries.map(p=>{let m=this._block(p.block);if(!m)return x;let h=this._keyOf(this._pickIn(l))===this._keyOf(p);return d`<button class="pick list ${h?"on":""}" style=${this._cv(m)} @click=${()=>this._choose(p)}><span class="dot"></span><span>${B(m.name,20)}${p.page?" \xB7 trecho":""}</span></button>`})}
            </div>`:x}
        ${this._renderPad()}
      </section>
    `}_renderTline(t,e){let a=t.filter(i=>this._block(i.main.block));return a.length?d`<div class="tline" role="list" aria-label="Agora e a seguir">
      ${a.map((i,r)=>{let s=this._block(i.main.block),n=e&&i.min===e.min&&!this._peek,l=this._peek&&this._peek.min===i.min,c=i.main.kind==="page"?"pin":i.main.kind==="period"?ce(i.main.period).icon:"clock";return d`${r?d`<span class="tseta" aria-hidden="true">${g("chevron-right")}</span>`:x}<button class="tchip ${n?"on":""} ${l?"peek":""}" role="listitem" style=${this._cv(s)} @click=${()=>this._peekAt(i)} aria-label="${Bt(i.min)} ${s.name}">
          ${g(c)}<b>${Bt(i.min)}</b><span class="dot"></span><span>${B(s.name,18)}${i.entries.length>1?` +${i.entries.length-1}`:""}</span>
        </button>`})}
    </div>`:x}_renderPad(t={}){let e=this._pad,a=e&&this._block(e.block);if(!a)return x;let i=this._pagesOf(a.id),r=e.page!=="new"?this._page(e.page):null,s=r?i.indexOf(r):i.length,n=i.length+(r?0:1),l=this._app("hand",!0),c=r&&s===i.length-1,p=r&&!(c&&!r.text.trim()),m=this._fullOn(),h=!!r&&(m||this._editing!==r.id&&(ma(r.text)||ga(r.text)||ee(r.text))),b=!m&&!!r&&this._editing===r.id,f=`Folha ${s+1} de ${n} do bloco ${a.name}`,v=this._spread(),w=this._roll(),E=v?this._splitOf(r,h):null,k=m&&!!r&&i.length>1,I=s>0||k?d`<button class="edge prev" @click=${()=>this._flip(-1)} aria-label=${s>0?"Folha anterior":"\xDAltima folha"}><span class="hint">${g("chevron-left")}</span></button>`:x,S=k?d`<button class="edge next" @click=${()=>this._flip(1)} aria-label=${c?"Primeira folha":"Pr\xF3xima folha"}><span class="hint">${g("chevron-right")}</span></button>`:p&&!m?d`<button class="edge next ${c?"new":""}" @click=${()=>this._flip(1)} aria-label=${c?"Virar para uma folha nova":"Pr\xF3xima folha"}><span class="hint">${g(c?"plus":"chevron-right")}</span></button>`:x,A=(F,D,u,_)=>d`
      ${h?this._renderInkView(r,l,f,F,D,u):x}
      <textarea
        class="ink ${l?"":"normal"} ${h?"behind":""} ${b&&ee(F)?"live":""}"
        data-size="off"
        data-part=${_}
        @scroll=${y=>this._syncMirror(y.target)}
        .value=${ui(F)}
        placeholder=${r||_==="r"?"":s===0?"Escreva a primeira folha deste bloco\u2026":"Folha nova. Escreva aqui\u2026"}
        spellcheck="true"
        aria-label=${_==="r"?`${f}, continua\xE7\xE3o`:f}
        @input=${y=>this._onInk(y)}
        @beforeinput=${y=>this._onBeforeInk(y)}
        @keydown=${y=>E&&this._inkKeys(y)}
        ?readonly=${m}
        tabindex=${m?"-1":"0"}
        @focus=${y=>m?y.target.blur():(this._editing=e.page,this._writing(!0))}
        @blur=${()=>{this._editing=null,this._wpop="",this._writing(!1),r&&this._saving.has(r.id)&&this._flushSave(r.id),setTimeout(()=>this._tick(),400)}}
      ></textarea>
      ${b&&ee(F)?this._renderMirror(F,l):x}
    `,$=this._renderLeafTop({created:r?r.created:null,times:r?r.times:[],num:s+1,total:n},!!r&&!m,!m,this._editing!=null&&this._editing===e.page),T=E?[d`<div class="leaf ${a.paper} left">
            ${$}${A(E.left,0,0,"l")}${this._renderMeasure(r,l,h)}${I}
          </div>`,d`<div class="leaf ${a.paper} right">
            <div class="leaf-top"></div>
            ${E.right!=null?A(E.right,E.left.length+1,E.L,"r"):d`<div class="ink blank" @click=${()=>!m&&this._inkReady()}></div>`}${S}
          </div>`]:[d`<div class="leaf ${a.paper} ${w?"on":""}" data-pid=${r?r.id:"new"}>
            ${$}${A(r?r.text:"",0,0,"")}${w?x:d`${I}${S}`}
          </div>`];if(w){let F=t.tall?i:r?[r]:[],D=(u,_)=>d`<div class="leaf ${a.paper}" data-pid=${u.id}>
        ${this._renderLeafTop({created:u.created,times:u.times,num:_+1,total:i.length+(r?0:1)},!0,!1,!1,u.id)}
        <div class="ink ink-view still ${l?"":"normal"}" role="button" tabindex="0" aria-label=${`Folha ${_+1} de ${i.length} do bloco ${a.name}`}
          @click=${y=>!y.target.closest("a")&&this._rollOpen(a.id,u.id)}
          @keydown=${y=>(y.key==="Enter"||y.key===" ")&&(y.preventDefault(),this._rollOpen(a.id,u.id))}>${this._inkParts(u.text)}</div>
      </div>`;return d`<div class="pad roll ${t.tall?"tall":""}" style=${this._cv(a)}>
        ${F.map((u,_)=>r&&u.id===r.id?T[0]:D(u,t.tall?_:s))}
        ${r?x:T[0]}
        ${t.tall&&r&&!m?d`<button class="btn nova roll-new" @click=${()=>this._openPage(a.id,"new")}>${g("plus")}Nova folha</button>`:x}
      </div>`}return d`
      <div class="pad ${t.tall?"tall":""} ${v?"spread":""}" style=${this._cv(a)} @touchstart=${F=>this._touchStart(F)} @touchend=${F=>this._touchEnd(F)}>
        <div class="pad-cover"></div>
        <div class="pad-stack"></div>
        ${T}
        <div class="spiral" aria-hidden="true">${Mr}</div>
        ${this._turn&&!v?d`<div class="turn ${this._turn.dir}" aria-hidden="true">
              <div class="face front leaf ${this._turn.snap.paper}">
                ${this._renderLeafTop(this._turn.snap,!1)}
                <div class="ink ${l?"":"normal"}">${this._inkParts(this._turn.snap.text)}</div>
              </div>
              <div class="face back"></div>
              <div class="shade"></div>
            </div>`:x}
      </div>
    `}_splitOf(t,e){let a=(t?t.text:"").split(`
`),i=`${t?t.id:"new"}|${e?"v":"e"}`,s=this._split&&this._split.key.split("|")[0]===i.split("|")[0]?Math.max(1,Math.min(a.length,this._split.L)):a.length;return{key:i,L:s,left:a.slice(0,s).join(`
`),right:s<a.length?a.slice(s).join(`
`):null}}_renderMeasure(t,e,a){let i=(t?t.text:"").split(`
`);return d`<div class="ink measure ${a?"ink-view":""} ${e?"":"normal"}" aria-hidden="true">${i.map((r,s)=>d`<span class="ln">${a?this._inkParts(r):r}\u200b</span>${s<i.length-1?`
`:""}`)}</div>`}_rollOpen(t,e){let a=this.renderRoot.querySelector("main"),i=a?a.scrollTop:0;this._setPad({block:t,page:e}),this.updateComplete.then(()=>a&&(a.scrollTop=i))}_fitPad(){let t=this.renderRoot,e=t&&t.querySelector&&t.querySelector("main"),a=e&&e.querySelector(".pad");if(!a)return;if(this._view().name!=="block"||this._fullOn()||this._roll()||!a.closest(".page")){a.style.getPropertyValue("--page-h")&&a.style.removeProperty("--page-h");return}let i=a.closest(".page"),r=300;a.style.setProperty("--page-h",`${r}px`);let s=getComputedStyle(e),n=i.offsetHeight-r+(parseFloat(s.paddingTop)||0)+(parseFloat(s.paddingBottom)||0),l=Math.floor(e.clientHeight-n-1);a.style.setProperty("--page-h",`${Math.max(170,l)}px`)}_measureSplit(){let t=this.renderRoot.querySelector(".pad.spread .leaf.left"),e=t&&t.querySelector(".measure"),a=this._pad;if(!e||!a)return;let i=t.querySelector(".ink-view:not(.measure)")||t.querySelector("textarea.ink"),r=a.page!=="new"?this._page(a.page):null,s=!!i&&i.classList.contains("ink-view"),n=`${r?r.id:"new"}|${s?"v":"e"}`,l=i.getBoundingClientRect().top+i.clientHeight+.5,c=[...e.querySelectorAll(".ln")],p=0;for(let E of c){let k=E.getClientRects();if((k.length?k[k.length-1].bottom:0)>l)break;p++}if(p=Math.max(1,p),!this._split||this._split.key!==n||this._split.L!==p){this._split={key:n,L:p},this.requestUpdate();return}let m=this._caretAbs;if(this._caretAbs=null,m==null)return;let h=[...this.renderRoot.querySelectorAll(".pad.spread textarea.ink")],b=this.renderRoot.activeElement;if(!h.length||b&&!h.includes(b))return;let f=h[0],v=m<=f.value.length||h.length<2?f:h[1],w=v===f?Math.min(m,f.value.length):Math.min(m-f.value.length-1,v.value.length);this.renderRoot.activeElement!==v&&v.focus({preventScroll:!0}),(v.selectionStart!==w||v.selectionEnd!==w)&&v.setSelectionRange(w,w),v!==f&&this._scrollToCaret(v,w)}_spreadText(){let t=[...this.renderRoot.querySelectorAll(".pad.spread textarea.ink")];return t.length?t.map(e=>e.value).join(`
`):null}_absOf(t,e){if(t.dataset.part!=="r")return e;let a=this.renderRoot.querySelector('.pad.spread textarea.ink[data-part="l"]');return(a?a.value.length+1:0)+e}_inkKeys(t){let e=t.target,a=[...this.renderRoot.querySelectorAll(".pad.spread textarea.ink")];if(a.length<2||t.altKey||t.ctrlKey||t.metaKey||t.shiftKey)return;let[i,r]=a,s=e.selectionStart;if(s!==e.selectionEnd)return;let n=(l,c)=>{t.preventDefault(),l.focus({preventScroll:!0}),l.setSelectionRange(c,c),l===r&&this._scrollToCaret(r,c)};if(e===i){let l=i.value.lastIndexOf(`
`)+1;if(t.key==="ArrowRight"&&s===i.value.length)return n(r,0);if(t.key==="ArrowDown"&&s>=l)return n(r,Math.min(s-l,r.value.split(`
`)[0].length));if(t.key==="Delete"&&s===i.value.length)return t.preventDefault(),this._inkPutAbs(`${i.value}${r.value}`,s)}else{let l=r.value.indexOf(`
`)<0?r.value.length:r.value.indexOf(`
`),c=i.value.lastIndexOf(`
`)+1;if(t.key==="ArrowLeft"&&s===0)return n(i,i.value.length);if(t.key==="ArrowUp"&&s<=l)return n(i,Math.min(c+s,i.value.length));if(t.key==="Backspace"&&s===0)return t.preventDefault(),this._inkPutAbs(`${i.value}${r.value}`,i.value.length)}}_inkPutAbs(t,e){this._caretAbs=e,this._onInkText(t),this.requestUpdate()}_inkParts(t,e=!1,a=null,i=null,r=0,s=0){if(!ma(t)&&!ga(t)&&!ee(t))return r?d`<span data-o=${r}>${t}</span>`:t;let n=(h,b)=>It(h,b).map(f=>f.bold||f.big||f.color?d`<span data-o=${f.start} class="fmt ${f.bold?"b":""} ${f.big?"big":""} ${f.color?`c-${f.color}`:""}">${f.text}</span>`:d`<span data-o=${f.start}>${f.text}</span>`),l=(h,b)=>Ie(h).map(f=>f.type==="link"?d`<a class="lnk" href=${f.url} target="_blank" rel="noopener noreferrer" title=${f.url} tabindex=${e?"0":"-1"} @click=${v=>this._openLink(v,f.url)}>${g("link")}<span>${f.label}</span></a>`:n(f.text,b+f.start)),c=[],p=r,m=String(t).split(`
`);return m.forEach((h,b)=>{let f=Nt(h);if(!f)c.push(l(h,p));else{let v=h.slice(f.len),w=i&&i.has(v.replace(/\s+/g," ").trim())?!f.done:f.done,E=k=>{k.stopPropagation(),a&&a(b+s)};c.push(d`<span class="chk-line ${w?"done":""}"><span data-o=${p}>${f.indent}</span><button class="chk" role="checkbox" aria-checked=${w?"true":"false"} aria-label=${`${w?"Desmarcar":"Marcar como feito"}: ${v.trim()||"item"}`} tabindex=${e?"0":"-1"} @click=${E}>${g("check")}</button>${l(v,p+f.len)}</span>`)}b<m.length-1&&c.push(d`<span data-o=${p+h.length}>\n</span>`),p+=h.length+1}),c}_renderMirror(t,e){return d`<div class="ink ink-mirror ${e?"":"normal"}" aria-hidden="true">${this._renderRuns(t)}</div>`}_renderRuns(t){let e=0;return d`${Re(t).map(a=>{let i=e;return e+=a.text.length,d`<span data-o=${i} class="${a.mark?"mk":""} ${a.bold?"lb":""} ${a.big&&!a.mark?"lg":""} ${a.color?`lc c-${a.color}`:""}">${a.text}</span>`})}${/\n$/.test(t)?" ":""}`}_syncMirror(t){let e=t&&t.parentElement&&t.parentElement.querySelector(".ink-mirror");e&&e.scrollTop!==t.scrollTop&&(e.scrollTop=t.scrollTop)}_renderInkView(t,e,a,i=t.text,r=0,s=0){let n=this._view().name==="now",l=n?c=>this._markLine(t,c):c=>this._tickLine(t.id,c);return d`<div class="ink ink-view ${e?"":"normal"}" data-escrever role="textbox" aria-readonly="true" aria-label=${a} tabindex="0" @click=${c=>this._editFromView(c,t)} @keydown=${c=>c.key==="Enter"&&!c.target.closest("a, .chk")&&this._editFromView(c,t)}>${this._inkParts(i,!0,l,n?this._marksOf(t.id):null,r,s)}</div>`}_occ(){let{cur:t}=this._slot(),e=this._peek||t;return e?qo(e.min,new Date(this._now),!!t&&e.min===t.min):""}_marksOf(t){let e=(this._data.marks||{})[t],a=this._occ();return new Set(a&&e&&e.at===a?e.lines:[])}async _markLine(t,e){let a=String(t.text||"").split(`
`)[e]||"",i=Nt(a),r=i?a.slice(i.len).replace(/\s+/g," ").trim():"",s=this._occ();if(!r||!s)return;let n=this._marksOf(t.id);n.has(r)?n.delete(r):n.add(r);let l=[...n];this._haptic("light");let c=this._data.marks||{},p={...c};l.length?p[t.id]={at:s,lines:l}:delete p[t.id],this._data={...this._data,marks:p};try{await this.api.saveMarks(t.id,s,l)}catch(m){this._data={...this._data,marks:c},this._showToast(`N\xE3o consegui marcar: ${m.message}`)}}_openLink(t,e){t.stopPropagation(),this._haptic("light"),t.currentTarget.href||(t.preventDefault(),window.open(e,"_blank","noopener"))}_offsetAt(t,e){let a=this.renderRoot,i=null,r=0;try{if(t.clientX||t.clientY){if(document.caretPositionFromPoint){let l=document.caretPositionFromPoint(t.clientX,t.clientY,{shadowRoots:[a]});l&&({offsetNode:i,offset:r}=l)}else if(document.caretRangeFromPoint){let l=document.caretRangeFromPoint(t.clientX,t.clientY);l&&({startContainer:i,startOffset:r}=l)}}}catch{i=null}let s=i&&(i.nodeType===3?i.parentElement:i);if(s&&s.dataset&&s.dataset.o!=null&&i.nodeType===3)return Math.min(e.text.length,Number(s.dataset.o)+r);let n=t.target&&t.target.closest&&t.target.closest("[data-o]");return n?Math.min(e.text.length,Number(n.dataset.o)+n.textContent.length):e.text.length}_tickLine(t,e){let a=this._page(t);a&&(this._haptic("light"),this._putPage({...a,text:$o(a.text,e)}),this._queueSave(t,300))}_inkReady(){let t=[...this.renderRoot.querySelectorAll(".pad textarea.ink")];if(!t.length)return null;let e=t.find(i=>i===this.renderRoot.activeElement);if(e)return e;let a=t[t.length-1];return a.focus({preventScroll:!0}),a.setSelectionRange(a.value.length,a.value.length),a}_inkSet(t,e,a){t.value=e,t.setSelectionRange(a,a),t.dispatchEvent(new Event("input",{bubbles:!0,composed:!0})),this.updateComplete.then(()=>this._scrollToCaret(t,a))}_inkCheck(){let t=[...this.renderRoot.querySelectorAll(".pad textarea.ink")].includes(this.renderRoot.activeElement),e=this._inkReady();if(!e)return;this._haptic("light");let a=e.value;if(!t&&a.trim()&&!/\n[ \t]*$/.test(a)){let c=`${/\n$/.test(a)||!a?"":`
`}${ie} `;return this._inkSet(e,a+c,a.length+c.length)}let i=e.selectionStart,r=a.lastIndexOf(`
`,i-1)+1,s=Nt(a.slice(r));if(s)return this._inkSet(e,a.slice(0,r)+s.indent+a.slice(r+s.len),Math.max(r+s.indent.length,i-(s.len-s.indent.length)));let n=/^[ \t]*/.exec(a.slice(r))[0],l=r+n.length;this._inkSet(e,`${a.slice(0,l)}${ie} ${a.slice(l)}`,i+2)}_onBeforeInk(t){if(t.inputType!=="insertLineBreak"&&t.inputType!=="insertParagraph"&&!(t.inputType==="insertText"&&t.data===`
`))return;let e=t.target,a=e.value,i=e.selectionStart;if(i!==e.selectionEnd)return;let r=a.lastIndexOf(`
`,i-1)+1,s=Nt(a.slice(r));if(!s||i<r+s.len)return;let n=a.indexOf(`
`,i);if(n<0&&(n=a.length),t.preventDefault(),!a.slice(r+s.len,n).trim())return this._inkSet(e,a.slice(0,r)+s.indent+a.slice(n),r+s.indent.length);let l=`
${s.indent}${ie} `;this._inkSet(e,a.slice(0,i)+l+a.slice(i),i+l.length)}_inkDone(){let t=[...this.renderRoot.querySelectorAll(".pad textarea.ink")].find(e=>e===this.renderRoot.activeElement)||this.renderRoot.querySelector("textarea.ink");t&&(this._haptic("light"),t.blur())}_editFromView(t,e){if(t.target.closest&&t.target.closest("a, .chk")||this._fullOn())return;let a=this._offsetAt(t,e),i=[...this.renderRoot.querySelectorAll(".pad textarea.ink")];if(!i.length)return;let r=i.length>1&&a>i[0].value.length,s=r?i[1]:i[0],n=r?a-i[0].value.length-1:a;(i.length>1||this._spread())&&(this._caretAbs=a),s.focus({preventScroll:!0}),s.setSelectionRange(n,n),this.updateComplete.then(()=>{this.renderRoot.activeElement===s&&(s.setSelectionRange(n,n),this._scrollToCaret(s,n))})}_scrollToCaret(t,e){let a=getComputedStyle(t),i=document.createElement("div");for(let n of["fontFamily","fontSize","fontWeight","lineHeight","letterSpacing","paddingTop","paddingRight","paddingBottom","paddingLeft"])i.style[n]=a[n];Object.assign(i.style,{position:"absolute",visibility:"hidden",left:"-9999px",top:"0",width:`${t.clientWidth}px`,whiteSpace:"pre-wrap",overflowWrap:"anywhere",boxSizing:"border-box"}),i.textContent=t.value.slice(0,e);let r=document.createElement("span");r.textContent="\u200B",i.appendChild(r),this.renderRoot.appendChild(i);let s=r.offsetTop;i.remove(),(s<t.scrollTop||s>t.scrollTop+t.clientHeight-40)&&(t.scrollTop=Math.max(0,s-t.clientHeight/3))}_renderLeafTop(t,e,a=!1,i=!1,r=null){let s=n=>n.preventDefault();return d`<div class="leaf-top">
      <span class="when">${t.created?xa(t.created,new Date(this._now)):"folha nova"}</span>
      ${(t.times||[]).length?d`<span class="pin">${g("clock")}${t.times.join(" \xB7 ")}</span>`:x}
      <span class="num">${t.num}/${t.total}</span>
      ${e?d`<button class="icon-btn" @click=${()=>this._openPageMenu(r)} aria-label="Opções da folha">${g("ellipsis")}</button>`:d`<span class="icon-btn ghost"></span>`}
    </div>`}_renderWriteBar(){let t=r=>{r.preventDefault();let s=this.renderRoot.querySelector("textarea.ink");s&&(this._selDown={s:s.selectionStart,e:s.selectionEnd,v:s.value})},e=this._wpop||"",a=r=>{this._haptic("light"),this._wpop=e===r?"":r,this.requestUpdate()},i=(r,s,n,l)=>d`<button type="button" class="wbtn ${l?"on":""}" @pointerdown=${t} @mousedown=${t} @click=${n} aria-label=${r} title=${r} aria-expanded=${l==null?x:l?"true":"false"}>${g(s)}</button>`;return d`<nav class="write" aria-label="Escrever">
      ${e==="cor"?d`<div class="wpop" role="toolbar" aria-label="Cor">
            ${Tt.map(r=>{let s=tt(r),n=s?s.label:r;return d`<button type="button" class="fmt-c c-${r}" @pointerdown=${t} @mousedown=${t} @click=${()=>this._inkFormat(r)} aria-label=${n} title=${n}><span></span></button>`})}
            <button type="button" class="fmt-x" @pointerdown=${t} @mousedown=${t} @click=${()=>this._inkFormat("sem-cor")} aria-label="Sem cor" title="Sem cor">${g("eraser")}</button>
          </div>`:x}
      ${e==="emoji"?d`<div class="wpop emojis" role="toolbar" aria-label="Emoji">
            ${this._emojis().map(r=>d`<button type="button" class="emo" @pointerdown=${t} @mousedown=${t} @click=${()=>this._inkEmoji(r)} aria-label=${r}>${r}</button>`)}
          </div>`:x}
      <div class="wtools">
        ${i("Caixa de marcar","square-check",()=>this._inkCheck())}
        ${i("Negrito","bold",()=>this._inkFormat("negrito"))}
        ${i("Maior","a-arrow-up",()=>this._inkFormat("maior"))}
        ${i("Cor","palette",()=>a("cor"),e==="cor")}
        ${i("Emoji","smile",()=>a("emoji"),e==="emoji")}
        <button type="button" class="ink-done" @pointerdown=${t} @mousedown=${t} @click=${()=>this._inkDone()}>${g("check")}Pronto</button>
      </div>
    </nav>`}_emojis(){let t=(N.get(Ra,[])||[]).filter(e=>typeof e=="string"&&e.length<=16);return[...new Set([...t,...Or])].slice(0,24)}_inkEmoji(t){let e=this._inkReady();if(!e)return;this._haptic("light");let a=e.selectionStart,i=e.selectionEnd;this._inkSet(e,e.value.slice(0,a)+t+e.value.slice(i),a+t.length),N.set(Ra,[t,...(N.get(Ra,[])||[]).filter(r=>r!==t)].slice(0,8))}_writing(t){clearInterval(this._kbTimer),this.toggleAttribute("writing",t);let e=()=>this._fitPad();if(!t){let i=this._kb;this._kb=0,this.style.removeProperty("--kb"),i&&e();return}let a=()=>{let i=Rr();i!==(this._kb||0)&&(this._kb=i,i?this.style.setProperty("--kb",`${i}px`):this.style.removeProperty("--kb"),e())};a(),this._kbTimer=setInterval(a,250)}_inkFormat(t){let e=this._inkReady();if(!e)return;this._haptic("light");let a=e.selectionStart,i=e.selectionEnd,r=this._selDown;this._selDown=null,a===i&&r&&r.s!==r.e&&r.v===e.value&&([a,i]=[r.s,r.e]);let s=a===i?go(e.value,a,t):Ft(e.value,a,i,t);(Tt.includes(t)||t==="sem-cor")&&(this._wpop="",this.requestUpdate()),s.text!==e.value&&(e.value=s.text,e.setSelectionRange(s.s,s.e),e.dispatchEvent(new Event("input",{bubbles:!0,composed:!0})))}_shelfCat(){if(!this._catsOn())return"";let t=N.get(re,"")||"";return t==="sem"?this._cats().length&&this._allBlocks().some(e=>!this._cat(e.category))?"sem":"":this._cat(t)?t:""}_setShelfCat(t,e=re){this._haptic("light"),N.set(e,t),this.requestUpdate()}_searchCat(){if(!this._catsOn())return"";let t=N.get(as,"")||"";return t==="sem"?this._cats().length&&this._allBlocks().some(e=>!this._cat(e.category))?"sem":"":this._cat(t)?t:""}_renderCatChips(t,e){let a=this._catsOn()?this._cats():[];if(!a.length)return x;let i=this._allBlocks().some(s=>!this._cat(s.category)),r=(s,n,l=null,c="")=>d`<button class="pick ${l?"list":""} ${t===s?"on":""}" style=${l?$t(tt(l.color)||tt("grafite"),this._dark):""} aria-pressed=${t===s?"true":"false"} @click=${()=>this._setShelfCat(s,e)}>${l?d`<span class="dot"></span>`:g(c)}<span>${n}</span></button>`;return d`<div class="chip-row cat-filter" role="group" aria-label="Categoria"><div class="chip-track" style=${ds(1+a.length+(i?1:0))}>
        ${r("","Todos",null,"layers")} ${a.map(s=>r(s.id,B(s.name,22),s))} ${i?r("sem","Sem categoria",null,"x"):x}
      </div></div>`}_whoNames(){let t=[],e=a=>a&&!t.some(i=>pt(i,a))&&t.push(a);e(this._me());for(let a of this._people||[])e(a);for(let a of this._allBlocks())e(oe(a.owner||""));return t}_whoOn(){return this._ownersOn()&&(this._whoNames().length>1||this._allBlocks().some(t=>t.owner))}_novoDono(){if(!this._whoOn()||this._view().name!=="shelf")return"";let t=N.get(Ve,"")||"";return t&&t!=="*"&&this._whoNames().find(e=>pt(e,t))||""}_shelfWho(t=Ve){if(!this._whoOn())return"*";let e=N.get(t,"")||"";if(e==="*")return"*";let a=e&&this._whoNames().find(i=>pt(i,e));return a||this._me()||"*"}_setShelfWho(t,e=Ve){this._haptic("light"),N.set(e,t===this._me()?"":t),this.requestUpdate()}_ofWho(t,e){return e==="*"||!t.owner||pt(t.owner,e)}_renderWhoChips(t,e){return this._whoOn()?d`<div class="chip-row who-filter" role="radiogroup" aria-label="De quem"><div class="chip-track" style=${ds(this._whoNames().length+1)}>
      ${[...this._whoNames(),"*"].map(a=>{let i=a==="*"?t==="*":t!=="*"&&pt(t,a);return d`<button class="pick ${i?"on":""}" role="radio" aria-checked=${i?"true":"false"} @click=${()=>this._setShelfWho(a,e)}>${g(a==="*"?"users":"user-round")}<span>${a==="*"?"Todos":B(a,18)}</span></button>`})}
    </div></div>`:x}_shelfList(){return N.get(Qo,"")==="lista"}_setShelfView(t){t!==this._shelfList()&&(this._haptic("light"),N.set(Qo,t?"lista":""),this.requestUpdate())}_renderShelf(){let t=this._allBlocks(),e=this._shelfCat(),a=this._shelfWho(),i=f=>this._casa("blocos",f.name,(this._cat(f.category)||{}).name||"",this._owner(f)||""),r=f=>this._ofWho(f,a)&&(!e||(e==="sem"?!this._cat(f.category):f.category===e))&&i(f),s=this._blocks().filter(r),n=t.filter(f=>f.archived&&r(f)).sort((f,v)=>v.archived-f.archived),l=Aa(this._schedule()),c=(N.get(ne,[])||[]).includes("seu-dia"),{cur:p}=this._slot(),m=this._shelfAgrupar(),h=this._shelfComo(m),b=d`<button type="button" class="dobrar-tudo" data-cabecas=".shelf-grp > .grp-h" data-escopo=".page" data-min="1" hidden></button>`;return d`
      <section class="page">
        ${this._renderHead("Blocos",null)}
        ${t.length?this._buscaCampo("blocos","Procurar bloco",!s.length&&!n.length,"Nenhum bloco com isso.",b):x}
        ${t.length?d`<div class="panel alto-lista">
              ${this._whoOn()||this._catsOn()&&this._cats().length?this._renderFiltros("blocos-filtros",Pr,this._filtrosVal(a,e)||"Todos os blocos",d`${this._renderWhoChips(a,Ve)}${this._renderCatChips(e,re)}`):x}
              ${this._renderAgrupar(m,h)}
            </div>`:x}
        ${h?this._renderShelfGroups(s,h):this._shelfList()?this._renderShelfList(s,!t.length):this._renderCovers(s,!t.length)}
        ${n.length?this._renderArchived(n):x}
        ${""}
        ${l.length?d`<section class="shelf-grp seu-dia ${c?"shut":""}" data-grupo="seu-dia">
              <button type="button" class="grp-h" tabindex="-1" aria-expanded=${c?"false":"true"} @click=${()=>{let f=new Set(N.get(ne,[])||[]);f.has("seu-dia")?f.delete("seu-dia"):f.add("seu-dia"),N.set(ne,[...f]),this.requestUpdate()}}><span class="tile">${g("calendar-clock")}</span><b>Seu dia</b><span class="grp-n">${V(l.reduce((f,v)=>f+v.entries.length,0),"hor\xE1rio","hor\xE1rios")}</span>${g("chevron-down","seta")}</button>
              ${c?x:d`<div class="dia-linhas">${l.map(f=>f.entries.map(v=>{let w=this._block(v.block);if(!w)return x;let E=v.page?this._page(v.page):null,k=v.kind==="period"?`${ce(v.period).label}`:v.kind==="page"?`Trecho: ${B(ht(dt(E&&E.text))||"folha",34)}`:"Hor\xE1rio fixo",I=!!p&&f.min<p.min;return d`<button class="day-row ${p&&p.min===f.min?"on":""} ${I?"passou":""}" style=${this._cv(w)} @click=${()=>this._openPage(w.id,v.page||null)}>
                    <b>${Bt(v.min)}</b><span class="dot"></span>
                    <span class="grow"><span class="label">${w.name}</span><span class="hint">${k}</span></span>
                    ${p&&p.min===f.min?d`<span class="now-tag">agora</span>`:I?d`<span class="feito" aria-label="Já passou">${g("check")}</span>`:g("chevron-right")}
                  </button>`}))}</div>`}
            </section>`:x}
      </section>
    `}_shelfAgrupar(){return[...this._catsOn()&&this._cats().length?[["cat","Categoria","tag"]]:[],...this._whoOn()?[["quem","De quem \xE9","user-round"]]:[],...this._invAgrupar(),["hora","Hor\xE1rio","clock"],["nenhum","Nenhum","layout-grid"]]}_invAgrupar(){return[...this._roomsOn()&&this._invRooms().length?[["comodo","C\xF4modo","door-open"]]:[],...this._equipsOn()&&this._invItems().length?[["equip","Equipamento","package"]]:[]]}_shelfComo(t=this._shelfAgrupar()){let e=N.get(Go,"")||"",a=t.some(([i])=>i===e)?e:t[0][0];return a==="nenhum"?"":a}_renderAgrupar(t,e){let a=e||"nenhum",i=t.length>1,r=this._shelfList(),s=c=>{this._haptic("light"),N.set(Go,c),this.requestUpdate()},n=(c,p,m,h,b,f)=>{let v=N.get(p,!1)===!0;return d`<div class="agrupar ${v?"fechado":""}">
        <button type="button" class="agrupar-l" id=${c} tabindex="-1" aria-expanded=${v?"false":"true"} @click=${()=>(N.set(p,!v),this.requestUpdate())}>${g(m,"lbl-ic")}<span>${h}</span>${v?d`<span class="agrupar-val">· ${b}</span>`:x}${g("chevron-down","seta")}</button>
        ${v?x:f(c)}
      </div>`},l=[[!1,"Capas","layout-grid"],[!0,"Lista","list"]];return d`${i?n("blocos-agrupar",Er,"layers","Agrupar por",(t.find(([c])=>c===a)||t[0])[1],c=>d`<div class="seg agrupar-seg" role="radiogroup" aria-labelledby=${c} style="--n:${t.length}">
            ${t.map(([p,m,h])=>d`<button type="button" class=${a===p?"on":""} role="radio" aria-checked=${a===p?"true":"false"} @click=${()=>s(p)}>${g(h)}<span>${m}</span></button>`)}
          </div>`):x}
      ${n("blocos-ver",qr,"layout-grid","Ver como",r?"Lista":"Capas",c=>d`<div class="seg agrupar-seg ver-seg" role="radiogroup" aria-labelledby=${c} style="--n:2">
          ${l.map(([p,m,h])=>d`<button type="button" class=${r===p?"on":""} role="radio" aria-checked=${r===p?"true":"false"} @click=${()=>this._setShelfView(p)}>${g(h)}<span>${m}</span></button>`)}
        </div>`)}`}_shelfGroups(t,e){let a=new Map,i=(s,n)=>(a.has(s)?a.get(s):a.set(s,[]).get(s)).push(n),r;if(e==="cat"){for(let s of t)i(this._cat(s.category)?s.category:"",s);r=[...this._cats().map(s=>({k:s.id,nome:s.name,ic:"tag",cor:s.color})),{k:"",nome:"Sem categoria",ic:"tag"}]}else if(e==="quem"){let s=this._whoNames();for(let n of t)i(n.owner?s.find(l=>pt(l,n.owner))||oe(n.owner):"",n);r=[...s.map(n=>({k:n,nome:n,ic:"user-round"})),{k:"",nome:"De todos",ic:"users"}]}else if(e==="comodo"){let s=this._invRooms();for(let n of t)i(this._roomsOfBlock(n).find(l=>s.some(c=>c.id===l))||"",n);r=[...s.map(n=>({k:n.id,nome:n.nome,ic:"door-open"})),{k:"",nome:"Sem c\xF4modo",ic:"door-open"}]}else if(e==="equip"){let s=this._invItems();for(let n of t)i((n.equips||[]).find(l=>s.some(c=>c.id===l))||"",n);r=[...s.map(n=>({k:n.id,nome:n.nome,ic:"package"})),{k:"",nome:"Sem equipamento",ic:"package"}]}else{let s=ut(this._data);for(let n of t){let l=new Set(n.periods||[]);for(let p of[...n.times||[],...this._pagesOf(n.id).flatMap(m=>m.times||[])]){let m=Lt(p);m!=null&&l.add(Ht(m,s))}let c=ft.filter(p=>l.has(p.id));c.length||i("",n);for(let p of c)i(p.id,n)}r=[...ft.map(n=>({k:n.id,nome:n.label,ic:n.icon})),{k:"",nome:"Sem hor\xE1rio",ic:"notebook"}]}return r.filter(s=>a.has(s.k)).map(s=>({...s,blocks:a.get(s.k)}))}_renderShelfGroups(t,e){let a=new Set(N.get(ne,[])||[]),i=this._shelfList(),r=s=>{a.has(s)?a.delete(s):a.add(s),N.set(ne,[...a]),this.requestUpdate()};return d`${this._shelfGroups(t,e).map(s=>{let n=`${e}:${s.k||"-"}`,l=a.has(n),c=s.cor?$t(tt(s.cor)||tt("grafite"),this._dark):"";return d`<section class="shelf-grp ${l?"shut":""}" data-grupo=${n}>
          <button type="button" class="grp-h" style=${c} tabindex="-1" aria-expanded=${l?"false":"true"} @click=${()=>r(n)}>
            <span class="tile">${g(s.ic)}</span><b>${s.nome}</b><span class="grp-n">${V(s.blocks.length,"bloco","blocos")}</span>${g("chevron-down","seta")}
          </button>
          ${l?x:i?this._renderShelfList(s.blocks,!1):this._renderCovers(s.blocks,!1)}
        </section>`})}`}_novoBloco(){return d`<div class="btn-row nova-fim"><button class="btn nova nova-bloco" @click=${()=>this._openBlockSheet(null)}>${g("plus")}Novo bloco</button></div>`}_lapis(t,e){return d`<button type="button" class="lapis ${e}" aria-label="Editar bloco" title="Editar bloco" @click=${a=>{a.stopPropagation(),this._haptic("light"),this._openBlockSheet(t)}}>${g("pencil")}</button>`}_renderCovers(t,e=!0){return d`<div class="shelf">
      ${Et(t,a=>a.id,a=>{let i=this._pagesOf(a.id).length;return d`<div class="capa" style=${this._cv(a)}>
            <button class="cover" @click=${()=>this._openPage(a.id)} aria-label="Abrir ${a.name}">
              <div class="sticker"><b>${a.name}</b>${this._owner(a)?d`<small><span class="owner">de ${B(this._owner(a),16)}</span></small>`:x}</div>
              <div class="when"><span>${g("notebook-text")}${V(i,"folha","folhas")}</span></div>
            </button>
            ${this._lapis(a,"na-capa")}
          </div>`})}
    </div>${e?this._novoBloco():x}`}_renderShelfList(t,e=!0){return!t.length&&!e?x:d`<div class="panel shelf-list">
      ${Et(t,a=>a.id,a=>{let i=this._whenParts(a),r=[V(this._pagesOf(a.id).length,"folha","folhas"),this._owner(a)?`de ${this._owner(a)}`:"",this._equipNames(a).join(", "),i.length?i.map(s=>s.label).join(" \xB7 "):"Sem hor\xE1rio"].filter(Boolean).join(" \xB7 ");return d`<div class="bl-linha" style=${this._cv(a)}>
            <button class="row block-row" @click=${()=>this._openPage(a.id)} aria-label="Abrir ${a.name}">
              <span class="tile">${g("notebook")}</span>
              <span class="grow"><span class="label">${a.name}</span><span class="hint">${r}</span></span>
              <span class="lapis-lugar"></span>${g("chevron-right","chev")}
            </button>
            ${this._lapis(a,"na-linha")}
          </div>`})}
      ${e?this._novoBloco():x}
    </div>`}_renderArchived(t){let e=this._archOpen;return d`<div class="panel arch-panel">
      <button class="row arch-head ${e?"open":""}" aria-expanded=${e?"true":"false"} @click=${()=>{this._haptic("light"),this._archOpen=!e,this.requestUpdate()}}>
        <span class="tile muted">${g("archive")}</span>
        <span class="grow"><span class="label">Arquivados (${t.length})</span></span>
        ${g("chevron-down","chev")}
      </button>
      ${e?Et(t,a=>a.id,a=>d`<button class="row arch-row" style=${this._cv(a)} @click=${()=>this._openPage(a.id)} aria-label="Abrir ${a.name} (arquivado)">
              <span class="tile">${g("notebook")}</span>
              <span class="grow"><span class="label">${a.name}</span><span class="hint">${[V(this._pagesOf(a.id).length,"folha","folhas"),this._owner(a)?`de ${this._owner(a)}`:"",`arquivado ${this._day(a.archived)}`].filter(Boolean).join(" \xB7 ")}</span></span>
              ${g("chevron-right","chev")}
            </button>`):x}
    </div>`}_day(t){let e=new Date(t),a=i=>String(i).padStart(2,"0");return`em ${a(e.getDate())}/${a(e.getMonth()+1)}${e.getFullYear()!==new Date(this._now).getFullYear()?`/${e.getFullYear()}`:""}`}_renderBlock(t){let e=this._block(t);return e?d`
      <section class="page">
        <div class="detail-head">
          <!-- 1.57.2 (PADROES.md, «O alto das telas»): a linha do MemorIA no alto, como nas outras telas; embaixo, o Voltar
               e o nome do bloco. 1.70.0 (o dono: "no memoria tira esse botão, lá na aba de blocos já tem essa alteração"):
               saiu o botão dos ajustes (o ícone sliders-horizontal). 1.74.2 (o dono: "pode tirar essa info abre sozinho… essa
               linha pode morrer"; "o botão de tela cheia do memoria só deve aparecer na aba agora"): sem a linha do Abre
               sozinho e sem a Tela cheia; o Ajustes do bloco abre pelo lápis de Blocos e, num arquivado, pelo Arquivado em -->
          <div class="head-row dh-brand"><p class="eyebrow">${this._marca("brand")}${this._userName()?d`<span class="sep"> · </span>Olá, ${this._userName()}`:""}</p><div class="top-acts">${this._renderChatBtn()}${this._renderMicBtn()}${this._renderAddTop()}</div></div>
          <div class="dh-row dh-title-row">
            <button class="icon-btn" @click=${()=>this._back()} aria-label="Voltar">${g("chevron-left")}</button>
            ${""}
            <span class="tile dh-ic" style=${this._cv(e)} aria-hidden="true">${g("notebook")}</span>
          <div class="dh-text">
            ${(()=>{let a=[this._catsOn()&&this._cat(e.category)&&this._cat(e.category).name,this._owner(e)?`de ${this._owner(e)}`:""].filter(Boolean).join(" \xB7 ");return a?d`<div class="overline">${a}</div>`:x})()}
            <h1 class="display fit-title">${e.name}</h1>
          </div>
          </div>
        </div>
        ${e.archived?d`<div class="hint-card arch-card"><button type="button" class="arch-txt" title="Ajustes do bloco" @click=${()=>this._openBlockSheet(e)}>${g("archive")}<span>Arquivado ${this._day(e.archived)}. Não abre sozinho.</span></button><button class="text-btn" @click=${()=>this._setArchived(e,!1)}>${g("archive-restore")}Desarquivar</button></div>`:x}
        ${this._renderPad({tall:!0})}
      </section>
    `:d`<section class="page">
        <div class="panel"><div class="empty"><div class="em-icon">${g("circle-alert")}</div><h3>Bloco não encontrado</h3><p>Ele pode ter sido excluído em outro aparelho.</p></div></div>
        <button class="btn outline" style="width:100%" @click=${()=>this._go("/blocos",!0)}>${g("library")}Ver blocos</button>
      </section>`}_spread(){return!this._roll()&&this._wide&&(this._spreadWide||this._fullOn())}_roll(){return this._app("view","caderno")==="rolar"&&!this._fullOn()}_fullOn(){if(!this._full||!this._wide||!this._fullAllowed())return!1;let t=this._view();return t.name==="block"||t.name==="now"}_fullAgora(){this._view().name!=="now"||!this._data||(this._peek=null,this._choice=null,this._setPad(this._nowPad()))}_fullAllowed(){return this._app("full_off",!1)!==!0}_renderFullBtn(){if(!this._wide||!this._fullAllowed())return x;let t=this._full?"Sair da tela cheia":"Tela cheia";return d`<button class="mic-top full-btn ${this._full?"on":""}" @click=${()=>this._setFull(!this._full)} aria-label=${t} title=${t}>${g(this._full?"minimize":"maximize")}<span class="top-lbl">${t}</span></button>`}_setFull(t){if(this._haptic("light"),t){let i=[...this.renderRoot.querySelectorAll(".pad textarea.ink")].find(r=>r===this.renderRoot.activeElement);i&&i.blur()}this._full=t,this._fullAgora();let e=document.documentElement;try{window.frameElement&&(e=window.frameElement)}catch{}let a=e.ownerDocument;this._fsDoc!==a&&(this._fsDoc&&this._fsDoc.removeEventListener("fullscreenchange",this._onFsChange),this._fsDoc=a,a.addEventListener("fullscreenchange",this._onFsChange));try{t&&!a.fullscreenElement&&e.requestFullscreen&&e.requestFullscreen().catch(()=>{}),!t&&a.fullscreenElement&&a.exitFullscreen&&a.exitFullscreen().catch(()=>{})}catch{}}_renderSearch(){let t=this._query.trim(),e=st(t),a=N.get(es,!1)===!0,i=this._shelfWho(ts),r=this._searchCat(),s=b=>!r||(r==="sem"?!this._cat(b.category):b.category===r),n=this._data.pages.filter(b=>{let f=this._block(b.block);return f&&(a||!f.archived)&&this._ofWho(f,i)&&s(f)}),l=b=>+!!this._block(b.block).archived,c=[];e&&(c=n.filter(b=>st(b.text).includes(e)).sort((b,f)=>l(b)-l(f)||f.updated-b.updated).slice(0,80));let p=this._allBlocks().filter(b=>(a||!b.archived)&&this._ofWho(b,i)&&s(b)&&(!e||st(b.name).includes(e))).sort((b,f)=>+!!b.archived-+!!f.archived),m=this._buscaAgrupar(),h=this._buscaComo(m);return d`
      <section class="page">
        ${this._renderHead("Buscar",null)}
        <div class="busca-linha">
          <label class="search-box">
            ${g("search")}
            <input type="search" placeholder="Procurar" .value=${this._query} @input=${b=>this._query=b.target.value} enterkeyhint="search" aria-label="Procurar nos blocos" />
            ${this._query?d`<button class="icon-btn" style="width:40px;height:40px" @click=${()=>this._query=""} aria-label="Limpar">${g("x")}</button>`:x}
          </label>
          ${""}
          ${this._sel?x:d`<button type="button" class="dobrar-tudo" data-cabecas=".shelf-grp > .grp-h" data-escopo=".page" data-min="1" hidden></button>`}
        </div>
        ${this._renderSearchFilters(i,a,p.length?this._renderBuscaAgrupar(m,h):x)}
        ${p.length?this._renderSearchBlocks(p,t,h):x}
        ${e?this._sel?x:c.length?d`<p class="page-sub" style="margin-top:0">${V(c.length,"folha encontrada","folhas encontradas")}</p>
                <div class="panel" data-resultados>
                  ${c.map(b=>{let f=this._block(b.block),v=dt(b.text),w=ht(v)||"Folha sem t\xEDtulo";return d`<button class="result" data-resultado style=${this._cv(f)} @click=${()=>this._openPage(f.id,b.id)}>
                      <span class="dot"></span>
                      <span class="r-main">
                        <span class="r-title">${this._highlight(B(w,70),t)}</span>
                        <span class="r-snip">${this._highlight(this._snippet(v,w,e),t)}</span>
                        <span class="r-meta">${f.name}${f.archived?" \xB7 arquivado":""} · ${xa(b.updated,new Date(this._now))}</span>
                      </span>
                    </button>`})}
                </div>`:p.length?x:d`<div class="panel"><div class="empty"><div class="em-icon">${g("search")}</div><h3>Nada encontrado</h3><p>Nenhuma folha com “${B(t,30)}”.</p></div></div>`:p.length?x:d`<p class="page-sub" style="margin-top:0">Procure qualquer palavra em todas as folhas.</p>`}
        ${this._sel?this._renderSelBar(p):x}
      </section>
    `}_renderSearchFilters(t,e,a=x){let i=this._searchCat(),r=[this._filtrosVal(t,i),e?"Com arquivados":""].filter(Boolean).join(", ")||"Todos os blocos";return d`<div class="panel alto-lista">${this._renderFiltros("filtros",Tr,r,d`${this._renderWhoChips(t,ts)}
        ${this._renderCatChips(i,as)}
        <div class="chip-row search-opts"><button class="pick ${e?"on":""}" aria-pressed=${e?"true":"false"} @click=${()=>{this._haptic("light"),N.set(es,!e),this.requestUpdate()}}>${g("archive")}<span>Incluir arquivados</span></button></div>`)}${a}</div>`}_renderFiltros(t,e,a,i){let r=N.get(e,!1)===!0;return d`<button type="button" class="filters-label" id=${t} tabindex="-1" aria-expanded=${r?"false":"true"} @click=${()=>{this._haptic("light"),N.set(e,!r),this.requestUpdate()}}>${g("sliders-horizontal","lbl-ic")}<span>Filtros</span>${r&&a?d`<span class="filters-val">· ${a}</span>`:x}</button>
      ${r?x:d`<div class="filtros" role="group" aria-labelledby=${t}>${i}</div>`}`}_filtrosVal(t,e){let a=[];return this._whoOn()&&a.push(t==="*"?"Todos":t),this._catsOn()&&e&&a.push(e==="sem"?"Sem categoria":(this._cat(e)||{}).name||""),a.filter(Boolean).join(", ")}_renderSearchBlocks(t,e,a=""){let i=this._sel,r=this._catsOn()&&this._cats().length>0||this._ownersOn(),s=i?t.filter(m=>i.has(m.id)).length:0,n=s>0&&s===t.length,l=i?d`<div class="sel-head on">
          <button class="icon-btn" @click=${()=>this._selEnd()} aria-label="Cancelar seleção">${g("x")}</button>
          <span class="sel-n">${s?V(s,"selecionado","selecionados"):"Selecionar"}</span>
          <button class="text-btn" data-sel-all @click=${()=>this._selAll(t,n)}>${g(n?"x":"square-check")}${n?"Nenhum":"Todos"}</button>
        </div>`:d`<div class="sel-head">
          <span class="sel-n">${V(t.length,"bloco","blocos")}</span>
          ${r?d`<button class="text-btn" data-sel-start @click=${()=>this._selStart()}>${g("list-checks")}Selecionar</button>`:x}
        </div>`,c=m=>d`<div class="panel shelf-list search-blocks">
        ${Et(m,h=>h.id,h=>{let b=this._cat(h.category),f=[b?b.name:"",V(this._pagesOf(h.id).length,"folha","folhas"),this._owner(h)?`de ${this._owner(h)}`:"",h.archived?"arquivado":""].filter(Boolean).join(" \xB7 "),v=i&&i.has(h.id);return i?d`<button class="row block-row selr ${v?"on":""}" style=${this._cv(h)} role="checkbox" aria-checked=${v?"true":"false"} @click=${()=>this._selToggle(h.id)}>
                  <span class="sel-mark" aria-hidden="true">${g("check")}</span>
                  <span class="tile">${g("notebook")}</span>
                  <span class="grow"><span class="label">${this._highlight(h.name,e)}</span><span class="hint">${f}</span></span>
                </button>`:d`<div class="bl-linha" style=${this._cv(h)}><button class="row block-row" @click=${()=>this._openPage(h.id)} @contextmenu=${w=>{r&&(w.preventDefault(),this._selStart(h.id))}} aria-label="Abrir ${h.name}">
                  <span class="tile">${g("notebook")}</span>
                  <span class="grow"><span class="label">${this._highlight(h.name,e)}</span><span class="hint">${f}</span></span>
                  <span class="lapis-lugar"></span>${g("chevron-right","chev")}
                </button>${this._lapis(h,"na-linha")}</div>`})}
      </div>`;if(!a)return d`${l}${c(t)}`;let p=new Set(N.get(Xo,[])||[]);return d`${l}${this._shelfGroups(t,a).map(m=>{let h=`${a}:${m.k||"-"}`,b=p.has(h),f=m.cor?$t(tt(m.cor)||tt("grafite"),this._dark):"";return d`<section class="shelf-grp ${b?"shut":""}" data-grupo=${h}>
        <button type="button" class="grp-h" style=${f} tabindex="-1" aria-expanded=${b?"false":"true"} @click=${()=>{b?p.delete(h):p.add(h),N.set(Xo,[...p]),this.requestUpdate()}}><span class="tile">${g(m.ic)}</span><b>${m.nome}</b><span class="grp-n">${V(m.blocks.length,"bloco","blocos")}</span>${g("chevron-down","seta")}</button>
        ${b?x:c(m.blocks)}
      </section>`})}`}_buscaAgrupar(){return[...this._catsOn()&&this._cats().length?[["cat","Categoria","tag"]]:[],...this._whoOn()?[["quem","De quem \xE9","user-round"]]:[],...this._invAgrupar(),["nenhum","Nenhum","layout-grid"]]}_buscaComo(t=this._buscaAgrupar()){let e=N.get(Ko,"")||"",a=t.some(([i])=>i===e)?e:t[0][0];return a==="nenhum"?"":a}_renderBuscaAgrupar(t,e){if(t.length<2)return x;let a=N.get(Zo,!1)===!0,i=e||"nenhum",r=(t.find(([s])=>s===i)||t[0])[1];return d`<div class="agrupar ${a?"fechado":""}">
      <button type="button" class="agrupar-l" id="buscar-agrupar" tabindex="-1" aria-expanded=${a?"false":"true"} @click=${()=>(N.set(Zo,!a),this.requestUpdate())}>${g("layers","lbl-ic")}<span>Agrupar por</span>${a?d`<span class="agrupar-val">· ${r}</span>`:x}${g("chevron-down","seta")}</button>
      ${a?x:d`<div class="seg agrupar-seg" role="radiogroup" aria-labelledby="buscar-agrupar" style="--n:${t.length}">
            ${t.map(([s,n,l])=>d`<button type="button" class=${i===s?"on":""} role="radio" aria-checked=${i===s?"true":"false"} @click=${()=>{this._haptic("light"),N.set(Ko,s),this.requestUpdate()}}>${g(l)}<span>${n}</span></button>`)}
          </div>`}
    </div>`}_renderSelBar(t){let e=t.filter(a=>this._sel.has(a.id)).length;return d`<div class="sel-bar"><button class="btn primary" data-sel-change ?disabled=${!e} @click=${()=>this._openBulk(t)}>${g("pencil")}${e?`Alterar ${V(e,"bloco","blocos")}`:"Alterar"}</button></div>`}_selStart(t=null){if(this._haptic("light"),!this._sel){this._sel=new Set(t?[t]:[]);try{history.pushState({...history.state||{},rvSel:!0},"")}catch{}}}_selEnd(){history.state&&history.state.rvSel?history.back():this._sel=null}_selToggle(t){this._haptic("light");let e=new Set(this._sel);e.has(t)?e.delete(t):e.add(t),this._sel=e}_selAll(t,e){this._haptic("light"),this._sel=new Set(e?[]:t.map(a=>a.id))}_openBulk(t){let e=t.filter(a=>this._sel.has(a.id)).map(a=>a.id);e.length&&this._openSheet("bulk",{ids:e,category:null,owner:null})}_renderBulkSheet(){let t=this._form,e=V(t.ids.length,"bloco","blocos"),a=this._cats(),i=this._ownersOn()?this._whoNames():[],r=(n,l,c,p=null,m=null)=>{let h=t[n]===l;return d`<button class="pick ${m?"list":""} ${h?"on":""}" role="radio" aria-checked=${h?"true":"false"} style=${m||x} @click=${()=>this._setForm({[n]:l})}>${p?g(p):m?d`<span class="dot"></span>`:x}<span>${c}</span></button>`},s=t.category!==null||t.owner!==null;return d`
      ${this._sheetHead(`Alterar ${e}`)}
      ${this._catsOn()&&a.length?d`<div class="field">
            <span class="flabel" id="bk-cat">${g("tag","lbl-ic")}Categoria</span>
            <div class="chip-row grid bulk-pick" role="radiogroup" aria-labelledby="bk-cat">
              ${r("category",null,"Manter")}${a.map(n=>r("category",n.id,B(n.name,22),null,this._cv(n)))}${r("category","","Sem categoria")}
            </div>
          </div>`:x}
      ${this._ownersOn()?d`<div class="field">
            <span class="flabel" id="bk-owner">${g("user-round","lbl-ic")}De quem é</span>
            <div class="chip-row grid bulk-pick" role="radiogroup" aria-labelledby="bk-owner">
              ${r("owner",null,"Manter")}${r("owner","","Todos","users")}${i.map(n=>r("owner",n,B(n,18),"user-round"))}
            </div>
          </div>`:x}
      <div class="sheet-actions">
        <button class="btn primary" data-bulk-ok ?disabled=${!s} @click=${()=>this._applyBulk()}>${g("check")}Aplicar</button>
      </div>
    `}async _applyBulk(){let t=this._form,e=[];for(let i of t.ids){let r=this._block(i);if(!r)continue;let s={};t.category!==null&&(r.category||"")!==t.category&&(s.category=t.category),t.owner!==null&&!pt(r.owner||"",t.owner)&&(r.owner||t.owner)&&(s.owner=t.owner),Object.keys(s).length&&e.push({id:i,change:s,before:{category:r.category||"",owner:r.owner||""}})}if(await this._closeSheet(),!e.length)return this._showToast("Nada mudou.");let a=async i=>{for(let r of i)this._putBlock(await this.api.saveBlock({id:r.id,...r.change}))};try{await a(e)}catch(i){return this._showToast(`N\xE3o consegui alterar: ${i.message}`)}this._selEnd(),this._showToast(V(e.length,"bloco alterado","blocos alterados"),{label:"Desfazer",run:()=>a(e.map(i=>({id:i.id,change:Object.fromEntries(Object.keys(i.change).map(r=>[r,i.before[r]]))}))).catch(i=>this._showToast(`N\xE3o consegui desfazer: ${i.message}`))})}_snippet(t,e,a){let r=t.slice(t.indexOf(e)+e.length).replace(/\s+/g," ").trim()||"",s=va(r).indexOf(a);return s<=60?r.slice(0,160):`\u2026${r.slice(s-40,s+120)}`}_highlight(t,e){if(!e)return t;let a=va(t),i=st(e);if(!i)return t;let r=[],s=0,n;for(;(n=a.indexOf(i,s))!==-1;)n>s&&r.push(t.slice(s,n)),r.push(d`<mark>${t.slice(n,n+i.length)}</mark>`),s=n+i.length;return s<t.length&&r.push(t.slice(s)),r}_configTabs(){return[["integracoes","Integra\xE7\xF5es","blocks","integra\xE7\xF5es"],["dados","Dados","archive","dados e backup"],["aparencia","Apar\xEAncia","palette","apar\xEAncia"],["opcoes","Op\xE7\xF5es","toggle-right","op\xE7\xF5es"]]}_configTab(){let t=this._configTabs(),e=this._view().tab;return t.some(a=>a[0]===e)?e:t[0][0]}_configPath(t){return t==="integracoes"?"/config":`/config/${t}`}_sideOn(){return!!this._sideWide&&!this._fullOn()}_moreRows(){let t=this._configTabs().map(i=>i[3]),e=`${t.slice(0,-1).join(", ")} e ${t[t.length-1]}.`,a=this._sideOn();return[...this._catsOn()?[["/categorias","tag","Categorias","Para agrupar os blocos, cada uma com a sua cor."]]:[],["/relatorio","clipboard-list","Relat\xF3rio de anota\xE7\xF5es","Os blocos e as folhas, para imprimir ou salvar em PDF."],["/config","sliders-horizontal","Configura\xE7\xF5es",e[0].toUpperCase()+e.slice(1)],["/sobre","info","Sobre","CorrerIA Code, os apps e o GitHub."]].filter(([i])=>!(a&&Cr.includes(i)))}_memoriaIaCall(t,e={}){return this.api.memoriaIa(t,e)}_secHead(t,e,a=null){return d`<div class="mais-head"><span class="mais-ic" aria-hidden="true">${g(t)}</span><h2>${e}</h2></div>${a?d`<p class="panel-lead">${a}</p>`:x}`}_renderFoot(){return d`<p class="foot"><b>MemorIA</b><br />v${this._version} · Cadernos de anotação que abrem na hora certa.</p>`}_renderMore(){return d`
      <section class="page">
        ${this._renderHead("Mais",null)}
        <div class="panel more-menu" role="navigation" aria-label="Mais">
          <ul>
            ${this._moreRows().map(([t,e,a,i])=>d`<li>
                <button class="more-row" @click=${()=>this._openFromMenu(t)}>
                  <span class="mais-ic" aria-hidden="true">${g(e)}</span>
                  <span class="mb"><b>${a}</b><span>${i}</span></span>
                  ${g("chevron-right","chev")}
                </button>
              </li>`)}
          </ul>
        </div>
        ${this._renderFoot()}
      </section>
    `}_renderConfig(){let t=this._configTabs(),e=this._configTab(),a=s=>{s!==e&&(this._haptic("light"),this._go(this._configPath(s),!0,history.state&&history.state.rvUp?{rvUp:!0}:null))},i,r=this._buscando("config");return r||this._cfgTodas?i=d`${this._renderInventarioPanel()} ${this._renderCorreriaPanel()} ${this._renderAiPanel()} ${this._aiOn()&&this.api.memoriaIa?this._renderMemoriaIa():x} ${this._aiOn()&&this.api.voiceStatus?this._renderVoicePanel():x}
        ${this._aiOn()?this._renderUsage():x} ${this._renderSensorPanel()} ${this._renderDataPanel()} ${this._renderAppearanceTab()} ${this._renderOptionsTab()}`:e==="integracoes"?i=d`${this._renderInventarioPanel()} ${this._renderCorreriaPanel()} ${this._renderAiPanel()} ${this._aiOn()&&this.api.memoriaIa?this._renderMemoriaIa():x} ${this._aiOn()&&this.api.voiceStatus?this._renderVoicePanel():x}
        ${this._aiOn()?this._renderUsage():x} ${this._renderSensorPanel()}`:e==="dados"?i=this._renderDataPanel():e==="aparencia"?i=this._renderAppearanceTab():i=this._renderOptionsTab(),d`
      <section class="page config-page">
        ${this._renderHead("Configura\xE7\xF5es",null,!0)}
        ${this._buscaCampo("config","Procurar",!1,"",d`<button type="button" class="dobrar-tudo" data-cabecas=".panel > .mais-head" data-escopo=".page" data-todas hidden></button>`)}<p class="busca-nada" id="config-nada" hidden>Nenhuma configuração com isso.</p>
        ${r?d`<div class="config-tudo">${i}</div>`:d`<div class="tabs-wrap"><div class="seg compact more-tabs" role="tablist" aria-label="Seções de Configurações" @scroll=${()=>this._markTabs()}>
          ${t.map(([s,n,l])=>d`<button class=${e===s?"on":""} role="tab" aria-selected=${e===s?"true":"false"} @click=${()=>a(s)}>${g(l)}<span>${n}</span></button>`)}
        </div><span class="tabs-fim esq" aria-hidden="true">${g("chevron-left")}</span><span class="tabs-fim dir" aria-hidden="true">${g("chevron-right")}</span></div>
        <div role="tabpanel" aria-label=${t.find(s=>s[0]===e)[1]}>${i}</div>`}
      </section>
    `}_buscaConfig(){let t=this.renderRoot&&this.renderRoot.querySelector(".config-page .config-tudo");if(!t)return;let e=this._buscaCartoes(t,"config"),a=this.renderRoot.querySelector("#config-nada");a&&(a.hidden=e||!this._buscando("config"))}_switch(t,e,a){return d`<label class="switch"><input type="checkbox" role="switch" .checked=${t} @change=${a} aria-label=${e} /><span class="track"></span></label>`}_renderAppearanceTab(){let t=this._accentDaily(),e=t?this._accent().id:this._app("accent","lilas");return d`
      <div class="panel">
        ${this._secHead("contrast","Tema","Cada aparelho guarda a sua escolha.")}
        ${Wi({theme:this._theme,onTheme:a=>this._setTheme(a),icon:g})}
      </div>
      <div class="panel">
        ${this._secHead("palette","Cor do app","Vale para todos os aparelhos. Num bloco, vale a cor dele.")}
        <div class="row switch-row daily-row">
          <div class="grow"><div class="label">${g("calendar-days","lbl-ic")}Cor do dia</div><div class="hint">Muda a cor do app todo dia.</div></div>
          ${this._switch(t,"Cor do dia",a=>this._saveSettings({app:{accent_daily:a.target.checked?null:!1}}))}
        </div>
        ${Yi({palette:yt,value:e,onPick:a=>this._saveSettings({app:{accent:a,accent_daily:!1}})})}
      </div>
      <div class="panel">
        ${this._secHead("pen-line","Letra de m\xE3o")}
        <div class="row switch-row">
          <div class="grow"><div class="label">${g("pen-line","lbl-ic")}Folhas com letra de mão</div><div class="hint" style="white-space:normal">Como num caderno de verdade.</div></div>
          ${this._switch(this._app("hand",!0),"Letra de m\xE3o",a=>this._saveSettings({app:{hand:a.target.checked}}))}
        </div>
      </div>
    `}_renderOptionsTab(){let t=ut(this._data),e=this._catsOn(),a=this._ownersOn(),i=this._app("view","caderno"),r=(s,n,l)=>d`<button role="radio" aria-checked=${i===s?"true":"false"} class=${i===s?"on":""}
      @click=${()=>this._saveSettings({app:{view:s==="rolar"?"rolar":null}})}>${g(l)}${n}</button>`;return d`<div class="panel" id="modo-ver">
      ${this._secHead("book-open","Modo de ver")}
      <div class="row" style="display:block">
        <div class="label">${g("book-open","lbl-ic")}As folhas</div>
        <div class="seg view-seg" role="radiogroup" aria-label="Modo de ver" style="margin-top:8px">${r("caderno","Caderno","notebook")}${r("rolar","Rolar","file-text")}</div>
        <div class="hint" style="white-space:normal;margin-top:8px">${i==="rolar"?"As folhas uma embaixo da outra: a tela rola.":"Uma folha de cada vez, como num caderno."}</div>
      </div>
      ${""}
      <div class="row switch-row">
        <div class="grow"><div class="label">${g("maximize","lbl-ic")}Tela cheia</div><div class="hint" style="white-space:normal">O botão no alto do caderno: só a folha, na tela toda, como numa TV.</div></div>
        ${this._switch(this._fullAllowed(),"Tela cheia",s=>this._saveSettings({app:{full_off:s.target.checked?null:!0}}))}
      </div>
    </div>
    <div class="panel" id="organizar">
      ${this._secHead("library","Blocos")}
      <div class="row switch-row">
        <div class="grow"><div class="label">${g("tag","lbl-ic")}Usar categorias</div><div class="hint" style="white-space:normal">A categoria de cada bloco e o filtro em Blocos.</div></div>
        ${this._switch(e,"Usar categorias",s=>this._saveSettings({app:{cats_off:s.target.checked?null:!0}}))}
      </div>
      <div class="row switch-row">
        <div class="grow"><div class="label">${g("users","lbl-ic")}Controle por pessoa</div><div class="hint" style="white-space:normal">De quem é cada bloco, o Agora de cada pessoa e o filtro De quem.</div></div>
        ${this._switch(a,"Controle por pessoa",s=>this._saveSettings({app:{owners_off:s.target.checked?null:!0}}))}
      </div>
    </div>
    <div class="panel" id="periodos">
      ${this._secHead("sun-moon","Per\xEDodos do dia","Blocos ligados a um per\xEDodo abrem sozinhos a partir desse hor\xE1rio. Hor\xE1rios exatos ficam em cada bloco ou folha.")}
      ${ft.map(s=>d`<div class="row">
          <span class="tile" style=${$t(this._accent(),this._dark)}>${g(s.icon)}</span>
          <div class="grow"><div class="label">${s.label}</div><div class="hint">começa às</div></div>
          ${this._timeSelect(t[s.id],`Come\xE7o da ${s.label}`,n=>this._saveSettings({periods:{[s.id]:n}}))}
        </div>`)}
    </div>
    ${this._renderShortcut()}`}_renderShortcut(){return this._atalho?d`<div class="panel shortcut" id="atalho">
      ${this._secHead("smartphone","Atalho no celular","Um \xEDcone na tela inicial do celular que abre o MemorIA direto.")}
      <ol class="steps">
        <li>No app do Home Assistant: <b>Configurações › Aplicativo complementar › Gerenciar atalhos</b>.</li>
        <li>Em <b>Atalho fixado</b>, escolha o tipo <b>Painel</b> e cole o <b>Caminho</b> abaixo.</li>
      </ol>
      <label class="field">
        <span class="flabel">${g("smartphone","lbl-ic")}Caminho</span>
        <span class="copy-row"
          ><input type="text" id="mm-atalho" readonly .value=${this._atalho} @focus=${t=>t.target.select()} /><button
            type="button"
            class="btn outline"
            @click=${()=>this._copyShortcut()}
          >
            ${g("copy")}Copiar
          </button></span
        >
      </label>
    </div>`:x}async _copyShortcut(){let t=this.renderRoot.querySelector("#mm-atalho");try{await navigator.clipboard.writeText(t.value),this._showToast("Caminho copiado")}catch{t.focus(),t.select(),this._showToast("Toque e segure no texto para copiar")}}_renderInventarioPanel(){let t=this._rooms||{},e=this._roomsOn(),a=this._equipsOn(),i=(t.comodos||[]).length,r=(t.itens||[]).length,s=x;if(e||a){let l=!!this._roomsBusy,c=[e&&i?V(i,"c\xF4modo","c\xF4modos"):"",a&&r?V(r,"equipamento","equipamentos"):""].filter(Boolean).join(" \xB7 "),p=l?"off":c?t.erro?"warn":"ok":"bad",m=l?"Verificando\u2026":c||(t.encontrado?"Nada cadastrado":"InventarIA n\xE3o encontrado"),h=l?"":t.erro||(c?"":t.encontrado?"Cadastre os c\xF4modos e os itens no InventarIA.":"Instale ou atualize o InventarIA neste Home Assistant.");s=d`<div class="sub-op"><div class="sub-box"><div class="ai-state ${p}"><span class="dot"></span><div><b>${m}</b>${h?d`<span>${h}</span>`:x}</div></div>
        <div class="ai-actions"><button class="btn outline" ?disabled=${l} @click=${()=>this._refreshRooms()}>${g("rotate-ccw")}Verificar de novo</button></div></div></div>`}let n=(l,c,p,m,h)=>d`<div class="row switch-row">
      <div class="grow"><div class="label">${g(c,"lbl-ic")}${l}</div><div class="hint" style="white-space:normal">${m}</div></div>
      ${this._switch(p,l,b=>this._toggleInv(h,b.target.checked))}
    </div>`;return d`<div class="panel" id="inventario">
      ${this._secHead("house","InventarIA","Para ligar um bloco a um c\xF4modo ou a um equipamento da casa.")}
      ${n("Usar c\xF4modos","door-open",e,"Cada bloco pode ter c\xF4modos, e Blocos agrupa por c\xF4modo.","rooms_on")}
      ${n("Usar equipamentos","package",a,"Cada bloco pode ser de um equipamento. O InventarIA mostra as anota\xE7\xF5es na ficha dele.","equips_on")}
      ${(e||a)&&(!t.encontrado||t.bens)?n("Usar bens","car",this._app("bens_on",!1)===!0,"Um bloco pode ser de um bem, como a casa ou o carro.","bens_on"):x}
      ${s}
    </div>`}async _toggleInv(t,e){await this._saveSettings({app:{[t]:e?!0:null}}),await this._refreshRooms()}async _refreshRooms(){if(this.api.rooms){this._roomsBusy=!0,this.requestUpdate();try{this._rooms=await this.api.rooms(!0)}catch{}this._roomsBusy=!1,this.requestUpdate()}}_renderCorreriaPanel(){let t=this._app("correria",!1)===!0,e=this._correria&&this._correria.ultimo,a="";if(e&&e.em){let i=new Date(e.em);if(!Number.isNaN(i.getTime())){let r=new Date(this._now),s=Math.round((new Date(r.getFullYear(),r.getMonth(),r.getDate())-new Date(i.getFullYear(),i.getMonth(),i.getDate()))/864e5),n=s===0?"hoje":s===1?"ontem":`em ${String(i.getDate()).padStart(2,"0")}/${String(i.getMonth()+1).padStart(2,"0")}`;a=`${e.cliente||"CorrerIA"} usou ${n} \xE0s ${De(i)}`}}return d`<div class="panel" id="correria">
      ${this._secHead("zap","CorrerIA","O CorrerIA junta os apps da casa no WhatsApp e em qualquer IA com MCP.")}
      <div class="row switch-row">
        <div class="grow"><div class="label">${g("zap","lbl-ic")}Usar com o CorrerIA</div><div class="hint" style="white-space:normal">Pelo WhatsApp ou por uma IA com MCP, a IA lê e muda os seus blocos.</div></div>
        ${this._switch(t,"Usar com o CorrerIA",i=>this._saveSettings({app:{correria:i.target.checked?!0:null}}))}
      </div>
      ${t?d`<div class="sub-op"><div class="sub-box"><div class="ai-state ${a?"ok":"off"} correria-uso"><span class="dot"></span><div>${a?d`<b>${a}</b>`:d`<b>Ainda não usado</b><span>No app CorrerIA, conecte o WhatsApp ou uma IA com MCP.</span>`}</div></div></div></div>`:x}
    </div>`}_renderSensorPanel(){let t=this._app("sensor",!0);return d`<div class="panel" id="sensor">
      ${this._secHead("activity","Sensores no Home Assistant","Para usar em pain\xE9is e automa\xE7\xF5es do Home Assistant.")}
      <div class="row switch-row">
        <div class="grow"><div class="label">${g("activity","lbl-ic")}Criar sensores</div><div class="hint" style="white-space:normal">Os blocos de agora viram sensores no Home Assistant.</div></div>
        ${this._switch(t,"Criar sensores",e=>this._saveSettings({app:{sensor:e.target.checked}}))}
      </div>
      ${t?d`<div class="sub-op"><div class="sub-box sensor-list">
            ${[["sensor.memoria_agora","o bloco e a folha do momento"],...this._aiOn()?[["sensor.memoria_ia_hoje","chamadas de IA hoje, com erros, cota e tokens estimados"]]:[]].map(([e,a])=>d`<div class="sensor-row"><code>${e}</code><span>${a}</span></div>`)}
          </div></div>`:x}
    </div>`}_renderCategories(){let t=this._cats(),e=this._blocks();return d`<section class="page">
      ${this._renderHead("Categorias",null,!0)}
      ${t.length>1?this._buscaCampo("cats","Procurar categoria",!t.some(a=>this._casa("cats",a.name))):x}
      <div class="panel cats-panel">
        ${t.length?d`${Et(t.filter(a=>this._casa("cats",a.name)),a=>a.id,a=>{let i=e.filter(n=>n.category===a.id),r=this._data.blocks.filter(n=>n.archived&&n.category===a.id).length,s=[i.length?`${V(i.length,"bloco","blocos")}: ${i.map(n=>n.name).join(", ")}`:r?"":"Nenhum bloco",r?V(r,"arquivado","arquivados"):""].filter(Boolean).join(" \xB7 ");return d`<button class="row cat-row" style=${$t(tt(a.color)||tt("grafite"),this._dark)} @click=${()=>this._openCategorySheet(a)}>
                    <span class="tile">${g("tag")}</span>
                    <div class="grow"><div class="label">${a.name}</div><div class="hint">${s}</div></div>
                    ${g("chevron-right","chev")}
                  </button>`})}`:d`<div class="empty"><div class="em-icon">${g("tag")}</div><h3>Agrupe os blocos</h3><p>Por exemplo Trabalho, Casa e Estudos. Em Blocos, filtre por categoria.</p></div>`}
        ${t.length?x:d`<div class="btn-row nova-fim"><button class="btn nova nova-cat" @click=${()=>this._openCategorySheet(null)}>${g("plus")}Nova categoria</button></div>`}
      </div>
    </section>`}_renderAbout(){return d`<section class="page">
      ${this._renderHead("Sobre",null,!0)} ${Hi({app:"MemorIA",version:this._version})}
    </section>`}_renderDataPanel(){let t=this._backups,e={csv:"sheet",json:"braces",zip:"archive"},a=(i,r,s,n)=>d`<li>
      <div class="ot"><b>${g(e[i],"lbl-ic")}${r}</b><span>${s}</span></div>
      <a class="btn outline sm" href=${this.api.exportUrl(i)||"#"} download @click=${l=>this._export(i,l)}>${g("download")}${n}</a>
    </li>`;return d`<div id="dados">
      <div class="panel">
        ${this._secHead("download","Exportar")}
        <ul class="opts">
          ${a("csv","Planilha (CSV)","Abre no Excel e no Google Planilhas, com uma folha por linha.","Baixar CSV")}
          ${a("json","Dados completos (JSON)","Todos os campos, para backup ou para outro sistema.","Baixar JSON")}
          ${a("zip","Tudo (ZIP)","Um arquivo de texto por bloco, a planilha e os dados completos.","Baixar ZIP")}
        </ul>
      </div>
      <div class="panel">
        ${this._secHead("archive","Backup na pasta share",d`Cópia completa em <code>share/memoria</code>. Os backups do Home Assistant também incluem o MemorIA.`)}
        <div class="btn-row sec-actions two">
          <button class="btn primary sm" ?disabled=${this._busy==="backup"||t&&t.available===!1} @click=${()=>this._createBackup()}>${g("archive")}${this._busy==="backup"?"Criando\u2026":"Criar backup"}</button>
          <button class="btn outline sm" @click=${()=>this._openBackups()}>${g("archive-restore")}Ver backups</button>
        </div>
        ${t&&t.available===!1?d`<p class="data-note">A pasta share não está disponível para o app.</p>`:x}
      </div>
      <div class="panel">
        ${this._secHead("upload","Importar","Um .zip ou .json exportado pelo MemorIA. Antes, o app guarda uma c\xF3pia do que existe hoje.")}
        <div class="btn-row sec-actions"><button class="btn outline sm" @click=${()=>this._pickImport()}>${g("upload")}Escolher arquivo</button></div>
      </div>
      <div class="panel">
        ${this._secHead("archive-restore","Vers\xF5es anteriores","Uma c\xF3pia a cada 10 minutos de uso e antes de importar, restaurar ou come\xE7ar do zero. Ficam as 60 mais recentes.")}
        <div class="btn-row sec-actions"><button class="btn outline sm" @click=${()=>this._openVersions()}>${g("archive-restore")}Ver versões</button></div>
      </div>
      <div class="panel" id="onde">
        ${this._secHead("database","Onde ficam os dados",d`Os blocos, as folhas e os ajustes em <code>/data/memoria.json</code>, no backup do Home Assistant; as versões anteriores em <code>/data/versoes</code>.`)}
      </div>
      <div class="panel">
        ${this._secHead("trash","Come\xE7ar do zero","Apaga tudo, menos as configura\xE7\xF5es: os blocos e as folhas. Ficam as categorias, os hor\xE1rios e os ajustes. Uma c\xF3pia fica em Vers\xF5es anteriores.")}
        <div class="btn-row sec-actions"><button class="btn danger sm" @click=${()=>this._confirmErase()}>${g("trash")}Apagar tudo</button></div>
      </div>
    </div>`}_renderAiPanel(){let t=this._ai||{},e=t.entities||[],a=this._app("ai_entity",""),i=this._app("ai_photos",""),r=this._aiChecking?"off":t.ready&&t.images?"ok":t.ready?"warn":"bad",s=this._aiChecking?"Verificando\u2026":t.ready&&t.images?"Pronta para ler fotos":t.ready?"S\xF3 l\xEA mensagens":"N\xE3o configurada",n="";t.ready&&(n=`Usando ${t.using.name}${a?"":" (a IA padr\xE3o do Home Assistant)"}.`,t.photos&&(n+=` Para fotos, ${t.photos.name}.`)),t.reason&&(n=`${n} ${t.reason}`.trim());let l=this._aiOn(),c=d`${this._secHead("sparkles","IA","Usa a IA configurada no Home Assistant.")}
      <div class="row switch-row ai-switch">
        <div class="grow"><div class="label">${g("sparkles","lbl-ic")}Usar IA</div><div class="hint" style="white-space:normal">Leitura por IA, Conversar e Falar.</div></div>
        ${this._switch(l,"Usar IA",p=>this._setAiOn(p.target.checked))}
      </div>`;return l?d`<div class="panel" id="leitura-ia">
      ${c}
      <div class="sub-op"><div class="sub-box">
      <div class="ai-state ${r}"><span class="dot"></span><div><b>${s}</b>${n?d`<span>${n}</span>`:x}</div></div>
      ${e.length||a||i?d`<label class="field" style="margin:14px 0 0">
              <span class="flabel">${g("message-circle","lbl-ic")}Para conversar</span>
              <select class="select" aria-label="IA para conversar" @change=${p=>this._chooseAi(p.target.value)}>
                <option value="" ?selected=${!a}>Padrão do Home Assistant</option>
                ${e.map(p=>d`<option value=${p.id} ?selected=${p.id===a}>${p.name}${p.available?"":" (indispon\xEDvel)"}</option>`)}
                ${a&&!e.some(p=>p.id===a)?d`<option value=${a} selected>${a} (não encontrada)</option>`:x}
              </select>
            </label>
            <label class="field" style="margin:14px 0 0">
              <span class="flabel">${g("scan-text","lbl-ic")}Para ler fotos e PDFs</span>
              <select class="select" aria-label="IA para ler fotos e PDFs" @change=${p=>this._chooseAi(p.target.value,"ai_photos")}>
                <option value="" ?selected=${!i}>Igual à de conversar</option>
                ${e.filter(p=>p.images||p.id===i).map(p=>d`<option value=${p.id} ?selected=${p.id===i}>${p.name}${p.available?"":" (indispon\xEDvel)"}</option>`)}
                ${i&&!e.some(p=>p.id===i)?d`<option value=${i} selected>${i} (não encontrada)</option>`:x}
              </select>
            </label>`:x}
      ${t.ready&&t.images?x:d`<div class="steps-box">
            <b>Como configurar</b>
            <ol class="steps">
              <li>No Home Assistant, abra Configurações › Dispositivos e serviços › Adicionar integração.</li>
              <li>Escolha a IA: Anthropic (Claude), OpenAI, Google Gemini ou Ollama (modelo local, de graça). Cole a chave de API quando pedir.</li>
              <li>Na integração, adicione uma tarefa de IA (AI Task). Para ler fotos, use um modelo que entenda imagens.</li>
              <li>Volte aqui e escolha essa IA na lista.</li>
            </ol>
          </div>`}
      </div></div>
      ${""}
      <div class="ai-actions"><button class="btn outline" ?disabled=${this._aiChecking} @click=${()=>this._refreshAi()}>${g("rotate-ccw")}Verificar de novo</button></div>
    </div>`:d`<div class="panel" id="leitura-ia">${c}</div>`}_renderSheet(){if(!this._sheet)return x;let t=x;this._sheet==="block"?t=this._renderBlockSheet():this._sheet==="category"?t=this._renderCategorySheet():this._sheet==="link"?t=this._renderLinkSheet():this._sheet==="chat"?t=this._renderChatSheet():this._sheet==="pagemenu"?t=this._renderPageMenu():this._sheet==="new"?t=this._renderNewSheet():this._sheet==="confirm"?t=this._renderConfirm():this._sheet==="versions"?t=this._renderVersions():this._sheet==="backups"?t=this._renderBackups():this._sheet==="bulk"&&(t=this._renderBulkSheet());let e=this._form||{},a=this._sheet==="block"||this._sheet==="category"?{color:e.color}:this._block(e.target||e.page&&this._page(e.page)&&this._page(e.page).block),i=a?tt(a.color):null,r=i?`--rv-accent:${i.fill};--rv-accent-ink:${this._dark?i.fill:i.ink};--rv-accent-soft:${Ne(i.fill,this._dark?.18:.14)};`:"";return d`
      <div class="scrim ${this._sheet==="chat"?"chat-scrim":""}" @click=${()=>this._sheetBack()}></div>
      <div class="sheet ${this._sheet==="chat"?"sheet-chat":""}" tabindex="-1" role="dialog" aria-modal="true" style=${r} @keydown=${s=>s.key==="Escape"&&this._sheetBack()}>
        <div class="grab"></div>
        ${t}
      </div>
      ${this._renderSair()}
    `}_sheetHead(t,e,a=""){return d`<div class="sheet-head">
      ${e?d`<button class="icon-btn back" @click=${e} aria-label="Voltar">${g("chevron-left")}</button>`:x}
      <h3 class="display">${g(a||zr(t),"sh-ic")}${t}</h3>
      <button class="icon-btn" tabindex="-1" @click=${()=>this._sheetBack()} aria-label="Fechar">${g("x")}</button>
    </div>`}_timeSelect(t,e,a){let i=gt(t)||"",r=Array.from({length:48},(s,n)=>`${le(n>>1)}:${n%2?"30":"00"}`);return i&&!r.includes(i)&&(r.push(i),r.sort()),d`<select class="select time-select" aria-label=${e} @change=${s=>gt(s.target.value)&&a(gt(s.target.value))}>
      ${r.map(s=>d`<option value=${s} ?selected=${s===i}>${s}</option>`)}
    </select>`}_timePicker(t,e="Hor\xE1rio"){let a=s=>s.closest(".add-time-wrap").querySelectorAll("select"),i=s=>{let[n,l]=a(s.currentTarget);n.value="",l.value="",this._tpHour="",window.__selectSheet&&window.__selectSheet.open&&window.__selectSheet.open(n)},r=this._tpHour||"00";if(this._tpTyping===e){let s=n=>{let l=gt(cs(n.value));if(!l){this._showToast("Escreva o hor\xE1rio, como 07:10"),n.focus();return}this._tpTyping="",this.requestUpdate(),t(l)};return d`<span class="add-time-wrap"><span class="tp-digitar">
        <input class="tp-input" type="text" inputmode="numeric" maxlength="5" placeholder="07:10" aria-label="Horário" enterkeyhint="done"
          @input=${n=>n.target.value=cs(n.target.value)}
          @keydown=${n=>{n.key==="Enter"?(n.preventDefault(),s(n.target)):n.key==="Escape"&&(this._tpTyping="",this.requestUpdate())}} />
        <button class="icon-btn tp-ok" aria-label="Pôr o horário" @click=${n=>s(n.currentTarget.parentElement.querySelector("input"))}>${g("check")}</button>
        <button class="icon-btn tp-x" aria-label="Cancelar" @click=${()=>(this._tpTyping="",this.requestUpdate())}>${g("x")}</button>
      </span></span>`}return d`<span class="add-time-wrap"><button class="pick add-time" @click=${i}>${g("plus")}<span>${e}</span></button>
      <select class="tp-box" tabindex="-1" aria-label="Hora" @change=${s=>{if(s.target.value==="digitar"){s.target.value="",this._tpTyping=e,this.requestUpdate(),this.updateComplete.then(()=>{let l=this.renderRoot.querySelector(".tp-input");l&&l.focus()});return}this._tpHour=s.target.value,this.requestUpdate();let n=a(s.target)[1];this.updateComplete.then(()=>window.__selectSheet&&window.__selectSheet.open(n))}}><option value="" hidden selected></option><option value="digitar">Digitar o horário</option>${Array.from({length:24},(s,n)=>d`<option value=${le(n)}>${le(n)}h</option>`)}</select>
      <select class="tp-box" tabindex="-1" aria-label="Minutos" @change=${s=>{let n=gt(`${this._tpHour}:${s.target.value}`),[l,c]=a(s.target);l.value="",c.value="",n&&t(n)}}><option value="" hidden selected></option>${Array.from({length:12},(s,n)=>d`<option value=${le(n*5)}>${r}:${le(n*5)}</option>`)}</select>
    </span>`}_renderBlockSheet(){let t=this._form,e=ut(this._data),a=i=>this._setForm({periods:t.periods.includes(i)?t.periods.filter(r=>r!==i):[...t.periods,i]});return d`
      ${this._sheetHead(t.id?"Ajustes do bloco":"Novo bloco")}
      <label class="field">
        <span class="flabel">${g("pencil","lbl-ic")}Nome</span>
        <input type="text" maxlength="60" .value=${t.name} placeholder="Ex.: Diário, Treino, Trabalho" @input=${i=>this._setForm({name:i.target.value})} @keydown=${i=>i.key==="Enter"&&this._saveBlockSheet()} />
      </label>
      ${this._catsOn()?d`<div class="field">
        <span class="flabel">${g("tag","lbl-ic")}Categoria</span>
        <div class="chip-row grid cat-pick">
          <button class="pick ${!t.category&&t.newCat==null?"on":""}" @click=${()=>this._setForm({category:"",newCat:null})}>${g("x")}<span>Sem categoria</span></button>
          ${this._cats().map(i=>d`<button class="pick list ${t.category===i.id&&t.newCat==null?"on":""}" style=${$t(tt(i.color)||tt("grafite"),this._dark)} @click=${()=>this._setForm({category:i.id,newCat:null})}><span class="dot"></span><span>${B(i.name,22)}</span></button>`)}
          <button class="pick ${t.newCat!=null?"on":""}" @click=${()=>{this._setForm({newCat:t.newCat==null?"":t.newCat}),this.updateComplete.then(()=>{let i=this.renderRoot.querySelector(".new-cat input");i&&i.focus()})}}>${g("plus")}<span>Nova</span></button>
        </div>
        ${t.newCat!=null?d`<label class="new-cat"><input type="text" maxlength="40" .value=${t.newCat} placeholder="Nome da nova categoria" aria-label="Nome da nova categoria" @input=${i=>this._setForm({newCat:i.target.value})} @keydown=${i=>i.key==="Enter"&&this._saveBlockSheet()} /></label>`:x}
      </div>`:x}
      ${this._ownersOn()?this._renderOwnerPick(t):x}
      ${this._renderInvFields(t)}
      <div class="field">
        <span class="flabel">${g("palette","lbl-ic")}Cor da capa</span>
        <div class="swatches">
          ${yt.map(i=>d`<button class="sw ${t.color===i.id?"on":""}" style="--c:${i.fill}" aria-label=${i.label} @click=${()=>this._setForm({color:i.id})}>${t.color===i.id?g("check"):x}</button>`)}
        </div>
      </div>
      <div class="field">
        <span class="flabel">${g("notebook-text","lbl-ic")}Folha</span>
        <div class="papers">
          ${Ao.map(i=>d`<button class="paper-opt ${t.paper===i?"on":""}" @click=${()=>this._setForm({paper:i})}><span class="sw-paper ${i}"></span>${Ar[i]}</button>`)}
        </div>
      </div>
      <div class="field" data-vazio="Nunca">
        <span class="flabel">${g("clock","lbl-ic")}Quando abrir sozinho</span>
        <div class="chip-row grid periods-pick">
          ${ft.map(i=>d`<button class="pick ${t.periods.includes(i.id)?"on":""}" aria-pressed=${t.periods.includes(i.id)?"true":"false"} @click=${()=>a(i.id)}>${g(i.icon)}<span>${i.label}</span><small class="pick-sub">${e[i.id]}</small></button>`)}
        </div>
        <div class="time-list" style="margin-top:10px">
          ${t.times.map(i=>d`<span class="time-chip">${i}<button aria-label="Tirar ${i}" @click=${()=>this._setForm({times:t.times.filter(r=>r!==i)})}>${g("x")}</button></span>`)}
          ${t.times.length<24?this._timePicker(i=>this._setForm({times:[...new Set([...t.times,i])].sort()}),t.times.length?"Outro hor\xE1rio":"Hor\xE1rio exato"):x}
        </div>
      </div>
      ${t.periods.length||t.times.length?this._durPick(t.dur||0,i=>this._setForm({dur:i})):x}
      ${""}
      ${t.id?d`<div class="field block-opts">
            <span class="flabel">${g("sliders-horizontal","lbl-ic")}Opções</span>
            <div class="opt-rows">
              <div class="row">
                <div class="grow">
                  <div class="label">${g("archive","lbl-ic")}Arquivar</div>
                  <div class="hint">Fica em Arquivados, no fim de Blocos, e não abre sozinho. Nada é apagado.</div>
                </div>
                <label class="switch"><input type="checkbox" role="switch" .checked=${!!t.archived} @change=${i=>this._setForm({archived:i.target.checked})} aria-label="Arquivar" /><span class="track"></span></label>
              </div>
            </div>
          </div>`:x}
      <div class="sheet-actions">
        ${t.id?d`<button class="btn danger" @click=${()=>this._confirmDeleteBlock()} aria-label="Apagar bloco">${g("trash")}</button>`:x}
        <button class="btn primary" @click=${()=>this._saveBlockSheet()}>${g(t.id?"check":"plus")}${t.id?"Salvar":"Adicionar"}</button>
      </div>
    `}_renderInvFields(t){let e=this._roomsOn(),a=e||this._equipsOn()?this._invRooms():[],i=this._equipsOn()?this._invItems():[];if(!(e&&a.length)&&!i.length)return x;let r=t.equips||[],s=No({rooms:a,items:i,sel:t.rooms||[],eqs:r,where:t.where||""}),n=e?s.rooms:[],l=s.items,c=(t.rooms||[]).filter(f=>f!==s.bensId),p=(f,v,w)=>d`<button class=${s.now===f?"on":""} aria-pressed=${s.now===f?"true":"false"} @click=${()=>s.now!==f&&this._setForm(Lo(f,{bensId:s.bensId,items:i,eqs:r}))}>${g(v)}<span>${w}</span></button>`,m=s.bensId?d`<div class="field where-field" data-chave="Onde">
          <span class="flabel">${g("map-pin","lbl-ic")}Onde</span>
          <div class="seg where" role="group" aria-label="Nenhum, Casa ou Bens">${p("nenhum","x","Nenhum")}${p("casa","house","Casa")}${p("bens","car","Bens")}</div>
        </div>`:x,h=x;if(n.length){let f=w=>this._setForm({rooms:c.includes(w)?c.filter(E=>E!==w):[...c,w]}),v=n.length>1&&n.every(w=>c.includes(w.id));h=d`<div class="field" data-chave="Cômodo">
        <span class="flabel">${g("door-open","lbl-ic")}${c.length>1?"C\xF4modos":"C\xF4modo"}</span>
        <div class="chip-row grid room-pick">
          <button class="pick ${c.length?"":"on"}" aria-pressed=${c.length?"false":"true"} @click=${()=>this._setForm({rooms:[]})}>${g("x")}<span>Nenhum</span></button>
          ${n.length>1?d`<button class="pick all-rooms ${v?"on":""}" aria-pressed=${v?"true":"false"} @click=${()=>this._setForm({rooms:v?[]:n.map(w=>w.id)})}>${g("house")}<span>Todos</span></button>`:x}
          ${n.map(w=>d`<button class="pick ${c.includes(w.id)?"on":""}" aria-pressed=${c.includes(w.id)?"true":"false"} @click=${()=>f(w.id)}>${g("door-open")}<span>${B(w.nome,22)}</span></button>`)}
        </div>
      </div>`}let b=x;if(l.length){let f=s.bens?s.bensId:c.find(v=>n.some(w=>w.id===v))||null;b=d`<div class="field" data-chave="Equipamento" data-varios=${s.bens?"V\xE1rios bens":"V\xE1rios equipamentos"}>
        <span class="flabel">${g(s.bens?"car":"package","lbl-ic")}${s.bens?r.length>1?"Bens":"Bem":r.length>1?"Equipamentos":"Equipamento"}</span>
        ${Io({lit:{html:d,nothing:x},icon:v=>g(v),items:l,bens:s.bens,room:f,roomName:f&&(a.find(v=>v.id===f)||{}).nome||"",value:r,query:t.eqQ||"",more:!!t.eqMore,adding:!!t.eqAdding,onQuery:v=>this._setForm({eqQ:v,eqMore:!1}),onMore:()=>this._setForm({eqMore:!0}),onPick:v=>this._setForm({equips:[...new Set([...r,v])].slice(0,10),eqQ:"",eqMore:!1,eqAdding:!1}),onRemove:v=>this._setForm({equips:r.filter(w=>w!==v)}),onAdd:()=>this._setForm({eqAdding:!0,eqQ:"",eqMore:!1})})}
      </div>`}return d`${m}${h}${b}`}_renderOwnerPick(t){let e=this._people||[],a=oe(t.owner||"");if(!e.length)return d`<label class="field">
        <span class="flabel">${g("user-round","lbl-ic")}De quem é</span>
        <input type="text" maxlength="80" .value=${t.owner||""} placeholder="Todos" aria-label="De quem é" @input=${r=>this._setForm({owner:r.target.value})} />
      </label>`;let i=a&&!e.some(r=>pt(r,a))?[...e,a]:e;return d`<div class="field">
      <span class="flabel">${g("user-round","lbl-ic")}De quem é</span>
      <div class="chip-row grid owner-pick" role="radiogroup" aria-label="De quem é">
        ${["",...i].map(r=>{let s=r?pt(a,r):!a;return d`<button class="pick ${s?"on":""}" role="radio" aria-checked=${s?"true":"false"} @click=${()=>this._setForm({owner:r})}>${g(r?"user-round":"users")}<span>${r||"Todos"}</span></button>`})}
      </div>
    </div>`}_renderCategorySheet(){let t=this._form;return d`
      ${this._sheetHead(t.id?"Categoria":"Nova categoria")}
      <label class="field">
        <span class="flabel">${g("pencil","lbl-ic")}Nome</span>
        <input type="text" maxlength="40" data-obrigatorio="name" aria-required="true" aria-invalid=${this._falta==="name"?"true":"false"} .value=${t.name} placeholder="Ex.: Trabalho, Casa, Estudos" @input=${e=>this._setForm({name:e.target.value})} @keydown=${e=>e.key==="Enter"&&this._saveCategorySheet()} />
      </label>
      <div class="field">
        <span class="flabel">${g("palette","lbl-ic")}Cor</span>
        <div class="swatches">
          ${yt.map(e=>d`<button class="sw ${t.color===e.id?"on":""}" style="--c:${e.fill}" aria-label=${e.label} @click=${()=>this._setForm({color:e.id})}>${t.color===e.id?g("check"):x}</button>`)}
        </div>
      </div>
      <div class="sheet-actions">
        ${t.id?d`<button class="btn danger" @click=${()=>this._confirmDeleteCategory()} aria-label="Apagar categoria">${g("trash")}</button>`:x}
        <button class="btn primary" ?disabled=${t.busy} @click=${()=>this._saveCategorySheet()}>${g(t.id?"check":"plus")}${t.id?"Salvar":"Adicionar"}</button>
      </div>
    `}_renderPageMenu(){let t=this._page(this._form.page);if(!t)return this._sheetHead("Folha");let e=this._pagesOf(t.block),a=e.indexOf(t),i=this._block(t.block),r=i&&i.archived?[...this._blocks(),i]:this._blocks(),s=this._form,n=s.times||[],l=c=>[...new Set(c.map(gt).filter(Boolean))].sort();return d`
      ${this._sheetHead(`Folha ${a+1} de ${e.length}`)}
      <div class="field">
        <span class="flabel">${g("clock","lbl-ic")}Mostrar esta folha às…</span>
        <div class="time-list">
          ${n.map(c=>d`<span class="time-chip">${c}<button aria-label="Tirar ${c}" @click=${()=>this._setForm({times:n.filter(p=>p!==c)})}>${g("x")}</button></span>`)}
          ${this._timePicker(c=>this._setForm({times:l([...n,c])}),n.length?"Outro hor\xE1rio":"Escolher hor\xE1rio")}
        </div>
      </div>
      ${n.length?this._durPick(s.dur||0,c=>this._setForm({dur:c})):x}
      ${r.length>1?d`<div class="field">
            <span class="flabel">${g("notebook","lbl-ic")}Bloco</span>
            <div class="chip-row grid block-pick">
              ${r.map(c=>d`<button class="pick list ${s.block===c.id?"on":""}" style=${this._cv(c)} @click=${()=>this._setForm({block:c.id})}><span class="dot"></span><span>${B(c.name,22)}</span></button>`)}
            </div>
          </div>`:x}
      <div class="field page-opts" data-vazio="Adicionar link, Copiar texto">
        <span class="flabel">${g("sliders-horizontal","lbl-ic")}Opções</span>
        <div class="opt-rows">
          <button class="menu-row" @click=${()=>this._openLinkSheet(t.id)}>${g("link")}Adicionar link</button>
          <button class="menu-row" @click=${()=>this._copyPage(t.id)}>${g("copy")}Copiar texto</button>
        </div>
      </div>
      ${""}
      <div class="sheet-actions">
        <button class="btn danger" @click=${()=>this._confirmDeletePage(t.id)} aria-label="Apagar folha" title="Apagar folha">${g("trash")}</button>
        <button class="btn primary" @click=${()=>this._savePageMenu()}>${g("check")}Salvar</button>
      </div>
    `}_renderNewSheet(){let t=this._form,e=this._aiEff(),a=this._blocks(),i=this._block(t.target),r=()=>{if(history.state&&history.state.rvStep&&this._passo)return history.go(history.state.rvOver?-2:-1);this._importToken=0,this._setForm({step:"pick",error:null,note:null})},s=t.error?d`<div class="imp-error">${g("circle-alert")}<span>${t.error}</span></div>`:x,n=t.images&&t.images.length?d`<div class="thumbs">${t.images.map(p=>p.pdf?d`<span class="thumb-pdf" title=${p.nome||"PDF"}>${g("file-text")}</span>`:d`<img src=${p.url} alt="" />`)}</div>`:x,l=d`<div class="new-strip">
      <button class="main" @click=${()=>this._write()}>${g("pen-line")}<span>Escrever${i&&a.length<=1?` em ${B(i.name,20)}`:""}</span></button>
    </div>`,c=(p=x)=>a.length>1?d`<div class="field">
            <span class="flabel">${g("notebook","lbl-ic")}No bloco</span>
            <div class="chip-row grid block-pick">
              ${a.map(m=>d`<button class="pick list ${t.target===m.id?"on":""}" style=${this._cv(m)} @click=${()=>this._setForm({target:m.id})}><span class="dot"></span><span>${B(m.name,22)}</span></button>`)}
            </div>
            ${p}
          </div>`:p;if(t.step==="text")return d`
        ${this._sheetHead("Colar mensagem",r)}
        <label class="field">
          <span class="flabel">${g("message-square-text","lbl-ic")}Mensagem</span>
          <textarea rows="7" .value=${t.text} placeholder="Cole aqui a mensagem do WhatsApp, e-mail ou anotação…" @input=${p=>this._setForm({text:p.target.value,error:null})}></textarea>
        </label>
        ${s} ${c()}
        <div class="sheet-actions ${e.ready?"tri":""}">
          <button class="btn outline" @click=${()=>this._pasteClipboard()}>${g("clipboard-paste")}Colar</button>
          ${e.ready?d`<button class="btn outline" ?disabled=${!(t.text||"").trim()} @click=${()=>this._readText(!1)}>${g("notebook-text")}Como está</button>`:x}
          <button class="btn primary" ?disabled=${!(t.text||"").trim()} @click=${()=>this._readText(!0)}>${e.ready?d`${g("sparkles")}Organizar`:d`${g("plus")}Adicionar`}</button>
        </div>
        ${e.ready||e.off?x:d`<p class="sheet-note">Sem IA configurada: a mensagem vira uma folha do jeito que está.</p>`}
      `;if(t.step==="voice")return this._renderVoiceStep(this._sheetHead("Falar",()=>(this._stopVoice(),r())));if(t.step==="escrever")return d`
        ${this._sheetHead("Escrever",r,"pen-line")}
        <textarea class="review-text" .value=${t.result||""} aria-label="Texto da folha" placeholder="Escreva a folha…" @input=${p=>this._setForm({result:p.target.value})}></textarea>
        ${c()}
        <div class="sheet-actions">
          <button class="btn primary" ?disabled=${!(t.result||"").trim()||t.busy} @click=${()=>this._createFromText(t.result)}>${g("plus")}Adicionar${i?` em ${B(i.name,18)}`:""}</button>
        </div>
      `;if(t.step==="loading")return d`
        ${this._sheetHead("Lendo\u2026")}
        ${n}
        <div class="imp-loading"><span class="spin">${g("loader-circle")}</span><span>${t.loadingText||"Lendo\u2026"}</span></div>
        <div class="sheet-actions">
          <button class="btn outline" @click=${()=>{this._importToken=0,this._setForm({step:t.prevStep||"pick"})}}>${g("x")}Cancelar</button>
        </div>
      `;if(t.step==="review"){let p=t.provider==="local"?"texto original":t.provider?`lido por ${t.provider}`:"";return d`
        ${this._sheetHead("Revisar folha",r)}
        ${n}
        ${p?d`<p class="sheet-note top">${p[0].toUpperCase()}${p.slice(1)}.</p>`:x}
        ${t.heard?d`<div class="heard">${g("mic")}<span>${t.heard}</span></div>`:x}
        ${t.note?d`<div class="imp-error soft">${g("sparkles")}<span>${t.note}</span></div>`:x}
        <textarea class="review-text" .value=${t.result} aria-label="Texto da folha" @input=${m=>this._setForm({result:m.target.value})}></textarea>
        ${e.images?d`<div class="extra-row chip-row grid two">
              <button class="pick" @click=${()=>this._pickFiles("photos")}>${g("images")}<span>Mais fotos</span></button>
              <button class="pick" @click=${()=>this._openCamera()}>${g("scan-text")}<span>Digitalizar mais</span></button>
            </div>`:x}
        ${c()}
        <div class="sheet-actions">
          <button class="btn primary" ?disabled=${!(t.result||"").trim()} @click=${()=>this._createFromText(t.result)}>${g("plus")}Adicionar${i?` em ${B(i.name,18)}`:""}</button>
        </div>
      `}return d`
      ${this._sheetHead("Nova folha")}
      ${c(l)}
      <div class="imp-options">
        ${e.ready&&this._voice&&this._voice.ready?d`<button class="imp-opt" @click=${()=>(this._passoEntra(),this._setForm({step:"voice",error:null,heard:""}),this.updateComplete.then(()=>this._startVoice()))}>
              <span class="imp-ic">${g("mic")}</span>
              <span class="imp-tx"><b>Falar</b><small>Diga a anotação; a IA organiza</small></span>
              ${g("chevron-right")}
            </button>`:x}
        <button class="imp-opt" @click=${()=>(this._passoEntra(),this._setForm({step:"text",error:null}),this._focusSheetText())}>
          <span class="imp-ic">${g("message-square-text")}</span>
          <span class="imp-tx"><b>Colar mensagem</b><small>WhatsApp, e-mail, anotação</small></span>
          ${g("chevron-right")}
        </button>
        ${e.off?x:d`<button class="imp-opt" ?disabled=${!e.images} @click=${()=>this._pickFiles("photos")}>
                <span class="imp-ic">${g("images")}</span>
                <span class="imp-tx"><b>Escolher fotos ou PDF</b><small>Prints, fotos da galeria ou um PDF</small></span>
                ${g("chevron-right")}
              </button>
              <button class="imp-opt" ?disabled=${!e.images} @click=${()=>this._openCamera()}>
                <span class="imp-ic">${g("scan-text")}</span>
                <span class="imp-tx"><b>Digitalizar com IA</b><small>Fotografe uma anotação em papel</small></span>
                ${g("chevron-right")}
              </button>`}
      </div>
      ${!e.images&&!e.off?d`<div class="imp-error soft">${g("sparkles")}<span>${e.reason||"Para ler fotos, o Home Assistant precisa de uma integra\xE7\xE3o de IA com tarefa de IA que entenda imagens."}
            <button class="text-btn inline" @click=${()=>this._openAiSettings()}>${g("sparkles")}Ver IA</button></span></div>`:x}
      ${s}
    `}async _openBackups(){this._openSheet("backups",{}),await this._loadBackups(),this._sheet==="backups"&&this.requestUpdate()}_renderBackups(){let t=this._backups,e=a=>a>1048576?`${(a/1048576).toFixed(1).replace(".",",")} MB`:`${Math.max(1,Math.round(a/1024))} KB`;return d`
      ${this._sheetHead("Backups")}
      ${t?t.available===!1?d`<div class="imp-error">${g("circle-alert")}<span>A pasta share não está disponível para o app.</span></div>`:!t.backups||!t.backups.length?d`<p class="sheet-note top">Ainda não há backups.</p>`:d`<div class="data-list">
                ${t.backups.slice(0,10).map(a=>d`<div class="data-item"><div><b>${this._dateTime(a.date)}</b><span title=${a.name}>${e(a.size)} · ${a.name}</span></div>
                    <button class="btn outline sm" @click=${()=>this._confirmRestoreBackup(a)}>${g("archive-restore")}Restaurar</button></div>`)}
              </div>`:d`<div class="imp-loading"><span class="spin">${g("loader-circle")}</span><span>Carregando…</span></div>`}
    `}_renderVersions(){let t=this._form,e={"antes-de-importar":"antes de importar","antes-de-restaurar":"antes de restaurar","antes-de-apagar":"antes de apagar tudo"};return d`
      ${this._sheetHead("Vers\xF5es anteriores")}
      ${t.error?d`<div class="imp-error">${g("circle-alert")}<span>${t.error}</span></div>`:t.list==null?d`<div class="imp-loading"><span class="spin">${g("loader-circle")}</span><span>Carregando…</span></div>`:t.list.length?d`<div class="data-list">
                ${t.list.map(a=>d`<div class="data-item"><div><b>${this._dateTime(a.when)}</b><span>${V(a.blocks,"bloco","blocos")} · ${V(a.pages,"folha","folhas")} · ${e[a.reason]||"autom\xE1tica"}</span></div>
                    <button class="btn outline sm" @click=${()=>this._confirmRestoreVersion(a)}>${g("archive-restore")}Restaurar</button></div>`)}
              </div>`:d`<p class="sheet-note top">Ainda não há versões anteriores. Elas aparecem depois das primeiras alterações.</p>`}
    `}_renderConfirm(){let t=this._form,e=t.icon||Fr(t.label);return d`
      <div class="sheet-head"><h3 class="display">${g(e,"sh-ic")}${t.title}</h3></div>
      <p class="confirm-text">${t.text}</p>
      <div class="sheet-actions">
        <button class="btn outline" @click=${()=>this._sheetBack()}>${g("x")}Cancelar</button>
        <button class="btn ${t.danger||/^Apagar/.test(t.label)?"danger":"primary"}" @click=${()=>t.run()}>${g(e)}${t.label}</button>
      </div>
    `}_renderCamera(){let t=this._cam;if(!t)return x;let e=t.shots.length;return d`
      <div class="cam" role="dialog" aria-label="Digitalizar com IA">
        <video playsinline muted autoplay></video>
        ${t.flash?d`<div class="cam-flash" .key=${t.flash}></div>`:x}
        <div class="cam-top">
          <button class="cam-btn" aria-label="Fechar" @click=${()=>this._closeCamera()}>${g("x")}</button>
          <span class="cam-title">${t.chat?"Tirar foto":"Digitalizar com IA"}</span>
          ${t.torchOk?d`<button class="cam-btn ${t.torch?"on":""}" aria-label="Lanterna" @click=${()=>this._toggleTorch()}>${g("zap")}</button>`:d`<span class="cam-btn ghost"></span>`}
        </div>
        ${t.status==="error"?d`<div class="cam-msg">
              ${g("camera")}
              <p>${t.error}</p>
              <button class="btn primary" @click=${()=>this._cameraFallback()}>${g("images")}Escolher foto</button>
            </div>`:d`<div class="cam-frame"><i></i><i></i><i></i><i></i></div>
              <p class="cam-hint">${t.status==="starting"?"Abrindo a c\xE2mera\u2026":e?`${V(e,"p\xE1gina","p\xE1ginas")}. Fotografe outra ou toque em Pronto.`:"Enquadre a anota\xE7\xE3o e toque no bot\xE3o"}</p>`}
        <div class="cam-bottom">
          <div class="cam-shots">${t.shots.slice(-3).map(a=>d`<img src=${a.url} alt="" />`)}${e>3?d`<span>+${e-3}</span>`:x}</div>
          <button class="cam-shutter" aria-label="Fotografar" ?disabled=${t.status!=="live"||e>=6} @click=${()=>this._shoot()}><span></span></button>
          <button class="cam-done" ?disabled=${!e} @click=${()=>this._useShots()}>${g("check")}Pronto${e?` (${e})`:""}</button>
        </div>
      </div>
    `}_renderToast(){if(!this._toast)return x;let t=this._toast;return d`<div class="toast ${this._sheet?"has-sheet":""}" role="status">
      <span>${t.text}</span>
      ${t.action?d`<button @click=${()=>{this._toast=null,t.action.run()}}>${g(t.action.icon||(t.action.label==="Desfazer"?"rotate-ccw":"chevron-right"))}${t.action.label}</button>`:x}
    </div>`}};customElements.get("memoria-app")||customElements.define("memoria-app",za);Fa();var ps=jo(location.search);ps&&Bo(window);var jr=document.getElementById("app"),Ue=document.createElement("memoria-app");Ue.janela=ps;Ue.env=Wo();Ue.api=new He;jr.replaceChildren(Ue);})();
