/* MemorIA · Lit (BSD-3), Lucide icons (ISC), Barlow, Barlow Condensed & Caveat (OFL) */
window.litDisableBundleWarning=true;
(()=>{(()=>{if(typeof window>"u"||window.__selectSheet)return;let i=window.__selectSheet={theme:null,icon:null,isOpen:()=>!!e},e=null,t=8,a=0,o=null,s=`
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
`,r='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>',n='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',l='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg>',c='<svg class="ss-lupa" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',p=k=>String(k||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/\s+/g," ").trim(),h=()=>{if(document.getElementById("ss-css"))return;let k=document.createElement("style");k.id="ss-css",k.textContent=s,(document.head||document.documentElement).appendChild(k)};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",h):h();let u=k=>k.parentNode&&k.parentNode.host&&k.parentNode.nodeType===11?k.parentNode.host:k.parentNode||(k.host?k.host:null),g=k=>{let P=/rgba?\(([^)]+)\)/.exec(k||"");if(!P)return null;let I=P[1].split(/[ ,/]+/).filter(Boolean).map(Number);return{r:I[0],g:I[1],b:I[2],a:I.length>3?I[3]:1}},x=({r:k,g:P,b:I})=>(.2126*k+.7152*P+.0722*I)/255,_=(k,P)=>{let I=g(k)||(/^#([0-9a-f]{6})$/i.test(k)?{r:parseInt(k.slice(1,3),16),g:parseInt(k.slice(3,5),16),b:parseInt(k.slice(5,7),16)}:{r:100,g:160,b:240});return`rgba(${I.r},${I.g},${I.b},${P})`};function $(k){let P=getComputedStyle(k),I=ee=>{for(let H of ee){let B=P.getPropertyValue(H).trim();if(B)return B}return""},W=null;for(let ee=k;ee&&ee.nodeType===1;ee=u(ee)){let H=g(getComputedStyle(ee).backgroundColor);if(H&&H.a>.5){W=x(H)<.45;break}}W===null&&(W=!!(window.matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches));let C=i.theme&&i.theme()||{};W=C.dark??W;let y=C.accent||I(["--rv-accent","--a","--accent","--cor"])||"#64b5f6",U=C.accent||I(["--rv-accent-ink","--a-text","--accent-text"])||y,ae=C.bg||I(["--rv-surface","--surface","--card"]),ie=C.fg||I(["--rv-text","--text","--fg","--ink"]),ne=C.muted||I(["--rv-muted","--muted","--mut"]);return{"--ss-bg":ae||(W?"#1b2229":"#ffffff"),"--ss-fg":ie||(W?"#e8edf3":"#141a22"),"--ss-mut":ne||(W?"#9aa6b4":"#5b6573"),"--ss-line2":W?"rgba(255,255,255,.18)":"rgba(0,0,0,.14)","--ss-a":U,"--ss-soft":_(y,W?.22:.16),"--ss-soft2":W?"rgba(255,255,255,.06)":"rgba(0,0,0,.05)","--ss-scrim":I(["--rv-scrim","--scrim"])||"rgba(0,0,0,.45)","--ss-font":P.fontFamily||"system-ui, sans-serif"}}function w(k){let P=k.getAttribute("aria-label");if(P)return P;let I=k.getRootNode(),W=k.getAttribute("aria-labelledby");if(W&&I.getElementById){let y=W.split(/\s+/).map(U=>(I.getElementById(U)||{}).textContent||"").join(" ").trim();if(y)return y}if(k.id&&I.querySelector){let y=I.querySelector(`label[for="${CSS.escape(k.id)}"]`);if(y)return y.textContent.trim()}let C=k.closest("label, .field");if(C){let y=C.querySelector(".flabel, .label, legend, b, span");if(y&&!y.contains(k))return y.textContent.trim()}return""}function T(k){try{let y=i.icon&&i.icon(k);if(y)return y}catch{}let P=k.getRootNode(),I=[],W=k.getAttribute("aria-labelledby");W&&P.getElementById&&W.split(/\s+/).forEach(y=>I.push(P.getElementById(y))),k.id&&P.querySelector&&I.push(P.querySelector(`label[for="${CSS.escape(k.id)}"]`));let C=k.closest("label, .field, .campo");C&&I.push(C.querySelector("label, .lbl, .flabel, .label, legend, b, span"));for(let y of I){let U=y&&!y.contains(k)&&y.querySelector("svg");if(U)return U.outerHTML}return l}function j(k){let P=k.closest?k.closest("dialog"):null;if(!P||!P.open)return!1;try{return P.matches(":modal")}catch{return!0}}function q(k){if(e||!k||k.disabled||k.multiple)return;let P=j(k),I=document.createElement(P?"dialog":"div");I.className="ss-wrap";for(let[B,b]of Object.entries($(k)))I.style.setProperty(B,b);let W=w(k),C=document.createElement("div");C.className="ss-sheet",C.setAttribute("role","dialog"),C.setAttribute("aria-modal","true"),W&&C.setAttribute("aria-label",W),C.innerHTML=`<div class="ss-grab"></div><div class="ss-head"><span class="ss-ic" aria-hidden="true">${T(k)}</span><b></b><button type="button" class="ss-x" tabindex="-1" aria-label="Fechar">${r}</button></div><div class="ss-list" role="listbox"></div>`,C.querySelector(".ss-head b").textContent=W;let y=C.querySelector(".ss-list"),U=null,ae="",ie=B=>{let b=document.createElement("button");if(b.type="button",b.className=`ss-opt${B.selected?" on":""}`,b.setAttribute("role","option"),b.setAttribute("aria-selected",B.selected?"true":"false"),b.disabled=B.disabled,b.innerHTML=`<span></span>${n}`,b.firstChild.textContent=B.label||B.textContent,B.dataset&&B.dataset.foto){let A=document.createElement("img");Object.assign(A,{className:"ss-foto",alt:"",width:40,height:40,loading:"lazy",decoding:"async"}),A.addEventListener("error",()=>A.remove()),A.src=B.dataset.foto,b.prepend(A)}b.dataset.ssTexto=p(`${b.firstChild.textContent} ${ae}`),b.addEventListener("click",()=>L(B.value)),B.selected&&(U=b),y.appendChild(b)};for(let B of k.children)if(B.tagName==="OPTGROUP"){let b=document.createElement("div");b.className="ss-group",b.textContent=B.label,y.appendChild(b),ae=B.label||"";for(let A of B.children)A.tagName==="OPTION"&&!A.hidden&&ie(A);ae=""}else B.tagName==="OPTION"&&!B.hidden&&ie(B);let ne=[...y.querySelectorAll(".ss-opt")],ee=null;if(ne.length>=t){let B=document.createElement("div");B.className="ss-busca";let b=(W?`Procurar em ${W}`:"Procurar").replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;");B.innerHTML=`${c}<input type="search" placeholder="Procurar" aria-label="${b}" autocomplete="off" spellcheck="false" enterkeyhint="search"><button type="button" class="ss-limpa" tabindex="-1" aria-label="Limpar a busca" hidden>${r}</button>`,ee=B.querySelector("input");let A=B.querySelector(".ss-limpa"),S=document.createElement("p");S.className="ss-nada",S.setAttribute("role","status"),S.textContent="Nada com esse nome. Tente outra palavra.",S.hidden=!0;let z=()=>{let D=p(ee.value),Y=D?D.split(" "):[],oe=!1;for(let J of ne){let ce=Y.every(de=>J.dataset.ssTexto.includes(de));J.hidden=!ce,ce&&(oe=!0)}for(let J of y.querySelectorAll(".ss-group")){let ce=J.nextElementSibling,de=!1;for(;ce&&!ce.classList.contains("ss-group");ce=ce.nextElementSibling)ce.hidden||(de=!0);J.hidden=!de}S.hidden=oe,A.hidden=!ee.value,y.scrollTop=0};ee.addEventListener("input",z),ee.addEventListener("keydown",D=>{if(D.key==="Enter"&&!D.isComposing&&D.keyCode!==229){D.preventDefault();let Y=ne.find(oe=>!oe.hidden&&!oe.disabled);Y&&ee.value.trim()&&Y.click()}}),A.addEventListener("mousedown",D=>D.preventDefault()),A.addEventListener("click",()=>{ee.value="",z(),matchMedia("(hover: hover) and (pointer: fine)").matches&&ee.focus({preventScroll:!0})}),C.insertBefore(B,y),B.after(S),y.setAttribute("aria-label",W||"Op\xE7\xF5es")}let H=document.createElement("div");if(H.className="ss-back",I.append(H,C),document.body.appendChild(I),e={sel:k,wrap:I,pending:null,closing:!1},P){I.setAttribute("closedby","any");try{I.showModal()}catch{}I.addEventListener("cancel",B=>{B.preventDefault(),N()})}H.addEventListener("click",()=>N()),C.querySelector(".ss-x").addEventListener("click",()=>N()),I.addEventListener("keydown",B=>{if(B.key==="Escape")B.preventDefault(),B.stopPropagation(),N();else if(B.key==="ArrowDown"||B.key==="ArrowUp"){let b=[...y.querySelectorAll(".ss-opt:not(:disabled):not([hidden])")],A=b.indexOf(document.activeElement);if(ee&&B.key==="ArrowUp"&&A<=0&&document.activeElement!==ee){B.preventDefault(),ee.focus();return}let S=document.activeElement===ee?B.key==="ArrowDown"?b[0]:null:b[Math.max(0,Math.min(b.length-1,A+(B.key==="ArrowDown"?1:-1)))];S&&(B.preventDefault(),S.focus())}else ee&&document.activeElement!==ee&&B.key.length===1&&B.key!==" "&&!B.ctrlKey&&!B.metaKey&&!B.altKey&&ee.focus({preventScroll:!0})});try{history.pushState(history.state,"")}catch{}requestAnimationFrame(()=>{ee&&(C.style.height=`${C.offsetHeight}px`),I.classList.add("in"),U?(U.scrollIntoView({block:"center"}),U.focus({preventScroll:!0})):C.querySelector(".ss-x").focus({preventScroll:!0})})}function N(k=null){if(!e||e.closing)return;e.closing=!0,e.pending=k;let P=e,I=()=>{if(e!==P)return;e=null,P.wrap.open&&P.wrap.close(),P.wrap.classList.remove("in"),P.wrap.classList.add("out"),setTimeout(()=>P.wrap.remove(),220);let W=P.sel;P.pending!==null&&W.value!==P.pending&&(W.value=P.pending,W.dispatchEvent(new Event("input",{bubbles:!0,composed:!0})),W.dispatchEvent(new Event("change",{bubbles:!0,composed:!0})));try{W.focus({preventScroll:!0})}catch{}};if(P.finish=I,P.byBack)return I();history.back(),setTimeout(I,400)}let L=k=>N(k);window.addEventListener("popstate",k=>{if(e){if(k.stopImmediatePropagation(),e.closing)return e.finish&&e.finish();e.byBack=!0,N()}});function K(k){let P=k.composedPath?k.composedPath():[k.target],I=P[0];if(I&&I.tagName==="SELECT")return I;if(typeof k.clientX!="number")return null;for(let W of P.slice(0,6)){if(!W||W.nodeType!==1||W===document.body||W===document.documentElement)break;for(let C of W.querySelectorAll("select")){if(C.disabled||C.multiple)continue;let y=C.getBoundingClientRect();if(y.width&&k.clientX>=y.left&&k.clientX<=y.right&&k.clientY>=y.top&&k.clientY<=y.bottom&&Z(C,k.clientX,k.clientY))return C}}return null}function Z(k,P,I){let W=k.style.getPropertyValue("pointer-events");k.style.setProperty("pointer-events","auto","important");let C=null;try{let y=k.getRootNode();C=(y.elementFromPoint?y:document).elementFromPoint(P,I)}catch{}return W?k.style.setProperty("pointer-events",W):k.style.removeProperty("pointer-events"),C===k}let F=k=>{let P=k.composedPath?k.composedPath()[0]:k.target;return P&&P.tagName==="SELECT"&&!P.disabled&&!P.multiple?P:null};window.addEventListener("touchstart",k=>{let P=k.touches[0];o=P?{x:P.clientX,y:P.clientY}:null},{capture:!0,passive:!0}),window.addEventListener("touchend",k=>{let P=F(k);if(!P||e)return;let I=k.changedTouches[0];o&&I&&Math.hypot(I.clientX-o.x,I.clientY-o.y)>10||(k.preventDefault(),a=Date.now(),q(P))},{capture:!0,passive:!1}),window.addEventListener("mousedown",k=>{F(k)&&k.preventDefault()},!0),window.addEventListener("click",k=>{if(e)return;let P=K(k);P&&(k.preventDefault(),k.stopPropagation(),Date.now()-a>600&&q(P))},!0),window.addEventListener("keydown",k=>{let P=F(k);!P||e||(k.key==="Enter"||k.key===" "||k.key==="F4"||k.altKey&&(k.key==="ArrowDown"||k.key==="ArrowUp"))&&(k.preventDefault(),q(P))},!0),i.open=q,i.close=()=>N()})();(function(){if(window.__haTema)return;var i={light:{bg:"#fafafa",card:"#ffffff"},dark:{bg:"#111111",card:"#1c1c1c"}},e={cores:{light:i.light,dark:i.dark},doHA:null,aplicar:r};window.__haTema=e;function t(){var u=[];try{window.parent&&window.parent!==window&&u.push(window.parent)}catch{}try{window.top&&window.top!==window&&u.indexOf(window.top)<0&&u.push(window.top)}catch{}for(var g=0;g<u.length;g++)try{var x=u[g].document,_=x&&x.querySelector("home-assistant");if(_)return{win:u[g],doc:x,el:_}}catch{}return null}function a(u){var g=document.createElement("canvas").getContext("2d");if(!g)return!1;g.fillStyle="#000",g.fillStyle=u;var x=/^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})/i.exec(g.fillStyle),_=x?[parseInt(x[1],16),parseInt(x[2],16),parseInt(x[3],16)]:(g.fillStyle.match(/\d+(\.\d+)?/g)||[0,0,0]).map(Number);return(.2126*_[0]+.7152*_[1]+.0722*_[2])/255<.5}function o(u,g){try{var x=document.createElement("canvas");x.width=x.height=1;var _=x.getContext("2d");if(!_)return u;_.fillStyle="#010203",_.fillStyle=u;var $=String(_.fillStyle);if($.charAt(0)==="#"||$==="#010203"||!/^rgba?\(/.test($))return u;_.fillStyle=g,_.fillRect(0,0,1,1),_.fillStyle=u,_.fillRect(0,0,1,1);var w=_.getImageData(0,0,1,1).data;return"#"+[w[0],w[1],w[2]].map(function(T){return(T<16?"0":"")+T.toString(16)}).join("")}catch{return u}}function s(){var u=t();if(!u)return null;try{var g=u.win.getComputedStyle(u.doc.documentElement),x=g.getPropertyValue("--primary-background-color").trim(),_=g.getPropertyValue("--ha-card-background").trim()||g.getPropertyValue("--card-background-color").trim();if(!x)return null;var $=u.el.hass&&u.el.hass.themes,w=$&&typeof $.darkMode=="boolean"?$.darkMode:a(x),T=i[w?"dark":"light"];return x=o(x,T.bg),{modo:w?"dark":"light",bg:x,card:_?o(_,x):T.card}}catch{return null}}function r(){var u=s(),g=document.documentElement.style;e.doHA=u?u.modo:null,["light","dark"].forEach(function(x){var _=u&&u.modo===x?{bg:u.bg,card:u.card}:i[x];e.cores[x]=_,g.getPropertyValue("--ha-bg-"+x)!==_.bg&&g.setProperty("--ha-bg-"+x,_.bg),g.getPropertyValue("--ha-card-"+x)!==_.card&&g.setProperty("--ha-card-"+x,_.card)}),p()}var n=null,l=0;function c(){l||(l=setTimeout(function(){l=0,r()},60))}function p(){var u=t();if(!(!u||n===u.doc.documentElement||typeof MutationObserver!="function"))try{new MutationObserver(c).observe(u.doc.documentElement,{attributes:!0,attributeFilter:["style","class"]}),n=u.doc.documentElement}catch{}}r();try{var h=window.matchMedia&&matchMedia("(prefers-color-scheme: dark)");h&&h.addEventListener&&h.addEventListener("change",c)}catch{}document.addEventListener("visibilitychange",function(){document.hidden||c()}),setTimeout(r,400),setTimeout(r,2e3)})();function _i(i=window){if(!i||i.__tecladoCalmo)return;i.__tecladoCalmo=!0;let e=i.matchMedia&&i.matchMedia("(hover: none) and (pointer: coarse)"),t=i.HTMLElement&&i.HTMLElement.prototype;if(e&&e.matches&&t&&t.focus){let r=null,n=0,l=null,c=0,p=_=>!_||!_.tagName||_.disabled||_.readOnly?!1:_.isContentEditable||_.tagName==="TEXTAREA"?!0:_.tagName==="INPUT"&&/^(text|search|email|number|tel|url|password|)$/.test((_.getAttribute("type")||"").toLowerCase()),h=_=>_.composedPath&&_.composedPath()[0]||_.target,u=()=>!!r||Date.now()-n<1e3,g=_=>{if(!l||Date.now()-c>1500)return!1;if(l===_||_.contains&&_.contains(l))return!0;let $=l.closest&&l.closest("label");return!!($&&($.contains(_)||$.htmlFor&&$.htmlFor===_.id))||!!(l.closest&&l.closest("[data-escrever]"))};i.addEventListener("pointerdown",_=>{l=h(_),c=Date.now()},!0),i.addEventListener("focusin",_=>{let $=h(_);if(!p($)){r=null;return}if(!u()&&!g($)){$.blur();return}r=$},!0),i.addEventListener("focusout",_=>{let $=h(_);p($)&&($===r&&(n=Date.now()),r=null)},!0);let x=t.focus;t.focus=function(){if(!(p(this)&&!u()&&!g(this)))return x.apply(this,arguments)}}let a=()=>{for(let r of[i.parent,i.top])try{if(!r||r===i)continue;let n=r.document&&r.document.scrollingElement;(r.scrollY||n&&n.scrollTop)&&r.scrollTo(0,0)}catch{}},o=0,s=()=>{a(),Date.now()<o&&i.setTimeout(s,60)};i.addEventListener("focusin",r=>{let n=r.composedPath&&r.composedPath()[0]||r.target;if(!n||!/^(INPUT|TEXTAREA)$/.test(n.tagName||""))return;let l=Date.now()>=o;o=Date.now()+900,l&&s()},!0),i.visualViewport&&i.visualViewport.addEventListener("resize",a)}function wi(i,e=window){if(!i)return"";if(e.matchMedia&&e.matchMedia("(hover: hover) and (pointer: fine)").matches)return i.focus({preventScroll:!0}),i.scrollIntoView({block:"center"}),"foco";let t=i.getBoundingClientRect();return t.top<0||t.bottom>(e.innerHeight||0)?(i.scrollIntoView({block:"center"}),"rolou"):""}(()=>{if(window.__textareas)return;let i=()=>`textareas:${(document.title||"app").split(/[·|-]/)[0].trim()}:`,e=h=>h.dataset.size||h.id||h.name||h.getAttribute("aria-label")||h.placeholder||"",t=h=>{try{return Number(localStorage.getItem(i()+h))||0}catch{return 0}},a=(h,u)=>{try{localStorage.setItem(i()+h,String(Math.round(u)))}catch{}},o=new WeakMap,s=typeof ResizeObserver=="function"?new ResizeObserver(h=>h.forEach(({target:u})=>{let g=parseFloat(u.style.height);!g||g===u.__tsSet||(clearTimeout(o.get(u)),o.set(u,setTimeout(()=>{let x=e(u),_=parseFloat(u.style.height);x&&_&&a(x,_),u.__tsSet=_},400)))})):null,r=h=>{if(!(h instanceof HTMLTextAreaElement)||h.dataset.size==="off"||h.__tsDone)return;h.__tsDone=!0,h.style.resize="vertical";let u=e(h),g=u&&t(u);g?(h.style.height=`${g}px`,h.__tsSet=g):typeof CSS<"u"&&typeof CSS.supports=="function"&&CSS.supports("field-sizing","content")&&(h.style.fieldSizing="content",h.style.maxBlockSize||(h.style.maxBlockSize="40vh")),s&&s.observe(h)},n=new WeakSet,l=h=>{!h||h.nodeType!==1||(h.tagName==="TEXTAREA"&&r(h),h.shadowRoot&&c(h.shadowRoot),h.querySelectorAll&&(h.querySelectorAll("textarea").forEach(r),h.querySelectorAll("*").forEach(u=>u.shadowRoot&&c(u.shadowRoot))))};function c(h){n.has(h)||(n.add(h),new MutationObserver(u=>u.forEach(g=>g.addedNodes.forEach(l))).observe(h,{childList:!0,subtree:!0}),h.querySelectorAll("textarea").forEach(r),h.querySelectorAll("*").forEach(u=>u.shadowRoot&&c(u.shadowRoot)))}window.__textareas={fit:r,keyOf:e};let p=()=>c(document.body||document.documentElement);document.body?p():document.addEventListener("DOMContentLoaded",p)})();var na=globalThis,ho=na.ShadowRoot&&(na.ShadyCSS===void 0||na.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,uo=Symbol(),yi=new WeakMap,la=class{constructor(e,t,a){if(this._$cssResult$=!0,a!==uo)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.i,t=this.t;if(ho&&e===void 0){let a=t!==void 0&&t.length===1;a&&(e=yi.get(t)),e===void 0&&((this.i=e=new CSSStyleSheet).replaceSync(this.cssText),a&&yi.set(t,e))}return e}toString(){return this.cssText}},ke=i=>new la(typeof i=="string"?i:i+"",void 0,uo),pt=(i,...e)=>{let t=i.length===1?i[0]:e.reduce((a,o,s)=>a+(r=>{if(r._$cssResult$===!0)return r.cssText;if(typeof r=="number")return r;throw Error("Value passed to 'css' function must be a 'css' function result: "+r+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(o)+i[s+1],i[0]);return new la(t,i,uo)},xn=(i,e)=>{if(ho)i.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let t of e){let a=document.createElement("style"),o=na.litNonce;o!==void 0&&a.setAttribute("nonce",o),a.textContent=t.cssText,i.appendChild(a)}},ki=ho?i=>i:i=>i instanceof CSSStyleSheet?(e=>{let t="";for(let a of e.cssRules)t+=a.cssText;return ke(t)})(i):i,{is:_n,defineProperty:wn,getOwnPropertyDescriptor:yn,getOwnPropertyNames:kn,getOwnPropertySymbols:$n,getPrototypeOf:An}=Object,xa=globalThis,$i=xa.trustedTypes,Sn=$i?$i.emptyScript:"",Mn=xa.reactiveElementPolyfillSupport,Dt=(i,e)=>i,lo={toAttribute(i,e){switch(e){case Boolean:i=i?Sn:null;break;case Object:case Array:i=i==null?i:JSON.stringify(i)}return i},fromAttribute(i,e){let t=i;switch(e){case Boolean:t=i!==null;break;case Number:t=i===null?null:Number(i);break;case Object:case Array:try{t=JSON.parse(i)}catch{t=null}}return t}},Li=(i,e)=>!_n(i,e),Ai={attribute:!0,type:String,converter:lo,reflect:!1,useDefault:!1,hasChanged:Li};Symbol.metadata??=Symbol("metadata"),xa.litPropertyMetadata??=new WeakMap;var Ge=class extends HTMLElement{static addInitializer(e){this.o(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this.u&&[...this.u.keys()]}static createProperty(e,t=Ai){if(t.state&&(t.attribute=!1),this.o(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let a=Symbol(),o=this.getPropertyDescriptor(e,a,t);o!==void 0&&wn(this.prototype,e,o)}}static getPropertyDescriptor(e,t,a){let{get:o,set:s}=yn(this.prototype,e)??{get(){return this[t]},set(r){this[t]=r}};return{get:o,set(r){let n=o?.call(this);s?.call(this,r),this.requestUpdate(e,n,a)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??Ai}static o(){if(this.hasOwnProperty(Dt("elementProperties")))return;let e=An(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(Dt("finalized")))return;if(this.finalized=!0,this.o(),this.hasOwnProperty(Dt("properties"))){let t=this.properties,a=[...kn(t),...$n(t)];for(let o of a)this.createProperty(o,t[o])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[a,o]of t)this.elementProperties.set(a,o)}this.u=new Map;for(let[t,a]of this.elementProperties){let o=this.p(t,a);o!==void 0&&this.u.set(o,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let a=new Set(e.flat(1/0).reverse());for(let o of a)t.unshift(ki(o))}else e!==void 0&&t.push(ki(e));return t}static p(e,t){let a=t.attribute;return a===!1?void 0:typeof a=="string"?a:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this.v=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this.m=null,this._()}_(){this.S=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this.$(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this.P??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this.P?.delete(e)}$(){let e=new Map,t=this.constructor.elementProperties;for(let a of t.keys())this.hasOwnProperty(a)&&(e.set(a,this[a]),delete this[a]);e.size>0&&(this.v=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return xn(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this.P?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this.P?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,a){this._$AK(e,a)}C(e,t){let a=this.constructor.elementProperties.get(e),o=this.constructor.p(e,a);if(o!==void 0&&a.reflect===!0){let s=(a.converter?.toAttribute!==void 0?a.converter:lo).toAttribute(t,a.type);this.m=e,s==null?this.removeAttribute(o):this.setAttribute(o,s),this.m=null}}_$AK(e,t){let a=this.constructor,o=a.u.get(e);if(o!==void 0&&this.m!==o){let s=a.getPropertyOptions(o),r=typeof s.converter=="function"?{fromAttribute:s.converter}:s.converter?.fromAttribute!==void 0?s.converter:lo;this.m=o;let n=r.fromAttribute(t,s.type);this[o]=n??this.T?.get(o)??n,this.m=null}}requestUpdate(e,t,a,o=!1,s){if(e!==void 0){let r=this.constructor;if(o===!1&&(s=this[e]),a??=r.getPropertyOptions(e),!((a.hasChanged??Li)(s,t)||a.useDefault&&a.reflect&&s===this.T?.get(e)&&!this.hasAttribute(r.p(e,a))))return;this.M(e,t,a)}this.isUpdatePending===!1&&(this.S=this.k())}M(e,t,{useDefault:a,reflect:o,wrapped:s},r){a&&!(this.T??=new Map).has(e)&&(this.T.set(e,r??t??this[e]),s!==!0||r!==void 0)||(this._$AL.has(e)||(this.hasUpdated||a||(t=void 0),this._$AL.set(e,t)),o===!0&&this.m!==e&&(this.A??=new Set).add(e))}async k(){this.isUpdatePending=!0;try{await this.S}catch(t){Promise.reject(t)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this.v){for(let[o,s]of this.v)this[o]=s;this.v=void 0}let a=this.constructor.elementProperties;if(a.size>0)for(let[o,s]of a){let{wrapped:r}=s,n=this[o];r!==!0||this._$AL.has(o)||n===void 0||this.M(o,void 0,s,n)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this.P?.forEach(a=>a.hostUpdate?.()),this.update(t)):this.U()}catch(a){throw e=!1,this.U(),a}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this.P?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}U(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this.S}shouldUpdate(e){return!0}update(e){this.A&&=this.A.forEach(t=>this.C(t,this[t])),this.U()}updated(e){}firstUpdated(e){}};Ge.elementStyles=[],Ge.shadowRootOptions={mode:"open"},Ge[Dt("elementProperties")]=new Map,Ge[Dt("finalized")]=new Map,Mn?.({ReactiveElement:Ge}),(xa.reactiveElementVersions??=[]).push("2.1.2");var mo=globalThis,Si=i=>i,ca=mo.trustedTypes,Mi=ca?ca.createPolicy("lit-html",{createHTML:i=>i}):void 0,fo="$lit$",Ue=`lit$${Math.random().toFixed(9).slice(2)}$`,go="?"+Ue,Cn=`<${go}>`,lt=document,Ft=()=>lt.createComment(""),It=i=>i===null||typeof i!="object"&&typeof i!="function",bo=Array.isArray,Bi=i=>bo(i)||typeof i?.[Symbol.iterator]=="function",so=`[ 	
\f\r]`,Rt=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Ci=/-->/g,Ei=/>/g,rt=RegExp(`>|${so}(?:([^\\s"'>=/]+)(${so}*=${so}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),qi=/'/g,Ti=/"/g,Hi=/^(?:script|style|textarea|title)$/i,vo=i=>(e,...t)=>({_$litType$:i,strings:e,values:t}),d=vo(1),En=vo(2),Fc=vo(3),me=Symbol.for("lit-noChange"),v=Symbol.for("lit-nothing"),Oi=new WeakMap,nt=lt.createTreeWalker(lt,129);function Vi(i,e){if(!bo(i)||!i.hasOwnProperty("raw"))throw Error("invalid template strings array");return Mi!==void 0?Mi.createHTML(e):e}var Ui=(i,e)=>{let t=i.length-1,a=[],o,s=e===2?"<svg>":e===3?"<math>":"",r=Rt;for(let n=0;n<t;n++){let l=i[n],c,p,h=-1,u=0;for(;u<l.length&&(r.lastIndex=u,p=r.exec(l),p!==null);)u=r.lastIndex,r===Rt?p[1]==="!--"?r=Ci:p[1]!==void 0?r=Ei:p[2]!==void 0?(Hi.test(p[2])&&(o=RegExp("</"+p[2],"g")),r=rt):p[3]!==void 0&&(r=rt):r===rt?p[0]===">"?(r=o??Rt,h=-1):p[1]===void 0?h=-2:(h=r.lastIndex-p[2].length,c=p[1],r=p[3]===void 0?rt:p[3]==='"'?Ti:qi):r===Ti||r===qi?r=rt:r===Ci||r===Ei?r=Rt:(r=rt,o=void 0);let g=r===rt&&i[n+1].startsWith("/>")?" ":"";s+=r===Rt?l+Cn:h>=0?(a.push(c),l.slice(0,h)+fo+l.slice(h)+Ue+g):l+Ue+(h===-2?n:g)}return[Vi(i,s+(i[t]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),a]},Nt=class i{constructor({strings:e,_$litType$:t},a){let o;this.parts=[];let s=0,r=0,n=e.length-1,l=this.parts,[c,p]=Ui(e,t);if(this.el=i.createElement(c,a),nt.currentNode=this.el.content,t===2||t===3){let h=this.el.content.firstChild;h.replaceWith(...h.childNodes)}for(;(o=nt.nextNode())!==null&&l.length<n;){if(o.nodeType===1){if(o.hasAttributes())for(let h of o.getAttributeNames())if(h.endsWith(fo)){let u=p[r++],g=o.getAttribute(h).split(Ue),x=/([.?@])?(.*)/.exec(u);l.push({type:1,index:s,name:x[2],strings:g,ctor:x[1]==="."?pa:x[1]==="?"?ha:x[1]==="@"?ua:dt}),o.removeAttribute(h)}else h.startsWith(Ue)&&(l.push({type:6,index:s}),o.removeAttribute(h));if(Hi.test(o.tagName)){let h=o.textContent.split(Ue),u=h.length-1;if(u>0){o.textContent=ca?ca.emptyScript:"";for(let g=0;g<u;g++)o.append(h[g],Ft()),nt.nextNode(),l.push({type:2,index:++s});o.append(h[u],Ft())}}}else if(o.nodeType===8)if(o.data===go)l.push({type:2,index:s});else{let h=-1;for(;(h=o.data.indexOf(Ue,h+1))!==-1;)l.push({type:7,index:s}),h+=Ue.length-1}s++}}static createElement(e,t){let a=lt.createElement("template");return a.innerHTML=e,a}};function ct(i,e,t=i,a){if(e===me)return e;let o=a!==void 0?t.N?.[a]:t.O,s=It(e)?void 0:e._$litDirective$;return o?.constructor!==s&&(o?._$AO?.(!1),s===void 0?o=void 0:(o=new s(i),o._$AT(i,t,a)),a!==void 0?(t.N??=[])[a]=o:t.O=o),o!==void 0&&(e=ct(i,o._$AS(i,e.values),o,a)),e}var da=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}R(e){let{el:{content:t},parts:a}=this._$AD,o=(e?.creationScope??lt).importNode(t,!0);nt.currentNode=o;let s=nt.nextNode(),r=0,n=0,l=a[0];for(;l!==void 0;){if(r===l.index){let c;l.type===2?c=new _a(s,s.nextSibling,this,e):l.type===1?c=new l.ctor(s,l.name,l.strings,this,e):l.type===6&&(c=new ma(s,this,e)),this._$AV.push(c),l=a[++n]}r!==l?.index&&(s=nt.nextNode(),r++)}return nt.currentNode=lt,o}V(e){let t=0;for(let a of this._$AV)a!==void 0&&(a.strings!==void 0?(a._$AI(e,a,t),t+=a.strings.length-2):a._$AI(e[t])),t++}},_a=class Wi{get _$AU(){return this._$AM?._$AU??this.D}constructor(e,t,a,o){this.type=2,this._$AH=v,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=a,this.options=o,this.D=o?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=ct(this,e,t),It(e)?e===v||e==null||e===""?(this._$AH!==v&&this._$AR(),this._$AH=v):e!==this._$AH&&e!==me&&this.L(e):e._$litType$!==void 0?this.j(e):e.nodeType!==void 0?this.I(e):Bi(e)?this.H(e):this.L(e)}B(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}I(e){this._$AH!==e&&(this._$AR(),this._$AH=this.B(e))}L(e){this._$AH!==v&&It(this._$AH)?this._$AA.nextSibling.data=e:this.I(lt.createTextNode(e)),this._$AH=e}j(e){let{values:t,_$litType$:a}=e,o=typeof a=="number"?this._$AC(e):(a.el===void 0&&(a.el=Nt.createElement(Vi(a.h,a.h[0]),this.options)),a);if(this._$AH?._$AD===o)this._$AH.V(t);else{let s=new da(o,this),r=s.R(this.options);s.V(t),this.I(r),this._$AH=s}}_$AC(e){let t=Oi.get(e.strings);return t===void 0&&Oi.set(e.strings,t=new Nt(e)),t}H(e){bo(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,a,o=0;for(let s of e)o===t.length?t.push(a=new Wi(this.B(Ft()),this.B(Ft()),this,this.options)):a=t[o],a._$AI(s),o++;o<t.length&&(this._$AR(a&&a._$AB.nextSibling,o),t.length=o)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let a=Si(e).nextSibling;Si(e).remove(),e=a}}setConnected(e){this._$AM===void 0&&(this.D=e,this._$AP?.(e))}},dt=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,a,o,s){this.type=1,this._$AH=v,this._$AN=void 0,this.element=e,this.name=t,this._$AM=o,this.options=s,a.length>2||a[0]!==""||a[1]!==""?(this._$AH=Array(a.length-1).fill(new String),this.strings=a):this._$AH=v}_$AI(e,t=this,a,o){let s=this.strings,r=!1;if(s===void 0)e=ct(this,e,t,0),r=!It(e)||e!==this._$AH&&e!==me,r&&(this._$AH=e);else{let n=e,l,c;for(e=s[0],l=0;l<s.length-1;l++)c=ct(this,n[a+l],t,l),c===me&&(c=this._$AH[l]),r||=!It(c)||c!==this._$AH[l],c===v?e=v:e!==v&&(e+=(c??"")+s[l+1]),this._$AH[l]=c}r&&!o&&this.W(e)}W(e){e===v?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},pa=class extends dt{constructor(){super(...arguments),this.type=3}W(e){this.element[this.name]=e===v?void 0:e}},ha=class extends dt{constructor(){super(...arguments),this.type=4}W(e){this.element.toggleAttribute(this.name,!!e&&e!==v)}},ua=class extends dt{constructor(e,t,a,o,s){super(e,t,a,o,s),this.type=5}_$AI(e,t=this){if((e=ct(this,e,t,0)??v)===me)return;let a=this._$AH,o=e===v&&a!==v||e.capture!==a.capture||e.once!==a.once||e.passive!==a.passive,s=e!==v&&(a===v||o);o&&this.element.removeEventListener(this.name,this,a),s&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},ma=class{constructor(e,t,a){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=a}get _$AU(){return this._$AM._$AU}_$AI(e){ct(this,e)}},qn={q:fo,J:Ue,Z:go,F:1,G:Ui,K:da,X:Bi,Y:ct,tt:_a,st:dt,it:ha,et:ua,ht:pa,ot:ma},Tn=mo.litHtmlPolyfillSupport;Tn?.(Nt,_a),(mo.litHtmlVersions??=[]).push("3.3.3");var Yi=(i,e,t)=>{let a=t?.renderBefore??e,o=a._$litPart$;if(o===void 0){let s=t?.renderBefore??null;a._$litPart$=o=new _a(e.insertBefore(Ft(),s),s,void 0,t??{})}return o._$AI(i),o},xo=globalThis;var et=class extends Ge{constructor(){super(...arguments),this.renderOptions={host:this},this.rt=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this.rt=Yi(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this.rt?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this.rt?.setConnected(!1)}render(){return me}};et._$litElement$=!0,et.finalized=!0,xo.litElementHydrateSupport?.({LitElement:et});var On=xo.litElementPolyfillSupport;On?.({LitElement:et});(xo.litElementVersions??=[]).push("4.2.2");var{tt:Pn}=qn,Pi=i=>i,Rn=i=>i===null||typeof i!="object"&&typeof i!="function";var Ri=(i,e)=>e===void 0?i?._$litType$!==void 0:i?._$litType$===e,Dn=i=>i?._$litType$?.h!=null;var Ji=i=>i.strings===void 0,Di=()=>document.createComment(""),Qe=(i,e,t)=>{let a=i._$AA.parentNode,o=e===void 0?i._$AB:e._$AA;if(t===void 0){let s=a.insertBefore(Di(),o),r=a.insertBefore(Di(),o);t=new Pn(s,r,i,i.options)}else{let s=t._$AB.nextSibling,r=t._$AM,n=r!==i;if(n){let l;t._$AQ?.(i),t._$AM=i,t._$AP!==void 0&&(l=i._$AU)!==r._$AU&&t._$AP(l)}if(s!==o||n){let l=t._$AA;for(;l!==s;){let c=Pi(l).nextSibling;Pi(a).insertBefore(l,o),l=c}}}return t},Ze=(i,e,t=i)=>(i._$AI(e,t),i),zn={},jt=(i,e=zn)=>i._$AH=e,co=i=>i._$AH,ro=i=>{i._$AR(),i._$AA.remove()},Ki=i=>{i._$AR()};var Ae=i=>(...e)=>({_$litDirective$:i,values:e}),Oe=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,a){this.nt=e,this._$AM=t,this.ct=a}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}};var zt=(i,e)=>{let t=i._$AN;if(t===void 0)return!1;for(let a of t)a._$AO?.(e,!1),zt(a,e);return!0},fa=i=>{let e,t;do{if((e=i._$AM)===void 0)break;t=e._$AN,t.delete(i),i=e}while(t?.size===0)},Xi=i=>{for(let e;e=i._$AM;i=e){let t=e._$AN;if(t===void 0)e._$AN=t=new Set;else if(t.has(i))break;t.add(i),Nn(e)}};function Fn(i){this._$AN!==void 0?(fa(this),this._$AM=i,Xi(this)):this._$AM=i}function In(i,e=!1,t=0){let a=this._$AH,o=this._$AN;if(o!==void 0&&o.size!==0)if(e)if(Array.isArray(a))for(let s=t;s<a.length;s++)zt(a[s],!1),fa(a[s]);else a!=null&&(zt(a,!1),fa(a));else zt(this,i)}var Nn=i=>{i.type==2&&(i._$AP??=In,i._$AQ??=Fn)},Lt=class extends Oe{constructor(){super(...arguments),this._$AN=void 0}_$AT(e,t,a){super._$AT(e,t,a),Xi(this),this.isConnected=e._$AU}_$AO(e,t=!0){e!==this.isConnected&&(this.isConnected=e,e?this.reconnected?.():this.disconnected?.()),t&&(zt(this,e),fa(this))}setValue(e){if(Ji(this.nt))this.nt._$AI(e,this);else{let t=[...this.nt._$AH];t[this.ct]=e,this.nt._$AI(t,this,0)}}disconnected(){}reconnected(){}};var ga=class{constructor(e){this.lt=e}disconnect(){this.lt=void 0}reconnect(e){this.lt=e}deref(){return this.lt}},ba=class{constructor(){this.ut=void 0,this.dt=void 0}get(){return this.ut}pause(){this.ut??=new Promise(e=>this.dt=e)}resume(){this.dt?.(),this.ut=this.dt=void 0}};var va=class extends Lt{constructor(){super(...arguments),this.ft=new ga(this),this.vt=new ba}render(e,t){return me}update(e,[t,a]){if(this.isConnected||this.disconnected(),t===this.yt)return me;this.yt=t;let o=0,{ft:s,vt:r}=this;return(async(n,l)=>{for await(let c of n)if(await l(c)===!1)return})(t,async n=>{for(;r.get();)await r.get();let l=s.deref();if(l!==void 0){if(l.yt!==t)return!1;a!==void 0&&(n=a(n,o)),l.commitValue(n,o),o++}return!0}),me}commitValue(e,t){this.setValue(e)}disconnected(){this.ft.disconnect(),this.vt.pause()}reconnected(){this.ft.reconnect(this),this.vt.resume()}},Ic=Ae(va),Nc=Ae(class extends va{constructor(i){if(super(i),i.type!==2)throw Error("asyncAppend can only be used in child expressions")}update(i,e){return this.rt=i,super.update(i,e)}commitValue(i,e){e===0&&Ki(this.rt);let t=Qe(this.rt);Ze(t,i)}}),zi=i=>Dn(i)?i._$litType$.h:i.strings,jc=Ae(class extends Oe{constructor(i){super(i),this.bt=new WeakMap}render(i){return[i]}update(i,[e]){let t=Ri(this.gt)?zi(this.gt):null,a=Ri(e)?zi(e):null;if(t!==null&&(a===null||t!==a)){let o=co(i).pop(),s=this.bt.get(t);if(s===void 0){let r=document.createDocumentFragment();s=Yi(v,r),s.setConnected(!1),this.bt.set(t,s)}jt(s,[o]),Qe(s,void 0,o)}if(a!==null){if(t===null||t!==a){let o=this.bt.get(a);if(o!==void 0){let s=co(o).pop();Ki(i),Qe(i,void 0,s),jt(i,[s])}}this.gt=e}else this.gt=void 0;return this.render(e)}});var Lc=Ae(class extends Oe{constructor(i){if(super(i),i.type!==1||i.name!=="class"||i.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(i){return" "+Object.keys(i).filter(e=>i[e]).join(" ")+" "}update(i,[e]){if(this.wt===void 0){this.wt=new Set,i.strings!==void 0&&(this._t=new Set(i.strings.join(" ").split(/\s/).filter(a=>a!=="")));for(let a in e)e[a]&&!this._t?.has(a)&&this.wt.add(a);return this.render(e)}let t=i.element.classList;for(let a of this.wt)a in e||(t.remove(a),this.wt.delete(a));for(let a in e){let o=!!e[a];o===this.wt.has(a)||this._t?.has(a)||(o?(t.add(a),this.wt.add(a)):(t.remove(a),this.wt.delete(a)))}return me}}),jn={},Bc=Ae(class extends Oe{constructor(){super(...arguments),this.St=jn}render(i,e){return e()}update(i,[e,t]){if(Array.isArray(e)){if(Array.isArray(this.St)&&this.St.length===e.length&&e.every((a,o)=>a===this.St[o]))return me}else if(this.St===e)return me;return this.St=Array.isArray(e)?Array.from(e):e,this.render(e,t)}});var Hc=Ae(class extends Oe{constructor(){super(...arguments),this.key=v}render(i,e){return this.key=i,e}update(i,[e,t]){return e!==this.key&&(jt(i),this.key=e),t}}),Zi=Ae(class extends Oe{constructor(i){if(super(i),i.type!==3&&i.type!==1&&i.type!==4)throw Error("The `live` directive is not allowed on child or event bindings");if(!Ji(i))throw Error("`live` bindings can only contain a single expression")}render(i){return i}update(i,[e]){if(e===me||e===v)return e;let t=i.element,a=i.name;if(i.type===3){if(e===t[a])return me}else if(i.type===4){if(!!e===t.hasAttribute(a))return me}else if(i.type===1&&t.getAttribute(a)===e+"")return me;return jt(i),e}});var no=new WeakMap,Vc=Ae(class extends Lt{render(i){return v}update(i,[e]){let t=e!==this.lt;return t&&this.$t(void 0),(t||this.Tt!==this.xt)&&(this.lt=e,this.Et=i.options?.host,this.$t(this.xt=i.element)),v}$t(i){if(this.lt!==void 0)if(this.isConnected||(i=void 0),typeof this.lt=="function"){let e=this.Et??globalThis,t=no.get(e);t===void 0&&(t=new WeakMap,no.set(e,t)),t.get(this.lt)!==void 0&&this.lt.call(this.Et,void 0),t.set(this.lt,i),i!==void 0&&this.lt.call(this.Et,i)}else this.lt.value=i}get Tt(){return typeof this.lt=="function"?no.get(this.Et??globalThis)?.get(this.lt):this.lt?.value}disconnected(){this.Tt===this.xt&&this.$t(void 0)}reconnected(){this.$t(this.xt)}}),Fi=(i,e,t)=>{let a=new Map;for(let o=e;o<=t;o++)a.set(i[o],o);return a},tt=Ae(class extends Oe{constructor(i){if(super(i),i.type!==2)throw Error("repeat() can only be used in text expressions")}Ct(i,e,t){let a;t===void 0?t=e:e!==void 0&&(a=e);let o=[],s=[],r=0;for(let n of i)o[r]=a?a(n,r):r,s[r]=t(n,r),r++;return{values:s,keys:o}}render(i,e,t){return this.Ct(i,e,t).values}update(i,[e,t,a]){let o=co(i),{values:s,keys:r}=this.Ct(e,t,a);if(!Array.isArray(o))return this.Pt=r,s;let n=this.Pt??=[],l=[],c,p,h=0,u=o.length-1,g=0,x=s.length-1;for(;h<=u&&g<=x;)if(o[h]===null)h++;else if(o[u]===null)u--;else if(n[h]===r[g])l[g]=Ze(o[h],s[g]),h++,g++;else if(n[u]===r[x])l[x]=Ze(o[u],s[x]),u--,x--;else if(n[h]===r[x])l[x]=Ze(o[h],s[x]),Qe(i,l[x+1],o[h]),h++,x--;else if(n[u]===r[g])l[g]=Ze(o[u],s[g]),Qe(i,o[h],o[u]),u--,g++;else if(c===void 0&&(c=Fi(r,g,x),p=Fi(n,h,u)),c.has(n[h]))if(c.has(n[u])){let _=p.get(r[g]),$=_!==void 0?o[_]:null;if($===null){let w=Qe(i,o[h]);Ze(w,s[g]),l[g]=w}else l[g]=Ze($,s[g]),Qe(i,o[h],$),o[_]=null;g++}else ro(o[u]),u--;else ro(o[h]),h++;for(;g<=x;){let _=Qe(i,l[x+1]);Ze(_,s[g]),l[g++]=_}for(;h<=u;){let _=o[h++];_!==null&&ro(_)}return this.Pt=r,jt(i,l),me}}),Gi="important",Ln=" !"+Gi,Uc=Ae(class extends Oe{constructor(i){if(super(i),i.type!==1||i.name!=="style"||i.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(i){return Object.keys(i).reduce((e,t)=>{let a=i[t];return a==null?e:e+`${t=t.includes("-")?t:t.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${a};`},"")}update(i,[e]){let{style:t}=i.element;if(this.Mt===void 0)return this.Mt=new Set(Object.keys(e)),this.render(e);for(let a of this.Mt)e[a]==null&&(this.Mt.delete(a),a.includes("-")?t.removeProperty(a):t[a]=null);for(let a in e){let o=e[a];if(o!=null){this.Mt.add(a);let s=typeof o=="string"&&o.endsWith(Ln);a.includes("-")||s?t.setProperty(a,s?o.slice(0,-11):o,s?Gi:""):t[a]=o}}return me}}),Wc=Ae(class extends Oe{constructor(i){if(super(i),i.type!==2)throw Error("templateContent can only be used in child bindings")}render(i){return this.At===i?me:(this.At=i,document.importNode(i.content,!0))}}),ft=class extends Oe{constructor(e){if(super(e),this.gt=v,e.type!==2)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(e){if(e===v||e==null)return this.kt=void 0,this.gt=e;if(e===me)return e;if(typeof e!="string")throw Error(this.constructor.directiveName+"() called with a non-string value");if(e===this.gt)return this.kt;this.gt=e;let t=[e];return t.raw=t,this.kt={_$litType$:this.constructor.resultType,strings:t,values:[]}}};ft.directiveName="unsafeHTML",ft.resultType=1;var Yc=Ae(ft);var Bt=class extends ft{};Bt.directiveName="unsafeSVG",Bt.resultType=2;var we=Ae(Bt),Ii=i=>!Rn(i)&&typeof i.then=="function",Ni=1073741823;var po=class extends Lt{constructor(){super(...arguments),this.Ot=Ni,this.Ut=[],this.ft=new ga(this),this.vt=new ba}render(...e){return e.find(t=>!Ii(t))??me}update(e,t){let a=this.Ut,o=a.length;this.Ut=t;let s=this.ft,r=this.vt;this.isConnected||this.disconnected();for(let n=0;n<t.length&&!(n>this.Ot);n++){let l=t[n];if(!Ii(l))return this.Ot=n,l;n<o&&l===a[n]||(this.Ot=Ni,o=0,Promise.resolve(l).then(async c=>{for(;r.get();)await r.get();let p=s.deref();if(p!==void 0){let h=p.Ut.indexOf(l);h>-1&&h<p.Ot&&(p.Ot=h,p.setValue(c))}}))}return me}disconnected(){this.ft.disconnect(),this.vt.pause()}reconnected(){this.ft.reconnect(this),this.vt.resume()}},Jc=Ae(po);var Bn=Symbol.for(""),Hn=i=>{if(i?.r===Bn)return i?._$litStatic$};var ji=new Map,Qi=i=>(e,...t)=>{let a=t.length,o,s,r=[],n=[],l,c=0,p=!1;for(;c<a;){for(l=e[c];c<a&&(s=t[c],(o=Hn(s))!==void 0);)l+=o+e[++c],p=!0;c!==a&&n.push(s),r.push(l),c++}if(c===a&&r.push(e[a]),p){let h=r.join("$$lit$$");(e=ji.get(h))===void 0&&(r.raw=r,ji.set(h,e=r)),t=n}return i(e,...t)},Kc=Qi(d),Xc=Qi(En);window.litDisableBundleWarning||console.warn("Lit has been loaded from a bundle that combines all core features into a single file. To reduce transfer size and parsing cost, consider using the `lit` npm package directly in your project.");(function(){if(typeof window>"u"||window.tecladoComputador)return;let i='a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]',e={ArrowLeft:-1,ArrowUp:-1,ArrowRight:1,ArrowDown:1,Home:-1/0,End:1/0},t=".btn.primary, .btn.pri, .sair-salvar, [data-principal]",a="rgb(26, 127, 55)",o="form, section, .panel, .card, .sec, [role=dialog]",s='button[aria-label^="Conversar"], [data-conversar]',r="[data-caminho], [role=tab], .tabs > button, .tabbar > button, #nav button",n="nav, aside, .side, #side, #lado",l=/^\s*(?:(?:ver|mostrar) (?:mais|menos)\b|mais \d+\s*$)/i,c='[aria-label="Voltar"], [data-voltar]',p=C=>C.checked===!0||C.classList.contains("on")||C.getAttribute("aria-checked")==="true"||C.getAttribute("aria-pressed")==="true"||C.getAttribute("aria-selected")==="true";function h(C){if(!C.name)return null;let U=[...C.getRootNode().querySelectorAll('input[type="radio"]')].filter(ie=>ie.name===C.name&&ie.form===C.form),ae=C.parentElement;for(;ae&&!U.every(ie=>ae.contains(ie));)ae=ae.parentElement;return ae}let u=()=>typeof matchMedia=="function"&&matchMedia("(hover: hover) and (pointer: fine)").matches;function g(){let C=document.activeElement;for(;C&&C.shadowRoot&&C.shadowRoot.activeElement;)C=C.shadowRoot.activeElement;return C}let x=C=>!!C&&C.getClientRects().length>0&&getComputedStyle(C).visibility!=="hidden";function _(C){return[...C.querySelectorAll(i)].filter(y=>y.tabIndex>=0&&!y.hasAttribute("data-sem-tab")&&!y.closest("[inert]")&&x(y))}function $(C,y){if(!C||!y)return null;let U=[...C.querySelectorAll(y)].filter(x);return U.length?U[U.length-1]:null}let w=(C,y)=>{for(let U=y;U;U=U.parentNode||U.host)if(U===C)return!0;return!1},T=()=>!!document.querySelector(".ss-wrap"),j=C=>!!C&&!!C.matches&&C.matches('textarea, [contenteditable]:not([contenteditable="false"]), input:not([type="checkbox"]):not([type="radio"]):not([type="button"]):not([type="submit"]):not([type="reset"]):not([type="range"]):not([type="color"]):not([type="file"])'),q=null,N=C=>{let y=q?q():null;for(let U of[document.documentElement,y&&y.host])U&&U.getAttribute("data-foco")!==C&&U.setAttribute("data-foco",C)};window.tecladoComputador=function(C){let y=Object.assign({raiz:()=>document,janelas:"",grupos:".chip-row, .seg, [role=radiogroup], [role=group]",adicionar:"",principal:t,resultados:"[data-resultados]",conversar:s,abas:r},C||{});q=y.raiz;let U=[],ae=(f,M,O,R=!0)=>{!f||!f.addEventListener||(f.addEventListener(M,O,R),U.push(()=>f.removeEventListener(M,O,R)))},ie=(f,M)=>{if(!M)return null;if(f&&typeof f.getElementById=="function")return f.getElementById(M)||document.getElementById?.(M)||null;let O=typeof CSS<"u"&&CSS.escape?CSS.escape(M):String(M).replace(/[^a-zA-Z0-9_-]/g,"\\$&");try{return f?.querySelector?.(`#${O}`)||document.getElementById?.(M)||null}catch{return document.getElementById?.(M)||null}};window.__teclasFoco||(window.__teclasFoco=!0,window.addEventListener("pointerdown",()=>N("ponteiro"),!0)),ae(window,"keydown",f=>{(f.key==="Tab"||/^(Arrow|Page)|^(Home|End)$/.test(f.key)&&!j(g()))&&N("teclado")},!0);let ne=f=>!!f&&!!f.matches&&f.matches('input[type="search"], input[data-busca], [data-busca] input'),ee=f=>y.janelas&&f.closest&&f.closest(y.janelas)||y.raiz(),H=f=>{let M=ee(f),O=f.closest(n),R=M?[...M.querySelectorAll('input[type="search"], input[data-busca], [data-busca] input')].filter(X=>x(X)&&X.closest(n)===O&&X.compareDocumentPosition(f)&Node.DOCUMENT_POSITION_FOLLOWING):[];return R.length?R[R.length-1]:null},B="li, [role=listitem], [role=option], tr, [data-resultado]",b=f=>[...f.querySelectorAll(i)].filter(M=>!!M.closest(B)&&w(f,M.closest(B))&&!M.matches("input, select, textarea")),A=f=>b(f).filter(M=>!M.disabled&&x(M)&&(M.tabIndex>=0||M.hasAttribute("data-res"))),S=f=>{let M=new Map;for(let O of A(f)){let R=O.closest(B);(!M.has(R)||O.hasAttribute("data-abre")&&!M.get(R).hasAttribute("data-abre"))&&M.set(R,O)}return[...M.values()]},z=f=>{let M=ee(f),O=M?[...M.querySelectorAll(y.resultados)].filter(G=>f.compareDocumentPosition(G)&Node.DOCUMENT_POSITION_FOLLOWING):[],R=[...new Set(O.filter(G=>H(G)===f).flatMap(S))];if(R.length)return R;let X=O.find(G=>S(G).length);return X?S(X):[]},D=()=>{let f=y.raiz();if(f){for(let M of f.querySelectorAll(y.resultados)){let O=H(M);for(let R of b(M))if(O&&R.tabIndex>=0)R.setAttribute("data-res",R.getAttribute("tabindex")||""),R.tabIndex=-1;else if(!O&&R.hasAttribute("data-res")){let X=R.getAttribute("data-res");X?R.setAttribute("tabindex",X):R.removeAttribute("tabindex"),R.removeAttribute("data-res")}}for(let M of f.querySelectorAll("button, a[href], [role=button]"))M.tabIndex<0||(l.test(M.textContent||"")||y.janelas&&M.matches(c)&&M.closest(y.janelas))&&(M.tabIndex=-1)}},Y=f=>f.matches('input[type="radio"]')?f.closest(y.grupos)||h(f):f.matches("button, [role=radio]")?f.closest(y.grupos):null,oe=(f,M)=>M&&M.matches&&M.matches('input[type="radio"]')?[...f.querySelectorAll('input[type="radio"]')].filter(O=>!O.disabled&&O.name===M.name&&x(O)):[...f.querySelectorAll("button:not([disabled]), [role=radio], [role=tab]")].filter(O=>x(O)&&O.closest(y.grupos)===f),J=f=>{let M=y.raiz();if(M)for(let O of M.querySelectorAll(y.grupos)){let R=[...O.querySelectorAll("button, [role=radio]")].filter(G=>G.closest(y.grupos)===O&&!G.disabled&&(G.tabIndex>=0||G.hasAttribute("data-rod")));if(R.length<2)continue;let X=R.includes(f)?f:R.find(p)||R[0];for(let G of R)if(G===X){if(!G.hasAttribute("data-rod"))continue;let re=G.getAttribute("data-rod");re?G.setAttribute("tabindex",re):G.removeAttribute("tabindex"),G.removeAttribute("data-rod")}else G.hasAttribute("data-rod")||(G.setAttribute("data-rod",G.getAttribute("tabindex")||""),G.tabIndex=-1)}},ce=()=>{if(!y.adicionar||typeof y.adicionar!="string")return null;let f=y.raiz(),M=f?[...f.querySelectorAll(y.adicionar)].filter(O=>!O.disabled):[];return M.find(x)||M[0]||null},de=()=>{let f=y.raiz(),M=$(f,y.janelas);if(!M){let X=g();if(M=X&&X.closest&&X!==document.body?X.closest(o):null,!M||!w(f,M))return null}let O=[...M.querySelectorAll(y.principal)].filter(X=>!X.disabled&&X.getAttribute("aria-disabled")!=="true"&&!X.closest("[inert]")&&x(X)),R=O.filter(X=>getComputedStyle(X).backgroundColor===a);return R[R.length-1]||(M.matches(y.janelas||":not(*)")?O[O.length-1]:null)||null},E='input[type="search"], input[data-busca], [data-busca] input',V=f=>f?[...f.querySelectorAll(E)].filter(M=>!M.disabled&&!M.closest("[inert]")&&x(M)):[],Q=()=>{let f=y.raiz(),M=V($(f,y.janelas)||f);return M.find(O=>!O.closest(n))||M[0]||null},he=()=>{let f=y.raiz();return!f||$(f,y.janelas)?null:V(f).find(M=>!M.closest(n))||null},fe=()=>{if(!y.conversar||typeof y.conversar!="string")return null;let f=y.raiz();return(f?[...f.querySelectorAll(y.conversar)].filter(O=>!O.disabled&&!O.closest("[inert]")):[]).find(x)||null},De=()=>{let f=y.raiz(),M=$(f,y.janelas),O=M||f,R=O?[...O.querySelectorAll(".dobrar-tudo")].filter(re=>!re.hidden&&!re.disabled&&!re.closest("[inert]")&&x(re)):[];if(!R.length)return null;let X=g(),G=!M&&X&&X.closest&&X!==document.body?X.closest(o):null;return G&&R.find(re=>w(G,re))||R.find(re=>!re.closest(n))||R[0]},ze=(f,M)=>{let O=(f.getAttribute("aria-label")||f.textContent||"").replace(/\s+/g," ").trim(),R=O?`${O} (${M})`:M;f.title!==R&&(f.title=R)};ae(window,"pointerover",f=>{if(f.pointerType&&f.pointerType!=="mouse")return;let M=f.composedPath().find(R=>R instanceof Element&&R.matches("input")&&ne(R));if(M)return M===Q()&&ze(M,"F1");let O=f.composedPath().find(R=>R instanceof Element&&R.matches("button, a[href], [role=button]"));O&&(O===ce()?ze(O,"F2"):O===de()?ze(O,"F4"):O===fe()?ze(O,"F3"):O.matches(".dobrar-tudo")&&O===De()&&ze(O,O.getAttribute("data-estado")==="fechar"?"F6 ou Ctrl+<":"F6 ou Ctrl+>"))},!0);let st=0;ae(window,"click",f=>{if(!f.detail||!y.abas||!u())return;let M=f.composedPath().find(G=>G instanceof Element&&G.matches(y.abas));if(!M||M.matches(".fab, .tab-add, [data-sem-procurar], input, textarea, select")||typeof y.adicionar=="string"&&y.adicionar&&M.matches(y.adicionar)||y.janelas&&M.closest(y.janelas))return;let O=++st,R=0,X=()=>{if(O!==st)return;let G=y.raiz(),re=g();if(re&&re!==document.body&&re!==M&&re!==(G&&G.host)&&re.isConnected&&!M.contains(re)&&!(re.closest&&re.closest(y.abas)))return;let $e=he();if($e){g()!==$e&&$e.focus({preventScroll:!0});return}++R<10&&setTimeout(X,60)};setTimeout(X,0)},!0),ae(window,"keydown",f=>{if(f.defaultPrevented||f.altKey||T())return;if(f.ctrlKey||f.metaKey){let te=f.key===">"||f.code==="Period"?"abrir":f.key==="<"||f.code==="Comma"?"fechar":"";if(!te||f.repeat)return;let pe=De();if(!pe||!window.dobrarTudo)return;f.preventDefault(),f.stopPropagation(),window.dobrarTudo.alternar(pe,te);return}let M=y.raiz(),O=$(M,y.janelas),R=g();if(f.key==="F6"){let te=f.shiftKey||f.repeat?null:De();if(!te)return;f.preventDefault(),f.stopPropagation(),te.click();return}if(f.key==="F3"){if(f.shiftKey||f.repeat||O||!y.conversar)return;let te=typeof y.conversar=="function"?null:fe();if(typeof y.conversar!="function"&&!te)return;f.preventDefault(),f.stopPropagation(),te?te.click():y.conversar();return}if(f.key==="F1"){let te=f.shiftKey||f.repeat?null:Q();if(!te)return;f.preventDefault(),f.stopPropagation(),N("teclado"),te.focus(),te.select?.();return}if(f.key==="F2"||f.key==="F4"){if(f.shiftKey||f.repeat)return;if(f.key==="F2"){if(O||!y.adicionar)return;if(f.preventDefault(),typeof y.adicionar=="function")y.adicionar();else{let pe=ce();pe&&pe.click()}return}let te=de();if(!te)return;f.preventDefault(),f.stopPropagation(),R&&R!==te&&R.matches&&R.matches("input, textarea, select, [contenteditable]")&&R.blur(),setTimeout(()=>{let pe=de()||te;pe.isConnected&&pe.click()},0);return}let X=(te,pe=!0,xe=R)=>{let Xe=new Set,ge=[];for(let _e of _(O)){let Ce=Y(_e);if(!Ce){ge.push(_e);continue}if(Xe.has(Ce))continue;Xe.add(Ce);let Ne=_(Ce).filter(io=>Y(io)===Ce);ge.push(Ne.find(p)||Ne[0]||_e)}if(!ge.length)return null;let qe=w(O,xe)?Y(xe):null,Te=qe?ge.findIndex(_e=>Y(_e)===qe):ge.indexOf(xe);return Te<0&&!w(O,xe)&&(Te=te?0:-1),!pe&&(te?Te<=0:Te>=ge.length-1)?null:te?ge[(Te<=0?ge.length:Te)-1]:ge[(Te+1)%ge.length]},G=R&&R.closest&&R.closest(B)?R.closest(y.resultados):null;if(f.key==="Tab"){if(D(),G){let pe=H(G);if(f.shiftKey&&pe){f.preventDefault(),pe.focus();return}if(!O)return;let xe=X(!1,!0,pe||R);if(!xe)return;f.preventDefault(),xe.focus();return}if(!O){J(R);return}let te=X(f.shiftKey);if(!te)return;f.preventDefault(),te.focus();return}if(!(f.key in e)||!R||!R.closest)return;if(f.key==="ArrowDown"&&ne(R)){let te=z(R);if(!te.length)return;D(),f.preventDefault(),f.stopPropagation(),N("teclado"),te[0].focus();return}if(G&&(f.key==="ArrowUp"||f.key==="ArrowDown"||f.key==="Home"||f.key==="End")){let te=R.closest(B),pe=Te=>Te.closest(B)===te,xe=H(G),Xe=xe?z(xe):[],ge=Xe.some(pe)?Xe:S(G),qe=ge.findIndex(pe);if(qe<0)return;f.preventDefault(),f.stopPropagation(),f.key==="Home"?ge[0].focus():f.key==="End"?ge[ge.length-1].focus():f.key==="ArrowDown"?ge[Math.min(ge.length-1,qe+1)].focus():qe>0?ge[qe-1].focus():xe&&xe.focus();return}if(R.matches('input:not([type="checkbox"]):not([type="radio"]), textarea, select, [contenteditable]'))return;let re=Y(R)||R.closest(y.grupos);if(G&&!re){let te=A(G).filter(xe=>xe.closest(B)===R.closest(B)),pe=te.includes(R)&&te[te.indexOf(R)+e[f.key]];if(!pe)return;f.preventDefault(),f.stopPropagation(),pe.focus();return}if(!re||O&&!w(O,re))return;let $e=oe(re,R),vi=$e.indexOf(R);if(vi<0||$e.length<2)return;let xi=te=>{te.focus(),te.matches('input[type="radio"]')&&!te.checked&&te.click()};if(f.key==="ArrowUp"||f.key==="ArrowDown"){let te=f.key==="ArrowDown",pe=R.getBoundingClientRect(),xe=pe.top+pe.height/2,Xe=pe.left+pe.width/2,ge=_e=>{let Ce=_e.getBoundingClientRect();return[Ce.left+Ce.width/2,Ce.top+Ce.height/2]},qe=$e.filter(_e=>_e!==R).map(_e=>[_e,...ge(_e)]).filter(([,,_e])=>te?_e>xe+pe.height/2:_e<xe-pe.height/2);if(qe.length){let _e=te?Math.min(...qe.map(Ne=>Ne[2])):Math.max(...qe.map(Ne=>Ne[2])),Ce=qe.filter(Ne=>Math.abs(Ne[2]-_e)<pe.height/2);Ce.sort((Ne,io)=>Math.abs(Ne[1]-Xe)-Math.abs(io[1]-Xe)),f.preventDefault(),f.stopPropagation(),xi(Ce[0][0]);return}if(!O)return;let Te=X(!te,!1);f.preventDefault(),f.stopPropagation(),Te&&Te.focus();return}f.preventDefault(),f.stopPropagation();let oo=e[f.key],vn=oo===-1/0?0:oo===1/0?$e.length-1:Math.max(0,Math.min($e.length-1,vi+oo));xi($e[vn])},!0);let He=(f,M,O=!0)=>{ae(window,f,M,O);let R=y.raiz();R&&R!==document&&ae(R,f,M,O)};He("contentvisibilityautostatechange",f=>{let M=f.target;M&&M.setAttribute&&M.setAttribute("data-offscreen",f.skipped?"true":"false")},!0);let Ke=0,Tt=0,Me=null,Fe="",Ve=y.realce!==!1&&typeof MutationObserver=="function"&&typeof requestAnimationFrame=="function"?new MutationObserver(()=>{!Ke&&!Tt&&(Tt=requestAnimationFrame(()=>Ot()))}):null,Ot=f=>{Ke=Tt=0;let M=y.raiz();Me&&!Me.isConnected&&(Me=Me.id&&M&&[...M.querySelectorAll(E)].find(R=>R.id===Me.id)||Q());let O=Me&&x(Me)&&Me.value||"";f&&O===Fe||(Fe=O,W(M,O),Ve&&(Ve.disconnect(),O.trim()&&M&&Ve.observe(M,{childList:!0,subtree:!0,characterData:!0,attributes:!0,attributeFilter:["hidden"]})))},Pt=f=>{y.realce===!1||!ne(f.target)||(Me=f.target,clearTimeout(Ke),Ke=setTimeout(()=>Ot(!0),150))};He("input",Pt,!0),He("search",Pt,!0),He("click",f=>{if(f.defaultPrevented||typeof HTMLDialogElement<"u"&&"closedBy"in HTMLDialogElement.prototype)return;let M=f.target;if(!M||M.localName!=="dialog"||!M.open||M.getAttribute("closedby")!=="any")return;let O=M.getBoundingClientRect();if(!(O.top<=f.clientY&&f.clientY<=O.top+O.height&&O.left<=f.clientX&&f.clientX<=O.left+O.width)){let X=typeof CustomEvent=="function"?new CustomEvent("cancel",{cancelable:!0}):null;(!X||M.dispatchEvent?.(X)!==!1)&&M.close?.()}},!1);let ra=L(y.raiz());return()=>{q===y.raiz&&(q=null);for(let f of U)f();U.length=0,clearTimeout(Ke),Ve?.disconnect(),ra?.()}};function L(C){if(!(C&&C.host))return k(C);let y=null,U=null,ae=()=>{let ne=C.querySelector?.("main")||null;ne!==y&&(U?.(),U=null,y=ne,ne&&(U=k(C)))},ie=typeof MutationObserver=="function"?new MutationObserver(ae):null;return ie?.observe(C,{childList:!0,subtree:!0}),ae(),()=>{ie?.disconnect?.(),U?.()}}let K="M12 19V5M5 12l7-7 7 7",Z="M12 5v14M19 12l-7 7-7-7",F=160;function k(C){let y=!!(C&&C.host),U=y?C.querySelector?.("main"):null;if(y&&!U)return()=>{};let ae=y?C:document.head,ie=y?U:document.body;if(!ie||!ae||(y?C.querySelector?.("#mwg-rolagem-css"):document.getElementById?.("mwg-rolagem-css")))return()=>{};let ne=document.createElement("style");ne.id="mwg-rolagem-css";let ee=f=>document.createElementNS?document.createElementNS("http://www.w3.org/2000/svg",f):document.createElement(f),H=(f,M)=>`.mwg-topo{position:fixed;right:16px;bottom:var(--mwg-baixo,calc(16px + env(safe-area-inset-bottom,0px)));z-index:25;width:44px;height:44px;border-radius:50%;border:1px solid color-mix(in srgb,currentColor 16%,${f});background:${f};color:${M};box-shadow:0 4px 16px rgba(0,0,0,.16);display:grid;place-items:center;cursor:pointer;visibility:hidden;opacity:0;pointer-events:none;translate:0 12px;transition:visibility .22s,opacity .22s ease,translate .22s ease}`,B=[".mwg-topo svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}","@media (min-width:900px){.mwg-topo{bottom:var(--mwg-baixo,24px);right:24px}}","@media (prefers-reduced-motion:reduce){.mwg-topo{transition:none}}"],b=f=>[`${f}[data-rolagem-modo='fim'] .mwg-topo{left:calc(var(--mwg-fim-x,50%) - 22px);right:auto;bottom:var(--mwg-fim-y,24px)}`,`${f}[data-rolagem-modo='fim']:not([data-longe='1']) .mwg-topo{visibility:hidden;opacity:0;pointer-events:none;translate:0 12px}`,`${f}[data-rolagem-modo='fim'][data-longe='1'] .mwg-topo{visibility:visible;opacity:1;pointer-events:auto;translate:0 0}`];ne.textContent=y?[".mwg-prog{position:sticky;left:0;top:0;width:100%;height:2.5px;margin-bottom:-2.5px;pointer-events:none;z-index:20;transform-origin:0 50%;transform:scaleX(0);background:var(--rv-accent,#1a7f37)}","@media (prefers-reduced-motion:no-preference){@supports (animation-timeline:scroll()){@keyframes mwg-grow{from{transform:scaleX(0)}to{transform:scaleX(1)}}.mwg-prog{animation:mwg-grow auto linear both;animation-timeline:scroll(nearest block)}}}",".mwg-sentinela{height:0;width:0;visibility:hidden;pointer-events:none}",H("var(--rv-surface,#fff)","var(--rv-text,#111)"),...B,".mwg-topo:focus-visible{outline:2px solid var(--rv-accent,#1a7f37);outline-offset:2px}","main[data-rolado='1'] .mwg-topo{visibility:visible;opacity:1;pointer-events:auto;translate:0 0}",...b("main"),".root:has(.sheet,.sair-caixa,dialog[open]) .mwg-topo{visibility:hidden!important;opacity:0!important;pointer-events:none!important}"].join(`
`):[".mwg-prog{position:fixed;left:0;top:0;width:100%;height:2.5px;pointer-events:none;z-index:28;transform-origin:0 50%;transform:scaleX(0);background:var(--a,var(--accent,var(--verde,#1a7f37)))}","@media (prefers-reduced-motion:no-preference){@supports (animation-timeline:scroll()){@keyframes mwg-grow{from{transform:scaleX(0)}to{transform:scaleX(1)}}.mwg-prog{animation:mwg-grow auto linear both;animation-timeline:scroll(root block)}}}","html{container-type:scroll-state}",".mwg-sentinela{position:absolute;top:0;left:0;width:0;height:0;visibility:hidden;pointer-events:none}",H("var(--surface,var(--card,#fff))","var(--ink,var(--text,#111))"),...B,".mwg-topo:focus-visible{outline:2px solid var(--a,var(--accent,#1a7f37));outline-offset:2px}","html[data-rolado='1'] .mwg-topo{visibility:visible;opacity:1;pointer-events:auto;translate:0 0}","@supports (container-type:scroll-state){@container scroll-state(scrollable:top){.mwg-topo{visibility:visible;opacity:1;pointer-events:auto;translate:0 0}}}",...b("html"),"body:has(dialog[open],.veu,.folha.on,.chat.on,.janela:not([hidden]),.jn-fundo:not([hidden]),.sair-fundo:not([hidden])) .mwg-topo{visibility:hidden!important;opacity:0!important;pointer-events:none!important}"].join(`
`),ae.appendChild(ne);let A=document.createElement("div");A.className="mwg-prog",A.setAttribute("aria-hidden","true");let S=document.createElement("div");S.className="mwg-sentinela",S.setAttribute("aria-hidden","true"),ie.insertBefore(S,ie.firstChild||null),ie.insertBefore(A,S);let z=document.createElement("button");z.type="button",z.className="mwg-topo",z.setAttribute("aria-label","Ir para o come\xE7o"),z.setAttribute("title","Ir para o come\xE7o");let D=ee("svg");D.setAttribute("viewBox","0 0 24 24"),D.setAttribute("aria-hidden","true");let Y=ee("path");Y.setAttribute("d",K),D.appendChild(Y),z.appendChild(D);let oe=y?U:window,J=y?U:document.documentElement,ce=y?U:document,de=null,E=()=>de||ce.querySelector?.('h1, [role="heading"][aria-level="1"]')||(y?U:document.querySelector?.('main, [role="main"], #view'))||null,V=f=>{f&&(f.hasAttribute?.("tabindex")||f.setAttribute("tabindex","-1"),f.focus?.({preventScroll:!0}))},Q=f=>!!f&&(f.scrollHeight||0)>(f.clientHeight||0)+1&&/auto|scroll/.test(String(getComputedStyle(f).overflowY)),he=()=>y?U:document.scrollingElement||document.documentElement,fe=()=>{if(Q(de))return de.scrollHeight-(de.scrollTop||0)-de.clientHeight;let f=he(),M=y?f.scrollTop||0:window.scrollY||0;return(f.scrollHeight||0)-M-((y?f.clientHeight:window.innerHeight)||0)},De=()=>{try{return He(ze())}catch{return null}},ze=()=>{let f=window.innerHeight||0,M=window.innerWidth||0;if(!f||!M)return 0;if(y){let O=U.getBoundingClientRect?.();return O&&O.height?Math.max(0,Math.round(f-O.bottom)):0}if(typeof getComputedStyle!="function")return 0;for(let O=document.elementFromPoint?.(Math.round(M/2),f-2);O&&O.nodeType===1&&O!==document.body&&O!==document.documentElement;O=O.parentElement){if(!/fixed|sticky/.test(String(getComputedStyle(O).position)))continue;let R=O.getBoundingClientRect();if(R.height>0&&R.height<f*.4&&R.bottom>=f-4)return Math.max(0,Math.round(f-R.top))}return 0},st=(f,M,O)=>{for(let R of(y?C:document).elementsFromPoint?.(f,M)||[])if(!(R===z||z.contains?.(R)))for(let X=R;X&&X.nodeType===1&&X!==U&&X!==document.body;X=X.parentElement){let G=getComputedStyle(X);if(G.position!=="sticky"||!G.bottom||G.bottom==="auto")continue;let re=X.getBoundingClientRect();if(re.height>0&&re.height<O*.4)return re.top}return null},He=f=>{let M=window.innerHeight||0,O=window.innerWidth||0;if(!M||!O||typeof getComputedStyle!="function")return f;let R=O>=900?24:16;for(let X=0;X<2;X++){let G=M-(f?f+12:R),re=[2,22,42].map($e=>st(O-R-22,G-$e,M)).filter($e=>$e!==null);if(!re.length)return f;f=Math.max(f,Math.round(M-Math.min(...re)))}return f},Ke=null,Tt=()=>{let f=De();f!==null&&f!==Ke&&(Ke=f,f>0?z.style.setProperty("--mwg-baixo",f+12+"px"):z.style.removeProperty("--mwg-baixo")),ie.isConnected!==!1&&!(z.parentNode&&S.parentNode&&A.parentNode)&&(ie.insertBefore(z,ie.firstChild||null),ie.insertBefore(S,z),ie.insertBefore(A,S),Ve?.observe?.(S));let M=ce.querySelector?.('[data-rolagem="fim"]'),O=M&&M.getClientRects().length?M:null;if(O!==de){de=O;let re=O?"Ir para o fim":"Ir para o come\xE7o";z.setAttribute("aria-label",re),z.setAttribute("title",re),Y.setAttribute("d",O?Z:K),O?J.setAttribute("data-rolagem-modo","fim"):J.removeAttribute("data-rolagem-modo")}if(!de)return J.removeAttribute("data-longe");J.setAttribute("data-longe",fe()>F?"1":"0");let R=de.getBoundingClientRect(),X=ce.querySelector?.("[data-rolagem-pe]"),G=X&&X.getClientRects().length?X.getBoundingClientRect():null;z.style.setProperty("--mwg-fim-x",Math.round(R.left+R.width/2)+"px"),z.style.setProperty("--mwg-fim-y",(G?Math.max(0,Math.round((window.innerHeight||0)-G.top))+12:24)+"px")},Me=!1,Fe=()=>{if(Me)return;Me=!0;let f=()=>{Me=!1,Tt()};typeof requestAnimationFrame=="function"?requestAnimationFrame(f):f()};z.addEventListener("click",()=>{let M=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth";if(de)return Q(de)?de.scrollTo?.({top:de.scrollHeight,behavior:M}):oe.scrollTo?.({top:he().scrollHeight||0,behavior:M}),V(de);oe.scrollTo?.({top:0,behavior:M}),V(E())}),z.addEventListener("focusout",f=>{f.relatedTarget||V(E()||document.body)}),ie.insertBefore(z,S.nextSibling||null);let Ve=null;(y||!(typeof CSS<"u"&&CSS.supports?.("container-type","scroll-state")))&&typeof IntersectionObserver=="function"&&(Ve=new IntersectionObserver(f=>{for(let M of f)J?.setAttribute("data-rolado",M.isIntersecting?"0":"1")},y?{root:U}:void 0),Ve.observe(S));let Ot=typeof MutationObserver=="function"?new MutationObserver(Fe):null;Ot?.observe(y?C:document.body,{childList:!0,subtree:!0});let Pt=y?U:window;Pt.addEventListener?.("scroll",Fe,{passive:!0});let ra=y?C:document;return ra.addEventListener?.("scroll",Fe,{passive:!0,capture:!0}),window.addEventListener?.("resize",Fe),Fe(),()=>{Ve?.disconnect?.(),Ot?.disconnect?.(),Pt.removeEventListener?.("scroll",Fe,{passive:!0}),ra.removeEventListener?.("scroll",Fe,{passive:!0,capture:!0}),window.removeEventListener?.("resize",Fe),J.removeAttribute?.("data-rolagem-modo"),J.removeAttribute?.("data-longe");for(let f of[ne,A,S,z])f.parentNode&&f.parentNode.removeChild(f)}}let P="script, style, input, textarea, .busca-rapida, .busca, .search-box, [data-busca-fora], nav, aside, .side, #side, .brand-head, .top-acts, #tabbar",I=C=>C.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();function W(C,y,U="busca-rapida"){if(typeof CSS>"u"||!CSS.highlights||typeof Highlight>"u"||typeof Range>"u")return 0;CSS.highlights.delete(U);let ae=I(String(y||"")).replace(/\s+/g," ").trim();if(!ae||!C||!document.createTreeWalker)return 0;let ie=document.createTreeWalker(C,4),ne=[];for(let ee=ie.nextNode();ee;ee=ie.nextNode()){let H=ee.nodeValue||"";if(H.length<ae.length||!I(H).includes(ae))continue;let B=ee.parentElement;if(!B||B.closest(P))continue;let b=[],A=[];for(let D=0;D<H.length;D++){let Y=I(H[D]);for(let oe=0;oe<Y.length;oe++)b.push(Y[oe]),A.push(D)}let S=b.join(""),z=S.indexOf(ae);for(;z!==-1;){let D=new Range;D.setStart(ee,A[z]),D.setEnd(ee,A[z+ae.length-1]+1),ne.push(D),z=S.indexOf(ae,z+ae.length)}}return ne.length&&CSS.highlights.set(U,new Highlight(...ne)),ne.length}window.realcarBusca=W})();(function(){if(typeof window>"u"||window.abaNova)return;let i=/^\/(?:(?:app|hassio\/ingress)\/[^/]+|[a-z0-9]+_[a-z0-9_.-]+(?=\/|$))/,e=/^\/api\/hassio_ingress\//;function t(){let n=[];try{window.parent&&window.parent!==window&&n.push(window.parent)}catch{}try{window.top&&window.top!==window&&window.top!==window.parent&&n.push(window.top)}catch{}for(let l of n){let c;try{c=String(l.location.pathname)}catch{continue}if(e.test(c))return null;let p=i.exec(c);if(p)return l.location.origin+p[0]}return null}function a(n){let l=t();if(!l)return null;let c=String(n||"").trim();return!c||c==="/"?l:l+(c[0]==="/"?c:"/"+c)}function o(n){let l=n.composedPath?n.composedPath():[];for(let c of l)if(c&&c.nodeType===1&&c.hasAttribute("data-caminho"))return c;return null}function s(n){let l=a(n.getAttribute("data-caminho"));return l?(window.open(l,"_blank","noopener"),!0):!1}function r(n){n=n||document,!n.__abaNova&&(n.__abaNova=!0,n.addEventListener("mousedown",l=>{l.button===1&&o(l)&&t()&&l.preventDefault()},!0),n.addEventListener("auxclick",l=>{if(l.button!==1)return;let c=o(l);c&&s(c)&&(l.preventDefault(),l.stopPropagation())},!0),n.addEventListener("click",l=>{if(l.button!==0||!(l.ctrlKey||l.metaKey))return;let c=o(l);c&&s(c)&&(l.preventDefault(),l.stopImmediatePropagation())},!0))}window.abaNova={ligar:r,endereco:a}})();(function(){if(typeof window>"u"||window.dobrarTudo)return;let i=w=>`<svg class="dt-ic" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${w}</svg>`,e=i('<path d="m7 20 5-5 5 5"/><path d="m7 4 5 5 5-5"/>'),t=i('<path d="m7 15 5 5 5-5"/><path d="m7 9 5-5 5 5"/>'),a=w=>w.getClientRects().length>0,o=w=>w.getAttribute("aria-expanded")!=="false",s=w=>w.getRootNode();function r(w,T){for(let j=w.parentElement;j;j=j.parentElement){if(j.matches(T))return j;let q=j.querySelector(":scope > "+T);if(q)return q}return null}function n(w,T=s(w),j=null){let q=w.getAttribute("data-escopo"),N=q&&q[0]==="^"?j||r(w,q.slice(1)):q&&T.querySelector&&T.querySelector(q)||T;return!N||!N.querySelectorAll?[]:[...N.querySelectorAll(w.getAttribute("data-cabecas")||"[aria-expanded]")].filter(L=>L!==w&&L.hasAttribute("aria-expanded")&&a(L))}function l(w,T){return T.cabeca?w.querySelector(T.cabeca):!T.topo||!w.parentElement?null:[...w.parentElement.children].find(j=>j!==w&&j.matches(T.topo))||null}function c(w){let T=document.createElement("button");return T.type="button",T.className="dobrar-tudo",T.tabIndex=-1,T.hidden=!0,T.setAttribute("data-cabecas",w.cabecas),T.setAttribute("data-escopo","^"+w.janela),T}function p(w){for(let T of h.get(w)||[])for(let j of w.querySelectorAll(T.janela)){if(j.hasAttribute("data-sem-dobrar"))continue;let q=j.querySelector(".dobrar-linha > .dobrar-tudo");if(q&&!q.parentElement.classList.contains("dt-janela"))continue;let N=l(j,T);if(N){q&&q.parentElement.remove();for(let F of j.querySelectorAll(".dobrar-tudo.dt-cab"))F.parentElement!==N&&F.remove();if(N.querySelector(":scope > .dobrar-tudo"))continue;let K=c(T);K.classList.add("dt-cab");let Z=N.children[N.children.length-1];Z&&Z.tagName==="BUTTON"?N.insertBefore(K,Z):N.appendChild(K);continue}if(q){if(q.parentElement.parentElement===j)continue;q.parentElement.remove()}let L=document.createElement("div");L.className="dobrar-linha dt-janela",L.appendChild(c(T)),j.prepend(L)}}let h=new WeakMap;function u(w){if(!(!w||!w.querySelectorAll)){p(w);for(let T of w.querySelectorAll(".dobrar-tudo")){let j=n(T,w),q=j.some(o),N=q?"Fechar tudo":"Abrir tudo",L=j.length<(Number(T.getAttribute("data-min"))||1);T.hidden!==L&&(T.hidden=L),T.getAttribute("tabindex")!=="-1"&&T.setAttribute("tabindex","-1"),T.getAttribute("data-estado")!==(q?"fechar":"abrir")&&(T.setAttribute("data-estado",q?"fechar":"abrir"),T.innerHTML=`${q?e:t}<span class="dt-l">${N}</span>`),T.title!==N&&(T.title=N),(T.classList.contains("dt-cab")||T.classList.contains("dt-rot"))&&T.getAttribute("aria-label")!==N&&T.setAttribute("aria-label",N)}}}async function g(w,T){let j=s(w),q=w.getAttribute("data-escopo")||"",N=q[0]==="^"?q.slice(1):"",L=N?[...j.querySelectorAll(N)].indexOf(r(w,N)):-1,K=()=>N?w.isConnected?r(w,N):j.querySelectorAll(N)[L]||null:null,Z=T==="fechar"||T==="abrir"?T==="fechar":n(w,j).some(o),F=w.hasAttribute("data-todas");F&&await x(j,!0);let k=new Set;for(let P=0;P<400;P++){let I=K();if(N&&!I)break;let W=n(w,j,I).find(C=>o(C)===Z&&!k.has(C));if(!W)break;k.add(W),W.click()}F&&await x(j,!1),u(j),setTimeout(()=>u(j),80)}async function x(w,T){let j=new CustomEvent("dobrartudo-todas",{detail:{liga:T,espera:null}});w.dispatchEvent(j),j.detail.espera&&await j.detail.espera}let _=new WeakSet;function $(w,T={}){if(!w)return;if(T.janelas&&h.set(w,[...h.get(w)||[],...T.janelas]),_.has(w))return u(w);_.add(w);let j=!1,q=()=>{j||(j=!0,requestAnimationFrame(()=>{j=!1,u(w)}))};new MutationObserver(q).observe(w,{subtree:!0,childList:!0,attributes:!0,attributeFilter:["aria-expanded","hidden"]}),w.addEventListener("click",N=>{let L=N.target&&N.target.closest&&N.target.closest(".dobrar-tudo");L&&(N.preventDefault(),g(L))}),w.addEventListener("beforematch",N=>{let L=N.target&&N.target.closest&&N.target.closest(".fechada")?.querySelector('[aria-expanded="false"]');L&&L.click()}),q()}window.dobrarTudo={observar:$,rotular:u,alternar:g}})();(()=>{if(window.semPular)return;let i=1e3,e=null,t=null,a=!1,o=0,s=$=>$===document.scrollingElement||$===document.documentElement||$===document.body;function r($){for(let w=$;w&&(w=w.parentElement||w.parentNode&&w.parentNode.host||null,!(!w||s(w)));){let T=getComputedStyle(w).overflowY;if((T==="auto"||T==="scroll")&&w.scrollHeight>w.clientHeight)return w}return document.scrollingElement||document.documentElement}let n=$=>s($)?window:$,l=()=>!!e&&e.el.isConnected&&performance.now()<=e.ate;function c($,w){if(t&&t.p!==$&&p(),!t){let T=s($)?document.body:$;t={p:$,c:T,alvo:n($),base:parseFloat(getComputedStyle(T).paddingBottom)||0,px:0},t.alvo.addEventListener("scroll",x,{passive:!0})}t.px=Math.max(0,Math.round(w)),t.px?t.c.style.paddingBottom=`${t.base+t.px}px`:p()}function p(){t&&(t.c.style.removeProperty("padding-bottom"),e&&e.alvo===t.alvo||t.alvo.removeEventListener("scroll",x),t=null)}function h(){if(!t||l())return;let $=t.p,w=Math.floor($.scrollHeight-$.clientHeight-$.scrollTop);w>0&&c($,t.px-w)}function u(){e&&(e.alvo!==(t&&t.alvo)&&e.alvo.removeEventListener("scroll",x),e=null,clearTimeout(o),h())}function g(){if(!e)return;if(!l())return u();let $=Math.round(e.el.getBoundingClientRect().top-e.y0);if(Math.abs($)<2)return;let w=e.p,T=w.scrollTop+$-(w.scrollHeight-w.clientHeight);T>0&&c(w,(t&&t.p===w?t.px:0)+T),w.scrollTop+=$}function x(){g(),h()}function _($){if(!$||!$.getBoundingClientRect||a)return;a=!0,queueMicrotask(()=>a=!1),e&&u();let w=r($);e={el:$,y0:$.getBoundingClientRect().top,ate:performance.now()+i,p:w,alvo:n(w)},e.alvo.addEventListener("scroll",x,{passive:!0}),clearTimeout(o),o=setTimeout(u,i+50),requestAnimationFrame(()=>{g(),requestAnimationFrame(g)})}for(let $ of["wheel","touchmove","pointerdown"])window.addEventListener($,()=>e&&u(),{capture:!0,passive:!0});window.semPular={segurar:_,acertar:g,solta:u,_estado:()=>({s:e,folga:t})}})();(function(){"use strict";if(typeof window>"u"||window.semCorte)return;var i=".seg > button, .btn, .chip, .pick, .pk, .escolha",e=.8,t=.05,a=["sc-sem-ic","sc-quebra","sc-parte"],o="(min-width: 1000px)",s=8,r=6,n=.9,l=`.sc-linha { grid-template-columns: repeat(var(--sc-n), minmax(0, 1fr)) !important; }
.sc-duas { display: grid !important; grid-template-columns: repeat(2, minmax(0, 1fr)) !important; height: auto !important; }
.sc-duas > * { grid-column: auto !important; min-height: var(--sc-h, 0) !important; }
.sc-duas > :last-child:nth-child(odd) { grid-column: 1 / -1 !important; }
.sc-sem-ic > svg, .sc-sem-ic > .ic { display: none !important; }
.sc-quebra { white-space: normal !important; height: auto !important; text-overflow: clip !important; line-height: 1.15 !important; }
.sc-quebra * { white-space: normal !important; text-overflow: clip !important; }
.sc-parte, .sc-parte * { overflow-wrap: anywhere !important; word-break: break-word !important; }
`,c=new WeakMap,p=new WeakSet,h=new WeakMap;function u(b){return!!(b.textContent||"").trim()}function g(b){if(!b.ownerDocument||!b.ownerDocument.createRange)return!1;var A=getComputedStyle(b);if(A.textOverflow!=="ellipsis"||A.overflowX==="visible"||A.whiteSpace==="normal"||/flex|grid/.test(String(A.display)))return!1;var S=b.ownerDocument.createRange();if(S.selectNodeContents(b),!S.getBoundingClientRect)return!1;var z=["paddingLeft","paddingRight","borderLeftWidth","borderRightWidth"].reduce(function(D,Y){return D+(parseFloat(A[Y])||0)},0);return S.getBoundingClientRect().width>b.getBoundingClientRect().width-z+.05}function x(b){if(!b.getClientRects().length)return!1;if(b.scrollWidth>b.clientWidth+1||b.scrollHeight>b.clientHeight+2||g(b))return!0;var A=h.get(b);if(A&&A.alto&&b.classList.contains("sc-quebra")&&b.offsetHeight>A.alto+1)return!0;for(var S=b.querySelectorAll("*"),z=0;z<S.length;z++){var A=S[z];if(!(A.closest("svg")||A.closest("[data-sc-fora]"))){var D=A.clientWidth;if(D&&(A.scrollWidth>D+1||g(A)))return!0}}return!1}function _(b){return!b||b==="transparent"||/^rgba\(.*,\s*0\)$/.test(b)||/\/\s*0\)$/.test(b)}function $(b){return parseFloat(b.borderLeftWidth)>0&&b.borderLeftStyle!=="none"&&!_(b.borderLeftColor)?!0:!_(b.backgroundColor)||!!b.backgroundImage&&b.backgroundImage!=="none"}function w(b){var A=b.ownerDocument.createRange(),S=1/0,z=-1/0;function D(oe){for(var J=0;J<oe.length;J++)oe[J].width>0&&(S=Math.min(S,oe[J].left),z=Math.max(z,oe[J].right))}function Y(oe){for(var J=oe.firstChild;J;J=J.nextSibling)if(J.nodeType===3){if(!String(J.nodeValue||"").trim()||!A.getClientRects)continue;A.selectNodeContents(J),D(A.getClientRects())}else if(J.nodeType===1){var ce=getComputedStyle(J);if(ce.display==="none"||ce.visibility==="hidden"||/absolute|fixed/.test(String(ce.position)))continue;!J.firstChild||String(J.localName).toLowerCase()==="svg"?D([J.getBoundingClientRect()]):Y(J)}}return Y(b),z>S?[S,z]:null}function T(b){if(!b.getClientRects().length||!b.ownerDocument||!b.ownerDocument.createRange)return!1;var A=getComputedStyle(b);if(!$(A))return!1;var S=w(b);if(!S)return!1;var z=b.getBoundingClientRect(),D=Math.min(r,(parseFloat(A.paddingLeft)||0)+(parseFloat(A.borderLeftWidth)||0)),Y=Math.min(r,(parseFloat(A.paddingRight)||0)+(parseFloat(A.borderRightWidth)||0));return S[0]-z.left<D-.5||z.right-S[1]<Y-.5}function j(b,A){A.antes||(A.antes=["font-size","min-height"].map(function(S){return[S,b.style.getPropertyValue(S),b.style.getPropertyPriority(S)]}))}function q(b){var A=h.get(b);A&&(a.forEach(function(S){b.classList.contains(S)&&b.classList.remove(S)}),A.antes&&A.antes.forEach(function(S){S[1]?b.style.setProperty(S[0],S[1],S[2]):b.style.removeProperty(S[0])}),h.delete(b))}function N(b,A,S,z){var D=h.get(b);if(D||(D={n:0,k:1,letra:0,antes:null},h.set(b,D)),A>=1&&!b.classList.contains("sc-quebra")){j(b,D);var Y=z||b.offsetHeight;Y&&(b.style.setProperty("min-height",Y+"px","important"),D.alto=Y),b.classList.add("sc-quebra")}A>=2&&D.k!==S&&(j(b,D),D.letra||(D.letra=parseFloat(getComputedStyle(b).fontSize)||0),D.letra&&b.style.setProperty("font-size",(D.letra*S).toFixed(2)+"px","important"),D.k=S),A>=3&&!b.classList.contains("sc-sem-ic")&&b.classList.add("sc-sem-ic"),A>=4&&!b.classList.contains("sc-parte")&&b.classList.add("sc-parte"),A>D.n&&(D.n=A)}function L(b,A,S){var z=b.map(function(D){return A>=1&&!D.classList.contains("sc-quebra")?D.offsetHeight:0});b.forEach(function(D,Y){N(D,A,S,z[Y])})}function K(b){return b.some(x)}function Z(b){return b.some(T)}function F(){return typeof window.matchMedia=="function"&&window.matchMedia(o).matches}function k(b){b.classList.remove("sc-linha"),b.style.removeProperty("--sc-n")}function P(b){return Math.max.apply(null,b.map(function(A){return A.offsetHeight}))}function I(b,A){if(!F()||A.length<2||A.length>s||!b.classList||b.hasAttribute("data-sc-grade"))return!1;var S=Array.prototype.filter.call(b.children,function(D){return D.getClientRects().length});if(S.length!==A.length||S.some(function(D){return A.indexOf(D)<0}))return!1;var z=getComputedStyle(b).display;return z==="grid"||z==="inline-grid"}function W(b,A){var S=b.classList&&b.classList.contains("sc-linha");if(!I(b,A))return S&&k(b),!1;if(S)return b.style.setProperty("--sc-n",String(A.length)),!K(A)&&!Z(A)?!0:(k(b),!1);var z={};if(A.forEach(function(Y){z[Math.round(Y.getBoundingClientRect().top)]=1}),Object.keys(z).length<2)return!1;var D=P(A);return b.style.setProperty("--sc-n",String(A.length)),b.classList.add("sc-linha"),!K(A)&&!Z(A)&&P(A)<=D+1?!0:(k(b),!1)}function C(b){if(!b.getClientRects().length||!b.ownerDocument||!b.ownerDocument.createRange)return!1;var A=b.ownerDocument.createRange();A.selectNodeContents(b);var S=A.getBoundingClientRect().width;return S>0&&S+2*r>b.getBoundingClientRect().width+.5}function y(b){b.classList.remove("sc-duas"),b.style.removeProperty("--sc-h")}function U(b,A){if(A.length<4||!b.classList||b.classList.contains("sc-linha")||b.hasAttribute("data-sc-grade"))return!1;var S=b.getAttribute("role")||"";if(S==="tablist")return!1;var z=getComputedStyle(b).display;if(!(z==="grid"||z==="inline-grid"||(z==="flex"||z==="inline-flex")&&(S==="radiogroup"||S==="group")))return!1;var D=Array.prototype.filter.call(b.children,function(J){return J.getClientRects().length});if(D.length!==A.length||D.some(function(J){return A.indexOf(J)<0}))return!1;var Y=Math.round(A[0].getBoundingClientRect().top),oe=0;return A.forEach(function(J){Math.abs(Math.round(J.getBoundingClientRect().top)-Y)<=1&&oe++}),oe>=3}function ae(b,A){if(b.classList&&b.classList.contains("sc-duas"))return!0;var S=window.innerWidth<=600;if(!U(b,A)||!A.some(function(D){return x(D)||S&&C(D)}))return!1;var z=Math.round(A[0].getBoundingClientRect().height);return z>=30&&b.style.setProperty("--sc-h",z+"px"),b.classList.add("sc-duas"),!0}function ie(b,A,S){for(L(b,A,S);A<4&&(K(b)||S-t>=n-1e-9&&Z(b));)A===1?(A=2,S===1&&(S=1-t)):S-t>=e-1e-9?S=Math.round((S-t)*100)/100:A===2?(A=3,S=1):A=4,L(b,A,S)}function ne(b){var A=c.get(b);return A||(A={botoes:i,pedido:!1,tudo:!0,mo:null,folha:null,tag:null,largura:-1},c.set(b,A)),A}function ee(b,A){if(b.nodeType!==9&&"adoptedStyleSheets"in b&&typeof CSSStyleSheet=="function"){if(A.folha&&b.adoptedStyleSheets.indexOf(A.folha)>=0)return;try{var S=A.folha||new CSSStyleSheet;A.folha||S.replaceSync(l),A.folha=S,b.adoptedStyleSheets=b.adoptedStyleSheets.concat([S]);return}catch{A.folha=null}}var z=b.nodeType===9?b.head||b.documentElement:b;if(!(A.tag&&A.tag.parentNode===z)){var D=b.nodeType===9?b:b.ownerDocument||document;A.tag=D.createElement("style"),A.tag.setAttribute("data-semcorte",""),A.tag.textContent=l,z.appendChild(A.tag)}}function H(b,A){A===void 0&&(A=!0);var S=ne(b);ee(b,S),A&&(Array.prototype.forEach.call(b.querySelectorAll(".sc-linha"),k),Array.prototype.forEach.call(b.querySelectorAll(".sc-duas"),y));var z=new Map;Array.prototype.forEach.call(b.querySelectorAll(S.botoes),function(Y){if(Y.closest("[data-sc-fora]")||!u(Y))return q(Y);A&&q(Y);var oe=Y.parentNode;z.has(oe)||z.set(oe,[]),z.get(oe).push(Y)});var D=0;return z.forEach(function(Y,oe){var J=0,ce=1;if(Y.forEach(function(E){var V=h.get(E);V&&V.n>J&&(J=V.n),V&&V.k<ce&&(ce=V.k)}),!(!J&&W(oe,Y))){var de=!J&&ae(oe,Y);if(J)ie(Y,J,ce);else if(K(Y)||!de&&Z(Y))ie(Y,1,1);else{de&&D++;return}D++}}),S.mo&&S.mo.takeRecords(),D}function B(b,A){if(!b||p.has(b))return;var S=ne(b);A&&A.botoes&&(S.botoes=A.botoes),p.add(b);var z=window.requestAnimationFrame?function(J){window.requestAnimationFrame(J)}:function(J){setTimeout(J,16)};function D(J){J&&(S.tudo=!0),!S.pedido&&(S.pedido=!0,z(function(){var ce=S.tudo;S.pedido=!1,S.tudo=!1;try{H(b,ce)}catch{S.tudo=!0}}))}typeof MutationObserver=="function"&&(S.mo=new MutationObserver(function(){D(!1)}),S.mo.observe(b,{subtree:!0,childList:!0,characterData:!0,attributes:!0,attributeFilter:["class","hidden","open","aria-pressed","aria-expanded"]}));var Y=b.host||b.documentElement;typeof ResizeObserver=="function"&&Y&&new ResizeObserver(function(J){var ce=Math.round(J[0].contentRect.width);ce!==S.largura&&(S.largura=ce,D(!0))}).observe(Y);var oe=b.nodeType===9?b:b.ownerDocument;oe&&oe.fonts&&oe.fonts.ready&&oe.fonts.ready.then(function(){D(!0)},function(){}),D(!0)}window.semCorte={observar:B,conferir:H,corta:x,encosta:T,SELETOR:i}})();var Vn=typeof HTMLElement>"u"?class{}:HTMLElement,_o=class extends Vn{set html(e){let t=String(e??"");this.shadowRoot||this.attachShadow({mode:"open"}),this._html!==t&&(this._html=t,this.shadowRoot.innerHTML=t)}get html(){return this._html||""}};typeof customElements<"u"&&!customElements.get("rel-corpo")&&customElements.define("rel-corpo",_o);function es(i){let e=i&&i.currentTarget;if(!e||!e.href)return!1;try{let t=window.top.document,a=t.createElement("a");return a.href=e.href,a.download=e.getAttribute("download")||"",a.target="_blank",a.style.display="none",t.body.appendChild(a),a.dispatchEvent(new MouseEvent("click")),t.body.removeChild(a),i.preventDefault(),!0}catch{return!1}}function ts(i){let e=/<main\b[^>]*>/.exec(String(i||"")),t=(a,o)=>{let s=e&&new RegExp(`\\sdata-${a}="([^"]*)"`).exec(e[0]);if(!s)return o;let r=s[1].replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&amp;/g,"&");try{return JSON.parse(r)}catch{return o}};return{escolhas:t("escolhas",null),faltam:t("faltam",[])}}function as(i){let t={};try{let a=document.createElement("canvas");a.width=a.height=48;let o=a.getContext("2d",{willReadFrequently:!0});for(let s of i||[]){o.clearRect(0,0,48,48),o.font='38px "Noto Color Emoji","Apple Color Emoji","Segoe UI Emoji","Twemoji Mozilla",sans-serif',o.textAlign="center",o.textBaseline="middle",o.fillStyle="#141a22",o.fillText(s,48/2,48/2+2);let r=o.getImageData(0,0,48,48).data,n=!1;for(let c=3;c<r.length;c+=4)if(r[c]>8){n=!0;break}if(!n)continue;let l="";for(let c=0;c<r.length;c++)l+=String.fromCharCode(r[c]);t[s]=btoa(l)}}catch{return{}}return t}var We=[{id:"manha",label:"Manh\xE3",icon:"sunrise"},{id:"tarde",label:"Tarde",icon:"sun"},{id:"noite",label:"Noite",icon:"moon"}],Un={manha:"05:00",tarde:"12:00",noite:"18:00"},is=["pautado","quadriculado","pontilhado","liso"],bt=i=>String(i).padStart(2,"0"),ss=/^([01]?\d|2[0-3]):([0-5]\d)$/;var Ye=i=>{let e=ss.exec(i||"");return e?`${bt(Number(e[1]))}:${e[2]}`:null},gt=i=>{let e=ss.exec(i||"");return e?Number(e[1])*60+Number(e[2]):null},ht=i=>`${bt(Math.floor(i/60))}:${bt(i%60)}`,yo=[0,60,120,180,240,360,480],Wn=i=>Number.isInteger(i)&&i>=5&&i<=1440&&i%5===0,wo=i=>i&&Wn(i.dur)?i.dur:0,wa=i=>i<60?`${i} min`:i%60?`${Math.floor(i/60)} h ${bt(i%60)}`:`${i/60} h`,Yn=i=>i.some(e=>!e.dur)?0:Math.max(...i.map(e=>e.dur)),Vt=i=>i.getHours()*60+i.getMinutes();function je(i){return{...Un,...i&&i.periods||{}}}var Ht=i=>String(i||"").normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().replace(/\s+/g," ").trim(),Se=(i,e)=>Ht(i)===Ht(e),Ut=i=>{let e=typeof i=="string"?i.replace(/\s+/g," ").trim().slice(0,80):"";return Ht(e)==="todos"?"":e},ko=(i,e="")=>!!i&&!i.archived&&(!e||!i.owner||Se(i.owner,e));function vt(i,e){let t=We.map(o=>({id:o.id,min:gt(e[o.id])})).filter(o=>o.min!=null);t.sort((o,s)=>o.min-s.min);let a=t[t.length-1];for(let o of t)o.min<=i&&(a=o);return a?a.id:"manha"}var os={page:0,time:1,period:2};function ya(i,{person:e=""}={}){let t=je(i),a=i&&i.app&&i.app.owners_off===!0?"":e,o=(i&&i.blocks||[]).filter(l=>ko(l,a)),s=new Map(o.map((l,c)=>[l.id,l.order!=null?l.order:c])),r=[];for(let l of o){for(let c of l.periods||[]){let p=gt(t[c]);p!=null&&r.push({min:p,block:l.id,page:null,kind:"period",period:c,dur:wo(l)})}for(let c of l.times||[]){let p=gt(c);p!=null&&r.push({min:p,block:l.id,page:null,kind:"time",dur:wo(l)})}}for(let l of i&&i.pages||[])if(s.has(l.block))for(let c of l.times||[]){let p=gt(c);p!=null&&r.push({min:p,block:l.block,page:l.id,kind:"page",dur:wo(l)})}r.sort((l,c)=>l.min-c.min||os[l.kind]-os[c.kind]||s.get(l.block)-s.get(c.block));let n=new Set;return r.filter(l=>{let c=`${l.min}|${l.block}|${l.page||""}`;return n.has(c)?!1:(n.add(c),!0)})}function Wt(i,e){if(!i.length)return null;let t=null;for(let r of i)r.min<=e&&(t=r.min);t==null&&(t=i[i.length-1].min);let a=(e-t+1440)%1440,o=i.filter(r=>r.min===t&&(!r.dur||a<r.dur));if(!o.length)return null;let s=Yn(o);return{min:t,entries:o,main:o[0],end:s?(t+s)%1440:null}}function rs(i,e){let t=Wt(i,e);return t?t.entries.length:0}function ns(i,e){if(!i.length)return null;let t=[...new Set(i.map(r=>r.min))],a=t.find(r=>r>e),o=a??t[0];if(t.length===1&&Wt(i,e))return null;let s=i.filter(r=>r.min===o);return{min:o,entries:s,main:s[0],tomorrow:a==null}}function $o(i){let e=[];for(let t of i){let a=e[e.length-1];a&&a.min===t.min?a.entries.push(t):e.push({min:t.min,entries:[t],main:t})}return e}function Ao(i,e,t=3){let a=$o(i);if(!a.length)return[];let o=Wt(i,e),s=o?a.findIndex(n=>n.min===o.min):a.findIndex(n=>n.min>e);s<0&&(s=0);let r=[];for(let n=0;n<Math.min(t,a.length);n++){let l=a[(s+n)%a.length];r.push(n===0&&o?{...l,entries:o.entries,main:o.main,now:!0,yesterday:l.min>e,tomorrow:!1,end:o.end}:{...l,now:!1,yesterday:!1,tomorrow:l.min<=e})}return r}function ls(i,e=new Date,t=!0){let a=Vt(e),o=new Date(e.getFullYear(),e.getMonth(),e.getDate());return t&&i>a&&o.setDate(o.getDate()-1),!t&&i<=a&&o.setDate(o.getDate()+1),`${o.getFullYear()}-${bt(o.getMonth()+1)}-${bt(o.getDate())}T${ht(i)}`}var ut=["vermelho","laranja","verde","azul","lilas"];var $a=ut.join("|"),So=()=>new RegExp(`\\*\\*(?=\\S)([^\\n]*?\\S)\\*\\*|\\+\\+(?=\\S)([^\\n]*?\\S)\\+\\+|\\{(${$a}):([^{}\\n]+)\\}`,"g"),ds={negrito:"**",maior:"++"},Aa=i=>i.replace(/[*+]/g,"\\$&"),Jt=i=>So().test(String(i||""));function _t(i,e=0,t={}){let a=String(i||""),o=[],s=So(),r=0,n,l=(c,p)=>{p>c&&o.push({text:a.slice(c,p),start:e+c,bold:!!t.bold,big:!!t.big,color:t.color||""})};for(;n=s.exec(a);)l(r,n.index),n[1]!=null?o.push(..._t(n[1],e+n.index+2,{...t,bold:!0})):n[2]!=null?o.push(..._t(n[2],e+n.index+2,{...t,big:!0})):o.push(..._t(n[4],e+n.index+n[3].length+2,{...t,color:n[3]})),r=n.index+n[0].length;return l(r,a.length),o}function Yt(i,e={}){let t=String(i||""),a=[],o=So(),s=0,r,n=(l,c,p)=>l&&a.push({text:l,mark:c,bold:!!p.bold,big:!!p.big,color:p.color||""});for(;r=o.exec(t);){if(n(t.slice(s,r.index),!1,e),r[1]!=null||r[2]!=null){let l=r[1]!=null?"**":"++",c={...e,[r[1]!=null?"bold":"big"]:!0};n(l,!0,c),a.push(...Yt(r[1]!=null?r[1]:r[2],c)),n(l,!0,c)}else{let l={...e,color:r[3]};n(`{${r[3]}:`,!0,l),a.push(...Yt(r[4],l)),n("}",!0,l)}s=r.index+r[0].length}return n(t.slice(s),!1,e),a}function ps(i,e,t=e){let a=new Set,o=[],s=0;return Yt(i).forEach((r,n)=>{let l=s;if(s+=r.text.length,!r.mark)return;let c=o[o.length-1];if(!c||r.text!=="}"&&r.text!==c.text)return void o.push({i:n,de:l,text:r.text});o.pop(),c.de<=t&&s>=e&&a.add(c.i).add(n)}),a}var hs=i=>_t(i).map(e=>e.text).join("");function cs(i,e,t,a){let s=i.slice(e,t).split(`
`).map(r=>{let n=/^(\s*)([\s\S]*?)(\s*)$/.exec(r);return n[2]?n[1]+a(n[2])+n[3]:r}).join(`
`);return{text:i.slice(0,e)+s+i.slice(t),s:e,e:e+s.length}}function xt(i,e,t,a){i=String(i||""),e=Math.max(0,Math.min(e,i.length)),t=Math.max(e,Math.min(t,i.length));let o=i.slice(e,t),s=ut.includes(a)?a:"",r=ds[a];if(r)return i.slice(e-2,e)===r&&i.slice(t,t+2)===r?{text:i.slice(0,e-2)+o+i.slice(t+2),s:e-2,e:t-2}:new RegExp(`^${Aa(r)}[\\s\\S]+${Aa(r)}$`).test(o)?{text:i.slice(0,e)+o.slice(2,-2)+i.slice(t),s:e,e:t-4}:e===t?{text:`${i.slice(0,e)}${r}${r}${i.slice(t)}`,s:e+2,e:e+2}:cs(i,e,t,h=>`${r}${h}${r}`);if(!s&&a!=="sem-cor")return{text:i,s:e,e:t};let n=/\{([a-z]+):$/.exec(i.slice(Math.max(0,e-12),e));if(n&&ut.includes(n[1])&&i[t]==="}"){let h=e-n[0].length;if(!s||s===n[1])return{text:i.slice(0,h)+o+i.slice(t+1),s:h,e:h+o.length};let u=`{${s}:`;return{text:i.slice(0,h)+u+o+i.slice(t),s:h+u.length,e:h+u.length+o.length}}let l=new RegExp(`^\\{(${$a}):([^{}\\n]+)\\}$`).exec(o);if(l){if(!s||s===l[1])return{text:i.slice(0,e)+l[2]+i.slice(t),s:e,e:e+l[2].length};let h=`{${s}:${l[2]}}`;return{text:i.slice(0,e)+h+i.slice(t),s:e,e:e+h.length}}let c=o.replace(new RegExp(`\\{(?:${$a}):([^{}\\n]+)\\}`,"g"),"$1");if(!s)return{text:i.slice(0,e)+c+i.slice(t),s:e,e:e+c.length};if(e===t){let h=`{${s}:`;return{text:`${i.slice(0,e)}${h}}${i.slice(t)}`,s:e+h.length,e:e+h.length}}let p=i.slice(0,e)+c+i.slice(t);return cs(p,e,e+c.length,h=>`{${s}:${h.replace(/[{}]/g,"")}}`)}var ka=/[\p{L}\p{M}\p{N}_]/u;function us(i,e,t){i=String(i||""),e=Math.max(0,Math.min(e,i.length));let a=ut.includes(t)?t:"",o=ds[t];if(!o&&!a&&t!=="sem-cor")return{text:i,s:e,e};let s=o?new RegExp(`${Aa(o)}(?=\\S)([^\\n]*?\\S)${Aa(o)}`,"g"):new RegExp(`\\{(${$a}):([^{}\\n]+)\\}`,"g"),r;for(;r=s.exec(i);){let u=r.index,g=u+r[0].length;if(e<u||e>g||e===u&&u>0&&ka.test(i[u-1])||e===g&&g<i.length&&ka.test(i[g]))continue;let x=o?2:r[1].length+2,_=o?r[1]:r[2],$=j=>Math.max(u,Math.min(u+_.length,j-x));if(o||!a||a===r[1])return{text:i.slice(0,u)+_+i.slice(g),s:$(e),e:$(e)};let w=`{${a}:${_}}`,T=e+(a.length-r[1].length);return{text:i.slice(0,u)+w+i.slice(g),s:Math.max(u,T),e:Math.max(u,T)}}if(!a&&t==="sem-cor")return{text:i,s:e,e};if(t==="maior"){let u=i.lastIndexOf(`
`,e-1)+1,g=i.indexOf(`
`,e)<0?i.length:i.indexOf(`
`,e),x=i.slice(u,g);if(!x.trim())return xt(i,e,e,t);let _=x.length-x.trimStart().length,$=xt(i,u+_,u+x.trimEnd().length,t),w=e<u+_?e:e+2;return{text:$.text,s:w,e:w}}let n=e,l=e;for(;n>0&&ka.test(i[n-1]);)n--;for(;l<i.length&&ka.test(i[l]);)l++;if(n===l)return xt(i,e,e,t);let c=xt(i,n,l,t),p=c.text.indexOf(i.slice(n,l),n)-n,h=e+Math.max(0,p);return{text:c.text,s:h,e:h}}var ms=120,Jn=/[.,;:!?…'"»”’*]$/,Sa=/\[([^[\]\n]{1,200})\]\((https?:\/\/[^\s()<>]+(?:\([^\s()<>]*\)[^\s()<>]*)*)\)|((?:https?:\/\/|www\.)[^\s<>"]+)/gi,Ma=(i,e)=>i.split(e).length-1;function Kt(i){let e;try{e=new URL(i)}catch{return null}if(e.protocol!=="http:"&&e.protocol!=="https:")return null;let t=e.hostname;return!t||!t.includes(".")&&t!=="localhost"||t.split(".").some(a=>!a||/^-|-$/.test(a))?null:e.href}function Kn(i){let e=i;for(;;){let t=e.slice(-1);if(Jn.test(e))e=e.slice(0,-1);else if(t===")"&&Ma(e,"(")<Ma(e,")"))e=e.slice(0,-1);else if(t==="]"&&Ma(e,"[")<Ma(e,"]"))e=e.slice(0,-1);else break}return e}var Xn=i=>{try{return decodeURIComponent(i)}catch{return i}},wt=(i,e)=>i.length>e?`${i.slice(0,e-1).trimEnd()}\u2026`:i;function Zn(i){try{return new URL(i).hostname.replace(/^www\./,"")}catch{return""}}function Gn(i){let e;try{e=new URL(i)}catch{return wt(String(i||""),32)}let t=e.host.replace(/^www\./,""),a=["q","query","search_query","p","k"].map(r=>e.searchParams.get(r)).find(r=>r&&r.trim());if(a)return wt(`${t} \xB7 ${a.trim().replace(/\s+/g," ")}`,40);let o=e.pathname.split("/").filter(Boolean).map(Xn);if(!o.length)return wt(t+(e.search||e.hash?"/\u2026":""),36);let s=o.length>1?`${t}/\u2026/${o[o.length-1]}`:`${t}/${o[0]}`;return wt(s+(s.length<36&&(e.search||e.hash)?"\u2026":""),36)}function Ca(i){let e=String(i||""),t=[],a=0,o=r=>{r>a&&t.push({type:"text",text:e.slice(a,r),start:a})};Sa.lastIndex=0;let s;for(;s=Sa.exec(e);){let r=s.index,n=r+s[0].length,l=null,c="";if(s[2]){if(l=Kt(s[2]),c=s[1].replace(/\s+/g," ").trim(),!c||!l){Sa.lastIndex=r+1;continue}}else{if(r>0&&/[\p{L}\p{N}@/]/u.test(e[r-1]))continue;let p=Kn(s[3]);n=r+p.length,/^www\./i.test(p)?l=p.length>4?Kt(`https://${p}`):null:l=Kt(p),Sa.lastIndex=n}l&&(o(r),t.push({type:"link",url:l,name:wt(c,ms),label:c?wt(c,40):Gn(l),start:r,end:n}),a=n)}return o(e.length),t}var Mo=i=>Ca(i).some(e=>e.type==="link");function Pe(i,{domain:e=!1,marks:t=!1}={}){return Ca(i).map(a=>a.type==="text"?t?a.text:hs(a.text):a.name?e?`${a.name} (${Zn(a.url)})`:a.name:a.label).join("")}function fs(i){let e=String(i||"").trim();return!e||/\s/.test(e)?null:/^https?:\/\//i.test(e)?Kt(e):/^[a-z][a-z0-9+.-]*:/i.test(e)&&!/^[^:/]+:\d+(\/|$)/.test(e)?null:Kt(`https://${e.replace(/^\/+/,"")}`)}function gs(i,e=""){let t=String(e||"").replace(/[[\]]/g,"").replace(/\s+/g," ").trim().slice(0,ms);return t?`[${t}](${String(i).replace(/\(/g,"%28").replace(/\)/g,"%29")})`:i}var Co=5e4,Re=i=>(i||"").normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase();function yt(i,e){let t=Re(e).replace(/\s+/g," ").trim(),a=Re(i);return!t||!t.split(" ").every(o=>a.includes(o))?0:a.replace(/\s+/g," ").includes(t)?2:1}function Eo(i,e,t=""){let a=Re(e).replace(/\s+/g," ").trim(),o=Re(i),s=Re(t),r=a.split(" ").sort((n,l)=>s.includes(n)-s.includes(l)||l.length-n.length);for(let n of[a,...r])if(n&&o.includes(n))return o.indexOf(n);return-1}var Ie=i=>((i||"").split(`
`).find(e=>e.trim())||"").trim();function qo(i,e){let t=String(i||"").replace(/\s+$/,"");return t?`${t}
${e}`:String(e)}var bs=(i,e,t="")=>qo(i,gs(e,t)),vs=/^([ \t]*)(☐|☑|\[ \]|\[[xX]\])[ \t]?/,kt="\u2610",xs="\u2611";function Ee(i){let e=vs.exec(String(i||""));return e?{indent:e[1],done:e[2]===xs||/x/i.test(e[2]),len:e[0].length}:null}var To=i=>String(i||"").split(`
`).some(e=>vs.test(e));function _s(i,e){let t=String(i||"").split(`
`),a=t[e]!=null?Ee(t[e]):null;return a?(t[e]=`${a.indent}${a.done?kt:xs} ${t[e].slice(a.len)}`,t.join(`
`)):String(i||"")}var Oo=i=>String(i||"").split(`
`).map(e=>{let t=Ee(e);return t?`${t.indent}${kt} ${e.slice(t.len)}`:e}).join(`
`);function Ea(i,e=Co){let t=[],a=0;for(;i.length-a>e;){let o=i.slice(a,a+e+1),s=o.lastIndexOf(`
`);s<=0&&(s=o.lastIndexOf(" "));let r=1;s<=0&&(r=0,s=/[\uD800-\uDBFF]/.test(o[e-1])?e-1:e),t.push({de:a,texto:i.slice(a,a+s)}),a+=s+r}return(!t.length||i.slice(a).trim())&&t.push({de:a,texto:i.slice(a)}),t}function Po(i,e,t){let a=new Set((i||[]).map(o=>o.color));return e.find(o=>!a.has(o))||t}var Ta=864e5,zo=30,Oa=60,Pa=14,Qn=7,ws=7,Zt=30,Fo=16,el=14,tl=4;var Ro=8,al=["jan","fev","mar","abr","mai","jun","jul","ago","set","out","nov","dez"],Io=i=>String(i).padStart(2,"0"),$t=i=>{let e=new Date(i);return`${e.getFullYear()}-${Io(e.getMonth()+1)}-${Io(e.getDate())}`},St=i=>{let[e,t,a]=i.split("-").map(Number);return new Date(e,t-1,a)},Xt=(i,e)=>Math.round((St(e)-St(i))/Ta),Do=(i,e)=>{let t=St(i);return t.setDate(t.getDate()+e),$t(t.getTime())},ol=i=>$t(i).slice(0,7),qa=(i,e)=>String(i.nome).localeCompare(String(e.nome),"pt-BR");function il(i){let e=[];for(let t of String(i||"").split(`
`)){let a=Ee(t);if(!a)continue;let o=t.slice(a.len).replace(/\s+/g," ").trim().slice(0,200);o&&e.push({texto:o,feito:a.done})}return e}function sl(i,e){let t=2166136261,a=String(e||"");for(let o=0;o<a.length;o++)t^=a.charCodeAt(o),t=Math.imul(t,16777619)>>>0;return`${i}:${t.toString(36)}`}function rl(i){let e=i&&typeof i=="object"?i:{};return{desde:typeof e.desde=="string"?e.desde:"",edicoes:Array.isArray(e.edicoes)?e.edicoes.filter(t=>Array.isArray(t)&&typeof t[0]=="string"):[],marcas:Array.isArray(e.marcas)?e.marcas.filter(t=>Array.isArray(t)&&typeof t[0]=="string"):[],checks:e.checks&&typeof e.checks=="object"?e.checks:{}}}var ys=(i,e)=>Math.max(0,...e.map(t=>Number(t.updated)||Number(t.created)||0))||Number(i.updated)||Number(i.created)||0;function ks(i,{now:e=Date.now(),ownersOn:t=!0,who:a="*",includeArchived:o=!1,hist:s=null,blocos:r=null}={}){let n=Array.isArray(i&&i.blocks)?i.blocks:[],l=Array.isArray(i&&i.pages)?i.pages:[],c=rl(s),p=$t(e),h=E=>!t||!a||a==="*"?!0:a==="__casa__"?!E.owner:(E.owner||"")===a,u=n.filter(E=>h(E)&&(!r||r.has(E.id))),g=u.filter(E=>o||!E.archived),x=u.filter(E=>!E.archived),_=new Map(u.map(E=>[E.id,[]]));for(let E of l)_.has(E.block)&&_.get(E.block).push(E);let $=E=>_.get(E.id)||[],w=new Set(g.map(E=>E.id)),T=!r&&(!t||!a||a==="*"),j=new Set(n.map(E=>E.id)),q=E=>w.has(E)||T&&!j.has(E),N=x.map(E=>{let V=ys(E,$(E));return{id:E.id,nome:E.name,cor:E.color||"lilas",dias:V?Math.max(0,Math.floor((e-V)/Ta)):0}}).filter(E=>E.dias>=zo).sort((E,V)=>V.dias-E.dias||qa(E,V)),L=new Map,K=new Map;for(let E of g)for(let V of $(E)){let Q=new Set([V.created,V.updated].filter(he=>Number(he)>0).map(he=>$t(Number(he))));for(let he of Q)L.set(he,(L.get(he)||0)+1)}for(let[E,V,,Q]of c.edicoes)q(V)&&K.set(E,(K.get(E)||0)+(Number(Q)||1));let Z=new Map(L);for(let[E,V]of K)Z.set(E,Math.max(V,Z.get(E)||0));let F=[...Z.keys()].filter(E=>E<=p&&Z.get(E)>0).sort(),k=F.length?F[F.length-1]:"",P=k?Xt(k,p):null,I={},W=0,C=0;for(let[E,V]of Z){if(E>p)continue;I[E.slice(0,7)]=(I[E.slice(0,7)]||0)+V;let Q=Xt(E,p);Q<7?W+=V:Q<14&&(C+=V)}let y=Do(p,-(Fo-1)*7-St(p).getDay()),U=[],ae=0,ie=0;for(let E=0;E<Fo;E++){let V=[];for(let Q=0;Q<7;Q++){let he=Do(y,E*7+Q);if(he>p){V.push(null);continue}let fe=Z.get(he)||0;ae+=1,fe&&(ie+=1),V.push({dia:he,n:fe})}U.push(V)}let ne=new Map,ee=(E,V)=>ne.set(E,Math.max(ne.get(E)||0,V));for(let[E,V]of[...c.edicoes,...c.marcas])ee(V,St(E).getTime()+Ta-1);let H=new Map(l.map(E=>[E.id,E.block]));for(let[E,V]of Object.entries(i&&i.marks||{})){let Q=V&&typeof V.at=="string"?new Date(`${V.at}:00`).getTime():NaN;H.has(E)&&Number.isFinite(Q)&&ee(H.get(E),Q)}let B=new Map;for(let E of ya(i||{},{person:""}))B.has(E.block)||B.set(E.block,new Set),B.get(E.block).add(E.min);let b=[];for(let E of x){let V=B.get(E.id);if(!V||!V.size)continue;let Q=Math.max(ys(E,$(E)),Number(E.created)||0,ne.get(E.id)||0),he=0,fe=$t(Q||e);for(let De=0;De<=400&&fe<=p;De++,fe=Do(fe,1)){let ze=St(fe);for(let st of V){let He=new Date(ze.getFullYear(),ze.getMonth(),ze.getDate(),Math.floor(st/60),st%60).getTime();He>Q&&He<=e&&(he+=1)}}he>=Qn&&b.push({id:E.id,nome:E.name,cor:E.color||"lilas",vezes:he,dias:Math.max(0,Math.floor((e-Q)/Ta)),porDia:V.size})}b.sort((E,V)=>V.vezes-E.vezes||qa(E,V));let A=[];for(let E of g)for(let V of $(E))for(let Q of il(V.text)){if(Q.feito)continue;let he=sl(V.id,Q.texto),fe=c.checks[he],De=Array.isArray(fe)&&typeof fe[0]=="string"?fe[0]:$t(Number(V.updated)||Number(V.created)||e);A.push({chave:he,bloco:E.id,nome:E.name,cor:E.color||"lilas",folha:V.id,texto:Q.texto,desde:De,dias:Math.max(0,Xt(De,p))})}A.sort((E,V)=>V.dias-E.dias||qa(E,V));let S=A.filter(E=>E.dias>=Zt).length,z=new Date(e),D=[],Y=new Map;for(let E=5;E>=0;E--){let V=new Date(z.getFullYear(),z.getMonth()-E,1),Q={ym:`${V.getFullYear()}-${Io(V.getMonth()+1)}`,label:al[V.getMonth()],folhas:0};D.push(Q),Y.set(Q.ym,Q)}for(let E of g)for(let V of $(E)){let Q=Y.get(ol(Number(V.created)||Number(V.updated)||0));Q&&(Q.folhas+=1)}let oe=new Map;for(let[E,V,Q,he]of c.edicoes){if(!Q||!q(V)||E>p)continue;let fe=7-Math.floor(Xt(E,p)/7);fe<0||fe>7||(oe.has(Q)||oe.set(Q,{nome:Q,semanas:[0,0,0,0,0,0,0,0]}),oe.get(Q).semanas[fe]+=Number(he)||1)}let J=[...oe.values()].map(E=>({...E,ultimas4:E.semanas.slice(4).reduce((V,Q)=>V+Q,0),antes4:E.semanas.slice(0,4).reduce((V,Q)=>V+Q,0)})).sort((E,V)=>V.ultimas4-E.ultimas4||qa(E,V)),ce=!c.desde||Xt(c.desde,p)<el,de=new Set([...J.map(E=>E.nome),...x.map(E=>E.owner).filter(Boolean)].map(Ht));return{resumo:{blocos:g.length,arquivados:u.filter(E=>!!E.archived).length,folhas:g.reduce((E,V)=>E+$(V).length,0),parados:N.filter(E=>E.dias>Oa).length,semEscrever:P,itensVelhos:S,abremSemEscrita:b.length},parados:N,habito:{semanas:U,ultimoDia:k,diasSemEscrever:P,diasEscritos:ie,diasNoCalendario:ae,porMes:I,semana:W,semanaAntes:C},semEscrita:b,abertos:A,ritmo:D,pessoas:t?J:[],pessoasCasa:t?de.size:0,juntando:ce}}var At=(i,e,t)=>`${i} ${i===1?e:t}`,nl=i=>`${i.slice(8,10)}/${i.slice(5,7)}`,$s=i=>i<=0?0:i===1?1:i===2?2:i<=4?3:4;function No(i){let e=i.resumo,t=e.semEscrever;return[{id:"parados",titulo:"Parados",ic:"archive",valor:String(e.parados),nota:`h\xE1 mais de ${Oa} dias`,ruim:e.parados>0},{id:"sem_escrever",titulo:"Sem escrever",ic:"pen-line",valor:t==null?"\u2014":At(t,"dia","dias"),nota:t==null?"nenhuma folha":t>=Pa?"di\xE1rio parado":"desde a \xFAltima folha",ruim:t!=null&&t>=Pa},{id:"itens",titulo:"Itens abertos",ic:"list-checks",valor:String(e.itensVelhos),nota:`h\xE1 ${Zt} dias ou mais`,ruim:e.itensVelhos>0}]}function ll(i){let e=i.slice(0,4).map(s=>s.folhas),t=e.reduce((s,r)=>s+r,0)/e.length,a=i[4].folhas;if(t<1)return{sinal:"neutro",sub:"Folhas novas por m\xEAs"};let o=`${(Math.round(t*10)/10).toLocaleString("pt-BR")} por m\xEAs`;return a>=t?{sinal:"bom",sub:`${i[4].label}: na m\xE9dia ou acima (${o})`}:a<t/2?{sinal:"ruim",sub:`${i[4].label}: menos da metade da m\xE9dia (${o})`}:{sinal:"neutro",sub:`${i[4].label}: abaixo da m\xE9dia (${o})`}}var As=(i,e)=>e>=tl&&i<e/2;function cl(i){if(i.juntando||!i.pessoas.length)return{sinal:"neutro",sub:""};let e=i.pessoas.reduce((s,r)=>s+r.ultimas4,0),t=i.pessoas.reduce((s,r)=>s+r.antes4,0),a=`${At(e,"folha","folhas")} nas \xFAltimas 4 semanas (antes, ${t})`;if(As(e,t))return{sinal:"ruim",sub:`A escrita caiu: ${a}`};let o=i.pessoas.filter(s=>s.ultimas4>0);return o.length===1&&i.pessoasCasa>1?{sinal:"ruim",sub:`S\xF3 ${o[0].nome} escreveu nas \xFAltimas 4 semanas`}:e>=t?{sinal:"bom",sub:a}:{sinal:"neutro",sub:`Abaixo das 4 semanas de antes: ${a}`}}function Ss(i,{ownersOn:e=!0}={}){let t=i.resumo,a=i.habito,o=(r,n)=>r.slice(0,Ro).map(n),s=[{id:"parados",titulo:"Blocos parados",ic:"archive",pergunta:"Que blocos est\xE3o sem ningu\xE9m escrever h\xE1 mais tempo?",sinal:t.parados?"ruim":i.parados.length?"neutro":"bom",sub:t.parados?`${At(t.parados,"bloco parado","blocos parados")} h\xE1 mais de ${Oa} dias`:`Sem escrita h\xE1 ${zo} dias ou mais`,linhas:o(i.parados,r=>({id:r.id,nome:r.nome,cor:r.cor,valor:r.dias,texto:`${r.dias} dias`,ruim:r.dias>Oa})),mais:Math.max(0,i.parados.length-Ro),vazio:`Nenhum bloco sem escrita h\xE1 ${zo} dias ou mais.`},{id:"habito",titulo:"H\xE1bito de escrita",ic:"calendar-days",pergunta:"Em que dias algu\xE9m escreveu ou mudou uma folha?",tipo:"calendario",sinal:a.diasSemEscrever==null?"neutro":a.diasSemEscrever>=Pa?"ruim":"bom",sub:a.diasSemEscrever==null?"Nenhuma folha escrita":a.diasSemEscrever>=Pa?`Di\xE1rio parado: nada escrito h\xE1 ${a.diasSemEscrever} dias (desde ${nl(a.ultimoDia)})`:`${a.diasSemEscrever===0?"Escrito hoje":`\xDAltima escrita h\xE1 ${At(a.diasSemEscrever,"dia","dias")}`} \xB7 ${At(a.diasEscritos,"dia","dias")} com escrita em ${Fo} semanas`,semanas:a.semanas},{id:"checklists",titulo:"Listas por marcar h\xE1 muito tempo",ic:"list-checks",pergunta:"Que itens das listas por marcar est\xE3o abertos h\xE1 mais tempo?",sinal:t.itensVelhos?"ruim":"bom",sub:t.itensVelhos?`${At(t.itensVelhos,"item aberto","itens abertos")} h\xE1 ${Zt} dias ou mais`:`Nenhum item aberto h\xE1 ${Zt} dias`,linhas:o(i.abertos.filter(r=>r.dias>=ws),r=>({id:r.bloco,folha:r.folha,nome:r.texto,detalhe:r.nome,cor:r.cor,valor:r.dias,texto:`${r.dias} dias`,ruim:r.dias>=Zt})),mais:Math.max(0,i.abertos.filter(r=>r.dias>=ws).length-Ro),vazio:"Nenhum item aberto h\xE1 uma semana ou mais."},{id:"ritmo",titulo:"Ritmo de escrita",ic:"calendar-clock",pergunta:"Quantas folhas novas por m\xEAs nos \xFAltimos 6 meses?",tipo:"colunas",...ll(i.ritmo),colunas:i.ritmo.map(r=>({label:r.label,n:r.folhas}))}];return e&&s.push({id:"pessoas",titulo:"Quem escreve",ic:"users",pergunta:"Quantas folhas cada pessoa escreveu nas \xFAltimas semanas?",...cl(i),juntando:i.juntando,linhas:i.juntando?[]:o(i.pessoas,r=>({nome:r.nome,valor:r.ultimas4,texto:`${r.ultimas4}`,detalhe:`antes, ${r.antes4}`,semanas:r.semanas,ruim:As(r.ultimas4,r.antes4)})),vazio:i.juntando?"Ainda juntando dados: o gr\xE1fico aparece com 2 semanas de hist\xF3rico.":"Ningu\xE9m escreveu nas \xFAltimas 8 semanas."}),s}var at=[{id:"vermelho",label:"Vermelho",fill:"#FF5A4F",ink:"#C42A1F"},{id:"coral",label:"Coral",fill:"#FF8A65",ink:"#C2410C"},{id:"laranja",label:"Laranja",fill:"#FFA23E",ink:"#B45309"},{id:"ouro",label:"Ouro",fill:"#F2C14E",ink:"#8A6100"},{id:"verde",label:"Verde",fill:"#8BD45F",ink:"#3F7A17"},{id:"menta",label:"Menta",fill:"#4ED3A6",ink:"#0E7A57"},{id:"turquesa",label:"Turquesa",fill:"#3CCBDA",ink:"#0B7285"},{id:"azul",label:"Azul",fill:"#62B5FF",ink:"#0B67A8"},{id:"indigo",label:"\xCDndigo",fill:"#8F9BFF",ink:"#3D4BC2"},{id:"lilas",label:"Lil\xE1s",fill:"#B99BFF",ink:"#6D3FD6"},{id:"rosa",label:"Rosa",fill:"#FF77A9",ink:"#BE185D"},{id:"grafite",label:"Grafite",fill:"#B5B9C2",ink:"#4E5560"}],be=i=>at.find(e=>e.id===i);function jo(i,e){let t=i.replace("#",""),a=parseInt(t.length===3?t.replace(/./g,o=>o+o):t,16);return`rgba(${a>>16&255}, ${a>>8&255}, ${a&255}, ${e})`}function Le(i,e,t="c"){return`--${t}:${i.fill};--${t}i:${e?i.fill:i.ink};--${t}s:${jo(i.fill,e?.17:.15)};`}function dl(i,e){let t={1:1,2:2,3:6,4:12,5:60,6:60}[e],a=[`${i} { grid-template-columns: repeat(${t}, minmax(0, 1fr)); }`,`${i} > .pick { grid-column: span ${t/e}; }`];for(let o=e-1;o>0;o--){let s=Array.from({length:o},(r,n)=>`${i} > .pick:nth-child(${e}n + ${n+1}):nth-last-child(${o-n})`);a.push(`${s.join(", ")} { grid-column: span ${t/o}; }`)}return a.join(" ")}var Ra=(i,e)=>e.map(([t,a],o)=>`@container escolhas (min-width: ${t}px)${e[o+1]?` and (max-width: ${e[o+1][0]-.02}px)`:""} { ${dl(i,a)} }`).join(`
`),Es=[Ra(".chip-row.grid:not(.periods-pick, .owner-pick, .dur-pick, .two)",[[0,1],[264,2],[424,3],[568,4],[712,5],[856,6]]),Ra(".chip-row.grid.owner-pick",[[0,2]]),Ra(".chip-row.grid.dur-pick",[[0,2],[568,4]]),Ra(".chip-track",[[0,2],[381,3],[704,4],[882,5],[1060,6]])].join(`
`),Ms=i=>Array.from(i||"",e=>{let t=e.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();return t.length===e.length?t:e}).join("");function qs(i,e){let t=Ms(i),a=Ms(e).replace(/\s+/g," ").trim(),o=l=>{let c=[];for(let p=l?t.indexOf(l):-1;p!==-1;p=t.indexOf(l,p+l.length))c.push([p,p+l.length]);return c},s=o(a);if(s.length)return s;let r=l=>/[\p{L}\p{N}]/u.test(l||""),n=[];for(let[l,c]of a.split(" ").flatMap(o).sort((p,h)=>p[0]-h[0])){if(c-l<3&&(r(t[l-1])||r(t[c])))continue;let p=n[n.length-1];p&&l<p[1]?p[1]=Math.max(p[1],c):n.push([l,c])}return n}var Gt=i=>(i&&i.pages||[]).some(e=>String(e.text||"").trim()),Lo="Sem conex\xE3o com o Home Assistant. Tente de novo.",le=(i,e,t)=>`${i} ${i===1?e:t}`,ye=(i,e=38)=>i.length>e?i.slice(0,e-1).trimEnd()+"\u2026":i,Be=i=>i.key==="Enter"&&!i.isComposing&&i.keyCode!==229,pl=["Domingo","Segunda","Ter\xE7a","Quarta","Quinta","Sexta","S\xE1bado"],hl=["jan","fev","mar","abr","mai","jun","jul","ago","set","out","nov","dez"],Cs=i=>String(i).padStart(2,"0");var Da=i=>`${Cs(i.getHours())}:${Cs(i.getMinutes())}`;function Bo(i,e=new Date){let t=new Date(i),a=Math.round((new Date(e.getFullYear(),e.getMonth(),e.getDate())-new Date(t.getFullYear(),t.getMonth(),t.getDate()))/864e5);if(a===0)return`hoje, ${Da(t)}`;if(a===1)return`ontem, ${Da(t)}`;let s=`${pl[t.getDay()].slice(0,3).toLowerCase()}, ${t.getDate()} ${hl[t.getMonth()]}`;return t.getFullYear()===e.getFullYear()?s:`${s} ${t.getFullYear()}`}var Qt=(i,e)=>i.created-e.created||(i.id<e.id?-1:1),Je=()=>Array.from(crypto.getRandomValues(new Uint8Array(6)),i=>i.toString(16).padStart(2,"0")).join("");async function Ho(i,e=1800){let t=a=>new Promise((o,s)=>{let r=new FileReader;r.onload=()=>o(String(r.result).split(",")[1]||""),r.onerror=()=>s(r.error),r.readAsDataURL(a)});try{let a=await createImageBitmap(i,{imageOrientation:"from-image"}),o=Math.min(1,e/Math.max(a.width,a.height)),s=document.createElement("canvas");s.width=Math.round(a.width*o),s.height=Math.round(a.height*o),s.getContext("2d").drawImage(a,0,0,s.width,s.height),a.close&&a.close();let r=await new Promise(n=>s.toBlob(n,"image/jpeg",.86));return{mime:"image/jpeg",data:await t(r),url:URL.createObjectURL(r)}}catch{return{mime:i.type||"image/jpeg",data:await t(i),url:URL.createObjectURL(i)}}}var ul="memoria.graficos.filtros",Vo="__casa__",Uo=[{id:"resumo",ic:"chart-column",titulo:"Resumo"},{id:"parados",ic:"archive",titulo:"Blocos parados"},{id:"habito",ic:"calendar-days",titulo:"H\xE1bito de escrita"},{id:"checklists",ic:"list-checks",titulo:"Listas por marcar h\xE1 muito tempo"},{id:"ritmo",ic:"calendar-clock",titulo:"Ritmo de escrita"},{id:"pessoas",ic:"users",titulo:"Quem escreve"}];function Ts(i,e=Uo.map(t=>t.id)){let t=(Array.isArray(i)?i:[]).filter((a,o,s)=>e.includes(a)&&s.indexOf(a)===o);return[...t,...e.filter(a=>!t.includes(a))]}function ml(i,e,t){let a=[...i],o=a.indexOf(e),s=a.indexOf(t);return o<0||s<0||o===s||(a.splice(o,1),a.splice(s,0,e)),a}function fl(i,e){if(i.button>0)return;i.preventDefault();let t=i.currentTarget,a=t.closest(".nc-row"),o=[...a.parentElement.querySelectorAll(":scope > .nc-row")],s=o.indexOf(a);if(s<0||o.length<2)return;let r=o.map(h=>h.getBoundingClientRect()),n=r.map(h=>h.top+h.height/2),l={y:i.clientY,target:s};try{t.setPointerCapture(i.pointerId)}catch{}a.classList.add("dragging"),o.forEach((h,u)=>u!==s&&h.classList.add("shifting"));let c=h=>{let u=h.clientY-l.y;a.style.transform=`translateY(${u}px)`;let g=0;for(let x=0;x<o.length;x++)x!==s&&n[x]<n[s]+u&&g++;l.target=g,o.forEach((x,_)=>{if(_===s)return;let $=s<g&&_>s&&_<=g?-1:g<s&&_>=g&&_<s?1:0;x.style.transform=$?`translateY(${r[_+$].top-r[_].top}px)`:""})},p=()=>{t.removeEventListener("pointermove",c),t.removeEventListener("pointerup",p),t.removeEventListener("pointercancel",p),o.forEach(h=>{h.style.transform="",h.classList.remove("dragging","shifting")}),l.target!==s&&e(a.dataset.card,o[l.target].dataset.card)};t.addEventListener("pointermove",c),t.addEventListener("pointerup",p),t.addEventListener("pointercancel",p)}function Os(i,e){let t=new Set(i._app("charts_hidden",null)||[]),a=Ts(i._app("charts_order",null)),o=a.filter(l=>l!=="pessoas"||i._ownersOn()),s=(l,c)=>{let p=[...t].filter(h=>h!==l);c||p.push(l),i._saveSettings({app:{charts_hidden:p.length?p:null}})},r=(l,c)=>i._saveSettings({app:{charts_order:ml(a,l,c)}}),n=a.join()!==Uo.map(l=>l.id).join();return d`${i._sheetHead("Ordem dos cart\xF5es",null,"sliders-horizontal")}
    <p class="sheet-note top">A ordem dos Gráficos e quais cartões aparecem, para todos da casa.</p>
    <ol class="now-cards">
      ${o.map(l=>{let c=Uo.find(p=>p.id===l);return d`<li class="row nc-row ${t.has(l)?"off":""}" data-card=${l}>
          <span class="tile">${e(c.ic)}</span>
          <div class="grow"><div class="label">${c.titulo}</div></div>
          <button type="button" class="icon-btn grip" tabindex="-1" aria-label="Arrastar ${c.titulo}" title="Arrastar para mudar a ordem" @pointerdown=${p=>fl(p,r)} @click=${p=>p.preventDefault()}>${e("grip-vertical")}</button>
          ${i._switch(!t.has(l),`Mostrar ${c.titulo}`,p=>s(l,p.target.checked))}
        </li>`})}
    </ol>
    <button type="button" class="now-reset" ?disabled=${!n} @click=${()=>n&&i._saveSettings({app:{charts_order:null}})}>${e("rotate-ccw")}Voltar à ordem de sempre</button>`}var Ps=pt`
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
  /* 1.119.0: em duas colunas, o que sobra ocupa a linha */
  .graf-kpis > :last-child:nth-child(odd) {
    grid-column: 1 / -1;
  }
  /* 1.108.2: todos os números numa linha, quantos forem (o --k, como os .g-kpis do ResolvIA) */
  @media (min-width: 640px) {
    .graf-kpis {
      grid-template-columns: repeat(var(--k, 4), minmax(0, 1fr));
    }
    .graf-kpis > :last-child:nth-child(odd) {
      grid-column: auto;
    }
  }
  /* 1.99.0: o ícone e o nome em cima, o número embaixo (1.104.0: o nome quebra a linha, nunca cortado) */
  .graf-kpi {
    container: kpi / inline-size;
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
  /* 1.119.0: onde o nome não cabe ao lado do ícone, ele vai para a linha de baixo, como no ResolvIA (em 320 px, a palavra
     quebrava no meio: «Parado», «s») */
  @container kpi (max-width: 115.98px) {
    .graf-kpi > .graf-kpi-t {
      grid-column: 1 / -1;
      grid-row: 2;
    }
    .graf-kpi > b {
      grid-row: 3;
    }
    .graf-kpi > small {
      grid-row: 4;
    }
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
`;function gl(i,e,t,a,o,s){if(!e.length&&!t)return v;let r={"*":"Todos",[Vo]:"Da casa"}[a]||a,n=[e.length?r:"",o?"Com arquivados":""].filter(Boolean).join(", ")||"Todos os blocos",l=[...e.map(c=>[c,c,"user-round",i._pessoaCor(c)]),[Vo,"Da casa","house",""],["*","Todos","users",""]];return d`<div class="panel alto-lista">${i._renderFiltros("filtros",ul,n,d`${e.length?i._whoField(l,a,c=>s({_grafWho:c})):v}
      ${t?i._renderArquivados(o,()=>s({_grafArq:!o})):v}`)}</div>`}function Rs(i,e){let t=i._data&&i._data.blocks||[],a=i._renderHead("Gr\xE1ficos",null,!i._sideOn());if(!Gt(i._data))return d`<section class="page graf-page">
      ${a}${i._vazia("chart-column","Nenhuma folha",d`<p>Os gráficos aparecem quando houver folhas escritas.</p>`,!t.length,!0)}
    </section>`;let o=i._ownersOn(),s=i._me(),r=o?[...new Set(t.map(F=>F.owner).filter(Boolean))].sort((F,k)=>Se(k,s)-Se(F,s)||F.localeCompare(k,"pt-BR")):[],n=t.some(F=>F.archived),l=r.length&&[...r,Vo].includes(i._grafWho)?i._grafWho:"*",c=n&&!!i._grafArq,p=ks(i._data,{now:i._now||Date.now(),ownersOn:o,who:l,includeArchived:c,hist:i._hist||null}),h=p.resumo,u=F=>(be(F)||{}).fill||"var(--rv-accent-ink)",g=F=>t.find(k=>k.id===F),x=F=>{i._haptic("light"),Object.assign(i,F),i.requestUpdate()},_=F=>F.sub?d`<p class="panel-lead ${F.sinal==="ruim"?"ruim":""}">${F.sub}</p>`:v,$=F=>d`<span class="graf-bar-val ${F.ruim?"ruim":""}"><b>${F.valor}</b> ${F.texto.replace(/^\d+\s*/,"")}</span>`,w=(F,k=null,P=null)=>{if(!F.linhas.length)return d`<p class="graf-empty">${F.vazio}</p>`;let I=Math.max(1,...F.linhas.map(C=>C.valor)),W=C=>d`<div class="graf-bar-top">
        <span class="graf-bar-name">${C.cor?d`<i class="graf-dot" style=${`background:${u(C.cor)}`}></i>`:v}<span>${C.nome}</span></span>
        ${$(C)}
      </div>
      ${C.detalhe?d`<span class="graf-bar-det">${C.detalhe}</span>`:v}
      <div class="graf-track"><span class="graf-fill" style=${`width:${Math.max(2,Math.round(C.valor/I*100))}%;background:${C.ruim?"var(--rv-late)":C.cor?u(C.cor):"var(--rv-accent-ink)"}`}></span></div>`;return d`<div class="graf-bars">
      ${F.linhas.map(C=>k?d`<div class="graf-bar-row" data-bloco=${C.id}>${W(C)}<div class="graf-acoes">${k(C)}</div></div>`:P?d`<button type="button" class="graf-bar-row" @click=${()=>P(C)}>${W(C)}</button>`:d`<div class="graf-bar-row">${W(C)}</div>`)}
      ${F.mais?d`<p class="graf-empty">e mais ${F.mais}</p>`:v}
    </div>`},T={parados:F=>d`<button type="button" class="btn sm" @click=${()=>i._openPage(F.id)}>${e("book-open")}Abrir</button>
      <button type="button" class="btn sm" @click=${()=>g(F.id)&&i._setArchived(g(F.id),!0)}>${e("archive")}Arquivar</button>`},j=F=>{if(F.tipo==="calendario")return d`<div class="graf-cal" role="img" aria-label=${`${F.titulo}: ${F.sub}`}>
          ${F.semanas.flat().map(k=>k?d`<i class=${`n${$s(k.n)}`} title=${`${k.dia.slice(8,10)}/${k.dia.slice(5,7)}: ${le(k.n,"folha","folhas")}`}></i>`:d`<i></i>`)}
        </div>
        <div class="graf-legenda" aria-hidden="true"><span>Menos</span><i class="n0"></i><i class="n1"></i><i class="n2"></i><i class="n3"></i><i class="n4"></i><span>Mais</span></div>`;if(F.tipo==="colunas"){let k=Math.max(1,...F.colunas.map(P=>P.n));return d`<div class="graf-cols" role="img" aria-label=${`${F.titulo}: ${F.colunas.map(P=>`${P.label} ${P.n}`).join(", ")}`}>
        ${F.colunas.map(P=>d`<div class="graf-col">
            <b>${P.n||""}</b>
            <div class="graf-col-track"><span class="graf-col-bar" style=${`height:${P.n?Math.max(8,Math.round(P.n/k*100)):0}%`}></span></div>
            <span>${P.label}</span>
          </div>`)}
      </div>`}return F.id==="checklists"?w(F,null,k=>i._openPage(k.id,k.folha)):w(F,T[F.id]||null)},q=new Set(i._app("charts_hidden",null)||[]),N=new Map(Ss(p,{ownersOn:o}).map(F=>[F.id,F])),L=()=>bl(i,e,p,h),K=F=>d`<div class="panel" id=${`mg-${F.id}`}>
    ${i._secHead(F.ic,F.titulo)}
    ${_(F)}
    ${j(F)}
  </div>`,Z=d`${a}
      <div class="dobrar-linha"><button type="button" class="dobrar-tudo" data-cabecas=".panel > .mais-head" data-escopo=".graf-page" hidden></button></div>
      ${gl(i,r,n,l,c,x)}`;return h.folhas?d`
    <section class="page graf-page">
      ${Z}
      <div class="graf-grid">${Ts(i._app("charts_order",null)).filter(F=>!q.has(F)).map(F=>F==="resumo"?L():N.has(F)?K(N.get(F)):v)}</div>
      ${""}
      <button type="button" class="now-order" @click=${()=>i._openSheet("graficos")}>${e("sliders-horizontal")}Ordem dos cartões</button>
    </section>
  `:d`<section class="page graf-page">
      ${Z}
      ${l==="*"&&!c?i._semBlocos("As folhas escritas est\xE3o em blocos arquivados.","Incluir arquivados","archive",()=>x({_grafArq:!0})):i._semBlocos("Nenhuma folha com esses filtros.","Limpar filtros","x",()=>x({_grafWho:"*",_grafArq:!1}))}
    </section>`}function bl(i,e,t,a){return d`<div class="panel graf-full" id="mg-resumo">
          ${i._secHead("chart-column","Resumo",`${le(a.blocos,"bloco","blocos")} \xB7 ${le(a.folhas,"folha","folhas")}`)}
          <div class="graf-kpis" style=${`--k:${No(t).length}`}>
            ${No(t).map(o=>d`<div class="graf-kpi ${o.ruim?"ruim":""}" data-n=${o.id}><span class="graf-kpi-ic">${e(o.ic)}</span><b>${o.valor}</b><span class="graf-kpi-t">${o.titulo}</span><small>${o.nota}</small></div>`)}
          </div>
        </div>`}var ue={"settings-2":'<path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/>',"map-pin":'<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',car:'<path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/>',"door-open":'<path d="M11 20H2"/><path d="M11 4.562v16.157a1 1 0 0 0 1.242.97L19 20V5.562a2 2 0 0 0-1.515-1.94l-4-1A2 2 0 0 0 11 4.561z"/><path d="M11 4H8a2 2 0 0 0-2 2v14"/><path d="M14 12h.01"/><path d="M22 20h-3"/>',cpu:'<path d="M12 20v2"/><path d="M12 2v2"/><path d="M17 20v2"/><path d="M17 2v2"/><path d="M2 12h2"/><path d="M2 17h2"/><path d="M2 7h2"/><path d="M20 12h2"/><path d="M20 17h2"/><path d="M20 7h2"/><path d="M7 20v2"/><path d="M7 2v2"/><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="8" y="8" width="8" height="8" rx="1"/>',clapperboard:'<path d="M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3Z"/><path d="m6.2 5.3 3.1 3.9"/><path d="m12.4 3.4 3.1 4"/><path d="M3 11h18v8a2 2 0 01-2 2H5a2 2 0 01-2-2Z"/>',"layout-grid":'<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',"message-circle":'<path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"/>',send:'<path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"/><path d="m21.854 2.147-10.94 10.939"/>',mic:'<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" x2="12" y1="19" y2="22"/>',link:'<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',"clipboard-list":'<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M12 11h4"/><path d="M12 16h4"/><path d="M8 11h.01"/><path d="M8 16h.01"/>',tag:'<path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/>',activity:'<path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"/>',"toggle-right":'<circle cx="15" cy="12" r="3"/><rect width="20" height="14" x="2" y="5" rx="7"/>',smartphone:'<rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/>',contrast:'<circle cx="12" cy="12" r="10"/><path d="M12 18a6 6 0 0 0 0-12v12z"/>',blocks:'<path d="M10 22V7a1 1 0 0 0-1-1H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5a1 1 0 0 0-1-1H2" /><rect x="14" y="2" width="8" height="8" rx="1" />',download:'<path d="M12 15V3"/><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/>',database:'<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5V19A9 3 0 0 0 21 19V5"/><path d="M3 12A9 3 0 0 0 21 12"/>',archive:'<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"/><path d="M10 12h4"/>',users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><path d="M16 3.128a4 4 0 0 1 0 7.744"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><circle cx="9" cy="7" r="4"/>',"user-round":'<circle cx="12" cy="8" r="5"/><path d="M20 21a8 8 0 0 0-16 0"/>',"eye-off":'<path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49"/><path d="M14.084 14.158a3 3 0 0 1-4.242-4.242"/><path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"/><path d="m2 2 20 20"/>',"archive-restore":'<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h2"/><path d="M20 8v11a2 2 0 0 1-2 2h-2"/><path d="m9 15 3-3 3 3"/><path d="M12 12v9"/>',sheet:'<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><line x1="3" x2="21" y1="9" y2="9"/><line x1="3" x2="21" y1="15" y2="15"/><line x1="9" x2="9" y1="9" y2="21"/><line x1="15" x2="15" y1="9" y2="21"/>',braces:'<path d="M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5c0 1.1.9 2 2 2h1"/><path d="M16 21h1a2 2 0 0 0 2-2v-5c0-1.1.9-2 2-2a2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1"/>',upload:'<path d="M12 3v12"/><path d="m17 8-5-5-5 5"/><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>',menu:'<path d="M4 5h16"/><path d="M4 12h16"/><path d="M4 19h16"/>',"chevron-left":'<path d="m15 18-6-6 6-6"/>',"chevron-right":'<path d="m9 18 6-6-6-6"/>',"chevron-down":'<path d="m6 9 6 6 6-6"/>',plus:'<path d="M5 12h14"/><path d="M12 5v14"/>',search:'<path d="m21 21-4.34-4.34"/><circle cx="11" cy="11" r="8"/>',paperclip:'<path d="m16 6-8.414 8.586a2 2 0 0 0 2.829 2.829l8.414-8.586a4 4 0 1 0-5.657-5.657l-8.379 8.551a6 6 0 1 0 8.485 8.485l8.379-8.551"/>',"file-text":'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',"a-arrow-up":'<path d="M3.5 13h6"/><path d="m2 16 4.5-9 4.5 9"/><path d="M18 16V7"/><path d="m14 11 4-4 4 4"/>',maximize:'<path d="M8 3H5a2 2 0 0 0-2 2v3"/><path d="M21 8V5a2 2 0 0 0-2-2h-3"/><path d="M3 16v3a2 2 0 0 0 2 2h3"/><path d="M16 21h3a2 2 0 0 0 2-2v-3"/>',minimize:'<path d="M8 3v3a2 2 0 0 1-2 2H3"/><path d="M21 8h-3a2 2 0 0 1-2-2V3"/><path d="M3 16h3a2 2 0 0 1 2 2v3"/><path d="M16 21v-3a2 2 0 0 1 2-2h3"/>',bold:'<path d="M6 12h9a4 4 0 0 1 0 8H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h7a4 4 0 0 1 0 8"/>',x:'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',check:'<path d="M20 6 9 17l-5-5"/>',clock:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',moon:'<path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"/>',sunrise:'<path d="M12 2v8"/><path d="m4.93 10.93 1.41 1.41"/><path d="M2 18h2"/><path d="M20 18h2"/><path d="m19.07 10.93-1.41 1.41"/><path d="M22 22H2"/><path d="m8 6 4-4 4 4"/><path d="M16 18a4 4 0 0 0-8 0"/>',sunset:'<path d="M12 10V2"/><path d="m4.93 10.93 1.41 1.41"/><path d="M2 18h2"/><path d="M20 18h2"/><path d="m19.07 10.93-1.41 1.41"/><path d="M22 22H2"/><path d="m16 6-4 4-4-4"/><path d="M16 18a4 4 0 0 0-8 0"/>',notebook:'<path d="M2 6h4"/><path d="M2 10h4"/><path d="M2 14h4"/><path d="M2 18h4"/><rect width="16" height="20" x="4" y="2" rx="2"/><path d="M16 2v20"/>',"notebook-pen":'<path d="M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4"/><path d="M2 6h4"/><path d="M2 10h4"/><path d="M2 14h4"/><path d="M2 18h4"/><path d="M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z"/>',"notebook-text":'<path d="M2 6h4"/><path d="M2 10h4"/><path d="M2 14h4"/><path d="M2 18h4"/><rect width="16" height="20" x="4" y="2" rx="2"/><path d="M9.5 8h5"/><path d="M9.5 12H16"/><path d="M9.5 16H14"/>',"book-open":'<path d="M12 5v16"/><path d="M20.001 19A2 2 0 0022 17V5a2 2 0 00-1.999-2L16 3.002A5 5 0 0012 5a5 5 0 00-4-2H4a2 2 0 00-2 2v12a2 2 0 001.999 2H8a5 5 0 014 2 5 5 0 014-2z"/>',library:'<path d="m16 6 4 14"/><path d="M12 6v14"/><path d="M8 8v12"/><path d="M4 4v16"/>',pin:'<path d="M12 17v5"/><path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"/>',"pin-off":'<path d="M12 17v5"/><path d="M15 9.34V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H7.89"/><path d="m2 2 20 20"/><path d="M9 9v1.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h11"/>',"pen-line":'<path d="M13 21h8"/><path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/>',trash:'<path d="M10 11v6"/><path d="M14 11v6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',"chart-column":'<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',ellipsis:'<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',"sliders-horizontal":'<path d="M10 5H3"/><path d="M12 19H3"/><path d="M14 3v4"/><path d="M16 17v4"/><path d="M21 12h-9"/><path d="M21 19h-5"/><path d="M21 5h-7"/><path d="M8 10v4"/><path d="M8 12H3"/>',palette:'<path d="M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"/><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/>',"sun-moon":'<path d="M12 2v2"/><path d="M14.837 16.385a6 6 0 1 1-7.223-7.222c.624-.147.97.66.715 1.248a4 4 0 0 0 5.26 5.259c.589-.255 1.396.09 1.248.715"/><path d="M16 12a4 4 0 0 0-4-4"/><path d="m19 5-1.256 1.256"/><path d="M20 12h2"/>',type:'<path d="M12 4v16"/><path d="M4 7V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2"/><path d="M9 20h6"/>',"grid-3x3":'<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M3 15h18"/><path d="M9 3v18"/><path d="M15 3v18"/>',list:'<path d="M3 5h.01"/><path d="M3 12h.01"/><path d="M3 19h.01"/><path d="M8 5h13"/><path d="M8 12h13"/><path d="M8 19h13"/>',layers:'<path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"/><path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"/><path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"/>',copy:'<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',"share-2":'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" x2="15.42" y1="13.51" y2="17.49"/><line x1="15.41" x2="8.59" y1="6.51" y2="10.49"/>',eraser:'<path d="M21 21H8a2 2 0 0 1-1.42-.587l-3.994-3.999a2 2 0 0 1 0-2.828l10-10a2 2 0 0 1 2.829 0l5.999 6a2 2 0 0 1 0 2.828L12.834 21"/><path d="m5.082 11.09 8.828 8.828"/>',"circle-alert":'<circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/>',"triangle-alert":'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',sparkles:'<path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"/><path d="M20 2v4"/><path d="M22 4h-4"/><circle cx="4" cy="20" r="2"/>',"clipboard-paste":'<path d="M11 14h10"/><path d="M16 4h2a2 2 0 0 1 2 2v1.344"/><path d="m17 18 4-4-4-4"/><path d="M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 1.793-1.113"/><rect x="8" y="2" width="8" height="4" rx="1"/>',images:'<path d="m22 11-1.296-1.296a2.4 2.4 0 0 0-3.408 0L11 16"/><path d="M4 8a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2"/><circle cx="13" cy="7" r="1" fill="currentColor"/><rect x="8" y="2" width="14" height="14" rx="2"/>',camera:'<path d="M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"/><circle cx="12" cy="13" r="3"/>',"scan-text":'<path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M7 8h8"/><path d="M7 12h10"/><path d="M7 16h6"/>',"message-square-text":'<path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"/><path d="M7 11h10"/><path d="M7 15h6"/><path d="M7 7h8"/>',"loader-circle":'<path d="M21 12a9 9 0 1 1-6.219-8.56"/>',zap:'<path d="M15.914 4a1.5 1.5 0 00-2.474-1.561l-9 9A1.5 1.5 0 005.5 14h4.002a.5.5 0 01.471.666L8.086 20a1.5 1.5 0 002.475 1.56l9-9A1.5 1.5 0 0018.5 10h-3.997a.5.5 0 01-.472-.667z"/>',"wifi-off":'<path d="M12 20h.01"/><path d="M8.5 16.429a5 5 0 0 1 7 0"/><path d="M5 12.859a10 10 0 0 1 5.17-2.69"/><path d="M19 12.859a10 10 0 0 0-2.007-1.523"/><path d="M2 8.82a15 15 0 0 1 4.177-2.643"/><path d="M22 8.82a15 15 0 0 0-11.288-3.764"/><path d="m2 2 20 20"/>',"calendar-clock":'<path d="M16 14v2.2l1.6 1"/><path d="M16 2v3"/><path d="M21 7.338V5a2 2 0 00-2-2H5a2 2 0 00-2 2v14a2 2 0 002 2h2.338"/><path d="M3 9h5.859"/><path d="M8 2v3"/><circle cx="16" cy="16" r="6"/>',"clock-3":'<circle cx="12" cy="12" r="10"/><path d="M12 6v6h4"/>',"arrow-right-left":'<path d="m16 3 4 4-4 4"/><path d="M20 7H4"/><path d="m8 21-4-4 4-4"/><path d="M4 17h16"/>',"rotate-ccw":'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',"list-plus":'<path d="M16 5H3"/><path d="M11 12H3"/><path d="M16 19H3"/><path d="M18 9v6"/><path d="M21 12h-6"/>',"external-link":'<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',house:'<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',heart:'<path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"/>',star:'<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/>',briefcase:'<path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><rect width="20" height="14" x="2" y="6" rx="2"/>',dumbbell:'<path d="M17.596 12.768a2 2 0 1 0 2.829-2.829l-1.768-1.767a2 2 0 0 0 2.828-2.829l-2.828-2.828a2 2 0 0 0-2.829 2.828l-1.767-1.768a2 2 0 1 0-2.829 2.829z"/><path d="m2.5 21.5 1.4-1.4"/><path d="m20.1 3.9 1.4-1.4"/><path d="M5.343 21.485a2 2 0 1 0 2.829-2.828l1.767 1.768a2 2 0 1 0 2.829-2.829l-6.364-6.364a2 2 0 1 0-2.829 2.829l1.768 1.767a2 2 0 0 0-2.828 2.829z"/><path d="m9.6 14.4 4.8-4.8"/>',lightbulb:'<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/>',"graduation-cap":'<path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/>',"book-open-text":'<path d="M12 5v16"/><path d="M16 13h2"/><path d="M16 9h2"/><path d="M20.001 19A2 2 0 0022 17V5a2 2 0 00-1.999-2L16 3.002A5 5 0 0012 5a5 5 0 00-4-2H4a2 2 0 00-2 2v12a2 2 0 001.999 2H8a5 5 0 014 2 5 5 0 014-2z"/><path d="M6 13h2"/><path d="M6 9h2"/>',coffee:'<path d="M10 2v2"/><path d="M14 2v2"/><path d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1"/><path d="M6 2v2"/>',bed:'<path d="M2 4v16"/><path d="M2 8h18a2 2 0 0 1 2 2v10"/><path d="M2 17h20"/><path d="M6 8v9"/>',utensils:'<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>',headphones:'<path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/>',plane:'<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/>',"flower-2":'<path d="M12 5a3 3 0 1 1 3 3m-3-3a3 3 0 1 0-3 3m3-3v1M9 8a3 3 0 1 0 3 3M9 8h1m5 0a3 3 0 1 1-3 3m3-3h-1m-2 3v-1"/><circle cx="12" cy="8" r="2"/><path d="M12 10v12"/><path d="M12 22c4.2 0 7-1.667 7-5-4.2 0-7 1.667-7 5Z"/><path d="M12 22c-4.2 0-7-1.667-7-5 4.2 0 7 1.667 7 5Z"/>',wallet:'<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>',baby:'<path d="M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5"/><path d="M15 12h.01"/><path d="M19.38 6.813A9 9 0 0 1 20.8 10.2a2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1"/><path d="M9 12h.01"/>',dog:'<path d="M11.25 16.25h1.5L12 17z"/><path d="M16 14v.5"/><path d="M4.42 11.247A13.152 13.152 0 0 0 4 14.556C4 18.728 7.582 21 12 21s8-2.272 8-6.444a11.702 11.702 0 0 0-.493-3.309"/><path d="M8 14v.5"/><path d="M8.5 8.5c-.384 1.05-1.083 2.028-2.344 2.5-1.931.722-3.576-.297-3.656-1-.113-.994 1.177-6.53 4-7 1.923-.321 3.651.845 3.651 2.235A7.497 7.497 0 0 1 14 5.277c0-1.39 1.844-2.598 3.767-2.277 2.823.47 4.113 6.006 4 7-.08.703-1.725 1.722-3.656 1-1.261-.472-1.855-1.45-2.239-2.5"/>',pencil:'<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/>',info:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',hourglass:'<path d="M5 22h14"/><path d="M5 2h14"/><path d="M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22"/><path d="M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2"/>',"calendar-days":'<path d="M8 2v3"/><path d="M16 2v3"/><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/><path d="M8 13h.01"/><path d="M12 13h.01"/><path d="M16 13h.01"/><path d="M8 17h.01"/><path d="M12 17h.01"/><path d="M16 17h.01"/>',"square-check":'<rect width="18" height="18" x="3" y="3" rx="2"/><path d="m9 12 2 2 4-4"/>',smile:'<circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" x2="9.01" y1="9" y2="9"/><line x1="15" x2="15.01" y1="9" y2="9"/>',"list-checks":'<path d="M13 5h8"/><path d="M13 12h8"/><path d="M13 19h8"/><path d="m3 17 2 2 4-4"/><path d="m3 7 2 2 4-4"/>',package:'<path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z"/><path d="M12 22V12"/><polyline points="3.29 7 12 12 20.71 7"/><path d="m7.5 4.27 9 5.15"/>',receipt:'<path d="M12 17V7"/><path d="M16 8h-6a2 2 0 0 0 0 4h4a2 2 0 0 1 0 4H8"/><path d="M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z"/>',"grip-vertical":'<circle cx="9" cy="12" r="1"/><circle cx="9" cy="5" r="1"/><circle cx="9" cy="19" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="15" cy="5" r="1"/><circle cx="15" cy="19" r="1"/>'};var Wo=(i,e="")=>d`<svg class="i ${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${we(ue[i]||ue.star||"")}</svg>`,vl=3e4,xl="O que voc\xEA escreve aqui a IA lembra em toda conversa, em todos os apps.";function _l(i){let e=/^(\d{4})-(\d\d)-(\d\d)T(\d\d):(\d\d)/.exec(i&&i.em||"");return[e?`${e[3]}/${e[2]}/${e[1]} ${e[4]}:${e[5]}`:"",i&&i.app,i&&i.quem].filter(Boolean).join(" \xB7 ")}var Ds=`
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
`,zs=i=>class extends i{_memoriaIaLoad(e=Date.now()){this._memIaAt&&e-this._memIaAt<vl||(this._memIaAt=e,this._memIa===void 0&&(this._memIa=null),this._memoriaIaDo("get"))}async _memoriaIaDo(e,t={}){try{let a=await this._memoriaIaCall(e,t);this._memIa={lista:Array.isArray(a&&a.lista)?a.lista:[],max:a&&a.max||60}}catch(a){return e!=="get"&&this._showToast(a&&a.message||"N\xE3o consegui salvar"),!1}return this.requestUpdate(),!0}async _memoriaIaAdd(){let e=this.renderRoot&&this.renderRoot.querySelector("#mem-ia-texto");e&&await this._memoriaIaDo("add",{texto:e.value})&&(e.value="",this._showToast("A IA vai lembrar"))}async _memoriaIaDel(e){await this._memoriaIaDo("del",{frase:e})&&this._showToast("Apagado da mem\xF3ria")}_renderMemoriaIa(){this._memoriaIaLoad();let e=this._memIa&&this._memIa.lista||[],t=this._casa?e.filter(a=>this._casa("mem",a.texto,a.app||"",a.quem||"")):e;return d`<div class="panel mem-ia" id="memoria-ia">
        ${this._secHead("sparkles","Mem\xF3ria da IA",xl)}
        <div class="mem-campo">
          <label class="label" for="mem-ia-texto">${Wo("star","lbl-ic")}O que lembrar</label>
          <textarea id="mem-ia-texto" rows="1" maxlength="240" placeholder="O café é sempre o da marca azul" aria-label="O que lembrar"></textarea>
        </div>
        <div class="ai-actions"><button class="btn nova" id="mem-ia-salvar" @click=${()=>this._memoriaIaAdd()}>${Wo("plus")}Adicionar na memória</button></div>
        ${e.length>1&&this._buscaCampo?this._buscaCampo("mem","Procurar na mem\xF3ria",!t.length):v}
        ${t.length?d`<ul class="mem-lista">${t.map(a=>d`<li><span><b>${a.texto}</b><small>${_l(a)}</small></span><button class="mem-del" tabindex="-1" aria-label="Apagar" @click=${()=>this._memoriaIaDel(a.id)}>${Wo("trash")}</button></li>`)}</ul>`:v}
      </div>`}};var za=(i,e="")=>d`<svg class="i ${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${we(ue[i]||ue.star||"")}</svg>`,Mt=i=>String(i??"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/\s+/g," ").trim(),Is=`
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
`,Fa=i=>typeof i=="boolean"?i:typeof matchMedia=="function"&&!matchMedia("(min-width: 1000px)").matches,Yo=(i,e,t)=>typeof window<"u"&&typeof window.realcarBusca=="function"?window.realcarBusca(i,e,t):0,Jo="Nada com esse nome. Tente outra palavra.",Ns=(i,e)=>i instanceof TypeError||i&&i.code==="disconnected"?"Sem conex\xE3o com o Home Assistant.":`O ${e} n\xE3o respondeu.`,js=(i,e)=>d`<div class="panel nao-veio" role="status"><p>${i}</p><button type="button" class="btn outline" @click=${e}>${za("rotate-ccw")}Tentar de novo</button></div>`,Fs=(i,e)=>{let t=Mt(i);return Mt(e).split(" ").every(a=>t.includes(a))},wl=150,yl=i=>[...i.children].flatMap(e=>e.classList.contains("cfg-junto")?[...e.children]:[e]);function kl(i){i.classList.toggle("mos-um",yl(i).filter(e=>e.getClientRects().length>0).length<2)}var Ls=i=>class extends i{_buscando(e){return!!this._busca&&!!Mt(this._busca[e])}_casa(e,...t){return!this._buscando(e)||Fs(t.join(" "),this._busca[e])}_buscaCampo(e,t,a=!1,o=v){let s=this._busca&&this._busca[e]||"",r=d`<div class="busca-rapida">${za("search")}<input id=${`busca-${e}`} type="search" autocomplete="off" enterkeyhint="search" placeholder="Procurar" aria-label=${t}
          .value=${s} @input=${n=>this._busca={...this._busca||{},[e]:n.target.value}}
          @keydown=${n=>{n.key==="Escape"&&s&&(n.stopPropagation(),this._buscaLimpar(e))}} />
        ${s?d`<button type="button" class="busca-x" aria-label="Limpar a busca" @click=${()=>this._buscaLimpar(e)}>${za("x")}</button>`:v}</div>`;return d`${o===v?r:d`<div class="busca-linha">${r}${o}</div>`}
        ${a&&this._buscando(e)?this._buscaNada(e):v}`}_buscaNada(e,t="",a=()=>this._buscaLimpar(e)){return d`<div class="busca-nada" role="status" id=${t||v} ?hidden=${!!t}><p>${Jo}</p><button type="button" class="btn outline" @click=${a}>${za("x")}Limpar</button></div>`}_buscaLimpar(e){let t={...this._busca||{}};delete t[e],this._busca=t}_buscaSaiu(){this._busca&&Object.keys(this._busca).length&&(this._busca={}),clearTimeout(this._realceT),this._realceQ="",Yo(null,"")}_realcarDepois(e=""){let t=Mt(e)?e:Object.values(this._busca||{}).find(a=>Mt(a))||"";if(clearTimeout(this._realceT),!Mt(t)){this._realceQ&&(this._realceQ="",Yo(null,""));return}this._realceT=setTimeout(()=>{this._realceQ=t,Yo(this.renderRoot,t)},wl)}_cfgPares(){this._cfgParesRaf||!this.renderRoot?.querySelector(".cfg-pares")||(this._cfgParesRaf=requestAnimationFrame(()=>{if(this._cfgParesRaf=0,this.renderRoot)for(let e of this.renderRoot.querySelectorAll(".cfg-pares"))kl(e)}))}_buscaCartoes(e,t){let a=[...e.querySelectorAll(".panel")].filter(s=>!s.parentElement.closest(".panel")),o=!1;for(let s of a)!this._buscando(t)||Fs(s.textContent,this._busca[t])?(s.removeAttribute("data-busca-fora"),o=!0):s.setAttribute("data-busca-fora","");return o}};var Ko=(i,e="")=>d`<svg class="i ${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${we(ue[i]||ue.star||"")}</svg>`,$l=/(Q|More|Adding|Busy|Open|Shut)$|^(busy|err|erro|step|rec|shut|aberto|loading)$/,Hs=`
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
`,Bs=(i,e)=>JSON.stringify(e.map(t=>i?i[t]:void 0)),Vs=i=>class extends i{_guardaAbriu(){let e=this._form;if(!this._sheet||!e||!this._guardaSalvar(this._sheet)){this._guarda=null;return}let t=Object.keys(e).filter(a=>!$l.test(a));this._guarda={sheet:this._sheet,chaves:t,sinal:Bs(e,t)},this._sair=!1}_mudou(){let e=this._guarda;return!!(e&&this._sheet===e.sheet&&this._form&&Bs(this._form,e.chaves)!==e.sinal)}_fechar(){if(this._mudou()){this._sair=!0,this.requestUpdate();return}this._closeSheet()}_guardaPop(){return this._guardaPula?(this._guardaPula=!1,this.requestUpdate(),!0):this._mudou()?this._sair?(this._sair=!1,this._guarda=null,!1):(this._guardaPula=!0,this._sair=!0,history.forward(),setTimeout(()=>{this._guardaPula&&(this._guardaPula=!1,this.requestUpdate())},800),!0):!1}_sairDescartar(){this._sair=!1,this._guarda=null,this._closeSheet()}async _sairSalvar(){this._sair=!1;let e=this._guardaSalvar(this._sheet);this.requestUpdate(),e&&typeof this[e]=="function"&&await this[e]()}_renderSair(){return!this._sair||!this._mudou()?v:d`<div class="sair-fundo" @click=${e=>{e.target===e.currentTarget&&(this._sair=!1,this.requestUpdate())}}>
        <div class="sair-caixa" role="alertdialog" aria-modal="true" aria-labelledby="sair-t">
          <div class="sair-cab"><span class="ic">${Ko("circle-alert")}</span><h2 id="sair-t">Salvar as mudanças?</h2></div>
          <p>Você mudou e não salvou.</p>
          <div class="sair-bts">
            <button class="sair-descartar" @click=${()=>this._sairDescartar()}>${Ko("x")}Descartar</button>
            <button class="sair-salvar" @click=${()=>this._sairSalvar()}>${Ko("check")}Salvar</button>
          </div>
        </div>
      </div>`}};var Al=1e6;function ot(i){let e=Ee(i);return e?[i.slice(0,e.len),i.slice(e.len)]:["",i]}var Sl=i=>!ot(i)[1].replace(/^[\s•\-–*]+/,"").trim();function Xo(i,e){let[t,a]=[ot(i)[1],ot(e)[1]],o=Math.min(t.length,a.length);if(!o)return 0;let s=0;for(;s<o&&t[s]===a[s];)s++;let r=0;for(;r<o-s&&t[t.length-1-r]===a[a.length-1-r];)r++;return(s+r)/o}var Zo=(i,e)=>Xo(i,e)>.5;function Ia(i,e){let t=[],a=(_,$,w)=>{let T=$-_;if(!T&&!w.length)return;if(T&&(w.length===T||!w.length)){for(let q=0;q<T;q++)i[_+q]!==w[q]&&t.push([_+q,_+q+1,w.slice(q,q+1)]);return}let j=-1;if(T===1&&w.forEach((q,N)=>Zo(i[_],q)&&(j<0||Xo(i[_],q)>Xo(i[_],w[j]))&&(j=N)),j<0)return t.push([_,$,w]);j&&t.push([_,_,w.slice(0,j)]),t.push([_,$,[w[j]]]),j+1<w.length&&t.push([$,$,w.slice(j+1)])},o=0,s=i.length,r=e.length;for(;o<s&&o<r&&i[o]===e[o];)o++;for(;s>o&&r>o&&i[s-1]===e[r-1];)s--,r--;let n=s-o,l=r-o;if(!n||!l||n*l>Al)return a(o,s,e.slice(o,r)),t;let c=l+1,p=new Uint16Array((n+1)*c);for(let _=n-1;_>=0;_--)for(let $=l-1;$>=0;$--)p[_*c+$]=i[o+_]===e[o+$]?p[(_+1)*c+$+1]+1:Math.max(p[(_+1)*c+$],p[_*c+$+1]);let h=0,u=0,g=0,x=0;for(;h<n&&u<l;)i[o+h]===e[o+u]?((h>g||u>x)&&a(o+g,o+h,e.slice(o+x,o+u)),g=++h,x=++u):p[(h+1)*c+u]>=p[h*c+u+1]?h++:u++;return a(o+g,s,e.slice(o+x,r)),t}function Ml(i,e){let t=[],a=[],o=0,s=r=>{o>=r||(t.push(...a,...i.slice(o,r)),a=[],o=r)};for(let[r,n,l]of Ia(i,e))s(r),t.push(...i.slice(r,n)),o=n,a.push(...l);return s(i.length),[...t,...a]}function Cl(i,e,t){let[,a]=ot(i),[o,s]=ot(e),[r,n]=ot(t);return s===a&&(n===a||Zo(i,t))?o+n:n===a&&Zo(i,e)?r+s:null}function El(i,[e,t,a],[o,s,r]){if(e!==o||t!==s)return null;if(e===t||t-e===1&&Sl(i[e]))return Ml(r,a);if(a.length===r.length&&a.every((l,c)=>l===r[c]))return a;if(a.length===1&&r.length===1){let l=Cl(i[e],a[0],r[0]);return l==null?null:[l]}let n=a.length?r.length?[]:a:r;return n.length===1&&ot(n[0])[1]===ot(i[e])[1]?[]:null}function Us(i,e,t){if(e===t||i===t)return e;if(i===e)return t;let a=i.split(`
`),o=Ia(a,e.split(`
`)),s=Ia(a,t.split(`
`)),r=u=>u[0]===u[1],n=[],l=0,c=0,p=0,h=u=>{for(;l<u;)n.push(a[l++])};for(;c<o.length||p<s.length;){let u=o[c],g=s[p];if(u&&g&&(r(u)&&r(g)?u[0]===g[0]:u[0]<g[1]&&g[0]<u[1])){let _=El(a,u,g);if(!_)return null;h(u[0]),n.push(..._),l=u[1],c++,p++;continue}let x=!g||u&&(u[0]<g[0]||u[0]===g[0]&&u[1]<g[1])?o[c++]:s[p++];h(x[0]),n.push(...x[2]),l=x[1]}return h(a.length),n.join(`
`)}function Ws(i,e,t){let a=i.split(`
`),o=e.split(`
`),s=0,r=Math.max(0,Math.min(t,i.length));for(;r>a[s].length;)r-=a[s++].length+1;let n=s;for(let[c,p,h]of Ia(a,o)){if(c>s)break;if(p<=s){n+=h.length-(p-c);continue}if(!h.length){r=0;break}let u=Math.min(s-c,h.length-1);n+=u-(s-c);let g=a[s].slice(r);!h[u].startsWith(a[s].slice(0,r))&&h[u].endsWith(g)&&(r=h[u].length-g.length);break}if(n>=o.length)return e.length;let l=0;for(let c=0;c<n;c++)l+=o[c].length+1;return l+Math.min(r,o[n].length)}var ql=600,Tl="Esta folha foi apagada em outro aparelho.",Go="Este bloco foi apagado em outro aparelho.",ja="O que voc\xEA escreveu virou uma folha nova.",Ol="Esta folha mudou em outro aparelho. Sua vers\xE3o virou uma folha nova.",Ys="Sem conex\xE3o: a folha n\xE3o foi apagada",Js=`Os dados do MemorIA foram trocados em outro aparelho. ${ja}`,ei="memoria.nao-salvo";function Na(){try{let i=JSON.parse(localStorage.getItem(ei)||"{}");return i&&typeof i=="object"?i:{}}catch{return{}}}function Qo(i){try{Object.keys(i).length?localStorage.setItem(ei,JSON.stringify(i)):localStorage.removeItem(ei)}catch{}}var Ks=i=>class extends i{constructor(){super(),this._saving=new Map,this._base=new Map,this._antes=new Map,this._dropped=new Set,this._aReler=!1}_confirma(e){this._base.set(e.id,e.updated),this._antes.set(e.id,e.text)}_larga(e){let t=this._saving.get(e);t&&clearTimeout(t.timer),this._saving.delete(e),this._base.delete(e),this._antes.delete(e),this._esqueceAqui(e)}_isDirty(e){let t=this._saving.get(e);return!!(t&&(t.dirty||t.inflight||t.timer))}_porSalvar(e=()=>!0){return[...this._saving.keys()].map(t=>this._page(t)).filter(t=>t&&e(t)&&this._isDirty(t.id)&&t.text.trim()&&Oo(t.text)!==Oo(this._antes.get(t.id)))}_podeMandar(){return this._online&&!this._aReler}_guardaAqui(e){let t=this._page(e);if(!t)return;let a=this._saving.get(e),o={block:t.block,text:t.text,times:t.times||[],dur:t.dur||0,created:t.created};this._base.has(e)&&Object.assign(o,{base:this._base.get(e),antes:this._antes.get(e)}),a&&a.sentText!=null&&(o.foi=a.sentText),Qo({...Na(),[e]:o})}_esqueceAqui(e){let t=Na();e in t&&(delete t[e],Qo(t))}_semServidor(){this._aReler=!0;for(let e of this._saving.keys())this._isDirty(e)&&this._guardaAqui(e)}_mandaGuardadas(){for(let[e,t]of Object.entries(Na())){if(this._saving.has(e))continue;let a=this._page(e);if(!t||typeof t.text!="string"||(a?a.text===t.text:!t.text.trim())){this._esqueceAqui(e);continue}if(a){a.text!==t.foi&&(this._base.set(e,t.base||0),this._antes.set(e,t.antes!=null?t.antes:t.foi)),this._putPage({...a,text:t.text}),this._queueSave(e,0);continue}let o={id:e,block:t.block,text:t.text,times:t.times||[],created:t.created,updated:Date.now(),...t.dur?{dur:t.dur}:{}};t.base==null&&this._block(t.block)?(this._putPage(o),this._queueSave(e,0)):(this._esqueceAqui(e),this._viraNova(o,`${this._porque(o)} ${ja}`))}}_inkFocado(){let e=this.renderRoot&&this.renderRoot.activeElement;return e&&e.matches&&e.matches("textarea.ink")?e:null}_poeFolha(e){let t=this._page(e.id),a=t&&t.text!==e.text&&this._pad&&this._pad.page===e.id?this._inkFocado():null,[o,s]=a?[a.selectionStart,a.selectionEnd].map(n=>Ws(t.text,e.text,this._absOf(a,n))):[];if(this._putPage(e),!a)return;if(this._spread()){this._caretAbs=o;return}let r=a.scrollTop;this.updateComplete.then(()=>{this._inkFocado()===a&&(a.setSelectionRange(o,s),a.scrollTop=r)})}_recebe(e){this._aReler=!1;let t=e.pages.filter(c=>!this._dropped.has(c.id)),a=new Map(t.map((c,p)=>[c.id,p])),o=new Set(e.blocks.map(c=>c.id)),s=[...this._saving.keys()].map(c=>this._page(c)).filter(c=>c&&this._isDirty(c.id)),r=this._porSalvar(),n=this._pad&&this._page(this._pad.page),l=[];for(let c of t)this._isDirty(c.id)||this._confirma(c);for(let c of s){let p=a.get(c.id);if(p==null){this._base.has(c.id)||!o.has(c.block)?l.push(c):t.push(c);continue}let h=t[p];(h.text===c.text||h.text===this._saving.get(c.id).sentText)&&this._confirma(h),t[p]={...h,text:c.text}}this._data={...e,pages:t},n&&!l.includes(n)&&!this._page(n.id)&&l.push(n);for(let c of l)this._saiu(c,r.includes(c))}_trocaTudo(e){let t=this._porSalvar();for(let a of[...this._saving.keys()])this._larga(a);this._dropped.clear(),this._base.clear(),this._antes.clear();for(let a of e.pages)this._confirma(a);return this._data=e,t.filter(a=>(this._page(a.id)||{}).text!==a.text)}_porque(e){return this._block(e.block)?Tl:Go}_folhaSaiu(e){let t=this._page(e);t&&this._base.has(e)&&this._saiu(t,this._porSalvar().includes(t))}_saiu(e,t){let a=this._padAberto(e.id),o=a?this._ondeEscreve():null,s=t?this._viraNova(e,`${this._porque(e)} ${ja}`,a?{acao:null}:{}):null;this._dropPageLocally(e.id),s&&a?this._continuaEm(s,o):!t&&a&&e.text.trim()&&this._showToast(this._porque(e))}_tiraBloco(e,t=!1){let a=this._block(e);if(!a)return;let o=this._pad&&this._pad.block===e?this._pad:null,s=this._ondeEscreve(),r=t?[]:this._porSalvar(p=>p.block===e),n=this._data.pages.filter(p=>p.block===e);this._data={...this._data,blocks:this._data.blocks.filter(p=>p.id!==e),pages:this._data.pages.filter(p=>p.block!==e)},this._sheet==="block"&&this._form&&this._form.id===e&&this._closeSheet();let l=null;for(let p of r){let h=!!o&&o.page===p.id,u=this._viraNova(p,`${Go} ${ja}`,{bloco:a,...h?{acao:null}:{}});h&&(l=u)}for(let p of n)this._larga(p.id);if(!o)return;if(l)return this._continuaEm(l,s);let c=this._view().name;c==="block"?this._go("/blocos",!0):this._enterView(),!t&&!r.length&&(c==="block"||c==="now")&&this._showToast(Go)}_voltaBloco({block:e,pages:t,marks:a}){let o=new Set(t.map(s=>s.id));for(let s of t)this._dropped.delete(s.id),this._confirma(s);this._data={...this._data,pages:[...this._data.pages.filter(s=>!o.has(s.id)),...t],marks:{...this._data.marks||{},...a||{}}},this._putBlock(e)}_onInkText(e){let t=this._pad;if(!t)return;this._lastTyped=Date.now();let a=t.page!=="new"?this._page(t.page):null;if(a)this._putPage({...a,text:e});else{if(!e.trim())return;let o=Date.now();a={id:Je(),block:t.block,text:e,times:[],created:o,updated:o},this._putPage(a),this._pad={...t,page:a.id},this._editing==="new"&&(this._editing=a.id)}this._queueSave(a.id)}_queueSave(e,t=ql){let a=this._page(e);a&&a.text.length>Co&&this._reparte(a);let o=this._saving.get(e)||{timer:null,inflight:0,dirty:!1};o.dirty=!0,clearTimeout(o.timer),o.timer=setTimeout(()=>this._flushSave(e),t),this._saving.set(e,o),this._podeMandar()||this._guardaAqui(e)}_reparte(e){let t=this._padAberto(e.id)?this._ondeEscreve():null,a=Ea(e.text),o=this._pagesOf(e.block).find(l=>Qt(e,l)<0),s=o?Math.min(1,(o.created-e.created)/a.length):1,r=a.map(({de:l,texto:c},p)=>({de:l,folha:p?{id:Je(),block:e.block,text:c,times:[],created:e.created+p*s,updated:Date.now()}:{...e,text:c}}));for(let l of r)this._putPage(l.folha);for(let l of r.slice(1))this._queueSave(l.folha.id,0);if(r.length>1&&this._showToast(`O texto n\xE3o cabe numa folha s\xF3: ficou em ${r.length} folhas seguidas.`),t==null)return;let n=r.findLast(l=>l.de<=t);this._continuaEm(n.folha,t-n.de)}async _flushSave(e){let t=this._saving.get(e);if(!t||(clearTimeout(t.timer),t.timer=null,!t.dirty))return;let a=this._page(e);if(!a)return this._larga(e);if(this._guardaAqui(e),t.inflight||!this._podeMandar())return;t.dirty=!1,t.caixas=!1;let o={id:e,text:a.text};this._base.has(e)?Object.assign(o,{base:this._base.get(e),antes:this._antes.get(e)}):Object.assign(o,{block:a.block,created:a.created,times:a.times||[],...a.dur?{dur:a.dur}:{}}),await this._manda(e,t,()=>this.api.savePage(o))}async _manda(e,t,a){t.sentText=this._page(e).text,t.inflight++;let o=null,s=null;try{o=await a()}catch(l){s=l}if(t.inflight--,this._saving.get(e)!==t)return;if(t.deleteAfter&&!t.inflight)return this._apagaLa(e,t.deleteAfter,s);if(s&&s.code==="gone")return t.dirty=!0,this._folhaSaiu(e);if(s&&s.code==="changed"&&s.page&&(this._showToast(s.message),o=s.page,s=null),t.inflight)return;if(s&&s.code==="conflict"&&s.page)return this._resolveConflict(e,s.page);if(s){t.dirty=!0,this._guardaAqui(e),s.code!=="disconnected"&&this._showToast(`N\xE3o consegui salvar a folha: ${s.message}`);return}let r=this._page(e),n=r.text===t.sentText?o.text:Us(t.sentText,r.text,o.text);if(n==null)return this._resolveConflict(e,o);if(this._confirma(o),t.sentText=null,this._poeFolha({...o,text:n,times:r.times,block:r.block}),n!==o.text){t.timer||this._queueSave(e,200);return}clearTimeout(t.timer),this._saving.delete(e),this._esqueceAqui(e)}async _tickLine(e,t){let a=this._page(e),o=a?a.text.split(`
`)[t]:null,s=o==null?null:Ee(o);if(!s)return;this._haptic("light"),this._putPage({...a,text:_s(a.text,t)});let r=this._saving.get(e)||{timer:null,inflight:0,dirty:!1};if(!this._podeMandar()||!this._base.has(e)||r.dirty||r.timer||r.inflight&&!r.caixas)return this._queueSave(e,300);r.caixas=!0,this._saving.set(e,r),this._guardaAqui(e),await this._manda(e,r,()=>this.api.checkLine(e,t,o.slice(s.len),!s.done))}_padAberto(e){return!!(this._pad&&this._pad.page===e&&["block","now"].includes(this._view().name))}_ondeEscreve(){let e=this._inkFocado();return e?this._absOf(e,e.selectionStart):null}async _continuaEm(e,t){if(this._pad&&this._pad.block===e.block?this._pad={...this._pad,page:e.id}:await this._openPage(e.block,e.id),t==null)return;this._editing=e.id,this._spread()&&(this._caretAbs=t),await this.updateComplete;let a=this._inkFocado()||this.renderRoot.querySelector(".pad textarea.ink");!a||this._spread()||(a!==this._inkFocado()&&a.focus({preventScroll:!0}),a.setSelectionRange(t,t),this._scrollToCaret(a,t))}_viraNova(e,t,{acao:a,bloco:o}={}){let s=this._block(e.block)||this._blocks().find(l=>this._mine(l))||this._blocks()[0];if(!s){let{name:l="Novo bloco",color:c,paper:p}=o||{};return this.api.saveBlock({name:l,color:c,paper:p}).then(h=>(this._putBlock(h),this._viraNova(e,t))).catch(()=>Qo({...Na(),[e.id]:{block:"",text:e.text,created:e.created}})),null}let r=Date.now(),n={id:Je(),block:s.id,text:e.text,times:[],created:r,updated:r};return this._putPage(n),this._queueSave(n.id,0),this._showToast(t,a===void 0?{label:"Ver",run:()=>this._openPage(n.block,n.id)}:a),n}_resolveConflict(e,t){let a=this._page(e),o=this._padAberto(e),s=o?this._ondeEscreve():null;if(this._larga(e),this._confirma(t),!a.text.trim()||a.text===t.text)return this._poeFolha(t);let r=o?{label:"Ver a outra",run:()=>this._openPage(t.block,e)}:void 0,n=this._viraNova({...a,block:t.block},Ol,{acao:r});this._putPage(t),n&&o&&this._continuaEm(n,s)}async _savePageMeta(e,t){let a=this._page(e);if(!a)return null;let o=Object.fromEntries(Object.keys(t).map(r=>[r,a[r]]));if(this._putPage({...a,...t}),!this._base.has(e)&&!this._podeMandar())return this._queueSave(e),this._page(e);let s=this._saving.get(e);s&&(s.timer||s.dirty)&&await this._flushSave(e);try{let r=await this.api.savePage({id:e,...this._base.has(e)?{}:{block:a.block,text:a.text,created:a.created},...t}),n=this._page(e);return n&&this._isDirty(e)?this._putPage({...r,text:n.text}):n&&(this._confirma(r),this._poeFolha(r)),r}catch(r){let n=this._page(e);return n&&this._putPage({...n,...o}),this._showToast(`N\xE3o consegui salvar: ${r.message}`),null}}_dropPageLocally(e){let t=this._page(e);if(this._larga(e),t&&this._removePage(e),!this._pad||this._pad.page!==e)return;let a=this._pagesOf(this._pad.block),o=t?a.filter(s=>Qt(s,t)<0):a;this._pad={...this._pad,page:o.length?o[o.length-1].id:a.length?a[0].id:"new"}}_deletePage(e,t=!1){let a=this._saving.get(e),o={page:this._page(e),base:this._base.get(e),antes:this._antes.get(e),calada:t},s=this._base.has(e);return s&&!this._online?(t||this._showToast(Ys),!1):(this._dropped.add(e),this._dropPageLocally(e),a&&a.inflight?(a.deleteAfter=o,this._saving.set(e,a)):s&&this._apagaLa(e,o),!0)}async _apagaLa(e,t,a=null){if(this._saving.delete(e),!(a&&t.base==null))try{await this.api.deletePage(e)}catch(o){if(!this._dropped.delete(e))return;this._putPage(t.page),t.base!=null&&this._confirma({id:e,updated:t.base,text:t.antes}),t.page.text!==t.antes&&this._queueSave(e),t.calada||this._showToast(o.code==="disconnected"?Ys:`N\xE3o consegui apagar a folha: ${o.message}`)}}async _desfazApagar(e){let t=this._saving.get(e.id);t&&(t.deleteAfter=null);let a=(this._data.marks||{})[e.id];if(this._dropped.delete(e.id),this._putPage(e),this._queueSave(e.id,0),this._setPad({block:e.block,page:e.id}),!!a&&(await this._flushSave(e.id),this._base.has(e.id)))for(let o of a.lines)this.api.markLine(e.id,a.at,o,!0).catch(()=>{})}_leave(e){if(!e||!e.page||e.page==="new")return;let t=this._page(e.page);t&&(!t.text.trim()&&!(t.times||[]).length?this._deletePage(t.id,!0):this._saving.has(t.id)&&this._flushSave(t.id))}};var La=i=>d`<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${we(ue[i])}</svg>`,Ba=i=>String(i).padStart(2,"0"),Pl=i=>{let e=new Date(i);return`${Ba(e.getDate())}/${Ba(e.getMonth()+1)}/${e.getFullYear()}, ${Ba(e.getHours())}:${Ba(e.getMinutes())}`},Xs=i=>class extends i{_dadosMudou(e){!e&&!this._dados||(this._dados=e,this.requestUpdate())}_dadosNaoAbriu(){return!!(this._dados&&this._dados.nao_abriu)}_dadosFaixa(){let e=this._dados||{},t=e.nao_abriu?"O que voc\xEA mudar agora n\xE3o fica guardado: os dados n\xE3o abriram.":e.falha==="cheio"?"O disco do Home Assistant est\xE1 cheio: o que voc\xEA mudar agora n\xE3o fica guardado. Apague backups antigos em Configura\xE7\xF5es \u203A Sistema \u203A Backups.":e.falha?"N\xE3o consegui guardar o que mudou. Tento de novo sozinho.":"";return t?d`<div class="offline" role="alert">${La("triangle-alert")}<span>${t}</span></div>`:v}_dadosCard(e=!1){let t=this._dados||{},a=o=>this._secHead("triangle-alert","Os dados n\xE3o abriram",o);return t.nao_abriu?d`<div class="panel dados-aviso">
          ${a(`N\xE3o consegui abrir os dados guardados. Nada foi apagado. Restaure um backup ou importe um arquivo.${e?" At\xE9 l\xE1, o Exportar e o Criar backup ficam desligados, para n\xE3o guardar uma casa vazia.":""}`)}
          ${e?v:d`<div class="btn-row sec-actions"><button class="btn outline sm" @click=${()=>this._openBackups()}>${La("archive-restore")}Ver backups</button></div>`}
        </div>`:!t.voltou||e?v:d`<div class="panel dados-aviso">
        ${a(`O arquivo dos dados estragou. Voltei \xE0 vers\xE3o de ${Pl(t.voltou)}. O que mudou depois dela se perdeu.`)}
        <div class="btn-row sec-actions two">
          <button class="btn outline sm" @click=${()=>this._dadosEntendi()}>${La("check")}Entendi</button>
          <button class="btn outline sm" @click=${()=>this._openVersions()}>${La("archive-restore")}Ver versões</button>
        </div>
      </div>`}_dadosEntendido(){return this.api.dadosEntendi()}async _dadosEntendi(){try{await this._dadosEntendido()}catch(e){this._showToast(e.message)}}},Zs=`
  .dados-aviso .mais-ic { background: var(--rv-late-soft); color: var(--rv-late); }
  .dados-aviso .sec-actions { display: grid; grid-template-columns: 1fr; gap: 8px; }
  .dados-aviso .sec-actions.two { grid-template-columns: 1fr 1fr; }
  .dados-aviso .sec-actions .btn { width: 100%; min-width: 0; min-height: 50px; padding: 0 10px; font-size: 15px; justify-content: center; }
  @media (min-width: 1000px) {
    .dados-aviso .sec-actions { grid-template-columns: 280px; justify-content: end; }
    .dados-aviso .sec-actions.two { grid-template-columns: 280px 280px; }
    .cfg-pares .dados-aviso { grid-column: 1 / -1; } /* na aba Dados, a largura toda: \xE9 sobre os cart\xF5es de baixo */
  }
`;var Rl=":scope > .flabel, :scope > .flabel-row > .flabel";var Va=i=>(i||"").replace(/\s+/g," ").trim(),Dl="small, .pick-sub, .sub, .imp-sub, .badge, .count",Ha=i=>Va([...i.childNodes].filter(e=>e.nodeType===3||e.nodeType===1&&!e.matches(Dl)).map(e=>e.textContent).join(" "));function zl(i){let e=n=>n.closest(".field")===i&&!n.closest(".flabel, .flabel-row, [data-do-outro]"),t=[...i.querySelectorAll(".eq-sel .eq-tx > b")].filter(e).map(Ha).filter(Boolean);if(t.length)return t.length===1?t[0]:i.getAttribute("data-varios")||"V\xE1rios equipamentos";let a=[...i.querySelectorAll("input[type='checkbox']")].filter(n=>e(n)&&n.checked).map(n=>n.getAttribute("aria-label")||Ha(n.closest(".row, li, label")||n)),o=[...i.querySelectorAll(".on, .sel, [aria-pressed='true'], [aria-checked='true'], [aria-selected='true']")].filter(n=>e(n)&&n.matches("button, [role='radio'], [role='checkbox'], [role='option'], .pick, .pk, .chip, .swatch, .sw")).map(n=>n.getAttribute("data-valor")||Ha(n)||n.getAttribute("title")||n.getAttribute("aria-label")||"").concat([...i.querySelectorAll(".time-chip")].filter(e).map(Ha)).concat(a).filter(Boolean);if(o.length)return[...new Set(o)].join(", ");let s=[...i.querySelectorAll("textarea, input:not([type='checkbox']):not([type='radio']):not([type='file']):not([type='hidden']):not([type='range']), select")].filter(e).map(n=>n.tagName==="SELECT"?(n.selectedOptions[0]||{}).textContent:(n.value||"").split(`
`)[0]).map(Va).filter(Boolean);return s.length?s.join(" "):[...i.querySelectorAll(".pickf .pf-v")].filter(e).map(n=>Va(n.textContent)).filter(n=>n&&!/^--/.test(n)).join(" at\xE9 ")||i.getAttribute("data-vazio")||""}var Fl=/^(notas?|observaç|lista|cor\b|fotos?|descriç|data|hora|dose|frequência|zona|duraç|pessoa|repetiç|categoria|opç)/i;function Il(i){let e=Va(i);return/^categoria/i.test(e)?"Sem categoria":/^quem\b/i.test(e)?"Ningu\xE9m":Fl.test(e)?"Nenhuma":"Nenhum"}function ti(i){if(!(!i||!i.querySelectorAll))for(let e of i.querySelectorAll(".sheet .field.dobravel")){let t=e.querySelector(Rl);if(!t)continue;let a=t.querySelector(".fl-val")?"":zl(e)||Il(t.textContent),o=a.length>160?a.slice(0,159)+"\u2026":a;o?t.getAttribute("data-val")!==o&&t.setAttribute("data-val",o):t.hasAttribute("data-val")&&t.removeAttribute("data-val")}}var Gs="./fonts/barlow-400.woff2";var Qs="./fonts/barlow-500.woff2";var er="./fonts/barlow-600.woff2";var tr="./fonts/barlow-condensed-500.woff2";var ar="./fonts/barlow-condensed-600.woff2";var or="./fonts/barlow-condensed-700.woff2";var ir="./fonts/caveat-var.woff2";var sr='system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',rr=`"MM Barlow", ${sr}`,nr=`"MM Barlow Condensed", ${sr}`,lr='"MM Caveat", "Segoe Print", "Bradley Hand", cursive';function cr(){if(document.getElementById("memoria-fonts"))return;let i=(t,a,o)=>`@font-face{font-family:"${t}";src:url(${JSON.stringify(a)}) format("woff2");font-weight:${o};font-style:normal;font-display:swap}`,e=document.createElement("style");e.id="memoria-fonts",e.textContent=[i("MM Barlow",Gs,400),i("MM Barlow",Qs,500),i("MM Barlow",er,"600 900"),i("MM Barlow Condensed",tr,500),i("MM Barlow Condensed",ar,600),i("MM Barlow Condensed",or,"700 900"),i("MM Caveat",ir,"400 700")].join(`
`),document.head.appendChild(e)}var dr=pt`
  :host {
    --rv-body: ${ke(rr)};
    --rv-display: ${ke(nr)};
    --mm-hand: ${ke(lr)};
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
    --rv-late-ink: #b42318; /* 1.119.0: o vermelho como letra sobre o fundo vermelho claro (o de encher dava 4,0) */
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
    --rv-late-ink: #ff6b5e;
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
    color: var(--rv-late-ink);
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
    color: var(--rv-late-ink);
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
  /* 1.119.0: cada grupo do Filtros tem o título dele (o .field das janelas): 8 px até os botões, 18 px até o seguinte */
  .alto-lista > .filtros > .field > .chip-row {
    margin: 0;
    padding: 0;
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
    /* 1.119.0: com cinco, a última fica com a linha toda, sem vão */
    .seg.agrupar-seg[style*="--n:5"] > :last-child {
      grid-column: 1 / -1;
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
  /* 1.119.0: em Capas, os grupos de poucas capas ficam lado a lado, em duas colunas (três numa tela larga), em vez de um cartão
     da largura toda para uma capa só; o que sobra sozinho fica com a linha. A ordem é a de sempre, e a capa tem até 165 px,
     como nos grupos grandes */
  @media (min-width: 1100px) {
    :host(:not([full])) .shelf-grps {
      display: flex;
      flex-wrap: wrap;
      align-items: flex-start;
      gap: 18px;
      margin-bottom: 18px;
    }
    :host(:not([full])) .shelf-grps > .shelf-grp {
      flex: 1 1 100%;
      min-width: 0;
      margin: 0;
    }
    :host(:not([full])) .shelf-grps .shelf {
      grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
    }
    :host(:not([full])) .shelf-grps > .shelf-grp:is([data-capas="1"], [data-capas="2"]) {
      flex-basis: calc(50% - 9px);
    }
    :host(:not([full])) .shelf-grps > .shelf-grp[data-capas] .shelf {
      grid-template-columns: repeat(2, minmax(0, 165px));
    }
    :host(:not([full])) .shelf-grps > .shelf-grp[data-capas="3"] .shelf {
      grid-template-columns: repeat(3, minmax(0, 165px));
    }
  }
  /* daqui em diante cabem três capas em metade da tela; de 1880 px, em um terço dela. As mesmas três colunas em todos os grupos
     pequenos, para as capas de uma linha saírem iguais */
  @media (min-width: 1360px) {
    :host(:not([full])) .shelf-grps > .shelf-grp[data-capas] {
      flex-basis: calc(50% - 9px);
    }
    :host(:not([full])) .shelf-grps > .shelf-grp[data-capas] .shelf {
      grid-template-columns: repeat(3, minmax(0, 165px));
    }
  }
  @media (min-width: 1880px) {
    :host(:not([full])) .shelf-grps > .shelf-grp[data-capas] {
      flex-basis: calc(100% / 3 - 13px);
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
    position: relative;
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
    color: var(--rv-late-ink);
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
  /* Dados: one line per file, what it is and its button; every button the same width (as in the GerencIA: no line between
     the options of a card) */
  .opts {
    list-style: none;
    margin: 0 0 4px;
    padding: 0;
  }
  .opts > li {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 10px 14px;
    padding: 10px 0;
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
     as many of at least 170 px as fit; a long name goes to a second line, and a long word is left to the semcorte.js
     (1.119.0: ela quebrava no meio, «Trabal/ho», antes de a letra diminuir) */
  .chip-row.who-filter,
  .chip-row.cat-filter {
    display: block;
    container: escolhas / inline-size;
  }
  /* 1.86.1 (o dono: "deixar os botões atendendo a largura da tela, igual nos outros botoões ali"): a grade estica até a
     borda, sem vão no fim da linha, como o Agrupar por. 1.85.0 (o dono: "organizar melhor essas sub opções igual dos outros
     apps"): no celular, duas por linha, com o nome inteiro («Sem categoria» e «Todos» cortavam em três colunas). 1.119.0: as
     colunas de cada largura e a linha que sobra vêm do ESCOLHAS_CSS (util.js), como nas janelas */
  .chip-track {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 8px;
    width: 100%;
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
  /* 1.119.0: sobre o fundo da linha marcada, o cinza do que vem embaixo do nome ficava fraco (4,35) */
  .block-row.selr.on .hint {
    color: var(--rv-text-2);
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
  /* 1.119.0 (o PADROES.md, «Escolhas em botões», sem vão no fim): quantas colunas cabem na largura do campo, e a linha que sobra
     dividida entre as escolhas dela (o emColunas, util.js). Sem as @container, valem as regras de cima. A fileira que o
     semcorte.js põe numa linha só tem as colunas dele */
  .field:has(> .chip-row.grid) {
    container: escolhas / inline-size;
  }
  ${ke(Es)}
  .chip-row.grid.sc-linha > .pick,
  .chip-track.sc-linha > .pick {
    grid-column: auto !important;
  }
  /* Blocos: whose the block is, on its sticker */
  .cover .sticker .owner {
    display: block;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  /* os botões embaixo de uma tela vazia: do mesmo tamanho e na largura do cartão, também em 320 px (passavam 8 px da borda; o
     nome que não cabe numa linha vai para duas, o semcorte.js) */
  .page > .sheet-actions .btn {
    flex: 1 1 0;
    min-width: 0;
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
    margin: 0 0 18px;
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
`,pr=pt`
  /* ---------- timeline of the day ---------- */
  .tline {
    display: flex;
    gap: 4px;
    overflow-x: auto;
    margin: 0 -18px 18px; /* o PADROES.md, «Espaçamentos»: 18 px entre um bloco e o seguinte */
    padding: 0 18px;
    scrollbar-width: none;
  }
  /* a linha que rola corta o que passa dela: o foco, por dentro do cartão */
  .tchip:focus-visible {
    outline-offset: -4px;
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
    margin: 0 0 18px;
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
    gap: 18px;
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
  /* 1.119.0: a linha vermelha antes do texto, que aqui começa a 20 px (passava por cima da primeira letra de cada linha) */
  .pad.roll .leaf.pautado::before {
    left: 12px;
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
    position: relative;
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
  /* 1.119.0: os códigos quase somem, para a frase se ler como na folha; os da parte em que o cursor está (o _codigos) aparecem, na
     cor de texto secundário do papel. O lugar deles fica: as letras do espelho são as do editor, uma por cima da outra */
  .ink-mirror .mk {
    opacity: 0.12;
  }
  .ink-mirror .mk[data-no] {
    opacity: 1;
    color: var(--ink-soft);
    -webkit-text-stroke: 0;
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
    /* 1.119.0: as setas no mesmo lugar, com 42 px para o dedo: a de voltar vai até o começo do texto; a de seguir, até a
       borda da tela, por fora da folha */
    .edge.prev {
      width: 42px;
      padding-right: 10px;
    }
    .edge.next {
      right: -18px;
      width: 42px;
      padding-right: 18px;
    }
    .leaf .edge.next::after {
      right: 18px;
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
    min-height: 0; /* 1.119.0: sempre do mesmo tamanho: um nome comprido esticava a capa, e ela encostava na do lado */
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
  /* 1.119.0: quem cede é a letra do nome (o _fitCapas: 25, 22, 20 px; para uma palavra que nem assim cabe, até 14); depois de três
     linhas, «…». Os 3 px dos lados e os 2 de baixo são das pernas das letras, que o corte comia */
  .cover .sticker b {
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
    margin: 0 -3px -2px;
    padding: 0 3px 2px;
    font-family: var(--mm-hand);
    font-size: 25px;
    font-weight: 700;
    line-height: 1.05;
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
    white-space: nowrap;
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
    grid-template-columns: minmax(0, 1fr);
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
  /* 1.119.0: 44 × 44 para o dedo, sem mudar o desenho (a área passa da borda do botão): o lápis, o × de um horário, a caixa de
     marcar (na altura da linha) e o Abrir tudo das janelas */
  .lapis::after,
  .time-chip button::after,
  .chk::after,
  .sheet-head > .dobrar-tudo.dt-cab::after {
    content: "";
    position: absolute;
    inset: -7px;
  }
  .lapis.na-linha::after {
    inset: -3px;
  }
  .time-chip button::after {
    inset: -9px;
  }
  .chk::after {
    inset: -7px -13px;
  }
  .sheet-head > .dobrar-tudo.dt-cab::after {
    inset: -2px -11px;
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
    color: var(--rv-muted);
    margin-top: 4px;
  }

  /* paper choice previews */
  /* 1.119.0: do mesmo tamanho e com até 120 px (no computador eram quadros de 224), a partir da esquerda, como as cores */
  .papers {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 120px));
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
  /* 1.119.0: «Quadriculado» passava do papel dele */
  @media (max-width: 360px) {
    .papers {
      gap: 4px;
    }
    .paper-opt {
      font-size: 12px;
    }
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
  /* the times and Escolher horário, as in the other apps (1.23.0). 1.119.0: três por linha, na mesma grade de Manhã, Tarde e
     Noite (50 px, 8 px de vão); os da linha que sobra dividem a linha, e o Horário exato sozinho fica com ela toda. O campo de
     digitar o horário vai numa linha só dele */
  .time-list {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }
  .time-list > * {
    flex: 1 1 calc((100% - 17px) / 3);
    min-width: 0;
  }
  .time-list > .add-time-wrap:has(> .tp-digitar) {
    flex-basis: 100%;
  }
  .time-list .add-time {
    justify-content: center;
    width: 100%;
    padding: 6px 8px;
  }
  .time-list .add-time > span {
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
    position: relative;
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
    display: flex;
  }
  .tp-box {
    display: none;
    font-family: var(--rv-body); /* 1.119.0: a janela (selectsheet.js) copia a letra da caixa: saía em Arial */
  }
  /* 1.50.0: Digitar o horário, no lugar do + Horário */
  .tp-digitar {
    flex: 1;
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
    display: block;
    width: 100%;
    min-height: 220px;
    margin-bottom: 18px;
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
  /* 1.119.0: as escolhas no Filtros de Blocos, cada uma com o título; o Baixar PDF na linha delas, do mesmo tamanho (no
     celular, embaixo), e com o Filtros fechado, na linha toda */
  .rep-tools {
    display: grid;
    grid-template-columns: repeat(var(--n, 2), minmax(0, 1fr));
    align-items: end;
    gap: 0 10px;
  }
  .panel.rep-tools {
    margin: 0;
  }
  .rep-tools > .filters-label {
    grid-column: 1 / -1;
  }
  .rep-tools > .filtros {
    grid-column: 1 / -2;
    display: grid;
    grid-auto-flow: column;
    grid-auto-columns: minmax(0, 1fr);
    gap: 18px 10px;
  }
  .rep-tools > .filtros > .field {
    margin: 0;
  }
  .rep-tools > .btn {
    margin: 4px 0 8px;
  }
  .rep-tools > .filters-label[aria-expanded="false"] ~ .btn {
    grid-column: 1 / -1;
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
    .rep-tools > .filtros {
      grid-column: auto;
      grid-auto-flow: row;
      margin-bottom: 14px;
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
  
`;var hr="https://github.com/diegozapella63",Wl=[["CronologIA","cronologia-ha","calendar-days","Agenda da fam\xEDlia, rem\xE9dios, rotinas e placar."],["ResolvIA","resolvia-ha","list-checks","Listas de tarefas com prazos, pontos e repeti\xE7\xE3o."],["GerencIA","gerencia-ha","wallet","Finan\xE7as da casa: caixa, cart\xF5es e investimentos."],["InventarIA","inventario-ha","package","Invent\xE1rio da casa: c\xF4modos, itens e valores."],["EconomIA","economia-ha","receipt","Lista de compras com o melhor pre\xE7o perto de casa."],["MemorIA","memoria-ha","book-open","Cadernos de anota\xE7\xE3o que abrem na hora certa."],["OdisseIA","odisseia","clapperboard","Filmes, s\xE9ries, jogos e livros da casa."],["CorrerIA","correria-ha","message-circle","Pergunte e pe\xE7a a qualquer app, na Conversa ou no WhatsApp."]],Ct=i=>d`<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${we(ue[i]||ue.info)}</svg>`,Yl=i=>d`<span class="ab-wm">${i.slice(0,-2)}<span>${i.slice(-2)}</span></span>`,ur=(i,e,t)=>d`<a class=${t} href=${i} target="_blank" rel="noopener">${e}</a>`;function mr({app:i,version:e}){return d`<div class="about">
    <div class="about-hero">
      <span class="ab-mark" aria-hidden="true">${Ct("zap")}</span>
      <h2 class="ab-name">Correr<span>IA</span> Code</h2>
      <p class="ab-what">desenvolvimento de softwares</p>
      <p class="ab-tag">Feito na correria, rodado pela IA.</p>
    </div>

    <div class="panel about-why">
      <div class="mais-head"><span class="mais-ic" aria-hidden="true">${Ct("hourglass")}</span><h2>Por que CorrerIA?</h2></div>
      <p>Porque eu sou um programador sem tempo: vivo na correria. Então eu uso a IA para rodar tudo isso aqui. Ela escreve, testa e publica; eu dou as ideias e reclamo dos botões tortos.</p>
    </div>

    <div class="panel">
      <div class="mais-head"><span class="mais-ic" aria-hidden="true">${Ct("layers")}</span><h2>Os apps</h2></div>
      <ul class="about-apps" aria-label="Os apps">
        ${Wl.map(([t,a,o,s])=>d`<li>
            ${ur(`${hr}/${a}`,d`<span class="mais-ic" aria-hidden="true">${Ct(o)}</span>
                <span class="mb"><b class="ab-app">${Yl(t)}${t===i?d`<em class="ab-here">Este app · v${e}</em>`:""}</b><span>${s}</span></span>
                ${Ct("external-link")}`,`ab-row${t===i?" here":""}`)}
          </li>`)}
      </ul>
    </div>

    ${ur(hr,d`${Ct("external-link")}Meu GitHub`,"btn primary ab-github")}
  </div>`}var fr=pt`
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
`;var ai="M8 0h20a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8L0 13V7z",Jl="M9.7 10a2.7 2.7 0 1 0-5.4 0a2.7 2.7 0 1 0 5.4 0z";function gr(i,e=new Date){let t=i.filter(o=>o.id!=="grafite"),a=Math.floor(Date.UTC(e.getFullYear(),e.getMonth(),e.getDate())/864e5);return t[(a%t.length+t.length)%t.length]}function br({theme:i,onTheme:e,icon:t}){return d`<div class="seg themes" role="radiogroup" aria-label="Tema">
    ${[["auto","Sistema","smartphone"],["light","Claro","sun"],["dark","Escuro","moon"]].map(([a,o,s])=>d`<button type="button" class=${i===a?"on":""} role="radio" aria-checked=${i===a?"true":"false"} @click=${()=>e(a)}>${t(s)}<span>${o}</span></button>`)}
  </div>`}function Ua({palette:i,value:e,onPick:t,rotulo:a="Cor do app"}){return d`<div class="tag-swatches" role="radiogroup" aria-label=${a}>
    ${i.map(o=>d`<button type="button" class="tsw ${e===o.id?"on":""}" role="radio" aria-checked=${e===o.id?"true":"false"} style="--a:${o.fill}" @click=${()=>t(o.id)}>
        <svg viewBox="-5 -5 40 30" aria-hidden="true"><path class="sw-ring" d=${ai}></path><path class="sw-gap" d=${ai}></path><path class="sw-fill" d=${ai+Jl}></path><path class="sw-check" d="m14.6 10.3 3.2 3.2 6.5-6.9"></path></svg>
        <span>${o.label}</span>
      </button>`)}
  </div>`}var vr=`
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
`;var Kl="(min-width: 1000px)";function xr(i,e=""){if(!i.touches||i.touches.length!==1||window.matchMedia&&window.matchMedia(Kl).matches)return null;let t=i.touches[0];if(t.clientX<24||t.clientX>window.innerWidth-24)return null;let a=`input, textarea, select, [contenteditable], .grip, [data-noswipe]${e?`, ${e}`:""}`;for(let o of i.composedPath()){if(o===i.currentTarget)break;if(!(o instanceof Element))continue;if(o.matches(a))return null;let s=getComputedStyle(o);if((s.overflowX==="auto"||s.overflowX==="scroll")&&o.scrollWidth>o.clientWidth+2)return null}return{x:t.clientX,y:t.clientY,at:Date.now()}}function _r(i,e){if(!e||!i.changedTouches||!i.changedTouches.length)return 0;let t=i.changedTouches[0],a=t.clientX-e.x,o=t.clientY-e.y;return Math.abs(a)<70||Math.abs(a)<Math.abs(o)*2||Date.now()-e.at>800?0:a<0?1:-1}async function oi(i,e,t){for(let o=0;o<30&&i._view().name!==e;o++)await new Promise(s=>setTimeout(s,16));await i.updateComplete;let a=i.renderRoot.querySelector("main > .page, main > section");!a||!a.animate||window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches||a.animate([{opacity:0,transform:`translateX(${t>0?40:-40}px)`},{opacity:1,transform:"none"}],{duration:280,easing:"cubic-bezier(0.2, 0.8, 0.2, 1)"})}var ve={quick:!1,editing:null,menu:!1,fonte:""},Wa=()=>Object.assign(ve,{quick:!1,editing:null,menu:!1}),kr=()=>!!(ve.quick||ve.editing||ve.menu),wr=()=>typeof matchMedia=="function"&&matchMedia("(hover: none) and (pointer: coarse)").matches,mt=6;function $r(i){let e=Array.from(i&&i.clipboardData&&i.clipboardData.files||[]).filter(t=>/^image\//.test(t.type)||t.type==="application/pdf");return e.length?(i.preventDefault(),ve.fonte||(ve.fonte="arquivo"),e):null}async function Ya(i,e=[]){let t=e.slice(),a=s=>new Promise((r,n)=>{let l=new FileReader;l.onload=()=>r(String(l.result).split(",")[1]||""),l.onerror=()=>n(l.error),l.readAsDataURL(s)}),o=[];for(let s of Array.from(i||[])){let r=s.type==="application/pdf"||/\.pdf$/i.test(s.name||"");if(!r&&s.type&&!/^image\//.test(s.type)){o.push("Escolha uma foto ou um PDF.");continue}if(t.length>=mt){o.push(`At\xE9 ${mt} arquivos por mensagem.`);break}if(r){if(s.size>15*1024*1024){o.push("Arquivo grande demais (at\xE9 15 MB).");continue}t.push({nome:s.name||"arquivo.pdf",pdf:!0,mime:"application/pdf",data:await a(s),url:""});continue}try{let n=await createImageBitmap(s,{imageOrientation:"from-image"}),l=Math.min(1,1600/Math.max(n.width,n.height)),c=document.createElement("canvas");c.width=Math.max(1,Math.round(n.width*l)),c.height=Math.max(1,Math.round(n.height*l));let p=c.getContext("2d");p.fillStyle="#fff",p.fillRect(0,0,c.width,c.height),p.drawImage(n,0,0,c.width,c.height),n.close&&n.close();let h=await new Promise(u=>c.toBlob(u,"image/jpeg",.86));t.push({nome:s.name||`Foto ${t.length+1}.jpg`,pdf:!1,mime:"image/jpeg",data:await a(h),url:URL.createObjectURL(h)})}catch{o.push("N\xE3o consegui abrir essa foto. Use JPG ou PNG.")}}return{files:t,error:o[0]||""}}function Xl(i,e=[]){try{let t=JSON.parse(localStorage.getItem(`${i}-perguntas`)||"null");if(Array.isArray(t))return t.filter(a=>typeof a=="string"&&a.trim())}catch{}return e}function yr(i,e){try{e==null?localStorage.removeItem(`${i}-perguntas`):localStorage.setItem(`${i}-perguntas`,JSON.stringify(e))}catch{}}function Ar(i){try{let e=JSON.parse(localStorage.getItem(`${i}-perguntas-fechadas`)||"[]");return new Set(Array.isArray(e)?e:[])}catch{return new Set}}function Zl(i,e){let t=Ar(i);t.has(e)?t.delete(e):t.add(e);try{localStorage.setItem(`${i}-perguntas-fechadas`,JSON.stringify([...t]))}catch{}}function Sr({lit:i,icon:e,app:t="",messages:a=[],draft:o="",busy:s=!1,error:r="",voice:n=null,examples:l=[],models:c=[],files:p=[],onDraft:h,onSend:u,onMic:g,onMicCancel:x,onAction:_,onAll:$,onClear:w,onClose:T,onAttach:j=null,onFileRemove:q=()=>{},onRedraw:N=()=>{}}){let{html:L,nothing:K}=i,Z=()=>{let H=(o||"").trim();(H||p.length)&&!s&&u(H)},F=t?Xl(t,l):l,k=H=>(Object.assign(ve,H),N()),P=H=>{k({quick:!1}),u(H)},I=()=>{let H=ve.editing;if(H){let B=S=>{let z=(H.draft||"").trim(),D=S&&S.closest(".chat-ed-new")&&S.closest(".chat-ed-new").querySelector("input");D&&(D.value=""),z&&k({editing:{list:[...H.list,z],draft:""}})},b=Ar(t),A=(S,z,D,Y="")=>L`<button type="button" class="chat-ed-h chat-ed-dobra ${Y}" data-dobra=${S} aria-expanded=${b.has(S)?"false":"true"} @click=${()=>(Zl(t,S),k({}))}>${e(z)}<span>${D}</span><span class="chat-ed-seta">${e("chevron-down")}</span></button>`;return L`<div class="chat-ed">
        ${A("prontas","pencil",`Perguntas prontas (${H.list.length})`)}
        ${b.has("prontas")?K:L`${H.list.map((S,z)=>L`<div class="chat-ed-row">
            <textarea class="chat-ed-txt" rows=${Math.min(4,Math.max(1,Math.ceil(S.length/32)))} maxlength="120" data-size="off" enterkeyhint="done" aria-label=${`Mudar \u201C${S}\u201D`} .value=${S}
              @input=${D=>H.list[z]=D.target.value} @keydown=${D=>{D.key==="Enter"&&!D.isComposing&&D.keyCode!==229&&(D.preventDefault(),D.target.blur())}}></textarea>
            <button type="button" class="icon-btn" aria-label=${`Tirar \u201C${S}\u201D`} @click=${()=>k({editing:{...H,list:H.list.filter((D,Y)=>Y!==z)}})}>${e("x")}</button></div>`)}
        <div class="chat-ed-new">
          <input type="text" maxlength="120" .value=${H.draft||""} placeholder="Nova pergunta" aria-label="Nova pergunta" enterkeyhint="done"
            @input=${S=>H.draft=S.target.value} @keydown=${S=>{S.key==="Enter"&&!S.isComposing&&S.keyCode!==229&&(S.preventDefault(),B(S.target))}} />
          <button type="button" class="btn nova sm" @click=${S=>B(S.currentTarget)}>${e("plus")}Adicionar</button>
        </div>`}
        ${(S=>S.length?L`${A("mais","sparkles",`Mais perguntas (${S.length})`,"chat-ed-mais")}
          ${b.has("mais")?K:S.map(z=>L`<button type="button" class="chat-ed-row chat-ed-modelo" aria-label=${`P\xF4r \u201C${z}\u201D`} @click=${()=>k({editing:{...H,list:[...H.list,z]}})}><span>${z}</span><span class="chat-ed-mais-ic">${e("plus")}</span></button>`)}`:K)(c.filter((S,z)=>c.indexOf(S)===z&&!H.list.includes(S)))}
        <div class="chat-ed-acts">
          <button type="button" class="btn outline sm" @click=${()=>(yr(t,null),k({editing:{list:l.slice(),draft:""}}))}>${e("rotate-ccw")}Padrão</button>
          <button type="button" class="btn primary sm" @click=${()=>{let S=H.list.map(z=>String(z||"").trim()).filter(Boolean).concat((H.draft||"").trim()?[(H.draft||"").trim()]:[]);yr(t,S.join(`
`)===l.join(`
`)?null:S),k({editing:null})}}>${e("check")}Pronto</button>
        </div>
      </div>`}return L`<div class="chat-ex">${F.map(B=>L`<button type="button" class="pick" @click=${()=>P(B)}>${e("sparkles")}<span>${B}</span></button>`)}</div>
      ${t?L`<button type="button" class="text-btn chat-ed-open" @click=${()=>k({editing:{list:F.slice(),draft:""}})}>${e("pencil")}Editar perguntas</button>`:K}`},W=(H,B,b,A)=>L`<div class="chat-act ${b.state||"todo"}">
    <span class="chat-act-ic">${e(b.state==="done"?"check":b.state==="failed"?"circle-alert":b.icon||"sparkles")}</span>
    <span class="chat-act-tx">${b.label}${b.note?L`<small>${b.note}</small>`:K}</span>
    ${b.state==="done"?L`<span class="chat-act-ok">Feito</span>`:b.state==="doing"?L`<span class="chat-act-ok">…</span>`:L`<button type="button" class="btn primary sm" @click=${()=>_(B,A)}>${e(b.state==="failed"?"rotate-ccw":"check")}${b.state==="failed"?"Tentar de novo":"Fazer"}</button>`}
  </div>`,C=(H,B)=>{let b=(H.actions||[]).filter(S=>S.state!=="done"&&S.state!=="doing").length,A=H.role==="user"&&Array.isArray(H.anexos)?H.anexos:[];return L`<div class="chat-msg ${H.role==="user"?"me":"ia"}">
      ${H.text||A.length?L`<div class="chat-bubble">${A.map(S=>L`<span class="chat-arq">${e("paperclip")}${S}</span>`)}${H.text||""}</div>`:K}
      ${(H.actions||[]).length?L`<div class="chat-acts">
            ${H.actions.map((S,z)=>W(H,B,S,z))}
            ${b>1?L`<button type="button" class="btn outline sm chat-all" @click=${()=>$(B)}>${e("check")}Fazer todas (${b})</button>`:K}
          </div>`:K}
    </div>`},y=n&&n.on,U=!!j&&!y,ae=U&&ve.menu,ie=H=>(k({menu:!1,fonte:H}),j(H)),ne=!!(n&&n.ready)&&(y||!(o||"").trim()&&!p.length),ee=!!(n&&n.ready)&&!y&&p.length>0&&!(o||"").trim();return L`<div class="chat">
    <div class="chat-head">
      <h3 class="chat-title">${e("message-circle")}Conversa</h3>
      ${a.length?L`<button type="button" class="text-btn chat-nova" aria-label="Nova conversa" @click=${()=>w()}>${e("plus")}<span>Nova conversa</span></button>`:K}
      <button type="button" class="icon-btn" tabindex="-1" aria-label="Fechar" @click=${()=>T()}>${e("x")}</button>
    </div>
    <div class="chat-log">
      ${a.length?a.map(C):F.length||t?L`<div class="chat-empty">${I()}</div>`:K}
      ${s?L`<div class="chat-msg ia"><div class="chat-bubble typing"><i></i><i></i><i></i></div></div>`:K}
      ${r?L`<div class="chat-error">${e("circle-alert")}<span>${r}</span></div>`:K}
    </div>
    ${a.length&&(ve.quick||ve.editing)?L`<div class="chat-quick">${I()}</div>`:K}
    ${ae?L`<div class="chat-menu" role="menu">
          <button type="button" class="chat-op" role="menuitem" @click=${()=>ie("camera")}>${e("camera")}Tirar foto</button>
          <button type="button" class="chat-op" role="menuitem" @click=${()=>ie("fotos")}>${e("images")}Escolher fotos</button>
          <button type="button" class="chat-op" role="menuitem" @click=${()=>ie("arquivo")}>${e("file-text")}Escolher arquivo</button>
        </div>`:K}
    ${p.length?L`<div class="chat-files">${p.map((H,B)=>L`<div class="chat-file">${H.pdf?L`<span class="chat-pdf">${e("file-text")}</span>`:L`<img src=${H.url} alt="" width="36" height="36" decoding="async" />`}<span class="chat-file-n">${H.nome}</span><button type="button" class="icon-btn" aria-label=${`Tirar ${H.nome}`} @click=${()=>q(B)}>${e("x")}</button></div>`)}${U&&p.length<mt?L`<button type="button" class="chat-mais" @click=${()=>j(ve.fonte||"fotos")}>${e("plus")}<span>Adicionar mais</span></button>`:K}</div>`:K}
    <form class="chat-input" @submit=${H=>(H.preventDefault(),Z())}>
      ${U?L`<button type="button" class="icon-btn chat-clip ${ae?"on":""}" aria-label="Anexar" title="Anexar" aria-expanded=${ae?"true":"false"} ?disabled=${s} @click=${()=>k({menu:!ve.menu,quick:!1,editing:null})}>${e("paperclip")}<span class="cb-n">Anexar</span></button>`:K}
      ${y&&x?L`<button type="button" class="icon-btn chat-cancel" aria-label="Cancelar: não enviar o que falei" title="Cancelar" @click=${()=>x()}>${e("x")}<span class="cb-n">Cancelar</span></button>`:K}
      <textarea rows="1" data-size="off" .value=${o} placeholder=${y?"Ouvindo\u2026":"Pergunte o que quiser"} aria-label="Mensagem para a IA" ?disabled=${y}
        enterkeyhint=${wr()?"enter":"send"}
        @input=${H=>h(H.target.value)}
        @keydown=${H=>{H.key==="Enter"&&!H.shiftKey&&!H.isComposing&&H.keyCode!==229&&!wr()&&(H.preventDefault(),Z())}}></textarea>
      ${a.length&&(F.length||t)&&!y&&!p.length?L`<button type="button" class="icon-btn chat-qbtn ${ve.quick||ve.editing?"on":""}" aria-label="Perguntas prontas" aria-expanded=${ve.quick||ve.editing?"true":"false"} title="Perguntas prontas" @click=${()=>k({quick:!(ve.quick||ve.editing),editing:null,menu:!1})}>${e("sparkles")}<span class="cb-n">Perguntas prontas</span></button>`:K}
      ${ee?L`<button type="button" class="icon-btn chat-mic chat-falar2" aria-label="Falar: junto com os arquivos" title="Falar" ?disabled=${s||n.starting} @click=${()=>g()}>${e("mic")}<span class="cb-n">Falar</span></button>`:K}
      ${ne?L`<button type="button" class="icon-btn chat-mic ${y?"on":""}" aria-label=${y?"Pronto: enviar o que falei":"Falar"} ?disabled=${s||n.starting} @click=${()=>g()}>${e(y?"check":"mic")}<span class="cb-n">${y?"Pronto":"Falar"}</span></button>`:L`<button type="submit" class="icon-btn chat-send" aria-label="Enviar" ?disabled=${s||y||!((o||"").trim()||p.length)}>${e("send")}<span class="cb-n">Enviar</span></button>`}
    </form>
  </div>`}var Mr=`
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
`;var Cr=["dom","seg","ter","qua","qui","sex","s\xE1b"],Gl={mensagem:"Mensagens",fotos:"Fotos",sugestao:"Sugest\xF5es",conversa:"Conversa por chat",anexo:"Anexos",arquivo:"Arquivos pelo CorrerIA"},Er={erro:"erro",cota:"recusado pelo limite",formato:"resposta fora do formato"},it=i=>String(i).padStart(2,"0"),si=i=>`${i.getFullYear()}-${it(i.getMonth()+1)}-${it(i.getDate())}`,Ja=i=>{let[e,t,a]=i.split("-").map(Number);return new Date(e,t-1,a)},Ql=i=>d`<svg class="ic-s" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${we(ue[i]||"")}</svg>`,Rr=d`<svg class="ic-s" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>`,Dr=i=>String(Math.round(i*10)/10).replace(".",","),ec=i=>d`<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${we(ue[i]||"")}</svg>`,tc=(i,e)=>d`<div class="uso-sub">${ec(i)}<span>${e}</span></div>`,ii=(i,e)=>d`<div class="uso-tile din"><span class="k">${i}</span>${e>0&&e<.01?d`<span class="v">US$\u00a00</span><span class="s">menos de 1 centavo</span>`:d`<span class="v">US$\u00a0${(Math.round((e||0)*100)/100).toFixed(2).replace(".",",")}</span>`}</div>`,qr=i=>i>=1e3?`${Dr(i/1e3)} mil`:String(Math.round(i||0)),Tr=i=>`${i} ${i===1?"pedido":"pedidos"}`,ea={"correria.claude":"Claude pelo CorrerIA","correria.gemini":"Gemini pelo CorrerIA"},ri=i=>ea[i]||i,ac=(i,e={})=>ea[i]||e[i]||(i||"").replace(/^ai_task\./,"").replace(/_/g," ")||"padr\xE3o do Home Assistant",oc=i=>`US$\xA0${(i>=.01?i.toFixed(2):i.toFixed(4)).replace(".",",")}`,ic=(i,e)=>{let t=new Date(i);if(!Number.isFinite(t.getTime()))return"";let a=`${it(t.getHours())}:${it(t.getMinutes())}`;return si(t)===si(e)?`hoje ${a}`:`${it(t.getDate())}/${it(t.getMonth()+1)} ${a}`},Ka=(i,e)=>d`<a href=${i} target="_blank" rel="noopener">${e}</a>`,sc=[[/google|gemini/,()=>d`Gemini: veja o consumo e o limite no ${Ka("https://aistudio.google.com/","Google AI Studio")}, em Dashboard › Usage. O saldo fica em Billing.`],[/openai|chatgpt|gpt/,()=>d`OpenAI: veja o consumo e o custo em ${Ka("https://platform.openai.com/usage","platform.openai.com/usage")}.`],[/anthropic|claude/,()=>d`Claude: veja o consumo e o custo no ${Ka("https://platform.claude.com/usage","Claude Console")}. O saldo fica em ${Ka("https://platform.claude.com/settings/billing","Billing")}.`]],Or=!1,Pr=null,rc="(min-width: 1000px)";function nc(i,e={}){let t=i.filter(o=>!ea[o]).map(o=>`${o} ${e[o]||""}`).join(" ").toLowerCase(),a=sc.filter(([o])=>o.test(t)).map(([,o])=>d`<p class="uso-note">${o()}</p>`);return i.some(o=>ea[o])&&a.push(d`<p class="uso-note">Claude e Gemini pelo CorrerIA: o consumo e o custo ficam no Uso da IA do CorrerIA; o limite de cada app, em Chaves para os apps.</p>`),a.length?d`<details class="uso-ult uso-onde" ?open=${Or} @toggle=${o=>Or=o.target.open}>
    <summary>${Rr}${Ql("info")}Onde ver o consumo e o saldo</summary>
    ${a}
  </details>`:v}function zr({u:i,day:e,onDay:t,head:a,app:o,using:s="",names:r={},kinds:n={}}){let l=q=>n[q]||Gl[q]||q;if(!i||!i.hoje)return d`<div class="panel uso-panel" id="uso-ia">${a}<p class="panel-lead">Carregando…</p></div>`;let c=new Date,p=si(c),h=q=>q.cota?d`<span class="s alert">${q.cota} ${q.cota>1?"recusados":"recusado"} pelo limite</span>`:q.erros?d`<span class="s alert">${q.erros} com erro</span>`:d`<span class="s">≈ ${qr(q.tokens)} tokens</span>`,u=(q,N)=>d`<div class="uso-tile"><span class="k">${q}</span><span class="v">${N.chamadas||0}</span>${h(N)}</div>`,g=i.dias||[],x=Math.max(1,...g.map(q=>q.chamadas||0)),_=g.find(q=>q.dia===e)||g.find(q=>q.dia===p)||{dia:p,chamadas:0,erros:0,cota:0},$=q=>q.dia===p?"hoje":Cr[Ja(q.dia).getDay()],w=[].concat(s).filter(Boolean),T=w.length&&w.every(q=>ea[q])?w:[...Object.keys(i.mes&&i.mes.ias||{}),...Object.keys(i.semana&&i.semana.ias||{}),...w].filter(Boolean),j=i.ultimas||[];return d`<div class="panel uso-panel" id="uso-ia">
    ${a}
    <div class="uso-cols"><div class="uso-hist">
    <div class="uso-tiles">${u("Hoje",i.hoje)}${u("7 dias",i.semana)}${u("Este m\xEAs",i.mes)}</div>
    <div class="uso-chart" role="group" aria-label="Pedidos à IA nos últimos 7 dias">
      ${g.map(q=>{let N=q.chamadas?Math.max(4,Math.round(q.chamadas/x*100)):0;return d`<button type="button" class="uso-bar ${q.dia===p?"today":""}" aria-pressed=${q.dia===_.dia?"true":"false"} aria-label="${$(q)}: ${Tr(q.chamadas)}" @click=${()=>t(q.dia)}><i style="height:${N}%"></i></button>`})}
    </div>
    <div class="uso-days" aria-hidden="true">${g.map(q=>d`<span>${$(q)}</span>`)}</div>
    ${_.dia===p?v:d`<p class="uso-cap" aria-live="polite">${Cr[Ja(_.dia).getDay()]}, ${it(Ja(_.dia).getDate())}/${it(Ja(_.dia).getMonth()+1)}: <b>${Tr(_.chamadas)}</b>${_.erros?`, ${_.erros} com erro`:""}${_.cota?`, ${_.cota} ${_.cota>1?"recusados":"recusado"} pelo limite`:""}.</p>`}
    ${i.mes&&i.mes.custo_usd>0?d`${tc("wallet","Custo pelo CorrerIA")}
          <div class="uso-tiles">${ii("Hoje",i.hoje.custo_usd)}${ii("7 dias",i.semana&&i.semana.custo_usd)}${ii("Este m\xEAs",i.mes.custo_usd)}</div>`:v}
    ${nc(T,r)}
    </div><div class="uso-cons">
    <details class="uso-ult" ?open=${Pr??(typeof matchMedia=="function"&&matchMedia(rc).matches)} @toggle=${q=>Pr=q.target.open}>
      <summary>${Rr}<svg class="ic-s" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>Últimos pedidos${j.length?` (${j.length})`:""}</summary>
      <ul>
        ${j.length?j.map(q=>d`<li><b>${l(q.tipo)}</b><span>${ac(q.ia,r)}</span>${Er[q.resultado]?d`<span class="r-err">${Er[q.resultado]}</span>`:v}
                <span class="t">${Dr(q.segundos)} s · ≈ ${qr(q.tokens)} tokens${q.imagens?` \xB7 ${q.imagens} ${q.imagens>1?"imagens":"imagem"}`:""}${q.custo_usd>0?` \xB7 ${oc(q.custo_usd)}`:""} · ${ic(q.quando,c)}</span></li>`):d`<li>Nenhum pedido.</li>`}
      </ul>
    </details>
    </div></div>
  </div>`}var Fr=`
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
`;var Ir={mensagem:"Ler mensagem colada",fotos:"Ler fotos e PDF",conversa:"Conversa por chat"};var Et=class{constructor(e){this.onLevel=e,this.chunks=[],this.length=0,this.rate=16e3}async start(){let e=navigator.mediaDevices;if(!e||!e.getUserMedia)throw Object.assign(new Error("no_api"),{name:"NoApi"});this.stream=await e.getUserMedia({audio:{channelCount:1,echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}});let t=window.AudioContext||window.webkitAudioContext;try{this.ctx=new t({sampleRate:16e3})}catch{this.ctx=new t}this.ctx.state==="suspended"&&await this.ctx.resume().catch(()=>{}),this.rate=this.ctx.sampleRate,this.src=this.ctx.createMediaStreamSource(this.stream),this.node=this.ctx.createScriptProcessor(4096,1,1),this.node.onaudioprocess=a=>{let o=a.inputBuffer.getChannelData(0);this.chunks.push(new Float32Array(o)),this.length+=o.length;let s=0;for(let r=0;r<o.length;r+=4)s+=o[r]*o[r];this.onLevel&&this.onLevel(Math.min(1,Math.sqrt(s/(o.length/4))*5))},this.src.connect(this.node),this.node.connect(this.ctx.destination)}seconds(){return this.length/this.rate}stop(){this._close();let e=new Float32Array(this.length),t=0;for(let r of this.chunks)e.set(r,t),t+=r.length;this.chunks=[];let a=this.rate/16e3,o=Math.floor(e.length/a),s=new Int16Array(o);for(let r=0;r<o;r++){let n=Math.floor(r*a),l=Math.max(n+1,Math.min(e.length,Math.floor((r+1)*a))),c=0;for(let h=n;h<l;h++)c+=e[h];let p=Math.max(-1,Math.min(1,c/(l-n)));s[r]=p<0?p*32768:p*32767}return s}cancel(){this._close(),this.chunks=[],this.length=0}_close(){try{this.node&&(this.node.onaudioprocess=null),this.src&&this.src.disconnect(),this.node&&this.node.disconnect()}catch{}if(this.stream)for(let e of this.stream.getTracks())e.stop();this.ctx&&this.ctx.state!=="closed"&&this.ctx.close().catch(()=>{}),this.stream=null,this.node=null,this.src=null}};function Xa(i){let e=i&&i.name||"";return e==="NotAllowedError"||e==="SecurityError"?"O microfone est\xE1 bloqueado para o Home Assistant. Libere no cadeado ao lado do endere\xE7o ou, no celular, nas permiss\xF5es do app.":e==="NotFoundError"||e==="OverconstrainedError"?"N\xE3o achei um microfone neste aparelho.":e==="NotReadableError"?"O microfone est\xE1 sendo usado por outro app. Feche o outro e tente de novo.":e==="NoApi"?window.isSecureContext===!1?"O microfone s\xF3 funciona com o Home Assistant num endere\xE7o seguro (https), como o do Home Assistant Cloud.":"Este navegador n\xE3o deixa usar o microfone aqui.":(console.warn("microfone:",i),"N\xE3o consegui abrir o microfone. Tente de novo.")}var Nr=(i,e="")=>d`<svg class="i ${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${we(ue[i]||ue.notebook)}</svg>`,jr="memoria-conversa",Lr=i=>String(i).padStart(2,"0"),lc=i=>{let e=new Date(i);return`${e.getFullYear()}-${Lr(e.getMonth()+1)}-${Lr(e.getDate())}`},Br=i=>class extends i{_chatState(){if(!this._chat){let e=[];try{e=JSON.parse(sessionStorage.getItem(jr)||"[]")}catch{}this._chat={messages:Array.isArray(e)?e:[],draft:"",busy:!1,error:"",rec:null,files:[]}}return this._chat}_setChat(e){if(this._chat={...this._chatState(),...e},"messages"in e)try{sessionStorage.setItem(jr,JSON.stringify(this._chat.messages.slice(-30)))}catch{}this.requestUpdate()}_renderChatBtn(){return!this._aiOn()||!this.api||!this.api.chat?v:d`<button class="mic-top chat-top" aria-label="Conversar com a IA" title="Conversar com a IA" @click=${()=>this._openChat()}>${Nr("message-circle")}<span class="top-lbl">Conversar</span></button>`}_openChat(){this._haptic("light"),Wa(),this._colar||(this._colar=e=>{let t=this._chatState();if(this._sheet!=="chat"||t.busy||t.rec)return;let a=$r(e);a&&this._chatAddFiles(a)},document.addEventListener?.("paste",this._colar)),this._f3||(this._f3=e=>{e.key!=="F3"||e.shiftKey||e.ctrlKey||e.altKey||e.metaKey||e.repeat||e.defaultPrevented||this._sheet!=="chat"||(e.preventDefault(),e.stopPropagation(),this._closeSheet())},document.addEventListener?.("keydown",this._f3)),this._openSheet("chat",{}),this._chatScroll=!0,this.updateComplete.then(()=>{let e=this.renderRoot.querySelector(".chat-input textarea");e&&window.matchMedia&&window.matchMedia("(hover: hover) and (pointer: fine)").matches&&e.focus()})}_renderChatSheet(){let e=this._chatState(),t=this._voice||{};return Sr({lit:{html:d,nothing:v},icon:Nr,app:"memoria",onRedraw:()=>this.requestUpdate(),messages:e.messages,draft:e.draft,busy:e.busy,error:e.error,voice:{ready:!!t.ready&&this._micOk(),on:e.rec==="on",starting:e.rec==="starting"},examples:this._chatExamples(),models:this._chatModels(),onDraft:a=>this._setChat({draft:a}),onSend:a=>this._chatSend(a),onMic:()=>this._chatMic(),onMicCancel:()=>this._chatMicCancel(),onAction:(a,o)=>this._chatDo(a,o),onAll:a=>this._chatDoAll(a),onClear:()=>this._setChat({messages:[],error:""}),onClose:()=>this._closeSheet(),files:e.files||[],onAttach:a=>this._chatAttach(a),onFileRemove:a=>this._setChat({files:(e.files||[]).filter((o,s)=>s!==a)})})}_chatAttach(e){if(e==="camera")return this._openCamera({chat:!0});let t=document.createElement("input");t.type="file",t.accept=e==="fotos"?"image/*":"image/*,application/pdf",t.multiple=!this._isHaAndroid(),t.style.display="none",t.addEventListener("change",()=>{let a=Array.from(t.files||[]);t.remove(),a.length&&this._chatAddFiles(a)}),document.body.appendChild(t),t.click()}async _chatAddFiles(e){let{files:t,error:a}=await Ya(e,this._chatState().files||[]);this._setChat({files:t,error:a}),this._chatScroll=!0}_chatAddShots(e){let t=this._chatState().files||[],a=[...t,...e.map((o,s)=>({nome:`Foto ${t.length+s+1}.jpg`,pdf:!1,mime:o.mime||"image/jpeg",data:o.data,url:o.url}))];this._setChat({files:a.slice(0,mt),error:a.length>mt?`At\xE9 ${mt} arquivos por mensagem.`:""}),this._sheet!=="chat"&&this._openChat()}_micOk(){return!!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia)}_chatPool(){return["O que abre agora?","O que eu anotei esta semana?","Quais blocos s\xE3o meus?","Qual foi a \xFAltima coisa que eu anotei?","O que abre amanh\xE3 de manh\xE3?","Procura um telefone nas minhas anota\xE7\xF5es","O que eu anotei ontem?","Quais folhas t\xEAm hor\xE1rio hoje?","Quais blocos abrem \xE0 noite?","Lista os blocos por categoria","Quantas folhas tem cada bloco?","Quais blocos est\xE3o arquivados?","Escreve um resumo da semana","O que ficou sem marcar nas minhas listas?","Transforma a \xFAltima folha numa lista de tarefas","Junta as listas das minhas anota\xE7\xF5es numa s\xF3","Quais assuntos aparecem mais nas minhas anota\xE7\xF5es?","O que eu anotei este m\xEAs?","Quais anota\xE7\xF5es viram tarefas?","Cria uma folha com as ideias desta conversa","O que abre no fim de semana?","Quais blocos s\xE3o da casa toda?","Resume cada bloco em uma frase","Quais s\xE3o as anota\xE7\xF5es mais antigas?","Quais blocos est\xE3o parados h\xE1 mais tempo?","Organiza as anota\xE7\xF5es desta semana"]}_chatExamples(){let e=this._chatOpenBlock(),t=e?[`Resuma o bloco ${e.name}`,"O que eu anotei de mais importante?"]:[];return[...new Set([...t,...this._chatPool()])].slice(0,6)}_chatModels(){let e=this._chatExamples();return this._chatPool().filter(t=>!e.includes(t)).slice(0,20)}_chatOpenBlock(){let e=this._view();return e.name==="block"?this._block(e.id):e.name==="now"&&this._pad?this._block(this._pad.block):null}_chatScreen(){let e=this._view(),t=()=>{if(!this._pad)return"";let a=this._pagesOf(this._pad.block),o=this._pad.page!=="new"?this._page(this._pad.page):null;return o?`, na folha ${a.indexOf(o)+1} de ${a.length}`:", numa folha nova"};if(e.name==="block"){let a=this._block(e.id);return a?`o bloco "${a.name}"${t()}`:"um bloco"}if(e.name==="now"){let a=this._pad&&this._block(this._pad.block);return a?`Agora, com o bloco "${a.name}" aberto${t()}`:"Agora (nenhum bloco)"}return e.name==="shelf"?"Blocos (a estante com todos os blocos e o Seu dia)":e.name==="search"?this._query?`Folhas, procurando "${this._query}"`:"Folhas (a busca nos blocos e nas folhas)":e.name==="more"?"Mais (o menu: Categorias, Relat\xF3rio, Configura\xE7\xF5es e Sobre)":e.name==="categorias"?"Mais \u203A Categorias (as categorias dos blocos)":e.name==="config"?"Mais \u203A Configura\xE7\xF5es (integra\xE7\xF5es, dados, apar\xEAncia e op\xE7\xF5es)":e.name==="sobre"?"Mais \u203A Sobre (CorrerIA Code, quem faz o app, os outros apps da fam\xEDlia e o GitHub)":"o MemorIA"}_chatContext(){let e=this._chatOpenBlock(),t=je(this._data),a=new Date(this._now),o=a.getHours()*60+a.getMinutes(),s=We.find(c=>c.id===vt(o,t)),{cur:r}=this._slot(),n=r&&r.entries[0]?this._block(r.entries[0].block):null,l=this._allBlocks().slice();return l.sort((c,p)=>+(p===e)-+(c===e)||+!!c.archived-+!!p.archived),{tela:this._chatScreen(),eu:this._me?this._me():"",agora:`${s?s.label.toLowerCase():""}${n?`; o bloco do momento \xE9 "${n.name}"`:""}`,blocos:l.map(c=>{let p=this._pagesOf(c.id),h=this._catsOn()?this._cat(c.category):null;return{id:c.id,nome:c.name,categoria:h?h.name:"",dono:c.owner||"",abre:this._whenParts(c,!1).map(u=>u.icon==="clock"?`\xE0s ${u.label}`:`${u.label.toLowerCase()} (${u.time})`).join(", ").replace(/^(.)/,u=>u&&`abre ${u}`),aberto:c===e,arquivado:!!c.archived,total:p.length,folhas:p.slice(-(c===e?60:c.archived?10:30)).map(u=>({n:p.indexOf(u)+1,titulo:Ie(Pe(u.text)),texto:Pe(u.text,{domain:!0}),escrita:lc(u.created),horarios:(u.times||[]).join(", ")}))}})}}async _chatSend(e){let t=this._chatState();if(t.busy)return;let a=t.files||[],o=a.length?{role:"user",text:e,anexos:a.map(r=>r.nome)}:{role:"user",text:e},s=[...t.messages,o];this._setChat({messages:s,draft:"",busy:!0,error:"",files:[]}),this._chatScroll=!0;try{let r=await this.api.chat(s.map(l=>({role:l.role,text:l.text||(l.actions||[]).map(c=>c.label).join("; "),...l.anexos?{anexos:l.anexos}:{}})),this._chatContext(),a.map(l=>({data:l.data,mime:l.mime,nome:l.nome})));for(let l of a)l.url&&URL.revokeObjectURL(l.url);let n=(r.actions||[]).map(l=>({...l,label:this._chatLabel(l),icon:l.tipo==="acrescentar"?"list-plus":"notebook-pen",state:"todo"}));this._setChat({messages:[...this._chatState().messages,{role:"ia",text:r.reply||"",actions:n}],busy:!1})}catch(r){this._setChat({busy:!1,error:r.message||"A IA n\xE3o respondeu. Tente de novo.",...a.length?{files:a,messages:this._chatState().messages.filter(n=>n!==o)}:{}})}this._chatScroll=!0}_chatLabel(e){let t=ye(Ie(Pe(e.texto))||"",50);return e.tipo==="acrescentar"?`Acrescentar "${t}" na folha ${e.folha} de ${ye(e.nome,24)}`:`Criar folha "${t}" em ${ye(e.nome,24)}`}_setAction(e,t,a){let o=this._chatState().messages.map((s,r)=>r===e?{...s,actions:s.actions.map((n,l)=>l===t?{...n,...a}:n)}:s);this._setChat({messages:o})}async _chatDo(e,t){let a=((this._chatState().messages[e]||{}).actions||[])[t];if(!a||a.state==="done"||a.state==="doing")return;this._setAction(e,t,{state:"doing",note:""});let o=this._block(a.bloco),s=!1,r="";if(!o)r="Esse bloco n\xE3o existe mais.";else if(a.tipo==="criar"){let n=Date.now(),l={id:Je(),block:o.id,text:a.texto,times:[],created:n,updated:n};this._putPage(l),this._queueSave(l.id,0),s=!0}else{let n=this._pagesOf(o.id)[a.folha-1];!n||Re(Ie(Pe(n.text)))!==Re(a.titulo)?r="Essa folha mudou. Pe\xE7a de novo.":(this._putPage({...n,text:qo(n.text,a.texto)}),this._queueSave(n.id,0),s=!0)}this._setAction(e,t,{state:s?"done":"failed",note:s?"":r||"N\xE3o deu certo."}),s&&this._haptic("success")}async _chatDoAll(e){let t=(this._chatState().messages[e]||{}).actions||[];for(let a=0;a<t.length;a++)t[a].state!=="done"&&await this._chatDo(e,a)}async _chatMic(){let e=this._chatState();if(e.rec==="on"){let a=this._chatRec;if(this._chatRec=null,clearTimeout(this._chatRecTimer),!a)return this._setChat({rec:null});let o=a.stop();if(this._setChat({rec:null}),o.length<16e3*.4)return this._setChat({error:"N\xE3o ouvi nada. Toque no microfone e fale."});this._setChat({busy:!0,error:""});try{let s=await this.api.voiceText(o);this._setChat({busy:!1}),s&&s.text&&this._chatSend(s.text)}catch(s){this._setChat({busy:!1,error:s.message||"N\xE3o consegui transcrever."})}return}if(e.rec)return;let t=new Et(()=>{});this._chatRec=t,this._setChat({rec:"starting",error:""});try{await t.start()}catch(a){return t.cancel(),this._chatRec=null,this._setChat({rec:null,error:Xa(a)})}if(this._chatRec!==t)return t.cancel();this._setChat({rec:"on"}),this._chatRecTimer=setTimeout(()=>this._chatState().rec==="on"&&this._chatMic(),120*1e3)}_chatMicCancel(){clearTimeout(this._chatRecTimer),this._chatRec&&this._chatRec.cancel(),this._chatRec=null,this._setChat({rec:null,error:""})}_chatStop(){clearTimeout(this._chatRecTimer),this._chatRec&&this._chatRec.cancel(),this._chatRec=null,this._chat&&this._chat.rec&&(this._chat={...this._chat,rec:null})}_chatAfterRender(){if(!this._chatScroll||this._sheet!=="chat")return;this._chatScroll=!1;let e=this.renderRoot.querySelector(".chat-log");e&&(e.scrollTop=e.scrollHeight)}};var Hr=()=>d`<svg class="app-ic" viewBox="0 0 32 32" aria-hidden="true">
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
</svg>`;var cc=/[̀-ͯ]/g,Vr=i=>i.normalize("NFD").replace(cc,"").toLowerCase()||i.toLowerCase(),Za=i=>[...String(i||"")].map(Vr).join("");function dc(i,{room:e=null,query:t=""}={}){let a=Za(t).split(/\s+/).filter(Boolean),o=l=>Za(`${l.nome} ${l.zona||""} ${l.roomName||""}`),s=l=>a.every(c=>o(l).includes(c)),r=l=>{if(!a.length)return 0;let c=Za(l.nome);return c.startsWith(a[0])?0:c.includes(a[0])?1:2},n=i.filter(s).sort((l,c)=>r(l)-r(c)||l.nome.localeCompare(c.nome,"pt-BR"));return e?{inRoom:n.filter(l=>l.roomId===e),others:a.length?n.filter(l=>l.roomId!==e):[]}:{inRoom:[],others:a.length?n:[]}}function pc(i,e,t){let a=Za(t).split(/\s+/).filter(Boolean)[0];if(!a)return e;let o=[...e],s=o.map(Vr),r=-1,n=-1;for(let l=0;l<o.length&&r<0;l++){let c="";for(let p=l;p<o.length;p++){if(c+=s[p],c===a){r=l,n=p+1;break}if(!a.startsWith(c))break}}return r<0?e:i`${o.slice(0,r).join("")}<mark>${o.slice(r,n).join("")}</mark>${o.slice(n).join("")}`}function Ur({lit:i,icon:e,items:t,room:a=null,roomName:o="",value:s=null,query:r="",more:n=!1,onQuery:l,onPick:c,onMore:p,onRemove:h,onAdd:u,adding:g=!1,autofocus:x=!1,bens:_=!1}){let{html:$,nothing:w}=i,T=(N,L)=>$`<div class="eq-sel">
      <span class="eq-ic">${e("package")}</span>
      <span class="eq-tx"><b>${N.nome}</b><small>${[N.zona,N.roomName].filter(Boolean).join(" \xB7 ")||"Sem c\xF4modo"}</small></span>
      <button type="button" class="icon-btn mini" aria-label="Tirar ${N.nome}" @click=${L}>${e("x")}</button>
    </div>`;if(Array.isArray(s)){let N=s.map(Z=>t.find(F=>F.id===Z)).filter(Boolean),L=N.map(Z=>T(Z,()=>h(Z.id)));if(N.length&&!g)return $`<div class="eq-pick">${L}<button type="button" class="eq-more eq-add" @click=${()=>u()}>${e("plus")}${_?"Outro bem":"Outro equipamento"}</button></div>`;let K=t.filter(Z=>!s.includes(Z.id));return $`<div class="eq-pick">${L}${q(K,N.length>0||x)}</div>`}let j=s?t.find(N=>N.id===s):null;if(j)return T(j,()=>c(null));return q(t,x);function q(N,L){let{inRoom:K,others:Z}=dc(N,{room:a,query:r}),F=n||!p?1/0:10,k=(y,U)=>$`<button type="button" class="eq-row" data-resultado @click=${()=>c(y.id)}>
    <span class="eq-ic">${e("package")}</span>
    <span class="eq-tx"><b>${pc($,y.nome,r)}</b>${[y.zona,U?y.roomName:""].filter(Boolean).length?$`<small>${[y.zona,U?y.roomName:""].filter(Boolean).join(" \xB7 ")}</small>`:w}</span>
  </button>`,P=K.slice(0,F),I=Z.slice(0,Math.max(0,F-P.length)),W=K.length+Z.length-P.length-I.length,C=w;return!r&&!a?C=$`<p class="eq-hint">Escolha o cômodo ou busque entre ${N.length} ${N.length===1?"equipamento":"equipamentos"}.</p>`:!r&&a&&!K.length?C=$`<p class="eq-hint">${_?"Nenhum bem no InventarIA.":`Nenhum equipamento em ${o}. Busque nos outros c\xF4modos.`}</p>`:r&&!K.length&&!Z.length&&(C=$`<p class="eq-hint">Nada com esse nome. Tente outra palavra.</p>`),$`<div class="eq-pick">
    <label class="eq-search">${e("search")}<input type="search" .value=${r} placeholder="Procurar" aria-label=${a?`Procurar em ${o}`:"Procurar equipamento"} ?autofocus=${L} @input=${y=>l(y.target.value)} /></label>
    <div class="eq-res" data-resultados>
    ${P.length?$`<div class="eq-list">${P.map(y=>k(y,!1))}</div>`:w}
    ${I.length?$`${a?$`<div class="eq-head">Em outros cômodos</div>`:w}<div class="eq-list">${I.map(y=>k(y,!0))}</div>`:w}
    </div>
    ${W>0?$`<button type="button" class="eq-more eq-ver" @click=${()=>p()}>${e("chevron-down")}Ver mais (${W})</button>`:w}
    ${C}
  </div>`}}var Wr=`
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
`;function Yr({rooms:i=[],items:e=[],sel:t=[],eqs:a=[],where:o=""}={}){let s=(i.find(c=>c.tipo==="bens")||{}).id||null,r=c=>(e.find(p=>p.id===c)||{}).roomId,n=s?o||(t.includes(s)||a.some(c=>r(c)===s)?"bens":t.length||a.length?"casa":"nenhum"):"casa",l=n==="bens";return{bensId:s,now:n,bens:l,rooms:n==="casa"?i.filter(c=>c.id!==s):[],items:n==="nenhum"?[]:s?e.filter(c=>c.roomId===s===l):e}}function Jr(i,{bensId:e=null,items:t=[],eqs:a=[]}={}){let o=i==="nenhum"?[]:a.filter(s=>(t.find(r=>r.id===s)||{}).roomId===e==(i==="bens"));return{where:i,equips:o,eqQ:"",eqAdding:!1,rooms:i==="bens"&&e?[e]:[]}}function Kr(i=""){let e=new URLSearchParams(i);if(e.get("janela")!=="1")return null;let t=String(e.get("equipamento")||""),a=String(e.get("nome")||"").replace(/\s+/g," ").trim().slice(0,80);return{tipo:String(e.get("novo")||"").slice(0,40),.../^[\w.-]{1,80}$/.test(t)?{equipamento:t,...a?{nome:a}:{}}:{}}}function Xr(i=window){let e=i.history,t=[null],a=0,o=r=>r==null?null:structuredClone(r),s=()=>setTimeout(()=>{let r=i.PopStateEvent||i.Event;i.dispatchEvent(new r("popstate",{state:t[a]}))},0);return Object.defineProperty(e,"state",{configurable:!0,get:()=>t[a]}),e.pushState=r=>{t.splice(a+1),t.push(o(r)),a=t.length-1},e.replaceState=r=>{t[a]=o(r)},e.go=(r=0)=>{let n=Math.max(0,Math.min(t.length-1,a+(Number(r)||0)));n!==a&&(a=n,s())},e.back=()=>e.go(-1),e.forward=()=>e.go(1),{tamanho:()=>t.length,onde:()=>a}}function Ga(i,e=window){if(!e.parent||e.parent===e)return!1;try{return e.parent.postMessage(i,e.location.origin),!0}catch{return!1}}function Zr(i,e=window){let t=a=>{e.parent===e||a.source!==e.parent||a.origin!==e.location.origin||a.data&&typeof a.data=="object"&&a.data.novo==="fechar"&&i()};return e.addEventListener("message",t),()=>e.removeEventListener("message",t)}var hc="O MemorIA n\xE3o respondeu. Espere um pouco e tente de novo.",uc={401:"A sess\xE3o do Home Assistant expirou. Recarregue a p\xE1gina.",413:"O arquivo \xE9 grande demais."},ci=(i,e)=>Object.assign(new Error(i),{code:e});async function Qa(i,e){let t;try{t=await fetch(new URL(i,location.href),{method:"POST",...e})}catch{throw ci(Lo,"disconnected")}let a=await t.json().catch(()=>({}));if(!t.ok)throw ci(a.error||uc[t.status]||hc,a.code);return a}var mc=3e3,di=class{constructor(e,t,a,o){this.url=e,this.onStatus=t,this.onHa=a,this.onDados=o,this.haUp=!0,this.nextId=1,this.pending=new Map,this.subs=new Set,this.byId=new Map,this.queue=[],this.open=!1,this.everOpened=!1,this.backoff=1e3,this.reconnectHandlers=[],this._connect()}_connect(){let e=new WebSocket(this.url);this.ws=e,e.onopen=()=>{this.open=!0,this.backoff=1e3;let t=this.everOpened;this.everOpened=!0;for(let a of this.subs)this._startSub(a);for(let a of this.queue.splice(0))e.send(a.text);if(this.haUp||(this._haT=setTimeout(()=>this._ha(!0),1e3)),this.onDados&&this.onDados(null),this.onStatus&&this.onStatus(!0),t)for(let a of this.reconnectHandlers)a()},e.onmessage=t=>{let a;try{a=JSON.parse(t.data)}catch{return}if(a.type==="result"){let o=this.pending.get(a.id);if(!o)return;if(this.pending.delete(a.id),a.success)o.resolve(a.result);else{let s=new Error(a.error&&a.error.message||"Falhou");s.code=a.error&&a.error.code,a.error&&a.error.page&&(s.page=a.error.page),o.reject(s)}}else if(a.type==="event"){let o=this.byId.get(a.id);o&&o.cb(a.event)}else a.type==="ha"?this._ha(a.up!==!1):a.type==="dados"&&this.onDados&&this.onDados({voltou:a.voltou,nao_abriu:a.nao_abriu,falha:a.falha})},e.onclose=()=>{let t=this.open;this.open=!1,clearTimeout(this._haT),this.byId.clear(),this.queue=this.queue.filter(a=>!this.pending.has(a.id));for(let[,a]of this.pending)a.reject(ci(Lo,"disconnected"));this.pending.clear(),t&&this.onStatus&&this.onStatus(!1),setTimeout(()=>this._connect(),this.backoff),this.backoff=Math.min(this.backoff*2,15e3)}}onReconnect(e){this.reconnectHandlers.push(e)}_ha(e){if(clearTimeout(this._haT),e===this.haUp)return;let t=()=>{this.haUp=e,this.onHa&&this.onHa(e)};e?t():this._haT=setTimeout(t,mc)}_send(e){let t=JSON.stringify(e);this.open?this.ws.send(t):this.queue.push({id:e.id,text:t})}sendMessagePromise(e){let t=this.nextId++;return new Promise((a,o)=>{this.pending.set(t,{resolve:a,reject:o}),this._send({...e,id:t})})}subscribeMessage(e,t){let a={cb:e,msg:t,id:null,first:null};this.subs.add(a);let o=new Promise((s,r)=>{a.first={resolve:s,reject:r}});return this.open&&this._startSub(a),o.then(()=>async()=>{this.subs.delete(a),a.id!=null&&(this.byId.delete(a.id),this.open&&this.sendMessagePromise({type:"unsubscribe_events",subscription:a.id}).catch(()=>{}))})}_startSub(e){let t=this.nextId++;e.id=t,this.byId.set(t,e),this.pending.set(t,{resolve:()=>{e.first&&e.first.resolve(),e.first=null},reject:a=>{a.code!=="disconnected"&&(this.byId.delete(t),this.subs.delete(e),e.first&&e.first.reject(a),e.first=null)}}),this.ws.send(JSON.stringify({...e.msg,id:t}))}};function pi(){try{if(window.parent===window)return null;let i=window.parent.document.querySelector("home-assistant");return i&&i.hass||null}catch{return null}}var Gr=window.matchMedia?window.matchMedia("(prefers-color-scheme: dark)"):null;function Qr(){let i=pi();if(i&&i.themes&&typeof i.themes.darkMode=="boolean")return i.themes.darkMode;let e=document.documentElement.getAttribute("data-theme");return e==="dark"||e==="light"?e==="dark":!!(Gr&&Gr.matches)}function en(){return{topbar:!(window.parent!==window),haptic(e){try{let t=window.parent;t!==window&&t.dispatchEvent(new t.CustomEvent("haptic",{detail:e}))}catch{}},openInHA(e){try{let t=window.parent;if(t!==window&&t.document){t.history.pushState(null,"",e),t.dispatchEvent(new t.CustomEvent("location-changed",{detail:{replace:!1}}));return}}catch{}window.open(e,"_top")}}}var eo=class{constructor(){let e=new URL("ws",location.href);e.protocol=location.protocol==="https:"?"wss:":"ws:",this.statusHandlers=[],this.haHandlers=[],this.dadosHandlers=[],this.conn=new di(e.href,t=>this.statusHandlers.forEach(a=>a(t)),t=>this.haHandlers.forEach(a=>a(t)),t=>this.dadosHandlers.forEach(a=>a(t)))}onStatus(e){this.statusHandlers.push(e)}onHa(e){this.haHandlers.push(e)}onDados(e){this.dadosHandlers.push(e)}dadosEntendi(){return this.call("memoria/dados/entendi")}onReconnect(e){this.conn.onReconnect(e)}call(e,t={}){return this.conn.sendMessagePromise({type:e,...t})}memoriaIa(e,t={}){return this.call(`memoria/memoria_ia/${e}`,t)}bootstrap(){return this.call("memoria/bootstrap")}subscribe(e){return this.conn.subscribeMessage(e,{type:"memoria/subscribe"})}savePage(e){return this.call("memoria/page/save",{page:e})}checkLine(e,t,a,o){return this.call("memoria/page/check",{page_id:e,n:t,text:a,done:o})}deletePage(e){return this.call("memoria/page/delete",{page_id:e})}saveBlock(e){return this.call("memoria/block/save",{block:e})}markLine(e,t,a,o){return this.call("memoria/marks/save",{page_id:e,at:t,line:a,marked:o})}deleteBlock(e){return this.call("memoria/block/delete",{block_id:e})}restoreBlock(e){return this.call("memoria/block/restore",{block_id:e})}rooms(e=!1){return this.call(e?"memoria/rooms/refresh":"memoria/rooms/get")}people(){return this.call("memoria/people")}saveCategory(e){return this.call("memoria/category/save",{category:e})}deleteCategory(e){return this.call("memoria/category/delete",{category_id:e})}aiStatus(){return this.call("memoria/ai/status")}historico(){return this.call("memoria/historico")}notebook(){return this.call("memoria/notebook")}notebookMandar(e){return this.call("memoria/notebook/mandar",{block_id:e})}usage(){return this.call("memoria/usage")}voiceStatus(e=!1){return this.call("memoria/voice/status",e?{fresh:!0}:{})}voiceText(e){return Qa("api/voice",{headers:{"content-type":"application/octet-stream"},body:e.buffer.slice(e.byteOffset,e.byteOffset+e.byteLength)})}chat(e,t,a=[]){return a.length?Qa("api/chat",{headers:{"content-type":"application/json"},body:JSON.stringify({messages:e,context:t,files:a})}):this.call("memoria/ai/chat",{messages:e,context:t})}reportUrl(e){return new URL(`relatorio?${e}`,location.href).href}saveSettings(e){return this.call("memoria/settings/save",e)}exportUrl(e){return new URL(`api/export/${e}`,location.href).href}importFile(e){return Qa("api/import",{headers:{"content-type":"application/octet-stream","x-file-name":encodeURIComponent(e.name||"")},body:e})}versions(){return this.call("memoria/versions/list")}restoreVersion(e){return this.call("memoria/versions/restore",{name:e})}backups(){return this.call("memoria/backups/list")}createBackup(){return this.call("memoria/backups/create")}restoreBackup(e){return this.call("memoria/backups/restore",{name:e})}eraseAll(){return this.call("memoria/data/erase")}extract(e){return Qa("api/extract",{headers:{"content-type":"application/json"},body:JSON.stringify(e)})}};var fc=["vermelho","coral","laranja","ouro","verde","menta","turquesa","azul","indigo","lilas","rosa","grafite"];var tn=i=>String(i||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim().replace(/\s+/g," ");function gc(i,e){let t=tn(e);if(!t||!Array.isArray(i))return null;let a=n=>tn(n&&(n.nome!=null?n.nome:n.name)||""),o=i.find(n=>a(n)===t);if(o)return o;let s=t.split(" ")[0],r=i.filter(n=>a(n).split(" ")[0]===s);return r.length===1?r[0]:null}function hi(i,e){let t=gc(i,e);return t&&fc.includes(t.cor)?t.cor:""}var an="memoria.theme",bc=600,on=4,vc={pautado:"Pautado",quadriculado:"Quadriculado",pontilhado:"Pontilhado",liso:"Liso"},xc=Array.from({length:14},()=>d`<i></i>`),ta=["categorias","graficos","relatorio","config","sobre"],_c=["/graficos","/relatorio"],qt="memoria.blocos.categoria",sn="memoria.buscar.agrupar",rn="memoria.buscar.agrupar.fechado",nn="memoria.buscar.grupos",ln="memoria.blocos.vista",aa="memoria.blocos.pessoa",cn="memoria.blocos.agrupar",wc="memoria.blocos.agrupar-fechado",yc="memoria.blocos.ver-fechado",oa="memoria.blocos.grupos-fechados",to="memoria.buscar.pessoa",ui="memoria.relatorio",kc="memoria.relatorio.filtros",mi="memoria.buscar.arquivados",$c="memoria.buscar.filtros",Ac="memoria.blocos.filtros",fi="memoria.buscar.categoria",gi="memoria.emojis",Sc=["\u2705","\u274C","\u2B50","\u2764\uFE0F","\u{1F44D}","\u{1F64F}","\u{1F60A}","\u{1F602}","\u{1F389}","\u{1F4A1}","\u{1F4CC}","\u26A0\uFE0F","\u2757","\u2753","\u{1F449}","\u{1F4C5}","\u23F0","\u{1F6D2}","\u{1F48A}","\u{1F34E}","\u2615","\u{1F3E0}","\u{1F697}","\u{1F4B0}"];function Mc(){let i=0;try{let e=window,t=e.visualViewport;for(t&&(i=e.innerHeight-(t.offsetTop+t.height));e.frameElement&&e.parent&&e.parent!==e;){let a=e.frameElement.getBoundingClientRect(),o=e.parent,s=o.visualViewport;i=Math.max(i,a.bottom-(s?s.offsetTop+s.height:o.innerHeight)),e=o}}catch{}return i>1?Math.round(i):0}var m=(i,e="")=>d`<svg class="i ${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${we(ue[i]||ue.notebook)}</svg>`;window.__selectSheet&&(window.__selectSheet.icon=i=>i.matches(".time-select")?`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ue.clock}</svg>`:null);var se={get(i,e){try{let t=localStorage.getItem(i);return t==null?e:JSON.parse(t)}catch{return e}},set(i,e){try{localStorage.setItem(i,JSON.stringify(e))}catch{}}},Cc=new Set(["new","block","category","bulk","pagemenu"]),dn=d`<p>Crie um bloco de anotações e escolha quando ele abre sozinho: de manhã, à tarde, à noite ou num horário exato.</p>`,pn={Agora:"clock-3",Blocos:"library",Folhas:"file-text",Mais:"ellipsis",Categorias:"tag",Gr\u00E1ficos:"chart-column",Configura\u00E7\u00F5es:"settings-2",Sobre:"info",Relat\u00F3rio:"clipboard-list"},Ec=(i="")=>/^Novo|^Nova/.test(i)?"plus":/^Folha/.test(i)?"notebook-text":/^Alterar/.test(i)?"pencil":/^Ajustes/.test(i)?"sliders-horizontal":{"Adicionar link":"link",Categoria:"tag","Colar mensagem":"clipboard-paste",Falar:"mic","Lendo\u2026":"scan-text","Revisar folha":"list-checks","Vers\xF5es anteriores":"archive-restore",Backups:"archive"}[i]||"notebook",qc=(i="")=>/^Apagar/.test(i)?"trash":/^Restaurar/.test(i)?"archive-restore":/^Importar/.test(i)?"upload":"circle-alert",hn="memoria-fechadas",un="memoria-campos",mn=i=>{let e=i&&i.querySelector(":scope > .flabel");return e&&i.dataset&&i.dataset.chave?i.dataset.chave:e?e.textContent.trim().replace(/\s*\(.*\)$/,""):""},fn=i=>{if(!i)return"";let e=i.querySelector(":scope > .mais-head h2");return i.id||i.dataset&&i.dataset.card||(e?e.textContent.trim():"")},gn=i=>{let e=String(i||"").replace(/\D/g,"").slice(0,4);return e.length>2?`${e.slice(0,e.length-2)}:${e.slice(-2)}`:e},ia=i=>String(i).padStart(2,"0"),sa=i=>We.find(e=>e.id===i),Tc=1100,Oc=1200,Pc=1e3,Rc=()=>!!(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches),bi=class extends Ks(Xs(Vs(Ls(zs(Br(et)))))){static properties={janela:{attribute:!1},_busca:{state:!0},_sair:{state:!0},api:{attribute:!1},env:{attribute:!1},_data:{state:!0},_ready:{state:!0},_bootError:{state:!0},_online:{state:!0},_haFora:{state:!0},_path:{state:!0},_sel:{state:!0},_sheet:{state:!0},_form:{state:!0},_falta:{state:!0},_toast:{state:!0},_query:{state:!0},_sideQ:{state:!0},_theme:{state:!0},_cam:{state:!0},_pad:{state:!0},_wide:{state:!0},_spreadWide:{state:!0},_sideWide:{state:!0},_full:{state:!0},_turn:{state:!0},_peek:{state:!0},_choice:{state:!0},_now:{state:!0},_dark:{state:!0},_editing:{state:!0},_correria:{state:!0},_notebook:{state:!0}};static styles=[dr,pr,fr,Ps,ke(vr),ke(Mr),ke(Fr),ke(Ds),ke(Is),ke(Hs),ke(Zs),ke(Wr)];constructor(){super(),this._busca={},this.api=null,this.env=null,this._data=null,this._correria={ultimo:null},this._ready=!1,this._bootError=null,this._online=!0,this._haFora=!1,this._path=history.state&&history.state.rvPath||"",this._sheet=null,this._form=null,this._toast=null,this._query="",this._theme=se.get(an,"auto"),this._cam=null,this._pad=null,this._turn=null,this._peek=null,this._choice=null,this._now=Date.now(),this._dark=!1,this._editing=null,this._user={name:""},this._people=[],this._pessoas=[],this._archOpen=!1,this._ai={ready:!1,images:!1,entities:[]},this._aiAt=0,this._voice=null,this._backups=null,this._version="",this._slotKey=null,this._lastTyped=0,this._cache={data:null,pages:new Map,schedule:[]},this._onPopState=this._onPopState.bind(this),this._onVisible=this._onVisible.bind(this),this._onResize=()=>(this._fitTitles(),this._fitCapas(),this._fitPad(),this._measureSplit()),this._onLetras=()=>{for(let e of this.renderRoot.querySelectorAll("[data-fit]"))delete e.dataset.fit;this._fitTitles(),this._fitCapas()},this._onCursor=()=>{let e=this.renderRoot&&this.renderRoot.activeElement;e&&e.matches("textarea.ink.live")&&this._codigos(e)},this._mql=window.matchMedia?window.matchMedia("(prefers-color-scheme: dark)"):null,this._wideMq=window.matchMedia?window.matchMedia(`(min-width: ${Tc}px)`):null,this._wide=!!(this._wideMq&&this._wideMq.matches),this._spreadMq=window.matchMedia?window.matchMedia(`(min-width: ${Oc}px)`):null,this._sideMq=window.matchMedia?window.matchMedia(`(min-width: ${Pc}px)`):null,this._onWide=()=>{this._wide=!!(this._wideMq&&this._wideMq.matches),this._spreadWide=!!(this._spreadMq&&this._spreadMq.matches),this._sideWide=!!(this._sideMq&&this._sideMq.matches)},this._onWide(),this._onFullKey=e=>{if(!this._full||this._sheet||e.altKey||e.ctrlKey||e.metaKey)return;if(e.key==="Escape")return this._setFull(!1);if(e.key!=="ArrowRight"&&e.key!=="ArrowLeft"||!this._fullOn())return;let t=e.composedPath()[0];t&&/^(INPUT|SELECT)$/.test(t.tagName||"")||(e.preventDefault(),this._flip(e.key==="ArrowRight"?1:-1))},this._onFsChange=()=>{let e=this._fsDoc;e&&e.fullscreenElement?this._fsOn=!0:this._fsOn&&(this._fsOn=!1,this._full=!1,this._fullAgora())},this._onScheme=()=>this._syncDark()}connectedCallback(){super.connectedCallback(),cr(),window.addEventListener("popstate",this._onPopState),document.addEventListener("visibilitychange",this._onVisible),document.addEventListener("selectionchange",this._onCursor),window.addEventListener("resize",this._onResize),document.fonts&&document.fonts.addEventListener&&document.fonts.addEventListener("loadingdone",this._onLetras),this._mql&&this._mql.addEventListener&&this._mql.addEventListener("change",this._onScheme),this._wideMq&&this._wideMq.addEventListener&&this._wideMq.addEventListener("change",this._onWide),this._spreadMq&&this._spreadMq.addEventListener&&this._spreadMq.addEventListener("change",this._onWide),this._sideMq&&this._sideMq.addEventListener&&this._sideMq.addEventListener("change",this._onWide),window.addEventListener("keydown",this._onFullKey),this._tickTimer=setInterval(()=>this._tick(),2e4),this._themeTimer=setInterval(()=>this._theme==="auto"&&this._syncDark(),1500),window.MutationObserver&&(this._hostTheme=new MutationObserver(()=>this._syncDark()),this._hostTheme.observe(document.documentElement,{attributes:!0,attributeFilter:["data-theme"]})),this._syncDark(),this.api&&!this._started&&this._start()}disconnectedCallback(){super.disconnectedCallback(),this._stopTeclas&&this._stopTeclas(),window.removeEventListener("popstate",this._onPopState),document.removeEventListener("visibilitychange",this._onVisible),document.removeEventListener("selectionchange",this._onCursor),window.removeEventListener("resize",this._onResize),document.fonts&&document.fonts.removeEventListener&&document.fonts.removeEventListener("loadingdone",this._onLetras),this._mql&&this._mql.removeEventListener&&this._mql.removeEventListener("change",this._onScheme),this._wideMq&&this._wideMq.removeEventListener&&this._wideMq.removeEventListener("change",this._onWide),this._spreadMq&&this._spreadMq.removeEventListener&&this._spreadMq.removeEventListener("change",this._onWide),this._sideMq&&this._sideMq.removeEventListener&&this._sideMq.removeEventListener("change",this._onWide),window.removeEventListener("keydown",this._onFullKey),this._fsDoc&&this._fsDoc.removeEventListener("fullscreenchange",this._onFsChange),clearInterval(this._tickTimer),clearInterval(this._themeTimer),clearInterval(this._kbTimer),this._hostTheme&&this._hostTheme.disconnect(),clearTimeout(this._toastTimer),clearTimeout(this._turnTimer),clearTimeout(this._peopleRetry),this._stopStream(),this._stopVoice(),this._chatStop();for(let e of[...this._saving.keys()])this._flushSave(e)}willUpdate(e){e.has("api")&&this.api&&!this._started&&this.isConnected&&this._start(),this._data&&this._cache.data!==this._data&&this._reindex()}_markTabs(){let e=this.renderRoot&&this.renderRoot.querySelector(".tabs-wrap > .more-tabs");if(e&&(e.parentElement.classList.toggle("tem-esq",e.scrollLeft>2),e.parentElement.classList.toggle("tem-dir",e.scrollLeft+e.clientWidth<e.scrollWidth-2),window.ResizeObserver&&(!this._tabsRo||this._tabsRo.t!==e))){this._tabsRo&&this._tabsRo.ro.disconnect();let t=new ResizeObserver(()=>this._markTabs());t.observe(e),e.querySelectorAll("button").forEach(a=>t.observe(a)),this._tabsRo={t:e,ro:t}}}_closedCards(){if(!this._fechadas)try{this._fechadas=new Set(JSON.parse(localStorage.getItem(hn)||"[]"))}catch{this._fechadas=new Set}return this._fechadas}_applyFolds(){let e=this.renderRoot;if(!e||!e.querySelectorAll)return;let t=this._closedCards();for(let a of e.querySelectorAll(".panel > .mais-head")){let o=a.parentElement;if(o.closest(".about"))continue;let s=fn(o);if(!s)continue;let r=t.has(s)!==o.hasAttribute("data-inicio-fechado")&&!o.classList.contains("buscando");o.classList.add("dobra"),o.classList.toggle("fechada",r),a.setAttribute("role","button"),a.setAttribute("tabindex","-1"),a.setAttribute("aria-expanded",r?"false":"true")}}_closedFields(){if(!this._camposFechados)try{this._camposFechados=new Set(JSON.parse(localStorage.getItem(un)||"[]"))}catch{this._camposFechados=new Set}return this._camposFechados}_applyFieldFolds(){let e=this.renderRoot;if(!e||!e.querySelectorAll)return;let t=this._closedFields();for(let a of e.querySelectorAll(".sheet .field")){let o=a.querySelector(":scope > .flabel");if(!o||!a.querySelector(":scope > .chip-row, :scope > .tag-swatches, :scope > .papers, :scope > .time-list, :scope > .opt-rows, :scope > .eq-pick, :scope > .eq-sel, :scope > .seg.where"))continue;let s=mn(a);if(!s)continue;let r=t.has(s);a.classList.add("dobravel"),a.classList.toggle("shut",r),o.setAttribute("role","button"),o.setAttribute("tabindex","-1"),o.setAttribute("aria-expanded",r?"false":"true")}ti(e)}_toggleField(e){let t=mn(e.parentElement);if(!t)return;let a=this._closedFields();a.has(t)?a.delete(t):a.add(t);try{localStorage.setItem(un,JSON.stringify([...a]))}catch{}this._haptic("light"),this._applyFieldFolds()}_toggleFold(e){let t=fn(e.parentElement);if(!t)return;let a=this._closedCards();a.has(t)?a.delete(t):a.add(t);try{localStorage.setItem(hn,JSON.stringify([...a]))}catch{}this._haptic("light"),window.semPular.segurar(e),this._applyFolds(),window.semPular.acertar()}firstUpdated(){this._stopTeclas&&this._stopTeclas(),this._stopTeclas=window.tecladoComputador({raiz:()=>this.renderRoot,realce:!1,janelas:".sheet, .sair-caixa",adicionar:".add-top, .tab.fab"}),window.dobrarTudo.observar(this.renderRoot,{janelas:[{janela:".sheet",cabeca:".sheet-head",cabecas:".field > .flabel[aria-expanded]"}]}),this.renderRoot.addEventListener("dobrartudo-todas",a=>{this._cfgTodas=!!a.detail.liga,this.requestUpdate(),a.detail.espera=this.updateComplete}),window.semCorte&&window.semCorte.observar(this.renderRoot,{botoes:".seg > button, .btn, .pick, .chip"}),window.abaNova.ligar(this.renderRoot),this.janela?(this.toggleAttribute("janela",!0),Zr(()=>this._janelaFechar())):this._olharHaPath();let e=a=>{let o=a.target.closest&&a.target.closest(".panel.dobra > .mais-head");return o&&!a.target.closest("button, a, input, select, textarea, label")?o:null},t=a=>a.target.closest&&a.target.closest(".sheet .field.dobravel > .flabel")||null;this.renderRoot.addEventListener("click",a=>{let o=e(a);if(o)return this._toggleFold(o);let s=t(a);s&&(a.preventDefault(),this._toggleField(s))}),this.renderRoot.addEventListener("keydown",a=>{if(!Be(a)&&a.key!==" ")return;let o=e(a)||t(a);o&&(a.preventDefault(),o.classList.contains("flabel")?this._toggleField(o):this._toggleFold(o))})}updated(e){this.toggleAttribute("dark",this._dark);let t=this._janelaEst;t&&t.aberta&&!t.fim&&!t.trocando&&!this._sheet&&!this._cam&&this._janelaFim({novo:"fechou",tipo:t.tipo}),this._repLoad(),this._histLoad(),this._buscaConfig(),this._cfgPares(),this._realcarDepois(this._query),this._overSync(),this.toggleAttribute("full",this._fullOn());for(let a of this.renderRoot.querySelectorAll("textarea.ink.live"))this._syncMirror(a),this._codigos(a);if(this._fitPad(),this._measureSplit(),this._markTabs(),this._applyFolds(),this._applyFieldFolds(),requestAnimationFrame(()=>ti(this.renderRoot)),this._chatAfterRender(),e.has("_dark")&&(document.documentElement.style.colorScheme=this._dark?"dark":"light",document.body.style.background=this._dark?"var(--ha-bg-dark, #111111)":"var(--ha-bg-light, #fafafa)"),this._turn&&e.has("_turn")){let a=this.renderRoot.querySelector(".turn .face.front .ink");a&&(a.scrollTop=this._turn.snap.scroll||0)}if(this._fitTitles(),this._fitCapas(),this._scrollChip){this._scrollChip=!1;let a=this.renderRoot.querySelector(".tchip.on, .tchip.peek");a&&a.scrollIntoView&&a.scrollIntoView({inline:"center",block:"nearest",behavior:"instant"})}}_fitTitles(){for(let e of this.renderRoot.querySelectorAll(".fit-title")){let t=`${e.textContent}|${e.clientWidth}`;if(e.dataset.fit===t)continue;e.style.fontSize="";let a=parseFloat(getComputedStyle(e).fontSize)||34;for(;e.scrollWidth>e.clientWidth+1&&a>12;)a-=2,e.style.fontSize=`${a}px`;e.dataset.fit=t}}_fitCapas(){let e=a=>a.scrollWidth>a.clientWidth,t=[...this.renderRoot.querySelectorAll(".cover .sticker b")].map(a=>[a,a.clientWidth,`${a.textContent}|${a.clientWidth}`]).filter(([a,o,s])=>o&&a.dataset.fit!==s).map(([a,,o])=>(a.dataset.fit=o,a.removeAttribute("style"),a));for(let a of[22,20,18,16,14]){t=t.filter(o=>e(o)||a>=20&&o.scrollHeight>o.clientHeight+1);for(let o of t)o.style.fontSize=`${a}px`}for(let a of t.filter(e))a.style.cssText="font-size: 20px; overflow-wrap: anywhere"}_onVisible(){if(document.visibilityState==="visible")this._syncDark(),this._tick();else for(let[e,t]of this._saving)t.timer&&this._flushSave(e)}_syncDark(){let e;this._theme==="dark"?e=!0:this._theme==="light"?e=!1:e=Qr(),e!==this._dark&&(this._dark=e)}_setTheme(e){this._theme=e,se.set(an,e),this._syncDark()}async _start(){this._started=!0,this.api.onStatus(e=>{this._online=e,e||this._semServidor()}),this.api.onHa&&this.api.onHa(e=>this._onHa(e)),this.api.onDados&&this.api.onDados(e=>this._dadosMudou(e)),this.api.onReconnect(()=>this._boot(!0)),await this._boot(!1),this.api.subscribe(e=>this._onEvent(e)).catch(()=>{})}_onHa(e){this._haFora=!e,!(!e||!this._ready)&&(this._voltou(),this._loadPeople(),this._aiOn()&&(this._refreshAi(),this._loadVoice(!0)))}_voltou(){this._repErro&&this._repDeNovo(),this._histFalhou&&(this._histAqui=!1,this.requestUpdate())}_semConexao(){return this._online?this._haFora?"Sem conex\xE3o com o Home Assistant. Reconectando\u2026":"":"Sem conex\xE3o. O que voc\xEA escrever fica guardado neste aparelho."}async _boot(e){try{let t=await this.api.bootstrap();if(this._version=t.version||"",this._atalho=t.atalho||null,this._user=t.user||{name:""},this._people=Array.isArray(t.people)?t.people:[],this._pessoas=Array.isArray(t.pessoas)?t.pessoas:[],!this._people.length&&!this._peopleRetry&&(this._peopleRetry=setTimeout(()=>this._loadPeople(),5e3)),this._ai=t.ai||{ready:!1,images:!1,entities:[]},this._aiAt=Date.now(),this._correria=t.correria||{ultimo:null},this._rooms=t.rooms||null,this._notebook=t.notebook||null,this._recebe(t.data),this._ready=!0,this._bootError=null,!this._guardadasForam&&!this.janela&&(this._guardadasForam=!0,this._mandaGuardadas()),this._aiOn()&&!this._voiceAsked&&(this._voiceAsked=!0,this._loadVoice()),(!this._pad||!this._block(this._pad.block))&&this._enterView(),this.janela)this._janelaAbrir();else if(this._novoDepois){let a=this._novoDepois;this._novoDepois=null,this._abrirNovo(a)}if(e){for(let[a,o]of this._saving)o.dirty&&this._flushSave(a);this._voltou()}this._tick()}catch(t){this._ready||(this._bootError=t.message||String(t)),(!e||t.code!=="disconnected")&&setTimeout(()=>this._boot(e),3e3)}}_reindex(){let e=new Map;for(let a of this._data.pages)e.has(a.block)||e.set(a.block,[]),e.get(a.block).push(a);for(let a of e.values())a.sort(Qt);let t=this._agoraPerson();this._cache={data:this._data,person:t,pages:e,schedule:ya(this._data,{person:t})}}_allBlocks(){return(this._data&&this._data.blocks||[]).toSorted((e,t)=>e.order-t.order||e.created-t.created)}_blocks(){return this._allBlocks().filter(e=>!e.archived)}_me(){return this._user&&this._user.person||""}_mine(e){return ko(e,this._agoraPerson())}_agoraPerson(){return this._ownersOn()&&!(this._full&&this._wide)?this._me():""}_catsOn(){return this._app("cats_off",!1)!==!0}_ownersOn(){return this._app("owners_off",!1)!==!0}_roomsOn(){return this._app("rooms_on",!1)===!0}_equipsOn(){return this._app("equips_on",!1)===!0}_invRooms(){return this._rooms&&this._rooms.comodos||[]}_comodoCor(e){let t=this._invRooms().find(o=>o.id===e),a=t&&be(t.cor);return a?Le(a,this._dark):""}_pessoaCor(e){let t=be(hi(this._pessoas||[],e));return t?Le(t,this._dark):""}_invItems(){let e=this._rooms;if(this._itemsMemo&&this._itemsMemo.src===e)return this._itemsMemo.list;let t=this._invRooms(),a=s=>{let r=t.findIndex(n=>n.id===s);return r<0?t.length:r},o=(e&&e.itens||[]).map(s=>({...s,roomId:s.comodo,roomName:(t.find(r=>r.id===s.comodo)||{}).nome||""})).sort((s,r)=>a(s.roomId)-a(r.roomId)||s.nome.localeCompare(r.nome,"pt-BR"));return this._itemsMemo={src:e,list:o},o}_roomsOfBlock(e){if(e.rooms&&e.rooms.length)return e.rooms;let t=this._invItems();return[...new Set((e.equips||[]).map(a=>(t.find(o=>o.id===a)||{}).roomId).filter(Boolean))]}_equipNames(e){if(!this._equipsOn()||!(e.equips&&e.equips.length))return[];let t=this._invItems();return e.equips.map(a=>(t.find(o=>o.id===a)||{}).nome).filter(Boolean)}_owner(e){return this._ownersOn()&&e&&e.owner||""}_block(e){return this._data&&this._data.blocks.find(t=>t.id===e)}_cats(){return(this._data&&this._data.categories||[]).toSorted((e,t)=>e.order-t.order||e.name.localeCompare(t.name,"pt-BR"))}_cat(e){return e?this._cats().find(t=>t.id===e):null}_page(e){return this._data&&this._data.pages.find(t=>t.id===e)}_pagesOf(e){return this._data&&this._cache.data!==this._data&&this._reindex(),this._cache.pages.get(e)||[]}_schedule(){return this._data&&(this._cache.data!==this._data||this._cache.person!==this._agoraPerson())&&this._reindex(),this._cache.schedule}_app(e,t){let a=this._data&&this._data.app?this._data.app[e]:void 0;return a===void 0?t:a}_accentDaily(){return this._app("accent_daily",!0)!==!1}_accent(){return this._accentDaily()?gr(at,new Date(this._now)):be(this._app("accent","lilas"))||be("lilas")}_colorOf(e){return e&&be(e.color)||be("lilas")}_cv(e){return Le(this._colorOf(e),this._dark)}_putPage(e){let t=this._data.pages.slice(),a=t.findIndex(o=>o.id===e.id);a>=0?t[a]=e:t.push(e),this._data={...this._data,pages:t}}_removePage(e){this._data={...this._data,pages:this._data.pages.filter(t=>t.id!==e)}}_putBlock(e){let t=this._data.blocks.slice(),a=t.findIndex(o=>o.id===e.id);a>=0?t[a]=e:t.push(e),this._data={...this._data,blocks:t}}_onEvent(e){if(!(!this._data||!e)){if(e.kind==="page"){let t=e.page;if(this._dropped.has(t.id))return;let a=this._page(t.id);if(this._isDirty(t.id)&&a){t.text===a.text&&this._confirma(t),this._putPage({...t,text:a.text});return}this._confirma(t),this._poeFolha(t)}else if(e.kind==="page_deleted")this._folhaSaiu(e.id);else if(e.kind==="marks"){let t={...this._data.marks||{}};e.marks?t[e.id]=e.marks:delete t[e.id],this._data={...this._data,marks:t}}else if(e.kind==="block"){this._putBlock(e.block);let t=this._pad&&this._block(this._pad.block);this._view().name==="now"&&(!t||!this._mine(t))&&(this._peek=null,this._choice=null,this._setPad(this._nowPad()))}else if(e.kind==="block_deleted")this._tiraBloco(e.id);else if(e.kind==="block_restored")this._voltaBloco(e);else if(e.kind==="category"){let t=this._cats().slice(),a=t.findIndex(o=>o.id===e.category.id);a>=0?t[a]=e.category:t.push(e.category),this._data={...this._data,categories:t}}else if(e.kind==="category_deleted"){let t=this._data.blocks.map(a=>a.category===e.id?Object.fromEntries(Object.entries(a).filter(([o])=>o!=="category")):a);this._data={...this._data,categories:this._cats().filter(a=>a.id!==e.id),blocks:t}}else if(e.kind==="reset"){this._applyReset(e.data);return}else if(e.kind==="correria")this._correria={...this._correria,ultimo:e.ultimo||null};else if(e.kind==="rooms")this._rooms=e.rooms||null;else if(e.kind==="notebook")this._notebook=e.notebook||null;else if(e.kind==="settings"){let t=["ai_entity","ai_photos","correria"].some(o=>(e.app&&e.app[o])!==this._app(o,void 0)),a=this._aiOn();this._data={...this._data,periods:e.periods,app:e.app},t&&this._refreshAi(),!a&&this._aiOn()&&this._loadVoice()}this._tick()}}_applyReset(e){let t=this._trocaTudo(e);this._pad=null,this._peek=null,this._choice=null,this._slotKey=null;let a=this._view();a.name==="block"&&!this._block(a.id)?this._go("/blocos",!0):this._enterView();for(let o of t)this._viraNova(o,Js);this._tick()}_onInk(e){let t=this._spreadText();t!=null&&(this._caretAbs=this._absOf(e.target,e.target.selectionStart)),this._onInkText(t??e.target.value)}_lastPad(e){let t=this._pagesOf(e);return{block:e,page:t.length?t[t.length-1].id:"new"}}_setPad(e,{keepTurn:t=!1}={}){let a=this._pad;a&&e&&a.block===e.block&&a.page===e.page||(t||(clearTimeout(this._turnTimer),this._turn=null,this._pendingPad=null),this._pad=e,a&&this._leave(a))}_padEntryPad(e){return e?e.page&&this._page(e.page)?{block:e.block,page:e.page}:this._lastPad(e.block):null}_slot(){let e=this._schedule(),t=Vt(new Date(this._now));return{entries:e,min:t,cur:Wt(e,t),next:ns(e,t)}}_openNow(){return rs(this._schedule(),Vt(new Date(this._now)))}_nowLabel(e){return e?`Agora: ${e} ${e===1?"anota\xE7\xE3o aberta":"anota\xE7\xF5es abertas"}`:"Agora"}_keyOf(e){return e?`${e.min}|${e.block}|${e.page||""}`:""}_pickIn(e){return e?e.entries.find(t=>this._keyOf(t)===this._choice)||e.main:null}_nowPad(){let{cur:e}=this._slot();if(this._peek){let t=this._padEntryPad(this._pickIn(this._peek));if(t)return t}return e?this._padEntryPad(this._pickIn(e)):null}_enterView(){if(!this._data)return;let e=this._view();if(e.name!=="search"&&(this._sel=null),e.name==="block"){if(!this._block(e.id))return;let t=this._openAt&&this._openAt.block===e.id?this._openAt.page:null;this._openAt=null,this._setPad(t&&(t==="new"||this._page(t))?{block:e.id,page:t}:this._lastPad(e.id))}else e.name==="now"?(this._peek=null,this._choice=null,this._setPad(this._nowPad()),this._scrollChip=!0):this._pad&&this._leave(this._pad);if(e.name==="config"){let t=this._configTab();t==="integracoes"&&(this._refreshAi(!1),this._aiOn()&&!this._voice&&this._loadVoice(),this._aiOn()&&this._loadUsage()),t==="dados"&&this._loadBackups()}}_tick(){if(this._now=Date.now(),!this._data)return;let{cur:e}=this._slot(),t=e?`${e.min}|${e.entries.map(r=>this._keyOf(r)).join(",")}`:"";if(t===this._slotKey)return;let o=!(this._slotKey==null)&&this._view().name==="now"&&!this._peek,s=this.renderRoot&&this.renderRoot.querySelector("textarea.ink");o&&s&&this.renderRoot.activeElement===s||(this._slotKey=t,this._choice=null,this._scrollChip=!0,o&&this._setPad(this._nowPad()))}_peekAt(e){let{cur:t}=this._slot();this._choice=null;let a=t&&e.min===t.min?null:e;if(!a)return this._backToNow();this._peek=a;try{history.state&&history.state.rvPeek||history.pushState({...history.state||{},rvPeek:!0},"")}catch{}this._setPad(this._nowPad()),this._haptic("light")}_backToNow(){if(this._peek&&history.state&&history.state.rvPeek&&!history.state.rvSheet)return history.back();this._peekOff()}_peekOff(){this._peek=null,this._choice=null,this._scrollChip=!0,this._setPad(this._nowPad())}_choose(e){this._choice=this._keyOf(e),this._setPad(this._padEntryPad(e))}_snap(e){let t=this._block(e.block),a=this._pagesOf(e.block),o=e.page!=="new"?this._page(e.page):null,s=o?a.indexOf(o):a.length,r=this.renderRoot.querySelector("textarea.ink");return{text:o?o.text:"",paper:t?t.paper:"pautado",created:o?o.created:null,times:o?o.times:[],num:s+1,total:a.length+(o?0:1),scroll:r&&this._pad&&this._pad.page===e.page?r.scrollTop:0}}_flip(e){if(this._turn||!this._pad)return;let t=this._pad,a=this._pagesOf(t.block),o=t.page==="new"||!this._page(t.page),s=o?a.length:a.findIndex(c=>c.id===t.page),r=this._fullOn()&&a.length>1,n;if(r&&!o&&e>0&&s>=a.length-1)n=a[0].id;else if(r&&e<0&&s<=0)n=a[a.length-1].id;else{if(this._fullOn()&&e>0&&(o||s>=a.length-1))return this._haptic("light");if(e>0){if(o)return this._haptic("light");if(s>=a.length-1){if(!a[s].text.trim())return this._showToast("Escreva nesta folha antes de abrir outra.");n="new"}else n=a[s+1].id}else{if(s<=0)return this._haptic("light");n=a[s-1].id}}this._haptic("light");let l={block:t.block,page:n};if(this._spread()){let c=this.renderRoot.querySelector("textarea.ink");c&&this.renderRoot.activeElement===c&&n!=="new"&&c.blur(),this._setPad(l),n==="new"&&this.updateComplete.then(()=>(this.renderRoot.querySelector("textarea.ink")||{focus(){}}).focus({preventScroll:!0}));return}if(n==="new"){let c=this.renderRoot.querySelector("textarea.ink");c&&c.focus({preventScroll:!0})}else{let c=this.renderRoot.querySelector("textarea.ink");c&&this.renderRoot.activeElement===c&&c.blur()}if(Rc()){this._setPad(l);return}if(e>0){let c=this._snap(t);this._setPad(l),this._turn={dir:"next",snap:c,key:Date.now()}}else this._turn={dir:"prev",snap:this._snap(l),key:Date.now()},this._pendingPad=l;clearTimeout(this._turnTimer),this._turnTimer=setTimeout(()=>{let c=this._pendingPad;this._pendingPad=null,c&&this._setPad(c,{keepTurn:!0}),this._turn=null;let p=this.renderRoot.querySelector("textarea.ink");p&&!this._turn&&(p.scrollTop=0)},bc)}_touchStart(e){let t=e.touches&&e.touches[0];this._tx=t?{x:t.clientX,y:t.clientY,at:Date.now()}:null}_touchEnd(e){let t=this._tx;this._tx=null;let a=e.changedTouches&&e.changedTouches[0];if(!t||!a||Date.now()-t.at>600)return;let o=a.clientX-t.x,s=a.clientY-t.y;Math.abs(o)>60&&Math.abs(s)<45&&this._flip(o<0?1:-1)}async _openPage(e,t=null){this._closeSheet();let a=this._view();a.name==="block"&&a.id===e||a.name==="now"&&this._pad&&this._pad.block===e?this._setPad(t?{block:e,page:t}:this._lastPad(e)):(this._openAt={block:e,page:t},await this._go(`/bloco/${e}`)),t==="new"&&this.updateComplete.then(()=>{let o=this.renderRoot.querySelector("textarea.ink");o&&o.focus({preventScroll:!0})})}_view(){let e=(this._path||"").replace(/\/+$/,""),t;return(t=e.match(/^\/bloco\/([a-z0-9]+)$/i))?{name:"block",id:t[1]}:e==="/blocos"?{name:"shelf"}:e==="/buscar"?{name:"search"}:e==="/mais"?{name:"more"}:e==="/graficos"?{name:"graficos"}:e==="/relatorio"?{name:"relatorio"}:e==="/categorias"?{name:"categorias"}:e==="/sobre"?{name:"sobre"}:(t=e.match(/^\/config(?:\/(integracoes|dados|aparencia|opcoes))?$/))?{name:"config",tab:t[1]||"integracoes"}:{name:"now"}}async _go(e,t=!1,a=null){this._sheet&&this._closeSheet(),this._buscaSaiu(),this._popping&&await this._popping;let o=!t&&!!(history.state&&history.state.rvPeek&&!history.state.rvSheet),s=(history.state&&history.state.rvDepth||0)+(t||o?0:1),r={...a||{},rvDepth:s,rvPath:e};t||o?history.replaceState(r,""):history.pushState(r,""),this._path=e,this._enterView();let n=this.renderRoot&&this.renderRoot.querySelector("main");n&&n.scrollTo({top:0,behavior:"instant"})}_back(){history.state&&history.state.rvDepth>0?history.back():this._go("",!0)}_openFromMenu(e){this._haptic("light"),this._go(e,!1,{rvUp:!0})}_openReport(){this._view().name!=="relatorio"&&this._go("/relatorio")}_repQuery(e){let t=se.get(ui,{})||{},a=new URLSearchParams;return e&&a.set("parte","1"),t.categoria&&(t.categoria==="sem"||this._cat(t.categoria))&&a.set("categoria",t.categoria),t.bloco&&this._block(t.bloco)&&a.set("bloco",t.bloco),e&&a.set("tema",this._dark?"escuro":"claro"),a.set("cor",this._accent().fill),a.toString()}_repEscolher(e,t){let a={...se.get(ui,{})||{}};a[e]=t||"",e==="categoria"&&(a.bloco=""),se.set(ui,a),this.requestUpdate()}_repLoad(){if(this._view().name!=="relatorio"||!Gt(this._data)){this._repKey=null,this._repErro="";return}let e=a=>`<style>p{margin:16px 0;color:var(--rv-text-2,#888)}</style><p>${a}</p>`;if(!this.api.reportUrl){this._repKey!=="previa"&&(this._repKey="previa",this._repHtml=e("Na pr\xE9via, o relat\xF3rio n\xE3o abre."),this.requestUpdate());return}let t=this._repQuery(!0);this._repKey!==t&&(this._repKey=t,this._repHtml||(this._repHtml=e("Abrindo o relat\xF3rio\u2026")),fetch(this.api.reportUrl(t)).then(a=>a.ok?a.text():Promise.reject(new Error(String(a.status)))).then(a=>{if(this._repKey!==t)return;let o=ts(a);this._repErro="",this._repHtml=a,this._repEscolhas=o.escolhas,this.requestUpdate(),this._repEmojis(o.faltam)}).catch(a=>{this._repKey===t&&(this._repErro=Ns(a,"MemorIA"),this.requestUpdate())}))}_repDeNovo(){this._repErro="",this._repKey=null,this.requestUpdate()}_histLoad(){let e=this._view().name==="graficos",t=e&&!this._histAqui;this._histAqui=e,!(!t||!this.api.historico)&&this.api.historico().then(a=>{this._hist=a,this._histFalhou=!1,this.requestUpdate()}).catch(()=>{this._histFalhou=!0})}_repEmojis(e){let t=e&&e.length?as(e):{};if(!Object.keys(t).length)return;let a=()=>{clearTimeout(o),this._repEsperando=!1,this.requestUpdate()},o=setTimeout(a,4e3);this._repEsperando=!0,this.requestUpdate(),fetch(new URL("relatorio/emojis",location.href),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({glifos:t})}).then(a,a)}_baixarPdf(e){if(!this.api.reportUrl)return e.preventDefault(),this._showToast("Na pr\xE9via o PDF n\xE3o \xE9 baixado.");if(this._repEsperando)return e.preventDefault();es(e)&&this._showToast("Baixando o PDF\u2026")}_renderReport(){let e=this._renderHead("Relat\xF3rio",null,!this._sideOn());if(!Gt(this._data))return d`<section class="page relatorio-tela">${e}${this._vazia("clipboard-list","Nenhuma folha",d`<p>O relatório aparece quando houver folhas escritas.</p>`,!this._allBlocks().length,!0)}</section>`;let t=this._repEscolhas,a=this.api.reportUrl?this.api.reportUrl(this._repQuery(!1)).replace(/\/relatorio\?/,"/relatorio.pdf?"):"#",o=p=>d`<option value=${p.id} ?selected=${t.bloco===p.id}>${p.nome}</option>`,s=t?t.blocos.filter(p=>p.arquivado):[],r=(p,h)=>(p.find(u=>u.id===h)||{}).nome,n=t&&([t.categoria==="sem"?"Sem categoria":r(t.categorias,t.categoria),r(t.blocos,t.bloco)].filter(Boolean).join(", ")||"Todos os blocos"),l=t?this._renderFiltros("filtros",kc,n,d`${t.categorias.length?d`<div class="field"><span class="flabel">${m("tag","lbl-ic")}Categoria</span><select class="select" aria-label="Categoria" @change=${p=>this._repEscolher("categoria",p.target.value)}>
                <option value="" ?selected=${!t.categoria}>Todas as categorias</option>
                ${t.categorias.map(p=>d`<option value=${p.id} ?selected=${t.categoria===p.id}>${p.nome}</option>`)}
                ${t.sem?d`<option value="sem" ?selected=${t.categoria==="sem"}>Sem categoria</option>`:v}
              </select></div>`:v}
          <div class="field"><span class="flabel">${m("notebook","lbl-ic")}Bloco</span><select class="select" aria-label="Bloco" @change=${p=>this._repEscolher("bloco",p.target.value)}>
            <option value="" ?selected=${!t.bloco}>${t.categoria?"Todos os blocos dela":"Todos os blocos"}</option>
            ${t.blocos.filter(p=>!p.arquivado).map(o)}
            ${s.length?d`<optgroup label=${`Arquivados (${s.length})`}>${s.map(o)}</optgroup>`:v}
          </select></div>`):v,c=t?t.categorias.length?3:2:1;return d`<section class="page relatorio-tela">
      ${e}
      <div class="panel alto-lista rep-tools" style=${`--n:${c}`}>
        ${l}
        <a class="btn primary" href=${a} download=${t&&t.pdf||"anotacoes.pdf"} aria-disabled=${this._repEsperando?"true":"false"} @click=${p=>this._baixarPdf(p)}>${m("download")}Baixar PDF</a>
      </div>
      ${this._repErro?js(this._repErro,()=>this._repDeNovo()):d`<rel-corpo class="rep-corpo" .html=${this._repHtml||""}></rel-corpo>`}
    </section>`}_fromMenu(){return ta.includes(this._view().name)&&!!(history.state&&history.state.rvUp)}_toMenu(){this._fromMenu()?history.back():this._go("/mais",!0)}_onSwipeStart(e){this._sw=this._sheet||this._cam||this._turn?null:xr(e,".pad")}_onSwipeEnd(e){let t=_r(e,this._sw);if(this._sw=null,!t||this._sheet||this._cam)return;let a=[["now",""],["shelf","/blocos"],["search","/buscar"],["more","/mais"]],o=this._view().name;if(o==="block"){if(t>0)return;this._haptic("light"),this._back();return}if(ta.includes(o)){if(t>0)return;this._haptic("light"),this._toMenu(),oi(this,"more",t);return}let s=a.findIndex(([n])=>n===o),r=s+t;s<0||r<0||r>=a.length||(this._haptic("light"),this._goTab(a[r][1]),oi(this,a[r][0],t))}_popEntry(e,t=1){if(!(history.state&&history.state[e]))return Promise.resolve();let a=new Promise(o=>{let s=()=>{clearTimeout(r),this._popWaiters=(this._popWaiters||[]).filter(n=>n!==s),this._popping===a&&(this._popping=null),o()},r=setTimeout(s,600);this._popWaiters=[...this._popWaiters||[],s]});return this._popping=a,history.go(-t),a}_goTab(e){let t=this._view().name;if(ta.includes(t)){if(e==="/mais")return this._toMenu();if(e!==""&&this._fromMenu()){this._afterPop=e,history.back();return}}if(e===""){if(t==="now"){this._peek&&this._backToNow();let o=this.renderRoot.querySelector("main");o&&o.scrollTo({top:0});return}let a=history.state&&history.state.rvDepth||0;a>0?history.go(-a):this._go("",!0);return}if(e==="/blocos"&&t==="block"){this._go(e,!0);return}this._go(e,t!=="now")}_overWant(){return!!(this._sheet&&(this._rec||this._chatRec||this._sheet==="chat"&&kr()))}_overSync(){if(!this._sheet||this._cam)return;let e=!!(history.state&&history.state.rvOver),t=this._overWant();if(t&&!e)try{history.pushState({...history.state||{},rvOver:!0},"")}catch{}else!t&&e&&!this._overPop&&(this._overPop=!0,history.back())}_onPopState(){if(this._sobra=!1,this._overPop){this._overPop=!1;for(let a of[...this._popWaiters||[]])a();return}if(this._passo&&!(history.state&&history.state.rvStep)&&(this._passo=!1,this._sheet==="new"&&history.state&&history.state.rvSheet&&!this._cam)){if(this._sair)return this._sairDescartar();this._stopVoice(),this._importToken=0,this._setForm({step:"pick",error:null,note:null,rec:"off"});for(let a of[...this._popWaiters||[]])a();return}if(this._sheet&&history.state&&history.state.rvSheet&&!history.state.rvOver&&!this._cam&&this._overWant()){let a=!!this._rec;a&&this._stopVoice(),this._chatRec&&this._chatMicCancel(),Wa(),a&&this._form&&this._form.step==="voice"&&this._setForm({rec:"off"}),this.requestUpdate();for(let o of[...this._popWaiters||[]])o();return}if(this._sheet&&!this._parentSheet&&(this._guardaPula||!(history.state&&history.state.rvSheet))&&!this._cam&&this._guardaPop()){for(let a of[...this._popWaiters||[]])a();return}if(this._cam&&!(history.state&&history.state.rvCam)&&this._closeCamera(!0),this._parentSheet&&!(history.state&&history.state.rvSub)){let a=this._parentSheet;this._parentSheet=null,this._sheet&&history.state&&history.state.rvSheet&&(this._sheet=a.sheet,this._form=a.form)}this._sheet&&!(history.state&&history.state.rvSheet)&&(this._stopVoice(),this._chatStop(),this._sheet=null,this._form=null),this._peek&&!(history.state&&history.state.rvPeek)&&!this._sheet&&this._peekOff(),this._sel&&!(history.state&&history.state.rvSel)&&!this._sheet&&(this._sel=null);let e=history.state&&history.state.rvPath||"";if(e!==this._path){this._path=e;let a=this._view();a.name==="block"&&this._data&&!this._block(a.id)?this._go("/blocos",!0):this._enterView()}for(let a of[...this._popWaiters||[]])a();let t=this._afterPop;this._afterPop=null,t!=null&&this._go(t,!0)}async _openSheet(e,t=null){let a=!!this._sheet;if(!a&&this._popping&&await this._popping,this._sheet=e,this._form=t,this._falta="",this._guardaAbriu(),!a&&matchMedia("(hover: hover) and (pointer: fine)").matches&&this.updateComplete.then(()=>{let o=this.renderRoot&&this.renderRoot.querySelector(".sheet");o&&!o.contains(this.renderRoot.activeElement)&&o.focus({preventScroll:!0})}),!a)try{history.pushState({...history.state||{},rvSheet:!0},"")}catch{}}_closeSheet(){if(!this._sheet)return Promise.resolve();this._releaseImages(),this._stopVoice(),this._sheet==="chat"&&this._chatStop();let e=!!this._parentSheet,t=!!(history.state&&history.state.rvStep);this._parentSheet=null,this._passo=!1,this._sheet=null,this._form=null;let a=this._sobra&&!t;return this._sobra=!1,this._popEntry("rvSheet",(e?2:1)+(t||a?1:0)+(history.state&&history.state.rvOver?1:0))}_passoEntra(e=!1){if(this._sheet!=="new"||history.state&&history.state.rvStep)return;let t={...history.state||{},rvStep:!0,rvOver:!1,rvCam:!1};try{e||this._sobra?history.replaceState(t,""):history.pushState(t,""),this._passo=!0}catch{}this._sobra=!1}_sobraSai(){this._sobra&&(this._sobra=!1,history.state&&history.state.rvSheet&&!history.state.rvStep&&history.back())}_openSubSheet(e,t){if(!this._sheet)return this._openSheet(e,t);this._parentSheet={sheet:this._sheet,form:this._form},this._sheet=e,this._form=t;try{history.pushState({...history.state||{},rvSheet:!0,rvSub:!0},"")}catch{}}_sheetBack(){this._parentSheet&&history.state&&history.state.rvSub?history.back():this._fechar()}_guardaSalvar(e){return{block:"_saveBlockSheet",category:"_saveCategorySheet",bulk:"_applyBulk",pagemenu:"_savePageMenu",new:"_salvarNova"}[e]||null}_mudou(){return this._sheet==="new"?!!this._guarda&&!!this._textoDaNova().trim():super._mudou()}_textoDaNova(){let{result:e,text:t}=this._form||{};return e||t||""}_salvarNova(){return this._importToken=0,this._createFromText(this._textoDaNova())}_openConfirm(e){return this._openSubSheet("confirm",e)}_setForm(e){this._falta&&this._falta in e&&(this._falta=""),this._form={...this._form,...e}}async _recusar(e){this._falta=e,await this.updateComplete,wi(this.renderRoot&&this.renderRoot.querySelector(`.sheet [data-obrigatorio="${e}"]`))}_haptic(e){this.env&&this.env.haptic&&this.env.haptic(e)}_showToast(e,t=null){clearTimeout(this._toastTimer),this._toast={text:e,action:t,id:Date.now()},this._toastTimer=setTimeout(()=>this._toast=null,t?5e3:2600)}_userName(){let e=pi();return(this._user&&this._user.name||e&&e.user&&e.user.name||"").trim().split(/\s+/)[0]}_aiOn(){return this._app("ai_off",!1)!==!0}_aiEff(){return this._aiOn()?this._ai||{}:{ready:!1,images:!1,entities:[],off:!0}}async _setAiOn(e){await this._saveSettings({app:{ai_off:e?null:!0}}),e&&(this._refreshAi(),this._loadVoice(!0))}async _loadVoice(e=!1){if(!(!this.api||!this.api.voiceStatus)){try{this._voice=await this.api.voiceStatus(e)}catch(t){this._voice={ready:!1,fora:!0,reason:t.message}}this.requestUpdate()}}async _chooseVoice(e){await this._saveSettings({app:{voice_engine:e||null}}),await this._loadVoice(!0),this._showToast("Fala para texto atualizada")}_renderMicBtn(){return!this._aiOn()||!this._voice||!this._voice.ready?v:d`<button class="mic-top" aria-label="Falar: adicionar folha falando" title="Falar" @click=${()=>this._openNew("voice")}>${m("mic")}<span class="top-lbl">Falar</span></button>`}async _startVoice(){if(this._rec||!this._form)return;this._setForm({step:"voice",rec:"starting",secs:0,level:0,error:null});let e=new Et(t=>this._voiceLevel=t);this._rec=e;try{await e.start()}catch(t){e.cancel(),this._rec===e&&(this._rec=null),this._form&&this._form.step==="voice"&&this._setForm({rec:"off",error:Xa(t)});return}if(this._rec!==e||!this._form||this._form.step!=="voice")return e.cancel();this._setForm({rec:"on"}),clearInterval(this._recTimer),this._recTimer=setInterval(()=>{if(this._rec!==e)return clearInterval(this._recTimer);let t=e.seconds();this._setForm({secs:t,level:this._voiceLevel||0}),t>=120&&this._finishVoice()},120)}_stopVoice(){clearInterval(this._recTimer),this._rec&&this._rec.cancel(),this._rec=null}async _finishVoice(){let e=this._rec;if(!e)return;clearInterval(this._recTimer),this._rec=null;let t=e.stop();if(t.length<16e3*.4){this._setForm({rec:"off",error:"N\xE3o ouvi nada. Toque no microfone e fale."});return}let a=this._importToken=Date.now();this._setForm({step:"loading",error:null,prevStep:"voice",loadingText:"Transcrevendo o que voc\xEA disse\u2026"});try{let o=await this.api.voiceText(t);if(this._importToken!==a||this._sheet!=="new")return;this._setForm({text:o.text,heard:o.text,result:""}),this._readText(!0)}catch(o){if(this._importToken!==a||this._sheet!=="new")return;this._setForm({step:"voice",rec:"off",error:o.message||"N\xE3o consegui transcrever."})}}_renderVoiceStep(e){let t=this._form,a=t.rec==="on",o=Math.floor((t.secs||0)/60),s=String(Math.floor((t.secs||0)%60)).padStart(2,"0"),r=this._block(t.target);return d`
      ${e}
      <div class="voice ${a?"on":""}">
        <button class="voice-mic" style="--lvl:${a?(t.level||0).toFixed(2):0}" aria-label=${a?"Pronto: usar o que falei":"Come\xE7ar a falar"} @click=${()=>a?this._finishVoice():this._startVoice()}>
          <span class="voice-ring"></span>${m(a?"check":"mic")}
        </button>
        <div class="voice-state">${a?d`<b>Ouvindo…</b> <span class="voice-time">${o}:${s}</span>`:t.rec==="starting"?"Abrindo o microfone\u2026":"Toque no microfone e fale"}</div>
        <p class="voice-hint">${a?"Toque de novo quando terminar.":d`Por exemplo: <i>“Reunião de sexta: levar o orçamento e confirmar o horário com a Ana”</i>.`}</p>
        ${r?d`<p class="voice-hint">Vai para <b>${r.name}</b> (dá para trocar na revisão).</p>`:v}
      </div>
      ${t.error?d`<div class="imp-error">${m("circle-alert")}<span>${t.error}</span></div>`:v}
      <div class="sheet-actions">
        <button class="btn primary" ?disabled=${!a} @click=${()=>this._finishVoice()}>${m("sparkles")}Pronto</button>
      </div>
    `}_renderVoicePanel(){let e=this._voice,t=this._app("voice_engine","")||"",a=e&&e.options||[],o=!e||this._voiceChecking,s=o?"off":e.ready&&!e.missing?"ok":e.ready?"warn":"bad",r=o?"Verificando\u2026":e.ready?"Pronto para ouvir":"Sem fala para texto",n=o?"":e.ready?`Transcreve com ${e.name}.${e.missing?" O escolhido n\xE3o foi encontrado: usando o autom\xE1tico.":""}`:e.reason||"",l=async()=>{this._voiceChecking=!0,this.requestUpdate(),await this._loadVoice(!0),this._voiceChecking=!1,this.requestUpdate()};return d`<div class="panel" id="falar">
      ${this._secHead("mic","Falar","Quem transforma a sua fala em texto, na Conversa.")}
      <div class="ai-state ${s}"><span class="dot"></span><div><b>${r}</b>${n?d`<span>${n}</span>`:v}</div></div>
      ${a.length||t?d`<label class="field">
            <span class="flabel">${m("mic","lbl-ic")}Fala para texto</span>
            <select class="select" aria-label="Fala para texto" @change=${c=>this._chooseVoice(c.target.value)}>
              <option value="" ?selected=${!t}>Automático${e&&e.auto?`: ${e.auto.name}`:""}</option>
              ${a.map(c=>d`<option value=${c.id} ?selected=${c.id===t}>${c.name}</option>`)}
              ${t&&!a.some(c=>c.id===t)?d`<option value=${t} selected>${t} (não encontrado)</option>`:v}
            </select>
          </label>`:v}
      <div class="ai-actions"><button class="btn outline" ?disabled=${o} @click=${l}>${m("rotate-ccw")}Verificar de novo</button></div>
      ${e&&!e.ready&&!e.fora?d`<div class="steps-box">
            <b>Como configurar</b>
            <ol class="steps">
              <li>Com o <a class="site" href="https://www.nabucasa.com/" target="_blank" rel="noopener noreferrer">Home Assistant Cloud</a>, a fala para texto já vem pronta.</li>
              <li>Sem ele, instale o app Whisper e aceite a integração que o Home Assistant oferecer. Ele é de graça e roda em casa.</li>
              <li>Volte aqui, toque em Verificar de novo e escolha o motor na lista.</li>
            </ol>
          </div>`:v}
    </div>`}async _loadUsage(){if(this.api.usage){try{this._usage=await this.api.usage()}catch{this._usage=null}this.requestUpdate()}}_renderUsage(){let e=this._ai||{};return zr({u:this._usage,day:this._usageDay,onDay:t=>(this._usageDay=t,this.requestUpdate()),head:this._secHead("chart-column","Uso da IA","Quantas vezes o app usou a IA, dia a dia."),app:"MemorIA",using:[e.using&&e.using.id,e.photos&&e.photos.id],names:Object.fromEntries((e.entities||[]).map(t=>[t.id,t.name])),kinds:Ir})}async _refreshAi(e=!0){if(!(!e&&Date.now()-this._aiAt<6e4)){this._aiChecking=!0,this.requestUpdate();try{this._ai=await this.api.aiStatus()}catch(t){this._ai={...this._ai,ready:!1,images:!1,reason:t.message}}this._aiAt=Date.now(),this._aiChecking=!1,this.requestUpdate()}}async _chooseAi(e,t="ai_entity"){await this._saveSettings({app:{[t]:e}}),await this._refreshAi(),this._showToast("IA do app atualizada")}_openAiSettings(){this._closeSheet(),this._go("/config",this._view().name!=="now").then(()=>this.updateComplete.then(()=>{let e=this.renderRoot.querySelector("#leitura-ia");e&&e.scrollIntoView({block:"start",behavior:"smooth"})}))}async _loadBackups(){try{this._backups=await this.api.backups()}catch(e){this._backups={available:!1,error:e.message,backups:[]}}this.requestUpdate()}async _createBackup(){this._busy="backup",this.requestUpdate();try{let e=await this.api.createBackup();this._showToast("Backup criado"),this._haptic("success"),await this._loadBackups()}catch(e){this._showToast(`N\xE3o consegui criar o backup. ${e.message}`)}this._busy=null,this.requestUpdate()}_export(e,t){this.api.exportUrl(e)||(t.preventDefault(),this._showToast("Na pr\xE9via os arquivos n\xE3o s\xE3o baixados."))}_pickImport(){let e=this.renderRoot.querySelector("#mm-import");e&&(e.value="",e.click())}_onImportFile(e){let t=e.target.files&&e.target.files[0];e.target.value="",t&&this._openConfirm({title:"Importar arquivo?",text:`Os blocos e folhas de agora s\xE3o trocados pelos de \u201C${ye(t.name,40)}\u201D. Antes, o app guarda uma c\xF3pia do que existe hoje em Vers\xF5es anteriores.`,label:"Importar",run:async()=>{this._closeSheet();try{let a=await this.api.importFile(t);this._haptic("success"),this._showToast(`Importado: ${le(a.blocks,"bloco","blocos")} e ${le(a.pages,"folha","folhas")}`)}catch(a){this._showToast(`N\xE3o consegui importar. ${a.message}`)}}})}_confirmRestoreBackup(e){this._openConfirm({title:"Restaurar este backup?",text:`Os blocos e folhas de agora s\xE3o trocados pelos do backup de ${this._dateTime(e.date)}. Antes, o app guarda uma c\xF3pia do que existe hoje.`,label:"Restaurar",run:async()=>{this._closeSheet();try{let t=await this.api.restoreBackup(e.name);this._showToast(`Backup restaurado: ${le(t.pages,"folha","folhas")}`)}catch(t){this._showToast(t.message)}}})}async _openVersions(){this._openSheet("versions",{list:null,error:null});try{let e=await this.api.versions();this._sheet==="versions"&&this._setForm({list:e})}catch(e){this._sheet==="versions"&&this._setForm({error:e.message})}}_confirmRestoreVersion(e){this._openConfirm({title:"Restaurar esta vers\xE3o?",text:`Os blocos e folhas de agora s\xE3o trocados pelos de ${this._dateTime(e.when)}. Antes, o app guarda uma c\xF3pia do que existe hoje.`,label:"Restaurar",run:async()=>{this._closeSheet();try{await this.api.restoreVersion(e.name),this._showToast("Vers\xE3o restaurada")}catch(t){this._showToast(t.message)}}})}_confirmErase(){let e=this._data;this._openConfirm({title:"Apagar tudo?",text:`Saem ${le(e.blocks.length,"bloco","blocos")} e ${le(e.pages.length,"folha","folhas")}.`,label:"Apagar tudo",danger:!0,run:async()=>{this._closeSheet();try{await this.api.eraseAll(),this._showToast("Tudo apagado. Uma c\xF3pia ficou em Vers\xF5es anteriores.")}catch(t){this._showToast(t.message)}}})}_dateTime(e){let t=new Date(e),a=o=>String(o).padStart(2,"0");return`${a(t.getDate())}/${a(t.getMonth()+1)}/${t.getFullYear()} \xE0s ${a(t.getHours())}:${a(t.getMinutes())}`}_openBlockSheet(e,t={}){let a=e||null,o=this._cat(this._shelfCat());this._openSheet("block",{id:a?a.id:null,de:a,name:a?a.name:t.name||"",color:a?a.color:Po(this._data.blocks,at.map(s=>s.id),"lilas"),paper:a?a.paper:"pautado",periods:a?[...a.periods||[]]:[],times:a?[...a.times||[]]:[],dur:a&&a.dur||0,category:a?a.category||"":o&&!o.inactive?o.id:"",newCat:null,owner:a?a.owner||"":this._novoDono(),archived:!!(a&&a.archived),nbAuto:!!(a&&a.nb_auto),nb:!!a&&(a.nb===!0||a.nb_auto===!0),rooms:a?[...a.rooms||[]]:[],equips:a?[...a.equips||[]]:[...t.equips||[]],eqQ:"",eqAdding:!1}),this._loadPeople(),a||this.updateComplete.then(()=>{let s=this.renderRoot.querySelector(".sheet input[type=text]");s&&s.focus()})}async _loadPeople(){if(this.api.people)try{let e=await this.api.people();Array.isArray(e.people)&&(this._people=e.people),Array.isArray(e.pessoas)&&(this._pessoas=e.pessoas),(e.person||"")!==this._me()&&(this._user={...this._user,person:e.person||""},this._cache={...this._cache,data:null},this._view().name==="now"&&!this._sheet&&this._enterView()),this.requestUpdate()}catch{}}async _saveBlockSheet(e={},t=!1){let a=this._form;if(a.busy)return;let o=a.de||this._block(a.id)||{};a.id&&!("archived"in e)&&!!a.archived!=!!o.archived&&(e={...e,archived:!!a.archived});let s=!!a.id&&(o.nb===!0||o.nb_auto===!0),r=!!a.id&&!!a.nb&&!s;a.id&&!!a.nb!==s&&(e={...e,nb:!!a.nb}),a.id&&a.nb&&!!a.nbAuto!=!!o.nb_auto&&(e={...e,nb_auto:!!a.nbAuto});let n={name:(a.name||"").trim()||"Novo bloco",color:a.color,paper:a.paper,periods:a.periods,times:a.times,dur:(a.periods.length||a.times.length)&&a.dur||0,category:a.category||"",owner:Ut(a.owner||""),...this._roomsOn()&&this._invRooms().length?{rooms:a.rooms||[]}:{},...this._equipsOn()&&this._invItems().length?{equips:a.equips||[]}:{},...e};a.id&&(n.id=a.id),this._setForm({busy:!0});try{if(a.newCat!=null&&a.newCat.trim()){let u=a.newCat.trim(),g=this._cats().find(_=>Re(_.name).trim()===Re(u)),x=g&&!g.inactive?g:g?await this.api.saveCategory({id:g.id,inactive:!1}):await this.api.saveCategory({name:u,color:this._cats().some(_=>_.color===a.color)?this._freeCatColor():a.color});x!==g&&this._putCategory(x),n.category=x.id,this._setForm({category:x.id,newCat:null})}let l=u=>!u||u.length===0;if(a.id&&a.de)for(let u of Object.keys(n))u!=="id"&&(JSON.stringify(n[u])===JSON.stringify(o[u])||l(n[u])&&l(o[u]))&&delete n[u];let c=await this.api.saveBlock(n);if(t&&!a.id){this._onEvent({kind:"block",block:c}),this._openBlockSheet(null),this._form={...this._form,category:n.category,owner:a.owner||"",paper:a.paper},this._abriuOutro(c.name);return}let p=this._janelaEst,h=!a.id&&!!this.janela&&!!p&&p.depois==="folha";h?p.trocando=!0:this._janelaSalvou(c.name),await this._closeSheet(),this._onEvent({kind:"block",block:c}),this._haptic("success"),"archived"in e?this._afterArchive(c,!!e.archived):a.id?this._showToast("Bloco salvo"):h?(p.depois=null,await this._openNew("pick",c.id),p.trocando=!1):this.janela||this._openPage(c.id,"new"),r&&await this._nbMandar(c.id)}catch(l){this._sheet==="block"&&this._setForm({busy:!1}),this._showToast(`N\xE3o consegui salvar o bloco: ${l.message}`)}}_afterArchive(e,t){if(!t)return this._showToast("Bloco de volta aos blocos");let a=this._view();a.name==="block"&&a.id===e.id&&this._go("/blocos",!0),this._showToast("Bloco arquivado",{label:"Desfazer",run:()=>this._setArchived(e,!1)})}async _setArchived(e,t){try{let a=await this.api.saveBlock({id:e.id,archived:t});this._onEvent({kind:"block",block:a}),this._haptic("success"),this._afterArchive(a,t)}catch(a){this._showToast(`N\xE3o consegui ${t?"arquivar":"desarquivar"}: ${a.message}`)}}_confirmDeleteBlock(){let e=this._form,t=this._block(e.id);if(!t)return;let a=this._pagesOf(t.id).length;this._openConfirm({title:`Apagar \u201C${ye(t.name,24)}\u201D?`,text:a>1?`As ${a} folhas deste bloco tamb\xE9m ser\xE3o apagadas.`:a?"A folha deste bloco tamb\xE9m ser\xE1 apagada.":"Este bloco est\xE1 vazio.",label:"Apagar bloco",danger:!0,run:async()=>{this._closeSheet();try{await Promise.all(this._pagesOf(t.id).map(o=>this._flushSave(o.id))),await this.api.deleteBlock(t.id),this._tiraBloco(t.id,!0),this._showToast("Bloco apagado",{label:"Desfazer",run:()=>this._desfazApagarBloco(t.id)})}catch(o){this._showToast(`N\xE3o consegui apagar: ${o.message}`)}}})}async _desfazApagarBloco(e){try{this._onEvent({kind:"block_restored",...await this.api.restoreBlock(e)}),this._haptic("success"),this._showToast("Bloco de volta aos blocos")}catch(t){this._showToast(`N\xE3o consegui desfazer: ${t.message}`)}}_freeCatColor(){return Po(this._cats(),at.map(e=>e.id),"grafite")}_openCategorySheet(e){this._openSheet("category",{id:e?e.id:null,name:e?e.name:"",color:e?e.color:this._freeCatColor(),inactive:!!(e&&e.inactive)}),e||this.updateComplete.then(()=>{let t=this.renderRoot.querySelector(".sheet input[type=text]");t&&t.focus()})}_putCategory(e){this._onEvent({kind:"category",category:e})}async _saveCategorySheet(e=!1){let t=this._form,a=(t.name||"").trim();if(!t.busy){if(!a)return this._recusar("name");this._setForm({busy:!0});try{let o=await this.api.saveCategory({...t.id?{id:t.id,inactive:!!t.inactive}:{},name:a,color:t.color});if(this._putCategory(o),e&&!t.id){this._openCategorySheet(null),this._abriuOutro(o.name);return}this._janelaSalvou(o.name),this._closeSheet(),this._haptic("success"),this._showToast(t.id?"Categoria salva":"Categoria criada")}catch(o){this._sheet==="category"&&this._setForm({busy:!1}),this._showToast(o.message)}}}_confirmDeleteCategory(){let e=this._cat(this._form.id);if(!e)return;let t=this._data.blocks.filter(a=>a.category===e.id).length;this._openConfirm({title:t?`Inativar \u201C${ye(e.name,24)}\u201D?`:`Apagar \u201C${ye(e.name,24)}\u201D?`,...t?{icon:"eye-off"}:{},text:t?`Est\xE1 em ${t===1?"1 bloco":`${t} blocos`}: vai para Inativas e sai da escolha dos blocos novos. Os blocos continuam na categoria.`:"Nenhum bloco usa esta categoria.",label:t?"Inativar":"Apagar categoria",danger:!t,run:async()=>{this._closeSheet();try{let a=await this.api.deleteCategory(e.id);if(a&&a.inativa)return this._putCategory(a.category),this._showToast("Categoria inativa");this._onEvent({kind:"category_deleted",id:e.id}),se.get(qt,"")===e.id&&se.set(qt,""),this._showToast("Categoria apagada")}catch(a){this._showToast(`N\xE3o consegui apagar: ${a.message}`)}}})}async _saveSettings(e){let t={periods:this._data.periods,app:this._data.app},a={...this._data.app,...e.app||{}},o={...this._data.periods,...e.periods||{}};this._data={...this._data,app:a,periods:o};try{let s=await this.api.saveSettings(e);this._data={...this._data,...s}}catch(s){this._data={...this._data,...t},this._showToast(`N\xE3o consegui salvar: ${s.message}`)}this._tick()}_whenParts(e,t=!0){let a=je(this._data),o=[];for(let s of e.periods||[]){let r=sa(s);r&&o.push({icon:r.icon,label:r.label,time:a[s]})}for(let s of e.times||[])o.push({icon:"clock",label:s,time:s});if(t){let s=this._pagesOf(e.id).filter(r=>(r.times||[]).length).length;s&&o.push({icon:"pin",label:le(s,"trecho","trechos")})}return o}async _openPageMenu(e=null){let t=this._pad;e&&t&&t.page!==e&&(this._rollOpen(t.block,e),await this.updateComplete);let a=this._pad,o=a&&a.page!=="new"?this._page(a.page):null;o&&this._openSheet("pagemenu",{page:o.id,times:[...o.times||[]],dur:o.dur||0,block:o.block})}async _savePageMenu(){let e=this._form,t=e&&this._page(e.page);if(!t)return this._closeSheet();let a=[...new Set((e.times||[]).map(Ye).filter(Boolean))].sort(),o={};if(a.join()!==(t.times||[]).toSorted().join()&&(o.times=a),(e.dur||0)!==(t.dur||0)&&(o.dur=a.length&&e.dur||0),Object.keys(o).length&&(await this._savePageMeta(t.id,o),this._tick()),e.block&&e.block!==t.block)return this._movePage(t.id,e.block);this._closeSheet(),this._showToast("Folha salva")}async _setPageDur(e,t){await this._savePageMeta(e,{dur:t}),this._tick()}_durPick(e,t){let a=e&&!yo.includes(e),o=n=>n.closest(".field").querySelectorAll("select.tp-box"),s=n=>{let[l,c]=o(n.currentTarget);l.value="",c.value="",this._dpHour="",window.__selectSheet&&window.__selectSheet.open&&window.__selectSheet.open(l)},r=Number(this._dpHour||0);return d`<div class="field">
      <span class="flabel" id="dur-l">${m("hourglass","lbl-ic")}Fica no Agora</span>
      <div class="chip-row grid dur-pick" data-sc-grade role="radiogroup" aria-labelledby="dur-l">
        ${yo.map(n=>d`<button class="pick ${e===n?"on":""}" role="radio" aria-checked=${e===n?"true":"false"} @click=${()=>t(n)}>${m(n?"hourglass":"arrow-right-left")}<span>${n?wa(n):"At\xE9 o pr\xF3ximo"}</span></button>`)}
        <button class="pick ${a?"on":""}" role="radio" aria-checked=${a?"true":"false"} @click=${s}>${m(a?"hourglass":"plus")}<span>${a?wa(e):"Outro tempo"}</span></button>
      </div>
      <select class="tp-box" tabindex="-1" aria-label="Horas" @change=${n=>{this._dpHour=n.target.value,this.requestUpdate();let l=o(n.target)[1];this.updateComplete.then(()=>window.__selectSheet&&window.__selectSheet.open(l))}}><option value="" hidden selected></option>${Array.from({length:25},(n,l)=>d`<option value=${l}>${l} h</option>`)}</select>
      <select class="tp-box" tabindex="-1" aria-label="Minutos" @change=${n=>{let l=Number(this._dpHour||0)*60+Number(n.target.value||0),[c,p]=o(n.target);c.value="",p.value="",l>=5&&l<=1440&&t(l)}}><option value="" hidden selected></option>${(r===24?[0]:Array.from({length:12},(n,l)=>l*5)).filter(n=>r||n).map(n=>d`<option value=${n}>${wa(r*60+n)}</option>`)}</select>
    </div>`}async _setPageTimes(e,t){let a=[...new Set(t.map(Ye).filter(Boolean))].sort();await this._savePageMeta(e,{times:a}),this._tick()}async _movePage(e,t){let a=this._page(e),o=this._block(t);if(!a||!o||a.block===t)return;let s=a.block,r=this._pagesOf(s),n=r.indexOf(a),l=r[n-1]||r[n+1];this._closeSheet();let c=this._pad&&this._pad.page===e;if(c&&(this._pad={block:s,page:l?l.id:"new"}),!await this._savePageMeta(e,{block:t})){c&&(this._pad={block:s,page:e});return}this._showToast(`Folha movida para ${ye(o.name,22)}`,{label:"Ver",run:()=>this._openPage(t,e)})}_confirmDeletePage(e){let t=this._page(e);t&&this._openConfirm({title:"Apagar esta folha?",text:t.text.trim()?`\u201C${ye(Ie(Pe(t.text)),60)}\u201D ser\xE1 apagada.`:"A folha em branco ser\xE1 apagada.",label:"Apagar folha",danger:!0,run:()=>{this._closeSheet();let a={...this._page(e)||t};this._deletePage(e)&&(this._haptic("medium"),this._showToast("Folha apagada",{label:"Desfazer",run:()=>this._desfazApagar(a)}))}})}_openLinkSheet(e){this._openSubSheet("link",{page:e,url:"",name:"",error:""}),this.updateComplete.then(()=>{let t=this.renderRoot.querySelector('.sheet textarea[aria-label="Link"]');t&&t.focus()})}_renderLinkSheet(){let e=this._form;return d`
      ${this._sheetHead("Adicionar link")}
      <label class="field">
        <span class="flabel">${m("link","lbl-ic")}Link</span>
        <textarea class="grow" rows="1" inputmode="url" autocomplete="off" autocapitalize="off" spellcheck="false" .value=${e.url} placeholder="https://…" aria-label="Link" @input=${t=>this._setForm({url:t.target.value,error:""})} @keydown=${t=>Be(t)&&(t.preventDefault(),this._addLink())}></textarea>
        ${e.error?d`<span class="field-error">${e.error}</span>`:v}
      </label>
      <label class="field">
        <span class="flabel">${m("pencil","lbl-ic")}Nome</span>
        <textarea class="grow" rows="1" maxlength="120" .value=${e.name} placeholder="Ex.: Receita do bolo" aria-label="Nome do link" @input=${t=>this._setForm({name:t.target.value})} @keydown=${t=>Be(t)&&(t.preventDefault(),this._addLink())}></textarea>
      </label>
      <div class="sheet-actions">
        <button class="btn outline outro" ?disabled=${!(e.url||"").trim()} @click=${()=>this._addLink(!0)}>${m("plus")}Adicionar e abrir outro</button>
        <button class="btn primary" ?disabled=${!(e.url||"").trim()} @click=${()=>this._addLink()}>${m("plus")}Adicionar</button>
      </div>
    `}async _addLink(e=!1){let t=this._form,a=this._page(t.page);if(!a)return this._closeSheet();let o=fs(t.url);if(!o){this._setForm({error:"Esse link n\xE3o abre. Use um endere\xE7o como https://site.com.br"});return}if(this._putPage({...a,text:bs(a.text,o,t.name)}),this._queueSave(a.id,0),e)return this._setForm({url:"",name:"",error:""}),this._abriuOutro("");this._closeSheet(),this._haptic("success"),this._showToast("Link adicionado")}async _copyPage(e){let t=this._page(e);if(t){try{await navigator.clipboard.writeText(t.text),this._showToast("Texto copiado")}catch{this._showToast("N\xE3o consegui copiar")}this._closeSheet()}}_defaultTarget(){let e=this._pad,t=e&&this._block(e.block);if(t&&!t.archived)return t.id;let a=this._blocks().find(o=>this._mine(o))||this._blocks()[0];return a?a.id:null}_addHere(e){return e.name==="shelf"?this._openBlockSheet(null):e.name==="categorias"?this._openCategorySheet(null):this._openNew()}_addLabel(e){return e.name==="shelf"?"Novo bloco":e.name==="categorias"?"Nova categoria":"Adicionar"}_addRotulo(e){let t=this._addLabel(e);return t==="Adicionar"?t:`Adicionar: ${t.toLowerCase()}`}async _openNew(e="pick",t=null){let a=(t&&this._block(t)?t:null)||this._defaultTarget();if(!a){this._openBlockSheet(null);return}this._releaseImages(),this._importToken=0;let o=this._openSheet("new",{target:a,step:e==="text"?"text":e==="voice"?"voice":"pick",text:"",images:[],result:"",provider:null,error:null,note:null});return e==="voice"&&this.updateComplete.then(()=>this._startVoice()),e==="photos"&&this._pickFiles("photos"),e==="scan"&&this._openCamera(),e==="text"&&this._focusSheetText(),o}_write(){if(this.janela){this._passoEntra(),this._setForm({step:"escrever",result:"",error:null,note:null});return}let e=this._form.target;this._closeSheet(),this._openPage(e,"new")}_focusSheetText(){this.updateComplete.then(()=>{let e=this.renderRoot.querySelector(".sheet textarea");e&&e.focus()})}_pickFiles(e){let t=this.renderRoot.querySelector(e==="scan"?"#mm-scan":"#mm-photos");t&&(t.value="",t.click())}_releaseImages(){let e=this._form;if(e&&e.images)for(let t of e.images)t.url&&URL.revokeObjectURL(t.url)}_isHaAndroid(){return/Home Assistant\//.test(navigator.userAgent)&&/Android/.test(navigator.userAgent)}async _onFiles(e){let t=r=>r.type==="application/pdf"||/\.pdf$/i.test(r.name||""),a=[...e.target.files||[]].filter(r=>!r.type||r.type.startsWith("image/")||t(r)).slice(0,6);if(e.target.value="",a.some(t)&&(a=[a.find(t)]),!a.length)return this._sobraSai();this._sheet!=="new"&&await this._openNew("pick");let o=this._form.step==="review";this._setForm({step:"loading",error:null,loadingText:"Preparando as fotos\u2026",prevStep:o?"review":"pick"});let s=[];for(let r of a)if(t(r)){let{files:n}=await Ya([r]);n[0]&&s.push({mime:"application/pdf",data:n[0].data,url:"",pdf:!0,nome:n[0].nome})}else s.push(await Ho(r));this._readImages(s,o)}_readImages(e,t){if(this._sheet!=="new"||!e.length)return;t||this._passoEntra();let a=t?[...this._form.images||[],...e]:(this._releaseImages(),e);this._setForm({step:"loading",images:a,prevStep:t?"review":"pick",loadingText:e.some(o=>o.pdf)?"Lendo o PDF com IA\u2026":e.length>1?`Lendo ${e.length} fotos com IA\u2026`:"Lendo a foto com IA\u2026"}),this._runExtract({images:e,appending:t})}async _runExtract({text:e,images:t,appending:a=!1}){let o=this._importToken=Date.now(),s=()=>o===this._importToken&&this._sheet==="new",r=a?(this._form.result||"").trim():"";try{let n=await this.api.extract({text:e,images:t?t.map(({data:c,mime:p})=>({data:c,mime:p})):void 0});if(!s())return;let l=(n.text||"").trim();if(!l){let c=e?"A IA n\xE3o devolveu nada para essa mensagem.":"N\xE3o consegui ler essa foto. Tente mais de perto e com boa luz.";a?this._setForm({step:"review",note:c}):this._setForm({step:e?"text":"pick",error:c});return}this._haptic("success"),this._setForm({step:"review",result:r?`${r}

${l}`:l,provider:n.provider||null,note:null,error:null})}catch(n){if(!s())return;if(e){this._setForm({step:"review",result:e.trim(),provider:"local",note:n.code==="grande"?n.message:"A IA n\xE3o respondeu, ent\xE3o mantive o texto como veio."});return}a?this._setForm({step:"review",note:n.message||"Algo deu errado"}):this._setForm({step:"pick",error:n.message||"Algo deu errado"})}}_readText(e){let t=(this._form.text||"").trim();if(!t){this._focusSheetText();return}if(e&&this._aiEff().ready){this._setForm({step:"loading",error:null,note:null,prevStep:this._form.heard?"voice":"text",loadingText:"Organizando com IA\u2026"}),this._runExtract({text:t});return}this._createFromText(t)}async _pasteClipboard(){try{let e=await navigator.clipboard.readText();if(!e)throw new Error("empty");this._setForm({text:e,result:"",error:null})}catch{this._focusSheetText(),this._showToast("Toque e segure no campo para colar")}}_createFromText(e,t=!1){let a=this._block(this._form.target)?this._form.target:this._defaultTarget();if(!a||!e.trim())return;if(this.janela)return this._janelaCriarFolha(a,e,t);let o=Date.now(),s={id:Je(),block:a,text:e.trim(),times:[],created:o,updated:o};if(this._putPage(s),this._queueSave(s.id,0),t)return this._outroFolha(s.text);this._haptic("success"),this._closeSheet(),this._openPage(a,s.id),this._page(s.id).text===s.text&&this._showToast("Folha criada")}async _openCamera(e={}){let t=navigator.mediaDevices,a=!!e.chat;if(!t||!t.getUserMedia){if(a)return this._chatAttach("fotos");this._pickFiles("scan");return}let o=!a&&!!(this._form&&this._form.step==="review");this._cam={status:"starting",shots:[],torch:!1,torchOk:!1,appending:o,chat:a,flash:0};try{history.pushState({...history.state||{},rvCam:!0},"")}catch{}try{let s=await t.getUserMedia({audio:!1,video:{facingMode:{ideal:"environment"},width:{ideal:1920},height:{ideal:1440}}});if(!this._cam){s.getTracks().forEach(c=>c.stop());return}this._stream=s;let r=s.getVideoTracks()[0],n=r&&r.getCapabilities?r.getCapabilities():{};this._cam={...this._cam,status:"live",torchOk:!!n.torch},await this.updateComplete;let l=this.renderRoot.querySelector(".cam video");l&&(l.srcObject=s,l.play().catch(()=>{}))}catch(s){if(!this._cam)return;let r=s&&(s.name==="NotAllowedError"||s.name==="SecurityError");this._cam={...this._cam,status:"error",error:r?"Sem permiss\xE3o para usar a c\xE2mera. Libere a c\xE2mera para o app do Home Assistant nas configura\xE7\xF5es do celular, ou escolha uma foto.":"N\xE3o consegui abrir a c\xE2mera. Voc\xEA pode escolher uma foto da galeria."}}}_stopStream(){this._stream&&this._stream.getTracks().forEach(e=>e.stop()),this._stream=null}_closeCamera(e=!1){if(!this._cam)return;this._stopStream();let t=this._cam.shots||[];if(!this._cam.used)for(let a of t)URL.revokeObjectURL(a.url);this._cam=null,e||this._popEntry("rvCam")}async _toggleTorch(){let e=this._stream&&this._stream.getVideoTracks()[0];if(!e)return;let t=!this._cam.torch;try{await e.applyConstraints({advanced:[{torch:t}]}),this._cam={...this._cam,torch:t}}catch{this._cam={...this._cam,torchOk:!1}}}async _shoot(){let e=this.renderRoot.querySelector(".cam video");if(!e||!e.videoWidth||!this._cam||this._cam.shots.length>=6)return;let t=1800,a=Math.min(1,t/Math.max(e.videoWidth,e.videoHeight)),o=document.createElement("canvas");o.width=Math.round(e.videoWidth*a),o.height=Math.round(e.videoHeight*a),o.getContext("2d").drawImage(e,0,0,o.width,o.height);let s=await new Promise(n=>o.toBlob(n,"image/jpeg",.86));if(!s||!this._cam)return;let r=await Ho(s,t);this._haptic("light"),this._cam={...this._cam,shots:[...this._cam.shots,r],flash:Date.now()}}async _useShots(){if(!this._cam||!this._cam.shots.length)return;let e=this._cam.shots,t=this._cam.appending,a=this._cam.chat;if(this._cam={...this._cam,used:!0},!a&&!t&&this._sheet==="new"&&history.state&&history.state.rvCam&&!history.state.rvStep)return this._closeCamera(!0),this._passoEntra(!0),this._readImages(e,!1);if(this._closeCamera(),this._popping&&await this._popping,a)return this._chatAddShots(e);this._sheet!=="new"&&await this._openNew("pick"),this._readImages(e,t&&this._form.step==="review")}_cameraFallback(){let e=this._cam&&this._cam.appending;if(this._cam&&this._cam.chat)return this._closeCamera(),this._chatAttach("fotos");if(!e&&this._sheet==="new"&&history.state&&history.state.rvCam&&!history.state.rvStep){this._closeCamera(!0);try{history.replaceState({...history.state,rvCam:!1},""),this._sobra=!0}catch{}return this._pickFiles("scan")}this._closeCamera(),e&&this._form&&this._setForm({step:"review"}),this._pickFiles("scan")}render(){if(!this._ready)return d`<div class="root"><div class="app"><main><div class="boot-msg">${this._bootError?d`${m("circle-alert")}<span>Não consegui abrir o MemorIA: ${this._bootError}. Tentando de novo…</span>`:d`<span class="spin">${m("loader-circle")}</span><span>Abrindo o caderno…</span>`}</div></main></div></div>`;let e=this._view(),t=this._accent(),a=this._dark,o=this._accent(),s=`--rv-accent:${t.fill};--rv-accent-ink:${a?t.fill:t.ink};--rv-accent-soft:${jo(t.fill,a?.18:.14)};--rv-accent-ink-light:${t.ink};--mm-cor-app:${o.fill};`;if(this.janela)return d`<div class="root" style=${s}>
        ${this._renderSheet()} ${this._renderToast()} ${this._renderCamera()}
        <input id="mm-photos" class="sr" type="file" accept="image/*,application/pdf" ?multiple=${!this._isHaAndroid()} tabindex="-1" aria-hidden="true" @change=${n=>this._onFiles(n)} @cancel=${()=>this._sobraSai()} />
        <input id="mm-scan" class="sr" type="file" accept="image/*" capture="environment" tabindex="-1" aria-hidden="true" @change=${n=>this._onFiles(n)} @cancel=${()=>this._sobraSai()} />
      </div>`;let r;return e.name==="block"?r=this._renderBlock(e.id):e.name==="shelf"?r=this._renderShelf():e.name==="search"?r=this._renderSearch():e.name==="more"?r=this._renderMore():e.name==="config"?r=this._renderConfig():e.name==="categorias"?r=this._renderCategories():e.name==="graficos"?r=Rs(this,m):e.name==="relatorio"?r=this._renderReport():e.name==="sobre"?r=this._renderAbout():r=this._dadosNaoAbriu()?d`<section class="page">${this._renderHead("Agora",null)}</section>`:this._renderNow(),d`
      <div class="root" style=${s}>
        <div class="app">
          ${!this.env||this.env.topbar?d`<header class="topbar"><div class="title">Memor<b>IA</b></div></header>`:v}
          ${this._semConexao()?d`<div class="offline" role="status">${m("wifi-off")}<span>${this._semConexao()}</span></div>`:this._dadosFaixa()}
          ${this._renderSide(e)}
          <main @touchstart=${n=>this._onSwipeStart(n)} @touchend=${n=>this._onSwipeEnd(n)}>${r}</main>
          ${""}
          ${this._fullOn()?d`<button class="mic-top full-sair" @click=${()=>this._setFull(!1)} aria-label="Sair da tela cheia" title="Sair da tela cheia (Esc)">${m("minimize")}<span class="top-lbl">Sair da tela cheia</span></button>`:v}
          ${this._editing!=null?this._renderWriteBar():this._renderNav(e)}
        </div>
        ${this._renderSheet()} ${this._renderToast()} ${this._renderCamera()}
        <input id="mm-photos" class="sr" type="file" accept="image/*,application/pdf" ?multiple=${!this._isHaAndroid()} tabindex="-1" aria-hidden="true" @change=${n=>this._onFiles(n)} @cancel=${()=>this._sobraSai()} />
        <input id="mm-scan" class="sr" type="file" accept="image/*" capture="environment" tabindex="-1" aria-hidden="true" @change=${n=>this._onFiles(n)} @cancel=${()=>this._sobraSai()} />
        <input id="mm-import" class="sr" type="file" accept=".zip,.json,application/zip,application/x-zip-compressed,application/json" tabindex="-1" aria-hidden="true" @change=${n=>this._onImportFile(n)} />
      </div>
    `}_marca(e){return d`<button type="button" class="${e} marca" tabindex="-1" aria-label="Ir para o Agora" title="Agora" @click=${()=>this._goTab("")}>${Hr()}Memor<span>IA</span></button>`}_renderSide(e){let t=this._shelfWho(),a=this._blocks().filter(c=>this._ofWho(c,t)),o=(this._sideQ||"").trim(),s=o?a.filter(c=>yt(c.name,o)||this._pagesOf(c.id).some(p=>yt(Pe(p.text),o))):a,r=e.name==="block"&&a.some(c=>c.id===e.id),n=e.name==="block"?r?"":"shelf":e.name==="graficos"?"graficos":e.name==="relatorio"?"relatorio":ta.includes(e.name)?"more":e.name,l=(c,p,h,u,g=0)=>d`<button class="side-link" data-caminho=${p||"/"} aria-current=${n===c?"page":"false"} aria-label=${g?this._nowLabel(g):v} @click=${()=>this._goTab(p)}>${m(u)}<span>${h}</span>${g?d`<span class="side-badge">${g>99?"99+":g}</span>`:v}</button>`;return d`<aside class="side" aria-label="Navegação">
      ${this._marca("side-brand")}
      <div class="side-nav">
        ${l("now","","Agora","clock-3",this._openNow())} ${l("search","/buscar","Folhas","file-text")}
        ${l("shelf","/blocos","Blocos","library")}
        ${l("graficos","/graficos","Gr\xE1ficos","chart-column")}
        ${l("relatorio","/relatorio","Relat\xF3rio","clipboard-list")}
        ${l("more","/mais","Mais","ellipsis")}
      </div>
      ${a.length?d`<div class="side-h"><span>Blocos</span><small>${a.length}</small></div>
            ${v}
            <label class="side-busca">${m("search")}<input type="search" placeholder="Procurar" aria-label="Procurar nos blocos" .value=${this._sideQ||""} @input=${c=>this._sideQ=c.target.value} /></label>
            <div class="side-lists" data-resultados>
              ${s.length?v:d`<p class="side-vazio">${Jo}</p>`}
              ${tt(s,c=>c.id,c=>d`<button class="side-list" data-resultado data-caminho=${`/bloco/${c.id}`} aria-current=${e.name==="block"&&e.id===c.id?"page":"false"} style=${this._cv(c)} @click=${()=>this._sideOpen(c.id)}>
                  <span class="side-tile">${m("notebook")}</span><span class="sl-name">${c.name}</span><span class="sl-num">${this._pagesOf(c.id).length||""}</span>
                </button>`)}
            </div>`:v}
      <div class="side-foot">MemorIA${this._version?` ${this._version}`:""}</div>
    </aside>`}_olharHaPath(){if(window.parent===window)return;let e=null;window.addEventListener("message",t=>{if(t.source!==window.parent||t.origin&&t.origin!==location.origin||!t.data||t.data.type!=="home-assistant/properties")return;let a=String(t.data.route&&t.data.route.path||"").replace(/\/+$/,"");if(a===e||(e=a,!a))return;let o=/^\/bloco\/([a-z0-9]+)$/i.exec(a);if(o)return this._sideOpen(o[1]);let s=/^\/novo\/([a-z_]{1,20})$/.exec(a);if(s)return this._abrirNovo(s[1]);let r=a==="/agora"?"":/^\/(blocos|buscar|mais|categorias|graficos|relatorio|sobre|config(\/(integracoes|dados|aparencia|opcoes))?)$/.test(a)?a:null;r!==null&&r!==this._path&&this._go(r)});try{window.parent.postMessage({type:"home-assistant/subscribe-properties"},"*")}catch{}}_abridorDe(e){switch(e){case"folha":return this.janela&&this.janela.equipamento?()=>this._folhaDoEquip(this.janela.equipamento,this.janela.nome):()=>this._openNew();case"bloco":return()=>this._openBlockSheet(null);case"categoria":return this._catsOn()?()=>this._openCategorySheet(null):null;default:return null}}_folhaDoEquip(e,t=""){let a=(this._data.blocks||[]).filter(r=>!r.archived&&(r.equips||[]).includes(e)),o=r=>Math.max(0,...this._data.pages.filter(n=>n.block===r.id).map(n=>n.updated||n.created||0)),s=a.sort((r,n)=>o(n)-o(r))[0];return s?this._openNew("pick",s.id):(this._janelaEst&&(this._janelaEst.depois="folha"),this._openBlockSheet(null,{name:t,equips:[e]}))}_abrirNovo(e){if(!this._ready){this._novoDepois=e;return}let t=this._abridorDe(e);t&&(this._closeSheet(),t())}async _janelaAbrir(){this._janelaEst||(this._janelaEst={tipo:this.janela.tipo,aberta:!1,fim:!1});let e=this._janelaEst;if(e.aberta||e.fim)return;let t=this._abridorDe(e.tipo);if(!t)return this._janelaFim({novo:"fechou",tipo:e.tipo,erro:"tipo"});e.aberta=!0,await t(),await this.updateComplete,e.fim||Ga({novo:"pronto",tipo:e.tipo})}_janelaFim(e){let t=this._janelaEst||(this._janelaEst={tipo:this.janela.tipo,aberta:!1,fim:!1});t.fim||(t.fim=!0,Ga(e),this.requestUpdate())}_janelaAdicionou(e){this.janela&&Ga({novo:"adicionado",tipo:this.janela.tipo,...e?{nome:String(e).slice(0,80)}:{}})}_abriuOutro(e){this._haptic("success"),this._janelaAdicionou(e),this._guardaAbriu(),this.updateComplete.then(()=>{let t=this.renderRoot&&this.renderRoot.querySelector(".sheet");t&&(t.scrollTop=0)}),this._showToast("Adicionado. Pode adicionar o pr\xF3ximo.")}_janelaSalvou(e){this.janela&&this._janelaFim({novo:"salvo",tipo:this.janela.tipo,...e?{nome:String(e).slice(0,80)}:{}})}_outroFolha(e){let t=this._form.step==="escrever";this._releaseImages(),this._importToken=0;let a={text:"",images:[],result:"",provider:null,heard:null,error:null,note:null,busy:!1};!t&&history.state&&history.state.rvStep&&this._passo?(this._setForm(a),history.go(history.state.rvOver?-2:-1)):this._setForm({...a,step:t?"escrever":"pick"}),this._abriuOutro(Ie(Pe(e))||"Folha")}async _janelaCriarFolha(e,t,a=!1){if(this._form.busy)return;this._setForm({busy:!0});let o=Date.now();try{for(let[s,{texto:r}]of Ea(t.trim()).entries()){let n=await this.api.savePage({id:Je(),block:e,text:r,created:o+s});this._confirma(n),this._putPage(n)}if(a)return this._outroFolha(t.trim());this._haptic("success"),this._janelaSalvou(Ie(Pe(t.trim()))||"Folha"),this._closeSheet()}catch(s){this._sheet==="new"&&this._setForm({busy:!1}),this._showToast(`N\xE3o consegui salvar a folha: ${s.message}`)}}async _janelaFechar(){let e=this._janelaEst;if(!(!this.janela||e&&e.fim)){if(!e||!e.aberta||!this._sheet)return this._janelaFim({novo:"fechou",tipo:this.janela.tipo});if(this._sair&&this._mudou())return this._sairDescartar();this._cam&&this._closeCamera(),this._parentSheet&&await this._popEntry("rvSub"),this._fechar()}}_sideOpen(e){let t=this._view();t.name==="block"&&t.id===e||(this._closeSheet(),this._openAt={block:e,page:null},this._go(`/bloco/${e}`,t.name==="block"))}_renderNav(e){let t=(a,o,s,r,n=0)=>d`
      <button class="tab ${a.includes(e.name)?"on":""}" @click=${()=>this._goTab(o)} aria-label=${n?this._nowLabel(n):s}>${m(r)}<span>${s}</span>${n?d`<span class="badge">${n>99?"99+":n}</span>`:v}</button>
    `;return d`
      <nav>
        <div class="tabs">
          ${t(["now"],"","Agora","clock-3",this._openNow())} ${t(["search"],"/buscar","Folhas","file-text")}
          <button class="tab fab" @click=${()=>this._addHere(e)} aria-label=${this._addRotulo(e)} title=${this._addLabel(e)}>
            <span class="pill">${m("plus")}</span>
          </button>
          ${t(["shelf","block"],"/blocos","Blocos","library")} ${t(["more",...ta],"/mais","Mais","ellipsis")}
        </div>
        ${this._full&&this._wide?d`<button class="full-exit" @click=${()=>this._setFull(!1)}>${m("minimize")}<span>Sair da tela cheia</span></button>`:v}
      </nav>
    `}_renderAddTop(){let e=this._view();return d`<button class="btn nova add-top" aria-label=${this._addRotulo(e)} title=${this._addLabel(e)} @click=${()=>this._addHere(e)}>${m("plus")}Adicionar</button>`}_renderHead(e,t,a=!1,o=!1,s="",r=!1,n=v){let l=this._userName(),c=t&&t.extra?t:null;return d`<header class="brand-head">
      <div class="head-row"><p class="eyebrow">${this._marca("brand")}${l?d`<span class="sep"> · </span>Olá, ${l}`:""}</p><div class="top-acts">${this._renderChatBtn()}${this._renderMicBtn()}${r?this._renderFullBtn():v}${this._renderAddTop()}</div></div>
      ${a?d`<button class="uplink" @click=${()=>this._toMenu()}>${m("chevron-left")}Mais</button>`:v}
      ${n!==v?d`<div class="title-row"><h1 class="page-title ${o?"fit-title":""}"><span class="mais-ic page-ic" aria-hidden="true">${m(pn[s||e]||"notebook")}</span>${e}</h1>${n}</div>`:d`<h1 class="page-title ${o?"fit-title":""}"><span class="mais-ic page-ic" aria-hidden="true">${m(pn[s||e]||"notebook")}</span>${e}</h1>`}
      ${c?d`<p class="status"><span class="dot ${c.tone||""}" aria-hidden="true"></span><span>${c.text}</span>${c.extra||v}</p>`:v}
    </header>${(s||e)==="Agora"?this._dadosCard():v}`}_renderNowEmpty(e,t,a,o=!1){return d`<section class="page">
      ${this._renderHead("Agora",e,!1,!1,"",!0)}
      ${this._vazia(o?"notebook-pen":"calendar-clock",t,a,o)}
    </section>`}_vazia(e,t,a,o=!1,s=!1){return d`<div class="panel now-empty"><div class="empty"><div class="em-icon">${m(e)}</div><h3>${t}</h3>${a}</div></div>
      <div class="sheet-actions" style="padding:0">
        ${o?d`<button class="btn outline" @click=${()=>this._pickImport()}>${m("upload")}Importar backup</button>`:d`<button class="btn outline" @click=${()=>this._goTab("/blocos")}>${m("library")}Ver blocos</button>`}
        ${s&&!o?d`<button class="btn nova" @click=${()=>this._openNew()}>${m("plus")}Adicionar</button>`:d`<button class="btn nova" @click=${()=>this._openBlockSheet(null)}>${m("plus")}Novo bloco</button>`}
      </div>`}_othersTimed(){let e=t=>(t.periods||[]).length||(t.times||[]).length||this._pagesOf(t.id).some(a=>(a.times||[]).length);return this._blocks().filter(t=>t.owner&&!this._mine(t)&&e(t))}_renderNow(){let{entries:e,min:t,cur:a}=this._slot(),o=this._pad,s=o?this._block(o.block):null;if(!s){if(!this._data.blocks.length)return this._renderNowEmpty(null,"Comece um bloco",dn,!0);if(!this._blocks().some(g=>this._mine(g)))return this._renderNowEmpty(null,"Nada para agora",d`<p>Os blocos arquivados e os de outras pessoas ficam em Blocos.</p>`);if(e.length&&!a)return d`<section class="page">
          ${this._renderHead("Agora",null,!1,!1,"",!0)}
          ${this._renderTline(Ao(e,t,on),null)}
          <div class="panel now-empty now-idle"><div class="empty"><div class="em-icon">${m("calendar-clock")}</div><h3>Nada agora</h3><p>Toque num horário para espiar.</p></div></div>
        </section>`;let p=sa(vt(t,je(this._data))),h=this._othersTimed(),u=h.length===1?`${ye(h[0].name,30)} \xE9 de ${h[0].owner}: s\xF3 abre no Agora de ${h[0].owner}.`:h.length?`Os blocos de outras pessoas (${h.slice(0,3).map(g=>ye(g.name,24)).join(", ")}${h.length>3?"\u2026":""}) s\xF3 abrem no Agora delas.`:"";return this._renderNowEmpty({text:p.label,tone:"off"},"Nada com hor\xE1rio",d`<p>Um bloco ou uma folha com horário abre aqui sozinho. Escolha o horário no lápis do bloco, em Blocos, ou no ⋯ da folha.</p>${u?d`<p class="now-whose">${u}</p>`:v}`)}let r=sa(vt(t,je(this._data))),n=Ao(e,t,on),l=this._peek||a,c;return this._peek?c={text:`Espiando ${ht(this._peek.min)}`,tone:"off",extra:d`<button class="text-btn now-btn" @click=${()=>this._backToNow()}>${m("clock-3")}Voltar para agora</button>`}:a?c=null:c={text:r.label,tone:"off"},d`
      <section class="page">
        ${this._renderHead(s.name,c,!1,!0,"Agora",!0)}
        ${this._renderTline(n,a)}
        ${l&&l.entries.length>1?d`<div class="switcher">
              ${l.entries.map(p=>{let h=this._block(p.block);if(!h)return v;let u=this._keyOf(this._pickIn(l))===this._keyOf(p);return d`<button class="pick list ${u?"on":""}" style=${this._cv(h)} @click=${()=>this._choose(p)}><span class="dot"></span><span>${h.name}${p.page?" \xB7 trecho":""}</span></button>`})}
            </div>`:v}
        ${this._renderPad()}
      </section>
    `}_renderTline(e,t){let a=e.filter(o=>this._block(o.main.block));return a.length?d`<div class="tline" role="list" aria-label="Agora e a seguir" style="--n:${a.length}">
      ${a.map((o,s)=>{let r=this._block(o.main.block),n=t&&o.min===t.min&&!this._peek,l=this._peek&&this._peek.min===o.min,c=o.main.kind==="page"?"pin":o.main.kind==="period"?sa(o.main.period).icon:"clock";return d`${s?d`<span class="tseta" aria-hidden="true">${m("chevron-right")}</span>`:v}<button class="tchip ${n?"on":""} ${l?"peek":""}" role="listitem" style=${this._cv(r)} @click=${()=>this._peekAt(o)} aria-label="${ht(o.min)} ${r.name}">
          ${m(c)}<b>${ht(o.min)}</b><span class="dot"></span><span class="t-nome">${r.name}</span>${o.entries.length>1?d`<span class="t-mais">+${o.entries.length-1}</span>`:v}
        </button>`})}
    </div>`:v}_renderPad(e={}){let t=this._pad,a=t&&this._block(t.block);if(!a)return v;let o=this._pagesOf(a.id),s=t.page!=="new"?this._page(t.page):null,r=s?o.indexOf(s):o.length,n=o.length+(s?0:1),l=this._app("hand",!0),c=s&&r===o.length-1,p=s&&!(c&&!s.text.trim()),h=this._fullOn(),u=!!s&&(h||this._editing!==s.id&&(Mo(s.text)||To(s.text)||Jt(s.text))),g=!h&&!!s&&this._editing===s.id,x=`Folha ${r+1} de ${n} do bloco ${a.name}`,_=this._spread(),$=this._roll(),w=_?this._splitOf(s,u):null,T=h&&!!s&&o.length>1,j=r>0||T?d`<button class="edge prev" @click=${()=>this._flip(-1)} aria-label=${r>0?"Folha anterior":"\xDAltima folha"}><span class="hint">${m("chevron-left")}</span></button>`:v,q=T?d`<button class="edge next" @click=${()=>this._flip(1)} aria-label=${c?"Primeira folha":"Pr\xF3xima folha"}><span class="hint">${m("chevron-right")}</span></button>`:p&&!h?d`<button class="edge next ${c?"new":""}" @click=${()=>this._flip(1)} aria-label=${c?"Virar para uma folha nova":"Pr\xF3xima folha"}><span class="hint">${m(c?"plus":"chevron-right")}</span></button>`:v,N=(Z,F,k,P)=>d`
      ${u?this._renderInkView(s,l,x,Z,F,k):v}
      <textarea
        class="ink ${l?"":"normal"} ${u?"behind":""} ${g&&Jt(Z)?"live":""}"
        data-size="off"
        data-part=${P}
        @scroll=${I=>this._syncMirror(I.target)}
        @selectionchange=${this._onCursor}
        .value=${Zi(Z)}
        placeholder=${s||P==="r"?"":r===0?"Escreva a primeira folha deste bloco\u2026":"Folha nova. Escreva aqui\u2026"}
        spellcheck="true"
        aria-label=${P==="r"?`${x}, continua\xE7\xE3o`:x}
        @input=${I=>this._onInk(I)}
        @beforeinput=${I=>this._onBeforeInk(I)}
        @keydown=${I=>w&&this._inkKeys(I)}
        ?readonly=${h}
        tabindex=${h?"-1":"0"}
        @focus=${I=>h?I.target.blur():(this._editing=t.page,this._writing(!0))}
        @blur=${()=>{this._editing=null,this._wpop="",this._writing(!1),s&&this._saving.has(s.id)&&this._flushSave(s.id),setTimeout(()=>this._tick(),400)}}
      ></textarea>
      ${g&&Jt(Z)?this._renderMirror(Z,l):v}
    `,L=this._renderLeafTop({created:s?s.created:null,times:s?s.times:[],num:r+1,total:n},!!s&&!h,!h,this._editing!=null&&this._editing===t.page),K=w?[d`<div class="leaf ${a.paper} left">
            ${L}${N(w.left,0,0,"l")}${this._renderMeasure(s,l,u)}${j}
          </div>`,d`<div class="leaf ${a.paper} right">
            <div class="leaf-top"></div>
            ${w.right!=null?N(w.right,w.left.length+1,w.L,"r"):d`<div class="ink blank" @click=${()=>!h&&this._inkReady()}></div>`}${q}
          </div>`]:[d`<div class="leaf ${a.paper} ${$?"on":""}" data-pid=${s?s.id:"new"}>
            ${L}${N(s?s.text:"",0,0,"")}${$?v:d`${j}${q}`}
          </div>`];if($){let Z=e.tall?o:s?[s]:[],F=(k,P)=>d`<div class="leaf ${a.paper}" data-pid=${k.id}>
        ${this._renderLeafTop({created:k.created,times:k.times,num:P+1,total:o.length+(s?0:1)},!0,!1,!1,k.id)}
        <div class="ink ink-view still ${l?"":"normal"}" role="button" tabindex="0" aria-label=${`Folha ${P+1} de ${o.length} do bloco ${a.name}`}
          @click=${I=>!I.target.closest("a")&&this._rollOpen(a.id,k.id)}
          @keydown=${I=>(Be(I)||I.key===" ")&&(I.preventDefault(),this._rollOpen(a.id,k.id))}>${this._inkParts(k.text)}</div>
      </div>`;return d`<div class="pad roll ${e.tall?"tall":""}" style=${this._cv(a)}>
        ${Z.map((k,P)=>s&&k.id===s.id?K[0]:F(k,e.tall?P:r))}
        ${s?v:K[0]}
        ${e.tall&&s&&!h?d`<button class="btn nova roll-new" @click=${()=>this._openPage(a.id,"new")}>${m("plus")}Nova folha</button>`:v}
      </div>`}return d`
      <div class="pad ${e.tall?"tall":""} ${_?"spread":""}" style=${this._cv(a)} @touchstart=${Z=>this._touchStart(Z)} @touchend=${Z=>this._touchEnd(Z)}>
        <div class="pad-cover"></div>
        <div class="pad-stack"></div>
        ${K}
        <div class="spiral" aria-hidden="true">${xc}</div>
        ${this._turn&&!_?d`<div class="turn ${this._turn.dir}" aria-hidden="true">
              <div class="face front leaf ${this._turn.snap.paper}">
                ${this._renderLeafTop(this._turn.snap,!1)}
                <div class="ink ${l?"":"normal"}">${this._inkParts(this._turn.snap.text)}</div>
              </div>
              <div class="face back"></div>
              <div class="shade"></div>
            </div>`:v}
      </div>
    `}_splitOf(e,t){let a=(e?e.text:"").split(`
`),o=`${e?e.id:"new"}|${t?"v":"e"}`,r=this._split&&this._split.key.split("|")[0]===o.split("|")[0]?Math.max(1,Math.min(a.length,this._split.L)):a.length;return{key:o,L:r,left:a.slice(0,r).join(`
`),right:r<a.length?a.slice(r).join(`
`):null}}_renderMeasure(e,t,a){let o=(e?e.text:"").split(`
`);return d`<div class="ink measure ${a?"ink-view":""} ${t?"":"normal"}" aria-hidden="true">${o.map((s,r)=>d`<span class="ln">${a?this._inkParts(s):s}\u200b</span>${r<o.length-1?`
`:""}`)}</div>`}_rollOpen(e,t){let a=this.renderRoot.querySelector("main"),o=a?a.scrollTop:0;this._setPad({block:e,page:t}),this.updateComplete.then(()=>a&&(a.scrollTop=o))}_fitPad(){let e=this.renderRoot,t=e&&e.querySelector&&e.querySelector("main"),a=t&&t.querySelector(".pad");if(!a)return;if(this._view().name!=="block"||this._fullOn()||this._roll()||!a.closest(".page")){a.style.getPropertyValue("--page-h")&&a.style.removeProperty("--page-h");return}let o=a.closest(".page"),s=300;a.style.setProperty("--page-h",`${s}px`);let r=getComputedStyle(t),n=o.offsetHeight-s+(parseFloat(r.paddingTop)||0)+(parseFloat(r.paddingBottom)||0),l=Math.floor(t.clientHeight-n-1);a.style.setProperty("--page-h",`${Math.max(170,l)}px`)}_measureSplit(){let e=this.renderRoot.querySelector(".pad.spread .leaf.left"),t=e&&e.querySelector(".measure"),a=this._pad;if(!t||!a)return;let o=e.querySelector(".ink-view:not(.measure)")||e.querySelector("textarea.ink"),s=a.page!=="new"?this._page(a.page):null,r=!!o&&o.classList.contains("ink-view"),n=`${s?s.id:"new"}|${r?"v":"e"}`,l=o.getBoundingClientRect().top+o.clientHeight+.5,c=[...t.querySelectorAll(".ln")],p=0;for(let w of c){let T=w.getClientRects();if((T.length?T[T.length-1].bottom:0)>l)break;p++}if(p=Math.max(1,p),!this._split||this._split.key!==n||this._split.L!==p){this._split={key:n,L:p},this.requestUpdate();return}let h=this._caretAbs;if(this._caretAbs=null,h==null)return;let u=[...this.renderRoot.querySelectorAll(".pad.spread textarea.ink")],g=this.renderRoot.activeElement;if(!u.length||g&&!u.includes(g))return;let x=u[0],_=h<=x.value.length||u.length<2?x:u[1],$=_===x?Math.min(h,x.value.length):Math.min(h-x.value.length-1,_.value.length);this.renderRoot.activeElement!==_&&_.focus({preventScroll:!0}),(_.selectionStart!==$||_.selectionEnd!==$)&&_.setSelectionRange($,$),_!==x&&this._scrollToCaret(_,$)}_spreadText(){let e=[...this.renderRoot.querySelectorAll(".pad.spread textarea.ink")];return e.length?e.map(t=>t.value).join(`
`):null}_absOf(e,t){if(e.dataset.part!=="r")return t;let a=this.renderRoot.querySelector('.pad.spread textarea.ink[data-part="l"]');return(a?a.value.length+1:0)+t}_inkKeys(e){let t=e.target,a=[...this.renderRoot.querySelectorAll(".pad.spread textarea.ink")];if(a.length<2||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;let[o,s]=a,r=t.selectionStart;if(r!==t.selectionEnd)return;let n=(l,c)=>{e.preventDefault(),l.focus({preventScroll:!0}),l.setSelectionRange(c,c),l===s&&this._scrollToCaret(s,c)};if(t===o){let l=o.value.lastIndexOf(`
`)+1;if(e.key==="ArrowRight"&&r===o.value.length)return n(s,0);if(e.key==="ArrowDown"&&r>=l)return n(s,Math.min(r-l,s.value.split(`
`)[0].length));if(e.key==="Delete"&&r===o.value.length)return e.preventDefault(),this._inkPutAbs(`${o.value}${s.value}`,r)}else{let l=s.value.indexOf(`
`)<0?s.value.length:s.value.indexOf(`
`),c=o.value.lastIndexOf(`
`)+1;if(e.key==="ArrowLeft"&&r===0)return n(o,o.value.length);if(e.key==="ArrowUp"&&r<=l)return n(o,Math.min(c+r,o.value.length));if(e.key==="Backspace"&&r===0)return e.preventDefault(),this._inkPutAbs(`${o.value}${s.value}`,o.value.length)}}_inkPutAbs(e,t){this._caretAbs=t,this._onInkText(e),this.requestUpdate()}_inkParts(e,t=!1,a=null,o=null,s=0,r=0){if(!Mo(e)&&!To(e)&&!Jt(e))return s?d`<span data-o=${s}>${e}</span>`:e;let n=(u,g)=>_t(u,g).map(x=>x.bold||x.big||x.color?d`<span data-o=${x.start} class="fmt ${x.bold?"b":""} ${x.big?"big":""} ${x.color?`c-${x.color}`:""}">${x.text}</span>`:d`<span data-o=${x.start}>${x.text}</span>`),l=(u,g)=>Ca(u).map(x=>x.type==="link"?d`<a class="lnk" href=${x.url} target="_blank" rel="noopener noreferrer" title=${x.url} tabindex=${t?"0":"-1"} @click=${_=>this._openLink(_,x.url)}>${m("link")}<span>${x.label}</span></a>`:n(x.text,g+x.start)),c=[],p=s,h=String(e).split(`
`);return h.forEach((u,g)=>{let x=Ee(u);if(!x)c.push(l(u,p));else{let _=u.slice(x.len),$=o&&o.has(_.replace(/\s+/g," ").trim())?!x.done:x.done,w=T=>{T.stopPropagation(),a&&a(g+r)};c.push(d`<span class="chk-line ${$?"done":""}"><span data-o=${p}>${x.indent}</span><button class="chk" role="checkbox" aria-checked=${$?"true":"false"} aria-label=${`${$?"Desmarcar":"Marcar como feito"}: ${_.trim()||"item"}`} tabindex=${t?"0":"-1"} @click=${w}>${m("check")}</button>${l(_,p+x.len)}</span>`)}g<h.length-1&&c.push(d`<span data-o=${p+u.length}>\n</span>`),p+=u.length+1}),c}_renderMirror(e,t){return d`<div class="ink ink-mirror ${t?"":"normal"}" aria-hidden="true">${this._renderRuns(e)}</div>`}_renderRuns(e){let t=0;return d`${Yt(e).map(a=>{let o=t;return t+=a.text.length,d`<span data-o=${o} class="${a.mark?"mk":""} ${a.bold?"lb":""} ${a.big&&!a.mark?"lg":""} ${a.color?`lc c-${a.color}`:""}">${a.text}</span>`})}${/\n$/.test(e)?" ":""}`}_syncMirror(e){let t=e&&e.parentElement&&e.parentElement.querySelector(".ink-mirror");t&&t.scrollTop!==e.scrollTop&&(t.scrollTop=e.scrollTop)}_codigos(e){let t=e&&e.parentElement&&e.parentElement.querySelector(".ink-mirror");if(!t)return;let a=ps(e.value,e.selectionStart,e.selectionEnd);[...t.children].forEach((o,s)=>o.toggleAttribute("data-no",a.has(s)))}_renderInkView(e,t,a,o=e.text,s=0,r=0){let n=this._view().name==="now",l=n?c=>this._markLine(e,c):c=>this._tickLine(e.id,c);return d`<div class="ink ink-view ${t?"":"normal"}" data-escrever role="textbox" aria-readonly="true" aria-label=${a} tabindex="0" @click=${c=>this._editFromView(c,e)} @keydown=${c=>Be(c)&&!c.target.closest("a, .chk")&&this._editFromView(c,e)}>${this._inkParts(o,!0,l,n?this._marksOf(e.id):null,s,r)}</div>`}_occ(){let{cur:e}=this._slot(),t=this._peek||e;return t?ls(t.min,new Date(this._now),!!e&&t.min===e.min):""}_marksOf(e){let t=(this._data.marks||{})[e],a=this._occ();return new Set(a&&t&&t.at===a?t.lines:[])}async _markLine(e,t){let a=String(e.text||"").split(`
`)[t]||"",o=Ee(a),s=o?a.slice(o.len).replace(/\s+/g," ").trim():"",r=this._occ();if(!s||!r)return;let n=this._marksOf(e.id),l=!n.has(s);l?n.add(s):n.delete(s);let c=[...n];this._haptic("light");let p=this._data.marks||{},h={...p};c.length?h[e.id]={at:r,lines:c}:delete h[e.id],this._data={...this._data,marks:h};try{await this.api.markLine(e.id,r,s,l)}catch(u){this._data={...this._data,marks:p},this._showToast(`N\xE3o consegui marcar: ${u.message}`)}}_openLink(e,t){e.stopPropagation(),this._haptic("light"),e.currentTarget.href||(e.preventDefault(),window.open(t,"_blank","noopener"))}_offsetAt(e,t){let a=this.renderRoot,o=null,s=0;try{if(e.clientX||e.clientY){if(document.caretPositionFromPoint){let l=document.caretPositionFromPoint(e.clientX,e.clientY,{shadowRoots:[a]});l&&({offsetNode:o,offset:s}=l)}else if(document.caretRangeFromPoint){let l=document.caretRangeFromPoint(e.clientX,e.clientY);l&&({startContainer:o,startOffset:s}=l)}}}catch{o=null}let r=o&&(o.nodeType===3?o.parentElement:o);if(r&&r.dataset&&r.dataset.o!=null&&o.nodeType===3)return Math.min(t.text.length,Number(r.dataset.o)+s);let n=e.target&&e.target.closest&&e.target.closest("[data-o]");return n?Math.min(t.text.length,Number(n.dataset.o)+n.textContent.length):t.text.length}_inkReady(){let e=[...this.renderRoot.querySelectorAll(".pad textarea.ink")];if(!e.length)return null;let t=e.find(o=>o===this.renderRoot.activeElement);if(t)return t;let a=e[e.length-1];return a.focus({preventScroll:!0}),a.setSelectionRange(a.value.length,a.value.length),a}_inkSet(e,t,a){e.value=t,e.setSelectionRange(a,a),e.dispatchEvent(new Event("input",{bubbles:!0,composed:!0})),this.updateComplete.then(()=>this._scrollToCaret(e,a))}_inkCheck(){let e=[...this.renderRoot.querySelectorAll(".pad textarea.ink")].includes(this.renderRoot.activeElement),t=this._inkReady();if(!t)return;this._haptic("light");let a=t.value;if(!e&&a.trim()&&!/\n[ \t]*$/.test(a)){let c=`${/\n$/.test(a)||!a?"":`
`}${kt} `;return this._inkSet(t,a+c,a.length+c.length)}let o=t.selectionStart,s=a.lastIndexOf(`
`,o-1)+1,r=Ee(a.slice(s));if(r)return this._inkSet(t,a.slice(0,s)+r.indent+a.slice(s+r.len),Math.max(s+r.indent.length,o-(r.len-r.indent.length)));let n=/^[ \t]*/.exec(a.slice(s))[0],l=s+n.length;this._inkSet(t,`${a.slice(0,l)}${kt} ${a.slice(l)}`,o+2)}_onBeforeInk(e){if(e.inputType!=="insertLineBreak"&&e.inputType!=="insertParagraph"&&!(e.inputType==="insertText"&&e.data===`
`))return;let t=e.target,a=t.value,o=t.selectionStart;if(o!==t.selectionEnd)return;let s=a.lastIndexOf(`
`,o-1)+1,r=Ee(a.slice(s));if(!r||o<s+r.len)return;let n=a.indexOf(`
`,o);if(n<0&&(n=a.length),e.preventDefault(),!a.slice(s+r.len,n).trim())return this._inkSet(t,a.slice(0,s)+r.indent+a.slice(n),s+r.indent.length);let l=`
${r.indent}${kt} `;this._inkSet(t,a.slice(0,o)+l+a.slice(o),o+l.length)}_inkDone(){let e=[...this.renderRoot.querySelectorAll(".pad textarea.ink")].find(t=>t===this.renderRoot.activeElement)||this.renderRoot.querySelector("textarea.ink");e&&(this._haptic("light"),e.blur())}_editFromView(e,t){if(e.target.closest&&e.target.closest("a, .chk")||this._fullOn())return;let a=this._offsetAt(e,t),o=[...this.renderRoot.querySelectorAll(".pad textarea.ink")];if(!o.length)return;let s=o.length>1&&a>o[0].value.length,r=s?o[1]:o[0],n=s?a-o[0].value.length-1:a;(o.length>1||this._spread())&&(this._caretAbs=a),r.focus({preventScroll:!0}),r.setSelectionRange(n,n),this.updateComplete.then(()=>{this.renderRoot.activeElement===r&&(r.setSelectionRange(n,n),this._scrollToCaret(r,n))})}_scrollToCaret(e,t){let a=getComputedStyle(e),o=document.createElement("div");for(let n of["fontFamily","fontSize","fontWeight","lineHeight","letterSpacing","paddingTop","paddingRight","paddingBottom","paddingLeft"])o.style[n]=a[n];Object.assign(o.style,{position:"absolute",visibility:"hidden",left:"-9999px",top:"0",width:`${e.clientWidth}px`,whiteSpace:"pre-wrap",overflowWrap:"anywhere",boxSizing:"border-box"}),o.textContent=e.value.slice(0,t);let s=document.createElement("span");s.textContent="\u200B",o.appendChild(s),this.renderRoot.appendChild(o);let r=s.offsetTop;o.remove(),(r<e.scrollTop||r>e.scrollTop+e.clientHeight-40)&&(e.scrollTop=Math.max(0,r-e.clientHeight/3))}_renderLeafTop(e,t,a=!1,o=!1,s=null){let r=n=>n.preventDefault();return d`<div class="leaf-top">
      <span class="when">${e.created?Bo(e.created,new Date(this._now)):"folha nova"}</span>
      ${(e.times||[]).length?d`<span class="pin">${m("clock")}${e.times.join(" \xB7 ")}</span>`:v}
      <span class="num">${e.num}/${e.total}</span>
      ${t?d`<button class="icon-btn" @click=${()=>this._openPageMenu(s)} aria-label="Opções da folha">${m("ellipsis")}</button>`:d`<span class="icon-btn ghost"></span>`}
    </div>`}_renderWriteBar(){let e=s=>{s.preventDefault();let r=this.renderRoot.querySelector("textarea.ink");r&&(this._selDown={s:r.selectionStart,e:r.selectionEnd,v:r.value})},t=this._wpop||"",a=s=>{this._haptic("light"),this._wpop=t===s?"":s,this.requestUpdate()},o=(s,r,n,l)=>d`<button type="button" class="wbtn ${l?"on":""}" @pointerdown=${e} @mousedown=${e} @click=${n} aria-label=${s} title=${s} aria-expanded=${l==null?v:l?"true":"false"}>${m(r)}</button>`;return d`<nav class="write" aria-label="Escrever">
      ${t==="cor"?d`<div class="wpop" role="toolbar" aria-label="Cor">
            ${ut.map(s=>{let r=be(s),n=r?r.label:s;return d`<button type="button" class="fmt-c c-${s}" @pointerdown=${e} @mousedown=${e} @click=${()=>this._inkFormat(s)} aria-label=${n} title=${n}><span></span></button>`})}
            <button type="button" class="fmt-x" @pointerdown=${e} @mousedown=${e} @click=${()=>this._inkFormat("sem-cor")} aria-label="Sem cor" title="Sem cor">${m("eraser")}</button>
          </div>`:v}
      ${t==="emoji"?d`<div class="wpop emojis" role="toolbar" aria-label="Emoji">
            ${this._emojis().map(s=>d`<button type="button" class="emo" @pointerdown=${e} @mousedown=${e} @click=${()=>this._inkEmoji(s)} aria-label=${s}>${s}</button>`)}
          </div>`:v}
      <div class="wtools">
        ${o("Caixa de marcar","square-check",()=>this._inkCheck())}
        ${o("Negrito","bold",()=>this._inkFormat("negrito"))}
        ${o("Maior","a-arrow-up",()=>this._inkFormat("maior"))}
        ${o("Cor","palette",()=>a("cor"),t==="cor")}
        ${o("Emoji","smile",()=>a("emoji"),t==="emoji")}
        <button type="button" class="ink-done" @pointerdown=${e} @mousedown=${e} @click=${()=>this._inkDone()}>${m("check")}Pronto</button>
      </div>
    </nav>`}_emojis(){let e=(se.get(gi,[])||[]).filter(t=>typeof t=="string"&&t.length<=16);return[...new Set([...e,...Sc])].slice(0,24)}_inkEmoji(e){let t=this._inkReady();if(!t)return;this._haptic("light");let a=t.selectionStart,o=t.selectionEnd;this._inkSet(t,t.value.slice(0,a)+e+t.value.slice(o),a+e.length),se.set(gi,[e,...(se.get(gi,[])||[]).filter(s=>s!==e)].slice(0,8))}_writing(e){clearInterval(this._kbTimer),this.toggleAttribute("writing",e);let t=()=>this._fitPad();if(!e){let o=this._kb;this._kb=0,this.style.removeProperty("--kb"),o&&t();return}let a=()=>{let o=Mc();o!==(this._kb||0)&&(this._kb=o,o?this.style.setProperty("--kb",`${o}px`):this.style.removeProperty("--kb"),t())};a(),this._kbTimer=setInterval(a,250)}_inkFormat(e){let t=this._inkReady();if(!t)return;this._haptic("light");let a=t.selectionStart,o=t.selectionEnd,s=this._selDown;this._selDown=null,a===o&&s&&s.s!==s.e&&s.v===t.value&&([a,o]=[s.s,s.e]);let r=a===o?us(t.value,a,e):xt(t.value,a,o,e);(ut.includes(e)||e==="sem-cor")&&(this._wpop="",this.requestUpdate()),r.text!==t.value&&(t.value=r.text,t.setSelectionRange(r.s,r.e),t.dispatchEvent(new Event("input",{bubbles:!0,composed:!0})))}_shelfCat(){return this._catEscolhida(qt,this._vistos(this._shelfWho()))}_catEscolhida(e,t){if(!this._catsOn())return"";let a=se.get(e,"")||"";return a==="sem"?this._cats().length&&this._allBlocks().some(o=>!this._cat(o.category))?"sem":"":this._catsFiltro(t).some(o=>o.id===a)?a:""}_vistos(e,t=!1){return this._allBlocks().filter(a=>(t||!a.archived)&&this._ofWho(a,e))}_catsFiltro(e){return this._catsOn()?this._cats().filter(t=>!t.inactive||e.some(a=>a.category===t.id)):[]}_catNome(e){return(this._catsOn()&&this._cat(e.category)||{}).name||""}_setShelfCat(e,t=qt){this._haptic("light"),se.set(t,e),this.requestUpdate()}_searchCat(){return this._catEscolhida(fi,this._vistos(this._shelfWho(to),this._comArquivados()))}_comArquivados(){return se.get(mi,!1)===!0&&this._allBlocks().some(e=>e.archived)}_renderCatChips(e,t,a){if(!e.length)return v;let o=this._allBlocks().some(r=>!this._cat(r.category)),s=(r,n,l=null,c="")=>d`<button class="pick ${l?"list":""} ${t===r?"on":""}" style=${l?Le(be(l.color)||be("grafite"),this._dark):""} aria-pressed=${t===r?"true":"false"} @click=${()=>this._setShelfCat(r,a)}>${l?d`<span class="dot"></span>`:m(c)}<span>${n}</span></button>`;return d`<div class="field"><span class="flabel" id="filtro-cat">${m("tag","lbl-ic")}Categoria</span><div class="chip-row cat-filter" role="group" aria-labelledby="filtro-cat"><div class="chip-track">
        ${s("","Todas",null,"layers")} ${e.map(r=>s(r.id,r.name,r))} ${o?s("sem","Sem categoria",null,"x"):v}
      </div></div></div>`}_whoNames(){let e=[],t=a=>a&&!e.some(o=>Se(o,a))&&e.push(a);t(this._me());for(let a of this._people||[])t(a);for(let a of this._allBlocks())t(Ut(a.owner||""));return e}_whoOn(){return this._ownersOn()&&(this._whoNames().length>1||this._allBlocks().some(e=>e.owner))}_novoDono(){if(!this._whoOn()||this._view().name!=="shelf")return"";let e=se.get(aa,"")||"";return e&&e!=="*"&&this._whoNames().find(t=>Se(t,e))||""}_shelfWho(e=aa){if(!this._whoOn())return"*";let t=se.get(e,"")||"";if(t==="*")return"*";let a=t&&this._whoNames().find(o=>Se(o,t));return a||this._me()||"*"}_setShelfWho(e,t=aa){this._haptic("light"),se.set(t,e===this._me()?"":e),this.requestUpdate()}_ofWho(e,t){return t==="*"||!e.owner||Se(e.owner,t)}_renderWhoChips(e,t){return this._whoOn()?this._whoField([...this._whoNames().map(a=>[a,a,"user-round",this._pessoaCor(a)]),["*","Todos","users",""]],e,a=>this._setShelfWho(a,t)):v}_whoField(e,t,a){return d`<div class="field"><span class="flabel" id="filtro-quem">${m("user-round","lbl-ic")}De quem é</span><div class="chip-row who-filter" role="radiogroup" aria-labelledby="filtro-quem"><div class="chip-track">
      ${e.map(([o,s,r,n])=>{let l=Se(o,t);return d`<button class="pick ${n?"list":""} ${l?"on":""}" style=${n} role="radio" aria-checked=${l?"true":"false"} @click=${()=>a(o)}>${n?d`<span class="dot"></span>`:m(r)}<span>${s}</span></button>`})}
    </div></div></div>`}_renderArquivados(e,t){return d`<div class="chip-row search-opts"><button class="pick ${e?"on":""}" aria-pressed=${e?"true":"false"} @click=${t}>${m("archive")}<span>Incluir arquivados</span></button></div>`}_shelfList(){return se.get(ln,"")==="lista"}_setShelfView(e){e!==this._shelfList()&&(this._haptic("light"),se.set(ln,e?"lista":""),this.requestUpdate())}_renderShelf(){let e=this._allBlocks();if(!e.length)return d`<section class="page">${this._renderHead("Blocos",null)}${this._vazia("notebook-pen","Comece um bloco",dn,!0)}</section>`;let t=this._shelfCat(),a=this._shelfWho(),o=this._catsFiltro(this._vistos(a)),s=w=>this._casa("blocos",w.name,this._catNome(w),this._owner(w)||""),r=w=>this._ofWho(w,a)&&(!t||(t==="sem"?!this._cat(w.category):w.category===t))&&s(w),n=this._blocks().filter(r),l=e.filter(w=>w.archived&&r(w)).sort((w,T)=>T.archived-w.archived),c=new Set(n.map(w=>w.id)),p=$o(this._schedule().filter(w=>c.has(w.block))),h=(se.get(oa,[])||[]).includes("seu-dia"),{min:u,cur:g}=this._slot(),x=this._shelfAgrupar(),_=this._shelfComo(x),$=d`<button type="button" class="dobrar-tudo" data-cabecas=".shelf-grp > .grp-h" data-escopo=".page" data-min="1" hidden></button>`;return d`
      <section class="page">
        ${this._renderHead("Blocos",null)}
        ${this._buscaCampo("blocos","Procurar bloco",!n.length&&!l.length,$)}
        <div class="panel alto-lista">
          ${this._whoOn()||o.length?this._renderFiltros("blocos-filtros",Ac,this._filtrosVal(a,t)||"Todos os blocos",d`${this._renderWhoChips(a,aa)}${this._renderCatChips(o,t,qt)}`):v}
          ${this._renderAgrupar(x,_)}
        </div>
        ${this._renderShelfGroups(n,_)}
        ${l.length?this._renderArchived(l):v}
        ${!n.length&&!l.length&&!this._buscando("blocos")?this._semBlocos("Nenhum bloco com esses filtros.","Limpar filtros","x",{[aa]:"*",[qt]:""}):v}
        ${""}
        ${p.length?d`<section class="shelf-grp seu-dia ${h?"shut":""}" data-grupo="seu-dia">
              <button type="button" class="grp-h" tabindex="-1" aria-expanded=${h?"false":"true"} @click=${()=>{let w=new Set(se.get(oa,[])||[]);w.has("seu-dia")?w.delete("seu-dia"):w.add("seu-dia"),se.set(oa,[...w]),this.requestUpdate()}}><span class="tile">${m("calendar-clock")}</span><b>Seu dia</b><span class="grp-n">${le(p.reduce((w,T)=>w+T.entries.length,0),"hor\xE1rio","hor\xE1rios")}</span>${m("chevron-down","seta")}</button>
              ${h?v:d`<div class="dia-linhas">${p.map(w=>w.entries.map(T=>{let j=this._block(T.block);if(!j)return v;let q=T.page?this._page(T.page):null,N=T.kind==="period"?`${sa(T.period).label}`:T.kind==="page"?`Trecho: ${ye(Ie(Pe(q&&q.text))||"folha",34)}`:"Hor\xE1rio fixo",L=!!g&&g.min===w.min,K=!L&&w.min<u;return d`<button class="day-row ${L?"on":""} ${K?"passou":""}" style=${this._cv(j)} @click=${()=>this._openPage(j.id,T.page||null)}>
                    <b>${ht(T.min)}</b><span class="dot"></span>
                    <span class="grow"><span class="label">${j.name}</span><span class="hint">${N}</span></span>
                    ${L?d`<span class="now-tag">agora</span>`:K?d`<span class="feito" aria-label="Já passou">${m("check")}</span>`:m("chevron-right")}
                  </button>`}))}</div>`}
            </section>`:v}
      </section>
    `}_shelfAgrupar(){return[...this._catsOn()&&this._cats().length?[["cat","Categoria","tag"]]:[],...this._whoOn()?[["quem","De quem \xE9","user-round"]]:[],...this._invAgrupar(),["hora","Hor\xE1rio","clock"],["nenhum","Nenhum","layout-grid"]]}_invAgrupar(){return[...this._roomsOn()&&this._invRooms().length?[["comodo","C\xF4modo","door-open"]]:[],...this._equipsOn()&&this._invItems().length?[["equip","Equipamento","package"]]:[]]}_shelfComo(e=this._shelfAgrupar()){let t=se.get(cn,"")||"",a=e.some(([o])=>o===t)?t:e[0][0];return a==="nenhum"?"":a}_renderAgrupar(e,t){let a=t||"nenhum",o=e.length>1,s=this._shelfList(),r=c=>{this._haptic("light"),se.set(cn,c),this.requestUpdate()},n=(c,p,h,u,g,x)=>{let _=Fa(se.get(p));return d`<div class="agrupar ${_?"fechado":""}">
        <button type="button" class="agrupar-l" id=${c} tabindex="-1" aria-expanded=${_?"false":"true"} @click=${()=>(se.set(p,!_),this.requestUpdate())}>${m(h,"lbl-ic")}<span>${u}</span>${_?d`<span class="agrupar-val">· ${g}</span>`:v}${m("chevron-down","seta")}</button>
        ${_?v:x(c)}
      </div>`},l=[[!1,"Capas","layout-grid"],[!0,"Lista","list"]];return d`${o?n("blocos-agrupar",wc,"layers","Agrupar por",(e.find(([c])=>c===a)||e[0])[1],c=>d`<div class="seg agrupar-seg" role="radiogroup" aria-labelledby=${c} style="--n:${e.length}">
            ${e.map(([p,h,u])=>d`<button type="button" class=${a===p?"on":""} role="radio" aria-checked=${a===p?"true":"false"} @click=${()=>r(p)}>${m(u)}<span>${h}</span></button>`)}
          </div>`):v}
      ${n("blocos-ver",yc,"layout-grid","Ver como",s?"Lista":"Capas",c=>d`<div class="seg agrupar-seg ver-seg" role="radiogroup" aria-labelledby=${c} style="--n:2">
          ${l.map(([p,h,u])=>d`<button type="button" class=${s===p?"on":""} role="radio" aria-checked=${s===p?"true":"false"} @click=${()=>this._setShelfView(p)}>${m(u)}<span>${h}</span></button>`)}
        </div>`)}`}_shelfGroups(e,t){if(!t)return e.length?[{k:"",nome:"Blocos",ic:"notebook",blocks:e}]:[];let a=new Map,o=(r,n)=>(a.has(r)?a.get(r):a.set(r,[]).get(r)).push(n),s;if(t==="cat"){for(let r of e)o(this._cat(r.category)?r.category:"",r);s=[...this._cats().map(r=>({k:r.id,nome:r.name,ic:"tag",cor:r.color})),{k:"",nome:"Sem categoria",ic:"tag"}]}else if(t==="quem"){let r=this._whoNames();for(let n of e)o(n.owner?r.find(l=>Se(l,n.owner))||Ut(n.owner):"",n);s=[...r.map(n=>({k:n,nome:n,ic:"user-round",cor:hi(this._pessoas||[],n)})),{k:"",nome:"De todos",ic:"users"}]}else if(t==="comodo"){let r=this._invRooms();for(let n of e)o(this._roomsOfBlock(n).find(l=>r.some(c=>c.id===l))||"",n);s=[...r.map(n=>({k:n.id,nome:n.nome,ic:"door-open",cor:n.cor})),{k:"",nome:"Sem c\xF4modo",ic:"door-open"}]}else if(t==="equip"){let r=this._invItems();for(let n of e)o((n.equips||[]).find(l=>r.some(c=>c.id===l))||"",n);s=[...r.map(n=>({k:n.id,nome:n.nome,ic:"package"})),{k:"",nome:"Sem equipamento",ic:"package"}]}else{let r=je(this._data);for(let n of e){let l=new Set(n.periods||[]);for(let p of[...n.times||[],...this._pagesOf(n.id).flatMap(h=>h.times||[])]){let h=gt(p);h!=null&&l.add(vt(h,r))}let c=We.filter(p=>l.has(p.id));c.length||o("",n);for(let p of c)o(p.id,n)}s=[...We.map(n=>({k:n.id,nome:n.label,ic:n.icon})),{k:"",nome:"Sem hor\xE1rio",ic:"notebook"}]}return s.filter(r=>a.has(r.k)).map(r=>({...r,blocks:a.get(r.k)}))}_renderShelfGroups(e,t){let a=new Set(se.get(oa,[])||[]),o=this._shelfList(),s=n=>{a.has(n)?a.delete(n):a.add(n),se.set(oa,[...a]),this.requestUpdate()},r=this._shelfGroups(e,t).map(n=>{let l=`${t}:${n.k||"-"}`,c=a.has(l),p=n.blocks.length,h=n.cor?Le(be(n.cor)||be("grafite"),this._dark):"";return d`<section class="shelf-grp ${c?"shut":""}" data-grupo=${l} data-capas=${!o&&p<=3?p:v}>
          <button type="button" class="grp-h" style=${h} tabindex="-1" aria-expanded=${c?"false":"true"} @click=${()=>s(l)}>
            <span class="tile">${m(n.ic)}</span><b>${n.nome}</b><span class="grp-n">${le(p,"bloco","blocos")}</span>${m("chevron-down","seta")}
          </button>
          ${c?v:o?this._renderShelfList(n.blocks):this._renderCovers(n.blocks)}
        </section>`});return o?d`${r}`:d`<div class="shelf-grps">${r}</div>`}_semBlocos(e,t,a,o){return d`<div class="busca-nada" role="status"><p>${e}</p><button type="button" class="btn outline" @click=${()=>{if(typeof o=="function")return o();this._haptic("light");for(let[s,r]of Object.entries(o))se.set(s,r);this.requestUpdate()}}>${m(a)}${t}</button></div>`}_lapis(e,t){return d`<button type="button" class="lapis ${t}" aria-label="Editar bloco" title="Editar bloco" @click=${a=>{a.stopPropagation(),this._haptic("light"),this._openBlockSheet(e)}}>${m("pencil")}</button>`}_renderCovers(e){return d`<div class="shelf" data-resultados>
      ${tt(e,t=>t.id,t=>{let a=this._pagesOf(t.id).length;return d`<div class="capa" data-resultado style=${this._cv(t)}>
            <button class="cover" @click=${()=>this._openPage(t.id)} aria-label="Abrir ${t.name}">
              <div class="sticker"><b>${t.name}</b>${this._owner(t)?d`<small><span class="owner">de ${ye(this._owner(t),16)}</span></small>`:v}</div>
              <div class="when"><span>${m("notebook-text")}${le(a,"folha","folhas")}</span></div>
            </button>
            ${this._lapis(t,"na-capa")}
          </div>`})}
    </div>`}_renderShelfList(e){return d`<div class="panel shelf-list" data-resultados>
      ${tt(e,t=>t.id,t=>{let a=this._whenParts(t),o=[le(this._pagesOf(t.id).length,"folha","folhas"),this._owner(t)?`de ${this._owner(t)}`:"",this._equipNames(t).join(", "),a.length?a.map(s=>s.label).join(" \xB7 "):"Sem hor\xE1rio"].filter(Boolean).join(" \xB7 ");return d`<div class="bl-linha" data-resultado style=${this._cv(t)}>
            <button class="row block-row" @click=${()=>this._openPage(t.id)} aria-label="Abrir ${t.name}">
              <span class="tile">${m("notebook")}</span>
              <span class="grow"><span class="label">${t.name}</span><span class="hint">${o}</span></span>
              <span class="lapis-lugar"></span>${m("chevron-right","chev")}
            </button>
            ${this._lapis(t,"na-linha")}
          </div>`})}
    </div>`}_renderArchived(e){let t=this._archOpen;return d`<div class="panel arch-panel" data-resultados>
      <button class="row arch-head ${t?"open":""}" tabindex="-1" aria-expanded=${t?"true":"false"} @click=${()=>{this._haptic("light"),this._archOpen=!t,this.requestUpdate()}}>
        <span class="tile muted">${m("archive")}</span>
        <span class="grow"><span class="label">Arquivados (${e.length})</span></span>
        ${m("chevron-down","chev")}
      </button>
      ${t?tt(e,a=>a.id,a=>d`<button class="row arch-row" data-resultado style=${this._cv(a)} @click=${()=>this._openPage(a.id)} aria-label="Abrir ${a.name} (arquivado)">
              <span class="tile">${m("notebook")}</span>
              <span class="grow"><span class="label">${a.name}</span><span class="hint">${[le(this._pagesOf(a.id).length,"folha","folhas"),this._owner(a)?`de ${this._owner(a)}`:"",`arquivado ${this._day(a.archived)}`].filter(Boolean).join(" \xB7 ")}</span></span>
              ${m("chevron-right","chev")}
            </button>`):v}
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
            <button class="icon-btn" @click=${()=>this._back()} aria-label="Voltar">${m("chevron-left")}</button>
            ${""}
            <span class="tile dh-ic" style=${this._cv(t)} aria-hidden="true">${m("notebook")}</span>
          <div class="dh-text">
            ${(()=>{let a=[this._catNome(t),this._owner(t)?`de ${this._owner(t)}`:""].filter(Boolean).join(" \xB7 ");return a?d`<div class="overline">${a}</div>`:v})()}
            <h1 class="display fit-title">${t.name}</h1>
          </div>
          </div>
        </div>
        ${t.archived?d`<div class="hint-card arch-card"><button type="button" class="arch-txt" title="Ajustes do bloco" @click=${()=>this._openBlockSheet(t)}>${m("archive")}<span>Arquivado ${this._day(t.archived)}. Não abre sozinho.</span></button><button class="text-btn" @click=${()=>this._setArchived(t,!1)}>${m("archive-restore")}Desarquivar</button></div>`:v}
        ${this._renderPad({tall:!0})}
      </section>
    `:d`<section class="page">
        <div class="panel"><div class="empty"><div class="em-icon">${m("circle-alert")}</div><h3>Bloco não encontrado</h3><p>O bloco pode ter sido apagado em outro aparelho.</p></div></div>
        <button class="btn outline" style="width:100%" @click=${()=>this._go("/blocos",!0)}>${m("library")}Ver blocos</button>
      </section>`}_spread(){return!this._roll()&&this._wide&&(this._spreadWide||this._fullOn())}_roll(){return this._app("view","caderno")==="rolar"&&!this._fullOn()}_fullOn(){if(!this._full||!this._wide||!this._fullAllowed())return!1;let e=this._view();return e.name==="block"||e.name==="now"}_fullAgora(){this._view().name!=="now"||!this._data||(this._peek=null,this._choice=null,this._setPad(this._nowPad()))}_fullAllowed(){return this._app("full_off",!1)!==!0}_renderFullBtn(){if(!this._wide||!this._fullAllowed())return v;let e=this._full?"Sair da tela cheia":"Tela cheia";return d`<button class="mic-top full-btn ${this._full?"on":""}" @click=${()=>this._setFull(!this._full)} aria-label=${e} title=${e}>${m(this._full?"minimize":"maximize")}<span class="top-lbl">${e}</span></button>`}_setFull(e){if(this._haptic("light"),e){let o=[...this.renderRoot.querySelectorAll(".pad textarea.ink")].find(s=>s===this.renderRoot.activeElement);o&&o.blur()}this._full=e,this._fullAgora();let t=document.documentElement;try{window.frameElement&&(t=window.frameElement)}catch{}let a=t.ownerDocument;this._fsDoc!==a&&(this._fsDoc&&this._fsDoc.removeEventListener("fullscreenchange",this._onFsChange),this._fsDoc=a,a.addEventListener("fullscreenchange",this._onFsChange));try{e&&!a.fullscreenElement&&t.requestFullscreen&&t.requestFullscreen().catch(()=>{}),!e&&a.fullscreenElement&&a.exitFullscreen&&a.exitFullscreen().catch(()=>{})}catch{}}_renderSearch(){let e=this._allBlocks();if(!e.length)return d`<section class="page">${this._renderHead("Folhas",null)}${this._vazia("file-text","Nenhuma folha",d`<p>Cada folha fica dentro de um bloco. Crie o primeiro.</p>`,!0)}</section>`;let t=this._query.trim(),a=this._comArquivados(),o=this._shelfWho(to),s=this._searchCat(),r=this._vistos(o,a),n=r.filter(g=>!s||(s==="sem"?!this._cat(g.category):g.category===s)),l=g=>+!!g.archived,c=t?n.flatMap(g=>this._pagesOf(g.id).map(x=>({b:g,p:x,nota:yt(x.text,t)}))).filter(g=>g.nota).sort((g,x)=>l(g.b)-l(x.b)||x.nota-g.nota||x.p.updated-g.p.updated):[],p=n.filter(g=>!t||yt(g.name,t)).sort((g,x)=>l(g)-l(x)),h=this._buscaAgrupar(),u=this._buscaComo(h);return d`
      <section class="page">
        ${this._renderHead("Folhas",null)}
        <div class="busca-linha">
          <label class="search-box">
            ${m("search")}
            <input type="search" placeholder="Procurar" .value=${this._query} @input=${g=>this._procura(g.target.value)} enterkeyhint="search" aria-label="Procurar nas folhas" />
            ${this._query?d`<button class="icon-btn" @click=${()=>this._query=""} aria-label="Limpar">${m("x")}</button>`:v}
          </label>
          ${""}
          ${this._sel?v:d`<button type="button" class="dobrar-tudo" data-cabecas=".shelf-grp > .grp-h" data-escopo=".page" data-min="1" hidden></button>`}
        </div>
        ${this._renderSearchFilters(o,this._catsFiltro(r),s,a,p.length?this._renderBuscaAgrupar(h,u):v)}
        ${p.length?this._renderSearchBlocks(p,t,u):v}
        ${t?this._sel?v:c.length?d`<p class="page-sub" style="margin-top:0">${le(c.length,"folha encontrada","folhas encontradas")}</p>
                <div class="panel" data-resultados>
                  ${(this._procurando?c.slice(0,80):c).map(({b:g,p:x})=>{let _=Pe(x.text),$=Ie(_)||"Folha sem t\xEDtulo";return d`<button class="result" data-resultado style=${this._cv(g)} @click=${()=>this._openPage(g.id,x.id)}>
                      <span class="dot"></span>
                      <span class="r-main">
                        <span class="r-title">${this._highlight(ye($,70),t)}</span>
                        <span class="r-snip">${this._highlight(this._snippet(_,$,t),t)}</span>
                        <span class="r-meta">${g.name}${g.archived?" \xB7 arquivado":""} · ${Bo(x.updated,new Date(this._now))}</span>
                      </span>
                    </button>`})}
                </div>`:p.length?v:this._buscaNada("","",()=>this._query=""):p.length?v:e.every(g=>g.archived)?this._semBlocos("Todos os blocos est\xE3o arquivados.","Incluir arquivados","archive",{[mi]:!0}):this._semBlocos("Nenhum bloco com esses filtros.","Limpar filtros","x",{[to]:"*",[fi]:""})}
        ${this._sel?this._renderSelBar(p):v}
      </section>
    `}_procura(e){this._query=e,this._procurando=!0,clearTimeout(this._procuraT),this._procuraT=setTimeout(()=>{this._procurando=!1,this.requestUpdate()},300)}_renderSearchFilters(e,t,a,o,s=v){let r=this._allBlocks().some(c=>c.archived),n=this._whoOn()||t.length||r;if(!n&&s===v)return v;let l=[this._filtrosVal(e,a),o?"Com arquivados":""].filter(Boolean).join(", ")||"Todos os blocos";return d`<div class="panel alto-lista">${n?this._renderFiltros("filtros",$c,l,d`${this._renderWhoChips(e,to)}
        ${this._renderCatChips(t,a,fi)}
        ${r?this._renderArquivados(o,()=>{this._haptic("light"),se.set(mi,!o),this.requestUpdate()}):v}`):v}${s}</div>`}_renderFiltros(e,t,a,o){let s=Fa(se.get(t));return d`<button type="button" class="filters-label" id=${e} tabindex="-1" aria-expanded=${s?"false":"true"} @click=${()=>{this._haptic("light"),se.set(t,!s),this.requestUpdate()}}>${m("sliders-horizontal","lbl-ic")}<span>Filtros</span>${s&&a?d`<span class="filters-val">· ${a}</span>`:v}</button>
      ${s?v:d`<div class="filtros" role="group" aria-labelledby=${e}>${o}</div>`}`}_filtrosVal(e,t){let a=[];return this._whoOn()&&a.push(e==="*"?"Todos":e),this._catsOn()&&t&&a.push(t==="sem"?"Sem categoria":(this._cat(t)||{}).name||""),a.filter(Boolean).join(", ")}_renderSearchBlocks(e,t,a=""){let o=this._sel,s=this._catsOn()&&this._cats().length>0||this._ownersOn(),r=o?e.filter(h=>o.has(h.id)).length:0,n=r>0&&r===e.length,l=o?d`<div class="sel-head on">
          <button class="icon-btn" @click=${()=>this._selEnd()} aria-label="Cancelar seleção">${m("x")}</button>
          <span class="sel-n">${r?le(r,"selecionado","selecionados"):"Selecionar"}</span>
          <button class="text-btn" data-sel-all @click=${()=>this._selAll(e,n)}>${m(n?"x":"square-check")}${n?"Nenhum":"Todos"}</button>
        </div>`:d`<div class="sel-head">
          <span class="sel-n">${le(e.length,"bloco","blocos")}</span>
          ${s?d`<button class="text-btn" data-sel-start @click=${()=>this._selStart()}>${m("list-checks")}Selecionar</button>`:v}
        </div>`,c=h=>d`<div class="panel shelf-list search-blocks" data-resultados>
        ${tt(h,u=>u.id,u=>{let g=[this._catNome(u),le(this._pagesOf(u.id).length,"folha","folhas"),this._owner(u)?`de ${this._owner(u)}`:"",u.archived?"arquivado":""].filter(Boolean).join(" \xB7 "),x=o&&o.has(u.id);return o?d`<button class="row block-row selr ${x?"on":""}" data-resultado style=${this._cv(u)} role="checkbox" aria-checked=${x?"true":"false"} @click=${()=>this._selToggle(u.id)}>
                  <span class="sel-mark ${x?"on":""}" aria-hidden="true">${m("check")}</span>
                  <span class="tile">${m("notebook")}</span>
                  <span class="grow"><span class="label">${this._highlight(u.name,t)}</span><span class="hint">${g}</span></span>
                </button>`:d`<div class="bl-linha" data-resultado style=${this._cv(u)}><button class="row block-row" @click=${()=>this._openPage(u.id)} @contextmenu=${_=>{s&&(_.preventDefault(),this._selStart(u.id))}} aria-label="Abrir ${u.name}">
                  <span class="tile">${m("notebook")}</span>
                  <span class="grow"><span class="label">${this._highlight(u.name,t)}</span><span class="hint">${g}</span></span>
                  <span class="lapis-lugar"></span>${m("chevron-right","chev")}
                </button>${this._lapis(u,"na-linha")}</div>`})}
      </div>`,p=new Set(se.get(nn,[])||[]);return d`${l}${this._shelfGroups(e,a).map(h=>{let u=`${a}:${h.k||"-"}`,g=p.has(u),x=h.cor?Le(be(h.cor)||be("grafite"),this._dark):"";return d`<section class="shelf-grp ${g?"shut":""}" data-grupo=${u}>
        <button type="button" class="grp-h" style=${x} tabindex="-1" aria-expanded=${g?"false":"true"} @click=${()=>{g?p.delete(u):p.add(u),se.set(nn,[...p]),this.requestUpdate()}}><span class="tile">${m(h.ic)}</span><b>${h.nome}</b><span class="grp-n">${le(h.blocks.length,"bloco","blocos")}</span>${m("chevron-down","seta")}</button>
        ${g?v:c(h.blocks)}
      </section>`})}`}_buscaAgrupar(){return[...this._catsOn()&&this._cats().length?[["cat","Categoria","tag"]]:[],...this._whoOn()?[["quem","De quem \xE9","user-round"]]:[],...this._invAgrupar(),["nenhum","Nenhum","layout-grid"]]}_buscaComo(e=this._buscaAgrupar()){let t=se.get(sn,"")||"",a=e.some(([o])=>o===t)?t:e[0][0];return a==="nenhum"?"":a}_renderBuscaAgrupar(e,t){if(e.length<2)return v;let a=Fa(se.get(rn)),o=t||"nenhum",s=(e.find(([r])=>r===o)||e[0])[1];return d`<div class="agrupar ${a?"fechado":""}">
      <button type="button" class="agrupar-l" id="buscar-agrupar" tabindex="-1" aria-expanded=${a?"false":"true"} @click=${()=>(se.set(rn,!a),this.requestUpdate())}>${m("layers","lbl-ic")}<span>Agrupar por</span>${a?d`<span class="agrupar-val">· ${s}</span>`:v}${m("chevron-down","seta")}</button>
      ${a?v:d`<div class="seg agrupar-seg" role="radiogroup" aria-labelledby="buscar-agrupar" style="--n:${e.length}">
            ${e.map(([r,n,l])=>d`<button type="button" class=${o===r?"on":""} role="radio" aria-checked=${o===r?"true":"false"} @click=${()=>{this._haptic("light"),se.set(sn,r),this.requestUpdate()}}>${m(l)}<span>${n}</span></button>`)}
          </div>`}
    </div>`}_renderSelBar(e){let t=e.filter(a=>this._sel.has(a.id)).length;return d`<div class="sel-bar"><button class="btn primary" data-sel-change ?disabled=${!t} @click=${()=>this._openBulk(e)}>${m("pencil")}${t?`Alterar ${le(t,"bloco","blocos")}`:"Alterar"}</button></div>`}_selStart(e=null){if(this._haptic("light"),!this._sel){this._sel=new Set(e?[e]:[]);try{history.pushState({...history.state||{},rvSel:!0},"")}catch{}}}_selEnd(){history.state&&history.state.rvSel?history.back():this._sel=null}_selToggle(e){this._haptic("light");let t=new Set(this._sel);t.has(e)?t.delete(e):t.add(e),this._sel=t}_selAll(e,t){this._haptic("light"),this._sel=new Set(t?[]:e.map(a=>a.id))}_openBulk(e){let t=e.filter(a=>this._sel.has(a.id)).map(a=>a.id);t.length&&this._openSheet("bulk",{ids:t,category:null,owner:null})}_renderBulkSheet(){let e=this._form,t=le(e.ids.length,"bloco","blocos"),a=this._cats().filter(n=>!n.inactive),o=this._ownersOn()?this._whoNames():[],s=(n,l,c,p=null,h=null)=>{let u=e[n]===l;return d`<button class="pick ${h?"list":""} ${u?"on":""}" role="radio" aria-checked=${u?"true":"false"} style=${h||v} @click=${()=>this._setForm({[n]:l})}>${p?m(p):h?d`<span class="dot"></span>`:v}<span>${c}</span></button>`},r=e.category!==null||e.owner!==null;return d`
      ${this._sheetHead(`Alterar ${t}`)}
      ${this._catsOn()&&this._cats().length?d`<div class="field">
            <span class="flabel" id="bk-cat">${m("tag","lbl-ic")}Categoria</span>
            <div class="chip-row grid bulk-pick" role="radiogroup" aria-labelledby="bk-cat">
              ${s("category",null,"Manter")}${a.map(n=>s("category",n.id,n.name,null,this._cv(n)))}${s("category","","Sem categoria")}
            </div>
          </div>`:v}
      ${this._ownersOn()?d`<div class="field">
            <span class="flabel" id="bk-owner">${m("user-round","lbl-ic")}De quem é</span>
            <div class="chip-row grid bulk-pick" role="radiogroup" aria-labelledby="bk-owner">
              ${s("owner",null,"Manter")}${s("owner","","Todos","users")}${o.map(n=>s("owner",n,n,this._pessoaCor(n)?null:"user-round",this._pessoaCor(n)||null))}
            </div>
          </div>`:v}
      <div class="sheet-actions">
        <button class="btn primary" data-bulk-ok ?disabled=${!r} @click=${()=>this._applyBulk()}>${m("check")}Aplicar</button>
      </div>
    `}async _applyBulk(){let e=this._form,t=[];for(let o of e.ids){let s=this._block(o);if(!s)continue;let r={};e.category!==null&&(s.category||"")!==e.category&&(r.category=e.category),e.owner!==null&&!Se(s.owner||"",e.owner)&&(s.owner||e.owner)&&(r.owner=e.owner),Object.keys(r).length&&t.push({id:o,change:r,before:{category:s.category||"",owner:s.owner||""}})}if(await this._closeSheet(),!t.length)return this._showToast("Nada mudou.");let a=async o=>{for(let s of o)this._putBlock(await this.api.saveBlock({id:s.id,...s.change}))};try{await a(t)}catch(o){return this._showToast(`N\xE3o consegui alterar: ${o.message}`)}this._selEnd(),this._showToast(le(t.length,"bloco alterado","blocos alterados"),{label:"Desfazer",run:()=>a(t.map(o=>({id:o.id,change:Object.fromEntries(Object.keys(o.change).map(s=>[s,o.before[s]]))}))).catch(o=>this._showToast(`N\xE3o consegui desfazer: ${o.message}`))})}_snippet(e,t,a){let o=e.slice(e.indexOf(t)+t.length).replace(/\s+/g," ").trim(),s=Eo(o,a,t);return s<=60?o.slice(0,160):`\u2026${o.slice(s-40,s+120)}`}_highlight(e,t){let a=[],o=0;for(let[s,r]of t?qs(e,t):[])s>o&&a.push(e.slice(o,s)),a.push(d`<mark>${e.slice(s,r)}</mark>`),o=r;return o<e.length&&a.push(e.slice(o)),a}_configTabs(){return[["integracoes","Integra\xE7\xF5es","blocks","integra\xE7\xF5es"],["dados","Dados","archive","dados e backup"],["aparencia","Apar\xEAncia","palette","apar\xEAncia"],["opcoes","Op\xE7\xF5es","toggle-right","op\xE7\xF5es"]]}_configTab(){let e=this._configTabs(),t=this._view().tab;return e.some(a=>a[0]===t)?t:e[0][0]}_configPath(e){return e==="integracoes"?"/config":`/config/${e}`}_sideOn(){return!!this._sideWide&&!this._fullOn()}_moreRows(){let e=this._configTabs().map(o=>o[3]),t=`${e.slice(0,-1).join(", ")} e ${e[e.length-1]}.`,a=this._sideOn();return[...this._catsOn()?[["/categorias","tag","Categorias","Para agrupar os blocos, cada uma com a sua cor."]]:[],["/graficos","chart-column","Gr\xE1ficos","Blocos parados, h\xE1bito de escrita e listas por marcar."],["/relatorio","clipboard-list","Relat\xF3rio","Os blocos e as folhas, para imprimir ou salvar em PDF."],["/config","settings-2","Configura\xE7\xF5es",t[0].toUpperCase()+t.slice(1)],["/sobre","info","Sobre","CorrerIA Code, os apps e o GitHub."]].filter(([o])=>!(a&&_c.includes(o)))}_memoriaIaCall(e,t={}){return this.api.memoriaIa(e,t)}_secHead(e,t,a=null){return d`<div class="mais-head"><span class="mais-ic" aria-hidden="true">${m(e)}</span><h2>${t}</h2></div>${a?d`<p class="panel-lead">${a}</p>`:v}`}_renderFoot(){return d`<p class="foot"><b>Memor<span class="ia">IA</span></b><br />v${this._version} · Cadernos de anotação que abrem na hora certa.</p>`}_renderMore(){return d`
      <section class="page">
        ${this._renderHead("Mais",null)}
        <div class="panel more-menu" role="navigation" aria-label="Mais">
          <ul>
            ${this._moreRows().map(([e,t,a,o])=>d`<li>
                <button class="more-row" @click=${()=>this._openFromMenu(e)}>
                  <span class="mais-ic" aria-hidden="true">${m(t)}</span>
                  <span class="mb"><b>${a}</b><span>${o}</span></span>
                  ${m("chevron-right","chev")}
                </button>
              </li>`)}
          </ul>
        </div>
        ${this._renderFoot()}
      </section>
    `}_renderConfig(){let e=this._configTabs(),t=this._configTab(),a=r=>{r!==t&&(this._haptic("light"),this._go(this._configPath(r),!0,history.state&&history.state.rvUp?{rvUp:!0}:null))},o,s=this._buscando("config");return s||this._cfgTodas?o=d`${this._renderInventarioPanel()} ${this._renderCorreriaPanel()} ${this._renderAiPanel()} ${this._aiOn()&&this.api.memoriaIa?this._renderMemoriaIa():v} ${this._aiOn()&&this.api.voiceStatus?this._renderVoicePanel():v}
        ${this._aiOn()?this._renderUsage():v} ${this._renderSensorPanel()} ${this._renderDataPanel()} ${this._renderAppearanceTab()} ${this._renderOptionsTab()}`:t==="integracoes"?o=d`${this._renderInventarioPanel()} ${this._renderCorreriaPanel()} ${this._renderAiPanel()} ${this._aiOn()&&this.api.memoriaIa?this._renderMemoriaIa():v} ${this._aiOn()&&this.api.voiceStatus?this._renderVoicePanel():v}
        ${this._aiOn()?this._renderUsage():v} ${this._renderSensorPanel()}`:t==="dados"?o=this._renderDataPanel():t==="aparencia"?o=this._renderAppearanceTab():o=this._renderOptionsTab(),d`
      <section class="page config-page">
        ${this._renderHead("Configura\xE7\xF5es",null,!0)}
        ${this._buscaCampo("config","Procurar",!1,d`<button type="button" class="dobrar-tudo" data-cabecas=".panel > .mais-head" data-escopo=".page" data-todas hidden></button>`)}${this._buscaNada("config","config-nada")}
        ${s?d`<div class="config-tudo cfg-pares">${o}</div>`:d`<div class="tabs-wrap"><div class="seg compact more-tabs" role="tablist" aria-label="Seções de Configurações" @scroll=${()=>this._markTabs()}>
          ${e.map(([r,n,l])=>d`<button class=${t===r?"on":""} role="tab" aria-selected=${t===r?"true":"false"} @click=${()=>a(r)}>${m(l)}<span>${n}</span></button>`)}
        </div><span class="tabs-fim esq" aria-hidden="true">${m("chevron-left")}</span><span class="tabs-fim dir" aria-hidden="true">${m("chevron-right")}</span></div>
        <div class="cfg-pares" role="tabpanel" aria-label=${e.find(r=>r[0]===t)[1]}>${o}</div>`}
      </section>
    `}_buscaConfig(){let e=this.renderRoot&&this.renderRoot.querySelector(".config-page .config-tudo"),t=this.renderRoot&&this.renderRoot.querySelector("#config-nada"),a=!e||this._buscaCartoes(e,"config");t&&(t.hidden=a||!this._buscando("config"))}_switch(e,t,a){return d`<label class="switch"><input type="checkbox" switch role="switch" .checked=${e} @change=${a} aria-label=${t} /><span class="track"></span></label>`}_renderAppearanceTab(){let e=this._accentDaily(),t=e?this._accent().id:this._app("accent","lilas");return d`
      <div class="panel">
        ${this._secHead("contrast","Tema","Cada aparelho guarda a sua escolha.")}
        ${br({theme:this._theme,onTheme:a=>this._setTheme(a),icon:m})}
      </div>
      <div class="panel">
        ${this._secHead("palette","Cor do app","Vale para todos os aparelhos. Num bloco, vale a cor dele.")}
        <div class="row switch-row daily-row">
          <div class="grow"><div class="label">${m("calendar-days","lbl-ic")}Cor do dia</div><div class="hint">Muda a cor do app todo dia.</div></div>
          ${this._switch(e,"Cor do dia",a=>this._saveSettings({app:{accent_daily:a.target.checked?null:!1}}))}
        </div>
        ${Ua({palette:at,value:t,onPick:a=>this._saveSettings({app:{accent:a,accent_daily:!1}})})}
      </div>
      <div class="panel">
        ${this._secHead("pen-line","Letra de m\xE3o")}
        <div class="row switch-row">
          <div class="grow"><div class="label">${m("pen-line","lbl-ic")}Folhas com letra de mão</div><div class="hint" style="white-space:normal">Como num caderno de verdade.</div></div>
          ${this._switch(this._app("hand",!0),"Letra de m\xE3o",a=>this._saveSettings({app:{hand:a.target.checked}}))}
        </div>
      </div>
    `}_renderOptionsTab(){let e=je(this._data),t=this._catsOn(),a=this._ownersOn(),o=this._app("view","caderno"),s=(r,n,l)=>d`<button role="radio" aria-checked=${o===r?"true":"false"} class=${o===r?"on":""}
      @click=${()=>this._saveSettings({app:{view:r==="rolar"?"rolar":null}})}>${m(l)}${n}</button>`;return d`<div class="panel" id="modo-ver">
      ${this._secHead("book-open","Modo de ver")}
      <div class="row" style="display:block">
        <div class="label">${m("book-open","lbl-ic")}As folhas</div>
        <div class="seg view-seg" role="radiogroup" aria-label="Modo de ver">${s("caderno","Caderno","notebook")}${s("rolar","Rolar","file-text")}</div>
        <div class="hint view-hint">${o==="rolar"?"As folhas uma embaixo da outra: a tela rola.":"Uma folha de cada vez, como num caderno."}</div>
      </div>
      ${""}
      <div class="row switch-row">
        <div class="grow"><div class="label">${m("maximize","lbl-ic")}Tela cheia</div><div class="hint" style="white-space:normal">Um botão no alto mostra só a folha, na tela toda, como numa TV.</div></div>
        ${this._switch(this._fullAllowed(),"Tela cheia",r=>this._saveSettings({app:{full_off:r.target.checked?null:!0}}))}
      </div>
    </div>
    <div class="panel" id="organizar">
      ${this._secHead("library","Blocos")}
      <div class="row switch-row">
        <div class="grow"><div class="label">${m("tag","lbl-ic")}Usar categorias</div><div class="hint" style="white-space:normal">Separe os blocos por assunto, cada um com a sua cor.</div></div>
        ${this._switch(t,"Usar categorias",r=>this._saveSettings({app:{cats_off:r.target.checked?null:!0}}))}
      </div>
      <div class="row switch-row">
        <div class="grow"><div class="label">${m("users","lbl-ic")}Controle por pessoa</div><div class="hint" style="white-space:normal">Cada bloco tem dono, e cada pessoa vê os seus no Agora.</div></div>
        ${this._switch(a,"Controle por pessoa",r=>this._saveSettings({app:{owners_off:r.target.checked?null:!0}}))}
      </div>
    </div>
    <div class="panel" id="periodos">
      ${this._secHead("sun-moon","Per\xEDodos do dia","Os blocos de um per\xEDodo abrem sozinhos a partir desse hor\xE1rio.")}
      ${We.map(r=>d`<div class="row">
          <span class="tile" style=${Le(this._accent(),this._dark)}>${m(r.icon)}</span>
          <div class="grow"><div class="label">${r.label}</div><div class="hint">começa às</div></div>
          ${this._timeSelect(e[r.id],`Come\xE7o da ${r.label}`,n=>this._saveSettings({periods:{[r.id]:n}}))}
        </div>`)}
    </div>
    ${this._renderShortcut()}`}_renderShortcut(){return this._atalho?d`<div class="panel shortcut" id="atalho">
      ${this._secHead("smartphone","Atalho no celular","Um \xEDcone na tela inicial do celular que abre o MemorIA direto.")}
      <ol class="steps">
        <li>No app do Home Assistant: <b>Configurações › Aplicativo complementar › Gerenciar atalhos</b>.</li>
        <li>Em <b>Atalho fixado</b>, escolha o tipo <b>Painel</b> e cole o <b>Caminho</b> abaixo.</li>
      </ol>
      <label class="field">
        <span class="flabel">${m("smartphone","lbl-ic")}Caminho</span>
        <span class="copy-row"
          ><input type="text" id="mm-atalho" readonly .value=${this._atalho} @focus=${e=>e.target.select()} /><button
            type="button"
            class="btn outline"
            @click=${()=>this._copyShortcut()}
          >
            ${m("copy")}Copiar
          </button></span
        >
      </label>
    </div>`:v}async _copyShortcut(){let e=this.renderRoot.querySelector("#mm-atalho");try{await navigator.clipboard.writeText(e.value),this._showToast("Caminho copiado")}catch{e.focus(),e.select(),this._showToast("Toque e segure no texto para copiar")}}_renderInventarioPanel(){let e=this._rooms||{},t=this._roomsOn(),a=this._equipsOn(),o=(e.comodos||[]).length,s=(e.itens||[]).length,r=v;if(t||a){let l=!!this._roomsBusy,c=[t&&o?le(o,"c\xF4modo","c\xF4modos"):"",a&&s?le(s,"equipamento","equipamentos"):""].filter(Boolean).join(" \xB7 "),p=l?"off":c?e.erro?"warn":"ok":"bad",h=l?"Verificando\u2026":c||(e.encontrado?"Nada cadastrado":"InventarIA n\xE3o encontrado"),u=l?"":e.erro||(c?"":e.encontrado?"Cadastre os c\xF4modos e os itens no InventarIA.":"Instale ou atualize o InventarIA neste Home Assistant.");r=d`<div class="sub-op"><div class="sub-box"><div class="ai-state ${p}"><span class="dot"></span><div><b>${h}</b>${u?d`<span>${u}</span>`:v}</div></div>
        <div class="ai-actions"><button class="btn outline" ?disabled=${l} @click=${()=>this._refreshRooms()}>${m("rotate-ccw")}Verificar de novo</button></div></div></div>`}let n=(l,c,p,h,u)=>d`<div class="row switch-row">
      <div class="grow"><div class="label">${m(c,"lbl-ic")}${l}</div><div class="hint" style="white-space:normal">${h}</div></div>
      ${this._switch(p,l,g=>this._toggleInv(u,g.target.checked))}
    </div>`;return d`<div class="panel" id="inventario">
      ${this._secHead("house","InventarIA","Para ligar um bloco a um c\xF4modo ou a um equipamento da casa.")}
      ${n("C\xF4modos do InventarIA","door-open",t,"Cada bloco pode ter c\xF4modos, e Blocos agrupa por c\xF4modo.","rooms_on")}
      ${n("Equipamentos do InventarIA","package",a,"Cada bloco pode ser de um equipamento. O InventarIA mostra as anota\xE7\xF5es na ficha do equipamento.","equips_on")}
      ${(t||a)&&(!e.encontrado||e.bens)?n("Bens do InventarIA","car",this._app("bens_on",!1)===!0,"Um bloco pode ser de um bem, como a casa ou o carro.","bens_on"):v}
      ${(t||a)&&e.encontrado&&!e.erro&&!e.bens?d`<div class="row" id="inv-bens-motivo">
            <div class="grow"><div class="label">${m("car","lbl-ic")}Bens do InventarIA</div><div class="hint" style="white-space:normal">O InventarIA não está compartilhando os bens: ligue em InventarIA › Configurações › Opções › Usar bens.</div></div>
          </div>`:v}
      ${r}
    </div>`}async _toggleInv(e,t){await this._saveSettings({app:{[e]:t?!0:null}}),await this._refreshRooms()}async _refreshRooms(){if(this.api.rooms){this._roomsBusy=!0,this.requestUpdate();try{this._rooms=await this.api.rooms(!0)}catch{}this._roomsBusy=!1,this.requestUpdate()}}_renderCorreriaPanel(){let e=this._app("correria",!1)===!0,t=this._correria&&this._correria.ultimo,a="";if(t&&t.em){let o=new Date(t.em);if(!Number.isNaN(o.getTime())){let s=new Date(this._now),r=Math.round((new Date(s.getFullYear(),s.getMonth(),s.getDate())-new Date(o.getFullYear(),o.getMonth(),o.getDate()))/864e5),n=r===0?"hoje":r===1?"ontem":`em ${String(o.getDate()).padStart(2,"0")}/${String(o.getMonth()+1).padStart(2,"0")}`;a=`${t.cliente||"CorrerIA"} usou ${n} \xE0s ${Da(o)}`}}return d`<div class="panel" id="correria">
      ${this._secHead("zap","CorrerIA")}
      <div class="row switch-row">
        <div class="grow"><div class="label">${m("zap","lbl-ic")}Usar com o CorrerIA</div><div class="hint" style="white-space:normal">Veja e mude os seus blocos pela Conversa do CorrerIA, pelo WhatsApp ou por outra IA.</div></div>
        ${this._switch(e,"Usar com o CorrerIA",o=>this._saveSettings({app:{correria:o.target.checked?!0:null}}))}
      </div>
      ${e?d`<div class="sub-op"><div class="sub-box"><div class="ai-state ${a?"ok":"off"} correria-uso"><span class="dot"></span><div>${a?d`<b>${a}</b>`:d`<b>Nenhum pedido</b><span>Faça um pedido na Conversa do CorrerIA.</span>`}</div></div></div></div>`:v}
    </div>`}_renderSensorPanel(){let e=this._app("sensor",!0);return d`<div class="panel" id="sensor">
      ${this._secHead("activity","Sensores no Home Assistant")}
      <div class="row switch-row">
        <div class="grow"><div class="label">${m("activity","lbl-ic")}Criar sensores</div><div class="hint" style="white-space:normal">O que o MemorIA acompanha aparece no Home Assistant, para usar em painéis e automações.</div></div>
        ${this._switch(e,"Criar sensores",t=>this._saveSettings({app:{sensor:t.target.checked}}))}
      </div>
      ${e?d`<div class="sub-op"><div class="sub-box sensor-list">
            ${[["sensor.memoria_agora","o bloco e a folha do momento"],["sensor.memoria_proximo","a hora do pr\xF3ximo bloco ou folha com hor\xE1rio"],["sensor.memoria_dias_sem_escrever","os dias sem escrever"],...this._aiOn()?[["sensor.memoria_ia_hoje","pedidos \xE0 IA hoje"]]:[]].map(([t,a])=>d`<div class="sensor-row"><code>${t}</code><span>${a}</span></div>`)}
          </div></div>`:v}
    </div>`}_renderCategories(){let e=this._cats(),t=this._blocks(),a=e.filter(c=>!c.inactive&&this._casa("cats",c.name)),o=e.filter(c=>c.inactive&&this._casa("cats",c.name)),s=this._buscando("cats"),r=(c,p,h)=>d`<div class="mais-head"><span class="mais-ic" aria-hidden="true">${m(c)}</span><h2>${p}</h2><small class="mh-count">${h}</small></div>`,n=d`<button type="button" class="dobrar-tudo" data-cabecas=".cats-panel > .mais-head" data-escopo=".page" data-min="1" hidden></button>`,l=c=>{let p=t.filter(g=>g.category===c.id),h=this._data.blocks.filter(g=>g.archived&&g.category===c.id).length,u=[p.length?`${le(p.length,"bloco","blocos")}: ${p.map(g=>g.name).join(", ")}`:h?"":"Nenhum bloco",h?le(h,"arquivado","arquivados"):""].filter(Boolean).join(" \xB7 ");return d`<button class="row cat-row" data-resultado style=${Le(be(c.color)||be("grafite"),this._dark)} @click=${()=>this._openCategorySheet(c)}>
        <span class="tile">${m("tag")}</span>
        <div class="grow"><div class="label">${c.name}</div><div class="hint">${u}</div></div>
        ${m("chevron-right","chev")}
      </button>`};return d`<section class="page">
      ${this._renderHead("Categorias",null,!0)}
      ${e.length>1?this._buscaCampo("cats","Procurar categoria",!a.length&&!o.length,n):e.length?d`<div class="dobrar-linha">${n}</div>`:v}
      ${a.length||!s?d`<section class="panel cats-panel" id="cats-ativas" data-resultados>
            ${e.length?r("tag","Ativas",a.length):v}
            ${e.length?a.length?tt(a,c=>c.id,l):d`<div class="row"><div class="hint">Nenhuma categoria ativa.</div></div>`:d`<div class="empty"><div class="em-icon">${m("tag")}</div><h3>Agrupe os blocos</h3><p>Por exemplo Trabalho, Casa e Estudos. Em Blocos, filtre por categoria.</p></div>`}
            ${e.length?v:d`<div class="btn-row nova-fim"><button class="btn nova nova-cat" @click=${()=>this._openCategorySheet(null)}>${m("plus")}Nova categoria</button></div>`}
          </section>`:v}
      ${o.length?d`<section class="panel cats-panel inativas ${s?"buscando":""}" id="cats-inativas" data-inicio-fechado data-resultados>${r("eye-off","Inativas",o.length)}${tt(o,c=>c.id,l)}</section>`:v}
    </section>`}_renderAbout(){return d`<section class="page">
      ${this._renderHead("Sobre",null,!0)} ${mr({app:"MemorIA",version:this._version})}
    </section>`}_renderDataPanel(){let e=this._backups,t={csv:"sheet",json:"braces",zip:"archive"},a=this._dadosNaoAbriu(),o=(s,r,n,l)=>d`<li>
      <div class="ot"><b>${m(t[s],"lbl-ic")}${r}</b><span>${n}</span></div>
      ${a?d`<button class="btn outline sm" disabled>${m("download")}${l}</button>`:d`<a class="btn outline sm" href=${this.api.exportUrl(s)||"#"} download @click=${c=>this._export(s,c)}>${m("download")}${l}</a>`}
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
          <button class="btn primary sm" ?disabled=${a||this._busy==="backup"||e&&e.available===!1} @click=${()=>this._createBackup()}>${m("archive")}${this._busy==="backup"?"Criando\u2026":"Criar backup"}</button>
          <button class="btn outline sm" @click=${()=>this._openBackups()}>${m("archive-restore")}Ver backups</button>
        </div>
        ${e&&e.available===!1?d`<p class="data-note">O app não consegue gravar na pasta do Home Assistant onde ficam os backups. Confira se há espaço livre e reinicie o MemorIA em Configurações › Aplicativos do Home Assistant.</p>`:v}
      </div>
      <div class="panel">
        ${this._secHead("upload","Importar","Um .zip ou .json exportado pelo MemorIA. Antes, o app guarda uma c\xF3pia do que existe hoje.")}
        <div class="btn-row sec-actions"><button class="btn outline sm" @click=${()=>this._pickImport()}>${m("upload")}Escolher arquivo</button></div>
      </div>
      <div class="panel">
        ${this._secHead("archive-restore","Vers\xF5es anteriores","O app guarda uma c\xF3pia sozinho enquanto voc\xEA usa e antes de importar, restaurar ou come\xE7ar do zero.")}
        <div class="btn-row sec-actions"><button class="btn outline sm" @click=${()=>this._openVersions()}>${m("archive-restore")}Ver versões</button></div>
      </div>
      <div class="panel" id="onde">
        ${this._secHead("database","Onde ficam os dados","Os backups do Home Assistant guardam os blocos, as folhas, os ajustes e as vers\xF5es anteriores.")}
      </div>
      <div class="panel">
        ${this._secHead("trash","Come\xE7ar do zero","Apaga os blocos e as folhas. As categorias, os hor\xE1rios e os ajustes ficam. Antes, o app guarda uma c\xF3pia em Vers\xF5es anteriores.")}
        <div class="btn-row sec-actions"><button class="btn danger sm" @click=${()=>this._confirmErase()}>${m("trash")}Apagar tudo</button></div>
      </div>
    </div>`}_renderAiPanel(){let e=this._ai||{},t=e.entities||[],a=this._app("ai_entity",""),o=this._app("ai_photos",""),s=this._aiChecking?"off":e.ready&&e.images?"ok":e.ready?"warn":"bad",r=this._aiChecking?"Verificando\u2026":e.ready&&e.images?"Pronta para ler fotos":e.ready?"S\xF3 l\xEA mensagens":e.sem_ia?"N\xE3o configurada":"A IA n\xE3o est\xE1 pronta",n="";e.ready&&(n=`Usando ${e.using.name}${a?"":", a IA padr\xE3o do Home Assistant"}.`,e.photos&&(n+=` Para fotos, ${e.photos.name}.`)),e.sem_ia?n=`Nenhuma IA no Home Assistant. ${t.length?"Escolha uma na lista abaixo.":"Siga os passos abaixo."}`:e.reason&&(n=`${n} ${e.reason}`.trim());let l=this._aiOn(),c=d`${this._secHead("sparkles","IA","Usa a IA do Home Assistant ou o Claude e o Gemini pelo CorrerIA.")}
      <div class="row switch-row ai-switch">
        <div class="grow"><div class="label">${m("sparkles","lbl-ic")}Usar IA</div><div class="hint" style="white-space:normal">A IA organiza o que você fala, lê fotos e mensagens e conversa com você.</div></div>
        ${this._switch(l,"Usar IA",p=>this._setAiOn(p.target.checked))}
      </div>`;return l?d`<div class="panel" id="leitura-ia">
      ${c}
      <div class="sub-op"><div class="sub-box">
      <div class="ai-state ${s}"><span class="dot"></span><div><b>${r}</b>${n?d`<span>${n}</span>`:v}</div></div>
      ${t.length||a||o?d`<label class="field">
              <span class="flabel">${m("message-circle","lbl-ic")}Para conversar</span>
              <select class="select" aria-label="IA para conversar" @change=${p=>this._chooseAi(p.target.value)}>
                <option value="" ?selected=${!a}>Padrão do Home Assistant</option>
                ${t.map(p=>d`<option value=${p.id} ?selected=${p.id===a}>${p.name}${p.available?"":" (indispon\xEDvel)"}</option>`)}
                ${""}
                ${a&&!t.some(p=>p.id===a)?d`<option value=${a} selected>${ri(a)}</option>`:v}
              </select>
            </label>
            <label class="field">
              <span class="flabel">${m("scan-text","lbl-ic")}Para ler fotos e PDFs</span>
              <select class="select" aria-label="IA para ler fotos e PDFs" @change=${p=>this._chooseAi(p.target.value,"ai_photos")}>
                <option value="" ?selected=${!o}>Igual à de conversar</option>
                ${t.filter(p=>p.images||p.id===o).map(p=>d`<option value=${p.id} ?selected=${p.id===o}>${p.name}${p.available?"":" (indispon\xEDvel)"}</option>`)}
                ${o&&!t.some(p=>p.id===o)?d`<option value=${o} selected>${ri(o)}</option>`:v}
              </select>
            </label>`:v}
      ${""}
      ${!e.sem_ia&&!(e.ready&&!e.images)?v:d`<div class="steps-box">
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
      <div class="ai-actions"><button class="btn outline" ?disabled=${this._aiChecking} @click=${()=>this._refreshAi()}>${m("rotate-ccw")}Verificar de novo</button></div>
    </div>`:d`<div class="panel" id="leitura-ia">${c}</div>`}_passoFalar(){let e=this._form||{};return this._sheet==="new"&&(e.step==="voice"||e.step==="loading"&&e.prevStep==="voice")}_renderSheet(){if(!this._sheet)return v;let e=v;this._sheet==="block"?e=this._renderBlockSheet():this._sheet==="category"?e=this._renderCategorySheet():this._sheet==="link"?e=this._renderLinkSheet():this._sheet==="chat"?e=this._renderChatSheet():this._sheet==="pagemenu"?e=this._renderPageMenu():this._sheet==="new"?e=this._renderNewSheet():this._sheet==="confirm"?e=this._renderConfirm():this._sheet==="versions"?e=this._renderVersions():this._sheet==="backups"?e=this._renderBackups():this._sheet==="bulk"?e=this._renderBulkSheet():this._sheet==="graficos"&&(e=Os(this,m));let t=this._passoFalar();return d`
      <div class="scrim ${this._sheet==="chat"?"chat-scrim":""}" @click=${()=>this._sheetBack()}></div>
      <div class="sheet ${Cc.has(this._sheet)&&!t?"larga":""} ${t?"falar":""} ${this._sheet==="chat"?"sheet-chat":""}" tabindex="-1" role="dialog" aria-modal="true" @keydown=${a=>a.key==="Escape"&&this._sheetBack()}>
        ${e}
      </div>
      ${this._renderSair()}
    `}_sheetHead(e,t,a=""){return d`<div class="sheet-head">
      ${t?d`<button class="icon-btn back" @click=${t} aria-label="Voltar">${m("chevron-left")}</button>`:v}
      <h3 class="display">${m(a||Ec(e),"sh-ic")}${e}</h3>
      <button class="icon-btn" tabindex="-1" @click=${()=>this._sheetBack()} aria-label="Fechar">${m("x")}</button>
    </div>`}_timeSelect(e,t,a){let o=Ye(e)||"",s=Array.from({length:48},(r,n)=>`${ia(n>>1)}:${n%2?"30":"00"}`);return o&&!s.includes(o)&&(s.push(o),s.sort()),d`<select class="select time-select" aria-label=${t} @change=${r=>Ye(r.target.value)&&a(Ye(r.target.value))}>
      ${s.map(r=>d`<option value=${r} ?selected=${r===o}>${r}</option>`)}
    </select>`}_timePicker(e,t="Hor\xE1rio"){let a=r=>r.closest(".add-time-wrap").querySelectorAll("select"),o=r=>{let[n,l]=a(r.currentTarget);n.value="",l.value="",this._tpHour="",window.__selectSheet&&window.__selectSheet.open&&window.__selectSheet.open(n)},s=this._tpHour||"00";if(this._tpTyping===t){let r=n=>{let l=Ye(gn(n.value));if(!l){this._showToast("Escreva o hor\xE1rio, como 07:10"),n.focus();return}this._tpTyping="",this.requestUpdate(),e(l)};return d`<span class="add-time-wrap"><span class="tp-digitar">
        <input class="tp-input" type="text" inputmode="numeric" maxlength="5" placeholder="07:10" aria-label="Horário" enterkeyhint="done"
          @input=${n=>n.target.value=gn(n.target.value)}
          @keydown=${n=>{Be(n)?(n.preventDefault(),r(n.target)):n.key==="Escape"&&(this._tpTyping="",this.requestUpdate())}} />
        <button class="icon-btn tp-ok" aria-label="Pôr o horário" @click=${n=>r(n.currentTarget.parentElement.querySelector("input"))}>${m("check")}</button>
        <button class="icon-btn tp-x" aria-label="Cancelar" @click=${()=>(this._tpTyping="",this.requestUpdate())}>${m("x")}</button>
      </span></span>`}return d`<span class="add-time-wrap"><button class="pick add-time" @click=${o}>${m("plus")}<span>${t}</span></button>
      <select class="tp-box" tabindex="-1" aria-label="Hora" @change=${r=>{if(r.target.value==="digitar"){r.target.value="",this._tpTyping=t,this.requestUpdate(),this.updateComplete.then(()=>{let l=this.renderRoot.querySelector(".tp-input");l&&l.focus()});return}this._tpHour=r.target.value,this.requestUpdate();let n=a(r.target)[1];this.updateComplete.then(()=>window.__selectSheet&&window.__selectSheet.open(n))}}><option value="" hidden selected></option><option value="digitar">Digitar o horário</option>${Array.from({length:24},(r,n)=>d`<option value=${ia(n)}>${ia(n)}h</option>`)}</select>
      <select class="tp-box" tabindex="-1" aria-label="Minutos" @change=${r=>{let n=Ye(`${this._tpHour}:${r.target.value}`),[l,c]=a(r.target);l.value="",c.value="",n&&e(n)}}><option value="" hidden selected></option>${Array.from({length:12},(r,n)=>d`<option value=${ia(n*5)}>${s}:${ia(n*5)}</option>`)}</select>
    </span>`}_nbOn(){return this._app("correria",!1)===!0&&!!(this._notebook&&this._notebook.conectado)}_renderNotebookRows(e){let t=(this._notebook.blocos||{})[e.id],a=t?t.estado==="erro"?"bad":t.estado==="fila"?"off":"ok":"";return d`<div class="row nb-row">
        <div class="grow">
          <div class="label">${m("send","lbl-ic")}Gemini Notebook</div>
          <div class="hint" style="white-space:normal">Guarda o texto das folhas deste bloco no seu notebook do Google.</div>
          ${e.nb&&t?d`<div class="nb-status ${a}" role="status"><span class="dot"></span>${t.texto}</div>`:v}
        </div>
        <label class="switch"><input type="checkbox" switch role="switch" .checked=${!!e.nb} @change=${o=>this._setForm({nb:o.target.checked})} aria-label="Gemini Notebook" /><span class="track"></span></label>
      </div>
      ${e.nb?d`<div class="row sub-row">
            <div class="grow">
              <div class="label">${m("rotate-ccw","lbl-ic")}Mandar de novo quando mudar</div>
              <div class="hint" style="white-space:normal">Toda semana, se o bloco mudou, manda o texto de novo. Cada envio entra no notebook como uma cópia nova; as antigas ficam lá até você apagar.</div>
            </div>
            <label class="switch"><input type="checkbox" switch role="switch" .checked=${!!e.nbAuto} @change=${o=>this._setForm({nbAuto:o.target.checked})} aria-label="Mandar de novo quando mudar" /><span class="track"></span></label>
          </div>`:v}`}async _nbMandar(e){try{this._notebook=await this.api.notebookMandar(e),this._showToast("Na fila do CorrerIA para o Gemini Notebook")}catch(t){this._showToast(`N\xE3o consegui mandar: ${t.message}`)}}_renderBlockSheet(){let e=this._form,t=je(this._data),a=o=>this._setForm({periods:e.periods.includes(o)?e.periods.filter(s=>s!==o):[...e.periods,o]});return d`
      ${this._sheetHead(e.id?"Ajustes do bloco":"Novo bloco")}
      <label class="field">
        <span class="flabel">${m("pencil","lbl-ic")}Nome</span>
        <input type="text" maxlength="60" .value=${e.name} placeholder="Ex.: Diário, Treino, Trabalho" @input=${o=>this._setForm({name:o.target.value})} @keydown=${o=>Be(o)&&this._saveBlockSheet()} />
      </label>
      ${this._catsOn()?d`<div class="field">
        <span class="flabel">${m("tag","lbl-ic")}Categoria</span>
        <div class="chip-row grid cat-pick">
          <button class="pick ${!e.category&&e.newCat==null?"on":""}" @click=${()=>this._setForm({category:"",newCat:null})}>${m("x")}<span>Sem categoria</span></button>
          ${this._cats().filter(o=>!o.inactive||o.id===e.category).map(o=>d`<button class="pick list ${e.category===o.id&&e.newCat==null?"on":""}" style=${Le(be(o.color)||be("grafite"),this._dark)} @click=${()=>this._setForm({category:o.id,newCat:null})}><span class="dot"></span><span>${o.name}</span></button>`)}
          <button class="pick ${e.newCat!=null?"on":""}" @click=${()=>{this._setForm({newCat:e.newCat==null?"":e.newCat}),this.updateComplete.then(()=>{let o=this.renderRoot.querySelector(".new-cat input");o&&o.focus()})}}>${m("plus")}<span>Nova</span></button>
        </div>
        ${e.newCat!=null?d`<label class="new-cat"><input type="text" maxlength="40" .value=${e.newCat} placeholder="Nome da nova categoria" aria-label="Nome da nova categoria" @input=${o=>this._setForm({newCat:o.target.value})} @keydown=${o=>Be(o)&&this._saveBlockSheet()} /></label>`:v}
      </div>`:v}
      ${this._ownersOn()?this._renderOwnerPick(e):v}
      ${this._renderInvFields(e)}
      <div class="field">
        <span class="flabel">${m("palette","lbl-ic")}Cor da capa</span>
        ${Ua({palette:at,value:e.color,rotulo:"Cor da capa",onPick:o=>this._setForm({color:o})})}
      </div>
      <div class="field">
        <span class="flabel">${m("notebook-text","lbl-ic")}Folha</span>
        <div class="papers">
          ${is.map(o=>d`<button class="paper-opt ${e.paper===o?"on":""}" @click=${()=>this._setForm({paper:o})}><span class="sw-paper ${o}"></span>${vc[o]}</button>`)}
        </div>
      </div>
      <div class="field" data-vazio="Nunca">
        <span class="flabel">${m("clock","lbl-ic")}Quando abrir sozinho</span>
        <div class="chip-row grid periods-pick">
          ${We.map(o=>d`<button class="pick ${e.periods.includes(o.id)?"on":""}" aria-pressed=${e.periods.includes(o.id)?"true":"false"} @click=${()=>a(o.id)}>${m(o.icon)}<span>${o.label}</span><small class="pick-sub">${t[o.id]}</small></button>`)}
        </div>
        <div class="time-list">
          ${e.times.map(o=>d`<span class="time-chip">${o}<button aria-label="Tirar ${o}" @click=${()=>this._setForm({times:e.times.filter(s=>s!==o)})}>${m("x")}</button></span>`)}
          ${e.times.length<24?this._timePicker(o=>this._setForm({times:[...new Set([...e.times,o])].sort()}),e.times.length?"Outro hor\xE1rio":"Hor\xE1rio exato"):v}
        </div>
      </div>
      ${e.periods.length||e.times.length?this._durPick(e.dur||0,o=>this._setForm({dur:o})):v}
      ${""}
      ${e.id?d`<div class="field block-opts">
            <span class="flabel">${m("sliders-horizontal","lbl-ic")}Opções</span>
            <div class="opt-rows">
              <div class="row">
                <div class="grow">
                  <div class="label">${m("archive","lbl-ic")}Arquivar</div>
                  <div class="hint">Fica em Arquivados, no fim de Blocos, e não abre sozinho. Nada é apagado.</div>
                </div>
                <label class="switch"><input type="checkbox" switch role="switch" .checked=${!!e.archived} @change=${o=>this._setForm({archived:o.target.checked})} aria-label="Arquivar" /><span class="track"></span></label>
              </div>
              ${this._nbOn()?this._renderNotebookRows(e):v}
            </div>
          </div>`:v}
      <div class="sheet-actions">
        ${e.id?d`<button class="btn danger" @click=${()=>this._confirmDeleteBlock()} aria-label="Apagar bloco">${m("trash")}</button>`:v}
        ${e.id||this._janelaEst&&this._janelaEst.depois==="folha"?v:d`<button class="btn outline outro" ?disabled=${e.busy} @click=${()=>this._saveBlockSheet({},!0)}>${m("plus")}Adicionar e abrir outro</button>`}
        <button class="btn primary" ?disabled=${e.busy} @click=${()=>this._saveBlockSheet()}>${m(e.id?"check":"plus")}${e.id?"Salvar":"Adicionar"}</button>
      </div>
    `}_renderInvFields(e){let t=this._roomsOn(),a=t||this._equipsOn()?this._invRooms():[],o=this._equipsOn()?this._invItems():[];if(!(t&&a.length)&&!o.length)return v;let s=e.equips||[],r=Yr({rooms:a,items:o,sel:e.rooms||[],eqs:s,where:e.where||""}),n=t?r.rooms:[],l=r.items,c=(e.rooms||[]).filter(x=>x!==r.bensId),p=(x,_,$)=>d`<button class=${r.now===x?"on":""} aria-pressed=${r.now===x?"true":"false"} @click=${()=>r.now!==x&&this._setForm(Jr(x,{bensId:r.bensId,items:o,eqs:s}))}>${m(_)}<span>${$}</span></button>`,h=r.bensId?d`<div class="field where-field" data-chave="Onde">
          <span class="flabel">${m("map-pin","lbl-ic")}Onde</span>
          <div class="seg where" role="group" aria-label="Nenhum, Casa ou Bens">${p("nenhum","x","Nenhum")}${p("casa","house","Casa")}${p("bens","car","Bens")}</div>
        </div>`:v,u=v;if(n.length){let x=$=>this._setForm({rooms:c.includes($)?c.filter(w=>w!==$):[...c,$]}),_=n.length>1&&n.every($=>c.includes($.id));u=d`<div class="field" data-chave="Cômodo">
        <span class="flabel">${m("door-open","lbl-ic")}${c.length>1?"C\xF4modos":"C\xF4modo"}</span>
        <div class="chip-row grid room-pick">
          <button class="pick ${c.length?"":"on"}" aria-pressed=${c.length?"false":"true"} @click=${()=>this._setForm({rooms:[]})}>${m("x")}<span>Nenhum</span></button>
          ${n.length>1?d`<button class="pick all-rooms ${_?"on":""}" aria-pressed=${_?"true":"false"} @click=${()=>this._setForm({rooms:_?[]:n.map($=>$.id)})}>${m("house")}<span>Todos</span></button>`:v}
          ${n.map($=>{let w=this._comodoCor($.id);return d`<button class="pick ${w?"list":""} ${c.includes($.id)?"on":""}" style=${w} aria-pressed=${c.includes($.id)?"true":"false"} @click=${()=>x($.id)}>${w?d`<span class="dot"></span>`:m("door-open")}<span>${$.nome}</span></button>`})}
        </div>
      </div>`}let g=v;if(l.length){let x=r.bens?r.bensId:c.find(_=>n.some($=>$.id===_))||null;g=d`<div class="field" data-chave="Equipamento" data-varios=${r.bens?"V\xE1rios bens":"V\xE1rios equipamentos"}>
        <span class="flabel">${m(r.bens?"car":"package","lbl-ic")}${r.bens?s.length>1?"Bens":"Bem":s.length>1?"Equipamentos":"Equipamento"}</span>
        ${Ur({lit:{html:d,nothing:v},icon:_=>m(_),items:l,bens:r.bens,room:x,roomName:x&&(a.find(_=>_.id===x)||{}).nome||"",value:s,query:e.eqQ||"",more:!!e.eqMore,adding:!!e.eqAdding,onQuery:_=>this._setForm({eqQ:_,eqMore:!1}),onMore:()=>this._setForm({eqMore:!0}),onPick:_=>this._setForm({equips:[...new Set([...s,_])].slice(0,10),eqQ:"",eqMore:!1,eqAdding:!1}),onRemove:_=>this._setForm({equips:s.filter($=>$!==_)}),onAdd:()=>this._setForm({eqAdding:!0,eqQ:"",eqMore:!1})})}
      </div>`}return d`${h}${u}${g}`}_renderOwnerPick(e){let t=this._people||[],a=Ut(e.owner||"");if(!t.length)return d`<label class="field">
        <span class="flabel">${m("user-round","lbl-ic")}De quem é</span>
        <input type="text" maxlength="80" .value=${e.owner||""} placeholder="Todos" aria-label="De quem é" @input=${s=>this._setForm({owner:s.target.value})} />
      </label>`;let o=a&&!t.some(s=>Se(s,a))?[...t,a]:t;return d`<div class="field">
      <span class="flabel">${m("user-round","lbl-ic")}De quem é</span>
      <div class="chip-row grid owner-pick" role="radiogroup" aria-label="De quem é">
        ${["",...o].map(s=>{let r=s?Se(a,s):!a,n=s?this._pessoaCor(s):"";return d`<button class="pick ${n?"list":""} ${r?"on":""}" style=${n} role="radio" aria-checked=${r?"true":"false"} @click=${()=>this._setForm({owner:s})}>${n?d`<span class="dot"></span>`:m(s?"user-round":"users")}<span>${s||"Todos"}</span></button>`})}
      </div>
    </div>`}_renderCategorySheet(){let e=this._form;return d`
      ${this._sheetHead(e.id?"Categoria":"Nova categoria")}
      <label class="field">
        <span class="flabel">${m("pencil","lbl-ic")}Nome</span>
        <input type="text" maxlength="40" data-obrigatorio="name" aria-required="true" aria-invalid=${this._falta==="name"?"true":"false"} .value=${e.name} placeholder="Ex.: Trabalho, Casa, Estudos" @input=${t=>this._setForm({name:t.target.value})} @keydown=${t=>Be(t)&&this._saveCategorySheet()} />
      </label>
      <div class="field">
        <span class="flabel">${m("palette","lbl-ic")}Cor</span>
        ${Ua({palette:at,value:e.color,rotulo:"Cor",onPick:t=>this._setForm({color:t})})}
      </div>
      ${""}
      ${e.id?d`<div class="field cat-opts">
            <span class="flabel">${m("sliders-horizontal","lbl-ic")}Opções</span>
            <div class="opt-rows">
              <div class="row">
                <div class="grow">
                  <div class="label">${m("eye-off","lbl-ic")}Inativa</div>
                  <div class="hint">Fica em Inativas e sai da escolha dos blocos novos. Os blocos continuam na categoria.</div>
                </div>
                <label class="switch"><input type="checkbox" switch role="switch" .checked=${!!e.inactive} @change=${t=>this._setForm({inactive:t.target.checked})} aria-label="Inativa" /><span class="track"></span></label>
              </div>
            </div>
          </div>`:v}
      <div class="sheet-actions">
        ${e.id&&!(e.inactive&&this._data.blocks.some(t=>t.category===e.id))?d`<button class="btn danger" @click=${()=>this._confirmDeleteCategory()} aria-label="Apagar categoria">${m("trash")}</button>`:v}
        ${e.id?v:d`<button class="btn outline outro" ?disabled=${e.busy} @click=${()=>this._saveCategorySheet(!0)}>${m("plus")}Adicionar e abrir outro</button>`}
        <button class="btn primary" ?disabled=${e.busy} @click=${()=>this._saveCategorySheet()}>${m(e.id?"check":"plus")}${e.id?"Salvar":"Adicionar"}</button>
      </div>
    `}_renderPageMenu(){let e=this._page(this._form.page);if(!e)return this._sheetHead("Folha");let t=this._pagesOf(e.block),a=t.indexOf(e),o=this._block(e.block),s=o&&o.archived?[...this._blocks(),o]:this._blocks(),r=this._form,n=r.times||[],l=c=>[...new Set(c.map(Ye).filter(Boolean))].sort();return d`
      ${this._sheetHead(`Folha ${a+1} de ${t.length}`)}
      <div class="field">
        <span class="flabel">${m("clock","lbl-ic")}Mostrar esta folha às…</span>
        <div class="time-list">
          ${n.map(c=>d`<span class="time-chip">${c}<button aria-label="Tirar ${c}" @click=${()=>this._setForm({times:n.filter(p=>p!==c)})}>${m("x")}</button></span>`)}
          ${this._timePicker(c=>this._setForm({times:l([...n,c])}),n.length?"Outro hor\xE1rio":"Escolher hor\xE1rio")}
        </div>
      </div>
      ${n.length?this._durPick(r.dur||0,c=>this._setForm({dur:c})):v}
      ${s.length>1?d`<div class="field">
            <span class="flabel">${m("notebook","lbl-ic")}Bloco</span>
            <div class="chip-row grid block-pick">
              ${s.map(c=>d`<button class="pick list ${r.block===c.id?"on":""}" style=${this._cv(c)} @click=${()=>this._setForm({block:c.id})}><span class="dot"></span><span>${c.name}</span></button>`)}
            </div>
          </div>`:v}
      <div class="field page-opts" data-vazio="Adicionar link, Copiar texto">
        <span class="flabel">${m("sliders-horizontal","lbl-ic")}Opções</span>
        <div class="opt-rows">
          ${""}
          <button class="menu-row op-dica" @click=${()=>this._openLinkSheet(e.id)}>${m("link")}<span class="op-txt"><b>Adicionar link</b><small>Põe no fim da folha um site que abre num toque.</small></span></button>
          <button class="menu-row op-dica" @click=${()=>this._copyPage(e.id)}>${m("copy")}<span class="op-txt"><b>Copiar texto</b><small>Copia a folha inteira para colar em outro lugar.</small></span></button>
        </div>
      </div>
      ${""}
      <div class="sheet-actions">
        <button class="btn danger" @click=${()=>this._confirmDeletePage(e.id)} aria-label="Apagar folha" title="Apagar folha">${m("trash")}</button>
        <button class="btn primary" @click=${()=>this._savePageMenu()}>${m("check")}Salvar</button>
      </div>
    `}_renderNewSheet(){let e=this._form,t=this._aiEff(),a=this._blocks(),o=this._block(e.target),s=()=>{if(history.state&&history.state.rvStep&&this._passo)return history.go(history.state.rvOver?-2:-1);this._importToken=0,this._setForm({step:"pick",error:null,note:null})},r=e.error?d`<div class="imp-error">${m("circle-alert")}<span>${e.error}</span></div>`:v,n=e.images&&e.images.length?d`<div class="thumbs">${e.images.map(p=>p.pdf?d`<span class="thumb-pdf" title=${p.nome||"PDF"}>${m("file-text")}</span>`:d`<img src=${p.url} alt="" width="72" height="72" loading="lazy" decoding="async" />`)}</div>`:v,l=d`<div class="new-strip">
      <button class="main" @click=${()=>this._write()}>${m("pen-line")}<span>Escrever${o&&a.length<=1?` em ${o.name}`:""}</span></button>
    </div>`,c=(p=v)=>a.length>1?d`<div class="field">
            <span class="flabel">${m("notebook","lbl-ic")}No bloco</span>
            <div class="chip-row grid block-pick">
              ${a.map(h=>d`<button class="pick list ${e.target===h.id?"on":""}" style=${this._cv(h)} @click=${()=>this._setForm({target:h.id})}><span class="dot"></span><span>${h.name}</span></button>`)}
            </div>
            ${p}
          </div>`:p;if(e.step==="text")return d`
        ${this._sheetHead("Colar mensagem",s)}
        <label class="field">
          <span class="flabel">${m("message-square-text","lbl-ic")}Mensagem</span>
          <textarea rows="7" .value=${e.text} placeholder="Cole aqui a mensagem do WhatsApp, e-mail ou anotação…" @input=${p=>this._setForm({text:p.target.value,result:"",error:null})}></textarea>
        </label>
        ${r} ${c()}
        <div class="sheet-actions ${t.ready?"tri":""}">
          <button class="btn outline" @click=${()=>this._pasteClipboard()}>${m("clipboard-paste")}Colar</button>
          ${t.ready?d`<button class="btn outline" ?disabled=${!(e.text||"").trim()} @click=${()=>this._readText(!1)}>${m("notebook-text")}Como está</button>`:v}
          <button class="btn primary" ?disabled=${!(e.text||"").trim()} @click=${()=>this._readText(!0)}>${t.ready?d`${m("sparkles")}Organizar`:d`${m("plus")}Adicionar`}</button>
        </div>
        ${t.ready||t.off?v:d`<p class="sheet-note">Sem IA configurada: a mensagem vira uma folha do jeito que está.</p>`}
      `;if(e.step==="voice")return this._renderVoiceStep(this._sheetHead("Falar",()=>(this._stopVoice(),s())));if(e.step==="escrever")return d`
        ${this._sheetHead("Escrever",s,"pen-line")}
        <textarea class="review-text" .value=${e.result||""} aria-label="Texto da folha" placeholder="Escreva a folha…" @input=${p=>this._setForm({result:p.target.value})}></textarea>
        ${c()}
        <div class="sheet-actions">
          <button class="btn outline outro" ?disabled=${!(e.result||"").trim()||e.busy} @click=${()=>this._createFromText(e.result,!0)}>${m("plus")}Adicionar e abrir outro</button>
          <button class="btn primary" ?disabled=${!(e.result||"").trim()||e.busy} @click=${()=>this._createFromText(e.result)}>${m("plus")}Adicionar</button>
        </div>
      `;if(e.step==="loading")return d`
        ${this._sheetHead("Lendo\u2026")}
        ${n}
        <div class="imp-loading"><span class="spin">${m("loader-circle")}</span><span>${e.loadingText||"Lendo\u2026"}</span></div>
        <div class="sheet-actions">
          <button class="btn outline" @click=${()=>{this._importToken=0,this._setForm({step:e.prevStep||"pick"})}}>${m("x")}Cancelar</button>
        </div>
      `;if(e.step==="review"){let p=e.images&&e.images.length?"Lido":"Organizado",h=e.provider==="local"?"Texto original.":e.provider?`${p} por ${e.provider}.`:"";return d`
        ${this._sheetHead("Revisar folha",s)}
        ${n}
        ${h?d`<p class="sheet-note top">${h}</p>`:v}
        ${e.heard?d`<div class="heard">${m("mic")}<span>${e.heard}</span></div>`:v}
        ${e.note?d`<div class="imp-error soft">${m("sparkles")}<span>${e.note}</span></div>`:v}
        <textarea class="review-text" .value=${e.result} aria-label="Texto da folha" @input=${u=>this._setForm({result:u.target.value})}></textarea>
        ${t.images?d`<div class="extra-row chip-row grid two">
              <button class="pick" @click=${()=>this._pickFiles("photos")}>${m("images")}<span>Mais fotos</span></button>
              <button class="pick" @click=${()=>this._openCamera()}>${m("scan-text")}<span>Digitalizar mais</span></button>
            </div>`:v}
        ${c()}
        <div class="sheet-actions">
          <button class="btn outline outro" ?disabled=${!(e.result||"").trim()} @click=${()=>this._createFromText(e.result,!0)}>${m("plus")}Adicionar e abrir outro</button>
          <button class="btn primary" ?disabled=${!(e.result||"").trim()} @click=${()=>this._createFromText(e.result)}>${m("plus")}Adicionar</button>
        </div>
      `}return d`
      ${this._sheetHead("Nova folha")}
      ${c(l)}
      <div class="imp-options">
        ${t.ready&&this._voice&&this._voice.ready?d`<button class="imp-opt" @click=${()=>(this._passoEntra(),this._setForm({step:"voice",error:null,heard:""}),this.updateComplete.then(()=>this._startVoice()))}>
              <span class="imp-ic">${m("mic")}</span>
              <span class="imp-tx"><b>Falar</b><small>Diga a anotação; a IA organiza</small></span>
              ${m("chevron-right")}
            </button>`:v}
        <button class="imp-opt" @click=${()=>(this._passoEntra(),this._setForm({step:"text",error:null}),this._focusSheetText())}>
          <span class="imp-ic">${m("message-square-text")}</span>
          <span class="imp-tx"><b>Colar mensagem</b><small>WhatsApp, e-mail, anotação</small></span>
          ${m("chevron-right")}
        </button>
        ${t.off?v:d`<button class="imp-opt" ?disabled=${!t.images} @click=${()=>this._pickFiles("photos")}>
                <span class="imp-ic">${m("images")}</span>
                <span class="imp-tx"><b>Escolher fotos ou PDF</b><small>Prints, fotos da galeria ou um PDF</small></span>
                ${m("chevron-right")}
              </button>
              <button class="imp-opt" ?disabled=${!t.images} @click=${()=>this._openCamera()}>
                <span class="imp-ic">${m("scan-text")}</span>
                <span class="imp-tx"><b>Digitalizar com IA</b><small>Fotografe uma anotação em papel</small></span>
                ${m("chevron-right")}
              </button>`}
      </div>
      ${!t.images&&!t.off?d`<div class="imp-error soft">${m("sparkles")}<span>${t.reason||"Para ler fotos, o Home Assistant precisa de uma integra\xE7\xE3o de IA com tarefa de IA que entenda imagens."}
            <button class="text-btn inline" @click=${()=>this._openAiSettings()}>${m("sparkles")}Ver IA</button></span></div>`:v}
      ${r}
    `}async _openBackups(){this._openSheet("backups",{}),await this._loadBackups(),this._sheet==="backups"&&this.requestUpdate()}_renderBackups(){let e=this._backups,t=a=>a>1048576?`${(a/1048576).toFixed(1).replace(".",",")} MB`:`${Math.max(1,Math.round(a/1024))} KB`;return d`
      ${this._sheetHead("Backups")}
      ${e?e.available===!1?d`<div class="imp-error">${m("circle-alert")}<span>O app não consegue gravar na pasta do Home Assistant onde ficam os backups. Confira se há espaço livre e reinicie o MemorIA em Configurações › Aplicativos do Home Assistant.</span></div>`:!e.backups||!e.backups.length?d`<p class="sheet-note top">Nenhum backup. Toque em Criar backup.</p>`:d`<div class="data-list">
                ${e.backups.slice(0,10).map(a=>d`<div class="data-item"><div><b>${this._dateTime(a.date)}</b><span title=${a.name}>${t(a.size)} · ${a.name}</span></div>
                    <button class="btn outline sm" @click=${()=>this._confirmRestoreBackup(a)}>${m("archive-restore")}Restaurar</button></div>`)}
              </div>`:d`<div class="imp-loading"><span class="spin">${m("loader-circle")}</span><span>Carregando…</span></div>`}
    `}_renderVersions(){let e=this._form,t={"antes-de-importar":"antes de importar","antes-de-restaurar":"antes de restaurar","antes-de-apagar":"antes de apagar tudo"};return d`
      ${this._sheetHead("Vers\xF5es anteriores")}
      ${e.error?d`<div class="imp-error">${m("circle-alert")}<span>${e.error}</span></div>`:e.list==null?d`<div class="imp-loading"><span class="spin">${m("loader-circle")}</span><span>Carregando…</span></div>`:e.list.length?d`<div class="data-list">
                ${e.list.map(a=>d`<div class="data-item"><div><b>${this._dateTime(a.when)}</b><span>${le(a.blocks,"bloco","blocos")} · ${le(a.pages,"folha","folhas")} · ${t[a.reason]||"autom\xE1tica"}</span></div>
                    <button class="btn outline sm" @click=${()=>this._confirmRestoreVersion(a)}>${m("archive-restore")}Restaurar</button></div>`)}
              </div>`:d`<p class="sheet-note top">Nenhuma versão anterior. A primeira aparece depois que você mudar alguma coisa.</p>`}
    `}_renderConfirm(){let e=this._form,t=e.icon||qc(e.label);return d`
      <div class="sheet-head"><h3 class="display">${m(t,"sh-ic")}${e.title}</h3></div>
      <p class="confirm-text">${e.text}</p>
      <div class="sheet-actions">
        <button class="btn outline" @click=${()=>this._sheetBack()}>${m("x")}Cancelar</button>
        <button class="btn ${e.danger||/^Apagar/.test(e.label)?"danger":"primary"}" @click=${()=>e.run()}>${m(t)}${e.label}</button>
      </div>
    `}_renderCamera(){let e=this._cam;if(!e)return v;let t=e.shots.length;return d`
      <div class="cam" role="dialog" aria-label="Digitalizar com IA">
        <video playsinline muted autoplay></video>
        ${e.flash?d`<div class="cam-flash" .key=${e.flash}></div>`:v}
        <div class="cam-top">
          <button class="cam-btn" aria-label="Fechar" @click=${()=>this._closeCamera()}>${m("x")}</button>
          <span class="cam-title">${e.chat?"Tirar foto":"Digitalizar com IA"}</span>
          ${e.torchOk?d`<button class="cam-btn ${e.torch?"on":""}" aria-label="Lanterna" @click=${()=>this._toggleTorch()}>${m("zap")}</button>`:d`<span class="cam-btn ghost"></span>`}
        </div>
        ${e.status==="error"?d`<div class="cam-msg">
              ${m("camera")}
              <p>${e.error}</p>
              <button class="btn primary" @click=${()=>this._cameraFallback()}>${m("images")}Escolher foto</button>
            </div>`:d`<div class="cam-frame"><i></i><i></i><i></i><i></i></div>
              <p class="cam-hint">${e.status==="starting"?"Abrindo a c\xE2mera\u2026":t?`${le(t,"p\xE1gina","p\xE1ginas")}. Fotografe outra ou toque em Pronto.`:"Enquadre a anota\xE7\xE3o e toque no bot\xE3o"}</p>`}
        <div class="cam-bottom">
          <div class="cam-shots">${e.shots.slice(-3).map(a=>d`<img src=${a.url} alt="" width="44" height="44" decoding="async" />`)}${t>3?d`<span>+${t-3}</span>`:v}</div>
          <button class="cam-shutter" aria-label="Fotografar" ?disabled=${e.status!=="live"||t>=6} @click=${()=>this._shoot()}><span></span></button>
          <button class="cam-done" ?disabled=${!t} @click=${()=>this._useShots()}>${m("check")}Pronto${t?` (${t})`:""}</button>
        </div>
      </div>
    `}_renderToast(){if(!this._toast)return v;let e=this._toast;return d`<div class="toast ${this._sheet?"has-sheet":""}" role="status">
      <span>${e.text}</span>
      ${e.action?d`<button @click=${()=>{this._toast=null,e.action.run()}}>${m(e.action.icon||(e.action.label==="Desfazer"?"rotate-ccw":"chevron-right"))}${e.action.label}</button>`:v}
    </div>`}};customElements.get("memoria-app")||customElements.define("memoria-app",bi);_i();var bn=Kr(location.search);bn&&Xr(window);var Dc=document.getElementById("app"),ao=document.createElement("memoria-app");ao.janela=bn;ao.env=en();ao.api=new eo;Dc.replaceChildren(ao);})();
