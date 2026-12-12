/* MemorIA · Lit (BSD-3), Lucide icons (ISC), Barlow, Barlow Condensed & Caveat (OFL) */
window.litDisableBundleWarning=true;
(()=>{(()=>{if(typeof window>"u"||window.__selectSheet)return;let i=window.__selectSheet={theme:null,icon:null,isOpen:()=>!!t},t=null,e=8,a=0,o=null,r=`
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
@media (forced-colors:active){.ss-sheet{border:1px solid CanvasText}.ss-opt.on,.ss-opt:focus-visible{outline:2px solid Highlight}}
`,s='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>',n='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',l='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg>',c='<svg class="ss-lupa" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',p=S=>String(S||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/\s+/g," ").trim(),h=()=>{if(document.getElementById("ss-css"))return;let S=document.createElement("style");S.id="ss-css",S.textContent=r,(document.head||document.documentElement).appendChild(S)};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",h):h();let u=S=>S.parentNode&&S.parentNode.host&&S.parentNode.nodeType===11?S.parentNode.host:S.parentNode||(S.host?S.host:null),w=S=>{let _=/rgba?\(([^)]+)\)/.exec(S||"");if(!_)return null;let y=_[1].split(/[ ,/]+/).filter(Boolean).map(Number);return{r:y[0],g:y[1],b:y[2],a:y.length>3?y[3]:1}},f=({r:S,g:_,b:y})=>(.2126*S+.7152*_+.0722*y)/255,g=(S,_)=>{let y=w(S)||(/^#([0-9a-f]{6})$/i.test(S)?{r:parseInt(S.slice(1,3),16),g:parseInt(S.slice(3,5),16),b:parseInt(S.slice(5,7),16)}:{r:100,g:160,b:240});return`rgba(${y.r},${y.g},${y.b},${_})`};function $(S){let _=getComputedStyle(S),y=L=>{for(let H of L){let O=_.getPropertyValue(H).trim();if(O)return O}return""},q=null;for(let L=S;L&&L.nodeType===1;L=u(L)){let H=w(getComputedStyle(L).backgroundColor);if(H&&H.a>.5){q=f(H)<.45;break}}q===null&&(q=!!(window.matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches));let A=i.theme&&i.theme()||{};q=A.dark??q;let x=A.accent||y(["--rv-accent","--a","--accent","--cor"])||"#64b5f6",k=A.bg||y(["--rv-surface","--surface","--card"]),F=A.fg||y(["--rv-text","--text","--fg","--ink"]),z=A.muted||y(["--rv-muted","--muted","--mut"]);return{"--ss-bg":k||(q?"#1b2229":"#ffffff"),"--ss-fg":F||(q?"#e8edf3":"#141a22"),"--ss-mut":z||(q?"#9aa6b4":"#5b6573"),"--ss-line2":q?"rgba(255,255,255,.18)":"rgba(0,0,0,.14)","--ss-a":x,"--ss-soft":g(x,q?.22:.16),"--ss-soft2":q?"rgba(255,255,255,.06)":"rgba(0,0,0,.05)","--ss-scrim":y(["--rv-scrim","--scrim"])||"rgba(0,0,0,.45)","--ss-font":_.fontFamily||"system-ui, sans-serif"}}function T(S){let _=S.getAttribute("aria-label");if(_)return _;let y=S.getRootNode(),q=S.getAttribute("aria-labelledby");if(q&&y.getElementById){let x=q.split(/\s+/).map(k=>(y.getElementById(k)||{}).textContent||"").join(" ").trim();if(x)return x}if(S.id&&y.querySelector){let x=y.querySelector(`label[for="${CSS.escape(S.id)}"]`);if(x)return x.textContent.trim()}let A=S.closest("label, .field");if(A){let x=A.querySelector(".flabel, .label, legend, b, span");if(x&&!x.contains(S))return x.textContent.trim()}return""}function C(S){try{let x=i.icon&&i.icon(S);if(x)return x}catch{}let _=S.getRootNode(),y=[],q=S.getAttribute("aria-labelledby");q&&_.getElementById&&q.split(/\s+/).forEach(x=>y.push(_.getElementById(x))),S.id&&_.querySelector&&y.push(_.querySelector(`label[for="${CSS.escape(S.id)}"]`));let A=S.closest("label, .field, .campo");A&&y.push(A.querySelector("label, .lbl, .flabel, .label, legend, b, span"));for(let x of y){let k=x&&!x.contains(S)&&x.querySelector("svg");if(k)return k.outerHTML}return l}function M(S){let _=S.closest?S.closest("dialog"):null;if(!_||!_.open)return!1;try{return _.matches(":modal")}catch{return!0}}function K(S){if(t||!S||S.disabled||S.multiple)return;let _=M(S),y=document.createElement(_?"dialog":"div");y.className="ss-wrap";for(let[D,R]of Object.entries($(S)))y.style.setProperty(D,R);let q=T(S),A=document.createElement("div");A.className="ss-sheet",A.setAttribute("role","dialog"),A.setAttribute("aria-modal","true"),q&&A.setAttribute("aria-label",q),A.innerHTML=`<div class="ss-grab"></div><div class="ss-head"><span class="ss-ic" aria-hidden="true">${C(S)}</span><b></b><button type="button" class="ss-x" tabindex="-1" aria-label="Fechar">${s}</button></div><div class="ss-list" role="listbox"></div>`,A.querySelector(".ss-head b").textContent=q;let x=A.querySelector(".ss-list"),k=null,F="",z=D=>{let R=document.createElement("button");R.type="button",R.className=`ss-opt${D.selected?" on":""}`,R.setAttribute("role","option"),R.setAttribute("aria-selected",D.selected?"true":"false"),R.disabled=D.disabled,R.innerHTML=`<span></span>${n}`,R.firstChild.textContent=D.label||D.textContent,R.dataset.ssTexto=p(`${R.firstChild.textContent} ${F}`),R.addEventListener("click",()=>j(D.value)),D.selected&&(k=R),x.appendChild(R)};for(let D of S.children)if(D.tagName==="OPTGROUP"){let R=document.createElement("div");R.className="ss-group",R.textContent=D.label,x.appendChild(R),F=D.label||"";for(let J of D.children)J.tagName==="OPTION"&&!J.hidden&&z(J);F=""}else D.tagName==="OPTION"&&!D.hidden&&z(D);let L=[...x.querySelectorAll(".ss-opt")],H=null;if(L.length>=e){let D=document.createElement("div");D.className="ss-busca";let R=(q?`Procurar em ${q}`:"Procurar").replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;");D.innerHTML=`${c}<input type="search" placeholder="Procurar" aria-label="${R}" autocomplete="off" spellcheck="false" enterkeyhint="search"><button type="button" class="ss-limpa" tabindex="-1" aria-label="Limpar a busca" hidden>${s}</button>`,H=D.querySelector("input");let J=D.querySelector(".ss-limpa"),I=document.createElement("p");I.className="ss-nada",I.setAttribute("role","status"),I.textContent="Nada encontrado.",I.hidden=!0;let B=()=>{let U=p(H.value),nt=U?U.split(" "):[],dt=!1;for(let ut of L){let mt=nt.every(rt=>ut.dataset.ssTexto.includes(rt));ut.hidden=!mt,mt&&(dt=!0)}for(let ut of x.querySelectorAll(".ss-group")){let mt=ut.nextElementSibling,rt=!1;for(;mt&&!mt.classList.contains("ss-group");mt=mt.nextElementSibling)mt.hidden||(rt=!0);ut.hidden=!rt}I.hidden=dt,J.hidden=!H.value,x.scrollTop=0};H.addEventListener("input",B),H.addEventListener("keydown",U=>{if(U.key==="Enter"&&!U.isComposing&&U.keyCode!==229){U.preventDefault();let nt=L.find(dt=>!dt.hidden&&!dt.disabled);nt&&H.value.trim()&&nt.click()}}),J.addEventListener("mousedown",U=>U.preventDefault()),J.addEventListener("click",()=>{H.value="",B(),matchMedia("(hover: hover) and (pointer: fine)").matches&&H.focus({preventScroll:!0})}),A.insertBefore(D,x),D.after(I),x.setAttribute("aria-label",q||"Op\xE7\xF5es")}let O=document.createElement("div");if(O.className="ss-back",y.append(O,A),document.body.appendChild(y),t={sel:S,wrap:y,pending:null,closing:!1},_){y.setAttribute("closedby","any");try{y.showModal()}catch{}y.addEventListener("cancel",D=>{D.preventDefault(),V()})}O.addEventListener("click",()=>V()),A.querySelector(".ss-x").addEventListener("click",()=>V()),y.addEventListener("keydown",D=>{if(D.key==="Escape")D.preventDefault(),D.stopPropagation(),V();else if(D.key==="ArrowDown"||D.key==="ArrowUp"){let R=[...x.querySelectorAll(".ss-opt:not(:disabled):not([hidden])")],J=R.indexOf(document.activeElement);if(H&&D.key==="ArrowUp"&&J<=0&&document.activeElement!==H){D.preventDefault(),H.focus();return}let I=document.activeElement===H?D.key==="ArrowDown"?R[0]:null:R[Math.max(0,Math.min(R.length-1,J+(D.key==="ArrowDown"?1:-1)))];I&&(D.preventDefault(),I.focus())}else H&&document.activeElement!==H&&D.key.length===1&&D.key!==" "&&!D.ctrlKey&&!D.metaKey&&!D.altKey&&H.focus({preventScroll:!0})});try{history.pushState(history.state,"")}catch{}requestAnimationFrame(()=>{H&&(A.style.height=`${A.offsetHeight}px`),y.classList.add("in"),k?(k.scrollIntoView({block:"center"}),k.focus({preventScroll:!0})):A.querySelector(".ss-x").focus({preventScroll:!0})})}function V(S=null){if(!t||t.closing)return;t.closing=!0,t.pending=S;let _=t,y=()=>{if(t!==_)return;t=null,_.wrap.open&&_.wrap.close(),_.wrap.classList.remove("in"),_.wrap.classList.add("out"),setTimeout(()=>_.wrap.remove(),220);let q=_.sel;_.pending!==null&&q.value!==_.pending&&(q.value=_.pending,q.dispatchEvent(new Event("input",{bubbles:!0,composed:!0})),q.dispatchEvent(new Event("change",{bubbles:!0,composed:!0})));try{q.focus({preventScroll:!0})}catch{}};if(_.finish=y,_.byBack)return y();history.back(),setTimeout(y,400)}let j=S=>V(S);window.addEventListener("popstate",S=>{if(t){if(S.stopImmediatePropagation(),t.closing)return t.finish&&t.finish();t.byBack=!0,V()}});function W(S){let _=S.composedPath?S.composedPath():[S.target],y=_[0];if(y&&y.tagName==="SELECT")return y;if(typeof S.clientX!="number")return null;for(let q of _.slice(0,6)){if(!q||q.nodeType!==1||q===document.body||q===document.documentElement)break;for(let A of q.querySelectorAll("select")){if(A.disabled||A.multiple)continue;let x=A.getBoundingClientRect();if(x.width&&S.clientX>=x.left&&S.clientX<=x.right&&S.clientY>=x.top&&S.clientY<=x.bottom&&X(A,S.clientX,S.clientY))return A}}return null}function X(S,_,y){let q=S.style.getPropertyValue("pointer-events");S.style.setProperty("pointer-events","auto","important");let A=null;try{let x=S.getRootNode();A=(x.elementFromPoint?x:document).elementFromPoint(_,y)}catch{}return q?S.style.setProperty("pointer-events",q):S.style.removeProperty("pointer-events"),A===S}let ot=S=>{let _=S.composedPath?S.composedPath()[0]:S.target;return _&&_.tagName==="SELECT"&&!_.disabled&&!_.multiple?_:null};window.addEventListener("touchstart",S=>{let _=S.touches[0];o=_?{x:_.clientX,y:_.clientY}:null},{capture:!0,passive:!0}),window.addEventListener("touchend",S=>{let _=ot(S);if(!_||t)return;let y=S.changedTouches[0];o&&y&&Math.hypot(y.clientX-o.x,y.clientY-o.y)>10||(S.preventDefault(),a=Date.now(),K(_))},{capture:!0,passive:!1}),window.addEventListener("mousedown",S=>{ot(S)&&S.preventDefault()},!0),window.addEventListener("click",S=>{if(t)return;let _=W(S);_&&(S.preventDefault(),S.stopPropagation(),Date.now()-a>600&&K(_))},!0),window.addEventListener("keydown",S=>{let _=ot(S);!_||t||(S.key==="Enter"||S.key===" "||S.key==="F4"||S.altKey&&(S.key==="ArrowDown"||S.key==="ArrowUp"))&&(S.preventDefault(),K(_))},!0),i.open=K,i.close=()=>V()})();(function(){if(window.__haTema)return;var i={light:{bg:"#fafafa",card:"#ffffff"},dark:{bg:"#111111",card:"#1c1c1c"}},t={cores:{light:i.light,dark:i.dark},doHA:null,aplicar:s};window.__haTema=t;function e(){var u=[];try{window.parent&&window.parent!==window&&u.push(window.parent)}catch{}try{window.top&&window.top!==window&&u.indexOf(window.top)<0&&u.push(window.top)}catch{}for(var w=0;w<u.length;w++)try{var f=u[w].document,g=f&&f.querySelector("home-assistant");if(g)return{win:u[w],doc:f,el:g}}catch{}return null}function a(u){var w=document.createElement("canvas").getContext("2d");if(!w)return!1;w.fillStyle="#000",w.fillStyle=u;var f=/^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})/i.exec(w.fillStyle),g=f?[parseInt(f[1],16),parseInt(f[2],16),parseInt(f[3],16)]:(w.fillStyle.match(/\d+(\.\d+)?/g)||[0,0,0]).map(Number);return(.2126*g[0]+.7152*g[1]+.0722*g[2])/255<.5}function o(u,w){try{var f=document.createElement("canvas");f.width=f.height=1;var g=f.getContext("2d");if(!g)return u;g.fillStyle="#010203",g.fillStyle=u;var $=String(g.fillStyle);if($.charAt(0)==="#"||$==="#010203"||!/^rgba?\(/.test($))return u;g.fillStyle=w,g.fillRect(0,0,1,1),g.fillStyle=u,g.fillRect(0,0,1,1);var T=g.getImageData(0,0,1,1).data;return"#"+[T[0],T[1],T[2]].map(function(C){return(C<16?"0":"")+C.toString(16)}).join("")}catch{return u}}function r(){var u=e();if(!u)return null;try{var w=u.win.getComputedStyle(u.doc.documentElement),f=w.getPropertyValue("--primary-background-color").trim(),g=w.getPropertyValue("--ha-card-background").trim()||w.getPropertyValue("--card-background-color").trim();if(!f)return null;var $=u.el.hass&&u.el.hass.themes,T=$&&typeof $.darkMode=="boolean"?$.darkMode:a(f),C=i[T?"dark":"light"];return f=o(f,C.bg),{modo:T?"dark":"light",bg:f,card:g?o(g,f):C.card}}catch{return null}}function s(){var u=r(),w=document.documentElement.style;t.doHA=u?u.modo:null,["light","dark"].forEach(function(f){var g=u&&u.modo===f?{bg:u.bg,card:u.card}:i[f];t.cores[f]=g,w.getPropertyValue("--ha-bg-"+f)!==g.bg&&w.setProperty("--ha-bg-"+f,g.bg),w.getPropertyValue("--ha-card-"+f)!==g.card&&w.setProperty("--ha-card-"+f,g.card)}),p()}var n=null,l=0;function c(){l||(l=setTimeout(function(){l=0,s()},60))}function p(){var u=e();if(!(!u||n===u.doc.documentElement||typeof MutationObserver!="function"))try{new MutationObserver(c).observe(u.doc.documentElement,{attributes:!0,attributeFilter:["style","class"]}),n=u.doc.documentElement}catch{}}s();try{var h=window.matchMedia&&matchMedia("(prefers-color-scheme: dark)");h&&h.addEventListener&&h.addEventListener("change",c)}catch{}document.addEventListener("visibilitychange",function(){document.hidden||c()}),setTimeout(s,400),setTimeout(s,2e3)})();function wo(i=window){if(!i||i.__tecladoCalmo)return;i.__tecladoCalmo=!0;let t=i.matchMedia&&i.matchMedia("(hover: none) and (pointer: coarse)"),e=i.HTMLElement&&i.HTMLElement.prototype;if(t&&t.matches&&e&&e.focus){let s=null,n=0,l=null,c=0,p=g=>!g||!g.tagName||g.disabled||g.readOnly?!1:g.isContentEditable||g.tagName==="TEXTAREA"?!0:g.tagName==="INPUT"&&/^(text|search|email|number|tel|url|password|)$/.test((g.getAttribute("type")||"").toLowerCase()),h=g=>g.composedPath&&g.composedPath()[0]||g.target,u=()=>!!s||Date.now()-n<1e3,w=g=>{if(!l||Date.now()-c>1500)return!1;if(l===g||g.contains&&g.contains(l))return!0;let $=l.closest&&l.closest("label");return!!($&&($.contains(g)||$.htmlFor&&$.htmlFor===g.id))||!!(l.closest&&l.closest("[data-escrever]"))};i.addEventListener("pointerdown",g=>{l=h(g),c=Date.now()},!0),i.addEventListener("focusin",g=>{let $=h(g);if(!p($)){s=null;return}if(!u()&&!w($)){$.blur();return}s=$},!0),i.addEventListener("focusout",g=>{let $=h(g);p($)&&($===s&&(n=Date.now()),s=null)},!0);let f=e.focus;e.focus=function(){if(!(p(this)&&!u()&&!w(this)))return f.apply(this,arguments)}}let a=()=>{for(let s of[i.parent,i.top])try{if(!s||s===i)continue;let n=s.document&&s.document.scrollingElement;(s.scrollY||n&&n.scrollTop)&&s.scrollTo(0,0)}catch{}},o=0,r=()=>{a(),Date.now()<o&&i.setTimeout(r,60)};i.addEventListener("focusin",s=>{let n=s.composedPath&&s.composedPath()[0]||s.target;if(!n||!/^(INPUT|TEXTAREA)$/.test(n.tagName||""))return;let l=Date.now()>=o;o=Date.now()+900,l&&r()},!0),i.visualViewport&&i.visualViewport.addEventListener("resize",a)}function _o(i,t=window){if(!i)return"";if(t.matchMedia&&t.matchMedia("(hover: hover) and (pointer: fine)").matches)return i.focus({preventScroll:!0}),i.scrollIntoView({block:"center"}),"foco";let e=i.getBoundingClientRect();return e.top<0||e.bottom>(t.innerHeight||0)?(i.scrollIntoView({block:"center"}),"rolou"):""}(()=>{if(window.__textareas)return;let i=()=>`textareas:${(document.title||"app").split(/[·|-]/)[0].trim()}:`,t=h=>h.dataset.size||h.id||h.name||h.getAttribute("aria-label")||h.placeholder||"",e=h=>{try{return Number(localStorage.getItem(i()+h))||0}catch{return 0}},a=(h,u)=>{try{localStorage.setItem(i()+h,String(Math.round(u)))}catch{}},o=new WeakMap,r=typeof ResizeObserver=="function"?new ResizeObserver(h=>h.forEach(({target:u})=>{let w=parseFloat(u.style.height);!w||w===u.__tsSet||(clearTimeout(o.get(u)),o.set(u,setTimeout(()=>{let f=t(u),g=parseFloat(u.style.height);f&&g&&a(f,g),u.__tsSet=g},400)))})):null,s=h=>{if(!(h instanceof HTMLTextAreaElement)||h.dataset.size==="off"||h.__tsDone)return;h.__tsDone=!0,h.style.resize="vertical";let u=t(h),w=u&&e(u);w?(h.style.height=`${w}px`,h.__tsSet=w):typeof CSS<"u"&&typeof CSS.supports=="function"&&CSS.supports("field-sizing","content")&&(h.style.fieldSizing="content",h.style.maxBlockSize||(h.style.maxBlockSize="40vh")),r&&r.observe(h)},n=new WeakSet,l=h=>{!h||h.nodeType!==1||(h.tagName==="TEXTAREA"&&s(h),h.shadowRoot&&c(h.shadowRoot),h.querySelectorAll&&(h.querySelectorAll("textarea").forEach(s),h.querySelectorAll("*").forEach(u=>u.shadowRoot&&c(u.shadowRoot))))};function c(h){n.has(h)||(n.add(h),new MutationObserver(u=>u.forEach(w=>w.addedNodes.forEach(l))).observe(h,{childList:!0,subtree:!0}),h.querySelectorAll("textarea").forEach(s),h.querySelectorAll("*").forEach(u=>u.shadowRoot&&c(u.shadowRoot)))}window.__textareas={fit:s,keyOf:t};let p=()=>c(document.body||document.documentElement);document.body?p():document.addEventListener("DOMContentLoaded",p)})();var je=globalThis,Ta=je.ShadowRoot&&(je.ShadyCSS===void 0||je.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Pa=Symbol(),yo=new WeakMap,Be=class{constructor(t,e,a){if(this._$cssResult$=!0,a!==Pa)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.i,e=this.t;if(Ta&&t===void 0){let a=e!==void 0&&e.length===1;a&&(t=yo.get(e)),t===void 0&&((this.i=t=new CSSStyleSheet).replaceSync(this.cssText),a&&yo.set(e,t))}return t}toString(){return this.cssText}},wt=i=>new Be(typeof i=="string"?i:i+"",void 0,Pa),te=(i,...t)=>{let e=i.length===1?i[0]:t.reduce((a,o,r)=>a+(s=>{if(s._$cssResult$===!0)return s.cssText;if(typeof s=="number")return s;throw Error("Value passed to 'css' function must be a 'css' function result: "+s+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(o)+i[r+1],i[0]);return new Be(e,i,Pa)},er=(i,t)=>{if(Ta)i.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of t){let a=document.createElement("style"),o=je.litNonce;o!==void 0&&a.setAttribute("nonce",o),a.textContent=e.cssText,i.appendChild(a)}},ko=Ta?i=>i:i=>i instanceof CSSStyleSheet?(t=>{let e="";for(let a of t.cssRules)e+=a.cssText;return wt(e)})(i):i,{is:ar,defineProperty:or,getOwnPropertyDescriptor:ir,getOwnPropertyNames:sr,getOwnPropertySymbols:rr,getPrototypeOf:nr}=Object,Ge=globalThis,$o=Ge.trustedTypes,lr=$o?$o.emptyScript:"",cr=Ge.reactiveElementPolyfillSupport,ye=(i,t)=>i,Ca={toAttribute(i,t){switch(t){case Boolean:i=i?lr:null;break;case Object:case Array:i=i==null?i:JSON.stringify(i)}return i},fromAttribute(i,t){let e=i;switch(t){case Boolean:e=i!==null;break;case Number:e=i===null?null:Number(i);break;case Object:case Array:try{e=JSON.parse(i)}catch{e=null}}return e}},jo=(i,t)=>!ar(i,t),So={attribute:!0,type:String,converter:Ca,reflect:!1,useDefault:!1,hasChanged:jo};Symbol.metadata??=Symbol("metadata"),Ge.litPropertyMetadata??=new WeakMap;var Nt=class extends HTMLElement{static addInitializer(t){this.o(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this.u&&[...this.u.keys()]}static createProperty(t,e=So){if(e.state&&(e.attribute=!1),this.o(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){let a=Symbol(),o=this.getPropertyDescriptor(t,a,e);o!==void 0&&or(this.prototype,t,o)}}static getPropertyDescriptor(t,e,a){let{get:o,set:r}=ir(this.prototype,t)??{get(){return this[e]},set(s){this[e]=s}};return{get:o,set(s){let n=o?.call(this);r?.call(this,s),this.requestUpdate(t,n,a)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??So}static o(){if(this.hasOwnProperty(ye("elementProperties")))return;let t=nr(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(ye("finalized")))return;if(this.finalized=!0,this.o(),this.hasOwnProperty(ye("properties"))){let e=this.properties,a=[...sr(e),...rr(e)];for(let o of a)this.createProperty(o,e[o])}let t=this[Symbol.metadata];if(t!==null){let e=litPropertyMetadata.get(t);if(e!==void 0)for(let[a,o]of e)this.elementProperties.set(a,o)}this.u=new Map;for(let[e,a]of this.elementProperties){let o=this.p(e,a);o!==void 0&&this.u.set(o,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let e=[];if(Array.isArray(t)){let a=new Set(t.flat(1/0).reverse());for(let o of a)e.unshift(ko(o))}else t!==void 0&&e.push(ko(t));return e}static p(t,e){let a=e.attribute;return a===!1?void 0:typeof a=="string"?a:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this.v=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this.m=null,this._()}_(){this.S=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this.$(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this.P??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this.P?.delete(t)}$(){let t=new Map,e=this.constructor.elementProperties;for(let a of e.keys())this.hasOwnProperty(a)&&(t.set(a,this[a]),delete this[a]);t.size>0&&(this.v=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return er(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this.P?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this.P?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,a){this._$AK(t,a)}C(t,e){let a=this.constructor.elementProperties.get(t),o=this.constructor.p(t,a);if(o!==void 0&&a.reflect===!0){let r=(a.converter?.toAttribute!==void 0?a.converter:Ca).toAttribute(e,a.type);this.m=t,r==null?this.removeAttribute(o):this.setAttribute(o,r),this.m=null}}_$AK(t,e){let a=this.constructor,o=a.u.get(t);if(o!==void 0&&this.m!==o){let r=a.getPropertyOptions(o),s=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:Ca;this.m=o;let n=s.fromAttribute(e,r.type);this[o]=n??this.T?.get(o)??n,this.m=null}}requestUpdate(t,e,a,o=!1,r){if(t!==void 0){let s=this.constructor;if(o===!1&&(r=this[t]),a??=s.getPropertyOptions(t),!((a.hasChanged??jo)(r,e)||a.useDefault&&a.reflect&&r===this.T?.get(t)&&!this.hasAttribute(s.p(t,a))))return;this.M(t,e,a)}this.isUpdatePending===!1&&(this.S=this.k())}M(t,e,{useDefault:a,reflect:o,wrapped:r},s){a&&!(this.T??=new Map).has(t)&&(this.T.set(t,s??e??this[t]),r!==!0||s!==void 0)||(this._$AL.has(t)||(this.hasUpdated||a||(e=void 0),this._$AL.set(t,e)),o===!0&&this.m!==t&&(this.A??=new Set).add(t))}async k(){this.isUpdatePending=!0;try{await this.S}catch(e){Promise.reject(e)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this.v){for(let[o,r]of this.v)this[o]=r;this.v=void 0}let a=this.constructor.elementProperties;if(a.size>0)for(let[o,r]of a){let{wrapped:s}=r,n=this[o];s!==!0||this._$AL.has(o)||n===void 0||this.M(o,void 0,r,n)}}let t=!1,e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this.P?.forEach(a=>a.hostUpdate?.()),this.update(e)):this.U()}catch(a){throw t=!1,this.U(),a}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this.P?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}U(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this.S}shouldUpdate(t){return!0}update(t){this.A&&=this.A.forEach(e=>this.C(e,this[e])),this.U()}updated(t){}firstUpdated(t){}};Nt.elementStyles=[],Nt.shadowRootOptions={mode:"open"},Nt[ye("elementProperties")]=new Map,Nt[ye("finalized")]=new Map,cr?.({ReactiveElement:Nt}),(Ge.reactiveElementVersions??=[]).push("2.1.2");var Oa=globalThis,Ao=i=>i,He=Oa.trustedTypes,Mo=He?He.createPolicy("lit-html",{createHTML:i=>i}):void 0,za="$lit$",Ot=`lit$${Math.random().toFixed(9).slice(2)}$`,Ra="?"+Ot,dr=`<${Ra}>`,Zt=document,$e=()=>Zt.createComment(""),Se=i=>i===null||typeof i!="object"&&typeof i!="function",Fa=Array.isArray,Bo=i=>Fa(i)||typeof i?.[Symbol.iterator]=="function",Sa=`[ 	
\f\r]`,_e=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Co=/-->/g,Eo=/>/g,Kt=RegExp(`>|${Sa}(?:([^\\s"'>=/]+)(${Sa}*=${Sa}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),qo=/'/g,To=/"/g,Ho=/^(?:script|style|textarea|title)$/i,Ia=i=>(t,...e)=>({_$litType$:i,strings:t,values:e}),d=Ia(1),Da=Ia(2),Ln=Ia(3),st=Symbol.for("lit-noChange"),v=Symbol.for("lit-nothing"),Po=new WeakMap,Xt=Zt.createTreeWalker(Zt,129);function Vo(i,t){if(!Fa(i)||!i.hasOwnProperty("raw"))throw Error("invalid template strings array");return Mo!==void 0?Mo.createHTML(t):t}var Uo=(i,t)=>{let e=i.length-1,a=[],o,r=t===2?"<svg>":t===3?"<math>":"",s=_e;for(let n=0;n<e;n++){let l=i[n],c,p,h=-1,u=0;for(;u<l.length&&(s.lastIndex=u,p=s.exec(l),p!==null);)u=s.lastIndex,s===_e?p[1]==="!--"?s=Co:p[1]!==void 0?s=Eo:p[2]!==void 0?(Ho.test(p[2])&&(o=RegExp("</"+p[2],"g")),s=Kt):p[3]!==void 0&&(s=Kt):s===Kt?p[0]===">"?(s=o??_e,h=-1):p[1]===void 0?h=-2:(h=s.lastIndex-p[2].length,c=p[1],s=p[3]===void 0?Kt:p[3]==='"'?To:qo):s===To||s===qo?s=Kt:s===Co||s===Eo?s=_e:(s=Kt,o=void 0);let w=s===Kt&&i[n+1].startsWith("/>")?" ":"";r+=s===_e?l+dr:h>=0?(a.push(c),l.slice(0,h)+za+l.slice(h)+Ot+w):l+Ot+(h===-2?n:w)}return[Vo(i,r+(i[e]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),a]},Ae=class i{constructor({strings:t,_$litType$:e},a){let o;this.parts=[];let r=0,s=0,n=t.length-1,l=this.parts,[c,p]=Uo(t,e);if(this.el=i.createElement(c,a),Xt.currentNode=this.el.content,e===2||e===3){let h=this.el.content.firstChild;h.replaceWith(...h.childNodes)}for(;(o=Xt.nextNode())!==null&&l.length<n;){if(o.nodeType===1){if(o.hasAttributes())for(let h of o.getAttributeNames())if(h.endsWith(za)){let u=p[s++],w=o.getAttribute(h).split(Ot),f=/([.?@])?(.*)/.exec(u);l.push({type:1,index:r,name:f[2],strings:w,ctor:f[1]==="."?Ue:f[1]==="?"?We:f[1]==="@"?Ye:Gt}),o.removeAttribute(h)}else h.startsWith(Ot)&&(l.push({type:6,index:r}),o.removeAttribute(h));if(Ho.test(o.tagName)){let h=o.textContent.split(Ot),u=h.length-1;if(u>0){o.textContent=He?He.emptyScript:"";for(let w=0;w<u;w++)o.append(h[w],$e()),Xt.nextNode(),l.push({type:2,index:++r});o.append(h[u],$e())}}}else if(o.nodeType===8)if(o.data===Ra)l.push({type:2,index:r});else{let h=-1;for(;(h=o.data.indexOf(Ot,h+1))!==-1;)l.push({type:7,index:r}),h+=Ot.length-1}r++}}static createElement(t,e){let a=Zt.createElement("template");return a.innerHTML=t,a}};function Qt(i,t,e=i,a){if(t===st)return t;let o=a!==void 0?e.N?.[a]:e.O,r=Se(t)?void 0:t._$litDirective$;return o?.constructor!==r&&(o?._$AO?.(!1),r===void 0?o=void 0:(o=new r(i),o._$AT(i,e,a)),a!==void 0?(e.N??=[])[a]=o:e.O=o),o!==void 0&&(t=Qt(i,o._$AS(i,t.values),o,a)),t}var Ve=class{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}R(t){let{el:{content:e},parts:a}=this._$AD,o=(t?.creationScope??Zt).importNode(e,!0);Xt.currentNode=o;let r=Xt.nextNode(),s=0,n=0,l=a[0];for(;l!==void 0;){if(s===l.index){let c;l.type===2?c=new ta(r,r.nextSibling,this,t):l.type===1?c=new l.ctor(r,l.name,l.strings,this,t):l.type===6&&(c=new Je(r,this,t)),this._$AV.push(c),l=a[++n]}s!==l?.index&&(r=Xt.nextNode(),s++)}return Xt.currentNode=Zt,o}V(t){let e=0;for(let a of this._$AV)a!==void 0&&(a.strings!==void 0?(a._$AI(t,a,e),e+=a.strings.length-2):a._$AI(t[e])),e++}},ta=class Wo{get _$AU(){return this._$AM?._$AU??this.D}constructor(t,e,a,o){this.type=2,this._$AH=v,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=a,this.options=o,this.D=o?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,e=this._$AM;return e!==void 0&&t?.nodeType===11&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=Qt(this,t,e),Se(t)?t===v||t==null||t===""?(this._$AH!==v&&this._$AR(),this._$AH=v):t!==this._$AH&&t!==st&&this.L(t):t._$litType$!==void 0?this.j(t):t.nodeType!==void 0?this.I(t):Bo(t)?this.H(t):this.L(t)}B(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}I(t){this._$AH!==t&&(this._$AR(),this._$AH=this.B(t))}L(t){this._$AH!==v&&Se(this._$AH)?this._$AA.nextSibling.data=t:this.I(Zt.createTextNode(t)),this._$AH=t}j(t){let{values:e,_$litType$:a}=t,o=typeof a=="number"?this._$AC(t):(a.el===void 0&&(a.el=Ae.createElement(Vo(a.h,a.h[0]),this.options)),a);if(this._$AH?._$AD===o)this._$AH.V(e);else{let r=new Ve(o,this),s=r.R(this.options);r.V(e),this.I(s),this._$AH=r}}_$AC(t){let e=Po.get(t.strings);return e===void 0&&Po.set(t.strings,e=new Ae(t)),e}H(t){Fa(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,a,o=0;for(let r of t)o===e.length?e.push(a=new Wo(this.B($e()),this.B($e()),this,this.options)):a=e[o],a._$AI(r),o++;o<e.length&&(this._$AR(a&&a._$AB.nextSibling,o),e.length=o)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){let a=Ao(t).nextSibling;Ao(t).remove(),t=a}}setConnected(t){this._$AM===void 0&&(this.D=t,this._$AP?.(t))}},Gt=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,a,o,r){this.type=1,this._$AH=v,this._$AN=void 0,this.element=t,this.name=e,this._$AM=o,this.options=r,a.length>2||a[0]!==""||a[1]!==""?(this._$AH=Array(a.length-1).fill(new String),this.strings=a):this._$AH=v}_$AI(t,e=this,a,o){let r=this.strings,s=!1;if(r===void 0)t=Qt(this,t,e,0),s=!Se(t)||t!==this._$AH&&t!==st,s&&(this._$AH=t);else{let n=t,l,c;for(t=r[0],l=0;l<r.length-1;l++)c=Qt(this,n[a+l],e,l),c===st&&(c=this._$AH[l]),s||=!Se(c)||c!==this._$AH[l],c===v?t=v:t!==v&&(t+=(c??"")+r[l+1]),this._$AH[l]=c}s&&!o&&this.W(t)}W(t){t===v?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},Ue=class extends Gt{constructor(){super(...arguments),this.type=3}W(t){this.element[this.name]=t===v?void 0:t}},We=class extends Gt{constructor(){super(...arguments),this.type=4}W(t){this.element.toggleAttribute(this.name,!!t&&t!==v)}},Ye=class extends Gt{constructor(t,e,a,o,r){super(t,e,a,o,r),this.type=5}_$AI(t,e=this){if((t=Qt(this,t,e,0)??v)===st)return;let a=this._$AH,o=t===v&&a!==v||t.capture!==a.capture||t.once!==a.once||t.passive!==a.passive,r=t!==v&&(a===v||o);o&&this.element.removeEventListener(this.name,this,a),r&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},Je=class{constructor(t,e,a){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=a}get _$AU(){return this._$AM._$AU}_$AI(t){Qt(this,t)}},pr={q:za,J:Ot,Z:Ra,F:1,G:Uo,K:Ve,X:Bo,Y:Qt,tt:ta,st:Gt,it:We,et:Ye,ht:Ue,ot:Je},hr=Oa.litHtmlPolyfillSupport;hr?.(Ae,ta),(Oa.litHtmlVersions??=[]).push("3.3.3");var Yo=(i,t,e)=>{let a=e?.renderBefore??t,o=a._$litPart$;if(o===void 0){let r=e?.renderBefore??null;a._$litPart$=o=new ta(t.insertBefore($e(),r),r,void 0,e??{})}return o._$AI(i),o},Na=globalThis;var jt=class extends Nt{constructor(){super(...arguments),this.renderOptions={host:this},this.rt=void 0}createRenderRoot(){let t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this.rt=Yo(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this.rt?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this.rt?.setConnected(!1)}render(){return st}};jt._$litElement$=!0,jt.finalized=!0,Na.litElementHydrateSupport?.({LitElement:jt});var ur=Na.litElementPolyfillSupport;ur?.({LitElement:jt});(Na.litElementVersions??=[]).push("4.2.2");var{tt:mr}=pr,Oo=i=>i,fr=i=>i===null||typeof i!="object"&&typeof i!="function";var zo=(i,t)=>t===void 0?i?._$litType$!==void 0:i?._$litType$===t,gr=i=>i?._$litType$?.h!=null;var Jo=i=>i.strings===void 0,Ro=()=>document.createComment(""),Lt=(i,t,e)=>{let a=i._$AA.parentNode,o=t===void 0?i._$AB:t._$AA;if(e===void 0){let r=a.insertBefore(Ro(),o),s=a.insertBefore(Ro(),o);e=new mr(r,s,i,i.options)}else{let r=e._$AB.nextSibling,s=e._$AM,n=s!==i;if(n){let l;e._$AQ?.(i),e._$AM=i,e._$AP!==void 0&&(l=i._$AU)!==s._$AU&&e._$AP(l)}if(r!==o||n){let l=e._$AA;for(;l!==r;){let c=Oo(l).nextSibling;Oo(a).insertBefore(l,o),l=c}}}return e},Dt=(i,t,e=i)=>(i._$AI(t,e),i),br={},Me=(i,t=br)=>i._$AH=t,Ea=i=>i._$AH,Aa=i=>{i._$AR(),i._$AA.remove()},Ko=i=>{i._$AR()};var gt=i=>(...t)=>({_$litDirective$:i,values:t}),kt=class{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,e,a){this.nt=t,this._$AM=e,this.ct=a}_$AS(t,e){return this.update(t,e)}update(t,e){return this.render(...e)}};var ke=(i,t)=>{let e=i._$AN;if(e===void 0)return!1;for(let a of e)a._$AO?.(t,!1),ke(a,t);return!0},Ke=i=>{let t,e;do{if((t=i._$AM)===void 0)break;e=t._$AN,e.delete(i),i=t}while(e?.size===0)},Xo=i=>{for(let t;t=i._$AM;i=t){let e=t._$AN;if(e===void 0)t._$AN=e=new Set;else if(e.has(i))break;e.add(i),wr(t)}};function vr(i){this._$AN!==void 0?(Ke(this),this._$AM=i,Xo(this)):this._$AM=i}function xr(i,t=!1,e=0){let a=this._$AH,o=this._$AN;if(o!==void 0&&o.size!==0)if(t)if(Array.isArray(a))for(let r=e;r<a.length;r++)ke(a[r],!1),Ke(a[r]);else a!=null&&(ke(a,!1),Ke(a));else ke(this,i)}var wr=i=>{i.type==2&&(i._$AP??=xr,i._$AQ??=vr)},Ce=class extends kt{constructor(){super(...arguments),this._$AN=void 0}_$AT(t,e,a){super._$AT(t,e,a),Xo(this),this.isConnected=t._$AU}_$AO(t,e=!0){t!==this.isConnected&&(this.isConnected=t,t?this.reconnected?.():this.disconnected?.()),e&&(ke(this,t),Ke(this))}setValue(t){if(Jo(this.nt))this.nt._$AI(t,this);else{let e=[...this.nt._$AH];e[this.ct]=t,this.nt._$AI(e,this,0)}}disconnected(){}reconnected(){}};var Xe=class{constructor(t){this.lt=t}disconnect(){this.lt=void 0}reconnect(t){this.lt=t}deref(){return this.lt}},Ze=class{constructor(){this.ut=void 0,this.dt=void 0}get(){return this.ut}pause(){this.ut??=new Promise(t=>this.dt=t)}resume(){this.dt?.(),this.ut=this.dt=void 0}};var Qe=class extends Ce{constructor(){super(...arguments),this.ft=new Xe(this),this.vt=new Ze}render(t,e){return st}update(t,[e,a]){if(this.isConnected||this.disconnected(),e===this.yt)return st;this.yt=e;let o=0,{ft:r,vt:s}=this;return(async(n,l)=>{for await(let c of n)if(await l(c)===!1)return})(e,async n=>{for(;s.get();)await s.get();let l=r.deref();if(l!==void 0){if(l.yt!==e)return!1;a!==void 0&&(n=a(n,o)),l.commitValue(n,o),o++}return!0}),st}commitValue(t,e){this.setValue(t)}disconnected(){this.ft.disconnect(),this.vt.pause()}reconnected(){this.ft.reconnect(this),this.vt.resume()}},jn=gt(Qe),Bn=gt(class extends Qe{constructor(i){if(super(i),i.type!==2)throw Error("asyncAppend can only be used in child expressions")}update(i,t){return this.rt=i,super.update(i,t)}commitValue(i,t){t===0&&Ko(this.rt);let e=Lt(this.rt);Dt(e,i)}}),Fo=i=>gr(i)?i._$litType$.h:i.strings,Hn=gt(class extends kt{constructor(i){super(i),this.bt=new WeakMap}render(i){return[i]}update(i,[t]){let e=zo(this.gt)?Fo(this.gt):null,a=zo(t)?Fo(t):null;if(e!==null&&(a===null||e!==a)){let o=Ea(i).pop(),r=this.bt.get(e);if(r===void 0){let s=document.createDocumentFragment();r=Yo(v,s),r.setConnected(!1),this.bt.set(e,r)}Me(r,[o]),Lt(r,void 0,o)}if(a!==null){if(e===null||e!==a){let o=this.bt.get(a);if(o!==void 0){let r=Ea(o).pop();Ko(i),Lt(i,void 0,r),Me(i,[r])}}this.gt=t}else this.gt=void 0;return this.render(t)}});var Vn=gt(class extends kt{constructor(i){if(super(i),i.type!==1||i.name!=="class"||i.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(i){return" "+Object.keys(i).filter(t=>i[t]).join(" ")+" "}update(i,[t]){if(this.wt===void 0){this.wt=new Set,i.strings!==void 0&&(this._t=new Set(i.strings.join(" ").split(/\s/).filter(a=>a!=="")));for(let a in t)t[a]&&!this._t?.has(a)&&this.wt.add(a);return this.render(t)}let e=i.element.classList;for(let a of this.wt)a in t||(e.remove(a),this.wt.delete(a));for(let a in t){let o=!!t[a];o===this.wt.has(a)||this._t?.has(a)||(o?(e.add(a),this.wt.add(a)):(e.remove(a),this.wt.delete(a)))}return st}}),_r={},Un=gt(class extends kt{constructor(){super(...arguments),this.St=_r}render(i,t){return t()}update(i,[t,e]){if(Array.isArray(t)){if(Array.isArray(this.St)&&this.St.length===t.length&&t.every((a,o)=>a===this.St[o]))return st}else if(this.St===t)return st;return this.St=Array.isArray(t)?Array.from(t):t,this.render(t,e)}});var Wn=gt(class extends kt{constructor(){super(...arguments),this.key=v}render(i,t){return this.key=i,t}update(i,[t,e]){return t!==this.key&&(Me(i),this.key=t),e}}),Zo=gt(class extends kt{constructor(i){if(super(i),i.type!==3&&i.type!==1&&i.type!==4)throw Error("The `live` directive is not allowed on child or event bindings");if(!Jo(i))throw Error("`live` bindings can only contain a single expression")}render(i){return i}update(i,[t]){if(t===st||t===v)return t;let e=i.element,a=i.name;if(i.type===3){if(t===e[a])return st}else if(i.type===4){if(!!t===e.hasAttribute(a))return st}else if(i.type===1&&e.getAttribute(a)===t+"")return st;return Me(i),t}});var Ma=new WeakMap,Yn=gt(class extends Ce{render(i){return v}update(i,[t]){let e=t!==this.lt;return e&&this.$t(void 0),(e||this.Tt!==this.xt)&&(this.lt=t,this.Et=i.options?.host,this.$t(this.xt=i.element)),v}$t(i){if(this.lt!==void 0)if(this.isConnected||(i=void 0),typeof this.lt=="function"){let t=this.Et??globalThis,e=Ma.get(t);e===void 0&&(e=new WeakMap,Ma.set(t,e)),e.get(this.lt)!==void 0&&this.lt.call(this.Et,void 0),e.set(this.lt,i),i!==void 0&&this.lt.call(this.Et,i)}else this.lt.value=i}get Tt(){return typeof this.lt=="function"?Ma.get(this.Et??globalThis)?.get(this.lt):this.lt?.value}disconnected(){this.Tt===this.xt&&this.$t(void 0)}reconnected(){this.$t(this.xt)}}),Io=(i,t,e)=>{let a=new Map;for(let o=t;o<=e;o++)a.set(i[o],o);return a},Bt=gt(class extends kt{constructor(i){if(super(i),i.type!==2)throw Error("repeat() can only be used in text expressions")}Ct(i,t,e){let a;e===void 0?e=t:t!==void 0&&(a=t);let o=[],r=[],s=0;for(let n of i)o[s]=a?a(n,s):s,r[s]=e(n,s),s++;return{values:r,keys:o}}render(i,t,e){return this.Ct(i,t,e).values}update(i,[t,e,a]){let o=Ea(i),{values:r,keys:s}=this.Ct(t,e,a);if(!Array.isArray(o))return this.Pt=s,r;let n=this.Pt??=[],l=[],c,p,h=0,u=o.length-1,w=0,f=r.length-1;for(;h<=u&&w<=f;)if(o[h]===null)h++;else if(o[u]===null)u--;else if(n[h]===s[w])l[w]=Dt(o[h],r[w]),h++,w++;else if(n[u]===s[f])l[f]=Dt(o[u],r[f]),u--,f--;else if(n[h]===s[f])l[f]=Dt(o[h],r[f]),Lt(i,l[f+1],o[h]),h++,f--;else if(n[u]===s[w])l[w]=Dt(o[u],r[w]),Lt(i,o[h],o[u]),u--,w++;else if(c===void 0&&(c=Io(s,w,f),p=Io(n,h,u)),c.has(n[h]))if(c.has(n[u])){let g=p.get(s[w]),$=g!==void 0?o[g]:null;if($===null){let T=Lt(i,o[h]);Dt(T,r[w]),l[w]=T}else l[w]=Dt($,r[w]),Lt(i,o[h],$),o[g]=null;w++}else Aa(o[u]),u--;else Aa(o[h]),h++;for(;w<=f;){let g=Lt(i,l[f+1]);Dt(g,r[w]),l[w++]=g}for(;h<=u;){let g=o[h++];g!==null&&Aa(g)}return this.Pt=s,Me(i,l),st}}),Qo="important",yr=" !"+Qo,Jn=gt(class extends kt{constructor(i){if(super(i),i.type!==1||i.name!=="style"||i.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(i){return Object.keys(i).reduce((t,e)=>{let a=i[e];return a==null?t:t+`${e=e.includes("-")?e:e.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${a};`},"")}update(i,[t]){let{style:e}=i.element;if(this.Mt===void 0)return this.Mt=new Set(Object.keys(t)),this.render(t);for(let a of this.Mt)t[a]==null&&(this.Mt.delete(a),a.includes("-")?e.removeProperty(a):e[a]=null);for(let a in t){let o=t[a];if(o!=null){this.Mt.add(a);let r=typeof o=="string"&&o.endsWith(yr);a.includes("-")||r?e.setProperty(a,r?o.slice(0,-11):o,r?Qo:""):e[a]=o}}return st}}),Kn=gt(class extends kt{constructor(i){if(super(i),i.type!==2)throw Error("templateContent can only be used in child bindings")}render(i){return this.At===i?st:(this.At=i,document.importNode(i.content,!0))}}),re=class extends kt{constructor(t){if(super(t),this.gt=v,t.type!==2)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(t){if(t===v||t==null)return this.kt=void 0,this.gt=t;if(t===st)return t;if(typeof t!="string")throw Error(this.constructor.directiveName+"() called with a non-string value");if(t===this.gt)return this.kt;this.gt=t;let e=[t];return e.raw=e,this.kt={_$litType$:this.constructor.resultType,strings:e,values:[]}}};re.directiveName="unsafeHTML",re.resultType=1;var Xn=gt(re);var Ee=class extends re{};Ee.directiveName="unsafeSVG",Ee.resultType=2;var $t=gt(Ee),Do=i=>!fr(i)&&typeof i.then=="function",No=1073741823;var qa=class extends Ce{constructor(){super(...arguments),this.Ot=No,this.Ut=[],this.ft=new Xe(this),this.vt=new Ze}render(...t){return t.find(e=>!Do(e))??st}update(t,e){let a=this.Ut,o=a.length;this.Ut=e;let r=this.ft,s=this.vt;this.isConnected||this.disconnected();for(let n=0;n<e.length&&!(n>this.Ot);n++){let l=e[n];if(!Do(l))return this.Ot=n,l;n<o&&l===a[n]||(this.Ot=No,o=0,Promise.resolve(l).then(async c=>{for(;s.get();)await s.get();let p=r.deref();if(p!==void 0){let h=p.Ut.indexOf(l);h>-1&&h<p.Ot&&(p.Ot=h,p.setValue(c))}}))}return st}disconnected(){this.ft.disconnect(),this.vt.pause()}reconnected(){this.ft.reconnect(this),this.vt.resume()}},Zn=gt(qa);var kr=Symbol.for(""),$r=i=>{if(i?.r===kr)return i?._$litStatic$};var Lo=new Map,Go=i=>(t,...e)=>{let a=e.length,o,r,s=[],n=[],l,c=0,p=!1;for(;c<a;){for(l=t[c];c<a&&(r=e[c],(o=$r(r))!==void 0);)l+=o+t[++c],p=!0;c!==a&&n.push(r),s.push(l),c++}if(c===a&&s.push(t[a]),p){let h=s.join("$$lit$$");(t=Lo.get(h))===void 0&&(s.raw=s,Lo.set(h,t=s)),e=n}return i(t,...e)},Qn=Go(d),Gn=Go(Da);window.litDisableBundleWarning||console.warn("Lit has been loaded from a bundle that combines all core features into a single file. To reduce transfer size and parsing cost, consider using the `lit` npm package directly in your project.");(function(){if(typeof window>"u"||window.tecladoComputador)return;let i='a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]',t={ArrowLeft:-1,ArrowUp:-1,ArrowRight:1,ArrowDown:1,Home:-1/0,End:1/0},e=".btn.primary, .btn.pri, .sair-salvar, [data-principal]",a="rgb(26, 127, 55)",o="form, section, .panel, .card, .sec, [role=dialog]",r='button[aria-label^="Conversar"], [data-conversar]',s="[data-caminho], [role=tab], .tabs > button, .tabbar > button, #nav button",n="nav, aside, .side, #side, #lado",l=/^\s*(?:(?:ver|mostrar) (?:mais|menos)\b|mais \d+\s*$)/i,c='[aria-label="Voltar"], [data-voltar]',p=A=>A.checked===!0||A.classList.contains("on")||A.getAttribute("aria-checked")==="true"||A.getAttribute("aria-pressed")==="true"||A.getAttribute("aria-selected")==="true";function h(A){if(!A.name)return null;let k=[...A.getRootNode().querySelectorAll('input[type="radio"]')].filter(z=>z.name===A.name&&z.form===A.form),F=A.parentElement;for(;F&&!k.every(z=>F.contains(z));)F=F.parentElement;return F}let u=()=>typeof matchMedia=="function"&&matchMedia("(hover: hover) and (pointer: fine)").matches;function w(){let A=document.activeElement;for(;A&&A.shadowRoot&&A.shadowRoot.activeElement;)A=A.shadowRoot.activeElement;return A}let f=A=>!!A&&A.getClientRects().length>0&&getComputedStyle(A).visibility!=="hidden";function g(A){return[...A.querySelectorAll(i)].filter(x=>x.tabIndex>=0&&!x.hasAttribute("data-sem-tab")&&!x.closest("[inert]")&&f(x))}function $(A,x){if(!A||!x)return null;let k=[...A.querySelectorAll(x)].filter(f);return k.length?k[k.length-1]:null}let T=(A,x)=>{for(let k=x;k;k=k.parentNode||k.host)if(k===A)return!0;return!1},C=()=>!!document.querySelector(".ss-wrap"),M=A=>!!A&&!!A.matches&&A.matches('textarea, [contenteditable]:not([contenteditable="false"]), input:not([type="checkbox"]):not([type="radio"]):not([type="button"]):not([type="submit"]):not([type="reset"]):not([type="range"]):not([type="color"]):not([type="file"])'),K=null,V=A=>{let x=K?K():null;for(let k of[document.documentElement,x&&x.host])k&&k.getAttribute("data-foco")!==A&&k.setAttribute("data-foco",A)};window.tecladoComputador=function(A){let x=Object.assign({raiz:()=>document,janelas:"",grupos:".chip-row, .seg, [role=radiogroup], [role=group]",adicionar:"",principal:e,resultados:"[data-resultados]",conversar:r,abas:s},A||{});K=x.raiz;let k=[],F=(b,E,P,N=!0)=>{!b||!b.addEventListener||(b.addEventListener(E,P,N),k.push(()=>b.removeEventListener(E,P,N)))},z=(b,E)=>{if(!E)return null;if(b&&typeof b.getElementById=="function")return b.getElementById(E)||document.getElementById?.(E)||null;let P=typeof CSS<"u"&&CSS.escape?CSS.escape(E):String(E).replace(/[^a-zA-Z0-9_-]/g,"\\$&");try{return b?.querySelector?.(`#${P}`)||document.getElementById?.(E)||null}catch{return document.getElementById?.(E)||null}};window.__teclasFoco||(window.__teclasFoco=!0,window.addEventListener("pointerdown",()=>V("ponteiro"),!0)),F(window,"keydown",b=>{(b.key==="Tab"||/^(Arrow|Page)|^(Home|End)$/.test(b.key)&&!M(w()))&&V("teclado")},!0);let L=b=>!!b&&!!b.matches&&b.matches('input[type="search"], input[data-busca], [data-busca] input'),H=b=>x.janelas&&b.closest&&b.closest(x.janelas)||x.raiz(),O=b=>{let E=H(b);return E&&[...E.querySelectorAll(x.resultados)].find(P=>b.compareDocumentPosition(P)&Node.DOCUMENT_POSITION_FOLLOWING&&I(P).length)||null},D=b=>{let E=H(b),P=E?[...E.querySelectorAll('input[type="search"], input[data-busca], [data-busca] input')].filter(N=>f(N)&&N.compareDocumentPosition(b)&Node.DOCUMENT_POSITION_FOLLOWING):[];return P.length?P[P.length-1]:null},R="li, [role=listitem], [role=option], tr, [data-resultado]",J=b=>[...b.querySelectorAll(i)].filter(E=>!!E.closest(R)&&T(b,E.closest(R))&&!E.matches("input, select, textarea")),I=b=>{let E=new Set;return J(b).filter(P=>{if(P.disabled||!f(P)||P.tabIndex<0&&!P.hasAttribute("data-res"))return!1;let N=P.closest(R);return E.has(N)?!1:(E.add(N),!0)})},B=()=>{let b=x.raiz();if(b){for(let E of b.querySelectorAll(x.resultados))for(let P of J(E))P.tabIndex>=0&&(P.tabIndex=-1,P.setAttribute("data-res",""));for(let E of b.querySelectorAll("button, a[href], [role=button]"))E.tabIndex<0||(l.test(E.textContent||"")||x.janelas&&E.matches(c)&&E.closest(x.janelas))&&(E.tabIndex=-1)}},U=b=>b.matches('input[type="radio"]')?b.closest(x.grupos)||h(b):b.matches("button, [role=radio]")?b.closest(x.grupos):null,nt=(b,E)=>E&&E.matches&&E.matches('input[type="radio"]')?[...b.querySelectorAll('input[type="radio"]')].filter(P=>!P.disabled&&P.name===E.name&&f(P)):[...b.querySelectorAll("button:not([disabled]), [role=radio], [role=tab]")].filter(P=>f(P)&&P.closest(x.grupos)===b),dt=b=>{let E=x.raiz();if(E)for(let P of E.querySelectorAll(x.grupos)){let N=[...P.querySelectorAll("button, [role=radio]")].filter(G=>G.closest(x.grupos)===P&&!G.disabled&&(G.tabIndex>=0||G.hasAttribute("data-rod")));if(N.length<2)continue;let tt=N.includes(b)?b:N.find(p)||N[0];for(let G of N)if(G===tt){if(!G.hasAttribute("data-rod"))continue;let it=G.getAttribute("data-rod");it?G.setAttribute("tabindex",it):G.removeAttribute("tabindex"),G.removeAttribute("data-rod")}else G.hasAttribute("data-rod")||(G.setAttribute("data-rod",G.getAttribute("tabindex")||""),G.tabIndex=-1)}},ut=()=>{if(!x.adicionar||typeof x.adicionar!="string")return null;let b=x.raiz(),E=b?[...b.querySelectorAll(x.adicionar)].filter(P=>!P.disabled):[];return E.find(f)||E[0]||null},mt=()=>{let b=x.raiz(),E=$(b,x.janelas);if(!E){let tt=w();if(E=tt&&tt.closest&&tt!==document.body?tt.closest(o):null,!E||!T(b,E))return null}let P=[...E.querySelectorAll(x.principal)].filter(tt=>!tt.disabled&&tt.getAttribute("aria-disabled")!=="true"&&!tt.closest("[inert]")&&f(tt)),N=P.filter(tt=>getComputedStyle(tt).backgroundColor===a);return N[N.length-1]||(E.matches(x.janelas||":not(*)")?P[P.length-1]:null)||null},rt='input[type="search"], input[data-busca], [data-busca] input',fe=b=>b?[...b.querySelectorAll(rt)].filter(E=>!E.disabled&&!E.closest("[inert]")&&f(E)):[],ie=()=>{let b=x.raiz(),E=fe($(b,x.janelas)||b);return E.find(P=>!P.closest(n))||E[0]||null},Ne=()=>{let b=x.raiz();return!b||$(b,x.janelas)?null:fe(b).find(E=>!E.closest(n))||null},ge=()=>{if(!x.conversar||typeof x.conversar!="string")return null;let b=x.raiz();return(b?[...b.querySelectorAll(x.conversar)].filter(P=>!P.disabled&&!P.closest("[inert]")):[]).find(f)||null},be=()=>{let b=x.raiz(),E=$(b,x.janelas),P=E||b,N=P?[...P.querySelectorAll(".dobrar-tudo")].filter(it=>!it.hidden&&!it.disabled&&!it.closest("[inert]")&&f(it)):[];if(!N.length)return null;let tt=w(),G=!E&&tt&&tt.closest&&tt!==document.body?tt.closest(o):null;return G&&N.find(it=>T(G,it))||N.find(it=>!it.closest(n))||N[0]},Yt=(b,E)=>{let P=(b.getAttribute("aria-label")||b.textContent||"").replace(/\s+/g," ").trim(),N=P?`${P} (${E})`:E;b.title!==N&&(b.title=N)};F(window,"pointerover",b=>{if(b.pointerType&&b.pointerType!=="mouse")return;let E=b.composedPath().find(N=>N instanceof Element&&N.matches("input")&&L(N));if(E)return E===ie()&&Yt(E,"F1");let P=b.composedPath().find(N=>N instanceof Element&&N.matches("button, a[href], [role=button]"));P&&(P===ut()?Yt(P,"F2"):P===mt()?Yt(P,"F4"):P===ge()?Yt(P,"F3"):P.matches(".dobrar-tudo")&&P===be()&&Yt(P,P.getAttribute("data-estado")==="fechar"?"F6 ou Ctrl+<":"F6 ou Ctrl+>"))},!0);let se=0;F(window,"click",b=>{if(!b.detail||!x.abas||!u())return;let E=b.composedPath().find(G=>G instanceof Element&&G.matches(x.abas));if(!E||E.matches(".fab, .tab-add, [data-sem-procurar], input, textarea, select")||typeof x.adicionar=="string"&&x.adicionar&&E.matches(x.adicionar)||x.janelas&&E.closest(x.janelas))return;let P=++se,N=0,tt=()=>{if(P!==se)return;let G=x.raiz(),it=w();if(it&&it!==document.body&&it!==E&&it!==(G&&G.host)&&it.isConnected&&!E.contains(it)&&!(it.closest&&it.closest(x.abas)))return;let Ct=Ne();if(Ct){w()!==Ct&&Ct.focus({preventScroll:!0});return}++N<10&&setTimeout(tt,60)};setTimeout(tt,0)},!0),F(window,"keydown",b=>{if(b.defaultPrevented||b.altKey||C())return;if(b.ctrlKey||b.metaKey){let Y=b.key===">"||b.code==="Period"?"abrir":b.key==="<"||b.code==="Comma"?"fechar":"";if(!Y||b.repeat)return;let at=be();if(!at||!window.dobrarTudo)return;b.preventDefault(),b.stopPropagation(),window.dobrarTudo.alternar(at,Y);return}let E=x.raiz(),P=$(E,x.janelas),N=w();if(b.key==="F6"){let Y=b.shiftKey||b.repeat?null:be();if(!Y)return;b.preventDefault(),b.stopPropagation(),Y.click();return}if(b.key==="F3"){if(b.shiftKey||b.repeat||P||!x.conversar)return;let Y=typeof x.conversar=="function"?null:ge();if(typeof x.conversar!="function"&&!Y)return;b.preventDefault(),b.stopPropagation(),Y?Y.click():x.conversar();return}if(b.key==="F1"){let Y=b.shiftKey||b.repeat?null:ie();if(!Y)return;b.preventDefault(),b.stopPropagation(),V("teclado"),Y.focus(),Y.select?.();return}if(b.key==="F2"||b.key==="F4"){if(b.shiftKey||b.repeat)return;if(b.key==="F2"){if(P||!x.adicionar)return;if(b.preventDefault(),typeof x.adicionar=="function")x.adicionar();else{let at=ut();at&&at.click()}return}let Y=mt();if(!Y)return;b.preventDefault(),b.stopPropagation(),N&&N!==Y&&N.matches&&N.matches("input, textarea, select, [contenteditable]")&&N.blur(),setTimeout(()=>{let at=mt()||Y;at.isConnected&&at.click()},0);return}let tt=(Y,at=!0,ft=N)=>{let we=new Set,yt=[];for(let ht of g(P)){let xt=U(ht);if(!xt){yt.push(ht);continue}if(we.has(xt))continue;we.add(xt);let qt=g(xt).filter($a=>U($a)===xt);yt.push(qt.find(p)||qt[0]||ht)}if(!yt.length)return null;let Jt=T(P,ft)?U(ft):null,Et=Jt?yt.findIndex(ht=>U(ht)===Jt):yt.indexOf(ft);return Et<0&&!T(P,ft)&&(Et=Y?0:-1),!at&&(Y?Et<=0:Et>=yt.length-1)?null:Y?yt[(Et<=0?yt.length:Et)-1]:yt[(Et+1)%yt.length]},G=N&&N.closest&&N.closest(R)?N.closest(x.resultados):null;if(b.key==="Tab"){if(B(),G){let at=D(G);if(b.shiftKey&&at){b.preventDefault(),at.focus();return}if(!P)return;let ft=tt(!1,!0,at||N);if(!ft)return;b.preventDefault(),ft.focus();return}if(!P){dt(N);return}let Y=tt(b.shiftKey);if(!Y)return;b.preventDefault(),Y.focus();return}if(!(b.key in t)||!N||!N.closest)return;if(b.key==="ArrowDown"&&L(N)){let Y=O(N),at=Y?I(Y):[];if(!at.length)return;B(),b.preventDefault(),b.stopPropagation(),V("teclado"),at[0].focus();return}if(G&&(b.key==="ArrowUp"||b.key==="ArrowDown"||b.key==="Home"||b.key==="End")){let Y=I(G),at=Y.findIndex(ft=>ft===N||ft.contains(N));if(at<0)return;if(b.preventDefault(),b.stopPropagation(),b.key==="Home")Y[0].focus();else if(b.key==="End")Y[Y.length-1].focus();else if(b.key==="ArrowDown")Y[Math.min(Y.length-1,at+1)].focus();else if(at>0)Y[at-1].focus();else{let ft=D(G);ft&&ft.focus()}return}if(N.matches('input:not([type="checkbox"]):not([type="radio"]), textarea, select, [contenteditable]'))return;let it=U(N)||N.closest(x.grupos);if(!it||P&&!T(P,it))return;let Ct=nt(it,N),vo=Ct.indexOf(N);if(vo<0||Ct.length<2)return;let xo=Y=>{Y.focus(),Y.matches('input[type="radio"]')&&!Y.checked&&Y.click()};if(b.key==="ArrowUp"||b.key==="ArrowDown"){let Y=b.key==="ArrowDown",at=N.getBoundingClientRect(),ft=at.top+at.height/2,we=at.left+at.width/2,yt=ht=>{let xt=ht.getBoundingClientRect();return[xt.left+xt.width/2,xt.top+xt.height/2]},Jt=Ct.filter(ht=>ht!==N).map(ht=>[ht,...yt(ht)]).filter(([,,ht])=>Y?ht>ft+at.height/2:ht<ft-at.height/2);if(Jt.length){let ht=Y?Math.min(...Jt.map(qt=>qt[2])):Math.max(...Jt.map(qt=>qt[2])),xt=Jt.filter(qt=>Math.abs(qt[2]-ht)<at.height/2);xt.sort((qt,$a)=>Math.abs(qt[1]-we)-Math.abs($a[1]-we)),b.preventDefault(),b.stopPropagation(),xo(xt[0][0]);return}if(!P)return;let Et=tt(!Y,!1);b.preventDefault(),b.stopPropagation(),Et&&Et.focus();return}b.preventDefault(),b.stopPropagation();let ka=t[b.key],tr=ka===-1/0?0:ka===1/0?Ct.length-1:Math.max(0,Math.min(Ct.length-1,vo+ka));xo(Ct[tr])},!0);let vt=(b,E,P=!0)=>{F(window,b,E,P);let N=x.raiz();N&&N!==document&&F(N,b,E,P)};vt("contentvisibilityautostatechange",b=>{let E=b.target;E&&E.setAttribute&&E.setAttribute("data-offscreen",b.skipped?"true":"false")},!0);let It=0,ve="",xe=b=>{if(x.realce===!1||!L(b.target))return;let E=b.target.value||"";clearTimeout(It),It=setTimeout(()=>{E!==ve&&(ve=E,q(x.raiz(),E))},150)};vt("input",xe,!0),vt("search",xe,!0),vt("click",b=>{if(b.defaultPrevented||typeof HTMLDialogElement<"u"&&"closedBy"in HTMLDialogElement.prototype)return;let E=b.target;if(!E||E.localName!=="dialog"||!E.open||E.getAttribute("closedby")!=="any")return;let P=E.getBoundingClientRect();if(!(P.top<=b.clientY&&b.clientY<=P.top+P.height&&P.left<=b.clientX&&b.clientX<=P.left+P.width)){let tt=typeof CustomEvent=="function"?new CustomEvent("cancel",{cancelable:!0}):null;(!tt||E.dispatchEvent?.(tt)!==!1)&&E.close?.()}},!1);let Le=j(x.raiz());return()=>{K===x.raiz&&(K=null);for(let b of k)b();k.length=0,clearTimeout(It),Le?.()}};function j(A){if(!(A&&A.host))return S(A);let x=null,k=null,F=()=>{let L=A.querySelector?.("main")||null;L!==x&&(k?.(),k=null,x=L,L&&(k=S(A)))},z=typeof MutationObserver=="function"?new MutationObserver(F):null;return z?.observe(A,{childList:!0,subtree:!0}),F(),()=>{z?.disconnect?.(),k?.()}}let W="M12 19V5M5 12l7-7 7 7",X="M12 5v14M19 12l-7 7-7-7",ot=160;function S(A){let x=!!(A&&A.host),k=x?A.querySelector?.("main"):null;if(x&&!k)return()=>{};let F=x?A:document.head,z=x?k:document.body;if(!z||!F||(x?A.querySelector?.("#mwg-rolagem-css"):document.getElementById?.("mwg-rolagem-css")))return()=>{};let L=document.createElement("style");L.id="mwg-rolagem-css";let H=b=>document.createElementNS?document.createElementNS("http://www.w3.org/2000/svg",b):document.createElement(b),O=(b,E)=>`.mwg-topo{position:fixed;right:16px;bottom:calc(78px + env(safe-area-inset-bottom,0px));z-index:25;width:44px;height:44px;border-radius:50%;border:1px solid color-mix(in srgb,currentColor 16%,${b});background:${b};color:${E};box-shadow:0 4px 16px rgba(0,0,0,.16);display:grid;place-items:center;cursor:pointer;visibility:hidden;opacity:0;pointer-events:none;translate:0 12px;transition:visibility .22s,opacity .22s ease,translate .22s ease}`,D=[".mwg-topo svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}","@media (min-width:900px){.mwg-topo{bottom:24px;right:24px}}","@media (prefers-reduced-motion:reduce){.mwg-topo{transition:none}}"],R=b=>[`${b}[data-rolagem-modo='fim'] .mwg-topo{left:calc(var(--mwg-fim-x,50%) - 22px);right:auto;bottom:var(--mwg-fim-y,24px)}`,`${b}[data-rolagem-modo='fim']:not([data-longe='1']) .mwg-topo{visibility:hidden;opacity:0;pointer-events:none;translate:0 12px}`,`${b}[data-rolagem-modo='fim'][data-longe='1'] .mwg-topo{visibility:visible;opacity:1;pointer-events:auto;translate:0 0}`];L.textContent=x?[".mwg-prog{position:sticky;left:0;top:0;width:100%;height:2.5px;margin-bottom:-2.5px;pointer-events:none;z-index:20;transform-origin:0 50%;transform:scaleX(0);background:var(--rv-accent,#1a7f37)}","@media (prefers-reduced-motion:no-preference){@supports (animation-timeline:scroll()){@keyframes mwg-grow{from{transform:scaleX(0)}to{transform:scaleX(1)}}.mwg-prog{animation:mwg-grow auto linear both;animation-timeline:scroll(nearest block)}}}",".mwg-sentinela{height:0;width:0;visibility:hidden;pointer-events:none}",O("var(--rv-surface,#fff)","var(--rv-text,#111)"),...D,".mwg-topo:focus-visible{outline:2px solid var(--rv-accent,#1a7f37);outline-offset:2px}","main[data-rolado='1'] .mwg-topo{visibility:visible;opacity:1;pointer-events:auto;translate:0 0}",...R("main"),".root:has(.sheet,.sair-caixa,dialog[open]) .mwg-topo{visibility:hidden!important;opacity:0!important;pointer-events:none!important}"].join(`
`):[".mwg-prog{position:fixed;left:0;top:0;width:100%;height:2.5px;pointer-events:none;z-index:28;transform-origin:0 50%;transform:scaleX(0);background:var(--a,var(--accent,var(--verde,#1a7f37)))}","@media (prefers-reduced-motion:no-preference){@supports (animation-timeline:scroll()){@keyframes mwg-grow{from{transform:scaleX(0)}to{transform:scaleX(1)}}.mwg-prog{animation:mwg-grow auto linear both;animation-timeline:scroll(root block)}}}","html{container-type:scroll-state}",".mwg-sentinela{position:absolute;top:0;left:0;width:0;height:0;visibility:hidden;pointer-events:none}",O("var(--surface,var(--card,#fff))","var(--ink,var(--text,#111))"),...D,".mwg-topo:focus-visible{outline:2px solid var(--a,var(--accent,#1a7f37));outline-offset:2px}","html[data-rolado='1'] .mwg-topo{visibility:visible;opacity:1;pointer-events:auto;translate:0 0}","@supports (container-type:scroll-state){@container scroll-state(scrollable:top){.mwg-topo{visibility:visible;opacity:1;pointer-events:auto;translate:0 0}}}",...R("html"),"body:has(dialog[open],.folha.on,.chat.on,.janela:not([hidden]),.jn-fundo:not([hidden]),.sair-fundo:not([hidden])) .mwg-topo{visibility:hidden!important;opacity:0!important;pointer-events:none!important}"].join(`
`),F.appendChild(L);let J=document.createElement("div");J.className="mwg-prog",J.setAttribute("aria-hidden","true");let I=document.createElement("div");I.className="mwg-sentinela",I.setAttribute("aria-hidden","true"),z.insertBefore(I,z.firstChild||null),z.insertBefore(J,I);let B=document.createElement("button");B.type="button",B.className="mwg-topo",B.setAttribute("aria-label","Ir para o come\xE7o"),B.setAttribute("title","Ir para o come\xE7o");let U=H("svg");U.setAttribute("viewBox","0 0 24 24"),U.setAttribute("aria-hidden","true");let nt=H("path");nt.setAttribute("d",W),U.appendChild(nt),B.appendChild(U);let dt=x?k:window,ut=x?k:document.documentElement,mt=x?k:document,rt=null,fe=()=>rt||mt.querySelector?.('h1, [role="heading"][aria-level="1"]')||(x?k:document.querySelector?.('main, [role="main"], #view'))||null,ie=b=>{b&&(b.hasAttribute?.("tabindex")||b.setAttribute("tabindex","-1"),b.focus?.({preventScroll:!0}))},Ne=b=>!!b&&(b.scrollHeight||0)>(b.clientHeight||0)+1&&/auto|scroll/.test(String(getComputedStyle(b).overflowY)),ge=()=>x?k:document.scrollingElement||document.documentElement,be=()=>{if(Ne(rt))return rt.scrollHeight-(rt.scrollTop||0)-rt.clientHeight;let b=ge(),E=x?b.scrollTop||0:window.scrollY||0;return(b.scrollHeight||0)-E-((x?b.clientHeight:window.innerHeight)||0)},Yt=()=>{z.isConnected!==!1&&!(B.parentNode&&I.parentNode&&J.parentNode)&&(z.insertBefore(B,z.firstChild||null),z.insertBefore(I,B),z.insertBefore(J,I),It?.observe?.(I));let b=mt.querySelector?.('[data-rolagem="fim"]'),E=b&&b.getClientRects().length?b:null;if(E!==rt){rt=E;let G=E?"Ir para o fim":"Ir para o come\xE7o";B.setAttribute("aria-label",G),B.setAttribute("title",G),nt.setAttribute("d",E?X:W),E?ut.setAttribute("data-rolagem-modo","fim"):ut.removeAttribute("data-rolagem-modo")}if(!rt)return ut.removeAttribute("data-longe");ut.setAttribute("data-longe",be()>ot?"1":"0");let P=rt.getBoundingClientRect(),N=mt.querySelector?.("[data-rolagem-pe]"),tt=N&&N.getClientRects().length?N.getBoundingClientRect():null;B.style.setProperty("--mwg-fim-x",Math.round(P.left+P.width/2)+"px"),B.style.setProperty("--mwg-fim-y",(tt?Math.max(0,Math.round((window.innerHeight||0)-tt.top))+12:24)+"px")},se=!1,vt=()=>{if(se)return;se=!0;let b=()=>{se=!1,Yt()};typeof requestAnimationFrame=="function"?requestAnimationFrame(b):b()};B.addEventListener("click",()=>{let E=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth";if(rt)return Ne(rt)?rt.scrollTo?.({top:rt.scrollHeight,behavior:E}):dt.scrollTo?.({top:ge().scrollHeight||0,behavior:E}),ie(rt);dt.scrollTo?.({top:0,behavior:E}),ie(fe())}),B.addEventListener("focusout",b=>{b.relatedTarget||ie(fe()||document.body)}),z.insertBefore(B,I.nextSibling||null);let It=null;(x||!(typeof CSS<"u"&&CSS.supports?.("container-type","scroll-state")))&&typeof IntersectionObserver=="function"&&(It=new IntersectionObserver(b=>{for(let E of b)ut?.setAttribute("data-rolado",E.isIntersecting?"0":"1")},x?{root:k}:void 0),It.observe(I));let ve=typeof MutationObserver=="function"?new MutationObserver(vt):null;ve?.observe(x?A:document.body,{childList:!0,subtree:!0});let xe=x?k:window;xe.addEventListener?.("scroll",vt,{passive:!0});let Le=x?A:document;return Le.addEventListener?.("scroll",vt,{passive:!0,capture:!0}),window.addEventListener?.("resize",vt),vt(),()=>{It?.disconnect?.(),ve?.disconnect?.(),xe.removeEventListener?.("scroll",vt,{passive:!0}),Le.removeEventListener?.("scroll",vt,{passive:!0,capture:!0}),window.removeEventListener?.("resize",vt),ut.removeAttribute?.("data-rolagem-modo"),ut.removeAttribute?.("data-longe");for(let b of[L,J,I,B])b.parentNode&&b.parentNode.removeChild(b)}}let _="script, style, input, textarea, .busca-rapida, .busca, .search-box, [data-busca-fora], nav, aside, .side, #side, .brand-head, .top-acts, #tabbar",y=A=>A.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();function q(A,x,k="busca-rapida"){if(typeof CSS>"u"||!CSS.highlights||typeof Highlight>"u"||typeof Range>"u")return 0;CSS.highlights.delete(k);let F=y(String(x||"")).replace(/\s+/g," ").trim();if(!F||!A||!document.createTreeWalker)return 0;let z=document.createTreeWalker(A,4),L=[];for(let H=z.nextNode();H;H=z.nextNode()){let O=H.nodeValue||"";if(O.length<F.length||!y(O).includes(F))continue;let D=H.parentElement;if(!D||D.closest(_))continue;let R=[],J=[];for(let U=0;U<O.length;U++){let nt=y(O[U]);for(let dt=0;dt<nt.length;dt++)R.push(nt[dt]),J.push(U)}let I=R.join(""),B=I.indexOf(F);for(;B!==-1;){let U=new Range;U.setStart(H,J[B]),U.setEnd(H,J[B+F.length-1]+1),L.push(U),B=I.indexOf(F,B+F.length)}}return L.length&&CSS.highlights.set(k,new Highlight(...L)),L.length}window.realcarBusca=q})();(function(){if(typeof window>"u"||window.abaNova)return;let i=/^\/(?:(?:app|hassio\/ingress)\/[^/]+|[a-z0-9]+_[a-z0-9_.-]+(?=\/|$))/,t=/^\/api\/hassio_ingress\//;function e(){let n=[];try{window.parent&&window.parent!==window&&n.push(window.parent)}catch{}try{window.top&&window.top!==window&&window.top!==window.parent&&n.push(window.top)}catch{}for(let l of n){let c;try{c=String(l.location.pathname)}catch{continue}if(t.test(c))return null;let p=i.exec(c);if(p)return l.location.origin+p[0]}return null}function a(n){let l=e();if(!l)return null;let c=String(n||"").trim();return!c||c==="/"?l:l+(c[0]==="/"?c:"/"+c)}function o(n){let l=n.composedPath?n.composedPath():[];for(let c of l)if(c&&c.nodeType===1&&c.hasAttribute("data-caminho"))return c;return null}function r(n){let l=a(n.getAttribute("data-caminho"));return l?(window.open(l,"_blank","noopener"),!0):!1}function s(n){n=n||document,!n.__abaNova&&(n.__abaNova=!0,n.addEventListener("mousedown",l=>{l.button===1&&o(l)&&e()&&l.preventDefault()},!0),n.addEventListener("auxclick",l=>{if(l.button!==1)return;let c=o(l);c&&r(c)&&(l.preventDefault(),l.stopPropagation())},!0),n.addEventListener("click",l=>{if(l.button!==0||!(l.ctrlKey||l.metaKey))return;let c=o(l);c&&r(c)&&(l.preventDefault(),l.stopImmediatePropagation())},!0))}window.abaNova={ligar:s,endereco:a}})();(function(){if(typeof window>"u"||window.dobrarTudo)return;let i=f=>`<svg class="dt-ic" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${f}</svg>`,t=i('<path d="m7 20 5-5 5 5"/><path d="m7 4 5 5 5-5"/>'),e=i('<path d="m7 15 5 5 5-5"/><path d="m7 9 5-5 5 5"/>'),a=f=>f.getClientRects().length>0,o=f=>f.getAttribute("aria-expanded")!=="false",r=f=>f.getRootNode();function s(f,g=r(f),$=null){let T=f.getAttribute("data-escopo"),C=T&&T[0]==="^"?$||f.closest(T.slice(1)):T&&g.querySelector&&g.querySelector(T)||g;return!C||!C.querySelectorAll?[]:[...C.querySelectorAll(f.getAttribute("data-cabecas")||"[aria-expanded]")].filter(M=>M!==f&&M.hasAttribute("aria-expanded")&&a(M))}function n(f){for(let g of l.get(f)||[])for(let $ of f.querySelectorAll(g.janela)){if($.hasAttribute("data-sem-dobrar"))continue;let T=$.querySelector(".dobrar-linha > .dobrar-tudo");if(T&&!T.parentElement.classList.contains("dt-janela"))continue;let C=g.cabeca?$.querySelector(g.cabeca):null;if(T){let V=T.parentElement;if(C?V.previousElementSibling===C:V.parentElement===$)continue;V.remove()}let M=document.createElement("div");M.className="dobrar-linha dt-janela";let K=document.createElement("button");K.type="button",K.className="dobrar-tudo",K.tabIndex=-1,K.hidden=!0,K.setAttribute("data-cabecas",g.cabecas),K.setAttribute("data-escopo","^"+g.janela),M.appendChild(K),C?C.after(M):$.prepend(M)}}let l=new WeakMap;function c(f){if(!(!f||!f.querySelectorAll)){n(f);for(let g of f.querySelectorAll(".dobrar-tudo")){let $=s(g,f),T=$.some(o),C=T?"Fechar tudo":"Abrir tudo",M=$.length<(Number(g.getAttribute("data-min"))||(g.hasAttribute("data-todas")?1:2));g.hidden!==M&&(g.hidden=M),g.getAttribute("tabindex")!=="-1"&&g.setAttribute("tabindex","-1"),g.getAttribute("data-estado")!==(T?"fechar":"abrir")&&(g.setAttribute("data-estado",T?"fechar":"abrir"),g.innerHTML=`${T?t:e}<span class="dt-l">${C}</span>`),g.title!==C&&(g.title=C)}}}async function p(f,g){let $=r(f),T=f.getAttribute("data-escopo")||"",C=T[0]==="^"?T.slice(1):"",M=C?[...$.querySelectorAll(C)].indexOf(f.closest(C)):-1,K=()=>C?f.isConnected?f.closest(C):$.querySelectorAll(C)[M]||null:null,V=g==="fechar"||g==="abrir"?g==="fechar":s(f,$).some(o),j=f.hasAttribute("data-todas");j&&await h($,!0);let W=new Set;for(let X=0;X<400;X++){let ot=K();if(C&&!ot)break;let S=s(f,$,ot).find(_=>o(_)===V&&!W.has(_));if(!S)break;W.add(S),S.click()}j&&await h($,!1),c($),setTimeout(()=>c($),80)}async function h(f,g){let $=new CustomEvent("dobrartudo-todas",{detail:{liga:g,espera:null}});f.dispatchEvent($),$.detail.espera&&await $.detail.espera}let u=new WeakSet;function w(f,g={}){if(!f)return;if(g.janelas&&l.set(f,[...l.get(f)||[],...g.janelas]),u.has(f))return c(f);u.add(f);let $=!1,T=()=>{$||($=!0,requestAnimationFrame(()=>{$=!1,c(f)}))};new MutationObserver(T).observe(f,{subtree:!0,childList:!0,attributes:!0,attributeFilter:["aria-expanded","hidden"]}),f.addEventListener("click",C=>{let M=C.target&&C.target.closest&&C.target.closest(".dobrar-tudo");M&&(C.preventDefault(),p(M))}),f.addEventListener("beforematch",C=>{let M=C.target&&C.target.closest&&C.target.closest(".fechada")?.querySelector('[aria-expanded="false"]');M&&M.click()}),T()}window.dobrarTudo={observar:w,rotular:c,alternar:p}})();(function(){"use strict";if(typeof window>"u"||window.semCorte)return;var i=".seg > button, .btn, .chip, .pick, .pk, .escolha",t=.8,e=.05,a=["sc-sem-ic","sc-quebra","sc-parte"],o="(min-width: 1000px)",r=8,s=`.sc-linha { grid-template-columns: repeat(var(--sc-n), minmax(0, 1fr)) !important; }
.sc-sem-ic > svg, .sc-sem-ic > .ic { display: none !important; }
.sc-quebra { white-space: normal !important; height: auto !important; text-overflow: clip !important; line-height: 1.15 !important; }
.sc-quebra * { white-space: normal !important; text-overflow: clip !important; }
.sc-parte, .sc-parte * { overflow-wrap: anywhere !important; word-break: break-word !important; }
`,n=new WeakMap,l=new WeakSet,c=new WeakMap;function p(_){return!!(_.textContent||"").trim()}function h(_){if(!_.getClientRects().length)return!1;if(_.scrollWidth>_.clientWidth+1||_.scrollHeight>_.clientHeight+2)return!0;for(var y=_.querySelectorAll("*"),q=0;q<y.length;q++){var A=y[q];if(!(A.closest("svg")||A.closest("[data-sc-fora]"))){var x=A.clientWidth;if(x&&A.scrollWidth>x+1)return!0}}return!1}function u(_,y){y.antes||(y.antes=["font-size","min-height"].map(function(q){return[q,_.style.getPropertyValue(q),_.style.getPropertyPriority(q)]}))}function w(_){var y=c.get(_);y&&(a.forEach(function(q){_.classList.contains(q)&&_.classList.remove(q)}),y.antes&&y.antes.forEach(function(q){q[1]?_.style.setProperty(q[0],q[1],q[2]):_.style.removeProperty(q[0])}),c.delete(_))}function f(_,y,q){var A=c.get(_);if(A||(A={n:0,k:1,letra:0,antes:null},c.set(_,A)),y>=1&&!_.classList.contains("sc-sem-ic")&&_.classList.add("sc-sem-ic"),y>=2&&!_.classList.contains("sc-quebra")){u(_,A);var x=_.offsetHeight;x&&_.style.setProperty("min-height",x+"px","important"),_.classList.add("sc-quebra")}y>=3&&A.k!==q&&(u(_,A),A.letra||(A.letra=parseFloat(getComputedStyle(_).fontSize)||0),A.letra&&_.style.setProperty("font-size",(A.letra*q).toFixed(2)+"px","important"),A.k=q),y>=4&&!_.classList.contains("sc-parte")&&_.classList.add("sc-parte"),y>A.n&&(A.n=y)}function g(_,y,q){_.forEach(function(A){f(A,y,q)})}function $(_){return _.some(h)}function T(){return typeof window.matchMedia=="function"&&window.matchMedia(o).matches}function C(_){_.classList.remove("sc-linha"),_.style.removeProperty("--sc-n")}function M(_){return Math.max.apply(null,_.map(function(y){return y.offsetHeight}))}function K(_,y){if(!T()||y.length<2||y.length>r||!_.classList||_.hasAttribute("data-sc-grade"))return!1;var q=Array.prototype.filter.call(_.children,function(x){return x.getClientRects().length});if(q.length!==y.length||q.some(function(x){return y.indexOf(x)<0}))return!1;var A=getComputedStyle(_).display;return A==="grid"||A==="inline-grid"}function V(_,y){var q=_.classList&&_.classList.contains("sc-linha");if(!K(_,y))return q&&C(_),!1;if(q)return _.style.setProperty("--sc-n",String(y.length)),$(y)?(C(_),!1):!0;var A={};if(y.forEach(function(k){A[Math.round(k.getBoundingClientRect().top)]=1}),Object.keys(A).length<2)return!1;var x=M(y);return _.style.setProperty("--sc-n",String(y.length)),_.classList.add("sc-linha"),!$(y)&&M(y)<=x+1?!0:(C(_),!1)}function j(_,y,q){for(g(_,y,q);y<4&&$(_);)y<3?y++:q-e>=t-1e-9?q=Math.round((q-e)*100)/100:y=4,y===3&&q===1&&(q=1-e),g(_,y,q)}function W(_){var y=n.get(_);return y||(y={botoes:i,pedido:!1,tudo:!0,mo:null,folha:null,tag:null,largura:-1},n.set(_,y)),y}function X(_,y){if(_.nodeType!==9&&"adoptedStyleSheets"in _&&typeof CSSStyleSheet=="function"){if(y.folha&&_.adoptedStyleSheets.indexOf(y.folha)>=0)return;try{var q=y.folha||new CSSStyleSheet;y.folha||q.replaceSync(s),y.folha=q,_.adoptedStyleSheets=_.adoptedStyleSheets.concat([q]);return}catch{y.folha=null}}var A=_.nodeType===9?_.head||_.documentElement:_;if(!(y.tag&&y.tag.parentNode===A)){var x=_.nodeType===9?_:_.ownerDocument||document;y.tag=x.createElement("style"),y.tag.setAttribute("data-semcorte",""),y.tag.textContent=s,A.appendChild(y.tag)}}function ot(_,y){y===void 0&&(y=!0);var q=W(_);X(_,q),y&&Array.prototype.forEach.call(_.querySelectorAll(".sc-linha"),C);var A=new Map;Array.prototype.forEach.call(_.querySelectorAll(q.botoes),function(k){if(k.closest("[data-sc-fora]")||!p(k))return w(k);y&&w(k);var F=k.parentNode;A.has(F)||A.set(F,[]),A.get(F).push(k)});var x=0;return A.forEach(function(k,F){var z=0,L=1;if(k.forEach(function(H){var O=c.get(H);O&&O.n>z&&(z=O.n),O&&O.k<L&&(L=O.k)}),!(!z&&V(F,k))){if(z)j(k,z,L);else if($(k))j(k,1,1);else return;x++}}),q.mo&&q.mo.takeRecords(),x}function S(_,y){if(!_||l.has(_))return;var q=W(_);y&&y.botoes&&(q.botoes=y.botoes),l.add(_);var A=window.requestAnimationFrame?function(z){window.requestAnimationFrame(z)}:function(z){setTimeout(z,16)};function x(z){z&&(q.tudo=!0),!q.pedido&&(q.pedido=!0,A(function(){var L=q.tudo;q.pedido=!1,q.tudo=!1,ot(_,L)}))}typeof MutationObserver=="function"&&(q.mo=new MutationObserver(function(){x(!1)}),q.mo.observe(_,{subtree:!0,childList:!0,characterData:!0,attributes:!0,attributeFilter:["class","hidden","open","aria-pressed","aria-expanded"]}));var k=_.host||_.documentElement;typeof ResizeObserver=="function"&&k&&new ResizeObserver(function(z){var L=Math.round(z[0].contentRect.width);L!==q.largura&&(q.largura=L,x(!0))}).observe(k);var F=_.nodeType===9?_:_.ownerDocument;F&&F.fonts&&F.fonts.ready&&F.fonts.ready.then(function(){x(!0)},function(){}),x(!0)}window.semCorte={observar:S,conferir:ot,corta:h,SELETOR:i}})();var Sr=typeof HTMLElement>"u"?class{}:HTMLElement,La=class extends Sr{set html(t){let e=String(t??"");this.shadowRoot||this.attachShadow({mode:"open"}),this._html!==e&&(this._html=e,this.shadowRoot.innerHTML=e)}get html(){return this._html||""}};typeof customElements<"u"&&!customElements.get("rel-corpo")&&customElements.define("rel-corpo",La);function ti(i){let t=i&&i.currentTarget;if(!t||!t.href)return!1;try{let e=window.top.document,a=e.createElement("a");return a.href=t.href,a.download=t.getAttribute("download")||"",a.target="_blank",a.style.display="none",e.body.appendChild(a),a.dispatchEvent(new MouseEvent("click")),e.body.removeChild(a),i.preventDefault(),!0}catch{return!1}}function ei(i){let t=/<main\b[^>]*>/.exec(String(i||"")),e=(a,o)=>{let r=t&&new RegExp(`\\sdata-${a}="([^"]*)"`).exec(t[0]);if(!r)return o;let s=r[1].replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&amp;/g,"&");try{return JSON.parse(s)}catch{return o}};return{escolhas:e("escolhas",null),faltam:e("faltam",[])}}function ai(i){let e={};try{let a=document.createElement("canvas");a.width=a.height=48;let o=a.getContext("2d",{willReadFrequently:!0});for(let r of i||[]){o.clearRect(0,0,48,48),o.font='38px "Noto Color Emoji","Apple Color Emoji","Segoe UI Emoji","Twemoji Mozilla",sans-serif',o.textAlign="center",o.textBaseline="middle",o.fillStyle="#141a22",o.fillText(r,48/2,48/2+2);let s=o.getImageData(0,0,48,48).data,n=!1;for(let c=3;c<s.length;c+=4)if(s[c]>8){n=!0;break}if(!n)continue;let l="";for(let c=0;c<s.length;c++)l+=String.fromCharCode(s[c]);e[r]=btoa(l)}}catch{return{}}return e}var At=[{id:"manha",label:"Manh\xE3",icon:"sunrise"},{id:"tarde",label:"Tarde",icon:"sun"},{id:"noite",label:"Noite",icon:"moon"}],Ar={manha:"05:00",tarde:"12:00",noite:"18:00"},ii=["pautado","quadriculado","pontilhado","liso"],ne=i=>String(i).padStart(2,"0"),si=/^([01]?\d|2[0-3]):([0-5]\d)$/;var Rt=i=>{let t=si.exec(i||"");return t?`${ne(Number(t[1]))}:${t[2]}`:null},zt=i=>{let t=si.exec(i||"");return t?Number(t[1])*60+Number(t[2]):null},le=i=>`${ne(Math.floor(i/60))}:${ne(i%60)}`,Ha=[0,60,120,180,240,360,480],Mr=i=>Number.isInteger(i)&&i>=5&&i<=1440&&i%5===0,ja=i=>i&&Mr(i.dur)?i.dur:0,ea=i=>i<60?`${i} min`:i%60?`${Math.floor(i/60)} h ${ne(i%60)}`:`${i/60} h`,Cr=i=>i.some(t=>!t.dur)?0:Math.max(...i.map(t=>t.dur)),Va=i=>i.getHours()*60+i.getMinutes();function St(i){return{...Ar,...i&&i.periods||{}}}var Ba=i=>String(i||"").normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().replace(/\s+/g," ").trim(),Mt=(i,t)=>Ba(i)===Ba(t),qe=i=>{let t=typeof i=="string"?i.replace(/\s+/g," ").trim().slice(0,80):"";return Ba(t)==="todos"?"":t},Ua=(i,t="")=>!!i&&!i.archived&&(!t||!i.owner||Mt(i.owner,t));function Ft(i,t){let e=At.map(o=>({id:o.id,min:zt(t[o.id])})).filter(o=>o.min!=null);e.sort((o,r)=>o.min-r.min);let a=e[e.length-1];for(let o of e)o.min<=i&&(a=o);return a?a.id:"manha"}var oi={page:0,time:1,period:2};function ri(i,{person:t=""}={}){let e=St(i),a=i&&i.app&&i.app.owners_off===!0?"":t,o=(i&&i.blocks||[]).filter(l=>Ua(l,a)),r=new Map(o.map((l,c)=>[l.id,l.order!=null?l.order:c])),s=[];for(let l of o){for(let c of l.periods||[]){let p=zt(e[c]);p!=null&&s.push({min:p,block:l.id,page:null,kind:"period",period:c,dur:ja(l)})}for(let c of l.times||[]){let p=zt(c);p!=null&&s.push({min:p,block:l.id,page:null,kind:"time",dur:ja(l)})}}for(let l of i&&i.pages||[])if(r.has(l.block))for(let c of l.times||[]){let p=zt(c);p!=null&&s.push({min:p,block:l.block,page:l.id,kind:"page",dur:ja(l)})}s.sort((l,c)=>l.min-c.min||oi[l.kind]-oi[c.kind]||r.get(l.block)-r.get(c.block));let n=new Set;return s.filter(l=>{let c=`${l.min}|${l.block}|${l.page||""}`;return n.has(c)?!1:(n.add(c),!0)})}function aa(i,t){if(!i.length)return null;let e=null;for(let s of i)s.min<=t&&(e=s.min);e==null&&(e=i[i.length-1].min);let a=(t-e+1440)%1440,o=i.filter(s=>s.min===e&&(!s.dur||a<s.dur));if(!o.length)return null;let r=Cr(o);return{min:e,entries:o,main:o[0],end:r?(e+r)%1440:null}}function ni(i,t){if(!i.length)return null;let e=[...new Set(i.map(s=>s.min))],a=e.find(s=>s>t),o=a??e[0];if(e.length===1&&aa(i,t))return null;let r=i.filter(s=>s.min===o);return{min:o,entries:r,main:r[0],tomorrow:a==null}}function Wa(i){let t=[];for(let e of i){let a=t[t.length-1];a&&a.min===e.min?a.entries.push(e):t.push({min:e.min,entries:[e],main:e})}return t}function Ya(i,t,e=3){let a=Wa(i);if(!a.length)return[];let o=aa(i,t),r=o?a.findIndex(n=>n.min===o.min):a.findIndex(n=>n.min>t);r<0&&(r=0);let s=[];for(let n=0;n<Math.min(e,a.length);n++){let l=a[(r+n)%a.length];s.push(n===0&&o?{...l,entries:o.entries,main:o.main,now:!0,yesterday:l.min>t,tomorrow:!1,end:o.end}:{...l,now:!1,yesterday:!1,tomorrow:l.min<=t})}return s}function li(i,t=new Date,e=!0){let a=Va(t),o=new Date(t.getFullYear(),t.getMonth(),t.getDate());return e&&i>a&&o.setDate(o.getDate()-1),!e&&i<=a&&o.setDate(o.getDate()+1),`${o.getFullYear()}-${ne(o.getMonth()+1)}-${ne(o.getDate())}T${le(i)}`}var ee=["vermelho","laranja","verde","azul","lilas"];var ia=ee.join("|"),Ja=()=>new RegExp(`\\*\\*(?=\\S)([^\\n]*?\\S)\\*\\*|\\+\\+(?=\\S)([^\\n]*?\\S)\\+\\+|\\{(${ia}):([^{}\\n]+)\\}`,"g"),di={negrito:"**",maior:"++"},sa=i=>i.replace(/[*+]/g,"\\$&"),Te=i=>Ja().test(String(i||""));function de(i,t=0,e={}){let a=String(i||""),o=[],r=Ja(),s=0,n,l=(c,p)=>{p>c&&o.push({text:a.slice(c,p),start:t+c,bold:!!e.bold,big:!!e.big,color:e.color||""})};for(;n=r.exec(a);)l(s,n.index),n[1]!=null?o.push(...de(n[1],t+n.index+2,{...e,bold:!0})):n[2]!=null?o.push(...de(n[2],t+n.index+2,{...e,big:!0})):o.push(...de(n[4],t+n.index+n[3].length+2,{...e,color:n[3]})),s=n.index+n[0].length;return l(s,a.length),o}function ra(i,t={}){let e=String(i||""),a=[],o=Ja(),r=0,s,n=(l,c,p)=>l&&a.push({text:l,mark:c,bold:!!p.bold,big:!!p.big,color:p.color||""});for(;s=o.exec(e);){if(n(e.slice(r,s.index),!1,t),s[1]!=null||s[2]!=null){let l=s[1]!=null?"**":"++",c={...t,[s[1]!=null?"bold":"big"]:!0};n(l,!0,c),a.push(...ra(s[1]!=null?s[1]:s[2],c)),n(l,!0,c)}else{let l={...t,color:s[3]};n(`{${s[3]}:`,!0,l),a.push(...ra(s[4],l)),n("}",!0,l)}r=s.index+s[0].length}return n(e.slice(r),!1,t),a}var pi=i=>de(i).map(t=>t.text).join("");function ci(i,t,e,a){let r=i.slice(t,e).split(`
`).map(s=>{let n=/^(\s*)([\s\S]*?)(\s*)$/.exec(s);return n[2]?n[1]+a(n[2])+n[3]:s}).join(`
`);return{text:i.slice(0,t)+r+i.slice(e),s:t,e:t+r.length}}function ce(i,t,e,a){i=String(i||""),t=Math.max(0,Math.min(t,i.length)),e=Math.max(t,Math.min(e,i.length));let o=i.slice(t,e),r=ee.includes(a)?a:"",s=di[a];if(s)return i.slice(t-2,t)===s&&i.slice(e,e+2)===s?{text:i.slice(0,t-2)+o+i.slice(e+2),s:t-2,e:e-2}:new RegExp(`^${sa(s)}[\\s\\S]+${sa(s)}$`).test(o)?{text:i.slice(0,t)+o.slice(2,-2)+i.slice(e),s:t,e:e-4}:t===e?{text:`${i.slice(0,t)}${s}${s}${i.slice(e)}`,s:t+2,e:t+2}:ci(i,t,e,h=>`${s}${h}${s}`);if(!r&&a!=="sem-cor")return{text:i,s:t,e};let n=/\{([a-z]+):$/.exec(i.slice(Math.max(0,t-12),t));if(n&&ee.includes(n[1])&&i[e]==="}"){let h=t-n[0].length;if(!r||r===n[1])return{text:i.slice(0,h)+o+i.slice(e+1),s:h,e:h+o.length};let u=`{${r}:`;return{text:i.slice(0,h)+u+o+i.slice(e),s:h+u.length,e:h+u.length+o.length}}let l=new RegExp(`^\\{(${ia}):([^{}\\n]+)\\}$`).exec(o);if(l){if(!r||r===l[1])return{text:i.slice(0,t)+l[2]+i.slice(e),s:t,e:t+l[2].length};let h=`{${r}:${l[2]}}`;return{text:i.slice(0,t)+h+i.slice(e),s:t,e:t+h.length}}let c=o.replace(new RegExp(`\\{(?:${ia}):([^{}\\n]+)\\}`,"g"),"$1");if(!r)return{text:i.slice(0,t)+c+i.slice(e),s:t,e:t+c.length};if(t===e){let h=`{${r}:`;return{text:`${i.slice(0,t)}${h}}${i.slice(e)}`,s:t+h.length,e:t+h.length}}let p=i.slice(0,t)+c+i.slice(e);return ci(p,t,t+c.length,h=>`{${r}:${h.replace(/[{}]/g,"")}}`)}var oa=/[\p{L}\p{M}\p{N}_]/u;function hi(i,t,e){i=String(i||""),t=Math.max(0,Math.min(t,i.length));let a=ee.includes(e)?e:"",o=di[e];if(!o&&!a&&e!=="sem-cor")return{text:i,s:t,e:t};let r=o?new RegExp(`${sa(o)}(?=\\S)([^\\n]*?\\S)${sa(o)}`,"g"):new RegExp(`\\{(${ia}):([^{}\\n]+)\\}`,"g"),s;for(;s=r.exec(i);){let u=s.index,w=u+s[0].length;if(t<u||t>w||t===u&&u>0&&oa.test(i[u-1])||t===w&&w<i.length&&oa.test(i[w]))continue;let f=o?2:s[1].length+2,g=o?s[1]:s[2],$=M=>Math.max(u,Math.min(u+g.length,M-f));if(o||!a||a===s[1])return{text:i.slice(0,u)+g+i.slice(w),s:$(t),e:$(t)};let T=`{${a}:${g}}`,C=t+(a.length-s[1].length);return{text:i.slice(0,u)+T+i.slice(w),s:Math.max(u,C),e:Math.max(u,C)}}if(!a&&e==="sem-cor")return{text:i,s:t,e:t};if(e==="maior"){let u=i.lastIndexOf(`
`,t-1)+1,w=i.indexOf(`
`,t)<0?i.length:i.indexOf(`
`,t),f=i.slice(u,w);if(!f.trim())return ce(i,t,t,e);let g=f.length-f.trimStart().length,$=ce(i,u+g,u+f.trimEnd().length,e),T=t<u+g?t:t+2;return{text:$.text,s:T,e:T}}let n=t,l=t;for(;n>0&&oa.test(i[n-1]);)n--;for(;l<i.length&&oa.test(i[l]);)l++;if(n===l)return ce(i,t,t,e);let c=ce(i,n,l,e),p=c.text.indexOf(i.slice(n,l),n)-n,h=t+Math.max(0,p);return{text:c.text,s:h,e:h}}var ui=120,Er=/[.,;:!?…'"»”’*]$/,na=/\[([^[\]\n]{1,200})\]\((https?:\/\/[^\s()<>]+(?:\([^\s()<>]*\)[^\s()<>]*)*)\)|((?:https?:\/\/|www\.)[^\s<>"]+)/gi,la=(i,t)=>i.split(t).length-1;function Pe(i){let t;try{t=new URL(i)}catch{return null}if(t.protocol!=="http:"&&t.protocol!=="https:")return null;let e=t.hostname;return!e||!e.includes(".")&&e!=="localhost"||e.split(".").some(a=>!a||/^-|-$/.test(a))?null:t.href}function qr(i){let t=i;for(;;){let e=t.slice(-1);if(Er.test(t))t=t.slice(0,-1);else if(e===")"&&la(t,"(")<la(t,")"))t=t.slice(0,-1);else if(e==="]"&&la(t,"[")<la(t,"]"))t=t.slice(0,-1);else break}return t}var Tr=i=>{try{return decodeURIComponent(i)}catch{return i}},pe=(i,t)=>i.length>t?`${i.slice(0,t-1).trimEnd()}\u2026`:i;function Pr(i){try{return new URL(i).hostname.replace(/^www\./,"")}catch{return""}}function Or(i){let t;try{t=new URL(i)}catch{return pe(String(i||""),32)}let e=t.host.replace(/^www\./,""),a=["q","query","search_query","p","k"].map(s=>t.searchParams.get(s)).find(s=>s&&s.trim());if(a)return pe(`${e} \xB7 ${a.trim().replace(/\s+/g," ")}`,40);let o=t.pathname.split("/").filter(Boolean).map(Tr);if(!o.length)return pe(e+(t.search||t.hash?"/\u2026":""),36);let r=o.length>1?`${e}/\u2026/${o[o.length-1]}`:`${e}/${o[0]}`;return pe(r+(r.length<36&&(t.search||t.hash)?"\u2026":""),36)}function ca(i){let t=String(i||""),e=[],a=0,o=s=>{s>a&&e.push({type:"text",text:t.slice(a,s),start:a})};na.lastIndex=0;let r;for(;r=na.exec(t);){let s=r.index,n=s+r[0].length,l=null,c="";if(r[2]){if(l=Pe(r[2]),c=r[1].replace(/\s+/g," ").trim(),!c||!l){na.lastIndex=s+1;continue}}else{if(s>0&&/[\p{L}\p{N}@/]/u.test(t[s-1]))continue;let p=qr(r[3]);n=s+p.length,/^www\./i.test(p)?l=p.length>4?Pe(`https://${p}`):null:l=Pe(p),na.lastIndex=n}l&&(o(s),e.push({type:"link",url:l,name:pe(c,ui),label:c?pe(c,40):Or(l),start:s,end:n}),a=n)}return o(t.length),e}var Ka=i=>ca(i).some(t=>t.type==="link");function _t(i,{domain:t=!1,marks:e=!1}={}){return ca(i).map(a=>a.type==="text"?e?a.text:pi(a.text):a.name?t?`${a.name} (${Pr(a.url)})`:a.name:a.label).join("")}function mi(i){let t=String(i||"").trim();return!t||/\s/.test(t)?null:/^https?:\/\//i.test(t)?Pe(t):/^[a-z][a-z0-9+.-]*:/i.test(t)&&!/^[^:/]+:\d+(\/|$)/.test(t)?null:Pe(`https://${t.replace(/^\/+/,"")}`)}function fi(i,t=""){let e=String(t||"").replace(/[[\]]/g,"").replace(/\s+/g," ").trim().slice(0,ui);return e?`[${e}](${String(i).replace(/\(/g,"%28").replace(/\)/g,"%29")})`:i}var zr=/^[ \t]*(?:☐|\[ \])(?=[ \t]|$)/gm,Rr=/^[ \t]*(?:☑|\[[xX]\])(?=[ \t]|$)/gm,Fr=["jan","fev","mar","abr","mai","jun","jul","ago","set","out","nov","dez"],Ir=864e5,gi=(i,t)=>{let e=String(i||"").match(t);return e?e.length:0},Dr=i=>{let t=_t(String(i||"")).replace(/[*_`~#>\[\]()☐☑]/g," ").trim();return t?t.split(/\s+/).length:0},Nr=i=>{let t=new Date(i);return`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,"0")}`};function bi(i,{now:t=Date.now(),catsOn:e=!0,ownersOn:a=!0,who:o="*",includeArchived:r=!1}={}){let s=Array.isArray(i&&i.blocks)?i.blocks:[],n=Array.isArray(i&&i.pages)?i.pages:[],l=Array.isArray(i&&i.categories)?i.categories:[],c=St(i),p=k=>!a||!o||o==="*"?!0:o==="__casa__"?!k.owner:(k.owner||"")===o,h=s.filter(p),u=h.filter(k=>!!k.archived).length,w=h.filter(k=>r||!k.archived),f=new Set(w.map(k=>k.id)),g=new Map;for(let k of w)g.set(k.id,[]);for(let k of n)f.has(k.block)&&g.get(k.block).push(k);let $=0,T=0,C=0,M=0,K=0,V=0,j=new Date(t),W=[],X=new Map;for(let k=5;k>=0;k--){let F=new Date(j.getFullYear(),j.getMonth()-k,1),z=`${F.getFullYear()}-${String(F.getMonth()+1).padStart(2,"0")}`,L={ym:z,label:Fr[F.getMonth()],folhas:0};W.push(L),X.set(z,L)}let ot=At.map(k=>({id:k.id,label:k.label,icon:k.icon,entradas:0,blocos:new Set})),S=new Map(ot.map(k=>[k.id,k])),_=[],y=[],q=[];for(let k of w){let F=g.get(k.id)||[];$+=F.length;let z=0,L=0,H=0,O=Number(k.updated||k.created||0),D=!1;for(let R of k.periods||[]){let J=S.get(R);J&&(J.entradas+=1,J.blocos.add(k.id),D=!0)}for(let R of k.times||[]){let J=zt(R);if(J!=null){let I=Ft(J,c),B=S.get(I);B&&(B.entradas+=1,B.blocos.add(k.id)),D=!0}}for(let R of F){z+=Dr(R.text),L+=gi(R.text,Rr),H+=gi(R.text,zr);let J=Number(R.updated||R.created||0);J>O&&(O=J);let I=X.get(Nr(Number(R.created||R.updated||0)));I&&(I.folhas+=1);for(let B of R.times||[]){let U=zt(B);if(U!=null){let nt=Ft(U,c),dt=S.get(nt);dt&&(dt.entradas+=1,dt.blocos.add(k.id)),D=!0}}}if(T+=z,C+=L,M+=H,D&&(K+=1),Array.isArray(k.equipment)&&k.equipment.length&&(V+=1),_.push({id:k.id,nome:k.name,cor:k.color||"lilas",folhas:F.length,palavras:z,arquivado:!!k.archived}),L+H>0){let R=L+H;y.push({id:k.id,nome:k.name,cor:k.color||"lilas",feitos:L,abertos:H,total:R,pct:Math.round(L/R*100)})}if(!k.archived&&O>0){let R=Math.floor((t-O)/Ir);R>=30&&q.push({id:k.id,nome:k.name,cor:k.color||"lilas",dias:R,folhas:F.length})}}_.sort((k,F)=>F.folhas-k.folhas||F.palavras-k.palavras||k.nome.localeCompare(F.nome,"pt-BR")),y.sort((k,F)=>F.abertos-k.abertos||F.total-k.total||k.nome.localeCompare(F.nome,"pt-BR")),q.sort((k,F)=>F.dias-k.dias||k.nome.localeCompare(F.nome,"pt-BR"));let A=[];if(e){let k=new Map(l.map(z=>[z.id,{id:z.id,nome:z.name,cor:z.color||"lilas",blocos:0,folhas:0}])),F={id:"sem",nome:"Sem categoria",cor:"grafite",blocos:0,folhas:0};for(let z of w){let L=z.category&&k.has(z.category)?k.get(z.category):F;L.blocos+=1,L.folhas+=(g.get(z.id)||[]).length}for(let z of k.values())z.blocos>0&&A.push(z);F.blocos>0&&A.push(F),A.sort((z,L)=>L.folhas-z.folhas||L.blocos-z.blocos||z.nome.localeCompare(L.nome,"pt-BR"))}let x=[];if(a){let k=new Map,F=s.filter(z=>r||!z.archived);for(let z of F){let L=z.owner||"__casa__";k.has(L)||k.set(L,{id:L,nome:z.owner||"Todos (casa)",blocos:0,folhas:0});let H=k.get(L);H.blocos+=1,H.folhas+=n.filter(O=>O.block===z.id).length}for(let z of k.values())x.push(z);x.sort((z,L)=>L.folhas-z.folhas||L.blocos-z.blocos||z.nome.localeCompare(L.nome,"pt-BR"))}return{resumo:{blocos:w.length,ativos:w.filter(k=>!k.archived).length,arquivados:u,folhas:$,palavras:T,checkFeitos:C,checkAbertos:M,comHorario:K,comEquip:V},atividade:W,porCategoria:A,maioresBlocos:_.slice(0,8),checklists:y.slice(0,8),horarios:ot.map(k=>({id:k.id,label:k.label,icon:k.icon,entradas:k.entradas,blocos:k.blocos.size})),porPessoa:x,parados:q.slice(0,6)}}var bt=i=>(i||"").normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase(),Tt=i=>((i||"").split(`
`).find(t=>t.trim())||"").trim();function Xa(i,t){let e=String(i||"").replace(/\s+$/,"");return e?`${e}
${t}`:String(t)}var vi=(i,t,e="")=>Xa(i,fi(t,e)),xi=/^([ \t]*)(☐|☑|\[ \]|\[[xX]\])[ \t]?/,Oe="\u2610",wi="\u2611";function he(i){let t=xi.exec(String(i||""));return t?{indent:t[1],done:t[2]===wi||/x/i.test(t[2]),len:t[0].length}:null}var Za=i=>String(i||"").split(`
`).some(t=>xi.test(t));function _i(i,t){let e=String(i||"").split(`
`),a=e[t]!=null?he(e[t]):null;return a?(e[t]=`${a.indent}${a.done?Oe:wi} ${e[t].slice(a.len)}`,e.join(`
`)):String(i||"")}function Qa(i,t,e){let a=new Set((i||[]).map(o=>o.color));return t.find(o=>!a.has(o))||e}var Ht=[{id:"vermelho",label:"Vermelho",fill:"#FF5A4F",ink:"#C42A1F"},{id:"coral",label:"Coral",fill:"#FF8A65",ink:"#C2410C"},{id:"laranja",label:"Laranja",fill:"#FFA23E",ink:"#B45309"},{id:"ouro",label:"Ouro",fill:"#F2C14E",ink:"#8A6100"},{id:"verde",label:"Verde",fill:"#8BD45F",ink:"#3F7A17"},{id:"menta",label:"Menta",fill:"#4ED3A6",ink:"#0E7A57"},{id:"turquesa",label:"Turquesa",fill:"#3CCBDA",ink:"#0B7285"},{id:"azul",label:"Azul",fill:"#62B5FF",ink:"#0B67A8"},{id:"indigo",label:"\xCDndigo",fill:"#8F9BFF",ink:"#3D4BC2"},{id:"lilas",label:"Lil\xE1s",fill:"#B99BFF",ink:"#6D3FD6"},{id:"rosa",label:"Rosa",fill:"#FF77A9",ink:"#BE185D"},{id:"grafite",label:"Grafite",fill:"#B5B9C2",ink:"#4E5560"}],lt=i=>Ht.find(t=>t.id===i);function pa(i,t){let e=i.replace("#",""),a=parseInt(e.length===3?e.replace(/./g,o=>o+o):e,16);return`rgba(${a>>16&255}, ${a>>8&255}, ${a&255}, ${t})`}function Vt(i,t,e="c"){return`--${e}:${i.fill};--${e}i:${t?i.fill:i.ink};--${e}s:${pa(i.fill,t?.17:.15)};`}var Ga=i=>Array.from(i||"",t=>{let e=t.normalize("NFD")[0]||t;return e.toLowerCase().length===1?e.toLowerCase():t}).join(""),Q=(i,t,e)=>`${i} ${i===1?t:e}`,et=(i,t=38)=>i.length>t?i.slice(0,t-1).trimEnd()+"\u2026":i,Pt=i=>i.key==="Enter"&&!i.isComposing&&i.keyCode!==229,Lr=["Domingo","Segunda","Ter\xE7a","Quarta","Quinta","Sexta","S\xE1bado"],jr=["jan","fev","mar","abr","mai","jun","jul","ago","set","out","nov","dez"],yi=i=>String(i).padStart(2,"0");var da=i=>`${yi(i.getHours())}:${yi(i.getMinutes())}`;function to(i,t=new Date){let e=new Date(i),a=Math.round((new Date(t.getFullYear(),t.getMonth(),t.getDate())-new Date(e.getFullYear(),e.getMonth(),e.getDate()))/864e5);if(a===0)return`hoje, ${da(e)}`;if(a===1)return`ontem, ${da(e)}`;let r=`${Lr[e.getDay()].slice(0,3).toLowerCase()}, ${e.getDate()} ${jr[e.getMonth()]}`;return e.getFullYear()===t.getFullYear()?r:`${r} ${e.getFullYear()}`}var ae=()=>Array.from(crypto.getRandomValues(new Uint8Array(6)),i=>i.toString(16).padStart(2,"0")).join("");async function eo(i,t=1800){let e=a=>new Promise((o,r)=>{let s=new FileReader;s.onload=()=>o(String(s.result).split(",")[1]||""),s.onerror=()=>r(s.error),s.readAsDataURL(a)});try{let a=await createImageBitmap(i,{imageOrientation:"from-image"}),o=Math.min(1,t/Math.max(a.width,a.height)),r=document.createElement("canvas");r.width=Math.round(a.width*o),r.height=Math.round(a.height*o),r.getContext("2d").drawImage(a,0,0,r.width,r.height),a.close&&a.close();let s=await new Promise(n=>r.toBlob(n,"image/jpeg",.86));return{mime:"image/jpeg",data:await e(s),url:URL.createObjectURL(s)}}catch{return{mime:i.type||"image/jpeg",data:await e(i),url:URL.createObjectURL(i)}}}function ki(i,t,e=""){let o=2*Math.PI*15,r=t?Math.max(0,Math.min(1,i/t)):1,s=`${i}/${t}`,n=i>=t?"ok":"";return d`<span class="${["anel",n,e].filter(Boolean).join(" ")}" role="img" aria-label="${i} de ${t}"
    ><svg viewBox="0 0 36 36" aria-hidden="true"
      ><circle class="a-bg" cx="18" cy="18" r=${15}></circle>${r>0?Da`<circle class="a-fg" cx="18" cy="18" r=${15} stroke-dasharray=${`${(r*o).toFixed(2)} ${o.toFixed(2)}`}></circle>`:v}</svg
    ><b class=${s.length>5?"longo":""}>${s}</b></span
  >`}var $i=te`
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
  @media (min-width: 1000px) {
    .graf-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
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
  @media (min-width: 640px) {
    .graf-kpis {
      grid-template-columns: repeat(4, minmax(0, 1fr));
    }
  }
  /* 1.99.0: o ícone e o nome em cima, o número embaixo; num que conta, o anel à direita do número */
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
  .graf-kpi.com-anel {
    grid-template-columns: 30px minmax(0, 1fr) auto;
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
    color: var(--rv-text);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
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
  .graf-kpi > .graf-kpi-anel {
    grid-column: 3;
    grid-row: 2;
  }
  .anel {
    position: relative;
    width: 44px;
    height: 44px;
    flex: none;
    display: inline-grid;
    place-items: center;
  }
  .anel svg {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    transform: rotate(-90deg);
  }
  .anel circle {
    fill: none;
    stroke-width: 3.6;
  }
  .anel .a-bg {
    stroke: var(--rv-line);
  }
  .anel .a-fg {
    stroke: var(--rv-accent);
    stroke-linecap: round;
  }
  .anel.ok .a-fg {
    stroke: var(--rv-ok, #2f9e44);
  }
  .anel b {
    position: relative;
    font-family: var(--rv-display);
    font-size: 13px;
    font-weight: 700;
    color: var(--rv-text);
    font-variant-numeric: tabular-nums;
  }
  .anel b.longo {
    font-size: 10px;
    letter-spacing: -0.2px;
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
    font-size: 14.5px;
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
  .graf-col span {
    font-size: 12.5px;
    color: var(--rv-text-2);
    text-transform: uppercase;
  }
  .graf-empty {
    margin: 10px 0 0;
    font-size: 14px;
    color: var(--rv-text-2);
  }
`;function Si(i,t){let e=i._catsOn(),a=i._ownersOn(),o=i._grafWho||"*",r=!!i._grafArq,s=bi(i._data,{now:i._now||Date.now(),catsOn:e,ownersOn:a,who:o,includeArchived:r}),n=s.resumo,l=M=>(lt(M)||{}).fill||"var(--rv-accent-ink)",c=a?[...new Set((i._data&&i._data.blocks||[]).map(M=>M.owner).filter(Boolean))].sort((M,K)=>M.localeCompare(K,"pt-BR")):[],p=a&&c.length>0||n.arquivados>0,h=Math.max(1,...s.atividade.map(M=>M.folhas)),u=Math.max(1,...s.porCategoria.map(M=>M.folhas||M.blocos)),w=Math.max(1,...s.maioresBlocos.map(M=>M.folhas||1)),f=Math.max(1,...s.horarios.map(M=>M.entradas)),g=Math.max(1,...s.porPessoa.map(M=>M.folhas||M.blocos)),$=Math.max(1,...s.parados.map(M=>M.dias)),T=n.checkFeitos+n.checkAbertos,C=M=>{i._openShelfCat?i._openShelfCat(M):i._goTab("/blocos")};return d`
    <section class="page graf-page">
      ${i._renderHead("Gr\xE1ficos",null,!i._sideOn())}
      <div class="dobrar-linha"><button type="button" class="dobrar-tudo" data-cabecas=".panel > .mais-head" data-escopo=".graf-page" hidden></button></div>
      ${p?d`<div class="panel graf-filtros">
            ${a&&c.length?d`<div class="chips" role="group" aria-label="Filtrar por pessoa">
                  <button type="button" class="graf-chip ${o==="*"?"on":""}" @click=${()=>{i._grafWho="*",i.requestUpdate()}}>Todos</button>
                  <button type="button" class="graf-chip ${o==="__casa__"?"on":""}" @click=${()=>{i._grafWho="__casa__",i.requestUpdate()}}>Da casa</button>
                  ${c.map(M=>d`<button type="button" class="graf-chip ${o===M?"on":""}" @click=${()=>{i._grafWho=M,i.requestUpdate()}}>${M}</button>`)}
                </div>`:v}
            ${n.arquivados>0?d`<label class="graf-arq-lbl"><span>Incluir arquivados (${n.arquivados})</span>${i._switch(r,"Incluir arquivados",M=>{i._grafArq=M.target.checked,i.requestUpdate()})}</label>`:v}
          </div>`:v}

      <div class="graf-grid">
        <div class="panel graf-full" id="mg-resumo">
          ${i._secHead("chart-column","Resumo",`${Q(n.blocos,"bloco","blocos")} \xB7 ${Q(n.folhas,"folha","folhas")}`)}
          <div class="graf-kpis">
            ${""}
            <div class="graf-kpi"><span class="graf-kpi-ic">${t("notebook")}</span><b>${n.blocos}</b><span class="graf-kpi-t">${n.blocos===1?"Bloco":"Blocos"}</span>${n.arquivados?d`<small>${Q(n.arquivados,"arquivado","arquivados")}</small>`:v}</div>
            <div class="graf-kpi"><span class="graf-kpi-ic">${t("notebook-text")}</span><b>${n.folhas}</b><span class="graf-kpi-t">${n.folhas===1?"Folha":"Folhas"}</span><small>${n.palavras.toLocaleString("pt-BR")} palavras</small></div>
            <div class="graf-kpi${T?" com-anel":""}"><span class="graf-kpi-ic">${t("square-check")}</span><b>${T?`${Math.round(n.checkFeitos/T*100)}%`:"\u2014"}</b><span class="graf-kpi-t">Checklists</span>${T?ki(n.checkFeitos,T,"graf-kpi-anel"):d`<small>Nenhuma caixa</small>`}</div>
            <div class="graf-kpi"><span class="graf-kpi-ic">${t("clock")}</span><b>${n.comHorario}</b><span class="graf-kpi-t">Com horário</span><small>${n.comEquip?`${Q(n.comEquip,"ligado a item","ligados a itens")}`:"Abrem sozinhos"}</small></div>
          </div>
        </div>

        <div class="panel" id="mg-ritmo">
          ${i._secHead("calendar-clock","Ritmo de escrita","Folhas criadas nos \xFAltimos 6 meses")}
          <div class="graf-cols" role="img" aria-label="Folhas criadas por mês nos últimos 6 meses">
            ${s.atividade.map(M=>d`<div class="graf-col">
                <b>${M.folhas||""}</b>
                <div class="graf-col-track"><span class="graf-col-bar" style=${`height:${M.folhas?Math.max(8,Math.round(M.folhas/h*100)):0}%`}></span></div>
                <span>${M.label}</span>
              </div>`)}
          </div>
        </div>

        ${e&&s.porCategoria.length?d`<div class="panel" id="mg-cats">
              ${i._secHead("tag","Por categoria","Folhas e blocos em cada categoria")}
              <div class="graf-bars">
                ${s.porCategoria.map(M=>d`<button type="button" class="graf-bar-row" @click=${()=>C(M.id)}>
                    <div class="graf-bar-top">
                      <span class="graf-bar-name"><i class="graf-dot" style=${`background:${l(M.cor)}`}></i><span>${M.nome}</span></span>
                      <span class="graf-bar-val"><b>${M.folhas}</b> ${M.folhas===1?"folha":"folhas"} · ${Q(M.blocos,"bloco","blocos")}</span>
                    </div>
                    <div class="graf-track"><span class="graf-fill" style=${`width:${Math.round((M.folhas||M.blocos)/u*100)}%;background:${l(M.cor)}`}></span></div>
                  </button>`)}
              </div>
            </div>`:v}

        <div class="panel" id="mg-blocos">
          ${i._secHead("notebook-text","Maiores blocos","Por quantidade de folhas")}
          ${s.maioresBlocos.length?d`<div class="graf-bars">
                ${s.maioresBlocos.map(M=>d`<button type="button" class="graf-bar-row" @click=${()=>i._go(`/bloco/${M.id}`)}>
                    <div class="graf-bar-top">
                      <span class="graf-bar-name"><i class="graf-dot" style=${`background:${l(M.cor)}`}></i><span>${M.nome}</span></span>
                      <span class="graf-bar-val"><b>${M.folhas}</b> ${M.folhas===1?"folha":"folhas"}</span>
                    </div>
                    <div class="graf-track"><span class="graf-fill" style=${`width:${Math.round(M.folhas/w*100)}%;background:${l(M.cor)}`}></span></div>
                  </button>`)}
              </div>`:d`<p class="graf-empty">Nenhum bloco ainda.</p>`}
        </div>

        <div class="panel" id="mg-checks">
          ${i._secHead("list-checks","Checklists","Progresso das caixas de marcar por bloco")}
          ${s.checklists.length?d`<div class="graf-bars">
                ${s.checklists.map(M=>d`<button type="button" class="graf-bar-row" @click=${()=>i._go(`/bloco/${M.id}`)}>
                    <div class="graf-bar-top">
                      <span class="graf-bar-name"><i class="graf-dot" style=${`background:${l(M.cor)}`}></i><span>${M.nome}</span></span>
                      <span class="graf-bar-val"><b>${M.feitos}/${M.total}</b> · ${M.pct}%</span>
                    </div>
                    <div class="graf-track"><span class="graf-fill" style=${`width:${M.pct}%;background:${l(M.cor)}`}></span></div>
                  </button>`)}
              </div>`:d`<p class="graf-empty">Nenhuma lista com caixas de marcar.</p>`}
        </div>

        <div class="panel" id="mg-horarios">
          ${i._secHead("clock","Abre sozinho por per\xEDodo","Blocos e folhas ligados a hor\xE1rios do dia")}
          ${s.horarios.some(M=>M.entradas>0)?d`<div class="graf-bars">
                ${s.horarios.map(M=>d`<div class="graf-bar-row">
                    <div class="graf-bar-top">
                      <span class="graf-bar-name"><span>${M.label}</span></span>
                      <span class="graf-bar-val"><b>${M.entradas}</b> ${M.entradas===1?"hor\xE1rio":"hor\xE1rios"} · ${Q(M.blocos,"bloco","blocos")}</span>
                    </div>
                    <div class="graf-track"><span class="graf-fill" style=${`width:${M.entradas?Math.round(M.entradas/f*100):0}%;background:var(--rv-accent-ink)`}></span></div>
                  </div>`)}
              </div>`:d`<p class="graf-empty">Nenhum bloco ou folha com horário automático.</p>`}
        </div>

        ${a&&s.porPessoa.length>1?d`<div class="panel" id="mg-pessoas">
              ${i._secHead("users","Por pessoa","Blocos da casa e de cada pessoa")}
              <div class="graf-bars">
                ${s.porPessoa.map(M=>d`<div class="graf-bar-row">
                    <div class="graf-bar-top">
                      <span class="graf-bar-name"><span>${M.nome}</span></span>
                      <span class="graf-bar-val"><b>${M.folhas}</b> ${M.folhas===1?"folha":"folhas"} · ${Q(M.blocos,"bloco","blocos")}</span>
                    </div>
                    <div class="graf-track"><span class="graf-fill" style=${`width:${Math.round((M.folhas||M.blocos)/g*100)}%;background:var(--rv-accent-ink)`}></span></div>
                  </div>`)}
              </div>
            </div>`:v}

        ${s.parados.length?d`<div class="panel" id="mg-parados">
              ${i._secHead("archive","Sem mexer h\xE1 mais tempo","Blocos ativos h\xE1 30 dias ou mais sem edi\xE7\xE3o")}
              <div class="graf-bars">
                ${s.parados.map(M=>d`<button type="button" class="graf-bar-row" @click=${()=>i._go(`/bloco/${M.id}`)}>
                    <div class="graf-bar-top">
                      <span class="graf-bar-name"><i class="graf-dot" style=${`background:${l(M.cor)}`}></i><span>${M.nome}</span></span>
                      <span class="graf-bar-val">há <b>${M.dias}</b> dias</span>
                    </div>
                    <div class="graf-track"><span class="graf-fill" style=${`width:${Math.round(M.dias/$*100)}%;background:${l(M.cor)}`}></span></div>
                  </button>`)}
              </div>
            </div>`:v}
      </div>
    </section>
  `}var pt={"map-pin":'<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',car:'<path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/>',"door-open":'<path d="M11 20H2"/><path d="M11 4.562v16.157a1 1 0 0 0 1.242.97L19 20V5.562a2 2 0 0 0-1.515-1.94l-4-1A2 2 0 0 0 11 4.561z"/><path d="M11 4H8a2 2 0 0 0-2 2v14"/><path d="M14 12h.01"/><path d="M22 20h-3"/>',cpu:'<path d="M12 20v2"/><path d="M12 2v2"/><path d="M17 20v2"/><path d="M17 2v2"/><path d="M2 12h2"/><path d="M2 17h2"/><path d="M2 7h2"/><path d="M20 12h2"/><path d="M20 17h2"/><path d="M20 7h2"/><path d="M7 20v2"/><path d="M7 2v2"/><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="8" y="8" width="8" height="8" rx="1"/>',clapperboard:'<path d="M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3Z"/><path d="m6.2 5.3 3.1 3.9"/><path d="m12.4 3.4 3.1 4"/><path d="M3 11h18v8a2 2 0 01-2 2H5a2 2 0 01-2-2Z"/>',"layout-grid":'<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',"message-circle":'<path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"/>',send:'<path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"/><path d="m21.854 2.147-10.94 10.939"/>',mic:'<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" x2="12" y1="19" y2="22"/>',link:'<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',"clipboard-list":'<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M12 11h4"/><path d="M12 16h4"/><path d="M8 11h.01"/><path d="M8 16h.01"/>',tag:'<path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/>',activity:'<path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"/>',"toggle-right":'<circle cx="15" cy="12" r="3"/><rect width="20" height="14" x="2" y="5" rx="7"/>',smartphone:'<rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/>',contrast:'<circle cx="12" cy="12" r="10"/><path d="M12 18a6 6 0 0 0 0-12v12z"/>',blocks:'<path d="M10 22V7a1 1 0 0 0-1-1H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5a1 1 0 0 0-1-1H2" /><rect x="14" y="2" width="8" height="8" rx="1" />',download:'<path d="M12 15V3"/><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/>',database:'<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5V19A9 3 0 0 0 21 19V5"/><path d="M3 12A9 3 0 0 0 21 12"/>',archive:'<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"/><path d="M10 12h4"/>',users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><path d="M16 3.128a4 4 0 0 1 0 7.744"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><circle cx="9" cy="7" r="4"/>',"user-round":'<circle cx="12" cy="8" r="5"/><path d="M20 21a8 8 0 0 0-16 0"/>',"eye-off":'<path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49"/><path d="M14.084 14.158a3 3 0 0 1-4.242-4.242"/><path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"/><path d="m2 2 20 20"/>',"archive-restore":'<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h2"/><path d="M20 8v11a2 2 0 0 1-2 2h-2"/><path d="m9 15 3-3 3 3"/><path d="M12 12v9"/>',sheet:'<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><line x1="3" x2="21" y1="9" y2="9"/><line x1="3" x2="21" y1="15" y2="15"/><line x1="9" x2="9" y1="9" y2="21"/><line x1="15" x2="15" y1="9" y2="21"/>',braces:'<path d="M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5c0 1.1.9 2 2 2h1"/><path d="M16 21h1a2 2 0 0 0 2-2v-5c0-1.1.9-2 2-2a2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1"/>',upload:'<path d="M12 3v12"/><path d="m17 8-5-5-5 5"/><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>',menu:'<path d="M4 5h16"/><path d="M4 12h16"/><path d="M4 19h16"/>',"chevron-left":'<path d="m15 18-6-6 6-6"/>',"chevron-right":'<path d="m9 18 6-6-6-6"/>',"chevron-down":'<path d="m6 9 6 6 6-6"/>',plus:'<path d="M5 12h14"/><path d="M12 5v14"/>',search:'<path d="m21 21-4.34-4.34"/><circle cx="11" cy="11" r="8"/>',paperclip:'<path d="m16 6-8.414 8.586a2 2 0 0 0 2.829 2.829l8.414-8.586a4 4 0 1 0-5.657-5.657l-8.379 8.551a6 6 0 1 0 8.485 8.485l8.379-8.551"/>',"file-text":'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',"a-arrow-up":'<path d="M3.5 13h6"/><path d="m2 16 4.5-9 4.5 9"/><path d="M18 16V7"/><path d="m14 11 4-4 4 4"/>',maximize:'<path d="M8 3H5a2 2 0 0 0-2 2v3"/><path d="M21 8V5a2 2 0 0 0-2-2h-3"/><path d="M3 16v3a2 2 0 0 0 2 2h3"/><path d="M16 21h3a2 2 0 0 0 2-2v-3"/>',minimize:'<path d="M8 3v3a2 2 0 0 1-2 2H3"/><path d="M21 8h-3a2 2 0 0 1-2-2V3"/><path d="M3 16h3a2 2 0 0 1 2 2v3"/><path d="M16 21v-3a2 2 0 0 1 2-2h3"/>',bold:'<path d="M6 12h9a4 4 0 0 1 0 8H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h7a4 4 0 0 1 0 8"/>',x:'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',check:'<path d="M20 6 9 17l-5-5"/>',clock:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',moon:'<path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"/>',sunrise:'<path d="M12 2v8"/><path d="m4.93 10.93 1.41 1.41"/><path d="M2 18h2"/><path d="M20 18h2"/><path d="m19.07 10.93-1.41 1.41"/><path d="M22 22H2"/><path d="m8 6 4-4 4 4"/><path d="M16 18a4 4 0 0 0-8 0"/>',sunset:'<path d="M12 10V2"/><path d="m4.93 10.93 1.41 1.41"/><path d="M2 18h2"/><path d="M20 18h2"/><path d="m19.07 10.93-1.41 1.41"/><path d="M22 22H2"/><path d="m16 6-4 4-4-4"/><path d="M16 18a4 4 0 0 0-8 0"/>',notebook:'<path d="M2 6h4"/><path d="M2 10h4"/><path d="M2 14h4"/><path d="M2 18h4"/><rect width="16" height="20" x="4" y="2" rx="2"/><path d="M16 2v20"/>',"notebook-pen":'<path d="M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4"/><path d="M2 6h4"/><path d="M2 10h4"/><path d="M2 14h4"/><path d="M2 18h4"/><path d="M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z"/>',"notebook-text":'<path d="M2 6h4"/><path d="M2 10h4"/><path d="M2 14h4"/><path d="M2 18h4"/><rect width="16" height="20" x="4" y="2" rx="2"/><path d="M9.5 8h5"/><path d="M9.5 12H16"/><path d="M9.5 16H14"/>',"book-open":'<path d="M12 5v16"/><path d="M20.001 19A2 2 0 0022 17V5a2 2 0 00-1.999-2L16 3.002A5 5 0 0012 5a5 5 0 00-4-2H4a2 2 0 00-2 2v12a2 2 0 001.999 2H8a5 5 0 014 2 5 5 0 014-2z"/>',library:'<path d="m16 6 4 14"/><path d="M12 6v14"/><path d="M8 8v12"/><path d="M4 4v16"/>',pin:'<path d="M12 17v5"/><path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"/>',"pin-off":'<path d="M12 17v5"/><path d="M15 9.34V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H7.89"/><path d="m2 2 20 20"/><path d="M9 9v1.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h11"/>',"pen-line":'<path d="M13 21h8"/><path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/>',trash:'<path d="M10 11v6"/><path d="M14 11v6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',"chart-column":'<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',ellipsis:'<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',"sliders-horizontal":'<path d="M10 5H3"/><path d="M12 19H3"/><path d="M14 3v4"/><path d="M16 17v4"/><path d="M21 12h-9"/><path d="M21 19h-5"/><path d="M21 5h-7"/><path d="M8 10v4"/><path d="M8 12H3"/>',palette:'<path d="M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"/><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/>',"sun-moon":'<path d="M12 2v2"/><path d="M14.837 16.385a6 6 0 1 1-7.223-7.222c.624-.147.97.66.715 1.248a4 4 0 0 0 5.26 5.259c.589-.255 1.396.09 1.248.715"/><path d="M16 12a4 4 0 0 0-4-4"/><path d="m19 5-1.256 1.256"/><path d="M20 12h2"/>',type:'<path d="M12 4v16"/><path d="M4 7V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2"/><path d="M9 20h6"/>',"grid-3x3":'<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M3 15h18"/><path d="M9 3v18"/><path d="M15 3v18"/>',list:'<path d="M3 5h.01"/><path d="M3 12h.01"/><path d="M3 19h.01"/><path d="M8 5h13"/><path d="M8 12h13"/><path d="M8 19h13"/>',layers:'<path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"/><path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"/><path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"/>',copy:'<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',"share-2":'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" x2="15.42" y1="13.51" y2="17.49"/><line x1="15.41" x2="8.59" y1="6.51" y2="10.49"/>',eraser:'<path d="M21 21H8a2 2 0 0 1-1.42-.587l-3.994-3.999a2 2 0 0 1 0-2.828l10-10a2 2 0 0 1 2.829 0l5.999 6a2 2 0 0 1 0 2.828L12.834 21"/><path d="m5.082 11.09 8.828 8.828"/>',"circle-alert":'<circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/>',sparkles:'<path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"/><path d="M20 2v4"/><path d="M22 4h-4"/><circle cx="4" cy="20" r="2"/>',"clipboard-paste":'<path d="M11 14h10"/><path d="M16 4h2a2 2 0 0 1 2 2v1.344"/><path d="m17 18 4-4-4-4"/><path d="M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 1.793-1.113"/><rect x="8" y="2" width="8" height="4" rx="1"/>',images:'<path d="m22 11-1.296-1.296a2.4 2.4 0 0 0-3.408 0L11 16"/><path d="M4 8a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2"/><circle cx="13" cy="7" r="1" fill="currentColor"/><rect x="8" y="2" width="14" height="14" rx="2"/>',camera:'<path d="M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"/><circle cx="12" cy="13" r="3"/>',"scan-text":'<path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M7 8h8"/><path d="M7 12h10"/><path d="M7 16h6"/>',"message-square-text":'<path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"/><path d="M7 11h10"/><path d="M7 15h6"/><path d="M7 7h8"/>',"loader-circle":'<path d="M21 12a9 9 0 1 1-6.219-8.56"/>',zap:'<path d="M15.914 4a1.5 1.5 0 00-2.474-1.561l-9 9A1.5 1.5 0 005.5 14h4.002a.5.5 0 01.471.666L8.086 20a1.5 1.5 0 002.475 1.56l9-9A1.5 1.5 0 0018.5 10h-3.997a.5.5 0 01-.472-.667z"/>',"wifi-off":'<path d="M12 20h.01"/><path d="M8.5 16.429a5 5 0 0 1 7 0"/><path d="M5 12.859a10 10 0 0 1 5.17-2.69"/><path d="M19 12.859a10 10 0 0 0-2.007-1.523"/><path d="M2 8.82a15 15 0 0 1 4.177-2.643"/><path d="M22 8.82a15 15 0 0 0-11.288-3.764"/><path d="m2 2 20 20"/>',"calendar-clock":'<path d="M16 14v2.2l1.6 1"/><path d="M16 2v3"/><path d="M21 7.338V5a2 2 0 00-2-2H5a2 2 0 00-2 2v14a2 2 0 002 2h2.338"/><path d="M3 9h5.859"/><path d="M8 2v3"/><circle cx="16" cy="16" r="6"/>',"clock-3":'<circle cx="12" cy="12" r="10"/><path d="M12 6v6h4"/>',"arrow-right-left":'<path d="m16 3 4 4-4 4"/><path d="M20 7H4"/><path d="m8 21-4-4 4-4"/><path d="M4 17h16"/>',"rotate-ccw":'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',"list-plus":'<path d="M16 5H3"/><path d="M11 12H3"/><path d="M16 19H3"/><path d="M18 9v6"/><path d="M21 12h-6"/>',"external-link":'<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',house:'<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',heart:'<path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"/>',star:'<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/>',briefcase:'<path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><rect width="20" height="14" x="2" y="6" rx="2"/>',dumbbell:'<path d="M17.596 12.768a2 2 0 1 0 2.829-2.829l-1.768-1.767a2 2 0 0 0 2.828-2.829l-2.828-2.828a2 2 0 0 0-2.829 2.828l-1.767-1.768a2 2 0 1 0-2.829 2.829z"/><path d="m2.5 21.5 1.4-1.4"/><path d="m20.1 3.9 1.4-1.4"/><path d="M5.343 21.485a2 2 0 1 0 2.829-2.828l1.767 1.768a2 2 0 1 0 2.829-2.829l-6.364-6.364a2 2 0 1 0-2.829 2.829l1.768 1.767a2 2 0 0 0-2.828 2.829z"/><path d="m9.6 14.4 4.8-4.8"/>',lightbulb:'<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/>',"graduation-cap":'<path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/>',"book-open-text":'<path d="M12 5v16"/><path d="M16 13h2"/><path d="M16 9h2"/><path d="M20.001 19A2 2 0 0022 17V5a2 2 0 00-1.999-2L16 3.002A5 5 0 0012 5a5 5 0 00-4-2H4a2 2 0 00-2 2v12a2 2 0 001.999 2H8a5 5 0 014 2 5 5 0 014-2z"/><path d="M6 13h2"/><path d="M6 9h2"/>',coffee:'<path d="M10 2v2"/><path d="M14 2v2"/><path d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1"/><path d="M6 2v2"/>',bed:'<path d="M2 4v16"/><path d="M2 8h18a2 2 0 0 1 2 2v10"/><path d="M2 17h20"/><path d="M6 8v9"/>',utensils:'<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>',headphones:'<path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/>',plane:'<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/>',"flower-2":'<path d="M12 5a3 3 0 1 1 3 3m-3-3a3 3 0 1 0-3 3m3-3v1M9 8a3 3 0 1 0 3 3M9 8h1m5 0a3 3 0 1 1-3 3m3-3h-1m-2 3v-1"/><circle cx="12" cy="8" r="2"/><path d="M12 10v12"/><path d="M12 22c4.2 0 7-1.667 7-5-4.2 0-7 1.667-7 5Z"/><path d="M12 22c-4.2 0-7-1.667-7-5 4.2 0 7 1.667 7 5Z"/>',wallet:'<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>',baby:'<path d="M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5"/><path d="M15 12h.01"/><path d="M19.38 6.813A9 9 0 0 1 20.8 10.2a2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1"/><path d="M9 12h.01"/>',dog:'<path d="M11.25 16.25h1.5L12 17z"/><path d="M16 14v.5"/><path d="M4.42 11.247A13.152 13.152 0 0 0 4 14.556C4 18.728 7.582 21 12 21s8-2.272 8-6.444a11.702 11.702 0 0 0-.493-3.309"/><path d="M8 14v.5"/><path d="M8.5 8.5c-.384 1.05-1.083 2.028-2.344 2.5-1.931.722-3.576-.297-3.656-1-.113-.994 1.177-6.53 4-7 1.923-.321 3.651.845 3.651 2.235A7.497 7.497 0 0 1 14 5.277c0-1.39 1.844-2.598 3.767-2.277 2.823.47 4.113 6.006 4 7-.08.703-1.725 1.722-3.656 1-1.261-.472-1.855-1.45-2.239-2.5"/>',pencil:'<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/>',info:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',hourglass:'<path d="M5 22h14"/><path d="M5 2h14"/><path d="M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22"/><path d="M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2"/>',"calendar-days":'<path d="M8 2v3"/><path d="M16 2v3"/><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/><path d="M8 13h.01"/><path d="M12 13h.01"/><path d="M16 13h.01"/><path d="M8 17h.01"/><path d="M12 17h.01"/><path d="M16 17h.01"/>',"square-check":'<rect width="18" height="18" x="3" y="3" rx="2"/><path d="m9 12 2 2 4-4"/>',smile:'<circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" x2="9.01" y1="9" y2="9"/><line x1="15" x2="15.01" y1="9" y2="9"/>',"list-checks":'<path d="M13 5h8"/><path d="M13 12h8"/><path d="M13 19h8"/><path d="m3 17 2 2 4-4"/><path d="m3 7 2 2 4-4"/>',package:'<path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z"/><path d="M12 22V12"/><polyline points="3.29 7 12 12 20.71 7"/><path d="m7.5 4.27 9 5.15"/>',receipt:'<path d="M12 17V7"/><path d="M16 8h-6a2 2 0 0 0 0 4h4a2 2 0 0 1 0 4H8"/><path d="M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z"/>'};var ao=(i,t="")=>d`<svg class="i ${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${$t(pt[i]||pt.star||"")}</svg>`,Br=3e4,Hr="Uma mem\xF3ria s\xF3, da casa, compartilhada por todos os apps: o que voc\xEA escreve aqui a IA lembra em toda conversa, em qualquer um deles.";function Vr(i){let t=/^(\d{4})-(\d\d)-(\d\d)T(\d\d):(\d\d)/.exec(i&&i.em||"");return[t?`${t[3]}/${t[2]}/${t[1]} ${t[4]}:${t[5]}`:"",i&&i.app,i&&i.quem].filter(Boolean).join(" \xB7 ")}var Ai=`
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
`,Mi=i=>class extends i{_memoriaIaLoad(t=Date.now()){this._memIaAt&&t-this._memIaAt<Br||(this._memIaAt=t,this._memIa===void 0&&(this._memIa=null),this._memoriaIaDo("get"))}async _memoriaIaDo(t,e={}){try{let a=await this._memoriaIaCall(t,e);this._memIa={lista:Array.isArray(a&&a.lista)?a.lista:[],max:a&&a.max||60}}catch(a){return t!=="get"&&this._showToast(a&&a.message||"N\xE3o consegui salvar"),!1}return this.requestUpdate(),!0}async _memoriaIaAdd(){let t=this.renderRoot&&this.renderRoot.querySelector("#mem-ia-texto");t&&await this._memoriaIaDo("add",{texto:t.value})&&(t.value="",this._showToast("A IA vai lembrar"))}async _memoriaIaDel(t){await this._memoriaIaDo("del",{frase:t})&&this._showToast("Apagado da mem\xF3ria")}_renderMemoriaIa(){this._memoriaIaLoad();let t=this._memIa&&this._memIa.lista||[],e=this._casa?t.filter(a=>this._casa("mem",a.texto,a.app||"",a.quem||"")):t;return d`<div class="panel mem-ia" id="memoria-ia">
        ${this._secHead("sparkles","Mem\xF3ria da IA",Hr)}
        <div class="mem-campo">
          <label class="label" for="mem-ia-texto">${ao("star","lbl-ic")}O que lembrar</label>
          <textarea id="mem-ia-texto" rows="1" maxlength="240" placeholder="O café é sempre o da marca azul" aria-label="O que lembrar"></textarea>
        </div>
        <div class="ai-actions"><button class="btn nova" id="mem-ia-salvar" @click=${()=>this._memoriaIaAdd()}>${ao("plus")}Adicionar na memória</button></div>
        ${t.length>1&&this._buscaCampo?this._buscaCampo("mem","Procurar na mem\xF3ria",!e.length,"Nenhuma frase com isso."):v}
        ${e.length?d`<ul class="mem-lista">${e.map(a=>d`<li><span><b>${a.texto}</b><small>${Vr(a)}</small></span><button class="mem-del" tabindex="-1" aria-label="Apagar" @click=${()=>this._memoriaIaDel(a.id)}>${ao("trash")}</button></li>`)}</ul>`:v}
      </div>`}};var Ci=(i,t="")=>d`<svg class="i ${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${$t(pt[i]||pt.star||"")}</svg>`,Ut=i=>String(i??"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/\s+/g," ").trim(),Ei=`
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
  ::highlight(busca-rapida) { background-color: color-mix(in srgb, var(--rv-accent) 26%, var(--rv-surface)); color: inherit; text-decoration: underline 2px var(--rv-accent); text-underline-offset: 2px; }
`,oo=(i,t,e)=>typeof window<"u"&&typeof window.realcarBusca=="function"?window.realcarBusca(i,t,e):0,Ur=150,qi=i=>class extends i{_buscando(t){return!!this._busca&&!!Ut(this._busca[t])}_casa(t,...e){return this._buscando(t)?Ut(e.join(" ")).includes(Ut(this._busca[t])):!0}_buscaCampo(t,e,a=!1,o="Nada encontrado.",r=v){let s=this._busca&&this._busca[t]||"",n=d`<div class="busca-rapida">${Ci("search")}<input id=${`busca-${t}`} type="search" autocomplete="off" enterkeyhint="search" placeholder="Procurar" aria-label=${e}
          .value=${s} @input=${l=>this._busca={...this._busca||{},[t]:l.target.value}}
          @keydown=${l=>{l.key==="Escape"&&s&&(l.stopPropagation(),this._buscaLimpar(t))}} />
        ${s?d`<button type="button" class="busca-x" aria-label="Limpar a busca" @click=${()=>this._buscaLimpar(t)}>${Ci("x")}</button>`:v}</div>`;return d`${r===v?n:d`<div class="busca-linha">${n}${r}</div>`}
        ${a&&this._buscando(t)?d`<p class="busca-nada" role="status">${o}</p>`:v}`}_buscaLimpar(t){let e={...this._busca||{}};delete e[t],this._busca=e}_buscaSaiu(){this._busca&&Object.keys(this._busca).length&&(this._busca={}),clearTimeout(this._realceT),this._realceQ="",oo(null,"")}_realcarDepois(t=""){let e=Ut(t)?t:Object.values(this._busca||{}).find(a=>Ut(a))||"";if(clearTimeout(this._realceT),!Ut(e)){this._realceQ&&(this._realceQ="",oo(null,""));return}this._realceT=setTimeout(()=>{this._realceQ=e,oo(this.renderRoot,e)},Ur)}_buscaCartoes(t,e){let a=[...t.querySelectorAll(".panel")].filter(s=>!s.parentElement.closest(".panel")),o=!1,r=this._buscando(e)?Ut(this._busca[e]):"";for(let s of a)!r||Ut(s.textContent).includes(r)?(s.removeAttribute("data-busca-fora"),o=!0):s.setAttribute("data-busca-fora","");return o}};var io=(i,t="")=>d`<svg class="i ${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${$t(pt[i]||pt.star||"")}</svg>`,Wr=/(Q|More|Adding|Busy|Open|Shut)$|^(busy|err|erro|step|rec|shut|aberto|loading)$/,Pi=`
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
`,Ti=(i,t)=>JSON.stringify(t.map(e=>i?i[e]:void 0)),Oi=i=>class extends i{_guardaAbriu(){let t=this._form;if(!this._sheet||!t||!this._guardaSalvar(this._sheet)){this._guarda=null;return}let e=Object.keys(t).filter(a=>!Wr.test(a));this._guarda={sheet:this._sheet,chaves:e,sinal:Ti(t,e)},this._sair=!1}_mudou(){let t=this._guarda;return!!(t&&this._sheet===t.sheet&&this._form&&Ti(this._form,t.chaves)!==t.sinal)}_fechar(){if(this._mudou()){this._sair=!0,this.requestUpdate();return}this._closeSheet()}_guardaPop(){return this._guardaPula?(this._guardaPula=!1,this.requestUpdate(),!0):this._mudou()?this._sair?(this._sair=!1,this._guarda=null,!1):(this._guardaPula=!0,this._sair=!0,history.forward(),setTimeout(()=>{this._guardaPula&&(this._guardaPula=!1,this.requestUpdate())},800),!0):!1}_sairDescartar(){this._sair=!1,this._guarda=null,this._closeSheet()}async _sairSalvar(){this._sair=!1;let t=this._guardaSalvar(this._sheet);this.requestUpdate(),t&&typeof this[t]=="function"&&await this[t]()}_renderSair(){return!this._sair||!this._mudou()?v:d`<div class="sair-fundo" @click=${t=>{t.target===t.currentTarget&&(this._sair=!1,this.requestUpdate())}}>
        <div class="sair-caixa" role="alertdialog" aria-modal="true" aria-labelledby="sair-t">
          <div class="sair-cab"><span class="ic">${io("circle-alert")}</span><h2 id="sair-t">Salvar as mudanças?</h2></div>
          <p>Você mudou e ainda não salvou.</p>
          <div class="sair-bts">
            <button class="sair-descartar" @click=${()=>this._sairDescartar()}>${io("x")}Descartar</button>
            <button class="sair-salvar" @click=${()=>this._sairSalvar()}>${io("check")}Salvar</button>
          </div>
        </div>
      </div>`}};var Yr=":scope > .flabel, :scope > .flabel-row > .flabel";var ua=i=>(i||"").replace(/\s+/g," ").trim(),Jr="small, .pick-sub, .sub, .imp-sub, .badge, .count",ha=i=>ua([...i.childNodes].filter(t=>t.nodeType===3||t.nodeType===1&&!t.matches(Jr)).map(t=>t.textContent).join(" "));function Kr(i){let t=n=>n.closest(".field")===i&&!n.closest(".flabel, .flabel-row"),e=[...i.querySelectorAll(".eq-sel .eq-tx > b")].filter(t).map(ha).filter(Boolean);if(e.length)return e.length===1?e[0]:i.getAttribute("data-varios")||"V\xE1rios equipamentos";let a=[...i.querySelectorAll("input[type='checkbox']")].filter(n=>t(n)&&n.checked).map(n=>n.getAttribute("aria-label")||ha(n.closest(".row, li, label")||n)),o=[...i.querySelectorAll(".on, .sel, [aria-pressed='true'], [aria-checked='true'], [aria-selected='true']")].filter(n=>t(n)&&n.matches("button, [role='radio'], [role='checkbox'], [role='option'], .pick, .pk, .chip, .swatch, .sw")).map(n=>ha(n)||n.getAttribute("title")||n.getAttribute("aria-label")||"").concat([...i.querySelectorAll(".time-chip")].filter(t).map(ha)).concat(a).filter(Boolean);if(o.length)return[...new Set(o)].join(", ");let r=[...i.querySelectorAll("textarea, input:not([type='checkbox']):not([type='radio']):not([type='file']):not([type='hidden']):not([type='range']), select")].filter(t).map(n=>n.tagName==="SELECT"?(n.selectedOptions[0]||{}).textContent:(n.value||"").split(`
`)[0]).map(ua).filter(Boolean);return r.length?r.join(" "):[...i.querySelectorAll(".pickf .pf-v")].filter(t).map(n=>ua(n.textContent)).filter(n=>n&&!/^--/.test(n)).join(" at\xE9 ")||i.getAttribute("data-vazio")||""}var Xr=/^(notas?|observaç|lista|cor\b|fotos?|descriç|data|hora|dose|frequência|zona|duraç|pessoa|repetiç|categoria|opç)/i;function Zr(i){let t=ua(i);return/^categoria/i.test(t)?"Sem categoria":/^quem\b/i.test(t)?"Ningu\xE9m":Xr.test(t)?"Nenhuma":"Nenhum"}function so(i){if(!(!i||!i.querySelectorAll))for(let t of i.querySelectorAll(".sheet .field.dobravel")){let e=t.querySelector(Yr);if(!e)continue;let a=e.querySelector(".fl-val")?"":Kr(t)||Zr(e.textContent),o=a.length>48?a.slice(0,47)+"\u2026":a;o?e.getAttribute("data-val")!==o&&e.setAttribute("data-val",o):e.hasAttribute("data-val")&&e.removeAttribute("data-val")}}var zi="./fonts/barlow-400.woff2";var Ri="./fonts/barlow-500.woff2";var Fi="./fonts/barlow-600.woff2";var Ii="./fonts/barlow-condensed-500.woff2";var Di="./fonts/barlow-condensed-600.woff2";var Ni="./fonts/barlow-condensed-700.woff2";var Li="./fonts/caveat-var.woff2";var ji='system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',Bi=`"MM Barlow", ${ji}`,Hi=`"MM Barlow Condensed", ${ji}`,Vi='"MM Caveat", "Segoe Print", "Bradley Hand", cursive';function Ui(){if(document.getElementById("memoria-fonts"))return;let i=(e,a,o)=>`@font-face{font-family:"${e}";src:url(${JSON.stringify(a)}) format("woff2");font-weight:${o};font-style:normal;font-display:swap}`,t=document.createElement("style");t.id="memoria-fonts",t.textContent=[i("MM Barlow",zi,400),i("MM Barlow",Ri,500),i("MM Barlow",Fi,"600 900"),i("MM Barlow Condensed",Ii,500),i("MM Barlow Condensed",Di,600),i("MM Barlow Condensed",Ni,"700 900"),i("MM Caveat",Li,"400 700")].join(`
`),document.head.appendChild(t)}var Wi=te`
  :host {
    --rv-body: ${wt(Bi)};
    --rv-display: ${wt(Hi)};
    --mm-hand: ${wt(Vi)};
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
    :host(:not([full])) .sheet .grab {
      display: none;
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
`,Yi=te`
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
  
`;var Ji="https://github.com/diegozapella63",rn=[["CronologIA","cronologia-ha","calendar-days","Agenda da fam\xEDlia, rem\xE9dios, rotinas e placar."],["ResolvIA","resolvia-ha","list-checks","Listas de tarefas com prazos, pontos e repeti\xE7\xE3o."],["GerencIA","gerencia-ha","wallet","Finan\xE7as da casa: caixa, cart\xF5es e investimentos."],["InventarIA","inventario-ha","package","Invent\xE1rio da casa: c\xF4modos, itens e valores."],["EconomIA","economia-ha","receipt","Lista de compras com o melhor pre\xE7o perto de casa."],["MemorIA","memoria-ha","book-open","Cadernos de anota\xE7\xE3o que abrem na hora certa."],["OdisseIA","odisseia","clapperboard","Filmes, s\xE9ries e jogos: o que ver, jogar e onde."],["CorrerIA","correria-ha","message-circle","Pergunte e pe\xE7a a qualquer app, no chat ou no WhatsApp."]],ue=i=>d`<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${$t(pt[i]||pt.info)}</svg>`,nn=i=>d`<span class="ab-wm">${i.slice(0,-2)}<span>${i.slice(-2)}</span></span>`,Ki=(i,t,e)=>d`<a class=${e} href=${i} target="_blank" rel="noopener">${t}</a>`;function Xi({app:i,version:t}){return d`<div class="about">
    <div class="about-hero">
      <span class="ab-mark" aria-hidden="true">${ue("zap")}</span>
      <h2 class="ab-name">Correr<span>IA</span> Code</h2>
      <p class="ab-what">desenvolvimento de softwares</p>
      <p class="ab-tag">Feito na correria, rodado pela IA.</p>
    </div>

    <div class="panel about-why">
      <div class="mais-head"><span class="mais-ic" aria-hidden="true">${ue("hourglass")}</span><h2>Por que CorrerIA?</h2></div>
      <p>Porque eu sou um programador sem tempo: vivo na correria. Então eu uso a IA para rodar tudo isso aqui. Ela escreve, testa e publica; eu dou as ideias e reclamo dos botões tortos.</p>
    </div>

    <div class="panel">
      <div class="mais-head"><span class="mais-ic" aria-hidden="true">${ue("layers")}</span><h2>Os apps</h2></div>
      <ul class="about-apps" aria-label="Os apps">
        ${rn.map(([e,a,o,r])=>d`<li>
            ${Ki(`${Ji}/${a}`,d`<span class="mais-ic" aria-hidden="true">${ue(o)}</span>
                <span class="mb"><b class="ab-app">${nn(e)}${e===i?d`<em class="ab-here">Este app · v${t}</em>`:""}</b><span>${r}</span></span>
                ${ue("external-link")}`,`ab-row${e===i?" here":""}`)}
          </li>`)}
      </ul>
    </div>

    ${Ki(Ji,d`${ue("external-link")}Meu GitHub`,"btn primary ab-github")}
  </div>`}var Zi=te`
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
`;var ro="M8 0h20a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8L0 13V7z",ln="M9.7 10a2.7 2.7 0 1 0-5.4 0a2.7 2.7 0 1 0 5.4 0z";function Qi(i,t=new Date){let e=i.filter(o=>o.id!=="grafite"),a=Math.floor(Date.UTC(t.getFullYear(),t.getMonth(),t.getDate())/864e5);return e[(a%e.length+e.length)%e.length]}function Gi({theme:i,onTheme:t,icon:e}){return d`<div class="seg themes" role="radiogroup" aria-label="Tema">
    ${[["auto","Sistema","smartphone"],["light","Claro","sun"],["dark","Escuro","moon"]].map(([a,o,r])=>d`<button type="button" class=${i===a?"on":""} role="radio" aria-checked=${i===a?"true":"false"} @click=${()=>t(a)}>${e(r)}<span>${o}</span></button>`)}
  </div>`}function ts({palette:i,value:t,onPick:e}){return d`<div class="tag-swatches" role="radiogroup" aria-label="Cor do app">
    ${i.map(a=>d`<button type="button" class="tsw ${t===a.id?"on":""}" role="radio" aria-checked=${t===a.id?"true":"false"} style="--a:${a.fill}" @click=${()=>e(a.id)}>
        <svg viewBox="-5 -5 40 30" aria-hidden="true"><path class="sw-ring" d=${ro}></path><path class="sw-gap" d=${ro}></path><path class="sw-fill" d=${ro+ln}></path><path class="sw-check" d="m14.6 10.3 3.2 3.2 6.5-6.9"></path></svg>
        <span>${a.label}</span>
      </button>`)}
  </div>`}var es=`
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
`;var cn="(min-width: 1000px)";function as(i,t=""){if(!i.touches||i.touches.length!==1||window.matchMedia&&window.matchMedia(cn).matches)return null;let e=i.touches[0];if(e.clientX<24||e.clientX>window.innerWidth-24)return null;let a=`input, textarea, select, [contenteditable], .grip, [data-noswipe]${t?`, ${t}`:""}`;for(let o of i.composedPath()){if(o===i.currentTarget)break;if(!(o instanceof Element))continue;if(o.matches(a))return null;let r=getComputedStyle(o);if((r.overflowX==="auto"||r.overflowX==="scroll")&&o.scrollWidth>o.clientWidth+2)return null}return{x:e.clientX,y:e.clientY,at:Date.now()}}function os(i,t){if(!t||!i.changedTouches||!i.changedTouches.length)return 0;let e=i.changedTouches[0],a=e.clientX-t.x,o=e.clientY-t.y;return Math.abs(a)<70||Math.abs(a)<Math.abs(o)*2||Date.now()-t.at>800?0:a<0?1:-1}async function no(i,t,e){for(let o=0;o<30&&i._view().name!==t;o++)await new Promise(r=>setTimeout(r,16));await i.updateComplete;let a=i.renderRoot.querySelector("main > .page, main > section");!a||!a.animate||window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches||a.animate([{opacity:0,transform:`translateX(${e>0?40:-40}px)`},{opacity:1,transform:"none"}],{duration:280,easing:"cubic-bezier(0.2, 0.8, 0.2, 1)"})}var ct={quick:!1,editing:null,menu:!1,fonte:""},ma=()=>Object.assign(ct,{quick:!1,editing:null,menu:!1}),rs=()=>!!(ct.quick||ct.editing||ct.menu),is=()=>typeof matchMedia=="function"&&matchMedia("(hover: none) and (pointer: coarse)").matches,oe=6;function ns(i){let t=Array.from(i&&i.clipboardData&&i.clipboardData.files||[]).filter(e=>/^image\//.test(e.type)||e.type==="application/pdf");return t.length?(i.preventDefault(),ct.fonte||(ct.fonte="arquivo"),t):null}async function fa(i,t=[]){let e=t.slice(),a=r=>new Promise((s,n)=>{let l=new FileReader;l.onload=()=>s(String(l.result).split(",")[1]||""),l.onerror=()=>n(l.error),l.readAsDataURL(r)}),o=[];for(let r of Array.from(i||[])){let s=r.type==="application/pdf"||/\.pdf$/i.test(r.name||"");if(!s&&r.type&&!/^image\//.test(r.type)){o.push("Escolha uma foto ou um PDF.");continue}if(e.length>=oe){o.push(`At\xE9 ${oe} arquivos por mensagem.`);break}if(s){if(r.size>15*1024*1024){o.push("Arquivo grande demais (at\xE9 15 MB).");continue}e.push({nome:r.name||"arquivo.pdf",pdf:!0,mime:"application/pdf",data:await a(r),url:""});continue}try{let n=await createImageBitmap(r,{imageOrientation:"from-image"}),l=Math.min(1,1600/Math.max(n.width,n.height)),c=document.createElement("canvas");c.width=Math.max(1,Math.round(n.width*l)),c.height=Math.max(1,Math.round(n.height*l));let p=c.getContext("2d");p.fillStyle="#fff",p.fillRect(0,0,c.width,c.height),p.drawImage(n,0,0,c.width,c.height),n.close&&n.close();let h=await new Promise(u=>c.toBlob(u,"image/jpeg",.86));e.push({nome:r.name||`Foto ${e.length+1}.jpg`,pdf:!1,mime:"image/jpeg",data:await a(h),url:URL.createObjectURL(h)})}catch{o.push("N\xE3o deu para abrir esta foto. Use JPG ou PNG.")}}return{files:e,error:o[0]||""}}function dn(i,t=[]){try{let e=JSON.parse(localStorage.getItem(`${i}-perguntas`)||"null");if(Array.isArray(e))return e.filter(a=>typeof a=="string"&&a.trim())}catch{}return t}function ss(i,t){try{t==null?localStorage.removeItem(`${i}-perguntas`):localStorage.setItem(`${i}-perguntas`,JSON.stringify(t))}catch{}}function ls(i){try{let t=JSON.parse(localStorage.getItem(`${i}-perguntas-fechadas`)||"[]");return new Set(Array.isArray(t)?t:[])}catch{return new Set}}function pn(i,t){let e=ls(i);e.has(t)?e.delete(t):e.add(t);try{localStorage.setItem(`${i}-perguntas-fechadas`,JSON.stringify([...e]))}catch{}}function cs({lit:i,icon:t,app:e="",messages:a=[],draft:o="",busy:r=!1,error:s="",voice:n=null,examples:l=[],models:c=[],files:p=[],onDraft:h,onSend:u,onMic:w,onMicCancel:f,onAction:g,onAll:$,onClear:T,onClose:C,onAttach:M=null,onFileRemove:K=()=>{},onRedraw:V=()=>{}}){let{html:j,nothing:W}=i,X=()=>{let O=(o||"").trim();(O||p.length)&&!r&&u(O)},ot=e?dn(e,l):l,S=O=>(Object.assign(ct,O),V()),_=O=>{S({quick:!1}),u(O)},y=()=>{let O=ct.editing;if(O){let D=I=>{let B=(O.draft||"").trim(),U=I&&I.closest(".chat-ed-new")&&I.closest(".chat-ed-new").querySelector("input");U&&(U.value=""),B&&S({editing:{list:[...O.list,B],draft:""}})},R=ls(e),J=(I,B,U,nt="")=>j`<button type="button" class="chat-ed-h chat-ed-dobra ${nt}" data-dobra=${I} aria-expanded=${R.has(I)?"false":"true"} @click=${()=>(pn(e,I),S({}))}>${t(B)}<span>${U}</span><span class="chat-ed-seta">${t("chevron-down")}</span></button>`;return j`<div class="chat-ed">
        ${J("prontas","pencil",`Perguntas prontas (${O.list.length})`)}
        ${R.has("prontas")?W:j`${O.list.map((I,B)=>j`<div class="chat-ed-row">
            <textarea class="chat-ed-txt" rows=${Math.min(4,Math.max(1,Math.ceil(I.length/32)))} maxlength="120" data-size="off" enterkeyhint="done" aria-label=${`Mudar \u201C${I}\u201D`} .value=${I}
              @input=${U=>O.list[B]=U.target.value} @keydown=${U=>{U.key==="Enter"&&!U.isComposing&&U.keyCode!==229&&(U.preventDefault(),U.target.blur())}}></textarea>
            <button type="button" class="icon-btn" aria-label=${`Tirar \u201C${I}\u201D`} @click=${()=>S({editing:{...O,list:O.list.filter((U,nt)=>nt!==B)}})}>${t("x")}</button></div>`)}
        <div class="chat-ed-new">
          <input type="text" maxlength="120" .value=${O.draft||""} placeholder="Nova pergunta" aria-label="Nova pergunta" enterkeyhint="done"
            @input=${I=>O.draft=I.target.value} @keydown=${I=>{I.key==="Enter"&&!I.isComposing&&I.keyCode!==229&&(I.preventDefault(),D(I.target))}} />
          <button type="button" class="btn nova sm" @click=${I=>D(I.currentTarget)}>${t("plus")}Adicionar</button>
        </div>`}
        ${(I=>I.length?j`${J("mais","sparkles",`Mais perguntas (${I.length})`,"chat-ed-mais")}
          ${R.has("mais")?W:I.map(B=>j`<button type="button" class="chat-ed-row chat-ed-modelo" aria-label=${`P\xF4r \u201C${B}\u201D`} @click=${()=>S({editing:{...O,list:[...O.list,B]}})}><span>${B}</span><span class="chat-ed-mais-ic">${t("plus")}</span></button>`)}`:W)(c.filter((I,B)=>c.indexOf(I)===B&&!O.list.includes(I)))}
        <div class="chat-ed-acts">
          <button type="button" class="btn outline sm" @click=${()=>(ss(e,null),S({editing:{list:l.slice(),draft:""}}))}>${t("rotate-ccw")}Padrão</button>
          <button type="button" class="btn primary sm" @click=${()=>{let I=O.list.map(B=>String(B||"").trim()).filter(Boolean).concat((O.draft||"").trim()?[(O.draft||"").trim()]:[]);ss(e,I.join(`
`)===l.join(`
`)?null:I),S({editing:null})}}>${t("check")}Pronto</button>
        </div>
      </div>`}return j`<div class="chat-ex">${ot.map(D=>j`<button type="button" class="pick" @click=${()=>_(D)}>${t("sparkles")}<span>${D}</span></button>`)}</div>
      ${e?j`<button type="button" class="text-btn chat-ed-open" @click=${()=>S({editing:{list:ot.slice(),draft:""}})}>${t("pencil")}Editar perguntas</button>`:W}`},q=(O,D,R,J)=>j`<div class="chat-act ${R.state||"todo"}">
    <span class="chat-act-ic">${t(R.state==="done"?"check":R.state==="failed"?"circle-alert":R.icon||"sparkles")}</span>
    <span class="chat-act-tx">${R.label}${R.note?j`<small>${R.note}</small>`:W}</span>
    ${R.state==="done"?j`<span class="chat-act-ok">Feito</span>`:R.state==="doing"?j`<span class="chat-act-ok">…</span>`:j`<button type="button" class="btn primary sm" @click=${()=>g(D,J)}>${t(R.state==="failed"?"rotate-ccw":"check")}${R.state==="failed"?"Tentar de novo":"Fazer"}</button>`}
  </div>`,A=(O,D)=>{let R=(O.actions||[]).filter(I=>I.state!=="done"&&I.state!=="doing").length,J=O.role==="user"&&Array.isArray(O.anexos)?O.anexos:[];return j`<div class="chat-msg ${O.role==="user"?"me":"ia"}">
      ${O.text||J.length?j`<div class="chat-bubble">${J.map(I=>j`<span class="chat-arq">${t("paperclip")}${I}</span>`)}${O.text||""}</div>`:W}
      ${(O.actions||[]).length?j`<div class="chat-acts">
            ${O.actions.map((I,B)=>q(O,D,I,B))}
            ${R>1?j`<button type="button" class="btn outline sm chat-all" @click=${()=>$(D)}>${t("check")}Fazer todas (${R})</button>`:W}
          </div>`:W}
    </div>`},x=n&&n.on,k=!!M&&!x,F=k&&ct.menu,z=O=>(S({menu:!1,fonte:O}),M(O)),L=!!(n&&n.ready)&&(x||!(o||"").trim()&&!p.length),H=!!(n&&n.ready)&&!x&&p.length>0&&!(o||"").trim();return j`<div class="chat">
    <div class="chat-head">
      <span class="chat-title">${t("message-circle")}Conversa</span>
      ${a.length?j`<button type="button" class="text-btn chat-nova" aria-label="Nova conversa" @click=${()=>T()}>${t("plus")}<span>Nova conversa</span></button>`:W}
      <button type="button" class="icon-btn" tabindex="-1" aria-label="Fechar" @click=${()=>C()}>${t("x")}</button>
    </div>
    <div class="chat-log">
      ${a.length?a.map(A):ot.length||e?j`<div class="chat-empty">${y()}</div>`:W}
      ${r?j`<div class="chat-msg ia"><div class="chat-bubble typing"><i></i><i></i><i></i></div></div>`:W}
      ${s?j`<div class="chat-error">${t("circle-alert")}<span>${s}</span></div>`:W}
    </div>
    ${a.length&&(ct.quick||ct.editing)?j`<div class="chat-quick">${y()}</div>`:W}
    ${F?j`<div class="chat-menu" role="menu">
          <button type="button" class="chat-op" role="menuitem" @click=${()=>z("camera")}>${t("camera")}Tirar foto</button>
          <button type="button" class="chat-op" role="menuitem" @click=${()=>z("fotos")}>${t("images")}Escolher fotos</button>
          <button type="button" class="chat-op" role="menuitem" @click=${()=>z("arquivo")}>${t("file-text")}Escolher arquivo</button>
        </div>`:W}
    ${p.length?j`<div class="chat-files">${p.map((O,D)=>j`<div class="chat-file">${O.pdf?j`<span class="chat-pdf">${t("file-text")}</span>`:j`<img src=${O.url} alt="" width="36" height="36" decoding="async" />`}<span class="chat-file-n">${O.nome}</span><button type="button" class="icon-btn" aria-label=${`Tirar ${O.nome}`} @click=${()=>K(D)}>${t("x")}</button></div>`)}${k&&p.length<oe?j`<button type="button" class="chat-mais" @click=${()=>M(ct.fonte||"fotos")}>${t("plus")}<span>Adicionar mais</span></button>`:W}</div>`:W}
    <form class="chat-input" @submit=${O=>(O.preventDefault(),X())}>
      ${k?j`<button type="button" class="icon-btn chat-clip ${F?"on":""}" aria-label="Anexar" title="Anexar" aria-expanded=${F?"true":"false"} ?disabled=${r} @click=${()=>S({menu:!ct.menu,quick:!1,editing:null})}>${t("paperclip")}<span class="cb-n">Anexar</span></button>`:W}
      ${x&&f?j`<button type="button" class="icon-btn chat-cancel" aria-label="Cancelar: não enviar o que falei" title="Cancelar" @click=${()=>f()}>${t("x")}<span class="cb-n">Cancelar</span></button>`:W}
      <textarea rows="1" data-size="off" .value=${o} placeholder=${x?"Ouvindo\u2026":"Pergunte o que quiser"} aria-label="Mensagem para a IA" ?disabled=${x}
        enterkeyhint=${is()?"enter":"send"}
        @input=${O=>h(O.target.value)}
        @keydown=${O=>{O.key==="Enter"&&!O.shiftKey&&!O.isComposing&&O.keyCode!==229&&!is()&&(O.preventDefault(),X())}}></textarea>
      ${a.length&&(ot.length||e)&&!x&&!p.length?j`<button type="button" class="icon-btn chat-qbtn ${ct.quick||ct.editing?"on":""}" aria-label="Perguntas prontas" aria-expanded=${ct.quick||ct.editing?"true":"false"} title="Perguntas prontas" @click=${()=>S({quick:!(ct.quick||ct.editing),editing:null,menu:!1})}>${t("sparkles")}<span class="cb-n">Perguntas prontas</span></button>`:W}
      ${H?j`<button type="button" class="icon-btn chat-mic chat-falar2" aria-label="Falar: junto com os arquivos" title="Falar" ?disabled=${r||n.starting} @click=${()=>w()}>${t("mic")}<span class="cb-n">Falar</span></button>`:W}
      ${L?j`<button type="button" class="icon-btn chat-mic ${x?"on":""}" aria-label=${x?"Pronto: enviar o que falei":"Falar"} ?disabled=${r||n.starting} @click=${()=>w()}>${t(x?"check":"mic")}<span class="cb-n">${x?"Pronto":"Falar"}</span></button>`:j`<button type="submit" class="icon-btn chat-send" aria-label="Enviar" ?disabled=${r||x||!((o||"").trim()||p.length)}>${t("send")}<span class="cb-n">Enviar</span></button>`}
    </form>
  </div>`}var ds=`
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
`;var ps=["dom","seg","ter","qua","qui","sex","s\xE1b"],hs={mensagem:"Mensagens",fotos:"Fotos",sugestao:"Sugest\xF5es",conversa:"Conversa"},us={erro:"erro",cota:"sem cota",formato:"resposta fora do formato"},Wt=i=>String(i).padStart(2,"0"),lo=i=>`${i.getFullYear()}-${Wt(i.getMonth()+1)}-${Wt(i.getDate())}`,ga=i=>{let[t,e,a]=i.split("-").map(Number);return new Date(t,e-1,a)},gs=i=>String(Math.round(i*10)/10).replace(".",","),ms=i=>i>=1e3?`${gs(i/1e3)} mil`:String(Math.round(i||0)),fs=i=>`${i} ${i===1?"chamada":"chamadas"}`,hn=(i,t={})=>t[i]||(i||"").replace(/^ai_task\./,"").replace(/_/g," ")||"padr\xE3o do Home Assistant",un=(i,t)=>{let e=new Date(i);if(!Number.isFinite(e.getTime()))return"";let a=`${Wt(e.getHours())}:${Wt(e.getMinutes())}`;return lo(e)===lo(t)?`hoje ${a}`:`${Wt(e.getDate())}/${Wt(e.getMonth()+1)} ${a}`},ba=(i,t)=>d`<a href=${i} target="_blank" rel="noopener">${t}</a>`,mn=[[/google|gemini/,()=>d`Gemini: consumo e cota no ${ba("https://aistudio.google.com/","Google AI Studio")}, em Dashboard › Usage (o site é em inglês); o saldo dos créditos, em Billing.`],[/openai|chatgpt|gpt/,()=>d`OpenAI: consumo e custo em ${ba("https://platform.openai.com/usage","platform.openai.com/usage")}.`],[/anthropic|claude/,()=>d`Claude: consumo e custo no ${ba("https://platform.claude.com/usage","Claude Console")}; o saldo dos créditos, em ${ba("https://platform.claude.com/settings/billing","Billing")}.`]];function fn(i,t={}){let e=i.map(o=>`${o} ${t[o]||""}`).join(" ").toLowerCase(),a=mn.filter(([o])=>o.test(e));return a.length?a.map(([,o])=>d`<p class="uso-note">${o()}</p>`):d`<p class="uso-note">O consumo exato fica no painel do provedor da IA.</p>`}function bs({u:i,day:t,onDay:e,head:a,app:o,using:r="",names:s={}}){if(!i||!i.hoje)return d`<div class="panel uso-panel" id="uso-ia">${a}<p class="panel-lead">Carregando…</p></div>`;let n=new Date,l=lo(n),c=C=>C.cota?d`<span class="s alert">${C.cota} ${C.cota>1?"vezes":"vez"} sem cota</span>`:C.erros?d`<span class="s alert">${C.erros} com erro</span>`:d`<span class="s">≈ ${ms(C.tokens)} tokens</span>`,p=(C,M)=>d`<div class="uso-tile"><span class="k">${C}</span><span class="v">${M.chamadas||0}</span>${c(M)}</div>`,h=i.dias||[],u=Math.max(1,...h.map(C=>C.chamadas||0)),w=h.find(C=>C.dia===t)||h.find(C=>C.dia===l)||{dia:l,chamadas:0,erros:0,cota:0},f=C=>C.dia===l?"hoje":ps[ga(C.dia).getDay()],g=i.semana&&i.semana.tipos||{},$=[...Object.keys(i.mes&&i.mes.ias||{}),...Object.keys(i.semana&&i.semana.ias||{}),...[].concat(r)].filter(Boolean),T=i.ultimas||[];return d`<div class="panel uso-panel" id="uso-ia">
    ${a}
    <div class="uso-tiles">${p("Hoje",i.hoje)}${p("7 dias",i.semana)}${p("Este m\xEAs",i.mes)}</div>
    <div class="uso-chart" role="group" aria-label="Chamadas de IA nos últimos 7 dias">
      ${h.map(C=>{let M=C.chamadas?Math.max(4,Math.round(C.chamadas/u*100)):0;return d`<button type="button" class="uso-bar ${C.dia===l?"today":""}" aria-pressed=${C.dia===w.dia?"true":"false"} aria-label="${f(C)}: ${fs(C.chamadas)}" @click=${()=>e(C.dia)}><i style="height:${M}%"></i></button>`})}
    </div>
    <div class="uso-days" aria-hidden="true">${h.map(C=>d`<span>${f(C)}</span>`)}</div>
    <p class="uso-cap" aria-live="polite">${w.dia===l?"Hoje":`${ps[ga(w.dia).getDay()]}, ${Wt(ga(w.dia).getDate())}/${Wt(ga(w.dia).getMonth()+1)}`}: <b>${fs(w.chamadas)}</b>${w.erros?`, ${w.erros} com erro`:""}${w.cota?`, ${w.cota} sem cota`:""}.</p>
    ${Object.keys(g).length?d`<ul class="uso-kinds">${Object.keys(g).sort((C,M)=>g[M]-g[C]).map(C=>d`<li>${hs[C]||C} <b>${g[C]}</b></li>`)}</ul>`:v}
    <details class="uso-last">
      <summary><svg class="uso-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" /><path d="M3 3v5h5" /><path d="M12 7v5l4 2" /></svg><span>Últimas chamadas${T.length?` (${T.length})`:""}</span><svg class="uso-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg></summary>
      <ul>
        ${T.length?T.map(C=>d`<li><b>${hs[C.tipo]||C.tipo}</b><span>${hn(C.ia,s)}</span>${us[C.resultado]?d`<span class="r-err">${us[C.resultado]}</span>`:v}
                <span class="t">${gs(C.segundos)} s · ≈ ${ms(C.tokens)} tokens${C.imagens?` \xB7 ${C.imagens} ${C.imagens>1?"imagens":"imagem"}`:""} · ${un(C.quando,n)}</span></li>`):d`<li>Nenhuma chamada ainda.</li>`}
      </ul>
    </details>
    ${fn($,s)}
  </div>`}var vs=`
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
`;var me=class{constructor(t){this.onLevel=t,this.chunks=[],this.length=0,this.rate=16e3}async start(){let t=navigator.mediaDevices;if(!t||!t.getUserMedia)throw Object.assign(new Error("no_api"),{name:"NoApi"});this.stream=await t.getUserMedia({audio:{channelCount:1,echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}});let e=window.AudioContext||window.webkitAudioContext;try{this.ctx=new e({sampleRate:16e3})}catch{this.ctx=new e}this.ctx.state==="suspended"&&await this.ctx.resume().catch(()=>{}),this.rate=this.ctx.sampleRate,this.src=this.ctx.createMediaStreamSource(this.stream),this.node=this.ctx.createScriptProcessor(4096,1,1),this.node.onaudioprocess=a=>{let o=a.inputBuffer.getChannelData(0);this.chunks.push(new Float32Array(o)),this.length+=o.length;let r=0;for(let s=0;s<o.length;s+=4)r+=o[s]*o[s];this.onLevel&&this.onLevel(Math.min(1,Math.sqrt(r/(o.length/4))*5))},this.src.connect(this.node),this.node.connect(this.ctx.destination)}seconds(){return this.length/this.rate}stop(){this._close();let t=new Float32Array(this.length),e=0;for(let s of this.chunks)t.set(s,e),e+=s.length;this.chunks=[];let a=this.rate/16e3,o=Math.floor(t.length/a),r=new Int16Array(o);for(let s=0;s<o;s++){let n=Math.floor(s*a),l=Math.max(n+1,Math.min(t.length,Math.floor((s+1)*a))),c=0;for(let h=n;h<l;h++)c+=t[h];let p=Math.max(-1,Math.min(1,c/(l-n)));r[s]=p<0?p*32768:p*32767}return r}cancel(){this._close(),this.chunks=[],this.length=0}_close(){try{this.node&&(this.node.onaudioprocess=null),this.src&&this.src.disconnect(),this.node&&this.node.disconnect()}catch{}if(this.stream)for(let t of this.stream.getTracks())t.stop();this.ctx&&this.ctx.state!=="closed"&&this.ctx.close().catch(()=>{}),this.stream=null,this.node=null,this.src=null}};function va(i){let t=i&&i.name||"";return t==="NotAllowedError"||t==="SecurityError"?"O microfone est\xE1 bloqueado. Permita o microfone para o Home Assistant (no navegador, no cadeado ao lado do endere\xE7o; no app do celular, nas permiss\xF5es do app Home Assistant) e tente de novo.":t==="NotFoundError"||t==="OverconstrainedError"?"N\xE3o achei um microfone neste aparelho.":t==="NotReadableError"?"O microfone est\xE1 sendo usado por outro app. Feche o outro e tente de novo.":t==="NoApi"?window.isSecureContext===!1?"Aqui, o microfone s\xF3 funciona num endere\xE7o seguro (https), como o do Home Assistant Cloud ou o seu endere\xE7o externo. Neste endere\xE7o (http), o celular e o navegador n\xE3o deixam usar o microfone, nem no app do Home Assistant.":"Este navegador n\xE3o deixa usar o microfone aqui.":`N\xE3o consegui abrir o microfone (${i&&i.message||t||"erro"}).`}var xs=(i,t="")=>d`<svg class="i ${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${$t(pt[i]||pt.notebook)}</svg>`,ws="memoria-conversa",_s=i=>String(i).padStart(2,"0"),gn=i=>{let t=new Date(i);return`${t.getFullYear()}-${_s(t.getMonth()+1)}-${_s(t.getDate())}`},ys=i=>class extends i{_chatState(){if(!this._chat){let t=[];try{t=JSON.parse(sessionStorage.getItem(ws)||"[]")}catch{}this._chat={messages:Array.isArray(t)?t:[],draft:"",busy:!1,error:"",rec:null,files:[]}}return this._chat}_setChat(t){if(this._chat={...this._chatState(),...t},"messages"in t)try{sessionStorage.setItem(ws,JSON.stringify(this._chat.messages.slice(-30)))}catch{}this.requestUpdate()}_renderChatBtn(){return!this._aiOn()||!this.api||!this.api.chat?v:d`<button class="mic-top chat-top" aria-label="Conversar com a IA" title="Conversar com a IA" @click=${()=>this._openChat()}>${xs("message-circle")}<span class="top-lbl">Conversar</span></button>`}_openChat(){this._haptic("light"),ma(),this._colar||(this._colar=t=>{let e=this._chatState();if(this._sheet!=="chat"||e.busy||e.rec)return;let a=ns(t);a&&this._chatAddFiles(a)},document.addEventListener?.("paste",this._colar)),this._openSheet("chat",{}),this._chatScroll=!0,this.updateComplete.then(()=>{let t=this.renderRoot.querySelector(".chat-input textarea");t&&window.matchMedia&&window.matchMedia("(hover: hover) and (pointer: fine)").matches&&t.focus()})}_renderChatSheet(){let t=this._chatState(),e=this._voice||{};return cs({lit:{html:d,nothing:v},icon:xs,app:"memoria",onRedraw:()=>this.requestUpdate(),messages:t.messages,draft:t.draft,busy:t.busy,error:t.error,voice:{ready:!!e.ready&&this._micOk(),on:t.rec==="on",starting:t.rec==="starting"},examples:this._chatExamples(),models:this._chatModels(),onDraft:a=>this._setChat({draft:a}),onSend:a=>this._chatSend(a),onMic:()=>this._chatMic(),onMicCancel:()=>this._chatMicCancel(),onAction:(a,o)=>this._chatDo(a,o),onAll:a=>this._chatDoAll(a),onClear:()=>this._setChat({messages:[],error:""}),onClose:()=>this._closeSheet(),files:t.files||[],onAttach:a=>this._chatAttach(a),onFileRemove:a=>this._setChat({files:(t.files||[]).filter((o,r)=>r!==a)})})}_chatAttach(t){if(t==="camera")return this._openCamera({chat:!0});let e=document.createElement("input");e.type="file",e.accept=t==="fotos"?"image/*":"image/*,application/pdf",e.multiple=!this._isHaAndroid(),e.style.display="none",e.addEventListener("change",()=>{let a=Array.from(e.files||[]);e.remove(),a.length&&this._chatAddFiles(a)}),document.body.appendChild(e),e.click()}async _chatAddFiles(t){let{files:e,error:a}=await fa(t,this._chatState().files||[]);this._setChat({files:e,error:a}),this._chatScroll=!0}_chatAddShots(t){let e=this._chatState().files||[],a=[...e,...t.map((o,r)=>({nome:`Foto ${e.length+r+1}.jpg`,pdf:!1,mime:o.mime||"image/jpeg",data:o.data,url:o.url}))];this._setChat({files:a.slice(0,oe),error:a.length>oe?`At\xE9 ${oe} arquivos por mensagem.`:""}),this._sheet!=="chat"&&this._openChat()}_micOk(){return!!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia)}_chatPool(){return["O que abre agora?","O que eu anotei esta semana?","Quais blocos s\xE3o meus?","Qual foi a \xFAltima coisa que eu anotei?","O que abre amanh\xE3 de manh\xE3?","Procura um telefone nas minhas anota\xE7\xF5es","O que eu anotei ontem?","Quais folhas t\xEAm hor\xE1rio hoje?","Quais blocos abrem \xE0 noite?","Lista os blocos por categoria","Quantas folhas tem cada bloco?","Quais blocos est\xE3o arquivados?","Escreve um resumo da semana","O que ficou sem marcar nas minhas listas?","Transforma a \xFAltima folha numa lista de tarefas","Junta as listas das minhas anota\xE7\xF5es numa s\xF3","Quais assuntos aparecem mais nas minhas anota\xE7\xF5es?","O que eu anotei este m\xEAs?","Quais anota\xE7\xF5es viram tarefas?","Cria uma folha com as ideias desta conversa","O que abre no fim de semana?","Quais blocos s\xE3o da casa toda?","Resume cada bloco em uma frase","Quais s\xE3o as anota\xE7\xF5es mais antigas?","Quais blocos est\xE3o parados h\xE1 mais tempo?","Organiza as anota\xE7\xF5es desta semana"]}_chatExamples(){let t=this._chatOpenBlock(),e=t?[`Resuma o bloco ${et(t.name,24)}`,"O que eu anotei de mais importante?"]:[];return[...new Set([...e,...this._chatPool()])].slice(0,6)}_chatModels(){let t=this._chatExamples();return this._chatPool().filter(e=>!t.includes(e)).slice(0,20)}_chatOpenBlock(){let t=this._view();return t.name==="block"?this._block(t.id):t.name==="now"&&this._pad?this._block(this._pad.block):null}_chatScreen(){let t=this._view(),e=()=>{if(!this._pad)return"";let a=this._pagesOf(this._pad.block),o=this._pad.page!=="new"?this._page(this._pad.page):null;return o?`, na folha ${a.indexOf(o)+1} de ${a.length}`:", numa folha nova"};if(t.name==="block"){let a=this._block(t.id);return a?`o bloco "${a.name}"${e()}`:"um bloco"}if(t.name==="now"){let a=this._pad&&this._block(this._pad.block);return a?`Agora, com o bloco "${a.name}" aberto${e()}`:"Agora (nenhum bloco)"}return t.name==="shelf"?"Blocos (a estante com todos os blocos e o Seu dia)":t.name==="search"?this._query?`Folhas, procurando "${this._query}"`:"Folhas (a busca nos blocos e nas folhas)":t.name==="more"?"Mais (o menu: Categorias, Relat\xF3rio de anota\xE7\xF5es, Configura\xE7\xF5es e Sobre)":t.name==="categorias"?"Mais \u203A Categorias (as categorias dos blocos)":t.name==="config"?"Mais \u203A Configura\xE7\xF5es (integra\xE7\xF5es, dados, apar\xEAncia e op\xE7\xF5es)":t.name==="sobre"?"Mais \u203A Sobre (CorrerIA Code, quem faz o app, os outros apps da fam\xEDlia e o GitHub)":"o MemorIA"}_chatContext(){let t=this._chatOpenBlock(),e=St(this._data),a=new Date(this._now),o=a.getHours()*60+a.getMinutes(),r=At.find(c=>c.id===Ft(o,e)),{cur:s}=this._slot(),n=s&&s.entries[0]?this._block(s.entries[0].block):null,l=this._allBlocks().slice();return l.sort((c,p)=>+(p===t)-+(c===t)||+!!c.archived-+!!p.archived),{tela:this._chatScreen(),eu:this._me?this._me():"",agora:`${r?r.label.toLowerCase():""}${n?`; o bloco do momento \xE9 "${n.name}"`:""}`,blocos:l.map(c=>{let p=this._pagesOf(c.id),h=this._cat(c.category);return{id:c.id,nome:c.name,categoria:h?h.name:"",dono:c.owner||"",abre:this._whenParts(c,!1).map(u=>u.icon==="clock"?`\xE0s ${u.label}`:`${u.label.toLowerCase()} (${u.time})`).join(", ").replace(/^(.)/,u=>u&&`abre ${u}`),aberto:c===t,arquivado:!!c.archived,total:p.length,folhas:p.slice(-(c===t?60:c.archived?10:30)).map(u=>({n:p.indexOf(u)+1,titulo:Tt(_t(u.text)),texto:_t(u.text,{domain:!0}),escrita:gn(u.created),horarios:(u.times||[]).join(", ")}))}})}}async _chatSend(t){let e=this._chatState();if(e.busy)return;let a=e.files||[],o=a.length?{role:"user",text:t,anexos:a.map(s=>s.nome)}:{role:"user",text:t},r=[...e.messages,o];this._setChat({messages:r,draft:"",busy:!0,error:"",files:[]}),this._chatScroll=!0;try{let s=await this.api.chat(r.map(l=>({role:l.role,text:l.text||(l.actions||[]).map(c=>c.label).join("; "),...l.anexos?{anexos:l.anexos}:{}})),this._chatContext(),a.map(l=>({data:l.data,mime:l.mime,nome:l.nome})));for(let l of a)l.url&&URL.revokeObjectURL(l.url);let n=(s.actions||[]).map(l=>({...l,label:this._chatLabel(l),icon:l.tipo==="acrescentar"?"list-plus":"notebook-pen",state:"todo"}));this._setChat({messages:[...this._chatState().messages,{role:"ia",text:s.reply||"",actions:n}],busy:!1})}catch(s){this._setChat({busy:!1,error:s.message||"A IA n\xE3o respondeu. Tente de novo.",...a.length?{files:a,messages:this._chatState().messages.filter(n=>n!==o)}:{}})}this._chatScroll=!0}_chatLabel(t){let e=et(Tt(_t(t.texto))||"",50);return t.tipo==="acrescentar"?`Acrescentar "${e}" na folha ${t.folha} de ${et(t.nome,24)}`:`Criar folha "${e}" em ${et(t.nome,24)}`}_setAction(t,e,a){let o=this._chatState().messages.map((r,s)=>s===t?{...r,actions:r.actions.map((n,l)=>l===e?{...n,...a}:n)}:r);this._setChat({messages:o})}async _chatDo(t,e){let a=((this._chatState().messages[t]||{}).actions||[])[e];if(!a||a.state==="done"||a.state==="doing")return;this._setAction(t,e,{state:"doing",note:""});let o=this._block(a.bloco),r=!1,s="";if(!o)s="Esse bloco n\xE3o existe mais.";else if(a.tipo==="criar"){let n=Date.now(),l={id:ae(),block:o.id,text:a.texto,times:[],created:n,updated:n};this._putPage(l),this._queueSave(l.id,0),r=!0}else{let n=this._pagesOf(o.id)[a.folha-1];!n||bt(Tt(_t(n.text)))!==bt(a.titulo)?s="Essa folha mudou. Pe\xE7a de novo.":(this._putPage({...n,text:Xa(n.text,a.texto)}),this._queueSave(n.id,0),r=!0)}this._setAction(t,e,{state:r?"done":"failed",note:r?"":s||"N\xE3o deu certo."}),r&&this._haptic("success")}async _chatDoAll(t){let e=(this._chatState().messages[t]||{}).actions||[];for(let a=0;a<e.length;a++)e[a].state!=="done"&&await this._chatDo(t,a)}async _chatMic(){let t=this._chatState();if(t.rec==="on"){let a=this._chatRec;if(this._chatRec=null,clearTimeout(this._chatRecTimer),!a)return this._setChat({rec:null});let o=a.stop();if(this._setChat({rec:null}),o.length<16e3*.4)return this._setChat({error:"N\xE3o ouvi nada. Toque no microfone e fale."});this._setChat({busy:!0,error:""});try{let r=await this.api.voiceText(o);this._setChat({busy:!1}),r&&r.text&&this._chatSend(r.text)}catch(r){this._setChat({busy:!1,error:r.message||"N\xE3o consegui transcrever."})}return}if(t.rec)return;let e=new me(()=>{});this._chatRec=e,this._setChat({rec:"starting",error:""});try{await e.start()}catch(a){return e.cancel(),this._chatRec=null,this._setChat({rec:null,error:va(a)})}if(this._chatRec!==e)return e.cancel();this._setChat({rec:"on"}),this._chatRecTimer=setTimeout(()=>this._chatState().rec==="on"&&this._chatMic(),120*1e3)}_chatMicCancel(){clearTimeout(this._chatRecTimer),this._chatRec&&this._chatRec.cancel(),this._chatRec=null,this._setChat({rec:null,error:""})}_chatStop(){clearTimeout(this._chatRecTimer),this._chatRec&&this._chatRec.cancel(),this._chatRec=null,this._chat&&this._chat.rec&&(this._chat={...this._chat,rec:null})}_chatAfterRender(){if(!this._chatScroll||this._sheet!=="chat")return;this._chatScroll=!1;let t=this.renderRoot.querySelector(".chat-log");t&&(t.scrollTop=t.scrollHeight)}};var ks=()=>d`<svg class="app-ic" viewBox="0 0 32 32" aria-hidden="true">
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
</svg>`;var bn=/[̀-ͯ]/g,$s=i=>i.normalize("NFD").replace(bn,"").toLowerCase()||i.toLowerCase(),xa=i=>[...String(i||"")].map($s).join("");function vn(i,{room:t=null,query:e=""}={}){let a=xa(e).split(/\s+/).filter(Boolean),o=l=>xa(`${l.nome} ${l.zona||""} ${l.roomName||""}`),r=l=>a.every(c=>o(l).includes(c)),s=l=>{if(!a.length)return 0;let c=xa(l.nome);return c.startsWith(a[0])?0:c.includes(a[0])?1:2},n=i.filter(r).sort((l,c)=>s(l)-s(c)||l.nome.localeCompare(c.nome,"pt-BR"));return t?{inRoom:n.filter(l=>l.roomId===t),others:a.length?n.filter(l=>l.roomId!==t):[]}:{inRoom:[],others:a.length?n:[]}}function xn(i,t,e){let a=xa(e).split(/\s+/).filter(Boolean)[0];if(!a)return t;let o=[...t],r=o.map($s),s=-1,n=-1;for(let l=0;l<o.length&&s<0;l++){let c="";for(let p=l;p<o.length;p++){if(c+=r[p],c===a){s=l,n=p+1;break}if(!a.startsWith(c))break}}return s<0?t:i`${o.slice(0,s).join("")}<mark>${o.slice(s,n).join("")}</mark>${o.slice(n).join("")}`}function Ss({lit:i,icon:t,items:e,room:a=null,roomName:o="",value:r=null,query:s="",more:n=!1,onQuery:l,onPick:c,onMore:p,onRemove:h,onAdd:u,adding:w=!1,autofocus:f=!1,bens:g=!1}){let{html:$,nothing:T}=i,C=(V,j)=>$`<div class="eq-sel">
      <span class="eq-ic">${t("package")}</span>
      <span class="eq-tx"><b>${V.nome}</b><small>${[V.zona,V.roomName].filter(Boolean).join(" \xB7 ")||"Sem c\xF4modo"}</small></span>
      <button type="button" class="icon-btn mini" aria-label="Tirar ${V.nome}" @click=${j}>${t("x")}</button>
    </div>`;if(Array.isArray(r)){let V=r.map(X=>e.find(ot=>ot.id===X)).filter(Boolean),j=V.map(X=>C(X,()=>h(X.id)));if(V.length&&!w)return $`<div class="eq-pick">${j}<button type="button" class="eq-more eq-add" @click=${()=>u()}>${t("plus")}${g?"Outro bem":"Outro equipamento"}</button></div>`;let W=e.filter(X=>!r.includes(X.id));return $`<div class="eq-pick">${j}${K(W,V.length>0||f)}</div>`}let M=r?e.find(V=>V.id===r):null;if(M)return C(M,()=>c(null));return K(e,f);function K(V,j){let{inRoom:W,others:X}=vn(V,{room:a,query:s}),ot=n||!p?1/0:10,S=(x,k)=>$`<button type="button" class="eq-row" data-resultado @click=${()=>c(x.id)}>
    <span class="eq-ic">${t("package")}</span>
    <span class="eq-tx"><b>${xn($,x.nome,s)}</b>${[x.zona,k?x.roomName:""].filter(Boolean).length?$`<small>${[x.zona,k?x.roomName:""].filter(Boolean).join(" \xB7 ")}</small>`:T}</span>
  </button>`,_=W.slice(0,ot),y=X.slice(0,Math.max(0,ot-_.length)),q=W.length+X.length-_.length-y.length,A=T;return!s&&!a?A=$`<p class="eq-hint">Escolha o cômodo ou busque entre ${V.length} ${V.length===1?"equipamento":"equipamentos"}.</p>`:!s&&a&&!W.length?A=$`<p class="eq-hint">${g?"Nenhum bem no InventarIA.":`Nenhum equipamento em ${o}. Busque nos outros c\xF4modos.`}</p>`:s&&!W.length&&!X.length&&(A=$`<p class="eq-hint">Nada com “${s}”.</p>`),$`<div class="eq-pick">
    <label class="eq-search">${t("search")}<input type="search" .value=${s} placeholder="Procurar" aria-label=${a?`Procurar em ${o}`:"Procurar equipamento"} ?autofocus=${j} @input=${x=>l(x.target.value)} /></label>
    <div class="eq-res" data-resultados>
    ${_.length?$`<div class="eq-list">${_.map(x=>S(x,!1))}</div>`:T}
    ${y.length?$`${a?$`<div class="eq-head">Em outros cômodos</div>`:T}<div class="eq-list">${y.map(x=>S(x,!0))}</div>`:T}
    </div>
    ${q>0?$`<button type="button" class="eq-more eq-ver" @click=${()=>p()}>${t("chevron-down")}Ver mais (${q})</button>`:T}
    ${A}
  </div>`}}var As=`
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
`;function Ms({rooms:i=[],items:t=[],sel:e=[],eqs:a=[],where:o=""}={}){let r=(i.find(c=>c.tipo==="bens")||{}).id||null,s=c=>(t.find(p=>p.id===c)||{}).roomId,n=r?o||(e.includes(r)||a.some(c=>s(c)===r)?"bens":e.length||a.length?"casa":"nenhum"):"casa",l=n==="bens";return{bensId:r,now:n,bens:l,rooms:n==="casa"?i.filter(c=>c.id!==r):[],items:n==="nenhum"?[]:r?t.filter(c=>c.roomId===r===l):t}}function Cs(i,{bensId:t=null,items:e=[],eqs:a=[]}={}){let o=i==="nenhum"?[]:a.filter(r=>(e.find(s=>s.id===r)||{}).roomId===t==(i==="bens"));return{where:i,equips:o,eqQ:"",eqAdding:!1,rooms:i==="bens"&&t?[t]:[]}}function Es(i=""){let t=new URLSearchParams(i);if(t.get("janela")!=="1")return null;let e=String(t.get("equipamento")||""),a=String(t.get("nome")||"").replace(/\s+/g," ").trim().slice(0,80);return{tipo:String(t.get("novo")||"").slice(0,40),.../^[\w.-]{1,80}$/.test(e)?{equipamento:e,...a?{nome:a}:{}}:{}}}function qs(i=window){let t=i.history,e=[null],a=0,o=s=>s==null?null:structuredClone(s),r=()=>setTimeout(()=>{let s=i.PopStateEvent||i.Event;i.dispatchEvent(new s("popstate",{state:e[a]}))},0);return Object.defineProperty(t,"state",{configurable:!0,get:()=>e[a]}),t.pushState=s=>{e.splice(a+1),e.push(o(s)),a=e.length-1},t.replaceState=s=>{e[a]=o(s)},t.go=(s=0)=>{let n=Math.max(0,Math.min(e.length-1,a+(Number(s)||0)));n!==a&&(a=n,r())},t.back=()=>t.go(-1),t.forward=()=>t.go(1),{tamanho:()=>e.length,onde:()=>a}}function ho(i,t=window){if(!t.parent||t.parent===t)return!1;try{return t.parent.postMessage(i,t.location.origin),!0}catch{return!1}}function Ts(i,t=window){let e=a=>{t.parent===t||a.source!==t.parent||a.origin!==t.location.origin||a.data&&typeof a.data=="object"&&a.data.novo==="fechar"&&i()};return t.addEventListener("message",e),()=>t.removeEventListener("message",e)}var uo=class{constructor(t,e){this.url=t,this.onStatus=e,this.nextId=1,this.pending=new Map,this.subs=new Set,this.byId=new Map,this.queue=[],this.open=!1,this.everOpened=!1,this.backoff=1e3,this.reconnectHandlers=[],this._connect()}_connect(){let t=new WebSocket(this.url);this.ws=t,t.onopen=()=>{this.open=!0,this.backoff=1e3;let e=this.everOpened;this.everOpened=!0;for(let a of this.subs)this._startSub(a);for(let a of this.queue.splice(0))t.send(a.text);if(this.onStatus&&this.onStatus(!0),e)for(let a of this.reconnectHandlers)a()},t.onmessage=e=>{let a;try{a=JSON.parse(e.data)}catch{return}if(a.type==="result"){let o=this.pending.get(a.id);if(!o)return;if(this.pending.delete(a.id),a.success)o.resolve(a.result);else{let r=new Error(a.error&&a.error.message||"Falhou");r.code=a.error&&a.error.code,a.error&&a.error.page&&(r.page=a.error.page),o.reject(r)}}else if(a.type==="event"){let o=this.byId.get(a.id);o&&o.cb(a.event)}},t.onclose=()=>{let e=this.open;this.open=!1,this.byId.clear(),this.queue=this.queue.filter(a=>!this.pending.has(a.id));for(let[,a]of this.pending){let o=new Error("Sem conex\xE3o com o MemorIA");o.code="disconnected",a.reject(o)}this.pending.clear(),e&&this.onStatus&&this.onStatus(!1),setTimeout(()=>this._connect(),this.backoff),this.backoff=Math.min(this.backoff*2,15e3)}}onReconnect(t){this.reconnectHandlers.push(t)}_send(t){let e=JSON.stringify(t);this.open?this.ws.send(e):this.queue.push({id:t.id,text:e})}sendMessagePromise(t){let e=this.nextId++;return new Promise((a,o)=>{this.pending.set(e,{resolve:a,reject:o}),this._send({...t,id:e})})}subscribeMessage(t,e){let a={cb:t,msg:e,id:null,first:null};this.subs.add(a);let o=new Promise((r,s)=>{a.first={resolve:r,reject:s}});return this.open&&this._startSub(a),o.then(()=>async()=>{this.subs.delete(a),a.id!=null&&(this.byId.delete(a.id),this.open&&this.sendMessagePromise({type:"unsubscribe_events",subscription:a.id}).catch(()=>{}))})}_startSub(t){let e=this.nextId++;t.id=e,this.byId.set(e,t),this.pending.set(e,{resolve:()=>{t.first&&t.first.resolve(),t.first=null},reject:a=>{a.code!=="disconnected"&&(this.byId.delete(e),this.subs.delete(t),t.first&&t.first.reject(a),t.first=null)}}),this.ws.send(JSON.stringify({...t.msg,id:e}))}};function mo(){try{if(window.parent===window)return null;let i=window.parent.document.querySelector("home-assistant");return i&&i.hass||null}catch{return null}}var Ps=window.matchMedia?window.matchMedia("(prefers-color-scheme: dark)"):null;function Os(){let i=mo();if(i&&i.themes&&typeof i.themes.darkMode=="boolean")return i.themes.darkMode;let t=document.documentElement.getAttribute("data-theme");return t==="dark"||t==="light"?t==="dark":!!(Ps&&Ps.matches)}function zs(){return{topbar:!(window.parent!==window),haptic(t){try{let e=window.parent;e!==window&&e.dispatchEvent(new e.CustomEvent("haptic",{detail:t}))}catch{}},openInHA(t){try{let e=window.parent;if(e!==window&&e.document){e.history.pushState(null,"",t),e.dispatchEvent(new e.CustomEvent("location-changed",{detail:{replace:!1}}));return}}catch{}window.open(t,"_top")}}}var wa=class{constructor(){let t=new URL("ws",location.href);t.protocol=location.protocol==="https:"?"wss:":"ws:",this.statusHandlers=[],this.conn=new uo(t.href,e=>this.statusHandlers.forEach(a=>a(e)))}onStatus(t){this.statusHandlers.push(t)}onReconnect(t){this.conn.onReconnect(t)}call(t,e={}){return this.conn.sendMessagePromise({type:t,...e})}memoriaIa(t,e={}){return this.call(`memoria/memoria_ia/${t}`,e)}bootstrap(){return this.call("memoria/bootstrap")}subscribe(t){return this.conn.subscribeMessage(t,{type:"memoria/subscribe"})}savePage(t){return this.call("memoria/page/save",{page:t})}deletePage(t){return this.call("memoria/page/delete",{page_id:t})}saveBlock(t){return this.call("memoria/block/save",{block:t})}markLine(t,e,a,o){return this.call("memoria/marks/save",{page_id:t,at:e,line:a,marked:o})}deleteBlock(t){return this.call("memoria/block/delete",{block_id:t})}rooms(t=!1){return this.call(t?"memoria/rooms/refresh":"memoria/rooms/get")}people(){return this.call("memoria/people")}saveCategory(t){return this.call("memoria/category/save",{category:t})}deleteCategory(t){return this.call("memoria/category/delete",{category_id:t})}aiStatus(){return this.call("memoria/ai/status")}usage(){return this.call("memoria/usage")}voiceStatus(t=!1){return this.call("memoria/voice/status",t?{fresh:!0}:{})}async voiceText(t){let e=await fetch(new URL("api/voice",location.href),{method:"POST",headers:{"content-type":"application/octet-stream"},body:t.buffer.slice(t.byteOffset,t.byteOffset+t.byteLength)}),a=await e.json().catch(()=>({}));if(!e.ok){let o=new Error(a.error||`Erro ${e.status}`);throw o.code=a.code,o}return a}async chat(t,e,a=[]){if(!a.length)return this.call("memoria/ai/chat",{messages:t,context:e});let o=await fetch(new URL("api/chat",location.href),{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({messages:t,context:e,files:a})}),r=await o.json().catch(()=>({}));if(!o.ok){let s=new Error(r.error||`Erro ${o.status}`);throw s.code=r.code,s}return r}reportUrl(t){return new URL(`relatorio?${t}`,location.href).href}saveSettings(t){return this.call("memoria/settings/save",t)}exportUrl(t){return new URL(`api/export/${t}`,location.href).href}async importFile(t){let e=await fetch(new URL("api/import",location.href),{method:"POST",headers:{"content-type":"application/octet-stream","x-file-name":encodeURIComponent(t.name||"")},body:t}),a=await e.json().catch(()=>({}));if(!e.ok)throw new Error(a.error||`Erro ${e.status}`);return a}versions(){return this.call("memoria/versions/list")}restoreVersion(t){return this.call("memoria/versions/restore",{name:t})}backups(){return this.call("memoria/backups/list")}createBackup(){return this.call("memoria/backups/create")}restoreBackup(t){return this.call("memoria/backups/restore",{name:t})}eraseAll(){return this.call("memoria/data/erase")}async extract(t){let e=await fetch(new URL("api/extract",location.href),{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(t)}),a=await e.json().catch(()=>({}));if(!e.ok){let o=new Error(a.error||`Erro ${e.status}`);throw o.code=a.code,o}return a}};var Rs="memoria.theme",wn=600,_n=600,Fs=4,yn={pautado:"Pautado",quadriculado:"Quadriculado",pontilhado:"Pontilhado",liso:"Liso"},kn=Array.from({length:14},()=>d`<i></i>`),ze=["categorias","graficos","relatorio","config","sobre"],$n=["/graficos","/relatorio"],Re="memoria.blocos.categoria",Is="memoria.buscar.agrupar",Ds="memoria.buscar.agrupar.fechado",Ns="memoria.buscar.grupos",Ls="memoria.blocos.vista",_a="memoria.blocos.pessoa",js="memoria.blocos.agrupar",Sn="memoria.blocos.agrupar-fechado",An="memoria.blocos.ver-fechado",Fe="memoria.blocos.grupos-fechados",Bs="memoria.buscar.pessoa",fo="memoria.relatorio",Hs="memoria.buscar.arquivados",Mn="memoria.buscar.filtros",Cn="memoria.blocos.filtros",Vs="memoria.buscar.categoria",go="memoria.emojis",En=["\u2705","\u274C","\u2B50","\u2764\uFE0F","\u{1F44D}","\u{1F64F}","\u{1F60A}","\u{1F602}","\u{1F389}","\u{1F4A1}","\u{1F4CC}","\u26A0\uFE0F","\u2757","\u2753","\u{1F449}","\u{1F4C5}","\u23F0","\u{1F6D2}","\u{1F48A}","\u{1F34E}","\u2615","\u{1F3E0}","\u{1F697}","\u{1F4B0}"];function qn(){let i=0;try{let t=window,e=t.visualViewport;for(e&&(i=t.innerHeight-(e.offsetTop+e.height));t.frameElement&&t.parent&&t.parent!==t;){let a=t.frameElement.getBoundingClientRect(),o=t.parent,r=o.visualViewport;i=Math.max(i,a.bottom-(r?r.offsetTop+r.height:o.innerHeight)),t=o}}catch{}return i>1?Math.round(i):0}var m=(i,t="")=>d`<svg class="i ${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${$t(pt[i]||pt.notebook)}</svg>`,Z={get(i,t){try{let e=localStorage.getItem(i);return e==null?t:JSON.parse(e)}catch{return t}},set(i,t){try{localStorage.setItem(i,JSON.stringify(t))}catch{}}},Tn=new Set(["new","block","category","bulk","pagemenu"]),Us={Agora:"clock-3",Blocos:"library",Folhas:"file-text",Mais:"ellipsis",Categorias:"tag",Gr\u00E1ficos:"chart-column",Configura\u00E7\u00F5es:"sliders-horizontal",Sobre:"info",Relat\u00F3rio:"clipboard-list"},Pn=(i="")=>/^Novo|^Nova/.test(i)?"plus":/^Folha/.test(i)?"notebook-text":/^Alterar/.test(i)?"pencil":/^Ajustes/.test(i)?"sliders-horizontal":{"Adicionar link":"link",Categoria:"tag","Colar mensagem":"clipboard-paste",Falar:"mic","Lendo\u2026":"scan-text","Revisar folha":"list-checks","Vers\xF5es anteriores":"archive-restore",Backups:"archive"}[i]||"notebook",On=(i="")=>/^Apagar/.test(i)?"trash":/^Restaurar/.test(i)?"archive-restore":/^Importar/.test(i)?"upload":"circle-alert",Ws="memoria-fechadas",Ys="memoria-campos",Js=i=>{let t=i&&i.querySelector(":scope > .flabel");return t&&i.dataset&&i.dataset.chave?i.dataset.chave:t?t.textContent.trim().replace(/\s*\(.*\)$/,""):""},Ks=i=>{if(!i)return"";let t=i.querySelector(":scope > .mais-head h2");return i.id||i.dataset&&i.dataset.card||(t?t.textContent.trim():"")},Xs=(i,t)=>i.created-t.created||(i.id<t.id?-1:1),Zs=i=>{let t=String(i||"").replace(/\D/g,"").slice(0,4);return t.length>2?`${t.slice(0,t.length-2)}:${t.slice(-2)}`:t},Ie=i=>String(i).padStart(2,"0"),Qs=i=>`--c3:${Math.max(1,Math.min(3,i))};--c2:${Math.max(1,Math.min(2,i))}`,De=i=>At.find(t=>t.id===i),zn=1100,Rn=1200,Fn=1e3,In=()=>!!(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches),bo=class extends Oi(qi(Mi(ys(jt)))){static properties={janela:{attribute:!1},_busca:{state:!0},_sair:{state:!0},api:{attribute:!1},env:{attribute:!1},_data:{state:!0},_ready:{state:!0},_bootError:{state:!0},_online:{state:!0},_path:{state:!0},_sel:{state:!0},_sheet:{state:!0},_form:{state:!0},_falta:{state:!0},_toast:{state:!0},_query:{state:!0},_sideQ:{state:!0},_theme:{state:!0},_cam:{state:!0},_pad:{state:!0},_wide:{state:!0},_spreadWide:{state:!0},_sideWide:{state:!0},_full:{state:!0},_turn:{state:!0},_peek:{state:!0},_choice:{state:!0},_now:{state:!0},_dark:{state:!0},_editing:{state:!0},_correria:{state:!0}};static styles=[Wi,Yi,Zi,$i,wt(es),wt(ds),wt(vs),wt(Ai),wt(Ei),wt(Pi),wt(As)];constructor(){super(),this._busca={},this.api=null,this.env=null,this._data=null,this._correria={ultimo:null},this._ready=!1,this._bootError=null,this._online=!0,this._path=history.state&&history.state.rvPath||"",this._sheet=null,this._form=null,this._toast=null,this._query="",this._theme=Z.get(Rs,"auto"),this._cam=null,this._pad=null,this._turn=null,this._peek=null,this._choice=null,this._now=Date.now(),this._dark=!1,this._editing=null,this._user={name:""},this._people=[],this._archOpen=!1,this._ai={ready:!1,images:!1,entities:[]},this._aiAt=0,this._voice=null,this._backups=null,this._version="",this._saving=new Map,this._base=new Map,this._dropped=new Set,this._slotKey=null,this._lastTyped=0,this._cache={data:null,pages:new Map,schedule:[]},this._onPopState=this._onPopState.bind(this),this._onVisible=this._onVisible.bind(this),this._onResize=()=>(this._fitTitles(),this._fitPad(),this._measureSplit()),this._mql=window.matchMedia?window.matchMedia("(prefers-color-scheme: dark)"):null,this._wideMq=window.matchMedia?window.matchMedia(`(min-width: ${zn}px)`):null,this._wide=!!(this._wideMq&&this._wideMq.matches),this._spreadMq=window.matchMedia?window.matchMedia(`(min-width: ${Rn}px)`):null,this._sideMq=window.matchMedia?window.matchMedia(`(min-width: ${Fn}px)`):null,this._onWide=()=>{this._wide=!!(this._wideMq&&this._wideMq.matches),this._spreadWide=!!(this._spreadMq&&this._spreadMq.matches),this._sideWide=!!(this._sideMq&&this._sideMq.matches)},this._onWide(),this._onFullKey=t=>{if(!this._full||this._sheet||t.altKey||t.ctrlKey||t.metaKey)return;if(t.key==="Escape")return this._setFull(!1);if(t.key!=="ArrowRight"&&t.key!=="ArrowLeft"||!this._fullOn())return;let e=t.composedPath()[0];e&&/^(INPUT|SELECT)$/.test(e.tagName||"")||(t.preventDefault(),this._flip(t.key==="ArrowRight"?1:-1))},this._onFsChange=()=>{let t=this._fsDoc;t&&t.fullscreenElement?this._fsOn=!0:this._fsOn&&(this._fsOn=!1,this._full=!1,this._fullAgora())},this._onScheme=()=>this._syncDark()}connectedCallback(){super.connectedCallback(),Ui(),window.addEventListener("popstate",this._onPopState),document.addEventListener("visibilitychange",this._onVisible),window.addEventListener("resize",this._onResize),this._mql&&this._mql.addEventListener&&this._mql.addEventListener("change",this._onScheme),this._wideMq&&this._wideMq.addEventListener&&this._wideMq.addEventListener("change",this._onWide),this._spreadMq&&this._spreadMq.addEventListener&&this._spreadMq.addEventListener("change",this._onWide),this._sideMq&&this._sideMq.addEventListener&&this._sideMq.addEventListener("change",this._onWide),window.addEventListener("keydown",this._onFullKey),this._tickTimer=setInterval(()=>this._tick(),2e4),this._themeTimer=setInterval(()=>this._theme==="auto"&&this._syncDark(),1500),window.MutationObserver&&(this._hostTheme=new MutationObserver(()=>this._syncDark()),this._hostTheme.observe(document.documentElement,{attributes:!0,attributeFilter:["data-theme"]})),this._syncDark(),this.api&&!this._started&&this._start()}disconnectedCallback(){super.disconnectedCallback(),this._stopTeclas&&this._stopTeclas(),window.removeEventListener("popstate",this._onPopState),document.removeEventListener("visibilitychange",this._onVisible),window.removeEventListener("resize",this._onResize),this._mql&&this._mql.removeEventListener&&this._mql.removeEventListener("change",this._onScheme),this._wideMq&&this._wideMq.removeEventListener&&this._wideMq.removeEventListener("change",this._onWide),this._spreadMq&&this._spreadMq.removeEventListener&&this._spreadMq.removeEventListener("change",this._onWide),this._sideMq&&this._sideMq.removeEventListener&&this._sideMq.removeEventListener("change",this._onWide),window.removeEventListener("keydown",this._onFullKey),this._fsDoc&&this._fsDoc.removeEventListener("fullscreenchange",this._onFsChange),clearInterval(this._tickTimer),clearInterval(this._themeTimer),clearInterval(this._kbTimer),this._hostTheme&&this._hostTheme.disconnect(),clearTimeout(this._toastTimer),clearTimeout(this._turnTimer),clearTimeout(this._peopleRetry),this._stopStream(),this._stopVoice(),this._chatStop();for(let t of[...this._saving.keys()])this._flushSave(t)}willUpdate(t){t.has("api")&&this.api&&!this._started&&this.isConnected&&this._start(),this._data&&this._cache.data!==this._data&&this._reindex()}_markTabs(){let t=this.renderRoot&&this.renderRoot.querySelector(".tabs-wrap > .more-tabs");if(t&&(t.parentElement.classList.toggle("tem-esq",t.scrollLeft>2),t.parentElement.classList.toggle("tem-dir",t.scrollLeft+t.clientWidth<t.scrollWidth-2),window.ResizeObserver&&(!this._tabsRo||this._tabsRo.t!==t))){this._tabsRo&&this._tabsRo.ro.disconnect();let e=new ResizeObserver(()=>this._markTabs());e.observe(t),t.querySelectorAll("button").forEach(a=>e.observe(a)),this._tabsRo={t,ro:e}}}_closedCards(){if(!this._fechadas)try{this._fechadas=new Set(JSON.parse(localStorage.getItem(Ws)||"[]"))}catch{this._fechadas=new Set}return this._fechadas}_applyFolds(){let t=this.renderRoot;if(!t||!t.querySelectorAll)return;let e=this._closedCards();for(let a of t.querySelectorAll(".panel > .mais-head")){let o=a.parentElement,r=Ks(o);if(!r)continue;let s=e.has(r)!==o.hasAttribute("data-inicio-fechado")&&!o.classList.contains("buscando");o.classList.add("dobra"),o.classList.toggle("fechada",s),a.setAttribute("role","button"),a.setAttribute("tabindex","-1"),a.setAttribute("aria-expanded",s?"false":"true")}}_closedFields(){if(!this._camposFechados)try{this._camposFechados=new Set(JSON.parse(localStorage.getItem(Ys)||"[]"))}catch{this._camposFechados=new Set}return this._camposFechados}_applyFieldFolds(){let t=this.renderRoot;if(!t||!t.querySelectorAll)return;let e=this._closedFields();for(let a of t.querySelectorAll(".sheet .field")){let o=a.querySelector(":scope > .flabel");if(!o||!a.querySelector(":scope > .chip-row, :scope > .swatches, :scope > .papers, :scope > .time-list, :scope > .opt-rows, :scope > .eq-pick, :scope > .eq-sel, :scope > .seg.where"))continue;let r=Js(a);if(!r)continue;let s=e.has(r);a.classList.add("dobravel"),a.classList.toggle("shut",s),o.setAttribute("role","button"),o.setAttribute("tabindex","-1"),o.setAttribute("aria-expanded",s?"false":"true")}so(t)}_toggleField(t){let e=Js(t.parentElement);if(!e)return;let a=this._closedFields();a.has(e)?a.delete(e):a.add(e);try{localStorage.setItem(Ys,JSON.stringify([...a]))}catch{}this._haptic("light"),this._applyFieldFolds()}_toggleFold(t){let e=Ks(t.parentElement);if(!e)return;let a=this._closedCards();a.has(e)?a.delete(e):a.add(e);try{localStorage.setItem(Ws,JSON.stringify([...a]))}catch{}this._haptic("light"),this._applyFolds()}firstUpdated(){this._stopTeclas&&this._stopTeclas(),this._stopTeclas=window.tecladoComputador({raiz:()=>this.renderRoot,realce:!1,janelas:".sheet, .sair-caixa",adicionar:".add-top, .tab.fab"}),window.dobrarTudo.observar(this.renderRoot,{janelas:[{janela:".sheet",cabeca:".sheet-head",cabecas:".field > .flabel[aria-expanded]"}]}),this.renderRoot.addEventListener("dobrartudo-todas",a=>{this._cfgTodas=!!a.detail.liga,this.requestUpdate(),a.detail.espera=this.updateComplete}),window.semCorte&&window.semCorte.observar(this.renderRoot,{botoes:".seg > button, .btn, .pick, .chip"}),window.abaNova.ligar(this.renderRoot),this.janela?(this.toggleAttribute("janela",!0),Ts(()=>this._janelaFechar())):this._olharHaPath();let t=a=>{let o=a.target.closest&&a.target.closest(".panel.dobra > .mais-head");return o&&!a.target.closest("button, a, input, select, textarea, label")?o:null},e=a=>a.target.closest&&a.target.closest(".sheet .field.dobravel > .flabel")||null;this.renderRoot.addEventListener("click",a=>{let o=t(a);if(o)return this._toggleFold(o);let r=e(a);r&&(a.preventDefault(),this._toggleField(r))}),this.renderRoot.addEventListener("keydown",a=>{if(!Pt(a)&&a.key!==" ")return;let o=t(a)||e(a);o&&(a.preventDefault(),o.classList.contains("flabel")?this._toggleField(o):this._toggleFold(o))})}updated(t){this.toggleAttribute("dark",this._dark);let e=this._janelaEst;e&&e.aberta&&!e.fim&&!e.trocando&&!this._sheet&&!this._cam&&this._janelaFim({novo:"fechou",tipo:e.tipo}),this._repLoad(),this._buscaConfig(),this._realcarDepois(this._query),this._overSync(),this.toggleAttribute("full",this._fullOn());for(let a of this.renderRoot.querySelectorAll("textarea.ink.live"))this._syncMirror(a);if(this._fitPad(),this._measureSplit(),this._markTabs(),this._applyFolds(),this._applyFieldFolds(),requestAnimationFrame(()=>so(this.renderRoot)),this._chatAfterRender(),t.has("_dark")&&(document.documentElement.style.colorScheme=this._dark?"dark":"light",document.body.style.background=this._dark?"var(--ha-bg-dark, #111111)":"var(--ha-bg-light, #fafafa)"),this._turn&&t.has("_turn")){let a=this.renderRoot.querySelector(".turn .face.front .ink");a&&(a.scrollTop=this._turn.snap.scroll||0)}if(this._fitTitles(),this._scrollChip){this._scrollChip=!1;let a=this.renderRoot.querySelector(".tchip.on, .tchip.peek");a&&a.scrollIntoView&&a.scrollIntoView({inline:"center",block:"nearest",behavior:"instant"})}}_fitTitles(){for(let t of this.renderRoot.querySelectorAll(".fit-title")){let e=`${t.textContent}|${t.clientWidth}`;if(t.dataset.fit===e)continue;t.style.fontSize="";let a=parseFloat(getComputedStyle(t).fontSize)||34;for(;t.scrollWidth>t.clientWidth+1&&a>12;)a-=2,t.style.fontSize=`${a}px`;t.dataset.fit=e}}_onVisible(){if(document.visibilityState==="visible")this._syncDark(),this._tick();else for(let[t,e]of this._saving)e.timer&&this._flushSave(t)}_syncDark(){let t;this._theme==="dark"?t=!0:this._theme==="light"?t=!1:t=Os(),t!==this._dark&&(this._dark=t)}_setTheme(t){this._theme=t,Z.set(Rs,t),this._syncDark()}async _start(){this._started=!0,this.api.onStatus(t=>{this._online=t}),this.api.onReconnect(()=>this._boot(!0)),await this._boot(!1),this.api.subscribe(t=>this._onEvent(t)).catch(()=>{})}async _boot(t){try{let e=await this.api.bootstrap();this._version=e.version||"",this._atalho=e.atalho||null,this._user=e.user||{name:""},this._people=Array.isArray(e.people)?e.people:[],!this._people.length&&!this._peopleRetry&&(this._peopleRetry=setTimeout(()=>this._loadPeople(),5e3)),this._ai=e.ai||{ready:!1,images:!1,entities:[]},this._aiAt=Date.now(),this._correria=e.correria||{ultimo:null},this._rooms=e.rooms||null;let a=e.data,o=a.pages.filter(r=>!this._dropped.has(r.id));for(let r of o)this._isDirty(r.id)||this._base.set(r.id,r.updated);for(let[r,s]of this._saving){let n=this._page(r);if(!n||!(s.dirty||s.inflight))continue;let l=o.findIndex(c=>c.id===r);l>=0?o[l]={...o[l],text:n.text}:o.push(n)}if(this._data={...a,pages:o},this._ready=!0,this._bootError=null,this._aiOn()&&!this._voiceAsked&&(this._voiceAsked=!0,this._loadVoice()),(!this._pad||!this._block(this._pad.block))&&this._enterView(),this.janela)this._janelaAbrir();else if(this._novoDepois){let r=this._novoDepois;this._novoDepois=null,this._abrirNovo(r)}if(t)for(let[r,s]of this._saving)s.dirty&&this._flushSave(r);this._tick()}catch(e){this._ready||(this._bootError=e.message||String(e)),t||setTimeout(()=>this._boot(!1),3e3)}}_reindex(){let t=new Map;for(let a of this._data.pages)t.has(a.block)||t.set(a.block,[]),t.get(a.block).push(a);for(let a of t.values())a.sort(Xs);let e=this._agoraPerson();this._cache={data:this._data,person:e,pages:t,schedule:ri(this._data,{person:e})}}_allBlocks(){return(this._data&&this._data.blocks||[]).toSorted((t,e)=>t.order-e.order||t.created-e.created)}_blocks(){return this._allBlocks().filter(t=>!t.archived)}_me(){return this._user&&this._user.person||""}_mine(t){return Ua(t,this._agoraPerson())}_agoraPerson(){return this._ownersOn()&&!(this._full&&this._wide)?this._me():""}_catsOn(){return this._app("cats_off",!1)!==!0}_ownersOn(){return this._app("owners_off",!1)!==!0}_roomsOn(){return this._app("rooms_on",!1)===!0}_equipsOn(){return this._app("equips_on",!1)===!0}_invRooms(){return this._rooms&&this._rooms.comodos||[]}_invItems(){let t=this._rooms;if(this._itemsMemo&&this._itemsMemo.src===t)return this._itemsMemo.list;let e=this._invRooms(),a=r=>{let s=e.findIndex(n=>n.id===r);return s<0?e.length:s},o=(t&&t.itens||[]).map(r=>({...r,roomId:r.comodo,roomName:(e.find(s=>s.id===r.comodo)||{}).nome||""})).sort((r,s)=>a(r.roomId)-a(s.roomId)||r.nome.localeCompare(s.nome,"pt-BR"));return this._itemsMemo={src:t,list:o},o}_roomsOfBlock(t){if(t.rooms&&t.rooms.length)return t.rooms;let e=this._invItems();return[...new Set((t.equips||[]).map(a=>(e.find(o=>o.id===a)||{}).roomId).filter(Boolean))]}_equipNames(t){if(!this._equipsOn()||!(t.equips&&t.equips.length))return[];let e=this._invItems();return t.equips.map(a=>(e.find(o=>o.id===a)||{}).nome).filter(Boolean)}_owner(t){return this._ownersOn()&&t&&t.owner||""}_block(t){return this._data&&this._data.blocks.find(e=>e.id===t)}_cats(){return(this._data&&this._data.categories||[]).toSorted((t,e)=>t.order-e.order||t.name.localeCompare(e.name,"pt-BR"))}_cat(t){return t?this._cats().find(e=>e.id===t):null}_page(t){return this._data&&this._data.pages.find(e=>e.id===t)}_pagesOf(t){return this._data&&this._cache.data!==this._data&&this._reindex(),this._cache.pages.get(t)||[]}_schedule(){return this._data&&(this._cache.data!==this._data||this._cache.person!==this._agoraPerson())&&this._reindex(),this._cache.schedule}_app(t,e){let a=this._data&&this._data.app?this._data.app[t]:void 0;return a===void 0?e:a}_accentDaily(){return this._app("accent_daily",!0)!==!1}_accent(){return this._accentDaily()?Qi(Ht,new Date(this._now)):lt(this._app("accent","lilas"))||lt("lilas")}_colorOf(t){return t&&lt(t.color)||lt("lilas")}_cv(t){return Vt(this._colorOf(t),this._dark)}_putPage(t){let e=this._data.pages.slice(),a=e.findIndex(o=>o.id===t.id);a>=0?e[a]=t:e.push(t),this._data={...this._data,pages:e}}_removePage(t){this._data={...this._data,pages:this._data.pages.filter(e=>e.id!==t)}}_putBlock(t){let e=this._data.blocks.slice(),a=e.findIndex(o=>o.id===t.id);a>=0?e[a]=t:e.push(t),this._data={...this._data,blocks:e}}_isDirty(t){let e=this._saving.get(t);return!!(e&&(e.dirty||e.inflight||e.timer))}_onEvent(t){if(!(!this._data||!t)){if(t.kind==="page"){let e=t.page;if(this._dropped.has(e.id))return;let a=this._page(e.id);if(this._isDirty(e.id)&&a){e.text===a.text&&this._base.set(e.id,e.updated),this._putPage({...e,text:a.text});return}this._base.set(e.id,e.updated),this._putPage(e)}else if(t.kind==="page_deleted")this._dropPageLocally(t.id);else if(t.kind==="marks"){let e={...this._data.marks||{}};t.marks?e[t.id]=t.marks:delete e[t.id],this._data={...this._data,marks:e}}else if(t.kind==="block"){this._putBlock(t.block);let e=this._pad&&this._block(this._pad.block);this._view().name==="now"&&(!e||!this._mine(e))&&(this._peek=null,this._choice=null,this._setPad(this._nowPad()))}else if(t.kind==="block_deleted")this._data={...this._data,blocks:this._data.blocks.filter(e=>e.id!==t.id),pages:this._data.pages.filter(e=>e.block!==t.id)},this._pad&&this._pad.block===t.id&&(this._view().name==="block"?this._go("/blocos",!0):this._enterView());else if(t.kind==="category"){let e=this._cats().slice(),a=e.findIndex(o=>o.id===t.category.id);a>=0?e[a]=t.category:e.push(t.category),this._data={...this._data,categories:e}}else if(t.kind==="category_deleted"){let e=this._data.blocks.map(a=>a.category===t.id?Object.fromEntries(Object.entries(a).filter(([o])=>o!=="category")):a);this._data={...this._data,categories:this._cats().filter(a=>a.id!==t.id),blocks:e}}else if(t.kind==="reset"){this._applyReset(t.data);return}else if(t.kind==="correria")this._correria={...this._correria,ultimo:t.ultimo||null};else if(t.kind==="rooms")this._rooms=t.rooms||null;else if(t.kind==="settings"){let e=(t.app&&t.app.ai_entity)!==this._app("ai_entity",void 0)||(t.app&&t.app.ai_photos)!==this._app("ai_photos",void 0),a=this._aiOn();this._data={...this._data,periods:t.periods,app:t.app},e&&this._refreshAi(),!a&&this._aiOn()&&this._loadVoice()}this._tick()}}_applyReset(t){for(let a of this._saving.values())clearTimeout(a.timer);this._saving.clear(),this._dropped.clear(),this._base=new Map(t.pages.map(a=>[a.id,a.updated])),this._data=t,this._pad=null,this._peek=null,this._choice=null,this._slotKey=null;let e=this._view();e.name==="block"&&!this._block(e.id)?this._go("/blocos",!0):this._enterView(),this._tick()}_dropPageLocally(t){let e=this._saving.get(t);e&&clearTimeout(e.timer),this._saving.delete(t),this._base.delete(t);let a=this._page(t);if(a&&(this._removePage(t),this._pad&&this._pad.page===t)){let o=this._pagesOf(a.block),r=o.filter(s=>Xs(s,a)<0);this._pad={...this._pad,page:r.length?r[r.length-1].id:o.length?o[0].id:"new"}}}_onInk(t){let e=this._spreadText();e!=null&&(this._caretAbs=this._absOf(t.target,t.target.selectionStart)),this._onInkText(e??t.target.value)}_onInkText(t){let e=this._pad;if(!e)return;this._lastTyped=Date.now();let a=e.page!=="new"?this._page(e.page):null;if(a)this._putPage({...a,text:t});else{if(!t.trim())return;let o=Date.now();a={id:ae(),block:e.block,text:t,times:[],created:o,updated:o},this._putPage(a),this._pad={...e,page:a.id},this._editing==="new"&&(this._editing=a.id)}this._queueSave(a.id)}_queueSave(t,e=wn){let a=this._saving.get(t)||{timer:null,inflight:!1,dirty:!1};a.dirty=!0,clearTimeout(a.timer),a.timer=setTimeout(()=>this._flushSave(t),e),this._saving.set(t,a)}async _flushSave(t){let e=this._saving.get(t);if(!e||(clearTimeout(e.timer),e.timer=null,e.inflight||!e.dirty))return;let a=this._page(t);if(!a){this._saving.delete(t);return}e.dirty=!1,e.inflight=!0,e.sentText=a.text;let o={id:t,block:a.block,text:a.text};this._base.has(t)?o.base=this._base.get(t):o.created=a.created;let r=!1;try{let s=await this.api.savePage(o);this._base.set(t,s.updated);let n=this._page(t);n&&!this._dropped.has(t)&&this._putPage({...s,text:n.text,times:n.times,block:n.block})}catch(s){s.code==="conflict"&&s.page?this._resolveConflict(t,s.page,e):s.code==="disconnected"?e.dirty=!0:(e.dirty=!0,this._showToast(`N\xE3o consegui salvar a folha: ${s.message}`)),r=s.code!=="disconnected"&&s.code!=="conflict"}finally{e.inflight=!1}if(e.deleteAfter){this._saving.delete(t),this.api.deletePage(t).catch(()=>{});return}e.dirty&&this._online&&!r?this._queueSave(t,200):!e.dirty&&!e.timer&&this._saving.delete(t)}_resolveConflict(t,e,a){let o=this._page(t),r=o?o.text:"";if(a.dirty=!1,this._base.set(t,e.updated),this._putPage(e),r.trim()&&r!==e.text){let s=Date.now(),n={id:ae(),block:e.block,text:r,times:[],created:s,updated:s};this._putPage(n),this._queueSave(n.id,0),this._showToast("Esta folha mudou em outro aparelho. Sua vers\xE3o virou uma folha nova.",{label:"Ver",run:()=>this._openPage(e.block,n.id)})}}async _savePageMeta(t,e){let a=this._page(t);if(!a)return null;this._putPage({...a,...e});let o=this._saving.get(t);o&&(o.timer||o.dirty)&&await this._flushSave(t);try{let r=await this.api.savePage({id:t,block:a.block,...e,...this._base.has(t)?{}:{text:a.text,created:a.created}});this._base.set(t,r.updated);let s=this._page(t);return this._putPage({...r,text:s?s.text:r.text}),r}catch(r){return this._putPage(a),this._showToast(`N\xE3o consegui salvar: ${r.message}`),null}}_deletePage(t){let e=this._saving.get(t),a=this._base.has(t);if(this._dropped.add(t),this._dropPageLocally(t),e&&e.inflight){e.deleteAfter=!0,this._saving.set(t,e);return}a&&this.api.deletePage(t).catch(()=>{})}_leave(t){if(!t||!t.page||t.page==="new")return;let e=this._page(t.page);e&&(!e.text.trim()&&!(e.times||[]).length?this._deletePage(e.id):this._saving.has(e.id)&&this._flushSave(e.id))}_lastPad(t){let e=this._pagesOf(t);return{block:t,page:e.length?e[e.length-1].id:"new"}}_setPad(t,{keepTurn:e=!1}={}){let a=this._pad;a&&t&&a.block===t.block&&a.page===t.page||(e||(clearTimeout(this._turnTimer),this._turn=null,this._pendingPad=null),this._pad=t,a&&this._leave(a))}_padEntryPad(t){return t?t.page&&this._page(t.page)?{block:t.block,page:t.page}:this._lastPad(t.block):null}_slot(){let t=this._schedule(),e=Va(new Date(this._now));return{entries:t,min:e,cur:aa(t,e),next:ni(t,e)}}_keyOf(t){return t?`${t.min}|${t.block}|${t.page||""}`:""}_pickIn(t){return t?t.entries.find(e=>this._keyOf(e)===this._choice)||t.main:null}_nowPad(){let{cur:t}=this._slot();if(this._peek){let e=this._padEntryPad(this._pickIn(this._peek));if(e)return e}return t?this._padEntryPad(this._pickIn(t)):null}_enterView(){if(!this._data)return;let t=this._view();if(t.name!=="search"&&(this._sel=null),t.name==="block"){if(!this._block(t.id))return;let e=this._openAt&&this._openAt.block===t.id?this._openAt.page:null;this._openAt=null,this._setPad(e&&(e==="new"||this._page(e))?{block:t.id,page:e}:this._lastPad(t.id))}else t.name==="now"?(this._peek=null,this._choice=null,this._setPad(this._nowPad()),this._scrollChip=!0):this._pad&&this._leave(this._pad);if(t.name==="config"){let e=this._configTab();e==="integracoes"&&(this._refreshAi(!1),this._aiOn()&&!this._voice&&this._loadVoice(),this._aiOn()&&this._loadUsage()),e==="dados"&&this._loadBackups()}}_tick(){if(this._now=Date.now(),!this._data)return;let{cur:t}=this._slot(),e=t?`${t.min}|${t.entries.map(s=>this._keyOf(s)).join(",")}`:"";if(e===this._slotKey)return;let o=!(this._slotKey==null)&&this._view().name==="now"&&!this._peek,r=this.renderRoot&&this.renderRoot.querySelector("textarea.ink");o&&r&&this.renderRoot.activeElement===r||(this._slotKey=e,this._choice=null,this._scrollChip=!0,o&&this._setPad(this._nowPad()))}_peekAt(t){let{cur:e}=this._slot();this._choice=null;let a=e&&t.min===e.min?null:t;if(!a)return this._backToNow();this._peek=a;try{history.state&&history.state.rvPeek||history.pushState({...history.state||{},rvPeek:!0},"")}catch{}this._setPad(this._nowPad()),this._haptic("light")}_backToNow(){if(this._peek&&history.state&&history.state.rvPeek&&!history.state.rvSheet)return history.back();this._peekOff()}_peekOff(){this._peek=null,this._choice=null,this._scrollChip=!0,this._setPad(this._nowPad())}_choose(t){this._choice=this._keyOf(t),this._setPad(this._padEntryPad(t))}_snap(t){let e=this._block(t.block),a=this._pagesOf(t.block),o=t.page!=="new"?this._page(t.page):null,r=o?a.indexOf(o):a.length,s=this.renderRoot.querySelector("textarea.ink");return{text:o?o.text:"",paper:e?e.paper:"pautado",created:o?o.created:null,times:o?o.times:[],num:r+1,total:a.length+(o?0:1),scroll:s&&this._pad&&this._pad.page===t.page?s.scrollTop:0}}_flip(t){if(this._turn||!this._pad)return;let e=this._pad,a=this._pagesOf(e.block),o=e.page==="new"||!this._page(e.page),r=o?a.length:a.findIndex(c=>c.id===e.page),s=this._fullOn()&&a.length>1,n;if(s&&!o&&t>0&&r>=a.length-1)n=a[0].id;else if(s&&t<0&&r<=0)n=a[a.length-1].id;else{if(this._fullOn()&&t>0&&(o||r>=a.length-1))return this._haptic("light");if(t>0){if(o)return this._haptic("light");if(r>=a.length-1){if(!a[r].text.trim())return this._showToast("Esta folha ainda est\xE1 em branco");n="new"}else n=a[r+1].id}else{if(r<=0)return this._haptic("light");n=a[r-1].id}}this._haptic("light");let l={block:e.block,page:n};if(this._spread()){let c=this.renderRoot.querySelector("textarea.ink");c&&this.renderRoot.activeElement===c&&n!=="new"&&c.blur(),this._setPad(l),n==="new"&&this.updateComplete.then(()=>(this.renderRoot.querySelector("textarea.ink")||{focus(){}}).focus({preventScroll:!0}));return}if(n==="new"){let c=this.renderRoot.querySelector("textarea.ink");c&&c.focus({preventScroll:!0})}else{let c=this.renderRoot.querySelector("textarea.ink");c&&this.renderRoot.activeElement===c&&c.blur()}if(In()){this._setPad(l);return}if(t>0){let c=this._snap(e);this._setPad(l),this._turn={dir:"next",snap:c,key:Date.now()}}else this._turn={dir:"prev",snap:this._snap(l),key:Date.now()},this._pendingPad=l;clearTimeout(this._turnTimer),this._turnTimer=setTimeout(()=>{let c=this._pendingPad;this._pendingPad=null,c&&this._setPad(c,{keepTurn:!0}),this._turn=null;let p=this.renderRoot.querySelector("textarea.ink");p&&!this._turn&&(p.scrollTop=0)},_n)}_touchStart(t){let e=t.touches&&t.touches[0];this._tx=e?{x:e.clientX,y:e.clientY,at:Date.now()}:null}_touchEnd(t){let e=this._tx;this._tx=null;let a=t.changedTouches&&t.changedTouches[0];if(!e||!a||Date.now()-e.at>600)return;let o=a.clientX-e.x,r=a.clientY-e.y;Math.abs(o)>60&&Math.abs(r)<45&&this._flip(o<0?1:-1)}async _openPage(t,e=null){this._closeSheet();let a=this._view();a.name==="block"&&a.id===t||a.name==="now"&&this._pad&&this._pad.block===t?this._setPad(e?{block:t,page:e}:this._lastPad(t)):(this._openAt={block:t,page:e},await this._go(`/bloco/${t}`)),e==="new"&&this.updateComplete.then(()=>{let o=this.renderRoot.querySelector("textarea.ink");o&&o.focus({preventScroll:!0})})}_view(){let t=(this._path||"").replace(/\/+$/,""),e;return(e=t.match(/^\/bloco\/([a-z0-9]+)$/i))?{name:"block",id:e[1]}:t==="/blocos"?{name:"shelf"}:t==="/buscar"?{name:"search"}:t==="/mais"?{name:"more"}:t==="/graficos"?{name:"graficos"}:t==="/relatorio"?{name:"relatorio"}:t==="/categorias"?{name:"categorias"}:t==="/sobre"?{name:"sobre"}:(e=t.match(/^\/config(?:\/(integracoes|dados|aparencia|opcoes))?$/))?{name:"config",tab:e[1]||"integracoes"}:{name:"now"}}async _go(t,e=!1,a=null){this._sheet&&this._closeSheet(),this._buscaSaiu(),this._popping&&await this._popping;let o=!e&&!!(history.state&&history.state.rvPeek&&!history.state.rvSheet),r=(history.state&&history.state.rvDepth||0)+(e||o?0:1),s={...a||{},rvDepth:r,rvPath:t};e||o?history.replaceState(s,""):history.pushState(s,""),this._path=t,this._enterView();let n=this.renderRoot&&this.renderRoot.querySelector("main");n&&n.scrollTo({top:0,behavior:"instant"})}_back(){history.state&&history.state.rvDepth>0?history.back():this._go("",!0)}_openFromMenu(t){this._haptic("light"),this._go(t,!1,{rvUp:!0})}_openReport(){this._view().name!=="relatorio"&&this._go("/relatorio")}_repQuery(t){let e=Z.get(fo,{})||{},a=new URLSearchParams;return t&&a.set("parte","1"),e.categoria&&(e.categoria==="sem"||this._cat(e.categoria))&&a.set("categoria",e.categoria),e.bloco&&this._block(e.bloco)&&a.set("bloco",e.bloco),t&&a.set("tema",this._dark?"escuro":"claro"),a.set("cor",this._accent().fill),a.toString()}_repEscolher(t,e){let a={...Z.get(fo,{})||{}};a[t]=e||"",t==="categoria"&&(a.bloco=""),Z.set(fo,a),this.requestUpdate()}_repLoad(){if(this._view().name!=="relatorio"){this._repKey=null;return}let t=a=>`<p style="color:var(--rv-text-2,#888);margin:16px 0">${a}</p>`;if(!this.api.reportUrl){this._repKey!=="previa"&&(this._repKey="previa",this._repHtml=t("Na pr\xE9via, o relat\xF3rio n\xE3o abre."),this.requestUpdate());return}let e=this._repQuery(!0);this._repKey!==e&&(this._repKey=e,this._repHtml||(this._repHtml=t("Abrindo o relat\xF3rio\u2026")),fetch(this.api.reportUrl(e)).then(a=>a.ok?a.text():Promise.reject(new Error(String(a.status)))).then(a=>{if(this._repKey!==e)return;let o=ei(a);this._repHtml=a,this._repEscolhas=o.escolhas,this.requestUpdate(),this._repEmojis(o.faltam)}).catch(()=>{this._repKey===e&&(this._repKey=null,this._repHtml=t("N\xE3o deu para abrir o relat\xF3rio. Tente de novo."),this.requestUpdate())}))}_repEmojis(t){let e=t&&t.length?ai(t):{};if(!Object.keys(e).length)return;let a=()=>{clearTimeout(o),this._repEsperando=!1,this.requestUpdate()},o=setTimeout(a,4e3);this._repEsperando=!0,this.requestUpdate(),fetch(new URL("relatorio/emojis",location.href),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({glifos:e})}).then(a,a)}_baixarPdf(t){if(!this.api.reportUrl)return t.preventDefault(),this._showToast("Na pr\xE9via o PDF n\xE3o \xE9 baixado.");if(this._repEsperando)return t.preventDefault();ti(t)&&this._showToast("Baixando o PDF\u2026")}_renderReport(){let t=this._repEscolhas,e=this.api.reportUrl?this.api.reportUrl(this._repQuery(!1)).replace(/\/relatorio\?/,"/relatorio.pdf?"):"#",a=n=>d`<option value=${n.id} ?selected=${t.bloco===n.id}>${n.nome}</option>`,o=t?t.blocos.filter(n=>n.arquivado):[],r=t?d`${t.categorias.length?d`<select class="select" aria-label="Categoria" @change=${n=>this._repEscolher("categoria",n.target.value)}>
                <option value="" ?selected=${!t.categoria}>Todas as categorias</option>
                ${t.categorias.map(n=>d`<option value=${n.id} ?selected=${t.categoria===n.id}>${n.nome}</option>`)}
                ${t.sem?d`<option value="sem" ?selected=${t.categoria==="sem"}>Sem categoria</option>`:v}
              </select>`:v}
          <select class="select" aria-label="Bloco" @change=${n=>this._repEscolher("bloco",n.target.value)}>
            <option value="" ?selected=${!t.bloco}>${t.categoria?"Todos os blocos dela":"Todos os blocos"}</option>
            ${t.blocos.filter(n=>!n.arquivado).map(a)}
            ${o.length?d`<optgroup label=${`Arquivados (${o.length})`}>${o.map(a)}</optgroup>`:v}
          </select>`:v,s=t?t.categorias.length?3:2:1;return d`<section class="page relatorio-tela">
      ${this._renderHead("Relat\xF3rio",null,!this._sideOn())}
      <div class="panel rep-tools" style=${`--n:${s}`}>
        ${r}
        <a class="btn primary" href=${e} download=${t&&t.pdf||"anotacoes.pdf"} aria-disabled=${this._repEsperando?"true":"false"} @click=${n=>this._baixarPdf(n)}>${m("download")}Baixar PDF</a>
      </div>
      <rel-corpo class="rep-corpo" .html=${this._repHtml||""}></rel-corpo>
    </section>`}_fromMenu(){return ze.includes(this._view().name)&&!!(history.state&&history.state.rvUp)}_toMenu(){this._fromMenu()?history.back():this._go("/mais",!0)}_onSwipeStart(t){this._sw=this._sheet||this._cam||this._turn?null:as(t,".pad")}_onSwipeEnd(t){let e=os(t,this._sw);if(this._sw=null,!e||this._sheet||this._cam)return;let a=[["now",""],["shelf","/blocos"],["search","/buscar"],["more","/mais"]],o=this._view().name;if(o==="block"){if(e>0)return;this._haptic("light"),this._back();return}if(ze.includes(o)){if(e>0)return;this._haptic("light"),this._toMenu(),no(this,"more",e);return}let r=a.findIndex(([n])=>n===o),s=r+e;r<0||s<0||s>=a.length||(this._haptic("light"),this._goTab(a[s][1]),no(this,a[s][0],e))}_popEntry(t,e=1){if(!(history.state&&history.state[t]))return Promise.resolve();let a=new Promise(o=>{let r=()=>{clearTimeout(s),this._popWaiters=(this._popWaiters||[]).filter(n=>n!==r),this._popping===a&&(this._popping=null),o()},s=setTimeout(r,600);this._popWaiters=[...this._popWaiters||[],r]});return this._popping=a,history.go(-e),a}_goTab(t){let e=this._view().name;if(ze.includes(e)){if(t==="/mais")return this._toMenu();if(t!==""&&this._fromMenu()){this._afterPop=t,history.back();return}}if(t===""){if(e==="now"){this._peek&&this._backToNow();let o=this.renderRoot.querySelector("main");o&&o.scrollTo({top:0});return}let a=history.state&&history.state.rvDepth||0;a>0?history.go(-a):this._go("",!0);return}if(t==="/blocos"&&e==="block"){this._go(t,!0);return}this._go(t,e!=="now")}_overWant(){return!!(this._sheet&&(this._rec||this._chatRec||this._sheet==="chat"&&rs()))}_overSync(){if(!this._sheet||this._cam)return;let t=!!(history.state&&history.state.rvOver),e=this._overWant();if(e&&!t)try{history.pushState({...history.state||{},rvOver:!0},"")}catch{}else!e&&t&&!this._overPop&&(this._overPop=!0,history.back())}_onPopState(){if(this._sobra=!1,this._overPop){this._overPop=!1;for(let a of[...this._popWaiters||[]])a();return}if(this._passo&&!(history.state&&history.state.rvStep)&&(this._passo=!1,this._sheet==="new"&&history.state&&history.state.rvSheet&&!this._cam)){this._stopVoice(),this._importToken=0,this._setForm({step:"pick",error:null,note:null,rec:"off"});for(let a of[...this._popWaiters||[]])a();return}if(this._sheet&&history.state&&history.state.rvSheet&&!history.state.rvOver&&!this._cam&&this._overWant()){let a=!!this._rec;a&&this._stopVoice(),this._chatRec&&this._chatMicCancel(),ma(),a&&this._form&&this._form.step==="voice"&&this._setForm({rec:"off"}),this.requestUpdate();for(let o of[...this._popWaiters||[]])o();return}if(this._sheet&&!this._parentSheet&&(this._guardaPula||!(history.state&&history.state.rvSheet))&&!this._cam&&this._guardaPop()){for(let a of[...this._popWaiters||[]])a();return}if(this._cam&&!(history.state&&history.state.rvCam)&&this._closeCamera(!0),this._parentSheet&&!(history.state&&history.state.rvSub)){let a=this._parentSheet;this._parentSheet=null,this._sheet&&history.state&&history.state.rvSheet&&(this._sheet=a.sheet,this._form=a.form)}this._sheet&&!(history.state&&history.state.rvSheet)&&(this._stopVoice(),this._chatStop(),this._sheet=null,this._form=null),this._peek&&!(history.state&&history.state.rvPeek)&&!this._sheet&&this._peekOff(),this._sel&&!(history.state&&history.state.rvSel)&&!this._sheet&&(this._sel=null);let t=history.state&&history.state.rvPath||"";if(t!==this._path){this._path=t;let a=this._view();a.name==="block"&&this._data&&!this._block(a.id)?this._go("/blocos",!0):this._enterView()}for(let a of[...this._popWaiters||[]])a();let e=this._afterPop;this._afterPop=null,e!=null&&this._go(e,!0)}async _openSheet(t,e=null){let a=!!this._sheet;if(!a&&this._popping&&await this._popping,this._sheet=t,this._form=e,this._falta="",this._guardaAbriu(),!a&&matchMedia("(hover: hover) and (pointer: fine)").matches&&this.updateComplete.then(()=>{let o=this.renderRoot&&this.renderRoot.querySelector(".sheet");o&&!o.contains(this.renderRoot.activeElement)&&o.focus({preventScroll:!0})}),!a)try{history.pushState({...history.state||{},rvSheet:!0},"")}catch{}}_closeSheet(){if(!this._sheet)return Promise.resolve();this._releaseImages(),this._stopVoice(),this._sheet==="chat"&&this._chatStop();let t=!!this._parentSheet,e=!!(history.state&&history.state.rvStep);this._parentSheet=null,this._passo=!1,this._sheet=null,this._form=null;let a=this._sobra&&!e;return this._sobra=!1,this._popEntry("rvSheet",(t?2:1)+(e||a?1:0)+(history.state&&history.state.rvOver?1:0))}_passoEntra(t=!1){if(this._sheet!=="new"||history.state&&history.state.rvStep)return;let e={...history.state||{},rvStep:!0,rvOver:!1,rvCam:!1};try{t||this._sobra?history.replaceState(e,""):history.pushState(e,""),this._passo=!0}catch{}this._sobra=!1}_sobraSai(){this._sobra&&(this._sobra=!1,history.state&&history.state.rvSheet&&!history.state.rvStep&&history.back())}_openSubSheet(t,e){if(!this._sheet)return this._openSheet(t,e);this._parentSheet={sheet:this._sheet,form:this._form},this._sheet=t,this._form=e;try{history.pushState({...history.state||{},rvSheet:!0,rvSub:!0},"")}catch{}}_sheetBack(){this._parentSheet&&history.state&&history.state.rvSub?history.back():this._fechar()}_guardaSalvar(t){return{block:"_saveBlockSheet",category:"_saveCategorySheet",bulk:"_applyBulk",pagemenu:"_savePageMenu"}[t]||null}_openConfirm(t){return this._openSubSheet("confirm",t)}_setForm(t){this._falta&&this._falta in t&&(this._falta=""),this._form={...this._form,...t}}async _recusar(t){this._falta=t,await this.updateComplete,_o(this.renderRoot&&this.renderRoot.querySelector(`.sheet [data-obrigatorio="${t}"]`))}_haptic(t){this.env&&this.env.haptic&&this.env.haptic(t)}_showToast(t,e=null){clearTimeout(this._toastTimer),this._toast={text:t,action:e,id:Date.now()},this._toastTimer=setTimeout(()=>this._toast=null,e?5e3:2600)}_userName(){let t=mo();return(this._user&&this._user.name||t&&t.user&&t.user.name||"").trim().split(/\s+/)[0]}_aiOn(){return this._app("ai_off",!1)!==!0}_aiEff(){return this._aiOn()?this._ai||{}:{ready:!1,images:!1,entities:[],off:!0}}async _setAiOn(t){await this._saveSettings({app:{ai_off:t?null:!0}}),t&&(this._refreshAi(),this._loadVoice(!0))}async _loadVoice(t=!1){if(!(!this.api||!this.api.voiceStatus)){try{this._voice=await this.api.voiceStatus(t)}catch(e){this._voice={ready:!1,reason:e.message}}this.requestUpdate()}}async _chooseVoice(t){await this._saveSettings({app:{voice_engine:t||null}}),await this._loadVoice(!0),this._showToast("Fala para texto atualizada")}_renderMicBtn(){return!this._aiOn()||!this._voice||!this._voice.ready?v:d`<button class="mic-top" aria-label="Falar: adicionar folha falando" title="Falar" @click=${()=>this._openNew("voice")}>${m("mic")}<span class="top-lbl">Falar</span></button>`}async _startVoice(){if(this._rec||!this._form)return;this._setForm({step:"voice",rec:"starting",secs:0,level:0,error:null});let t=new me(e=>this._voiceLevel=e);this._rec=t;try{await t.start()}catch(e){t.cancel(),this._rec===t&&(this._rec=null),this._form&&this._form.step==="voice"&&this._setForm({rec:"off",error:va(e)});return}if(this._rec!==t||!this._form||this._form.step!=="voice")return t.cancel();this._setForm({rec:"on"}),clearInterval(this._recTimer),this._recTimer=setInterval(()=>{if(this._rec!==t)return clearInterval(this._recTimer);let e=t.seconds();this._setForm({secs:e,level:this._voiceLevel||0}),e>=120&&this._finishVoice()},120)}_stopVoice(){clearInterval(this._recTimer),this._rec&&this._rec.cancel(),this._rec=null}async _finishVoice(){let t=this._rec;if(!t)return;clearInterval(this._recTimer),this._rec=null;let e=t.stop();if(e.length<16e3*.4){this._setForm({rec:"off",error:"N\xE3o ouvi nada. Toque no microfone e fale."});return}let a=this._importToken=Date.now();this._setForm({step:"loading",error:null,prevStep:"voice",loadingText:"Transcrevendo o que voc\xEA disse\u2026"});try{let o=await this.api.voiceText(e);if(this._importToken!==a||this._sheet!=="new")return;this._setForm({text:o.text,heard:o.text}),this._readText(!0)}catch(o){if(this._importToken!==a||this._sheet!=="new")return;this._setForm({step:"voice",rec:"off",error:o.message||"N\xE3o consegui transcrever."})}}_renderVoiceStep(t){let e=this._form,a=e.rec==="on",o=Math.floor((e.secs||0)/60),r=String(Math.floor((e.secs||0)%60)).padStart(2,"0"),s=this._block(e.target);return d`
      ${t}
      <div class="voice ${a?"on":""}">
        <button class="voice-mic" style="--lvl:${a?(e.level||0).toFixed(2):0}" aria-label=${a?"Pronto: usar o que falei":"Come\xE7ar a falar"} @click=${()=>a?this._finishVoice():this._startVoice()}>
          <span class="voice-ring"></span>${m(a?"check":"mic")}
        </button>
        <div class="voice-state">${a?d`<b>Ouvindo…</b> <span class="voice-time">${o}:${r}</span>`:e.rec==="starting"?"Abrindo o microfone\u2026":"Toque no microfone e fale"}</div>
        <p class="voice-hint">${a?"Toque de novo quando terminar.":d`Por exemplo: <i>“Reunião de sexta: levar o orçamento e confirmar o horário com a Ana”</i>.`}</p>
        ${s?d`<p class="voice-hint">Vai para <b>${s.name}</b> (dá para trocar na revisão).</p>`:v}
      </div>
      ${e.error?d`<div class="imp-error">${m("circle-alert")}<span>${e.error}</span></div>`:v}
      <div class="sheet-actions">
        <button class="btn primary" ?disabled=${!a} @click=${()=>this._finishVoice()}>${m("sparkles")}Pronto</button>
      </div>
    `}_renderVoicePanel(){let t=this._voice,e=this._app("voice_engine","")||"",a=t&&t.options||[],o=!t||this._voiceChecking,r=o?"off":t.ready&&!t.missing?"ok":t.ready?"warn":"bad",s=o?"Verificando\u2026":t.ready?"Pronto para ouvir":"Sem fala para texto",n=o?"":t.ready?`Transcreve com ${t.name}.${t.missing?" O escolhido n\xE3o foi encontrado: usando o autom\xE1tico.":""}`:t.reason||"",l=async()=>{this._voiceChecking=!0,this.requestUpdate(),await this._loadVoice(!0),this._voiceChecking=!1,this.requestUpdate()};return d`<div class="panel" id="falar">
      ${this._secHead("mic","Falar","Quem transforma a fala em texto. N\xE3o muda o assistente de voz do Home Assistant.")}
      <div class="ai-state ${r}"><span class="dot"></span><div><b>${s}</b>${n?d`<span>${n}</span>`:v}</div></div>
      ${a.length||e?d`<label class="field" style="margin:14px 0 0">
            <span class="flabel">${m("mic","lbl-ic")}Fala para texto</span>
            <select class="select" aria-label="Fala para texto" @change=${c=>this._chooseVoice(c.target.value)}>
              <option value="" ?selected=${!e}>Automático${t&&t.auto?`: ${t.auto.name}`:""}</option>
              ${a.map(c=>d`<option value=${c.id} ?selected=${c.id===e}>${c.name}</option>`)}
              ${e&&!a.some(c=>c.id===e)?d`<option value=${e} selected>${e} (não encontrado)</option>`:v}
            </select>
          </label>`:v}
      <div class="ai-actions"><button class="btn outline" ?disabled=${o} @click=${l}>${m("rotate-ccw")}Verificar de novo</button></div>
      ${t&&!t.ready?d`<div class="steps-box">
            <b>Como configurar</b>
            <ol class="steps">
              <li>Com o <a class="site" href="https://www.nabucasa.com/" target="_blank" rel="noopener noreferrer">Home Assistant Cloud</a>, a fala para texto já vem pronta.</li>
              <li>Sem ele, instale um motor de fala: o app Whisper (local, de graça) com a integração Wyoming, ou a fala para texto de uma IA como Google Gemini ou OpenAI.</li>
              <li>Volte aqui, toque em Verificar de novo e escolha o motor na lista.</li>
            </ol>
          </div>`:v}
    </div>`}async _loadUsage(){if(this.api.usage){try{this._usage=await this.api.usage()}catch{this._usage=null}this.requestUpdate()}}_renderUsage(){let t=this._ai||{};return bs({u:this._usage,day:this._usageDay,onDay:e=>(this._usageDay=e,this.requestUpdate()),head:this._secHead("chart-column","Uso da IA","As chamadas do app para a IA. Os tokens s\xE3o estimados."),app:"MemorIA",using:[t.using&&t.using.id,t.photos&&t.photos.id],names:Object.fromEntries((t.entities||[]).map(e=>[e.id,e.name]))})}async _refreshAi(t=!0){if(!(!t&&Date.now()-this._aiAt<6e4)){this._aiChecking=!0,this.requestUpdate();try{this._ai=await this.api.aiStatus()}catch(e){this._ai={...this._ai,ready:!1,images:!1,reason:e.message}}this._aiAt=Date.now(),this._aiChecking=!1,this.requestUpdate()}}async _chooseAi(t,e="ai_entity"){await this._saveSettings({app:{[e]:t}}),await this._refreshAi(),this._showToast("IA do app atualizada")}_openAiSettings(){this._closeSheet(),this._go("/config",this._view().name!=="now").then(()=>this.updateComplete.then(()=>{let t=this.renderRoot.querySelector("#leitura-ia");t&&t.scrollIntoView({block:"start",behavior:"smooth"})}))}async _loadBackups(){try{this._backups=await this.api.backups()}catch(t){this._backups={available:!1,error:t.message,backups:[]}}this.requestUpdate()}async _createBackup(){this._busy="backup",this.requestUpdate();try{let t=await this.api.createBackup();this._showToast(`Backup salvo em ${t.folder}/${t.name}`),this._haptic("success"),await this._loadBackups()}catch(t){this._showToast(`N\xE3o consegui criar o backup. ${t.message}`)}this._busy=null,this.requestUpdate()}_export(t,e){this.api.exportUrl(t)||(e.preventDefault(),this._showToast("Na pr\xE9via os arquivos n\xE3o s\xE3o baixados."))}_pickImport(){let t=this.renderRoot.querySelector("#mm-import");t&&(t.value="",t.click())}_onImportFile(t){let e=t.target.files&&t.target.files[0];t.target.value="",e&&this._openConfirm({title:"Importar arquivo?",text:`Os blocos e folhas de agora s\xE3o trocados pelos de \u201C${et(e.name,40)}\u201D. Antes, o app guarda uma c\xF3pia do que existe hoje em Vers\xF5es anteriores.`,label:"Importar",run:async()=>{this._closeSheet();try{let a=await this.api.importFile(e);this._haptic("success"),this._showToast(`Importado: ${Q(a.blocks,"bloco","blocos")} e ${Q(a.pages,"folha","folhas")}`)}catch(a){this._showToast(`N\xE3o consegui importar. ${a.message}`)}}})}_confirmRestoreBackup(t){this._openConfirm({title:"Restaurar este backup?",text:`Os blocos e folhas de agora s\xE3o trocados pelos do backup de ${this._dateTime(t.date)}. Antes, o app guarda uma c\xF3pia do que existe hoje.`,label:"Restaurar",run:async()=>{this._closeSheet();try{let e=await this.api.restoreBackup(t.name);this._showToast(`Backup restaurado: ${Q(e.pages,"folha","folhas")}`)}catch(e){this._showToast(e.message)}}})}async _openVersions(){this._openSheet("versions",{list:null,error:null});try{let t=await this.api.versions();this._sheet==="versions"&&this._setForm({list:t})}catch(t){this._sheet==="versions"&&this._setForm({error:t.message})}}_confirmRestoreVersion(t){this._openConfirm({title:"Restaurar esta vers\xE3o?",text:`Os blocos e folhas de agora s\xE3o trocados pelos de ${this._dateTime(t.when)}. Antes, o app guarda uma c\xF3pia do que existe hoje.`,label:"Restaurar",run:async()=>{this._closeSheet();try{await this.api.restoreVersion(t.name),this._showToast("Vers\xE3o restaurada")}catch(e){this._showToast(e.message)}}})}_confirmErase(){let t=this._data;this._openConfirm({title:"Apagar tudo?",text:`Saem ${Q(t.blocks.length,"bloco","blocos")} e ${Q(t.pages.length,"folha","folhas")}. As categorias, os hor\xE1rios e os ajustes ficam, e uma c\xF3pia vai para Vers\xF5es anteriores.`,label:"Apagar tudo",danger:!0,run:async()=>{this._closeSheet();try{await this.api.eraseAll(),this._showToast("Tudo apagado. Uma c\xF3pia ficou em Vers\xF5es anteriores.")}catch(e){this._showToast(e.message)}}})}_dateTime(t){let e=new Date(t),a=o=>String(o).padStart(2,"0");return`${a(e.getDate())}/${a(e.getMonth()+1)}/${e.getFullYear()} \xE0s ${a(e.getHours())}:${a(e.getMinutes())}`}_openBlockSheet(t,e={}){let a=t||null;this._openSheet("block",{id:a?a.id:null,name:a?a.name:e.name||"",color:a?a.color:Qa(this._data.blocks,Ht.map(o=>o.id),"lilas"),paper:a?a.paper:"pautado",periods:a?[...a.periods||[]]:[],times:a?[...a.times||[]]:[],dur:a&&a.dur||0,category:a?a.category||"":this._shelfCat()&&this._shelfCat()!=="sem"?this._shelfCat():"",newCat:null,owner:a?a.owner||"":this._novoDono(),archived:!!(a&&a.archived),rooms:a?[...a.rooms||[]]:[],equips:a?[...a.equips||[]]:[...e.equips||[]],eqQ:"",eqAdding:!1}),this._loadPeople(),a||this.updateComplete.then(()=>{let o=this.renderRoot.querySelector(".sheet input[type=text]");o&&o.focus()})}async _loadPeople(){if(this.api.people)try{let t=await this.api.people();Array.isArray(t.people)&&(this._people=t.people),(t.person||"")!==this._me()&&(this._user={...this._user,person:t.person||""},this._cache={...this._cache,data:null},this._view().name==="now"&&!this._sheet&&this._enterView()),this.requestUpdate()}catch{}}async _saveBlockSheet(t={}){let e=this._form;if(e.busy)return;e.id&&!("archived"in t)&&!!e.archived!=!!(this._block(e.id)||{}).archived&&(t={...t,archived:!!e.archived});let a={name:(e.name||"").trim()||"Novo bloco",color:e.color,paper:e.paper,periods:e.periods,times:e.times,dur:(e.periods.length||e.times.length)&&e.dur||0,category:e.category||"",owner:qe(e.owner||""),...this._roomsOn()&&this._invRooms().length?{rooms:e.rooms||[]}:{},...this._equipsOn()&&this._invItems().length?{equips:e.equips||[]}:{},...t};e.id&&(a.id=e.id),this._setForm({busy:!0});try{if(e.newCat!=null&&e.newCat.trim()){let n=e.newCat.trim(),l=this._cats().find(p=>bt(p.name).trim()===bt(n)),c=l&&!l.inactive?l:l?await this.api.saveCategory({id:l.id,inactive:!1}):await this.api.saveCategory({name:n,color:this._cats().some(p=>p.color===e.color)?this._freeCatColor():e.color});c!==l&&this._putCategory(c),a.category=c.id,this._setForm({category:c.id,newCat:null})}let o=await this.api.saveBlock(a),r=this._janelaEst,s=!e.id&&!!this.janela&&!!r&&r.depois==="folha";s?r.trocando=!0:this._janelaSalvou(o.name),await this._closeSheet(),this._onEvent({kind:"block",block:o}),this._haptic("success"),"archived"in t?this._afterArchive(o,!!t.archived):e.id?this._showToast("Bloco salvo"):s?(r.depois=null,await this._openNew("pick",o.id),r.trocando=!1):this.janela||this._openPage(o.id,"new")}catch(o){this._sheet==="block"&&this._setForm({busy:!1}),this._showToast(`N\xE3o consegui salvar o bloco: ${o.message}`)}}_afterArchive(t,e){if(!e)return this._showToast("Bloco de volta aos blocos");let a=this._view();a.name==="block"&&a.id===t.id&&this._go("/blocos",!0),this._showToast("Bloco arquivado",{label:"Desfazer",run:()=>this._setArchived(t,!1)})}async _setArchived(t,e){try{let a=await this.api.saveBlock({id:t.id,archived:e});this._onEvent({kind:"block",block:a}),this._haptic("success"),this._afterArchive(a,e)}catch(a){this._showToast(`N\xE3o consegui ${e?"arquivar":"desarquivar"}: ${a.message}`)}}_confirmDeleteBlock(){let t=this._form,e=this._block(t.id);if(!e)return;let a=this._pagesOf(e.id).length;this._openConfirm({title:`Apagar \u201C${et(e.name,24)}\u201D?`,text:a?`As ${Q(a,"folha","folhas")} deste bloco tamb\xE9m ser\xE3o apagadas. N\xE3o d\xE1 para desfazer.`:"Este bloco est\xE1 vazio.",label:"Apagar bloco",danger:!0,run:async()=>{this._closeSheet();try{await this.api.deleteBlock(e.id),this._onEvent({kind:"block_deleted",id:e.id}),this._showToast("Bloco exclu\xEDdo")}catch(o){this._showToast(`N\xE3o consegui apagar: ${o.message}`)}}})}_freeCatColor(){return Qa(this._cats(),Ht.map(t=>t.id),"grafite")}_openCategorySheet(t){this._openSheet("category",{id:t?t.id:null,name:t?t.name:"",color:t?t.color:this._freeCatColor(),inactive:!!(t&&t.inactive)}),t||this.updateComplete.then(()=>{let e=this.renderRoot.querySelector(".sheet input[type=text]");e&&e.focus()})}_putCategory(t){this._onEvent({kind:"category",category:t})}async _saveCategorySheet(){let t=this._form,e=(t.name||"").trim();if(!t.busy){if(!e)return this._recusar("name");this._setForm({busy:!0});try{let a=await this.api.saveCategory({...t.id?{id:t.id,inactive:!!t.inactive}:{},name:e,color:t.color});this._putCategory(a),this._janelaSalvou(a.name),this._closeSheet(),this._haptic("success"),this._showToast(t.id?"Categoria salva":"Categoria criada")}catch(a){this._sheet==="category"&&this._setForm({busy:!1}),this._showToast(a.message)}}}_confirmDeleteCategory(){let t=this._cat(this._form.id);if(!t)return;let e=this._data.blocks.filter(a=>a.category===t.id).length;this._openConfirm({title:e?`Inativar \u201C${et(t.name,24)}\u201D?`:`Apagar \u201C${et(t.name,24)}\u201D?`,...e?{icon:"eye-off"}:{},text:e?`Est\xE1 em ${e===1?"1 bloco":`${e} blocos`}: vai para Inativas e sai da escolha dos blocos novos. Os blocos continuam com ela.`:"Nenhum bloco usa esta categoria.",label:e?"Inativar":"Apagar categoria",danger:!e,run:async()=>{this._closeSheet();try{let a=await this.api.deleteCategory(t.id);if(a&&a.inativa)return this._putCategory(a.category),this._showToast("Categoria inativa");this._onEvent({kind:"category_deleted",id:t.id}),Z.get(Re,"")===t.id&&Z.set(Re,""),this._showToast("Categoria apagada")}catch(a){this._showToast(`N\xE3o consegui apagar: ${a.message}`)}}})}async _saveSettings(t){let e={periods:this._data.periods,app:this._data.app},a={...this._data.app,...t.app||{}},o={...this._data.periods,...t.periods||{}};this._data={...this._data,app:a,periods:o};try{let r=await this.api.saveSettings(t);this._data={...this._data,...r}}catch(r){this._data={...this._data,...e},this._showToast(`N\xE3o consegui salvar: ${r.message}`)}this._tick()}_whenParts(t,e=!0){let a=St(this._data),o=[];for(let r of t.periods||[]){let s=De(r);s&&o.push({icon:s.icon,label:s.label,time:a[r]})}for(let r of t.times||[])o.push({icon:"clock",label:r,time:r});if(e){let r=this._pagesOf(t.id).filter(s=>(s.times||[]).length).length;r&&o.push({icon:"pin",label:Q(r,"trecho","trechos")})}return o}async _openPageMenu(t=null){let e=this._pad;t&&e&&e.page!==t&&(this._rollOpen(e.block,t),await this.updateComplete);let a=this._pad,o=a&&a.page!=="new"?this._page(a.page):null;o&&this._openSheet("pagemenu",{page:o.id,times:[...o.times||[]],dur:o.dur||0,block:o.block})}async _savePageMenu(){let t=this._form,e=t&&this._page(t.page);if(!e)return this._closeSheet();let a=[...new Set((t.times||[]).map(Rt).filter(Boolean))].sort(),o={};if(a.join()!==(e.times||[]).toSorted().join()&&(o.times=a),(t.dur||0)!==(e.dur||0)&&(o.dur=a.length&&t.dur||0),Object.keys(o).length&&(await this._savePageMeta(e.id,o),this._tick()),t.block&&t.block!==e.block)return this._movePage(e.id,t.block);this._closeSheet(),this._showToast("Folha salva")}async _setPageDur(t,e){await this._savePageMeta(t,{dur:e}),this._tick()}_durPick(t,e){let a=t&&!Ha.includes(t),o=n=>n.closest(".dur-pick").querySelectorAll("select.tp-box"),r=n=>{let[l,c]=o(n.currentTarget);l.value="",c.value="",this._dpHour="",window.__selectSheet&&window.__selectSheet.open&&window.__selectSheet.open(l)},s=Number(this._dpHour||0);return d`<div class="field">
      <span class="flabel" id="dur-l">${m("hourglass","lbl-ic")}Fica no Agora</span>
      <div class="chip-row grid dur-pick" role="radiogroup" aria-labelledby="dur-l">
        ${Ha.map(n=>d`<button class="pick ${t===n?"on":""}" role="radio" aria-checked=${t===n?"true":"false"} @click=${()=>e(n)}>${m(n?"hourglass":"arrow-right-left")}<span>${n?ea(n):"At\xE9 o pr\xF3ximo"}</span></button>`)}
        <button class="pick ${a?"on":""}" role="radio" aria-checked=${a?"true":"false"} @click=${r}>${m(a?"hourglass":"plus")}<span>${a?ea(t):"Outro tempo"}</span></button>
        <select class="tp-box" tabindex="-1" aria-label="Horas" @change=${n=>{this._dpHour=n.target.value,this.requestUpdate();let l=o(n.target)[1];this.updateComplete.then(()=>window.__selectSheet&&window.__selectSheet.open(l))}}><option value="" hidden selected></option>${Array.from({length:25},(n,l)=>d`<option value=${l}>${l} h</option>`)}</select>
        <select class="tp-box" tabindex="-1" aria-label="Minutos" @change=${n=>{let l=Number(this._dpHour||0)*60+Number(n.target.value||0),[c,p]=o(n.target);c.value="",p.value="",l>=5&&l<=1440&&e(l)}}><option value="" hidden selected></option>${(s===24?[0]:Array.from({length:12},(n,l)=>l*5)).filter(n=>s||n).map(n=>d`<option value=${n}>${ea(s*60+n)}</option>`)}</select>
      </div>
    </div>`}async _setPageTimes(t,e){let a=[...new Set(e.map(Rt).filter(Boolean))].sort();await this._savePageMeta(t,{times:a}),this._tick()}async _movePage(t,e){let a=this._page(t),o=this._block(e);if(!a||!o||a.block===e)return;let r=a.block,s=this._pagesOf(r),n=s.indexOf(a),l=s[n-1]||s[n+1];this._closeSheet();let c=this._pad&&this._pad.page===t;if(c&&(this._pad={block:r,page:l?l.id:"new"}),!await this._savePageMeta(t,{block:e})){c&&(this._pad={block:r,page:t});return}this._showToast(`Folha movida para ${et(o.name,22)}`,{label:"Ver",run:()=>this._openPage(e,t)})}_confirmDeletePage(t){let e=this._page(t);e&&this._openConfirm({title:"Arrancar esta folha?",text:e.text.trim()?`\u201C${et(Tt(_t(e.text)),60)}\u201D ser\xE1 apagada.`:"A folha em branco ser\xE1 removida.",label:"Apagar folha",danger:!0,run:()=>{this._closeSheet();let a={...e};this._deletePage(t),this._haptic("medium"),this._showToast("Folha apagada",{label:"Desfazer",run:()=>{this._dropped.delete(a.id),this._putPage(a),this._base.delete(a.id),this._queueSave(a.id,0),this._setPad({block:a.block,page:a.id})}})}})}_openLinkSheet(t){this._openSubSheet("link",{page:t,url:"",name:"",error:""}),this.updateComplete.then(()=>{let e=this.renderRoot.querySelector('.sheet textarea[aria-label="Link"]');e&&e.focus()})}_renderLinkSheet(){let t=this._form;return d`
      ${this._sheetHead("Adicionar link")}
      <label class="field">
        <span class="flabel">${m("link","lbl-ic")}Link</span>
        <textarea class="grow" rows="1" inputmode="url" autocomplete="off" autocapitalize="off" spellcheck="false" .value=${t.url} placeholder="https://…" aria-label="Link" @input=${e=>this._setForm({url:e.target.value,error:""})} @keydown=${e=>Pt(e)&&(e.preventDefault(),this._addLink())}></textarea>
        ${t.error?d`<span class="field-error">${t.error}</span>`:v}
      </label>
      <label class="field">
        <span class="flabel">${m("pencil","lbl-ic")}Nome (opcional)</span>
        <textarea class="grow" rows="1" maxlength="120" .value=${t.name} placeholder="Ex.: Receita do bolo" aria-label="Nome do link" @input=${e=>this._setForm({name:e.target.value})} @keydown=${e=>Pt(e)&&(e.preventDefault(),this._addLink())}></textarea>
      </label>
      <div class="sheet-actions">
        <button class="btn primary" ?disabled=${!(t.url||"").trim()} @click=${()=>this._addLink()}>${m("plus")}Adicionar</button>
      </div>
    `}async _addLink(){let t=this._form,e=this._page(t.page);if(!e)return this._closeSheet();let a=mi(t.url);if(!a){this._setForm({error:"Esse link n\xE3o abre. Use um endere\xE7o como https://site.com.br"});return}this._putPage({...e,text:vi(e.text,a,t.name)}),this._queueSave(e.id,0),this._closeSheet(),this._haptic("success"),this._showToast("Link adicionado")}async _copyPage(t){let e=this._page(t);if(e){try{await navigator.clipboard.writeText(e.text),this._showToast("Texto copiado")}catch{this._showToast("N\xE3o consegui copiar")}this._closeSheet()}}_defaultTarget(){let t=this._pad,e=t&&this._block(t.block);if(e&&!e.archived)return e.id;let a=this._blocks().find(o=>this._mine(o))||this._blocks()[0];return a?a.id:null}_addHere(t){return t.name==="shelf"?this._openBlockSheet(null):t.name==="categorias"?this._openCategorySheet(null):this._openNew()}_addLabel(t){return t.name==="shelf"?"Novo bloco":t.name==="categorias"?"Nova categoria":"Adicionar"}async _openNew(t="pick",e=null){let a=(e&&this._block(e)?e:null)||this._defaultTarget();if(!a){this._openBlockSheet(null);return}this._releaseImages(),this._importToken=0;let o=this._openSheet("new",{target:a,step:t==="text"?"text":t==="voice"?"voice":"pick",text:"",images:[],result:"",provider:null,error:null,note:null});return t==="voice"&&this.updateComplete.then(()=>this._startVoice()),t==="photos"&&this._pickFiles("photos"),t==="scan"&&this._openCamera(),t==="text"&&this._focusSheetText(),o}_write(){if(this.janela){this._passoEntra(),this._setForm({step:"escrever",result:"",error:null,note:null});return}let t=this._form.target;this._closeSheet(),this._openPage(t,"new")}_focusSheetText(){this.updateComplete.then(()=>{let t=this.renderRoot.querySelector(".sheet textarea");t&&t.focus()})}_pickFiles(t){let e=this.renderRoot.querySelector(t==="scan"?"#mm-scan":"#mm-photos");e&&(e.value="",e.click())}_releaseImages(){let t=this._form;if(t&&t.images)for(let e of t.images)e.url&&URL.revokeObjectURL(e.url)}_isHaAndroid(){return/Home Assistant\//.test(navigator.userAgent)&&/Android/.test(navigator.userAgent)}async _onFiles(t){let e=s=>s.type==="application/pdf"||/\.pdf$/i.test(s.name||""),a=[...t.target.files||[]].filter(s=>!s.type||s.type.startsWith("image/")||e(s)).slice(0,6);if(t.target.value="",a.some(e)&&(a=[a.find(e)]),!a.length)return this._sobraSai();this._sheet!=="new"&&await this._openNew("pick");let o=this._form.step==="review";this._setForm({step:"loading",error:null,loadingText:"Preparando as fotos\u2026",prevStep:o?"review":"pick"});let r=[];for(let s of a)if(e(s)){let{files:n}=await fa([s]);n[0]&&r.push({mime:"application/pdf",data:n[0].data,url:"",pdf:!0,nome:n[0].nome})}else r.push(await eo(s));this._readImages(r,o)}_readImages(t,e){if(this._sheet!=="new"||!t.length)return;e||this._passoEntra();let a=e?[...this._form.images||[],...t]:(this._releaseImages(),t);this._setForm({step:"loading",images:a,prevStep:e?"review":"pick",loadingText:t.some(o=>o.pdf)?"Lendo o PDF com IA\u2026":t.length>1?`Lendo ${t.length} fotos com IA\u2026`:"Lendo a foto com IA\u2026"}),this._runExtract({images:t,appending:e})}async _runExtract({text:t,images:e,appending:a=!1}){let o=this._importToken=Date.now(),r=()=>o===this._importToken&&this._sheet==="new",s=a?(this._form.result||"").trim():"";try{let n=await this.api.extract({text:t,images:e?e.map(({data:c,mime:p})=>({data:c,mime:p})):void 0});if(!r())return;let l=(n.text||"").trim();if(!l){let c=t?"A IA n\xE3o devolveu nada para essa mensagem.":"N\xE3o consegui ler essa foto. Tente mais de perto e com boa luz.";a?this._setForm({step:"review",note:c}):this._setForm({step:t?"text":"pick",error:c});return}this._haptic("success"),this._setForm({step:"review",result:s?`${s}

${l}`:l,provider:n.provider||null,note:null,error:null})}catch(n){if(!r())return;if(t){this._setForm({step:"review",result:t.trim(),provider:"local",note:"A IA n\xE3o respondeu, ent\xE3o mantive o texto como veio."});return}a?this._setForm({step:"review",note:n.message||"Algo deu errado"}):this._setForm({step:"pick",error:n.message||"Algo deu errado"})}}_readText(t){let e=(this._form.text||"").trim();if(!e){this._focusSheetText();return}if(t&&this._aiEff().ready){this._setForm({step:"loading",error:null,note:null,prevStep:this._form.heard?"voice":"text",loadingText:"Organizando com IA\u2026"}),this._runExtract({text:e});return}this._createFromText(e)}async _pasteClipboard(){try{let t=await navigator.clipboard.readText();if(!t)throw new Error("empty");this._setForm({text:t,error:null})}catch{this._focusSheetText(),this._showToast("Toque e segure no campo para colar")}}_createFromText(t){let e=this._form.target;if(!this._block(e)||!t.trim())return;if(this.janela)return this._janelaCriarFolha(e,t);let a=Date.now(),o={id:ae(),block:e,text:t.trim(),times:[],created:a,updated:a};this._putPage(o),this._queueSave(o.id,0),this._haptic("success"),this._closeSheet(),this._openPage(e,o.id),this._showToast("Folha criada")}async _openCamera(t={}){let e=navigator.mediaDevices,a=!!t.chat;if(!e||!e.getUserMedia){if(a)return this._chatAttach("fotos");this._pickFiles("scan");return}let o=!a&&!!(this._form&&this._form.step==="review");this._cam={status:"starting",shots:[],torch:!1,torchOk:!1,appending:o,chat:a,flash:0};try{history.pushState({...history.state||{},rvCam:!0},"")}catch{}try{let r=await e.getUserMedia({audio:!1,video:{facingMode:{ideal:"environment"},width:{ideal:1920},height:{ideal:1440}}});if(!this._cam){r.getTracks().forEach(c=>c.stop());return}this._stream=r;let s=r.getVideoTracks()[0],n=s&&s.getCapabilities?s.getCapabilities():{};this._cam={...this._cam,status:"live",torchOk:!!n.torch},await this.updateComplete;let l=this.renderRoot.querySelector(".cam video");l&&(l.srcObject=r,l.play().catch(()=>{}))}catch(r){if(!this._cam)return;let s=r&&(r.name==="NotAllowedError"||r.name==="SecurityError");this._cam={...this._cam,status:"error",error:s?"Sem permiss\xE3o para usar a c\xE2mera. Libere a c\xE2mera para o app do Home Assistant nas configura\xE7\xF5es do celular, ou escolha uma foto.":"N\xE3o consegui abrir a c\xE2mera. Voc\xEA pode escolher uma foto da galeria."}}}_stopStream(){this._stream&&this._stream.getTracks().forEach(t=>t.stop()),this._stream=null}_closeCamera(t=!1){if(!this._cam)return;this._stopStream();let e=this._cam.shots||[];if(!this._cam.used)for(let a of e)URL.revokeObjectURL(a.url);this._cam=null,t||this._popEntry("rvCam")}async _toggleTorch(){let t=this._stream&&this._stream.getVideoTracks()[0];if(!t)return;let e=!this._cam.torch;try{await t.applyConstraints({advanced:[{torch:e}]}),this._cam={...this._cam,torch:e}}catch{this._cam={...this._cam,torchOk:!1}}}async _shoot(){let t=this.renderRoot.querySelector(".cam video");if(!t||!t.videoWidth||!this._cam||this._cam.shots.length>=6)return;let e=1800,a=Math.min(1,e/Math.max(t.videoWidth,t.videoHeight)),o=document.createElement("canvas");o.width=Math.round(t.videoWidth*a),o.height=Math.round(t.videoHeight*a),o.getContext("2d").drawImage(t,0,0,o.width,o.height);let r=await new Promise(n=>o.toBlob(n,"image/jpeg",.86));if(!r||!this._cam)return;let s=await eo(r,e);this._haptic("light"),this._cam={...this._cam,shots:[...this._cam.shots,s],flash:Date.now()}}async _useShots(){if(!this._cam||!this._cam.shots.length)return;let t=this._cam.shots,e=this._cam.appending,a=this._cam.chat;if(this._cam={...this._cam,used:!0},!a&&!e&&this._sheet==="new"&&history.state&&history.state.rvCam&&!history.state.rvStep)return this._closeCamera(!0),this._passoEntra(!0),this._readImages(t,!1);if(this._closeCamera(),this._popping&&await this._popping,a)return this._chatAddShots(t);this._sheet!=="new"&&await this._openNew("pick"),this._readImages(t,e&&this._form.step==="review")}_cameraFallback(){let t=this._cam&&this._cam.appending;if(this._cam&&this._cam.chat)return this._closeCamera(),this._chatAttach("fotos");if(!t&&this._sheet==="new"&&history.state&&history.state.rvCam&&!history.state.rvStep){this._closeCamera(!0);try{history.replaceState({...history.state,rvCam:!1},""),this._sobra=!0}catch{}return this._pickFiles("scan")}this._closeCamera(),t&&this._form&&this._setForm({step:"review"}),this._pickFiles("scan")}render(){if(!this._ready)return d`<div class="root"><div class="app"><main><div class="boot-msg">${this._bootError?d`${m("circle-alert")}<span>Não consegui abrir o MemorIA: ${this._bootError}. Tentando de novo…</span>`:d`<span class="spin">${m("loader-circle")}</span><span>Abrindo o caderno…</span>`}</div></main></div></div>`;let t=this._view(),e=(t.name==="now"||t.name==="block")&&this._pad?this._block(this._pad.block):null,a=e?this._colorOf(e):this._accent(),o=this._dark,r=this._accent(),s=`--rv-accent:${a.fill};--rv-accent-ink:${o?a.fill:a.ink};--rv-accent-soft:${pa(a.fill,o?.18:.14)};--rv-accent-ink-light:${a.ink};--mm-cor-app:${r.fill};`;if(this.janela)return d`<div class="root" style=${s}>
        ${this._renderSheet()} ${this._renderToast()} ${this._renderCamera()}
        <input id="mm-photos" class="sr" type="file" accept="image/*,application/pdf" ?multiple=${!this._isHaAndroid()} tabindex="-1" aria-hidden="true" @change=${l=>this._onFiles(l)} @cancel=${()=>this._sobraSai()} />
        <input id="mm-scan" class="sr" type="file" accept="image/*" capture="environment" tabindex="-1" aria-hidden="true" @change=${l=>this._onFiles(l)} @cancel=${()=>this._sobraSai()} />
      </div>`;let n;return t.name==="block"?n=this._renderBlock(t.id):t.name==="shelf"?n=this._renderShelf():t.name==="search"?n=this._renderSearch():t.name==="more"?n=this._renderMore():t.name==="config"?n=this._renderConfig():t.name==="categorias"?n=this._renderCategories():t.name==="graficos"?n=Si(this,m):t.name==="relatorio"?n=this._renderReport():t.name==="sobre"?n=this._renderAbout():n=this._renderNow(),d`
      <div class="root" style=${s}>
        <div class="app">
          ${!this.env||this.env.topbar?d`<header class="topbar"><div class="title">Memor<b>IA</b></div></header>`:v}
          ${this._online?v:d`<div class="offline">${m("wifi-off")}<span>Sem conexão com o MemorIA. Reconectando…</span></div>`}
          ${this._renderSide(t)}
          <main @touchstart=${l=>this._onSwipeStart(l)} @touchend=${l=>this._onSwipeEnd(l)}>${n}</main>
          ${""}
          ${this._fullOn()?d`<button class="mic-top full-sair" @click=${()=>this._setFull(!1)} aria-label="Sair da tela cheia" title="Sair da tela cheia (Esc)">${m("minimize")}<span class="top-lbl">Sair da tela cheia</span></button>`:v}
          ${this._editing!=null?this._renderWriteBar():this._renderNav(t)}
        </div>
        ${this._renderSheet()} ${this._renderToast()} ${this._renderCamera()}
        <input id="mm-photos" class="sr" type="file" accept="image/*,application/pdf" ?multiple=${!this._isHaAndroid()} tabindex="-1" aria-hidden="true" @change=${l=>this._onFiles(l)} @cancel=${()=>this._sobraSai()} />
        <input id="mm-scan" class="sr" type="file" accept="image/*" capture="environment" tabindex="-1" aria-hidden="true" @change=${l=>this._onFiles(l)} @cancel=${()=>this._sobraSai()} />
        <input id="mm-import" class="sr" type="file" accept=".zip,.json,application/zip,application/x-zip-compressed,application/json" tabindex="-1" aria-hidden="true" @change=${l=>this._onImportFile(l)} />
      </div>
    `}_marca(t){return d`<button type="button" class="${t} marca" tabindex="-1" aria-label="Ir para o Agora" title="Agora" @click=${()=>this._goTab("")}>${ks()}Memor<span>IA</span></button>`}_renderSide(t){let e=this._shelfWho(),a=this._blocks().filter(c=>this._ofWho(c,e)),o=bt((this._sideQ||"").trim()),r=o?a.filter(c=>bt(c.name).includes(o)||this._pagesOf(c.id).some(p=>bt(_t(p.text)).includes(o))):a,s=t.name==="block"&&a.some(c=>c.id===t.id),n=t.name==="block"?s?"":"shelf":t.name==="graficos"?"graficos":t.name==="relatorio"?"relatorio":ze.includes(t.name)?"more":t.name,l=(c,p,h,u)=>d`<button class="side-link" data-caminho=${p||"/"} aria-current=${n===c?"page":"false"} @click=${()=>this._goTab(p)}>${m(u)}<span>${h}</span></button>`;return d`<aside class="side" aria-label="Navegação">
      ${this._marca("side-brand")}
      <div class="side-nav">
        ${l("now","","Agora","clock-3")} ${l("search","/buscar","Folhas","file-text")}
        ${l("shelf","/blocos","Blocos","library")}
        ${l("graficos","/graficos","Gr\xE1ficos","chart-column")}
        ${l("relatorio","/relatorio","Relat\xF3rio","clipboard-list")}
        ${l("more","/mais","Mais","ellipsis")}
      </div>
      ${a.length?d`<div class="side-h"><span>Blocos</span><small>${a.length}</small></div>
            ${v}
            <label class="side-busca">${m("search")}<input type="search" placeholder="Procurar" aria-label="Procurar nos blocos" .value=${this._sideQ||""} @input=${c=>this._sideQ=c.target.value} /></label>
            <div class="side-lists">
              ${r.length?v:d`<p class="side-vazio">Nenhum bloco com isso.</p>`}
              ${Bt(r,c=>c.id,c=>d`<button class="side-list" data-caminho=${`/bloco/${c.id}`} aria-current=${t.name==="block"&&t.id===c.id?"page":"false"} style=${this._cv(c)} @click=${()=>this._sideOpen(c.id)}>
                  <span class="side-tile">${m("notebook")}</span><span class="sl-name">${c.name}</span><span class="sl-num">${this._pagesOf(c.id).length||""}</span>
                </button>`)}
            </div>`:v}
      <div class="side-foot">MemorIA${this._version?` ${this._version}`:""}</div>
    </aside>`}_olharHaPath(){if(window.parent===window)return;let t=null;window.addEventListener("message",e=>{if(e.source!==window.parent||e.origin&&e.origin!==location.origin||!e.data||e.data.type!=="home-assistant/properties")return;let a=String(e.data.route&&e.data.route.path||"").replace(/\/+$/,"");if(a===t||(t=a,!a))return;let o=/^\/bloco\/([a-z0-9]+)$/i.exec(a);if(o)return this._sideOpen(o[1]);let r=/^\/novo\/([a-z_]{1,20})$/.exec(a);if(r)return this._abrirNovo(r[1]);let s=a==="/agora"?"":/^\/(blocos|buscar|mais|categorias|graficos|relatorio|sobre|config(\/(integracoes|dados|aparencia|opcoes))?)$/.test(a)?a:null;s!==null&&s!==this._path&&this._go(s)});try{window.parent.postMessage({type:"home-assistant/subscribe-properties"},"*")}catch{}}_abridorDe(t){switch(t){case"folha":return this.janela&&this.janela.equipamento?()=>this._folhaDoEquip(this.janela.equipamento,this.janela.nome):()=>this._openNew();case"bloco":return()=>this._openBlockSheet(null);case"categoria":return this._catsOn()?()=>this._openCategorySheet(null):null;default:return null}}_folhaDoEquip(t,e=""){let a=(this._data.blocks||[]).filter(s=>!s.archived&&(s.equips||[]).includes(t)),o=s=>Math.max(0,...this._data.pages.filter(n=>n.block===s.id).map(n=>n.updated||n.created||0)),r=a.sort((s,n)=>o(n)-o(s))[0];return r?this._openNew("pick",r.id):(this._janelaEst&&(this._janelaEst.depois="folha"),this._openBlockSheet(null,{name:e,equips:[t]}))}_abrirNovo(t){if(!this._ready){this._novoDepois=t;return}let e=this._abridorDe(t);e&&(this._closeSheet(),e())}async _janelaAbrir(){this._janelaEst||(this._janelaEst={tipo:this.janela.tipo,aberta:!1,fim:!1});let t=this._janelaEst;if(t.aberta||t.fim)return;let e=this._abridorDe(t.tipo);if(!e)return this._janelaFim({novo:"fechou",tipo:t.tipo,erro:"tipo"});t.aberta=!0,await e(),await this.updateComplete,t.fim||ho({novo:"pronto",tipo:t.tipo})}_janelaFim(t){let e=this._janelaEst||(this._janelaEst={tipo:this.janela.tipo,aberta:!1,fim:!1});e.fim||(e.fim=!0,ho(t),this.requestUpdate())}_janelaSalvou(t){this.janela&&this._janelaFim({novo:"salvo",tipo:this.janela.tipo,...t?{nome:String(t).slice(0,80)}:{}})}async _janelaCriarFolha(t,e){if(this._form.busy)return;this._setForm({busy:!0});let a=Date.now(),o={id:ae(),block:t,text:e.trim(),times:[],created:a,updated:a};try{let r=await this.api.savePage({id:o.id,block:t,text:o.text,created:a});this._base.set(o.id,r.updated),this._putPage({...o,...r}),this._haptic("success"),this._janelaSalvou(Tt(_t(o.text))||"Folha"),this._closeSheet()}catch(r){this._sheet==="new"&&this._setForm({busy:!1}),this._showToast(`N\xE3o consegui salvar a folha: ${r.message}`)}}async _janelaFechar(){let t=this._janelaEst;if(!(!this.janela||t&&t.fim)){if(!t||!t.aberta||!this._sheet)return this._janelaFim({novo:"fechou",tipo:this.janela.tipo});if(this._sair&&this._mudou())return this._sairDescartar();this._cam&&this._closeCamera(),this._parentSheet&&await this._popEntry("rvSub"),this._fechar()}}_sideOpen(t){let e=this._view();e.name==="block"&&e.id===t||(this._closeSheet(),this._openAt={block:t,page:null},this._go(`/bloco/${t}`,e.name==="block"))}_renderNav(t){let e=(a,o,r,s)=>d`
      <button class="tab ${a.includes(t.name)?"on":""}" @click=${()=>this._goTab(o)} aria-label=${r}>${m(s)}<span>${r}</span></button>
    `;return d`
      <nav>
        <div class="tabs">
          ${e(["now"],"","Agora","clock-3")} ${e(["search"],"/buscar","Folhas","file-text")}
          <button class="tab fab" @click=${()=>this._addHere(t)} aria-label=${this._addLabel(t)}>
            <span class="pill">${m("plus")}</span>
          </button>
          ${e(["shelf","block"],"/blocos","Blocos","library")} ${e(["more",...ze],"/mais","Mais","ellipsis")}
        </div>
        ${this._full&&this._wide?d`<button class="full-exit" @click=${()=>this._setFull(!1)}>${m("minimize")}<span>Sair da tela cheia</span></button>`:v}
      </nav>
    `}_renderAddTop(){let t=this._view();return d`<button class="btn nova add-top" aria-label=${this._addLabel(t)} @click=${()=>this._addHere(t)}>${m("plus")}Adicionar</button>`}_renderHead(t,e,a=!1,o=!1,r="",s=!1,n=v){let l=this._userName(),c=this._online?e&&e.extra?e:null:{text:"Reconectando ao MemorIA\u2026",tone:"off"};return d`<header class="brand-head">
      <div class="head-row"><p class="eyebrow">${this._marca("brand")}${l?d`<span class="sep"> · </span>Olá, ${l}`:""}</p><div class="top-acts">${this._renderChatBtn()}${this._renderMicBtn()}${s?this._renderFullBtn():v}${this._renderAddTop()}</div></div>
      ${a?d`<button class="uplink" @click=${()=>this._toMenu()}>${m("chevron-left")}Mais</button>`:v}
      ${n!==v?d`<div class="title-row"><h1 class="page-title ${o?"fit-title":""}"><span class="mais-ic page-ic" aria-hidden="true">${m(Us[r||t]||"notebook")}</span>${t}</h1>${n}</div>`:d`<h1 class="page-title ${o?"fit-title":""}"><span class="mais-ic page-ic" aria-hidden="true">${m(Us[r||t]||"notebook")}</span>${t}</h1>`}
      ${c?d`<p class="status"><span class="dot ${c.tone||""}" aria-hidden="true"></span><span>${c.text}</span>${c.extra||v}</p>`:v}
    </header>`}_renderNowEmpty(t,e,a,o=!1){return d`<section class="page">
      ${this._renderHead("Agora",t,!1,!1,"",!0)}
      <div class="panel now-empty"><div class="empty"><div class="em-icon">${m(o?"notebook-pen":"calendar-clock")}</div><h3>${e}</h3>${a}</div></div>
      <div class="sheet-actions" style="padding:0">
        ${o?d`<button class="btn outline" @click=${()=>this._pickImport()}>${m("upload")}Importar backup</button>`:d`<button class="btn outline" @click=${()=>this._goTab("/blocos")}>${m("library")}Ver blocos</button>`}
        <button class="btn nova" @click=${()=>this._openBlockSheet(null)}>${m("plus")}Novo bloco</button>
      </div>
    </section>`}_othersTimed(){let t=e=>(e.periods||[]).length||(e.times||[]).length||this._pagesOf(e.id).some(a=>(a.times||[]).length);return this._blocks().filter(e=>e.owner&&!this._mine(e)&&t(e))}_renderNow(){let{entries:t,min:e,cur:a}=this._slot(),o=this._pad,r=o?this._block(o.block):null;if(!r){if(!this._data.blocks.length)return this._renderNowEmpty(null,"Comece um bloco",d`<p>Crie um bloco de anotações e escolha quando ele abre sozinho: de manhã, à tarde, à noite ou num horário exato.</p>`,!0);if(!this._blocks().some(w=>this._mine(w)))return this._renderNowEmpty(null,"Nada para agora",d`<p>Os blocos arquivados e os de outras pessoas ficam em Blocos.</p>`);if(t.length&&!a)return d`<section class="page">
          ${this._renderHead("Agora",null,!1,!1,"",!0)}
          ${this._renderTline(Ya(t,e,Fs),null)}
          <div class="panel now-empty now-idle"><div class="empty"><div class="em-icon">${m("calendar-clock")}</div><h3>Nada agora</h3><p>Toque num horário para espiar.</p></div></div>
        </section>`;let p=De(Ft(e,St(this._data))),h=this._othersTimed(),u=h.length===1?`${et(h[0].name,30)} \xE9 de ${h[0].owner}: s\xF3 abre no Agora de ${h[0].owner}.`:h.length?`Os blocos de outras pessoas (${h.slice(0,3).map(w=>et(w.name,24)).join(", ")}${h.length>3?"\u2026":""}) s\xF3 abrem no Agora delas.`:"";return this._renderNowEmpty({text:p.label,tone:"off"},"Nada com hor\xE1rio",d`<p>Um bloco ou uma folha com horário abre aqui sozinho. Escolha o horário na tela do bloco ou no ⋯ da folha.</p>${u?d`<p class="now-whose">${u}</p>`:v}`)}let s=De(Ft(e,St(this._data))),n=Ya(t,e,Fs),l=this._peek||a,c;return this._peek?c={text:`Espiando ${le(this._peek.min)}`,tone:"off",extra:d`<button class="text-btn now-btn" @click=${()=>this._backToNow()}>${m("clock-3")}Voltar para agora</button>`}:a?c=null:c={text:s.label,tone:"off"},d`
      <section class="page">
        ${this._renderHead(r.name,c,!1,!0,"Agora",!0)}
        ${this._renderTline(n,a)}
        ${l&&l.entries.length>1?d`<div class="switcher">
              ${l.entries.map(p=>{let h=this._block(p.block);if(!h)return v;let u=this._keyOf(this._pickIn(l))===this._keyOf(p);return d`<button class="pick list ${u?"on":""}" style=${this._cv(h)} @click=${()=>this._choose(p)}><span class="dot"></span><span>${et(h.name,20)}${p.page?" \xB7 trecho":""}</span></button>`})}
            </div>`:v}
        ${this._renderPad()}
      </section>
    `}_renderTline(t,e){let a=t.filter(o=>this._block(o.main.block));return a.length?d`<div class="tline" role="list" aria-label="Agora e a seguir">
      ${a.map((o,r)=>{let s=this._block(o.main.block),n=e&&o.min===e.min&&!this._peek,l=this._peek&&this._peek.min===o.min,c=o.main.kind==="page"?"pin":o.main.kind==="period"?De(o.main.period).icon:"clock";return d`${r?d`<span class="tseta" aria-hidden="true">${m("chevron-right")}</span>`:v}<button class="tchip ${n?"on":""} ${l?"peek":""}" role="listitem" style=${this._cv(s)} @click=${()=>this._peekAt(o)} aria-label="${le(o.min)} ${s.name}">
          ${m(c)}<b>${le(o.min)}</b><span class="dot"></span><span>${et(s.name,18)}${o.entries.length>1?` +${o.entries.length-1}`:""}</span>
        </button>`})}
    </div>`:v}_renderPad(t={}){let e=this._pad,a=e&&this._block(e.block);if(!a)return v;let o=this._pagesOf(a.id),r=e.page!=="new"?this._page(e.page):null,s=r?o.indexOf(r):o.length,n=o.length+(r?0:1),l=this._app("hand",!0),c=r&&s===o.length-1,p=r&&!(c&&!r.text.trim()),h=this._fullOn(),u=!!r&&(h||this._editing!==r.id&&(Ka(r.text)||Za(r.text)||Te(r.text))),w=!h&&!!r&&this._editing===r.id,f=`Folha ${s+1} de ${n} do bloco ${a.name}`,g=this._spread(),$=this._roll(),T=g?this._splitOf(r,u):null,C=h&&!!r&&o.length>1,M=s>0||C?d`<button class="edge prev" @click=${()=>this._flip(-1)} aria-label=${s>0?"Folha anterior":"\xDAltima folha"}><span class="hint">${m("chevron-left")}</span></button>`:v,K=C?d`<button class="edge next" @click=${()=>this._flip(1)} aria-label=${c?"Primeira folha":"Pr\xF3xima folha"}><span class="hint">${m("chevron-right")}</span></button>`:p&&!h?d`<button class="edge next ${c?"new":""}" @click=${()=>this._flip(1)} aria-label=${c?"Virar para uma folha nova":"Pr\xF3xima folha"}><span class="hint">${m(c?"plus":"chevron-right")}</span></button>`:v,V=(X,ot,S,_)=>d`
      ${u?this._renderInkView(r,l,f,X,ot,S):v}
      <textarea
        class="ink ${l?"":"normal"} ${u?"behind":""} ${w&&Te(X)?"live":""}"
        data-size="off"
        data-part=${_}
        @scroll=${y=>this._syncMirror(y.target)}
        .value=${Zo(X)}
        placeholder=${r||_==="r"?"":s===0?"Escreva a primeira folha deste bloco\u2026":"Folha nova. Escreva aqui\u2026"}
        spellcheck="true"
        aria-label=${_==="r"?`${f}, continua\xE7\xE3o`:f}
        @input=${y=>this._onInk(y)}
        @beforeinput=${y=>this._onBeforeInk(y)}
        @keydown=${y=>T&&this._inkKeys(y)}
        ?readonly=${h}
        tabindex=${h?"-1":"0"}
        @focus=${y=>h?y.target.blur():(this._editing=e.page,this._writing(!0))}
        @blur=${()=>{this._editing=null,this._wpop="",this._writing(!1),r&&this._saving.has(r.id)&&this._flushSave(r.id),setTimeout(()=>this._tick(),400)}}
      ></textarea>
      ${w&&Te(X)?this._renderMirror(X,l):v}
    `,j=this._renderLeafTop({created:r?r.created:null,times:r?r.times:[],num:s+1,total:n},!!r&&!h,!h,this._editing!=null&&this._editing===e.page),W=T?[d`<div class="leaf ${a.paper} left">
            ${j}${V(T.left,0,0,"l")}${this._renderMeasure(r,l,u)}${M}
          </div>`,d`<div class="leaf ${a.paper} right">
            <div class="leaf-top"></div>
            ${T.right!=null?V(T.right,T.left.length+1,T.L,"r"):d`<div class="ink blank" @click=${()=>!h&&this._inkReady()}></div>`}${K}
          </div>`]:[d`<div class="leaf ${a.paper} ${$?"on":""}" data-pid=${r?r.id:"new"}>
            ${j}${V(r?r.text:"",0,0,"")}${$?v:d`${M}${K}`}
          </div>`];if($){let X=t.tall?o:r?[r]:[],ot=(S,_)=>d`<div class="leaf ${a.paper}" data-pid=${S.id}>
        ${this._renderLeafTop({created:S.created,times:S.times,num:_+1,total:o.length+(r?0:1)},!0,!1,!1,S.id)}
        <div class="ink ink-view still ${l?"":"normal"}" role="button" tabindex="0" aria-label=${`Folha ${_+1} de ${o.length} do bloco ${a.name}`}
          @click=${y=>!y.target.closest("a")&&this._rollOpen(a.id,S.id)}
          @keydown=${y=>(Pt(y)||y.key===" ")&&(y.preventDefault(),this._rollOpen(a.id,S.id))}>${this._inkParts(S.text)}</div>
      </div>`;return d`<div class="pad roll ${t.tall?"tall":""}" style=${this._cv(a)}>
        ${X.map((S,_)=>r&&S.id===r.id?W[0]:ot(S,t.tall?_:s))}
        ${r?v:W[0]}
        ${t.tall&&r&&!h?d`<button class="btn nova roll-new" @click=${()=>this._openPage(a.id,"new")}>${m("plus")}Nova folha</button>`:v}
      </div>`}return d`
      <div class="pad ${t.tall?"tall":""} ${g?"spread":""}" style=${this._cv(a)} @touchstart=${X=>this._touchStart(X)} @touchend=${X=>this._touchEnd(X)}>
        <div class="pad-cover"></div>
        <div class="pad-stack"></div>
        ${W}
        <div class="spiral" aria-hidden="true">${kn}</div>
        ${this._turn&&!g?d`<div class="turn ${this._turn.dir}" aria-hidden="true">
              <div class="face front leaf ${this._turn.snap.paper}">
                ${this._renderLeafTop(this._turn.snap,!1)}
                <div class="ink ${l?"":"normal"}">${this._inkParts(this._turn.snap.text)}</div>
              </div>
              <div class="face back"></div>
              <div class="shade"></div>
            </div>`:v}
      </div>
    `}_splitOf(t,e){let a=(t?t.text:"").split(`
`),o=`${t?t.id:"new"}|${e?"v":"e"}`,s=this._split&&this._split.key.split("|")[0]===o.split("|")[0]?Math.max(1,Math.min(a.length,this._split.L)):a.length;return{key:o,L:s,left:a.slice(0,s).join(`
`),right:s<a.length?a.slice(s).join(`
`):null}}_renderMeasure(t,e,a){let o=(t?t.text:"").split(`
`);return d`<div class="ink measure ${a?"ink-view":""} ${e?"":"normal"}" aria-hidden="true">${o.map((r,s)=>d`<span class="ln">${a?this._inkParts(r):r}\u200b</span>${s<o.length-1?`
`:""}`)}</div>`}_rollOpen(t,e){let a=this.renderRoot.querySelector("main"),o=a?a.scrollTop:0;this._setPad({block:t,page:e}),this.updateComplete.then(()=>a&&(a.scrollTop=o))}_fitPad(){let t=this.renderRoot,e=t&&t.querySelector&&t.querySelector("main"),a=e&&e.querySelector(".pad");if(!a)return;if(this._view().name!=="block"||this._fullOn()||this._roll()||!a.closest(".page")){a.style.getPropertyValue("--page-h")&&a.style.removeProperty("--page-h");return}let o=a.closest(".page"),r=300;a.style.setProperty("--page-h",`${r}px`);let s=getComputedStyle(e),n=o.offsetHeight-r+(parseFloat(s.paddingTop)||0)+(parseFloat(s.paddingBottom)||0),l=Math.floor(e.clientHeight-n-1);a.style.setProperty("--page-h",`${Math.max(170,l)}px`)}_measureSplit(){let t=this.renderRoot.querySelector(".pad.spread .leaf.left"),e=t&&t.querySelector(".measure"),a=this._pad;if(!e||!a)return;let o=t.querySelector(".ink-view:not(.measure)")||t.querySelector("textarea.ink"),r=a.page!=="new"?this._page(a.page):null,s=!!o&&o.classList.contains("ink-view"),n=`${r?r.id:"new"}|${s?"v":"e"}`,l=o.getBoundingClientRect().top+o.clientHeight+.5,c=[...e.querySelectorAll(".ln")],p=0;for(let T of c){let C=T.getClientRects();if((C.length?C[C.length-1].bottom:0)>l)break;p++}if(p=Math.max(1,p),!this._split||this._split.key!==n||this._split.L!==p){this._split={key:n,L:p},this.requestUpdate();return}let h=this._caretAbs;if(this._caretAbs=null,h==null)return;let u=[...this.renderRoot.querySelectorAll(".pad.spread textarea.ink")],w=this.renderRoot.activeElement;if(!u.length||w&&!u.includes(w))return;let f=u[0],g=h<=f.value.length||u.length<2?f:u[1],$=g===f?Math.min(h,f.value.length):Math.min(h-f.value.length-1,g.value.length);this.renderRoot.activeElement!==g&&g.focus({preventScroll:!0}),(g.selectionStart!==$||g.selectionEnd!==$)&&g.setSelectionRange($,$),g!==f&&this._scrollToCaret(g,$)}_spreadText(){let t=[...this.renderRoot.querySelectorAll(".pad.spread textarea.ink")];return t.length?t.map(e=>e.value).join(`
`):null}_absOf(t,e){if(t.dataset.part!=="r")return e;let a=this.renderRoot.querySelector('.pad.spread textarea.ink[data-part="l"]');return(a?a.value.length+1:0)+e}_inkKeys(t){let e=t.target,a=[...this.renderRoot.querySelectorAll(".pad.spread textarea.ink")];if(a.length<2||t.altKey||t.ctrlKey||t.metaKey||t.shiftKey)return;let[o,r]=a,s=e.selectionStart;if(s!==e.selectionEnd)return;let n=(l,c)=>{t.preventDefault(),l.focus({preventScroll:!0}),l.setSelectionRange(c,c),l===r&&this._scrollToCaret(r,c)};if(e===o){let l=o.value.lastIndexOf(`
`)+1;if(t.key==="ArrowRight"&&s===o.value.length)return n(r,0);if(t.key==="ArrowDown"&&s>=l)return n(r,Math.min(s-l,r.value.split(`
`)[0].length));if(t.key==="Delete"&&s===o.value.length)return t.preventDefault(),this._inkPutAbs(`${o.value}${r.value}`,s)}else{let l=r.value.indexOf(`
`)<0?r.value.length:r.value.indexOf(`
`),c=o.value.lastIndexOf(`
`)+1;if(t.key==="ArrowLeft"&&s===0)return n(o,o.value.length);if(t.key==="ArrowUp"&&s<=l)return n(o,Math.min(c+s,o.value.length));if(t.key==="Backspace"&&s===0)return t.preventDefault(),this._inkPutAbs(`${o.value}${r.value}`,o.value.length)}}_inkPutAbs(t,e){this._caretAbs=e,this._onInkText(t),this.requestUpdate()}_inkParts(t,e=!1,a=null,o=null,r=0,s=0){if(!Ka(t)&&!Za(t)&&!Te(t))return r?d`<span data-o=${r}>${t}</span>`:t;let n=(u,w)=>de(u,w).map(f=>f.bold||f.big||f.color?d`<span data-o=${f.start} class="fmt ${f.bold?"b":""} ${f.big?"big":""} ${f.color?`c-${f.color}`:""}">${f.text}</span>`:d`<span data-o=${f.start}>${f.text}</span>`),l=(u,w)=>ca(u).map(f=>f.type==="link"?d`<a class="lnk" href=${f.url} target="_blank" rel="noopener noreferrer" title=${f.url} tabindex=${e?"0":"-1"} @click=${g=>this._openLink(g,f.url)}>${m("link")}<span>${f.label}</span></a>`:n(f.text,w+f.start)),c=[],p=r,h=String(t).split(`
`);return h.forEach((u,w)=>{let f=he(u);if(!f)c.push(l(u,p));else{let g=u.slice(f.len),$=o&&o.has(g.replace(/\s+/g," ").trim())?!f.done:f.done,T=C=>{C.stopPropagation(),a&&a(w+s)};c.push(d`<span class="chk-line ${$?"done":""}"><span data-o=${p}>${f.indent}</span><button class="chk" role="checkbox" aria-checked=${$?"true":"false"} aria-label=${`${$?"Desmarcar":"Marcar como feito"}: ${g.trim()||"item"}`} tabindex=${e?"0":"-1"} @click=${T}>${m("check")}</button>${l(g,p+f.len)}</span>`)}w<h.length-1&&c.push(d`<span data-o=${p+u.length}>\n</span>`),p+=u.length+1}),c}_renderMirror(t,e){return d`<div class="ink ink-mirror ${e?"":"normal"}" aria-hidden="true">${this._renderRuns(t)}</div>`}_renderRuns(t){let e=0;return d`${ra(t).map(a=>{let o=e;return e+=a.text.length,d`<span data-o=${o} class="${a.mark?"mk":""} ${a.bold?"lb":""} ${a.big&&!a.mark?"lg":""} ${a.color?`lc c-${a.color}`:""}">${a.text}</span>`})}${/\n$/.test(t)?" ":""}`}_syncMirror(t){let e=t&&t.parentElement&&t.parentElement.querySelector(".ink-mirror");e&&e.scrollTop!==t.scrollTop&&(e.scrollTop=t.scrollTop)}_renderInkView(t,e,a,o=t.text,r=0,s=0){let n=this._view().name==="now",l=n?c=>this._markLine(t,c):c=>this._tickLine(t.id,c);return d`<div class="ink ink-view ${e?"":"normal"}" data-escrever role="textbox" aria-readonly="true" aria-label=${a} tabindex="0" @click=${c=>this._editFromView(c,t)} @keydown=${c=>Pt(c)&&!c.target.closest("a, .chk")&&this._editFromView(c,t)}>${this._inkParts(o,!0,l,n?this._marksOf(t.id):null,r,s)}</div>`}_occ(){let{cur:t}=this._slot(),e=this._peek||t;return e?li(e.min,new Date(this._now),!!t&&e.min===t.min):""}_marksOf(t){let e=(this._data.marks||{})[t],a=this._occ();return new Set(a&&e&&e.at===a?e.lines:[])}async _markLine(t,e){let a=String(t.text||"").split(`
`)[e]||"",o=he(a),r=o?a.slice(o.len).replace(/\s+/g," ").trim():"",s=this._occ();if(!r||!s)return;let n=this._marksOf(t.id),l=!n.has(r);l?n.add(r):n.delete(r);let c=[...n];this._haptic("light");let p=this._data.marks||{},h={...p};c.length?h[t.id]={at:s,lines:c}:delete h[t.id],this._data={...this._data,marks:h};try{await this.api.markLine(t.id,s,r,l)}catch(u){this._data={...this._data,marks:p},this._showToast(`N\xE3o consegui marcar: ${u.message}`)}}_openLink(t,e){t.stopPropagation(),this._haptic("light"),t.currentTarget.href||(t.preventDefault(),window.open(e,"_blank","noopener"))}_offsetAt(t,e){let a=this.renderRoot,o=null,r=0;try{if(t.clientX||t.clientY){if(document.caretPositionFromPoint){let l=document.caretPositionFromPoint(t.clientX,t.clientY,{shadowRoots:[a]});l&&({offsetNode:o,offset:r}=l)}else if(document.caretRangeFromPoint){let l=document.caretRangeFromPoint(t.clientX,t.clientY);l&&({startContainer:o,startOffset:r}=l)}}}catch{o=null}let s=o&&(o.nodeType===3?o.parentElement:o);if(s&&s.dataset&&s.dataset.o!=null&&o.nodeType===3)return Math.min(e.text.length,Number(s.dataset.o)+r);let n=t.target&&t.target.closest&&t.target.closest("[data-o]");return n?Math.min(e.text.length,Number(n.dataset.o)+n.textContent.length):e.text.length}_tickLine(t,e){let a=this._page(t);a&&(this._haptic("light"),this._putPage({...a,text:_i(a.text,e)}),this._queueSave(t,300))}_inkReady(){let t=[...this.renderRoot.querySelectorAll(".pad textarea.ink")];if(!t.length)return null;let e=t.find(o=>o===this.renderRoot.activeElement);if(e)return e;let a=t[t.length-1];return a.focus({preventScroll:!0}),a.setSelectionRange(a.value.length,a.value.length),a}_inkSet(t,e,a){t.value=e,t.setSelectionRange(a,a),t.dispatchEvent(new Event("input",{bubbles:!0,composed:!0})),this.updateComplete.then(()=>this._scrollToCaret(t,a))}_inkCheck(){let t=[...this.renderRoot.querySelectorAll(".pad textarea.ink")].includes(this.renderRoot.activeElement),e=this._inkReady();if(!e)return;this._haptic("light");let a=e.value;if(!t&&a.trim()&&!/\n[ \t]*$/.test(a)){let c=`${/\n$/.test(a)||!a?"":`
`}${Oe} `;return this._inkSet(e,a+c,a.length+c.length)}let o=e.selectionStart,r=a.lastIndexOf(`
`,o-1)+1,s=he(a.slice(r));if(s)return this._inkSet(e,a.slice(0,r)+s.indent+a.slice(r+s.len),Math.max(r+s.indent.length,o-(s.len-s.indent.length)));let n=/^[ \t]*/.exec(a.slice(r))[0],l=r+n.length;this._inkSet(e,`${a.slice(0,l)}${Oe} ${a.slice(l)}`,o+2)}_onBeforeInk(t){if(t.inputType!=="insertLineBreak"&&t.inputType!=="insertParagraph"&&!(t.inputType==="insertText"&&t.data===`
`))return;let e=t.target,a=e.value,o=e.selectionStart;if(o!==e.selectionEnd)return;let r=a.lastIndexOf(`
`,o-1)+1,s=he(a.slice(r));if(!s||o<r+s.len)return;let n=a.indexOf(`
`,o);if(n<0&&(n=a.length),t.preventDefault(),!a.slice(r+s.len,n).trim())return this._inkSet(e,a.slice(0,r)+s.indent+a.slice(n),r+s.indent.length);let l=`
${s.indent}${Oe} `;this._inkSet(e,a.slice(0,o)+l+a.slice(o),o+l.length)}_inkDone(){let t=[...this.renderRoot.querySelectorAll(".pad textarea.ink")].find(e=>e===this.renderRoot.activeElement)||this.renderRoot.querySelector("textarea.ink");t&&(this._haptic("light"),t.blur())}_editFromView(t,e){if(t.target.closest&&t.target.closest("a, .chk")||this._fullOn())return;let a=this._offsetAt(t,e),o=[...this.renderRoot.querySelectorAll(".pad textarea.ink")];if(!o.length)return;let r=o.length>1&&a>o[0].value.length,s=r?o[1]:o[0],n=r?a-o[0].value.length-1:a;(o.length>1||this._spread())&&(this._caretAbs=a),s.focus({preventScroll:!0}),s.setSelectionRange(n,n),this.updateComplete.then(()=>{this.renderRoot.activeElement===s&&(s.setSelectionRange(n,n),this._scrollToCaret(s,n))})}_scrollToCaret(t,e){let a=getComputedStyle(t),o=document.createElement("div");for(let n of["fontFamily","fontSize","fontWeight","lineHeight","letterSpacing","paddingTop","paddingRight","paddingBottom","paddingLeft"])o.style[n]=a[n];Object.assign(o.style,{position:"absolute",visibility:"hidden",left:"-9999px",top:"0",width:`${t.clientWidth}px`,whiteSpace:"pre-wrap",overflowWrap:"anywhere",boxSizing:"border-box"}),o.textContent=t.value.slice(0,e);let r=document.createElement("span");r.textContent="\u200B",o.appendChild(r),this.renderRoot.appendChild(o);let s=r.offsetTop;o.remove(),(s<t.scrollTop||s>t.scrollTop+t.clientHeight-40)&&(t.scrollTop=Math.max(0,s-t.clientHeight/3))}_renderLeafTop(t,e,a=!1,o=!1,r=null){let s=n=>n.preventDefault();return d`<div class="leaf-top">
      <span class="when">${t.created?to(t.created,new Date(this._now)):"folha nova"}</span>
      ${(t.times||[]).length?d`<span class="pin">${m("clock")}${t.times.join(" \xB7 ")}</span>`:v}
      <span class="num">${t.num}/${t.total}</span>
      ${e?d`<button class="icon-btn" @click=${()=>this._openPageMenu(r)} aria-label="Opções da folha">${m("ellipsis")}</button>`:d`<span class="icon-btn ghost"></span>`}
    </div>`}_renderWriteBar(){let t=r=>{r.preventDefault();let s=this.renderRoot.querySelector("textarea.ink");s&&(this._selDown={s:s.selectionStart,e:s.selectionEnd,v:s.value})},e=this._wpop||"",a=r=>{this._haptic("light"),this._wpop=e===r?"":r,this.requestUpdate()},o=(r,s,n,l)=>d`<button type="button" class="wbtn ${l?"on":""}" @pointerdown=${t} @mousedown=${t} @click=${n} aria-label=${r} title=${r} aria-expanded=${l==null?v:l?"true":"false"}>${m(s)}</button>`;return d`<nav class="write" aria-label="Escrever">
      ${e==="cor"?d`<div class="wpop" role="toolbar" aria-label="Cor">
            ${ee.map(r=>{let s=lt(r),n=s?s.label:r;return d`<button type="button" class="fmt-c c-${r}" @pointerdown=${t} @mousedown=${t} @click=${()=>this._inkFormat(r)} aria-label=${n} title=${n}><span></span></button>`})}
            <button type="button" class="fmt-x" @pointerdown=${t} @mousedown=${t} @click=${()=>this._inkFormat("sem-cor")} aria-label="Sem cor" title="Sem cor">${m("eraser")}</button>
          </div>`:v}
      ${e==="emoji"?d`<div class="wpop emojis" role="toolbar" aria-label="Emoji">
            ${this._emojis().map(r=>d`<button type="button" class="emo" @pointerdown=${t} @mousedown=${t} @click=${()=>this._inkEmoji(r)} aria-label=${r}>${r}</button>`)}
          </div>`:v}
      <div class="wtools">
        ${o("Caixa de marcar","square-check",()=>this._inkCheck())}
        ${o("Negrito","bold",()=>this._inkFormat("negrito"))}
        ${o("Maior","a-arrow-up",()=>this._inkFormat("maior"))}
        ${o("Cor","palette",()=>a("cor"),e==="cor")}
        ${o("Emoji","smile",()=>a("emoji"),e==="emoji")}
        <button type="button" class="ink-done" @pointerdown=${t} @mousedown=${t} @click=${()=>this._inkDone()}>${m("check")}Pronto</button>
      </div>
    </nav>`}_emojis(){let t=(Z.get(go,[])||[]).filter(e=>typeof e=="string"&&e.length<=16);return[...new Set([...t,...En])].slice(0,24)}_inkEmoji(t){let e=this._inkReady();if(!e)return;this._haptic("light");let a=e.selectionStart,o=e.selectionEnd;this._inkSet(e,e.value.slice(0,a)+t+e.value.slice(o),a+t.length),Z.set(go,[t,...(Z.get(go,[])||[]).filter(r=>r!==t)].slice(0,8))}_writing(t){clearInterval(this._kbTimer),this.toggleAttribute("writing",t);let e=()=>this._fitPad();if(!t){let o=this._kb;this._kb=0,this.style.removeProperty("--kb"),o&&e();return}let a=()=>{let o=qn();o!==(this._kb||0)&&(this._kb=o,o?this.style.setProperty("--kb",`${o}px`):this.style.removeProperty("--kb"),e())};a(),this._kbTimer=setInterval(a,250)}_inkFormat(t){let e=this._inkReady();if(!e)return;this._haptic("light");let a=e.selectionStart,o=e.selectionEnd,r=this._selDown;this._selDown=null,a===o&&r&&r.s!==r.e&&r.v===e.value&&([a,o]=[r.s,r.e]);let s=a===o?hi(e.value,a,t):ce(e.value,a,o,t);(ee.includes(t)||t==="sem-cor")&&(this._wpop="",this.requestUpdate()),s.text!==e.value&&(e.value=s.text,e.setSelectionRange(s.s,s.e),e.dispatchEvent(new Event("input",{bubbles:!0,composed:!0})))}_shelfCat(){if(!this._catsOn())return"";let t=Z.get(Re,"")||"";return t==="sem"?this._cats().length&&this._allBlocks().some(e=>!this._cat(e.category))?"sem":"":this._cat(t)?t:""}_setShelfCat(t,e=Re){this._haptic("light"),Z.set(e,t),this.requestUpdate()}_searchCat(){if(!this._catsOn())return"";let t=Z.get(Vs,"")||"";return t==="sem"?this._cats().length&&this._allBlocks().some(e=>!this._cat(e.category))?"sem":"":this._cat(t)?t:""}_renderCatChips(t,e){let a=this._catsOn()?this._cats():[];if(!a.length)return v;let o=this._allBlocks().some(s=>!this._cat(s.category)),r=(s,n,l=null,c="")=>d`<button class="pick ${l?"list":""} ${t===s?"on":""}" style=${l?Vt(lt(l.color)||lt("grafite"),this._dark):""} aria-pressed=${t===s?"true":"false"} @click=${()=>this._setShelfCat(s,e)}>${l?d`<span class="dot"></span>`:m(c)}<span>${n}</span></button>`;return d`<div class="chip-row cat-filter" role="group" aria-label="Categoria"><div class="chip-track" style=${Qs(1+a.length+(o?1:0))}>
        ${r("","Todos",null,"layers")} ${a.map(s=>r(s.id,et(s.name,22),s))} ${o?r("sem","Sem categoria",null,"x"):v}
      </div></div>`}_whoNames(){let t=[],e=a=>a&&!t.some(o=>Mt(o,a))&&t.push(a);e(this._me());for(let a of this._people||[])e(a);for(let a of this._allBlocks())e(qe(a.owner||""));return t}_whoOn(){return this._ownersOn()&&(this._whoNames().length>1||this._allBlocks().some(t=>t.owner))}_novoDono(){if(!this._whoOn()||this._view().name!=="shelf")return"";let t=Z.get(_a,"")||"";return t&&t!=="*"&&this._whoNames().find(e=>Mt(e,t))||""}_shelfWho(t=_a){if(!this._whoOn())return"*";let e=Z.get(t,"")||"";if(e==="*")return"*";let a=e&&this._whoNames().find(o=>Mt(o,e));return a||this._me()||"*"}_setShelfWho(t,e=_a){this._haptic("light"),Z.set(e,t===this._me()?"":t),this.requestUpdate()}_ofWho(t,e){return e==="*"||!t.owner||Mt(t.owner,e)}_renderWhoChips(t,e){return this._whoOn()?d`<div class="chip-row who-filter" role="radiogroup" aria-label="De quem"><div class="chip-track" style=${Qs(this._whoNames().length+1)}>
      ${[...this._whoNames(),"*"].map(a=>{let o=a==="*"?t==="*":t!=="*"&&Mt(t,a);return d`<button class="pick ${o?"on":""}" role="radio" aria-checked=${o?"true":"false"} @click=${()=>this._setShelfWho(a,e)}>${m(a==="*"?"users":"user-round")}<span>${a==="*"?"Todos":et(a,18)}</span></button>`})}
    </div></div>`:v}_shelfList(){return Z.get(Ls,"")==="lista"}_setShelfView(t){t!==this._shelfList()&&(this._haptic("light"),Z.set(Ls,t?"lista":""),this.requestUpdate())}_renderShelf(){let t=this._allBlocks(),e=this._shelfCat(),a=this._shelfWho(),o=g=>this._casa("blocos",g.name,(this._cat(g.category)||{}).name||"",this._owner(g)||""),r=g=>this._ofWho(g,a)&&(!e||(e==="sem"?!this._cat(g.category):g.category===e))&&o(g),s=this._blocks().filter(r),n=t.filter(g=>g.archived&&r(g)).sort((g,$)=>$.archived-g.archived),l=Wa(this._schedule()),c=(Z.get(Fe,[])||[]).includes("seu-dia"),{min:p,cur:h}=this._slot(),u=this._shelfAgrupar(),w=this._shelfComo(u),f=d`<button type="button" class="dobrar-tudo" data-cabecas=".shelf-grp > .grp-h" data-escopo=".page" data-min="1" hidden></button>`;return d`
      <section class="page">
        ${this._renderHead("Blocos",null)}
        ${t.length?this._buscaCampo("blocos","Procurar bloco",!s.length&&!n.length,"Nenhum bloco com isso.",f):v}
        ${t.length?d`<div class="panel alto-lista">
              ${this._whoOn()||this._catsOn()&&this._cats().length?this._renderFiltros("blocos-filtros",Cn,this._filtrosVal(a,e)||"Todos os blocos",d`${this._renderWhoChips(a,_a)}${this._renderCatChips(e,Re)}`):v}
              ${this._renderAgrupar(u,w)}
            </div>`:v}
        ${w?this._renderShelfGroups(s,w):this._shelfList()?this._renderShelfList(s,!t.length):this._renderCovers(s,!t.length)}
        ${n.length?this._renderArchived(n):v}
        ${""}
        ${l.length?d`<section class="shelf-grp seu-dia ${c?"shut":""}" data-grupo="seu-dia">
              <button type="button" class="grp-h" tabindex="-1" aria-expanded=${c?"false":"true"} @click=${()=>{let g=new Set(Z.get(Fe,[])||[]);g.has("seu-dia")?g.delete("seu-dia"):g.add("seu-dia"),Z.set(Fe,[...g]),this.requestUpdate()}}><span class="tile">${m("calendar-clock")}</span><b>Seu dia</b><span class="grp-n">${Q(l.reduce((g,$)=>g+$.entries.length,0),"hor\xE1rio","hor\xE1rios")}</span>${m("chevron-down","seta")}</button>
              ${c?v:d`<div class="dia-linhas">${l.map(g=>g.entries.map($=>{let T=this._block($.block);if(!T)return v;let C=$.page?this._page($.page):null,M=$.kind==="period"?`${De($.period).label}`:$.kind==="page"?`Trecho: ${et(Tt(_t(C&&C.text))||"folha",34)}`:"Hor\xE1rio fixo",K=!!h&&h.min===g.min,V=!K&&g.min<p;return d`<button class="day-row ${K?"on":""} ${V?"passou":""}" style=${this._cv(T)} @click=${()=>this._openPage(T.id,$.page||null)}>
                    <b>${le($.min)}</b><span class="dot"></span>
                    <span class="grow"><span class="label">${T.name}</span><span class="hint">${M}</span></span>
                    ${K?d`<span class="now-tag">agora</span>`:V?d`<span class="feito" aria-label="Já passou">${m("check")}</span>`:m("chevron-right")}
                  </button>`}))}</div>`}
            </section>`:v}
      </section>
    `}_shelfAgrupar(){return[...this._catsOn()&&this._cats().length?[["cat","Categoria","tag"]]:[],...this._whoOn()?[["quem","De quem \xE9","user-round"]]:[],...this._invAgrupar(),["hora","Hor\xE1rio","clock"],["nenhum","Nenhum","layout-grid"]]}_invAgrupar(){return[...this._roomsOn()&&this._invRooms().length?[["comodo","C\xF4modo","door-open"]]:[],...this._equipsOn()&&this._invItems().length?[["equip","Equipamento","package"]]:[]]}_shelfComo(t=this._shelfAgrupar()){let e=Z.get(js,"")||"",a=t.some(([o])=>o===e)?e:t[0][0];return a==="nenhum"?"":a}_renderAgrupar(t,e){let a=e||"nenhum",o=t.length>1,r=this._shelfList(),s=c=>{this._haptic("light"),Z.set(js,c),this.requestUpdate()},n=(c,p,h,u,w,f)=>{let g=Z.get(p,!1)===!0;return d`<div class="agrupar ${g?"fechado":""}">
        <button type="button" class="agrupar-l" id=${c} tabindex="-1" aria-expanded=${g?"false":"true"} @click=${()=>(Z.set(p,!g),this.requestUpdate())}>${m(h,"lbl-ic")}<span>${u}</span>${g?d`<span class="agrupar-val">· ${w}</span>`:v}${m("chevron-down","seta")}</button>
        ${g?v:f(c)}
      </div>`},l=[[!1,"Capas","layout-grid"],[!0,"Lista","list"]];return d`${o?n("blocos-agrupar",Sn,"layers","Agrupar por",(t.find(([c])=>c===a)||t[0])[1],c=>d`<div class="seg agrupar-seg" role="radiogroup" aria-labelledby=${c} style="--n:${t.length}">
            ${t.map(([p,h,u])=>d`<button type="button" class=${a===p?"on":""} role="radio" aria-checked=${a===p?"true":"false"} @click=${()=>s(p)}>${m(u)}<span>${h}</span></button>`)}
          </div>`):v}
      ${n("blocos-ver",An,"layout-grid","Ver como",r?"Lista":"Capas",c=>d`<div class="seg agrupar-seg ver-seg" role="radiogroup" aria-labelledby=${c} style="--n:2">
          ${l.map(([p,h,u])=>d`<button type="button" class=${r===p?"on":""} role="radio" aria-checked=${r===p?"true":"false"} @click=${()=>this._setShelfView(p)}>${m(u)}<span>${h}</span></button>`)}
        </div>`)}`}_shelfGroups(t,e){let a=new Map,o=(s,n)=>(a.has(s)?a.get(s):a.set(s,[]).get(s)).push(n),r;if(e==="cat"){for(let s of t)o(this._cat(s.category)?s.category:"",s);r=[...this._cats().map(s=>({k:s.id,nome:s.name,ic:"tag",cor:s.color})),{k:"",nome:"Sem categoria",ic:"tag"}]}else if(e==="quem"){let s=this._whoNames();for(let n of t)o(n.owner?s.find(l=>Mt(l,n.owner))||qe(n.owner):"",n);r=[...s.map(n=>({k:n,nome:n,ic:"user-round"})),{k:"",nome:"De todos",ic:"users"}]}else if(e==="comodo"){let s=this._invRooms();for(let n of t)o(this._roomsOfBlock(n).find(l=>s.some(c=>c.id===l))||"",n);r=[...s.map(n=>({k:n.id,nome:n.nome,ic:"door-open"})),{k:"",nome:"Sem c\xF4modo",ic:"door-open"}]}else if(e==="equip"){let s=this._invItems();for(let n of t)o((n.equips||[]).find(l=>s.some(c=>c.id===l))||"",n);r=[...s.map(n=>({k:n.id,nome:n.nome,ic:"package"})),{k:"",nome:"Sem equipamento",ic:"package"}]}else{let s=St(this._data);for(let n of t){let l=new Set(n.periods||[]);for(let p of[...n.times||[],...this._pagesOf(n.id).flatMap(h=>h.times||[])]){let h=zt(p);h!=null&&l.add(Ft(h,s))}let c=At.filter(p=>l.has(p.id));c.length||o("",n);for(let p of c)o(p.id,n)}r=[...At.map(n=>({k:n.id,nome:n.label,ic:n.icon})),{k:"",nome:"Sem hor\xE1rio",ic:"notebook"}]}return r.filter(s=>a.has(s.k)).map(s=>({...s,blocks:a.get(s.k)}))}_renderShelfGroups(t,e){let a=new Set(Z.get(Fe,[])||[]),o=this._shelfList(),r=s=>{a.has(s)?a.delete(s):a.add(s),Z.set(Fe,[...a]),this.requestUpdate()};return d`${this._shelfGroups(t,e).map(s=>{let n=`${e}:${s.k||"-"}`,l=a.has(n),c=s.cor?Vt(lt(s.cor)||lt("grafite"),this._dark):"";return d`<section class="shelf-grp ${l?"shut":""}" data-grupo=${n}>
          <button type="button" class="grp-h" style=${c} tabindex="-1" aria-expanded=${l?"false":"true"} @click=${()=>r(n)}>
            <span class="tile">${m(s.ic)}</span><b>${s.nome}</b><span class="grp-n">${Q(s.blocks.length,"bloco","blocos")}</span>${m("chevron-down","seta")}
          </button>
          ${l?v:o?this._renderShelfList(s.blocks,!1):this._renderCovers(s.blocks,!1)}
        </section>`})}`}_novoBloco(){return d`<div class="btn-row nova-fim"><button class="btn nova nova-bloco" @click=${()=>this._openBlockSheet(null)}>${m("plus")}Novo bloco</button></div>`}_lapis(t,e){return d`<button type="button" class="lapis ${e}" aria-label="Editar bloco" title="Editar bloco" @click=${a=>{a.stopPropagation(),this._haptic("light"),this._openBlockSheet(t)}}>${m("pencil")}</button>`}_renderCovers(t,e=!0){return d`<div class="shelf">
      ${Bt(t,a=>a.id,a=>{let o=this._pagesOf(a.id).length;return d`<div class="capa" style=${this._cv(a)}>
            <button class="cover" @click=${()=>this._openPage(a.id)} aria-label="Abrir ${a.name}">
              <div class="sticker"><b>${a.name}</b>${this._owner(a)?d`<small><span class="owner">de ${et(this._owner(a),16)}</span></small>`:v}</div>
              <div class="when"><span>${m("notebook-text")}${Q(o,"folha","folhas")}</span></div>
            </button>
            ${this._lapis(a,"na-capa")}
          </div>`})}
    </div>${e?this._novoBloco():v}`}_renderShelfList(t,e=!0){return!t.length&&!e?v:d`<div class="panel shelf-list">
      ${Bt(t,a=>a.id,a=>{let o=this._whenParts(a),r=[Q(this._pagesOf(a.id).length,"folha","folhas"),this._owner(a)?`de ${this._owner(a)}`:"",this._equipNames(a).join(", "),o.length?o.map(s=>s.label).join(" \xB7 "):"Sem hor\xE1rio"].filter(Boolean).join(" \xB7 ");return d`<div class="bl-linha" style=${this._cv(a)}>
            <button class="row block-row" @click=${()=>this._openPage(a.id)} aria-label="Abrir ${a.name}">
              <span class="tile">${m("notebook")}</span>
              <span class="grow"><span class="label">${a.name}</span><span class="hint">${r}</span></span>
              <span class="lapis-lugar"></span>${m("chevron-right","chev")}
            </button>
            ${this._lapis(a,"na-linha")}
          </div>`})}
      ${e?this._novoBloco():v}
    </div>`}_renderArchived(t){let e=this._archOpen;return d`<div class="panel arch-panel">
      <button class="row arch-head ${e?"open":""}" aria-expanded=${e?"true":"false"} @click=${()=>{this._haptic("light"),this._archOpen=!e,this.requestUpdate()}}>
        <span class="tile muted">${m("archive")}</span>
        <span class="grow"><span class="label">Arquivados (${t.length})</span></span>
        ${m("chevron-down","chev")}
      </button>
      ${e?Bt(t,a=>a.id,a=>d`<button class="row arch-row" style=${this._cv(a)} @click=${()=>this._openPage(a.id)} aria-label="Abrir ${a.name} (arquivado)">
              <span class="tile">${m("notebook")}</span>
              <span class="grow"><span class="label">${a.name}</span><span class="hint">${[Q(this._pagesOf(a.id).length,"folha","folhas"),this._owner(a)?`de ${this._owner(a)}`:"",`arquivado ${this._day(a.archived)}`].filter(Boolean).join(" \xB7 ")}</span></span>
              ${m("chevron-right","chev")}
            </button>`):v}
    </div>`}_day(t){let e=new Date(t),a=o=>String(o).padStart(2,"0");return`em ${a(e.getDate())}/${a(e.getMonth()+1)}${e.getFullYear()!==new Date(this._now).getFullYear()?`/${e.getFullYear()}`:""}`}_renderBlock(t){let e=this._block(t);return e?d`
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
            <span class="tile dh-ic" style=${this._cv(e)} aria-hidden="true">${m("notebook")}</span>
          <div class="dh-text">
            ${(()=>{let a=[this._catsOn()&&this._cat(e.category)&&this._cat(e.category).name,this._owner(e)?`de ${this._owner(e)}`:""].filter(Boolean).join(" \xB7 ");return a?d`<div class="overline">${a}</div>`:v})()}
            <h1 class="display fit-title">${e.name}</h1>
          </div>
          </div>
        </div>
        ${e.archived?d`<div class="hint-card arch-card"><button type="button" class="arch-txt" title="Ajustes do bloco" @click=${()=>this._openBlockSheet(e)}>${m("archive")}<span>Arquivado ${this._day(e.archived)}. Não abre sozinho.</span></button><button class="text-btn" @click=${()=>this._setArchived(e,!1)}>${m("archive-restore")}Desarquivar</button></div>`:v}
        ${this._renderPad({tall:!0})}
      </section>
    `:d`<section class="page">
        <div class="panel"><div class="empty"><div class="em-icon">${m("circle-alert")}</div><h3>Bloco não encontrado</h3><p>Ele pode ter sido excluído em outro aparelho.</p></div></div>
        <button class="btn outline" style="width:100%" @click=${()=>this._go("/blocos",!0)}>${m("library")}Ver blocos</button>
      </section>`}_spread(){return!this._roll()&&this._wide&&(this._spreadWide||this._fullOn())}_roll(){return this._app("view","caderno")==="rolar"&&!this._fullOn()}_fullOn(){if(!this._full||!this._wide||!this._fullAllowed())return!1;let t=this._view();return t.name==="block"||t.name==="now"}_fullAgora(){this._view().name!=="now"||!this._data||(this._peek=null,this._choice=null,this._setPad(this._nowPad()))}_fullAllowed(){return this._app("full_off",!1)!==!0}_renderFullBtn(){if(!this._wide||!this._fullAllowed())return v;let t=this._full?"Sair da tela cheia":"Tela cheia";return d`<button class="mic-top full-btn ${this._full?"on":""}" @click=${()=>this._setFull(!this._full)} aria-label=${t} title=${t}>${m(this._full?"minimize":"maximize")}<span class="top-lbl">${t}</span></button>`}_setFull(t){if(this._haptic("light"),t){let o=[...this.renderRoot.querySelectorAll(".pad textarea.ink")].find(r=>r===this.renderRoot.activeElement);o&&o.blur()}this._full=t,this._fullAgora();let e=document.documentElement;try{window.frameElement&&(e=window.frameElement)}catch{}let a=e.ownerDocument;this._fsDoc!==a&&(this._fsDoc&&this._fsDoc.removeEventListener("fullscreenchange",this._onFsChange),this._fsDoc=a,a.addEventListener("fullscreenchange",this._onFsChange));try{t&&!a.fullscreenElement&&e.requestFullscreen&&e.requestFullscreen().catch(()=>{}),!t&&a.fullscreenElement&&a.exitFullscreen&&a.exitFullscreen().catch(()=>{})}catch{}}_renderSearch(){let t=this._query.trim(),e=bt(t),a=Z.get(Hs,!1)===!0,o=this._shelfWho(Bs),r=this._searchCat(),s=w=>!r||(r==="sem"?!this._cat(w.category):w.category===r),n=this._data.pages.filter(w=>{let f=this._block(w.block);return f&&(a||!f.archived)&&this._ofWho(f,o)&&s(f)}),l=w=>+!!this._block(w.block).archived,c=[];e&&(c=n.filter(w=>bt(w.text).includes(e)).sort((w,f)=>l(w)-l(f)||f.updated-w.updated).slice(0,80));let p=this._allBlocks().filter(w=>(a||!w.archived)&&this._ofWho(w,o)&&s(w)&&(!e||bt(w.name).includes(e))).sort((w,f)=>+!!w.archived-+!!f.archived),h=this._buscaAgrupar(),u=this._buscaComo(h);return d`
      <section class="page">
        ${this._renderHead("Folhas",null)}
        <div class="busca-linha">
          <label class="search-box">
            ${m("search")}
            <input type="search" placeholder="Procurar" .value=${this._query} @input=${w=>this._query=w.target.value} enterkeyhint="search" aria-label="Procurar nas folhas" />
            ${this._query?d`<button class="icon-btn" style="width:40px;height:40px" @click=${()=>this._query=""} aria-label="Limpar">${m("x")}</button>`:v}
          </label>
          ${""}
          ${this._sel?v:d`<button type="button" class="dobrar-tudo" data-cabecas=".shelf-grp > .grp-h" data-escopo=".page" data-min="1" hidden></button>`}
        </div>
        ${this._renderSearchFilters(o,a,p.length?this._renderBuscaAgrupar(h,u):v)}
        ${p.length?this._renderSearchBlocks(p,t,u):v}
        ${e?this._sel?v:c.length?d`<p class="page-sub" style="margin-top:0">${Q(c.length,"folha encontrada","folhas encontradas")}</p>
                <div class="panel" data-resultados>
                  ${c.map(w=>{let f=this._block(w.block),g=_t(w.text),$=Tt(g)||"Folha sem t\xEDtulo";return d`<button class="result" data-resultado style=${this._cv(f)} @click=${()=>this._openPage(f.id,w.id)}>
                      <span class="dot"></span>
                      <span class="r-main">
                        <span class="r-title">${this._highlight(et($,70),t)}</span>
                        <span class="r-snip">${this._highlight(this._snippet(g,$,e),t)}</span>
                        <span class="r-meta">${f.name}${f.archived?" \xB7 arquivado":""} · ${to(w.updated,new Date(this._now))}</span>
                      </span>
                    </button>`})}
                </div>`:p.length?v:d`<div class="panel"><div class="empty"><div class="em-icon">${m("search")}</div><h3>Nada encontrado</h3><p>Nenhuma folha com “${et(t,30)}”.</p></div></div>`:p.length?v:d`<p class="page-sub" style="margin-top:0">Procure qualquer palavra em todas as folhas.</p>`}
        ${this._sel?this._renderSelBar(p):v}
      </section>
    `}_renderSearchFilters(t,e,a=v){let o=this._searchCat(),r=[this._filtrosVal(t,o),e?"Com arquivados":""].filter(Boolean).join(", ")||"Todos os blocos";return d`<div class="panel alto-lista">${this._renderFiltros("filtros",Mn,r,d`${this._renderWhoChips(t,Bs)}
        ${this._renderCatChips(o,Vs)}
        <div class="chip-row search-opts"><button class="pick ${e?"on":""}" aria-pressed=${e?"true":"false"} @click=${()=>{this._haptic("light"),Z.set(Hs,!e),this.requestUpdate()}}>${m("archive")}<span>Incluir arquivados</span></button></div>`)}${a}</div>`}_renderFiltros(t,e,a,o){let r=Z.get(e,!1)===!0;return d`<button type="button" class="filters-label" id=${t} tabindex="-1" aria-expanded=${r?"false":"true"} @click=${()=>{this._haptic("light"),Z.set(e,!r),this.requestUpdate()}}>${m("sliders-horizontal","lbl-ic")}<span>Filtros</span>${r&&a?d`<span class="filters-val">· ${a}</span>`:v}</button>
      ${r?v:d`<div class="filtros" role="group" aria-labelledby=${t}>${o}</div>`}`}_filtrosVal(t,e){let a=[];return this._whoOn()&&a.push(t==="*"?"Todos":t),this._catsOn()&&e&&a.push(e==="sem"?"Sem categoria":(this._cat(e)||{}).name||""),a.filter(Boolean).join(", ")}_renderSearchBlocks(t,e,a=""){let o=this._sel,r=this._catsOn()&&this._cats().length>0||this._ownersOn(),s=o?t.filter(h=>o.has(h.id)).length:0,n=s>0&&s===t.length,l=o?d`<div class="sel-head on">
          <button class="icon-btn" @click=${()=>this._selEnd()} aria-label="Cancelar seleção">${m("x")}</button>
          <span class="sel-n">${s?Q(s,"selecionado","selecionados"):"Selecionar"}</span>
          <button class="text-btn" data-sel-all @click=${()=>this._selAll(t,n)}>${m(n?"x":"square-check")}${n?"Nenhum":"Todos"}</button>
        </div>`:d`<div class="sel-head">
          <span class="sel-n">${Q(t.length,"bloco","blocos")}</span>
          ${r?d`<button class="text-btn" data-sel-start @click=${()=>this._selStart()}>${m("list-checks")}Selecionar</button>`:v}
        </div>`,c=h=>d`<div class="panel shelf-list search-blocks">
        ${Bt(h,u=>u.id,u=>{let w=this._cat(u.category),f=[w?w.name:"",Q(this._pagesOf(u.id).length,"folha","folhas"),this._owner(u)?`de ${this._owner(u)}`:"",u.archived?"arquivado":""].filter(Boolean).join(" \xB7 "),g=o&&o.has(u.id);return o?d`<button class="row block-row selr ${g?"on":""}" style=${this._cv(u)} role="checkbox" aria-checked=${g?"true":"false"} @click=${()=>this._selToggle(u.id)}>
                  <span class="sel-mark" aria-hidden="true">${m("check")}</span>
                  <span class="tile">${m("notebook")}</span>
                  <span class="grow"><span class="label">${this._highlight(u.name,e)}</span><span class="hint">${f}</span></span>
                </button>`:d`<div class="bl-linha" style=${this._cv(u)}><button class="row block-row" @click=${()=>this._openPage(u.id)} @contextmenu=${$=>{r&&($.preventDefault(),this._selStart(u.id))}} aria-label="Abrir ${u.name}">
                  <span class="tile">${m("notebook")}</span>
                  <span class="grow"><span class="label">${this._highlight(u.name,e)}</span><span class="hint">${f}</span></span>
                  <span class="lapis-lugar"></span>${m("chevron-right","chev")}
                </button>${this._lapis(u,"na-linha")}</div>`})}
      </div>`;if(!a)return d`${l}${c(t)}`;let p=new Set(Z.get(Ns,[])||[]);return d`${l}${this._shelfGroups(t,a).map(h=>{let u=`${a}:${h.k||"-"}`,w=p.has(u),f=h.cor?Vt(lt(h.cor)||lt("grafite"),this._dark):"";return d`<section class="shelf-grp ${w?"shut":""}" data-grupo=${u}>
        <button type="button" class="grp-h" style=${f} tabindex="-1" aria-expanded=${w?"false":"true"} @click=${()=>{w?p.delete(u):p.add(u),Z.set(Ns,[...p]),this.requestUpdate()}}><span class="tile">${m(h.ic)}</span><b>${h.nome}</b><span class="grp-n">${Q(h.blocks.length,"bloco","blocos")}</span>${m("chevron-down","seta")}</button>
        ${w?v:c(h.blocks)}
      </section>`})}`}_buscaAgrupar(){return[...this._catsOn()&&this._cats().length?[["cat","Categoria","tag"]]:[],...this._whoOn()?[["quem","De quem \xE9","user-round"]]:[],...this._invAgrupar(),["nenhum","Nenhum","layout-grid"]]}_buscaComo(t=this._buscaAgrupar()){let e=Z.get(Is,"")||"",a=t.some(([o])=>o===e)?e:t[0][0];return a==="nenhum"?"":a}_renderBuscaAgrupar(t,e){if(t.length<2)return v;let a=Z.get(Ds,!1)===!0,o=e||"nenhum",r=(t.find(([s])=>s===o)||t[0])[1];return d`<div class="agrupar ${a?"fechado":""}">
      <button type="button" class="agrupar-l" id="buscar-agrupar" tabindex="-1" aria-expanded=${a?"false":"true"} @click=${()=>(Z.set(Ds,!a),this.requestUpdate())}>${m("layers","lbl-ic")}<span>Agrupar por</span>${a?d`<span class="agrupar-val">· ${r}</span>`:v}${m("chevron-down","seta")}</button>
      ${a?v:d`<div class="seg agrupar-seg" role="radiogroup" aria-labelledby="buscar-agrupar" style="--n:${t.length}">
            ${t.map(([s,n,l])=>d`<button type="button" class=${o===s?"on":""} role="radio" aria-checked=${o===s?"true":"false"} @click=${()=>{this._haptic("light"),Z.set(Is,s),this.requestUpdate()}}>${m(l)}<span>${n}</span></button>`)}
          </div>`}
    </div>`}_renderSelBar(t){let e=t.filter(a=>this._sel.has(a.id)).length;return d`<div class="sel-bar"><button class="btn primary" data-sel-change ?disabled=${!e} @click=${()=>this._openBulk(t)}>${m("pencil")}${e?`Alterar ${Q(e,"bloco","blocos")}`:"Alterar"}</button></div>`}_selStart(t=null){if(this._haptic("light"),!this._sel){this._sel=new Set(t?[t]:[]);try{history.pushState({...history.state||{},rvSel:!0},"")}catch{}}}_selEnd(){history.state&&history.state.rvSel?history.back():this._sel=null}_selToggle(t){this._haptic("light");let e=new Set(this._sel);e.has(t)?e.delete(t):e.add(t),this._sel=e}_selAll(t,e){this._haptic("light"),this._sel=new Set(e?[]:t.map(a=>a.id))}_openBulk(t){let e=t.filter(a=>this._sel.has(a.id)).map(a=>a.id);e.length&&this._openSheet("bulk",{ids:e,category:null,owner:null})}_renderBulkSheet(){let t=this._form,e=Q(t.ids.length,"bloco","blocos"),a=this._cats(),o=this._ownersOn()?this._whoNames():[],r=(n,l,c,p=null,h=null)=>{let u=t[n]===l;return d`<button class="pick ${h?"list":""} ${u?"on":""}" role="radio" aria-checked=${u?"true":"false"} style=${h||v} @click=${()=>this._setForm({[n]:l})}>${p?m(p):h?d`<span class="dot"></span>`:v}<span>${c}</span></button>`},s=t.category!==null||t.owner!==null;return d`
      ${this._sheetHead(`Alterar ${e}`)}
      ${this._catsOn()&&a.length?d`<div class="field">
            <span class="flabel" id="bk-cat">${m("tag","lbl-ic")}Categoria</span>
            <div class="chip-row grid bulk-pick" role="radiogroup" aria-labelledby="bk-cat">
              ${r("category",null,"Manter")}${a.map(n=>r("category",n.id,et(n.name,22),null,this._cv(n)))}${r("category","","Sem categoria")}
            </div>
          </div>`:v}
      ${this._ownersOn()?d`<div class="field">
            <span class="flabel" id="bk-owner">${m("user-round","lbl-ic")}De quem é</span>
            <div class="chip-row grid bulk-pick" role="radiogroup" aria-labelledby="bk-owner">
              ${r("owner",null,"Manter")}${r("owner","","Todos","users")}${o.map(n=>r("owner",n,et(n,18),"user-round"))}
            </div>
          </div>`:v}
      <div class="sheet-actions">
        <button class="btn primary" data-bulk-ok ?disabled=${!s} @click=${()=>this._applyBulk()}>${m("check")}Aplicar</button>
      </div>
    `}async _applyBulk(){let t=this._form,e=[];for(let o of t.ids){let r=this._block(o);if(!r)continue;let s={};t.category!==null&&(r.category||"")!==t.category&&(s.category=t.category),t.owner!==null&&!Mt(r.owner||"",t.owner)&&(r.owner||t.owner)&&(s.owner=t.owner),Object.keys(s).length&&e.push({id:o,change:s,before:{category:r.category||"",owner:r.owner||""}})}if(await this._closeSheet(),!e.length)return this._showToast("Nada mudou.");let a=async o=>{for(let r of o)this._putBlock(await this.api.saveBlock({id:r.id,...r.change}))};try{await a(e)}catch(o){return this._showToast(`N\xE3o consegui alterar: ${o.message}`)}this._selEnd(),this._showToast(Q(e.length,"bloco alterado","blocos alterados"),{label:"Desfazer",run:()=>a(e.map(o=>({id:o.id,change:Object.fromEntries(Object.keys(o.change).map(r=>[r,o.before[r]]))}))).catch(o=>this._showToast(`N\xE3o consegui desfazer: ${o.message}`))})}_snippet(t,e,a){let r=t.slice(t.indexOf(e)+e.length).replace(/\s+/g," ").trim()||"",s=Ga(r).indexOf(a);return s<=60?r.slice(0,160):`\u2026${r.slice(s-40,s+120)}`}_highlight(t,e){if(!e)return t;let a=Ga(t),o=bt(e);if(!o)return t;let r=[],s=0,n;for(;(n=a.indexOf(o,s))!==-1;)n>s&&r.push(t.slice(s,n)),r.push(d`<mark>${t.slice(n,n+o.length)}</mark>`),s=n+o.length;return s<t.length&&r.push(t.slice(s)),r}_configTabs(){return[["integracoes","Integra\xE7\xF5es","blocks","integra\xE7\xF5es"],["dados","Dados","archive","dados e backup"],["aparencia","Apar\xEAncia","palette","apar\xEAncia"],["opcoes","Op\xE7\xF5es","toggle-right","op\xE7\xF5es"]]}_configTab(){let t=this._configTabs(),e=this._view().tab;return t.some(a=>a[0]===e)?e:t[0][0]}_configPath(t){return t==="integracoes"?"/config":`/config/${t}`}_sideOn(){return!!this._sideWide&&!this._fullOn()}_moreRows(){let t=this._configTabs().map(o=>o[3]),e=`${t.slice(0,-1).join(", ")} e ${t[t.length-1]}.`,a=this._sideOn();return[...this._catsOn()?[["/categorias","tag","Categorias","Para agrupar os blocos, cada uma com a sua cor."]]:[],["/graficos","chart-column","Gr\xE1ficos","Blocos, folhas, ritmo de escrita, checklists e hor\xE1rios."],["/relatorio","clipboard-list","Relat\xF3rio de anota\xE7\xF5es","Os blocos e as folhas, para imprimir ou salvar em PDF."],["/config","sliders-horizontal","Configura\xE7\xF5es",e[0].toUpperCase()+e.slice(1)],["/sobre","info","Sobre","CorrerIA Code, os apps e o GitHub."]].filter(([o])=>!(a&&$n.includes(o)))}_memoriaIaCall(t,e={}){return this.api.memoriaIa(t,e)}_secHead(t,e,a=null){return d`<div class="mais-head"><span class="mais-ic" aria-hidden="true">${m(t)}</span><h2>${e}</h2></div>${a?d`<p class="panel-lead">${a}</p>`:v}`}_renderFoot(){return d`<p class="foot"><b>MemorIA</b><br />v${this._version} · Cadernos de anotação que abrem na hora certa.</p>`}_renderMore(){return d`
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
    `}_renderConfig(){let t=this._configTabs(),e=this._configTab(),a=s=>{s!==e&&(this._haptic("light"),this._go(this._configPath(s),!0,history.state&&history.state.rvUp?{rvUp:!0}:null))},o,r=this._buscando("config");return r||this._cfgTodas?o=d`${this._renderInventarioPanel()} ${this._renderCorreriaPanel()} ${this._renderAiPanel()} ${this._aiOn()&&this.api.memoriaIa?this._renderMemoriaIa():v} ${this._aiOn()&&this.api.voiceStatus?this._renderVoicePanel():v}
        ${this._aiOn()?this._renderUsage():v} ${this._renderSensorPanel()} ${this._renderDataPanel()} ${this._renderAppearanceTab()} ${this._renderOptionsTab()}`:e==="integracoes"?o=d`${this._renderInventarioPanel()} ${this._renderCorreriaPanel()} ${this._renderAiPanel()} ${this._aiOn()&&this.api.memoriaIa?this._renderMemoriaIa():v} ${this._aiOn()&&this.api.voiceStatus?this._renderVoicePanel():v}
        ${this._aiOn()?this._renderUsage():v} ${this._renderSensorPanel()}`:e==="dados"?o=this._renderDataPanel():e==="aparencia"?o=this._renderAppearanceTab():o=this._renderOptionsTab(),d`
      <section class="page config-page">
        ${this._renderHead("Configura\xE7\xF5es",null,!0)}
        ${this._buscaCampo("config","Procurar",!1,"",d`<button type="button" class="dobrar-tudo" data-cabecas=".panel > .mais-head" data-escopo=".page" data-todas hidden></button>`)}<p class="busca-nada" id="config-nada" hidden>Nenhuma configuração com isso.</p>
        ${r?d`<div class="config-tudo">${o}</div>`:d`<div class="tabs-wrap"><div class="seg compact more-tabs" role="tablist" aria-label="Seções de Configurações" @scroll=${()=>this._markTabs()}>
          ${t.map(([s,n,l])=>d`<button class=${e===s?"on":""} role="tab" aria-selected=${e===s?"true":"false"} @click=${()=>a(s)}>${m(l)}<span>${n}</span></button>`)}
        </div><span class="tabs-fim esq" aria-hidden="true">${m("chevron-left")}</span><span class="tabs-fim dir" aria-hidden="true">${m("chevron-right")}</span></div>
        <div role="tabpanel" aria-label=${t.find(s=>s[0]===e)[1]}>${o}</div>`}
      </section>
    `}_buscaConfig(){let t=this.renderRoot&&this.renderRoot.querySelector(".config-page .config-tudo");if(!t)return;let e=this._buscaCartoes(t,"config"),a=this.renderRoot.querySelector("#config-nada");a&&(a.hidden=e||!this._buscando("config"))}_switch(t,e,a){return d`<label class="switch"><input type="checkbox" switch role="switch" .checked=${t} @change=${a} aria-label=${e} /><span class="track"></span></label>`}_renderAppearanceTab(){let t=this._accentDaily(),e=t?this._accent().id:this._app("accent","lilas");return d`
      <div class="panel">
        ${this._secHead("contrast","Tema","Cada aparelho guarda a sua escolha.")}
        ${Gi({theme:this._theme,onTheme:a=>this._setTheme(a),icon:m})}
      </div>
      <div class="panel">
        ${this._secHead("palette","Cor do app","Vale para todos os aparelhos. Num bloco, vale a cor dele.")}
        <div class="row switch-row daily-row">
          <div class="grow"><div class="label">${m("calendar-days","lbl-ic")}Cor do dia</div><div class="hint">Muda a cor do app todo dia.</div></div>
          ${this._switch(t,"Cor do dia",a=>this._saveSettings({app:{accent_daily:a.target.checked?null:!1}}))}
        </div>
        ${ts({palette:Ht,value:e,onPick:a=>this._saveSettings({app:{accent:a,accent_daily:!1}})})}
      </div>
      <div class="panel">
        ${this._secHead("pen-line","Letra de m\xE3o")}
        <div class="row switch-row">
          <div class="grow"><div class="label">${m("pen-line","lbl-ic")}Folhas com letra de mão</div><div class="hint" style="white-space:normal">Como num caderno de verdade.</div></div>
          ${this._switch(this._app("hand",!0),"Letra de m\xE3o",a=>this._saveSettings({app:{hand:a.target.checked}}))}
        </div>
      </div>
    `}_renderOptionsTab(){let t=St(this._data),e=this._catsOn(),a=this._ownersOn(),o=this._app("view","caderno"),r=(s,n,l)=>d`<button role="radio" aria-checked=${o===s?"true":"false"} class=${o===s?"on":""}
      @click=${()=>this._saveSettings({app:{view:s==="rolar"?"rolar":null}})}>${m(l)}${n}</button>`;return d`<div class="panel" id="modo-ver">
      ${this._secHead("book-open","Modo de ver")}
      <div class="row" style="display:block">
        <div class="label">${m("book-open","lbl-ic")}As folhas</div>
        <div class="seg view-seg" role="radiogroup" aria-label="Modo de ver" style="margin-top:8px">${r("caderno","Caderno","notebook")}${r("rolar","Rolar","file-text")}</div>
        <div class="hint" style="white-space:normal;margin-top:8px">${o==="rolar"?"As folhas uma embaixo da outra: a tela rola.":"Uma folha de cada vez, como num caderno."}</div>
      </div>
      ${""}
      <div class="row switch-row">
        <div class="grow"><div class="label">${m("maximize","lbl-ic")}Tela cheia</div><div class="hint" style="white-space:normal">O botão no alto do caderno: só a folha, na tela toda, como numa TV.</div></div>
        ${this._switch(this._fullAllowed(),"Tela cheia",s=>this._saveSettings({app:{full_off:s.target.checked?null:!0}}))}
      </div>
    </div>
    <div class="panel" id="organizar">
      ${this._secHead("library","Blocos")}
      <div class="row switch-row">
        <div class="grow"><div class="label">${m("tag","lbl-ic")}Usar categorias</div><div class="hint" style="white-space:normal">A categoria de cada bloco e o filtro em Blocos.</div></div>
        ${this._switch(e,"Usar categorias",s=>this._saveSettings({app:{cats_off:s.target.checked?null:!0}}))}
      </div>
      <div class="row switch-row">
        <div class="grow"><div class="label">${m("users","lbl-ic")}Controle por pessoa</div><div class="hint" style="white-space:normal">De quem é cada bloco, o Agora de cada pessoa e o filtro De quem.</div></div>
        ${this._switch(a,"Controle por pessoa",s=>this._saveSettings({app:{owners_off:s.target.checked?null:!0}}))}
      </div>
    </div>
    <div class="panel" id="periodos">
      ${this._secHead("sun-moon","Per\xEDodos do dia","Blocos ligados a um per\xEDodo abrem sozinhos a partir desse hor\xE1rio. Hor\xE1rios exatos ficam em cada bloco ou folha.")}
      ${At.map(s=>d`<div class="row">
          <span class="tile" style=${Vt(this._accent(),this._dark)}>${m(s.icon)}</span>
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
    </div>`:v}async _copyShortcut(){let t=this.renderRoot.querySelector("#mm-atalho");try{await navigator.clipboard.writeText(t.value),this._showToast("Caminho copiado")}catch{t.focus(),t.select(),this._showToast("Toque e segure no texto para copiar")}}_renderInventarioPanel(){let t=this._rooms||{},e=this._roomsOn(),a=this._equipsOn(),o=(t.comodos||[]).length,r=(t.itens||[]).length,s=v;if(e||a){let l=!!this._roomsBusy,c=[e&&o?Q(o,"c\xF4modo","c\xF4modos"):"",a&&r?Q(r,"equipamento","equipamentos"):""].filter(Boolean).join(" \xB7 "),p=l?"off":c?t.erro?"warn":"ok":"bad",h=l?"Verificando\u2026":c||(t.encontrado?"Nada cadastrado":"InventarIA n\xE3o encontrado"),u=l?"":t.erro||(c?"":t.encontrado?"Cadastre os c\xF4modos e os itens no InventarIA.":"Instale ou atualize o InventarIA neste Home Assistant.");s=d`<div class="sub-op"><div class="sub-box"><div class="ai-state ${p}"><span class="dot"></span><div><b>${h}</b>${u?d`<span>${u}</span>`:v}</div></div>
        <div class="ai-actions"><button class="btn outline" ?disabled=${l} @click=${()=>this._refreshRooms()}>${m("rotate-ccw")}Verificar de novo</button></div></div></div>`}let n=(l,c,p,h,u)=>d`<div class="row switch-row">
      <div class="grow"><div class="label">${m(c,"lbl-ic")}${l}</div><div class="hint" style="white-space:normal">${h}</div></div>
      ${this._switch(p,l,w=>this._toggleInv(u,w.target.checked))}
    </div>`;return d`<div class="panel" id="inventario">
      ${this._secHead("house","InventarIA","Para ligar um bloco a um c\xF4modo ou a um equipamento da casa.")}
      ${n("Usar c\xF4modos","door-open",e,"Cada bloco pode ter c\xF4modos, e Blocos agrupa por c\xF4modo.","rooms_on")}
      ${n("Usar equipamentos","package",a,"Cada bloco pode ser de um equipamento. O InventarIA mostra as anota\xE7\xF5es na ficha dele.","equips_on")}
      ${(e||a)&&(!t.encontrado||t.bens)?n("Usar bens","car",this._app("bens_on",!1)===!0,"Um bloco pode ser de um bem, como a casa ou o carro.","bens_on"):v}
      ${s}
    </div>`}async _toggleInv(t,e){await this._saveSettings({app:{[t]:e?!0:null}}),await this._refreshRooms()}async _refreshRooms(){if(this.api.rooms){this._roomsBusy=!0,this.requestUpdate();try{this._rooms=await this.api.rooms(!0)}catch{}this._roomsBusy=!1,this.requestUpdate()}}_renderCorreriaPanel(){let t=this._app("correria",!1)===!0,e=this._correria&&this._correria.ultimo,a="";if(e&&e.em){let o=new Date(e.em);if(!Number.isNaN(o.getTime())){let r=new Date(this._now),s=Math.round((new Date(r.getFullYear(),r.getMonth(),r.getDate())-new Date(o.getFullYear(),o.getMonth(),o.getDate()))/864e5),n=s===0?"hoje":s===1?"ontem":`em ${String(o.getDate()).padStart(2,"0")}/${String(o.getMonth()+1).padStart(2,"0")}`;a=`${e.cliente||"CorrerIA"} usou ${n} \xE0s ${da(o)}`}}return d`<div class="panel" id="correria">
      ${this._secHead("zap","CorrerIA","O CorrerIA junta os apps da casa no WhatsApp e em qualquer IA com MCP.")}
      <div class="row switch-row">
        <div class="grow"><div class="label">${m("zap","lbl-ic")}Usar com o CorrerIA</div><div class="hint" style="white-space:normal">Pelo WhatsApp ou por uma IA com MCP, a IA lê e muda os seus blocos.</div></div>
        ${this._switch(t,"Usar com o CorrerIA",o=>this._saveSettings({app:{correria:o.target.checked?!0:null}}))}
      </div>
      ${t?d`<div class="sub-op"><div class="sub-box"><div class="ai-state ${a?"ok":"off"} correria-uso"><span class="dot"></span><div>${a?d`<b>${a}</b>`:d`<b>Ainda não usado</b><span>No app CorrerIA, conecte o WhatsApp ou uma IA com MCP.</span>`}</div></div></div></div>`:v}
    </div>`}_renderSensorPanel(){let t=this._app("sensor",!0);return d`<div class="panel" id="sensor">
      ${this._secHead("activity","Sensores no Home Assistant","Para usar em pain\xE9is e automa\xE7\xF5es do Home Assistant.")}
      <div class="row switch-row">
        <div class="grow"><div class="label">${m("activity","lbl-ic")}Criar sensores</div><div class="hint" style="white-space:normal">Os blocos de agora viram sensores no Home Assistant.</div></div>
        ${this._switch(t,"Criar sensores",e=>this._saveSettings({app:{sensor:e.target.checked}}))}
      </div>
      ${t?d`<div class="sub-op"><div class="sub-box sensor-list">
            ${[["sensor.memoria_agora","o bloco e a folha do momento"],...this._aiOn()?[["sensor.memoria_ia_hoje","chamadas de IA hoje, com erros, cota e tokens estimados"]]:[]].map(([e,a])=>d`<div class="sensor-row"><code>${e}</code><span>${a}</span></div>`)}
          </div></div>`:v}
    </div>`}_renderCategories(){let t=this._cats(),e=this._blocks(),a=t.filter(c=>!c.inactive&&this._casa("cats",c.name)),o=t.filter(c=>c.inactive&&this._casa("cats",c.name)),r=this._buscando("cats"),s=(c,p,h)=>d`<div class="mais-head"><span class="mais-ic" aria-hidden="true">${m(c)}</span><h2>${p}</h2><small class="mh-count">${h}</small></div>`,n=d`<button type="button" class="dobrar-tudo" data-cabecas=".cats-panel > .mais-head" data-escopo=".page" data-min="1" hidden></button>`,l=c=>{let p=e.filter(w=>w.category===c.id),h=this._data.blocks.filter(w=>w.archived&&w.category===c.id).length,u=[p.length?`${Q(p.length,"bloco","blocos")}: ${p.map(w=>w.name).join(", ")}`:h?"":"Nenhum bloco",h?Q(h,"arquivado","arquivados"):""].filter(Boolean).join(" \xB7 ");return d`<button class="row cat-row" style=${Vt(lt(c.color)||lt("grafite"),this._dark)} @click=${()=>this._openCategorySheet(c)}>
        <span class="tile">${m("tag")}</span>
        <div class="grow"><div class="label">${c.name}</div><div class="hint">${u}</div></div>
        ${m("chevron-right","chev")}
      </button>`};return d`<section class="page">
      ${this._renderHead("Categorias",null,!0)}
      ${t.length>1?this._buscaCampo("cats","Procurar categoria",!a.length&&!o.length,"Nenhuma categoria com esse nome.",n):t.length?d`<div class="dobrar-linha">${n}</div>`:v}
      ${a.length||!r?d`<section class="panel cats-panel" id="cats-ativas">
            ${t.length?s("tag","Ativas",a.length):v}
            ${t.length?a.length?Bt(a,c=>c.id,l):d`<div class="row"><div class="hint">Nenhuma categoria ativa.</div></div>`:d`<div class="empty"><div class="em-icon">${m("tag")}</div><h3>Agrupe os blocos</h3><p>Por exemplo Trabalho, Casa e Estudos. Em Blocos, filtre por categoria.</p></div>`}
            ${t.length?v:d`<div class="btn-row nova-fim"><button class="btn nova nova-cat" @click=${()=>this._openCategorySheet(null)}>${m("plus")}Nova categoria</button></div>`}
          </section>`:v}
      ${o.length?d`<section class="panel cats-panel inativas ${r?"buscando":""}" id="cats-inativas" data-inicio-fechado>${s("eye-off","Inativas",o.length)}${Bt(o,c=>c.id,l)}</section>`:v}
    </section>`}_renderAbout(){return d`<section class="page">
      ${this._renderHead("Sobre",null,!0)} ${Xi({app:"MemorIA",version:this._version})}
    </section>`}_renderDataPanel(){let t=this._backups,e={csv:"sheet",json:"braces",zip:"archive"},a=(o,r,s,n)=>d`<li>
      <div class="ot"><b>${m(e[o],"lbl-ic")}${r}</b><span>${s}</span></div>
      <a class="btn outline sm" href=${this.api.exportUrl(o)||"#"} download @click=${l=>this._export(o,l)}>${m("download")}${n}</a>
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
          <button class="btn primary sm" ?disabled=${this._busy==="backup"||t&&t.available===!1} @click=${()=>this._createBackup()}>${m("archive")}${this._busy==="backup"?"Criando\u2026":"Criar backup"}</button>
          <button class="btn outline sm" @click=${()=>this._openBackups()}>${m("archive-restore")}Ver backups</button>
        </div>
        ${t&&t.available===!1?d`<p class="data-note">A pasta share não está disponível para o app.</p>`:v}
      </div>
      <div class="panel">
        ${this._secHead("upload","Importar","Um .zip ou .json exportado pelo MemorIA. Antes, o app guarda uma c\xF3pia do que existe hoje.")}
        <div class="btn-row sec-actions"><button class="btn outline sm" @click=${()=>this._pickImport()}>${m("upload")}Escolher arquivo</button></div>
      </div>
      <div class="panel">
        ${this._secHead("archive-restore","Vers\xF5es anteriores","Uma c\xF3pia a cada 10 minutos de uso e antes de importar, restaurar ou come\xE7ar do zero. Ficam as 3 autom\xE1ticas e as 3 de antes mais recentes.")}
        <div class="btn-row sec-actions"><button class="btn outline sm" @click=${()=>this._openVersions()}>${m("archive-restore")}Ver versões</button></div>
      </div>
      <div class="panel" id="onde">
        ${this._secHead("database","Onde ficam os dados",d`Os blocos, as folhas e os ajustes em <code>/data/memoria.json</code>, no backup do Home Assistant; as versões anteriores em <code>/data/versoes</code>.`)}
      </div>
      <div class="panel">
        ${this._secHead("trash","Come\xE7ar do zero","Apaga tudo, menos as configura\xE7\xF5es: os blocos e as folhas. Ficam as categorias, os hor\xE1rios e os ajustes. Uma c\xF3pia fica em Vers\xF5es anteriores.")}
        <div class="btn-row sec-actions"><button class="btn danger sm" @click=${()=>this._confirmErase()}>${m("trash")}Apagar tudo</button></div>
      </div>
    </div>`}_renderAiPanel(){let t=this._ai||{},e=t.entities||[],a=this._app("ai_entity",""),o=this._app("ai_photos",""),r=this._aiChecking?"off":t.ready&&t.images?"ok":t.ready?"warn":"bad",s=this._aiChecking?"Verificando\u2026":t.ready&&t.images?"Pronta para ler fotos":t.ready?"S\xF3 l\xEA mensagens":"N\xE3o configurada",n="";t.ready&&(n=`Usando ${t.using.name}${a?"":" (a IA padr\xE3o do Home Assistant)"}.`,t.photos&&(n+=` Para fotos, ${t.photos.name}.`)),t.reason&&(n=`${n} ${t.reason}`.trim());let l=this._aiOn(),c=d`${this._secHead("sparkles","IA","Usa a IA configurada no Home Assistant.")}
      <div class="row switch-row ai-switch">
        <div class="grow"><div class="label">${m("sparkles","lbl-ic")}Usar IA</div><div class="hint" style="white-space:normal">Leitura por IA, Conversar e Falar.</div></div>
        ${this._switch(l,"Usar IA",p=>this._setAiOn(p.target.checked))}
      </div>`;return l?d`<div class="panel" id="leitura-ia">
      ${c}
      <div class="sub-op"><div class="sub-box">
      <div class="ai-state ${r}"><span class="dot"></span><div><b>${s}</b>${n?d`<span>${n}</span>`:v}</div></div>
      ${e.length||a||o?d`<label class="field" style="margin:14px 0 0">
              <span class="flabel">${m("message-circle","lbl-ic")}Para conversar</span>
              <select class="select" aria-label="IA para conversar" @change=${p=>this._chooseAi(p.target.value)}>
                <option value="" ?selected=${!a}>Padrão do Home Assistant</option>
                ${e.map(p=>d`<option value=${p.id} ?selected=${p.id===a}>${p.name}${p.available?"":" (indispon\xEDvel)"}</option>`)}
                ${a&&!e.some(p=>p.id===a)?d`<option value=${a} selected>${a} (não encontrada)</option>`:v}
              </select>
            </label>
            <label class="field" style="margin:14px 0 0">
              <span class="flabel">${m("scan-text","lbl-ic")}Para ler fotos e PDFs</span>
              <select class="select" aria-label="IA para ler fotos e PDFs" @change=${p=>this._chooseAi(p.target.value,"ai_photos")}>
                <option value="" ?selected=${!o}>Igual à de conversar</option>
                ${e.filter(p=>p.images||p.id===o).map(p=>d`<option value=${p.id} ?selected=${p.id===o}>${p.name}${p.available?"":" (indispon\xEDvel)"}</option>`)}
                ${o&&!e.some(p=>p.id===o)?d`<option value=${o} selected>${o} (não encontrada)</option>`:v}
              </select>
            </label>`:v}
      ${t.ready&&t.images?v:d`<div class="steps-box">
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
      <div class="ai-actions"><button class="btn outline" ?disabled=${this._aiChecking} @click=${()=>this._refreshAi()}>${m("rotate-ccw")}Verificar de novo</button></div>
    </div>`:d`<div class="panel" id="leitura-ia">${c}</div>`}_renderSheet(){if(!this._sheet)return v;let t=v;this._sheet==="block"?t=this._renderBlockSheet():this._sheet==="category"?t=this._renderCategorySheet():this._sheet==="link"?t=this._renderLinkSheet():this._sheet==="chat"?t=this._renderChatSheet():this._sheet==="pagemenu"?t=this._renderPageMenu():this._sheet==="new"?t=this._renderNewSheet():this._sheet==="confirm"?t=this._renderConfirm():this._sheet==="versions"?t=this._renderVersions():this._sheet==="backups"?t=this._renderBackups():this._sheet==="bulk"&&(t=this._renderBulkSheet());let e=this._form||{},a=this._sheet==="block"||this._sheet==="category"?{color:e.color}:this._block(e.target||e.page&&this._page(e.page)&&this._page(e.page).block),o=a?lt(a.color):null,r=o?`--rv-accent:${o.fill};--rv-accent-ink:${this._dark?o.fill:o.ink};--rv-accent-soft:${pa(o.fill,this._dark?.18:.14)};`:"";return d`
      <div class="scrim ${this._sheet==="chat"?"chat-scrim":""}" @click=${()=>this._sheetBack()}></div>
      <div class="sheet ${Tn.has(this._sheet)?"larga":""} ${this._sheet==="chat"?"sheet-chat":""}" tabindex="-1" role="dialog" aria-modal="true" style=${r} @keydown=${s=>s.key==="Escape"&&this._sheetBack()}>
        <div class="grab"></div>
        ${t}
      </div>
      ${this._renderSair()}
    `}_sheetHead(t,e,a=""){return d`<div class="sheet-head">
      ${e?d`<button class="icon-btn back" @click=${e} aria-label="Voltar">${m("chevron-left")}</button>`:v}
      <h3 class="display">${m(a||Pn(t),"sh-ic")}${t}</h3>
      <button class="icon-btn" tabindex="-1" @click=${()=>this._sheetBack()} aria-label="Fechar">${m("x")}</button>
    </div>`}_timeSelect(t,e,a){let o=Rt(t)||"",r=Array.from({length:48},(s,n)=>`${Ie(n>>1)}:${n%2?"30":"00"}`);return o&&!r.includes(o)&&(r.push(o),r.sort()),d`<select class="select time-select" aria-label=${e} @change=${s=>Rt(s.target.value)&&a(Rt(s.target.value))}>
      ${r.map(s=>d`<option value=${s} ?selected=${s===o}>${s}</option>`)}
    </select>`}_timePicker(t,e="Hor\xE1rio"){let a=s=>s.closest(".add-time-wrap").querySelectorAll("select"),o=s=>{let[n,l]=a(s.currentTarget);n.value="",l.value="",this._tpHour="",window.__selectSheet&&window.__selectSheet.open&&window.__selectSheet.open(n)},r=this._tpHour||"00";if(this._tpTyping===e){let s=n=>{let l=Rt(Zs(n.value));if(!l){this._showToast("Escreva o hor\xE1rio, como 07:10"),n.focus();return}this._tpTyping="",this.requestUpdate(),t(l)};return d`<span class="add-time-wrap"><span class="tp-digitar">
        <input class="tp-input" type="text" inputmode="numeric" maxlength="5" placeholder="07:10" aria-label="Horário" enterkeyhint="done"
          @input=${n=>n.target.value=Zs(n.target.value)}
          @keydown=${n=>{Pt(n)?(n.preventDefault(),s(n.target)):n.key==="Escape"&&(this._tpTyping="",this.requestUpdate())}} />
        <button class="icon-btn tp-ok" aria-label="Pôr o horário" @click=${n=>s(n.currentTarget.parentElement.querySelector("input"))}>${m("check")}</button>
        <button class="icon-btn tp-x" aria-label="Cancelar" @click=${()=>(this._tpTyping="",this.requestUpdate())}>${m("x")}</button>
      </span></span>`}return d`<span class="add-time-wrap"><button class="pick add-time" @click=${o}>${m("plus")}<span>${e}</span></button>
      <select class="tp-box" tabindex="-1" aria-label="Hora" @change=${s=>{if(s.target.value==="digitar"){s.target.value="",this._tpTyping=e,this.requestUpdate(),this.updateComplete.then(()=>{let l=this.renderRoot.querySelector(".tp-input");l&&l.focus()});return}this._tpHour=s.target.value,this.requestUpdate();let n=a(s.target)[1];this.updateComplete.then(()=>window.__selectSheet&&window.__selectSheet.open(n))}}><option value="" hidden selected></option><option value="digitar">Digitar o horário</option>${Array.from({length:24},(s,n)=>d`<option value=${Ie(n)}>${Ie(n)}h</option>`)}</select>
      <select class="tp-box" tabindex="-1" aria-label="Minutos" @change=${s=>{let n=Rt(`${this._tpHour}:${s.target.value}`),[l,c]=a(s.target);l.value="",c.value="",n&&t(n)}}><option value="" hidden selected></option>${Array.from({length:12},(s,n)=>d`<option value=${Ie(n*5)}>${r}:${Ie(n*5)}</option>`)}</select>
    </span>`}_renderBlockSheet(){let t=this._form,e=St(this._data),a=o=>this._setForm({periods:t.periods.includes(o)?t.periods.filter(r=>r!==o):[...t.periods,o]});return d`
      ${this._sheetHead(t.id?"Ajustes do bloco":"Novo bloco")}
      <label class="field">
        <span class="flabel">${m("pencil","lbl-ic")}Nome</span>
        <input type="text" maxlength="60" .value=${t.name} placeholder="Ex.: Diário, Treino, Trabalho" @input=${o=>this._setForm({name:o.target.value})} @keydown=${o=>Pt(o)&&this._saveBlockSheet()} />
      </label>
      ${this._catsOn()?d`<div class="field">
        <span class="flabel">${m("tag","lbl-ic")}Categoria</span>
        <div class="chip-row grid cat-pick">
          <button class="pick ${!t.category&&t.newCat==null?"on":""}" @click=${()=>this._setForm({category:"",newCat:null})}>${m("x")}<span>Sem categoria</span></button>
          ${this._cats().filter(o=>!o.inactive||o.id===t.category).map(o=>d`<button class="pick list ${t.category===o.id&&t.newCat==null?"on":""}" style=${Vt(lt(o.color)||lt("grafite"),this._dark)} @click=${()=>this._setForm({category:o.id,newCat:null})}><span class="dot"></span><span>${et(o.name,22)}</span></button>`)}
          <button class="pick ${t.newCat!=null?"on":""}" @click=${()=>{this._setForm({newCat:t.newCat==null?"":t.newCat}),this.updateComplete.then(()=>{let o=this.renderRoot.querySelector(".new-cat input");o&&o.focus()})}}>${m("plus")}<span>Nova</span></button>
        </div>
        ${t.newCat!=null?d`<label class="new-cat"><input type="text" maxlength="40" .value=${t.newCat} placeholder="Nome da nova categoria" aria-label="Nome da nova categoria" @input=${o=>this._setForm({newCat:o.target.value})} @keydown=${o=>Pt(o)&&this._saveBlockSheet()} /></label>`:v}
      </div>`:v}
      ${this._ownersOn()?this._renderOwnerPick(t):v}
      ${this._renderInvFields(t)}
      <div class="field">
        <span class="flabel">${m("palette","lbl-ic")}Cor da capa</span>
        <div class="swatches">
          ${Ht.map(o=>d`<button class="sw ${t.color===o.id?"on":""}" style="--c:${o.fill}" aria-label=${o.label} @click=${()=>this._setForm({color:o.id})}>${t.color===o.id?m("check"):v}</button>`)}
        </div>
      </div>
      <div class="field">
        <span class="flabel">${m("notebook-text","lbl-ic")}Folha</span>
        <div class="papers">
          ${ii.map(o=>d`<button class="paper-opt ${t.paper===o?"on":""}" @click=${()=>this._setForm({paper:o})}><span class="sw-paper ${o}"></span>${yn[o]}</button>`)}
        </div>
      </div>
      <div class="field" data-vazio="Nunca">
        <span class="flabel">${m("clock","lbl-ic")}Quando abrir sozinho</span>
        <div class="chip-row grid periods-pick">
          ${At.map(o=>d`<button class="pick ${t.periods.includes(o.id)?"on":""}" aria-pressed=${t.periods.includes(o.id)?"true":"false"} @click=${()=>a(o.id)}>${m(o.icon)}<span>${o.label}</span><small class="pick-sub">${e[o.id]}</small></button>`)}
        </div>
        <div class="time-list" style="margin-top:10px">
          ${t.times.map(o=>d`<span class="time-chip">${o}<button aria-label="Tirar ${o}" @click=${()=>this._setForm({times:t.times.filter(r=>r!==o)})}>${m("x")}</button></span>`)}
          ${t.times.length<24?this._timePicker(o=>this._setForm({times:[...new Set([...t.times,o])].sort()}),t.times.length?"Outro hor\xE1rio":"Hor\xE1rio exato"):v}
        </div>
      </div>
      ${t.periods.length||t.times.length?this._durPick(t.dur||0,o=>this._setForm({dur:o})):v}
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
            </div>
          </div>`:v}
      <div class="sheet-actions">
        ${t.id?d`<button class="btn danger" @click=${()=>this._confirmDeleteBlock()} aria-label="Apagar bloco">${m("trash")}</button>`:v}
        <button class="btn primary" ?disabled=${t.busy} @click=${()=>this._saveBlockSheet()}>${m(t.id?"check":"plus")}${t.id?"Salvar":"Adicionar"}</button>
      </div>
    `}_renderInvFields(t){let e=this._roomsOn(),a=e||this._equipsOn()?this._invRooms():[],o=this._equipsOn()?this._invItems():[];if(!(e&&a.length)&&!o.length)return v;let r=t.equips||[],s=Ms({rooms:a,items:o,sel:t.rooms||[],eqs:r,where:t.where||""}),n=e?s.rooms:[],l=s.items,c=(t.rooms||[]).filter(f=>f!==s.bensId),p=(f,g,$)=>d`<button class=${s.now===f?"on":""} aria-pressed=${s.now===f?"true":"false"} @click=${()=>s.now!==f&&this._setForm(Cs(f,{bensId:s.bensId,items:o,eqs:r}))}>${m(g)}<span>${$}</span></button>`,h=s.bensId?d`<div class="field where-field" data-chave="Onde">
          <span class="flabel">${m("map-pin","lbl-ic")}Onde</span>
          <div class="seg where" role="group" aria-label="Nenhum, Casa ou Bens">${p("nenhum","x","Nenhum")}${p("casa","house","Casa")}${p("bens","car","Bens")}</div>
        </div>`:v,u=v;if(n.length){let f=$=>this._setForm({rooms:c.includes($)?c.filter(T=>T!==$):[...c,$]}),g=n.length>1&&n.every($=>c.includes($.id));u=d`<div class="field" data-chave="Cômodo">
        <span class="flabel">${m("door-open","lbl-ic")}${c.length>1?"C\xF4modos":"C\xF4modo"}</span>
        <div class="chip-row grid room-pick">
          <button class="pick ${c.length?"":"on"}" aria-pressed=${c.length?"false":"true"} @click=${()=>this._setForm({rooms:[]})}>${m("x")}<span>Nenhum</span></button>
          ${n.length>1?d`<button class="pick all-rooms ${g?"on":""}" aria-pressed=${g?"true":"false"} @click=${()=>this._setForm({rooms:g?[]:n.map($=>$.id)})}>${m("house")}<span>Todos</span></button>`:v}
          ${n.map($=>d`<button class="pick ${c.includes($.id)?"on":""}" aria-pressed=${c.includes($.id)?"true":"false"} @click=${()=>f($.id)}>${m("door-open")}<span>${et($.nome,22)}</span></button>`)}
        </div>
      </div>`}let w=v;if(l.length){let f=s.bens?s.bensId:c.find(g=>n.some($=>$.id===g))||null;w=d`<div class="field" data-chave="Equipamento" data-varios=${s.bens?"V\xE1rios bens":"V\xE1rios equipamentos"}>
        <span class="flabel">${m(s.bens?"car":"package","lbl-ic")}${s.bens?r.length>1?"Bens":"Bem":r.length>1?"Equipamentos":"Equipamento"}</span>
        ${Ss({lit:{html:d,nothing:v},icon:g=>m(g),items:l,bens:s.bens,room:f,roomName:f&&(a.find(g=>g.id===f)||{}).nome||"",value:r,query:t.eqQ||"",more:!!t.eqMore,adding:!!t.eqAdding,onQuery:g=>this._setForm({eqQ:g,eqMore:!1}),onMore:()=>this._setForm({eqMore:!0}),onPick:g=>this._setForm({equips:[...new Set([...r,g])].slice(0,10),eqQ:"",eqMore:!1,eqAdding:!1}),onRemove:g=>this._setForm({equips:r.filter($=>$!==g)}),onAdd:()=>this._setForm({eqAdding:!0,eqQ:"",eqMore:!1})})}
      </div>`}return d`${h}${u}${w}`}_renderOwnerPick(t){let e=this._people||[],a=qe(t.owner||"");if(!e.length)return d`<label class="field">
        <span class="flabel">${m("user-round","lbl-ic")}De quem é</span>
        <input type="text" maxlength="80" .value=${t.owner||""} placeholder="Todos" aria-label="De quem é" @input=${r=>this._setForm({owner:r.target.value})} />
      </label>`;let o=a&&!e.some(r=>Mt(r,a))?[...e,a]:e;return d`<div class="field">
      <span class="flabel">${m("user-round","lbl-ic")}De quem é</span>
      <div class="chip-row grid owner-pick" role="radiogroup" aria-label="De quem é">
        ${["",...o].map(r=>{let s=r?Mt(a,r):!a;return d`<button class="pick ${s?"on":""}" role="radio" aria-checked=${s?"true":"false"} @click=${()=>this._setForm({owner:r})}>${m(r?"user-round":"users")}<span>${r||"Todos"}</span></button>`})}
      </div>
    </div>`}_renderCategorySheet(){let t=this._form;return d`
      ${this._sheetHead(t.id?"Categoria":"Nova categoria")}
      <label class="field">
        <span class="flabel">${m("pencil","lbl-ic")}Nome</span>
        <input type="text" maxlength="40" data-obrigatorio="name" aria-required="true" aria-invalid=${this._falta==="name"?"true":"false"} .value=${t.name} placeholder="Ex.: Trabalho, Casa, Estudos" @input=${e=>this._setForm({name:e.target.value})} @keydown=${e=>Pt(e)&&this._saveCategorySheet()} />
      </label>
      <div class="field">
        <span class="flabel">${m("palette","lbl-ic")}Cor</span>
        <div class="swatches">
          ${Ht.map(e=>d`<button class="sw ${t.color===e.id?"on":""}" style="--c:${e.fill}" aria-label=${e.label} @click=${()=>this._setForm({color:e.id})}>${t.color===e.id?m("check"):v}</button>`)}
        </div>
      </div>
      ${""}
      ${t.id?d`<div class="field cat-opts">
            <span class="flabel">${m("sliders-horizontal","lbl-ic")}Opções</span>
            <div class="opt-rows">
              <div class="row">
                <div class="grow">
                  <div class="label">${m("eye-off","lbl-ic")}Inativa</div>
                  <div class="hint">Fica em Inativas e sai da escolha dos blocos novos. Os blocos dela continuam com ela.</div>
                </div>
                <label class="switch"><input type="checkbox" switch role="switch" .checked=${!!t.inactive} @change=${e=>this._setForm({inactive:e.target.checked})} aria-label="Inativa" /><span class="track"></span></label>
              </div>
            </div>
          </div>`:v}
      <div class="sheet-actions">
        ${t.id&&!(t.inactive&&this._data.blocks.some(e=>e.category===t.id))?d`<button class="btn danger" @click=${()=>this._confirmDeleteCategory()} aria-label="Apagar categoria">${m("trash")}</button>`:v}
        <button class="btn primary" ?disabled=${t.busy} @click=${()=>this._saveCategorySheet()}>${m(t.id?"check":"plus")}${t.id?"Salvar":"Adicionar"}</button>
      </div>
    `}_renderPageMenu(){let t=this._page(this._form.page);if(!t)return this._sheetHead("Folha");let e=this._pagesOf(t.block),a=e.indexOf(t),o=this._block(t.block),r=o&&o.archived?[...this._blocks(),o]:this._blocks(),s=this._form,n=s.times||[],l=c=>[...new Set(c.map(Rt).filter(Boolean))].sort();return d`
      ${this._sheetHead(`Folha ${a+1} de ${e.length}`)}
      <div class="field">
        <span class="flabel">${m("clock","lbl-ic")}Mostrar esta folha às…</span>
        <div class="time-list">
          ${n.map(c=>d`<span class="time-chip">${c}<button aria-label="Tirar ${c}" @click=${()=>this._setForm({times:n.filter(p=>p!==c)})}>${m("x")}</button></span>`)}
          ${this._timePicker(c=>this._setForm({times:l([...n,c])}),n.length?"Outro hor\xE1rio":"Escolher hor\xE1rio")}
        </div>
      </div>
      ${n.length?this._durPick(s.dur||0,c=>this._setForm({dur:c})):v}
      ${r.length>1?d`<div class="field">
            <span class="flabel">${m("notebook","lbl-ic")}Bloco</span>
            <div class="chip-row grid block-pick">
              ${r.map(c=>d`<button class="pick list ${s.block===c.id?"on":""}" style=${this._cv(c)} @click=${()=>this._setForm({block:c.id})}><span class="dot"></span><span>${et(c.name,22)}</span></button>`)}
            </div>
          </div>`:v}
      <div class="field page-opts" data-vazio="Adicionar link, Copiar texto">
        <span class="flabel">${m("sliders-horizontal","lbl-ic")}Opções</span>
        <div class="opt-rows">
          ${""}
          <button class="menu-row op-dica" @click=${()=>this._openLinkSheet(t.id)}>${m("link")}<span class="op-txt"><b>Adicionar link</b><small>Põe no fim da folha um site que abre num toque.</small></span></button>
          <button class="menu-row op-dica" @click=${()=>this._copyPage(t.id)}>${m("copy")}<span class="op-txt"><b>Copiar texto</b><small>Copia a folha inteira para colar em outro lugar.</small></span></button>
        </div>
      </div>
      ${""}
      <div class="sheet-actions">
        <button class="btn danger" @click=${()=>this._confirmDeletePage(t.id)} aria-label="Apagar folha" title="Apagar folha">${m("trash")}</button>
        <button class="btn primary" @click=${()=>this._savePageMenu()}>${m("check")}Salvar</button>
      </div>
    `}_renderNewSheet(){let t=this._form,e=this._aiEff(),a=this._blocks(),o=this._block(t.target),r=()=>{if(history.state&&history.state.rvStep&&this._passo)return history.go(history.state.rvOver?-2:-1);this._importToken=0,this._setForm({step:"pick",error:null,note:null})},s=t.error?d`<div class="imp-error">${m("circle-alert")}<span>${t.error}</span></div>`:v,n=t.images&&t.images.length?d`<div class="thumbs">${t.images.map(p=>p.pdf?d`<span class="thumb-pdf" title=${p.nome||"PDF"}>${m("file-text")}</span>`:d`<img src=${p.url} alt="" width="72" height="72" loading="lazy" decoding="async" />`)}</div>`:v,l=d`<div class="new-strip">
      <button class="main" @click=${()=>this._write()}>${m("pen-line")}<span>Escrever${o&&a.length<=1?` em ${et(o.name,20)}`:""}</span></button>
    </div>`,c=(p=v)=>a.length>1?d`<div class="field">
            <span class="flabel">${m("notebook","lbl-ic")}No bloco</span>
            <div class="chip-row grid block-pick">
              ${a.map(h=>d`<button class="pick list ${t.target===h.id?"on":""}" style=${this._cv(h)} @click=${()=>this._setForm({target:h.id})}><span class="dot"></span><span>${et(h.name,22)}</span></button>`)}
            </div>
            ${p}
          </div>`:p;if(t.step==="text")return d`
        ${this._sheetHead("Colar mensagem",r)}
        <label class="field">
          <span class="flabel">${m("message-square-text","lbl-ic")}Mensagem</span>
          <textarea rows="7" .value=${t.text} placeholder="Cole aqui a mensagem do WhatsApp, e-mail ou anotação…" @input=${p=>this._setForm({text:p.target.value,error:null})}></textarea>
        </label>
        ${s} ${c()}
        <div class="sheet-actions ${e.ready?"tri":""}">
          <button class="btn outline" @click=${()=>this._pasteClipboard()}>${m("clipboard-paste")}Colar</button>
          ${e.ready?d`<button class="btn outline" ?disabled=${!(t.text||"").trim()} @click=${()=>this._readText(!1)}>${m("notebook-text")}Como está</button>`:v}
          <button class="btn primary" ?disabled=${!(t.text||"").trim()} @click=${()=>this._readText(!0)}>${e.ready?d`${m("sparkles")}Organizar`:d`${m("plus")}Adicionar`}</button>
        </div>
        ${e.ready||e.off?v:d`<p class="sheet-note">Sem IA configurada: a mensagem vira uma folha do jeito que está.</p>`}
      `;if(t.step==="voice")return this._renderVoiceStep(this._sheetHead("Falar",()=>(this._stopVoice(),r())));if(t.step==="escrever")return d`
        ${this._sheetHead("Escrever",r,"pen-line")}
        <textarea class="review-text" .value=${t.result||""} aria-label="Texto da folha" placeholder="Escreva a folha…" @input=${p=>this._setForm({result:p.target.value})}></textarea>
        ${c()}
        <div class="sheet-actions">
          <button class="btn primary" ?disabled=${!(t.result||"").trim()||t.busy} @click=${()=>this._createFromText(t.result)}>${m("plus")}Adicionar${o?` em ${et(o.name,18)}`:""}</button>
        </div>
      `;if(t.step==="loading")return d`
        ${this._sheetHead("Lendo\u2026")}
        ${n}
        <div class="imp-loading"><span class="spin">${m("loader-circle")}</span><span>${t.loadingText||"Lendo\u2026"}</span></div>
        <div class="sheet-actions">
          <button class="btn outline" @click=${()=>{this._importToken=0,this._setForm({step:t.prevStep||"pick"})}}>${m("x")}Cancelar</button>
        </div>
      `;if(t.step==="review"){let p=t.provider==="local"?"texto original":t.provider?`lido por ${t.provider}`:"";return d`
        ${this._sheetHead("Revisar folha",r)}
        ${n}
        ${p?d`<p class="sheet-note top">${p[0].toUpperCase()}${p.slice(1)}.</p>`:v}
        ${t.heard?d`<div class="heard">${m("mic")}<span>${t.heard}</span></div>`:v}
        ${t.note?d`<div class="imp-error soft">${m("sparkles")}<span>${t.note}</span></div>`:v}
        <textarea class="review-text" .value=${t.result} aria-label="Texto da folha" @input=${h=>this._setForm({result:h.target.value})}></textarea>
        ${e.images?d`<div class="extra-row chip-row grid two">
              <button class="pick" @click=${()=>this._pickFiles("photos")}>${m("images")}<span>Mais fotos</span></button>
              <button class="pick" @click=${()=>this._openCamera()}>${m("scan-text")}<span>Digitalizar mais</span></button>
            </div>`:v}
        ${c()}
        <div class="sheet-actions">
          <button class="btn primary" ?disabled=${!(t.result||"").trim()} @click=${()=>this._createFromText(t.result)}>${m("plus")}Adicionar${o?` em ${et(o.name,18)}`:""}</button>
        </div>
      `}return d`
      ${this._sheetHead("Nova folha")}
      ${c(l)}
      <div class="imp-options">
        ${e.ready&&this._voice&&this._voice.ready?d`<button class="imp-opt" @click=${()=>(this._passoEntra(),this._setForm({step:"voice",error:null,heard:""}),this.updateComplete.then(()=>this._startVoice()))}>
              <span class="imp-ic">${m("mic")}</span>
              <span class="imp-tx"><b>Falar</b><small>Diga a anotação; a IA organiza</small></span>
              ${m("chevron-right")}
            </button>`:v}
        <button class="imp-opt" @click=${()=>(this._passoEntra(),this._setForm({step:"text",error:null}),this._focusSheetText())}>
          <span class="imp-ic">${m("message-square-text")}</span>
          <span class="imp-tx"><b>Colar mensagem</b><small>WhatsApp, e-mail, anotação</small></span>
          ${m("chevron-right")}
        </button>
        ${e.off?v:d`<button class="imp-opt" ?disabled=${!e.images} @click=${()=>this._pickFiles("photos")}>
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
            <button class="text-btn inline" @click=${()=>this._openAiSettings()}>${m("sparkles")}Ver IA</button></span></div>`:v}
      ${s}
    `}async _openBackups(){this._openSheet("backups",{}),await this._loadBackups(),this._sheet==="backups"&&this.requestUpdate()}_renderBackups(){let t=this._backups,e=a=>a>1048576?`${(a/1048576).toFixed(1).replace(".",",")} MB`:`${Math.max(1,Math.round(a/1024))} KB`;return d`
      ${this._sheetHead("Backups")}
      ${t?t.available===!1?d`<div class="imp-error">${m("circle-alert")}<span>A pasta share não está disponível para o app.</span></div>`:!t.backups||!t.backups.length?d`<p class="sheet-note top">Ainda não há backups.</p>`:d`<div class="data-list">
                ${t.backups.slice(0,10).map(a=>d`<div class="data-item"><div><b>${this._dateTime(a.date)}</b><span title=${a.name}>${e(a.size)} · ${a.name}</span></div>
                    <button class="btn outline sm" @click=${()=>this._confirmRestoreBackup(a)}>${m("archive-restore")}Restaurar</button></div>`)}
              </div>`:d`<div class="imp-loading"><span class="spin">${m("loader-circle")}</span><span>Carregando…</span></div>`}
    `}_renderVersions(){let t=this._form,e={"antes-de-importar":"antes de importar","antes-de-restaurar":"antes de restaurar","antes-de-apagar":"antes de apagar tudo"};return d`
      ${this._sheetHead("Vers\xF5es anteriores")}
      ${t.error?d`<div class="imp-error">${m("circle-alert")}<span>${t.error}</span></div>`:t.list==null?d`<div class="imp-loading"><span class="spin">${m("loader-circle")}</span><span>Carregando…</span></div>`:t.list.length?d`<div class="data-list">
                ${t.list.map(a=>d`<div class="data-item"><div><b>${this._dateTime(a.when)}</b><span>${Q(a.blocks,"bloco","blocos")} · ${Q(a.pages,"folha","folhas")} · ${e[a.reason]||"autom\xE1tica"}</span></div>
                    <button class="btn outline sm" @click=${()=>this._confirmRestoreVersion(a)}>${m("archive-restore")}Restaurar</button></div>`)}
              </div>`:d`<p class="sheet-note top">Ainda não há versões anteriores. Elas aparecem depois das primeiras alterações.</p>`}
    `}_renderConfirm(){let t=this._form,e=t.icon||On(t.label);return d`
      <div class="sheet-head"><h3 class="display">${m(e,"sh-ic")}${t.title}</h3></div>
      <p class="confirm-text">${t.text}</p>
      <div class="sheet-actions">
        <button class="btn outline" @click=${()=>this._sheetBack()}>${m("x")}Cancelar</button>
        <button class="btn ${t.danger||/^Apagar/.test(t.label)?"danger":"primary"}" @click=${()=>t.run()}>${m(e)}${t.label}</button>
      </div>
    `}_renderCamera(){let t=this._cam;if(!t)return v;let e=t.shots.length;return d`
      <div class="cam" role="dialog" aria-label="Digitalizar com IA">
        <video playsinline muted autoplay></video>
        ${t.flash?d`<div class="cam-flash" .key=${t.flash}></div>`:v}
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
              <p class="cam-hint">${t.status==="starting"?"Abrindo a c\xE2mera\u2026":e?`${Q(e,"p\xE1gina","p\xE1ginas")}. Fotografe outra ou toque em Pronto.`:"Enquadre a anota\xE7\xE3o e toque no bot\xE3o"}</p>`}
        <div class="cam-bottom">
          <div class="cam-shots">${t.shots.slice(-3).map(a=>d`<img src=${a.url} alt="" width="44" height="44" decoding="async" />`)}${e>3?d`<span>+${e-3}</span>`:v}</div>
          <button class="cam-shutter" aria-label="Fotografar" ?disabled=${t.status!=="live"||e>=6} @click=${()=>this._shoot()}><span></span></button>
          <button class="cam-done" ?disabled=${!e} @click=${()=>this._useShots()}>${m("check")}Pronto${e?` (${e})`:""}</button>
        </div>
      </div>
    `}_renderToast(){if(!this._toast)return v;let t=this._toast;return d`<div class="toast ${this._sheet?"has-sheet":""}" role="status">
      <span>${t.text}</span>
      ${t.action?d`<button @click=${()=>{this._toast=null,t.action.run()}}>${m(t.action.icon||(t.action.label==="Desfazer"?"rotate-ccw":"chevron-right"))}${t.action.label}</button>`:v}
    </div>`}};customElements.get("memoria-app")||customElements.define("memoria-app",bo);wo();var Gs=Es(location.search);Gs&&qs(window);var Dn=document.getElementById("app"),ya=document.createElement("memoria-app");ya.janela=Gs;ya.env=zs();ya.api=new wa;Dn.replaceChildren(ya);})();
