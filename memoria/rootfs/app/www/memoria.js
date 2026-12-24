/* MemorIA · Lit (BSD-3), Lucide icons (ISC), Barlow, Barlow Condensed & Caveat (OFL) */
window.litDisableBundleWarning=true;
(()=>{(()=>{if(typeof window>"u"||window.__selectSheet)return;let i=window.__selectSheet={theme:null,icon:null,isOpen:()=>!!e},e=null,t=8,a=0,o=null,r=`
select:not([multiple]){pointer-events:none}
.ss-wrap{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:flex-end;justify-content:center;font-family:var(--ss-font);-webkit-tap-highlight-color:transparent}
dialog.ss-wrap{width:auto;height:auto;max-width:none;max-height:none;margin:0;padding:0;border:0;background:transparent;color:inherit;overflow:visible}
dialog.ss-wrap:modal{overscroll-behavior:contain}
dialog.ss-wrap::backdrop{background:transparent;overflow:hidden;overscroll-behavior:contain}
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
.ss-group{font-size:14px;font-weight:500;line-height:1.3;color:var(--ss-mut);padding:12px 12px 4px}
.ss-opt{display:flex;align-items:center;gap:12px;width:100%;min-height:50px;padding:10px 12px;border:0;border-radius:14px;background:transparent;color:inherit;font:inherit;font-size:16px;line-height:1.3;text-align:left;cursor:pointer}
.ss-opt span{flex:1;min-width:0;overflow-wrap:anywhere}
.ss-opt .ss-foto{flex:none;width:40px;height:40px;border-radius:6px;object-fit:cover;background:var(--ss-soft)}
.ss-opt:focus-visible{outline:none}
html[data-foco="teclado"] .ss-opt:focus-visible{background:var(--ss-soft2)}
html:not([data-foco="teclado"]) .ss-wrap :focus-visible{outline:none}
.ss-opt.on{background:var(--ss-soft);font-weight:600}
.ss-opt.on svg{color:var(--ss-a)}
.ss-opt:not(.on) svg{visibility:hidden}
.ss-opt:disabled{opacity:.45;cursor:default}
@media (min-width:700px){.ss-wrap{align-items:center}.ss-sheet{max-width:440px;border-radius:28px;transform:translateY(16px) scale(.98);opacity:0;transition:transform .16s,opacity .16s}.ss-wrap.in .ss-sheet{opacity:1}.ss-grab{display:none}.ss-head{padding-top:14px}}
@media (prefers-reduced-motion:reduce){.ss-back,.ss-sheet{transition:none}}
@media (forced-colors:active){.ss-sheet{border:1px solid CanvasText}.ss-opt.on,.ss-opt:focus-visible{outline:2px solid Highlight}}
`,s='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>',n='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',l='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg>',c='<svg class="ss-lupa" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',p=M=>String(M||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/\s+/g," ").trim(),h=()=>{if(document.getElementById("ss-css"))return;let M=document.createElement("style");M.id="ss-css",M.textContent=r,(document.head||document.documentElement).appendChild(M)};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",h):h();let u=M=>M.parentNode&&M.parentNode.host&&M.parentNode.nodeType===11?M.parentNode.host:M.parentNode||(M.host?M.host:null),v=M=>{let N=/rgba?\(([^)]+)\)/.exec(M||"");if(!N)return null;let F=N[1].split(/[ ,/]+/).filter(Boolean).map(Number);return{r:F[0],g:F[1],b:F[2],a:F.length>3?F[3]:1}},_=({r:M,g:N,b:F})=>(.2126*M+.7152*N+.0722*F)/255,x=(M,N)=>{let F=v(M)||(/^#([0-9a-f]{6})$/i.test(M)?{r:parseInt(M.slice(1,3),16),g:parseInt(M.slice(3,5),16),b:parseInt(M.slice(5,7),16)}:{r:100,g:160,b:240});return`rgba(${F.r},${F.g},${F.b},${N})`};function $(M){let N=getComputedStyle(M),F=ee=>{for(let j of ee){let L=N.getPropertyValue(j).trim();if(L)return L}return""},Y=null;for(let ee=M;ee&&ee.nodeType===1;ee=u(ee)){let j=v(getComputedStyle(ee).backgroundColor);if(j&&j.a>.5){Y=_(j)<.45;break}}Y===null&&(Y=!!(window.matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches));let q=i.theme&&i.theme()||{};Y=q.dark??Y;let w=q.accent||F(["--rv-accent","--a","--accent","--cor"])||"#64b5f6",V=q.accent||F(["--rv-accent-ink","--a-text","--accent-text"])||w,ae=q.bg||F(["--rv-surface","--surface","--card"]),ie=q.fg||F(["--rv-text","--text","--fg","--ink"]),ne=q.muted||F(["--rv-muted","--muted","--mut"]);return{"--ss-bg":ae||(Y?"#1b2229":"#ffffff"),"--ss-fg":ie||(Y?"#e8edf3":"#141a22"),"--ss-mut":ne||(Y?"#9aa6b4":"#5b6573"),"--ss-line2":Y?"rgba(255,255,255,.18)":"rgba(0,0,0,.14)","--ss-a":V,"--ss-soft":x(w,Y?.22:.16),"--ss-soft2":Y?"rgba(255,255,255,.06)":"rgba(0,0,0,.05)","--ss-scrim":F(["--rv-scrim","--scrim"])||"rgba(0,0,0,.45)","--ss-font":N.fontFamily||"system-ui, sans-serif"}}function S(M){let N=M.getAttribute("aria-label");if(N)return N;let F=M.getRootNode(),Y=M.getAttribute("aria-labelledby");if(Y&&F.getElementById){let w=Y.split(/\s+/).map(V=>(F.getElementById(V)||{}).textContent||"").join(" ").trim();if(w)return w}if(M.id&&F.querySelector){let w=F.querySelector(`label[for="${CSS.escape(M.id)}"]`);if(w)return w.textContent.trim()}let q=M.closest("label, .field");if(q){let w=q.querySelector(".flabel, .label, legend, b, span");if(w&&!w.contains(M))return w.textContent.trim()}return""}function R(M){try{let w=i.icon&&i.icon(M);if(w)return w}catch{}let N=M.getRootNode(),F=[],Y=M.getAttribute("aria-labelledby");Y&&N.getElementById&&Y.split(/\s+/).forEach(w=>F.push(N.getElementById(w))),M.id&&N.querySelector&&F.push(N.querySelector(`label[for="${CSS.escape(M.id)}"]`));let q=M.closest("label, .field, .campo");q&&F.push(q.querySelector("label, .lbl, .flabel, .label, legend, b, span"));for(let w of F){let V=w&&!w.contains(M)&&w.querySelector("svg");if(V)return V.outerHTML}return l}function H(M){let N=M.closest?M.closest("dialog"):null;if(!N||!N.open)return!1;try{return N.matches(":modal")}catch{return!0}}function y(M){if(e||!M||M.disabled||M.multiple)return;let N=H(M),F=document.createElement(N?"dialog":"div");F.className="ss-wrap";for(let[L,g]of Object.entries($(M)))F.style.setProperty(L,g);let Y=S(M),q=document.createElement("div");q.className="ss-sheet",q.setAttribute("role","dialog"),q.setAttribute("aria-modal","true"),Y&&q.setAttribute("aria-label",Y),q.innerHTML=`<div class="ss-grab"></div><div class="ss-head"><span class="ss-ic" aria-hidden="true">${R(M)}</span><b></b><button type="button" class="ss-x" tabindex="-1" aria-label="Fechar">${s}</button></div><div class="ss-list" role="listbox"></div>`,q.querySelector(".ss-head b").textContent=Y;let w=q.querySelector(".ss-list"),V=null,ae="",ie=L=>{let g=document.createElement("button");if(g.type="button",g.className=`ss-opt${L.selected?" on":""}`,g.setAttribute("role","option"),g.setAttribute("aria-selected",L.selected?"true":"false"),g.disabled=L.disabled,g.innerHTML=`<span></span>${n}`,g.firstChild.textContent=L.label||L.textContent,L.dataset&&L.dataset.foto){let k=document.createElement("img");Object.assign(k,{className:"ss-foto",alt:"",width:40,height:40,loading:"lazy",decoding:"async"}),k.addEventListener("error",()=>k.remove()),k.src=L.dataset.foto,g.prepend(k)}g.dataset.ssTexto=p(`${g.firstChild.textContent} ${ae}`),g.addEventListener("click",()=>I(L.value)),L.selected&&(V=g),w.appendChild(g)};for(let L of M.children)if(L.tagName==="OPTGROUP"){let g=document.createElement("div");g.className="ss-group",g.textContent=L.label,w.appendChild(g),ae=L.label||"";for(let k of L.children)k.tagName==="OPTION"&&!k.hidden&&ie(k);ae=""}else L.tagName==="OPTION"&&!L.hidden&&ie(L);let ne=[...w.querySelectorAll(".ss-opt")],ee=null;if(ne.length>=t){let L=document.createElement("div");L.className="ss-busca";let g=(Y?`Procurar em ${Y}`:"Procurar").replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;");L.innerHTML=`${c}<input type="search" placeholder="Procurar" aria-label="${g}" autocomplete="off" spellcheck="false" enterkeyhint="search"><button type="button" class="ss-limpa" tabindex="-1" aria-label="Limpar a busca" hidden>${s}</button>`,ee=L.querySelector("input");let k=L.querySelector(".ss-limpa"),A=document.createElement("p");A.className="ss-nada",A.setAttribute("role","status"),A.textContent="Nada com esse nome. Tente outra palavra.",A.hidden=!0;let z=()=>{let D=p(ee.value),U=D?D.split(" "):[],oe=!1;for(let W of ne){let ce=U.every(de=>W.dataset.ssTexto.includes(de));W.hidden=!ce,ce&&(oe=!0)}for(let W of w.querySelectorAll(".ss-group")){let ce=W.nextElementSibling,de=!1;for(;ce&&!ce.classList.contains("ss-group");ce=ce.nextElementSibling)ce.hidden||(de=!0);W.hidden=!de}A.hidden=oe,k.hidden=!ee.value,w.scrollTop=0};ee.addEventListener("input",z),ee.addEventListener("keydown",D=>{if(D.key==="Enter"&&!D.isComposing&&D.keyCode!==229){D.preventDefault();let U=ne.find(oe=>!oe.hidden&&!oe.disabled);U&&ee.value.trim()&&U.click()}}),k.addEventListener("mousedown",D=>D.preventDefault()),k.addEventListener("click",()=>{ee.value="",z(),matchMedia("(hover: hover) and (pointer: fine)").matches&&ee.focus({preventScroll:!0})}),q.insertBefore(L,w),L.after(A),w.setAttribute("aria-label",Y||"Op\xE7\xF5es")}let j=document.createElement("div");if(j.className="ss-back",F.append(j,q),document.body.appendChild(F),e={sel:M,wrap:F,pending:null,closing:!1},N){F.setAttribute("closedby","any");try{F.showModal()}catch{}F.addEventListener("cancel",L=>{L.preventDefault(),O()})}j.addEventListener("click",()=>O()),q.querySelector(".ss-x").addEventListener("click",()=>O()),F.addEventListener("keydown",L=>{if(L.key==="Escape")L.preventDefault(),L.stopPropagation(),O();else if(L.key==="ArrowDown"||L.key==="ArrowUp"){let g=[...w.querySelectorAll(".ss-opt:not(:disabled):not([hidden])")],k=g.indexOf(document.activeElement);if(ee&&L.key==="ArrowUp"&&k<=0&&document.activeElement!==ee){L.preventDefault(),ee.focus();return}let A=document.activeElement===ee?L.key==="ArrowDown"?g[0]:null:g[Math.max(0,Math.min(g.length-1,k+(L.key==="ArrowDown"?1:-1)))];A&&(L.preventDefault(),A.focus())}else ee&&document.activeElement!==ee&&L.key.length===1&&L.key!==" "&&!L.ctrlKey&&!L.metaKey&&!L.altKey&&ee.focus({preventScroll:!0})});try{history.pushState(history.state,"")}catch{}requestAnimationFrame(()=>{ee&&(q.style.height=`${q.offsetHeight}px`),F.classList.add("in"),V?(V.scrollIntoView({block:"center"}),V.focus({preventScroll:!0})):q.querySelector(".ss-x").focus({preventScroll:!0})})}function O(M=null){if(!e||e.closing)return;e.closing=!0,e.pending=M;let N=e,F=()=>{if(e!==N)return;e=null,N.wrap.open&&N.wrap.close(),N.wrap.classList.remove("in"),N.wrap.classList.add("out"),setTimeout(()=>N.wrap.remove(),220);let Y=N.sel;N.pending!==null&&Y.value!==N.pending&&(Y.value=N.pending,Y.dispatchEvent(new Event("input",{bubbles:!0,composed:!0})),Y.dispatchEvent(new Event("change",{bubbles:!0,composed:!0})));try{Y.focus({preventScroll:!0})}catch{}};if(N.finish=F,N.byBack)return F();history.back(),setTimeout(F,400)}let I=M=>O(M);window.addEventListener("popstate",M=>{if(e){if(M.stopImmediatePropagation(),e.closing)return e.finish&&e.finish();e.byBack=!0,O()}});function K(M){let N=M.composedPath?M.composedPath():[M.target],F=N[0];if(F&&F.tagName==="SELECT")return F;if(typeof M.clientX!="number")return null;for(let Y of N.slice(0,6)){if(!Y||Y.nodeType!==1||Y===document.body||Y===document.documentElement)break;for(let q of Y.querySelectorAll("select")){if(q.disabled||q.multiple)continue;let w=q.getBoundingClientRect();if(w.width&&M.clientX>=w.left&&M.clientX<=w.right&&M.clientY>=w.top&&M.clientY<=w.bottom&&X(q,M.clientX,M.clientY))return q}}return null}function X(M,N,F){let Y=M.style.getPropertyValue("pointer-events");M.style.setProperty("pointer-events","auto","important");let q=null;try{let w=M.getRootNode();q=(w.elementFromPoint?w:document).elementFromPoint(N,F)}catch{}return Y?M.style.setProperty("pointer-events",Y):M.style.removeProperty("pointer-events"),q===M}let Z=M=>{let N=M.composedPath?M.composedPath()[0]:M.target;return N&&N.tagName==="SELECT"&&!N.disabled&&!N.multiple?N:null};window.addEventListener("touchstart",M=>{let N=M.touches[0];o=N?{x:N.clientX,y:N.clientY}:null},{capture:!0,passive:!0}),window.addEventListener("touchend",M=>{let N=Z(M);if(!N||e)return;let F=M.changedTouches[0];o&&F&&Math.hypot(F.clientX-o.x,F.clientY-o.y)>10||(M.preventDefault(),a=Date.now(),y(N))},{capture:!0,passive:!1}),window.addEventListener("mousedown",M=>{Z(M)&&M.preventDefault()},!0),window.addEventListener("click",M=>{if(e)return;let N=K(M);N&&(M.preventDefault(),M.stopPropagation(),Date.now()-a>600&&y(N))},!0),window.addEventListener("keydown",M=>{let N=Z(M);!N||e||(M.key==="Enter"||M.key===" "||M.key==="F4"||M.altKey&&(M.key==="ArrowDown"||M.key==="ArrowUp"))&&(M.preventDefault(),y(N))},!0),i.open=y,i.close=()=>O()})();(function(){if(window.__haTema)return;var i={light:{bg:"#fafafa",card:"#ffffff"},dark:{bg:"#111111",card:"#1c1c1c"}},e={cores:{light:i.light,dark:i.dark},doHA:null,aplicar:s};window.__haTema=e;function t(){var u=[];try{window.parent&&window.parent!==window&&u.push(window.parent)}catch{}try{window.top&&window.top!==window&&u.indexOf(window.top)<0&&u.push(window.top)}catch{}for(var v=0;v<u.length;v++)try{var _=u[v].document,x=_&&_.querySelector("home-assistant");if(x)return{win:u[v],doc:_,el:x}}catch{}return null}function a(u){var v=document.createElement("canvas").getContext("2d");if(!v)return!1;v.fillStyle="#000",v.fillStyle=u;var _=/^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})/i.exec(v.fillStyle),x=_?[parseInt(_[1],16),parseInt(_[2],16),parseInt(_[3],16)]:(v.fillStyle.match(/\d+(\.\d+)?/g)||[0,0,0]).map(Number);return(.2126*x[0]+.7152*x[1]+.0722*x[2])/255<.5}function o(u,v){try{var _=document.createElement("canvas");_.width=_.height=1;var x=_.getContext("2d");if(!x)return u;x.fillStyle="#010203",x.fillStyle=u;var $=String(x.fillStyle);if($.charAt(0)==="#"||$==="#010203"||!/^rgba?\(/.test($))return u;x.fillStyle=v,x.fillRect(0,0,1,1),x.fillStyle=u,x.fillRect(0,0,1,1);var S=x.getImageData(0,0,1,1).data;return"#"+[S[0],S[1],S[2]].map(function(R){return(R<16?"0":"")+R.toString(16)}).join("")}catch{return u}}function r(){var u=t();if(!u)return null;try{var v=u.win.getComputedStyle(u.doc.documentElement),_=v.getPropertyValue("--primary-background-color").trim(),x=v.getPropertyValue("--ha-card-background").trim()||v.getPropertyValue("--card-background-color").trim();if(!_)return null;var $=u.el.hass&&u.el.hass.themes,S=$&&typeof $.darkMode=="boolean"?$.darkMode:a(_),R=i[S?"dark":"light"];return _=o(_,R.bg),{modo:S?"dark":"light",bg:_,card:x?o(x,_):R.card}}catch{return null}}function s(){var u=r(),v=document.documentElement.style;e.doHA=u?u.modo:null,["light","dark"].forEach(function(_){var x=u&&u.modo===_?{bg:u.bg,card:u.card}:i[_];e.cores[_]=x,v.getPropertyValue("--ha-bg-"+_)!==x.bg&&v.setProperty("--ha-bg-"+_,x.bg),v.getPropertyValue("--ha-card-"+_)!==x.card&&v.setProperty("--ha-card-"+_,x.card)}),p()}var n=null,l=0;function c(){l||(l=setTimeout(function(){l=0,s()},60))}function p(){var u=t();if(!(!u||n===u.doc.documentElement||typeof MutationObserver!="function"))try{new MutationObserver(c).observe(u.doc.documentElement,{attributes:!0,attributeFilter:["style","class"]}),n=u.doc.documentElement}catch{}}s();try{var h=window.matchMedia&&matchMedia("(prefers-color-scheme: dark)");h&&h.addEventListener&&h.addEventListener("change",c)}catch{}document.addEventListener("visibilitychange",function(){document.hidden||c()}),setTimeout(s,400),setTimeout(s,2e3)})();function Zo(i=window){if(!i||i.__tecladoCalmo)return;i.__tecladoCalmo=!0;let e=i.matchMedia&&i.matchMedia("(hover: none) and (pointer: coarse)"),t=i.HTMLElement&&i.HTMLElement.prototype;if(e&&e.matches&&t&&t.focus){let s=null,n=0,l=null,c=0,p=x=>!x||!x.tagName||x.disabled||x.readOnly?!1:x.isContentEditable||x.tagName==="TEXTAREA"?!0:x.tagName==="INPUT"&&/^(text|search|email|number|tel|url|password|)$/.test((x.getAttribute("type")||"").toLowerCase()),h=x=>x.composedPath&&x.composedPath()[0]||x.target,u=()=>!!s||Date.now()-n<1e3,v=x=>{if(!l||Date.now()-c>1500)return!1;if(l===x||x.contains&&x.contains(l))return!0;let $=l.closest&&l.closest("label");return!!($&&($.contains(x)||$.htmlFor&&$.htmlFor===x.id))||!!(l.closest&&l.closest("[data-escrever]"))};i.addEventListener("pointerdown",x=>{l=h(x),c=Date.now()},!0),i.addEventListener("focusin",x=>{let $=h(x);if(!p($)){s=null;return}if(!u()&&!v($)){$.blur();return}s=$},!0),i.addEventListener("focusout",x=>{let $=h(x);p($)&&($===s&&(n=Date.now()),s=null)},!0);let _=t.focus;t.focus=function(){if(!(p(this)&&!u()&&!v(this)))return _.apply(this,arguments)}}let a=()=>{for(let s of[i.parent,i.top])try{if(!s||s===i)continue;let n=s.document&&s.document.scrollingElement;(s.scrollY||n&&n.scrollTop)&&s.scrollTo(0,0)}catch{}},o=0,r=()=>{a(),Date.now()<o&&i.setTimeout(r,60)};i.addEventListener("focusin",s=>{let n=s.composedPath&&s.composedPath()[0]||s.target;if(!n||!/^(INPUT|TEXTAREA)$/.test(n.tagName||""))return;let l=Date.now()>=o;o=Date.now()+900,l&&r()},!0),i.visualViewport&&i.visualViewport.addEventListener("resize",a)}function Go(i,e=window){if(!i)return"";if(e.matchMedia&&e.matchMedia("(hover: hover) and (pointer: fine)").matches)return i.focus({preventScroll:!0}),i.scrollIntoView({block:"center"}),"foco";let t=i.getBoundingClientRect();return t.top<0||t.bottom>(e.innerHeight||0)?(i.scrollIntoView({block:"center"}),"rolou"):""}(()=>{if(window.__textareas)return;let i=()=>`textareas:${(document.title||"app").split(/[·|-]/)[0].trim()}:`,e=h=>h.dataset.size||h.id||h.name||h.getAttribute("aria-label")||h.placeholder||"",t=h=>{try{return Number(localStorage.getItem(i()+h))||0}catch{return 0}},a=(h,u)=>{try{localStorage.setItem(i()+h,String(Math.round(u)))}catch{}},o=new WeakMap,r=typeof ResizeObserver=="function"?new ResizeObserver(h=>h.forEach(({target:u})=>{let v=parseFloat(u.style.height);!v||v===u.__tsSet||(clearTimeout(o.get(u)),o.set(u,setTimeout(()=>{let _=e(u),x=parseFloat(u.style.height);_&&x&&a(_,x),u.__tsSet=x},400)))})):null,s=h=>{if(!(h instanceof HTMLTextAreaElement)||h.dataset.size==="off"||h.__tsDone)return;h.__tsDone=!0,h.style.resize="vertical";let u=e(h),v=u&&t(u);v?(h.style.height=`${v}px`,h.__tsSet=v):typeof CSS<"u"&&typeof CSS.supports=="function"&&CSS.supports("field-sizing","content")&&(h.style.fieldSizing="content",h.style.maxBlockSize||(h.style.maxBlockSize="40vh")),r&&r.observe(h)},n=new WeakSet,l=h=>{!h||h.nodeType!==1||(h.tagName==="TEXTAREA"&&s(h),h.shadowRoot&&c(h.shadowRoot),h.querySelectorAll&&(h.querySelectorAll("textarea").forEach(s),h.querySelectorAll("*").forEach(u=>u.shadowRoot&&c(u.shadowRoot))))};function c(h){n.has(h)||(n.add(h),new MutationObserver(u=>u.forEach(v=>v.addedNodes.forEach(l))).observe(h,{childList:!0,subtree:!0}),h.querySelectorAll("textarea").forEach(s),h.querySelectorAll("*").forEach(u=>u.shadowRoot&&c(u.shadowRoot)))}window.__textareas={fit:s,keyOf:e};let p=()=>c(document.body||document.documentElement);document.body?p():document.addEventListener("DOMContentLoaded",p)})();var ta=globalThis,eo=ta.ShadowRoot&&(ta.ShadyCSS===void 0||ta.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,to=Symbol(),Qo=new WeakMap,aa=class{constructor(e,t,a){if(this._$cssResult$=!0,a!==to)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.i,t=this.t;if(eo&&e===void 0){let a=t!==void 0&&t.length===1;a&&(e=Qo.get(t)),e===void 0&&((this.i=e=new CSSStyleSheet).replaceSync(this.cssText),a&&Qo.set(t,e))}return e}toString(){return this.cssText}},ke=i=>new aa(typeof i=="string"?i:i+"",void 0,to),dt=(i,...e)=>{let t=i.length===1?i[0]:e.reduce((a,o,r)=>a+(s=>{if(s._$cssResult$===!0)return s.cssText;if(typeof s=="number")return s;throw Error("Value passed to 'css' function must be a 'css' function result: "+s+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(o)+i[r+1],i[0]);return new aa(t,i,to)},Hr=(i,e)=>{if(eo)i.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let t of e){let a=document.createElement("style"),o=ta.litNonce;o!==void 0&&a.setAttribute("nonce",o),a.textContent=t.cssText,i.appendChild(a)}},ei=eo?i=>i:i=>i instanceof CSSStyleSheet?(e=>{let t="";for(let a of e.cssRules)t+=a.cssText;return ke(t)})(i):i,{is:Vr,defineProperty:Ur,getOwnPropertyDescriptor:Wr,getOwnPropertyNames:Yr,getOwnPropertySymbols:Jr,getPrototypeOf:Kr}=Object,ua=globalThis,ti=ua.trustedTypes,Xr=ti?ti.emptyScript:"",Zr=ua.reactiveElementPolyfillSupport,Tt=(i,e)=>i,Za={toAttribute(i,e){switch(e){case Boolean:i=i?Xr:null;break;case Object:case Array:i=i==null?i:JSON.stringify(i)}return i},fromAttribute(i,e){let t=i;switch(e){case Boolean:t=i!==null;break;case Number:t=i===null?null:Number(i);break;case Object:case Array:try{t=JSON.parse(i)}catch{t=null}}return t}},vi=(i,e)=>!Vr(i,e),ai={attribute:!0,type:String,converter:Za,reflect:!1,useDefault:!1,hasChanged:vi};Symbol.metadata??=Symbol("metadata"),ua.litPropertyMetadata??=new WeakMap;var Xe=class extends HTMLElement{static addInitializer(e){this.o(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this.u&&[...this.u.keys()]}static createProperty(e,t=ai){if(t.state&&(t.attribute=!1),this.o(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let a=Symbol(),o=this.getPropertyDescriptor(e,a,t);o!==void 0&&Ur(this.prototype,e,o)}}static getPropertyDescriptor(e,t,a){let{get:o,set:r}=Wr(this.prototype,e)??{get(){return this[t]},set(s){this[t]=s}};return{get:o,set(s){let n=o?.call(this);r?.call(this,s),this.requestUpdate(e,n,a)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??ai}static o(){if(this.hasOwnProperty(Tt("elementProperties")))return;let e=Kr(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(Tt("finalized")))return;if(this.finalized=!0,this.o(),this.hasOwnProperty(Tt("properties"))){let t=this.properties,a=[...Yr(t),...Jr(t)];for(let o of a)this.createProperty(o,t[o])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[a,o]of t)this.elementProperties.set(a,o)}this.u=new Map;for(let[t,a]of this.elementProperties){let o=this.p(t,a);o!==void 0&&this.u.set(o,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let a=new Set(e.flat(1/0).reverse());for(let o of a)t.unshift(ei(o))}else e!==void 0&&t.push(ei(e));return t}static p(e,t){let a=t.attribute;return a===!1?void 0:typeof a=="string"?a:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this.v=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this.m=null,this._()}_(){this.S=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this.$(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this.P??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this.P?.delete(e)}$(){let e=new Map,t=this.constructor.elementProperties;for(let a of t.keys())this.hasOwnProperty(a)&&(e.set(a,this[a]),delete this[a]);e.size>0&&(this.v=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Hr(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this.P?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this.P?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,a){this._$AK(e,a)}C(e,t){let a=this.constructor.elementProperties.get(e),o=this.constructor.p(e,a);if(o!==void 0&&a.reflect===!0){let r=(a.converter?.toAttribute!==void 0?a.converter:Za).toAttribute(t,a.type);this.m=e,r==null?this.removeAttribute(o):this.setAttribute(o,r),this.m=null}}_$AK(e,t){let a=this.constructor,o=a.u.get(e);if(o!==void 0&&this.m!==o){let r=a.getPropertyOptions(o),s=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:Za;this.m=o;let n=s.fromAttribute(t,r.type);this[o]=n??this.T?.get(o)??n,this.m=null}}requestUpdate(e,t,a,o=!1,r){if(e!==void 0){let s=this.constructor;if(o===!1&&(r=this[e]),a??=s.getPropertyOptions(e),!((a.hasChanged??vi)(r,t)||a.useDefault&&a.reflect&&r===this.T?.get(e)&&!this.hasAttribute(s.p(e,a))))return;this.M(e,t,a)}this.isUpdatePending===!1&&(this.S=this.k())}M(e,t,{useDefault:a,reflect:o,wrapped:r},s){a&&!(this.T??=new Map).has(e)&&(this.T.set(e,s??t??this[e]),r!==!0||s!==void 0)||(this._$AL.has(e)||(this.hasUpdated||a||(t=void 0),this._$AL.set(e,t)),o===!0&&this.m!==e&&(this.A??=new Set).add(e))}async k(){this.isUpdatePending=!0;try{await this.S}catch(t){Promise.reject(t)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this.v){for(let[o,r]of this.v)this[o]=r;this.v=void 0}let a=this.constructor.elementProperties;if(a.size>0)for(let[o,r]of a){let{wrapped:s}=r,n=this[o];s!==!0||this._$AL.has(o)||n===void 0||this.M(o,void 0,r,n)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this.P?.forEach(a=>a.hostUpdate?.()),this.update(t)):this.U()}catch(a){throw e=!1,this.U(),a}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this.P?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}U(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this.S}shouldUpdate(e){return!0}update(e){this.A&&=this.A.forEach(t=>this.C(t,this[t])),this.U()}updated(e){}firstUpdated(e){}};Xe.elementStyles=[],Xe.shadowRootOptions={mode:"open"},Xe[Tt("elementProperties")]=new Map,Xe[Tt("finalized")]=new Map,Zr?.({ReactiveElement:Xe}),(ua.reactiveElementVersions??=[]).push("2.1.2");var ao=globalThis,oi=i=>i,oa=ao.trustedTypes,ii=oa?oa.createPolicy("lit-html",{createHTML:i=>i}):void 0,oo="$lit$",Ve=`lit$${Math.random().toFixed(9).slice(2)}$`,io="?"+Ve,Gr=`<${io}>`,nt=document,Pt=()=>nt.createComment(""),Rt=i=>i===null||typeof i!="object"&&typeof i!="function",so=Array.isArray,xi=i=>so(i)||typeof i?.[Symbol.iterator]=="function",Ja=`[ 	
\f\r]`,qt=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,si=/-->/g,ri=/>/g,st=RegExp(`>|${Ja}(?:([^\\s"'>=/]+)(${Ja}*=${Ja}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),ni=/'/g,li=/"/g,_i=/^(?:script|style|textarea|title)$/i,ro=i=>(e,...t)=>({_$litType$:i,strings:e,values:t}),d=ro(1),Qr=ro(2),Jl=ro(3),me=Symbol.for("lit-noChange"),b=Symbol.for("lit-nothing"),ci=new WeakMap,rt=nt.createTreeWalker(nt,129);function wi(i,e){if(!so(i)||!i.hasOwnProperty("raw"))throw Error("invalid template strings array");return ii!==void 0?ii.createHTML(e):e}var yi=(i,e)=>{let t=i.length-1,a=[],o,r=e===2?"<svg>":e===3?"<math>":"",s=qt;for(let n=0;n<t;n++){let l=i[n],c,p,h=-1,u=0;for(;u<l.length&&(s.lastIndex=u,p=s.exec(l),p!==null);)u=s.lastIndex,s===qt?p[1]==="!--"?s=si:p[1]!==void 0?s=ri:p[2]!==void 0?(_i.test(p[2])&&(o=RegExp("</"+p[2],"g")),s=st):p[3]!==void 0&&(s=st):s===st?p[0]===">"?(s=o??qt,h=-1):p[1]===void 0?h=-2:(h=s.lastIndex-p[2].length,c=p[1],s=p[3]===void 0?st:p[3]==='"'?li:ni):s===li||s===ni?s=st:s===si||s===ri?s=qt:(s=st,o=void 0);let v=s===st&&i[n+1].startsWith("/>")?" ":"";r+=s===qt?l+Gr:h>=0?(a.push(c),l.slice(0,h)+oo+l.slice(h)+Ve+v):l+Ve+(h===-2?n:v)}return[wi(i,r+(i[t]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),a]},Dt=class i{constructor({strings:e,_$litType$:t},a){let o;this.parts=[];let r=0,s=0,n=e.length-1,l=this.parts,[c,p]=yi(e,t);if(this.el=i.createElement(c,a),rt.currentNode=this.el.content,t===2||t===3){let h=this.el.content.firstChild;h.replaceWith(...h.childNodes)}for(;(o=rt.nextNode())!==null&&l.length<n;){if(o.nodeType===1){if(o.hasAttributes())for(let h of o.getAttributeNames())if(h.endsWith(oo)){let u=p[s++],v=o.getAttribute(h).split(Ve),_=/([.?@])?(.*)/.exec(u);l.push({type:1,index:r,name:_[2],strings:v,ctor:_[1]==="."?sa:_[1]==="?"?ra:_[1]==="@"?na:ct}),o.removeAttribute(h)}else h.startsWith(Ve)&&(l.push({type:6,index:r}),o.removeAttribute(h));if(_i.test(o.tagName)){let h=o.textContent.split(Ve),u=h.length-1;if(u>0){o.textContent=oa?oa.emptyScript:"";for(let v=0;v<u;v++)o.append(h[v],Pt()),rt.nextNode(),l.push({type:2,index:++r});o.append(h[u],Pt())}}}else if(o.nodeType===8)if(o.data===io)l.push({type:2,index:r});else{let h=-1;for(;(h=o.data.indexOf(Ve,h+1))!==-1;)l.push({type:7,index:r}),h+=Ve.length-1}r++}}static createElement(e,t){let a=nt.createElement("template");return a.innerHTML=e,a}};function lt(i,e,t=i,a){if(e===me)return e;let o=a!==void 0?t.N?.[a]:t.O,r=Rt(e)?void 0:e._$litDirective$;return o?.constructor!==r&&(o?._$AO?.(!1),r===void 0?o=void 0:(o=new r(i),o._$AT(i,t,a)),a!==void 0?(t.N??=[])[a]=o:t.O=o),o!==void 0&&(e=lt(i,o._$AS(i,e.values),o,a)),e}var ia=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}R(e){let{el:{content:t},parts:a}=this._$AD,o=(e?.creationScope??nt).importNode(t,!0);rt.currentNode=o;let r=rt.nextNode(),s=0,n=0,l=a[0];for(;l!==void 0;){if(s===l.index){let c;l.type===2?c=new ma(r,r.nextSibling,this,e):l.type===1?c=new l.ctor(r,l.name,l.strings,this,e):l.type===6&&(c=new la(r,this,e)),this._$AV.push(c),l=a[++n]}s!==l?.index&&(r=rt.nextNode(),s++)}return rt.currentNode=nt,o}V(e){let t=0;for(let a of this._$AV)a!==void 0&&(a.strings!==void 0?(a._$AI(e,a,t),t+=a.strings.length-2):a._$AI(e[t])),t++}},ma=class $i{get _$AU(){return this._$AM?._$AU??this.D}constructor(e,t,a,o){this.type=2,this._$AH=b,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=a,this.options=o,this.D=o?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=lt(this,e,t),Rt(e)?e===b||e==null||e===""?(this._$AH!==b&&this._$AR(),this._$AH=b):e!==this._$AH&&e!==me&&this.L(e):e._$litType$!==void 0?this.j(e):e.nodeType!==void 0?this.I(e):xi(e)?this.H(e):this.L(e)}B(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}I(e){this._$AH!==e&&(this._$AR(),this._$AH=this.B(e))}L(e){this._$AH!==b&&Rt(this._$AH)?this._$AA.nextSibling.data=e:this.I(nt.createTextNode(e)),this._$AH=e}j(e){let{values:t,_$litType$:a}=e,o=typeof a=="number"?this._$AC(e):(a.el===void 0&&(a.el=Dt.createElement(wi(a.h,a.h[0]),this.options)),a);if(this._$AH?._$AD===o)this._$AH.V(t);else{let r=new ia(o,this),s=r.R(this.options);r.V(t),this.I(s),this._$AH=r}}_$AC(e){let t=ci.get(e.strings);return t===void 0&&ci.set(e.strings,t=new Dt(e)),t}H(e){so(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,a,o=0;for(let r of e)o===t.length?t.push(a=new $i(this.B(Pt()),this.B(Pt()),this,this.options)):a=t[o],a._$AI(r),o++;o<t.length&&(this._$AR(a&&a._$AB.nextSibling,o),t.length=o)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let a=oi(e).nextSibling;oi(e).remove(),e=a}}setConnected(e){this._$AM===void 0&&(this.D=e,this._$AP?.(e))}},ct=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,a,o,r){this.type=1,this._$AH=b,this._$AN=void 0,this.element=e,this.name=t,this._$AM=o,this.options=r,a.length>2||a[0]!==""||a[1]!==""?(this._$AH=Array(a.length-1).fill(new String),this.strings=a):this._$AH=b}_$AI(e,t=this,a,o){let r=this.strings,s=!1;if(r===void 0)e=lt(this,e,t,0),s=!Rt(e)||e!==this._$AH&&e!==me,s&&(this._$AH=e);else{let n=e,l,c;for(e=r[0],l=0;l<r.length-1;l++)c=lt(this,n[a+l],t,l),c===me&&(c=this._$AH[l]),s||=!Rt(c)||c!==this._$AH[l],c===b?e=b:e!==b&&(e+=(c??"")+r[l+1]),this._$AH[l]=c}s&&!o&&this.W(e)}W(e){e===b?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},sa=class extends ct{constructor(){super(...arguments),this.type=3}W(e){this.element[this.name]=e===b?void 0:e}},ra=class extends ct{constructor(){super(...arguments),this.type=4}W(e){this.element.toggleAttribute(this.name,!!e&&e!==b)}},na=class extends ct{constructor(e,t,a,o,r){super(e,t,a,o,r),this.type=5}_$AI(e,t=this){if((e=lt(this,e,t,0)??b)===me)return;let a=this._$AH,o=e===b&&a!==b||e.capture!==a.capture||e.once!==a.once||e.passive!==a.passive,r=e!==b&&(a===b||o);o&&this.element.removeEventListener(this.name,this,a),r&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},la=class{constructor(e,t,a){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=a}get _$AU(){return this._$AM._$AU}_$AI(e){lt(this,e)}},en={q:oo,J:Ve,Z:io,F:1,G:yi,K:ia,X:xi,Y:lt,tt:ma,st:ct,it:ra,et:na,ht:sa,ot:la},tn=ao.litHtmlPolyfillSupport;tn?.(Dt,ma),(ao.litHtmlVersions??=[]).push("3.3.3");var ki=(i,e,t)=>{let a=t?.renderBefore??e,o=a._$litPart$;if(o===void 0){let r=t?.renderBefore??null;a._$litPart$=o=new ma(e.insertBefore(Pt(),r),r,void 0,t??{})}return o._$AI(i),o},no=globalThis;var Ge=class extends Xe{constructor(){super(...arguments),this.renderOptions={host:this},this.rt=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this.rt=ki(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this.rt?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this.rt?.setConnected(!1)}render(){return me}};Ge._$litElement$=!0,Ge.finalized=!0,no.litElementHydrateSupport?.({LitElement:Ge});var an=no.litElementPolyfillSupport;an?.({LitElement:Ge});(no.litElementVersions??=[]).push("4.2.2");var{tt:on}=en,di=i=>i,sn=i=>i===null||typeof i!="object"&&typeof i!="function";var pi=(i,e)=>e===void 0?i?._$litType$!==void 0:i?._$litType$===e,rn=i=>i?._$litType$?.h!=null;var Ai=i=>i.strings===void 0,hi=()=>document.createComment(""),Ze=(i,e,t)=>{let a=i._$AA.parentNode,o=e===void 0?i._$AB:e._$AA;if(t===void 0){let r=a.insertBefore(hi(),o),s=a.insertBefore(hi(),o);t=new on(r,s,i,i.options)}else{let r=t._$AB.nextSibling,s=t._$AM,n=s!==i;if(n){let l;t._$AQ?.(i),t._$AM=i,t._$AP!==void 0&&(l=i._$AU)!==s._$AU&&t._$AP(l)}if(r!==o||n){let l=t._$AA;for(;l!==r;){let c=di(l).nextSibling;di(a).insertBefore(l,o),l=c}}}return t},Ke=(i,e,t=i)=>(i._$AI(e,t),i),nn={},zt=(i,e=nn)=>i._$AH=e,Ga=i=>i._$AH,Ka=i=>{i._$AR(),i._$AA.remove()},Si=i=>{i._$AR()};var Ae=i=>(...e)=>({_$litDirective$:i,values:e}),Te=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,a){this.nt=e,this._$AM=t,this.ct=a}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}};var Ot=(i,e)=>{let t=i._$AN;if(t===void 0)return!1;for(let a of t)a._$AO?.(e,!1),Ot(a,e);return!0},ca=i=>{let e,t;do{if((e=i._$AM)===void 0)break;t=e._$AN,t.delete(i),i=e}while(t?.size===0)},Mi=i=>{for(let e;e=i._$AM;i=e){let t=e._$AN;if(t===void 0)e._$AN=t=new Set;else if(t.has(i))break;t.add(i),dn(e)}};function ln(i){this._$AN!==void 0?(ca(this),this._$AM=i,Mi(this)):this._$AM=i}function cn(i,e=!1,t=0){let a=this._$AH,o=this._$AN;if(o!==void 0&&o.size!==0)if(e)if(Array.isArray(a))for(let r=t;r<a.length;r++)Ot(a[r],!1),ca(a[r]);else a!=null&&(Ot(a,!1),ca(a));else Ot(this,i)}var dn=i=>{i.type==2&&(i._$AP??=cn,i._$AQ??=ln)},It=class extends Te{constructor(){super(...arguments),this._$AN=void 0}_$AT(e,t,a){super._$AT(e,t,a),Mi(this),this.isConnected=e._$AU}_$AO(e,t=!0){e!==this.isConnected&&(this.isConnected=e,e?this.reconnected?.():this.disconnected?.()),t&&(Ot(this,e),ca(this))}setValue(e){if(Ai(this.nt))this.nt._$AI(e,this);else{let t=[...this.nt._$AH];t[this.ct]=e,this.nt._$AI(t,this,0)}}disconnected(){}reconnected(){}};var da=class{constructor(e){this.lt=e}disconnect(){this.lt=void 0}reconnect(e){this.lt=e}deref(){return this.lt}},pa=class{constructor(){this.ut=void 0,this.dt=void 0}get(){return this.ut}pause(){this.ut??=new Promise(e=>this.dt=e)}resume(){this.dt?.(),this.ut=this.dt=void 0}};var ha=class extends It{constructor(){super(...arguments),this.ft=new da(this),this.vt=new pa}render(e,t){return me}update(e,[t,a]){if(this.isConnected||this.disconnected(),t===this.yt)return me;this.yt=t;let o=0,{ft:r,vt:s}=this;return(async(n,l)=>{for await(let c of n)if(await l(c)===!1)return})(t,async n=>{for(;s.get();)await s.get();let l=r.deref();if(l!==void 0){if(l.yt!==t)return!1;a!==void 0&&(n=a(n,o)),l.commitValue(n,o),o++}return!0}),me}commitValue(e,t){this.setValue(e)}disconnected(){this.ft.disconnect(),this.vt.pause()}reconnected(){this.ft.reconnect(this),this.vt.resume()}},Kl=Ae(ha),Xl=Ae(class extends ha{constructor(i){if(super(i),i.type!==2)throw Error("asyncAppend can only be used in child expressions")}update(i,e){return this.rt=i,super.update(i,e)}commitValue(i,e){e===0&&Si(this.rt);let t=Ze(this.rt);Ke(t,i)}}),ui=i=>rn(i)?i._$litType$.h:i.strings,Zl=Ae(class extends Te{constructor(i){super(i),this.bt=new WeakMap}render(i){return[i]}update(i,[e]){let t=pi(this.gt)?ui(this.gt):null,a=pi(e)?ui(e):null;if(t!==null&&(a===null||t!==a)){let o=Ga(i).pop(),r=this.bt.get(t);if(r===void 0){let s=document.createDocumentFragment();r=ki(b,s),r.setConnected(!1),this.bt.set(t,r)}zt(r,[o]),Ze(r,void 0,o)}if(a!==null){if(t===null||t!==a){let o=this.bt.get(a);if(o!==void 0){let r=Ga(o).pop();Si(i),Ze(i,void 0,r),zt(i,[r])}}this.gt=e}else this.gt=void 0;return this.render(e)}});var Gl=Ae(class extends Te{constructor(i){if(super(i),i.type!==1||i.name!=="class"||i.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(i){return" "+Object.keys(i).filter(e=>i[e]).join(" ")+" "}update(i,[e]){if(this.wt===void 0){this.wt=new Set,i.strings!==void 0&&(this._t=new Set(i.strings.join(" ").split(/\s/).filter(a=>a!=="")));for(let a in e)e[a]&&!this._t?.has(a)&&this.wt.add(a);return this.render(e)}let t=i.element.classList;for(let a of this.wt)a in e||(t.remove(a),this.wt.delete(a));for(let a in e){let o=!!e[a];o===this.wt.has(a)||this._t?.has(a)||(o?(t.add(a),this.wt.add(a)):(t.remove(a),this.wt.delete(a)))}return me}}),pn={},Ql=Ae(class extends Te{constructor(){super(...arguments),this.St=pn}render(i,e){return e()}update(i,[e,t]){if(Array.isArray(e)){if(Array.isArray(this.St)&&this.St.length===e.length&&e.every((a,o)=>a===this.St[o]))return me}else if(this.St===e)return me;return this.St=Array.isArray(e)?Array.from(e):e,this.render(e,t)}});var ec=Ae(class extends Te{constructor(){super(...arguments),this.key=b}render(i,e){return this.key=i,e}update(i,[e,t]){return e!==this.key&&(zt(i),this.key=e),t}}),Ci=Ae(class extends Te{constructor(i){if(super(i),i.type!==3&&i.type!==1&&i.type!==4)throw Error("The `live` directive is not allowed on child or event bindings");if(!Ai(i))throw Error("`live` bindings can only contain a single expression")}render(i){return i}update(i,[e]){if(e===me||e===b)return e;let t=i.element,a=i.name;if(i.type===3){if(e===t[a])return me}else if(i.type===4){if(!!e===t.hasAttribute(a))return me}else if(i.type===1&&t.getAttribute(a)===e+"")return me;return zt(i),e}});var Xa=new WeakMap,tc=Ae(class extends It{render(i){return b}update(i,[e]){let t=e!==this.lt;return t&&this.$t(void 0),(t||this.Tt!==this.xt)&&(this.lt=e,this.Et=i.options?.host,this.$t(this.xt=i.element)),b}$t(i){if(this.lt!==void 0)if(this.isConnected||(i=void 0),typeof this.lt=="function"){let e=this.Et??globalThis,t=Xa.get(e);t===void 0&&(t=new WeakMap,Xa.set(e,t)),t.get(this.lt)!==void 0&&this.lt.call(this.Et,void 0),t.set(this.lt,i),i!==void 0&&this.lt.call(this.Et,i)}else this.lt.value=i}get Tt(){return typeof this.lt=="function"?Xa.get(this.Et??globalThis)?.get(this.lt):this.lt?.value}disconnected(){this.Tt===this.xt&&this.$t(void 0)}reconnected(){this.$t(this.xt)}}),mi=(i,e,t)=>{let a=new Map;for(let o=e;o<=t;o++)a.set(i[o],o);return a},Qe=Ae(class extends Te{constructor(i){if(super(i),i.type!==2)throw Error("repeat() can only be used in text expressions")}Ct(i,e,t){let a;t===void 0?t=e:e!==void 0&&(a=e);let o=[],r=[],s=0;for(let n of i)o[s]=a?a(n,s):s,r[s]=t(n,s),s++;return{values:r,keys:o}}render(i,e,t){return this.Ct(i,e,t).values}update(i,[e,t,a]){let o=Ga(i),{values:r,keys:s}=this.Ct(e,t,a);if(!Array.isArray(o))return this.Pt=s,r;let n=this.Pt??=[],l=[],c,p,h=0,u=o.length-1,v=0,_=r.length-1;for(;h<=u&&v<=_;)if(o[h]===null)h++;else if(o[u]===null)u--;else if(n[h]===s[v])l[v]=Ke(o[h],r[v]),h++,v++;else if(n[u]===s[_])l[_]=Ke(o[u],r[_]),u--,_--;else if(n[h]===s[_])l[_]=Ke(o[h],r[_]),Ze(i,l[_+1],o[h]),h++,_--;else if(n[u]===s[v])l[v]=Ke(o[u],r[v]),Ze(i,o[h],o[u]),u--,v++;else if(c===void 0&&(c=mi(s,v,_),p=mi(n,h,u)),c.has(n[h]))if(c.has(n[u])){let x=p.get(s[v]),$=x!==void 0?o[x]:null;if($===null){let S=Ze(i,o[h]);Ke(S,r[v]),l[v]=S}else l[v]=Ke($,r[v]),Ze(i,o[h],$),o[x]=null;v++}else Ka(o[u]),u--;else Ka(o[h]),h++;for(;v<=_;){let x=Ze(i,l[_+1]);Ke(x,r[v]),l[v++]=x}for(;h<=u;){let x=o[h++];x!==null&&Ka(x)}return this.Pt=s,zt(i,l),me}}),Ei="important",hn=" !"+Ei,ac=Ae(class extends Te{constructor(i){if(super(i),i.type!==1||i.name!=="style"||i.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(i){return Object.keys(i).reduce((e,t)=>{let a=i[t];return a==null?e:e+`${t=t.includes("-")?t:t.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${a};`},"")}update(i,[e]){let{style:t}=i.element;if(this.Mt===void 0)return this.Mt=new Set(Object.keys(e)),this.render(e);for(let a of this.Mt)e[a]==null&&(this.Mt.delete(a),a.includes("-")?t.removeProperty(a):t[a]=null);for(let a in e){let o=e[a];if(o!=null){this.Mt.add(a);let r=typeof o=="string"&&o.endsWith(hn);a.includes("-")||r?t.setProperty(a,r?o.slice(0,-11):o,r?Ei:""):t[a]=o}}return me}}),oc=Ae(class extends Te{constructor(i){if(super(i),i.type!==2)throw Error("templateContent can only be used in child bindings")}render(i){return this.At===i?me:(this.At=i,document.importNode(i.content,!0))}}),ft=class extends Te{constructor(e){if(super(e),this.gt=b,e.type!==2)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(e){if(e===b||e==null)return this.kt=void 0,this.gt=e;if(e===me)return e;if(typeof e!="string")throw Error(this.constructor.directiveName+"() called with a non-string value");if(e===this.gt)return this.kt;this.gt=e;let t=[e];return t.raw=t,this.kt={_$litType$:this.constructor.resultType,strings:t,values:[]}}};ft.directiveName="unsafeHTML",ft.resultType=1;var ic=Ae(ft);var Ft=class extends ft{};Ft.directiveName="unsafeSVG",Ft.resultType=2;var we=Ae(Ft),fi=i=>!sn(i)&&typeof i.then=="function",gi=1073741823;var Qa=class extends It{constructor(){super(...arguments),this.Ot=gi,this.Ut=[],this.ft=new da(this),this.vt=new pa}render(...e){return e.find(t=>!fi(t))??me}update(e,t){let a=this.Ut,o=a.length;this.Ut=t;let r=this.ft,s=this.vt;this.isConnected||this.disconnected();for(let n=0;n<t.length&&!(n>this.Ot);n++){let l=t[n];if(!fi(l))return this.Ot=n,l;n<o&&l===a[n]||(this.Ot=gi,o=0,Promise.resolve(l).then(async c=>{for(;s.get();)await s.get();let p=r.deref();if(p!==void 0){let h=p.Ut.indexOf(l);h>-1&&h<p.Ot&&(p.Ot=h,p.setValue(c))}}))}return me}disconnected(){this.ft.disconnect(),this.vt.pause()}reconnected(){this.ft.reconnect(this),this.vt.resume()}},sc=Ae(Qa);var un=Symbol.for(""),mn=i=>{if(i?.r===un)return i?._$litStatic$};var bi=new Map,qi=i=>(e,...t)=>{let a=t.length,o,r,s=[],n=[],l,c=0,p=!1;for(;c<a;){for(l=e[c];c<a&&(r=t[c],(o=mn(r))!==void 0);)l+=o+e[++c],p=!0;c!==a&&n.push(r),s.push(l),c++}if(c===a&&s.push(e[a]),p){let h=s.join("$$lit$$");(e=bi.get(h))===void 0&&(s.raw=s,bi.set(h,e=s)),t=n}return i(e,...t)},rc=qi(d),nc=qi(Qr);window.litDisableBundleWarning||console.warn("Lit has been loaded from a bundle that combines all core features into a single file. To reduce transfer size and parsing cost, consider using the `lit` npm package directly in your project.");(function(){if(typeof window>"u"||window.tecladoComputador)return;let i='a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]',e={ArrowLeft:-1,ArrowUp:-1,ArrowRight:1,ArrowDown:1,Home:-1/0,End:1/0},t=".btn.primary, .btn.pri, .sair-salvar, [data-principal]",a="rgb(26, 127, 55)",o="form, section, .panel, .card, .sec, [role=dialog]",r='button[aria-label^="Conversar"], [data-conversar]',s="[data-caminho], [role=tab], .tabs > button, .tabbar > button, #nav button",n="nav, aside, .side, #side, #lado",l=/^\s*(?:(?:ver|mostrar) (?:mais|menos)\b|mais \d+\s*$)/i,c='[aria-label="Voltar"], [data-voltar]',p=q=>q.checked===!0||q.classList.contains("on")||q.getAttribute("aria-checked")==="true"||q.getAttribute("aria-pressed")==="true"||q.getAttribute("aria-selected")==="true";function h(q){if(!q.name)return null;let V=[...q.getRootNode().querySelectorAll('input[type="radio"]')].filter(ie=>ie.name===q.name&&ie.form===q.form),ae=q.parentElement;for(;ae&&!V.every(ie=>ae.contains(ie));)ae=ae.parentElement;return ae}let u=()=>typeof matchMedia=="function"&&matchMedia("(hover: hover) and (pointer: fine)").matches;function v(){let q=document.activeElement;for(;q&&q.shadowRoot&&q.shadowRoot.activeElement;)q=q.shadowRoot.activeElement;return q}let _=q=>!!q&&q.getClientRects().length>0&&getComputedStyle(q).visibility!=="hidden";function x(q){return[...q.querySelectorAll(i)].filter(w=>w.tabIndex>=0&&!w.hasAttribute("data-sem-tab")&&!w.closest("[inert]")&&_(w))}function $(q,w){if(!q||!w)return null;let V=[...q.querySelectorAll(w)].filter(_);return V.length?V[V.length-1]:null}let S=(q,w)=>{for(let V=w;V;V=V.parentNode||V.host)if(V===q)return!0;return!1},R=()=>!!document.querySelector(".ss-wrap"),H=q=>!!q&&!!q.matches&&q.matches('textarea, [contenteditable]:not([contenteditable="false"]), input:not([type="checkbox"]):not([type="radio"]):not([type="button"]):not([type="submit"]):not([type="reset"]):not([type="range"]):not([type="color"]):not([type="file"])'),y=null,O=q=>{let w=y?y():null;for(let V of[document.documentElement,w&&w.host])V&&V.getAttribute("data-foco")!==q&&V.setAttribute("data-foco",q)};window.tecladoComputador=function(q){let w=Object.assign({raiz:()=>document,janelas:"",grupos:".chip-row, .seg, [role=radiogroup], [role=group]",adicionar:"",principal:t,resultados:"[data-resultados]",conversar:r,abas:s},q||{});y=w.raiz;let V=[],ae=(m,C,T,P=!0)=>{!m||!m.addEventListener||(m.addEventListener(C,T,P),V.push(()=>m.removeEventListener(C,T,P)))},ie=(m,C)=>{if(!C)return null;if(m&&typeof m.getElementById=="function")return m.getElementById(C)||document.getElementById?.(C)||null;let T=typeof CSS<"u"&&CSS.escape?CSS.escape(C):String(C).replace(/[^a-zA-Z0-9_-]/g,"\\$&");try{return m?.querySelector?.(`#${T}`)||document.getElementById?.(C)||null}catch{return document.getElementById?.(C)||null}};window.__teclasFoco||(window.__teclasFoco=!0,window.addEventListener("pointerdown",()=>O("ponteiro"),!0)),ae(window,"keydown",m=>{(m.key==="Tab"||/^(Arrow|Page)|^(Home|End)$/.test(m.key)&&!H(v()))&&O("teclado")},!0);let ne=m=>!!m&&!!m.matches&&m.matches('input[type="search"], input[data-busca], [data-busca] input'),ee=m=>w.janelas&&m.closest&&m.closest(w.janelas)||w.raiz(),j=m=>{let C=ee(m),T=m.closest(n),P=C?[...C.querySelectorAll('input[type="search"], input[data-busca], [data-busca] input')].filter(J=>_(J)&&J.closest(n)===T&&J.compareDocumentPosition(m)&Node.DOCUMENT_POSITION_FOLLOWING):[];return P.length?P[P.length-1]:null},L="li, [role=listitem], [role=option], tr, [data-resultado]",g=m=>[...m.querySelectorAll(i)].filter(C=>!!C.closest(L)&&S(m,C.closest(L))&&!C.matches("input, select, textarea")),k=m=>g(m).filter(C=>!C.disabled&&_(C)&&(C.tabIndex>=0||C.hasAttribute("data-res"))),A=m=>{let C=new Map;for(let T of k(m)){let P=T.closest(L);(!C.has(P)||T.hasAttribute("data-abre")&&!C.get(P).hasAttribute("data-abre"))&&C.set(P,T)}return[...C.values()]},z=m=>{let C=ee(m),T=C?[...C.querySelectorAll(w.resultados)].filter(G=>m.compareDocumentPosition(G)&Node.DOCUMENT_POSITION_FOLLOWING):[],P=[...new Set(T.filter(G=>j(G)===m).flatMap(A))];if(P.length)return P;let J=T.find(G=>A(G).length);return J?A(J):[]},D=()=>{let m=w.raiz();if(m){for(let C of m.querySelectorAll(w.resultados)){let T=j(C);for(let P of g(C))if(T&&P.tabIndex>=0)P.setAttribute("data-res",P.getAttribute("tabindex")||""),P.tabIndex=-1;else if(!T&&P.hasAttribute("data-res")){let J=P.getAttribute("data-res");J?P.setAttribute("tabindex",J):P.removeAttribute("tabindex"),P.removeAttribute("data-res")}}for(let C of m.querySelectorAll("button, a[href], [role=button]"))C.tabIndex<0||(l.test(C.textContent||"")||w.janelas&&C.matches(c)&&C.closest(w.janelas))&&(C.tabIndex=-1)}},U=m=>m.matches('input[type="radio"]')?m.closest(w.grupos)||h(m):m.matches("button, [role=radio]")?m.closest(w.grupos):null,oe=(m,C)=>C&&C.matches&&C.matches('input[type="radio"]')?[...m.querySelectorAll('input[type="radio"]')].filter(T=>!T.disabled&&T.name===C.name&&_(T)):[...m.querySelectorAll("button:not([disabled]), [role=radio], [role=tab]")].filter(T=>_(T)&&T.closest(w.grupos)===m),W=m=>{let C=w.raiz();if(C)for(let T of C.querySelectorAll(w.grupos)){let P=[...T.querySelectorAll("button, [role=radio]")].filter(G=>G.closest(w.grupos)===T&&!G.disabled&&(G.tabIndex>=0||G.hasAttribute("data-rod")));if(P.length<2)continue;let J=P.includes(m)?m:P.find(p)||P[0];for(let G of P)if(G===J){if(!G.hasAttribute("data-rod"))continue;let re=G.getAttribute("data-rod");re?G.setAttribute("tabindex",re):G.removeAttribute("tabindex"),G.removeAttribute("data-rod")}else G.hasAttribute("data-rod")||(G.setAttribute("data-rod",G.getAttribute("tabindex")||""),G.tabIndex=-1)}},ce=()=>{if(!w.adicionar||typeof w.adicionar!="string")return null;let m=w.raiz(),C=m?[...m.querySelectorAll(w.adicionar)].filter(T=>!T.disabled):[];return C.find(_)||C[0]||null},de=()=>{let m=w.raiz(),C=$(m,w.janelas);if(!C){let J=v();if(C=J&&J.closest&&J!==document.body?J.closest(o):null,!C||!S(m,C))return null}let T=[...C.querySelectorAll(w.principal)].filter(J=>!J.disabled&&J.getAttribute("aria-disabled")!=="true"&&!J.closest("[inert]")&&_(J)),P=T.filter(J=>getComputedStyle(J).backgroundColor===a);return P[P.length-1]||(C.matches(w.janelas||":not(*)")?T[T.length-1]:null)||null},E='input[type="search"], input[data-busca], [data-busca] input',B=m=>m?[...m.querySelectorAll(E)].filter(C=>!C.disabled&&!C.closest("[inert]")&&_(C)):[],Q=()=>{let m=w.raiz(),C=B($(m,w.janelas)||m);return C.find(T=>!T.closest(n))||C[0]||null},he=()=>{let m=w.raiz();return!m||$(m,w.janelas)?null:B(m).find(C=>!C.closest(n))||null},fe=()=>{if(!w.conversar||typeof w.conversar!="string")return null;let m=w.raiz();return(m?[...m.querySelectorAll(w.conversar)].filter(T=>!T.disabled&&!T.closest("[inert]")):[]).find(_)||null},Pe=()=>{let m=w.raiz(),C=$(m,w.janelas),T=C||m,P=T?[...T.querySelectorAll(".dobrar-tudo")].filter(re=>!re.hidden&&!re.disabled&&!re.closest("[inert]")&&_(re)):[];if(!P.length)return null;let J=v(),G=!C&&J&&J.closest&&J!==document.body?J.closest(o):null;return G&&P.find(re=>S(G,re))||P.find(re=>!re.closest(n))||P[0]},Re=(m,C)=>{let T=(m.getAttribute("aria-label")||m.textContent||"").replace(/\s+/g," ").trim(),P=T?`${T} (${C})`:C;m.title!==P&&(m.title=P)};ae(window,"pointerover",m=>{if(m.pointerType&&m.pointerType!=="mouse")return;let C=m.composedPath().find(P=>P instanceof Element&&P.matches("input")&&ne(P));if(C)return C===Q()&&Re(C,"F1");let T=m.composedPath().find(P=>P instanceof Element&&P.matches("button, a[href], [role=button]"));T&&(T===ce()?Re(T,"F2"):T===de()?Re(T,"F4"):T===fe()?Re(T,"F3"):T.matches(".dobrar-tudo")&&T===Pe()&&Re(T,T.getAttribute("data-estado")==="fechar"?"F6 ou Ctrl+<":"F6 ou Ctrl+>"))},!0);let it=0;ae(window,"click",m=>{if(!m.detail||!w.abas||!u())return;let C=m.composedPath().find(G=>G instanceof Element&&G.matches(w.abas));if(!C||C.matches(".fab, .tab-add, [data-sem-procurar], input, textarea, select")||typeof w.adicionar=="string"&&w.adicionar&&C.matches(w.adicionar)||w.janelas&&C.closest(w.janelas))return;let T=++it,P=0,J=()=>{if(T!==it)return;let G=w.raiz(),re=v();if(re&&re!==document.body&&re!==C&&re!==(G&&G.host)&&re.isConnected&&!C.contains(re)&&!(re.closest&&re.closest(w.abas)))return;let $e=he();if($e){v()!==$e&&$e.focus({preventScroll:!0});return}++P<10&&setTimeout(J,60)};setTimeout(J,0)},!0),ae(window,"keydown",m=>{if(m.defaultPrevented||m.altKey||R())return;if(m.ctrlKey||m.metaKey){let te=m.key===">"||m.code==="Period"?"abrir":m.key==="<"||m.code==="Comma"?"fechar":"";if(!te||m.repeat)return;let pe=Pe();if(!pe||!window.dobrarTudo)return;m.preventDefault(),m.stopPropagation(),window.dobrarTudo.alternar(pe,te);return}let C=w.raiz(),T=$(C,w.janelas),P=v();if(m.key==="F6"){let te=m.shiftKey||m.repeat?null:Pe();if(!te)return;m.preventDefault(),m.stopPropagation(),te.click();return}if(m.key==="F3"){if(m.shiftKey||m.repeat||T||!w.conversar)return;let te=typeof w.conversar=="function"?null:fe();if(typeof w.conversar!="function"&&!te)return;m.preventDefault(),m.stopPropagation(),te?te.click():w.conversar();return}if(m.key==="F1"){let te=m.shiftKey||m.repeat?null:Q();if(!te)return;m.preventDefault(),m.stopPropagation(),O("teclado"),te.focus(),te.select?.();return}if(m.key==="F2"||m.key==="F4"){if(m.shiftKey||m.repeat)return;if(m.key==="F2"){if(T||!w.adicionar)return;if(m.preventDefault(),typeof w.adicionar=="function")w.adicionar();else{let pe=ce();pe&&pe.click()}return}let te=de();if(!te)return;m.preventDefault(),m.stopPropagation(),P&&P!==te&&P.matches&&P.matches("input, textarea, select, [contenteditable]")&&P.blur(),setTimeout(()=>{let pe=de()||te;pe.isConnected&&pe.click()},0);return}let J=(te,pe=!0,xe=P)=>{let Je=new Set,ge=[];for(let _e of x(T)){let Ce=U(_e);if(!Ce){ge.push(_e);continue}if(Je.has(Ce))continue;Je.add(Ce);let Fe=x(Ce).filter(Ya=>U(Ya)===Ce);ge.push(Fe.find(p)||Fe[0]||_e)}if(!ge.length)return null;let Ee=S(T,xe)?U(xe):null,qe=Ee?ge.findIndex(_e=>U(_e)===Ee):ge.indexOf(xe);return qe<0&&!S(T,xe)&&(qe=te?0:-1),!pe&&(te?qe<=0:qe>=ge.length-1)?null:te?ge[(qe<=0?ge.length:qe)-1]:ge[(qe+1)%ge.length]},G=P&&P.closest&&P.closest(L)?P.closest(w.resultados):null;if(m.key==="Tab"){if(D(),G){let pe=j(G);if(m.shiftKey&&pe){m.preventDefault(),pe.focus();return}if(!T)return;let xe=J(!1,!0,pe||P);if(!xe)return;m.preventDefault(),xe.focus();return}if(!T){W(P);return}let te=J(m.shiftKey);if(!te)return;m.preventDefault(),te.focus();return}if(!(m.key in e)||!P||!P.closest)return;if(m.key==="ArrowDown"&&ne(P)){let te=z(P);if(!te.length)return;D(),m.preventDefault(),m.stopPropagation(),O("teclado"),te[0].focus();return}if(G&&(m.key==="ArrowUp"||m.key==="ArrowDown"||m.key==="Home"||m.key==="End")){let te=P.closest(L),pe=qe=>qe.closest(L)===te,xe=j(G),Je=xe?z(xe):[],ge=Je.some(pe)?Je:A(G),Ee=ge.findIndex(pe);if(Ee<0)return;m.preventDefault(),m.stopPropagation(),m.key==="Home"?ge[0].focus():m.key==="End"?ge[ge.length-1].focus():m.key==="ArrowDown"?ge[Math.min(ge.length-1,Ee+1)].focus():Ee>0?ge[Ee-1].focus():xe&&xe.focus();return}if(P.matches('input:not([type="checkbox"]):not([type="radio"]), textarea, select, [contenteditable]'))return;let re=U(P)||P.closest(w.grupos);if(G&&!re){let te=k(G).filter(xe=>xe.closest(L)===P.closest(L)),pe=te.includes(P)&&te[te.indexOf(P)+e[m.key]];if(!pe)return;m.preventDefault(),m.stopPropagation(),pe.focus();return}if(!re||T&&!S(T,re))return;let $e=oe(re,P),Ko=$e.indexOf(P);if(Ko<0||$e.length<2)return;let Xo=te=>{te.focus(),te.matches('input[type="radio"]')&&!te.checked&&te.click()};if(m.key==="ArrowUp"||m.key==="ArrowDown"){let te=m.key==="ArrowDown",pe=P.getBoundingClientRect(),xe=pe.top+pe.height/2,Je=pe.left+pe.width/2,ge=_e=>{let Ce=_e.getBoundingClientRect();return[Ce.left+Ce.width/2,Ce.top+Ce.height/2]},Ee=$e.filter(_e=>_e!==P).map(_e=>[_e,...ge(_e)]).filter(([,,_e])=>te?_e>xe+pe.height/2:_e<xe-pe.height/2);if(Ee.length){let _e=te?Math.min(...Ee.map(Fe=>Fe[2])):Math.max(...Ee.map(Fe=>Fe[2])),Ce=Ee.filter(Fe=>Math.abs(Fe[2]-_e)<pe.height/2);Ce.sort((Fe,Ya)=>Math.abs(Fe[1]-Je)-Math.abs(Ya[1]-Je)),m.preventDefault(),m.stopPropagation(),Xo(Ce[0][0]);return}if(!T)return;let qe=J(!te,!1);m.preventDefault(),m.stopPropagation(),qe&&qe.focus();return}m.preventDefault(),m.stopPropagation();let Wa=e[m.key],Br=Wa===-1/0?0:Wa===1/0?$e.length-1:Math.max(0,Math.min($e.length-1,Ko+Wa));Xo($e[Br])},!0);let Be=(m,C,T=!0)=>{ae(window,m,C,T);let P=w.raiz();P&&P!==document&&ae(P,m,C,T)};Be("contentvisibilityautostatechange",m=>{let C=m.target;C&&C.setAttribute&&C.setAttribute("data-offscreen",m.skipped?"true":"false")},!0);let Ye=0,Mt=0,Me=null,De="",He=w.realce!==!1&&typeof MutationObserver=="function"&&typeof requestAnimationFrame=="function"?new MutationObserver(()=>{!Ye&&!Mt&&(Mt=requestAnimationFrame(()=>Ct()))}):null,Ct=m=>{Ye=Mt=0;let C=w.raiz();Me&&!Me.isConnected&&(Me=Me.id&&C&&[...C.querySelectorAll(E)].find(P=>P.id===Me.id)||Q());let T=Me&&_(Me)&&Me.value||"";m&&T===De||(De=T,Y(C,T),He&&(He.disconnect(),T.trim()&&C&&He.observe(C,{childList:!0,subtree:!0,characterData:!0,attributes:!0,attributeFilter:["hidden"]})))},Et=m=>{w.realce===!1||!ne(m.target)||(Me=m.target,clearTimeout(Ye),Ye=setTimeout(()=>Ct(!0),150))};Be("input",Et,!0),Be("search",Et,!0),Be("click",m=>{if(m.defaultPrevented||typeof HTMLDialogElement<"u"&&"closedBy"in HTMLDialogElement.prototype)return;let C=m.target;if(!C||C.localName!=="dialog"||!C.open||C.getAttribute("closedby")!=="any")return;let T=C.getBoundingClientRect();if(!(T.top<=m.clientY&&m.clientY<=T.top+T.height&&T.left<=m.clientX&&m.clientX<=T.left+T.width)){let J=typeof CustomEvent=="function"?new CustomEvent("cancel",{cancelable:!0}):null;(!J||C.dispatchEvent?.(J)!==!1)&&C.close?.()}},!1);let ea=I(w.raiz());return()=>{y===w.raiz&&(y=null);for(let m of V)m();V.length=0,clearTimeout(Ye),He?.disconnect(),ea?.()}};function I(q){if(!(q&&q.host))return M(q);let w=null,V=null,ae=()=>{let ne=q.querySelector?.("main")||null;ne!==w&&(V?.(),V=null,w=ne,ne&&(V=M(q)))},ie=typeof MutationObserver=="function"?new MutationObserver(ae):null;return ie?.observe(q,{childList:!0,subtree:!0}),ae(),()=>{ie?.disconnect?.(),V?.()}}let K="M12 19V5M5 12l7-7 7 7",X="M12 5v14M19 12l-7 7-7-7",Z=160;function M(q){let w=!!(q&&q.host),V=w?q.querySelector?.("main"):null;if(w&&!V)return()=>{};let ae=w?q:document.head,ie=w?V:document.body;if(!ie||!ae||(w?q.querySelector?.("#mwg-rolagem-css"):document.getElementById?.("mwg-rolagem-css")))return()=>{};let ne=document.createElement("style");ne.id="mwg-rolagem-css";let ee=m=>document.createElementNS?document.createElementNS("http://www.w3.org/2000/svg",m):document.createElement(m),j=(m,C)=>`.mwg-topo{position:fixed;right:16px;bottom:var(--mwg-baixo,calc(16px + env(safe-area-inset-bottom,0px)));z-index:25;width:44px;height:44px;border-radius:50%;border:1px solid color-mix(in srgb,currentColor 16%,${m});background:${m};color:${C};box-shadow:0 4px 16px rgba(0,0,0,.16);display:grid;place-items:center;cursor:pointer;visibility:hidden;opacity:0;pointer-events:none;translate:0 12px;transition:visibility .22s,opacity .22s ease,translate .22s ease}`,L=[".mwg-topo svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}","@media (min-width:900px){.mwg-topo{bottom:var(--mwg-baixo,24px);right:24px}}","@media (prefers-reduced-motion:reduce){.mwg-topo{transition:none}}"],g=m=>[`${m}[data-rolagem-modo='fim'] .mwg-topo{left:calc(var(--mwg-fim-x,50%) - 22px);right:auto;bottom:var(--mwg-fim-y,24px)}`,`${m}[data-rolagem-modo='fim']:not([data-longe='1']) .mwg-topo{visibility:hidden;opacity:0;pointer-events:none;translate:0 12px}`,`${m}[data-rolagem-modo='fim'][data-longe='1'] .mwg-topo{visibility:visible;opacity:1;pointer-events:auto;translate:0 0}`];ne.textContent=w?[".mwg-prog{position:sticky;left:0;top:0;width:100%;height:2.5px;margin-bottom:-2.5px;pointer-events:none;z-index:20;transform-origin:0 50%;transform:scaleX(0);background:var(--rv-accent,#1a7f37)}","@media (prefers-reduced-motion:no-preference){@supports (animation-timeline:scroll()){@keyframes mwg-grow{from{transform:scaleX(0)}to{transform:scaleX(1)}}.mwg-prog{animation:mwg-grow auto linear both;animation-timeline:scroll(nearest block)}}}",".mwg-sentinela{height:0;width:0;visibility:hidden;pointer-events:none}",j("var(--rv-surface,#fff)","var(--rv-text,#111)"),...L,".mwg-topo:focus-visible{outline:2px solid var(--rv-accent,#1a7f37);outline-offset:2px}","main[data-rolado='1'] .mwg-topo{visibility:visible;opacity:1;pointer-events:auto;translate:0 0}",...g("main"),".root:has(.sheet,.sair-caixa,dialog[open]) .mwg-topo{visibility:hidden!important;opacity:0!important;pointer-events:none!important}"].join(`
`):[".mwg-prog{position:fixed;left:0;top:0;width:100%;height:2.5px;pointer-events:none;z-index:28;transform-origin:0 50%;transform:scaleX(0);background:var(--a,var(--accent,var(--verde,#1a7f37)))}","@media (prefers-reduced-motion:no-preference){@supports (animation-timeline:scroll()){@keyframes mwg-grow{from{transform:scaleX(0)}to{transform:scaleX(1)}}.mwg-prog{animation:mwg-grow auto linear both;animation-timeline:scroll(root block)}}}","html{container-type:scroll-state}",".mwg-sentinela{position:absolute;top:0;left:0;width:0;height:0;visibility:hidden;pointer-events:none}",j("var(--surface,var(--card,#fff))","var(--ink,var(--text,#111))"),...L,".mwg-topo:focus-visible{outline:2px solid var(--a,var(--accent,#1a7f37));outline-offset:2px}","html[data-rolado='1'] .mwg-topo{visibility:visible;opacity:1;pointer-events:auto;translate:0 0}","@supports (container-type:scroll-state){@container scroll-state(scrollable:top){.mwg-topo{visibility:visible;opacity:1;pointer-events:auto;translate:0 0}}}",...g("html"),"body:has(dialog[open],.veu,.folha.on,.chat.on,.janela:not([hidden]),.jn-fundo:not([hidden]),.sair-fundo:not([hidden])) .mwg-topo{visibility:hidden!important;opacity:0!important;pointer-events:none!important}"].join(`
`),ae.appendChild(ne);let k=document.createElement("div");k.className="mwg-prog",k.setAttribute("aria-hidden","true");let A=document.createElement("div");A.className="mwg-sentinela",A.setAttribute("aria-hidden","true"),ie.insertBefore(A,ie.firstChild||null),ie.insertBefore(k,A);let z=document.createElement("button");z.type="button",z.className="mwg-topo",z.setAttribute("aria-label","Ir para o come\xE7o"),z.setAttribute("title","Ir para o come\xE7o");let D=ee("svg");D.setAttribute("viewBox","0 0 24 24"),D.setAttribute("aria-hidden","true");let U=ee("path");U.setAttribute("d",K),D.appendChild(U),z.appendChild(D);let oe=w?V:window,W=w?V:document.documentElement,ce=w?V:document,de=null,E=()=>de||ce.querySelector?.('h1, [role="heading"][aria-level="1"]')||(w?V:document.querySelector?.('main, [role="main"], #view'))||null,B=m=>{m&&(m.hasAttribute?.("tabindex")||m.setAttribute("tabindex","-1"),m.focus?.({preventScroll:!0}))},Q=m=>!!m&&(m.scrollHeight||0)>(m.clientHeight||0)+1&&/auto|scroll/.test(String(getComputedStyle(m).overflowY)),he=()=>w?V:document.scrollingElement||document.documentElement,fe=()=>{if(Q(de))return de.scrollHeight-(de.scrollTop||0)-de.clientHeight;let m=he(),C=w?m.scrollTop||0:window.scrollY||0;return(m.scrollHeight||0)-C-((w?m.clientHeight:window.innerHeight)||0)},Pe=()=>{try{return Be(Re())}catch{return null}},Re=()=>{let m=window.innerHeight||0,C=window.innerWidth||0;if(!m||!C)return 0;if(w){let T=V.getBoundingClientRect?.();return T&&T.height?Math.max(0,Math.round(m-T.bottom)):0}if(typeof getComputedStyle!="function")return 0;for(let T=document.elementFromPoint?.(Math.round(C/2),m-2);T&&T.nodeType===1&&T!==document.body&&T!==document.documentElement;T=T.parentElement){if(!/fixed|sticky/.test(String(getComputedStyle(T).position)))continue;let P=T.getBoundingClientRect();if(P.height>0&&P.height<m*.4&&P.bottom>=m-4)return Math.max(0,Math.round(m-P.top))}return 0},it=(m,C,T)=>{for(let P of(w?q:document).elementsFromPoint?.(m,C)||[])if(!(P===z||z.contains?.(P)))for(let J=P;J&&J.nodeType===1&&J!==V&&J!==document.body;J=J.parentElement){let G=getComputedStyle(J);if(G.position!=="sticky"||!G.bottom||G.bottom==="auto")continue;let re=J.getBoundingClientRect();if(re.height>0&&re.height<T*.4)return re.top}return null},Be=m=>{let C=window.innerHeight||0,T=window.innerWidth||0;if(!C||!T||typeof getComputedStyle!="function")return m;let P=T>=900?24:16;for(let J=0;J<2;J++){let G=C-(m?m+12:P),re=[2,22,42].map($e=>it(T-P-22,G-$e,C)).filter($e=>$e!==null);if(!re.length)return m;m=Math.max(m,Math.round(C-Math.min(...re)))}return m},Ye=null,Mt=()=>{let m=Pe();m!==null&&m!==Ye&&(Ye=m,m>0?z.style.setProperty("--mwg-baixo",m+12+"px"):z.style.removeProperty("--mwg-baixo")),ie.isConnected!==!1&&!(z.parentNode&&A.parentNode&&k.parentNode)&&(ie.insertBefore(z,ie.firstChild||null),ie.insertBefore(A,z),ie.insertBefore(k,A),He?.observe?.(A));let C=ce.querySelector?.('[data-rolagem="fim"]'),T=C&&C.getClientRects().length?C:null;if(T!==de){de=T;let re=T?"Ir para o fim":"Ir para o come\xE7o";z.setAttribute("aria-label",re),z.setAttribute("title",re),U.setAttribute("d",T?X:K),T?W.setAttribute("data-rolagem-modo","fim"):W.removeAttribute("data-rolagem-modo")}if(!de)return W.removeAttribute("data-longe");W.setAttribute("data-longe",fe()>Z?"1":"0");let P=de.getBoundingClientRect(),J=ce.querySelector?.("[data-rolagem-pe]"),G=J&&J.getClientRects().length?J.getBoundingClientRect():null;z.style.setProperty("--mwg-fim-x",Math.round(P.left+P.width/2)+"px"),z.style.setProperty("--mwg-fim-y",(G?Math.max(0,Math.round((window.innerHeight||0)-G.top))+12:24)+"px")},Me=!1,De=()=>{if(Me)return;Me=!0;let m=()=>{Me=!1,Mt()};typeof requestAnimationFrame=="function"?requestAnimationFrame(m):m()};z.addEventListener("click",()=>{let C=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth";if(de)return Q(de)?de.scrollTo?.({top:de.scrollHeight,behavior:C}):oe.scrollTo?.({top:he().scrollHeight||0,behavior:C}),B(de);oe.scrollTo?.({top:0,behavior:C}),B(E())}),z.addEventListener("focusout",m=>{m.relatedTarget||B(E()||document.body)}),ie.insertBefore(z,A.nextSibling||null);let He=null;(w||!(typeof CSS<"u"&&CSS.supports?.("container-type","scroll-state")))&&typeof IntersectionObserver=="function"&&(He=new IntersectionObserver(m=>{for(let C of m)W?.setAttribute("data-rolado",C.isIntersecting?"0":"1")},w?{root:V}:void 0),He.observe(A));let Ct=typeof MutationObserver=="function"?new MutationObserver(De):null;Ct?.observe(w?q:document.body,{childList:!0,subtree:!0});let Et=w?V:window;Et.addEventListener?.("scroll",De,{passive:!0});let ea=w?q:document;return ea.addEventListener?.("scroll",De,{passive:!0,capture:!0}),window.addEventListener?.("resize",De),De(),()=>{He?.disconnect?.(),Ct?.disconnect?.(),Et.removeEventListener?.("scroll",De,{passive:!0}),ea.removeEventListener?.("scroll",De,{passive:!0,capture:!0}),window.removeEventListener?.("resize",De),W.removeAttribute?.("data-rolagem-modo"),W.removeAttribute?.("data-longe");for(let m of[ne,k,A,z])m.parentNode&&m.parentNode.removeChild(m)}}let N="script, style, input, textarea, .busca-rapida, .busca, .search-box, [data-busca-fora], nav, aside, .side, #side, .brand-head, .top-acts, #tabbar",F=q=>q.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();function Y(q,w,V="busca-rapida"){if(typeof CSS>"u"||!CSS.highlights||typeof Highlight>"u"||typeof Range>"u")return 0;CSS.highlights.delete(V);let ae=F(String(w||"")).replace(/\s+/g," ").trim();if(!ae||!q||!document.createTreeWalker)return 0;let ie=document.createTreeWalker(q,4),ne=[];for(let ee=ie.nextNode();ee;ee=ie.nextNode()){let j=ee.nodeValue||"";if(j.length<ae.length||!F(j).includes(ae))continue;let L=ee.parentElement;if(!L||L.closest(N))continue;let g=[],k=[];for(let D=0;D<j.length;D++){let U=F(j[D]);for(let oe=0;oe<U.length;oe++)g.push(U[oe]),k.push(D)}let A=g.join(""),z=A.indexOf(ae);for(;z!==-1;){let D=new Range;D.setStart(ee,k[z]),D.setEnd(ee,k[z+ae.length-1]+1),ne.push(D),z=A.indexOf(ae,z+ae.length)}}return ne.length&&CSS.highlights.set(V,new Highlight(...ne)),ne.length}window.realcarBusca=Y})();(function(){if(typeof window>"u"||window.abaNova)return;let i=/^\/(?:(?:app|hassio\/ingress)\/[^/]+|[a-z0-9]+_[a-z0-9_.-]+(?=\/|$))/,e=/^\/api\/hassio_ingress\//;function t(){let n=[];try{window.parent&&window.parent!==window&&n.push(window.parent)}catch{}try{window.top&&window.top!==window&&window.top!==window.parent&&n.push(window.top)}catch{}for(let l of n){let c;try{c=String(l.location.pathname)}catch{continue}if(e.test(c))return null;let p=i.exec(c);if(p)return l.location.origin+p[0]}return null}function a(n){let l=t();if(!l)return null;let c=String(n||"").trim();return!c||c==="/"?l:l+(c[0]==="/"?c:"/"+c)}function o(n){let l=n.composedPath?n.composedPath():[];for(let c of l)if(c&&c.nodeType===1&&c.hasAttribute("data-caminho"))return c;return null}function r(n){let l=a(n.getAttribute("data-caminho"));return l?(window.open(l,"_blank","noopener"),!0):!1}function s(n){n=n||document,!n.__abaNova&&(n.__abaNova=!0,n.addEventListener("mousedown",l=>{l.button===1&&o(l)&&t()&&l.preventDefault()},!0),n.addEventListener("auxclick",l=>{if(l.button!==1)return;let c=o(l);c&&r(c)&&(l.preventDefault(),l.stopPropagation())},!0),n.addEventListener("click",l=>{if(l.button!==0||!(l.ctrlKey||l.metaKey))return;let c=o(l);c&&r(c)&&(l.preventDefault(),l.stopImmediatePropagation())},!0))}window.abaNova={ligar:s,endereco:a}})();(function(){if(typeof window>"u"||window.dobrarTudo)return;let i=S=>`<svg class="dt-ic" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${S}</svg>`,e=i('<path d="m7 20 5-5 5 5"/><path d="m7 4 5 5 5-5"/>'),t=i('<path d="m7 15 5 5 5-5"/><path d="m7 9 5-5 5 5"/>'),a=S=>S.getClientRects().length>0,o=S=>S.getAttribute("aria-expanded")!=="false",r=S=>S.getRootNode();function s(S,R){for(let H=S.parentElement;H;H=H.parentElement){if(H.matches(R))return H;let y=H.querySelector(":scope > "+R);if(y)return y}return null}function n(S,R=r(S),H=null){let y=S.getAttribute("data-escopo"),O=y&&y[0]==="^"?H||s(S,y.slice(1)):y&&R.querySelector&&R.querySelector(y)||R;return!O||!O.querySelectorAll?[]:[...O.querySelectorAll(S.getAttribute("data-cabecas")||"[aria-expanded]")].filter(I=>I!==S&&I.hasAttribute("aria-expanded")&&a(I))}function l(S,R){return R.cabeca?S.querySelector(R.cabeca):!R.topo||!S.parentElement?null:[...S.parentElement.children].find(H=>H!==S&&H.matches(R.topo))||null}function c(S){let R=document.createElement("button");return R.type="button",R.className="dobrar-tudo",R.tabIndex=-1,R.hidden=!0,R.setAttribute("data-cabecas",S.cabecas),R.setAttribute("data-escopo","^"+S.janela),R}function p(S){for(let R of h.get(S)||[])for(let H of S.querySelectorAll(R.janela)){if(H.hasAttribute("data-sem-dobrar"))continue;let y=H.querySelector(".dobrar-linha > .dobrar-tudo");if(y&&!y.parentElement.classList.contains("dt-janela"))continue;let O=l(H,R);if(O){y&&y.parentElement.remove();for(let Z of H.querySelectorAll(".dobrar-tudo.dt-cab"))Z.parentElement!==O&&Z.remove();if(O.querySelector(":scope > .dobrar-tudo"))continue;let K=c(R);K.classList.add("dt-cab");let X=O.children[O.children.length-1];X&&X.tagName==="BUTTON"?O.insertBefore(K,X):O.appendChild(K);continue}if(y){if(y.parentElement.parentElement===H)continue;y.parentElement.remove()}let I=document.createElement("div");I.className="dobrar-linha dt-janela",I.appendChild(c(R)),H.prepend(I)}}let h=new WeakMap;function u(S){if(!(!S||!S.querySelectorAll)){p(S);for(let R of S.querySelectorAll(".dobrar-tudo")){let H=n(R,S),y=H.some(o),O=y?"Fechar tudo":"Abrir tudo",I=H.length<(Number(R.getAttribute("data-min"))||1);R.hidden!==I&&(R.hidden=I),R.getAttribute("tabindex")!=="-1"&&R.setAttribute("tabindex","-1"),R.getAttribute("data-estado")!==(y?"fechar":"abrir")&&(R.setAttribute("data-estado",y?"fechar":"abrir"),R.innerHTML=`${y?e:t}<span class="dt-l">${O}</span>`),R.title!==O&&(R.title=O),(R.classList.contains("dt-cab")||R.classList.contains("dt-rot"))&&R.getAttribute("aria-label")!==O&&R.setAttribute("aria-label",O)}}}async function v(S,R){let H=r(S),y=S.getAttribute("data-escopo")||"",O=y[0]==="^"?y.slice(1):"",I=O?[...H.querySelectorAll(O)].indexOf(s(S,O)):-1,K=()=>O?S.isConnected?s(S,O):H.querySelectorAll(O)[I]||null:null,X=R==="fechar"||R==="abrir"?R==="fechar":n(S,H).some(o),Z=S.hasAttribute("data-todas");Z&&await _(H,!0);let M=new Set;for(let N=0;N<400;N++){let F=K();if(O&&!F)break;let Y=n(S,H,F).find(q=>o(q)===X&&!M.has(q));if(!Y)break;M.add(Y),Y.click()}Z&&await _(H,!1),u(H),setTimeout(()=>u(H),80)}async function _(S,R){let H=new CustomEvent("dobrartudo-todas",{detail:{liga:R,espera:null}});S.dispatchEvent(H),H.detail.espera&&await H.detail.espera}let x=new WeakSet;function $(S,R={}){if(!S)return;if(R.janelas&&h.set(S,[...h.get(S)||[],...R.janelas]),x.has(S))return u(S);x.add(S);let H=!1,y=()=>{H||(H=!0,requestAnimationFrame(()=>{H=!1,u(S)}))};new MutationObserver(y).observe(S,{subtree:!0,childList:!0,attributes:!0,attributeFilter:["aria-expanded","hidden"]}),S.addEventListener("click",O=>{let I=O.target&&O.target.closest&&O.target.closest(".dobrar-tudo");I&&(O.preventDefault(),v(I))}),S.addEventListener("beforematch",O=>{let I=O.target&&O.target.closest&&O.target.closest(".fechada")?.querySelector('[aria-expanded="false"]');I&&I.click()}),y()}window.dobrarTudo={observar:$,rotular:u,alternar:v}})();(()=>{if(window.semPular)return;let i=1e3,e=null,t=null,a=!1,o=0,r=$=>$===document.scrollingElement||$===document.documentElement||$===document.body;function s($){for(let S=$;S&&(S=S.parentElement||S.parentNode&&S.parentNode.host||null,!(!S||r(S)));){let R=getComputedStyle(S).overflowY;if((R==="auto"||R==="scroll")&&S.scrollHeight>S.clientHeight)return S}return document.scrollingElement||document.documentElement}let n=$=>r($)?window:$,l=()=>!!e&&e.el.isConnected&&performance.now()<=e.ate;function c($,S){if(t&&t.p!==$&&p(),!t){let R=r($)?document.body:$;t={p:$,c:R,alvo:n($),base:parseFloat(getComputedStyle(R).paddingBottom)||0,px:0},t.alvo.addEventListener("scroll",_,{passive:!0})}t.px=Math.max(0,Math.round(S)),t.px?t.c.style.paddingBottom=`${t.base+t.px}px`:p()}function p(){t&&(t.c.style.removeProperty("padding-bottom"),e&&e.alvo===t.alvo||t.alvo.removeEventListener("scroll",_),t=null)}function h(){if(!t||l())return;let $=t.p,S=Math.floor($.scrollHeight-$.clientHeight-$.scrollTop);S>0&&c($,t.px-S)}function u(){e&&(e.alvo!==(t&&t.alvo)&&e.alvo.removeEventListener("scroll",_),e=null,clearTimeout(o),h())}function v(){if(!e)return;if(!l())return u();let $=Math.round(e.el.getBoundingClientRect().top-e.y0);if(Math.abs($)<2)return;let S=e.p,R=S.scrollTop+$-(S.scrollHeight-S.clientHeight);R>0&&c(S,(t&&t.p===S?t.px:0)+R),S.scrollTop+=$}function _(){v(),h()}function x($){if(!$||!$.getBoundingClientRect||a)return;a=!0,queueMicrotask(()=>a=!1),e&&u();let S=s($);e={el:$,y0:$.getBoundingClientRect().top,ate:performance.now()+i,p:S,alvo:n(S)},e.alvo.addEventListener("scroll",_,{passive:!0}),clearTimeout(o),o=setTimeout(u,i+50),requestAnimationFrame(()=>{v(),requestAnimationFrame(v)})}for(let $ of["wheel","touchmove","pointerdown"])window.addEventListener($,()=>e&&u(),{capture:!0,passive:!0});window.semPular={segurar:x,acertar:v,solta:u,_estado:()=>({s:e,folga:t})}})();(function(){"use strict";if(typeof window>"u"||window.semCorte)return;var i=".seg > button, .btn, .chip, .pick, .pk, .escolha",e=.8,t=.05,a=["sc-sem-ic","sc-quebra","sc-parte"],o="(min-width: 1000px)",r=8,s=6,n=.9,l=`.sc-linha { grid-template-columns: repeat(var(--sc-n), minmax(0, 1fr)) !important; }
.sc-duas { display: grid !important; grid-template-columns: repeat(2, minmax(0, 1fr)) !important; height: auto !important; }
.sc-duas > * { grid-column: auto !important; min-height: var(--sc-h, 0) !important; }
.sc-duas > :last-child:nth-child(odd) { grid-column: 1 / -1 !important; }
.sc-sem-ic > svg, .sc-sem-ic > .ic { display: none !important; }
.sc-quebra { white-space: normal !important; height: auto !important; text-overflow: clip !important; line-height: 1.15 !important; }
.sc-quebra * { white-space: normal !important; text-overflow: clip !important; }
.sc-parte, .sc-parte * { overflow-wrap: anywhere !important; word-break: break-word !important; }
`,c=new WeakMap,p=new WeakSet,h=new WeakMap;function u(g){return!!(g.textContent||"").trim()}function v(g){if(!g.ownerDocument||!g.ownerDocument.createRange)return!1;var k=getComputedStyle(g);if(k.textOverflow!=="ellipsis"||k.overflowX==="visible"||k.whiteSpace==="normal"||/flex|grid/.test(String(k.display)))return!1;var A=g.ownerDocument.createRange();if(A.selectNodeContents(g),!A.getBoundingClientRect)return!1;var z=["paddingLeft","paddingRight","borderLeftWidth","borderRightWidth"].reduce(function(D,U){return D+(parseFloat(k[U])||0)},0);return A.getBoundingClientRect().width>g.getBoundingClientRect().width-z+.05}function _(g){if(!g.getClientRects().length)return!1;if(g.scrollWidth>g.clientWidth+1||g.scrollHeight>g.clientHeight+2||v(g))return!0;var k=h.get(g);if(k&&k.alto&&g.classList.contains("sc-quebra")&&g.offsetHeight>k.alto+1)return!0;for(var A=g.querySelectorAll("*"),z=0;z<A.length;z++){var k=A[z];if(!(k.closest("svg")||k.closest("[data-sc-fora]"))){var D=k.clientWidth;if(D&&(k.scrollWidth>D+1||v(k)))return!0}}return!1}function x(g){return!g||g==="transparent"||/^rgba\(.*,\s*0\)$/.test(g)||/\/\s*0\)$/.test(g)}function $(g){return parseFloat(g.borderLeftWidth)>0&&g.borderLeftStyle!=="none"&&!x(g.borderLeftColor)?!0:!x(g.backgroundColor)||!!g.backgroundImage&&g.backgroundImage!=="none"}function S(g){var k=g.ownerDocument.createRange(),A=1/0,z=-1/0;function D(oe){for(var W=0;W<oe.length;W++)oe[W].width>0&&(A=Math.min(A,oe[W].left),z=Math.max(z,oe[W].right))}function U(oe){for(var W=oe.firstChild;W;W=W.nextSibling)if(W.nodeType===3){if(!String(W.nodeValue||"").trim()||!k.getClientRects)continue;k.selectNodeContents(W),D(k.getClientRects())}else if(W.nodeType===1){var ce=getComputedStyle(W);if(ce.display==="none"||ce.visibility==="hidden"||/absolute|fixed/.test(String(ce.position)))continue;!W.firstChild||String(W.localName).toLowerCase()==="svg"?D([W.getBoundingClientRect()]):U(W)}}return U(g),z>A?[A,z]:null}function R(g){if(!g.getClientRects().length||!g.ownerDocument||!g.ownerDocument.createRange)return!1;var k=getComputedStyle(g);if(!$(k))return!1;var A=S(g);if(!A)return!1;var z=g.getBoundingClientRect(),D=Math.min(s,(parseFloat(k.paddingLeft)||0)+(parseFloat(k.borderLeftWidth)||0)),U=Math.min(s,(parseFloat(k.paddingRight)||0)+(parseFloat(k.borderRightWidth)||0));return A[0]-z.left<D-.5||z.right-A[1]<U-.5}function H(g,k){k.antes||(k.antes=["font-size","min-height"].map(function(A){return[A,g.style.getPropertyValue(A),g.style.getPropertyPriority(A)]}))}function y(g){var k=h.get(g);k&&(a.forEach(function(A){g.classList.contains(A)&&g.classList.remove(A)}),k.antes&&k.antes.forEach(function(A){A[1]?g.style.setProperty(A[0],A[1],A[2]):g.style.removeProperty(A[0])}),h.delete(g))}function O(g,k,A,z){var D=h.get(g);if(D||(D={n:0,k:1,letra:0,antes:null},h.set(g,D)),k>=1&&!g.classList.contains("sc-quebra")){H(g,D);var U=z||g.offsetHeight;U&&(g.style.setProperty("min-height",U+"px","important"),D.alto=U),g.classList.add("sc-quebra")}k>=2&&D.k!==A&&(H(g,D),D.letra||(D.letra=parseFloat(getComputedStyle(g).fontSize)||0),D.letra&&g.style.setProperty("font-size",(D.letra*A).toFixed(2)+"px","important"),D.k=A),k>=3&&!g.classList.contains("sc-sem-ic")&&g.classList.add("sc-sem-ic"),k>=4&&!g.classList.contains("sc-parte")&&g.classList.add("sc-parte"),k>D.n&&(D.n=k)}function I(g,k,A){var z=g.map(function(D){return k>=1&&!D.classList.contains("sc-quebra")?D.offsetHeight:0});g.forEach(function(D,U){O(D,k,A,z[U])})}function K(g){return g.some(_)}function X(g){return g.some(R)}function Z(){return typeof window.matchMedia=="function"&&window.matchMedia(o).matches}function M(g){g.classList.remove("sc-linha"),g.style.removeProperty("--sc-n")}function N(g){return Math.max.apply(null,g.map(function(k){return k.offsetHeight}))}function F(g,k){if(!Z()||k.length<2||k.length>r||!g.classList||g.hasAttribute("data-sc-grade"))return!1;var A=Array.prototype.filter.call(g.children,function(D){return D.getClientRects().length});if(A.length!==k.length||A.some(function(D){return k.indexOf(D)<0}))return!1;var z=getComputedStyle(g).display;return z==="grid"||z==="inline-grid"}function Y(g,k){var A=g.classList&&g.classList.contains("sc-linha");if(!F(g,k))return A&&M(g),!1;if(A)return g.style.setProperty("--sc-n",String(k.length)),!K(k)&&!X(k)?!0:(M(g),!1);var z={};if(k.forEach(function(U){z[Math.round(U.getBoundingClientRect().top)]=1}),Object.keys(z).length<2)return!1;var D=N(k);return g.style.setProperty("--sc-n",String(k.length)),g.classList.add("sc-linha"),!K(k)&&!X(k)&&N(k)<=D+1?!0:(M(g),!1)}function q(g){if(!g.getClientRects().length||!g.ownerDocument||!g.ownerDocument.createRange)return!1;var k=g.ownerDocument.createRange();k.selectNodeContents(g);var A=k.getBoundingClientRect().width;return A>0&&A+2*s>g.getBoundingClientRect().width+.5}function w(g){g.classList.remove("sc-duas"),g.style.removeProperty("--sc-h")}function V(g,k){if(k.length<4||!g.classList||g.classList.contains("sc-linha")||g.hasAttribute("data-sc-grade"))return!1;var A=g.getAttribute("role")||"";if(A==="tablist")return!1;var z=getComputedStyle(g).display;if(!(z==="grid"||z==="inline-grid"||(z==="flex"||z==="inline-flex")&&(A==="radiogroup"||A==="group")))return!1;var D=Array.prototype.filter.call(g.children,function(W){return W.getClientRects().length});if(D.length!==k.length||D.some(function(W){return k.indexOf(W)<0}))return!1;var U=Math.round(k[0].getBoundingClientRect().top),oe=0;return k.forEach(function(W){Math.abs(Math.round(W.getBoundingClientRect().top)-U)<=1&&oe++}),oe>=3}function ae(g,k){if(g.classList&&g.classList.contains("sc-duas"))return!0;var A=window.innerWidth<=600;if(!V(g,k)||!k.some(function(D){return _(D)||A&&q(D)}))return!1;var z=Math.round(k[0].getBoundingClientRect().height);return z>=30&&g.style.setProperty("--sc-h",z+"px"),g.classList.add("sc-duas"),!0}function ie(g,k,A){for(I(g,k,A);k<4&&(K(g)||A-t>=n-1e-9&&X(g));)k===1?(k=2,A===1&&(A=1-t)):A-t>=e-1e-9?A=Math.round((A-t)*100)/100:k===2?(k=3,A=1):k=4,I(g,k,A)}function ne(g){var k=c.get(g);return k||(k={botoes:i,pedido:!1,tudo:!0,mo:null,folha:null,tag:null,largura:-1},c.set(g,k)),k}function ee(g,k){if(g.nodeType!==9&&"adoptedStyleSheets"in g&&typeof CSSStyleSheet=="function"){if(k.folha&&g.adoptedStyleSheets.indexOf(k.folha)>=0)return;try{var A=k.folha||new CSSStyleSheet;k.folha||A.replaceSync(l),k.folha=A,g.adoptedStyleSheets=g.adoptedStyleSheets.concat([A]);return}catch{k.folha=null}}var z=g.nodeType===9?g.head||g.documentElement:g;if(!(k.tag&&k.tag.parentNode===z)){var D=g.nodeType===9?g:g.ownerDocument||document;k.tag=D.createElement("style"),k.tag.setAttribute("data-semcorte",""),k.tag.textContent=l,z.appendChild(k.tag)}}function j(g,k){k===void 0&&(k=!0);var A=ne(g);ee(g,A),k&&(Array.prototype.forEach.call(g.querySelectorAll(".sc-linha"),M),Array.prototype.forEach.call(g.querySelectorAll(".sc-duas"),w));var z=new Map;Array.prototype.forEach.call(g.querySelectorAll(A.botoes),function(U){if(U.closest("[data-sc-fora]")||!u(U))return y(U);k&&y(U);var oe=U.parentNode;z.has(oe)||z.set(oe,[]),z.get(oe).push(U)});var D=0;return z.forEach(function(U,oe){var W=0,ce=1;if(U.forEach(function(E){var B=h.get(E);B&&B.n>W&&(W=B.n),B&&B.k<ce&&(ce=B.k)}),!(!W&&Y(oe,U))){var de=!W&&ae(oe,U);if(W)ie(U,W,ce);else if(K(U)||!de&&X(U))ie(U,1,1);else{de&&D++;return}D++}}),A.mo&&A.mo.takeRecords(),D}function L(g,k){if(!g||p.has(g))return;var A=ne(g);k&&k.botoes&&(A.botoes=k.botoes),p.add(g);var z=window.requestAnimationFrame?function(W){window.requestAnimationFrame(W)}:function(W){setTimeout(W,16)};function D(W){W&&(A.tudo=!0),!A.pedido&&(A.pedido=!0,z(function(){var ce=A.tudo;A.pedido=!1,A.tudo=!1;try{j(g,ce)}catch{A.tudo=!0}}))}typeof MutationObserver=="function"&&(A.mo=new MutationObserver(function(){D(!1)}),A.mo.observe(g,{subtree:!0,childList:!0,characterData:!0,attributes:!0,attributeFilter:["class","hidden","open","aria-pressed","aria-expanded"]}));var U=g.host||g.documentElement;typeof ResizeObserver=="function"&&U&&new ResizeObserver(function(W){var ce=Math.round(W[0].contentRect.width);ce!==A.largura&&(A.largura=ce,D(!0))}).observe(U);var oe=g.nodeType===9?g:g.ownerDocument;oe&&oe.fonts&&oe.fonts.ready&&oe.fonts.ready.then(function(){D(!0)},function(){}),D(!0)}window.semCorte={observar:L,conferir:j,corta:_,encosta:R,SELETOR:i}})();var fn=typeof HTMLElement>"u"?class{}:HTMLElement,lo=class extends fn{set html(e){let t=String(e??"");this.shadowRoot||this.attachShadow({mode:"open"}),this._html!==t&&(this._html=t,this.shadowRoot.innerHTML=t)}get html(){return this._html||""}};typeof customElements<"u"&&!customElements.get("rel-corpo")&&customElements.define("rel-corpo",lo);function Ti(i){let e=i&&i.currentTarget;if(!e||!e.href)return!1;try{let t=window.top.document,a=t.createElement("a");return a.href=e.href,a.download=e.getAttribute("download")||"",a.target="_blank",a.style.display="none",t.body.appendChild(a),a.dispatchEvent(new MouseEvent("click")),t.body.removeChild(a),i.preventDefault(),!0}catch{return!1}}function Oi(i){let e=/<main\b[^>]*>/.exec(String(i||"")),t=(a,o)=>{let r=e&&new RegExp(`\\sdata-${a}="([^"]*)"`).exec(e[0]);if(!r)return o;let s=r[1].replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&amp;/g,"&");try{return JSON.parse(s)}catch{return o}};return{escolhas:t("escolhas",null),faltam:t("faltam",[])}}function Pi(i){let t={};try{let a=document.createElement("canvas");a.width=a.height=48;let o=a.getContext("2d",{willReadFrequently:!0});for(let r of i||[]){o.clearRect(0,0,48,48),o.font='38px "Noto Color Emoji","Apple Color Emoji","Segoe UI Emoji","Twemoji Mozilla",sans-serif',o.textAlign="center",o.textBaseline="middle",o.fillStyle="#141a22",o.fillText(r,48/2,48/2+2);let s=o.getImageData(0,0,48,48).data,n=!1;for(let c=3;c<s.length;c+=4)if(s[c]>8){n=!0;break}if(!n)continue;let l="";for(let c=0;c<s.length;c++)l+=String.fromCharCode(s[c]);t[r]=btoa(l)}}catch{return{}}return t}var Ue=[{id:"manha",label:"Manh\xE3",icon:"sunrise"},{id:"tarde",label:"Tarde",icon:"sun"},{id:"noite",label:"Noite",icon:"moon"}],gn={manha:"05:00",tarde:"12:00",noite:"18:00"},Di=["pautado","quadriculado","pontilhado","liso"],bt=i=>String(i).padStart(2,"0"),zi=/^([01]?\d|2[0-3]):([0-5]\d)$/;var We=i=>{let e=zi.exec(i||"");return e?`${bt(Number(e[1]))}:${e[2]}`:null},gt=i=>{let e=zi.exec(i||"");return e?Number(e[1])*60+Number(e[2]):null},pt=i=>`${bt(Math.floor(i/60))}:${bt(i%60)}`,po=[0,60,120,180,240,360,480],bn=i=>Number.isInteger(i)&&i>=5&&i<=1440&&i%5===0,co=i=>i&&bn(i.dur)?i.dur:0,fa=i=>i<60?`${i} min`:i%60?`${Math.floor(i/60)} h ${bt(i%60)}`:`${i/60} h`,vn=i=>i.some(e=>!e.dur)?0:Math.max(...i.map(e=>e.dur)),Lt=i=>i.getHours()*60+i.getMinutes();function Ne(i){return{...gn,...i&&i.periods||{}}}var Nt=i=>String(i||"").normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().replace(/\s+/g," ").trim(),ze=(i,e)=>Nt(i)===Nt(e),jt=i=>{let e=typeof i=="string"?i.replace(/\s+/g," ").trim().slice(0,80):"";return Nt(e)==="todos"?"":e},ho=(i,e="")=>!!i&&!i.archived&&(!e||!i.owner||ze(i.owner,e));function vt(i,e){let t=Ue.map(o=>({id:o.id,min:gt(e[o.id])})).filter(o=>o.min!=null);t.sort((o,r)=>o.min-r.min);let a=t[t.length-1];for(let o of t)o.min<=i&&(a=o);return a?a.id:"manha"}var Ri={page:0,time:1,period:2};function ga(i,{person:e=""}={}){let t=Ne(i),a=i&&i.app&&i.app.owners_off===!0?"":e,o=(i&&i.blocks||[]).filter(l=>ho(l,a)),r=new Map(o.map((l,c)=>[l.id,l.order!=null?l.order:c])),s=[];for(let l of o){for(let c of l.periods||[]){let p=gt(t[c]);p!=null&&s.push({min:p,block:l.id,page:null,kind:"period",period:c,dur:co(l)})}for(let c of l.times||[]){let p=gt(c);p!=null&&s.push({min:p,block:l.id,page:null,kind:"time",dur:co(l)})}}for(let l of i&&i.pages||[])if(r.has(l.block))for(let c of l.times||[]){let p=gt(c);p!=null&&s.push({min:p,block:l.block,page:l.id,kind:"page",dur:co(l)})}s.sort((l,c)=>l.min-c.min||Ri[l.kind]-Ri[c.kind]||r.get(l.block)-r.get(c.block));let n=new Set;return s.filter(l=>{let c=`${l.min}|${l.block}|${l.page||""}`;return n.has(c)?!1:(n.add(c),!0)})}function Bt(i,e){if(!i.length)return null;let t=null;for(let s of i)s.min<=e&&(t=s.min);t==null&&(t=i[i.length-1].min);let a=(e-t+1440)%1440,o=i.filter(s=>s.min===t&&(!s.dur||a<s.dur));if(!o.length)return null;let r=vn(o);return{min:t,entries:o,main:o[0],end:r?(t+r)%1440:null}}function Ii(i,e){let t=Bt(i,e);return t?t.entries.length:0}function Fi(i,e){if(!i.length)return null;let t=[...new Set(i.map(s=>s.min))],a=t.find(s=>s>e),o=a??t[0];if(t.length===1&&Bt(i,e))return null;let r=i.filter(s=>s.min===o);return{min:o,entries:r,main:r[0],tomorrow:a==null}}function uo(i){let e=[];for(let t of i){let a=e[e.length-1];a&&a.min===t.min?a.entries.push(t):e.push({min:t.min,entries:[t],main:t})}return e}function mo(i,e,t=3){let a=uo(i);if(!a.length)return[];let o=Bt(i,e),r=o?a.findIndex(n=>n.min===o.min):a.findIndex(n=>n.min>e);r<0&&(r=0);let s=[];for(let n=0;n<Math.min(t,a.length);n++){let l=a[(r+n)%a.length];s.push(n===0&&o?{...l,entries:o.entries,main:o.main,now:!0,yesterday:l.min>e,tomorrow:!1,end:o.end}:{...l,now:!1,yesterday:!1,tomorrow:l.min<=e})}return s}function Ni(i,e=new Date,t=!0){let a=Lt(e),o=new Date(e.getFullYear(),e.getMonth(),e.getDate());return t&&i>a&&o.setDate(o.getDate()-1),!t&&i<=a&&o.setDate(o.getDate()+1),`${o.getFullYear()}-${bt(o.getMonth()+1)}-${bt(o.getDate())}T${pt(i)}`}var ht=["vermelho","laranja","verde","azul","lilas"];var va=ht.join("|"),fo=()=>new RegExp(`\\*\\*(?=\\S)([^\\n]*?\\S)\\*\\*|\\+\\+(?=\\S)([^\\n]*?\\S)\\+\\+|\\{(${va}):([^{}\\n]+)\\}`,"g"),ji={negrito:"**",maior:"++"},xa=i=>i.replace(/[*+]/g,"\\$&"),Ht=i=>fo().test(String(i||""));function _t(i,e=0,t={}){let a=String(i||""),o=[],r=fo(),s=0,n,l=(c,p)=>{p>c&&o.push({text:a.slice(c,p),start:e+c,bold:!!t.bold,big:!!t.big,color:t.color||""})};for(;n=r.exec(a);)l(s,n.index),n[1]!=null?o.push(..._t(n[1],e+n.index+2,{...t,bold:!0})):n[2]!=null?o.push(..._t(n[2],e+n.index+2,{...t,big:!0})):o.push(..._t(n[4],e+n.index+n[3].length+2,{...t,color:n[3]})),s=n.index+n[0].length;return l(s,a.length),o}function _a(i,e={}){let t=String(i||""),a=[],o=fo(),r=0,s,n=(l,c,p)=>l&&a.push({text:l,mark:c,bold:!!p.bold,big:!!p.big,color:p.color||""});for(;s=o.exec(t);){if(n(t.slice(r,s.index),!1,e),s[1]!=null||s[2]!=null){let l=s[1]!=null?"**":"++",c={...e,[s[1]!=null?"bold":"big"]:!0};n(l,!0,c),a.push(..._a(s[1]!=null?s[1]:s[2],c)),n(l,!0,c)}else{let l={...e,color:s[3]};n(`{${s[3]}:`,!0,l),a.push(..._a(s[4],l)),n("}",!0,l)}r=s.index+s[0].length}return n(t.slice(r),!1,e),a}var Bi=i=>_t(i).map(e=>e.text).join("");function Li(i,e,t,a){let r=i.slice(e,t).split(`
`).map(s=>{let n=/^(\s*)([\s\S]*?)(\s*)$/.exec(s);return n[2]?n[1]+a(n[2])+n[3]:s}).join(`
`);return{text:i.slice(0,e)+r+i.slice(t),s:e,e:e+r.length}}function xt(i,e,t,a){i=String(i||""),e=Math.max(0,Math.min(e,i.length)),t=Math.max(e,Math.min(t,i.length));let o=i.slice(e,t),r=ht.includes(a)?a:"",s=ji[a];if(s)return i.slice(e-2,e)===s&&i.slice(t,t+2)===s?{text:i.slice(0,e-2)+o+i.slice(t+2),s:e-2,e:t-2}:new RegExp(`^${xa(s)}[\\s\\S]+${xa(s)}$`).test(o)?{text:i.slice(0,e)+o.slice(2,-2)+i.slice(t),s:e,e:t-4}:e===t?{text:`${i.slice(0,e)}${s}${s}${i.slice(t)}`,s:e+2,e:e+2}:Li(i,e,t,h=>`${s}${h}${s}`);if(!r&&a!=="sem-cor")return{text:i,s:e,e:t};let n=/\{([a-z]+):$/.exec(i.slice(Math.max(0,e-12),e));if(n&&ht.includes(n[1])&&i[t]==="}"){let h=e-n[0].length;if(!r||r===n[1])return{text:i.slice(0,h)+o+i.slice(t+1),s:h,e:h+o.length};let u=`{${r}:`;return{text:i.slice(0,h)+u+o+i.slice(t),s:h+u.length,e:h+u.length+o.length}}let l=new RegExp(`^\\{(${va}):([^{}\\n]+)\\}$`).exec(o);if(l){if(!r||r===l[1])return{text:i.slice(0,e)+l[2]+i.slice(t),s:e,e:e+l[2].length};let h=`{${r}:${l[2]}}`;return{text:i.slice(0,e)+h+i.slice(t),s:e,e:e+h.length}}let c=o.replace(new RegExp(`\\{(?:${va}):([^{}\\n]+)\\}`,"g"),"$1");if(!r)return{text:i.slice(0,e)+c+i.slice(t),s:e,e:e+c.length};if(e===t){let h=`{${r}:`;return{text:`${i.slice(0,e)}${h}}${i.slice(t)}`,s:e+h.length,e:e+h.length}}let p=i.slice(0,e)+c+i.slice(t);return Li(p,e,e+c.length,h=>`{${r}:${h.replace(/[{}]/g,"")}}`)}var ba=/[\p{L}\p{M}\p{N}_]/u;function Hi(i,e,t){i=String(i||""),e=Math.max(0,Math.min(e,i.length));let a=ht.includes(t)?t:"",o=ji[t];if(!o&&!a&&t!=="sem-cor")return{text:i,s:e,e};let r=o?new RegExp(`${xa(o)}(?=\\S)([^\\n]*?\\S)${xa(o)}`,"g"):new RegExp(`\\{(${va}):([^{}\\n]+)\\}`,"g"),s;for(;s=r.exec(i);){let u=s.index,v=u+s[0].length;if(e<u||e>v||e===u&&u>0&&ba.test(i[u-1])||e===v&&v<i.length&&ba.test(i[v]))continue;let _=o?2:s[1].length+2,x=o?s[1]:s[2],$=H=>Math.max(u,Math.min(u+x.length,H-_));if(o||!a||a===s[1])return{text:i.slice(0,u)+x+i.slice(v),s:$(e),e:$(e)};let S=`{${a}:${x}}`,R=e+(a.length-s[1].length);return{text:i.slice(0,u)+S+i.slice(v),s:Math.max(u,R),e:Math.max(u,R)}}if(!a&&t==="sem-cor")return{text:i,s:e,e};if(t==="maior"){let u=i.lastIndexOf(`
`,e-1)+1,v=i.indexOf(`
`,e)<0?i.length:i.indexOf(`
`,e),_=i.slice(u,v);if(!_.trim())return xt(i,e,e,t);let x=_.length-_.trimStart().length,$=xt(i,u+x,u+_.trimEnd().length,t),S=e<u+x?e:e+2;return{text:$.text,s:S,e:S}}let n=e,l=e;for(;n>0&&ba.test(i[n-1]);)n--;for(;l<i.length&&ba.test(i[l]);)l++;if(n===l)return xt(i,e,e,t);let c=xt(i,n,l,t),p=c.text.indexOf(i.slice(n,l),n)-n,h=e+Math.max(0,p);return{text:c.text,s:h,e:h}}var Vi=120,xn=/[.,;:!?…'"»”’*]$/,wa=/\[([^[\]\n]{1,200})\]\((https?:\/\/[^\s()<>]+(?:\([^\s()<>]*\)[^\s()<>]*)*)\)|((?:https?:\/\/|www\.)[^\s<>"]+)/gi,ya=(i,e)=>i.split(e).length-1;function Vt(i){let e;try{e=new URL(i)}catch{return null}if(e.protocol!=="http:"&&e.protocol!=="https:")return null;let t=e.hostname;return!t||!t.includes(".")&&t!=="localhost"||t.split(".").some(a=>!a||/^-|-$/.test(a))?null:e.href}function _n(i){let e=i;for(;;){let t=e.slice(-1);if(xn.test(e))e=e.slice(0,-1);else if(t===")"&&ya(e,"(")<ya(e,")"))e=e.slice(0,-1);else if(t==="]"&&ya(e,"[")<ya(e,"]"))e=e.slice(0,-1);else break}return e}var wn=i=>{try{return decodeURIComponent(i)}catch{return i}},wt=(i,e)=>i.length>e?`${i.slice(0,e-1).trimEnd()}\u2026`:i;function yn(i){try{return new URL(i).hostname.replace(/^www\./,"")}catch{return""}}function $n(i){let e;try{e=new URL(i)}catch{return wt(String(i||""),32)}let t=e.host.replace(/^www\./,""),a=["q","query","search_query","p","k"].map(s=>e.searchParams.get(s)).find(s=>s&&s.trim());if(a)return wt(`${t} \xB7 ${a.trim().replace(/\s+/g," ")}`,40);let o=e.pathname.split("/").filter(Boolean).map(wn);if(!o.length)return wt(t+(e.search||e.hash?"/\u2026":""),36);let r=o.length>1?`${t}/\u2026/${o[o.length-1]}`:`${t}/${o[0]}`;return wt(r+(r.length<36&&(e.search||e.hash)?"\u2026":""),36)}function $a(i){let e=String(i||""),t=[],a=0,o=s=>{s>a&&t.push({type:"text",text:e.slice(a,s),start:a})};wa.lastIndex=0;let r;for(;r=wa.exec(e);){let s=r.index,n=s+r[0].length,l=null,c="";if(r[2]){if(l=Vt(r[2]),c=r[1].replace(/\s+/g," ").trim(),!c||!l){wa.lastIndex=s+1;continue}}else{if(s>0&&/[\p{L}\p{N}@/]/u.test(e[s-1]))continue;let p=_n(r[3]);n=s+p.length,/^www\./i.test(p)?l=p.length>4?Vt(`https://${p}`):null:l=Vt(p),wa.lastIndex=n}l&&(o(s),t.push({type:"link",url:l,name:wt(c,Vi),label:c?wt(c,40):$n(l),start:s,end:n}),a=n)}return o(e.length),t}var go=i=>$a(i).some(e=>e.type==="link");function Oe(i,{domain:e=!1,marks:t=!1}={}){return $a(i).map(a=>a.type==="text"?t?a.text:Bi(a.text):a.name?e?`${a.name} (${yn(a.url)})`:a.name:a.label).join("")}function Ui(i){let e=String(i||"").trim();return!e||/\s/.test(e)?null:/^https?:\/\//i.test(e)?Vt(e):/^[a-z][a-z0-9+.-]*:/i.test(e)&&!/^[^:/]+:\d+(\/|$)/.test(e)?null:Vt(`https://${e.replace(/^\/+/,"")}`)}function Wi(i,e=""){let t=String(e||"").replace(/[[\]]/g,"").replace(/\s+/g," ").trim().slice(0,Vi);return t?`[${t}](${String(i).replace(/\(/g,"%28").replace(/\)/g,"%29")})`:i}var Se=i=>(i||"").normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase(),Ie=i=>((i||"").split(`
`).find(e=>e.trim())||"").trim();function bo(i,e){let t=String(i||"").replace(/\s+$/,"");return t?`${t}
${e}`:String(e)}var Yi=(i,e,t="")=>bo(i,Wi(e,t)),Ji=/^([ \t]*)(☐|☑|\[ \]|\[[xX]\])[ \t]?/,Ut="\u2610",Ki="\u2611";function et(i){let e=Ji.exec(String(i||""));return e?{indent:e[1],done:e[2]===Ki||/x/i.test(e[2]),len:e[0].length}:null}var vo=i=>String(i||"").split(`
`).some(e=>Ji.test(e));function Xi(i,e){let t=String(i||"").split(`
`),a=t[e]!=null?et(t[e]):null;return a?(t[e]=`${a.indent}${a.done?Ut:Ki} ${t[e].slice(a.len)}`,t.join(`
`)):String(i||"")}function xo(i,e,t){let a=new Set((i||[]).map(o=>o.color));return e.find(o=>!a.has(o))||t}var Aa=864e5,yo=30,Sa=60,Ma=14,kn=7,Zi=7,Yt=30,$o=16,An=14,Sn=4;var _o=8,Mn=["jan","fev","mar","abr","mai","jun","jul","ago","set","out","nov","dez"],ko=i=>String(i).padStart(2,"0"),yt=i=>{let e=new Date(i);return`${e.getFullYear()}-${ko(e.getMonth()+1)}-${ko(e.getDate())}`},kt=i=>{let[e,t,a]=i.split("-").map(Number);return new Date(e,t-1,a)},Wt=(i,e)=>Math.round((kt(e)-kt(i))/Aa),wo=(i,e)=>{let t=kt(i);return t.setDate(t.getDate()+e),yt(t.getTime())},Cn=i=>yt(i).slice(0,7),ka=(i,e)=>String(i.nome).localeCompare(String(e.nome),"pt-BR");function En(i){let e=[];for(let t of String(i||"").split(`
`)){let a=et(t);if(!a)continue;let o=t.slice(a.len).replace(/\s+/g," ").trim().slice(0,200);o&&e.push({texto:o,feito:a.done})}return e}function qn(i,e){let t=2166136261,a=String(e||"");for(let o=0;o<a.length;o++)t^=a.charCodeAt(o),t=Math.imul(t,16777619)>>>0;return`${i}:${t.toString(36)}`}function Tn(i){let e=i&&typeof i=="object"?i:{};return{desde:typeof e.desde=="string"?e.desde:"",edicoes:Array.isArray(e.edicoes)?e.edicoes.filter(t=>Array.isArray(t)&&typeof t[0]=="string"):[],marcas:Array.isArray(e.marcas)?e.marcas.filter(t=>Array.isArray(t)&&typeof t[0]=="string"):[],checks:e.checks&&typeof e.checks=="object"?e.checks:{}}}var Gi=(i,e)=>Math.max(0,...e.map(t=>Number(t.updated)||Number(t.created)||0))||Number(i.updated)||Number(i.created)||0;function Qi(i,{now:e=Date.now(),ownersOn:t=!0,who:a="*",includeArchived:o=!1,hist:r=null,blocos:s=null}={}){let n=Array.isArray(i&&i.blocks)?i.blocks:[],l=Array.isArray(i&&i.pages)?i.pages:[],c=Tn(r),p=yt(e),h=E=>!t||!a||a==="*"?!0:a==="__casa__"?!E.owner:(E.owner||"")===a,u=n.filter(E=>h(E)&&(!s||s.has(E.id))),v=u.filter(E=>o||!E.archived),_=u.filter(E=>!E.archived),x=new Map(u.map(E=>[E.id,[]]));for(let E of l)x.has(E.block)&&x.get(E.block).push(E);let $=E=>x.get(E.id)||[],S=new Set(v.map(E=>E.id)),R=!s&&(!t||!a||a==="*"),H=new Set(n.map(E=>E.id)),y=E=>S.has(E)||R&&!H.has(E),O=_.map(E=>{let B=Gi(E,$(E));return{id:E.id,nome:E.name,cor:E.color||"lilas",dias:B?Math.max(0,Math.floor((e-B)/Aa)):0}}).filter(E=>E.dias>=yo).sort((E,B)=>B.dias-E.dias||ka(E,B)),I=new Map,K=new Map;for(let E of v)for(let B of $(E)){let Q=new Set([B.created,B.updated].filter(he=>Number(he)>0).map(he=>yt(Number(he))));for(let he of Q)I.set(he,(I.get(he)||0)+1)}for(let[E,B,,Q]of c.edicoes)y(B)&&K.set(E,(K.get(E)||0)+(Number(Q)||1));let X=new Map(I);for(let[E,B]of K)X.set(E,Math.max(B,X.get(E)||0));let Z=[...X.keys()].filter(E=>E<=p&&X.get(E)>0).sort(),M=Z.length?Z[Z.length-1]:"",N=M?Wt(M,p):null,F={},Y=0,q=0;for(let[E,B]of X){if(E>p)continue;F[E.slice(0,7)]=(F[E.slice(0,7)]||0)+B;let Q=Wt(E,p);Q<7?Y+=B:Q<14&&(q+=B)}let w=wo(p,-($o-1)*7-kt(p).getDay()),V=[],ae=0,ie=0;for(let E=0;E<$o;E++){let B=[];for(let Q=0;Q<7;Q++){let he=wo(w,E*7+Q);if(he>p){B.push(null);continue}let fe=X.get(he)||0;ae+=1,fe&&(ie+=1),B.push({dia:he,n:fe})}V.push(B)}let ne=new Map,ee=(E,B)=>ne.set(E,Math.max(ne.get(E)||0,B));for(let[E,B]of[...c.edicoes,...c.marcas])ee(B,kt(E).getTime()+Aa-1);let j=new Map(l.map(E=>[E.id,E.block]));for(let[E,B]of Object.entries(i&&i.marks||{})){let Q=B&&typeof B.at=="string"?new Date(`${B.at}:00`).getTime():NaN;j.has(E)&&Number.isFinite(Q)&&ee(j.get(E),Q)}let L=new Map;for(let E of ga(i||{},{person:""}))L.has(E.block)||L.set(E.block,new Set),L.get(E.block).add(E.min);let g=[];for(let E of _){let B=L.get(E.id);if(!B||!B.size)continue;let Q=Math.max(Gi(E,$(E)),Number(E.created)||0,ne.get(E.id)||0),he=0,fe=yt(Q||e);for(let Pe=0;Pe<=400&&fe<=p;Pe++,fe=wo(fe,1)){let Re=kt(fe);for(let it of B){let Be=new Date(Re.getFullYear(),Re.getMonth(),Re.getDate(),Math.floor(it/60),it%60).getTime();Be>Q&&Be<=e&&(he+=1)}}he>=kn&&g.push({id:E.id,nome:E.name,cor:E.color||"lilas",vezes:he,dias:Math.max(0,Math.floor((e-Q)/Aa)),porDia:B.size})}g.sort((E,B)=>B.vezes-E.vezes||ka(E,B));let k=[];for(let E of v)for(let B of $(E))for(let Q of En(B.text)){if(Q.feito)continue;let he=qn(B.id,Q.texto),fe=c.checks[he],Pe=Array.isArray(fe)&&typeof fe[0]=="string"?fe[0]:yt(Number(B.updated)||Number(B.created)||e);k.push({chave:he,bloco:E.id,nome:E.name,cor:E.color||"lilas",folha:B.id,texto:Q.texto,desde:Pe,dias:Math.max(0,Wt(Pe,p))})}k.sort((E,B)=>B.dias-E.dias||ka(E,B));let A=k.filter(E=>E.dias>=Yt).length,z=new Date(e),D=[],U=new Map;for(let E=5;E>=0;E--){let B=new Date(z.getFullYear(),z.getMonth()-E,1),Q={ym:`${B.getFullYear()}-${ko(B.getMonth()+1)}`,label:Mn[B.getMonth()],folhas:0};D.push(Q),U.set(Q.ym,Q)}for(let E of v)for(let B of $(E)){let Q=U.get(Cn(Number(B.created)||Number(B.updated)||0));Q&&(Q.folhas+=1)}let oe=new Map;for(let[E,B,Q,he]of c.edicoes){if(!Q||!y(B)||E>p)continue;let fe=7-Math.floor(Wt(E,p)/7);fe<0||fe>7||(oe.has(Q)||oe.set(Q,{nome:Q,semanas:[0,0,0,0,0,0,0,0]}),oe.get(Q).semanas[fe]+=Number(he)||1)}let W=[...oe.values()].map(E=>({...E,ultimas4:E.semanas.slice(4).reduce((B,Q)=>B+Q,0),antes4:E.semanas.slice(0,4).reduce((B,Q)=>B+Q,0)})).sort((E,B)=>B.ultimas4-E.ultimas4||ka(E,B)),ce=!c.desde||Wt(c.desde,p)<An,de=new Set([...W.map(E=>E.nome),..._.map(E=>E.owner).filter(Boolean)].map(Nt));return{resumo:{blocos:v.length,arquivados:u.filter(E=>!!E.archived).length,folhas:v.reduce((E,B)=>E+$(B).length,0),parados:O.filter(E=>E.dias>Sa).length,semEscrever:N,itensVelhos:A,abremSemEscrita:g.length},parados:O,habito:{semanas:V,ultimoDia:M,diasSemEscrever:N,diasEscritos:ie,diasNoCalendario:ae,porMes:F,semana:Y,semanaAntes:q},semEscrita:g,abertos:k,ritmo:D,pessoas:t?W:[],pessoasCasa:t?de.size:0,juntando:ce}}var $t=(i,e,t)=>`${i} ${i===1?e:t}`,On=i=>`${i.slice(8,10)}/${i.slice(5,7)}`,es=i=>i<=0?0:i===1?1:i===2?2:i<=4?3:4;function Ao(i){let e=i.resumo,t=e.semEscrever;return[{id:"parados",titulo:"Parados",ic:"archive",valor:String(e.parados),nota:`h\xE1 mais de ${Sa} dias`,ruim:e.parados>0},{id:"sem_escrever",titulo:"Sem escrever",ic:"pen-line",valor:t==null?"\u2014":$t(t,"dia","dias"),nota:t==null?"nenhuma folha":t>=Ma?"di\xE1rio parado":"desde a \xFAltima folha",ruim:t!=null&&t>=Ma},{id:"itens",titulo:"Itens abertos",ic:"list-checks",valor:String(e.itensVelhos),nota:`h\xE1 ${Yt} dias ou mais`,ruim:e.itensVelhos>0}]}function Pn(i){let e=i.slice(0,4).map(r=>r.folhas),t=e.reduce((r,s)=>r+s,0)/e.length,a=i[4].folhas;if(t<1)return{sinal:"neutro",sub:"Folhas novas por m\xEAs"};let o=`${(Math.round(t*10)/10).toLocaleString("pt-BR")} por m\xEAs`;return a>=t?{sinal:"bom",sub:`${i[4].label}: na m\xE9dia ou acima (${o})`}:a<t/2?{sinal:"ruim",sub:`${i[4].label}: menos da metade da m\xE9dia (${o})`}:{sinal:"neutro",sub:`${i[4].label}: abaixo da m\xE9dia (${o})`}}var ts=(i,e)=>e>=Sn&&i<e/2;function Rn(i){if(i.juntando||!i.pessoas.length)return{sinal:"neutro",sub:""};let e=i.pessoas.reduce((r,s)=>r+s.ultimas4,0),t=i.pessoas.reduce((r,s)=>r+s.antes4,0),a=`${$t(e,"folha","folhas")} nas \xFAltimas 4 semanas (antes, ${t})`;if(ts(e,t))return{sinal:"ruim",sub:`A escrita caiu: ${a}`};let o=i.pessoas.filter(r=>r.ultimas4>0);return o.length===1&&i.pessoasCasa>1?{sinal:"ruim",sub:`S\xF3 ${o[0].nome} escreveu nas \xFAltimas 4 semanas`}:e>=t?{sinal:"bom",sub:a}:{sinal:"neutro",sub:`Abaixo das 4 semanas de antes: ${a}`}}function as(i,{ownersOn:e=!0}={}){let t=i.resumo,a=i.habito,o=(s,n)=>s.slice(0,_o).map(n),r=[{id:"parados",titulo:"Blocos parados",ic:"archive",pergunta:"Que blocos est\xE3o sem ningu\xE9m escrever h\xE1 mais tempo?",sinal:t.parados?"ruim":i.parados.length?"neutro":"bom",sub:t.parados?`${$t(t.parados,"bloco parado","blocos parados")} h\xE1 mais de ${Sa} dias`:`Sem escrita h\xE1 ${yo} dias ou mais`,linhas:o(i.parados,s=>({id:s.id,nome:s.nome,cor:s.cor,valor:s.dias,texto:`${s.dias} dias`,ruim:s.dias>Sa})),mais:Math.max(0,i.parados.length-_o),vazio:`Nenhum bloco sem escrita h\xE1 ${yo} dias ou mais.`},{id:"habito",titulo:"H\xE1bito de escrita",ic:"calendar-days",pergunta:"Em que dias algu\xE9m escreveu ou mudou uma folha?",tipo:"calendario",sinal:a.diasSemEscrever==null?"neutro":a.diasSemEscrever>=Ma?"ruim":"bom",sub:a.diasSemEscrever==null?"Nenhuma folha escrita":a.diasSemEscrever>=Ma?`Di\xE1rio parado: nada escrito h\xE1 ${a.diasSemEscrever} dias (desde ${On(a.ultimoDia)})`:`${a.diasSemEscrever===0?"Escrito hoje":`\xDAltima escrita h\xE1 ${$t(a.diasSemEscrever,"dia","dias")}`} \xB7 ${$t(a.diasEscritos,"dia","dias")} com escrita em ${$o} semanas`,semanas:a.semanas},{id:"checklists",titulo:"Listas por marcar h\xE1 muito tempo",ic:"list-checks",pergunta:"Que itens das listas por marcar est\xE3o abertos h\xE1 mais tempo?",sinal:t.itensVelhos?"ruim":"bom",sub:t.itensVelhos?`${$t(t.itensVelhos,"item aberto","itens abertos")} h\xE1 ${Yt} dias ou mais`:`Nenhum item aberto h\xE1 ${Yt} dias`,linhas:o(i.abertos.filter(s=>s.dias>=Zi),s=>({id:s.bloco,folha:s.folha,nome:s.texto,detalhe:s.nome,cor:s.cor,valor:s.dias,texto:`${s.dias} dias`,ruim:s.dias>=Yt})),mais:Math.max(0,i.abertos.filter(s=>s.dias>=Zi).length-_o),vazio:"Nenhum item aberto h\xE1 uma semana ou mais."},{id:"ritmo",titulo:"Ritmo de escrita",ic:"calendar-clock",pergunta:"Quantas folhas novas por m\xEAs nos \xFAltimos 6 meses?",tipo:"colunas",...Pn(i.ritmo),colunas:i.ritmo.map(s=>({label:s.label,n:s.folhas}))}];return e&&r.push({id:"pessoas",titulo:"Quem escreve",ic:"users",pergunta:"Quantas folhas cada pessoa escreveu nas \xFAltimas semanas?",...Rn(i),juntando:i.juntando,linhas:i.juntando?[]:o(i.pessoas,s=>({nome:s.nome,valor:s.ultimas4,texto:`${s.ultimas4}`,detalhe:`antes, ${s.antes4}`,semanas:s.semanas,ruim:ts(s.ultimas4,s.antes4)})),vazio:i.juntando?"Ainda juntando dados: o gr\xE1fico aparece com 2 semanas de hist\xF3rico.":"Ningu\xE9m escreveu nas \xFAltimas 8 semanas."}),r}var tt=[{id:"vermelho",label:"Vermelho",fill:"#FF5A4F",ink:"#C42A1F"},{id:"coral",label:"Coral",fill:"#FF8A65",ink:"#C2410C"},{id:"laranja",label:"Laranja",fill:"#FFA23E",ink:"#B45309"},{id:"ouro",label:"Ouro",fill:"#F2C14E",ink:"#8A6100"},{id:"verde",label:"Verde",fill:"#8BD45F",ink:"#3F7A17"},{id:"menta",label:"Menta",fill:"#4ED3A6",ink:"#0E7A57"},{id:"turquesa",label:"Turquesa",fill:"#3CCBDA",ink:"#0B7285"},{id:"azul",label:"Azul",fill:"#62B5FF",ink:"#0B67A8"},{id:"indigo",label:"\xCDndigo",fill:"#8F9BFF",ink:"#3D4BC2"},{id:"lilas",label:"Lil\xE1s",fill:"#B99BFF",ink:"#6D3FD6"},{id:"rosa",label:"Rosa",fill:"#FF77A9",ink:"#BE185D"},{id:"grafite",label:"Grafite",fill:"#B5B9C2",ink:"#4E5560"}],be=i=>tt.find(e=>e.id===i);function So(i,e){let t=i.replace("#",""),a=parseInt(t.length===3?t.replace(/./g,o=>o+o):t,16);return`rgba(${a>>16&255}, ${a>>8&255}, ${a&255}, ${e})`}function Le(i,e,t="c"){return`--${t}:${i.fill};--${t}i:${e?i.fill:i.ink};--${t}s:${So(i.fill,e?.17:.15)};`}var Mo=i=>Array.from(i||"",e=>{let t=e.normalize("NFD")[0]||e;return t.toLowerCase().length===1?t.toLowerCase():e}).join(""),le=(i,e,t)=>`${i} ${i===1?e:t}`,ye=(i,e=38)=>i.length>e?i.slice(0,e-1).trimEnd()+"\u2026":i,je=i=>i.key==="Enter"&&!i.isComposing&&i.keyCode!==229,Dn=["Domingo","Segunda","Ter\xE7a","Quarta","Quinta","Sexta","S\xE1bado"],zn=["jan","fev","mar","abr","mai","jun","jul","ago","set","out","nov","dez"],os=i=>String(i).padStart(2,"0");var Ca=i=>`${os(i.getHours())}:${os(i.getMinutes())}`;function Co(i,e=new Date){let t=new Date(i),a=Math.round((new Date(e.getFullYear(),e.getMonth(),e.getDate())-new Date(t.getFullYear(),t.getMonth(),t.getDate()))/864e5);if(a===0)return`hoje, ${Ca(t)}`;if(a===1)return`ontem, ${Ca(t)}`;let r=`${Dn[t.getDay()].slice(0,3).toLowerCase()}, ${t.getDate()} ${zn[t.getMonth()]}`;return t.getFullYear()===e.getFullYear()?r:`${r} ${t.getFullYear()}`}var ut=()=>Array.from(crypto.getRandomValues(new Uint8Array(6)),i=>i.toString(16).padStart(2,"0")).join("");async function Eo(i,e=1800){let t=a=>new Promise((o,r)=>{let s=new FileReader;s.onload=()=>o(String(s.result).split(",")[1]||""),s.onerror=()=>r(s.error),s.readAsDataURL(a)});try{let a=await createImageBitmap(i,{imageOrientation:"from-image"}),o=Math.min(1,e/Math.max(a.width,a.height)),r=document.createElement("canvas");r.width=Math.round(a.width*o),r.height=Math.round(a.height*o),r.getContext("2d").drawImage(a,0,0,r.width,r.height),a.close&&a.close();let s=await new Promise(n=>r.toBlob(n,"image/jpeg",.86));return{mime:"image/jpeg",data:await t(s),url:URL.createObjectURL(s)}}catch{return{mime:i.type||"image/jpeg",data:await t(i),url:URL.createObjectURL(i)}}}var qo=[{id:"resumo",ic:"chart-column",titulo:"Resumo"},{id:"parados",ic:"archive",titulo:"Blocos parados"},{id:"habito",ic:"calendar-days",titulo:"H\xE1bito de escrita"},{id:"checklists",ic:"list-checks",titulo:"Listas por marcar h\xE1 muito tempo"},{id:"ritmo",ic:"calendar-clock",titulo:"Ritmo de escrita"},{id:"pessoas",ic:"users",titulo:"Quem escreve"}];function is(i,e=qo.map(t=>t.id)){let t=(Array.isArray(i)?i:[]).filter((a,o,r)=>e.includes(a)&&r.indexOf(a)===o);return[...t,...e.filter(a=>!t.includes(a))]}function In(i,e,t){let a=[...i],o=a.indexOf(e),r=a.indexOf(t);return o<0||r<0||o===r||(a.splice(o,1),a.splice(r,0,e)),a}function Fn(i,e){if(i.button>0)return;i.preventDefault();let t=i.currentTarget,a=t.closest(".nc-row"),o=[...a.parentElement.querySelectorAll(":scope > .nc-row")],r=o.indexOf(a);if(r<0||o.length<2)return;let s=o.map(h=>h.getBoundingClientRect()),n=s.map(h=>h.top+h.height/2),l={y:i.clientY,target:r};try{t.setPointerCapture(i.pointerId)}catch{}a.classList.add("dragging"),o.forEach((h,u)=>u!==r&&h.classList.add("shifting"));let c=h=>{let u=h.clientY-l.y;a.style.transform=`translateY(${u}px)`;let v=0;for(let _=0;_<o.length;_++)_!==r&&n[_]<n[r]+u&&v++;l.target=v,o.forEach((_,x)=>{if(x===r)return;let $=r<v&&x>r&&x<=v?-1:v<r&&x>=v&&x<r?1:0;_.style.transform=$?`translateY(${s[x+$].top-s[x].top}px)`:""})},p=()=>{t.removeEventListener("pointermove",c),t.removeEventListener("pointerup",p),t.removeEventListener("pointercancel",p),o.forEach(h=>{h.style.transform="",h.classList.remove("dragging","shifting")}),l.target!==r&&e(a.dataset.card,o[l.target].dataset.card)};t.addEventListener("pointermove",c),t.addEventListener("pointerup",p),t.addEventListener("pointercancel",p)}function ss(i,e){let t=new Set(i._app("charts_hidden",null)||[]),a=is(i._app("charts_order",null)),o=a.filter(l=>l!=="pessoas"||i._ownersOn()),r=(l,c)=>{let p=[...t].filter(h=>h!==l);c||p.push(l),i._saveSettings({app:{charts_hidden:p.length?p:null}})},s=(l,c)=>i._saveSettings({app:{charts_order:In(a,l,c)}}),n=a.join()!==qo.map(l=>l.id).join();return d`${i._sheetHead("Ordem dos cart\xF5es",null,"sliders-horizontal")}
    <p class="sheet-note top">A ordem dos Gráficos e quais cartões aparecem, para todos da casa.</p>
    <ol class="now-cards">
      ${o.map(l=>{let c=qo.find(p=>p.id===l);return d`<li class="row nc-row ${t.has(l)?"off":""}" data-card=${l}>
          <span class="tile">${e(c.ic)}</span>
          <div class="grow"><div class="label">${c.titulo}</div></div>
          <button type="button" class="icon-btn grip" tabindex="-1" aria-label="Arrastar ${c.titulo}" title="Arrastar para mudar a ordem" @pointerdown=${p=>Fn(p,s)} @click=${p=>p.preventDefault()}>${e("grip-vertical")}</button>
          ${i._switch(!t.has(l),`Mostrar ${c.titulo}`,p=>r(l,p.target.checked))}
        </li>`})}
    </ol>
    <button type="button" class="now-reset" ?disabled=${!n} @click=${()=>n&&i._saveSettings({app:{charts_order:null}})}>${e("rotate-ccw")}Voltar à ordem de sempre</button>`}var rs=dt`
  /* 1.110.2: Gráficos › Ordem dos cartões, o botão no fim da aba e a lista da janela (os do Agora do ResolvIA e da Agora do
     CronologIA: o .now-order, o .now-cards e o .now-reset) */
  .now-order,
  .now-reset {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    width: 100%;
    font-weight: 600;
    font-size: 14px;
  }
  .now-order {
    min-height: 50px;
    padding: 14px 4px 18px;
    color: var(--rv-muted);
  }
  .now-reset {
    padding: 14px 4px 6px;
    color: var(--rv-accent-ink);
  }
  /* 1.110.3: na ordem de sempre, o Voltar à ordem de sempre fica apagado e sem toque */
  .now-reset:disabled {
    opacity: 0.45;
    pointer-events: none;
  }
  .now-order .i,
  .now-reset .i {
    width: 18px;
    height: 18px;
  }
  .now-cards {
    list-style: none;
    margin: 0;
    padding: 0 4px;
  }
  .now-cards .row {
    gap: 10px;
    padding: 8px 0;
  }
  .now-cards .tile {
    background: var(--rv-accent-soft);
    color: var(--rv-accent-ink);
  }
  .now-cards .row.off .label {
    color: var(--rv-muted);
  }
  .now-cards .grip {
    touch-action: none;
    cursor: grab;
    flex: none;
  }
  .now-cards .grip:active {
    cursor: grabbing;
  }
  .now-cards .nc-row.dragging {
    position: relative;
    z-index: 5;
    background: var(--rv-surface);
    border-radius: 12px;
    box-shadow: 0 10px 28px rgba(0, 0, 0, 0.18);
  }
  .now-cards .nc-row.shifting {
    transition: transform 0.16s ease;
  }
  .graf-page .graf-filtros {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 10px 14px;
    margin-bottom: 14px;
  }
  .graf-page .graf-filtros .chips {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    flex: 1 1 220px;
  }
  .graf-page .graf-chip {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    min-height: 36px;
    padding: 0 12px;
    border-radius: 999px;
    border: 1px solid var(--rv-line);
    background: var(--rv-surface);
    color: var(--rv-text-2);
    font: inherit;
    font-size: 14px;
    font-weight: 500;
    cursor: pointer;
  }
  .graf-page .graf-chip.on {
    border-color: var(--rv-accent-ink);
    background: var(--rv-accent-soft);
    color: var(--rv-accent-ink);
    font-weight: 600;
  }
  .graf-page .graf-arq-lbl {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-size: 14px;
    color: var(--rv-text-2);
  }
  /* 1.98.0 (o dono: "o espaçamento no final entre o final do card e o texto está fora do padrão"): o fim do cartão com o
     mesmo respiro do alto (22 px: os 6 do cartão e os 16 do título), e os dois cartões de uma linha com a altura do maior
     (o fechado fica só com o título) */
  .graf-grid {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 18px;
    align-items: stretch;
  }
  /* 1.108.2 (o dono: "e essas bordas fora do padrão no memoria?", "no resolvia tá lindo"): duas colunas com o vão dos
     .g-grid do ResolvIA (20 px entre as linhas, 24 px entre as colunas) */
  @media (min-width: 1000px) {
    .graf-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 20px 24px;
    }
    .graf-grid > .graf-full {
      grid-column: 1 / -1;
    }
  }
  .graf-grid > .panel {
    margin: 0;
    padding-bottom: 22px;
  }
  .graf-grid > .panel.fechada {
    align-self: start;
    padding-bottom: 6px;
  }
  .graf-kpis {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
    margin-top: 10px;
  }
  /* 1.108.2: todos os números numa linha, quantos forem (o --k, como os .g-kpis do ResolvIA) */
  @media (min-width: 640px) {
    .graf-kpis {
      grid-template-columns: repeat(var(--k, 4), minmax(0, 1fr));
    }
  }
  /* 1.99.0: o ícone e o nome em cima, o número embaixo (1.104.0: o nome quebra a linha, nunca cortado) */
  .graf-kpi {
    min-width: 0;
    padding: 12px 14px;
    border-radius: 14px;
    background: color-mix(in srgb, var(--rv-text) 4%, transparent);
    border: 1px solid var(--rv-line);
    display: grid;
    grid-template-columns: 30px minmax(0, 1fr);
    align-items: center;
    align-content: start;
    column-gap: 10px;
    row-gap: 6px;
  }
  .graf-kpi-ic {
    grid-column: 1;
    grid-row: 1;
    width: 30px;
    height: 30px;
    border-radius: 9px;
    display: grid;
    place-items: center;
    background: var(--rv-accent-soft);
    color: var(--rv-accent-ink);
  }
  .graf-kpi-ic .i {
    width: 18px;
    height: 18px;
  }
  .graf-kpi > .graf-kpi-t {
    grid-column: 2 / -1;
    grid-row: 1;
    min-width: 0;
    font-size: 14px;
    font-weight: 600;
    line-height: 1.2;
    color: var(--rv-text);
    overflow-wrap: anywhere;
  }
  .graf-kpi > b {
    grid-column: 1 / 3;
    grid-row: 2;
    min-width: 0;
    font-family: var(--rv-display);
    font-size: 28px;
    line-height: 1.05;
    font-variant-numeric: tabular-nums;
  }
  .graf-kpi > small {
    grid-column: 1 / -1;
    grid-row: 3;
    margin-top: -4px;
    font-size: 12px;
    color: var(--rv-text-2);
    opacity: 0.85;
  }
  .graf-bars {
    display: grid;
    gap: 10px;
    margin-top: 10px;
  }
  .graf-bar-row {
    display: grid;
    gap: 5px;
    width: 100%;
    padding: 4px 2px;
    border: 0;
    background: none;
    color: inherit;
    font: inherit;
    text-align: left;
  }
  button.graf-bar-row {
    cursor: pointer;
    border-radius: 10px;
  }
  button.graf-bar-row:active {
    background: color-mix(in srgb, var(--rv-text) 5%, transparent);
  }
  .graf-bar-top {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 10px;
    font-size: 15px;
  }
  .graf-bar-name {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    font-weight: 600;
  }
  .graf-bar-name > span {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .graf-dot {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    flex: none;
  }
  .graf-bar-val {
    flex: none;
    font-size: 13.5px;
    color: var(--rv-text-2);
    font-variant-numeric: tabular-nums;
  }
  .graf-bar-val b {
    color: var(--rv-text);
    font-weight: 700;
  }
  .graf-track {
    height: 8px;
    border-radius: 999px;
    background: color-mix(in srgb, var(--rv-text) 8%, transparent);
    overflow: hidden;
  }
  .graf-fill {
    display: block;
    height: 100%;
    border-radius: 999px;
    min-width: 4px;
  }
  .graf-cols {
    display: grid;
    grid-template-columns: repeat(6, minmax(0, 1fr));
    gap: 8px;
    align-items: end;
    height: 132px;
    margin-top: 12px;
    padding-top: 8px;
  }
  .graf-col {
    display: grid;
    grid-template-rows: auto 1fr auto;
    align-items: end;
    justify-items: center;
    gap: 6px;
    height: 100%;
  }
  .graf-col b {
    font-size: 13px;
    font-weight: 700;
    color: var(--rv-text);
    font-variant-numeric: tabular-nums;
  }
  .graf-col-track {
    width: 100%;
    max-width: 34px;
    height: 100%;
    border-radius: 10px;
    background: color-mix(in srgb, var(--rv-text) 6%, transparent);
    display: flex;
    align-items: flex-end;
    overflow: hidden;
  }
  .graf-col-bar {
    width: 100%;
    border-radius: 10px;
    background: var(--rv-accent-ink);
    transition: height 0.2s;
  }
  /* 1.111.0 (a skill padroes-tela, «Proibido» 1): o mês embaixo da coluna sem maiúsculas, como o .g-col small do ResolvIA */
  .graf-col span {
    font-size: 13px;
    color: var(--rv-text-2);
  }
  .graf-empty {
    margin: 10px 0 0;
    font-size: 14px;
    color: var(--rv-text-2);
  }
  /* 1.104.0: o ruim em vermelho (o número, o ícone dele, a linha de baixo do gráfico e o valor da linha) */
  .graf-kpi.ruim > b {
    color: var(--rv-late);
  }
  .graf-kpi.ruim .graf-kpi-ic {
    background: color-mix(in srgb, var(--rv-late) 16%, transparent);
    color: var(--rv-late);
  }
  .graf-page .panel-lead.ruim,
  .graf-bar-val.ruim,
  .graf-bar-val.ruim b {
    color: var(--rv-late);
    font-weight: 600;
  }
  .graf-bar-det {
    font-size: 13px;
    color: var(--rv-text-2);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .graf-acoes {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 8px;
    margin-top: 4px;
  }
  .graf-acoes .btn.sm {
    width: 100%;
    justify-content: center;
  }
  .graf-cal {
    display: grid;
    grid-template-rows: repeat(7, auto);
    grid-auto-flow: column;
    grid-auto-columns: minmax(0, 1fr);
    gap: 3px;
    max-width: 420px;
    margin-top: 12px;
  }
  .graf-cal i {
    display: block;
    aspect-ratio: 1;
    border-radius: 3px;
  }
  .graf-cal .n0,
  .graf-legenda .n0 {
    background: color-mix(in srgb, var(--rv-text) 8%, transparent);
  }
  .graf-cal .n1,
  .graf-legenda .n1 {
    background: color-mix(in srgb, var(--rv-accent-ink) 30%, transparent);
  }
  .graf-cal .n2,
  .graf-legenda .n2 {
    background: color-mix(in srgb, var(--rv-accent-ink) 55%, transparent);
  }
  .graf-cal .n3,
  .graf-legenda .n3 {
    background: color-mix(in srgb, var(--rv-accent-ink) 80%, transparent);
  }
  .graf-cal .n4,
  .graf-legenda .n4 {
    background: var(--rv-accent-ink);
  }
  .graf-legenda {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 3px;
    max-width: 420px;
    margin-top: 8px;
    font-size: 12px;
    color: var(--rv-text-2);
  }
  .graf-legenda i {
    display: block;
    width: 11px;
    height: 11px;
    border-radius: 3px;
  }
  .graf-legenda span {
    margin: 0 4px;
  }
`;function ns(i,e){let t=i._ownersOn(),a=i._grafWho||"*",o=!!i._grafArq,r=Qi(i._data,{now:i._now||Date.now(),ownersOn:t,who:a,includeArchived:o,hist:i._hist||null}),s=r.resumo,n=y=>(be(y)||{}).fill||"var(--rv-accent-ink)",l=y=>(i._data&&i._data.blocks||[]).find(O=>O.id===y),c=t?[...new Set((i._data&&i._data.blocks||[]).map(y=>y.owner).filter(Boolean))].sort((y,O)=>y.localeCompare(O,"pt-BR")):[],p=t&&c.length>0||s.arquivados>0,h=y=>y.sub?d`<p class="panel-lead ${y.sinal==="ruim"?"ruim":""}">${y.sub}</p>`:b,u=y=>d`<span class="graf-bar-val ${y.ruim?"ruim":""}"><b>${y.valor}</b> ${y.texto.replace(/^\d+\s*/,"")}</span>`,v=(y,O=null,I=null)=>{if(!y.linhas.length)return d`<p class="graf-empty">${y.vazio}</p>`;let K=Math.max(1,...y.linhas.map(Z=>Z.valor)),X=Z=>d`<div class="graf-bar-top">
        <span class="graf-bar-name">${Z.cor?d`<i class="graf-dot" style=${`background:${n(Z.cor)}`}></i>`:b}<span>${Z.nome}</span></span>
        ${u(Z)}
      </div>
      ${Z.detalhe?d`<span class="graf-bar-det">${Z.detalhe}</span>`:b}
      <div class="graf-track"><span class="graf-fill" style=${`width:${Math.max(2,Math.round(Z.valor/K*100))}%;background:${Z.ruim?"var(--rv-late)":Z.cor?n(Z.cor):"var(--rv-accent-ink)"}`}></span></div>`;return d`<div class="graf-bars">
      ${y.linhas.map(Z=>O?d`<div class="graf-bar-row" data-bloco=${Z.id}>${X(Z)}<div class="graf-acoes">${O(Z)}</div></div>`:I?d`<button type="button" class="graf-bar-row" @click=${()=>I(Z)}>${X(Z)}</button>`:d`<div class="graf-bar-row">${X(Z)}</div>`)}
      ${y.mais?d`<p class="graf-empty">e mais ${y.mais}</p>`:b}
    </div>`},_={parados:y=>d`<button type="button" class="btn sm" @click=${()=>i._openPage(y.id)}>${e("book-open")}Abrir</button>
      <button type="button" class="btn sm" @click=${()=>l(y.id)&&i._setArchived(l(y.id),!0)}>${e("archive")}Arquivar</button>`},x=y=>{if(y.tipo==="calendario")return d`<div class="graf-cal" role="img" aria-label=${`${y.titulo}: ${y.sub}`}>
          ${y.semanas.flat().map(O=>O?d`<i class=${`n${es(O.n)}`} title=${`${O.dia.slice(8,10)}/${O.dia.slice(5,7)}: ${le(O.n,"folha","folhas")}`}></i>`:d`<i></i>`)}
        </div>
        <div class="graf-legenda" aria-hidden="true"><span>Menos</span><i class="n0"></i><i class="n1"></i><i class="n2"></i><i class="n3"></i><i class="n4"></i><span>Mais</span></div>`;if(y.tipo==="colunas"){let O=Math.max(1,...y.colunas.map(I=>I.n));return d`<div class="graf-cols" role="img" aria-label=${`${y.titulo}: ${y.colunas.map(I=>`${I.label} ${I.n}`).join(", ")}`}>
        ${y.colunas.map(I=>d`<div class="graf-col">
            <b>${I.n||""}</b>
            <div class="graf-col-track"><span class="graf-col-bar" style=${`height:${I.n?Math.max(8,Math.round(I.n/O*100)):0}%`}></span></div>
            <span>${I.label}</span>
          </div>`)}
      </div>`}return y.id==="checklists"?v(y,null,O=>i._openPage(O.id,O.folha)):v(y,_[y.id]||null)},$=new Set(i._app("charts_hidden",null)||[]),S=new Map(as(r,{ownersOn:t}).map(y=>[y.id,y])),R=()=>Nn(i,e,r,s),H=y=>d`<div class="panel" id=${`mg-${y.id}`}>
    ${i._secHead(y.ic,y.titulo)}
    ${h(y)}
    ${x(y)}
  </div>`;return d`
    <section class="page graf-page">
      ${i._renderHead("Gr\xE1ficos",null,!i._sideOn())}
      <div class="dobrar-linha"><button type="button" class="dobrar-tudo" data-cabecas=".panel > .mais-head" data-escopo=".graf-page" hidden></button></div>
      ${p?d`<div class="panel graf-filtros">
            ${t&&c.length?d`<div class="chips" role="group" aria-label="Filtrar por pessoa">
                  <button type="button" class="graf-chip ${a==="*"?"on":""}" @click=${()=>{i._grafWho="*",i.requestUpdate()}}>${e("users")}Todos</button>
                  <button type="button" class="graf-chip ${a==="__casa__"?"on":""}" @click=${()=>{i._grafWho="__casa__",i.requestUpdate()}}>${e("house")}Da casa</button>
                  ${c.map(y=>d`<button type="button" class="graf-chip ${a===y?"on":""}" @click=${()=>{i._grafWho=y,i.requestUpdate()}}>${e("user-round")}${y}</button>`)}
                </div>`:b}
            ${s.arquivados>0?d`<label class="graf-arq-lbl"><span>Incluir arquivados (${s.arquivados})</span>${i._switch(o,"Incluir arquivados",y=>{i._grafArq=y.target.checked,i.requestUpdate()})}</label>`:b}
          </div>`:b}

      <div class="graf-grid">${is(i._app("charts_order",null)).filter(y=>!$.has(y)).map(y=>y==="resumo"?R():S.has(y)?H(S.get(y)):b)}</div>
      ${""}
      <button type="button" class="now-order" @click=${()=>i._openSheet("graficos")}>${e("sliders-horizontal")}Ordem dos cartões</button>
    </section>
  `}function Nn(i,e,t,a){return d`<div class="panel graf-full" id="mg-resumo">
          ${i._secHead("chart-column","Resumo",`${le(a.blocos,"bloco","blocos")} \xB7 ${le(a.folhas,"folha","folhas")}`)}
          <div class="graf-kpis" style=${`--k:${Ao(t).length}`}>
            ${Ao(t).map(o=>d`<div class="graf-kpi ${o.ruim?"ruim":""}" data-n=${o.id}><span class="graf-kpi-ic">${e(o.ic)}</span><b>${o.valor}</b><span class="graf-kpi-t">${o.titulo}</span><small>${o.nota}</small></div>`)}
          </div>
        </div>`}var ue={"settings-2":'<path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/>',"map-pin":'<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',car:'<path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/>',"door-open":'<path d="M11 20H2"/><path d="M11 4.562v16.157a1 1 0 0 0 1.242.97L19 20V5.562a2 2 0 0 0-1.515-1.94l-4-1A2 2 0 0 0 11 4.561z"/><path d="M11 4H8a2 2 0 0 0-2 2v14"/><path d="M14 12h.01"/><path d="M22 20h-3"/>',cpu:'<path d="M12 20v2"/><path d="M12 2v2"/><path d="M17 20v2"/><path d="M17 2v2"/><path d="M2 12h2"/><path d="M2 17h2"/><path d="M2 7h2"/><path d="M20 12h2"/><path d="M20 17h2"/><path d="M20 7h2"/><path d="M7 20v2"/><path d="M7 2v2"/><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="8" y="8" width="8" height="8" rx="1"/>',clapperboard:'<path d="M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3Z"/><path d="m6.2 5.3 3.1 3.9"/><path d="m12.4 3.4 3.1 4"/><path d="M3 11h18v8a2 2 0 01-2 2H5a2 2 0 01-2-2Z"/>',"layout-grid":'<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',"message-circle":'<path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"/>',send:'<path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"/><path d="m21.854 2.147-10.94 10.939"/>',mic:'<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" x2="12" y1="19" y2="22"/>',link:'<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',"clipboard-list":'<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M12 11h4"/><path d="M12 16h4"/><path d="M8 11h.01"/><path d="M8 16h.01"/>',tag:'<path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/>',activity:'<path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"/>',"toggle-right":'<circle cx="15" cy="12" r="3"/><rect width="20" height="14" x="2" y="5" rx="7"/>',smartphone:'<rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/>',contrast:'<circle cx="12" cy="12" r="10"/><path d="M12 18a6 6 0 0 0 0-12v12z"/>',blocks:'<path d="M10 22V7a1 1 0 0 0-1-1H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5a1 1 0 0 0-1-1H2" /><rect x="14" y="2" width="8" height="8" rx="1" />',download:'<path d="M12 15V3"/><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/>',database:'<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5V19A9 3 0 0 0 21 19V5"/><path d="M3 12A9 3 0 0 0 21 12"/>',archive:'<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"/><path d="M10 12h4"/>',users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><path d="M16 3.128a4 4 0 0 1 0 7.744"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><circle cx="9" cy="7" r="4"/>',"user-round":'<circle cx="12" cy="8" r="5"/><path d="M20 21a8 8 0 0 0-16 0"/>',"eye-off":'<path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49"/><path d="M14.084 14.158a3 3 0 0 1-4.242-4.242"/><path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"/><path d="m2 2 20 20"/>',"archive-restore":'<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h2"/><path d="M20 8v11a2 2 0 0 1-2 2h-2"/><path d="m9 15 3-3 3 3"/><path d="M12 12v9"/>',sheet:'<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><line x1="3" x2="21" y1="9" y2="9"/><line x1="3" x2="21" y1="15" y2="15"/><line x1="9" x2="9" y1="9" y2="21"/><line x1="15" x2="15" y1="9" y2="21"/>',braces:'<path d="M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5c0 1.1.9 2 2 2h1"/><path d="M16 21h1a2 2 0 0 0 2-2v-5c0-1.1.9-2 2-2a2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1"/>',upload:'<path d="M12 3v12"/><path d="m17 8-5-5-5 5"/><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>',menu:'<path d="M4 5h16"/><path d="M4 12h16"/><path d="M4 19h16"/>',"chevron-left":'<path d="m15 18-6-6 6-6"/>',"chevron-right":'<path d="m9 18 6-6-6-6"/>',"chevron-down":'<path d="m6 9 6 6 6-6"/>',plus:'<path d="M5 12h14"/><path d="M12 5v14"/>',search:'<path d="m21 21-4.34-4.34"/><circle cx="11" cy="11" r="8"/>',paperclip:'<path d="m16 6-8.414 8.586a2 2 0 0 0 2.829 2.829l8.414-8.586a4 4 0 1 0-5.657-5.657l-8.379 8.551a6 6 0 1 0 8.485 8.485l8.379-8.551"/>',"file-text":'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',"a-arrow-up":'<path d="M3.5 13h6"/><path d="m2 16 4.5-9 4.5 9"/><path d="M18 16V7"/><path d="m14 11 4-4 4 4"/>',maximize:'<path d="M8 3H5a2 2 0 0 0-2 2v3"/><path d="M21 8V5a2 2 0 0 0-2-2h-3"/><path d="M3 16v3a2 2 0 0 0 2 2h3"/><path d="M16 21h3a2 2 0 0 0 2-2v-3"/>',minimize:'<path d="M8 3v3a2 2 0 0 1-2 2H3"/><path d="M21 8h-3a2 2 0 0 1-2-2V3"/><path d="M3 16h3a2 2 0 0 1 2 2v3"/><path d="M16 21v-3a2 2 0 0 1 2-2h3"/>',bold:'<path d="M6 12h9a4 4 0 0 1 0 8H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h7a4 4 0 0 1 0 8"/>',x:'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',check:'<path d="M20 6 9 17l-5-5"/>',clock:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',moon:'<path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"/>',sunrise:'<path d="M12 2v8"/><path d="m4.93 10.93 1.41 1.41"/><path d="M2 18h2"/><path d="M20 18h2"/><path d="m19.07 10.93-1.41 1.41"/><path d="M22 22H2"/><path d="m8 6 4-4 4 4"/><path d="M16 18a4 4 0 0 0-8 0"/>',sunset:'<path d="M12 10V2"/><path d="m4.93 10.93 1.41 1.41"/><path d="M2 18h2"/><path d="M20 18h2"/><path d="m19.07 10.93-1.41 1.41"/><path d="M22 22H2"/><path d="m16 6-4 4-4-4"/><path d="M16 18a4 4 0 0 0-8 0"/>',notebook:'<path d="M2 6h4"/><path d="M2 10h4"/><path d="M2 14h4"/><path d="M2 18h4"/><rect width="16" height="20" x="4" y="2" rx="2"/><path d="M16 2v20"/>',"notebook-pen":'<path d="M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4"/><path d="M2 6h4"/><path d="M2 10h4"/><path d="M2 14h4"/><path d="M2 18h4"/><path d="M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z"/>',"notebook-text":'<path d="M2 6h4"/><path d="M2 10h4"/><path d="M2 14h4"/><path d="M2 18h4"/><rect width="16" height="20" x="4" y="2" rx="2"/><path d="M9.5 8h5"/><path d="M9.5 12H16"/><path d="M9.5 16H14"/>',"book-open":'<path d="M12 5v16"/><path d="M20.001 19A2 2 0 0022 17V5a2 2 0 00-1.999-2L16 3.002A5 5 0 0012 5a5 5 0 00-4-2H4a2 2 0 00-2 2v12a2 2 0 001.999 2H8a5 5 0 014 2 5 5 0 014-2z"/>',library:'<path d="m16 6 4 14"/><path d="M12 6v14"/><path d="M8 8v12"/><path d="M4 4v16"/>',pin:'<path d="M12 17v5"/><path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"/>',"pin-off":'<path d="M12 17v5"/><path d="M15 9.34V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H7.89"/><path d="m2 2 20 20"/><path d="M9 9v1.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h11"/>',"pen-line":'<path d="M13 21h8"/><path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/>',trash:'<path d="M10 11v6"/><path d="M14 11v6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',"chart-column":'<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',ellipsis:'<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',"sliders-horizontal":'<path d="M10 5H3"/><path d="M12 19H3"/><path d="M14 3v4"/><path d="M16 17v4"/><path d="M21 12h-9"/><path d="M21 19h-5"/><path d="M21 5h-7"/><path d="M8 10v4"/><path d="M8 12H3"/>',palette:'<path d="M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"/><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/>',"sun-moon":'<path d="M12 2v2"/><path d="M14.837 16.385a6 6 0 1 1-7.223-7.222c.624-.147.97.66.715 1.248a4 4 0 0 0 5.26 5.259c.589-.255 1.396.09 1.248.715"/><path d="M16 12a4 4 0 0 0-4-4"/><path d="m19 5-1.256 1.256"/><path d="M20 12h2"/>',type:'<path d="M12 4v16"/><path d="M4 7V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2"/><path d="M9 20h6"/>',"grid-3x3":'<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M3 15h18"/><path d="M9 3v18"/><path d="M15 3v18"/>',list:'<path d="M3 5h.01"/><path d="M3 12h.01"/><path d="M3 19h.01"/><path d="M8 5h13"/><path d="M8 12h13"/><path d="M8 19h13"/>',layers:'<path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"/><path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"/><path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"/>',copy:'<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',"share-2":'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" x2="15.42" y1="13.51" y2="17.49"/><line x1="15.41" x2="8.59" y1="6.51" y2="10.49"/>',eraser:'<path d="M21 21H8a2 2 0 0 1-1.42-.587l-3.994-3.999a2 2 0 0 1 0-2.828l10-10a2 2 0 0 1 2.829 0l5.999 6a2 2 0 0 1 0 2.828L12.834 21"/><path d="m5.082 11.09 8.828 8.828"/>',"circle-alert":'<circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/>',"triangle-alert":'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',sparkles:'<path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"/><path d="M20 2v4"/><path d="M22 4h-4"/><circle cx="4" cy="20" r="2"/>',"clipboard-paste":'<path d="M11 14h10"/><path d="M16 4h2a2 2 0 0 1 2 2v1.344"/><path d="m17 18 4-4-4-4"/><path d="M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 1.793-1.113"/><rect x="8" y="2" width="8" height="4" rx="1"/>',images:'<path d="m22 11-1.296-1.296a2.4 2.4 0 0 0-3.408 0L11 16"/><path d="M4 8a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2"/><circle cx="13" cy="7" r="1" fill="currentColor"/><rect x="8" y="2" width="14" height="14" rx="2"/>',camera:'<path d="M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"/><circle cx="12" cy="13" r="3"/>',"scan-text":'<path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M7 8h8"/><path d="M7 12h10"/><path d="M7 16h6"/>',"message-square-text":'<path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"/><path d="M7 11h10"/><path d="M7 15h6"/><path d="M7 7h8"/>',"loader-circle":'<path d="M21 12a9 9 0 1 1-6.219-8.56"/>',zap:'<path d="M15.914 4a1.5 1.5 0 00-2.474-1.561l-9 9A1.5 1.5 0 005.5 14h4.002a.5.5 0 01.471.666L8.086 20a1.5 1.5 0 002.475 1.56l9-9A1.5 1.5 0 0018.5 10h-3.997a.5.5 0 01-.472-.667z"/>',"wifi-off":'<path d="M12 20h.01"/><path d="M8.5 16.429a5 5 0 0 1 7 0"/><path d="M5 12.859a10 10 0 0 1 5.17-2.69"/><path d="M19 12.859a10 10 0 0 0-2.007-1.523"/><path d="M2 8.82a15 15 0 0 1 4.177-2.643"/><path d="M22 8.82a15 15 0 0 0-11.288-3.764"/><path d="m2 2 20 20"/>',"calendar-clock":'<path d="M16 14v2.2l1.6 1"/><path d="M16 2v3"/><path d="M21 7.338V5a2 2 0 00-2-2H5a2 2 0 00-2 2v14a2 2 0 002 2h2.338"/><path d="M3 9h5.859"/><path d="M8 2v3"/><circle cx="16" cy="16" r="6"/>',"clock-3":'<circle cx="12" cy="12" r="10"/><path d="M12 6v6h4"/>',"arrow-right-left":'<path d="m16 3 4 4-4 4"/><path d="M20 7H4"/><path d="m8 21-4-4 4-4"/><path d="M4 17h16"/>',"rotate-ccw":'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',"list-plus":'<path d="M16 5H3"/><path d="M11 12H3"/><path d="M16 19H3"/><path d="M18 9v6"/><path d="M21 12h-6"/>',"external-link":'<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',house:'<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',heart:'<path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"/>',star:'<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/>',briefcase:'<path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><rect width="20" height="14" x="2" y="6" rx="2"/>',dumbbell:'<path d="M17.596 12.768a2 2 0 1 0 2.829-2.829l-1.768-1.767a2 2 0 0 0 2.828-2.829l-2.828-2.828a2 2 0 0 0-2.829 2.828l-1.767-1.768a2 2 0 1 0-2.829 2.829z"/><path d="m2.5 21.5 1.4-1.4"/><path d="m20.1 3.9 1.4-1.4"/><path d="M5.343 21.485a2 2 0 1 0 2.829-2.828l1.767 1.768a2 2 0 1 0 2.829-2.829l-6.364-6.364a2 2 0 1 0-2.829 2.829l1.768 1.767a2 2 0 0 0-2.828 2.829z"/><path d="m9.6 14.4 4.8-4.8"/>',lightbulb:'<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/>',"graduation-cap":'<path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/>',"book-open-text":'<path d="M12 5v16"/><path d="M16 13h2"/><path d="M16 9h2"/><path d="M20.001 19A2 2 0 0022 17V5a2 2 0 00-1.999-2L16 3.002A5 5 0 0012 5a5 5 0 00-4-2H4a2 2 0 00-2 2v12a2 2 0 001.999 2H8a5 5 0 014 2 5 5 0 014-2z"/><path d="M6 13h2"/><path d="M6 9h2"/>',coffee:'<path d="M10 2v2"/><path d="M14 2v2"/><path d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1"/><path d="M6 2v2"/>',bed:'<path d="M2 4v16"/><path d="M2 8h18a2 2 0 0 1 2 2v10"/><path d="M2 17h20"/><path d="M6 8v9"/>',utensils:'<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>',headphones:'<path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/>',plane:'<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/>',"flower-2":'<path d="M12 5a3 3 0 1 1 3 3m-3-3a3 3 0 1 0-3 3m3-3v1M9 8a3 3 0 1 0 3 3M9 8h1m5 0a3 3 0 1 1-3 3m3-3h-1m-2 3v-1"/><circle cx="12" cy="8" r="2"/><path d="M12 10v12"/><path d="M12 22c4.2 0 7-1.667 7-5-4.2 0-7 1.667-7 5Z"/><path d="M12 22c-4.2 0-7-1.667-7-5 4.2 0 7 1.667 7 5Z"/>',wallet:'<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>',baby:'<path d="M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5"/><path d="M15 12h.01"/><path d="M19.38 6.813A9 9 0 0 1 20.8 10.2a2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1"/><path d="M9 12h.01"/>',dog:'<path d="M11.25 16.25h1.5L12 17z"/><path d="M16 14v.5"/><path d="M4.42 11.247A13.152 13.152 0 0 0 4 14.556C4 18.728 7.582 21 12 21s8-2.272 8-6.444a11.702 11.702 0 0 0-.493-3.309"/><path d="M8 14v.5"/><path d="M8.5 8.5c-.384 1.05-1.083 2.028-2.344 2.5-1.931.722-3.576-.297-3.656-1-.113-.994 1.177-6.53 4-7 1.923-.321 3.651.845 3.651 2.235A7.497 7.497 0 0 1 14 5.277c0-1.39 1.844-2.598 3.767-2.277 2.823.47 4.113 6.006 4 7-.08.703-1.725 1.722-3.656 1-1.261-.472-1.855-1.45-2.239-2.5"/>',pencil:'<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/>',info:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',hourglass:'<path d="M5 22h14"/><path d="M5 2h14"/><path d="M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22"/><path d="M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2"/>',"calendar-days":'<path d="M8 2v3"/><path d="M16 2v3"/><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/><path d="M8 13h.01"/><path d="M12 13h.01"/><path d="M16 13h.01"/><path d="M8 17h.01"/><path d="M12 17h.01"/><path d="M16 17h.01"/>',"square-check":'<rect width="18" height="18" x="3" y="3" rx="2"/><path d="m9 12 2 2 4-4"/>',smile:'<circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" x2="9.01" y1="9" y2="9"/><line x1="15" x2="15.01" y1="9" y2="9"/>',"list-checks":'<path d="M13 5h8"/><path d="M13 12h8"/><path d="M13 19h8"/><path d="m3 17 2 2 4-4"/><path d="m3 7 2 2 4-4"/>',package:'<path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z"/><path d="M12 22V12"/><polyline points="3.29 7 12 12 20.71 7"/><path d="m7.5 4.27 9 5.15"/>',receipt:'<path d="M12 17V7"/><path d="M16 8h-6a2 2 0 0 0 0 4h4a2 2 0 0 1 0 4H8"/><path d="M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z"/>',"grip-vertical":'<circle cx="9" cy="12" r="1"/><circle cx="9" cy="5" r="1"/><circle cx="9" cy="19" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="15" cy="5" r="1"/><circle cx="15" cy="19" r="1"/>'};var To=(i,e="")=>d`<svg class="i ${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${we(ue[i]||ue.star||"")}</svg>`,Ln=3e4,jn="O que voc\xEA escreve aqui a IA lembra em toda conversa, em todos os apps.";function Bn(i){let e=/^(\d{4})-(\d\d)-(\d\d)T(\d\d):(\d\d)/.exec(i&&i.em||"");return[e?`${e[3]}/${e[2]}/${e[1]} ${e[4]}:${e[5]}`:"",i&&i.app,i&&i.quem].filter(Boolean).join(" \xB7 ")}var ls=`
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
`,cs=i=>class extends i{_memoriaIaLoad(e=Date.now()){this._memIaAt&&e-this._memIaAt<Ln||(this._memIaAt=e,this._memIa===void 0&&(this._memIa=null),this._memoriaIaDo("get"))}async _memoriaIaDo(e,t={}){try{let a=await this._memoriaIaCall(e,t);this._memIa={lista:Array.isArray(a&&a.lista)?a.lista:[],max:a&&a.max||60}}catch(a){return e!=="get"&&this._showToast(a&&a.message||"N\xE3o consegui salvar"),!1}return this.requestUpdate(),!0}async _memoriaIaAdd(){let e=this.renderRoot&&this.renderRoot.querySelector("#mem-ia-texto");e&&await this._memoriaIaDo("add",{texto:e.value})&&(e.value="",this._showToast("A IA vai lembrar"))}async _memoriaIaDel(e){await this._memoriaIaDo("del",{frase:e})&&this._showToast("Apagado da mem\xF3ria")}_renderMemoriaIa(){this._memoriaIaLoad();let e=this._memIa&&this._memIa.lista||[],t=this._casa?e.filter(a=>this._casa("mem",a.texto,a.app||"",a.quem||"")):e;return d`<div class="panel mem-ia" id="memoria-ia">
        ${this._secHead("sparkles","Mem\xF3ria da IA",jn)}
        <div class="mem-campo">
          <label class="label" for="mem-ia-texto">${To("star","lbl-ic")}O que lembrar</label>
          <textarea id="mem-ia-texto" rows="1" maxlength="240" placeholder="O café é sempre o da marca azul" aria-label="O que lembrar"></textarea>
        </div>
        <div class="ai-actions"><button class="btn nova" id="mem-ia-salvar" @click=${()=>this._memoriaIaAdd()}>${To("plus")}Adicionar na memória</button></div>
        ${e.length>1&&this._buscaCampo?this._buscaCampo("mem","Procurar na mem\xF3ria",!t.length):b}
        ${t.length?d`<ul class="mem-lista">${t.map(a=>d`<li><span><b>${a.texto}</b><small>${Bn(a)}</small></span><button class="mem-del" tabindex="-1" aria-label="Apagar" @click=${()=>this._memoriaIaDel(a.id)}>${To("trash")}</button></li>`)}</ul>`:b}
      </div>`}};var Ea=(i,e="")=>d`<svg class="i ${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${we(ue[i]||ue.star||"")}</svg>`,at=i=>String(i??"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/\s+/g," ").trim(),ds=`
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
  .busca-nada[hidden] { display: none; }
  .busca-nada > p { margin: 0 0 12px; }
  .busca-nada > .btn { width: 100%; }
  @media (min-width: 700px) { .busca-nada > .btn { width: 280px; } }
  /* O Selecionar (o PADROES.md, \xABSelecionar\xBB): a marca \xE9 o c\xEDrculo de 26 px na ponta esquerda da linha; a barra dos bot\xF5es
     tem fundo e encosta na barra de baixo, e a lista n\xE3o aparece atrav\xE9s deles. */
  .sel-mark { flex: none; box-sizing: border-box; display: grid; place-items: center; width: 26px; height: 26px; border-radius: 50%; border: 2px solid var(--rv-line-strong); color: transparent; }
  .sel-mark .i { width: 15px; height: 15px; stroke-width: 3; }
  .sel-mark.on { background: var(--rv-accent); border-color: var(--rv-accent); color: var(--rv-on-accent); }
  .sel-bar { position: sticky; z-index: 5; bottom: 0; display: grid; grid-template-columns: minmax(0, 1fr); gap: 8px; margin: 12px -6px 0; padding: 10px 6px; background: var(--rv-bg); border-top: 1px solid var(--rv-line); }
  .sel-bar.dois { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .sel-bar.tres { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .sel-bar .btn { width: 100%; min-width: 0; padding: 0 8px; }
  .sel-bar .btn.outline { background: var(--rv-surface); }
  .nao-veio > p { color: var(--rv-muted); margin: 0 0 12px; }
  .nao-veio > .btn { width: 100%; }
  @media (min-width: 700px) { .nao-veio > .btn { width: 280px; } }
  .busca-linha { display: flex; align-items: center; gap: 12px; margin: 0 0 18px; }
  .busca-linha > .busca-rapida { flex: 1; min-width: 0; margin: 0; }
  .busca-linha > .dobrar-tudo { flex: none; }
  .busca-linha input { text-overflow: ellipsis; }
  [data-busca-fora] { display: none !important; }
  /* As Configura\xE7\xF5es em linhas de dois (o dono: "amei a ideia de duas colunas nas config. faz em TODOS os apps na config.";
     "deixar os cards sempre alinhados igual fizemos no ronda\u2026 eles sempre 'encerram' junto seus cards"): no computador, os
     cart\xF5es de cada aba dois a dois, na ordem de sempre, e os dois de uma linha com a altura do maior; um fechado fica s\xF3
     com o t\xEDtulo; um cart\xE3o sozinho usa a largura toda. No celular, um embaixo do outro, como sempre. */
  @media (min-width: 1000px) {
    .cfg-pares { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 18px; align-items: stretch; align-content: start; }
    .cfg-pares > .cfg-junto { display: contents !important; }
    .cfg-pares > *, .cfg-pares > .cfg-junto > * { min-width: 0; }
    .cfg-pares > :not(.cfg-junto), .cfg-pares > .cfg-junto > * { margin-top: 0 !important; margin-bottom: 0 !important; }
    .cfg-pares > .fechada, .cfg-pares > .cfg-junto > .fechada { align-self: start; }
    .cfg-pares.mos-um > *, .cfg-pares.mos-um > .cfg-junto > * { grid-column: 1 / -1; }
  }
  ::highlight(busca-rapida) { background-color: color-mix(in srgb, var(--rv-accent) 26%, var(--rv-surface)); color: var(--rv-text); text-decoration: underline 2px var(--rv-accent); text-underline-offset: 2px; }
`,qa=i=>typeof i=="boolean"?i:typeof matchMedia=="function"&&!matchMedia("(min-width: 1000px)").matches,Oo=(i,e,t)=>typeof window<"u"&&typeof window.realcarBusca=="function"?window.realcarBusca(i,e,t):0,Po="Nada com esse nome. Tente outra palavra.",ps=(i,e)=>i instanceof TypeError||i&&i.code==="disconnected"?"Sem conex\xE3o com o Home Assistant.":`O ${e} n\xE3o respondeu.`,hs=(i,e)=>d`<div class="panel nao-veio" role="status"><p>${i}</p><button type="button" class="btn outline" @click=${e}>${Ea("rotate-ccw")}Tentar de novo</button></div>`,Hn=150,Vn=i=>[...i.children].flatMap(e=>e.classList.contains("cfg-junto")?[...e.children]:[e]);function Un(i){i.classList.toggle("mos-um",Vn(i).filter(e=>e.getClientRects().length>0).length<2)}var us=i=>class extends i{_buscando(e){return!!this._busca&&!!at(this._busca[e])}_casa(e,...t){return this._buscando(e)?at(t.join(" ")).includes(at(this._busca[e])):!0}_buscaCampo(e,t,a=!1,o=b){let r=this._busca&&this._busca[e]||"",s=d`<div class="busca-rapida">${Ea("search")}<input id=${`busca-${e}`} type="search" autocomplete="off" enterkeyhint="search" placeholder="Procurar" aria-label=${t}
          .value=${r} @input=${n=>this._busca={...this._busca||{},[e]:n.target.value}}
          @keydown=${n=>{n.key==="Escape"&&r&&(n.stopPropagation(),this._buscaLimpar(e))}} />
        ${r?d`<button type="button" class="busca-x" aria-label="Limpar a busca" @click=${()=>this._buscaLimpar(e)}>${Ea("x")}</button>`:b}</div>`;return d`${o===b?s:d`<div class="busca-linha">${s}${o}</div>`}
        ${a&&this._buscando(e)?this._buscaNada(e):b}`}_buscaNada(e,t="",a=()=>this._buscaLimpar(e)){return d`<div class="busca-nada" role="status" id=${t||b} ?hidden=${!!t}><p>${Po}</p><button type="button" class="btn outline" @click=${a}>${Ea("x")}Limpar</button></div>`}_buscaLimpar(e){let t={...this._busca||{}};delete t[e],this._busca=t}_buscaSaiu(){this._busca&&Object.keys(this._busca).length&&(this._busca={}),clearTimeout(this._realceT),this._realceQ="",Oo(null,"")}_realcarDepois(e=""){let t=at(e)?e:Object.values(this._busca||{}).find(a=>at(a))||"";if(clearTimeout(this._realceT),!at(t)){this._realceQ&&(this._realceQ="",Oo(null,""));return}this._realceT=setTimeout(()=>{this._realceQ=t,Oo(this.renderRoot,t)},Hn)}_cfgPares(){this._cfgParesRaf||!this.renderRoot?.querySelector(".cfg-pares")||(this._cfgParesRaf=requestAnimationFrame(()=>{if(this._cfgParesRaf=0,this.renderRoot)for(let e of this.renderRoot.querySelectorAll(".cfg-pares"))Un(e)}))}_buscaCartoes(e,t){let a=[...e.querySelectorAll(".panel")].filter(s=>!s.parentElement.closest(".panel")),o=!1,r=this._buscando(t)?at(this._busca[t]):"";for(let s of a)!r||at(s.textContent).includes(r)?(s.removeAttribute("data-busca-fora"),o=!0):s.setAttribute("data-busca-fora","");return o}};var Ro=(i,e="")=>d`<svg class="i ${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${we(ue[i]||ue.star||"")}</svg>`,Wn=/(Q|More|Adding|Busy|Open|Shut)$|^(busy|err|erro|step|rec|shut|aberto|loading)$/,fs=`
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
  .sair-caixa .sair-salvar { background: var(--acao, #1a7f37); border: 0; color: #fff; }
`,ms=(i,e)=>JSON.stringify(e.map(t=>i?i[t]:void 0)),gs=i=>class extends i{_guardaAbriu(){let e=this._form;if(!this._sheet||!e||!this._guardaSalvar(this._sheet)){this._guarda=null;return}let t=Object.keys(e).filter(a=>!Wn.test(a));this._guarda={sheet:this._sheet,chaves:t,sinal:ms(e,t)},this._sair=!1}_mudou(){let e=this._guarda;return!!(e&&this._sheet===e.sheet&&this._form&&ms(this._form,e.chaves)!==e.sinal)}_fechar(){if(this._mudou()){this._sair=!0,this.requestUpdate();return}this._closeSheet()}_guardaPop(){return this._guardaPula?(this._guardaPula=!1,this.requestUpdate(),!0):this._mudou()?this._sair?(this._sair=!1,this._guarda=null,!1):(this._guardaPula=!0,this._sair=!0,history.forward(),setTimeout(()=>{this._guardaPula&&(this._guardaPula=!1,this.requestUpdate())},800),!0):!1}_sairDescartar(){this._sair=!1,this._guarda=null,this._closeSheet()}async _sairSalvar(){this._sair=!1;let e=this._guardaSalvar(this._sheet);this.requestUpdate(),e&&typeof this[e]=="function"&&await this[e]()}_renderSair(){return!this._sair||!this._mudou()?b:d`<div class="sair-fundo" @click=${e=>{e.target===e.currentTarget&&(this._sair=!1,this.requestUpdate())}}>
        <div class="sair-caixa" role="alertdialog" aria-modal="true" aria-labelledby="sair-t">
          <div class="sair-cab"><span class="ic">${Ro("circle-alert")}</span><h2 id="sair-t">Salvar as mudanças?</h2></div>
          <p>Você mudou e não salvou.</p>
          <div class="sair-bts">
            <button class="sair-descartar" @click=${()=>this._sairDescartar()}>${Ro("x")}Descartar</button>
            <button class="sair-salvar" @click=${()=>this._sairSalvar()}>${Ro("check")}Salvar</button>
          </div>
        </div>
      </div>`}};var Ta=i=>d`<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${we(ue[i])}</svg>`,Oa=i=>String(i).padStart(2,"0"),Yn=i=>{let e=new Date(i);return`${Oa(e.getDate())}/${Oa(e.getMonth()+1)}/${e.getFullYear()}, ${Oa(e.getHours())}:${Oa(e.getMinutes())}`},bs=i=>class extends i{_dadosMudou(e){!e&&!this._dados||(this._dados=e,this.requestUpdate())}_dadosNaoAbriu(){return!!(this._dados&&this._dados.nao_abriu)}_dadosFaixa(){let e=this._dados||{},t=e.nao_abriu?"O que voc\xEA mudar agora n\xE3o fica guardado: os dados n\xE3o abriram.":e.falha==="cheio"?"O disco do Home Assistant est\xE1 cheio: o que voc\xEA mudar agora n\xE3o fica guardado. Apague backups antigos em Configura\xE7\xF5es \u203A Sistema \u203A Backups.":e.falha?"N\xE3o consegui guardar o que mudou. Tento de novo sozinho.":"";return t?d`<div class="offline" role="alert">${Ta("triangle-alert")}<span>${t}</span></div>`:b}_dadosCard(e=!1){let t=this._dados||{},a=o=>this._secHead("triangle-alert","Os dados n\xE3o abriram",o);return t.nao_abriu?d`<div class="panel dados-aviso">
          ${a(`N\xE3o consegui abrir os dados guardados. Nada foi apagado. Restaure um backup ou importe um arquivo.${e?" At\xE9 l\xE1, o Exportar e o Criar backup ficam desligados, para n\xE3o guardar uma casa vazia.":""}`)}
          ${e?b:d`<div class="btn-row sec-actions"><button class="btn outline sm" @click=${()=>this._openBackups()}>${Ta("archive-restore")}Ver backups</button></div>`}
        </div>`:!t.voltou||e?b:d`<div class="panel dados-aviso">
        ${a(`O arquivo dos dados estragou. Voltei \xE0 vers\xE3o de ${Yn(t.voltou)}. O que mudou depois dela se perdeu.`)}
        <div class="btn-row sec-actions two">
          <button class="btn outline sm" @click=${()=>this._dadosEntendi()}>${Ta("check")}Entendi</button>
          <button class="btn outline sm" @click=${()=>this._openVersions()}>${Ta("archive-restore")}Ver versões</button>
        </div>
      </div>`}_dadosEntendido(){return this.api.dadosEntendi()}async _dadosEntendi(){try{await this._dadosEntendido()}catch(e){this._showToast(e.message)}}},vs=`
  .dados-aviso .mais-ic { background: var(--rv-late-soft); color: var(--rv-late); }
  .dados-aviso .sec-actions { display: grid; grid-template-columns: 1fr; gap: 8px; }
  .dados-aviso .sec-actions.two { grid-template-columns: 1fr 1fr; }
  .dados-aviso .sec-actions .btn { width: 100%; min-width: 0; min-height: 50px; padding: 0 10px; font-size: 15px; justify-content: center; }
  @media (min-width: 1000px) {
    .dados-aviso .sec-actions { grid-template-columns: 280px; justify-content: end; }
    .dados-aviso .sec-actions.two { grid-template-columns: 280px 280px; }
    .cfg-pares .dados-aviso { grid-column: 1 / -1; } /* na aba Dados, a largura toda: \xE9 sobre os cart\xF5es de baixo */
  }
`;var Jn=":scope > .flabel, :scope > .flabel-row > .flabel";var Ra=i=>(i||"").replace(/\s+/g," ").trim(),Kn="small, .pick-sub, .sub, .imp-sub, .badge, .count",Pa=i=>Ra([...i.childNodes].filter(e=>e.nodeType===3||e.nodeType===1&&!e.matches(Kn)).map(e=>e.textContent).join(" "));function Xn(i){let e=n=>n.closest(".field")===i&&!n.closest(".flabel, .flabel-row, [data-do-outro]"),t=[...i.querySelectorAll(".eq-sel .eq-tx > b")].filter(e).map(Pa).filter(Boolean);if(t.length)return t.length===1?t[0]:i.getAttribute("data-varios")||"V\xE1rios equipamentos";let a=[...i.querySelectorAll("input[type='checkbox']")].filter(n=>e(n)&&n.checked).map(n=>n.getAttribute("aria-label")||Pa(n.closest(".row, li, label")||n)),o=[...i.querySelectorAll(".on, .sel, [aria-pressed='true'], [aria-checked='true'], [aria-selected='true']")].filter(n=>e(n)&&n.matches("button, [role='radio'], [role='checkbox'], [role='option'], .pick, .pk, .chip, .swatch, .sw")).map(n=>n.getAttribute("data-valor")||Pa(n)||n.getAttribute("title")||n.getAttribute("aria-label")||"").concat([...i.querySelectorAll(".time-chip")].filter(e).map(Pa)).concat(a).filter(Boolean);if(o.length)return[...new Set(o)].join(", ");let r=[...i.querySelectorAll("textarea, input:not([type='checkbox']):not([type='radio']):not([type='file']):not([type='hidden']):not([type='range']), select")].filter(e).map(n=>n.tagName==="SELECT"?(n.selectedOptions[0]||{}).textContent:(n.value||"").split(`
`)[0]).map(Ra).filter(Boolean);return r.length?r.join(" "):[...i.querySelectorAll(".pickf .pf-v")].filter(e).map(n=>Ra(n.textContent)).filter(n=>n&&!/^--/.test(n)).join(" at\xE9 ")||i.getAttribute("data-vazio")||""}var Zn=/^(notas?|observaç|lista|cor\b|fotos?|descriç|data|hora|dose|frequência|zona|duraç|pessoa|repetiç|categoria|opç)/i;function Gn(i){let e=Ra(i);return/^categoria/i.test(e)?"Sem categoria":/^quem\b/i.test(e)?"Ningu\xE9m":Zn.test(e)?"Nenhuma":"Nenhum"}function Do(i){if(!(!i||!i.querySelectorAll))for(let e of i.querySelectorAll(".sheet .field.dobravel")){let t=e.querySelector(Jn);if(!t)continue;let a=t.querySelector(".fl-val")?"":Xn(e)||Gn(t.textContent),o=a.length>160?a.slice(0,159)+"\u2026":a;o?t.getAttribute("data-val")!==o&&t.setAttribute("data-val",o):t.hasAttribute("data-val")&&t.removeAttribute("data-val")}}var xs="./fonts/barlow-400.woff2";var _s="./fonts/barlow-500.woff2";var ws="./fonts/barlow-600.woff2";var ys="./fonts/barlow-condensed-500.woff2";var $s="./fonts/barlow-condensed-600.woff2";var ks="./fonts/barlow-condensed-700.woff2";var As="./fonts/caveat-var.woff2";var Ss='system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',Ms=`"MM Barlow", ${Ss}`,Cs=`"MM Barlow Condensed", ${Ss}`,Es='"MM Caveat", "Segoe Print", "Bradley Hand", cursive';function qs(){if(document.getElementById("memoria-fonts"))return;let i=(t,a,o)=>`@font-face{font-family:"${t}";src:url(${JSON.stringify(a)}) format("woff2");font-weight:${o};font-style:normal;font-display:swap}`,e=document.createElement("style");e.id="memoria-fonts",e.textContent=[i("MM Barlow",xs,400),i("MM Barlow",_s,500),i("MM Barlow",ws,"600 900"),i("MM Barlow Condensed",ys,500),i("MM Barlow Condensed",$s,600),i("MM Barlow Condensed",ks,"700 900"),i("MM Caveat",As,"400 700")].join(`
`),document.head.appendChild(e)}var Ts=dt`
  :host {
    --rv-body: ${ke(Ms)};
    --rv-display: ${ke(Cs)};
    --mm-hand: ${ke(Es)};
    /* paper (light) */
    --paper: #fffcf3;
    --paper-back: #f4eddb;
    --paper-edge: #e3d9bf;
    --ink: #253354;
    --ink-soft: #5f6977; /* a auditoria UX de 9/12: 4,5:1 sobre o papel (o #7a7f90 dava 3,9) */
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
    --rv-muted: #5f5869; /* a auditoria UX de 9/12: 4,5:1 também sobre o cinza dos campos */
    --rv-faint: #a69eb2;
    --rv-nav: var(--rv-surface);
    --rv-scrim: rgba(24, 18, 34, 0.42);
    --rv-shadow: 0 18px 50px rgba(45, 30, 80, 0.18);
    --rv-on-accent: #17111f;
    --rv-late: #d92d20;
    --rv-on-late: #fff;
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
    --rv-on-late: #1a0806; /* branco sobre o coral claro dá 2,8:1 */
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
  /* 1.111.0 (a skill padroes-tela, «Proibido» 1): o título pequeno, sem maiúsculas, com a medida do título de campo */
  /* 1.111.0 (a skill padroes-tela, «Proibido» 4: o vão vem da classe, não do style="…px") */
  /* o campo logo depois do estado da IA (Falar e IA): 14 px abaixo do estado, 18 px entre um campo e outro */
  .ai-state ~ .field {
    margin: 18px 0 0;
  }
  .ai-state + .field {
    margin: 14px 0 0;
  }
  /* o X que limpa o Procurar, 40 px */
  .search-box > .icon-btn {
    width: 40px;
    height: 40px;
  }
  /* Modo de ver: os botões 8 px abaixo do título, e a frase 8 px abaixo deles */
  .seg.view-seg,
  .hint.view-hint {
    margin-top: 8px;
  }
  .hint.view-hint {
    white-space: normal;
  }
  .overline {
    font-size: 14px;
    font-weight: 500;
    line-height: 1.3;
    color: var(--rv-text-2);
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
    font-size: 34px;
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
  .items > .item:not(.dragging):nth-child(n + 13),
  .shelf-list > .bl-linha:nth-child(n + 13) {
    content-visibility: auto;
    contain-intrinsic-size: auto none auto 68px;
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
  /* 1.98.0 (o dono: "breve explicação das opções, igual tem no adicionar do resolvia"): o nome e a frase do que faz embaixo,
     como a dica das chaves */
  .menu-row.op-dica {
    align-items: flex-start;
  }
  .menu-row.op-dica > .i {
    margin-top: 1px;
  }
  .op-txt {
    display: grid;
    gap: 2px;
    min-width: 0;
  }
  .op-txt > b {
    font-weight: 500;
  }
  .op-txt > small {
    font-size: 13px;
    font-weight: 400;
    line-height: 1.35;
    color: var(--rv-muted);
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
    color: var(--rv-muted);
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
  /* 1.110.2 (o dono: «O nome resolvia lá embaixo deve ficar com ia colorido igual o correria, vale para todos os apps»): o
     «IA» do nome na cor do «IA» da marca do alto (o .brand span) */
  .foot b .ia {
    color: var(--rv-accent-ink);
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
    color: var(--rv-on-late);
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
    grid-template-columns: minmax(0, 1fr); /* um nome comprido termina em «…» e o número fica na barra */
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
  /* 1.108.3: the notes open now, beside Agora, like the ResolvIA (the same red pill) */
  .side-badge {
    margin-left: auto;
    min-width: 22px;
    height: 20px;
    padding: 0 6px;
    border-radius: 11px;
    background: var(--rv-late);
    color: var(--rv-on-late);
    font-family: var(--rv-display);
    font-size: 13px;
    font-weight: 600;
    line-height: 20px;
    text-align: center;
    font-variant-numeric: tabular-nums;
    box-sizing: border-box;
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
    color: var(--rv-muted);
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
    /* 1.99.0: as janelas de adicionar e de editar com o dobro da largura (até 1280 px), 24 px de folga de cada lado */
    :host(:not([full])) .sheet.larga {
      max-width: min(1280px, calc(100vw - var(--rv-side-w) - 48px));
    }
    /* 1.99.1 (o dono: "como aumentamos a largura, esses 3 botões cabem numa linha só nessa versão com largura aumentada"):
       na janela larga, o Colar, o Como está e o Organizar numa linha, do mesmo tamanho */
    :host(:not([full])) .sheet.larga .sheet-actions.tri {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }
    :host(:not([full])) .sheet.larga .sheet-actions.tri > .btn.primary {
      grid-column: auto;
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
    overflow: hidden;
    overscroll-behavior: contain;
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
    scroll-padding-top: 76px;
    box-shadow: var(--rv-shadow);
    animation: rv-up 0.3s cubic-bezier(0.2, 0.9, 0.25, 1) both;
  }
  @keyframes rv-up {
    from {
      transform: translateY(100%);
    }
  }
  .sheet-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    margin-bottom: 14px;
  }
  /* a janela com o acabamento dos outros apps (a revisão da primeira versão; o dono: "Tudo que é big e padrão pode ajustar"):
     a linha embaixo do título, de borda a borda, e nenhuma alça (a janela não arrasta); o título e o X ficam à vista
     enquanto ela rola */
  .sheet > .sheet-head {
    position: sticky;
    top: -10px; /* o respiro de cima da janela: o grudado conta a partir dele */
    z-index: 3;
    margin: -10px -20px 18px;
    padding: 14px 20px 12px;
    background: var(--rv-surface);
    border-bottom: 1px solid var(--rv-line);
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
  /* 1.95.2 (padrão do GerencIA): linha fina separando campos fixos (como Nome) dos campos dobráveis */
  .sheet .field:not(.dobravel):has(+ .field.dobravel) {
    border-bottom: 1px solid var(--rv-line);
    padding-bottom: 18px;
  }
  .sheet .field.dobravel + .field:not(.dobravel) {
    border-top: 1px solid var(--rv-line);
    padding-top: 18px;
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
  /* o Adicionar e abrir outro (PADROES.md): o nome em duas linhas justas cabe nos 50 px da família, com o ícone (o dono:
     "Botões devem ter ícone"; onde nem assim cabe, o semcorte.js diminui a letra antes de tirar o ícone) */
  .sheet-actions > .btn.outro,
  .sheet-actions > .btn.outro ~ .btn.primary {
    white-space: normal;
    line-height: 1.12;
    padding-top: 3px;
    padding-bottom: 3px;
    text-wrap: balance;
  }
  /* no celular estreito, o respiro de dentro menor: o nome em duas linhas cabe nos 50 px com o ícone (o dono: "Todo. Botões devem ter ícone"; em 320 px ia para três linhas, 58 px) */
  @media (max-width: 380px) {
    .sheet-actions > .btn.outro,
    .sheet-actions > .btn.outro ~ .btn.primary {
      padding-left: 10px;
      padding-right: 10px;
      gap: 5px;
    }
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
    background: var(--acao, #1a7f37);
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
  /* o Abrir tudo e o Fechar tudo da janela no cabeçalho, antes do X (o dono, com as duas linhas no alto: "gostei da ideia 1,
     pode seguir"); numa tela estreita, só o ícone */
  .sheet-head > .dobrar-tudo.dt-cab {
    flex: none;
    margin-left: auto;
  }
  @media (max-width: 420px) {
    .sheet-head > .dobrar-tudo.dt-cab .dt-l {
      display: none;
    }
  }
  /* PADROES.md (o dono: "Botões de novo/adicionar xxxxx deve ter uma cor fixa entre os apps, pode ser cor laranja que não
     temos em nossos temas"): o Nova <coisa> e o Adicionar <coisa> das telas em laranja, #c83c0a, fora da paleta */
  .btn.nova {
    background: var(--nova, #c83c0a);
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
  /* PADROES.md: botões lado a lado têm o mesmo tamanho; na confirmação, metade para cada um */
  .confirm-text + .sheet-actions > .btn {
    flex: 1 1 0;
    min-width: 0;
    padding-inline: 10px; /* em 320 px, mais lugar para o nome */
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
  /* o Ver IA numa linha só dele, embaixo do aviso */
  .imp-error.soft .text-btn.inline {
    display: flex;
    padding: 6px 0 0;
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
    font-size: 34px;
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
    min-height: 40px;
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
  /* 1.101.0 (o dono: "amei a ideia de duas colunas nas config. faz em TODOS os apps na config."): nas linhas de dois das
     Configurações o cartão tem meia largura; os dois botões dividem a linha até 280 px cada, sem sair do cartão, e o
     Baixar de cada formato fica à direita da linha */
  @media (min-width: 1000px) {
    .cfg-pares #dados .sec-actions.two {
      grid-template-columns: repeat(2, minmax(0, 280px));
    }
    .cfg-pares #dados .sec-actions.two .btn {
      width: auto;
    }
    .cfg-pares #dados .opts .btn {
      margin-left: auto;
      max-width: 100%;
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
     as many of at least 170 px as fit; a long name goes to a second line */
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
    overflow: visible;
    white-space: normal;
    text-align: center;
    line-height: 1.2;
    overflow-wrap: break-word;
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
    min-height: 40px;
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
  /* a marca do Selecionar (busca.js) na cor do app: dentro da linha, a --rv-accent é a do bloco */
  .block-row.selr .sel-mark.on {
    background: var(--mm-cor-app, var(--rv-accent));
    border-color: var(--mm-cor-app, var(--rv-accent));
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
  :is(.block-opts, .cat-opts) .opt-rows {
    margin: 4px 0 0 26px;
    padding: 0 12px;
    border: 1px solid var(--rv-line);
    border-radius: 14px;
  }
  :is(.block-opts, .cat-opts) .opt-rows .row {
    padding: 8px 0;
    border: 0;
  }
  :is(.block-opts, .cat-opts) .opt-rows .row + .row {
    border-top: 1px solid var(--rv-line);
  }
  :is(.block-opts, .cat-opts) .opt-rows .row .label {
    font-size: 14px;
    font-weight: 500;
    color: var(--rv-text-2);
  }
  :is(.block-opts, .cat-opts) .opt-rows .row .hint {
    white-space: normal;
  }
  /* 1.109.0 (o dono: «se o mandar de novo quando mudar é filho do gemini notebook, deve estar em sub opção com recuo.»):
     a opção que depende da de cima fica recuada embaixo dela, até o texto da de cima, sem a linha entre as duas */
  :is(.block-opts, .cat-opts) .opt-rows .row.sub-row {
    padding-left: 26px;
  }
  :is(.block-opts, .cat-opts) .opt-rows .row + .row.sub-row {
    padding-top: 0;
    border-top: 0;
  }
  /* 1.106.0: o Gemini Notebook nas Opções do Ajustes do bloco: o status com o ponto (1.108.2: uma chave, sem o botão) */
  .block-opts .nb-status {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 8px;
    font-size: 14px;
    color: var(--rv-text);
  }
  .block-opts .nb-status .dot {
    width: 9px;
    height: 9px;
    border-radius: 50%;
    flex: none;
    background: var(--rv-faint);
  }
  .block-opts .nb-status.ok .dot {
    background: #2fb67c;
  }
  .block-opts .nb-status.bad {
    color: var(--rv-late);
  }
  .block-opts .nb-status.bad .dot {
    background: var(--rv-late);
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
  /* 1.100.0: os cartões Ativas e Inativas de Categorias, com quantas ao lado do título */
  .cats-panel > .mais-head > .mh-count {
    margin-left: auto;
    font-size: 14px;
    font-weight: 600;
    color: var(--rv-muted);
  }
  .cats-panel.inativas .cat-row .tile {
    opacity: 0.6;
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
  /* o dono: "a tela do falar pode ficar bem menor, para todos os apps": a janela do Falar (o _passoFalar) até 440 px,
     no meio, também quando é um passo da janela larga de adicionar (lá, sem o .larga); no celular, como antes */
  .sheet.falar {
    max-width: 440px;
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
    font-size: 15px;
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
`,Os=dt`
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
  /* o nome do bloco usa o lugar que há (o --n é quantos cartões a linha tem) e só aí termina em «…» */
  .tchip .t-nome {
    max-width: max(9.5em, calc((100vw - 400px) / var(--n, 4) - 130px));
  }
  .tchip .t-mais {
    flex: none;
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
    padding: 10px 20px calc(22px + env(safe-area-inset-bottom, 0px));
  }
  :host([janela]) .root .scrim {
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
      width: 24px;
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
  /* 1.110.8 (PADROES.md: Faixa de alerta e alerta retrátil) */
  .hint-card {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 11px 13px;
    margin: -2px 0 16px;
    border-radius: 12px;
    background: color-mix(in srgb, var(--rv-warn, #b45309) 12%, var(--rv-surface));
    border: 1px solid color-mix(in srgb, var(--rv-warn, #b45309) 32%, transparent);
    color: var(--rv-text-2);
    font-size: 14px;
    line-height: 1.4;
  }
  .hint-card.arch-card {
    border-color: var(--rv-line);
  }
  .hint-card > .i {
    color: var(--rv-warn, #b45309);
  }
  .aviso-det {
    background: color-mix(in srgb, var(--rv-warn, #b45309) 12%, var(--rv-surface));
    border: 1px solid color-mix(in srgb, var(--rv-warn, #b45309) 32%, transparent);
    border-radius: 12px;
    overflow: hidden;
  }
  .aviso-det > summary {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 11px 13px;
    cursor: pointer;
    list-style: none;
    font-size: 14px;
    font-weight: 650;
    color: var(--rv-warn, #b45309);
    -webkit-tap-highlight-color: transparent;
  }
  .aviso-det > summary::-webkit-details-marker { display: none; }
  .aviso-det > summary .av-t { flex: 1 1 auto; min-width: 0; }
  .aviso-det > summary .av-n {
    font-size: 13px;
    font-weight: 600;
    padding: 2px 8px;
    border-radius: 999px;
    background: color-mix(in srgb, var(--rv-warn, #b45309) 14%, transparent);
    color: var(--rv-warn, #b45309);
    white-space: nowrap;
  }
  .aviso-det > summary .av-ch { width: 16px; height: 16px; flex: none; transition: transform .15s; }
  .aviso-det[open] > summary .av-ch { transform: rotate(180deg); }
  .aviso-det .av-lista {
    list-style: none;
    margin: 0;
    padding: 0 13px 10px;
    border-top: 1px solid color-mix(in srgb, var(--rv-warn, #b45309) 18%, transparent);
  }
  .aviso-det .av-lista li {
    padding: 7px 0;
    font-size: 13.5px;
    color: var(--rv-text);
    border-top: 1px solid color-mix(in srgb, var(--rv-warn, #b45309) 14%, transparent);
  }
  .aviso-det .av-lista li:first-child { border-top: 0; padding-top: 9px; }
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
  .chip-row.grid .pick,
  .chip-track .pick {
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
      font-size: 14px;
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
    width: 32px;
    height: 32px;
    padding: 7px;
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
  /* 1.114.0 (o dono, com os prints da CronologIA: "Cards fora do tamanho padrão, revisar todos os apps, os cards devem ter
     uma altura padrão em TODOS os APPS"): fechado, todo cartão com título tem a mesma altura nos 8 apps, 78 px por dentro,
     com o título no meio */
  .panel.dobra.fechada {
    padding-top: 0 !important;
    padding-bottom: 0 !important;
  }
  .panel.dobra.fechada > .mais-head {
    box-sizing: border-box;
    display: flex;
    align-items: center;
    min-height: 78px;
    margin-top: 0 !important;
    margin-bottom: 0 !important;
    padding-top: 8px !important;
    padding-bottom: 8px !important;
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
  /* 1.98.1 (o dono, com os prints do Relatório do ResolvIA e do CorrerIA: "veja o relatório do correria os campos se
     expandem na largura… faz igual do correria que ficou top"): as escolhas num cartão (.panel.rep-tools), na largura toda
     dele, sem o limite de 280 px de cada uma */
  .rep-tools {
    display: grid;
    grid-template-columns: repeat(var(--n, 2), minmax(0, 1fr));
    gap: 10px;
    margin: 0;
  }
  .panel.rep-tools {
    padding: 14px;
    margin: 0;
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
  :host {
    accent-color: var(--rv-accent, #B99BFF);
  }
  @media (prefers-reduced-motion: no-preference) {
    :host { interpolate-size: allow-keywords; }
    .toast { transition: opacity 0.16s ease-out, translate 0.16s ease-out; }
    @starting-style { .toast { opacity: 0; translate: 0 8px; } }
  }
  :is(input, select, textarea):focus-visible { scroll-margin-top: 20px; }
  h1, h2, h3 { text-wrap: balance; }
  p, .lead, .help, .hint, .g-empty { text-wrap: pretty; }
  :is(.badge, .g-n) { text-box: trim-both cap alphabetic; }
  @supports (container-type: scroll-state) {
    .tabs-wrap { container-type: scroll-state; container-name: sticky-bar; }
    @container sticky-bar scroll-state(stuck: top) {
      .more-tabs { box-shadow: 0 6px 18px color-mix(in srgb, #000 20%, transparent); }
    }
  }
  .sr-only { position: absolute !important; width: 1px !important; height: 1px !important; margin: -1px !important; overflow: hidden !important; clip-path: inset(50%) !important; white-space: nowrap !important; border: 0 !important; }
  .skeleton[aria-busy="true"] {
    --skeleton-tone: color-mix(in oklab, var(--rv-surface) 86%, var(--rv-text));
    --skeleton-highlight: color-mix(in oklab, var(--rv-surface) 74%, var(--rv-text));
  }
  .skeleton[aria-busy="true"] .skel-bar {
    border-radius: 10px;
    background: linear-gradient(90deg, var(--skeleton-tone) 25%, var(--skeleton-highlight) 50%, var(--skeleton-tone) 75%);
    background-size: 200% 100%;
    animation: skel-shimmer 1.4s ease-in-out infinite;
  }
  .skeleton[aria-busy="true"] .skel-bar { height: 14px; margin: 10px 0; }
  @keyframes skel-shimmer { from { background-position: 200% 0; } to { background-position: -200% 0; } }
  @media (prefers-reduced-motion: reduce) {
    .skeleton[aria-busy="true"] .skel-bar { animation: none; background: var(--skeleton-tone); }
  }
  @media (forced-colors: active) {
    :focus-visible { outline: 2px solid Highlight !important; outline-offset: 2px; }
    .btn, .panel, .chip, .tab { border: 1px solid ButtonBorder; }
    .tab.on, .chip.on, .btn.pri { border: 2px solid Highlight; }
    .skeleton[aria-busy="true"] { --skeleton-tone: GrayText; --skeleton-highlight: GrayText; }
    .skeleton[aria-busy="true"] .skel-bar { forced-color-adjust: none; }
  }
  input[type="checkbox"][switch] { accent-color: var(--rv-accent); }
  input[type="checkbox"][switch]:focus-visible { outline: 3px solid var(--rv-accent); outline-offset: 3px; }
  .g-svg, .g-bars, .chart-svg { content-visibility: auto; contain-intrinsic-size: auto none auto 220px; }
  [data-offscreen="true"], [data-offscreen="true"] * { animation-play-state: paused !important; }
  /* A janela aberta não rola a tela de trás */
  dialog:modal { overscroll-behavior: contain; }
  dialog::backdrop { overflow: hidden; overscroll-behavior: contain; }
  
`;var Ps="https://github.com/diegozapella63",rl=[["CronologIA","cronologia-ha","calendar-days","Agenda da fam\xEDlia, rem\xE9dios, rotinas e placar."],["ResolvIA","resolvia-ha","list-checks","Listas de tarefas com prazos, pontos e repeti\xE7\xE3o."],["GerencIA","gerencia-ha","wallet","Finan\xE7as da casa: caixa, cart\xF5es e investimentos."],["InventarIA","inventario-ha","package","Invent\xE1rio da casa: c\xF4modos, itens e valores."],["EconomIA","economia-ha","receipt","Lista de compras com o melhor pre\xE7o perto de casa."],["MemorIA","memoria-ha","book-open","Cadernos de anota\xE7\xE3o que abrem na hora certa."],["OdisseIA","odisseia","clapperboard","Filmes, s\xE9ries, jogos e livros da casa."],["CorrerIA","correria-ha","message-circle","Pergunte e pe\xE7a a qualquer app, na Conversa ou no WhatsApp."]],At=i=>d`<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${we(ue[i]||ue.info)}</svg>`,nl=i=>d`<span class="ab-wm">${i.slice(0,-2)}<span>${i.slice(-2)}</span></span>`,Rs=(i,e,t)=>d`<a class=${t} href=${i} target="_blank" rel="noopener">${e}</a>`;function Ds({app:i,version:e}){return d`<div class="about">
    <div class="about-hero">
      <span class="ab-mark" aria-hidden="true">${At("zap")}</span>
      <h2 class="ab-name">Correr<span>IA</span> Code</h2>
      <p class="ab-what">desenvolvimento de softwares</p>
      <p class="ab-tag">Feito na correria, rodado pela IA.</p>
    </div>

    <div class="panel about-why">
      <div class="mais-head"><span class="mais-ic" aria-hidden="true">${At("hourglass")}</span><h2>Por que CorrerIA?</h2></div>
      <p>Porque eu sou um programador sem tempo: vivo na correria. Então eu uso a IA para rodar tudo isso aqui. Ela escreve, testa e publica; eu dou as ideias e reclamo dos botões tortos.</p>
    </div>

    <div class="panel">
      <div class="mais-head"><span class="mais-ic" aria-hidden="true">${At("layers")}</span><h2>Os apps</h2></div>
      <ul class="about-apps" aria-label="Os apps">
        ${rl.map(([t,a,o,r])=>d`<li>
            ${Rs(`${Ps}/${a}`,d`<span class="mais-ic" aria-hidden="true">${At(o)}</span>
                <span class="mb"><b class="ab-app">${nl(t)}${t===i?d`<em class="ab-here">Este app · v${e}</em>`:""}</b><span>${r}</span></span>
                ${At("external-link")}`,`ab-row${t===i?" here":""}`)}
          </li>`)}
      </ul>
    </div>

    ${Rs(Ps,d`${At("external-link")}Meu GitHub`,"btn primary ab-github")}
  </div>`}var zs=dt`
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
    font-size: 15px;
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
`;var zo="M8 0h20a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8L0 13V7z",ll="M9.7 10a2.7 2.7 0 1 0-5.4 0a2.7 2.7 0 1 0 5.4 0z";function Is(i,e=new Date){let t=i.filter(o=>o.id!=="grafite"),a=Math.floor(Date.UTC(e.getFullYear(),e.getMonth(),e.getDate())/864e5);return t[(a%t.length+t.length)%t.length]}function Fs({theme:i,onTheme:e,icon:t}){return d`<div class="seg themes" role="radiogroup" aria-label="Tema">
    ${[["auto","Sistema","smartphone"],["light","Claro","sun"],["dark","Escuro","moon"]].map(([a,o,r])=>d`<button type="button" class=${i===a?"on":""} role="radio" aria-checked=${i===a?"true":"false"} @click=${()=>e(a)}>${t(r)}<span>${o}</span></button>`)}
  </div>`}function Da({palette:i,value:e,onPick:t,rotulo:a="Cor do app"}){return d`<div class="tag-swatches" role="radiogroup" aria-label=${a}>
    ${i.map(o=>d`<button type="button" class="tsw ${e===o.id?"on":""}" role="radio" aria-checked=${e===o.id?"true":"false"} style="--a:${o.fill}" @click=${()=>t(o.id)}>
        <svg viewBox="-5 -5 40 30" aria-hidden="true"><path class="sw-ring" d=${zo}></path><path class="sw-gap" d=${zo}></path><path class="sw-fill" d=${zo+ll}></path><path class="sw-check" d="m14.6 10.3 3.2 3.2 6.5-6.9"></path></svg>
        <span>${o.label}</span>
      </button>`)}
  </div>`}var Ns=`
  .seg.themes { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); width: 100%; margin: 2px 0 18px; }
  .seg.themes { min-height: 50px; }
  .seg.themes button { display: flex; flex-direction: row; align-items: center; justify-content: center; gap: 7px; height: auto; min-height: 0; padding: 0 6px; font-size: 15px; }
  .seg.themes button .i { width: 18px; height: 18px; margin: 0; flex: none; }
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
  /* o campo Cor de uma janela: 4 por linha no celular; 6, ou as 12 numa linha s\xF3, quando cabem */
  .field:has(> .tag-swatches) { container-type: inline-size; }
  .field > .tag-swatches { margin: 0 -6px; }
  .field > .chip-row + .tag-swatches { margin-top: 10px; }
  @container (min-width: 480px) { .field > .tag-swatches { grid-template-columns: repeat(6, minmax(0, 1fr)); } }
  @container (min-width: 900px) { .field > .tag-swatches { grid-template-columns: repeat(12, minmax(0, 1fr)); } }
`;var cl="(min-width: 1000px)";function Ls(i,e=""){if(!i.touches||i.touches.length!==1||window.matchMedia&&window.matchMedia(cl).matches)return null;let t=i.touches[0];if(t.clientX<24||t.clientX>window.innerWidth-24)return null;let a=`input, textarea, select, [contenteditable], .grip, [data-noswipe]${e?`, ${e}`:""}`;for(let o of i.composedPath()){if(o===i.currentTarget)break;if(!(o instanceof Element))continue;if(o.matches(a))return null;let r=getComputedStyle(o);if((r.overflowX==="auto"||r.overflowX==="scroll")&&o.scrollWidth>o.clientWidth+2)return null}return{x:t.clientX,y:t.clientY,at:Date.now()}}function js(i,e){if(!e||!i.changedTouches||!i.changedTouches.length)return 0;let t=i.changedTouches[0],a=t.clientX-e.x,o=t.clientY-e.y;return Math.abs(a)<70||Math.abs(a)<Math.abs(o)*2||Date.now()-e.at>800?0:a<0?1:-1}async function Io(i,e,t){for(let o=0;o<30&&i._view().name!==e;o++)await new Promise(r=>setTimeout(r,16));await i.updateComplete;let a=i.renderRoot.querySelector("main > .page, main > section");!a||!a.animate||window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches||a.animate([{opacity:0,transform:`translateX(${t>0?40:-40}px)`},{opacity:1,transform:"none"}],{duration:280,easing:"cubic-bezier(0.2, 0.8, 0.2, 1)"})}var ve={quick:!1,editing:null,menu:!1,fonte:""},za=()=>Object.assign(ve,{quick:!1,editing:null,menu:!1}),Vs=()=>!!(ve.quick||ve.editing||ve.menu),Bs=()=>typeof matchMedia=="function"&&matchMedia("(hover: none) and (pointer: coarse)").matches,mt=6;function Us(i){let e=Array.from(i&&i.clipboardData&&i.clipboardData.files||[]).filter(t=>/^image\//.test(t.type)||t.type==="application/pdf");return e.length?(i.preventDefault(),ve.fonte||(ve.fonte="arquivo"),e):null}async function Ia(i,e=[]){let t=e.slice(),a=r=>new Promise((s,n)=>{let l=new FileReader;l.onload=()=>s(String(l.result).split(",")[1]||""),l.onerror=()=>n(l.error),l.readAsDataURL(r)}),o=[];for(let r of Array.from(i||[])){let s=r.type==="application/pdf"||/\.pdf$/i.test(r.name||"");if(!s&&r.type&&!/^image\//.test(r.type)){o.push("Escolha uma foto ou um PDF.");continue}if(t.length>=mt){o.push(`At\xE9 ${mt} arquivos por mensagem.`);break}if(s){if(r.size>15*1024*1024){o.push("Arquivo grande demais (at\xE9 15 MB).");continue}t.push({nome:r.name||"arquivo.pdf",pdf:!0,mime:"application/pdf",data:await a(r),url:""});continue}try{let n=await createImageBitmap(r,{imageOrientation:"from-image"}),l=Math.min(1,1600/Math.max(n.width,n.height)),c=document.createElement("canvas");c.width=Math.max(1,Math.round(n.width*l)),c.height=Math.max(1,Math.round(n.height*l));let p=c.getContext("2d");p.fillStyle="#fff",p.fillRect(0,0,c.width,c.height),p.drawImage(n,0,0,c.width,c.height),n.close&&n.close();let h=await new Promise(u=>c.toBlob(u,"image/jpeg",.86));t.push({nome:r.name||`Foto ${t.length+1}.jpg`,pdf:!1,mime:"image/jpeg",data:await a(h),url:URL.createObjectURL(h)})}catch{o.push("N\xE3o consegui abrir essa foto. Use JPG ou PNG.")}}return{files:t,error:o[0]||""}}function dl(i,e=[]){try{let t=JSON.parse(localStorage.getItem(`${i}-perguntas`)||"null");if(Array.isArray(t))return t.filter(a=>typeof a=="string"&&a.trim())}catch{}return e}function Hs(i,e){try{e==null?localStorage.removeItem(`${i}-perguntas`):localStorage.setItem(`${i}-perguntas`,JSON.stringify(e))}catch{}}function Ws(i){try{let e=JSON.parse(localStorage.getItem(`${i}-perguntas-fechadas`)||"[]");return new Set(Array.isArray(e)?e:[])}catch{return new Set}}function pl(i,e){let t=Ws(i);t.has(e)?t.delete(e):t.add(e);try{localStorage.setItem(`${i}-perguntas-fechadas`,JSON.stringify([...t]))}catch{}}function Ys({lit:i,icon:e,app:t="",messages:a=[],draft:o="",busy:r=!1,error:s="",voice:n=null,examples:l=[],models:c=[],files:p=[],onDraft:h,onSend:u,onMic:v,onMicCancel:_,onAction:x,onAll:$,onClear:S,onClose:R,onAttach:H=null,onFileRemove:y=()=>{},onRedraw:O=()=>{}}){let{html:I,nothing:K}=i,X=()=>{let j=(o||"").trim();(j||p.length)&&!r&&u(j)},Z=t?dl(t,l):l,M=j=>(Object.assign(ve,j),O()),N=j=>{M({quick:!1}),u(j)},F=()=>{let j=ve.editing;if(j){let L=A=>{let z=(j.draft||"").trim(),D=A&&A.closest(".chat-ed-new")&&A.closest(".chat-ed-new").querySelector("input");D&&(D.value=""),z&&M({editing:{list:[...j.list,z],draft:""}})},g=Ws(t),k=(A,z,D,U="")=>I`<button type="button" class="chat-ed-h chat-ed-dobra ${U}" data-dobra=${A} aria-expanded=${g.has(A)?"false":"true"} @click=${()=>(pl(t,A),M({}))}>${e(z)}<span>${D}</span><span class="chat-ed-seta">${e("chevron-down")}</span></button>`;return I`<div class="chat-ed">
        ${k("prontas","pencil",`Perguntas prontas (${j.list.length})`)}
        ${g.has("prontas")?K:I`${j.list.map((A,z)=>I`<div class="chat-ed-row">
            <textarea class="chat-ed-txt" rows=${Math.min(4,Math.max(1,Math.ceil(A.length/32)))} maxlength="120" data-size="off" enterkeyhint="done" aria-label=${`Mudar \u201C${A}\u201D`} .value=${A}
              @input=${D=>j.list[z]=D.target.value} @keydown=${D=>{D.key==="Enter"&&!D.isComposing&&D.keyCode!==229&&(D.preventDefault(),D.target.blur())}}></textarea>
            <button type="button" class="icon-btn" aria-label=${`Tirar \u201C${A}\u201D`} @click=${()=>M({editing:{...j,list:j.list.filter((D,U)=>U!==z)}})}>${e("x")}</button></div>`)}
        <div class="chat-ed-new">
          <input type="text" maxlength="120" .value=${j.draft||""} placeholder="Nova pergunta" aria-label="Nova pergunta" enterkeyhint="done"
            @input=${A=>j.draft=A.target.value} @keydown=${A=>{A.key==="Enter"&&!A.isComposing&&A.keyCode!==229&&(A.preventDefault(),L(A.target))}} />
          <button type="button" class="btn nova sm" @click=${A=>L(A.currentTarget)}>${e("plus")}Adicionar</button>
        </div>`}
        ${(A=>A.length?I`${k("mais","sparkles",`Mais perguntas (${A.length})`,"chat-ed-mais")}
          ${g.has("mais")?K:A.map(z=>I`<button type="button" class="chat-ed-row chat-ed-modelo" aria-label=${`P\xF4r \u201C${z}\u201D`} @click=${()=>M({editing:{...j,list:[...j.list,z]}})}><span>${z}</span><span class="chat-ed-mais-ic">${e("plus")}</span></button>`)}`:K)(c.filter((A,z)=>c.indexOf(A)===z&&!j.list.includes(A)))}
        <div class="chat-ed-acts">
          <button type="button" class="btn outline sm" @click=${()=>(Hs(t,null),M({editing:{list:l.slice(),draft:""}}))}>${e("rotate-ccw")}Padrão</button>
          <button type="button" class="btn primary sm" @click=${()=>{let A=j.list.map(z=>String(z||"").trim()).filter(Boolean).concat((j.draft||"").trim()?[(j.draft||"").trim()]:[]);Hs(t,A.join(`
`)===l.join(`
`)?null:A),M({editing:null})}}>${e("check")}Pronto</button>
        </div>
      </div>`}return I`<div class="chat-ex">${Z.map(L=>I`<button type="button" class="pick" @click=${()=>N(L)}>${e("sparkles")}<span>${L}</span></button>`)}</div>
      ${t?I`<button type="button" class="text-btn chat-ed-open" @click=${()=>M({editing:{list:Z.slice(),draft:""}})}>${e("pencil")}Editar perguntas</button>`:K}`},Y=(j,L,g,k)=>I`<div class="chat-act ${g.state||"todo"}">
    <span class="chat-act-ic">${e(g.state==="done"?"check":g.state==="failed"?"circle-alert":g.icon||"sparkles")}</span>
    <span class="chat-act-tx">${g.label}${g.note?I`<small>${g.note}</small>`:K}</span>
    ${g.state==="done"?I`<span class="chat-act-ok">Feito</span>`:g.state==="doing"?I`<span class="chat-act-ok">…</span>`:I`<button type="button" class="btn primary sm" @click=${()=>x(L,k)}>${e(g.state==="failed"?"rotate-ccw":"check")}${g.state==="failed"?"Tentar de novo":"Fazer"}</button>`}
  </div>`,q=(j,L)=>{let g=(j.actions||[]).filter(A=>A.state!=="done"&&A.state!=="doing").length,k=j.role==="user"&&Array.isArray(j.anexos)?j.anexos:[];return I`<div class="chat-msg ${j.role==="user"?"me":"ia"}">
      ${j.text||k.length?I`<div class="chat-bubble">${k.map(A=>I`<span class="chat-arq">${e("paperclip")}${A}</span>`)}${j.text||""}</div>`:K}
      ${(j.actions||[]).length?I`<div class="chat-acts">
            ${j.actions.map((A,z)=>Y(j,L,A,z))}
            ${g>1?I`<button type="button" class="btn outline sm chat-all" @click=${()=>$(L)}>${e("check")}Fazer todas (${g})</button>`:K}
          </div>`:K}
    </div>`},w=n&&n.on,V=!!H&&!w,ae=V&&ve.menu,ie=j=>(M({menu:!1,fonte:j}),H(j)),ne=!!(n&&n.ready)&&(w||!(o||"").trim()&&!p.length),ee=!!(n&&n.ready)&&!w&&p.length>0&&!(o||"").trim();return I`<div class="chat">
    <div class="chat-head">
      <h3 class="chat-title">${e("message-circle")}Conversa</h3>
      ${a.length?I`<button type="button" class="text-btn chat-nova" aria-label="Nova conversa" @click=${()=>S()}>${e("plus")}<span>Nova conversa</span></button>`:K}
      <button type="button" class="icon-btn" tabindex="-1" aria-label="Fechar" @click=${()=>R()}>${e("x")}</button>
    </div>
    <div class="chat-log">
      ${a.length?a.map(q):Z.length||t?I`<div class="chat-empty">${F()}</div>`:K}
      ${r?I`<div class="chat-msg ia"><div class="chat-bubble typing"><i></i><i></i><i></i></div></div>`:K}
      ${s?I`<div class="chat-error">${e("circle-alert")}<span>${s}</span></div>`:K}
    </div>
    ${a.length&&(ve.quick||ve.editing)?I`<div class="chat-quick">${F()}</div>`:K}
    ${ae?I`<div class="chat-menu" role="menu">
          <button type="button" class="chat-op" role="menuitem" @click=${()=>ie("camera")}>${e("camera")}Tirar foto</button>
          <button type="button" class="chat-op" role="menuitem" @click=${()=>ie("fotos")}>${e("images")}Escolher fotos</button>
          <button type="button" class="chat-op" role="menuitem" @click=${()=>ie("arquivo")}>${e("file-text")}Escolher arquivo</button>
        </div>`:K}
    ${p.length?I`<div class="chat-files">${p.map((j,L)=>I`<div class="chat-file">${j.pdf?I`<span class="chat-pdf">${e("file-text")}</span>`:I`<img src=${j.url} alt="" width="36" height="36" decoding="async" />`}<span class="chat-file-n">${j.nome}</span><button type="button" class="icon-btn" aria-label=${`Tirar ${j.nome}`} @click=${()=>y(L)}>${e("x")}</button></div>`)}${V&&p.length<mt?I`<button type="button" class="chat-mais" @click=${()=>H(ve.fonte||"fotos")}>${e("plus")}<span>Adicionar mais</span></button>`:K}</div>`:K}
    <form class="chat-input" @submit=${j=>(j.preventDefault(),X())}>
      ${V?I`<button type="button" class="icon-btn chat-clip ${ae?"on":""}" aria-label="Anexar" title="Anexar" aria-expanded=${ae?"true":"false"} ?disabled=${r} @click=${()=>M({menu:!ve.menu,quick:!1,editing:null})}>${e("paperclip")}<span class="cb-n">Anexar</span></button>`:K}
      ${w&&_?I`<button type="button" class="icon-btn chat-cancel" aria-label="Cancelar: não enviar o que falei" title="Cancelar" @click=${()=>_()}>${e("x")}<span class="cb-n">Cancelar</span></button>`:K}
      <textarea rows="1" data-size="off" .value=${o} placeholder=${w?"Ouvindo\u2026":"Pergunte o que quiser"} aria-label="Mensagem para a IA" ?disabled=${w}
        enterkeyhint=${Bs()?"enter":"send"}
        @input=${j=>h(j.target.value)}
        @keydown=${j=>{j.key==="Enter"&&!j.shiftKey&&!j.isComposing&&j.keyCode!==229&&!Bs()&&(j.preventDefault(),X())}}></textarea>
      ${a.length&&(Z.length||t)&&!w&&!p.length?I`<button type="button" class="icon-btn chat-qbtn ${ve.quick||ve.editing?"on":""}" aria-label="Perguntas prontas" aria-expanded=${ve.quick||ve.editing?"true":"false"} title="Perguntas prontas" @click=${()=>M({quick:!(ve.quick||ve.editing),editing:null,menu:!1})}>${e("sparkles")}<span class="cb-n">Perguntas prontas</span></button>`:K}
      ${ee?I`<button type="button" class="icon-btn chat-mic chat-falar2" aria-label="Falar: junto com os arquivos" title="Falar" ?disabled=${r||n.starting} @click=${()=>v()}>${e("mic")}<span class="cb-n">Falar</span></button>`:K}
      ${ne?I`<button type="button" class="icon-btn chat-mic ${w?"on":""}" aria-label=${w?"Pronto: enviar o que falei":"Falar"} ?disabled=${r||n.starting} @click=${()=>v()}>${e(w?"check":"mic")}<span class="cb-n">${w?"Pronto":"Falar"}</span></button>`:I`<button type="submit" class="icon-btn chat-send" aria-label="Enviar" ?disabled=${r||w||!((o||"").trim()||p.length)}>${e("send")}<span class="cb-n">Enviar</span></button>`}
    </form>
  </div>`}var Js=`
  .chat { display: flex; flex-direction: column; height: min(78vh, 680px); margin: -4px -4px 0; --chat-lado: 16px; }
  /* o PADROES.md (o dono: "o bot\xE3o de conversar deve abrir na lateral e n\xE3o em tela nova"): no computador, a Conversa \xE9 um
     painel na lateral direita, da altura da tela; a tela continua \xE0 vista. O app p\xF5e as classes sheet-chat e chat-scrim. */
  @keyframes chat-lado { from { transform: translateX(48px); opacity: 0; } to { transform: none; opacity: 1; } }
  @media (min-width: 1000px) {
    .sheet.sheet-chat { left: auto !important; right: 0 !important; top: 0 !important; bottom: 0 !important; width: 440px !important; max-width: 440px !important; height: auto !important; max-height: none !important; margin: 0 !important; border-radius: 0 !important; padding: 6px 20px 20px !important; border-left: 1px solid var(--rv-line); display: flex; flex-direction: column; animation-name: chat-lado !important; }
    .sheet.sheet-chat .chat { flex: 1; min-height: 0; height: auto; margin: 0; --chat-lado: 20px; }
    .scrim.chat-scrim { background: rgba(0, 0, 0, 0.12) !important; backdrop-filter: none !important; }
  }
  /* o alto igual ao das outras janelas: a letra delas e a linha embaixo, de borda a borda */
  .chat-head { display: flex; align-items: center; gap: 10px; margin: 0 calc(-1 * var(--chat-lado)); padding: 8px var(--chat-lado) 12px; border-bottom: 1px solid var(--rv-line); }
  .chat-title { display: flex; align-items: center; gap: 10px; flex: 1; min-width: 0; margin: 0; font: 600 22px/1.15 var(--rv-display); }
  .chat-title .i { width: 32px; height: 32px; padding: 7px; border-radius: 9px; background: var(--rv-accent-soft); color: var(--rv-accent-ink, var(--rv-accent)); }
  .chat-head .text-btn { display: inline-flex; align-items: center; gap: 6px; white-space: nowrap; }
  @media (max-width: 340px) { .chat-nova span { display: none; } }
  .chat-head .text-btn .i { width: 16px; height: 16px; }
  .chat-log { flex: 1; overflow-y: auto; display: flex; flex-direction: column; gap: 10px; padding: 12px 2px; overscroll-behavior: contain; }
  /* as perguntas prontas no meio da largura, uma por linha, como no CorrerIA (igual em todos os apps) */
  .chat-empty { margin: auto 0 0; color: var(--rv-muted); font-size: 15px; line-height: 1.45; text-align: center; }
  .chat-empty p { margin: 0 0 12px; }
  .chat-ex { display: flex; flex-direction: column; align-items: center; gap: 8px; }
  .chat-ex .pick { font-size: 14px; padding: 8px 12px; min-height: 0; max-width: 100%; display: inline-flex; align-items: center; gap: 6px; text-align: left; }
  .chat-ex .pick .i { width: 16px; height: 16px; flex: none; color: var(--rv-accent-ink, var(--rv-accent)); }
  .chat-msg { display: flex; flex-direction: column; gap: 6px; max-width: 88%; }
  .chat-msg.me { align-self: flex-end; align-items: flex-end; }
  .chat-msg.ia { align-self: flex-start; }
  .chat-bubble { padding: 10px 14px; border-radius: 18px; font-size: 16px; line-height: 1.42; white-space: pre-wrap; overflow-wrap: anywhere; }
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
  .chat-act-tx { flex: 1; min-width: 0; display: flex; flex-direction: column; font-size: 15px; font-weight: 600; }
  .chat-act-tx small { font-weight: 400; font-size: 13px; color: var(--rv-muted); }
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
  .chat-mic.on { background: var(--rv-late, #e5484d); color: var(--rv-on-late, #fff); }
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
  .chat-ed-row { display: flex; align-items: center; gap: 8px; padding: 4px 0 4px 12px; border-radius: 12px; border: 1.5px solid var(--rv-line); font-size: 15px; }
  .chat-ed-row span { flex: 1; min-width: 0; overflow-wrap: anywhere; }
  .chat-ed-txt { flex: 1; min-width: 0; min-height: 24px; padding: 6px 0; border: 0; background: none; color: inherit; font: inherit; font-size: 16px; line-height: 1.35; resize: none; field-sizing: content; overflow-wrap: anywhere; }
  .chat-ed-txt:focus { outline: none; }
  .chat-ed-row:has(.chat-ed-txt:focus) { border-color: var(--rv-accent); }
  .chat-ed-row .icon-btn { width: 40px; height: 40px; flex: none; }
  .chat-ed-new { display: flex; gap: 8px; }
  .chat-ed-mais { margin-top: 6px; }
  .chat-ed-modelo { width: 100%; background: none; color: inherit; font: inherit; font-size: 16px; text-align: left; cursor: pointer; border-style: dashed; padding-right: 0; }
  .chat-ed-mais-ic { width: 40px; height: 40px; flex: none !important; display: grid; place-items: center; color: var(--rv-accent-ink, var(--rv-accent)); }
  .chat-ed-mais-ic .i { width: 20px; height: 20px; }
  .chat-ed-new input { flex: 1; min-width: 0; min-height: 44px; padding: 0 12px; border-radius: 12px; border: 1.5px solid var(--rv-line-strong, var(--rv-line)); background: var(--rv-input-bg, transparent); color: var(--rv-text); font: inherit; font-size: 15px; }
  .chat-ed-new input:focus { outline: none; border-color: var(--rv-accent); }
  .chat-ed-acts { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
  .chat-ed .btn.sm { min-height: 44px; justify-content: center; gap: 6px; }
  .chat-ed .btn.sm .i { width: 16px; height: 16px; }
`;var Ks=["dom","seg","ter","qua","qui","sex","s\xE1b"],hl={mensagem:"Mensagens",fotos:"Fotos",sugestao:"Sugest\xF5es",conversa:"Conversa por chat",anexo:"Anexos",arquivo:"Arquivos pelo CorrerIA"},Xs={erro:"erro",cota:"recusado pelo limite",formato:"resposta fora do formato"},ot=i=>String(i).padStart(2,"0"),No=i=>`${i.getFullYear()}-${ot(i.getMonth()+1)}-${ot(i.getDate())}`,Fa=i=>{let[e,t,a]=i.split("-").map(Number);return new Date(e,t-1,a)},ul=i=>d`<svg class="ic-s" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${we(ue[i]||"")}</svg>`,tr=d`<svg class="ic-s" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>`,ar=i=>String(Math.round(i*10)/10).replace(".",","),ml=i=>d`<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${we(ue[i]||"")}</svg>`,fl=(i,e)=>d`<div class="uso-sub">${ml(i)}<span>${e}</span></div>`,Fo=(i,e)=>d`<div class="uso-tile din"><span class="k">${i}</span>${e>0&&e<.01?d`<span class="v">US$\u00a00</span><span class="s">menos de 1 centavo</span>`:d`<span class="v">US$\u00a0${(Math.round((e||0)*100)/100).toFixed(2).replace(".",",")}</span>`}</div>`,Zs=i=>i>=1e3?`${ar(i/1e3)} mil`:String(Math.round(i||0)),Gs=i=>`${i} ${i===1?"pedido":"pedidos"}`,Jt={"correria.claude":"Claude pelo CorrerIA","correria.gemini":"Gemini pelo CorrerIA"},Lo=i=>Jt[i]||i,gl=(i,e={})=>Jt[i]||e[i]||(i||"").replace(/^ai_task\./,"").replace(/_/g," ")||"padr\xE3o do Home Assistant",bl=i=>`US$\xA0${(i>=.01?i.toFixed(2):i.toFixed(4)).replace(".",",")}`,vl=(i,e)=>{let t=new Date(i);if(!Number.isFinite(t.getTime()))return"";let a=`${ot(t.getHours())}:${ot(t.getMinutes())}`;return No(t)===No(e)?`hoje ${a}`:`${ot(t.getDate())}/${ot(t.getMonth()+1)} ${a}`},Na=(i,e)=>d`<a href=${i} target="_blank" rel="noopener">${e}</a>`,xl=[[/google|gemini/,()=>d`Gemini: veja o consumo e o limite no ${Na("https://aistudio.google.com/","Google AI Studio")}, em Dashboard › Usage. O saldo fica em Billing.`],[/openai|chatgpt|gpt/,()=>d`OpenAI: veja o consumo e o custo em ${Na("https://platform.openai.com/usage","platform.openai.com/usage")}.`],[/anthropic|claude/,()=>d`Claude: veja o consumo e o custo no ${Na("https://platform.claude.com/usage","Claude Console")}. O saldo fica em ${Na("https://platform.claude.com/settings/billing","Billing")}.`]],Qs=!1,er=null,_l="(min-width: 1000px)";function wl(i,e={}){let t=i.filter(o=>!Jt[o]).map(o=>`${o} ${e[o]||""}`).join(" ").toLowerCase(),a=xl.filter(([o])=>o.test(t)).map(([,o])=>d`<p class="uso-note">${o()}</p>`);return i.some(o=>Jt[o])&&a.push(d`<p class="uso-note">Claude e Gemini pelo CorrerIA: o consumo e o custo ficam no Uso da IA do CorrerIA; o limite de cada app, em Chaves para os apps.</p>`),a.length?d`<details class="uso-ult uso-onde" ?open=${Qs} @toggle=${o=>Qs=o.target.open}>
    <summary>${tr}${ul("info")}Onde ver o consumo e o saldo</summary>
    ${a}
  </details>`:b}function or({u:i,day:e,onDay:t,head:a,app:o,using:r="",names:s={},kinds:n={}}){let l=y=>n[y]||hl[y]||y;if(!i||!i.hoje)return d`<div class="panel uso-panel" id="uso-ia">${a}<p class="panel-lead">Carregando…</p></div>`;let c=new Date,p=No(c),h=y=>y.cota?d`<span class="s alert">${y.cota} ${y.cota>1?"recusados":"recusado"} pelo limite</span>`:y.erros?d`<span class="s alert">${y.erros} com erro</span>`:d`<span class="s">≈ ${Zs(y.tokens)} tokens</span>`,u=(y,O)=>d`<div class="uso-tile"><span class="k">${y}</span><span class="v">${O.chamadas||0}</span>${h(O)}</div>`,v=i.dias||[],_=Math.max(1,...v.map(y=>y.chamadas||0)),x=v.find(y=>y.dia===e)||v.find(y=>y.dia===p)||{dia:p,chamadas:0,erros:0,cota:0},$=y=>y.dia===p?"hoje":Ks[Fa(y.dia).getDay()],S=[].concat(r).filter(Boolean),R=S.length&&S.every(y=>Jt[y])?S:[...Object.keys(i.mes&&i.mes.ias||{}),...Object.keys(i.semana&&i.semana.ias||{}),...S].filter(Boolean),H=i.ultimas||[];return d`<div class="panel uso-panel" id="uso-ia">
    ${a}
    <div class="uso-cols"><div class="uso-hist">
    <div class="uso-tiles">${u("Hoje",i.hoje)}${u("7 dias",i.semana)}${u("Este m\xEAs",i.mes)}</div>
    <div class="uso-chart" role="group" aria-label="Pedidos à IA nos últimos 7 dias">
      ${v.map(y=>{let O=y.chamadas?Math.max(4,Math.round(y.chamadas/_*100)):0;return d`<button type="button" class="uso-bar ${y.dia===p?"today":""}" aria-pressed=${y.dia===x.dia?"true":"false"} aria-label="${$(y)}: ${Gs(y.chamadas)}" @click=${()=>t(y.dia)}><i style="height:${O}%"></i></button>`})}
    </div>
    <div class="uso-days" aria-hidden="true">${v.map(y=>d`<span>${$(y)}</span>`)}</div>
    ${x.dia===p?b:d`<p class="uso-cap" aria-live="polite">${Ks[Fa(x.dia).getDay()]}, ${ot(Fa(x.dia).getDate())}/${ot(Fa(x.dia).getMonth()+1)}: <b>${Gs(x.chamadas)}</b>${x.erros?`, ${x.erros} com erro`:""}${x.cota?`, ${x.cota} ${x.cota>1?"recusados":"recusado"} pelo limite`:""}.</p>`}
    ${i.mes&&i.mes.custo_usd>0?d`${fl("wallet","Custo pelo CorrerIA")}
          <div class="uso-tiles">${Fo("Hoje",i.hoje.custo_usd)}${Fo("7 dias",i.semana&&i.semana.custo_usd)}${Fo("Este m\xEAs",i.mes.custo_usd)}</div>`:b}
    ${wl(R,s)}
    </div><div class="uso-cons">
    <details class="uso-ult" ?open=${er??(typeof matchMedia=="function"&&matchMedia(_l).matches)} @toggle=${y=>er=y.target.open}>
      <summary>${tr}<svg class="ic-s" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>Últimos pedidos${H.length?` (${H.length})`:""}</summary>
      <ul>
        ${H.length?H.map(y=>d`<li><b>${l(y.tipo)}</b><span>${gl(y.ia,s)}</span>${Xs[y.resultado]?d`<span class="r-err">${Xs[y.resultado]}</span>`:b}
                <span class="t">${ar(y.segundos)} s · ≈ ${Zs(y.tokens)} tokens${y.imagens?` \xB7 ${y.imagens} ${y.imagens>1?"imagens":"imagem"}`:""}${y.custo_usd>0?` \xB7 ${bl(y.custo_usd)}`:""} · ${vl(y.quando,c)}</span></li>`):d`<li>Nenhum pedido.</li>`}
      </ul>
    </details>
    </div></div>
  </div>`}var ir=`
  .uso-tiles { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; padding: 4px 0 12px; }
  .uso-sub + .uso-tiles { padding: 0; }
  .uso-tile.din .v { font-size: 20px; white-space: nowrap; }
  /* the owner, with the prints of the CronologIA and the ResolvIA: \xABo inventaria est\xE1 certo\xBB: the tiles with a border on the
     card, the bars in gray and the chosen day in the color of the app, like the InventarIA and the GerencIA */
  .uso-tile { background: var(--rv-surface); border: 1px solid var(--rv-line); border-radius: 12px; padding: 10px 12px; display: flex; flex-direction: column; gap: 2px; min-width: 0; }
  .uso-tile .k { font-size: 13px; color: var(--rv-muted); }
  .uso-tile .v { font-family: var(--rv-display); font-weight: 700; font-size: 30px; line-height: 1.05; color: var(--rv-text); font-variant-numeric: tabular-nums; }
  .uso-tile .s { font-size: 13px; color: var(--rv-muted); line-height: 1.3; }
  .uso-tile .s.alert { color: var(--rv-late); font-weight: 600; }
  .uso-chart { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 2px; align-items: end; height: 118px; padding-top: 6px; border-bottom: 1px solid var(--rv-line); }
  .uso-bar { display: flex; flex-direction: column; justify-content: flex-end; align-items: center; height: 100%; background: none; border: 0; padding: 0 4px; cursor: pointer; -webkit-tap-highlight-color: transparent; }
  .uso-bar i { display: block; width: 100%; max-width: 24px; min-height: 2px; border-radius: 4px 4px 0 0; background: color-mix(in srgb, var(--rv-muted) 50%, transparent); transition: background 0.15s; }
  .uso-bar[aria-pressed="true"] i { background: var(--rv-accent); }
  .uso-bar:focus-visible { outline: 2px solid var(--rv-accent); outline-offset: 2px; border-radius: 4px; }
  .uso-days { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 2px; font-size: 12px; color: var(--rv-muted); text-align: center; padding-top: 4px; }
  .uso-cap { font-size: 13.5px; color: var(--rv-muted); margin: 0; padding: 8px 0 10px; }
  .uso-cap b { color: var(--rv-text); font-weight: 600; }
  /* each part with its small title (like the CorrerIA): 16 px above it, 8 px below; no list touches a paragraph */
  .uso-sub { display: flex; align-items: center; gap: 8px; margin: 16px 0 8px; font-size: 14px; font-weight: 600; color: var(--rv-text); }
  .uso-sub .i { flex: none; width: 18px; height: 18px; color: var(--rv-accent-ink, var(--rv-accent)); }
  /* like the CorrerIA (.uso-ult): the last thing in the card; the arrow (turns when open) and the clock before the name */
  .uso-ult { margin: 10px 0 0; padding: 0 0 10px; }
  .uso-ult summary { display: inline-flex; align-items: center; gap: 6px; padding: 6px 0; color: var(--rv-accent-ink); font-weight: 600; cursor: pointer; list-style: none; }
  .uso-ult summary::-webkit-details-marker { display: none; }
  .uso-ult summary .ic-s { width: 17px; height: 17px; flex: none; transition: transform 0.15s; }
  .uso-ult[open] summary > .ic-s:first-child { transform: rotate(90deg); }
  .uso-ult ul { list-style: none; margin: 4px 0 0; padding: 0; }
  .uso-ult li { display: flex; flex-wrap: wrap; gap: 2px 10px; align-items: baseline; padding: 8px 0; border-top: 1px solid var(--rv-line); font-size: 14px; color: var(--rv-muted); }
  .uso-ult li b { color: var(--rv-text); font-weight: 600; }
  .uso-ult li .r-err { color: var(--rv-late); font-weight: 600; }
  .uso-ult li .t { flex-basis: 100%; font-size: 13px; }
  @media (prefers-reduced-motion: reduce) { .uso-ult summary .ic-s, .uso-bar i { transition: none; } }
  .uso-note { font-size: 13px; line-height: 1.5; color: var(--rv-muted); margin: 10px 0 0; }
  /* the fold of the notes right above the \xDAltimos pedidos: one under the other, like a list */
  .uso-onde { padding-bottom: 0; }
  .uso-onde[open] { padding-bottom: 6px; }
  .uso-hist:has(> .uso-onde) + .uso-cons > .uso-ult { margin-top: 0; }
  /* the owner: "Uso da IA \u2026 em uma linha s\xF3 ela inteira separando hist\xF3rico e consultas em 2 colunas": on the computer, the card
     takes the whole width of the Configura\xE7\xF5es (.cfg-pares) and, inside, the history on the left and the \xDAltimos pedidos on
     the right, 18 px apart */
  @media (min-width: 1000px) {
    .cfg-pares .uso-panel { grid-column: 1 / -1; }
    .uso-cols { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 18px; align-items: start; }
    .uso-hist, .uso-cons { min-width: 0; }
    .uso-cons > .uso-ult, .uso-hist:has(> .uso-onde) + .uso-cons > .uso-ult { margin-top: 0; }
    .uso-cons > .uso-ult > summary { padding-top: 0; }
  }
  .uso-onde .uso-note:first-of-type { margin-top: 4px; }
  .uso-note + .uso-note { margin-top: 4px; }
  .uso-note a { color: var(--rv-accent-ink); }
  .uso-note code { font-size: 12px; }
`;var sr={mensagem:"Ler mensagem colada",fotos:"Ler fotos e PDF",conversa:"Conversa por chat"};var St=class{constructor(e){this.onLevel=e,this.chunks=[],this.length=0,this.rate=16e3}async start(){let e=navigator.mediaDevices;if(!e||!e.getUserMedia)throw Object.assign(new Error("no_api"),{name:"NoApi"});this.stream=await e.getUserMedia({audio:{channelCount:1,echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}});let t=window.AudioContext||window.webkitAudioContext;try{this.ctx=new t({sampleRate:16e3})}catch{this.ctx=new t}this.ctx.state==="suspended"&&await this.ctx.resume().catch(()=>{}),this.rate=this.ctx.sampleRate,this.src=this.ctx.createMediaStreamSource(this.stream),this.node=this.ctx.createScriptProcessor(4096,1,1),this.node.onaudioprocess=a=>{let o=a.inputBuffer.getChannelData(0);this.chunks.push(new Float32Array(o)),this.length+=o.length;let r=0;for(let s=0;s<o.length;s+=4)r+=o[s]*o[s];this.onLevel&&this.onLevel(Math.min(1,Math.sqrt(r/(o.length/4))*5))},this.src.connect(this.node),this.node.connect(this.ctx.destination)}seconds(){return this.length/this.rate}stop(){this._close();let e=new Float32Array(this.length),t=0;for(let s of this.chunks)e.set(s,t),t+=s.length;this.chunks=[];let a=this.rate/16e3,o=Math.floor(e.length/a),r=new Int16Array(o);for(let s=0;s<o;s++){let n=Math.floor(s*a),l=Math.max(n+1,Math.min(e.length,Math.floor((s+1)*a))),c=0;for(let h=n;h<l;h++)c+=e[h];let p=Math.max(-1,Math.min(1,c/(l-n)));r[s]=p<0?p*32768:p*32767}return r}cancel(){this._close(),this.chunks=[],this.length=0}_close(){try{this.node&&(this.node.onaudioprocess=null),this.src&&this.src.disconnect(),this.node&&this.node.disconnect()}catch{}if(this.stream)for(let e of this.stream.getTracks())e.stop();this.ctx&&this.ctx.state!=="closed"&&this.ctx.close().catch(()=>{}),this.stream=null,this.node=null,this.src=null}};function La(i){let e=i&&i.name||"";return e==="NotAllowedError"||e==="SecurityError"?"O microfone est\xE1 bloqueado para o Home Assistant. Libere no cadeado ao lado do endere\xE7o ou, no celular, nas permiss\xF5es do app.":e==="NotFoundError"||e==="OverconstrainedError"?"N\xE3o achei um microfone neste aparelho.":e==="NotReadableError"?"O microfone est\xE1 sendo usado por outro app. Feche o outro e tente de novo.":e==="NoApi"?window.isSecureContext===!1?"O microfone s\xF3 funciona com o Home Assistant num endere\xE7o seguro (https), como o do Home Assistant Cloud.":"Este navegador n\xE3o deixa usar o microfone aqui.":(console.warn("microfone:",i),"N\xE3o consegui abrir o microfone. Tente de novo.")}var rr=(i,e="")=>d`<svg class="i ${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${we(ue[i]||ue.notebook)}</svg>`,nr="memoria-conversa",lr=i=>String(i).padStart(2,"0"),yl=i=>{let e=new Date(i);return`${e.getFullYear()}-${lr(e.getMonth()+1)}-${lr(e.getDate())}`},cr=i=>class extends i{_chatState(){if(!this._chat){let e=[];try{e=JSON.parse(sessionStorage.getItem(nr)||"[]")}catch{}this._chat={messages:Array.isArray(e)?e:[],draft:"",busy:!1,error:"",rec:null,files:[]}}return this._chat}_setChat(e){if(this._chat={...this._chatState(),...e},"messages"in e)try{sessionStorage.setItem(nr,JSON.stringify(this._chat.messages.slice(-30)))}catch{}this.requestUpdate()}_renderChatBtn(){return!this._aiOn()||!this.api||!this.api.chat?b:d`<button class="mic-top chat-top" aria-label="Conversar com a IA" title="Conversar com a IA" @click=${()=>this._openChat()}>${rr("message-circle")}<span class="top-lbl">Conversar</span></button>`}_openChat(){this._haptic("light"),za(),this._colar||(this._colar=e=>{let t=this._chatState();if(this._sheet!=="chat"||t.busy||t.rec)return;let a=Us(e);a&&this._chatAddFiles(a)},document.addEventListener?.("paste",this._colar)),this._f3||(this._f3=e=>{e.key!=="F3"||e.shiftKey||e.ctrlKey||e.altKey||e.metaKey||e.repeat||e.defaultPrevented||this._sheet!=="chat"||(e.preventDefault(),e.stopPropagation(),this._closeSheet())},document.addEventListener?.("keydown",this._f3)),this._openSheet("chat",{}),this._chatScroll=!0,this.updateComplete.then(()=>{let e=this.renderRoot.querySelector(".chat-input textarea");e&&window.matchMedia&&window.matchMedia("(hover: hover) and (pointer: fine)").matches&&e.focus()})}_renderChatSheet(){let e=this._chatState(),t=this._voice||{};return Ys({lit:{html:d,nothing:b},icon:rr,app:"memoria",onRedraw:()=>this.requestUpdate(),messages:e.messages,draft:e.draft,busy:e.busy,error:e.error,voice:{ready:!!t.ready&&this._micOk(),on:e.rec==="on",starting:e.rec==="starting"},examples:this._chatExamples(),models:this._chatModels(),onDraft:a=>this._setChat({draft:a}),onSend:a=>this._chatSend(a),onMic:()=>this._chatMic(),onMicCancel:()=>this._chatMicCancel(),onAction:(a,o)=>this._chatDo(a,o),onAll:a=>this._chatDoAll(a),onClear:()=>this._setChat({messages:[],error:""}),onClose:()=>this._closeSheet(),files:e.files||[],onAttach:a=>this._chatAttach(a),onFileRemove:a=>this._setChat({files:(e.files||[]).filter((o,r)=>r!==a)})})}_chatAttach(e){if(e==="camera")return this._openCamera({chat:!0});let t=document.createElement("input");t.type="file",t.accept=e==="fotos"?"image/*":"image/*,application/pdf",t.multiple=!this._isHaAndroid(),t.style.display="none",t.addEventListener("change",()=>{let a=Array.from(t.files||[]);t.remove(),a.length&&this._chatAddFiles(a)}),document.body.appendChild(t),t.click()}async _chatAddFiles(e){let{files:t,error:a}=await Ia(e,this._chatState().files||[]);this._setChat({files:t,error:a}),this._chatScroll=!0}_chatAddShots(e){let t=this._chatState().files||[],a=[...t,...e.map((o,r)=>({nome:`Foto ${t.length+r+1}.jpg`,pdf:!1,mime:o.mime||"image/jpeg",data:o.data,url:o.url}))];this._setChat({files:a.slice(0,mt),error:a.length>mt?`At\xE9 ${mt} arquivos por mensagem.`:""}),this._sheet!=="chat"&&this._openChat()}_micOk(){return!!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia)}_chatPool(){return["O que abre agora?","O que eu anotei esta semana?","Quais blocos s\xE3o meus?","Qual foi a \xFAltima coisa que eu anotei?","O que abre amanh\xE3 de manh\xE3?","Procura um telefone nas minhas anota\xE7\xF5es","O que eu anotei ontem?","Quais folhas t\xEAm hor\xE1rio hoje?","Quais blocos abrem \xE0 noite?","Lista os blocos por categoria","Quantas folhas tem cada bloco?","Quais blocos est\xE3o arquivados?","Escreve um resumo da semana","O que ficou sem marcar nas minhas listas?","Transforma a \xFAltima folha numa lista de tarefas","Junta as listas das minhas anota\xE7\xF5es numa s\xF3","Quais assuntos aparecem mais nas minhas anota\xE7\xF5es?","O que eu anotei este m\xEAs?","Quais anota\xE7\xF5es viram tarefas?","Cria uma folha com as ideias desta conversa","O que abre no fim de semana?","Quais blocos s\xE3o da casa toda?","Resume cada bloco em uma frase","Quais s\xE3o as anota\xE7\xF5es mais antigas?","Quais blocos est\xE3o parados h\xE1 mais tempo?","Organiza as anota\xE7\xF5es desta semana"]}_chatExamples(){let e=this._chatOpenBlock(),t=e?[`Resuma o bloco ${e.name}`,"O que eu anotei de mais importante?"]:[];return[...new Set([...t,...this._chatPool()])].slice(0,6)}_chatModels(){let e=this._chatExamples();return this._chatPool().filter(t=>!e.includes(t)).slice(0,20)}_chatOpenBlock(){let e=this._view();return e.name==="block"?this._block(e.id):e.name==="now"&&this._pad?this._block(this._pad.block):null}_chatScreen(){let e=this._view(),t=()=>{if(!this._pad)return"";let a=this._pagesOf(this._pad.block),o=this._pad.page!=="new"?this._page(this._pad.page):null;return o?`, na folha ${a.indexOf(o)+1} de ${a.length}`:", numa folha nova"};if(e.name==="block"){let a=this._block(e.id);return a?`o bloco "${a.name}"${t()}`:"um bloco"}if(e.name==="now"){let a=this._pad&&this._block(this._pad.block);return a?`Agora, com o bloco "${a.name}" aberto${t()}`:"Agora (nenhum bloco)"}return e.name==="shelf"?"Blocos (a estante com todos os blocos e o Seu dia)":e.name==="search"?this._query?`Folhas, procurando "${this._query}"`:"Folhas (a busca nos blocos e nas folhas)":e.name==="more"?"Mais (o menu: Categorias, Relat\xF3rio, Configura\xE7\xF5es e Sobre)":e.name==="categorias"?"Mais \u203A Categorias (as categorias dos blocos)":e.name==="config"?"Mais \u203A Configura\xE7\xF5es (integra\xE7\xF5es, dados, apar\xEAncia e op\xE7\xF5es)":e.name==="sobre"?"Mais \u203A Sobre (CorrerIA Code, quem faz o app, os outros apps da fam\xEDlia e o GitHub)":"o MemorIA"}_chatContext(){let e=this._chatOpenBlock(),t=Ne(this._data),a=new Date(this._now),o=a.getHours()*60+a.getMinutes(),r=Ue.find(c=>c.id===vt(o,t)),{cur:s}=this._slot(),n=s&&s.entries[0]?this._block(s.entries[0].block):null,l=this._allBlocks().slice();return l.sort((c,p)=>+(p===e)-+(c===e)||+!!c.archived-+!!p.archived),{tela:this._chatScreen(),eu:this._me?this._me():"",agora:`${r?r.label.toLowerCase():""}${n?`; o bloco do momento \xE9 "${n.name}"`:""}`,blocos:l.map(c=>{let p=this._pagesOf(c.id),h=this._catsOn()?this._cat(c.category):null;return{id:c.id,nome:c.name,categoria:h?h.name:"",dono:c.owner||"",abre:this._whenParts(c,!1).map(u=>u.icon==="clock"?`\xE0s ${u.label}`:`${u.label.toLowerCase()} (${u.time})`).join(", ").replace(/^(.)/,u=>u&&`abre ${u}`),aberto:c===e,arquivado:!!c.archived,total:p.length,folhas:p.slice(-(c===e?60:c.archived?10:30)).map(u=>({n:p.indexOf(u)+1,titulo:Ie(Oe(u.text)),texto:Oe(u.text,{domain:!0}),escrita:yl(u.created),horarios:(u.times||[]).join(", ")}))}})}}async _chatSend(e){let t=this._chatState();if(t.busy)return;let a=t.files||[],o=a.length?{role:"user",text:e,anexos:a.map(s=>s.nome)}:{role:"user",text:e},r=[...t.messages,o];this._setChat({messages:r,draft:"",busy:!0,error:"",files:[]}),this._chatScroll=!0;try{let s=await this.api.chat(r.map(l=>({role:l.role,text:l.text||(l.actions||[]).map(c=>c.label).join("; "),...l.anexos?{anexos:l.anexos}:{}})),this._chatContext(),a.map(l=>({data:l.data,mime:l.mime,nome:l.nome})));for(let l of a)l.url&&URL.revokeObjectURL(l.url);let n=(s.actions||[]).map(l=>({...l,label:this._chatLabel(l),icon:l.tipo==="acrescentar"?"list-plus":"notebook-pen",state:"todo"}));this._setChat({messages:[...this._chatState().messages,{role:"ia",text:s.reply||"",actions:n}],busy:!1})}catch(s){this._setChat({busy:!1,error:s.message||"A IA n\xE3o respondeu. Tente de novo.",...a.length?{files:a,messages:this._chatState().messages.filter(n=>n!==o)}:{}})}this._chatScroll=!0}_chatLabel(e){let t=ye(Ie(Oe(e.texto))||"",50);return e.tipo==="acrescentar"?`Acrescentar "${t}" na folha ${e.folha} de ${ye(e.nome,24)}`:`Criar folha "${t}" em ${ye(e.nome,24)}`}_setAction(e,t,a){let o=this._chatState().messages.map((r,s)=>s===e?{...r,actions:r.actions.map((n,l)=>l===t?{...n,...a}:n)}:r);this._setChat({messages:o})}async _chatDo(e,t){let a=((this._chatState().messages[e]||{}).actions||[])[t];if(!a||a.state==="done"||a.state==="doing")return;this._setAction(e,t,{state:"doing",note:""});let o=this._block(a.bloco),r=!1,s="";if(!o)s="Esse bloco n\xE3o existe mais.";else if(a.tipo==="criar"){let n=Date.now(),l={id:ut(),block:o.id,text:a.texto,times:[],created:n,updated:n};this._putPage(l),this._queueSave(l.id,0),r=!0}else{let n=this._pagesOf(o.id)[a.folha-1];!n||Se(Ie(Oe(n.text)))!==Se(a.titulo)?s="Essa folha mudou. Pe\xE7a de novo.":(this._putPage({...n,text:bo(n.text,a.texto)}),this._queueSave(n.id,0),r=!0)}this._setAction(e,t,{state:r?"done":"failed",note:r?"":s||"N\xE3o deu certo."}),r&&this._haptic("success")}async _chatDoAll(e){let t=(this._chatState().messages[e]||{}).actions||[];for(let a=0;a<t.length;a++)t[a].state!=="done"&&await this._chatDo(e,a)}async _chatMic(){let e=this._chatState();if(e.rec==="on"){let a=this._chatRec;if(this._chatRec=null,clearTimeout(this._chatRecTimer),!a)return this._setChat({rec:null});let o=a.stop();if(this._setChat({rec:null}),o.length<16e3*.4)return this._setChat({error:"N\xE3o ouvi nada. Toque no microfone e fale."});this._setChat({busy:!0,error:""});try{let r=await this.api.voiceText(o);this._setChat({busy:!1}),r&&r.text&&this._chatSend(r.text)}catch(r){this._setChat({busy:!1,error:r.message||"N\xE3o consegui transcrever."})}return}if(e.rec)return;let t=new St(()=>{});this._chatRec=t,this._setChat({rec:"starting",error:""});try{await t.start()}catch(a){return t.cancel(),this._chatRec=null,this._setChat({rec:null,error:La(a)})}if(this._chatRec!==t)return t.cancel();this._setChat({rec:"on"}),this._chatRecTimer=setTimeout(()=>this._chatState().rec==="on"&&this._chatMic(),120*1e3)}_chatMicCancel(){clearTimeout(this._chatRecTimer),this._chatRec&&this._chatRec.cancel(),this._chatRec=null,this._setChat({rec:null,error:""})}_chatStop(){clearTimeout(this._chatRecTimer),this._chatRec&&this._chatRec.cancel(),this._chatRec=null,this._chat&&this._chat.rec&&(this._chat={...this._chat,rec:null})}_chatAfterRender(){if(!this._chatScroll||this._sheet!=="chat")return;this._chatScroll=!1;let e=this.renderRoot.querySelector(".chat-log");e&&(e.scrollTop=e.scrollHeight)}};var dr=()=>d`<svg class="app-ic" viewBox="0 0 32 32" aria-hidden="true">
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
</svg>`;var $l=/[̀-ͯ]/g,pr=i=>i.normalize("NFD").replace($l,"").toLowerCase()||i.toLowerCase(),ja=i=>[...String(i||"")].map(pr).join("");function kl(i,{room:e=null,query:t=""}={}){let a=ja(t).split(/\s+/).filter(Boolean),o=l=>ja(`${l.nome} ${l.zona||""} ${l.roomName||""}`),r=l=>a.every(c=>o(l).includes(c)),s=l=>{if(!a.length)return 0;let c=ja(l.nome);return c.startsWith(a[0])?0:c.includes(a[0])?1:2},n=i.filter(r).sort((l,c)=>s(l)-s(c)||l.nome.localeCompare(c.nome,"pt-BR"));return e?{inRoom:n.filter(l=>l.roomId===e),others:a.length?n.filter(l=>l.roomId!==e):[]}:{inRoom:[],others:a.length?n:[]}}function Al(i,e,t){let a=ja(t).split(/\s+/).filter(Boolean)[0];if(!a)return e;let o=[...e],r=o.map(pr),s=-1,n=-1;for(let l=0;l<o.length&&s<0;l++){let c="";for(let p=l;p<o.length;p++){if(c+=r[p],c===a){s=l,n=p+1;break}if(!a.startsWith(c))break}}return s<0?e:i`${o.slice(0,s).join("")}<mark>${o.slice(s,n).join("")}</mark>${o.slice(n).join("")}`}function hr({lit:i,icon:e,items:t,room:a=null,roomName:o="",value:r=null,query:s="",more:n=!1,onQuery:l,onPick:c,onMore:p,onRemove:h,onAdd:u,adding:v=!1,autofocus:_=!1,bens:x=!1}){let{html:$,nothing:S}=i,R=(O,I)=>$`<div class="eq-sel">
      <span class="eq-ic">${e("package")}</span>
      <span class="eq-tx"><b>${O.nome}</b><small>${[O.zona,O.roomName].filter(Boolean).join(" \xB7 ")||"Sem c\xF4modo"}</small></span>
      <button type="button" class="icon-btn mini" aria-label="Tirar ${O.nome}" @click=${I}>${e("x")}</button>
    </div>`;if(Array.isArray(r)){let O=r.map(X=>t.find(Z=>Z.id===X)).filter(Boolean),I=O.map(X=>R(X,()=>h(X.id)));if(O.length&&!v)return $`<div class="eq-pick">${I}<button type="button" class="eq-more eq-add" @click=${()=>u()}>${e("plus")}${x?"Outro bem":"Outro equipamento"}</button></div>`;let K=t.filter(X=>!r.includes(X.id));return $`<div class="eq-pick">${I}${y(K,O.length>0||_)}</div>`}let H=r?t.find(O=>O.id===r):null;if(H)return R(H,()=>c(null));return y(t,_);function y(O,I){let{inRoom:K,others:X}=kl(O,{room:a,query:s}),Z=n||!p?1/0:10,M=(w,V)=>$`<button type="button" class="eq-row" data-resultado @click=${()=>c(w.id)}>
    <span class="eq-ic">${e("package")}</span>
    <span class="eq-tx"><b>${Al($,w.nome,s)}</b>${[w.zona,V?w.roomName:""].filter(Boolean).length?$`<small>${[w.zona,V?w.roomName:""].filter(Boolean).join(" \xB7 ")}</small>`:S}</span>
  </button>`,N=K.slice(0,Z),F=X.slice(0,Math.max(0,Z-N.length)),Y=K.length+X.length-N.length-F.length,q=S;return!s&&!a?q=$`<p class="eq-hint">Escolha o cômodo ou busque entre ${O.length} ${O.length===1?"equipamento":"equipamentos"}.</p>`:!s&&a&&!K.length?q=$`<p class="eq-hint">${x?"Nenhum bem no InventarIA.":`Nenhum equipamento em ${o}. Busque nos outros c\xF4modos.`}</p>`:s&&!K.length&&!X.length&&(q=$`<p class="eq-hint">Nada com esse nome. Tente outra palavra.</p>`),$`<div class="eq-pick">
    <label class="eq-search">${e("search")}<input type="search" .value=${s} placeholder="Procurar" aria-label=${a?`Procurar em ${o}`:"Procurar equipamento"} ?autofocus=${I} @input=${w=>l(w.target.value)} /></label>
    <div class="eq-res" data-resultados>
    ${N.length?$`<div class="eq-list">${N.map(w=>M(w,!1))}</div>`:S}
    ${F.length?$`${a?$`<div class="eq-head">Em outros cômodos</div>`:S}<div class="eq-list">${F.map(w=>M(w,!0))}</div>`:S}
    </div>
    ${Y>0?$`<button type="button" class="eq-more eq-ver" @click=${()=>p()}>${e("chevron-down")}Ver mais (${Y})</button>`:S}
    ${q}
  </div>`}}var ur=`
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
  .eq-tx small { font-size: 13px; color: var(--rv-muted); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .eq-tx mark { background: none; color: var(--rv-accent-ink); font-weight: 700; }
  .eq-head { font-size: 14px; font-weight: 500; line-height: 1.3; color: var(--rv-text-2); padding: 4px 2px 0; }
  .eq-more { justify-self: start; padding: 4px 2px; font-weight: 600; font-size: 14px; color: var(--rv-accent-ink); background: none; }
  .eq-hint { margin: 0; padding: 2px; font-size: 13px; color: var(--rv-muted); }
  .eq-sel { display: flex; align-items: center; gap: 12px; min-width: 0; padding: 10px 6px 10px 12px; border-radius: 14px; border: 1.5px solid var(--rv-accent); background: var(--rv-accent-soft); }
  .eq-sel .eq-ic { background: var(--rv-accent); color: var(--rv-on-accent, #fff); }
  .eq-pick > .eq-pick { gap: 8px; }
  .eq-more, .eq-add { display: inline-flex; align-items: center; gap: 6px; }
  .eq-more .i, .eq-add .i { width: 16px; height: 16px; flex: none; }
`;function mr({rooms:i=[],items:e=[],sel:t=[],eqs:a=[],where:o=""}={}){let r=(i.find(c=>c.tipo==="bens")||{}).id||null,s=c=>(e.find(p=>p.id===c)||{}).roomId,n=r?o||(t.includes(r)||a.some(c=>s(c)===r)?"bens":t.length||a.length?"casa":"nenhum"):"casa",l=n==="bens";return{bensId:r,now:n,bens:l,rooms:n==="casa"?i.filter(c=>c.id!==r):[],items:n==="nenhum"?[]:r?e.filter(c=>c.roomId===r===l):e}}function fr(i,{bensId:e=null,items:t=[],eqs:a=[]}={}){let o=i==="nenhum"?[]:a.filter(r=>(t.find(s=>s.id===r)||{}).roomId===e==(i==="bens"));return{where:i,equips:o,eqQ:"",eqAdding:!1,rooms:i==="bens"&&e?[e]:[]}}function gr(i=""){let e=new URLSearchParams(i);if(e.get("janela")!=="1")return null;let t=String(e.get("equipamento")||""),a=String(e.get("nome")||"").replace(/\s+/g," ").trim().slice(0,80);return{tipo:String(e.get("novo")||"").slice(0,40),.../^[\w.-]{1,80}$/.test(t)?{equipamento:t,...a?{nome:a}:{}}:{}}}function br(i=window){let e=i.history,t=[null],a=0,o=s=>s==null?null:structuredClone(s),r=()=>setTimeout(()=>{let s=i.PopStateEvent||i.Event;i.dispatchEvent(new s("popstate",{state:t[a]}))},0);return Object.defineProperty(e,"state",{configurable:!0,get:()=>t[a]}),e.pushState=s=>{t.splice(a+1),t.push(o(s)),a=t.length-1},e.replaceState=s=>{t[a]=o(s)},e.go=(s=0)=>{let n=Math.max(0,Math.min(t.length-1,a+(Number(s)||0)));n!==a&&(a=n,r())},e.back=()=>e.go(-1),e.forward=()=>e.go(1),{tamanho:()=>t.length,onde:()=>a}}function Ba(i,e=window){if(!e.parent||e.parent===e)return!1;try{return e.parent.postMessage(i,e.location.origin),!0}catch{return!1}}function vr(i,e=window){let t=a=>{e.parent===e||a.source!==e.parent||a.origin!==e.location.origin||a.data&&typeof a.data=="object"&&a.data.novo==="fechar"&&i()};return e.addEventListener("message",t),()=>e.removeEventListener("message",t)}var Ho=class{constructor(e,t,a,o){this.url=e,this.onStatus=t,this.onHa=a,this.onDados=o,this.haUp=!0,this.nextId=1,this.pending=new Map,this.subs=new Set,this.byId=new Map,this.queue=[],this.open=!1,this.everOpened=!1,this.backoff=1e3,this.reconnectHandlers=[],this._connect()}_connect(){let e=new WebSocket(this.url);this.ws=e,e.onopen=()=>{this.open=!0,this.backoff=1e3;let t=this.everOpened;this.everOpened=!0;for(let a of this.subs)this._startSub(a);for(let a of this.queue.splice(0))e.send(a.text);if(this.haUp||(this._haT=setTimeout(()=>this._ha(!0),1e3)),this.onDados&&this.onDados(null),this.onStatus&&this.onStatus(!0),t)for(let a of this.reconnectHandlers)a()},e.onmessage=t=>{let a;try{a=JSON.parse(t.data)}catch{return}if(a.type==="result"){let o=this.pending.get(a.id);if(!o)return;if(this.pending.delete(a.id),a.success)o.resolve(a.result);else{let r=new Error(a.error&&a.error.message||"Falhou");r.code=a.error&&a.error.code,a.error&&a.error.page&&(r.page=a.error.page),o.reject(r)}}else if(a.type==="event"){let o=this.byId.get(a.id);o&&o.cb(a.event)}else a.type==="ha"?this._ha(a.up!==!1):a.type==="dados"&&this.onDados&&this.onDados({voltou:a.voltou,nao_abriu:a.nao_abriu,falha:a.falha})},e.onclose=()=>{let t=this.open;this.open=!1,clearTimeout(this._haT),this.byId.clear(),this.queue=this.queue.filter(a=>!this.pending.has(a.id));for(let[,a]of this.pending){let o=new Error("Sem conex\xE3o com o MemorIA");o.code="disconnected",a.reject(o)}this.pending.clear(),t&&this.onStatus&&this.onStatus(!1),setTimeout(()=>this._connect(),this.backoff),this.backoff=Math.min(this.backoff*2,15e3)}}onReconnect(e){this.reconnectHandlers.push(e)}_ha(e){if(clearTimeout(this._haT),e===this.haUp)return;let t=()=>{this.haUp=e,this.onHa&&this.onHa(e)};e?t():this._haT=setTimeout(t,3e3)}_send(e){let t=JSON.stringify(e);this.open?this.ws.send(t):this.queue.push({id:e.id,text:t})}sendMessagePromise(e){let t=this.nextId++;return new Promise((a,o)=>{this.pending.set(t,{resolve:a,reject:o}),this._send({...e,id:t})})}subscribeMessage(e,t){let a={cb:e,msg:t,id:null,first:null};this.subs.add(a);let o=new Promise((r,s)=>{a.first={resolve:r,reject:s}});return this.open&&this._startSub(a),o.then(()=>async()=>{this.subs.delete(a),a.id!=null&&(this.byId.delete(a.id),this.open&&this.sendMessagePromise({type:"unsubscribe_events",subscription:a.id}).catch(()=>{}))})}_startSub(e){let t=this.nextId++;e.id=t,this.byId.set(t,e),this.pending.set(t,{resolve:()=>{e.first&&e.first.resolve(),e.first=null},reject:a=>{a.code!=="disconnected"&&(this.byId.delete(t),this.subs.delete(e),e.first&&e.first.reject(a),e.first=null)}}),this.ws.send(JSON.stringify({...e.msg,id:t}))}};function Vo(){try{if(window.parent===window)return null;let i=window.parent.document.querySelector("home-assistant");return i&&i.hass||null}catch{return null}}var xr=window.matchMedia?window.matchMedia("(prefers-color-scheme: dark)"):null;function _r(){let i=Vo();if(i&&i.themes&&typeof i.themes.darkMode=="boolean")return i.themes.darkMode;let e=document.documentElement.getAttribute("data-theme");return e==="dark"||e==="light"?e==="dark":!!(xr&&xr.matches)}function wr(){return{topbar:!(window.parent!==window),haptic(e){try{let t=window.parent;t!==window&&t.dispatchEvent(new t.CustomEvent("haptic",{detail:e}))}catch{}},openInHA(e){try{let t=window.parent;if(t!==window&&t.document){t.history.pushState(null,"",e),t.dispatchEvent(new t.CustomEvent("location-changed",{detail:{replace:!1}}));return}}catch{}window.open(e,"_top")}}}var Ha=class{constructor(){let e=new URL("ws",location.href);e.protocol=location.protocol==="https:"?"wss:":"ws:",this.statusHandlers=[],this.haHandlers=[],this.dadosHandlers=[],this.conn=new Ho(e.href,t=>this.statusHandlers.forEach(a=>a(t)),t=>this.haHandlers.forEach(a=>a(t)),t=>this.dadosHandlers.forEach(a=>a(t)))}onStatus(e){this.statusHandlers.push(e)}onHa(e){this.haHandlers.push(e)}onDados(e){this.dadosHandlers.push(e)}dadosEntendi(){return this.call("memoria/dados/entendi")}onReconnect(e){this.conn.onReconnect(e)}call(e,t={}){return this.conn.sendMessagePromise({type:e,...t})}memoriaIa(e,t={}){return this.call(`memoria/memoria_ia/${e}`,t)}bootstrap(){return this.call("memoria/bootstrap")}subscribe(e){return this.conn.subscribeMessage(e,{type:"memoria/subscribe"})}savePage(e){return this.call("memoria/page/save",{page:e})}deletePage(e){return this.call("memoria/page/delete",{page_id:e})}saveBlock(e){return this.call("memoria/block/save",{block:e})}markLine(e,t,a,o){return this.call("memoria/marks/save",{page_id:e,at:t,line:a,marked:o})}deleteBlock(e){return this.call("memoria/block/delete",{block_id:e})}rooms(e=!1){return this.call(e?"memoria/rooms/refresh":"memoria/rooms/get")}people(){return this.call("memoria/people")}saveCategory(e){return this.call("memoria/category/save",{category:e})}deleteCategory(e){return this.call("memoria/category/delete",{category_id:e})}aiStatus(){return this.call("memoria/ai/status")}historico(){return this.call("memoria/historico")}notebook(){return this.call("memoria/notebook")}notebookMandar(e){return this.call("memoria/notebook/mandar",{block_id:e})}usage(){return this.call("memoria/usage")}voiceStatus(e=!1){return this.call("memoria/voice/status",e?{fresh:!0}:{})}async voiceText(e){let t=await fetch(new URL("api/voice",location.href),{method:"POST",headers:{"content-type":"application/octet-stream"},body:e.buffer.slice(e.byteOffset,e.byteOffset+e.byteLength)}),a=await t.json().catch(()=>({}));if(!t.ok){let o=new Error(a.error||`Erro ${t.status}`);throw o.code=a.code,o}return a}async chat(e,t,a=[]){if(!a.length)return this.call("memoria/ai/chat",{messages:e,context:t});let o=await fetch(new URL("api/chat",location.href),{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({messages:e,context:t,files:a})}),r=await o.json().catch(()=>({}));if(!o.ok){let s=new Error(r.error||`Erro ${o.status}`);throw s.code=r.code,s}return r}reportUrl(e){return new URL(`relatorio?${e}`,location.href).href}saveSettings(e){return this.call("memoria/settings/save",e)}exportUrl(e){return new URL(`api/export/${e}`,location.href).href}async importFile(e){let t=await fetch(new URL("api/import",location.href),{method:"POST",headers:{"content-type":"application/octet-stream","x-file-name":encodeURIComponent(e.name||"")},body:e}),a=await t.json().catch(()=>({}));if(!t.ok)throw new Error(a.error||`Erro ${t.status}`);return a}versions(){return this.call("memoria/versions/list")}restoreVersion(e){return this.call("memoria/versions/restore",{name:e})}backups(){return this.call("memoria/backups/list")}createBackup(){return this.call("memoria/backups/create")}restoreBackup(e){return this.call("memoria/backups/restore",{name:e})}eraseAll(){return this.call("memoria/data/erase")}async extract(e){let t=await fetch(new URL("api/extract",location.href),{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(e)}),a=await t.json().catch(()=>({}));if(!t.ok){let o=new Error(a.error||`Erro ${t.status}`);throw o.code=a.code,o}return a}};var Sl=["vermelho","coral","laranja","ouro","verde","menta","turquesa","azul","indigo","lilas","rosa","grafite"];var yr=i=>String(i||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim().replace(/\s+/g," ");function Ml(i,e){let t=yr(e);if(!t||!Array.isArray(i))return null;let a=n=>yr(n&&(n.nome!=null?n.nome:n.name)||""),o=i.find(n=>a(n)===t);if(o)return o;let r=t.split(" ")[0],s=i.filter(n=>a(n).split(" ")[0]===r);return s.length===1?s[0]:null}function Uo(i,e){let t=Ml(i,e);return t&&Sl.includes(t.cor)?t.cor:""}var $r="memoria.theme",Cl=600,El=600,kr=4,ql={pautado:"Pautado",quadriculado:"Quadriculado",pontilhado:"Pontilhado",liso:"Liso"},Tl=Array.from({length:14},()=>d`<i></i>`),Kt=["categorias","graficos","relatorio","config","sobre"],Ol=["/graficos","/relatorio"],Xt="memoria.blocos.categoria",Ar="memoria.buscar.agrupar",Sr="memoria.buscar.agrupar.fechado",Mr="memoria.buscar.grupos",Cr="memoria.blocos.vista",Va="memoria.blocos.pessoa",Er="memoria.blocos.agrupar",Pl="memoria.blocos.agrupar-fechado",Rl="memoria.blocos.ver-fechado",Zt="memoria.blocos.grupos-fechados",qr="memoria.buscar.pessoa",Wo="memoria.relatorio",Tr="memoria.buscar.arquivados",Dl="memoria.buscar.filtros",zl="memoria.blocos.filtros",Or="memoria.buscar.categoria",Yo="memoria.emojis",Il=["\u2705","\u274C","\u2B50","\u2764\uFE0F","\u{1F44D}","\u{1F64F}","\u{1F60A}","\u{1F602}","\u{1F389}","\u{1F4A1}","\u{1F4CC}","\u26A0\uFE0F","\u2757","\u2753","\u{1F449}","\u{1F4C5}","\u23F0","\u{1F6D2}","\u{1F48A}","\u{1F34E}","\u2615","\u{1F3E0}","\u{1F697}","\u{1F4B0}"];function Fl(){let i=0;try{let e=window,t=e.visualViewport;for(t&&(i=e.innerHeight-(t.offsetTop+t.height));e.frameElement&&e.parent&&e.parent!==e;){let a=e.frameElement.getBoundingClientRect(),o=e.parent,r=o.visualViewport;i=Math.max(i,a.bottom-(r?r.offsetTop+r.height:o.innerHeight)),e=o}}catch{}return i>1?Math.round(i):0}var f=(i,e="")=>d`<svg class="i ${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${we(ue[i]||ue.notebook)}</svg>`,se={get(i,e){try{let t=localStorage.getItem(i);return t==null?e:JSON.parse(t)}catch{return e}},set(i,e){try{localStorage.setItem(i,JSON.stringify(e))}catch{}}},Nl=new Set(["new","block","category","bulk","pagemenu"]),Pr={Agora:"clock-3",Blocos:"library",Folhas:"file-text",Mais:"ellipsis",Categorias:"tag",Gr\u00E1ficos:"chart-column",Configura\u00E7\u00F5es:"settings-2",Sobre:"info",Relat\u00F3rio:"clipboard-list"},Ll=(i="")=>/^Novo|^Nova/.test(i)?"plus":/^Folha/.test(i)?"notebook-text":/^Alterar/.test(i)?"pencil":/^Ajustes/.test(i)?"sliders-horizontal":{"Adicionar link":"link",Categoria:"tag","Colar mensagem":"clipboard-paste",Falar:"mic","Lendo\u2026":"scan-text","Revisar folha":"list-checks","Vers\xF5es anteriores":"archive-restore",Backups:"archive"}[i]||"notebook",jl=(i="")=>/^Apagar/.test(i)?"trash":/^Restaurar/.test(i)?"archive-restore":/^Importar/.test(i)?"upload":"circle-alert",Rr="memoria-fechadas",Dr="memoria-campos",zr=i=>{let e=i&&i.querySelector(":scope > .flabel");return e&&i.dataset&&i.dataset.chave?i.dataset.chave:e?e.textContent.trim().replace(/\s*\(.*\)$/,""):""},Ir=i=>{if(!i)return"";let e=i.querySelector(":scope > .mais-head h2");return i.id||i.dataset&&i.dataset.card||(e?e.textContent.trim():"")},Fr=(i,e)=>i.created-e.created||(i.id<e.id?-1:1),Nr=i=>{let e=String(i||"").replace(/\D/g,"").slice(0,4);return e.length>2?`${e.slice(0,e.length-2)}:${e.slice(-2)}`:e},Gt=i=>String(i).padStart(2,"0"),Lr=i=>`--c3:${Math.max(1,Math.min(3,i))};--c2:${Math.max(1,Math.min(2,i))}`,Qt=i=>Ue.find(e=>e.id===i),Bl=1100,Hl=1200,Vl=1e3,Ul=()=>!!(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches),Jo=class extends bs(gs(us(cs(cr(Ge))))){static properties={janela:{attribute:!1},_busca:{state:!0},_sair:{state:!0},api:{attribute:!1},env:{attribute:!1},_data:{state:!0},_ready:{state:!0},_bootError:{state:!0},_online:{state:!0},_haFora:{state:!0},_path:{state:!0},_sel:{state:!0},_sheet:{state:!0},_form:{state:!0},_falta:{state:!0},_toast:{state:!0},_query:{state:!0},_sideQ:{state:!0},_theme:{state:!0},_cam:{state:!0},_pad:{state:!0},_wide:{state:!0},_spreadWide:{state:!0},_sideWide:{state:!0},_full:{state:!0},_turn:{state:!0},_peek:{state:!0},_choice:{state:!0},_now:{state:!0},_dark:{state:!0},_editing:{state:!0},_correria:{state:!0},_notebook:{state:!0}};static styles=[Ts,Os,zs,rs,ke(Ns),ke(Js),ke(ir),ke(ls),ke(ds),ke(fs),ke(vs),ke(ur)];constructor(){super(),this._busca={},this.api=null,this.env=null,this._data=null,this._correria={ultimo:null},this._ready=!1,this._bootError=null,this._online=!0,this._haFora=!1,this._path=history.state&&history.state.rvPath||"",this._sheet=null,this._form=null,this._toast=null,this._query="",this._theme=se.get($r,"auto"),this._cam=null,this._pad=null,this._turn=null,this._peek=null,this._choice=null,this._now=Date.now(),this._dark=!1,this._editing=null,this._user={name:""},this._people=[],this._pessoas=[],this._archOpen=!1,this._ai={ready:!1,images:!1,entities:[]},this._aiAt=0,this._voice=null,this._backups=null,this._version="",this._saving=new Map,this._base=new Map,this._dropped=new Set,this._slotKey=null,this._lastTyped=0,this._cache={data:null,pages:new Map,schedule:[]},this._onPopState=this._onPopState.bind(this),this._onVisible=this._onVisible.bind(this),this._onResize=()=>(this._fitTitles(),this._fitPad(),this._measureSplit()),this._mql=window.matchMedia?window.matchMedia("(prefers-color-scheme: dark)"):null,this._wideMq=window.matchMedia?window.matchMedia(`(min-width: ${Bl}px)`):null,this._wide=!!(this._wideMq&&this._wideMq.matches),this._spreadMq=window.matchMedia?window.matchMedia(`(min-width: ${Hl}px)`):null,this._sideMq=window.matchMedia?window.matchMedia(`(min-width: ${Vl}px)`):null,this._onWide=()=>{this._wide=!!(this._wideMq&&this._wideMq.matches),this._spreadWide=!!(this._spreadMq&&this._spreadMq.matches),this._sideWide=!!(this._sideMq&&this._sideMq.matches)},this._onWide(),this._onFullKey=e=>{if(!this._full||this._sheet||e.altKey||e.ctrlKey||e.metaKey)return;if(e.key==="Escape")return this._setFull(!1);if(e.key!=="ArrowRight"&&e.key!=="ArrowLeft"||!this._fullOn())return;let t=e.composedPath()[0];t&&/^(INPUT|SELECT)$/.test(t.tagName||"")||(e.preventDefault(),this._flip(e.key==="ArrowRight"?1:-1))},this._onFsChange=()=>{let e=this._fsDoc;e&&e.fullscreenElement?this._fsOn=!0:this._fsOn&&(this._fsOn=!1,this._full=!1,this._fullAgora())},this._onScheme=()=>this._syncDark()}connectedCallback(){super.connectedCallback(),qs(),window.addEventListener("popstate",this._onPopState),document.addEventListener("visibilitychange",this._onVisible),window.addEventListener("resize",this._onResize),this._mql&&this._mql.addEventListener&&this._mql.addEventListener("change",this._onScheme),this._wideMq&&this._wideMq.addEventListener&&this._wideMq.addEventListener("change",this._onWide),this._spreadMq&&this._spreadMq.addEventListener&&this._spreadMq.addEventListener("change",this._onWide),this._sideMq&&this._sideMq.addEventListener&&this._sideMq.addEventListener("change",this._onWide),window.addEventListener("keydown",this._onFullKey),this._tickTimer=setInterval(()=>this._tick(),2e4),this._themeTimer=setInterval(()=>this._theme==="auto"&&this._syncDark(),1500),window.MutationObserver&&(this._hostTheme=new MutationObserver(()=>this._syncDark()),this._hostTheme.observe(document.documentElement,{attributes:!0,attributeFilter:["data-theme"]})),this._syncDark(),this.api&&!this._started&&this._start()}disconnectedCallback(){super.disconnectedCallback(),this._stopTeclas&&this._stopTeclas(),window.removeEventListener("popstate",this._onPopState),document.removeEventListener("visibilitychange",this._onVisible),window.removeEventListener("resize",this._onResize),this._mql&&this._mql.removeEventListener&&this._mql.removeEventListener("change",this._onScheme),this._wideMq&&this._wideMq.removeEventListener&&this._wideMq.removeEventListener("change",this._onWide),this._spreadMq&&this._spreadMq.removeEventListener&&this._spreadMq.removeEventListener("change",this._onWide),this._sideMq&&this._sideMq.removeEventListener&&this._sideMq.removeEventListener("change",this._onWide),window.removeEventListener("keydown",this._onFullKey),this._fsDoc&&this._fsDoc.removeEventListener("fullscreenchange",this._onFsChange),clearInterval(this._tickTimer),clearInterval(this._themeTimer),clearInterval(this._kbTimer),this._hostTheme&&this._hostTheme.disconnect(),clearTimeout(this._toastTimer),clearTimeout(this._turnTimer),clearTimeout(this._peopleRetry),this._stopStream(),this._stopVoice(),this._chatStop();for(let e of[...this._saving.keys()])this._flushSave(e)}willUpdate(e){e.has("api")&&this.api&&!this._started&&this.isConnected&&this._start(),this._data&&this._cache.data!==this._data&&this._reindex()}_markTabs(){let e=this.renderRoot&&this.renderRoot.querySelector(".tabs-wrap > .more-tabs");if(e&&(e.parentElement.classList.toggle("tem-esq",e.scrollLeft>2),e.parentElement.classList.toggle("tem-dir",e.scrollLeft+e.clientWidth<e.scrollWidth-2),window.ResizeObserver&&(!this._tabsRo||this._tabsRo.t!==e))){this._tabsRo&&this._tabsRo.ro.disconnect();let t=new ResizeObserver(()=>this._markTabs());t.observe(e),e.querySelectorAll("button").forEach(a=>t.observe(a)),this._tabsRo={t:e,ro:t}}}_closedCards(){if(!this._fechadas)try{this._fechadas=new Set(JSON.parse(localStorage.getItem(Rr)||"[]"))}catch{this._fechadas=new Set}return this._fechadas}_applyFolds(){let e=this.renderRoot;if(!e||!e.querySelectorAll)return;let t=this._closedCards();for(let a of e.querySelectorAll(".panel > .mais-head")){let o=a.parentElement,r=Ir(o);if(!r)continue;let s=t.has(r)!==o.hasAttribute("data-inicio-fechado")&&!o.classList.contains("buscando");o.classList.add("dobra"),o.classList.toggle("fechada",s),a.setAttribute("role","button"),a.setAttribute("tabindex","-1"),a.setAttribute("aria-expanded",s?"false":"true")}}_closedFields(){if(!this._camposFechados)try{this._camposFechados=new Set(JSON.parse(localStorage.getItem(Dr)||"[]"))}catch{this._camposFechados=new Set}return this._camposFechados}_applyFieldFolds(){let e=this.renderRoot;if(!e||!e.querySelectorAll)return;let t=this._closedFields();for(let a of e.querySelectorAll(".sheet .field")){let o=a.querySelector(":scope > .flabel");if(!o||!a.querySelector(":scope > .chip-row, :scope > .tag-swatches, :scope > .papers, :scope > .time-list, :scope > .opt-rows, :scope > .eq-pick, :scope > .eq-sel, :scope > .seg.where"))continue;let r=zr(a);if(!r)continue;let s=t.has(r);a.classList.add("dobravel"),a.classList.toggle("shut",s),o.setAttribute("role","button"),o.setAttribute("tabindex","-1"),o.setAttribute("aria-expanded",s?"false":"true")}Do(e)}_toggleField(e){let t=zr(e.parentElement);if(!t)return;let a=this._closedFields();a.has(t)?a.delete(t):a.add(t);try{localStorage.setItem(Dr,JSON.stringify([...a]))}catch{}this._haptic("light"),this._applyFieldFolds()}_toggleFold(e){let t=Ir(e.parentElement);if(!t)return;let a=this._closedCards();a.has(t)?a.delete(t):a.add(t);try{localStorage.setItem(Rr,JSON.stringify([...a]))}catch{}this._haptic("light"),window.semPular.segurar(e),this._applyFolds(),window.semPular.acertar()}firstUpdated(){this._stopTeclas&&this._stopTeclas(),this._stopTeclas=window.tecladoComputador({raiz:()=>this.renderRoot,realce:!1,janelas:".sheet, .sair-caixa",adicionar:".add-top, .tab.fab"}),window.dobrarTudo.observar(this.renderRoot,{janelas:[{janela:".sheet",cabeca:".sheet-head",cabecas:".field > .flabel[aria-expanded]"}]}),this.renderRoot.addEventListener("dobrartudo-todas",a=>{this._cfgTodas=!!a.detail.liga,this.requestUpdate(),a.detail.espera=this.updateComplete}),window.semCorte&&window.semCorte.observar(this.renderRoot,{botoes:".seg > button, .btn, .pick, .chip"}),window.abaNova.ligar(this.renderRoot),this.janela?(this.toggleAttribute("janela",!0),vr(()=>this._janelaFechar())):this._olharHaPath();let e=a=>{let o=a.target.closest&&a.target.closest(".panel.dobra > .mais-head");return o&&!a.target.closest("button, a, input, select, textarea, label")?o:null},t=a=>a.target.closest&&a.target.closest(".sheet .field.dobravel > .flabel")||null;this.renderRoot.addEventListener("click",a=>{let o=e(a);if(o)return this._toggleFold(o);let r=t(a);r&&(a.preventDefault(),this._toggleField(r))}),this.renderRoot.addEventListener("keydown",a=>{if(!je(a)&&a.key!==" ")return;let o=e(a)||t(a);o&&(a.preventDefault(),o.classList.contains("flabel")?this._toggleField(o):this._toggleFold(o))})}updated(e){this.toggleAttribute("dark",this._dark);let t=this._janelaEst;t&&t.aberta&&!t.fim&&!t.trocando&&!this._sheet&&!this._cam&&this._janelaFim({novo:"fechou",tipo:t.tipo}),this._repLoad(),this._histLoad(),this._buscaConfig(),this._cfgPares(),this._realcarDepois(this._query),this._overSync(),this.toggleAttribute("full",this._fullOn());for(let a of this.renderRoot.querySelectorAll("textarea.ink.live"))this._syncMirror(a);if(this._fitPad(),this._measureSplit(),this._markTabs(),this._applyFolds(),this._applyFieldFolds(),requestAnimationFrame(()=>Do(this.renderRoot)),this._chatAfterRender(),e.has("_dark")&&(document.documentElement.style.colorScheme=this._dark?"dark":"light",document.body.style.background=this._dark?"var(--ha-bg-dark, #111111)":"var(--ha-bg-light, #fafafa)"),this._turn&&e.has("_turn")){let a=this.renderRoot.querySelector(".turn .face.front .ink");a&&(a.scrollTop=this._turn.snap.scroll||0)}if(this._fitTitles(),this._scrollChip){this._scrollChip=!1;let a=this.renderRoot.querySelector(".tchip.on, .tchip.peek");a&&a.scrollIntoView&&a.scrollIntoView({inline:"center",block:"nearest",behavior:"instant"})}}_fitTitles(){for(let e of this.renderRoot.querySelectorAll(".fit-title")){let t=`${e.textContent}|${e.clientWidth}`;if(e.dataset.fit===t)continue;e.style.fontSize="";let a=parseFloat(getComputedStyle(e).fontSize)||34;for(;e.scrollWidth>e.clientWidth+1&&a>12;)a-=2,e.style.fontSize=`${a}px`;e.dataset.fit=t}}_onVisible(){if(document.visibilityState==="visible")this._syncDark(),this._tick();else for(let[e,t]of this._saving)t.timer&&this._flushSave(e)}_syncDark(){let e;this._theme==="dark"?e=!0:this._theme==="light"?e=!1:e=_r(),e!==this._dark&&(this._dark=e)}_setTheme(e){this._theme=e,se.set($r,e),this._syncDark()}async _start(){this._started=!0,this.api.onStatus(e=>{this._online=e}),this.api.onHa&&this.api.onHa(e=>this._onHa(e)),this.api.onDados&&this.api.onDados(e=>this._dadosMudou(e)),this.api.onReconnect(()=>this._boot(!0)),await this._boot(!1),this.api.subscribe(e=>this._onEvent(e)).catch(()=>{})}_onHa(e){this._haFora=!e,!(!e||!this._ready)&&(this._voltou(),this._loadPeople(),this._aiOn()&&(this._refreshAi(),this._loadVoice(!0)))}_voltou(){this._repErro&&this._repDeNovo(),this._histFalhou&&(this._histAqui=!1,this.requestUpdate())}_semConexao(){return this._online?this._haFora?"o Home Assistant":"":"o MemorIA"}async _boot(e){try{let t=await this.api.bootstrap();this._version=t.version||"",this._atalho=t.atalho||null,this._user=t.user||{name:""},this._people=Array.isArray(t.people)?t.people:[],this._pessoas=Array.isArray(t.pessoas)?t.pessoas:[],!this._people.length&&!this._peopleRetry&&(this._peopleRetry=setTimeout(()=>this._loadPeople(),5e3)),this._ai=t.ai||{ready:!1,images:!1,entities:[]},this._aiAt=Date.now(),this._correria=t.correria||{ultimo:null},this._rooms=t.rooms||null,this._notebook=t.notebook||null;let a=t.data,o=a.pages.filter(r=>!this._dropped.has(r.id));for(let r of o)this._isDirty(r.id)||this._base.set(r.id,r.updated);for(let[r,s]of this._saving){let n=this._page(r);if(!n||!(s.dirty||s.inflight))continue;let l=o.findIndex(c=>c.id===r);l>=0?o[l]={...o[l],text:n.text}:o.push(n)}if(this._data={...a,pages:o},this._ready=!0,this._bootError=null,this._aiOn()&&!this._voiceAsked&&(this._voiceAsked=!0,this._loadVoice()),(!this._pad||!this._block(this._pad.block))&&this._enterView(),this.janela)this._janelaAbrir();else if(this._novoDepois){let r=this._novoDepois;this._novoDepois=null,this._abrirNovo(r)}if(e){for(let[r,s]of this._saving)s.dirty&&this._flushSave(r);this._voltou()}this._tick()}catch(t){this._ready||(this._bootError=t.message||String(t)),e||setTimeout(()=>this._boot(!1),3e3)}}_reindex(){let e=new Map;for(let a of this._data.pages)e.has(a.block)||e.set(a.block,[]),e.get(a.block).push(a);for(let a of e.values())a.sort(Fr);let t=this._agoraPerson();this._cache={data:this._data,person:t,pages:e,schedule:ga(this._data,{person:t})}}_allBlocks(){return(this._data&&this._data.blocks||[]).toSorted((e,t)=>e.order-t.order||e.created-t.created)}_blocks(){return this._allBlocks().filter(e=>!e.archived)}_me(){return this._user&&this._user.person||""}_mine(e){return ho(e,this._agoraPerson())}_agoraPerson(){return this._ownersOn()&&!(this._full&&this._wide)?this._me():""}_catsOn(){return this._app("cats_off",!1)!==!0}_ownersOn(){return this._app("owners_off",!1)!==!0}_roomsOn(){return this._app("rooms_on",!1)===!0}_equipsOn(){return this._app("equips_on",!1)===!0}_invRooms(){return this._rooms&&this._rooms.comodos||[]}_comodoCor(e){let t=this._invRooms().find(o=>o.id===e),a=t&&be(t.cor);return a?Le(a,this._dark):""}_pessoaCor(e){let t=be(Uo(this._pessoas||[],e));return t?Le(t,this._dark):""}_invItems(){let e=this._rooms;if(this._itemsMemo&&this._itemsMemo.src===e)return this._itemsMemo.list;let t=this._invRooms(),a=r=>{let s=t.findIndex(n=>n.id===r);return s<0?t.length:s},o=(e&&e.itens||[]).map(r=>({...r,roomId:r.comodo,roomName:(t.find(s=>s.id===r.comodo)||{}).nome||""})).sort((r,s)=>a(r.roomId)-a(s.roomId)||r.nome.localeCompare(s.nome,"pt-BR"));return this._itemsMemo={src:e,list:o},o}_roomsOfBlock(e){if(e.rooms&&e.rooms.length)return e.rooms;let t=this._invItems();return[...new Set((e.equips||[]).map(a=>(t.find(o=>o.id===a)||{}).roomId).filter(Boolean))]}_equipNames(e){if(!this._equipsOn()||!(e.equips&&e.equips.length))return[];let t=this._invItems();return e.equips.map(a=>(t.find(o=>o.id===a)||{}).nome).filter(Boolean)}_owner(e){return this._ownersOn()&&e&&e.owner||""}_block(e){return this._data&&this._data.blocks.find(t=>t.id===e)}_cats(){return(this._data&&this._data.categories||[]).toSorted((e,t)=>e.order-t.order||e.name.localeCompare(t.name,"pt-BR"))}_cat(e){return e?this._cats().find(t=>t.id===e):null}_page(e){return this._data&&this._data.pages.find(t=>t.id===e)}_pagesOf(e){return this._data&&this._cache.data!==this._data&&this._reindex(),this._cache.pages.get(e)||[]}_schedule(){return this._data&&(this._cache.data!==this._data||this._cache.person!==this._agoraPerson())&&this._reindex(),this._cache.schedule}_app(e,t){let a=this._data&&this._data.app?this._data.app[e]:void 0;return a===void 0?t:a}_accentDaily(){return this._app("accent_daily",!0)!==!1}_accent(){return this._accentDaily()?Is(tt,new Date(this._now)):be(this._app("accent","lilas"))||be("lilas")}_colorOf(e){return e&&be(e.color)||be("lilas")}_cv(e){return Le(this._colorOf(e),this._dark)}_putPage(e){let t=this._data.pages.slice(),a=t.findIndex(o=>o.id===e.id);a>=0?t[a]=e:t.push(e),this._data={...this._data,pages:t}}_removePage(e){this._data={...this._data,pages:this._data.pages.filter(t=>t.id!==e)}}_putBlock(e){let t=this._data.blocks.slice(),a=t.findIndex(o=>o.id===e.id);a>=0?t[a]=e:t.push(e),this._data={...this._data,blocks:t}}_isDirty(e){let t=this._saving.get(e);return!!(t&&(t.dirty||t.inflight||t.timer))}_onEvent(e){if(!(!this._data||!e)){if(e.kind==="page"){let t=e.page;if(this._dropped.has(t.id))return;let a=this._page(t.id);if(this._isDirty(t.id)&&a){t.text===a.text&&this._base.set(t.id,t.updated),this._putPage({...t,text:a.text});return}this._base.set(t.id,t.updated),this._putPage(t)}else if(e.kind==="page_deleted")this._dropPageLocally(e.id);else if(e.kind==="marks"){let t={...this._data.marks||{}};e.marks?t[e.id]=e.marks:delete t[e.id],this._data={...this._data,marks:t}}else if(e.kind==="block"){this._putBlock(e.block);let t=this._pad&&this._block(this._pad.block);this._view().name==="now"&&(!t||!this._mine(t))&&(this._peek=null,this._choice=null,this._setPad(this._nowPad()))}else if(e.kind==="block_deleted")this._data={...this._data,blocks:this._data.blocks.filter(t=>t.id!==e.id),pages:this._data.pages.filter(t=>t.block!==e.id)},this._pad&&this._pad.block===e.id&&(this._view().name==="block"?this._go("/blocos",!0):this._enterView());else if(e.kind==="category"){let t=this._cats().slice(),a=t.findIndex(o=>o.id===e.category.id);a>=0?t[a]=e.category:t.push(e.category),this._data={...this._data,categories:t}}else if(e.kind==="category_deleted"){let t=this._data.blocks.map(a=>a.category===e.id?Object.fromEntries(Object.entries(a).filter(([o])=>o!=="category")):a);this._data={...this._data,categories:this._cats().filter(a=>a.id!==e.id),blocks:t}}else if(e.kind==="reset"){this._applyReset(e.data);return}else if(e.kind==="correria")this._correria={...this._correria,ultimo:e.ultimo||null};else if(e.kind==="rooms")this._rooms=e.rooms||null;else if(e.kind==="notebook")this._notebook=e.notebook||null;else if(e.kind==="settings"){let t=["ai_entity","ai_photos","correria"].some(o=>(e.app&&e.app[o])!==this._app(o,void 0)),a=this._aiOn();this._data={...this._data,periods:e.periods,app:e.app},t&&this._refreshAi(),!a&&this._aiOn()&&this._loadVoice()}this._tick()}}_applyReset(e){for(let a of this._saving.values())clearTimeout(a.timer);this._saving.clear(),this._dropped.clear(),this._base=new Map(e.pages.map(a=>[a.id,a.updated])),this._data=e,this._pad=null,this._peek=null,this._choice=null,this._slotKey=null;let t=this._view();t.name==="block"&&!this._block(t.id)?this._go("/blocos",!0):this._enterView(),this._tick()}_dropPageLocally(e){let t=this._saving.get(e);t&&clearTimeout(t.timer),this._saving.delete(e),this._base.delete(e);let a=this._page(e);if(a&&(this._removePage(e),this._pad&&this._pad.page===e)){let o=this._pagesOf(a.block),r=o.filter(s=>Fr(s,a)<0);this._pad={...this._pad,page:r.length?r[r.length-1].id:o.length?o[0].id:"new"}}}_onInk(e){let t=this._spreadText();t!=null&&(this._caretAbs=this._absOf(e.target,e.target.selectionStart)),this._onInkText(t??e.target.value)}_onInkText(e){let t=this._pad;if(!t)return;this._lastTyped=Date.now();let a=t.page!=="new"?this._page(t.page):null;if(a)this._putPage({...a,text:e});else{if(!e.trim())return;let o=Date.now();a={id:ut(),block:t.block,text:e,times:[],created:o,updated:o},this._putPage(a),this._pad={...t,page:a.id},this._editing==="new"&&(this._editing=a.id)}this._queueSave(a.id)}_queueSave(e,t=Cl){let a=this._saving.get(e)||{timer:null,inflight:!1,dirty:!1};a.dirty=!0,clearTimeout(a.timer),a.timer=setTimeout(()=>this._flushSave(e),t),this._saving.set(e,a)}async _flushSave(e){let t=this._saving.get(e);if(!t||(clearTimeout(t.timer),t.timer=null,t.inflight||!t.dirty))return;let a=this._page(e);if(!a){this._saving.delete(e);return}t.dirty=!1,t.inflight=!0,t.sentText=a.text;let o={id:e,block:a.block,text:a.text};this._base.has(e)?o.base=this._base.get(e):o.created=a.created;let r=!1;try{let s=await this.api.savePage(o);this._base.set(e,s.updated);let n=this._page(e);n&&!this._dropped.has(e)&&this._putPage({...s,text:n.text,times:n.times,block:n.block})}catch(s){s.code==="conflict"&&s.page?this._resolveConflict(e,s.page,t):s.code==="disconnected"?t.dirty=!0:(t.dirty=!0,this._showToast(`N\xE3o consegui salvar a folha: ${s.message}`)),r=s.code!=="disconnected"&&s.code!=="conflict"}finally{t.inflight=!1}if(t.deleteAfter){this._saving.delete(e),this.api.deletePage(e).catch(()=>{});return}t.dirty&&this._online&&!r?this._queueSave(e,200):!t.dirty&&!t.timer&&this._saving.delete(e)}_resolveConflict(e,t,a){let o=this._page(e),r=o?o.text:"";if(a.dirty=!1,this._base.set(e,t.updated),this._putPage(t),r.trim()&&r!==t.text){let s=Date.now(),n={id:ut(),block:t.block,text:r,times:[],created:s,updated:s};this._putPage(n),this._queueSave(n.id,0),this._showToast("Esta folha mudou em outro aparelho. Sua vers\xE3o virou uma folha nova.",{label:"Ver",run:()=>this._openPage(t.block,n.id)})}}async _savePageMeta(e,t){let a=this._page(e);if(!a)return null;this._putPage({...a,...t});let o=this._saving.get(e);o&&(o.timer||o.dirty)&&await this._flushSave(e);try{let r=await this.api.savePage({id:e,block:a.block,...t,...this._base.has(e)?{}:{text:a.text,created:a.created}});this._base.set(e,r.updated);let s=this._page(e);return this._putPage({...r,text:s?s.text:r.text}),r}catch(r){return this._putPage(a),this._showToast(`N\xE3o consegui salvar: ${r.message}`),null}}_deletePage(e){let t=this._saving.get(e),a=this._base.has(e);if(this._dropped.add(e),this._dropPageLocally(e),t&&t.inflight){t.deleteAfter=!0,this._saving.set(e,t);return}a&&this.api.deletePage(e).catch(()=>{})}_leave(e){if(!e||!e.page||e.page==="new")return;let t=this._page(e.page);t&&(!t.text.trim()&&!(t.times||[]).length?this._deletePage(t.id):this._saving.has(t.id)&&this._flushSave(t.id))}_lastPad(e){let t=this._pagesOf(e);return{block:e,page:t.length?t[t.length-1].id:"new"}}_setPad(e,{keepTurn:t=!1}={}){let a=this._pad;a&&e&&a.block===e.block&&a.page===e.page||(t||(clearTimeout(this._turnTimer),this._turn=null,this._pendingPad=null),this._pad=e,a&&this._leave(a))}_padEntryPad(e){return e?e.page&&this._page(e.page)?{block:e.block,page:e.page}:this._lastPad(e.block):null}_slot(){let e=this._schedule(),t=Lt(new Date(this._now));return{entries:e,min:t,cur:Bt(e,t),next:Fi(e,t)}}_openNow(){return Ii(this._schedule(),Lt(new Date(this._now)))}_nowLabel(e){return e?`Agora: ${e} ${e===1?"anota\xE7\xE3o aberta":"anota\xE7\xF5es abertas"}`:"Agora"}_keyOf(e){return e?`${e.min}|${e.block}|${e.page||""}`:""}_pickIn(e){return e?e.entries.find(t=>this._keyOf(t)===this._choice)||e.main:null}_nowPad(){let{cur:e}=this._slot();if(this._peek){let t=this._padEntryPad(this._pickIn(this._peek));if(t)return t}return e?this._padEntryPad(this._pickIn(e)):null}_enterView(){if(!this._data)return;let e=this._view();if(e.name!=="search"&&(this._sel=null),e.name==="block"){if(!this._block(e.id))return;let t=this._openAt&&this._openAt.block===e.id?this._openAt.page:null;this._openAt=null,this._setPad(t&&(t==="new"||this._page(t))?{block:e.id,page:t}:this._lastPad(e.id))}else e.name==="now"?(this._peek=null,this._choice=null,this._setPad(this._nowPad()),this._scrollChip=!0):this._pad&&this._leave(this._pad);if(e.name==="config"){let t=this._configTab();t==="integracoes"&&(this._refreshAi(!1),this._aiOn()&&!this._voice&&this._loadVoice(),this._aiOn()&&this._loadUsage()),t==="dados"&&this._loadBackups()}}_tick(){if(this._now=Date.now(),!this._data)return;let{cur:e}=this._slot(),t=e?`${e.min}|${e.entries.map(s=>this._keyOf(s)).join(",")}`:"";if(t===this._slotKey)return;let o=!(this._slotKey==null)&&this._view().name==="now"&&!this._peek,r=this.renderRoot&&this.renderRoot.querySelector("textarea.ink");o&&r&&this.renderRoot.activeElement===r||(this._slotKey=t,this._choice=null,this._scrollChip=!0,o&&this._setPad(this._nowPad()))}_peekAt(e){let{cur:t}=this._slot();this._choice=null;let a=t&&e.min===t.min?null:e;if(!a)return this._backToNow();this._peek=a;try{history.state&&history.state.rvPeek||history.pushState({...history.state||{},rvPeek:!0},"")}catch{}this._setPad(this._nowPad()),this._haptic("light")}_backToNow(){if(this._peek&&history.state&&history.state.rvPeek&&!history.state.rvSheet)return history.back();this._peekOff()}_peekOff(){this._peek=null,this._choice=null,this._scrollChip=!0,this._setPad(this._nowPad())}_choose(e){this._choice=this._keyOf(e),this._setPad(this._padEntryPad(e))}_snap(e){let t=this._block(e.block),a=this._pagesOf(e.block),o=e.page!=="new"?this._page(e.page):null,r=o?a.indexOf(o):a.length,s=this.renderRoot.querySelector("textarea.ink");return{text:o?o.text:"",paper:t?t.paper:"pautado",created:o?o.created:null,times:o?o.times:[],num:r+1,total:a.length+(o?0:1),scroll:s&&this._pad&&this._pad.page===e.page?s.scrollTop:0}}_flip(e){if(this._turn||!this._pad)return;let t=this._pad,a=this._pagesOf(t.block),o=t.page==="new"||!this._page(t.page),r=o?a.length:a.findIndex(c=>c.id===t.page),s=this._fullOn()&&a.length>1,n;if(s&&!o&&e>0&&r>=a.length-1)n=a[0].id;else if(s&&e<0&&r<=0)n=a[a.length-1].id;else{if(this._fullOn()&&e>0&&(o||r>=a.length-1))return this._haptic("light");if(e>0){if(o)return this._haptic("light");if(r>=a.length-1){if(!a[r].text.trim())return this._showToast("Escreva nesta folha antes de abrir outra.");n="new"}else n=a[r+1].id}else{if(r<=0)return this._haptic("light");n=a[r-1].id}}this._haptic("light");let l={block:t.block,page:n};if(this._spread()){let c=this.renderRoot.querySelector("textarea.ink");c&&this.renderRoot.activeElement===c&&n!=="new"&&c.blur(),this._setPad(l),n==="new"&&this.updateComplete.then(()=>(this.renderRoot.querySelector("textarea.ink")||{focus(){}}).focus({preventScroll:!0}));return}if(n==="new"){let c=this.renderRoot.querySelector("textarea.ink");c&&c.focus({preventScroll:!0})}else{let c=this.renderRoot.querySelector("textarea.ink");c&&this.renderRoot.activeElement===c&&c.blur()}if(Ul()){this._setPad(l);return}if(e>0){let c=this._snap(t);this._setPad(l),this._turn={dir:"next",snap:c,key:Date.now()}}else this._turn={dir:"prev",snap:this._snap(l),key:Date.now()},this._pendingPad=l;clearTimeout(this._turnTimer),this._turnTimer=setTimeout(()=>{let c=this._pendingPad;this._pendingPad=null,c&&this._setPad(c,{keepTurn:!0}),this._turn=null;let p=this.renderRoot.querySelector("textarea.ink");p&&!this._turn&&(p.scrollTop=0)},El)}_touchStart(e){let t=e.touches&&e.touches[0];this._tx=t?{x:t.clientX,y:t.clientY,at:Date.now()}:null}_touchEnd(e){let t=this._tx;this._tx=null;let a=e.changedTouches&&e.changedTouches[0];if(!t||!a||Date.now()-t.at>600)return;let o=a.clientX-t.x,r=a.clientY-t.y;Math.abs(o)>60&&Math.abs(r)<45&&this._flip(o<0?1:-1)}async _openPage(e,t=null){this._closeSheet();let a=this._view();a.name==="block"&&a.id===e||a.name==="now"&&this._pad&&this._pad.block===e?this._setPad(t?{block:e,page:t}:this._lastPad(e)):(this._openAt={block:e,page:t},await this._go(`/bloco/${e}`)),t==="new"&&this.updateComplete.then(()=>{let o=this.renderRoot.querySelector("textarea.ink");o&&o.focus({preventScroll:!0})})}_view(){let e=(this._path||"").replace(/\/+$/,""),t;return(t=e.match(/^\/bloco\/([a-z0-9]+)$/i))?{name:"block",id:t[1]}:e==="/blocos"?{name:"shelf"}:e==="/buscar"?{name:"search"}:e==="/mais"?{name:"more"}:e==="/graficos"?{name:"graficos"}:e==="/relatorio"?{name:"relatorio"}:e==="/categorias"?{name:"categorias"}:e==="/sobre"?{name:"sobre"}:(t=e.match(/^\/config(?:\/(integracoes|dados|aparencia|opcoes))?$/))?{name:"config",tab:t[1]||"integracoes"}:{name:"now"}}async _go(e,t=!1,a=null){this._sheet&&this._closeSheet(),this._buscaSaiu(),this._popping&&await this._popping;let o=!t&&!!(history.state&&history.state.rvPeek&&!history.state.rvSheet),r=(history.state&&history.state.rvDepth||0)+(t||o?0:1),s={...a||{},rvDepth:r,rvPath:e};t||o?history.replaceState(s,""):history.pushState(s,""),this._path=e,this._enterView();let n=this.renderRoot&&this.renderRoot.querySelector("main");n&&n.scrollTo({top:0,behavior:"instant"})}_back(){history.state&&history.state.rvDepth>0?history.back():this._go("",!0)}_openFromMenu(e){this._haptic("light"),this._go(e,!1,{rvUp:!0})}_openReport(){this._view().name!=="relatorio"&&this._go("/relatorio")}_repQuery(e){let t=se.get(Wo,{})||{},a=new URLSearchParams;return e&&a.set("parte","1"),t.categoria&&(t.categoria==="sem"||this._cat(t.categoria))&&a.set("categoria",t.categoria),t.bloco&&this._block(t.bloco)&&a.set("bloco",t.bloco),e&&a.set("tema",this._dark?"escuro":"claro"),a.set("cor",this._accent().fill),a.toString()}_repEscolher(e,t){let a={...se.get(Wo,{})||{}};a[e]=t||"",e==="categoria"&&(a.bloco=""),se.set(Wo,a),this.requestUpdate()}_repLoad(){if(this._view().name!=="relatorio"){this._repKey=null,this._repErro="";return}let e=a=>`<style>p{margin:16px 0;color:var(--rv-text-2,#888)}</style><p>${a}</p>`;if(!this.api.reportUrl){this._repKey!=="previa"&&(this._repKey="previa",this._repHtml=e("Na pr\xE9via, o relat\xF3rio n\xE3o abre."),this.requestUpdate());return}let t=this._repQuery(!0);this._repKey!==t&&(this._repKey=t,this._repHtml||(this._repHtml=e("Abrindo o relat\xF3rio\u2026")),fetch(this.api.reportUrl(t)).then(a=>a.ok?a.text():Promise.reject(new Error(String(a.status)))).then(a=>{if(this._repKey!==t)return;let o=Oi(a);this._repErro="",this._repHtml=a,this._repEscolhas=o.escolhas,this.requestUpdate(),this._repEmojis(o.faltam)}).catch(a=>{this._repKey===t&&(this._repErro=ps(a,"MemorIA"),this.requestUpdate())}))}_repDeNovo(){this._repErro="",this._repKey=null,this.requestUpdate()}_histLoad(){let e=this._view().name==="graficos",t=e&&!this._histAqui;this._histAqui=e,!(!t||!this.api.historico)&&this.api.historico().then(a=>{this._hist=a,this._histFalhou=!1,this.requestUpdate()}).catch(()=>{this._histFalhou=!0})}_repEmojis(e){let t=e&&e.length?Pi(e):{};if(!Object.keys(t).length)return;let a=()=>{clearTimeout(o),this._repEsperando=!1,this.requestUpdate()},o=setTimeout(a,4e3);this._repEsperando=!0,this.requestUpdate(),fetch(new URL("relatorio/emojis",location.href),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({glifos:t})}).then(a,a)}_baixarPdf(e){if(!this.api.reportUrl)return e.preventDefault(),this._showToast("Na pr\xE9via o PDF n\xE3o \xE9 baixado.");if(this._repEsperando)return e.preventDefault();Ti(e)&&this._showToast("Baixando o PDF\u2026")}_renderReport(){let e=this._repEscolhas,t=this.api.reportUrl?this.api.reportUrl(this._repQuery(!1)).replace(/\/relatorio\?/,"/relatorio.pdf?"):"#",a=n=>d`<option value=${n.id} ?selected=${e.bloco===n.id}>${n.nome}</option>`,o=e?e.blocos.filter(n=>n.arquivado):[],r=e?d`${e.categorias.length?d`<select class="select" aria-label="Categoria" @change=${n=>this._repEscolher("categoria",n.target.value)}>
                <option value="" ?selected=${!e.categoria}>Todas as categorias</option>
                ${e.categorias.map(n=>d`<option value=${n.id} ?selected=${e.categoria===n.id}>${n.nome}</option>`)}
                ${e.sem?d`<option value="sem" ?selected=${e.categoria==="sem"}>Sem categoria</option>`:b}
              </select>`:b}
          <select class="select" aria-label="Bloco" @change=${n=>this._repEscolher("bloco",n.target.value)}>
            <option value="" ?selected=${!e.bloco}>${e.categoria?"Todos os blocos dela":"Todos os blocos"}</option>
            ${e.blocos.filter(n=>!n.arquivado).map(a)}
            ${o.length?d`<optgroup label=${`Arquivados (${o.length})`}>${o.map(a)}</optgroup>`:b}
          </select>`:b,s=e?e.categorias.length?3:2:1;return d`<section class="page relatorio-tela">
      ${this._renderHead("Relat\xF3rio",null,!this._sideOn())}
      <div class="panel rep-tools" style=${`--n:${s}`}>
        ${r}
        <a class="btn primary" href=${t} download=${e&&e.pdf||"anotacoes.pdf"} aria-disabled=${this._repEsperando?"true":"false"} @click=${n=>this._baixarPdf(n)}>${f("download")}Baixar PDF</a>
      </div>
      ${this._repErro?hs(this._repErro,()=>this._repDeNovo()):d`<rel-corpo class="rep-corpo" .html=${this._repHtml||""}></rel-corpo>`}
    </section>`}_fromMenu(){return Kt.includes(this._view().name)&&!!(history.state&&history.state.rvUp)}_toMenu(){this._fromMenu()?history.back():this._go("/mais",!0)}_onSwipeStart(e){this._sw=this._sheet||this._cam||this._turn?null:Ls(e,".pad")}_onSwipeEnd(e){let t=js(e,this._sw);if(this._sw=null,!t||this._sheet||this._cam)return;let a=[["now",""],["shelf","/blocos"],["search","/buscar"],["more","/mais"]],o=this._view().name;if(o==="block"){if(t>0)return;this._haptic("light"),this._back();return}if(Kt.includes(o)){if(t>0)return;this._haptic("light"),this._toMenu(),Io(this,"more",t);return}let r=a.findIndex(([n])=>n===o),s=r+t;r<0||s<0||s>=a.length||(this._haptic("light"),this._goTab(a[s][1]),Io(this,a[s][0],t))}_popEntry(e,t=1){if(!(history.state&&history.state[e]))return Promise.resolve();let a=new Promise(o=>{let r=()=>{clearTimeout(s),this._popWaiters=(this._popWaiters||[]).filter(n=>n!==r),this._popping===a&&(this._popping=null),o()},s=setTimeout(r,600);this._popWaiters=[...this._popWaiters||[],r]});return this._popping=a,history.go(-t),a}_goTab(e){let t=this._view().name;if(Kt.includes(t)){if(e==="/mais")return this._toMenu();if(e!==""&&this._fromMenu()){this._afterPop=e,history.back();return}}if(e===""){if(t==="now"){this._peek&&this._backToNow();let o=this.renderRoot.querySelector("main");o&&o.scrollTo({top:0});return}let a=history.state&&history.state.rvDepth||0;a>0?history.go(-a):this._go("",!0);return}if(e==="/blocos"&&t==="block"){this._go(e,!0);return}this._go(e,t!=="now")}_overWant(){return!!(this._sheet&&(this._rec||this._chatRec||this._sheet==="chat"&&Vs()))}_overSync(){if(!this._sheet||this._cam)return;let e=!!(history.state&&history.state.rvOver),t=this._overWant();if(t&&!e)try{history.pushState({...history.state||{},rvOver:!0},"")}catch{}else!t&&e&&!this._overPop&&(this._overPop=!0,history.back())}_onPopState(){if(this._sobra=!1,this._overPop){this._overPop=!1;for(let a of[...this._popWaiters||[]])a();return}if(this._passo&&!(history.state&&history.state.rvStep)&&(this._passo=!1,this._sheet==="new"&&history.state&&history.state.rvSheet&&!this._cam)){this._stopVoice(),this._importToken=0,this._setForm({step:"pick",error:null,note:null,rec:"off"});for(let a of[...this._popWaiters||[]])a();return}if(this._sheet&&history.state&&history.state.rvSheet&&!history.state.rvOver&&!this._cam&&this._overWant()){let a=!!this._rec;a&&this._stopVoice(),this._chatRec&&this._chatMicCancel(),za(),a&&this._form&&this._form.step==="voice"&&this._setForm({rec:"off"}),this.requestUpdate();for(let o of[...this._popWaiters||[]])o();return}if(this._sheet&&!this._parentSheet&&(this._guardaPula||!(history.state&&history.state.rvSheet))&&!this._cam&&this._guardaPop()){for(let a of[...this._popWaiters||[]])a();return}if(this._cam&&!(history.state&&history.state.rvCam)&&this._closeCamera(!0),this._parentSheet&&!(history.state&&history.state.rvSub)){let a=this._parentSheet;this._parentSheet=null,this._sheet&&history.state&&history.state.rvSheet&&(this._sheet=a.sheet,this._form=a.form)}this._sheet&&!(history.state&&history.state.rvSheet)&&(this._stopVoice(),this._chatStop(),this._sheet=null,this._form=null),this._peek&&!(history.state&&history.state.rvPeek)&&!this._sheet&&this._peekOff(),this._sel&&!(history.state&&history.state.rvSel)&&!this._sheet&&(this._sel=null);let e=history.state&&history.state.rvPath||"";if(e!==this._path){this._path=e;let a=this._view();a.name==="block"&&this._data&&!this._block(a.id)?this._go("/blocos",!0):this._enterView()}for(let a of[...this._popWaiters||[]])a();let t=this._afterPop;this._afterPop=null,t!=null&&this._go(t,!0)}async _openSheet(e,t=null){let a=!!this._sheet;if(!a&&this._popping&&await this._popping,this._sheet=e,this._form=t,this._falta="",this._guardaAbriu(),!a&&matchMedia("(hover: hover) and (pointer: fine)").matches&&this.updateComplete.then(()=>{let o=this.renderRoot&&this.renderRoot.querySelector(".sheet");o&&!o.contains(this.renderRoot.activeElement)&&o.focus({preventScroll:!0})}),!a)try{history.pushState({...history.state||{},rvSheet:!0},"")}catch{}}_closeSheet(){if(!this._sheet)return Promise.resolve();this._releaseImages(),this._stopVoice(),this._sheet==="chat"&&this._chatStop();let e=!!this._parentSheet,t=!!(history.state&&history.state.rvStep);this._parentSheet=null,this._passo=!1,this._sheet=null,this._form=null;let a=this._sobra&&!t;return this._sobra=!1,this._popEntry("rvSheet",(e?2:1)+(t||a?1:0)+(history.state&&history.state.rvOver?1:0))}_passoEntra(e=!1){if(this._sheet!=="new"||history.state&&history.state.rvStep)return;let t={...history.state||{},rvStep:!0,rvOver:!1,rvCam:!1};try{e||this._sobra?history.replaceState(t,""):history.pushState(t,""),this._passo=!0}catch{}this._sobra=!1}_sobraSai(){this._sobra&&(this._sobra=!1,history.state&&history.state.rvSheet&&!history.state.rvStep&&history.back())}_openSubSheet(e,t){if(!this._sheet)return this._openSheet(e,t);this._parentSheet={sheet:this._sheet,form:this._form},this._sheet=e,this._form=t;try{history.pushState({...history.state||{},rvSheet:!0,rvSub:!0},"")}catch{}}_sheetBack(){this._parentSheet&&history.state&&history.state.rvSub?history.back():this._fechar()}_guardaSalvar(e){return{block:"_saveBlockSheet",category:"_saveCategorySheet",bulk:"_applyBulk",pagemenu:"_savePageMenu"}[e]||null}_openConfirm(e){return this._openSubSheet("confirm",e)}_setForm(e){this._falta&&this._falta in e&&(this._falta=""),this._form={...this._form,...e}}async _recusar(e){this._falta=e,await this.updateComplete,Go(this.renderRoot&&this.renderRoot.querySelector(`.sheet [data-obrigatorio="${e}"]`))}_haptic(e){this.env&&this.env.haptic&&this.env.haptic(e)}_showToast(e,t=null){clearTimeout(this._toastTimer),this._toast={text:e,action:t,id:Date.now()},this._toastTimer=setTimeout(()=>this._toast=null,t?5e3:2600)}_userName(){let e=Vo();return(this._user&&this._user.name||e&&e.user&&e.user.name||"").trim().split(/\s+/)[0]}_aiOn(){return this._app("ai_off",!1)!==!0}_aiEff(){return this._aiOn()?this._ai||{}:{ready:!1,images:!1,entities:[],off:!0}}async _setAiOn(e){await this._saveSettings({app:{ai_off:e?null:!0}}),e&&(this._refreshAi(),this._loadVoice(!0))}async _loadVoice(e=!1){if(!(!this.api||!this.api.voiceStatus)){try{this._voice=await this.api.voiceStatus(e)}catch(t){this._voice={ready:!1,reason:t.message}}this.requestUpdate()}}async _chooseVoice(e){await this._saveSettings({app:{voice_engine:e||null}}),await this._loadVoice(!0),this._showToast("Fala para texto atualizada")}_renderMicBtn(){return!this._aiOn()||!this._voice||!this._voice.ready?b:d`<button class="mic-top" aria-label="Falar: adicionar folha falando" title="Falar" @click=${()=>this._openNew("voice")}>${f("mic")}<span class="top-lbl">Falar</span></button>`}async _startVoice(){if(this._rec||!this._form)return;this._setForm({step:"voice",rec:"starting",secs:0,level:0,error:null});let e=new St(t=>this._voiceLevel=t);this._rec=e;try{await e.start()}catch(t){e.cancel(),this._rec===e&&(this._rec=null),this._form&&this._form.step==="voice"&&this._setForm({rec:"off",error:La(t)});return}if(this._rec!==e||!this._form||this._form.step!=="voice")return e.cancel();this._setForm({rec:"on"}),clearInterval(this._recTimer),this._recTimer=setInterval(()=>{if(this._rec!==e)return clearInterval(this._recTimer);let t=e.seconds();this._setForm({secs:t,level:this._voiceLevel||0}),t>=120&&this._finishVoice()},120)}_stopVoice(){clearInterval(this._recTimer),this._rec&&this._rec.cancel(),this._rec=null}async _finishVoice(){let e=this._rec;if(!e)return;clearInterval(this._recTimer),this._rec=null;let t=e.stop();if(t.length<16e3*.4){this._setForm({rec:"off",error:"N\xE3o ouvi nada. Toque no microfone e fale."});return}let a=this._importToken=Date.now();this._setForm({step:"loading",error:null,prevStep:"voice",loadingText:"Transcrevendo o que voc\xEA disse\u2026"});try{let o=await this.api.voiceText(t);if(this._importToken!==a||this._sheet!=="new")return;this._setForm({text:o.text,heard:o.text}),this._readText(!0)}catch(o){if(this._importToken!==a||this._sheet!=="new")return;this._setForm({step:"voice",rec:"off",error:o.message||"N\xE3o consegui transcrever."})}}_renderVoiceStep(e){let t=this._form,a=t.rec==="on",o=Math.floor((t.secs||0)/60),r=String(Math.floor((t.secs||0)%60)).padStart(2,"0"),s=this._block(t.target);return d`
      ${e}
      <div class="voice ${a?"on":""}">
        <button class="voice-mic" style="--lvl:${a?(t.level||0).toFixed(2):0}" aria-label=${a?"Pronto: usar o que falei":"Come\xE7ar a falar"} @click=${()=>a?this._finishVoice():this._startVoice()}>
          <span class="voice-ring"></span>${f(a?"check":"mic")}
        </button>
        <div class="voice-state">${a?d`<b>Ouvindo…</b> <span class="voice-time">${o}:${r}</span>`:t.rec==="starting"?"Abrindo o microfone\u2026":"Toque no microfone e fale"}</div>
        <p class="voice-hint">${a?"Toque de novo quando terminar.":d`Por exemplo: <i>“Reunião de sexta: levar o orçamento e confirmar o horário com a Ana”</i>.`}</p>
        ${s?d`<p class="voice-hint">Vai para <b>${s.name}</b> (dá para trocar na revisão).</p>`:b}
      </div>
      ${t.error?d`<div class="imp-error">${f("circle-alert")}<span>${t.error}</span></div>`:b}
      <div class="sheet-actions">
        <button class="btn primary" ?disabled=${!a} @click=${()=>this._finishVoice()}>${f("sparkles")}Pronto</button>
      </div>
    `}_renderVoicePanel(){let e=this._voice,t=this._app("voice_engine","")||"",a=e&&e.options||[],o=!e||this._voiceChecking,r=o?"off":e.ready&&!e.missing?"ok":e.ready?"warn":"bad",s=o?"Verificando\u2026":e.ready?"Pronto para ouvir":"Sem fala para texto",n=o?"":e.ready?`Transcreve com ${e.name}.${e.missing?" O escolhido n\xE3o foi encontrado: usando o autom\xE1tico.":""}`:e.reason||"",l=async()=>{this._voiceChecking=!0,this.requestUpdate(),await this._loadVoice(!0),this._voiceChecking=!1,this.requestUpdate()};return d`<div class="panel" id="falar">
      ${this._secHead("mic","Falar","Quem transforma a sua fala em texto, na Conversa.")}
      <div class="ai-state ${r}"><span class="dot"></span><div><b>${s}</b>${n?d`<span>${n}</span>`:b}</div></div>
      ${a.length||t?d`<label class="field">
            <span class="flabel">${f("mic","lbl-ic")}Fala para texto</span>
            <select class="select" aria-label="Fala para texto" @change=${c=>this._chooseVoice(c.target.value)}>
              <option value="" ?selected=${!t}>Automático${e&&e.auto?`: ${e.auto.name}`:""}</option>
              ${a.map(c=>d`<option value=${c.id} ?selected=${c.id===t}>${c.name}</option>`)}
              ${t&&!a.some(c=>c.id===t)?d`<option value=${t} selected>${t} (não encontrado)</option>`:b}
            </select>
          </label>`:b}
      <div class="ai-actions"><button class="btn outline" ?disabled=${o} @click=${l}>${f("rotate-ccw")}Verificar de novo</button></div>
      ${e&&!e.ready?d`<div class="steps-box">
            <b>Como configurar</b>
            <ol class="steps">
              <li>Com o <a class="site" href="https://www.nabucasa.com/" target="_blank" rel="noopener noreferrer">Home Assistant Cloud</a>, a fala para texto já vem pronta.</li>
              <li>Sem ele, instale o app Whisper e aceite a integração que o Home Assistant oferecer. Ele é de graça e roda em casa.</li>
              <li>Volte aqui, toque em Verificar de novo e escolha o motor na lista.</li>
            </ol>
          </div>`:b}
    </div>`}async _loadUsage(){if(this.api.usage){try{this._usage=await this.api.usage()}catch{this._usage=null}this.requestUpdate()}}_renderUsage(){let e=this._ai||{};return or({u:this._usage,day:this._usageDay,onDay:t=>(this._usageDay=t,this.requestUpdate()),head:this._secHead("chart-column","Uso da IA","Quantas vezes o app usou a IA, dia a dia."),app:"MemorIA",using:[e.using&&e.using.id,e.photos&&e.photos.id],names:Object.fromEntries((e.entities||[]).map(t=>[t.id,t.name])),kinds:sr})}async _refreshAi(e=!0){if(!(!e&&Date.now()-this._aiAt<6e4)){this._aiChecking=!0,this.requestUpdate();try{this._ai=await this.api.aiStatus()}catch(t){this._ai={...this._ai,ready:!1,images:!1,reason:t.message}}this._aiAt=Date.now(),this._aiChecking=!1,this.requestUpdate()}}async _chooseAi(e,t="ai_entity"){await this._saveSettings({app:{[t]:e}}),await this._refreshAi(),this._showToast("IA do app atualizada")}_openAiSettings(){this._closeSheet(),this._go("/config",this._view().name!=="now").then(()=>this.updateComplete.then(()=>{let e=this.renderRoot.querySelector("#leitura-ia");e&&e.scrollIntoView({block:"start",behavior:"smooth"})}))}async _loadBackups(){try{this._backups=await this.api.backups()}catch(e){this._backups={available:!1,error:e.message,backups:[]}}this.requestUpdate()}async _createBackup(){this._busy="backup",this.requestUpdate();try{let e=await this.api.createBackup();this._showToast("Backup criado"),this._haptic("success"),await this._loadBackups()}catch(e){this._showToast(`N\xE3o consegui criar o backup. ${e.message}`)}this._busy=null,this.requestUpdate()}_export(e,t){this.api.exportUrl(e)||(t.preventDefault(),this._showToast("Na pr\xE9via os arquivos n\xE3o s\xE3o baixados."))}_pickImport(){let e=this.renderRoot.querySelector("#mm-import");e&&(e.value="",e.click())}_onImportFile(e){let t=e.target.files&&e.target.files[0];e.target.value="",t&&this._openConfirm({title:"Importar arquivo?",text:`Os blocos e folhas de agora s\xE3o trocados pelos de \u201C${ye(t.name,40)}\u201D. Antes, o app guarda uma c\xF3pia do que existe hoje em Vers\xF5es anteriores.`,label:"Importar",run:async()=>{this._closeSheet();try{let a=await this.api.importFile(t);this._haptic("success"),this._showToast(`Importado: ${le(a.blocks,"bloco","blocos")} e ${le(a.pages,"folha","folhas")}`)}catch(a){this._showToast(`N\xE3o consegui importar. ${a.message}`)}}})}_confirmRestoreBackup(e){this._openConfirm({title:"Restaurar este backup?",text:`Os blocos e folhas de agora s\xE3o trocados pelos do backup de ${this._dateTime(e.date)}. Antes, o app guarda uma c\xF3pia do que existe hoje.`,label:"Restaurar",run:async()=>{this._closeSheet();try{let t=await this.api.restoreBackup(e.name);this._showToast(`Backup restaurado: ${le(t.pages,"folha","folhas")}`)}catch(t){this._showToast(t.message)}}})}async _openVersions(){this._openSheet("versions",{list:null,error:null});try{let e=await this.api.versions();this._sheet==="versions"&&this._setForm({list:e})}catch(e){this._sheet==="versions"&&this._setForm({error:e.message})}}_confirmRestoreVersion(e){this._openConfirm({title:"Restaurar esta vers\xE3o?",text:`Os blocos e folhas de agora s\xE3o trocados pelos de ${this._dateTime(e.when)}. Antes, o app guarda uma c\xF3pia do que existe hoje.`,label:"Restaurar",run:async()=>{this._closeSheet();try{await this.api.restoreVersion(e.name),this._showToast("Vers\xE3o restaurada")}catch(t){this._showToast(t.message)}}})}_confirmErase(){let e=this._data;this._openConfirm({title:"Apagar tudo?",text:`Saem ${le(e.blocks.length,"bloco","blocos")} e ${le(e.pages.length,"folha","folhas")}.`,label:"Apagar tudo",danger:!0,run:async()=>{this._closeSheet();try{await this.api.eraseAll(),this._showToast("Tudo apagado. Uma c\xF3pia ficou em Vers\xF5es anteriores.")}catch(t){this._showToast(t.message)}}})}_dateTime(e){let t=new Date(e),a=o=>String(o).padStart(2,"0");return`${a(t.getDate())}/${a(t.getMonth()+1)}/${t.getFullYear()} \xE0s ${a(t.getHours())}:${a(t.getMinutes())}`}_openBlockSheet(e,t={}){let a=e||null;this._openSheet("block",{id:a?a.id:null,name:a?a.name:t.name||"",color:a?a.color:xo(this._data.blocks,tt.map(o=>o.id),"lilas"),paper:a?a.paper:"pautado",periods:a?[...a.periods||[]]:[],times:a?[...a.times||[]]:[],dur:a&&a.dur||0,category:a?a.category||"":this._shelfCat()&&this._shelfCat()!=="sem"?this._shelfCat():"",newCat:null,owner:a?a.owner||"":this._novoDono(),archived:!!(a&&a.archived),nbAuto:!!(a&&a.nb_auto),nb:!!a&&(a.nb===!0||a.nb_auto===!0),rooms:a?[...a.rooms||[]]:[],equips:a?[...a.equips||[]]:[...t.equips||[]],eqQ:"",eqAdding:!1}),this._loadPeople(),a||this.updateComplete.then(()=>{let o=this.renderRoot.querySelector(".sheet input[type=text]");o&&o.focus()})}async _loadPeople(){if(this.api.people)try{let e=await this.api.people();Array.isArray(e.people)&&(this._people=e.people),Array.isArray(e.pessoas)&&(this._pessoas=e.pessoas),(e.person||"")!==this._me()&&(this._user={...this._user,person:e.person||""},this._cache={...this._cache,data:null},this._view().name==="now"&&!this._sheet&&this._enterView()),this.requestUpdate()}catch{}}async _saveBlockSheet(e={},t=!1){let a=this._form;if(a.busy)return;a.id&&!("archived"in e)&&!!a.archived!=!!(this._block(a.id)||{}).archived&&(e={...e,archived:!!a.archived});let o=this._block(a.id),r=!!o&&(o.nb===!0||o.nb_auto===!0),s=!!a.id&&!!a.nb&&!r;a.id&&!!a.nb!==r&&(e={...e,nb:!!a.nb}),a.id&&a.nb&&!!a.nbAuto!=!!(this._block(a.id)||{}).nb_auto&&(e={...e,nb_auto:!!a.nbAuto});let n={name:(a.name||"").trim()||"Novo bloco",color:a.color,paper:a.paper,periods:a.periods,times:a.times,dur:(a.periods.length||a.times.length)&&a.dur||0,category:a.category||"",owner:jt(a.owner||""),...this._roomsOn()&&this._invRooms().length?{rooms:a.rooms||[]}:{},...this._equipsOn()&&this._invItems().length?{equips:a.equips||[]}:{},...e};a.id&&(n.id=a.id),this._setForm({busy:!0});try{if(a.newCat!=null&&a.newCat.trim()){let h=a.newCat.trim(),u=this._cats().find(_=>Se(_.name).trim()===Se(h)),v=u&&!u.inactive?u:u?await this.api.saveCategory({id:u.id,inactive:!1}):await this.api.saveCategory({name:h,color:this._cats().some(_=>_.color===a.color)?this._freeCatColor():a.color});v!==u&&this._putCategory(v),n.category=v.id,this._setForm({category:v.id,newCat:null})}let l=await this.api.saveBlock(n);if(t&&!a.id){this._onEvent({kind:"block",block:l}),this._openBlockSheet(null),this._form={...this._form,category:n.category,owner:a.owner||"",paper:a.paper},this._abriuOutro(l.name);return}let c=this._janelaEst,p=!a.id&&!!this.janela&&!!c&&c.depois==="folha";p?c.trocando=!0:this._janelaSalvou(l.name),await this._closeSheet(),this._onEvent({kind:"block",block:l}),this._haptic("success"),"archived"in e?this._afterArchive(l,!!e.archived):a.id?this._showToast("Bloco salvo"):p?(c.depois=null,await this._openNew("pick",l.id),c.trocando=!1):this.janela||this._openPage(l.id,"new"),s&&await this._nbMandar(l.id)}catch(l){this._sheet==="block"&&this._setForm({busy:!1}),this._showToast(`N\xE3o consegui salvar o bloco: ${l.message}`)}}_afterArchive(e,t){if(!t)return this._showToast("Bloco de volta aos blocos");let a=this._view();a.name==="block"&&a.id===e.id&&this._go("/blocos",!0),this._showToast("Bloco arquivado",{label:"Desfazer",run:()=>this._setArchived(e,!1)})}async _setArchived(e,t){try{let a=await this.api.saveBlock({id:e.id,archived:t});this._onEvent({kind:"block",block:a}),this._haptic("success"),this._afterArchive(a,t)}catch(a){this._showToast(`N\xE3o consegui ${t?"arquivar":"desarquivar"}: ${a.message}`)}}_confirmDeleteBlock(){let e=this._form,t=this._block(e.id);if(!t)return;let a=this._pagesOf(t.id).length;this._openConfirm({title:`Apagar \u201C${ye(t.name,24)}\u201D?`,text:a?`As ${le(a,"folha","folhas")} deste bloco tamb\xE9m ser\xE3o apagadas. N\xE3o d\xE1 para desfazer.`:"Este bloco est\xE1 vazio.",label:"Apagar bloco",danger:!0,run:async()=>{this._closeSheet();try{await this.api.deleteBlock(t.id),this._onEvent({kind:"block_deleted",id:t.id}),this._showToast("Bloco apagado")}catch(o){this._showToast(`N\xE3o consegui apagar: ${o.message}`)}}})}_freeCatColor(){return xo(this._cats(),tt.map(e=>e.id),"grafite")}_openCategorySheet(e){this._openSheet("category",{id:e?e.id:null,name:e?e.name:"",color:e?e.color:this._freeCatColor(),inactive:!!(e&&e.inactive)}),e||this.updateComplete.then(()=>{let t=this.renderRoot.querySelector(".sheet input[type=text]");t&&t.focus()})}_putCategory(e){this._onEvent({kind:"category",category:e})}async _saveCategorySheet(e=!1){let t=this._form,a=(t.name||"").trim();if(!t.busy){if(!a)return this._recusar("name");this._setForm({busy:!0});try{let o=await this.api.saveCategory({...t.id?{id:t.id,inactive:!!t.inactive}:{},name:a,color:t.color});if(this._putCategory(o),e&&!t.id){this._openCategorySheet(null),this._abriuOutro(o.name);return}this._janelaSalvou(o.name),this._closeSheet(),this._haptic("success"),this._showToast(t.id?"Categoria salva":"Categoria criada")}catch(o){this._sheet==="category"&&this._setForm({busy:!1}),this._showToast(o.message)}}}_confirmDeleteCategory(){let e=this._cat(this._form.id);if(!e)return;let t=this._data.blocks.filter(a=>a.category===e.id).length;this._openConfirm({title:t?`Inativar \u201C${ye(e.name,24)}\u201D?`:`Apagar \u201C${ye(e.name,24)}\u201D?`,...t?{icon:"eye-off"}:{},text:t?`Est\xE1 em ${t===1?"1 bloco":`${t} blocos`}: vai para Inativas e sai da escolha dos blocos novos. Os blocos continuam na categoria.`:"Nenhum bloco usa esta categoria.",label:t?"Inativar":"Apagar categoria",danger:!t,run:async()=>{this._closeSheet();try{let a=await this.api.deleteCategory(e.id);if(a&&a.inativa)return this._putCategory(a.category),this._showToast("Categoria inativa");this._onEvent({kind:"category_deleted",id:e.id}),se.get(Xt,"")===e.id&&se.set(Xt,""),this._showToast("Categoria apagada")}catch(a){this._showToast(`N\xE3o consegui apagar: ${a.message}`)}}})}async _saveSettings(e){let t={periods:this._data.periods,app:this._data.app},a={...this._data.app,...e.app||{}},o={...this._data.periods,...e.periods||{}};this._data={...this._data,app:a,periods:o};try{let r=await this.api.saveSettings(e);this._data={...this._data,...r}}catch(r){this._data={...this._data,...t},this._showToast(`N\xE3o consegui salvar: ${r.message}`)}this._tick()}_whenParts(e,t=!0){let a=Ne(this._data),o=[];for(let r of e.periods||[]){let s=Qt(r);s&&o.push({icon:s.icon,label:s.label,time:a[r]})}for(let r of e.times||[])o.push({icon:"clock",label:r,time:r});if(t){let r=this._pagesOf(e.id).filter(s=>(s.times||[]).length).length;r&&o.push({icon:"pin",label:le(r,"trecho","trechos")})}return o}async _openPageMenu(e=null){let t=this._pad;e&&t&&t.page!==e&&(this._rollOpen(t.block,e),await this.updateComplete);let a=this._pad,o=a&&a.page!=="new"?this._page(a.page):null;o&&this._openSheet("pagemenu",{page:o.id,times:[...o.times||[]],dur:o.dur||0,block:o.block})}async _savePageMenu(){let e=this._form,t=e&&this._page(e.page);if(!t)return this._closeSheet();let a=[...new Set((e.times||[]).map(We).filter(Boolean))].sort(),o={};if(a.join()!==(t.times||[]).toSorted().join()&&(o.times=a),(e.dur||0)!==(t.dur||0)&&(o.dur=a.length&&e.dur||0),Object.keys(o).length&&(await this._savePageMeta(t.id,o),this._tick()),e.block&&e.block!==t.block)return this._movePage(t.id,e.block);this._closeSheet(),this._showToast("Folha salva")}async _setPageDur(e,t){await this._savePageMeta(e,{dur:t}),this._tick()}_durPick(e,t){let a=e&&!po.includes(e),o=n=>n.closest(".dur-pick").querySelectorAll("select.tp-box"),r=n=>{let[l,c]=o(n.currentTarget);l.value="",c.value="",this._dpHour="",window.__selectSheet&&window.__selectSheet.open&&window.__selectSheet.open(l)},s=Number(this._dpHour||0);return d`<div class="field">
      <span class="flabel" id="dur-l">${f("hourglass","lbl-ic")}Fica no Agora</span>
      <div class="chip-row grid dur-pick" role="radiogroup" aria-labelledby="dur-l">
        ${po.map(n=>d`<button class="pick ${e===n?"on":""}" role="radio" aria-checked=${e===n?"true":"false"} @click=${()=>t(n)}>${f(n?"hourglass":"arrow-right-left")}<span>${n?fa(n):"At\xE9 o pr\xF3ximo"}</span></button>`)}
        <button class="pick ${a?"on":""}" role="radio" aria-checked=${a?"true":"false"} @click=${r}>${f(a?"hourglass":"plus")}<span>${a?fa(e):"Outro tempo"}</span></button>
        <select class="tp-box" tabindex="-1" aria-label="Horas" @change=${n=>{this._dpHour=n.target.value,this.requestUpdate();let l=o(n.target)[1];this.updateComplete.then(()=>window.__selectSheet&&window.__selectSheet.open(l))}}><option value="" hidden selected></option>${Array.from({length:25},(n,l)=>d`<option value=${l}>${l} h</option>`)}</select>
        <select class="tp-box" tabindex="-1" aria-label="Minutos" @change=${n=>{let l=Number(this._dpHour||0)*60+Number(n.target.value||0),[c,p]=o(n.target);c.value="",p.value="",l>=5&&l<=1440&&t(l)}}><option value="" hidden selected></option>${(s===24?[0]:Array.from({length:12},(n,l)=>l*5)).filter(n=>s||n).map(n=>d`<option value=${n}>${fa(s*60+n)}</option>`)}</select>
      </div>
    </div>`}async _setPageTimes(e,t){let a=[...new Set(t.map(We).filter(Boolean))].sort();await this._savePageMeta(e,{times:a}),this._tick()}async _movePage(e,t){let a=this._page(e),o=this._block(t);if(!a||!o||a.block===t)return;let r=a.block,s=this._pagesOf(r),n=s.indexOf(a),l=s[n-1]||s[n+1];this._closeSheet();let c=this._pad&&this._pad.page===e;if(c&&(this._pad={block:r,page:l?l.id:"new"}),!await this._savePageMeta(e,{block:t})){c&&(this._pad={block:r,page:e});return}this._showToast(`Folha movida para ${ye(o.name,22)}`,{label:"Ver",run:()=>this._openPage(t,e)})}_confirmDeletePage(e){let t=this._page(e);t&&this._openConfirm({title:"Apagar esta folha?",text:t.text.trim()?`\u201C${ye(Ie(Oe(t.text)),60)}\u201D ser\xE1 apagada.`:"A folha em branco ser\xE1 apagada.",label:"Apagar folha",danger:!0,run:()=>{this._closeSheet();let a={...t};this._deletePage(e),this._haptic("medium"),this._showToast("Folha apagada",{label:"Desfazer",run:()=>{this._dropped.delete(a.id),this._putPage(a),this._base.delete(a.id),this._queueSave(a.id,0),this._setPad({block:a.block,page:a.id})}})}})}_openLinkSheet(e){this._openSubSheet("link",{page:e,url:"",name:"",error:""}),this.updateComplete.then(()=>{let t=this.renderRoot.querySelector('.sheet textarea[aria-label="Link"]');t&&t.focus()})}_renderLinkSheet(){let e=this._form;return d`
      ${this._sheetHead("Adicionar link")}
      <label class="field">
        <span class="flabel">${f("link","lbl-ic")}Link</span>
        <textarea class="grow" rows="1" inputmode="url" autocomplete="off" autocapitalize="off" spellcheck="false" .value=${e.url} placeholder="https://…" aria-label="Link" @input=${t=>this._setForm({url:t.target.value,error:""})} @keydown=${t=>je(t)&&(t.preventDefault(),this._addLink())}></textarea>
        ${e.error?d`<span class="field-error">${e.error}</span>`:b}
      </label>
      <label class="field">
        <span class="flabel">${f("pencil","lbl-ic")}Nome</span>
        <textarea class="grow" rows="1" maxlength="120" .value=${e.name} placeholder="Ex.: Receita do bolo" aria-label="Nome do link" @input=${t=>this._setForm({name:t.target.value})} @keydown=${t=>je(t)&&(t.preventDefault(),this._addLink())}></textarea>
      </label>
      <div class="sheet-actions">
        <button class="btn outline outro" ?disabled=${!(e.url||"").trim()} @click=${()=>this._addLink(!0)}>${f("plus")}Adicionar e abrir outro</button>
        <button class="btn primary" ?disabled=${!(e.url||"").trim()} @click=${()=>this._addLink()}>${f("plus")}Adicionar</button>
      </div>
    `}async _addLink(e=!1){let t=this._form,a=this._page(t.page);if(!a)return this._closeSheet();let o=Ui(t.url);if(!o){this._setForm({error:"Esse link n\xE3o abre. Use um endere\xE7o como https://site.com.br"});return}if(this._putPage({...a,text:Yi(a.text,o,t.name)}),this._queueSave(a.id,0),e)return this._setForm({url:"",name:"",error:""}),this._abriuOutro("");this._closeSheet(),this._haptic("success"),this._showToast("Link adicionado")}async _copyPage(e){let t=this._page(e);if(t){try{await navigator.clipboard.writeText(t.text),this._showToast("Texto copiado")}catch{this._showToast("N\xE3o consegui copiar")}this._closeSheet()}}_defaultTarget(){let e=this._pad,t=e&&this._block(e.block);if(t&&!t.archived)return t.id;let a=this._blocks().find(o=>this._mine(o))||this._blocks()[0];return a?a.id:null}_addHere(e){return e.name==="shelf"?this._openBlockSheet(null):e.name==="categorias"?this._openCategorySheet(null):this._openNew()}_addLabel(e){return e.name==="shelf"?"Novo bloco":e.name==="categorias"?"Nova categoria":"Adicionar"}_addRotulo(e){let t=this._addLabel(e);return t==="Adicionar"?t:`Adicionar: ${t.toLowerCase()}`}async _openNew(e="pick",t=null){let a=(t&&this._block(t)?t:null)||this._defaultTarget();if(!a){this._openBlockSheet(null);return}this._releaseImages(),this._importToken=0;let o=this._openSheet("new",{target:a,step:e==="text"?"text":e==="voice"?"voice":"pick",text:"",images:[],result:"",provider:null,error:null,note:null});return e==="voice"&&this.updateComplete.then(()=>this._startVoice()),e==="photos"&&this._pickFiles("photos"),e==="scan"&&this._openCamera(),e==="text"&&this._focusSheetText(),o}_write(){if(this.janela){this._passoEntra(),this._setForm({step:"escrever",result:"",error:null,note:null});return}let e=this._form.target;this._closeSheet(),this._openPage(e,"new")}_focusSheetText(){this.updateComplete.then(()=>{let e=this.renderRoot.querySelector(".sheet textarea");e&&e.focus()})}_pickFiles(e){let t=this.renderRoot.querySelector(e==="scan"?"#mm-scan":"#mm-photos");t&&(t.value="",t.click())}_releaseImages(){let e=this._form;if(e&&e.images)for(let t of e.images)t.url&&URL.revokeObjectURL(t.url)}_isHaAndroid(){return/Home Assistant\//.test(navigator.userAgent)&&/Android/.test(navigator.userAgent)}async _onFiles(e){let t=s=>s.type==="application/pdf"||/\.pdf$/i.test(s.name||""),a=[...e.target.files||[]].filter(s=>!s.type||s.type.startsWith("image/")||t(s)).slice(0,6);if(e.target.value="",a.some(t)&&(a=[a.find(t)]),!a.length)return this._sobraSai();this._sheet!=="new"&&await this._openNew("pick");let o=this._form.step==="review";this._setForm({step:"loading",error:null,loadingText:"Preparando as fotos\u2026",prevStep:o?"review":"pick"});let r=[];for(let s of a)if(t(s)){let{files:n}=await Ia([s]);n[0]&&r.push({mime:"application/pdf",data:n[0].data,url:"",pdf:!0,nome:n[0].nome})}else r.push(await Eo(s));this._readImages(r,o)}_readImages(e,t){if(this._sheet!=="new"||!e.length)return;t||this._passoEntra();let a=t?[...this._form.images||[],...e]:(this._releaseImages(),e);this._setForm({step:"loading",images:a,prevStep:t?"review":"pick",loadingText:e.some(o=>o.pdf)?"Lendo o PDF com IA\u2026":e.length>1?`Lendo ${e.length} fotos com IA\u2026`:"Lendo a foto com IA\u2026"}),this._runExtract({images:e,appending:t})}async _runExtract({text:e,images:t,appending:a=!1}){let o=this._importToken=Date.now(),r=()=>o===this._importToken&&this._sheet==="new",s=a?(this._form.result||"").trim():"";try{let n=await this.api.extract({text:e,images:t?t.map(({data:c,mime:p})=>({data:c,mime:p})):void 0});if(!r())return;let l=(n.text||"").trim();if(!l){let c=e?"A IA n\xE3o devolveu nada para essa mensagem.":"N\xE3o consegui ler essa foto. Tente mais de perto e com boa luz.";a?this._setForm({step:"review",note:c}):this._setForm({step:e?"text":"pick",error:c});return}this._haptic("success"),this._setForm({step:"review",result:s?`${s}

${l}`:l,provider:n.provider||null,note:null,error:null})}catch(n){if(!r())return;if(e){this._setForm({step:"review",result:e.trim(),provider:"local",note:"A IA n\xE3o respondeu, ent\xE3o mantive o texto como veio."});return}a?this._setForm({step:"review",note:n.message||"Algo deu errado"}):this._setForm({step:"pick",error:n.message||"Algo deu errado"})}}_readText(e){let t=(this._form.text||"").trim();if(!t){this._focusSheetText();return}if(e&&this._aiEff().ready){this._setForm({step:"loading",error:null,note:null,prevStep:this._form.heard?"voice":"text",loadingText:"Organizando com IA\u2026"}),this._runExtract({text:t});return}this._createFromText(t)}async _pasteClipboard(){try{let e=await navigator.clipboard.readText();if(!e)throw new Error("empty");this._setForm({text:e,error:null})}catch{this._focusSheetText(),this._showToast("Toque e segure no campo para colar")}}_createFromText(e,t=!1){let a=this._form.target;if(!this._block(a)||!e.trim())return;if(this.janela)return this._janelaCriarFolha(a,e,t);let o=Date.now(),r={id:ut(),block:a,text:e.trim(),times:[],created:o,updated:o};if(this._putPage(r),this._queueSave(r.id,0),t)return this._outroFolha(r.text);this._haptic("success"),this._closeSheet(),this._openPage(a,r.id),this._showToast("Folha criada")}async _openCamera(e={}){let t=navigator.mediaDevices,a=!!e.chat;if(!t||!t.getUserMedia){if(a)return this._chatAttach("fotos");this._pickFiles("scan");return}let o=!a&&!!(this._form&&this._form.step==="review");this._cam={status:"starting",shots:[],torch:!1,torchOk:!1,appending:o,chat:a,flash:0};try{history.pushState({...history.state||{},rvCam:!0},"")}catch{}try{let r=await t.getUserMedia({audio:!1,video:{facingMode:{ideal:"environment"},width:{ideal:1920},height:{ideal:1440}}});if(!this._cam){r.getTracks().forEach(c=>c.stop());return}this._stream=r;let s=r.getVideoTracks()[0],n=s&&s.getCapabilities?s.getCapabilities():{};this._cam={...this._cam,status:"live",torchOk:!!n.torch},await this.updateComplete;let l=this.renderRoot.querySelector(".cam video");l&&(l.srcObject=r,l.play().catch(()=>{}))}catch(r){if(!this._cam)return;let s=r&&(r.name==="NotAllowedError"||r.name==="SecurityError");this._cam={...this._cam,status:"error",error:s?"Sem permiss\xE3o para usar a c\xE2mera. Libere a c\xE2mera para o app do Home Assistant nas configura\xE7\xF5es do celular, ou escolha uma foto.":"N\xE3o consegui abrir a c\xE2mera. Voc\xEA pode escolher uma foto da galeria."}}}_stopStream(){this._stream&&this._stream.getTracks().forEach(e=>e.stop()),this._stream=null}_closeCamera(e=!1){if(!this._cam)return;this._stopStream();let t=this._cam.shots||[];if(!this._cam.used)for(let a of t)URL.revokeObjectURL(a.url);this._cam=null,e||this._popEntry("rvCam")}async _toggleTorch(){let e=this._stream&&this._stream.getVideoTracks()[0];if(!e)return;let t=!this._cam.torch;try{await e.applyConstraints({advanced:[{torch:t}]}),this._cam={...this._cam,torch:t}}catch{this._cam={...this._cam,torchOk:!1}}}async _shoot(){let e=this.renderRoot.querySelector(".cam video");if(!e||!e.videoWidth||!this._cam||this._cam.shots.length>=6)return;let t=1800,a=Math.min(1,t/Math.max(e.videoWidth,e.videoHeight)),o=document.createElement("canvas");o.width=Math.round(e.videoWidth*a),o.height=Math.round(e.videoHeight*a),o.getContext("2d").drawImage(e,0,0,o.width,o.height);let r=await new Promise(n=>o.toBlob(n,"image/jpeg",.86));if(!r||!this._cam)return;let s=await Eo(r,t);this._haptic("light"),this._cam={...this._cam,shots:[...this._cam.shots,s],flash:Date.now()}}async _useShots(){if(!this._cam||!this._cam.shots.length)return;let e=this._cam.shots,t=this._cam.appending,a=this._cam.chat;if(this._cam={...this._cam,used:!0},!a&&!t&&this._sheet==="new"&&history.state&&history.state.rvCam&&!history.state.rvStep)return this._closeCamera(!0),this._passoEntra(!0),this._readImages(e,!1);if(this._closeCamera(),this._popping&&await this._popping,a)return this._chatAddShots(e);this._sheet!=="new"&&await this._openNew("pick"),this._readImages(e,t&&this._form.step==="review")}_cameraFallback(){let e=this._cam&&this._cam.appending;if(this._cam&&this._cam.chat)return this._closeCamera(),this._chatAttach("fotos");if(!e&&this._sheet==="new"&&history.state&&history.state.rvCam&&!history.state.rvStep){this._closeCamera(!0);try{history.replaceState({...history.state,rvCam:!1},""),this._sobra=!0}catch{}return this._pickFiles("scan")}this._closeCamera(),e&&this._form&&this._setForm({step:"review"}),this._pickFiles("scan")}render(){if(!this._ready)return d`<div class="root"><div class="app"><main><div class="boot-msg">${this._bootError?d`${f("circle-alert")}<span>Não consegui abrir o MemorIA: ${this._bootError}. Tentando de novo…</span>`:d`<span class="spin">${f("loader-circle")}</span><span>Abrindo o caderno…</span>`}</div></main></div></div>`;let e=this._view(),t=this._accent(),a=this._dark,o=this._accent(),r=`--rv-accent:${t.fill};--rv-accent-ink:${a?t.fill:t.ink};--rv-accent-soft:${So(t.fill,a?.18:.14)};--rv-accent-ink-light:${t.ink};--mm-cor-app:${o.fill};`;if(this.janela)return d`<div class="root" style=${r}>
        ${this._renderSheet()} ${this._renderToast()} ${this._renderCamera()}
        <input id="mm-photos" class="sr" type="file" accept="image/*,application/pdf" ?multiple=${!this._isHaAndroid()} tabindex="-1" aria-hidden="true" @change=${n=>this._onFiles(n)} @cancel=${()=>this._sobraSai()} />
        <input id="mm-scan" class="sr" type="file" accept="image/*" capture="environment" tabindex="-1" aria-hidden="true" @change=${n=>this._onFiles(n)} @cancel=${()=>this._sobraSai()} />
      </div>`;let s;return e.name==="block"?s=this._renderBlock(e.id):e.name==="shelf"?s=this._renderShelf():e.name==="search"?s=this._renderSearch():e.name==="more"?s=this._renderMore():e.name==="config"?s=this._renderConfig():e.name==="categorias"?s=this._renderCategories():e.name==="graficos"?s=ns(this,f):e.name==="relatorio"?s=this._renderReport():e.name==="sobre"?s=this._renderAbout():s=this._dadosNaoAbriu()?d`<section class="page">${this._renderHead("Agora",null)}</section>`:this._renderNow(),d`
      <div class="root" style=${r}>
        <div class="app">
          ${!this.env||this.env.topbar?d`<header class="topbar"><div class="title">Memor<b>IA</b></div></header>`:b}
          ${this._semConexao()?d`<div class="offline" role="status">${f("wifi-off")}<span>Sem conexão com ${this._semConexao()}. Reconectando…</span></div>`:this._dadosFaixa()}
          ${this._renderSide(e)}
          <main @touchstart=${n=>this._onSwipeStart(n)} @touchend=${n=>this._onSwipeEnd(n)}>${s}</main>
          ${""}
          ${this._fullOn()?d`<button class="mic-top full-sair" @click=${()=>this._setFull(!1)} aria-label="Sair da tela cheia" title="Sair da tela cheia (Esc)">${f("minimize")}<span class="top-lbl">Sair da tela cheia</span></button>`:b}
          ${this._editing!=null?this._renderWriteBar():this._renderNav(e)}
        </div>
        ${this._renderSheet()} ${this._renderToast()} ${this._renderCamera()}
        <input id="mm-photos" class="sr" type="file" accept="image/*,application/pdf" ?multiple=${!this._isHaAndroid()} tabindex="-1" aria-hidden="true" @change=${n=>this._onFiles(n)} @cancel=${()=>this._sobraSai()} />
        <input id="mm-scan" class="sr" type="file" accept="image/*" capture="environment" tabindex="-1" aria-hidden="true" @change=${n=>this._onFiles(n)} @cancel=${()=>this._sobraSai()} />
        <input id="mm-import" class="sr" type="file" accept=".zip,.json,application/zip,application/x-zip-compressed,application/json" tabindex="-1" aria-hidden="true" @change=${n=>this._onImportFile(n)} />
      </div>
    `}_marca(e){return d`<button type="button" class="${e} marca" tabindex="-1" aria-label="Ir para o Agora" title="Agora" @click=${()=>this._goTab("")}>${dr()}Memor<span>IA</span></button>`}_renderSide(e){let t=this._shelfWho(),a=this._blocks().filter(c=>this._ofWho(c,t)),o=Se((this._sideQ||"").trim()),r=o?a.filter(c=>Se(c.name).includes(o)||this._pagesOf(c.id).some(p=>Se(Oe(p.text)).includes(o))):a,s=e.name==="block"&&a.some(c=>c.id===e.id),n=e.name==="block"?s?"":"shelf":e.name==="graficos"?"graficos":e.name==="relatorio"?"relatorio":Kt.includes(e.name)?"more":e.name,l=(c,p,h,u,v=0)=>d`<button class="side-link" data-caminho=${p||"/"} aria-current=${n===c?"page":"false"} aria-label=${v?this._nowLabel(v):b} @click=${()=>this._goTab(p)}>${f(u)}<span>${h}</span>${v?d`<span class="side-badge">${v>99?"99+":v}</span>`:b}</button>`;return d`<aside class="side" aria-label="Navegação">
      ${this._marca("side-brand")}
      <div class="side-nav">
        ${l("now","","Agora","clock-3",this._openNow())} ${l("search","/buscar","Folhas","file-text")}
        ${l("shelf","/blocos","Blocos","library")}
        ${l("graficos","/graficos","Gr\xE1ficos","chart-column")}
        ${l("relatorio","/relatorio","Relat\xF3rio","clipboard-list")}
        ${l("more","/mais","Mais","ellipsis")}
      </div>
      ${a.length?d`<div class="side-h"><span>Blocos</span><small>${a.length}</small></div>
            ${b}
            <label class="side-busca">${f("search")}<input type="search" placeholder="Procurar" aria-label="Procurar nos blocos" .value=${this._sideQ||""} @input=${c=>this._sideQ=c.target.value} /></label>
            <div class="side-lists" data-resultados>
              ${r.length?b:d`<p class="side-vazio">${Po}</p>`}
              ${Qe(r,c=>c.id,c=>d`<button class="side-list" data-resultado data-caminho=${`/bloco/${c.id}`} aria-current=${e.name==="block"&&e.id===c.id?"page":"false"} style=${this._cv(c)} @click=${()=>this._sideOpen(c.id)}>
                  <span class="side-tile">${f("notebook")}</span><span class="sl-name">${c.name}</span><span class="sl-num">${this._pagesOf(c.id).length||""}</span>
                </button>`)}
            </div>`:b}
      <div class="side-foot">MemorIA${this._version?` ${this._version}`:""}</div>
    </aside>`}_olharHaPath(){if(window.parent===window)return;let e=null;window.addEventListener("message",t=>{if(t.source!==window.parent||t.origin&&t.origin!==location.origin||!t.data||t.data.type!=="home-assistant/properties")return;let a=String(t.data.route&&t.data.route.path||"").replace(/\/+$/,"");if(a===e||(e=a,!a))return;let o=/^\/bloco\/([a-z0-9]+)$/i.exec(a);if(o)return this._sideOpen(o[1]);let r=/^\/novo\/([a-z_]{1,20})$/.exec(a);if(r)return this._abrirNovo(r[1]);let s=a==="/agora"?"":/^\/(blocos|buscar|mais|categorias|graficos|relatorio|sobre|config(\/(integracoes|dados|aparencia|opcoes))?)$/.test(a)?a:null;s!==null&&s!==this._path&&this._go(s)});try{window.parent.postMessage({type:"home-assistant/subscribe-properties"},"*")}catch{}}_abridorDe(e){switch(e){case"folha":return this.janela&&this.janela.equipamento?()=>this._folhaDoEquip(this.janela.equipamento,this.janela.nome):()=>this._openNew();case"bloco":return()=>this._openBlockSheet(null);case"categoria":return this._catsOn()?()=>this._openCategorySheet(null):null;default:return null}}_folhaDoEquip(e,t=""){let a=(this._data.blocks||[]).filter(s=>!s.archived&&(s.equips||[]).includes(e)),o=s=>Math.max(0,...this._data.pages.filter(n=>n.block===s.id).map(n=>n.updated||n.created||0)),r=a.sort((s,n)=>o(n)-o(s))[0];return r?this._openNew("pick",r.id):(this._janelaEst&&(this._janelaEst.depois="folha"),this._openBlockSheet(null,{name:t,equips:[e]}))}_abrirNovo(e){if(!this._ready){this._novoDepois=e;return}let t=this._abridorDe(e);t&&(this._closeSheet(),t())}async _janelaAbrir(){this._janelaEst||(this._janelaEst={tipo:this.janela.tipo,aberta:!1,fim:!1});let e=this._janelaEst;if(e.aberta||e.fim)return;let t=this._abridorDe(e.tipo);if(!t)return this._janelaFim({novo:"fechou",tipo:e.tipo,erro:"tipo"});e.aberta=!0,await t(),await this.updateComplete,e.fim||Ba({novo:"pronto",tipo:e.tipo})}_janelaFim(e){let t=this._janelaEst||(this._janelaEst={tipo:this.janela.tipo,aberta:!1,fim:!1});t.fim||(t.fim=!0,Ba(e),this.requestUpdate())}_janelaAdicionou(e){this.janela&&Ba({novo:"adicionado",tipo:this.janela.tipo,...e?{nome:String(e).slice(0,80)}:{}})}_abriuOutro(e){this._haptic("success"),this._janelaAdicionou(e),this._guardaAbriu(),this.updateComplete.then(()=>{let t=this.renderRoot&&this.renderRoot.querySelector(".sheet");t&&(t.scrollTop=0)}),this._showToast("Adicionado. Pode adicionar o pr\xF3ximo.")}_janelaSalvou(e){this.janela&&this._janelaFim({novo:"salvo",tipo:this.janela.tipo,...e?{nome:String(e).slice(0,80)}:{}})}_outroFolha(e){let t=this._form.step==="escrever";this._releaseImages(),this._importToken=0;let a={text:"",images:[],result:"",provider:null,heard:null,error:null,note:null,busy:!1};!t&&history.state&&history.state.rvStep&&this._passo?(this._setForm(a),history.go(history.state.rvOver?-2:-1)):this._setForm({...a,step:t?"escrever":"pick"}),this._abriuOutro(Ie(Oe(e))||"Folha")}async _janelaCriarFolha(e,t,a=!1){if(this._form.busy)return;this._setForm({busy:!0});let o=Date.now(),r={id:ut(),block:e,text:t.trim(),times:[],created:o,updated:o};try{let s=await this.api.savePage({id:r.id,block:e,text:r.text,created:o});if(this._base.set(r.id,s.updated),this._putPage({...r,...s}),a)return this._outroFolha(r.text);this._haptic("success"),this._janelaSalvou(Ie(Oe(r.text))||"Folha"),this._closeSheet()}catch(s){this._sheet==="new"&&this._setForm({busy:!1}),this._showToast(`N\xE3o consegui salvar a folha: ${s.message}`)}}async _janelaFechar(){let e=this._janelaEst;if(!(!this.janela||e&&e.fim)){if(!e||!e.aberta||!this._sheet)return this._janelaFim({novo:"fechou",tipo:this.janela.tipo});if(this._sair&&this._mudou())return this._sairDescartar();this._cam&&this._closeCamera(),this._parentSheet&&await this._popEntry("rvSub"),this._fechar()}}_sideOpen(e){let t=this._view();t.name==="block"&&t.id===e||(this._closeSheet(),this._openAt={block:e,page:null},this._go(`/bloco/${e}`,t.name==="block"))}_renderNav(e){let t=(a,o,r,s,n=0)=>d`
      <button class="tab ${a.includes(e.name)?"on":""}" @click=${()=>this._goTab(o)} aria-label=${n?this._nowLabel(n):r}>${f(s)}<span>${r}</span>${n?d`<span class="badge">${n>99?"99+":n}</span>`:b}</button>
    `;return d`
      <nav>
        <div class="tabs">
          ${t(["now"],"","Agora","clock-3",this._openNow())} ${t(["search"],"/buscar","Folhas","file-text")}
          <button class="tab fab" @click=${()=>this._addHere(e)} aria-label=${this._addRotulo(e)} title=${this._addLabel(e)}>
            <span class="pill">${f("plus")}</span>
          </button>
          ${t(["shelf","block"],"/blocos","Blocos","library")} ${t(["more",...Kt],"/mais","Mais","ellipsis")}
        </div>
        ${this._full&&this._wide?d`<button class="full-exit" @click=${()=>this._setFull(!1)}>${f("minimize")}<span>Sair da tela cheia</span></button>`:b}
      </nav>
    `}_renderAddTop(){let e=this._view();return d`<button class="btn nova add-top" aria-label=${this._addRotulo(e)} title=${this._addLabel(e)} @click=${()=>this._addHere(e)}>${f("plus")}Adicionar</button>`}_renderHead(e,t,a=!1,o=!1,r="",s=!1,n=b){let l=this._userName(),c=t&&t.extra?t:null;return d`<header class="brand-head">
      <div class="head-row"><p class="eyebrow">${this._marca("brand")}${l?d`<span class="sep"> · </span>Olá, ${l}`:""}</p><div class="top-acts">${this._renderChatBtn()}${this._renderMicBtn()}${s?this._renderFullBtn():b}${this._renderAddTop()}</div></div>
      ${a?d`<button class="uplink" @click=${()=>this._toMenu()}>${f("chevron-left")}Mais</button>`:b}
      ${n!==b?d`<div class="title-row"><h1 class="page-title ${o?"fit-title":""}"><span class="mais-ic page-ic" aria-hidden="true">${f(Pr[r||e]||"notebook")}</span>${e}</h1>${n}</div>`:d`<h1 class="page-title ${o?"fit-title":""}"><span class="mais-ic page-ic" aria-hidden="true">${f(Pr[r||e]||"notebook")}</span>${e}</h1>`}
      ${c?d`<p class="status"><span class="dot ${c.tone||""}" aria-hidden="true"></span><span>${c.text}</span>${c.extra||b}</p>`:b}
    </header>${(r||e)==="Agora"?this._dadosCard():b}`}_renderNowEmpty(e,t,a,o=!1){return d`<section class="page">
      ${this._renderHead("Agora",e,!1,!1,"",!0)}
      <div class="panel now-empty"><div class="empty"><div class="em-icon">${f(o?"notebook-pen":"calendar-clock")}</div><h3>${t}</h3>${a}</div></div>
      <div class="sheet-actions" style="padding:0">
        ${o?d`<button class="btn outline" @click=${()=>this._pickImport()}>${f("upload")}Importar backup</button>`:d`<button class="btn outline" @click=${()=>this._goTab("/blocos")}>${f("library")}Ver blocos</button>`}
        <button class="btn nova" @click=${()=>this._openBlockSheet(null)}>${f("plus")}Novo bloco</button>
      </div>
    </section>`}_othersTimed(){let e=t=>(t.periods||[]).length||(t.times||[]).length||this._pagesOf(t.id).some(a=>(a.times||[]).length);return this._blocks().filter(t=>t.owner&&!this._mine(t)&&e(t))}_renderNow(){let{entries:e,min:t,cur:a}=this._slot(),o=this._pad,r=o?this._block(o.block):null;if(!r){if(!this._data.blocks.length)return this._renderNowEmpty(null,"Comece um bloco",d`<p>Crie um bloco de anotações e escolha quando ele abre sozinho: de manhã, à tarde, à noite ou num horário exato.</p>`,!0);if(!this._blocks().some(v=>this._mine(v)))return this._renderNowEmpty(null,"Nada para agora",d`<p>Os blocos arquivados e os de outras pessoas ficam em Blocos.</p>`);if(e.length&&!a)return d`<section class="page">
          ${this._renderHead("Agora",null,!1,!1,"",!0)}
          ${this._renderTline(mo(e,t,kr),null)}
          <div class="panel now-empty now-idle"><div class="empty"><div class="em-icon">${f("calendar-clock")}</div><h3>Nada agora</h3><p>Toque num horário para espiar.</p></div></div>
        </section>`;let p=Qt(vt(t,Ne(this._data))),h=this._othersTimed(),u=h.length===1?`${ye(h[0].name,30)} \xE9 de ${h[0].owner}: s\xF3 abre no Agora de ${h[0].owner}.`:h.length?`Os blocos de outras pessoas (${h.slice(0,3).map(v=>ye(v.name,24)).join(", ")}${h.length>3?"\u2026":""}) s\xF3 abrem no Agora delas.`:"";return this._renderNowEmpty({text:p.label,tone:"off"},"Nada com hor\xE1rio",d`<p>Um bloco ou uma folha com horário abre aqui sozinho. Escolha o horário na tela do bloco ou no ⋯ da folha.</p>${u?d`<p class="now-whose">${u}</p>`:b}`)}let s=Qt(vt(t,Ne(this._data))),n=mo(e,t,kr),l=this._peek||a,c;return this._peek?c={text:`Espiando ${pt(this._peek.min)}`,tone:"off",extra:d`<button class="text-btn now-btn" @click=${()=>this._backToNow()}>${f("clock-3")}Voltar para agora</button>`}:a?c=null:c={text:s.label,tone:"off"},d`
      <section class="page">
        ${this._renderHead(r.name,c,!1,!0,"Agora",!0)}
        ${this._renderTline(n,a)}
        ${l&&l.entries.length>1?d`<div class="switcher">
              ${l.entries.map(p=>{let h=this._block(p.block);if(!h)return b;let u=this._keyOf(this._pickIn(l))===this._keyOf(p);return d`<button class="pick list ${u?"on":""}" style=${this._cv(h)} @click=${()=>this._choose(p)}><span class="dot"></span><span>${h.name}${p.page?" \xB7 trecho":""}</span></button>`})}
            </div>`:b}
        ${this._renderPad()}
      </section>
    `}_renderTline(e,t){let a=e.filter(o=>this._block(o.main.block));return a.length?d`<div class="tline" role="list" aria-label="Agora e a seguir" style="--n:${a.length}">
      ${a.map((o,r)=>{let s=this._block(o.main.block),n=t&&o.min===t.min&&!this._peek,l=this._peek&&this._peek.min===o.min,c=o.main.kind==="page"?"pin":o.main.kind==="period"?Qt(o.main.period).icon:"clock";return d`${r?d`<span class="tseta" aria-hidden="true">${f("chevron-right")}</span>`:b}<button class="tchip ${n?"on":""} ${l?"peek":""}" role="listitem" style=${this._cv(s)} @click=${()=>this._peekAt(o)} aria-label="${pt(o.min)} ${s.name}">
          ${f(c)}<b>${pt(o.min)}</b><span class="dot"></span><span class="t-nome">${s.name}</span>${o.entries.length>1?d`<span class="t-mais">+${o.entries.length-1}</span>`:b}
        </button>`})}
    </div>`:b}_renderPad(e={}){let t=this._pad,a=t&&this._block(t.block);if(!a)return b;let o=this._pagesOf(a.id),r=t.page!=="new"?this._page(t.page):null,s=r?o.indexOf(r):o.length,n=o.length+(r?0:1),l=this._app("hand",!0),c=r&&s===o.length-1,p=r&&!(c&&!r.text.trim()),h=this._fullOn(),u=!!r&&(h||this._editing!==r.id&&(go(r.text)||vo(r.text)||Ht(r.text))),v=!h&&!!r&&this._editing===r.id,_=`Folha ${s+1} de ${n} do bloco ${a.name}`,x=this._spread(),$=this._roll(),S=x?this._splitOf(r,u):null,R=h&&!!r&&o.length>1,H=s>0||R?d`<button class="edge prev" @click=${()=>this._flip(-1)} aria-label=${s>0?"Folha anterior":"\xDAltima folha"}><span class="hint">${f("chevron-left")}</span></button>`:b,y=R?d`<button class="edge next" @click=${()=>this._flip(1)} aria-label=${c?"Primeira folha":"Pr\xF3xima folha"}><span class="hint">${f("chevron-right")}</span></button>`:p&&!h?d`<button class="edge next ${c?"new":""}" @click=${()=>this._flip(1)} aria-label=${c?"Virar para uma folha nova":"Pr\xF3xima folha"}><span class="hint">${f(c?"plus":"chevron-right")}</span></button>`:b,O=(X,Z,M,N)=>d`
      ${u?this._renderInkView(r,l,_,X,Z,M):b}
      <textarea
        class="ink ${l?"":"normal"} ${u?"behind":""} ${v&&Ht(X)?"live":""}"
        data-size="off"
        data-part=${N}
        @scroll=${F=>this._syncMirror(F.target)}
        .value=${Ci(X)}
        placeholder=${r||N==="r"?"":s===0?"Escreva a primeira folha deste bloco\u2026":"Folha nova. Escreva aqui\u2026"}
        spellcheck="true"
        aria-label=${N==="r"?`${_}, continua\xE7\xE3o`:_}
        @input=${F=>this._onInk(F)}
        @beforeinput=${F=>this._onBeforeInk(F)}
        @keydown=${F=>S&&this._inkKeys(F)}
        ?readonly=${h}
        tabindex=${h?"-1":"0"}
        @focus=${F=>h?F.target.blur():(this._editing=t.page,this._writing(!0))}
        @blur=${()=>{this._editing=null,this._wpop="",this._writing(!1),r&&this._saving.has(r.id)&&this._flushSave(r.id),setTimeout(()=>this._tick(),400)}}
      ></textarea>
      ${v&&Ht(X)?this._renderMirror(X,l):b}
    `,I=this._renderLeafTop({created:r?r.created:null,times:r?r.times:[],num:s+1,total:n},!!r&&!h,!h,this._editing!=null&&this._editing===t.page),K=S?[d`<div class="leaf ${a.paper} left">
            ${I}${O(S.left,0,0,"l")}${this._renderMeasure(r,l,u)}${H}
          </div>`,d`<div class="leaf ${a.paper} right">
            <div class="leaf-top"></div>
            ${S.right!=null?O(S.right,S.left.length+1,S.L,"r"):d`<div class="ink blank" @click=${()=>!h&&this._inkReady()}></div>`}${y}
          </div>`]:[d`<div class="leaf ${a.paper} ${$?"on":""}" data-pid=${r?r.id:"new"}>
            ${I}${O(r?r.text:"",0,0,"")}${$?b:d`${H}${y}`}
          </div>`];if($){let X=e.tall?o:r?[r]:[],Z=(M,N)=>d`<div class="leaf ${a.paper}" data-pid=${M.id}>
        ${this._renderLeafTop({created:M.created,times:M.times,num:N+1,total:o.length+(r?0:1)},!0,!1,!1,M.id)}
        <div class="ink ink-view still ${l?"":"normal"}" role="button" tabindex="0" aria-label=${`Folha ${N+1} de ${o.length} do bloco ${a.name}`}
          @click=${F=>!F.target.closest("a")&&this._rollOpen(a.id,M.id)}
          @keydown=${F=>(je(F)||F.key===" ")&&(F.preventDefault(),this._rollOpen(a.id,M.id))}>${this._inkParts(M.text)}</div>
      </div>`;return d`<div class="pad roll ${e.tall?"tall":""}" style=${this._cv(a)}>
        ${X.map((M,N)=>r&&M.id===r.id?K[0]:Z(M,e.tall?N:s))}
        ${r?b:K[0]}
        ${e.tall&&r&&!h?d`<button class="btn nova roll-new" @click=${()=>this._openPage(a.id,"new")}>${f("plus")}Nova folha</button>`:b}
      </div>`}return d`
      <div class="pad ${e.tall?"tall":""} ${x?"spread":""}" style=${this._cv(a)} @touchstart=${X=>this._touchStart(X)} @touchend=${X=>this._touchEnd(X)}>
        <div class="pad-cover"></div>
        <div class="pad-stack"></div>
        ${K}
        <div class="spiral" aria-hidden="true">${Tl}</div>
        ${this._turn&&!x?d`<div class="turn ${this._turn.dir}" aria-hidden="true">
              <div class="face front leaf ${this._turn.snap.paper}">
                ${this._renderLeafTop(this._turn.snap,!1)}
                <div class="ink ${l?"":"normal"}">${this._inkParts(this._turn.snap.text)}</div>
              </div>
              <div class="face back"></div>
              <div class="shade"></div>
            </div>`:b}
      </div>
    `}_splitOf(e,t){let a=(e?e.text:"").split(`
`),o=`${e?e.id:"new"}|${t?"v":"e"}`,s=this._split&&this._split.key.split("|")[0]===o.split("|")[0]?Math.max(1,Math.min(a.length,this._split.L)):a.length;return{key:o,L:s,left:a.slice(0,s).join(`
`),right:s<a.length?a.slice(s).join(`
`):null}}_renderMeasure(e,t,a){let o=(e?e.text:"").split(`
`);return d`<div class="ink measure ${a?"ink-view":""} ${t?"":"normal"}" aria-hidden="true">${o.map((r,s)=>d`<span class="ln">${a?this._inkParts(r):r}\u200b</span>${s<o.length-1?`
`:""}`)}</div>`}_rollOpen(e,t){let a=this.renderRoot.querySelector("main"),o=a?a.scrollTop:0;this._setPad({block:e,page:t}),this.updateComplete.then(()=>a&&(a.scrollTop=o))}_fitPad(){let e=this.renderRoot,t=e&&e.querySelector&&e.querySelector("main"),a=t&&t.querySelector(".pad");if(!a)return;if(this._view().name!=="block"||this._fullOn()||this._roll()||!a.closest(".page")){a.style.getPropertyValue("--page-h")&&a.style.removeProperty("--page-h");return}let o=a.closest(".page"),r=300;a.style.setProperty("--page-h",`${r}px`);let s=getComputedStyle(t),n=o.offsetHeight-r+(parseFloat(s.paddingTop)||0)+(parseFloat(s.paddingBottom)||0),l=Math.floor(t.clientHeight-n-1);a.style.setProperty("--page-h",`${Math.max(170,l)}px`)}_measureSplit(){let e=this.renderRoot.querySelector(".pad.spread .leaf.left"),t=e&&e.querySelector(".measure"),a=this._pad;if(!t||!a)return;let o=e.querySelector(".ink-view:not(.measure)")||e.querySelector("textarea.ink"),r=a.page!=="new"?this._page(a.page):null,s=!!o&&o.classList.contains("ink-view"),n=`${r?r.id:"new"}|${s?"v":"e"}`,l=o.getBoundingClientRect().top+o.clientHeight+.5,c=[...t.querySelectorAll(".ln")],p=0;for(let S of c){let R=S.getClientRects();if((R.length?R[R.length-1].bottom:0)>l)break;p++}if(p=Math.max(1,p),!this._split||this._split.key!==n||this._split.L!==p){this._split={key:n,L:p},this.requestUpdate();return}let h=this._caretAbs;if(this._caretAbs=null,h==null)return;let u=[...this.renderRoot.querySelectorAll(".pad.spread textarea.ink")],v=this.renderRoot.activeElement;if(!u.length||v&&!u.includes(v))return;let _=u[0],x=h<=_.value.length||u.length<2?_:u[1],$=x===_?Math.min(h,_.value.length):Math.min(h-_.value.length-1,x.value.length);this.renderRoot.activeElement!==x&&x.focus({preventScroll:!0}),(x.selectionStart!==$||x.selectionEnd!==$)&&x.setSelectionRange($,$),x!==_&&this._scrollToCaret(x,$)}_spreadText(){let e=[...this.renderRoot.querySelectorAll(".pad.spread textarea.ink")];return e.length?e.map(t=>t.value).join(`
`):null}_absOf(e,t){if(e.dataset.part!=="r")return t;let a=this.renderRoot.querySelector('.pad.spread textarea.ink[data-part="l"]');return(a?a.value.length+1:0)+t}_inkKeys(e){let t=e.target,a=[...this.renderRoot.querySelectorAll(".pad.spread textarea.ink")];if(a.length<2||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;let[o,r]=a,s=t.selectionStart;if(s!==t.selectionEnd)return;let n=(l,c)=>{e.preventDefault(),l.focus({preventScroll:!0}),l.setSelectionRange(c,c),l===r&&this._scrollToCaret(r,c)};if(t===o){let l=o.value.lastIndexOf(`
`)+1;if(e.key==="ArrowRight"&&s===o.value.length)return n(r,0);if(e.key==="ArrowDown"&&s>=l)return n(r,Math.min(s-l,r.value.split(`
`)[0].length));if(e.key==="Delete"&&s===o.value.length)return e.preventDefault(),this._inkPutAbs(`${o.value}${r.value}`,s)}else{let l=r.value.indexOf(`
`)<0?r.value.length:r.value.indexOf(`
`),c=o.value.lastIndexOf(`
`)+1;if(e.key==="ArrowLeft"&&s===0)return n(o,o.value.length);if(e.key==="ArrowUp"&&s<=l)return n(o,Math.min(c+s,o.value.length));if(e.key==="Backspace"&&s===0)return e.preventDefault(),this._inkPutAbs(`${o.value}${r.value}`,o.value.length)}}_inkPutAbs(e,t){this._caretAbs=t,this._onInkText(e),this.requestUpdate()}_inkParts(e,t=!1,a=null,o=null,r=0,s=0){if(!go(e)&&!vo(e)&&!Ht(e))return r?d`<span data-o=${r}>${e}</span>`:e;let n=(u,v)=>_t(u,v).map(_=>_.bold||_.big||_.color?d`<span data-o=${_.start} class="fmt ${_.bold?"b":""} ${_.big?"big":""} ${_.color?`c-${_.color}`:""}">${_.text}</span>`:d`<span data-o=${_.start}>${_.text}</span>`),l=(u,v)=>$a(u).map(_=>_.type==="link"?d`<a class="lnk" href=${_.url} target="_blank" rel="noopener noreferrer" title=${_.url} tabindex=${t?"0":"-1"} @click=${x=>this._openLink(x,_.url)}>${f("link")}<span>${_.label}</span></a>`:n(_.text,v+_.start)),c=[],p=r,h=String(e).split(`
`);return h.forEach((u,v)=>{let _=et(u);if(!_)c.push(l(u,p));else{let x=u.slice(_.len),$=o&&o.has(x.replace(/\s+/g," ").trim())?!_.done:_.done,S=R=>{R.stopPropagation(),a&&a(v+s)};c.push(d`<span class="chk-line ${$?"done":""}"><span data-o=${p}>${_.indent}</span><button class="chk" role="checkbox" aria-checked=${$?"true":"false"} aria-label=${`${$?"Desmarcar":"Marcar como feito"}: ${x.trim()||"item"}`} tabindex=${t?"0":"-1"} @click=${S}>${f("check")}</button>${l(x,p+_.len)}</span>`)}v<h.length-1&&c.push(d`<span data-o=${p+u.length}>\n</span>`),p+=u.length+1}),c}_renderMirror(e,t){return d`<div class="ink ink-mirror ${t?"":"normal"}" aria-hidden="true">${this._renderRuns(e)}</div>`}_renderRuns(e){let t=0;return d`${_a(e).map(a=>{let o=t;return t+=a.text.length,d`<span data-o=${o} class="${a.mark?"mk":""} ${a.bold?"lb":""} ${a.big&&!a.mark?"lg":""} ${a.color?`lc c-${a.color}`:""}">${a.text}</span>`})}${/\n$/.test(e)?" ":""}`}_syncMirror(e){let t=e&&e.parentElement&&e.parentElement.querySelector(".ink-mirror");t&&t.scrollTop!==e.scrollTop&&(t.scrollTop=e.scrollTop)}_renderInkView(e,t,a,o=e.text,r=0,s=0){let n=this._view().name==="now",l=n?c=>this._markLine(e,c):c=>this._tickLine(e.id,c);return d`<div class="ink ink-view ${t?"":"normal"}" data-escrever role="textbox" aria-readonly="true" aria-label=${a} tabindex="0" @click=${c=>this._editFromView(c,e)} @keydown=${c=>je(c)&&!c.target.closest("a, .chk")&&this._editFromView(c,e)}>${this._inkParts(o,!0,l,n?this._marksOf(e.id):null,r,s)}</div>`}_occ(){let{cur:e}=this._slot(),t=this._peek||e;return t?Ni(t.min,new Date(this._now),!!e&&t.min===e.min):""}_marksOf(e){let t=(this._data.marks||{})[e],a=this._occ();return new Set(a&&t&&t.at===a?t.lines:[])}async _markLine(e,t){let a=String(e.text||"").split(`
`)[t]||"",o=et(a),r=o?a.slice(o.len).replace(/\s+/g," ").trim():"",s=this._occ();if(!r||!s)return;let n=this._marksOf(e.id),l=!n.has(r);l?n.add(r):n.delete(r);let c=[...n];this._haptic("light");let p=this._data.marks||{},h={...p};c.length?h[e.id]={at:s,lines:c}:delete h[e.id],this._data={...this._data,marks:h};try{await this.api.markLine(e.id,s,r,l)}catch(u){this._data={...this._data,marks:p},this._showToast(`N\xE3o consegui marcar: ${u.message}`)}}_openLink(e,t){e.stopPropagation(),this._haptic("light"),e.currentTarget.href||(e.preventDefault(),window.open(t,"_blank","noopener"))}_offsetAt(e,t){let a=this.renderRoot,o=null,r=0;try{if(e.clientX||e.clientY){if(document.caretPositionFromPoint){let l=document.caretPositionFromPoint(e.clientX,e.clientY,{shadowRoots:[a]});l&&({offsetNode:o,offset:r}=l)}else if(document.caretRangeFromPoint){let l=document.caretRangeFromPoint(e.clientX,e.clientY);l&&({startContainer:o,startOffset:r}=l)}}}catch{o=null}let s=o&&(o.nodeType===3?o.parentElement:o);if(s&&s.dataset&&s.dataset.o!=null&&o.nodeType===3)return Math.min(t.text.length,Number(s.dataset.o)+r);let n=e.target&&e.target.closest&&e.target.closest("[data-o]");return n?Math.min(t.text.length,Number(n.dataset.o)+n.textContent.length):t.text.length}_tickLine(e,t){let a=this._page(e);a&&(this._haptic("light"),this._putPage({...a,text:Xi(a.text,t)}),this._queueSave(e,300))}_inkReady(){let e=[...this.renderRoot.querySelectorAll(".pad textarea.ink")];if(!e.length)return null;let t=e.find(o=>o===this.renderRoot.activeElement);if(t)return t;let a=e[e.length-1];return a.focus({preventScroll:!0}),a.setSelectionRange(a.value.length,a.value.length),a}_inkSet(e,t,a){e.value=t,e.setSelectionRange(a,a),e.dispatchEvent(new Event("input",{bubbles:!0,composed:!0})),this.updateComplete.then(()=>this._scrollToCaret(e,a))}_inkCheck(){let e=[...this.renderRoot.querySelectorAll(".pad textarea.ink")].includes(this.renderRoot.activeElement),t=this._inkReady();if(!t)return;this._haptic("light");let a=t.value;if(!e&&a.trim()&&!/\n[ \t]*$/.test(a)){let c=`${/\n$/.test(a)||!a?"":`
`}${Ut} `;return this._inkSet(t,a+c,a.length+c.length)}let o=t.selectionStart,r=a.lastIndexOf(`
`,o-1)+1,s=et(a.slice(r));if(s)return this._inkSet(t,a.slice(0,r)+s.indent+a.slice(r+s.len),Math.max(r+s.indent.length,o-(s.len-s.indent.length)));let n=/^[ \t]*/.exec(a.slice(r))[0],l=r+n.length;this._inkSet(t,`${a.slice(0,l)}${Ut} ${a.slice(l)}`,o+2)}_onBeforeInk(e){if(e.inputType!=="insertLineBreak"&&e.inputType!=="insertParagraph"&&!(e.inputType==="insertText"&&e.data===`
`))return;let t=e.target,a=t.value,o=t.selectionStart;if(o!==t.selectionEnd)return;let r=a.lastIndexOf(`
`,o-1)+1,s=et(a.slice(r));if(!s||o<r+s.len)return;let n=a.indexOf(`
`,o);if(n<0&&(n=a.length),e.preventDefault(),!a.slice(r+s.len,n).trim())return this._inkSet(t,a.slice(0,r)+s.indent+a.slice(n),r+s.indent.length);let l=`
${s.indent}${Ut} `;this._inkSet(t,a.slice(0,o)+l+a.slice(o),o+l.length)}_inkDone(){let e=[...this.renderRoot.querySelectorAll(".pad textarea.ink")].find(t=>t===this.renderRoot.activeElement)||this.renderRoot.querySelector("textarea.ink");e&&(this._haptic("light"),e.blur())}_editFromView(e,t){if(e.target.closest&&e.target.closest("a, .chk")||this._fullOn())return;let a=this._offsetAt(e,t),o=[...this.renderRoot.querySelectorAll(".pad textarea.ink")];if(!o.length)return;let r=o.length>1&&a>o[0].value.length,s=r?o[1]:o[0],n=r?a-o[0].value.length-1:a;(o.length>1||this._spread())&&(this._caretAbs=a),s.focus({preventScroll:!0}),s.setSelectionRange(n,n),this.updateComplete.then(()=>{this.renderRoot.activeElement===s&&(s.setSelectionRange(n,n),this._scrollToCaret(s,n))})}_scrollToCaret(e,t){let a=getComputedStyle(e),o=document.createElement("div");for(let n of["fontFamily","fontSize","fontWeight","lineHeight","letterSpacing","paddingTop","paddingRight","paddingBottom","paddingLeft"])o.style[n]=a[n];Object.assign(o.style,{position:"absolute",visibility:"hidden",left:"-9999px",top:"0",width:`${e.clientWidth}px`,whiteSpace:"pre-wrap",overflowWrap:"anywhere",boxSizing:"border-box"}),o.textContent=e.value.slice(0,t);let r=document.createElement("span");r.textContent="\u200B",o.appendChild(r),this.renderRoot.appendChild(o);let s=r.offsetTop;o.remove(),(s<e.scrollTop||s>e.scrollTop+e.clientHeight-40)&&(e.scrollTop=Math.max(0,s-e.clientHeight/3))}_renderLeafTop(e,t,a=!1,o=!1,r=null){let s=n=>n.preventDefault();return d`<div class="leaf-top">
      <span class="when">${e.created?Co(e.created,new Date(this._now)):"folha nova"}</span>
      ${(e.times||[]).length?d`<span class="pin">${f("clock")}${e.times.join(" \xB7 ")}</span>`:b}
      <span class="num">${e.num}/${e.total}</span>
      ${t?d`<button class="icon-btn" @click=${()=>this._openPageMenu(r)} aria-label="Opções da folha">${f("ellipsis")}</button>`:d`<span class="icon-btn ghost"></span>`}
    </div>`}_renderWriteBar(){let e=r=>{r.preventDefault();let s=this.renderRoot.querySelector("textarea.ink");s&&(this._selDown={s:s.selectionStart,e:s.selectionEnd,v:s.value})},t=this._wpop||"",a=r=>{this._haptic("light"),this._wpop=t===r?"":r,this.requestUpdate()},o=(r,s,n,l)=>d`<button type="button" class="wbtn ${l?"on":""}" @pointerdown=${e} @mousedown=${e} @click=${n} aria-label=${r} title=${r} aria-expanded=${l==null?b:l?"true":"false"}>${f(s)}</button>`;return d`<nav class="write" aria-label="Escrever">
      ${t==="cor"?d`<div class="wpop" role="toolbar" aria-label="Cor">
            ${ht.map(r=>{let s=be(r),n=s?s.label:r;return d`<button type="button" class="fmt-c c-${r}" @pointerdown=${e} @mousedown=${e} @click=${()=>this._inkFormat(r)} aria-label=${n} title=${n}><span></span></button>`})}
            <button type="button" class="fmt-x" @pointerdown=${e} @mousedown=${e} @click=${()=>this._inkFormat("sem-cor")} aria-label="Sem cor" title="Sem cor">${f("eraser")}</button>
          </div>`:b}
      ${t==="emoji"?d`<div class="wpop emojis" role="toolbar" aria-label="Emoji">
            ${this._emojis().map(r=>d`<button type="button" class="emo" @pointerdown=${e} @mousedown=${e} @click=${()=>this._inkEmoji(r)} aria-label=${r}>${r}</button>`)}
          </div>`:b}
      <div class="wtools">
        ${o("Caixa de marcar","square-check",()=>this._inkCheck())}
        ${o("Negrito","bold",()=>this._inkFormat("negrito"))}
        ${o("Maior","a-arrow-up",()=>this._inkFormat("maior"))}
        ${o("Cor","palette",()=>a("cor"),t==="cor")}
        ${o("Emoji","smile",()=>a("emoji"),t==="emoji")}
        <button type="button" class="ink-done" @pointerdown=${e} @mousedown=${e} @click=${()=>this._inkDone()}>${f("check")}Pronto</button>
      </div>
    </nav>`}_emojis(){let e=(se.get(Yo,[])||[]).filter(t=>typeof t=="string"&&t.length<=16);return[...new Set([...e,...Il])].slice(0,24)}_inkEmoji(e){let t=this._inkReady();if(!t)return;this._haptic("light");let a=t.selectionStart,o=t.selectionEnd;this._inkSet(t,t.value.slice(0,a)+e+t.value.slice(o),a+e.length),se.set(Yo,[e,...(se.get(Yo,[])||[]).filter(r=>r!==e)].slice(0,8))}_writing(e){clearInterval(this._kbTimer),this.toggleAttribute("writing",e);let t=()=>this._fitPad();if(!e){let o=this._kb;this._kb=0,this.style.removeProperty("--kb"),o&&t();return}let a=()=>{let o=Fl();o!==(this._kb||0)&&(this._kb=o,o?this.style.setProperty("--kb",`${o}px`):this.style.removeProperty("--kb"),t())};a(),this._kbTimer=setInterval(a,250)}_inkFormat(e){let t=this._inkReady();if(!t)return;this._haptic("light");let a=t.selectionStart,o=t.selectionEnd,r=this._selDown;this._selDown=null,a===o&&r&&r.s!==r.e&&r.v===t.value&&([a,o]=[r.s,r.e]);let s=a===o?Hi(t.value,a,e):xt(t.value,a,o,e);(ht.includes(e)||e==="sem-cor")&&(this._wpop="",this.requestUpdate()),s.text!==t.value&&(t.value=s.text,t.setSelectionRange(s.s,s.e),t.dispatchEvent(new Event("input",{bubbles:!0,composed:!0})))}_shelfCat(){if(!this._catsOn())return"";let e=se.get(Xt,"")||"";return e==="sem"?this._cats().length&&this._allBlocks().some(t=>!this._cat(t.category))?"sem":"":this._cat(e)?e:""}_setShelfCat(e,t=Xt){this._haptic("light"),se.set(t,e),this.requestUpdate()}_searchCat(){if(!this._catsOn())return"";let e=se.get(Or,"")||"";return e==="sem"?this._cats().length&&this._allBlocks().some(t=>!this._cat(t.category))?"sem":"":this._cat(e)?e:""}_renderCatChips(e,t){let a=this._catsOn()?this._cats():[];if(!a.length)return b;let o=this._allBlocks().some(s=>!this._cat(s.category)),r=(s,n,l=null,c="")=>d`<button class="pick ${l?"list":""} ${e===s?"on":""}" style=${l?Le(be(l.color)||be("grafite"),this._dark):""} aria-pressed=${e===s?"true":"false"} @click=${()=>this._setShelfCat(s,t)}>${l?d`<span class="dot"></span>`:f(c)}<span>${n}</span></button>`;return d`<div class="chip-row cat-filter" role="group" aria-label="Categoria"><div class="chip-track" style=${Lr(1+a.length+(o?1:0))}>
        ${r("","Todos",null,"layers")} ${a.map(s=>r(s.id,s.name,s))} ${o?r("sem","Sem categoria",null,"x"):b}
      </div></div>`}_whoNames(){let e=[],t=a=>a&&!e.some(o=>ze(o,a))&&e.push(a);t(this._me());for(let a of this._people||[])t(a);for(let a of this._allBlocks())t(jt(a.owner||""));return e}_whoOn(){return this._ownersOn()&&(this._whoNames().length>1||this._allBlocks().some(e=>e.owner))}_novoDono(){if(!this._whoOn()||this._view().name!=="shelf")return"";let e=se.get(Va,"")||"";return e&&e!=="*"&&this._whoNames().find(t=>ze(t,e))||""}_shelfWho(e=Va){if(!this._whoOn())return"*";let t=se.get(e,"")||"";if(t==="*")return"*";let a=t&&this._whoNames().find(o=>ze(o,t));return a||this._me()||"*"}_setShelfWho(e,t=Va){this._haptic("light"),se.set(t,e===this._me()?"":e),this.requestUpdate()}_ofWho(e,t){return t==="*"||!e.owner||ze(e.owner,t)}_renderWhoChips(e,t){return this._whoOn()?d`<div class="chip-row who-filter" role="radiogroup" aria-label="De quem"><div class="chip-track" style=${Lr(this._whoNames().length+1)}>
      ${[...this._whoNames(),"*"].map(a=>{let o=a==="*"?e==="*":e!=="*"&&ze(e,a),r=a==="*"?"":this._pessoaCor(a);return d`<button class="pick ${r?"list":""} ${o?"on":""}" style=${r} role="radio" aria-checked=${o?"true":"false"} @click=${()=>this._setShelfWho(a,t)}>${r?d`<span class="dot"></span>`:f(a==="*"?"users":"user-round")}<span>${a==="*"?"Todos":a}</span></button>`})}
    </div></div>`:b}_shelfList(){return se.get(Cr,"")==="lista"}_setShelfView(e){e!==this._shelfList()&&(this._haptic("light"),se.set(Cr,e?"lista":""),this.requestUpdate())}_renderShelf(){let e=this._allBlocks(),t=this._shelfCat(),a=this._shelfWho(),o=x=>this._casa("blocos",x.name,(this._cat(x.category)||{}).name||"",this._owner(x)||""),r=x=>this._ofWho(x,a)&&(!t||(t==="sem"?!this._cat(x.category):x.category===t))&&o(x),s=this._blocks().filter(r),n=e.filter(x=>x.archived&&r(x)).sort((x,$)=>$.archived-x.archived),l=uo(this._schedule()),c=(se.get(Zt,[])||[]).includes("seu-dia"),{min:p,cur:h}=this._slot(),u=this._shelfAgrupar(),v=this._shelfComo(u),_=d`<button type="button" class="dobrar-tudo" data-cabecas=".shelf-grp > .grp-h" data-escopo=".page" data-min="1" hidden></button>`;return d`
      <section class="page">
        ${this._renderHead("Blocos",null)}
        ${e.length?this._buscaCampo("blocos","Procurar bloco",!s.length&&!n.length,_):b}
        ${e.length?d`<div class="panel alto-lista">
              ${this._whoOn()||this._catsOn()&&this._cats().length?this._renderFiltros("blocos-filtros",zl,this._filtrosVal(a,t)||"Todos os blocos",d`${this._renderWhoChips(a,Va)}${this._renderCatChips(t,Xt)}`):b}
              ${this._renderAgrupar(u,v)}
            </div>`:b}
        ${v||s.length?this._renderShelfGroups(s,v):this._shelfList()?this._renderShelfList(s,!e.length):this._renderCovers(s,!e.length)}
        ${n.length?this._renderArchived(n):b}
        ${""}
        ${l.length?d`<section class="shelf-grp seu-dia ${c?"shut":""}" data-grupo="seu-dia">
              <button type="button" class="grp-h" tabindex="-1" aria-expanded=${c?"false":"true"} @click=${()=>{let x=new Set(se.get(Zt,[])||[]);x.has("seu-dia")?x.delete("seu-dia"):x.add("seu-dia"),se.set(Zt,[...x]),this.requestUpdate()}}><span class="tile">${f("calendar-clock")}</span><b>Seu dia</b><span class="grp-n">${le(l.reduce((x,$)=>x+$.entries.length,0),"hor\xE1rio","hor\xE1rios")}</span>${f("chevron-down","seta")}</button>
              ${c?b:d`<div class="dia-linhas">${l.map(x=>x.entries.map($=>{let S=this._block($.block);if(!S)return b;let R=$.page?this._page($.page):null,H=$.kind==="period"?`${Qt($.period).label}`:$.kind==="page"?`Trecho: ${ye(Ie(Oe(R&&R.text))||"folha",34)}`:"Hor\xE1rio fixo",y=!!h&&h.min===x.min,O=!y&&x.min<p;return d`<button class="day-row ${y?"on":""} ${O?"passou":""}" style=${this._cv(S)} @click=${()=>this._openPage(S.id,$.page||null)}>
                    <b>${pt($.min)}</b><span class="dot"></span>
                    <span class="grow"><span class="label">${S.name}</span><span class="hint">${H}</span></span>
                    ${y?d`<span class="now-tag">agora</span>`:O?d`<span class="feito" aria-label="Já passou">${f("check")}</span>`:f("chevron-right")}
                  </button>`}))}</div>`}
            </section>`:b}
      </section>
    `}_shelfAgrupar(){return[...this._catsOn()&&this._cats().length?[["cat","Categoria","tag"]]:[],...this._whoOn()?[["quem","De quem \xE9","user-round"]]:[],...this._invAgrupar(),["hora","Hor\xE1rio","clock"],["nenhum","Nenhum","layout-grid"]]}_invAgrupar(){return[...this._roomsOn()&&this._invRooms().length?[["comodo","C\xF4modo","door-open"]]:[],...this._equipsOn()&&this._invItems().length?[["equip","Equipamento","package"]]:[]]}_shelfComo(e=this._shelfAgrupar()){let t=se.get(Er,"")||"",a=e.some(([o])=>o===t)?t:e[0][0];return a==="nenhum"?"":a}_renderAgrupar(e,t){let a=t||"nenhum",o=e.length>1,r=this._shelfList(),s=c=>{this._haptic("light"),se.set(Er,c),this.requestUpdate()},n=(c,p,h,u,v,_)=>{let x=qa(se.get(p));return d`<div class="agrupar ${x?"fechado":""}">
        <button type="button" class="agrupar-l" id=${c} tabindex="-1" aria-expanded=${x?"false":"true"} @click=${()=>(se.set(p,!x),this.requestUpdate())}>${f(h,"lbl-ic")}<span>${u}</span>${x?d`<span class="agrupar-val">· ${v}</span>`:b}${f("chevron-down","seta")}</button>
        ${x?b:_(c)}
      </div>`},l=[[!1,"Capas","layout-grid"],[!0,"Lista","list"]];return d`${o?n("blocos-agrupar",Pl,"layers","Agrupar por",(e.find(([c])=>c===a)||e[0])[1],c=>d`<div class="seg agrupar-seg" role="radiogroup" aria-labelledby=${c} style="--n:${e.length}">
            ${e.map(([p,h,u])=>d`<button type="button" class=${a===p?"on":""} role="radio" aria-checked=${a===p?"true":"false"} @click=${()=>s(p)}>${f(u)}<span>${h}</span></button>`)}
          </div>`):b}
      ${n("blocos-ver",Rl,"layout-grid","Ver como",r?"Lista":"Capas",c=>d`<div class="seg agrupar-seg ver-seg" role="radiogroup" aria-labelledby=${c} style="--n:2">
          ${l.map(([p,h,u])=>d`<button type="button" class=${r===p?"on":""} role="radio" aria-checked=${r===p?"true":"false"} @click=${()=>this._setShelfView(p)}>${f(u)}<span>${h}</span></button>`)}
        </div>`)}`}_shelfGroups(e,t){if(!t)return e.length?[{k:"",nome:"Blocos",ic:"notebook",blocks:e}]:[];let a=new Map,o=(s,n)=>(a.has(s)?a.get(s):a.set(s,[]).get(s)).push(n),r;if(t==="cat"){for(let s of e)o(this._cat(s.category)?s.category:"",s);r=[...this._cats().map(s=>({k:s.id,nome:s.name,ic:"tag",cor:s.color})),{k:"",nome:"Sem categoria",ic:"tag"}]}else if(t==="quem"){let s=this._whoNames();for(let n of e)o(n.owner?s.find(l=>ze(l,n.owner))||jt(n.owner):"",n);r=[...s.map(n=>({k:n,nome:n,ic:"user-round",cor:Uo(this._pessoas||[],n)})),{k:"",nome:"De todos",ic:"users"}]}else if(t==="comodo"){let s=this._invRooms();for(let n of e)o(this._roomsOfBlock(n).find(l=>s.some(c=>c.id===l))||"",n);r=[...s.map(n=>({k:n.id,nome:n.nome,ic:"door-open",cor:n.cor})),{k:"",nome:"Sem c\xF4modo",ic:"door-open"}]}else if(t==="equip"){let s=this._invItems();for(let n of e)o((n.equips||[]).find(l=>s.some(c=>c.id===l))||"",n);r=[...s.map(n=>({k:n.id,nome:n.nome,ic:"package"})),{k:"",nome:"Sem equipamento",ic:"package"}]}else{let s=Ne(this._data);for(let n of e){let l=new Set(n.periods||[]);for(let p of[...n.times||[],...this._pagesOf(n.id).flatMap(h=>h.times||[])]){let h=gt(p);h!=null&&l.add(vt(h,s))}let c=Ue.filter(p=>l.has(p.id));c.length||o("",n);for(let p of c)o(p.id,n)}r=[...Ue.map(n=>({k:n.id,nome:n.label,ic:n.icon})),{k:"",nome:"Sem hor\xE1rio",ic:"notebook"}]}return r.filter(s=>a.has(s.k)).map(s=>({...s,blocks:a.get(s.k)}))}_renderShelfGroups(e,t){let a=new Set(se.get(Zt,[])||[]),o=this._shelfList(),r=s=>{a.has(s)?a.delete(s):a.add(s),se.set(Zt,[...a]),this.requestUpdate()};return d`${this._shelfGroups(e,t).map(s=>{let n=`${t}:${s.k||"-"}`,l=a.has(n),c=s.cor?Le(be(s.cor)||be("grafite"),this._dark):"";return d`<section class="shelf-grp ${l?"shut":""}" data-grupo=${n}>
          <button type="button" class="grp-h" style=${c} tabindex="-1" aria-expanded=${l?"false":"true"} @click=${()=>r(n)}>
            <span class="tile">${f(s.ic)}</span><b>${s.nome}</b><span class="grp-n">${le(s.blocks.length,"bloco","blocos")}</span>${f("chevron-down","seta")}
          </button>
          ${l?b:o?this._renderShelfList(s.blocks,!1):this._renderCovers(s.blocks,!1)}
        </section>`})}`}_novoBloco(){return d`<div class="btn-row nova-fim"><button class="btn nova nova-bloco" @click=${()=>this._openBlockSheet(null)}>${f("plus")}Novo bloco</button></div>`}_lapis(e,t){return d`<button type="button" class="lapis ${t}" aria-label="Editar bloco" title="Editar bloco" @click=${a=>{a.stopPropagation(),this._haptic("light"),this._openBlockSheet(e)}}>${f("pencil")}</button>`}_renderCovers(e,t=!0){return d`<div class="shelf" data-resultados>
      ${Qe(e,a=>a.id,a=>{let o=this._pagesOf(a.id).length;return d`<div class="capa" data-resultado style=${this._cv(a)}>
            <button class="cover" @click=${()=>this._openPage(a.id)} aria-label="Abrir ${a.name}">
              <div class="sticker"><b>${a.name}</b>${this._owner(a)?d`<small><span class="owner">de ${ye(this._owner(a),16)}</span></small>`:b}</div>
              <div class="when"><span>${f("notebook-text")}${le(o,"folha","folhas")}</span></div>
            </button>
            ${this._lapis(a,"na-capa")}
          </div>`})}
    </div>${t?this._novoBloco():b}`}_renderShelfList(e,t=!0){return!e.length&&!t?b:d`<div class="panel shelf-list" data-resultados>
      ${Qe(e,a=>a.id,a=>{let o=this._whenParts(a),r=[le(this._pagesOf(a.id).length,"folha","folhas"),this._owner(a)?`de ${this._owner(a)}`:"",this._equipNames(a).join(", "),o.length?o.map(s=>s.label).join(" \xB7 "):"Sem hor\xE1rio"].filter(Boolean).join(" \xB7 ");return d`<div class="bl-linha" data-resultado style=${this._cv(a)}>
            <button class="row block-row" @click=${()=>this._openPage(a.id)} aria-label="Abrir ${a.name}">
              <span class="tile">${f("notebook")}</span>
              <span class="grow"><span class="label">${a.name}</span><span class="hint">${r}</span></span>
              <span class="lapis-lugar"></span>${f("chevron-right","chev")}
            </button>
            ${this._lapis(a,"na-linha")}
          </div>`})}
      ${t?this._novoBloco():b}
    </div>`}_renderArchived(e){let t=this._archOpen;return d`<div class="panel arch-panel" data-resultados>
      <button class="row arch-head ${t?"open":""}" aria-expanded=${t?"true":"false"} @click=${()=>{this._haptic("light"),this._archOpen=!t,this.requestUpdate()}}>
        <span class="tile muted">${f("archive")}</span>
        <span class="grow"><span class="label">Arquivados (${e.length})</span></span>
        ${f("chevron-down","chev")}
      </button>
      ${t?Qe(e,a=>a.id,a=>d`<button class="row arch-row" data-resultado style=${this._cv(a)} @click=${()=>this._openPage(a.id)} aria-label="Abrir ${a.name} (arquivado)">
              <span class="tile">${f("notebook")}</span>
              <span class="grow"><span class="label">${a.name}</span><span class="hint">${[le(this._pagesOf(a.id).length,"folha","folhas"),this._owner(a)?`de ${this._owner(a)}`:"",`arquivado ${this._day(a.archived)}`].filter(Boolean).join(" \xB7 ")}</span></span>
              ${f("chevron-right","chev")}
            </button>`):b}
    </div>`}_day(e){let t=new Date(e),a=o=>String(o).padStart(2,"0");return`em ${a(t.getDate())}/${a(t.getMonth()+1)}${t.getFullYear()!==new Date(this._now).getFullYear()?`/${t.getFullYear()}`:""}`}_renderBlock(e){let t=this._block(e);return t?d`
      <section class="page">
        <div class="detail-head">
          <!-- 1.57.2 (PADROES.md, «O alto das telas»): a linha do MemorIA no alto, como nas outras telas; embaixo, o Voltar
               e o nome do bloco. 1.70.0 (o dono: "no memoria tira esse botão, lá na aba de blocos já tem essa alteração"):
               saiu o botão dos ajustes (o ícone sliders-horizontal). 1.74.2 (o dono: "pode tirar essa info abre sozinho… essa
               linha pode morrer"; "o botão de tela cheia do memoria só deve aparecer na aba agora"): sem a linha do Abre
               sozinho e sem a Tela cheia; o Ajustes do bloco abre pelo lápis de Blocos e, num arquivado, pelo Arquivado em -->
          <div class="head-row dh-brand"><p class="eyebrow">${this._marca("brand")}${this._userName()?d`<span class="sep"> · </span>Olá, ${this._userName()}`:""}</p><div class="top-acts">${this._renderChatBtn()}${this._renderMicBtn()}${this._renderAddTop()}</div></div>
          <div class="dh-row dh-title-row">
            <button class="icon-btn" @click=${()=>this._back()} aria-label="Voltar">${f("chevron-left")}</button>
            ${""}
            <span class="tile dh-ic" style=${this._cv(t)} aria-hidden="true">${f("notebook")}</span>
          <div class="dh-text">
            ${(()=>{let a=[this._catsOn()&&this._cat(t.category)&&this._cat(t.category).name,this._owner(t)?`de ${this._owner(t)}`:""].filter(Boolean).join(" \xB7 ");return a?d`<div class="overline">${a}</div>`:b})()}
            <h1 class="display fit-title">${t.name}</h1>
          </div>
          </div>
        </div>
        ${t.archived?d`<div class="hint-card arch-card"><button type="button" class="arch-txt" title="Ajustes do bloco" @click=${()=>this._openBlockSheet(t)}>${f("archive")}<span>Arquivado ${this._day(t.archived)}. Não abre sozinho.</span></button><button class="text-btn" @click=${()=>this._setArchived(t,!1)}>${f("archive-restore")}Desarquivar</button></div>`:b}
        ${this._renderPad({tall:!0})}
      </section>
    `:d`<section class="page">
        <div class="panel"><div class="empty"><div class="em-icon">${f("circle-alert")}</div><h3>Bloco não encontrado</h3><p>O bloco pode ter sido apagado em outro aparelho.</p></div></div>
        <button class="btn outline" style="width:100%" @click=${()=>this._go("/blocos",!0)}>${f("library")}Ver blocos</button>
      </section>`}_spread(){return!this._roll()&&this._wide&&(this._spreadWide||this._fullOn())}_roll(){return this._app("view","caderno")==="rolar"&&!this._fullOn()}_fullOn(){if(!this._full||!this._wide||!this._fullAllowed())return!1;let e=this._view();return e.name==="block"||e.name==="now"}_fullAgora(){this._view().name!=="now"||!this._data||(this._peek=null,this._choice=null,this._setPad(this._nowPad()))}_fullAllowed(){return this._app("full_off",!1)!==!0}_renderFullBtn(){if(!this._wide||!this._fullAllowed())return b;let e=this._full?"Sair da tela cheia":"Tela cheia";return d`<button class="mic-top full-btn ${this._full?"on":""}" @click=${()=>this._setFull(!this._full)} aria-label=${e} title=${e}>${f(this._full?"minimize":"maximize")}<span class="top-lbl">${e}</span></button>`}_setFull(e){if(this._haptic("light"),e){let o=[...this.renderRoot.querySelectorAll(".pad textarea.ink")].find(r=>r===this.renderRoot.activeElement);o&&o.blur()}this._full=e,this._fullAgora();let t=document.documentElement;try{window.frameElement&&(t=window.frameElement)}catch{}let a=t.ownerDocument;this._fsDoc!==a&&(this._fsDoc&&this._fsDoc.removeEventListener("fullscreenchange",this._onFsChange),this._fsDoc=a,a.addEventListener("fullscreenchange",this._onFsChange));try{e&&!a.fullscreenElement&&t.requestFullscreen&&t.requestFullscreen().catch(()=>{}),!e&&a.fullscreenElement&&a.exitFullscreen&&a.exitFullscreen().catch(()=>{})}catch{}}_renderSearch(){let e=this._query.trim(),t=Se(e),a=se.get(Tr,!1)===!0,o=this._shelfWho(qr),r=this._searchCat(),s=v=>!r||(r==="sem"?!this._cat(v.category):v.category===r),n=this._data.pages.filter(v=>{let _=this._block(v.block);return _&&(a||!_.archived)&&this._ofWho(_,o)&&s(_)}),l=v=>+!!this._block(v.block).archived,c=[];t&&(c=n.filter(v=>Se(v.text).includes(t)).sort((v,_)=>l(v)-l(_)||_.updated-v.updated).slice(0,80));let p=this._allBlocks().filter(v=>(a||!v.archived)&&this._ofWho(v,o)&&s(v)&&(!t||Se(v.name).includes(t))).sort((v,_)=>+!!v.archived-+!!_.archived),h=this._buscaAgrupar(),u=this._buscaComo(h);return d`
      <section class="page">
        ${this._renderHead("Folhas",null)}
        <div class="busca-linha">
          <label class="search-box">
            ${f("search")}
            <input type="search" placeholder="Procurar" .value=${this._query} @input=${v=>this._query=v.target.value} enterkeyhint="search" aria-label="Procurar nas folhas" />
            ${this._query?d`<button class="icon-btn" @click=${()=>this._query=""} aria-label="Limpar">${f("x")}</button>`:b}
          </label>
          ${""}
          ${this._sel?b:d`<button type="button" class="dobrar-tudo" data-cabecas=".shelf-grp > .grp-h" data-escopo=".page" data-min="1" hidden></button>`}
        </div>
        ${this._renderSearchFilters(o,a,p.length?this._renderBuscaAgrupar(h,u):b)}
        ${p.length?this._renderSearchBlocks(p,e,u):b}
        ${t?this._sel?b:c.length?d`<p class="page-sub" style="margin-top:0">${le(c.length,"folha encontrada","folhas encontradas")}</p>
                <div class="panel" data-resultados>
                  ${c.map(v=>{let _=this._block(v.block),x=Oe(v.text),$=Ie(x)||"Folha sem t\xEDtulo";return d`<button class="result" data-resultado style=${this._cv(_)} @click=${()=>this._openPage(_.id,v.id)}>
                      <span class="dot"></span>
                      <span class="r-main">
                        <span class="r-title">${this._highlight(ye($,70),e)}</span>
                        <span class="r-snip">${this._highlight(this._snippet(x,$,t),e)}</span>
                        <span class="r-meta">${_.name}${_.archived?" \xB7 arquivado":""} · ${Co(v.updated,new Date(this._now))}</span>
                      </span>
                    </button>`})}
                </div>`:p.length?b:this._buscaNada("","",()=>this._query=""):p.length?b:d`<p class="page-sub" style="margin-top:0">Procure qualquer palavra em todas as folhas.</p>`}
        ${this._sel?this._renderSelBar(p):b}
      </section>
    `}_renderSearchFilters(e,t,a=b){let o=this._searchCat(),r=[this._filtrosVal(e,o),t?"Com arquivados":""].filter(Boolean).join(", ")||"Todos os blocos";return d`<div class="panel alto-lista">${this._renderFiltros("filtros",Dl,r,d`${this._renderWhoChips(e,qr)}
        ${this._renderCatChips(o,Or)}
        <div class="chip-row search-opts"><button class="pick ${t?"on":""}" aria-pressed=${t?"true":"false"} @click=${()=>{this._haptic("light"),se.set(Tr,!t),this.requestUpdate()}}>${f("archive")}<span>Incluir arquivados</span></button></div>`)}${a}</div>`}_renderFiltros(e,t,a,o){let r=qa(se.get(t));return d`<button type="button" class="filters-label" id=${e} tabindex="-1" aria-expanded=${r?"false":"true"} @click=${()=>{this._haptic("light"),se.set(t,!r),this.requestUpdate()}}>${f("sliders-horizontal","lbl-ic")}<span>Filtros</span>${r&&a?d`<span class="filters-val">· ${a}</span>`:b}</button>
      ${r?b:d`<div class="filtros" role="group" aria-labelledby=${e}>${o}</div>`}`}_filtrosVal(e,t){let a=[];return this._whoOn()&&a.push(e==="*"?"Todos":e),this._catsOn()&&t&&a.push(t==="sem"?"Sem categoria":(this._cat(t)||{}).name||""),a.filter(Boolean).join(", ")}_renderSearchBlocks(e,t,a=""){let o=this._sel,r=this._catsOn()&&this._cats().length>0||this._ownersOn(),s=o?e.filter(h=>o.has(h.id)).length:0,n=s>0&&s===e.length,l=o?d`<div class="sel-head on">
          <button class="icon-btn" @click=${()=>this._selEnd()} aria-label="Cancelar seleção">${f("x")}</button>
          <span class="sel-n">${s?le(s,"selecionado","selecionados"):"Selecionar"}</span>
          <button class="text-btn" data-sel-all @click=${()=>this._selAll(e,n)}>${f(n?"x":"square-check")}${n?"Nenhum":"Todos"}</button>
        </div>`:d`<div class="sel-head">
          <span class="sel-n">${le(e.length,"bloco","blocos")}</span>
          ${r?d`<button class="text-btn" data-sel-start @click=${()=>this._selStart()}>${f("list-checks")}Selecionar</button>`:b}
        </div>`,c=h=>d`<div class="panel shelf-list search-blocks" data-resultados>
        ${Qe(h,u=>u.id,u=>{let v=this._cat(u.category),_=[v?v.name:"",le(this._pagesOf(u.id).length,"folha","folhas"),this._owner(u)?`de ${this._owner(u)}`:"",u.archived?"arquivado":""].filter(Boolean).join(" \xB7 "),x=o&&o.has(u.id);return o?d`<button class="row block-row selr ${x?"on":""}" data-resultado style=${this._cv(u)} role="checkbox" aria-checked=${x?"true":"false"} @click=${()=>this._selToggle(u.id)}>
                  <span class="sel-mark ${x?"on":""}" aria-hidden="true">${f("check")}</span>
                  <span class="tile">${f("notebook")}</span>
                  <span class="grow"><span class="label">${this._highlight(u.name,t)}</span><span class="hint">${_}</span></span>
                </button>`:d`<div class="bl-linha" data-resultado style=${this._cv(u)}><button class="row block-row" @click=${()=>this._openPage(u.id)} @contextmenu=${$=>{r&&($.preventDefault(),this._selStart(u.id))}} aria-label="Abrir ${u.name}">
                  <span class="tile">${f("notebook")}</span>
                  <span class="grow"><span class="label">${this._highlight(u.name,t)}</span><span class="hint">${_}</span></span>
                  <span class="lapis-lugar"></span>${f("chevron-right","chev")}
                </button>${this._lapis(u,"na-linha")}</div>`})}
      </div>`,p=new Set(se.get(Mr,[])||[]);return d`${l}${this._shelfGroups(e,a).map(h=>{let u=`${a}:${h.k||"-"}`,v=p.has(u),_=h.cor?Le(be(h.cor)||be("grafite"),this._dark):"";return d`<section class="shelf-grp ${v?"shut":""}" data-grupo=${u}>
        <button type="button" class="grp-h" style=${_} tabindex="-1" aria-expanded=${v?"false":"true"} @click=${()=>{v?p.delete(u):p.add(u),se.set(Mr,[...p]),this.requestUpdate()}}><span class="tile">${f(h.ic)}</span><b>${h.nome}</b><span class="grp-n">${le(h.blocks.length,"bloco","blocos")}</span>${f("chevron-down","seta")}</button>
        ${v?b:c(h.blocks)}
      </section>`})}`}_buscaAgrupar(){return[...this._catsOn()&&this._cats().length?[["cat","Categoria","tag"]]:[],...this._whoOn()?[["quem","De quem \xE9","user-round"]]:[],...this._invAgrupar(),["nenhum","Nenhum","layout-grid"]]}_buscaComo(e=this._buscaAgrupar()){let t=se.get(Ar,"")||"",a=e.some(([o])=>o===t)?t:e[0][0];return a==="nenhum"?"":a}_renderBuscaAgrupar(e,t){if(e.length<2)return b;let a=qa(se.get(Sr)),o=t||"nenhum",r=(e.find(([s])=>s===o)||e[0])[1];return d`<div class="agrupar ${a?"fechado":""}">
      <button type="button" class="agrupar-l" id="buscar-agrupar" tabindex="-1" aria-expanded=${a?"false":"true"} @click=${()=>(se.set(Sr,!a),this.requestUpdate())}>${f("layers","lbl-ic")}<span>Agrupar por</span>${a?d`<span class="agrupar-val">· ${r}</span>`:b}${f("chevron-down","seta")}</button>
      ${a?b:d`<div class="seg agrupar-seg" role="radiogroup" aria-labelledby="buscar-agrupar" style="--n:${e.length}">
            ${e.map(([s,n,l])=>d`<button type="button" class=${o===s?"on":""} role="radio" aria-checked=${o===s?"true":"false"} @click=${()=>{this._haptic("light"),se.set(Ar,s),this.requestUpdate()}}>${f(l)}<span>${n}</span></button>`)}
          </div>`}
    </div>`}_renderSelBar(e){let t=e.filter(a=>this._sel.has(a.id)).length;return d`<div class="sel-bar"><button class="btn primary" data-sel-change ?disabled=${!t} @click=${()=>this._openBulk(e)}>${f("pencil")}${t?`Alterar ${le(t,"bloco","blocos")}`:"Alterar"}</button></div>`}_selStart(e=null){if(this._haptic("light"),!this._sel){this._sel=new Set(e?[e]:[]);try{history.pushState({...history.state||{},rvSel:!0},"")}catch{}}}_selEnd(){history.state&&history.state.rvSel?history.back():this._sel=null}_selToggle(e){this._haptic("light");let t=new Set(this._sel);t.has(e)?t.delete(e):t.add(e),this._sel=t}_selAll(e,t){this._haptic("light"),this._sel=new Set(t?[]:e.map(a=>a.id))}_openBulk(e){let t=e.filter(a=>this._sel.has(a.id)).map(a=>a.id);t.length&&this._openSheet("bulk",{ids:t,category:null,owner:null})}_renderBulkSheet(){let e=this._form,t=le(e.ids.length,"bloco","blocos"),a=this._cats(),o=this._ownersOn()?this._whoNames():[],r=(n,l,c,p=null,h=null)=>{let u=e[n]===l;return d`<button class="pick ${h?"list":""} ${u?"on":""}" role="radio" aria-checked=${u?"true":"false"} style=${h||b} @click=${()=>this._setForm({[n]:l})}>${p?f(p):h?d`<span class="dot"></span>`:b}<span>${c}</span></button>`},s=e.category!==null||e.owner!==null;return d`
      ${this._sheetHead(`Alterar ${t}`)}
      ${this._catsOn()&&a.length?d`<div class="field">
            <span class="flabel" id="bk-cat">${f("tag","lbl-ic")}Categoria</span>
            <div class="chip-row grid bulk-pick" role="radiogroup" aria-labelledby="bk-cat">
              ${r("category",null,"Manter")}${a.map(n=>r("category",n.id,n.name,null,this._cv(n)))}${r("category","","Sem categoria")}
            </div>
          </div>`:b}
      ${this._ownersOn()?d`<div class="field">
            <span class="flabel" id="bk-owner">${f("user-round","lbl-ic")}De quem é</span>
            <div class="chip-row grid bulk-pick" role="radiogroup" aria-labelledby="bk-owner">
              ${r("owner",null,"Manter")}${r("owner","","Todos","users")}${o.map(n=>r("owner",n,n,this._pessoaCor(n)?null:"user-round",this._pessoaCor(n)||null))}
            </div>
          </div>`:b}
      <div class="sheet-actions">
        <button class="btn primary" data-bulk-ok ?disabled=${!s} @click=${()=>this._applyBulk()}>${f("check")}Aplicar</button>
      </div>
    `}async _applyBulk(){let e=this._form,t=[];for(let o of e.ids){let r=this._block(o);if(!r)continue;let s={};e.category!==null&&(r.category||"")!==e.category&&(s.category=e.category),e.owner!==null&&!ze(r.owner||"",e.owner)&&(r.owner||e.owner)&&(s.owner=e.owner),Object.keys(s).length&&t.push({id:o,change:s,before:{category:r.category||"",owner:r.owner||""}})}if(await this._closeSheet(),!t.length)return this._showToast("Nada mudou.");let a=async o=>{for(let r of o)this._putBlock(await this.api.saveBlock({id:r.id,...r.change}))};try{await a(t)}catch(o){return this._showToast(`N\xE3o consegui alterar: ${o.message}`)}this._selEnd(),this._showToast(le(t.length,"bloco alterado","blocos alterados"),{label:"Desfazer",run:()=>a(t.map(o=>({id:o.id,change:Object.fromEntries(Object.keys(o.change).map(r=>[r,o.before[r]]))}))).catch(o=>this._showToast(`N\xE3o consegui desfazer: ${o.message}`))})}_snippet(e,t,a){let r=e.slice(e.indexOf(t)+t.length).replace(/\s+/g," ").trim()||"",s=Mo(r).indexOf(a);return s<=60?r.slice(0,160):`\u2026${r.slice(s-40,s+120)}`}_highlight(e,t){if(!t)return e;let a=Mo(e),o=Se(t);if(!o)return e;let r=[],s=0,n;for(;(n=a.indexOf(o,s))!==-1;)n>s&&r.push(e.slice(s,n)),r.push(d`<mark>${e.slice(n,n+o.length)}</mark>`),s=n+o.length;return s<e.length&&r.push(e.slice(s)),r}_configTabs(){return[["integracoes","Integra\xE7\xF5es","blocks","integra\xE7\xF5es"],["dados","Dados","archive","dados e backup"],["aparencia","Apar\xEAncia","palette","apar\xEAncia"],["opcoes","Op\xE7\xF5es","toggle-right","op\xE7\xF5es"]]}_configTab(){let e=this._configTabs(),t=this._view().tab;return e.some(a=>a[0]===t)?t:e[0][0]}_configPath(e){return e==="integracoes"?"/config":`/config/${e}`}_sideOn(){return!!this._sideWide&&!this._fullOn()}_moreRows(){let e=this._configTabs().map(o=>o[3]),t=`${e.slice(0,-1).join(", ")} e ${e[e.length-1]}.`,a=this._sideOn();return[...this._catsOn()?[["/categorias","tag","Categorias","Para agrupar os blocos, cada uma com a sua cor."]]:[],["/graficos","chart-column","Gr\xE1ficos","Blocos parados, h\xE1bito de escrita e listas por marcar."],["/relatorio","clipboard-list","Relat\xF3rio","Os blocos e as folhas, para imprimir ou salvar em PDF."],["/config","settings-2","Configura\xE7\xF5es",t[0].toUpperCase()+t.slice(1)],["/sobre","info","Sobre","CorrerIA Code, os apps e o GitHub."]].filter(([o])=>!(a&&Ol.includes(o)))}_memoriaIaCall(e,t={}){return this.api.memoriaIa(e,t)}_secHead(e,t,a=null){return d`<div class="mais-head"><span class="mais-ic" aria-hidden="true">${f(e)}</span><h2>${t}</h2></div>${a?d`<p class="panel-lead">${a}</p>`:b}`}_renderFoot(){return d`<p class="foot"><b>Memor<span class="ia">IA</span></b><br />v${this._version} · Cadernos de anotação que abrem na hora certa.</p>`}_renderMore(){return d`
      <section class="page">
        ${this._renderHead("Mais",null)}
        <div class="panel more-menu" role="navigation" aria-label="Mais">
          <ul>
            ${this._moreRows().map(([e,t,a,o])=>d`<li>
                <button class="more-row" @click=${()=>this._openFromMenu(e)}>
                  <span class="mais-ic" aria-hidden="true">${f(t)}</span>
                  <span class="mb"><b>${a}</b><span>${o}</span></span>
                  ${f("chevron-right","chev")}
                </button>
              </li>`)}
          </ul>
        </div>
        ${this._renderFoot()}
      </section>
    `}_renderConfig(){let e=this._configTabs(),t=this._configTab(),a=s=>{s!==t&&(this._haptic("light"),this._go(this._configPath(s),!0,history.state&&history.state.rvUp?{rvUp:!0}:null))},o,r=this._buscando("config");return r||this._cfgTodas?o=d`${this._renderInventarioPanel()} ${this._renderCorreriaPanel()} ${this._renderAiPanel()} ${this._aiOn()&&this.api.memoriaIa?this._renderMemoriaIa():b} ${this._aiOn()&&this.api.voiceStatus?this._renderVoicePanel():b}
        ${this._aiOn()?this._renderUsage():b} ${this._renderSensorPanel()} ${this._renderDataPanel()} ${this._renderAppearanceTab()} ${this._renderOptionsTab()}`:t==="integracoes"?o=d`${this._renderInventarioPanel()} ${this._renderCorreriaPanel()} ${this._renderAiPanel()} ${this._aiOn()&&this.api.memoriaIa?this._renderMemoriaIa():b} ${this._aiOn()&&this.api.voiceStatus?this._renderVoicePanel():b}
        ${this._aiOn()?this._renderUsage():b} ${this._renderSensorPanel()}`:t==="dados"?o=this._renderDataPanel():t==="aparencia"?o=this._renderAppearanceTab():o=this._renderOptionsTab(),d`
      <section class="page config-page">
        ${this._renderHead("Configura\xE7\xF5es",null,!0)}
        ${this._buscaCampo("config","Procurar",!1,d`<button type="button" class="dobrar-tudo" data-cabecas=".panel > .mais-head" data-escopo=".page" data-todas hidden></button>`)}${this._buscaNada("config","config-nada")}
        ${r?d`<div class="config-tudo cfg-pares">${o}</div>`:d`<div class="tabs-wrap"><div class="seg compact more-tabs" role="tablist" aria-label="Seções de Configurações" @scroll=${()=>this._markTabs()}>
          ${e.map(([s,n,l])=>d`<button class=${t===s?"on":""} role="tab" aria-selected=${t===s?"true":"false"} @click=${()=>a(s)}>${f(l)}<span>${n}</span></button>`)}
        </div><span class="tabs-fim esq" aria-hidden="true">${f("chevron-left")}</span><span class="tabs-fim dir" aria-hidden="true">${f("chevron-right")}</span></div>
        <div class="cfg-pares" role="tabpanel" aria-label=${e.find(s=>s[0]===t)[1]}>${o}</div>`}
      </section>
    `}_buscaConfig(){let e=this.renderRoot&&this.renderRoot.querySelector(".config-page .config-tudo"),t=this.renderRoot&&this.renderRoot.querySelector("#config-nada"),a=!e||this._buscaCartoes(e,"config");t&&(t.hidden=a||!this._buscando("config"))}_switch(e,t,a){return d`<label class="switch"><input type="checkbox" switch role="switch" .checked=${e} @change=${a} aria-label=${t} /><span class="track"></span></label>`}_renderAppearanceTab(){let e=this._accentDaily(),t=e?this._accent().id:this._app("accent","lilas");return d`
      <div class="panel">
        ${this._secHead("contrast","Tema","Cada aparelho guarda a sua escolha.")}
        ${Fs({theme:this._theme,onTheme:a=>this._setTheme(a),icon:f})}
      </div>
      <div class="panel">
        ${this._secHead("palette","Cor do app","Vale para todos os aparelhos. Num bloco, vale a cor dele.")}
        <div class="row switch-row daily-row">
          <div class="grow"><div class="label">${f("calendar-days","lbl-ic")}Cor do dia</div><div class="hint">Muda a cor do app todo dia.</div></div>
          ${this._switch(e,"Cor do dia",a=>this._saveSettings({app:{accent_daily:a.target.checked?null:!1}}))}
        </div>
        ${Da({palette:tt,value:t,onPick:a=>this._saveSettings({app:{accent:a,accent_daily:!1}})})}
      </div>
      <div class="panel">
        ${this._secHead("pen-line","Letra de m\xE3o")}
        <div class="row switch-row">
          <div class="grow"><div class="label">${f("pen-line","lbl-ic")}Folhas com letra de mão</div><div class="hint" style="white-space:normal">Como num caderno de verdade.</div></div>
          ${this._switch(this._app("hand",!0),"Letra de m\xE3o",a=>this._saveSettings({app:{hand:a.target.checked}}))}
        </div>
      </div>
    `}_renderOptionsTab(){let e=Ne(this._data),t=this._catsOn(),a=this._ownersOn(),o=this._app("view","caderno"),r=(s,n,l)=>d`<button role="radio" aria-checked=${o===s?"true":"false"} class=${o===s?"on":""}
      @click=${()=>this._saveSettings({app:{view:s==="rolar"?"rolar":null}})}>${f(l)}${n}</button>`;return d`<div class="panel" id="modo-ver">
      ${this._secHead("book-open","Modo de ver")}
      <div class="row" style="display:block">
        <div class="label">${f("book-open","lbl-ic")}As folhas</div>
        <div class="seg view-seg" role="radiogroup" aria-label="Modo de ver">${r("caderno","Caderno","notebook")}${r("rolar","Rolar","file-text")}</div>
        <div class="hint view-hint">${o==="rolar"?"As folhas uma embaixo da outra: a tela rola.":"Uma folha de cada vez, como num caderno."}</div>
      </div>
      ${""}
      <div class="row switch-row">
        <div class="grow"><div class="label">${f("maximize","lbl-ic")}Tela cheia</div><div class="hint" style="white-space:normal">Um botão no alto mostra só a folha, na tela toda, como numa TV.</div></div>
        ${this._switch(this._fullAllowed(),"Tela cheia",s=>this._saveSettings({app:{full_off:s.target.checked?null:!0}}))}
      </div>
    </div>
    <div class="panel" id="organizar">
      ${this._secHead("library","Blocos")}
      <div class="row switch-row">
        <div class="grow"><div class="label">${f("tag","lbl-ic")}Usar categorias</div><div class="hint" style="white-space:normal">Separe os blocos por assunto, cada um com a sua cor.</div></div>
        ${this._switch(t,"Usar categorias",s=>this._saveSettings({app:{cats_off:s.target.checked?null:!0}}))}
      </div>
      <div class="row switch-row">
        <div class="grow"><div class="label">${f("users","lbl-ic")}Controle por pessoa</div><div class="hint" style="white-space:normal">Cada bloco tem dono, e cada pessoa vê os seus no Agora.</div></div>
        ${this._switch(a,"Controle por pessoa",s=>this._saveSettings({app:{owners_off:s.target.checked?null:!0}}))}
      </div>
    </div>
    <div class="panel" id="periodos">
      ${this._secHead("sun-moon","Per\xEDodos do dia","Os blocos de um per\xEDodo abrem sozinhos a partir desse hor\xE1rio.")}
      ${Ue.map(s=>d`<div class="row">
          <span class="tile" style=${Le(this._accent(),this._dark)}>${f(s.icon)}</span>
          <div class="grow"><div class="label">${s.label}</div><div class="hint">começa às</div></div>
          ${this._timeSelect(e[s.id],`Come\xE7o da ${s.label}`,n=>this._saveSettings({periods:{[s.id]:n}}))}
        </div>`)}
    </div>
    ${this._renderShortcut()}`}_renderShortcut(){return this._atalho?d`<div class="panel shortcut" id="atalho">
      ${this._secHead("smartphone","Atalho no celular","Um \xEDcone na tela inicial do celular que abre o MemorIA direto.")}
      <ol class="steps">
        <li>No app do Home Assistant: <b>Configurações › Aplicativo complementar › Gerenciar atalhos</b>.</li>
        <li>Em <b>Atalho fixado</b>, escolha o tipo <b>Painel</b> e cole o <b>Caminho</b> abaixo.</li>
      </ol>
      <label class="field">
        <span class="flabel">${f("smartphone","lbl-ic")}Caminho</span>
        <span class="copy-row"
          ><input type="text" id="mm-atalho" readonly .value=${this._atalho} @focus=${e=>e.target.select()} /><button
            type="button"
            class="btn outline"
            @click=${()=>this._copyShortcut()}
          >
            ${f("copy")}Copiar
          </button></span
        >
      </label>
    </div>`:b}async _copyShortcut(){let e=this.renderRoot.querySelector("#mm-atalho");try{await navigator.clipboard.writeText(e.value),this._showToast("Caminho copiado")}catch{e.focus(),e.select(),this._showToast("Toque e segure no texto para copiar")}}_renderInventarioPanel(){let e=this._rooms||{},t=this._roomsOn(),a=this._equipsOn(),o=(e.comodos||[]).length,r=(e.itens||[]).length,s=b;if(t||a){let l=!!this._roomsBusy,c=[t&&o?le(o,"c\xF4modo","c\xF4modos"):"",a&&r?le(r,"equipamento","equipamentos"):""].filter(Boolean).join(" \xB7 "),p=l?"off":c?e.erro?"warn":"ok":"bad",h=l?"Verificando\u2026":c||(e.encontrado?"Nada cadastrado":"InventarIA n\xE3o encontrado"),u=l?"":e.erro||(c?"":e.encontrado?"Cadastre os c\xF4modos e os itens no InventarIA.":"Instale ou atualize o InventarIA neste Home Assistant.");s=d`<div class="sub-op"><div class="sub-box"><div class="ai-state ${p}"><span class="dot"></span><div><b>${h}</b>${u?d`<span>${u}</span>`:b}</div></div>
        <div class="ai-actions"><button class="btn outline" ?disabled=${l} @click=${()=>this._refreshRooms()}>${f("rotate-ccw")}Verificar de novo</button></div></div></div>`}let n=(l,c,p,h,u)=>d`<div class="row switch-row">
      <div class="grow"><div class="label">${f(c,"lbl-ic")}${l}</div><div class="hint" style="white-space:normal">${h}</div></div>
      ${this._switch(p,l,v=>this._toggleInv(u,v.target.checked))}
    </div>`;return d`<div class="panel" id="inventario">
      ${this._secHead("house","InventarIA","Para ligar um bloco a um c\xF4modo ou a um equipamento da casa.")}
      ${n("C\xF4modos do InventarIA","door-open",t,"Cada bloco pode ter c\xF4modos, e Blocos agrupa por c\xF4modo.","rooms_on")}
      ${n("Equipamentos do InventarIA","package",a,"Cada bloco pode ser de um equipamento. O InventarIA mostra as anota\xE7\xF5es na ficha do equipamento.","equips_on")}
      ${(t||a)&&(!e.encontrado||e.bens)?n("Bens do InventarIA","car",this._app("bens_on",!1)===!0,"Um bloco pode ser de um bem, como a casa ou o carro.","bens_on"):b}
      ${(t||a)&&e.encontrado&&!e.erro&&!e.bens?d`<div class="row" id="inv-bens-motivo">
            <div class="grow"><div class="label">${f("car","lbl-ic")}Bens do InventarIA</div><div class="hint" style="white-space:normal">O InventarIA não está compartilhando os bens: ligue em InventarIA › Configurações › Opções › Usar bens.</div></div>
          </div>`:b}
      ${s}
    </div>`}async _toggleInv(e,t){await this._saveSettings({app:{[e]:t?!0:null}}),await this._refreshRooms()}async _refreshRooms(){if(this.api.rooms){this._roomsBusy=!0,this.requestUpdate();try{this._rooms=await this.api.rooms(!0)}catch{}this._roomsBusy=!1,this.requestUpdate()}}_renderCorreriaPanel(){let e=this._app("correria",!1)===!0,t=this._correria&&this._correria.ultimo,a="";if(t&&t.em){let o=new Date(t.em);if(!Number.isNaN(o.getTime())){let r=new Date(this._now),s=Math.round((new Date(r.getFullYear(),r.getMonth(),r.getDate())-new Date(o.getFullYear(),o.getMonth(),o.getDate()))/864e5),n=s===0?"hoje":s===1?"ontem":`em ${String(o.getDate()).padStart(2,"0")}/${String(o.getMonth()+1).padStart(2,"0")}`;a=`${t.cliente||"CorrerIA"} usou ${n} \xE0s ${Ca(o)}`}}return d`<div class="panel" id="correria">
      ${this._secHead("zap","CorrerIA")}
      <div class="row switch-row">
        <div class="grow"><div class="label">${f("zap","lbl-ic")}Usar com o CorrerIA</div><div class="hint" style="white-space:normal">Veja e mude os seus blocos pela Conversa do CorrerIA, pelo WhatsApp ou por outra IA.</div></div>
        ${this._switch(e,"Usar com o CorrerIA",o=>this._saveSettings({app:{correria:o.target.checked?!0:null}}))}
      </div>
      ${e?d`<div class="sub-op"><div class="sub-box"><div class="ai-state ${a?"ok":"off"} correria-uso"><span class="dot"></span><div>${a?d`<b>${a}</b>`:d`<b>Nenhum pedido</b><span>Faça um pedido na Conversa do CorrerIA.</span>`}</div></div></div></div>`:b}
    </div>`}_renderSensorPanel(){let e=this._app("sensor",!0);return d`<div class="panel" id="sensor">
      ${this._secHead("activity","Sensores no Home Assistant")}
      <div class="row switch-row">
        <div class="grow"><div class="label">${f("activity","lbl-ic")}Criar sensores</div><div class="hint" style="white-space:normal">O que o MemorIA acompanha aparece no Home Assistant, para usar em painéis e automações.</div></div>
        ${this._switch(e,"Criar sensores",t=>this._saveSettings({app:{sensor:t.target.checked}}))}
      </div>
      ${e?d`<div class="sub-op"><div class="sub-box sensor-list">
            ${[["sensor.memoria_agora","o bloco e a folha do momento"],["sensor.memoria_proximo","a hora do pr\xF3ximo bloco ou folha com hor\xE1rio"],["sensor.memoria_dias_sem_escrever","os dias sem escrever"],...this._aiOn()?[["sensor.memoria_ia_hoje","pedidos \xE0 IA hoje"]]:[]].map(([t,a])=>d`<div class="sensor-row"><code>${t}</code><span>${a}</span></div>`)}
          </div></div>`:b}
    </div>`}_renderCategories(){let e=this._cats(),t=this._blocks(),a=e.filter(c=>!c.inactive&&this._casa("cats",c.name)),o=e.filter(c=>c.inactive&&this._casa("cats",c.name)),r=this._buscando("cats"),s=(c,p,h)=>d`<div class="mais-head"><span class="mais-ic" aria-hidden="true">${f(c)}</span><h2>${p}</h2><small class="mh-count">${h}</small></div>`,n=d`<button type="button" class="dobrar-tudo" data-cabecas=".cats-panel > .mais-head" data-escopo=".page" data-min="1" hidden></button>`,l=c=>{let p=t.filter(v=>v.category===c.id),h=this._data.blocks.filter(v=>v.archived&&v.category===c.id).length,u=[p.length?`${le(p.length,"bloco","blocos")}: ${p.map(v=>v.name).join(", ")}`:h?"":"Nenhum bloco",h?le(h,"arquivado","arquivados"):""].filter(Boolean).join(" \xB7 ");return d`<button class="row cat-row" data-resultado style=${Le(be(c.color)||be("grafite"),this._dark)} @click=${()=>this._openCategorySheet(c)}>
        <span class="tile">${f("tag")}</span>
        <div class="grow"><div class="label">${c.name}</div><div class="hint">${u}</div></div>
        ${f("chevron-right","chev")}
      </button>`};return d`<section class="page">
      ${this._renderHead("Categorias",null,!0)}
      ${e.length>1?this._buscaCampo("cats","Procurar categoria",!a.length&&!o.length,n):e.length?d`<div class="dobrar-linha">${n}</div>`:b}
      ${a.length||!r?d`<section class="panel cats-panel" id="cats-ativas" data-resultados>
            ${e.length?s("tag","Ativas",a.length):b}
            ${e.length?a.length?Qe(a,c=>c.id,l):d`<div class="row"><div class="hint">Nenhuma categoria ativa.</div></div>`:d`<div class="empty"><div class="em-icon">${f("tag")}</div><h3>Agrupe os blocos</h3><p>Por exemplo Trabalho, Casa e Estudos. Em Blocos, filtre por categoria.</p></div>`}
            ${e.length?b:d`<div class="btn-row nova-fim"><button class="btn nova nova-cat" @click=${()=>this._openCategorySheet(null)}>${f("plus")}Nova categoria</button></div>`}
          </section>`:b}
      ${o.length?d`<section class="panel cats-panel inativas ${r?"buscando":""}" id="cats-inativas" data-inicio-fechado data-resultados>${s("eye-off","Inativas",o.length)}${Qe(o,c=>c.id,l)}</section>`:b}
    </section>`}_renderAbout(){return d`<section class="page">
      ${this._renderHead("Sobre",null,!0)} ${Ds({app:"MemorIA",version:this._version})}
    </section>`}_renderDataPanel(){let e=this._backups,t={csv:"sheet",json:"braces",zip:"archive"},a=this._dadosNaoAbriu(),o=(r,s,n,l)=>d`<li>
      <div class="ot"><b>${f(t[r],"lbl-ic")}${s}</b><span>${n}</span></div>
      ${a?d`<button class="btn outline sm" disabled>${f("download")}${l}</button>`:d`<a class="btn outline sm" href=${this.api.exportUrl(r)||"#"} download @click=${c=>this._export(r,c)}>${f("download")}${l}</a>`}
    </li>`;return d`<div id="dados" class="cfg-junto">
      ${this._dadosCard(!0)}
      <div class="panel">
        ${this._secHead("download","Exportar")}
        <ul class="opts">
          ${o("csv","Planilha (CSV)","Abre no Excel e no Google Planilhas, com uma folha por linha.","Baixar CSV")}
          ${o("json","Dados completos (JSON)","Todos os campos, para backup ou para outro sistema.","Baixar JSON")}
          ${o("zip","Tudo (ZIP)","Um arquivo de texto por bloco, a planilha e os dados completos.","Baixar ZIP")}
        </ul>
      </div>
      <div class="panel">
        ${this._secHead("archive","Backup na pasta share","Uma c\xF3pia completa do app, para restaurar quando precisar.")}
        <div class="btn-row sec-actions two">
          <button class="btn primary sm" ?disabled=${a||this._busy==="backup"||e&&e.available===!1} @click=${()=>this._createBackup()}>${f("archive")}${this._busy==="backup"?"Criando\u2026":"Criar backup"}</button>
          <button class="btn outline sm" @click=${()=>this._openBackups()}>${f("archive-restore")}Ver backups</button>
        </div>
        ${e&&e.available===!1?d`<p class="data-note">O app não consegue gravar na pasta do Home Assistant onde ficam os backups. Confira se há espaço livre e reinicie o MemorIA em Configurações › Aplicativos do Home Assistant.</p>`:b}
      </div>
      <div class="panel">
        ${this._secHead("upload","Importar","Um .zip ou .json exportado pelo MemorIA. Antes, o app guarda uma c\xF3pia do que existe hoje.")}
        <div class="btn-row sec-actions"><button class="btn outline sm" @click=${()=>this._pickImport()}>${f("upload")}Escolher arquivo</button></div>
      </div>
      <div class="panel">
        ${this._secHead("archive-restore","Vers\xF5es anteriores","O app guarda uma c\xF3pia sozinho enquanto voc\xEA usa e antes de importar, restaurar ou come\xE7ar do zero.")}
        <div class="btn-row sec-actions"><button class="btn outline sm" @click=${()=>this._openVersions()}>${f("archive-restore")}Ver versões</button></div>
      </div>
      <div class="panel" id="onde">
        ${this._secHead("database","Onde ficam os dados","Os backups do Home Assistant guardam os blocos, as folhas, os ajustes e as vers\xF5es anteriores.")}
      </div>
      <div class="panel">
        ${this._secHead("trash","Come\xE7ar do zero","Apaga os blocos e as folhas. As categorias, os hor\xE1rios e os ajustes ficam. Antes, o app guarda uma c\xF3pia em Vers\xF5es anteriores.")}
        <div class="btn-row sec-actions"><button class="btn danger sm" @click=${()=>this._confirmErase()}>${f("trash")}Apagar tudo</button></div>
      </div>
    </div>`}_renderAiPanel(){let e=this._ai||{},t=e.entities||[],a=this._app("ai_entity",""),o=this._app("ai_photos",""),r=this._aiChecking?"off":e.ready&&e.images?"ok":e.ready?"warn":"bad",s=this._aiChecking?"Verificando\u2026":e.ready&&e.images?"Pronta para ler fotos":e.ready?"S\xF3 l\xEA mensagens":"N\xE3o configurada",n="";e.ready&&(n=`Usando ${e.using.name}${a?"":", a IA padr\xE3o do Home Assistant"}.`,e.photos&&(n+=` Para fotos, ${e.photos.name}.`)),e.sem_ia?n=`Nenhuma IA no Home Assistant. ${t.length?"Escolha uma na lista abaixo.":"Siga os passos abaixo."}`:e.reason&&(n=`${n} ${e.reason}`.trim());let l=this._aiOn(),c=d`${this._secHead("sparkles","IA","Usa a IA do Home Assistant ou o Claude e o Gemini pelo CorrerIA.")}
      <div class="row switch-row ai-switch">
        <div class="grow"><div class="label">${f("sparkles","lbl-ic")}Usar IA</div><div class="hint" style="white-space:normal">A IA organiza o que você fala, lê fotos e mensagens e conversa com você.</div></div>
        ${this._switch(l,"Usar IA",p=>this._setAiOn(p.target.checked))}
      </div>`;return l?d`<div class="panel" id="leitura-ia">
      ${c}
      <div class="sub-op"><div class="sub-box">
      <div class="ai-state ${r}"><span class="dot"></span><div><b>${s}</b>${n?d`<span>${n}</span>`:b}</div></div>
      ${t.length||a||o?d`<label class="field">
              <span class="flabel">${f("message-circle","lbl-ic")}Para conversar</span>
              <select class="select" aria-label="IA para conversar" @change=${p=>this._chooseAi(p.target.value)}>
                <option value="" ?selected=${!a}>Padrão do Home Assistant</option>
                ${t.map(p=>d`<option value=${p.id} ?selected=${p.id===a}>${p.name}${p.available?"":" (indispon\xEDvel)"}</option>`)}
                ${""}
                ${a&&!t.some(p=>p.id===a)?d`<option value=${a} selected>${Lo(a)}</option>`:b}
              </select>
            </label>
            <label class="field">
              <span class="flabel">${f("scan-text","lbl-ic")}Para ler fotos e PDFs</span>
              <select class="select" aria-label="IA para ler fotos e PDFs" @change=${p=>this._chooseAi(p.target.value,"ai_photos")}>
                <option value="" ?selected=${!o}>Igual à de conversar</option>
                ${t.filter(p=>p.images||p.id===o).map(p=>d`<option value=${p.id} ?selected=${p.id===o}>${p.name}${p.available?"":" (indispon\xEDvel)"}</option>`)}
                ${o&&!t.some(p=>p.id===o)?d`<option value=${o} selected>${Lo(o)}</option>`:b}
              </select>
            </label>`:b}
      ${e.ready&&e.images?b:d`<div class="steps-box">
            <b>Como configurar</b>
            <ol class="steps">
              <li>No Home Assistant, abra Configurações › Dispositivos e serviços › Adicionar integração.</li>
              <li>Escolha a IA: Anthropic para o Claude, OpenAI, Google Gemini ou Ollama, que roda em casa e é de graça. Cole a chave quando o Home Assistant pedir.</li>
              <li>Na integração, adicione uma tarefa de IA. Para ler fotos, escolha um modelo que entenda imagens.</li>
              <li>Volte aqui e escolha essa IA na lista.</li>
            </ol>
          </div>`}
      </div></div>
      ${""}
      <div class="ai-actions"><button class="btn outline" ?disabled=${this._aiChecking} @click=${()=>this._refreshAi()}>${f("rotate-ccw")}Verificar de novo</button></div>
    </div>`:d`<div class="panel" id="leitura-ia">${c}</div>`}_passoFalar(){let e=this._form||{};return this._sheet==="new"&&(e.step==="voice"||e.step==="loading"&&e.prevStep==="voice")}_renderSheet(){if(!this._sheet)return b;let e=b;this._sheet==="block"?e=this._renderBlockSheet():this._sheet==="category"?e=this._renderCategorySheet():this._sheet==="link"?e=this._renderLinkSheet():this._sheet==="chat"?e=this._renderChatSheet():this._sheet==="pagemenu"?e=this._renderPageMenu():this._sheet==="new"?e=this._renderNewSheet():this._sheet==="confirm"?e=this._renderConfirm():this._sheet==="versions"?e=this._renderVersions():this._sheet==="backups"?e=this._renderBackups():this._sheet==="bulk"?e=this._renderBulkSheet():this._sheet==="graficos"&&(e=ss(this,f));let t=this._passoFalar();return d`
      <div class="scrim ${this._sheet==="chat"?"chat-scrim":""}" @click=${()=>this._sheetBack()}></div>
      <div class="sheet ${Nl.has(this._sheet)&&!t?"larga":""} ${t?"falar":""} ${this._sheet==="chat"?"sheet-chat":""}" tabindex="-1" role="dialog" aria-modal="true" @keydown=${a=>a.key==="Escape"&&this._sheetBack()}>
        ${e}
      </div>
      ${this._renderSair()}
    `}_sheetHead(e,t,a=""){return d`<div class="sheet-head">
      ${t?d`<button class="icon-btn back" @click=${t} aria-label="Voltar">${f("chevron-left")}</button>`:b}
      <h3 class="display">${f(a||Ll(e),"sh-ic")}${e}</h3>
      <button class="icon-btn" tabindex="-1" @click=${()=>this._sheetBack()} aria-label="Fechar">${f("x")}</button>
    </div>`}_timeSelect(e,t,a){let o=We(e)||"",r=Array.from({length:48},(s,n)=>`${Gt(n>>1)}:${n%2?"30":"00"}`);return o&&!r.includes(o)&&(r.push(o),r.sort()),d`<select class="select time-select" aria-label=${t} @change=${s=>We(s.target.value)&&a(We(s.target.value))}>
      ${r.map(s=>d`<option value=${s} ?selected=${s===o}>${s}</option>`)}
    </select>`}_timePicker(e,t="Hor\xE1rio"){let a=s=>s.closest(".add-time-wrap").querySelectorAll("select"),o=s=>{let[n,l]=a(s.currentTarget);n.value="",l.value="",this._tpHour="",window.__selectSheet&&window.__selectSheet.open&&window.__selectSheet.open(n)},r=this._tpHour||"00";if(this._tpTyping===t){let s=n=>{let l=We(Nr(n.value));if(!l){this._showToast("Escreva o hor\xE1rio, como 07:10"),n.focus();return}this._tpTyping="",this.requestUpdate(),e(l)};return d`<span class="add-time-wrap"><span class="tp-digitar">
        <input class="tp-input" type="text" inputmode="numeric" maxlength="5" placeholder="07:10" aria-label="Horário" enterkeyhint="done"
          @input=${n=>n.target.value=Nr(n.target.value)}
          @keydown=${n=>{je(n)?(n.preventDefault(),s(n.target)):n.key==="Escape"&&(this._tpTyping="",this.requestUpdate())}} />
        <button class="icon-btn tp-ok" aria-label="Pôr o horário" @click=${n=>s(n.currentTarget.parentElement.querySelector("input"))}>${f("check")}</button>
        <button class="icon-btn tp-x" aria-label="Cancelar" @click=${()=>(this._tpTyping="",this.requestUpdate())}>${f("x")}</button>
      </span></span>`}return d`<span class="add-time-wrap"><button class="pick add-time" @click=${o}>${f("plus")}<span>${t}</span></button>
      <select class="tp-box" tabindex="-1" aria-label="Hora" @change=${s=>{if(s.target.value==="digitar"){s.target.value="",this._tpTyping=t,this.requestUpdate(),this.updateComplete.then(()=>{let l=this.renderRoot.querySelector(".tp-input");l&&l.focus()});return}this._tpHour=s.target.value,this.requestUpdate();let n=a(s.target)[1];this.updateComplete.then(()=>window.__selectSheet&&window.__selectSheet.open(n))}}><option value="" hidden selected></option><option value="digitar">Digitar o horário</option>${Array.from({length:24},(s,n)=>d`<option value=${Gt(n)}>${Gt(n)}h</option>`)}</select>
      <select class="tp-box" tabindex="-1" aria-label="Minutos" @change=${s=>{let n=We(`${this._tpHour}:${s.target.value}`),[l,c]=a(s.target);l.value="",c.value="",n&&e(n)}}><option value="" hidden selected></option>${Array.from({length:12},(s,n)=>d`<option value=${Gt(n*5)}>${r}:${Gt(n*5)}</option>`)}</select>
    </span>`}_nbOn(){return this._app("correria",!1)===!0&&!!(this._notebook&&this._notebook.conectado)}_renderNotebookRows(e){let t=(this._notebook.blocos||{})[e.id],a=t?t.estado==="erro"?"bad":t.estado==="fila"?"off":"ok":"";return d`<div class="row nb-row">
        <div class="grow">
          <div class="label">${f("send","lbl-ic")}Gemini Notebook</div>
          <div class="hint" style="white-space:normal">Guarda o texto das folhas deste bloco no seu notebook do Google.</div>
          ${e.nb&&t?d`<div class="nb-status ${a}" role="status"><span class="dot"></span>${t.texto}</div>`:b}
        </div>
        <label class="switch"><input type="checkbox" switch role="switch" .checked=${!!e.nb} @change=${o=>this._setForm({nb:o.target.checked})} aria-label="Gemini Notebook" /><span class="track"></span></label>
      </div>
      ${e.nb?d`<div class="row sub-row">
            <div class="grow">
              <div class="label">${f("rotate-ccw","lbl-ic")}Mandar de novo quando mudar</div>
              <div class="hint" style="white-space:normal">Toda semana, se o bloco mudou, manda o texto de novo. Cada envio entra no notebook como uma cópia nova; as antigas ficam lá até você apagar.</div>
            </div>
            <label class="switch"><input type="checkbox" switch role="switch" .checked=${!!e.nbAuto} @change=${o=>this._setForm({nbAuto:o.target.checked})} aria-label="Mandar de novo quando mudar" /><span class="track"></span></label>
          </div>`:b}`}async _nbMandar(e){try{this._notebook=await this.api.notebookMandar(e),this._showToast("Na fila do CorrerIA para o Gemini Notebook")}catch(t){this._showToast(`N\xE3o consegui mandar: ${t.message}`)}}_renderBlockSheet(){let e=this._form,t=Ne(this._data),a=o=>this._setForm({periods:e.periods.includes(o)?e.periods.filter(r=>r!==o):[...e.periods,o]});return d`
      ${this._sheetHead(e.id?"Ajustes do bloco":"Novo bloco")}
      <label class="field">
        <span class="flabel">${f("pencil","lbl-ic")}Nome</span>
        <input type="text" maxlength="60" .value=${e.name} placeholder="Ex.: Diário, Treino, Trabalho" @input=${o=>this._setForm({name:o.target.value})} @keydown=${o=>je(o)&&this._saveBlockSheet()} />
      </label>
      ${this._catsOn()?d`<div class="field">
        <span class="flabel">${f("tag","lbl-ic")}Categoria</span>
        <div class="chip-row grid cat-pick">
          <button class="pick ${!e.category&&e.newCat==null?"on":""}" @click=${()=>this._setForm({category:"",newCat:null})}>${f("x")}<span>Sem categoria</span></button>
          ${this._cats().filter(o=>!o.inactive||o.id===e.category).map(o=>d`<button class="pick list ${e.category===o.id&&e.newCat==null?"on":""}" style=${Le(be(o.color)||be("grafite"),this._dark)} @click=${()=>this._setForm({category:o.id,newCat:null})}><span class="dot"></span><span>${o.name}</span></button>`)}
          <button class="pick ${e.newCat!=null?"on":""}" @click=${()=>{this._setForm({newCat:e.newCat==null?"":e.newCat}),this.updateComplete.then(()=>{let o=this.renderRoot.querySelector(".new-cat input");o&&o.focus()})}}>${f("plus")}<span>Nova</span></button>
        </div>
        ${e.newCat!=null?d`<label class="new-cat"><input type="text" maxlength="40" .value=${e.newCat} placeholder="Nome da nova categoria" aria-label="Nome da nova categoria" @input=${o=>this._setForm({newCat:o.target.value})} @keydown=${o=>je(o)&&this._saveBlockSheet()} /></label>`:b}
      </div>`:b}
      ${this._ownersOn()?this._renderOwnerPick(e):b}
      ${this._renderInvFields(e)}
      <div class="field">
        <span class="flabel">${f("palette","lbl-ic")}Cor da capa</span>
        ${Da({palette:tt,value:e.color,rotulo:"Cor da capa",onPick:o=>this._setForm({color:o})})}
      </div>
      <div class="field">
        <span class="flabel">${f("notebook-text","lbl-ic")}Folha</span>
        <div class="papers">
          ${Di.map(o=>d`<button class="paper-opt ${e.paper===o?"on":""}" @click=${()=>this._setForm({paper:o})}><span class="sw-paper ${o}"></span>${ql[o]}</button>`)}
        </div>
      </div>
      <div class="field" data-vazio="Nunca">
        <span class="flabel">${f("clock","lbl-ic")}Quando abrir sozinho</span>
        <div class="chip-row grid periods-pick">
          ${Ue.map(o=>d`<button class="pick ${e.periods.includes(o.id)?"on":""}" aria-pressed=${e.periods.includes(o.id)?"true":"false"} @click=${()=>a(o.id)}>${f(o.icon)}<span>${o.label}</span><small class="pick-sub">${t[o.id]}</small></button>`)}
        </div>
        <div class="time-list">
          ${e.times.map(o=>d`<span class="time-chip">${o}<button aria-label="Tirar ${o}" @click=${()=>this._setForm({times:e.times.filter(r=>r!==o)})}>${f("x")}</button></span>`)}
          ${e.times.length<24?this._timePicker(o=>this._setForm({times:[...new Set([...e.times,o])].sort()}),e.times.length?"Outro hor\xE1rio":"Hor\xE1rio exato"):b}
        </div>
      </div>
      ${e.periods.length||e.times.length?this._durPick(e.dur||0,o=>this._setForm({dur:o})):b}
      ${""}
      ${e.id?d`<div class="field block-opts">
            <span class="flabel">${f("sliders-horizontal","lbl-ic")}Opções</span>
            <div class="opt-rows">
              <div class="row">
                <div class="grow">
                  <div class="label">${f("archive","lbl-ic")}Arquivar</div>
                  <div class="hint">Fica em Arquivados, no fim de Blocos, e não abre sozinho. Nada é apagado.</div>
                </div>
                <label class="switch"><input type="checkbox" switch role="switch" .checked=${!!e.archived} @change=${o=>this._setForm({archived:o.target.checked})} aria-label="Arquivar" /><span class="track"></span></label>
              </div>
              ${this._nbOn()?this._renderNotebookRows(e):b}
            </div>
          </div>`:b}
      <div class="sheet-actions">
        ${e.id?d`<button class="btn danger" @click=${()=>this._confirmDeleteBlock()} aria-label="Apagar bloco">${f("trash")}</button>`:b}
        ${e.id||this._janelaEst&&this._janelaEst.depois==="folha"?b:d`<button class="btn outline outro" ?disabled=${e.busy} @click=${()=>this._saveBlockSheet({},!0)}>${f("plus")}Adicionar e abrir outro</button>`}
        <button class="btn primary" ?disabled=${e.busy} @click=${()=>this._saveBlockSheet()}>${f(e.id?"check":"plus")}${e.id?"Salvar":"Adicionar"}</button>
      </div>
    `}_renderInvFields(e){let t=this._roomsOn(),a=t||this._equipsOn()?this._invRooms():[],o=this._equipsOn()?this._invItems():[];if(!(t&&a.length)&&!o.length)return b;let r=e.equips||[],s=mr({rooms:a,items:o,sel:e.rooms||[],eqs:r,where:e.where||""}),n=t?s.rooms:[],l=s.items,c=(e.rooms||[]).filter(_=>_!==s.bensId),p=(_,x,$)=>d`<button class=${s.now===_?"on":""} aria-pressed=${s.now===_?"true":"false"} @click=${()=>s.now!==_&&this._setForm(fr(_,{bensId:s.bensId,items:o,eqs:r}))}>${f(x)}<span>${$}</span></button>`,h=s.bensId?d`<div class="field where-field" data-chave="Onde">
          <span class="flabel">${f("map-pin","lbl-ic")}Onde</span>
          <div class="seg where" role="group" aria-label="Nenhum, Casa ou Bens">${p("nenhum","x","Nenhum")}${p("casa","house","Casa")}${p("bens","car","Bens")}</div>
        </div>`:b,u=b;if(n.length){let _=$=>this._setForm({rooms:c.includes($)?c.filter(S=>S!==$):[...c,$]}),x=n.length>1&&n.every($=>c.includes($.id));u=d`<div class="field" data-chave="Cômodo">
        <span class="flabel">${f("door-open","lbl-ic")}${c.length>1?"C\xF4modos":"C\xF4modo"}</span>
        <div class="chip-row grid room-pick">
          <button class="pick ${c.length?"":"on"}" aria-pressed=${c.length?"false":"true"} @click=${()=>this._setForm({rooms:[]})}>${f("x")}<span>Nenhum</span></button>
          ${n.length>1?d`<button class="pick all-rooms ${x?"on":""}" aria-pressed=${x?"true":"false"} @click=${()=>this._setForm({rooms:x?[]:n.map($=>$.id)})}>${f("house")}<span>Todos</span></button>`:b}
          ${n.map($=>{let S=this._comodoCor($.id);return d`<button class="pick ${S?"list":""} ${c.includes($.id)?"on":""}" style=${S} aria-pressed=${c.includes($.id)?"true":"false"} @click=${()=>_($.id)}>${S?d`<span class="dot"></span>`:f("door-open")}<span>${$.nome}</span></button>`})}
        </div>
      </div>`}let v=b;if(l.length){let _=s.bens?s.bensId:c.find(x=>n.some($=>$.id===x))||null;v=d`<div class="field" data-chave="Equipamento" data-varios=${s.bens?"V\xE1rios bens":"V\xE1rios equipamentos"}>
        <span class="flabel">${f(s.bens?"car":"package","lbl-ic")}${s.bens?r.length>1?"Bens":"Bem":r.length>1?"Equipamentos":"Equipamento"}</span>
        ${hr({lit:{html:d,nothing:b},icon:x=>f(x),items:l,bens:s.bens,room:_,roomName:_&&(a.find(x=>x.id===_)||{}).nome||"",value:r,query:e.eqQ||"",more:!!e.eqMore,adding:!!e.eqAdding,onQuery:x=>this._setForm({eqQ:x,eqMore:!1}),onMore:()=>this._setForm({eqMore:!0}),onPick:x=>this._setForm({equips:[...new Set([...r,x])].slice(0,10),eqQ:"",eqMore:!1,eqAdding:!1}),onRemove:x=>this._setForm({equips:r.filter($=>$!==x)}),onAdd:()=>this._setForm({eqAdding:!0,eqQ:"",eqMore:!1})})}
      </div>`}return d`${h}${u}${v}`}_renderOwnerPick(e){let t=this._people||[],a=jt(e.owner||"");if(!t.length)return d`<label class="field">
        <span class="flabel">${f("user-round","lbl-ic")}De quem é</span>
        <input type="text" maxlength="80" .value=${e.owner||""} placeholder="Todos" aria-label="De quem é" @input=${r=>this._setForm({owner:r.target.value})} />
      </label>`;let o=a&&!t.some(r=>ze(r,a))?[...t,a]:t;return d`<div class="field">
      <span class="flabel">${f("user-round","lbl-ic")}De quem é</span>
      <div class="chip-row grid owner-pick" role="radiogroup" aria-label="De quem é">
        ${["",...o].map(r=>{let s=r?ze(a,r):!a,n=r?this._pessoaCor(r):"";return d`<button class="pick ${n?"list":""} ${s?"on":""}" style=${n} role="radio" aria-checked=${s?"true":"false"} @click=${()=>this._setForm({owner:r})}>${n?d`<span class="dot"></span>`:f(r?"user-round":"users")}<span>${r||"Todos"}</span></button>`})}
      </div>
    </div>`}_renderCategorySheet(){let e=this._form;return d`
      ${this._sheetHead(e.id?"Categoria":"Nova categoria")}
      <label class="field">
        <span class="flabel">${f("pencil","lbl-ic")}Nome</span>
        <input type="text" maxlength="40" data-obrigatorio="name" aria-required="true" aria-invalid=${this._falta==="name"?"true":"false"} .value=${e.name} placeholder="Ex.: Trabalho, Casa, Estudos" @input=${t=>this._setForm({name:t.target.value})} @keydown=${t=>je(t)&&this._saveCategorySheet()} />
      </label>
      <div class="field">
        <span class="flabel">${f("palette","lbl-ic")}Cor</span>
        ${Da({palette:tt,value:e.color,rotulo:"Cor",onPick:t=>this._setForm({color:t})})}
      </div>
      ${""}
      ${e.id?d`<div class="field cat-opts">
            <span class="flabel">${f("sliders-horizontal","lbl-ic")}Opções</span>
            <div class="opt-rows">
              <div class="row">
                <div class="grow">
                  <div class="label">${f("eye-off","lbl-ic")}Inativa</div>
                  <div class="hint">Fica em Inativas e sai da escolha dos blocos novos. Os blocos continuam na categoria.</div>
                </div>
                <label class="switch"><input type="checkbox" switch role="switch" .checked=${!!e.inactive} @change=${t=>this._setForm({inactive:t.target.checked})} aria-label="Inativa" /><span class="track"></span></label>
              </div>
            </div>
          </div>`:b}
      <div class="sheet-actions">
        ${e.id&&!(e.inactive&&this._data.blocks.some(t=>t.category===e.id))?d`<button class="btn danger" @click=${()=>this._confirmDeleteCategory()} aria-label="Apagar categoria">${f("trash")}</button>`:b}
        ${e.id?b:d`<button class="btn outline outro" ?disabled=${e.busy} @click=${()=>this._saveCategorySheet(!0)}>${f("plus")}Adicionar e abrir outro</button>`}
        <button class="btn primary" ?disabled=${e.busy} @click=${()=>this._saveCategorySheet()}>${f(e.id?"check":"plus")}${e.id?"Salvar":"Adicionar"}</button>
      </div>
    `}_renderPageMenu(){let e=this._page(this._form.page);if(!e)return this._sheetHead("Folha");let t=this._pagesOf(e.block),a=t.indexOf(e),o=this._block(e.block),r=o&&o.archived?[...this._blocks(),o]:this._blocks(),s=this._form,n=s.times||[],l=c=>[...new Set(c.map(We).filter(Boolean))].sort();return d`
      ${this._sheetHead(`Folha ${a+1} de ${t.length}`)}
      <div class="field">
        <span class="flabel">${f("clock","lbl-ic")}Mostrar esta folha às…</span>
        <div class="time-list">
          ${n.map(c=>d`<span class="time-chip">${c}<button aria-label="Tirar ${c}" @click=${()=>this._setForm({times:n.filter(p=>p!==c)})}>${f("x")}</button></span>`)}
          ${this._timePicker(c=>this._setForm({times:l([...n,c])}),n.length?"Outro hor\xE1rio":"Escolher hor\xE1rio")}
        </div>
      </div>
      ${n.length?this._durPick(s.dur||0,c=>this._setForm({dur:c})):b}
      ${r.length>1?d`<div class="field">
            <span class="flabel">${f("notebook","lbl-ic")}Bloco</span>
            <div class="chip-row grid block-pick">
              ${r.map(c=>d`<button class="pick list ${s.block===c.id?"on":""}" style=${this._cv(c)} @click=${()=>this._setForm({block:c.id})}><span class="dot"></span><span>${c.name}</span></button>`)}
            </div>
          </div>`:b}
      <div class="field page-opts" data-vazio="Adicionar link, Copiar texto">
        <span class="flabel">${f("sliders-horizontal","lbl-ic")}Opções</span>
        <div class="opt-rows">
          ${""}
          <button class="menu-row op-dica" @click=${()=>this._openLinkSheet(e.id)}>${f("link")}<span class="op-txt"><b>Adicionar link</b><small>Põe no fim da folha um site que abre num toque.</small></span></button>
          <button class="menu-row op-dica" @click=${()=>this._copyPage(e.id)}>${f("copy")}<span class="op-txt"><b>Copiar texto</b><small>Copia a folha inteira para colar em outro lugar.</small></span></button>
        </div>
      </div>
      ${""}
      <div class="sheet-actions">
        <button class="btn danger" @click=${()=>this._confirmDeletePage(e.id)} aria-label="Apagar folha" title="Apagar folha">${f("trash")}</button>
        <button class="btn primary" @click=${()=>this._savePageMenu()}>${f("check")}Salvar</button>
      </div>
    `}_renderNewSheet(){let e=this._form,t=this._aiEff(),a=this._blocks(),o=this._block(e.target),r=()=>{if(history.state&&history.state.rvStep&&this._passo)return history.go(history.state.rvOver?-2:-1);this._importToken=0,this._setForm({step:"pick",error:null,note:null})},s=e.error?d`<div class="imp-error">${f("circle-alert")}<span>${e.error}</span></div>`:b,n=e.images&&e.images.length?d`<div class="thumbs">${e.images.map(p=>p.pdf?d`<span class="thumb-pdf" title=${p.nome||"PDF"}>${f("file-text")}</span>`:d`<img src=${p.url} alt="" width="72" height="72" loading="lazy" decoding="async" />`)}</div>`:b,l=d`<div class="new-strip">
      <button class="main" @click=${()=>this._write()}>${f("pen-line")}<span>Escrever${o&&a.length<=1?` em ${o.name}`:""}</span></button>
    </div>`,c=(p=b)=>a.length>1?d`<div class="field">
            <span class="flabel">${f("notebook","lbl-ic")}No bloco</span>
            <div class="chip-row grid block-pick">
              ${a.map(h=>d`<button class="pick list ${e.target===h.id?"on":""}" style=${this._cv(h)} @click=${()=>this._setForm({target:h.id})}><span class="dot"></span><span>${h.name}</span></button>`)}
            </div>
            ${p}
          </div>`:p;if(e.step==="text")return d`
        ${this._sheetHead("Colar mensagem",r)}
        <label class="field">
          <span class="flabel">${f("message-square-text","lbl-ic")}Mensagem</span>
          <textarea rows="7" .value=${e.text} placeholder="Cole aqui a mensagem do WhatsApp, e-mail ou anotação…" @input=${p=>this._setForm({text:p.target.value,error:null})}></textarea>
        </label>
        ${s} ${c()}
        <div class="sheet-actions ${t.ready?"tri":""}">
          <button class="btn outline" @click=${()=>this._pasteClipboard()}>${f("clipboard-paste")}Colar</button>
          ${t.ready?d`<button class="btn outline" ?disabled=${!(e.text||"").trim()} @click=${()=>this._readText(!1)}>${f("notebook-text")}Como está</button>`:b}
          <button class="btn primary" ?disabled=${!(e.text||"").trim()} @click=${()=>this._readText(!0)}>${t.ready?d`${f("sparkles")}Organizar`:d`${f("plus")}Adicionar`}</button>
        </div>
        ${t.ready||t.off?b:d`<p class="sheet-note">Sem IA configurada: a mensagem vira uma folha do jeito que está.</p>`}
      `;if(e.step==="voice")return this._renderVoiceStep(this._sheetHead("Falar",()=>(this._stopVoice(),r())));if(e.step==="escrever")return d`
        ${this._sheetHead("Escrever",r,"pen-line")}
        <textarea class="review-text" .value=${e.result||""} aria-label="Texto da folha" placeholder="Escreva a folha…" @input=${p=>this._setForm({result:p.target.value})}></textarea>
        ${c()}
        <div class="sheet-actions">
          <button class="btn outline outro" ?disabled=${!(e.result||"").trim()||e.busy} @click=${()=>this._createFromText(e.result,!0)}>${f("plus")}Adicionar e abrir outro</button>
          <button class="btn primary" ?disabled=${!(e.result||"").trim()||e.busy} @click=${()=>this._createFromText(e.result)}>${f("plus")}Adicionar</button>
        </div>
      `;if(e.step==="loading")return d`
        ${this._sheetHead("Lendo\u2026")}
        ${n}
        <div class="imp-loading"><span class="spin">${f("loader-circle")}</span><span>${e.loadingText||"Lendo\u2026"}</span></div>
        <div class="sheet-actions">
          <button class="btn outline" @click=${()=>{this._importToken=0,this._setForm({step:e.prevStep||"pick"})}}>${f("x")}Cancelar</button>
        </div>
      `;if(e.step==="review"){let p=e.provider==="local"?"texto original":e.provider?`lido por ${e.provider}`:"";return d`
        ${this._sheetHead("Revisar folha",r)}
        ${n}
        ${p?d`<p class="sheet-note top">${p[0].toUpperCase()}${p.slice(1)}.</p>`:b}
        ${e.heard?d`<div class="heard">${f("mic")}<span>${e.heard}</span></div>`:b}
        ${e.note?d`<div class="imp-error soft">${f("sparkles")}<span>${e.note}</span></div>`:b}
        <textarea class="review-text" .value=${e.result} aria-label="Texto da folha" @input=${h=>this._setForm({result:h.target.value})}></textarea>
        ${t.images?d`<div class="extra-row chip-row grid two">
              <button class="pick" @click=${()=>this._pickFiles("photos")}>${f("images")}<span>Mais fotos</span></button>
              <button class="pick" @click=${()=>this._openCamera()}>${f("scan-text")}<span>Digitalizar mais</span></button>
            </div>`:b}
        ${c()}
        <div class="sheet-actions">
          <button class="btn outline outro" ?disabled=${!(e.result||"").trim()} @click=${()=>this._createFromText(e.result,!0)}>${f("plus")}Adicionar e abrir outro</button>
          <button class="btn primary" ?disabled=${!(e.result||"").trim()} @click=${()=>this._createFromText(e.result)}>${f("plus")}Adicionar</button>
        </div>
      `}return d`
      ${this._sheetHead("Nova folha")}
      ${c(l)}
      <div class="imp-options">
        ${t.ready&&this._voice&&this._voice.ready?d`<button class="imp-opt" @click=${()=>(this._passoEntra(),this._setForm({step:"voice",error:null,heard:""}),this.updateComplete.then(()=>this._startVoice()))}>
              <span class="imp-ic">${f("mic")}</span>
              <span class="imp-tx"><b>Falar</b><small>Diga a anotação; a IA organiza</small></span>
              ${f("chevron-right")}
            </button>`:b}
        <button class="imp-opt" @click=${()=>(this._passoEntra(),this._setForm({step:"text",error:null}),this._focusSheetText())}>
          <span class="imp-ic">${f("message-square-text")}</span>
          <span class="imp-tx"><b>Colar mensagem</b><small>WhatsApp, e-mail, anotação</small></span>
          ${f("chevron-right")}
        </button>
        ${t.off?b:d`<button class="imp-opt" ?disabled=${!t.images} @click=${()=>this._pickFiles("photos")}>
                <span class="imp-ic">${f("images")}</span>
                <span class="imp-tx"><b>Escolher fotos ou PDF</b><small>Prints, fotos da galeria ou um PDF</small></span>
                ${f("chevron-right")}
              </button>
              <button class="imp-opt" ?disabled=${!t.images} @click=${()=>this._openCamera()}>
                <span class="imp-ic">${f("scan-text")}</span>
                <span class="imp-tx"><b>Digitalizar com IA</b><small>Fotografe uma anotação em papel</small></span>
                ${f("chevron-right")}
              </button>`}
      </div>
      ${!t.images&&!t.off?d`<div class="imp-error soft">${f("sparkles")}<span>${t.reason||"Para ler fotos, o Home Assistant precisa de uma integra\xE7\xE3o de IA com tarefa de IA que entenda imagens."}
            <button class="text-btn inline" @click=${()=>this._openAiSettings()}>${f("sparkles")}Ver IA</button></span></div>`:b}
      ${s}
    `}async _openBackups(){this._openSheet("backups",{}),await this._loadBackups(),this._sheet==="backups"&&this.requestUpdate()}_renderBackups(){let e=this._backups,t=a=>a>1048576?`${(a/1048576).toFixed(1).replace(".",",")} MB`:`${Math.max(1,Math.round(a/1024))} KB`;return d`
      ${this._sheetHead("Backups")}
      ${e?e.available===!1?d`<div class="imp-error">${f("circle-alert")}<span>O app não consegue gravar na pasta do Home Assistant onde ficam os backups. Confira se há espaço livre e reinicie o MemorIA em Configurações › Aplicativos do Home Assistant.</span></div>`:!e.backups||!e.backups.length?d`<p class="sheet-note top">Nenhum backup. Toque em Criar backup.</p>`:d`<div class="data-list">
                ${e.backups.slice(0,10).map(a=>d`<div class="data-item"><div><b>${this._dateTime(a.date)}</b><span title=${a.name}>${t(a.size)} · ${a.name}</span></div>
                    <button class="btn outline sm" @click=${()=>this._confirmRestoreBackup(a)}>${f("archive-restore")}Restaurar</button></div>`)}
              </div>`:d`<div class="imp-loading"><span class="spin">${f("loader-circle")}</span><span>Carregando…</span></div>`}
    `}_renderVersions(){let e=this._form,t={"antes-de-importar":"antes de importar","antes-de-restaurar":"antes de restaurar","antes-de-apagar":"antes de apagar tudo"};return d`
      ${this._sheetHead("Vers\xF5es anteriores")}
      ${e.error?d`<div class="imp-error">${f("circle-alert")}<span>${e.error}</span></div>`:e.list==null?d`<div class="imp-loading"><span class="spin">${f("loader-circle")}</span><span>Carregando…</span></div>`:e.list.length?d`<div class="data-list">
                ${e.list.map(a=>d`<div class="data-item"><div><b>${this._dateTime(a.when)}</b><span>${le(a.blocks,"bloco","blocos")} · ${le(a.pages,"folha","folhas")} · ${t[a.reason]||"autom\xE1tica"}</span></div>
                    <button class="btn outline sm" @click=${()=>this._confirmRestoreVersion(a)}>${f("archive-restore")}Restaurar</button></div>`)}
              </div>`:d`<p class="sheet-note top">Nenhuma versão anterior. A primeira aparece depois que você mudar alguma coisa.</p>`}
    `}_renderConfirm(){let e=this._form,t=e.icon||jl(e.label);return d`
      <div class="sheet-head"><h3 class="display">${f(t,"sh-ic")}${e.title}</h3></div>
      <p class="confirm-text">${e.text}</p>
      <div class="sheet-actions">
        <button class="btn outline" @click=${()=>this._sheetBack()}>${f("x")}Cancelar</button>
        <button class="btn ${e.danger||/^Apagar/.test(e.label)?"danger":"primary"}" @click=${()=>e.run()}>${f(t)}${e.label}</button>
      </div>
    `}_renderCamera(){let e=this._cam;if(!e)return b;let t=e.shots.length;return d`
      <div class="cam" role="dialog" aria-label="Digitalizar com IA">
        <video playsinline muted autoplay></video>
        ${e.flash?d`<div class="cam-flash" .key=${e.flash}></div>`:b}
        <div class="cam-top">
          <button class="cam-btn" aria-label="Fechar" @click=${()=>this._closeCamera()}>${f("x")}</button>
          <span class="cam-title">${e.chat?"Tirar foto":"Digitalizar com IA"}</span>
          ${e.torchOk?d`<button class="cam-btn ${e.torch?"on":""}" aria-label="Lanterna" @click=${()=>this._toggleTorch()}>${f("zap")}</button>`:d`<span class="cam-btn ghost"></span>`}
        </div>
        ${e.status==="error"?d`<div class="cam-msg">
              ${f("camera")}
              <p>${e.error}</p>
              <button class="btn primary" @click=${()=>this._cameraFallback()}>${f("images")}Escolher foto</button>
            </div>`:d`<div class="cam-frame"><i></i><i></i><i></i><i></i></div>
              <p class="cam-hint">${e.status==="starting"?"Abrindo a c\xE2mera\u2026":t?`${le(t,"p\xE1gina","p\xE1ginas")}. Fotografe outra ou toque em Pronto.`:"Enquadre a anota\xE7\xE3o e toque no bot\xE3o"}</p>`}
        <div class="cam-bottom">
          <div class="cam-shots">${e.shots.slice(-3).map(a=>d`<img src=${a.url} alt="" width="44" height="44" decoding="async" />`)}${t>3?d`<span>+${t-3}</span>`:b}</div>
          <button class="cam-shutter" aria-label="Fotografar" ?disabled=${e.status!=="live"||t>=6} @click=${()=>this._shoot()}><span></span></button>
          <button class="cam-done" ?disabled=${!t} @click=${()=>this._useShots()}>${f("check")}Pronto${t?` (${t})`:""}</button>
        </div>
      </div>
    `}_renderToast(){if(!this._toast)return b;let e=this._toast;return d`<div class="toast ${this._sheet?"has-sheet":""}" role="status">
      <span>${e.text}</span>
      ${e.action?d`<button @click=${()=>{this._toast=null,e.action.run()}}>${f(e.action.icon||(e.action.label==="Desfazer"?"rotate-ccw":"chevron-right"))}${e.action.label}</button>`:b}
    </div>`}};customElements.get("memoria-app")||customElements.define("memoria-app",Jo);Zo();var jr=gr(location.search);jr&&br(window);var Wl=document.getElementById("app"),Ua=document.createElement("memoria-app");Ua.janela=jr;Ua.env=wr();Ua.api=new Ha;Wl.replaceChildren(Ua);})();
