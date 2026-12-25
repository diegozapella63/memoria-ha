/* MemorIA · Lit (BSD-3), Lucide icons (ISC), Barlow, Barlow Condensed & Caveat (OFL) */
window.litDisableBundleWarning=true;
(()=>{(()=>{if(typeof window>"u"||window.__selectSheet)return;let s=window.__selectSheet={theme:null,icon:null,isOpen:()=>!!t},t=null,e=8,a=0,o=null,i=`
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
`,r='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>',n='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',l='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg>',c='<svg class="ss-lupa" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',p=k=>String(k||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/\s+/g," ").trim(),h=()=>{if(document.getElementById("ss-css"))return;let k=document.createElement("style");k.id="ss-css",k.textContent=i,(document.head||document.documentElement).appendChild(k)};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",h):h();let u=k=>k.parentNode&&k.parentNode.host&&k.parentNode.nodeType===11?k.parentNode.host:k.parentNode||(k.host?k.host:null),b=k=>{let z=/rgba?\(([^)]+)\)/.exec(k||"");if(!z)return null;let I=z[1].split(/[ ,/]+/).filter(Boolean).map(Number);return{r:I[0],g:I[1],b:I[2],a:I.length>3?I[3]:1}},x=({r:k,g:z,b:I})=>(.2126*k+.7152*z+.0722*I)/255,_=(k,z)=>{let I=b(k)||(/^#([0-9a-f]{6})$/i.test(k)?{r:parseInt(k.slice(1,3),16),g:parseInt(k.slice(3,5),16),b:parseInt(k.slice(5,7),16)}:{r:100,g:160,b:240});return`rgba(${I.r},${I.g},${I.b},${z})`};function A(k){let z=getComputedStyle(k),I=ot=>{for(let j of ot){let L=z.getPropertyValue(j).trim();if(L)return L}return""},X=null;for(let ot=k;ot&&ot.nodeType===1;ot=u(ot)){let j=b(getComputedStyle(ot).backgroundColor);if(j&&j.a>.5){X=x(j)<.45;break}}X===null&&(X=!!(window.matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches));let T=s.theme&&s.theme()||{};X=T.dark??X;let y=T.accent||I(["--rv-accent","--a","--accent","--cor"])||"#64b5f6",Y=T.accent||I(["--rv-accent-ink","--a-text","--accent-text"])||y,it=T.bg||I(["--rv-surface","--surface","--card"]),lt=T.fg||I(["--rv-text","--text","--fg","--ink"]),pt=T.muted||I(["--rv-muted","--muted","--mut"]);return{"--ss-bg":it||(X?"#1b2229":"#ffffff"),"--ss-fg":lt||(X?"#e8edf3":"#141a22"),"--ss-mut":pt||(X?"#9aa6b4":"#5b6573"),"--ss-line2":X?"rgba(255,255,255,.18)":"rgba(0,0,0,.14)","--ss-a":Y,"--ss-soft":_(y,X?.22:.16),"--ss-soft2":X?"rgba(255,255,255,.06)":"rgba(0,0,0,.05)","--ss-scrim":I(["--rv-scrim","--scrim"])||"rgba(0,0,0,.45)","--ss-font":z.fontFamily||"system-ui, sans-serif"}}function $(k){let z=k.getAttribute("aria-label");if(z)return z;let I=k.getRootNode(),X=k.getAttribute("aria-labelledby");if(X&&I.getElementById){let y=X.split(/\s+/).map(Y=>(I.getElementById(Y)||{}).textContent||"").join(" ").trim();if(y)return y}if(k.id&&I.querySelector){let y=I.querySelector(`label[for="${CSS.escape(k.id)}"]`);if(y)return y.textContent.trim()}let T=k.closest("label, .field");if(T){let y=T.querySelector(".flabel, .label, legend, b, span");if(y&&!y.contains(k))return y.textContent.trim()}return""}function P(k){try{let y=s.icon&&s.icon(k);if(y)return y}catch{}let z=k.getRootNode(),I=[],X=k.getAttribute("aria-labelledby");X&&z.getElementById&&X.split(/\s+/).forEach(y=>I.push(z.getElementById(y))),k.id&&z.querySelector&&I.push(z.querySelector(`label[for="${CSS.escape(k.id)}"]`));let T=k.closest("label, .field, .campo");T&&I.push(T.querySelector("label, .lbl, .flabel, .label, legend, b, span"));for(let y of I){let Y=y&&!y.contains(k)&&y.querySelector("svg");if(Y)return Y.outerHTML}return l}function B(k){let z=k.closest?k.closest("dialog"):null;if(!z||!z.open)return!1;try{return z.matches(":modal")}catch{return!0}}function S(k){if(t||!k||k.disabled||k.multiple)return;let z=B(k),I=document.createElement(z?"dialog":"div");I.className="ss-wrap";for(let[L,J]of Object.entries(A(k)))I.style.setProperty(L,J);let X=$(k),T=document.createElement("div");T.className="ss-sheet",T.setAttribute("role","dialog"),T.setAttribute("aria-modal","true"),X&&T.setAttribute("aria-label",X),T.innerHTML=`<div class="ss-grab"></div><div class="ss-head"><span class="ss-ic" aria-hidden="true">${P(k)}</span><b></b><button type="button" class="ss-x" tabindex="-1" aria-label="Fechar">${r}</button></div><div class="ss-list" role="listbox"></div>`,T.querySelector(".ss-head b").textContent=X;let y=T.querySelector(".ss-list"),Y=null,it="",lt=L=>{let J=document.createElement("button");if(J.type="button",J.className=`ss-opt${L.selected?" on":""}`,J.setAttribute("role","option"),J.setAttribute("aria-selected",L.selected?"true":"false"),J.disabled=L.disabled,J.innerHTML=`<span></span>${n}`,J.firstChild.textContent=L.label||L.textContent,L.dataset&&L.dataset.foto){let et=document.createElement("img");Object.assign(et,{className:"ss-foto",alt:"",width:40,height:40,loading:"lazy",decoding:"async"}),et.addEventListener("error",()=>et.remove()),et.src=L.dataset.foto,J.prepend(et)}J.dataset.ssTexto=p(`${J.firstChild.textContent} ${it}`),J.addEventListener("click",()=>N(L.value)),L.selected&&(Y=J),y.appendChild(J)};for(let L of k.children)if(L.tagName==="OPTGROUP"){let J=document.createElement("div");J.className="ss-group",J.textContent=L.label,y.appendChild(J),it=L.label||"";for(let et of L.children)et.tagName==="OPTION"&&!et.hidden&&lt(et);it=""}else L.tagName==="OPTION"&&!L.hidden&&lt(L);let pt=[...y.querySelectorAll(".ss-opt")],ot=null;if(pt.length>=e){let L=document.createElement("div");L.className="ss-busca";let J=(X?`Procurar em ${X}`:"Procurar").replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;");L.innerHTML=`${c}<input type="search" placeholder="Procurar" aria-label="${J}" autocomplete="off" spellcheck="false" enterkeyhint="search"><button type="button" class="ss-limpa" tabindex="-1" aria-label="Limpar a busca" hidden>${r}</button>`,ot=L.querySelector("input");let et=L.querySelector(".ss-limpa"),U=document.createElement("p");U.className="ss-nada",U.setAttribute("role","status"),U.textContent="Nada com esse nome. Tente outra palavra.",U.hidden=!0;let G=()=>{let at=p(ot.value),mt=at?at.split(" "):[],v=!1;for(let M of pt){let q=mt.every(H=>M.dataset.ssTexto.includes(H));M.hidden=!q,q&&(v=!0)}for(let M of y.querySelectorAll(".ss-group")){let q=M.nextElementSibling,H=!1;for(;q&&!q.classList.contains("ss-group");q=q.nextElementSibling)q.hidden||(H=!0);M.hidden=!H}U.hidden=v,et.hidden=!ot.value,y.scrollTop=0};ot.addEventListener("input",G),ot.addEventListener("keydown",at=>{if(at.key==="Enter"&&!at.isComposing&&at.keyCode!==229){at.preventDefault();let mt=pt.find(v=>!v.hidden&&!v.disabled);mt&&ot.value.trim()&&mt.click()}}),et.addEventListener("mousedown",at=>at.preventDefault()),et.addEventListener("click",()=>{ot.value="",G(),matchMedia("(hover: hover) and (pointer: fine)").matches&&ot.focus({preventScroll:!0})}),T.insertBefore(L,y),L.after(U),y.setAttribute("aria-label",X||"Op\xE7\xF5es")}let j=document.createElement("div");if(j.className="ss-back",I.append(j,T),document.body.appendChild(I),t={sel:k,wrap:I,pending:null,closing:!1},z){I.setAttribute("closedby","any");try{I.showModal()}catch{}I.addEventListener("cancel",L=>{L.preventDefault(),F()})}j.addEventListener("click",()=>F()),T.querySelector(".ss-x").addEventListener("click",()=>F()),I.addEventListener("keydown",L=>{if(L.key==="Escape")L.preventDefault(),L.stopPropagation(),F();else if(L.key==="ArrowDown"||L.key==="ArrowUp"){let J=[...y.querySelectorAll(".ss-opt:not(:disabled):not([hidden])")],et=J.indexOf(document.activeElement);if(ot&&L.key==="ArrowUp"&&et<=0&&document.activeElement!==ot){L.preventDefault(),ot.focus();return}let U=document.activeElement===ot?L.key==="ArrowDown"?J[0]:null:J[Math.max(0,Math.min(J.length-1,et+(L.key==="ArrowDown"?1:-1)))];U&&(L.preventDefault(),U.focus())}else ot&&document.activeElement!==ot&&L.key.length===1&&L.key!==" "&&!L.ctrlKey&&!L.metaKey&&!L.altKey&&ot.focus({preventScroll:!0})});try{history.pushState(history.state,"")}catch{}requestAnimationFrame(()=>{ot&&(T.style.height=`${T.offsetHeight}px`),I.classList.add("in"),Y?(Y.scrollIntoView({block:"center"}),Y.focus({preventScroll:!0})):T.querySelector(".ss-x").focus({preventScroll:!0})})}function F(k=null){if(!t||t.closing)return;t.closing=!0,t.pending=k;let z=t,I=()=>{if(t!==z)return;t=null,z.wrap.open&&z.wrap.close(),z.wrap.classList.remove("in"),z.wrap.classList.add("out"),setTimeout(()=>z.wrap.remove(),220);let X=z.sel;z.pending!==null&&X.value!==z.pending&&(X.value=z.pending,X.dispatchEvent(new Event("input",{bubbles:!0,composed:!0})),X.dispatchEvent(new Event("change",{bubbles:!0,composed:!0})));try{X.focus({preventScroll:!0})}catch{}};if(z.finish=I,z.byBack)return I();history.back(),setTimeout(I,400)}let N=k=>F(k);window.addEventListener("popstate",k=>{if(t){if(k.stopImmediatePropagation(),t.closing)return t.finish&&t.finish();t.byBack=!0,F()}});function D(k){let z=k.composedPath?k.composedPath():[k.target],I=z[0];if(I&&I.tagName==="SELECT")return I;if(typeof k.clientX!="number")return null;for(let X of z.slice(0,6)){if(!X||X.nodeType!==1||X===document.body||X===document.documentElement)break;for(let T of X.querySelectorAll("select")){if(T.disabled||T.multiple)continue;let y=T.getBoundingClientRect();if(y.width&&k.clientX>=y.left&&k.clientX<=y.right&&k.clientY>=y.top&&k.clientY<=y.bottom&&K(T,k.clientX,k.clientY))return T}}return null}function K(k,z,I){let X=k.style.getPropertyValue("pointer-events");k.style.setProperty("pointer-events","auto","important");let T=null;try{let y=k.getRootNode();T=(y.elementFromPoint?y:document).elementFromPoint(z,I)}catch{}return X?k.style.setProperty("pointer-events",X):k.style.removeProperty("pointer-events"),T===k}let Q=k=>{let z=k.composedPath?k.composedPath()[0]:k.target;return z&&z.tagName==="SELECT"&&!z.disabled&&!z.multiple?z:null};window.addEventListener("touchstart",k=>{let z=k.touches[0];o=z?{x:z.clientX,y:z.clientY}:null},{capture:!0,passive:!0}),window.addEventListener("touchend",k=>{let z=Q(k);if(!z||t)return;let I=k.changedTouches[0];o&&I&&Math.hypot(I.clientX-o.x,I.clientY-o.y)>10||(k.preventDefault(),a=Date.now(),S(z))},{capture:!0,passive:!1}),window.addEventListener("mousedown",k=>{Q(k)&&k.preventDefault()},!0),window.addEventListener("click",k=>{if(t)return;let z=D(k);z&&(k.preventDefault(),k.stopPropagation(),Date.now()-a>600&&S(z))},!0),window.addEventListener("keydown",k=>{let z=Q(k);!z||t||(k.key==="Enter"||k.key===" "||k.key==="F4"||k.altKey&&(k.key==="ArrowDown"||k.key==="ArrowUp"))&&(k.preventDefault(),S(z))},!0),s.open=S,s.close=()=>F()})();(function(){if(window.__haTema)return;var s={light:{bg:"#fafafa",card:"#ffffff"},dark:{bg:"#111111",card:"#1c1c1c"}},t={cores:{light:s.light,dark:s.dark},doHA:null,aplicar:r};window.__haTema=t;function e(){var u=[];try{window.parent&&window.parent!==window&&u.push(window.parent)}catch{}try{window.top&&window.top!==window&&u.indexOf(window.top)<0&&u.push(window.top)}catch{}for(var b=0;b<u.length;b++)try{var x=u[b].document,_=x&&x.querySelector("home-assistant");if(_)return{win:u[b],doc:x,el:_}}catch{}return null}function a(u){var b=document.createElement("canvas").getContext("2d");if(!b)return!1;b.fillStyle="#000",b.fillStyle=u;var x=/^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})/i.exec(b.fillStyle),_=x?[parseInt(x[1],16),parseInt(x[2],16),parseInt(x[3],16)]:(b.fillStyle.match(/\d+(\.\d+)?/g)||[0,0,0]).map(Number);return(.2126*_[0]+.7152*_[1]+.0722*_[2])/255<.5}function o(u,b){try{var x=document.createElement("canvas");x.width=x.height=1;var _=x.getContext("2d");if(!_)return u;_.fillStyle="#010203",_.fillStyle=u;var A=String(_.fillStyle);if(A.charAt(0)==="#"||A==="#010203"||!/^rgba?\(/.test(A))return u;_.fillStyle=b,_.fillRect(0,0,1,1),_.fillStyle=u,_.fillRect(0,0,1,1);var $=_.getImageData(0,0,1,1).data;return"#"+[$[0],$[1],$[2]].map(function(P){return(P<16?"0":"")+P.toString(16)}).join("")}catch{return u}}function i(){var u=e();if(!u)return null;try{var b=u.win.getComputedStyle(u.doc.documentElement),x=b.getPropertyValue("--primary-background-color").trim(),_=b.getPropertyValue("--ha-card-background").trim()||b.getPropertyValue("--card-background-color").trim();if(!x)return null;var A=u.el.hass&&u.el.hass.themes,$=A&&typeof A.darkMode=="boolean"?A.darkMode:a(x),P=s[$?"dark":"light"];return x=o(x,P.bg),{modo:$?"dark":"light",bg:x,card:_?o(_,x):P.card}}catch{return null}}function r(){var u=i(),b=document.documentElement.style;t.doHA=u?u.modo:null,["light","dark"].forEach(function(x){var _=u&&u.modo===x?{bg:u.bg,card:u.card}:s[x];t.cores[x]=_,b.getPropertyValue("--ha-bg-"+x)!==_.bg&&b.setProperty("--ha-bg-"+x,_.bg),b.getPropertyValue("--ha-card-"+x)!==_.card&&b.setProperty("--ha-card-"+x,_.card)}),p()}var n=null,l=0;function c(){l||(l=setTimeout(function(){l=0,r()},60))}function p(){var u=e();if(!(!u||n===u.doc.documentElement||typeof MutationObserver!="function"))try{new MutationObserver(c).observe(u.doc.documentElement,{attributes:!0,attributeFilter:["style","class"]}),n=u.doc.documentElement}catch{}}r();try{var h=window.matchMedia&&matchMedia("(prefers-color-scheme: dark)");h&&h.addEventListener&&h.addEventListener("change",c)}catch{}document.addEventListener("visibilitychange",function(){document.hidden||c()}),setTimeout(r,400),setTimeout(r,2e3)})();function Ls(s=window){if(!s||s.__tecladoCalmo)return;s.__tecladoCalmo=!0;let t=s.matchMedia&&s.matchMedia("(hover: none) and (pointer: coarse)"),e=s.HTMLElement&&s.HTMLElement.prototype;if(t&&t.matches&&e&&e.focus){let r=null,n=0,l=null,c=0,p=_=>!_||!_.tagName||_.disabled||_.readOnly?!1:_.isContentEditable||_.tagName==="TEXTAREA"?!0:_.tagName==="INPUT"&&/^(text|search|email|number|tel|url|password|)$/.test((_.getAttribute("type")||"").toLowerCase()),h=_=>_.composedPath&&_.composedPath()[0]||_.target,u=()=>!!r||Date.now()-n<1e3,b=_=>{if(!l||Date.now()-c>1500)return!1;if(l===_||_.contains&&_.contains(l))return!0;let A=l.closest&&l.closest("label");return!!(A&&(A.contains(_)||A.htmlFor&&A.htmlFor===_.id))||!!(l.closest&&l.closest("[data-escrever]"))};s.addEventListener("pointerdown",_=>{l=h(_),c=Date.now()},!0),s.addEventListener("focusin",_=>{let A=h(_);if(!p(A)){r=null;return}if(!u()&&!b(A)){A.blur();return}r=A},!0),s.addEventListener("focusout",_=>{let A=h(_);p(A)&&(A===r&&(n=Date.now()),r=null)},!0);let x=e.focus;e.focus=function(){if(!(p(this)&&!u()&&!b(this)))return x.apply(this,arguments)}}let a=()=>{for(let r of[s.parent,s.top])try{if(!r||r===s)continue;let n=r.document&&r.document.scrollingElement;(r.scrollY||n&&n.scrollTop)&&r.scrollTo(0,0)}catch{}},o=0,i=()=>{a(),Date.now()<o&&s.setTimeout(i,60)};s.addEventListener("focusin",r=>{let n=r.composedPath&&r.composedPath()[0]||r.target;if(!n||!/^(INPUT|TEXTAREA)$/.test(n.tagName||""))return;let l=Date.now()>=o;o=Date.now()+900,l&&i()},!0),s.visualViewport&&s.visualViewport.addEventListener("resize",a)}function js(s,t=window){if(!s)return"";if(t.matchMedia&&t.matchMedia("(hover: hover) and (pointer: fine)").matches)return s.focus({preventScroll:!0}),s.scrollIntoView({block:"center"}),"foco";let e=s.getBoundingClientRect();return e.top<0||e.bottom>(t.innerHeight||0)?(s.scrollIntoView({block:"center"}),"rolou"):""}(()=>{if(window.__textareas)return;let s=()=>`textareas:${(document.title||"app").split(/[·|-]/)[0].trim()}:`,t=h=>h.dataset.size||h.id||h.name||h.getAttribute("aria-label")||h.placeholder||"",e=h=>{try{return Number(localStorage.getItem(s()+h))||0}catch{return 0}},a=(h,u)=>{try{localStorage.setItem(s()+h,String(Math.round(u)))}catch{}},o=new WeakMap,i=typeof ResizeObserver=="function"?new ResizeObserver(h=>h.forEach(({target:u})=>{let b=parseFloat(u.style.height);!b||b===u.__tsSet||(clearTimeout(o.get(u)),o.set(u,setTimeout(()=>{let x=t(u),_=parseFloat(u.style.height);x&&_&&a(x,_),u.__tsSet=_},400)))})):null,r=h=>{if(!(h instanceof HTMLTextAreaElement)||h.dataset.size==="off"||h.__tsDone)return;h.__tsDone=!0,h.style.resize="vertical";let u=t(h),b=u&&e(u);b?(h.style.height=`${b}px`,h.__tsSet=b):typeof CSS<"u"&&typeof CSS.supports=="function"&&CSS.supports("field-sizing","content")&&(h.style.fieldSizing="content",h.style.maxBlockSize||(h.style.maxBlockSize="40vh")),i&&i.observe(h)},n=new WeakSet,l=h=>{!h||h.nodeType!==1||(h.tagName==="TEXTAREA"&&r(h),h.shadowRoot&&c(h.shadowRoot),h.querySelectorAll&&(h.querySelectorAll("textarea").forEach(r),h.querySelectorAll("*").forEach(u=>u.shadowRoot&&c(u.shadowRoot))))};function c(h){n.has(h)||(n.add(h),new MutationObserver(u=>u.forEach(b=>b.addedNodes.forEach(l))).observe(h,{childList:!0,subtree:!0}),h.querySelectorAll("textarea").forEach(r),h.querySelectorAll("*").forEach(u=>u.shadowRoot&&c(u.shadowRoot)))}window.__textareas={fit:r,keyOf:t};let p=()=>c(document.body||document.documentElement);document.body?p():document.addEventListener("DOMContentLoaded",p)})();var ua=globalThis,Mo=ua.ShadowRoot&&(ua.ShadyCSS===void 0||ua.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Co=Symbol(),Bs=new WeakMap,ma=class{constructor(t,e,a){if(this._$cssResult$=!0,a!==Co)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.i,e=this.t;if(Mo&&t===void 0){let a=e!==void 0&&e.length===1;a&&(t=Bs.get(e)),t===void 0&&((this.i=t=new CSSStyleSheet).replaceSync(this.cssText),a&&Bs.set(e,t))}return t}toString(){return this.cssText}},$t=s=>new ma(typeof s=="string"?s:s+"",void 0,Co),me=(s,...t)=>{let e=s.length===1?s[0]:t.reduce((a,o,i)=>a+(r=>{if(r._$cssResult$===!0)return r.cssText;if(typeof r=="number")return r;throw Error("Value passed to 'css' function must be a 'css' function result: "+r+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(o)+s[i+1],s[0]);return new ma(e,s,Co)},dl=(s,t)=>{if(Mo)s.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of t){let a=document.createElement("style"),o=ua.litNonce;o!==void 0&&a.setAttribute("nonce",o),a.textContent=e.cssText,s.appendChild(a)}},Hs=Mo?s=>s:s=>s instanceof CSSStyleSheet?(t=>{let e="";for(let a of t.cssRules)e+=a.cssText;return $t(e)})(s):s,{is:pl,defineProperty:hl,getOwnPropertyDescriptor:ul,getOwnPropertyNames:ml,getOwnPropertySymbols:fl,getPrototypeOf:gl}=Object,Aa=globalThis,Vs=Aa.trustedTypes,bl=Vs?Vs.emptyScript:"",vl=Aa.reactiveElementPolyfillSupport,Ne=(s,t)=>s,$o={toAttribute(s,t){switch(t){case Boolean:s=s?bl:null;break;case Object:case Array:s=s==null?s:JSON.stringify(s)}return s},fromAttribute(s,t){let e=s;switch(t){case Boolean:e=s!==null;break;case Number:e=s===null?null:Number(s);break;case Object:case Array:try{e=JSON.parse(s)}catch{e=null}}return e}},ni=(s,t)=>!pl(s,t),Us={attribute:!0,type:String,converter:$o,reflect:!1,useDefault:!1,hasChanged:ni};Symbol.metadata??=Symbol("metadata"),Aa.litPropertyMetadata??=new WeakMap;var ee=class extends HTMLElement{static addInitializer(t){this.o(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this.u&&[...this.u.keys()]}static createProperty(t,e=Us){if(e.state&&(e.attribute=!1),this.o(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){let a=Symbol(),o=this.getPropertyDescriptor(t,a,e);o!==void 0&&hl(this.prototype,t,o)}}static getPropertyDescriptor(t,e,a){let{get:o,set:i}=ul(this.prototype,t)??{get(){return this[e]},set(r){this[e]=r}};return{get:o,set(r){let n=o?.call(this);i?.call(this,r),this.requestUpdate(t,n,a)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??Us}static o(){if(this.hasOwnProperty(Ne("elementProperties")))return;let t=gl(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(Ne("finalized")))return;if(this.finalized=!0,this.o(),this.hasOwnProperty(Ne("properties"))){let e=this.properties,a=[...ml(e),...fl(e)];for(let o of a)this.createProperty(o,e[o])}let t=this[Symbol.metadata];if(t!==null){let e=litPropertyMetadata.get(t);if(e!==void 0)for(let[a,o]of e)this.elementProperties.set(a,o)}this.u=new Map;for(let[e,a]of this.elementProperties){let o=this.p(e,a);o!==void 0&&this.u.set(o,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let e=[];if(Array.isArray(t)){let a=new Set(t.flat(1/0).reverse());for(let o of a)e.unshift(Hs(o))}else t!==void 0&&e.push(Hs(t));return e}static p(t,e){let a=e.attribute;return a===!1?void 0:typeof a=="string"?a:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this.v=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this.m=null,this._()}_(){this.S=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this.$(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this.P??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this.P?.delete(t)}$(){let t=new Map,e=this.constructor.elementProperties;for(let a of e.keys())this.hasOwnProperty(a)&&(t.set(a,this[a]),delete this[a]);t.size>0&&(this.v=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return dl(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this.P?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this.P?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,a){this._$AK(t,a)}C(t,e){let a=this.constructor.elementProperties.get(t),o=this.constructor.p(t,a);if(o!==void 0&&a.reflect===!0){let i=(a.converter?.toAttribute!==void 0?a.converter:$o).toAttribute(e,a.type);this.m=t,i==null?this.removeAttribute(o):this.setAttribute(o,i),this.m=null}}_$AK(t,e){let a=this.constructor,o=a.u.get(t);if(o!==void 0&&this.m!==o){let i=a.getPropertyOptions(o),r=typeof i.converter=="function"?{fromAttribute:i.converter}:i.converter?.fromAttribute!==void 0?i.converter:$o;this.m=o;let n=r.fromAttribute(e,i.type);this[o]=n??this.T?.get(o)??n,this.m=null}}requestUpdate(t,e,a,o=!1,i){if(t!==void 0){let r=this.constructor;if(o===!1&&(i=this[t]),a??=r.getPropertyOptions(t),!((a.hasChanged??ni)(i,e)||a.useDefault&&a.reflect&&i===this.T?.get(t)&&!this.hasAttribute(r.p(t,a))))return;this.M(t,e,a)}this.isUpdatePending===!1&&(this.S=this.k())}M(t,e,{useDefault:a,reflect:o,wrapped:i},r){a&&!(this.T??=new Map).has(t)&&(this.T.set(t,r??e??this[t]),i!==!0||r!==void 0)||(this._$AL.has(t)||(this.hasUpdated||a||(e=void 0),this._$AL.set(t,e)),o===!0&&this.m!==t&&(this.A??=new Set).add(t))}async k(){this.isUpdatePending=!0;try{await this.S}catch(e){Promise.reject(e)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this.v){for(let[o,i]of this.v)this[o]=i;this.v=void 0}let a=this.constructor.elementProperties;if(a.size>0)for(let[o,i]of a){let{wrapped:r}=i,n=this[o];r!==!0||this._$AL.has(o)||n===void 0||this.M(o,void 0,i,n)}}let t=!1,e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this.P?.forEach(a=>a.hostUpdate?.()),this.update(e)):this.U()}catch(a){throw t=!1,this.U(),a}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this.P?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}U(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this.S}shouldUpdate(t){return!0}update(t){this.A&&=this.A.forEach(e=>this.C(e,this[e])),this.U()}updated(t){}firstUpdated(t){}};ee.elementStyles=[],ee.shadowRootOptions={mode:"open"},ee[Ne("elementProperties")]=new Map,ee[Ne("finalized")]=new Map,vl?.({ReactiveElement:ee}),(Aa.reactiveElementVersions??=[]).push("2.1.2");var Eo=globalThis,Ws=s=>s,fa=Eo.trustedTypes,Ys=fa?fa.createPolicy("lit-html",{createHTML:s=>s}):void 0,qo="$lit$",Yt=`lit$${Math.random().toFixed(9).slice(2)}$`,To="?"+Yt,xl=`<${To}>`,pe=document,je=()=>pe.createComment(""),Be=s=>s===null||typeof s!="object"&&typeof s!="function",Oo=Array.isArray,li=s=>Oo(s)||typeof s?.[Symbol.iterator]=="function",wo=`[ 	
\f\r]`,Ie=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Js=/-->/g,Ks=/>/g,ce=RegExp(`>|${wo}(?:([^\\s"'>=/]+)(${wo}*=${wo}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Xs=/'/g,Gs=/"/g,ci=/^(?:script|style|textarea|title)$/i,Do=s=>(t,...e)=>({_$litType$:s,strings:t,values:e}),d=Do(1),_l=Do(2),Ld=Do(3),gt=Symbol.for("lit-noChange"),g=Symbol.for("lit-nothing"),Zs=new WeakMap,de=pe.createTreeWalker(pe,129);function di(s,t){if(!Oo(s)||!s.hasOwnProperty("raw"))throw Error("invalid template strings array");return Ys!==void 0?Ys.createHTML(t):t}var pi=(s,t)=>{let e=s.length-1,a=[],o,i=t===2?"<svg>":t===3?"<math>":"",r=Ie;for(let n=0;n<e;n++){let l=s[n],c,p,h=-1,u=0;for(;u<l.length&&(r.lastIndex=u,p=r.exec(l),p!==null);)u=r.lastIndex,r===Ie?p[1]==="!--"?r=Js:p[1]!==void 0?r=Ks:p[2]!==void 0?(ci.test(p[2])&&(o=RegExp("</"+p[2],"g")),r=ce):p[3]!==void 0&&(r=ce):r===ce?p[0]===">"?(r=o??Ie,h=-1):p[1]===void 0?h=-2:(h=r.lastIndex-p[2].length,c=p[1],r=p[3]===void 0?ce:p[3]==='"'?Gs:Xs):r===Gs||r===Xs?r=ce:r===Js||r===Ks?r=Ie:(r=ce,o=void 0);let b=r===ce&&s[n+1].startsWith("/>")?" ":"";i+=r===Ie?l+xl:h>=0?(a.push(c),l.slice(0,h)+qo+l.slice(h)+Yt+b):l+Yt+(h===-2?n:b)}return[di(s,i+(s[e]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),a]},He=class s{constructor({strings:t,_$litType$:e},a){let o;this.parts=[];let i=0,r=0,n=t.length-1,l=this.parts,[c,p]=pi(t,e);if(this.el=s.createElement(c,a),de.currentNode=this.el.content,e===2||e===3){let h=this.el.content.firstChild;h.replaceWith(...h.childNodes)}for(;(o=de.nextNode())!==null&&l.length<n;){if(o.nodeType===1){if(o.hasAttributes())for(let h of o.getAttributeNames())if(h.endsWith(qo)){let u=p[r++],b=o.getAttribute(h).split(Yt),x=/([.?@])?(.*)/.exec(u);l.push({type:1,index:i,name:x[2],strings:b,ctor:x[1]==="."?ba:x[1]==="?"?va:x[1]==="@"?xa:ue}),o.removeAttribute(h)}else h.startsWith(Yt)&&(l.push({type:6,index:i}),o.removeAttribute(h));if(ci.test(o.tagName)){let h=o.textContent.split(Yt),u=h.length-1;if(u>0){o.textContent=fa?fa.emptyScript:"";for(let b=0;b<u;b++)o.append(h[b],je()),de.nextNode(),l.push({type:2,index:++i});o.append(h[u],je())}}}else if(o.nodeType===8)if(o.data===To)l.push({type:2,index:i});else{let h=-1;for(;(h=o.data.indexOf(Yt,h+1))!==-1;)l.push({type:7,index:i}),h+=Yt.length-1}i++}}static createElement(t,e){let a=pe.createElement("template");return a.innerHTML=t,a}};function he(s,t,e=s,a){if(t===gt)return t;let o=a!==void 0?e.N?.[a]:e.O,i=Be(t)?void 0:t._$litDirective$;return o?.constructor!==i&&(o?._$AO?.(!1),i===void 0?o=void 0:(o=new i(s),o._$AT(s,e,a)),a!==void 0?(e.N??=[])[a]=o:e.O=o),o!==void 0&&(t=he(s,o._$AS(s,t.values),o,a)),t}var ga=class{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}R(t){let{el:{content:e},parts:a}=this._$AD,o=(t?.creationScope??pe).importNode(e,!0);de.currentNode=o;let i=de.nextNode(),r=0,n=0,l=a[0];for(;l!==void 0;){if(r===l.index){let c;l.type===2?c=new Sa(i,i.nextSibling,this,t):l.type===1?c=new l.ctor(i,l.name,l.strings,this,t):l.type===6&&(c=new _a(i,this,t)),this._$AV.push(c),l=a[++n]}r!==l?.index&&(i=de.nextNode(),r++)}return de.currentNode=pe,o}V(t){let e=0;for(let a of this._$AV)a!==void 0&&(a.strings!==void 0?(a._$AI(t,a,e),e+=a.strings.length-2):a._$AI(t[e])),e++}},Sa=class hi{get _$AU(){return this._$AM?._$AU??this.D}constructor(t,e,a,o){this.type=2,this._$AH=g,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=a,this.options=o,this.D=o?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,e=this._$AM;return e!==void 0&&t?.nodeType===11&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=he(this,t,e),Be(t)?t===g||t==null||t===""?(this._$AH!==g&&this._$AR(),this._$AH=g):t!==this._$AH&&t!==gt&&this.L(t):t._$litType$!==void 0?this.j(t):t.nodeType!==void 0?this.I(t):li(t)?this.H(t):this.L(t)}B(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}I(t){this._$AH!==t&&(this._$AR(),this._$AH=this.B(t))}L(t){this._$AH!==g&&Be(this._$AH)?this._$AA.nextSibling.data=t:this.I(pe.createTextNode(t)),this._$AH=t}j(t){let{values:e,_$litType$:a}=t,o=typeof a=="number"?this._$AC(t):(a.el===void 0&&(a.el=He.createElement(di(a.h,a.h[0]),this.options)),a);if(this._$AH?._$AD===o)this._$AH.V(e);else{let i=new ga(o,this),r=i.R(this.options);i.V(e),this.I(r),this._$AH=i}}_$AC(t){let e=Zs.get(t.strings);return e===void 0&&Zs.set(t.strings,e=new He(t)),e}H(t){Oo(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,a,o=0;for(let i of t)o===e.length?e.push(a=new hi(this.B(je()),this.B(je()),this,this.options)):a=e[o],a._$AI(i),o++;o<e.length&&(this._$AR(a&&a._$AB.nextSibling,o),e.length=o)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){let a=Ws(t).nextSibling;Ws(t).remove(),t=a}}setConnected(t){this._$AM===void 0&&(this.D=t,this._$AP?.(t))}},ue=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,a,o,i){this.type=1,this._$AH=g,this._$AN=void 0,this.element=t,this.name=e,this._$AM=o,this.options=i,a.length>2||a[0]!==""||a[1]!==""?(this._$AH=Array(a.length-1).fill(new String),this.strings=a):this._$AH=g}_$AI(t,e=this,a,o){let i=this.strings,r=!1;if(i===void 0)t=he(this,t,e,0),r=!Be(t)||t!==this._$AH&&t!==gt,r&&(this._$AH=t);else{let n=t,l,c;for(t=i[0],l=0;l<i.length-1;l++)c=he(this,n[a+l],e,l),c===gt&&(c=this._$AH[l]),r||=!Be(c)||c!==this._$AH[l],c===g?t=g:t!==g&&(t+=(c??"")+i[l+1]),this._$AH[l]=c}r&&!o&&this.W(t)}W(t){t===g?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},ba=class extends ue{constructor(){super(...arguments),this.type=3}W(t){this.element[this.name]=t===g?void 0:t}},va=class extends ue{constructor(){super(...arguments),this.type=4}W(t){this.element.toggleAttribute(this.name,!!t&&t!==g)}},xa=class extends ue{constructor(t,e,a,o,i){super(t,e,a,o,i),this.type=5}_$AI(t,e=this){if((t=he(this,t,e,0)??g)===gt)return;let a=this._$AH,o=t===g&&a!==g||t.capture!==a.capture||t.once!==a.once||t.passive!==a.passive,i=t!==g&&(a===g||o);o&&this.element.removeEventListener(this.name,this,a),i&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},_a=class{constructor(t,e,a){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=a}get _$AU(){return this._$AM._$AU}_$AI(t){he(this,t)}},wl={q:qo,J:Yt,Z:To,F:1,G:pi,K:ga,X:li,Y:he,tt:Sa,st:ue,it:va,et:xa,ht:ba,ot:_a},yl=Eo.litHtmlPolyfillSupport;yl?.(He,Sa),(Eo.litHtmlVersions??=[]).push("3.3.3");var ui=(s,t,e)=>{let a=e?.renderBefore??t,o=a._$litPart$;if(o===void 0){let i=e?.renderBefore??null;a._$litPart$=o=new Sa(t.insertBefore(je(),i),i,void 0,e??{})}return o._$AI(s),o},Po=globalThis;var oe=class extends ee{constructor(){super(...arguments),this.renderOptions={host:this},this.rt=void 0}createRenderRoot(){let t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this.rt=ui(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this.rt?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this.rt?.setConnected(!1)}render(){return gt}};oe._$litElement$=!0,oe.finalized=!0,Po.litElementHydrateSupport?.({LitElement:oe});var kl=Po.litElementPolyfillSupport;kl?.({LitElement:oe});(Po.litElementVersions??=[]).push("4.2.2");var{tt:$l}=wl,Qs=s=>s,Al=s=>s===null||typeof s!="object"&&typeof s!="function";var ti=(s,t)=>t===void 0?s?._$litType$!==void 0:s?._$litType$===t,Sl=s=>s?._$litType$?.h!=null;var mi=s=>s.strings===void 0,ei=()=>document.createComment(""),ae=(s,t,e)=>{let a=s._$AA.parentNode,o=t===void 0?s._$AB:t._$AA;if(e===void 0){let i=a.insertBefore(ei(),o),r=a.insertBefore(ei(),o);e=new $l(i,r,s,s.options)}else{let i=e._$AB.nextSibling,r=e._$AM,n=r!==s;if(n){let l;e._$AQ?.(s),e._$AM=s,e._$AP!==void 0&&(l=s._$AU)!==r._$AU&&e._$AP(l)}if(i!==o||n){let l=e._$AA;for(;l!==i;){let c=Qs(l).nextSibling;Qs(a).insertBefore(l,o),l=c}}}return e},te=(s,t,e=s)=>(s._$AI(t,e),s),Ml={},Ve=(s,t=Ml)=>s._$AH=t,Ao=s=>s._$AH,yo=s=>{s._$AR(),s._$AA.remove()},fi=s=>{s._$AR()};var Ct=s=>(...t)=>({_$litDirective$:s,values:t}),It=class{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,e,a){this.nt=t,this._$AM=e,this.ct=a}_$AS(t,e){return this.update(t,e)}update(t,e){return this.render(...e)}};var Le=(s,t)=>{let e=s._$AN;if(e===void 0)return!1;for(let a of e)a._$AO?.(t,!1),Le(a,t);return!0},wa=s=>{let t,e;do{if((t=s._$AM)===void 0)break;e=t._$AN,e.delete(s),s=t}while(e?.size===0)},gi=s=>{for(let t;t=s._$AM;s=t){let e=t._$AN;if(e===void 0)t._$AN=e=new Set;else if(e.has(s))break;e.add(s),ql(t)}};function Cl(s){this._$AN!==void 0?(wa(this),this._$AM=s,gi(this)):this._$AM=s}function El(s,t=!1,e=0){let a=this._$AH,o=this._$AN;if(o!==void 0&&o.size!==0)if(t)if(Array.isArray(a))for(let i=e;i<a.length;i++)Le(a[i],!1),wa(a[i]);else a!=null&&(Le(a,!1),wa(a));else Le(this,s)}var ql=s=>{s.type==2&&(s._$AP??=El,s._$AQ??=Cl)},Ue=class extends It{constructor(){super(...arguments),this._$AN=void 0}_$AT(t,e,a){super._$AT(t,e,a),gi(this),this.isConnected=t._$AU}_$AO(t,e=!0){t!==this.isConnected&&(this.isConnected=t,t?this.reconnected?.():this.disconnected?.()),e&&(Le(this,t),wa(this))}setValue(t){if(mi(this.nt))this.nt._$AI(t,this);else{let e=[...this.nt._$AH];e[this.ct]=t,this.nt._$AI(e,this,0)}}disconnected(){}reconnected(){}};var ya=class{constructor(t){this.lt=t}disconnect(){this.lt=void 0}reconnect(t){this.lt=t}deref(){return this.lt}},ka=class{constructor(){this.ut=void 0,this.dt=void 0}get(){return this.ut}pause(){this.ut??=new Promise(t=>this.dt=t)}resume(){this.dt?.(),this.ut=this.dt=void 0}};var $a=class extends Ue{constructor(){super(...arguments),this.ft=new ya(this),this.vt=new ka}render(t,e){return gt}update(t,[e,a]){if(this.isConnected||this.disconnected(),e===this.yt)return gt;this.yt=e;let o=0,{ft:i,vt:r}=this;return(async(n,l)=>{for await(let c of n)if(await l(c)===!1)return})(e,async n=>{for(;r.get();)await r.get();let l=i.deref();if(l!==void 0){if(l.yt!==e)return!1;a!==void 0&&(n=a(n,o)),l.commitValue(n,o),o++}return!0}),gt}commitValue(t,e){this.setValue(t)}disconnected(){this.ft.disconnect(),this.vt.pause()}reconnected(){this.ft.reconnect(this),this.vt.resume()}},jd=Ct($a),Bd=Ct(class extends $a{constructor(s){if(super(s),s.type!==2)throw Error("asyncAppend can only be used in child expressions")}update(s,t){return this.rt=s,super.update(s,t)}commitValue(s,t){t===0&&fi(this.rt);let e=ae(this.rt);te(e,s)}}),ai=s=>Sl(s)?s._$litType$.h:s.strings,Hd=Ct(class extends It{constructor(s){super(s),this.bt=new WeakMap}render(s){return[s]}update(s,[t]){let e=ti(this.gt)?ai(this.gt):null,a=ti(t)?ai(t):null;if(e!==null&&(a===null||e!==a)){let o=Ao(s).pop(),i=this.bt.get(e);if(i===void 0){let r=document.createDocumentFragment();i=ui(g,r),i.setConnected(!1),this.bt.set(e,i)}Ve(i,[o]),ae(i,void 0,o)}if(a!==null){if(e===null||e!==a){let o=this.bt.get(a);if(o!==void 0){let i=Ao(o).pop();fi(s),ae(s,void 0,i),Ve(s,[i])}}this.gt=t}else this.gt=void 0;return this.render(t)}});var Vd=Ct(class extends It{constructor(s){if(super(s),s.type!==1||s.name!=="class"||s.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(s){return" "+Object.keys(s).filter(t=>s[t]).join(" ")+" "}update(s,[t]){if(this.wt===void 0){this.wt=new Set,s.strings!==void 0&&(this._t=new Set(s.strings.join(" ").split(/\s/).filter(a=>a!=="")));for(let a in t)t[a]&&!this._t?.has(a)&&this.wt.add(a);return this.render(t)}let e=s.element.classList;for(let a of this.wt)a in t||(e.remove(a),this.wt.delete(a));for(let a in t){let o=!!t[a];o===this.wt.has(a)||this._t?.has(a)||(o?(e.add(a),this.wt.add(a)):(e.remove(a),this.wt.delete(a)))}return gt}}),Tl={},bi=Ct(class extends It{constructor(){super(...arguments),this.St=Tl}render(s,t){return t()}update(s,[t,e]){if(Array.isArray(t)){if(Array.isArray(this.St)&&this.St.length===t.length&&t.every((a,o)=>a===this.St[o]))return gt}else if(this.St===t)return gt;return this.St=Array.isArray(t)?Array.from(t):t,this.render(t,e)}});var Ud=Ct(class extends It{constructor(){super(...arguments),this.key=g}render(s,t){return this.key=s,t}update(s,[t,e]){return t!==this.key&&(Ve(s),this.key=t),e}}),vi=Ct(class extends It{constructor(s){if(super(s),s.type!==3&&s.type!==1&&s.type!==4)throw Error("The `live` directive is not allowed on child or event bindings");if(!mi(s))throw Error("`live` bindings can only contain a single expression")}render(s){return s}update(s,[t]){if(t===gt||t===g)return t;let e=s.element,a=s.name;if(s.type===3){if(t===e[a])return gt}else if(s.type===4){if(!!t===e.hasAttribute(a))return gt}else if(s.type===1&&e.getAttribute(a)===t+"")return gt;return Ve(s),t}});var ko=new WeakMap,Wd=Ct(class extends Ue{render(s){return g}update(s,[t]){let e=t!==this.lt;return e&&this.$t(void 0),(e||this.Tt!==this.xt)&&(this.lt=t,this.Et=s.options?.host,this.$t(this.xt=s.element)),g}$t(s){if(this.lt!==void 0)if(this.isConnected||(s=void 0),typeof this.lt=="function"){let t=this.Et??globalThis,e=ko.get(t);e===void 0&&(e=new WeakMap,ko.set(t,e)),e.get(this.lt)!==void 0&&this.lt.call(this.Et,void 0),e.set(this.lt,s),s!==void 0&&this.lt.call(this.Et,s)}else this.lt.value=s}get Tt(){return typeof this.lt=="function"?ko.get(this.Et??globalThis)?.get(this.lt):this.lt?.value}disconnected(){this.Tt===this.xt&&this.$t(void 0)}reconnected(){this.$t(this.xt)}}),oi=(s,t,e)=>{let a=new Map;for(let o=t;o<=e;o++)a.set(s[o],o);return a},Pt=Ct(class extends It{constructor(s){if(super(s),s.type!==2)throw Error("repeat() can only be used in text expressions")}Ct(s,t,e){let a;e===void 0?e=t:t!==void 0&&(a=t);let o=[],i=[],r=0;for(let n of s)o[r]=a?a(n,r):r,i[r]=e(n,r),r++;return{values:i,keys:o}}render(s,t,e){return this.Ct(s,t,e).values}update(s,[t,e,a]){let o=Ao(s),{values:i,keys:r}=this.Ct(t,e,a);if(!Array.isArray(o))return this.Pt=r,i;let n=this.Pt??=[],l=[],c,p,h=0,u=o.length-1,b=0,x=i.length-1;for(;h<=u&&b<=x;)if(o[h]===null)h++;else if(o[u]===null)u--;else if(n[h]===r[b])l[b]=te(o[h],i[b]),h++,b++;else if(n[u]===r[x])l[x]=te(o[u],i[x]),u--,x--;else if(n[h]===r[x])l[x]=te(o[h],i[x]),ae(s,l[x+1],o[h]),h++,x--;else if(n[u]===r[b])l[b]=te(o[u],i[b]),ae(s,o[h],o[u]),u--,b++;else if(c===void 0&&(c=oi(r,b,x),p=oi(n,h,u)),c.has(n[h]))if(c.has(n[u])){let _=p.get(r[b]),A=_!==void 0?o[_]:null;if(A===null){let $=ae(s,o[h]);te($,i[b]),l[b]=$}else l[b]=te(A,i[b]),ae(s,o[h],A),o[_]=null;b++}else yo(o[u]),u--;else yo(o[h]),h++;for(;b<=x;){let _=ae(s,l[x+1]);te(_,i[b]),l[b++]=_}for(;h<=u;){let _=o[h++];_!==null&&yo(_)}return this.Pt=r,Ve(s,l),gt}}),xi="important",Ol=" !"+xi,Yd=Ct(class extends It{constructor(s){if(super(s),s.type!==1||s.name!=="style"||s.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(s){return Object.keys(s).reduce((t,e)=>{let a=s[e];return a==null?t:t+`${e=e.includes("-")?e:e.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${a};`},"")}update(s,[t]){let{style:e}=s.element;if(this.Mt===void 0)return this.Mt=new Set(Object.keys(t)),this.render(t);for(let a of this.Mt)t[a]==null&&(this.Mt.delete(a),a.includes("-")?e.removeProperty(a):e[a]=null);for(let a in t){let o=t[a];if(o!=null){this.Mt.add(a);let i=typeof o=="string"&&o.endsWith(Ol);a.includes("-")||i?e.setProperty(a,i?o.slice(0,-11):o,i?xi:""):e[a]=o}}return gt}}),Jd=Ct(class extends It{constructor(s){if(super(s),s.type!==2)throw Error("templateContent can only be used in child bindings")}render(s){return this.At===s?gt:(this.At=s,document.importNode(s.content,!0))}}),xe=class extends It{constructor(t){if(super(t),this.gt=g,t.type!==2)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(t){if(t===g||t==null)return this.kt=void 0,this.gt=t;if(t===gt)return t;if(typeof t!="string")throw Error(this.constructor.directiveName+"() called with a non-string value");if(t===this.gt)return this.kt;this.gt=t;let e=[t];return e.raw=e,this.kt={_$litType$:this.constructor.resultType,strings:e,values:[]}}};xe.directiveName="unsafeHTML",xe.resultType=1;var Kd=Ct(xe);var We=class extends xe{};We.directiveName="unsafeSVG",We.resultType=2;var vt=Ct(We),si=s=>!Al(s)&&typeof s.then=="function",ii=1073741823;var So=class extends Ue{constructor(){super(...arguments),this.Ot=ii,this.Ut=[],this.ft=new ya(this),this.vt=new ka}render(...t){return t.find(e=>!si(e))??gt}update(t,e){let a=this.Ut,o=a.length;this.Ut=e;let i=this.ft,r=this.vt;this.isConnected||this.disconnected();for(let n=0;n<e.length&&!(n>this.Ot);n++){let l=e[n];if(!si(l))return this.Ot=n,l;n<o&&l===a[n]||(this.Ot=ii,o=0,Promise.resolve(l).then(async c=>{for(;r.get();)await r.get();let p=i.deref();if(p!==void 0){let h=p.Ut.indexOf(l);h>-1&&h<p.Ot&&(p.Ot=h,p.setValue(c))}}))}return gt}disconnected(){this.ft.disconnect(),this.vt.pause()}reconnected(){this.ft.reconnect(this),this.vt.resume()}},Xd=Ct(So);var _i=Symbol.for(""),Dl=s=>{if(s?.r===_i)return s?._$litStatic$},Ro=s=>({_$litStatic$:s,r:_i});var ri=new Map,wi=s=>(t,...e)=>{let a=e.length,o,i,r=[],n=[],l,c=0,p=!1;for(;c<a;){for(l=t[c];c<a&&(i=e[c],(o=Dl(i))!==void 0);)l+=o+t[++c],p=!0;c!==a&&n.push(i),r.push(l),c++}if(c===a&&r.push(t[a]),p){let h=r.join("$$lit$$");(t=ri.get(h))===void 0&&(r.raw=r,ri.set(h,t=r)),e=n}return s(t,...e)},yi=wi(d),Gd=wi(_l);window.litDisableBundleWarning||console.warn("Lit has been loaded from a bundle that combines all core features into a single file. To reduce transfer size and parsing cost, consider using the `lit` npm package directly in your project.");(function(){if(typeof window>"u"||window.tecladoComputador)return;let s='a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]',t={ArrowLeft:-1,ArrowUp:-1,ArrowRight:1,ArrowDown:1,Home:-1/0,End:1/0},e=".btn.primary, .btn.pri, .sair-salvar, [data-principal]",a="rgb(26, 127, 55)",o="form, section, .panel, .card, .sec, [role=dialog]",i='button[aria-label^="Conversar"], [data-conversar]',r="[data-caminho], [role=tab], .tabs > button, .tabbar > button, #nav button",n="nav, aside, .side, #side, #lado",l=/^\s*(?:(?:ver|mostrar) (?:mais|menos)\b|mais \d+\s*$)/i,c='[aria-label="Voltar"], [data-voltar]',p=T=>T.checked===!0||T.classList.contains("on")||T.getAttribute("aria-checked")==="true"||T.getAttribute("aria-pressed")==="true"||T.getAttribute("aria-selected")==="true";function h(T){if(!T.name)return null;let Y=[...T.getRootNode().querySelectorAll('input[type="radio"]')].filter(lt=>lt.name===T.name&&lt.form===T.form),it=T.parentElement;for(;it&&!Y.every(lt=>it.contains(lt));)it=it.parentElement;return it}let u=()=>typeof matchMedia=="function"&&matchMedia("(hover: hover) and (pointer: fine)").matches;function b(){let T=document.activeElement;for(;T&&T.shadowRoot&&T.shadowRoot.activeElement;)T=T.shadowRoot.activeElement;return T}let x=T=>!!T&&T.getClientRects().length>0&&getComputedStyle(T).visibility!=="hidden";function _(T){return[...T.querySelectorAll(s)].filter(y=>y.tabIndex>=0&&!y.hasAttribute("data-sem-tab")&&!y.closest("[inert]")&&x(y))}function A(T,y){if(!T||!y)return null;let Y=[...T.querySelectorAll(y)].filter(x);return Y.length?Y[Y.length-1]:null}let $=(T,y)=>{for(let Y=y;Y;Y=Y.parentNode||Y.host)if(Y===T)return!0;return!1},P=()=>!!document.querySelector(".ss-wrap"),B=T=>!!T&&!!T.matches&&T.matches('textarea, [contenteditable]:not([contenteditable="false"]), input:not([type="checkbox"]):not([type="radio"]):not([type="button"]):not([type="submit"]):not([type="reset"]):not([type="range"]):not([type="color"]):not([type="file"])'),S=null,F=T=>{let y=S?S():null;for(let Y of[document.documentElement,y&&y.host])Y&&Y.getAttribute("data-foco")!==T&&Y.setAttribute("data-foco",T)};window.tecladoComputador=function(T){let y=Object.assign({raiz:()=>document,janelas:"",grupos:".chip-row, .seg, [role=radiogroup], [role=group]",adicionar:"",principal:e,resultados:"[data-resultados]",conversar:i,abas:r},T||{});S=y.raiz;let Y=[],it=(f,C,O,R=!0)=>{!f||!f.addEventListener||(f.addEventListener(C,O,R),Y.push(()=>f.removeEventListener(C,O,R)))},lt=(f,C)=>{if(!C)return null;if(f&&typeof f.getElementById=="function")return f.getElementById(C)||document.getElementById?.(C)||null;let O=typeof CSS<"u"&&CSS.escape?CSS.escape(C):String(C).replace(/[^a-zA-Z0-9_-]/g,"\\$&");try{return f?.querySelector?.(`#${O}`)||document.getElementById?.(C)||null}catch{return document.getElementById?.(C)||null}};window.__teclasFoco||(window.__teclasFoco=!0,window.addEventListener("pointerdown",()=>F("ponteiro"),!0)),it(window,"keydown",f=>{(f.key==="Tab"||/^(Arrow|Page)|^(Home|End)$/.test(f.key)&&!B(b()))&&F("teclado")},!0);let pt=f=>!!f&&!!f.matches&&f.matches('input[type="search"], input[data-busca], [data-busca] input'),ot=f=>y.janelas&&f.closest&&f.closest(y.janelas)||y.raiz(),j=f=>{let C=ot(f),O=f.closest(n),R=C?[...C.querySelectorAll('input[type="search"], input[data-busca], [data-busca] input')].filter(Z=>x(Z)&&Z.closest(n)===O&&Z.compareDocumentPosition(f)&Node.DOCUMENT_POSITION_FOLLOWING):[];return R.length?R[R.length-1]:null},L="li, [role=listitem], [role=option], tr, [data-resultado]",J=f=>[...f.querySelectorAll(s)].filter(C=>!!C.closest(L)&&$(f,C.closest(L))&&!C.matches("input, select, textarea")),et=f=>J(f).filter(C=>!C.disabled&&x(C)&&(C.tabIndex>=0||C.hasAttribute("data-res"))),U=f=>{let C=new Map;for(let O of et(f)){let R=O.closest(L);(!C.has(R)||O.hasAttribute("data-abre")&&!C.get(R).hasAttribute("data-abre"))&&C.set(R,O)}return[...C.values()]},G=f=>{let C=ot(f),O=C?[...C.querySelectorAll(y.resultados)].filter(tt=>f.compareDocumentPosition(tt)&Node.DOCUMENT_POSITION_FOLLOWING):[],R=[...new Set(O.filter(tt=>j(tt)===f).flatMap(U))];if(R.length)return R;let Z=O.find(tt=>U(tt).length);return Z?U(Z):[]},at=()=>{let f=y.raiz();if(f){for(let C of f.querySelectorAll(y.resultados)){let O=j(C);for(let R of J(C))if(O&&R.tabIndex>=0)R.setAttribute("data-res",R.getAttribute("tabindex")||""),R.tabIndex=-1;else if(!O&&R.hasAttribute("data-res")){let Z=R.getAttribute("data-res");Z?R.setAttribute("tabindex",Z):R.removeAttribute("tabindex"),R.removeAttribute("data-res")}}for(let C of f.querySelectorAll("button, a[href], [role=button]"))C.tabIndex<0||(l.test(C.textContent||"")||y.janelas&&C.matches(c)&&C.closest(y.janelas))&&(C.tabIndex=-1)}},mt=f=>f.matches('input[type="radio"]')?f.closest(y.grupos)||h(f):f.matches("button, [role=radio]")?f.closest(y.grupos):null,v=(f,C)=>C&&C.matches&&C.matches('input[type="radio"]')?[...f.querySelectorAll('input[type="radio"]')].filter(O=>!O.disabled&&O.name===C.name&&x(O)):[...f.querySelectorAll("button:not([disabled]), [role=radio], [role=tab]")].filter(O=>x(O)&&O.closest(y.grupos)===f),M=f=>{let C=y.raiz();if(C)for(let O of C.querySelectorAll(y.grupos)){let R=[...O.querySelectorAll("button, [role=radio]")].filter(tt=>tt.closest(y.grupos)===O&&!tt.disabled&&(tt.tabIndex>=0||tt.hasAttribute("data-rod")));if(R.length<2)continue;let Z=R.includes(f)?f:R.find(p)||R[0];for(let tt of R)if(tt===Z){if(!tt.hasAttribute("data-rod"))continue;let ct=tt.getAttribute("data-rod");ct?tt.setAttribute("tabindex",ct):tt.removeAttribute("tabindex"),tt.removeAttribute("data-rod")}else tt.hasAttribute("data-rod")||(tt.setAttribute("data-rod",tt.getAttribute("tabindex")||""),tt.tabIndex=-1)}},q=()=>{if(!y.adicionar||typeof y.adicionar!="string")return null;let f=y.raiz(),C=f?[...f.querySelectorAll(y.adicionar)].filter(O=>!O.disabled):[];return C.find(x)||C[0]||null},H=()=>{let f=y.raiz(),C=A(f,y.janelas);if(!C){let Z=b();if(C=Z&&Z.closest&&Z!==document.body?Z.closest(o):null,!C||!$(f,C))return null}let O=[...C.querySelectorAll(y.principal)].filter(Z=>!Z.disabled&&Z.getAttribute("aria-disabled")!=="true"&&!Z.closest("[inert]")&&x(Z)),R=O.filter(Z=>getComputedStyle(Z).backgroundColor===a);return R[R.length-1]||(C.matches(y.janelas||":not(*)")?O[O.length-1]:null)||null},w='input[type="search"], input[data-busca], [data-busca] input',E=f=>f?[...f.querySelectorAll(w)].filter(C=>!C.disabled&&!C.closest("[inert]")&&x(C)):[],W=()=>{let f=y.raiz(),C=E(A(f,y.janelas)||f);return C.find(O=>!O.closest(n))||C[0]||null},V=()=>{let f=y.raiz();return!f||A(f,y.janelas)?null:E(f).find(C=>!C.closest(n))||null},dt=()=>{if(!y.conversar||typeof y.conversar!="string")return null;let f=y.raiz();return(f?[...f.querySelectorAll(y.conversar)].filter(O=>!O.disabled&&!O.closest("[inert]")):[]).find(x)||null},At=()=>{let f=y.raiz(),C=A(f,y.janelas),O=C||f,R=O?[...O.querySelectorAll(".dobrar-tudo")].filter(ct=>!ct.hidden&&!ct.disabled&&!ct.closest("[inert]")&&x(ct)):[];if(!R.length)return null;let Z=b(),tt=!C&&Z&&Z.closest&&Z!==document.body?Z.closest(o):null;return tt&&R.find(ct=>$(tt,ct))||R.find(ct=>!ct.closest(n))||R[0]},Tt=(f,C)=>{let O=(f.getAttribute("aria-label")||f.textContent||"").replace(/\s+/g," ").trim(),R=O?`${O} (${C})`:C;f.title!==R&&(f.title=R)};it(window,"pointerover",f=>{if(f.pointerType&&f.pointerType!=="mouse")return;let C=f.composedPath().find(R=>R instanceof Element&&R.matches("input")&&pt(R));if(C)return C===W()&&Tt(C,"F1");let O=f.composedPath().find(R=>R instanceof Element&&R.matches("button, a[href], [role=button]"));O&&(O===q()?Tt(O,"F2"):O===H()?Tt(O,"F4"):O===dt()?Tt(O,"F3"):O.matches(".dobrar-tudo")&&O===At()&&Tt(O,O.getAttribute("data-estado")==="fechar"?"F6 ou Ctrl+<":"F6 ou Ctrl+>"))},!0);let St=0;it(window,"click",f=>{if(!f.detail||!y.abas||!u())return;let C=f.composedPath().find(tt=>tt instanceof Element&&tt.matches(y.abas));if(!C||C.matches(".fab, .tab-add, [data-sem-procurar], input, textarea, select")||typeof y.adicionar=="string"&&y.adicionar&&C.matches(y.adicionar)||y.janelas&&C.closest(y.janelas))return;let O=++St,R=0,Z=()=>{if(O!==St)return;let tt=y.raiz(),ct=b();if(ct&&ct!==document.body&&ct!==C&&ct!==(tt&&tt.host)&&ct.isConnected&&!C.contains(ct)&&!(ct.closest&&ct.closest(y.abas)))return;let Mt=V();if(Mt){b()!==Mt&&Mt.focus({preventScroll:!0});return}++R<10&&setTimeout(Z,60)};setTimeout(Z,0)},!0),it(window,"keydown",f=>{if(f.defaultPrevented||f.altKey||P())return;if(f.ctrlKey||f.metaKey){let st=f.key===">"||f.code==="Period"?"abrir":f.key==="<"||f.code==="Comma"?"fechar":"";if(!st||f.repeat)return;let ut=At();if(!ut||!window.dobrarTudo)return;f.preventDefault(),f.stopPropagation(),window.dobrarTudo.alternar(ut,st);return}let C=y.raiz(),O=A(C,y.janelas),R=b();if(f.key==="F6"){let st=f.shiftKey||f.repeat?null:At();if(!st)return;f.preventDefault(),f.stopPropagation(),st.click();return}if(f.key==="F3"){if(f.shiftKey||f.repeat||O||!y.conversar)return;let st=typeof y.conversar=="function"?null:dt();if(typeof y.conversar!="function"&&!st)return;f.preventDefault(),f.stopPropagation(),st?st.click():y.conversar();return}if(f.key==="F1"){let st=f.shiftKey||f.repeat?null:W();if(!st)return;f.preventDefault(),f.stopPropagation(),F("teclado"),st.focus(),st.select?.();return}if(f.key==="F2"||f.key==="F4"){if(f.shiftKey||f.repeat)return;if(f.key==="F2"){if(O||!y.adicionar)return;if(f.preventDefault(),typeof y.adicionar=="function")y.adicionar();else{let ut=q();ut&&ut.click()}return}let st=H();if(!st)return;f.preventDefault(),f.stopPropagation(),R&&R!==st&&R.matches&&R.matches("input, textarea, select, [contenteditable]")&&R.blur(),setTimeout(()=>{let ut=H()||st;ut.isConnected&&ut.click()},0);return}let Z=(st,ut=!0,_t=R)=>{let Qt=new Set,bt=[];for(let wt of _(O)){let Dt=mt(wt);if(!Dt){bt.push(wt);continue}if(Qt.has(Dt))continue;Qt.add(Dt);let Bt=_(Dt).filter(_o=>mt(_o)===Dt);bt.push(Bt.find(p)||Bt[0]||wt)}if(!bt.length)return null;let Ft=$(O,_t)?mt(_t):null,zt=Ft?bt.findIndex(wt=>mt(wt)===Ft):bt.indexOf(_t);return zt<0&&!$(O,_t)&&(zt=st?0:-1),!ut&&(st?zt<=0:zt>=bt.length-1)?null:st?bt[(zt<=0?bt.length:zt)-1]:bt[(zt+1)%bt.length]},tt=R&&R.closest&&R.closest(L)?R.closest(y.resultados):null;if(f.key==="Tab"){if(at(),tt){let ut=j(tt);if(f.shiftKey&&ut){f.preventDefault(),ut.focus();return}if(!O)return;let _t=Z(!1,!0,ut||R);if(!_t)return;f.preventDefault(),_t.focus();return}if(!O){M(R);return}let st=Z(f.shiftKey);if(!st)return;f.preventDefault(),st.focus();return}if(!(f.key in t)||!R||!R.closest)return;if(f.key==="ArrowDown"&&pt(R)){let st=G(R);if(!st.length)return;at(),f.preventDefault(),f.stopPropagation(),F("teclado"),st[0].focus();return}if(tt&&(f.key==="ArrowUp"||f.key==="ArrowDown"||f.key==="Home"||f.key==="End")){let st=R.closest(L),ut=zt=>zt.closest(L)===st,_t=j(tt),Qt=_t?G(_t):[],bt=Qt.some(ut)?Qt:U(tt),Ft=bt.findIndex(ut);if(Ft<0)return;f.preventDefault(),f.stopPropagation(),f.key==="Home"?bt[0].focus():f.key==="End"?bt[bt.length-1].focus():f.key==="ArrowDown"?bt[Math.min(bt.length-1,Ft+1)].focus():Ft>0?bt[Ft-1].focus():_t&&_t.focus();return}if(R.matches('input:not([type="checkbox"]):not([type="radio"]), textarea, select, [contenteditable]'))return;let ct=mt(R)||R.closest(y.grupos);if(tt&&!ct){let st=et(tt).filter(_t=>_t.closest(L)===R.closest(L)),ut=st.includes(R)&&st[st.indexOf(R)+t[f.key]];if(!ut)return;f.preventDefault(),f.stopPropagation(),ut.focus();return}if(!ct||O&&!$(O,ct))return;let Mt=v(ct,R),Is=Mt.indexOf(R);if(Is<0||Mt.length<2)return;let Ns=st=>{st.focus(),st.matches('input[type="radio"]')&&!st.checked&&st.click()};if(f.key==="ArrowUp"||f.key==="ArrowDown"){let st=f.key==="ArrowDown",ut=R.getBoundingClientRect(),_t=ut.top+ut.height/2,Qt=ut.left+ut.width/2,bt=wt=>{let Dt=wt.getBoundingClientRect();return[Dt.left+Dt.width/2,Dt.top+Dt.height/2]},Ft=Mt.filter(wt=>wt!==R).map(wt=>[wt,...bt(wt)]).filter(([,,wt])=>st?wt>_t+ut.height/2:wt<_t-ut.height/2);if(Ft.length){let wt=st?Math.min(...Ft.map(Bt=>Bt[2])):Math.max(...Ft.map(Bt=>Bt[2])),Dt=Ft.filter(Bt=>Math.abs(Bt[2]-wt)<ut.height/2);Dt.sort((Bt,_o)=>Math.abs(Bt[1]-Qt)-Math.abs(_o[1]-Qt)),f.preventDefault(),f.stopPropagation(),Ns(Dt[0][0]);return}if(!O)return;let zt=Z(!st,!1);f.preventDefault(),f.stopPropagation(),zt&&zt.focus();return}f.preventDefault(),f.stopPropagation();let xo=t[f.key],cl=xo===-1/0?0:xo===1/0?Mt.length-1:Math.max(0,Math.min(Mt.length-1,Is+xo));Ns(Mt[cl])},!0);let Ut=(f,C,O=!0)=>{it(window,f,C,O);let R=y.raiz();R&&R!==document&&it(R,f,C,O)};Ut("contentvisibilityautostatechange",f=>{let C=f.target;C&&C.setAttribute&&C.setAttribute("data-offscreen",f.skipped?"true":"false")},!0);let Zt=0,Re=0,Ot=null,Nt="",Wt=y.realce!==!1&&typeof MutationObserver=="function"&&typeof requestAnimationFrame=="function"?new MutationObserver(()=>{!Zt&&!Re&&(Re=requestAnimationFrame(()=>Fe()))}):null,Fe=f=>{Zt=Re=0;let C=y.raiz();Ot&&!Ot.isConnected&&(Ot=Ot.id&&C&&[...C.querySelectorAll(w)].find(R=>R.id===Ot.id)||W());let O=Ot&&x(Ot)&&Ot.value||"";f&&O===Nt||(Nt=O,X(C,O),Wt&&(Wt.disconnect(),O.trim()&&C&&Wt.observe(C,{childList:!0,subtree:!0,characterData:!0,attributes:!0,attributeFilter:["hidden"]})))},ze=f=>{y.realce===!1||!pt(f.target)||(Ot=f.target,clearTimeout(Zt),Zt=setTimeout(()=>Fe(!0),150))};Ut("input",ze,!0),Ut("search",ze,!0),Ut("click",f=>{if(f.defaultPrevented||typeof HTMLDialogElement<"u"&&"closedBy"in HTMLDialogElement.prototype)return;let C=f.target;if(!C||C.localName!=="dialog"||!C.open||C.getAttribute("closedby")!=="any")return;let O=C.getBoundingClientRect();if(!(O.top<=f.clientY&&f.clientY<=O.top+O.height&&O.left<=f.clientX&&f.clientX<=O.left+O.width)){let Z=typeof CustomEvent=="function"?new CustomEvent("cancel",{cancelable:!0}):null;(!Z||C.dispatchEvent?.(Z)!==!1)&&C.close?.()}},!1);let ha=N(y.raiz());return()=>{S===y.raiz&&(S=null);for(let f of Y)f();Y.length=0,clearTimeout(Zt),Wt?.disconnect(),ha?.()}};function N(T){if(!(T&&T.host))return k(T);let y=null,Y=null,it=()=>{let pt=T.querySelector?.("main")||null;pt!==y&&(Y?.(),Y=null,y=pt,pt&&(Y=k(T)))},lt=typeof MutationObserver=="function"?new MutationObserver(it):null;return lt?.observe(T,{childList:!0,subtree:!0}),it(),()=>{lt?.disconnect?.(),Y?.()}}let D="M12 19V5M5 12l7-7 7 7",K="M12 5v14M19 12l-7 7-7-7",Q=160;function k(T){let y=!!(T&&T.host),Y=y?T.querySelector?.("main"):null;if(y&&!Y)return()=>{};let it=y?T:document.head,lt=y?Y:document.body;if(!lt||!it||(y?T.querySelector?.("#mwg-rolagem-css"):document.getElementById?.("mwg-rolagem-css")))return()=>{};let pt=document.createElement("style");pt.id="mwg-rolagem-css";let ot=f=>document.createElementNS?document.createElementNS("http://www.w3.org/2000/svg",f):document.createElement(f),j=(f,C)=>`.mwg-topo{position:fixed;right:16px;bottom:var(--mwg-baixo,calc(16px + env(safe-area-inset-bottom,0px)));z-index:25;width:44px;height:44px;border-radius:50%;border:1px solid color-mix(in srgb,currentColor 16%,${f});background:${f};color:${C};box-shadow:0 4px 16px rgba(0,0,0,.16);display:grid;place-items:center;cursor:pointer;visibility:hidden;opacity:0;pointer-events:none;translate:0 12px;transition:visibility .22s,opacity .22s ease,translate .22s ease}`,L=[".mwg-topo svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}","@media (min-width:900px){.mwg-topo{bottom:var(--mwg-baixo,24px);right:24px}}","@media (prefers-reduced-motion:reduce){.mwg-topo{transition:none}}"],J=f=>[`${f}[data-rolagem-modo='fim'] .mwg-topo{left:calc(var(--mwg-fim-x,50%) - 22px);right:auto;bottom:var(--mwg-fim-y,24px)}`,`${f}[data-rolagem-modo='fim']:not([data-longe='1']) .mwg-topo{visibility:hidden;opacity:0;pointer-events:none;translate:0 12px}`,`${f}[data-rolagem-modo='fim'][data-longe='1'] .mwg-topo{visibility:visible;opacity:1;pointer-events:auto;translate:0 0}`];pt.textContent=y?[".mwg-prog{position:sticky;left:0;top:0;width:100%;height:2.5px;margin-bottom:-2.5px;pointer-events:none;z-index:20;transform-origin:0 50%;transform:scaleX(0);background:var(--rv-accent,#1a7f37)}","@media (prefers-reduced-motion:no-preference){@supports (animation-timeline:scroll()){@keyframes mwg-grow{from{transform:scaleX(0)}to{transform:scaleX(1)}}.mwg-prog{animation:mwg-grow auto linear both;animation-timeline:scroll(nearest block)}}}",".mwg-sentinela{height:0;width:0;visibility:hidden;pointer-events:none}",j("var(--rv-surface,#fff)","var(--rv-text,#111)"),...L,".mwg-topo:focus-visible{outline:2px solid var(--rv-accent,#1a7f37);outline-offset:2px}","main[data-rolado='1'] .mwg-topo{visibility:visible;opacity:1;pointer-events:auto;translate:0 0}",...J("main"),".root:has(.sheet,.sair-caixa,dialog[open]) .mwg-topo{visibility:hidden!important;opacity:0!important;pointer-events:none!important}"].join(`
`):[".mwg-prog{position:fixed;left:0;top:0;width:100%;height:2.5px;pointer-events:none;z-index:28;transform-origin:0 50%;transform:scaleX(0);background:var(--a,var(--accent,var(--verde,#1a7f37)))}","@media (prefers-reduced-motion:no-preference){@supports (animation-timeline:scroll()){@keyframes mwg-grow{from{transform:scaleX(0)}to{transform:scaleX(1)}}.mwg-prog{animation:mwg-grow auto linear both;animation-timeline:scroll(root block)}}}","html{container-type:scroll-state}",".mwg-sentinela{position:absolute;top:0;left:0;width:0;height:0;visibility:hidden;pointer-events:none}",j("var(--surface,var(--card,#fff))","var(--ink,var(--text,#111))"),...L,".mwg-topo:focus-visible{outline:2px solid var(--a,var(--accent,#1a7f37));outline-offset:2px}","html[data-rolado='1'] .mwg-topo{visibility:visible;opacity:1;pointer-events:auto;translate:0 0}","@supports (container-type:scroll-state){@container scroll-state(scrollable:top){.mwg-topo{visibility:visible;opacity:1;pointer-events:auto;translate:0 0}}}",...J("html"),"body:has(dialog[open],.veu,.folha.on,.chat.on,.janela:not([hidden]),.jn-fundo:not([hidden]),.sair-fundo:not([hidden])) .mwg-topo{visibility:hidden!important;opacity:0!important;pointer-events:none!important}"].join(`
`),it.appendChild(pt);let et=document.createElement("div");et.className="mwg-prog",et.setAttribute("aria-hidden","true");let U=document.createElement("div");U.className="mwg-sentinela",U.setAttribute("aria-hidden","true"),lt.insertBefore(U,lt.firstChild||null),lt.insertBefore(et,U);let G=document.createElement("button");G.type="button",G.className="mwg-topo",G.setAttribute("aria-label","Ir para o come\xE7o"),G.setAttribute("title","Ir para o come\xE7o");let at=ot("svg");at.setAttribute("viewBox","0 0 24 24"),at.setAttribute("aria-hidden","true");let mt=ot("path");mt.setAttribute("d",D),at.appendChild(mt),G.appendChild(at);let v=y?Y:window,M=y?Y:document.documentElement,q=y?Y:document,H=null,w=()=>H||q.querySelector?.('h1, [role="heading"][aria-level="1"]')||(y?Y:document.querySelector?.('main, [role="main"], #view'))||null,E=f=>{f&&(f.hasAttribute?.("tabindex")||f.setAttribute("tabindex","-1"),f.focus?.({preventScroll:!0}))},W=f=>!!f&&(f.scrollHeight||0)>(f.clientHeight||0)+1&&/auto|scroll/.test(String(getComputedStyle(f).overflowY)),V=()=>y?Y:document.scrollingElement||document.documentElement,dt=()=>{if(W(H))return H.scrollHeight-(H.scrollTop||0)-H.clientHeight;let f=V(),C=y?f.scrollTop||0:window.scrollY||0;return(f.scrollHeight||0)-C-((y?f.clientHeight:window.innerHeight)||0)},At=()=>{try{return Ut(Tt())}catch{return null}},Tt=()=>{let f=window.innerHeight||0,C=window.innerWidth||0;if(!f||!C)return 0;if(y){let O=Y.getBoundingClientRect?.();return O&&O.height?Math.max(0,Math.round(f-O.bottom)):0}if(typeof getComputedStyle!="function")return 0;for(let O=document.elementFromPoint?.(Math.round(C/2),f-2);O&&O.nodeType===1&&O!==document.body&&O!==document.documentElement;O=O.parentElement){if(!/fixed|sticky/.test(String(getComputedStyle(O).position)))continue;let R=O.getBoundingClientRect();if(R.height>0&&R.height<f*.4&&R.bottom>=f-4)return Math.max(0,Math.round(f-R.top))}return 0},St=(f,C,O)=>{for(let R of(y?T:document).elementsFromPoint?.(f,C)||[])if(!(R===G||G.contains?.(R)))for(let Z=R;Z&&Z.nodeType===1&&Z!==Y&&Z!==document.body;Z=Z.parentElement){let tt=getComputedStyle(Z);if(tt.position!=="sticky"||!tt.bottom||tt.bottom==="auto")continue;let ct=Z.getBoundingClientRect();if(ct.height>0&&ct.height<O*.4)return ct.top}return null},Ut=f=>{let C=window.innerHeight||0,O=window.innerWidth||0;if(!C||!O||typeof getComputedStyle!="function")return f;let R=O>=900?24:16;for(let Z=0;Z<2;Z++){let tt=C-(f?f+12:R),ct=[2,22,42].map(Mt=>St(O-R-22,tt-Mt,C)).filter(Mt=>Mt!==null);if(!ct.length)return f;f=Math.max(f,Math.round(C-Math.min(...ct)))}return f},Zt=null,Re=()=>{let f=At();f!==null&&f!==Zt&&(Zt=f,f>0?G.style.setProperty("--mwg-baixo",f+12+"px"):G.style.removeProperty("--mwg-baixo")),lt.isConnected!==!1&&!(G.parentNode&&U.parentNode&&et.parentNode)&&(lt.insertBefore(G,lt.firstChild||null),lt.insertBefore(U,G),lt.insertBefore(et,U),Wt?.observe?.(U));let C=q.querySelector?.('[data-rolagem="fim"]'),O=C&&C.getClientRects().length?C:null;if(O!==H){H=O;let ct=O?"Ir para o fim":"Ir para o come\xE7o";G.setAttribute("aria-label",ct),G.setAttribute("title",ct),mt.setAttribute("d",O?K:D),O?M.setAttribute("data-rolagem-modo","fim"):M.removeAttribute("data-rolagem-modo")}if(!H)return M.removeAttribute("data-longe");M.setAttribute("data-longe",dt()>Q?"1":"0");let R=H.getBoundingClientRect(),Z=q.querySelector?.("[data-rolagem-pe]"),tt=Z&&Z.getClientRects().length?Z.getBoundingClientRect():null;G.style.setProperty("--mwg-fim-x",Math.round(R.left+R.width/2)+"px"),G.style.setProperty("--mwg-fim-y",(tt?Math.max(0,Math.round((window.innerHeight||0)-tt.top))+12:24)+"px")},Ot=!1,Nt=()=>{if(Ot)return;Ot=!0;let f=()=>{Ot=!1,Re()};typeof requestAnimationFrame=="function"?requestAnimationFrame(f):f()};G.addEventListener("click",()=>{let C=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth";if(H)return W(H)?H.scrollTo?.({top:H.scrollHeight,behavior:C}):v.scrollTo?.({top:V().scrollHeight||0,behavior:C}),E(H);v.scrollTo?.({top:0,behavior:C}),E(w())}),G.addEventListener("focusout",f=>{f.relatedTarget||E(w()||document.body)}),lt.insertBefore(G,U.nextSibling||null);let Wt=null;(y||!(typeof CSS<"u"&&CSS.supports?.("container-type","scroll-state")))&&typeof IntersectionObserver=="function"&&(Wt=new IntersectionObserver(f=>{for(let C of f)M?.setAttribute("data-rolado",C.isIntersecting?"0":"1")},y?{root:Y}:void 0),Wt.observe(U));let Fe=typeof MutationObserver=="function"?new MutationObserver(Nt):null;Fe?.observe(y?T:document.body,{childList:!0,subtree:!0});let ze=y?Y:window;ze.addEventListener?.("scroll",Nt,{passive:!0});let ha=y?T:document;return ha.addEventListener?.("scroll",Nt,{passive:!0,capture:!0}),window.addEventListener?.("resize",Nt),Nt(),()=>{Wt?.disconnect?.(),Fe?.disconnect?.(),ze.removeEventListener?.("scroll",Nt,{passive:!0}),ha.removeEventListener?.("scroll",Nt,{passive:!0,capture:!0}),window.removeEventListener?.("resize",Nt),M.removeAttribute?.("data-rolagem-modo"),M.removeAttribute?.("data-longe");for(let f of[pt,et,U,G])f.parentNode&&f.parentNode.removeChild(f)}}let z="script, style, input, textarea, .busca-rapida, .busca, .search-box, [data-busca-fora], nav, aside, .side, #side, .brand-head, .top-acts, #tabbar",I=T=>T.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();function X(T,y,Y="busca-rapida"){if(typeof CSS>"u"||!CSS.highlights||typeof Highlight>"u"||typeof Range>"u")return 0;CSS.highlights.delete(Y);let it=I(String(y||"")).replace(/\s+/g," ").trim();if(!it||!T||!document.createTreeWalker)return 0;let lt=document.createTreeWalker(T,4),pt=[];for(let ot=lt.nextNode();ot;ot=lt.nextNode()){let j=ot.nodeValue||"";if(j.length<it.length||!I(j).includes(it))continue;let L=ot.parentElement;if(!L||L.closest(z))continue;let J=[],et=[];for(let at=0;at<j.length;at++){let mt=I(j[at]);for(let v=0;v<mt.length;v++)J.push(mt[v]),et.push(at)}let U=J.join(""),G=U.indexOf(it);for(;G!==-1;){let at=new Range;at.setStart(ot,et[G]),at.setEnd(ot,et[G+it.length-1]+1),pt.push(at),G=U.indexOf(it,G+it.length)}}return pt.length&&CSS.highlights.set(Y,new Highlight(...pt)),pt.length}window.realcarBusca=X})();(function(){if(typeof window>"u"||window.abaNova)return;let s=/^\/(?:(?:app|hassio\/ingress)\/[^/]+|[a-z0-9]+_[a-z0-9_.-]+(?=\/|$))/,t=/^\/api\/hassio_ingress\//;function e(){let n=[];try{window.parent&&window.parent!==window&&n.push(window.parent)}catch{}try{window.top&&window.top!==window&&window.top!==window.parent&&n.push(window.top)}catch{}for(let l of n){let c;try{c=String(l.location.pathname)}catch{continue}if(t.test(c))return null;let p=s.exec(c);if(p)return l.location.origin+p[0]}return null}function a(n){let l=e();if(!l)return null;let c=String(n||"").trim();return!c||c==="/"?l:l+(c[0]==="/"?c:"/"+c)}function o(n){let l=n.composedPath?n.composedPath():[];for(let c of l)if(c&&c.nodeType===1&&c.hasAttribute("data-caminho"))return c;return null}function i(n){let l=a(n.getAttribute("data-caminho"));return l?(window.open(l,"_blank","noopener"),!0):!1}function r(n){n=n||document,!n.__abaNova&&(n.__abaNova=!0,n.addEventListener("mousedown",l=>{l.button===1&&o(l)&&e()&&l.preventDefault()},!0),n.addEventListener("auxclick",l=>{if(l.button!==1)return;let c=o(l);c&&i(c)&&(l.preventDefault(),l.stopPropagation())},!0),n.addEventListener("click",l=>{if(l.button!==0||!(l.ctrlKey||l.metaKey))return;let c=o(l);c&&i(c)&&(l.preventDefault(),l.stopImmediatePropagation())},!0))}window.abaNova={ligar:r,endereco:a}})();(function(){if(typeof window>"u"||window.dobrarTudo)return;let s=$=>`<svg class="dt-ic" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${$}</svg>`,t=s('<path d="m7 20 5-5 5 5"/><path d="m7 4 5 5 5-5"/>'),e=s('<path d="m7 15 5 5 5-5"/><path d="m7 9 5-5 5 5"/>'),a=$=>$.getClientRects().length>0,o=$=>$.getAttribute("aria-expanded")!=="false",i=$=>$.getRootNode();function r($,P){for(let B=$.parentElement;B;B=B.parentElement){if(B.matches(P))return B;let S=B.querySelector(":scope > "+P);if(S)return S}return null}function n($,P=i($),B=null){let S=$.getAttribute("data-escopo"),F=S&&S[0]==="^"?B||r($,S.slice(1)):S&&P.querySelector&&P.querySelector(S)||P;return!F||!F.querySelectorAll?[]:[...F.querySelectorAll($.getAttribute("data-cabecas")||"[aria-expanded]")].filter(N=>N!==$&&N.hasAttribute("aria-expanded")&&a(N))}function l($,P){return P.cabeca?$.querySelector(P.cabeca):!P.topo||!$.parentElement?null:[...$.parentElement.children].find(B=>B!==$&&B.matches(P.topo))||null}function c($){let P=document.createElement("button");return P.type="button",P.className="dobrar-tudo",P.tabIndex=-1,P.hidden=!0,P.setAttribute("data-cabecas",$.cabecas),P.setAttribute("data-escopo","^"+$.janela),P}function p($){for(let P of h.get($)||[])for(let B of $.querySelectorAll(P.janela)){if(B.hasAttribute("data-sem-dobrar"))continue;let S=B.querySelector(".dobrar-linha > .dobrar-tudo");if(S&&!S.parentElement.classList.contains("dt-janela"))continue;let F=l(B,P);if(F){S&&S.parentElement.remove();for(let Q of B.querySelectorAll(".dobrar-tudo.dt-cab"))Q.parentElement!==F&&Q.remove();if(F.querySelector(":scope > .dobrar-tudo"))continue;let D=c(P);D.classList.add("dt-cab");let K=F.children[F.children.length-1];K&&K.tagName==="BUTTON"?F.insertBefore(D,K):F.appendChild(D);continue}if(S){if(S.parentElement.parentElement===B)continue;S.parentElement.remove()}let N=document.createElement("div");N.className="dobrar-linha dt-janela",N.appendChild(c(P)),B.prepend(N)}}let h=new WeakMap;function u($){if(!(!$||!$.querySelectorAll)){p($);for(let P of $.querySelectorAll(".dobrar-tudo")){let B=n(P,$),S=B.some(o),F=S?"Fechar tudo":"Abrir tudo",N=B.length<(Number(P.getAttribute("data-min"))||1);P.hidden!==N&&(P.hidden=N),P.getAttribute("tabindex")!=="-1"&&P.setAttribute("tabindex","-1"),P.getAttribute("data-estado")!==(S?"fechar":"abrir")&&(P.setAttribute("data-estado",S?"fechar":"abrir"),P.innerHTML=`${S?t:e}<span class="dt-l">${F}</span>`),P.title!==F&&(P.title=F),(P.classList.contains("dt-cab")||P.classList.contains("dt-rot"))&&P.getAttribute("aria-label")!==F&&P.setAttribute("aria-label",F)}}}async function b($,P){let B=i($),S=$.getAttribute("data-escopo")||"",F=S[0]==="^"?S.slice(1):"",N=F?[...B.querySelectorAll(F)].indexOf(r($,F)):-1,D=()=>F?$.isConnected?r($,F):B.querySelectorAll(F)[N]||null:null,K=P==="fechar"||P==="abrir"?P==="fechar":n($,B).some(o),Q=$.hasAttribute("data-todas");Q&&await x(B,!0);let k=new Set;for(let z=0;z<400;z++){let I=D();if(F&&!I)break;let X=n($,B,I).find(T=>o(T)===K&&!k.has(T));if(!X)break;k.add(X),X.click()}Q&&await x(B,!1),u(B),setTimeout(()=>u(B),80)}async function x($,P){let B=new CustomEvent("dobrartudo-todas",{detail:{liga:P,espera:null}});$.dispatchEvent(B),B.detail.espera&&await B.detail.espera}let _=new WeakSet;function A($,P={}){if(!$)return;if(P.janelas&&h.set($,[...h.get($)||[],...P.janelas]),_.has($))return u($);_.add($);let B=!1,S=()=>{B||(B=!0,requestAnimationFrame(()=>{B=!1,u($)}))};new MutationObserver(S).observe($,{subtree:!0,childList:!0,attributes:!0,attributeFilter:["aria-expanded","hidden"]}),$.addEventListener("click",F=>{let N=F.target&&F.target.closest&&F.target.closest(".dobrar-tudo");N&&(F.preventDefault(),b(N))}),$.addEventListener("beforematch",F=>{let N=F.target&&F.target.closest&&F.target.closest(".fechada")?.querySelector('[aria-expanded="false"]');N&&N.click()}),S()}window.dobrarTudo={observar:A,rotular:u,alternar:b}})();(()=>{if(window.semPular)return;let s=1e3,t=null,e=null,a=!1,o=0,i=A=>A===document.scrollingElement||A===document.documentElement||A===document.body;function r(A){for(let $=A;$&&($=$.parentElement||$.parentNode&&$.parentNode.host||null,!(!$||i($)));){let P=getComputedStyle($).overflowY;if((P==="auto"||P==="scroll")&&$.scrollHeight>$.clientHeight)return $}return document.scrollingElement||document.documentElement}let n=A=>i(A)?window:A,l=()=>!!t&&t.el.isConnected&&performance.now()<=t.ate;function c(A,$){if(e&&e.p!==A&&p(),!e){let P=i(A)?document.body:A;e={p:A,c:P,alvo:n(A),base:parseFloat(getComputedStyle(P).paddingBottom)||0,px:0},e.alvo.addEventListener("scroll",x,{passive:!0})}e.px=Math.max(0,Math.round($)),e.px?e.c.style.paddingBottom=`${e.base+e.px}px`:p()}function p(){e&&(e.c.style.removeProperty("padding-bottom"),t&&t.alvo===e.alvo||e.alvo.removeEventListener("scroll",x),e=null)}function h(){if(!e||l())return;let A=e.p,$=Math.floor(A.scrollHeight-A.clientHeight-A.scrollTop);$>0&&c(A,e.px-$)}function u(){t&&(t.alvo!==(e&&e.alvo)&&t.alvo.removeEventListener("scroll",x),t=null,clearTimeout(o),h())}function b(){if(!t)return;if(!l())return u();let A=Math.round(t.el.getBoundingClientRect().top-t.y0);if(Math.abs(A)<2)return;let $=t.p,P=$.scrollTop+A-($.scrollHeight-$.clientHeight);P>0&&c($,(e&&e.p===$?e.px:0)+P),$.scrollTop+=A}function x(){b(),h()}function _(A){if(!A||!A.getBoundingClientRect||a)return;a=!0,queueMicrotask(()=>a=!1),t&&u();let $=r(A);t={el:A,y0:A.getBoundingClientRect().top,ate:performance.now()+s,p:$,alvo:n($)},t.alvo.addEventListener("scroll",x,{passive:!0}),clearTimeout(o),o=setTimeout(u,s+50),requestAnimationFrame(()=>{b(),requestAnimationFrame(b)})}for(let A of["wheel","touchmove","pointerdown"])window.addEventListener(A,()=>t&&u(),{capture:!0,passive:!0});window.semPular={segurar:_,acertar:b,solta:u,_estado:()=>({s:t,folga:e})}})();(function(){"use strict";if(typeof window>"u"||window.semCorte)return;var s=".seg > button, .btn, .chip, .pick, .pk, .escolha",t=.8,e=.05,a=12,o=["sc-sem-ic","sc-quebra","sc-parte"],i="(min-width: 1000px)",r=8,n=6,l=.9,c=".btn, .ghost, .ic-btn",p=`.sc-linha { grid-template-columns: repeat(var(--sc-n), minmax(0, 1fr)) !important; }
.sc-duas { display: grid !important; grid-template-columns: repeat(2, minmax(0, 1fr)) !important; height: auto !important; }
.sc-duas > * { grid-column: auto !important; min-height: var(--sc-h, 0) !important; }
.sc-duas > :last-child:nth-child(odd) { grid-column: 1 / -1 !important; }
.sc-so { grid-column: 1 / -1 !important; }
.sc-sem-ic > svg, .sc-sem-ic > .ic, .sc-sem-ic > span > svg { display: none !important; }
.sc-quebra { white-space: normal !important; height: auto !important; text-overflow: clip !important; line-height: 1.15 !important; transition: none !important; }
.sc-quebra * { white-space: normal !important; text-overflow: clip !important; transition: none !important; }
.sc-quebra :not(svg, svg *, img):not(:has(img, svg)) { overflow: visible !important; }
.sc-parte, .sc-parte * { overflow-wrap: anywhere !important; word-break: break-word !important; }
.sc-mede::before { display: none !important; }
`,h=new WeakMap,u=new WeakSet,b=new WeakMap;function x(v){return!!(v.textContent||"").trim()}function _(v){if(!v.ownerDocument||!v.ownerDocument.createRange)return!1;var M=getComputedStyle(v);if(M.textOverflow!=="ellipsis"||M.overflowX==="visible"||M.whiteSpace==="normal"||/flex|grid/.test(String(M.display)))return!1;var q=v.ownerDocument.createRange();if(q.selectNodeContents(v),!q.getBoundingClientRect)return!1;var H=["paddingLeft","paddingRight","borderLeftWidth","borderRightWidth"].reduce(function(w,E){return w+(parseFloat(M[E])||0)},0);return q.getBoundingClientRect().width>v.getBoundingClientRect().width-H+.05}function A(v){function M(){return v.scrollWidth>v.clientWidth+1||v.scrollHeight>v.clientHeight+2}if(!M())return!1;if(getComputedStyle(v,"::before").position!=="absolute")return!0;v.classList.add("sc-mede");var q=M();return v.classList.remove("sc-mede"),q}function $(v){if(!v.getClientRects().length)return!1;if(A(v)||_(v))return!0;var M=b.get(v);if(M&&M.alto&&v.classList.contains("sc-quebra")&&v.offsetHeight>M.alto+1)return!0;for(var q=v.querySelectorAll("*"),H=0;H<q.length;H++){var M=q[H];if(!(M.closest("svg")||M.closest("[data-sc-fora]"))){var w=M.clientWidth;if(w&&(M.scrollWidth>w+1||_(M)))return!0}}return!1}function P(v){return!v||v==="transparent"||/^rgba\(.*,\s*0\)$/.test(v)||/\/\s*0\)$/.test(v)}function B(v){return parseFloat(v.borderLeftWidth)>0&&v.borderLeftStyle!=="none"&&!P(v.borderLeftColor)?!0:!P(v.backgroundColor)||!!v.backgroundImage&&v.backgroundImage!=="none"}function S(v){var M=v.ownerDocument.createRange(),q=1/0,H=-1/0;function w(W){for(var V=0;V<W.length;V++)W[V].width>0&&(q=Math.min(q,W[V].left),H=Math.max(H,W[V].right))}function E(W){for(var V=W.firstChild;V;V=V.nextSibling)if(V.nodeType===3){if(!String(V.nodeValue||"").trim()||!M.getClientRects)continue;M.selectNodeContents(V),w(M.getClientRects())}else if(V.nodeType===1){var dt=getComputedStyle(V);if(dt.display==="none"||dt.visibility==="hidden"||/absolute|fixed/.test(String(dt.position)))continue;!V.firstChild||String(V.localName).toLowerCase()==="svg"?w([V.getBoundingClientRect()]):E(V)}}return E(v),H>q?[q,H]:null}function F(v){if(!v.getClientRects().length||!v.ownerDocument||!v.ownerDocument.createRange)return!1;var M=getComputedStyle(v);if(!B(M))return!1;var q=S(v);if(!q)return!1;var H=v.getBoundingClientRect(),w=Math.min(n,(parseFloat(M.paddingLeft)||0)+(parseFloat(M.borderLeftWidth)||0)),E=Math.min(n,(parseFloat(M.paddingRight)||0)+(parseFloat(M.borderRightWidth)||0));return q[0]-H.left<w-.5||H.right-q[1]<E-.5}function N(v,M){M.antes||(M.antes=["font-size","min-height"].map(function(q){return[q,v.style.getPropertyValue(q),v.style.getPropertyPriority(q)]}))}function D(v){var M=b.get(v);M&&(o.forEach(function(q){v.classList.contains(q)&&v.classList.remove(q)}),M.antes&&M.antes.forEach(function(q){q[1]?v.style.setProperty(q[0],q[1],q[2]):v.style.removeProperty(q[0])}),b.delete(v))}function K(v,M,q,H){var w=b.get(v);if(w||(w={n:0,k:1,letra:0,antes:null},b.set(v,w)),M>=1&&!v.classList.contains("sc-quebra")){N(v,w);var E=H||v.offsetHeight;E&&(v.style.setProperty("min-height",E+"px","important"),w.alto=E),v.classList.add("sc-quebra")}M>=2&&w.k!==q&&(N(v,w),w.letra||(w.letra=parseFloat(getComputedStyle(v).fontSize)||0),w.letra&&v.style.setProperty("font-size",(w.letra*q).toFixed(2)+"px","important"),w.k=q),M>=3&&!v.classList.contains("sc-sem-ic")&&v.classList.add("sc-sem-ic"),M>=4&&!v.classList.contains("sc-parte")&&v.classList.add("sc-parte"),M>w.n&&(w.n=M)}function Q(v,M,q){var H=v.map(function(w){return M>=1&&!w.classList.contains("sc-quebra")?w.offsetHeight:0});v.forEach(function(w,E){K(w,M,q,H[E])})}function k(v){return v.some($)}function z(v){return v.some(F)}function I(){return typeof window.matchMedia=="function"&&window.matchMedia(i).matches}function X(v){v.classList.remove("sc-linha"),v.style.removeProperty("--sc-n")}function T(v){return Math.max.apply(null,v.map(function(M){return M.offsetHeight}))}function y(v,M){if(!I()||M.length<2||M.length>r||!v.classList||v.hasAttribute("data-sc-grade"))return!1;var q=Array.prototype.filter.call(v.children,function(w){return w.getClientRects().length});if(q.length!==M.length||q.some(function(w){return M.indexOf(w)<0}))return!1;var H=getComputedStyle(v).display;return H==="grid"||H==="inline-grid"}function Y(v,M){var q=v.classList&&v.classList.contains("sc-linha");if(!y(v,M))return q&&X(v),!1;if(q)return v.style.setProperty("--sc-n",String(M.length)),!k(M)&&!z(M)?!0:(X(v),!1);var H={};if(M.forEach(function(E){H[Math.round(E.getBoundingClientRect().top)]=1}),Object.keys(H).length<2)return!1;var w=T(M);return v.style.setProperty("--sc-n",String(M.length)),v.classList.add("sc-linha"),!k(M)&&!z(M)&&T(M)<=w+1?!0:(X(v),!1)}function it(v){if(!v.getClientRects().length||!v.ownerDocument||!v.ownerDocument.createRange)return!1;var M=v.ownerDocument.createRange();M.selectNodeContents(v);var q=M.getBoundingClientRect().width;return q>0&&q+2*n>v.getBoundingClientRect().width+.5}function lt(v){v.classList.remove("sc-duas"),v.style.removeProperty("--sc-h")}function pt(v,M){if(M.length<4||!v.classList||v.classList.contains("sc-linha")||v.hasAttribute("data-sc-grade"))return!1;var q=v.getAttribute("role")||"";if(q==="tablist")return!1;var H=getComputedStyle(v).display;if(!(H==="grid"||H==="inline-grid"||(H==="flex"||H==="inline-flex")&&(q==="radiogroup"||q==="group")))return!1;var w=Array.prototype.filter.call(v.children,function(V){return V.getClientRects().length});if(w.length!==M.length||w.some(function(V){return M.indexOf(V)<0}))return!1;var E=Math.round(M[0].getBoundingClientRect().top),W=0;return M.forEach(function(V){Math.abs(Math.round(V.getBoundingClientRect().top)-E)<=1&&W++}),W>=3}function ot(v,M){if(v.classList&&v.classList.contains("sc-duas"))return!0;var q=window.innerWidth<=600;if(!pt(v,M)||!M.some(function(w){return $(w)||q&&it(w)}))return!1;var H=Math.round(M[0].getBoundingClientRect().height);return H>=30&&v.style.setProperty("--sc-h",H+"px"),v.classList.add("sc-duas"),!0}var j=new WeakMap;function L(v,M){var q=M.filter(function(V){return V.getClientRects().length}),H=q[q.length-1];if(!(H&&j.get(v)===q.length&&H.classList.contains("sc-so"))&&(M.forEach(function(V){V.classList.contains("sc-so")&&V.classList.remove("sc-so")}),!(q.length<3||!v.classList||v.hasAttribute("data-sc-grade")||v.getAttribute("role")==="tablist")&&!(v.classList.contains("sc-linha")||v.classList.contains("sc-duas")||M.some(function(V){return V.matches(c)})))){var w=getComputedStyle(v).display;if(!(w!=="grid"&&w!=="inline-grid")&&!Array.prototype.some.call(v.children,function(V){return V.getClientRects().length&&q.indexOf(V)<0})){var E=q.map(function(V){return Math.round(V.getBoundingClientRect().top)}),W=E[E.length-1];Math.abs(E[1]-E[0])>1||Math.abs(E[E.length-2]-W)<=1||(H.classList.add("sc-so"),j.set(v,q.length))}}}function J(v){var M=Math.min.apply(null,v.map(function(q){var H=b.get(q);return H&&H.letra||parseFloat(getComputedStyle(q).fontSize)||1/0}));return Math.min(1,Math.max(t,a/M))}function et(v,M,q){var H=J(v);for(Q(v,M,q);M<4&&(k(v)||q-e>=Math.max(l,H)-1e-9&&z(v));){var w=M<3?H:t;M===1?(M=2,q===1&&(q=Math.max(1-e,w))):q>w+1e-9?q=Math.max(Math.round((q-e)*100)/100,w):M===2?(M=3,q=1):M=4,Q(v,M,q)}}function U(v){var M=h.get(v);return M||(M={botoes:s,pedido:!1,tudo:!0,mo:null,folha:null,tag:null,largura:-1},h.set(v,M)),M}function G(v,M){if(v.nodeType!==9&&"adoptedStyleSheets"in v&&typeof CSSStyleSheet=="function"){if(M.folha&&v.adoptedStyleSheets.indexOf(M.folha)>=0)return;try{var q=M.folha||new CSSStyleSheet;M.folha||q.replaceSync(p),M.folha=q,v.adoptedStyleSheets=v.adoptedStyleSheets.concat([q]);return}catch{M.folha=null}}var H=v.nodeType===9?v.head||v.documentElement:v;if(!(M.tag&&M.tag.parentNode===H)){var w=v.nodeType===9?v:v.ownerDocument||document;M.tag=w.createElement("style"),M.tag.setAttribute("data-semcorte",""),M.tag.textContent=p,H.appendChild(M.tag)}}function at(v,M){M===void 0&&(M=!0);var q=U(v);G(v,q),M&&(Array.prototype.forEach.call(v.querySelectorAll(".sc-linha"),X),Array.prototype.forEach.call(v.querySelectorAll(".sc-duas"),lt),Array.prototype.forEach.call(v.querySelectorAll(".sc-so"),function(E){E.classList.remove("sc-so")}));var H=new Map;Array.prototype.forEach.call(v.querySelectorAll(q.botoes),function(E){if(E.closest("[data-sc-fora]")||!x(E))return D(E);M&&D(E);var W=E.parentNode;H.has(W)||H.set(W,[]),H.get(W).push(E)});var w=0;return H.forEach(function(E,W){var V=0,dt=1;if(E.forEach(function(Tt){var St=b.get(Tt);St&&St.n>V&&(V=St.n),St&&St.k<dt&&(dt=St.k)}),!(!V&&Y(W,E))){var At=!V&&ot(W,E);if(L(W,E),V)et(E,V,dt);else if(k(E)||!At&&z(E))et(E,1,1);else{At&&w++;return}w++}}),q.mo&&q.mo.takeRecords(),w}function mt(v,M){if(!v||u.has(v))return;var q=U(v);M&&M.botoes&&(q.botoes=M.botoes),u.add(v);var H=window.requestAnimationFrame?function(V){window.requestAnimationFrame(V)}:function(V){setTimeout(V,16)};function w(V){V&&(q.tudo=!0),!q.pedido&&(q.pedido=!0,H(function(){var dt=q.tudo;q.pedido=!1,q.tudo=!1;try{at(v,dt)}catch{q.tudo=!0}}))}typeof MutationObserver=="function"&&(q.mo=new MutationObserver(function(){w(!1)}),q.mo.observe(v,{subtree:!0,childList:!0,characterData:!0,attributes:!0,attributeFilter:["class","hidden","open","aria-pressed","aria-expanded"]}));var E=v.host||v.documentElement;typeof ResizeObserver=="function"&&E&&new ResizeObserver(function(V){var dt=Math.round(V[0].contentRect.width);dt!==q.largura&&(q.largura=dt,w(!0))}).observe(E);var W=v.nodeType===9?v:v.ownerDocument;W&&W.fonts&&W.fonts.ready&&W.fonts.ready.then(function(){w(!0)},function(){}),w(!0)}window.semCorte={observar:mt,conferir:at,corta:$,encosta:F,SELETOR:s}})();var Pl=typeof HTMLElement>"u"?class{}:HTMLElement,Fo=class extends Pl{set html(t){let e=String(t??"");this.shadowRoot||this.attachShadow({mode:"open"}),this._html!==e&&(this._html=e,this.shadowRoot.innerHTML=e)}get html(){return this._html||""}};typeof customElements<"u"&&!customElements.get("rel-corpo")&&customElements.define("rel-corpo",Fo);function ki(s){let t=s&&s.currentTarget;if(!t||!t.href)return!1;try{let e=window.top.document,a=e.createElement("a");return a.href=t.href,a.download=t.getAttribute("download")||"",a.target="_blank",a.style.display="none",e.body.appendChild(a),a.dispatchEvent(new MouseEvent("click")),e.body.removeChild(a),s.preventDefault(),!0}catch{return!1}}function $i(s){let t=/<main\b[^>]*>/.exec(String(s||"")),e=(a,o)=>{let i=t&&new RegExp(`\\sdata-${a}="([^"]*)"`).exec(t[0]);if(!i)return o;let r=i[1].replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&amp;/g,"&");try{return JSON.parse(r)}catch{return o}};return{escolhas:e("escolhas",null),faltam:e("faltam",[])}}function Ai(s){let e={};try{let a=document.createElement("canvas");a.width=a.height=48;let o=a.getContext("2d",{willReadFrequently:!0});for(let i of s||[]){o.clearRect(0,0,48,48),o.font='38px "Noto Color Emoji","Apple Color Emoji","Segoe UI Emoji","Twemoji Mozilla",sans-serif',o.textAlign="center",o.textBaseline="middle",o.fillStyle="#141a22",o.fillText(i,48/2,48/2+2);let r=o.getImageData(0,0,48,48).data,n=!1;for(let c=3;c<r.length;c+=4)if(r[c]>8){n=!0;break}if(!n)continue;let l="";for(let c=0;c<r.length;c++)l+=String.fromCharCode(r[c]);e[i]=btoa(l)}}catch{return{}}return e}var Jt=[{id:"manha",label:"Manh\xE3",icon:"sunrise"},{id:"tarde",label:"Tarde",icon:"sun"},{id:"noite",label:"Noite",icon:"moon"}],Rl={manha:"05:00",tarde:"12:00",noite:"18:00"},Mi=["pautado","quadriculado","pontilhado","liso"],we=s=>String(s).padStart(2,"0"),Ci=/^([01]?\d|2[0-3]):([0-5]\d)$/;var Lt=s=>{let t=Ci.exec(s||"");return t?`${we(Number(t[1]))}:${t[2]}`:null},_e=s=>{let t=Ci.exec(s||"");return t?Number(t[1])*60+Number(t[2]):null},fe=s=>`${we(Math.floor(s/60))}:${we(s%60)}`,Io=[0,60,120,180,240,360,480],Fl=s=>Number.isInteger(s)&&s>=5&&s<=1440&&s%5===0,zo=s=>s&&Fl(s.dur)?s.dur:0,Ma=s=>s<60?`${s} min`:s%60?`${Math.floor(s/60)} h ${we(s%60)}`:`${s/60} h`,zl=s=>s.some(t=>!t.dur)?0:Math.max(...s.map(t=>t.dur)),Je=s=>s.getHours()*60+s.getMinutes();function Ht(s){return{...Rl,...s&&s.periods||{}}}var Ye=s=>String(s||"").normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().replace(/\s+/g," ").trim(),Et=(s,t)=>Ye(s)===Ye(t),Ke=s=>{let t=typeof s=="string"?s.replace(/\s+/g," ").trim().slice(0,80):"";return Ye(t)==="todos"?"":t},No=(s,t="")=>!!s&&!s.archived&&(!t||!s.owner||Et(s.owner,t));function ye(s,t){let e=Jt.map(o=>({id:o.id,min:_e(t[o.id])})).filter(o=>o.min!=null);e.sort((o,i)=>o.min-i.min);let a=e[e.length-1];for(let o of e)o.min<=s&&(a=o);return a?a.id:"manha"}var Si={page:0,time:1,period:2};function Ca(s,{person:t=""}={}){let e=Ht(s),a=s&&s.app&&s.app.owners_off===!0?"":t,o=(s&&s.blocks||[]).filter(l=>No(l,a)),i=new Map(o.map((l,c)=>[l.id,l.order!=null?l.order:c])),r=[];for(let l of o){for(let c of l.periods||[]){let p=_e(e[c]);p!=null&&r.push({min:p,block:l.id,page:null,kind:"period",period:c,dur:zo(l)})}for(let c of l.times||[]){let p=_e(c);p!=null&&r.push({min:p,block:l.id,page:null,kind:"time",dur:zo(l)})}}for(let l of s&&s.pages||[])if(i.has(l.block))for(let c of l.times||[]){let p=_e(c);p!=null&&r.push({min:p,block:l.block,page:l.id,kind:"page",dur:zo(l)})}r.sort((l,c)=>l.min-c.min||Si[l.kind]-Si[c.kind]||i.get(l.block)-i.get(c.block));let n=new Set;return r.filter(l=>{let c=`${l.min}|${l.block}|${l.page||""}`;return n.has(c)?!1:(n.add(c),!0)})}function Xe(s,t){if(!s.length)return null;let e=null;for(let r of s)r.min<=t&&(e=r.min);e==null&&(e=s[s.length-1].min);let a=(t-e+1440)%1440,o=s.filter(r=>r.min===e&&(!r.dur||a<r.dur));if(!o.length)return null;let i=zl(o);return{min:e,entries:o,main:o[0],end:i?(e+i)%1440:null}}function Ei(s,t){let e=Xe(s,t);return e?e.entries.length:0}function qi(s,t){if(!s.length)return null;let e=[...new Set(s.map(r=>r.min))],a=e.find(r=>r>t),o=a??e[0];if(e.length===1&&Xe(s,t))return null;let i=s.filter(r=>r.min===o);return{min:o,entries:i,main:i[0],tomorrow:a==null}}function Lo(s){let t=[];for(let e of s){let a=t[t.length-1];a&&a.min===e.min?a.entries.push(e):t.push({min:e.min,entries:[e],main:e})}return t}function jo(s,t,e=3){let a=Lo(s);if(!a.length)return[];let o=Xe(s,t),i=o?a.findIndex(n=>n.min===o.min):a.findIndex(n=>n.min>t);i<0&&(i=0);let r=[];for(let n=0;n<Math.min(e,a.length);n++){let l=a[(i+n)%a.length];r.push(n===0&&o?{...l,entries:o.entries,main:o.main,now:!0,yesterday:l.min>t,tomorrow:!1,end:o.end}:{...l,now:!1,yesterday:!1,tomorrow:l.min<=t})}return r}function Ti(s,t=new Date,e=!0){let a=Je(t),o=new Date(t.getFullYear(),t.getMonth(),t.getDate());return e&&s>a&&o.setDate(o.getDate()-1),!e&&s<=a&&o.setDate(o.getDate()+1),`${o.getFullYear()}-${we(o.getMonth()+1)}-${we(o.getDate())}T${fe(s)}`}var ge=["vermelho","laranja","verde","azul","lilas"];var qa=ge.join("|"),Bo=()=>new RegExp(`\\*\\*(?=\\S)([^\\n]*?\\S)\\*\\*|\\+\\+(?=\\S)([^\\n]*?\\S)\\+\\+|\\{(${qa}):([^{}\\n]+)\\}`,"g"),Di={negrito:"**",maior:"++"},Ta=s=>s.replace(/[*+]/g,"\\$&"),Ze=s=>Bo().test(String(s||""));function $e(s,t=0,e={}){let a=String(s||""),o=[],i=Bo(),r=0,n,l=(c,p)=>{p>c&&o.push({text:a.slice(c,p),start:t+c,bold:!!e.bold,big:!!e.big,color:e.color||""})};for(;n=i.exec(a);)l(r,n.index),n[1]!=null?o.push(...$e(n[1],t+n.index+2,{...e,bold:!0})):n[2]!=null?o.push(...$e(n[2],t+n.index+2,{...e,big:!0})):o.push(...$e(n[4],t+n.index+n[3].length+2,{...e,color:n[3]})),r=n.index+n[0].length;return l(r,a.length),o}function Ge(s,t={}){let e=String(s||""),a=[],o=Bo(),i=0,r,n=(l,c,p)=>l&&a.push({text:l,mark:c,bold:!!p.bold,big:!!p.big,color:p.color||""});for(;r=o.exec(e);){if(n(e.slice(i,r.index),!1,t),r[1]!=null||r[2]!=null){let l=r[1]!=null?"**":"++",c={...t,[r[1]!=null?"bold":"big"]:!0};n(l,!0,c),a.push(...Ge(r[1]!=null?r[1]:r[2],c)),n(l,!0,c)}else{let l={...t,color:r[3]};n(`{${r[3]}:`,!0,l),a.push(...Ge(r[4],l)),n("}",!0,l)}i=r.index+r[0].length}return n(e.slice(i),!1,t),a}function Pi(s,t,e=t){let a=new Set,o=[],i=0;return Ge(s).forEach((r,n)=>{let l=i;if(i+=r.text.length,!r.mark)return;let c=o[o.length-1];if(!c||r.text!=="}"&&r.text!==c.text)return void o.push({i:n,de:l,text:r.text});o.pop(),c.de<=e&&i>=t&&a.add(c.i).add(n)}),a}var Ri=s=>$e(s).map(t=>t.text).join("");function Oi(s,t,e,a){let i=s.slice(t,e).split(`
`).map(r=>{let n=/^(\s*)([\s\S]*?)(\s*)$/.exec(r);return n[2]?n[1]+a(n[2])+n[3]:r}).join(`
`);return{text:s.slice(0,t)+i+s.slice(e),s:t,e:t+i.length}}function ke(s,t,e,a){s=String(s||""),t=Math.max(0,Math.min(t,s.length)),e=Math.max(t,Math.min(e,s.length));let o=s.slice(t,e),i=ge.includes(a)?a:"",r=Di[a];if(r)return s.slice(t-2,t)===r&&s.slice(e,e+2)===r?{text:s.slice(0,t-2)+o+s.slice(e+2),s:t-2,e:e-2}:new RegExp(`^${Ta(r)}[\\s\\S]+${Ta(r)}$`).test(o)?{text:s.slice(0,t)+o.slice(2,-2)+s.slice(e),s:t,e:e-4}:t===e?{text:`${s.slice(0,t)}${r}${r}${s.slice(e)}`,s:t+2,e:t+2}:Oi(s,t,e,h=>`${r}${h}${r}`);if(!i&&a!=="sem-cor")return{text:s,s:t,e};let n=/\{([a-z]+):$/.exec(s.slice(Math.max(0,t-12),t));if(n&&ge.includes(n[1])&&s[e]==="}"){let h=t-n[0].length;if(!i||i===n[1])return{text:s.slice(0,h)+o+s.slice(e+1),s:h,e:h+o.length};let u=`{${i}:`;return{text:s.slice(0,h)+u+o+s.slice(e),s:h+u.length,e:h+u.length+o.length}}let l=new RegExp(`^\\{(${qa}):([^{}\\n]+)\\}$`).exec(o);if(l){if(!i||i===l[1])return{text:s.slice(0,t)+l[2]+s.slice(e),s:t,e:t+l[2].length};let h=`{${i}:${l[2]}}`;return{text:s.slice(0,t)+h+s.slice(e),s:t,e:t+h.length}}let c=o.replace(new RegExp(`\\{(?:${qa}):([^{}\\n]+)\\}`,"g"),"$1");if(!i)return{text:s.slice(0,t)+c+s.slice(e),s:t,e:t+c.length};if(t===e){let h=`{${i}:`;return{text:`${s.slice(0,t)}${h}}${s.slice(e)}`,s:t+h.length,e:t+h.length}}let p=s.slice(0,t)+c+s.slice(e);return Oi(p,t,t+c.length,h=>`{${i}:${h.replace(/[{}]/g,"")}}`)}var Ea=/[\p{L}\p{M}\p{N}_]/u;function Fi(s,t,e){s=String(s||""),t=Math.max(0,Math.min(t,s.length));let a=ge.includes(e)?e:"",o=Di[e];if(!o&&!a&&e!=="sem-cor")return{text:s,s:t,e:t};let i=o?new RegExp(`${Ta(o)}(?=\\S)([^\\n]*?\\S)${Ta(o)}`,"g"):new RegExp(`\\{(${qa}):([^{}\\n]+)\\}`,"g"),r;for(;r=i.exec(s);){let u=r.index,b=u+r[0].length;if(t<u||t>b||t===u&&u>0&&Ea.test(s[u-1])||t===b&&b<s.length&&Ea.test(s[b]))continue;let x=o?2:r[1].length+2,_=o?r[1]:r[2],A=B=>Math.max(u,Math.min(u+_.length,B-x));if(o||!a||a===r[1])return{text:s.slice(0,u)+_+s.slice(b),s:A(t),e:A(t)};let $=`{${a}:${_}}`,P=t+(a.length-r[1].length);return{text:s.slice(0,u)+$+s.slice(b),s:Math.max(u,P),e:Math.max(u,P)}}if(!a&&e==="sem-cor")return{text:s,s:t,e:t};if(e==="maior"){let u=s.lastIndexOf(`
`,t-1)+1,b=s.indexOf(`
`,t)<0?s.length:s.indexOf(`
`,t),x=s.slice(u,b);if(!x.trim())return ke(s,t,t,e);let _=x.length-x.trimStart().length,A=ke(s,u+_,u+x.trimEnd().length,e),$=t<u+_?t:t+2;return{text:A.text,s:$,e:$}}let n=t,l=t;for(;n>0&&Ea.test(s[n-1]);)n--;for(;l<s.length&&Ea.test(s[l]);)l++;if(n===l)return ke(s,t,t,e);let c=ke(s,n,l,e),p=c.text.indexOf(s.slice(n,l),n)-n,h=t+Math.max(0,p);return{text:c.text,s:h,e:h}}var zi=120,Il=/[.,;:!?…'"»”’*]$/,Oa=/\[([^[\]\n]{1,200})\]\((https?:\/\/[^\s()<>]+(?:\([^\s()<>]*\)[^\s()<>]*)*)\)|((?:https?:\/\/|www\.)[^\s<>"]+)/gi,Da=(s,t)=>s.split(t).length-1;function Qe(s){let t;try{t=new URL(s)}catch{return null}if(t.protocol!=="http:"&&t.protocol!=="https:")return null;let e=t.hostname;return!e||!e.includes(".")&&e!=="localhost"||e.split(".").some(a=>!a||/^-|-$/.test(a))?null:t.href}function Nl(s){let t=s;for(;;){let e=t.slice(-1);if(Il.test(t))t=t.slice(0,-1);else if(e===")"&&Da(t,"(")<Da(t,")"))t=t.slice(0,-1);else if(e==="]"&&Da(t,"[")<Da(t,"]"))t=t.slice(0,-1);else break}return t}var Ll=s=>{try{return decodeURIComponent(s)}catch{return s}},Ae=(s,t)=>s.length>t?`${s.slice(0,t-1).trimEnd()}\u2026`:s;function jl(s){try{return new URL(s).hostname.replace(/^www\./,"")}catch{return""}}function Bl(s){let t;try{t=new URL(s)}catch{return Ae(String(s||""),32)}let e=t.host.replace(/^www\./,""),a=["q","query","search_query","p","k"].map(r=>t.searchParams.get(r)).find(r=>r&&r.trim());if(a)return Ae(`${e} \xB7 ${a.trim().replace(/\s+/g," ")}`,40);let o=t.pathname.split("/").filter(Boolean).map(Ll);if(!o.length)return Ae(e+(t.search||t.hash?"/\u2026":""),36);let i=o.length>1?`${e}/\u2026/${o[o.length-1]}`:`${e}/${o[0]}`;return Ae(i+(i.length<36&&(t.search||t.hash)?"\u2026":""),36)}function Pa(s){let t=String(s||""),e=[],a=0,o=r=>{r>a&&e.push({type:"text",text:t.slice(a,r),start:a})};Oa.lastIndex=0;let i;for(;i=Oa.exec(t);){let r=i.index,n=r+i[0].length,l=null,c="";if(i[2]){if(l=Qe(i[2]),c=i[1].replace(/\s+/g," ").trim(),!c||!l){Oa.lastIndex=r+1;continue}}else{if(r>0&&/[\p{L}\p{N}@/]/u.test(t[r-1]))continue;let p=Nl(i[3]);n=r+p.length,/^www\./i.test(p)?l=p.length>4?Qe(`https://${p}`):null:l=Qe(p),Oa.lastIndex=n}l&&(o(r),e.push({type:"link",url:l,name:Ae(c,zi),label:c?Ae(c,40):Bl(l),start:r,end:n}),a=n)}return o(t.length),e}var Ho=s=>Pa(s).some(t=>t.type==="link");function yt(s,{domain:t=!1,marks:e=!1}={}){return Pa(s).map(a=>a.type==="text"?e?a.text:Ri(a.text):a.name?t?`${a.name} (${jl(a.url)})`:a.name:a.label).join("")}function Ii(s){let t=String(s||"").trim();return!t||/\s/.test(t)?null:/^https?:\/\//i.test(t)?Qe(t):/^[a-z][a-z0-9+.-]*:/i.test(t)&&!/^[^:/]+:\d+(\/|$)/.test(t)?null:Qe(`https://${t.replace(/^\/+/,"")}`)}function Ni(s,t=""){let e=String(t||"").replace(/[[\]]/g,"").replace(/\s+/g," ").trim().slice(0,zi);return e?`[${e}](${String(s).replace(/\(/g,"%28").replace(/\)/g,"%29")})`:s}var Vo=5e4,se=s=>(s||"").normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase(),Vt=s=>se(s).replace(/\s+/g," ").trim(),Ra=(s,t)=>Uo(Vt(s),Vt(t));function Uo(s,t){return!t||!t.split(" ").every(e=>s.includes(e))?0:s.includes(t)?2:1}function Wo(s,t,e=""){let a=se(t).replace(/\s+/g," ").trim(),o=se(s),i=se(e),r=a.split(" ").sort((n,l)=>i.includes(n)-i.includes(l)||l.length-n.length);for(let n of[a,...r])if(n&&o.includes(n))return o.indexOf(n);return-1}var jt=s=>((s||"").split(`
`).find(t=>t.trim())||"").trim();function Yo(s,t){let e=String(s||"").replace(/\s+$/,"");return e?`${e}
${t}`:String(t)}var Li=(s,t,e="")=>Yo(s,Ni(t,e)),ji=/^([ \t]*)(☐|☑|\[ \]|\[[xX]\])[ \t]?/,ie="\u2610",Fa="\u2611";function qt(s){let t=ji.exec(String(s||""));return t?{indent:t[1],done:t[2]===Fa||/x/i.test(t[2]),len:t[0].length}:null}var Jo=s=>String(s||"").split(`
`).some(t=>ji.test(t));function Bi(s,t){let e=String(s||"").split(`
`),a=e[t]!=null?qt(e[t]):null;return a?(e[t]=`${a.indent}${a.done?ie:Fa} ${e[t].slice(a.len)}`,e.join(`
`)):String(s||"")}function Ko(s){let t=String(s||"").split(`
`),e=t.filter(a=>!(qt(a)||{}).done);return{text:e.join(`
`),n:t.length-e.length}}var Xo=s=>String(s||"").split(`
`).map(t=>{let e=qt(t);return e?`${e.indent}${ie} ${t.slice(e.len)}`:t}).join(`
`);function Se(s,t=Vo){let e=[],a=0;for(;s.length-a>t;){let o=s.slice(a,a+t+1),i=o.lastIndexOf(`
`);i<=0&&(i=o.lastIndexOf(" "));let r=1;i<=0&&(r=0,i=/[\uD800-\uDBFF]/.test(o[t-1])?t-1:t),e.push({de:a,texto:s.slice(a,a+i)}),a+=i+r}return(!e.length||s.slice(a).trim())&&e.push({de:a,texto:s.slice(a)}),e}function Go(s,t,e){let a=new Set((s||[]).map(o=>o.color));return t.find(o=>!a.has(o))||e}var Ia=864e5,es=30,Na=60,La=14,Hl=7,Zo=7,ea=30,as=16,Vl=14,Ul=4;var Qo=8,Wl=["jan","fev","mar","abr","mai","jun","jul","ago","set","out","nov","dez"],os=s=>String(s).padStart(2,"0"),Me=s=>{let t=new Date(s);return`${t.getFullYear()}-${os(t.getMonth()+1)}-${os(t.getDate())}`},Ee=s=>{let[t,e,a]=s.split("-").map(Number);return new Date(t,e-1,a)},ta=(s,t)=>Math.round((Ee(t)-Ee(s))/Ia),ts=(s,t)=>{let e=Ee(s);return e.setDate(e.getDate()+t),Me(e.getTime())},Yl=s=>Me(s).slice(0,7),za=(s,t)=>String(s.nome).localeCompare(String(t.nome),"pt-BR");function Jl(s){let t=[];for(let e of String(s||"").split(`
`)){let a=qt(e);if(!a)continue;let o=e.slice(a.len).replace(/\s+/g," ").trim().slice(0,200);o&&t.push({texto:o,feito:a.done})}return t}function Kl(s,t){let e=2166136261,a=String(t||"");for(let o=0;o<a.length;o++)e^=a.charCodeAt(o),e=Math.imul(e,16777619)>>>0;return`${s}:${e.toString(36)}`}function Xl(s){let t=s&&typeof s=="object"?s:{};return{desde:typeof t.desde=="string"?t.desde:"",edicoes:Array.isArray(t.edicoes)?t.edicoes.filter(e=>Array.isArray(e)&&typeof e[0]=="string"):[],marcas:Array.isArray(t.marcas)?t.marcas.filter(e=>Array.isArray(e)&&typeof e[0]=="string"):[],checks:t.checks&&typeof t.checks=="object"?t.checks:{}}}var Hi=(s,t)=>Math.max(0,...t.map(e=>Number(e.updated)||Number(e.created)||0))||Number(s.updated)||Number(s.created)||0;function Vi(s,{now:t=Date.now(),ownersOn:e=!0,who:a="*",includeArchived:o=!1,hist:i=null,blocos:r=null}={}){let n=Array.isArray(s&&s.blocks)?s.blocks:[],l=Array.isArray(s&&s.pages)?s.pages:[],c=Xl(i),p=Me(t),h=w=>!e||!a||a==="*"?!0:a==="__casa__"?!w.owner:(w.owner||"")===a,u=n.filter(w=>h(w)&&(!r||r.has(w.id))),b=u.filter(w=>o||!w.archived),x=u.filter(w=>!w.archived),_=new Map(u.map(w=>[w.id,[]]));for(let w of l)_.has(w.block)&&_.get(w.block).push(w);let A=w=>_.get(w.id)||[],$=new Set(b.map(w=>w.id)),P=!r&&(!e||!a||a==="*"),B=new Set(n.map(w=>w.id)),S=w=>$.has(w)||P&&!B.has(w),F=x.map(w=>{let E=Hi(w,A(w));return{id:w.id,nome:w.name,cor:w.color||"lilas",dias:E?Math.max(0,Math.floor((t-E)/Ia)):0}}).filter(w=>w.dias>=es).sort((w,E)=>E.dias-w.dias||za(w,E)),N=new Map,D=new Map;for(let w of b)for(let E of A(w)){let W=new Set([E.created,E.updated].filter(V=>Number(V)>0).map(V=>Me(Number(V))));for(let V of W)N.set(V,(N.get(V)||0)+1)}for(let[w,E,,W]of c.edicoes)S(E)&&D.set(w,(D.get(w)||0)+(Number(W)||1));let K=new Map(N);for(let[w,E]of D)K.set(w,Math.max(E,K.get(w)||0));let Q=[...K.keys()].filter(w=>w<=p&&K.get(w)>0).sort(),k=Q.length?Q[Q.length-1]:"",z=k?ta(k,p):null,I={},X=0,T=0;for(let[w,E]of K){if(w>p)continue;I[w.slice(0,7)]=(I[w.slice(0,7)]||0)+E;let W=ta(w,p);W<7?X+=E:W<14&&(T+=E)}let y=ts(p,-(as-1)*7-Ee(p).getDay()),Y=[],it=0,lt=0;for(let w=0;w<as;w++){let E=[];for(let W=0;W<7;W++){let V=ts(y,w*7+W);if(V>p){E.push(null);continue}let dt=K.get(V)||0;it+=1,dt&&(lt+=1),E.push({dia:V,n:dt})}Y.push(E)}let pt=new Map,ot=(w,E)=>pt.set(w,Math.max(pt.get(w)||0,E));for(let[w,E]of[...c.edicoes,...c.marcas])ot(E,Ee(w).getTime()+Ia-1);let j=new Map(l.map(w=>[w.id,w.block]));for(let[w,E]of Object.entries(s&&s.marks||{})){let W=E&&typeof E.at=="string"?new Date(`${E.at}:00`).getTime():NaN;j.has(w)&&Number.isFinite(W)&&ot(j.get(w),W)}let L=new Map;for(let w of Ca(s||{},{person:""}))L.has(w.block)||L.set(w.block,new Set),L.get(w.block).add(w.min);let J=[];for(let w of x){let E=L.get(w.id);if(!E||!E.size)continue;let W=Math.max(Hi(w,A(w)),Number(w.created)||0,pt.get(w.id)||0),V=0,dt=Me(W||t);for(let At=0;At<=400&&dt<=p;At++,dt=ts(dt,1)){let Tt=Ee(dt);for(let St of E){let Ut=new Date(Tt.getFullYear(),Tt.getMonth(),Tt.getDate(),Math.floor(St/60),St%60).getTime();Ut>W&&Ut<=t&&(V+=1)}}V>=Hl&&J.push({id:w.id,nome:w.name,cor:w.color||"lilas",vezes:V,dias:Math.max(0,Math.floor((t-W)/Ia)),porDia:E.size})}J.sort((w,E)=>E.vezes-w.vezes||za(w,E));let et=[];for(let w of b)for(let E of A(w))for(let W of Jl(E.text)){if(W.feito)continue;let V=Kl(E.id,W.texto),dt=c.checks[V],At=Array.isArray(dt)&&typeof dt[0]=="string"?dt[0]:Me(Number(E.updated)||Number(E.created)||t);et.push({chave:V,bloco:w.id,nome:w.name,cor:w.color||"lilas",folha:E.id,texto:W.texto,desde:At,dias:Math.max(0,ta(At,p))})}et.sort((w,E)=>E.dias-w.dias||za(w,E));let U=et.filter(w=>w.dias>=ea).length,G=new Date(t),at=[],mt=new Map;for(let w=5;w>=0;w--){let E=new Date(G.getFullYear(),G.getMonth()-w,1),W={ym:`${E.getFullYear()}-${os(E.getMonth()+1)}`,label:Wl[E.getMonth()],folhas:0};at.push(W),mt.set(W.ym,W)}for(let w of b)for(let E of A(w)){let W=mt.get(Yl(Number(E.created)||Number(E.updated)||0));W&&(W.folhas+=1)}let v=new Map;for(let[w,E,W,V]of c.edicoes){if(!W||!S(E)||w>p)continue;let dt=7-Math.floor(ta(w,p)/7);dt<0||dt>7||(v.has(W)||v.set(W,{nome:W,semanas:[0,0,0,0,0,0,0,0]}),v.get(W).semanas[dt]+=Number(V)||1)}let M=[...v.values()].map(w=>({...w,ultimas4:w.semanas.slice(4).reduce((E,W)=>E+W,0),antes4:w.semanas.slice(0,4).reduce((E,W)=>E+W,0)})).sort((w,E)=>E.ultimas4-w.ultimas4||za(w,E)),q=!c.desde||ta(c.desde,p)<Vl,H=new Set([...M.map(w=>w.nome),...x.map(w=>w.owner).filter(Boolean)].map(Ye));return{resumo:{blocos:b.length,arquivados:u.filter(w=>!!w.archived).length,folhas:b.reduce((w,E)=>w+A(E).length,0),parados:F.filter(w=>w.dias>Na).length,semEscrever:z,itensVelhos:U,abremSemEscrita:J.length},parados:F,habito:{semanas:Y,ultimoDia:k,diasSemEscrever:z,diasEscritos:lt,diasNoCalendario:it,porMes:I,semana:X,semanaAntes:T},semEscrita:J,abertos:et,ritmo:at,pessoas:e?M:[],pessoasCasa:e?H.size:0,juntando:q}}var Ce=(s,t,e)=>`${s} ${s===1?t:e}`,Gl=s=>`${s.slice(8,10)}/${s.slice(5,7)}`,Ui=s=>s<=0?0:s===1?1:s===2?2:s<=4?3:4;function ss(s){let t=s.resumo,e=t.semEscrever;return[{id:"parados",titulo:"Parados",ic:"archive",valor:String(t.parados),nota:`h\xE1 mais de ${Na} dias`,ruim:t.parados>0},{id:"sem_escrever",titulo:"Sem escrever",ic:"pen-line",valor:e==null?"\u2014":Ce(e,"dia","dias"),nota:e==null?"nenhuma folha":e>=La?"di\xE1rio parado":"desde a \xFAltima folha",ruim:e!=null&&e>=La},{id:"itens",titulo:"Itens abertos",ic:"list-checks",valor:String(t.itensVelhos),nota:`h\xE1 ${ea} dias ou mais`,ruim:t.itensVelhos>0}]}var Zl=s=>{let[t,e]=String(Math.round(s*10)/10).split(".");return`${t.replace(/\B(?=(\d{3})+(?!\d))/g,".")}${e?`,${e}`:""}`};function Ql(s){let t=s.slice(0,4).map(i=>i.folhas),e=t.reduce((i,r)=>i+r,0)/t.length,a=s[4].folhas;if(e<1)return{sinal:"neutro",sub:"Folhas novas por m\xEAs"};let o=`${Zl(e)} por m\xEAs`;return a>=e?{sinal:"bom",sub:`${s[4].label}: na m\xE9dia ou acima (${o})`}:a<e/2?{sinal:"ruim",sub:`${s[4].label}: menos da metade da m\xE9dia (${o})`}:{sinal:"neutro",sub:`${s[4].label}: abaixo da m\xE9dia (${o})`}}var Wi=(s,t)=>t>=Ul&&s<t/2;function tc(s){if(s.juntando||!s.pessoas.length)return{sinal:"neutro",sub:""};let t=s.pessoas.reduce((i,r)=>i+r.ultimas4,0),e=s.pessoas.reduce((i,r)=>i+r.antes4,0),a=`${Ce(t,"folha","folhas")} nas \xFAltimas 4 semanas (antes, ${e})`;if(Wi(t,e))return{sinal:"ruim",sub:`A escrita caiu: ${a}`};let o=s.pessoas.filter(i=>i.ultimas4>0);return o.length===1&&s.pessoasCasa>1?{sinal:"ruim",sub:`S\xF3 ${o[0].nome} escreveu nas \xFAltimas 4 semanas`}:t>=e?{sinal:"bom",sub:a}:{sinal:"neutro",sub:`Abaixo das 4 semanas de antes: ${a}`}}function Yi(s,{ownersOn:t=!0}={}){let e=s.resumo,a=s.habito,o=(r,n)=>r.slice(0,Qo).map(n),i=[{id:"parados",titulo:"Blocos parados",ic:"archive",pergunta:"Que blocos est\xE3o sem ningu\xE9m escrever h\xE1 mais tempo?",sinal:e.parados?"ruim":s.parados.length?"neutro":"bom",sub:e.parados?`${Ce(e.parados,"bloco parado","blocos parados")} h\xE1 mais de ${Na} dias`:`Sem escrita h\xE1 ${es} dias ou mais`,linhas:o(s.parados,r=>({id:r.id,nome:r.nome,cor:r.cor,valor:r.dias,texto:`${r.dias} dias`,ruim:r.dias>Na})),mais:Math.max(0,s.parados.length-Qo),vazio:`Nenhum bloco sem escrita h\xE1 ${es} dias ou mais.`},{id:"habito",titulo:"H\xE1bito de escrita",ic:"calendar-days",pergunta:"Em que dias algu\xE9m escreveu ou mudou uma folha?",tipo:"calendario",sinal:a.diasSemEscrever==null?"neutro":a.diasSemEscrever>=La?"ruim":"bom",sub:a.diasSemEscrever==null?"Nenhuma folha escrita":a.diasSemEscrever>=La?`Di\xE1rio parado: nada escrito h\xE1 ${a.diasSemEscrever} dias (desde ${Gl(a.ultimoDia)})`:`${a.diasSemEscrever===0?"Escrito hoje":`\xDAltima escrita h\xE1 ${Ce(a.diasSemEscrever,"dia","dias")}`} \xB7 ${Ce(a.diasEscritos,"dia","dias")} com escrita em ${as} semanas`,semanas:a.semanas},{id:"checklists",titulo:"Listas por marcar h\xE1 muito tempo",ic:"list-checks",pergunta:"Que itens das listas por marcar est\xE3o abertos h\xE1 mais tempo?",sinal:e.itensVelhos?"ruim":"bom",sub:e.itensVelhos?`${Ce(e.itensVelhos,"item aberto","itens abertos")} h\xE1 ${ea} dias ou mais`:s.abertos.length&&s.abertos[0].dias>=Zo?`H\xE1 mais tempo: ${s.abertos[0].dias} dias`:`Nenhum item aberto h\xE1 ${ea} dias`,linhas:o(s.abertos.filter(r=>r.dias>=Zo),r=>({id:r.bloco,folha:r.folha,nome:r.texto,detalhe:r.nome,cor:r.cor,valor:r.dias,texto:`${r.dias} dias`,ruim:r.dias>=ea})),mais:Math.max(0,s.abertos.filter(r=>r.dias>=Zo).length-Qo),vazio:"Nenhum item aberto h\xE1 uma semana ou mais."},{id:"ritmo",titulo:"Ritmo de escrita",ic:"calendar-clock",pergunta:"Quantas folhas novas por m\xEAs nos \xFAltimos 6 meses?",tipo:"colunas",...Ql(s.ritmo),colunas:s.ritmo.map(r=>({label:r.label,n:r.folhas}))}];return t&&i.push({id:"pessoas",titulo:"Quem escreve",ic:"users",pergunta:"Quantas folhas cada pessoa escreveu nas \xFAltimas semanas?",...tc(s),juntando:s.juntando,linhas:s.juntando?[]:o(s.pessoas,r=>({nome:r.nome,valor:r.ultimas4,texto:`${r.ultimas4}`,detalhe:`antes, ${r.antes4}`,semanas:r.semanas,ruim:Wi(r.ultimas4,r.antes4)})),vazio:s.juntando?"Ainda juntando dados: o gr\xE1fico aparece com 2 semanas de hist\xF3rico.":"Ningu\xE9m escreveu nas \xFAltimas 8 semanas."}),i}var re=[{id:"vermelho",label:"Vermelho",fill:"#FF5A4F",ink:"#C42A1F",claro:"#FF7268"},{id:"coral",label:"Coral",fill:"#FF8A65",ink:"#B23909"},{id:"laranja",label:"Laranja",fill:"#FFA23E",ink:"#A34A07"},{id:"ouro",label:"Ouro",fill:"#F2C14E",ink:"#8A6100"},{id:"verde",label:"Verde",fill:"#8BD45F",ink:"#3F7A17"},{id:"menta",label:"Menta",fill:"#4ED3A6",ink:"#0E7A57"},{id:"turquesa",label:"Turquesa",fill:"#3CCBDA",ink:"#0B7285"},{id:"azul",label:"Azul",fill:"#62B5FF",ink:"#0B67A8"},{id:"indigo",label:"\xCDndigo",fill:"#8F9BFF",ink:"#3D4BC2"},{id:"lilas",label:"Lil\xE1s",fill:"#B99BFF",ink:"#6D3FD6"},{id:"rosa",label:"Rosa",fill:"#FF77A9",ink:"#BE185D"},{id:"grafite",label:"Grafite",fill:"#B5B9C2",ink:"#4E5560"}],ft=s=>re.find(t=>t.id===s);function is(s,t){let e=s.replace("#",""),a=parseInt(e.length===3?e.replace(/./g,o=>o+o):e,16);return`rgba(${a>>16&255}, ${a>>8&255}, ${a&255}, ${t})`}function Rt(s,t,e="c"){return`--${e}:${s.fill};--${e}i:${t?s.claro||s.fill:s.ink};--${e}s:${is(s.fill,t?.17:.15)};`}function ec(s,t){let e={1:1,2:2,3:6,4:12,5:60,6:60}[t],a=[`${s} { grid-template-columns: repeat(${e}, minmax(0, 1fr)); }`,`${s} > .pick { grid-column: span ${e/t}; }`];for(let o=t-1;o>0;o--){let i=Array.from({length:o},(r,n)=>`${s} > .pick:nth-child(${t}n + ${n+1}):nth-last-child(${o-n})`);a.push(`${i.join(", ")} { grid-column: span ${e/o}; }`)}return a.join(" ")}var ja=(s,t)=>t.map(([e,a],o)=>`@container escolhas (min-width: ${e}px)${t[o+1]?` and (max-width: ${t[o+1][0]-.02}px)`:""} { ${ec(s,a)} }`).join(`
`),Ki=[ja(".chip-row.grid:not(.periods-pick, .owner-pick, .dur-pick, .two)",[[0,1],[264,2],[424,3],[568,4],[712,5],[856,6]]),ja(".chip-row.grid.owner-pick",[[0,2]]),ja(".chip-row.grid.dur-pick",[[0,2],[568,4]]),ja(".chip-track",[[0,2],[381,3],[704,4],[882,5],[1060,6]])].join(`
`),Ji=s=>Array.from(s||"",t=>{let e=t.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();return e.length===t.length?e:t}).join("");function Xi(s,t){let e=Ji(s),a=Ji(t).replace(/\s+/g," ").trim(),o=l=>{let c=[];for(let p=l?e.indexOf(l):-1;p!==-1;p=e.indexOf(l,p+l.length))c.push([p,p+l.length]);return c},i=o(a);if(i.length)return i;let r=l=>/[\p{L}\p{N}]/u.test(l||""),n=[];for(let[l,c]of a.split(" ").flatMap(o).sort((p,h)=>p[0]-h[0])){if(c-l<3&&(r(e[l-1])||r(e[c])))continue;let p=n[n.length-1];p&&l<p[1]?p[1]=Math.max(p[1],c):n.push([l,c])}return n}var aa=s=>(s&&s.pages||[]).some(t=>String(t.text||"").trim()),qe=(s,t)=>t.code==="limite"?t.message:`${s}: ${t.message}`,Gi=(s,t=!1)=>Math.min(8e3,Math.max(t?5e3:2600,String(s).length*55));function Zi(s,t){let e=0,a=()=>{if(s<=0)return t();e=setTimeout(a,Math.min(200,s)),s-=200};return a(),()=>clearTimeout(e)}var Va="Sem conex\xE3o com o Home Assistant. Tente de novo.",rt=(s,t,e)=>`${String(s).replace(/\B(?=(\d{3})+$)/g,".")} ${s===1?t:e}`,kt=(s,t=38)=>s.length>t?s.slice(0,t-1).trimEnd()+"\u2026":s,nt={get(s,t){try{let e=localStorage.getItem(s);return e==null?t:JSON.parse(e)}catch{return t}},set(s,t){try{localStorage.setItem(s,JSON.stringify(t))}catch{}}},Kt=s=>s.key==="Enter"&&!s.isComposing&&s.keyCode!==229,ac=["Domingo","Segunda","Ter\xE7a","Quarta","Quinta","Sexta","S\xE1bado"],oc=["jan","fev","mar","abr","mai","jun","jul","ago","set","out","nov","dez"],Ba=s=>String(s).padStart(2,"0"),Ua=s=>`${s.getFullYear()}-${Ba(s.getMonth()+1)}-${Ba(s.getDate())}`,Ha=s=>`${Ba(s.getHours())}:${Ba(s.getMinutes())}`;function Wa(s,t=new Date){let e=new Date(s),a=Math.round((new Date(t.getFullYear(),t.getMonth(),t.getDate())-new Date(e.getFullYear(),e.getMonth(),e.getDate()))/864e5);if(a===0)return`hoje, ${Ha(e)}`;if(a===1)return`ontem, ${Ha(e)}`;let i=`${ac[e.getDay()].slice(0,3).toLowerCase()}, ${e.getDate()} ${oc[e.getMonth()]}`;return e.getFullYear()===t.getFullYear()?i:`${i} ${e.getFullYear()}`}var oa=(s,t)=>s.created-t.created||(s.id<t.id?-1:1),Xt=()=>Array.from(crypto.getRandomValues(new Uint8Array(6)),s=>s.toString(16).padStart(2,"0")).join("");async function rs(s,t=1800){let e=a=>new Promise((o,i)=>{let r=new FileReader;r.onload=()=>o(String(r.result).split(",")[1]||""),r.onerror=()=>i(r.error),r.readAsDataURL(a)});try{let a=await createImageBitmap(s,{imageOrientation:"from-image"}),o=Math.min(1,t/Math.max(a.width,a.height)),i=document.createElement("canvas");i.width=Math.round(a.width*o),i.height=Math.round(a.height*o),i.getContext("2d").drawImage(a,0,0,i.width,i.height),a.close&&a.close();let r=await new Promise(n=>i.toBlob(n,"image/jpeg",.86));return{mime:"image/jpeg",data:await e(r),url:URL.createObjectURL(r)}}catch{return{mime:s.type||"image/jpeg",data:await e(s),url:URL.createObjectURL(s)}}}var sc="memoria.graficos.filtros",ns="__casa__",ls=[{id:"resumo",ic:"chart-column",titulo:"Resumo"},{id:"parados",ic:"archive",titulo:"Blocos parados"},{id:"habito",ic:"calendar-days",titulo:"H\xE1bito de escrita"},{id:"checklists",ic:"list-checks",titulo:"Listas por marcar h\xE1 muito tempo"},{id:"ritmo",ic:"calendar-clock",titulo:"Ritmo de escrita"},{id:"pessoas",ic:"users",titulo:"Quem escreve"}];function Qi(s,t=ls.map(e=>e.id)){let e=(Array.isArray(s)?s:[]).filter((a,o,i)=>t.includes(a)&&i.indexOf(a)===o);return[...e,...t.filter(a=>!e.includes(a))]}function ic(s,t,e){let a=[...s],o=a.indexOf(t),i=a.indexOf(e);return o<0||i<0||o===i||(a.splice(o,1),a.splice(i,0,t)),a}function rc(s,t){if(s.button>0)return;s.preventDefault();let e=s.currentTarget,a=e.closest(".nc-row"),o=[...a.parentElement.querySelectorAll(":scope > .nc-row")],i=o.indexOf(a);if(i<0||o.length<2)return;let r=o.map(h=>h.getBoundingClientRect()),n=r.map(h=>h.top+h.height/2),l={y:s.clientY,target:i};try{e.setPointerCapture(s.pointerId)}catch{}a.classList.add("dragging"),o.forEach((h,u)=>u!==i&&h.classList.add("shifting"));let c=h=>{let u=h.clientY-l.y;a.style.transform=`translateY(${u}px)`;let b=0;for(let x=0;x<o.length;x++)x!==i&&n[x]<n[i]+u&&b++;l.target=b,o.forEach((x,_)=>{if(_===i)return;let A=i<b&&_>i&&_<=b?-1:b<i&&_>=b&&_<i?1:0;x.style.transform=A?`translateY(${r[_+A].top-r[_].top}px)`:""})},p=()=>{e.removeEventListener("pointermove",c),e.removeEventListener("pointerup",p),e.removeEventListener("pointercancel",p),o.forEach(h=>{h.style.transform="",h.classList.remove("dragging","shifting")}),l.target!==i&&t(a.dataset.card,o[l.target].dataset.card)};e.addEventListener("pointermove",c),e.addEventListener("pointerup",p),e.addEventListener("pointercancel",p)}function tr(s,t){let e=new Set(s._app("charts_hidden",null)||[]),a=Qi(s._app("charts_order",null)),o=a.filter(l=>l!=="pessoas"||s._ownersOn()),i=(l,c)=>{let p=[...e].filter(h=>h!==l);c||p.push(l),s._saveSettings({app:{charts_hidden:p.length?p:null}})},r=(l,c)=>s._saveSettings({app:{charts_order:ic(a,l,c)}}),n=a.join()!==ls.map(l=>l.id).join();return d`${s._sheetHead("Ordem dos cart\xF5es",null,"sliders-horizontal")}
    <p class="sheet-note top">A ordem dos Gráficos e quais cartões aparecem, para todos da casa.</p>
    <ol class="now-cards">
      ${o.map(l=>{let c=ls.find(p=>p.id===l);return d`<li class="row nc-row ${e.has(l)?"off":""}" data-card=${l}>
          <span class="tile">${t(c.ic)}</span>
          <div class="grow"><div class="label">${c.titulo}</div></div>
          <button type="button" class="icon-btn grip" tabindex="-1" aria-label="Arrastar ${c.titulo}" title="Arrastar para mudar a ordem" @pointerdown=${p=>rc(p,r)} @click=${p=>p.preventDefault()}>${t("grip-vertical")}</button>
          ${s._switch(!e.has(l),`Mostrar ${c.titulo}`,p=>i(l,p.target.checked))}
        </li>`})}
    </ol>
    <button type="button" class="now-reset" ?disabled=${!n} @click=${()=>n&&s._saveSettings({app:{charts_order:null}})}>${t("rotate-ccw")}Voltar à ordem de sempre</button>`}var er=me`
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
    min-width: 0;
    overflow-wrap: break-word;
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
`;function nc(s,t,e,a,o,i){if(!t.length&&!e)return g;let r={"*":"Todos",[ns]:"Da casa"}[a]||a,n=[t.length?r:"",o?"Com arquivados":""].filter(Boolean).join(", ")||"Todos os blocos",l=[...t.map(c=>[c,c,"user-round",s._pessoaCor(c)]),[ns,"Da casa","house",""],["*","Todos","users",""]];return d`<div class="panel alto-lista">${s._renderFiltros("filtros",sc,n,d`${t.length?s._whoField(l,a,c=>i({_grafWho:c})):g}
      ${e?s._renderArquivados(o,()=>i({_grafArq:!o})):g}`)}</div>`}function ar(s,t){let e=s._data&&s._data.blocks||[],a=s._renderHead("Gr\xE1ficos",null,!s._sideOn());if(s._dadosNaoAbriu()||!aa(s._data))return d`<section class="page graf-page">
      ${a}${s._vazia("chart-column","Nenhuma folha",d`<p>Os gráficos aparecem quando houver folhas escritas.</p>`,!e.length,!0)}
    </section>`;let o=s._ownersOn(),i=s._me(),r=o?[...new Set(e.map(D=>D.owner).filter(Boolean))].sort((D,K)=>Et(K,i)-Et(D,i)||D.localeCompare(K,"pt-BR")):[],n=e.some(D=>D.archived),l=r.length&&[...r,ns].includes(s._grafWho)?s._grafWho:"*",c=n&&!!s._grafArq,p=Vi(s._data,{now:s._now||Date.now(),ownersOn:o,who:l,includeArchived:c,hist:s._hist||null}),h=p.resumo,u=D=>(ft(D)||{}).fill||"var(--rv-accent-ink)",b=D=>{s._haptic("light"),Object.assign(s,D),s.requestUpdate()},x=D=>D.sub?d`<p class="panel-lead ${D.sinal==="ruim"?"ruim":""}">${D.sub}</p>`:g,_=D=>d`<span class="graf-bar-val ${D.ruim?"ruim":""}"><b>${D.valor}</b> ${D.texto.replace(/^\d+\s*/,"")}</span>`,A=D=>{if(!D.linhas.length)return d`<p class="graf-empty">${D.vazio}</p>`;let K=Math.max(1,...D.linhas.map(k=>k.valor)),Q=k=>d`<div class="graf-bar-top">
        <span class="graf-bar-name">${k.cor?d`<i class="graf-dot" style=${`background:${u(k.cor)}`}></i>`:g}<span>${k.nome}</span></span>
        ${_(k)}
      </div>
      ${k.detalhe?d`<span class="graf-bar-det">${k.detalhe}</span>`:g}
      <div class="graf-track"><span class="graf-fill" style=${`width:${Math.max(2,Math.round(k.valor/K*100))}%;background:${k.ruim?"var(--rv-late)":k.cor&&D.id==="pessoas"?u(k.cor):"var(--rv-accent-ink)"}`}></span></div>`;return d`<div class="graf-bars">
      ${D.linhas.map(k=>d`<div class="graf-bar-row">${Q(k)}</div>`)}
      ${D.mais?d`<p class="graf-empty">e mais ${D.mais}</p>`:g}
    </div>`},$=D=>{if(D.tipo==="calendario")return d`<div class="graf-cal" role="img" aria-label=${`${D.titulo}: ${D.sub}`}>
          ${D.semanas.flat().map(K=>K?d`<i class=${`n${Ui(K.n)}`} title=${`${K.dia.slice(8,10)}/${K.dia.slice(5,7)}: ${rt(K.n,"folha","folhas")}`}></i>`:d`<i></i>`)}
        </div>
        <div class="graf-legenda" aria-hidden="true"><span>Menos</span><i class="n0"></i><i class="n1"></i><i class="n2"></i><i class="n3"></i><i class="n4"></i><span>Mais</span></div>`;if(D.tipo==="colunas"){let K=Math.max(1,...D.colunas.map(Q=>Q.n));return d`<div class="graf-cols" role="img" aria-label=${`${D.titulo}: ${D.colunas.map(Q=>`${Q.label} ${Q.n}`).join(", ")}`}>
        ${D.colunas.map(Q=>d`<div class="graf-col">
            <b>${Q.n||""}</b>
            <div class="graf-col-track"><span class="graf-col-bar" style=${`height:${Q.n?Math.max(8,Math.round(Q.n/K*100)):0}%`}></span></div>
            <span>${Q.label}</span>
          </div>`)}
      </div>`}return A(D)},P=new Set(s._app("charts_hidden",null)||[]),B=new Map(Yi(p,{ownersOn:o}).map(D=>[D.id,D])),S=()=>lc(s,t,p,h),F=D=>d`<div class="panel" id=${`mg-${D.id}`}>
    ${s._secHead(D.ic,D.titulo)}
    ${x(D)}
    ${$(D)}
  </div>`,N=d`${a}
      <div class="dobrar-linha"><button type="button" class="dobrar-tudo" data-cabecas=".panel > .mais-head" data-escopo=".graf-page" hidden></button></div>
      ${nc(s,r,n,l,c,b)}`;return h.folhas?d`
    <section class="page graf-page">
      ${N}
      <div class="graf-grid">${Qi(s._app("charts_order",null)).filter(D=>!P.has(D)).map(D=>D==="resumo"?S():B.has(D)?F(B.get(D)):g)}</div>
      ${""}
      <button type="button" class="now-order" @click=${()=>s._openSheet("graficos")}>${t("sliders-horizontal")}Ordem dos cartões</button>
    </section>
  `:d`<section class="page graf-page">
      ${N}
      ${l==="*"&&!c?s._semBlocos("As folhas escritas est\xE3o em blocos arquivados.","Incluir arquivados","archive",()=>b({_grafArq:!0})):s._semBlocos("Nenhuma folha com esses filtros.","Limpar filtros","x",()=>b({_grafWho:"*",_grafArq:!1}))}
    </section>`}function lc(s,t,e,a){return d`<div class="panel graf-full" id="mg-resumo">
          ${s._secHead("chart-column","Resumo",`${rt(a.blocos,"bloco","blocos")} \xB7 ${rt(a.folhas,"folha","folhas")}`)}
          <div class="graf-kpis" style=${`--k:${ss(e).length}`}>
            ${ss(e).map(o=>d`<div class="graf-kpi ${o.ruim?"ruim":""}" data-n=${o.id}><span class="graf-kpi-ic">${t(o.ic)}</span><b>${o.valor}</b><span class="graf-kpi-t">${o.titulo}</span><small>${o.nota}</small></div>`)}
          </div>
        </div>`}var ht={"panel-left-close":'<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/><path d="m16 15-3-3 3-3"/>',"panel-left-open":'<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/><path d="m14 9 3 3-3 3"/>',"settings-2":'<path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/>',"map-pin":'<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',car:'<path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/>',"door-open":'<path d="M11 20H2"/><path d="M11 4.562v16.157a1 1 0 0 0 1.242.97L19 20V5.562a2 2 0 0 0-1.515-1.94l-4-1A2 2 0 0 0 11 4.561z"/><path d="M11 4H8a2 2 0 0 0-2 2v14"/><path d="M14 12h.01"/><path d="M22 20h-3"/>',cpu:'<path d="M12 20v2"/><path d="M12 2v2"/><path d="M17 20v2"/><path d="M17 2v2"/><path d="M2 12h2"/><path d="M2 17h2"/><path d="M2 7h2"/><path d="M20 12h2"/><path d="M20 17h2"/><path d="M20 7h2"/><path d="M7 20v2"/><path d="M7 2v2"/><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="8" y="8" width="8" height="8" rx="1"/>',clapperboard:'<path d="M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3Z"/><path d="m6.2 5.3 3.1 3.9"/><path d="m12.4 3.4 3.1 4"/><path d="M3 11h18v8a2 2 0 01-2 2H5a2 2 0 01-2-2Z"/>',"layout-grid":'<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',"message-circle":'<path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"/>',send:'<path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"/><path d="m21.854 2.147-10.94 10.939"/>',mic:'<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" x2="12" y1="19" y2="22"/>',link:'<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',"clipboard-list":'<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M12 11h4"/><path d="M12 16h4"/><path d="M8 11h.01"/><path d="M8 16h.01"/>',tag:'<path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/>',activity:'<path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"/>',"toggle-right":'<circle cx="15" cy="12" r="3"/><rect width="20" height="14" x="2" y="5" rx="7"/>',smartphone:'<rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/>',contrast:'<circle cx="12" cy="12" r="10"/><path d="M12 18a6 6 0 0 0 0-12v12z"/>',blocks:'<path d="M10 22V7a1 1 0 0 0-1-1H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5a1 1 0 0 0-1-1H2" /><rect x="14" y="2" width="8" height="8" rx="1" />',download:'<path d="M12 15V3"/><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/>',database:'<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5V19A9 3 0 0 0 21 19V5"/><path d="M3 12A9 3 0 0 0 21 12"/>',archive:'<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"/><path d="M10 12h4"/>',users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><path d="M16 3.128a4 4 0 0 1 0 7.744"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><circle cx="9" cy="7" r="4"/>',"user-round":'<circle cx="12" cy="8" r="5"/><path d="M20 21a8 8 0 0 0-16 0"/>',"eye-off":'<path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49"/><path d="M14.084 14.158a3 3 0 0 1-4.242-4.242"/><path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"/><path d="m2 2 20 20"/>',flag:'<path d="M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528"/>',"archive-restore":'<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h2"/><path d="M20 8v11a2 2 0 0 1-2 2h-2"/><path d="m9 15 3-3 3 3"/><path d="M12 12v9"/>',sheet:'<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><line x1="3" x2="21" y1="9" y2="9"/><line x1="3" x2="21" y1="15" y2="15"/><line x1="9" x2="9" y1="9" y2="21"/><line x1="15" x2="15" y1="9" y2="21"/>',braces:'<path d="M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5c0 1.1.9 2 2 2h1"/><path d="M16 21h1a2 2 0 0 0 2-2v-5c0-1.1.9-2 2-2a2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1"/>',upload:'<path d="M12 3v12"/><path d="m17 8-5-5-5 5"/><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>',menu:'<path d="M4 5h16"/><path d="M4 12h16"/><path d="M4 19h16"/>',"chevron-left":'<path d="m15 18-6-6 6-6"/>',"chevron-right":'<path d="m9 18 6-6-6-6"/>',"chevron-down":'<path d="m6 9 6 6 6-6"/>',plus:'<path d="M5 12h14"/><path d="M12 5v14"/>',search:'<path d="m21 21-4.34-4.34"/><circle cx="11" cy="11" r="8"/>',paperclip:'<path d="m16 6-8.414 8.586a2 2 0 0 0 2.829 2.829l8.414-8.586a4 4 0 1 0-5.657-5.657l-8.379 8.551a6 6 0 1 0 8.485 8.485l8.379-8.551"/>',"file-text":'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',"a-arrow-up":'<path d="M3.5 13h6"/><path d="m2 16 4.5-9 4.5 9"/><path d="M18 16V7"/><path d="m14 11 4-4 4 4"/>',maximize:'<path d="M8 3H5a2 2 0 0 0-2 2v3"/><path d="M21 8V5a2 2 0 0 0-2-2h-3"/><path d="M3 16v3a2 2 0 0 0 2 2h3"/><path d="M16 21h3a2 2 0 0 0 2-2v-3"/>',minimize:'<path d="M8 3v3a2 2 0 0 1-2 2H3"/><path d="M21 8h-3a2 2 0 0 1-2-2V3"/><path d="M3 16h3a2 2 0 0 1 2 2v3"/><path d="M16 21v-3a2 2 0 0 1 2-2h3"/>',bold:'<path d="M6 12h9a4 4 0 0 1 0 8H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h7a4 4 0 0 1 0 8"/>',x:'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',check:'<path d="M20 6 9 17l-5-5"/>',lock:'<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',clock:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',moon:'<path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"/>',sunrise:'<path d="M12 2v8"/><path d="m4.93 10.93 1.41 1.41"/><path d="M2 18h2"/><path d="M20 18h2"/><path d="m19.07 10.93-1.41 1.41"/><path d="M22 22H2"/><path d="m8 6 4-4 4 4"/><path d="M16 18a4 4 0 0 0-8 0"/>',sunset:'<path d="M12 10V2"/><path d="m4.93 10.93 1.41 1.41"/><path d="M2 18h2"/><path d="M20 18h2"/><path d="m19.07 10.93-1.41 1.41"/><path d="M22 22H2"/><path d="m16 6-4 4-4-4"/><path d="M16 18a4 4 0 0 0-8 0"/>',notebook:'<path d="M2 6h4"/><path d="M2 10h4"/><path d="M2 14h4"/><path d="M2 18h4"/><rect width="16" height="20" x="4" y="2" rx="2"/><path d="M16 2v20"/>',"notebook-pen":'<path d="M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4"/><path d="M2 6h4"/><path d="M2 10h4"/><path d="M2 14h4"/><path d="M2 18h4"/><path d="M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z"/>',"notebook-text":'<path d="M2 6h4"/><path d="M2 10h4"/><path d="M2 14h4"/><path d="M2 18h4"/><rect width="16" height="20" x="4" y="2" rx="2"/><path d="M9.5 8h5"/><path d="M9.5 12H16"/><path d="M9.5 16H14"/>',"book-open":'<path d="M12 5v16"/><path d="M20.001 19A2 2 0 0022 17V5a2 2 0 00-1.999-2L16 3.002A5 5 0 0012 5a5 5 0 00-4-2H4a2 2 0 00-2 2v12a2 2 0 001.999 2H8a5 5 0 014 2 5 5 0 014-2z"/>',library:'<path d="m16 6 4 14"/><path d="M12 6v14"/><path d="M8 8v12"/><path d="M4 4v16"/>',pin:'<path d="M12 17v5"/><path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"/>',"pin-off":'<path d="M12 17v5"/><path d="M15 9.34V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H7.89"/><path d="m2 2 20 20"/><path d="M9 9v1.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h11"/>',"pen-line":'<path d="M13 21h8"/><path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/>',trash:'<path d="M10 11v6"/><path d="M14 11v6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',"chart-column":'<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',ellipsis:'<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',"sliders-horizontal":'<path d="M10 5H3"/><path d="M12 19H3"/><path d="M14 3v4"/><path d="M16 17v4"/><path d="M21 12h-9"/><path d="M21 19h-5"/><path d="M21 5h-7"/><path d="M8 10v4"/><path d="M8 12H3"/>',palette:'<path d="M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"/><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/>',"sun-moon":'<path d="M12 2v2"/><path d="M14.837 16.385a6 6 0 1 1-7.223-7.222c.624-.147.97.66.715 1.248a4 4 0 0 0 5.26 5.259c.589-.255 1.396.09 1.248.715"/><path d="M16 12a4 4 0 0 0-4-4"/><path d="m19 5-1.256 1.256"/><path d="M20 12h2"/>',type:'<path d="M12 4v16"/><path d="M4 7V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2"/><path d="M9 20h6"/>',"grid-3x3":'<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M3 15h18"/><path d="M9 3v18"/><path d="M15 3v18"/>',list:'<path d="M3 5h.01"/><path d="M3 12h.01"/><path d="M3 19h.01"/><path d="M8 5h13"/><path d="M8 12h13"/><path d="M8 19h13"/>',layers:'<path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"/><path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"/><path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"/>',copy:'<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',"share-2":'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" x2="15.42" y1="13.51" y2="17.49"/><line x1="15.41" x2="8.59" y1="6.51" y2="10.49"/>',eraser:'<path d="M21 21H8a2 2 0 0 1-1.42-.587l-3.994-3.999a2 2 0 0 1 0-2.828l10-10a2 2 0 0 1 2.829 0l5.999 6a2 2 0 0 1 0 2.828L12.834 21"/><path d="m5.082 11.09 8.828 8.828"/>',"circle-alert":'<circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/>',"triangle-alert":'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',sparkles:'<path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"/><path d="M20 2v4"/><path d="M22 4h-4"/><circle cx="4" cy="20" r="2"/>',"clipboard-paste":'<path d="M11 14h10"/><path d="M16 4h2a2 2 0 0 1 2 2v1.344"/><path d="m17 18 4-4-4-4"/><path d="M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 1.793-1.113"/><rect x="8" y="2" width="8" height="4" rx="1"/>',images:'<path d="m22 11-1.296-1.296a2.4 2.4 0 0 0-3.408 0L11 16"/><path d="M4 8a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2"/><circle cx="13" cy="7" r="1" fill="currentColor"/><rect x="8" y="2" width="14" height="14" rx="2"/>',camera:'<path d="M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"/><circle cx="12" cy="13" r="3"/>',"scan-text":'<path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M7 8h8"/><path d="M7 12h10"/><path d="M7 16h6"/>',"message-square-text":'<path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"/><path d="M7 11h10"/><path d="M7 15h6"/><path d="M7 7h8"/>',"loader-circle":'<path d="M21 12a9 9 0 1 1-6.219-8.56"/>',zap:'<path d="M15.914 4a1.5 1.5 0 00-2.474-1.561l-9 9A1.5 1.5 0 005.5 14h4.002a.5.5 0 01.471.666L8.086 20a1.5 1.5 0 002.475 1.56l9-9A1.5 1.5 0 0018.5 10h-3.997a.5.5 0 01-.472-.667z"/>',"wifi-off":'<path d="M12 20h.01"/><path d="M8.5 16.429a5 5 0 0 1 7 0"/><path d="M5 12.859a10 10 0 0 1 5.17-2.69"/><path d="M19 12.859a10 10 0 0 0-2.007-1.523"/><path d="M2 8.82a15 15 0 0 1 4.177-2.643"/><path d="M22 8.82a15 15 0 0 0-11.288-3.764"/><path d="m2 2 20 20"/>',"calendar-clock":'<path d="M16 14v2.2l1.6 1"/><path d="M16 2v3"/><path d="M21 7.338V5a2 2 0 00-2-2H5a2 2 0 00-2 2v14a2 2 0 002 2h2.338"/><path d="M3 9h5.859"/><path d="M8 2v3"/><circle cx="16" cy="16" r="6"/>',"clock-3":'<circle cx="12" cy="12" r="10"/><path d="M12 6v6h4"/>',"arrow-right-left":'<path d="m16 3 4 4-4 4"/><path d="M20 7H4"/><path d="m8 21-4-4 4-4"/><path d="M4 17h16"/>',"rotate-ccw":'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',"list-plus":'<path d="M16 5H3"/><path d="M11 12H3"/><path d="M16 19H3"/><path d="M18 9v6"/><path d="M21 12h-6"/>',"external-link":'<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',house:'<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',heart:'<path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"/>',star:'<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/>',briefcase:'<path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><rect width="20" height="14" x="2" y="6" rx="2"/>',dumbbell:'<path d="M17.596 12.768a2 2 0 1 0 2.829-2.829l-1.768-1.767a2 2 0 0 0 2.828-2.829l-2.828-2.828a2 2 0 0 0-2.829 2.828l-1.767-1.768a2 2 0 1 0-2.829 2.829z"/><path d="m2.5 21.5 1.4-1.4"/><path d="m20.1 3.9 1.4-1.4"/><path d="M5.343 21.485a2 2 0 1 0 2.829-2.828l1.767 1.768a2 2 0 1 0 2.829-2.829l-6.364-6.364a2 2 0 1 0-2.829 2.829l1.768 1.767a2 2 0 0 0-2.828 2.829z"/><path d="m9.6 14.4 4.8-4.8"/>',lightbulb:'<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/>',"graduation-cap":'<path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/>',"book-open-text":'<path d="M12 5v16"/><path d="M16 13h2"/><path d="M16 9h2"/><path d="M20.001 19A2 2 0 0022 17V5a2 2 0 00-1.999-2L16 3.002A5 5 0 0012 5a5 5 0 00-4-2H4a2 2 0 00-2 2v12a2 2 0 001.999 2H8a5 5 0 014 2 5 5 0 014-2z"/><path d="M6 13h2"/><path d="M6 9h2"/>',coffee:'<path d="M10 2v2"/><path d="M14 2v2"/><path d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1"/><path d="M6 2v2"/>',bed:'<path d="M2 4v16"/><path d="M2 8h18a2 2 0 0 1 2 2v10"/><path d="M2 17h20"/><path d="M6 8v9"/>',utensils:'<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>',headphones:'<path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/>',plane:'<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/>',"flower-2":'<path d="M12 5a3 3 0 1 1 3 3m-3-3a3 3 0 1 0-3 3m3-3v1M9 8a3 3 0 1 0 3 3M9 8h1m5 0a3 3 0 1 1-3 3m3-3h-1m-2 3v-1"/><circle cx="12" cy="8" r="2"/><path d="M12 10v12"/><path d="M12 22c4.2 0 7-1.667 7-5-4.2 0-7 1.667-7 5Z"/><path d="M12 22c-4.2 0-7-1.667-7-5 4.2 0 7 1.667 7 5Z"/>',wallet:'<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>',baby:'<path d="M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5"/><path d="M15 12h.01"/><path d="M19.38 6.813A9 9 0 0 1 20.8 10.2a2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1"/><path d="M9 12h.01"/>',dog:'<path d="M11.25 16.25h1.5L12 17z"/><path d="M16 14v.5"/><path d="M4.42 11.247A13.152 13.152 0 0 0 4 14.556C4 18.728 7.582 21 12 21s8-2.272 8-6.444a11.702 11.702 0 0 0-.493-3.309"/><path d="M8 14v.5"/><path d="M8.5 8.5c-.384 1.05-1.083 2.028-2.344 2.5-1.931.722-3.576-.297-3.656-1-.113-.994 1.177-6.53 4-7 1.923-.321 3.651.845 3.651 2.235A7.497 7.497 0 0 1 14 5.277c0-1.39 1.844-2.598 3.767-2.277 2.823.47 4.113 6.006 4 7-.08.703-1.725 1.722-3.656 1-1.261-.472-1.855-1.45-2.239-2.5"/>',pencil:'<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/>',info:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',hourglass:'<path d="M5 22h14"/><path d="M5 2h14"/><path d="M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22"/><path d="M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2"/>',"calendar-days":'<path d="M8 2v3"/><path d="M16 2v3"/><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/><path d="M8 13h.01"/><path d="M12 13h.01"/><path d="M16 13h.01"/><path d="M8 17h.01"/><path d="M12 17h.01"/><path d="M16 17h.01"/>',"square-check":'<rect width="18" height="18" x="3" y="3" rx="2"/><path d="m9 12 2 2 4-4"/>',smile:'<circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" x2="9.01" y1="9" y2="9"/><line x1="15" x2="15.01" y1="9" y2="9"/>',"list-checks":'<path d="M13 5h8"/><path d="M13 12h8"/><path d="M13 19h8"/><path d="m3 17 2 2 4-4"/><path d="m3 7 2 2 4-4"/>',package:'<path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z"/><path d="M12 22V12"/><polyline points="3.29 7 12 12 20.71 7"/><path d="m7.5 4.27 9 5.15"/>',receipt:'<path d="M12 17V7"/><path d="M16 8h-6a2 2 0 0 0 0 4h4a2 2 0 0 1 0 4H8"/><path d="M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z"/>',"grip-vertical":'<circle cx="9" cy="12" r="1"/><circle cx="9" cy="5" r="1"/><circle cx="9" cy="19" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="15" cy="5" r="1"/><circle cx="15" cy="19" r="1"/>'};var cs=(s,t="")=>d`<svg class="i ${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${vt(ht[s]||ht.star||"")}</svg>`,cc=3e4,dc="O que voc\xEA escreve aqui a IA lembra em toda conversa, em todos os apps.";function pc(s){let t=/^(\d{4})-(\d\d)-(\d\d)T(\d\d):(\d\d)/.exec(s&&s.em||"");return[t?`${t[3]}/${t[2]}/${t[1]} ${t[4]}:${t[5]}`:"",s&&s.app,s&&s.quem].filter(Boolean).join(" \xB7 ")}var or=`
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
`,sr=s=>class extends s{_memoriaIaLoad(t=Date.now()){this._memIaAt&&t-this._memIaAt<cc||(this._memIaAt=t,this._memIa===void 0&&(this._memIa=null),this._memoriaIaDo("get"))}async _memoriaIaDo(t,e={}){try{let a=await this._memoriaIaCall(t,e);this._memIa={lista:Array.isArray(a&&a.lista)?a.lista:[],max:a&&a.max||60}}catch(a){return t!=="get"&&this._showToast(a&&a.message||"N\xE3o consegui salvar"),!1}return this.requestUpdate(),!0}async _memoriaIaAdd(){let t=this.renderRoot&&this.renderRoot.querySelector("#mem-ia-texto");t&&await this._memoriaIaDo("add",{texto:t.value})&&(t.value="",this._showToast("A IA vai lembrar"))}async _memoriaIaDel(t){await this._memoriaIaDo("del",{frase:t})&&this._showToast("Apagado da mem\xF3ria")}_renderMemoriaIa(){this._memoriaIaLoad();let t=this._memIa&&this._memIa.lista||[],e=this._casa?t.filter(a=>this._casa("mem",a.texto,a.app||"",a.quem||"")):t;return d`<div class="panel mem-ia" id="memoria-ia">
        ${this._secHead("sparkles","Mem\xF3ria da IA",dc)}
        <div class="mem-campo">
          <label class="label" for="mem-ia-texto">${cs("star","lbl-ic")}O que lembrar</label>
          <textarea id="mem-ia-texto" rows="1" maxlength="240" placeholder="O café é sempre o da marca azul" aria-label="O que lembrar"></textarea>
        </div>
        <div class="ai-actions"><button class="btn nova" id="mem-ia-salvar" @click=${()=>this._memoriaIaAdd()}>${cs("plus")}Adicionar na memória</button></div>
        ${t.length>1&&this._buscaCampo?this._buscaCampo("mem","Procurar na mem\xF3ria",!e.length):g}
        ${e.length?d`<ul class="mem-lista">${e.map(a=>d`<li><span><b>${a.texto}</b><small>${pc(a)}</small></span><button class="mem-del" tabindex="-1" aria-label="Apagar" @click=${()=>this._memoriaIaDel(a.id)}>${cs("trash")}</button></li>`)}</ul>`:g}
      </div>`}};var Ya=(s,t="")=>d`<svg class="i ${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${vt(ht[s]||ht.star||"")}</svg>`,Te=s=>String(s??"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/\s+/g," ").trim(),rr=`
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
  /* a dica da tecla \xAB/\xBB no Procurar: s\xF3 no computador, com o campo vazio */
  .busca-rapida, .search-box { position: relative; }
  .busca-rapida kbd, .search-box kbd { position: absolute; top: 50%; right: 12px; transform: translateY(-50%); padding: 3px 6px; border: 1px solid var(--rv-line-strong); border-bottom-width: 2px; border-radius: 5px; background: var(--rv-surface); color: var(--rv-muted); font-size: 12px; font-weight: 500; line-height: 1; pointer-events: none; }
  .busca-rapida input:focus ~ kbd, .search-box input:focus ~ kbd, .busca-rapida input:not(:placeholder-shown) ~ kbd, .search-box input:not(:placeholder-shown) ~ kbd { display: none; }
  @media (max-width: 999px), (pointer: coarse) { .busca-rapida kbd, .search-box kbd { display: none; } }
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
  /* o que n\xE3o chegou (deNovo), com 18 px dos quatro lados; dentro de uma janela, sem outra moldura */
  .panel.nao-veio { padding-bottom: 18px; }
  .nao-veio > p { color: var(--rv-muted); margin: 0 0 12px; }
  .panel.nao-veio > p:first-child { margin-top: 12px; }
  .sheet .panel.nao-veio { background: none; border: 0; padding: 0; margin: 0; }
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
`,sa=s=>typeof s=="boolean"?s:typeof matchMedia=="function"&&!matchMedia("(min-width: 1000px)").matches,ds=(s,t,e)=>typeof window<"u"&&typeof window.realcarBusca=="function"?window.realcarBusca(s,t,e):0,ps="Nada com esse nome. Tente outra palavra.",nr=(s,t)=>s instanceof TypeError||s&&s.code==="disconnected"?"Sem conex\xE3o com o Home Assistant.":`O ${t} n\xE3o respondeu.`,lr=(s,t)=>d`<div class="panel nao-veio" role="status"><p>${s}</p><button type="button" class="btn outline" @click=${t}>${Ya("rotate-ccw")}Tentar de novo</button></div>`,ir=(s,t)=>{let e=Te(s);return Te(t).split(" ").every(a=>e.includes(a))},hc=150,uc=s=>[...s.children].flatMap(t=>t.classList.contains("cfg-junto")?[...t.children]:[t]);function mc(s){s.classList.toggle("mos-um",uc(s).filter(t=>t.getClientRects().length>0).length<2)}var cr=s=>class extends s{_buscando(t){return!!this._busca&&!!Te(this._busca[t])}_casa(t,...e){return!this._buscando(t)||ir(e.join(" "),this._busca[t])}_buscaCampo(t,e,a=!1,o=g){let i=this._busca&&this._busca[t]||"",r=d`<div class="busca-rapida">${Ya("search")}<input id=${`busca-${t}`} type="search" autocomplete="off" enterkeyhint="search" placeholder="Procurar" aria-label=${e}
          .value=${i} @input=${n=>this._busca={...this._busca||{},[t]:n.target.value}}
          @keydown=${n=>{n.key==="Escape"&&i&&(n.stopPropagation(),this._buscaLimpar(t))}} />${t==="mem"?g:d`<kbd aria-hidden="true">/</kbd>`}
        ${i?d`<button type="button" class="busca-x" aria-label="Limpar a busca" @click=${()=>this._buscaLimpar(t)}>${Ya("x")}</button>`:g}</div>`;return d`${o===g?r:d`<div class="busca-linha">${r}${o}</div>`}
        ${a&&this._buscando(t)?this._buscaNada(t):g}`}_buscaNada(t,e="",a=()=>this._buscaLimpar(t)){return d`<div class="busca-nada" role="status" id=${e||g} ?hidden=${!!e}><p>${ps}</p><button type="button" class="btn outline" @click=${a}>${Ya("x")}Limpar</button></div>`}_buscaLimpar(t){let e={...this._busca||{}};delete e[t],this._busca=e}_buscaSaiu(){this._busca&&Object.keys(this._busca).length&&(this._busca={}),clearTimeout(this._realceT),this._realceQ="",ds(null,"")}_realcarDepois(t=""){let e=Te(t)?t:Object.values(this._busca||{}).find(a=>Te(a))||"";if(clearTimeout(this._realceT),!Te(e)){this._realceQ&&(this._realceQ="",ds(null,""));return}this._realceT=setTimeout(()=>{this._realceQ=e,ds(this.renderRoot,e)},hc)}_cfgPares(){this._cfgParesRaf||!this.renderRoot?.querySelector(".cfg-pares")||(this._cfgParesRaf=requestAnimationFrame(()=>{if(this._cfgParesRaf=0,this.renderRoot)for(let t of this.renderRoot.querySelectorAll(".cfg-pares"))mc(t)}))}_buscaCartoes(t,e){let a=[...t.querySelectorAll(".panel")].filter(i=>!i.parentElement.closest(".panel")),o=!1;for(let i of a)!this._buscando(e)||ir(i.textContent,this._busca[e])?(i.removeAttribute("data-busca-fora"),o=!0):i.setAttribute("data-busca-fora","");return o}};var hs=(s,t="")=>d`<svg class="i ${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${vt(ht[s]||ht.star||"")}</svg>`,fc=/(Q|More|Adding|Busy|Open|Shut)$|^(busy|err|erro|step|rec|shut|aberto|loading)$/,pr=`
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
`,dr=(s,t)=>JSON.stringify(t.map(e=>s?s[e]:void 0)),hr=s=>class extends s{_guardaAbriu(){let t=this._form;if(!this._sheet||!t||!this._guardaSalvar(this._sheet)){this._guarda=null;return}let e=Object.keys(t).filter(a=>!fc.test(a));this._guarda={sheet:this._sheet,chaves:e,sinal:dr(t,e)},this._sair=!1}_mudou(){let t=this._guarda;return!!(t&&this._sheet===t.sheet&&this._form&&dr(this._form,t.chaves)!==t.sinal)}_fechar(){if(this._mudou()){this._sair=!0,this.requestUpdate();return}this._closeSheet()}_guardaPop(){return this._guardaPula?(this._guardaPula=!1,this.requestUpdate(),!0):this._mudou()?this._sair?(this._sair=!1,this._guarda=null,!1):(this._guardaPula=!0,this._sair=!0,history.forward(),setTimeout(()=>{this._guardaPula&&(this._guardaPula=!1,this.requestUpdate())},800),!0):!1}_sairDescartar(){this._sair=!1,this._guarda=null,this._closeSheet()}async _sairSalvar(){this._sair=!1;let t=this._guardaSalvar(this._sheet);this.requestUpdate(),t&&typeof this[t]=="function"&&await this[t]()}_renderSair(){return!this._sair||!this._mudou()?g:d`<div class="sair-fundo" @click=${t=>{t.target===t.currentTarget&&(this._sair=!1,this.requestUpdate())}}>
        <div class="sair-caixa" role="alertdialog" aria-modal="true" aria-labelledby="sair-t">
          <div class="sair-cab"><span class="ic">${hs("circle-alert")}</span><h2 id="sair-t">Salvar as mudanças?</h2></div>
          <p>Você mudou e não salvou.</p>
          <div class="sair-bts">
            <button class="sair-descartar" @click=${()=>this._sairDescartar()}>${hs("x")}Descartar</button>
            <button class="sair-salvar" @click=${()=>this._sairSalvar()}>${hs("check")}Salvar</button>
          </div>
        </div>
      </div>`}};var gc=1e6;function ne(s){let t=qt(s);return t?[s.slice(0,t.len),s.slice(t.len)]:["",s]}var bc=s=>!ne(s)[1].replace(/^[\s•\-–*]+/,"").trim();function us(s,t){let[e,a]=[ne(s)[1],ne(t)[1]],o=Math.min(e.length,a.length);if(!o)return 0;let i=0;for(;i<o&&e[i]===a[i];)i++;let r=0;for(;r<o-i&&e[e.length-1-r]===a[a.length-1-r];)r++;return(i+r)/o}var ms=(s,t)=>us(s,t)>.5;function Ja(s,t){let e=[],a=(_,A,$)=>{let P=A-_;if(!P&&!$.length)return;if(P&&($.length===P||!$.length)){for(let S=0;S<P;S++)s[_+S]!==$[S]&&e.push([_+S,_+S+1,$.slice(S,S+1)]);return}let B=-1;if(P===1&&$.forEach((S,F)=>ms(s[_],S)&&(B<0||us(s[_],S)>us(s[_],$[B]))&&(B=F)),B<0)return e.push([_,A,$]);B&&e.push([_,_,$.slice(0,B)]),e.push([_,A,[$[B]]]),B+1<$.length&&e.push([A,A,$.slice(B+1)])},o=0,i=s.length,r=t.length;for(;o<i&&o<r&&s[o]===t[o];)o++;for(;i>o&&r>o&&s[i-1]===t[r-1];)i--,r--;let n=i-o,l=r-o;if(!n||!l||n*l>gc)return a(o,i,t.slice(o,r)),e;let c=l+1,p=new Uint16Array((n+1)*c);for(let _=n-1;_>=0;_--)for(let A=l-1;A>=0;A--)p[_*c+A]=s[o+_]===t[o+A]?p[(_+1)*c+A+1]+1:Math.max(p[(_+1)*c+A],p[_*c+A+1]);let h=0,u=0,b=0,x=0;for(;h<n&&u<l;)s[o+h]===t[o+u]?((h>b||u>x)&&a(o+b,o+h,t.slice(o+x,o+u)),b=++h,x=++u):p[(h+1)*c+u]>=p[h*c+u+1]?h++:u++;return a(o+b,i,t.slice(o+x,r)),e}function vc(s,t){let e=[],a=[],o=0,i=r=>{o>=r||(e.push(...a,...s.slice(o,r)),a=[],o=r)};for(let[r,n,l]of Ja(s,t))i(r),e.push(...s.slice(r,n)),o=n,a.push(...l);return i(s.length),[...e,...a]}function xc(s,t,e){let[,a]=ne(s),[o,i]=ne(t),[r,n]=ne(e);return i===a&&(n===a||ms(s,e))?o+n:n===a&&ms(s,t)?r+i:null}function _c(s,[t,e,a],[o,i,r]){if(t!==o||e!==i)return null;if(t===e||e-t===1&&bc(s[t]))return vc(r,a);if(a.length===r.length&&a.every((l,c)=>l===r[c]))return a;if(a.length===1&&r.length===1){let l=xc(s[t],a[0],r[0]);return l==null?null:[l]}let n=a.length?r.length?[]:a:r;return n.length===1&&ne(n[0])[1]===ne(s[t])[1]?[]:null}function Ka(s,t,e){if(t===e||s===e)return t;if(s===t)return e;let a=s.split(`
`),o=Ja(a,t.split(`
`)),i=Ja(a,e.split(`
`)),r=u=>u[0]===u[1],n=[],l=0,c=0,p=0,h=u=>{for(;l<u;)n.push(a[l++])};for(;c<o.length||p<i.length;){let u=o[c],b=i[p];if(u&&b&&(r(u)&&r(b)?u[0]===b[0]:u[0]<b[1]&&b[0]<u[1])){let _=_c(a,u,b);if(!_)return null;h(u[0]),n.push(..._),l=u[1],c++,p++;continue}let x=!b||u&&(u[0]<b[0]||u[0]===b[0]&&u[1]<b[1])?o[c++]:i[p++];h(x[0]),n.push(...x[2]),l=x[1]}return h(a.length),n.join(`
`)}function ur(s,t,e){let a=s.split(`
`),o=t.split(`
`),i=0,r=Math.max(0,Math.min(e,s.length));for(;r>a[i].length;)r-=a[i++].length+1;let n=i;for(let[c,p,h]of Ja(a,o)){if(c>i)break;if(p<=i){n+=h.length-(p-c);continue}if(!h.length){r=0;break}let u=Math.min(i-c,h.length-1);n+=u-(i-c);let b=a[i].slice(r);!h[u].startsWith(a[i].slice(0,r))&&h[u].endsWith(b)&&(r=h[u].length-b.length);break}if(n>=o.length)return t.length;let l=0;for(let c=0;c<n;c++)l+=o[c].length+1;return l+Math.min(r,o[n].length)}var wc=600,yc="Esta folha foi apagada em outro aparelho.",fs="Este bloco foi apagado em outro aparelho.",Ga="O que voc\xEA escreveu virou uma folha nova.",kc="Esta folha mudou em outro aparelho. Sua vers\xE3o virou uma folha nova.",mr="Sem conex\xE3o: a folha n\xE3o foi apagada",fr=`Os dados do MemorIA foram trocados em outro aparelho. ${Ga}`,bs="memoria.nao-salvo";function Xa(){try{let s=JSON.parse(localStorage.getItem(bs)||"{}");return s&&typeof s=="object"?s:{}}catch{return{}}}function gs(s){try{Object.keys(s).length?localStorage.setItem(bs,JSON.stringify(s)):localStorage.removeItem(bs)}catch{}}var gr=s=>class extends s{constructor(){super(),this._saving=new Map,this._base=new Map,this._antes=new Map,this._dropped=new Set,this._aReler=!1}_confirma(t){this._base.set(t.id,t.updated),this._antes.set(t.id,t.text)}_larga(t){let e=this._saving.get(t);e&&clearTimeout(e.timer),this._saving.delete(t),this._base.delete(t),this._antes.delete(t),this._esqueceAqui(t)}_isDirty(t){let e=this._saving.get(t);return!!(e&&(e.dirty||e.inflight||e.timer))}_porSalvar(t=()=>!0){return[...this._saving.keys()].map(e=>this._page(e)).filter(e=>e&&t(e)&&this._isDirty(e.id)&&e.text.trim()&&Xo(e.text)!==Xo(this._antes.get(e.id)))}_podeMandar(){return this._online&&!this._aReler}_guardaAqui(t){let e=this._page(t);if(!e)return;let a=this._saving.get(t),o={block:e.block,text:e.text,times:e.times||[],dur:e.dur||0,created:e.created};this._base.has(t)&&Object.assign(o,{base:this._base.get(t),antes:this._antes.get(t)}),a&&a.sentText!=null&&(o.foi=a.sentText),gs({...Xa(),[t]:o})}_esqueceAqui(t){let e=Xa();t in e&&(delete e[t],gs(e))}_semServidor(){this._aReler=!0;for(let t of this._saving.keys())this._isDirty(t)&&this._guardaAqui(t)}_mandaGuardadas(){for(let[t,e]of Object.entries(Xa())){if(this._saving.has(t))continue;let a=this._page(t);if(!e||typeof e.text!="string"||(a?a.text===e.text:!e.text.trim())){this._esqueceAqui(t);continue}if(a){a.text!==e.foi&&(this._base.set(t,e.base||0),this._antes.set(t,e.antes!=null?e.antes:e.foi)),this._putPage({...a,text:e.text}),this._queueSave(t,0);continue}let o={id:t,block:e.block,text:e.text,times:e.times||[],created:e.created,updated:Date.now(),...e.dur?{dur:e.dur}:{}};e.base==null&&this._block(e.block)?(this._putPage(o),this._queueSave(t,0)):(this._esqueceAqui(t),this._viraNova(o,`${this._porque(o)} ${Ga}`))}}_inkFocado(){let t=this.renderRoot&&this.renderRoot.activeElement;return t&&t.matches&&t.matches("textarea.ink")?t:null}_poeFolha(t){let e=this._page(t.id),a=e&&e.text!==t.text&&this._pad&&this._pad.page===t.id?this._inkFocado():null,[o,i]=a?[a.selectionStart,a.selectionEnd].map(n=>ur(e.text,t.text,this._absOf(a,n))):[];if(this._putPage(t),!a)return;if(this._spread()){this._caretAbs=o;return}let r=a.scrollTop;this.updateComplete.then(()=>{this._inkFocado()===a&&(a.setSelectionRange(o,i),a.scrollTop=r)})}_recebe(t){this._aReler=!1;let e=t.pages.filter(c=>!this._dropped.has(c.id)),a=new Map(e.map((c,p)=>[c.id,p])),o=new Set(t.blocks.map(c=>c.id)),i=[...this._saving.keys()].map(c=>this._page(c)).filter(c=>c&&this._isDirty(c.id)),r=this._porSalvar(),n=this._pad&&this._page(this._pad.page),l=[];for(let c of e)this._isDirty(c.id)||this._confirma(c);for(let c of i){let p=a.get(c.id);if(p==null){this._base.has(c.id)||!o.has(c.block)?l.push(c):e.push(c);continue}let h=e[p];(h.text===c.text||h.text===this._saving.get(c.id).sentText)&&this._confirma(h),e[p]={...h,text:c.text}}this._data={...t,pages:e},n&&!l.includes(n)&&!this._page(n.id)&&l.push(n);for(let c of l)this._saiu(c,r.includes(c))}_trocaTudo(t){let e=this._porSalvar();for(let a of[...this._saving.keys()])this._larga(a);this._dropped.clear(),this._base.clear(),this._antes.clear();for(let a of t.pages)this._confirma(a);return this._data=t,e.filter(a=>(this._page(a.id)||{}).text!==a.text)}_porque(t){return this._block(t.block)?yc:fs}_folhaSaiu(t){let e=this._page(t);e&&this._base.has(t)&&this._saiu(e,this._porSalvar().includes(e))}_saiu(t,e){let a=this._padAberto(t.id),o=a?this._ondeEscreve():null,i=e?this._viraNova(t,`${this._porque(t)} ${Ga}`,a?{acao:null}:{}):null;this._dropPageLocally(t.id),i&&a?this._continuaEm(i,o):!e&&a&&t.text.trim()&&this._showToast(this._porque(t))}_tiraBloco(t,e=!1){let a=this._block(t);if(!a)return;let o=this._pad&&this._pad.block===t?this._pad:null,i=this._ondeEscreve(),r=e?[]:this._porSalvar(p=>p.block===t),n=this._data.pages.filter(p=>p.block===t);this._data={...this._data,blocks:this._data.blocks.filter(p=>p.id!==t),pages:this._data.pages.filter(p=>p.block!==t)},this._sheet==="block"&&this._form&&this._form.id===t&&this._closeSheet();let l=null;for(let p of r){let h=!!o&&o.page===p.id,u=this._viraNova(p,`${fs} ${Ga}`,{bloco:a,...h?{acao:null}:{}});h&&(l=u)}for(let p of n)this._larga(p.id);if(!o)return;if(l)return this._continuaEm(l,i);let c=this._view().name;c==="block"?this._go("/blocos",!0):this._enterView(),!e&&!r.length&&(c==="block"||c==="now")&&this._showToast(fs)}_voltaBloco({block:t,pages:e,marks:a}){let o=new Set(e.map(i=>i.id));for(let i of e)this._dropped.delete(i.id),this._confirma(i);this._data={...this._data,pages:[...this._data.pages.filter(i=>!o.has(i.id)),...e],marks:{...this._data.marks||{},...a||{}}},this._putBlock(t)}_onInkText(t){let e=this._pad;if(!e)return;this._lastTyped=Date.now();let a=e.page!=="new"?this._page(e.page):null;if(a)this._putPage({...a,text:t});else{if(!t.trim())return;let o=Date.now();a={id:Xt(),block:e.block,text:t,times:[],created:o,updated:o},this._putPage(a),this._pad={...e,page:a.id},this._editing==="new"&&(this._editing=a.id)}this._queueSave(a.id)}_queueSave(t,e=wc){let a=this._page(t);a&&a.text.length>Vo&&this._reparte(a);let o=this._saving.get(t)||{timer:null,inflight:0,dirty:!1};o.dirty=!0,clearTimeout(o.timer),o.timer=setTimeout(()=>this._flushSave(t),e),this._saving.set(t,o),this._podeMandar()||this._guardaAqui(t)}_reparte(t){let e=this._padAberto(t.id)?this._ondeEscreve():null,a=Se(t.text),o=this._pagesOf(t.block).find(l=>oa(t,l)<0),i=o?Math.min(1,(o.created-t.created)/a.length):1,r=a.map(({de:l,texto:c},p)=>({de:l,folha:p?{id:Xt(),block:t.block,text:c,times:[],created:t.created+p*i,updated:Date.now()}:{...t,text:c}}));for(let l of r)this._putPage(l.folha);for(let l of r.slice(1))this._queueSave(l.folha.id,0);if(r.length>1&&this._showToast(`O texto n\xE3o cabe numa folha s\xF3: ficou em ${r.length} folhas seguidas.`),e==null)return;let n=r.findLast(l=>l.de<=e);this._continuaEm(n.folha,e-n.de)}async _flushSave(t){let e=this._saving.get(t);if(!e||(clearTimeout(e.timer),e.timer=null,!e.dirty))return;let a=this._page(t);if(!a)return this._larga(t);if(this._guardaAqui(t),e.inflight||!this._podeMandar())return;e.dirty=!1,e.caixas=!1;let o={id:t,text:a.text};this._base.has(t)?Object.assign(o,{base:this._base.get(t),antes:this._antes.get(t)}):Object.assign(o,{block:a.block,created:a.created,times:a.times||[],...a.dur?{dur:a.dur}:{}}),await this._manda(t,e,()=>this.api.savePage(o))}async _manda(t,e,a){e.sentText=this._page(t).text,e.inflight++;let o=null,i=null;try{o=await a()}catch(l){i=l}if(e.inflight--,this._saving.get(t)!==e)return;if(e.deleteAfter&&!e.inflight)return this._apagaLa(t,e.deleteAfter,i);if(i&&i.code==="gone")return e.dirty=!0,this._folhaSaiu(t);if(i&&i.code==="changed"&&i.page&&(this._showToast(i.message),o=i.page,i=null),e.inflight)return;if(i&&i.code==="conflict"&&i.page)return this._resolveConflict(t,i.page);if(i){e.dirty=!0,this._guardaAqui(t),i.code!=="disconnected"&&this._showToast(qe("N\xE3o consegui salvar a folha",i));return}let r=this._page(t),n=r.text===e.sentText?o.text:Ka(e.sentText,r.text,o.text);if(n==null)return this._resolveConflict(t,o);if(this._confirma(o),e.sentText=null,this._poeFolha({...o,text:n,times:r.times,block:r.block}),n!==o.text){e.timer||this._queueSave(t,200);return}clearTimeout(e.timer),this._saving.delete(t),this._esqueceAqui(t)}async _tickLine(t,e){let a=this._page(t),o=a?a.text.split(`
`)[e]:null,i=o==null?null:qt(o);if(!i)return;this._haptic("light"),this._putPage({...a,text:Bi(a.text,e)});let r=this._saving.get(t)||{timer:null,inflight:0,dirty:!1};if(!this._podeMandar()||!this._base.has(t)||r.dirty||r.timer||r.inflight&&!r.caixas)return this._queueSave(t,300);r.caixas=!0,this._saving.set(t,r),this._guardaAqui(t),await this._manda(t,r,()=>this.api.checkLine(t,e,o.slice(i.len),!i.done))}_padAberto(t){return!!(this._pad&&this._pad.page===t&&["block","now"].includes(this._view().name))}_ondeEscreve(){let t=this._inkFocado();return t?this._absOf(t,t.selectionStart):null}async _continuaEm(t,e){if(this._pad&&this._pad.block===t.block?this._pad={...this._pad,page:t.id}:await this._openPage(t.block,t.id),e==null)return;this._editing=t.id,this._spread()&&(this._caretAbs=e),await this.updateComplete;let a=this._inkFocado()||this.renderRoot.querySelector(".pad textarea.ink");!a||this._spread()||(a!==this._inkFocado()&&a.focus({preventScroll:!0}),a.setSelectionRange(e,e),this._scrollToCaret(a,e))}_viraNova(t,e,{acao:a,bloco:o}={}){let i=this._block(t.block)||this._blocks().find(l=>this._mine(l))||this._blocks()[0];if(!i){let{name:l="Novo bloco",color:c,paper:p}=o||{};return this.api.saveBlock({name:l,color:c,paper:p}).then(h=>(this._putBlock(h),this._viraNova(t,e))).catch(()=>gs({...Xa(),[t.id]:{block:"",text:t.text,created:t.created}})),null}let r=Date.now(),n={id:Xt(),block:i.id,text:t.text,times:[],created:r,updated:r};return this._putPage(n),this._queueSave(n.id,0),this._showToast(e,a===void 0?{label:"Ver",run:()=>this._openPage(n.block,n.id)}:a),n}_resolveConflict(t,e){let a=this._page(t),o=this._padAberto(t),i=o?this._ondeEscreve():null;if(this._larga(t),this._confirma(e),!a.text.trim()||a.text===e.text)return this._poeFolha(e);let r=o?{label:"Ver a outra",run:()=>this._openPage(e.block,t)}:void 0,n=this._viraNova({...a,block:e.block},kc,{acao:r});this._putPage(e),n&&o&&this._continuaEm(n,i)}async _savePageMeta(t,e){let a=this._page(t);if(!a)return null;let o=Object.fromEntries(Object.keys(e).map(r=>[r,a[r]]));if(this._putPage({...a,...e}),!this._base.has(t)&&!this._podeMandar())return this._queueSave(t),this._page(t);let i=this._saving.get(t);i&&(i.timer||i.dirty)&&await this._flushSave(t);try{let r=await this.api.savePage({id:t,...this._base.has(t)?{}:{block:a.block,text:a.text,created:a.created},...e}),n=this._page(t);return n&&this._isDirty(t)?this._putPage({...r,text:n.text}):n&&(this._confirma(r),this._poeFolha(r)),r}catch(r){let n=this._page(t);return n&&this._putPage({...n,...o}),this._showToast(`N\xE3o consegui salvar: ${r.message}`),null}}_dropPageLocally(t){let e=this._page(t);if(this._larga(t),e&&this._removePage(t),!this._pad||this._pad.page!==t)return;let a=this._pagesOf(this._pad.block),o=e?a.filter(i=>oa(i,e)<0):a;this._pad={...this._pad,page:o.length?o[o.length-1].id:a.length?a[0].id:"new"}}_deletePage(t,e=!1){let a=this._saving.get(t),o={page:this._page(t),base:this._base.get(t),antes:this._antes.get(t),calada:e},i=this._base.has(t);return i&&!this._online?(e||this._showToast(mr),!1):(this._dropped.add(t),this._dropPageLocally(t),a&&a.inflight?(a.deleteAfter=o,this._saving.set(t,a)):i&&this._apagaLa(t,o),!0)}async _apagaLa(t,e,a=null){if(this._saving.delete(t),!(a&&e.base==null))try{await this.api.deletePage(t)}catch(o){if(!this._dropped.delete(t))return;this._putPage(e.page),e.base!=null&&this._confirma({id:t,updated:e.base,text:e.antes}),e.page.text!==e.antes&&this._queueSave(t),e.calada||this._showToast(o.code==="disconnected"?mr:`N\xE3o consegui apagar a folha: ${o.message}`)}}async _desfazApagar(t){let e=this._saving.get(t.id);e&&(e.deleteAfter=null);let a=(this._data.marks||{})[t.id];if(this._dropped.delete(t.id),this._putPage(t),this._queueSave(t.id,0),this._setPad({block:t.block,page:t.id}),!!a&&(await this._flushSave(t.id),this._base.has(t.id)))for(let o of a.lines)this.api.markLine(t.id,a.at,o,!0).catch(()=>{})}_leave(t){if(!t||!t.page||t.page==="new")return;let e=this._page(t.page);e&&(!e.text.trim()&&!(e.times||[]).length?this._deletePage(e.id,!0):this._saving.has(e.id)&&this._flushSave(e.id))}};var ia=200,br=20,$c=20,Ac=1600,Za=150,vs=300,Qa="memoria.buscar.pessoa",xs="memoria.buscar.categoria",_s="memoria.buscar.arquivados",Sc="memoria.buscar.filtros",vr="memoria.buscar.agrupar",xr="memoria.buscar.agrupar.fechado",_r="memoria.buscar.grupos",Mc={},Gt=(s,t="")=>Mc[`${s} ${t}`]||=yi`<svg class="i ${Ro(t)}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${Ro(ht[s]||ht.notebook)}</svg>`,wr=new WeakMap;function ks(s,t,e){let a=wr.get(s);return a||wr.set(s,a={}),t in a?a[t]:a[t]=e(s.text||"")}var kr=s=>yt(s).replace(/\s+/g," ").trim(),ws=(s,t)=>s.length<=t?s:`${s.slice(0,Math.max(s.lastIndexOf(" ",t),0)||t)}\u2026`,$s=s=>ks(s,"primeira",t=>{let e=t.split(`
`).reduce((o,i)=>o||kr(i),"");if(e.length<=Za)return[e,e.length];let a=e.slice(0,Za+1).match(/^.{40,}?[.!?…](?=\s)/);return[e,a?a[0].length:Math.max(e.lastIndexOf(" ",Za),0)||Za]});function to(s){let[t,e]=$s(s);return t.slice(0,e)}var Cc=s=>ks(s,"resto",t=>{let[e,a]=$s(s);return[e.slice(a).trim(),...t.split(`
`).map(kr).filter(Boolean).slice(1)].filter(Boolean).join(" \xB7 ")});function Ec(s,t){let[e,a]=$s(s);if(!t)return ws(e.slice(a).trim(),vs);let o=Cc(s),i=Wo(o,t,to(s));return i<=60?ws(o,vs):`\u2026${ws(o.slice(Math.min(i,o.indexOf(" ",i-40)+1)),vs)}`}var qc=(s,t)=>s.flatMap(e=>t(e).map(a=>({b:e,p:a}))).sort((e,a)=>+!!e.b.archived-+!!a.b.archived||a.p.updated-e.p.updated||a.p.created-e.p.created),$r=s=>ks(s,"dobrado",Vt);function Tc(s,t){let e=Vt(t);if(!e)return s;let a=e.split(" "),o=new Map,i=[[],[],[],[],[],[]];for(let r of s){if(!o.has(r.b)){let p=Vt(r.b.name);o.set(r.b,a.filter(h=>!p.includes(h)))}let n=$r(r.p),l=o.get(r.b),c=Uo(n,e)||(l.length<a.length&&l.every(p=>n.includes(p))?0:-1);c>=0&&i[(r.b.archived?3:0)+2-c].push(r)}return i.flat()}function Oc(s,t={}){let e=ia;return s.map(a=>{let o=a.fechado?0:a.folhas.length,[i=0,r=o]=t[a.id]||[],n=Math.min(o,Math.max(i,e,$c));return e=Math.max(0,e-n),n>=r?[o,o]:[n,Math.min(r,o)]})}function yr(s,t,e){let a=[];for(let o=t;o<e;){let i=Math.floor(o/br),r=Math.min(e,(i+1)*br);a.push({n:i,folhas:s.slice(o,r)}),o=r}return a}function ys(s,t){let e=[],a=0;for(let[o,i]of t?Xi(s,t):[])o>a&&e.push(s.slice(a,o)),e.push(d`<mark>${s.slice(o,i)}</mark>`),a=i;return a<s.length&&e.push(s.slice(a)),e}var Ar=s=>class extends s{connectedCallback(){super.connectedCallback(),this._folhasTecla=this._folhasTecla||(t=>this._folhasFim(t)),window.addEventListener("keydown",this._folhasTecla,!0)}disconnectedCallback(){clearTimeout(this._folhasLendo),window.removeEventListener("keydown",this._folhasTecla,!0),super.disconnectedCallback()}_renderSearch(){let t=this._allBlocks(),e=(u,b)=>d`<section class="page">${this._renderHead("Folhas",null)}${this._vazia("file-text","Nenhuma folha",d`<p>${u}</p>`,b,!0)}</section>`;if(!t.length)return e("Cada folha fica dentro de um bloco. Crie o primeiro.",!0);if(!this._data.pages.length)return e("Toque em Adicionar para escrever a primeira.",!1);let a=this._query.trim(),o=this._shelfWho(Qa),i=this._comArquivados(),r=this._searchCat(),n=this._vistos(o,i),l=n.filter(u=>!r||(r==="sem"?!this._cat(u.category):u.category===r)),c=this._folhasDaTela(l,a),p=this._buscaAgrupar(),h=this._buscaComo(p);return d`
        <section class="page">
          ${this._renderHead("Folhas",null)}
          <div class="busca-linha">
            <label class="search-box">
              ${Gt("search")}
              <input type="search" placeholder="Procurar" .value=${this._query} @input=${u=>this._query=u.target.value} enterkeyhint="search" aria-label="Procurar nas folhas" /><kbd aria-hidden="true">/</kbd>
              ${this._query?d`<button class="icon-btn" @click=${()=>this._query=""} aria-label="Limpar">${Gt("x")}</button>`:g}
            </label>
            <button type="button" class="dobrar-tudo" data-cabecas=".shelf-grp > .grp-h" data-escopo=".page" data-min="1" hidden></button>
          </div>
          ${this._renderSearchFilters(o,this._catsFiltro(n),r,i,c.length?this._renderBuscaAgrupar(p,h):g)}
          ${c.length?this._renderFolhas(this._folhasGrupos(l,c,h),c.length,a,[h,o,r,i]):a?this._buscaNada("","",()=>this._query=""):this._data.pages.every(u=>(this._block(u.block)||{archived:!0}).archived)?this._semBlocos("Todas as folhas est\xE3o em blocos arquivados.","Incluir arquivados","archive",{[_s]:!0}):this._semBlocos("Nenhuma folha com esses filtros.","Limpar filtros","x",{[Qa]:"*",[xs]:""})}
        </section>
      `}_folhasDaTela(t,e){let a=this._folhasMemo,o=a&&a.data===this._data&&a.blocos.length===t.length&&a.blocos.every((n,l)=>n===t[l]),i=o?a.todas:qc(t,n=>this._pagesOf(n.id));o||this._folhasLe(i);let r=o&&a.q===e?a.folhas:Tc(i,e);return this._folhasMemo={data:this._data,blocos:t,todas:i,q:e,folhas:r},r}_folhasLe(t,e=0){clearTimeout(this._folhasLendo),!(e>=t.length)&&(this._folhasLendo=setTimeout(()=>{for(let a of t.slice(e,e+300))$r(a.p);this._folhasLe(t,e+300)},20))}_folhasGrupos(t,e,a){let o=new Set(nt.get(_r,[])||[]),i=l=>({...l,id:`${a}:${l.k||"-"}`,fechado:o.has(`${a}:${l.k||"-"}`)});if(!a)return[{...i({k:"",nome:"Folhas",ic:"file-text"}),folhas:e}];let r=this._shelfGroups(t,a).map(l=>({...i(l),folhas:[]})),n=new Map(r.flatMap(l=>l.blocks.map(c=>[c.id,l])));for(let l of e)n.get(l.b.id).folhas.push(l);return r.filter(l=>l.folhas.length)}_renderFolhas(t,e,a,o){let i=JSON.stringify([a,...o]);(!this._folhasAlcance||this._folhasAlcance.chave!==i)&&(this._folhasAlcance={chave:i,linhas:{}});let r=Oc(t,this._folhasAlcance.linhas),n=new Date(this._now),l=c=>d`<div class="fatia">${bi([a,this._dark,n.toDateString(),...c.folhas.flatMap(p=>[p.p,p.b])],()=>Pt(c.folhas,p=>p.p.id,p=>this._linhaFolha(p,a,n)))}</div>`;return d`<div class="sel-head"><span class="sel-n">${a?rt(e,"folha encontrada","folhas encontradas"):rt(e,"folha","folhas")}</span></div>
        ${Pt(t,c=>c.id,(c,p)=>{let[h,u]=r[p],b=c.cor?Rt(ft(c.cor)||ft("grafite"),this._dark):"";return d`<section class="shelf-grp ${c.fechado?"shut":""}" data-grupo=${c.id}>
              <button type="button" class="grp-h" style=${b} tabindex="-1" aria-expanded=${c.fechado?"false":"true"} @click=${x=>this._dobraGrupo(_r,c.id,x.currentTarget)}>
                <span class="tile">${Gt(c.ic)}</span><span class="grp-t"><b>${c.nome}</b><span class="grp-n">${rt(c.folhas.length,"folha","folhas")}</span></span>${Gt("chevron-down","seta")}
              </button>
              ${c.fechado?g:d`<div class="panel shelf-list" data-resultados>
                    ${Pt(yr(c.folhas,0,h),x=>x.n,l)}
                    ${h<u?d`<div class="faltam" data-ate=${h} data-de=${u}></div>`:g}
                    ${Pt(yr(c.folhas,u,c.folhas.length),x=>x.n,l)}
                  </div>`}
            </section>`})}`}_linhaFolha({b:t,p:e},a,o){let i=to(e),r=Ec(e,a);return d`<button class="row block-row folha" data-resultado data-folha=${e.id} @click=${n=>this._abreFolha(t,e,a,n.currentTarget)}>
        <span class="tile" style=${this._cv(t)}>${Gt("notebook")}</span>
        <span class="grow">
          <span class="label">${i?ys(i,a):"Folha em branco"}</span>
          ${r?d`<span class="hint trecho">${ys(r,a)}</span>`:g}
          <span class="hint onde"><span>${ys(t.name,a)}</span><span> · ${Wa(e.updated,o)}${t.archived?" \xB7 arquivado":""}</span></span>
        </span>
        ${Gt("chevron-right","chev")}
      </button>`}_abreFolha(t,e,a,o){this._achada=a?e.id:"",this._folhasDeixou={id:e.id,y:o.getBoundingClientRect().top},this._openPage(t.id,e.id)}async _folhasNoLugar(){let t=this._folhasDeixou;this._folhasDeixou=null,await this.updateComplete;let e=t&&this.renderRoot.querySelector(`.folha[data-folha="${t.id}"]`);if(!e)return;let a=()=>this.renderRoot.querySelector("main")?.scrollBy({top:e.getBoundingClientRect().top-t.y,behavior:"instant"});a(),requestAnimationFrame(()=>requestAnimationFrame(a))}_folhasVigia(){this._folhasOlho&&this._folhasOlho.disconnect(),this._folhasOlho=null;let t=this.renderRoot.querySelectorAll(".faltam");if(t.length){this._folhasOlho=new IntersectionObserver(e=>this._folhasPerto(e.filter(a=>a.isIntersecting).map(a=>a.target)),{root:this.renderRoot.querySelector("main"),rootMargin:`${Ac}px 0px`});for(let e of t)this._folhasOlho.observe(e)}}_folhasPerto(t){if(!t.length||!this._folhasAlcance)return;let e=this.renderRoot.querySelector("main"),a=r=>r.getBoundingClientRect().top,o=null;for(let r of t){let n=a(r)<a(e);n&&(o=r.nextElementSibling?r.nextElementSibling.firstElementChild:r.closest(".shelf-grp").nextElementSibling),this._folhasEntram(r,n)}if(!o||CSS.supports("overflow-anchor","auto"))return;let i=a(o);this.updateComplete.then(()=>e.scrollBy({top:a(o)-i,behavior:"instant"}))}_folhasEntram(t,e){let{ate:a,de:o}=t.dataset;this._folhasAlcance.linhas[t.closest(".shelf-grp").dataset.grupo]=e?[Number(a),(Math.ceil(o/ia)-1)*ia]:[(Math.floor(a/ia)+1)*ia,Number(o)],this.requestUpdate()}async _folhasFim(t){let e=t.key==="End"?this.renderRoot&&this.renderRoot.activeElement:null;if(!e||!e.matches(".folha"))return;let a=this.renderRoot.querySelectorAll(".shelf-grp:not(.shut)"),o=a[a.length-1].querySelector(".faltam");if(!o)return;t.preventDefault(),t.stopImmediatePropagation(),o.nextElementSibling||this._folhasEntram(o,!0),await this.updateComplete;let i=this.renderRoot.querySelectorAll(".folha");i[i.length-1].focus()}_searchCat(){return this._catEscolhida(xs,this._vistos(this._shelfWho(Qa),this._comArquivados()))}_comArquivados(){return nt.get(_s,!1)===!0&&this._allBlocks().some(t=>t.archived)}_renderSearchFilters(t,e,a,o,i=g){let r=this._allBlocks().some(c=>c.archived),n=this._whoOn()||e.length||r;if(!n&&i===g)return g;let l=[this._filtrosVal(t,a),o?"Com arquivados":""].filter(Boolean).join(", ")||"Todas as folhas";return d`<div class="panel alto-lista">${n?this._renderFiltros("filtros",Sc,l,d`${this._renderWhoChips(t,Qa)}
              ${this._renderCatChips(e,a,xs)}
              ${r?this._renderArquivados(o,()=>{this._haptic("light"),nt.set(_s,!o),this.requestUpdate()}):g}`):g}${i}</div>`}_buscaAgrupar(){return[...this._catsOn()&&this._cats().length?[["cat","Categoria","tag"]]:[],...this._whoOn()?[["quem","De quem \xE9","user-round"]]:[],...this._invAgrupar(),["nenhum","Nenhum","layout-grid"]]}_buscaComo(t=this._buscaAgrupar()){let e=nt.get(vr,"")||"";return e!=="nenhum"&&t.some(([a])=>a===e)?e:""}_renderBuscaAgrupar(t,e){if(t.length<2)return g;let a=sa(nt.get(xr)),o=e||"nenhum",i=t.find(([r])=>r===o)[1];return d`<div class="agrupar ${a?"fechado":""}">
        <button type="button" class="agrupar-l" id="buscar-agrupar" tabindex="-1" aria-expanded=${a?"false":"true"} @click=${()=>(nt.set(xr,!a),this.requestUpdate())}>${Gt("layers","lbl-ic")}<span>Agrupar por</span>${a?d`<span class="agrupar-val">· ${i}</span>`:g}${Gt("chevron-down","seta")}</button>
        ${a?g:d`<div class="seg agrupar-seg" role="radiogroup" aria-labelledby="buscar-agrupar" style="--n:${t.length}">
              ${t.map(([r,n,l])=>d`<button type="button" class=${o===r?"on":""} role="radio" aria-checked=${o===r?"true":"false"} @click=${()=>{this._haptic("light"),nt.set(vr,r),this.requestUpdate()}}>${Gt(l)}<span>${n}</span></button>`)}
            </div>`}
      </div>`}};var eo=s=>d`<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${vt(ht[s])}</svg>`,ao=s=>String(s).padStart(2,"0"),Dc=s=>{let t=new Date(s);return`${ao(t.getDate())}/${ao(t.getMonth()+1)}/${t.getFullYear()}, ${ao(t.getHours())}:${ao(t.getMinutes())}`},Sr=s=>class extends s{_dadosMudou(t){!t&&!this._dados||(this._dados=t,this.requestUpdate())}_dadosNaoAbriu(){return!!(this._dados&&this._dados.nao_abriu)}_administra(){return!0}_dadosFaixa(){let t=this._dados||{},e=t.nao_abriu?"O que voc\xEA mudar agora n\xE3o fica guardado: os dados n\xE3o abriram.":t.falha==="cheio"?"O disco do Home Assistant est\xE1 cheio: o que voc\xEA mudar agora n\xE3o fica guardado. Apague backups antigos em Configura\xE7\xF5es \u203A Sistema \u203A Backups.":t.falha?"N\xE3o consegui guardar o que mudou. Tento de novo sozinho.":"";return e?d`<div class="offline" role="alert">${eo("triangle-alert")}<span>${e}</span></div>`:g}_dadosCard(t=!1){let e=this._dados||{},a=this._administra(),o=i=>this._secHead("triangle-alert","Os dados n\xE3o abriram",i);return e.nao_abriu?d`<div class="panel dados-aviso">
          ${o(`N\xE3o consegui abrir os dados guardados. Nada foi apagado. ${a?"Restaure um backup ou importe um arquivo.":"Quem administra o Home Assistant pode restaurar uma vers\xE3o."}${t?" At\xE9 l\xE1, o Exportar e o Criar backup ficam desligados, para n\xE3o guardar uma casa vazia.":""}`)}
          ${t||!a?g:d`<div class="btn-row sec-actions"><button class="btn outline sm" @click=${()=>this._openBackups()}>${eo("archive-restore")}Ver backups</button></div>`}
        </div>`:!e.voltou||t?g:d`<div class="panel dados-aviso">
        ${o(`O arquivo dos dados estragou. Voltei \xE0 vers\xE3o de ${Dc(e.voltou)}. O que mudou depois dela se perdeu.`)}
        <div class="btn-row sec-actions ${a?"two":""}">
          <button class="btn outline sm" @click=${()=>this._dadosEntendi()}>${eo("check")}Entendi</button>
          ${a?d`<button class="btn outline sm" @click=${()=>this._openVersions()}>${eo("archive-restore")}Ver versões</button>`:g}
        </div>
      </div>`}_dadosEntendido(){return this.api.dadosEntendi()}async _dadosEntendi(){try{await this._dadosEntendido()}catch(t){this._showToast(t.message)}}},Mr=`
  .dados-aviso .mais-ic { background: var(--rv-late-soft); color: var(--rv-late); }
  .dados-aviso .sec-actions { display: grid; grid-template-columns: 1fr; gap: 8px; }
  .dados-aviso .sec-actions.two { grid-template-columns: 1fr 1fr; }
  .dados-aviso .sec-actions .btn { width: 100%; min-width: 0; min-height: 50px; padding: 0 10px; font-size: 15px; justify-content: center; }
  @media (min-width: 1000px) {
    .dados-aviso .sec-actions { grid-template-columns: 280px; justify-content: end; }
    .dados-aviso .sec-actions.two { grid-template-columns: 280px 280px; }
    .cfg-pares .dados-aviso { grid-column: 1 / -1; } /* na aba Dados, a largura toda: \xE9 sobre os cart\xF5es de baixo */
  }
`;var Cr=s=>d`<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${vt(ht[s])}</svg>`,Er=(s,t=[])=>d`<div class="panel comeco"><div>
  <div class="mais-head"><span class="mais-ic" aria-hidden="true">${Cr("flag")}</span><h2>Vamos começar</h2></div>
  <p class="panel-lead">${s}</p>
  ${t.length?d`<div class="comeco-acts">${t.map(([e,a,o,i="outline"])=>d`<button type="button" class="btn ${i}" @click=${o}>${Cr(e)}${a}</button>`)}</div>`:g}
</div></div>`,qr=`
  .comeco .panel-lead { margin: 0 0 16px; }
  .comeco-acts { display: grid; grid-template-columns: minmax(0, 1fr); gap: 8px; padding-bottom: 16px; }
  .comeco-acts > .btn { width: 100%; min-width: 0; margin: 0; }
  @media (min-width: 1000px) {
    .comeco-acts { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .comeco-acts:not(.sc-linha) > :first-child:nth-last-child(odd) { grid-column: 1 / -1; }
  }
`;var Pc=":scope > .flabel, :scope > .flabel-row > .flabel";var so=s=>(s||"").replace(/\s+/g," ").trim(),Rc="small, .pick-sub, .sub, .imp-sub, .badge, .count",oo=s=>so([...s.childNodes].filter(t=>t.nodeType===3||t.nodeType===1&&!t.matches(Rc)).map(t=>t.textContent).join(" "));function Fc(s){let t=n=>n.closest(".field")===s&&!n.closest(".flabel, .flabel-row, [data-do-outro]"),e=[...s.querySelectorAll(".eq-sel .eq-tx > b")].filter(t).map(oo).filter(Boolean);if(e.length)return e.length===1?e[0]:s.getAttribute("data-varios")||"V\xE1rios equipamentos";let a=[...s.querySelectorAll("input[type='checkbox']")].filter(n=>t(n)&&n.checked).map(n=>n.getAttribute("aria-label")||oo(n.closest(".row, li, label")||n)),o=[...s.querySelectorAll(".on, .sel, [aria-pressed='true'], [aria-checked='true'], [aria-selected='true']")].filter(n=>t(n)&&n.matches("button, [role='radio'], [role='checkbox'], [role='option'], .pick, .pk, .chip, .swatch, .sw")).map(n=>n.getAttribute("data-valor")||oo(n)||n.getAttribute("title")||n.getAttribute("aria-label")||"").concat([...s.querySelectorAll(".time-chip")].filter(t).map(oo)).concat(a).filter(Boolean);if(o.length)return[...new Set(o)].join(", ");let i=[...s.querySelectorAll("textarea, input:not([type='checkbox']):not([type='radio']):not([type='file']):not([type='hidden']):not([type='range']), select")].filter(t).map(n=>n.tagName==="SELECT"?(n.selectedOptions[0]||{}).textContent:(n.value||"").split(`
`)[0]).map(so).filter(Boolean);return i.length?i.join(" "):[...s.querySelectorAll(".pickf .pf-v")].filter(t).map(n=>so(n.textContent)).filter(n=>n&&!/^--/.test(n)).join(" at\xE9 ")||s.getAttribute("data-vazio")||""}var zc=/^(notas?|observaç|lista|cor\b|fotos?|descriç|data|hora|dose|frequência|zona|duraç|pessoa|repetiç|categoria|opç)/i;function Ic(s){let t=so(s);return/^categoria/i.test(t)?"Sem categoria":/^quem\b/i.test(t)?"Ningu\xE9m":zc.test(t)?"Nenhuma":"Nenhum"}function As(s){if(!(!s||!s.querySelectorAll))for(let t of s.querySelectorAll(".sheet .field.dobravel")){let e=t.querySelector(Pc);if(!e)continue;let a=e.querySelector(".fl-val")?"":Fc(t)||Ic(e.textContent),o=a.length>160?a.slice(0,159)+"\u2026":a;o?e.getAttribute("data-val")!==o&&e.setAttribute("data-val",o):e.hasAttribute("data-val")&&e.removeAttribute("data-val")}}var Tr="./fonts/barlow-400.woff2";var Or="./fonts/barlow-500.woff2";var Dr="./fonts/barlow-600.woff2";var Pr="./fonts/barlow-condensed-500.woff2";var Rr="./fonts/barlow-condensed-600.woff2";var Fr="./fonts/barlow-condensed-700.woff2";var zr="./fonts/caveat-var.woff2";var Ir='system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',Nr=`"MM Barlow", ${Ir}`,Lr=`"MM Barlow Condensed", ${Ir}`,jr='"MM Caveat", "Segoe Print", "Bradley Hand", cursive';function Br(){if(document.getElementById("memoria-fonts"))return;let s=(e,a,o)=>`@font-face{font-family:"${e}";src:url(${JSON.stringify(a)}) format("woff2");font-weight:${o};font-style:normal;font-display:swap}`,t=document.createElement("style");t.id="memoria-fonts",t.textContent=[s("MM Barlow",Tr,400),s("MM Barlow",Or,500),s("MM Barlow",Dr,"600 900"),s("MM Barlow Condensed",Pr,500),s("MM Barlow Condensed",Rr,600),s("MM Barlow Condensed",Fr,"700 900"),s("MM Caveat",zr,"400 700")].join(`
`),document.head.appendChild(t)}var Hr=me`
  :host {
    --rv-body: ${$t(Nr)};
    --rv-display: ${$t(Lr)};
    --mm-hand: ${$t(jr)};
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
    --rv-r-card: 20px; /* os cantos dos 8 apps (o dono: "Igualar nos 8"): o cartão */
    --rv-r-ctl: 12px; /* o botão, a escolha e o campo */
    --rv-bg: var(--ha-bg-light, #fafafa);
    --rv-surface: var(--ha-card-light, #ffffff);
    --rv-surface-2: color-mix(in srgb, var(--rv-surface) 95%, var(--rv-text));
    --rv-line: color-mix(in srgb, var(--rv-surface) 91%, var(--rv-text));
    --rv-line-strong: color-mix(in srgb, var(--rv-surface) 81%, var(--rv-text));
    --rv-text: #1f1a26;
    --rv-text-2: #453d4f;
    --rv-muted: #5f5869; /* a auditoria UX de 9/12: 4,5:1 também sobre o cinza dos campos */
    --rv-faint: #a69eb2; /* só ícones e traços: como letra não se lê (2,2 de contraste) */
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
    border-radius: var(--rv-r-card);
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
    border-radius: var(--rv-r-ctl);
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
    border-radius: var(--rv-r-ctl);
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
    color: var(--rv-muted);
  }
  .add-btn {
    width: 42px;
    height: 42px;
    border-radius: var(--rv-r-ctl);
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
    color: var(--rv-muted);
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
  /* o que se procurou, nas linhas de Folhas: a mesma marca da busca das outras telas (o ::highlight do busca.js) */
  mark {
    background: color-mix(in srgb, var(--rv-accent) 26%, var(--rv-surface));
    color: inherit;
    text-decoration: underline 2px var(--rv-accent);
    text-underline-offset: 2px;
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
    border-radius: var(--rv-r-ctl);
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
    border-radius: var(--rv-r-ctl);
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
    border-radius: var(--rv-r-ctl);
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
  .panel > .bl-linha:first-child > .row,
  .panel > .fatia:first-child > .row:first-child {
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
  .row .hint.view-hint {
    white-space: normal;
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
    border-radius: var(--rv-r-ctl);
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
  /* 1.121.0: o nome do grupo inteiro; quando a maior palavra dele não cabe ao lado da contagem, ela desce para a linha de baixo */
  .shelf-grp > .grp-h .grp-t {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    column-gap: 12px;
  }
  .shelf-grp > .grp-h b {
    flex: 1 1 min-content;
    min-width: 0;
    max-width: 100%;
    font-family: var(--rv-display);
    font-size: 20px;
    font-weight: 600;
    line-height: 1.2;
    overflow-wrap: break-word;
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
    border-radius: var(--rv-r-card);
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
    border-radius: var(--rv-r-ctl);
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
    overflow-wrap: break-word;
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
  /* 1.122.0 (o dono: "os menus dos 8 apps com opção de retrair o menu da direita quando aberto em tela grande"): o nome do app e o
     botão que recolhe a barra do lado. Recolhida (.lado-curto, só no computador), ficam os ícones, com o nome da tela na dica, e o
     número no canto do ícone; as listas, o Procurar e a versão voltam com a barra aberta */
  .side-alto {
    display: flex;
    align-items: center;
    gap: 4px;
    padding-bottom: 8px;
  }
  .side-alto > .side-brand {
    flex: 1;
    min-width: 0;
    padding: 4px 10px;
  }
  .side-dobra {
    display: grid;
    place-items: center;
    flex: none;
    width: 40px;
    height: 40px;
    padding: 0;
    border: 0;
    background: none;
    cursor: pointer;
    border-radius: 10px;
    color: var(--rv-muted);
  }
  .side-dobra .i {
    width: 20px;
    height: 20px;
  }
  @media (min-width: 1000px) {
    :host([lado-curto]) {
      --rv-side-w: 72px;
    }
    :host([lado-curto]) .side {
      padding-left: 14px;
      padding-right: 13px;
    }
    :host([lado-curto]) .side > :not(.side-alto, .side-nav) {
      display: none;
    }
    :host([lado-curto]) .side-alto {
      flex-direction: column;
    }
    :host([lado-curto]) .side-alto > .side-brand {
      flex: none;
      width: auto;
      padding: 4px 0;
    }
    :host([lado-curto]) .side-brand .app-ic {
      display: block;
      margin: 0;
    }
    :host([lado-curto]) .side-link {
      position: relative;
      justify-content: center;
      padding: 8px 0;
    }
    :host([lado-curto]) .side-link > span:not(.side-badge) {
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip-path: inset(50%);
      white-space: nowrap;
    }
    :host([lado-curto]) .side-link > .side-badge {
      position: absolute;
      top: 0;
      left: calc(50% + 2px);
      margin: 0;
      box-shadow: 0 0 0 2px var(--rv-bg);
    }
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
    :host(:not([full])) .shelf-grp > .panel.shelf-list:not(:has(> .fatia)),
    :host(:not([full])) .fatia {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      column-gap: 28px;
      align-content: start;
    }
    :host(:not([full])) .shelf-grp > .panel.shelf-list > .row,
    :host(:not([full])) .fatia > .row,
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
    scroll-padding: 76px 0 96px; /* o campo com o cursor nunca fica atrás do título nem do pé, que são fixos */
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
    border-radius: var(--rv-r-ctl);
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
  /* 1.127.0 (a ideia «Adicionar e Salvar sempre à vista»): o pé da janela fica preso embaixo, com o fundo dela, e o que rola
     passa por trás. Os 22 px de baixo da janela vão para dentro dele: o grudado conta a partir deles, como no título */
  .sheet > .sheet-actions {
    position: sticky;
    bottom: calc(-22px - env(safe-area-inset-bottom, 0px));
    z-index: 3;
    margin: 8px -20px calc(-22px - env(safe-area-inset-bottom, 0px));
    padding: 0 20px calc(22px + env(safe-area-inset-bottom, 0px));
    background: var(--rv-surface);
    /* o respiro em cima dos botões é uma sombra: o vão até o último campo continua o de sempre (18 px) */
    box-shadow: 0 -12px 0 var(--rv-surface), 0 -13px 0 transparent;
  }
  /* a linha em cima do pé, como a do título, só enquanto há mais coisa para baixo (onde o navegador sabe contar a rolagem) */
  @supports (animation-timeline: scroll()) {
    .sheet > .sheet-actions {
      animation: pe-linha linear both;
      animation-timeline: scroll(nearest block);
    }
    @keyframes pe-linha {
      0%,
      97% {
        box-shadow: 0 -12px 0 var(--rv-surface), 0 -13px 0 var(--rv-line);
      }
      100% {
        box-shadow: 0 -12px 0 var(--rv-surface), 0 -13px 0 transparent;
      }
    }
  }
  /* com o teclado aberto numa tela baixa, o pé deixa o lugar para o que se escreve */
  @media (max-height: 420px) {
    .sheet > .sheet-actions {
      position: static;
    }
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
    border-radius: var(--rv-r-ctl);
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
    border-radius: var(--rv-r-ctl);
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
    border-radius: var(--rv-r-ctl);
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
    color: var(--rv-muted);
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
      max-width: 100%; /* 1.120.0: com 1000 px, o cartão de meia largura tem 277 */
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
    /* 1.128.0: para quem administra o Home Assistant são sete cartões, e o último, sozinho na linha, usa a largura toda */
    .cfg-pares:not(.config-tudo) > #dados > #zerar {
      grid-column: 1 / -1;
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
  .shelf-list {
    padding-top: 2px;
    padding-bottom: 2px;
  }
  .block-row .label,
  .block-row .hint {
    display: block;
  }
  .block-row .label {
    overflow-wrap: break-word; /* 1.121.0: o nome inteiro, em quantas linhas precisar */
  }
  .block-row .chev {
    width: 20px;
    height: 20px;
    flex: none;
    color: var(--rv-muted);
  }
  /* Folhas (1.121.0): uma linha por folha. O nome (a primeira linha do texto) vai inteiro; o trecho, até duas linhas; embaixo, o
     bloco, que encolhe, e o dia, sempre inteiro */
  .fatia {
    contain-intrinsic-size: auto none auto 1300px;
  }
  .fatia:not(:first-child),
  .shelf-grp ~ .shelf-grp .fatia {
    content-visibility: auto;
  }
  .folha .trecho {
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    white-space: normal;
    overflow-wrap: break-word;
    line-height: 1.45;
  }
  .folha .onde {
    display: flex;
    white-space: pre;
  }
  .folha .onde > :first-child {
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .folha .onde > :last-child {
    flex: none;
  }
  /* Folhas e Blocos › Lista: quantos; em Blocos, com o Selecionar (1.15.0), como no ResolvIA: X, quantos, Todos/Nenhum; embaixo, Alterar */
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
  /* Blocos › Arquivados: um grupo como os outros, com o ícone cinza */
  .shelf-grp.arquivados > .grp-h .tile {
    background: color-mix(in srgb, var(--rv-muted) 16%, transparent);
    color: var(--rv-muted);
  }
  .arch-row .tile {
    background: var(--cs);
    color: var(--ci);
    opacity: 0.75;
  }
  .arch-row .label {
    color: var(--rv-text-2);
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
  ${$t(Ki)}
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
    border-radius: var(--rv-r-ctl);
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
    bottom: calc(94px + env(safe-area-inset-bottom, 0px)); /* em cima do pé da janela, que fica sempre à vista */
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
`,Vr=me`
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
  /* o nome do bloco usa o lugar que há (o --n é quantos cartões a linha tem) e só aí passa para a linha de baixo, inteiro */
  .tchip .t-nome {
    max-width: max(min(15em, 58vw), calc((100vw - 400px) / var(--n, 4) - 130px));
    line-height: 1.25;
    text-align: left;
    overflow-wrap: break-word;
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
    opacity: 0.7;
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
    gap: 6px;
    height: 50px;
    margin-left: 4px;
    padding: 0 18px 0 14px;
    border: 0;
    border-radius: var(--rv-r-ctl);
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
    /* 1.120.0: com 1 px de largura, cada letra ia para uma linha: uma lista de mil caixas levava 10 vezes mais para abrir */
    white-space: pre;
    overflow-wrap: normal;
  }
  /* o link e o nome dele, campos de uma linha: sem a alça de esticar, que o textareas.js põe em todos */
  textarea.grow[rows="1"] {
    resize: none !important;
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
    border-radius: var(--rv-r-ctl);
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
  /* numa tela larga, a caixa não vai de ponta a ponta: com os cantos redondos e a linha dos lados */
  @media (min-width: 640px) {
    .wpop {
      border: 1px solid var(--rv-line);
      border-bottom: 0;
      border-radius: 15px 15px 0 0;
    }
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
  /* 1.121.0: com a barra recolhida, o número do Agora não fica com a ponta à vista; e o nome do bloco, a 24 px do alto */
  :host([full]) .tab .badge {
    top: 10px;
  }
  :host([full]) .page > .detail-head {
    margin-top: 12px;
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
  .shelf-grp > .shelf {
    margin-bottom: 0; /* 1.121.0: o respiro de baixo é o do cartão, igual ao de cima (sobrava o dobro) */
  }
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
  /* 1.119.0: quem cede é a letra do nome, que sai sempre inteiro (o _fitCapas) */
  .cover .sticker b {
    display: block;
    overflow: hidden; /* o _fitCapas mede por ele; os 3 px dos lados e os 2 de baixo são das pernas das letras */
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
  /* as folhas, de quem é e quando abre: numa linha só, em 390 px o fim sumia */
  .bl-linha .hint {
    white-space: normal;
  }
  /* 1.121.0: no celular estreito, o lápis fica embaixo do nome, que ganha a largura dele (uma palavra comprida quebrava no meio) */
  @media (max-width: 360px) {
    :host(:not([full])) .block-row .lapis-lugar {
      display: none;
    }
    :host(:not([full])) .bl-linha .hint {
      display: flex;
      align-items: center;
      min-height: 38px;
      padding-right: 46px;
    }
    .lapis.na-linha {
      top: auto;
      bottom: 13px;
      margin-top: 0;
    }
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
    border-radius: var(--rv-r-ctl);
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
    border-radius: var(--rv-r-ctl);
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
    border-radius: var(--rv-r-ctl);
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
  /* 1.82.0: o horário que já passou hoje, apagado, com o ✓ verde (o verde do feito da CronologIA); 1.128.1: a linha de baixo
     do nome já é cinza, e mais apagada não dava para ler */
  .day-row.passou > b,
  .day-row.passou > .dot,
  .day-row.passou .label {
    opacity: 0.7;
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
    text-overflow: ellipsis;
  }
  .select {
    width: 100%;
    font: inherit;
    font-size: 16px;
    color: var(--rv-text);
    background-color: var(--rv-surface-2);
    border: 1.5px solid var(--rv-line-strong);
    border-radius: var(--rv-r-ctl);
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
      max-width: 100%;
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
    border-radius: var(--rv-r-ctl);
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
  /* 1.128.0 (Apagados, Trazer anotações): o ícone ao lado do nome, e a linha de baixo inteira, alinhada a ele */
  .data-item b:has(> .lbl-ic) {
    display: flex;
    gap: 8px;
    overflow-wrap: anywhere;
  }
  .data-item b > .lbl-ic {
    margin-top: 2px;
  }
  .data-item > div:has(> b > .lbl-ic) > span {
    padding-left: 26px;
    margin-top: 2px;
    white-space: normal;
  }
  /* Apagados no celular: o botão embaixo, na largura toda */
  @media (max-width: 599px) {
    .data-list.apagados .data-item {
      flex-wrap: wrap;
    }
    .data-list.apagados .btn {
      flex: 1 0 100%;
      margin-bottom: 4px;
    }
  }
  /* 1.128.0, Versões desta folha: o texto de cada uma, inteiro, que rola dentro do quadro (a meia linha do fim mostra que há mais) */
  .versao-txt {
    max-height: 241px;
    overflow-y: auto;
    padding: 12px 14px;
    margin-bottom: 18px;
    border: 1px solid var(--rv-line);
    border-radius: 12px;
    background: var(--rv-bg);
    font-size: 15px;
    line-height: 1.45;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
  }
  .versao .data-item {
    border-top: 0;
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
  /* 1.121.1: o cartão do Filtros e, embaixo, o Baixar PDF: a largura toda no celular, 280 px à direita no computador */
  .rep-tools {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 18px;
  }
  .rep-tools > .panel.alto-lista {
    margin: 0;
  }
  .rep-tools .filtros {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 18px;
  }
  .rep-tools .filtros > .field {
    margin: 0;
  }
  @media (min-width: 1000px) {
    .rep-tools > .btn {
      justify-self: end;
      width: 280px;
    }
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
  /* 1.121.0: no computador, o nome do bloco na linha dos botões do alto, como o título das outras telas (a grade do .brand-head) */
  @media (min-width: 1000px) {
    :host(:not([full])) .page > .detail-head {
      display: grid;
      grid-template-columns: minmax(0, max-content) minmax(284px, 1fr);
      column-gap: 20px;
      align-items: start;
      margin: 2px 2px 18px;
    }
    :host(:not([full])) .page > .detail-head::after {
      margin: 14px 0 0;
    }
    :host(:not([full])) .detail-head > .dh-brand {
      display: contents;
    }
    :host(:not([full])) .detail-head > .dh-title-row,
    :host(:not([full])) .detail-head > .dh-brand > .eyebrow {
      grid-column: 1;
    }
    :host(:not([full])) .detail-head > .dh-title-row {
      margin-left: -12px;
    }
    :host(:not([full])) .detail-head > .dh-brand > .top-acts {
      grid-column: 2;
      grid-row: 1 / span 4;
      justify-self: stretch;
    }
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
  
  /* 40 px para o dedo (o tests/regua.py confere): a área do toque cresce em volta do que é pequeno, sem mudar o desenho */
  @media (max-width: 999.98px), (pointer: coarse) {
    :where(.brand.marca, .pick, .chat-ed-open, .uso-ult > summary, .uso-onde > summary, .ronda-ult > summary, .text-btn) { position: relative; }
    :where(.brand.marca, .pick, .chat-ed-open, .uso-ult > summary, .uso-onde > summary, .ronda-ult > summary, .text-btn)::before { content: ""; position: absolute; left: 50%; top: 50%; width: max(100%, 40px); height: max(100%, 40px); transform: translate(-50%, -50%); }
    .field.dobravel > .flabel { padding-block: 10px; margin-block: -10px; }
  }
`;var Ur="https://github.com/diegozapella63",Wc=[["CronologIA","cronologia-ha","calendar-days","Agenda da fam\xEDlia, rem\xE9dios, rotinas e placar."],["ResolvIA","resolvia-ha","list-checks","Listas de tarefas com prazos, pontos e repeti\xE7\xE3o."],["GerencIA","gerencia-ha","wallet","Finan\xE7as da casa: caixa, cart\xF5es e investimentos."],["InventarIA","inventario-ha","package","Invent\xE1rio da casa: c\xF4modos, itens e valores."],["EconomIA","economia-ha","receipt","Lista de compras com o melhor pre\xE7o perto de casa."],["MemorIA","memoria-ha","book-open","Cadernos de anota\xE7\xE3o que abrem na hora certa."],["OdisseIA","odisseia","clapperboard","Filmes, s\xE9ries, jogos e livros da casa."],["CorrerIA","correria-ha","message-circle","Pergunte e pe\xE7a a qualquer app, na Conversa ou no WhatsApp."]],Oe=s=>d`<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${vt(ht[s]||ht.info)}</svg>`,Yc=s=>d`<span class="ab-wm">${s.slice(0,-2)}<span>${s.slice(-2)}</span></span>`,Wr=(s,t,e)=>d`<a class=${e} href=${s} target="_blank" rel="noopener">${t}</a>`;function Yr({app:s,version:t}){return d`<div class="about">
    <div class="dobrar-linha"><button type="button" class="dobrar-tudo" data-cabecas=".panel > .mais-head" data-escopo=".about" data-min="1" hidden></button></div>
    <div class="about-hero">
      <span class="ab-mark" aria-hidden="true">${Oe("zap")}</span>
      <h2 class="ab-name">Correr<span>IA</span> Code</h2>
      <p class="ab-what">desenvolvimento de softwares</p>
      <p class="ab-tag">Feito na correria, rodado pela IA.</p>
    </div>

    <div class="panel about-why">
      <div class="mais-head"><span class="mais-ic" aria-hidden="true">${Oe("hourglass")}</span><h2>Por que CorrerIA?</h2></div>
      <p>Porque eu sou um programador sem tempo: vivo na correria. Então eu uso a IA para rodar tudo isso aqui. Ela escreve, testa e publica; eu dou as ideias e reclamo dos botões tortos.</p>
    </div>

    <div class="panel">
      <div class="mais-head"><span class="mais-ic" aria-hidden="true">${Oe("layers")}</span><h2>Os apps</h2></div>
      <ul class="about-apps" aria-label="Os apps">
        ${Wc.map(([e,a,o,i])=>d`<li>
            ${Wr(`${Ur}/${a}`,d`<span class="mais-ic" aria-hidden="true">${Oe(o)}</span>
                <span class="mb"><b class="ab-app">${Yc(e)}${e===s?d`<em class="ab-here">Este app · v${t}</em>`:""}</b><span>${i}</span></span>
                ${Oe("external-link")}`,`ab-row${e===s?" here":""}`)}
          </li>`)}
      </ul>
    </div>

    ${Wr(Ur,d`${Oe("external-link")}Meu GitHub`,"btn primary ab-github")}
  </div>`}var Jr=me`
  .about-hero {
    position: relative;
    overflow: hidden;
    text-align: center;
    padding: 30px 20px 26px;
    margin-bottom: 18px;
    border-radius: var(--rv-r-card, 20px);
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
`;var Ss="M8 0h20a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8L0 13V7z",Jc="M9.7 10a2.7 2.7 0 1 0-5.4 0a2.7 2.7 0 1 0 5.4 0z";function Kr(s,t=new Date){let e=s.filter(o=>o.id!=="grafite"),a=Math.floor(Date.UTC(t.getFullYear(),t.getMonth(),t.getDate())/864e5);return e[(a%e.length+e.length)%e.length]}function Xr({theme:s,onTheme:t,icon:e}){return d`<div class="seg themes" role="radiogroup" aria-label="Tema">
    ${[["auto","Sistema","smartphone"],["light","Claro","sun"],["dark","Escuro","moon"]].map(([a,o,i])=>d`<button type="button" class=${s===a?"on":""} role="radio" aria-checked=${s===a?"true":"false"} @click=${()=>t(a)}>${e(i)}<span>${o}</span></button>`)}
  </div>`}function io({palette:s,value:t,onPick:e,rotulo:a="Cor do app"}){return d`<div class="tag-swatches" role="radiogroup" aria-label=${a}>
    ${s.map(o=>d`<button type="button" class="tsw ${t===o.id?"on":""}" role="radio" aria-checked=${t===o.id?"true":"false"} style="--a:${o.fill}" @click=${()=>e(o.id)}>
        <svg viewBox="-5 -5 40 30" aria-hidden="true"><path class="sw-ring" d=${Ss}></path><path class="sw-gap" d=${Ss}></path><path class="sw-fill" d=${Ss+Jc}></path><path class="sw-check" d="m14.6 10.3 3.2 3.2 6.5-6.9"></path></svg>
        <span>${o.label}</span>
      </button>`)}
  </div>`}var Gr=`
  .seg.themes { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); width: 100%; margin: 2px 0 18px; }
  .seg.themes { min-height: 50px; }
  .seg.themes button { display: flex; flex-direction: row; align-items: center; justify-content: center; gap: 7px; height: auto; min-height: 0; padding: 0 6px; font-size: 15px; }
  .seg.themes button .i { width: 18px; height: 18px; margin: 0; flex: none; }
  .seg.themes button.on .i { color: inherit; }
  @media (max-width: 340px) { .seg.themes button { gap: 4px; padding: 0 2px; } } /* em 320 px, o \xEDcone mais junto do nome: \xABSistema\xBB encostava na borda */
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
`;var Kc="(min-width: 1000px)";function Zr(s,t=""){if(!s.touches||s.touches.length!==1||window.matchMedia&&window.matchMedia(Kc).matches)return null;let e=s.touches[0];if(e.clientX<24||e.clientX>window.innerWidth-24)return null;let a=`input, textarea, select, [contenteditable], .grip, [data-noswipe]${t?`, ${t}`:""}`;for(let o of s.composedPath()){if(o===s.currentTarget)break;if(!(o instanceof Element))continue;if(o.matches(a))return null;let i=getComputedStyle(o);if((i.overflowX==="auto"||i.overflowX==="scroll")&&o.scrollWidth>o.clientWidth+2)return null}return{x:e.clientX,y:e.clientY,at:Date.now()}}function Qr(s,t){if(!t||!s.changedTouches||!s.changedTouches.length)return 0;let e=s.changedTouches[0],a=e.clientX-t.x,o=e.clientY-t.y;return Math.abs(a)<70||Math.abs(a)<Math.abs(o)*2||Date.now()-t.at>800?0:a<0?1:-1}async function Ms(s,t,e){for(let o=0;o<30&&s._view().name!==t;o++)await new Promise(i=>setTimeout(i,16));await s.updateComplete;let a=s.renderRoot.querySelector("main > .page, main > section");!a||!a.animate||window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches||a.animate([{opacity:0,transform:`translateX(${e>0?40:-40}px)`},{opacity:1,transform:"none"}],{duration:280,easing:"cubic-bezier(0.2, 0.8, 0.2, 1)"})}var xt={quick:!1,editing:null,menu:!1,fonte:""},ro=()=>Object.assign(xt,{quick:!1,editing:null,menu:!1}),an=()=>!!(xt.quick||xt.editing||xt.menu),tn=()=>typeof matchMedia=="function"&&matchMedia("(hover: none) and (pointer: coarse)").matches,be=6;function on(s){let t=Array.from(s&&s.clipboardData&&s.clipboardData.files||[]).filter(e=>/^image\//.test(e.type)||e.type==="application/pdf");return t.length?(s.preventDefault(),xt.fonte||(xt.fonte="arquivo"),t):null}async function no(s,t=[]){let e=t.slice(),a=i=>new Promise((r,n)=>{let l=new FileReader;l.onload=()=>r(String(l.result).split(",")[1]||""),l.onerror=()=>n(l.error),l.readAsDataURL(i)}),o=[];for(let i of Array.from(s||[])){let r=i.type==="application/pdf"||/\.pdf$/i.test(i.name||"");if(!r&&i.type&&!/^image\//.test(i.type)){o.push("Escolha uma foto ou um PDF.");continue}if(e.length>=be){o.push(`At\xE9 ${be} arquivos por mensagem.`);break}if(r){if(i.size>15*1024*1024){o.push("Arquivo grande demais (at\xE9 15 MB).");continue}e.push({nome:i.name||"arquivo.pdf",pdf:!0,mime:"application/pdf",data:await a(i),url:""});continue}try{let n=await createImageBitmap(i,{imageOrientation:"from-image"}),l=Math.min(1,1600/Math.max(n.width,n.height)),c=document.createElement("canvas");c.width=Math.max(1,Math.round(n.width*l)),c.height=Math.max(1,Math.round(n.height*l));let p=c.getContext("2d");p.fillStyle="#fff",p.fillRect(0,0,c.width,c.height),p.drawImage(n,0,0,c.width,c.height),n.close&&n.close();let h=await new Promise(u=>c.toBlob(u,"image/jpeg",.86));e.push({nome:i.name||`Foto ${e.length+1}.jpg`,pdf:!1,mime:"image/jpeg",data:await a(h),url:URL.createObjectURL(h)})}catch{o.push("N\xE3o consegui abrir essa foto. Use JPG ou PNG.")}}return{files:e,error:o[0]||""}}function Xc(s,t=[]){try{let e=JSON.parse(localStorage.getItem(`${s}-perguntas`)||"null");if(Array.isArray(e))return e.filter(a=>typeof a=="string"&&a.trim())}catch{}return t}function en(s,t){try{t==null?localStorage.removeItem(`${s}-perguntas`):localStorage.setItem(`${s}-perguntas`,JSON.stringify(t))}catch{}}function sn(s){try{let t=JSON.parse(localStorage.getItem(`${s}-perguntas-fechadas`)||"[]");return new Set(Array.isArray(t)?t:[])}catch{return new Set}}function Gc(s,t){let e=sn(s);e.has(t)?e.delete(t):e.add(t);try{localStorage.setItem(`${s}-perguntas-fechadas`,JSON.stringify([...e]))}catch{}}function rn({lit:s,icon:t,app:e="",messages:a=[],draft:o="",busy:i=!1,error:r="",voice:n=null,examples:l=[],models:c=[],files:p=[],onDraft:h,onSend:u,onMic:b,onMicCancel:x,onAction:_,onAll:A,onClear:$,onClose:P,onAttach:B=null,onFileRemove:S=()=>{},onRedraw:F=()=>{}}){let{html:N,nothing:D}=s,K=()=>{let j=(o||"").trim();(j||p.length)&&!i&&u(j)},Q=e?Xc(e,l):l,k=j=>(Object.assign(xt,j),F()),z=j=>{k({quick:!1}),u(j)},I=()=>{let j=xt.editing;if(j){let L=U=>{let G=(j.draft||"").trim(),at=U&&U.closest(".chat-ed-new")&&U.closest(".chat-ed-new").querySelector("input");at&&(at.value=""),G&&k({editing:{list:[...j.list,G],draft:""}})},J=sn(e),et=(U,G,at,mt="")=>N`<button type="button" class="chat-ed-h chat-ed-dobra ${mt}" data-dobra=${U} aria-expanded=${J.has(U)?"false":"true"} @click=${()=>(Gc(e,U),k({}))}>${t(G)}<span>${at}</span><span class="chat-ed-seta">${t("chevron-down")}</span></button>`;return N`<div class="chat-ed">
        ${et("prontas","pencil",`Perguntas prontas (${j.list.length})`)}
        ${J.has("prontas")?D:N`${j.list.map((U,G)=>N`<div class="chat-ed-row">
            <textarea class="chat-ed-txt" rows=${Math.min(4,Math.max(1,Math.ceil(U.length/32)))} maxlength="120" data-size="off" enterkeyhint="done" aria-label=${`Mudar \u201C${U}\u201D`} .value=${U}
              @input=${at=>j.list[G]=at.target.value} @keydown=${at=>{at.key==="Enter"&&!at.isComposing&&at.keyCode!==229&&(at.preventDefault(),at.target.blur())}}></textarea>
            <button type="button" class="icon-btn" aria-label=${`Tirar \u201C${U}\u201D`} @click=${()=>k({editing:{...j,list:j.list.filter((at,mt)=>mt!==G)}})}>${t("x")}</button></div>`)}
        <div class="chat-ed-new">
          <input type="text" maxlength="120" .value=${j.draft||""} placeholder="Nova pergunta" aria-label="Nova pergunta" enterkeyhint="done"
            @input=${U=>j.draft=U.target.value} @keydown=${U=>{U.key==="Enter"&&!U.isComposing&&U.keyCode!==229&&(U.preventDefault(),L(U.target))}} />
          <button type="button" class="btn nova sm" @click=${U=>L(U.currentTarget)}>${t("plus")}Adicionar</button>
        </div>`}
        ${(U=>U.length?N`${et("mais","sparkles",`Mais perguntas (${U.length})`,"chat-ed-mais")}
          ${J.has("mais")?D:U.map(G=>N`<button type="button" class="chat-ed-row chat-ed-modelo" aria-label=${`P\xF4r \u201C${G}\u201D`} @click=${()=>k({editing:{...j,list:[...j.list,G]}})}><span>${G}</span><span class="chat-ed-mais-ic">${t("plus")}</span></button>`)}`:D)(c.filter((U,G)=>c.indexOf(U)===G&&!j.list.includes(U)))}
        <div class="chat-ed-acts">
          <button type="button" class="btn outline sm" @click=${()=>(en(e,null),k({editing:{list:l.slice(),draft:""}}))}>${t("rotate-ccw")}Padrão</button>
          <button type="button" class="btn primary sm" @click=${()=>{let U=j.list.map(G=>String(G||"").trim()).filter(Boolean).concat((j.draft||"").trim()?[(j.draft||"").trim()]:[]);en(e,U.join(`
`)===l.join(`
`)?null:U),k({editing:null})}}>${t("check")}Pronto</button>
        </div>
      </div>`}return N`<div class="chat-ex">${Q.map(L=>N`<button type="button" class="pick" @click=${()=>z(L)}>${t("sparkles")}<span>${L}</span></button>`)}</div>
      ${e?N`<button type="button" class="text-btn chat-ed-open" @click=${()=>k({editing:{list:Q.slice(),draft:""}})}>${t("pencil")}Editar perguntas</button>`:D}`},X=(j,L,J,et)=>N`<div class="chat-act ${J.state||"todo"}">
    <span class="chat-act-ic">${t(J.state==="done"?"check":J.state==="failed"?"circle-alert":J.icon||"sparkles")}</span>
    <span class="chat-act-tx">${J.label}${J.note?N`<small>${J.note}</small>`:D}</span>
    ${J.state==="done"?N`<span class="chat-act-ok">Feito</span>`:J.state==="doing"?N`<span class="chat-act-ok">…</span>`:N`<button type="button" class="btn primary sm" @click=${()=>_(L,et)}>${t(J.state==="failed"?"rotate-ccw":"check")}${J.state==="failed"?"Tentar de novo":"Fazer"}</button>`}
  </div>`,T=(j,L)=>{let J=(j.actions||[]).filter(U=>U.state!=="done"&&U.state!=="doing").length,et=j.role==="user"&&Array.isArray(j.anexos)?j.anexos:[];return N`<div class="chat-msg ${j.role==="user"?"me":"ia"}">
      ${j.text||et.length?N`<div class="chat-bubble">${et.map(U=>N`<span class="chat-arq">${t("paperclip")}${U}</span>`)}${j.text||""}</div>`:D}
      ${(j.actions||[]).length?N`<div class="chat-acts">
            ${j.actions.map((U,G)=>X(j,L,U,G))}
            ${J>1?N`<button type="button" class="btn outline sm chat-all" @click=${()=>A(L)}>${t("check")}Fazer todas (${J})</button>`:D}
          </div>`:D}
    </div>`},y=n&&n.on,Y=!!B&&!y,it=Y&&xt.menu,lt=j=>(k({menu:!1,fonte:j}),B(j)),pt=!!(n&&n.ready)&&(y||!(o||"").trim()&&!p.length),ot=!!(n&&n.ready)&&!y&&p.length>0&&!(o||"").trim();return N`<div class="chat">
    <div class="chat-head">
      <h3 class="chat-title">${t("message-circle")}Conversa</h3>
      ${a.length?N`<button type="button" class="text-btn chat-nova" aria-label="Nova conversa" @click=${()=>$()}>${t("plus")}<span>Nova conversa</span></button>`:D}
      <button type="button" class="icon-btn" tabindex="-1" aria-label="Fechar" @click=${()=>P()}>${t("x")}</button>
    </div>
    <div class="chat-log">
      ${a.length?a.map(T):Q.length||e?N`<div class="chat-empty">${I()}</div>`:D}
      ${i?N`<div class="chat-msg ia"><div class="chat-bubble typing"><i></i><i></i><i></i></div></div>`:D}
      ${r?N`<div class="chat-error">${t("circle-alert")}<span>${r}</span></div>`:D}
    </div>
    ${a.length&&(xt.quick||xt.editing)?N`<div class="chat-quick">${I()}</div>`:D}
    ${it?N`<div class="chat-menu" role="menu">
          <button type="button" class="chat-op" role="menuitem" @click=${()=>lt("camera")}>${t("camera")}Tirar foto</button>
          <button type="button" class="chat-op" role="menuitem" @click=${()=>lt("fotos")}>${t("images")}Escolher fotos</button>
          <button type="button" class="chat-op" role="menuitem" @click=${()=>lt("arquivo")}>${t("file-text")}Escolher arquivo</button>
        </div>`:D}
    ${p.length?N`<div class="chat-files">${p.map((j,L)=>N`<div class="chat-file">${j.pdf?N`<span class="chat-pdf">${t("file-text")}</span>`:N`<img src=${j.url} alt="" width="36" height="36" decoding="async" />`}<span class="chat-file-n">${j.nome}</span><button type="button" class="icon-btn" aria-label=${`Tirar ${j.nome}`} @click=${()=>S(L)}>${t("x")}</button></div>`)}${Y&&p.length<be?N`<button type="button" class="chat-mais" @click=${()=>B(xt.fonte||"fotos")}>${t("plus")}<span>Adicionar mais</span></button>`:D}</div>`:D}
    <form class="chat-input" @submit=${j=>(j.preventDefault(),K())}>
      ${Y?N`<button type="button" class="icon-btn chat-clip ${it?"on":""}" aria-label="Anexar" title="Anexar" aria-expanded=${it?"true":"false"} ?disabled=${i} @click=${()=>k({menu:!xt.menu,quick:!1,editing:null})}>${t("paperclip")}<span class="cb-n">Anexar</span></button>`:D}
      ${y&&x?N`<button type="button" class="icon-btn chat-cancel" aria-label="Cancelar: não enviar o que falei" title="Cancelar" @click=${()=>x()}>${t("x")}<span class="cb-n">Cancelar</span></button>`:D}
      <textarea rows="1" data-size="off" .value=${o} placeholder=${y?"Ouvindo\u2026":"Pergunte o que quiser"} aria-label="Mensagem para a IA" ?disabled=${y}
        enterkeyhint=${tn()?"enter":"send"}
        @input=${j=>h(j.target.value)}
        @keydown=${j=>{j.key==="Enter"&&!j.shiftKey&&!j.isComposing&&j.keyCode!==229&&!tn()&&(j.preventDefault(),K())}}></textarea>
      ${a.length&&(Q.length||e)&&!y&&!p.length?N`<button type="button" class="icon-btn chat-qbtn ${xt.quick||xt.editing?"on":""}" aria-label="Perguntas prontas" aria-expanded=${xt.quick||xt.editing?"true":"false"} title="Perguntas prontas" @click=${()=>k({quick:!(xt.quick||xt.editing),editing:null,menu:!1})}>${t("sparkles")}<span class="cb-n">Perguntas prontas</span></button>`:D}
      ${ot?N`<button type="button" class="icon-btn chat-mic chat-falar2" aria-label="Falar: junto com os arquivos" title="Falar" ?disabled=${i||n.starting} @click=${()=>b()}>${t("mic")}<span class="cb-n">Falar</span></button>`:D}
      ${pt?N`<button type="button" class="icon-btn chat-mic ${y?"on":""}" aria-label=${y?"Pronto: enviar o que falei":"Falar"} ?disabled=${i||n.starting} @click=${()=>b()}>${t(y?"check":"mic")}<span class="cb-n">${y?"Pronto":"Falar"}</span></button>`:N`<button type="submit" class="icon-btn chat-send" aria-label="Enviar" ?disabled=${i||y||!((o||"").trim()||p.length)}>${t("send")}<span class="cb-n">Enviar</span></button>`}
    </form>
  </div>`}var nn=`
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
  .chat-input textarea { flex: 1; min-width: 0; resize: none; max-height: 120px; min-height: 46px; padding: 12px 14px; border-radius: var(--rv-r-ctl, 12px); border: 1.5px solid var(--rv-line-strong, var(--rv-line)); background: var(--rv-input-bg, transparent); color: var(--rv-text); font: inherit; font-size: 16px; line-height: 1.35; field-sizing: content; }
  .chat-input textarea:focus { outline: none; border-color: var(--rv-accent); }
  .chat-input .icon-btn { width: 46px; height: 46px; flex: none; border-radius: var(--rv-r-ctl, 12px); }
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
`;var ln=["dom","seg","ter","qua","qui","sex","s\xE1b"],Zc={mensagem:"Mensagens",fotos:"Fotos",sugestao:"Sugest\xF5es",conversa:"Conversa por chat",anexo:"Anexos",arquivo:"Arquivos pelo CorrerIA"},cn={erro:"erro",cota:"recusado pelo limite",formato:"resposta fora do formato"},le=s=>String(s).padStart(2,"0"),Es=s=>`${s.getFullYear()}-${le(s.getMonth()+1)}-${le(s.getDate())}`,lo=s=>{let[t,e,a]=s.split("-").map(Number);return new Date(t,e-1,a)},Qc=s=>d`<svg class="ic-s" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${vt(ht[s]||"")}</svg>`,mn=d`<svg class="ic-s" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>`,fn=s=>String(Math.round(s*10)/10).replace(".",","),td=s=>d`<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${vt(ht[s]||"")}</svg>`,ed=(s,t)=>d`<div class="uso-sub">${td(s)}<span>${t}</span></div>`,Cs=(s,t)=>d`<div class="uso-tile din"><span class="k">${s}</span>${t>0&&t<.01?d`<span class="v">US$\u00a00</span><span class="s">menos de 1 centavo</span>`:d`<span class="v">US$\u00a0${(Math.round((t||0)*100)/100).toFixed(2).replace(".",",")}</span>`}</div>`,dn=s=>s>=1e3?`${fn(s/1e3)} mil`:String(Math.round(s||0)),pn=s=>`${s} ${s===1?"pedido":"pedidos"}`,ra={"correria.claude":"Claude pelo CorrerIA","correria.gemini":"Gemini pelo CorrerIA"},po=s=>ra[s]||String(s||"").replace(/^[^.]*\./,"").split("_").map(t=>t==="ai"?"AI":t.charAt(0).toUpperCase()+t.slice(1)).join(" "),ad=(s,t={})=>ra[s]||t[s]||po(s)||"padr\xE3o do Home Assistant",od=s=>`US$\xA0${(s>=.01?s.toFixed(2):s.toFixed(4)).replace(".",",")}`,sd=(s,t)=>{let e=new Date(s);if(!Number.isFinite(e.getTime()))return"";let a=`${le(e.getHours())}:${le(e.getMinutes())}`;return Es(e)===Es(t)?`hoje ${a}`:`${le(e.getDate())}/${le(e.getMonth()+1)} ${a}`},co=(s,t)=>d`<a href=${s} target="_blank" rel="noopener">${t}</a>`,id=[[/google|gemini/,()=>d`Gemini: veja o consumo e o limite no ${co("https://aistudio.google.com/","Google AI Studio")}, em Dashboard › Usage. O saldo fica em Billing.`],[/openai|chatgpt|gpt/,()=>d`OpenAI: veja o consumo e o custo em ${co("https://platform.openai.com/usage","platform.openai.com/usage")}.`],[/anthropic|claude/,()=>d`Claude: veja o consumo e o custo no ${co("https://platform.claude.com/usage","Claude Console")}. O saldo fica em ${co("https://platform.claude.com/settings/billing","Billing")}.`]],hn=!1,un=null,rd="(min-width: 1000px)";function nd(s,t={}){let e=s.filter(o=>!ra[o]).map(o=>`${o} ${t[o]||""}`).join(" ").toLowerCase(),a=id.filter(([o])=>o.test(e)).map(([,o])=>d`<p class="uso-note">${o()}</p>`);return s.some(o=>ra[o])&&a.push(d`<p class="uso-note">Claude e Gemini pelo CorrerIA: o consumo e o custo ficam no Uso da IA do CorrerIA; o limite de cada app, em Chaves para os apps.</p>`),a.length?d`<details class="uso-ult uso-onde" ?open=${hn} @toggle=${o=>hn=o.target.open}>
    <summary>${mn}${Qc("info")}Onde ver o consumo e o saldo</summary>
    ${a}
  </details>`:g}function gn({u:s,day:t,onDay:e,head:a,app:o,using:i="",names:r={},kinds:n={}}){let l=S=>n[S]||Zc[S]||S;if(!s||!s.hoje)return d`<div class="panel uso-panel" id="uso-ia">${a}<p class="panel-lead">Carregando…</p></div>`;let c=new Date,p=Es(c),h=S=>S.cota?d`<span class="s alert">${S.cota} ${S.cota>1?"recusados":"recusado"} pelo limite</span>`:S.erros?d`<span class="s alert">${S.erros} com erro</span>`:d`<span class="s">≈ ${dn(S.tokens)} tokens</span>`,u=(S,F)=>d`<div class="uso-tile"><span class="k">${S}</span><span class="v">${F.chamadas||0}</span>${h(F)}</div>`,b=s.dias||[],x=Math.max(1,...b.map(S=>S.chamadas||0)),_=b.find(S=>S.dia===t)||b.find(S=>S.dia===p)||{dia:p,chamadas:0,erros:0,cota:0},A=S=>S.dia===p?"hoje":ln[lo(S.dia).getDay()],$=[].concat(i).filter(Boolean),P=$.length&&$.every(S=>ra[S])?$:[...Object.keys(s.mes&&s.mes.ias||{}),...Object.keys(s.semana&&s.semana.ias||{}),...$].filter(Boolean),B=s.ultimas||[];return d`<div class="panel uso-panel" id="uso-ia">
    ${a}
    <div class="uso-cols"><div class="uso-hist">
    <div class="uso-tiles">${u("Hoje",s.hoje)}${u("7 dias",s.semana)}${u("Este m\xEAs",s.mes)}</div>
    <div class="uso-chart" role="group" aria-label="Pedidos à IA nos últimos 7 dias">
      ${b.map(S=>{let F=S.chamadas?Math.max(4,Math.round(S.chamadas/x*100)):0;return d`<button type="button" class="uso-bar ${S.dia===p?"today":""}" aria-pressed=${S.dia===_.dia?"true":"false"} aria-label="${A(S)}: ${pn(S.chamadas)}" @click=${()=>e(S.dia)}><i style="height:${F}%"></i></button>`})}
    </div>
    <div class="uso-days" aria-hidden="true">${b.map(S=>d`<span>${A(S)}</span>`)}</div>
    ${_.dia===p?g:d`<p class="uso-cap" aria-live="polite">${ln[lo(_.dia).getDay()]}, ${le(lo(_.dia).getDate())}/${le(lo(_.dia).getMonth()+1)}: <b>${pn(_.chamadas)}</b>${_.erros?`, ${_.erros} com erro`:""}${_.cota?`, ${_.cota} ${_.cota>1?"recusados":"recusado"} pelo limite`:""}.</p>`}
    ${s.mes&&s.mes.custo_usd>0?d`${ed("wallet","Custo pelo CorrerIA")}
          <div class="uso-tiles">${Cs("Hoje",s.hoje.custo_usd)}${Cs("7 dias",s.semana&&s.semana.custo_usd)}${Cs("Este m\xEAs",s.mes.custo_usd)}</div>`:g}
    ${nd(P,r)}
    </div><div class="uso-cons">
    <details class="uso-ult" ?open=${un??(typeof matchMedia=="function"&&matchMedia(rd).matches)} @toggle=${S=>un=S.target.open}>
      <summary>${mn}<svg class="ic-s" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>Últimos pedidos${B.length?` (${B.length})`:""}</summary>
      <ul>
        ${B.length?B.map(S=>d`<li><b>${l(S.tipo)}</b><span>${ad(S.ia,r)}</span>${cn[S.resultado]?d`<span class="r-err">${cn[S.resultado]}</span>`:g}
                <span class="t">${fn(S.segundos)} s · ≈ ${dn(S.tokens)} tokens${S.imagens?` \xB7 ${S.imagens} ${S.imagens>1?"imagens":"imagem"}`:""}${S.custo_usd>0?` \xB7 ${od(S.custo_usd)}`:""} · ${sd(S.quando,c)}</span></li>`):d`<li>Nenhum pedido.</li>`}
      </ul>
    </details>
    </div></div>
  </div>`}var bn=`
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
  /* num celular de 320 px, o \xABUS$ 0,43\xBB cabe na caixinha */
  @media (max-width: 360px) {
    .uso-tile { padding: 10px 8px; }
    .uso-tile.din .v { font-size: 17px; }
  }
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
  .uso-onde { padding-bottom: 4px; } /* o toque de 40 px de cada linha, sem uma entrar na outra */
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
`;var vn={mensagem:"Ler mensagem colada",fotos:"Ler fotos e PDF",voz:"Passar a fala para texto",conversa:"Conversa por chat"};var De=class{constructor(t){this.onLevel=t,this.chunks=[],this.length=0,this.rate=16e3}async start(){let t=navigator.mediaDevices;if(!t||!t.getUserMedia)throw Object.assign(new Error("no_api"),{name:"NoApi"});this.stream=await t.getUserMedia({audio:{channelCount:1,echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}});let e=window.AudioContext||window.webkitAudioContext;try{this.ctx=new e({sampleRate:16e3})}catch{this.ctx=new e}this.ctx.state==="suspended"&&await this.ctx.resume().catch(()=>{}),this.rate=this.ctx.sampleRate,this.src=this.ctx.createMediaStreamSource(this.stream),this.node=this.ctx.createScriptProcessor(4096,1,1),this.node.onaudioprocess=a=>{let o=a.inputBuffer.getChannelData(0);this.chunks.push(new Float32Array(o)),this.length+=o.length;let i=0;for(let r=0;r<o.length;r+=4)i+=o[r]*o[r];this.onLevel&&this.onLevel(Math.min(1,Math.sqrt(i/(o.length/4))*5))},this.src.connect(this.node),this.node.connect(this.ctx.destination)}seconds(){return this.length/this.rate}stop(){this._close();let t=new Float32Array(this.length),e=0;for(let r of this.chunks)t.set(r,e),e+=r.length;this.chunks=[];let a=this.rate/16e3,o=Math.floor(t.length/a),i=new Int16Array(o);for(let r=0;r<o;r++){let n=Math.floor(r*a),l=Math.max(n+1,Math.min(t.length,Math.floor((r+1)*a))),c=0;for(let h=n;h<l;h++)c+=t[h];let p=Math.max(-1,Math.min(1,c/(l-n)));i[r]=p<0?p*32768:p*32767}return i}cancel(){this._close(),this.chunks=[],this.length=0}_close(){try{this.node&&(this.node.onaudioprocess=null),this.src&&this.src.disconnect(),this.node&&this.node.disconnect()}catch{}if(this.stream)for(let t of this.stream.getTracks())t.stop();this.ctx&&this.ctx.state!=="closed"&&this.ctx.close().catch(()=>{}),this.stream=null,this.node=null,this.src=null}};function ho(s){let t=s&&s.name||"";return t==="NotAllowedError"||t==="SecurityError"?"O microfone est\xE1 bloqueado para o Home Assistant. Libere no cadeado ao lado do endere\xE7o ou, no celular, nas permiss\xF5es do app.":t==="NotFoundError"||t==="OverconstrainedError"?"N\xE3o achei um microfone neste aparelho.":t==="NotReadableError"?"O microfone est\xE1 sendo usado por outro app. Feche o outro e tente de novo.":t==="NoApi"?window.isSecureContext===!1?"O microfone s\xF3 funciona com o Home Assistant num endere\xE7o seguro (https), como o do Home Assistant Cloud.":"Este navegador n\xE3o deixa usar o microfone aqui.":(console.warn("microfone:",s),"N\xE3o consegui abrir o microfone. Tente de novo.")}var xn=(s,t="")=>d`<svg class="i ${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${vt(ht[s]||ht.notebook)}</svg>`,_n="memoria-conversa",wn=s=>String(s).padStart(2,"0"),ld=s=>{let t=new Date(s);return`${t.getFullYear()}-${wn(t.getMonth()+1)}-${wn(t.getDate())}`},yn=s=>class extends s{_chatState(){if(!this._chat){let t=[];try{t=JSON.parse(sessionStorage.getItem(_n)||"[]")}catch{}this._chat={messages:Array.isArray(t)?t:[],draft:"",busy:!1,error:"",rec:null,files:[]}}return this._chat}_setChat(t){if(this._chat={...this._chatState(),...t},"messages"in t)try{sessionStorage.setItem(_n,JSON.stringify(this._chat.messages.slice(-30)))}catch{}this.requestUpdate()}_renderChatBtn(){return!this._aiOn()||!this.api||!this.api.chat?g:d`<button class="mic-top chat-top" aria-label="Conversar com a IA" title="Conversar com a IA" @click=${()=>this._openChat()}>${xn("message-circle")}<span class="top-lbl">Conversar</span></button>`}_openChat(){this._haptic("light"),ro(),this._colar||(this._colar=t=>{let e=this._chatState();if(this._sheet!=="chat"||e.busy||e.rec)return;let a=on(t);a&&this._chatAddFiles(a)},document.addEventListener?.("paste",this._colar)),this._f3||(this._f3=t=>{t.key!=="F3"||t.shiftKey||t.ctrlKey||t.altKey||t.metaKey||t.repeat||t.defaultPrevented||this._sheet!=="chat"||(t.preventDefault(),t.stopPropagation(),this._closeSheet())},document.addEventListener?.("keydown",this._f3)),this._openSheet("chat",{}),this._chatScroll=!0,window.matchMedia&&window.matchMedia("(hover: hover) and (pointer: fine)").matches&&this._cursorNo(".chat-input textarea")}_renderChatSheet(){let t=this._chatState(),e=this._voice||{};return rn({lit:{html:d,nothing:g},icon:xn,app:"memoria",onRedraw:()=>this.requestUpdate(),messages:t.messages,draft:t.draft,busy:t.busy,error:t.error,voice:{ready:!!e.ready&&this._micOk(),on:t.rec==="on",starting:t.rec==="starting"},examples:this._chatExamples(),models:this._chatModels(),onDraft:a=>this._setChat({draft:a}),onSend:a=>this._chatSend(a),onMic:()=>this._chatMic(),onMicCancel:()=>this._chatMicCancel(),onAction:(a,o)=>this._chatDo(a,o),onAll:a=>this._chatDoAll(a),onClear:()=>this._setChat({messages:[],error:""}),onClose:()=>this._closeSheet(),files:t.files||[],onAttach:a=>this._chatAttach(a),onFileRemove:a=>this._setChat({files:(t.files||[]).filter((o,i)=>i!==a)})})}_chatAttach(t){if(t==="camera")return this._openCamera({chat:!0});let e=document.createElement("input");e.type="file",e.accept=t==="fotos"?"image/*":"image/*,application/pdf",e.multiple=!this._isHaAndroid(),e.style.display="none",e.addEventListener("change",()=>{let a=Array.from(e.files||[]);e.remove(),a.length&&this._chatAddFiles(a)}),document.body.appendChild(e),e.click()}async _chatAddFiles(t){let{files:e,error:a}=await no(t,this._chatState().files||[]);this._setChat({files:e,error:a}),this._chatScroll=!0}_chatAddShots(t){let e=this._chatState().files||[],a=[...e,...t.map((o,i)=>({nome:`Foto ${e.length+i+1}.jpg`,pdf:!1,mime:o.mime||"image/jpeg",data:o.data,url:o.url}))];this._setChat({files:a.slice(0,be),error:a.length>be?`At\xE9 ${be} arquivos por mensagem.`:""}),this._sheet!=="chat"&&this._openChat()}_micOk(){return!!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia)}_chatPool(){return["O que abre agora?","O que eu anotei esta semana?","Quais blocos s\xE3o meus?","Qual foi a \xFAltima coisa que eu anotei?","O que abre amanh\xE3 de manh\xE3?","Procura um telefone nas minhas anota\xE7\xF5es","O que eu anotei ontem?","Quais folhas t\xEAm hor\xE1rio hoje?","Quais blocos abrem \xE0 noite?","Lista os blocos por categoria","Quantas folhas tem cada bloco?","Quais blocos est\xE3o arquivados?","Escreve um resumo da semana","O que ficou sem marcar nas minhas listas?","Transforma a \xFAltima folha numa lista de tarefas","Junta as listas das minhas anota\xE7\xF5es numa s\xF3","Quais assuntos aparecem mais nas minhas anota\xE7\xF5es?","O que eu anotei este m\xEAs?","Quais anota\xE7\xF5es viram tarefas?","Cria uma folha com as ideias desta conversa","O que abre no fim de semana?","Quais blocos s\xE3o da casa toda?","Resume cada bloco em uma frase","Quais s\xE3o as anota\xE7\xF5es mais antigas?","Quais blocos est\xE3o parados h\xE1 mais tempo?","Organiza as anota\xE7\xF5es desta semana"]}_chatExamples(){let t=this._chatOpenBlock(),e=t?[`Resuma o bloco ${t.name}`,"O que eu anotei de mais importante?"]:[];return[...new Set([...e,...this._chatPool()])].slice(0,6)}_chatModels(){let t=this._chatExamples();return this._chatPool().filter(e=>!t.includes(e)).slice(0,20)}_chatOpenBlock(){let t=this._view();return t.name==="block"?this._block(t.id):t.name==="now"&&this._pad?this._block(this._pad.block):null}_chatScreen(){let t=this._view(),e=()=>{if(!this._pad)return"";let a=this._pagesOf(this._pad.block),o=this._pad.page!=="new"?this._page(this._pad.page):null;return o?`, na folha ${a.indexOf(o)+1} de ${a.length}`:", numa folha nova"};if(t.name==="block"){let a=this._block(t.id);return a?`o bloco "${a.name}"${e()}`:"um bloco"}if(t.name==="now"){let a=this._pad&&this._block(this._pad.block);return a?`Agora, com o bloco "${a.name}" aberto${e()}`:"Agora (nenhum bloco)"}return t.name==="shelf"?"Blocos (a estante com todos os blocos e o Seu dia)":t.name==="search"?this._query?`Folhas, procurando "${this._query}"`:"Folhas (a busca nos blocos e nas folhas)":t.name==="more"?"Mais (o menu: Categorias, Relat\xF3rio, Configura\xE7\xF5es e Sobre)":t.name==="categorias"?"Mais \u203A Categorias (as categorias dos blocos)":t.name==="config"?"Mais \u203A Configura\xE7\xF5es (integra\xE7\xF5es, dados, apar\xEAncia e op\xE7\xF5es)":t.name==="sobre"?"Mais \u203A Sobre (CorrerIA Code, quem faz o app, os outros apps da fam\xEDlia e o GitHub)":"o MemorIA"}_chatContext(){let t=this._chatOpenBlock(),e=Ht(this._data),a=new Date(this._now),o=a.getHours()*60+a.getMinutes(),i=Jt.find(c=>c.id===ye(o,e)),{cur:r}=this._slot(),n=r&&r.entries[0]?this._block(r.entries[0].block):null,l=this._allBlocks().slice();return l.sort((c,p)=>+(p===t)-+(c===t)||+!!c.archived-+!!p.archived),{tela:this._chatScreen(),eu:this._me?this._me():"",agora:`${i?i.label.toLowerCase():""}${n?`; o bloco do momento \xE9 "${n.name}"`:""}`,blocos:l.map(c=>{let p=this._pagesOf(c.id),h=this._catsOn()?this._cat(c.category):null;return{id:c.id,nome:c.name,categoria:h?h.name:"",dono:c.owner||"",abre:this._whenParts(c,!1).map(u=>u.icon==="clock"?`\xE0s ${u.label}`:`${u.label.toLowerCase()} (${u.time})`).join(", ").replace(/^(.)/,u=>u&&`abre ${u}`),aberto:c===t,arquivado:!!c.archived,total:p.length,folhas:p.slice(-(c===t?60:c.archived?10:30)).map(u=>({n:p.indexOf(u)+1,titulo:jt(yt(u.text)),texto:yt(u.text,{domain:!0}),escrita:ld(u.created),horarios:(u.times||[]).join(", ")}))}})}}async _chatSend(t){let e=this._chatState();if(e.busy)return;let a=e.files||[],o=a.length?{role:"user",text:t,anexos:a.map(r=>r.nome)}:{role:"user",text:t},i=[...e.messages,o];this._setChat({messages:i,draft:"",busy:!0,error:"",files:[]}),this._chatScroll=!0;try{let r=await this.api.chat(i.map(l=>({role:l.role,text:l.text||(l.actions||[]).map(c=>c.label).join("; "),...l.anexos?{anexos:l.anexos}:{}})),this._chatContext(),a.map(l=>({data:l.data,mime:l.mime,nome:l.nome})));for(let l of a)l.url&&URL.revokeObjectURL(l.url);let n=(r.actions||[]).map(l=>({...l,label:this._chatLabel(l),icon:l.tipo==="acrescentar"?"list-plus":"notebook-pen",state:"todo"}));this._setChat({messages:[...this._chatState().messages,{role:"ia",text:r.reply||"",actions:n}],busy:!1})}catch(r){this._setChat({busy:!1,error:r.message||"A IA n\xE3o respondeu. Tente de novo.",...a.length?{files:a,messages:this._chatState().messages.filter(n=>n!==o)}:{}})}this._chatScroll=!0}_chatLabel(t){let e=kt(jt(yt(t.texto))||"",50);return t.tipo==="acrescentar"?`Acrescentar "${e}" na folha ${t.folha} de ${kt(t.nome,24)}`:`Criar folha "${e}" em ${kt(t.nome,24)}`}_setAction(t,e,a){let o=this._chatState().messages.map((i,r)=>r===t?{...i,actions:i.actions.map((n,l)=>l===e?{...n,...a}:n)}:i);this._setChat({messages:o})}async _chatDo(t,e){let a=((this._chatState().messages[t]||{}).actions||[])[e];if(!a||a.state==="done"||a.state==="doing")return;this._setAction(t,e,{state:"doing",note:""});let o=this._block(a.bloco),i=!1,r="";if(!o)r="Esse bloco n\xE3o existe mais.";else if(a.tipo==="criar"){let n=Date.now(),l={id:Xt(),block:o.id,text:a.texto,times:[],created:n,updated:n};this._putPage(l),this._queueSave(l.id,0),i=!0}else{let n=this._pagesOf(o.id)[a.folha-1];!n||se(jt(yt(n.text)))!==se(a.titulo)?r="Essa folha mudou. Pe\xE7a de novo.":(this._putPage({...n,text:Yo(n.text,a.texto)}),this._queueSave(n.id,0),i=!0)}this._setAction(t,e,{state:i?"done":"failed",note:i?"":r||"N\xE3o deu certo."}),i&&this._haptic("success")}async _chatDoAll(t){let e=(this._chatState().messages[t]||{}).actions||[];for(let a=0;a<e.length;a++)e[a].state!=="done"&&await this._chatDo(t,a)}async _chatMic(){let t=this._chatState();if(t.rec==="on"){let a=this._chatRec;if(this._chatRec=null,clearTimeout(this._chatRecTimer),!a)return this._setChat({rec:null});let o=a.stop();if(this._setChat({rec:null}),o.length<16e3*.4)return this._setChat({error:"N\xE3o ouvi nada. Toque no microfone e fale."});this._setChat({busy:!0,error:""});try{let i=await this.api.voiceText(o);this._setChat({busy:!1}),i&&i.text&&this._chatSend(i.text)}catch(i){this._setChat({busy:!1,error:i.message||"N\xE3o consegui transcrever."})}return}if(t.rec)return;let e=new De(()=>{});this._chatRec=e,this._setChat({rec:"starting",error:""});try{await e.start()}catch(a){return e.cancel(),this._chatRec=null,this._setChat({rec:null,error:ho(a)})}if(this._chatRec!==e)return e.cancel();this._setChat({rec:"on"}),this._chatRecTimer=setTimeout(()=>this._chatState().rec==="on"&&this._chatMic(),120*1e3)}_chatMicCancel(){clearTimeout(this._chatRecTimer),this._chatRec&&this._chatRec.cancel(),this._chatRec=null,this._setChat({rec:null,error:""})}_chatStop(){clearTimeout(this._chatRecTimer),this._chatRec&&this._chatRec.cancel(),this._chatRec=null,this._chat&&this._chat.rec&&(this._chat={...this._chat,rec:null})}_chatAfterRender(){if(!this._chatScroll||this._sheet!=="chat")return;this._chatScroll=!1;let t=this.renderRoot.querySelector(".chat-log");t&&(t.scrollTop=t.scrollHeight)}};var kn=()=>d`<svg class="app-ic" viewBox="0 0 32 32" aria-hidden="true">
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
</svg>`;var cd=/[̀-ͯ]/g,$n=s=>s.normalize("NFD").replace(cd,"").toLowerCase()||s.toLowerCase(),uo=s=>[...String(s||"")].map($n).join("");function dd(s,{room:t=null,query:e=""}={}){let a=uo(e).split(/\s+/).filter(Boolean),o=l=>uo(`${l.nome} ${l.zona||""} ${l.roomName||""}`),i=l=>a.every(c=>o(l).includes(c)),r=l=>{if(!a.length)return 0;let c=uo(l.nome);return c.startsWith(a[0])?0:c.includes(a[0])?1:2},n=s.filter(i).sort((l,c)=>r(l)-r(c)||l.nome.localeCompare(c.nome,"pt-BR"));return t?{inRoom:n.filter(l=>l.roomId===t),others:a.length?n.filter(l=>l.roomId!==t):[]}:{inRoom:[],others:a.length?n:[]}}function pd(s,t,e){let a=uo(e).split(/\s+/).filter(Boolean)[0];if(!a)return t;let o=[...t],i=o.map($n),r=-1,n=-1;for(let l=0;l<o.length&&r<0;l++){let c="";for(let p=l;p<o.length;p++){if(c+=i[p],c===a){r=l,n=p+1;break}if(!a.startsWith(c))break}}return r<0?t:s`${o.slice(0,r).join("")}<mark>${o.slice(r,n).join("")}</mark>${o.slice(n).join("")}`}function An({lit:s,icon:t,items:e,room:a=null,roomName:o="",value:i=null,query:r="",more:n=!1,onQuery:l,onPick:c,onMore:p,onRemove:h,onAdd:u,adding:b=!1,autofocus:x=!1,bens:_=!1}){let{html:A,nothing:$}=s,P=(F,N)=>A`<div class="eq-sel">
      <span class="eq-ic">${t("package")}</span>
      <span class="eq-tx"><b>${F.nome}</b><small>${[F.zona,F.roomName].filter(Boolean).join(" \xB7 ")||"Sem c\xF4modo"}</small></span>
      <button type="button" class="icon-btn mini" aria-label="Tirar ${F.nome}" @click=${N}>${t("x")}</button>
    </div>`;if(Array.isArray(i)){let F=i.map(K=>e.find(Q=>Q.id===K)).filter(Boolean),N=F.map(K=>P(K,()=>h(K.id)));if(F.length&&!b)return A`<div class="eq-pick">${N}<button type="button" class="eq-more eq-add" @click=${()=>u()}>${t("plus")}${_?"Outro bem":"Outro equipamento"}</button></div>`;let D=e.filter(K=>!i.includes(K.id));return A`<div class="eq-pick">${N}${S(D,F.length>0||x)}</div>`}let B=i?e.find(F=>F.id===i):null;if(B)return P(B,()=>c(null));return S(e,x);function S(F,N){let{inRoom:D,others:K}=dd(F,{room:a,query:r}),Q=n||!p?1/0:10,k=(y,Y)=>A`<button type="button" class="eq-row" data-resultado @click=${()=>c(y.id)}>
    <span class="eq-ic">${t("package")}</span>
    <span class="eq-tx"><b>${pd(A,y.nome,r)}</b>${[y.zona,Y?y.roomName:""].filter(Boolean).length?A`<small>${[y.zona,Y?y.roomName:""].filter(Boolean).join(" \xB7 ")}</small>`:$}</span>
  </button>`,z=D.slice(0,Q),I=K.slice(0,Math.max(0,Q-z.length)),X=D.length+K.length-z.length-I.length,T=$;return!r&&!a?T=A`<p class="eq-hint">Escolha o cômodo ou busque entre ${F.length} ${F.length===1?"equipamento":"equipamentos"}.</p>`:!r&&a&&!D.length?T=A`<p class="eq-hint">${_?"Nenhum bem no InventarIA.":`Nenhum equipamento em ${o}. Busque nos outros c\xF4modos.`}</p>`:r&&!D.length&&!K.length&&(T=A`<p class="eq-hint">Nada com esse nome. Tente outra palavra.</p>`),A`<div class="eq-pick">
    <label class="eq-search">${t("search")}<input type="search" .value=${r} placeholder="Procurar" aria-label=${a?`Procurar em ${o}`:"Procurar equipamento"} ?autofocus=${N} @input=${y=>l(y.target.value)} /></label>
    <div class="eq-res" data-resultados>
    ${z.length?A`<div class="eq-list">${z.map(y=>k(y,!1))}</div>`:$}
    ${I.length?A`${a?A`<div class="eq-head">Em outros cômodos</div>`:$}<div class="eq-list">${I.map(y=>k(y,!0))}</div>`:$}
    </div>
    ${X>0?A`<button type="button" class="eq-more eq-ver" @click=${()=>p()}>${t("chevron-down")}Ver mais (${X})</button>`:$}
    ${T}
  </div>`}}var Sn=`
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
  .eq-tx b { font-weight: 600; font-size: 15px; overflow-wrap: break-word; }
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
`;function Mn({rooms:s=[],items:t=[],sel:e=[],eqs:a=[],where:o=""}={}){let i=(s.find(c=>c.tipo==="bens")||{}).id||null,r=c=>(t.find(p=>p.id===c)||{}).roomId,n=i?o||(e.includes(i)||a.some(c=>r(c)===i)?"bens":e.length||a.length?"casa":"nenhum"):"casa",l=n==="bens";return{bensId:i,now:n,bens:l,rooms:n==="casa"?s.filter(c=>c.id!==i):[],items:n==="nenhum"?[]:i?t.filter(c=>c.roomId===i===l):t}}function Cn(s,{bensId:t=null,items:e=[],eqs:a=[]}={}){let o=s==="nenhum"?[]:a.filter(i=>(e.find(r=>r.id===i)||{}).roomId===t==(s==="bens"));return{where:s,equips:o,eqQ:"",eqAdding:!1,rooms:s==="bens"&&t?[t]:[]}}function En(s=""){let t=new URLSearchParams(s);if(t.get("janela")!=="1")return null;let e=String(t.get("equipamento")||""),a=String(t.get("nome")||"").replace(/\s+/g," ").trim().slice(0,80);return{tipo:String(t.get("novo")||"").slice(0,40),.../^[\w.-]{1,80}$/.test(e)?{equipamento:e,...a?{nome:a}:{}}:{}}}function qn(s=window){let t=s.history,e=[null],a=0,o=r=>r==null?null:structuredClone(r),i=()=>setTimeout(()=>{let r=s.PopStateEvent||s.Event;s.dispatchEvent(new r("popstate",{state:e[a]}))},0);return Object.defineProperty(t,"state",{configurable:!0,get:()=>e[a]}),t.pushState=r=>{e.splice(a+1),e.push(o(r)),a=e.length-1},t.replaceState=r=>{e[a]=o(r)},t.go=(r=0)=>{let n=Math.max(0,Math.min(e.length-1,a+(Number(r)||0)));n!==a&&(a=n,i())},t.back=()=>t.go(-1),t.forward=()=>t.go(1),{tamanho:()=>e.length,onde:()=>a}}function mo(s,t=window){if(!t.parent||t.parent===t)return!1;try{return t.parent.postMessage(s,t.location.origin),!0}catch{return!1}}function Tn(s,t=window){let e=a=>{t.parent===t||a.source!==t.parent||a.origin!==t.location.origin||a.data&&typeof a.data=="object"&&a.data.novo==="fechar"&&s()};return t.addEventListener("message",e),()=>t.removeEventListener("message",e)}var ve=(s,t)=>Object.assign(new Error(s),{code:t});function Ds(s){return s.ok||[401,403].includes(s.status)?ve("A sess\xE3o do Home Assistant expirou. Recarregue a p\xE1gina.","sessao"):s.status===413?ve("O arquivo \xE9 grande demais. Escolha um menor.","too_big"):ve("O MemorIA n\xE3o respondeu. Espere um pouco e tente de novo.","app_fora")}async function na(s,t){let e;try{e=await fetch(new URL(s,location.href),{method:"POST",...t})}catch{throw ve(Va,"disconnected")}let a=await e.json().catch(()=>null);if(e.ok&&a)return a;throw a&&a.error?ve(a.error,a.code):Ds(e)}var hd=3e3,ud=5e3,On=1e3,Os=class{constructor(t,e,a,o){this.url=t,this.onStatus=e,this.onHa=a,this.onDados=o,this.haUp=!0,this.nextId=1,this.pending=new Map,this.subs=new Set,this.byId=new Map,this.queue=[],this.open=!1,this.everOpened=!1,this.backoff=1e3,this.reconnectHandlers=[],this._connect()}_connect(){this._volta=null;let t=new WebSocket(this.url);this.ws=t,t.onopen=()=>{this.open=!0,this.backoff=1e3;let e=this.everOpened;this.everOpened=!0;for(let a of this.subs)this._startSub(a);for(let a of this.queue.splice(0))t.send(a.text),clearTimeout((this.pending.get(a.id)||{}).t);if(this.haUp||(this._haT=setTimeout(()=>this._ha(!0),1e3)),this.onDados&&this.onDados(null),this.onStatus&&this.onStatus(!0),e)for(let a of this.reconnectHandlers)a()},t.onmessage=e=>{let a;try{a=JSON.parse(e.data)}catch{return}if(a.type==="result"){let o=this.pending.get(a.id);if(!o)return;if(this.pending.delete(a.id),a.success)o.resolve(a.result);else{let i=new Error(a.error&&a.error.message||"Falhou");i.code=a.error&&a.error.code,a.error&&a.error.page&&(i.page=a.error.page),o.reject(i)}}else if(a.type==="event"){let o=this.byId.get(a.id);o&&o.cb(a.event)}else a.type==="ha"?this._ha(a.up!==!1):a.type==="dados"&&this.onDados&&this.onDados({voltou:a.voltou,nao_abriu:a.nao_abriu,falha:a.falha})},t.onclose=()=>{let e=this.open;this.open=!1,clearTimeout(this._haT),this.byId.clear(),this.queue=this.queue.filter(a=>!this.pending.has(a.id));for(let[,a]of this.pending)clearTimeout(a.t),a.reject(ve(Va,"disconnected"));this.pending.clear(),e&&this.onStatus&&this.onStatus(!1),this._espera(this.backoff),this.backoff=Math.min(this.backoff*2,15e3)}}_espera(t){clearTimeout(this._volta),this._voltaMs=t,this._volta=setTimeout(()=>this._connect(),t)}onReconnect(t){this.reconnectHandlers.push(t)}_ha(t){if(clearTimeout(this._haT),t===this.haUp)return;let e=()=>{this.haUp=t,this.onHa&&this.onHa(t)};t?e():this._haT=setTimeout(e,hd)}_send(t){let e=JSON.stringify(t);this.open?this.ws.send(e):(this.queue.push({id:t.id,type:t.type,text:e}),this._volta&&this._voltaMs>On&&this._espera(On))}sendMessagePromise(t){let e=this.nextId++;return new Promise((a,o)=>{let i={resolve:a,reject:o,t:null};this.pending.set(e,i),this._send({...t,id:e}),!this.open&&this.everOpened&&(i.t=setTimeout(()=>this._desiste(e),ud))})}_desiste(t,e="disconnected"){let a=this.pending.get(t);clearTimeout(a.t),this.pending.delete(t),this.queue=this.queue.filter(o=>o.id!==t),a.reject(ve(Va,e))}larga(t){for(let e of this.queue)t.includes(e.type)&&this._desiste(e.id,"largado")}subscribeMessage(t,e){let a={cb:t,msg:e,id:null,first:null};this.subs.add(a);let o=new Promise((i,r)=>{a.first={resolve:i,reject:r}});return this.open&&this._startSub(a),o.then(()=>async()=>{this.subs.delete(a),a.id!=null&&(this.byId.delete(a.id),this.open&&this.sendMessagePromise({type:"unsubscribe_events",subscription:a.id}).catch(()=>{}))})}_startSub(t){let e=this.nextId++;t.id=e,this.byId.set(e,t),this.pending.set(e,{resolve:()=>{t.first&&t.first.resolve(),t.first=null},reject:a=>{a.code!=="disconnected"&&(this.byId.delete(e),this.subs.delete(t),t.first&&t.first.reject(a),t.first=null)}}),this.ws.send(JSON.stringify({...t.msg,id:e}))}};function go(){for(let s of[window.parent,window.top])try{if(!s||s===window)continue;let t=s.document.querySelector("home-assistant");if(t&&t.hass)return t.hass}catch{}return null}function Rn(){let s=go();return!(s&&s.user&&s.user.is_admin===!1)}var Dn=window.matchMedia?window.matchMedia("(prefers-color-scheme: dark)"):null;function Fn(){let s=go();if(s&&s.themes&&typeof s.themes.darkMode=="boolean")return s.themes.darkMode;let t=document.documentElement.getAttribute("data-theme");return t==="dark"||t==="light"?t==="dark":!!(Dn&&Dn.matches)}function Pn(){for(let s of[window.parent,window.top])try{if(s&&s!==window&&s.document.querySelector("home-assistant"))return s}catch{}return window.parent}function zn(){return{topbar:!(window.parent!==window),haptic(t){try{let e=Pn();e!==window&&e.dispatchEvent(new e.CustomEvent("haptic",{detail:t}))}catch{}},openInHA(t){try{let e=Pn();if(e!==window&&e.document){e.history.pushState(null,"",t),e.dispatchEvent(new e.CustomEvent("location-changed",{detail:{replace:!1}}));return}}catch{}window.open(t,"_top")}}}var fo=class{constructor(){let t=new URL("ws",location.href);t.protocol=location.protocol==="https:"?"wss:":"ws:",this.statusHandlers=[],this.haHandlers=[],this.dadosHandlers=[],this.conn=new Os(t.href,e=>this.statusHandlers.forEach(a=>a(e)),e=>this.haHandlers.forEach(a=>a(e)),e=>this.dadosHandlers.forEach(a=>a(e)))}onStatus(t){this.statusHandlers.push(t)}onHa(t){this.haHandlers.push(t)}onDados(t){this.dadosHandlers.push(t)}dadosEntendi(){return this.call("memoria/dados/entendi")}onReconnect(t){this.conn.onReconnect(t)}call(t,e={}){return this.conn.sendMessagePromise({type:t,...e})}largaSalvar(){this.conn.larga(["memoria/block/save","memoria/category/save"])}memoriaIa(t,e={}){return this.call(`memoria/memoria_ia/${t}`,e)}bootstrap(){return this.call("memoria/bootstrap")}subscribe(t){return this.conn.subscribeMessage(t,{type:"memoria/subscribe"})}savePage(t){return this.call("memoria/page/save",{page:t})}checkLine(t,e,a,o){return this.call("memoria/page/check",{page_id:t,n:e,text:a,done:o})}deletePage(t){return this.call("memoria/page/delete",{page_id:t})}saveBlock(t){return this.call("memoria/block/save",{block:t})}markLine(t,e,a,o){return this.call("memoria/marks/save",{page_id:t,at:e,line:a,marked:o})}deleteBlock(t){return this.call("memoria/block/delete",{block_id:t})}restoreBlock(t){return this.call("memoria/block/restore",{block_id:t})}apagados(){return this.call("memoria/apagados/list")}voltaApagado(t){return this.call("memoria/apagados/voltar",{item_id:t})}versoesDaFolha(t){return this.call("memoria/page/versoes",{page_id:t})}voltarFolha(t,e){return this.call("memoria/page/voltar",{page_id:t,em:e})}rooms(t=!1){return this.call(t?"memoria/rooms/refresh":"memoria/rooms/get")}people(){return this.call("memoria/people")}saveCategory(t){return this.call("memoria/category/save",{category:t})}deleteCategory(t){return this.call("memoria/category/delete",{category_id:t})}aiStatus(){return this.call("memoria/ai/status")}historico(){return this.call("memoria/historico")}notebook(){return this.call("memoria/notebook")}notebookMandar(t){return this.call("memoria/notebook/mandar",{block_id:t})}usage(){return this.call("memoria/usage")}voiceStatus(t=!1){return this.call("memoria/voice/status",t?{fresh:!0}:{})}voiceText(t){return na("api/voice",{headers:{"content-type":"application/octet-stream"},body:t.buffer.slice(t.byteOffset,t.byteOffset+t.byteLength)})}chat(t,e,a=[]){return a.length?na("api/chat",{headers:{"content-type":"application/json"},body:JSON.stringify({messages:t,context:e,files:a})}):this.call("memoria/ai/chat",{messages:t,context:e})}reportUrl(t){return new URL(`relatorio?${t}`,location.href).href}saveSettings(t){return this.call("memoria/settings/save",t)}exportUrl(t){return new URL(`api/export/${t}`,location.href).href}importFile(t){return na("api/import",{headers:{"content-type":"application/octet-stream","x-file-name":encodeURIComponent(t.name||"")},body:t})}importTexts(t){return na("api/import",{headers:{"content-type":"application/json","x-file-name":"textos.json"},body:JSON.stringify({textos:t})})}versions(){return this.call("memoria/versions/list")}restoreVersion(t){return this.call("memoria/versions/restore",{name:t})}backups(){return this.call("memoria/backups/list")}createBackup(){return this.call("memoria/backups/create")}restoreBackup(t){return this.call("memoria/backups/restore",{name:t})}eraseAll(){return this.call("memoria/data/erase")}extract(t){return na("api/extract",{headers:{"content-type":"application/json"},body:JSON.stringify(t)})}};var md=["vermelho","coral","laranja","ouro","verde","menta","turquesa","azul","indigo","lilas","rosa","grafite"];var In=s=>String(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim().replace(/\s+/g," ");function fd(s,t){let e=In(t);if(!e||!Array.isArray(s))return null;let a=n=>In(n&&(n.nome!=null?n.nome:n.name)||""),o=s.find(n=>a(n)===e);if(o)return o;let i=e.split(" ")[0],r=s.filter(n=>a(n).split(" ")[0]===i);return r.length===1?r[0]:null}function Ps(s,t){let e=fd(s,t);return e&&md.includes(e.cor)?e.cor:""}var Nn=/^## Folha \d+ · (\d{2})\/(\d{2})\/(\d{4}) (\d{2}):(\d{2})(?: · às (.+))?$/,gd=/^(\d{2})\/(\d{2})\/(\d{4})/,bd={manh\u00E3:"manha",tarde:"tarde",noite:"noite"},Hn=60;function Vn(s){let t=new Uint8Array(s),e=(o,i=!1)=>new TextDecoder(o,{fatal:i}).decode(t),a;if(t[0]===255&&t[1]===254)a=e("utf-16le");else if(t[0]===254&&t[1]===255)a=e("utf-16be");else try{a=e("utf-8",!0)}catch{a=e("windows-1252")}return a.includes("\0")?null:a}var Un=s=>[...new Set(String(s||"").split(",").map(t=>Lt(t.trim())).filter(Boolean))].sort(),Wn=(s,t,e,a=0,o=0)=>new Date(+e,+t-1,+s,+a,+o).getTime()||0;function Ln(s){let t={categoria:"",dono:"",arquivado:0,periodos:[],horarios:[]};for(let e of s){let[,a,o]=/^(Categoria: |De quem é: |Arquivado em |Abre sozinho: )(.+)$/.exec(e)||[];if(a==="Categoria: ")t.categoria=o.trim();else if(a==="De quem \xE9: ")t.dono=o.trim();else if(a==="Arquivado em ")t.arquivado=Wn(...(gd.exec(o)||[]).slice(1));else if(a){let i=o.split(",").map(r=>r.trim());t.periodos=i.map(r=>bd[r.replace(/ \(.*$/,"")]).filter(Boolean),t.horarios=Un(o)}}return t}function jn(s,t){let e=[{de:null,linhas:[]}],a=!1;for(let o of s){/^\s*(```|~~~)/.test(o)&&(a=!a);let i=a?null:t(o);i?e.push({de:i,linhas:[]}):e.at(-1).linhas.push(o)}return e}var Bn=s=>s.join(`
`).replace(/^(?:[ \t]*\n)+/,"").trimEnd();function vd(s,t){let e=String(t||"").replace(/\r\n?/g,`
`).split(`
`),a=e.findIndex(c=>c.trim()),o=a<0?null:/^#\s+(.+?)(?:\s+#+)?\s*$/.exec(e[a]),i=o?e.slice(a+1):e,r,n=Ln([]);if(o&&i.some(c=>Nn.test(c))){let[c,...p]=jn(i,h=>Nn.exec(h));n=Ln(c.linhas),r=p.map(({de:h,linhas:u},b)=>{let x=Bn(u);return{texto:b<p.length-1?x.replace(/(?:^|\n)---$/,"").trimEnd():x,criada:Wn(...h.slice(1,6)),horarios:Un(h[6])}})}else r=jn(i,c=>/^##\s+(.+?)(?:\s+#+)?\s*$/.exec(c)).map(({de:c,linhas:p})=>{let h=Bn(p).replace(/^([ \t]*)[-*+][ \t]+\[([ xX])\][ \t]?/gm,(u,b,x)=>`${b}${x===" "?ie:Fa} `);return{texto:[c?c[1]:"",h].filter(Boolean).join(`
`),criada:0,horarios:[]}});if(r=r.filter(c=>c.texto.trim()||c.horarios.length).flatMap(c=>Se(c.texto).map((p,h)=>({...c,texto:p.texto,horarios:h?[]:c.horarios}))),!r.length)return null;let l=String(s||"").replace(/^.*[\\/]/,"").replace(/\.[^.]*$/,"");return{nome:yt(o&&o[1].trim()||l).replace(/\s+/g," ").trim().slice(0,Hn)||"Sem nome",...n,folhas:r}}function Yn(s,t){let e=new Set(t.blocks.map(o=>Vt(o.name))),a=[];for(let o of s){let i=o&&vd(o.nome,o.texto);if(!i)continue;let r=i.nome;for(let n=2;e.has(Vt(i.nome));n++)i.nome=`${r.slice(0,Hn-1-String(n).length)} ${n}`;e.add(Vt(i.nome)),a.push(i)}return a}var Jn="memoria.theme",xd=600,Kn=200,Xn=4,_d={pautado:"Pautado",quadriculado:"Quadriculado",pontilhado:"Pontilhado",liso:"Liso"},wd=Array.from({length:14},()=>d`<i></i>`),la=["categorias","graficos","relatorio","config","sobre"],yd=["/graficos","/relatorio"],Pe="memoria.blocos.categoria",Gn="memoria.blocos.vista",ca="memoria.blocos.pessoa",Zn="memoria.blocos.agrupar",kd="memoria.blocos.agrupar-fechado",$d="memoria.blocos.ver-fechado",bo="memoria.blocos.grupos-fechados",Rs="memoria.relatorio",Ad="memoria.relatorio.filtros",Sd="memoria.blocos.filtros",Fs="memoria.emojis",Md=["\u2705","\u274C","\u2B50","\u2764\uFE0F","\u{1F44D}","\u{1F64F}","\u{1F60A}","\u{1F602}","\u{1F389}","\u{1F4A1}","\u{1F4CC}","\u26A0\uFE0F","\u2757","\u2753","\u{1F449}","\u{1F4C5}","\u23F0","\u{1F6D2}","\u{1F48A}","\u{1F34E}","\u2615","\u{1F3E0}","\u{1F697}","\u{1F4B0}"];function Cd(){let s=0;try{let t=window,e=t.visualViewport;for(e&&(s=t.innerHeight-(e.offsetTop+e.height));t.frameElement&&t.parent&&t.parent!==t;){let a=t.frameElement.getBoundingClientRect(),o=t.parent,i=o.visualViewport;s=Math.max(s,a.bottom-(i?i.offsetTop+i.height:o.innerHeight)),t=o}}catch{}return s>1?Math.round(s):0}var m=(s,t="")=>d`<svg class="i ${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${vt(ht[s]||ht.notebook)}</svg>`;window.__selectSheet&&(window.__selectSheet.icon=s=>s.matches(".time-select")?`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ht.clock}</svg>`:null);var Ed=new Set(["new","block","category","bulk","pagemenu"]),rl="Crie um bloco de anota\xE7\xF5es e escolha quando ele abre sozinho: de manh\xE3, \xE0 tarde, \xE0 noite ou num hor\xE1rio exato.",Qn=d`<p>${rl}</p>`,tl={Agora:"clock-3",Blocos:"library",Folhas:"file-text",Mais:"ellipsis",Categorias:"tag",Gr\u00E1ficos:"chart-column",Configura\u00E7\u00F5es:"settings-2",Sobre:"info",Relat\u00F3rio:"clipboard-list"},qd=(s="")=>/^Novo|^Nova/.test(s)?"plus":/^Folha/.test(s)?"notebook-text":/^Alterar/.test(s)?"pencil":/^Ajustes/.test(s)?"sliders-horizontal":{"Adicionar link":"link",Categoria:"tag","Colar mensagem":"clipboard-paste",Falar:"mic","Lendo\u2026":"scan-text","Organizando\u2026":"sparkles","Transcrevendo\u2026":"mic","Revisar folha":"list-checks","Vers\xF5es anteriores":"archive-restore",Backups:"archive"}[s]||"notebook",Td=(s="")=>/^Apagar/.test(s)?"trash":/^Restaurar/.test(s)?"archive-restore":/^Importar/.test(s)?"upload":"circle-alert",el="memoria-fechadas",nl="memoria-lado-curto",Od=()=>{try{return localStorage.getItem(nl)==="1"}catch{return!1}},Dd=s=>{try{localStorage.setItem(nl,s?"1":"0")}catch{}},al="memoria-campos",ol=s=>{let t=s&&s.querySelector(":scope > .flabel");return t&&s.dataset&&s.dataset.chave?s.dataset.chave:t?t.textContent.trim().replace(/\s*\(.*\)$/,""):""},sl=s=>{if(!s)return"";let t=s.querySelector(":scope > .mais-head h2");return s.id||s.dataset&&s.dataset.card||(t?t.textContent.trim():"")},il=s=>{let t=String(s||"").replace(/\D/g,"").slice(0,4);return t.length>2?`${t.slice(0,t.length-2)}:${t.slice(-2)}`:t},da=s=>String(s).padStart(2,"0"),pa=s=>Jt.find(t=>t.id===s),Pd=1100,Rd=1200,Fd=1e3,zd=()=>!!(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches),zs=class extends Ar(gr(Sr(hr(cr(sr(yn(oe))))))){static properties={_ladoCurto:{state:!0},janela:{attribute:!1},_busca:{state:!0},_sair:{state:!0},api:{attribute:!1},env:{attribute:!1},_data:{state:!0},_ready:{state:!0},_bootError:{state:!0},_online:{state:!0},_haFora:{state:!0},_path:{state:!0},_sel:{state:!0},_sheet:{state:!0},_form:{state:!0},_falta:{state:!0},_toast:{state:!0},_query:{state:!0},_sideQ:{state:!0},_theme:{state:!0},_cam:{state:!0},_pad:{state:!0},_wide:{state:!0},_spreadWide:{state:!0},_sideWide:{state:!0},_full:{state:!0},_turn:{state:!0},_peek:{state:!0},_choice:{state:!0},_now:{state:!0},_dark:{state:!0},_editing:{state:!0},_correria:{state:!0},_notebook:{state:!0}};static styles=[Hr,Vr,Jr,er,$t(Gr),$t(nn),$t(bn),$t(or),$t(rr),$t(pr),$t(Mr),$t(qr),$t(Sn)];constructor(){super(),this._busca={},this.api=null,this.env=null,this._data=null,this._correria={ultimo:null},this._ready=!1,this._bootError=null,this._online=!0,this._haFora=!1,this._path=history.state&&history.state.rvPath||"",this._sheet=null,this._form=null,this._toast=null,this._query="",this._theme=nt.get(Jn,"auto"),this._cam=null,this._pad=null,this._turn=null,this._peek=null,this._choice=null,this._now=Date.now(),this._dark=!1,this._editing=null,this._user={name:""},this._people=[],this._pessoas=[],this._archOpen=!1,this._ai={ready:!1,images:!1,entities:[]},this._aiAt=0,this._voice=null,this._backups=null,this._version="",this._slotKey=null,this._lastTyped=0,this._cache={data:null,pages:new Map,schedule:[]},this._onPopState=this._onPopState.bind(this),this._onVisible=this._onVisible.bind(this),this._onResize=()=>(this._fitTitles(),this._fitCapas(),this._fitPad(),this._measureSplit()),this._onLetras=()=>{for(let t of this.renderRoot.querySelectorAll("[data-fit]"))delete t.dataset.fit;this._fitTitles(),this._fitCapas()},this._onCursor=()=>{let t=this.renderRoot&&this.renderRoot.activeElement;t&&t.matches("textarea.ink.live")&&this._codigos(t)},this._mql=window.matchMedia?window.matchMedia("(prefers-color-scheme: dark)"):null,this._wideMq=window.matchMedia?window.matchMedia(`(min-width: ${Pd}px)`):null,this._wide=!!(this._wideMq&&this._wideMq.matches),this._spreadMq=window.matchMedia?window.matchMedia(`(min-width: ${Rd}px)`):null,this._sideMq=window.matchMedia?window.matchMedia(`(min-width: ${Fd}px)`):null,this._onWide=()=>{this._wide=!!(this._wideMq&&this._wideMq.matches),this._spreadWide=!!(this._spreadMq&&this._spreadMq.matches),this._sideWide=!!(this._sideMq&&this._sideMq.matches)},this._onWide(),this._onFullKey=t=>{if(!this._full||this._sheet||t.altKey||t.ctrlKey||t.metaKey)return;if(t.key==="Escape")return this._setFull(!1);if(t.key!=="ArrowRight"&&t.key!=="ArrowLeft"||!this._fullOn())return;let e=t.composedPath()[0];e&&/^(INPUT|SELECT)$/.test(e.tagName||"")||(t.preventDefault(),this._flip(t.key==="ArrowRight"?1:-1))},this._onBarra=t=>{if(t.key!=="/"||t.ctrlKey||t.metaKey||t.altKey||t.defaultPrevented||this._sheet||this._fullOn())return;let e=t.composedPath&&t.composedPath()[0]||t.target;e&&e.closest&&e.closest("input, textarea, select, [contenteditable]")||(t.preventDefault(),!this._focaBusca()&&(this._querBusca=!0,this._goTab("/buscar")))},this._onFsChange=()=>{let t=this._fsDoc;t&&t.fullscreenElement?this._fsOn=!0:this._fsOn&&(this._fsOn=!1,this._full=!1,this._fullAgora())},this._onScheme=()=>this._syncDark()}connectedCallback(){super.connectedCallback(),this._ladoCurto=Od(),this.toggleAttribute("lado-curto",this._ladoCurto),Br(),window.addEventListener("popstate",this._onPopState),document.addEventListener("visibilitychange",this._onVisible),document.addEventListener("selectionchange",this._onCursor),window.addEventListener("resize",this._onResize),document.fonts&&document.fonts.addEventListener&&document.fonts.addEventListener("loadingdone",this._onLetras),this._mql&&this._mql.addEventListener&&this._mql.addEventListener("change",this._onScheme),this._wideMq&&this._wideMq.addEventListener&&this._wideMq.addEventListener("change",this._onWide),this._spreadMq&&this._spreadMq.addEventListener&&this._spreadMq.addEventListener("change",this._onWide),this._sideMq&&this._sideMq.addEventListener&&this._sideMq.addEventListener("change",this._onWide),window.addEventListener("keydown",this._onFullKey),window.addEventListener("keydown",this._onBarra),this._tickTimer=setInterval(()=>this._tick(),2e4),this._themeTimer=setInterval(()=>this._theme==="auto"&&this._syncDark(),1500),window.MutationObserver&&(this._hostTheme=new MutationObserver(()=>this._syncDark()),this._hostTheme.observe(document.documentElement,{attributes:!0,attributeFilter:["data-theme"]})),this._syncDark(),this.api&&!this._started&&this._start()}disconnectedCallback(){super.disconnectedCallback(),this._stopTeclas&&this._stopTeclas(),window.removeEventListener("popstate",this._onPopState),document.removeEventListener("visibilitychange",this._onVisible),document.removeEventListener("selectionchange",this._onCursor),window.removeEventListener("resize",this._onResize),document.fonts&&document.fonts.removeEventListener&&document.fonts.removeEventListener("loadingdone",this._onLetras),this._mql&&this._mql.removeEventListener&&this._mql.removeEventListener("change",this._onScheme),this._wideMq&&this._wideMq.removeEventListener&&this._wideMq.removeEventListener("change",this._onWide),this._spreadMq&&this._spreadMq.removeEventListener&&this._spreadMq.removeEventListener("change",this._onWide),this._sideMq&&this._sideMq.removeEventListener&&this._sideMq.removeEventListener("change",this._onWide),window.removeEventListener("keydown",this._onFullKey),window.removeEventListener("keydown",this._onBarra),this._fsDoc&&this._fsDoc.removeEventListener("fullscreenchange",this._onFsChange),clearInterval(this._tickTimer),clearInterval(this._themeTimer),clearInterval(this._kbTimer),this._hostTheme&&this._hostTheme.disconnect(),this._toastTira&&this._toastTira(),clearTimeout(this._turnTimer),clearTimeout(this._peopleRetry),this._stopStream(),this._stopVoice(),this._chatStop();for(let t of[...this._saving.keys()])this._flushSave(t)}willUpdate(t){t.has("api")&&this.api&&!this._started&&this.isConnected&&this._start(),this._data&&this._cache.data!==this._data&&this._reindex(),["block","category"].includes(t.get("_sheet"))&&!this._parentSheet&&this.api.largaSalvar&&this.api.largaSalvar()}_markTabs(){let t=this.renderRoot&&this.renderRoot.querySelector(".tabs-wrap > .more-tabs");if(t&&(t.parentElement.classList.toggle("tem-esq",t.scrollLeft>2),t.parentElement.classList.toggle("tem-dir",t.scrollLeft+t.clientWidth<t.scrollWidth-2),window.ResizeObserver&&(!this._tabsRo||this._tabsRo.t!==t))){this._tabsRo&&this._tabsRo.ro.disconnect();let e=new ResizeObserver(()=>this._markTabs());e.observe(t),t.querySelectorAll("button").forEach(a=>e.observe(a)),this._tabsRo={t,ro:e}}}_closedCards(){if(!this._fechadas)try{this._fechadas=new Set(JSON.parse(localStorage.getItem(el)||"[]"))}catch{this._fechadas=new Set}return this._fechadas}_applyFolds(){let t=this.renderRoot;if(!t||!t.querySelectorAll)return;let e=this._closedCards();for(let a of t.querySelectorAll(".panel > .mais-head")){let o=a.parentElement,i=sl(o);if(!i)continue;let r=e.has(i)!==o.hasAttribute("data-inicio-fechado")&&!o.classList.contains("buscando");o.classList.add("dobra"),o.classList.toggle("fechada",r),a.setAttribute("role","button"),a.setAttribute("tabindex","-1"),a.setAttribute("aria-expanded",r?"false":"true")}}_closedFields(){if(!this._camposFechados)try{this._camposFechados=new Set(JSON.parse(localStorage.getItem(al)||"[]"))}catch{this._camposFechados=new Set}return this._camposFechados}_applyFieldFolds(){let t=this.renderRoot;if(!t||!t.querySelectorAll)return;let e=this._closedFields();for(let a of t.querySelectorAll(".sheet .field")){let o=a.querySelector(":scope > .flabel");if(!o||!a.querySelector(":scope > .chip-row, :scope > .tag-swatches, :scope > .papers, :scope > .time-list, :scope > .opt-rows, :scope > .eq-pick, :scope > .eq-sel, :scope > .seg.where"))continue;let i=ol(a);if(!i)continue;let r=e.has(i);a.classList.add("dobravel"),a.classList.toggle("shut",r),o.setAttribute("role","button"),o.setAttribute("tabindex","-1"),o.setAttribute("aria-expanded",r?"false":"true")}As(t)}_toggleField(t){let e=ol(t.parentElement);if(!e)return;let a=this._closedFields();a.has(e)?a.delete(e):a.add(e);try{localStorage.setItem(al,JSON.stringify([...a]))}catch{}this._haptic("light"),this._applyFieldFolds()}_toggleFold(t){let e=sl(t.parentElement);if(!e)return;let a=this._closedCards();a.has(e)?a.delete(e):a.add(e);try{localStorage.setItem(el,JSON.stringify([...a]))}catch{}this._haptic("light"),window.semPular.segurar(t),this._applyFolds(),window.semPular.acertar()}firstUpdated(){this._stopTeclas&&this._stopTeclas(),this._stopTeclas=window.tecladoComputador({raiz:()=>this.renderRoot,realce:!1,janelas:".sheet, .sair-caixa",adicionar:".add-top, .tab.fab"}),window.dobrarTudo.observar(this.renderRoot,{janelas:[{janela:".sheet",cabeca:".sheet-head",cabecas:".field > .flabel[aria-expanded]"}]}),this.renderRoot.addEventListener("dobrartudo-todas",a=>{this._cfgTodas=!!a.detail.liga,this.requestUpdate(),a.detail.espera=this.updateComplete}),window.semCorte&&window.semCorte.observar(this.renderRoot,{botoes:".seg > button, .btn, .pick, .chip"}),window.abaNova.ligar(this.renderRoot),this.janela?(this.toggleAttribute("janela",!0),Tn(()=>this._janelaFechar())):this._olharHaPath();let t=a=>{let o=a.target.closest&&a.target.closest(".panel.dobra > .mais-head");return o&&!a.target.closest("button, a, input, select, textarea, label")?o:null},e=a=>a.target.closest&&a.target.closest(".sheet .field.dobravel > .flabel")||null;this.renderRoot.addEventListener("click",a=>{let o=t(a);if(o)return this._toggleFold(o);let i=e(a);i&&(a.preventDefault(),this._toggleField(i))}),this.renderRoot.addEventListener("keydown",a=>{if(!Kt(a)&&a.key!==" ")return;let o=t(a)||e(a);o&&(a.preventDefault(),o.classList.contains("flabel")?this._toggleField(o):this._toggleFold(o))})}updated(t){this.toggleAttribute("dark",this._dark);let e=this._janelaEst;e&&e.aberta&&!e.fim&&!e.trocando&&!this._sheet&&!this._cam&&this._janelaFim({novo:"fechou",tipo:e.tipo}),this._repLoad(),this._histLoad(),this._buscaConfig(),this._querBusca&&this._view().name==="search"&&(this._querBusca=!this._focaBusca()),this._cfgPares(),this._realcarDepois(this._pad&&this._pad.page===this._achada?this._query:""),this._folhasVigia(),this._overSync(),this.toggleAttribute("full",this._fullOn());for(let a of this.renderRoot.querySelectorAll("textarea.ink.live"))this._syncMirror(a),this._codigos(a);if(this._fitPad(),this._measureSplit(),this._markTabs(),this._applyFolds(),this._applyFieldFolds(),requestAnimationFrame(()=>As(this.renderRoot)),this._chatAfterRender(),t.has("_dark")&&(document.documentElement.style.colorScheme=this._dark?"dark":"light",document.body.style.background=this._dark?"var(--ha-bg-dark, #111111)":"var(--ha-bg-light, #fafafa)"),this._turn&&t.has("_turn")){let a=this.renderRoot.querySelector(".turn .face.front .ink");a&&(a.scrollTop=this._turn.snap.scroll||0)}if(this._fitTitles(),this._fitCapas(),this._scrollChip){this._scrollChip=!1;let a=this.renderRoot.querySelector(".tchip.on, .tchip.peek");a&&a.scrollIntoView&&a.scrollIntoView({inline:"center",block:"nearest",behavior:"instant"})}}_fitTitles(){for(let t of this.renderRoot.querySelectorAll(".fit-title")){let e=`${t.textContent}|${t.clientWidth}`;if(t.dataset.fit===e)continue;t.style.fontSize="";let a=parseFloat(getComputedStyle(t).fontSize)||34;for(;t.scrollWidth>t.clientWidth+1&&a>12;)a-=2,t.style.fontSize=`${a}px`;t.dataset.fit=e}}_fitCapas(){let t=i=>i.scrollWidth>i.clientWidth,e=i=>i.closest(".cover").scrollHeight>i.closest(".cover").clientHeight,a=[...this.renderRoot.querySelectorAll(".cover .sticker b")].map(i=>[i,i.clientWidth,`${i.textContent}|${i.clientWidth}`]).filter(([i,r,n])=>r&&i.dataset.fit!==n).map(([i,,r])=>(i.dataset.fit=r,i.removeAttribute("style"),i)),o=25;for(let i of[22,20,18,16,14]){a=a.filter(r=>t(r)||(i>=20?r.clientHeight>o*3.7:e(r)));for(let r of a)r.style.fontSize=`${i}px`;o=i}for(let i of a.filter(t))i.style.cssText="font-size: 20px; overflow-wrap: anywhere"}_onVisible(){if(document.visibilityState==="visible")this._syncDark(),this._tick();else for(let[t,e]of this._saving)e.timer&&this._flushSave(t)}_syncDark(){let t;this._theme==="dark"?t=!0:this._theme==="light"?t=!1:t=Fn(),t!==this._dark&&(this._dark=t)}_setTheme(t){this._theme=t,nt.set(Jn,t),this._syncDark()}async _start(){this._started=!0,this.api.onStatus(t=>{this._online=t,t||this._semServidor()}),this.api.onHa&&this.api.onHa(t=>this._onHa(t)),this.api.onDados&&this.api.onDados(t=>this._dadosMudou(t)),this.api.onReconnect(()=>this._boot(!0)),await this._boot(!1),this.api.subscribe(t=>this._onEvent(t)).catch(()=>{})}_onHa(t){this._haFora=!t,!(!t||!this._ready)&&(this._voltou(),this._loadPeople(),this._aiOn()&&(this._refreshAi(),this._loadVoice(!0)))}_voltou(){this._repErro&&this._repDeNovo(),this._histFalhou&&(this._histAqui=!1,this.requestUpdate())}_semConexao(){return this._online?this._haFora?"Sem conex\xE3o com o Home Assistant. Reconectando\u2026":"":"Sem conex\xE3o. O que voc\xEA escrever fica guardado neste aparelho."}async _boot(t){try{let e=await this.api.bootstrap();if(this._version=e.version||"",this._atalho=e.atalho||null,this._user=e.user||{name:""},this._people=Array.isArray(e.people)?e.people:[],this._pessoas=Array.isArray(e.pessoas)?e.pessoas:[],!this._people.length&&!this._peopleRetry&&(this._peopleRetry=setTimeout(()=>this._loadPeople(),5e3)),this._ai=e.ai||{ready:!1,images:!1,entities:[]},this._aiAt=Date.now(),this._correria=e.correria||{ultimo:null},this._rooms=e.rooms||null,this._notebook=e.notebook||null,this._recebe(e.data),this._escritas={dia:Ua(new Date),ids:Array.isArray(e.escritas)?e.escritas:[]},this._ready=!0,this._bootError=null,!this._guardadasForam&&!this.janela&&(this._guardadasForam=!0,this._mandaGuardadas()),this._aiOn()&&!this._voiceAsked&&(this._voiceAsked=!0,this._loadVoice()),(!this._pad||!this._block(this._pad.block))&&this._enterView(),this.janela)this._janelaAbrir();else if(this._novoDepois){let a=this._novoDepois;this._novoDepois=null,this._abrirNovo(a)}if(t){for(let[a,o]of this._saving)o.dirty&&this._flushSave(a);this._voltou()}this._tick()}catch(e){this._ready||(this._bootError=e.code==="disconnected"?["wifi-off","Sem conex\xE3o com o Home Assistant. Reconectando\u2026"]:["circle-alert","N\xE3o consegui abrir o MemorIA. Tentando de novo\u2026"]),(!t||e.code!=="disconnected")&&setTimeout(()=>this._boot(t),3e3)}}_reindex(){let t=new Map;for(let a of this._data.pages)t.has(a.block)||t.set(a.block,[]),t.get(a.block).push(a);for(let a of t.values())a.sort(oa);let e=this._agoraPerson();this._cache={data:this._data,person:e,pages:t,schedule:Ca(this._data,{person:e})}}_allBlocks(){return(this._data&&this._data.blocks||[]).toSorted((t,e)=>t.order-e.order||t.created-e.created)}_blocks(){return this._allBlocks().filter(t=>!t.archived)}_me(){return this._user&&this._user.person||""}_mine(t){return No(t,this._agoraPerson())}_agoraPerson(){return this._ownersOn()&&!(this._full&&this._wide)?this._me():""}_catsOn(){return this._app("cats_off",!1)!==!0}_ownersOn(){return this._app("owners_off",!1)!==!0}_roomsOn(){return this._app("rooms_on",!1)===!0}_equipsOn(){return this._app("equips_on",!1)===!0}_invRooms(){return this._rooms&&this._rooms.comodos||[]}_comodoCor(t){let e=this._invRooms().find(o=>o.id===t),a=e&&ft(e.cor);return a?Rt(a,this._dark):""}_pessoaCor(t){let e=ft(Ps(this._pessoas||[],t));return e?Rt(e,this._dark):""}_invItems(){let t=this._rooms;if(this._itemsMemo&&this._itemsMemo.src===t)return this._itemsMemo.list;let e=this._invRooms(),a=i=>{let r=e.findIndex(n=>n.id===i);return r<0?e.length:r},o=(t&&t.itens||[]).map(i=>({...i,roomId:i.comodo,roomName:(e.find(r=>r.id===i.comodo)||{}).nome||""})).sort((i,r)=>a(i.roomId)-a(r.roomId)||i.nome.localeCompare(r.nome,"pt-BR"));return this._itemsMemo={src:t,list:o},o}_roomsOfBlock(t){if(t.rooms&&t.rooms.length)return t.rooms;let e=this._invItems();return[...new Set((t.equips||[]).map(a=>(e.find(o=>o.id===a)||{}).roomId).filter(Boolean))]}_equipNames(t){if(!this._equipsOn()||!(t.equips&&t.equips.length))return[];let e=this._invItems();return t.equips.map(a=>(e.find(o=>o.id===a)||{}).nome).filter(Boolean)}_owner(t){return this._ownersOn()&&t&&t.owner||""}_block(t){return this._data&&this._data.blocks.find(e=>e.id===t)}_cats(){return(this._data&&this._data.categories||[]).toSorted((t,e)=>t.order-e.order||t.name.localeCompare(e.name,"pt-BR"))}_cat(t){return t?this._cats().find(e=>e.id===t):null}_page(t){return this._data&&this._data.pages.find(e=>e.id===t)}_pagesOf(t){return this._data&&this._cache.data!==this._data&&this._reindex(),this._cache.pages.get(t)||[]}_schedule(){return this._data&&(this._cache.data!==this._data||this._cache.person!==this._agoraPerson())&&this._reindex(),this._cache.schedule}_app(t,e){let a=this._data&&this._data.app?this._data.app[t]:void 0;return a===void 0?e:a}_accentDaily(){return this._app("accent_daily",!0)!==!1}_accent(){return this._accentDaily()?Kr(re,new Date(this._now)):ft(this._app("accent","lilas"))||ft("lilas")}_colorOf(t){return t&&ft(t.color)||ft("lilas")}_cv(t){return Rt(this._colorOf(t),this._dark)}_putPage(t){let e=this._data.pages.slice(),a=e.findIndex(o=>o.id===t.id);a>=0?e[a]=t:e.push(t),this._data={...this._data,pages:e}}_removePage(t){this._data={...this._data,pages:this._data.pages.filter(e=>e.id!==t)}}_putBlock(t){let e=this._data.blocks.slice(),a=e.findIndex(o=>o.id===t.id);a>=0?e[a]=t:e.push(t),this._data={...this._data,blocks:e}}_onEvent(t){if(!(!this._data||!t)){if(t.kind==="page"){let e=t.page;if(this._dropped.has(e.id))return;t.quem&&t.quem===(this._user.person||this._user.name)&&this._escreveu(e.id);let a=this._page(e.id);if(this._isDirty(e.id)&&a){e.text===a.text&&this._confirma(e),this._putPage({...e,text:a.text});return}this._confirma(e),this._poeFolha(e)}else if(t.kind==="page_deleted")this._folhaSaiu(t.id);else if(t.kind==="marks"){let e={...this._data.marks||{}};t.marks?e[t.id]=t.marks:delete e[t.id],this._data={...this._data,marks:e}}else if(t.kind==="block"){this._putBlock(t.block);let e=this._pad&&this._block(this._pad.block);this._view().name==="now"&&(!e||!this._mine(e))&&(this._peek=null,this._choice=null,this._setPad(this._nowPad()))}else if(t.kind==="block_deleted")this._tiraBloco(t.id);else if(t.kind==="block_restored")this._voltaBloco(t);else if(t.kind==="category"){let e=this._cats().slice(),a=e.findIndex(o=>o.id===t.category.id);a>=0?e[a]=t.category:e.push(t.category),this._data={...this._data,categories:e}}else if(t.kind==="category_deleted"){let e=this._data.blocks.map(a=>a.category===t.id?Object.fromEntries(Object.entries(a).filter(([o])=>o!=="category")):a);this._data={...this._data,categories:this._cats().filter(a=>a.id!==t.id),blocks:e}}else if(t.kind==="reset"){this._applyReset(t.data);return}else if(t.kind==="correria")this._correria={...this._correria,ultimo:t.ultimo||null};else if(t.kind==="rooms")this._rooms=t.rooms||null;else if(t.kind==="notebook")this._notebook=t.notebook||null;else if(t.kind==="settings"){let e=["ai_entity","ai_photos","correria"].some(i=>(t.app&&t.app[i])!==this._app(i,void 0)),a=this._aiOn(),o=(t.app&&t.app.correria)!==this._app("correria",void 0);this._data={...this._data,periods:t.periods,app:t.app},e&&this._refreshAi(),(o||!a)&&this._aiOn()&&this._loadVoice()}this._tick()}}_applyReset(t){let e=this._trocaTudo(t);this._pad=null,this._peek=null,this._choice=null,this._slotKey=null;let a=this._view();a.name==="block"&&!this._block(a.id)?this._go("/blocos",!0):this._enterView();for(let o of e)this._viraNova(o,fr);this._tick()}_onInk(t){let e=this._spreadText();e!=null&&(this._caretAbs=this._absOf(t.target,t.target.selectionStart)),this._onInkText(e??t.target.value)}_lastPad(t){let e=this._pagesOf(t);return{block:t,page:e.length?e[e.length-1].id:"new"}}_setPad(t,{keepTurn:e=!1}={}){let a=this._pad;a&&t&&a.block===t.block&&a.page===t.page||(e||(clearTimeout(this._turnTimer),this._turn=null,this._pendingPad=null),this._pad=t,a&&this._leave(a))}_padEntryPad(t){return t?t.page&&this._page(t.page)?{block:t.block,page:t.page}:this._lastPad(t.block):null}_slot(){let t=this._schedule(),e=Je(new Date(this._now));return{entries:t,min:e,cur:Xe(t,e),next:qi(t,e)}}_openNow(){return Ei(this._schedule(),Je(new Date(this._now)))}_nowLabel(t){return t?`Agora: ${t} ${t===1?"anota\xE7\xE3o aberta":"anota\xE7\xF5es abertas"}`:"Agora"}_keyOf(t){return t?`${t.min}|${t.block}|${t.page||""}`:""}_pickIn(t){return t?t.entries.find(e=>this._keyOf(e)===this._choice)||t.main:null}_nowPad(){let{cur:t}=this._slot();if(this._peek){let e=this._padEntryPad(this._pickIn(this._peek));if(e)return e}return t?this._padEntryPad(this._pickIn(t)):null}_enterView(){if(!this._data)return;let t=this._view();if(t.name!=="shelf"&&(this._sel=null),t.name==="block"){if(!this._block(t.id))return;let e=this._openAt&&this._openAt.block===t.id?this._openAt.page:null;this._openAt=null,this._setPad(e&&(e==="new"||this._page(e))?{block:t.id,page:e}:this._lastPad(t.id))}else t.name==="now"?(this._peek=null,this._choice=null,this._setPad(this._nowPad()),this._scrollChip=!0):this._pad&&this._leave(this._pad);if(t.name==="config"){let e=this._configTab();e==="integracoes"&&(this._refreshAi(!1),this._aiOn()&&!this._voice&&this._loadVoice(),this._aiOn()&&this._loadUsage()),e==="dados"&&this._loadBackups()}}_tick(){if(this._now=Date.now(),!this._data)return;let{cur:t}=this._slot(),e=t?`${t.min}|${t.entries.map(r=>this._keyOf(r)).join(",")}`:"";if(e===this._slotKey)return;let o=!(this._slotKey==null)&&this._view().name==="now"&&!this._peek,i=this.renderRoot&&this.renderRoot.querySelector("textarea.ink");o&&i&&this.renderRoot.activeElement===i||(this._slotKey=e,this._choice=null,this._scrollChip=!0,o&&this._setPad(this._nowPad()))}_peekAt(t){let{cur:e}=this._slot();this._choice=null;let a=e&&t.min===e.min?null:t;if(!a)return this._backToNow();this._peek=a;try{history.state&&history.state.rvPeek||history.pushState({...history.state||{},rvPeek:!0},"")}catch{}this._setPad(this._nowPad()),this._haptic("light")}_backToNow(){if(this._peek&&history.state&&history.state.rvPeek&&!history.state.rvSheet)return history.back();this._peekOff()}_peekOff(){this._peek=null,this._choice=null,this._scrollChip=!0,this._setPad(this._nowPad())}_choose(t){this._choice=this._keyOf(t),this._setPad(this._padEntryPad(t))}_snap(t){let e=this._block(t.block),a=this._pagesOf(t.block),o=t.page!=="new"?this._page(t.page):null,i=o?a.indexOf(o):a.length,r=this.renderRoot.querySelector("textarea.ink");return{text:o?o.text:"",paper:e?e.paper:"pautado",created:o?o.created:null,times:o?o.times:[],num:i+1,total:a.length+(o?0:1),scroll:r&&this._pad&&this._pad.page===t.page?r.scrollTop:0}}_flip(t){if(this._turn||!this._pad)return;let e=this._pad,a=this._pagesOf(e.block),o=e.page==="new"||!this._page(e.page),i=o?a.length:a.findIndex(c=>c.id===e.page),r=this._fullOn()&&a.length>1,n;if(r&&!o&&t>0&&i>=a.length-1)n=a[0].id;else if(r&&t<0&&i<=0)n=a[a.length-1].id;else{if(this._fullOn()&&t>0&&(o||i>=a.length-1))return this._haptic("light");if(t>0){if(o)return this._haptic("light");if(i>=a.length-1){if(!a[i].text.trim())return this._showToast("Escreva nesta folha antes de abrir outra.");n="new"}else n=a[i+1].id}else{if(i<=0)return this._haptic("light");n=a[i-1].id}}this._haptic("light");let l={block:e.block,page:n};if(this._spread()){let c=this.renderRoot.querySelector("textarea.ink");c&&this.renderRoot.activeElement===c&&n!=="new"&&c.blur(),this._setPad(l),n==="new"&&this.updateComplete.then(()=>(this.renderRoot.querySelector("textarea.ink")||{focus(){}}).focus({preventScroll:!0}));return}if(n==="new"){let c=this.renderRoot.querySelector("textarea.ink");c&&c.focus({preventScroll:!0})}else{let c=this.renderRoot.querySelector("textarea.ink");c&&this.renderRoot.activeElement===c&&c.blur()}if(zd()){this._setPad(l);return}if(t>0){let c=this._snap(e);this._setPad(l),this._turn={dir:"next",snap:c,key:Date.now()}}else this._turn={dir:"prev",snap:this._snap(l),key:Date.now()},this._pendingPad=l;clearTimeout(this._turnTimer),this._turnTimer=setTimeout(()=>{let c=this._pendingPad;this._pendingPad=null,c&&this._setPad(c,{keepTurn:!0}),this._turn=null;let p=this.renderRoot.querySelector("textarea.ink");p&&!this._turn&&(p.scrollTop=0)},xd)}_touchStart(t){let e=t.touches&&t.touches[0];this._tx=e?{x:e.clientX,y:e.clientY,at:Date.now()}:null}_touchEnd(t){let e=this._tx;this._tx=null;let a=t.changedTouches&&t.changedTouches[0];if(!e||!a||Date.now()-e.at>600)return;let o=a.clientX-e.x,i=a.clientY-e.y;Math.abs(o)>60&&Math.abs(i)<45&&this._flip(o<0?1:-1)}async _openPage(t,e=null){this._closeSheet();let a=this._view();a.name==="block"&&a.id===t||a.name==="now"&&this._pad&&this._pad.block===t?this._setPad(e?{block:t,page:e}:this._lastPad(t)):(this._openAt={block:t,page:e},await this._go(`/bloco/${t}`)),e==="new"&&this.updateComplete.then(()=>{let o=this.renderRoot.querySelector("textarea.ink");o&&o.focus({preventScroll:!0})})}_view(){let t=(this._path||"").replace(/\/+$/,""),e;return(e=t.match(/^\/bloco\/([a-z0-9]+)$/i))?{name:"block",id:e[1]}:t==="/blocos"?{name:"shelf"}:t==="/buscar"?{name:"search"}:t==="/mais"?{name:"more"}:t==="/graficos"?{name:"graficos"}:t==="/relatorio"?{name:"relatorio"}:t==="/categorias"?{name:"categorias"}:t==="/sobre"?{name:"sobre"}:(e=t.match(/^\/config(?:\/(integracoes|dados|aparencia|opcoes))?$/))?{name:"config",tab:e[1]||"integracoes"}:{name:"now"}}async _go(t,e=!1,a=null){this._sheet&&this._closeSheet(),this._buscaSaiu(),this._popping&&await this._popping;let o=!e&&!!(history.state&&history.state.rvPeek&&!history.state.rvSheet),i=(history.state&&history.state.rvDepth||0)+(e||o?0:1),r={...a||{},rvDepth:i,rvPath:t};e||o?history.replaceState(r,""):history.pushState(r,""),this._path=t,this._enterView();let n=this.renderRoot&&this.renderRoot.querySelector("main");n&&n.scrollTo({top:0,behavior:"instant"})}_back(){history.state&&history.state.rvDepth>0?history.back():this._go("",!0)}_openFromMenu(t){this._haptic("light"),this._go(t,!1,{rvUp:!0})}_openReport(){this._view().name!=="relatorio"&&this._go("/relatorio")}_repQuery(t){let e=nt.get(Rs,{})||{},a=new URLSearchParams;return t&&a.set("parte","1"),e.categoria&&(e.categoria==="sem"||this._cat(e.categoria))&&a.set("categoria",e.categoria),e.bloco&&this._block(e.bloco)&&a.set("bloco",e.bloco),t&&a.set("tema",this._dark?"escuro":"claro"),a.set("cor",this._accent().fill),a.toString()}_repEscolher(t,e){let a={...nt.get(Rs,{})||{}};a[t]=e||"",t==="categoria"&&(a.bloco=""),nt.set(Rs,a),this.requestUpdate()}_repLoad(){if(this._view().name!=="relatorio"||this._dadosNaoAbriu()||!aa(this._data)){this._repKey=null,this._repErro="";return}let t=a=>`<style>p{margin:16px 0;color:var(--rv-text-2,#888)}</style><p>${a}</p>`;if(!this.api.reportUrl){this._repKey!=="previa"&&(this._repKey="previa",this._repHtml=t("Na pr\xE9via, o relat\xF3rio n\xE3o abre."),this.requestUpdate());return}let e=this._repQuery(!0);this._repKey!==e&&(this._repKey=e,this._repHtml||(this._repHtml=t("Abrindo o relat\xF3rio\u2026")),fetch(this.api.reportUrl(e)).then(a=>a.ok?a.text():Promise.reject(Ds(a))).then(a=>{if(this._repKey!==e)return;let o=$i(a);this._repErro="",this._repHtml=a,this._repEscolhas=o.escolhas,this.requestUpdate(),this._repEmojis(o.faltam)}).catch(a=>{this._repKey===e&&(this._repErro=a.code==="sessao"?a.message:nr(a,"MemorIA"),this.requestUpdate())}))}_repDeNovo(){this._repErro="",this._repKey=null,this.requestUpdate()}_histLoad(){let t=this._view().name==="graficos",e=t&&!this._histAqui;this._histAqui=t,!(!e||!this.api.historico)&&this.api.historico().then(a=>{this._hist=a,this._histFalhou=!1,this.requestUpdate()}).catch(()=>{this._histFalhou=!0})}_repEmojis(t){let e=t&&t.length?Ai(t):{};if(!Object.keys(e).length)return;let a=()=>{clearTimeout(o),this._repEsperando=!1,this.requestUpdate()},o=setTimeout(a,4e3);this._repEsperando=!0,this.requestUpdate(),fetch(new URL("relatorio/emojis",location.href),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({glifos:e})}).then(a,a)}_baixarPdf(t){if(!this.api.reportUrl)return t.preventDefault(),this._showToast("Na pr\xE9via o PDF n\xE3o \xE9 baixado.");if(this._repEsperando)return t.preventDefault();ki(t)&&this._showToast("Baixando o PDF\u2026")}_renderReport(){let t=this._renderHead("Relat\xF3rio",null,!this._sideOn());if(this._dadosNaoAbriu()||!aa(this._data))return d`<section class="page relatorio-tela">${t}${this._vazia("clipboard-list","Nenhuma folha",d`<p>O relatório aparece quando houver folhas escritas.</p>`,!this._allBlocks().length,!0)}</section>`;let e=this._repEscolhas,a=this.api.reportUrl?this.api.reportUrl(this._repQuery(!1)).replace(/\/relatorio\?/,"/relatorio.pdf?"):"#",o=(p,h)=>{let u=p==="bloco"&&this._allBlocks().find(x=>x.id===h),b=p==="categoria"&&this._cat(h);return u?this._cv(u):b?Rt(ft(b.color)||ft("grafite"),this._dark):""},i=(p,h,u,b,x="")=>{let _=(e[p]||"")===h;return d`<button type="button" class="pick ${x?"list":""} ${_?"on":""}" style=${x} role="radio" aria-checked=${_?"true":"false"} @click=${()=>{this._haptic("light"),this._repEscolher(p,h)}}>${x?d`<span class="dot"></span>`:m(b)}<span>${u}</span></button>`},r=(p,h,u,b)=>d`<div class="field"><span class="flabel" id=${p}>${m(h,"lbl-ic")}${u}</span><div class="chip-row grid" role="radiogroup" aria-labelledby=${p}>${b}</div></div>`,n=(p,h)=>(p.find(u=>u.id===h)||{}).nome,l=e&&([e.categoria==="sem"?"Sem categoria":n(e.categorias,e.categoria),n(e.blocos,e.bloco)].filter(Boolean).join(", ")||"Todos os blocos"),c=e?this._renderFiltros("filtros",Ad,l,d`${e.categorias.length?r("rep-cat","tag","Categoria",[i("categoria","","Todas","layers"),...e.categorias.map(p=>i("categoria",p.id,p.nome,"tag",o("categoria",p.id))),...e.sem?[i("categoria","sem","Sem categoria","x")]:[]]):g}
          ${r("rep-bloco","notebook","Bloco",[i("bloco","","Todos","layers"),...[...e.blocos].sort((p,h)=>!!p.arquivado-!!h.arquivado).map(p=>i("bloco",p.id,p.nome,p.arquivado?"archive":"notebook",p.arquivado?"":o("bloco",p.id)))])}`):g;return d`<section class="page relatorio-tela">
      ${t}
      ${""}
      <div class="rep-tools">
        ${e?d`<div class="panel alto-lista">${c}</div>`:g}
        <a class="btn primary" href=${a} download=${e&&e.pdf||"anotacoes.pdf"} aria-disabled=${this._repEsperando?"true":"false"} @click=${p=>this._baixarPdf(p)}>${m("download")}Baixar PDF</a>
      </div>
      ${this._repErro?lr(this._repErro,()=>this._repDeNovo()):d`<rel-corpo class="rep-corpo" .html=${this._repHtml||""}></rel-corpo>`}
    </section>`}_fromMenu(){return la.includes(this._view().name)&&!!(history.state&&history.state.rvUp)}_toMenu(){this._fromMenu()?history.back():this._go("/mais",!0)}_onSwipeStart(t){this._sw=this._sheet||this._cam||this._turn?null:Zr(t,".pad")}_onSwipeEnd(t){let e=Qr(t,this._sw);if(this._sw=null,!e||this._sheet||this._cam)return;let a=[["now",""],["shelf","/blocos"],["search","/buscar"],["more","/mais"]],o=this._view().name;if(o==="block"){if(e>0)return;this._haptic("light"),this._back();return}if(la.includes(o)){if(e>0)return;this._haptic("light"),this._toMenu(),Ms(this,"more",e);return}let i=a.findIndex(([n])=>n===o),r=i+e;i<0||r<0||r>=a.length||(this._haptic("light"),this._goTab(a[r][1]),Ms(this,a[r][0],e))}_popEntry(t,e=1){if(!(history.state&&history.state[t]))return Promise.resolve();let a=new Promise(o=>{let i=()=>{clearTimeout(r),this._popWaiters=(this._popWaiters||[]).filter(n=>n!==i),this._popping===a&&(this._popping=null),o()},r=setTimeout(i,600);this._popWaiters=[...this._popWaiters||[],i]});return this._popping=a,history.go(-e),a}_focaBusca(){let t=[...this.renderRoot.querySelectorAll("main input[type=search]")].find(e=>e.offsetWidth);return t&&(t.focus(),t.select()),!!t}_goTab(t){let e=this._view().name;if(la.includes(e)){if(t==="/mais")return this._toMenu();if(t!==""&&this._fromMenu()){this._afterPop=t,history.back();return}}if(t===""){if(e==="now"){this._peek&&this._backToNow();let o=this.renderRoot.querySelector("main");o&&o.scrollTo({top:0});return}let a=history.state&&history.state.rvDepth||0;a>0?history.go(-a):this._go("",!0);return}if(t==="/blocos"&&e==="block"){this._go(t,!0);return}this._go(t,e!=="now")}_overWant(){return!!(this._sheet&&(this._rec||this._chatRec||this._sheet==="chat"&&an()))}_overSync(){if(!this._sheet||this._cam)return;let t=!!(history.state&&history.state.rvOver),e=this._overWant();if(e&&!t)try{history.pushState({...history.state||{},rvOver:!0},"")}catch{}else!e&&t&&!this._overPop&&(this._overPop=!0,history.back())}_onPopState(){if(this._sobra=!1,this._overPop){this._overPop=!1;for(let a of[...this._popWaiters||[]])a();return}if(this._passo&&!(history.state&&history.state.rvStep)&&(this._passo=!1,this._sheet==="new"&&history.state&&history.state.rvSheet&&!this._cam)){if(this._sair)return this._sairDescartar();this._stopVoice(),this._importToken=0,this._setForm({step:"pick",error:null,note:null,rec:"off"});for(let a of[...this._popWaiters||[]])a();return}if(this._sheet&&history.state&&history.state.rvSheet&&!history.state.rvOver&&!this._cam&&this._overWant()){let a=!!this._rec;a&&this._stopVoice(),this._chatRec&&this._chatMicCancel(),ro(),a&&this._form&&this._form.step==="voice"&&this._setForm({rec:"off"}),this.requestUpdate();for(let o of[...this._popWaiters||[]])o();return}if(this._sheet&&!this._parentSheet&&(this._guardaPula||!(history.state&&history.state.rvSheet))&&!this._cam&&this._guardaPop()){for(let a of[...this._popWaiters||[]])a();return}if(this._cam&&!(history.state&&history.state.rvCam)&&this._closeCamera(!0),this._parentSheet&&!(history.state&&history.state.rvSub)){let a=this._parentSheet;this._parentSheet=null,this._sheet&&history.state&&history.state.rvSheet&&(this._sheet=a.sheet,this._form=a.form)}this._sheet&&!(history.state&&history.state.rvSheet)&&(this._stopVoice(),this._chatStop(),this._sheet=null,this._form=null),this._peek&&!(history.state&&history.state.rvPeek)&&!this._sheet&&this._peekOff(),this._sel&&!(history.state&&history.state.rvSel)&&!this._sheet&&(this._sel=null);let t=history.state&&history.state.rvPath||"";if(t!==this._path){this._path=t;let a=this._view();a.name==="block"&&this._data&&!this._block(a.id)?this._go("/blocos",!0):this._enterView(),a.name==="search"&&this._folhasNoLugar()}for(let a of[...this._popWaiters||[]])a();let e=this._afterPop;this._afterPop=null,e!=null&&this._go(e,!0)}async _openSheet(t,e=null){let a=!!this._sheet;if(!a&&this._popping&&await this._popping,this._sheet=t,this._form=e,this._falta="",this._guardaAbriu(),!a&&matchMedia("(hover: hover) and (pointer: fine)").matches&&this.updateComplete.then(()=>{let o=this.renderRoot&&this.renderRoot.querySelector(".sheet");o&&!o.contains(this.renderRoot.activeElement)&&o.focus({preventScroll:!0})}),!a)try{history.pushState({...history.state||{},rvSheet:!0},"")}catch{}}_closeSheet(){if(!this._sheet)return Promise.resolve();this._releaseImages(),this._stopVoice(),this._sheet==="chat"&&this._chatStop();let t=!!this._parentSheet,e=!!(history.state&&history.state.rvStep);this._parentSheet=null,this._passo=!1,this._sheet=null,this._form=null;let a=this._sobra&&!e;return this._sobra=!1,this._popEntry("rvSheet",(t?2:1)+(e||a?1:0)+(history.state&&history.state.rvOver?1:0))}_passoEntra(t=!1){if(this._sheet!=="new"||history.state&&history.state.rvStep)return;let e={...history.state||{},rvStep:!0,rvOver:!1,rvCam:!1};try{t||this._sobra?history.replaceState(e,""):history.pushState(e,""),this._passo=!0}catch{}this._sobra=!1}_sobraSai(){this._sobra&&(this._sobra=!1,history.state&&history.state.rvSheet&&!history.state.rvStep&&history.back())}_openSubSheet(t,e){if(!this._sheet)return this._openSheet(t,e);this._parentSheet={sheet:this._sheet,form:this._form},this._sheet=t,this._form=e;try{history.pushState({...history.state||{},rvSheet:!0,rvSub:!0},"")}catch{}}_sheetBack(){this._parentSheet&&history.state&&history.state.rvSub?history.back():this._fechar()}_guardaSalvar(t){return{block:"_saveBlockSheet",category:"_saveCategorySheet",bulk:"_applyBulk",pagemenu:"_savePageMenu",new:"_salvarNova"}[t]||null}_mudou(){return this._sheet==="new"?!!this._guarda&&!!this._textoDaNova().trim():super._mudou()}_textoDaNova(){let{result:t,text:e}=this._form||{};return t||e||""}_salvarNova(){return this._importToken=0,this._createFromText(this._textoDaNova())}_openConfirm(t){return this._openSubSheet("confirm",t)}_setForm(t){this._falta&&this._falta in t&&(this._falta=""),this._form={...this._form,...t}}async _recusar(t){this._falta=t,await this.updateComplete,js(this.renderRoot&&this.renderRoot.querySelector(`.sheet [data-obrigatorio="${t}"]`))}_haptic(t){this.env&&this.env.haptic&&this.env.haptic(t)}_showToast(t,e=null){this._toastTira&&this._toastTira(),this._toast={text:t,action:e,id:Date.now()},this._toastTira=Zi(Gi(t,!!e),()=>this._toast=null)}_userName(){let t=go();return(this._user&&this._user.name||t&&t.user&&t.user.name||"").trim().split(/\s+/)[0]}_administra(){return Rn()}_aiOn(){return this._app("ai_off",!1)!==!0}_aiEff(){return this._aiOn()?this._ai||{}:{ready:!1,images:!1,entities:[],off:!0}}async _setAiOn(t){await this._saveSettings({app:{ai_off:t?null:!0}}),t&&(this._refreshAi(),this._loadVoice(!0))}async _loadVoice(t=!1){if(!(!this.api||!this.api.voiceStatus)){try{this._voice=await this.api.voiceStatus(t)}catch(e){this._voice={ready:!1,fora:!0,reason:e.message}}this.requestUpdate()}}async _chooseVoice(t){await this._saveSettings({app:{voice_engine:t||null}}),await this._loadVoice(!0),this._showToast("Fala para texto atualizada")}_renderMicBtn(){return!this._aiOn()||!this._voice||!this._voice.ready?g:d`<button class="mic-top" aria-label="Falar: adicionar folha falando" title="Falar" @click=${()=>this._openNew("voice")}>${m("mic")}<span class="top-lbl">Falar</span></button>`}async _startVoice(){if(this._rec||!this._form)return;this._setForm({step:"voice",rec:"starting",secs:0,level:0,error:null});let t=new De(e=>this._voiceLevel=e);this._rec=t;try{await t.start()}catch(e){t.cancel(),this._rec===t&&(this._rec=null),this._form&&this._form.step==="voice"&&this._setForm({rec:"off",error:ho(e)});return}if(this._rec!==t||!this._form||this._form.step!=="voice")return t.cancel();this._setForm({rec:"on"}),clearInterval(this._recTimer),this._recTimer=setInterval(()=>{if(this._rec!==t)return clearInterval(this._recTimer);let e=t.seconds();this._setForm({secs:e,level:this._voiceLevel||0}),e>=120&&this._finishVoice()},120)}_stopVoice(){clearInterval(this._recTimer),this._rec&&this._rec.cancel(),this._rec=null}async _finishVoice(){let t=this._rec;if(!t)return;clearInterval(this._recTimer),this._rec=null;let e=t.stop();if(e.length<16e3*.4){this._setForm({rec:"off",error:"N\xE3o ouvi nada. Toque no microfone e fale."});return}let a=this._importToken=Date.now();this._setForm({step:"loading",error:null,prevStep:"voice",loadingText:"Transcrevendo o que voc\xEA disse\u2026"});try{let o=await this.api.voiceText(e);if(this._importToken!==a||this._sheet!=="new")return;this._setForm({text:o.text,heard:o.text,result:""}),this._readText(!0)}catch(o){if(this._importToken!==a||this._sheet!=="new")return;this._setForm({step:"voice",rec:"off",error:o.message||"N\xE3o consegui transcrever."})}}_renderVoiceStep(t){let e=this._form,a=e.rec==="on",o=Math.floor((e.secs||0)/60),i=String(Math.floor((e.secs||0)%60)).padStart(2,"0"),r=this._block(e.target);return d`
      ${t}
      <div class="voice ${a?"on":""}">
        ${""}
        ${a?d`<div class="voice-mic" style="--lvl:${(e.level||0).toFixed(2)}" aria-hidden="true"><span class="voice-ring"></span>${m("mic")}</div>`:d`<button class="voice-mic" aria-label="Começar a falar" @click=${()=>this._startVoice()}><span class="voice-ring"></span>${m("mic")}</button>`}
        <div class="voice-state">${a?d`<b>Ouvindo…</b> <span class="voice-time">${o}:${i}</span>`:e.rec==="starting"?"Abrindo o microfone\u2026":"Toque no microfone e fale"}</div>
        <p class="voice-hint">${a?"Toque em Pronto quando terminar.":d`Por exemplo: <i>“Reunião de sexta: levar o orçamento e confirmar o horário com a Ana”</i>.`}</p>
        ${r?d`<p class="voice-hint">Vai para <b>${r.name}</b> (dá para trocar na revisão).</p>`:g}
      </div>
      ${e.error?d`<div class="imp-error">${m("circle-alert")}<span>${e.error}</span></div>`:g}
      <div class="sheet-actions">
        <button class="btn primary" ?disabled=${!a} @click=${()=>this._finishVoice()}>${m("sparkles")}Pronto</button>
      </div>
    `}_renderVoicePanel(){let t=this._voice,e=this._app("voice_engine","")||"",a=t&&t.options||[],o=!t||this._voiceChecking,i=o?"off":t.ready&&!t.missing?"ok":t.ready?"warn":"bad",r=o?"Verificando\u2026":t.ready?"Pronto para ouvir":"Sem fala para texto",n=o?"":t.ready?`Transcreve com ${t.name}.${t.missing?" O escolhido n\xE3o foi encontrado: usando o autom\xE1tico.":""}`:t.reason||"",l=async()=>{this._voiceChecking=!0,this.requestUpdate(),await this._loadVoice(!0),this._voiceChecking=!1,this.requestUpdate()};return d`<div class="panel" id="falar">
      ${this._secHead("mic","Falar","Quem transforma a sua fala em texto.")}
      <div class="ai-state ${i}"><span class="dot"></span><div><b>${r}</b>${n?d`<span>${n}</span>`:g}</div></div>
      ${a.length||e?d`<label class="field">
            <span class="flabel">${m("mic","lbl-ic")}Fala para texto</span>
            <select class="select" aria-label="Fala para texto" @change=${c=>this._chooseVoice(c.target.value)}>
              <option value="" ?selected=${!e}>Automático${t&&t.auto?`: ${t.auto.name}`:""}</option>
              ${a.map(c=>d`<option value=${c.id} ?selected=${c.id===e}>${c.name}</option>`)}
              ${e&&!a.some(c=>c.id===e)?d`<option value=${e} selected>${e==="correria.gemini"?"Gemini (pelo CorrerIA)":e} (não encontrado)</option>`:g}
            </select>
            ${e==="correria.gemini"&&t&&!t.missing?d`<span class="field-hint">${m("info")}<span>O áudio vai para o Google. No nível grátis, o Google usa o áudio para melhorar os produtos dele.</span></span>`:g}
          </label>`:g}
      <div class="ai-actions"><button class="btn outline" ?disabled=${o} @click=${l}>${m("rotate-ccw")}Verificar de novo</button></div>
      ${t&&!t.ready&&!t.fora?d`<div class="steps-box">
            <b>Como configurar</b>
            <ol class="steps">
              <li>Com o <a class="site" href="https://www.nabucasa.com/" target="_blank" rel="noopener noreferrer">Home Assistant Cloud</a>, a fala para texto já vem pronta.</li>
              <li>Sem ele, instale o app Whisper e aceite a integração que o Home Assistant oferecer. Ele é de graça e roda em casa.</li>
              <li>Volte aqui, toque em Verificar de novo e escolha o motor na lista.</li>
            </ol>
          </div>`:g}
    </div>`}async _loadUsage(){if(this.api.usage){try{this._usage=await this.api.usage()}catch{this._usage=null}this.requestUpdate()}}_renderUsage(){let t=this._ai||{};return gn({u:this._usage,day:this._usageDay,onDay:e=>(this._usageDay=e,this.requestUpdate()),head:this._secHead("chart-column","Uso da IA","Quantas vezes o app usou a IA, dia a dia."),app:"MemorIA",using:[t.using&&t.using.id,t.photos&&t.photos.id],names:Object.fromEntries((t.entities||[]).map(e=>[e.id,e.name])),kinds:vn})}async _refreshAi(t=!0){if(!(!t&&Date.now()-this._aiAt<6e4)){this._aiChecking=!0,this.requestUpdate();try{this._ai=await this.api.aiStatus()}catch(e){this._ai={...this._ai,ready:!1,images:!1,reason:e.message}}this._aiAt=Date.now(),this._aiChecking=!1,this.requestUpdate()}}async _chooseAi(t,e="ai_entity"){await this._saveSettings({app:{[e]:t}}),await this._refreshAi(),this._showToast("IA do app atualizada")}_openAiSettings(){this._closeSheet(),this._go("/config",this._view().name!=="now").then(()=>this.updateComplete.then(()=>{let t=this.renderRoot.querySelector("#leitura-ia");t&&t.scrollIntoView({block:"start",behavior:"smooth"})}))}async _loadBackups(){try{this._backups=await this.api.backups()}catch(t){this._backups={available:!1,error:t.message,backups:[]}}this.requestUpdate()}async _createBackup(){this._busy="backup",this.requestUpdate();try{let t=await this.api.createBackup();this._showToast("Backup criado"),this._haptic("success"),await this._loadBackups()}catch(t){this._showToast(`N\xE3o consegui criar o backup. ${t.message}`)}this._busy=null,this.requestUpdate()}_export(t,e){this.api.exportUrl(t)||(e.preventDefault(),this._showToast("Na pr\xE9via os arquivos n\xE3o s\xE3o baixados."))}_pickImport(){let t=this.renderRoot.querySelector("#mm-import");t&&(t.value="",t.click())}_onImportFile(t){let e=[...t.target.files||[]];t.target.value="";let a=e[0];if(!a)return;if(e.filter(i=>/\.(txt|md|markdown)$/i.test(i.name)||/^text\/(plain|markdown)$/.test(i.type||"")).length===e.length)return this._confereTextos(e);if(e.length>1)return this._showToast("Escolha um backup sozinho ou s\xF3 arquivos de texto.");this._openConfirm({title:"Importar arquivo?",text:`Os blocos e folhas de agora s\xE3o trocados pelos de \u201C${kt(a.name,40)}\u201D. Antes, o app guarda uma c\xF3pia do que existe hoje em Vers\xF5es anteriores.`,label:"Importar",run:async()=>{this._closeSheet();try{let i=await this.api.importFile(a);this._haptic("success"),this._showToast(`Importado: ${rt(i.blocks,"bloco","blocos")} e ${rt(i.pages,"folha","folhas")}`)}catch(i){this._showToast(["unauthorized","unavailable"].includes(i.code)?i.message:`N\xE3o consegui importar. ${i.message}`)}}})}async _confereTextos(t){let e=[];for(let o of t){let i=Vn(await o.arrayBuffer());if(i==null)return this._showToast(`\u201C${kt(o.name,40)}\u201D n\xE3o \xE9 um arquivo de texto.`);e.push({nome:o.name,texto:i})}let a=Yn(e,this._data);if(!a.length)return this._showToast("Nenhum texto nesses arquivos.");this._openSheet("textos",{textos:e,blocos:a})}_renderTextos(){let t=this._form,e=a=>a.folhas.map(o=>jt(yt(o.texto))||"Folha em branco").join(", ");return d`
      ${this._sheetHead("Trazer anota\xE7\xF5es",null,"upload")}
      <p class="sheet-note top">Cada arquivo vira um bloco novo, e cada título com ##, uma folha.</p>
      <div class="data-list">
        ${t.blocos.map(a=>d`<div class="data-item"><div><b>${m("notebook","lbl-ic")}${a.nome}</b><span title=${e(a)}>${rt(a.folhas.length,"folha","folhas")}${a.arquivado?" \xB7 arquivado":""} · ${e(a)}</span></div></div>`)}
      </div>
      <div class="sheet-actions">
        <button class="btn outline" @click=${()=>this._sheetBack()}>${m("x")}Cancelar</button>
        <button class="btn primary" ?disabled=${t.busy} @click=${()=>this._trazTextos()}>${m("check")}${t.busy?"Trazendo\u2026":`Trazer ${rt(t.blocos.length,"bloco","blocos")}`}</button>
      </div>
    `}async _trazTextos(){let t=this._form;if(!t.busy){this._setForm({busy:!0});try{let e=await this.api.importTexts(t.textos);this._closeSheet(),this._haptic("success"),this._showToast(`${rt(e.blocks,"bloco novo","blocos novos")}, com ${rt(e.pages,"folha","folhas")}`,{label:"Ver",run:()=>this._go("/blocos")})}catch(e){this._sheet==="textos"&&this._setForm({busy:!1}),this._showToast(["unauthorized","unavailable","limite"].includes(e.code)?e.message:`N\xE3o consegui trazer. ${e.message}`)}}}async _openApagados(){this._openSheet("apagados",{list:null,error:null}),await this._lerApagados()}async _lerApagados(){try{let t=await this.api.apagados();this._sheet==="apagados"&&this._setForm({list:t})}catch(t){this._sheet==="apagados"&&this._setForm({error:t.message})}}async _trazDeVolta(t){try{let e=await this.api.voltaApagado(t.id);this._onEvent({kind:"block_restored",...e}),this._haptic("success"),this._showToast(t.tipo==="bloco"?"Bloco de volta aos blocos":`Folha de volta ao bloco ${kt(e.block.name,22)}`,{label:"Ver",run:()=>this._openPage(e.block.id,t.tipo==="folha"?t.id:null)})}catch(e){this._showToast(e.message)}await this._lerApagados()}_renderApagados(){let t=this._form;return d`
      ${this._sheetHead("Apagados",null,"rotate-ccw")}
      ${t.error?d`<div class="imp-error">${m("circle-alert")}<span>${t.error}</span></div>`:t.list==null?d`<div class="imp-loading"><span class="spin">${m("loader-circle")}</span><span>Carregando…</span></div>`:t.list.length?d`<div class="data-list apagados">
                ${t.list.map(e=>d`<div class="data-item"><div><b>${m(e.tipo==="bloco"?"notebook":"file-text","lbl-ic")}${e.nome}</b><span>${e.tipo==="bloco"?`Bloco com ${rt(e.folhas,"folha","folhas")}`:e.bloco} · ${this._dateTime(e.em)}</span></div>
                    <button class="btn outline sm" aria-label="Trazer de volta: ${e.nome}" @click=${()=>this._trazDeVolta(e)}>${m("rotate-ccw")}Trazer de volta</button></div>`)}
              </div>`:d`<p class="sheet-note top">Nada apagado nos últimos 30 dias.</p>`}
    `}async _openVersoesDaFolha(t){this._openSubSheet("folhaversoes",{page:t,list:null,error:null});try{await this._flushSave(t);let e=await this.api.versoesDaFolha(t);this._sheet==="folhaversoes"&&this._setForm({list:e})}catch(e){this._sheet==="folhaversoes"&&this._setForm({error:e.message})}}async _voltaVersao(t,e){let a=(this._page(t)||{}).text;try{let o=await this.api.voltarFolha(t,e.em);this._closeSheet(),this._confirma(o),this._poeFolha(o),this._haptic("success"),this._showToast(`Folha como estava em ${this._dateTime(e.em)}`,{label:"Desfazer",run:()=>this._voltaTexto(t,a,o.text,"Folha como estava antes")})}catch(o){this._showToast(o.message)}}_renderVersoesDaFolha(){let t=this._form;return d`
      ${this._sheetHead("Vers\xF5es desta folha",null,"archive-restore")}
      ${t.error?d`<div class="imp-error">${m("circle-alert")}<span>${t.error}</span></div>`:t.list==null?d`<div class="imp-loading"><span class="spin">${m("loader-circle")}</span><span>Carregando…</span></div>`:t.list.length?t.list.map(e=>d`<div class="versao">
                  <div class="data-item"><div><b>${this._dateTime(e.em)}</b></div>
                    <button class="btn outline sm" aria-label="Voltar a ${this._dateTime(e.em)}" @click=${()=>this._voltaVersao(t.page,e)}>${m("archive-restore")}Voltar a esta</button></div>
                  <div class="versao-txt" tabindex="0" role="group" aria-label="Texto de ${this._dateTime(e.em)}">${yt(e.text)}</div>
                </div>`):d`<p class="sheet-note top">Nenhuma versão desta folha. A primeira aparece quando ela mudar depois de uma hora parada.</p>`}
    `}_confirmRestoreBackup(t){this._openConfirm({title:"Restaurar este backup?",text:`Os blocos e folhas de agora s\xE3o trocados pelos do backup de ${this._dateTime(t.date)}. Antes, o app guarda uma c\xF3pia do que existe hoje.`,label:"Restaurar",run:async()=>{this._closeSheet();try{let e=await this.api.restoreBackup(t.name);this._showToast(`Backup restaurado: ${rt(e.pages,"folha","folhas")}`)}catch(e){this._showToast(e.message)}}})}async _openVersions(){this._openSheet("versions",{list:null,error:null});try{let t=await this.api.versions();this._sheet==="versions"&&this._setForm({list:t})}catch(t){this._sheet==="versions"&&this._setForm({error:t.message})}}_confirmRestoreVersion(t){this._openConfirm({title:"Restaurar esta vers\xE3o?",text:`Os blocos e folhas de agora s\xE3o trocados pelos de ${this._dateTime(t.when)}. Antes, o app guarda uma c\xF3pia do que existe hoje.`,label:"Restaurar",run:async()=>{this._closeSheet();try{await this.api.restoreVersion(t.name),this._showToast("Vers\xE3o restaurada")}catch(e){this._showToast(e.message)}}})}_confirmErase(){let t=this._data;this._openConfirm({title:"Apagar tudo?",text:`Saem ${rt(t.blocks.length,"bloco","blocos")} e ${rt(t.pages.length,"folha","folhas")}. Uma c\xF3pia fica guardada em Vers\xF5es anteriores.`,label:"Apagar tudo",danger:!0,run:async()=>{this._closeSheet();try{await this.api.eraseAll(),this._showToast("Tudo apagado. Uma c\xF3pia ficou em Vers\xF5es anteriores.")}catch(e){this._showToast(e.message)}}})}_dateTime(t){let e=new Date(t),a=o=>String(o).padStart(2,"0");return`${a(e.getDate())}/${a(e.getMonth()+1)}/${e.getFullYear()} \xE0s ${a(e.getHours())}:${a(e.getMinutes())}`}_openBlockSheet(t,e={}){let a=t||null,o=this._cat(this._shelfCat());this._openSheet("block",{id:a?a.id:null,de:a,name:a?a.name:e.name||"",color:a?a.color:Go(this._data.blocks,re.map(i=>i.id),"lilas"),paper:a?a.paper:"pautado",periods:a?[...a.periods||[]]:[],times:a?[...a.times||[]]:[],dur:a&&a.dur||0,category:a?a.category||"":o&&!o.inactive?o.id:"",owner:a?a.owner||"":this._novoDono(),archived:!!(a&&a.archived),nbAuto:!!(a&&a.nb_auto),nb:!!a&&(a.nb===!0||a.nb_auto===!0),rooms:a?[...a.rooms||[]]:[],equips:a?[...a.equips||[]]:[...e.equips||[]],eqQ:"",eqAdding:!1}),this._loadPeople(),a||this._cursorNo(".sheet input[type=text]")}_cursorNo(t){this.updateComplete.then(()=>{let e=this.renderRoot.querySelector(t),a=this.renderRoot.activeElement;!e||a&&a!==e&&a.matches("input, textarea, select")&&a.closest(".sheet")===e.closest(".sheet")||e.focus()})}async _loadPeople(){if(this.api.people)try{let t=await this.api.people();Array.isArray(t.people)&&(this._people=t.people),Array.isArray(t.pessoas)&&(this._pessoas=t.pessoas),(t.person||"")!==this._me()&&(this._user={...this._user,person:t.person||""},this._cache={...this._cache,data:null},this._view().name==="now"&&!this._sheet&&this._enterView()),this.requestUpdate()}catch{}}async _saveBlockSheet(t={},e=!1){let a=this._form;if(a.busy)return;let o=this._guarda,i=a.de||this._block(a.id)||{};a.id&&!("archived"in t)&&!!a.archived!=!!i.archived&&(t={...t,archived:!!a.archived});let r=!!a.id&&(i.nb===!0||i.nb_auto===!0),n=!!a.id&&!!a.nb&&!r;a.id&&!!a.nb!==r&&(t={...t,nb:!!a.nb}),a.id&&a.nb&&!!a.nbAuto!=!!i.nb_auto&&(t={...t,nb_auto:!!a.nbAuto});let l={name:(a.name||"").trim()||"Novo bloco",color:a.color,paper:a.paper,periods:a.periods,times:a.times,dur:(a.periods.length||a.times.length)&&a.dur||0,category:a.category||"",owner:Ke(a.owner||""),...this._roomsOn()&&this._invRooms().length?{rooms:a.rooms||[]}:{},...this._equipsOn()&&this._invItems().length?{equips:a.equips||[]}:{},...t};a.id&&(l.id=a.id),this._setForm({busy:!0});try{let c=b=>!b||b.length===0;if(a.id&&a.de)for(let b of Object.keys(l))b!=="id"&&(JSON.stringify(l[b])===JSON.stringify(i[b])||c(l[b])&&c(i[b]))&&delete l[b];let p=await this.api.saveBlock(l);if(this._guarda!==o)return this._onEvent({kind:"block",block:p});if(e&&!a.id){this._onEvent({kind:"block",block:p}),this._openBlockSheet(null),this._form={...this._form,category:l.category,owner:a.owner||"",paper:a.paper},this._abriuOutro(p.name);return}let h=this._janelaEst,u=!a.id&&!!this.janela&&!!h&&h.depois==="folha";u?h.trocando=!0:this._janelaSalvou(p.name),await this._closeSheet(),this._onEvent({kind:"block",block:p}),this._haptic("success"),"archived"in t?this._afterArchive(p,!!t.archived):a.id?this._showToast("Bloco salvo"):u?(h.depois=null,await this._openNew("pick",p.id),h.trocando=!1):this.janela||this._openPage(p.id,"new"),n&&await this._nbMandar(p.id)}catch(c){if(c.code==="largado")return;this._sheet==="block"&&this._guarda===o&&this._setForm({busy:!1}),this._showToast(qe("N\xE3o consegui salvar o bloco",c))}}_afterArchive(t,e){if(!e)return this._showToast("Bloco de volta aos blocos");let a=this._view();a.name==="block"&&a.id===t.id&&this._go("/blocos",!0),this._showToast("Bloco arquivado",{label:"Desfazer",run:()=>this._setArchived(t,!1)})}async _setArchived(t,e){try{let a=await this.api.saveBlock({id:t.id,archived:e});this._onEvent({kind:"block",block:a}),this._haptic("success"),this._afterArchive(a,e)}catch(a){this._showToast(`N\xE3o consegui ${e?"arquivar":"desarquivar"}: ${a.message}`)}}_confirmDeleteBlock(){let t=this._form,e=this._block(t.id);if(!e)return;let a=this._pagesOf(e.id).length;this._openConfirm({title:`Apagar \u201C${kt(e.name,24)}\u201D?`,text:a>1?`As ${a} folhas deste bloco tamb\xE9m ser\xE3o apagadas.`:a?"A folha deste bloco tamb\xE9m ser\xE1 apagada.":"Este bloco est\xE1 vazio.",label:"Apagar bloco",danger:!0,run:async()=>{this._closeSheet();try{await Promise.all(this._pagesOf(e.id).map(o=>this._flushSave(o.id))),await this.api.deleteBlock(e.id),this._tiraBloco(e.id,!0),this._showToast("Bloco apagado",{label:"Desfazer",run:()=>this._desfazApagarBloco(e.id)})}catch(o){this._showToast(`N\xE3o consegui apagar: ${o.message}`)}}})}async _desfazApagarBloco(t){try{this._onEvent({kind:"block_restored",...await this.api.restoreBlock(t)}),this._haptic("success"),this._showToast("Bloco de volta aos blocos")}catch(e){this._showToast(qe("N\xE3o consegui desfazer",e))}}_freeCatColor(){return Go(this._cats(),re.map(t=>t.id),"grafite")}_openCategorySheet(t){this._openSheet("category",{id:t?t.id:null,name:t?t.name:"",color:t?t.color:this._freeCatColor(),inactive:!!(t&&t.inactive)}),t||this._cursorNo(".sheet input[type=text]")}_putCategory(t){this._onEvent({kind:"category",category:t})}async _saveCategorySheet(t=!1){let e=this._form,a=(e.name||"").trim();if(e.busy)return;if(!a)return this._recusar("name");let o=this._guarda;this._setForm({busy:!0});try{let i=await this.api.saveCategory({...e.id?{id:e.id,inactive:!!e.inactive}:{},name:a,color:e.color});if(this._putCategory(i),this._guarda!==o)return;if(t&&!e.id){this._openCategorySheet(null),this._abriuOutro(i.name);return}this._janelaSalvou(i.name),this._closeSheet(),this._haptic("success"),this._showToast(e.id?"Categoria salva":"Categoria criada")}catch(i){if(i.code==="largado")return;this._sheet==="category"&&this._guarda===o&&this._setForm({busy:!1}),this._showToast(i.message)}}_confirmDeleteCategory(){let t=this._cat(this._form.id);if(!t)return;let e=this._data.blocks.filter(a=>a.category===t.id).length;this._openConfirm({title:e?`Inativar \u201C${kt(t.name,24)}\u201D?`:`Apagar \u201C${kt(t.name,24)}\u201D?`,...e?{icon:"eye-off"}:{},text:e?`Est\xE1 em ${e===1?"1 bloco":`${e} blocos`}: vai para Inativas e sai da escolha dos blocos novos. Os blocos continuam na categoria.`:"Nenhum bloco usa esta categoria.",label:e?"Inativar":"Apagar categoria",danger:!e,run:async()=>{this._closeSheet();try{let a=await this.api.deleteCategory(t.id);if(a&&a.inativa)return this._putCategory(a.category),this._showToast("Categoria inativa");this._onEvent({kind:"category_deleted",id:t.id}),nt.get(Pe,"")===t.id&&nt.set(Pe,""),this._showToast("Categoria apagada")}catch(a){this._showToast(`N\xE3o consegui apagar: ${a.message}`)}}})}async _saveSettings(t){let e={periods:this._data.periods,app:this._data.app},a={...this._data.app,...t.app||{}},o={...this._data.periods,...t.periods||{}};this._data={...this._data,app:a,periods:o};try{let i=await this.api.saveSettings(t);this._data={...this._data,...i}}catch(i){this._data={...this._data,...e},this._showToast(`N\xE3o consegui salvar: ${i.message}`)}this._tick()}_whenParts(t,e=!0){let a=Ht(this._data),o=[];for(let i of t.periods||[]){let r=pa(i);r&&o.push({icon:r.icon,label:r.label,time:a[i]})}for(let i of t.times||[])o.push({icon:"clock",label:i,time:i});if(e){let i=this._pagesOf(t.id).filter(r=>(r.times||[]).length).length;i&&o.push({icon:"pin",label:rt(i,"folha com hor\xE1rio","folhas com hor\xE1rio")})}return o}async _openPageMenu(t=null){let e=this._pad;t&&e&&e.page!==t&&(this._rollOpen(e.block,t),await this.updateComplete);let a=this._pad,o=a&&a.page!=="new"?this._page(a.page):null;o&&this._openSheet("pagemenu",{page:o.id,times:[...o.times||[]],dur:o.dur||0,block:o.block})}async _savePageMenu(){let t=this._form,e=t&&this._page(t.page);if(!e)return this._closeSheet();let a=[...new Set((t.times||[]).map(Lt).filter(Boolean))].sort(),o={};if(a.join()!==(e.times||[]).toSorted().join()&&(o.times=a),(t.dur||0)!==(e.dur||0)&&(o.dur=a.length&&t.dur||0),Object.keys(o).length&&(await this._savePageMeta(e.id,o),this._tick()),t.block&&t.block!==e.block)return this._movePage(e.id,t.block);this._closeSheet(),this._showToast("Folha salva")}async _setPageDur(t,e){await this._savePageMeta(t,{dur:e}),this._tick()}_durPick(t,e){let a=t&&!Io.includes(t),o=n=>n.closest(".field").querySelectorAll("select.tp-box"),i=n=>{let[l,c]=o(n.currentTarget);l.value="",c.value="",this._dpHour="",window.__selectSheet&&window.__selectSheet.open&&window.__selectSheet.open(l)},r=Number(this._dpHour||0);return d`<div class="field">
      <span class="flabel" id="dur-l">${m("hourglass","lbl-ic")}Fica no Agora</span>
      <div class="chip-row grid dur-pick" data-sc-grade role="radiogroup" aria-labelledby="dur-l">
        ${Io.map(n=>d`<button class="pick ${t===n?"on":""}" role="radio" aria-checked=${t===n?"true":"false"} @click=${()=>e(n)}>${m(n?"hourglass":"arrow-right-left")}<span>${n?Ma(n):"At\xE9 o pr\xF3ximo"}</span></button>`)}
        <button class="pick ${a?"on":""}" role="radio" aria-checked=${a?"true":"false"} @click=${i}>${m(a?"hourglass":"plus")}<span>${a?Ma(t):"Outro tempo"}</span></button>
      </div>
      <select class="tp-box" tabindex="-1" aria-label="Horas" @change=${n=>{this._dpHour=n.target.value,this.requestUpdate();let l=o(n.target)[1];this.updateComplete.then(()=>window.__selectSheet&&window.__selectSheet.open(l))}}><option value="" hidden selected></option>${Array.from({length:25},(n,l)=>d`<option value=${l}>${l} h</option>`)}</select>
      <select class="tp-box" tabindex="-1" aria-label="Minutos" @change=${n=>{let l=Number(this._dpHour||0)*60+Number(n.target.value||0),[c,p]=o(n.target);c.value="",p.value="",l>=5&&l<=1440&&e(l)}}><option value="" hidden selected></option>${(r===24?[0]:Array.from({length:12},(n,l)=>l*5)).filter(n=>r||n).map(n=>d`<option value=${n}>${Ma(r*60+n)}</option>`)}</select>
    </div>`}async _setPageTimes(t,e){let a=[...new Set(e.map(Lt).filter(Boolean))].sort();await this._savePageMeta(t,{times:a}),this._tick()}async _movePage(t,e){let a=this._page(t),o=this._block(e);if(!a||!o||a.block===e)return;let i=a.block,r=this._pagesOf(i),n=r.indexOf(a),l=r[n-1]||r[n+1];this._closeSheet();let c=this._pad&&this._pad.page===t;if(c&&(this._pad={block:i,page:l?l.id:"new"}),!await this._savePageMeta(t,{block:e})){c&&(this._pad={block:i,page:t});return}this._showToast(`Folha movida para ${kt(o.name,22)}`,{label:"Ver",run:()=>this._openPage(e,t)})}_confirmDeletePage(t){let e=this._page(t);e&&this._openConfirm({title:"Apagar esta folha?",text:e.text.trim()?`\u201C${kt(jt(yt(e.text)),60)}\u201D ser\xE1 apagada.`:"A folha em branco ser\xE1 apagada.",label:"Apagar folha",danger:!0,run:()=>{this._closeSheet();let a={...this._page(t)||e};this._deletePage(t)&&(this._haptic("medium"),this._showToast("Folha apagada",{label:"Desfazer",run:()=>this._desfazApagar(a)}))}})}_openLinkSheet(t){this._openSubSheet("link",{page:t,url:"",name:"",error:""}),this._cursorNo('.sheet textarea[aria-label="Link"]')}_renderLinkSheet(){let t=this._form;return d`
      ${this._sheetHead("Adicionar link")}
      <label class="field">
        <span class="flabel">${m("link","lbl-ic")}Link</span>
        <textarea class="grow" rows="1" inputmode="url" autocomplete="off" autocapitalize="off" spellcheck="false" data-obrigatorio="url" aria-required="true" aria-invalid=${t.error||this._falta==="url"?"true":"false"} .value=${t.url} placeholder="https://…" aria-label="Link" @input=${e=>this._setForm({url:e.target.value,error:""})} @keydown=${e=>Kt(e)&&(e.preventDefault(),this._addLink())}></textarea>
        ${t.error||this._falta==="url"?d`<span class="field-error" role="alert">${t.error||"Escreva o link."}</span>`:g}
      </label>
      <label class="field">
        <span class="flabel">${m("pencil","lbl-ic")}Nome</span>
        <textarea class="grow" rows="1" maxlength="120" .value=${t.name} placeholder="Ex.: Receita do bolo" aria-label="Nome do link" @input=${e=>this._setForm({name:e.target.value})} @keydown=${e=>Kt(e)&&(e.preventDefault(),this._addLink())}></textarea>
      </label>
      <div class="sheet-actions">
        <button class="btn outline outro" @click=${()=>this._addLink(!0)}>${m("plus")}Adicionar e abrir outro</button>
        <button class="btn primary" @click=${()=>this._addLink()}>${m("plus")}Adicionar</button>
      </div>
    `}async _addLink(t=!1){let e=this._form,a=this._page(e.page);if(!a)return this._closeSheet();if(!(e.url||"").trim())return this._recusar("url");let o=Ii(e.url);if(!o){this._setForm({error:"Esse link n\xE3o abre. Use um endere\xE7o como https://site.com.br"});return}if(this._putPage({...a,text:Li(a.text,o,e.name)}),this._queueSave(a.id,0),t)return this._setForm({url:"",name:"",error:""}),this._abriuOutro("");this._closeSheet(),this._haptic("success"),this._showToast("Link adicionado")}_limpaMarcados(t){let e=this._page(t),a=e?e.text:"",{text:o,n:i}=Ko(a);this._closeSheet(),i&&(this._putPage({...e,text:o}),this._queueSave(t,0),this._haptic("success"),this._showToast(i===1?"1 item tirado da folha":`${i} itens tirados da folha`,{label:"Desfazer",run:()=>this._voltaTexto(t,a,o,"Itens de volta \xE0 folha")}))}_voltaTexto(t,e,a,o){let i=this._page(t),r=i&&(i.text===a?e:Ka(a,e,i.text));if(typeof r!="string")return this._showToast("N\xE3o consegui desfazer. A folha mudou depois.");this._putPage({...i,text:r}),this._queueSave(t,0),this._showToast(o)}async _copyPage(t){let e=this._page(t);if(e){try{await navigator.clipboard.writeText(e.text),this._showToast("Texto copiado")}catch{this._showToast("N\xE3o consegui copiar")}this._closeSheet()}}_defaultTarget(){let t=this._pad,e=t&&this._block(t.block);if(e&&!e.archived)return e.id;let a=this._blocks().find(o=>this._mine(o))||this._blocks()[0];return a?a.id:null}_addHere(t){return t.name==="shelf"?this._openBlockSheet(null):t.name==="categorias"?this._openCategorySheet(null):this._openNew()}_addLabel(t){return t.name==="shelf"?"Novo bloco":t.name==="categorias"?"Nova categoria":"Adicionar"}_addRotulo(t){let e=this._addLabel(t);return e==="Adicionar"?e:`Adicionar: ${e.toLowerCase()}`}async _openNew(t="pick",e=null){let a=(e&&this._block(e)?e:null)||this._defaultTarget();if(!a){this._openBlockSheet(null);return}this._releaseImages(),this._importToken=0;let o=this._openSheet("new",{target:a,step:t==="text"?"text":t==="voice"?"voice":"pick",text:"",images:[],result:"",provider:null,error:null,note:null});return t==="voice"&&this.updateComplete.then(()=>this._startVoice()),t==="photos"&&this._pickFiles("photos"),t==="scan"&&this._openCamera(),t==="text"&&this._focusSheetText(),o}_escreveu(t){let e=Ua(new Date),a=this._escritas&&this._escritas.dia===e?this._escritas.ids:[];this._escritas={dia:e,ids:[t,...a.filter(o=>o!==t)].slice(0,10)}}_folhaDeHoje(){let t=this._escritas;if(this.janela||!t||t.dia!==Ua(new Date))return null;let e=t.ids.map(o=>this._page(o)).find(o=>o&&o.text.trim()&&!(this._block(o.block)||{archived:1}).archived);return["now","block"].includes(this._view().name)&&this._pad&&this._pad.page===(e||{}).id?null:e||null}_write(){if(this.janela){this._passoEntra(),this._setForm({step:"escrever",result:"",error:null,note:null});return}let t=this._form.target;this._closeSheet(),this._openPage(t,"new")}_focusSheetText(){this._cursorNo(".sheet textarea")}_pickFiles(t){let e=this.renderRoot.querySelector(t==="scan"?"#mm-scan":"#mm-photos");e&&(e.value="",e.click())}_releaseImages(){let t=this._form;if(t&&t.images)for(let e of t.images)e.url&&URL.revokeObjectURL(e.url)}_isHaAndroid(){return/Home Assistant\//.test(navigator.userAgent)&&/Android/.test(navigator.userAgent)}async _onFiles(t){let e=r=>r.type==="application/pdf"||/\.pdf$/i.test(r.name||""),a=[...t.target.files||[]].filter(r=>!r.type||r.type.startsWith("image/")||e(r)).slice(0,6);if(t.target.value="",a.some(e)&&(a=[a.find(e)]),!a.length)return this._sobraSai();this._sheet!=="new"&&await this._openNew("pick");let o=this._form.step==="review";this._setForm({step:"loading",error:null,loadingText:"Preparando as fotos\u2026",prevStep:o?"review":"pick"});let i=[];for(let r of a)if(e(r)){let{files:n}=await no([r]);n[0]&&i.push({mime:"application/pdf",data:n[0].data,url:"",pdf:!0,nome:n[0].nome})}else i.push(await rs(r));this._readImages(i,o)}_readImages(t,e){if(this._sheet!=="new"||!t.length)return;e||this._passoEntra();let a=e?[...this._form.images||[],...t]:(this._releaseImages(),t);this._setForm({step:"loading",images:a,prevStep:e?"review":"pick",loadingText:t.some(o=>o.pdf)?"Lendo o PDF com IA\u2026":t.length>1?`Lendo ${t.length} fotos com IA\u2026`:"Lendo a foto com IA\u2026"}),this._runExtract({images:t,appending:e})}async _runExtract({text:t,images:e,appending:a=!1}){let o=this._importToken=Date.now(),i=()=>o===this._importToken&&this._sheet==="new",r=a?(this._form.result||"").trim():"";try{let n=await this.api.extract({text:t,images:e?e.map(({data:c,mime:p})=>({data:c,mime:p})):void 0});if(!i())return;let l=(n.text||"").trim();if(!l){let c=t?"A IA n\xE3o devolveu nada para essa mensagem.":"N\xE3o consegui ler essa foto. Tente mais de perto e com boa luz.";a?this._setForm({step:"review",note:c}):this._setForm({step:t?"text":"pick",error:c});return}this._haptic("success"),this._setForm({step:"review",result:r?`${r}

${l}`:l,provider:n.provider||null,note:null,error:null})}catch(n){if(!i())return;if(t){this._setForm({step:"review",result:t.trim(),provider:"local",note:n.code==="grande"?n.message:"A IA n\xE3o respondeu, ent\xE3o mantive o texto como veio."});return}a?this._setForm({step:"review",note:n.message||"Algo deu errado"}):this._setForm({step:"pick",error:n.message||"Algo deu errado"})}}_readText(t){let e=(this._form.text||"").trim();if(!e){this._focusSheetText();return}if(t&&this._aiEff().ready){this._setForm({step:"loading",error:null,note:null,prevStep:this._form.heard?"voice":"text",loadingText:"Organizando com IA\u2026"}),this._runExtract({text:e});return}this._createFromText(e)}async _pasteClipboard(){try{let t=await navigator.clipboard.readText();if(!t)throw new Error("empty");this._setForm({text:t,result:"",error:null})}catch{this._focusSheetText(),this._showToast("Toque e segure no campo para colar")}}_createFromText(t,e=!1){let a=this._block(this._form.target)?this._form.target:this._defaultTarget();if(!a||!t.trim())return;if(this.janela)return this._janelaCriarFolha(a,t,e);let o=Date.now(),i={id:Xt(),block:a,text:t.trim(),times:[],created:o,updated:o};if(this._putPage(i),this._queueSave(i.id,0),e)return this._outroFolha(i.text);this._haptic("success"),this._closeSheet(),this._openPage(a,i.id),this._page(i.id).text===i.text&&this._showToast("Folha criada")}async _openCamera(t={}){let e=navigator.mediaDevices,a=!!t.chat;if(!e||!e.getUserMedia){if(a)return this._chatAttach("fotos");this._pickFiles("scan");return}let o=!a&&!!(this._form&&this._form.step==="review");this._cam={status:"starting",shots:[],torch:!1,torchOk:!1,appending:o,chat:a,flash:0};try{history.pushState({...history.state||{},rvCam:!0},"")}catch{}try{let i=await e.getUserMedia({audio:!1,video:{facingMode:{ideal:"environment"},width:{ideal:1920},height:{ideal:1440}}});if(!this._cam){i.getTracks().forEach(c=>c.stop());return}this._stream=i;let r=i.getVideoTracks()[0],n=r&&r.getCapabilities?r.getCapabilities():{};this._cam={...this._cam,status:"live",torchOk:!!n.torch},await this.updateComplete;let l=this.renderRoot.querySelector(".cam video");l&&(l.srcObject=i,l.play().catch(()=>{}))}catch(i){if(!this._cam)return;let r=i&&(i.name==="NotAllowedError"||i.name==="SecurityError");this._cam={...this._cam,status:"error",error:r?"Sem permiss\xE3o para usar a c\xE2mera. Libere a c\xE2mera para o app do Home Assistant nas configura\xE7\xF5es do celular, ou escolha uma foto.":"N\xE3o consegui abrir a c\xE2mera. Voc\xEA pode escolher uma foto da galeria."}}}_stopStream(){this._stream&&this._stream.getTracks().forEach(t=>t.stop()),this._stream=null}_closeCamera(t=!1){if(!this._cam)return;this._stopStream();let e=this._cam.shots||[];if(!this._cam.used)for(let a of e)URL.revokeObjectURL(a.url);this._cam=null,t||this._popEntry("rvCam")}async _toggleTorch(){let t=this._stream&&this._stream.getVideoTracks()[0];if(!t)return;let e=!this._cam.torch;try{await t.applyConstraints({advanced:[{torch:e}]}),this._cam={...this._cam,torch:e}}catch{this._cam={...this._cam,torchOk:!1}}}async _shoot(){let t=this.renderRoot.querySelector(".cam video");if(!t||!t.videoWidth||!this._cam||this._cam.shots.length>=6)return;let e=1800,a=Math.min(1,e/Math.max(t.videoWidth,t.videoHeight)),o=document.createElement("canvas");o.width=Math.round(t.videoWidth*a),o.height=Math.round(t.videoHeight*a),o.getContext("2d").drawImage(t,0,0,o.width,o.height);let i=await new Promise(n=>o.toBlob(n,"image/jpeg",.86));if(!i||!this._cam)return;let r=await rs(i,e);this._haptic("light"),this._cam={...this._cam,shots:[...this._cam.shots,r],flash:Date.now()}}async _useShots(){if(!this._cam||!this._cam.shots.length)return;let t=this._cam.shots,e=this._cam.appending,a=this._cam.chat;if(this._cam={...this._cam,used:!0},!a&&!e&&this._sheet==="new"&&history.state&&history.state.rvCam&&!history.state.rvStep)return this._closeCamera(!0),this._passoEntra(!0),this._readImages(t,!1);if(this._closeCamera(),this._popping&&await this._popping,a)return this._chatAddShots(t);this._sheet!=="new"&&await this._openNew("pick"),this._readImages(t,e&&this._form.step==="review")}_cameraFallback(){let t=this._cam&&this._cam.appending;if(this._cam&&this._cam.chat)return this._closeCamera(),this._chatAttach("fotos");if(!t&&this._sheet==="new"&&history.state&&history.state.rvCam&&!history.state.rvStep){this._closeCamera(!0);try{history.replaceState({...history.state,rvCam:!1},""),this._sobra=!0}catch{}return this._pickFiles("scan")}this._closeCamera(),t&&this._form&&this._setForm({step:"review"}),this._pickFiles("scan")}render(){if(!this._ready)return d`<div class="root"><div class="app"><main><div class="boot-msg">${this._bootError?d`${m(this._bootError[0])}<span>${this._bootError[1]}</span>`:d`<span class="spin">${m("loader-circle")}</span><span>Abrindo o caderno…</span>`}</div></main></div></div>`;let t=this._view(),e=this._accent(),a=this._dark,o=this._accent(),i=`--rv-accent:${e.fill};--rv-accent-ink:${a?e.claro||e.fill:e.ink};--rv-accent-soft:${is(e.fill,a?.18:.14)};--rv-accent-ink-light:${e.ink};--mm-cor-app:${o.fill};`;if(this.janela)return d`<div class="root" style=${i}>
        ${this._renderSheet()} ${this._renderToast()} ${this._renderCamera()}
        <input id="mm-photos" class="sr" type="file" accept="image/*,application/pdf" ?multiple=${!this._isHaAndroid()} tabindex="-1" aria-hidden="true" @change=${n=>this._onFiles(n)} @cancel=${()=>this._sobraSai()} />
        <input id="mm-scan" class="sr" type="file" accept="image/*" capture="environment" tabindex="-1" aria-hidden="true" @change=${n=>this._onFiles(n)} @cancel=${()=>this._sobraSai()} />
      </div>`;let r;return t.name==="block"?r=this._renderBlock(t.id):t.name==="shelf"?r=this._renderShelf():t.name==="search"?r=this._renderSearch():t.name==="more"?r=this._renderMore():t.name==="config"?r=this._renderConfig():t.name==="categorias"?r=this._renderCategories():t.name==="graficos"?r=ar(this,m):t.name==="relatorio"?r=this._renderReport():t.name==="sobre"?r=this._renderAbout():r=this._dadosNaoAbriu()?d`<section class="page">${this._renderHead("Agora",null)}</section>`:this._renderNow(),d`
      <div class="root" style=${i}>
        <div class="app">
          ${!this.env||this.env.topbar?d`<header class="topbar"><div class="title">Memor<b>IA</b></div></header>`:g}
          ${this._semConexao()?d`<div class="offline" role="status">${m("wifi-off")}<span>${this._semConexao()}</span></div>`:this._dadosFaixa()}
          ${this._renderSide(t)}
          <main @touchstart=${n=>this._onSwipeStart(n)} @touchend=${n=>this._onSwipeEnd(n)}>${r}</main>
          ${""}
          ${this._fullOn()?d`<button class="mic-top full-sair" @click=${()=>this._setFull(!1)} aria-label="Sair da tela cheia" title="Sair da tela cheia (Esc)">${m("minimize")}<span class="top-lbl">Sair da tela cheia</span></button>`:g}
          ${this._editing!=null?this._renderWriteBar():this._renderNav(t)}
        </div>
        ${this._renderSheet()} ${this._renderToast()} ${this._renderCamera()}
        <input id="mm-photos" class="sr" type="file" accept="image/*,application/pdf" ?multiple=${!this._isHaAndroid()} tabindex="-1" aria-hidden="true" @change=${n=>this._onFiles(n)} @cancel=${()=>this._sobraSai()} />
        <input id="mm-scan" class="sr" type="file" accept="image/*" capture="environment" tabindex="-1" aria-hidden="true" @change=${n=>this._onFiles(n)} @cancel=${()=>this._sobraSai()} />
        <input id="mm-import" class="sr" type="file" multiple accept=".zip,.json,.txt,.md,application/zip,application/x-zip-compressed,application/json,text/plain,text/markdown" tabindex="-1" aria-hidden="true" @change=${n=>this._onImportFile(n)} />
      </div>
    `}_marca(t,e=!1){return d`<button type="button" class="${t} marca" tabindex="-1" aria-label="Ir para o Agora" title="Agora" @click=${()=>this._goTab("")}>${kn()}${e?g:d`Memor<span>IA</span>`}</button>`}_dobraLado(){let t=this._ladoCurto?"Abrir o menu":"Recolher o menu";return d`<button type="button" class="side-dobra" tabindex="-1" aria-label=${t} title=${t} @click=${()=>this._dobrarLado()}>${m(this._ladoCurto?"panel-left-open":"panel-left-close")}</button>`}_dobrarLado(){this._ladoCurto=!this._ladoCurto,Dd(this._ladoCurto),this.toggleAttribute("lado-curto",this._ladoCurto),this.updateComplete.then(()=>window.dispatchEvent(new Event("resize")))}_renderSide(t){let e=this._shelfWho(),a=this._blocks().filter(c=>this._ofWho(c,e)),o=(this._sideQ||"").trim(),i=o?a.filter(c=>Ra(c.name,o)||this._pagesOf(c.id).some(p=>Ra(yt(p.text),o))):a,r=t.name==="block"&&a.some(c=>c.id===t.id),n=t.name==="block"?r?"":"shelf":t.name==="graficos"?"graficos":t.name==="relatorio"?"relatorio":la.includes(t.name)?"more":t.name,l=(c,p,h,u,b=0)=>d`<button class="side-link" data-caminho=${p||"/"} aria-current=${n===c?"page":"false"} aria-label=${b?this._nowLabel(b):g} @click=${()=>this._goTab(p)} title=${this._ladoCurto?h:g}>${m(u)}<span>${h}</span>${b?d`<span class="side-badge">${b>99?"99+":b}</span>`:g}</button>`;return d`<aside class="side" aria-label="Navegação">
      <div class="side-alto">${this._marca("side-brand",this._ladoCurto)}${this._dobraLado()}</div>
      <div class="side-nav">
        ${l("now","","Agora","clock-3",this._openNow())} ${l("search","/buscar","Folhas","file-text")}
        ${l("shelf","/blocos","Blocos","library")}
        ${l("graficos","/graficos","Gr\xE1ficos","chart-column")}
        ${l("relatorio","/relatorio","Relat\xF3rio","clipboard-list")}
        ${l("more","/mais","Mais","ellipsis")}
      </div>
      ${a.length?d`<div class="side-h"><span>Blocos</span><small>${a.length}</small></div>
            ${g}
            <label class="side-busca">${m("search")}<input type="search" placeholder="Procurar" aria-label="Procurar nos blocos" .value=${this._sideQ||""} @input=${c=>this._sideQ=c.target.value} /></label>
            <div class="side-lists" data-resultados>
              ${i.length?g:d`<p class="side-vazio">${ps}</p>`}
              ${Pt(i,c=>c.id,c=>d`<button class="side-list" data-resultado data-caminho=${`/bloco/${c.id}`} aria-current=${t.name==="block"&&t.id===c.id?"page":"false"} style=${this._cv(c)} @click=${()=>this._sideOpen(c.id)}>
                  <span class="side-tile">${m("notebook")}</span><span class="sl-name">${c.name}</span><span class="sl-num">${this._pagesOf(c.id).length||""}</span>
                </button>`)}
            </div>`:g}
      <div class="side-foot">MemorIA${this._version?` ${this._version}`:""}</div>
    </aside>`}_olharHaPath(){if(window.parent===window)return;let t=null;window.addEventListener("message",e=>{if(e.source!==window.parent||e.origin&&e.origin!==location.origin||!e.data||e.data.type!=="home-assistant/properties")return;let a=String(e.data.route&&e.data.route.path||"").replace(/\/+$/,"");if(a===t||(t=a,!a))return;let o=/^\/bloco\/([a-z0-9]+)$/i.exec(a);if(o)return this._sideOpen(o[1]);let i=/^\/novo\/([a-z_]{1,20})$/.exec(a);if(i)return this._abrirNovo(i[1]);let r=a==="/agora"?"":/^\/(blocos|buscar|mais|categorias|graficos|relatorio|sobre|config(\/(integracoes|dados|aparencia|opcoes))?)$/.test(a)?a:null;r!==null&&r!==this._path&&this._go(r)});try{window.parent.postMessage({type:"home-assistant/subscribe-properties"},"*")}catch{}}_abridorDe(t){switch(t){case"folha":return this.janela&&this.janela.equipamento?()=>this._folhaDoEquip(this.janela.equipamento,this.janela.nome):()=>this._openNew();case"bloco":return()=>this._openBlockSheet(null);case"categoria":return this._catsOn()?()=>this._openCategorySheet(null):null;default:return null}}_folhaDoEquip(t,e=""){let a=(this._data.blocks||[]).filter(r=>!r.archived&&(r.equips||[]).includes(t)),o=r=>Math.max(0,...this._data.pages.filter(n=>n.block===r.id).map(n=>n.updated||n.created||0)),i=a.sort((r,n)=>o(n)-o(r))[0];return i?this._openNew("pick",i.id):(this._janelaEst&&(this._janelaEst.depois="folha"),this._openBlockSheet(null,{name:e,equips:[t]}))}_abrirNovo(t){if(!this._ready){this._novoDepois=t;return}let e=this._abridorDe(t);e&&(this._closeSheet(),e())}async _janelaAbrir(){this._janelaEst||(this._janelaEst={tipo:this.janela.tipo,aberta:!1,fim:!1});let t=this._janelaEst;if(t.aberta||t.fim)return;let e=this._abridorDe(t.tipo);if(!e)return this._janelaFim({novo:"fechou",tipo:t.tipo,erro:"tipo"});t.aberta=!0,await e(),await this.updateComplete,t.fim||mo({novo:"pronto",tipo:t.tipo})}_janelaFim(t){let e=this._janelaEst||(this._janelaEst={tipo:this.janela.tipo,aberta:!1,fim:!1});e.fim||(e.fim=!0,mo(t),this.requestUpdate())}_janelaAdicionou(t){this.janela&&mo({novo:"adicionado",tipo:this.janela.tipo,...t?{nome:String(t).slice(0,80)}:{}})}_abriuOutro(t){this._haptic("success"),this._janelaAdicionou(t),this._guardaAbriu(),this.updateComplete.then(()=>{let e=this.renderRoot&&this.renderRoot.querySelector(".sheet");e&&(e.scrollTop=0)}),this._showToast("Adicionado. Pode adicionar o pr\xF3ximo.")}_janelaSalvou(t){this.janela&&this._janelaFim({novo:"salvo",tipo:this.janela.tipo,...t?{nome:String(t).slice(0,80)}:{}})}_outroFolha(t){let e=this._form.step==="escrever";this._releaseImages(),this._importToken=0;let a={text:"",images:[],result:"",provider:null,heard:null,error:null,note:null,busy:!1};!e&&history.state&&history.state.rvStep&&this._passo?(this._setForm(a),history.go(history.state.rvOver?-2:-1)):this._setForm({...a,step:e?"escrever":"pick"}),this._abriuOutro(jt(yt(t))||"Folha")}async _janelaCriarFolha(t,e,a=!1){if(this._form.busy)return;this._setForm({busy:!0});let o=Date.now();try{for(let[i,{texto:r}]of Se(e.trim()).entries()){let n=await this.api.savePage({id:Xt(),block:t,text:r,created:o+i});this._confirma(n),this._putPage(n)}if(a)return this._outroFolha(e.trim());this._haptic("success"),this._janelaSalvou(jt(yt(e.trim()))||"Folha"),this._closeSheet()}catch(i){this._sheet==="new"&&this._setForm({busy:!1}),this._showToast(qe("N\xE3o consegui salvar a folha",i))}}async _janelaFechar(){let t=this._janelaEst;if(!(!this.janela||t&&t.fim)){if(!t||!t.aberta||!this._sheet)return this._janelaFim({novo:"fechou",tipo:this.janela.tipo});if(this._sair&&this._mudou())return this._sairDescartar();this._cam&&this._closeCamera(),this._parentSheet&&await this._popEntry("rvSub"),this._fechar()}}_sideOpen(t){let e=this._view();e.name==="block"&&e.id===t||(this._closeSheet(),this._openAt={block:t,page:null},this._go(`/bloco/${t}`,e.name==="block"))}_renderNav(t){let e=(a,o,i,r,n=0)=>d`
      <button class="tab ${a.includes(t.name)?"on":""}" @click=${()=>this._goTab(o)} aria-label=${n?this._nowLabel(n):i}>${m(r)}<span>${i}</span>${n?d`<span class="badge">${n>99?"99+":n}</span>`:g}</button>
    `;return d`
      <nav>
        <div class="tabs">
          ${e(["now"],"","Agora","clock-3",this._openNow())} ${e(["search"],"/buscar","Folhas","file-text")}
          <button class="tab fab" @click=${()=>this._addHere(t)} aria-label=${this._addRotulo(t)} title=${this._addLabel(t)}>
            <span class="pill">${m("plus")}</span>
          </button>
          ${e(["shelf","block"],"/blocos","Blocos","library")} ${e(["more",...la],"/mais","Mais","ellipsis")}
        </div>
        ${this._full&&this._wide?d`<button class="full-exit" @click=${()=>this._setFull(!1)}>${m("minimize")}<span>Sair da tela cheia</span></button>`:g}
      </nav>
    `}_renderAddTop(){let t=this._view();return d`<button class="btn nova add-top" aria-label=${this._addRotulo(t)} title=${this._addLabel(t)} @click=${()=>this._addHere(t)}>${m("plus")}Adicionar</button>`}_renderHead(t,e,a=!1,o=!1,i="",r=!1,n=g){let l=this._userName(),c=e&&e.extra?e:null;return d`<header class="brand-head">
      <div class="head-row"><p class="eyebrow">${this._marca("brand")}${l?d`<span class="sep"> · </span>Olá, ${l}`:""}</p><div class="top-acts">${this._renderChatBtn()}${this._renderMicBtn()}${r?this._renderFullBtn():g}${this._renderAddTop()}</div></div>
      ${a?d`<button class="uplink" @click=${()=>this._toMenu()}>${m("chevron-left")}Mais</button>`:g}
      ${n!==g?d`<div class="title-row"><h1 class="page-title ${o?"fit-title":""}"><span class="mais-ic page-ic" aria-hidden="true">${m(tl[i||t]||"notebook")}</span>${t}</h1>${n}</div>`:d`<h1 class="page-title ${o?"fit-title":""}"><span class="mais-ic page-ic" aria-hidden="true">${m(tl[i||t]||"notebook")}</span>${t}</h1>`}
      ${c?d`<p class="status"><span class="dot ${c.tone||""}" aria-hidden="true"></span><span>${c.text}</span>${c.extra||g}</p>`:g}
    </header>${(i||t)==="Agora"?this._dadosCard():g}`}_renderNowEmpty(t,e,a,o=!1){return d`<section class="page">
      ${this._renderHead("Agora",t,!1,!1,"",!0)}
      ${this._vazia(o?"notebook-pen":"calendar-clock",e,a,o)}
    </section>`}_vazia(t,e,a,o=!1,i=!1){return this._dadosNaoAbriu()?this._dadosCard():d`<div class="panel now-empty"><div class="empty"><div class="em-icon">${m(t)}</div><h3>${e}</h3>${a}</div></div>
      <div class="sheet-actions">
        ${o?this._administra()?d`<button class="btn outline" @click=${()=>this._pickImport()}>${m("upload")}Importar backup</button>`:g:d`<button class="btn outline" @click=${()=>this._goTab("/blocos")}>${m("library")}Ver blocos</button>`}
        ${i&&!o?d`<button class="btn nova" @click=${()=>this._openNew()}>${m("plus")}Adicionar</button>`:d`<button class="btn nova" @click=${()=>this._openBlockSheet(null)}>${m("plus")}Novo bloco</button>`}
      </div>`}_othersTimed(){let t=e=>(e.periods||[]).length||(e.times||[]).length||this._pagesOf(e.id).some(a=>(a.times||[]).length);return this._blocks().filter(e=>e.owner&&!this._mine(e)&&t(e))}_renderNow(){let{entries:t,min:e,cur:a}=this._slot(),o=this._pad,i=o?this._block(o.block):null;if(!i){if(!this._data.blocks.length)return this._dadosNaoAbriu()?this._renderNowEmpty(null,"Comece um bloco",Qn,!0):d`<section class="page">${this._renderHead("Agora",null,!1,!1,"",!0)}${Er(rl,[["plus","Novo bloco",()=>this._openBlockSheet(null),"nova"],...this._administra()?[["upload","Importar backup",()=>this._pickImport()]]:[]])}</section>`;if(!this._blocks().some(b=>this._mine(b)))return this._renderNowEmpty(null,"Nada para agora",d`<p>Os blocos arquivados e os de outras pessoas ficam em Blocos.</p>`);if(t.length&&!a)return d`<section class="page">
          ${this._renderHead("Agora",null,!1,!1,"",!0)}
          ${this._renderTline(jo(t,e,Xn),null)}
          <div class="panel now-empty now-idle"><div class="empty"><div class="em-icon">${m("calendar-clock")}</div><h3>Nada agora</h3><p>Toque num horário para espiar.</p></div></div>
        </section>`;let p=pa(ye(e,Ht(this._data))),h=this._othersTimed(),u=h.length===1?`${kt(h[0].name,30)} \xE9 de ${h[0].owner}: s\xF3 abre no Agora de ${h[0].owner}.`:h.length?`Os blocos de outras pessoas (${h.slice(0,3).map(b=>kt(b.name,24)).join(", ")}${h.length>3?"\u2026":""}) s\xF3 abrem no Agora delas.`:"";return this._renderNowEmpty({text:p.label,tone:"off"},"Nada com hor\xE1rio",d`<p>Um bloco ou uma folha com horário abre aqui sozinho. Escolha o horário no lápis do bloco, em Blocos, ou no ⋯ da folha.</p>${u?d`<p class="now-whose">${u}</p>`:g}`)}let r=pa(ye(e,Ht(this._data))),n=jo(t,e,Xn),l=this._peek||a,c;return this._peek?c={text:`Espiando ${fe(this._peek.min)}`,tone:"off",extra:d`<button class="text-btn now-btn" @click=${()=>this._backToNow()}>${m("clock-3")}Voltar para agora</button>`}:a?c=null:c={text:r.label,tone:"off"},d`
      <section class="page">
        ${this._renderHead(i.name,c,!1,!0,"Agora",!0)}
        ${this._renderTline(n,a)}
        ${l&&l.entries.length>1?d`<div class="switcher">
              ${l.entries.map(p=>{let h=this._block(p.block);if(!h)return g;let u=this._keyOf(this._pickIn(l))===this._keyOf(p);return d`<button class="pick list ${u?"on":""}" style=${this._cv(h)} @click=${()=>this._choose(p)}><span class="dot"></span><span>${h.name}${p.page?" \xB7 folha":""}</span></button>`})}
            </div>`:g}
        ${this._renderPad()}
      </section>
    `}_renderTline(t,e){let a=t.filter(o=>this._block(o.main.block));return a.length?d`<div class="tline" role="list" aria-label="Agora e a seguir" style="--n:${a.length}">
      ${a.map((o,i)=>{let r=this._block(o.main.block),n=e&&o.min===e.min&&!this._peek,l=this._peek&&this._peek.min===o.min,c=o.main.kind==="page"?"pin":o.main.kind==="period"?pa(o.main.period).icon:"clock";return d`${i?d`<span class="tseta" aria-hidden="true">${m("chevron-right")}</span>`:g}<button class="tchip ${n?"on":""} ${l?"peek":""}" role="listitem" style=${this._cv(r)} @click=${()=>this._peekAt(o)} aria-label="${fe(o.min)} ${r.name}">
          ${m(c)}<b>${fe(o.min)}</b><span class="dot"></span><span class="t-nome">${r.name}</span>${o.entries.length>1?d`<span class="t-mais">+${o.entries.length-1}</span>`:g}
        </button>`})}
    </div>`:g}_renderPad(t={}){let e=this._pad,a=e&&this._block(e.block);if(!a)return g;let o=this._pagesOf(a.id),i=e.page!=="new"?this._page(e.page):null,r=i?o.indexOf(i):o.length,n=o.length+(i?0:1),l=this._app("hand",!0),c=i&&r===o.length-1,p=i&&!(c&&!i.text.trim()),h=this._fullOn(),u=!!i&&(h||this._editing!==i.id&&(Ho(i.text)||Jo(i.text)||Ze(i.text))),b=!h&&!!i&&this._editing===i.id,x=`Folha ${r+1} de ${n} do bloco ${a.name}`,_=this._spread(),A=this._roll(),$=_?this._splitOf(i,u):null,P=h&&!!i&&o.length>1,B=r>0||P?d`<button class="edge prev" @click=${()=>this._flip(-1)} aria-label=${r>0?"Folha anterior":"\xDAltima folha"}><span class="hint">${m("chevron-left")}</span></button>`:g,S=P?d`<button class="edge next" @click=${()=>this._flip(1)} aria-label=${c?"Primeira folha":"Pr\xF3xima folha"}><span class="hint">${m("chevron-right")}</span></button>`:p&&!h?d`<button class="edge next ${c?"new":""}" @click=${()=>this._flip(1)} aria-label=${c?"Virar para uma folha nova":"Pr\xF3xima folha"}><span class="hint">${m(c?"plus":"chevron-right")}</span></button>`:g,F=(K,Q,k,z)=>d`
      ${u?this._renderInkView(i,l,x,K,Q,k):g}
      <textarea
        class="ink ${l?"":"normal"} ${u?"behind":""} ${b&&Ze(K)?"live":""}"
        data-size="off"
        data-part=${z}
        @scroll=${I=>this._syncMirror(I.target)}
        @selectionchange=${this._onCursor}
        .value=${vi(K)}
        placeholder=${i||z==="r"?"":r===0?"Escreva a primeira folha deste bloco\u2026":"Folha nova. Escreva aqui\u2026"}
        spellcheck="true"
        aria-label=${z==="r"?`${x}, continua\xE7\xE3o`:x}
        @input=${I=>this._onInk(I)}
        @beforeinput=${I=>this._onBeforeInk(I)}
        @keydown=${I=>$&&this._inkKeys(I)}
        ?readonly=${h}
        tabindex=${h?"-1":"0"}
        @focus=${I=>h?I.target.blur():(this._editing=e.page,this._writing(!0))}
        @blur=${()=>{this._editing=null,this._wpop="",this._writing(!1),i&&this._saving.has(i.id)&&this._flushSave(i.id),setTimeout(()=>this._tick(),400)}}
      ></textarea>
      ${b&&Ze(K)?this._renderMirror(K,l):g}
    `,N=this._renderLeafTop({created:i?i.created:null,times:i?i.times:[],num:r+1,total:n},!!i&&!h,!h,this._editing!=null&&this._editing===e.page),D=$?[d`<div class="leaf ${a.paper} left">
            ${N}${F($.left,0,0,"l")}${this._renderMeasure(i,l,u)}${B}
          </div>`,d`<div class="leaf ${a.paper} right">
            <div class="leaf-top"></div>
            ${$.right!=null?F($.right,$.left.length+1,$.L,"r"):d`<div class="ink blank" @click=${()=>!h&&this._inkReady()}></div>`}${S}
          </div>`]:[d`<div class="leaf ${a.paper} ${A?"on":""}" data-pid=${i?i.id:"new"}>
            ${N}${F(i?i.text:"",0,0,"")}${A?g:d`${B}${S}`}
          </div>`];if(A){let K=t.tall?o:i?[i]:[],Q=(k,z)=>d`<div class="leaf ${a.paper}" data-pid=${k.id}>
        ${this._renderLeafTop({created:k.created,times:k.times,num:z+1,total:o.length+(i?0:1)},!0,!1,!1,k.id)}
        <div class="ink ink-view still ${l?"":"normal"}" role="button" tabindex="0" aria-label=${`Folha ${z+1} de ${o.length} do bloco ${a.name}`}
          @click=${I=>!I.target.closest("a")&&this._rollOpen(a.id,k.id)}
          @keydown=${I=>(Kt(I)||I.key===" ")&&(I.preventDefault(),this._rollOpen(a.id,k.id))}>${this._inkParts(k.text)}</div>
      </div>`;return d`<div class="pad roll ${t.tall?"tall":""}" style=${this._cv(a)}>
        ${K.map((k,z)=>i&&k.id===i.id?D[0]:Q(k,t.tall?z:r))}
        ${i?g:D[0]}
        ${t.tall&&i&&!h?d`<button class="btn nova roll-new" @click=${()=>this._openPage(a.id,"new")}>${m("plus")}Nova folha</button>`:g}
      </div>`}return d`
      <div class="pad ${t.tall?"tall":""} ${_?"spread":""}" style=${this._cv(a)} @touchstart=${K=>this._touchStart(K)} @touchend=${K=>this._touchEnd(K)}>
        <div class="pad-cover"></div>
        <div class="pad-stack"></div>
        ${D}
        <div class="spiral" aria-hidden="true">${wd}</div>
        ${this._turn&&!_?d`<div class="turn ${this._turn.dir}" aria-hidden="true">
              <div class="face front leaf ${this._turn.snap.paper}">
                ${this._renderLeafTop(this._turn.snap,!1)}
                <div class="ink ${l?"":"normal"}">${this._inkParts(this._turn.snap.text)}</div>
              </div>
              <div class="face back"></div>
              <div class="shade"></div>
            </div>`:g}
      </div>
    `}_splitOf(t,e){let a=(t?t.text:"").split(`
`),o=`${t?t.id:"new"}|${e?"v":"e"}`,i=this._split&&this._split.key.split("|")[0]===o.split("|")[0],r=Math.min(a.length,i?Math.max(1,this._split.L):Kn);return{key:o,L:r,left:a.slice(0,r).join(`
`),right:r<a.length?a.slice(r).join(`
`):null}}_renderMeasure(t,e,a){let o=(t?t.text:"").split(`
`,Kn);return d`<div class="ink measure ${a?"ink-view":""} ${e?"":"normal"}" aria-hidden="true">${o.map((i,r)=>d`<span class="ln">${a?this._inkParts(i):i}\u200b</span>${r<o.length-1?`
`:""}`)}</div>`}_rollOpen(t,e){let a=this.renderRoot.querySelector("main"),o=a?a.scrollTop:0;this._setPad({block:t,page:e}),this.updateComplete.then(()=>a&&(a.scrollTop=o))}_fitPad(){let t=this.renderRoot,e=t&&t.querySelector&&t.querySelector("main"),a=e&&e.querySelector(".pad");if(!a)return;let o=a.closest(".page"),i=a.style.getPropertyValue("--page-h");if(this._view().name!=="block"||this._fullOn()||this._roll()||!o){i&&a.style.removeProperty("--page-h");return}let r=getComputedStyle(e),n=o.offsetHeight-a.querySelector(".leaf").offsetHeight+(parseFloat(r.paddingTop)||0)+(parseFloat(r.paddingBottom)||0),l=`${Math.max(170,Math.floor(e.clientHeight-n-1))}px`;l!==i&&a.style.setProperty("--page-h",l)}_measureSplit(){let t=this.renderRoot.querySelector(".pad.spread .leaf.left"),e=t&&t.querySelector(".measure"),a=this._pad;if(!e||!a)return;let o=t.querySelector(".ink-view:not(.measure)")||t.querySelector("textarea.ink"),i=a.page!=="new"?this._page(a.page):null,r=!!o&&o.classList.contains("ink-view"),n=`${i?i.id:"new"}|${r?"v":"e"}`,l=o.getBoundingClientRect().top+o.clientHeight+.5,c=[...e.querySelectorAll(".ln")],p=0;for(let $ of c){let P=$.getClientRects();if((P.length?P[P.length-1].bottom:0)>l)break;p++}if(p=Math.max(1,p),!this._split||this._split.key!==n||this._split.L!==p){this._split={key:n,L:p},this.requestUpdate();return}let h=this._caretAbs;if(this._caretAbs=null,h==null)return;let u=[...this.renderRoot.querySelectorAll(".pad.spread textarea.ink")],b=this.renderRoot.activeElement;if(!u.length||b&&!u.includes(b))return;let x=u[0],_=h<=x.value.length||u.length<2?x:u[1],A=_===x?Math.min(h,x.value.length):Math.min(h-x.value.length-1,_.value.length);this.renderRoot.activeElement!==_&&_.focus({preventScroll:!0}),(_.selectionStart!==A||_.selectionEnd!==A)&&_.setSelectionRange(A,A),_!==x&&this._scrollToCaret(_,A)}_spreadText(){let t=[...this.renderRoot.querySelectorAll(".pad.spread textarea.ink")];return t.length?t.map(e=>e.value).join(`
`):null}_absOf(t,e){if(t.dataset.part!=="r")return e;let a=this.renderRoot.querySelector('.pad.spread textarea.ink[data-part="l"]');return(a?a.value.length+1:0)+e}_inkKeys(t){let e=t.target,a=[...this.renderRoot.querySelectorAll(".pad.spread textarea.ink")];if(a.length<2||t.altKey||t.ctrlKey||t.metaKey||t.shiftKey)return;let[o,i]=a,r=e.selectionStart;if(r!==e.selectionEnd)return;let n=(l,c)=>{t.preventDefault(),l.focus({preventScroll:!0}),l.setSelectionRange(c,c),l===i&&this._scrollToCaret(i,c)};if(e===o){let l=o.value.lastIndexOf(`
`)+1;if(t.key==="ArrowRight"&&r===o.value.length)return n(i,0);if(t.key==="ArrowDown"&&r>=l)return n(i,Math.min(r-l,i.value.split(`
`)[0].length));if(t.key==="Delete"&&r===o.value.length)return t.preventDefault(),this._inkPutAbs(`${o.value}${i.value}`,r)}else{let l=i.value.indexOf(`
`)<0?i.value.length:i.value.indexOf(`
`),c=o.value.lastIndexOf(`
`)+1;if(t.key==="ArrowLeft"&&r===0)return n(o,o.value.length);if(t.key==="ArrowUp"&&r<=l)return n(o,Math.min(c+r,o.value.length));if(t.key==="Backspace"&&r===0)return t.preventDefault(),this._inkPutAbs(`${o.value}${i.value}`,o.value.length)}}_inkPutAbs(t,e){this._caretAbs=e,this._onInkText(t),this.requestUpdate()}_inkParts(t,e=!1,a=null,o=null,i=0,r=0){if(!Ho(t)&&!Jo(t)&&!Ze(t))return i?d`<span data-o=${i}>${t}</span>`:t;let n=(u,b)=>$e(u,b).map(x=>x.bold||x.big||x.color?d`<span data-o=${x.start} class="fmt ${x.bold?"b":""} ${x.big?"big":""} ${x.color?`c-${x.color}`:""}">${x.text}</span>`:d`<span data-o=${x.start}>${x.text}</span>`),l=(u,b)=>Pa(u).map(x=>x.type==="link"?d`<a class="lnk" href=${x.url} target="_blank" rel="noopener noreferrer" title=${x.url} tabindex=${e?"0":"-1"} @click=${_=>this._openLink(_,x.url)}>${m("link")}<span>${x.label}</span></a>`:n(x.text,b+x.start)),c=[],p=i,h=String(t).split(`
`);return h.forEach((u,b)=>{let x=qt(u);if(!x)c.push(l(u,p));else{let _=u.slice(x.len),A=o&&o.has(_.replace(/\s+/g," ").trim())?!x.done:x.done,$=P=>{P.stopPropagation(),a&&a(b+r)};c.push(d`<span class="chk-line ${A?"done":""}"><span data-o=${p}>${x.indent}</span><button class="chk" role="checkbox" aria-checked=${A?"true":"false"} aria-label=${`${A?"Desmarcar":"Marcar como feito"}: ${_.trim()||"item"}`} tabindex=${e?"0":"-1"} @click=${$}>${m("check")}</button>${l(_,p+x.len)}</span>`)}b<h.length-1&&c.push(d`<span data-o=${p+u.length}>\n</span>`),p+=u.length+1}),c}_renderMirror(t,e){return d`<div class="ink ink-mirror ${e?"":"normal"}" aria-hidden="true">${this._renderRuns(t)}</div>`}_renderRuns(t){let e=0;return d`${Ge(t).map(a=>{let o=e;return e+=a.text.length,d`<span data-o=${o} class="${a.mark?"mk":""} ${a.bold?"lb":""} ${a.big&&!a.mark?"lg":""} ${a.color?`lc c-${a.color}`:""}">${a.text}</span>`})}${/\n$/.test(t)?" ":""}`}_syncMirror(t){let e=t&&t.parentElement&&t.parentElement.querySelector(".ink-mirror");e&&e.scrollTop!==t.scrollTop&&(e.scrollTop=t.scrollTop)}_codigos(t){let e=t&&t.parentElement&&t.parentElement.querySelector(".ink-mirror");if(!e)return;let a=Pi(t.value,t.selectionStart,t.selectionEnd);[...e.children].forEach((o,i)=>o.toggleAttribute("data-no",a.has(i)))}_renderInkView(t,e,a,o=t.text,i=0,r=0){let n=this._view().name==="now",l=n?c=>this._markLine(t,c):c=>this._tickLine(t.id,c);return d`<div class="ink ink-view ${e?"":"normal"}" data-escrever role="textbox" aria-readonly="true" aria-label=${a} tabindex="0" @click=${c=>this._editFromView(c,t)} @keydown=${c=>Kt(c)&&!c.target.closest("a, .chk")&&this._editFromView(c,t)}>${this._inkParts(o,!0,l,n?this._marksOf(t.id):null,i,r)}</div>`}_occ(){let{cur:t}=this._slot(),e=this._peek||t;return e?Ti(e.min,new Date(this._now),!!t&&e.min===t.min):""}_marksOf(t){let e=(this._data.marks||{})[t],a=this._occ();return new Set(a&&e&&e.at===a?e.lines:[])}async _markLine(t,e){let a=String(t.text||"").split(`
`)[e]||"",o=qt(a),i=o?a.slice(o.len).replace(/\s+/g," ").trim():"",r=this._occ();if(!i||!r)return;let n=this._marksOf(t.id),l=!n.has(i);l?n.add(i):n.delete(i);let c=[...n];this._haptic("light");let p=this._data.marks||{},h={...p};c.length?h[t.id]={at:r,lines:c}:delete h[t.id],this._data={...this._data,marks:h};try{await this.api.markLine(t.id,r,i,l)}catch(u){this._data={...this._data,marks:p},this._showToast(`N\xE3o consegui marcar: ${u.message}`)}}_openLink(t,e){t.stopPropagation(),this._haptic("light"),t.currentTarget.href||(t.preventDefault(),window.open(e,"_blank","noopener"))}_offsetAt(t,e){let a=this.renderRoot,o=null,i=0;try{if(t.clientX||t.clientY){if(document.caretPositionFromPoint){let l=document.caretPositionFromPoint(t.clientX,t.clientY,{shadowRoots:[a]});l&&({offsetNode:o,offset:i}=l)}else if(document.caretRangeFromPoint){let l=document.caretRangeFromPoint(t.clientX,t.clientY);l&&({startContainer:o,startOffset:i}=l)}}}catch{o=null}let r=o&&(o.nodeType===3?o.parentElement:o);if(r&&r.dataset&&r.dataset.o!=null&&o.nodeType===3)return Math.min(e.text.length,Number(r.dataset.o)+i);let n=t.target&&t.target.closest&&t.target.closest("[data-o]");return n?Math.min(e.text.length,Number(n.dataset.o)+n.textContent.length):e.text.length}_inkReady(){let t=[...this.renderRoot.querySelectorAll(".pad textarea.ink")];if(!t.length)return null;let e=t.find(o=>o===this.renderRoot.activeElement);if(e)return e;let a=t[t.length-1];return a.focus({preventScroll:!0}),a.setSelectionRange(a.value.length,a.value.length),a}_inkSet(t,e,a){t.value=e,t.setSelectionRange(a,a),t.dispatchEvent(new Event("input",{bubbles:!0,composed:!0})),this.updateComplete.then(()=>this._scrollToCaret(t,a))}_inkCheck(){let t=[...this.renderRoot.querySelectorAll(".pad textarea.ink")].includes(this.renderRoot.activeElement),e=this._inkReady();if(!e)return;this._haptic("light");let a=e.value;if(!t&&a.trim()&&!/\n[ \t]*$/.test(a)){let c=`${/\n$/.test(a)||!a?"":`
`}${ie} `;return this._inkSet(e,a+c,a.length+c.length)}let o=e.selectionStart,i=a.lastIndexOf(`
`,o-1)+1,r=qt(a.slice(i));if(r)return this._inkSet(e,a.slice(0,i)+r.indent+a.slice(i+r.len),Math.max(i+r.indent.length,o-(r.len-r.indent.length)));let n=/^[ \t]*/.exec(a.slice(i))[0],l=i+n.length;this._inkSet(e,`${a.slice(0,l)}${ie} ${a.slice(l)}`,o+2)}_onBeforeInk(t){if(t.inputType!=="insertLineBreak"&&t.inputType!=="insertParagraph"&&!(t.inputType==="insertText"&&t.data===`
`))return;let e=t.target,a=e.value,o=e.selectionStart;if(o!==e.selectionEnd)return;let i=a.lastIndexOf(`
`,o-1)+1,r=qt(a.slice(i));if(!r||o<i+r.len)return;let n=a.indexOf(`
`,o);if(n<0&&(n=a.length),t.preventDefault(),!a.slice(i+r.len,n).trim())return this._inkSet(e,a.slice(0,i)+r.indent+a.slice(n),i+r.indent.length);let l=`
${r.indent}${ie} `;this._inkSet(e,a.slice(0,o)+l+a.slice(o),o+l.length)}_inkDone(){let t=[...this.renderRoot.querySelectorAll(".pad textarea.ink")].find(e=>e===this.renderRoot.activeElement)||this.renderRoot.querySelector("textarea.ink");t&&(this._haptic("light"),t.blur())}_editFromView(t,e){if(t.target.closest&&t.target.closest("a, .chk")||this._fullOn())return;let a=this._offsetAt(t,e),o=[...this.renderRoot.querySelectorAll(".pad textarea.ink")];if(!o.length)return;let i=o.length>1&&a>o[0].value.length,r=i?o[1]:o[0],n=i?a-o[0].value.length-1:a;(o.length>1||this._spread())&&(this._caretAbs=a),r.focus({preventScroll:!0}),r.setSelectionRange(n,n),this.updateComplete.then(()=>{this.renderRoot.activeElement===r&&(r.setSelectionRange(n,n),this._scrollToCaret(r,n))})}_scrollToCaret(t,e){let a=this._caretY(t,e);(a<t.scrollTop||a>t.scrollTop+t.clientHeight-40)&&(t.scrollTop=Math.max(0,a-t.clientHeight/3))}_caretY(t,e){let a=getComputedStyle(t);if(e>=t.value.length)return t.scrollHeight-parseFloat(a.paddingBottom)-parseFloat(a.lineHeight);let o=document.createElement("div");for(let n of["fontFamily","fontSize","fontWeight","lineHeight","letterSpacing","paddingTop","paddingRight","paddingBottom","paddingLeft"])o.style[n]=a[n];Object.assign(o.style,{position:"absolute",visibility:"hidden",left:"-9999px",top:"0",width:`${t.clientWidth}px`,whiteSpace:"pre-wrap",overflowWrap:"anywhere",boxSizing:"border-box"}),o.textContent=t.value.slice(0,e);let i=document.createElement("span");i.textContent="\u200B",o.appendChild(i),this.renderRoot.appendChild(o);let r=i.offsetTop;return o.remove(),r}_renderLeafTop(t,e,a=!1,o=!1,i=null){let r=n=>n.preventDefault();return d`<div class="leaf-top">
      <span class="when">${t.created?Wa(t.created,new Date(this._now)):"folha nova"}</span>
      ${(t.times||[]).length?d`<span class="pin">${m("clock")}${t.times.join(" \xB7 ")}</span>`:g}
      <span class="num">${t.num}/${t.total}</span>
      ${e?d`<button class="icon-btn" @click=${()=>this._openPageMenu(i)} aria-label="Opções da folha">${m("ellipsis")}</button>`:d`<span class="icon-btn ghost"></span>`}
    </div>`}_renderWriteBar(){let t=i=>{i.preventDefault();let r=this.renderRoot.querySelector("textarea.ink");r&&(this._selDown={s:r.selectionStart,e:r.selectionEnd,v:r.value})},e=this._wpop||"",a=i=>{this._haptic("light"),this._wpop=e===i?"":i,this.requestUpdate()},o=(i,r,n,l)=>d`<button type="button" class="wbtn ${l?"on":""}" @pointerdown=${t} @mousedown=${t} @click=${n} aria-label=${i} title=${i} aria-expanded=${l==null?g:l?"true":"false"}>${m(r)}</button>`;return d`<nav class="write" aria-label="Escrever">
      ${e==="cor"?d`<div class="wpop" role="toolbar" aria-label="Cor">
            ${ge.map(i=>{let r=ft(i),n=r?r.label:i;return d`<button type="button" class="fmt-c c-${i}" @pointerdown=${t} @mousedown=${t} @click=${()=>this._inkFormat(i)} aria-label=${n} title=${n}><span></span></button>`})}
            <button type="button" class="fmt-x" @pointerdown=${t} @mousedown=${t} @click=${()=>this._inkFormat("sem-cor")} aria-label="Sem cor" title="Sem cor">${m("eraser")}</button>
          </div>`:g}
      ${e==="emoji"?d`<div class="wpop emojis" role="toolbar" aria-label="Emoji">
            ${this._emojis().map(i=>d`<button type="button" class="emo" @pointerdown=${t} @mousedown=${t} @click=${()=>this._inkEmoji(i)} aria-label=${i}>${i}</button>`)}
          </div>`:g}
      <div class="wtools">
        ${o("Caixa de marcar","square-check",()=>this._inkCheck())}
        ${o("Negrito","bold",()=>this._inkFormat("negrito"))}
        ${o("Maior","a-arrow-up",()=>this._inkFormat("maior"))}
        ${o("Cor","palette",()=>a("cor"),e==="cor")}
        ${o("Emoji","smile",()=>a("emoji"),e==="emoji")}
        <button type="button" class="ink-done" @pointerdown=${t} @mousedown=${t} @click=${()=>this._inkDone()}>${m("check")}Pronto</button>
      </div>
    </nav>`}_emojis(){let t=(nt.get(Fs,[])||[]).filter(e=>typeof e=="string"&&e.length<=16);return[...new Set([...t,...Md])].slice(0,24)}_inkEmoji(t){let e=this._inkReady();if(!e)return;this._haptic("light");let a=e.selectionStart,o=e.selectionEnd;this._inkSet(e,e.value.slice(0,a)+t+e.value.slice(o),a+t.length),nt.set(Fs,[t,...(nt.get(Fs,[])||[]).filter(i=>i!==t)].slice(0,8))}_writing(t){clearInterval(this._kbTimer),this.toggleAttribute("writing",t);let e=()=>this._fitPad();if(!t){let o=this._kb;this._kb=0,this.style.removeProperty("--kb"),o&&e();return}let a=()=>{let o=Cd();o!==(this._kb||0)&&(this._kb=o,o?this.style.setProperty("--kb",`${o}px`):this.style.removeProperty("--kb"),e())};a(),this._kbTimer=setInterval(a,250)}_inkFormat(t){let e=this._inkReady();if(!e)return;this._haptic("light");let a=e.selectionStart,o=e.selectionEnd,i=this._selDown;this._selDown=null,a===o&&i&&i.s!==i.e&&i.v===e.value&&([a,o]=[i.s,i.e]);let r=a===o?Fi(e.value,a,t):ke(e.value,a,o,t);(ge.includes(t)||t==="sem-cor")&&(this._wpop="",this.requestUpdate()),r.text!==e.value&&(e.value=r.text,e.setSelectionRange(r.s,r.e),e.dispatchEvent(new Event("input",{bubbles:!0,composed:!0})))}_shelfCat(){return this._catEscolhida(Pe,this._vistos(this._shelfWho()))}_catEscolhida(t,e){if(!this._catsOn())return"";let a=nt.get(t,"")||"";return a==="sem"?this._cats().length&&this._allBlocks().some(o=>!this._cat(o.category))?"sem":"":this._catsFiltro(e).some(o=>o.id===a)?a:""}_vistos(t,e=!1){return this._allBlocks().filter(a=>(e||!a.archived)&&this._ofWho(a,t))}_catsFiltro(t){return this._catsOn()?this._cats().filter(e=>!e.inactive||t.some(a=>a.category===e.id)):[]}_catNome(t){return(this._catsOn()&&this._cat(t.category)||{}).name||""}_setShelfCat(t,e=Pe){this._haptic("light"),nt.set(e,t),this.requestUpdate()}_renderCatChips(t,e,a){if(!t.length)return g;let o=this._allBlocks().some(r=>!this._cat(r.category)),i=(r,n,l=null,c="")=>d`<button class="pick ${l?"list":""} ${e===r?"on":""}" style=${l?Rt(ft(l.color)||ft("grafite"),this._dark):""} aria-pressed=${e===r?"true":"false"} @click=${()=>this._setShelfCat(r,a)}>${l?d`<span class="dot"></span>`:m(c)}<span>${n}</span></button>`;return d`<div class="field"><span class="flabel" id="filtro-cat">${m("tag","lbl-ic")}Categoria</span><div class="chip-row cat-filter" role="group" aria-labelledby="filtro-cat"><div class="chip-track">
        ${i("","Todas",null,"layers")} ${t.map(r=>i(r.id,r.name,r))} ${o?i("sem","Sem categoria",null,"x"):g}
      </div></div></div>`}_whoNames(){let t=[],e=a=>a&&!t.some(o=>Et(o,a))&&t.push(a);e(this._me());for(let a of this._people||[])e(a);for(let a of this._allBlocks())e(Ke(a.owner||""));return t}_whoOn(){return this._ownersOn()&&(this._whoNames().length>1||this._allBlocks().some(t=>t.owner))}_novoDono(){if(!this._whoOn()||this._view().name!=="shelf")return"";let t=nt.get(ca,"")||"";return t&&t!=="*"&&this._whoNames().find(e=>Et(e,t))||""}_shelfWho(t=ca){if(!this._whoOn())return"*";let e=nt.get(t,"")||"";if(e==="*")return"*";let a=e&&this._whoNames().find(o=>Et(o,e));return a||this._me()||"*"}_setShelfWho(t,e=ca){this._haptic("light"),nt.set(e,t===this._me()?"":t),this.requestUpdate()}_ofWho(t,e){return e==="*"||!t.owner||Et(t.owner,e)}_renderWhoChips(t,e){return this._whoOn()?this._whoField([...this._whoNames().map(a=>[a,a,"user-round",this._pessoaCor(a)]),["*","Todos","users",""]],t,a=>this._setShelfWho(a,e)):g}_whoField(t,e,a){return d`<div class="field"><span class="flabel" id="filtro-quem">${m("user-round","lbl-ic")}De quem é</span><div class="chip-row who-filter" role="radiogroup" aria-labelledby="filtro-quem"><div class="chip-track">
      ${t.map(([o,i,r,n])=>{let l=Et(o,e);return d`<button class="pick ${n?"list":""} ${l?"on":""}" style=${n} role="radio" aria-checked=${l?"true":"false"} @click=${()=>a(o)}>${n?d`<span class="dot"></span>`:m(r)}<span>${i}</span></button>`})}
    </div></div></div>`}_renderArquivados(t,e){return d`<div class="chip-row search-opts"><button class="pick ${t?"on":""}" aria-pressed=${t?"true":"false"} @click=${e}>${m("archive")}<span>Incluir arquivados</span></button></div>`}_shelfList(){return nt.get(Gn,"")==="lista"}_setShelfView(t){t!==this._shelfList()&&(this._haptic("light"),this._sel&&this._selEnd(),nt.set(Gn,t?"lista":""),this.requestUpdate())}_renderShelf(){let t=this._allBlocks();if(!t.length)return d`<section class="page">${this._renderHead("Blocos",null)}${this._vazia("notebook-pen","Comece um bloco",Qn,!0)}</section>`;let e=this._shelfCat(),a=this._shelfWho(),o=this._catsFiltro(this._vistos(a)),i=S=>this._casa("blocos",S.name,this._catNome(S),this._owner(S)||""),r=S=>this._ofWho(S,a)&&(!e||(e==="sem"?!this._cat(S.category):S.category===e))&&i(S),n=this._blocks().filter(r),l=t.filter(S=>S.archived&&r(S)).sort((S,F)=>F.archived-S.archived),c=new Set(n.map(S=>S.id)),p=Lo(this._schedule().filter(S=>c.has(S.block))),h=this._shelfList(),u=h&&!!this._sel,b=this._archOpen?[...n,...l]:n,x=(nt.get(bo,[])||[]).includes("seu-dia"),{min:_,cur:A}=this._slot(),$=this._shelfAgrupar(),P=this._shelfComo($),B=d`<button type="button" class="dobrar-tudo" data-cabecas=".shelf-grp > .grp-h" data-escopo=".page" data-min="1" hidden></button>`;return d`
      <section class="page">
        ${this._renderHead("Blocos",null)}
        ${this._buscaCampo("blocos","Procurar bloco",!n.length&&!l.length,B)}
        ${""}
        <div class="panel alto-lista busca">
          ${this._whoOn()||o.length?this._renderFiltros("blocos-filtros",Sd,this._filtrosVal(a,e)||"Todos os blocos",d`${this._renderWhoChips(a,ca)}${this._renderCatChips(o,e,Pe)}`):g}
          ${this._renderAgrupar($,P)}
        </div>
        ${h&&(u||n.length)?this._renderSelHead(b,n.length):g}
        ${this._renderShelfGroups(n,P)}
        ${l.length?this._renderArchived(l):g}
        ${!n.length&&!l.length&&!this._buscando("blocos")?this._semBlocos("Nenhum bloco com esses filtros.","Limpar filtros","x",{[ca]:"*",[Pe]:""}):g}
        ${""}
        ${p.length&&!u?d`<section class="shelf-grp seu-dia ${x?"shut":""}" data-grupo="seu-dia">
              <button type="button" class="grp-h" tabindex="-1" aria-expanded=${x?"false":"true"} @click=${S=>this._dobraGrupo(bo,"seu-dia",S.currentTarget)}><span class="tile">${m("calendar-clock")}</span><span class="grp-t"><b>Seu dia</b><span class="grp-n">${rt(p.reduce((S,F)=>S+F.entries.length,0),"hor\xE1rio","hor\xE1rios")}</span></span>${m("chevron-down","seta")}</button>
              ${x?g:d`<div class="dia-linhas">${p.map(S=>S.entries.map(F=>{let N=this._block(F.block);if(!N)return g;let D=F.page?this._page(F.page):null,K=F.kind==="period"?`${pa(F.period).label}`:F.kind==="page"?`Folha: ${kt(jt(yt(D&&D.text))||"em branco",34)}`:"Hor\xE1rio fixo",Q=!!A&&A.min===S.min,k=!Q&&S.min<_;return d`<button class="day-row ${Q?"on":""} ${k?"passou":""}" style=${this._cv(N)} @click=${()=>this._openPage(N.id,F.page||null)}>
                    <b>${fe(F.min)}</b><span class="dot"></span>
                    <span class="grow"><span class="label">${N.name}</span><span class="hint">${K}</span></span>
                    ${Q?d`<span class="now-tag">agora</span>`:k?d`<span class="feito" aria-label="Já passou">${m("check")}</span>`:m("chevron-right")}
                  </button>`}))}</div>`}
            </section>`:g}
        ${u?this._renderSelBar(b):g}
      </section>
    `}_dobraGrupo(t,e,a){let o=new Set(nt.get(t,[])||[]);o.delete(e)||o.add(e),nt.set(t,[...o]),window.semPular.segurar(a),this.requestUpdate()}_shelfAgrupar(){return[...this._catsOn()&&this._cats().length?[["cat","Categoria","tag"]]:[],...this._whoOn()?[["quem","De quem \xE9","user-round"]]:[],...this._invAgrupar(),["hora","Hor\xE1rio","clock"],["nenhum","Nenhum","layout-grid"]]}_invAgrupar(){return[...this._roomsOn()&&this._invRooms().length?[["comodo","C\xF4modo","door-open"]]:[],...this._equipsOn()&&this._invItems().length?[["equip","Equipamento","package"]]:[]]}_shelfComo(t=this._shelfAgrupar()){let e=nt.get(Zn,"")||"",a=t.some(([o])=>o===e)?e:t[0][0];return a==="nenhum"?"":a}_renderAgrupar(t,e){let a=e||"nenhum",o=t.length>1,i=this._shelfList(),r=c=>{this._haptic("light"),nt.set(Zn,c),this.requestUpdate()},n=(c,p,h,u,b,x)=>{let _=sa(nt.get(p));return d`<div class="agrupar ${_?"fechado":""}">
        <button type="button" class="agrupar-l" id=${c} tabindex="-1" aria-expanded=${_?"false":"true"} @click=${()=>(nt.set(p,!_),this.requestUpdate())}>${m(h,"lbl-ic")}<span>${u}</span>${_?d`<span class="agrupar-val">· ${b}</span>`:g}${m("chevron-down","seta")}</button>
        ${_?g:x(c)}
      </div>`},l=[[!1,"Capas","layout-grid"],[!0,"Lista","list"]];return d`${o?n("blocos-agrupar",kd,"layers","Agrupar por",(t.find(([c])=>c===a)||t[0])[1],c=>d`<div class="seg agrupar-seg" role="radiogroup" aria-labelledby=${c} style="--n:${t.length}">
            ${t.map(([p,h,u])=>d`<button type="button" class=${a===p?"on":""} role="radio" aria-checked=${a===p?"true":"false"} @click=${()=>r(p)}>${m(u)}<span>${h}</span></button>`)}
          </div>`):g}
      ${n("blocos-ver",$d,"layout-grid","Ver como",i?"Lista":"Capas",c=>d`<div class="seg agrupar-seg ver-seg" role="radiogroup" aria-labelledby=${c} style="--n:2">
          ${l.map(([p,h,u])=>d`<button type="button" class=${i===p?"on":""} role="radio" aria-checked=${i===p?"true":"false"} @click=${()=>this._setShelfView(p)}>${m(u)}<span>${h}</span></button>`)}
        </div>`)}`}_shelfGroups(t,e){if(!e)return t.length?[{k:"",nome:"Blocos",ic:"notebook",blocks:t}]:[];let a=new Map,o=(r,n)=>(a.has(r)?a.get(r):a.set(r,[]).get(r)).push(n),i;if(e==="cat"){for(let r of t)o(this._cat(r.category)?r.category:"",r);i=[...this._cats().map(r=>({k:r.id,nome:r.name,ic:"tag",cor:r.color})),{k:"",nome:"Sem categoria",ic:"tag"}]}else if(e==="quem"){let r=this._whoNames();for(let n of t)o(n.owner?r.find(l=>Et(l,n.owner))||Ke(n.owner):"",n);i=[...r.map(n=>({k:n,nome:n,ic:"user-round",cor:Ps(this._pessoas||[],n)})),{k:"",nome:"De todos",ic:"users"}]}else if(e==="comodo"){let r=this._invRooms();for(let n of t)o(this._roomsOfBlock(n).find(l=>r.some(c=>c.id===l))||"",n);i=[...r.map(n=>({k:n.id,nome:n.nome,ic:"door-open",cor:n.cor})),{k:"",nome:"Sem c\xF4modo",ic:"door-open"}]}else if(e==="equip"){let r=this._invItems();for(let n of t)o((n.equips||[]).find(l=>r.some(c=>c.id===l))||"",n);i=[...r.map(n=>({k:n.id,nome:n.nome,ic:"package"})),{k:"",nome:"Sem equipamento",ic:"package"}]}else{let r=Ht(this._data);for(let n of t){let l=new Set(n.periods||[]);for(let p of[...n.times||[],...this._pagesOf(n.id).flatMap(h=>h.times||[])]){let h=_e(p);h!=null&&l.add(ye(h,r))}let c=Jt.filter(p=>l.has(p.id));c.length||o("",n);for(let p of c)o(p.id,n)}i=[...Jt.map(n=>({k:n.id,nome:n.label,ic:n.icon})),{k:"",nome:"Sem hor\xE1rio",ic:"notebook"}]}return i.filter(r=>a.has(r.k)).map(r=>({...r,blocks:a.get(r.k)}))}_renderShelfGroups(t,e){let a=new Set(nt.get(bo,[])||[]),o=this._shelfList(),i=this._shelfGroups(t,e).map(r=>{let n=`${e}:${r.k||"-"}`,l=a.has(n),c=r.blocks.length,p=r.cor?Rt(ft(r.cor)||ft("grafite"),this._dark):"";return d`<section class="shelf-grp ${l?"shut":""}" data-grupo=${n} data-capas=${!o&&c<=3?c:g}>
          <button type="button" class="grp-h" style=${p} tabindex="-1" aria-expanded=${l?"false":"true"} @click=${h=>this._dobraGrupo(bo,n,h.currentTarget)}>
            <span class="tile">${m(r.ic)}</span><span class="grp-t"><b>${r.nome}</b><span class="grp-n">${rt(c,"bloco","blocos")}</span></span>${m("chevron-down","seta")}
          </button>
          ${l?g:o?this._renderShelfList(r.blocks,e,r.nome):this._renderCovers(r.blocks)}
        </section>`});return o?d`${i}`:d`<div class="shelf-grps">${i}</div>`}_semBlocos(t,e,a,o){return d`<div class="busca-nada" role="status"><p>${t}</p><button type="button" class="btn outline" @click=${()=>{if(typeof o=="function")return o();this._haptic("light");for(let[i,r]of Object.entries(o))nt.set(i,r);this.requestUpdate()}}>${m(a)}${e}</button></div>`}_lapis(t,e){return d`<button type="button" class="lapis ${e}" aria-label="Editar bloco" title="Editar bloco" @click=${a=>{a.stopPropagation(),this._haptic("light"),this._openBlockSheet(t)}}>${m("pencil")}</button>`}_renderCovers(t){return d`<div class="shelf" data-resultados>
      ${Pt(t,e=>e.id,e=>{let a=this._pagesOf(e.id).length;return d`<div class="capa" data-resultado style=${this._cv(e)}>
            <button class="cover" @click=${()=>this._openPage(e.id)} aria-label="Abrir ${e.name}">
              <div class="sticker"><b>${e.name}</b>${this._owner(e)?d`<small><span class="owner">de ${kt(this._owner(e),16)}</span></small>`:g}</div>
              <div class="when"><span>${m("notebook-text")}${rt(a,"folha","folhas")}</span></div>
            </button>
            ${this._lapis(e,"na-capa")}
          </div>`})}
    </div>`}_renderShelfList(t,e="",a=""){return this._sel?d`<div class="panel shelf-list" data-resultados>${Pt(t,o=>o.id,o=>this._renderSelRow(o,e))}</div>`:d`<div class="panel shelf-list" data-resultados>
      ${Pt(t,o=>o.id,o=>{let i=this._whenParts(o).map(n=>n.label),r=[rt(this._pagesOf(o.id).length,"folha","folhas"),e!=="quem"&&this._owner(o)?`de ${this._owner(o)}`:"",this._equipNames(o).filter(n=>e!=="equip"||n!==a).join(", "),...(i.length?i:["Sem hor\xE1rio"]).filter(n=>e!=="hora"||n!==a)].filter(Boolean).map(n=>n.replace(" ","\xA0")).join("\xA0\xB7 ");return d`<div class="bl-linha" data-resultado style=${this._cv(o)}>
            <button class="row block-row" @click=${()=>this._openPage(o.id)} @contextmenu=${n=>this._selSegura(n,o)} aria-label="Abrir ${o.name}">
              <span class="tile">${m("notebook")}</span>
              <span class="grow"><span class="label">${o.name}</span><span class="hint">${r}</span></span>
              <span class="lapis-lugar"></span>${m("chevron-right","chev")}
            </button>
            ${this._lapis(o,"na-linha")}
          </div>`})}
    </div>`}_renderArchived(t){let e=this._archOpen,a=this._shelfList()&&this._sel;return d`<section class="shelf-grp arquivados ${e?"":"shut"}" data-grupo="arquivados">
      <button type="button" class="grp-h" tabindex="-1" aria-expanded=${e?"true":"false"} @click=${o=>{this._archOpen=!this._archOpen,window.semPular.segurar(o.currentTarget),this.requestUpdate()}}><span class="tile">${m("archive")}</span><span class="grp-t"><b>Arquivados</b><span class="grp-n">${rt(t.length,"bloco","blocos")}</span></span>${m("chevron-down","seta")}</button>
      ${e?d`<div class="panel shelf-list" data-resultados>${Pt(t,o=>o.id,o=>a?this._renderSelRow(o):d`<button class="row block-row arch-row" data-resultado style=${this._cv(o)} @click=${()=>this._openPage(o.id)} @contextmenu=${i=>this._selSegura(i,o)} aria-label="Abrir ${o.name} (arquivado)">
              <span class="tile">${m("notebook")}</span>
              <span class="grow"><span class="label">${o.name}</span><span class="hint">${[rt(this._pagesOf(o.id).length,"folha","folhas"),this._owner(o)?`de ${this._owner(o)}`:"",`arquivado ${this._day(o.archived)}`].filter(Boolean).join(" \xB7 ")}</span></span>
              ${m("chevron-right","chev")}
            </button>`)}</div>`:g}
    </section>`}_podeSel(){return this._catsOn()&&this._cats().length>0||this._ownersOn()}_renderSelHead(t,e){let a=this._sel;if(!a)return d`<div class="sel-head busca">
        <span class="sel-n">${rt(e,"bloco","blocos")}</span>
        ${this._podeSel()?d`<button class="text-btn" data-sel-start @click=${()=>this._selStart()}>${m("list-checks")}Selecionar</button>`:g}
      </div>`;let o=t.filter(r=>a.has(r.id)).length,i=o>0&&o===t.length;return d`<div class="sel-head on">
      <button class="icon-btn" @click=${()=>this._selEnd()} aria-label="Cancelar seleção">${m("x")}</button>
      <span class="sel-n">${o?rt(o,"selecionado","selecionados"):"Selecionar"}</span>
      <button class="text-btn" data-sel-all @click=${()=>this._selAll(t,i)}>${m(i?"x":"square-check")}${i?"Nenhum":"Todos"}</button>
    </div>`}_renderSelRow(t,e=""){let a=this._sel.has(t.id),o=[e==="cat"?"":this._catNome(t),rt(this._pagesOf(t.id).length,"folha","folhas"),e!=="quem"&&this._owner(t)?`de ${this._owner(t)}`:"",t.archived?"arquivado":""].filter(Boolean).join(" \xB7 ");return d`<button class="row block-row selr ${a?"on":""}" data-resultado style=${this._cv(t)} role="checkbox" aria-checked=${a?"true":"false"} @click=${()=>this._selToggle(t.id)}>
      <span class="sel-mark ${a?"on":""}" aria-hidden="true">${m("check")}</span>
      <span class="tile">${m("notebook")}</span>
      <span class="grow"><span class="label">${t.name}</span><span class="hint">${o}</span></span>
    </button>`}_selSegura(t,e){!this._shelfList()||!this._podeSel()||(t.preventDefault(),this._selStart(e.id))}_day(t){let e=new Date(t),a=o=>String(o).padStart(2,"0");return`em ${a(e.getDate())}/${a(e.getMonth()+1)}${e.getFullYear()!==new Date(this._now).getFullYear()?`/${e.getFullYear()}`:""}`}_renderBlockHead(t,e="",a=g){return d`<div class="detail-head">
      <div class="head-row dh-brand"><p class="eyebrow">${this._marca("brand")}${this._userName()?d`<span class="sep"> · </span>Olá, ${this._userName()}`:""}</p><div class="top-acts">${this._renderChatBtn()}${this._renderMicBtn()}${this._renderAddTop()}</div></div>
      <div class="dh-row dh-title-row">
        <button class="icon-btn" @click=${()=>this._back()} aria-label="Voltar">${m("chevron-left")}</button>
        <span class="tile dh-ic" style=${a} aria-hidden="true">${m("notebook")}</span>
        <div class="dh-text">
          ${e?d`<div class="overline">${e}</div>`:g}
          <h1 class="display fit-title">${t}</h1>
        </div>
      </div>
    </div>`}_renderBlock(t){let e=this._block(t);return e?d`
      <section class="page">
        ${this._renderBlockHead(e.name,[this._catNome(e),this._owner(e)?`de ${this._owner(e)}`:""].filter(Boolean).join(" \xB7 "),this._cv(e))}
        ${e.archived?d`<div class="hint-card arch-card"><button type="button" class="arch-txt" title="Ajustes do bloco" @click=${()=>this._openBlockSheet(e)}>${m("archive")}<span>Arquivado ${this._day(e.archived)}. Não abre sozinho.</span></button><button class="text-btn" @click=${()=>this._setArchived(e,!1)}>${m("archive-restore")}Desarquivar</button></div>`:g}
        ${this._renderPad({tall:!0})}
      </section>
    `:d`<section class="page">
        ${this._renderBlockHead("Blocos","",Rt(this._accent(),this._dark))}
        <div class="panel"><div class="empty"><div class="em-icon">${m("circle-alert")}</div><h3>Bloco não encontrado</h3><p>O bloco pode ter sido apagado em outro aparelho.</p></div></div>
        <div class="sheet-actions"><button class="btn outline" @click=${()=>this._go("/blocos",!0)}>${m("library")}Ver blocos</button></div>
      </section>`}_spread(){return!this._roll()&&this._wide&&(this._spreadWide||this._fullOn())}_roll(){return this._app("view","caderno")==="rolar"&&!this._fullOn()}_fullOn(){if(!this._full||!this._wide||!this._fullAllowed())return!1;let t=this._view();return t.name==="block"||t.name==="now"}_fullAgora(){this._view().name!=="now"||!this._data||(this._peek=null,this._choice=null,this._setPad(this._nowPad()))}_fullAllowed(){return this._app("full_off",!1)!==!0}_renderFullBtn(){if(!this._wide||!this._fullAllowed())return g;let t=this._full?"Sair da tela cheia":"Tela cheia";return d`<button class="mic-top full-btn ${this._full?"on":""}" @click=${()=>this._setFull(!this._full)} aria-label=${t} title=${t}>${m(this._full?"minimize":"maximize")}<span class="top-lbl">${t}</span></button>`}_setFull(t){if(this._haptic("light"),t){let o=[...this.renderRoot.querySelectorAll(".pad textarea.ink")].find(i=>i===this.renderRoot.activeElement);o&&o.blur()}this._full=t,this._fullAgora();let e=document.documentElement;try{window.frameElement&&(e=window.frameElement)}catch{}let a=e.ownerDocument;this._fsDoc!==a&&(this._fsDoc&&this._fsDoc.removeEventListener("fullscreenchange",this._onFsChange),this._fsDoc=a,a.addEventListener("fullscreenchange",this._onFsChange));try{t&&!a.fullscreenElement&&e.requestFullscreen&&e.requestFullscreen().catch(()=>{}),!t&&a.fullscreenElement&&a.exitFullscreen&&a.exitFullscreen().catch(()=>{})}catch{}}_renderFiltros(t,e,a,o){let i=sa(nt.get(e));return d`<button type="button" class="filters-label" id=${t} tabindex="-1" aria-expanded=${i?"false":"true"} @click=${()=>{this._haptic("light"),nt.set(e,!i),this.requestUpdate()}}>${m("sliders-horizontal","lbl-ic")}<span>Filtros</span>${i&&a?d`<span class="filters-val">· ${a}</span>`:g}</button>
      ${i?g:d`<div class="filtros" role="group" aria-labelledby=${t}>${o}</div>`}`}_filtrosVal(t,e){let a=[];return this._whoOn()&&a.push(t==="*"?"Todos":t),this._catsOn()&&e&&a.push(e==="sem"?"Sem categoria":(this._cat(e)||{}).name||""),a.filter(Boolean).join(", ")}_renderSelBar(t){let e=t.filter(a=>this._sel.has(a.id)).length;return d`<div class="sel-bar"><button class="btn primary" data-sel-change ?disabled=${!e} @click=${()=>this._openBulk(t)}>${m("pencil")}${e?`Alterar ${rt(e,"bloco","blocos")}`:"Alterar"}</button></div>`}_selStart(t=null){if(this._haptic("light"),!this._sel){this._sel=new Set(t?[t]:[]);try{history.pushState({...history.state||{},rvSel:!0},"")}catch{}}}_selEnd(){history.state&&history.state.rvSel?history.back():this._sel=null}_selToggle(t){this._haptic("light");let e=new Set(this._sel);e.has(t)?e.delete(t):e.add(t),this._sel=e}_selAll(t,e){this._haptic("light"),this._sel=new Set(e?[]:t.map(a=>a.id))}_openBulk(t){let e=t.filter(a=>this._sel.has(a.id)).map(a=>a.id);e.length&&this._openSheet("bulk",{ids:e,category:null,owner:null})}_renderBulkSheet(){let t=this._form,e=rt(t.ids.length,"bloco","blocos"),a=this._cats().filter(n=>!n.inactive),o=this._ownersOn()?this._whoNames():[],i=(n,l,c,p=null,h=null)=>{let u=t[n]===l;return d`<button class="pick ${h?"list":""} ${u?"on":""}" role="radio" aria-checked=${u?"true":"false"} style=${h||g} @click=${()=>this._setForm({[n]:l})}>${p?m(p):h?d`<span class="dot"></span>`:g}<span>${c}</span></button>`},r=t.category!==null||t.owner!==null;return d`
      ${this._sheetHead(`Alterar ${e}`)}
      ${this._catsOn()&&this._cats().length?d`<div class="field">
            <span class="flabel" id="bk-cat">${m("tag","lbl-ic")}Categoria</span>
            <div class="chip-row grid bulk-pick" role="radiogroup" aria-labelledby="bk-cat">
              ${i("category",null,"Manter","lock")}${a.map(n=>i("category",n.id,n.name,null,this._cv(n)))}${i("category","","Sem categoria","x")}
            </div>
          </div>`:g}
      ${this._ownersOn()?d`<div class="field">
            <span class="flabel" id="bk-owner">${m("user-round","lbl-ic")}De quem é</span>
            <div class="chip-row grid bulk-pick" role="radiogroup" aria-labelledby="bk-owner">
              ${i("owner",null,"Manter","lock")}${i("owner","","Todos","users")}${o.map(n=>i("owner",n,n,this._pessoaCor(n)?null:"user-round",this._pessoaCor(n)||null))}
            </div>
          </div>`:g}
      <div class="sheet-actions">
        <button class="btn primary" data-bulk-ok ?disabled=${!r} @click=${()=>this._applyBulk()}>${m("check")}Aplicar</button>
      </div>
    `}async _applyBulk(){let t=this._form,e=[];for(let o of t.ids){let i=this._block(o);if(!i)continue;let r={};t.category!==null&&(i.category||"")!==t.category&&(r.category=t.category),t.owner!==null&&!Et(i.owner||"",t.owner)&&(i.owner||t.owner)&&(r.owner=t.owner),Object.keys(r).length&&e.push({id:o,change:r,before:{category:i.category||"",owner:i.owner||""}})}if(await this._closeSheet(),!e.length)return this._showToast("Nada mudou.");let a=async o=>{for(let i of o)this._putBlock(await this.api.saveBlock({id:i.id,...i.change}))};try{await a(e)}catch(o){return this._showToast(`N\xE3o consegui alterar: ${o.message}`)}this._selEnd(),this._showToast(rt(e.length,"bloco alterado","blocos alterados"),{label:"Desfazer",run:()=>a(e.map(o=>({id:o.id,change:Object.fromEntries(Object.keys(o.change).map(i=>[i,o.before[i]]))}))).catch(o=>this._showToast(`N\xE3o consegui desfazer: ${o.message}`))})}_configTabs(){return[["integracoes","Integra\xE7\xF5es","blocks","integra\xE7\xF5es"],["dados","Dados","archive","dados e backup"],["aparencia","Apar\xEAncia","palette","apar\xEAncia"],["opcoes","Op\xE7\xF5es","toggle-right","op\xE7\xF5es"]]}_configTab(){let t=this._configTabs(),e=this._view().tab;return t.some(a=>a[0]===e)?e:t[0][0]}_configPath(t){return t==="integracoes"?"/config":`/config/${t}`}_sideOn(){return!!this._sideWide&&!this._fullOn()}_moreRows(){let t=this._configTabs().map(o=>o[3]),e=`${t.slice(0,-1).join(", ")} e ${t[t.length-1]}.`,a=this._sideOn();return[...this._catsOn()?[["/categorias","tag","Categorias","Para agrupar os blocos, cada uma com a sua cor."]]:[],["/graficos","chart-column","Gr\xE1ficos","Blocos parados, h\xE1bito de escrita e listas por marcar."],["/relatorio","clipboard-list","Relat\xF3rio","Os blocos e as folhas, para imprimir ou salvar em PDF."],["/config","settings-2","Configura\xE7\xF5es",e[0].toUpperCase()+e.slice(1)],["/sobre","info","Sobre","CorrerIA Code, os apps e o GitHub."]].filter(([o])=>!(a&&yd.includes(o)))}_memoriaIaCall(t,e={}){return this.api.memoriaIa(t,e)}_secHead(t,e,a=null){return d`<div class="mais-head"><span class="mais-ic" aria-hidden="true">${m(t)}</span><h2>${e}</h2></div>${a?d`<p class="panel-lead">${a}</p>`:g}`}_renderFoot(){return d`<p class="foot"><b>Memor<span class="ia">IA</span></b><br />v${this._version} · Cadernos de anotação que abrem na hora certa.</p>`}_renderMore(){return d`
      <section class="page">
        ${this._renderHead("Mais",null)}
        <div class="panel more-menu" role="navigation" aria-label="Mais">
          <ul>
            ${this._moreRows().map(([t,e,a,o])=>d`<li>
                <button class="more-row" @click=${()=>this._openFromMenu(t)}>
                  <span class="mais-ic" aria-hidden="true">${m(e)}</span>
                  <span class="mb"><b>${a}</b><span>${o}</span></span>
                  ${m("chevron-right","chev")}
                </button>
              </li>`)}
          </ul>
        </div>
        ${this._renderFoot()}
      </section>
    `}_renderConfig(){let t=this._configTabs(),e=this._configTab(),a=r=>{r!==e&&(this._haptic("light"),this._go(this._configPath(r),!0,history.state&&history.state.rvUp?{rvUp:!0}:null))},o,i=this._buscando("config");return i||this._cfgTodas?o=d`${this._renderInventarioPanel()} ${this._renderCorreriaPanel()} ${this._renderAiPanel()} ${this._aiOn()&&this.api.memoriaIa?this._renderMemoriaIa():g} ${this._aiOn()&&this.api.voiceStatus?this._renderVoicePanel():g}
        ${this._aiOn()?this._renderUsage():g} ${this._renderSensorPanel()} ${this._renderDataPanel()} ${this._renderAppearanceTab()} ${this._renderOptionsTab()}`:e==="integracoes"?o=d`${this._renderInventarioPanel()} ${this._renderCorreriaPanel()} ${this._renderAiPanel()} ${this._aiOn()&&this.api.memoriaIa?this._renderMemoriaIa():g} ${this._aiOn()&&this.api.voiceStatus?this._renderVoicePanel():g}
        ${this._aiOn()?this._renderUsage():g} ${this._renderSensorPanel()}`:e==="dados"?o=this._renderDataPanel():e==="aparencia"?o=this._renderAppearanceTab():o=this._renderOptionsTab(),d`
      <section class="page config-page">
        ${this._renderHead("Configura\xE7\xF5es",null,!0)}
        ${this._buscaCampo("config","Procurar",!1,d`<button type="button" class="dobrar-tudo" data-cabecas=".panel > .mais-head" data-escopo=".page" data-todas hidden></button>`)}${this._buscaNada("config","config-nada")}
        ${i?d`<div class="config-tudo cfg-pares">${o}</div>`:d`<div class="tabs-wrap"><div class="seg compact more-tabs" role="tablist" aria-label="Seções de Configurações" @scroll=${()=>this._markTabs()}>
          ${t.map(([r,n,l])=>d`<button class=${e===r?"on":""} role="tab" aria-selected=${e===r?"true":"false"} @click=${()=>a(r)}>${m(l)}<span>${n}</span></button>`)}
        </div><span class="tabs-fim esq" aria-hidden="true">${m("chevron-left")}</span><span class="tabs-fim dir" aria-hidden="true">${m("chevron-right")}</span></div>
        <div class="cfg-pares" role="tabpanel" aria-label=${t.find(r=>r[0]===e)[1]}>${o}</div>`}
      </section>
    `}_buscaConfig(){let t=this.renderRoot&&this.renderRoot.querySelector(".config-page .config-tudo"),e=this.renderRoot&&this.renderRoot.querySelector("#config-nada"),a=!t||this._buscaCartoes(t,"config");e&&(e.hidden=a||!this._buscando("config"))}_switch(t,e,a){return d`<label class="switch"><input type="checkbox" switch role="switch" .checked=${t} @change=${a} aria-label=${e} /><span class="track"></span></label>`}_renderAppearanceTab(){let t=this._accentDaily(),e=t?this._accent().id:this._app("accent","lilas");return d`
      <div class="panel">
        ${this._secHead("contrast","Tema","Cada aparelho guarda a sua escolha.")}
        ${Xr({theme:this._theme,onTheme:a=>this._setTheme(a),icon:m})}
      </div>
      <div class="panel">
        ${this._secHead("palette","Cor do app","Vale para todos os aparelhos.")}
        <div class="row switch-row daily-row">
          <div class="grow"><div class="label">${m("calendar-days","lbl-ic")}Cor do dia</div><div class="hint">Muda a cor do app todo dia.</div></div>
          ${this._switch(t,"Cor do dia",a=>this._saveSettings({app:{accent_daily:a.target.checked?null:!1}}))}
        </div>
        ${io({palette:re,value:e,onPick:a=>this._saveSettings({app:{accent:a,accent_daily:!1}})})}
      </div>
      <div class="panel">
        ${this._secHead("pen-line","Letra de m\xE3o")}
        <div class="row switch-row">
          <div class="grow"><div class="label">${m("pen-line","lbl-ic")}Folhas com letra de mão</div><div class="hint" style="white-space:normal">Como num caderno de verdade.</div></div>
          ${this._switch(this._app("hand",!0),"Letra de m\xE3o",a=>this._saveSettings({app:{hand:a.target.checked}}))}
        </div>
      </div>
    `}_renderOptionsTab(){let t=Ht(this._data),e=this._catsOn(),a=this._ownersOn(),o=this._app("view","caderno"),i=(r,n,l)=>d`<button role="radio" aria-checked=${o===r?"true":"false"} class=${o===r?"on":""}
      @click=${()=>this._saveSettings({app:{view:r==="rolar"?"rolar":null}})}>${m(l)}${n}</button>`;return d`<div class="panel" id="modo-ver">
      ${this._secHead("book-open","Modo de ver")}
      <div class="row" style="display:block">
        <div class="label">${m("book-open","lbl-ic")}As folhas</div>
        <div class="seg view-seg" role="radiogroup" aria-label="Modo de ver">${i("caderno","Caderno","notebook")}${i("rolar","Rolar","file-text")}</div>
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
        ${this._switch(e,"Usar categorias",r=>this._saveSettings({app:{cats_off:r.target.checked?null:!0}}))}
      </div>
      <div class="row switch-row">
        <div class="grow"><div class="label">${m("users","lbl-ic")}Controle por pessoa</div><div class="hint" style="white-space:normal">Cada bloco tem dono, e cada pessoa vê os seus no Agora.</div></div>
        ${this._switch(a,"Controle por pessoa",r=>this._saveSettings({app:{owners_off:r.target.checked?null:!0}}))}
      </div>
    </div>
    <div class="panel" id="periodos">
      ${this._secHead("sun-moon","Per\xEDodos do dia","Os blocos de um per\xEDodo abrem sozinhos a partir desse hor\xE1rio.")}
      ${Jt.map(r=>d`<div class="row">
          <span class="tile" style=${Rt(this._accent(),this._dark)}>${m(r.icon)}</span>
          <div class="grow"><div class="label">${r.label}</div><div class="hint">Começa às</div></div>
          ${this._timeSelect(t[r.id],`Come\xE7o da ${r.label}`,n=>this._saveSettings({periods:{[r.id]:n}}))}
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
          ><input type="text" id="mm-atalho" readonly .value=${this._atalho} @focus=${t=>t.target.select()} /><button
            type="button"
            class="btn outline"
            @click=${()=>this._copyShortcut()}
          >
            ${m("copy")}Copiar
          </button></span
        >
      </label>
    </div>`:g}async _copyShortcut(){let t=this.renderRoot.querySelector("#mm-atalho");try{await navigator.clipboard.writeText(t.value),this._showToast("Caminho copiado")}catch{t.focus(),t.select(),this._showToast("Toque e segure no texto para copiar")}}_renderInventarioPanel(){let t=this._rooms||{},e=this._roomsOn(),a=this._equipsOn(),o=(t.comodos||[]).length,i=(t.itens||[]).length,r=g;if(e||a){let l=!!this._roomsBusy,c=[e&&o?rt(o,"c\xF4modo","c\xF4modos"):"",a&&i?rt(i,"equipamento","equipamentos"):""].filter(Boolean).join(" \xB7 "),p=l?"off":c?t.erro?"warn":"ok":"bad",h=l?"Verificando\u2026":c||(t.encontrado?"Nada cadastrado":"InventarIA n\xE3o encontrado"),u=l?"":t.erro||(c?"":t.encontrado?"Cadastre os c\xF4modos e os itens no InventarIA.":"Instale ou atualize o InventarIA neste Home Assistant.");r=d`<div class="sub-op"><div class="sub-box"><div class="ai-state ${p}"><span class="dot"></span><div><b>${h}</b>${u?d`<span>${u}</span>`:g}</div></div>
        <div class="ai-actions"><button class="btn outline" ?disabled=${l} @click=${()=>this._refreshRooms()}>${m("rotate-ccw")}Verificar de novo</button></div></div></div>`}let n=(l,c,p,h,u)=>d`<div class="row switch-row">
      <div class="grow"><div class="label">${m(c,"lbl-ic")}${l}</div><div class="hint" style="white-space:normal">${h}</div></div>
      ${this._switch(p,l,b=>this._toggleInv(u,b.target.checked))}
    </div>`;return d`<div class="panel" id="inventario">
      ${this._secHead("house","InventarIA","Para ligar um bloco a um c\xF4modo ou a um equipamento da casa.")}
      ${n("C\xF4modos do InventarIA","door-open",e,"Cada bloco pode ter c\xF4modos, e Blocos agrupa por c\xF4modo.","rooms_on")}
      ${n("Equipamentos do InventarIA","package",a,"Cada bloco pode ser de um equipamento. O InventarIA mostra as anota\xE7\xF5es na ficha do equipamento.","equips_on")}
      ${(e||a)&&(!t.encontrado||t.bens)?n("Bens do InventarIA","car",this._app("bens_on",!1)===!0,"Um bloco pode ser de um bem, como a casa ou o carro.","bens_on"):g}
      ${(e||a)&&t.encontrado&&!t.erro&&!t.bens?d`<div class="row" id="inv-bens-motivo">
            <div class="grow"><div class="label">${m("car","lbl-ic")}Bens do InventarIA</div><div class="hint" style="white-space:normal">O InventarIA não está compartilhando os bens: ligue em InventarIA › Configurações › Opções › Usar bens.</div></div>
          </div>`:g}
      ${r}
    </div>`}async _toggleInv(t,e){await this._saveSettings({app:{[t]:e?!0:null}}),await this._refreshRooms()}async _refreshRooms(){if(this.api.rooms){this._roomsBusy=!0,this.requestUpdate();try{this._rooms=await this.api.rooms(!0)}catch{}this._roomsBusy=!1,this.requestUpdate()}}_renderCorreriaPanel(){let t=this._app("correria",!1)===!0,e=this._correria&&this._correria.ultimo,a="";if(e&&e.em){let o=new Date(e.em);if(!Number.isNaN(o.getTime())){let i=new Date(this._now),r=Math.round((new Date(i.getFullYear(),i.getMonth(),i.getDate())-new Date(o.getFullYear(),o.getMonth(),o.getDate()))/864e5),n=r===0?"hoje":r===1?"ontem":`em ${String(o.getDate()).padStart(2,"0")}/${String(o.getMonth()+1).padStart(2,"0")}`;a=`${e.cliente||"CorrerIA"} usou ${n} \xE0s ${Ha(o)}`}}return d`<div class="panel" id="correria">
      ${this._secHead("zap","CorrerIA")}
      <div class="row switch-row">
        <div class="grow"><div class="label">${m("zap","lbl-ic")}Usar com o CorrerIA</div><div class="hint" style="white-space:normal">Veja e mude os seus blocos pela Conversa do CorrerIA, pelo WhatsApp ou por outra IA.</div></div>
        ${this._switch(t,"Usar com o CorrerIA",o=>this._saveSettings({app:{correria:o.target.checked?!0:null}}))}
      </div>
      ${t?d`<div class="sub-op"><div class="sub-box"><div class="ai-state ${a?"ok":"off"} correria-uso"><span class="dot"></span><div>${a?d`<b>${a}</b>`:d`<b>Nenhum pedido</b><span>Faça um pedido na Conversa do CorrerIA.</span>`}</div></div></div></div>`:g}
    </div>`}_renderSensorPanel(){let t=this._app("sensor",!0);return d`<div class="panel" id="sensor">
      ${this._secHead("activity","Sensores no Home Assistant")}
      <div class="row switch-row">
        <div class="grow"><div class="label">${m("activity","lbl-ic")}Criar sensores</div><div class="hint" style="white-space:normal">O que o MemorIA acompanha aparece no Home Assistant, para usar em painéis e automações.</div></div>
        ${this._switch(t,"Criar sensores",e=>this._saveSettings({app:{sensor:e.target.checked}}))}
      </div>
      ${t?d`<div class="sub-op"><div class="sub-box sensor-list">
            ${[["sensor.memoria_agora","O bloco e a folha do momento"],["sensor.memoria_proximo","A hora do pr\xF3ximo bloco ou folha com hor\xE1rio"],["sensor.memoria_dias_sem_escrever","Os dias sem escrever"],...this._aiOn()?[["sensor.memoria_ia_hoje","Pedidos \xE0 IA hoje"]]:[]].map(([e,a])=>d`<div class="sensor-row"><code>${e}</code><span>${a}</span></div>`)}
          </div></div>`:g}
    </div>`}_renderCategories(){let t=this._cats(),e=this._blocks(),a=t.filter(c=>!c.inactive&&this._casa("cats",c.name)),o=t.filter(c=>c.inactive&&this._casa("cats",c.name)),i=this._buscando("cats"),r=(c,p,h)=>d`<div class="mais-head"><span class="mais-ic" aria-hidden="true">${m(c)}</span><h2>${p}</h2><small class="mh-count">${rt(h,"categoria","categorias")}</small></div>`,n=d`<button type="button" class="dobrar-tudo" data-cabecas=".cats-panel > .mais-head" data-escopo=".page" data-min="1" hidden></button>`,l=c=>{let p=e.filter(b=>b.category===c.id),h=this._data.blocks.filter(b=>b.archived&&b.category===c.id).length,u=[p.length?`${rt(p.length,"bloco","blocos")}: ${p.map(b=>b.name).join(", ")}`:h?"":"Nenhum bloco",h?rt(h,"arquivado","arquivados"):""].filter(Boolean).join(" \xB7 ");return d`<button class="row cat-row" data-resultado style=${Rt(ft(c.color)||ft("grafite"),this._dark)} @click=${()=>this._openCategorySheet(c)}>
        <span class="tile">${m("tag")}</span>
        <div class="grow"><div class="label">${c.name}</div><div class="hint">${u}</div></div>
        ${m("chevron-right","chev")}
      </button>`};return d`<section class="page">
      ${this._renderHead("Categorias",null,!0)}
      ${t.length>1?this._buscaCampo("cats","Procurar categoria",!a.length&&!o.length,n):t.length?d`<div class="dobrar-linha">${n}</div>`:g}
      ${a.length||!i?d`<section class="panel cats-panel" id="cats-ativas" data-resultados>
            ${t.length?r("tag","Ativas",a.length):g}
            ${t.length?a.length?Pt(a,c=>c.id,l):d`<div class="row"><div class="hint">Nenhuma categoria ativa.</div></div>`:d`<div class="empty"><div class="em-icon">${m("tag")}</div><h3>Agrupe os blocos</h3><p>Por exemplo Trabalho, Casa e Estudos. Em Blocos, filtre por categoria.</p></div>`}
            ${t.length?g:d`<div class="btn-row nova-fim"><button class="btn nova nova-cat" @click=${()=>this._openCategorySheet(null)}>${m("plus")}Nova categoria</button></div>`}
          </section>`:g}
      ${o.length?d`<section class="panel cats-panel inativas ${i?"buscando":""}" id="cats-inativas" data-inicio-fechado data-resultados>${r("eye-off","Inativas",o.length)}${Pt(o,c=>c.id,l)}</section>`:g}
    </section>`}_renderAbout(){return d`<section class="page">
      ${this._renderHead("Sobre",null,!0)} ${Yr({app:"MemorIA",version:this._version})}
    </section>`}_renderDataPanel(){let t=this._backups,e=this._administra(),a={csv:"sheet",json:"braces",zip:"archive"},o=this._dadosNaoAbriu(),i=(r,n,l,c)=>d`<li>
      <div class="ot"><b>${m(a[r],"lbl-ic")}${n}</b><span>${l}</span></div>
      ${o?d`<button class="btn outline sm" disabled>${m("download")}${c}</button>`:d`<a class="btn outline sm" href=${this.api.exportUrl(r)||"#"} download @click=${p=>this._export(r,p)}>${m("download")}${c}</a>`}
    </li>`;return d`<div id="dados" class="cfg-junto ${e?"":"de-todos"}">
      ${this._dadosCard(!0)}
      <div class="panel">
        ${this._secHead("download","Exportar")}
        <ul class="opts">
          ${i("csv","Planilha (CSV)","Abre no Excel e no Google Planilhas, com uma folha por linha.","Baixar CSV")}
          ${i("json","Dados completos (JSON)","Todos os campos, para backup ou para outro sistema.","Baixar JSON")}
          ${i("zip","Tudo (ZIP)","Um arquivo de texto por bloco, a planilha e os dados completos.","Baixar ZIP")}
        </ul>
      </div>
      <div class="panel">
        ${this._secHead("archive","Backup na pasta share","Uma c\xF3pia completa do app, para restaurar quando precisar.")}
        <div class="btn-row sec-actions ${e?"two":""}">
          <button class="btn primary sm" ?disabled=${o||this._busy==="backup"||t&&t.available===!1} @click=${()=>this._createBackup()}>${m("archive")}${this._busy==="backup"?"Criando\u2026":"Criar backup"}</button>
          ${e?d`<button class="btn outline sm" @click=${()=>this._openBackups()}>${m("archive-restore")}Ver backups</button>`:g}
        </div>
        ${t&&t.available===!1?d`<p class="data-note">O app não consegue gravar na pasta do Home Assistant onde ficam os backups. Confira se há espaço livre e reinicie o MemorIA em Configurações › Aplicativos do Home Assistant.</p>`:g}
        <div class="row switch-row">
          <div class="grow"><div class="label">${m("calendar-clock","lbl-ic")}Criar backup sozinho</div><div class="hint" style="white-space:normal">Um por semana. Ficam os 10 últimos.</div></div>
          ${this._switch(this._app("backup_auto",!1)===!0,"Criar backup sozinho",r=>this._saveSettings({app:{backup_auto:r.target.checked||null}}))}
        </div>
      </div>
      <div class="panel" id="apagados">
        ${this._secHead("rotate-ccw","Apagados","As folhas e os blocos apagados ficam aqui por 30 dias.")}
        <div class="btn-row sec-actions"><button class="btn outline sm" @click=${()=>this._openApagados()}>${m("rotate-ccw")}Ver apagados</button></div>
      </div>
      ${e?d`<div class="panel">
        ${this._secHead("upload","Importar","Um .zip ou .json do MemorIA troca tudo o que existe hoje, e o app guarda uma c\xF3pia antes. Cada .txt ou .md vira um bloco novo.")}
        <div class="btn-row sec-actions"><button class="btn outline sm" @click=${()=>this._pickImport()}>${m("upload")}Escolher arquivos</button></div>
      </div>
      <div class="panel">
        ${this._secHead("archive-restore","Vers\xF5es anteriores","O app guarda uma c\xF3pia sozinho enquanto voc\xEA usa e antes de importar, restaurar ou come\xE7ar do zero.")}
        <div class="btn-row sec-actions"><button class="btn outline sm" @click=${()=>this._openVersions()}>${m("archive-restore")}Ver versões</button></div>
      </div>`:g}
      <div class="panel" id="onde">
        ${this._secHead("database","Onde ficam os dados","Os backups do Home Assistant guardam os blocos, as folhas, os ajustes e as vers\xF5es anteriores.")}
      </div>
      ${e?d`<div class="panel" id="zerar">
        ${this._secHead("trash","Come\xE7ar do zero","Apaga os blocos e as folhas. As categorias, os hor\xE1rios e os ajustes ficam. Antes, o app guarda uma c\xF3pia em Vers\xF5es anteriores.")}
        <div class="btn-row sec-actions"><button class="btn danger sm" @click=${()=>this._confirmErase()}>${m("trash")}Apagar tudo</button></div>
      </div>`:g}
    </div>`}_renderAiPanel(){let t=this._ai||{},e=t.entities||[],a=this._app("ai_entity",""),o=this._app("ai_photos",""),i=this._aiChecking?"off":t.ready&&t.images?"ok":t.ready?"warn":"bad",r=this._aiChecking?"Verificando\u2026":t.ready&&t.images?"Pronta para ler fotos":t.ready?"S\xF3 l\xEA mensagens":t.sem_ia?"N\xE3o configurada":"A IA n\xE3o est\xE1 pronta",n="";t.ready&&(n=`Usando ${t.using.name}${a?"":", a IA padr\xE3o do Home Assistant"}.`,t.photos&&(n+=` Para fotos, ${t.photos.name}.`)),t.sem_ia?n=`Nenhuma IA no Home Assistant. ${e.length?"Escolha uma na lista abaixo.":"Siga os passos abaixo."}`:t.reason&&(n=`${n} ${t.reason}`.trim());let l=this._aiOn(),c=d`${this._secHead("sparkles","IA","Usa a IA do Home Assistant ou o Claude e o Gemini pelo CorrerIA.")}
      <div class="row switch-row ai-switch">
        <div class="grow"><div class="label">${m("sparkles","lbl-ic")}Usar IA</div><div class="hint" style="white-space:normal">A IA organiza o que você fala, lê fotos e mensagens e conversa com você.</div></div>
        ${this._switch(l,"Usar IA",p=>this._setAiOn(p.target.checked))}
      </div>`;return l?d`<div class="panel" id="leitura-ia">
      ${c}
      <div class="sub-op"><div class="sub-box">
      <div class="ai-state ${i}"><span class="dot"></span><div><b>${r}</b>${n?d`<span>${n}</span>`:g}</div></div>
      ${e.length||a||o?d`<label class="field">
              <span class="flabel">${m("message-circle","lbl-ic")}Para conversar</span>
              <select class="select" aria-label="IA para conversar" @change=${p=>this._chooseAi(p.target.value)}>
                <option value="" ?selected=${!a}>Padrão do Home Assistant</option>
                ${e.map(p=>d`<option value=${p.id} ?selected=${p.id===a}>${p.name}${p.available?"":" (indispon\xEDvel)"}</option>`)}
                ${""}
                ${a&&!e.some(p=>p.id===a)?d`<option value=${a} selected>${po(a)}</option>`:g}
              </select>
            </label>
            <label class="field">
              <span class="flabel">${m("scan-text","lbl-ic")}Para ler fotos e PDFs</span>
              <select class="select" aria-label="IA para ler fotos e PDFs" @change=${p=>this._chooseAi(p.target.value,"ai_photos")}>
                <option value="" ?selected=${!o}>Igual à de conversar</option>
                ${e.filter(p=>p.images||p.id===o).map(p=>d`<option value=${p.id} ?selected=${p.id===o}>${p.name}${p.available?"":" (indispon\xEDvel)"}</option>`)}
                ${o&&!e.some(p=>p.id===o)?d`<option value=${o} selected>${po(o)}</option>`:g}
              </select>
            </label>`:g}
      ${""}
      ${!t.sem_ia&&!(t.ready&&!t.images)?g:d`<div class="steps-box">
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
    </div>`:d`<div class="panel" id="leitura-ia">${c}</div>`}_passoFalar(){let t=this._form||{};return this._sheet==="new"&&(t.step==="voice"||t.step==="loading"&&t.prevStep==="voice")}_renderSheet(){if(!this._sheet)return g;let t=g;this._sheet==="block"?t=this._renderBlockSheet():this._sheet==="category"?t=this._renderCategorySheet():this._sheet==="link"?t=this._renderLinkSheet():this._sheet==="chat"?t=this._renderChatSheet():this._sheet==="pagemenu"?t=this._renderPageMenu():this._sheet==="new"?t=this._renderNewSheet():this._sheet==="confirm"?t=this._renderConfirm():this._sheet==="versions"?t=this._renderVersions():this._sheet==="backups"?t=this._renderBackups():this._sheet==="apagados"?t=this._renderApagados():this._sheet==="folhaversoes"?t=this._renderVersoesDaFolha():this._sheet==="textos"?t=this._renderTextos():this._sheet==="bulk"?t=this._renderBulkSheet():this._sheet==="graficos"&&(t=tr(this,m));let e=this._passoFalar();return d`
      <div class="scrim ${this._sheet==="chat"?"chat-scrim":""}" @click=${()=>this._sheetBack()}></div>
      <div class="sheet ${Ed.has(this._sheet)&&!e?"larga":""} ${e?"falar":""} ${this._sheet==="chat"?"sheet-chat":""}" tabindex="-1" role="dialog" aria-modal="true" @keydown=${a=>a.key==="Escape"&&this._sheetBack()}>
        ${t}
      </div>
      ${this._renderSair()}
    `}_sheetHead(t,e,a=""){return d`<div class="sheet-head">
      ${e?d`<button class="icon-btn back" @click=${e} aria-label="Voltar">${m("chevron-left")}</button>`:g}
      <h3 class="display">${m(a||qd(t),"sh-ic")}${t}</h3>
      <button class="icon-btn" tabindex="-1" @click=${()=>this._sheetBack()} aria-label="Fechar">${m("x")}</button>
    </div>`}_timeSelect(t,e,a){let o=Lt(t)||"",i=Array.from({length:48},(r,n)=>`${da(n>>1)}:${n%2?"30":"00"}`);return o&&!i.includes(o)&&(i.push(o),i.sort()),d`<select class="select time-select" aria-label=${e} @change=${r=>Lt(r.target.value)&&a(Lt(r.target.value))}>
      ${i.map(r=>d`<option value=${r} ?selected=${r===o}>${r}</option>`)}
    </select>`}_timePicker(t,e="Hor\xE1rio"){let a=r=>r.closest(".add-time-wrap").querySelectorAll("select"),o=r=>{let[n,l]=a(r.currentTarget);n.value="",l.value="",this._tpHour="",window.__selectSheet&&window.__selectSheet.open&&window.__selectSheet.open(n)},i=this._tpHour||"00";if(this._tpTyping===e){let r=n=>{let l=Lt(il(n.value));if(!l){this._showToast("Escreva o hor\xE1rio, como 07:10"),n.focus();return}this._tpTyping="",this.requestUpdate(),t(l)};return d`<span class="add-time-wrap"><span class="tp-digitar">
        <input class="tp-input" type="text" inputmode="numeric" maxlength="5" placeholder="07:10" aria-label="Horário" enterkeyhint="done"
          @input=${n=>n.target.value=il(n.target.value)}
          @keydown=${n=>{Kt(n)?(n.preventDefault(),r(n.target)):n.key==="Escape"&&(this._tpTyping="",this.requestUpdate())}} />
        <button class="icon-btn tp-ok" aria-label="Pôr o horário" @click=${n=>r(n.currentTarget.parentElement.querySelector("input"))}>${m("check")}</button>
        <button class="icon-btn tp-x" aria-label="Cancelar" @click=${()=>(this._tpTyping="",this.requestUpdate())}>${m("x")}</button>
      </span></span>`}return d`<span class="add-time-wrap"><button class="pick add-time" @click=${o}>${m("plus")}<span>${e}</span></button>
      <select class="tp-box" tabindex="-1" aria-label="Hora" @change=${r=>{if(r.target.value==="digitar"){r.target.value="",this._tpTyping=e,this.requestUpdate(),this._cursorNo(".tp-input");return}this._tpHour=r.target.value,this.requestUpdate();let n=a(r.target)[1];this.updateComplete.then(()=>window.__selectSheet&&window.__selectSheet.open(n))}}><option value="" hidden selected></option><option value="digitar">Digitar o horário</option>${Array.from({length:24},(r,n)=>d`<option value=${da(n)}>${da(n)}h</option>`)}</select>
      <select class="tp-box" tabindex="-1" aria-label="Minutos" @change=${r=>{let n=Lt(`${this._tpHour}:${r.target.value}`),[l,c]=a(r.target);l.value="",c.value="",n&&t(n)}}><option value="" hidden selected></option>${Array.from({length:12},(r,n)=>d`<option value=${da(n*5)}>${i}:${da(n*5)}</option>`)}</select>
    </span>`}_nbOn(){return this._app("correria",!1)===!0&&!!(this._notebook&&this._notebook.conectado)}_renderNotebookRows(t){let e=(this._notebook.blocos||{})[t.id],a=e?e.estado==="erro"?"bad":e.estado==="fila"?"off":"ok":"";return d`<div class="row nb-row">
        <div class="grow">
          <div class="label">${m("send","lbl-ic")}Gemini Notebook</div>
          <div class="hint" style="white-space:normal">Guarda o texto das folhas deste bloco no seu notebook do Google.</div>
          ${t.nb&&e?d`<div class="nb-status ${a}" role="status"><span class="dot"></span>${e.texto}</div>`:g}
        </div>
        <label class="switch"><input type="checkbox" switch role="switch" .checked=${!!t.nb} @change=${o=>this._setForm({nb:o.target.checked})} aria-label="Gemini Notebook" /><span class="track"></span></label>
      </div>
      ${t.nb?d`<div class="row sub-row">
            <div class="grow">
              <div class="label">${m("rotate-ccw","lbl-ic")}Mandar de novo quando mudar</div>
              <div class="hint" style="white-space:normal">Toda semana, se o bloco mudou, manda o texto de novo. Cada envio entra no notebook como uma cópia nova; as antigas ficam lá até você apagar.</div>
            </div>
            <label class="switch"><input type="checkbox" switch role="switch" .checked=${!!t.nbAuto} @change=${o=>this._setForm({nbAuto:o.target.checked})} aria-label="Mandar de novo quando mudar" /><span class="track"></span></label>
          </div>`:g}`}async _nbMandar(t){try{this._notebook=await this.api.notebookMandar(t),this._showToast("Na fila do CorrerIA para o Gemini Notebook")}catch(e){this._showToast(`N\xE3o consegui mandar: ${e.message}`)}}_renderBlockSheet(){let t=this._form,e=Ht(this._data),a=o=>this._setForm({periods:t.periods.includes(o)?t.periods.filter(i=>i!==o):[...t.periods,o]});return d`
      ${this._sheetHead(t.id?"Ajustes do bloco":"Novo bloco")}
      <label class="field">
        <span class="flabel">${m("pencil","lbl-ic")}Nome</span>
        <input type="text" maxlength="60" .value=${t.name} placeholder="Ex.: Diário, Treino, Trabalho" @input=${o=>this._setForm({name:o.target.value})} @keydown=${o=>Kt(o)&&this._saveBlockSheet()} />
      </label>
      ${this._catsOn()&&this._cats().some(o=>!o.inactive||o.id===t.category)?d`<div class="field">
        <span class="flabel">${m("tag","lbl-ic")}Categoria</span>
        <div class="chip-row grid cat-pick">
          <button class="pick ${t.category?"":"on"}" @click=${()=>this._setForm({category:""})}>${m("x")}<span>Sem categoria</span></button>
          ${this._cats().filter(o=>!o.inactive||o.id===t.category).map(o=>d`<button class="pick list ${t.category===o.id?"on":""}" style=${Rt(ft(o.color)||ft("grafite"),this._dark)} @click=${()=>this._setForm({category:o.id})}><span class="dot"></span><span>${o.name}</span></button>`)}
        </div>
      </div>`:g}
      ${this._ownersOn()?this._renderOwnerPick(t):g}
      ${this._renderInvFields(t)}
      <div class="field">
        <span class="flabel">${m("palette","lbl-ic")}Cor da capa</span>
        ${io({palette:re,value:t.color,rotulo:"Cor da capa",onPick:o=>this._setForm({color:o})})}
      </div>
      <div class="field">
        <span class="flabel">${m("notebook-text","lbl-ic")}Folha</span>
        <div class="papers">
          ${Mi.map(o=>d`<button class="paper-opt ${t.paper===o?"on":""}" @click=${()=>this._setForm({paper:o})}><span class="sw-paper ${o}"></span>${_d[o]}</button>`)}
        </div>
      </div>
      <div class="field" data-vazio="Nunca">
        <span class="flabel">${m("clock","lbl-ic")}Quando abrir sozinho</span>
        <div class="chip-row grid periods-pick">
          ${Jt.map(o=>d`<button class="pick ${t.periods.includes(o.id)?"on":""}" aria-pressed=${t.periods.includes(o.id)?"true":"false"} @click=${()=>a(o.id)}>${m(o.icon)}<span>${o.label}</span><small class="pick-sub">${e[o.id]}</small></button>`)}
        </div>
        <div class="time-list">
          ${t.times.map(o=>d`<span class="time-chip">${o}<button aria-label="Tirar ${o}" @click=${()=>this._setForm({times:t.times.filter(i=>i!==o)})}>${m("x")}</button></span>`)}
          ${t.times.length<24?this._timePicker(o=>this._setForm({times:[...new Set([...t.times,o])].sort()}),t.times.length?"Outro hor\xE1rio":"Hor\xE1rio exato"):g}
        </div>
      </div>
      ${t.periods.length||t.times.length?this._durPick(t.dur||0,o=>this._setForm({dur:o})):g}
      ${""}
      ${t.id?d`<div class="field block-opts">
            <span class="flabel">${m("sliders-horizontal","lbl-ic")}Opções</span>
            <div class="opt-rows">
              <div class="row">
                <div class="grow">
                  <div class="label">${m("archive","lbl-ic")}Arquivar</div>
                  <div class="hint">Fica em Arquivados, no fim de Blocos, e não abre sozinho. Nada é apagado.</div>
                </div>
                <label class="switch"><input type="checkbox" switch role="switch" .checked=${!!t.archived} @change=${o=>this._setForm({archived:o.target.checked})} aria-label="Arquivar" /><span class="track"></span></label>
              </div>
              ${this._nbOn()?this._renderNotebookRows(t):g}
            </div>
          </div>`:g}
      <div class="sheet-actions">
        ${t.id?d`<button class="btn danger" @click=${()=>this._confirmDeleteBlock()} aria-label="Apagar bloco">${m("trash")}</button>`:g}
        ${t.id||this._janelaEst&&this._janelaEst.depois==="folha"?g:d`<button class="btn outline outro" ?disabled=${t.busy} @click=${()=>this._saveBlockSheet({},!0)}>${m("plus")}Adicionar e abrir outro</button>`}
        <button class="btn primary" ?disabled=${t.busy} @click=${()=>this._saveBlockSheet()}>${m(t.id?"check":"plus")}${t.id?"Salvar":"Adicionar"}</button>
      </div>
    `}_renderInvFields(t){let e=this._roomsOn(),a=e||this._equipsOn()?this._invRooms():[],o=this._equipsOn()?this._invItems():[];if(!(e&&a.length)&&!o.length)return g;let i=t.equips||[],r=Mn({rooms:a,items:o,sel:t.rooms||[],eqs:i,where:t.where||""}),n=e?r.rooms:[],l=r.items,c=(t.rooms||[]).filter(x=>x!==r.bensId),p=(x,_,A)=>d`<button class=${r.now===x?"on":""} aria-pressed=${r.now===x?"true":"false"} @click=${()=>r.now!==x&&this._setForm(Cn(x,{bensId:r.bensId,items:o,eqs:i}))}>${m(_)}<span>${A}</span></button>`,h=r.bensId?d`<div class="field where-field" data-chave="Onde">
          <span class="flabel">${m("map-pin","lbl-ic")}Onde</span>
          <div class="seg where" role="group" aria-label="Nenhum, Casa ou Bens">${p("nenhum","x","Nenhum")}${p("casa","house","Casa")}${p("bens","car","Bens")}</div>
        </div>`:g,u=g;if(n.length){let x=A=>this._setForm({rooms:c.includes(A)?c.filter($=>$!==A):[...c,A]}),_=n.length>1&&n.every(A=>c.includes(A.id));u=d`<div class="field" data-chave="Cômodo">
        <span class="flabel">${m("door-open","lbl-ic")}${c.length>1?"C\xF4modos":"C\xF4modo"}</span>
        <div class="chip-row grid room-pick">
          <button class="pick ${c.length?"":"on"}" aria-pressed=${c.length?"false":"true"} @click=${()=>this._setForm({rooms:[]})}>${m("x")}<span>Nenhum</span></button>
          ${n.length>1?d`<button class="pick all-rooms ${_?"on":""}" aria-pressed=${_?"true":"false"} @click=${()=>this._setForm({rooms:_?[]:n.map(A=>A.id)})}>${m("house")}<span>Todos</span></button>`:g}
          ${n.map(A=>{let $=this._comodoCor(A.id);return d`<button class="pick ${$?"list":""} ${c.includes(A.id)?"on":""}" style=${$} aria-pressed=${c.includes(A.id)?"true":"false"} @click=${()=>x(A.id)}>${$?d`<span class="dot"></span>`:m("door-open")}<span>${A.nome}</span></button>`})}
        </div>
      </div>`}let b=g;if(l.length){let x=r.bens?r.bensId:c.find(_=>n.some(A=>A.id===_))||null;b=d`<div class="field" data-chave="Equipamento" data-varios=${r.bens?"V\xE1rios bens":"V\xE1rios equipamentos"}>
        <span class="flabel">${m(r.bens?"car":"package","lbl-ic")}${r.bens?i.length>1?"Bens":"Bem":i.length>1?"Equipamentos":"Equipamento"}</span>
        ${An({lit:{html:d,nothing:g},icon:_=>m(_),items:l,bens:r.bens,room:x,roomName:x&&(a.find(_=>_.id===x)||{}).nome||"",value:i,query:t.eqQ||"",more:!!t.eqMore,adding:!!t.eqAdding,onQuery:_=>this._setForm({eqQ:_,eqMore:!1}),onMore:()=>this._setForm({eqMore:!0}),onPick:_=>this._setForm({equips:[...new Set([...i,_])].slice(0,10),eqQ:"",eqMore:!1,eqAdding:!1}),onRemove:_=>this._setForm({equips:i.filter(A=>A!==_)}),onAdd:()=>this._setForm({eqAdding:!0,eqQ:"",eqMore:!1})})}
      </div>`}return d`${h}${u}${b}`}_renderOwnerPick(t){let e=this._people||[],a=Ke(t.owner||"");if(!e.length)return d`<label class="field">
        <span class="flabel">${m("user-round","lbl-ic")}De quem é</span>
        <input type="text" maxlength="80" .value=${t.owner||""} placeholder="Todos" aria-label="De quem é" @input=${i=>this._setForm({owner:i.target.value})} />
      </label>`;let o=a&&!e.some(i=>Et(i,a))?[...e,a]:e;return d`<div class="field">
      <span class="flabel">${m("user-round","lbl-ic")}De quem é</span>
      <div class="chip-row grid owner-pick" role="radiogroup" aria-label="De quem é">
        ${["",...o].map(i=>{let r=i?Et(a,i):!a,n=i?this._pessoaCor(i):"";return d`<button class="pick ${n?"list":""} ${r?"on":""}" style=${n} role="radio" aria-checked=${r?"true":"false"} @click=${()=>this._setForm({owner:i})}>${n?d`<span class="dot"></span>`:m(i?"user-round":"users")}<span>${i||"Todos"}</span></button>`})}
      </div>
    </div>`}_renderCategorySheet(){let t=this._form;return d`
      ${this._sheetHead(t.id?"Categoria":"Nova categoria")}
      <label class="field">
        <span class="flabel">${m("pencil","lbl-ic")}Nome</span>
        <input type="text" maxlength="40" data-obrigatorio="name" aria-required="true" aria-invalid=${this._falta==="name"?"true":"false"} .value=${t.name} placeholder="Ex.: Trabalho, Casa, Estudos" @input=${e=>this._setForm({name:e.target.value})} @keydown=${e=>Kt(e)&&this._saveCategorySheet()} />
        ${this._falta==="name"?d`<span class="field-error" role="alert">Escreva o nome.</span>`:g}
      </label>
      <div class="field">
        <span class="flabel">${m("palette","lbl-ic")}Cor</span>
        ${io({palette:re,value:t.color,rotulo:"Cor",onPick:e=>this._setForm({color:e})})}
      </div>
      ${""}
      ${t.id?d`<div class="field cat-opts">
            <span class="flabel">${m("sliders-horizontal","lbl-ic")}Opções</span>
            <div class="opt-rows">
              <div class="row">
                <div class="grow">
                  <div class="label">${m("eye-off","lbl-ic")}Inativa</div>
                  <div class="hint">Fica em Inativas e sai da escolha dos blocos novos. Os blocos continuam na categoria.</div>
                </div>
                <label class="switch"><input type="checkbox" switch role="switch" .checked=${!!t.inactive} @change=${e=>this._setForm({inactive:e.target.checked})} aria-label="Inativa" /><span class="track"></span></label>
              </div>
            </div>
          </div>`:g}
      <div class="sheet-actions">
        ${t.id&&!(t.inactive&&this._data.blocks.some(e=>e.category===t.id))?d`<button class="btn danger" @click=${()=>this._confirmDeleteCategory()} aria-label="Apagar categoria">${m("trash")}</button>`:g}
        ${t.id?g:d`<button class="btn outline outro" ?disabled=${t.busy} @click=${()=>this._saveCategorySheet(!0)}>${m("plus")}Adicionar e abrir outro</button>`}
        <button class="btn primary" ?disabled=${t.busy} @click=${()=>this._saveCategorySheet()}>${m(t.id?"check":"plus")}${t.id?"Salvar":"Adicionar"}</button>
      </div>
    `}_renderPageMenu(){let t=this._page(this._form.page);if(!t)return this._sheetHead("Folha");let e=this._pagesOf(t.block),a=e.indexOf(t),o=this._block(t.block),i=o&&o.archived?[...this._blocks(),o]:this._blocks(),r=this._form,n=r.times||[],l=Ko(t.text).n,c=p=>[...new Set(p.map(Lt).filter(Boolean))].sort();return d`
      ${this._sheetHead(`Folha ${a+1} de ${e.length}`)}
      <div class="field">
        <span class="flabel">${m("clock","lbl-ic")}Mostrar esta folha às…</span>
        <div class="time-list">
          ${n.map(p=>d`<span class="time-chip">${p}<button aria-label="Tirar ${p}" @click=${()=>this._setForm({times:n.filter(h=>h!==p)})}>${m("x")}</button></span>`)}
          ${this._timePicker(p=>this._setForm({times:c([...n,p])}),n.length?"Outro hor\xE1rio":"Escolher hor\xE1rio")}
        </div>
      </div>
      ${n.length?this._durPick(r.dur||0,p=>this._setForm({dur:p})):g}
      ${i.length>1?d`<div class="field">
            <span class="flabel">${m("notebook","lbl-ic")}Bloco</span>
            <div class="chip-row grid block-pick">
              ${i.map(p=>d`<button class="pick list ${r.block===p.id?"on":""}" style=${this._cv(p)} @click=${()=>this._setForm({block:p.id})}><span class="dot"></span><span>${p.name}</span></button>`)}
            </div>
          </div>`:g}
      <div class="field page-opts" data-vazio="Adicionar link, Copiar texto, Versões${l?", Limpar marcados":""}">
        <span class="flabel">${m("sliders-horizontal","lbl-ic")}Opções</span>
        <div class="opt-rows">
          ${""}
          <button class="menu-row op-dica" @click=${()=>this._openLinkSheet(t.id)}>${m("link")}<span class="op-txt"><b>Adicionar link</b><small>Põe no fim da folha um site que abre num toque.</small></span></button>
          <button class="menu-row op-dica" @click=${()=>this._copyPage(t.id)}>${m("copy")}<span class="op-txt"><b>Copiar texto</b><small>Copia a folha inteira para colar em outro lugar.</small></span></button>
          <button class="menu-row op-dica" @click=${()=>this._openVersoesDaFolha(t.id)}>${m("archive-restore")}<span class="op-txt"><b>Versões desta folha</b><small>Mostra como ela era antes e volta o texto.</small></span></button>
          ${l?d`<button class="menu-row op-dica" @click=${()=>this._limpaMarcados(t.id)}>${m("list-checks")}<span class="op-txt"><b>Limpar marcados</b><small>Tira da folha os itens já marcados.</small></span></button>`:g}
        </div>
      </div>
      ${""}
      <div class="sheet-actions">
        <button class="btn danger" @click=${()=>this._confirmDeletePage(t.id)} aria-label="Apagar folha" title="Apagar folha">${m("trash")}</button>
        <button class="btn primary" @click=${()=>this._savePageMenu()}>${m("check")}Salvar</button>
      </div>
    `}_renderNewSheet(){let t=this._form,e=this._aiEff(),a=this._blocks(),o=this._block(t.target),i=()=>{if(history.state&&history.state.rvStep&&this._passo)return history.go(history.state.rvOver?-2:-1);this._importToken=0,this._setForm({step:"pick",error:null,note:null})},r=t.error?d`<div class="imp-error">${m("circle-alert")}<span>${t.error}</span></div>`:g,n=t.images&&t.images.length?d`<div class="thumbs">${t.images.map(u=>u.pdf?d`<span class="thumb-pdf" title=${u.nome||"PDF"}>${m("file-text")}</span>`:d`<img src=${u.url} alt="" width="72" height="72" loading="lazy" decoding="async" />`)}</div>`:g,l=d`<div class="new-strip">
      <button class="main" @click=${()=>this._write()}>${m("pen-line")}<span>Escrever${o&&a.length<=1?` em ${o.name}`:""}</span></button>
    </div>`,c=(u=g)=>a.length>1?d`<div class="field">
            <span class="flabel">${m("notebook","lbl-ic")}No bloco</span>
            <div class="chip-row grid block-pick">
              ${a.map(b=>d`<button class="pick list ${t.target===b.id?"on":""}" style=${this._cv(b)} @click=${()=>this._setForm({target:b.id})}><span class="dot"></span><span>${b.name}</span></button>`)}
            </div>
            ${u}
          </div>`:u;if(t.step==="text")return d`
        ${this._sheetHead("Colar mensagem",i)}
        <label class="field">
          <span class="flabel">${m("message-square-text","lbl-ic")}Mensagem</span>
          <textarea rows="7" .value=${t.text} placeholder="Cole aqui a mensagem do WhatsApp, e-mail ou anotação…" @input=${u=>this._setForm({text:u.target.value,result:"",error:null})}></textarea>
        </label>
        ${r} ${c()}
        ${e.ready||e.off?g:d`<p class="sheet-note">Sem IA configurada: a mensagem vira uma folha do jeito que está.</p>`}
        <div class="sheet-actions ${e.ready?"tri":""}">
          <button class="btn outline" @click=${()=>this._pasteClipboard()}>${m("clipboard-paste")}Colar</button>
          ${e.ready?d`<button class="btn outline" ?disabled=${!(t.text||"").trim()} @click=${()=>this._readText(!1)}>${m("notebook-text")}Como está</button>`:g}
          <button class="btn primary" ?disabled=${!(t.text||"").trim()} @click=${()=>this._readText(!0)}>${e.ready?d`${m("sparkles")}Organizar`:d`${m("plus")}Adicionar`}</button>
        </div>
      `;if(t.step==="voice")return this._renderVoiceStep(this._sheetHead("Falar",()=>(this._stopVoice(),i())));if(t.step==="escrever")return d`
        ${this._sheetHead("Escrever",i,"pen-line")}
        <textarea class="review-text" .value=${t.result||""} aria-label="Texto da folha" placeholder="Escreva a folha…" @input=${u=>this._setForm({result:u.target.value})}></textarea>
        ${c()}
        <div class="sheet-actions">
          <button class="btn outline outro" ?disabled=${!(t.result||"").trim()||t.busy} @click=${()=>this._createFromText(t.result,!0)}>${m("plus")}Adicionar e abrir outro</button>
          <button class="btn primary" ?disabled=${!(t.result||"").trim()||t.busy} @click=${()=>this._createFromText(t.result)}>${m("plus")}Adicionar</button>
        </div>
      `;if(t.step==="loading"){let u=/^(Organizando|Transcrevendo)/.exec(t.loadingText||"");return d`
        ${this._sheetHead(u?`${u[0]}\u2026`:"Lendo\u2026")}
        ${n}
        <div class="imp-loading"><span class="spin">${m("loader-circle")}</span><span>${t.loadingText||"Lendo\u2026"}</span></div>
        <div class="sheet-actions">
          <button class="btn outline" @click=${()=>{this._importToken=0,this._setForm({step:t.prevStep||"pick"})}}>${m("x")}Cancelar</button>
        </div>
      `}if(t.step==="review"){let u=t.images&&t.images.length?"Lido":"Organizado",b=t.provider==="local"?"Texto original.":t.provider?`${u} por ${t.provider}.`:"";return d`
        ${this._sheetHead("Revisar folha",i)}
        ${n}
        ${b?d`<p class="sheet-note top">${b}</p>`:g}
        ${t.heard?d`<div class="heard">${m("mic")}<span>${t.heard}</span></div>`:g}
        ${t.note?d`<div class="imp-error soft">${m("sparkles")}<span>${t.note}</span></div>`:g}
        <textarea class="review-text" .value=${t.result} aria-label="Texto da folha" @input=${x=>this._setForm({result:x.target.value})}></textarea>
        ${e.images?d`<div class="extra-row chip-row grid two">
              <button class="pick" @click=${()=>this._pickFiles("photos")}>${m("images")}<span>Mais fotos</span></button>
              <button class="pick" @click=${()=>this._openCamera()}>${m("scan-text")}<span>Digitalizar mais</span></button>
            </div>`:g}
        ${c()}
        <div class="sheet-actions">
          <button class="btn outline outro" ?disabled=${!(t.result||"").trim()} @click=${()=>this._createFromText(t.result,!0)}>${m("plus")}Adicionar e abrir outro</button>
          <button class="btn primary" ?disabled=${!(t.result||"").trim()} @click=${()=>this._createFromText(t.result)}>${m("plus")}Adicionar</button>
        </div>
      `}let p=this._folhaDeHoje(),h=p?d`<div class="imp-options">
          <button class="imp-opt" @click=${()=>this._openPage(p.block,p.id)}>
            <span class="imp-ic">${m("notebook-text")}</span>
            <span class="imp-tx"><b>Continuar: ${to(p).replace(/^[☐☑]\s*/,"")}</b><small>${this._block(p.block).name}</small></span>
            ${m("chevron-right")}
          </button>
        </div>`:g;return d`
      ${this._sheetHead("Nova folha")}
      ${h}
      ${c(l)}
      <div class="imp-options">
        ${e.ready&&this._voice&&this._voice.ready?d`<button class="imp-opt" @click=${()=>(this._passoEntra(),this._setForm({step:"voice",error:null,heard:""}),this.updateComplete.then(()=>this._startVoice()))}>
              <span class="imp-ic">${m("mic")}</span>
              <span class="imp-tx"><b>Falar</b><small>Diga a anotação; a IA organiza</small></span>
              ${m("chevron-right")}
            </button>`:g}
        <button class="imp-opt" @click=${()=>(this._passoEntra(),this._setForm({step:"text",error:null}),this._focusSheetText())}>
          <span class="imp-ic">${m("message-square-text")}</span>
          <span class="imp-tx"><b>Colar mensagem</b><small>WhatsApp, e-mail, anotação</small></span>
          ${m("chevron-right")}
        </button>
        ${e.off?g:d`<button class="imp-opt" ?disabled=${!e.images} @click=${()=>this._pickFiles("photos")}>
                <span class="imp-ic">${m("images")}</span>
                <span class="imp-tx"><b>Escolher fotos ou PDF</b><small>Prints, fotos da galeria ou um PDF</small></span>
                ${m("chevron-right")}
              </button>
              <button class="imp-opt" ?disabled=${!e.images} @click=${()=>this._openCamera()}>
                <span class="imp-ic">${m("scan-text")}</span>
                <span class="imp-tx"><b>Digitalizar com IA</b><small>Fotografe uma anotação em papel</small></span>
                ${m("chevron-right")}
              </button>`}
      </div>
      ${!e.images&&!e.off?d`<div class="imp-error soft">${m("sparkles")}<span>${e.reason||"Para ler fotos, o Home Assistant precisa de uma integra\xE7\xE3o de IA com tarefa de IA que entenda imagens."}
            <button class="text-btn inline" @click=${()=>this._openAiSettings()}>${m("sparkles")}Ver IA</button></span></div>`:g}
      ${r}
    `}async _openBackups(){this._openSheet("backups",{}),await this._loadBackups(),this._sheet==="backups"&&this.requestUpdate()}_renderBackups(){let t=this._backups,e=a=>a>1048576?`${(a/1048576).toFixed(1).replace(".",",")} MB`:`${Math.max(1,Math.round(a/1024))} KB`;return d`
      ${this._sheetHead("Backups")}
      ${t?t.available===!1?d`<div class="imp-error">${m("circle-alert")}<span>O app não consegue gravar na pasta do Home Assistant onde ficam os backups. Confira se há espaço livre e reinicie o MemorIA em Configurações › Aplicativos do Home Assistant.</span></div>`:!t.backups||!t.backups.length?d`<p class="sheet-note top">Nenhum backup.</p>`:d`<div class="data-list">
                ${t.backups.slice(0,10).map(a=>d`<div class="data-item"><div><b>${this._dateTime(a.date)}</b><span title=${a.name}>${e(a.size)} · ${a.name}</span></div>
                    <button class="btn outline sm" @click=${()=>this._confirmRestoreBackup(a)}>${m("archive-restore")}Restaurar</button></div>`)}
              </div>`:d`<div class="imp-loading"><span class="spin">${m("loader-circle")}</span><span>Carregando…</span></div>`}
    `}_renderVersions(){let t=this._form,e={"antes-de-importar":"antes de importar","antes-de-restaurar":"antes de restaurar","antes-de-apagar":"antes de apagar tudo"};return d`
      ${this._sheetHead("Vers\xF5es anteriores")}
      ${t.error?d`<div class="imp-error">${m("circle-alert")}<span>${t.error}</span></div>`:t.list==null?d`<div class="imp-loading"><span class="spin">${m("loader-circle")}</span><span>Carregando…</span></div>`:t.list.length?d`<div class="data-list">
                ${t.list.map(a=>d`<div class="data-item"><div><b>${this._dateTime(a.when)}</b><span>${rt(a.blocks,"bloco","blocos")} · ${rt(a.pages,"folha","folhas")} · ${e[a.reason]||"autom\xE1tica"}</span></div>
                    <button class="btn outline sm" @click=${()=>this._confirmRestoreVersion(a)}>${m("archive-restore")}Restaurar</button></div>`)}
              </div>`:d`<p class="sheet-note top">Nenhuma versão anterior. A primeira aparece depois que você mudar alguma coisa.</p>`}
    `}_renderConfirm(){let t=this._form,e=t.icon||Td(t.label);return d`
      <div class="sheet-head"><h3 class="display">${m(e,"sh-ic")}${t.title}</h3></div>
      <p class="confirm-text">${t.text}</p>
      <div class="sheet-actions">
        <button class="btn outline" @click=${()=>this._sheetBack()}>${m("x")}Cancelar</button>
        <button class="btn ${t.danger||/^Apagar/.test(t.label)?"danger":"primary"}" @click=${()=>t.run()}>${m(e)}${t.label}</button>
      </div>
    `}_renderCamera(){let t=this._cam;if(!t)return g;let e=t.shots.length;return d`
      <div class="cam" role="dialog" aria-label="Digitalizar com IA">
        <video playsinline muted autoplay></video>
        ${t.flash?d`<div class="cam-flash" .key=${t.flash}></div>`:g}
        <div class="cam-top">
          <button class="cam-btn" aria-label="Fechar" @click=${()=>this._closeCamera()}>${m("x")}</button>
          <span class="cam-title">${t.chat?"Tirar foto":"Digitalizar com IA"}</span>
          ${t.torchOk?d`<button class="cam-btn ${t.torch?"on":""}" aria-label="Lanterna" @click=${()=>this._toggleTorch()}>${m("zap")}</button>`:d`<span class="cam-btn ghost"></span>`}
        </div>
        ${t.status==="error"?d`<div class="cam-msg">
              ${m("camera")}
              <p>${t.error}</p>
              <button class="btn primary" @click=${()=>this._cameraFallback()}>${m("images")}Escolher foto</button>
            </div>`:d`<div class="cam-frame"><i></i><i></i><i></i><i></i></div>
              <p class="cam-hint">${t.status==="starting"?"Abrindo a c\xE2mera\u2026":e?`${rt(e,"p\xE1gina","p\xE1ginas")}. Fotografe outra ou toque em Pronto.`:"Enquadre a anota\xE7\xE3o e toque no bot\xE3o"}</p>`}
        <div class="cam-bottom">
          <div class="cam-shots">${t.shots.slice(-3).map(a=>d`<img src=${a.url} alt="" width="44" height="44" decoding="async" />`)}${e>3?d`<span>+${e-3}</span>`:g}</div>
          <button class="cam-shutter" aria-label="Fotografar" ?disabled=${t.status!=="live"||e>=6} @click=${()=>this._shoot()}><span></span></button>
          <button class="cam-done" ?disabled=${!e} @click=${()=>this._useShots()}>${m("check")}Pronto${e?` (${e})`:""}</button>
        </div>
      </div>
    `}_renderToast(){if(!this._toast)return g;let t=this._toast;return d`<div class="toast ${this._sheet?"has-sheet":""}" role="status">
      <span>${t.text}</span>
      ${t.action?d`<button @click=${()=>{this._toast=null,t.action.run()}}>${m(t.action.icon||(t.action.label==="Desfazer"?"rotate-ccw":"chevron-right"))}${t.action.label}</button>`:g}
    </div>`}};customElements.get("memoria-app")||customElements.define("memoria-app",zs);Ls();var ll=En(location.search);ll&&qn(window);var Id=document.getElementById("app"),vo=document.createElement("memoria-app");vo.janela=ll;vo.env=zn();vo.api=new fo;Id.replaceChildren(vo);})();
