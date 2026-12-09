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
`,s='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>',n='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',l='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg>',c='<svg class="ss-lupa" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',p=y=>String(y||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/\s+/g," ").trim(),h=()=>{if(document.getElementById("ss-css"))return;let y=document.createElement("style");y.id="ss-css",y.textContent=r,(document.head||document.documentElement).appendChild(y)};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",h):h();let u=y=>y.parentNode&&y.parentNode.host&&y.parentNode.nodeType===11?y.parentNode.host:y.parentNode||(y.host?y.host:null),v=y=>{let T=/rgba?\(([^)]+)\)/.exec(y||"");if(!T)return null;let P=T[1].split(/[ ,/]+/).filter(Boolean).map(Number);return{r:P[0],g:P[1],b:P[2],a:P.length>3?P[3]:1}},g=({r:y,g:T,b:P})=>(.2126*y+.7152*T+.0722*P)/255,f=(y,T)=>{let P=v(y)||(/^#([0-9a-f]{6})$/i.test(y)?{r:parseInt(y.slice(1,3),16),g:parseInt(y.slice(3,5),16),b:parseInt(y.slice(5,7),16)}:{r:100,g:160,b:240});return`rgba(${P.r},${P.g},${P.b},${T})`};function k(y){let T=getComputedStyle(y),P=L=>{for(let W of L){let F=T.getPropertyValue(W).trim();if(F)return F}return""},H=null;for(let L=y;L&&L.nodeType===1;L=u(L)){let W=v(getComputedStyle(L).backgroundColor);if(W&&W.a>.5){H=g(W)<.45;break}}H===null&&(H=!!(window.matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches));let S=i.theme&&i.theme()||{};H=S.dark??H;let w=S.accent||P(["--rv-accent","--a","--accent","--cor"])||"#64b5f6",_=S.bg||P(["--rv-surface","--surface","--card"]),z=S.fg||P(["--rv-text","--text","--fg","--ink"]),R=S.muted||P(["--rv-muted","--muted","--mut"]);return{"--ss-bg":_||(H?"#1b2229":"#ffffff"),"--ss-fg":z||(H?"#e8edf3":"#141a22"),"--ss-mut":R||(H?"#9aa6b4":"#5b6573"),"--ss-line2":H?"rgba(255,255,255,.18)":"rgba(0,0,0,.14)","--ss-a":w,"--ss-soft":f(w,H?.22:.16),"--ss-soft2":H?"rgba(255,255,255,.06)":"rgba(0,0,0,.05)","--ss-scrim":P(["--rv-scrim","--scrim"])||"rgba(0,0,0,.45)","--ss-font":T.fontFamily||"system-ui, sans-serif"}}function q(y){let T=y.getAttribute("aria-label");if(T)return T;let P=y.getRootNode(),H=y.getAttribute("aria-labelledby");if(H&&P.getElementById){let w=H.split(/\s+/).map(_=>(P.getElementById(_)||{}).textContent||"").join(" ").trim();if(w)return w}if(y.id&&P.querySelector){let w=P.querySelector(`label[for="${CSS.escape(y.id)}"]`);if(w)return w.textContent.trim()}let S=y.closest("label, .field");if(S){let w=S.querySelector(".flabel, .label, legend, b, span");if(w&&!w.contains(y))return w.textContent.trim()}return""}function A(y){try{let w=i.icon&&i.icon(y);if(w)return w}catch{}let T=y.getRootNode(),P=[],H=y.getAttribute("aria-labelledby");H&&T.getElementById&&H.split(/\s+/).forEach(w=>P.push(T.getElementById(w))),y.id&&T.querySelector&&P.push(T.querySelector(`label[for="${CSS.escape(y.id)}"]`));let S=y.closest("label, .field, .campo");S&&P.push(S.querySelector("label, .lbl, .flabel, .label, legend, b, span"));for(let w of P){let _=w&&!w.contains(y)&&w.querySelector("svg");if(_)return _.outerHTML}return l}function $(y){let T=y.closest?y.closest("dialog"):null;if(!T||!T.open)return!1;try{return T.matches(":modal")}catch{return!0}}function M(y){if(e||!y||y.disabled||y.multiple)return;let T=$(y),P=document.createElement(T?"dialog":"div");P.className="ss-wrap";for(let[I,O]of Object.entries(k(y)))P.style.setProperty(I,O);let H=q(y),S=document.createElement("div");S.className="ss-sheet",S.setAttribute("role","dialog"),S.setAttribute("aria-modal","true"),H&&S.setAttribute("aria-label",H),S.innerHTML=`<div class="ss-grab"></div><div class="ss-head"><span class="ss-ic" aria-hidden="true">${A(y)}</span><b></b><button type="button" class="ss-x" tabindex="-1" aria-label="Fechar">${s}</button></div><div class="ss-list" role="listbox"></div>`,S.querySelector(".ss-head b").textContent=H;let w=S.querySelector(".ss-list"),_=null,z="",R=I=>{let O=document.createElement("button");O.type="button",O.className=`ss-opt${I.selected?" on":""}`,O.setAttribute("role","option"),O.setAttribute("aria-selected",I.selected?"true":"false"),O.disabled=I.disabled,O.innerHTML=`<span></span>${n}`,O.firstChild.textContent=I.label||I.textContent,O.dataset.ssTexto=p(`${O.firstChild.textContent} ${z}`),O.addEventListener("click",()=>C(I.value)),I.selected&&(_=O),w.appendChild(O)};for(let I of y.children)if(I.tagName==="OPTGROUP"){let O=document.createElement("div");O.className="ss-group",O.textContent=I.label,w.appendChild(O),z=I.label||"";for(let J of I.children)J.tagName==="OPTION"&&!J.hidden&&R(J);z=""}else I.tagName==="OPTION"&&!I.hidden&&R(I);let L=[...w.querySelectorAll(".ss-opt")],W=null;if(L.length>=t){let I=document.createElement("div");I.className="ss-busca";let O=(H?`Procurar em ${H}`:"Procurar").replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;");I.innerHTML=`${c}<input type="search" placeholder="Procurar" aria-label="${O}" autocomplete="off" spellcheck="false" enterkeyhint="search"><button type="button" class="ss-limpa" tabindex="-1" aria-label="Limpar a busca" hidden>${s}</button>`,W=I.querySelector("input");let J=I.querySelector(".ss-limpa"),j=document.createElement("p");j.className="ss-nada",j.setAttribute("role","status"),j.textContent="Nada encontrado.",j.hidden=!0;let X=()=>{let K=p(W.value),se=K?K.split(" "):[],ae=!1;for(let de of L){let ve=se.every(Ee=>de.dataset.ssTexto.includes(Ee));de.hidden=!ve,ve&&(ae=!0)}for(let de of w.querySelectorAll(".ss-group")){let ve=de.nextElementSibling,Ee=!1;for(;ve&&!ve.classList.contains("ss-group");ve=ve.nextElementSibling)ve.hidden||(Ee=!0);de.hidden=!Ee}j.hidden=ae,J.hidden=!W.value,w.scrollTop=0};W.addEventListener("input",X),W.addEventListener("keydown",K=>{if(K.key==="Enter"&&!K.isComposing&&K.keyCode!==229){K.preventDefault();let se=L.find(ae=>!ae.hidden&&!ae.disabled);se&&W.value.trim()&&se.click()}}),J.addEventListener("mousedown",K=>K.preventDefault()),J.addEventListener("click",()=>{W.value="",X(),matchMedia("(hover: hover) and (pointer: fine)").matches&&W.focus({preventScroll:!0})}),S.insertBefore(I,w),I.after(j),w.setAttribute("aria-label",H||"Op\xE7\xF5es")}let F=document.createElement("div");if(F.className="ss-back",P.append(F,S),document.body.appendChild(P),e={sel:y,wrap:P,pending:null,closing:!1},T){P.setAttribute("closedby","any");try{P.showModal()}catch{}P.addEventListener("cancel",I=>{I.preventDefault(),E()})}F.addEventListener("click",()=>E()),S.querySelector(".ss-x").addEventListener("click",()=>E()),P.addEventListener("keydown",I=>{if(I.key==="Escape")I.preventDefault(),I.stopPropagation(),E();else if(I.key==="ArrowDown"||I.key==="ArrowUp"){let O=[...w.querySelectorAll(".ss-opt:not(:disabled):not([hidden])")],J=O.indexOf(document.activeElement);if(W&&I.key==="ArrowUp"&&J<=0&&document.activeElement!==W){I.preventDefault(),W.focus();return}let j=document.activeElement===W?I.key==="ArrowDown"?O[0]:null:O[Math.max(0,Math.min(O.length-1,J+(I.key==="ArrowDown"?1:-1)))];j&&(I.preventDefault(),j.focus())}else W&&document.activeElement!==W&&I.key.length===1&&I.key!==" "&&!I.ctrlKey&&!I.metaKey&&!I.altKey&&W.focus({preventScroll:!0})});try{history.pushState(history.state,"")}catch{}requestAnimationFrame(()=>{W&&(S.style.height=`${S.offsetHeight}px`),P.classList.add("in"),_?(_.scrollIntoView({block:"center"}),_.focus({preventScroll:!0})):S.querySelector(".ss-x").focus({preventScroll:!0})})}function E(y=null){if(!e||e.closing)return;e.closing=!0,e.pending=y;let T=e,P=()=>{if(e!==T)return;e=null,T.wrap.open&&T.wrap.close(),T.wrap.classList.remove("in"),T.wrap.classList.add("out"),setTimeout(()=>T.wrap.remove(),220);let H=T.sel;T.pending!==null&&H.value!==T.pending&&(H.value=T.pending,H.dispatchEvent(new Event("input",{bubbles:!0,composed:!0})),H.dispatchEvent(new Event("change",{bubbles:!0,composed:!0})));try{H.focus({preventScroll:!0})}catch{}};if(T.finish=P,T.byBack)return P();history.back(),setTimeout(P,400)}let C=y=>E(y);window.addEventListener("popstate",y=>{if(e){if(y.stopImmediatePropagation(),e.closing)return e.finish&&e.finish();e.byBack=!0,E()}});function N(y){let T=y.composedPath?y.composedPath():[y.target],P=T[0];if(P&&P.tagName==="SELECT")return P;if(typeof y.clientX!="number")return null;for(let H of T.slice(0,6)){if(!H||H.nodeType!==1||H===document.body||H===document.documentElement)break;for(let S of H.querySelectorAll("select")){if(S.disabled||S.multiple)continue;let w=S.getBoundingClientRect();if(w.width&&y.clientX>=w.left&&y.clientX<=w.right&&y.clientY>=w.top&&y.clientY<=w.bottom&&U(S,y.clientX,y.clientY))return S}}return null}function U(y,T,P){let H=y.style.getPropertyValue("pointer-events");y.style.setProperty("pointer-events","auto","important");let S=null;try{let w=y.getRootNode();S=(w.elementFromPoint?w:document).elementFromPoint(T,P)}catch{}return H?y.style.setProperty("pointer-events",H):y.style.removeProperty("pointer-events"),S===y}let Y=y=>{let T=y.composedPath?y.composedPath()[0]:y.target;return T&&T.tagName==="SELECT"&&!T.disabled&&!T.multiple?T:null};window.addEventListener("touchstart",y=>{let T=y.touches[0];o=T?{x:T.clientX,y:T.clientY}:null},{capture:!0,passive:!0}),window.addEventListener("touchend",y=>{let T=Y(y);if(!T||e)return;let P=y.changedTouches[0];o&&P&&Math.hypot(P.clientX-o.x,P.clientY-o.y)>10||(y.preventDefault(),a=Date.now(),M(T))},{capture:!0,passive:!1}),window.addEventListener("mousedown",y=>{Y(y)&&y.preventDefault()},!0),window.addEventListener("click",y=>{if(e)return;let T=N(y);T&&(y.preventDefault(),y.stopPropagation(),Date.now()-a>600&&M(T))},!0),window.addEventListener("keydown",y=>{let T=Y(y);!T||e||(y.key==="Enter"||y.key===" "||y.key==="F4"||y.altKey&&(y.key==="ArrowDown"||y.key==="ArrowUp"))&&(y.preventDefault(),M(T))},!0),i.open=M,i.close=()=>E()})();(function(){if(window.__haTema)return;var i={light:{bg:"#fafafa",card:"#ffffff"},dark:{bg:"#111111",card:"#1c1c1c"}},e={cores:{light:i.light,dark:i.dark},doHA:null,aplicar:s};window.__haTema=e;function t(){var u=[];try{window.parent&&window.parent!==window&&u.push(window.parent)}catch{}try{window.top&&window.top!==window&&u.indexOf(window.top)<0&&u.push(window.top)}catch{}for(var v=0;v<u.length;v++)try{var g=u[v].document,f=g&&g.querySelector("home-assistant");if(f)return{win:u[v],doc:g,el:f}}catch{}return null}function a(u){var v=document.createElement("canvas").getContext("2d");if(!v)return!1;v.fillStyle="#000",v.fillStyle=u;var g=/^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})/i.exec(v.fillStyle),f=g?[parseInt(g[1],16),parseInt(g[2],16),parseInt(g[3],16)]:(v.fillStyle.match(/\d+(\.\d+)?/g)||[0,0,0]).map(Number);return(.2126*f[0]+.7152*f[1]+.0722*f[2])/255<.5}function o(u,v){try{var g=document.createElement("canvas");g.width=g.height=1;var f=g.getContext("2d");if(!f)return u;f.fillStyle="#010203",f.fillStyle=u;var k=String(f.fillStyle);if(k.charAt(0)==="#"||k==="#010203"||!/^rgba?\(/.test(k))return u;f.fillStyle=v,f.fillRect(0,0,1,1),f.fillStyle=u,f.fillRect(0,0,1,1);var q=f.getImageData(0,0,1,1).data;return"#"+[q[0],q[1],q[2]].map(function(A){return(A<16?"0":"")+A.toString(16)}).join("")}catch{return u}}function r(){var u=t();if(!u)return null;try{var v=u.win.getComputedStyle(u.doc.documentElement),g=v.getPropertyValue("--primary-background-color").trim(),f=v.getPropertyValue("--ha-card-background").trim()||v.getPropertyValue("--card-background-color").trim();if(!g)return null;var k=u.el.hass&&u.el.hass.themes,q=k&&typeof k.darkMode=="boolean"?k.darkMode:a(g),A=i[q?"dark":"light"];return g=o(g,A.bg),{modo:q?"dark":"light",bg:g,card:f?o(f,g):A.card}}catch{return null}}function s(){var u=r(),v=document.documentElement.style;e.doHA=u?u.modo:null,["light","dark"].forEach(function(g){var f=u&&u.modo===g?{bg:u.bg,card:u.card}:i[g];e.cores[g]=f,v.getPropertyValue("--ha-bg-"+g)!==f.bg&&v.setProperty("--ha-bg-"+g,f.bg),v.getPropertyValue("--ha-card-"+g)!==f.card&&v.setProperty("--ha-card-"+g,f.card)}),p()}var n=null,l=0;function c(){l||(l=setTimeout(function(){l=0,s()},60))}function p(){var u=t();if(!(!u||n===u.doc.documentElement||typeof MutationObserver!="function"))try{new MutationObserver(c).observe(u.doc.documentElement,{attributes:!0,attributeFilter:["style","class"]}),n=u.doc.documentElement}catch{}}s();try{var h=window.matchMedia&&matchMedia("(prefers-color-scheme: dark)");h&&h.addEventListener&&h.addEventListener("change",c)}catch{}document.addEventListener("visibilitychange",function(){document.hidden||c()}),setTimeout(s,400),setTimeout(s,2e3)})();function mo(i=window){if(!i||i.__tecladoCalmo)return;i.__tecladoCalmo=!0;let e=i.matchMedia&&i.matchMedia("(hover: none) and (pointer: coarse)"),t=i.HTMLElement&&i.HTMLElement.prototype;if(e&&e.matches&&t&&t.focus){let s=null,n=0,l=null,c=0,p=f=>!f||!f.tagName||f.disabled||f.readOnly?!1:f.isContentEditable||f.tagName==="TEXTAREA"?!0:f.tagName==="INPUT"&&/^(text|search|email|number|tel|url|password|)$/.test((f.getAttribute("type")||"").toLowerCase()),h=f=>f.composedPath&&f.composedPath()[0]||f.target,u=()=>!!s||Date.now()-n<1e3,v=f=>{if(!l||Date.now()-c>1500)return!1;if(l===f||f.contains&&f.contains(l))return!0;let k=l.closest&&l.closest("label");return!!(k&&(k.contains(f)||k.htmlFor&&k.htmlFor===f.id))||!!(l.closest&&l.closest("[data-escrever]"))};i.addEventListener("pointerdown",f=>{l=h(f),c=Date.now()},!0),i.addEventListener("focusin",f=>{let k=h(f);if(!p(k)){s=null;return}if(!u()&&!v(k)){k.blur();return}s=k},!0),i.addEventListener("focusout",f=>{let k=h(f);p(k)&&(k===s&&(n=Date.now()),s=null)},!0);let g=t.focus;t.focus=function(){if(!(p(this)&&!u()&&!v(this)))return g.apply(this,arguments)}}let a=()=>{for(let s of[i.parent,i.top])try{if(!s||s===i)continue;let n=s.document&&s.document.scrollingElement;(s.scrollY||n&&n.scrollTop)&&s.scrollTo(0,0)}catch{}},o=0,r=()=>{a(),Date.now()<o&&i.setTimeout(r,60)};i.addEventListener("focusin",s=>{let n=s.composedPath&&s.composedPath()[0]||s.target;if(!n||!/^(INPUT|TEXTAREA)$/.test(n.tagName||""))return;let l=Date.now()>=o;o=Date.now()+900,l&&r()},!0),i.visualViewport&&i.visualViewport.addEventListener("resize",a)}function fo(i,e=window){if(!i)return"";if(e.matchMedia&&e.matchMedia("(hover: hover) and (pointer: fine)").matches)return i.focus({preventScroll:!0}),i.scrollIntoView({block:"center"}),"foco";let t=i.getBoundingClientRect();return t.top<0||t.bottom>(e.innerHeight||0)?(i.scrollIntoView({block:"center"}),"rolou"):""}(()=>{if(window.__textareas)return;let i=()=>`textareas:${(document.title||"app").split(/[·|-]/)[0].trim()}:`,e=h=>h.dataset.size||h.id||h.name||h.getAttribute("aria-label")||h.placeholder||"",t=h=>{try{return Number(localStorage.getItem(i()+h))||0}catch{return 0}},a=(h,u)=>{try{localStorage.setItem(i()+h,String(Math.round(u)))}catch{}},o=new WeakMap,r=typeof ResizeObserver=="function"?new ResizeObserver(h=>h.forEach(({target:u})=>{let v=parseFloat(u.style.height);!v||v===u.__tsSet||(clearTimeout(o.get(u)),o.set(u,setTimeout(()=>{let g=e(u),f=parseFloat(u.style.height);g&&f&&a(g,f),u.__tsSet=f},400)))})):null,s=h=>{if(!(h instanceof HTMLTextAreaElement)||h.dataset.size==="off"||h.__tsDone)return;h.__tsDone=!0,h.style.resize="vertical";let u=e(h),v=u&&t(u);v?(h.style.height=`${v}px`,h.__tsSet=v):typeof CSS<"u"&&typeof CSS.supports=="function"&&CSS.supports("field-sizing","content")&&(h.style.fieldSizing="content",h.style.maxBlockSize||(h.style.maxBlockSize="40vh")),r&&r.observe(h)},n=new WeakSet,l=h=>{!h||h.nodeType!==1||(h.tagName==="TEXTAREA"&&s(h),h.shadowRoot&&c(h.shadowRoot),h.querySelectorAll&&(h.querySelectorAll("textarea").forEach(s),h.querySelectorAll("*").forEach(u=>u.shadowRoot&&c(u.shadowRoot))))};function c(h){n.has(h)||(n.add(h),new MutationObserver(u=>u.forEach(v=>v.addedNodes.forEach(l))).observe(h,{childList:!0,subtree:!0}),h.querySelectorAll("textarea").forEach(s),h.querySelectorAll("*").forEach(u=>u.shadowRoot&&c(u.shadowRoot)))}window.__textareas={fit:s,keyOf:e};let p=()=>c(document.body||document.documentElement);document.body?p():document.addEventListener("DOMContentLoaded",p)})();var zt=globalThis,Sa=zt.ShadowRoot&&(zt.ShadyCSS===void 0||zt.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Aa=Symbol(),go=new WeakMap,Rt=class{constructor(e,t,a){if(this._$cssResult$=!0,a!==Aa)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.i,t=this.t;if(Sa&&e===void 0){let a=t!==void 0&&t.length===1;a&&(e=go.get(t)),e===void 0&&((this.i=e=new CSSStyleSheet).replaceSync(this.cssText),a&&go.set(t,e))}return e}toString(){return this.cssText}},ge=i=>new Rt(typeof i=="string"?i:i+"",void 0,Aa),Je=(i,...e)=>{let t=i.length===1?i[0]:e.reduce((a,o,r)=>a+(s=>{if(s._$cssResult$===!0)return s.cssText;if(typeof s=="number")return s;throw Error("Value passed to 'css' function must be a 'css' function result: "+s+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(o)+i[r+1],i[0]);return new Rt(t,i,Aa)},Qs=(i,e)=>{if(Sa)i.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let t of e){let a=document.createElement("style"),o=zt.litNonce;o!==void 0&&a.setAttribute("nonce",o),a.textContent=t.cssText,i.appendChild(a)}},bo=Sa?i=>i:i=>i instanceof CSSStyleSheet?(e=>{let t="";for(let a of e.cssRules)t+=a.cssText;return ge(t)})(i):i,{is:Gs,defineProperty:er,getOwnPropertyDescriptor:tr,getOwnPropertyNames:ar,getOwnPropertySymbols:or,getPrototypeOf:ir}=Object,Wt=globalThis,vo=Wt.trustedTypes,sr=vo?vo.emptyScript:"",rr=Wt.reactiveElementPolyfillSupport,mt=(i,e)=>i,ya={toAttribute(i,e){switch(e){case Boolean:i=i?sr:null;break;case Object:case Array:i=i==null?i:JSON.stringify(i)}return i},fromAttribute(i,e){let t=i;switch(e){case Boolean:t=i!==null;break;case Number:t=i===null?null:Number(i);break;case Object:case Array:try{t=JSON.parse(i)}catch{t=null}}return t}},Ro=(i,e)=>!Gs(i,e),xo={attribute:!0,type:String,converter:ya,reflect:!1,useDefault:!1,hasChanged:Ro};Symbol.metadata??=Symbol("metadata"),Wt.litPropertyMetadata??=new WeakMap;var Re=class extends HTMLElement{static addInitializer(e){this.o(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this.u&&[...this.u.keys()]}static createProperty(e,t=xo){if(t.state&&(t.attribute=!1),this.o(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let a=Symbol(),o=this.getPropertyDescriptor(e,a,t);o!==void 0&&er(this.prototype,e,o)}}static getPropertyDescriptor(e,t,a){let{get:o,set:r}=tr(this.prototype,e)??{get(){return this[t]},set(s){this[t]=s}};return{get:o,set(s){let n=o?.call(this);r?.call(this,s),this.requestUpdate(e,n,a)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??xo}static o(){if(this.hasOwnProperty(mt("elementProperties")))return;let e=ir(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(mt("finalized")))return;if(this.finalized=!0,this.o(),this.hasOwnProperty(mt("properties"))){let t=this.properties,a=[...ar(t),...or(t)];for(let o of a)this.createProperty(o,t[o])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[a,o]of t)this.elementProperties.set(a,o)}this.u=new Map;for(let[t,a]of this.elementProperties){let o=this.p(t,a);o!==void 0&&this.u.set(o,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let a=new Set(e.flat(1/0).reverse());for(let o of a)t.unshift(bo(o))}else e!==void 0&&t.push(bo(e));return t}static p(e,t){let a=t.attribute;return a===!1?void 0:typeof a=="string"?a:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this.v=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this.m=null,this._()}_(){this.S=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this.$(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this.P??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this.P?.delete(e)}$(){let e=new Map,t=this.constructor.elementProperties;for(let a of t.keys())this.hasOwnProperty(a)&&(e.set(a,this[a]),delete this[a]);e.size>0&&(this.v=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Qs(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this.P?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this.P?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,a){this._$AK(e,a)}C(e,t){let a=this.constructor.elementProperties.get(e),o=this.constructor.p(e,a);if(o!==void 0&&a.reflect===!0){let r=(a.converter?.toAttribute!==void 0?a.converter:ya).toAttribute(t,a.type);this.m=e,r==null?this.removeAttribute(o):this.setAttribute(o,r),this.m=null}}_$AK(e,t){let a=this.constructor,o=a.u.get(e);if(o!==void 0&&this.m!==o){let r=a.getPropertyOptions(o),s=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:ya;this.m=o;let n=s.fromAttribute(t,r.type);this[o]=n??this.T?.get(o)??n,this.m=null}}requestUpdate(e,t,a,o=!1,r){if(e!==void 0){let s=this.constructor;if(o===!1&&(r=this[e]),a??=s.getPropertyOptions(e),!((a.hasChanged??Ro)(r,t)||a.useDefault&&a.reflect&&r===this.T?.get(e)&&!this.hasAttribute(s.p(e,a))))return;this.M(e,t,a)}this.isUpdatePending===!1&&(this.S=this.k())}M(e,t,{useDefault:a,reflect:o,wrapped:r},s){a&&!(this.T??=new Map).has(e)&&(this.T.set(e,s??t??this[e]),r!==!0||s!==void 0)||(this._$AL.has(e)||(this.hasUpdated||a||(t=void 0),this._$AL.set(e,t)),o===!0&&this.m!==e&&(this.A??=new Set).add(e))}async k(){this.isUpdatePending=!0;try{await this.S}catch(t){Promise.reject(t)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this.v){for(let[o,r]of this.v)this[o]=r;this.v=void 0}let a=this.constructor.elementProperties;if(a.size>0)for(let[o,r]of a){let{wrapped:s}=r,n=this[o];s!==!0||this._$AL.has(o)||n===void 0||this.M(o,void 0,r,n)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this.P?.forEach(a=>a.hostUpdate?.()),this.update(t)):this.U()}catch(a){throw e=!1,this.U(),a}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this.P?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}U(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this.S}shouldUpdate(e){return!0}update(e){this.A&&=this.A.forEach(t=>this.C(t,this[t])),this.U()}updated(e){}firstUpdated(e){}};Re.elementStyles=[],Re.shadowRootOptions={mode:"open"},Re[mt("elementProperties")]=new Map,Re[mt("finalized")]=new Map,rr?.({ReactiveElement:Re}),(Wt.reactiveElementVersions??=[]).push("2.1.2");var Ma=globalThis,wo=i=>i,Dt=Ma.trustedTypes,_o=Dt?Dt.createPolicy("lit-html",{createHTML:i=>i}):void 0,Ca="$lit$",Te=`lit$${Math.random().toFixed(9).slice(2)}$`,Ea="?"+Te,nr=`<${Ea}>`,Ue=document,gt=()=>Ue.createComment(""),bt=i=>i===null||typeof i!="object"&&typeof i!="function",Ta=Array.isArray,Do=i=>Ta(i)||typeof i?.[Symbol.iterator]=="function",xa=`[ 	
\f\r]`,ut=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,yo=/-->/g,ko=/>/g,He=RegExp(`>|${xa}(?:([^\\s"'>=/]+)(${xa}*=${xa}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),$o=/'/g,So=/"/g,Fo=/^(?:script|style|textarea|title)$/i,qa=i=>(e,...t)=>({_$litType$:i,strings:e,values:t}),d=qa(1),lr=qa(2),In=qa(3),ie=Symbol.for("lit-noChange"),b=Symbol.for("lit-nothing"),Ao=new WeakMap,Ve=Ue.createTreeWalker(Ue,129);function Io(i,e){if(!Ta(i)||!i.hasOwnProperty("raw"))throw Error("invalid template strings array");return _o!==void 0?_o.createHTML(e):e}var No=(i,e)=>{let t=i.length-1,a=[],o,r=e===2?"<svg>":e===3?"<math>":"",s=ut;for(let n=0;n<t;n++){let l=i[n],c,p,h=-1,u=0;for(;u<l.length&&(s.lastIndex=u,p=s.exec(l),p!==null);)u=s.lastIndex,s===ut?p[1]==="!--"?s=yo:p[1]!==void 0?s=ko:p[2]!==void 0?(Fo.test(p[2])&&(o=RegExp("</"+p[2],"g")),s=He):p[3]!==void 0&&(s=He):s===He?p[0]===">"?(s=o??ut,h=-1):p[1]===void 0?h=-2:(h=s.lastIndex-p[2].length,c=p[1],s=p[3]===void 0?He:p[3]==='"'?So:$o):s===So||s===$o?s=He:s===yo||s===ko?s=ut:(s=He,o=void 0);let v=s===He&&i[n+1].startsWith("/>")?" ":"";r+=s===ut?l+nr:h>=0?(a.push(c),l.slice(0,h)+Ca+l.slice(h)+Te+v):l+Te+(h===-2?n:v)}return[Io(i,r+(i[t]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),a]},vt=class i{constructor({strings:e,_$litType$:t},a){let o;this.parts=[];let r=0,s=0,n=e.length-1,l=this.parts,[c,p]=No(e,t);if(this.el=i.createElement(c,a),Ve.currentNode=this.el.content,t===2||t===3){let h=this.el.content.firstChild;h.replaceWith(...h.childNodes)}for(;(o=Ve.nextNode())!==null&&l.length<n;){if(o.nodeType===1){if(o.hasAttributes())for(let h of o.getAttributeNames())if(h.endsWith(Ca)){let u=p[s++],v=o.getAttribute(h).split(Te),g=/([.?@])?(.*)/.exec(u);l.push({type:1,index:r,name:g[2],strings:v,ctor:g[1]==="."?It:g[1]==="?"?Nt:g[1]==="@"?Lt:Ye}),o.removeAttribute(h)}else h.startsWith(Te)&&(l.push({type:6,index:r}),o.removeAttribute(h));if(Fo.test(o.tagName)){let h=o.textContent.split(Te),u=h.length-1;if(u>0){o.textContent=Dt?Dt.emptyScript:"";for(let v=0;v<u;v++)o.append(h[v],gt()),Ve.nextNode(),l.push({type:2,index:++r});o.append(h[u],gt())}}}else if(o.nodeType===8)if(o.data===Ea)l.push({type:2,index:r});else{let h=-1;for(;(h=o.data.indexOf(Te,h+1))!==-1;)l.push({type:7,index:r}),h+=Te.length-1}r++}}static createElement(e,t){let a=Ue.createElement("template");return a.innerHTML=e,a}};function We(i,e,t=i,a){if(e===ie)return e;let o=a!==void 0?t.N?.[a]:t.O,r=bt(e)?void 0:e._$litDirective$;return o?.constructor!==r&&(o?._$AO?.(!1),r===void 0?o=void 0:(o=new r(i),o._$AT(i,t,a)),a!==void 0?(t.N??=[])[a]=o:t.O=o),o!==void 0&&(e=We(i,o._$AS(i,e.values),o,a)),e}var Ft=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}R(e){let{el:{content:t},parts:a}=this._$AD,o=(e?.creationScope??Ue).importNode(t,!0);Ve.currentNode=o;let r=Ve.nextNode(),s=0,n=0,l=a[0];for(;l!==void 0;){if(s===l.index){let c;l.type===2?c=new Yt(r,r.nextSibling,this,e):l.type===1?c=new l.ctor(r,l.name,l.strings,this,e):l.type===6&&(c=new Bt(r,this,e)),this._$AV.push(c),l=a[++n]}s!==l?.index&&(r=Ve.nextNode(),s++)}return Ve.currentNode=Ue,o}V(e){let t=0;for(let a of this._$AV)a!==void 0&&(a.strings!==void 0?(a._$AI(e,a,t),t+=a.strings.length-2):a._$AI(e[t])),t++}},Yt=class Lo{get _$AU(){return this._$AM?._$AU??this.D}constructor(e,t,a,o){this.type=2,this._$AH=b,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=a,this.options=o,this.D=o?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=We(this,e,t),bt(e)?e===b||e==null||e===""?(this._$AH!==b&&this._$AR(),this._$AH=b):e!==this._$AH&&e!==ie&&this.L(e):e._$litType$!==void 0?this.j(e):e.nodeType!==void 0?this.I(e):Do(e)?this.H(e):this.L(e)}B(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}I(e){this._$AH!==e&&(this._$AR(),this._$AH=this.B(e))}L(e){this._$AH!==b&&bt(this._$AH)?this._$AA.nextSibling.data=e:this.I(Ue.createTextNode(e)),this._$AH=e}j(e){let{values:t,_$litType$:a}=e,o=typeof a=="number"?this._$AC(e):(a.el===void 0&&(a.el=vt.createElement(Io(a.h,a.h[0]),this.options)),a);if(this._$AH?._$AD===o)this._$AH.V(t);else{let r=new Ft(o,this),s=r.R(this.options);r.V(t),this.I(s),this._$AH=r}}_$AC(e){let t=Ao.get(e.strings);return t===void 0&&Ao.set(e.strings,t=new vt(e)),t}H(e){Ta(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,a,o=0;for(let r of e)o===t.length?t.push(a=new Lo(this.B(gt()),this.B(gt()),this,this.options)):a=t[o],a._$AI(r),o++;o<t.length&&(this._$AR(a&&a._$AB.nextSibling,o),t.length=o)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let a=wo(e).nextSibling;wo(e).remove(),e=a}}setConnected(e){this._$AM===void 0&&(this.D=e,this._$AP?.(e))}},Ye=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,a,o,r){this.type=1,this._$AH=b,this._$AN=void 0,this.element=e,this.name=t,this._$AM=o,this.options=r,a.length>2||a[0]!==""||a[1]!==""?(this._$AH=Array(a.length-1).fill(new String),this.strings=a):this._$AH=b}_$AI(e,t=this,a,o){let r=this.strings,s=!1;if(r===void 0)e=We(this,e,t,0),s=!bt(e)||e!==this._$AH&&e!==ie,s&&(this._$AH=e);else{let n=e,l,c;for(e=r[0],l=0;l<r.length-1;l++)c=We(this,n[a+l],t,l),c===ie&&(c=this._$AH[l]),s||=!bt(c)||c!==this._$AH[l],c===b?e=b:e!==b&&(e+=(c??"")+r[l+1]),this._$AH[l]=c}s&&!o&&this.W(e)}W(e){e===b?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},It=class extends Ye{constructor(){super(...arguments),this.type=3}W(e){this.element[this.name]=e===b?void 0:e}},Nt=class extends Ye{constructor(){super(...arguments),this.type=4}W(e){this.element.toggleAttribute(this.name,!!e&&e!==b)}},Lt=class extends Ye{constructor(e,t,a,o,r){super(e,t,a,o,r),this.type=5}_$AI(e,t=this){if((e=We(this,e,t,0)??b)===ie)return;let a=this._$AH,o=e===b&&a!==b||e.capture!==a.capture||e.once!==a.once||e.passive!==a.passive,r=e!==b&&(a===b||o);o&&this.element.removeEventListener(this.name,this,a),r&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},Bt=class{constructor(e,t,a){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=a}get _$AU(){return this._$AM._$AU}_$AI(e){We(this,e)}},cr={q:Ca,J:Te,Z:Ea,F:1,G:No,K:Ft,X:Do,Y:We,tt:Yt,st:Ye,it:Nt,et:Lt,ht:It,ot:Bt},dr=Ma.litHtmlPolyfillSupport;dr?.(vt,Yt),(Ma.litHtmlVersions??=[]).push("3.3.3");var Bo=(i,e,t)=>{let a=t?.renderBefore??e,o=a._$litPart$;if(o===void 0){let r=t?.renderBefore??null;a._$litPart$=o=new Yt(e.insertBefore(gt(),r),r,void 0,t??{})}return o._$AI(i),o},Pa=globalThis;var Fe=class extends Re{constructor(){super(...arguments),this.renderOptions={host:this},this.rt=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this.rt=Bo(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this.rt?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this.rt?.setConnected(!1)}render(){return ie}};Fe._$litElement$=!0,Fe.finalized=!0,Pa.litElementHydrateSupport?.({LitElement:Fe});var pr=Pa.litElementPolyfillSupport;pr?.({LitElement:Fe});(Pa.litElementVersions??=[]).push("4.2.2");var{tt:hr}=cr,Mo=i=>i,ur=i=>i===null||typeof i!="object"&&typeof i!="function";var Co=(i,e)=>e===void 0?i?._$litType$!==void 0:i?._$litType$===e,mr=i=>i?._$litType$?.h!=null;var jo=i=>i.strings===void 0,Eo=()=>document.createComment(""),De=(i,e,t)=>{let a=i._$AA.parentNode,o=e===void 0?i._$AB:e._$AA;if(t===void 0){let r=a.insertBefore(Eo(),o),s=a.insertBefore(Eo(),o);t=new hr(r,s,i,i.options)}else{let r=t._$AB.nextSibling,s=t._$AM,n=s!==i;if(n){let l;t._$AQ?.(i),t._$AM=i,t._$AP!==void 0&&(l=i._$AU)!==s._$AU&&t._$AP(l)}if(r!==o||n){let l=t._$AA;for(;l!==r;){let c=Mo(l).nextSibling;Mo(a).insertBefore(l,o),l=c}}}return t},ze=(i,e,t=i)=>(i._$AI(e,t),i),fr={},xt=(i,e=fr)=>i._$AH=e,ka=i=>i._$AH,wa=i=>{i._$AR(),i._$AA.remove()},Ho=i=>{i._$AR()};var ue=i=>(...e)=>({_$litDirective$:i,values:e}),we=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,a){this.nt=e,this._$AM=t,this.ct=a}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}};var ft=(i,e)=>{let t=i._$AN;if(t===void 0)return!1;for(let a of t)a._$AO?.(e,!1),ft(a,e);return!0},jt=i=>{let e,t;do{if((e=i._$AM)===void 0)break;t=e._$AN,t.delete(i),i=e}while(t?.size===0)},Vo=i=>{for(let e;e=i._$AM;i=e){let t=e._$AN;if(t===void 0)e._$AN=t=new Set;else if(t.has(i))break;t.add(i),vr(e)}};function gr(i){this._$AN!==void 0?(jt(this),this._$AM=i,Vo(this)):this._$AM=i}function br(i,e=!1,t=0){let a=this._$AH,o=this._$AN;if(o!==void 0&&o.size!==0)if(e)if(Array.isArray(a))for(let r=t;r<a.length;r++)ft(a[r],!1),jt(a[r]);else a!=null&&(ft(a,!1),jt(a));else ft(this,i)}var vr=i=>{i.type==2&&(i._$AP??=br,i._$AQ??=gr)},wt=class extends we{constructor(){super(...arguments),this._$AN=void 0}_$AT(e,t,a){super._$AT(e,t,a),Vo(this),this.isConnected=e._$AU}_$AO(e,t=!0){e!==this.isConnected&&(this.isConnected=e,e?this.reconnected?.():this.disconnected?.()),t&&(ft(this,e),jt(this))}setValue(e){if(jo(this.nt))this.nt._$AI(e,this);else{let t=[...this.nt._$AH];t[this.ct]=e,this.nt._$AI(t,this,0)}}disconnected(){}reconnected(){}};var Ht=class{constructor(e){this.lt=e}disconnect(){this.lt=void 0}reconnect(e){this.lt=e}deref(){return this.lt}},Vt=class{constructor(){this.ut=void 0,this.dt=void 0}get(){return this.ut}pause(){this.ut??=new Promise(e=>this.dt=e)}resume(){this.dt?.(),this.ut=this.dt=void 0}};var Ut=class extends wt{constructor(){super(...arguments),this.ft=new Ht(this),this.vt=new Vt}render(e,t){return ie}update(e,[t,a]){if(this.isConnected||this.disconnected(),t===this.yt)return ie;this.yt=t;let o=0,{ft:r,vt:s}=this;return(async(n,l)=>{for await(let c of n)if(await l(c)===!1)return})(t,async n=>{for(;s.get();)await s.get();let l=r.deref();if(l!==void 0){if(l.yt!==t)return!1;a!==void 0&&(n=a(n,o)),l.commitValue(n,o),o++}return!0}),ie}commitValue(e,t){this.setValue(e)}disconnected(){this.ft.disconnect(),this.vt.pause()}reconnected(){this.ft.reconnect(this),this.vt.resume()}},Nn=ue(Ut),Ln=ue(class extends Ut{constructor(i){if(super(i),i.type!==2)throw Error("asyncAppend can only be used in child expressions")}update(i,e){return this.rt=i,super.update(i,e)}commitValue(i,e){e===0&&Ho(this.rt);let t=De(this.rt);ze(t,i)}}),To=i=>mr(i)?i._$litType$.h:i.strings,Bn=ue(class extends we{constructor(i){super(i),this.bt=new WeakMap}render(i){return[i]}update(i,[e]){let t=Co(this.gt)?To(this.gt):null,a=Co(e)?To(e):null;if(t!==null&&(a===null||t!==a)){let o=ka(i).pop(),r=this.bt.get(t);if(r===void 0){let s=document.createDocumentFragment();r=Bo(b,s),r.setConnected(!1),this.bt.set(t,r)}xt(r,[o]),De(r,void 0,o)}if(a!==null){if(t===null||t!==a){let o=this.bt.get(a);if(o!==void 0){let r=ka(o).pop();Ho(i),De(i,void 0,r),xt(i,[r])}}this.gt=e}else this.gt=void 0;return this.render(e)}});var jn=ue(class extends we{constructor(i){if(super(i),i.type!==1||i.name!=="class"||i.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(i){return" "+Object.keys(i).filter(e=>i[e]).join(" ")+" "}update(i,[e]){if(this.wt===void 0){this.wt=new Set,i.strings!==void 0&&(this._t=new Set(i.strings.join(" ").split(/\s/).filter(a=>a!=="")));for(let a in e)e[a]&&!this._t?.has(a)&&this.wt.add(a);return this.render(e)}let t=i.element.classList;for(let a of this.wt)a in e||(t.remove(a),this.wt.delete(a));for(let a in e){let o=!!e[a];o===this.wt.has(a)||this._t?.has(a)||(o?(t.add(a),this.wt.add(a)):(t.remove(a),this.wt.delete(a)))}return ie}}),xr={},Hn=ue(class extends we{constructor(){super(...arguments),this.St=xr}render(i,e){return e()}update(i,[e,t]){if(Array.isArray(e)){if(Array.isArray(this.St)&&this.St.length===e.length&&e.every((a,o)=>a===this.St[o]))return ie}else if(this.St===e)return ie;return this.St=Array.isArray(e)?Array.from(e):e,this.render(e,t)}});var Vn=ue(class extends we{constructor(){super(...arguments),this.key=b}render(i,e){return this.key=i,e}update(i,[e,t]){return e!==this.key&&(xt(i),this.key=e),t}}),Uo=ue(class extends we{constructor(i){if(super(i),i.type!==3&&i.type!==1&&i.type!==4)throw Error("The `live` directive is not allowed on child or event bindings");if(!jo(i))throw Error("`live` bindings can only contain a single expression")}render(i){return i}update(i,[e]){if(e===ie||e===b)return e;let t=i.element,a=i.name;if(i.type===3){if(e===t[a])return ie}else if(i.type===4){if(!!e===t.hasAttribute(a))return ie}else if(i.type===1&&t.getAttribute(a)===e+"")return ie;return xt(i),e}});var _a=new WeakMap,Un=ue(class extends wt{render(i){return b}update(i,[e]){let t=e!==this.lt;return t&&this.$t(void 0),(t||this.Tt!==this.xt)&&(this.lt=e,this.Et=i.options?.host,this.$t(this.xt=i.element)),b}$t(i){if(this.lt!==void 0)if(this.isConnected||(i=void 0),typeof this.lt=="function"){let e=this.Et??globalThis,t=_a.get(e);t===void 0&&(t=new WeakMap,_a.set(e,t)),t.get(this.lt)!==void 0&&this.lt.call(this.Et,void 0),t.set(this.lt,i),i!==void 0&&this.lt.call(this.Et,i)}else this.lt.value=i}get Tt(){return typeof this.lt=="function"?_a.get(this.Et??globalThis)?.get(this.lt):this.lt?.value}disconnected(){this.Tt===this.xt&&this.$t(void 0)}reconnected(){this.$t(this.xt)}}),qo=(i,e,t)=>{let a=new Map;for(let o=e;o<=t;o++)a.set(i[o],o);return a},Ke=ue(class extends we{constructor(i){if(super(i),i.type!==2)throw Error("repeat() can only be used in text expressions")}Ct(i,e,t){let a;t===void 0?t=e:e!==void 0&&(a=e);let o=[],r=[],s=0;for(let n of i)o[s]=a?a(n,s):s,r[s]=t(n,s),s++;return{values:r,keys:o}}render(i,e,t){return this.Ct(i,e,t).values}update(i,[e,t,a]){let o=ka(i),{values:r,keys:s}=this.Ct(e,t,a);if(!Array.isArray(o))return this.Pt=s,r;let n=this.Pt??=[],l=[],c,p,h=0,u=o.length-1,v=0,g=r.length-1;for(;h<=u&&v<=g;)if(o[h]===null)h++;else if(o[u]===null)u--;else if(n[h]===s[v])l[v]=ze(o[h],r[v]),h++,v++;else if(n[u]===s[g])l[g]=ze(o[u],r[g]),u--,g--;else if(n[h]===s[g])l[g]=ze(o[h],r[g]),De(i,l[g+1],o[h]),h++,g--;else if(n[u]===s[v])l[v]=ze(o[u],r[v]),De(i,o[h],o[u]),u--,v++;else if(c===void 0&&(c=qo(s,v,g),p=qo(n,h,u)),c.has(n[h]))if(c.has(n[u])){let f=p.get(s[v]),k=f!==void 0?o[f]:null;if(k===null){let q=De(i,o[h]);ze(q,r[v]),l[v]=q}else l[v]=ze(k,r[v]),De(i,o[h],k),o[f]=null;v++}else wa(o[u]),u--;else wa(o[h]),h++;for(;v<=g;){let f=De(i,l[g+1]);ze(f,r[v]),l[v++]=f}for(;h<=u;){let f=o[h++];f!==null&&wa(f)}return this.Pt=s,xt(i,l),ie}}),Wo="important",wr=" !"+Wo,Wn=ue(class extends we{constructor(i){if(super(i),i.type!==1||i.name!=="style"||i.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(i){return Object.keys(i).reduce((e,t)=>{let a=i[t];return a==null?e:e+`${t=t.includes("-")?t:t.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${a};`},"")}update(i,[e]){let{style:t}=i.element;if(this.Mt===void 0)return this.Mt=new Set(Object.keys(e)),this.render(e);for(let a of this.Mt)e[a]==null&&(this.Mt.delete(a),a.includes("-")?t.removeProperty(a):t[a]=null);for(let a in e){let o=e[a];if(o!=null){this.Mt.add(a);let r=typeof o=="string"&&o.endsWith(wr);a.includes("-")||r?t.setProperty(a,r?o.slice(0,-11):o,r?Wo:""):t[a]=o}}return ie}}),Yn=ue(class extends we{constructor(i){if(super(i),i.type!==2)throw Error("templateContent can only be used in child bindings")}render(i){return this.At===i?ie:(this.At=i,document.importNode(i.content,!0))}}),tt=class extends we{constructor(e){if(super(e),this.gt=b,e.type!==2)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(e){if(e===b||e==null)return this.kt=void 0,this.gt=e;if(e===ie)return e;if(typeof e!="string")throw Error(this.constructor.directiveName+"() called with a non-string value");if(e===this.gt)return this.kt;this.gt=e;let t=[e];return t.raw=t,this.kt={_$litType$:this.constructor.resultType,strings:t,values:[]}}};tt.directiveName="unsafeHTML",tt.resultType=1;var Jn=ue(tt);var _t=class extends tt{};_t.directiveName="unsafeSVG",_t.resultType=2;var _e=ue(_t),Po=i=>!ur(i)&&typeof i.then=="function",Oo=1073741823;var $a=class extends wt{constructor(){super(...arguments),this.Ot=Oo,this.Ut=[],this.ft=new Ht(this),this.vt=new Vt}render(...e){return e.find(t=>!Po(t))??ie}update(e,t){let a=this.Ut,o=a.length;this.Ut=t;let r=this.ft,s=this.vt;this.isConnected||this.disconnected();for(let n=0;n<t.length&&!(n>this.Ot);n++){let l=t[n];if(!Po(l))return this.Ot=n,l;n<o&&l===a[n]||(this.Ot=Oo,o=0,Promise.resolve(l).then(async c=>{for(;s.get();)await s.get();let p=r.deref();if(p!==void 0){let h=p.Ut.indexOf(l);h>-1&&h<p.Ot&&(p.Ot=h,p.setValue(c))}}))}return ie}disconnected(){this.ft.disconnect(),this.vt.pause()}reconnected(){this.ft.reconnect(this),this.vt.resume()}},Kn=ue($a);var _r=Symbol.for(""),yr=i=>{if(i?.r===_r)return i?._$litStatic$};var zo=new Map,Yo=i=>(e,...t)=>{let a=t.length,o,r,s=[],n=[],l,c=0,p=!1;for(;c<a;){for(l=e[c];c<a&&(r=t[c],(o=yr(r))!==void 0);)l+=o+e[++c],p=!0;c!==a&&n.push(r),s.push(l),c++}if(c===a&&s.push(e[a]),p){let h=s.join("$$lit$$");(e=zo.get(h))===void 0&&(s.raw=s,zo.set(h,e=s)),t=n}return i(e,...t)},Xn=Yo(d),Zn=Yo(lr);window.litDisableBundleWarning||console.warn("Lit has been loaded from a bundle that combines all core features into a single file. To reduce transfer size and parsing cost, consider using the `lit` npm package directly in your project.");(function(){if(typeof window>"u"||window.tecladoComputador)return;let i='a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]',e={ArrowLeft:-1,ArrowUp:-1,ArrowRight:1,ArrowDown:1,Home:-1/0,End:1/0},t=".btn.primary, .btn.pri, .sair-salvar, [data-principal]",a="rgb(30, 142, 62)",o="form, section, .panel, .card, .sec, [role=dialog]";function r(){let S=document.activeElement;for(;S&&S.shadowRoot&&S.shadowRoot.activeElement;)S=S.shadowRoot.activeElement;return S}let s=S=>!!S&&S.getClientRects().length>0&&getComputedStyle(S).visibility!=="hidden";function n(S){return[...S.querySelectorAll(i)].filter(w=>w.tabIndex>=0&&!w.hasAttribute("data-sem-tab")&&!w.closest("[inert]")&&s(w))}function l(S,w){if(!S||!w)return null;let _=[...S.querySelectorAll(w)].filter(s);return _.length?_[_.length-1]:null}let c=(S,w)=>{for(let _=w;_;_=_.parentNode||_.host)if(_===S)return!0;return!1},p=()=>!!document.querySelector(".ss-wrap"),h=S=>!!S&&!!S.matches&&S.matches('textarea, [contenteditable]:not([contenteditable="false"]), input:not([type="checkbox"]):not([type="radio"]):not([type="button"]):not([type="submit"]):not([type="reset"]):not([type="range"]):not([type="color"]):not([type="file"])'),u=null,v=S=>{let w=u?u():null;for(let _ of[document.documentElement,w&&w.host])_&&_.getAttribute("data-foco")!==S&&_.setAttribute("data-foco",S)};window.tecladoComputador=function(S){let w=Object.assign({raiz:()=>document,janelas:"",grupos:".chip-row, .seg, [role=radiogroup], [role=group]",adicionar:"",principal:t,resultados:"[data-resultados]"},S||{});u=w.raiz;let _=[],z=(x,D,B,V=!0)=>{!x||!x.addEventListener||(x.addEventListener(D,B,V),_.push(()=>x.removeEventListener(D,B,V)))},R=(x,D)=>{if(!D)return null;if(x&&typeof x.getElementById=="function")return x.getElementById(D)||document.getElementById?.(D)||null;let B=typeof CSS<"u"&&CSS.escape?CSS.escape(D):String(D).replace(/[^a-zA-Z0-9_-]/g,"\\$&");try{return x?.querySelector?.(`#${B}`)||document.getElementById?.(D)||null}catch{return document.getElementById?.(D)||null}};window.__teclasFoco||(window.__teclasFoco=!0,window.addEventListener("pointerdown",()=>v("ponteiro"),!0)),z(window,"keydown",x=>{(x.key==="Tab"||/^(Arrow|Page)|^(Home|End)$/.test(x.key)&&!h(r()))&&v("teclado")},!0);let L=x=>!!x&&!!x.matches&&x.matches('input[type="search"], input[data-busca], [data-busca] input'),W=x=>w.janelas&&x.closest&&x.closest(w.janelas)||w.raiz(),F=x=>{let D=W(x);return D&&[...D.querySelectorAll(w.resultados)].find(B=>x.compareDocumentPosition(B)&Node.DOCUMENT_POSITION_FOLLOWING&&j(B).length)||null},I=x=>{let D=W(x),B=D?[...D.querySelectorAll('input[type="search"], input[data-busca], [data-busca] input')].filter(V=>s(V)&&V.compareDocumentPosition(x)&Node.DOCUMENT_POSITION_FOLLOWING):[];return B.length?B[B.length-1]:null},O="li, [role=listitem], [role=option], tr, [data-resultado]",J=x=>[...x.querySelectorAll(i)].filter(D=>!!D.closest(O)&&c(x,D.closest(O))&&!D.matches("input, select, textarea")),j=x=>{let D=new Set;return J(x).filter(B=>{if(B.disabled||!s(B)||B.tabIndex<0&&!B.hasAttribute("data-res"))return!1;let V=B.closest(O);return D.has(V)?!1:(D.add(V),!0)})},X=()=>{let x=w.raiz();if(x)for(let D of x.querySelectorAll(w.resultados))for(let B of J(D))B.tabIndex>=0&&(B.tabIndex=-1,B.setAttribute("data-res",""))},K=()=>{if(!w.adicionar||typeof w.adicionar!="string")return null;let x=w.raiz(),D=x?[...x.querySelectorAll(w.adicionar)].filter(B=>!B.disabled):[];return D.find(s)||D[0]||null},se=()=>{let x=w.raiz(),D=l(x,w.janelas);if(!D){let G=r();if(D=G&&G.closest&&G!==document.body?G.closest(o):null,!D||!c(x,D))return null}let B=[...D.querySelectorAll(w.principal)].filter(G=>!G.disabled&&G.getAttribute("aria-disabled")!=="true"&&!G.closest("[inert]")&&s(G)),V=B.filter(G=>getComputedStyle(G).backgroundColor===a);return V[V.length-1]||(D.matches(w.janelas||":not(*)")?B[B.length-1]:null)||null},ae=(x,D)=>{let B=(x.getAttribute("aria-label")||x.textContent||"").replace(/\s+/g," ").trim(),V=B?`${B} (${D})`:D;x.title!==V&&(x.title=V)};z(window,"pointerover",x=>{if(x.pointerType&&x.pointerType!=="mouse")return;let D=x.composedPath().find(B=>B instanceof Element&&B.matches("button, a[href], [role=button]"));D&&(D===K()?ae(D,"F2"):D===se()&&ae(D,"F4"))},!0),z(window,"keydown",x=>{if(x.defaultPrevented||x.ctrlKey||x.metaKey||x.altKey||p())return;let D=w.raiz(),B=l(D,w.janelas),V=r();if(x.key==="F2"||x.key==="F4"){if(x.shiftKey||x.repeat)return;if(x.key==="F2"){if(B||!w.adicionar)return;if(x.preventDefault(),typeof w.adicionar=="function")w.adicionar();else{let oe=K();oe&&oe.click()}return}let ee=se();if(!ee)return;x.preventDefault(),x.stopPropagation(),V&&V!==ee&&V.matches&&V.matches("input, textarea, select, [contenteditable]")&&V.blur(),setTimeout(()=>{let oe=se()||ee;oe.isConnected&&oe.click()},0);return}let G=ee=>ee&&ee.closest&&ee.matches("button, [role=radio]")?ee.closest(w.grupos):null,ba=(ee,oe=!0,pe=V)=>{let ht=new Set,xe=[];for(let ce of n(B)){let fe=G(ce);if(!fe){xe.push(ce);continue}if(ht.has(fe))continue;ht.add(fe);let Me=n(fe).filter(je=>G(je)===fe);xe.push(Me.find(je=>je.classList.contains("on")||je.getAttribute("aria-checked")==="true"||je.getAttribute("aria-pressed")==="true")||Me[0]||ce)}if(!xe.length)return null;let Be=c(B,pe)?G(pe):null,Ae=Be?xe.findIndex(ce=>G(ce)===Be):xe.indexOf(pe);return Ae<0&&!c(B,pe)&&(Ae=ee?0:-1),!oe&&(ee?Ae<=0:Ae>=xe.length-1)?null:ee?xe[(Ae<=0?xe.length:Ae)-1]:xe[(Ae+1)%xe.length]},pt=V&&V.closest&&V.closest(O)?V.closest(w.resultados):null;if(x.key==="Tab"){if(X(),pt){let oe=I(pt);if(x.shiftKey&&oe){x.preventDefault(),oe.focus();return}if(!B)return;let pe=ba(!1,!0,oe||V);if(!pe)return;x.preventDefault(),pe.focus();return}if(!B)return;let ee=ba(x.shiftKey);if(!ee)return;x.preventDefault(),ee.focus();return}if(!(x.key in e)||!V||!V.closest)return;if(x.key==="ArrowDown"&&L(V)){let ee=F(V),oe=ee?j(ee):[];if(!oe.length)return;X(),x.preventDefault(),x.stopPropagation(),v("teclado"),oe[0].focus();return}if(pt&&(x.key==="ArrowUp"||x.key==="ArrowDown"||x.key==="Home"||x.key==="End")){let ee=j(pt),oe=ee.findIndex(pe=>pe===V||pe.contains(V));if(oe<0)return;if(x.preventDefault(),x.stopPropagation(),x.key==="Home")ee[0].focus();else if(x.key==="End")ee[ee.length-1].focus();else if(x.key==="ArrowDown")ee[Math.min(ee.length-1,oe+1)].focus();else if(oe>0)ee[oe-1].focus();else{let pe=I(pt);pe&&pe.focus()}return}if(V.matches('input:not([type="checkbox"]):not([type="radio"]), textarea, select, [contenteditable]'))return;let Ot=V.closest(w.grupos);if(!Ot||B&&!c(B,Ot))return;let et=[...Ot.querySelectorAll("button:not([disabled]), [role=radio], [role=tab]")].filter(ee=>s(ee)&&ee.closest(w.grupos)===Ot),uo=et.indexOf(V);if(uo<0||et.length<2)return;if(x.key==="ArrowUp"||x.key==="ArrowDown"){let ee=x.key==="ArrowDown",oe=V.getBoundingClientRect(),pe=oe.top+oe.height/2,ht=oe.left+oe.width/2,xe=ce=>{let fe=ce.getBoundingClientRect();return[fe.left+fe.width/2,fe.top+fe.height/2]},Be=et.filter(ce=>ce!==V).map(ce=>[ce,...xe(ce)]).filter(([,,ce])=>ee?ce>pe+oe.height/2:ce<pe-oe.height/2);if(Be.length){let ce=ee?Math.min(...Be.map(Me=>Me[2])):Math.max(...Be.map(Me=>Me[2])),fe=Be.filter(Me=>Math.abs(Me[2]-ce)<oe.height/2);fe.sort((Me,je)=>Math.abs(Me[1]-ht)-Math.abs(je[1]-ht)),x.preventDefault(),x.stopPropagation(),fe[0][0].focus();return}if(!B)return;let Ae=ba(!ee,!1);x.preventDefault(),x.stopPropagation(),Ae&&Ae.focus();return}x.preventDefault(),x.stopPropagation();let va=e[x.key],Zs=va===-1/0?0:va===1/0?et.length-1:Math.max(0,Math.min(et.length-1,uo+va));et[Zs].focus()},!0);let de="input, select, textarea",ve=new WeakSet,Ee=new WeakSet,he=null,Pt=0,ga=null,Ys=x=>{try{return!!x&&!!x.matches&&x.matches(":user-invalid")}catch{return!1}},co=(x,D)=>{let B=x.getAttribute&&x.getAttribute("data-error");if(!B)return;let V=(x.getAttribute("aria-describedby")||"").split(/\s+/).filter(G=>G&&G!==B);D&&V.push(B),V.length?x.setAttribute("aria-describedby",V.join(" ")):x.removeAttribute("aria-describedby")},Js=()=>he&&he.isConnected?he:document.body?(he=document.createElement("div"),he.setAttribute("aria-live","polite"),he.setAttribute("data-erro-anuncio",""),he.setAttribute("style","position:absolute;clip-path:inset(50%);overflow:hidden;width:1px;height:1px;margin:-1px;padding:0;border:0;white-space:nowrap"),document.body.appendChild(he),he):null,Ks=x=>{let D=x.getAttribute&&x.getAttribute("data-error");if(!D)return;let B=R(w.raiz(),D),V=B&&Js();if(!V)return;let G=(B.textContent||"").replace(/\s+/g," ").trim();G&&(clearTimeout(Pt),V.textContent="",ga=x,Pt=setTimeout(()=>{V.textContent=G},500))},Ge=(x,D=!1)=>{!x||!x.matches||!x.matches(de)||(Ys(x)?(D&&!Ee.has(x)&&(Ks(x),Ee.add(x)),x.setAttribute("aria-invalid","true"),co(x,!0),ve.add(x)):(ve.has(x)||x.getAttribute("aria-invalid")!=="true")&&(x.setAttribute("aria-invalid","false"),co(x,!1),ve.delete(x),Ee.delete(x),ga===x&&(clearTimeout(Pt),he&&(he.textContent=""),ga=null)))};(()=>{let x=w.raiz();if(x&&x.querySelectorAll)for(let D of x.querySelectorAll(de))Ge(D)})();let Se=(x,D,B=!0)=>{z(window,x,D,B);let V=w.raiz();V&&V!==document&&z(V,x,D,B)};Se("blur",x=>Ge(x.target,!0),!0),Se("change",x=>Ge(x.target,!0),!0),Se("input",x=>{x.target&&x.target.hasAttribute&&x.target.hasAttribute("aria-invalid")&&Ge(x.target)},!0),Se("invalid",x=>{x.target&&(Ee.add(x.target),Ge(x.target))},!0),Se("reset",x=>{let D=x.target&&x.target.querySelectorAll?[...x.target.querySelectorAll(de)]:[];setTimeout(()=>D.forEach(B=>Ge(B)),0)},!0),Se("contentvisibilityautostatechange",x=>{let D=x.target;D&&D.setAttribute&&D.setAttribute("data-offscreen",x.skipped?"true":"false")},!0);let po=()=>{document.documentElement&&document.documentElement.setAttribute("data-oculto",document.hidden?"true":"false")};po(),z(document,"visibilitychange",po,!1);let ho=x=>{L(x.target)&&requestAnimationFrame(()=>k(w.raiz(),x.target.value))};Se("input",ho,!0),Se("search",ho,!0),Se("click",x=>{if(typeof HTMLButtonElement<"u"&&"commandForElement"in HTMLButtonElement.prototype)return;let D=x.target?.closest?.("button[commandfor][command]");if(!D||D.disabled)return;let B=D.getAttribute("commandfor"),V=D.getAttribute("command"),G=R(w.raiz(),B);G&&(V==="show-modal"&&!G.open?G.showModal?.():V==="close"&&G.open?G.close?.():V==="toggle-popover"?G.togglePopover?.():V==="show-popover"?G.showPopover?.():V==="hide-popover"&&G.hidePopover?.())},!1),Se("click",x=>{if(x.defaultPrevented||typeof HTMLDialogElement<"u"&&"closedBy"in HTMLDialogElement.prototype)return;let D=x.target;if(!D||D.localName!=="dialog"||!D.open||D.getAttribute("closedby")!=="any")return;let B=D.getBoundingClientRect();if(!(B.top<=x.clientY&&x.clientY<=B.top+B.height&&B.left<=x.clientX&&x.clientX<=B.left+B.width)){let G=typeof CustomEvent=="function"?new CustomEvent("cancel",{cancelable:!0}):null;(!G||D.dispatchEvent?.(G)!==!1)&&D.close?.()}},!1);let Xs=g(w.raiz());return()=>{u===w.raiz&&(u=null);for(let x of _)x();_.length=0,clearTimeout(Pt),Xs?.(),he?.parentNode&&he.parentNode.removeChild(he)}};function g(S){let w=!!(S&&S.host),_=w?S.querySelector?.("main"):null;if(w&&!_)return()=>{};let z=w?S:document.head,R=w?_:document.body;if(!R||!z||(w?S.querySelector?.("#mwg-rolagem-css"):document.getElementById?.("mwg-rolagem-css")))return()=>{};let L=document.createElement("style");L.id="mwg-rolagem-css";let W=ae=>document.createElementNS?document.createElementNS("http://www.w3.org/2000/svg",ae):document.createElement(ae);L.textContent=w?[".mwg-prog{position:sticky;left:0;top:0;width:100%;height:2.5px;margin-bottom:-2.5px;pointer-events:none;z-index:20;transform-origin:0 50%;transform:scaleX(0);background:var(--rv-accent,#1e8e3e);opacity:.85}","@media (prefers-reduced-motion:no-preference){@supports (animation-timeline:scroll()){@keyframes mwg-grow{from{transform:scaleX(0)}to{transform:scaleX(1)}}.mwg-prog{animation:mwg-grow auto linear both;animation-timeline:scroll(nearest block)}}}",".mwg-sentinela{height:0;width:0;visibility:hidden;pointer-events:none}",".mwg-topo{position:fixed;right:16px;bottom:calc(78px + env(safe-area-inset-bottom,0px));z-index:25;width:42px;height:42px;border-radius:50%;border:1px solid color-mix(in srgb,currentColor 16%,transparent);background:var(--rv-surface,#fff);color:var(--rv-text,#111);box-shadow:0 4px 16px rgba(0,0,0,.16);display:grid;place-items:center;cursor:pointer;visibility:hidden;opacity:0;pointer-events:none;translate:0 12px;transition:visibility .22s,opacity .22s ease,translate .22s ease}",".mwg-topo svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}",".mwg-topo:focus-visible{outline:2px solid var(--rv-accent,#1e8e3e);outline-offset:2px}","@media (min-width:900px){.mwg-topo{bottom:24px;right:24px}}","@media (prefers-reduced-motion:reduce){.mwg-topo{transition:none}}","main[data-rolado='1'] .mwg-topo{visibility:visible;opacity:1;pointer-events:auto;translate:0 0}",":host(:has(.sheet,.sair-caixa,dialog[open])) .mwg-topo{visibility:hidden!important;opacity:0!important;pointer-events:none!important}"].join(`
`):[".mwg-prog{position:fixed;left:0;top:0;width:100%;height:2.5px;pointer-events:none;z-index:28;transform-origin:0 50%;transform:scaleX(0);background:var(--a,var(--accent,var(--verde,#1e8e3e)));opacity:.85}","@media (prefers-reduced-motion:no-preference){@supports (animation-timeline:scroll()){@keyframes mwg-grow{from{transform:scaleX(0)}to{transform:scaleX(1)}}.mwg-prog{animation:mwg-grow auto linear both;animation-timeline:scroll(root block)}}}","html{container-type:scroll-state}",".mwg-sentinela{position:absolute;top:0;left:0;width:0;height:0;visibility:hidden;pointer-events:none}",".mwg-topo{position:fixed;right:16px;bottom:calc(78px + env(safe-area-inset-bottom,0px));z-index:25;width:42px;height:42px;border-radius:50%;border:1px solid color-mix(in srgb,currentColor 16%,transparent);background:var(--surface,var(--card,#fff));color:var(--ink,var(--text,#111));box-shadow:0 4px 16px rgba(0,0,0,.16);display:grid;place-items:center;cursor:pointer;visibility:hidden;opacity:0;pointer-events:none;translate:0 12px;transition:visibility .22s,opacity .22s ease,translate .22s ease}",".mwg-topo svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}",".mwg-topo:focus-visible{outline:2px solid var(--a,var(--accent,#1e8e3e));outline-offset:2px}","@media (min-width:900px){.mwg-topo{bottom:24px;right:24px}}","@media (prefers-reduced-motion:reduce){.mwg-topo{transition:none}}","html[data-rolado='1'] .mwg-topo{visibility:visible;opacity:1;pointer-events:auto;translate:0 0}","@supports (container-type:scroll-state){@container scroll-state(scrollable:top){.mwg-topo{visibility:visible;opacity:1;pointer-events:auto;translate:0 0}}}","body:has(dialog[open],.folha.on,.chat.on,.janela:not([hidden]),.jn-fundo:not([hidden]),.sair-fundo:not([hidden])) .mwg-topo{visibility:hidden!important;opacity:0!important;pointer-events:none!important}"].join(`
`),z.appendChild(L);let F=document.createElement("div");F.className="mwg-prog",F.setAttribute("aria-hidden","true");let I=document.createElement("div");I.className="mwg-sentinela",I.setAttribute("aria-hidden","true"),R.insertBefore(I,R.firstChild||null),R.insertBefore(F,I);let O=document.createElement("button");O.type="button",O.className="mwg-topo",O.setAttribute("aria-label","Voltar ao topo"),O.setAttribute("title","Voltar ao topo");let J=W("svg");J.setAttribute("viewBox","0 0 24 24"),J.setAttribute("aria-hidden","true");let j=W("path");j.setAttribute("d","M12 19V5M5 12l7-7 7 7"),J.appendChild(j),O.appendChild(J);let X=w?_:window,K=w?_:document.documentElement;O.addEventListener("click",()=>{let ae=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches;X.scrollTo?.({top:0,behavior:ae?"auto":"smooth"})}),O.addEventListener("focusout",ae=>{if(!ae.relatedTarget){let de=w?_:document.querySelector?.("main, [role='main'], #view")||document.body;de&&(de.hasAttribute?.("tabindex")||de.setAttribute("tabindex","-1"),de.focus?.({preventScroll:!0}))}}),R.appendChild(O);let se=null;return(w||!(typeof CSS<"u"&&CSS.supports?.("container-type","scroll-state")))&&typeof IntersectionObserver=="function"&&(se=new IntersectionObserver(ae=>{for(let de of ae)K?.setAttribute("data-rolado",de.isIntersecting?"0":"1")},w?{root:_}:void 0),se.observe(I)),()=>{se?.disconnect?.();for(let ae of[L,F,I,O])ae.parentNode&&ae.parentNode.removeChild(ae)}}function f(S,w){if(S&&typeof S.startViewTransition=="function"&&!(typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches)){let _=S.startViewTransition(w);return _&&_.ready&&typeof _.ready.catch=="function"&&_.ready.catch(()=>{}),_}return w()}function k(S,w,_="busca-rapida"){if(typeof CSS>"u"||!CSS.highlights||typeof Highlight>"u"||typeof Range>"u")return 0;CSS.highlights.delete(_);let z=String(w||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/\s+/g," ").trim();if(!z||!S||!document.createTreeWalker)return 0;let R=document.createTreeWalker(S,4),L=[];for(let W=R.nextNode();W;W=R.nextNode()){let F=W.parentElement;if(!F||F.closest("script, style, input, textarea, .busca-rapida, .busca, .search-box, [data-busca-fora]"))continue;let I=W.nodeValue||"";if(!I.trim())continue;let O=[],J=[];for(let K=0;K<I.length;K++){let se=I[K].normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();for(let ae=0;ae<se.length;ae++)O.push(se[ae]),J.push(K)}let j=O.join(""),X=j.indexOf(z);for(;X!==-1;){let K=new Range;K.setStart(W,J[X]),K.setEnd(W,J[X+z.length-1]+1),L.push(K),X=j.indexOf(z,X+z.length)}}return L.length&&CSS.highlights.set(_,new Highlight(...L)),L.length}window.withScopedTransition=f,window.realcarBusca=k;let q=new Set(["href","src","action","formaction","xlink:href"]),A=/^(?:javascript|vbscript):|^data:(?:text\/html|image\/svg\+xml|application\/xhtml\+xml)/i,$=S=>{let w=String(S??"");if(typeof DOMParser=="function"){let _=new DOMParser().parseFromString(w,"text/html");for(let z of _.body.querySelectorAll("script, iframe, object, embed, style, link, meta, base, svg, math, template"))z.remove();for(let z of _.body.querySelectorAll("*"))for(let R of[...z.attributes]){let L=R.name.toLowerCase(),W=R.value.replace(/[\u0000-\u0020]+/g,"").toLowerCase();(L.startsWith("on")||q.has(L)&&A.test(W))&&z.removeAttribute(R.name)}return _.body.innerHTML}return w.replace(/<\s*(script|iframe|object|embed|style|svg|math|template)[^>]*>[\s\S]*?<\s*\/\s*\1\s*>/gi,"").replace(/\s+on[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi,"").replace(/(href|src|action|formaction)\s*=\s*(["'])([\s\S]*?)\2/gi,(_,z,R,L)=>A.test(L.replace(/[\u0000-\u0020]+/g,""))?`${z}=${R}${R}`:_)},M=null,E=()=>{if(M)return M;let S=window.trustedTypes;if(S&&typeof S.createPolicy=="function")try{return M=S.createPolicy("correria-html",{createHTML:$})}catch{}return{createHTML:$}};function C(S,w,_){if(S){if(typeof S.setHTML=="function"){S.setHTML(String(w??""),_);return}S.innerHTML=E().createHTML(w)}}function N(S,{priority:w="background",signal:_}={}){return globalThis.scheduler&&typeof globalThis.scheduler.postTask=="function"?globalThis.scheduler.postTask(S,_?{priority:w,signal:_}:{priority:w}):new Promise((z,R)=>{setTimeout(()=>{if(_&&_.aborted)return R(_.reason||new Error("Aborted"));try{z(S())}catch(L){R(L)}},0)})}function U(S,w,_=100){if(!S||typeof S.addEventListener!="function")return()=>{};if("onscrollend"in window)return S.addEventListener("scrollend",w),()=>S.removeEventListener("scrollend",w);let z=0,R=()=>{clearTimeout(z),z=setTimeout(()=>w(),_)};return S.addEventListener("scroll",R,{passive:!0}),()=>{clearTimeout(z),S.removeEventListener("scroll",R)}}function Y(S,w,_=null){if(!S||!w)return w;if(typeof S.moveBefore=="function")try{return S.moveBefore(w,_),w}catch{}return S.insertBefore(w,_)}let y=S=>String(S).padStart(2,"0");function T(S){if(typeof Temporal<"u"&&Temporal.PlainDate)return Temporal.PlainDate.from(S);let w=/^(\d{4})-(\d{2})-(\d{2})$/.exec(String(S||""));if(!w)throw new RangeError("Data inv\xE1lida");let _=+w[1],z=+w[2],R=+w[3],L=new Date(Date.UTC(_,z,0)).getUTCDate();if(z<1||z>12||R<1||R>L)throw new RangeError("Data inv\xE1lida");return{year:_,month:z,day:R,toString:()=>`${String(_).padStart(4,"0")}-${y(z)}-${y(R)}`}}function P(S,w=1){if(typeof Temporal<"u"&&Temporal.PlainDate)return Temporal.PlainDate.from(S).add({months:w},{overflow:"constrain"}).toString();let _=T(S),z=_.year*12+(_.month-1)+Number(w||0),R=Math.floor(z/12),L=(z%12+12)%12+1,W=new Date(Date.UTC(R,L,0)).getUTCDate();return`${String(R).padStart(4,"0")}-${y(L)}-${y(Math.min(_.day,W))}`}function H(S,w){if(typeof Temporal<"u"&&Temporal.PlainYearMonth)return Temporal.PlainYearMonth.compare(Temporal.PlainYearMonth.from(S),Temporal.PlainYearMonth.from(w));let _=/^(\d{4})-(\d{2})$/.exec(String(S||"")),z=/^(\d{4})-(\d{2})$/.exec(String(w||""));if(!_||!z||+_[2]<1||+_[2]>12||+z[2]<1||+z[2]>12)throw new RangeError("Ano/m\xEAs inv\xE1lido");return Math.sign(+_[1]-+z[1]||+_[2]-+z[2])}window.safeSetHTML=C,window.agendarTarefa=N,window.aoFimDaRolagem=U,window.moverSemPerderEstado=Y,window.dataSemFuso=T,window.somarMesesSemFuso=P,window.mesAnoComparar=H,window.iniciarRolagemUI=g})();(function(){if(typeof window>"u"||window.abaNova)return;let i=/^\/(?:(?:app|hassio\/ingress)\/[^/]+|[a-z0-9]+_[a-z0-9_.-]+(?=\/|$))/,e=/^\/api\/hassio_ingress\//;function t(){let n=[];try{window.parent&&window.parent!==window&&n.push(window.parent)}catch{}try{window.top&&window.top!==window&&window.top!==window.parent&&n.push(window.top)}catch{}for(let l of n){let c;try{c=String(l.location.pathname)}catch{continue}if(e.test(c))return null;let p=i.exec(c);if(p)return l.location.origin+p[0]}return null}function a(n){let l=t();if(!l)return null;let c=String(n||"").trim();return!c||c==="/"?l:l+(c[0]==="/"?c:"/"+c)}function o(n){let l=n.composedPath?n.composedPath():[];for(let c of l)if(c&&c.nodeType===1&&c.hasAttribute("data-caminho"))return c;return null}function r(n){let l=a(n.getAttribute("data-caminho"));return l?(window.open(l,"_blank","noopener"),!0):!1}function s(n){n=n||document,!n.__abaNova&&(n.__abaNova=!0,n.addEventListener("mousedown",l=>{l.button===1&&o(l)&&t()&&l.preventDefault()},!0),n.addEventListener("auxclick",l=>{if(l.button!==1)return;let c=o(l);c&&r(c)&&(l.preventDefault(),l.stopPropagation())},!0),n.addEventListener("click",l=>{if(l.button!==0||!(l.ctrlKey||l.metaKey))return;let c=o(l);c&&r(c)&&(l.preventDefault(),l.stopImmediatePropagation())},!0))}window.abaNova={ligar:s,endereco:a}})();(function(){if(typeof window>"u"||window.dobrarTudo)return;let i=g=>`<svg class="dt-ic" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${g}</svg>`,e=i('<path d="m7 20 5-5 5 5"/><path d="m7 4 5 5 5-5"/>'),t=i('<path d="m7 15 5 5 5-5"/><path d="m7 9 5-5 5 5"/>'),a=g=>g.getClientRects().length>0,o=g=>g.getAttribute("aria-expanded")!=="false",r=g=>g.getRootNode();function s(g,f=r(g),k=null){let q=g.getAttribute("data-escopo"),A=q&&q[0]==="^"?k||g.closest(q.slice(1)):q&&f.querySelector&&f.querySelector(q)||f;return!A||!A.querySelectorAll?[]:[...A.querySelectorAll(g.getAttribute("data-cabecas")||"[aria-expanded]")].filter($=>$!==g&&$.hasAttribute("aria-expanded")&&a($))}function n(g){for(let f of l.get(g)||[])for(let k of g.querySelectorAll(f.janela)){if(k.hasAttribute("data-sem-dobrar"))continue;let q=k.querySelector(".dobrar-linha > .dobrar-tudo");if(q&&!q.parentElement.classList.contains("dt-janela"))continue;let A=f.cabeca?k.querySelector(f.cabeca):null;if(q){let E=q.parentElement;if(A?E.previousElementSibling===A:E.parentElement===k)continue;E.remove()}let $=document.createElement("div");$.className="dobrar-linha dt-janela";let M=document.createElement("button");M.type="button",M.className="dobrar-tudo",M.tabIndex=-1,M.hidden=!0,M.setAttribute("data-cabecas",f.cabecas),M.setAttribute("data-escopo","^"+f.janela),$.appendChild(M),A?A.after($):k.prepend($)}}let l=new WeakMap;function c(g){if(!(!g||!g.querySelectorAll)){n(g);for(let f of g.querySelectorAll(".dobrar-tudo")){let k=s(f,g),q=k.some(o),A=q?"Fechar tudo":"Abrir tudo",$=k.length<(Number(f.getAttribute("data-min"))||(f.hasAttribute("data-todas")?1:2));f.hidden!==$&&(f.hidden=$),f.getAttribute("tabindex")!=="-1"&&f.setAttribute("tabindex","-1"),f.getAttribute("data-estado")!==(q?"fechar":"abrir")&&(f.setAttribute("data-estado",q?"fechar":"abrir"),f.innerHTML=`${q?e:t}<span class="dt-l">${A}</span>`),f.title!==A&&(f.title=A)}}}async function p(g){let f=r(g),k=g.getAttribute("data-escopo")||"",q=k[0]==="^"?k.slice(1):"",A=q?[...f.querySelectorAll(q)].indexOf(g.closest(q)):-1,$=()=>q?g.isConnected?g.closest(q):f.querySelectorAll(q)[A]||null:null,M=s(g,f).some(o),E=g.hasAttribute("data-todas");E&&await h(f,!0);let C=new Set;for(let N=0;N<400;N++){let U=$();if(q&&!U)break;let Y=s(g,f,U).find(y=>o(y)===M&&!C.has(y));if(!Y)break;C.add(Y),Y.click()}E&&await h(f,!1),c(f),setTimeout(()=>c(f),80)}async function h(g,f){let k=new CustomEvent("dobrartudo-todas",{detail:{liga:f,espera:null}});g.dispatchEvent(k),k.detail.espera&&await k.detail.espera}let u=new WeakSet;function v(g,f={}){if(!g)return;if(f.janelas&&l.set(g,[...l.get(g)||[],...f.janelas]),u.has(g))return c(g);u.add(g);let k=!1,q=()=>{k||(k=!0,requestAnimationFrame(()=>{k=!1,c(g)}))};new MutationObserver(q).observe(g,{subtree:!0,childList:!0,attributes:!0,attributeFilter:["aria-expanded","hidden"]}),g.addEventListener("click",A=>{let $=A.target&&A.target.closest&&A.target.closest(".dobrar-tudo");$&&(A.preventDefault(),p($))}),g.addEventListener("beforematch",A=>{let $=A.target&&A.target.closest&&A.target.closest(".fechada")?.querySelector('[aria-expanded="false"]');$&&$.click()}),q()}window.dobrarTudo={observar:v,rotular:c,alternar:p}})();(function(){"use strict";if(typeof window>"u"||window.semCorte)return;var i=".seg > button, .btn, .chip, .pick, .pk, .escolha",e=.8,t=.05,a=["sc-sem-ic","sc-quebra","sc-parte"],o=`.sc-sem-ic > svg, .sc-sem-ic > .ic { display: none !important; }
.sc-quebra { white-space: normal !important; height: auto !important; text-overflow: clip !important; line-height: 1.15 !important; }
.sc-quebra * { white-space: normal !important; text-overflow: clip !important; }
.sc-parte, .sc-parte * { overflow-wrap: anywhere !important; word-break: break-word !important; }
`,r=new WeakMap,s=new WeakSet,n=new WeakMap;function l(M){return!!(M.textContent||"").trim()}function c(M){if(!M.getClientRects().length)return!1;if(M.scrollWidth>M.clientWidth+1||M.scrollHeight>M.clientHeight+2)return!0;for(var E=M.querySelectorAll("*"),C=0;C<E.length;C++){var N=E[C];if(!(N.closest("svg")||N.closest("[data-sc-fora]"))){var U=N.clientWidth;if(U&&N.scrollWidth>U+1)return!0}}return!1}function p(M,E){E.antes||(E.antes=["font-size","min-height"].map(function(C){return[C,M.style.getPropertyValue(C),M.style.getPropertyPriority(C)]}))}function h(M){var E=n.get(M);E&&(a.forEach(function(C){M.classList.contains(C)&&M.classList.remove(C)}),E.antes&&E.antes.forEach(function(C){C[1]?M.style.setProperty(C[0],C[1],C[2]):M.style.removeProperty(C[0])}),n.delete(M))}function u(M,E,C){var N=n.get(M);if(N||(N={n:0,k:1,letra:0,antes:null},n.set(M,N)),E>=1&&!M.classList.contains("sc-sem-ic")&&M.classList.add("sc-sem-ic"),E>=2&&!M.classList.contains("sc-quebra")){p(M,N);var U=M.offsetHeight;U&&M.style.setProperty("min-height",U+"px","important"),M.classList.add("sc-quebra")}E>=3&&N.k!==C&&(p(M,N),N.letra||(N.letra=parseFloat(getComputedStyle(M).fontSize)||0),N.letra&&M.style.setProperty("font-size",(N.letra*C).toFixed(2)+"px","important"),N.k=C),E>=4&&!M.classList.contains("sc-parte")&&M.classList.add("sc-parte"),E>N.n&&(N.n=E)}function v(M,E,C){M.forEach(function(N){u(N,E,C)})}function g(M){return M.some(c)}function f(M,E,C){for(v(M,E,C);E<4&&g(M);)E<3?E++:C-t>=e-1e-9?C=Math.round((C-t)*100)/100:E=4,E===3&&C===1&&(C=1-t),v(M,E,C)}function k(M){var E=r.get(M);return E||(E={botoes:i,pedido:!1,tudo:!0,mo:null,folha:null,tag:null,largura:-1},r.set(M,E)),E}function q(M,E){if(M.nodeType!==9&&"adoptedStyleSheets"in M&&typeof CSSStyleSheet=="function"){if(E.folha&&M.adoptedStyleSheets.indexOf(E.folha)>=0)return;try{var C=E.folha||new CSSStyleSheet;E.folha||C.replaceSync(o),E.folha=C,M.adoptedStyleSheets=M.adoptedStyleSheets.concat([C]);return}catch{E.folha=null}}var N=M.nodeType===9?M.head||M.documentElement:M;if(!(E.tag&&E.tag.parentNode===N)){var U=M.nodeType===9?M:M.ownerDocument||document;E.tag=U.createElement("style"),E.tag.setAttribute("data-semcorte",""),E.tag.textContent=o,N.appendChild(E.tag)}}function A(M,E){E===void 0&&(E=!0);var C=k(M);q(M,C);var N=new Map;Array.prototype.forEach.call(M.querySelectorAll(C.botoes),function(Y){if(Y.closest("[data-sc-fora]")||!l(Y))return h(Y);E&&h(Y);var y=Y.parentNode;N.has(y)||N.set(y,[]),N.get(y).push(Y)});var U=0;return N.forEach(function(Y){var y=0,T=1;if(Y.forEach(function(P){var H=n.get(P);H&&H.n>y&&(y=H.n),H&&H.k<T&&(T=H.k)}),y)f(Y,y,T);else if(g(Y))f(Y,1,1);else return;U++}),C.mo&&C.mo.takeRecords(),U}function $(M,E){if(!M||s.has(M))return;var C=k(M);E&&E.botoes&&(C.botoes=E.botoes),s.add(M);var N=window.requestAnimationFrame?function(T){window.requestAnimationFrame(T)}:function(T){setTimeout(T,16)};function U(T){T&&(C.tudo=!0),!C.pedido&&(C.pedido=!0,N(function(){var P=C.tudo;C.pedido=!1,C.tudo=!1,A(M,P)}))}typeof MutationObserver=="function"&&(C.mo=new MutationObserver(function(){U(!1)}),C.mo.observe(M,{subtree:!0,childList:!0,characterData:!0,attributes:!0,attributeFilter:["class","hidden","open","aria-pressed","aria-expanded"]}));var Y=M.host||M.documentElement;typeof ResizeObserver=="function"&&Y&&new ResizeObserver(function(T){var P=Math.round(T[0].contentRect.width);P!==C.largura&&(C.largura=P,U(!0))}).observe(Y);var y=M.nodeType===9?M:M.ownerDocument;y&&y.fonts&&y.fonts.ready&&y.fonts.ready.then(function(){U(!0)},function(){}),U(!0)}window.semCorte={observar:$,conferir:A,corta:c,SELETOR:i}})();var kr=typeof HTMLElement>"u"?class{}:HTMLElement,Oa=class extends kr{set html(e){let t=String(e??"");this.shadowRoot||this.attachShadow({mode:"open"}),this._html!==t&&(this._html=t,this.shadowRoot.innerHTML=t)}get html(){return this._html||""}};typeof customElements<"u"&&!customElements.get("rel-corpo")&&customElements.define("rel-corpo",Oa);function Jo(i){let e=i&&i.currentTarget;if(!e||!e.href)return!1;try{let t=window.top.document,a=t.createElement("a");return a.href=e.href,a.download=e.getAttribute("download")||"",a.target="_blank",a.style.display="none",t.body.appendChild(a),a.dispatchEvent(new MouseEvent("click")),t.body.removeChild(a),i.preventDefault(),!0}catch{return!1}}function Ko(i){let e=/<main\b[^>]*>/.exec(String(i||"")),t=(a,o)=>{let r=e&&new RegExp(`\\sdata-${a}="([^"]*)"`).exec(e[0]);if(!r)return o;let s=r[1].replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&amp;/g,"&");try{return JSON.parse(s)}catch{return o}};return{escolhas:t("escolhas",null),faltam:t("faltam",[])}}function Xo(i){let t={};try{let a=document.createElement("canvas");a.width=a.height=48;let o=a.getContext("2d",{willReadFrequently:!0});for(let r of i||[]){o.clearRect(0,0,48,48),o.font='38px "Noto Color Emoji","Apple Color Emoji","Segoe UI Emoji","Twemoji Mozilla",sans-serif',o.textAlign="center",o.textBaseline="middle",o.fillStyle="#141a22",o.fillText(r,48/2,48/2+2);let s=o.getImageData(0,0,48,48).data,n=!1;for(let c=3;c<s.length;c+=4)if(s[c]>8){n=!0;break}if(!n)continue;let l="";for(let c=0;c<s.length;c++)l+=String.fromCharCode(s[c]);t[r]=btoa(l)}}catch{return{}}return t}var ke=[{id:"manha",label:"Manh\xE3",icon:"sunrise"},{id:"tarde",label:"Tarde",icon:"sun"},{id:"noite",label:"Noite",icon:"moon"}],$r={manha:"05:00",tarde:"12:00",noite:"18:00"},Qo=["pautado","quadriculado","pontilhado","liso"],at=i=>String(i).padStart(2,"0"),Go=/^([01]?\d|2[0-3]):([0-5]\d)$/;var Pe=i=>{let e=Go.exec(i||"");return e?`${at(Number(e[1]))}:${e[2]}`:null},qe=i=>{let e=Go.exec(i||"");return e?Number(e[1])*60+Number(e[2]):null},ot=i=>`${at(Math.floor(i/60))}:${at(i%60)}`,Da=[0,60,120,180,240,360,480],Sr=i=>Number.isInteger(i)&&i>=5&&i<=1440&&i%5===0,za=i=>i&&Sr(i.dur)?i.dur:0,Jt=i=>i<60?`${i} min`:i%60?`${Math.floor(i/60)} h ${at(i%60)}`:`${i/60} h`,Ar=i=>i.some(e=>!e.dur)?0:Math.max(...i.map(e=>e.dur)),Fa=i=>i.getHours()*60+i.getMinutes();function ye(i){return{...$r,...i&&i.periods||{}}}var Ra=i=>String(i||"").normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().replace(/\s+/g," ").trim(),$e=(i,e)=>Ra(i)===Ra(e),yt=i=>{let e=typeof i=="string"?i.replace(/\s+/g," ").trim().slice(0,80):"";return Ra(e)==="todos"?"":e},Ia=(i,e="")=>!!i&&!i.archived&&(!e||!i.owner||$e(i.owner,e));function Oe(i,e){let t=ke.map(o=>({id:o.id,min:qe(e[o.id])})).filter(o=>o.min!=null);t.sort((o,r)=>o.min-r.min);let a=t[t.length-1];for(let o of t)o.min<=i&&(a=o);return a?a.id:"manha"}var Zo={page:0,time:1,period:2};function ei(i,{person:e=""}={}){let t=ye(i),a=i&&i.app&&i.app.owners_off===!0?"":e,o=(i&&i.blocks||[]).filter(l=>Ia(l,a)),r=new Map(o.map((l,c)=>[l.id,l.order!=null?l.order:c])),s=[];for(let l of o){for(let c of l.periods||[]){let p=qe(t[c]);p!=null&&s.push({min:p,block:l.id,page:null,kind:"period",period:c,dur:za(l)})}for(let c of l.times||[]){let p=qe(c);p!=null&&s.push({min:p,block:l.id,page:null,kind:"time",dur:za(l)})}}for(let l of i&&i.pages||[])if(r.has(l.block))for(let c of l.times||[]){let p=qe(c);p!=null&&s.push({min:p,block:l.block,page:l.id,kind:"page",dur:za(l)})}s.sort((l,c)=>l.min-c.min||Zo[l.kind]-Zo[c.kind]||r.get(l.block)-r.get(c.block));let n=new Set;return s.filter(l=>{let c=`${l.min}|${l.block}|${l.page||""}`;return n.has(c)?!1:(n.add(c),!0)})}function Kt(i,e){if(!i.length)return null;let t=null;for(let s of i)s.min<=e&&(t=s.min);t==null&&(t=i[i.length-1].min);let a=(e-t+1440)%1440,o=i.filter(s=>s.min===t&&(!s.dur||a<s.dur));if(!o.length)return null;let r=Ar(o);return{min:t,entries:o,main:o[0],end:r?(t+r)%1440:null}}function ti(i,e){if(!i.length)return null;let t=[...new Set(i.map(s=>s.min))],a=t.find(s=>s>e),o=a??t[0];if(t.length===1&&Kt(i,e))return null;let r=i.filter(s=>s.min===o);return{min:o,entries:r,main:r[0],tomorrow:a==null}}function Na(i){let e=[];for(let t of i){let a=e[e.length-1];a&&a.min===t.min?a.entries.push(t):e.push({min:t.min,entries:[t],main:t})}return e}function La(i,e,t=3){let a=Na(i);if(!a.length)return[];let o=Kt(i,e),r=o?a.findIndex(n=>n.min===o.min):a.findIndex(n=>n.min>e);r<0&&(r=0);let s=[];for(let n=0;n<Math.min(t,a.length);n++){let l=a[(r+n)%a.length];s.push(n===0&&o?{...l,now:!0,yesterday:l.min>e,tomorrow:!1,end:o.end}:{...l,now:!1,yesterday:!1,tomorrow:l.min<=e})}return s}function ai(i,e=new Date,t=!0){let a=Fa(e),o=new Date(e.getFullYear(),e.getMonth(),e.getDate());return t&&i>a&&o.setDate(o.getDate()-1),!t&&i<=a&&o.setDate(o.getDate()+1),`${o.getFullYear()}-${at(o.getMonth()+1)}-${at(o.getDate())}T${ot(i)}`}var Xe=["vermelho","laranja","verde","azul","lilas"];var Zt=Xe.join("|"),Ba=()=>new RegExp(`\\*\\*(?=\\S)([^\\n]*?\\S)\\*\\*|\\+\\+(?=\\S)([^\\n]*?\\S)\\+\\+|\\{(${Zt}):([^{}\\n]+)\\}`,"g"),ii={negrito:"**",maior:"++"},Qt=i=>i.replace(/[*+]/g,"\\$&"),kt=i=>Ba().test(String(i||""));function st(i,e=0,t={}){let a=String(i||""),o=[],r=Ba(),s=0,n,l=(c,p)=>{p>c&&o.push({text:a.slice(c,p),start:e+c,bold:!!t.bold,big:!!t.big,color:t.color||""})};for(;n=r.exec(a);)l(s,n.index),n[1]!=null?o.push(...st(n[1],e+n.index+2,{...t,bold:!0})):n[2]!=null?o.push(...st(n[2],e+n.index+2,{...t,big:!0})):o.push(...st(n[4],e+n.index+n[3].length+2,{...t,color:n[3]})),s=n.index+n[0].length;return l(s,a.length),o}function Gt(i,e={}){let t=String(i||""),a=[],o=Ba(),r=0,s,n=(l,c,p)=>l&&a.push({text:l,mark:c,bold:!!p.bold,big:!!p.big,color:p.color||""});for(;s=o.exec(t);){if(n(t.slice(r,s.index),!1,e),s[1]!=null||s[2]!=null){let l=s[1]!=null?"**":"++",c={...e,[s[1]!=null?"bold":"big"]:!0};n(l,!0,c),a.push(...Gt(s[1]!=null?s[1]:s[2],c)),n(l,!0,c)}else{let l={...e,color:s[3]};n(`{${s[3]}:`,!0,l),a.push(...Gt(s[4],l)),n("}",!0,l)}r=s.index+s[0].length}return n(t.slice(r),!1,e),a}var si=i=>st(i).map(e=>e.text).join("");function oi(i,e,t,a){let r=i.slice(e,t).split(`
`).map(s=>{let n=/^(\s*)([\s\S]*?)(\s*)$/.exec(s);return n[2]?n[1]+a(n[2])+n[3]:s}).join(`
`);return{text:i.slice(0,e)+r+i.slice(t),s:e,e:e+r.length}}function it(i,e,t,a){i=String(i||""),e=Math.max(0,Math.min(e,i.length)),t=Math.max(e,Math.min(t,i.length));let o=i.slice(e,t),r=Xe.includes(a)?a:"",s=ii[a];if(s)return i.slice(e-2,e)===s&&i.slice(t,t+2)===s?{text:i.slice(0,e-2)+o+i.slice(t+2),s:e-2,e:t-2}:new RegExp(`^${Qt(s)}[\\s\\S]+${Qt(s)}$`).test(o)?{text:i.slice(0,e)+o.slice(2,-2)+i.slice(t),s:e,e:t-4}:e===t?{text:`${i.slice(0,e)}${s}${s}${i.slice(t)}`,s:e+2,e:e+2}:oi(i,e,t,h=>`${s}${h}${s}`);if(!r&&a!=="sem-cor")return{text:i,s:e,e:t};let n=/\{([a-z]+):$/.exec(i.slice(Math.max(0,e-12),e));if(n&&Xe.includes(n[1])&&i[t]==="}"){let h=e-n[0].length;if(!r||r===n[1])return{text:i.slice(0,h)+o+i.slice(t+1),s:h,e:h+o.length};let u=`{${r}:`;return{text:i.slice(0,h)+u+o+i.slice(t),s:h+u.length,e:h+u.length+o.length}}let l=new RegExp(`^\\{(${Zt}):([^{}\\n]+)\\}$`).exec(o);if(l){if(!r||r===l[1])return{text:i.slice(0,e)+l[2]+i.slice(t),s:e,e:e+l[2].length};let h=`{${r}:${l[2]}}`;return{text:i.slice(0,e)+h+i.slice(t),s:e,e:e+h.length}}let c=o.replace(new RegExp(`\\{(?:${Zt}):([^{}\\n]+)\\}`,"g"),"$1");if(!r)return{text:i.slice(0,e)+c+i.slice(t),s:e,e:e+c.length};if(e===t){let h=`{${r}:`;return{text:`${i.slice(0,e)}${h}}${i.slice(t)}`,s:e+h.length,e:e+h.length}}let p=i.slice(0,e)+c+i.slice(t);return oi(p,e,e+c.length,h=>`{${r}:${h.replace(/[{}]/g,"")}}`)}var Xt=/[\p{L}\p{M}\p{N}_]/u;function ri(i,e,t){i=String(i||""),e=Math.max(0,Math.min(e,i.length));let a=Xe.includes(t)?t:"",o=ii[t];if(!o&&!a&&t!=="sem-cor")return{text:i,s:e,e};let r=o?new RegExp(`${Qt(o)}(?=\\S)([^\\n]*?\\S)${Qt(o)}`,"g"):new RegExp(`\\{(${Zt}):([^{}\\n]+)\\}`,"g"),s;for(;s=r.exec(i);){let u=s.index,v=u+s[0].length;if(e<u||e>v||e===u&&u>0&&Xt.test(i[u-1])||e===v&&v<i.length&&Xt.test(i[v]))continue;let g=o?2:s[1].length+2,f=o?s[1]:s[2],k=$=>Math.max(u,Math.min(u+f.length,$-g));if(o||!a||a===s[1])return{text:i.slice(0,u)+f+i.slice(v),s:k(e),e:k(e)};let q=`{${a}:${f}}`,A=e+(a.length-s[1].length);return{text:i.slice(0,u)+q+i.slice(v),s:Math.max(u,A),e:Math.max(u,A)}}if(!a&&t==="sem-cor")return{text:i,s:e,e};if(t==="maior"){let u=i.lastIndexOf(`
`,e-1)+1,v=i.indexOf(`
`,e)<0?i.length:i.indexOf(`
`,e),g=i.slice(u,v);if(!g.trim())return it(i,e,e,t);let f=g.length-g.trimStart().length,k=it(i,u+f,u+g.trimEnd().length,t),q=e<u+f?e:e+2;return{text:k.text,s:q,e:q}}let n=e,l=e;for(;n>0&&Xt.test(i[n-1]);)n--;for(;l<i.length&&Xt.test(i[l]);)l++;if(n===l)return it(i,e,e,t);let c=it(i,n,l,t),p=c.text.indexOf(i.slice(n,l),n)-n,h=e+Math.max(0,p);return{text:c.text,s:h,e:h}}var ni=120,Mr=/[.,;:!?…'"»”’*]$/,ea=/\[([^[\]\n]{1,200})\]\((https?:\/\/[^\s()<>]+(?:\([^\s()<>]*\)[^\s()<>]*)*)\)|((?:https?:\/\/|www\.)[^\s<>"]+)/gi,ta=(i,e)=>i.split(e).length-1;function $t(i){let e;try{e=new URL(i)}catch{return null}if(e.protocol!=="http:"&&e.protocol!=="https:")return null;let t=e.hostname;return!t||!t.includes(".")&&t!=="localhost"||t.split(".").some(a=>!a||/^-|-$/.test(a))?null:e.href}function Cr(i){let e=i;for(;;){let t=e.slice(-1);if(Mr.test(e))e=e.slice(0,-1);else if(t===")"&&ta(e,"(")<ta(e,")"))e=e.slice(0,-1);else if(t==="]"&&ta(e,"[")<ta(e,"]"))e=e.slice(0,-1);else break}return e}var Er=i=>{try{return decodeURIComponent(i)}catch{return i}},rt=(i,e)=>i.length>e?`${i.slice(0,e-1).trimEnd()}\u2026`:i;function Tr(i){try{return new URL(i).hostname.replace(/^www\./,"")}catch{return""}}function qr(i){let e;try{e=new URL(i)}catch{return rt(String(i||""),32)}let t=e.host.replace(/^www\./,""),a=["q","query","search_query","p","k"].map(s=>e.searchParams.get(s)).find(s=>s&&s.trim());if(a)return rt(`${t} \xB7 ${a.trim().replace(/\s+/g," ")}`,40);let o=e.pathname.split("/").filter(Boolean).map(Er);if(!o.length)return rt(t+(e.search||e.hash?"/\u2026":""),36);let r=o.length>1?`${t}/\u2026/${o[o.length-1]}`:`${t}/${o[0]}`;return rt(r+(r.length<36&&(e.search||e.hash)?"\u2026":""),36)}function aa(i){let e=String(i||""),t=[],a=0,o=s=>{s>a&&t.push({type:"text",text:e.slice(a,s),start:a})};ea.lastIndex=0;let r;for(;r=ea.exec(e);){let s=r.index,n=s+r[0].length,l=null,c="";if(r[2]){if(l=$t(r[2]),c=r[1].replace(/\s+/g," ").trim(),!c||!l){ea.lastIndex=s+1;continue}}else{if(s>0&&/[\p{L}\p{N}@/]/u.test(e[s-1]))continue;let p=Cr(r[3]);n=s+p.length,/^www\./i.test(p)?l=p.length>4?$t(`https://${p}`):null:l=$t(p),ea.lastIndex=n}l&&(o(s),t.push({type:"link",url:l,name:rt(c,ni),label:c?rt(c,40):qr(l),start:s,end:n}),a=n)}return o(e.length),t}var ja=i=>aa(i).some(e=>e.type==="link");function be(i,{domain:e=!1,marks:t=!1}={}){return aa(i).map(a=>a.type==="text"?t?a.text:si(a.text):a.name?e?`${a.name} (${Tr(a.url)})`:a.name:a.label).join("")}function li(i){let e=String(i||"").trim();return!e||/\s/.test(e)?null:/^https?:\/\//i.test(e)?$t(e):/^[a-z][a-z0-9+.-]*:/i.test(e)&&!/^[^:/]+:\d+(\/|$)/.test(e)?null:$t(`https://${e.replace(/^\/+/,"")}`)}function ci(i,e=""){let t=String(e||"").replace(/[[\]]/g,"").replace(/\s+/g," ").trim().slice(0,ni);return t?`[${t}](${String(i).replace(/\(/g,"%28").replace(/\)/g,"%29")})`:i}var Pr=/^[ \t]*(?:☐|\[ \])(?=[ \t]|$)/gm,Or=/^[ \t]*(?:☑|\[[xX]\])(?=[ \t]|$)/gm,zr=["jan","fev","mar","abr","mai","jun","jul","ago","set","out","nov","dez"],Rr=864e5,di=(i,e)=>{let t=String(i||"").match(e);return t?t.length:0},Dr=i=>{let e=be(String(i||"")).replace(/[*_`~#>\[\]()☐☑]/g," ").trim();return e?e.split(/\s+/).length:0},Fr=i=>{let e=new Date(i);return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,"0")}`};function pi(i,{now:e=Date.now(),catsOn:t=!0,ownersOn:a=!0,who:o="*",includeArchived:r=!1}={}){let s=Array.isArray(i&&i.blocks)?i.blocks:[],n=Array.isArray(i&&i.pages)?i.pages:[],l=Array.isArray(i&&i.categories)?i.categories:[],c=ye(i),p=_=>!a||!o||o==="*"?!0:o==="__casa__"?!_.owner:(_.owner||"")===o,h=s.filter(p),u=h.filter(_=>!!_.archived).length,v=h.filter(_=>r||!_.archived),g=new Set(v.map(_=>_.id)),f=new Map;for(let _ of v)f.set(_.id,[]);for(let _ of n)g.has(_.block)&&f.get(_.block).push(_);let k=0,q=0,A=0,$=0,M=0,E=0,C=new Date(e),N=[],U=new Map;for(let _=5;_>=0;_--){let z=new Date(C.getFullYear(),C.getMonth()-_,1),R=`${z.getFullYear()}-${String(z.getMonth()+1).padStart(2,"0")}`,L={ym:R,label:zr[z.getMonth()],folhas:0};N.push(L),U.set(R,L)}let Y=ke.map(_=>({id:_.id,label:_.label,icon:_.icon,entradas:0,blocos:new Set})),y=new Map(Y.map(_=>[_.id,_])),T=[],P=[],H=[];for(let _ of v){let z=f.get(_.id)||[];k+=z.length;let R=0,L=0,W=0,F=Number(_.updated||_.created||0),I=!1;for(let O of _.periods||[]){let J=y.get(O);J&&(J.entradas+=1,J.blocos.add(_.id),I=!0)}for(let O of _.times||[]){let J=qe(O);if(J!=null){let j=Oe(J,c),X=y.get(j);X&&(X.entradas+=1,X.blocos.add(_.id)),I=!0}}for(let O of z){R+=Dr(O.text),L+=di(O.text,Or),W+=di(O.text,Pr);let J=Number(O.updated||O.created||0);J>F&&(F=J);let j=U.get(Fr(Number(O.created||O.updated||0)));j&&(j.folhas+=1);for(let X of O.times||[]){let K=qe(X);if(K!=null){let se=Oe(K,c),ae=y.get(se);ae&&(ae.entradas+=1,ae.blocos.add(_.id)),I=!0}}}if(q+=R,A+=L,$+=W,I&&(M+=1),Array.isArray(_.equipment)&&_.equipment.length&&(E+=1),T.push({id:_.id,nome:_.name,cor:_.color||"lilas",folhas:z.length,palavras:R,arquivado:!!_.archived}),L+W>0){let O=L+W;P.push({id:_.id,nome:_.name,cor:_.color||"lilas",feitos:L,abertos:W,total:O,pct:Math.round(L/O*100)})}if(!_.archived&&F>0){let O=Math.floor((e-F)/Rr);O>=30&&H.push({id:_.id,nome:_.name,cor:_.color||"lilas",dias:O,folhas:z.length})}}T.sort((_,z)=>z.folhas-_.folhas||z.palavras-_.palavras||_.nome.localeCompare(z.nome,"pt-BR")),P.sort((_,z)=>z.abertos-_.abertos||z.total-_.total||_.nome.localeCompare(z.nome,"pt-BR")),H.sort((_,z)=>z.dias-_.dias||_.nome.localeCompare(z.nome,"pt-BR"));let S=[];if(t){let _=new Map(l.map(R=>[R.id,{id:R.id,nome:R.name,cor:R.color||"lilas",blocos:0,folhas:0}])),z={id:"sem",nome:"Sem categoria",cor:"grafite",blocos:0,folhas:0};for(let R of v){let L=R.category&&_.has(R.category)?_.get(R.category):z;L.blocos+=1,L.folhas+=(f.get(R.id)||[]).length}for(let R of _.values())R.blocos>0&&S.push(R);z.blocos>0&&S.push(z),S.sort((R,L)=>L.folhas-R.folhas||L.blocos-R.blocos||R.nome.localeCompare(L.nome,"pt-BR"))}let w=[];if(a){let _=new Map,z=s.filter(R=>r||!R.archived);for(let R of z){let L=R.owner||"__casa__";_.has(L)||_.set(L,{id:L,nome:R.owner||"Todos (casa)",blocos:0,folhas:0});let W=_.get(L);W.blocos+=1,W.folhas+=n.filter(F=>F.block===R.id).length}for(let R of _.values())w.push(R);w.sort((R,L)=>L.folhas-R.folhas||L.blocos-R.blocos||R.nome.localeCompare(L.nome,"pt-BR"))}return{resumo:{blocos:v.length,ativos:v.filter(_=>!_.archived).length,arquivados:u,folhas:k,palavras:q,checkFeitos:A,checkAbertos:$,comHorario:M,comEquip:E},atividade:N,porCategoria:S,maioresBlocos:T.slice(0,8),checklists:P.slice(0,8),horarios:Y.map(_=>({id:_.id,label:_.label,icon:_.icon,entradas:_.entradas,blocos:_.blocos.size})),porPessoa:w,parados:H.slice(0,6)}}var me=i=>(i||"").normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase(),Ce=i=>((i||"").split(`
`).find(e=>e.trim())||"").trim();function Ha(i,e){let t=String(i||"").replace(/\s+$/,"");return t?`${t}
${e}`:String(e)}var hi=(i,e,t="")=>Ha(i,ci(e,t)),ui=/^([ \t]*)(☐|☑|\[ \]|\[[xX]\])[ \t]?/,St="\u2610",mi="\u2611";function nt(i){let e=ui.exec(String(i||""));return e?{indent:e[1],done:e[2]===mi||/x/i.test(e[2]),len:e[0].length}:null}var Va=i=>String(i||"").split(`
`).some(e=>ui.test(e));function fi(i,e){let t=String(i||"").split(`
`),a=t[e]!=null?nt(t[e]):null;return a?(t[e]=`${a.indent}${a.done?St:mi} ${t[e].slice(a.len)}`,t.join(`
`)):String(i||"")}function Ua(i,e,t){let a=new Set((i||[]).map(o=>o.color));return e.find(o=>!a.has(o))||t}var Ie=[{id:"vermelho",label:"Vermelho",fill:"#FF5A4F",ink:"#C42A1F"},{id:"coral",label:"Coral",fill:"#FF8A65",ink:"#C2410C"},{id:"laranja",label:"Laranja",fill:"#FFA23E",ink:"#B45309"},{id:"ouro",label:"Ouro",fill:"#F2C14E",ink:"#8A6100"},{id:"verde",label:"Verde",fill:"#8BD45F",ink:"#3F7A17"},{id:"menta",label:"Menta",fill:"#4ED3A6",ink:"#0E7A57"},{id:"turquesa",label:"Turquesa",fill:"#3CCBDA",ink:"#0B7285"},{id:"azul",label:"Azul",fill:"#62B5FF",ink:"#0B67A8"},{id:"indigo",label:"\xCDndigo",fill:"#8F9BFF",ink:"#3D4BC2"},{id:"lilas",label:"Lil\xE1s",fill:"#B99BFF",ink:"#6D3FD6"},{id:"rosa",label:"Rosa",fill:"#FF77A9",ink:"#BE185D"},{id:"grafite",label:"Grafite",fill:"#B5B9C2",ink:"#4E5560"}],re=i=>Ie.find(e=>e.id===i);function ia(i,e){let t=i.replace("#",""),a=parseInt(t.length===3?t.replace(/./g,o=>o+o):t,16);return`rgba(${a>>16&255}, ${a>>8&255}, ${a&255}, ${e})`}function Ne(i,e,t="c"){return`--${t}:${i.fill};--${t}i:${e?i.fill:i.ink};--${t}s:${ia(i.fill,e?.17:.15)};`}var Wa=i=>Array.from(i||"",e=>{let t=e.normalize("NFD")[0]||e;return t.toLowerCase().length===1?t.toLowerCase():e}).join(""),Q=(i,e,t)=>`${i} ${i===1?e:t}`,te=(i,e=38)=>i.length>e?i.slice(0,e-1).trimEnd()+"\u2026":i,Ir=["Domingo","Segunda","Ter\xE7a","Quarta","Quinta","Sexta","S\xE1bado"],Nr=["jan","fev","mar","abr","mai","jun","jul","ago","set","out","nov","dez"],gi=i=>String(i).padStart(2,"0");var oa=i=>`${gi(i.getHours())}:${gi(i.getMinutes())}`;function Ya(i,e=new Date){let t=new Date(i),a=Math.round((new Date(e.getFullYear(),e.getMonth(),e.getDate())-new Date(t.getFullYear(),t.getMonth(),t.getDate()))/864e5);if(a===0)return`hoje, ${oa(t)}`;if(a===1)return`ontem, ${oa(t)}`;let r=`${Ir[t.getDay()].slice(0,3).toLowerCase()}, ${t.getDate()} ${Nr[t.getMonth()]}`;return t.getFullYear()===e.getFullYear()?r:`${r} ${t.getFullYear()}`}var Ze=()=>Array.from(crypto.getRandomValues(new Uint8Array(6)),i=>i.toString(16).padStart(2,"0")).join("");async function Ja(i,e=1800){let t=a=>new Promise((o,r)=>{let s=new FileReader;s.onload=()=>o(String(s.result).split(",")[1]||""),s.onerror=()=>r(s.error),s.readAsDataURL(a)});try{let a=await createImageBitmap(i,{imageOrientation:"from-image"}),o=Math.min(1,e/Math.max(a.width,a.height)),r=document.createElement("canvas");r.width=Math.round(a.width*o),r.height=Math.round(a.height*o),r.getContext("2d").drawImage(a,0,0,r.width,r.height),a.close&&a.close();let s=await new Promise(n=>r.toBlob(n,"image/jpeg",.86));return{mime:"image/jpeg",data:await t(s),url:URL.createObjectURL(s)}}catch{return{mime:i.type||"image/jpeg",data:await t(i),url:URL.createObjectURL(i)}}}var bi=Je`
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
  .graf-grid {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 14px;
    align-items: start;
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
  .graf-kpi {
    padding: 12px 14px;
    border-radius: 14px;
    background: color-mix(in srgb, var(--rv-text) 4%, transparent);
    border: 1px solid var(--rv-line);
    display: grid;
    gap: 3px;
  }
  .graf-kpi b {
    font-family: var(--rv-display);
    font-size: 28px;
    line-height: 1.05;
    font-variant-numeric: tabular-nums;
  }
  .graf-kpi span {
    font-size: 13px;
    color: var(--rv-text-2);
  }
  .graf-kpi small {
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
`;function vi(i,e){let t=i._catsOn(),a=i._ownersOn(),o=i._grafWho||"*",r=!!i._grafArq,s=pi(i._data,{now:i._now||Date.now(),catsOn:t,ownersOn:a,who:o,includeArchived:r}),n=s.resumo,l=$=>(re($)||{}).fill||"var(--rv-accent-ink)",c=a?[...new Set((i._data&&i._data.blocks||[]).map($=>$.owner).filter(Boolean))].sort(($,M)=>$.localeCompare(M,"pt-BR")):[],p=a&&c.length>0||n.arquivados>0,h=Math.max(1,...s.atividade.map($=>$.folhas)),u=Math.max(1,...s.porCategoria.map($=>$.folhas||$.blocos)),v=Math.max(1,...s.maioresBlocos.map($=>$.folhas||1)),g=Math.max(1,...s.horarios.map($=>$.entradas)),f=Math.max(1,...s.porPessoa.map($=>$.folhas||$.blocos)),k=Math.max(1,...s.parados.map($=>$.dias)),q=n.checkFeitos+n.checkAbertos,A=$=>{i._openShelfCat?i._openShelfCat($):i._goTab("/blocos")};return d`
    <section class="page graf-page">
      ${i._renderHead("Gr\xE1ficos",null,!i._sideOn())}
      <div class="dobrar-linha"><button type="button" class="dobrar-tudo" data-cabecas=".panel > .mais-head" data-escopo=".graf-page" hidden></button></div>
      ${p?d`<div class="panel graf-filtros">
            ${a&&c.length?d`<div class="chips" role="group" aria-label="Filtrar por pessoa">
                  <button type="button" class="graf-chip ${o==="*"?"on":""}" @click=${()=>{i._grafWho="*",i.requestUpdate()}}>Todos</button>
                  <button type="button" class="graf-chip ${o==="__casa__"?"on":""}" @click=${()=>{i._grafWho="__casa__",i.requestUpdate()}}>Da casa</button>
                  ${c.map($=>d`<button type="button" class="graf-chip ${o===$?"on":""}" @click=${()=>{i._grafWho=$,i.requestUpdate()}}>${$}</button>`)}
                </div>`:b}
            ${n.arquivados>0?d`<label class="graf-arq-lbl"><span>Incluir arquivados (${n.arquivados})</span>${i._switch(r,"Incluir arquivados",$=>{i._grafArq=$.target.checked,i.requestUpdate()})}</label>`:b}
          </div>`:b}

      <div class="graf-grid">
        <div class="panel graf-full" id="mg-resumo">
          ${i._secHead("chart-column","Resumo",`${Q(n.blocos,"bloco","blocos")} \xB7 ${Q(n.folhas,"folha","folhas")}`)}
          <div class="graf-kpis">
            <div class="graf-kpi"><b>${n.blocos}</b><span>${n.blocos===1?"Bloco":"Blocos"}</span>${n.arquivados?d`<small>${Q(n.arquivados,"arquivado","arquivados")}</small>`:b}</div>
            <div class="graf-kpi"><b>${n.folhas}</b><span>${n.folhas===1?"Folha":"Folhas"}</span><small>${n.palavras.toLocaleString("pt-BR")} palavras</small></div>
            <div class="graf-kpi"><b>${q?`${Math.round(n.checkFeitos/q*100)}%`:"\u2014"}</b><span>Checklists</span><small>${q?`${n.checkFeitos} de ${q} marcados`:"Nenhuma caixa"}</small></div>
            <div class="graf-kpi"><b>${n.comHorario}</b><span>Com horário</span><small>${n.comEquip?`${Q(n.comEquip,"ligado a item","ligados a itens")}`:"Abrem sozinhos"}</small></div>
          </div>
        </div>

        <div class="panel" id="mg-ritmo">
          ${i._secHead("calendar-clock","Ritmo de escrita","Folhas criadas nos \xFAltimos 6 meses")}
          <div class="graf-cols" role="img" aria-label="Folhas criadas por mês nos últimos 6 meses">
            ${s.atividade.map($=>d`<div class="graf-col">
                <b>${$.folhas||""}</b>
                <div class="graf-col-track"><span class="graf-col-bar" style=${`height:${$.folhas?Math.max(8,Math.round($.folhas/h*100)):0}%`}></span></div>
                <span>${$.label}</span>
              </div>`)}
          </div>
        </div>

        ${t&&s.porCategoria.length?d`<div class="panel" id="mg-cats">
              ${i._secHead("tag","Por categoria","Folhas e blocos em cada categoria")}
              <div class="graf-bars">
                ${s.porCategoria.map($=>d`<button type="button" class="graf-bar-row" @click=${()=>A($.id)}>
                    <div class="graf-bar-top">
                      <span class="graf-bar-name"><i class="graf-dot" style=${`background:${l($.cor)}`}></i><span>${$.nome}</span></span>
                      <span class="graf-bar-val"><b>${$.folhas}</b> ${$.folhas===1?"folha":"folhas"} · ${Q($.blocos,"bloco","blocos")}</span>
                    </div>
                    <div class="graf-track"><span class="graf-fill" style=${`width:${Math.round(($.folhas||$.blocos)/u*100)}%;background:${l($.cor)}`}></span></div>
                  </button>`)}
              </div>
            </div>`:b}

        <div class="panel" id="mg-blocos">
          ${i._secHead("notebook-text","Maiores blocos","Por quantidade de folhas")}
          ${s.maioresBlocos.length?d`<div class="graf-bars">
                ${s.maioresBlocos.map($=>d`<button type="button" class="graf-bar-row" @click=${()=>i._go(`/bloco/${$.id}`)}>
                    <div class="graf-bar-top">
                      <span class="graf-bar-name"><i class="graf-dot" style=${`background:${l($.cor)}`}></i><span>${$.nome}</span></span>
                      <span class="graf-bar-val"><b>${$.folhas}</b> ${$.folhas===1?"folha":"folhas"}</span>
                    </div>
                    <div class="graf-track"><span class="graf-fill" style=${`width:${Math.round($.folhas/v*100)}%;background:${l($.cor)}`}></span></div>
                  </button>`)}
              </div>`:d`<p class="graf-empty">Nenhum bloco ainda.</p>`}
        </div>

        <div class="panel" id="mg-checks">
          ${i._secHead("list-checks","Checklists","Progresso das caixas de marcar por bloco")}
          ${s.checklists.length?d`<div class="graf-bars">
                ${s.checklists.map($=>d`<button type="button" class="graf-bar-row" @click=${()=>i._go(`/bloco/${$.id}`)}>
                    <div class="graf-bar-top">
                      <span class="graf-bar-name"><i class="graf-dot" style=${`background:${l($.cor)}`}></i><span>${$.nome}</span></span>
                      <span class="graf-bar-val"><b>${$.feitos}/${$.total}</b> · ${$.pct}%</span>
                    </div>
                    <div class="graf-track"><span class="graf-fill" style=${`width:${$.pct}%;background:${l($.cor)}`}></span></div>
                  </button>`)}
              </div>`:d`<p class="graf-empty">Nenhuma lista com caixas de marcar.</p>`}
        </div>

        <div class="panel" id="mg-horarios">
          ${i._secHead("clock","Abre sozinho por per\xEDodo","Blocos e folhas ligados a hor\xE1rios do dia")}
          ${s.horarios.some($=>$.entradas>0)?d`<div class="graf-bars">
                ${s.horarios.map($=>d`<div class="graf-bar-row">
                    <div class="graf-bar-top">
                      <span class="graf-bar-name"><span>${$.label}</span></span>
                      <span class="graf-bar-val"><b>${$.entradas}</b> ${$.entradas===1?"hor\xE1rio":"hor\xE1rios"} · ${Q($.blocos,"bloco","blocos")}</span>
                    </div>
                    <div class="graf-track"><span class="graf-fill" style=${`width:${$.entradas?Math.round($.entradas/g*100):0}%;background:var(--rv-accent-ink)`}></span></div>
                  </div>`)}
              </div>`:d`<p class="graf-empty">Nenhum bloco ou folha com horário automático.</p>`}
        </div>

        ${a&&s.porPessoa.length>1?d`<div class="panel" id="mg-pessoas">
              ${i._secHead("users","Por pessoa","Blocos da casa e de cada pessoa")}
              <div class="graf-bars">
                ${s.porPessoa.map($=>d`<div class="graf-bar-row">
                    <div class="graf-bar-top">
                      <span class="graf-bar-name"><span>${$.nome}</span></span>
                      <span class="graf-bar-val"><b>${$.folhas}</b> ${$.folhas===1?"folha":"folhas"} · ${Q($.blocos,"bloco","blocos")}</span>
                    </div>
                    <div class="graf-track"><span class="graf-fill" style=${`width:${Math.round(($.folhas||$.blocos)/f*100)}%;background:var(--rv-accent-ink)`}></span></div>
                  </div>`)}
              </div>
            </div>`:b}

        ${s.parados.length?d`<div class="panel" id="mg-parados">
              ${i._secHead("archive","Sem mexer h\xE1 mais tempo","Blocos ativos h\xE1 30 dias ou mais sem edi\xE7\xE3o")}
              <div class="graf-bars">
                ${s.parados.map($=>d`<button type="button" class="graf-bar-row" @click=${()=>i._go(`/bloco/${$.id}`)}>
                    <div class="graf-bar-top">
                      <span class="graf-bar-name"><i class="graf-dot" style=${`background:${l($.cor)}`}></i><span>${$.nome}</span></span>
                      <span class="graf-bar-val">há <b>${$.dias}</b> dias</span>
                    </div>
                    <div class="graf-track"><span class="graf-fill" style=${`width:${Math.round($.dias/k*100)}%;background:${l($.cor)}`}></span></div>
                  </button>`)}
              </div>
            </div>`:b}
      </div>
    </section>
  `}var le={"map-pin":'<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',car:'<path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/>',"door-open":'<path d="M11 20H2"/><path d="M11 4.562v16.157a1 1 0 0 0 1.242.97L19 20V5.562a2 2 0 0 0-1.515-1.94l-4-1A2 2 0 0 0 11 4.561z"/><path d="M11 4H8a2 2 0 0 0-2 2v14"/><path d="M14 12h.01"/><path d="M22 20h-3"/>',cpu:'<path d="M12 20v2"/><path d="M12 2v2"/><path d="M17 20v2"/><path d="M17 2v2"/><path d="M2 12h2"/><path d="M2 17h2"/><path d="M2 7h2"/><path d="M20 12h2"/><path d="M20 17h2"/><path d="M20 7h2"/><path d="M7 20v2"/><path d="M7 2v2"/><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="8" y="8" width="8" height="8" rx="1"/>',clapperboard:'<path d="M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3Z"/><path d="m6.2 5.3 3.1 3.9"/><path d="m12.4 3.4 3.1 4"/><path d="M3 11h18v8a2 2 0 01-2 2H5a2 2 0 01-2-2Z"/>',"layout-grid":'<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',"message-circle":'<path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"/>',send:'<path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"/><path d="m21.854 2.147-10.94 10.939"/>',mic:'<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" x2="12" y1="19" y2="22"/>',link:'<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',"clipboard-list":'<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M12 11h4"/><path d="M12 16h4"/><path d="M8 11h.01"/><path d="M8 16h.01"/>',tag:'<path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/>',activity:'<path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"/>',"toggle-right":'<circle cx="15" cy="12" r="3"/><rect width="20" height="14" x="2" y="5" rx="7"/>',smartphone:'<rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/>',contrast:'<circle cx="12" cy="12" r="10"/><path d="M12 18a6 6 0 0 0 0-12v12z"/>',blocks:'<path d="M10 22V7a1 1 0 0 0-1-1H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5a1 1 0 0 0-1-1H2" /><rect x="14" y="2" width="8" height="8" rx="1" />',download:'<path d="M12 15V3"/><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/>',database:'<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5V19A9 3 0 0 0 21 19V5"/><path d="M3 12A9 3 0 0 0 21 12"/>',archive:'<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"/><path d="M10 12h4"/>',users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><path d="M16 3.128a4 4 0 0 1 0 7.744"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><circle cx="9" cy="7" r="4"/>',"user-round":'<circle cx="12" cy="8" r="5"/><path d="M20 21a8 8 0 0 0-16 0"/>',"archive-restore":'<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h2"/><path d="M20 8v11a2 2 0 0 1-2 2h-2"/><path d="m9 15 3-3 3 3"/><path d="M12 12v9"/>',sheet:'<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><line x1="3" x2="21" y1="9" y2="9"/><line x1="3" x2="21" y1="15" y2="15"/><line x1="9" x2="9" y1="9" y2="21"/><line x1="15" x2="15" y1="9" y2="21"/>',braces:'<path d="M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5c0 1.1.9 2 2 2h1"/><path d="M16 21h1a2 2 0 0 0 2-2v-5c0-1.1.9-2 2-2a2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1"/>',upload:'<path d="M12 3v12"/><path d="m17 8-5-5-5 5"/><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>',menu:'<path d="M4 5h16"/><path d="M4 12h16"/><path d="M4 19h16"/>',"chevron-left":'<path d="m15 18-6-6 6-6"/>',"chevron-right":'<path d="m9 18 6-6-6-6"/>',"chevron-down":'<path d="m6 9 6 6 6-6"/>',plus:'<path d="M5 12h14"/><path d="M12 5v14"/>',search:'<path d="m21 21-4.34-4.34"/><circle cx="11" cy="11" r="8"/>',paperclip:'<path d="m16 6-8.414 8.586a2 2 0 0 0 2.829 2.829l8.414-8.586a4 4 0 1 0-5.657-5.657l-8.379 8.551a6 6 0 1 0 8.485 8.485l8.379-8.551"/>',"file-text":'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',"a-arrow-up":'<path d="M3.5 13h6"/><path d="m2 16 4.5-9 4.5 9"/><path d="M18 16V7"/><path d="m14 11 4-4 4 4"/>',maximize:'<path d="M8 3H5a2 2 0 0 0-2 2v3"/><path d="M21 8V5a2 2 0 0 0-2-2h-3"/><path d="M3 16v3a2 2 0 0 0 2 2h3"/><path d="M16 21h3a2 2 0 0 0 2-2v-3"/>',minimize:'<path d="M8 3v3a2 2 0 0 1-2 2H3"/><path d="M21 8h-3a2 2 0 0 1-2-2V3"/><path d="M3 16h3a2 2 0 0 1 2 2v3"/><path d="M16 21v-3a2 2 0 0 1 2-2h3"/>',bold:'<path d="M6 12h9a4 4 0 0 1 0 8H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h7a4 4 0 0 1 0 8"/>',x:'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',check:'<path d="M20 6 9 17l-5-5"/>',clock:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',moon:'<path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"/>',sunrise:'<path d="M12 2v8"/><path d="m4.93 10.93 1.41 1.41"/><path d="M2 18h2"/><path d="M20 18h2"/><path d="m19.07 10.93-1.41 1.41"/><path d="M22 22H2"/><path d="m8 6 4-4 4 4"/><path d="M16 18a4 4 0 0 0-8 0"/>',sunset:'<path d="M12 10V2"/><path d="m4.93 10.93 1.41 1.41"/><path d="M2 18h2"/><path d="M20 18h2"/><path d="m19.07 10.93-1.41 1.41"/><path d="M22 22H2"/><path d="m16 6-4 4-4-4"/><path d="M16 18a4 4 0 0 0-8 0"/>',notebook:'<path d="M2 6h4"/><path d="M2 10h4"/><path d="M2 14h4"/><path d="M2 18h4"/><rect width="16" height="20" x="4" y="2" rx="2"/><path d="M16 2v20"/>',"notebook-pen":'<path d="M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4"/><path d="M2 6h4"/><path d="M2 10h4"/><path d="M2 14h4"/><path d="M2 18h4"/><path d="M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z"/>',"notebook-text":'<path d="M2 6h4"/><path d="M2 10h4"/><path d="M2 14h4"/><path d="M2 18h4"/><rect width="16" height="20" x="4" y="2" rx="2"/><path d="M9.5 8h5"/><path d="M9.5 12H16"/><path d="M9.5 16H14"/>',"book-open":'<path d="M12 5v16"/><path d="M20.001 19A2 2 0 0022 17V5a2 2 0 00-1.999-2L16 3.002A5 5 0 0012 5a5 5 0 00-4-2H4a2 2 0 00-2 2v12a2 2 0 001.999 2H8a5 5 0 014 2 5 5 0 014-2z"/>',library:'<path d="m16 6 4 14"/><path d="M12 6v14"/><path d="M8 8v12"/><path d="M4 4v16"/>',pin:'<path d="M12 17v5"/><path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"/>',"pin-off":'<path d="M12 17v5"/><path d="M15 9.34V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H7.89"/><path d="m2 2 20 20"/><path d="M9 9v1.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h11"/>',"pen-line":'<path d="M13 21h8"/><path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/>',trash:'<path d="M10 11v6"/><path d="M14 11v6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',"chart-column":'<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',ellipsis:'<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',"sliders-horizontal":'<path d="M10 5H3"/><path d="M12 19H3"/><path d="M14 3v4"/><path d="M16 17v4"/><path d="M21 12h-9"/><path d="M21 19h-5"/><path d="M21 5h-7"/><path d="M8 10v4"/><path d="M8 12H3"/>',palette:'<path d="M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"/><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/>',"sun-moon":'<path d="M12 2v2"/><path d="M14.837 16.385a6 6 0 1 1-7.223-7.222c.624-.147.97.66.715 1.248a4 4 0 0 0 5.26 5.259c.589-.255 1.396.09 1.248.715"/><path d="M16 12a4 4 0 0 0-4-4"/><path d="m19 5-1.256 1.256"/><path d="M20 12h2"/>',type:'<path d="M12 4v16"/><path d="M4 7V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2"/><path d="M9 20h6"/>',"grid-3x3":'<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M3 15h18"/><path d="M9 3v18"/><path d="M15 3v18"/>',list:'<path d="M3 5h.01"/><path d="M3 12h.01"/><path d="M3 19h.01"/><path d="M8 5h13"/><path d="M8 12h13"/><path d="M8 19h13"/>',layers:'<path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"/><path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"/><path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"/>',copy:'<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',"share-2":'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" x2="15.42" y1="13.51" y2="17.49"/><line x1="15.41" x2="8.59" y1="6.51" y2="10.49"/>',eraser:'<path d="M21 21H8a2 2 0 0 1-1.42-.587l-3.994-3.999a2 2 0 0 1 0-2.828l10-10a2 2 0 0 1 2.829 0l5.999 6a2 2 0 0 1 0 2.828L12.834 21"/><path d="m5.082 11.09 8.828 8.828"/>',"circle-alert":'<circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/>',sparkles:'<path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"/><path d="M20 2v4"/><path d="M22 4h-4"/><circle cx="4" cy="20" r="2"/>',"clipboard-paste":'<path d="M11 14h10"/><path d="M16 4h2a2 2 0 0 1 2 2v1.344"/><path d="m17 18 4-4-4-4"/><path d="M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 1.793-1.113"/><rect x="8" y="2" width="8" height="4" rx="1"/>',images:'<path d="m22 11-1.296-1.296a2.4 2.4 0 0 0-3.408 0L11 16"/><path d="M4 8a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2"/><circle cx="13" cy="7" r="1" fill="currentColor"/><rect x="8" y="2" width="14" height="14" rx="2"/>',camera:'<path d="M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"/><circle cx="12" cy="13" r="3"/>',"scan-text":'<path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M7 8h8"/><path d="M7 12h10"/><path d="M7 16h6"/>',"message-square-text":'<path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"/><path d="M7 11h10"/><path d="M7 15h6"/><path d="M7 7h8"/>',"loader-circle":'<path d="M21 12a9 9 0 1 1-6.219-8.56"/>',zap:'<path d="M15.914 4a1.5 1.5 0 00-2.474-1.561l-9 9A1.5 1.5 0 005.5 14h4.002a.5.5 0 01.471.666L8.086 20a1.5 1.5 0 002.475 1.56l9-9A1.5 1.5 0 0018.5 10h-3.997a.5.5 0 01-.472-.667z"/>',"wifi-off":'<path d="M12 20h.01"/><path d="M8.5 16.429a5 5 0 0 1 7 0"/><path d="M5 12.859a10 10 0 0 1 5.17-2.69"/><path d="M19 12.859a10 10 0 0 0-2.007-1.523"/><path d="M2 8.82a15 15 0 0 1 4.177-2.643"/><path d="M22 8.82a15 15 0 0 0-11.288-3.764"/><path d="m2 2 20 20"/>',"calendar-clock":'<path d="M16 14v2.2l1.6 1"/><path d="M16 2v3"/><path d="M21 7.338V5a2 2 0 00-2-2H5a2 2 0 00-2 2v14a2 2 0 002 2h2.338"/><path d="M3 9h5.859"/><path d="M8 2v3"/><circle cx="16" cy="16" r="6"/>',"clock-3":'<circle cx="12" cy="12" r="10"/><path d="M12 6v6h4"/>',"arrow-right-left":'<path d="m16 3 4 4-4 4"/><path d="M20 7H4"/><path d="m8 21-4-4 4-4"/><path d="M4 17h16"/>',"rotate-ccw":'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',"list-plus":'<path d="M16 5H3"/><path d="M11 12H3"/><path d="M16 19H3"/><path d="M18 9v6"/><path d="M21 12h-6"/>',"external-link":'<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',house:'<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',heart:'<path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"/>',star:'<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/>',briefcase:'<path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><rect width="20" height="14" x="2" y="6" rx="2"/>',dumbbell:'<path d="M17.596 12.768a2 2 0 1 0 2.829-2.829l-1.768-1.767a2 2 0 0 0 2.828-2.829l-2.828-2.828a2 2 0 0 0-2.829 2.828l-1.767-1.768a2 2 0 1 0-2.829 2.829z"/><path d="m2.5 21.5 1.4-1.4"/><path d="m20.1 3.9 1.4-1.4"/><path d="M5.343 21.485a2 2 0 1 0 2.829-2.828l1.767 1.768a2 2 0 1 0 2.829-2.829l-6.364-6.364a2 2 0 1 0-2.829 2.829l1.768 1.767a2 2 0 0 0-2.828 2.829z"/><path d="m9.6 14.4 4.8-4.8"/>',lightbulb:'<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/>',"graduation-cap":'<path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/>',"book-open-text":'<path d="M12 5v16"/><path d="M16 13h2"/><path d="M16 9h2"/><path d="M20.001 19A2 2 0 0022 17V5a2 2 0 00-1.999-2L16 3.002A5 5 0 0012 5a5 5 0 00-4-2H4a2 2 0 00-2 2v12a2 2 0 001.999 2H8a5 5 0 014 2 5 5 0 014-2z"/><path d="M6 13h2"/><path d="M6 9h2"/>',coffee:'<path d="M10 2v2"/><path d="M14 2v2"/><path d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1"/><path d="M6 2v2"/>',bed:'<path d="M2 4v16"/><path d="M2 8h18a2 2 0 0 1 2 2v10"/><path d="M2 17h20"/><path d="M6 8v9"/>',utensils:'<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>',headphones:'<path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/>',plane:'<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/>',"flower-2":'<path d="M12 5a3 3 0 1 1 3 3m-3-3a3 3 0 1 0-3 3m3-3v1M9 8a3 3 0 1 0 3 3M9 8h1m5 0a3 3 0 1 1-3 3m3-3h-1m-2 3v-1"/><circle cx="12" cy="8" r="2"/><path d="M12 10v12"/><path d="M12 22c4.2 0 7-1.667 7-5-4.2 0-7 1.667-7 5Z"/><path d="M12 22c-4.2 0-7-1.667-7-5 4.2 0 7 1.667 7 5Z"/>',wallet:'<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>',baby:'<path d="M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5"/><path d="M15 12h.01"/><path d="M19.38 6.813A9 9 0 0 1 20.8 10.2a2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1"/><path d="M9 12h.01"/>',dog:'<path d="M11.25 16.25h1.5L12 17z"/><path d="M16 14v.5"/><path d="M4.42 11.247A13.152 13.152 0 0 0 4 14.556C4 18.728 7.582 21 12 21s8-2.272 8-6.444a11.702 11.702 0 0 0-.493-3.309"/><path d="M8 14v.5"/><path d="M8.5 8.5c-.384 1.05-1.083 2.028-2.344 2.5-1.931.722-3.576-.297-3.656-1-.113-.994 1.177-6.53 4-7 1.923-.321 3.651.845 3.651 2.235A7.497 7.497 0 0 1 14 5.277c0-1.39 1.844-2.598 3.767-2.277 2.823.47 4.113 6.006 4 7-.08.703-1.725 1.722-3.656 1-1.261-.472-1.855-1.45-2.239-2.5"/>',pencil:'<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/>',info:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',hourglass:'<path d="M5 22h14"/><path d="M5 2h14"/><path d="M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22"/><path d="M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2"/>',"calendar-days":'<path d="M8 2v3"/><path d="M16 2v3"/><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/><path d="M8 13h.01"/><path d="M12 13h.01"/><path d="M16 13h.01"/><path d="M8 17h.01"/><path d="M12 17h.01"/><path d="M16 17h.01"/>',"square-check":'<rect width="18" height="18" x="3" y="3" rx="2"/><path d="m9 12 2 2 4-4"/>',smile:'<circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" x2="9.01" y1="9" y2="9"/><line x1="15" x2="15.01" y1="9" y2="9"/>',"list-checks":'<path d="M13 5h8"/><path d="M13 12h8"/><path d="M13 19h8"/><path d="m3 17 2 2 4-4"/><path d="m3 7 2 2 4-4"/>',package:'<path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z"/><path d="M12 22V12"/><polyline points="3.29 7 12 12 20.71 7"/><path d="m7.5 4.27 9 5.15"/>',receipt:'<path d="M12 17V7"/><path d="M16 8h-6a2 2 0 0 0 0 4h4a2 2 0 0 1 0 4H8"/><path d="M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z"/>'};var Ka=(i,e="")=>d`<svg class="i ${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${_e(le[i]||le.star||"")}</svg>`,Lr=3e4,Br="Uma mem\xF3ria s\xF3, da casa, compartilhada por todos os apps: o que voc\xEA escreve aqui a IA lembra em toda conversa, em qualquer um deles.";function jr(i){let e=/^(\d{4})-(\d\d)-(\d\d)T(\d\d):(\d\d)/.exec(i&&i.em||"");return[e?`${e[3]}/${e[2]}/${e[1]} ${e[4]}:${e[5]}`:"",i&&i.app,i&&i.quem].filter(Boolean).join(" \xB7 ")}var xi=`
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
`,wi=i=>class extends i{_memoriaIaLoad(e=Date.now()){this._memIaAt&&e-this._memIaAt<Lr||(this._memIaAt=e,this._memIa===void 0&&(this._memIa=null),this._memoriaIaDo("get"))}async _memoriaIaDo(e,t={}){try{let a=await this._memoriaIaCall(e,t);this._memIa={lista:Array.isArray(a&&a.lista)?a.lista:[],max:a&&a.max||60}}catch(a){return e!=="get"&&this._showToast(a&&a.message||"N\xE3o consegui salvar"),!1}return this.requestUpdate(),!0}async _memoriaIaAdd(){let e=this.renderRoot&&this.renderRoot.querySelector("#mem-ia-texto");e&&await this._memoriaIaDo("add",{texto:e.value})&&(e.value="",this._showToast("A IA vai lembrar"))}async _memoriaIaDel(e){await this._memoriaIaDo("del",{frase:e})&&this._showToast("Apagado da mem\xF3ria")}_renderMemoriaIa(){this._memoriaIaLoad();let e=this._memIa&&this._memIa.lista||[],t=this._casa?e.filter(a=>this._casa("mem",a.texto,a.app||"",a.quem||"")):e;return d`<div class="panel mem-ia" id="memoria-ia">
        ${this._secHead("sparkles","Mem\xF3ria da IA",Br)}
        <div class="mem-campo">
          <label class="label" for="mem-ia-texto">${Ka("star","lbl-ic")}O que lembrar</label>
          <textarea id="mem-ia-texto" rows="1" maxlength="240" placeholder="O café é sempre o da marca azul" aria-label="O que lembrar"></textarea>
        </div>
        <div class="ai-actions"><button class="btn nova" id="mem-ia-salvar" @click=${()=>this._memoriaIaAdd()}>${Ka("plus")}Adicionar na memória</button></div>
        ${e.length>1&&this._buscaCampo?this._buscaCampo("mem","Procurar na mem\xF3ria",!t.length,"Nenhuma frase com isso."):b}
        ${t.length?d`<ul class="mem-lista">${t.map(a=>d`<li><span><b>${a.texto}</b><small>${jr(a)}</small></span><button class="mem-del" tabindex="-1" aria-label="Apagar" @click=${()=>this._memoriaIaDel(a.id)}>${Ka("trash")}</button></li>`)}</ul>`:b}
      </div>`}};var _i=(i,e="")=>d`<svg class="i ${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${_e(le[i]||le.star||"")}</svg>`,lt=i=>String(i??"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/\s+/g," ").trim(),yi=`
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
  ::highlight(busca-rapida) { background-color: color-mix(in srgb, var(--rv-accent) 26%, transparent); color: inherit; text-decoration: underline 2px var(--rv-accent); text-underline-offset: 2px; }
`;function At(i,e,t="busca-rapida"){if(typeof CSS>"u"||!CSS.highlights||typeof Highlight>"u"||typeof Range>"u")return 0;CSS.highlights.delete(t);let a=lt(e);if(!a||!i||typeof document>"u"||!document.createTreeWalker)return 0;let o=document.createTreeWalker(i,4),r=[];for(let s=o.nextNode();s;s=o.nextNode()){let n=s.parentElement;if(!n||n.closest("script, style, input, textarea, .busca-rapida, [data-busca-fora]"))continue;let l=s.nodeValue||"";if(!l.trim())continue;let c=[],p=[];for(let v=0;v<l.length;v++){let g=l[v].normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();for(let f=0;f<g.length;f++)c.push(g[f]),p.push(v)}let h=c.join(""),u=h.indexOf(a);for(;u!==-1;){let v=new Range;v.setStart(s,p[u]),v.setEnd(s,p[u+a.length-1]+1),r.push(v),u=h.indexOf(a,u+a.length)}}return r.length&&CSS.highlights.set(t,new Highlight(...r)),r.length}var ki=i=>class extends i{_buscando(e){return!!this._busca&&!!lt(this._busca[e])}_casa(e,...t){return this._buscando(e)?lt(t.join(" ")).includes(lt(this._busca[e])):!0}_buscaCampo(e,t,a=!1,o="Nada encontrado.",r=b){let s=this._busca&&this._busca[e]||"",n=d`<div class="busca-rapida">${_i("search")}<input id=${`busca-${e}`} type="search" autocomplete="off" enterkeyhint="search" placeholder="Procurar" aria-label=${t}
          .value=${s} @input=${l=>this._busca={...this._busca||{},[e]:l.target.value}}
          @keydown=${l=>{l.key==="Escape"&&s&&(l.stopPropagation(),this._buscaLimpar(e))}} />
        ${s?d`<button type="button" class="busca-x" aria-label="Limpar a busca" @click=${()=>this._buscaLimpar(e)}>${_i("x")}</button>`:b}</div>`;return d`${r===b?n:d`<div class="busca-linha">${n}${r}</div>`}
        ${a&&this._buscando(e)?d`<p class="busca-nada" role="status">${o}</p>`:b}`}_buscaLimpar(e){let t={...this._busca||{}};delete t[e],this._busca=t}_buscaSaiu(){this._busca&&Object.keys(this._busca).length&&(this._busca={}),At(null,"")}_realcarBusca(e,t){return At(e,this._buscando(t)?this._busca[t]:"")}_buscaCartoes(e,t){let a=[...e.querySelectorAll(".panel")].filter(s=>!s.parentElement.closest(".panel")),o=!1,r=this._buscando(t)?lt(this._busca[t]):"";for(let s of a)!r||lt(s.textContent).includes(r)?(s.removeAttribute("data-busca-fora"),o=!0):s.setAttribute("data-busca-fora","");return At(e,r),o}};var Xa=(i,e="")=>d`<svg class="i ${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${_e(le[i]||le.star||"")}</svg>`,Hr=/(Q|More|Adding|Busy|Open|Shut)$|^(busy|err|erro|step|rec|shut|aberto|loading)$/,Si=`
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
`,$i=(i,e)=>JSON.stringify(e.map(t=>i?i[t]:void 0)),Ai=i=>class extends i{_guardaAbriu(){let e=this._form;if(!this._sheet||!e||!this._guardaSalvar(this._sheet)){this._guarda=null;return}let t=Object.keys(e).filter(a=>!Hr.test(a));this._guarda={sheet:this._sheet,chaves:t,sinal:$i(e,t)},this._sair=!1}_mudou(){let e=this._guarda;return!!(e&&this._sheet===e.sheet&&this._form&&$i(this._form,e.chaves)!==e.sinal)}_fechar(){if(this._mudou()){this._sair=!0,this.requestUpdate();return}this._closeSheet()}_guardaPop(){return this._guardaPula?(this._guardaPula=!1,this.requestUpdate(),!0):this._mudou()?this._sair?(this._sair=!1,this._guarda=null,!1):(this._guardaPula=!0,this._sair=!0,history.forward(),setTimeout(()=>{this._guardaPula&&(this._guardaPula=!1,this.requestUpdate())},800),!0):!1}_sairDescartar(){this._sair=!1,this._guarda=null,this._closeSheet()}async _sairSalvar(){this._sair=!1;let e=this._guardaSalvar(this._sheet);this.requestUpdate(),e&&typeof this[e]=="function"&&await this[e]()}_renderSair(){return!this._sair||!this._mudou()?b:d`<div class="sair-fundo" @click=${e=>{e.target===e.currentTarget&&(this._sair=!1,this.requestUpdate())}}>
        <div class="sair-caixa" role="alertdialog" aria-modal="true" aria-labelledby="sair-t">
          <div class="sair-cab"><span class="ic">${Xa("circle-alert")}</span><h2 id="sair-t">Salvar as mudanças?</h2></div>
          <p>Você mudou e ainda não salvou.</p>
          <div class="sair-bts">
            <button class="sair-descartar" @click=${()=>this._sairDescartar()}>${Xa("x")}Descartar</button>
            <button class="sair-salvar" @click=${()=>this._sairSalvar()}>${Xa("check")}Salvar</button>
          </div>
        </div>
      </div>`}};var Vr=":scope > .flabel, :scope > .flabel-row > .flabel";var ra=i=>(i||"").replace(/\s+/g," ").trim(),Ur="small, .pick-sub, .sub, .imp-sub, .badge, .count",sa=i=>ra([...i.childNodes].filter(e=>e.nodeType===3||e.nodeType===1&&!e.matches(Ur)).map(e=>e.textContent).join(" "));function Wr(i){let e=n=>n.closest(".field")===i&&!n.closest(".flabel, .flabel-row"),t=[...i.querySelectorAll(".eq-sel .eq-tx > b")].filter(e).map(sa).filter(Boolean);if(t.length)return t.length===1?t[0]:i.getAttribute("data-varios")||"V\xE1rios equipamentos";let a=[...i.querySelectorAll("input[type='checkbox']")].filter(n=>e(n)&&n.checked).map(n=>n.getAttribute("aria-label")||sa(n.closest(".row, li, label")||n)),o=[...i.querySelectorAll(".on, .sel, [aria-pressed='true'], [aria-checked='true'], [aria-selected='true']")].filter(n=>e(n)&&n.matches("button, [role='radio'], [role='checkbox'], [role='option'], .pick, .pk, .chip, .swatch, .sw")).map(n=>sa(n)||n.getAttribute("title")||n.getAttribute("aria-label")||"").concat([...i.querySelectorAll(".time-chip")].filter(e).map(sa)).concat(a).filter(Boolean);if(o.length)return[...new Set(o)].join(", ");let r=[...i.querySelectorAll("textarea, input:not([type='checkbox']):not([type='radio']):not([type='file']):not([type='hidden']):not([type='range']), select")].filter(e).map(n=>n.tagName==="SELECT"?(n.selectedOptions[0]||{}).textContent:(n.value||"").split(`
`)[0]).map(ra).filter(Boolean);return r.length?r.join(" "):[...i.querySelectorAll(".pickf .pf-v")].filter(e).map(n=>ra(n.textContent)).filter(n=>n&&!/^--/.test(n)).join(" at\xE9 ")||i.getAttribute("data-vazio")||""}var Yr=/^(notas?|observaç|lista|cor\b|fotos?|descriç|data|hora|dose|frequência|zona|duraç|pessoa|repetiç|categoria|opç)/i;function Jr(i){let e=ra(i);return/^categoria/i.test(e)?"Sem categoria":/^quem\b/i.test(e)?"Ningu\xE9m":Yr.test(e)?"Nenhuma":"Nenhum"}function Za(i){if(!(!i||!i.querySelectorAll))for(let e of i.querySelectorAll(".sheet .field.dobravel")){let t=e.querySelector(Vr);if(!t)continue;let a=t.querySelector(".fl-val")?"":Wr(e)||Jr(t.textContent),o=a.length>48?a.slice(0,47)+"\u2026":a;o?t.getAttribute("data-val")!==o&&t.setAttribute("data-val",o):t.hasAttribute("data-val")&&t.removeAttribute("data-val")}}var Mi="./fonts/barlow-400.woff2";var Ci="./fonts/barlow-500.woff2";var Ei="./fonts/barlow-600.woff2";var Ti="./fonts/barlow-condensed-500.woff2";var qi="./fonts/barlow-condensed-600.woff2";var Pi="./fonts/barlow-condensed-700.woff2";var Oi="./fonts/caveat-var.woff2";var zi='system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',Ri=`"MM Barlow", ${zi}`,Di=`"MM Barlow Condensed", ${zi}`,Fi='"MM Caveat", "Segoe Print", "Bradley Hand", cursive';function Ii(){if(document.getElementById("memoria-fonts"))return;let i=(t,a,o)=>`@font-face{font-family:"${t}";src:url(${JSON.stringify(a)}) format("woff2");font-weight:${o};font-style:normal;font-display:swap}`,e=document.createElement("style");e.id="memoria-fonts",e.textContent=[i("MM Barlow",Mi,400),i("MM Barlow",Ci,500),i("MM Barlow",Ei,"600 900"),i("MM Barlow Condensed",Ti,500),i("MM Barlow Condensed",qi,600),i("MM Barlow Condensed",Pi,"700 900"),i("MM Caveat",Oi,"400 700")].join(`
`),document.head.appendChild(e)}var Ni=Je`
  :host {
    --rv-body: ${ge(Ri)};
    --rv-display: ${ge(Di)};
    --mm-hand: ${ge(Fi)};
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
`,Li=Je`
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
  .page > .panel, .g-panel { container-type: inline-size; container-name: card; }
  @container card (max-width: 340px) { .g-kpis { grid-template-columns: 1fr; } }
  @supports (container-type: scroll-state) {
    .tabs-wrap { container-type: scroll-state; container-name: sticky-bar; }
    @container sticky-bar scroll-state(stuck: top) {
      .more-tabs { box-shadow: 0 6px 18px color-mix(in srgb, #000 20%, transparent); }
    }
  }
  :is(input, textarea, select):user-invalid { border-color: var(--rv-danger, #e5484d); }
  :is(.field, label):has(:user-invalid) > :is(.flabel, .lbl, span:first-child) { color: var(--rv-danger, #e5484d); }
  [popover].pop-menu {
    margin: auto; padding: 6px; border-radius: 14px; border: 1px solid var(--rv-line);
    background: var(--rv-surface); color: var(--rv-text); box-shadow: 0 12px 32px rgba(0, 0, 0, .3);
    min-width: 190px; max-width: min(300px, calc(100vw - 24px));
    opacity: 1; translate: 0 0;
    transition: display 0.16s, overlay 0.16s, opacity 0.16s ease-out, translate 0.16s ease-out;
    transition-behavior: allow-discrete;
  }
  @starting-style { [popover].pop-menu:popover-open { opacity: 0; translate: 0 -6px; } }
  [popover].pop-menu:not(:popover-open) { opacity: 0; translate: 0 -6px; }
  @supports (position-area: block-end) {
    [popover].pop-menu {
      inset: auto; margin: 6px 0 0;
      position-area: block-end span-inline-end;
      position-try-fallbacks: flip-block, flip-inline, flip-block flip-inline;
    }
  }
  @media (prefers-reduced-motion: reduce) { [popover].pop-menu { transition: none; translate: none; } }
  .sr-only { position: absolute !important; width: 1px !important; height: 1px !important; margin: -1px !important; overflow: hidden !important; clip-path: inset(50%) !important; white-space: nowrap !important; border: 0 !important; }
  .skeleton[aria-busy="true"] {
    --skeleton-tone: color-mix(in oklab, var(--rv-surface) 86%, var(--rv-text));
    --skeleton-highlight: color-mix(in oklab, var(--rv-surface) 74%, var(--rv-text));
  }
  .skeleton[aria-busy="true"] .skel-bar, .skeleton[aria-busy="true"] .skel-kpi {
    border-radius: 10px;
    background: linear-gradient(90deg, var(--skeleton-tone) 25%, var(--skeleton-highlight) 50%, var(--skeleton-tone) 75%);
    background-size: 200% 100%;
    animation: skel-shimmer 1.4s ease-in-out infinite;
  }
  .skeleton[aria-busy="true"] .skel-bar { height: 14px; margin: 10px 0; }
  .skeleton[aria-busy="true"] .skel-kpi { height: 74px; }
  @keyframes skel-shimmer { from { background-position: 200% 0; } to { background-position: -200% 0; } }
  @media (prefers-reduced-motion: reduce) {
    .skeleton[aria-busy="true"] .skel-bar, .skeleton[aria-busy="true"] .skel-kpi { animation: none; background: var(--skeleton-tone); }
  }
  @media (forced-colors: active) {
    :focus-visible { outline: 2px solid Highlight !important; outline-offset: 2px; }
    .btn, .panel, .chip, .tab, [popover].pop-menu { border: 1px solid ButtonBorder; }
    .tab.on, .chip.on, .btn.pri { border: 2px solid Highlight; }
    .skeleton[aria-busy="true"] { --skeleton-tone: GrayText; --skeleton-highlight: GrayText; }
    .skeleton[aria-busy="true"] :is(.skel-bar, .skel-kpi) { forced-color-adjust: none; }
  }
  input[type="checkbox"][switch] { accent-color: var(--rv-accent); }
  input[type="checkbox"][switch]:focus-visible { outline: 3px solid var(--rv-accent); outline-offset: 3px; }
  .g-svg, .g-bars, .chart-svg { content-visibility: auto; contain-intrinsic-size: auto none auto 220px; }
  [data-offscreen="true"], [data-offscreen="true"] * { animation-play-state: paused !important; }
  .page > .panel, .g-panel { view-transition-scope: all; }
  .erro-campo { display: none; align-items: center; gap: 6px; margin-top: 5px; font-size: 13px; color: var(--rv-danger, #e5484d); }
  .erro-campo::before { content: "!"; display: inline-grid; place-items: center; width: 16px; height: 16px; border-radius: 50%; background: var(--rv-danger, #e5484d); color: #fff; font-weight: 700; font-size: 11px; flex: none; }
  :is(input, select, textarea):user-invalid ~ .erro-campo { display: flex; }
  @media (prefers-reduced-motion: no-preference) {
    @supports ((animation-timeline: view()) and (animation-range: entry)) {
      @keyframes panel-reveal { from { opacity: 0.45; } to { opacity: 1; } }
      .page > .panel, .g-panel {
        animation: panel-reveal auto linear both;
        animation-timeline: view();
        animation-range: entry 0% entry 20%;
      }
    }
  }
  /* Modern Web Guidance: modal scroll-lock, group transitions, contrast-color e scrollability hints */
  dialog:modal { overscroll-behavior: contain; }
  dialog::backdrop { overflow: hidden; overscroll-behavior: contain; }
  .vt-item { view-transition-class: vt-item; }
  @media (prefers-reduced-motion: no-preference) {
    ::view-transition { pointer-events: none; }
    ::view-transition-group(.vt-item) { animation-duration: 0.22s; animation-timing-function: cubic-bezier(0.2, 0.8, 0.2, 1); }
    @keyframes vt-enter { from { opacity: 0; transform: scale(0.96); } }
    @keyframes vt-exit { to { opacity: 0; transform: scale(0.96); } }
    ::view-transition-new(.vt-item):only-child { animation: vt-enter 0.2s ease both; }
    ::view-transition-old(.vt-item):only-child { animation: vt-exit 0.16s ease both; }
  }
  [data-auto-contrast] { --ac-bg: var(--c, var(--rv-accent, #1e8e3e)); background-color: var(--ac-bg); color: #fff; }
  @supports (color: color(from red xyz x y z)) and (opacity: sign(1)) {
    [data-auto-contrast] { --ac-l: calc(sign(0.179 - y)); color: color(from var(--ac-bg) xyz var(--ac-l) var(--ac-l) var(--ac-l)); }
  }
  @supports (color: contrast-color(red)) {
    [data-auto-contrast] { color: contrast-color(var(--ac-bg)); }
  }
  .scroll-fade-x { overflow-x: auto; scrollbar-width: none; mask-image: linear-gradient(to right, transparent, #000 var(--fade-start, 0px), #000 calc(100% - var(--fade-end, 0px)), transparent); }
  @supports (animation-timeline: scroll()) {
    @keyframes sf-x { 0% { --fade-start: 0px; --fade-end: 24px; } 10%, 90% { --fade-start: 24px; --fade-end: 24px; } 100% { --fade-start: 24px; --fade-end: 0px; } }
    .scroll-fade-x { animation: sf-x linear both; animation-timeline: scroll(self inline); }
  }
  .scroll-shadow-y { overflow-y: auto; position: relative; }
  @supports (container-type: scroll-state) {
    .scroll-shadow-y { container-type: scroll-state; }
    .scroll-shadow-y::before, .scroll-shadow-y::after { content: ""; display: block; position: sticky; left: 0; right: 0; height: 14px; pointer-events: none; z-index: 2; opacity: 0; transition: opacity 0.2s; }
    .scroll-shadow-y::before { top: 0; margin-bottom: -14px; background: linear-gradient(to bottom, rgba(0, 0, 0, 0.14), transparent); }
    .scroll-shadow-y::after { bottom: 0; margin-top: -14px; background: linear-gradient(to top, rgba(0, 0, 0, 0.14), transparent); }
    @container scroll-state(scrollable: top) { .scroll-shadow-y::before { opacity: 1; } }
    @container scroll-state(scrollable: bottom) { .scroll-shadow-y::after { opacity: 1; } }
  }
  
`;var Bi="https://github.com/diegozapella63",an=[["CronologIA","cronologia-ha","calendar-days","Agenda da fam\xEDlia, rem\xE9dios, rotinas e placar."],["ResolvIA","resolvia-ha","list-checks","Listas de tarefas com prazos, pontos e repeti\xE7\xE3o."],["GerencIA","gerencia-ha","wallet","Finan\xE7as da casa: caixa, cart\xF5es e investimentos."],["InventarIA","inventario-ha","package","Invent\xE1rio da casa: c\xF4modos, itens e valores."],["EconomIA","economia-ha","receipt","Lista de compras com o melhor pre\xE7o perto de casa."],["MemorIA","memoria-ha","book-open","Cadernos de anota\xE7\xE3o que abrem na hora certa."],["OdisseIA","odisseia","clapperboard","Filmes, s\xE9ries e jogos: o que ver, jogar e onde."],["CorrerIA","correria-ha","message-circle","Pergunte e pe\xE7a a qualquer app, no chat ou no WhatsApp."]],ct=i=>d`<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${_e(le[i]||le.info)}</svg>`,on=i=>d`<span class="ab-wm">${i.slice(0,-2)}<span>${i.slice(-2)}</span></span>`,ji=(i,e,t)=>d`<a class=${t} href=${i} target="_blank" rel="noopener">${e}</a>`;function Hi({app:i,version:e}){return d`<div class="about">
    <div class="about-hero">
      <span class="ab-mark" aria-hidden="true">${ct("zap")}</span>
      <h2 class="ab-name">Correr<span>IA</span> Code</h2>
      <p class="ab-what">desenvolvimento de softwares</p>
      <p class="ab-tag">Feito na correria, rodado pela IA.</p>
    </div>

    <div class="panel about-why">
      <div class="mais-head"><span class="mais-ic" aria-hidden="true">${ct("hourglass")}</span><h2>Por que CorrerIA?</h2></div>
      <p>Porque eu sou um programador sem tempo: vivo na correria. Então eu uso a IA para rodar tudo isso aqui. Ela escreve, testa e publica; eu dou as ideias e reclamo dos botões tortos.</p>
    </div>

    <div class="panel">
      <div class="mais-head"><span class="mais-ic" aria-hidden="true">${ct("layers")}</span><h2>Os apps</h2></div>
      <ul class="about-apps" aria-label="Os apps">
        ${an.map(([t,a,o,r])=>d`<li>
            ${ji(`${Bi}/${a}`,d`<span class="mais-ic" aria-hidden="true">${ct(o)}</span>
                <span class="mb"><b class="ab-app">${on(t)}${t===i?d`<em class="ab-here">Este app · v${e}</em>`:""}</b><span>${r}</span></span>
                ${ct("external-link")}`,`ab-row${t===i?" here":""}`)}
          </li>`)}
      </ul>
    </div>

    ${ji(Bi,d`${ct("external-link")}Meu GitHub`,"btn primary ab-github")}
  </div>`}var Vi=Je`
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
`;var Qa="M8 0h20a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8L0 13V7z",sn="M9.7 10a2.7 2.7 0 1 0-5.4 0a2.7 2.7 0 1 0 5.4 0z";function Ui(i,e=new Date){let t=i.filter(o=>o.id!=="grafite"),a=Math.floor(Date.UTC(e.getFullYear(),e.getMonth(),e.getDate())/864e5);return t[(a%t.length+t.length)%t.length]}function Wi({theme:i,onTheme:e,icon:t}){return d`<div class="seg themes" role="radiogroup" aria-label="Tema">
    ${[["auto","Sistema","smartphone"],["light","Claro","sun"],["dark","Escuro","moon"]].map(([a,o,r])=>d`<button type="button" class=${i===a?"on":""} role="radio" aria-checked=${i===a?"true":"false"} @click=${()=>e(a)}>${t(r)}<span>${o}</span></button>`)}
  </div>`}function Yi({palette:i,value:e,onPick:t}){return d`<div class="tag-swatches" role="radiogroup" aria-label="Cor do app">
    ${i.map(a=>d`<button type="button" class="tsw ${e===a.id?"on":""}" role="radio" aria-checked=${e===a.id?"true":"false"} style="--a:${a.fill}" @click=${()=>t(a.id)}>
        <svg viewBox="-5 -5 40 30" aria-hidden="true"><path class="sw-ring" d=${Qa}></path><path class="sw-gap" d=${Qa}></path><path class="sw-fill" d=${Qa+sn}></path><path class="sw-check" d="m14.6 10.3 3.2 3.2 6.5-6.9"></path></svg>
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
`;var rn="(min-width: 1000px)";function Ki(i,e=""){if(!i.touches||i.touches.length!==1||window.matchMedia&&window.matchMedia(rn).matches)return null;let t=i.touches[0];if(t.clientX<24||t.clientX>window.innerWidth-24)return null;let a=`input, textarea, select, [contenteditable], .grip, [data-noswipe]${e?`, ${e}`:""}`;for(let o of i.composedPath()){if(o===i.currentTarget)break;if(!(o instanceof Element))continue;if(o.matches(a))return null;let r=getComputedStyle(o);if((r.overflowX==="auto"||r.overflowX==="scroll")&&o.scrollWidth>o.clientWidth+2)return null}return{x:t.clientX,y:t.clientY,at:Date.now()}}function Xi(i,e){if(!e||!i.changedTouches||!i.changedTouches.length)return 0;let t=i.changedTouches[0],a=t.clientX-e.x,o=t.clientY-e.y;return Math.abs(a)<70||Math.abs(a)<Math.abs(o)*2||Date.now()-e.at>800?0:a<0?1:-1}async function Ga(i,e,t){for(let o=0;o<30&&i._view().name!==e;o++)await new Promise(r=>setTimeout(r,16));await i.updateComplete;let a=i.renderRoot.querySelector("main > .page, main > section");!a||!a.animate||window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches||a.animate([{opacity:0,transform:`translateX(${t>0?40:-40}px)`},{opacity:1,transform:"none"}],{duration:280,easing:"cubic-bezier(0.2, 0.8, 0.2, 1)"})}var ne={quick:!1,editing:null,menu:!1,fonte:""},na=()=>Object.assign(ne,{quick:!1,editing:null,menu:!1}),Gi=()=>!!(ne.quick||ne.editing||ne.menu),Zi=()=>typeof matchMedia=="function"&&matchMedia("(hover: none) and (pointer: coarse)").matches,Qe=6;function es(i){let e=Array.from(i&&i.clipboardData&&i.clipboardData.files||[]).filter(t=>/^image\//.test(t.type)||t.type==="application/pdf");return e.length?(i.preventDefault(),ne.fonte||(ne.fonte="arquivo"),e):null}async function la(i,e=[]){let t=e.slice(),a=r=>new Promise((s,n)=>{let l=new FileReader;l.onload=()=>s(String(l.result).split(",")[1]||""),l.onerror=()=>n(l.error),l.readAsDataURL(r)}),o=[];for(let r of Array.from(i||[])){let s=r.type==="application/pdf"||/\.pdf$/i.test(r.name||"");if(!s&&r.type&&!/^image\//.test(r.type)){o.push("Escolha uma foto ou um PDF.");continue}if(t.length>=Qe){o.push(`At\xE9 ${Qe} arquivos por mensagem.`);break}if(s){if(r.size>15*1024*1024){o.push("Arquivo grande demais (at\xE9 15 MB).");continue}t.push({nome:r.name||"arquivo.pdf",pdf:!0,mime:"application/pdf",data:await a(r),url:""});continue}try{let n=await createImageBitmap(r,{imageOrientation:"from-image"}),l=Math.min(1,1600/Math.max(n.width,n.height)),c=document.createElement("canvas");c.width=Math.max(1,Math.round(n.width*l)),c.height=Math.max(1,Math.round(n.height*l));let p=c.getContext("2d");p.fillStyle="#fff",p.fillRect(0,0,c.width,c.height),p.drawImage(n,0,0,c.width,c.height),n.close&&n.close();let h=await new Promise(u=>c.toBlob(u,"image/jpeg",.86));t.push({nome:r.name||`Foto ${t.length+1}.jpg`,pdf:!1,mime:"image/jpeg",data:await a(h),url:URL.createObjectURL(h)})}catch{o.push("N\xE3o deu para abrir esta foto. Use JPG ou PNG.")}}return{files:t,error:o[0]||""}}function nn(i,e=[]){try{let t=JSON.parse(localStorage.getItem(`${i}-perguntas`)||"null");if(Array.isArray(t))return t.filter(a=>typeof a=="string"&&a.trim())}catch{}return e}function Qi(i,e){try{e==null?localStorage.removeItem(`${i}-perguntas`):localStorage.setItem(`${i}-perguntas`,JSON.stringify(e))}catch{}}function ts(i){try{let e=JSON.parse(localStorage.getItem(`${i}-perguntas-fechadas`)||"[]");return new Set(Array.isArray(e)?e:[])}catch{return new Set}}function ln(i,e){let t=ts(i);t.has(e)?t.delete(e):t.add(e);try{localStorage.setItem(`${i}-perguntas-fechadas`,JSON.stringify([...t]))}catch{}}function as({lit:i,icon:e,app:t="",messages:a=[],draft:o="",busy:r=!1,error:s="",voice:n=null,examples:l=[],models:c=[],files:p=[],onDraft:h,onSend:u,onMic:v,onMicCancel:g,onAction:f,onAll:k,onClear:q,onClose:A,onAttach:$=null,onFileRemove:M=()=>{},onRedraw:E=()=>{}}){let{html:C,nothing:N}=i,U=()=>{let F=(o||"").trim();(F||p.length)&&!r&&u(F)},Y=t?nn(t,l):l,y=F=>(Object.assign(ne,F),E()),T=F=>{y({quick:!1}),u(F)},P=()=>{let F=ne.editing;if(F){let I=j=>{let X=(F.draft||"").trim(),K=j&&j.closest(".chat-ed-new")&&j.closest(".chat-ed-new").querySelector("input");K&&(K.value=""),X&&y({editing:{list:[...F.list,X],draft:""}})},O=ts(t),J=(j,X,K,se="")=>C`<button type="button" class="chat-ed-h chat-ed-dobra ${se}" data-dobra=${j} aria-expanded=${O.has(j)?"false":"true"} @click=${()=>(ln(t,j),y({}))}>${e(X)}<span>${K}</span><span class="chat-ed-seta">${e("chevron-down")}</span></button>`;return C`<div class="chat-ed">
        ${J("prontas","pencil",`Perguntas prontas (${F.list.length})`)}
        ${O.has("prontas")?N:C`${F.list.map((j,X)=>C`<div class="chat-ed-row">
            <textarea class="chat-ed-txt" rows=${Math.min(4,Math.max(1,Math.ceil(j.length/32)))} maxlength="120" data-size="off" enterkeyhint="done" aria-label=${`Mudar \u201C${j}\u201D`} .value=${j}
              @input=${K=>F.list[X]=K.target.value} @keydown=${K=>{K.key==="Enter"&&(K.preventDefault(),K.target.blur())}}></textarea>
            <button type="button" class="icon-btn" aria-label=${`Tirar \u201C${j}\u201D`} @click=${()=>y({editing:{...F,list:F.list.filter((K,se)=>se!==X)}})}>${e("x")}</button></div>`)}
        <div class="chat-ed-new">
          <input type="text" maxlength="120" .value=${F.draft||""} placeholder="Nova pergunta" aria-label="Nova pergunta" enterkeyhint="done"
            @input=${j=>F.draft=j.target.value} @keydown=${j=>{j.key==="Enter"&&(j.preventDefault(),I(j.target))}} />
          <button type="button" class="btn nova sm" @click=${j=>I(j.currentTarget)}>${e("plus")}Adicionar</button>
        </div>`}
        ${(j=>j.length?C`${J("mais","sparkles",`Mais perguntas (${j.length})`,"chat-ed-mais")}
          ${O.has("mais")?N:j.map(X=>C`<button type="button" class="chat-ed-row chat-ed-modelo" aria-label=${`P\xF4r \u201C${X}\u201D`} @click=${()=>y({editing:{...F,list:[...F.list,X]}})}><span>${X}</span><span class="chat-ed-mais-ic">${e("plus")}</span></button>`)}`:N)(c.filter((j,X)=>c.indexOf(j)===X&&!F.list.includes(j)))}
        <div class="chat-ed-acts">
          <button type="button" class="btn outline sm" @click=${()=>(Qi(t,null),y({editing:{list:l.slice(),draft:""}}))}>${e("rotate-ccw")}Padrão</button>
          <button type="button" class="btn primary sm" @click=${()=>{let j=F.list.map(X=>String(X||"").trim()).filter(Boolean).concat((F.draft||"").trim()?[(F.draft||"").trim()]:[]);Qi(t,j.join(`
`)===l.join(`
`)?null:j),y({editing:null})}}>${e("check")}Pronto</button>
        </div>
      </div>`}return C`<div class="chat-ex">${Y.map(I=>C`<button type="button" class="pick" @click=${()=>T(I)}>${e("sparkles")}<span>${I}</span></button>`)}</div>
      ${t?C`<button type="button" class="text-btn chat-ed-open" @click=${()=>y({editing:{list:Y.slice(),draft:""}})}>${e("pencil")}Editar perguntas</button>`:N}`},H=(F,I,O,J)=>C`<div class="chat-act ${O.state||"todo"}">
    <span class="chat-act-ic">${e(O.state==="done"?"check":O.state==="failed"?"circle-alert":O.icon||"sparkles")}</span>
    <span class="chat-act-tx">${O.label}${O.note?C`<small>${O.note}</small>`:N}</span>
    ${O.state==="done"?C`<span class="chat-act-ok">Feito</span>`:O.state==="doing"?C`<span class="chat-act-ok">…</span>`:C`<button type="button" class="btn primary sm" @click=${()=>f(I,J)}>${e(O.state==="failed"?"rotate-ccw":"check")}${O.state==="failed"?"Tentar de novo":"Fazer"}</button>`}
  </div>`,S=(F,I)=>{let O=(F.actions||[]).filter(j=>j.state!=="done"&&j.state!=="doing").length,J=F.role==="user"&&Array.isArray(F.anexos)?F.anexos:[];return C`<div class="chat-msg ${F.role==="user"?"me":"ia"}">
      ${F.text||J.length?C`<div class="chat-bubble">${J.map(j=>C`<span class="chat-arq">${e("paperclip")}${j}</span>`)}${F.text||""}</div>`:N}
      ${(F.actions||[]).length?C`<div class="chat-acts">
            ${F.actions.map((j,X)=>H(F,I,j,X))}
            ${O>1?C`<button type="button" class="btn outline sm chat-all" @click=${()=>k(I)}>${e("check")}Fazer todas (${O})</button>`:N}
          </div>`:N}
    </div>`},w=n&&n.on,_=!!$&&!w,z=_&&ne.menu,R=F=>(y({menu:!1,fonte:F}),$(F)),L=!!(n&&n.ready)&&(w||!(o||"").trim()&&!p.length),W=!!(n&&n.ready)&&!w&&p.length>0&&!(o||"").trim();return C`<div class="chat">
    <div class="chat-head">
      <span class="chat-title">${e("message-circle")}Conversa</span>
      ${a.length?C`<button type="button" class="text-btn chat-nova" aria-label="Nova conversa" @click=${()=>q()}>${e("plus")}<span>Nova conversa</span></button>`:N}
      <button type="button" class="icon-btn" tabindex="-1" aria-label="Fechar" @click=${()=>A()}>${e("x")}</button>
    </div>
    <div class="chat-log">
      ${a.length?a.map(S):Y.length||t?C`<div class="chat-empty">${P()}</div>`:N}
      ${r?C`<div class="chat-msg ia"><div class="chat-bubble typing"><i></i><i></i><i></i></div></div>`:N}
      ${s?C`<div class="chat-error">${e("circle-alert")}<span>${s}</span></div>`:N}
    </div>
    ${a.length&&(ne.quick||ne.editing)?C`<div class="chat-quick">${P()}</div>`:N}
    ${z?C`<div class="chat-menu" role="menu">
          <button type="button" class="chat-op" role="menuitem" @click=${()=>R("camera")}>${e("camera")}Tirar foto</button>
          <button type="button" class="chat-op" role="menuitem" @click=${()=>R("fotos")}>${e("images")}Escolher fotos</button>
          <button type="button" class="chat-op" role="menuitem" @click=${()=>R("arquivo")}>${e("file-text")}Escolher arquivo</button>
        </div>`:N}
    ${p.length?C`<div class="chat-files">${p.map((F,I)=>C`<div class="chat-file">${F.pdf?C`<span class="chat-pdf">${e("file-text")}</span>`:C`<img src=${F.url} alt="" width="36" height="36" decoding="async" />`}<span class="chat-file-n">${F.nome}</span><button type="button" class="icon-btn" aria-label=${`Tirar ${F.nome}`} @click=${()=>M(I)}>${e("x")}</button></div>`)}${_&&p.length<Qe?C`<button type="button" class="chat-mais" @click=${()=>$(ne.fonte||"fotos")}>${e("plus")}<span>Adicionar mais</span></button>`:N}</div>`:N}
    <form class="chat-input" @submit=${F=>(F.preventDefault(),U())}>
      ${_?C`<button type="button" class="icon-btn chat-clip ${z?"on":""}" aria-label="Anexar" title="Anexar" aria-expanded=${z?"true":"false"} ?disabled=${r} @click=${()=>y({menu:!ne.menu,quick:!1,editing:null})}>${e("paperclip")}<span class="cb-n">Anexar</span></button>`:N}
      ${w&&g?C`<button type="button" class="icon-btn chat-cancel" aria-label="Cancelar: não enviar o que falei" title="Cancelar" @click=${()=>g()}>${e("x")}<span class="cb-n">Cancelar</span></button>`:N}
      <textarea rows="1" data-size="off" .value=${o} placeholder=${w?"Ouvindo\u2026":"Pergunte o que quiser"} aria-label="Mensagem para a IA" ?disabled=${w}
        enterkeyhint=${Zi()?"enter":"send"}
        @input=${F=>h(F.target.value)}
        @keydown=${F=>{F.key==="Enter"&&!F.shiftKey&&!F.isComposing&&!Zi()&&(F.preventDefault(),U())}}></textarea>
      ${a.length&&(Y.length||t)&&!w&&!p.length?C`<button type="button" class="icon-btn chat-qbtn ${ne.quick||ne.editing?"on":""}" aria-label="Perguntas prontas" aria-expanded=${ne.quick||ne.editing?"true":"false"} title="Perguntas prontas" @click=${()=>y({quick:!(ne.quick||ne.editing),editing:null,menu:!1})}>${e("sparkles")}<span class="cb-n">Perguntas prontas</span></button>`:N}
      ${W?C`<button type="button" class="icon-btn chat-mic chat-falar2" aria-label="Falar: junto com os arquivos" title="Falar" ?disabled=${r||n.starting} @click=${()=>v()}>${e("mic")}<span class="cb-n">Falar</span></button>`:N}
      ${L?C`<button type="button" class="icon-btn chat-mic ${w?"on":""}" aria-label=${w?"Pronto: enviar o que falei":"Falar"} ?disabled=${r||n.starting} @click=${()=>v()}>${e(w?"check":"mic")}<span class="cb-n">${w?"Pronto":"Falar"}</span></button>`:C`<button type="submit" class="icon-btn chat-send" aria-label="Enviar" ?disabled=${r||w||!((o||"").trim()||p.length)}>${e("send")}<span class="cb-n">Enviar</span></button>`}
    </form>
  </div>`}var os=`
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
`;var is=["dom","seg","ter","qua","qui","sex","s\xE1b"],ss={mensagem:"Mensagens",fotos:"Fotos",sugestao:"Sugest\xF5es",conversa:"Conversa"},rs={erro:"erro",cota:"sem cota",formato:"resposta fora do formato"},Le=i=>String(i).padStart(2,"0"),eo=i=>`${i.getFullYear()}-${Le(i.getMonth()+1)}-${Le(i.getDate())}`,ca=i=>{let[e,t,a]=i.split("-").map(Number);return new Date(e,t-1,a)},cs=i=>String(Math.round(i*10)/10).replace(".",","),ns=i=>i>=1e3?`${cs(i/1e3)} mil`:String(Math.round(i||0)),ls=i=>`${i} ${i===1?"chamada":"chamadas"}`,cn=(i,e={})=>e[i]||(i||"").replace(/^ai_task\./,"").replace(/_/g," ")||"padr\xE3o do Home Assistant",dn=(i,e)=>{let t=new Date(i);if(!Number.isFinite(t.getTime()))return"";let a=`${Le(t.getHours())}:${Le(t.getMinutes())}`;return eo(t)===eo(e)?`hoje ${a}`:`${Le(t.getDate())}/${Le(t.getMonth()+1)} ${a}`},da=(i,e)=>d`<a href=${i} target="_blank" rel="noopener">${e}</a>`,pn=[[/google|gemini/,()=>d`Gemini: consumo e cota no ${da("https://aistudio.google.com/","Google AI Studio")}, em Dashboard › Usage; o saldo dos créditos, em Billing.`],[/openai|chatgpt|gpt/,()=>d`OpenAI: consumo e custo em ${da("https://platform.openai.com/usage","platform.openai.com/usage")}.`],[/anthropic|claude/,()=>d`Claude: consumo e custo no ${da("https://platform.claude.com/usage","Claude Console")}; o saldo dos créditos, em ${da("https://platform.claude.com/settings/billing","Billing")}.`]];function hn(i,e={}){let t=i.map(o=>`${o} ${e[o]||""}`).join(" ").toLowerCase(),a=pn.filter(([o])=>o.test(t));return a.length?a.map(([,o])=>d`<p class="uso-note">${o()}</p>`):d`<p class="uso-note">O consumo exato fica no painel do provedor da IA.</p>`}function ds({u:i,day:e,onDay:t,head:a,app:o,using:r="",names:s={}}){if(!i||!i.hoje)return d`<div class="panel uso-panel" id="uso-ia">${a}<p class="panel-lead">Carregando…</p></div>`;let n=new Date,l=eo(n),c=A=>A.cota?d`<span class="s alert">${A.cota} ${A.cota>1?"vezes":"vez"} sem cota</span>`:A.erros?d`<span class="s alert">${A.erros} com erro</span>`:d`<span class="s">≈ ${ns(A.tokens)} tokens</span>`,p=(A,$)=>d`<div class="uso-tile"><span class="k">${A}</span><span class="v">${$.chamadas||0}</span>${c($)}</div>`,h=i.dias||[],u=Math.max(1,...h.map(A=>A.chamadas||0)),v=h.find(A=>A.dia===e)||h.find(A=>A.dia===l)||{dia:l,chamadas:0,erros:0,cota:0},g=A=>A.dia===l?"hoje":is[ca(A.dia).getDay()],f=i.semana&&i.semana.tipos||{},k=[...Object.keys(i.mes&&i.mes.ias||{}),...Object.keys(i.semana&&i.semana.ias||{}),...[].concat(r)].filter(Boolean),q=i.ultimas||[];return d`<div class="panel uso-panel" id="uso-ia">
    ${a}
    <div class="uso-tiles">${p("Hoje",i.hoje)}${p("7 dias",i.semana)}${p("Este m\xEAs",i.mes)}</div>
    <div class="uso-chart" role="group" aria-label="Chamadas de IA nos últimos 7 dias">
      ${h.map(A=>{let $=A.chamadas?Math.max(4,Math.round(A.chamadas/u*100)):0;return d`<button type="button" class="uso-bar ${A.dia===l?"today":""}" aria-pressed=${A.dia===v.dia?"true":"false"} aria-label="${g(A)}: ${ls(A.chamadas)}" @click=${()=>t(A.dia)}><i style="height:${$}%"></i></button>`})}
    </div>
    <div class="uso-days" aria-hidden="true">${h.map(A=>d`<span>${g(A)}</span>`)}</div>
    <p class="uso-cap" aria-live="polite">${v.dia===l?"Hoje":`${is[ca(v.dia).getDay()]}, ${Le(ca(v.dia).getDate())}/${Le(ca(v.dia).getMonth()+1)}`}: <b>${ls(v.chamadas)}</b>${v.erros?`, ${v.erros} com erro`:""}${v.cota?`, ${v.cota} sem cota`:""}.</p>
    ${Object.keys(f).length?d`<ul class="uso-kinds">${Object.keys(f).sort((A,$)=>f[$]-f[A]).map(A=>d`<li>${ss[A]||A} <b>${f[A]}</b></li>`)}</ul>`:b}
    <details class="uso-last">
      <summary><svg class="uso-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" /><path d="M3 3v5h5" /><path d="M12 7v5l4 2" /></svg><span>Últimas chamadas${q.length?` (${q.length})`:""}</span><svg class="uso-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg></summary>
      <ul>
        ${q.length?q.map(A=>d`<li><b>${ss[A.tipo]||A.tipo}</b><span>${cn(A.ia,s)}</span>${rs[A.resultado]?d`<span class="r-err">${rs[A.resultado]}</span>`:b}
                <span class="t">${cs(A.segundos)} s · ≈ ${ns(A.tokens)} tokens${A.imagens?` \xB7 ${A.imagens} ${A.imagens>1?"imagens":"imagem"}`:""} · ${dn(A.quando,n)}</span></li>`):d`<li>Nenhuma chamada ainda.</li>`}
      </ul>
    </details>
    ${hn(k,s)}
  </div>`}var ps=`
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
`;var dt=class{constructor(e){this.onLevel=e,this.chunks=[],this.length=0,this.rate=16e3}async start(){let e=navigator.mediaDevices;if(!e||!e.getUserMedia)throw Object.assign(new Error("no_api"),{name:"NoApi"});this.stream=await e.getUserMedia({audio:{channelCount:1,echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}});let t=window.AudioContext||window.webkitAudioContext;try{this.ctx=new t({sampleRate:16e3})}catch{this.ctx=new t}this.ctx.state==="suspended"&&await this.ctx.resume().catch(()=>{}),this.rate=this.ctx.sampleRate,this.src=this.ctx.createMediaStreamSource(this.stream),this.node=this.ctx.createScriptProcessor(4096,1,1),this.node.onaudioprocess=a=>{let o=a.inputBuffer.getChannelData(0);this.chunks.push(new Float32Array(o)),this.length+=o.length;let r=0;for(let s=0;s<o.length;s+=4)r+=o[s]*o[s];this.onLevel&&this.onLevel(Math.min(1,Math.sqrt(r/(o.length/4))*5))},this.src.connect(this.node),this.node.connect(this.ctx.destination)}seconds(){return this.length/this.rate}stop(){this._close();let e=new Float32Array(this.length),t=0;for(let s of this.chunks)e.set(s,t),t+=s.length;this.chunks=[];let a=this.rate/16e3,o=Math.floor(e.length/a),r=new Int16Array(o);for(let s=0;s<o;s++){let n=Math.floor(s*a),l=Math.max(n+1,Math.min(e.length,Math.floor((s+1)*a))),c=0;for(let h=n;h<l;h++)c+=e[h];let p=Math.max(-1,Math.min(1,c/(l-n)));r[s]=p<0?p*32768:p*32767}return r}cancel(){this._close(),this.chunks=[],this.length=0}_close(){try{this.node&&(this.node.onaudioprocess=null),this.src&&this.src.disconnect(),this.node&&this.node.disconnect()}catch{}if(this.stream)for(let e of this.stream.getTracks())e.stop();this.ctx&&this.ctx.state!=="closed"&&this.ctx.close().catch(()=>{}),this.stream=null,this.node=null,this.src=null}};function pa(i){let e=i&&i.name||"";return e==="NotAllowedError"||e==="SecurityError"?"O microfone est\xE1 bloqueado. Permita o microfone para o Home Assistant (no navegador, no cadeado ao lado do endere\xE7o; no app do celular, nas permiss\xF5es do app Home Assistant) e tente de novo.":e==="NotFoundError"||e==="OverconstrainedError"?"N\xE3o achei um microfone neste aparelho.":e==="NotReadableError"?"O microfone est\xE1 sendo usado por outro app. Feche o outro e tente de novo.":e==="NoApi"?window.isSecureContext===!1?"Aqui, o microfone s\xF3 funciona num endere\xE7o seguro (https), como o do Home Assistant Cloud ou o seu endere\xE7o externo. Neste endere\xE7o (http), o celular e o navegador n\xE3o deixam usar o microfone, nem no app do Home Assistant.":"Este navegador n\xE3o deixa usar o microfone aqui.":`N\xE3o consegui abrir o microfone (${i&&i.message||e||"erro"}).`}var hs=(i,e="")=>d`<svg class="i ${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${_e(le[i]||le.notebook)}</svg>`,us="memoria-conversa",ms=i=>String(i).padStart(2,"0"),un=i=>{let e=new Date(i);return`${e.getFullYear()}-${ms(e.getMonth()+1)}-${ms(e.getDate())}`},fs=i=>class extends i{_chatState(){if(!this._chat){let e=[];try{e=JSON.parse(sessionStorage.getItem(us)||"[]")}catch{}this._chat={messages:Array.isArray(e)?e:[],draft:"",busy:!1,error:"",rec:null,files:[]}}return this._chat}_setChat(e){if(this._chat={...this._chatState(),...e},"messages"in e)try{sessionStorage.setItem(us,JSON.stringify(this._chat.messages.slice(-30)))}catch{}this.requestUpdate()}_renderChatBtn(){return!this._aiOn()||!this.api||!this.api.chat?b:d`<button class="mic-top chat-top" aria-label="Conversar com a IA" title="Conversar com a IA" @click=${()=>this._openChat()}>${hs("message-circle")}<span class="top-lbl">Conversar</span></button>`}_openChat(){this._haptic("light"),na(),this._colar||(this._colar=e=>{let t=this._chatState();if(this._sheet!=="chat"||t.busy||t.rec)return;let a=es(e);a&&this._chatAddFiles(a)},document.addEventListener?.("paste",this._colar)),this._openSheet("chat",{}),this._chatScroll=!0,this.updateComplete.then(()=>{let e=this.renderRoot.querySelector(".chat-input textarea");e&&window.matchMedia&&window.matchMedia("(hover: hover) and (pointer: fine)").matches&&e.focus()})}_renderChatSheet(){let e=this._chatState(),t=this._voice||{};return as({lit:{html:d,nothing:b},icon:hs,app:"memoria",onRedraw:()=>this.requestUpdate(),messages:e.messages,draft:e.draft,busy:e.busy,error:e.error,voice:{ready:!!t.ready&&this._micOk(),on:e.rec==="on",starting:e.rec==="starting"},examples:this._chatExamples(),models:this._chatModels(),onDraft:a=>this._setChat({draft:a}),onSend:a=>this._chatSend(a),onMic:()=>this._chatMic(),onMicCancel:()=>this._chatMicCancel(),onAction:(a,o)=>this._chatDo(a,o),onAll:a=>this._chatDoAll(a),onClear:()=>this._setChat({messages:[],error:""}),onClose:()=>this._closeSheet(),files:e.files||[],onAttach:a=>this._chatAttach(a),onFileRemove:a=>this._setChat({files:(e.files||[]).filter((o,r)=>r!==a)})})}_chatAttach(e){if(e==="camera")return this._openCamera({chat:!0});let t=document.createElement("input");t.type="file",t.accept=e==="fotos"?"image/*":"image/*,application/pdf",t.multiple=!this._isHaAndroid(),t.style.display="none",t.addEventListener("change",()=>{let a=Array.from(t.files||[]);t.remove(),a.length&&this._chatAddFiles(a)}),document.body.appendChild(t),t.click()}async _chatAddFiles(e){let{files:t,error:a}=await la(e,this._chatState().files||[]);this._setChat({files:t,error:a}),this._chatScroll=!0}_chatAddShots(e){let t=this._chatState().files||[],a=[...t,...e.map((o,r)=>({nome:`Foto ${t.length+r+1}.jpg`,pdf:!1,mime:o.mime||"image/jpeg",data:o.data,url:o.url}))];this._setChat({files:a.slice(0,Qe),error:a.length>Qe?`At\xE9 ${Qe} arquivos por mensagem.`:""}),this._sheet!=="chat"&&this._openChat()}_micOk(){return!!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia)}_chatPool(){return["O que abre agora?","O que eu anotei esta semana?","Quais blocos s\xE3o meus?","Qual foi a \xFAltima coisa que eu anotei?","O que abre amanh\xE3 de manh\xE3?","Procura um telefone nas minhas anota\xE7\xF5es","O que eu anotei ontem?","Quais folhas t\xEAm hor\xE1rio hoje?","Quais blocos abrem \xE0 noite?","Lista os blocos por categoria","Quantas folhas tem cada bloco?","Quais blocos est\xE3o arquivados?","Escreve um resumo da semana","O que ficou sem marcar nas minhas listas?","Transforma a \xFAltima folha numa lista de tarefas","Junta as listas das minhas anota\xE7\xF5es numa s\xF3","Quais assuntos aparecem mais nas minhas anota\xE7\xF5es?","O que eu anotei este m\xEAs?","Quais anota\xE7\xF5es viram tarefas?","Cria uma folha com as ideias desta conversa","O que abre no fim de semana?","Quais blocos s\xE3o da casa toda?","Resume cada bloco em uma frase","Quais s\xE3o as anota\xE7\xF5es mais antigas?","Quais blocos est\xE3o parados h\xE1 mais tempo?","Organiza as anota\xE7\xF5es desta semana"]}_chatExamples(){let e=this._chatOpenBlock(),t=e?[`Resuma o bloco ${te(e.name,24)}`,"O que eu anotei de mais importante?"]:[];return[...new Set([...t,...this._chatPool()])].slice(0,6)}_chatModels(){let e=this._chatExamples();return this._chatPool().filter(t=>!e.includes(t)).slice(0,20)}_chatOpenBlock(){let e=this._view();return e.name==="block"?this._block(e.id):e.name==="now"&&this._pad?this._block(this._pad.block):null}_chatScreen(){let e=this._view(),t=()=>{if(!this._pad)return"";let a=this._pagesOf(this._pad.block),o=this._pad.page!=="new"?this._page(this._pad.page):null;return o?`, na folha ${a.indexOf(o)+1} de ${a.length}`:", numa folha nova"};if(e.name==="block"){let a=this._block(e.id);return a?`o bloco "${a.name}"${t()}`:"um bloco"}if(e.name==="now"){let a=this._pad&&this._block(this._pad.block);return a?`Agora, com o bloco "${a.name}" aberto${t()}`:"Agora (nenhum bloco)"}return e.name==="shelf"?"Blocos (a estante com todos os blocos e o Seu dia)":e.name==="search"?this._query?`Buscar, procurando "${this._query}"`:"Buscar":e.name==="more"?"Mais (o menu: Categorias, Relat\xF3rio de anota\xE7\xF5es, Configura\xE7\xF5es e Sobre)":e.name==="categorias"?"Mais \u203A Categorias (as categorias dos blocos)":e.name==="config"?"Mais \u203A Configura\xE7\xF5es (integra\xE7\xF5es, dados, apar\xEAncia e op\xE7\xF5es)":e.name==="sobre"?"Mais \u203A Sobre (CorrerIA Code, quem faz o app, os outros apps da fam\xEDlia e o GitHub)":"o MemorIA"}_chatContext(){let e=this._chatOpenBlock(),t=ye(this._data),a=new Date(this._now),o=a.getHours()*60+a.getMinutes(),r=ke.find(c=>c.id===Oe(o,t)),{cur:s}=this._slot(),n=s&&s.entries[0]?this._block(s.entries[0].block):null,l=this._allBlocks().slice();return l.sort((c,p)=>+(p===e)-+(c===e)||+!!c.archived-+!!p.archived),{tela:this._chatScreen(),eu:this._me?this._me():"",agora:`${r?r.label.toLowerCase():""}${n?`; o bloco do momento \xE9 "${n.name}"`:""}`,blocos:l.map(c=>{let p=this._pagesOf(c.id),h=this._cat(c.category);return{id:c.id,nome:c.name,categoria:h?h.name:"",dono:c.owner||"",abre:this._whenParts(c,!1).map(u=>u.icon==="clock"?`\xE0s ${u.label}`:`${u.label.toLowerCase()} (${u.time})`).join(", ").replace(/^(.)/,u=>u&&`abre ${u}`),aberto:c===e,arquivado:!!c.archived,total:p.length,folhas:p.slice(-(c===e?60:c.archived?10:30)).map(u=>({n:p.indexOf(u)+1,titulo:Ce(be(u.text)),texto:be(u.text,{domain:!0}),escrita:un(u.created),horarios:(u.times||[]).join(", ")}))}})}}async _chatSend(e){let t=this._chatState();if(t.busy)return;let a=t.files||[],o=a.length?{role:"user",text:e,anexos:a.map(s=>s.nome)}:{role:"user",text:e},r=[...t.messages,o];this._setChat({messages:r,draft:"",busy:!0,error:"",files:[]}),this._chatScroll=!0;try{let s=await this.api.chat(r.map(l=>({role:l.role,text:l.text||(l.actions||[]).map(c=>c.label).join("; "),...l.anexos?{anexos:l.anexos}:{}})),this._chatContext(),a.map(l=>({data:l.data,mime:l.mime,nome:l.nome})));for(let l of a)l.url&&URL.revokeObjectURL(l.url);let n=(s.actions||[]).map(l=>({...l,label:this._chatLabel(l),icon:l.tipo==="acrescentar"?"list-plus":"notebook-pen",state:"todo"}));this._setChat({messages:[...this._chatState().messages,{role:"ia",text:s.reply||"",actions:n}],busy:!1})}catch(s){this._setChat({busy:!1,error:s.message||"A IA n\xE3o respondeu. Tente de novo.",...a.length?{files:a,messages:this._chatState().messages.filter(n=>n!==o)}:{}})}this._chatScroll=!0}_chatLabel(e){let t=te(Ce(be(e.texto))||"",50);return e.tipo==="acrescentar"?`Acrescentar "${t}" na folha ${e.folha} de ${te(e.nome,24)}`:`Criar folha "${t}" em ${te(e.nome,24)}`}_setAction(e,t,a){let o=this._chatState().messages.map((r,s)=>s===e?{...r,actions:r.actions.map((n,l)=>l===t?{...n,...a}:n)}:r);this._setChat({messages:o})}async _chatDo(e,t){let a=((this._chatState().messages[e]||{}).actions||[])[t];if(!a||a.state==="done"||a.state==="doing")return;this._setAction(e,t,{state:"doing",note:""});let o=this._block(a.bloco),r=!1,s="";if(!o)s="Esse bloco n\xE3o existe mais.";else if(a.tipo==="criar"){let n=Date.now(),l={id:Ze(),block:o.id,text:a.texto,times:[],created:n,updated:n};this._putPage(l),this._queueSave(l.id,0),r=!0}else{let n=this._pagesOf(o.id)[a.folha-1];!n||me(Ce(be(n.text)))!==me(a.titulo)?s="Essa folha mudou. Pe\xE7a de novo.":(this._putPage({...n,text:Ha(n.text,a.texto)}),this._queueSave(n.id,0),r=!0)}this._setAction(e,t,{state:r?"done":"failed",note:r?"":s||"N\xE3o deu certo."}),r&&this._haptic("success")}async _chatDoAll(e){let t=(this._chatState().messages[e]||{}).actions||[];for(let a=0;a<t.length;a++)t[a].state!=="done"&&await this._chatDo(e,a)}async _chatMic(){let e=this._chatState();if(e.rec==="on"){let a=this._chatRec;if(this._chatRec=null,clearTimeout(this._chatRecTimer),!a)return this._setChat({rec:null});let o=a.stop();if(this._setChat({rec:null}),o.length<16e3*.4)return this._setChat({error:"N\xE3o ouvi nada. Toque no microfone e fale."});this._setChat({busy:!0,error:""});try{let r=await this.api.voiceText(o);this._setChat({busy:!1}),r&&r.text&&this._chatSend(r.text)}catch(r){this._setChat({busy:!1,error:r.message||"N\xE3o consegui transcrever."})}return}if(e.rec)return;let t=new dt(()=>{});this._chatRec=t,this._setChat({rec:"starting",error:""});try{await t.start()}catch(a){return t.cancel(),this._chatRec=null,this._setChat({rec:null,error:pa(a)})}if(this._chatRec!==t)return t.cancel();this._setChat({rec:"on"}),this._chatRecTimer=setTimeout(()=>this._chatState().rec==="on"&&this._chatMic(),120*1e3)}_chatMicCancel(){clearTimeout(this._chatRecTimer),this._chatRec&&this._chatRec.cancel(),this._chatRec=null,this._setChat({rec:null,error:""})}_chatStop(){clearTimeout(this._chatRecTimer),this._chatRec&&this._chatRec.cancel(),this._chatRec=null,this._chat&&this._chat.rec&&(this._chat={...this._chat,rec:null})}_chatAfterRender(){if(!this._chatScroll||this._sheet!=="chat")return;this._chatScroll=!1;let e=this.renderRoot.querySelector(".chat-log");e&&(e.scrollTop=e.scrollHeight)}};var gs=()=>d`<svg class="app-ic" viewBox="0 0 32 32" aria-hidden="true">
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
</svg>`;var mn=/[̀-ͯ]/g,bs=i=>i.normalize("NFD").replace(mn,"").toLowerCase()||i.toLowerCase(),ha=i=>[...String(i||"")].map(bs).join("");function fn(i,{room:e=null,query:t=""}={}){let a=ha(t).split(/\s+/).filter(Boolean),o=l=>ha(`${l.nome} ${l.zona||""} ${l.roomName||""}`),r=l=>a.every(c=>o(l).includes(c)),s=l=>{if(!a.length)return 0;let c=ha(l.nome);return c.startsWith(a[0])?0:c.includes(a[0])?1:2},n=i.filter(r).sort((l,c)=>s(l)-s(c)||l.nome.localeCompare(c.nome,"pt-BR"));return e?{inRoom:n.filter(l=>l.roomId===e),others:a.length?n.filter(l=>l.roomId!==e):[]}:{inRoom:[],others:a.length?n:[]}}function gn(i,e,t){let a=ha(t).split(/\s+/).filter(Boolean)[0];if(!a)return e;let o=[...e],r=o.map(bs),s=-1,n=-1;for(let l=0;l<o.length&&s<0;l++){let c="";for(let p=l;p<o.length;p++){if(c+=r[p],c===a){s=l,n=p+1;break}if(!a.startsWith(c))break}}return s<0?e:i`${o.slice(0,s).join("")}<mark>${o.slice(s,n).join("")}</mark>${o.slice(n).join("")}`}function vs({lit:i,icon:e,items:t,room:a=null,roomName:o="",value:r=null,query:s="",more:n=!1,onQuery:l,onPick:c,onMore:p,onRemove:h,onAdd:u,adding:v=!1,autofocus:g=!1,bens:f=!1}){let{html:k,nothing:q}=i,A=(E,C)=>k`<div class="eq-sel">
      <span class="eq-ic">${e("package")}</span>
      <span class="eq-tx"><b>${E.nome}</b><small>${[E.zona,E.roomName].filter(Boolean).join(" \xB7 ")||"Sem c\xF4modo"}</small></span>
      <button type="button" class="icon-btn mini" aria-label="Tirar ${E.nome}" @click=${C}>${e("x")}</button>
    </div>`;if(Array.isArray(r)){let E=r.map(U=>t.find(Y=>Y.id===U)).filter(Boolean),C=E.map(U=>A(U,()=>h(U.id)));if(E.length&&!v)return k`<div class="eq-pick">${C}<button type="button" class="eq-more eq-add" @click=${()=>u()}>${e("plus")}${f?"Outro bem":"Outro equipamento"}</button></div>`;let N=t.filter(U=>!r.includes(U.id));return k`<div class="eq-pick">${C}${M(N,E.length>0||g)}</div>`}let $=r?t.find(E=>E.id===r):null;if($)return A($,()=>c(null));return M(t,g);function M(E,C){let{inRoom:N,others:U}=fn(E,{room:a,query:s}),Y=n||!p?1/0:10,y=(w,_)=>k`<button type="button" class="eq-row" data-resultado @click=${()=>c(w.id)}>
    <span class="eq-ic">${e("package")}</span>
    <span class="eq-tx"><b>${gn(k,w.nome,s)}</b>${[w.zona,_?w.roomName:""].filter(Boolean).length?k`<small>${[w.zona,_?w.roomName:""].filter(Boolean).join(" \xB7 ")}</small>`:q}</span>
  </button>`,T=N.slice(0,Y),P=U.slice(0,Math.max(0,Y-T.length)),H=N.length+U.length-T.length-P.length,S=q;return!s&&!a?S=k`<p class="eq-hint">Escolha o cômodo ou busque entre ${E.length} ${E.length===1?"equipamento":"equipamentos"}.</p>`:!s&&a&&!N.length?S=k`<p class="eq-hint">${f?"Nenhum bem no InventarIA.":`Nenhum equipamento em ${o}. Busque nos outros c\xF4modos.`}</p>`:s&&!N.length&&!U.length&&(S=k`<p class="eq-hint">Nada com “${s}”.</p>`),k`<div class="eq-pick">
    <label class="eq-search">${e("search")}<input type="search" .value=${s} placeholder="Procurar" aria-label=${a?`Procurar em ${o}`:"Procurar equipamento"} ?autofocus=${C} @input=${w=>l(w.target.value)} /></label>
    <div class="eq-res" data-resultados>
    ${T.length?k`<div class="eq-list">${T.map(w=>y(w,!1))}</div>`:q}
    ${P.length?k`${a?k`<div class="eq-head">Em outros cômodos</div>`:q}<div class="eq-list">${P.map(w=>y(w,!0))}</div>`:q}
    </div>
    ${H>0?k`<button type="button" class="eq-more eq-ver" @click=${()=>p()}>${e("chevron-down")}Ver mais (${H})</button>`:q}
    ${S}
  </div>`}}var xs=`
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
`;function ws({rooms:i=[],items:e=[],sel:t=[],eqs:a=[],where:o=""}={}){let r=(i.find(c=>c.tipo==="bens")||{}).id||null,s=c=>(e.find(p=>p.id===c)||{}).roomId,n=r?o||(t.includes(r)||a.some(c=>s(c)===r)?"bens":t.length||a.length?"casa":"nenhum"):"casa",l=n==="bens";return{bensId:r,now:n,bens:l,rooms:n==="casa"?i.filter(c=>c.id!==r):[],items:n==="nenhum"?[]:r?e.filter(c=>c.roomId===r===l):e}}function _s(i,{bensId:e=null,items:t=[],eqs:a=[]}={}){let o=i==="nenhum"?[]:a.filter(r=>(t.find(s=>s.id===r)||{}).roomId===e==(i==="bens"));return{where:i,equips:o,eqQ:"",eqAdding:!1,rooms:i==="bens"&&e?[e]:[]}}function ys(i=""){let e=new URLSearchParams(i);return e.get("janela")!=="1"?null:{tipo:String(e.get("novo")||"").slice(0,40)}}function ks(i=window){let e=i.history,t=[null],a=0,o=s=>s==null?null:structuredClone(s),r=()=>setTimeout(()=>{let s=i.PopStateEvent||i.Event;i.dispatchEvent(new s("popstate",{state:t[a]}))},0);return Object.defineProperty(e,"state",{configurable:!0,get:()=>t[a]}),e.pushState=s=>{t.splice(a+1),t.push(o(s)),a=t.length-1},e.replaceState=s=>{t[a]=o(s)},e.go=(s=0)=>{let n=Math.max(0,Math.min(t.length-1,a+(Number(s)||0)));n!==a&&(a=n,r())},e.back=()=>e.go(-1),e.forward=()=>e.go(1),{tamanho:()=>t.length,onde:()=>a}}function oo(i,e=window){if(!e.parent||e.parent===e)return!1;try{return e.parent.postMessage(i,e.location.origin),!0}catch{return!1}}function $s(i,e=window){let t=a=>{e.parent===e||a.source!==e.parent||a.origin!==e.location.origin||a.data&&typeof a.data=="object"&&a.data.novo==="fechar"&&i()};return e.addEventListener("message",t),()=>e.removeEventListener("message",t)}var io=class{constructor(e,t){this.url=e,this.onStatus=t,this.nextId=1,this.pending=new Map,this.subs=new Set,this.byId=new Map,this.queue=[],this.open=!1,this.everOpened=!1,this.backoff=1e3,this.reconnectHandlers=[],this._connect()}_connect(){let e=new WebSocket(this.url);this.ws=e,e.onopen=()=>{this.open=!0,this.backoff=1e3;let t=this.everOpened;this.everOpened=!0;for(let a of this.subs)this._startSub(a);for(let a of this.queue.splice(0))e.send(a);if(this.onStatus&&this.onStatus(!0),t)for(let a of this.reconnectHandlers)a()},e.onmessage=t=>{let a;try{a=JSON.parse(t.data)}catch{return}if(a.type==="result"){let o=this.pending.get(a.id);if(!o)return;if(this.pending.delete(a.id),a.success)o.resolve(a.result);else{let r=new Error(a.error&&a.error.message||"Falhou");r.code=a.error&&a.error.code,a.error&&a.error.page&&(r.page=a.error.page),o.reject(r)}}else if(a.type==="event"){let o=this.byId.get(a.id);o&&o.cb(a.event)}},e.onclose=()=>{let t=this.open;this.open=!1,this.byId.clear();for(let[,a]of this.pending){let o=new Error("Sem conex\xE3o com o MemorIA");o.code="disconnected",a.reject(o)}this.pending.clear(),t&&this.onStatus&&this.onStatus(!1),setTimeout(()=>this._connect(),this.backoff),this.backoff=Math.min(this.backoff*2,15e3)}}onReconnect(e){this.reconnectHandlers.push(e)}_send(e){let t=JSON.stringify(e);this.open?this.ws.send(t):this.queue.push(t)}sendMessagePromise(e){let t=this.nextId++;return new Promise((a,o)=>{this.pending.set(t,{resolve:a,reject:o}),this._send({...e,id:t})})}subscribeMessage(e,t){let a={cb:e,msg:t,id:null,first:null};this.subs.add(a);let o=new Promise((r,s)=>{a.first={resolve:r,reject:s}});return this.open&&this._startSub(a),o.then(()=>async()=>{this.subs.delete(a),a.id!=null&&(this.byId.delete(a.id),this.open&&this.sendMessagePromise({type:"unsubscribe_events",subscription:a.id}).catch(()=>{}))})}_startSub(e){let t=this.nextId++;e.id=t,this.byId.set(t,e),this.pending.set(t,{resolve:()=>{e.first&&e.first.resolve(),e.first=null},reject:a=>{a.code!=="disconnected"&&(this.byId.delete(t),this.subs.delete(e),e.first&&e.first.reject(a),e.first=null)}}),this.ws.send(JSON.stringify({...e.msg,id:t}))}};function so(){try{if(window.parent===window)return null;let i=window.parent.document.querySelector("home-assistant");return i&&i.hass||null}catch{return null}}var Ss=window.matchMedia?window.matchMedia("(prefers-color-scheme: dark)"):null;function As(){let i=so();if(i&&i.themes&&typeof i.themes.darkMode=="boolean")return i.themes.darkMode;let e=document.documentElement.getAttribute("data-theme");return e==="dark"||e==="light"?e==="dark":!!(Ss&&Ss.matches)}function Ms(){return{topbar:!(window.parent!==window),haptic(e){try{let t=window.parent;t!==window&&t.dispatchEvent(new t.CustomEvent("haptic",{detail:e}))}catch{}},openInHA(e){try{let t=window.parent;if(t!==window&&t.document){t.history.pushState(null,"",e),t.dispatchEvent(new t.CustomEvent("location-changed",{detail:{replace:!1}}));return}}catch{}window.open(e,"_top")}}}var ua=class{constructor(){let e=new URL("ws",location.href);e.protocol=location.protocol==="https:"?"wss:":"ws:",this.statusHandlers=[],this.conn=new io(e.href,t=>this.statusHandlers.forEach(a=>a(t)))}onStatus(e){this.statusHandlers.push(e)}onReconnect(e){this.conn.onReconnect(e)}call(e,t={}){return this.conn.sendMessagePromise({type:e,...t})}memoriaIa(e,t={}){return this.call(`memoria/memoria_ia/${e}`,t)}bootstrap(){return this.call("memoria/bootstrap")}subscribe(e){return this.conn.subscribeMessage(e,{type:"memoria/subscribe"})}savePage(e){return this.call("memoria/page/save",{page:e})}deletePage(e){return this.call("memoria/page/delete",{page_id:e})}saveBlock(e){return this.call("memoria/block/save",{block:e})}saveMarks(e,t,a){return this.call("memoria/marks/save",{page_id:e,at:t,lines:a})}deleteBlock(e){return this.call("memoria/block/delete",{block_id:e})}rooms(e=!1){return this.call(e?"memoria/rooms/refresh":"memoria/rooms/get")}people(){return this.call("memoria/people")}saveCategory(e){return this.call("memoria/category/save",{category:e})}deleteCategory(e){return this.call("memoria/category/delete",{category_id:e})}aiStatus(){return this.call("memoria/ai/status")}usage(){return this.call("memoria/usage")}voiceStatus(e=!1){return this.call("memoria/voice/status",e?{fresh:!0}:{})}async voiceText(e){let t=await fetch(new URL("api/voice",location.href),{method:"POST",headers:{"content-type":"application/octet-stream"},body:e.buffer.slice(e.byteOffset,e.byteOffset+e.byteLength)}),a=await t.json().catch(()=>({}));if(!t.ok){let o=new Error(a.error||`Erro ${t.status}`);throw o.code=a.code,o}return a}async chat(e,t,a=[]){if(!a.length)return this.call("memoria/ai/chat",{messages:e,context:t});let o=await fetch(new URL("api/chat",location.href),{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({messages:e,context:t,files:a})}),r=await o.json().catch(()=>({}));if(!o.ok){let s=new Error(r.error||`Erro ${o.status}`);throw s.code=r.code,s}return r}reportUrl(e){return new URL(`relatorio?${e}`,location.href).href}saveSettings(e){return this.call("memoria/settings/save",e)}exportUrl(e){return new URL(`api/export/${e}`,location.href).href}async importFile(e){let t=await fetch(new URL("api/import",location.href),{method:"POST",headers:{"content-type":"application/octet-stream","x-file-name":encodeURIComponent(e.name||"")},body:e}),a=await t.json().catch(()=>({}));if(!t.ok)throw new Error(a.error||`Erro ${t.status}`);return a}versions(){return this.call("memoria/versions/list")}restoreVersion(e){return this.call("memoria/versions/restore",{name:e})}backups(){return this.call("memoria/backups/list")}createBackup(){return this.call("memoria/backups/create")}restoreBackup(e){return this.call("memoria/backups/restore",{name:e})}eraseAll(){return this.call("memoria/data/erase")}async extract(e){let t=await fetch(new URL("api/extract",location.href),{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(e)}),a=await t.json().catch(()=>({}));if(!t.ok){let o=new Error(a.error||`Erro ${t.status}`);throw o.code=a.code,o}return a}};var Cs="memoria.theme",bn=600,vn=600,Es=4,xn={pautado:"Pautado",quadriculado:"Quadriculado",pontilhado:"Pontilhado",liso:"Liso"},wn=Array.from({length:14},()=>d`<i></i>`),Mt=["categorias","graficos","relatorio","config","sobre"],_n=["/graficos","/relatorio"],Ct="memoria.blocos.categoria",Ts="memoria.buscar.agrupar",qs="memoria.buscar.agrupar.fechado",Ps="memoria.buscar.grupos",Os="memoria.blocos.vista",ma="memoria.blocos.pessoa",zs="memoria.blocos.agrupar",yn="memoria.blocos.agrupar-fechado",kn="memoria.blocos.ver-fechado",Et="memoria.blocos.grupos-fechados",Rs="memoria.buscar.pessoa",ro="memoria.relatorio",Ds="memoria.buscar.arquivados",$n="memoria.buscar.filtros",Sn="memoria.blocos.filtros",Fs="memoria.buscar.categoria",no="memoria.emojis",An=["\u2705","\u274C","\u2B50","\u2764\uFE0F","\u{1F44D}","\u{1F64F}","\u{1F60A}","\u{1F602}","\u{1F389}","\u{1F4A1}","\u{1F4CC}","\u26A0\uFE0F","\u2757","\u2753","\u{1F449}","\u{1F4C5}","\u23F0","\u{1F6D2}","\u{1F48A}","\u{1F34E}","\u2615","\u{1F3E0}","\u{1F697}","\u{1F4B0}"];function Mn(){let i=0;try{let e=window,t=e.visualViewport;for(t&&(i=e.innerHeight-(t.offsetTop+t.height));e.frameElement&&e.parent&&e.parent!==e;){let a=e.frameElement.getBoundingClientRect(),o=e.parent,r=o.visualViewport;i=Math.max(i,a.bottom-(r?r.offsetTop+r.height:o.innerHeight)),e=o}}catch{}return i>1?Math.round(i):0}var m=(i,e="")=>d`<svg class="i ${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${_e(le[i]||le.notebook)}</svg>`,Z={get(i,e){try{let t=localStorage.getItem(i);return t==null?e:JSON.parse(t)}catch{return e}},set(i,e){try{localStorage.setItem(i,JSON.stringify(e))}catch{}}},Is={Agora:"clock-3",Blocos:"library",Buscar:"search",Mais:"ellipsis",Categorias:"tag",Gr\u00E1ficos:"chart-column",Configura\u00E7\u00F5es:"sliders-horizontal",Sobre:"info",Relat\u00F3rio:"clipboard-list"},Cn=(i="")=>/^Novo|^Nova/.test(i)?"plus":/^Folha/.test(i)?"notebook-text":/^Alterar/.test(i)?"pencil":/^Ajustes/.test(i)?"sliders-horizontal":{"Adicionar link":"link",Categoria:"tag","Colar mensagem":"clipboard-paste",Falar:"mic","Lendo\u2026":"scan-text","Revisar folha":"list-checks","Vers\xF5es anteriores":"archive-restore",Backups:"archive"}[i]||"notebook",En=(i="")=>/^Apagar/.test(i)?"trash":/^Restaurar/.test(i)?"archive-restore":/^Importar/.test(i)?"upload":"circle-alert",Ns="memoria-fechadas",Ls="memoria-campos",Bs=i=>{let e=i&&i.querySelector(":scope > .flabel");return e&&i.dataset&&i.dataset.chave?i.dataset.chave:e?e.textContent.trim().replace(/\s*\(.*\)$/,""):""},js=i=>{if(!i)return"";let e=i.querySelector(":scope > .mais-head h2");return i.id||i.dataset&&i.dataset.card||(e?e.textContent.trim():"")},Hs=(i,e)=>i.created-e.created||(i.id<e.id?-1:1),Vs=i=>{let e=String(i||"").replace(/\D/g,"").slice(0,4);return e.length>2?`${e.slice(0,e.length-2)}:${e.slice(-2)}`:e},Tt=i=>String(i).padStart(2,"0"),Us=i=>`--c3:${Math.max(1,Math.min(3,i))};--c2:${Math.max(1,Math.min(2,i))}`,qt=i=>ke.find(e=>e.id===i),Tn=1100,qn=1200,Pn=1e3,On=()=>!!(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches),lo=class extends Ai(ki(wi(fs(Fe)))){static properties={janela:{attribute:!1},_busca:{state:!0},_sair:{state:!0},api:{attribute:!1},env:{attribute:!1},_data:{state:!0},_ready:{state:!0},_bootError:{state:!0},_online:{state:!0},_path:{state:!0},_sel:{state:!0},_sheet:{state:!0},_form:{state:!0},_falta:{state:!0},_toast:{state:!0},_query:{state:!0},_sideQ:{state:!0},_theme:{state:!0},_cam:{state:!0},_pad:{state:!0},_wide:{state:!0},_spreadWide:{state:!0},_sideWide:{state:!0},_full:{state:!0},_turn:{state:!0},_peek:{state:!0},_choice:{state:!0},_now:{state:!0},_dark:{state:!0},_editing:{state:!0},_correria:{state:!0}};static styles=[Ni,Li,Vi,bi,ge(Ji),ge(os),ge(ps),ge(xi),ge(yi),ge(Si),ge(xs)];constructor(){super(),this._busca={},this.api=null,this.env=null,this._data=null,this._correria={ultimo:null},this._ready=!1,this._bootError=null,this._online=!0,this._path=history.state&&history.state.rvPath||"",this._sheet=null,this._form=null,this._toast=null,this._query="",this._theme=Z.get(Cs,"auto"),this._cam=null,this._pad=null,this._turn=null,this._peek=null,this._choice=null,this._now=Date.now(),this._dark=!1,this._editing=null,this._user={name:""},this._people=[],this._archOpen=!1,this._ai={ready:!1,images:!1,entities:[]},this._aiAt=0,this._voice=null,this._backups=null,this._version="",this._saving=new Map,this._base=new Map,this._dropped=new Set,this._slotKey=null,this._lastTyped=0,this._cache={data:null,pages:new Map,schedule:[]},this._onPopState=this._onPopState.bind(this),this._onVisible=this._onVisible.bind(this),this._onResize=()=>(this._fitTitles(),this._fitPad(),this._measureSplit()),this._mql=window.matchMedia?window.matchMedia("(prefers-color-scheme: dark)"):null,this._wideMq=window.matchMedia?window.matchMedia(`(min-width: ${Tn}px)`):null,this._wide=!!(this._wideMq&&this._wideMq.matches),this._spreadMq=window.matchMedia?window.matchMedia(`(min-width: ${qn}px)`):null,this._sideMq=window.matchMedia?window.matchMedia(`(min-width: ${Pn}px)`):null,this._onWide=()=>{this._wide=!!(this._wideMq&&this._wideMq.matches),this._spreadWide=!!(this._spreadMq&&this._spreadMq.matches),this._sideWide=!!(this._sideMq&&this._sideMq.matches)},this._onWide(),this._onFullKey=e=>{if(!this._full||this._sheet||e.altKey||e.ctrlKey||e.metaKey)return;if(e.key==="Escape")return this._setFull(!1);if(e.key!=="ArrowRight"&&e.key!=="ArrowLeft"||!this._fullOn())return;let t=e.composedPath()[0];t&&/^(INPUT|SELECT)$/.test(t.tagName||"")||(e.preventDefault(),this._flip(e.key==="ArrowRight"?1:-1))},this._onFsChange=()=>{let e=this._fsDoc;e&&e.fullscreenElement?this._fsOn=!0:this._fsOn&&(this._fsOn=!1,this._full=!1,this._fullAgora())},this._onScheme=()=>this._syncDark()}connectedCallback(){super.connectedCallback(),Ii(),window.addEventListener("popstate",this._onPopState),document.addEventListener("visibilitychange",this._onVisible),window.addEventListener("resize",this._onResize),this._mql&&this._mql.addEventListener&&this._mql.addEventListener("change",this._onScheme),this._wideMq&&this._wideMq.addEventListener&&this._wideMq.addEventListener("change",this._onWide),this._spreadMq&&this._spreadMq.addEventListener&&this._spreadMq.addEventListener("change",this._onWide),this._sideMq&&this._sideMq.addEventListener&&this._sideMq.addEventListener("change",this._onWide),window.addEventListener("keydown",this._onFullKey),this._tickTimer=setInterval(()=>this._tick(),2e4),this._themeTimer=setInterval(()=>this._theme==="auto"&&this._syncDark(),1500),window.MutationObserver&&(this._hostTheme=new MutationObserver(()=>this._syncDark()),this._hostTheme.observe(document.documentElement,{attributes:!0,attributeFilter:["data-theme"]})),this._syncDark(),this.api&&!this._started&&this._start()}disconnectedCallback(){super.disconnectedCallback(),this._stopTeclas&&this._stopTeclas(),window.removeEventListener("popstate",this._onPopState),document.removeEventListener("visibilitychange",this._onVisible),window.removeEventListener("resize",this._onResize),this._mql&&this._mql.removeEventListener&&this._mql.removeEventListener("change",this._onScheme),this._wideMq&&this._wideMq.removeEventListener&&this._wideMq.removeEventListener("change",this._onWide),this._spreadMq&&this._spreadMq.removeEventListener&&this._spreadMq.removeEventListener("change",this._onWide),this._sideMq&&this._sideMq.removeEventListener&&this._sideMq.removeEventListener("change",this._onWide),window.removeEventListener("keydown",this._onFullKey),this._fsDoc&&this._fsDoc.removeEventListener("fullscreenchange",this._onFsChange),clearInterval(this._tickTimer),clearInterval(this._themeTimer),clearInterval(this._kbTimer),this._hostTheme&&this._hostTheme.disconnect(),clearTimeout(this._toastTimer),clearTimeout(this._turnTimer),clearTimeout(this._peopleRetry),this._stopStream(),this._stopVoice(),this._chatStop();for(let e of[...this._saving.keys()])this._flushSave(e)}willUpdate(e){e.has("api")&&this.api&&!this._started&&this.isConnected&&this._start(),this._data&&this._cache.data!==this._data&&this._reindex()}_markTabs(){let e=this.renderRoot&&this.renderRoot.querySelector(".tabs-wrap > .more-tabs");if(e&&(e.parentElement.classList.toggle("tem-esq",e.scrollLeft>2),e.parentElement.classList.toggle("tem-dir",e.scrollLeft+e.clientWidth<e.scrollWidth-2),window.ResizeObserver&&(!this._tabsRo||this._tabsRo.t!==e))){this._tabsRo&&this._tabsRo.ro.disconnect();let t=new ResizeObserver(()=>this._markTabs());t.observe(e),e.querySelectorAll("button").forEach(a=>t.observe(a)),this._tabsRo={t:e,ro:t}}}_closedCards(){if(!this._fechadas)try{this._fechadas=new Set(JSON.parse(localStorage.getItem(Ns)||"[]"))}catch{this._fechadas=new Set}return this._fechadas}_applyFolds(){let e=this.renderRoot;if(!e||!e.querySelectorAll)return;let t=this._closedCards();for(let a of e.querySelectorAll(".panel > .mais-head")){let o=a.parentElement,r=js(o);if(!r)continue;let s=t.has(r);o.classList.add("dobra"),o.classList.toggle("fechada",s),a.setAttribute("role","button"),a.setAttribute("tabindex","-1"),a.setAttribute("aria-expanded",s?"false":"true")}}_closedFields(){if(!this._camposFechados)try{this._camposFechados=new Set(JSON.parse(localStorage.getItem(Ls)||"[]"))}catch{this._camposFechados=new Set}return this._camposFechados}_applyFieldFolds(){let e=this.renderRoot;if(!e||!e.querySelectorAll)return;let t=this._closedFields();for(let a of e.querySelectorAll(".sheet .field")){let o=a.querySelector(":scope > .flabel");if(!o||!a.querySelector(":scope > .chip-row, :scope > .swatches, :scope > .papers, :scope > .time-list, :scope > .opt-rows, :scope > .eq-pick, :scope > .eq-sel, :scope > .seg.where"))continue;let r=Bs(a);if(!r)continue;let s=t.has(r);a.classList.add("dobravel"),a.classList.toggle("shut",s),o.setAttribute("role","button"),o.setAttribute("tabindex","-1"),o.setAttribute("aria-expanded",s?"false":"true")}Za(e)}_toggleField(e){let t=Bs(e.parentElement);if(!t)return;let a=this._closedFields();a.has(t)?a.delete(t):a.add(t);try{localStorage.setItem(Ls,JSON.stringify([...a]))}catch{}this._haptic("light"),this._applyFieldFolds()}_toggleFold(e){let t=js(e.parentElement);if(!t)return;let a=this._closedCards();a.has(t)?a.delete(t):a.add(t);try{localStorage.setItem(Ns,JSON.stringify([...a]))}catch{}this._haptic("light"),this._applyFolds()}firstUpdated(){this._stopTeclas&&this._stopTeclas(),this._stopTeclas=window.tecladoComputador({raiz:()=>this.renderRoot,janelas:".sheet, .sair-caixa",adicionar:".add-top, .tab.fab"}),window.dobrarTudo.observar(this.renderRoot,{janelas:[{janela:".sheet",cabeca:".sheet-head",cabecas:".field > .flabel[aria-expanded]"}]}),this.renderRoot.addEventListener("dobrartudo-todas",a=>{this._cfgTodas=!!a.detail.liga,this.requestUpdate(),a.detail.espera=this.updateComplete}),window.semCorte&&window.semCorte.observar(this.renderRoot,{botoes:".seg > button, .btn, .pick, .chip"}),window.abaNova.ligar(this.renderRoot),this.janela?(this.toggleAttribute("janela",!0),$s(()=>this._janelaFechar())):this._olharHaPath();let e=a=>{let o=a.target.closest&&a.target.closest(".panel.dobra > .mais-head");return o&&!a.target.closest("button, a, input, select, textarea, label")?o:null},t=a=>a.target.closest&&a.target.closest(".sheet .field.dobravel > .flabel")||null;this.renderRoot.addEventListener("click",a=>{let o=e(a);if(o)return this._toggleFold(o);let r=t(a);r&&(a.preventDefault(),this._toggleField(r))}),this.renderRoot.addEventListener("keydown",a=>{if(a.key!=="Enter"&&a.key!==" ")return;let o=e(a)||t(a);o&&(a.preventDefault(),o.classList.contains("flabel")?this._toggleField(o):this._toggleFold(o))})}updated(e){this.toggleAttribute("dark",this._dark);let t=this._janelaEst;t&&t.aberta&&!t.fim&&!this._sheet&&!this._cam&&this._janelaFim({novo:"fechou",tipo:t.tipo}),this._repLoad(),this._buscaConfig(),At(this.renderRoot,this._query||""),this._overSync(),this.toggleAttribute("full",this._fullOn());for(let a of this.renderRoot.querySelectorAll("textarea.ink.live"))this._syncMirror(a);if(this._fitPad(),this._measureSplit(),this._markTabs(),this._applyFolds(),this._applyFieldFolds(),requestAnimationFrame(()=>Za(this.renderRoot)),this._chatAfterRender(),e.has("_dark")&&(document.documentElement.style.colorScheme=this._dark?"dark":"light",document.body.style.background=this._dark?"var(--ha-bg-dark, #111111)":"var(--ha-bg-light, #fafafa)"),this._turn&&e.has("_turn")){let a=this.renderRoot.querySelector(".turn .face.front .ink");a&&(a.scrollTop=this._turn.snap.scroll||0)}if(this._fitTitles(),this._scrollChip){this._scrollChip=!1;let a=this.renderRoot.querySelector(".tchip.on, .tchip.peek");a&&a.scrollIntoView&&a.scrollIntoView({inline:"center",block:"nearest",behavior:"instant"})}}_fitTitles(){for(let e of this.renderRoot.querySelectorAll(".fit-title")){let t=`${e.textContent}|${e.clientWidth}`;if(e.dataset.fit===t)continue;e.style.fontSize="";let a=parseFloat(getComputedStyle(e).fontSize)||34;for(;e.scrollWidth>e.clientWidth+1&&a>12;)a-=2,e.style.fontSize=`${a}px`;e.dataset.fit=t}}_onVisible(){if(document.visibilityState==="visible")this._syncDark(),this._tick();else for(let[e,t]of this._saving)t.timer&&this._flushSave(e)}_syncDark(){let e;this._theme==="dark"?e=!0:this._theme==="light"?e=!1:e=As(),e!==this._dark&&(this._dark=e)}_setTheme(e){this._theme=e,Z.set(Cs,e),this._syncDark()}async _start(){this._started=!0,this.api.onStatus(e=>{this._online=e}),this.api.onReconnect(()=>this._boot(!0)),await this._boot(!1),this.api.subscribe(e=>this._onEvent(e)).catch(()=>{})}async _boot(e){try{let t=await this.api.bootstrap();this._version=t.version||"",this._atalho=t.atalho||null,this._user=t.user||{name:""},this._people=Array.isArray(t.people)?t.people:[],!this._people.length&&!this._peopleRetry&&(this._peopleRetry=setTimeout(()=>this._loadPeople(),5e3)),this._ai=t.ai||{ready:!1,images:!1,entities:[]},this._aiAt=Date.now(),this._correria=t.correria||{ultimo:null},this._rooms=t.rooms||null;let a=t.data,o=a.pages.filter(r=>!this._dropped.has(r.id));for(let r of o)this._isDirty(r.id)||this._base.set(r.id,r.updated);for(let[r,s]of this._saving){let n=this._page(r);if(!n||!(s.dirty||s.inflight))continue;let l=o.findIndex(c=>c.id===r);l>=0?o[l]={...o[l],text:n.text}:o.push(n)}if(this._data={...a,pages:o},this._ready=!0,this._bootError=null,this._aiOn()&&!this._voiceAsked&&(this._voiceAsked=!0,this._loadVoice()),(!this._pad||!this._block(this._pad.block))&&this._enterView(),this.janela)this._janelaAbrir();else if(this._novoDepois){let r=this._novoDepois;this._novoDepois=null,this._abrirNovo(r)}if(e)for(let[r,s]of this._saving)s.dirty&&this._flushSave(r);this._tick()}catch(t){this._ready||(this._bootError=t.message||String(t)),e||setTimeout(()=>this._boot(!1),3e3)}}_reindex(){let e=new Map;for(let a of this._data.pages)e.has(a.block)||e.set(a.block,[]),e.get(a.block).push(a);for(let a of e.values())a.sort(Hs);let t=this._agoraPerson();this._cache={data:this._data,person:t,pages:e,schedule:ei(this._data,{person:t})}}_allBlocks(){return(this._data&&this._data.blocks||[]).toSorted((e,t)=>e.order-t.order||e.created-t.created)}_blocks(){return this._allBlocks().filter(e=>!e.archived)}_me(){return this._user&&this._user.person||""}_mine(e){return Ia(e,this._agoraPerson())}_agoraPerson(){return this._ownersOn()&&!(this._full&&this._wide)?this._me():""}_catsOn(){return this._app("cats_off",!1)!==!0}_ownersOn(){return this._app("owners_off",!1)!==!0}_roomsOn(){return this._app("rooms_on",!1)===!0}_equipsOn(){return this._app("equips_on",!1)===!0}_invRooms(){return this._rooms&&this._rooms.comodos||[]}_invItems(){let e=this._rooms;if(this._itemsMemo&&this._itemsMemo.src===e)return this._itemsMemo.list;let t=this._invRooms(),a=r=>{let s=t.findIndex(n=>n.id===r);return s<0?t.length:s},o=(e&&e.itens||[]).map(r=>({...r,roomId:r.comodo,roomName:(t.find(s=>s.id===r.comodo)||{}).nome||""})).sort((r,s)=>a(r.roomId)-a(s.roomId)||r.nome.localeCompare(s.nome,"pt-BR"));return this._itemsMemo={src:e,list:o},o}_roomsOfBlock(e){if(e.rooms&&e.rooms.length)return e.rooms;let t=this._invItems();return[...new Set((e.equips||[]).map(a=>(t.find(o=>o.id===a)||{}).roomId).filter(Boolean))]}_equipNames(e){if(!this._equipsOn()||!(e.equips&&e.equips.length))return[];let t=this._invItems();return e.equips.map(a=>(t.find(o=>o.id===a)||{}).nome).filter(Boolean)}_owner(e){return this._ownersOn()&&e&&e.owner||""}_block(e){return this._data&&this._data.blocks.find(t=>t.id===e)}_cats(){return(this._data&&this._data.categories||[]).toSorted((e,t)=>e.order-t.order||e.name.localeCompare(t.name,"pt-BR"))}_cat(e){return e?this._cats().find(t=>t.id===e):null}_page(e){return this._data&&this._data.pages.find(t=>t.id===e)}_pagesOf(e){return this._data&&this._cache.data!==this._data&&this._reindex(),this._cache.pages.get(e)||[]}_schedule(){return this._data&&(this._cache.data!==this._data||this._cache.person!==this._agoraPerson())&&this._reindex(),this._cache.schedule}_app(e,t){let a=this._data&&this._data.app?this._data.app[e]:void 0;return a===void 0?t:a}_accentDaily(){return this._app("accent_daily",!0)!==!1}_accent(){return this._accentDaily()?Ui(Ie,new Date(this._now)):re(this._app("accent","lilas"))||re("lilas")}_colorOf(e){return e&&re(e.color)||re("lilas")}_cv(e){return Ne(this._colorOf(e),this._dark)}_putPage(e){let t=this._data.pages.slice(),a=t.findIndex(o=>o.id===e.id);a>=0?t[a]=e:t.push(e),this._data={...this._data,pages:t}}_removePage(e){this._data={...this._data,pages:this._data.pages.filter(t=>t.id!==e)}}_putBlock(e){let t=this._data.blocks.slice(),a=t.findIndex(o=>o.id===e.id);a>=0?t[a]=e:t.push(e),this._data={...this._data,blocks:t}}_isDirty(e){let t=this._saving.get(e);return!!(t&&(t.dirty||t.inflight||t.timer))}_onEvent(e){if(!(!this._data||!e)){if(e.kind==="page"){let t=e.page;if(this._dropped.has(t.id))return;let a=this._page(t.id);if(this._isDirty(t.id)&&a){t.text===a.text&&this._putPage({...t});return}this._base.set(t.id,t.updated),this._putPage(t)}else if(e.kind==="page_deleted")this._dropPageLocally(e.id);else if(e.kind==="marks"){let t={...this._data.marks||{}};e.marks?t[e.id]=e.marks:delete t[e.id],this._data={...this._data,marks:t}}else if(e.kind==="block"){this._putBlock(e.block);let t=this._pad&&this._block(this._pad.block);this._view().name==="now"&&(!t||!this._mine(t))&&(this._peek=null,this._choice=null,this._setPad(this._nowPad()))}else if(e.kind==="block_deleted")this._data={...this._data,blocks:this._data.blocks.filter(t=>t.id!==e.id),pages:this._data.pages.filter(t=>t.block!==e.id)},this._pad&&this._pad.block===e.id&&(this._view().name==="block"?this._go("/blocos",!0):this._enterView());else if(e.kind==="category"){let t=this._cats().slice(),a=t.findIndex(o=>o.id===e.category.id);a>=0?t[a]=e.category:t.push(e.category),this._data={...this._data,categories:t}}else if(e.kind==="category_deleted"){let t=this._data.blocks.map(a=>a.category===e.id?Object.fromEntries(Object.entries(a).filter(([o])=>o!=="category")):a);this._data={...this._data,categories:this._cats().filter(a=>a.id!==e.id),blocks:t}}else if(e.kind==="reset"){this._applyReset(e.data);return}else if(e.kind==="correria")this._correria={...this._correria,ultimo:e.ultimo||null};else if(e.kind==="rooms")this._rooms=e.rooms||null;else if(e.kind==="settings"){let t=(e.app&&e.app.ai_entity)!==this._app("ai_entity",void 0)||(e.app&&e.app.ai_photos)!==this._app("ai_photos",void 0),a=this._aiOn();this._data={...this._data,periods:e.periods,app:e.app},t&&this._refreshAi(),!a&&this._aiOn()&&this._loadVoice()}this._tick()}}_applyReset(e){for(let a of this._saving.values())clearTimeout(a.timer);this._saving.clear(),this._dropped.clear(),this._base=new Map(e.pages.map(a=>[a.id,a.updated])),this._data=e,this._pad=null,this._peek=null,this._choice=null,this._slotKey=null;let t=this._view();t.name==="block"&&!this._block(t.id)?this._go("/blocos",!0):this._enterView(),this._tick()}_dropPageLocally(e){let t=this._saving.get(e);t&&clearTimeout(t.timer),this._saving.delete(e),this._base.delete(e);let a=this._page(e);if(a&&(this._removePage(e),this._pad&&this._pad.page===e)){let o=this._pagesOf(a.block),r=o.filter(s=>Hs(s,a)<0);this._pad={...this._pad,page:r.length?r[r.length-1].id:o.length?o[0].id:"new"}}}_onInk(e){let t=this._spreadText();t!=null&&(this._caretAbs=this._absOf(e.target,e.target.selectionStart)),this._onInkText(t??e.target.value)}_onInkText(e){let t=this._pad;if(!t)return;this._lastTyped=Date.now();let a=t.page!=="new"?this._page(t.page):null;if(a)this._putPage({...a,text:e});else{if(!e.trim())return;let o=Date.now();a={id:Ze(),block:t.block,text:e,times:[],created:o,updated:o},this._putPage(a),this._pad={...t,page:a.id},this._editing==="new"&&(this._editing=a.id)}this._queueSave(a.id)}_queueSave(e,t=bn){let a=this._saving.get(e)||{timer:null,inflight:!1,dirty:!1};a.dirty=!0,clearTimeout(a.timer),a.timer=setTimeout(()=>this._flushSave(e),t),this._saving.set(e,a)}async _flushSave(e){let t=this._saving.get(e);if(!t||(clearTimeout(t.timer),t.timer=null,t.inflight||!t.dirty))return;let a=this._page(e);if(!a){this._saving.delete(e);return}t.dirty=!1,t.inflight=!0,t.sentText=a.text;let o={id:e,block:a.block,text:a.text};this._base.has(e)?o.base=this._base.get(e):o.created=a.created;let r=!1;try{let s=await this.api.savePage(o);this._base.set(e,s.updated);let n=this._page(e);n&&!this._dropped.has(e)&&this._putPage({...s,text:n.text,times:n.times,block:n.block})}catch(s){s.code==="conflict"&&s.page?this._resolveConflict(e,s.page,t):s.code==="disconnected"?t.dirty=!0:(t.dirty=!0,this._showToast(`N\xE3o consegui salvar a folha: ${s.message}`)),r=s.code!=="disconnected"&&s.code!=="conflict"}finally{t.inflight=!1}if(t.deleteAfter){this._saving.delete(e),this.api.deletePage(e).catch(()=>{});return}t.dirty&&this._online&&!r?this._queueSave(e,200):!t.dirty&&!t.timer&&this._saving.delete(e)}_resolveConflict(e,t,a){let o=this._page(e),r=o?o.text:"";if(a.dirty=!1,this._base.set(e,t.updated),this._putPage(t),r.trim()&&r!==t.text){let s=Date.now(),n={id:Ze(),block:t.block,text:r,times:[],created:s,updated:s};this._putPage(n),this._queueSave(n.id,0),this._showToast("Esta folha mudou em outro aparelho. Sua vers\xE3o virou uma folha nova.",{label:"Ver",run:()=>this._openPage(t.block,n.id)})}}async _savePageMeta(e,t){let a=this._page(e);if(!a)return null;this._putPage({...a,...t});let o=this._saving.get(e);o&&(o.timer||o.dirty)&&await this._flushSave(e);try{let r=await this.api.savePage({id:e,block:a.block,...t,...this._base.has(e)?{}:{text:a.text,created:a.created}});this._base.set(e,r.updated);let s=this._page(e);return this._putPage({...r,text:s?s.text:r.text}),r}catch(r){return this._putPage(a),this._showToast(`N\xE3o consegui salvar: ${r.message}`),null}}_deletePage(e){let t=this._saving.get(e),a=this._base.has(e);if(this._dropped.add(e),this._dropPageLocally(e),t&&t.inflight){t.deleteAfter=!0,this._saving.set(e,t);return}a&&this.api.deletePage(e).catch(()=>{})}_leave(e){if(!e||!e.page||e.page==="new")return;let t=this._page(e.page);t&&(!t.text.trim()&&!(t.times||[]).length?this._deletePage(t.id):this._saving.has(t.id)&&this._flushSave(t.id))}_lastPad(e){let t=this._pagesOf(e);return{block:e,page:t.length?t[t.length-1].id:"new"}}_setPad(e,{keepTurn:t=!1}={}){let a=this._pad;a&&e&&a.block===e.block&&a.page===e.page||(t||(clearTimeout(this._turnTimer),this._turn=null,this._pendingPad=null),this._pad=e,a&&this._leave(a))}_padEntryPad(e){return e?e.page&&this._page(e.page)?{block:e.block,page:e.page}:this._lastPad(e.block):null}_slot(){let e=this._schedule(),t=Fa(new Date(this._now));return{entries:e,min:t,cur:Kt(e,t),next:ti(e,t)}}_keyOf(e){return e?`${e.min}|${e.block}|${e.page||""}`:""}_pickIn(e){return e?e.entries.find(t=>this._keyOf(t)===this._choice)||e.main:null}_nowPad(){let{cur:e}=this._slot();if(this._peek){let t=this._padEntryPad(this._pickIn(this._peek));if(t)return t}return e?this._padEntryPad(this._pickIn(e)):null}_enterView(){if(!this._data)return;let e=this._view();if(e.name!=="search"&&(this._sel=null),e.name==="block"){if(!this._block(e.id))return;let t=this._openAt&&this._openAt.block===e.id?this._openAt.page:null;this._openAt=null,this._setPad(t&&(t==="new"||this._page(t))?{block:e.id,page:t}:this._lastPad(e.id))}else e.name==="now"?(this._peek=null,this._choice=null,this._setPad(this._nowPad()),this._scrollChip=!0):this._pad&&this._leave(this._pad);if(e.name==="config"){let t=this._configTab();t==="integracoes"&&(this._refreshAi(!1),this._aiOn()&&!this._voice&&this._loadVoice(),this._aiOn()&&this._loadUsage()),t==="dados"&&this._loadBackups()}}_tick(){if(this._now=Date.now(),!this._data)return;let{cur:e}=this._slot(),t=e?`${e.min}|${e.entries.map(s=>this._keyOf(s)).join(",")}`:"";if(t===this._slotKey)return;let o=!(this._slotKey==null)&&this._view().name==="now"&&!this._peek,r=this.renderRoot&&this.renderRoot.querySelector("textarea.ink");o&&r&&this.renderRoot.activeElement===r||(this._slotKey=t,this._choice=null,this._scrollChip=!0,o&&this._setPad(this._nowPad()))}_peekAt(e){let{cur:t}=this._slot();this._choice=null;let a=t&&e.min===t.min?null:e;if(!a)return this._backToNow();this._peek=a;try{history.state&&history.state.rvPeek||history.pushState({...history.state||{},rvPeek:!0},"")}catch{}this._setPad(this._nowPad()),this._haptic("light")}_backToNow(){if(this._peek&&history.state&&history.state.rvPeek&&!history.state.rvSheet)return history.back();this._peekOff()}_peekOff(){this._peek=null,this._choice=null,this._scrollChip=!0,this._setPad(this._nowPad())}_choose(e){this._choice=this._keyOf(e),this._setPad(this._padEntryPad(e))}_snap(e){let t=this._block(e.block),a=this._pagesOf(e.block),o=e.page!=="new"?this._page(e.page):null,r=o?a.indexOf(o):a.length,s=this.renderRoot.querySelector("textarea.ink");return{text:o?o.text:"",paper:t?t.paper:"pautado",created:o?o.created:null,times:o?o.times:[],num:r+1,total:a.length+(o?0:1),scroll:s&&this._pad&&this._pad.page===e.page?s.scrollTop:0}}_flip(e){if(this._turn||!this._pad)return;let t=this._pad,a=this._pagesOf(t.block),o=t.page==="new"||!this._page(t.page),r=o?a.length:a.findIndex(c=>c.id===t.page),s=this._fullOn()&&a.length>1,n;if(s&&!o&&e>0&&r>=a.length-1)n=a[0].id;else if(s&&e<0&&r<=0)n=a[a.length-1].id;else{if(this._fullOn()&&e>0&&(o||r>=a.length-1))return this._haptic("light");if(e>0){if(o)return this._haptic("light");if(r>=a.length-1){if(!a[r].text.trim())return this._showToast("Esta folha ainda est\xE1 em branco");n="new"}else n=a[r+1].id}else{if(r<=0)return this._haptic("light");n=a[r-1].id}}this._haptic("light");let l={block:t.block,page:n};if(this._spread()){let c=this.renderRoot.querySelector("textarea.ink");c&&this.renderRoot.activeElement===c&&n!=="new"&&c.blur(),this._setPad(l),n==="new"&&this.updateComplete.then(()=>(this.renderRoot.querySelector("textarea.ink")||{focus(){}}).focus({preventScroll:!0}));return}if(n==="new"){let c=this.renderRoot.querySelector("textarea.ink");c&&c.focus({preventScroll:!0})}else{let c=this.renderRoot.querySelector("textarea.ink");c&&this.renderRoot.activeElement===c&&c.blur()}if(On()){this._setPad(l);return}if(e>0){let c=this._snap(t);this._setPad(l),this._turn={dir:"next",snap:c,key:Date.now()}}else this._turn={dir:"prev",snap:this._snap(l),key:Date.now()},this._pendingPad=l;clearTimeout(this._turnTimer),this._turnTimer=setTimeout(()=>{let c=this._pendingPad;this._pendingPad=null,c&&this._setPad(c,{keepTurn:!0}),this._turn=null;let p=this.renderRoot.querySelector("textarea.ink");p&&!this._turn&&(p.scrollTop=0)},vn)}_touchStart(e){let t=e.touches&&e.touches[0];this._tx=t?{x:t.clientX,y:t.clientY,at:Date.now()}:null}_touchEnd(e){let t=this._tx;this._tx=null;let a=e.changedTouches&&e.changedTouches[0];if(!t||!a||Date.now()-t.at>600)return;let o=a.clientX-t.x,r=a.clientY-t.y;Math.abs(o)>60&&Math.abs(r)<45&&this._flip(o<0?1:-1)}async _openPage(e,t=null){this._closeSheet();let a=this._view();a.name==="block"&&a.id===e||a.name==="now"&&this._pad&&this._pad.block===e?this._setPad(t?{block:e,page:t}:this._lastPad(e)):(this._openAt={block:e,page:t},await this._go(`/bloco/${e}`)),t==="new"&&this.updateComplete.then(()=>{let o=this.renderRoot.querySelector("textarea.ink");o&&o.focus({preventScroll:!0})})}_view(){let e=(this._path||"").replace(/\/+$/,""),t;return(t=e.match(/^\/bloco\/([a-z0-9]+)$/i))?{name:"block",id:t[1]}:e==="/blocos"?{name:"shelf"}:e==="/buscar"?{name:"search"}:e==="/mais"?{name:"more"}:e==="/graficos"?{name:"graficos"}:e==="/relatorio"?{name:"relatorio"}:e==="/categorias"?{name:"categorias"}:e==="/sobre"?{name:"sobre"}:(t=e.match(/^\/config(?:\/(integracoes|dados|aparencia|opcoes))?$/))?{name:"config",tab:t[1]||"integracoes"}:{name:"now"}}async _go(e,t=!1,a=null){this._sheet&&this._closeSheet(),this._buscaSaiu(),this._popping&&await this._popping;let o=!t&&!!(history.state&&history.state.rvPeek&&!history.state.rvSheet),r=(history.state&&history.state.rvDepth||0)+(t||o?0:1),s={...a||{},rvDepth:r,rvPath:e};t||o?history.replaceState(s,""):history.pushState(s,""),this._path=e,this._enterView();let n=this.renderRoot&&this.renderRoot.querySelector("main");n&&n.scrollTo({top:0,behavior:"instant"})}_back(){history.state&&history.state.rvDepth>0?history.back():this._go("",!0)}_openFromMenu(e){this._haptic("light"),this._go(e,!1,{rvUp:!0})}_openReport(){this._view().name!=="relatorio"&&this._go("/relatorio")}_repQuery(e){let t=Z.get(ro,{})||{},a=new URLSearchParams;return e&&a.set("parte","1"),t.categoria&&(t.categoria==="sem"||this._cat(t.categoria))&&a.set("categoria",t.categoria),t.bloco&&this._block(t.bloco)&&a.set("bloco",t.bloco),e&&a.set("tema",this._dark?"escuro":"claro"),a.set("cor",this._accent().fill),a.toString()}_repEscolher(e,t){let a={...Z.get(ro,{})||{}};a[e]=t||"",e==="categoria"&&(a.bloco=""),Z.set(ro,a),this.requestUpdate()}_repLoad(){if(this._view().name!=="relatorio"){this._repKey=null;return}let e=a=>`<p style="color:var(--rv-text-2,#888);margin:16px 0">${a}</p>`;if(!this.api.reportUrl){this._repKey!=="previa"&&(this._repKey="previa",this._repHtml=e("Na pr\xE9via, o relat\xF3rio n\xE3o abre."),this.requestUpdate());return}let t=this._repQuery(!0);this._repKey!==t&&(this._repKey=t,this._repHtml||(this._repHtml=e("Abrindo o relat\xF3rio\u2026")),fetch(this.api.reportUrl(t)).then(a=>a.ok?a.text():Promise.reject(new Error(String(a.status)))).then(a=>{if(this._repKey!==t)return;let o=Ko(a);this._repHtml=a,this._repEscolhas=o.escolhas,this.requestUpdate(),this._repEmojis(o.faltam)}).catch(()=>{this._repKey===t&&(this._repKey=null,this._repHtml=e("N\xE3o deu para abrir o relat\xF3rio. Tente de novo."),this.requestUpdate())}))}_repEmojis(e){let t=e&&e.length?Xo(e):{};if(!Object.keys(t).length)return;let a=()=>{clearTimeout(o),this._repEsperando=!1,this.requestUpdate()},o=setTimeout(a,4e3);this._repEsperando=!0,this.requestUpdate(),fetch(new URL("relatorio/emojis",location.href),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({glifos:t})}).then(a,a)}_baixarPdf(e){if(!this.api.reportUrl)return e.preventDefault(),this._showToast("Na pr\xE9via o PDF n\xE3o \xE9 baixado.");if(this._repEsperando)return e.preventDefault();Jo(e)&&this._showToast("Baixando o PDF\u2026")}_renderReport(){let e=this._repEscolhas,t=this.api.reportUrl?this.api.reportUrl(this._repQuery(!1)).replace(/\/relatorio\?/,"/relatorio.pdf?"):"#",a=n=>d`<option value=${n.id} ?selected=${e.bloco===n.id}>${n.nome}</option>`,o=e?e.blocos.filter(n=>n.arquivado):[],r=e?d`${e.categorias.length?d`<select class="select" aria-label="Categoria" @change=${n=>this._repEscolher("categoria",n.target.value)}>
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
      <div class="rep-tools" style=${`--n:${s}`}>
        ${r}
        <a class="btn primary" href=${t} download=${e&&e.pdf||"anotacoes.pdf"} aria-disabled=${this._repEsperando?"true":"false"} @click=${n=>this._baixarPdf(n)}>${m("download")}Baixar PDF</a>
      </div>
      <rel-corpo class="rep-corpo" .html=${this._repHtml||""}></rel-corpo>
    </section>`}_fromMenu(){return Mt.includes(this._view().name)&&!!(history.state&&history.state.rvUp)}_toMenu(){this._fromMenu()?history.back():this._go("/mais",!0)}_onSwipeStart(e){this._sw=this._sheet||this._cam||this._turn?null:Ki(e,".pad")}_onSwipeEnd(e){let t=Xi(e,this._sw);if(this._sw=null,!t||this._sheet||this._cam)return;let a=[["now",""],["shelf","/blocos"],["search","/buscar"],["more","/mais"]],o=this._view().name;if(o==="block"){if(t>0)return;this._haptic("light"),this._back();return}if(Mt.includes(o)){if(t>0)return;this._haptic("light"),this._toMenu(),Ga(this,"more",t);return}let r=a.findIndex(([n])=>n===o),s=r+t;r<0||s<0||s>=a.length||(this._haptic("light"),this._goTab(a[s][1]),Ga(this,a[s][0],t))}_popEntry(e,t=1){if(!(history.state&&history.state[e]))return Promise.resolve();let a=new Promise(o=>{let r=()=>{clearTimeout(s),this._popWaiters=(this._popWaiters||[]).filter(n=>n!==r),this._popping===a&&(this._popping=null),o()},s=setTimeout(r,600);this._popWaiters=[...this._popWaiters||[],r]});return this._popping=a,history.go(-t),a}_goTab(e){let t=this._view().name;if(Mt.includes(t)){if(e==="/mais")return this._toMenu();if(e!==""&&this._fromMenu()){this._afterPop=e,history.back();return}}if(e===""){if(t==="now"){this._peek&&this._backToNow();let o=this.renderRoot.querySelector("main");o&&o.scrollTo({top:0});return}let a=history.state&&history.state.rvDepth||0;a>0?history.go(-a):this._go("",!0);return}if(e==="/blocos"&&t==="block"){this._go(e,!0);return}this._go(e,t!=="now")}_overWant(){return!!(this._sheet&&(this._rec||this._chatRec||this._sheet==="chat"&&Gi()))}_overSync(){if(!this._sheet||this._cam)return;let e=!!(history.state&&history.state.rvOver),t=this._overWant();if(t&&!e)try{history.pushState({...history.state||{},rvOver:!0},"")}catch{}else!t&&e&&!this._overPop&&(this._overPop=!0,history.back())}_onPopState(){if(this._sobra=!1,this._overPop){this._overPop=!1;for(let a of[...this._popWaiters||[]])a();return}if(this._passo&&!(history.state&&history.state.rvStep)&&(this._passo=!1,this._sheet==="new"&&history.state&&history.state.rvSheet&&!this._cam)){this._stopVoice(),this._importToken=0,this._setForm({step:"pick",error:null,note:null,rec:"off"});for(let a of[...this._popWaiters||[]])a();return}if(this._sheet&&history.state&&history.state.rvSheet&&!history.state.rvOver&&!this._cam&&this._overWant()){let a=!!this._rec;a&&this._stopVoice(),this._chatRec&&this._chatMicCancel(),na(),a&&this._form&&this._form.step==="voice"&&this._setForm({rec:"off"}),this.requestUpdate();for(let o of[...this._popWaiters||[]])o();return}if(this._sheet&&!this._parentSheet&&(this._guardaPula||!(history.state&&history.state.rvSheet))&&!this._cam&&this._guardaPop()){for(let a of[...this._popWaiters||[]])a();return}if(this._cam&&!(history.state&&history.state.rvCam)&&this._closeCamera(!0),this._parentSheet&&!(history.state&&history.state.rvSub)){let a=this._parentSheet;this._parentSheet=null,this._sheet&&history.state&&history.state.rvSheet&&(this._sheet=a.sheet,this._form=a.form)}this._sheet&&!(history.state&&history.state.rvSheet)&&(this._stopVoice(),this._chatStop(),this._sheet=null,this._form=null),this._peek&&!(history.state&&history.state.rvPeek)&&!this._sheet&&this._peekOff(),this._sel&&!(history.state&&history.state.rvSel)&&!this._sheet&&(this._sel=null);let e=history.state&&history.state.rvPath||"";if(e!==this._path){this._path=e;let a=this._view();a.name==="block"&&this._data&&!this._block(a.id)?this._go("/blocos",!0):this._enterView()}for(let a of[...this._popWaiters||[]])a();let t=this._afterPop;this._afterPop=null,t!=null&&this._go(t,!0)}async _openSheet(e,t=null){let a=!!this._sheet;if(!a&&this._popping&&await this._popping,this._sheet=e,this._form=t,this._falta="",this._guardaAbriu(),!a&&matchMedia("(hover: hover) and (pointer: fine)").matches&&this.updateComplete.then(()=>{let o=this.renderRoot&&this.renderRoot.querySelector(".sheet");o&&!o.contains(this.renderRoot.activeElement)&&o.focus({preventScroll:!0})}),!a)try{history.pushState({...history.state||{},rvSheet:!0},"")}catch{}}_closeSheet(){if(!this._sheet)return Promise.resolve();this._releaseImages(),this._stopVoice(),this._sheet==="chat"&&this._chatStop();let e=!!this._parentSheet,t=!!(history.state&&history.state.rvStep);this._parentSheet=null,this._passo=!1,this._sheet=null,this._form=null;let a=this._sobra&&!t;return this._sobra=!1,this._popEntry("rvSheet",(e?2:1)+(t||a?1:0)+(history.state&&history.state.rvOver?1:0))}_passoEntra(e=!1){if(this._sheet!=="new"||history.state&&history.state.rvStep)return;let t={...history.state||{},rvStep:!0,rvOver:!1,rvCam:!1};try{e||this._sobra?history.replaceState(t,""):history.pushState(t,""),this._passo=!0}catch{}this._sobra=!1}_sobraSai(){this._sobra&&(this._sobra=!1,history.state&&history.state.rvSheet&&!history.state.rvStep&&history.back())}_openSubSheet(e,t){if(!this._sheet)return this._openSheet(e,t);this._parentSheet={sheet:this._sheet,form:this._form},this._sheet=e,this._form=t;try{history.pushState({...history.state||{},rvSheet:!0,rvSub:!0},"")}catch{}}_sheetBack(){this._parentSheet&&history.state&&history.state.rvSub?history.back():this._fechar()}_guardaSalvar(e){return{block:"_saveBlockSheet",category:"_saveCategorySheet",bulk:"_applyBulk",pagemenu:"_savePageMenu"}[e]||null}_openConfirm(e){return this._openSubSheet("confirm",e)}_setForm(e){this._falta&&this._falta in e&&(this._falta=""),this._form={...this._form,...e}}async _recusar(e){this._falta=e,await this.updateComplete,fo(this.renderRoot&&this.renderRoot.querySelector(`.sheet [data-obrigatorio="${e}"]`))}_haptic(e){this.env&&this.env.haptic&&this.env.haptic(e)}_showToast(e,t=null){clearTimeout(this._toastTimer),this._toast={text:e,action:t,id:Date.now()},this._toastTimer=setTimeout(()=>this._toast=null,t?5e3:2600)}_userName(){let e=so();return(this._user&&this._user.name||e&&e.user&&e.user.name||"").trim().split(/\s+/)[0]}_aiOn(){return this._app("ai_off",!1)!==!0}_aiEff(){return this._aiOn()?this._ai||{}:{ready:!1,images:!1,entities:[],off:!0}}async _setAiOn(e){await this._saveSettings({app:{ai_off:e?null:!0}}),e&&(this._refreshAi(),this._loadVoice(!0))}async _loadVoice(e=!1){if(!(!this.api||!this.api.voiceStatus)){try{this._voice=await this.api.voiceStatus(e)}catch(t){this._voice={ready:!1,reason:t.message}}this.requestUpdate()}}async _chooseVoice(e){await this._saveSettings({app:{voice_engine:e||null}}),await this._loadVoice(!0),this._showToast("Fala para texto atualizada")}_renderMicBtn(){return!this._aiOn()||!this._voice||!this._voice.ready?b:d`<button class="mic-top" aria-label="Falar: adicionar folha falando" title="Falar" @click=${()=>this._openNew("voice")}>${m("mic")}<span class="top-lbl">Falar</span></button>`}async _startVoice(){if(this._rec||!this._form)return;this._setForm({step:"voice",rec:"starting",secs:0,level:0,error:null});let e=new dt(t=>this._voiceLevel=t);this._rec=e;try{await e.start()}catch(t){e.cancel(),this._rec===e&&(this._rec=null),this._form&&this._form.step==="voice"&&this._setForm({rec:"off",error:pa(t)});return}if(this._rec!==e||!this._form||this._form.step!=="voice")return e.cancel();this._setForm({rec:"on"}),clearInterval(this._recTimer),this._recTimer=setInterval(()=>{if(this._rec!==e)return clearInterval(this._recTimer);let t=e.seconds();this._setForm({secs:t,level:this._voiceLevel||0}),t>=120&&this._finishVoice()},120)}_stopVoice(){clearInterval(this._recTimer),this._rec&&this._rec.cancel(),this._rec=null}async _finishVoice(){let e=this._rec;if(!e)return;clearInterval(this._recTimer),this._rec=null;let t=e.stop();if(t.length<16e3*.4){this._setForm({rec:"off",error:"N\xE3o ouvi nada. Toque no microfone e fale."});return}let a=this._importToken=Date.now();this._setForm({step:"loading",error:null,prevStep:"voice",loadingText:"Transcrevendo o que voc\xEA disse\u2026"});try{let o=await this.api.voiceText(t);if(this._importToken!==a||this._sheet!=="new")return;this._setForm({text:o.text,heard:o.text}),this._readText(!0)}catch(o){if(this._importToken!==a||this._sheet!=="new")return;this._setForm({step:"voice",rec:"off",error:o.message||"N\xE3o consegui transcrever."})}}_renderVoiceStep(e){let t=this._form,a=t.rec==="on",o=Math.floor((t.secs||0)/60),r=String(Math.floor((t.secs||0)%60)).padStart(2,"0"),s=this._block(t.target);return d`
      ${e}
      <div class="voice ${a?"on":""}">
        <button class="voice-mic" style="--lvl:${a?(t.level||0).toFixed(2):0}" aria-label=${a?"Pronto: usar o que falei":"Come\xE7ar a falar"} @click=${()=>a?this._finishVoice():this._startVoice()}>
          <span class="voice-ring"></span>${m(a?"check":"mic")}
        </button>
        <div class="voice-state">${a?d`<b>Ouvindo…</b> <span class="voice-time">${o}:${r}</span>`:t.rec==="starting"?"Abrindo o microfone\u2026":"Toque no microfone e fale"}</div>
        <p class="voice-hint">${a?"Toque de novo quando terminar.":d`Por exemplo: <i>“Reunião de sexta: levar o orçamento e confirmar o horário com a Ana”</i>.`}</p>
        ${s?d`<p class="voice-hint">Vai para <b>${s.name}</b> (dá para trocar na revisão).</p>`:b}
      </div>
      ${t.error?d`<div class="imp-error">${m("circle-alert")}<span>${t.error}</span></div>`:b}
      <div class="sheet-actions">
        <button class="btn primary" ?disabled=${!a} @click=${()=>this._finishVoice()}>${m("sparkles")}Pronto</button>
      </div>
    `}_renderVoicePanel(){let e=this._voice,t=this._app("voice_engine","")||"",a=e&&e.options||[],o=!e||this._voiceChecking,r=o?"off":e.ready&&!e.missing?"ok":e.ready?"warn":"bad",s=o?"Verificando\u2026":e.ready?"Pronto para ouvir":"Sem fala para texto",n=o?"":e.ready?`Transcreve com ${e.name}.${e.missing?" O escolhido n\xE3o foi encontrado: usando o autom\xE1tico.":""}`:e.reason||"",l=async()=>{this._voiceChecking=!0,this.requestUpdate(),await this._loadVoice(!0),this._voiceChecking=!1,this.requestUpdate()};return d`<div class="panel" id="falar">
      ${this._secHead("mic","Falar","Quem transforma a fala em texto. N\xE3o muda o assistente de voz do Home Assistant.")}
      <div class="ai-state ${r}"><span class="dot"></span><div><b>${s}</b>${n?d`<span>${n}</span>`:b}</div></div>
      ${a.length||t?d`<label class="field" style="margin:14px 0 0">
            <span class="flabel">${m("mic","lbl-ic")}Fala para texto</span>
            <select class="select" aria-label="Fala para texto" @change=${c=>this._chooseVoice(c.target.value)}>
              <option value="" ?selected=${!t}>Automático${e&&e.auto?`: ${e.auto.name}`:""}</option>
              ${a.map(c=>d`<option value=${c.id} ?selected=${c.id===t}>${c.name}</option>`)}
              ${t&&!a.some(c=>c.id===t)?d`<option value=${t} selected>${t} (não encontrado)</option>`:b}
            </select>
          </label>`:b}
      <div class="ai-actions"><button class="btn outline" ?disabled=${o} @click=${l}>${m("rotate-ccw")}Verificar de novo</button></div>
      ${e&&!e.ready?d`<div class="steps-box">
            <b>Como configurar</b>
            <ol class="steps">
              <li>Com o <a class="site" href="https://www.nabucasa.com/" target="_blank" rel="noopener noreferrer">Home Assistant Cloud</a>, a fala para texto já vem pronta.</li>
              <li>Sem ele, instale um motor de fala: o app Whisper (local, de graça) com a integração Wyoming, ou a fala para texto de uma IA como Google Gemini ou OpenAI.</li>
              <li>Volte aqui, toque em Verificar de novo e escolha o motor na lista.</li>
            </ol>
          </div>`:b}
    </div>`}async _loadUsage(){if(this.api.usage){try{this._usage=await this.api.usage()}catch{this._usage=null}this.requestUpdate()}}_renderUsage(){let e=this._ai||{};return ds({u:this._usage,day:this._usageDay,onDay:t=>(this._usageDay=t,this.requestUpdate()),head:this._secHead("chart-column","Uso da IA","As chamadas do app para a IA. Os tokens s\xE3o estimados."),app:"MemorIA",using:[e.using&&e.using.id,e.photos&&e.photos.id],names:Object.fromEntries((e.entities||[]).map(t=>[t.id,t.name]))})}async _refreshAi(e=!0){if(!(!e&&Date.now()-this._aiAt<6e4)){this._aiChecking=!0,this.requestUpdate();try{this._ai=await this.api.aiStatus()}catch(t){this._ai={...this._ai,ready:!1,images:!1,reason:t.message}}this._aiAt=Date.now(),this._aiChecking=!1,this.requestUpdate()}}async _chooseAi(e,t="ai_entity"){await this._saveSettings({app:{[t]:e}}),await this._refreshAi(),this._showToast("IA do app atualizada")}_openAiSettings(){this._closeSheet(),this._go("/config",this._view().name!=="now").then(()=>this.updateComplete.then(()=>{let e=this.renderRoot.querySelector("#leitura-ia");e&&e.scrollIntoView({block:"start",behavior:"smooth"})}))}async _loadBackups(){try{this._backups=await this.api.backups()}catch(e){this._backups={available:!1,error:e.message,backups:[]}}this.requestUpdate()}async _createBackup(){this._busy="backup",this.requestUpdate();try{let e=await this.api.createBackup();this._showToast(`Backup salvo em ${e.folder}/${e.name}`),this._haptic("success"),await this._loadBackups()}catch(e){this._showToast(`N\xE3o consegui criar o backup. ${e.message}`)}this._busy=null,this.requestUpdate()}_export(e,t){this.api.exportUrl(e)||(t.preventDefault(),this._showToast("Na pr\xE9via os arquivos n\xE3o s\xE3o baixados."))}_pickImport(){let e=this.renderRoot.querySelector("#mm-import");e&&(e.value="",e.click())}_onImportFile(e){let t=e.target.files&&e.target.files[0];e.target.value="",t&&this._openConfirm({title:"Importar arquivo?",text:`Os blocos e folhas de agora s\xE3o trocados pelos de \u201C${te(t.name,40)}\u201D. Antes, o app guarda uma c\xF3pia do que existe hoje em Vers\xF5es anteriores.`,label:"Importar",run:async()=>{this._closeSheet();try{let a=await this.api.importFile(t);this._haptic("success"),this._showToast(`Importado: ${Q(a.blocks,"bloco","blocos")} e ${Q(a.pages,"folha","folhas")}`)}catch(a){this._showToast(`N\xE3o consegui importar. ${a.message}`)}}})}_confirmRestoreBackup(e){this._openConfirm({title:"Restaurar este backup?",text:`Os blocos e folhas de agora s\xE3o trocados pelos do backup de ${this._dateTime(e.date)}. Antes, o app guarda uma c\xF3pia do que existe hoje.`,label:"Restaurar",run:async()=>{this._closeSheet();try{let t=await this.api.restoreBackup(e.name);this._showToast(`Backup restaurado: ${Q(t.pages,"folha","folhas")}`)}catch(t){this._showToast(t.message)}}})}async _openVersions(){this._openSheet("versions",{list:null,error:null});try{let e=await this.api.versions();this._sheet==="versions"&&this._setForm({list:e})}catch(e){this._sheet==="versions"&&this._setForm({error:e.message})}}_confirmRestoreVersion(e){this._openConfirm({title:"Restaurar esta vers\xE3o?",text:`Os blocos e folhas de agora s\xE3o trocados pelos de ${this._dateTime(e.when)}. Antes, o app guarda uma c\xF3pia do que existe hoje.`,label:"Restaurar",run:async()=>{this._closeSheet();try{await this.api.restoreVersion(e.name),this._showToast("Vers\xE3o restaurada")}catch(t){this._showToast(t.message)}}})}_confirmErase(){let e=this._data;this._openConfirm({title:"Apagar tudo?",text:`Saem ${Q(e.blocks.length,"bloco","blocos")} e ${Q(e.pages.length,"folha","folhas")}. As categorias, os hor\xE1rios e os ajustes ficam, e uma c\xF3pia vai para Vers\xF5es anteriores.`,label:"Apagar tudo",danger:!0,run:async()=>{this._closeSheet();try{await this.api.eraseAll(),this._showToast("Tudo apagado. Uma c\xF3pia ficou em Vers\xF5es anteriores.")}catch(t){this._showToast(t.message)}}})}_dateTime(e){let t=new Date(e),a=o=>String(o).padStart(2,"0");return`${a(t.getDate())}/${a(t.getMonth()+1)}/${t.getFullYear()} \xE0s ${a(t.getHours())}:${a(t.getMinutes())}`}_openBlockSheet(e){let t=e||null;this._openSheet("block",{id:t?t.id:null,name:t?t.name:"",color:t?t.color:Ua(this._data.blocks,Ie.map(a=>a.id),"lilas"),paper:t?t.paper:"pautado",periods:t?[...t.periods||[]]:[],times:t?[...t.times||[]]:[],dur:t&&t.dur||0,category:t?t.category||"":this._shelfCat()&&this._shelfCat()!=="sem"?this._shelfCat():"",newCat:null,owner:t?t.owner||"":this._novoDono(),archived:!!(t&&t.archived),rooms:t?[...t.rooms||[]]:[],equips:t?[...t.equips||[]]:[],eqQ:"",eqAdding:!1}),this._loadPeople(),t||this.updateComplete.then(()=>{let a=this.renderRoot.querySelector(".sheet input[type=text]");a&&a.focus()})}async _loadPeople(){if(this.api.people)try{let e=await this.api.people();Array.isArray(e.people)&&(this._people=e.people),(e.person||"")!==this._me()&&(this._user={...this._user,person:e.person||""},this._cache={...this._cache,data:null},this._view().name==="now"&&!this._sheet&&this._enterView()),this.requestUpdate()}catch{}}async _saveBlockSheet(e={}){let t=this._form;t.id&&!("archived"in e)&&!!t.archived!=!!(this._block(t.id)||{}).archived&&(e={...e,archived:!!t.archived});let a={name:(t.name||"").trim()||"Novo bloco",color:t.color,paper:t.paper,periods:t.periods,times:t.times,dur:(t.periods.length||t.times.length)&&t.dur||0,category:t.category||"",owner:yt(t.owner||""),...this._roomsOn()&&this._invRooms().length?{rooms:t.rooms||[]}:{},...this._equipsOn()&&this._invItems().length?{equips:t.equips||[]}:{},...e};t.id&&(a.id=t.id);try{if(t.newCat!=null&&t.newCat.trim()){let r=t.newCat.trim(),s=this._cats().find(l=>me(l.name).trim()===me(r)),n=s||await this.api.saveCategory({name:r,color:this._cats().some(l=>l.color===t.color)?this._freeCatColor():t.color});s||this._putCategory(n),a.category=n.id,this._setForm({category:n.id,newCat:null})}let o=await this.api.saveBlock(a);this._janelaSalvou(o.name),await this._closeSheet(),this._onEvent({kind:"block",block:o}),this._haptic("success"),"archived"in e?this._afterArchive(o,!!e.archived):t.id?this._showToast("Bloco salvo"):this.janela||this._openPage(o.id,"new")}catch(o){this._showToast(`N\xE3o consegui salvar o bloco: ${o.message}`)}}_afterArchive(e,t){if(!t)return this._showToast("Bloco de volta aos blocos");let a=this._view();a.name==="block"&&a.id===e.id&&this._go("/blocos",!0),this._showToast("Bloco arquivado",{label:"Desfazer",run:()=>this._setArchived(e,!1)})}async _setArchived(e,t){try{let a=await this.api.saveBlock({id:e.id,archived:t});this._onEvent({kind:"block",block:a}),this._haptic("success"),this._afterArchive(a,t)}catch(a){this._showToast(`N\xE3o consegui ${t?"arquivar":"desarquivar"}: ${a.message}`)}}_confirmDeleteBlock(){let e=this._form,t=this._block(e.id);if(!t)return;let a=this._pagesOf(t.id).length;this._openConfirm({title:`Apagar \u201C${te(t.name,24)}\u201D?`,text:a?`As ${Q(a,"folha","folhas")} deste bloco tamb\xE9m ser\xE3o apagadas. N\xE3o d\xE1 para desfazer.`:"Este bloco est\xE1 vazio.",label:"Apagar bloco",danger:!0,run:async()=>{this._closeSheet();try{await this.api.deleteBlock(t.id),this._onEvent({kind:"block_deleted",id:t.id}),this._showToast("Bloco exclu\xEDdo")}catch(o){this._showToast(`N\xE3o consegui apagar: ${o.message}`)}}})}_freeCatColor(){return Ua(this._cats(),Ie.map(e=>e.id),"grafite")}_openCategorySheet(e){this._openSheet("category",{id:e?e.id:null,name:e?e.name:"",color:e?e.color:this._freeCatColor()}),e||this.updateComplete.then(()=>{let t=this.renderRoot.querySelector(".sheet input[type=text]");t&&t.focus()})}_putCategory(e){this._onEvent({kind:"category",category:e})}async _saveCategorySheet(){let e=this._form,t=(e.name||"").trim();if(!e.busy){if(!t)return this._recusar("name");this._setForm({busy:!0});try{let a=await this.api.saveCategory({...e.id?{id:e.id}:{},name:t,color:e.color});this._putCategory(a),this._janelaSalvou(a.name),this._closeSheet(),this._haptic("success"),this._showToast(e.id?"Categoria salva":"Categoria criada")}catch(a){this._sheet==="category"&&this._setForm({busy:!1}),this._showToast(a.message)}}}_confirmDeleteCategory(){let e=this._cat(this._form.id);if(!e)return;let t=this._data.blocks.filter(a=>a.category===e.id).length;this._openConfirm({title:`Apagar \u201C${te(e.name,24)}\u201D?`,text:t?`${t===1?"O bloco dela fica":`Os ${t} blocos dela ficam`} sem categoria. As folhas n\xE3o mudam.`:"Nenhum bloco usa esta categoria.",label:"Apagar categoria",danger:!0,run:async()=>{this._closeSheet();try{await this.api.deleteCategory(e.id),this._onEvent({kind:"category_deleted",id:e.id}),Z.get(Ct,"")===e.id&&Z.set(Ct,""),this._showToast("Categoria apagada")}catch(a){this._showToast(`N\xE3o consegui apagar: ${a.message}`)}}})}async _saveSettings(e){let t={periods:this._data.periods,app:this._data.app},a={...this._data.app,...e.app||{}},o={...this._data.periods,...e.periods||{}};this._data={...this._data,app:a,periods:o};try{let r=await this.api.saveSettings(e);this._data={...this._data,...r}}catch(r){this._data={...this._data,...t},this._showToast(`N\xE3o consegui salvar: ${r.message}`)}this._tick()}_whenParts(e,t=!0){let a=ye(this._data),o=[];for(let r of e.periods||[]){let s=qt(r);s&&o.push({icon:s.icon,label:s.label,time:a[r]})}for(let r of e.times||[])o.push({icon:"clock",label:r,time:r});if(t){let r=this._pagesOf(e.id).filter(s=>(s.times||[]).length).length;r&&o.push({icon:"pin",label:Q(r,"trecho","trechos")})}return o}async _openPageMenu(e=null){let t=this._pad;e&&t&&t.page!==e&&(this._rollOpen(t.block,e),await this.updateComplete);let a=this._pad,o=a&&a.page!=="new"?this._page(a.page):null;o&&this._openSheet("pagemenu",{page:o.id,times:[...o.times||[]],dur:o.dur||0,block:o.block})}async _savePageMenu(){let e=this._form,t=e&&this._page(e.page);if(!t)return this._closeSheet();let a=[...new Set((e.times||[]).map(Pe).filter(Boolean))].sort(),o={};if(a.join()!==(t.times||[]).toSorted().join()&&(o.times=a),(e.dur||0)!==(t.dur||0)&&(o.dur=a.length&&e.dur||0),Object.keys(o).length&&(await this._savePageMeta(t.id,o),this._tick()),e.block&&e.block!==t.block)return this._movePage(t.id,e.block);this._closeSheet(),this._showToast("Folha salva")}async _setPageDur(e,t){await this._savePageMeta(e,{dur:t}),this._tick()}_durPick(e,t){let a=e&&!Da.includes(e),o=n=>n.closest(".dur-pick").querySelectorAll("select.tp-box"),r=n=>{let[l,c]=o(n.currentTarget);l.value="",c.value="",this._dpHour="",window.__selectSheet&&window.__selectSheet.open&&window.__selectSheet.open(l)},s=Number(this._dpHour||0);return d`<div class="field">
      <span class="flabel" id="dur-l">${m("hourglass","lbl-ic")}Fica no Agora</span>
      <div class="chip-row grid dur-pick" role="radiogroup" aria-labelledby="dur-l">
        ${Da.map(n=>d`<button class="pick ${e===n?"on":""}" role="radio" aria-checked=${e===n?"true":"false"} @click=${()=>t(n)}>${m(n?"hourglass":"arrow-right-left")}<span>${n?Jt(n):"At\xE9 o pr\xF3ximo"}</span></button>`)}
        <button class="pick ${a?"on":""}" role="radio" aria-checked=${a?"true":"false"} @click=${r}>${m(a?"hourglass":"plus")}<span>${a?Jt(e):"Outro tempo"}</span></button>
        <select class="tp-box" tabindex="-1" aria-label="Horas" @change=${n=>{this._dpHour=n.target.value,this.requestUpdate();let l=o(n.target)[1];this.updateComplete.then(()=>window.__selectSheet&&window.__selectSheet.open(l))}}><option value="" hidden selected></option>${Array.from({length:25},(n,l)=>d`<option value=${l}>${l} h</option>`)}</select>
        <select class="tp-box" tabindex="-1" aria-label="Minutos" @change=${n=>{let l=Number(this._dpHour||0)*60+Number(n.target.value||0),[c,p]=o(n.target);c.value="",p.value="",l>=5&&l<=1440&&t(l)}}><option value="" hidden selected></option>${(s===24?[0]:Array.from({length:12},(n,l)=>l*5)).filter(n=>s||n).map(n=>d`<option value=${n}>${Jt(s*60+n)}</option>`)}</select>
      </div>
    </div>`}async _setPageTimes(e,t){let a=[...new Set(t.map(Pe).filter(Boolean))].sort();await this._savePageMeta(e,{times:a}),this._tick()}async _movePage(e,t){let a=this._page(e),o=this._block(t);if(!a||!o||a.block===t)return;let r=a.block,s=this._pagesOf(r),n=s.indexOf(a),l=s[n-1]||s[n+1];this._closeSheet();let c=this._pad&&this._pad.page===e;if(c&&(this._pad={block:r,page:l?l.id:"new"}),!await this._savePageMeta(e,{block:t})){c&&(this._pad={block:r,page:e});return}this._showToast(`Folha movida para ${te(o.name,22)}`,{label:"Ver",run:()=>this._openPage(t,e)})}_confirmDeletePage(e){let t=this._page(e);t&&this._openConfirm({title:"Arrancar esta folha?",text:t.text.trim()?`\u201C${te(Ce(be(t.text)),60)}\u201D ser\xE1 apagada.`:"A folha em branco ser\xE1 removida.",label:"Apagar folha",danger:!0,run:()=>{this._closeSheet();let a={...t};this._deletePage(e),this._haptic("medium"),this._showToast("Folha apagada",{label:"Desfazer",run:()=>{this._dropped.delete(a.id),this._putPage(a),this._base.delete(a.id),this._queueSave(a.id,0),this._setPad({block:a.block,page:a.id})}})}})}_openLinkSheet(e){this._openSubSheet("link",{page:e,url:"",name:"",error:""}),this.updateComplete.then(()=>{let t=this.renderRoot.querySelector('.sheet textarea[aria-label="Link"]');t&&t.focus()})}_renderLinkSheet(){let e=this._form;return d`
      ${this._sheetHead("Adicionar link")}
      <label class="field">
        <span class="flabel">${m("link","lbl-ic")}Link</span>
        <textarea class="grow" rows="1" inputmode="url" autocomplete="off" autocapitalize="off" spellcheck="false" .value=${e.url} placeholder="https://…" aria-label="Link" @input=${t=>this._setForm({url:t.target.value,error:""})} @keydown=${t=>t.key==="Enter"&&(t.preventDefault(),this._addLink())}></textarea>
        ${e.error?d`<span class="field-error">${e.error}</span>`:b}
      </label>
      <label class="field">
        <span class="flabel">${m("pencil","lbl-ic")}Nome (opcional)</span>
        <textarea class="grow" rows="1" maxlength="120" .value=${e.name} placeholder="Ex.: Receita do bolo" aria-label="Nome do link" @input=${t=>this._setForm({name:t.target.value})} @keydown=${t=>t.key==="Enter"&&(t.preventDefault(),this._addLink())}></textarea>
      </label>
      <div class="sheet-actions">
        <button class="btn primary" ?disabled=${!(e.url||"").trim()} @click=${()=>this._addLink()}>${m("plus")}Adicionar</button>
      </div>
    `}async _addLink(){let e=this._form,t=this._page(e.page);if(!t)return this._closeSheet();let a=li(e.url);if(!a){this._setForm({error:"Esse link n\xE3o abre. Use um endere\xE7o como https://site.com.br"});return}this._putPage({...t,text:hi(t.text,a,e.name)}),this._queueSave(t.id,0),this._closeSheet(),this._haptic("success"),this._showToast("Link adicionado")}async _copyPage(e){let t=this._page(e);if(t){try{await navigator.clipboard.writeText(t.text),this._showToast("Texto copiado")}catch{this._showToast("N\xE3o consegui copiar")}this._closeSheet()}}_defaultTarget(){let e=this._pad,t=e&&this._block(e.block);if(t&&!t.archived)return t.id;let a=this._blocks().find(o=>this._mine(o))||this._blocks()[0];return a?a.id:null}_addHere(e){return e.name==="shelf"?this._openBlockSheet(null):e.name==="categorias"?this._openCategorySheet(null):this._openNew()}_addLabel(e){return e.name==="shelf"?"Novo bloco":e.name==="categorias"?"Nova categoria":"Adicionar"}async _openNew(e="pick"){let t=this._defaultTarget();if(!t){this._openBlockSheet(null);return}this._releaseImages(),this._importToken=0;let a=this._openSheet("new",{target:t,step:e==="text"?"text":e==="voice"?"voice":"pick",text:"",images:[],result:"",provider:null,error:null,note:null});return e==="voice"&&this.updateComplete.then(()=>this._startVoice()),e==="photos"&&this._pickFiles("photos"),e==="scan"&&this._openCamera(),e==="text"&&this._focusSheetText(),a}_write(){if(this.janela){this._passoEntra(),this._setForm({step:"escrever",result:"",error:null,note:null});return}let e=this._form.target;this._closeSheet(),this._openPage(e,"new")}_focusSheetText(){this.updateComplete.then(()=>{let e=this.renderRoot.querySelector(".sheet textarea");e&&e.focus()})}_pickFiles(e){let t=this.renderRoot.querySelector(e==="scan"?"#mm-scan":"#mm-photos");t&&(t.value="",t.click())}_releaseImages(){let e=this._form;if(e&&e.images)for(let t of e.images)t.url&&URL.revokeObjectURL(t.url)}_isHaAndroid(){return/Home Assistant\//.test(navigator.userAgent)&&/Android/.test(navigator.userAgent)}async _onFiles(e){let t=s=>s.type==="application/pdf"||/\.pdf$/i.test(s.name||""),a=[...e.target.files||[]].filter(s=>!s.type||s.type.startsWith("image/")||t(s)).slice(0,6);if(e.target.value="",a.some(t)&&(a=[a.find(t)]),!a.length)return this._sobraSai();this._sheet!=="new"&&await this._openNew("pick");let o=this._form.step==="review";this._setForm({step:"loading",error:null,loadingText:"Preparando as fotos\u2026",prevStep:o?"review":"pick"});let r=[];for(let s of a)if(t(s)){let{files:n}=await la([s]);n[0]&&r.push({mime:"application/pdf",data:n[0].data,url:"",pdf:!0,nome:n[0].nome})}else r.push(await Ja(s));this._readImages(r,o)}_readImages(e,t){if(this._sheet!=="new"||!e.length)return;t||this._passoEntra();let a=t?[...this._form.images||[],...e]:(this._releaseImages(),e);this._setForm({step:"loading",images:a,prevStep:t?"review":"pick",loadingText:e.some(o=>o.pdf)?"Lendo o PDF com IA\u2026":e.length>1?`Lendo ${e.length} fotos com IA\u2026`:"Lendo a foto com IA\u2026"}),this._runExtract({images:e,appending:t})}async _runExtract({text:e,images:t,appending:a=!1}){let o=this._importToken=Date.now(),r=()=>o===this._importToken&&this._sheet==="new",s=a?(this._form.result||"").trim():"";try{let n=await this.api.extract({text:e,images:t?t.map(({data:c,mime:p})=>({data:c,mime:p})):void 0});if(!r())return;let l=(n.text||"").trim();if(!l){let c=e?"A IA n\xE3o devolveu nada para essa mensagem.":"N\xE3o consegui ler essa foto. Tente mais de perto e com boa luz.";a?this._setForm({step:"review",note:c}):this._setForm({step:e?"text":"pick",error:c});return}this._haptic("success"),this._setForm({step:"review",result:s?`${s}

${l}`:l,provider:n.provider||null,note:null,error:null})}catch(n){if(!r())return;if(e){this._setForm({step:"review",result:e.trim(),provider:"local",note:"A IA n\xE3o respondeu, ent\xE3o mantive o texto como veio."});return}a?this._setForm({step:"review",note:n.message||"Algo deu errado"}):this._setForm({step:"pick",error:n.message||"Algo deu errado"})}}_readText(e){let t=(this._form.text||"").trim();if(!t){this._focusSheetText();return}if(e&&this._aiEff().ready){this._setForm({step:"loading",error:null,note:null,prevStep:this._form.heard?"voice":"text",loadingText:"Organizando com IA\u2026"}),this._runExtract({text:t});return}this._createFromText(t)}async _pasteClipboard(){try{let e=await navigator.clipboard.readText();if(!e)throw new Error("empty");this._setForm({text:e,error:null})}catch{this._focusSheetText(),this._showToast("Toque e segure no campo para colar")}}_createFromText(e){let t=this._form.target;if(!this._block(t)||!e.trim())return;if(this.janela)return this._janelaCriarFolha(t,e);let a=Date.now(),o={id:Ze(),block:t,text:e.trim(),times:[],created:a,updated:a};this._putPage(o),this._queueSave(o.id,0),this._haptic("success"),this._closeSheet(),this._openPage(t,o.id),this._showToast("Folha criada")}async _openCamera(e={}){let t=navigator.mediaDevices,a=!!e.chat;if(!t||!t.getUserMedia){if(a)return this._chatAttach("fotos");this._pickFiles("scan");return}let o=!a&&!!(this._form&&this._form.step==="review");this._cam={status:"starting",shots:[],torch:!1,torchOk:!1,appending:o,chat:a,flash:0};try{history.pushState({...history.state||{},rvCam:!0},"")}catch{}try{let r=await t.getUserMedia({audio:!1,video:{facingMode:{ideal:"environment"},width:{ideal:1920},height:{ideal:1440}}});if(!this._cam){r.getTracks().forEach(c=>c.stop());return}this._stream=r;let s=r.getVideoTracks()[0],n=s&&s.getCapabilities?s.getCapabilities():{};this._cam={...this._cam,status:"live",torchOk:!!n.torch},await this.updateComplete;let l=this.renderRoot.querySelector(".cam video");l&&(l.srcObject=r,l.play().catch(()=>{}))}catch(r){if(!this._cam)return;let s=r&&(r.name==="NotAllowedError"||r.name==="SecurityError");this._cam={...this._cam,status:"error",error:s?"Sem permiss\xE3o para usar a c\xE2mera. Libere a c\xE2mera para o app do Home Assistant nas configura\xE7\xF5es do celular, ou escolha uma foto.":"N\xE3o consegui abrir a c\xE2mera. Voc\xEA pode escolher uma foto da galeria."}}}_stopStream(){this._stream&&this._stream.getTracks().forEach(e=>e.stop()),this._stream=null}_closeCamera(e=!1){if(!this._cam)return;this._stopStream();let t=this._cam.shots||[];if(!this._cam.used)for(let a of t)URL.revokeObjectURL(a.url);this._cam=null,e||this._popEntry("rvCam")}async _toggleTorch(){let e=this._stream&&this._stream.getVideoTracks()[0];if(!e)return;let t=!this._cam.torch;try{await e.applyConstraints({advanced:[{torch:t}]}),this._cam={...this._cam,torch:t}}catch{this._cam={...this._cam,torchOk:!1}}}async _shoot(){let e=this.renderRoot.querySelector(".cam video");if(!e||!e.videoWidth||!this._cam||this._cam.shots.length>=6)return;let t=1800,a=Math.min(1,t/Math.max(e.videoWidth,e.videoHeight)),o=document.createElement("canvas");o.width=Math.round(e.videoWidth*a),o.height=Math.round(e.videoHeight*a),o.getContext("2d").drawImage(e,0,0,o.width,o.height);let r=await new Promise(n=>o.toBlob(n,"image/jpeg",.86));if(!r||!this._cam)return;let s=await Ja(r,t);this._haptic("light"),this._cam={...this._cam,shots:[...this._cam.shots,s],flash:Date.now()}}async _useShots(){if(!this._cam||!this._cam.shots.length)return;let e=this._cam.shots,t=this._cam.appending,a=this._cam.chat;if(this._cam={...this._cam,used:!0},!a&&!t&&this._sheet==="new"&&history.state&&history.state.rvCam&&!history.state.rvStep)return this._closeCamera(!0),this._passoEntra(!0),this._readImages(e,!1);if(this._closeCamera(),this._popping&&await this._popping,a)return this._chatAddShots(e);this._sheet!=="new"&&await this._openNew("pick"),this._readImages(e,t&&this._form.step==="review")}_cameraFallback(){let e=this._cam&&this._cam.appending;if(this._cam&&this._cam.chat)return this._closeCamera(),this._chatAttach("fotos");if(!e&&this._sheet==="new"&&history.state&&history.state.rvCam&&!history.state.rvStep){this._closeCamera(!0);try{history.replaceState({...history.state,rvCam:!1},""),this._sobra=!0}catch{}return this._pickFiles("scan")}this._closeCamera(),e&&this._form&&this._setForm({step:"review"}),this._pickFiles("scan")}render(){if(!this._ready)return d`<div class="root"><div class="app"><main><div class="boot-msg">${this._bootError?d`${m("circle-alert")}<span>Não consegui abrir o MemorIA: ${this._bootError}. Tentando de novo…</span>`:d`<span class="spin">${m("loader-circle")}</span><span>Abrindo o caderno…</span>`}</div></main></div></div>`;let e=this._view(),t=(e.name==="now"||e.name==="block")&&this._pad?this._block(this._pad.block):null,a=t?this._colorOf(t):this._accent(),o=this._dark,r=this._accent(),s=`--rv-accent:${a.fill};--rv-accent-ink:${o?a.fill:a.ink};--rv-accent-soft:${ia(a.fill,o?.18:.14)};--rv-accent-ink-light:${a.ink};--mm-cor-app:${r.fill};`;if(this.janela)return d`<div class="root" style=${s}>
        ${this._renderSheet()} ${this._renderToast()} ${this._renderCamera()}
        <input id="mm-photos" class="sr" type="file" accept="image/*,application/pdf" ?multiple=${!this._isHaAndroid()} tabindex="-1" aria-hidden="true" @change=${l=>this._onFiles(l)} @cancel=${()=>this._sobraSai()} />
        <input id="mm-scan" class="sr" type="file" accept="image/*" capture="environment" tabindex="-1" aria-hidden="true" @change=${l=>this._onFiles(l)} @cancel=${()=>this._sobraSai()} />
      </div>`;let n;return e.name==="block"?n=this._renderBlock(e.id):e.name==="shelf"?n=this._renderShelf():e.name==="search"?n=this._renderSearch():e.name==="more"?n=this._renderMore():e.name==="config"?n=this._renderConfig():e.name==="categorias"?n=this._renderCategories():e.name==="graficos"?n=vi(this,m):e.name==="relatorio"?n=this._renderReport():e.name==="sobre"?n=this._renderAbout():n=this._renderNow(),d`
      <div class="root" style=${s}>
        <div class="app">
          ${!this.env||this.env.topbar?d`<header class="topbar"><div class="title">Memor<b>IA</b></div></header>`:b}
          ${this._online?b:d`<div class="offline">${m("wifi-off")}<span>Sem conexão com o MemorIA. Reconectando…</span></div>`}
          ${this._renderSide(e)}
          <main @touchstart=${l=>this._onSwipeStart(l)} @touchend=${l=>this._onSwipeEnd(l)}>${n}</main>
          ${""}
          ${this._fullOn()?d`<button class="mic-top full-sair" @click=${()=>this._setFull(!1)} aria-label="Sair da tela cheia" title="Sair da tela cheia (Esc)">${m("minimize")}<span class="top-lbl">Sair da tela cheia</span></button>`:b}
          ${this._editing!=null?this._renderWriteBar():this._renderNav(e)}
        </div>
        ${this._renderSheet()} ${this._renderToast()} ${this._renderCamera()}
        <input id="mm-photos" class="sr" type="file" accept="image/*,application/pdf" ?multiple=${!this._isHaAndroid()} tabindex="-1" aria-hidden="true" @change=${l=>this._onFiles(l)} @cancel=${()=>this._sobraSai()} />
        <input id="mm-scan" class="sr" type="file" accept="image/*" capture="environment" tabindex="-1" aria-hidden="true" @change=${l=>this._onFiles(l)} @cancel=${()=>this._sobraSai()} />
        <input id="mm-import" class="sr" type="file" accept=".zip,.json,application/zip,application/x-zip-compressed,application/json" tabindex="-1" aria-hidden="true" @change=${l=>this._onImportFile(l)} />
      </div>
    `}_marca(e){return d`<button type="button" class="${e} marca" tabindex="-1" aria-label="Ir para o Agora" title="Agora" @click=${()=>this._goTab("")}>${gs()}Memor<span>IA</span></button>`}_renderSide(e){let t=this._shelfWho(),a=this._blocks().filter(c=>this._ofWho(c,t)),o=me((this._sideQ||"").trim()),r=o?a.filter(c=>me(c.name).includes(o)||this._pagesOf(c.id).some(p=>me(be(p.text)).includes(o))):a,s=e.name==="block"&&a.some(c=>c.id===e.id),n=e.name==="block"?s?"":"shelf":e.name==="graficos"?"graficos":e.name==="relatorio"?"relatorio":Mt.includes(e.name)?"more":e.name,l=(c,p,h,u)=>d`<button class="side-link" data-caminho=${p||"/"} aria-current=${n===c?"page":"false"} @click=${()=>this._goTab(p)}>${m(u)}<span>${h}</span></button>`;return d`<aside class="side" aria-label="Navegação">
      ${this._marca("side-brand")}
      <div class="side-nav">
        ${l("now","","Agora","clock-3")} ${l("search","/buscar","Buscar","search")}
        ${l("shelf","/blocos","Blocos","library")}
        ${l("graficos","/graficos","Gr\xE1ficos","chart-column")}
        ${l("relatorio","/relatorio","Relat\xF3rio","clipboard-list")}
        ${l("more","/mais","Mais","ellipsis")}
      </div>
      ${a.length?d`<div class="side-h"><span>Blocos</span><small>${a.length}</small></div>
            ${b}
            <label class="side-busca">${m("search")}<input type="search" placeholder="Procurar" aria-label="Procurar nos blocos" .value=${this._sideQ||""} @input=${c=>this._sideQ=c.target.value} /></label>
            <div class="side-lists">
              ${r.length?b:d`<p class="side-vazio">Nenhum bloco com isso.</p>`}
              ${Ke(r,c=>c.id,c=>d`<button class="side-list" data-caminho=${`/bloco/${c.id}`} aria-current=${e.name==="block"&&e.id===c.id?"page":"false"} style=${this._cv(c)} @click=${()=>this._sideOpen(c.id)}>
                  <span class="side-tile">${m("notebook")}</span><span class="sl-name">${c.name}</span><span class="sl-num">${this._pagesOf(c.id).length||""}</span>
                </button>`)}
            </div>`:b}
      <div class="side-foot">MemorIA${this._version?` ${this._version}`:""}</div>
    </aside>`}_olharHaPath(){if(window.parent===window)return;let e=null;window.addEventListener("message",t=>{if(t.source!==window.parent||t.origin&&t.origin!==location.origin||!t.data||t.data.type!=="home-assistant/properties")return;let a=String(t.data.route&&t.data.route.path||"").replace(/\/+$/,"");if(a===e||(e=a,!a))return;let o=/^\/bloco\/([a-z0-9]+)$/i.exec(a);if(o)return this._sideOpen(o[1]);let r=/^\/novo\/([a-z_]{1,20})$/.exec(a);if(r)return this._abrirNovo(r[1]);let s=a==="/agora"?"":/^\/(blocos|buscar|mais|categorias|graficos|relatorio|sobre|config(\/(integracoes|dados|aparencia|opcoes))?)$/.test(a)?a:null;s!==null&&s!==this._path&&this._go(s)});try{window.parent.postMessage({type:"home-assistant/subscribe-properties"},"*")}catch{}}_abridorDe(e){switch(e){case"folha":return()=>this._openNew();case"bloco":return()=>this._openBlockSheet(null);case"categoria":return this._catsOn()?()=>this._openCategorySheet(null):null;default:return null}}_abrirNovo(e){if(!this._ready){this._novoDepois=e;return}let t=this._abridorDe(e);t&&(this._closeSheet(),t())}async _janelaAbrir(){this._janelaEst||(this._janelaEst={tipo:this.janela.tipo,aberta:!1,fim:!1});let e=this._janelaEst;if(e.aberta||e.fim)return;let t=this._abridorDe(e.tipo);if(!t)return this._janelaFim({novo:"fechou",tipo:e.tipo,erro:"tipo"});e.aberta=!0,await t(),await this.updateComplete,e.fim||oo({novo:"pronto",tipo:e.tipo})}_janelaFim(e){let t=this._janelaEst||(this._janelaEst={tipo:this.janela.tipo,aberta:!1,fim:!1});t.fim||(t.fim=!0,oo(e),this.requestUpdate())}_janelaSalvou(e){this.janela&&this._janelaFim({novo:"salvo",tipo:this.janela.tipo,...e?{nome:String(e).slice(0,80)}:{}})}async _janelaCriarFolha(e,t){if(this._form.busy)return;this._setForm({busy:!0});let a=Date.now(),o={id:Ze(),block:e,text:t.trim(),times:[],created:a,updated:a};try{let r=await this.api.savePage({id:o.id,block:e,text:o.text,created:a});this._base.set(o.id,r.updated),this._putPage({...o,...r}),this._haptic("success"),this._janelaSalvou(Ce(be(o.text))||"Folha"),this._closeSheet()}catch(r){this._sheet==="new"&&this._setForm({busy:!1}),this._showToast(`N\xE3o consegui salvar a folha: ${r.message}`)}}async _janelaFechar(){let e=this._janelaEst;if(!(!this.janela||e&&e.fim)){if(!e||!e.aberta||!this._sheet)return this._janelaFim({novo:"fechou",tipo:this.janela.tipo});if(this._sair&&this._mudou())return this._sairDescartar();this._cam&&this._closeCamera(),this._parentSheet&&await this._popEntry("rvSub"),this._fechar()}}_sideOpen(e){let t=this._view();t.name==="block"&&t.id===e||(this._closeSheet(),this._openAt={block:e,page:null},this._go(`/bloco/${e}`,t.name==="block"))}_renderNav(e){let t=(a,o,r,s)=>d`
      <button class="tab ${a.includes(e.name)?"on":""}" @click=${()=>this._goTab(o)} aria-label=${r}>${m(s)}<span>${r}</span></button>
    `;return d`
      <nav>
        <div class="tabs">
          ${t(["now"],"","Agora","clock-3")} ${t(["search"],"/buscar","Buscar","search")}
          <button class="tab fab" @click=${()=>this._addHere(e)} aria-label=${this._addLabel(e)}>
            <span class="pill">${m("plus")}</span>
          </button>
          ${t(["shelf","block"],"/blocos","Blocos","library")} ${t(["more",...Mt],"/mais","Mais","ellipsis")}
        </div>
        ${this._full&&this._wide?d`<button class="full-exit" @click=${()=>this._setFull(!1)}>${m("minimize")}<span>Sair da tela cheia</span></button>`:b}
      </nav>
    `}_renderAddTop(){let e=this._view();return d`<button class="btn nova add-top" aria-label=${this._addLabel(e)} @click=${()=>this._addHere(e)}>${m("plus")}Adicionar</button>`}_renderHead(e,t,a=!1,o=!1,r="",s=!1,n=b){let l=this._userName(),c=this._online?t&&t.extra?t:null:{text:"Reconectando ao MemorIA\u2026",tone:"off"};return d`<header class="brand-head">
      <div class="head-row"><p class="eyebrow">${this._marca("brand")}${l?d`<span class="sep"> · </span>Olá, ${l}`:""}</p><div class="top-acts">${this._renderChatBtn()}${this._renderMicBtn()}${s?this._renderFullBtn():b}${this._renderAddTop()}</div></div>
      ${a?d`<button class="uplink" @click=${()=>this._toMenu()}>${m("chevron-left")}Mais</button>`:b}
      ${n!==b?d`<div class="title-row"><h1 class="page-title ${o?"fit-title":""}"><span class="mais-ic page-ic" aria-hidden="true">${m(Is[r||e]||"notebook")}</span>${e}</h1>${n}</div>`:d`<h1 class="page-title ${o?"fit-title":""}"><span class="mais-ic page-ic" aria-hidden="true">${m(Is[r||e]||"notebook")}</span>${e}</h1>`}
      ${c?d`<p class="status"><span class="dot ${c.tone||""}" aria-hidden="true"></span><span>${c.text}</span>${c.extra||b}</p>`:b}
    </header>`}_renderNowEmpty(e,t,a,o=!1){return d`<section class="page">
      ${this._renderHead("Agora",e,!1,!1,"",!0)}
      <div class="panel now-empty"><div class="empty"><div class="em-icon">${m(o?"notebook-pen":"calendar-clock")}</div><h3>${t}</h3>${a}</div></div>
      <div class="sheet-actions" style="padding:0">
        ${o?d`<button class="btn outline" @click=${()=>this._pickImport()}>${m("upload")}Importar backup</button>`:d`<button class="btn outline" @click=${()=>this._goTab("/blocos")}>${m("library")}Ver blocos</button>`}
        <button class="btn nova" @click=${()=>this._openBlockSheet(null)}>${m("plus")}Novo bloco</button>
      </div>
    </section>`}_othersTimed(){let e=t=>(t.periods||[]).length||(t.times||[]).length||this._pagesOf(t.id).some(a=>(a.times||[]).length);return this._blocks().filter(t=>t.owner&&!this._mine(t)&&e(t))}_renderNow(){let{entries:e,min:t,cur:a}=this._slot(),o=this._pad,r=o?this._block(o.block):null;if(!r){if(!this._data.blocks.length)return this._renderNowEmpty(null,"Comece um bloco",d`<p>Crie um bloco de anotações e escolha quando ele abre sozinho: de manhã, à tarde, à noite ou num horário exato.</p>`,!0);if(!this._blocks().some(v=>this._mine(v)))return this._renderNowEmpty(null,"Nada para agora",d`<p>Os blocos arquivados e os de outras pessoas ficam em Blocos.</p>`);if(e.length&&!a)return d`<section class="page">
          ${this._renderHead("Agora",null,!1,!1,"",!0)}
          ${this._renderTline(La(e,t,Es),null)}
          <div class="panel now-empty now-idle"><div class="empty"><div class="em-icon">${m("calendar-clock")}</div><h3>Nada agora</h3><p>Toque num horário para espiar.</p></div></div>
        </section>`;let p=qt(Oe(t,ye(this._data))),h=this._othersTimed(),u=h.length===1?`${te(h[0].name,30)} \xE9 de ${h[0].owner}: s\xF3 abre no Agora de ${h[0].owner}.`:h.length?`Os blocos de outras pessoas (${h.slice(0,3).map(v=>te(v.name,24)).join(", ")}${h.length>3?"\u2026":""}) s\xF3 abrem no Agora delas.`:"";return this._renderNowEmpty({text:p.label,tone:"off"},"Nada com hor\xE1rio",d`<p>Um bloco ou uma folha com horário abre aqui sozinho. Escolha o horário na tela do bloco ou no ⋯ da folha.</p>${u?d`<p class="now-whose">${u}</p>`:b}`)}let s=qt(Oe(t,ye(this._data))),n=La(e,t,Es),l=this._peek||a,c;return this._peek?c={text:`Espiando ${ot(this._peek.min)}`,tone:"off",extra:d`<button class="text-btn now-btn" @click=${()=>this._backToNow()}>${m("clock-3")}Voltar para agora</button>`}:a?c=null:c={text:s.label,tone:"off"},d`
      <section class="page">
        ${this._renderHead(r.name,c,!1,!0,"Agora",!0)}
        ${this._renderTline(n,a)}
        ${l&&l.entries.length>1?d`<div class="switcher">
              ${l.entries.map(p=>{let h=this._block(p.block);if(!h)return b;let u=this._keyOf(this._pickIn(l))===this._keyOf(p);return d`<button class="pick list ${u?"on":""}" style=${this._cv(h)} @click=${()=>this._choose(p)}><span class="dot"></span><span>${te(h.name,20)}${p.page?" \xB7 trecho":""}</span></button>`})}
            </div>`:b}
        ${this._renderPad()}
      </section>
    `}_renderTline(e,t){let a=e.filter(o=>this._block(o.main.block));return a.length?d`<div class="tline" role="list" aria-label="Agora e a seguir">
      ${a.map((o,r)=>{let s=this._block(o.main.block),n=t&&o.min===t.min&&!this._peek,l=this._peek&&this._peek.min===o.min,c=o.main.kind==="page"?"pin":o.main.kind==="period"?qt(o.main.period).icon:"clock";return d`${r?d`<span class="tseta" aria-hidden="true">${m("chevron-right")}</span>`:b}<button class="tchip ${n?"on":""} ${l?"peek":""}" role="listitem" style=${this._cv(s)} @click=${()=>this._peekAt(o)} aria-label="${ot(o.min)} ${s.name}">
          ${m(c)}<b>${ot(o.min)}</b><span class="dot"></span><span>${te(s.name,18)}${o.entries.length>1?` +${o.entries.length-1}`:""}</span>
        </button>`})}
    </div>`:b}_renderPad(e={}){let t=this._pad,a=t&&this._block(t.block);if(!a)return b;let o=this._pagesOf(a.id),r=t.page!=="new"?this._page(t.page):null,s=r?o.indexOf(r):o.length,n=o.length+(r?0:1),l=this._app("hand",!0),c=r&&s===o.length-1,p=r&&!(c&&!r.text.trim()),h=this._fullOn(),u=!!r&&(h||this._editing!==r.id&&(ja(r.text)||Va(r.text)||kt(r.text))),v=!h&&!!r&&this._editing===r.id,g=`Folha ${s+1} de ${n} do bloco ${a.name}`,f=this._spread(),k=this._roll(),q=f?this._splitOf(r,u):null,A=h&&!!r&&o.length>1,$=s>0||A?d`<button class="edge prev" @click=${()=>this._flip(-1)} aria-label=${s>0?"Folha anterior":"\xDAltima folha"}><span class="hint">${m("chevron-left")}</span></button>`:b,M=A?d`<button class="edge next" @click=${()=>this._flip(1)} aria-label=${c?"Primeira folha":"Pr\xF3xima folha"}><span class="hint">${m("chevron-right")}</span></button>`:p&&!h?d`<button class="edge next ${c?"new":""}" @click=${()=>this._flip(1)} aria-label=${c?"Virar para uma folha nova":"Pr\xF3xima folha"}><span class="hint">${m(c?"plus":"chevron-right")}</span></button>`:b,E=(U,Y,y,T)=>d`
      ${u?this._renderInkView(r,l,g,U,Y,y):b}
      <textarea
        class="ink ${l?"":"normal"} ${u?"behind":""} ${v&&kt(U)?"live":""}"
        data-size="off"
        data-part=${T}
        @scroll=${P=>this._syncMirror(P.target)}
        .value=${Uo(U)}
        placeholder=${r||T==="r"?"":s===0?"Escreva a primeira folha deste bloco\u2026":"Folha nova. Escreva aqui\u2026"}
        spellcheck="true"
        aria-label=${T==="r"?`${g}, continua\xE7\xE3o`:g}
        @input=${P=>this._onInk(P)}
        @beforeinput=${P=>this._onBeforeInk(P)}
        @keydown=${P=>q&&this._inkKeys(P)}
        ?readonly=${h}
        tabindex=${h?"-1":"0"}
        @focus=${P=>h?P.target.blur():(this._editing=t.page,this._writing(!0))}
        @blur=${()=>{this._editing=null,this._wpop="",this._writing(!1),r&&this._saving.has(r.id)&&this._flushSave(r.id),setTimeout(()=>this._tick(),400)}}
      ></textarea>
      ${v&&kt(U)?this._renderMirror(U,l):b}
    `,C=this._renderLeafTop({created:r?r.created:null,times:r?r.times:[],num:s+1,total:n},!!r&&!h,!h,this._editing!=null&&this._editing===t.page),N=q?[d`<div class="leaf ${a.paper} left">
            ${C}${E(q.left,0,0,"l")}${this._renderMeasure(r,l,u)}${$}
          </div>`,d`<div class="leaf ${a.paper} right">
            <div class="leaf-top"></div>
            ${q.right!=null?E(q.right,q.left.length+1,q.L,"r"):d`<div class="ink blank" @click=${()=>!h&&this._inkReady()}></div>`}${M}
          </div>`]:[d`<div class="leaf ${a.paper} ${k?"on":""}" data-pid=${r?r.id:"new"}>
            ${C}${E(r?r.text:"",0,0,"")}${k?b:d`${$}${M}`}
          </div>`];if(k){let U=e.tall?o:r?[r]:[],Y=(y,T)=>d`<div class="leaf ${a.paper}" data-pid=${y.id}>
        ${this._renderLeafTop({created:y.created,times:y.times,num:T+1,total:o.length+(r?0:1)},!0,!1,!1,y.id)}
        <div class="ink ink-view still ${l?"":"normal"}" role="button" tabindex="0" aria-label=${`Folha ${T+1} de ${o.length} do bloco ${a.name}`}
          @click=${P=>!P.target.closest("a")&&this._rollOpen(a.id,y.id)}
          @keydown=${P=>(P.key==="Enter"||P.key===" ")&&(P.preventDefault(),this._rollOpen(a.id,y.id))}>${this._inkParts(y.text)}</div>
      </div>`;return d`<div class="pad roll ${e.tall?"tall":""}" style=${this._cv(a)}>
        ${U.map((y,T)=>r&&y.id===r.id?N[0]:Y(y,e.tall?T:s))}
        ${r?b:N[0]}
        ${e.tall&&r&&!h?d`<button class="btn nova roll-new" @click=${()=>this._openPage(a.id,"new")}>${m("plus")}Nova folha</button>`:b}
      </div>`}return d`
      <div class="pad ${e.tall?"tall":""} ${f?"spread":""}" style=${this._cv(a)} @touchstart=${U=>this._touchStart(U)} @touchend=${U=>this._touchEnd(U)}>
        <div class="pad-cover"></div>
        <div class="pad-stack"></div>
        ${N}
        <div class="spiral" aria-hidden="true">${wn}</div>
        ${this._turn&&!f?d`<div class="turn ${this._turn.dir}" aria-hidden="true">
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
`:""}`)}</div>`}_rollOpen(e,t){let a=this.renderRoot.querySelector("main"),o=a?a.scrollTop:0;this._setPad({block:e,page:t}),this.updateComplete.then(()=>a&&(a.scrollTop=o))}_fitPad(){let e=this.renderRoot,t=e&&e.querySelector&&e.querySelector("main"),a=t&&t.querySelector(".pad");if(!a)return;if(this._view().name!=="block"||this._fullOn()||this._roll()||!a.closest(".page")){a.style.getPropertyValue("--page-h")&&a.style.removeProperty("--page-h");return}let o=a.closest(".page"),r=300;a.style.setProperty("--page-h",`${r}px`);let s=getComputedStyle(t),n=o.offsetHeight-r+(parseFloat(s.paddingTop)||0)+(parseFloat(s.paddingBottom)||0),l=Math.floor(t.clientHeight-n-1);a.style.setProperty("--page-h",`${Math.max(170,l)}px`)}_measureSplit(){let e=this.renderRoot.querySelector(".pad.spread .leaf.left"),t=e&&e.querySelector(".measure"),a=this._pad;if(!t||!a)return;let o=e.querySelector(".ink-view:not(.measure)")||e.querySelector("textarea.ink"),r=a.page!=="new"?this._page(a.page):null,s=!!o&&o.classList.contains("ink-view"),n=`${r?r.id:"new"}|${s?"v":"e"}`,l=o.getBoundingClientRect().top+o.clientHeight+.5,c=[...t.querySelectorAll(".ln")],p=0;for(let q of c){let A=q.getClientRects();if((A.length?A[A.length-1].bottom:0)>l)break;p++}if(p=Math.max(1,p),!this._split||this._split.key!==n||this._split.L!==p){this._split={key:n,L:p},this.requestUpdate();return}let h=this._caretAbs;if(this._caretAbs=null,h==null)return;let u=[...this.renderRoot.querySelectorAll(".pad.spread textarea.ink")],v=this.renderRoot.activeElement;if(!u.length||v&&!u.includes(v))return;let g=u[0],f=h<=g.value.length||u.length<2?g:u[1],k=f===g?Math.min(h,g.value.length):Math.min(h-g.value.length-1,f.value.length);this.renderRoot.activeElement!==f&&f.focus({preventScroll:!0}),(f.selectionStart!==k||f.selectionEnd!==k)&&f.setSelectionRange(k,k),f!==g&&this._scrollToCaret(f,k)}_spreadText(){let e=[...this.renderRoot.querySelectorAll(".pad.spread textarea.ink")];return e.length?e.map(t=>t.value).join(`
`):null}_absOf(e,t){if(e.dataset.part!=="r")return t;let a=this.renderRoot.querySelector('.pad.spread textarea.ink[data-part="l"]');return(a?a.value.length+1:0)+t}_inkKeys(e){let t=e.target,a=[...this.renderRoot.querySelectorAll(".pad.spread textarea.ink")];if(a.length<2||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;let[o,r]=a,s=t.selectionStart;if(s!==t.selectionEnd)return;let n=(l,c)=>{e.preventDefault(),l.focus({preventScroll:!0}),l.setSelectionRange(c,c),l===r&&this._scrollToCaret(r,c)};if(t===o){let l=o.value.lastIndexOf(`
`)+1;if(e.key==="ArrowRight"&&s===o.value.length)return n(r,0);if(e.key==="ArrowDown"&&s>=l)return n(r,Math.min(s-l,r.value.split(`
`)[0].length));if(e.key==="Delete"&&s===o.value.length)return e.preventDefault(),this._inkPutAbs(`${o.value}${r.value}`,s)}else{let l=r.value.indexOf(`
`)<0?r.value.length:r.value.indexOf(`
`),c=o.value.lastIndexOf(`
`)+1;if(e.key==="ArrowLeft"&&s===0)return n(o,o.value.length);if(e.key==="ArrowUp"&&s<=l)return n(o,Math.min(c+s,o.value.length));if(e.key==="Backspace"&&s===0)return e.preventDefault(),this._inkPutAbs(`${o.value}${r.value}`,o.value.length)}}_inkPutAbs(e,t){this._caretAbs=t,this._onInkText(e),this.requestUpdate()}_inkParts(e,t=!1,a=null,o=null,r=0,s=0){if(!ja(e)&&!Va(e)&&!kt(e))return r?d`<span data-o=${r}>${e}</span>`:e;let n=(u,v)=>st(u,v).map(g=>g.bold||g.big||g.color?d`<span data-o=${g.start} class="fmt ${g.bold?"b":""} ${g.big?"big":""} ${g.color?`c-${g.color}`:""}">${g.text}</span>`:d`<span data-o=${g.start}>${g.text}</span>`),l=(u,v)=>aa(u).map(g=>g.type==="link"?d`<a class="lnk" href=${g.url} target="_blank" rel="noopener noreferrer" title=${g.url} tabindex=${t?"0":"-1"} @click=${f=>this._openLink(f,g.url)}>${m("link")}<span>${g.label}</span></a>`:n(g.text,v+g.start)),c=[],p=r,h=String(e).split(`
`);return h.forEach((u,v)=>{let g=nt(u);if(!g)c.push(l(u,p));else{let f=u.slice(g.len),k=o&&o.has(f.replace(/\s+/g," ").trim())?!g.done:g.done,q=A=>{A.stopPropagation(),a&&a(v+s)};c.push(d`<span class="chk-line ${k?"done":""}"><span data-o=${p}>${g.indent}</span><button class="chk" role="checkbox" aria-checked=${k?"true":"false"} aria-label=${`${k?"Desmarcar":"Marcar como feito"}: ${f.trim()||"item"}`} tabindex=${t?"0":"-1"} @click=${q}>${m("check")}</button>${l(f,p+g.len)}</span>`)}v<h.length-1&&c.push(d`<span data-o=${p+u.length}>\n</span>`),p+=u.length+1}),c}_renderMirror(e,t){return d`<div class="ink ink-mirror ${t?"":"normal"}" aria-hidden="true">${this._renderRuns(e)}</div>`}_renderRuns(e){let t=0;return d`${Gt(e).map(a=>{let o=t;return t+=a.text.length,d`<span data-o=${o} class="${a.mark?"mk":""} ${a.bold?"lb":""} ${a.big&&!a.mark?"lg":""} ${a.color?`lc c-${a.color}`:""}">${a.text}</span>`})}${/\n$/.test(e)?" ":""}`}_syncMirror(e){let t=e&&e.parentElement&&e.parentElement.querySelector(".ink-mirror");t&&t.scrollTop!==e.scrollTop&&(t.scrollTop=e.scrollTop)}_renderInkView(e,t,a,o=e.text,r=0,s=0){let n=this._view().name==="now",l=n?c=>this._markLine(e,c):c=>this._tickLine(e.id,c);return d`<div class="ink ink-view ${t?"":"normal"}" data-escrever role="textbox" aria-readonly="true" aria-label=${a} tabindex="0" @click=${c=>this._editFromView(c,e)} @keydown=${c=>c.key==="Enter"&&!c.target.closest("a, .chk")&&this._editFromView(c,e)}>${this._inkParts(o,!0,l,n?this._marksOf(e.id):null,r,s)}</div>`}_occ(){let{cur:e}=this._slot(),t=this._peek||e;return t?ai(t.min,new Date(this._now),!!e&&t.min===e.min):""}_marksOf(e){let t=(this._data.marks||{})[e],a=this._occ();return new Set(a&&t&&t.at===a?t.lines:[])}async _markLine(e,t){let a=String(e.text||"").split(`
`)[t]||"",o=nt(a),r=o?a.slice(o.len).replace(/\s+/g," ").trim():"",s=this._occ();if(!r||!s)return;let n=this._marksOf(e.id);n.has(r)?n.delete(r):n.add(r);let l=[...n];this._haptic("light");let c=this._data.marks||{},p={...c};l.length?p[e.id]={at:s,lines:l}:delete p[e.id],this._data={...this._data,marks:p};try{await this.api.saveMarks(e.id,s,l)}catch(h){this._data={...this._data,marks:c},this._showToast(`N\xE3o consegui marcar: ${h.message}`)}}_openLink(e,t){e.stopPropagation(),this._haptic("light"),e.currentTarget.href||(e.preventDefault(),window.open(t,"_blank","noopener"))}_offsetAt(e,t){let a=this.renderRoot,o=null,r=0;try{if(e.clientX||e.clientY){if(document.caretPositionFromPoint){let l=document.caretPositionFromPoint(e.clientX,e.clientY,{shadowRoots:[a]});l&&({offsetNode:o,offset:r}=l)}else if(document.caretRangeFromPoint){let l=document.caretRangeFromPoint(e.clientX,e.clientY);l&&({startContainer:o,startOffset:r}=l)}}}catch{o=null}let s=o&&(o.nodeType===3?o.parentElement:o);if(s&&s.dataset&&s.dataset.o!=null&&o.nodeType===3)return Math.min(t.text.length,Number(s.dataset.o)+r);let n=e.target&&e.target.closest&&e.target.closest("[data-o]");return n?Math.min(t.text.length,Number(n.dataset.o)+n.textContent.length):t.text.length}_tickLine(e,t){let a=this._page(e);a&&(this._haptic("light"),this._putPage({...a,text:fi(a.text,t)}),this._queueSave(e,300))}_inkReady(){let e=[...this.renderRoot.querySelectorAll(".pad textarea.ink")];if(!e.length)return null;let t=e.find(o=>o===this.renderRoot.activeElement);if(t)return t;let a=e[e.length-1];return a.focus({preventScroll:!0}),a.setSelectionRange(a.value.length,a.value.length),a}_inkSet(e,t,a){e.value=t,e.setSelectionRange(a,a),e.dispatchEvent(new Event("input",{bubbles:!0,composed:!0})),this.updateComplete.then(()=>this._scrollToCaret(e,a))}_inkCheck(){let e=[...this.renderRoot.querySelectorAll(".pad textarea.ink")].includes(this.renderRoot.activeElement),t=this._inkReady();if(!t)return;this._haptic("light");let a=t.value;if(!e&&a.trim()&&!/\n[ \t]*$/.test(a)){let c=`${/\n$/.test(a)||!a?"":`
`}${St} `;return this._inkSet(t,a+c,a.length+c.length)}let o=t.selectionStart,r=a.lastIndexOf(`
`,o-1)+1,s=nt(a.slice(r));if(s)return this._inkSet(t,a.slice(0,r)+s.indent+a.slice(r+s.len),Math.max(r+s.indent.length,o-(s.len-s.indent.length)));let n=/^[ \t]*/.exec(a.slice(r))[0],l=r+n.length;this._inkSet(t,`${a.slice(0,l)}${St} ${a.slice(l)}`,o+2)}_onBeforeInk(e){if(e.inputType!=="insertLineBreak"&&e.inputType!=="insertParagraph"&&!(e.inputType==="insertText"&&e.data===`
`))return;let t=e.target,a=t.value,o=t.selectionStart;if(o!==t.selectionEnd)return;let r=a.lastIndexOf(`
`,o-1)+1,s=nt(a.slice(r));if(!s||o<r+s.len)return;let n=a.indexOf(`
`,o);if(n<0&&(n=a.length),e.preventDefault(),!a.slice(r+s.len,n).trim())return this._inkSet(t,a.slice(0,r)+s.indent+a.slice(n),r+s.indent.length);let l=`
${s.indent}${St} `;this._inkSet(t,a.slice(0,o)+l+a.slice(o),o+l.length)}_inkDone(){let e=[...this.renderRoot.querySelectorAll(".pad textarea.ink")].find(t=>t===this.renderRoot.activeElement)||this.renderRoot.querySelector("textarea.ink");e&&(this._haptic("light"),e.blur())}_editFromView(e,t){if(e.target.closest&&e.target.closest("a, .chk")||this._fullOn())return;let a=this._offsetAt(e,t),o=[...this.renderRoot.querySelectorAll(".pad textarea.ink")];if(!o.length)return;let r=o.length>1&&a>o[0].value.length,s=r?o[1]:o[0],n=r?a-o[0].value.length-1:a;(o.length>1||this._spread())&&(this._caretAbs=a),s.focus({preventScroll:!0}),s.setSelectionRange(n,n),this.updateComplete.then(()=>{this.renderRoot.activeElement===s&&(s.setSelectionRange(n,n),this._scrollToCaret(s,n))})}_scrollToCaret(e,t){let a=getComputedStyle(e),o=document.createElement("div");for(let n of["fontFamily","fontSize","fontWeight","lineHeight","letterSpacing","paddingTop","paddingRight","paddingBottom","paddingLeft"])o.style[n]=a[n];Object.assign(o.style,{position:"absolute",visibility:"hidden",left:"-9999px",top:"0",width:`${e.clientWidth}px`,whiteSpace:"pre-wrap",overflowWrap:"anywhere",boxSizing:"border-box"}),o.textContent=e.value.slice(0,t);let r=document.createElement("span");r.textContent="\u200B",o.appendChild(r),this.renderRoot.appendChild(o);let s=r.offsetTop;o.remove(),(s<e.scrollTop||s>e.scrollTop+e.clientHeight-40)&&(e.scrollTop=Math.max(0,s-e.clientHeight/3))}_renderLeafTop(e,t,a=!1,o=!1,r=null){let s=n=>n.preventDefault();return d`<div class="leaf-top">
      <span class="when">${e.created?Ya(e.created,new Date(this._now)):"folha nova"}</span>
      ${(e.times||[]).length?d`<span class="pin">${m("clock")}${e.times.join(" \xB7 ")}</span>`:b}
      <span class="num">${e.num}/${e.total}</span>
      ${t?d`<button class="icon-btn" @click=${()=>this._openPageMenu(r)} aria-label="Opções da folha">${m("ellipsis")}</button>`:d`<span class="icon-btn ghost"></span>`}
    </div>`}_renderWriteBar(){let e=r=>{r.preventDefault();let s=this.renderRoot.querySelector("textarea.ink");s&&(this._selDown={s:s.selectionStart,e:s.selectionEnd,v:s.value})},t=this._wpop||"",a=r=>{this._haptic("light"),this._wpop=t===r?"":r,this.requestUpdate()},o=(r,s,n,l)=>d`<button type="button" class="wbtn ${l?"on":""}" @pointerdown=${e} @mousedown=${e} @click=${n} aria-label=${r} title=${r} aria-expanded=${l==null?b:l?"true":"false"}>${m(s)}</button>`;return d`<nav class="write" aria-label="Escrever">
      ${t==="cor"?d`<div class="wpop" role="toolbar" aria-label="Cor">
            ${Xe.map(r=>{let s=re(r),n=s?s.label:r;return d`<button type="button" class="fmt-c c-${r}" @pointerdown=${e} @mousedown=${e} @click=${()=>this._inkFormat(r)} aria-label=${n} title=${n}><span></span></button>`})}
            <button type="button" class="fmt-x" @pointerdown=${e} @mousedown=${e} @click=${()=>this._inkFormat("sem-cor")} aria-label="Sem cor" title="Sem cor">${m("eraser")}</button>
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
        <button type="button" class="ink-done" @pointerdown=${e} @mousedown=${e} @click=${()=>this._inkDone()}>${m("check")}Pronto</button>
      </div>
    </nav>`}_emojis(){let e=(Z.get(no,[])||[]).filter(t=>typeof t=="string"&&t.length<=16);return[...new Set([...e,...An])].slice(0,24)}_inkEmoji(e){let t=this._inkReady();if(!t)return;this._haptic("light");let a=t.selectionStart,o=t.selectionEnd;this._inkSet(t,t.value.slice(0,a)+e+t.value.slice(o),a+e.length),Z.set(no,[e,...(Z.get(no,[])||[]).filter(r=>r!==e)].slice(0,8))}_writing(e){clearInterval(this._kbTimer),this.toggleAttribute("writing",e);let t=()=>this._fitPad();if(!e){let o=this._kb;this._kb=0,this.style.removeProperty("--kb"),o&&t();return}let a=()=>{let o=Mn();o!==(this._kb||0)&&(this._kb=o,o?this.style.setProperty("--kb",`${o}px`):this.style.removeProperty("--kb"),t())};a(),this._kbTimer=setInterval(a,250)}_inkFormat(e){let t=this._inkReady();if(!t)return;this._haptic("light");let a=t.selectionStart,o=t.selectionEnd,r=this._selDown;this._selDown=null,a===o&&r&&r.s!==r.e&&r.v===t.value&&([a,o]=[r.s,r.e]);let s=a===o?ri(t.value,a,e):it(t.value,a,o,e);(Xe.includes(e)||e==="sem-cor")&&(this._wpop="",this.requestUpdate()),s.text!==t.value&&(t.value=s.text,t.setSelectionRange(s.s,s.e),t.dispatchEvent(new Event("input",{bubbles:!0,composed:!0})))}_shelfCat(){if(!this._catsOn())return"";let e=Z.get(Ct,"")||"";return e==="sem"?this._cats().length&&this._allBlocks().some(t=>!this._cat(t.category))?"sem":"":this._cat(e)?e:""}_setShelfCat(e,t=Ct){this._haptic("light"),Z.set(t,e),this.requestUpdate()}_searchCat(){if(!this._catsOn())return"";let e=Z.get(Fs,"")||"";return e==="sem"?this._cats().length&&this._allBlocks().some(t=>!this._cat(t.category))?"sem":"":this._cat(e)?e:""}_renderCatChips(e,t){let a=this._catsOn()?this._cats():[];if(!a.length)return b;let o=this._allBlocks().some(s=>!this._cat(s.category)),r=(s,n,l=null,c="")=>d`<button class="pick ${l?"list":""} ${e===s?"on":""}" style=${l?Ne(re(l.color)||re("grafite"),this._dark):""} aria-pressed=${e===s?"true":"false"} @click=${()=>this._setShelfCat(s,t)}>${l?d`<span class="dot"></span>`:m(c)}<span>${n}</span></button>`;return d`<div class="chip-row cat-filter" role="group" aria-label="Categoria"><div class="chip-track" style=${Us(1+a.length+(o?1:0))}>
        ${r("","Todos",null,"layers")} ${a.map(s=>r(s.id,te(s.name,22),s))} ${o?r("sem","Sem categoria",null,"x"):b}
      </div></div>`}_whoNames(){let e=[],t=a=>a&&!e.some(o=>$e(o,a))&&e.push(a);t(this._me());for(let a of this._people||[])t(a);for(let a of this._allBlocks())t(yt(a.owner||""));return e}_whoOn(){return this._ownersOn()&&(this._whoNames().length>1||this._allBlocks().some(e=>e.owner))}_novoDono(){if(!this._whoOn()||this._view().name!=="shelf")return"";let e=Z.get(ma,"")||"";return e&&e!=="*"&&this._whoNames().find(t=>$e(t,e))||""}_shelfWho(e=ma){if(!this._whoOn())return"*";let t=Z.get(e,"")||"";if(t==="*")return"*";let a=t&&this._whoNames().find(o=>$e(o,t));return a||this._me()||"*"}_setShelfWho(e,t=ma){this._haptic("light"),Z.set(t,e===this._me()?"":e),this.requestUpdate()}_ofWho(e,t){return t==="*"||!e.owner||$e(e.owner,t)}_renderWhoChips(e,t){return this._whoOn()?d`<div class="chip-row who-filter" role="radiogroup" aria-label="De quem"><div class="chip-track" style=${Us(this._whoNames().length+1)}>
      ${[...this._whoNames(),"*"].map(a=>{let o=a==="*"?e==="*":e!=="*"&&$e(e,a);return d`<button class="pick ${o?"on":""}" role="radio" aria-checked=${o?"true":"false"} @click=${()=>this._setShelfWho(a,t)}>${m(a==="*"?"users":"user-round")}<span>${a==="*"?"Todos":te(a,18)}</span></button>`})}
    </div></div>`:b}_shelfList(){return Z.get(Os,"")==="lista"}_setShelfView(e){e!==this._shelfList()&&(this._haptic("light"),Z.set(Os,e?"lista":""),this.requestUpdate())}_renderShelf(){let e=this._allBlocks(),t=this._shelfCat(),a=this._shelfWho(),o=f=>this._casa("blocos",f.name,(this._cat(f.category)||{}).name||"",this._owner(f)||""),r=f=>this._ofWho(f,a)&&(!t||(t==="sem"?!this._cat(f.category):f.category===t))&&o(f),s=this._blocks().filter(r),n=e.filter(f=>f.archived&&r(f)).sort((f,k)=>k.archived-f.archived),l=Na(this._schedule()),c=(Z.get(Et,[])||[]).includes("seu-dia"),{min:p,cur:h}=this._slot(),u=this._shelfAgrupar(),v=this._shelfComo(u),g=d`<button type="button" class="dobrar-tudo" data-cabecas=".shelf-grp > .grp-h" data-escopo=".page" data-min="1" hidden></button>`;return d`
      <section class="page">
        ${this._renderHead("Blocos",null)}
        ${e.length?this._buscaCampo("blocos","Procurar bloco",!s.length&&!n.length,"Nenhum bloco com isso.",g):b}
        ${e.length?d`<div class="panel alto-lista">
              ${this._whoOn()||this._catsOn()&&this._cats().length?this._renderFiltros("blocos-filtros",Sn,this._filtrosVal(a,t)||"Todos os blocos",d`${this._renderWhoChips(a,ma)}${this._renderCatChips(t,Ct)}`):b}
              ${this._renderAgrupar(u,v)}
            </div>`:b}
        ${v?this._renderShelfGroups(s,v):this._shelfList()?this._renderShelfList(s,!e.length):this._renderCovers(s,!e.length)}
        ${n.length?this._renderArchived(n):b}
        ${""}
        ${l.length?d`<section class="shelf-grp seu-dia ${c?"shut":""}" data-grupo="seu-dia">
              <button type="button" class="grp-h" tabindex="-1" aria-expanded=${c?"false":"true"} @click=${()=>{let f=new Set(Z.get(Et,[])||[]);f.has("seu-dia")?f.delete("seu-dia"):f.add("seu-dia"),Z.set(Et,[...f]),this.requestUpdate()}}><span class="tile">${m("calendar-clock")}</span><b>Seu dia</b><span class="grp-n">${Q(l.reduce((f,k)=>f+k.entries.length,0),"hor\xE1rio","hor\xE1rios")}</span>${m("chevron-down","seta")}</button>
              ${c?b:d`<div class="dia-linhas">${l.map(f=>f.entries.map(k=>{let q=this._block(k.block);if(!q)return b;let A=k.page?this._page(k.page):null,$=k.kind==="period"?`${qt(k.period).label}`:k.kind==="page"?`Trecho: ${te(Ce(be(A&&A.text))||"folha",34)}`:"Hor\xE1rio fixo",M=!!h&&h.min===f.min,E=!M&&f.min<p;return d`<button class="day-row ${M?"on":""} ${E?"passou":""}" style=${this._cv(q)} @click=${()=>this._openPage(q.id,k.page||null)}>
                    <b>${ot(k.min)}</b><span class="dot"></span>
                    <span class="grow"><span class="label">${q.name}</span><span class="hint">${$}</span></span>
                    ${M?d`<span class="now-tag">agora</span>`:E?d`<span class="feito" aria-label="Já passou">${m("check")}</span>`:m("chevron-right")}
                  </button>`}))}</div>`}
            </section>`:b}
      </section>
    `}_shelfAgrupar(){return[...this._catsOn()&&this._cats().length?[["cat","Categoria","tag"]]:[],...this._whoOn()?[["quem","De quem \xE9","user-round"]]:[],...this._invAgrupar(),["hora","Hor\xE1rio","clock"],["nenhum","Nenhum","layout-grid"]]}_invAgrupar(){return[...this._roomsOn()&&this._invRooms().length?[["comodo","C\xF4modo","door-open"]]:[],...this._equipsOn()&&this._invItems().length?[["equip","Equipamento","package"]]:[]]}_shelfComo(e=this._shelfAgrupar()){let t=Z.get(zs,"")||"",a=e.some(([o])=>o===t)?t:e[0][0];return a==="nenhum"?"":a}_renderAgrupar(e,t){let a=t||"nenhum",o=e.length>1,r=this._shelfList(),s=c=>{this._haptic("light"),Z.set(zs,c),this.requestUpdate()},n=(c,p,h,u,v,g)=>{let f=Z.get(p,!1)===!0;return d`<div class="agrupar ${f?"fechado":""}">
        <button type="button" class="agrupar-l" id=${c} tabindex="-1" aria-expanded=${f?"false":"true"} @click=${()=>(Z.set(p,!f),this.requestUpdate())}>${m(h,"lbl-ic")}<span>${u}</span>${f?d`<span class="agrupar-val">· ${v}</span>`:b}${m("chevron-down","seta")}</button>
        ${f?b:g(c)}
      </div>`},l=[[!1,"Capas","layout-grid"],[!0,"Lista","list"]];return d`${o?n("blocos-agrupar",yn,"layers","Agrupar por",(e.find(([c])=>c===a)||e[0])[1],c=>d`<div class="seg agrupar-seg" role="radiogroup" aria-labelledby=${c} style="--n:${e.length}">
            ${e.map(([p,h,u])=>d`<button type="button" class=${a===p?"on":""} role="radio" aria-checked=${a===p?"true":"false"} @click=${()=>s(p)}>${m(u)}<span>${h}</span></button>`)}
          </div>`):b}
      ${n("blocos-ver",kn,"layout-grid","Ver como",r?"Lista":"Capas",c=>d`<div class="seg agrupar-seg ver-seg" role="radiogroup" aria-labelledby=${c} style="--n:2">
          ${l.map(([p,h,u])=>d`<button type="button" class=${r===p?"on":""} role="radio" aria-checked=${r===p?"true":"false"} @click=${()=>this._setShelfView(p)}>${m(u)}<span>${h}</span></button>`)}
        </div>`)}`}_shelfGroups(e,t){let a=new Map,o=(s,n)=>(a.has(s)?a.get(s):a.set(s,[]).get(s)).push(n),r;if(t==="cat"){for(let s of e)o(this._cat(s.category)?s.category:"",s);r=[...this._cats().map(s=>({k:s.id,nome:s.name,ic:"tag",cor:s.color})),{k:"",nome:"Sem categoria",ic:"tag"}]}else if(t==="quem"){let s=this._whoNames();for(let n of e)o(n.owner?s.find(l=>$e(l,n.owner))||yt(n.owner):"",n);r=[...s.map(n=>({k:n,nome:n,ic:"user-round"})),{k:"",nome:"De todos",ic:"users"}]}else if(t==="comodo"){let s=this._invRooms();for(let n of e)o(this._roomsOfBlock(n).find(l=>s.some(c=>c.id===l))||"",n);r=[...s.map(n=>({k:n.id,nome:n.nome,ic:"door-open"})),{k:"",nome:"Sem c\xF4modo",ic:"door-open"}]}else if(t==="equip"){let s=this._invItems();for(let n of e)o((n.equips||[]).find(l=>s.some(c=>c.id===l))||"",n);r=[...s.map(n=>({k:n.id,nome:n.nome,ic:"package"})),{k:"",nome:"Sem equipamento",ic:"package"}]}else{let s=ye(this._data);for(let n of e){let l=new Set(n.periods||[]);for(let p of[...n.times||[],...this._pagesOf(n.id).flatMap(h=>h.times||[])]){let h=qe(p);h!=null&&l.add(Oe(h,s))}let c=ke.filter(p=>l.has(p.id));c.length||o("",n);for(let p of c)o(p.id,n)}r=[...ke.map(n=>({k:n.id,nome:n.label,ic:n.icon})),{k:"",nome:"Sem hor\xE1rio",ic:"notebook"}]}return r.filter(s=>a.has(s.k)).map(s=>({...s,blocks:a.get(s.k)}))}_renderShelfGroups(e,t){let a=new Set(Z.get(Et,[])||[]),o=this._shelfList(),r=s=>{a.has(s)?a.delete(s):a.add(s),Z.set(Et,[...a]),this.requestUpdate()};return d`${this._shelfGroups(e,t).map(s=>{let n=`${t}:${s.k||"-"}`,l=a.has(n),c=s.cor?Ne(re(s.cor)||re("grafite"),this._dark):"";return d`<section class="shelf-grp ${l?"shut":""}" data-grupo=${n}>
          <button type="button" class="grp-h" style=${c} tabindex="-1" aria-expanded=${l?"false":"true"} @click=${()=>r(n)}>
            <span class="tile">${m(s.ic)}</span><b>${s.nome}</b><span class="grp-n">${Q(s.blocks.length,"bloco","blocos")}</span>${m("chevron-down","seta")}
          </button>
          ${l?b:o?this._renderShelfList(s.blocks,!1):this._renderCovers(s.blocks,!1)}
        </section>`})}`}_novoBloco(){return d`<div class="btn-row nova-fim"><button class="btn nova nova-bloco" @click=${()=>this._openBlockSheet(null)}>${m("plus")}Novo bloco</button></div>`}_lapis(e,t){return d`<button type="button" class="lapis ${t}" aria-label="Editar bloco" title="Editar bloco" @click=${a=>{a.stopPropagation(),this._haptic("light"),this._openBlockSheet(e)}}>${m("pencil")}</button>`}_renderCovers(e,t=!0){return d`<div class="shelf">
      ${Ke(e,a=>a.id,a=>{let o=this._pagesOf(a.id).length;return d`<div class="capa" style=${this._cv(a)}>
            <button class="cover" @click=${()=>this._openPage(a.id)} aria-label="Abrir ${a.name}">
              <div class="sticker"><b>${a.name}</b>${this._owner(a)?d`<small><span class="owner">de ${te(this._owner(a),16)}</span></small>`:b}</div>
              <div class="when"><span>${m("notebook-text")}${Q(o,"folha","folhas")}</span></div>
            </button>
            ${this._lapis(a,"na-capa")}
          </div>`})}
    </div>${t?this._novoBloco():b}`}_renderShelfList(e,t=!0){return!e.length&&!t?b:d`<div class="panel shelf-list">
      ${Ke(e,a=>a.id,a=>{let o=this._whenParts(a),r=[Q(this._pagesOf(a.id).length,"folha","folhas"),this._owner(a)?`de ${this._owner(a)}`:"",this._equipNames(a).join(", "),o.length?o.map(s=>s.label).join(" \xB7 "):"Sem hor\xE1rio"].filter(Boolean).join(" \xB7 ");return d`<div class="bl-linha" style=${this._cv(a)}>
            <button class="row block-row" @click=${()=>this._openPage(a.id)} aria-label="Abrir ${a.name}">
              <span class="tile">${m("notebook")}</span>
              <span class="grow"><span class="label">${a.name}</span><span class="hint">${r}</span></span>
              <span class="lapis-lugar"></span>${m("chevron-right","chev")}
            </button>
            ${this._lapis(a,"na-linha")}
          </div>`})}
      ${t?this._novoBloco():b}
    </div>`}_renderArchived(e){let t=this._archOpen;return d`<div class="panel arch-panel">
      <button class="row arch-head ${t?"open":""}" aria-expanded=${t?"true":"false"} @click=${()=>{this._haptic("light"),this._archOpen=!t,this.requestUpdate()}}>
        <span class="tile muted">${m("archive")}</span>
        <span class="grow"><span class="label">Arquivados (${e.length})</span></span>
        ${m("chevron-down","chev")}
      </button>
      ${t?Ke(e,a=>a.id,a=>d`<button class="row arch-row" style=${this._cv(a)} @click=${()=>this._openPage(a.id)} aria-label="Abrir ${a.name} (arquivado)">
              <span class="tile">${m("notebook")}</span>
              <span class="grow"><span class="label">${a.name}</span><span class="hint">${[Q(this._pagesOf(a.id).length,"folha","folhas"),this._owner(a)?`de ${this._owner(a)}`:"",`arquivado ${this._day(a.archived)}`].filter(Boolean).join(" \xB7 ")}</span></span>
              ${m("chevron-right","chev")}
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
            <button class="icon-btn" @click=${()=>this._back()} aria-label="Voltar">${m("chevron-left")}</button>
            ${""}
            <span class="tile dh-ic" style=${this._cv(t)} aria-hidden="true">${m("notebook")}</span>
          <div class="dh-text">
            ${(()=>{let a=[this._catsOn()&&this._cat(t.category)&&this._cat(t.category).name,this._owner(t)?`de ${this._owner(t)}`:""].filter(Boolean).join(" \xB7 ");return a?d`<div class="overline">${a}</div>`:b})()}
            <h1 class="display fit-title">${t.name}</h1>
          </div>
          </div>
        </div>
        ${t.archived?d`<div class="hint-card arch-card"><button type="button" class="arch-txt" title="Ajustes do bloco" @click=${()=>this._openBlockSheet(t)}>${m("archive")}<span>Arquivado ${this._day(t.archived)}. Não abre sozinho.</span></button><button class="text-btn" @click=${()=>this._setArchived(t,!1)}>${m("archive-restore")}Desarquivar</button></div>`:b}
        ${this._renderPad({tall:!0})}
      </section>
    `:d`<section class="page">
        <div class="panel"><div class="empty"><div class="em-icon">${m("circle-alert")}</div><h3>Bloco não encontrado</h3><p>Ele pode ter sido excluído em outro aparelho.</p></div></div>
        <button class="btn outline" style="width:100%" @click=${()=>this._go("/blocos",!0)}>${m("library")}Ver blocos</button>
      </section>`}_spread(){return!this._roll()&&this._wide&&(this._spreadWide||this._fullOn())}_roll(){return this._app("view","caderno")==="rolar"&&!this._fullOn()}_fullOn(){if(!this._full||!this._wide||!this._fullAllowed())return!1;let e=this._view();return e.name==="block"||e.name==="now"}_fullAgora(){this._view().name!=="now"||!this._data||(this._peek=null,this._choice=null,this._setPad(this._nowPad()))}_fullAllowed(){return this._app("full_off",!1)!==!0}_renderFullBtn(){if(!this._wide||!this._fullAllowed())return b;let e=this._full?"Sair da tela cheia":"Tela cheia";return d`<button class="mic-top full-btn ${this._full?"on":""}" @click=${()=>this._setFull(!this._full)} aria-label=${e} title=${e}>${m(this._full?"minimize":"maximize")}<span class="top-lbl">${e}</span></button>`}_setFull(e){if(this._haptic("light"),e){let o=[...this.renderRoot.querySelectorAll(".pad textarea.ink")].find(r=>r===this.renderRoot.activeElement);o&&o.blur()}this._full=e,this._fullAgora();let t=document.documentElement;try{window.frameElement&&(t=window.frameElement)}catch{}let a=t.ownerDocument;this._fsDoc!==a&&(this._fsDoc&&this._fsDoc.removeEventListener("fullscreenchange",this._onFsChange),this._fsDoc=a,a.addEventListener("fullscreenchange",this._onFsChange));try{e&&!a.fullscreenElement&&t.requestFullscreen&&t.requestFullscreen().catch(()=>{}),!e&&a.fullscreenElement&&a.exitFullscreen&&a.exitFullscreen().catch(()=>{})}catch{}}_renderSearch(){let e=this._query.trim(),t=me(e),a=Z.get(Ds,!1)===!0,o=this._shelfWho(Rs),r=this._searchCat(),s=v=>!r||(r==="sem"?!this._cat(v.category):v.category===r),n=this._data.pages.filter(v=>{let g=this._block(v.block);return g&&(a||!g.archived)&&this._ofWho(g,o)&&s(g)}),l=v=>+!!this._block(v.block).archived,c=[];t&&(c=n.filter(v=>me(v.text).includes(t)).sort((v,g)=>l(v)-l(g)||g.updated-v.updated).slice(0,80));let p=this._allBlocks().filter(v=>(a||!v.archived)&&this._ofWho(v,o)&&s(v)&&(!t||me(v.name).includes(t))).sort((v,g)=>+!!v.archived-+!!g.archived),h=this._buscaAgrupar(),u=this._buscaComo(h);return d`
      <section class="page">
        ${this._renderHead("Buscar",null)}
        <div class="busca-linha">
          <label class="search-box">
            ${m("search")}
            <input type="search" placeholder="Procurar" .value=${this._query} @input=${v=>this._query=v.target.value} enterkeyhint="search" aria-label="Procurar nos blocos" />
            ${this._query?d`<button class="icon-btn" style="width:40px;height:40px" @click=${()=>this._query=""} aria-label="Limpar">${m("x")}</button>`:b}
          </label>
          ${""}
          ${this._sel?b:d`<button type="button" class="dobrar-tudo" data-cabecas=".shelf-grp > .grp-h" data-escopo=".page" data-min="1" hidden></button>`}
        </div>
        ${this._renderSearchFilters(o,a,p.length?this._renderBuscaAgrupar(h,u):b)}
        ${p.length?this._renderSearchBlocks(p,e,u):b}
        ${t?this._sel?b:c.length?d`<p class="page-sub" style="margin-top:0">${Q(c.length,"folha encontrada","folhas encontradas")}</p>
                <div class="panel" data-resultados>
                  ${c.map(v=>{let g=this._block(v.block),f=be(v.text),k=Ce(f)||"Folha sem t\xEDtulo";return d`<button class="result" data-resultado style=${this._cv(g)} @click=${()=>this._openPage(g.id,v.id)}>
                      <span class="dot"></span>
                      <span class="r-main">
                        <span class="r-title">${this._highlight(te(k,70),e)}</span>
                        <span class="r-snip">${this._highlight(this._snippet(f,k,t),e)}</span>
                        <span class="r-meta">${g.name}${g.archived?" \xB7 arquivado":""} · ${Ya(v.updated,new Date(this._now))}</span>
                      </span>
                    </button>`})}
                </div>`:p.length?b:d`<div class="panel"><div class="empty"><div class="em-icon">${m("search")}</div><h3>Nada encontrado</h3><p>Nenhuma folha com “${te(e,30)}”.</p></div></div>`:p.length?b:d`<p class="page-sub" style="margin-top:0">Procure qualquer palavra em todas as folhas.</p>`}
        ${this._sel?this._renderSelBar(p):b}
      </section>
    `}_renderSearchFilters(e,t,a=b){let o=this._searchCat(),r=[this._filtrosVal(e,o),t?"Com arquivados":""].filter(Boolean).join(", ")||"Todos os blocos";return d`<div class="panel alto-lista">${this._renderFiltros("filtros",$n,r,d`${this._renderWhoChips(e,Rs)}
        ${this._renderCatChips(o,Fs)}
        <div class="chip-row search-opts"><button class="pick ${t?"on":""}" aria-pressed=${t?"true":"false"} @click=${()=>{this._haptic("light"),Z.set(Ds,!t),this.requestUpdate()}}>${m("archive")}<span>Incluir arquivados</span></button></div>`)}${a}</div>`}_renderFiltros(e,t,a,o){let r=Z.get(t,!1)===!0;return d`<button type="button" class="filters-label" id=${e} tabindex="-1" aria-expanded=${r?"false":"true"} @click=${()=>{this._haptic("light"),Z.set(t,!r),this.requestUpdate()}}>${m("sliders-horizontal","lbl-ic")}<span>Filtros</span>${r&&a?d`<span class="filters-val">· ${a}</span>`:b}</button>
      ${r?b:d`<div class="filtros" role="group" aria-labelledby=${e}>${o}</div>`}`}_filtrosVal(e,t){let a=[];return this._whoOn()&&a.push(e==="*"?"Todos":e),this._catsOn()&&t&&a.push(t==="sem"?"Sem categoria":(this._cat(t)||{}).name||""),a.filter(Boolean).join(", ")}_renderSearchBlocks(e,t,a=""){let o=this._sel,r=this._catsOn()&&this._cats().length>0||this._ownersOn(),s=o?e.filter(h=>o.has(h.id)).length:0,n=s>0&&s===e.length,l=o?d`<div class="sel-head on">
          <button class="icon-btn" @click=${()=>this._selEnd()} aria-label="Cancelar seleção">${m("x")}</button>
          <span class="sel-n">${s?Q(s,"selecionado","selecionados"):"Selecionar"}</span>
          <button class="text-btn" data-sel-all @click=${()=>this._selAll(e,n)}>${m(n?"x":"square-check")}${n?"Nenhum":"Todos"}</button>
        </div>`:d`<div class="sel-head">
          <span class="sel-n">${Q(e.length,"bloco","blocos")}</span>
          ${r?d`<button class="text-btn" data-sel-start @click=${()=>this._selStart()}>${m("list-checks")}Selecionar</button>`:b}
        </div>`,c=h=>d`<div class="panel shelf-list search-blocks">
        ${Ke(h,u=>u.id,u=>{let v=this._cat(u.category),g=[v?v.name:"",Q(this._pagesOf(u.id).length,"folha","folhas"),this._owner(u)?`de ${this._owner(u)}`:"",u.archived?"arquivado":""].filter(Boolean).join(" \xB7 "),f=o&&o.has(u.id);return o?d`<button class="row block-row selr ${f?"on":""}" style=${this._cv(u)} role="checkbox" aria-checked=${f?"true":"false"} @click=${()=>this._selToggle(u.id)}>
                  <span class="sel-mark" aria-hidden="true">${m("check")}</span>
                  <span class="tile">${m("notebook")}</span>
                  <span class="grow"><span class="label">${this._highlight(u.name,t)}</span><span class="hint">${g}</span></span>
                </button>`:d`<div class="bl-linha" style=${this._cv(u)}><button class="row block-row" @click=${()=>this._openPage(u.id)} @contextmenu=${k=>{r&&(k.preventDefault(),this._selStart(u.id))}} aria-label="Abrir ${u.name}">
                  <span class="tile">${m("notebook")}</span>
                  <span class="grow"><span class="label">${this._highlight(u.name,t)}</span><span class="hint">${g}</span></span>
                  <span class="lapis-lugar"></span>${m("chevron-right","chev")}
                </button>${this._lapis(u,"na-linha")}</div>`})}
      </div>`;if(!a)return d`${l}${c(e)}`;let p=new Set(Z.get(Ps,[])||[]);return d`${l}${this._shelfGroups(e,a).map(h=>{let u=`${a}:${h.k||"-"}`,v=p.has(u),g=h.cor?Ne(re(h.cor)||re("grafite"),this._dark):"";return d`<section class="shelf-grp ${v?"shut":""}" data-grupo=${u}>
        <button type="button" class="grp-h" style=${g} tabindex="-1" aria-expanded=${v?"false":"true"} @click=${()=>{v?p.delete(u):p.add(u),Z.set(Ps,[...p]),this.requestUpdate()}}><span class="tile">${m(h.ic)}</span><b>${h.nome}</b><span class="grp-n">${Q(h.blocks.length,"bloco","blocos")}</span>${m("chevron-down","seta")}</button>
        ${v?b:c(h.blocks)}
      </section>`})}`}_buscaAgrupar(){return[...this._catsOn()&&this._cats().length?[["cat","Categoria","tag"]]:[],...this._whoOn()?[["quem","De quem \xE9","user-round"]]:[],...this._invAgrupar(),["nenhum","Nenhum","layout-grid"]]}_buscaComo(e=this._buscaAgrupar()){let t=Z.get(Ts,"")||"",a=e.some(([o])=>o===t)?t:e[0][0];return a==="nenhum"?"":a}_renderBuscaAgrupar(e,t){if(e.length<2)return b;let a=Z.get(qs,!1)===!0,o=t||"nenhum",r=(e.find(([s])=>s===o)||e[0])[1];return d`<div class="agrupar ${a?"fechado":""}">
      <button type="button" class="agrupar-l" id="buscar-agrupar" tabindex="-1" aria-expanded=${a?"false":"true"} @click=${()=>(Z.set(qs,!a),this.requestUpdate())}>${m("layers","lbl-ic")}<span>Agrupar por</span>${a?d`<span class="agrupar-val">· ${r}</span>`:b}${m("chevron-down","seta")}</button>
      ${a?b:d`<div class="seg agrupar-seg" role="radiogroup" aria-labelledby="buscar-agrupar" style="--n:${e.length}">
            ${e.map(([s,n,l])=>d`<button type="button" class=${o===s?"on":""} role="radio" aria-checked=${o===s?"true":"false"} @click=${()=>{this._haptic("light"),Z.set(Ts,s),this.requestUpdate()}}>${m(l)}<span>${n}</span></button>`)}
          </div>`}
    </div>`}_renderSelBar(e){let t=e.filter(a=>this._sel.has(a.id)).length;return d`<div class="sel-bar"><button class="btn primary" data-sel-change ?disabled=${!t} @click=${()=>this._openBulk(e)}>${m("pencil")}${t?`Alterar ${Q(t,"bloco","blocos")}`:"Alterar"}</button></div>`}_selStart(e=null){if(this._haptic("light"),!this._sel){this._sel=new Set(e?[e]:[]);try{history.pushState({...history.state||{},rvSel:!0},"")}catch{}}}_selEnd(){history.state&&history.state.rvSel?history.back():this._sel=null}_selToggle(e){this._haptic("light");let t=new Set(this._sel);t.has(e)?t.delete(e):t.add(e),this._sel=t}_selAll(e,t){this._haptic("light"),this._sel=new Set(t?[]:e.map(a=>a.id))}_openBulk(e){let t=e.filter(a=>this._sel.has(a.id)).map(a=>a.id);t.length&&this._openSheet("bulk",{ids:t,category:null,owner:null})}_renderBulkSheet(){let e=this._form,t=Q(e.ids.length,"bloco","blocos"),a=this._cats(),o=this._ownersOn()?this._whoNames():[],r=(n,l,c,p=null,h=null)=>{let u=e[n]===l;return d`<button class="pick ${h?"list":""} ${u?"on":""}" role="radio" aria-checked=${u?"true":"false"} style=${h||b} @click=${()=>this._setForm({[n]:l})}>${p?m(p):h?d`<span class="dot"></span>`:b}<span>${c}</span></button>`},s=e.category!==null||e.owner!==null;return d`
      ${this._sheetHead(`Alterar ${t}`)}
      ${this._catsOn()&&a.length?d`<div class="field">
            <span class="flabel" id="bk-cat">${m("tag","lbl-ic")}Categoria</span>
            <div class="chip-row grid bulk-pick" role="radiogroup" aria-labelledby="bk-cat">
              ${r("category",null,"Manter")}${a.map(n=>r("category",n.id,te(n.name,22),null,this._cv(n)))}${r("category","","Sem categoria")}
            </div>
          </div>`:b}
      ${this._ownersOn()?d`<div class="field">
            <span class="flabel" id="bk-owner">${m("user-round","lbl-ic")}De quem é</span>
            <div class="chip-row grid bulk-pick" role="radiogroup" aria-labelledby="bk-owner">
              ${r("owner",null,"Manter")}${r("owner","","Todos","users")}${o.map(n=>r("owner",n,te(n,18),"user-round"))}
            </div>
          </div>`:b}
      <div class="sheet-actions">
        <button class="btn primary" data-bulk-ok ?disabled=${!s} @click=${()=>this._applyBulk()}>${m("check")}Aplicar</button>
      </div>
    `}async _applyBulk(){let e=this._form,t=[];for(let o of e.ids){let r=this._block(o);if(!r)continue;let s={};e.category!==null&&(r.category||"")!==e.category&&(s.category=e.category),e.owner!==null&&!$e(r.owner||"",e.owner)&&(r.owner||e.owner)&&(s.owner=e.owner),Object.keys(s).length&&t.push({id:o,change:s,before:{category:r.category||"",owner:r.owner||""}})}if(await this._closeSheet(),!t.length)return this._showToast("Nada mudou.");let a=async o=>{for(let r of o)this._putBlock(await this.api.saveBlock({id:r.id,...r.change}))};try{await a(t)}catch(o){return this._showToast(`N\xE3o consegui alterar: ${o.message}`)}this._selEnd(),this._showToast(Q(t.length,"bloco alterado","blocos alterados"),{label:"Desfazer",run:()=>a(t.map(o=>({id:o.id,change:Object.fromEntries(Object.keys(o.change).map(r=>[r,o.before[r]]))}))).catch(o=>this._showToast(`N\xE3o consegui desfazer: ${o.message}`))})}_snippet(e,t,a){let r=e.slice(e.indexOf(t)+t.length).replace(/\s+/g," ").trim()||"",s=Wa(r).indexOf(a);return s<=60?r.slice(0,160):`\u2026${r.slice(s-40,s+120)}`}_highlight(e,t){if(!t)return e;let a=Wa(e),o=me(t);if(!o)return e;let r=[],s=0,n;for(;(n=a.indexOf(o,s))!==-1;)n>s&&r.push(e.slice(s,n)),r.push(d`<mark>${e.slice(n,n+o.length)}</mark>`),s=n+o.length;return s<e.length&&r.push(e.slice(s)),r}_configTabs(){return[["integracoes","Integra\xE7\xF5es","blocks","integra\xE7\xF5es"],["dados","Dados","archive","dados e backup"],["aparencia","Apar\xEAncia","palette","apar\xEAncia"],["opcoes","Op\xE7\xF5es","toggle-right","op\xE7\xF5es"]]}_configTab(){let e=this._configTabs(),t=this._view().tab;return e.some(a=>a[0]===t)?t:e[0][0]}_configPath(e){return e==="integracoes"?"/config":`/config/${e}`}_sideOn(){return!!this._sideWide&&!this._fullOn()}_moreRows(){let e=this._configTabs().map(o=>o[3]),t=`${e.slice(0,-1).join(", ")} e ${e[e.length-1]}.`,a=this._sideOn();return[...this._catsOn()?[["/categorias","tag","Categorias","Para agrupar os blocos, cada uma com a sua cor."]]:[],["/graficos","chart-column","Gr\xE1ficos","Blocos, folhas, ritmo de escrita, checklists e hor\xE1rios."],["/relatorio","clipboard-list","Relat\xF3rio de anota\xE7\xF5es","Os blocos e as folhas, para imprimir ou salvar em PDF."],["/config","sliders-horizontal","Configura\xE7\xF5es",t[0].toUpperCase()+t.slice(1)],["/sobre","info","Sobre","CorrerIA Code, os apps e o GitHub."]].filter(([o])=>!(a&&_n.includes(o)))}_memoriaIaCall(e,t={}){return this.api.memoriaIa(e,t)}_secHead(e,t,a=null){return d`<div class="mais-head"><span class="mais-ic" aria-hidden="true">${m(e)}</span><h2>${t}</h2></div>${a?d`<p class="panel-lead">${a}</p>`:b}`}_renderFoot(){return d`<p class="foot"><b>MemorIA</b><br />v${this._version} · Cadernos de anotação que abrem na hora certa.</p>`}_renderMore(){return d`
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
    `}_renderConfig(){let e=this._configTabs(),t=this._configTab(),a=s=>{s!==t&&(this._haptic("light"),this._go(this._configPath(s),!0,history.state&&history.state.rvUp?{rvUp:!0}:null))},o,r=this._buscando("config");return r||this._cfgTodas?o=d`${this._renderInventarioPanel()} ${this._renderCorreriaPanel()} ${this._renderAiPanel()} ${this._aiOn()&&this.api.memoriaIa?this._renderMemoriaIa():b} ${this._aiOn()&&this.api.voiceStatus?this._renderVoicePanel():b}
        ${this._aiOn()?this._renderUsage():b} ${this._renderSensorPanel()} ${this._renderDataPanel()} ${this._renderAppearanceTab()} ${this._renderOptionsTab()}`:t==="integracoes"?o=d`${this._renderInventarioPanel()} ${this._renderCorreriaPanel()} ${this._renderAiPanel()} ${this._aiOn()&&this.api.memoriaIa?this._renderMemoriaIa():b} ${this._aiOn()&&this.api.voiceStatus?this._renderVoicePanel():b}
        ${this._aiOn()?this._renderUsage():b} ${this._renderSensorPanel()}`:t==="dados"?o=this._renderDataPanel():t==="aparencia"?o=this._renderAppearanceTab():o=this._renderOptionsTab(),d`
      <section class="page config-page">
        ${this._renderHead("Configura\xE7\xF5es",null,!0)}
        ${this._buscaCampo("config","Procurar",!1,"",d`<button type="button" class="dobrar-tudo" data-cabecas=".panel > .mais-head" data-escopo=".page" data-todas hidden></button>`)}<p class="busca-nada" id="config-nada" hidden>Nenhuma configuração com isso.</p>
        ${r?d`<div class="config-tudo">${o}</div>`:d`<div class="tabs-wrap"><div class="seg compact more-tabs" role="tablist" aria-label="Seções de Configurações" @scroll=${()=>this._markTabs()}>
          ${e.map(([s,n,l])=>d`<button class=${t===s?"on":""} role="tab" aria-selected=${t===s?"true":"false"} @click=${()=>a(s)}>${m(l)}<span>${n}</span></button>`)}
        </div><span class="tabs-fim esq" aria-hidden="true">${m("chevron-left")}</span><span class="tabs-fim dir" aria-hidden="true">${m("chevron-right")}</span></div>
        <div role="tabpanel" aria-label=${e.find(s=>s[0]===t)[1]}>${o}</div>`}
      </section>
    `}_buscaConfig(){let e=this.renderRoot&&this.renderRoot.querySelector(".config-page .config-tudo");if(!e)return;let t=this._buscaCartoes(e,"config"),a=this.renderRoot.querySelector("#config-nada");a&&(a.hidden=t||!this._buscando("config"))}_switch(e,t,a){return d`<label class="switch"><input type="checkbox" switch role="switch" .checked=${e} @change=${a} aria-label=${t} /><span class="track"></span></label>`}_renderAppearanceTab(){let e=this._accentDaily(),t=e?this._accent().id:this._app("accent","lilas");return d`
      <div class="panel">
        ${this._secHead("contrast","Tema","Cada aparelho guarda a sua escolha.")}
        ${Wi({theme:this._theme,onTheme:a=>this._setTheme(a),icon:m})}
      </div>
      <div class="panel">
        ${this._secHead("palette","Cor do app","Vale para todos os aparelhos. Num bloco, vale a cor dele.")}
        <div class="row switch-row daily-row">
          <div class="grow"><div class="label">${m("calendar-days","lbl-ic")}Cor do dia</div><div class="hint">Muda a cor do app todo dia.</div></div>
          ${this._switch(e,"Cor do dia",a=>this._saveSettings({app:{accent_daily:a.target.checked?null:!1}}))}
        </div>
        ${Yi({palette:Ie,value:t,onPick:a=>this._saveSettings({app:{accent:a,accent_daily:!1}})})}
      </div>
      <div class="panel">
        ${this._secHead("pen-line","Letra de m\xE3o")}
        <div class="row switch-row">
          <div class="grow"><div class="label">${m("pen-line","lbl-ic")}Folhas com letra de mão</div><div class="hint" style="white-space:normal">Como num caderno de verdade.</div></div>
          ${this._switch(this._app("hand",!0),"Letra de m\xE3o",a=>this._saveSettings({app:{hand:a.target.checked}}))}
        </div>
      </div>
    `}_renderOptionsTab(){let e=ye(this._data),t=this._catsOn(),a=this._ownersOn(),o=this._app("view","caderno"),r=(s,n,l)=>d`<button role="radio" aria-checked=${o===s?"true":"false"} class=${o===s?"on":""}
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
        ${this._switch(t,"Usar categorias",s=>this._saveSettings({app:{cats_off:s.target.checked?null:!0}}))}
      </div>
      <div class="row switch-row">
        <div class="grow"><div class="label">${m("users","lbl-ic")}Controle por pessoa</div><div class="hint" style="white-space:normal">De quem é cada bloco, o Agora de cada pessoa e o filtro De quem.</div></div>
        ${this._switch(a,"Controle por pessoa",s=>this._saveSettings({app:{owners_off:s.target.checked?null:!0}}))}
      </div>
    </div>
    <div class="panel" id="periodos">
      ${this._secHead("sun-moon","Per\xEDodos do dia","Blocos ligados a um per\xEDodo abrem sozinhos a partir desse hor\xE1rio. Hor\xE1rios exatos ficam em cada bloco ou folha.")}
      ${ke.map(s=>d`<div class="row">
          <span class="tile" style=${Ne(this._accent(),this._dark)}>${m(s.icon)}</span>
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
    </div>`:b}async _copyShortcut(){let e=this.renderRoot.querySelector("#mm-atalho");try{await navigator.clipboard.writeText(e.value),this._showToast("Caminho copiado")}catch{e.focus(),e.select(),this._showToast("Toque e segure no texto para copiar")}}_renderInventarioPanel(){let e=this._rooms||{},t=this._roomsOn(),a=this._equipsOn(),o=(e.comodos||[]).length,r=(e.itens||[]).length,s=b;if(t||a){let l=!!this._roomsBusy,c=[t&&o?Q(o,"c\xF4modo","c\xF4modos"):"",a&&r?Q(r,"equipamento","equipamentos"):""].filter(Boolean).join(" \xB7 "),p=l?"off":c?e.erro?"warn":"ok":"bad",h=l?"Verificando\u2026":c||(e.encontrado?"Nada cadastrado":"InventarIA n\xE3o encontrado"),u=l?"":e.erro||(c?"":e.encontrado?"Cadastre os c\xF4modos e os itens no InventarIA.":"Instale ou atualize o InventarIA neste Home Assistant.");s=d`<div class="sub-op"><div class="sub-box"><div class="ai-state ${p}"><span class="dot"></span><div><b>${h}</b>${u?d`<span>${u}</span>`:b}</div></div>
        <div class="ai-actions"><button class="btn outline" ?disabled=${l} @click=${()=>this._refreshRooms()}>${m("rotate-ccw")}Verificar de novo</button></div></div></div>`}let n=(l,c,p,h,u)=>d`<div class="row switch-row">
      <div class="grow"><div class="label">${m(c,"lbl-ic")}${l}</div><div class="hint" style="white-space:normal">${h}</div></div>
      ${this._switch(p,l,v=>this._toggleInv(u,v.target.checked))}
    </div>`;return d`<div class="panel" id="inventario">
      ${this._secHead("house","InventarIA","Para ligar um bloco a um c\xF4modo ou a um equipamento da casa.")}
      ${n("Usar c\xF4modos","door-open",t,"Cada bloco pode ter c\xF4modos, e Blocos agrupa por c\xF4modo.","rooms_on")}
      ${n("Usar equipamentos","package",a,"Cada bloco pode ser de um equipamento. O InventarIA mostra as anota\xE7\xF5es na ficha dele.","equips_on")}
      ${(t||a)&&(!e.encontrado||e.bens)?n("Usar bens","car",this._app("bens_on",!1)===!0,"Um bloco pode ser de um bem, como a casa ou o carro.","bens_on"):b}
      ${s}
    </div>`}async _toggleInv(e,t){await this._saveSettings({app:{[e]:t?!0:null}}),await this._refreshRooms()}async _refreshRooms(){if(this.api.rooms){this._roomsBusy=!0,this.requestUpdate();try{this._rooms=await this.api.rooms(!0)}catch{}this._roomsBusy=!1,this.requestUpdate()}}_renderCorreriaPanel(){let e=this._app("correria",!1)===!0,t=this._correria&&this._correria.ultimo,a="";if(t&&t.em){let o=new Date(t.em);if(!Number.isNaN(o.getTime())){let r=new Date(this._now),s=Math.round((new Date(r.getFullYear(),r.getMonth(),r.getDate())-new Date(o.getFullYear(),o.getMonth(),o.getDate()))/864e5),n=s===0?"hoje":s===1?"ontem":`em ${String(o.getDate()).padStart(2,"0")}/${String(o.getMonth()+1).padStart(2,"0")}`;a=`${t.cliente||"CorrerIA"} usou ${n} \xE0s ${oa(o)}`}}return d`<div class="panel" id="correria">
      ${this._secHead("zap","CorrerIA","O CorrerIA junta os apps da casa no WhatsApp e em qualquer IA com MCP.")}
      <div class="row switch-row">
        <div class="grow"><div class="label">${m("zap","lbl-ic")}Usar com o CorrerIA</div><div class="hint" style="white-space:normal">Pelo WhatsApp ou por uma IA com MCP, a IA lê e muda os seus blocos.</div></div>
        ${this._switch(e,"Usar com o CorrerIA",o=>this._saveSettings({app:{correria:o.target.checked?!0:null}}))}
      </div>
      ${e?d`<div class="sub-op"><div class="sub-box"><div class="ai-state ${a?"ok":"off"} correria-uso"><span class="dot"></span><div>${a?d`<b>${a}</b>`:d`<b>Ainda não usado</b><span>No app CorrerIA, conecte o WhatsApp ou uma IA com MCP.</span>`}</div></div></div></div>`:b}
    </div>`}_renderSensorPanel(){let e=this._app("sensor",!0);return d`<div class="panel" id="sensor">
      ${this._secHead("activity","Sensores no Home Assistant","Para usar em pain\xE9is e automa\xE7\xF5es do Home Assistant.")}
      <div class="row switch-row">
        <div class="grow"><div class="label">${m("activity","lbl-ic")}Criar sensores</div><div class="hint" style="white-space:normal">Os blocos de agora viram sensores no Home Assistant.</div></div>
        ${this._switch(e,"Criar sensores",t=>this._saveSettings({app:{sensor:t.target.checked}}))}
      </div>
      ${e?d`<div class="sub-op"><div class="sub-box sensor-list">
            ${[["sensor.memoria_agora","o bloco e a folha do momento"],...this._aiOn()?[["sensor.memoria_ia_hoje","chamadas de IA hoje, com erros, cota e tokens estimados"]]:[]].map(([t,a])=>d`<div class="sensor-row"><code>${t}</code><span>${a}</span></div>`)}
          </div></div>`:b}
    </div>`}_renderCategories(){let e=this._cats(),t=this._blocks();return d`<section class="page">
      ${this._renderHead("Categorias",null,!0)}
      ${e.length>1?this._buscaCampo("cats","Procurar categoria",!e.some(a=>this._casa("cats",a.name))):b}
      <div class="panel cats-panel">
        ${e.length?d`${Ke(e.filter(a=>this._casa("cats",a.name)),a=>a.id,a=>{let o=t.filter(n=>n.category===a.id),r=this._data.blocks.filter(n=>n.archived&&n.category===a.id).length,s=[o.length?`${Q(o.length,"bloco","blocos")}: ${o.map(n=>n.name).join(", ")}`:r?"":"Nenhum bloco",r?Q(r,"arquivado","arquivados"):""].filter(Boolean).join(" \xB7 ");return d`<button class="row cat-row" style=${Ne(re(a.color)||re("grafite"),this._dark)} @click=${()=>this._openCategorySheet(a)}>
                    <span class="tile">${m("tag")}</span>
                    <div class="grow"><div class="label">${a.name}</div><div class="hint">${s}</div></div>
                    ${m("chevron-right","chev")}
                  </button>`})}`:d`<div class="empty"><div class="em-icon">${m("tag")}</div><h3>Agrupe os blocos</h3><p>Por exemplo Trabalho, Casa e Estudos. Em Blocos, filtre por categoria.</p></div>`}
        ${e.length?b:d`<div class="btn-row nova-fim"><button class="btn nova nova-cat" @click=${()=>this._openCategorySheet(null)}>${m("plus")}Nova categoria</button></div>`}
      </div>
    </section>`}_renderAbout(){return d`<section class="page">
      ${this._renderHead("Sobre",null,!0)} ${Hi({app:"MemorIA",version:this._version})}
    </section>`}_renderDataPanel(){let e=this._backups,t={csv:"sheet",json:"braces",zip:"archive"},a=(o,r,s,n)=>d`<li>
      <div class="ot"><b>${m(t[o],"lbl-ic")}${r}</b><span>${s}</span></div>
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
          <button class="btn primary sm" ?disabled=${this._busy==="backup"||e&&e.available===!1} @click=${()=>this._createBackup()}>${m("archive")}${this._busy==="backup"?"Criando\u2026":"Criar backup"}</button>
          <button class="btn outline sm" @click=${()=>this._openBackups()}>${m("archive-restore")}Ver backups</button>
        </div>
        ${e&&e.available===!1?d`<p class="data-note">A pasta share não está disponível para o app.</p>`:b}
      </div>
      <div class="panel">
        ${this._secHead("upload","Importar","Um .zip ou .json exportado pelo MemorIA. Antes, o app guarda uma c\xF3pia do que existe hoje.")}
        <div class="btn-row sec-actions"><button class="btn outline sm" @click=${()=>this._pickImport()}>${m("upload")}Escolher arquivo</button></div>
      </div>
      <div class="panel">
        ${this._secHead("archive-restore","Vers\xF5es anteriores","Uma c\xF3pia a cada 10 minutos de uso e antes de importar, restaurar ou come\xE7ar do zero. Ficam as 60 mais recentes.")}
        <div class="btn-row sec-actions"><button class="btn outline sm" @click=${()=>this._openVersions()}>${m("archive-restore")}Ver versões</button></div>
      </div>
      <div class="panel" id="onde">
        ${this._secHead("database","Onde ficam os dados",d`Os blocos, as folhas e os ajustes em <code>/data/memoria.json</code>, no backup do Home Assistant; as versões anteriores em <code>/data/versoes</code>.`)}
      </div>
      <div class="panel">
        ${this._secHead("trash","Come\xE7ar do zero","Apaga tudo, menos as configura\xE7\xF5es: os blocos e as folhas. Ficam as categorias, os hor\xE1rios e os ajustes. Uma c\xF3pia fica em Vers\xF5es anteriores.")}
        <div class="btn-row sec-actions"><button class="btn danger sm" @click=${()=>this._confirmErase()}>${m("trash")}Apagar tudo</button></div>
      </div>
    </div>`}_renderAiPanel(){let e=this._ai||{},t=e.entities||[],a=this._app("ai_entity",""),o=this._app("ai_photos",""),r=this._aiChecking?"off":e.ready&&e.images?"ok":e.ready?"warn":"bad",s=this._aiChecking?"Verificando\u2026":e.ready&&e.images?"Pronta para ler fotos":e.ready?"S\xF3 l\xEA mensagens":"N\xE3o configurada",n="";e.ready&&(n=`Usando ${e.using.name}${a?"":" (a IA padr\xE3o do Home Assistant)"}.`,e.photos&&(n+=` Para fotos, ${e.photos.name}.`)),e.reason&&(n=`${n} ${e.reason}`.trim());let l=this._aiOn(),c=d`${this._secHead("sparkles","IA","Usa a IA configurada no Home Assistant.")}
      <div class="row switch-row ai-switch">
        <div class="grow"><div class="label">${m("sparkles","lbl-ic")}Usar IA</div><div class="hint" style="white-space:normal">Leitura por IA, Conversar e Falar.</div></div>
        ${this._switch(l,"Usar IA",p=>this._setAiOn(p.target.checked))}
      </div>`;return l?d`<div class="panel" id="leitura-ia">
      ${c}
      <div class="sub-op"><div class="sub-box">
      <div class="ai-state ${r}"><span class="dot"></span><div><b>${s}</b>${n?d`<span>${n}</span>`:b}</div></div>
      ${t.length||a||o?d`<label class="field" style="margin:14px 0 0">
              <span class="flabel">${m("message-circle","lbl-ic")}Para conversar</span>
              <select class="select" aria-label="IA para conversar" @change=${p=>this._chooseAi(p.target.value)}>
                <option value="" ?selected=${!a}>Padrão do Home Assistant</option>
                ${t.map(p=>d`<option value=${p.id} ?selected=${p.id===a}>${p.name}${p.available?"":" (indispon\xEDvel)"}</option>`)}
                ${a&&!t.some(p=>p.id===a)?d`<option value=${a} selected>${a} (não encontrada)</option>`:b}
              </select>
            </label>
            <label class="field" style="margin:14px 0 0">
              <span class="flabel">${m("scan-text","lbl-ic")}Para ler fotos e PDFs</span>
              <select class="select" aria-label="IA para ler fotos e PDFs" @change=${p=>this._chooseAi(p.target.value,"ai_photos")}>
                <option value="" ?selected=${!o}>Igual à de conversar</option>
                ${t.filter(p=>p.images||p.id===o).map(p=>d`<option value=${p.id} ?selected=${p.id===o}>${p.name}${p.available?"":" (indispon\xEDvel)"}</option>`)}
                ${o&&!t.some(p=>p.id===o)?d`<option value=${o} selected>${o} (não encontrada)</option>`:b}
              </select>
            </label>`:b}
      ${e.ready&&e.images?b:d`<div class="steps-box">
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
    </div>`:d`<div class="panel" id="leitura-ia">${c}</div>`}_renderSheet(){if(!this._sheet)return b;let e=b;this._sheet==="block"?e=this._renderBlockSheet():this._sheet==="category"?e=this._renderCategorySheet():this._sheet==="link"?e=this._renderLinkSheet():this._sheet==="chat"?e=this._renderChatSheet():this._sheet==="pagemenu"?e=this._renderPageMenu():this._sheet==="new"?e=this._renderNewSheet():this._sheet==="confirm"?e=this._renderConfirm():this._sheet==="versions"?e=this._renderVersions():this._sheet==="backups"?e=this._renderBackups():this._sheet==="bulk"&&(e=this._renderBulkSheet());let t=this._form||{},a=this._sheet==="block"||this._sheet==="category"?{color:t.color}:this._block(t.target||t.page&&this._page(t.page)&&this._page(t.page).block),o=a?re(a.color):null,r=o?`--rv-accent:${o.fill};--rv-accent-ink:${this._dark?o.fill:o.ink};--rv-accent-soft:${ia(o.fill,this._dark?.18:.14)};`:"";return d`
      <div class="scrim ${this._sheet==="chat"?"chat-scrim":""}" @click=${()=>this._sheetBack()}></div>
      <div class="sheet ${this._sheet==="chat"?"sheet-chat":""}" tabindex="-1" role="dialog" aria-modal="true" style=${r} @keydown=${s=>s.key==="Escape"&&this._sheetBack()}>
        <div class="grab"></div>
        ${e}
      </div>
      ${this._renderSair()}
    `}_sheetHead(e,t,a=""){return d`<div class="sheet-head">
      ${t?d`<button class="icon-btn back" @click=${t} aria-label="Voltar">${m("chevron-left")}</button>`:b}
      <h3 class="display">${m(a||Cn(e),"sh-ic")}${e}</h3>
      <button class="icon-btn" tabindex="-1" @click=${()=>this._sheetBack()} aria-label="Fechar">${m("x")}</button>
    </div>`}_timeSelect(e,t,a){let o=Pe(e)||"",r=Array.from({length:48},(s,n)=>`${Tt(n>>1)}:${n%2?"30":"00"}`);return o&&!r.includes(o)&&(r.push(o),r.sort()),d`<select class="select time-select" aria-label=${t} @change=${s=>Pe(s.target.value)&&a(Pe(s.target.value))}>
      ${r.map(s=>d`<option value=${s} ?selected=${s===o}>${s}</option>`)}
    </select>`}_timePicker(e,t="Hor\xE1rio"){let a=s=>s.closest(".add-time-wrap").querySelectorAll("select"),o=s=>{let[n,l]=a(s.currentTarget);n.value="",l.value="",this._tpHour="",window.__selectSheet&&window.__selectSheet.open&&window.__selectSheet.open(n)},r=this._tpHour||"00";if(this._tpTyping===t){let s=n=>{let l=Pe(Vs(n.value));if(!l){this._showToast("Escreva o hor\xE1rio, como 07:10"),n.focus();return}this._tpTyping="",this.requestUpdate(),e(l)};return d`<span class="add-time-wrap"><span class="tp-digitar">
        <input class="tp-input" type="text" inputmode="numeric" maxlength="5" placeholder="07:10" aria-label="Horário" enterkeyhint="done"
          @input=${n=>n.target.value=Vs(n.target.value)}
          @keydown=${n=>{n.key==="Enter"?(n.preventDefault(),s(n.target)):n.key==="Escape"&&(this._tpTyping="",this.requestUpdate())}} />
        <button class="icon-btn tp-ok" aria-label="Pôr o horário" @click=${n=>s(n.currentTarget.parentElement.querySelector("input"))}>${m("check")}</button>
        <button class="icon-btn tp-x" aria-label="Cancelar" @click=${()=>(this._tpTyping="",this.requestUpdate())}>${m("x")}</button>
      </span></span>`}return d`<span class="add-time-wrap"><button class="pick add-time" @click=${o}>${m("plus")}<span>${t}</span></button>
      <select class="tp-box" tabindex="-1" aria-label="Hora" @change=${s=>{if(s.target.value==="digitar"){s.target.value="",this._tpTyping=t,this.requestUpdate(),this.updateComplete.then(()=>{let l=this.renderRoot.querySelector(".tp-input");l&&l.focus()});return}this._tpHour=s.target.value,this.requestUpdate();let n=a(s.target)[1];this.updateComplete.then(()=>window.__selectSheet&&window.__selectSheet.open(n))}}><option value="" hidden selected></option><option value="digitar">Digitar o horário</option>${Array.from({length:24},(s,n)=>d`<option value=${Tt(n)}>${Tt(n)}h</option>`)}</select>
      <select class="tp-box" tabindex="-1" aria-label="Minutos" @change=${s=>{let n=Pe(`${this._tpHour}:${s.target.value}`),[l,c]=a(s.target);l.value="",c.value="",n&&e(n)}}><option value="" hidden selected></option>${Array.from({length:12},(s,n)=>d`<option value=${Tt(n*5)}>${r}:${Tt(n*5)}</option>`)}</select>
    </span>`}_renderBlockSheet(){let e=this._form,t=ye(this._data),a=o=>this._setForm({periods:e.periods.includes(o)?e.periods.filter(r=>r!==o):[...e.periods,o]});return d`
      ${this._sheetHead(e.id?"Ajustes do bloco":"Novo bloco")}
      <label class="field">
        <span class="flabel">${m("pencil","lbl-ic")}Nome</span>
        <input type="text" maxlength="60" .value=${e.name} placeholder="Ex.: Diário, Treino, Trabalho" @input=${o=>this._setForm({name:o.target.value})} @keydown=${o=>o.key==="Enter"&&this._saveBlockSheet()} />
      </label>
      ${this._catsOn()?d`<div class="field">
        <span class="flabel">${m("tag","lbl-ic")}Categoria</span>
        <div class="chip-row grid cat-pick">
          <button class="pick ${!e.category&&e.newCat==null?"on":""}" @click=${()=>this._setForm({category:"",newCat:null})}>${m("x")}<span>Sem categoria</span></button>
          ${this._cats().map(o=>d`<button class="pick list ${e.category===o.id&&e.newCat==null?"on":""}" style=${Ne(re(o.color)||re("grafite"),this._dark)} @click=${()=>this._setForm({category:o.id,newCat:null})}><span class="dot"></span><span>${te(o.name,22)}</span></button>`)}
          <button class="pick ${e.newCat!=null?"on":""}" @click=${()=>{this._setForm({newCat:e.newCat==null?"":e.newCat}),this.updateComplete.then(()=>{let o=this.renderRoot.querySelector(".new-cat input");o&&o.focus()})}}>${m("plus")}<span>Nova</span></button>
        </div>
        ${e.newCat!=null?d`<label class="new-cat"><input type="text" maxlength="40" .value=${e.newCat} placeholder="Nome da nova categoria" aria-label="Nome da nova categoria" @input=${o=>this._setForm({newCat:o.target.value})} @keydown=${o=>o.key==="Enter"&&this._saveBlockSheet()} /></label>`:b}
      </div>`:b}
      ${this._ownersOn()?this._renderOwnerPick(e):b}
      ${this._renderInvFields(e)}
      <div class="field">
        <span class="flabel">${m("palette","lbl-ic")}Cor da capa</span>
        <div class="swatches">
          ${Ie.map(o=>d`<button class="sw ${e.color===o.id?"on":""}" style="--c:${o.fill}" aria-label=${o.label} @click=${()=>this._setForm({color:o.id})}>${e.color===o.id?m("check"):b}</button>`)}
        </div>
      </div>
      <div class="field">
        <span class="flabel">${m("notebook-text","lbl-ic")}Folha</span>
        <div class="papers">
          ${Qo.map(o=>d`<button class="paper-opt ${e.paper===o?"on":""}" @click=${()=>this._setForm({paper:o})}><span class="sw-paper ${o}"></span>${xn[o]}</button>`)}
        </div>
      </div>
      <div class="field" data-vazio="Nunca">
        <span class="flabel">${m("clock","lbl-ic")}Quando abrir sozinho</span>
        <div class="chip-row grid periods-pick">
          ${ke.map(o=>d`<button class="pick ${e.periods.includes(o.id)?"on":""}" aria-pressed=${e.periods.includes(o.id)?"true":"false"} @click=${()=>a(o.id)}>${m(o.icon)}<span>${o.label}</span><small class="pick-sub">${t[o.id]}</small></button>`)}
        </div>
        <div class="time-list" style="margin-top:10px">
          ${e.times.map(o=>d`<span class="time-chip">${o}<button aria-label="Tirar ${o}" @click=${()=>this._setForm({times:e.times.filter(r=>r!==o)})}>${m("x")}</button></span>`)}
          ${e.times.length<24?this._timePicker(o=>this._setForm({times:[...new Set([...e.times,o])].sort()}),e.times.length?"Outro hor\xE1rio":"Hor\xE1rio exato"):b}
        </div>
      </div>
      ${e.periods.length||e.times.length?this._durPick(e.dur||0,o=>this._setForm({dur:o})):b}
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
            </div>
          </div>`:b}
      <div class="sheet-actions">
        ${e.id?d`<button class="btn danger" @click=${()=>this._confirmDeleteBlock()} aria-label="Apagar bloco">${m("trash")}</button>`:b}
        <button class="btn primary" @click=${()=>this._saveBlockSheet()}>${m(e.id?"check":"plus")}${e.id?"Salvar":"Adicionar"}</button>
      </div>
    `}_renderInvFields(e){let t=this._roomsOn(),a=t||this._equipsOn()?this._invRooms():[],o=this._equipsOn()?this._invItems():[];if(!(t&&a.length)&&!o.length)return b;let r=e.equips||[],s=ws({rooms:a,items:o,sel:e.rooms||[],eqs:r,where:e.where||""}),n=t?s.rooms:[],l=s.items,c=(e.rooms||[]).filter(g=>g!==s.bensId),p=(g,f,k)=>d`<button class=${s.now===g?"on":""} aria-pressed=${s.now===g?"true":"false"} @click=${()=>s.now!==g&&this._setForm(_s(g,{bensId:s.bensId,items:o,eqs:r}))}>${m(f)}<span>${k}</span></button>`,h=s.bensId?d`<div class="field where-field" data-chave="Onde">
          <span class="flabel">${m("map-pin","lbl-ic")}Onde</span>
          <div class="seg where" role="group" aria-label="Nenhum, Casa ou Bens">${p("nenhum","x","Nenhum")}${p("casa","house","Casa")}${p("bens","car","Bens")}</div>
        </div>`:b,u=b;if(n.length){let g=k=>this._setForm({rooms:c.includes(k)?c.filter(q=>q!==k):[...c,k]}),f=n.length>1&&n.every(k=>c.includes(k.id));u=d`<div class="field" data-chave="Cômodo">
        <span class="flabel">${m("door-open","lbl-ic")}${c.length>1?"C\xF4modos":"C\xF4modo"}</span>
        <div class="chip-row grid room-pick">
          <button class="pick ${c.length?"":"on"}" aria-pressed=${c.length?"false":"true"} @click=${()=>this._setForm({rooms:[]})}>${m("x")}<span>Nenhum</span></button>
          ${n.length>1?d`<button class="pick all-rooms ${f?"on":""}" aria-pressed=${f?"true":"false"} @click=${()=>this._setForm({rooms:f?[]:n.map(k=>k.id)})}>${m("house")}<span>Todos</span></button>`:b}
          ${n.map(k=>d`<button class="pick ${c.includes(k.id)?"on":""}" aria-pressed=${c.includes(k.id)?"true":"false"} @click=${()=>g(k.id)}>${m("door-open")}<span>${te(k.nome,22)}</span></button>`)}
        </div>
      </div>`}let v=b;if(l.length){let g=s.bens?s.bensId:c.find(f=>n.some(k=>k.id===f))||null;v=d`<div class="field" data-chave="Equipamento" data-varios=${s.bens?"V\xE1rios bens":"V\xE1rios equipamentos"}>
        <span class="flabel">${m(s.bens?"car":"package","lbl-ic")}${s.bens?r.length>1?"Bens":"Bem":r.length>1?"Equipamentos":"Equipamento"}</span>
        ${vs({lit:{html:d,nothing:b},icon:f=>m(f),items:l,bens:s.bens,room:g,roomName:g&&(a.find(f=>f.id===g)||{}).nome||"",value:r,query:e.eqQ||"",more:!!e.eqMore,adding:!!e.eqAdding,onQuery:f=>this._setForm({eqQ:f,eqMore:!1}),onMore:()=>this._setForm({eqMore:!0}),onPick:f=>this._setForm({equips:[...new Set([...r,f])].slice(0,10),eqQ:"",eqMore:!1,eqAdding:!1}),onRemove:f=>this._setForm({equips:r.filter(k=>k!==f)}),onAdd:()=>this._setForm({eqAdding:!0,eqQ:"",eqMore:!1})})}
      </div>`}return d`${h}${u}${v}`}_renderOwnerPick(e){let t=this._people||[],a=yt(e.owner||"");if(!t.length)return d`<label class="field">
        <span class="flabel">${m("user-round","lbl-ic")}De quem é</span>
        <input type="text" maxlength="80" .value=${e.owner||""} placeholder="Todos" aria-label="De quem é" @input=${r=>this._setForm({owner:r.target.value})} />
      </label>`;let o=a&&!t.some(r=>$e(r,a))?[...t,a]:t;return d`<div class="field">
      <span class="flabel">${m("user-round","lbl-ic")}De quem é</span>
      <div class="chip-row grid owner-pick" role="radiogroup" aria-label="De quem é">
        ${["",...o].map(r=>{let s=r?$e(a,r):!a;return d`<button class="pick ${s?"on":""}" role="radio" aria-checked=${s?"true":"false"} @click=${()=>this._setForm({owner:r})}>${m(r?"user-round":"users")}<span>${r||"Todos"}</span></button>`})}
      </div>
    </div>`}_renderCategorySheet(){let e=this._form;return d`
      ${this._sheetHead(e.id?"Categoria":"Nova categoria")}
      <label class="field">
        <span class="flabel">${m("pencil","lbl-ic")}Nome</span>
        <input type="text" maxlength="40" data-obrigatorio="name" aria-required="true" aria-invalid=${this._falta==="name"?"true":"false"} .value=${e.name} placeholder="Ex.: Trabalho, Casa, Estudos" @input=${t=>this._setForm({name:t.target.value})} @keydown=${t=>t.key==="Enter"&&this._saveCategorySheet()} />
      </label>
      <div class="field">
        <span class="flabel">${m("palette","lbl-ic")}Cor</span>
        <div class="swatches">
          ${Ie.map(t=>d`<button class="sw ${e.color===t.id?"on":""}" style="--c:${t.fill}" aria-label=${t.label} @click=${()=>this._setForm({color:t.id})}>${e.color===t.id?m("check"):b}</button>`)}
        </div>
      </div>
      <div class="sheet-actions">
        ${e.id?d`<button class="btn danger" @click=${()=>this._confirmDeleteCategory()} aria-label="Apagar categoria">${m("trash")}</button>`:b}
        <button class="btn primary" ?disabled=${e.busy} @click=${()=>this._saveCategorySheet()}>${m(e.id?"check":"plus")}${e.id?"Salvar":"Adicionar"}</button>
      </div>
    `}_renderPageMenu(){let e=this._page(this._form.page);if(!e)return this._sheetHead("Folha");let t=this._pagesOf(e.block),a=t.indexOf(e),o=this._block(e.block),r=o&&o.archived?[...this._blocks(),o]:this._blocks(),s=this._form,n=s.times||[],l=c=>[...new Set(c.map(Pe).filter(Boolean))].sort();return d`
      ${this._sheetHead(`Folha ${a+1} de ${t.length}`)}
      <div class="field">
        <span class="flabel">${m("clock","lbl-ic")}Mostrar esta folha às…</span>
        <div class="time-list">
          ${n.map(c=>d`<span class="time-chip">${c}<button aria-label="Tirar ${c}" @click=${()=>this._setForm({times:n.filter(p=>p!==c)})}>${m("x")}</button></span>`)}
          ${this._timePicker(c=>this._setForm({times:l([...n,c])}),n.length?"Outro hor\xE1rio":"Escolher hor\xE1rio")}
        </div>
      </div>
      ${n.length?this._durPick(s.dur||0,c=>this._setForm({dur:c})):b}
      ${r.length>1?d`<div class="field">
            <span class="flabel">${m("notebook","lbl-ic")}Bloco</span>
            <div class="chip-row grid block-pick">
              ${r.map(c=>d`<button class="pick list ${s.block===c.id?"on":""}" style=${this._cv(c)} @click=${()=>this._setForm({block:c.id})}><span class="dot"></span><span>${te(c.name,22)}</span></button>`)}
            </div>
          </div>`:b}
      <div class="field page-opts" data-vazio="Adicionar link, Copiar texto">
        <span class="flabel">${m("sliders-horizontal","lbl-ic")}Opções</span>
        <div class="opt-rows">
          <button class="menu-row" @click=${()=>this._openLinkSheet(e.id)}>${m("link")}Adicionar link</button>
          <button class="menu-row" @click=${()=>this._copyPage(e.id)}>${m("copy")}Copiar texto</button>
        </div>
      </div>
      ${""}
      <div class="sheet-actions">
        <button class="btn danger" @click=${()=>this._confirmDeletePage(e.id)} aria-label="Apagar folha" title="Apagar folha">${m("trash")}</button>
        <button class="btn primary" @click=${()=>this._savePageMenu()}>${m("check")}Salvar</button>
      </div>
    `}_renderNewSheet(){let e=this._form,t=this._aiEff(),a=this._blocks(),o=this._block(e.target),r=()=>{if(history.state&&history.state.rvStep&&this._passo)return history.go(history.state.rvOver?-2:-1);this._importToken=0,this._setForm({step:"pick",error:null,note:null})},s=e.error?d`<div class="imp-error">${m("circle-alert")}<span>${e.error}</span></div>`:b,n=e.images&&e.images.length?d`<div class="thumbs">${e.images.map(p=>p.pdf?d`<span class="thumb-pdf" title=${p.nome||"PDF"}>${m("file-text")}</span>`:d`<img src=${p.url} alt="" width="72" height="72" loading="lazy" decoding="async" />`)}</div>`:b,l=d`<div class="new-strip">
      <button class="main" @click=${()=>this._write()}>${m("pen-line")}<span>Escrever${o&&a.length<=1?` em ${te(o.name,20)}`:""}</span></button>
    </div>`,c=(p=b)=>a.length>1?d`<div class="field">
            <span class="flabel">${m("notebook","lbl-ic")}No bloco</span>
            <div class="chip-row grid block-pick">
              ${a.map(h=>d`<button class="pick list ${e.target===h.id?"on":""}" style=${this._cv(h)} @click=${()=>this._setForm({target:h.id})}><span class="dot"></span><span>${te(h.name,22)}</span></button>`)}
            </div>
            ${p}
          </div>`:p;if(e.step==="text")return d`
        ${this._sheetHead("Colar mensagem",r)}
        <label class="field">
          <span class="flabel">${m("message-square-text","lbl-ic")}Mensagem</span>
          <textarea rows="7" .value=${e.text} placeholder="Cole aqui a mensagem do WhatsApp, e-mail ou anotação…" @input=${p=>this._setForm({text:p.target.value,error:null})}></textarea>
        </label>
        ${s} ${c()}
        <div class="sheet-actions ${t.ready?"tri":""}">
          <button class="btn outline" @click=${()=>this._pasteClipboard()}>${m("clipboard-paste")}Colar</button>
          ${t.ready?d`<button class="btn outline" ?disabled=${!(e.text||"").trim()} @click=${()=>this._readText(!1)}>${m("notebook-text")}Como está</button>`:b}
          <button class="btn primary" ?disabled=${!(e.text||"").trim()} @click=${()=>this._readText(!0)}>${t.ready?d`${m("sparkles")}Organizar`:d`${m("plus")}Adicionar`}</button>
        </div>
        ${t.ready||t.off?b:d`<p class="sheet-note">Sem IA configurada: a mensagem vira uma folha do jeito que está.</p>`}
      `;if(e.step==="voice")return this._renderVoiceStep(this._sheetHead("Falar",()=>(this._stopVoice(),r())));if(e.step==="escrever")return d`
        ${this._sheetHead("Escrever",r,"pen-line")}
        <textarea class="review-text" .value=${e.result||""} aria-label="Texto da folha" placeholder="Escreva a folha…" @input=${p=>this._setForm({result:p.target.value})}></textarea>
        ${c()}
        <div class="sheet-actions">
          <button class="btn primary" ?disabled=${!(e.result||"").trim()||e.busy} @click=${()=>this._createFromText(e.result)}>${m("plus")}Adicionar${o?` em ${te(o.name,18)}`:""}</button>
        </div>
      `;if(e.step==="loading")return d`
        ${this._sheetHead("Lendo\u2026")}
        ${n}
        <div class="imp-loading"><span class="spin">${m("loader-circle")}</span><span>${e.loadingText||"Lendo\u2026"}</span></div>
        <div class="sheet-actions">
          <button class="btn outline" @click=${()=>{this._importToken=0,this._setForm({step:e.prevStep||"pick"})}}>${m("x")}Cancelar</button>
        </div>
      `;if(e.step==="review"){let p=e.provider==="local"?"texto original":e.provider?`lido por ${e.provider}`:"";return d`
        ${this._sheetHead("Revisar folha",r)}
        ${n}
        ${p?d`<p class="sheet-note top">${p[0].toUpperCase()}${p.slice(1)}.</p>`:b}
        ${e.heard?d`<div class="heard">${m("mic")}<span>${e.heard}</span></div>`:b}
        ${e.note?d`<div class="imp-error soft">${m("sparkles")}<span>${e.note}</span></div>`:b}
        <textarea class="review-text" .value=${e.result} aria-label="Texto da folha" @input=${h=>this._setForm({result:h.target.value})}></textarea>
        ${t.images?d`<div class="extra-row chip-row grid two">
              <button class="pick" @click=${()=>this._pickFiles("photos")}>${m("images")}<span>Mais fotos</span></button>
              <button class="pick" @click=${()=>this._openCamera()}>${m("scan-text")}<span>Digitalizar mais</span></button>
            </div>`:b}
        ${c()}
        <div class="sheet-actions">
          <button class="btn primary" ?disabled=${!(e.result||"").trim()} @click=${()=>this._createFromText(e.result)}>${m("plus")}Adicionar${o?` em ${te(o.name,18)}`:""}</button>
        </div>
      `}return d`
      ${this._sheetHead("Nova folha")}
      ${c(l)}
      <div class="imp-options">
        ${t.ready&&this._voice&&this._voice.ready?d`<button class="imp-opt" @click=${()=>(this._passoEntra(),this._setForm({step:"voice",error:null,heard:""}),this.updateComplete.then(()=>this._startVoice()))}>
              <span class="imp-ic">${m("mic")}</span>
              <span class="imp-tx"><b>Falar</b><small>Diga a anotação; a IA organiza</small></span>
              ${m("chevron-right")}
            </button>`:b}
        <button class="imp-opt" @click=${()=>(this._passoEntra(),this._setForm({step:"text",error:null}),this._focusSheetText())}>
          <span class="imp-ic">${m("message-square-text")}</span>
          <span class="imp-tx"><b>Colar mensagem</b><small>WhatsApp, e-mail, anotação</small></span>
          ${m("chevron-right")}
        </button>
        ${t.off?b:d`<button class="imp-opt" ?disabled=${!t.images} @click=${()=>this._pickFiles("photos")}>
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
            <button class="text-btn inline" @click=${()=>this._openAiSettings()}>${m("sparkles")}Ver IA</button></span></div>`:b}
      ${s}
    `}async _openBackups(){this._openSheet("backups",{}),await this._loadBackups(),this._sheet==="backups"&&this.requestUpdate()}_renderBackups(){let e=this._backups,t=a=>a>1048576?`${(a/1048576).toFixed(1).replace(".",",")} MB`:`${Math.max(1,Math.round(a/1024))} KB`;return d`
      ${this._sheetHead("Backups")}
      ${e?e.available===!1?d`<div class="imp-error">${m("circle-alert")}<span>A pasta share não está disponível para o app.</span></div>`:!e.backups||!e.backups.length?d`<p class="sheet-note top">Ainda não há backups.</p>`:d`<div class="data-list">
                ${e.backups.slice(0,10).map(a=>d`<div class="data-item"><div><b>${this._dateTime(a.date)}</b><span title=${a.name}>${t(a.size)} · ${a.name}</span></div>
                    <button class="btn outline sm" @click=${()=>this._confirmRestoreBackup(a)}>${m("archive-restore")}Restaurar</button></div>`)}
              </div>`:d`<div class="imp-loading"><span class="spin">${m("loader-circle")}</span><span>Carregando…</span></div>`}
    `}_renderVersions(){let e=this._form,t={"antes-de-importar":"antes de importar","antes-de-restaurar":"antes de restaurar","antes-de-apagar":"antes de apagar tudo"};return d`
      ${this._sheetHead("Vers\xF5es anteriores")}
      ${e.error?d`<div class="imp-error">${m("circle-alert")}<span>${e.error}</span></div>`:e.list==null?d`<div class="imp-loading"><span class="spin">${m("loader-circle")}</span><span>Carregando…</span></div>`:e.list.length?d`<div class="data-list">
                ${e.list.map(a=>d`<div class="data-item"><div><b>${this._dateTime(a.when)}</b><span>${Q(a.blocks,"bloco","blocos")} · ${Q(a.pages,"folha","folhas")} · ${t[a.reason]||"autom\xE1tica"}</span></div>
                    <button class="btn outline sm" @click=${()=>this._confirmRestoreVersion(a)}>${m("archive-restore")}Restaurar</button></div>`)}
              </div>`:d`<p class="sheet-note top">Ainda não há versões anteriores. Elas aparecem depois das primeiras alterações.</p>`}
    `}_renderConfirm(){let e=this._form,t=e.icon||En(e.label);return d`
      <div class="sheet-head"><h3 class="display">${m(t,"sh-ic")}${e.title}</h3></div>
      <p class="confirm-text">${e.text}</p>
      <div class="sheet-actions">
        <button class="btn outline" @click=${()=>this._sheetBack()}>${m("x")}Cancelar</button>
        <button class="btn ${e.danger||/^Apagar/.test(e.label)?"danger":"primary"}" @click=${()=>e.run()}>${m(t)}${e.label}</button>
      </div>
    `}_renderCamera(){let e=this._cam;if(!e)return b;let t=e.shots.length;return d`
      <div class="cam" role="dialog" aria-label="Digitalizar com IA">
        <video playsinline muted autoplay></video>
        ${e.flash?d`<div class="cam-flash" .key=${e.flash}></div>`:b}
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
              <p class="cam-hint">${e.status==="starting"?"Abrindo a c\xE2mera\u2026":t?`${Q(t,"p\xE1gina","p\xE1ginas")}. Fotografe outra ou toque em Pronto.`:"Enquadre a anota\xE7\xE3o e toque no bot\xE3o"}</p>`}
        <div class="cam-bottom">
          <div class="cam-shots">${e.shots.slice(-3).map(a=>d`<img src=${a.url} alt="" width="44" height="44" decoding="async" />`)}${t>3?d`<span>+${t-3}</span>`:b}</div>
          <button class="cam-shutter" aria-label="Fotografar" ?disabled=${e.status!=="live"||t>=6} @click=${()=>this._shoot()}><span></span></button>
          <button class="cam-done" ?disabled=${!t} @click=${()=>this._useShots()}>${m("check")}Pronto${t?` (${t})`:""}</button>
        </div>
      </div>
    `}_renderToast(){if(!this._toast)return b;let e=this._toast;return d`<div class="toast ${this._sheet?"has-sheet":""}" role="status">
      <span>${e.text}</span>
      ${e.action?d`<button @click=${()=>{this._toast=null,e.action.run()}}>${m(e.action.icon||(e.action.label==="Desfazer"?"rotate-ccw":"chevron-right"))}${e.action.label}</button>`:b}
    </div>`}};customElements.get("memoria-app")||customElements.define("memoria-app",lo);mo();var Ws=ys(location.search);Ws&&ks(window);var zn=document.getElementById("app"),fa=document.createElement("memoria-app");fa.janela=Ws;fa.env=Ms();fa.api=new ua;zn.replaceChildren(fa);})();
