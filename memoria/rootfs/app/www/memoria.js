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
`,r='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>',n='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',l='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg>',c='<svg class="ss-lupa" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',p=A=>String(A||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/\s+/g," ").trim(),h=()=>{if(document.getElementById("ss-css"))return;let A=document.createElement("style");A.id="ss-css",A.textContent=i,(document.head||document.documentElement).appendChild(A)};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",h):h();let u=A=>A.parentNode&&A.parentNode.host&&A.parentNode.nodeType===11?A.parentNode.host:A.parentNode||(A.host?A.host:null),f=A=>{let R=/rgba?\(([^)]+)\)/.exec(A||"");if(!R)return null;let j=R[1].split(/[ ,/]+/).filter(Boolean).map(Number);return{r:j[0],g:j[1],b:j[2],a:j.length>3?j[3]:1}},v=({r:A,g:R,b:j})=>(.2126*A+.7152*R+.0722*j)/255,$=(A,R)=>{let j=f(A)||(/^#([0-9a-f]{6})$/i.test(A)?{r:parseInt(A.slice(1,3),16),g:parseInt(A.slice(3,5),16),b:parseInt(A.slice(5,7),16)}:{r:100,g:160,b:240});return`rgba(${j.r},${j.g},${j.b},${R})`};function w(A){let R=getComputedStyle(A),j=st=>{for(let B of st){let L=R.getPropertyValue(B).trim();if(L)return L}return""},J=null;for(let st=A;st&&st.nodeType===1;st=u(st)){let B=f(getComputedStyle(st).backgroundColor);if(B&&B.a>.5){J=v(B)<.45;break}}J===null&&(J=!!(window.matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches));let O=s.theme&&s.theme()||{};J=O.dark??J;let k=O.accent||j(["--rv-accent","--a","--accent","--cor"])||"#64b5f6",Y=O.accent||j(["--rv-accent-ink","--a-text","--accent-text"])||k,nt=O.bg||j(["--rv-surface","--surface","--card"]),ct=O.fg||j(["--rv-text","--text","--fg","--ink"]),ut=O.muted||j(["--rv-muted","--muted","--mut"]);return{"--ss-bg":nt||(J?"#1b2229":"#ffffff"),"--ss-fg":ct||(J?"#e8edf3":"#141a22"),"--ss-mut":ut||(J?"#9aa6b4":"#5b6573"),"--ss-line2":J?"rgba(255,255,255,.18)":"rgba(0,0,0,.14)","--ss-a":Y,"--ss-soft":$(k,J?.22:.16),"--ss-soft2":J?"rgba(255,255,255,.06)":"rgba(0,0,0,.05)","--ss-scrim":j(["--rv-scrim","--scrim"])||"rgba(0,0,0,.45)","--ss-font":R.fontFamily||"system-ui, sans-serif"}}function y(A){let R=A.getAttribute("aria-label");if(R)return R;let j=A.getRootNode(),J=A.getAttribute("aria-labelledby");if(J&&j.getElementById){let k=J.split(/\s+/).map(Y=>(j.getElementById(Y)||{}).textContent||"").join(" ").trim();if(k)return k}if(A.id&&j.querySelector){let k=j.querySelector(`label[for="${CSS.escape(A.id)}"]`);if(k)return k.textContent.trim()}let O=A.closest("label, .field");if(O){let k=O.querySelector(".flabel, .label, legend, b, span");if(k&&!k.contains(A))return k.textContent.trim()}return""}function E(A){try{let k=s.icon&&s.icon(A);if(k)return k}catch{}let R=A.getRootNode(),j=[],J=A.getAttribute("aria-labelledby");J&&R.getElementById&&J.split(/\s+/).forEach(k=>j.push(R.getElementById(k))),A.id&&R.querySelector&&j.push(R.querySelector(`label[for="${CSS.escape(A.id)}"]`));let O=A.closest("label, .field, .campo");O&&j.push(O.querySelector("label, .lbl, .flabel, .label, legend, b, span"));for(let k of j){let Y=k&&!k.contains(A)&&k.querySelector("svg");if(Y)return Y.outerHTML}return l}function I(A){let R=A.closest?A.closest("dialog"):null;if(!R||!R.open)return!1;try{return R.matches(":modal")}catch{return!0}}function S(A){if(t||!A||A.disabled||A.multiple)return;let R=I(A),j=document.createElement(R?"dialog":"div");j.className="ss-wrap";for(let[L,X]of Object.entries(w(A)))j.style.setProperty(L,X);let J=y(A),O=document.createElement("div");O.className="ss-sheet",O.setAttribute("role","dialog"),O.setAttribute("aria-modal","true"),J&&O.setAttribute("aria-label",J),O.innerHTML=`<div class="ss-grab"></div><div class="ss-head"><span class="ss-ic" aria-hidden="true">${E(A)}</span><b></b><button type="button" class="ss-x" tabindex="-1" aria-label="Fechar">${r}</button></div><div class="ss-list" role="listbox"></div>`,O.querySelector(".ss-head b").textContent=J;let k=O.querySelector(".ss-list"),Y=null,nt="",ct=L=>{let X=document.createElement("button");if(X.type="button",X.className=`ss-opt${L.selected?" on":""}`,X.setAttribute("role","option"),X.setAttribute("aria-selected",L.selected?"true":"false"),X.disabled=L.disabled,X.innerHTML=`<span></span>${n}`,X.firstChild.textContent=L.label||L.textContent,L.dataset&&L.dataset.foto){let at=document.createElement("img");Object.assign(at,{className:"ss-foto",alt:"",width:40,height:40,loading:"lazy",decoding:"async"}),at.addEventListener("error",()=>at.remove()),at.src=L.dataset.foto,X.prepend(at)}X.dataset.ssTexto=p(`${X.firstChild.textContent} ${nt}`),X.addEventListener("click",()=>N(L.value)),L.selected&&(Y=X),k.appendChild(X)};for(let L of A.children)if(L.tagName==="OPTGROUP"){let X=document.createElement("div");X.className="ss-group",X.textContent=L.label,k.appendChild(X),nt=L.label||"";for(let at of L.children)at.tagName==="OPTION"&&!at.hidden&&ct(at);nt=""}else L.tagName==="OPTION"&&!L.hidden&&ct(L);let ut=[...k.querySelectorAll(".ss-opt")],st=null;if(ut.length>=e){let L=document.createElement("div");L.className="ss-busca";let X=(J?`Procurar em ${J}`:"Procurar").replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;");L.innerHTML=`${c}<input type="search" placeholder="Procurar" aria-label="${X}" autocomplete="off" spellcheck="false" enterkeyhint="search"><button type="button" class="ss-limpa" tabindex="-1" aria-label="Limpar a busca" hidden>${r}</button>`,st=L.querySelector("input");let at=L.querySelector(".ss-limpa"),U=document.createElement("p");U.className="ss-nada",U.setAttribute("role","status"),U.textContent="Nada com esse nome. Tente outra palavra.",U.hidden=!0;let G=()=>{let ot=p(st.value),ft=ot?ot.split(" "):[],x=!1;for(let M of ut){let T=ft.every(H=>M.dataset.ssTexto.includes(H));M.hidden=!T,T&&(x=!0)}for(let M of k.querySelectorAll(".ss-group")){let T=M.nextElementSibling,H=!1;for(;T&&!T.classList.contains("ss-group");T=T.nextElementSibling)T.hidden||(H=!0);M.hidden=!H}U.hidden=x,at.hidden=!st.value,k.scrollTop=0};st.addEventListener("input",G),st.addEventListener("keydown",ot=>{if(ot.key==="Enter"&&!ot.isComposing&&ot.keyCode!==229){ot.preventDefault();let ft=ut.find(x=>!x.hidden&&!x.disabled);ft&&st.value.trim()&&ft.click()}}),at.addEventListener("mousedown",ot=>ot.preventDefault()),at.addEventListener("click",()=>{st.value="",G(),matchMedia("(hover: hover) and (pointer: fine)").matches&&st.focus({preventScroll:!0})}),O.insertBefore(L,k),L.after(U),k.setAttribute("aria-label",J||"Op\xE7\xF5es")}let B=document.createElement("div");if(B.className="ss-back",j.append(B,O),document.body.appendChild(j),t={sel:A,wrap:j,pending:null,closing:!1},R){j.setAttribute("closedby","any");try{j.showModal()}catch{}j.addEventListener("cancel",L=>{L.preventDefault(),F()})}B.addEventListener("click",()=>F()),O.querySelector(".ss-x").addEventListener("click",()=>F()),j.addEventListener("keydown",L=>{if(L.key==="Escape")L.preventDefault(),L.stopPropagation(),F();else if(L.key==="ArrowDown"||L.key==="ArrowUp"){let X=[...k.querySelectorAll(".ss-opt:not(:disabled):not([hidden])")],at=X.indexOf(document.activeElement);if(st&&L.key==="ArrowUp"&&at<=0&&document.activeElement!==st){L.preventDefault(),st.focus();return}let U=document.activeElement===st?L.key==="ArrowDown"?X[0]:null:X[Math.max(0,Math.min(X.length-1,at+(L.key==="ArrowDown"?1:-1)))];U&&(L.preventDefault(),U.focus())}else st&&document.activeElement!==st&&L.key.length===1&&L.key!==" "&&!L.ctrlKey&&!L.metaKey&&!L.altKey&&st.focus({preventScroll:!0})});try{history.pushState(history.state,"")}catch{}requestAnimationFrame(()=>{st&&(O.style.height=`${O.offsetHeight}px`),j.classList.add("in"),Y?(Y.scrollIntoView({block:"center"}),Y.focus({preventScroll:!0})):O.querySelector(".ss-x").focus({preventScroll:!0})})}function F(A=null){if(!t||t.closing)return;t.closing=!0,t.pending=A;let R=t,j=()=>{if(t!==R)return;t=null,R.wrap.open&&R.wrap.close(),R.wrap.classList.remove("in"),R.wrap.classList.add("out"),setTimeout(()=>R.wrap.remove(),220);let J=R.sel;R.pending!==null&&J.value!==R.pending&&(J.value=R.pending,J.dispatchEvent(new Event("input",{bubbles:!0,composed:!0})),J.dispatchEvent(new Event("change",{bubbles:!0,composed:!0})));try{J.focus({preventScroll:!0})}catch{}};if(R.finish=j,R.byBack)return j();history.back(),setTimeout(j,400)}let N=A=>F(A);window.addEventListener("popstate",A=>{if(t){if(A.stopImmediatePropagation(),t.closing)return t.finish&&t.finish();t.byBack=!0,F()}});function K(A){let R=A.composedPath?A.composedPath():[A.target],j=R[0];if(j&&j.tagName==="SELECT")return j;if(typeof A.clientX!="number")return null;for(let J of R.slice(0,6)){if(!J||J.nodeType!==1||J===document.body||J===document.documentElement)break;for(let O of J.querySelectorAll("select")){if(O.disabled||O.multiple)continue;let k=O.getBoundingClientRect();if(k.width&&A.clientX>=k.left&&A.clientX<=k.right&&A.clientY>=k.top&&A.clientY<=k.bottom&&P(O,A.clientX,A.clientY))return O}}return null}function P(A,R,j){let J=A.style.getPropertyValue("pointer-events");A.style.setProperty("pointer-events","auto","important");let O=null;try{let k=A.getRootNode();O=(k.elementFromPoint?k:document).elementFromPoint(R,j)}catch{}return J?A.style.setProperty("pointer-events",J):A.style.removeProperty("pointer-events"),O===A}let tt=A=>{let R=A.composedPath?A.composedPath()[0]:A.target;return R&&R.tagName==="SELECT"&&!R.disabled&&!R.multiple?R:null};window.addEventListener("touchstart",A=>{let R=A.touches[0];o=R?{x:R.clientX,y:R.clientY}:null},{capture:!0,passive:!0}),window.addEventListener("touchend",A=>{let R=tt(A);if(!R||t)return;let j=A.changedTouches[0];o&&j&&Math.hypot(j.clientX-o.x,j.clientY-o.y)>10||(A.preventDefault(),a=Date.now(),S(R))},{capture:!0,passive:!1}),window.addEventListener("mousedown",A=>{tt(A)&&A.preventDefault()},!0),window.addEventListener("click",A=>{if(t)return;let R=K(A);R&&(A.preventDefault(),A.stopPropagation(),Date.now()-a>600&&S(R))},!0),window.addEventListener("keydown",A=>{let R=tt(A);!R||t||(A.key==="Enter"||A.key===" "||A.key==="F4"||A.altKey&&(A.key==="ArrowDown"||A.key==="ArrowUp"))&&(A.preventDefault(),S(R))},!0),s.open=S,s.close=()=>F()})();(function(){if(window.__haTema)return;var s={light:{bg:"#fafafa",card:"#ffffff"},dark:{bg:"#111111",card:"#1c1c1c"}},t={cores:{light:s.light,dark:s.dark},doHA:null,aplicar:r};window.__haTema=t;function e(){var u=[];try{window.parent&&window.parent!==window&&u.push(window.parent)}catch{}try{window.top&&window.top!==window&&u.indexOf(window.top)<0&&u.push(window.top)}catch{}for(var f=0;f<u.length;f++)try{var v=u[f].document,$=v&&v.querySelector("home-assistant");if($)return{win:u[f],doc:v,el:$}}catch{}return null}function a(u){var f=document.createElement("canvas").getContext("2d");if(!f)return!1;f.fillStyle="#000",f.fillStyle=u;var v=/^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})/i.exec(f.fillStyle),$=v?[parseInt(v[1],16),parseInt(v[2],16),parseInt(v[3],16)]:(f.fillStyle.match(/\d+(\.\d+)?/g)||[0,0,0]).map(Number);return(.2126*$[0]+.7152*$[1]+.0722*$[2])/255<.5}function o(u,f){try{var v=document.createElement("canvas");v.width=v.height=1;var $=v.getContext("2d");if(!$)return u;$.fillStyle="#010203",$.fillStyle=u;var w=String($.fillStyle);if(w.charAt(0)==="#"||w==="#010203"||!/^rgba?\(/.test(w))return u;$.fillStyle=f,$.fillRect(0,0,1,1),$.fillStyle=u,$.fillRect(0,0,1,1);var y=$.getImageData(0,0,1,1).data;return"#"+[y[0],y[1],y[2]].map(function(E){return(E<16?"0":"")+E.toString(16)}).join("")}catch{return u}}function i(){var u=e();if(!u)return null;try{var f=u.win.getComputedStyle(u.doc.documentElement),v=f.getPropertyValue("--primary-background-color").trim(),$=f.getPropertyValue("--ha-card-background").trim()||f.getPropertyValue("--card-background-color").trim();if(!v)return null;var w=u.el.hass&&u.el.hass.themes,y=w&&typeof w.darkMode=="boolean"?w.darkMode:a(v),E=s[y?"dark":"light"];return v=o(v,E.bg),{modo:y?"dark":"light",bg:v,card:$?o($,v):E.card}}catch{return null}}function r(){var u=i(),f=document.documentElement.style;t.doHA=u?u.modo:null,["light","dark"].forEach(function(v){var $=u&&u.modo===v?{bg:u.bg,card:u.card}:s[v];t.cores[v]=$,f.getPropertyValue("--ha-bg-"+v)!==$.bg&&f.setProperty("--ha-bg-"+v,$.bg),f.getPropertyValue("--ha-card-"+v)!==$.card&&f.setProperty("--ha-card-"+v,$.card)}),p()}var n=null,l=0;function c(){l||(l=setTimeout(function(){l=0,r()},60))}function p(){var u=e();if(!(!u||n===u.doc.documentElement||typeof MutationObserver!="function"))try{new MutationObserver(c).observe(u.doc.documentElement,{attributes:!0,attributeFilter:["style","class"]}),n=u.doc.documentElement}catch{}}r();try{var h=window.matchMedia&&matchMedia("(prefers-color-scheme: dark)");h&&h.addEventListener&&h.addEventListener("change",c)}catch{}document.addEventListener("visibilitychange",function(){document.hidden||c()}),setTimeout(r,400),setTimeout(r,2e3)})();function di(s=window){if(!s||s.__tecladoCalmo)return;s.__tecladoCalmo=!0;let t=s.matchMedia&&s.matchMedia("(hover: none) and (pointer: coarse)"),e=s.HTMLElement&&s.HTMLElement.prototype;if(t&&t.matches&&e&&e.focus){let r=null,n=0,l=null,c=0,p=w=>!w||!w.tagName||w.disabled||w.readOnly?!1:w.isContentEditable||w.tagName==="TEXTAREA"?!0:w.tagName==="INPUT"&&/^(text|search|email|number|tel|url|password|)$/.test((w.getAttribute("type")||"").toLowerCase()),h=w=>w.composedPath&&w.composedPath()[0]||w.target,u=()=>!!r||Date.now()-n<1e3,f=w=>{if(!l||Date.now()-c>1500)return!1;if(l===w||w.contains&&w.contains(l))return!0;let y=l.closest&&l.closest("label");return!!(y&&(y.contains(w)||y.htmlFor&&y.htmlFor===w.id))||!!(l.closest&&l.closest("[data-escrever]"))};s.addEventListener("pointerdown",w=>{l=h(w),c=Date.now()},!0),s.addEventListener("focusin",w=>{let y=h(w);if(!p(y)){r=null;return}if(!u()&&!f(y)){y.blur();return}r=y},!0),s.addEventListener("focusout",w=>{let y=h(w);p(y)&&(y===r&&(n=Date.now()),r=null)},!0);let v=()=>{let w=s.document&&s.document.activeElement;for(;w&&w.shadowRoot&&w.shadowRoot.activeElement;)w=w.shadowRoot.activeElement;return w},$=e.focus;e.focus=function(){if(!(p(this)&&!u()&&!p(v())&&!f(this)))return $.apply(this,arguments)}}let a=()=>{for(let r of[s.parent,s.top])try{if(!r||r===s)continue;let n=r.document&&r.document.scrollingElement;(r.scrollY||n&&n.scrollTop)&&r.scrollTo(0,0)}catch{}},o=0,i=()=>{a(),Date.now()<o&&s.setTimeout(i,60)};s.addEventListener("focusin",r=>{let n=r.composedPath&&r.composedPath()[0]||r.target;if(!n||!/^(INPUT|TEXTAREA)$/.test(n.tagName||""))return;let l=Date.now()>=o;o=Date.now()+900,l&&i()},!0),s.visualViewport&&s.visualViewport.addEventListener("resize",a)}function pi(s,t=window){if(!s)return"";if(t.matchMedia&&t.matchMedia("(hover: hover) and (pointer: fine)").matches)return s.focus({preventScroll:!0}),s.scrollIntoView({block:"center"}),"foco";let e=s.getBoundingClientRect();return e.top<0||e.bottom>(t.innerHeight||0)?(s.scrollIntoView({block:"center"}),"rolou"):""}(()=>{if(window.__textareas)return;let s=()=>`textareas:${(document.title||"app").split(/[·|-]/)[0].trim()}:`,t=h=>h.dataset.size||h.id||h.name||h.getAttribute("aria-label")||h.placeholder||"",e=h=>{try{return Number(localStorage.getItem(s()+h))||0}catch{return 0}},a=(h,u)=>{try{localStorage.setItem(s()+h,String(Math.round(u)))}catch{}},o=new WeakMap,i=typeof ResizeObserver=="function"?new ResizeObserver(h=>h.forEach(({target:u})=>{let f=parseFloat(u.style.height);!f||f===u.__tsSet||(clearTimeout(o.get(u)),o.set(u,setTimeout(()=>{let v=t(u),$=parseFloat(u.style.height);v&&$&&a(v,$),u.__tsSet=$},400)))})):null,r=h=>{if(!(h instanceof HTMLTextAreaElement)||h.dataset.size==="off"||h.__tsDone)return;h.__tsDone=!0,h.style.resize="vertical";let u=t(h),f=u&&e(u);f?(h.style.height=`${f}px`,h.__tsSet=f):typeof CSS<"u"&&typeof CSS.supports=="function"&&CSS.supports("field-sizing","content")&&(h.style.fieldSizing="content",h.style.maxBlockSize||(h.style.maxBlockSize="40vh")),i&&i.observe(h)},n=new WeakSet,l=h=>{!h||h.nodeType!==1||(h.tagName==="TEXTAREA"&&r(h),h.shadowRoot&&c(h.shadowRoot),h.querySelectorAll&&(h.querySelectorAll("textarea").forEach(r),h.querySelectorAll("*").forEach(u=>u.shadowRoot&&c(u.shadowRoot))))};function c(h){n.has(h)||(n.add(h),new MutationObserver(u=>u.forEach(f=>f.addedNodes.forEach(l))).observe(h,{childList:!0,subtree:!0}),h.querySelectorAll("textarea").forEach(r),h.querySelectorAll("*").forEach(u=>u.shadowRoot&&c(u.shadowRoot)))}window.__textareas={fit:r,keyOf:t};let p=()=>c(document.body||document.documentElement);document.body?p():document.addEventListener("DOMContentLoaded",p)})();var ka=globalThis,Uo=ka.ShadowRoot&&(ka.ShadyCSS===void 0||ka.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Wo=Symbol(),hi=new WeakMap,Aa=class{constructor(t,e,a){if(this._$cssResult$=!0,a!==Wo)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.i,e=this.t;if(Uo&&t===void 0){let a=e!==void 0&&e.length===1;a&&(t=hi.get(e)),t===void 0&&((this.i=t=new CSSStyleSheet).replaceSync(this.cssText),a&&hi.set(e,t))}return t}toString(){return this.cssText}},wt=s=>new Aa(typeof s=="string"?s:s+"",void 0,Wo),_e=(s,...t)=>{let e=s.length===1?s[0]:t.reduce((a,o,i)=>a+(r=>{if(r._$cssResult$===!0)return r.cssText;if(typeof r=="number")return r;throw Error("Value passed to 'css' function must be a 'css' function result: "+r+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(o)+s[i+1],s[0]);return new Aa(e,s,Wo)},Kl=(s,t)=>{if(Uo)s.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of t){let a=document.createElement("style"),o=ka.litNonce;o!==void 0&&a.setAttribute("nonce",o),a.textContent=e.cssText,s.appendChild(a)}},ui=Uo?s=>s:s=>s instanceof CSSStyleSheet?(t=>{let e="";for(let a of t.cssRules)e+=a.cssText;return wt(e)})(s):s,{is:Gl,defineProperty:Ql,getOwnPropertyDescriptor:Zl,getOwnPropertyNames:tc,getOwnPropertySymbols:ec,getPrototypeOf:ac}=Object,Pa=globalThis,mi=Pa.trustedTypes,oc=mi?mi.emptyScript:"",sc=Pa.reactiveElementPolyfillSupport,Ye=(s,t)=>s,Bo={toAttribute(s,t){switch(t){case Boolean:s=s?oc:null;break;case Object:case Array:s=s==null?s:JSON.stringify(s)}return s},fromAttribute(s,t){let e=s;switch(t){case Boolean:e=s!==null;break;case Number:e=s===null?null:Number(s);break;case Object:case Array:try{e=JSON.parse(s)}catch{e=null}}return e}},Ti=(s,t)=>!Gl(s,t),fi={attribute:!0,type:String,converter:Bo,reflect:!1,useDefault:!1,hasChanged:Ti};Symbol.metadata??=Symbol("metadata"),Pa.litPropertyMetadata??=new WeakMap;var ne=class extends HTMLElement{static addInitializer(t){this.o(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this.u&&[...this.u.keys()]}static createProperty(t,e=fi){if(e.state&&(e.attribute=!1),this.o(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){let a=Symbol(),o=this.getPropertyDescriptor(t,a,e);o!==void 0&&Ql(this.prototype,t,o)}}static getPropertyDescriptor(t,e,a){let{get:o,set:i}=Zl(this.prototype,t)??{get(){return this[e]},set(r){this[e]=r}};return{get:o,set(r){let n=o?.call(this);i?.call(this,r),this.requestUpdate(t,n,a)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??fi}static o(){if(this.hasOwnProperty(Ye("elementProperties")))return;let t=ac(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(Ye("finalized")))return;if(this.finalized=!0,this.o(),this.hasOwnProperty(Ye("properties"))){let e=this.properties,a=[...tc(e),...ec(e)];for(let o of a)this.createProperty(o,e[o])}let t=this[Symbol.metadata];if(t!==null){let e=litPropertyMetadata.get(t);if(e!==void 0)for(let[a,o]of e)this.elementProperties.set(a,o)}this.u=new Map;for(let[e,a]of this.elementProperties){let o=this.p(e,a);o!==void 0&&this.u.set(o,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let e=[];if(Array.isArray(t)){let a=new Set(t.flat(1/0).reverse());for(let o of a)e.unshift(ui(o))}else t!==void 0&&e.push(ui(t));return e}static p(t,e){let a=e.attribute;return a===!1?void 0:typeof a=="string"?a:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this.v=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this.m=null,this._()}_(){this.S=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this.$(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this.P??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this.P?.delete(t)}$(){let t=new Map,e=this.constructor.elementProperties;for(let a of e.keys())this.hasOwnProperty(a)&&(t.set(a,this[a]),delete this[a]);t.size>0&&(this.v=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Kl(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this.P?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this.P?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,a){this._$AK(t,a)}C(t,e){let a=this.constructor.elementProperties.get(t),o=this.constructor.p(t,a);if(o!==void 0&&a.reflect===!0){let i=(a.converter?.toAttribute!==void 0?a.converter:Bo).toAttribute(e,a.type);this.m=t,i==null?this.removeAttribute(o):this.setAttribute(o,i),this.m=null}}_$AK(t,e){let a=this.constructor,o=a.u.get(t);if(o!==void 0&&this.m!==o){let i=a.getPropertyOptions(o),r=typeof i.converter=="function"?{fromAttribute:i.converter}:i.converter?.fromAttribute!==void 0?i.converter:Bo;this.m=o;let n=r.fromAttribute(e,i.type);this[o]=n??this.T?.get(o)??n,this.m=null}}requestUpdate(t,e,a,o=!1,i){if(t!==void 0){let r=this.constructor;if(o===!1&&(i=this[t]),a??=r.getPropertyOptions(t),!((a.hasChanged??Ti)(i,e)||a.useDefault&&a.reflect&&i===this.T?.get(t)&&!this.hasAttribute(r.p(t,a))))return;this.M(t,e,a)}this.isUpdatePending===!1&&(this.S=this.k())}M(t,e,{useDefault:a,reflect:o,wrapped:i},r){a&&!(this.T??=new Map).has(t)&&(this.T.set(t,r??e??this[t]),i!==!0||r!==void 0)||(this._$AL.has(t)||(this.hasUpdated||a||(e=void 0),this._$AL.set(t,e)),o===!0&&this.m!==t&&(this.A??=new Set).add(t))}async k(){this.isUpdatePending=!0;try{await this.S}catch(e){Promise.reject(e)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this.v){for(let[o,i]of this.v)this[o]=i;this.v=void 0}let a=this.constructor.elementProperties;if(a.size>0)for(let[o,i]of a){let{wrapped:r}=i,n=this[o];r!==!0||this._$AL.has(o)||n===void 0||this.M(o,void 0,i,n)}}let t=!1,e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this.P?.forEach(a=>a.hostUpdate?.()),this.update(e)):this.U()}catch(a){throw t=!1,this.U(),a}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this.P?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}U(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this.S}shouldUpdate(t){return!0}update(t){this.A&&=this.A.forEach(e=>this.C(e,this[e])),this.U()}updated(t){}firstUpdated(t){}};ne.elementStyles=[],ne.shadowRootOptions={mode:"open"},ne[Ye("elementProperties")]=new Map,ne[Ye("finalized")]=new Map,sc?.({ReactiveElement:ne}),(Pa.reactiveElementVersions??=[]).push("2.1.2");var Yo=globalThis,gi=s=>s,Sa=Yo.trustedTypes,bi=Sa?Sa.createPolicy("lit-html",{createHTML:s=>s}):void 0,Xo="$lit$",Qt=`lit$${Math.random().toFixed(9).slice(2)}$`,Jo="?"+Qt,ic=`<${Jo}>`,be=document,Je=()=>be.createComment(""),Ke=s=>s===null||typeof s!="object"&&typeof s!="function",Ko=Array.isArray,Oi=s=>Ko(s)||typeof s?.[Symbol.iterator]=="function",No=`[ 	
\f\r]`,We=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,vi=/-->/g,xi=/>/g,fe=RegExp(`>|${No}(?:([^\\s"'>=/]+)(${No}*=${No}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),_i=/'/g,wi=/"/g,Di=/^(?:script|style|textarea|title)$/i,Go=s=>(t,...e)=>({_$litType$:s,strings:t,values:e}),d=Go(1),rc=Go(2),th=Go(3),vt=Symbol.for("lit-noChange"),g=Symbol.for("lit-nothing"),yi=new WeakMap,ge=be.createTreeWalker(be,129);function Fi(s,t){if(!Ko(s)||!s.hasOwnProperty("raw"))throw Error("invalid template strings array");return bi!==void 0?bi.createHTML(t):t}var Ri=(s,t)=>{let e=s.length-1,a=[],o,i=t===2?"<svg>":t===3?"<math>":"",r=We;for(let n=0;n<e;n++){let l=s[n],c,p,h=-1,u=0;for(;u<l.length&&(r.lastIndex=u,p=r.exec(l),p!==null);)u=r.lastIndex,r===We?p[1]==="!--"?r=vi:p[1]!==void 0?r=xi:p[2]!==void 0?(Di.test(p[2])&&(o=RegExp("</"+p[2],"g")),r=fe):p[3]!==void 0&&(r=fe):r===fe?p[0]===">"?(r=o??We,h=-1):p[1]===void 0?h=-2:(h=r.lastIndex-p[2].length,c=p[1],r=p[3]===void 0?fe:p[3]==='"'?wi:_i):r===wi||r===_i?r=fe:r===vi||r===xi?r=We:(r=fe,o=void 0);let f=r===fe&&s[n+1].startsWith("/>")?" ":"";i+=r===We?l+ic:h>=0?(a.push(c),l.slice(0,h)+Xo+l.slice(h)+Qt+f):l+Qt+(h===-2?n:f)}return[Fi(s,i+(s[e]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),a]},Ge=class s{constructor({strings:t,_$litType$:e},a){let o;this.parts=[];let i=0,r=0,n=t.length-1,l=this.parts,[c,p]=Ri(t,e);if(this.el=s.createElement(c,a),ge.currentNode=this.el.content,e===2||e===3){let h=this.el.content.firstChild;h.replaceWith(...h.childNodes)}for(;(o=ge.nextNode())!==null&&l.length<n;){if(o.nodeType===1){if(o.hasAttributes())for(let h of o.getAttributeNames())if(h.endsWith(Xo)){let u=p[r++],f=o.getAttribute(h).split(Qt),v=/([.?@])?(.*)/.exec(u);l.push({type:1,index:i,name:v[2],strings:f,ctor:v[1]==="."?Ca:v[1]==="?"?Ea:v[1]==="@"?qa:xe}),o.removeAttribute(h)}else h.startsWith(Qt)&&(l.push({type:6,index:i}),o.removeAttribute(h));if(Di.test(o.tagName)){let h=o.textContent.split(Qt),u=h.length-1;if(u>0){o.textContent=Sa?Sa.emptyScript:"";for(let f=0;f<u;f++)o.append(h[f],Je()),ge.nextNode(),l.push({type:2,index:++i});o.append(h[u],Je())}}}else if(o.nodeType===8)if(o.data===Jo)l.push({type:2,index:i});else{let h=-1;for(;(h=o.data.indexOf(Qt,h+1))!==-1;)l.push({type:7,index:i}),h+=Qt.length-1}i++}}static createElement(t,e){let a=be.createElement("template");return a.innerHTML=t,a}};function ve(s,t,e=s,a){if(t===vt)return t;let o=a!==void 0?e.N?.[a]:e.O,i=Ke(t)?void 0:t._$litDirective$;return o?.constructor!==i&&(o?._$AO?.(!1),i===void 0?o=void 0:(o=new i(s),o._$AT(s,e,a)),a!==void 0?(e.N??=[])[a]=o:e.O=o),o!==void 0&&(t=ve(s,o._$AS(s,t.values),o,a)),t}var Ma=class{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}R(t){let{el:{content:e},parts:a}=this._$AD,o=(t?.creationScope??be).importNode(e,!0);ge.currentNode=o;let i=ge.nextNode(),r=0,n=0,l=a[0];for(;l!==void 0;){if(r===l.index){let c;l.type===2?c=new za(i,i.nextSibling,this,t):l.type===1?c=new l.ctor(i,l.name,l.strings,this,t):l.type===6&&(c=new Ta(i,this,t)),this._$AV.push(c),l=a[++n]}r!==l?.index&&(i=ge.nextNode(),r++)}return ge.currentNode=be,o}V(t){let e=0;for(let a of this._$AV)a!==void 0&&(a.strings!==void 0?(a._$AI(t,a,e),e+=a.strings.length-2):a._$AI(t[e])),e++}},za=class Pi{get _$AU(){return this._$AM?._$AU??this.D}constructor(t,e,a,o){this.type=2,this._$AH=g,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=a,this.options=o,this.D=o?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,e=this._$AM;return e!==void 0&&t?.nodeType===11&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=ve(this,t,e),Ke(t)?t===g||t==null||t===""?(this._$AH!==g&&this._$AR(),this._$AH=g):t!==this._$AH&&t!==vt&&this.L(t):t._$litType$!==void 0?this.j(t):t.nodeType!==void 0?this.I(t):Oi(t)?this.H(t):this.L(t)}B(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}I(t){this._$AH!==t&&(this._$AR(),this._$AH=this.B(t))}L(t){this._$AH!==g&&Ke(this._$AH)?this._$AA.nextSibling.data=t:this.I(be.createTextNode(t)),this._$AH=t}j(t){let{values:e,_$litType$:a}=t,o=typeof a=="number"?this._$AC(t):(a.el===void 0&&(a.el=Ge.createElement(Fi(a.h,a.h[0]),this.options)),a);if(this._$AH?._$AD===o)this._$AH.V(e);else{let i=new Ma(o,this),r=i.R(this.options);i.V(e),this.I(r),this._$AH=i}}_$AC(t){let e=yi.get(t.strings);return e===void 0&&yi.set(t.strings,e=new Ge(t)),e}H(t){Ko(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,a,o=0;for(let i of t)o===e.length?e.push(a=new Pi(this.B(Je()),this.B(Je()),this,this.options)):a=e[o],a._$AI(i),o++;o<e.length&&(this._$AR(a&&a._$AB.nextSibling,o),e.length=o)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){let a=gi(t).nextSibling;gi(t).remove(),t=a}}setConnected(t){this._$AM===void 0&&(this.D=t,this._$AP?.(t))}},xe=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,a,o,i){this.type=1,this._$AH=g,this._$AN=void 0,this.element=t,this.name=e,this._$AM=o,this.options=i,a.length>2||a[0]!==""||a[1]!==""?(this._$AH=Array(a.length-1).fill(new String),this.strings=a):this._$AH=g}_$AI(t,e=this,a,o){let i=this.strings,r=!1;if(i===void 0)t=ve(this,t,e,0),r=!Ke(t)||t!==this._$AH&&t!==vt,r&&(this._$AH=t);else{let n=t,l,c;for(t=i[0],l=0;l<i.length-1;l++)c=ve(this,n[a+l],e,l),c===vt&&(c=this._$AH[l]),r||=!Ke(c)||c!==this._$AH[l],c===g?t=g:t!==g&&(t+=(c??"")+i[l+1]),this._$AH[l]=c}r&&!o&&this.W(t)}W(t){t===g?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},Ca=class extends xe{constructor(){super(...arguments),this.type=3}W(t){this.element[this.name]=t===g?void 0:t}},Ea=class extends xe{constructor(){super(...arguments),this.type=4}W(t){this.element.toggleAttribute(this.name,!!t&&t!==g)}},qa=class extends xe{constructor(t,e,a,o,i){super(t,e,a,o,i),this.type=5}_$AI(t,e=this){if((t=ve(this,t,e,0)??g)===vt)return;let a=this._$AH,o=t===g&&a!==g||t.capture!==a.capture||t.once!==a.once||t.passive!==a.passive,i=t!==g&&(a===g||o);o&&this.element.removeEventListener(this.name,this,a),i&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},Ta=class{constructor(t,e,a){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=a}get _$AU(){return this._$AM._$AU}_$AI(t){ve(this,t)}},nc={q:Xo,J:Qt,Z:Jo,F:1,G:Ri,K:Ma,X:Oi,Y:ve,tt:za,st:xe,it:Ea,et:qa,ht:Ca,ot:Ta},lc=Yo.litHtmlPolyfillSupport;lc?.(Ge,za),(Yo.litHtmlVersions??=[]).push("3.3.3");var zi=(s,t,e)=>{let a=e?.renderBefore??t,o=a._$litPart$;if(o===void 0){let i=e?.renderBefore??null;a._$litPart$=o=new za(t.insertBefore(Je(),i),i,void 0,e??{})}return o._$AI(s),o},Qo=globalThis;var ce=class extends ne{constructor(){super(...arguments),this.renderOptions={host:this},this.rt=void 0}createRenderRoot(){let t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this.rt=zi(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this.rt?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this.rt?.setConnected(!1)}render(){return vt}};ce._$litElement$=!0,ce.finalized=!0,Qo.litElementHydrateSupport?.({LitElement:ce});var cc=Qo.litElementPolyfillSupport;cc?.({LitElement:ce});(Qo.litElementVersions??=[]).push("4.2.2");var{tt:dc}=nc,$i=s=>s,pc=s=>s===null||typeof s!="object"&&typeof s!="function";var ki=(s,t)=>t===void 0?s?._$litType$!==void 0:s?._$litType$===t,hc=s=>s?._$litType$?.h!=null;var Ii=s=>s.strings===void 0,Ai=()=>document.createComment(""),le=(s,t,e)=>{let a=s._$AA.parentNode,o=t===void 0?s._$AB:t._$AA;if(e===void 0){let i=a.insertBefore(Ai(),o),r=a.insertBefore(Ai(),o);e=new dc(i,r,s,s.options)}else{let i=e._$AB.nextSibling,r=e._$AM,n=r!==s;if(n){let l;e._$AQ?.(s),e._$AM=s,e._$AP!==void 0&&(l=s._$AU)!==r._$AU&&e._$AP(l)}if(i!==o||n){let l=e._$AA;for(;l!==i;){let c=$i(l).nextSibling;$i(a).insertBefore(l,o),l=c}}}return e},re=(s,t,e=s)=>(s._$AI(t,e),s),uc={},Qe=(s,t=uc)=>s._$AH=t,Ho=s=>s._$AH,jo=s=>{s._$AR(),s._$AA.remove()},Ni=s=>{s._$AR()};var Tt=s=>(...t)=>({_$litDirective$:s,values:t}),jt=class{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,e,a){this.nt=t,this._$AM=e,this.ct=a}_$AS(t,e){return this.update(t,e)}update(t,e){return this.render(...e)}};var Xe=(s,t)=>{let e=s._$AN;if(e===void 0)return!1;for(let a of e)a._$AO?.(t,!1),Xe(a,t);return!0},Oa=s=>{let t,e;do{if((t=s._$AM)===void 0)break;e=t._$AN,e.delete(s),s=t}while(e?.size===0)},ji=s=>{for(let t;t=s._$AM;s=t){let e=t._$AN;if(e===void 0)t._$AN=e=new Set;else if(e.has(s))break;e.add(s),gc(t)}};function mc(s){this._$AN!==void 0?(Oa(this),this._$AM=s,ji(this)):this._$AM=s}function fc(s,t=!1,e=0){let a=this._$AH,o=this._$AN;if(o!==void 0&&o.size!==0)if(t)if(Array.isArray(a))for(let i=e;i<a.length;i++)Xe(a[i],!1),Oa(a[i]);else a!=null&&(Xe(a,!1),Oa(a));else Xe(this,s)}var gc=s=>{s.type==2&&(s._$AP??=fc,s._$AQ??=mc)},Ze=class extends jt{constructor(){super(...arguments),this._$AN=void 0}_$AT(t,e,a){super._$AT(t,e,a),ji(this),this.isConnected=t._$AU}_$AO(t,e=!0){t!==this.isConnected&&(this.isConnected=t,t?this.reconnected?.():this.disconnected?.()),e&&(Xe(this,t),Oa(this))}setValue(t){if(Ii(this.nt))this.nt._$AI(t,this);else{let e=[...this.nt._$AH];e[this.ct]=t,this.nt._$AI(e,this,0)}}disconnected(){}reconnected(){}};var Da=class{constructor(t){this.lt=t}disconnect(){this.lt=void 0}reconnect(t){this.lt=t}deref(){return this.lt}},Fa=class{constructor(){this.ut=void 0,this.dt=void 0}get(){return this.ut}pause(){this.ut??=new Promise(t=>this.dt=t)}resume(){this.dt?.(),this.ut=this.dt=void 0}};var Ra=class extends Ze{constructor(){super(...arguments),this.ft=new Da(this),this.vt=new Fa}render(t,e){return vt}update(t,[e,a]){if(this.isConnected||this.disconnected(),e===this.yt)return vt;this.yt=e;let o=0,{ft:i,vt:r}=this;return(async(n,l)=>{for await(let c of n)if(await l(c)===!1)return})(e,async n=>{for(;r.get();)await r.get();let l=i.deref();if(l!==void 0){if(l.yt!==e)return!1;a!==void 0&&(n=a(n,o)),l.commitValue(n,o),o++}return!0}),vt}commitValue(t,e){this.setValue(t)}disconnected(){this.ft.disconnect(),this.vt.pause()}reconnected(){this.ft.reconnect(this),this.vt.resume()}},eh=Tt(Ra),ah=Tt(class extends Ra{constructor(s){if(super(s),s.type!==2)throw Error("asyncAppend can only be used in child expressions")}update(s,t){return this.rt=s,super.update(s,t)}commitValue(s,t){t===0&&Ni(this.rt);let e=le(this.rt);re(e,s)}}),Si=s=>hc(s)?s._$litType$.h:s.strings,oh=Tt(class extends jt{constructor(s){super(s),this.bt=new WeakMap}render(s){return[s]}update(s,[t]){let e=ki(this.gt)?Si(this.gt):null,a=ki(t)?Si(t):null;if(e!==null&&(a===null||e!==a)){let o=Ho(s).pop(),i=this.bt.get(e);if(i===void 0){let r=document.createDocumentFragment();i=zi(g,r),i.setConnected(!1),this.bt.set(e,i)}Qe(i,[o]),le(i,void 0,o)}if(a!==null){if(e===null||e!==a){let o=this.bt.get(a);if(o!==void 0){let i=Ho(o).pop();Ni(s),le(s,void 0,i),Qe(s,[i])}}this.gt=t}else this.gt=void 0;return this.render(t)}});var sh=Tt(class extends jt{constructor(s){if(super(s),s.type!==1||s.name!=="class"||s.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(s){return" "+Object.keys(s).filter(t=>s[t]).join(" ")+" "}update(s,[t]){if(this.wt===void 0){this.wt=new Set,s.strings!==void 0&&(this._t=new Set(s.strings.join(" ").split(/\s/).filter(a=>a!=="")));for(let a in t)t[a]&&!this._t?.has(a)&&this.wt.add(a);return this.render(t)}let e=s.element.classList;for(let a of this.wt)a in t||(e.remove(a),this.wt.delete(a));for(let a in t){let o=!!t[a];o===this.wt.has(a)||this._t?.has(a)||(o?(e.add(a),this.wt.add(a)):(e.remove(a),this.wt.delete(a)))}return vt}}),bc={},Li=Tt(class extends jt{constructor(){super(...arguments),this.St=bc}render(s,t){return t()}update(s,[t,e]){if(Array.isArray(t)){if(Array.isArray(this.St)&&this.St.length===t.length&&t.every((a,o)=>a===this.St[o]))return vt}else if(this.St===t)return vt;return this.St=Array.isArray(t)?Array.from(t):t,this.render(t,e)}});var ih=Tt(class extends jt{constructor(){super(...arguments),this.key=g}render(s,t){return this.key=s,t}update(s,[t,e]){return t!==this.key&&(Qe(s),this.key=t),e}}),Bi=Tt(class extends jt{constructor(s){if(super(s),s.type!==3&&s.type!==1&&s.type!==4)throw Error("The `live` directive is not allowed on child or event bindings");if(!Ii(s))throw Error("`live` bindings can only contain a single expression")}render(s){return s}update(s,[t]){if(t===vt||t===g)return t;let e=s.element,a=s.name;if(s.type===3){if(t===e[a])return vt}else if(s.type===4){if(!!t===e.hasAttribute(a))return vt}else if(s.type===1&&e.getAttribute(a)===t+"")return vt;return Qe(s),t}});var Lo=new WeakMap,rh=Tt(class extends Ze{render(s){return g}update(s,[t]){let e=t!==this.lt;return e&&this.$t(void 0),(e||this.Tt!==this.xt)&&(this.lt=t,this.Et=s.options?.host,this.$t(this.xt=s.element)),g}$t(s){if(this.lt!==void 0)if(this.isConnected||(s=void 0),typeof this.lt=="function"){let t=this.Et??globalThis,e=Lo.get(t);e===void 0&&(e=new WeakMap,Lo.set(t,e)),e.get(this.lt)!==void 0&&this.lt.call(this.Et,void 0),e.set(this.lt,s),s!==void 0&&this.lt.call(this.Et,s)}else this.lt.value=s}get Tt(){return typeof this.lt=="function"?Lo.get(this.Et??globalThis)?.get(this.lt):this.lt?.value}disconnected(){this.Tt===this.xt&&this.$t(void 0)}reconnected(){this.$t(this.xt)}}),Mi=(s,t,e)=>{let a=new Map;for(let o=t;o<=e;o++)a.set(s[o],o);return a},Rt=Tt(class extends jt{constructor(s){if(super(s),s.type!==2)throw Error("repeat() can only be used in text expressions")}Ct(s,t,e){let a;e===void 0?e=t:t!==void 0&&(a=t);let o=[],i=[],r=0;for(let n of s)o[r]=a?a(n,r):r,i[r]=e(n,r),r++;return{values:i,keys:o}}render(s,t,e){return this.Ct(s,t,e).values}update(s,[t,e,a]){let o=Ho(s),{values:i,keys:r}=this.Ct(t,e,a);if(!Array.isArray(o))return this.Pt=r,i;let n=this.Pt??=[],l=[],c,p,h=0,u=o.length-1,f=0,v=i.length-1;for(;h<=u&&f<=v;)if(o[h]===null)h++;else if(o[u]===null)u--;else if(n[h]===r[f])l[f]=re(o[h],i[f]),h++,f++;else if(n[u]===r[v])l[v]=re(o[u],i[v]),u--,v--;else if(n[h]===r[v])l[v]=re(o[h],i[v]),le(s,l[v+1],o[h]),h++,v--;else if(n[u]===r[f])l[f]=re(o[u],i[f]),le(s,o[h],o[u]),u--,f++;else if(c===void 0&&(c=Mi(r,f,v),p=Mi(n,h,u)),c.has(n[h]))if(c.has(n[u])){let $=p.get(r[f]),w=$!==void 0?o[$]:null;if(w===null){let y=le(s,o[h]);re(y,i[f]),l[f]=y}else l[f]=re(w,i[f]),le(s,o[h],w),o[$]=null;f++}else jo(o[u]),u--;else jo(o[h]),h++;for(;f<=v;){let $=le(s,l[v+1]);re($,i[f]),l[f++]=$}for(;h<=u;){let $=o[h++];$!==null&&jo($)}return this.Pt=r,Qe(s,l),vt}}),Hi="important",vc=" !"+Hi,nh=Tt(class extends jt{constructor(s){if(super(s),s.type!==1||s.name!=="style"||s.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(s){return Object.keys(s).reduce((t,e)=>{let a=s[e];return a==null?t:t+`${e=e.includes("-")?e:e.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${a};`},"")}update(s,[t]){let{style:e}=s.element;if(this.Mt===void 0)return this.Mt=new Set(Object.keys(t)),this.render(t);for(let a of this.Mt)t[a]==null&&(this.Mt.delete(a),a.includes("-")?e.removeProperty(a):e[a]=null);for(let a in t){let o=t[a];if(o!=null){this.Mt.add(a);let i=typeof o=="string"&&o.endsWith(vc);a.includes("-")||i?e.setProperty(a,i?o.slice(0,-11):o,i?Hi:""):e[a]=o}}return vt}}),lh=Tt(class extends jt{constructor(s){if(super(s),s.type!==2)throw Error("templateContent can only be used in child bindings")}render(s){return this.At===s?vt:(this.At=s,document.importNode(s.content,!0))}}),Se=class extends jt{constructor(t){if(super(t),this.gt=g,t.type!==2)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(t){if(t===g||t==null)return this.kt=void 0,this.gt=t;if(t===vt)return t;if(typeof t!="string")throw Error(this.constructor.directiveName+"() called with a non-string value");if(t===this.gt)return this.kt;this.gt=t;let e=[t];return e.raw=e,this.kt={_$litType$:this.constructor.resultType,strings:e,values:[]}}};Se.directiveName="unsafeHTML",Se.resultType=1;var ch=Tt(Se);var ta=class extends Se{};ta.directiveName="unsafeSVG",ta.resultType=2;var gt=Tt(ta),Ci=s=>!pc(s)&&typeof s.then=="function",Ei=1073741823;var Vo=class extends Ze{constructor(){super(...arguments),this.Ot=Ei,this.Ut=[],this.ft=new Da(this),this.vt=new Fa}render(...t){return t.find(e=>!Ci(e))??vt}update(t,e){let a=this.Ut,o=a.length;this.Ut=e;let i=this.ft,r=this.vt;this.isConnected||this.disconnected();for(let n=0;n<e.length&&!(n>this.Ot);n++){let l=e[n];if(!Ci(l))return this.Ot=n,l;n<o&&l===a[n]||(this.Ot=Ei,o=0,Promise.resolve(l).then(async c=>{for(;r.get();)await r.get();let p=i.deref();if(p!==void 0){let h=p.Ut.indexOf(l);h>-1&&h<p.Ot&&(p.Ot=h,p.setValue(c))}}))}return vt}disconnected(){this.ft.disconnect(),this.vt.pause()}reconnected(){this.ft.reconnect(this),this.vt.resume()}},dh=Tt(Vo);var Vi=Symbol.for(""),xc=s=>{if(s?.r===Vi)return s?._$litStatic$},Zo=s=>({_$litStatic$:s,r:Vi});var qi=new Map,Ui=s=>(t,...e)=>{let a=e.length,o,i,r=[],n=[],l,c=0,p=!1;for(;c<a;){for(l=t[c];c<a&&(i=e[c],(o=xc(i))!==void 0);)l+=o+t[++c],p=!0;c!==a&&n.push(i),r.push(l),c++}if(c===a&&r.push(t[a]),p){let h=r.join("$$lit$$");(t=qi.get(h))===void 0&&(r.raw=r,qi.set(h,t=r)),e=n}return s(t,...e)},Wi=Ui(d),ph=Ui(rc);window.litDisableBundleWarning||console.warn("Lit has been loaded from a bundle that combines all core features into a single file. To reduce transfer size and parsing cost, consider using the `lit` npm package directly in your project.");(function(){if(typeof window>"u"||window.tecladoComputador)return;let s='a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]',t={ArrowLeft:-1,ArrowUp:-1,ArrowRight:1,ArrowDown:1,Home:-1/0,End:1/0},e=".btn.primary, .btn.pri, .sair-salvar, [data-principal]",a="rgb(26, 127, 55)",o="form, section, .panel, .card, .sec, [role=dialog]",i='button[aria-label^="Conversar"], [data-conversar]',r="[data-caminho], [role=tab], .tabs > button, .tabbar > button, #nav button",n="nav, aside, .side, #side, #lado",l=/^\s*(?:(?:ver|mostrar) (?:mais|menos)\b|mais \d+\s*$)/i,c='[aria-label="Voltar"], [data-voltar]',p=O=>O.checked===!0||O.classList.contains("on")||O.getAttribute("aria-checked")==="true"||O.getAttribute("aria-pressed")==="true"||O.getAttribute("aria-selected")==="true";function h(O){if(!O.name)return null;let Y=[...O.getRootNode().querySelectorAll('input[type="radio"]')].filter(ct=>ct.name===O.name&&ct.form===O.form),nt=O.parentElement;for(;nt&&!Y.every(ct=>nt.contains(ct));)nt=nt.parentElement;return nt}let u=()=>typeof matchMedia=="function"&&matchMedia("(hover: hover) and (pointer: fine)").matches;function f(){let O=document.activeElement;for(;O&&O.shadowRoot&&O.shadowRoot.activeElement;)O=O.shadowRoot.activeElement;return O}let v=O=>!!O&&O.getClientRects().length>0&&getComputedStyle(O).visibility!=="hidden";function $(O){return[...O.querySelectorAll(s)].filter(k=>k.tabIndex>=0&&!k.hasAttribute("data-sem-tab")&&!k.closest("[inert]")&&v(k))}function w(O,k){if(!O||!k)return null;let Y=[...O.querySelectorAll(k)].filter(v);return Y.length?Y[Y.length-1]:null}let y=(O,k)=>{for(let Y=k;Y;Y=Y.parentNode||Y.host)if(Y===O)return!0;return!1},E=()=>!!document.querySelector(".ss-wrap"),I=O=>!!O&&!!O.matches&&O.matches('textarea, [contenteditable]:not([contenteditable="false"]), input:not([type="checkbox"]):not([type="radio"]):not([type="button"]):not([type="submit"]):not([type="reset"]):not([type="range"]):not([type="color"]):not([type="file"])'),S=null,F=O=>{let k=S?S():null;for(let Y of[document.documentElement,k&&k.host])Y&&Y.getAttribute("data-foco")!==O&&Y.setAttribute("data-foco",O)};window.tecladoComputador=function(O){let k=Object.assign({raiz:()=>document,janelas:"",grupos:".chip-row, .seg, [role=radiogroup], [role=group]",adicionar:"",principal:e,resultados:"[data-resultados]",conversar:i,abas:r},O||{});S=k.raiz;let Y=[],nt=(b,C,D,z=!0)=>{!b||!b.addEventListener||(b.addEventListener(C,D,z),Y.push(()=>b.removeEventListener(C,D,z)))},ct=(b,C)=>{if(!C)return null;if(b&&typeof b.getElementById=="function")return b.getElementById(C)||document.getElementById?.(C)||null;let D=typeof CSS<"u"&&CSS.escape?CSS.escape(C):String(C).replace(/[^a-zA-Z0-9_-]/g,"\\$&");try{return b?.querySelector?.(`#${D}`)||document.getElementById?.(C)||null}catch{return document.getElementById?.(C)||null}};window.__teclasFoco||(window.__teclasFoco=!0,window.addEventListener("pointerdown",()=>F("ponteiro"),!0)),nt(window,"keydown",b=>{(b.key==="Tab"||/^(Arrow|Page)|^(Home|End)$/.test(b.key)&&!I(f()))&&F("teclado")},!0);let ut=b=>!!b&&!!b.matches&&b.matches('input[type="search"], input[data-busca], [data-busca] input'),st=b=>k.janelas&&b.closest&&b.closest(k.janelas)||k.raiz(),B=b=>{let C=st(b),D=b.closest(n),z=C?[...C.querySelectorAll('input[type="search"], input[data-busca], [data-busca] input')].filter(Q=>v(Q)&&Q.closest(n)===D&&Q.compareDocumentPosition(b)&Node.DOCUMENT_POSITION_FOLLOWING):[];return z.length?z[z.length-1]:null},L="li, [role=listitem], [role=option], tr, [data-resultado]",X=b=>[...b.querySelectorAll(s)].filter(C=>!!C.closest(L)&&y(b,C.closest(L))&&!C.matches("input, select, textarea")),at=b=>X(b).filter(C=>!C.disabled&&v(C)&&(C.tabIndex>=0||C.hasAttribute("data-res"))),U=b=>{let C=new Map;for(let D of at(b)){let z=D.closest(L);(!C.has(z)||D.hasAttribute("data-abre")&&!C.get(z).hasAttribute("data-abre"))&&C.set(z,D)}return[...C.values()]},G=b=>{let C=st(b),D=C?[...C.querySelectorAll(k.resultados)].filter(et=>b.compareDocumentPosition(et)&Node.DOCUMENT_POSITION_FOLLOWING):[],z=[...new Set(D.filter(et=>B(et)===b).flatMap(U))];if(z.length)return z;let Q=D.find(et=>U(et).length);return Q?U(Q):[]},ot=()=>{let b=k.raiz();if(b){for(let C of b.querySelectorAll(k.resultados)){let D=B(C);for(let z of X(C))if(D&&z.tabIndex>=0)z.setAttribute("data-res",z.getAttribute("tabindex")||""),z.tabIndex=-1;else if(!D&&z.hasAttribute("data-res")){let Q=z.getAttribute("data-res");Q?z.setAttribute("tabindex",Q):z.removeAttribute("tabindex"),z.removeAttribute("data-res")}}for(let C of b.querySelectorAll("button, a[href], [role=button]"))C.tabIndex<0||(l.test(C.textContent||"")||k.janelas&&C.matches(c)&&C.closest(k.janelas))&&(C.tabIndex=-1)}},ft=b=>b.matches('input[type="radio"]')?b.closest(k.grupos)||h(b):b.matches("button, [role=radio]")?b.closest(k.grupos):null,x=(b,C)=>C&&C.matches&&C.matches('input[type="radio"]')?[...b.querySelectorAll('input[type="radio"]')].filter(D=>!D.disabled&&D.name===C.name&&v(D)):[...b.querySelectorAll("button:not([disabled]), [role=radio], [role=tab]")].filter(D=>v(D)&&D.closest(k.grupos)===b),M=b=>{let C=k.raiz();if(C)for(let D of C.querySelectorAll(k.grupos)){let z=[...D.querySelectorAll("button, [role=radio]")].filter(et=>et.closest(k.grupos)===D&&!et.disabled&&(et.tabIndex>=0||et.hasAttribute("data-rod")));if(z.length<2)continue;let Q=z.includes(b)?b:z.find(p)||z[0];for(let et of z)if(et===Q){if(!et.hasAttribute("data-rod"))continue;let dt=et.getAttribute("data-rod");dt?et.setAttribute("tabindex",dt):et.removeAttribute("tabindex"),et.removeAttribute("data-rod")}else et.hasAttribute("data-rod")||(et.setAttribute("data-rod",et.getAttribute("tabindex")||""),et.tabIndex=-1)}},T=()=>{if(!k.adicionar||typeof k.adicionar!="string")return null;let b=k.raiz(),C=b?[...b.querySelectorAll(k.adicionar)].filter(D=>!D.disabled):[];return C.find(v)||C[0]||null},H=()=>{let b=k.raiz(),C=w(b,k.janelas);if(!C){let Q=f();if(C=Q&&Q.closest&&Q!==document.body?Q.closest(o):null,!C||!y(b,C))return null}let D=[...C.querySelectorAll(k.principal)].filter(Q=>!Q.disabled&&Q.getAttribute("aria-disabled")!=="true"&&!Q.closest("[inert]")&&v(Q)),z=D.filter(Q=>getComputedStyle(Q).backgroundColor===a);return z[z.length-1]||(C.matches(k.janelas||":not(*)")?D[D.length-1]:null)||null},_='input[type="search"], input[data-busca], [data-busca] input',q=b=>b?[...b.querySelectorAll(_)].filter(C=>!C.disabled&&!C.closest("[inert]")&&v(C)):[],W=()=>{let b=k.raiz(),C=q(w(b,k.janelas)||b);return C.find(D=>!D.closest(n))||C[0]||null},V=()=>{let b=k.raiz();return!b||w(b,k.janelas)?null:q(b).find(C=>!C.closest(n))||null},ht=()=>{if(!k.conversar||typeof k.conversar!="string")return null;let b=k.raiz();return(b?[...b.querySelectorAll(k.conversar)].filter(D=>!D.disabled&&!D.closest("[inert]")):[]).find(v)||null},Mt=()=>{let b=k.raiz(),C=w(b,k.janelas),D=C||b,z=D?[...D.querySelectorAll(".dobrar-tudo")].filter(dt=>!dt.hidden&&!dt.disabled&&!dt.closest("[inert]")&&v(dt)):[];if(!z.length)return null;let Q=f(),et=!C&&Q&&Q.closest&&Q!==document.body?Q.closest(o):null;return et&&z.find(dt=>y(et,dt))||z.find(dt=>!dt.closest(n))||z[0]},Ot=(b,C)=>{let D=(b.getAttribute("aria-label")||b.textContent||"").replace(/\s+/g," ").trim(),z=D?`${D} (${C})`:C;b.title!==z&&(b.title=z)};nt(window,"pointerover",b=>{if(b.pointerType&&b.pointerType!=="mouse")return;let C=b.composedPath().find(z=>z instanceof Element&&z.matches("input")&&ut(z));if(C)return C===W()&&Ot(C,"F1");let D=b.composedPath().find(z=>z instanceof Element&&z.matches("button, a[href], [role=button]"));D&&(D===T()?Ot(D,"F2"):D===H()?Ot(D,"F4"):D===ht()?Ot(D,"F3"):D.matches(".dobrar-tudo")&&D===Mt()&&Ot(D,D.getAttribute("data-estado")==="fechar"?"F6 ou Ctrl+<":"F6 ou Ctrl+>"))},!0);let Et=0;nt(window,"click",b=>{if(!b.detail||!k.abas||!u())return;let C=b.composedPath().find(et=>et instanceof Element&&et.matches(k.abas));if(!C||C.matches(".fab, .tab-add, [data-sem-procurar], input, textarea, select")||typeof k.adicionar=="string"&&k.adicionar&&C.matches(k.adicionar)||k.janelas&&C.closest(k.janelas))return;let D=++Et,z=0,Q=()=>{if(D!==Et)return;let et=k.raiz(),dt=f();if(dt&&dt!==document.body&&dt!==C&&dt!==(et&&et.host)&&dt.isConnected&&!C.contains(dt)&&!(dt.closest&&dt.closest(k.abas)))return;let qt=V();if(qt){f()!==qt&&qt.focus({preventScroll:!0});return}++z<10&&setTimeout(Q,60)};setTimeout(Q,0)},!0),nt(window,"keydown",b=>{if(b.defaultPrevented||b.altKey||E())return;if(b.ctrlKey||b.metaKey){let rt=b.key===">"||b.code==="Period"?"abrir":b.key==="<"||b.code==="Comma"?"fechar":"";if(!rt||b.repeat)return;let mt=Mt();if(!mt||!window.dobrarTudo)return;b.preventDefault(),b.stopPropagation(),window.dobrarTudo.alternar(mt,rt);return}let C=k.raiz(),D=w(C,k.janelas),z=f();if(b.key==="F6"){let rt=b.shiftKey||b.repeat?null:Mt();if(!rt)return;b.preventDefault(),b.stopPropagation(),rt.click();return}if(b.key==="F3"){if(b.shiftKey||b.repeat||D||!k.conversar)return;let rt=typeof k.conversar=="function"?null:ht();if(typeof k.conversar!="function"&&!rt)return;b.preventDefault(),b.stopPropagation(),rt?rt.click():k.conversar();return}if(b.key==="F1"){let rt=b.shiftKey||b.repeat?null:W();if(!rt)return;b.preventDefault(),b.stopPropagation(),F("teclado"),rt.focus(),rt.select?.();return}if(b.key==="F2"||b.key==="F4"){if(b.shiftKey||b.repeat)return;if(b.key==="F2"){if(D||!k.adicionar)return;if(b.preventDefault(),typeof k.adicionar=="function")k.adicionar();else{let mt=T();mt&&mt.click()}return}let rt=H();if(!rt)return;b.preventDefault(),b.stopPropagation(),z&&z!==rt&&z.matches&&z.matches("input, textarea, select, [contenteditable]")&&z.blur(),setTimeout(()=>{let mt=H()||rt;mt.isConnected&&mt.click()},0);return}let Q=(rt,mt=!0,$t=z)=>{let ie=new Set,_t=[];for(let kt of $(D)){let Ft=ft(kt);if(!Ft){_t.push(kt);continue}if(ie.has(Ft))continue;ie.add(Ft);let Yt=$(Ft).filter(Io=>ft(Io)===Ft);_t.push(Yt.find(p)||Yt[0]||kt)}if(!_t.length)return null;let It=y(D,$t)?ft($t):null,Nt=It?_t.findIndex(kt=>ft(kt)===It):_t.indexOf($t);return Nt<0&&!y(D,$t)&&(Nt=rt?0:-1),!mt&&(rt?Nt<=0:Nt>=_t.length-1)?null:rt?_t[(Nt<=0?_t.length:Nt)-1]:_t[(Nt+1)%_t.length]},et=z&&z.closest&&z.closest(L)?z.closest(k.resultados):null;if(b.key==="Tab"){if(ot(),et){let mt=B(et);if(b.shiftKey&&mt){b.preventDefault(),mt.focus();return}if(!D)return;let $t=Q(!1,!0,mt||z);if(!$t)return;b.preventDefault(),$t.focus();return}if(!D){M(z);return}let rt=Q(b.shiftKey);if(!rt)return;b.preventDefault(),rt.focus();return}if(!(b.key in t)||!z||!z.closest)return;if(b.key==="ArrowDown"&&ut(z)){let rt=G(z);if(!rt.length)return;ot(),b.preventDefault(),b.stopPropagation(),F("teclado"),rt[0].focus();return}if(et&&(b.key==="ArrowUp"||b.key==="ArrowDown"||b.key==="Home"||b.key==="End")){let rt=z.closest(L),mt=Nt=>Nt.closest(L)===rt,$t=B(et),ie=$t?G($t):[],_t=ie.some(mt)?ie:U(et),It=_t.findIndex(mt);if(It<0)return;b.preventDefault(),b.stopPropagation(),b.key==="Home"?_t[0].focus():b.key==="End"?_t[_t.length-1].focus():b.key==="ArrowDown"?_t[Math.min(_t.length-1,It+1)].focus():It>0?_t[It-1].focus():$t&&$t.focus();return}if(z.matches('input:not([type="checkbox"]):not([type="radio"]), textarea, select, [contenteditable]'))return;let dt=ft(z)||z.closest(k.grupos);if(et&&!dt){let rt=at(et).filter($t=>$t.closest(L)===z.closest(L)),mt=rt.includes(z)&&rt[rt.indexOf(z)+t[b.key]];if(!mt)return;b.preventDefault(),b.stopPropagation(),mt.focus();return}if(!dt||D&&!y(D,dt))return;let qt=x(dt,z),li=qt.indexOf(z);if(li<0||qt.length<2)return;let ci=rt=>{rt.focus(),rt.matches('input[type="radio"]')&&!rt.checked&&rt.click()};if(b.key==="ArrowUp"||b.key==="ArrowDown"){let rt=b.key==="ArrowDown",mt=z.getBoundingClientRect(),$t=mt.top+mt.height/2,ie=mt.left+mt.width/2,_t=kt=>{let Ft=kt.getBoundingClientRect();return[Ft.left+Ft.width/2,Ft.top+Ft.height/2]},It=qt.filter(kt=>kt!==z).map(kt=>[kt,..._t(kt)]).filter(([,,kt])=>rt?kt>$t+mt.height/2:kt<$t-mt.height/2);if(It.length){let kt=rt?Math.min(...It.map(Yt=>Yt[2])):Math.max(...It.map(Yt=>Yt[2])),Ft=It.filter(Yt=>Math.abs(Yt[2]-kt)<mt.height/2);Ft.sort((Yt,Io)=>Math.abs(Yt[1]-ie)-Math.abs(Io[1]-ie)),b.preventDefault(),b.stopPropagation(),ci(Ft[0][0]);return}if(!D)return;let Nt=Q(!rt,!1);b.preventDefault(),b.stopPropagation(),Nt&&Nt.focus();return}b.preventDefault(),b.stopPropagation();let zo=t[b.key],Jl=zo===-1/0?0:zo===1/0?qt.length-1:Math.max(0,Math.min(qt.length-1,li+zo));ci(qt[Jl])},!0);let Kt=(b,C,D=!0)=>{nt(window,b,C,D);let z=k.raiz();z&&z!==document&&nt(z,b,C,D)};Kt("contentvisibilityautostatechange",b=>{let C=b.target;C&&C.setAttribute&&C.setAttribute("data-offscreen",b.skipped?"true":"false")},!0);let se=0,He=0,Dt=null,Lt="",Gt=k.realce!==!1&&typeof MutationObserver=="function"&&typeof requestAnimationFrame=="function"?new MutationObserver(()=>{!se&&!He&&(He=requestAnimationFrame(()=>Ve()))}):null,Ve=b=>{se=He=0;let C=k.raiz();Dt&&!Dt.isConnected&&(Dt=Dt.id&&C&&[...C.querySelectorAll(_)].find(z=>z.id===Dt.id)||W());let D=Dt&&v(Dt)&&Dt.value||"";b&&D===Lt||(Lt=D,J(C,D),Gt&&(Gt.disconnect(),D.trim()&&C&&Gt.observe(C,{childList:!0,subtree:!0,characterData:!0,attributes:!0,attributeFilter:["hidden"]})))},Ue=b=>{k.realce===!1||!ut(b.target)||(Dt=b.target,clearTimeout(se),se=setTimeout(()=>Ve(!0),150))};Kt("input",Ue,!0),Kt("search",Ue,!0),Kt("click",b=>{if(b.defaultPrevented||typeof HTMLDialogElement<"u"&&"closedBy"in HTMLDialogElement.prototype)return;let C=b.target;if(!C||C.localName!=="dialog"||!C.open||C.getAttribute("closedby")!=="any")return;let D=C.getBoundingClientRect();if(!(D.top<=b.clientY&&b.clientY<=D.top+D.height&&D.left<=b.clientX&&b.clientX<=D.left+D.width)){let Q=typeof CustomEvent=="function"?new CustomEvent("cancel",{cancelable:!0}):null;(!Q||C.dispatchEvent?.(Q)!==!1)&&C.close?.()}},!1);let $a=N(k.raiz());return()=>{S===k.raiz&&(S=null);for(let b of Y)b();Y.length=0,clearTimeout(se),Gt?.disconnect(),$a?.()}};function N(O){if(!(O&&O.host))return A(O);let k=null,Y=null,nt=()=>{let ut=O.querySelector?.("main")||null;ut!==k&&(Y?.(),Y=null,k=ut,ut&&(Y=A(O)))},ct=typeof MutationObserver=="function"?new MutationObserver(nt):null;return ct?.observe(O,{childList:!0,subtree:!0}),nt(),()=>{ct?.disconnect?.(),Y?.()}}let K="M12 19V5M5 12l7-7 7 7",P="M12 5v14M19 12l-7 7-7-7",tt=160;function A(O){let k=!!(O&&O.host),Y=k?O.querySelector?.("main"):null;if(k&&!Y)return()=>{};let nt=k?O:document.head,ct=k?Y:document.body;if(!ct||!nt||(k?O.querySelector?.("#mwg-rolagem-css"):document.getElementById?.("mwg-rolagem-css")))return()=>{};let ut=document.createElement("style");ut.id="mwg-rolagem-css";let st=b=>document.createElementNS?document.createElementNS("http://www.w3.org/2000/svg",b):document.createElement(b),B=(b,C)=>`.mwg-topo{position:fixed;right:16px;bottom:var(--mwg-baixo,calc(16px + env(safe-area-inset-bottom,0px)));z-index:25;width:44px;height:44px;border-radius:50%;border:1px solid color-mix(in srgb,currentColor 16%,${b});background:${b};color:${C};box-shadow:0 4px 16px rgba(0,0,0,.16);display:grid;place-items:center;cursor:pointer;visibility:hidden;opacity:0;pointer-events:none;translate:0 12px;transition:visibility .22s,opacity .22s ease,translate .22s ease}`,L=[".mwg-topo svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}","@media (min-width:900px){.mwg-topo{bottom:var(--mwg-baixo,24px);right:24px}}","@media (prefers-reduced-motion:reduce){.mwg-topo{transition:none}}"],X=b=>[`${b}[data-rolagem-modo='fim'] .mwg-topo{left:calc(var(--mwg-fim-x,50%) - 22px);right:auto;bottom:var(--mwg-fim-y,24px)}`,`${b}[data-rolagem-modo='fim']:not([data-longe='1']) .mwg-topo{visibility:hidden;opacity:0;pointer-events:none;translate:0 12px}`,`${b}[data-rolagem-modo='fim'][data-longe='1'] .mwg-topo{visibility:visible;opacity:1;pointer-events:auto;translate:0 0}`];ut.textContent=k?[".mwg-prog{position:sticky;left:0;top:0;width:100%;height:2.5px;margin-bottom:-2.5px;pointer-events:none;z-index:20;transform-origin:0 50%;transform:scaleX(0);background:var(--rv-accent,#1a7f37)}","@media (prefers-reduced-motion:no-preference){@supports (animation-timeline:scroll()){@keyframes mwg-grow{from{transform:scaleX(0)}to{transform:scaleX(1)}}.mwg-prog{animation:mwg-grow auto linear both;animation-timeline:scroll(nearest block)}}}",".mwg-sentinela{height:0;width:0;visibility:hidden;pointer-events:none}",B("var(--rv-surface,#fff)","var(--rv-text,#111)"),...L,".mwg-topo:focus-visible{outline:2px solid var(--rv-accent,#1a7f37);outline-offset:2px}","main[data-rolado='1'] .mwg-topo{visibility:visible;opacity:1;pointer-events:auto;translate:0 0}",...X("main"),".root:has(.sheet,.sair-caixa,dialog[open]) .mwg-topo{visibility:hidden!important;opacity:0!important;pointer-events:none!important}"].join(`
`):[".mwg-prog{position:fixed;left:0;top:0;width:100%;height:2.5px;pointer-events:none;z-index:28;transform-origin:0 50%;transform:scaleX(0);background:var(--a,var(--accent,var(--verde,#1a7f37)))}","@media (prefers-reduced-motion:no-preference){@supports (animation-timeline:scroll()){@keyframes mwg-grow{from{transform:scaleX(0)}to{transform:scaleX(1)}}.mwg-prog{animation:mwg-grow auto linear both;animation-timeline:scroll(root block)}}}","html{container-type:scroll-state}",".mwg-sentinela{position:absolute;top:0;left:0;width:0;height:0;visibility:hidden;pointer-events:none}",B("var(--surface,var(--card,#fff))","var(--ink,var(--text,#111))"),...L,".mwg-topo:focus-visible{outline:2px solid var(--a,var(--accent,#1a7f37));outline-offset:2px}","html[data-rolado='1'] .mwg-topo{visibility:visible;opacity:1;pointer-events:auto;translate:0 0}","@supports (container-type:scroll-state){@container scroll-state(scrollable:top){.mwg-topo{visibility:visible;opacity:1;pointer-events:auto;translate:0 0}}}",...X("html"),"body:has(dialog[open],.veu,.folha.on,.chat.on,.janela:not([hidden]),.jn-fundo:not([hidden]),.sair-fundo:not([hidden])) .mwg-topo{visibility:hidden!important;opacity:0!important;pointer-events:none!important}"].join(`
`),nt.appendChild(ut);let at=document.createElement("div");at.className="mwg-prog",at.setAttribute("aria-hidden","true");let U=document.createElement("div");U.className="mwg-sentinela",U.setAttribute("aria-hidden","true"),ct.insertBefore(U,ct.firstChild||null),ct.insertBefore(at,U);let G=document.createElement("button");G.type="button",G.className="mwg-topo",G.setAttribute("aria-label","Ir para o come\xE7o"),G.setAttribute("title","Ir para o come\xE7o");let ot=st("svg");ot.setAttribute("viewBox","0 0 24 24"),ot.setAttribute("aria-hidden","true");let ft=st("path");ft.setAttribute("d",K),ot.appendChild(ft),G.appendChild(ot);let x=k?Y:window,M=k?Y:document.documentElement,T=k?Y:document,H=null,_=()=>H||T.querySelector?.('h1, [role="heading"][aria-level="1"]')||(k?Y:document.querySelector?.('main, [role="main"], #view'))||null,q=b=>{b&&(b.hasAttribute?.("tabindex")||b.setAttribute("tabindex","-1"),b.focus?.({preventScroll:!0}))},W=b=>!!b&&(b.scrollHeight||0)>(b.clientHeight||0)+1&&/auto|scroll/.test(String(getComputedStyle(b).overflowY)),V=()=>k?Y:document.scrollingElement||document.documentElement,ht=()=>{if(W(H))return H.scrollHeight-(H.scrollTop||0)-H.clientHeight;let b=V(),C=k?b.scrollTop||0:window.scrollY||0;return(b.scrollHeight||0)-C-((k?b.clientHeight:window.innerHeight)||0)},Mt=()=>{try{return Kt(Ot())}catch{return null}},Ot=()=>{let b=window.innerHeight||0,C=window.innerWidth||0;if(!b||!C)return 0;if(k){let D=Y.getBoundingClientRect?.();return D&&D.height?Math.max(0,Math.round(b-D.bottom)):0}if(typeof getComputedStyle!="function")return 0;for(let D=document.elementFromPoint?.(Math.round(C/2),b-2);D&&D.nodeType===1&&D!==document.body&&D!==document.documentElement;D=D.parentElement){if(!/fixed|sticky/.test(String(getComputedStyle(D).position)))continue;let z=D.getBoundingClientRect();if(z.height>0&&z.height<b*.4&&z.bottom>=b-4)return Math.max(0,Math.round(b-z.top))}return 0},Et=(b,C,D)=>{for(let z of(k?O:document).elementsFromPoint?.(b,C)||[])if(!(z===G||G.contains?.(z)))for(let Q=z;Q&&Q.nodeType===1&&Q!==Y&&Q!==document.body;Q=Q.parentElement){let et=getComputedStyle(Q);if(et.position!=="sticky"||!et.bottom||et.bottom==="auto")continue;let dt=Q.getBoundingClientRect();if(dt.height>0&&dt.height<D*.4)return dt.top}return null},Kt=b=>{let C=window.innerHeight||0,D=window.innerWidth||0;if(!C||!D||typeof getComputedStyle!="function")return b;let z=D>=900?24:16;for(let Q=0;Q<2;Q++){let et=C-(b?b+12:z),dt=[2,22,42].map(qt=>Et(D-z-22,et-qt,C)).filter(qt=>qt!==null);if(!dt.length)return b;b=Math.max(b,Math.round(C-Math.min(...dt)))}return b},se=null,He=()=>{let b=Mt();b!==null&&b!==se&&(se=b,b>0?G.style.setProperty("--mwg-baixo",b+12+"px"):G.style.removeProperty("--mwg-baixo")),ct.isConnected!==!1&&!(G.parentNode&&U.parentNode&&at.parentNode)&&(ct.insertBefore(G,ct.firstChild||null),ct.insertBefore(U,G),ct.insertBefore(at,U),Gt?.observe?.(U));let C=T.querySelector?.('[data-rolagem="fim"]'),D=C&&C.getClientRects().length?C:null;if(D!==H){H=D;let dt=D?"Ir para o fim":"Ir para o come\xE7o";G.setAttribute("aria-label",dt),G.setAttribute("title",dt),ft.setAttribute("d",D?P:K),D?M.setAttribute("data-rolagem-modo","fim"):M.removeAttribute("data-rolagem-modo")}if(!H)return M.removeAttribute("data-longe");M.setAttribute("data-longe",ht()>tt?"1":"0");let z=H.getBoundingClientRect(),Q=T.querySelector?.("[data-rolagem-pe]"),et=Q&&Q.getClientRects().length?Q.getBoundingClientRect():null;G.style.setProperty("--mwg-fim-x",Math.round(z.left+z.width/2)+"px"),G.style.setProperty("--mwg-fim-y",(et?Math.max(0,Math.round((window.innerHeight||0)-et.top))+12:24)+"px")},Dt=!1,Lt=()=>{if(Dt)return;Dt=!0;let b=()=>{Dt=!1,He()};typeof requestAnimationFrame=="function"?requestAnimationFrame(b):b()};G.addEventListener("click",()=>{let C=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth";if(H)return W(H)?H.scrollTo?.({top:H.scrollHeight,behavior:C}):x.scrollTo?.({top:V().scrollHeight||0,behavior:C}),q(H);x.scrollTo?.({top:0,behavior:C}),q(_())}),G.addEventListener("focusout",b=>{b.relatedTarget||q(_()||document.body)}),ct.insertBefore(G,U.nextSibling||null);let Gt=null;(k||!(typeof CSS<"u"&&CSS.supports?.("container-type","scroll-state")))&&typeof IntersectionObserver=="function"&&(Gt=new IntersectionObserver(b=>{for(let C of b)M?.setAttribute("data-rolado",C.isIntersecting?"0":"1")},k?{root:Y}:void 0),Gt.observe(U));let Ve=typeof MutationObserver=="function"?new MutationObserver(Lt):null;Ve?.observe(k?O:document.body,{childList:!0,subtree:!0});let Ue=k?Y:window;Ue.addEventListener?.("scroll",Lt,{passive:!0});let $a=k?O:document;return $a.addEventListener?.("scroll",Lt,{passive:!0,capture:!0}),window.addEventListener?.("resize",Lt),Lt(),()=>{Gt?.disconnect?.(),Ve?.disconnect?.(),Ue.removeEventListener?.("scroll",Lt,{passive:!0}),$a.removeEventListener?.("scroll",Lt,{passive:!0,capture:!0}),window.removeEventListener?.("resize",Lt),M.removeAttribute?.("data-rolagem-modo"),M.removeAttribute?.("data-longe");for(let b of[ut,at,U,G])b.parentNode&&b.parentNode.removeChild(b)}}let R="script, style, input, textarea, .busca-rapida, .busca, .search-box, [data-busca-fora], nav, aside, .side, #side, .brand-head, .top-acts, #tabbar",j=O=>O.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();function J(O,k,Y="busca-rapida"){if(typeof CSS>"u"||!CSS.highlights||typeof Highlight>"u"||typeof Range>"u")return 0;CSS.highlights.delete(Y);let nt=j(String(k||"")).replace(/\s+/g," ").trim();if(!nt||!O||!document.createTreeWalker)return 0;let ct=document.createTreeWalker(O,4),ut=[];for(let st=ct.nextNode();st;st=ct.nextNode()){let B=st.nodeValue||"";if(B.length<nt.length||!j(B).includes(nt))continue;let L=st.parentElement;if(!L||L.closest(R))continue;let X=[],at=[];for(let ot=0;ot<B.length;ot++){let ft=j(B[ot]);for(let x=0;x<ft.length;x++)X.push(ft[x]),at.push(ot)}let U=X.join(""),G=U.indexOf(nt);for(;G!==-1;){let ot=new Range;ot.setStart(st,at[G]),ot.setEnd(st,at[G+nt.length-1]+1),ut.push(ot),G=U.indexOf(nt,G+nt.length)}}return ut.length&&CSS.highlights.set(Y,new Highlight(...ut)),ut.length}window.realcarBusca=J})();(function(){if(typeof window>"u"||window.abaNova)return;let s=/^\/(?:(?:app|hassio\/ingress)\/[^/]+|[a-z0-9]+_[a-z0-9_.-]+(?=\/|$))/,t=/^\/api\/hassio_ingress\//;function e(){let n=[];try{window.parent&&window.parent!==window&&n.push(window.parent)}catch{}try{window.top&&window.top!==window&&window.top!==window.parent&&n.push(window.top)}catch{}for(let l of n){let c;try{c=String(l.location.pathname)}catch{continue}if(t.test(c))return null;let p=s.exec(c);if(p)return l.location.origin+p[0]}return null}function a(n){let l=e();if(!l)return null;let c=String(n||"").trim();return!c||c==="/"?l:l+(c[0]==="/"?c:"/"+c)}function o(n){let l=n.composedPath?n.composedPath():[];for(let c of l)if(c&&c.nodeType===1&&c.hasAttribute("data-caminho"))return c;return null}function i(n){let l=a(n.getAttribute("data-caminho"));return l?(window.open(l,"_blank","noopener"),!0):!1}function r(n){n=n||document,!n.__abaNova&&(n.__abaNova=!0,n.addEventListener("mousedown",l=>{l.button===1&&o(l)&&e()&&l.preventDefault()},!0),n.addEventListener("auxclick",l=>{if(l.button!==1)return;let c=o(l);c&&i(c)&&(l.preventDefault(),l.stopPropagation())},!0),n.addEventListener("click",l=>{if(l.button!==0||!(l.ctrlKey||l.metaKey))return;let c=o(l);c&&i(c)&&(l.preventDefault(),l.stopImmediatePropagation())},!0))}window.abaNova={ligar:r,endereco:a}})();(function(){if(typeof window>"u"||window.dobrarTudo)return;let s=y=>`<svg class="dt-ic" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${y}</svg>`,t=s('<path d="m7 20 5-5 5 5"/><path d="m7 4 5 5 5-5"/>'),e=s('<path d="m7 15 5 5 5-5"/><path d="m7 9 5-5 5 5"/>'),a=y=>y.getClientRects().length>0,o=y=>y.getAttribute("aria-expanded")!=="false",i=y=>y.getRootNode();function r(y,E){for(let I=y.parentElement;I;I=I.parentElement){if(I.matches(E))return I;let S=I.querySelector(":scope > "+E);if(S)return S}return null}function n(y,E=i(y),I=null){let S=y.getAttribute("data-escopo"),F=S&&S[0]==="^"?I||r(y,S.slice(1)):S&&E.querySelector&&E.querySelector(S)||E;return!F||!F.querySelectorAll?[]:[...F.querySelectorAll(y.getAttribute("data-cabecas")||"[aria-expanded]")].filter(N=>N!==y&&N.hasAttribute("aria-expanded")&&a(N))}function l(y,E){return E.cabeca?y.querySelector(E.cabeca):!E.topo||!y.parentElement?null:[...y.parentElement.children].find(I=>I!==y&&I.matches(E.topo))||null}function c(y){let E=document.createElement("button");return E.type="button",E.className="dobrar-tudo",E.tabIndex=-1,E.hidden=!0,E.setAttribute("data-cabecas",y.cabecas),E.setAttribute("data-escopo","^"+y.janela),E}function p(y){for(let E of h.get(y)||[])for(let I of y.querySelectorAll(E.janela)){if(I.hasAttribute("data-sem-dobrar"))continue;let S=I.querySelector(".dobrar-linha > .dobrar-tudo");if(S&&!S.parentElement.classList.contains("dt-janela"))continue;let F=l(I,E);if(F){S&&S.parentElement.remove();for(let tt of I.querySelectorAll(".dobrar-tudo.dt-cab"))tt.parentElement!==F&&tt.remove();if(F.querySelector(":scope > .dobrar-tudo"))continue;let K=c(E);K.classList.add("dt-cab");let P=F.children[F.children.length-1];P&&P.tagName==="BUTTON"?F.insertBefore(K,P):F.appendChild(K);continue}if(S){if(S.parentElement.parentElement===I)continue;S.parentElement.remove()}let N=document.createElement("div");N.className="dobrar-linha dt-janela",N.appendChild(c(E)),I.prepend(N)}}let h=new WeakMap;function u(y){if(!(!y||!y.querySelectorAll)){p(y);for(let E of y.querySelectorAll(".dobrar-tudo")){let I=n(E,y),S=I.some(o),F=S?"Fechar tudo":"Abrir tudo",N=I.length<(Number(E.getAttribute("data-min"))||1);E.hidden!==N&&(E.hidden=N),E.getAttribute("tabindex")!=="-1"&&E.setAttribute("tabindex","-1"),E.getAttribute("data-estado")!==(S?"fechar":"abrir")&&(E.setAttribute("data-estado",S?"fechar":"abrir"),E.innerHTML=`${S?t:e}<span class="dt-l">${F}</span>`),E.title!==F&&(E.title=F),(E.classList.contains("dt-cab")||E.classList.contains("dt-rot"))&&E.getAttribute("aria-label")!==F&&E.setAttribute("aria-label",F)}}}async function f(y,E){let I=i(y),S=y.getAttribute("data-escopo")||"",F=S[0]==="^"?S.slice(1):"",N=F?[...I.querySelectorAll(F)].indexOf(r(y,F)):-1,K=()=>F?y.isConnected?r(y,F):I.querySelectorAll(F)[N]||null:null,P=E==="fechar"||E==="abrir"?E==="fechar":n(y,I).some(o),tt=y.hasAttribute("data-todas");tt&&await v(I,!0);let A=new Set;for(let R=0;R<400;R++){let j=K();if(F&&!j)break;let J=n(y,I,j).find(O=>o(O)===P&&!A.has(O));if(!J)break;A.add(J),J.click()}tt&&await v(I,!1),u(I),setTimeout(()=>u(I),80)}async function v(y,E){let I=new CustomEvent("dobrartudo-todas",{detail:{liga:E,espera:null}});y.dispatchEvent(I),I.detail.espera&&await I.detail.espera}let $=new WeakSet;function w(y,E={}){if(!y)return;if(E.janelas&&h.set(y,[...h.get(y)||[],...E.janelas]),$.has(y))return u(y);$.add(y);let I=!1,S=()=>{I||(I=!0,requestAnimationFrame(()=>{I=!1,u(y)}))};new MutationObserver(S).observe(y,{subtree:!0,childList:!0,attributes:!0,attributeFilter:["aria-expanded","hidden"]}),y.addEventListener("click",F=>{let N=F.target&&F.target.closest&&F.target.closest(".dobrar-tudo");N&&(F.preventDefault(),f(N))}),y.addEventListener("beforematch",F=>{let N=F.target&&F.target.closest&&F.target.closest(".fechada")?.querySelector('[aria-expanded="false"]');N&&N.click()}),S()}window.dobrarTudo={observar:w,rotular:u,alternar:f}})();(()=>{if(window.semPular)return;let s=1e3,t=null,e=null,a=!1,o=0,i=w=>w===document.scrollingElement||w===document.documentElement||w===document.body;function r(w){for(let y=w;y&&(y=y.parentElement||y.parentNode&&y.parentNode.host||null,!(!y||i(y)));){let E=getComputedStyle(y).overflowY;if((E==="auto"||E==="scroll")&&y.scrollHeight>y.clientHeight)return y}return document.scrollingElement||document.documentElement}let n=w=>i(w)?window:w,l=()=>!!t&&t.el.isConnected&&performance.now()<=t.ate;function c(w,y){if(e&&e.p!==w&&p(),!e){let E=i(w)?document.body:w;e={p:w,c:E,alvo:n(w),base:parseFloat(getComputedStyle(E).paddingBottom)||0,px:0},e.alvo.addEventListener("scroll",v,{passive:!0})}e.px=Math.max(0,Math.round(y)),e.px?e.c.style.paddingBottom=`${e.base+e.px}px`:p()}function p(){e&&(e.c.style.removeProperty("padding-bottom"),t&&t.alvo===e.alvo||e.alvo.removeEventListener("scroll",v),e=null)}function h(){if(!e||l())return;let w=e.p,y=Math.floor(w.scrollHeight-w.clientHeight-w.scrollTop);y>0&&c(w,e.px-y)}function u(){t&&(t.alvo!==(e&&e.alvo)&&t.alvo.removeEventListener("scroll",v),t=null,clearTimeout(o),h())}function f(){if(!t)return;if(!l())return u();let w=Math.round(t.el.getBoundingClientRect().top-t.y0);if(Math.abs(w)<2)return;let y=t.p,E=y.scrollTop+w-(y.scrollHeight-y.clientHeight);E>0&&c(y,(e&&e.p===y?e.px:0)+E),y.scrollTop+=w}function v(){f(),h()}function $(w){if(!w||!w.getBoundingClientRect||a)return;a=!0,queueMicrotask(()=>a=!1),t&&u();let y=r(w);t={el:w,y0:w.getBoundingClientRect().top,ate:performance.now()+s,p:y,alvo:n(y)},t.alvo.addEventListener("scroll",v,{passive:!0}),clearTimeout(o),o=setTimeout(u,s+50),requestAnimationFrame(()=>{f(),requestAnimationFrame(f)})}for(let w of["wheel","touchmove","pointerdown"])window.addEventListener(w,()=>t&&u(),{capture:!0,passive:!0});window.semPular={segurar:$,acertar:f,solta:u,_estado:()=>({s:t,folga:e})}})();(function(){"use strict";if(typeof window>"u"||window.semCorte)return;var s=".seg > button, .btn, .chip, .pick, .pk, .escolha",t=.8,e=.05,a=12,o=["sc-sem-ic","sc-quebra","sc-parte"],i="(min-width: 1000px)",r=8,n=6,l=.9,c=".btn, .ghost, .ic-btn",p=`.sc-linha { grid-template-columns: repeat(var(--sc-n), minmax(0, 1fr)) !important; }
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
`,h=new WeakMap,u=new WeakSet,f=new WeakMap;function v(x){return!!(x.textContent||"").trim()}function $(x){if(!x.ownerDocument||!x.ownerDocument.createRange)return!1;var M=getComputedStyle(x);if(M.textOverflow!=="ellipsis"||M.overflowX==="visible"||M.whiteSpace==="normal"||/flex|grid/.test(String(M.display)))return!1;var T=x.ownerDocument.createRange();if(T.selectNodeContents(x),!T.getBoundingClientRect)return!1;var H=["paddingLeft","paddingRight","borderLeftWidth","borderRightWidth"].reduce(function(_,q){return _+(parseFloat(M[q])||0)},0);return T.getBoundingClientRect().width>x.getBoundingClientRect().width-H+.05}function w(x){function M(){return x.scrollWidth>x.clientWidth+1||x.scrollHeight>x.clientHeight+2}if(!M())return!1;if(getComputedStyle(x,"::before").position!=="absolute")return!0;x.classList.add("sc-mede");var T=M();return x.classList.remove("sc-mede"),T}function y(x){if(!x.getClientRects().length)return!1;if(w(x)||$(x))return!0;var M=f.get(x);if(M&&M.alto&&x.classList.contains("sc-quebra")&&x.offsetHeight>M.alto+1)return!0;for(var T=x.querySelectorAll("*"),H=0;H<T.length;H++){var M=T[H];if(!(M.closest("svg")||M.closest("[data-sc-fora]"))){var _=M.clientWidth;if(_&&(M.scrollWidth>_+1||$(M)))return!0}}return!1}function E(x){return!x||x==="transparent"||/^rgba\(.*,\s*0\)$/.test(x)||/\/\s*0\)$/.test(x)}function I(x){return parseFloat(x.borderLeftWidth)>0&&x.borderLeftStyle!=="none"&&!E(x.borderLeftColor)?!0:!E(x.backgroundColor)||!!x.backgroundImage&&x.backgroundImage!=="none"}function S(x){var M=x.ownerDocument.createRange(),T=1/0,H=-1/0;function _(W){for(var V=0;V<W.length;V++)W[V].width>0&&(T=Math.min(T,W[V].left),H=Math.max(H,W[V].right))}function q(W){for(var V=W.firstChild;V;V=V.nextSibling)if(V.nodeType===3){if(!String(V.nodeValue||"").trim()||!M.getClientRects)continue;M.selectNodeContents(V),_(M.getClientRects())}else if(V.nodeType===1){var ht=getComputedStyle(V);if(ht.display==="none"||ht.visibility==="hidden"||/absolute|fixed/.test(String(ht.position)))continue;!V.firstChild||String(V.localName).toLowerCase()==="svg"?_([V.getBoundingClientRect()]):q(V)}}return q(x),H>T?[T,H]:null}function F(x){if(!x.getClientRects().length||!x.ownerDocument||!x.ownerDocument.createRange)return!1;var M=getComputedStyle(x);if(!I(M))return!1;var T=S(x);if(!T)return!1;var H=x.getBoundingClientRect(),_=Math.min(n,(parseFloat(M.paddingLeft)||0)+(parseFloat(M.borderLeftWidth)||0)),q=Math.min(n,(parseFloat(M.paddingRight)||0)+(parseFloat(M.borderRightWidth)||0));return T[0]-H.left<_-.5||H.right-T[1]<q-.5}function N(x,M){M.antes||(M.antes=["font-size","min-height"].map(function(T){return[T,x.style.getPropertyValue(T),x.style.getPropertyPriority(T)]}))}function K(x){var M=f.get(x);M&&(o.forEach(function(T){x.classList.contains(T)&&x.classList.remove(T)}),M.antes&&M.antes.forEach(function(T){T[1]?x.style.setProperty(T[0],T[1],T[2]):x.style.removeProperty(T[0])}),f.delete(x))}function P(x,M,T,H){var _=f.get(x);if(_||(_={n:0,k:1,letra:0,antes:null},f.set(x,_)),M>=1&&!x.classList.contains("sc-quebra")){N(x,_);var q=H||x.offsetHeight;q&&(x.style.setProperty("min-height",q+"px","important"),_.alto=q),x.classList.add("sc-quebra")}M>=2&&_.k!==T&&(N(x,_),_.letra||(_.letra=parseFloat(getComputedStyle(x).fontSize)||0),_.letra&&x.style.setProperty("font-size",(_.letra*T).toFixed(2)+"px","important"),_.k=T),M>=3&&!x.classList.contains("sc-sem-ic")&&x.classList.add("sc-sem-ic"),M>=4&&!x.classList.contains("sc-parte")&&x.classList.add("sc-parte"),M>_.n&&(_.n=M)}function tt(x,M,T){var H=x.map(function(_){return M>=1&&!_.classList.contains("sc-quebra")?_.offsetHeight:0});x.forEach(function(_,q){P(_,M,T,H[q])})}function A(x){return x.some(y)}function R(x){return x.some(F)}function j(){return typeof window.matchMedia=="function"&&window.matchMedia(i).matches}function J(x){x.classList.remove("sc-linha"),x.style.removeProperty("--sc-n")}function O(x){return Math.max.apply(null,x.map(function(M){return M.offsetHeight}))}function k(x,M){if(!j()||M.length<2||M.length>r||!x.classList||x.hasAttribute("data-sc-grade"))return!1;var T=Array.prototype.filter.call(x.children,function(_){return _.getClientRects().length});if(T.length!==M.length||T.some(function(_){return M.indexOf(_)<0}))return!1;var H=getComputedStyle(x).display;return H==="grid"||H==="inline-grid"}function Y(x,M){var T=x.classList&&x.classList.contains("sc-linha");if(!k(x,M))return T&&J(x),!1;if(T)return x.style.setProperty("--sc-n",String(M.length)),!A(M)&&!R(M)?!0:(J(x),!1);var H={};if(M.forEach(function(q){H[Math.round(q.getBoundingClientRect().top)]=1}),Object.keys(H).length<2)return!1;var _=O(M);return x.style.setProperty("--sc-n",String(M.length)),x.classList.add("sc-linha"),!A(M)&&!R(M)&&O(M)<=_+1?!0:(J(x),!1)}function nt(x){if(!x.getClientRects().length||!x.ownerDocument||!x.ownerDocument.createRange)return!1;var M=x.ownerDocument.createRange();M.selectNodeContents(x);var T=M.getBoundingClientRect().width;return T>0&&T+2*n>x.getBoundingClientRect().width+.5}function ct(x){x.classList.remove("sc-duas"),x.style.removeProperty("--sc-h")}function ut(x,M){if(M.length<4||!x.classList||x.classList.contains("sc-linha")||x.hasAttribute("data-sc-grade"))return!1;var T=x.getAttribute("role")||"";if(T==="tablist")return!1;var H=getComputedStyle(x).display;if(!(H==="grid"||H==="inline-grid"||(H==="flex"||H==="inline-flex")&&(T==="radiogroup"||T==="group")))return!1;var _=Array.prototype.filter.call(x.children,function(V){return V.getClientRects().length});if(_.length!==M.length||_.some(function(V){return M.indexOf(V)<0}))return!1;var q=Math.round(M[0].getBoundingClientRect().top),W=0;return M.forEach(function(V){Math.abs(Math.round(V.getBoundingClientRect().top)-q)<=1&&W++}),W>=3}function st(x,M){if(x.classList&&x.classList.contains("sc-duas"))return!0;var T=window.innerWidth<=600;if(!ut(x,M)||!M.some(function(_){return y(_)||T&&nt(_)}))return!1;var H=Math.round(M[0].getBoundingClientRect().height);return H>=30&&x.style.setProperty("--sc-h",H+"px"),x.classList.add("sc-duas"),!0}var B=new WeakMap;function L(x,M){var T=M.filter(function(V){return V.getClientRects().length}),H=T[T.length-1];if(!(H&&B.get(x)===T.length&&H.classList.contains("sc-so"))&&(M.forEach(function(V){V.classList.contains("sc-so")&&V.classList.remove("sc-so")}),!(T.length<3||!x.classList||x.hasAttribute("data-sc-grade")||x.getAttribute("role")==="tablist")&&!(x.classList.contains("sc-linha")||x.classList.contains("sc-duas")||M.some(function(V){return V.matches(c)})))){var _=getComputedStyle(x).display;if(!(_!=="grid"&&_!=="inline-grid")&&!Array.prototype.some.call(x.children,function(V){return V.getClientRects().length&&T.indexOf(V)<0})){var q=T.map(function(V){return Math.round(V.getBoundingClientRect().top)}),W=q[q.length-1];Math.abs(q[1]-q[0])>1||Math.abs(q[q.length-2]-W)<=1||(H.classList.add("sc-so"),B.set(x,T.length))}}}function X(x){var M=Math.min.apply(null,x.map(function(T){var H=f.get(T);return H&&H.letra||parseFloat(getComputedStyle(T).fontSize)||1/0}));return Math.min(1,Math.max(t,a/M))}function at(x,M,T){var H=X(x);for(tt(x,M,T);M<4&&(A(x)||T-e>=Math.max(l,H)-1e-9&&R(x));){var _=M<3?H:t;M===1?(M=2,T===1&&(T=Math.max(1-e,_))):T>_+1e-9?T=Math.max(Math.round((T-e)*100)/100,_):M===2?(M=3,T=1):M=4,tt(x,M,T)}}function U(x){var M=h.get(x);return M||(M={botoes:s,pedido:!1,tudo:!0,mo:null,folha:null,tag:null,largura:-1},h.set(x,M)),M}function G(x,M){if(x.nodeType!==9&&"adoptedStyleSheets"in x&&typeof CSSStyleSheet=="function"){if(M.folha&&x.adoptedStyleSheets.indexOf(M.folha)>=0)return;try{var T=M.folha||new CSSStyleSheet;M.folha||T.replaceSync(p),M.folha=T,x.adoptedStyleSheets=x.adoptedStyleSheets.concat([T]);return}catch{M.folha=null}}var H=x.nodeType===9?x.head||x.documentElement:x;if(!(M.tag&&M.tag.parentNode===H)){var _=x.nodeType===9?x:x.ownerDocument||document;M.tag=_.createElement("style"),M.tag.setAttribute("data-semcorte",""),M.tag.textContent=p,H.appendChild(M.tag)}}function ot(x,M){M===void 0&&(M=!0);var T=U(x);G(x,T),M&&(Array.prototype.forEach.call(x.querySelectorAll(".sc-linha"),J),Array.prototype.forEach.call(x.querySelectorAll(".sc-duas"),ct),Array.prototype.forEach.call(x.querySelectorAll(".sc-so"),function(q){q.classList.remove("sc-so")}));var H=new Map;Array.prototype.forEach.call(x.querySelectorAll(T.botoes),function(q){if(q.closest("[data-sc-fora]")||!v(q))return K(q);M&&K(q);var W=q.parentNode;H.has(W)||H.set(W,[]),H.get(W).push(q)});var _=0;return H.forEach(function(q,W){var V=0,ht=1;if(q.forEach(function(Ot){var Et=f.get(Ot);Et&&Et.n>V&&(V=Et.n),Et&&Et.k<ht&&(ht=Et.k)}),!(!V&&Y(W,q))){var Mt=!V&&st(W,q);if(L(W,q),V)at(q,V,ht);else if(A(q)||!Mt&&R(q))at(q,1,1);else{Mt&&_++;return}_++}}),T.mo&&T.mo.takeRecords(),_}function ft(x,M){if(!x||u.has(x))return;var T=U(x);M&&M.botoes&&(T.botoes=M.botoes),u.add(x);var H=window.requestAnimationFrame?function(V){window.requestAnimationFrame(V)}:function(V){setTimeout(V,16)};function _(V){V&&(T.tudo=!0),!T.pedido&&(T.pedido=!0,H(function(){var ht=T.tudo;T.pedido=!1,T.tudo=!1;try{ot(x,ht)}catch{T.tudo=!0}}))}typeof MutationObserver=="function"&&(T.mo=new MutationObserver(function(){_(!1)}),T.mo.observe(x,{subtree:!0,childList:!0,characterData:!0,attributes:!0,attributeFilter:["class","hidden","open","aria-pressed","aria-expanded"]}));var q=x.host||x.documentElement;typeof ResizeObserver=="function"&&q&&new ResizeObserver(function(V){var ht=Math.round(V[0].contentRect.width);ht!==T.largura&&(T.largura=ht,_(!0))}).observe(q);var W=x.nodeType===9?x:x.ownerDocument;W&&W.fonts&&W.fonts.ready&&W.fonts.ready.then(function(){_(!0)},function(){}),_(!0)}window.semCorte={observar:ft,conferir:ot,corta:y,encosta:F,SELETOR:s}})();var Zt=[{id:"manha",label:"Manh\xE3",icon:"sunrise"},{id:"tarde",label:"Tarde",icon:"sun"},{id:"noite",label:"Noite",icon:"moon"}],_c={manha:"05:00",tarde:"12:00",noite:"18:00"},Xi=["pautado","quadriculado","pontilhado","liso"],Ce=s=>String(s).padStart(2,"0"),Ji=/^([01]?\d|2[0-3]):([0-5]\d)$/;var Bt=s=>{let t=Ji.exec(s||"");return t?`${Ce(Number(t[1]))}:${t[2]}`:null},Me=s=>{let t=Ji.exec(s||"");return t?Number(t[1])*60+Number(t[2]):null},we=s=>`${Ce(Math.floor(s/60))}:${Ce(s%60)}`,es=[0,60,120,180,240,360,480],wc=s=>Number.isInteger(s)&&s>=5&&s<=1440&&s%5===0,ts=s=>s&&wc(s.dur)?s.dur:0,Ia=s=>s<60?`${s} min`:s%60?`${Math.floor(s/60)} h ${Ce(s%60)}`:`${s/60} h`,yc=s=>s.some(t=>!t.dur)?0:Math.max(...s.map(t=>t.dur)),aa=s=>s.getHours()*60+s.getMinutes();function Xt(s){return{..._c,...s&&s.periods||{}}}var ea=s=>String(s||"").normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().replace(/\s+/g," ").trim(),Ct=(s,t)=>ea(s)===ea(t),oa=s=>{let t=typeof s=="string"?s.replace(/\s+/g," ").trim().slice(0,80):"";return ea(t)==="todos"?"":t},as=(s,t="")=>!!s&&!s.archived&&(!t||!s.owner||Ct(s.owner,t));function Ee(s,t){let e=Zt.map(o=>({id:o.id,min:Me(t[o.id])})).filter(o=>o.min!=null);e.sort((o,i)=>o.min-i.min);let a=e[e.length-1];for(let o of e)o.min<=s&&(a=o);return a?a.id:"manha"}var Yi={page:0,time:1,period:2};function Na(s,{person:t=""}={}){let e=Xt(s),a=s&&s.app&&s.app.owners_off===!0?"":t,o=(s&&s.blocks||[]).filter(l=>as(l,a)),i=new Map(o.map((l,c)=>[l.id,l.order!=null?l.order:c])),r=[];for(let l of o){for(let c of l.periods||[]){let p=Me(e[c]);p!=null&&r.push({min:p,block:l.id,page:null,kind:"period",period:c,dur:ts(l)})}for(let c of l.times||[]){let p=Me(c);p!=null&&r.push({min:p,block:l.id,page:null,kind:"time",dur:ts(l)})}}for(let l of s&&s.pages||[])if(i.has(l.block))for(let c of l.times||[]){let p=Me(c);p!=null&&r.push({min:p,block:l.block,page:l.id,kind:"page",dur:ts(l)})}r.sort((l,c)=>l.min-c.min||Yi[l.kind]-Yi[c.kind]||i.get(l.block)-i.get(c.block));let n=new Set;return r.filter(l=>{let c=`${l.min}|${l.block}|${l.page||""}`;return n.has(c)?!1:(n.add(c),!0)})}function sa(s,t){if(!s.length)return null;let e=null;for(let r of s)r.min<=t&&(e=r.min);e==null&&(e=s[s.length-1].min);let a=(t-e+1440)%1440,o=s.filter(r=>r.min===e&&(!r.dur||a<r.dur));if(!o.length)return null;let i=yc(o);return{min:e,entries:o,main:o[0],end:i?(e+i)%1440:null}}function Ki(s,t){let e=sa(s,t);return e?e.entries.length:0}function Gi(s,t){if(!s.length)return null;let e=[...new Set(s.map(r=>r.min))],a=e.find(r=>r>t),o=a??e[0];if(e.length===1&&sa(s,t))return null;let i=s.filter(r=>r.min===o);return{min:o,entries:i,main:i[0],tomorrow:a==null}}function os(s){let t=[];for(let e of s){let a=t[t.length-1];a&&a.min===e.min?a.entries.push(e):t.push({min:e.min,entries:[e],main:e})}return t}function ss(s,t,e=3){let a=os(s);if(!a.length)return[];let o=sa(s,t),i=o?a.findIndex(n=>n.min===o.min):a.findIndex(n=>n.min>t);i<0&&(i=0);let r=[];for(let n=0;n<Math.min(e,a.length);n++){let l=a[(i+n)%a.length];r.push(n===0&&o?{...l,entries:o.entries,main:o.main,now:!0,yesterday:l.min>t,tomorrow:!1,end:o.end}:{...l,now:!1,yesterday:!1,tomorrow:l.min<=t})}return r}function Qi(s,t=new Date,e=!0){let a=aa(t),o=new Date(t.getFullYear(),t.getMonth(),t.getDate());return e&&s>a&&o.setDate(o.getDate()-1),!e&&s<=a&&o.setDate(o.getDate()+1),`${o.getFullYear()}-${Ce(o.getMonth()+1)}-${Ce(o.getDate())}T${we(s)}`}var ye=["vermelho","laranja","verde","azul","lilas"];var La=ye.join("|"),is=()=>new RegExp(`\\*\\*(?=\\S)([^\\n]*?\\S)\\*\\*|\\+\\+(?=\\S)([^\\n]*?\\S)\\+\\+|\\{(${La}):([^{}\\n]+)\\}`,"g"),tr={negrito:"**",maior:"++"},Ba=s=>s.replace(/[*+]/g,"\\$&"),ra=s=>is().test(String(s||""));function Te(s,t=0,e={}){let a=String(s||""),o=[],i=is(),r=0,n,l=(c,p)=>{p>c&&o.push({text:a.slice(c,p),start:t+c,bold:!!e.bold,big:!!e.big,color:e.color||""})};for(;n=i.exec(a);)l(r,n.index),n[1]!=null?o.push(...Te(n[1],t+n.index+2,{...e,bold:!0})):n[2]!=null?o.push(...Te(n[2],t+n.index+2,{...e,big:!0})):o.push(...Te(n[4],t+n.index+n[3].length+2,{...e,color:n[3]})),r=n.index+n[0].length;return l(r,a.length),o}function ia(s,t={}){let e=String(s||""),a=[],o=is(),i=0,r,n=(l,c,p)=>l&&a.push({text:l,mark:c,bold:!!p.bold,big:!!p.big,color:p.color||""});for(;r=o.exec(e);){if(n(e.slice(i,r.index),!1,t),r[1]!=null||r[2]!=null){let l=r[1]!=null?"**":"++",c={...t,[r[1]!=null?"bold":"big"]:!0};n(l,!0,c),a.push(...ia(r[1]!=null?r[1]:r[2],c)),n(l,!0,c)}else{let l={...t,color:r[3]};n(`{${r[3]}:`,!0,l),a.push(...ia(r[4],l)),n("}",!0,l)}i=r.index+r[0].length}return n(e.slice(i),!1,t),a}function er(s,t,e=t){let a=new Set,o=[],i=0;return ia(s).forEach((r,n)=>{let l=i;if(i+=r.text.length,!r.mark)return;let c=o[o.length-1];if(!c||r.text!=="}"&&r.text!==c.text)return void o.push({i:n,de:l,text:r.text});o.pop(),c.de<=e&&i>=t&&a.add(c.i).add(n)}),a}var Ha=s=>Te(s).map(t=>t.text).join("");function Zi(s,t,e,a){let i=s.slice(t,e).split(`
`).map(r=>{let n=/^(\s*)([\s\S]*?)(\s*)$/.exec(r);return n[2]?n[1]+a(n[2])+n[3]:r}).join(`
`);return{text:s.slice(0,t)+i+s.slice(e),s:t,e:t+i.length}}function qe(s,t,e,a){s=String(s||""),t=Math.max(0,Math.min(t,s.length)),e=Math.max(t,Math.min(e,s.length));let o=s.slice(t,e),i=ye.includes(a)?a:"",r=tr[a];if(r)return s.slice(t-2,t)===r&&s.slice(e,e+2)===r?{text:s.slice(0,t-2)+o+s.slice(e+2),s:t-2,e:e-2}:new RegExp(`^${Ba(r)}[\\s\\S]+${Ba(r)}$`).test(o)?{text:s.slice(0,t)+o.slice(2,-2)+s.slice(e),s:t,e:e-4}:t===e?{text:`${s.slice(0,t)}${r}${r}${s.slice(e)}`,s:t+2,e:t+2}:Zi(s,t,e,h=>`${r}${h}${r}`);if(!i&&a!=="sem-cor")return{text:s,s:t,e};let n=/\{([a-z]+):$/.exec(s.slice(Math.max(0,t-12),t));if(n&&ye.includes(n[1])&&s[e]==="}"){let h=t-n[0].length;if(!i||i===n[1])return{text:s.slice(0,h)+o+s.slice(e+1),s:h,e:h+o.length};let u=`{${i}:`;return{text:s.slice(0,h)+u+o+s.slice(e),s:h+u.length,e:h+u.length+o.length}}let l=new RegExp(`^\\{(${La}):([^{}\\n]+)\\}$`).exec(o);if(l){if(!i||i===l[1])return{text:s.slice(0,t)+l[2]+s.slice(e),s:t,e:t+l[2].length};let h=`{${i}:${l[2]}}`;return{text:s.slice(0,t)+h+s.slice(e),s:t,e:t+h.length}}let c=o.replace(new RegExp(`\\{(?:${La}):([^{}\\n]+)\\}`,"g"),"$1");if(!i)return{text:s.slice(0,t)+c+s.slice(e),s:t,e:t+c.length};if(t===e){let h=`{${i}:`;return{text:`${s.slice(0,t)}${h}}${s.slice(e)}`,s:t+h.length,e:t+h.length}}let p=s.slice(0,t)+c+s.slice(e);return Zi(p,t,t+c.length,h=>`{${i}:${h.replace(/[{}]/g,"")}}`)}var ja=/[\p{L}\p{M}\p{N}_]/u;function ar(s,t,e){s=String(s||""),t=Math.max(0,Math.min(t,s.length));let a=ye.includes(e)?e:"",o=tr[e];if(!o&&!a&&e!=="sem-cor")return{text:s,s:t,e:t};let i=o?new RegExp(`${Ba(o)}(?=\\S)([^\\n]*?\\S)${Ba(o)}`,"g"):new RegExp(`\\{(${La}):([^{}\\n]+)\\}`,"g"),r;for(;r=i.exec(s);){let u=r.index,f=u+r[0].length;if(t<u||t>f||t===u&&u>0&&ja.test(s[u-1])||t===f&&f<s.length&&ja.test(s[f]))continue;let v=o?2:r[1].length+2,$=o?r[1]:r[2],w=I=>Math.max(u,Math.min(u+$.length,I-v));if(o||!a||a===r[1])return{text:s.slice(0,u)+$+s.slice(f),s:w(t),e:w(t)};let y=`{${a}:${$}}`,E=t+(a.length-r[1].length);return{text:s.slice(0,u)+y+s.slice(f),s:Math.max(u,E),e:Math.max(u,E)}}if(!a&&e==="sem-cor")return{text:s,s:t,e:t};if(e==="maior"){let u=s.lastIndexOf(`
`,t-1)+1,f=s.indexOf(`
`,t)<0?s.length:s.indexOf(`
`,t),v=s.slice(u,f);if(!v.trim())return qe(s,t,t,e);let $=v.length-v.trimStart().length,w=qe(s,u+$,u+v.trimEnd().length,e),y=t<u+$?t:t+2;return{text:w.text,s:y,e:y}}let n=t,l=t;for(;n>0&&ja.test(s[n-1]);)n--;for(;l<s.length&&ja.test(s[l]);)l++;if(n===l)return qe(s,t,t,e);let c=qe(s,n,l,e),p=c.text.indexOf(s.slice(n,l),n)-n,h=t+Math.max(0,p);return{text:c.text,s:h,e:h}}var or=120,$c=/[.,;:!?…'"»”’*]$/,Va=/\[([^[\]\n]{1,200})\]\((https?:\/\/[^\s()<>]+(?:\([^\s()<>]*\)[^\s()<>]*)*)\)|((?:https?:\/\/|www\.)[^\s<>"]+)|\[Foto ([a-z0-9]{7}[hvq])\](?!\()/gi;var sr="\\[Foto ([a-z0-9]{7}[hvq])\\](?!\\()",De=s=>[...String(s||"").matchAll(new RegExp(sr,"g"))].map(t=>t[1]),la=s=>`[Foto ${s}]`;function te(s){let t=String(s||"");return t.includes("[Foto ")?t.split(`
`).flatMap(e=>{let a=e.replace(new RegExp(` ?${sr}`,"g"),"");return a!==e&&!a.trim()?[]:[a]}).join(`
`):t}var Ua=(s,t)=>s.split(t).length-1;function na(s){let t;try{t=new URL(s)}catch{return null}if(t.protocol!=="http:"&&t.protocol!=="https:")return null;let e=t.hostname;return!e||!e.includes(".")&&e!=="localhost"||e.split(".").some(a=>!a||/^-|-$/.test(a))?null:t.href}function kc(s){let t=s;for(;;){let e=t.slice(-1);if($c.test(t))t=t.slice(0,-1);else if(e===")"&&Ua(t,"(")<Ua(t,")"))t=t.slice(0,-1);else if(e==="]"&&Ua(t,"[")<Ua(t,"]"))t=t.slice(0,-1);else break}return t}var Ac=s=>{try{return decodeURIComponent(s)}catch{return s}},Oe=(s,t)=>s.length>t?`${s.slice(0,t-1).trimEnd()}\u2026`:s;function Sc(s){try{return new URL(s).hostname.replace(/^www\./,"")}catch{return""}}function Mc(s){let t;try{t=new URL(s)}catch{return Oe(String(s||""),32)}let e=t.host.replace(/^www\./,""),a=["q","query","search_query","p","k"].map(r=>t.searchParams.get(r)).find(r=>r&&r.trim());if(a)return Oe(`${e} \xB7 ${a.trim().replace(/\s+/g," ")}`,40);let o=t.pathname.split("/").filter(Boolean).map(Ac);if(!o.length)return Oe(e+(t.search||t.hash?"/\u2026":""),36);let i=o.length>1?`${e}/\u2026/${o[o.length-1]}`:`${e}/${o[0]}`;return Oe(i+(i.length<36&&(t.search||t.hash)?"\u2026":""),36)}function Wa(s){let t=String(s||""),e=[],a=0,o=r=>{r>a&&e.push({type:"text",text:t.slice(a,r),start:a})};Va.lastIndex=0;let i;for(;i=Va.exec(t);){let r=i.index,n=r+i[0].length,l=null,c="";if(i[4]){if(!De(i[0]).length)continue;o(r),e.push({type:"foto",id:i[4],start:r,end:n}),a=n;continue}if(i[2]){if(l=na(i[2]),c=i[1].replace(/\s+/g," ").trim(),!c||!l){Va.lastIndex=r+1;continue}}else{if(r>0&&/[\p{L}\p{N}@/]/u.test(t[r-1]))continue;let p=kc(i[3]);n=r+p.length,/^www\./i.test(p)?l=p.length>4?na(`https://${p}`):null:l=na(p),Va.lastIndex=n}l&&(o(r),e.push({type:"link",url:l,name:Oe(c,or),label:c?Oe(c,40):Mc(l),start:r,end:n}),a=n)}return o(t.length),e}var rs=s=>Wa(s).some(t=>t.type!=="text");function xt(s,{domain:t=!1,marks:e=!1}={}){let a=te(s);return!a.trim()&&De(s).length?"Foto":Wa(a).map(o=>o.type==="text"?e?o.text:Ha(o.text):o.name?t?`${o.name} (${Sc(o.url)})`:o.name:o.label).join("")}function ir(s){let t=String(s||"").trim();return!t||/\s/.test(t)?null:/^https?:\/\//i.test(t)?na(t):/^[a-z][a-z0-9+.-]*:/i.test(t)&&!/^[^:/]+:\d+(\/|$)/.test(t)?null:na(`https://${t.replace(/^\/+/,"")}`)}function rr(s,t=""){let e=String(t||"").replace(/[[\]]/g,"").replace(/\s+/g," ").trim().slice(0,or);return e?`[${e}](${String(s).replace(/\(/g,"%28").replace(/\)/g,"%29")})`:s}var ns=5e4,Ht=s=>(s||"").normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase(),Jt=s=>Ht(s).replace(/\s+/g," ").trim(),Ya=(s,t)=>ls(Jt(s),Jt(t));function ls(s,t){return!t||!t.split(" ").every(e=>s.includes(e))?0:s.includes(t)?2:1}function cs(s,t,e=""){let a=Ht(t).replace(/\s+/g," ").trim(),o=Ht(s),i=Ht(e),r=a.split(" ").sort((n,l)=>i.includes(n)-i.includes(l)||l.length-n.length);for(let n of[a,...r])if(n&&o.includes(n))return o.indexOf(n);return-1}var Pt=s=>((s||"").split(`
`).find(t=>t.trim())||"").trim();function ds(s,t){let e=String(s||"").replace(/\s+$/,"");return e?`${e}
${t}`:String(t)}var nr=(s,t,e="")=>ds(s,rr(t,e)),lr=/^([ \t]*)(☐|☑|\[ \]|\[[xX]\])[ \t]?/,de="\u2610",Xa="\u2611";function St(s){let t=lr.exec(String(s||""));return t?{indent:t[1],done:t[2]===Xa||/x/i.test(t[2]),len:t[0].length}:null}var ps=s=>String(s||"").split(`
`).some(t=>lr.test(t));function cr(s,t){let e=String(s||"").split(`
`),a=e[t]!=null?St(e[t]):null;return a?(e[t]=`${a.indent}${a.done?de:Xa} ${e[t].slice(a.len)}`,e.join(`
`)):String(s||"")}function hs(s){let t=String(s||"").split(`
`),e=t.filter(a=>!(St(a)||{}).done);return{text:e.join(`
`),n:t.length-e.length}}var us=s=>String(s||"").split(`
`).map(t=>{let e=St(t);return e?`${e.indent}${de} ${t.slice(e.len)}`:t}).join(`
`);function Fe(s,t=ns){let e=[],a=0;for(;s.length-a>t;){let o=s.slice(a,a+t+1),i=o.lastIndexOf(`
`);i<=0&&(i=o.lastIndexOf(" "));let r=1;i<=0&&(r=0,i=/[\uD800-\uDBFF]/.test(o[t-1])?t-1:t),e.push({de:a,texto:s.slice(a,a+i)}),a+=i+r}return(!e.length||s.slice(a).trim())&&e.push({de:a,texto:s.slice(a)}),e}function ms(s,t,e){let a=new Set((s||[]).map(o=>o.color));return t.find(o=>!a.has(o))||e}function dr(s,t,e){let a=String(s||""),o=Math.max(0,Math.min(t,a.length)),i=o?a.lastIndexOf(`
`,o-1)+1:0,r=a.indexOf(`
`,o),n=r<0?a.length:r,l=a.slice(i,n),c=e.map(la).join(" ");return l.trim()?`${a.slice(0,n)}${De(l).length&&!te(l)?" ":`
`}${c}${a.slice(n)}`:a.slice(0,i)+c+a.slice(n)}function pr(s,t){let e=la(t);return String(s||"").split(`
`).flatMap(a=>{if(!a.includes(e))return[a];let o=a.split(` ${e}`).join("").split(`${e} `).join("").split(e).join("");return o.trim()?[o]:[]}).join(`
`)}var Ka=864e5,vs=30,Ga=60,Qa=14,Cc=7,fs=7,da=30,xs=16,Ec=14,qc=4;var gs=8,Tc=["jan","fev","mar","abr","mai","jun","jul","ago","set","out","nov","dez"],_s=s=>String(s).padStart(2,"0"),Re=s=>{let t=new Date(s);return`${t.getFullYear()}-${_s(t.getMonth()+1)}-${_s(t.getDate())}`},ze=s=>{let[t,e,a]=s.split("-").map(Number);return new Date(t,e-1,a)},ca=(s,t)=>Math.round((ze(t)-ze(s))/Ka),bs=(s,t)=>{let e=ze(s);return e.setDate(e.getDate()+t),Re(e.getTime())},Oc=s=>Re(s).slice(0,7),Ja=(s,t)=>String(s.nome).localeCompare(String(t.nome),"pt-BR");function Dc(s){let t=[];for(let e of String(s||"").split(`
`)){let a=St(e);if(!a)continue;let o=e.slice(a.len).replace(/\s+/g," ").trim().slice(0,200);o&&t.push({texto:o,feito:a.done})}return t}function Fc(s,t){let e=2166136261,a=String(t||"");for(let o=0;o<a.length;o++)e^=a.charCodeAt(o),e=Math.imul(e,16777619)>>>0;return`${s}:${e.toString(36)}`}function Rc(s){let t=s&&typeof s=="object"?s:{};return{desde:typeof t.desde=="string"?t.desde:"",edicoes:Array.isArray(t.edicoes)?t.edicoes.filter(e=>Array.isArray(e)&&typeof e[0]=="string"):[],marcas:Array.isArray(t.marcas)?t.marcas.filter(e=>Array.isArray(e)&&typeof e[0]=="string"):[],checks:t.checks&&typeof t.checks=="object"?t.checks:{}}}var hr=(s,t)=>Math.max(0,...t.map(e=>Number(e.updated)||Number(e.created)||0))||Number(s.updated)||Number(s.created)||0;function ur(s,{now:t=Date.now(),ownersOn:e=!0,who:a="*",includeArchived:o=!1,hist:i=null,blocos:r=null}={}){let n=Array.isArray(s&&s.blocks)?s.blocks:[],l=Array.isArray(s&&s.pages)?s.pages:[],c=Rc(i),p=Re(t),h=_=>!e||!a||a==="*"?!0:a==="__casa__"?!_.owner:(_.owner||"")===a,u=n.filter(_=>h(_)&&(!r||r.has(_.id))),f=u.filter(_=>o||!_.archived),v=u.filter(_=>!_.archived),$=new Map(u.map(_=>[_.id,[]]));for(let _ of l)$.has(_.block)&&$.get(_.block).push(_);let w=_=>$.get(_.id)||[],y=new Set(f.map(_=>_.id)),E=!r&&(!e||!a||a==="*"),I=new Set(n.map(_=>_.id)),S=_=>y.has(_)||E&&!I.has(_),F=v.map(_=>{let q=hr(_,w(_));return{id:_.id,nome:_.name,cor:_.color||"lilas",dias:q?Math.max(0,Math.floor((t-q)/Ka)):0}}).filter(_=>_.dias>=vs).sort((_,q)=>q.dias-_.dias||Ja(_,q)),N=new Map,K=new Map;for(let _ of f)for(let q of w(_)){let W=new Set([q.created,q.updated].filter(V=>Number(V)>0).map(V=>Re(Number(V))));for(let V of W)N.set(V,(N.get(V)||0)+1)}for(let[_,q,,W]of c.edicoes)S(q)&&K.set(_,(K.get(_)||0)+(Number(W)||1));let P=new Map(N);for(let[_,q]of K)P.set(_,Math.max(q,P.get(_)||0));let tt=[...P.keys()].filter(_=>_<=p&&P.get(_)>0).sort(),A=tt.length?tt[tt.length-1]:"",R=A?ca(A,p):null,j={},J=0,O=0;for(let[_,q]of P){if(_>p)continue;j[_.slice(0,7)]=(j[_.slice(0,7)]||0)+q;let W=ca(_,p);W<7?J+=q:W<14&&(O+=q)}let k=bs(p,-(xs-1)*7-ze(p).getDay()),Y=[],nt=0,ct=0;for(let _=0;_<xs;_++){let q=[];for(let W=0;W<7;W++){let V=bs(k,_*7+W);if(V>p){q.push(null);continue}let ht=P.get(V)||0;nt+=1,ht&&(ct+=1),q.push({dia:V,n:ht})}Y.push(q)}let ut=new Map,st=(_,q)=>ut.set(_,Math.max(ut.get(_)||0,q));for(let[_,q]of[...c.edicoes,...c.marcas])st(q,ze(_).getTime()+Ka-1);let B=new Map(l.map(_=>[_.id,_.block]));for(let[_,q]of Object.entries(s&&s.marks||{})){let W=q&&typeof q.at=="string"?new Date(`${q.at}:00`).getTime():NaN;B.has(_)&&Number.isFinite(W)&&st(B.get(_),W)}let L=new Map;for(let _ of Na(s||{},{person:""}))L.has(_.block)||L.set(_.block,new Set),L.get(_.block).add(_.min);let X=[];for(let _ of v){let q=L.get(_.id);if(!q||!q.size)continue;let W=Math.max(hr(_,w(_)),Number(_.created)||0,ut.get(_.id)||0),V=0,ht=Re(W||t);for(let Mt=0;Mt<=400&&ht<=p;Mt++,ht=bs(ht,1)){let Ot=ze(ht);for(let Et of q){let Kt=new Date(Ot.getFullYear(),Ot.getMonth(),Ot.getDate(),Math.floor(Et/60),Et%60).getTime();Kt>W&&Kt<=t&&(V+=1)}}V>=Cc&&X.push({id:_.id,nome:_.name,cor:_.color||"lilas",vezes:V,dias:Math.max(0,Math.floor((t-W)/Ka)),porDia:q.size})}X.sort((_,q)=>q.vezes-_.vezes||Ja(_,q));let at=[];for(let _ of f)for(let q of w(_))for(let W of Dc(q.text)){if(W.feito)continue;let V=Fc(q.id,W.texto),ht=c.checks[V],Mt=Array.isArray(ht)&&typeof ht[0]=="string"?ht[0]:Re(Number(q.updated)||Number(q.created)||t);at.push({chave:V,bloco:_.id,nome:_.name,cor:_.color||"lilas",folha:q.id,texto:W.texto,desde:Mt,dias:Math.max(0,ca(Mt,p))})}at.sort((_,q)=>q.dias-_.dias||Ja(_,q));let U=at.filter(_=>_.dias>=da).length,G=new Date(t),ot=[],ft=new Map;for(let _=5;_>=0;_--){let q=new Date(G.getFullYear(),G.getMonth()-_,1),W={ym:`${q.getFullYear()}-${_s(q.getMonth()+1)}`,label:Tc[q.getMonth()],folhas:0};ot.push(W),ft.set(W.ym,W)}for(let _ of f)for(let q of w(_)){let W=ft.get(Oc(Number(q.created)||Number(q.updated)||0));W&&(W.folhas+=1)}let x=new Map;for(let[_,q,W,V]of c.edicoes){if(!W||!S(q)||_>p)continue;let ht=7-Math.floor(ca(_,p)/7);ht<0||ht>7||(x.has(W)||x.set(W,{nome:W,semanas:[0,0,0,0,0,0,0,0]}),x.get(W).semanas[ht]+=Number(V)||1)}let M=[...x.values()].map(_=>({..._,ultimas4:_.semanas.slice(4).reduce((q,W)=>q+W,0),antes4:_.semanas.slice(0,4).reduce((q,W)=>q+W,0)})).sort((_,q)=>q.ultimas4-_.ultimas4||Ja(_,q)),T=!c.desde||ca(c.desde,p)<Ec,H=new Set([...M.map(_=>_.nome),...v.map(_=>_.owner).filter(Boolean)].map(ea));return{resumo:{blocos:f.length,arquivados:u.filter(_=>!!_.archived).length,folhas:f.reduce((_,q)=>_+w(q).length,0),parados:F.filter(_=>_.dias>Ga).length,semEscrever:R,itensVelhos:U,abremSemEscrita:X.length},parados:F,habito:{semanas:Y,ultimoDia:A,diasSemEscrever:R,diasEscritos:ct,diasNoCalendario:nt,porMes:j,semana:J,semanaAntes:O},semEscrita:X,abertos:at,ritmo:ot,pessoas:e?M:[],pessoasCasa:e?H.size:0,juntando:T}}var Pe=(s,t,e)=>`${s} ${s===1?t:e}`,Pc=s=>`${s.slice(8,10)}/${s.slice(5,7)}`,mr=s=>s<=0?0:s===1?1:s===2?2:s<=4?3:4;function ws(s){let t=s.resumo,e=t.semEscrever;return[{id:"parados",titulo:"Parados",ic:"archive",valor:String(t.parados),nota:`h\xE1 mais de ${Ga} dias`,ruim:t.parados>0},{id:"sem_escrever",titulo:"Sem escrever",ic:"pen-line",valor:e==null?"\u2014":Pe(e,"dia","dias"),nota:e==null?"nenhuma folha":e>=Qa?"di\xE1rio parado":"desde a \xFAltima folha",ruim:e!=null&&e>=Qa},{id:"itens",titulo:"Itens abertos",ic:"list-checks",valor:String(t.itensVelhos),nota:`h\xE1 ${da} dias ou mais`,ruim:t.itensVelhos>0}]}var zc=s=>{let[t,e]=String(Math.round(s*10)/10).split(".");return`${t.replace(/\B(?=(\d{3})+(?!\d))/g,".")}${e?`,${e}`:""}`};function Ic(s){let t=s.slice(0,4).map(i=>i.folhas),e=t.reduce((i,r)=>i+r,0)/t.length,a=s[4].folhas;if(e<1)return{sinal:"neutro",sub:"Folhas novas por m\xEAs"};let o=`${zc(e)} por m\xEAs`;return a>=e?{sinal:"bom",sub:`${s[4].label}: na m\xE9dia ou acima (${o})`}:a<e/2?{sinal:"ruim",sub:`${s[4].label}: menos da metade da m\xE9dia (${o})`}:{sinal:"neutro",sub:`${s[4].label}: abaixo da m\xE9dia (${o})`}}var fr=(s,t)=>t>=qc&&s<t/2;function Nc(s){if(s.juntando||!s.pessoas.length)return{sinal:"neutro",sub:""};let t=s.pessoas.reduce((i,r)=>i+r.ultimas4,0),e=s.pessoas.reduce((i,r)=>i+r.antes4,0),a=`${Pe(t,"folha","folhas")} nas \xFAltimas 4 semanas (antes, ${e})`;if(fr(t,e))return{sinal:"ruim",sub:`A escrita caiu: ${a}`};let o=s.pessoas.filter(i=>i.ultimas4>0);return o.length===1&&s.pessoasCasa>1?{sinal:"ruim",sub:`S\xF3 ${o[0].nome} escreveu nas \xFAltimas 4 semanas`}:t>=e?{sinal:"bom",sub:a}:{sinal:"neutro",sub:`Abaixo das 4 semanas de antes: ${a}`}}function gr(s,{ownersOn:t=!0}={}){let e=s.resumo,a=s.habito,o=(r,n)=>r.slice(0,gs).map(n),i=[{id:"parados",titulo:"Blocos parados",ic:"archive",pergunta:"Que blocos est\xE3o sem ningu\xE9m escrever h\xE1 mais tempo?",sinal:e.parados?"ruim":s.parados.length?"neutro":"bom",sub:e.parados?`${Pe(e.parados,"bloco parado","blocos parados")} h\xE1 mais de ${Ga} dias`:`Sem escrita h\xE1 ${vs} dias ou mais`,linhas:o(s.parados,r=>({id:r.id,nome:r.nome,cor:r.cor,valor:r.dias,texto:`${r.dias} dias`,ruim:r.dias>Ga})),mais:Math.max(0,s.parados.length-gs),vazio:`Nenhum bloco sem escrita h\xE1 ${vs} dias ou mais.`},{id:"habito",titulo:"H\xE1bito de escrita",ic:"calendar-days",pergunta:"Em que dias algu\xE9m escreveu ou mudou uma folha?",tipo:"calendario",sinal:a.diasSemEscrever==null?"neutro":a.diasSemEscrever>=Qa?"ruim":"bom",sub:a.diasSemEscrever==null?"Nenhuma folha escrita":a.diasSemEscrever>=Qa?`Di\xE1rio parado: nada escrito h\xE1 ${a.diasSemEscrever} dias (desde ${Pc(a.ultimoDia)})`:`${a.diasSemEscrever===0?"Escrito hoje":`\xDAltima escrita h\xE1 ${Pe(a.diasSemEscrever,"dia","dias")}`} \xB7 ${Pe(a.diasEscritos,"dia","dias")} com escrita em ${xs} semanas`,semanas:a.semanas},{id:"checklists",titulo:"Listas por marcar h\xE1 muito tempo",ic:"list-checks",pergunta:"Que itens das listas por marcar est\xE3o abertos h\xE1 mais tempo?",sinal:e.itensVelhos?"ruim":"bom",sub:e.itensVelhos?`${Pe(e.itensVelhos,"item aberto","itens abertos")} h\xE1 ${da} dias ou mais`:s.abertos.length&&s.abertos[0].dias>=fs?`H\xE1 mais tempo: ${s.abertos[0].dias} dias`:`Nenhum item aberto h\xE1 ${da} dias`,linhas:o(s.abertos.filter(r=>r.dias>=fs),r=>({id:r.bloco,folha:r.folha,nome:r.texto,detalhe:r.nome,cor:r.cor,valor:r.dias,texto:`${r.dias} dias`,ruim:r.dias>=da})),mais:Math.max(0,s.abertos.filter(r=>r.dias>=fs).length-gs),vazio:"Nenhum item aberto h\xE1 uma semana ou mais."},{id:"ritmo",titulo:"Ritmo de escrita",ic:"calendar-clock",pergunta:"Quantas folhas novas por m\xEAs nos \xFAltimos 6 meses?",tipo:"colunas",...Ic(s.ritmo),colunas:s.ritmo.map(r=>({label:r.label,n:r.folhas}))}];return t&&i.push({id:"pessoas",titulo:"Quem escreve",ic:"users",pergunta:"Quantas folhas cada pessoa escreveu nas \xFAltimas semanas?",...Nc(s),juntando:s.juntando,linhas:s.juntando?[]:o(s.pessoas,r=>({nome:r.nome,valor:r.ultimas4,texto:`${r.ultimas4}`,detalhe:`antes, ${r.antes4}`,semanas:r.semanas,ruim:fr(r.ultimas4,r.antes4)})),vazio:s.juntando?"O gr\xE1fico aparece com 2 semanas de hist\xF3rico.":"Ningu\xE9m escreveu nas \xFAltimas 8 semanas."}),i}var Za=["resumo","parados","habito","checklists","ritmo","pessoas","blocos"],br="Todos os cart\xF5es est\xE3o escondidos. Mostre algum em Ordem dos cart\xF5es.";function to(s,t){let e=(Array.isArray(s)?s:[]).filter((a,o,i)=>t.includes(a)&&i.indexOf(a)===o);return[...e,...t.filter(a=>!e.includes(a))]}function ys(s={},t=null){if(Array.isArray(t))return t.filter((a,o,i)=>Za.includes(a)&&i.indexOf(a)===o);let e=new Set(s.relatorio_ocultos||[]);return to(s.relatorio_ordem,Za).filter(a=>!e.has(a))}var jc=typeof HTMLElement>"u"?class{}:HTMLElement,$s=class extends jc{set html(t){let e=String(t??"");this.shadowRoot||this.attachShadow({mode:"open"}),this._html!==e&&(this._html=e,this.shadowRoot.innerHTML=e)}get html(){return this._html||""}};typeof customElements<"u"&&!customElements.get("rel-corpo")&&customElements.define("rel-corpo",$s);function vr(s){let t=s&&s.currentTarget;if(!t||!t.href)return!1;try{let e=window.top.document,a=e.createElement("a");return a.href=t.href,a.download=t.getAttribute("download")||"",a.target="_blank",a.style.display="none",e.body.appendChild(a),a.dispatchEvent(new MouseEvent("click")),e.body.removeChild(a),s.preventDefault(),!0}catch{return!1}}function xr(s){let t=/<main\b[^>]*>/.exec(String(s||"")),e=(a,o)=>{let i=t&&new RegExp(`\\sdata-${a}="([^"]*)"`).exec(t[0]);if(!i)return o;let r=i[1].replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&amp;/g,"&");try{return JSON.parse(r)}catch{return o}};return{escolhas:e("escolhas",null),faltam:e("faltam",[])}}function _r(s){let e={};try{let a=document.createElement("canvas");a.width=a.height=48;let o=a.getContext("2d",{willReadFrequently:!0});for(let i of s||[]){o.clearRect(0,0,48,48),o.font='38px "Noto Color Emoji","Apple Color Emoji","Segoe UI Emoji","Twemoji Mozilla",sans-serif',o.textAlign="center",o.textBaseline="middle",o.fillStyle="#141a22",o.fillText(i,48/2,48/2+2);let r=o.getImageData(0,0,48,48).data,n=!1;for(let c=3;c<r.length;c+=4)if(r[c]>8){n=!0;break}if(!n)continue;let l="";for(let c=0;c<r.length;c++)l+=String.fromCharCode(r[c]);e[i]=btoa(l)}}catch{return{}}return e}var pe=[{id:"vermelho",label:"Vermelho",fill:"#FF5A4F",ink:"#C42A1F",claro:"#FF7268"},{id:"coral",label:"Coral",fill:"#FF8A65",ink:"#B23909"},{id:"laranja",label:"Laranja",fill:"#FFA23E",ink:"#A34A07"},{id:"ouro",label:"Ouro",fill:"#F2C14E",ink:"#8A6100"},{id:"verde",label:"Verde",fill:"#8BD45F",ink:"#3F7A17"},{id:"menta",label:"Menta",fill:"#4ED3A6",ink:"#0E7A57"},{id:"turquesa",label:"Turquesa",fill:"#3CCBDA",ink:"#0B7285"},{id:"azul",label:"Azul",fill:"#62B5FF",ink:"#0B67A8"},{id:"indigo",label:"\xCDndigo",fill:"#8F9BFF",ink:"#3D4BC2"},{id:"lilas",label:"Lil\xE1s",fill:"#B99BFF",ink:"#6D3FD6"},{id:"rosa",label:"Rosa",fill:"#FF77A9",ink:"#BE185D"},{id:"grafite",label:"Grafite",fill:"#B5B9C2",ink:"#4E5560"}],bt=s=>pe.find(t=>t.id===s);function ks(s,t){let e=s.replace("#",""),a=parseInt(e.length===3?e.replace(/./g,o=>o+o):e,16);return`rgba(${a>>16&255}, ${a>>8&255}, ${a&255}, ${t})`}function zt(s,t,e="c"){return`--${e}:${s.fill};--${e}i:${t?s.claro||s.fill:s.ink};--${e}s:${ks(s.fill,t?.17:.15)};`}function Lc(s,t){let e={1:1,2:2,3:6,4:12,5:60,6:60}[t],a=[`${s} { grid-template-columns: repeat(${e}, minmax(0, 1fr)); }`,`${s} > .pick { grid-column: span ${e/t}; }`];for(let o=t-1;o>0;o--){let i=Array.from({length:o},(r,n)=>`${s} > .pick:nth-child(${t}n + ${n+1}):nth-last-child(${o-n})`);a.push(`${i.join(", ")} { grid-column: span ${e/o}; }`)}return a.join(" ")}var eo=(s,t)=>t.map(([e,a],o)=>`@container escolhas (min-width: ${e}px)${t[o+1]?` and (max-width: ${t[o+1][0]-.02}px)`:""} { ${Lc(s,a)} }`).join(`
`),yr=[eo(".chip-row.grid:not(.periods-pick, .owner-pick, .dur-pick, .two)",[[0,1],[264,2],[424,3],[568,4],[712,5],[856,6]]),eo(".chip-row.grid.owner-pick",[[0,2]]),eo(".chip-row.grid.dur-pick",[[0,2],[568,4]]),eo(".chip-track",[[0,2],[381,3],[704,4],[882,5],[1060,6]])].join(`
`),wr=s=>Array.from(s||"",t=>{let e=t.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();return e.length===t.length?e:t}).join("");function $r(s,t){let e=wr(s),a=wr(t).replace(/\s+/g," ").trim(),o=l=>{let c=[];for(let p=l?e.indexOf(l):-1;p!==-1;p=e.indexOf(l,p+l.length))c.push([p,p+l.length]);return c},i=o(a);if(i.length)return i;let r=l=>/[\p{L}\p{N}]/u.test(l||""),n=[];for(let[l,c]of a.split(" ").flatMap(o).sort((p,h)=>p[0]-h[0])){if(c-l<3&&(r(e[l-1])||r(e[c])))continue;let p=n[n.length-1];p&&l<p[1]?p[1]=Math.max(p[1],c):n.push([l,c])}return n}var pa=s=>(s&&s.pages||[]).some(t=>String(t.text||"").trim()),Ie=(s,t)=>t.code==="limite"?t.message:`${s}: ${t.message}`,kr=(s,t=!1)=>Math.min(8e3,Math.max(t?5e3:2600,String(s).length*55));function Ar(s,t){let e=0,a=()=>{if(s<=0)return t();e=setTimeout(a,Math.min(200,s)),s-=200};return a(),()=>clearTimeout(e)}var so="Sem conex\xE3o com o Home Assistant. Tente de novo.",it=(s,t,e)=>`${String(s).replace(/\B(?=(\d{3})+$)/g,".")} ${s===1?t:e}`,At=(s,t=38)=>s.length>t?s.slice(0,t-1).trimEnd()+"\u2026":s,lt={get(s,t){try{let e=localStorage.getItem(s);return e==null?t:JSON.parse(e)}catch{return t}},set(s,t){try{localStorage.setItem(s,JSON.stringify(t))}catch{}}},Vt=s=>s.key==="Enter"&&!s.isComposing&&s.keyCode!==229,Bc=["Domingo","Segunda","Ter\xE7a","Quarta","Quinta","Sexta","S\xE1bado"],Hc=["jan","fev","mar","abr","mai","jun","jul","ago","set","out","nov","dez"],ao=s=>String(s).padStart(2,"0"),$e=s=>`${s.getFullYear()}-${ao(s.getMonth()+1)}-${ao(s.getDate())}`,oo=s=>`${ao(s.getHours())}:${ao(s.getMinutes())}`;function io(s,t=new Date){let e=new Date(s),a=Math.round((new Date(t.getFullYear(),t.getMonth(),t.getDate())-new Date(e.getFullYear(),e.getMonth(),e.getDate()))/864e5);if(a===0)return`hoje, ${oo(e)}`;if(a===1)return`ontem, ${oo(e)}`;let i=`${Bc[e.getDay()].slice(0,3).toLowerCase()}, ${e.getDate()} ${Hc[e.getMonth()]}`;return e.getFullYear()===t.getFullYear()?i:`${i} ${e.getFullYear()}`}var ha=(s,t)=>s.created-t.created||(s.id<t.id?-1:1),Ut=()=>Array.from(crypto.getRandomValues(new Uint8Array(6)),s=>s.toString(16).padStart(2,"0")).join("");async function ua(s,t=1800){let e=a=>new Promise((o,i)=>{let r=new FileReader;r.onload=()=>o(String(r.result).split(",")[1]||""),r.onerror=()=>i(r.error),r.readAsDataURL(a)});try{let a=await createImageBitmap(s,{imageOrientation:"from-image"}),o=Math.min(1,t/Math.max(a.width,a.height)),i=document.createElement("canvas");i.width=Math.round(a.width*o),i.height=Math.round(a.height*o),i.getContext("2d").drawImage(a,0,0,i.width,i.height),a.close&&a.close();let r=await new Promise(n=>i.toBlob(n,"image/jpeg",.86));return{mime:"image/jpeg",data:await e(r),url:URL.createObjectURL(r),blob:r}}catch{return{mime:s.type||"image/jpeg",data:await e(s),url:URL.createObjectURL(s),blob:s}}}var Vc="memoria.graficos.filtros",As="__casa__",Ss=[{id:"resumo",ic:"chart-column",titulo:"Resumo"},{id:"parados",ic:"archive",titulo:"Blocos parados"},{id:"habito",ic:"calendar-days",titulo:"H\xE1bito de escrita"},{id:"checklists",ic:"list-checks",titulo:"Listas por marcar h\xE1 muito tempo"},{id:"ritmo",ic:"calendar-clock",titulo:"Ritmo de escrita"},{id:"pessoas",ic:"users",titulo:"Quem escreve"}],Uc=Za.map(s=>Ss.find(t=>t.id===s)||{id:s,ic:"notebook",titulo:"Blocos e folhas"}),Wc=(s,t=Ss.map(e=>e.id))=>to(s,t);function Yc(s,t,e){let a=[...s],o=a.indexOf(t),i=a.indexOf(e);return o<0||i<0||o===i||(a.splice(o,1),a.splice(i,0,t)),a}function Xc(s,t){if(s.button>0)return;s.preventDefault();let e=s.currentTarget,a=e.closest(".nc-row"),o=[...a.parentElement.querySelectorAll(":scope > .nc-row")],i=o.indexOf(a);if(i<0||o.length<2)return;let r=a.closest(".sheet"),[n,l]=[".sheet-head",".sheet-actions"].map(E=>r.querySelector(`:scope > ${E}`)),c=r.scrollTop,p=r.scrollHeight-r.clientHeight,h=o.map(E=>E.getBoundingClientRect()),u=h.map(E=>E.top+E.height/2),f={y:s.clientY,lastY:s.clientY,target:i,raf:0};try{e.setPointerCapture(s.pointerId)}catch{}a.classList.add("dragging"),o.forEach((E,I)=>I!==i&&E.classList.add("shifting"));let v=()=>{let E=f.lastY-f.y+(r.scrollTop-c);a.style.transform=`translateY(${E}px)`;let I=0;for(let S=0;S<o.length;S++)S!==i&&u[S]<u[i]+E&&I++;f.target=I,o.forEach((S,F)=>{if(F===i)return;let N=i<I&&F>i&&F<=I?-1:I<i&&F>=I&&F<i?1:0;S.style.transform=N?`translateY(${N*h[i].height}px)`:""})},$=()=>{let E=r.getBoundingClientRect(),I=48,S=Math.max(E.top,n.getBoundingClientRect().bottom)+I,F=Math.min(E.bottom,l.getBoundingClientRect().top)-I,N=f.lastY<Math.min(f.y,S)?f.lastY-S:f.lastY>Math.max(f.y,F)?f.lastY-F:0,K=Math.max(0,Math.min(p,r.scrollTop+Math.sign(N)*Math.min(10,Math.ceil(Math.abs(N)/6))));N&&K!==r.scrollTop&&(r.scrollTop=K,v()),f.raf=requestAnimationFrame($)};f.raf=requestAnimationFrame($);let w=E=>{f.lastY=E.clientY,v()},y=()=>{cancelAnimationFrame(f.raf),e.removeEventListener("pointermove",w),e.removeEventListener("pointerup",y),e.removeEventListener("pointercancel",y),o.forEach(E=>{E.style.transform="",E.classList.remove("dragging","shifting")}),f.target!==i&&t(a.dataset.card,o[f.target].dataset.card)};e.addEventListener("pointermove",w),e.addEventListener("pointerup",y),e.addEventListener("pointercancel",y)}var Sr=(s,t)=>Cr(s,t,{cartoes:Ss,k:["charts_order","charts_hidden"],nota:"A ordem dos Gr\xE1ficos e quais cart\xF5es aparecem, para todos da casa."}),Mr=(s,t)=>Cr(s,t,{cartoes:Uc,k:["relatorio_ordem","relatorio_ocultos"],nota:"A ordem do Relat\xF3rio e do PDF e quais cart\xF5es aparecem, para todos da casa."});function Cr(s,t,{cartoes:e,k:[a,o],nota:i}){let r=new Set(s._app(o,null)||[]),n=e.map(f=>f.id),l=to(s._app(a,null),n),c=l.filter(f=>f!=="pessoas"||s._ownersOn()),p=(f,v)=>{let $=[...r].filter(w=>w!==f);v||$.push(f),s._saveSettings({app:{[o]:$.length?$:null}})},h=(f,v)=>s._saveSettings({app:{[a]:Yc(l,f,v)}}),u=l.join()!==n.join();return d`${s._sheetHead("Ordem dos cart\xF5es",null,"grip-vertical")}
    <p class="sheet-note top">${i}</p>
    <ol class="now-cards">
      ${c.map(f=>{let v=e.find($=>$.id===f);return d`<li class="row nc-row ${r.has(f)?"off":""}" data-card=${f}>
          <span class="tile">${t(v.ic)}</span>
          <div class="grow"><div class="label">${v.titulo}</div></div>
          <button type="button" class="icon-btn grip" tabindex="-1" aria-label="Arrastar ${v.titulo}" title="Arrastar para mudar a ordem" @pointerdown=${$=>Xc($,h)} @click=${$=>$.preventDefault()}>${t("grip-vertical")}</button>
          ${s._switch(!r.has(f),`Mostrar ${v.titulo}`,$=>p(f,$.target.checked))}
        </li>`})}
    </ol>
    ${""}
    <div class="sheet-actions"><button type="button" class="btn outline" ?disabled=${!u} @click=${()=>u&&s._saveSettings({app:{[a]:null}})}>${t("rotate-ccw")}Voltar à ordem de sempre</button></div>`}var Er=_e`
  /* 1.110.2: Gráficos › Ordem dos cartões, o botão no fim da aba e a lista da janela (os do Agora do ResolvIA e da Agora do
     CronologIA: o .now-order e o .now-cards) */
  .now-order {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    width: 100%;
    min-height: 50px;
    padding: 14px 4px 18px;
    font-weight: 600;
    font-size: 14px;
    color: var(--rv-muted);
  }
  .now-order .i {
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
`;function Jc(s,t,e,a,o,i){if(!t.length&&!e)return g;let r={"*":"Todos",[As]:"Da casa"}[a]||a,n=[t.length?r:"",o?"Com arquivados":""].filter(Boolean).join(", ")||"Todos os blocos",l=[...t.map(c=>[c,c,"user-round",s._pessoaCor(c)]),[As,"Da casa","house",""],["*","Todos","users",""]];return d`<div class="panel alto-lista">${s._renderFiltros("filtros",Vc,n,d`${t.length?s._whoField(l,a,c=>i({_grafWho:c})):g}
      ${e?s._renderArquivados(o,()=>i({_grafArq:!o})):g}`)}</div>`}function qr(s,t){let e=s._data&&s._data.blocks||[],a=s._renderHead("Gr\xE1ficos",null,!s._sideOn());if(s._dadosNaoAbriu()||!pa(s._data))return d`<section class="page graf-page">
      ${a}${s._vazia("chart-column","Nenhuma folha",d`<p>Os gráficos aparecem quando houver folhas escritas.</p>`,!e.length,!0)}
    </section>`;let o=s._ownersOn(),i=s._me(),r=o?[...new Set(e.map(P=>P.owner).filter(Boolean))].sort((P,tt)=>Ct(tt,i)-Ct(P,i)||P.localeCompare(tt,"pt-BR")):[],n=e.some(P=>P.archived),l=r.length&&[...r,As].includes(s._grafWho)?s._grafWho:"*",c=n&&!!s._grafArq,p=ur(s._data,{now:s._now||Date.now(),ownersOn:o,who:l,includeArchived:c,hist:s._hist||null}),h=p.resumo,u=P=>(bt(P)||{}).fill||"var(--rv-accent-ink)",f=P=>{s._haptic("light"),Object.assign(s,P),s.requestUpdate()},v=P=>P.sub?d`<p class="panel-lead ${P.sinal==="ruim"?"ruim":""}">${P.sub}</p>`:g,$=P=>d`<span class="graf-bar-val ${P.ruim?"ruim":""}"><b>${P.valor}</b> ${P.texto.replace(/^\d+\s*/,"")}</span>`,w=P=>{if(!P.linhas.length)return d`<p class="graf-empty">${P.vazio}</p>`;let tt=Math.max(1,...P.linhas.map(R=>R.valor)),A=R=>d`<div class="graf-bar-top">
        <span class="graf-bar-name">${R.cor?d`<i class="graf-dot" style=${`background:${u(R.cor)}`}></i>`:g}<span>${R.nome}</span></span>
        ${$(R)}
      </div>
      ${R.detalhe?d`<span class="graf-bar-det">${R.detalhe}</span>`:g}
      <div class="graf-track"><span class="graf-fill" style=${`width:${Math.max(2,Math.round(R.valor/tt*100))}%;background:${R.ruim?"var(--rv-late)":R.cor&&P.id==="pessoas"?u(R.cor):"var(--rv-accent-ink)"}`}></span></div>`;return d`<div class="graf-bars">
      ${P.linhas.map(R=>d`<div class="graf-bar-row">${A(R)}</div>`)}
      ${P.mais?d`<p class="graf-empty">e mais ${P.mais}</p>`:g}
    </div>`},y=P=>{if(P.tipo==="calendario")return d`<div class="graf-cal" role="img" aria-label=${`${P.titulo}: ${P.sub}`}>
          ${P.semanas.flat().map(tt=>tt?d`<i class=${`n${mr(tt.n)}`} title=${`${tt.dia.slice(8,10)}/${tt.dia.slice(5,7)}: ${it(tt.n,"folha","folhas")}`}></i>`:d`<i></i>`)}
        </div>
        <div class="graf-legenda" aria-hidden="true"><span>Menos</span><i class="n0"></i><i class="n1"></i><i class="n2"></i><i class="n3"></i><i class="n4"></i><span>Mais</span></div>`;if(P.tipo==="colunas"){let tt=Math.max(1,...P.colunas.map(A=>A.n));return d`<div class="graf-cols" role="img" aria-label=${`${P.titulo}: ${P.colunas.map(A=>`${A.label} ${A.n}`).join(", ")}`}>
        ${P.colunas.map(A=>d`<div class="graf-col">
            <b>${A.n||""}</b>
            <div class="graf-col-track"><span class="graf-col-bar" style=${`height:${A.n?Math.max(8,Math.round(A.n/tt*100)):0}%`}></span></div>
            <span>${A.label}</span>
          </div>`)}
      </div>`}return w(P)},E=new Set(s._app("charts_hidden",null)||[]),I=new Map(gr(p,{ownersOn:o}).map(P=>[P.id,P])),S=Wc(s._app("charts_order",null)).filter(P=>!E.has(P)&&(P==="resumo"||I.has(P))),F=()=>Kc(s,t,p,h),N=P=>d`<div class="panel" id=${`mg-${P.id}`}>
    ${s._secHead(P.ic,P.titulo)}
    ${v(P)}
    ${y(P)}
  </div>`,K=d`${a}
      <div class="dobrar-linha"><button type="button" class="dobrar-tudo" data-cabecas=".panel > .mais-head" data-escopo=".graf-page" hidden></button></div>
      ${Jc(s,r,n,l,c,f)}`;return h.folhas?d`
    <section class="page graf-page">
      ${K}
      ${S.length?d`<div class="graf-grid">${S.map(P=>P==="resumo"?F():N(I.get(P)))}</div>`:d`<p class="graf-empty">${br}</p>`}
      ${""}
      <button type="button" class="now-order" @click=${()=>s._openSheet("graficos")}>${t("sliders-horizontal")}Ordem dos cartões</button>
    </section>
  `:d`<section class="page graf-page">
      ${K}
      ${l==="*"&&!c?s._semBlocos("As folhas escritas est\xE3o em blocos arquivados.","Incluir arquivados","archive",()=>f({_grafArq:!0})):s._semBlocos("Nenhuma folha com esses filtros.","Limpar filtros","x",()=>f({_grafWho:"*",_grafArq:!1}))}
    </section>`}function Kc(s,t,e,a){return d`<div class="panel graf-full" id="mg-resumo">
          ${s._secHead("chart-column","Resumo",`${it(a.blocos,"bloco","blocos")} \xB7 ${it(a.folhas,"folha","folhas")}`)}
          <div class="graf-kpis" style=${`--k:${ws(e).length}`}>
            ${ws(e).map(o=>d`<div class="graf-kpi ${o.ruim?"ruim":""}" data-n=${o.id}><span class="graf-kpi-ic">${t(o.ic)}</span><b>${o.valor}</b><span class="graf-kpi-t">${o.titulo}</span><small>${o.nota}</small></div>`)}
          </div>
        </div>`}var pt={megaphone:'<path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>',"panel-left-close":'<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/><path d="m16 15-3-3 3-3"/>',"panel-left-open":'<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/><path d="m14 9 3 3-3 3"/>',"settings-2":'<path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/>',"map-pin":'<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',car:'<path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/>',"door-open":'<path d="M11 20H2"/><path d="M11 4.562v16.157a1 1 0 0 0 1.242.97L19 20V5.562a2 2 0 0 0-1.515-1.94l-4-1A2 2 0 0 0 11 4.561z"/><path d="M11 4H8a2 2 0 0 0-2 2v14"/><path d="M14 12h.01"/><path d="M22 20h-3"/>',cpu:'<path d="M12 20v2"/><path d="M12 2v2"/><path d="M17 20v2"/><path d="M17 2v2"/><path d="M2 12h2"/><path d="M2 17h2"/><path d="M2 7h2"/><path d="M20 12h2"/><path d="M20 17h2"/><path d="M20 7h2"/><path d="M7 20v2"/><path d="M7 2v2"/><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="8" y="8" width="8" height="8" rx="1"/>',clapperboard:'<path d="M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3Z"/><path d="m6.2 5.3 3.1 3.9"/><path d="m12.4 3.4 3.1 4"/><path d="M3 11h18v8a2 2 0 01-2 2H5a2 2 0 01-2-2Z"/>',"layout-grid":'<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',"message-circle":'<path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"/>',send:'<path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"/><path d="m21.854 2.147-10.94 10.939"/>',mic:'<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" x2="12" y1="19" y2="22"/>',link:'<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',"clipboard-list":'<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M12 11h4"/><path d="M12 16h4"/><path d="M8 11h.01"/><path d="M8 16h.01"/>',tag:'<path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/>',activity:'<path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"/>',"toggle-right":'<circle cx="15" cy="12" r="3"/><rect width="20" height="14" x="2" y="5" rx="7"/>',smartphone:'<rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/>',contrast:'<circle cx="12" cy="12" r="10"/><path d="M12 18a6 6 0 0 0 0-12v12z"/>',blocks:'<path d="M10 22V7a1 1 0 0 0-1-1H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5a1 1 0 0 0-1-1H2" /><rect x="14" y="2" width="8" height="8" rx="1" />',download:'<path d="M12 15V3"/><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/>',database:'<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5V19A9 3 0 0 0 21 19V5"/><path d="M3 12A9 3 0 0 0 21 12"/>',archive:'<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"/><path d="M10 12h4"/>',users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><path d="M16 3.128a4 4 0 0 1 0 7.744"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><circle cx="9" cy="7" r="4"/>',"user-round":'<circle cx="12" cy="8" r="5"/><path d="M20 21a8 8 0 0 0-16 0"/>',"eye-off":'<path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49"/><path d="M14.084 14.158a3 3 0 0 1-4.242-4.242"/><path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"/><path d="m2 2 20 20"/>',flag:'<path d="M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528"/>',"archive-restore":'<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h2"/><path d="M20 8v11a2 2 0 0 1-2 2h-2"/><path d="m9 15 3-3 3 3"/><path d="M12 12v9"/>',sheet:'<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><line x1="3" x2="21" y1="9" y2="9"/><line x1="3" x2="21" y1="15" y2="15"/><line x1="9" x2="9" y1="9" y2="21"/><line x1="15" x2="15" y1="9" y2="21"/>',braces:'<path d="M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5c0 1.1.9 2 2 2h1"/><path d="M16 21h1a2 2 0 0 0 2-2v-5c0-1.1.9-2 2-2a2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1"/>',upload:'<path d="M12 3v12"/><path d="m17 8-5-5-5 5"/><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>',menu:'<path d="M4 5h16"/><path d="M4 12h16"/><path d="M4 19h16"/>',"chevron-left":'<path d="m15 18-6-6 6-6"/>',"chevron-right":'<path d="m9 18 6-6-6-6"/>',"chevron-down":'<path d="m6 9 6 6 6-6"/>',plus:'<path d="M5 12h14"/><path d="M12 5v14"/>',search:'<path d="m21 21-4.34-4.34"/><circle cx="11" cy="11" r="8"/>',paperclip:'<path d="m16 6-8.414 8.586a2 2 0 0 0 2.829 2.829l8.414-8.586a4 4 0 1 0-5.657-5.657l-8.379 8.551a6 6 0 1 0 8.485 8.485l8.379-8.551"/>',"file-text":'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',"a-arrow-up":'<path d="M3.5 13h6"/><path d="m2 16 4.5-9 4.5 9"/><path d="M18 16V7"/><path d="m14 11 4-4 4 4"/>',maximize:'<path d="M8 3H5a2 2 0 0 0-2 2v3"/><path d="M21 8V5a2 2 0 0 0-2-2h-3"/><path d="M3 16v3a2 2 0 0 0 2 2h3"/><path d="M16 21h3a2 2 0 0 0 2-2v-3"/>',minimize:'<path d="M8 3v3a2 2 0 0 1-2 2H3"/><path d="M21 8h-3a2 2 0 0 1-2-2V3"/><path d="M3 16h3a2 2 0 0 1 2 2v3"/><path d="M16 21v-3a2 2 0 0 1 2-2h3"/>',bold:'<path d="M6 12h9a4 4 0 0 1 0 8H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h7a4 4 0 0 1 0 8"/>',x:'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',check:'<path d="M20 6 9 17l-5-5"/>',lock:'<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',clock:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',moon:'<path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"/>',sunrise:'<path d="M12 2v8"/><path d="m4.93 10.93 1.41 1.41"/><path d="M2 18h2"/><path d="M20 18h2"/><path d="m19.07 10.93-1.41 1.41"/><path d="M22 22H2"/><path d="m8 6 4-4 4 4"/><path d="M16 18a4 4 0 0 0-8 0"/>',sunset:'<path d="M12 10V2"/><path d="m4.93 10.93 1.41 1.41"/><path d="M2 18h2"/><path d="M20 18h2"/><path d="m19.07 10.93-1.41 1.41"/><path d="M22 22H2"/><path d="m16 6-4 4-4-4"/><path d="M16 18a4 4 0 0 0-8 0"/>',notebook:'<path d="M2 6h4"/><path d="M2 10h4"/><path d="M2 14h4"/><path d="M2 18h4"/><rect width="16" height="20" x="4" y="2" rx="2"/><path d="M16 2v20"/>',"notebook-pen":'<path d="M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4"/><path d="M2 6h4"/><path d="M2 10h4"/><path d="M2 14h4"/><path d="M2 18h4"/><path d="M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z"/>',"notebook-text":'<path d="M2 6h4"/><path d="M2 10h4"/><path d="M2 14h4"/><path d="M2 18h4"/><rect width="16" height="20" x="4" y="2" rx="2"/><path d="M9.5 8h5"/><path d="M9.5 12H16"/><path d="M9.5 16H14"/>',"book-open":'<path d="M12 5v16"/><path d="M20.001 19A2 2 0 0022 17V5a2 2 0 00-1.999-2L16 3.002A5 5 0 0012 5a5 5 0 00-4-2H4a2 2 0 00-2 2v12a2 2 0 001.999 2H8a5 5 0 014 2 5 5 0 014-2z"/>',library:'<path d="m16 6 4 14"/><path d="M12 6v14"/><path d="M8 8v12"/><path d="M4 4v16"/>',pin:'<path d="M12 17v5"/><path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"/>',"pin-off":'<path d="M12 17v5"/><path d="M15 9.34V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H7.89"/><path d="m2 2 20 20"/><path d="M9 9v1.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h11"/>',"pen-line":'<path d="M13 21h8"/><path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/>',trash:'<path d="M10 11v6"/><path d="M14 11v6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',"chart-column":'<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',ellipsis:'<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',"sliders-horizontal":'<path d="M10 5H3"/><path d="M12 19H3"/><path d="M14 3v4"/><path d="M16 17v4"/><path d="M21 12h-9"/><path d="M21 19h-5"/><path d="M21 5h-7"/><path d="M8 10v4"/><path d="M8 12H3"/>',palette:'<path d="M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"/><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/>',"sun-moon":'<path d="M12 2v2"/><path d="M14.837 16.385a6 6 0 1 1-7.223-7.222c.624-.147.97.66.715 1.248a4 4 0 0 0 5.26 5.259c.589-.255 1.396.09 1.248.715"/><path d="M16 12a4 4 0 0 0-4-4"/><path d="m19 5-1.256 1.256"/><path d="M20 12h2"/>',type:'<path d="M12 4v16"/><path d="M4 7V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2"/><path d="M9 20h6"/>',"grid-3x3":'<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M3 15h18"/><path d="M9 3v18"/><path d="M15 3v18"/>',list:'<path d="M3 5h.01"/><path d="M3 12h.01"/><path d="M3 19h.01"/><path d="M8 5h13"/><path d="M8 12h13"/><path d="M8 19h13"/>',layers:'<path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"/><path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"/><path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"/>',copy:'<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',"share-2":'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" x2="15.42" y1="13.51" y2="17.49"/><line x1="15.41" x2="8.59" y1="6.51" y2="10.49"/>',eraser:'<path d="M21 21H8a2 2 0 0 1-1.42-.587l-3.994-3.999a2 2 0 0 1 0-2.828l10-10a2 2 0 0 1 2.829 0l5.999 6a2 2 0 0 1 0 2.828L12.834 21"/><path d="m5.082 11.09 8.828 8.828"/>',"circle-alert":'<circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/>',"triangle-alert":'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',sparkles:'<path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"/><path d="M20 2v4"/><path d="M22 4h-4"/><circle cx="4" cy="20" r="2"/>',"clipboard-paste":'<path d="M11 14h10"/><path d="M16 4h2a2 2 0 0 1 2 2v1.344"/><path d="m17 18 4-4-4-4"/><path d="M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 1.793-1.113"/><rect x="8" y="2" width="8" height="4" rx="1"/>',images:'<path d="m22 11-1.296-1.296a2.4 2.4 0 0 0-3.408 0L11 16"/><path d="M4 8a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2"/><circle cx="13" cy="7" r="1" fill="currentColor"/><rect x="8" y="2" width="14" height="14" rx="2"/>',camera:'<path d="M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"/><circle cx="12" cy="13" r="3"/>',"scan-text":'<path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M7 8h8"/><path d="M7 12h10"/><path d="M7 16h6"/>',"message-square-text":'<path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"/><path d="M7 11h10"/><path d="M7 15h6"/><path d="M7 7h8"/>',"loader-circle":'<path d="M21 12a9 9 0 1 1-6.219-8.56"/>',zap:'<path d="M15.914 4a1.5 1.5 0 00-2.474-1.561l-9 9A1.5 1.5 0 005.5 14h4.002a.5.5 0 01.471.666L8.086 20a1.5 1.5 0 002.475 1.56l9-9A1.5 1.5 0 0018.5 10h-3.997a.5.5 0 01-.472-.667z"/>',"wifi-off":'<path d="M12 20h.01"/><path d="M8.5 16.429a5 5 0 0 1 7 0"/><path d="M5 12.859a10 10 0 0 1 5.17-2.69"/><path d="M19 12.859a10 10 0 0 0-2.007-1.523"/><path d="M2 8.82a15 15 0 0 1 4.177-2.643"/><path d="M22 8.82a15 15 0 0 0-11.288-3.764"/><path d="m2 2 20 20"/>',"calendar-clock":'<path d="M16 14v2.2l1.6 1"/><path d="M16 2v3"/><path d="M21 7.338V5a2 2 0 00-2-2H5a2 2 0 00-2 2v14a2 2 0 002 2h2.338"/><path d="M3 9h5.859"/><path d="M8 2v3"/><circle cx="16" cy="16" r="6"/>',"clock-3":'<circle cx="12" cy="12" r="10"/><path d="M12 6v6h4"/>',"arrow-right-left":'<path d="m16 3 4 4-4 4"/><path d="M20 7H4"/><path d="m8 21-4-4 4-4"/><path d="M4 17h16"/>',"rotate-ccw":'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',"list-plus":'<path d="M16 5H3"/><path d="M11 12H3"/><path d="M16 19H3"/><path d="M18 9v6"/><path d="M21 12h-6"/>',"external-link":'<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',house:'<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',heart:'<path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"/>',star:'<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/>',briefcase:'<path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><rect width="20" height="14" x="2" y="6" rx="2"/>',dumbbell:'<path d="M17.596 12.768a2 2 0 1 0 2.829-2.829l-1.768-1.767a2 2 0 0 0 2.828-2.829l-2.828-2.828a2 2 0 0 0-2.829 2.828l-1.767-1.768a2 2 0 1 0-2.829 2.829z"/><path d="m2.5 21.5 1.4-1.4"/><path d="m20.1 3.9 1.4-1.4"/><path d="M5.343 21.485a2 2 0 1 0 2.829-2.828l1.767 1.768a2 2 0 1 0 2.829-2.829l-6.364-6.364a2 2 0 1 0-2.829 2.829l1.768 1.767a2 2 0 0 0-2.828 2.829z"/><path d="m9.6 14.4 4.8-4.8"/>',lightbulb:'<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/>',"graduation-cap":'<path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/>',"book-open-text":'<path d="M12 5v16"/><path d="M16 13h2"/><path d="M16 9h2"/><path d="M20.001 19A2 2 0 0022 17V5a2 2 0 00-1.999-2L16 3.002A5 5 0 0012 5a5 5 0 00-4-2H4a2 2 0 00-2 2v12a2 2 0 001.999 2H8a5 5 0 014 2 5 5 0 014-2z"/><path d="M6 13h2"/><path d="M6 9h2"/>',coffee:'<path d="M10 2v2"/><path d="M14 2v2"/><path d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1"/><path d="M6 2v2"/>',bed:'<path d="M2 4v16"/><path d="M2 8h18a2 2 0 0 1 2 2v10"/><path d="M2 17h20"/><path d="M6 8v9"/>',utensils:'<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>',headphones:'<path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/>',plane:'<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/>',"flower-2":'<path d="M12 5a3 3 0 1 1 3 3m-3-3a3 3 0 1 0-3 3m3-3v1M9 8a3 3 0 1 0 3 3M9 8h1m5 0a3 3 0 1 1-3 3m3-3h-1m-2 3v-1"/><circle cx="12" cy="8" r="2"/><path d="M12 10v12"/><path d="M12 22c4.2 0 7-1.667 7-5-4.2 0-7 1.667-7 5Z"/><path d="M12 22c-4.2 0-7-1.667-7-5 4.2 0 7 1.667 7 5Z"/>',wallet:'<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>',baby:'<path d="M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5"/><path d="M15 12h.01"/><path d="M19.38 6.813A9 9 0 0 1 20.8 10.2a2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1"/><path d="M9 12h.01"/>',dog:'<path d="M11.25 16.25h1.5L12 17z"/><path d="M16 14v.5"/><path d="M4.42 11.247A13.152 13.152 0 0 0 4 14.556C4 18.728 7.582 21 12 21s8-2.272 8-6.444a11.702 11.702 0 0 0-.493-3.309"/><path d="M8 14v.5"/><path d="M8.5 8.5c-.384 1.05-1.083 2.028-2.344 2.5-1.931.722-3.576-.297-3.656-1-.113-.994 1.177-6.53 4-7 1.923-.321 3.651.845 3.651 2.235A7.497 7.497 0 0 1 14 5.277c0-1.39 1.844-2.598 3.767-2.277 2.823.47 4.113 6.006 4 7-.08.703-1.725 1.722-3.656 1-1.261-.472-1.855-1.45-2.239-2.5"/>',pencil:'<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/>',info:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',hourglass:'<path d="M5 22h14"/><path d="M5 2h14"/><path d="M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22"/><path d="M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2"/>',"calendar-days":'<path d="M8 2v3"/><path d="M16 2v3"/><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/><path d="M8 13h.01"/><path d="M12 13h.01"/><path d="M16 13h.01"/><path d="M8 17h.01"/><path d="M12 17h.01"/><path d="M16 17h.01"/>',"square-check":'<rect width="18" height="18" x="3" y="3" rx="2"/><path d="m9 12 2 2 4-4"/>',smile:'<circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" x2="9.01" y1="9" y2="9"/><line x1="15" x2="15.01" y1="9" y2="9"/>',"shopping-cart":'<path d="m2.05 2.05 1.099-.028a1 1 0 0 1 1.008.815l2.69 14.347A1 1 0 0 0 7.83 18H18"/><path d="M4.563 5h16.435a1 1 0 0 1 .981 1.204l-1.026 6.226A2 2 0 0 1 18.962 14H6.25"/><circle cx="18" cy="20" r="2"/><circle cx="8" cy="20" r="2"/>',"list-checks":'<path d="M13 5h8"/><path d="M13 12h8"/><path d="M13 19h8"/><path d="m3 17 2 2 4-4"/><path d="m3 7 2 2 4-4"/>',package:'<path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z"/><path d="M12 22V12"/><polyline points="3.29 7 12 12 20.71 7"/><path d="m7.5 4.27 9 5.15"/>',receipt:'<path d="M12 17V7"/><path d="M16 8h-6a2 2 0 0 0 0 4h4a2 2 0 0 1 0 4H8"/><path d="M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z"/>',"grip-vertical":'<circle cx="9" cy="12" r="1"/><circle cx="9" cy="5" r="1"/><circle cx="9" cy="19" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="15" cy="5" r="1"/><circle cx="15" cy="19" r="1"/>'};var Ms=(s,t="")=>d`<svg class="i ${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${gt(pt[s]||pt.star||"")}</svg>`,Gc=3e4,Qc="O que voc\xEA escreve aqui a IA lembra em toda conversa, em todos os apps.";function Zc(s){let t=/^(\d{4})-(\d\d)-(\d\d)T(\d\d):(\d\d)/.exec(s&&s.em||"");return[t?`${t[3]}/${t[2]}/${t[1]} ${t[4]}:${t[5]}`:"",s&&s.app,s&&s.quem].filter(Boolean).join(" \xB7 ")}var Tr=`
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
`,Or=s=>class extends s{_memoriaIaLoad(t=Date.now()){this._memIaAt&&t-this._memIaAt<Gc||(this._memIaAt=t,this._memIa===void 0&&(this._memIa=null),this._memoriaIaDo("get"))}async _memoriaIaDo(t,e={}){try{let a=await this._memoriaIaCall(t,e);this._memIa={lista:Array.isArray(a&&a.lista)?a.lista:[],max:a&&a.max||60}}catch(a){return t!=="get"&&this._showToast(a&&a.message||"N\xE3o consegui salvar"),!1}return this.requestUpdate(),!0}async _memoriaIaAdd(){let t=this.renderRoot&&this.renderRoot.querySelector("#mem-ia-texto");t&&await this._memoriaIaDo("add",{texto:t.value})&&(t.value="",this._showToast("A IA vai lembrar"))}async _memoriaIaDel(t){await this._memoriaIaDo("del",{frase:t})&&this._showToast("Apagado da mem\xF3ria")}_renderMemoriaIa(){this._memoriaIaLoad();let t=this._memIa&&this._memIa.lista||[],e=this._casa?t.filter(a=>this._casa("mem",a.texto,a.app||"",a.quem||"")):t;return d`<div class="panel mem-ia" id="memoria-ia">
        ${this._secHead("sparkles","Mem\xF3ria da IA",Qc)}
        <div class="mem-campo">
          <label class="label" for="mem-ia-texto">${Ms("star","lbl-ic")}O que lembrar</label>
          <textarea id="mem-ia-texto" rows="1" maxlength="240" placeholder="O café é sempre o da marca azul" aria-label="O que lembrar"></textarea>
        </div>
        <div class="ai-actions"><button class="btn nova" id="mem-ia-salvar" @click=${()=>this._memoriaIaAdd()}>${Ms("plus")}Adicionar na memória</button></div>
        ${t.length>1&&this._buscaCampo?this._buscaCampo("mem","Procurar na mem\xF3ria",!e.length):g}
        ${e.length?d`<ul class="mem-lista">${e.map(a=>d`<li><span><b>${a.texto}</b><small>${Zc(a)}</small></span><button class="mem-del" tabindex="-1" aria-label="Apagar" @click=${()=>this._memoriaIaDel(a.id)}>${Ms("trash")}</button></li>`)}</ul>`:g}
      </div>`}};var ro=(s,t="")=>d`<svg class="i ${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${gt(pt[s]||pt.star||"")}</svg>`,Ne=s=>String(s??"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/\s+/g," ").trim(),Fr=`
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
`,ma=s=>typeof s=="boolean"?s:typeof matchMedia=="function"&&!matchMedia("(min-width: 1000px)").matches,Cs=(s,t,e)=>typeof window<"u"&&typeof window.realcarBusca=="function"?window.realcarBusca(s,t,e):0,Es="Nada com esse nome. Tente outra palavra.",qs=(s,t)=>s instanceof TypeError||s&&s.code==="disconnected"?"Sem conex\xE3o com o Home Assistant.":`O ${t} n\xE3o respondeu.`,he=(s,t)=>d`<div class="panel nao-veio" role="status"><p>${s}</p><button type="button" class="btn outline" @click=${t}>${ro("rotate-ccw")}Tentar de novo</button></div>`,Dr=(s,t)=>{let e=Ne(s);return Ne(t).split(" ").every(a=>e.includes(a))},td=150,ed=s=>[...s.children].flatMap(t=>t.classList.contains("cfg-junto")?[...t.children]:[t]);function ad(s){s.classList.toggle("mos-um",ed(s).filter(t=>t.getClientRects().length>0).length<2)}var Rr=s=>class extends s{_buscando(t){return!!this._busca&&!!Ne(this._busca[t])}_casa(t,...e){return!this._buscando(t)||Dr(e.join(" "),this._busca[t])}_buscaCampo(t,e,a=!1,o=g){let i=this._busca&&this._busca[t]||"",r=d`<div class="busca-rapida">${ro("search")}<input id=${`busca-${t}`} type="search" autocomplete="off" enterkeyhint="search" placeholder="Procurar" aria-label=${e}
          .value=${i} @input=${n=>this._busca={...this._busca||{},[t]:n.target.value}}
          @keydown=${n=>{n.key==="Escape"&&i&&(n.stopPropagation(),this._buscaLimpar(t))}} />${t==="mem"?g:d`<kbd aria-hidden="true">/</kbd>`}
        ${i?d`<button type="button" class="busca-x" aria-label="Limpar a busca" @click=${()=>this._buscaLimpar(t)}>${ro("x")}</button>`:g}</div>`;return d`${o===g?r:d`<div class="busca-linha">${r}${o}</div>`}
        ${a&&this._buscando(t)?this._buscaNada(t):g}`}_buscaNada(t,e="",a=()=>this._buscaLimpar(t)){return d`<div class="busca-nada" role="status" id=${e||g} ?hidden=${!!e}><p>${Es}</p><button type="button" class="btn outline" @click=${a}>${ro("x")}Limpar</button></div>`}_buscaLimpar(t){let e={...this._busca||{}};delete e[t],this._busca=e}_buscaSaiu(){this._busca&&Object.keys(this._busca).length&&(this._busca={}),clearTimeout(this._realceT),this._realceQ="",Cs(null,"")}_realcarDepois(t=""){let e=Ne(t)?t:Object.values(this._busca||{}).find(a=>Ne(a))||"";if(clearTimeout(this._realceT),!Ne(e)){this._realceQ&&(this._realceQ="",Cs(null,""));return}this._realceT=setTimeout(()=>{this._realceQ=e,Cs(this.renderRoot,e)},td)}_cfgPares(){this._cfgParesRaf||!this.renderRoot?.querySelector(".cfg-pares")||(this._cfgParesRaf=requestAnimationFrame(()=>{if(this._cfgParesRaf=0,this.renderRoot)for(let t of this.renderRoot.querySelectorAll(".cfg-pares"))ad(t)}))}_buscaCartoes(t,e){let a=[...t.querySelectorAll(".panel")].filter(i=>!i.parentElement.closest(".panel")),o=!1;for(let i of a)!this._buscando(e)||Dr(i.textContent,this._busca[e])?(i.removeAttribute("data-busca-fora"),o=!0):i.setAttribute("data-busca-fora","");return o}};var Ts=(s,t="")=>d`<svg class="i ${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${gt(pt[s]||pt.star||"")}</svg>`,od=/(Q|More|Adding|Busy|Open|Shut)$|^(busy|err|erro|step|rec|shut|aberto|loading)$/,zr=`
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
`,Pr=(s,t)=>JSON.stringify(t.map(e=>s?s[e]:void 0)),Ir=s=>class extends s{_guardaAbriu(){let t=this._form;if(!this._sheet||!t||!this._guardaSalvar(this._sheet)){this._guarda=null;return}let e=Object.keys(t).filter(a=>!od.test(a));this._guarda={sheet:this._sheet,chaves:e,sinal:Pr(t,e)},this._sair=!1}_mudou(){let t=this._guarda;return!!(t&&this._sheet===t.sheet&&this._form&&Pr(this._form,t.chaves)!==t.sinal)}_fechar(){if(this._mudou()){this._sair=!0,this.requestUpdate();return}this._closeSheet()}_guardaPop(){return this._guardaPula?(this._guardaPula=!1,this.requestUpdate(),!0):this._mudou()?this._sair?(this._sair=!1,this._guarda=null,!1):(this._guardaPula=!0,this._sair=!0,history.forward(),setTimeout(()=>{this._guardaPula&&(this._guardaPula=!1,this.requestUpdate())},800),!0):!1}_sairDescartar(){this._sair=!1,this._guarda=null,this._closeSheet()}async _sairSalvar(){this._sair=!1;let t=this._guardaSalvar(this._sheet);this.requestUpdate(),t&&typeof this[t]=="function"&&await this[t]()}_renderSair(){return!this._sair||!this._mudou()?g:d`<div class="sair-fundo" @click=${t=>{t.target===t.currentTarget&&(this._sair=!1,this.requestUpdate())}}>
        <div class="sair-caixa" role="alertdialog" aria-modal="true" aria-labelledby="sair-t">
          <div class="sair-cab"><span class="ic">${Ts("circle-alert")}</span><h2 id="sair-t">Salvar as mudanças?</h2></div>
          <p>Você mudou e não salvou.</p>
          <div class="sair-bts">
            <button class="sair-descartar" @click=${()=>this._sairDescartar()}>${Ts("x")}Descartar</button>
            <button class="sair-salvar" @click=${()=>this._sairSalvar()}>${Ts("check")}Salvar</button>
          </div>
        </div>
      </div>`}};var sd=1e6;function ue(s){let t=St(s);return t?[s.slice(0,t.len),s.slice(t.len)]:["",s]}var id=s=>!ue(s)[1].replace(/^[\s•\-–*]+/,"").trim();function Os(s,t){let[e,a]=[ue(s)[1],ue(t)[1]],o=Math.min(e.length,a.length);if(!o)return 0;let i=0;for(;i<o&&e[i]===a[i];)i++;let r=0;for(;r<o-i&&e[e.length-1-r]===a[a.length-1-r];)r++;return(i+r)/o}var Ds=(s,t)=>Os(s,t)>.5;function no(s,t){let e=[],a=($,w,y)=>{let E=w-$;if(!E&&!y.length)return;if(E&&(y.length===E||!y.length)){for(let S=0;S<E;S++)s[$+S]!==y[S]&&e.push([$+S,$+S+1,y.slice(S,S+1)]);return}let I=-1;if(E===1&&y.forEach((S,F)=>Ds(s[$],S)&&(I<0||Os(s[$],S)>Os(s[$],y[I]))&&(I=F)),I<0)return e.push([$,w,y]);I&&e.push([$,$,y.slice(0,I)]),e.push([$,w,[y[I]]]),I+1<y.length&&e.push([w,w,y.slice(I+1)])},o=0,i=s.length,r=t.length;for(;o<i&&o<r&&s[o]===t[o];)o++;for(;i>o&&r>o&&s[i-1]===t[r-1];)i--,r--;let n=i-o,l=r-o;if(!n||!l||n*l>sd)return a(o,i,t.slice(o,r)),e;let c=l+1,p=new Uint16Array((n+1)*c);for(let $=n-1;$>=0;$--)for(let w=l-1;w>=0;w--)p[$*c+w]=s[o+$]===t[o+w]?p[($+1)*c+w+1]+1:Math.max(p[($+1)*c+w],p[$*c+w+1]);let h=0,u=0,f=0,v=0;for(;h<n&&u<l;)s[o+h]===t[o+u]?((h>f||u>v)&&a(o+f,o+h,t.slice(o+v,o+u)),f=++h,v=++u):p[(h+1)*c+u]>=p[h*c+u+1]?h++:u++;return a(o+f,i,t.slice(o+v,r)),e}function rd(s,t){let e=[],a=[],o=0,i=r=>{o>=r||(e.push(...a,...s.slice(o,r)),a=[],o=r)};for(let[r,n,l]of no(s,t))i(r),e.push(...s.slice(r,n)),o=n,a.push(...l);return i(s.length),[...e,...a]}function nd(s,t,e){let[,a]=ue(s),[o,i]=ue(t),[r,n]=ue(e);return i===a&&(n===a||Ds(s,e))?o+n:n===a&&Ds(s,t)?r+i:null}function ld(s,[t,e,a],[o,i,r]){if(t!==o||e!==i)return null;if(t===e||e-t===1&&id(s[t]))return rd(r,a);if(a.length===r.length&&a.every((l,c)=>l===r[c]))return a;if(a.length===1&&r.length===1){let l=nd(s[t],a[0],r[0]);return l==null?null:[l]}let n=a.length?r.length?[]:a:r;return n.length===1&&ue(n[0])[1]===ue(s[t])[1]?[]:null}function lo(s,t,e){if(t===e||s===e)return t;if(s===t)return e;let a=s.split(`
`),o=no(a,t.split(`
`)),i=no(a,e.split(`
`)),r=u=>u[0]===u[1],n=[],l=0,c=0,p=0,h=u=>{for(;l<u;)n.push(a[l++])};for(;c<o.length||p<i.length;){let u=o[c],f=i[p];if(u&&f&&(r(u)&&r(f)?u[0]===f[0]:u[0]<f[1]&&f[0]<u[1])){let $=ld(a,u,f);if(!$)return null;h(u[0]),n.push(...$),l=u[1],c++,p++;continue}let v=!f||u&&(u[0]<f[0]||u[0]===f[0]&&u[1]<f[1])?o[c++]:i[p++];h(v[0]),n.push(...v[2]),l=v[1]}return h(a.length),n.join(`
`)}function Nr(s,t,e){let a=s.split(`
`),o=t.split(`
`),i=0,r=Math.max(0,Math.min(e,s.length));for(;r>a[i].length;)r-=a[i++].length+1;let n=i;for(let[c,p,h]of no(a,o)){if(c>i)break;if(p<=i){n+=h.length-(p-c);continue}if(!h.length){r=0;break}let u=Math.min(i-c,h.length-1);n+=u-(i-c);let f=a[i].slice(r);!h[u].startsWith(a[i].slice(0,r))&&h[u].endsWith(f)&&(r=h[u].length-f.length);break}if(n>=o.length)return t.length;let l=0;for(let c=0;c<n;c++)l+=o[c].length+1;return l+Math.min(r,o[n].length)}var cd=600,dd="Esta folha foi apagada em outro aparelho.",Fs="Este bloco foi apagado em outro aparelho.",po="O que voc\xEA escreveu virou uma folha nova.",pd="Esta folha mudou em outro aparelho. Sua vers\xE3o virou uma folha nova.",jr="Sem conex\xE3o: a folha n\xE3o foi apagada",Lr=`Os dados do MemorIA foram trocados em outro aparelho. ${po}`,Ps="memoria.nao-salvo";function co(){try{let s=JSON.parse(localStorage.getItem(Ps)||"{}");return s&&typeof s=="object"?s:{}}catch{return{}}}function Rs(s){try{Object.keys(s).length?localStorage.setItem(Ps,JSON.stringify(s)):localStorage.removeItem(Ps)}catch{}}var Br=s=>class extends s{constructor(){super(),this._saving=new Map,this._base=new Map,this._antes=new Map,this._dropped=new Set,this._aReler=!1}_confirma(t){this._base.set(t.id,t.updated),this._antes.set(t.id,t.text)}_larga(t){let e=this._saving.get(t);e&&clearTimeout(e.timer),this._saving.delete(t),this._base.delete(t),this._antes.delete(t),this._esqueceAqui(t)}_isDirty(t){let e=this._saving.get(t);return!!(e&&(e.dirty||e.inflight||e.timer))}_porSalvar(t=()=>!0){return[...this._saving.keys()].map(e=>this._page(e)).filter(e=>e&&t(e)&&this._isDirty(e.id)&&e.text.trim()&&us(e.text)!==us(this._antes.get(e.id)))}_podeMandar(){return this._online&&!this._aReler}_guardaAqui(t){let e=this._page(t);if(!e)return;let a=this._saving.get(t),o={block:e.block,text:e.text,times:e.times||[],dur:e.dur||0,created:e.created};this._base.has(t)&&Object.assign(o,{base:this._base.get(t),antes:this._antes.get(t)}),a&&a.sentText!=null&&(o.foi=a.sentText),Rs({...co(),[t]:o})}_esqueceAqui(t){let e=co();t in e&&(delete e[t],Rs(e))}_semServidor(){this._aReler=!0;for(let t of this._saving.keys())this._isDirty(t)&&this._guardaAqui(t)}_mandaGuardadas(){for(let[t,e]of Object.entries(co())){if(this._saving.has(t))continue;let a=this._page(t);if(!e||typeof e.text!="string"||(a?a.text===e.text:!e.text.trim())){this._esqueceAqui(t);continue}if(a){a.text!==e.foi&&(this._base.set(t,e.base||0),this._antes.set(t,e.antes!=null?e.antes:e.foi)),this._putPage({...a,text:e.text}),this._queueSave(t,0);continue}let o={id:t,block:e.block,text:e.text,times:e.times||[],created:e.created,updated:Date.now(),...e.dur?{dur:e.dur}:{}};e.base==null&&this._block(e.block)?(this._putPage(o),this._queueSave(t,0)):(this._esqueceAqui(t),this._viraNova(o,`${this._porque(o)} ${po}`))}}_inkFocado(){let t=this.renderRoot&&this.renderRoot.activeElement;return t&&t.matches&&t.matches("textarea.ink")?t:null}_poeFolha(t){let e=this._page(t.id),a=e&&e.text!==t.text&&this._pad&&this._pad.page===t.id?this._inkFocado():null,[o,i]=a?[a.selectionStart,a.selectionEnd].map(n=>Nr(e.text,t.text,this._absOf(a,n))):[];if(this._putPage(t),!a)return;if(this._spread()){this._caretAbs=o;return}let r=a.scrollTop;this.updateComplete.then(()=>{this._inkFocado()===a&&(a.setSelectionRange(o,i),a.scrollTop=r)})}_recebe(t){this._aReler=!1;let e=t.pages.filter(c=>!this._dropped.has(c.id)),a=new Map(e.map((c,p)=>[c.id,p])),o=new Set(t.blocks.map(c=>c.id)),i=[...this._saving.keys()].map(c=>this._page(c)).filter(c=>c&&this._isDirty(c.id)),r=this._porSalvar(),n=this._pad&&this._page(this._pad.page),l=[];for(let c of e)this._isDirty(c.id)||this._confirma(c);for(let c of i){let p=a.get(c.id);if(p==null){this._base.has(c.id)||!o.has(c.block)?l.push(c):e.push(c);continue}let h=e[p];(h.text===c.text||h.text===this._saving.get(c.id).sentText)&&this._confirma(h),e[p]={...h,text:c.text}}this._data={...t,pages:e},n&&!l.includes(n)&&!this._page(n.id)&&l.push(n);for(let c of l)this._saiu(c,r.includes(c))}_trocaTudo(t){let e=this._porSalvar();for(let a of[...this._saving.keys()])this._larga(a);this._dropped.clear(),this._base.clear(),this._antes.clear();for(let a of t.pages)this._confirma(a);return this._data=t,e.filter(a=>(this._page(a.id)||{}).text!==a.text)}_porque(t){return this._block(t.block)?dd:Fs}_folhaSaiu(t){let e=this._page(t);e&&this._base.has(t)&&this._saiu(e,this._porSalvar().includes(e))}_saiu(t,e){let a=this._padAberto(t.id),o=a?this._ondeEscreve():null,i=e?this._viraNova(t,`${this._porque(t)} ${po}`,a?{acao:null}:{}):null;this._dropPageLocally(t.id),i&&a?this._continuaEm(i,o):!e&&a&&t.text.trim()&&this._showToast(this._porque(t))}_tiraBloco(t,e=!1){let a=this._block(t);if(!a)return;let o=this._pad&&this._pad.block===t?this._pad:null,i=this._ondeEscreve(),r=e?[]:this._porSalvar(p=>p.block===t),n=this._data.pages.filter(p=>p.block===t);this._data={...this._data,blocks:this._data.blocks.filter(p=>p.id!==t),pages:this._data.pages.filter(p=>p.block!==t)},this._sheet==="block"&&this._form&&this._form.id===t&&this._closeSheet();let l=null;for(let p of r){let h=!!o&&o.page===p.id,u=this._viraNova(p,`${Fs} ${po}`,{bloco:a,...h?{acao:null}:{}});h&&(l=u)}for(let p of n)this._larga(p.id);if(!o)return;if(l)return this._continuaEm(l,i);let c=this._view().name;c==="block"?this._go("/blocos",!0):this._enterView(),!e&&!r.length&&(c==="block"||c==="now")&&this._showToast(Fs)}_voltaBloco({block:t,pages:e,marks:a}){let o=new Set(e.map(i=>i.id));for(let i of e)this._dropped.delete(i.id),this._confirma(i);this._data={...this._data,pages:[...this._data.pages.filter(i=>!o.has(i.id)),...e],marks:{...this._data.marks||{},...a||{}}},this._putBlock(t)}_onInkText(t){let e=this._pad;if(!e)return;this._lastTyped=Date.now();let a=e.page!=="new"?this._page(e.page):null;if(a)this._putPage({...a,text:t});else{if(!t.trim())return;let o=Date.now();a={id:Ut(),block:e.block,text:t,times:[],created:o,updated:o},this._putPage(a),this._pad={...e,page:a.id},this._editing==="new"&&(this._editing=a.id)}this._queueSave(a.id)}_queueSave(t,e=cd){let a=this._page(t);a&&a.text.length>ns&&this._reparte(a);let o=this._saving.get(t)||{timer:null,inflight:0,dirty:!1};o.dirty=!0,clearTimeout(o.timer),o.timer=setTimeout(()=>this._flushSave(t),e),this._saving.set(t,o),this._podeMandar()||this._guardaAqui(t)}_reparte(t){let e=this._padAberto(t.id)?this._ondeEscreve():null,a=Fe(t.text),o=this._pagesOf(t.block).find(l=>ha(t,l)<0),i=o?Math.min(1,(o.created-t.created)/a.length):1,r=a.map(({de:l,texto:c},p)=>({de:l,folha:p?{id:Ut(),block:t.block,text:c,times:[],created:t.created+p*i,updated:Date.now()}:{...t,text:c}}));for(let l of r)this._putPage(l.folha);for(let l of r.slice(1))this._queueSave(l.folha.id,0);if(r.length>1&&this._showToast(`O texto n\xE3o cabe numa folha s\xF3: ficou em ${r.length} folhas seguidas.`),e==null)return;let n=r.findLast(l=>l.de<=e);this._continuaEm(n.folha,e-n.de)}async _flushSave(t){let e=this._saving.get(t);if(!e||(clearTimeout(e.timer),e.timer=null,!e.dirty))return;let a=this._page(t);if(!a)return this._larga(t);if(this._guardaAqui(t),e.inflight||!this._podeMandar())return;e.dirty=!1,e.caixas=!1;let o={id:t,text:a.text};this._base.has(t)?Object.assign(o,{base:this._base.get(t),antes:this._antes.get(t)}):Object.assign(o,{block:a.block,created:a.created,times:a.times||[],...a.dur?{dur:a.dur}:{}}),await this._manda(t,e,()=>this.api.savePage(o))}async _manda(t,e,a){e.sentText=this._page(t).text,e.inflight++;let o=null,i=null;try{o=await a()}catch(l){i=l}if(e.inflight--,this._saving.get(t)!==e)return;if(e.deleteAfter&&!e.inflight)return this._apagaLa(t,e.deleteAfter,i);if(i&&i.code==="gone")return e.dirty=!0,this._folhaSaiu(t);if(i&&i.code==="changed"&&i.page&&(this._showToast(i.message),o=i.page,i=null),e.inflight)return;if(i&&i.code==="conflict"&&i.page)return this._resolveConflict(t,i.page);if(i){e.dirty=!0,this._guardaAqui(t),i.code!=="disconnected"&&this._showToast(Ie("N\xE3o consegui salvar a folha",i));return}let r=this._page(t),n=r.text===e.sentText?o.text:lo(e.sentText,r.text,o.text);if(n==null)return this._resolveConflict(t,o);if(this._confirma(o),e.sentText=null,this._poeFolha({...o,text:n,times:r.times,block:r.block}),n!==o.text){e.timer||this._queueSave(t,200);return}clearTimeout(e.timer),this._saving.delete(t),this._esqueceAqui(t)}async _tickLine(t,e){let a=this._page(t),o=a?a.text.split(`
`)[e]:null,i=o==null?null:St(o);if(!i)return;this._haptic("light"),this._putPage({...a,text:cr(a.text,e)});let r=this._saving.get(t)||{timer:null,inflight:0,dirty:!1};if(!this._podeMandar()||!this._base.has(t)||r.dirty||r.timer||r.inflight&&!r.caixas)return this._queueSave(t,300);r.caixas=!0,this._saving.set(t,r),this._guardaAqui(t),await this._manda(t,r,()=>this.api.checkLine(t,e,o.slice(i.len),!i.done))}_padAberto(t){return!!(this._pad&&this._pad.page===t&&["block","now"].includes(this._view().name))}_ondeEscreve(){let t=this._inkFocado();return t?this._absOf(t,t.selectionStart):null}async _continuaEm(t,e){if(this._pad&&this._pad.block===t.block?this._pad={...this._pad,page:t.id}:await this._openPage(t.block,t.id),e==null)return;this._editing=t.id,this._spread()&&(this._caretAbs=e),await this.updateComplete;let a=this._inkFocado()||this.renderRoot.querySelector(".pad textarea.ink");!a||this._spread()||(a!==this._inkFocado()&&a.focus({preventScroll:!0}),a.setSelectionRange(e,e),this._scrollToCaret(a,e))}_viraNova(t,e,{acao:a,bloco:o}={}){let i=this._block(t.block)||this._blocks().find(l=>this._mine(l))||this._blocks()[0];if(!i){let{name:l="Novo bloco",color:c,paper:p}=o||{};return this.api.saveBlock({name:l,color:c,paper:p}).then(h=>(this._putBlock(h),this._viraNova(t,e))).catch(()=>Rs({...co(),[t.id]:{block:"",text:t.text,created:t.created}})),null}let r=Date.now(),n={id:Ut(),block:i.id,text:t.text,times:[],created:r,updated:r};return this._putPage(n),this._queueSave(n.id,0),this._showToast(e,a===void 0?{label:"Ver",run:()=>this._openPage(n.block,n.id)}:a),n}_resolveConflict(t,e){let a=this._page(t),o=this._padAberto(t),i=o?this._ondeEscreve():null;if(this._larga(t),this._confirma(e),!a.text.trim()||a.text===e.text)return this._poeFolha(e);let r=o?{label:"Ver a outra",run:()=>this._openPage(e.block,t)}:void 0,n=this._viraNova({...a,block:e.block},pd,{acao:r});this._putPage(e),n&&o&&this._continuaEm(n,i)}async _savePageMeta(t,e){let a=this._page(t);if(!a)return null;let o=Object.fromEntries(Object.keys(e).map(r=>[r,a[r]]));if(this._putPage({...a,...e}),!this._base.has(t)&&!this._podeMandar())return this._queueSave(t),this._page(t);let i=this._saving.get(t);i&&(i.timer||i.dirty)&&await this._flushSave(t);try{let r=await this.api.savePage({id:t,...this._base.has(t)?{}:{block:a.block,text:a.text,created:a.created},...e}),n=this._page(t);return n&&this._isDirty(t)?this._putPage({...r,text:n.text}):n&&(this._confirma(r),this._poeFolha(r)),r}catch(r){let n=this._page(t);return n&&this._putPage({...n,...o}),this._showToast(`N\xE3o consegui salvar: ${r.message}`),null}}_dropPageLocally(t){let e=this._page(t);if(this._larga(t),e&&this._removePage(t),!this._pad||this._pad.page!==t)return;let a=this._pagesOf(this._pad.block),o=e?a.filter(i=>ha(i,e)<0):a;this._pad={...this._pad,page:o.length?o[o.length-1].id:a.length?a[0].id:"new"}}_deletePage(t,e=!1){let a=this._saving.get(t),o={page:this._page(t),base:this._base.get(t),antes:this._antes.get(t),calada:e},i=this._base.has(t);return i&&!this._online?(e||this._showToast(jr),!1):(this._dropped.add(t),this._dropPageLocally(t),a&&a.inflight?(a.deleteAfter=o,this._saving.set(t,a)):i&&this._apagaLa(t,o),!0)}async _apagaLa(t,e,a=null){if(this._saving.delete(t),!(a&&e.base==null))try{await this.api.deletePage(t)}catch(o){if(!this._dropped.delete(t))return;this._putPage(e.page),e.base!=null&&this._confirma({id:t,updated:e.base,text:e.antes}),e.page.text!==e.antes&&this._queueSave(t),e.calada||this._showToast(o.code==="disconnected"?jr:`N\xE3o consegui apagar a folha: ${o.message}`)}}async _desfazApagar(t){let e=this._saving.get(t.id);e&&(e.deleteAfter=null);let a=(this._data.marks||{})[t.id];if(this._dropped.delete(t.id),this._putPage(t),this._queueSave(t.id,0),this._setPad({block:t.block,page:t.id}),!!a&&(await this._flushSave(t.id),this._base.has(t.id)))for(let o of a.lines)this.api.markLine(t.id,a.at,o,!0).catch(()=>{})}_leave(t){if(!t||!t.page||t.page==="new")return;let e=this._page(t.page);e&&(!e.text.trim()&&!(e.times||[]).length?this._deletePage(e.id,!0):this._saving.has(e.id)&&this._flushSave(e.id))}};var fa=200,Hr=20,hd=20,ud=1600,ho=150,zs=300,uo="memoria.buscar.pessoa",Is="memoria.buscar.categoria",Ns="memoria.buscar.arquivados",md="memoria.buscar.filtros",Vr="memoria.buscar.agrupar",Ur="memoria.buscar.agrupar.fechado",Wr="memoria.buscar.grupos",fd={},ee=(s,t="")=>fd[`${s} ${t}`]||=Wi`<svg class="i ${Zo(t)}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${Zo(pt[s]||pt.notebook)}</svg>`,Yr=new WeakMap;function Bs(s,t,e){let a=Yr.get(s);return a||Yr.set(s,a={}),t in a?a[t]:a[t]=e(s.text||"")}var Jr=s=>xt(te(s)).replace(/\s+/g," ").trim(),js=(s,t)=>s.length<=t?s:`${s.slice(0,Math.max(s.lastIndexOf(" ",t),0)||t)}\u2026`,Hs=s=>Bs(s,"primeira",t=>{let e=t.split(`
`).reduce((o,i)=>o||Jr(i),"")||(De(t).length?"Foto":"");if(e.length<=ho)return[e,e.length];let a=e.slice(0,ho+1).match(/^.{40,}?[.!?…](?=\s)/);return[e,a?a[0].length:Math.max(e.lastIndexOf(" ",ho),0)||ho]});function mo(s){let[t,e]=Hs(s);return t.slice(0,e)}var gd=s=>Bs(s,"resto",t=>{let[e,a]=Hs(s);return[e.slice(a).trim(),...t.split(`
`).map(Jr).filter(Boolean).slice(1)].filter(Boolean).join(" \xB7 ")});function bd(s,t){let[e,a]=Hs(s);if(!t)return js(e.slice(a).trim(),zs);let o=gd(s),i=cs(o,t,mo(s));return i<=60?js(o,zs):`\u2026${js(o.slice(Math.min(i,o.indexOf(" ",i-40)+1)),zs)}`}var vd=(s,t)=>s.flatMap(e=>t(e).map(a=>({b:e,p:a}))).sort((e,a)=>+!!e.b.archived-+!!a.b.archived||a.p.updated-e.p.updated||a.p.created-e.p.created),Kr=s=>Bs(s,"dobrado",Jt);function xd(s,t){let e=Jt(t);if(!e)return s;let a=e.split(" "),o=new Map,i=[[],[],[],[],[],[]];for(let r of s){if(!o.has(r.b)){let p=Jt(r.b.name);o.set(r.b,a.filter(h=>!p.includes(h)))}let n=Kr(r.p),l=o.get(r.b),c=ls(n,e)||(l.length<a.length&&l.every(p=>n.includes(p))?0:-1);c>=0&&i[(r.b.archived?3:0)+2-c].push(r)}return i.flat()}function _d(s,t={}){let e=fa;return s.map(a=>{let o=a.fechado?0:a.folhas.length,[i=0,r=o]=t[a.id]||[],n=Math.min(o,Math.max(i,e,hd));return e=Math.max(0,e-n),n>=r?[o,o]:[n,Math.min(r,o)]})}function Xr(s,t,e){let a=[];for(let o=t;o<e;){let i=Math.floor(o/Hr),r=Math.min(e,(i+1)*Hr);a.push({n:i,folhas:s.slice(o,r)}),o=r}return a}function Ls(s,t){let e=[],a=0;for(let[o,i]of t?$r(s,t):[])o>a&&e.push(s.slice(a,o)),e.push(d`<mark>${s.slice(o,i)}</mark>`),a=i;return a<s.length&&e.push(s.slice(a)),e}var Gr=s=>class extends s{connectedCallback(){super.connectedCallback(),this._folhasTecla=this._folhasTecla||(t=>this._folhasFim(t)),window.addEventListener("keydown",this._folhasTecla,!0)}disconnectedCallback(){clearTimeout(this._folhasLendo),window.removeEventListener("keydown",this._folhasTecla,!0),super.disconnectedCallback()}_renderSearch(){let t=this._allBlocks(),e=(u,f)=>d`<section class="page">${this._renderHead("Folhas",null)}${this._vazia("file-text","Nenhuma folha",d`<p>${u}</p>`,f,!0)}</section>`;if(!t.length)return e("Cada folha fica dentro de um bloco. Crie o primeiro.",!0);if(!this._data.pages.length)return e("Toque em Adicionar para escrever a primeira.",!1);let a=this._query.trim(),o=this._shelfWho(uo),i=this._comArquivados(),r=this._searchCat(),n=this._vistos(o,i),l=n.filter(u=>!r||(r==="sem"?!this._cat(u.category):u.category===r)),c=this._folhasDaTela(l,a),p=this._buscaAgrupar(),h=this._buscaComo(p);return d`
        <section class="page">
          ${this._renderHead("Folhas",null)}
          <div class="busca-linha">
            <label class="search-box">
              ${ee("search")}
              <input type="search" placeholder="Procurar" .value=${this._query} @input=${u=>this._query=u.target.value} enterkeyhint="search" aria-label="Procurar nas folhas" /><kbd aria-hidden="true">/</kbd>
              ${this._query?d`<button class="icon-btn" @click=${()=>this._query=""} aria-label="Limpar">${ee("x")}</button>`:g}
            </label>
            <button type="button" class="dobrar-tudo" data-cabecas=".shelf-grp > .grp-h" data-escopo=".page" data-min="1" hidden></button>
          </div>
          ${this._renderSearchFilters(o,this._catsFiltro(n),r,i,c.length?this._renderBuscaAgrupar(p,h):g)}
          ${c.length?this._renderFolhas(this._folhasGrupos(l,c,h),c.length,a,[h,o,r,i]):a?this._buscaNada("","",()=>this._query=""):this._data.pages.every(u=>(this._block(u.block)||{archived:!0}).archived)?this._semBlocos("Todas as folhas est\xE3o em blocos arquivados.","Incluir arquivados","archive",{[Ns]:!0}):this._semBlocos("Nenhuma folha com esses filtros.","Limpar filtros","x",{[uo]:"*",[Is]:""})}
        </section>
      `}_folhasDaTela(t,e){let a=this._folhasMemo,o=a&&a.data===this._data&&a.blocos.length===t.length&&a.blocos.every((n,l)=>n===t[l]),i=o?a.todas:vd(t,n=>this._pagesOf(n.id));o||this._folhasLe(i);let r=o&&a.q===e?a.folhas:xd(i,e);return this._folhasMemo={data:this._data,blocos:t,todas:i,q:e,folhas:r},r}_folhasLe(t,e=0){clearTimeout(this._folhasLendo),!(e>=t.length)&&(this._folhasLendo=setTimeout(()=>{for(let a of t.slice(e,e+300))Kr(a.p);this._folhasLe(t,e+300)},20))}_folhasGrupos(t,e,a){let o=new Set(lt.get(Wr,[])||[]),i=l=>({...l,id:`${a}:${l.k||"-"}`,fechado:o.has(`${a}:${l.k||"-"}`)});if(!a)return[{...i({k:"",nome:"Folhas",ic:"file-text"}),folhas:e}];let r=this._shelfGroups(t,a).map(l=>({...i(l),folhas:[]})),n=new Map(r.flatMap(l=>l.blocks.map(c=>[c.id,l])));for(let l of e)n.get(l.b.id).folhas.push(l);return r.filter(l=>l.folhas.length)}_renderFolhas(t,e,a,o){let i=JSON.stringify([a,...o]);(!this._folhasAlcance||this._folhasAlcance.chave!==i)&&(this._folhasAlcance={chave:i,linhas:{}});let r=_d(t,this._folhasAlcance.linhas),n=new Date(this._now),l=c=>d`<div class="fatia">${Li([a,this._dark,n.toDateString(),...c.folhas.flatMap(p=>[p.p,p.b])],()=>Rt(c.folhas,p=>p.p.id,p=>this._linhaFolha(p,a,n)))}</div>`;return d`<div class="sel-head"><span class="sel-n">${a?it(e,"folha encontrada","folhas encontradas"):it(e,"folha","folhas")}</span></div>
        ${Rt(t,c=>c.id,(c,p)=>{let[h,u]=r[p],f=c.cor?zt(bt(c.cor)||bt("grafite"),this._dark):"";return d`<section class="shelf-grp ${c.fechado?"shut":""}" data-grupo=${c.id}>
              <button type="button" class="grp-h" style=${f} tabindex="-1" aria-expanded=${c.fechado?"false":"true"} @click=${v=>this._dobraGrupo(Wr,c.id,v.currentTarget)}>
                <span class="tile">${ee(c.ic)}</span><span class="grp-t"><b>${c.nome}</b><span class="grp-n">${it(c.folhas.length,"folha","folhas")}</span></span>${ee("chevron-down","seta")}
              </button>
              ${c.fechado?g:d`<div class="panel shelf-list" data-resultados>
                    ${Rt(Xr(c.folhas,0,h),v=>v.n,l)}
                    ${h<u?d`<div class="faltam" data-ate=${h} data-de=${u}></div>`:g}
                    ${Rt(Xr(c.folhas,u,c.folhas.length),v=>v.n,l)}
                  </div>`}
            </section>`})}`}_linhaFolha({b:t,p:e},a,o){let i=mo(e),r=bd(e,a);return d`<button class="row block-row folha" data-resultado data-folha=${e.id} @click=${n=>this._abreFolha(t,e,a,n.currentTarget)}>
        <span class="tile" style=${this._cv(t)}>${ee("notebook")}</span>
        <span class="grow">
          <span class="label">${i?Ls(i,a):"Folha em branco"}</span>
          ${r?d`<span class="hint trecho">${Ls(r,a)}</span>`:g}
          <span class="hint onde"><span>${Ls(t.name,a)}</span><span> · ${io(e.updated,o)}${t.archived?" \xB7 arquivado":""}</span></span>
        </span>
        ${ee("chevron-right","chev")}
      </button>`}_abreFolha(t,e,a,o){this._achada=a?e.id:"",this._folhasDeixou={id:e.id,y:o.getBoundingClientRect().top},this._openPage(t.id,e.id)}async _folhasNoLugar(){let t=this._folhasDeixou;this._folhasDeixou=null,await this.updateComplete;let e=t&&this.renderRoot.querySelector(`.folha[data-folha="${t.id}"]`);if(!e)return;let a=()=>this.renderRoot.querySelector("main")?.scrollBy({top:e.getBoundingClientRect().top-t.y,behavior:"instant"});a(),requestAnimationFrame(()=>requestAnimationFrame(a))}_folhasVigia(){this._folhasOlho&&this._folhasOlho.disconnect(),this._folhasOlho=null;let t=this.renderRoot.querySelectorAll(".faltam");if(t.length){this._folhasOlho=new IntersectionObserver(e=>this._folhasPerto(e.filter(a=>a.isIntersecting).map(a=>a.target)),{root:this.renderRoot.querySelector("main"),rootMargin:`${ud}px 0px`});for(let e of t)this._folhasOlho.observe(e)}}_folhasPerto(t){if(!t.length||!this._folhasAlcance)return;let e=this.renderRoot.querySelector("main"),a=r=>r.getBoundingClientRect().top,o=null;for(let r of t){let n=a(r)<a(e);n&&(o=r.nextElementSibling?r.nextElementSibling.firstElementChild:r.closest(".shelf-grp").nextElementSibling),this._folhasEntram(r,n)}if(!o||CSS.supports("overflow-anchor","auto"))return;let i=a(o);this.updateComplete.then(()=>e.scrollBy({top:a(o)-i,behavior:"instant"}))}_folhasEntram(t,e){let{ate:a,de:o}=t.dataset;this._folhasAlcance.linhas[t.closest(".shelf-grp").dataset.grupo]=e?[Number(a),(Math.ceil(o/fa)-1)*fa]:[(Math.floor(a/fa)+1)*fa,Number(o)],this.requestUpdate()}async _folhasFim(t){let e=t.key==="End"?this.renderRoot&&this.renderRoot.activeElement:null;if(!e||!e.matches(".folha"))return;let a=this.renderRoot.querySelectorAll(".shelf-grp:not(.shut)"),o=a[a.length-1].querySelector(".faltam");if(!o)return;t.preventDefault(),t.stopImmediatePropagation(),o.nextElementSibling||this._folhasEntram(o,!0),await this.updateComplete;let i=this.renderRoot.querySelectorAll(".folha");i[i.length-1].focus()}_searchCat(){return this._catEscolhida(Is,this._vistos(this._shelfWho(uo),this._comArquivados()))}_comArquivados(){return lt.get(Ns,!1)===!0&&this._allBlocks().some(t=>t.archived)}_renderSearchFilters(t,e,a,o,i=g){let r=this._allBlocks().some(c=>c.archived),n=this._whoOn()||e.length||r;if(!n&&i===g)return g;let l=[this._filtrosVal(t,a),o?"Com arquivados":""].filter(Boolean).join(", ")||"Todas as folhas";return d`<div class="panel alto-lista">${n?this._renderFiltros("filtros",md,l,d`${this._renderWhoChips(t,uo)}
              ${this._renderCatChips(e,a,Is)}
              ${r?this._renderArquivados(o,()=>{this._haptic("light"),lt.set(Ns,!o),this.requestUpdate()}):g}`):g}${i}</div>`}_buscaAgrupar(){return[...this._catsOn()&&this._cats().length?[["cat","Categoria","tag"]]:[],...this._whoOn()?[["quem","De quem \xE9","user-round"]]:[],...this._invAgrupar(),["nenhum","Nenhum","layout-grid"]]}_buscaComo(t=this._buscaAgrupar()){let e=lt.get(Vr,"")||"";return e!=="nenhum"&&t.some(([a])=>a===e)?e:""}_renderBuscaAgrupar(t,e){if(t.length<2)return g;let a=ma(lt.get(Ur)),o=e||"nenhum",i=t.find(([r])=>r===o)[1];return d`<div class="agrupar ${a?"fechado":""}">
        <button type="button" class="agrupar-l" id="buscar-agrupar" tabindex="-1" aria-expanded=${a?"false":"true"} @click=${()=>(lt.set(Ur,!a),this.requestUpdate())}>${ee("layers","lbl-ic")}<span>Agrupar por</span>${a?d`<span class="agrupar-val">· ${i}</span>`:g}${ee("chevron-down","seta")}</button>
        ${a?g:d`<div class="seg agrupar-seg" role="radiogroup" aria-labelledby="buscar-agrupar" style="--n:${t.length}">
              ${t.map(([r,n,l])=>d`<button type="button" class=${o===r?"on":""} role="radio" aria-checked=${o===r?"true":"false"} @click=${()=>{this._haptic("light"),lt.set(Vr,r),this.requestUpdate()}}>${ee(l)}<span>${n}</span></button>`)}
            </div>`}
      </div>`}};var wd=60,yd=7,Vs=s=>xt(Ha(String(s||""))).replace(/\s+/g," ").trim(),Wt=s=>String(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/\s+/g," ").trim(),Us="\xBD\xBC\xBE\u2153\u2154\u215B\u215C\u215D\u215E",Qr=`(?:\\d+(?:[.,/]\\d+)?(?:\\s*[${Us}])?|[${Us}]|uma?s?|dois|duas|tr[e\xEA]s|quatro|cinco|seis|meia|meio|alguns|algumas)`,Ws=`(?:(?:cerca de|aproximadamente|mais ou menos)\\s+)?${Qr}(?:\\s*(?:e|a|ou|-|\u2013)\\s*(?:${Qr}))?(?:\\s*x(?=\\s))?`,fo="(?:(?:colher(?:es|inhas?)?|colheradas?|x[\xEDi]caras?|copos?)(?:\\s+(?:de\\s+)?(?:sopa|ch[\xE1a]|caf[\xE9e]|sobremesa|americanos?|requeij[\xE3a]o))?|pitadas?|punhados?|fios?|dentes?|ramos?|raminhos?|galhos?|folhas?|fatias?|peda[\xE7c]os?|cubos?|tabletes?|barras?|latas?|caixas?|caixinhas?|pacotes?|pacotinhos?|sach[\xEAe]s?|envelopes?|potes?|vidros?|garrafas?|ma[\xE7c]os?|cabe[\xE7c]as?|bandejas?|sacos?|saquinhos?|unidades?|und?|d[\xFAu]zias?|quilos?|kg|kgs|gramas?|grs?|g|mg|ml|litros?|lts?|l)",$d=new RegExp(`^(?:${Ws}(?:\\s*${fo}(?![\\p{L}\\d])\\.?\\s*|(?![\\p{L}\\d])\\s*)|${fo}\\s+(?=d[eoa]s?\\s))(?:\\(([^)]*)\\)\\s*)?(?:(?:bem\\s+)?(?:cheias?|rasas?|grandes?|m[\xE9e]di[ao]s?|pequen[ao]s?)\\s+)?(?:d[eoa]s?\\s+)?`,"iu"),kd=new RegExp(`^(?:\\d|[${Us}]|${Ws}\\s+${fo}(?![\\p{L}\\d]))`,"iu"),Ad=new RegExp(`^${Ws}\\s*${fo}(?![\\p{L}\\d])`,"iu"),Zr=new RegExp("^\\d+\\s*[.)\xBA\xAA\xB0-]\\s*\\p{L}","u"),Sd=/(?:^|[\s,;(–-]+)(?:a gosto|[àa] vontade|q\.?\s?b\.?|opcional|(?:bem |rec[ée]m[- ]?|finamente )?(?:picad|cortad|fatiad|descascad|derretid|peneirad|batid|cozid|espremid|amassad|lavad|escorrid|higienizad|triturad|gelad|morn|fervent|quente|cru[as]?\b)[\p{L}]*|em (?:cubos|cubinhos|rodelas|tiras|peda[çc]os|fatias|temperatura ambiente|ponto de).*|para (?:untar|fritar|polvilhar|decorar|servir|pincelar|enfeitar|refogar|temperar|finalizar|a |o |as |os ).*)(?=$|[\s,;.)])[\s\S]*$/iu,Md=/^agua(?:$| )/;function Cd(s){let t=Vs(s).replace(/^[-–—•*·▪◦]\s+/,"").replace(/[.;:,]+$/,""),e=t.replace($d,"");return e=e.replace(/\s*\([^)]*\)/g," ").replace(Sd,""),e=e.split(/\s*[,;]\s+/)[0].replace(/\s+(?:de|do|da|e|com|para)$/i,"").replace(/\s+/g," ").replace(/^[\s,;.:–-]+|[\s,;.:–-]+$/g,""),Wt(e).length<2&&(e=t),e=e.slice(0,120).trim(),e&&e[0].toUpperCase()+e.slice(1)}function Ed(s){let t=te(s).split(`
`),e=t.map(n=>[n,St(n)]).filter(([,n])=>n).map(([n,l])=>({linha:Vs(n.slice(l.len)),feita:l.done}));if(e.length)return e;let a=t.map(Vs),o=a.findIndex(n=>/^ingredientes\b/.test(Wt(n))&&n.length<60);if(o>=0){let n=[];for(let l of a.slice(o+1)){if(!l){if(n.length)break;continue}if(/^(?:modo|preparo|como (?:fazer|preparar)|instruc|passo|rendimento|rende|tempo)\b/.test(Wt(l))||Zr.test(l))break;/:$/.test(l)||n.push(l)}return n.map(l=>({linha:l,feita:!1}))}let i=a.filter(n=>/^[-–—•*·▪◦]\s+\S/.test(n));if(i.length)return i.map(n=>({linha:n,feita:!1}));let r=a.filter(n=>n.length<=80&&kd.test(n)&&!Zr.test(n));return r.length>1&&r.some(n=>Ad.test(n))?r.map(n=>({linha:n,feita:!1})):[]}function ga(s){let t=new Set,e=[];for(let{linha:a,feita:o}of Ed(s)){let i=Cd(a),r=Wt(i);if(!(r.length<2||t.has(r))&&(t.add(r),e.push({linha:a.replace(/^[-–—•*·▪◦]\s+/,""),nome:i,on:!o&&!Md.test(r)}),e.length>=wd))break}return e}var qd=s=>`${s.getFullYear()}-${String(s.getMonth()+1).padStart(2,"0")}-${String(s.getDate()).padStart(2,"0")}`;function Td(s,t=new Date){if(!/^\d{4}-\d{2}-\d{2}$/.test(String(s||"")))return null;let e=Math.round((Date.parse(`${qd(t)}T12:00:00Z`)-Date.parse(`${s}T12:00:00Z`))/864e5);return e>=0?e:null}function tn(s,t,e=new Date){let a=new Map((Array.isArray(t)?t:[]).filter(o=>o&&typeof o.nome=="string").map(o=>[Wt(o.nome),o]));return s.map(o=>{let i=a.get(Wt(o.nome));if(!i)return o;let r=i.item&&Wt(i.item)!==Wt(o.nome)?`: ${i.item}`:"";if(i.na_lista===!0)return{...o,on:!1,diz:`j\xE1 est\xE1 na lista${r}`};let n=Td(i.ultima,e);return n===null||n>yd?o:{...o,on:!1,diz:`comprado ${n===0?"hoje":n===1?"ontem":`h\xE1 ${n} dias`}${r}`}})}var Od=7;var en=60,Dd=100,Fd=["Domingo","Segunda","Ter\xE7a","Quarta","Quinta","Sexta","S\xE1bado"],go=s=>String(s).padStart(2,"0"),Rd=s=>`${s.getFullYear()}-${go(s.getMonth()+1)}-${go(s.getDate())}`,Pd=(s,t)=>new Date(s.getFullYear(),s.getMonth(),s.getDate()+t,12);function Ys(s){return Array.from({length:Od},(t,e)=>{let a=Pd(s,e);return{dia:Rd(a),nome:e===0?"Hoje":e===1?"Amanh\xE3":`${Fd[a.getDay()]}, ${go(a.getDate())}/${go(a.getMonth()+1)}`}})}var bo=s=>Pt(xt(s&&s.text||"")).replace(/^(?:[☐☑]|\[[ xX]?\])\s*/,"").trim();function ba(s,t,e){let a=t&&t.menu&&t.menu[e];if(!a)return null;if(a.txt)return{nome:a.txt};let o=s.pages.find(r=>r.id===a.page),i=o&&bo(o);return i?{nome:i,page:o.id}:null}var an=s=>s.blocks.filter(t=>t.cardapio===!0&&!t.archived);function on(s,t,e){let a=t.map(o=>({bloco:o,...ba(s,o,e)})).filter(o=>o.nome);return a.map(o=>({...o,rotulo:a.length>1?o.bloco.name:"Hoje"}))}function vo(s,t,e){let a=[...new Set(Ys(e).map(({dia:i})=>(ba(s,t,i)||{}).page).filter(Boolean))],o=new Map;for(let i of a.map(r=>s.pages.find(n=>n.id===r))){let r=bo(i);for(let n of ga(i.text)){let l=Wt(n.nome);if(l===Wt(r))continue;let c=a.length>1?`${n.linha} (${r})`:n.linha,p=o.get(l);o.set(l,p?{...p,linha:`${p.linha} \xB7 ${c}`,on:p.on||n.on}:{...n,linha:c})}}return[...o.values()].slice(0,Dd)}var xo=s=>d`<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${gt(pt[s])}</svg>`,zd=s=>s&&s[0].toUpperCase()+s.slice(1),sn=s=>class extends s{_temCompras(t){return this._compras===!0&&ga(t.text).length>0}_openCompras(t){let e=this._page(t);return e?this._abreCompras(t,ga(e.text)):this._closeSheet()}_openComprasDaSemana(t){return this._abreCompras(`semana:${t.id}`,vo(this._data,t,this._hoje()))}_abreCompras(t,e){return this._openSubSheet("compras",{page:t,da_folha:e,itens:null,error:null}),this._lerCompras()}async _lerCompras(){let{page:t,da_folha:e}=this._form,a=()=>this._sheet==="compras"&&this._form.page===t;try{let{itens:o}=await this.api.comprasSaber(e.map(i=>i.nome));a()&&this._setForm({itens:tn(e,o),error:null})}catch(o){a()&&this._setForm({error:this._porqueCompras(o)})}}_porqueCompras(t){return String(t.code||"").startsWith("economia")?t.message:this._porqueNaoVeio(t)}_compraMuda(t,e){this._setForm({itens:this._form.itens.map((a,o)=>o===t?{...a,...e}:a)})}async _porNaLista(){let t=this._form;if(t.busy||!t.itens)return;let e=t.itens.filter(a=>a.on).map(a=>a.nome.trim()).filter(a=>a.length>1);if(!e.length)return this._showToast("Marque pelo menos um item.");this._setForm({busy:!0});try{let{postos:a,novos:o,lista:i}=await this.api.comprasPor(e);this._closeSheet(),this._haptic("success");let r=i?`na lista ${i}`:"na lista de compras";a.length?this._showToast(`${it(a.length,"item posto","itens postos")} ${r}`,o.length?{label:"Desfazer",run:()=>this._tiraDaLista(o)}:null):this._showToast(e.length===1?`O item j\xE1 estava ${r}`:`Os itens j\xE1 estavam ${r}`)}catch(a){this._sheet==="compras"&&this._setForm({busy:!1}),this._showToast(this._porqueCompras(a))}}async _tiraDaLista(t){try{await this.api.comprasTirar(t),this._showToast(t.length===1?"Item fora da lista de compras":"Itens fora da lista de compras")}catch(e){this._showToast(this._porqueCompras(e))}}_renderCompras(){let t=this._form,e=(t.itens||[]).filter(a=>a.on).length;return d`
        ${this._sheetHead("P\xF4r na lista de compras",null,"shopping-cart")}
        ${t.error?he(t.error,()=>(this._setForm({error:null}),this._lerCompras())):t.itens?d`<p class="sheet-note top">Confira o nome de cada produto. A quantidade não vai.</p>
                <div class="compras">${t.itens.map((a,o)=>this._renderCompra(a,o))}</div>
                <div class="sheet-actions">
                  <button class="btn outline" @click=${()=>this._sheetBack()}>${xo("x")}Cancelar</button>
                  <button class="btn primary" ?disabled=${t.busy} @click=${()=>this._porNaLista()}>${xo("plus")}${t.busy?"Pondo\u2026":e?`P\xF4r ${it(e,"item","itens")}`:"P\xF4r na lista"}</button>
                </div>`:d`<div class="imp-loading"><span class="spin">${xo("loader-circle")}</span><span>Carregando…</span></div>`}
      `}_renderCompra(t,e){let a=zd([t.linha.toLowerCase()===t.nome.toLowerCase()?"":t.linha,t.diz].filter(Boolean).join(" \xB7 "));return d`<div class="field compra ${t.on?"":"off"}">
        <button class="compra-marca" role="checkbox" aria-checked=${t.on?"true":"false"} aria-label=${t.nome||t.linha} @click=${()=>this._compraMuda(e,{on:!t.on})}><span class="sel-mark ${t.on?"on":""}">${t.on?xo("check"):g}</span></button>
        <div class="compra-txt">
          <input type="text" maxlength="120" autocomplete="off" aria-label="Nome do produto de ${t.linha}" .value=${t.nome} @input=${o=>this._compraMuda(e,{nome:o.target.value,on:!0,diz:""})} />
          ${a?d`<span class="field-hint">${a}</span>`:g}
        </div>
      </div>`}},rn=`
  .compras { display: grid; gap: 12px; }
  .sheet .field.compra { flex-direction: row; align-items: flex-start; gap: 4px; margin: 0; }
  .compra-marca { flex: none; display: grid; place-items: center; width: 44px; height: 50px; margin-left: -9px; padding: 0; border: 0; background: none; cursor: pointer; }
  .compra-txt { flex: 1; min-width: 0; }
  .compra-txt > input { width: 100%; }
  .compra-txt > .field-hint { display: block; margin: 4px 2px 0; overflow-wrap: anywhere; }
  .compra.off .compra-txt > input { color: var(--rv-muted); }
  .compras + .sheet-actions { margin-top: 18px; }
  @media (min-width: 1000px) { .compras { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px 24px; } }
`;var ae=(s,t="")=>d`<svg class="i ${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${gt(pt[s])}</svg>`,Id=12,nn=s=>class extends s{_hoje(){return new Date(this._now)}_renderHojeNoAgora(){return this._linhasDeHoje(an(this._data).filter(t=>this._mine(t)))}_renderCardapioDoBloco(t){if(t.cardapio!==!0||t.archived)return g;if(this._fullOn())return this._linhasDeHoje([t]);let e=ba(this._data,t,$e(this._hoje()));return d`<button class="btn outline cardapio-hoje" @click=${()=>this._openCardapio(t.id)}>${ae("utensils")}<span>${e?d`Hoje: <b>${e.nome}</b>`:"Card\xE1pio da semana"}</span></button>`}_linhasDeHoje(t){let e=on(this._data,t,$e(this._hoje()));return e.length?d`<div class="cardapio-linhas">${e.map(a=>d`<button class="btn outline cardapio-hoje" @click=${()=>a.page?this._openPage(a.bloco.id,a.page):this._fullOn()||this._openCardapio(a.bloco.id)}>${ae("utensils")}<span>${a.rotulo}: <b>${a.nome}</b></span></button>`)}</div>`:g}_openCardapio(t){this._haptic("light"),this._openSheet("cardapio",{bloco:t})}_renderCardapio(){let t=this._block(this._form.bloco);if(!t)return this._sheetHead("Card\xE1pio da semana");let e=Ys(this._hoje()),a=this._compras===!0&&vo(this._data,t,this._hoje()).length>0;return d`
        ${this._sheetHead("Card\xE1pio da semana",null,"utensils")}
        <div class="cardapio-dias">
          ${e.map(({dia:o,nome:i})=>{let r=ba(this._data,t,o);return d`<button class="menu-row op-dica" @click=${()=>this._openCardapioDia(t.id,o,i)}><span class="op-txt"><b>${i}</b><small>${r?r.nome:"Nada escolhido"}</small></span>${ae("chevron-right","seta")}</button>`})}
        </div>
        ${a?d`<div class="sheet-actions"><button class="btn primary" @click=${()=>this._openComprasDaSemana(t)}>${ae("shopping-cart")}Pôr tudo na lista</button></div>`:g}
      `}_openCardapioDia(t,e,a){let o=((this._block(t)||{}).menu||{})[e]||{};this._openSubSheet("cardapiodia",{bloco:t,dia:e,nome:a,q:"",txt:o.txt||""})}async _poeNoDia(t){let e=this._form;if(e.busy)return;let a=((this._block(e.bloco)||{}).menu||{})[e.dia]||null;this._setForm({busy:!0});try{await this._guardaDia(e.bloco,e.dia,t),this._haptic("light"),this._sheet==="cardapiodia"&&this._sheetBack(),t||this._showToast(`${e.nome}: nada escolhido`,{label:"Desfazer",run:()=>this._guardaDia(e.bloco,e.dia,a).catch(o=>this._showToast(this._porqueNaoVeio(o)))})}catch(o){this._sheet==="cardapiodia"&&this._setForm({busy:!1}),this._showToast(this._porqueNaoVeio(o))}}async _guardaDia(t,e,a){let o=await this.api.cardapioDia(t,e,a);this._onEvent({kind:"block",block:o})}_renderCardapioDia(){let t=this._form,e=this._block(t.bloco);if(!e)return this._sheetHead(t.nome);let a=(e.menu||{})[t.dia]||{},o=this._pagesOf(e.id).map(l=>({id:l.id,nome:bo(l)})).filter(l=>l.nome).sort((l,c)=>l.nome.localeCompare(c.nome,"pt-BR")),i=Ht(t.q.trim()),r=i?o.filter(l=>Ht(l.nome).includes(i)):o,n=()=>{let l=t.txt.trim();l?this._poeNoDia({txt:l}):a.txt?this._poeNoDia(null):a.page?this._sheetBack():this._showToast("Escreva o que vai nesse dia.")};return d`
        ${this._sheetHead(t.nome,null,"utensils")}
        ${o.length>Id?d`<label class="search-box">${ae("search")}<input type="search" placeholder="Procurar" .value=${t.q} @input=${l=>this._setForm({q:l.target.value})} enterkeyhint="search" aria-label="Procurar a folha" />${t.q?d`<button class="icon-btn" @click=${()=>this._setForm({q:""})} aria-label="Limpar">${ae("x")}</button>`:g}</label>`:g}
        ${o.length?r.length?d`<div class="chip-row grid cardapio-folhas" role="group" aria-label="Folhas do bloco">${r.map(l=>d`<button class="pick ${a.page===l.id?"on":""}" aria-pressed=${a.page===l.id?"true":"false"} ?disabled=${t.busy} @click=${()=>this._poeNoDia(a.page===l.id?null:{page:l.id})}><span>${l.nome}</span></button>`)}</div>`:d`<p class="sheet-note top">Nenhuma folha com «${t.q.trim()}».</p>`:d`<p class="sheet-note top">Nenhuma folha escrita neste bloco.</p>`}
        <label class="field cardapio-outro">
          <span class="flabel">${ae("pencil","lbl-ic")}Outro</span>
          <input type="text" maxlength=${en} .value=${t.txt} placeholder="Ex.: Pizza, sobras" @input=${l=>this._setForm({txt:l.target.value})} @keydown=${l=>Vt(l)&&n()} />
        </label>
        <div class="sheet-actions">
          <button class="btn outline" @click=${()=>this._sheetBack()}>${ae("x")}Cancelar</button>
          <button class="btn primary" ?disabled=${t.busy} @click=${n}>${ae("check")}Salvar</button>
        </div>
      `}},ln=`
  .cardapio-hoje { width: 100%; margin: 0 0 12px; }
  .cardapio-hoje > span { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .cardapio-hoje b { font-weight: 600; }
  .cardapio-linhas { display: grid; gap: 8px; margin-bottom: 12px; }
  .cardapio-linhas > .cardapio-hoje { margin: 0; }
  .cardapio-dias > .menu-row + .menu-row { border-top: 1px solid var(--rv-line); }
  .cardapio-dias .op-txt { flex: 1; min-width: 0; }
  .cardapio-dias .op-txt > small { overflow-wrap: anywhere; }
  .cardapio-dias .seta { align-self: center; color: var(--rv-muted); }
  .cardapio-dias + .sheet-actions { margin-top: 18px; }
  .sheet > .search-box:has(+ .cardapio-folhas, + .sheet-note) { margin-bottom: 12px; }
  .cardapio-outro { margin-top: 18px; }
  @media (min-width: 1000px) {
    .cardapio-linhas { grid-auto-flow: column; grid-auto-columns: minmax(0, 1fr); }
    .cardapio-dias { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); column-gap: 24px; }
    .cardapio-dias > .menu-row:nth-child(2) { border-top: 0; }
  }
  .page:has(> .cardapio-linhas) > .pad { --page-h: clamp(358px, calc(100vh - 392px), 980px); }
  :host([full]) .cardapio-hoje { font-size: 20px; }
  :host([full]) .page:has(> .cardapio-linhas) > .pad { --page-h: clamp(420px, calc(100vh - 262px), 1600px); }
  :host([full]) .page:has(> .cardapio-linhas) > .pad.tall { --page-h: clamp(420px, calc(100vh - 212px), 1600px); }
`;var cn=(s,t="")=>d`<svg class="i ${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${gt(pt[s])}</svg>`,Xs=1600,Nd=6,dn=s=>class extends s{_lugarDaFoto(){let t=this._inkReady();return{...this._pad,pos:t?this._absOf(t,t.selectionStart):1/0}}_tirarFotoDaFolha(){let t=this._lugarDaFoto();return this._wpop="",this._inkDone(),this._openCamera({folha:t})}_escolherFotoDaFolha(t=this._lugarDaFoto()){this._wpop="",this._inkDone();let e=document.createElement("input");e.type="file",e.accept="image/*",e.multiple=!this._isHaAndroid(),e.style.display="none",e.addEventListener("cancel",()=>e.remove()),e.addEventListener("change",async()=>{let a=[...e.files||[]].slice(0,Nd);if(e.remove(),!a.length)return;this._showToast("Preparando a foto\u2026");let o=[];for(let i of a)o.push(await ua(i,Xs));await this._poeFotosNaFolha(o,t)}),document.body.appendChild(e),e.click()}async _poeFotosNaFolha(t,e){let a=[],o="";for(let r of t){try{o||a.push((await this.api.mandaFoto(r.blob)).id)}catch(n){o=n.message}URL.revokeObjectURL(r.url)}let i=e.page==="new"?null:this._page(e.page);if(a.length&&(e.page!=="new"?!i:!this._block(e.block)))return this._showToast("A folha foi apagada enquanto a foto chegava.");if(a.length){let r=Date.now(),n=i||{id:Ut(),block:e.block,text:"",times:[],created:r,updated:r};this._putPage({...n,text:dr(n.text,e.pos,a)}),this._queueSave(n.id,0),!i&&this._pad&&this._pad.block===e.block&&this._pad.page==="new"&&(this._pad={...this._pad,page:n.id}),this._haptic("success")}o?this._showToast(`N\xE3o consegui guardar a foto: ${o}`):this._showToast(a.length>1?`${a.length} fotos na folha`:"Foto na folha")}_fotoNaFolha(t,e,a){return d`<button type="button" class="foto-folha foto-${t.slice(-1)}" data-o=${e} tabindex=${a?"0":"-1"} aria-label="Abrir a foto" @click=${o=>this._abreFoto(o,t)}><img src=${this.api.fotoUrl(t)} alt="" decoding="async" @error=${o=>o.target.parentElement.classList.add("falta")} /><span>Foto não encontrada</span></button>`}_abreFoto(t,e){if(t.stopPropagation(),!(t.currentTarget.classList.contains("falta")&&this._fullOn())){this._foto={id:e,falta:t.currentTarget.classList.contains("falta"),de:t.currentTarget};try{history.pushState({...history.state||{},rvFoto:!0},"")}catch{}this.updateComplete.then(()=>{let a=this.renderRoot.querySelector(".foto-tela .cam-btn");a&&a.focus({preventScroll:!0})})}}async _fechaFoto(t=!1){if(!this._foto)return;let{de:e}=this._foto;this._foto=null,t||await this._popEntry("rvFoto"),await this.updateComplete,e&&e.isConnected&&e.focus({preventScroll:!0})}async _tiraFotoDaFolha(){let{id:t}=this._foto,e=r=>r&&r.text.includes(la(t)),a=this._pad&&this._page(this._pad.page),o=e(a)?a:this._data.pages.find(e);if(await this._fechaFoto(),!o)return;let i=pr(o.text,t);this._putPage({...o,text:i}),this._queueSave(o.id,0),this._haptic("light"),this._showToast("Foto tirada da folha",{label:"Desfazer",run:()=>this._voltaTexto(o.id,o.text,i,"Foto de volta na folha")})}_renderFoto(){let t=this._foto;return t?d`<div class="foto-tela" role="dialog" aria-modal="true" aria-label="Foto" tabindex="-1" @keydown=${a=>{(a.key==="Escape"||a.key==="ArrowLeft"||a.key==="ArrowRight")&&a.stopPropagation(),a.key==="Escape"&&this._fechaFoto()}} @click=${()=>this._fechaFoto()}>
        ${t.falta?d`<p>Esta foto não está mais guardada.</p>`:d`<img src=${this.api.fotoUrl(t.id)} alt="Foto da folha" decoding="async" />`}
        <button class="cam-btn" @click=${a=>(a.stopPropagation(),this._fechaFoto())} aria-label="Fechar">${cn("x")}</button>
        ${this._fullOn()?g:d`<button class="btn foto-tirar" @click=${a=>(a.stopPropagation(),this._tiraFotoDaFolha())}>${cn("trash")}Tirar da folha</button>`}
      </div>`:g}},pn=`
  /* 224 px s\xE3o 7 linhas da folha: o texto de baixo continua em cima das linhas */
  .foto-folha {
    display: inline-block;
    position: relative;
    height: 224px;
    max-width: 100%;
    margin: 0;
    padding: 6px 8px 6px 0;
    border: 0;
    background: none;
    vertical-align: bottom;
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
  }
  .foto-h {
    width: 300px;
  }
  .foto-v {
    width: 170px;
  }
  .foto-q {
    width: 226px;
  }
  .foto-folha img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 10px;
    background: var(--rule);
  }
  .foto-folha:focus-visible {
    outline: 0;
  }
  .foto-folha:focus-visible img {
    outline: 2px solid var(--rv-accent-ink);
    outline-offset: 2px;
  }
  .foto-folha > span {
    display: none;
  }
  .foto-folha.falta img {
    display: none;
  }
  .foto-folha.falta > span {
    height: 100%;
    display: grid;
    place-items: center;
    padding: 12px;
    border: 1.5px dashed var(--ink-soft);
    border-radius: 10px;
    color: var(--ink-soft);
    font: 400 15px/1.4 var(--rv-body);
    text-align: center;
  }
  .foto-tela {
    position: fixed;
    inset: 0;
    z-index: 70;
    display: grid;
    place-items: center;
    padding: 12px;
    background: rgba(0, 0, 0, 0.92);
    outline: 0;
  }
  .foto-tela img {
    max-width: 100%;
    max-height: calc(100vh - 24px);
    max-height: calc(100dvh - 24px);
    object-fit: contain;
    border-radius: 8px;
  }
  .foto-tela p {
    margin: 0;
    color: #fff;
    font-size: 16px;
    text-align: center;
  }
  .foto-tela .cam-btn {
    position: absolute;
    top: 12px;
    right: 12px;
    background: rgba(0, 0, 0, 0.6);
  }
  .foto-tela .foto-tirar {
    position: absolute;
    bottom: calc(20px + env(safe-area-inset-bottom, 0px));
    left: 50%;
    transform: translateX(-50%);
    border-color: rgba(255, 255, 255, 0.55);
    background: rgba(0, 0, 0, 0.6);
    color: #fff;
  }
`;var _o=s=>d`<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${gt(pt[s])}</svg>`,wo=s=>String(s).padStart(2,"0"),jd=s=>{let t=new Date(s);return`${wo(t.getDate())}/${wo(t.getMonth()+1)}/${t.getFullYear()}, ${wo(t.getHours())}:${wo(t.getMinutes())}`},hn=s=>class extends s{_dadosMudou(t){!t&&!this._dados||(this._dados=t,this.requestUpdate())}_dadosNaoAbriu(){return!!(this._dados&&this._dados.nao_abriu)}_administra(){return!0}_dadosFaixa(){let t=this._dados||{},e=t.nao_abriu?"O que voc\xEA mudar agora n\xE3o fica guardado: os dados n\xE3o abriram.":t.falha==="cheio"?"O disco do Home Assistant est\xE1 cheio: o que voc\xEA mudar agora n\xE3o fica guardado. Apague backups antigos em Configura\xE7\xF5es \u203A Sistema \u203A Backups.":t.falha?"N\xE3o consegui guardar o que mudou. Tento de novo sozinho.":"";return e?d`<div class="offline" role="alert">${_o("triangle-alert")}<span>${e}</span></div>`:g}_dadosCard(t=!1){let e=this._dados||{},a=this._administra(),o=i=>this._secHead("triangle-alert","Os dados n\xE3o abriram",i);return e.nao_abriu?d`<div class="panel dados-aviso">
          ${o(`N\xE3o consegui abrir os dados guardados. Nada foi apagado. ${a?"Restaure um backup ou importe um arquivo.":"Quem administra o Home Assistant pode restaurar uma vers\xE3o."}${t?" At\xE9 l\xE1, o Exportar e o Criar backup ficam desligados, para n\xE3o guardar uma casa vazia.":""}`)}
          ${t||!a?g:d`<div class="btn-row sec-actions"><button class="btn outline sm" @click=${()=>this._openBackups()}>${_o("archive-restore")}Ver backups</button></div>`}
        </div>`:!e.voltou||t?g:d`<div class="panel dados-aviso">
        ${o(`O arquivo dos dados estragou. Voltei \xE0 vers\xE3o de ${jd(e.voltou)}. O que mudou depois dela se perdeu.`)}
        <div class="btn-row sec-actions ${a?"two":""}">
          <button class="btn outline sm" @click=${()=>this._dadosEntendi()}>${_o("check")}Entendi</button>
          ${a?d`<button class="btn outline sm" @click=${()=>this._openVersions()}>${_o("archive-restore")}Ver versões</button>`:g}
        </div>
      </div>`}_dadosEntendido(){return this.api.dadosEntendi()}async _dadosEntendi(){try{await this._dadosEntendido()}catch(t){this._showToast(t.message)}}},un=`
  .dados-aviso .mais-ic { background: var(--rv-late-soft); color: var(--rv-late); }
  .dados-aviso .sec-actions { display: grid; grid-template-columns: 1fr; gap: 8px; }
  .dados-aviso .sec-actions.two { grid-template-columns: 1fr 1fr; }
  .dados-aviso .sec-actions .btn { width: 100%; min-width: 0; min-height: 50px; padding: 0 10px; font-size: 15px; justify-content: center; }
  @media (min-width: 1000px) {
    .dados-aviso .sec-actions { grid-template-columns: 280px; justify-content: end; }
    .dados-aviso .sec-actions.two { grid-template-columns: 280px 280px; }
    .cfg-pares .dados-aviso { grid-column: 1 / -1; } /* na aba Dados, a largura toda: \xE9 sobre os cart\xF5es de baixo */
  }
`;var mn=s=>d`<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${gt(pt[s])}</svg>`,fn=(s,t=[])=>d`<div class="panel comeco"><div>
  <div class="mais-head"><span class="mais-ic" aria-hidden="true">${mn("flag")}</span><h2>Vamos começar</h2></div>
  <p class="panel-lead">${s}</p>
  ${t.length?d`<div class="comeco-acts">${t.map(([e,a,o,i="outline"])=>d`<button type="button" class="btn ${i}" @click=${o}>${mn(e)}${a}</button>`)}</div>`:g}
</div></div>`,gn=`
  .comeco .panel-lead { margin: 0 0 16px; }
  .comeco-acts { display: grid; grid-template-columns: minmax(0, 1fr); gap: 8px; padding-bottom: 16px; }
  .comeco-acts > .btn { width: 100%; min-width: 0; margin: 0; }
  @media (min-width: 1000px) {
    .comeco-acts { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .comeco-acts:not(.sc-linha) > :first-child:nth-last-child(odd) { grid-column: 1 / -1; }
  }
`;var Ld=":scope > .flabel, :scope > .flabel-row > .flabel";var $o=s=>(s||"").replace(/\s+/g," ").trim(),Bd="small, .pick-sub, .sub, .imp-sub, .badge, .count",yo=s=>$o([...s.childNodes].filter(t=>t.nodeType===3||t.nodeType===1&&!t.matches(Bd)).map(t=>t.textContent).join(" "));function Hd(s){let t=n=>n.closest(".field")===s&&!n.closest(".flabel, .flabel-row, [data-do-outro]"),e=[...s.querySelectorAll(".eq-sel .eq-tx > b")].filter(t).map(yo).filter(Boolean);if(e.length)return e.length===1?e[0]:s.getAttribute("data-varios")||"V\xE1rios equipamentos";let a=[...s.querySelectorAll("input[type='checkbox']")].filter(n=>t(n)&&n.checked).map(n=>n.getAttribute("aria-label")||yo(n.closest(".row, li, label")||n)),o=[...s.querySelectorAll(".on, .sel, [aria-pressed='true'], [aria-checked='true'], [aria-selected='true']")].filter(n=>t(n)&&n.matches("button, [role='radio'], [role='checkbox'], [role='option'], .pick, .pk, .chip, .swatch, .sw")).map(n=>n.getAttribute("data-valor")||yo(n)||n.getAttribute("title")||n.getAttribute("aria-label")||"").concat([...s.querySelectorAll(".time-chip")].filter(t).map(yo)).concat(a).filter(Boolean);if(o.length)return[...new Set(o)].join(", ");let i=[...s.querySelectorAll("textarea, input:not([type='checkbox']):not([type='radio']):not([type='file']):not([type='hidden']):not([type='range']), select")].filter(t).map(n=>n.tagName==="SELECT"?(n.selectedOptions[0]||{}).textContent:(n.value||"").split(`
`)[0]).map($o).filter(Boolean);return i.length?i.join(" "):[...s.querySelectorAll(".pickf .pf-v")].filter(t).map(n=>$o(n.textContent)).filter(n=>n&&!/^--/.test(n)).join(" at\xE9 ")||s.getAttribute("data-vazio")||""}var Vd=/^(notas?|observaç|lista|cor\b|fotos?|descriç|data|hora|dose|frequência|zona|duraç|pessoa|repetiç|categoria|opç)/i;function Ud(s){let t=$o(s);return/^categoria/i.test(t)?"Sem categoria":/^quem\b/i.test(t)?"Ningu\xE9m":Vd.test(t)?"Nenhuma":"Nenhum"}function Js(s){if(!(!s||!s.querySelectorAll))for(let t of s.querySelectorAll(".sheet .field.dobravel")){let e=t.querySelector(Ld);if(!e)continue;let a=e.querySelector(".fl-val")?"":Hd(t)||Ud(e.textContent),o=a.length>160?a.slice(0,159)+"\u2026":a;o?e.getAttribute("data-val")!==o&&e.setAttribute("data-val",o):e.hasAttribute("data-val")&&e.removeAttribute("data-val")}}var bn="./fonts/barlow-400.woff2";var vn="./fonts/barlow-500.woff2";var xn="./fonts/barlow-600.woff2";var _n="./fonts/barlow-condensed-500.woff2";var wn="./fonts/barlow-condensed-600.woff2";var yn="./fonts/barlow-condensed-700.woff2";var $n="./fonts/caveat-var.woff2";var kn='system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',An=`"MM Barlow", ${kn}`,Sn=`"MM Barlow Condensed", ${kn}`,Mn='"MM Caveat", "Segoe Print", "Bradley Hand", cursive';function Cn(){if(document.getElementById("memoria-fonts"))return;let s=(e,a,o)=>`@font-face{font-family:"${e}";src:url(${JSON.stringify(a)}) format("woff2");font-weight:${o};font-style:normal;font-display:swap}`,t=document.createElement("style");t.id="memoria-fonts",t.textContent=[s("MM Barlow",bn,400),s("MM Barlow",vn,500),s("MM Barlow",xn,"600 900"),s("MM Barlow Condensed",_n,500),s("MM Barlow Condensed",wn,600),s("MM Barlow Condensed",yn,"700 900"),s("MM Caveat",$n,"400 700")].join(`
`),document.head.appendChild(t)}var En=_e`
  :host {
    --rv-body: ${wt(An)};
    --rv-display: ${wt(Sn)};
    --mm-hand: ${wt(Mn)};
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
      --pe-baixo: 22px;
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
      top: auto;
      bottom: 24px;
    }
    /* embaixo da janela, sem cobrir os botões do pé dela */
    :host(:not([full])) .toast.has-sheet {
      bottom: 12px;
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
    --pe-baixo: calc(22px + env(safe-area-inset-bottom, 0px)); /* o respiro de baixo, que fica dentro do pé preso */
    padding: 10px 20px var(--pe-baixo);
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
    bottom: calc(-1 * var(--pe-baixo));
    z-index: 3;
    margin: 8px -20px calc(-1 * var(--pe-baixo));
    padding: 0 20px var(--pe-baixo);
    background: var(--rv-surface);
    /* o respiro em cima dos botões é uma sombra: o vão até o último campo continua o de sempre (18 px) */
    --pe-alto: -12px;
    box-shadow: 0 var(--pe-alto) 0 var(--rv-surface), 0 calc(var(--pe-alto) - 1px) 0 transparent;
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
        box-shadow: 0 var(--pe-alto) 0 var(--rv-surface), 0 calc(var(--pe-alto) - 1px) 0 var(--rv-line);
      }
      100% {
        box-shadow: 0 var(--pe-alto) 0 var(--rv-surface), 0 calc(var(--pe-alto) - 1px) 0 transparent;
      }
    }
  }
  /* 1.129.0: depois de uma nota, de uma dica ou da lista do Importar textos (1.129.1: e da Ordem dos cartões), os mesmos 18 px
     de depois de um campo */
  .sheet > :is(.sheet-note, .field-hint, .data-list, .now-cards) + .sheet-actions {
    margin-top: 18px;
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
  :is(.block-opts, .cat-opts, .so-campo) .opt-rows {
    margin: 4px 0 0 26px;
    padding: 0 12px;
    border: 1px solid var(--rv-line);
    border-radius: 14px;
  }
  :is(.block-opts, .cat-opts, .so-campo) .opt-rows .row {
    padding: 8px 0;
    border: 0;
  }
  :is(.block-opts, .cat-opts, .so-campo) .opt-rows .row + .row {
    border-top: 1px solid var(--rv-line);
  }
  :is(.block-opts, .cat-opts, .so-campo) .opt-rows .row .label {
    font-size: 14px;
    font-weight: 500;
    color: var(--rv-text-2);
  }
  :is(.block-opts, .cat-opts, .so-campo) .opt-rows .row .hint {
    white-space: normal;
  }
  /* 1.109.0 (o dono: «se o mandar de novo quando mudar é filho do gemini notebook, deve estar em sub opção com recuo.»):
     a opção que depende da de cima fica recuada embaixo dela, até o texto da de cima, sem a linha entre as duas */
  :is(.block-opts, .cat-opts, .so-campo) .opt-rows .row.sub-row {
    padding-left: 26px;
  }
  :is(.block-opts, .cat-opts, .so-campo) .opt-rows .row + .row.sub-row {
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
  ${wt(yr)}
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
  /* com uma janela aberta, embaixo ficam os botões dela: o aviso vai para o alto */
  .toast.has-sheet {
    top: calc(16px + env(safe-area-inset-top, 0px));
    bottom: auto;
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
`,qn=_e`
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
    --pe-baixo: calc(22px + env(safe-area-inset-bottom, 0px));
  }
  /* a janela é a página toda: o aviso, no alto, em qualquer largura */
  :host([janela]) .root .toast,
  :host([janela]) .root .toast.has-sheet {
    left: 50%;
    top: calc(16px + env(safe-area-inset-top, 0px));
    bottom: auto;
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
    flex: 0 1 46px; /* 1.132.0: com a Foto são seis: num celular estreito, cada um cede um pouco */
    min-width: 32px;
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
  /* 1.132.0: Tirar foto e Escolher foto, com o nome, dividem a linha */
  .wpop .btn {
    flex: 1 1 0;
    width: auto;
    height: 50px;
    display: inline-flex;
    padding: 0 8px;
    border: 1.5px solid var(--rv-line-strong);
    white-space: nowrap;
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
  rel-corpo + .now-order {
    margin-top: 18px; /* 1.129.3: a 18 px da marca do fim, como do último cartão nos Gráficos */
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
`;var Tn="https://github.com/diegozapella63",Zd=[["CronologIA","cronologia-ha","calendar-days","Agenda da fam\xEDlia, rem\xE9dios, rotinas e placar."],["ResolvIA","resolvia-ha","list-checks","Listas de tarefas com prazos, pontos e repeti\xE7\xE3o."],["GerencIA","gerencia-ha","wallet","Finan\xE7as da casa: caixa, cart\xF5es e investimentos."],["InventarIA","inventario-ha","package","Invent\xE1rio da casa: c\xF4modos, itens e valores."],["EconomIA","economia-ha","receipt","Lista de compras com o melhor pre\xE7o perto de casa."],["MemorIA","memoria-ha","book-open","Cadernos de anota\xE7\xE3o que abrem na hora certa."],["OdisseIA","odisseia","clapperboard","Filmes, s\xE9ries, jogos e livros da casa."],["CorrerIA","correria-ha","message-circle","Pergunte e pe\xE7a a qualquer app, na Conversa ou no WhatsApp."]],oe=s=>d`<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${gt(pt[s]||pt.info)}</svg>`,tp=s=>d`<span class="ab-wm">${s.slice(0,-2)}<span>${s.slice(-2)}</span></span>`,On=(s,t,e)=>d`<a class=${e} href=${s} target="_blank" rel="noopener">${t}</a>`,ep=s=>{let t=String(s).split("**");return t.length%2?t.map((e,a)=>a%2?d`<b>${e}</b>`:e):s},Dn=s=>d`<h3 class="nov-v">Versão ${s.versao}</h3>
  <ul class="nov-l">
    ${s.itens.map(t=>d`<li>${ep(t)}</li>`)}
  </ul>`,ap=s=>{let t=s.currentTarget.parentElement.classList.toggle("fechado");s.currentTarget.setAttribute("aria-expanded",String(!t))};function op(s){let[t,...e]=s||[];return t?d`<div class="panel about-nov">
    <div class="mais-head"><span class="mais-ic" aria-hidden="true">${oe("megaphone")}</span><h2>Novidades da versão</h2></div>
    ${Dn(t)}
    ${e.length?d`<div class="nov-antes fechado">
          <button type="button" class="agrupar-l" tabindex="-1" aria-expanded="false" @click=${ap}>${oe("archive-restore")}<span>Versões anteriores</span>${oe("chevron-down")}</button>
          <div class="nov-velhas">${e.map(Dn)}</div>
        </div>`:""}
  </div>`:""}function Fn({app:s,version:t,novidades:e}){return d`<div class="about">
    <div class="dobrar-linha"><button type="button" class="dobrar-tudo" data-cabecas=".panel > .mais-head" data-escopo=".about" data-min="1" hidden></button></div>
    <div class="about-hero">
      <span class="ab-mark" aria-hidden="true">${oe("zap")}</span>
      <h2 class="ab-name">Correr<span>IA</span> Code</h2>
      <p class="ab-what">desenvolvimento de softwares</p>
      <p class="ab-tag">Feito na correria, rodado pela IA.</p>
    </div>

    ${op(e)}

    <div class="panel about-why">
      <div class="mais-head"><span class="mais-ic" aria-hidden="true">${oe("hourglass")}</span><h2>Por que CorrerIA?</h2></div>
      <p>Porque eu sou um programador sem tempo: vivo na correria. Então eu uso a IA para rodar tudo isso aqui. Ela escreve, testa e publica; eu dou as ideias e reclamo dos botões tortos.</p>
    </div>

    <div class="panel">
      <div class="mais-head"><span class="mais-ic" aria-hidden="true">${oe("layers")}</span><h2>Os apps</h2></div>
      <ul class="about-apps" aria-label="Os apps">
        ${Zd.map(([a,o,i,r])=>d`<li>
            ${On(`${Tn}/${o}`,d`<span class="mais-ic" aria-hidden="true">${oe(i)}</span>
                <span class="mb"><b class="ab-app">${tp(a)}${a===s?d`<em class="ab-here">Este app · v${t}</em>`:""}</b><span>${r}</span></span>
                ${oe("external-link")}`,`ab-row${a===s?" here":""}`)}
          </li>`)}
      </ul>
    </div>

    ${On(Tn,d`${oe("external-link")}Meu GitHub`,"btn primary ab-github")}
  </div>`}var Rn=_e`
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
  .nov-v {
    margin: 0 0 8px;
    color: var(--rv-muted);
    font-size: 14px;
    font-weight: 500;
    line-height: 1.3;
  }
  .nov-l {
    display: grid;
    gap: 8px;
    margin: 0;
    padding: 0 0 0 20px;
    font-size: 15px;
    line-height: 1.55;
  }
  .nov-l li::marker {
    color: var(--rv-accent-ink);
  }
  .nov-antes {
    margin: 12px 0 10px;
  }
  .about-nov > .nov-l:last-child {
    margin-bottom: 20px;
  }
  .nov-antes > .agrupar-l {
    display: flex;
    align-items: center;
    gap: 8px;
    width: 100%;
    min-height: 40px;
    padding: 0 2px;
    border: 0;
    background: none;
    color: var(--rv-text);
    font: inherit;
    font-size: 15px;
    font-weight: 500;
    line-height: 1.2;
    text-align: left;
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
  }
  .nov-antes > .agrupar-l > .i {
    flex: none;
    width: 18px;
    height: 18px;
    color: var(--rv-accent-ink);
  }
  .nov-antes > .agrupar-l > .i:last-child {
    margin-left: auto;
    color: var(--rv-muted);
    transition: transform 0.2s;
  }
  .nov-antes.fechado > .agrupar-l > .i:last-child {
    transform: rotate(-90deg);
  }
  .nov-velhas {
    display: grid;
    padding-top: 8px;
  }
  .nov-velhas > .nov-l + .nov-v {
    margin-top: 18px;
  }
  .nov-velhas > .nov-l:last-child {
    margin-bottom: 10px;
  }
  .nov-antes.fechado > .nov-velhas {
    display: none;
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
`;var Ks="M8 0h20a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8L0 13V7z",sp="M9.7 10a2.7 2.7 0 1 0-5.4 0a2.7 2.7 0 1 0 5.4 0z";function Pn(s,t=new Date){let e=s.filter(o=>o.id!=="grafite"),a=Math.floor(Date.UTC(t.getFullYear(),t.getMonth(),t.getDate())/864e5);return e[(a%e.length+e.length)%e.length]}function zn({theme:s,onTheme:t,icon:e}){return d`<div class="seg themes" role="radiogroup" aria-label="Tema">
    ${[["auto","Sistema","smartphone"],["light","Claro","sun"],["dark","Escuro","moon"]].map(([a,o,i])=>d`<button type="button" class=${s===a?"on":""} role="radio" aria-checked=${s===a?"true":"false"} @click=${()=>t(a)}>${e(i)}<span>${o}</span></button>`)}
  </div>`}function ko({palette:s,value:t,onPick:e,rotulo:a="Cor do app"}){return d`<div class="tag-swatches" role="radiogroup" aria-label=${a}>
    ${s.map(o=>d`<button type="button" class="tsw ${t===o.id?"on":""}" role="radio" aria-checked=${t===o.id?"true":"false"} style="--a:${o.fill}" @click=${()=>e(o.id)}>
        <svg viewBox="-5 -5 40 30" aria-hidden="true"><path class="sw-ring" d=${Ks}></path><path class="sw-gap" d=${Ks}></path><path class="sw-fill" d=${Ks+sp}></path><path class="sw-check" d="m14.6 10.3 3.2 3.2 6.5-6.9"></path></svg>
        <span>${o.label}</span>
      </button>`)}
  </div>`}var In=`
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
`;var ip="(min-width: 1000px)";function Nn(s,t=""){if(!s.touches||s.touches.length!==1||window.matchMedia&&window.matchMedia(ip).matches)return null;let e=s.touches[0];if(e.clientX<24||e.clientX>window.innerWidth-24)return null;let a=`input, textarea, select, [contenteditable], .grip, [data-noswipe]${t?`, ${t}`:""}`;for(let o of s.composedPath()){if(o===s.currentTarget)break;if(!(o instanceof Element))continue;if(o.matches(a))return null;let i=getComputedStyle(o);if((i.overflowX==="auto"||i.overflowX==="scroll")&&o.scrollWidth>o.clientWidth+2)return null}return{x:e.clientX,y:e.clientY,at:Date.now()}}function jn(s,t){if(!t||!s.changedTouches||!s.changedTouches.length)return 0;let e=s.changedTouches[0],a=e.clientX-t.x,o=e.clientY-t.y;return Math.abs(a)<70||Math.abs(a)<Math.abs(o)*2||Date.now()-t.at>800?0:a<0?1:-1}async function Gs(s,t,e){for(let o=0;o<30&&s._view().name!==t;o++)await new Promise(i=>setTimeout(i,16));await s.updateComplete;let a=s.renderRoot.querySelector("main > .page, main > section");!a||!a.animate||window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches||a.animate([{opacity:0,transform:`translateX(${e>0?40:-40}px)`},{opacity:1,transform:"none"}],{duration:280,easing:"cubic-bezier(0.2, 0.8, 0.2, 1)"})}var yt={quick:!1,editing:null,menu:!1,fonte:""},Ao=()=>Object.assign(yt,{quick:!1,editing:null,menu:!1}),Hn=()=>!!(yt.quick||yt.editing||yt.menu),Ln=()=>typeof matchMedia=="function"&&matchMedia("(hover: none) and (pointer: coarse)").matches,ke=6;function Vn(s){let t=Array.from(s&&s.clipboardData&&s.clipboardData.files||[]).filter(e=>/^image\//.test(e.type)||e.type==="application/pdf");return t.length?(s.preventDefault(),yt.fonte||(yt.fonte="arquivo"),t):null}async function So(s,t=[]){let e=t.slice(),a=i=>new Promise((r,n)=>{let l=new FileReader;l.onload=()=>r(String(l.result).split(",")[1]||""),l.onerror=()=>n(l.error),l.readAsDataURL(i)}),o=[];for(let i of Array.from(s||[])){let r=i.type==="application/pdf"||/\.pdf$/i.test(i.name||"");if(!r&&i.type&&!/^image\//.test(i.type)){o.push("Escolha uma foto ou um PDF.");continue}if(e.length>=ke){o.push(`At\xE9 ${ke} arquivos por mensagem.`);break}if(r){if(i.size>15*1024*1024){o.push("Arquivo grande demais (at\xE9 15 MB).");continue}e.push({nome:i.name||"arquivo.pdf",pdf:!0,mime:"application/pdf",data:await a(i),url:""});continue}try{let n=await createImageBitmap(i,{imageOrientation:"from-image"}),l=Math.min(1,1600/Math.max(n.width,n.height)),c=document.createElement("canvas");c.width=Math.max(1,Math.round(n.width*l)),c.height=Math.max(1,Math.round(n.height*l));let p=c.getContext("2d");p.fillStyle="#fff",p.fillRect(0,0,c.width,c.height),p.drawImage(n,0,0,c.width,c.height),n.close&&n.close();let h=await new Promise(u=>c.toBlob(u,"image/jpeg",.86));e.push({nome:i.name||`Foto ${e.length+1}.jpg`,pdf:!1,mime:"image/jpeg",data:await a(h),url:URL.createObjectURL(h)})}catch{o.push("N\xE3o consegui abrir essa foto. Use JPG ou PNG.")}}return{files:e,error:o[0]||""}}function rp(s,t=[]){try{let e=JSON.parse(localStorage.getItem(`${s}-perguntas`)||"null");if(Array.isArray(e))return e.filter(a=>typeof a=="string"&&a.trim())}catch{}return t}function Bn(s,t){try{t==null?localStorage.removeItem(`${s}-perguntas`):localStorage.setItem(`${s}-perguntas`,JSON.stringify(t))}catch{}}function Un(s){try{let t=JSON.parse(localStorage.getItem(`${s}-perguntas-fechadas`)||"[]");return new Set(Array.isArray(t)?t:[])}catch{return new Set}}function np(s,t){let e=Un(s);e.has(t)?e.delete(t):e.add(t);try{localStorage.setItem(`${s}-perguntas-fechadas`,JSON.stringify([...e]))}catch{}}function Wn({lit:s,icon:t,app:e="",messages:a=[],draft:o="",busy:i=!1,error:r="",voice:n=null,examples:l=[],models:c=[],files:p=[],onDraft:h,onSend:u,onMic:f,onMicCancel:v,onAction:$,onAll:w,onClear:y,onClose:E,onAttach:I=null,onFileRemove:S=()=>{},onRedraw:F=()=>{}}){let{html:N,nothing:K}=s,P=()=>{let B=(o||"").trim();(B||p.length)&&!i&&u(B)},tt=e?rp(e,l):l,A=B=>(Object.assign(yt,B),F()),R=B=>{A({quick:!1}),u(B)},j=()=>{let B=yt.editing;if(B){let L=U=>{let G=(B.draft||"").trim(),ot=U&&U.closest(".chat-ed-new")&&U.closest(".chat-ed-new").querySelector("input");ot&&(ot.value=""),G&&A({editing:{list:[...B.list,G],draft:""}})},X=Un(e),at=(U,G,ot,ft="")=>N`<button type="button" class="chat-ed-h chat-ed-dobra ${ft}" data-dobra=${U} aria-expanded=${X.has(U)?"false":"true"} @click=${()=>(np(e,U),A({}))}>${t(G)}<span>${ot}</span><span class="chat-ed-seta">${t("chevron-down")}</span></button>`;return N`<div class="chat-ed">
        ${at("prontas","pencil",`Perguntas prontas (${B.list.length})`)}
        ${X.has("prontas")?K:N`${B.list.map((U,G)=>N`<div class="chat-ed-row">
            <textarea class="chat-ed-txt" rows=${Math.min(4,Math.max(1,Math.ceil(U.length/32)))} maxlength="120" data-size="off" enterkeyhint="done" aria-label=${`Mudar \u201C${U}\u201D`} .value=${U}
              @input=${ot=>B.list[G]=ot.target.value} @keydown=${ot=>{ot.key==="Enter"&&!ot.isComposing&&ot.keyCode!==229&&(ot.preventDefault(),ot.target.blur())}}></textarea>
            <button type="button" class="icon-btn" aria-label=${`Tirar \u201C${U}\u201D`} @click=${()=>A({editing:{...B,list:B.list.filter((ot,ft)=>ft!==G)}})}>${t("x")}</button></div>`)}
        <div class="chat-ed-new">
          <input type="text" maxlength="120" .value=${B.draft||""} placeholder="Nova pergunta" aria-label="Nova pergunta" enterkeyhint="done"
            @input=${U=>B.draft=U.target.value} @keydown=${U=>{U.key==="Enter"&&!U.isComposing&&U.keyCode!==229&&(U.preventDefault(),L(U.target))}} />
          <button type="button" class="btn nova sm" @click=${U=>L(U.currentTarget)}>${t("plus")}Adicionar</button>
        </div>`}
        ${(U=>U.length?N`${at("mais","sparkles",`Mais perguntas (${U.length})`,"chat-ed-mais")}
          ${X.has("mais")?K:U.map(G=>N`<button type="button" class="chat-ed-row chat-ed-modelo" aria-label=${`P\xF4r \u201C${G}\u201D`} @click=${()=>A({editing:{...B,list:[...B.list,G]}})}><span>${G}</span><span class="chat-ed-mais-ic">${t("plus")}</span></button>`)}`:K)(c.filter((U,G)=>c.indexOf(U)===G&&!B.list.includes(U)))}
        <div class="chat-ed-acts">
          <button type="button" class="btn outline sm" @click=${()=>(Bn(e,null),A({editing:{list:l.slice(),draft:""}}))}>${t("rotate-ccw")}Padrão</button>
          <button type="button" class="btn primary sm" @click=${()=>{let U=B.list.map(G=>String(G||"").trim()).filter(Boolean).concat((B.draft||"").trim()?[(B.draft||"").trim()]:[]);Bn(e,U.join(`
`)===l.join(`
`)?null:U),A({editing:null})}}>${t("check")}Pronto</button>
        </div>
      </div>`}return N`<div class="chat-ex">${tt.map(L=>N`<button type="button" class="pick" @click=${()=>R(L)}>${t("sparkles")}<span>${L}</span></button>`)}</div>
      ${e?N`<button type="button" class="text-btn chat-ed-open" @click=${()=>A({editing:{list:tt.slice(),draft:""}})}>${t("pencil")}Editar perguntas</button>`:K}`},J=(B,L,X,at)=>N`<div class="chat-act ${X.state||"todo"}">
    <span class="chat-act-ic">${t(X.state==="done"?"check":X.state==="failed"?"circle-alert":X.icon||"sparkles")}</span>
    <span class="chat-act-tx">${X.label}${X.note?N`<small>${X.note}</small>`:K}</span>
    ${X.state==="done"?N`<span class="chat-act-ok">Feito</span>`:X.state==="doing"?N`<span class="chat-act-ok">…</span>`:N`<button type="button" class="btn primary sm" @click=${()=>$(L,at)}>${t(X.state==="failed"?"rotate-ccw":"check")}${X.state==="failed"?"Tentar de novo":"Fazer"}</button>`}
  </div>`,O=(B,L)=>{let X=(B.actions||[]).filter(U=>U.state!=="done"&&U.state!=="doing").length,at=B.role==="user"&&Array.isArray(B.anexos)?B.anexos:[];return N`<div class="chat-msg ${B.role==="user"?"me":"ia"}">
      ${B.text||at.length?N`<div class="chat-bubble">${at.map(U=>N`<span class="chat-arq">${t("paperclip")}${U}</span>`)}${B.text||""}</div>`:K}
      ${(B.actions||[]).length?N`<div class="chat-acts">
            ${B.actions.map((U,G)=>J(B,L,U,G))}
            ${X>1?N`<button type="button" class="btn outline sm chat-all" @click=${()=>w(L)}>${t("check")}Fazer todas (${X})</button>`:K}
          </div>`:K}
    </div>`},k=n&&n.on,Y=!!I&&!k,nt=Y&&yt.menu,ct=B=>(A({menu:!1,fonte:B}),I(B)),ut=!!(n&&n.ready)&&(k||!(o||"").trim()&&!p.length),st=!!(n&&n.ready)&&!k&&p.length>0&&!(o||"").trim();return N`<div class="chat">
    <div class="chat-head">
      <h3 class="chat-title">${t("message-circle")}Conversa</h3>
      ${a.length?N`<button type="button" class="text-btn chat-nova" aria-label="Nova conversa" @click=${()=>y()}>${t("plus")}<span>Nova conversa</span></button>`:K}
      <button type="button" class="icon-btn" tabindex="-1" aria-label="Fechar" @click=${()=>E()}>${t("x")}</button>
    </div>
    <div class="chat-log">
      ${a.length?a.map(O):tt.length||e?N`<div class="chat-empty">${j()}</div>`:K}
      ${i?N`<div class="chat-msg ia"><div class="chat-bubble typing"><i></i><i></i><i></i></div></div>`:K}
      ${r?N`<div class="chat-error">${t("circle-alert")}<span>${r}</span></div>`:K}
    </div>
    ${a.length&&(yt.quick||yt.editing)?N`<div class="chat-quick">${j()}</div>`:K}
    ${nt?N`<div class="chat-menu" role="menu">
          <button type="button" class="chat-op" role="menuitem" @click=${()=>ct("camera")}>${t("camera")}Tirar foto</button>
          <button type="button" class="chat-op" role="menuitem" @click=${()=>ct("fotos")}>${t("images")}Escolher fotos</button>
          <button type="button" class="chat-op" role="menuitem" @click=${()=>ct("arquivo")}>${t("file-text")}Escolher arquivo</button>
        </div>`:K}
    ${p.length?N`<div class="chat-files">${p.map((B,L)=>N`<div class="chat-file">${B.pdf?N`<span class="chat-pdf">${t("file-text")}</span>`:N`<img src=${B.url} alt="" width="36" height="36" decoding="async" />`}<span class="chat-file-n">${B.nome}</span><button type="button" class="icon-btn" aria-label=${`Tirar ${B.nome}`} @click=${()=>S(L)}>${t("x")}</button></div>`)}${Y&&p.length<ke?N`<button type="button" class="chat-mais" @click=${()=>I(yt.fonte||"fotos")}>${t("plus")}<span>Adicionar mais</span></button>`:K}</div>`:K}
    <form class="chat-input" @submit=${B=>(B.preventDefault(),P())}>
      ${Y?N`<button type="button" class="icon-btn chat-clip ${nt?"on":""}" aria-label="Anexar" title="Anexar" aria-expanded=${nt?"true":"false"} ?disabled=${i} @click=${()=>A({menu:!yt.menu,quick:!1,editing:null})}>${t("paperclip")}<span class="cb-n">Anexar</span></button>`:K}
      ${k&&v?N`<button type="button" class="icon-btn chat-cancel" aria-label="Cancelar: não enviar o que falei" title="Cancelar" @click=${()=>v()}>${t("x")}<span class="cb-n">Cancelar</span></button>`:K}
      <textarea rows="1" data-size="off" .value=${o} placeholder=${k?"Ouvindo\u2026":"Pergunte o que quiser"} aria-label="Mensagem para a IA" ?disabled=${k}
        enterkeyhint=${Ln()?"enter":"send"}
        @input=${B=>h(B.target.value)}
        @keydown=${B=>{B.key==="Enter"&&!B.shiftKey&&!B.isComposing&&B.keyCode!==229&&!Ln()&&(B.preventDefault(),P())}}></textarea>
      ${a.length&&(tt.length||e)&&!k&&!p.length?N`<button type="button" class="icon-btn chat-qbtn ${yt.quick||yt.editing?"on":""}" aria-label="Perguntas prontas" aria-expanded=${yt.quick||yt.editing?"true":"false"} title="Perguntas prontas" @click=${()=>A({quick:!(yt.quick||yt.editing),editing:null,menu:!1})}>${t("sparkles")}<span class="cb-n">Perguntas prontas</span></button>`:K}
      ${st?N`<button type="button" class="icon-btn chat-mic chat-falar2" aria-label="Falar: junto com os arquivos" title="Falar" ?disabled=${i||n.starting} @click=${()=>f()}>${t("mic")}<span class="cb-n">Falar</span></button>`:K}
      ${ut?N`<button type="button" class="icon-btn chat-mic ${k?"on":""}" aria-label=${k?"Pronto: enviar o que falei":"Falar"} ?disabled=${i||n.starting} @click=${()=>f()}>${t(k?"check":"mic")}<span class="cb-n">${k?"Pronto":"Falar"}</span></button>`:N`<button type="submit" class="icon-btn chat-send" aria-label="Enviar" ?disabled=${i||k||!((o||"").trim()||p.length)}>${t("send")}<span class="cb-n">Enviar</span></button>`}
    </form>
  </div>`}var Yn=`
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
`;var Xn=["dom","seg","ter","qua","qui","sex","s\xE1b"],lp={mensagem:"Mensagens",fotos:"Fotos",sugestao:"Sugest\xF5es",conversa:"Conversa por chat",anexo:"Anexos",arquivo:"Arquivos pelo CorrerIA"},Jn={erro:"erro",cota:"recusado pelo limite",formato:"resposta fora do formato"},me=s=>String(s).padStart(2,"0"),Zs=s=>`${s.getFullYear()}-${me(s.getMonth()+1)}-${me(s.getDate())}`,Mo=s=>{let[t,e,a]=s.split("-").map(Number);return new Date(t,e-1,a)},cp=s=>d`<svg class="ic-s" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${gt(pt[s]||"")}</svg>`,tl=d`<svg class="ic-s" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>`,el=s=>String(Math.round(s*10)/10).replace(".",","),dp=s=>d`<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${gt(pt[s]||"")}</svg>`,pp=(s,t)=>d`<div class="uso-sub">${dp(s)}<span>${t}</span></div>`,Qs=(s,t)=>d`<div class="uso-tile din"><span class="k">${s}</span>${t>0&&t<.01?d`<span class="v">US$\u00a00</span><span class="s">menos de 1 centavo</span>`:d`<span class="v">US$\u00a0${(Math.round((t||0)*100)/100).toFixed(2).replace(".",",")}</span>`}</div>`,Kn=s=>s>=1e3?`${el(s/1e3)} mil`:String(Math.round(s||0)),Gn=s=>`${s} ${s===1?"pedido":"pedidos"}`,va={"correria.claude":"Claude pelo CorrerIA","correria.gemini":"Gemini pelo CorrerIA"},Eo=s=>va[s]||String(s||"").replace(/^[^.]*\./,"").split("_").map(t=>t==="ai"?"AI":t.charAt(0).toUpperCase()+t.slice(1)).join(" "),hp=(s,t={})=>va[s]||t[s]||Eo(s)||"padr\xE3o do Home Assistant",up=s=>`US$\xA0${(s>=.01?s.toFixed(2):s.toFixed(4)).replace(".",",")}`,mp=(s,t)=>{let e=new Date(s);if(!Number.isFinite(e.getTime()))return"";let a=`${me(e.getHours())}:${me(e.getMinutes())}`;return Zs(e)===Zs(t)?`hoje ${a}`:`${me(e.getDate())}/${me(e.getMonth()+1)} ${a}`},Co=(s,t)=>d`<a href=${s} target="_blank" rel="noopener">${t}</a>`,fp=[[/google|gemini/,()=>d`Gemini: veja o consumo e o limite no ${Co("https://aistudio.google.com/","Google AI Studio")}, em Dashboard › Usage. O saldo fica em Billing.`],[/openai|chatgpt|gpt/,()=>d`OpenAI: veja o consumo e o custo em ${Co("https://platform.openai.com/usage","platform.openai.com/usage")}.`],[/anthropic|claude/,()=>d`Claude: veja o consumo e o custo no ${Co("https://platform.claude.com/usage","Claude Console")}. O saldo fica em ${Co("https://platform.claude.com/settings/billing","Billing")}.`]],Qn=!1,Zn=null,gp="(min-width: 1000px)";function bp(s,t={}){let e=s.filter(o=>!va[o]).map(o=>`${o} ${t[o]||""}`).join(" ").toLowerCase(),a=fp.filter(([o])=>o.test(e)).map(([,o])=>d`<p class="uso-note">${o()}</p>`);return s.some(o=>va[o])&&a.push(d`<p class="uso-note">Claude e Gemini pelo CorrerIA: o consumo e o custo ficam no Uso da IA do CorrerIA; o limite de cada app, em Chaves para os apps.</p>`),a.length?d`<details class="uso-ult uso-onde" ?open=${Qn} @toggle=${o=>Qn=o.target.open}>
    <summary>${tl}${cp("info")}Onde ver o consumo e o saldo</summary>
    ${a}
  </details>`:g}function al({u:s,day:t,onDay:e,head:a,app:o,using:i="",names:r={},kinds:n={}}){let l=S=>n[S]||lp[S]||S;if(!s||!s.hoje)return d`<div class="panel uso-panel" id="uso-ia">${a}<p class="panel-lead">Carregando…</p></div>`;let c=new Date,p=Zs(c),h=S=>S.cota?d`<span class="s alert">${S.cota} ${S.cota>1?"recusados":"recusado"} pelo limite</span>`:S.erros?d`<span class="s alert">${S.erros} com erro</span>`:d`<span class="s">≈ ${Kn(S.tokens)} tokens</span>`,u=(S,F)=>d`<div class="uso-tile"><span class="k">${S}</span><span class="v">${F.chamadas||0}</span>${h(F)}</div>`,f=s.dias||[],v=Math.max(1,...f.map(S=>S.chamadas||0)),$=f.find(S=>S.dia===t)||f.find(S=>S.dia===p)||{dia:p,chamadas:0,erros:0,cota:0},w=S=>S.dia===p?"hoje":Xn[Mo(S.dia).getDay()],y=[].concat(i).filter(Boolean),E=y.length&&y.every(S=>va[S])?y:[...Object.keys(s.mes&&s.mes.ias||{}),...Object.keys(s.semana&&s.semana.ias||{}),...y].filter(Boolean),I=s.ultimas||[];return d`<div class="panel uso-panel" id="uso-ia">
    ${a}
    <div class="uso-cols"><div class="uso-hist">
    <div class="uso-tiles">${u("Hoje",s.hoje)}${u("7 dias",s.semana)}${u("Este m\xEAs",s.mes)}</div>
    <div class="uso-chart" role="group" aria-label="Pedidos à IA nos últimos 7 dias">
      ${f.map(S=>{let F=S.chamadas?Math.max(4,Math.round(S.chamadas/v*100)):0;return d`<button type="button" class="uso-bar ${S.dia===p?"today":""}" aria-pressed=${S.dia===$.dia?"true":"false"} aria-label="${w(S)}: ${Gn(S.chamadas)}" @click=${()=>e(S.dia)}><i style="height:${F}%"></i></button>`})}
    </div>
    <div class="uso-days" aria-hidden="true">${f.map(S=>d`<span>${w(S)}</span>`)}</div>
    ${$.dia===p?g:d`<p class="uso-cap" aria-live="polite">${Xn[Mo($.dia).getDay()]}, ${me(Mo($.dia).getDate())}/${me(Mo($.dia).getMonth()+1)}: <b>${Gn($.chamadas)}</b>${$.erros?`, ${$.erros} com erro`:""}${$.cota?`, ${$.cota} ${$.cota>1?"recusados":"recusado"} pelo limite`:""}.</p>`}
    ${s.mes&&s.mes.custo_usd>0?d`${pp("wallet","Custo pelo CorrerIA")}
          <div class="uso-tiles">${Qs("Hoje",s.hoje.custo_usd)}${Qs("7 dias",s.semana&&s.semana.custo_usd)}${Qs("Este m\xEAs",s.mes.custo_usd)}</div>`:g}
    ${bp(E,r)}
    </div><div class="uso-cons">
    <details class="uso-ult" ?open=${Zn??(typeof matchMedia=="function"&&matchMedia(gp).matches)} @toggle=${S=>Zn=S.target.open}>
      <summary>${tl}<svg class="ic-s" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>Últimos pedidos${I.length?` (${I.length})`:""}</summary>
      <ul>
        ${I.length?I.map(S=>d`<li><b>${l(S.tipo)}</b><span>${hp(S.ia,r)}</span>${Jn[S.resultado]?d`<span class="r-err">${Jn[S.resultado]}</span>`:g}
                <span class="t">${el(S.segundos)} s · ≈ ${Kn(S.tokens)} tokens${S.imagens?` \xB7 ${S.imagens} ${S.imagens>1?"imagens":"imagem"}`:""}${S.custo_usd>0?` \xB7 ${up(S.custo_usd)}`:""} · ${mp(S.quando,c)}</span></li>`):d`<li>Nenhum pedido.</li>`}
      </ul>
    </details>
    </div></div>
  </div>`}var ol=`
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
`;var sl={mensagem:"Ler mensagem colada",fotos:"Ler fotos e PDF",voz:"Passar a fala para texto",conversa:"Conversa por chat"};var je=class{constructor(t){this.onLevel=t,this.chunks=[],this.length=0,this.rate=16e3}async start(){let t=navigator.mediaDevices;if(!t||!t.getUserMedia)throw Object.assign(new Error("no_api"),{name:"NoApi"});this.stream=await t.getUserMedia({audio:{channelCount:1,echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}});let e=window.AudioContext||window.webkitAudioContext;try{this.ctx=new e({sampleRate:16e3})}catch{this.ctx=new e}this.ctx.state==="suspended"&&await this.ctx.resume().catch(()=>{}),this.rate=this.ctx.sampleRate,this.src=this.ctx.createMediaStreamSource(this.stream),this.node=this.ctx.createScriptProcessor(4096,1,1),this.node.onaudioprocess=a=>{let o=a.inputBuffer.getChannelData(0);this.chunks.push(new Float32Array(o)),this.length+=o.length;let i=0;for(let r=0;r<o.length;r+=4)i+=o[r]*o[r];this.onLevel&&this.onLevel(Math.min(1,Math.sqrt(i/(o.length/4))*5))},this.src.connect(this.node),this.node.connect(this.ctx.destination)}seconds(){return this.length/this.rate}stop(){this._close();let t=new Float32Array(this.length),e=0;for(let r of this.chunks)t.set(r,e),e+=r.length;this.chunks=[];let a=this.rate/16e3,o=Math.floor(t.length/a),i=new Int16Array(o);for(let r=0;r<o;r++){let n=Math.floor(r*a),l=Math.max(n+1,Math.min(t.length,Math.floor((r+1)*a))),c=0;for(let h=n;h<l;h++)c+=t[h];let p=Math.max(-1,Math.min(1,c/(l-n)));i[r]=p<0?p*32768:p*32767}return i}cancel(){this._close(),this.chunks=[],this.length=0}_close(){try{this.node&&(this.node.onaudioprocess=null),this.src&&this.src.disconnect(),this.node&&this.node.disconnect()}catch{}if(this.stream)for(let t of this.stream.getTracks())t.stop();this.ctx&&this.ctx.state!=="closed"&&this.ctx.close().catch(()=>{}),this.stream=null,this.node=null,this.src=null}};function qo(s){let t=s&&s.name||"";return t==="NotAllowedError"||t==="SecurityError"?"O microfone est\xE1 bloqueado para o Home Assistant. Libere no cadeado ao lado do endere\xE7o ou, no celular, nas permiss\xF5es do app.":t==="NotFoundError"||t==="OverconstrainedError"?"N\xE3o achei um microfone neste aparelho.":t==="NotReadableError"?"O microfone est\xE1 sendo usado por outro app. Feche o outro e tente de novo.":t==="NoApi"?window.isSecureContext===!1?"O microfone s\xF3 funciona com o Home Assistant num endere\xE7o seguro (https), como o do Home Assistant Cloud.":"Este navegador n\xE3o deixa usar o microfone aqui.":(console.warn("microfone:",s),"N\xE3o consegui abrir o microfone. Tente de novo.")}var il=(s,t="")=>d`<svg class="i ${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${gt(pt[s]||pt.notebook)}</svg>`,rl="memoria-conversa",nl=s=>String(s).padStart(2,"0"),vp=s=>{let t=new Date(s);return`${t.getFullYear()}-${nl(t.getMonth()+1)}-${nl(t.getDate())}`},ll=s=>class extends s{_chatState(){if(!this._chat){let t=[];try{t=JSON.parse(sessionStorage.getItem(rl)||"[]")}catch{}this._chat={messages:Array.isArray(t)?t:[],draft:"",busy:!1,error:"",rec:null,files:[]}}return this._chat}_setChat(t){if(this._chat={...this._chatState(),...t},"messages"in t)try{sessionStorage.setItem(rl,JSON.stringify(this._chat.messages.slice(-30)))}catch{}this.requestUpdate()}_renderChatBtn(){return!this._aiOn()||!this.api||!this.api.chat?g:d`<button class="mic-top chat-top" aria-label="Conversar com a IA" title="Conversar com a IA" @click=${()=>this._openChat()}>${il("message-circle")}<span class="top-lbl">Conversar</span></button>`}_openChat(){this._haptic("light"),Ao(),this._colar||(this._colar=t=>{let e=this._chatState();if(this._sheet!=="chat"||e.busy||e.rec)return;let a=Vn(t);a&&this._chatAddFiles(a)},document.addEventListener?.("paste",this._colar)),this._f3||(this._f3=t=>{t.key!=="F3"||t.shiftKey||t.ctrlKey||t.altKey||t.metaKey||t.repeat||t.defaultPrevented||this._sheet!=="chat"||(t.preventDefault(),t.stopPropagation(),this._closeSheet())},document.addEventListener?.("keydown",this._f3)),this._openSheet("chat",{}),this._chatScroll=!0,window.matchMedia&&window.matchMedia("(hover: hover) and (pointer: fine)").matches&&this._cursorNo(".chat-input textarea")}_renderChatSheet(){let t=this._chatState(),e=this._voice||{};return Wn({lit:{html:d,nothing:g},icon:il,app:"memoria",onRedraw:()=>this.requestUpdate(),messages:t.messages,draft:t.draft,busy:t.busy,error:t.error,voice:{ready:!!e.ready&&this._micOk(),on:t.rec==="on",starting:t.rec==="starting"},examples:this._chatExamples(),models:this._chatModels(),onDraft:a=>this._setChat({draft:a}),onSend:a=>this._chatSend(a),onMic:()=>this._chatMic(),onMicCancel:()=>this._chatMicCancel(),onAction:(a,o)=>this._chatDo(a,o),onAll:a=>this._chatDoAll(a),onClear:()=>this._setChat({messages:[],error:""}),onClose:()=>this._closeSheet(),files:t.files||[],onAttach:a=>this._chatAttach(a),onFileRemove:a=>this._setChat({files:(t.files||[]).filter((o,i)=>i!==a)})})}_chatAttach(t){if(t==="camera")return this._openCamera({chat:!0});let e=document.createElement("input");e.type="file",e.accept=t==="fotos"?"image/*":"image/*,application/pdf",e.multiple=!this._isHaAndroid(),e.style.display="none",e.addEventListener("change",()=>{let a=Array.from(e.files||[]);e.remove(),a.length&&this._chatAddFiles(a)}),document.body.appendChild(e),e.click()}async _chatAddFiles(t){let{files:e,error:a}=await So(t,this._chatState().files||[]);this._setChat({files:e,error:a}),this._chatScroll=!0}_chatAddShots(t){let e=this._chatState().files||[],a=[...e,...t.map((o,i)=>({nome:`Foto ${e.length+i+1}.jpg`,pdf:!1,mime:o.mime||"image/jpeg",data:o.data,url:o.url}))];this._setChat({files:a.slice(0,ke),error:a.length>ke?`At\xE9 ${ke} arquivos por mensagem.`:""}),this._sheet!=="chat"&&this._openChat()}_micOk(){return!!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia)}_chatPool(){return["O que abre agora?","O que eu anotei esta semana?","Quais blocos s\xE3o meus?","Qual foi a \xFAltima coisa que eu anotei?","O que abre amanh\xE3 de manh\xE3?","Procura um telefone nas minhas anota\xE7\xF5es","O que eu anotei ontem?","Quais folhas t\xEAm hor\xE1rio hoje?","Quais blocos abrem \xE0 noite?","Lista os blocos por categoria","Quantas folhas tem cada bloco?","Quais blocos est\xE3o arquivados?","Escreve um resumo da semana","O que ficou sem marcar nas minhas listas?","Transforma a \xFAltima folha numa lista de tarefas","Junta as listas das minhas anota\xE7\xF5es numa s\xF3","Quais assuntos aparecem mais nas minhas anota\xE7\xF5es?","O que eu anotei este m\xEAs?","Quais anota\xE7\xF5es viram tarefas?","Cria uma folha com as ideias desta conversa","O que abre no fim de semana?","Quais blocos s\xE3o da casa toda?","Resume cada bloco em uma frase","Quais s\xE3o as anota\xE7\xF5es mais antigas?","Quais blocos est\xE3o parados h\xE1 mais tempo?","Organiza as anota\xE7\xF5es desta semana"]}_chatExamples(){let t=this._chatOpenBlock(),e=t?[`Resuma o bloco ${t.name}`,"O que eu anotei de mais importante?"]:[];return[...new Set([...e,...this._chatPool()])].slice(0,6)}_chatModels(){let t=this._chatExamples();return this._chatPool().filter(e=>!t.includes(e)).slice(0,20)}_chatOpenBlock(){let t=this._view();return t.name==="block"?this._block(t.id):t.name==="now"&&this._pad?this._block(this._pad.block):null}_chatScreen(){let t=this._view(),e=()=>{if(!this._pad)return"";let a=this._pagesOf(this._pad.block),o=this._pad.page!=="new"?this._page(this._pad.page):null;return o?`, na folha ${a.indexOf(o)+1} de ${a.length}`:", numa folha nova"};if(t.name==="block"){let a=this._block(t.id);return a?`o bloco "${a.name}"${e()}`:"um bloco"}if(t.name==="now"){let a=this._pad&&this._block(this._pad.block);return a?`Agora, com o bloco "${a.name}" aberto${e()}`:"Agora (nenhum bloco)"}return t.name==="shelf"?"Blocos (a estante com todos os blocos e o Seu dia)":t.name==="search"?this._query?`Folhas, procurando "${this._query}"`:"Folhas (a busca nos blocos e nas folhas)":t.name==="more"?"Mais (o menu: Categorias, Relat\xF3rio, Configura\xE7\xF5es e Sobre)":t.name==="categorias"?"Mais \u203A Categorias (as categorias dos blocos)":t.name==="config"?"Mais \u203A Configura\xE7\xF5es (integra\xE7\xF5es, dados, apar\xEAncia e op\xE7\xF5es)":t.name==="sobre"?"Mais \u203A Sobre (CorrerIA Code, quem faz o app, os outros apps da fam\xEDlia e o GitHub)":"o MemorIA"}_chatContext(){let t=this._chatOpenBlock(),e=Xt(this._data),a=new Date(this._now),o=a.getHours()*60+a.getMinutes(),i=Zt.find(c=>c.id===Ee(o,e)),{cur:r}=this._slot(),n=r&&r.entries[0]?this._block(r.entries[0].block):null,l=this._allBlocks().slice();return l.sort((c,p)=>+(p===t)-+(c===t)||+!!c.archived-+!!p.archived),{tela:this._chatScreen(),eu:this._me?this._me():"",agora:`${i?i.label.toLowerCase():""}${n?`; o bloco do momento \xE9 "${n.name}"`:""}`,blocos:l.map(c=>{let p=this._pagesOf(c.id),h=this._catsOn()?this._cat(c.category):null;return{id:c.id,nome:c.name,categoria:h?h.name:"",dono:c.owner||"",abre:this._whenParts(c,!1).map(u=>u.icon==="clock"?`\xE0s ${u.label}`:`${u.label.toLowerCase()} (${u.time})`).join(", ").replace(/^(.)/,u=>u&&`abre ${u}`),aberto:c===t,arquivado:!!c.archived,total:p.length,folhas:p.slice(-(c===t?60:c.archived?10:30)).map(u=>({n:p.indexOf(u)+1,titulo:Pt(xt(u.text)),texto:xt(u.text,{domain:!0}),escrita:vp(u.created),horarios:(u.times||[]).join(", ")}))}})}}async _chatSend(t){let e=this._chatState();if(e.busy)return;let a=e.files||[],o=a.length?{role:"user",text:t,anexos:a.map(r=>r.nome)}:{role:"user",text:t},i=[...e.messages,o];this._setChat({messages:i,draft:"",busy:!0,error:"",files:[]}),this._chatScroll=!0;try{let r=await this.api.chat(i.map(l=>({role:l.role,text:l.text||(l.actions||[]).map(c=>c.label).join("; "),...l.anexos?{anexos:l.anexos}:{}})),this._chatContext(),a.map(l=>({data:l.data,mime:l.mime,nome:l.nome})));for(let l of a)l.url&&URL.revokeObjectURL(l.url);let n=(r.actions||[]).map(l=>({...l,label:this._chatLabel(l),icon:l.tipo==="acrescentar"?"list-plus":"notebook-pen",state:"todo"}));this._setChat({messages:[...this._chatState().messages,{role:"ia",text:r.reply||"",actions:n}],busy:!1})}catch(r){this._setChat({busy:!1,error:r.message||"A IA n\xE3o respondeu. Tente de novo.",...a.length?{files:a,messages:this._chatState().messages.filter(n=>n!==o)}:{}})}this._chatScroll=!0}_chatLabel(t){let e=At(Pt(xt(t.texto))||"",50);return t.tipo==="acrescentar"?`Acrescentar "${e}" na folha ${t.folha} de ${At(t.nome,24)}`:`Criar folha "${e}" em ${At(t.nome,24)}`}_setAction(t,e,a){let o=this._chatState().messages.map((i,r)=>r===t?{...i,actions:i.actions.map((n,l)=>l===e?{...n,...a}:n)}:i);this._setChat({messages:o})}async _chatDo(t,e){let a=((this._chatState().messages[t]||{}).actions||[])[e];if(!a||a.state==="done"||a.state==="doing")return;this._setAction(t,e,{state:"doing",note:""});let o=this._block(a.bloco),i=!1,r="";if(!o)r="Esse bloco n\xE3o existe mais.";else if(a.tipo==="criar"){let n=Date.now(),l={id:Ut(),block:o.id,text:a.texto,times:[],created:n,updated:n};this._putPage(l),this._queueSave(l.id,0),i=!0}else{let n=this._pagesOf(o.id)[a.folha-1];!n||Ht(Pt(xt(n.text)))!==Ht(a.titulo)?r="Essa folha mudou. Pe\xE7a de novo.":(this._putPage({...n,text:ds(n.text,a.texto)}),this._queueSave(n.id,0),i=!0)}this._setAction(t,e,{state:i?"done":"failed",note:i?"":r||"N\xE3o deu certo."}),i&&this._haptic("success")}async _chatDoAll(t){let e=(this._chatState().messages[t]||{}).actions||[];for(let a=0;a<e.length;a++)e[a].state!=="done"&&await this._chatDo(t,a)}async _chatMic(){let t=this._chatState();if(t.rec==="on"){let a=this._chatRec;if(this._chatRec=null,clearTimeout(this._chatRecTimer),!a)return this._setChat({rec:null});let o=a.stop();if(this._setChat({rec:null}),o.length<16e3*.4)return this._setChat({error:"N\xE3o ouvi nada. Toque no microfone e fale."});this._setChat({busy:!0,error:""});try{let i=await this.api.voiceText(o);this._setChat({busy:!1}),i&&i.text&&this._chatSend(i.text)}catch(i){this._setChat({busy:!1,error:i.message||"N\xE3o consegui transcrever."})}return}if(t.rec)return;let e=new je(()=>{});this._chatRec=e,this._setChat({rec:"starting",error:""});try{await e.start()}catch(a){return e.cancel(),this._chatRec=null,this._setChat({rec:null,error:qo(a)})}if(this._chatRec!==e)return e.cancel();this._setChat({rec:"on"}),this._chatRecTimer=setTimeout(()=>this._chatState().rec==="on"&&this._chatMic(),120*1e3)}_chatMicCancel(){clearTimeout(this._chatRecTimer),this._chatRec&&this._chatRec.cancel(),this._chatRec=null,this._setChat({rec:null,error:""})}_chatStop(){clearTimeout(this._chatRecTimer),this._chatRec&&this._chatRec.cancel(),this._chatRec=null,this._chat&&this._chat.rec&&(this._chat={...this._chat,rec:null})}_chatAfterRender(){if(!this._chatScroll||this._sheet!=="chat")return;this._chatScroll=!1;let t=this.renderRoot.querySelector(".chat-log");t&&(t.scrollTop=t.scrollHeight)}};var cl=()=>d`<svg class="app-ic" viewBox="0 0 32 32" aria-hidden="true">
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
</svg>`;var xp=/[̀-ͯ]/g,dl=s=>s.normalize("NFD").replace(xp,"").toLowerCase()||s.toLowerCase(),To=s=>[...String(s||"")].map(dl).join("");function _p(s,{room:t=null,query:e=""}={}){let a=To(e).split(/\s+/).filter(Boolean),o=l=>To(`${l.nome} ${l.zona||""} ${l.roomName||""}`),i=l=>a.every(c=>o(l).includes(c)),r=l=>{if(!a.length)return 0;let c=To(l.nome);return c.startsWith(a[0])?0:c.includes(a[0])?1:2},n=s.filter(i).sort((l,c)=>r(l)-r(c)||l.nome.localeCompare(c.nome,"pt-BR"));return t?{inRoom:n.filter(l=>l.roomId===t),others:a.length?n.filter(l=>l.roomId!==t):[]}:{inRoom:[],others:a.length?n:[]}}function wp(s,t,e){let a=To(e).split(/\s+/).filter(Boolean)[0];if(!a)return t;let o=[...t],i=o.map(dl),r=-1,n=-1;for(let l=0;l<o.length&&r<0;l++){let c="";for(let p=l;p<o.length;p++){if(c+=i[p],c===a){r=l,n=p+1;break}if(!a.startsWith(c))break}}return r<0?t:s`${o.slice(0,r).join("")}<mark>${o.slice(r,n).join("")}</mark>${o.slice(n).join("")}`}function pl({lit:s,icon:t,items:e,room:a=null,roomName:o="",value:i=null,query:r="",more:n=!1,onQuery:l,onPick:c,onMore:p,onRemove:h,onAdd:u,adding:f=!1,autofocus:v=!1,bens:$=!1}){let{html:w,nothing:y}=s,E=(F,N)=>w`<div class="eq-sel">
      <span class="eq-ic">${t("package")}</span>
      <span class="eq-tx"><b>${F.nome}</b><small>${[F.zona,F.roomName].filter(Boolean).join(" \xB7 ")||"Sem c\xF4modo"}</small></span>
      <button type="button" class="icon-btn mini" aria-label="Tirar ${F.nome}" @click=${N}>${t("x")}</button>
    </div>`;if(Array.isArray(i)){let F=i.map(P=>e.find(tt=>tt.id===P)).filter(Boolean),N=F.map(P=>E(P,()=>h(P.id)));if(F.length&&!f)return w`<div class="eq-pick">${N}<button type="button" class="eq-more eq-add" @click=${()=>u()}>${t("plus")}${$?"Outro bem":"Outro equipamento"}</button></div>`;let K=e.filter(P=>!i.includes(P.id));return w`<div class="eq-pick">${N}${S(K,F.length>0||v)}</div>`}let I=i?e.find(F=>F.id===i):null;if(I)return E(I,()=>c(null));return S(e,v);function S(F,N){let{inRoom:K,others:P}=_p(F,{room:a,query:r}),tt=n||!p?1/0:10,A=(k,Y)=>w`<button type="button" class="eq-row" data-resultado @click=${()=>c(k.id)}>
    <span class="eq-ic">${t("package")}</span>
    <span class="eq-tx"><b>${wp(w,k.nome,r)}</b>${[k.zona,Y?k.roomName:""].filter(Boolean).length?w`<small>${[k.zona,Y?k.roomName:""].filter(Boolean).join(" \xB7 ")}</small>`:y}</span>
  </button>`,R=K.slice(0,tt),j=P.slice(0,Math.max(0,tt-R.length)),J=K.length+P.length-R.length-j.length,O=y;return!r&&!a?O=w`<p class="eq-hint">Escolha o cômodo ou busque entre ${F.length} ${F.length===1?"equipamento":"equipamentos"}.</p>`:!r&&a&&!K.length?O=w`<p class="eq-hint">${$?"Nenhum bem no InventarIA.":`Nenhum equipamento em ${o}. Busque nos outros c\xF4modos.`}</p>`:r&&!K.length&&!P.length&&(O=w`<p class="eq-hint">Nada com esse nome. Tente outra palavra.</p>`),w`<div class="eq-pick">
    <label class="eq-search">${t("search")}<input type="search" .value=${r} placeholder="Procurar" aria-label=${a?`Procurar em ${o}`:"Procurar equipamento"} ?autofocus=${N} @input=${k=>l(k.target.value)} /></label>
    <div class="eq-res" data-resultados>
    ${R.length?w`<div class="eq-list">${R.map(k=>A(k,!1))}</div>`:y}
    ${j.length?w`${a?w`<div class="eq-head">Em outros cômodos</div>`:y}<div class="eq-list">${j.map(k=>A(k,!0))}</div>`:y}
    </div>
    ${J>0?w`<button type="button" class="eq-more eq-ver" @click=${()=>p()}>${t("chevron-down")}Ver mais (${J})</button>`:y}
    ${O}
  </div>`}}var hl=`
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
`;function ul({rooms:s=[],items:t=[],sel:e=[],eqs:a=[],where:o=""}={}){let i=(s.find(c=>c.tipo==="bens")||{}).id||null,r=c=>(t.find(p=>p.id===c)||{}).roomId,n=i?o||(e.includes(i)||a.some(c=>r(c)===i)?"bens":e.length||a.length?"casa":"nenhum"):"casa",l=n==="bens";return{bensId:i,now:n,bens:l,rooms:n==="casa"?s.filter(c=>c.id!==i):[],items:n==="nenhum"?[]:i?t.filter(c=>c.roomId===i===l):t}}function ml(s,{bensId:t=null,items:e=[],eqs:a=[]}={}){let o=s==="nenhum"?[]:a.filter(i=>(e.find(r=>r.id===i)||{}).roomId===t==(s==="bens"));return{where:s,equips:o,eqQ:"",eqAdding:!1,rooms:s==="bens"&&t?[t]:[]}}function fl(s=""){let t=new URLSearchParams(s);if(t.get("janela")!=="1")return null;let e=String(t.get("equipamento")||""),a=String(t.get("nome")||"").replace(/\s+/g," ").trim().slice(0,80);return{tipo:String(t.get("novo")||"").slice(0,40),.../^[\w.-]{1,80}$/.test(e)?{equipamento:e,...a?{nome:a}:{}}:{}}}function gl(s=window){let t=s.history,e=[null],a=0,o=r=>r==null?null:structuredClone(r),i=()=>setTimeout(()=>{let r=s.PopStateEvent||s.Event;s.dispatchEvent(new r("popstate",{state:e[a]}))},0);return Object.defineProperty(t,"state",{configurable:!0,get:()=>e[a]}),t.pushState=r=>{e.splice(a+1),e.push(o(r)),a=e.length-1},t.replaceState=r=>{e[a]=o(r)},t.go=(r=0)=>{let n=Math.max(0,Math.min(e.length-1,a+(Number(r)||0)));n!==a&&(a=n,i())},t.back=()=>t.go(-1),t.forward=()=>t.go(1),{tamanho:()=>e.length,onde:()=>a}}function Oo(s,t=window){if(!t.parent||t.parent===t)return!1;try{return t.parent.postMessage(s,t.location.origin),!0}catch{return!1}}function bl(s,t=window){let e=a=>{t.parent===t||a.source!==t.parent||a.origin!==t.location.origin||a.data&&typeof a.data=="object"&&a.data.novo==="fechar"&&s()};return t.addEventListener("message",e),()=>t.removeEventListener("message",e)}var Ae=(s,t)=>Object.assign(new Error(s),{code:t});function oi(s){return s.ok||[401,403].includes(s.status)?Ae("A sess\xE3o do Home Assistant expirou. Recarregue a p\xE1gina.","sessao"):s.status===413?Ae("O arquivo \xE9 grande demais. Escolha um menor.","too_big"):Ae("O MemorIA n\xE3o respondeu. Espere um pouco e tente de novo.","app_fora")}async function Le(s,t){let e;try{e=await fetch(new URL(s,location.href),{method:"POST",...t})}catch{throw Ae(so,"disconnected")}let a=await e.json().catch(()=>null);if(e.ok&&a)return a;throw a&&a.error?Ae(a.error,a.code):oi(e)}var yp=3e3,$p=5e3,vl=1e3,ai=class{constructor(t,e,a,o){this.url=t,this.onStatus=e,this.onHa=a,this.onDados=o,this.haUp=!0,this.nextId=1,this.pending=new Map,this.subs=new Set,this.byId=new Map,this.queue=[],this.open=!1,this.everOpened=!1,this.backoff=1e3,this.reconnectHandlers=[],this._connect()}_connect(){this._volta=null;let t=new WebSocket(this.url);this.ws=t,t.onopen=()=>{this.open=!0,this.backoff=1e3;let e=this.everOpened;this.everOpened=!0;for(let a of this.subs)this._startSub(a);for(let a of this.queue.splice(0))t.send(a.text),clearTimeout((this.pending.get(a.id)||{}).t);if(this.haUp||(this._haT=setTimeout(()=>this._ha(!0),1e3)),this.onDados&&this.onDados(null),this.onStatus&&this.onStatus(!0),e)for(let a of this.reconnectHandlers)a()},t.onmessage=e=>{let a;try{a=JSON.parse(e.data)}catch{return}if(a.type==="result"){let o=this.pending.get(a.id);if(!o)return;if(this.pending.delete(a.id),a.success)o.resolve(a.result);else{let i=new Error(a.error&&a.error.message||"Falhou");i.code=a.error&&a.error.code,a.error&&a.error.page&&(i.page=a.error.page),o.reject(i)}}else if(a.type==="event"){let o=this.byId.get(a.id);o&&o.cb(a.event)}else a.type==="ha"?this._ha(a.up!==!1):a.type==="dados"&&this.onDados&&this.onDados({voltou:a.voltou,nao_abriu:a.nao_abriu,falha:a.falha})},t.onclose=()=>{let e=this.open;this.open=!1,clearTimeout(this._haT),this.byId.clear(),this.queue=this.queue.filter(a=>!this.pending.has(a.id));for(let[,a]of this.pending)clearTimeout(a.t),a.reject(Ae(so,"disconnected"));this.pending.clear(),e&&this.onStatus&&this.onStatus(!1),this._espera(this.backoff),this.backoff=Math.min(this.backoff*2,15e3)}}_espera(t){clearTimeout(this._volta),this._voltaMs=t,this._volta=setTimeout(()=>this._connect(),t)}onReconnect(t){this.reconnectHandlers.push(t)}_ha(t){if(clearTimeout(this._haT),t===this.haUp)return;let e=()=>{this.haUp=t,this.onHa&&this.onHa(t)};t?e():this._haT=setTimeout(e,yp)}_send(t){let e=JSON.stringify(t);this.open?this.ws.send(e):(this.queue.push({id:t.id,type:t.type,text:e}),this._volta&&this._voltaMs>vl&&this._espera(vl))}sendMessagePromise(t){let e=this.nextId++;return new Promise((a,o)=>{let i={resolve:a,reject:o,t:null};this.pending.set(e,i),this._send({...t,id:e}),!this.open&&this.everOpened&&(i.t=setTimeout(()=>this._desiste(e),$p))})}_desiste(t,e="disconnected"){let a=this.pending.get(t);clearTimeout(a.t),this.pending.delete(t),this.queue=this.queue.filter(o=>o.id!==t),a.reject(Ae(so,e))}larga(t){for(let e of this.queue)t.includes(e.type)&&this._desiste(e.id,"largado")}subscribeMessage(t,e){let a={cb:t,msg:e,id:null,first:null};this.subs.add(a);let o=new Promise((i,r)=>{a.first={resolve:i,reject:r}});return this.open&&this._startSub(a),o.then(()=>async()=>{this.subs.delete(a),a.id!=null&&(this.byId.delete(a.id),this.open&&this.sendMessagePromise({type:"unsubscribe_events",subscription:a.id}).catch(()=>{}))})}_startSub(t){let e=this.nextId++;t.id=e,this.byId.set(e,t),this.pending.set(e,{resolve:()=>{t.first&&t.first.resolve(),t.first=null},reject:a=>{a.code!=="disconnected"&&(this.byId.delete(e),this.subs.delete(t),t.first&&t.first.reject(a),t.first=null)}}),this.ws.send(JSON.stringify({...t.msg,id:e}))}};function Fo(){for(let s of[window.parent,window.top])try{if(!s||s===window)continue;let t=s.document.querySelector("home-assistant");if(t&&t.hass)return t.hass}catch{}return null}function wl(){let s=Fo();return!(s&&s.user&&s.user.is_admin===!1)}var xl=window.matchMedia?window.matchMedia("(prefers-color-scheme: dark)"):null;function yl(){let s=Fo();if(s&&s.themes&&typeof s.themes.darkMode=="boolean")return s.themes.darkMode;let t=document.documentElement.getAttribute("data-theme");return t==="dark"||t==="light"?t==="dark":!!(xl&&xl.matches)}function _l(){for(let s of[window.parent,window.top])try{if(s&&s!==window&&s.document.querySelector("home-assistant"))return s}catch{}return window.parent}function $l(){return{topbar:!(window.parent!==window),haptic(t){try{let e=_l();e!==window&&e.dispatchEvent(new e.CustomEvent("haptic",{detail:t}))}catch{}},openInHA(t){try{let e=_l();if(e!==window&&e.document){e.history.pushState(null,"",t),e.dispatchEvent(new e.CustomEvent("location-changed",{detail:{replace:!1}}));return}}catch{}window.open(t,"_top")}}}var Do=class{constructor(){let t=new URL("ws",location.href);t.protocol=location.protocol==="https:"?"wss:":"ws:",this.statusHandlers=[],this.haHandlers=[],this.dadosHandlers=[],this.conn=new ai(t.href,e=>this.statusHandlers.forEach(a=>a(e)),e=>this.haHandlers.forEach(a=>a(e)),e=>this.dadosHandlers.forEach(a=>a(e)))}onStatus(t){this.statusHandlers.push(t)}onHa(t){this.haHandlers.push(t)}onDados(t){this.dadosHandlers.push(t)}dadosEntendi(){return this.call("memoria/dados/entendi")}onReconnect(t){this.conn.onReconnect(t)}call(t,e={}){return this.conn.sendMessagePromise({type:t,...e})}largaSalvar(){this.conn.larga(["memoria/block/save","memoria/category/save"])}memoriaIa(t,e={}){return this.call(`memoria/memoria_ia/${t}`,e)}bootstrap(){return this.call("memoria/bootstrap")}novidades(){return this.call("memoria/novidades")}subscribe(t){return this.conn.subscribeMessage(t,{type:"memoria/subscribe"})}savePage(t){return this.call("memoria/page/save",{page:t})}checkLine(t,e,a,o){return this.call("memoria/page/check",{page_id:t,n:e,text:a,done:o})}deletePage(t){return this.call("memoria/page/delete",{page_id:t})}saveBlock(t){return this.call("memoria/block/save",{block:t})}markLine(t,e,a,o){return this.call("memoria/marks/save",{page_id:t,at:e,line:a,marked:o})}deleteBlock(t){return this.call("memoria/block/delete",{block_id:t})}restoreBlock(t){return this.call("memoria/block/restore",{block_id:t})}apagados(){return this.call("memoria/apagados/list")}voltaApagado(t){return this.call("memoria/apagados/voltar",{item_id:t})}versoesDaFolha(t){return this.call("memoria/page/versoes",{page_id:t})}voltarFolha(t,e){return this.call("memoria/page/voltar",{page_id:t,em:e})}rooms(t=!1){return this.call(t?"memoria/rooms/refresh":"memoria/rooms/get")}people(){return this.call("memoria/people")}saveCategory(t){return this.call("memoria/category/save",{category:t})}deleteCategory(t){return this.call("memoria/category/delete",{category_id:t})}aiStatus(){return this.call("memoria/ai/status")}historico(){return this.call("memoria/historico")}notebook(){return this.call("memoria/notebook")}notebookMandar(t){return this.call("memoria/notebook/mandar",{block_id:t})}cardapioDia(t,e,a){return this.call("memoria/cardapio/dia",{block_id:t,dia:e,escolha:a})}comprasSaber(t){return this.call("memoria/compras/saber",{nomes:t})}comprasPor(t){return this.call("memoria/compras/por",{nomes:t})}comprasTirar(t){return this.call("memoria/compras/tirar",{nomes:t})}usage(){return this.call("memoria/usage")}voiceStatus(t=!1){return this.call("memoria/voice/status",t?{fresh:!0}:{})}voiceText(t){return Le("api/voice",{headers:{"content-type":"application/octet-stream"},body:t.buffer.slice(t.byteOffset,t.byteOffset+t.byteLength)})}chat(t,e,a=[]){return a.length?Le("api/chat",{headers:{"content-type":"application/json"},body:JSON.stringify({messages:t,context:e,files:a})}):this.call("memoria/ai/chat",{messages:t,context:e})}reportUrl(t){return new URL(`relatorio?${t}`,location.href).href}saveSettings(t){return this.call("memoria/settings/save",t)}exportUrl(t){return new URL(`api/export/${t}`,location.href).href}importFile(t){return Le("api/import",{headers:{"content-type":"application/octet-stream","x-file-name":encodeURIComponent(t.name||"")},body:t})}importTexts(t){return Le("api/import",{headers:{"content-type":"application/json","x-file-name":"textos.json"},body:JSON.stringify({textos:t})})}versions(){return this.call("memoria/versions/list")}restoreVersion(t){return this.call("memoria/versions/restore",{name:t})}backups(){return this.call("memoria/backups/list")}createBackup(){return this.call("memoria/backups/create")}restoreBackup(t){return this.call("memoria/backups/restore",{name:t})}eraseAll(){return this.call("memoria/data/erase")}mandaFoto(t){return Le("api/foto",{headers:{"content-type":"image/jpeg"},body:t})}fotoUrl(t){return`foto/${t}`}extract(t){return Le("api/extract",{headers:{"content-type":"application/json"},body:JSON.stringify(t)})}};var kp=["vermelho","coral","laranja","ouro","verde","menta","turquesa","azul","indigo","lilas","rosa","grafite"];var kl=s=>String(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim().replace(/\s+/g," ");function Ap(s,t){let e=kl(t);if(!e||!Array.isArray(s))return null;let a=n=>kl(n&&(n.nome!=null?n.nome:n.name)||""),o=s.find(n=>a(n)===e);if(o)return o;let i=e.split(" ")[0],r=s.filter(n=>a(n).split(" ")[0]===i);return r.length===1?r[0]:null}function si(s,t){let e=Ap(s,t);return e&&kp.includes(e.cor)?e.cor:""}var Al=/^## Folha \d+ · (\d{2})\/(\d{2})\/(\d{4}) (\d{2}):(\d{2})(?: · às (.+))?$/,Sp=/^(\d{2})\/(\d{2})\/(\d{4})/,Mp={manh\u00E3:"manha",tarde:"tarde",noite:"noite"},El=60;function ql(s){let t=new Uint8Array(s),e=(o,i=!1)=>new TextDecoder(o,{fatal:i}).decode(t),a;if(t[0]===255&&t[1]===254)a=e("utf-16le");else if(t[0]===254&&t[1]===255)a=e("utf-16be");else try{a=e("utf-8",!0)}catch{a=e("windows-1252")}return a.includes("\0")?null:a}var Tl=s=>[...new Set(String(s||"").split(",").map(t=>Bt(t.trim())).filter(Boolean))].sort(),Ol=(s,t,e,a=0,o=0)=>new Date(+e,+t-1,+s,+a,+o).getTime()||0;function Sl(s){let t={categoria:"",dono:"",arquivado:0,periodos:[],horarios:[]};for(let e of s){let[,a,o]=/^(Categoria: |De quem é: |Arquivado em |Abre sozinho: )(.+)$/.exec(e)||[];if(a==="Categoria: ")t.categoria=o.trim();else if(a==="De quem \xE9: ")t.dono=o.trim();else if(a==="Arquivado em ")t.arquivado=Ol(...(Sp.exec(o)||[]).slice(1));else if(a){let i=o.split(",").map(r=>r.trim());t.periodos=i.map(r=>Mp[r.replace(/ \(.*$/,"")]).filter(Boolean),t.horarios=Tl(o)}}return t}function Ml(s,t){let e=[{de:null,linhas:[]}],a=!1;for(let o of s){/^\s*(```|~~~)/.test(o)&&(a=!a);let i=a?null:t(o);i?e.push({de:i,linhas:[]}):e.at(-1).linhas.push(o)}return e}var Cl=s=>s.join(`
`).replace(/^(?:[ \t]*\n)+/,"").trimEnd();function Cp(s,t){let e=String(t||"").replace(/\r\n?/g,`
`).replace(/!\[Foto\]\(\.\.\/fotos\/([a-z0-9]{7}[hvq])\.jpg\)/g,"[Foto $1]").split(`
`),a=e.findIndex(c=>c.trim()),o=a<0?null:/^#\s+(.+?)(?:\s+#+)?\s*$/.exec(e[a]),i=o?e.slice(a+1):e,r,n=Sl([]);if(o&&i.some(c=>Al.test(c))){let[c,...p]=Ml(i,h=>Al.exec(h));n=Sl(c.linhas),r=p.map(({de:h,linhas:u},f)=>{let v=Cl(u);return{texto:f<p.length-1?v.replace(/(?:^|\n)---$/,"").trimEnd():v,criada:Ol(...h.slice(1,6)),horarios:Tl(h[6])}})}else r=Ml(i,c=>/^##\s+(.+?)(?:\s+#+)?\s*$/.exec(c)).map(({de:c,linhas:p})=>{let h=Cl(p).replace(/^([ \t]*)[-*+][ \t]+\[([ xX])\][ \t]?/gm,(u,f,v)=>`${f}${v===" "?de:Xa} `);return{texto:[c?c[1]:"",h].filter(Boolean).join(`
`),criada:0,horarios:[]}});if(r=r.filter(c=>c.texto.trim()||c.horarios.length).flatMap(c=>Fe(c.texto).map((p,h)=>({...c,texto:p.texto,horarios:h?[]:c.horarios}))),!r.length)return null;let l=String(s||"").replace(/^.*[\\/]/,"").replace(/\.[^.]*$/,"");return{nome:xt(o&&o[1].trim()||l).replace(/\s+/g," ").trim().slice(0,El)||"Sem nome",...n,folhas:r}}function Dl(s,t){let e=new Set(t.blocks.map(o=>Jt(o.name))),a=[];for(let o of s){let i=o&&Cp(o.nome,o.texto);if(!i)continue;let r=i.nome;for(let n=2;e.has(Jt(i.nome));n++)i.nome=`${r.slice(0,El-1-String(n).length)} ${n}`;e.add(Jt(i.nome)),a.push(i)}return a}var Fl="memoria.theme",Ep=600,Rl=200,Pl=4,qp={pautado:"Pautado",quadriculado:"Quadriculado",pontilhado:"Pontilhado",liso:"Liso"},Tp=Array.from({length:14},()=>d`<i></i>`),xa=["categorias","graficos","relatorio","config","sobre"],Op=["/graficos","/relatorio"],Be="memoria.blocos.categoria",zl="memoria.blocos.vista",_a="memoria.blocos.pessoa",Il="memoria.blocos.agrupar",Dp="memoria.blocos.agrupar-fechado",Fp="memoria.blocos.ver-fechado",Ro="memoria.blocos.grupos-fechados",ii="memoria.relatorio",Rp="memoria.relatorio.filtros",Pp="memoria.blocos.filtros",ri="memoria.emojis",zp=["\u2705","\u274C","\u2B50","\u2764\uFE0F","\u{1F44D}","\u{1F64F}","\u{1F60A}","\u{1F602}","\u{1F389}","\u{1F4A1}","\u{1F4CC}","\u26A0\uFE0F","\u2757","\u2753","\u{1F449}","\u{1F4C5}","\u23F0","\u{1F6D2}","\u{1F48A}","\u{1F34E}","\u2615","\u{1F3E0}","\u{1F697}","\u{1F4B0}"];function Ip(){let s=0;try{let t=window,e=t.visualViewport;for(e&&(s=t.innerHeight-(e.offsetTop+e.height));t.frameElement&&t.parent&&t.parent!==t;){let a=t.frameElement.getBoundingClientRect(),o=t.parent,i=o.visualViewport;s=Math.max(s,a.bottom-(i?i.offsetTop+i.height:o.innerHeight)),t=o}}catch{}return s>1?Math.round(s):0}var m=(s,t="")=>d`<svg class="i ${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${gt(pt[s]||pt.notebook)}</svg>`;window.__selectSheet&&(window.__selectSheet.icon=s=>s.matches(".time-select")?`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${pt.clock}</svg>`:null);var Np=new Set(["new","block","category","bulk","pagemenu","compras","cardapio","cardapiodia"]),Wl="Crie um bloco de anota\xE7\xF5es e escolha quando ele abre sozinho: de manh\xE3, \xE0 tarde, \xE0 noite ou num hor\xE1rio exato.",Nl=d`<p>${Wl}</p>`,jl={Agora:"clock-3",Blocos:"library",Folhas:"file-text",Mais:"ellipsis",Categorias:"tag",Gr\u00E1ficos:"chart-column",Configura\u00E7\u00F5es:"settings-2",Sobre:"info",Relat\u00F3rio:"clipboard-list"},jp=(s="")=>/^Novo|^Nova/.test(s)?"plus":/^Folha/.test(s)?"notebook-text":/^Alterar/.test(s)?"pencil":/^Ajustes/.test(s)?"sliders-horizontal":{"Adicionar link":"link",Categoria:"tag","Colar mensagem":"clipboard-paste",Falar:"mic","Lendo\u2026":"scan-text","Organizando\u2026":"sparkles","Transcrevendo\u2026":"mic","Revisar folha":"list-checks","Vers\xF5es anteriores":"archive-restore",Backups:"archive"}[s]||"notebook",Lp=(s="")=>/^Apagar/.test(s)?"trash":/^Restaurar/.test(s)?"archive-restore":/^Importar/.test(s)?"upload":"circle-alert",Ll="memoria-fechadas",Yl="memoria-lado-curto",Bp=()=>{try{return localStorage.getItem(Yl)==="1"}catch{return!1}},Hp=s=>{try{localStorage.setItem(Yl,s?"1":"0")}catch{}},Bl="memoria-campos",Hl=s=>{let t=s&&s.querySelector(":scope > .flabel");return t&&s.dataset&&s.dataset.chave?s.dataset.chave:t?t.textContent.trim().replace(/\s*\(.*\)$/,""):""},Vl=s=>{if(!s)return"";let t=s.querySelector(":scope > .mais-head h2");return s.id||s.dataset&&s.dataset.card||(t?t.textContent.trim():"")},Ul=s=>{let t=String(s||"").replace(/\D/g,"").slice(0,4);return t.length>2?`${t.slice(0,t.length-2)}:${t.slice(-2)}`:t},wa=s=>String(s).padStart(2,"0"),ya=s=>Zt.find(t=>t.id===s),Vp=1100,Up=1200,Wp=1e3,Yp=()=>!!(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches),ni=class extends dn(nn(sn(Gr(Br(hn(Ir(Rr(Or(ll(ce)))))))))){static properties={_ladoCurto:{state:!0},janela:{attribute:!1},_busca:{state:!0},_sair:{state:!0},api:{attribute:!1},env:{attribute:!1},_data:{state:!0},_ready:{state:!0},_bootError:{state:!0},_online:{state:!0},_haFora:{state:!0},_path:{state:!0},_sel:{state:!0},_sheet:{state:!0},_form:{state:!0},_falta:{state:!0},_toast:{state:!0},_query:{state:!0},_sideQ:{state:!0},_theme:{state:!0},_cam:{state:!0},_foto:{state:!0},_pad:{state:!0},_wide:{state:!0},_spreadWide:{state:!0},_sideWide:{state:!0},_full:{state:!0},_turn:{state:!0},_peek:{state:!0},_choice:{state:!0},_now:{state:!0},_dark:{state:!0},_editing:{state:!0},_correria:{state:!0},_compras:{state:!0},_notebook:{state:!0}};static styles=[En,qn,Rn,Er,wt(In),wt(Yn),wt(ol),wt(Tr),wt(Fr),wt(rn),wt(ln),wt(pn),wt(zr),wt(un),wt(gn),wt(hl)];constructor(){super(),this._busca={},this.api=null,this.env=null,this._data=null,this._correria={ultimo:null},this._ready=!1,this._bootError=null,this._online=!0,this._haFora=!1,this._path=history.state&&history.state.rvPath||"",this._sheet=null,this._form=null,this._toast=null,this._query="",this._theme=lt.get(Fl,"auto"),this._cam=null,this._pad=null,this._turn=null,this._peek=null,this._choice=null,this._now=Date.now(),this._dark=!1,this._editing=null,this._user={name:""},this._people=[],this._pessoas=[],this._archOpen=!1,this._ai={ready:!1,images:!1,entities:[]},this._aiAt=0,this._voice=null,this._backups=null,this._version="",this._slotKey=null,this._lastTyped=0,this._cache={data:null,pages:new Map,schedule:[]},this._onPopState=this._onPopState.bind(this),this._onVisible=this._onVisible.bind(this),this._onResize=()=>(this._fitTitles(),this._fitCapas(),this._fitPad(),this._measureSplit()),this._onLetras=()=>{for(let t of this.renderRoot.querySelectorAll("[data-fit]"))delete t.dataset.fit;this._fitTitles(),this._fitCapas()},this._onCursor=()=>{let t=this.renderRoot&&this.renderRoot.activeElement;t&&t.matches("textarea.ink.live")&&this._codigos(t)},this._mql=window.matchMedia?window.matchMedia("(prefers-color-scheme: dark)"):null,this._wideMq=window.matchMedia?window.matchMedia(`(min-width: ${Vp}px)`):null,this._wide=!!(this._wideMq&&this._wideMq.matches),this._spreadMq=window.matchMedia?window.matchMedia(`(min-width: ${Up}px)`):null,this._sideMq=window.matchMedia?window.matchMedia(`(min-width: ${Wp}px)`):null,this._onWide=()=>{this._wide=!!(this._wideMq&&this._wideMq.matches),this._spreadWide=!!(this._spreadMq&&this._spreadMq.matches),this._sideWide=!!(this._sideMq&&this._sideMq.matches)},this._onWide(),this._onFullKey=t=>{if(!this._full||this._sheet||t.altKey||t.ctrlKey||t.metaKey)return;if(t.key==="Escape")return this._setFull(!1);if(t.key!=="ArrowRight"&&t.key!=="ArrowLeft"||!this._fullOn())return;let e=t.composedPath()[0];e&&/^(INPUT|SELECT)$/.test(e.tagName||"")||(t.preventDefault(),this._flip(t.key==="ArrowRight"?1:-1))},this._onBarra=t=>{if(t.key!=="/"||t.ctrlKey||t.metaKey||t.altKey||t.defaultPrevented||this._sheet||this._fullOn())return;let e=t.composedPath&&t.composedPath()[0]||t.target;e&&e.closest&&e.closest("input, textarea, select, [contenteditable]")||(t.preventDefault(),!this._focaBusca()&&(this._querBusca=!0,this._goTab("/buscar")))},this._onFsChange=()=>{let t=this._fsDoc;t&&t.fullscreenElement?this._fsOn=!0:this._fsOn&&(this._fsOn=!1,this._full=!1,this._fullAgora())},this._onScheme=()=>this._syncDark()}connectedCallback(){super.connectedCallback(),this._ladoCurto=Bp(),this.toggleAttribute("lado-curto",this._ladoCurto),Cn(),window.addEventListener("popstate",this._onPopState),document.addEventListener("visibilitychange",this._onVisible),document.addEventListener("selectionchange",this._onCursor),window.addEventListener("resize",this._onResize),document.fonts&&document.fonts.addEventListener&&document.fonts.addEventListener("loadingdone",this._onLetras),this._mql&&this._mql.addEventListener&&this._mql.addEventListener("change",this._onScheme),this._wideMq&&this._wideMq.addEventListener&&this._wideMq.addEventListener("change",this._onWide),this._spreadMq&&this._spreadMq.addEventListener&&this._spreadMq.addEventListener("change",this._onWide),this._sideMq&&this._sideMq.addEventListener&&this._sideMq.addEventListener("change",this._onWide),window.addEventListener("keydown",this._onFullKey),window.addEventListener("keydown",this._onBarra),this._tickTimer=setInterval(()=>this._tick(),2e4),this._themeTimer=setInterval(()=>this._theme==="auto"&&this._syncDark(),1500),window.MutationObserver&&(this._hostTheme=new MutationObserver(()=>this._syncDark()),this._hostTheme.observe(document.documentElement,{attributes:!0,attributeFilter:["data-theme"]})),this._syncDark(),this.api&&!this._started&&this._start()}disconnectedCallback(){super.disconnectedCallback(),this._stopTeclas&&this._stopTeclas(),window.removeEventListener("popstate",this._onPopState),document.removeEventListener("visibilitychange",this._onVisible),document.removeEventListener("selectionchange",this._onCursor),window.removeEventListener("resize",this._onResize),document.fonts&&document.fonts.removeEventListener&&document.fonts.removeEventListener("loadingdone",this._onLetras),this._mql&&this._mql.removeEventListener&&this._mql.removeEventListener("change",this._onScheme),this._wideMq&&this._wideMq.removeEventListener&&this._wideMq.removeEventListener("change",this._onWide),this._spreadMq&&this._spreadMq.removeEventListener&&this._spreadMq.removeEventListener("change",this._onWide),this._sideMq&&this._sideMq.removeEventListener&&this._sideMq.removeEventListener("change",this._onWide),window.removeEventListener("keydown",this._onFullKey),window.removeEventListener("keydown",this._onBarra),this._fsDoc&&this._fsDoc.removeEventListener("fullscreenchange",this._onFsChange),clearInterval(this._tickTimer),clearInterval(this._themeTimer),clearInterval(this._kbTimer),this._hostTheme&&this._hostTheme.disconnect(),this._toastTira&&this._toastTira(),clearTimeout(this._turnTimer),clearTimeout(this._peopleRetry),this._stopStream(),this._stopVoice(),this._chatStop();for(let t of[...this._saving.keys()])this._flushSave(t)}willUpdate(t){t.has("api")&&this.api&&!this._started&&this.isConnected&&this._start(),this._data&&this._cache.data!==this._data&&this._reindex(),["block","category"].includes(t.get("_sheet"))&&!this._parentSheet&&this.api.largaSalvar&&this.api.largaSalvar()}_markTabs(){let t=this.renderRoot&&this.renderRoot.querySelector(".tabs-wrap > .more-tabs");if(t&&(t.parentElement.classList.toggle("tem-esq",t.scrollLeft>2),t.parentElement.classList.toggle("tem-dir",t.scrollLeft+t.clientWidth<t.scrollWidth-2),window.ResizeObserver&&(!this._tabsRo||this._tabsRo.t!==t))){this._tabsRo&&this._tabsRo.ro.disconnect();let e=new ResizeObserver(()=>this._markTabs());e.observe(t),t.querySelectorAll("button").forEach(a=>e.observe(a)),this._tabsRo={t,ro:e}}}_closedCards(){if(!this._fechadas)try{this._fechadas=new Set(JSON.parse(localStorage.getItem(Ll)||"[]"))}catch{this._fechadas=new Set}return this._fechadas}_applyFolds(){let t=this.renderRoot;if(!t||!t.querySelectorAll)return;let e=this._closedCards();for(let a of t.querySelectorAll(".panel > .mais-head")){let o=a.parentElement,i=Vl(o);if(!i)continue;let r=e.has(i)!==o.hasAttribute("data-inicio-fechado")&&!o.classList.contains("buscando");o.classList.add("dobra"),o.classList.toggle("fechada",r),a.setAttribute("role","button"),a.setAttribute("tabindex","-1"),a.setAttribute("aria-expanded",r?"false":"true")}}_closedFields(){if(!this._camposFechados)try{this._camposFechados=new Set(JSON.parse(localStorage.getItem(Bl)||"[]"))}catch{this._camposFechados=new Set}return this._camposFechados}_applyFieldFolds(){let t=this.renderRoot;if(!t||!t.querySelectorAll)return;let e=this._closedFields();for(let a of t.querySelectorAll(".sheet .field")){let o=a.querySelector(":scope > .flabel");if(!o||!a.querySelector(":scope > .chip-row, :scope > .tag-swatches, :scope > .papers, :scope > .time-list, :scope > .opt-rows, :scope > .eq-pick, :scope > .eq-sel, :scope > .seg.where"))continue;let i=Hl(a);if(!i)continue;let r=e.has(i);a.classList.add("dobravel"),a.classList.toggle("shut",r),o.setAttribute("role","button"),o.setAttribute("tabindex","-1"),o.setAttribute("aria-expanded",r?"false":"true")}Js(t)}_toggleField(t){let e=Hl(t.parentElement);if(!e)return;let a=this._closedFields();a.has(e)?a.delete(e):a.add(e);try{localStorage.setItem(Bl,JSON.stringify([...a]))}catch{}this._haptic("light"),this._applyFieldFolds()}_toggleFold(t){let e=Vl(t.parentElement);if(!e)return;let a=this._closedCards();a.has(e)?a.delete(e):a.add(e);try{localStorage.setItem(Ll,JSON.stringify([...a]))}catch{}this._haptic("light"),window.semPular.segurar(t),this._applyFolds(),window.semPular.acertar()}firstUpdated(){this._stopTeclas&&this._stopTeclas(),this._stopTeclas=window.tecladoComputador({raiz:()=>this.renderRoot,realce:!1,janelas:".sheet, .sair-caixa, .foto-tela",adicionar:".add-top, .tab.fab"}),window.dobrarTudo.observar(this.renderRoot,{janelas:[{janela:".sheet",cabeca:".sheet-head",cabecas:".field > .flabel[aria-expanded]"}]}),this.renderRoot.addEventListener("dobrartudo-todas",a=>{this._cfgTodas=!!a.detail.liga,this.requestUpdate(),a.detail.espera=this.updateComplete}),window.semCorte&&window.semCorte.observar(this.renderRoot,{botoes:".seg > button, .btn, .pick, .chip"}),window.abaNova.ligar(this.renderRoot),this.janela?(this.toggleAttribute("janela",!0),bl(()=>this._janelaFechar())):this._olharHaPath();let t=a=>{let o=a.target.closest&&a.target.closest(".panel.dobra > .mais-head");return o&&!a.target.closest("button, a, input, select, textarea, label")?o:null},e=a=>a.target.closest&&a.target.closest(".sheet .field.dobravel > .flabel")||null;this.renderRoot.addEventListener("click",a=>{let o=t(a);if(o)return this._toggleFold(o);let i=e(a);i&&(a.preventDefault(),this._toggleField(i))}),this.renderRoot.addEventListener("keydown",a=>{if(!Vt(a)&&a.key!==" ")return;let o=t(a)||e(a);o&&(a.preventDefault(),o.classList.contains("flabel")?this._toggleField(o):this._toggleFold(o))})}updated(t){this.toggleAttribute("dark",this._dark);let e=this._janelaEst;e&&e.aberta&&!e.fim&&!e.trocando&&!this._sheet&&!this._cam&&this._janelaFim({novo:"fechou",tipo:e.tipo}),this._repLoad(),this._histLoad(),this._novidadesLoad(),this._buscaConfig(),this._querBusca&&this._view().name==="search"&&(this._querBusca=!this._focaBusca()),this._cfgPares(),this._realcarDepois(this._pad&&this._pad.page===this._achada?this._query:""),this._folhasVigia(),this._overSync(),this.toggleAttribute("full",this._fullOn());for(let a of this.renderRoot.querySelectorAll("textarea.ink.live"))this._syncMirror(a),this._codigos(a);if(this._fitPad(),this._measureSplit(),this._markTabs(),this._applyFolds(),this._applyFieldFolds(),requestAnimationFrame(()=>Js(this.renderRoot)),this._chatAfterRender(),t.has("_dark")&&(document.documentElement.style.colorScheme=this._dark?"dark":"light",document.body.style.background=this._dark?"var(--ha-bg-dark, #111111)":"var(--ha-bg-light, #fafafa)"),this._turn&&t.has("_turn")){let a=this.renderRoot.querySelector(".turn .face.front .ink");a&&(a.scrollTop=this._turn.snap.scroll||0)}if(this._fitTitles(),this._fitCapas(),this._scrollChip){this._scrollChip=!1;let a=this.renderRoot.querySelector(".tchip.on, .tchip.peek");a&&a.scrollIntoView&&a.scrollIntoView({inline:"center",block:"nearest",behavior:"instant"})}}_fitTitles(){for(let t of this.renderRoot.querySelectorAll(".fit-title")){let e=`${t.textContent}|${t.clientWidth}`;if(t.dataset.fit===e)continue;t.style.fontSize="";let a=parseFloat(getComputedStyle(t).fontSize)||34;for(;t.scrollWidth>t.clientWidth+1&&a>12;)a-=2,t.style.fontSize=`${a}px`;t.dataset.fit=e}}_fitCapas(){let t=i=>i.scrollWidth>i.clientWidth,e=i=>i.closest(".cover").scrollHeight>i.closest(".cover").clientHeight,a=[...this.renderRoot.querySelectorAll(".cover .sticker b")].map(i=>[i,i.clientWidth,`${i.textContent}|${i.clientWidth}`]).filter(([i,r,n])=>r&&i.dataset.fit!==n).map(([i,,r])=>(i.dataset.fit=r,i.removeAttribute("style"),i)),o=25;for(let i of[22,20,18,16,14]){a=a.filter(r=>t(r)||(i>=20?r.clientHeight>o*3.7:e(r)));for(let r of a)r.style.fontSize=`${i}px`;o=i}for(let i of a.filter(t))i.style.cssText="font-size: 20px; overflow-wrap: anywhere"}_onVisible(){if(document.visibilityState==="visible")this._syncDark(),this._tick();else for(let[t,e]of this._saving)e.timer&&this._flushSave(t)}_syncDark(){let t;this._theme==="dark"?t=!0:this._theme==="light"?t=!1:t=yl(),t!==this._dark&&(this._dark=t)}_setTheme(t){this._theme=t,lt.set(Fl,t),this._syncDark()}async _start(){this._started=!0,this.api.onStatus(t=>{this._online=t,t||this._semServidor()}),this.api.onHa&&this.api.onHa(t=>this._onHa(t)),this.api.onDados&&this.api.onDados(t=>this._dadosMudou(t)),this.api.onReconnect(()=>this._boot(!0)),await this._boot(!1),this.api.subscribe(t=>this._onEvent(t)).catch(()=>{})}_onHa(t){this._haFora=!t,!(!t||!this._ready)&&(this._voltou(),this._loadPeople(),this._aiOn()&&(this._refreshAi(),this._loadVoice(!0)))}_voltou(){this._repErro&&this._repDeNovo(),this._histFalhou&&(this._histAqui=!1,this.requestUpdate())}_semConexao(){return this._online?this._haFora?"Sem conex\xE3o com o Home Assistant. Reconectando\u2026":"":"Sem conex\xE3o. O que voc\xEA escrever fica guardado neste aparelho."}async _boot(t){try{let e=await this.api.bootstrap();if(this._version=e.version||"",this._atalho=e.atalho||null,this._user=e.user||{name:""},this._people=Array.isArray(e.people)?e.people:[],this._pessoas=Array.isArray(e.pessoas)?e.pessoas:[],!this._people.length&&!this._peopleRetry&&(this._peopleRetry=setTimeout(()=>this._loadPeople(),5e3)),this._ai=e.ai||{ready:!1,images:!1,entities:[]},this._aiAt=Date.now(),this._correria=e.correria||{ultimo:null},this._rooms=e.rooms||null,this._notebook=e.notebook||null,this._compras=e.compras===!0,this._recebe(e.data),this._escritas={dia:$e(new Date),ids:Array.isArray(e.escritas)?e.escritas:[]},this._ready=!0,this._bootError=null,!this._guardadasForam&&!this.janela&&(this._guardadasForam=!0,this._mandaGuardadas()),this._aiOn()&&!this._voiceAsked&&(this._voiceAsked=!0,this._loadVoice()),(!this._pad||!this._block(this._pad.block))&&this._enterView(),this.janela)this._janelaAbrir();else if(this._novoDepois){let a=this._novoDepois;this._novoDepois=null,this._abrirNovo(a)}if(t){for(let[a,o]of this._saving)o.dirty&&this._flushSave(a);this._voltou()}this._tick()}catch(e){this._ready||(this._bootError=e.code==="disconnected"?["wifi-off","Sem conex\xE3o com o Home Assistant. Reconectando\u2026"]:["circle-alert","N\xE3o consegui abrir o MemorIA. Tentando de novo\u2026"]),(!t||e.code!=="disconnected")&&setTimeout(()=>this._boot(t),3e3)}}_reindex(){let t=new Map;for(let a of this._data.pages)t.has(a.block)||t.set(a.block,[]),t.get(a.block).push(a);for(let a of t.values())a.sort(ha);let e=this._agoraPerson();this._cache={data:this._data,person:e,pages:t,schedule:Na(this._data,{person:e})}}_allBlocks(){return(this._data&&this._data.blocks||[]).toSorted((t,e)=>t.order-e.order||t.created-e.created)}_blocks(){return this._allBlocks().filter(t=>!t.archived)}_me(){return this._user&&this._user.person||""}_mine(t){return as(t,this._agoraPerson())}_agoraPerson(){return this._ownersOn()&&!(this._full&&this._wide)?this._me():""}_catsOn(){return this._app("cats_off",!1)!==!0}_ownersOn(){return this._app("owners_off",!1)!==!0}_roomsOn(){return this._app("rooms_on",!1)===!0}_equipsOn(){return this._app("equips_on",!1)===!0}_invRooms(){return this._rooms&&this._rooms.comodos||[]}_comodoCor(t){let e=this._invRooms().find(o=>o.id===t),a=e&&bt(e.cor);return a?zt(a,this._dark):""}_pessoaCor(t){let e=bt(si(this._pessoas||[],t));return e?zt(e,this._dark):""}_invItems(){let t=this._rooms;if(this._itemsMemo&&this._itemsMemo.src===t)return this._itemsMemo.list;let e=this._invRooms(),a=i=>{let r=e.findIndex(n=>n.id===i);return r<0?e.length:r},o=(t&&t.itens||[]).map(i=>({...i,roomId:i.comodo,roomName:(e.find(r=>r.id===i.comodo)||{}).nome||""})).sort((i,r)=>a(i.roomId)-a(r.roomId)||i.nome.localeCompare(r.nome,"pt-BR"));return this._itemsMemo={src:t,list:o},o}_roomsOfBlock(t){if(t.rooms&&t.rooms.length)return t.rooms;let e=this._invItems();return[...new Set((t.equips||[]).map(a=>(e.find(o=>o.id===a)||{}).roomId).filter(Boolean))]}_equipNames(t){if(!this._equipsOn()||!(t.equips&&t.equips.length))return[];let e=this._invItems();return t.equips.map(a=>(e.find(o=>o.id===a)||{}).nome).filter(Boolean)}_owner(t){return this._ownersOn()&&t&&t.owner||""}_deQuem(t){return t&&t.so?"s\xF3 eu vejo":this._owner(t)?`de ${this._owner(t)}`:""}_block(t){return this._data&&this._data.blocks.find(e=>e.id===t)}_cats(){return(this._data&&this._data.categories||[]).toSorted((t,e)=>t.order-e.order||t.name.localeCompare(e.name,"pt-BR"))}_cat(t){return t?this._cats().find(e=>e.id===t):null}_page(t){return this._data&&this._data.pages.find(e=>e.id===t)}_pagesOf(t){return this._data&&this._cache.data!==this._data&&this._reindex(),this._cache.pages.get(t)||[]}_schedule(){return this._data&&(this._cache.data!==this._data||this._cache.person!==this._agoraPerson())&&this._reindex(),this._cache.schedule}_app(t,e){let a=this._data&&this._data.app?this._data.app[t]:void 0;return a===void 0?e:a}_accentDaily(){return this._app("accent_daily",!0)!==!1}_accent(){return this._accentDaily()?Pn(pe,new Date(this._now)):bt(this._app("accent","lilas"))||bt("lilas")}_colorOf(t){return t&&bt(t.color)||bt("lilas")}_cv(t){return zt(this._colorOf(t),this._dark)}_putPage(t){let e=this._data.pages.slice(),a=e.findIndex(o=>o.id===t.id);a>=0?e[a]=t:e.push(t),this._data={...this._data,pages:e}}_removePage(t){this._data={...this._data,pages:this._data.pages.filter(e=>e.id!==t)}}_putBlock(t){let e=this._data.blocks.slice(),a=e.findIndex(o=>o.id===t.id);a>=0?e[a]=t:e.push(t),this._data={...this._data,blocks:e}}_onEvent(t){if(!(!this._data||!t)){if(t.kind==="page"){let e=t.page;if(this._dropped.has(e.id))return;t.quem&&t.quem===(this._user.person||this._user.name)&&this._escreveu(e.id);let a=this._page(e.id);if(this._isDirty(e.id)&&a){e.text===a.text&&this._confirma(e),this._putPage({...e,text:a.text});return}this._confirma(e),this._poeFolha(e)}else if(t.kind==="page_deleted")this._folhaSaiu(t.id);else if(t.kind==="marks"){let e={...this._data.marks||{}};t.marks?e[t.id]=t.marks:delete e[t.id],this._data={...this._data,marks:e}}else if(t.kind==="block"){this._putBlock(t.block);let e=this._pad&&this._block(this._pad.block);this._view().name==="now"&&(!e||!this._mine(e))&&(this._peek=null,this._choice=null,this._setPad(this._nowPad()))}else if(t.kind==="block_deleted")this._tiraBloco(t.id);else if(t.kind==="block_restored")this._voltaBloco(t);else if(t.kind==="category"){let e=this._cats().slice(),a=e.findIndex(o=>o.id===t.category.id);a>=0?e[a]=t.category:e.push(t.category),this._data={...this._data,categories:e}}else if(t.kind==="category_deleted"){let e=this._data.blocks.map(a=>a.category===t.id?Object.fromEntries(Object.entries(a).filter(([o])=>o!=="category")):a);this._data={...this._data,categories:this._cats().filter(a=>a.id!==t.id),blocks:e}}else if(t.kind==="reset"){this._applyReset(t.data);return}else if(t.kind==="correria")this._correria={...this._correria,ultimo:t.ultimo||null};else if(t.kind==="rooms")this._rooms=t.rooms||null;else if(t.kind==="notebook")this._notebook=t.notebook||null;else if(t.kind==="compras")this._compras=t.on===!0;else if(t.kind==="settings"){let e=["ai_entity","ai_photos","correria"].some(i=>(t.app&&t.app[i])!==this._app(i,void 0)),a=this._aiOn(),o=(t.app&&t.app.correria)!==this._app("correria",void 0);this._data={...this._data,periods:t.periods,app:t.app},e&&this._refreshAi(),(o||!a)&&this._aiOn()&&this._loadVoice()}this._tick()}}_applyReset(t){let e=this._trocaTudo(t);this._pad=null,this._peek=null,this._choice=null,this._slotKey=null;let a=this._view();a.name==="block"&&!this._block(a.id)?this._go("/blocos",!0):this._enterView();for(let o of e)this._viraNova(o,Lr);this._tick()}_onInk(t){let e=this._spreadText();e!=null&&(this._caretAbs=this._absOf(t.target,t.target.selectionStart)),this._onInkText(e??t.target.value)}_lastPad(t){let e=this._pagesOf(t);return{block:t,page:e.length?e[e.length-1].id:"new"}}_setPad(t,{keepTurn:e=!1}={}){let a=this._pad;a&&t&&a.block===t.block&&a.page===t.page||(e||(clearTimeout(this._turnTimer),this._turn=null,this._pendingPad=null),this._pad=t,a&&this._leave(a))}_padEntryPad(t){return t?t.page&&this._page(t.page)?{block:t.block,page:t.page}:this._lastPad(t.block):null}_slot(){let t=this._schedule(),e=aa(new Date(this._now));return{entries:t,min:e,cur:sa(t,e),next:Gi(t,e)}}_openNow(){return Ki(this._schedule(),aa(new Date(this._now)))}_nowLabel(t){return t?`Agora: ${t} ${t===1?"anota\xE7\xE3o aberta":"anota\xE7\xF5es abertas"}`:"Agora"}_keyOf(t){return t?`${t.min}|${t.block}|${t.page||""}`:""}_pickIn(t){return t?t.entries.find(e=>this._keyOf(e)===this._choice)||t.main:null}_nowPad(){let{cur:t}=this._slot();if(this._peek){let e=this._padEntryPad(this._pickIn(this._peek));if(e)return e}return t?this._padEntryPad(this._pickIn(t)):null}_enterView(){if(!this._data)return;let t=this._view();if(t.name!=="shelf"&&(this._sel=null),t.name==="block"){if(!this._block(t.id))return;let e=this._openAt&&this._openAt.block===t.id?this._openAt.page:null;this._openAt=null,this._setPad(e&&(e==="new"||this._page(e))?{block:t.id,page:e}:this._lastPad(t.id))}else t.name==="now"?(this._peek=null,this._choice=null,this._setPad(this._nowPad()),this._scrollChip=!0):this._pad&&this._leave(this._pad);if(t.name==="config"){let e=this._configTab();e==="integracoes"&&(this._refreshAi(!1),this._aiOn()&&!this._voice&&this._loadVoice(),this._aiOn()&&this._loadUsage()),e==="dados"&&this._loadBackups()}}_tick(){if(this._now=Date.now(),!this._data)return;let{cur:t}=this._slot(),e=t?`${t.min}|${t.entries.map(r=>this._keyOf(r)).join(",")}`:"";if(e===this._slotKey)return;let o=!(this._slotKey==null)&&this._view().name==="now"&&!this._peek,i=this.renderRoot&&this.renderRoot.querySelector("textarea.ink");o&&i&&this.renderRoot.activeElement===i||(this._slotKey=e,this._choice=null,this._scrollChip=!0,o&&this._setPad(this._nowPad()))}_peekAt(t){let{cur:e}=this._slot();this._choice=null;let a=e&&t.min===e.min?null:t;if(!a)return this._backToNow();this._peek=a;try{history.state&&history.state.rvPeek||history.pushState({...history.state||{},rvPeek:!0},"")}catch{}this._setPad(this._nowPad()),this._haptic("light")}_backToNow(){if(this._peek&&history.state&&history.state.rvPeek&&!history.state.rvSheet)return history.back();this._peekOff()}_peekOff(){this._peek=null,this._choice=null,this._scrollChip=!0,this._setPad(this._nowPad())}_choose(t){this._choice=this._keyOf(t),this._setPad(this._padEntryPad(t))}_snap(t){let e=this._block(t.block),a=this._pagesOf(t.block),o=t.page!=="new"?this._page(t.page):null,i=o?a.indexOf(o):a.length,r=this.renderRoot.querySelector("textarea.ink");return{text:o?o.text:"",paper:e?e.paper:"pautado",created:o?o.created:null,times:o?o.times:[],num:i+1,total:a.length+(o?0:1),scroll:r&&this._pad&&this._pad.page===t.page?r.scrollTop:0}}_flip(t){if(this._turn||!this._pad)return;let e=this._pad,a=this._pagesOf(e.block),o=e.page==="new"||!this._page(e.page),i=o?a.length:a.findIndex(c=>c.id===e.page),r=this._fullOn()&&a.length>1,n;if(r&&!o&&t>0&&i>=a.length-1)n=a[0].id;else if(r&&t<0&&i<=0)n=a[a.length-1].id;else{if(this._fullOn()&&t>0&&(o||i>=a.length-1))return this._haptic("light");if(t>0){if(o)return this._haptic("light");if(i>=a.length-1){if(!a[i].text.trim())return this._showToast("Escreva nesta folha antes de abrir outra.");n="new"}else n=a[i+1].id}else{if(i<=0)return this._haptic("light");n=a[i-1].id}}this._haptic("light");let l={block:e.block,page:n};if(this._spread()){let c=this.renderRoot.querySelector("textarea.ink");c&&this.renderRoot.activeElement===c&&n!=="new"&&c.blur(),this._setPad(l),n==="new"&&this.updateComplete.then(()=>(this.renderRoot.querySelector("textarea.ink")||{focus(){}}).focus({preventScroll:!0}));return}if(n==="new"){let c=this.renderRoot.querySelector("textarea.ink");c&&c.focus({preventScroll:!0})}else{let c=this.renderRoot.querySelector("textarea.ink");c&&this.renderRoot.activeElement===c&&c.blur()}if(Yp()){this._setPad(l);return}if(t>0){let c=this._snap(e);this._setPad(l),this._turn={dir:"next",snap:c,key:Date.now()}}else this._turn={dir:"prev",snap:this._snap(l),key:Date.now()},this._pendingPad=l;clearTimeout(this._turnTimer),this._turnTimer=setTimeout(()=>{let c=this._pendingPad;this._pendingPad=null,c&&this._setPad(c,{keepTurn:!0}),this._turn=null;let p=this.renderRoot.querySelector("textarea.ink");p&&!this._turn&&(p.scrollTop=0)},Ep)}_touchStart(t){let e=t.touches&&t.touches[0];this._tx=e?{x:e.clientX,y:e.clientY,at:Date.now()}:null}_touchEnd(t){let e=this._tx;this._tx=null;let a=t.changedTouches&&t.changedTouches[0];if(!e||!a||Date.now()-e.at>600)return;let o=a.clientX-e.x,i=a.clientY-e.y;Math.abs(o)>60&&Math.abs(i)<45&&this._flip(o<0?1:-1)}async _openPage(t,e=null){this._closeSheet();let a=this._view();a.name==="block"&&a.id===t||a.name==="now"&&this._pad&&this._pad.block===t?this._setPad(e?{block:t,page:e}:this._lastPad(t)):(this._openAt={block:t,page:e},await this._go(`/bloco/${t}`)),e==="new"&&this.updateComplete.then(()=>{let o=this.renderRoot.querySelector("textarea.ink");o&&o.focus({preventScroll:!0})})}_view(){let t=(this._path||"").replace(/\/+$/,""),e;return(e=t.match(/^\/bloco\/([a-z0-9]+)$/i))?{name:"block",id:e[1]}:t==="/blocos"?{name:"shelf"}:t==="/buscar"?{name:"search"}:t==="/mais"?{name:"more"}:t==="/graficos"?{name:"graficos"}:t==="/relatorio"?{name:"relatorio"}:t==="/categorias"?{name:"categorias"}:t==="/sobre"?{name:"sobre"}:(e=t.match(/^\/config(?:\/(integracoes|dados|aparencia|opcoes))?$/))?{name:"config",tab:e[1]||"integracoes"}:{name:"now"}}async _go(t,e=!1,a=null){this._sheet&&this._closeSheet(),this._buscaSaiu(),this._popping&&await this._popping;let o=!e&&!!(history.state&&history.state.rvPeek&&!history.state.rvSheet),i=(history.state&&history.state.rvDepth||0)+(e||o?0:1),r={...a||{},rvDepth:i,rvPath:t};e||o?history.replaceState(r,""):history.pushState(r,""),this._path=t,this._enterView();let n=this.renderRoot&&this.renderRoot.querySelector("main");n&&n.scrollTo({top:0,behavior:"instant"})}_back(){history.state&&history.state.rvDepth>0?history.back():this._go("",!0)}_openFromMenu(t){this._haptic("light"),this._go(t,!1,{rvUp:!0})}_openReport(){this._view().name!=="relatorio"&&this._go("/relatorio")}_repQuery(t){let e=lt.get(ii,{})||{},a=new URLSearchParams;return t&&a.set("parte","1"),e.categoria&&(e.categoria==="sem"||this._cat(e.categoria))&&a.set("categoria",e.categoria),e.bloco&&this._block(e.bloco)&&a.set("bloco",e.bloco),t&&a.set("tema",this._dark?"escuro":"claro"),a.set("cor",this._accent().fill),a.set("ordem",ys(this._data.app).join(",")),a.toString()}_repEscolher(t,e){let a={...lt.get(ii,{})||{}};a[t]=e||"",t==="categoria"&&(a.bloco=""),lt.set(ii,a),this.requestUpdate()}_repLoad(){if(this._view().name!=="relatorio"||this._dadosNaoAbriu()||!pa(this._data)){this._repKey=null,this._repErro="";return}let t=a=>`<style>p{margin:16px 0;color:var(--rv-text-2,#888)}</style><p>${a}</p>`;if(!this.api.reportUrl){this._repKey!=="previa"&&(this._repKey="previa",this._repHtml=t("Na pr\xE9via, o relat\xF3rio n\xE3o abre."),this.requestUpdate());return}let e=this._repQuery(!0);this._repKey!==e&&(this._repKey=e,this._repHtml||(this._repHtml=t("Abrindo o relat\xF3rio\u2026")),fetch(this.api.reportUrl(e)).then(a=>a.ok?a.text():Promise.reject(oi(a))).then(a=>{if(this._repKey!==e)return;let o=xr(a);this._repErro="",this._repHtml=a,this._repEscolhas=o.escolhas,this.requestUpdate(),this._repEmojis(o.faltam)}).catch(a=>{this._repKey===e&&(this._repErro=a.code==="sessao"?a.message:qs(a,"MemorIA"),this.requestUpdate())}))}_repDeNovo(){this._repErro="",this._repKey=null,this.requestUpdate()}_histLoad(){let t=this._view().name==="graficos",e=t&&!this._histAqui;this._histAqui=t,!(!e||!this.api.historico)&&this.api.historico().then(a=>{this._hist=a,this._histFalhou=!1,this.requestUpdate()}).catch(()=>{this._histFalhou=!0})}_repEmojis(t){let e=t&&t.length?_r(t):{};if(!Object.keys(e).length)return;let a=()=>{clearTimeout(o),this._repEsperando=!1,this.requestUpdate()},o=setTimeout(a,4e3);this._repEsperando=!0,this.requestUpdate(),fetch(new URL("relatorio/emojis",location.href),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({glifos:e})}).then(a,a)}_baixarPdf(t){if(!this.api.reportUrl)return t.preventDefault(),this._showToast("Na pr\xE9via o PDF n\xE3o \xE9 baixado.");if(this._repEsperando)return t.preventDefault();vr(t)&&this._showToast("Baixando o PDF\u2026")}_renderReport(){let t=this._renderHead("Relat\xF3rio",null,!this._sideOn());if(this._dadosNaoAbriu()||!pa(this._data))return d`<section class="page relatorio-tela">${t}${this._vazia("clipboard-list","Nenhuma folha",d`<p>O relatório aparece quando houver folhas escritas.</p>`,!this._allBlocks().length,!0)}</section>`;let e=this._repEscolhas,a=this.api.reportUrl?this.api.reportUrl(this._repQuery(!1)).replace(/\/relatorio\?/,"/relatorio.pdf?"):"#",o=!ys(this._data.app).length,i=(h,u)=>{let f=h==="bloco"&&this._allBlocks().find($=>$.id===u),v=h==="categoria"&&this._cat(u);return f?this._cv(f):v?zt(bt(v.color)||bt("grafite"),this._dark):""},r=(h,u,f,v,$="")=>{let w=(e[h]||"")===u;return d`<button type="button" class="pick ${$?"list":""} ${w?"on":""}" style=${$} role="radio" aria-checked=${w?"true":"false"} @click=${()=>{this._haptic("light"),this._repEscolher(h,u)}}>${$?d`<span class="dot"></span>`:m(v)}<span>${f}</span></button>`},n=(h,u,f,v)=>d`<div class="field"><span class="flabel" id=${h}>${m(u,"lbl-ic")}${f}</span><div class="chip-row grid" role="radiogroup" aria-labelledby=${h}>${v}</div></div>`,l=(h,u)=>(h.find(f=>f.id===u)||{}).nome,c=e&&([e.categoria==="sem"?"Sem categoria":l(e.categorias,e.categoria),l(e.blocos,e.bloco)].filter(Boolean).join(", ")||"Todos os blocos"),p=e?this._renderFiltros("filtros",Rp,c,d`${e.categorias.length?n("rep-cat","tag","Categoria",[r("categoria","","Todas","layers"),...e.categorias.map(h=>r("categoria",h.id,h.nome,"tag",i("categoria",h.id))),...e.sem?[r("categoria","sem","Sem categoria","x")]:[]]):g}
          ${n("rep-bloco","notebook","Bloco",[r("bloco","","Todos","layers"),...[...e.blocos].sort((h,u)=>!!h.arquivado-!!u.arquivado).map(h=>r("bloco",h.id,h.nome,h.arquivado?"archive":"notebook",h.arquivado?"":i("bloco",h.id)))])}`):g;return d`<section class="page relatorio-tela">
      ${t}
      ${""}
      <div class="rep-tools">
        ${e?d`<div class="panel alto-lista">${p}</div>`:g}
        ${o?d`<button type="button" class="btn primary" disabled>${m("download")}Baixar PDF</button>`:d`<a class="btn primary" href=${a} download=${e&&e.pdf||"anotacoes.pdf"} aria-disabled=${this._repEsperando?"true":"false"} @click=${h=>this._baixarPdf(h)}>${m("download")}Baixar PDF</a>`}
      </div>
      ${this._repErro?he(this._repErro,()=>this._repDeNovo()):d`<rel-corpo class="rep-corpo" .html=${this._repHtml||""}></rel-corpo>
          ${this._repHtml?d`<button type="button" class="now-order" @click=${()=>this._openSheet("relatorio")}>${m("sliders-horizontal")}Ordem dos cartões</button>`:g}`}
    </section>`}_fromMenu(){return xa.includes(this._view().name)&&!!(history.state&&history.state.rvUp)}_toMenu(){this._fromMenu()?history.back():this._go("/mais",!0)}_onSwipeStart(t){this._sw=this._sheet||this._cam||this._turn?null:Nn(t,".pad")}_onSwipeEnd(t){let e=jn(t,this._sw);if(this._sw=null,!e||this._sheet||this._cam)return;let a=[["now",""],["shelf","/blocos"],["search","/buscar"],["more","/mais"]],o=this._view().name;if(o==="block"){if(e>0)return;this._haptic("light"),this._back();return}if(xa.includes(o)){if(e>0)return;this._haptic("light"),this._toMenu(),Gs(this,"more",e);return}let i=a.findIndex(([n])=>n===o),r=i+e;i<0||r<0||r>=a.length||(this._haptic("light"),this._goTab(a[r][1]),Gs(this,a[r][0],e))}_popEntry(t,e=1){if(!(history.state&&history.state[t]))return Promise.resolve();let a=new Promise(o=>{let i=()=>{clearTimeout(r),this._popWaiters=(this._popWaiters||[]).filter(n=>n!==i),this._popping===a&&(this._popping=null),o()},r=setTimeout(i,600);this._popWaiters=[...this._popWaiters||[],i]});return this._popping=a,history.go(-e),a}_focaBusca(){let t=[...this.renderRoot.querySelectorAll("main input[type=search]")].find(e=>e.offsetWidth);return t&&(t.focus(),t.select()),!!t}_goTab(t){let e=this._view().name;if(xa.includes(e)){if(t==="/mais")return this._toMenu();if(t!==""&&this._fromMenu()){this._afterPop=t,history.back();return}}if(t===""){if(e==="now"){this._peek&&this._backToNow();let o=this.renderRoot.querySelector("main");o&&o.scrollTo({top:0});return}let a=history.state&&history.state.rvDepth||0;a>0?history.go(-a):this._go("",!0);return}if(t==="/blocos"&&e==="block"){this._go(t,!0);return}this._go(t,e!=="now")}_overWant(){return!!(this._sheet&&(this._rec||this._chatRec||this._sheet==="chat"&&Hn()))}_overSync(){if(!this._sheet||this._cam)return;let t=!!(history.state&&history.state.rvOver),e=this._overWant();if(e&&!t)try{history.pushState({...history.state||{},rvOver:!0},"")}catch{}else!e&&t&&!this._overPop&&(this._overPop=!0,history.back())}_onPopState(){if(this._sobra=!1,this._foto&&!(history.state&&history.state.rvFoto))return this._fechaFoto(!0);if(this._overPop){this._overPop=!1;for(let a of[...this._popWaiters||[]])a();return}if(this._passo&&!(history.state&&history.state.rvStep)&&(this._passo=!1,this._sheet==="new"&&history.state&&history.state.rvSheet&&!this._cam)){if(this._sair)return this._sairDescartar();this._stopVoice(),this._importToken=0,this._setForm({step:"pick",error:null,note:null,rec:"off"});for(let a of[...this._popWaiters||[]])a();return}if(this._sheet&&history.state&&history.state.rvSheet&&!history.state.rvOver&&!this._cam&&this._overWant()){let a=!!this._rec;a&&this._stopVoice(),this._chatRec&&this._chatMicCancel(),Ao(),a&&this._form&&this._form.step==="voice"&&this._setForm({rec:"off"}),this.requestUpdate();for(let o of[...this._popWaiters||[]])o();return}if(this._sheet&&!this._parentSheet&&(this._guardaPula||!(history.state&&history.state.rvSheet))&&!this._cam&&this._guardaPop()){for(let a of[...this._popWaiters||[]])a();return}if(this._cam&&!(history.state&&history.state.rvCam)&&this._closeCamera(!0),this._parentSheet&&!(history.state&&history.state.rvSub)){let a=this._parentSheet;this._parentSheet=null,this._sheet&&history.state&&history.state.rvSheet&&(this._sheet=a.sheet,this._form=a.form)}this._sheet&&!(history.state&&history.state.rvSheet)&&(this._stopVoice(),this._chatStop(),this._sheet=null,this._form=null),this._peek&&!(history.state&&history.state.rvPeek)&&!this._sheet&&this._peekOff(),this._sel&&!(history.state&&history.state.rvSel)&&!this._sheet&&(this._sel=null);let t=history.state&&history.state.rvPath||"";if(t!==this._path){this._path=t;let a=this._view();a.name==="block"&&this._data&&!this._block(a.id)?this._go("/blocos",!0):this._enterView(),a.name==="search"&&this._folhasNoLugar()}for(let a of[...this._popWaiters||[]])a();let e=this._afterPop;this._afterPop=null,e!=null&&this._go(e,!0)}async _openSheet(t,e=null){let a=!!this._sheet;if(!a&&this._popping&&await this._popping,this._sheet=t,this._form=e,this._falta="",this._guardaAbriu(),!a&&matchMedia("(hover: hover) and (pointer: fine)").matches&&this.updateComplete.then(()=>{let o=this.renderRoot&&this.renderRoot.querySelector(".sheet");o&&!o.contains(this.renderRoot.activeElement)&&o.focus({preventScroll:!0})}),!a)try{history.pushState({...history.state||{},rvSheet:!0},"")}catch{}}_closeSheet(){if(!this._sheet)return Promise.resolve();this._releaseImages(),this._stopVoice(),this._sheet==="chat"&&this._chatStop();let t=!!this._parentSheet,e=!!(history.state&&history.state.rvStep);this._parentSheet=null,this._passo=!1,this._sheet=null,this._form=null;let a=this._sobra&&!e;return this._sobra=!1,this._popEntry("rvSheet",(t?2:1)+(e||a?1:0)+(history.state&&history.state.rvOver?1:0))}_passoEntra(t=!1){if(this._sheet!=="new"||history.state&&history.state.rvStep)return;let e={...history.state||{},rvStep:!0,rvOver:!1,rvCam:!1};try{t||this._sobra?history.replaceState(e,""):history.pushState(e,""),this._passo=!0}catch{}this._sobra=!1}_sobraSai(){this._sobra&&(this._sobra=!1,history.state&&history.state.rvSheet&&!history.state.rvStep&&history.back())}_openSubSheet(t,e){if(!this._sheet)return this._openSheet(t,e);this._parentSheet={sheet:this._sheet,form:this._form},this._sheet=t,this._form=e;try{history.pushState({...history.state||{},rvSheet:!0,rvSub:!0},"")}catch{}}_sheetBack(){this._parentSheet&&history.state&&history.state.rvSub?history.back():this._fechar()}_guardaSalvar(t){return{block:"_saveBlockSheet",category:"_saveCategorySheet",bulk:"_applyBulk",pagemenu:"_savePageMenu",new:"_salvarNova"}[t]||null}_mudou(){return this._sheet==="new"?!!this._guarda&&!!this._textoDaNova().trim():super._mudou()}_textoDaNova(){let{result:t,text:e}=this._form||{};return t||e||""}_salvarNova(){return this._importToken=0,this._createFromText(this._textoDaNova())}_openConfirm(t){return this._openSubSheet("confirm",t)}_setForm(t){this._falta&&this._falta in t&&(this._falta=""),this._form={...this._form,...t}}async _recusar(t){this._falta=t,await this.updateComplete,pi(this.renderRoot&&this.renderRoot.querySelector(`.sheet [data-obrigatorio="${t}"]`))}_haptic(t){this.env&&this.env.haptic&&this.env.haptic(t)}_showToast(t,e=null){this._toastTira&&this._toastTira(),this._toast={text:t,action:e,id:Date.now()},this._toastTira=Ar(kr(t,!!e),()=>this._toast=null)}_userName(){let t=Fo();return(this._user&&this._user.name||t&&t.user&&t.user.name||"").trim().split(/\s+/)[0]}_administra(){return wl()}_aiOn(){return this._app("ai_off",!1)!==!0}_aiEff(){return this._aiOn()?this._ai||{}:{ready:!1,images:!1,entities:[],off:!0}}async _setAiOn(t){await this._saveSettings({app:{ai_off:t?null:!0}}),t&&(this._refreshAi(),this._loadVoice(!0))}async _loadVoice(t=!1){if(!(!this.api||!this.api.voiceStatus)){try{this._voice=await this.api.voiceStatus(t)}catch(e){this._voice={ready:!1,fora:!0,reason:e.message}}this.requestUpdate()}}async _chooseVoice(t){await this._saveSettings({app:{voice_engine:t||null}}),await this._loadVoice(!0),this._showToast("Fala para texto atualizada")}_renderMicBtn(){return!this._aiOn()||!this._voice||!this._voice.ready?g:d`<button class="mic-top" aria-label="Falar: adicionar folha falando" title="Falar" @click=${()=>this._openNew("voice")}>${m("mic")}<span class="top-lbl">Falar</span></button>`}async _startVoice(){if(this._rec||!this._form)return;this._setForm({step:"voice",rec:"starting",secs:0,level:0,error:null});let t=new je(e=>this._voiceLevel=e);this._rec=t;try{await t.start()}catch(e){t.cancel(),this._rec===t&&(this._rec=null),this._form&&this._form.step==="voice"&&this._setForm({rec:"off",error:qo(e)});return}if(this._rec!==t||!this._form||this._form.step!=="voice")return t.cancel();this._setForm({rec:"on"}),clearInterval(this._recTimer),this._recTimer=setInterval(()=>{if(this._rec!==t)return clearInterval(this._recTimer);let e=t.seconds();this._setForm({secs:e,level:this._voiceLevel||0}),e>=120&&this._finishVoice()},120)}_stopVoice(){clearInterval(this._recTimer),this._rec&&this._rec.cancel(),this._rec=null}async _finishVoice(){let t=this._rec;if(!t)return;clearInterval(this._recTimer),this._rec=null;let e=t.stop();if(e.length<16e3*.4){this._setForm({rec:"off",error:"N\xE3o ouvi nada. Toque no microfone e fale."});return}let a=this._importToken=Date.now();this._setForm({step:"loading",error:null,prevStep:"voice",loadingText:"Transcrevendo o que voc\xEA disse\u2026"});try{let o=await this.api.voiceText(e);if(this._importToken!==a||this._sheet!=="new")return;this._setForm({text:o.text,heard:o.text,result:""}),this._readText(!0)}catch(o){if(this._importToken!==a||this._sheet!=="new")return;this._setForm({step:"voice",rec:"off",error:o.message||"N\xE3o consegui transcrever."})}}_renderVoiceStep(t){let e=this._form,a=e.rec==="on",o=Math.floor((e.secs||0)/60),i=String(Math.floor((e.secs||0)%60)).padStart(2,"0"),r=this._block(e.target);return d`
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
    </div>`}async _loadUsage(){if(this.api.usage){try{this._usage=await this.api.usage()}catch{this._usage=null}this.requestUpdate()}}_renderUsage(){let t=this._ai||{};return al({u:this._usage,day:this._usageDay,onDay:e=>(this._usageDay=e,this.requestUpdate()),head:this._secHead("chart-column","Uso da IA","Quantas vezes o app usou a IA, dia a dia."),app:"MemorIA",using:[t.using&&t.using.id,t.photos&&t.photos.id],names:Object.fromEntries((t.entities||[]).map(e=>[e.id,e.name])),kinds:sl})}async _refreshAi(t=!0){if(!(!t&&Date.now()-this._aiAt<6e4)){this._aiChecking=!0,this.requestUpdate();try{this._ai=await this.api.aiStatus()}catch(e){this._ai={...this._ai,ready:!1,images:!1,reason:e.message}}this._aiAt=Date.now(),this._aiChecking=!1,this.requestUpdate()}}async _chooseAi(t,e="ai_entity"){await this._saveSettings({app:{[e]:t}}),await this._refreshAi(),this._showToast("IA do app atualizada")}_openAiSettings(){this._closeSheet(),this._go("/config",this._view().name!=="now").then(()=>this.updateComplete.then(()=>{let t=this.renderRoot.querySelector("#leitura-ia");t&&t.scrollIntoView({block:"start",behavior:"smooth"})}))}_porqueNaoVeio(t){return["unauthorized","unavailable","gone"].includes(t.code)?t.message:qs(t,"MemorIA")}async _loadBackups(){try{this._backups=await this.api.backups()}catch(t){this._backups={erro:this._porqueNaoVeio(t),backups:[]}}this.requestUpdate()}_backupsDeNovo(){return this._backups=null,this.requestUpdate(),this._loadBackups()}async _createBackup(){this._busy="backup",this.requestUpdate();try{let t=await this.api.createBackup();this._showToast("Backup criado"),this._haptic("success"),await this._loadBackups()}catch(t){this._showToast(`N\xE3o consegui criar o backup. ${t.message}`)}this._busy=null,this.requestUpdate()}_export(t,e){this.api.exportUrl(t)||(e.preventDefault(),this._showToast("Na pr\xE9via os arquivos n\xE3o s\xE3o baixados."))}_pickImport(){let t=this.renderRoot.querySelector("#mm-import");t&&(t.value="",t.click())}_onImportFile(t){let e=[...t.target.files||[]];t.target.value="";let a=e[0];if(!a)return;if(e.filter(i=>/\.(txt|md|markdown)$/i.test(i.name)||/^text\/(plain|markdown)$/.test(i.type||"")).length===e.length)return this._confereTextos(e);if(e.length>1)return this._showToast("Escolha um backup sozinho ou s\xF3 arquivos de texto.");this._openConfirm({title:"Importar arquivo?",text:`Os blocos e folhas de agora s\xE3o trocados pelos de \u201C${At(a.name,40)}\u201D. Antes, o app guarda uma c\xF3pia do que existe hoje em Vers\xF5es anteriores.`,label:"Importar",run:async()=>{this._closeSheet();try{let i=await this.api.importFile(a);this._haptic("success"),this._showToast(`Importado: ${it(i.blocks,"bloco","blocos")} e ${it(i.pages,"folha","folhas")}`)}catch(i){this._showToast(["unauthorized","unavailable"].includes(i.code)?i.message:`N\xE3o consegui importar. ${i.message}`)}}})}async _confereTextos(t){let e=[];for(let o of t){let i=ql(await o.arrayBuffer());if(i==null)return this._showToast(`\u201C${At(o.name,40)}\u201D n\xE3o \xE9 um arquivo de texto.`);e.push({nome:o.name,texto:i})}let a=Dl(e,this._data);if(!a.length)return this._showToast("Nenhum texto nesses arquivos.");this._openSheet("textos",{textos:e,blocos:a})}_renderTextos(){let t=this._form,e=a=>a.folhas.map(o=>Pt(xt(o.texto))||"Folha em branco").join(", ");return d`
      ${this._sheetHead("Trazer anota\xE7\xF5es",null,"upload")}
      <p class="sheet-note top">Cada arquivo vira um bloco novo, e cada título com ##, uma folha.</p>
      <div class="data-list">
        ${t.blocos.map(a=>d`<div class="data-item"><div><b>${m("notebook","lbl-ic")}${a.nome}</b><span title=${e(a)}>${it(a.folhas.length,"folha","folhas")}${a.arquivado?" \xB7 arquivado":""} · ${e(a)}</span></div></div>`)}
      </div>
      <div class="sheet-actions">
        <button class="btn outline" @click=${()=>this._sheetBack()}>${m("x")}Cancelar</button>
        <button class="btn primary" ?disabled=${t.busy} @click=${()=>this._trazTextos()}>${m("check")}${t.busy?"Trazendo\u2026":`Trazer ${it(t.blocos.length,"bloco","blocos")}`}</button>
      </div>
    `}async _trazTextos(){let t=this._form;if(!t.busy){this._setForm({busy:!0});try{let e=await this.api.importTexts(t.textos);this._closeSheet(),this._haptic("success"),this._showToast(`${it(e.blocks,"bloco novo","blocos novos")}, com ${it(e.pages,"folha","folhas")}`,{label:"Ver",run:()=>this._go("/blocos")})}catch(e){this._sheet==="textos"&&this._setForm({busy:!1}),this._showToast(["unauthorized","unavailable","limite"].includes(e.code)?e.message:`N\xE3o consegui trazer. ${e.message}`)}}}async _openApagados(){this._openSheet("apagados",{list:null,error:null}),await this._lerApagados()}async _lerApagados(){try{let t=await this.api.apagados();this._sheet==="apagados"&&this._setForm({list:t,error:null})}catch(t){this._sheet==="apagados"&&this._setForm({error:this._porqueNaoVeio(t)})}}async _trazDeVolta(t){try{let e=await this.api.voltaApagado(t.id);this._onEvent({kind:"block_restored",...e}),this._haptic("success"),this._showToast(t.tipo==="bloco"?"Bloco de volta aos blocos":`Folha de volta ao bloco ${At(e.block.name,22)}`,{label:"Ver",run:()=>this._openPage(e.block.id,t.tipo==="folha"?t.id:null)})}catch(e){this._showToast(e.message)}await this._lerApagados()}_renderApagados(){let t=this._form;return d`
      ${this._sheetHead("Apagados",null,"rotate-ccw")}
      ${t.error?he(t.error,()=>(this._setForm({list:null,error:null}),this._lerApagados())):t.list==null?d`<div class="imp-loading"><span class="spin">${m("loader-circle")}</span><span>Carregando…</span></div>`:t.list.length?d`<div class="data-list apagados">
                ${t.list.map(e=>d`<div class="data-item"><div><b>${m(e.tipo==="bloco"?"notebook":"file-text","lbl-ic")}${e.nome}</b><span>${e.tipo==="bloco"?`Bloco com ${it(e.folhas,"folha","folhas")}`:e.bloco} · ${this._dateTime(e.em)}</span></div>
                    <button class="btn outline sm" aria-label="Trazer de volta: ${e.nome}" @click=${()=>this._trazDeVolta(e)}>${m("rotate-ccw")}Trazer de volta</button></div>`)}
              </div>`:d`<p class="sheet-note top">Nada apagado nos últimos 30 dias.</p>`}
    `}async _openVersoesDaFolha(t){this._openSubSheet("folhaversoes",{page:t,list:null,error:null}),await this._lerVersoesDaFolha(t)}async _lerVersoesDaFolha(t){try{await this._flushSave(t);let e=await this.api.versoesDaFolha(t);this._sheet==="folhaversoes"&&this._setForm({list:e})}catch(e){this._sheet==="folhaversoes"&&this._setForm({error:this._porqueNaoVeio(e)})}}async _voltaVersao(t,e){let a=(this._page(t)||{}).text;try{let o=await this.api.voltarFolha(t,e.em);this._closeSheet(),this._confirma(o),this._poeFolha(o),this._haptic("success"),this._showToast(`Folha como estava em ${this._dateTime(e.em)}`,{label:"Desfazer",run:()=>this._voltaTexto(t,a,o.text,"Folha como estava antes")})}catch(o){this._showToast(o.message)}}_renderVersoesDaFolha(){let t=this._form;return d`
      ${this._sheetHead("Vers\xF5es desta folha",null,"archive-restore")}
      ${t.error?he(t.error,()=>(this._setForm({list:null,error:null}),this._lerVersoesDaFolha(t.page))):t.list==null?d`<div class="imp-loading"><span class="spin">${m("loader-circle")}</span><span>Carregando…</span></div>`:t.list.length?t.list.map(e=>d`<div class="versao">
                  <div class="data-item"><div><b>${this._dateTime(e.em)}</b></div>
                    <button class="btn outline sm" aria-label="Voltar a ${this._dateTime(e.em)}" @click=${()=>this._voltaVersao(t.page,e)}>${m("archive-restore")}Voltar a esta</button></div>
                  <div class="versao-txt" tabindex="0" role="group" aria-label="Texto de ${this._dateTime(e.em)}">${xt(e.text)}</div>
                </div>`):d`<p class="sheet-note top">Nenhuma versão desta folha. A primeira aparece quando ela mudar depois de uma hora parada.</p>`}
    `}_confirmRestoreBackup(t){this._openConfirm({title:"Restaurar este backup?",text:`Os blocos e folhas de agora s\xE3o trocados pelos do backup de ${this._dateTime(t.date)}. Antes, o app guarda uma c\xF3pia do que existe hoje.`,label:"Restaurar",run:async()=>{this._closeSheet();try{let e=await this.api.restoreBackup(t.name);this._showToast(`Backup restaurado: ${it(e.pages,"folha","folhas")}`)}catch(e){this._showToast(e.message)}}})}async _openVersions(){this._openSheet("versions",{list:null,error:null}),await this._lerVersoes()}async _lerVersoes(){try{let t=await this.api.versions();this._sheet==="versions"&&this._setForm({list:t})}catch(t){this._sheet==="versions"&&this._setForm({error:this._porqueNaoVeio(t)})}}_confirmRestoreVersion(t){this._openConfirm({title:"Restaurar esta vers\xE3o?",text:`Os blocos e folhas de agora s\xE3o trocados pelos de ${this._dateTime(t.when)}. Antes, o app guarda uma c\xF3pia do que existe hoje.`,label:"Restaurar",run:async()=>{this._closeSheet();try{await this.api.restoreVersion(t.name),this._showToast("Vers\xE3o restaurada")}catch(e){this._showToast(e.message)}}})}_confirmErase(){let t=this._data;this._openConfirm({title:"Apagar tudo?",text:`Saem ${it(t.blocks.length,"bloco","blocos")} e ${it(t.pages.length,"folha","folhas")}. Uma c\xF3pia fica guardada em Vers\xF5es anteriores.`,label:"Apagar tudo",danger:!0,run:async()=>{this._closeSheet();try{await this.api.eraseAll(),this._showToast("Tudo apagado. Uma c\xF3pia ficou em Vers\xF5es anteriores.")}catch(e){this._showToast(e.message)}}})}_dateTime(t){let e=new Date(t),a=o=>String(o).padStart(2,"0");return`${a(e.getDate())}/${a(e.getMonth()+1)}/${e.getFullYear()} \xE0s ${a(e.getHours())}:${a(e.getMinutes())}`}_openBlockSheet(t,e={}){let a=t||null,o=this._cat(this._shelfCat());this._openSheet("block",{id:a?a.id:null,de:a,name:a?a.name:e.name||"",color:a?a.color:ms(this._data.blocks,pe.map(i=>i.id),"lilas"),paper:a?a.paper:"pautado",periods:a?[...a.periods||[]]:[],times:a?[...a.times||[]]:[],dur:a&&a.dur||0,category:a?a.category||"":o&&!o.inactive?o.id:"",owner:a?a.owner||"":this._novoDono(),so:!!(a&&a.so),archived:!!(a&&a.archived),cardapio:!!(a&&a.cardapio),nbAuto:!!(a&&a.nb_auto),nb:!!a&&(a.nb===!0||a.nb_auto===!0),rooms:a?[...a.rooms||[]]:[],equips:a?[...a.equips||[]]:[...e.equips||[]],eqQ:"",eqAdding:!1}),this._loadPeople(),a||this._cursorNo(".sheet input[type=text]")}_cursorNo(t){this.updateComplete.then(()=>{let e=this.renderRoot.querySelector(t),a=this.renderRoot.activeElement;!e||a&&a!==e&&a.matches("input, textarea, select")&&a.closest(".sheet")===e.closest(".sheet")||e.focus()})}async _loadPeople(){if(this.api.people)try{let t=await this.api.people();Array.isArray(t.people)&&(this._people=t.people),Array.isArray(t.pessoas)&&(this._pessoas=t.pessoas),(t.person||"")!==this._me()&&(this._user={...this._user,person:t.person||""},this._cache={...this._cache,data:null},this._view().name==="now"&&!this._sheet&&this._enterView()),this.requestUpdate()}catch{}}async _saveBlockSheet(t={},e=!1){let a=this._form;if(a.busy)return;let o=this._guarda,i=a.de||this._block(a.id)||{};a.id&&!("archived"in t)&&!!a.archived!=!!i.archived&&(t={...t,archived:!!a.archived}),!!a.so!=!!i.so&&(t={...t,so:!!a.so}),a.id&&!!a.cardapio!=!!i.cardapio&&(t={...t,cardapio:!!a.cardapio});let r=!!a.id&&(i.nb===!0||i.nb_auto===!0),n=!!a.id&&!!a.nb&&!r;a.id&&!!a.nb!==r&&(t={...t,nb:!!a.nb}),a.id&&a.nb&&!!a.nbAuto!=!!i.nb_auto&&(t={...t,nb_auto:!!a.nbAuto});let l={name:(a.name||"").trim()||"Novo bloco",color:a.color,paper:a.paper,periods:a.periods,times:a.times,dur:(a.periods.length||a.times.length)&&a.dur||0,category:a.category||"",owner:oa(a.owner||""),...this._roomsOn()&&this._invRooms().length?{rooms:a.rooms||[]}:{},...this._equipsOn()&&this._invItems().length?{equips:a.equips||[]}:{},...t};a.id&&(l.id=a.id),this._setForm({busy:!0});try{let c=f=>!f||f.length===0;if(a.id&&a.de)for(let f of Object.keys(l))f!=="id"&&(JSON.stringify(l[f])===JSON.stringify(i[f])||c(l[f])&&c(i[f]))&&delete l[f];let p=await this.api.saveBlock(l);if(this._guarda!==o)return this._onEvent({kind:"block",block:p});if(e&&!a.id){this._onEvent({kind:"block",block:p}),this._openBlockSheet(null),this._form={...this._form,category:l.category,owner:a.owner||"",paper:a.paper},this._abriuOutro(p.name);return}let h=this._janelaEst,u=!a.id&&!!this.janela&&!!h&&h.depois==="folha";u?h.trocando=!0:this._janelaSalvou(p.name),await this._closeSheet(),this._onEvent({kind:"block",block:p}),this._haptic("success"),"archived"in t?this._afterArchive(p,!!t.archived):a.id?this._showToast("Bloco salvo"):u?(h.depois=null,await this._openNew("pick",p.id),h.trocando=!1):this.janela||this._openPage(p.id,"new"),n&&await this._nbMandar(p.id)}catch(c){if(c.code==="largado")return;this._sheet==="block"&&this._guarda===o&&this._setForm({busy:!1}),this._showToast(Ie("N\xE3o consegui salvar o bloco",c))}}_afterArchive(t,e){if(!e)return this._showToast("Bloco de volta aos blocos");let a=this._view();a.name==="block"&&a.id===t.id&&this._go("/blocos",!0),this._showToast("Bloco arquivado",{label:"Desfazer",run:()=>this._setArchived(t,!1)})}async _setArchived(t,e){try{let a=await this.api.saveBlock({id:t.id,archived:e});this._onEvent({kind:"block",block:a}),this._haptic("success"),this._afterArchive(a,e)}catch(a){this._showToast(`N\xE3o consegui ${e?"arquivar":"desarquivar"}: ${a.message}`)}}_confirmDeleteBlock(){let t=this._form,e=this._block(t.id);if(!e)return;let a=this._pagesOf(e.id).length;this._openConfirm({title:`Apagar \u201C${At(e.name,24)}\u201D?`,text:a>1?`As ${a} folhas deste bloco tamb\xE9m ser\xE3o apagadas.`:a?"A folha deste bloco tamb\xE9m ser\xE1 apagada.":"Este bloco est\xE1 vazio.",label:"Apagar bloco",danger:!0,run:async()=>{this._closeSheet();try{await Promise.all(this._pagesOf(e.id).map(o=>this._flushSave(o.id))),await this.api.deleteBlock(e.id),this._tiraBloco(e.id,!0),this._showToast("Bloco apagado",{label:"Desfazer",run:()=>this._desfazApagarBloco(e.id)})}catch(o){this._showToast(`N\xE3o consegui apagar: ${o.message}`)}}})}async _desfazApagarBloco(t){try{this._onEvent({kind:"block_restored",...await this.api.restoreBlock(t)}),this._haptic("success"),this._showToast("Bloco de volta aos blocos")}catch(e){this._showToast(Ie("N\xE3o consegui desfazer",e))}}_freeCatColor(){return ms(this._cats(),pe.map(t=>t.id),"grafite")}_openCategorySheet(t){this._openSheet("category",{id:t?t.id:null,name:t?t.name:"",color:t?t.color:this._freeCatColor(),inactive:!!(t&&t.inactive)}),t||this._cursorNo(".sheet input[type=text]")}_putCategory(t){this._onEvent({kind:"category",category:t})}async _saveCategorySheet(t=!1){let e=this._form,a=(e.name||"").trim();if(e.busy)return;if(!a)return this._recusar("name");let o=this._guarda;this._setForm({busy:!0});try{let i=await this.api.saveCategory({...e.id?{id:e.id,inactive:!!e.inactive}:{},name:a,color:e.color});if(this._putCategory(i),this._guarda!==o)return;if(t&&!e.id){this._openCategorySheet(null),this._abriuOutro(i.name);return}this._janelaSalvou(i.name),this._closeSheet(),this._haptic("success"),this._showToast(e.id?"Categoria salva":"Categoria criada")}catch(i){if(i.code==="largado")return;this._sheet==="category"&&this._guarda===o&&this._setForm({busy:!1}),this._showToast(i.message)}}_confirmDeleteCategory(){let t=this._cat(this._form.id);if(!t)return;let e=this._data.blocks.filter(a=>a.category===t.id).length;this._openConfirm({title:e?`Inativar \u201C${At(t.name,24)}\u201D?`:`Apagar \u201C${At(t.name,24)}\u201D?`,...e?{icon:"eye-off"}:{},text:e?`Est\xE1 em ${e===1?"1 bloco":`${e} blocos`}: vai para Inativas e sai da escolha dos blocos novos. Os blocos continuam na categoria.`:"Nenhum bloco usa esta categoria.",label:e?"Inativar":"Apagar categoria",danger:!e,run:async()=>{this._closeSheet();try{let a=await this.api.deleteCategory(t.id);if(a&&a.inativa)return this._putCategory(a.category),this._showToast("Categoria inativa");this._onEvent({kind:"category_deleted",id:t.id}),lt.get(Be,"")===t.id&&lt.set(Be,""),this._showToast("Categoria apagada")}catch(a){this._showToast(`N\xE3o consegui apagar: ${a.message}`)}}})}async _saveSettings(t){let e={periods:this._data.periods,app:this._data.app},a={...this._data.app,...t.app||{}},o={...this._data.periods,...t.periods||{}};this._data={...this._data,app:a,periods:o};try{let i=await this.api.saveSettings(t);this._data={...this._data,...i}}catch(i){this._data={...this._data,...e},this._showToast(`N\xE3o consegui salvar: ${i.message}`)}this._tick()}_whenParts(t,e=!0){let a=Xt(this._data),o=[];for(let i of t.periods||[]){let r=ya(i);r&&o.push({icon:r.icon,label:r.label,time:a[i]})}for(let i of t.times||[])o.push({icon:"clock",label:i,time:i});if(e){let i=this._pagesOf(t.id).filter(r=>(r.times||[]).length).length;i&&o.push({icon:"pin",label:it(i,"folha com hor\xE1rio","folhas com hor\xE1rio")})}return o}async _openPageMenu(t=null){let e=this._pad;t&&e&&e.page!==t&&(this._rollOpen(e.block,t),await this.updateComplete);let a=this._pad,o=a&&a.page!=="new"?this._page(a.page):null;o&&this._openSheet("pagemenu",{page:o.id,times:[...o.times||[]],dur:o.dur||0,block:o.block})}async _savePageMenu(){let t=this._form,e=t&&this._page(t.page);if(!e)return this._closeSheet();let a=[...new Set((t.times||[]).map(Bt).filter(Boolean))].sort(),o={};if(a.join()!==(e.times||[]).toSorted().join()&&(o.times=a),(t.dur||0)!==(e.dur||0)&&(o.dur=a.length&&t.dur||0),Object.keys(o).length&&(await this._savePageMeta(e.id,o),this._tick()),t.block&&t.block!==e.block)return this._movePage(e.id,t.block);this._closeSheet(),this._showToast("Folha salva")}async _setPageDur(t,e){await this._savePageMeta(t,{dur:e}),this._tick()}_durPick(t,e){let a=t&&!es.includes(t),o=n=>n.closest(".field").querySelectorAll("select.tp-box"),i=n=>{let[l,c]=o(n.currentTarget);l.value="",c.value="",this._dpHour="",window.__selectSheet&&window.__selectSheet.open&&window.__selectSheet.open(l)},r=Number(this._dpHour||0);return d`<div class="field">
      <span class="flabel" id="dur-l">${m("hourglass","lbl-ic")}Fica no Agora</span>
      <div class="chip-row grid dur-pick" data-sc-grade role="radiogroup" aria-labelledby="dur-l">
        ${es.map(n=>d`<button class="pick ${t===n?"on":""}" role="radio" aria-checked=${t===n?"true":"false"} @click=${()=>e(n)}>${m(n?"hourglass":"arrow-right-left")}<span>${n?Ia(n):"At\xE9 o pr\xF3ximo"}</span></button>`)}
        <button class="pick ${a?"on":""}" role="radio" aria-checked=${a?"true":"false"} @click=${i}>${m(a?"hourglass":"plus")}<span>${a?Ia(t):"Outro tempo"}</span></button>
      </div>
      <select class="tp-box" tabindex="-1" aria-label="Horas" @change=${n=>{this._dpHour=n.target.value,this.requestUpdate();let l=o(n.target)[1];this.updateComplete.then(()=>window.__selectSheet&&window.__selectSheet.open(l))}}><option value="" hidden selected></option>${Array.from({length:25},(n,l)=>d`<option value=${l}>${l} h</option>`)}</select>
      <select class="tp-box" tabindex="-1" aria-label="Minutos" @change=${n=>{let l=Number(this._dpHour||0)*60+Number(n.target.value||0),[c,p]=o(n.target);c.value="",p.value="",l>=5&&l<=1440&&e(l)}}><option value="" hidden selected></option>${(r===24?[0]:Array.from({length:12},(n,l)=>l*5)).filter(n=>r||n).map(n=>d`<option value=${n}>${Ia(r*60+n)}</option>`)}</select>
    </div>`}async _setPageTimes(t,e){let a=[...new Set(e.map(Bt).filter(Boolean))].sort();await this._savePageMeta(t,{times:a}),this._tick()}async _movePage(t,e){let a=this._page(t),o=this._block(e);if(!a||!o||a.block===e)return;let i=a.block,r=this._pagesOf(i),n=r.indexOf(a),l=r[n-1]||r[n+1];this._closeSheet();let c=this._pad&&this._pad.page===t;if(c&&(this._pad={block:i,page:l?l.id:"new"}),!await this._savePageMeta(t,{block:e})){c&&(this._pad={block:i,page:t});return}this._showToast(`Folha movida para ${At(o.name,22)}`,{label:"Ver",run:()=>this._openPage(e,t)})}_confirmDeletePage(t){let e=this._page(t);e&&this._openConfirm({title:"Apagar esta folha?",text:e.text.trim()?`\u201C${At(Pt(xt(e.text)),60)}\u201D ser\xE1 apagada.`:"A folha em branco ser\xE1 apagada.",label:"Apagar folha",danger:!0,run:()=>{this._closeSheet();let a={...this._page(t)||e};this._deletePage(t)&&(this._haptic("medium"),this._showToast("Folha apagada",{label:"Desfazer",run:()=>this._desfazApagar(a)}))}})}_openLinkSheet(t){this._openSubSheet("link",{page:t,url:"",name:"",error:""}),this._cursorNo('.sheet textarea[aria-label="Link"]')}_renderLinkSheet(){let t=this._form;return d`
      ${this._sheetHead("Adicionar link")}
      <label class="field">
        <span class="flabel">${m("link","lbl-ic")}Link</span>
        <textarea class="grow" rows="1" inputmode="url" autocomplete="off" autocapitalize="off" spellcheck="false" data-obrigatorio="url" aria-required="true" aria-invalid=${t.error||this._falta==="url"?"true":"false"} .value=${t.url} placeholder="https://…" aria-label="Link" @input=${e=>this._setForm({url:e.target.value,error:""})} @keydown=${e=>Vt(e)&&(e.preventDefault(),this._addLink())}></textarea>
        ${t.error||this._falta==="url"?d`<span class="field-error" role="alert">${t.error||"Escreva o link."}</span>`:g}
      </label>
      <label class="field">
        <span class="flabel">${m("pencil","lbl-ic")}Nome</span>
        <textarea class="grow" rows="1" maxlength="120" .value=${t.name} placeholder="Ex.: Receita do bolo" aria-label="Nome do link" @input=${e=>this._setForm({name:e.target.value})} @keydown=${e=>Vt(e)&&(e.preventDefault(),this._addLink())}></textarea>
      </label>
      <div class="sheet-actions">
        <button class="btn outline outro" @click=${()=>this._addLink(!0)}>${m("plus")}Adicionar e abrir outro</button>
        <button class="btn primary" @click=${()=>this._addLink()}>${m("plus")}Adicionar</button>
      </div>
    `}async _addLink(t=!1){let e=this._form,a=this._page(e.page);if(!a)return this._closeSheet();if(!(e.url||"").trim())return this._recusar("url");let o=ir(e.url);if(!o){this._setForm({error:"Esse link n\xE3o abre. Use um endere\xE7o como https://site.com.br"});return}if(this._putPage({...a,text:nr(a.text,o,e.name)}),this._queueSave(a.id,0),t)return this._setForm({url:"",name:"",error:""}),this._abriuOutro("");this._closeSheet(),this._haptic("success"),this._showToast("Link adicionado")}_limpaMarcados(t){let e=this._page(t),a=e?e.text:"",{text:o,n:i}=hs(a);this._closeSheet(),i&&(this._putPage({...e,text:o}),this._queueSave(t,0),this._haptic("success"),this._showToast(i===1?"1 item tirado da folha":`${i} itens tirados da folha`,{label:"Desfazer",run:()=>this._voltaTexto(t,a,o,"Itens de volta \xE0 folha")}))}_voltaTexto(t,e,a,o){let i=this._page(t),r=i&&(i.text===a?e:lo(a,e,i.text));if(typeof r!="string")return this._showToast("N\xE3o consegui desfazer. A folha mudou depois.");this._putPage({...i,text:r}),this._queueSave(t,0),this._showToast(o)}async _copyPage(t){let e=this._page(t);if(e){try{await navigator.clipboard.writeText(te(e.text)),this._showToast("Texto copiado")}catch{this._showToast("N\xE3o consegui copiar")}this._closeSheet()}}_defaultTarget(){let t=this._pad,e=t&&this._block(t.block);if(e&&!e.archived)return e.id;let a=this._blocks().find(o=>this._mine(o))||this._blocks()[0];return a?a.id:null}_addHere(t){return t.name==="shelf"?this._openBlockSheet(null):t.name==="categorias"?this._openCategorySheet(null):this._openNew()}_addLabel(t){return t.name==="shelf"?"Novo bloco":t.name==="categorias"?"Nova categoria":"Adicionar"}_addRotulo(t){let e=this._addLabel(t);return e==="Adicionar"?e:`Adicionar: ${e.toLowerCase()}`}async _openNew(t="pick",e=null){let a=(e&&this._block(e)?e:null)||this._defaultTarget();if(!a){this._openBlockSheet(null);return}this._releaseImages(),this._importToken=0;let o=this._openSheet("new",{target:a,step:t==="text"?"text":t==="voice"?"voice":"pick",text:"",images:[],result:"",provider:null,error:null,note:null});return t==="voice"&&this.updateComplete.then(()=>this._startVoice()),t==="photos"&&this._pickFiles("photos"),t==="scan"&&this._openCamera(),t==="text"&&this._focusSheetText(),o}_escreveu(t){let e=$e(new Date),a=this._escritas&&this._escritas.dia===e?this._escritas.ids:[];this._escritas={dia:e,ids:[t,...a.filter(o=>o!==t)].slice(0,10)}}_folhaDeHoje(){let t=this._escritas;if(this.janela||!t||t.dia!==$e(new Date))return null;let e=t.ids.map(o=>this._page(o)).find(o=>o&&o.text.trim()&&!(this._block(o.block)||{archived:1}).archived);return["now","block"].includes(this._view().name)&&this._pad&&this._pad.page===(e||{}).id?null:e||null}_write(){if(this.janela){this._passoEntra(),this._setForm({step:"escrever",result:"",error:null,note:null});return}let t=this._form.target;this._closeSheet(),this._openPage(t,"new")}_focusSheetText(){this._cursorNo(".sheet textarea")}_pickFiles(t){let e=this.renderRoot.querySelector(t==="scan"?"#mm-scan":"#mm-photos");e&&(e.value="",e.click())}_releaseImages(){let t=this._form;if(t&&t.images)for(let e of t.images)e.url&&URL.revokeObjectURL(e.url)}_isHaAndroid(){return/Home Assistant\//.test(navigator.userAgent)&&/Android/.test(navigator.userAgent)}async _onFiles(t){let e=r=>r.type==="application/pdf"||/\.pdf$/i.test(r.name||""),a=[...t.target.files||[]].filter(r=>!r.type||r.type.startsWith("image/")||e(r)).slice(0,6);if(t.target.value="",a.some(e)&&(a=[a.find(e)]),!a.length)return this._sobraSai();this._sheet!=="new"&&await this._openNew("pick");let o=this._form.step==="review";this._setForm({step:"loading",error:null,loadingText:"Preparando as fotos\u2026",prevStep:o?"review":"pick"});let i=[];for(let r of a)if(e(r)){let{files:n}=await So([r]);n[0]&&i.push({mime:"application/pdf",data:n[0].data,url:"",pdf:!0,nome:n[0].nome})}else i.push(await ua(r));this._readImages(i,o)}_readImages(t,e){if(this._sheet!=="new"||!t.length)return;e||this._passoEntra();let a=e?[...this._form.images||[],...t]:(this._releaseImages(),t);this._setForm({step:"loading",images:a,prevStep:e?"review":"pick",loadingText:t.some(o=>o.pdf)?"Lendo o PDF com IA\u2026":t.length>1?`Lendo ${t.length} fotos com IA\u2026`:"Lendo a foto com IA\u2026"}),this._runExtract({images:t,appending:e})}async _runExtract({text:t,images:e,appending:a=!1}){let o=this._importToken=Date.now(),i=()=>o===this._importToken&&this._sheet==="new",r=a?(this._form.result||"").trim():"";try{let n=await this.api.extract({text:t,images:e?e.map(({data:c,mime:p})=>({data:c,mime:p})):void 0});if(!i())return;let l=(n.text||"").trim();if(!l){let c=t?"A IA n\xE3o devolveu nada para essa mensagem.":"N\xE3o consegui ler essa foto. Tente mais de perto e com boa luz.";a?this._setForm({step:"review",note:c}):this._setForm({step:t?"text":"pick",error:c});return}this._haptic("success"),this._setForm({step:"review",result:r?`${r}

${l}`:l,provider:n.provider||null,note:null,error:null})}catch(n){if(!i())return;if(t){this._setForm({step:"review",result:t.trim(),provider:"local",note:n.code==="grande"?n.message:"A IA n\xE3o respondeu, ent\xE3o mantive o texto como veio."});return}a?this._setForm({step:"review",note:n.message||"Algo deu errado"}):this._setForm({step:"pick",error:n.message||"Algo deu errado"})}}_readText(t){let e=(this._form.text||"").trim();if(!e){this._focusSheetText();return}if(t&&this._aiEff().ready){this._setForm({step:"loading",error:null,note:null,prevStep:this._form.heard?"voice":"text",loadingText:"Organizando com IA\u2026"}),this._runExtract({text:e});return}this._createFromText(e)}async _pasteClipboard(){try{let t=await navigator.clipboard.readText();if(!t)throw new Error("empty");this._setForm({text:t,result:"",error:null})}catch{this._focusSheetText(),this._showToast("Toque e segure no campo para colar")}}_createFromText(t,e=!1){let a=this._block(this._form.target)?this._form.target:this._defaultTarget();if(!a||!t.trim())return;if(this.janela)return this._janelaCriarFolha(a,t,e);let o=Date.now(),i={id:Ut(),block:a,text:t.trim(),times:[],created:o,updated:o};if(this._putPage(i),this._queueSave(i.id,0),e)return this._outroFolha(i.text);this._haptic("success"),this._closeSheet(),this._openPage(a,i.id),this._page(i.id).text===i.text&&this._showToast("Folha criada")}async _openCamera(t={}){let e=navigator.mediaDevices,a=!!t.chat,o=t.folha||null;if(!e||!e.getUserMedia){if(o)return this._escolherFotoDaFolha(o);if(a)return this._chatAttach("fotos");this._pickFiles("scan");return}let i=!a&&!o&&!!(this._form&&this._form.step==="review");this._cam={status:"starting",shots:[],torch:!1,torchOk:!1,appending:i,chat:a,folha:o,flash:0};try{history.pushState({...history.state||{},rvCam:!0},"")}catch{}try{let r=await e.getUserMedia({audio:!1,video:{facingMode:{ideal:"environment"},width:{ideal:1920},height:{ideal:1440}}});if(!this._cam){r.getTracks().forEach(p=>p.stop());return}this._stream=r;let n=r.getVideoTracks()[0],l=n&&n.getCapabilities?n.getCapabilities():{};this._cam={...this._cam,status:"live",torchOk:!!l.torch},await this.updateComplete;let c=this.renderRoot.querySelector(".cam video");c&&(c.srcObject=r,c.play().catch(()=>{}))}catch(r){if(!this._cam)return;let n=r&&(r.name==="NotAllowedError"||r.name==="SecurityError");this._cam={...this._cam,status:"error",error:n?"Sem permiss\xE3o para usar a c\xE2mera. Libere a c\xE2mera para o app do Home Assistant nas configura\xE7\xF5es do celular, ou escolha uma foto.":"N\xE3o consegui abrir a c\xE2mera. Voc\xEA pode escolher uma foto da galeria."}}}_stopStream(){this._stream&&this._stream.getTracks().forEach(t=>t.stop()),this._stream=null}_closeCamera(t=!1){if(!this._cam)return;this._stopStream();let e=this._cam.shots||[];if(!this._cam.used)for(let a of e)URL.revokeObjectURL(a.url);this._cam=null,t||this._popEntry("rvCam")}async _toggleTorch(){let t=this._stream&&this._stream.getVideoTracks()[0];if(!t)return;let e=!this._cam.torch;try{await t.applyConstraints({advanced:[{torch:e}]}),this._cam={...this._cam,torch:e}}catch{this._cam={...this._cam,torchOk:!1}}}async _shoot(){let t=this.renderRoot.querySelector(".cam video");if(!t||!t.videoWidth||!this._cam||this._cam.shots.length>=6)return;let e=this._cam.folha?Xs:1800,a=Math.min(1,e/Math.max(t.videoWidth,t.videoHeight)),o=document.createElement("canvas");o.width=Math.round(t.videoWidth*a),o.height=Math.round(t.videoHeight*a),o.getContext("2d").drawImage(t,0,0,o.width,o.height);let i=await new Promise(n=>o.toBlob(n,"image/jpeg",.86));if(!i||!this._cam)return;let r=await ua(i,e);this._haptic("light"),this._cam={...this._cam,shots:[...this._cam.shots,r],flash:Date.now()}}async _useShots(){if(!this._cam||!this._cam.shots.length)return;let t=this._cam.shots,e=this._cam.appending,{chat:a,folha:o}=this._cam;if(this._cam={...this._cam,used:!0},o)return this._closeCamera(),this._poeFotosNaFolha(t,o);if(!a&&!e&&this._sheet==="new"&&history.state&&history.state.rvCam&&!history.state.rvStep)return this._closeCamera(!0),this._passoEntra(!0),this._readImages(t,!1);if(this._closeCamera(),this._popping&&await this._popping,a)return this._chatAddShots(t);this._sheet!=="new"&&await this._openNew("pick"),this._readImages(t,e&&this._form.step==="review")}_cameraFallback(){let t=this._cam&&this._cam.appending;if(this._cam&&this._cam.folha){let{folha:e}=this._cam;return this._closeCamera(),this._escolherFotoDaFolha(e)}if(this._cam&&this._cam.chat)return this._closeCamera(),this._chatAttach("fotos");if(!t&&this._sheet==="new"&&history.state&&history.state.rvCam&&!history.state.rvStep){this._closeCamera(!0);try{history.replaceState({...history.state,rvCam:!1},""),this._sobra=!0}catch{}return this._pickFiles("scan")}this._closeCamera(),t&&this._form&&this._setForm({step:"review"}),this._pickFiles("scan")}render(){if(!this._ready)return d`<div class="root"><div class="app"><main><div class="boot-msg">${this._bootError?d`${m(this._bootError[0])}<span>${this._bootError[1]}</span>`:d`<span class="spin">${m("loader-circle")}</span><span>Abrindo o caderno…</span>`}</div></main></div></div>`;let t=this._view(),e=this._accent(),a=this._dark,o=this._accent(),i=`--rv-accent:${e.fill};--rv-accent-ink:${a?e.claro||e.fill:e.ink};--rv-accent-soft:${ks(e.fill,a?.18:.14)};--rv-accent-ink-light:${e.ink};--mm-cor-app:${o.fill};`;if(this.janela)return d`<div class="root" style=${i}>
        ${this._renderSheet()} ${this._renderToast()} ${this._renderCamera()} ${this._renderFoto()}
        <input id="mm-photos" class="sr" type="file" accept="image/*,application/pdf" ?multiple=${!this._isHaAndroid()} tabindex="-1" aria-hidden="true" @change=${n=>this._onFiles(n)} @cancel=${()=>this._sobraSai()} />
        <input id="mm-scan" class="sr" type="file" accept="image/*" capture="environment" tabindex="-1" aria-hidden="true" @change=${n=>this._onFiles(n)} @cancel=${()=>this._sobraSai()} />
      </div>`;let r;return t.name==="block"?r=this._renderBlock(t.id):t.name==="shelf"?r=this._renderShelf():t.name==="search"?r=this._renderSearch():t.name==="more"?r=this._renderMore():t.name==="config"?r=this._renderConfig():t.name==="categorias"?r=this._renderCategories():t.name==="graficos"?r=qr(this,m):t.name==="relatorio"?r=this._renderReport():t.name==="sobre"?r=this._renderAbout():r=this._dadosNaoAbriu()?d`<section class="page">${this._renderHead("Agora",null)}</section>`:this._renderNow(),d`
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
        ${this._renderSheet()} ${this._renderToast()} ${this._renderCamera()} ${this._renderFoto()}
        <input id="mm-photos" class="sr" type="file" accept="image/*,application/pdf" ?multiple=${!this._isHaAndroid()} tabindex="-1" aria-hidden="true" @change=${n=>this._onFiles(n)} @cancel=${()=>this._sobraSai()} />
        <input id="mm-scan" class="sr" type="file" accept="image/*" capture="environment" tabindex="-1" aria-hidden="true" @change=${n=>this._onFiles(n)} @cancel=${()=>this._sobraSai()} />
        <input id="mm-import" class="sr" type="file" multiple accept=".zip,.json,.txt,.md,application/zip,application/x-zip-compressed,application/json,text/plain,text/markdown" tabindex="-1" aria-hidden="true" @change=${n=>this._onImportFile(n)} />
      </div>
    `}_marca(t,e=!1){return d`<button type="button" class="${t} marca" tabindex="-1" aria-label="Ir para o Agora" title="Agora" @click=${()=>this._goTab("")}>${cl()}${e?g:d`Memor<span>IA</span>`}</button>`}_dobraLado(){let t=this._ladoCurto?"Abrir o menu":"Recolher o menu";return d`<button type="button" class="side-dobra" tabindex="-1" aria-label=${t} title=${t} @click=${()=>this._dobrarLado()}>${m(this._ladoCurto?"panel-left-open":"panel-left-close")}</button>`}_dobrarLado(){this._ladoCurto=!this._ladoCurto,Hp(this._ladoCurto),this.toggleAttribute("lado-curto",this._ladoCurto),this.updateComplete.then(()=>window.dispatchEvent(new Event("resize")))}_renderSide(t){let e=this._shelfWho(),a=this._blocks().filter(c=>this._ofWho(c,e)),o=(this._sideQ||"").trim(),i=o?a.filter(c=>Ya(c.name,o)||this._pagesOf(c.id).some(p=>Ya(xt(p.text),o))):a,r=t.name==="block"&&a.some(c=>c.id===t.id),n=t.name==="block"?r?"":"shelf":t.name==="graficos"?"graficos":t.name==="relatorio"?"relatorio":xa.includes(t.name)?"more":t.name,l=(c,p,h,u,f=0)=>d`<button class="side-link" data-caminho=${p||"/"} aria-current=${n===c?"page":"false"} aria-label=${f?this._nowLabel(f):g} @click=${()=>this._goTab(p)} title=${this._ladoCurto?h:g}>${m(u)}<span>${h}</span>${f?d`<span class="side-badge">${f>99?"99+":f}</span>`:g}</button>`;return d`<aside class="side" aria-label="Navegação">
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
              ${i.length?g:d`<p class="side-vazio">${Es}</p>`}
              ${Rt(i,c=>c.id,c=>d`<button class="side-list" data-resultado data-caminho=${`/bloco/${c.id}`} aria-current=${t.name==="block"&&t.id===c.id?"page":"false"} style=${this._cv(c)} @click=${()=>this._sideOpen(c.id)}>
                  <span class="side-tile">${m("notebook")}</span><span class="sl-name">${c.name}</span><span class="sl-num">${this._pagesOf(c.id).length||""}</span>
                </button>`)}
            </div>`:g}
      <div class="side-foot">MemorIA${this._version?` ${this._version}`:""}</div>
    </aside>`}_olharHaPath(){if(window.parent===window)return;let t=null;window.addEventListener("message",e=>{if(e.source!==window.parent||e.origin&&e.origin!==location.origin||!e.data||e.data.type!=="home-assistant/properties")return;let a=String(e.data.route&&e.data.route.path||"").replace(/\/+$/,"");if(a===t||(t=a,!a))return;let o=/^\/bloco\/([a-z0-9]+)$/i.exec(a);if(o)return this._sideOpen(o[1]);let i=/^\/novo\/([a-z_]{1,20})$/.exec(a);if(i)return this._abrirNovo(i[1]);let r=a==="/agora"?"":/^\/(blocos|buscar|mais|categorias|graficos|relatorio|sobre|config(\/(integracoes|dados|aparencia|opcoes))?)$/.test(a)?a:null;r!==null&&r!==this._path&&this._go(r)});try{window.parent.postMessage({type:"home-assistant/subscribe-properties"},"*")}catch{}}_abridorDe(t){switch(t){case"folha":return this.janela&&this.janela.equipamento?()=>this._folhaDoEquip(this.janela.equipamento,this.janela.nome):()=>this._openNew();case"bloco":return()=>this._openBlockSheet(null);case"categoria":return this._catsOn()?()=>this._openCategorySheet(null):null;default:return null}}_folhaDoEquip(t,e=""){let a=(this._data.blocks||[]).filter(r=>!r.archived&&(r.equips||[]).includes(t)),o=r=>Math.max(0,...this._data.pages.filter(n=>n.block===r.id).map(n=>n.updated||n.created||0)),i=a.sort((r,n)=>o(n)-o(r))[0];return i?this._openNew("pick",i.id):(this._janelaEst&&(this._janelaEst.depois="folha"),this._openBlockSheet(null,{name:e,equips:[t]}))}_abrirNovo(t){if(!this._ready){this._novoDepois=t;return}let e=this._abridorDe(t);e&&(this._closeSheet(),e())}async _janelaAbrir(){this._janelaEst||(this._janelaEst={tipo:this.janela.tipo,aberta:!1,fim:!1});let t=this._janelaEst;if(t.aberta||t.fim)return;let e=this._abridorDe(t.tipo);if(!e)return this._janelaFim({novo:"fechou",tipo:t.tipo,erro:"tipo"});t.aberta=!0;let a=this.janela.equipamento;a&&this._equipsOn()&&!this._invItems().some(o=>o.id===a)&&await Promise.race([this._refreshRooms(),new Promise(o=>setTimeout(o,4e3))]),await e(),await this.updateComplete,t.fim||Oo({novo:"pronto",tipo:t.tipo})}_janelaFim(t){let e=this._janelaEst||(this._janelaEst={tipo:this.janela.tipo,aberta:!1,fim:!1});e.fim||(e.fim=!0,Oo(t),this.requestUpdate())}_janelaAdicionou(t){this.janela&&Oo({novo:"adicionado",tipo:this.janela.tipo,...t?{nome:String(t).slice(0,80)}:{}})}_abriuOutro(t){this._haptic("success"),this._janelaAdicionou(t),this._guardaAbriu(),this.updateComplete.then(()=>{let e=this.renderRoot&&this.renderRoot.querySelector(".sheet");e&&(e.scrollTop=0)}),this._showToast("Adicionado. Pode adicionar o pr\xF3ximo.")}_janelaSalvou(t){this.janela&&this._janelaFim({novo:"salvo",tipo:this.janela.tipo,...t?{nome:String(t).slice(0,80)}:{}})}_outroFolha(t){let e=this._form.step==="escrever";this._releaseImages(),this._importToken=0;let a={text:"",images:[],result:"",provider:null,heard:null,error:null,note:null,busy:!1};!e&&history.state&&history.state.rvStep&&this._passo?(this._setForm(a),history.go(history.state.rvOver?-2:-1)):this._setForm({...a,step:e?"escrever":"pick"}),this._abriuOutro(Pt(xt(t))||"Folha")}async _janelaCriarFolha(t,e,a=!1){if(this._form.busy)return;this._setForm({busy:!0});let o=Date.now();try{for(let[i,{texto:r}]of Fe(e.trim()).entries()){let n=await this.api.savePage({id:Ut(),block:t,text:r,created:o+i});this._confirma(n),this._putPage(n)}if(a)return this._outroFolha(e.trim());this._haptic("success"),this._janelaSalvou(Pt(xt(e.trim()))||"Folha"),this._closeSheet()}catch(i){this._sheet==="new"&&this._setForm({busy:!1}),this._showToast(Ie("N\xE3o consegui salvar a folha",i))}}async _janelaFechar(){let t=this._janelaEst;if(!(!this.janela||t&&t.fim)){if(!t||!t.aberta||!this._sheet)return this._janelaFim({novo:"fechou",tipo:this.janela.tipo});if(this._sair&&this._mudou())return this._sairDescartar();this._cam&&this._closeCamera(),this._parentSheet&&await this._popEntry("rvSub"),this._fechar()}}_sideOpen(t){let e=this._view();e.name==="block"&&e.id===t||(this._closeSheet(),this._openAt={block:t,page:null},this._go(`/bloco/${t}`,e.name==="block"))}_renderNav(t){let e=(a,o,i,r,n=0)=>d`
      <button class="tab ${a.includes(t.name)?"on":""}" @click=${()=>this._goTab(o)} aria-label=${n?this._nowLabel(n):i}>${m(r)}<span>${i}</span>${n?d`<span class="badge">${n>99?"99+":n}</span>`:g}</button>
    `;return d`
      <nav>
        <div class="tabs">
          ${e(["now"],"","Agora","clock-3",this._openNow())} ${e(["search"],"/buscar","Folhas","file-text")}
          <button class="tab fab" @click=${()=>this._addHere(t)} aria-label=${this._addRotulo(t)} title=${this._addLabel(t)}>
            <span class="pill">${m("plus")}</span>
          </button>
          ${e(["shelf","block"],"/blocos","Blocos","library")} ${e(["more",...xa],"/mais","Mais","ellipsis")}
        </div>
        ${this._full&&this._wide?d`<button class="full-exit" @click=${()=>this._setFull(!1)}>${m("minimize")}<span>Sair da tela cheia</span></button>`:g}
      </nav>
    `}_renderAddTop(){let t=this._view();return d`<button class="btn nova add-top" aria-label=${this._addRotulo(t)} title=${this._addLabel(t)} @click=${()=>this._addHere(t)}>${m("plus")}Adicionar</button>`}_renderHead(t,e,a=!1,o=!1,i="",r=!1,n=g){let l=this._userName(),c=e&&e.extra?e:null;return d`<header class="brand-head">
      <div class="head-row"><p class="eyebrow">${this._marca("brand")}${l?d`<span class="sep"> · </span>Olá, ${l}`:""}</p><div class="top-acts">${this._renderChatBtn()}${this._renderMicBtn()}${r?this._renderFullBtn():g}${this._renderAddTop()}</div></div>
      ${a?d`<button class="uplink" @click=${()=>this._toMenu()}>${m("chevron-left")}Mais</button>`:g}
      ${n!==g?d`<div class="title-row"><h1 class="page-title ${o?"fit-title":""}"><span class="mais-ic page-ic" aria-hidden="true">${m(jl[i||t]||"notebook")}</span>${t}</h1>${n}</div>`:d`<h1 class="page-title ${o?"fit-title":""}"><span class="mais-ic page-ic" aria-hidden="true">${m(jl[i||t]||"notebook")}</span>${t}</h1>`}
      ${c?d`<p class="status"><span class="dot ${c.tone||""}" aria-hidden="true"></span><span>${c.text}</span>${c.extra||g}</p>`:g}
    </header>${(i||t)==="Agora"?this._dadosCard():g}`}_renderNowEmpty(t,e,a,o=!1){return d`<section class="page">
      ${this._renderHead("Agora",t,!1,!1,"",!0)}
      ${o?g:this._renderHojeNoAgora()}
      ${this._vazia(o?"notebook-pen":"calendar-clock",e,a,o)}
    </section>`}_vazia(t,e,a,o=!1,i=!1){return this._dadosNaoAbriu()?this._dadosCard():d`<div class="panel now-empty"><div class="empty"><div class="em-icon">${m(t)}</div><h3>${e}</h3>${a}</div></div>
      <div class="sheet-actions">
        ${o?this._administra()?d`<button class="btn outline" @click=${()=>this._pickImport()}>${m("upload")}Importar backup</button>`:g:d`<button class="btn outline" @click=${()=>this._goTab("/blocos")}>${m("library")}Ver blocos</button>`}
        ${i&&!o?d`<button class="btn nova" @click=${()=>this._openNew()}>${m("plus")}Adicionar</button>`:d`<button class="btn nova" @click=${()=>this._openBlockSheet(null)}>${m("plus")}Novo bloco</button>`}
      </div>`}_othersTimed(){let t=e=>(e.periods||[]).length||(e.times||[]).length||this._pagesOf(e.id).some(a=>(a.times||[]).length);return this._blocks().filter(e=>e.owner&&!this._mine(e)&&t(e))}_renderNow(){let{entries:t,min:e,cur:a}=this._slot(),o=this._pad,i=o?this._block(o.block):null;if(!i){if(!this._data.blocks.length)return this._dadosNaoAbriu()?this._renderNowEmpty(null,"Comece um bloco",Nl,!0):d`<section class="page">${this._renderHead("Agora",null,!1,!1,"",!0)}${fn(Wl,[["plus","Novo bloco",()=>this._openBlockSheet(null),"nova"],...this._administra()?[["upload","Importar backup",()=>this._pickImport()]]:[]])}</section>`;if(!this._blocks().some(f=>this._mine(f)))return this._renderNowEmpty(null,"Nada para agora",d`<p>Os blocos arquivados e os de outras pessoas ficam em Blocos.</p>`);if(t.length&&!a)return d`<section class="page">
          ${this._renderHead("Agora",null,!1,!1,"",!0)}
          ${this._renderTline(ss(t,e,Pl),null)}
          ${this._renderHojeNoAgora()}
          <div class="panel now-empty now-idle"><div class="empty"><div class="em-icon">${m("calendar-clock")}</div><h3>Nada agora</h3><p>Toque num horário para espiar.</p></div></div>
        </section>`;let p=ya(Ee(e,Xt(this._data))),h=this._othersTimed(),u=h.length===1?`${At(h[0].name,30)} \xE9 de ${h[0].owner}: s\xF3 abre no Agora de ${h[0].owner}.`:h.length?`Os blocos de outras pessoas (${h.slice(0,3).map(f=>At(f.name,24)).join(", ")}${h.length>3?"\u2026":""}) s\xF3 abrem no Agora delas.`:"";return this._renderNowEmpty({text:p.label,tone:"off"},"Nada com hor\xE1rio",d`<p>Um bloco ou uma folha com horário abre aqui sozinho. Escolha o horário no lápis do bloco, em Blocos, ou no ⋯ da folha.</p>${u?d`<p class="now-whose">${u}</p>`:g}`)}let r=ya(Ee(e,Xt(this._data))),n=ss(t,e,Pl),l=this._peek||a,c;return this._peek?c={text:`Espiando ${we(this._peek.min)}`,tone:"off",extra:d`<button class="text-btn now-btn" @click=${()=>this._backToNow()}>${m("clock-3")}Voltar para agora</button>`}:a?c=null:c={text:r.label,tone:"off"},d`
      <section class="page">
        ${this._renderHead(i.name,c,!1,!0,"Agora",!0)}
        ${this._renderTline(n,a)}
        ${this._renderHojeNoAgora()}
        ${l&&l.entries.length>1?d`<div class="switcher">
              ${l.entries.map(p=>{let h=this._block(p.block);if(!h)return g;let u=this._keyOf(this._pickIn(l))===this._keyOf(p);return d`<button class="pick list ${u?"on":""}" style=${this._cv(h)} @click=${()=>this._choose(p)}><span class="dot"></span><span>${h.name}${p.page?" \xB7 folha":""}</span></button>`})}
            </div>`:g}
        ${this._renderPad()}
      </section>
    `}_renderTline(t,e){let a=t.filter(o=>this._block(o.main.block));return a.length?d`<div class="tline" role="list" aria-label="Agora e a seguir" style="--n:${a.length}">
      ${a.map((o,i)=>{let r=this._block(o.main.block),n=e&&o.min===e.min&&!this._peek,l=this._peek&&this._peek.min===o.min,c=o.main.kind==="page"?"pin":o.main.kind==="period"?ya(o.main.period).icon:"clock";return d`${i?d`<span class="tseta" aria-hidden="true">${m("chevron-right")}</span>`:g}<button class="tchip ${n?"on":""} ${l?"peek":""}" role="listitem" style=${this._cv(r)} @click=${()=>this._peekAt(o)} aria-label="${we(o.min)} ${r.name}">
          ${m(c)}<b>${we(o.min)}</b><span class="dot"></span><span class="t-nome">${r.name}</span>${o.entries.length>1?d`<span class="t-mais">+${o.entries.length-1}</span>`:g}
        </button>`})}
    </div>`:g}_renderPad(t={}){let e=this._pad,a=e&&this._block(e.block);if(!a)return g;let o=this._pagesOf(a.id),i=e.page!=="new"?this._page(e.page):null,r=i?o.indexOf(i):o.length,n=o.length+(i?0:1),l=this._app("hand",!0),c=i&&r===o.length-1,p=i&&!(c&&!i.text.trim()),h=this._fullOn(),u=!!i&&(h||this._editing!==i.id&&(rs(i.text)||ps(i.text)||ra(i.text))),f=!h&&!!i&&this._editing===i.id,v=`Folha ${r+1} de ${n} do bloco ${a.name}`,$=this._spread(),w=this._roll(),y=$?this._splitOf(i,u):null,E=h&&!!i&&o.length>1,I=r>0||E?d`<button class="edge prev" @click=${()=>this._flip(-1)} aria-label=${r>0?"Folha anterior":"\xDAltima folha"}><span class="hint">${m("chevron-left")}</span></button>`:g,S=E?d`<button class="edge next" @click=${()=>this._flip(1)} aria-label=${c?"Primeira folha":"Pr\xF3xima folha"}><span class="hint">${m("chevron-right")}</span></button>`:p&&!h?d`<button class="edge next ${c?"new":""}" @click=${()=>this._flip(1)} aria-label=${c?"Virar para uma folha nova":"Pr\xF3xima folha"}><span class="hint">${m(c?"plus":"chevron-right")}</span></button>`:g,F=(P,tt,A,R)=>d`
      ${u?this._renderInkView(i,l,v,P,tt,A):g}
      <textarea
        class="ink ${l?"":"normal"} ${u?"behind":""} ${f&&ra(P)?"live":""}"
        data-size="off"
        data-part=${R}
        @scroll=${j=>this._syncMirror(j.target)}
        @selectionchange=${this._onCursor}
        .value=${Bi(P)}
        placeholder=${i||R==="r"?"":r===0?"Escreva a primeira folha deste bloco\u2026":"Folha nova. Escreva aqui\u2026"}
        spellcheck="true"
        aria-label=${R==="r"?`${v}, continua\xE7\xE3o`:v}
        @input=${j=>this._onInk(j)}
        @beforeinput=${j=>this._onBeforeInk(j)}
        @keydown=${j=>y&&this._inkKeys(j)}
        ?readonly=${h}
        tabindex=${h?"-1":"0"}
        @focus=${j=>h?j.target.blur():(this._editing=e.page,this._writing(!0))}
        @blur=${()=>{this._editing=null,this._wpop="",this._writing(!1),i&&this._saving.has(i.id)&&this._flushSave(i.id),setTimeout(()=>this._tick(),400)}}
      ></textarea>
      ${f&&ra(P)?this._renderMirror(P,l):g}
    `,N=this._renderLeafTop({created:i?i.created:null,times:i?i.times:[],num:r+1,total:n},!!i&&!h,!h,this._editing!=null&&this._editing===e.page),K=y?[d`<div class="leaf ${a.paper} left">
            ${N}${F(y.left,0,0,"l")}${this._renderMeasure(i,l,u)}${I}
          </div>`,d`<div class="leaf ${a.paper} right">
            <div class="leaf-top"></div>
            ${y.right!=null?F(y.right,y.left.length+1,y.L,"r"):d`<div class="ink blank" @click=${()=>!h&&this._inkReady()}></div>`}${S}
          </div>`]:[d`<div class="leaf ${a.paper} ${w?"on":""}" data-pid=${i?i.id:"new"}>
            ${N}${F(i?i.text:"",0,0,"")}${w?g:d`${I}${S}`}
          </div>`];if(w){let P=t.tall?o:i?[i]:[],tt=(A,R)=>d`<div class="leaf ${a.paper}" data-pid=${A.id}>
        ${this._renderLeafTop({created:A.created,times:A.times,num:R+1,total:o.length+(i?0:1)},!0,!1,!1,A.id)}
        <div class="ink ink-view still ${l?"":"normal"}" role="button" tabindex="0" aria-label=${`Folha ${R+1} de ${o.length} do bloco ${a.name}`}
          @click=${j=>!j.target.closest("a")&&this._rollOpen(a.id,A.id)}
          @keydown=${j=>(Vt(j)||j.key===" ")&&(j.preventDefault(),this._rollOpen(a.id,A.id))}>${this._inkParts(A.text)}</div>
      </div>`;return d`<div class="pad roll ${t.tall?"tall":""}" style=${this._cv(a)}>
        ${P.map((A,R)=>i&&A.id===i.id?K[0]:tt(A,t.tall?R:r))}
        ${i?g:K[0]}
        ${t.tall&&i&&!h?d`<button class="btn nova roll-new" @click=${()=>this._openPage(a.id,"new")}>${m("plus")}Nova folha</button>`:g}
      </div>`}return d`
      <div class="pad ${t.tall?"tall":""} ${$?"spread":""}" style=${this._cv(a)} @touchstart=${P=>this._touchStart(P)} @touchend=${P=>this._touchEnd(P)}>
        <div class="pad-cover"></div>
        <div class="pad-stack"></div>
        ${K}
        <div class="spiral" aria-hidden="true">${Tp}</div>
        ${this._turn&&!$?d`<div class="turn ${this._turn.dir}" aria-hidden="true">
              <div class="face front leaf ${this._turn.snap.paper}">
                ${this._renderLeafTop(this._turn.snap,!1)}
                <div class="ink ${l?"":"normal"}">${this._inkParts(this._turn.snap.text)}</div>
              </div>
              <div class="face back"></div>
              <div class="shade"></div>
            </div>`:g}
      </div>
    `}_splitOf(t,e){let a=(t?t.text:"").split(`
`),o=`${t?t.id:"new"}|${e?"v":"e"}`,i=this._split&&this._split.key.split("|")[0]===o.split("|")[0],r=Math.min(a.length,i?Math.max(1,this._split.L):Rl);return{key:o,L:r,left:a.slice(0,r).join(`
`),right:r<a.length?a.slice(r).join(`
`):null}}_renderMeasure(t,e,a){let o=(t?t.text:"").split(`
`,Rl);return d`<div class="ink measure ${a?"ink-view":""} ${e?"":"normal"}" aria-hidden="true">${o.map((i,r)=>d`<span class="ln">${a?this._inkParts(i):i}\u200b</span>${r<o.length-1?`
`:""}`)}</div>`}_rollOpen(t,e){let a=this.renderRoot.querySelector("main"),o=a?a.scrollTop:0;this._setPad({block:t,page:e}),this.updateComplete.then(()=>a&&(a.scrollTop=o))}_fitPad(){let t=this.renderRoot,e=t&&t.querySelector&&t.querySelector("main"),a=e&&e.querySelector(".pad");if(!a)return;let o=a.closest(".page"),i=a.style.getPropertyValue("--page-h");if(this._view().name!=="block"||this._fullOn()||this._roll()||!o){i&&a.style.removeProperty("--page-h");return}let r=getComputedStyle(e),n=o.offsetHeight-a.querySelector(".leaf").offsetHeight+(parseFloat(r.paddingTop)||0)+(parseFloat(r.paddingBottom)||0),l=`${Math.max(170,Math.floor(e.clientHeight-n-1))}px`;l!==i&&a.style.setProperty("--page-h",l)}_measureSplit(){let t=this.renderRoot.querySelector(".pad.spread .leaf.left"),e=t&&t.querySelector(".measure"),a=this._pad;if(!e||!a)return;let o=t.querySelector(".ink-view:not(.measure)")||t.querySelector("textarea.ink"),i=a.page!=="new"?this._page(a.page):null,r=!!o&&o.classList.contains("ink-view"),n=`${i?i.id:"new"}|${r?"v":"e"}`,l=o.getBoundingClientRect().top+o.clientHeight+.5,c=[...e.querySelectorAll(".ln")],p=0;for(let y of c){let E=y.getClientRects();if((E.length?E[E.length-1].bottom:0)>l)break;p++}if(p=Math.max(1,p),!this._split||this._split.key!==n||this._split.L!==p){this._split={key:n,L:p},this.requestUpdate();return}let h=this._caretAbs;if(this._caretAbs=null,h==null)return;let u=[...this.renderRoot.querySelectorAll(".pad.spread textarea.ink")],f=this.renderRoot.activeElement;if(!u.length||f&&!u.includes(f))return;let v=u[0],$=h<=v.value.length||u.length<2?v:u[1],w=$===v?Math.min(h,v.value.length):Math.min(h-v.value.length-1,$.value.length);this.renderRoot.activeElement!==$&&$.focus({preventScroll:!0}),($.selectionStart!==w||$.selectionEnd!==w)&&$.setSelectionRange(w,w),$!==v&&this._scrollToCaret($,w)}_spreadText(){let t=[...this.renderRoot.querySelectorAll(".pad.spread textarea.ink")];return t.length?t.map(e=>e.value).join(`
`):null}_absOf(t,e){if(t.dataset.part!=="r")return e;let a=this.renderRoot.querySelector('.pad.spread textarea.ink[data-part="l"]');return(a?a.value.length+1:0)+e}_inkKeys(t){let e=t.target,a=[...this.renderRoot.querySelectorAll(".pad.spread textarea.ink")];if(a.length<2||t.altKey||t.ctrlKey||t.metaKey||t.shiftKey)return;let[o,i]=a,r=e.selectionStart;if(r!==e.selectionEnd)return;let n=(l,c)=>{t.preventDefault(),l.focus({preventScroll:!0}),l.setSelectionRange(c,c),l===i&&this._scrollToCaret(i,c)};if(e===o){let l=o.value.lastIndexOf(`
`)+1;if(t.key==="ArrowRight"&&r===o.value.length)return n(i,0);if(t.key==="ArrowDown"&&r>=l)return n(i,Math.min(r-l,i.value.split(`
`)[0].length));if(t.key==="Delete"&&r===o.value.length)return t.preventDefault(),this._inkPutAbs(`${o.value}${i.value}`,r)}else{let l=i.value.indexOf(`
`)<0?i.value.length:i.value.indexOf(`
`),c=o.value.lastIndexOf(`
`)+1;if(t.key==="ArrowLeft"&&r===0)return n(o,o.value.length);if(t.key==="ArrowUp"&&r<=l)return n(o,Math.min(c+r,o.value.length));if(t.key==="Backspace"&&r===0)return t.preventDefault(),this._inkPutAbs(`${o.value}${i.value}`,o.value.length)}}_inkPutAbs(t,e){this._caretAbs=e,this._onInkText(t),this.requestUpdate()}_inkParts(t,e=!1,a=null,o=null,i=0,r=0){if(!rs(t)&&!ps(t)&&!ra(t))return i?d`<span data-o=${i}>${t}</span>`:t;let n=(u,f)=>Te(u,f).map(v=>v.bold||v.big||v.color?d`<span data-o=${v.start} class="fmt ${v.bold?"b":""} ${v.big?"big":""} ${v.color?`c-${v.color}`:""}">${v.text}</span>`:d`<span data-o=${v.start}>${v.text}</span>`),l=(u,f)=>Wa(u).map(v=>v.type==="foto"?this._fotoNaFolha(v.id,f+v.start,e):v.type==="link"?d`<a class="lnk" href=${v.url} target="_blank" rel="noopener noreferrer" title=${v.url} tabindex=${e?"0":"-1"} @click=${$=>this._openLink($,v.url)}>${m("link")}<span>${v.label}</span></a>`:n(v.text,f+v.start)),c=[],p=i,h=String(t).split(`
`);return h.forEach((u,f)=>{let v=St(u);if(!v)c.push(l(u,p));else{let $=u.slice(v.len),w=o&&o.has($.replace(/\s+/g," ").trim())?!v.done:v.done,y=E=>{E.stopPropagation(),a&&a(f+r)};c.push(d`<span class="chk-line ${w?"done":""}"><span data-o=${p}>${v.indent}</span><button class="chk" role="checkbox" aria-checked=${w?"true":"false"} aria-label=${`${w?"Desmarcar":"Marcar como feito"}: ${$.trim()||"item"}`} tabindex=${e?"0":"-1"} @click=${y}>${m("check")}</button>${l($,p+v.len)}</span>`)}f<h.length-1&&c.push(d`<span data-o=${p+u.length}>\n</span>`),p+=u.length+1}),c}_renderMirror(t,e){return d`<div class="ink ink-mirror ${e?"":"normal"}" aria-hidden="true">${this._renderRuns(t)}</div>`}_renderRuns(t){let e=0;return d`${ia(t).map(a=>{let o=e;return e+=a.text.length,d`<span data-o=${o} class="${a.mark?"mk":""} ${a.bold?"lb":""} ${a.big&&!a.mark?"lg":""} ${a.color?`lc c-${a.color}`:""}">${a.text}</span>`})}${/\n$/.test(t)?" ":""}`}_syncMirror(t){let e=t&&t.parentElement&&t.parentElement.querySelector(".ink-mirror");e&&e.scrollTop!==t.scrollTop&&(e.scrollTop=t.scrollTop)}_codigos(t){let e=t&&t.parentElement&&t.parentElement.querySelector(".ink-mirror");if(!e)return;let a=er(t.value,t.selectionStart,t.selectionEnd);[...e.children].forEach((o,i)=>o.toggleAttribute("data-no",a.has(i)))}_renderInkView(t,e,a,o=t.text,i=0,r=0){let n=this._view().name==="now",l=n?c=>this._markLine(t,c):c=>this._tickLine(t.id,c);return d`<div class="ink ink-view ${e?"":"normal"}" data-escrever role="textbox" aria-readonly="true" aria-label=${a} tabindex="0" @click=${c=>this._editFromView(c,t)} @keydown=${c=>Vt(c)&&!c.target.closest("a, .chk")&&this._editFromView(c,t)}>${this._inkParts(o,!0,l,n?this._marksOf(t.id):null,i,r)}</div>`}_occ(){let{cur:t}=this._slot(),e=this._peek||t;return e?Qi(e.min,new Date(this._now),!!t&&e.min===t.min):""}_marksOf(t){let e=(this._data.marks||{})[t],a=this._occ();return new Set(a&&e&&e.at===a?e.lines:[])}async _markLine(t,e){let a=String(t.text||"").split(`
`)[e]||"",o=St(a),i=o?a.slice(o.len).replace(/\s+/g," ").trim():"",r=this._occ();if(!i||!r)return;let n=this._marksOf(t.id),l=!n.has(i);l?n.add(i):n.delete(i);let c=[...n];this._haptic("light");let p=this._data.marks||{},h={...p};c.length?h[t.id]={at:r,lines:c}:delete h[t.id],this._data={...this._data,marks:h};try{await this.api.markLine(t.id,r,i,l)}catch(u){this._data={...this._data,marks:p},this._showToast(`N\xE3o consegui marcar: ${u.message}`)}}_openLink(t,e){t.stopPropagation(),this._haptic("light"),t.currentTarget.href||(t.preventDefault(),window.open(e,"_blank","noopener"))}_offsetAt(t,e){let a=this.renderRoot,o=null,i=0;try{if(t.clientX||t.clientY){if(document.caretPositionFromPoint){let l=document.caretPositionFromPoint(t.clientX,t.clientY,{shadowRoots:[a]});l&&({offsetNode:o,offset:i}=l)}else if(document.caretRangeFromPoint){let l=document.caretRangeFromPoint(t.clientX,t.clientY);l&&({startContainer:o,startOffset:i}=l)}}}catch{o=null}let r=o&&(o.nodeType===3?o.parentElement:o);if(r&&r.dataset&&r.dataset.o!=null&&o.nodeType===3)return Math.min(e.text.length,Number(r.dataset.o)+i);let n=t.target&&t.target.closest&&t.target.closest("[data-o]");return n?Math.min(e.text.length,Number(n.dataset.o)+n.textContent.length):e.text.length}_inkReady(){let t=[...this.renderRoot.querySelectorAll(".pad textarea.ink")];if(!t.length)return null;let e=t.find(o=>o===this.renderRoot.activeElement);if(e)return e;let a=t[t.length-1];return a.focus({preventScroll:!0}),a.setSelectionRange(a.value.length,a.value.length),a}_inkSet(t,e,a){t.value=e,t.setSelectionRange(a,a),t.dispatchEvent(new Event("input",{bubbles:!0,composed:!0})),this.updateComplete.then(()=>this._scrollToCaret(t,a))}_inkCheck(){let t=[...this.renderRoot.querySelectorAll(".pad textarea.ink")].includes(this.renderRoot.activeElement),e=this._inkReady();if(!e)return;this._haptic("light");let a=e.value;if(!t&&a.trim()&&!/\n[ \t]*$/.test(a)){let c=`${/\n$/.test(a)||!a?"":`
`}${de} `;return this._inkSet(e,a+c,a.length+c.length)}let o=e.selectionStart,i=a.lastIndexOf(`
`,o-1)+1,r=St(a.slice(i));if(r)return this._inkSet(e,a.slice(0,i)+r.indent+a.slice(i+r.len),Math.max(i+r.indent.length,o-(r.len-r.indent.length)));let n=/^[ \t]*/.exec(a.slice(i))[0],l=i+n.length;this._inkSet(e,`${a.slice(0,l)}${de} ${a.slice(l)}`,o+2)}_onBeforeInk(t){if(t.inputType!=="insertLineBreak"&&t.inputType!=="insertParagraph"&&!(t.inputType==="insertText"&&t.data===`
`))return;let e=t.target,a=e.value,o=e.selectionStart;if(o!==e.selectionEnd)return;let i=a.lastIndexOf(`
`,o-1)+1,r=St(a.slice(i));if(!r||o<i+r.len)return;let n=a.indexOf(`
`,o);if(n<0&&(n=a.length),t.preventDefault(),!a.slice(i+r.len,n).trim())return this._inkSet(e,a.slice(0,i)+r.indent+a.slice(n),i+r.indent.length);let l=`
${r.indent}${de} `;this._inkSet(e,a.slice(0,o)+l+a.slice(o),o+l.length)}_inkDone(){let t=[...this.renderRoot.querySelectorAll(".pad textarea.ink")].find(e=>e===this.renderRoot.activeElement)||this.renderRoot.querySelector("textarea.ink");t&&(this._haptic("light"),t.blur())}_editFromView(t,e){if(t.target.closest&&t.target.closest("a, .chk, .foto-folha")||this._fullOn())return;let a=this._offsetAt(t,e),o=[...this.renderRoot.querySelectorAll(".pad textarea.ink")];if(!o.length)return;let i=o.length>1&&a>o[0].value.length,r=i?o[1]:o[0],n=i?a-o[0].value.length-1:a;(o.length>1||this._spread())&&(this._caretAbs=a),r.focus({preventScroll:!0}),r.setSelectionRange(n,n),this.updateComplete.then(()=>{this.renderRoot.activeElement===r&&(r.setSelectionRange(n,n),this._scrollToCaret(r,n))})}_scrollToCaret(t,e){let a=this._caretY(t,e);(a<t.scrollTop||a>t.scrollTop+t.clientHeight-40)&&(t.scrollTop=Math.max(0,a-t.clientHeight/3))}_caretY(t,e){let a=getComputedStyle(t);if(e>=t.value.length)return t.scrollHeight-parseFloat(a.paddingBottom)-parseFloat(a.lineHeight);let o=document.createElement("div");for(let n of["fontFamily","fontSize","fontWeight","lineHeight","letterSpacing","paddingTop","paddingRight","paddingBottom","paddingLeft"])o.style[n]=a[n];Object.assign(o.style,{position:"absolute",visibility:"hidden",left:"-9999px",top:"0",width:`${t.clientWidth}px`,whiteSpace:"pre-wrap",overflowWrap:"anywhere",boxSizing:"border-box"}),o.textContent=t.value.slice(0,e);let i=document.createElement("span");i.textContent="\u200B",o.appendChild(i),this.renderRoot.appendChild(o);let r=i.offsetTop;return o.remove(),r}_renderLeafTop(t,e,a=!1,o=!1,i=null){let r=n=>n.preventDefault();return d`<div class="leaf-top">
      <span class="when">${t.created?io(t.created,new Date(this._now)):"folha nova"}</span>
      ${(t.times||[]).length?d`<span class="pin">${m("clock")}${t.times.join(" \xB7 ")}</span>`:g}
      <span class="num">${t.num}/${t.total}</span>
      ${e?d`<button class="icon-btn" @click=${()=>this._openPageMenu(i)} aria-label="Opções da folha">${m("ellipsis")}</button>`:d`<span class="icon-btn ghost"></span>`}
    </div>`}_renderWriteBar(){let t=i=>{i.preventDefault();let r=this.renderRoot.querySelector("textarea.ink");r&&(this._selDown={s:r.selectionStart,e:r.selectionEnd,v:r.value})},e=this._wpop||"",a=i=>{this._haptic("light"),this._wpop=e===i?"":i,this.requestUpdate()},o=(i,r,n,l)=>d`<button type="button" class="wbtn ${l?"on":""}" @pointerdown=${t} @mousedown=${t} @click=${n} aria-label=${i} title=${i} aria-expanded=${l==null?g:l?"true":"false"}>${m(r)}</button>`;return d`<nav class="write" aria-label="Escrever">
      ${e==="cor"?d`<div class="wpop" role="toolbar" aria-label="Cor">
            ${ye.map(i=>{let r=bt(i),n=r?r.label:i;return d`<button type="button" class="fmt-c c-${i}" @pointerdown=${t} @mousedown=${t} @click=${()=>this._inkFormat(i)} aria-label=${n} title=${n}><span></span></button>`})}
            <button type="button" class="fmt-x" @pointerdown=${t} @mousedown=${t} @click=${()=>this._inkFormat("sem-cor")} aria-label="Sem cor" title="Sem cor">${m("eraser")}</button>
          </div>`:g}
      ${e==="emoji"?d`<div class="wpop emojis" role="toolbar" aria-label="Emoji">
            ${this._emojis().map(i=>d`<button type="button" class="emo" @pointerdown=${t} @mousedown=${t} @click=${()=>this._inkEmoji(i)} aria-label=${i}>${i}</button>`)}
          </div>`:g}
      ${e==="foto"?d`<div class="wpop" role="toolbar" aria-label="Foto">
            <button type="button" class="btn outline" @pointerdown=${t} @mousedown=${t} @click=${()=>this._tirarFotoDaFolha()}>${m("camera")}Tirar foto</button>
            <button type="button" class="btn outline" @pointerdown=${t} @mousedown=${t} @click=${()=>this._escolherFotoDaFolha()}>${m("images")}Escolher foto</button>
          </div>`:g}
      <div class="wtools">
        ${o("Caixa de marcar","square-check",()=>this._inkCheck())}
        ${o("Negrito","bold",()=>this._inkFormat("negrito"))}
        ${o("Maior","a-arrow-up",()=>this._inkFormat("maior"))}
        ${o("Cor","palette",()=>a("cor"),e==="cor")}
        ${o("Emoji","smile",()=>a("emoji"),e==="emoji")}
        ${o("Foto","camera",()=>a("foto"),e==="foto")}
        <button type="button" class="ink-done" @pointerdown=${t} @mousedown=${t} @click=${()=>this._inkDone()}>${m("check")}Pronto</button>
      </div>
    </nav>`}_emojis(){let t=(lt.get(ri,[])||[]).filter(e=>typeof e=="string"&&e.length<=16);return[...new Set([...t,...zp])].slice(0,24)}_inkEmoji(t){let e=this._inkReady();if(!e)return;this._haptic("light");let a=e.selectionStart,o=e.selectionEnd;this._inkSet(e,e.value.slice(0,a)+t+e.value.slice(o),a+t.length),lt.set(ri,[t,...(lt.get(ri,[])||[]).filter(i=>i!==t)].slice(0,8))}_writing(t){clearInterval(this._kbTimer),this.toggleAttribute("writing",t);let e=()=>this._fitPad();if(!t){let o=this._kb;this._kb=0,this.style.removeProperty("--kb"),o&&e();return}let a=()=>{let o=Ip();o!==(this._kb||0)&&(this._kb=o,o?this.style.setProperty("--kb",`${o}px`):this.style.removeProperty("--kb"),e())};a(),this._kbTimer=setInterval(a,250)}_inkFormat(t){let e=this._inkReady();if(!e)return;this._haptic("light");let a=e.selectionStart,o=e.selectionEnd,i=this._selDown;this._selDown=null,a===o&&i&&i.s!==i.e&&i.v===e.value&&([a,o]=[i.s,i.e]);let r=a===o?ar(e.value,a,t):qe(e.value,a,o,t);(ye.includes(t)||t==="sem-cor")&&(this._wpop="",this.requestUpdate()),r.text!==e.value&&(e.value=r.text,e.setSelectionRange(r.s,r.e),e.dispatchEvent(new Event("input",{bubbles:!0,composed:!0})))}_shelfCat(){return this._catEscolhida(Be,this._vistos(this._shelfWho()))}_catEscolhida(t,e){if(!this._catsOn())return"";let a=lt.get(t,"")||"";return a==="sem"?this._cats().length&&this._allBlocks().some(o=>!this._cat(o.category))?"sem":"":this._catsFiltro(e).some(o=>o.id===a)?a:""}_vistos(t,e=!1){return this._allBlocks().filter(a=>(e||!a.archived)&&this._ofWho(a,t))}_catsFiltro(t){return this._catsOn()?this._cats().filter(e=>!e.inactive||t.some(a=>a.category===e.id)):[]}_catNome(t){return(this._catsOn()&&this._cat(t.category)||{}).name||""}_setShelfCat(t,e=Be){this._haptic("light"),lt.set(e,t),this.requestUpdate()}_renderCatChips(t,e,a){if(!t.length)return g;let o=this._allBlocks().some(r=>!this._cat(r.category)),i=(r,n,l=null,c="")=>d`<button class="pick ${l?"list":""} ${e===r?"on":""}" style=${l?zt(bt(l.color)||bt("grafite"),this._dark):""} aria-pressed=${e===r?"true":"false"} @click=${()=>this._setShelfCat(r,a)}>${l?d`<span class="dot"></span>`:m(c)}<span>${n}</span></button>`;return d`<div class="field"><span class="flabel" id="filtro-cat">${m("tag","lbl-ic")}Categoria</span><div class="chip-row cat-filter" role="group" aria-labelledby="filtro-cat"><div class="chip-track">
        ${i("","Todas",null,"layers")} ${t.map(r=>i(r.id,r.name,r))} ${o?i("sem","Sem categoria",null,"x"):g}
      </div></div></div>`}_whoNames(){let t=[],e=a=>a&&!t.some(o=>Ct(o,a))&&t.push(a);e(this._me());for(let a of this._people||[])e(a);for(let a of this._allBlocks())e(oa(a.owner||""));return t}_whoOn(){return this._ownersOn()&&(this._whoNames().length>1||this._allBlocks().some(t=>t.owner))}_novoDono(){if(!this._whoOn()||this._view().name!=="shelf")return"";let t=lt.get(_a,"")||"";return t&&t!=="*"&&this._whoNames().find(e=>Ct(e,t))||""}_shelfWho(t=_a){if(!this._whoOn())return"*";let e=lt.get(t,"")||"";if(e==="*")return"*";let a=e&&this._whoNames().find(o=>Ct(o,e));return a||this._me()||"*"}_setShelfWho(t,e=_a){this._haptic("light"),lt.set(e,t===this._me()?"":t),this.requestUpdate()}_ofWho(t,e){return e==="*"||!t.owner||Ct(t.owner,e)}_renderWhoChips(t,e){return this._whoOn()?this._whoField([...this._whoNames().map(a=>[a,a,"user-round",this._pessoaCor(a)]),["*","Todos","users",""]],t,a=>this._setShelfWho(a,e)):g}_whoField(t,e,a){return d`<div class="field"><span class="flabel" id="filtro-quem">${m("user-round","lbl-ic")}De quem é</span><div class="chip-row who-filter" role="radiogroup" aria-labelledby="filtro-quem"><div class="chip-track">
      ${t.map(([o,i,r,n])=>{let l=Ct(o,e);return d`<button class="pick ${n?"list":""} ${l?"on":""}" style=${n} role="radio" aria-checked=${l?"true":"false"} @click=${()=>a(o)}>${n?d`<span class="dot"></span>`:m(r)}<span>${i}</span></button>`})}
    </div></div></div>`}_renderArquivados(t,e){return d`<div class="chip-row search-opts"><button class="pick ${t?"on":""}" aria-pressed=${t?"true":"false"} @click=${e}>${m("archive")}<span>Incluir arquivados</span></button></div>`}_shelfList(){return lt.get(zl,"")==="lista"}_setShelfView(t){t!==this._shelfList()&&(this._haptic("light"),this._sel&&this._selEnd(),lt.set(zl,t?"lista":""),this.requestUpdate())}_renderShelf(){let t=this._allBlocks();if(!t.length)return d`<section class="page">${this._renderHead("Blocos",null)}${this._vazia("notebook-pen","Comece um bloco",Nl,!0)}</section>`;let e=this._shelfCat(),a=this._shelfWho(),o=this._catsFiltro(this._vistos(a)),i=S=>this._casa("blocos",S.name,this._catNome(S),this._owner(S)||""),r=S=>this._ofWho(S,a)&&(!e||(e==="sem"?!this._cat(S.category):S.category===e))&&i(S),n=this._blocks().filter(r),l=t.filter(S=>S.archived&&r(S)).sort((S,F)=>F.archived-S.archived),c=new Set(n.map(S=>S.id)),p=os(this._schedule().filter(S=>c.has(S.block))),h=this._shelfList(),u=h&&!!this._sel,f=this._archOpen?[...n,...l]:n,v=(lt.get(Ro,[])||[]).includes("seu-dia"),{min:$,cur:w}=this._slot(),y=this._shelfAgrupar(),E=this._shelfComo(y),I=d`<button type="button" class="dobrar-tudo" data-cabecas=".shelf-grp > .grp-h" data-escopo=".page" data-min="1" hidden></button>`;return d`
      <section class="page">
        ${this._renderHead("Blocos",null)}
        ${this._buscaCampo("blocos","Procurar bloco",!n.length&&!l.length,I)}
        ${""}
        <div class="panel alto-lista busca">
          ${this._whoOn()||o.length?this._renderFiltros("blocos-filtros",Pp,this._filtrosVal(a,e)||"Todos os blocos",d`${this._renderWhoChips(a,_a)}${this._renderCatChips(o,e,Be)}`):g}
          ${this._renderAgrupar(y,E)}
        </div>
        ${h&&(u||n.length)?this._renderSelHead(f,n.length):g}
        ${this._renderShelfGroups(n,E)}
        ${l.length?this._renderArchived(l):g}
        ${!n.length&&!l.length&&!this._buscando("blocos")?this._semBlocos("Nenhum bloco com esses filtros.","Limpar filtros","x",{[_a]:"*",[Be]:""}):g}
        ${""}
        ${p.length&&!u?d`<section class="shelf-grp seu-dia ${v?"shut":""}" data-grupo="seu-dia">
              <button type="button" class="grp-h" tabindex="-1" aria-expanded=${v?"false":"true"} @click=${S=>this._dobraGrupo(Ro,"seu-dia",S.currentTarget)}><span class="tile">${m("calendar-clock")}</span><span class="grp-t"><b>Seu dia</b><span class="grp-n">${it(p.reduce((S,F)=>S+F.entries.length,0),"hor\xE1rio","hor\xE1rios")}</span></span>${m("chevron-down","seta")}</button>
              ${v?g:d`<div class="dia-linhas">${p.map(S=>S.entries.map(F=>{let N=this._block(F.block);if(!N)return g;let K=F.page?this._page(F.page):null,P=F.kind==="period"?`${ya(F.period).label}`:F.kind==="page"?`Folha: ${At(Pt(xt(K&&K.text))||"em branco",34)}`:"Hor\xE1rio fixo",tt=!!w&&w.min===S.min,A=!tt&&S.min<$;return d`<button class="day-row ${tt?"on":""} ${A?"passou":""}" style=${this._cv(N)} @click=${()=>this._openPage(N.id,F.page||null)}>
                    <b>${we(F.min)}</b><span class="dot"></span>
                    <span class="grow"><span class="label">${N.name}</span><span class="hint">${P}</span></span>
                    ${tt?d`<span class="now-tag">agora</span>`:A?d`<span class="feito" aria-label="Já passou">${m("check")}</span>`:m("chevron-right")}
                  </button>`}))}</div>`}
            </section>`:g}
        ${u?this._renderSelBar(f):g}
      </section>
    `}_dobraGrupo(t,e,a){let o=new Set(lt.get(t,[])||[]);o.delete(e)||o.add(e),lt.set(t,[...o]),window.semPular.segurar(a),this.requestUpdate()}_shelfAgrupar(){return[...this._catsOn()&&this._cats().length?[["cat","Categoria","tag"]]:[],...this._whoOn()?[["quem","De quem \xE9","user-round"]]:[],...this._invAgrupar(),["hora","Hor\xE1rio","clock"],["nenhum","Nenhum","layout-grid"]]}_invAgrupar(){return[...this._roomsOn()&&this._invRooms().length?[["comodo","C\xF4modo","door-open"]]:[],...this._equipsOn()&&this._invItems().length?[["equip","Equipamento","package"]]:[]]}_shelfComo(t=this._shelfAgrupar()){let e=lt.get(Il,"")||"",a=t.some(([o])=>o===e)?e:t[0][0];return a==="nenhum"?"":a}_renderAgrupar(t,e){let a=e||"nenhum",o=t.length>1,i=this._shelfList(),r=c=>{this._haptic("light"),lt.set(Il,c),this.requestUpdate()},n=(c,p,h,u,f,v)=>{let $=ma(lt.get(p));return d`<div class="agrupar ${$?"fechado":""}">
        <button type="button" class="agrupar-l" id=${c} tabindex="-1" aria-expanded=${$?"false":"true"} @click=${()=>(lt.set(p,!$),this.requestUpdate())}>${m(h,"lbl-ic")}<span>${u}</span>${$?d`<span class="agrupar-val">· ${f}</span>`:g}${m("chevron-down","seta")}</button>
        ${$?g:v(c)}
      </div>`},l=[[!1,"Capas","layout-grid"],[!0,"Lista","list"]];return d`${o?n("blocos-agrupar",Dp,"layers","Agrupar por",(t.find(([c])=>c===a)||t[0])[1],c=>d`<div class="seg agrupar-seg" role="radiogroup" aria-labelledby=${c} style="--n:${t.length}">
            ${t.map(([p,h,u])=>d`<button type="button" class=${a===p?"on":""} role="radio" aria-checked=${a===p?"true":"false"} @click=${()=>r(p)}>${m(u)}<span>${h}</span></button>`)}
          </div>`):g}
      ${n("blocos-ver",Fp,"layout-grid","Ver como",i?"Lista":"Capas",c=>d`<div class="seg agrupar-seg ver-seg" role="radiogroup" aria-labelledby=${c} style="--n:2">
          ${l.map(([p,h,u])=>d`<button type="button" class=${i===p?"on":""} role="radio" aria-checked=${i===p?"true":"false"} @click=${()=>this._setShelfView(p)}>${m(u)}<span>${h}</span></button>`)}
        </div>`)}`}_shelfGroups(t,e){if(!e)return t.length?[{k:"",nome:"Blocos",ic:"notebook",blocks:t}]:[];let a=new Map,o=(r,n)=>(a.has(r)?a.get(r):a.set(r,[]).get(r)).push(n),i;if(e==="cat"){for(let r of t)o(this._cat(r.category)?r.category:"",r);i=[...this._cats().map(r=>({k:r.id,nome:r.name,ic:"tag",cor:r.color})),{k:"",nome:"Sem categoria",ic:"tag"}]}else if(e==="quem"){let r=this._whoNames();for(let n of t)o(n.owner?r.find(l=>Ct(l,n.owner))||oa(n.owner):"",n);i=[...r.map(n=>({k:n,nome:n,ic:"user-round",cor:si(this._pessoas||[],n)})),{k:"",nome:"De todos",ic:"users"}]}else if(e==="comodo"){let r=this._invRooms();for(let n of t)o(this._roomsOfBlock(n).find(l=>r.some(c=>c.id===l))||"",n);i=[...r.map(n=>({k:n.id,nome:n.nome,ic:"door-open",cor:n.cor})),{k:"",nome:"Sem c\xF4modo",ic:"door-open"}]}else if(e==="equip"){let r=this._invItems();for(let n of t)o((n.equips||[]).find(l=>r.some(c=>c.id===l))||"",n);i=[...r.map(n=>({k:n.id,nome:n.nome,ic:"package"})),{k:"",nome:"Sem equipamento",ic:"package"}]}else{let r=Xt(this._data);for(let n of t){let l=new Set(n.periods||[]);for(let p of[...n.times||[],...this._pagesOf(n.id).flatMap(h=>h.times||[])]){let h=Me(p);h!=null&&l.add(Ee(h,r))}let c=Zt.filter(p=>l.has(p.id));c.length||o("",n);for(let p of c)o(p.id,n)}i=[...Zt.map(n=>({k:n.id,nome:n.label,ic:n.icon})),{k:"",nome:"Sem hor\xE1rio",ic:"notebook"}]}return i.filter(r=>a.has(r.k)).map(r=>({...r,blocks:a.get(r.k)}))}_renderShelfGroups(t,e){let a=new Set(lt.get(Ro,[])||[]),o=this._shelfList(),i=this._shelfGroups(t,e).map(r=>{let n=`${e}:${r.k||"-"}`,l=a.has(n),c=r.blocks.length,p=r.cor?zt(bt(r.cor)||bt("grafite"),this._dark):"";return d`<section class="shelf-grp ${l?"shut":""}" data-grupo=${n} data-capas=${!o&&c<=3?c:g}>
          <button type="button" class="grp-h" style=${p} tabindex="-1" aria-expanded=${l?"false":"true"} @click=${h=>this._dobraGrupo(Ro,n,h.currentTarget)}>
            <span class="tile">${m(r.ic)}</span><span class="grp-t"><b>${r.nome}</b><span class="grp-n">${it(c,"bloco","blocos")}</span></span>${m("chevron-down","seta")}
          </button>
          ${l?g:o?this._renderShelfList(r.blocks,e,r.nome):this._renderCovers(r.blocks)}
        </section>`});return o?d`${i}`:d`<div class="shelf-grps">${i}</div>`}_semBlocos(t,e,a,o){return d`<div class="busca-nada" role="status"><p>${t}</p><button type="button" class="btn outline" @click=${()=>{if(typeof o=="function")return o();this._haptic("light");for(let[i,r]of Object.entries(o))lt.set(i,r);this.requestUpdate()}}>${m(a)}${e}</button></div>`}_lapis(t,e){return d`<button type="button" class="lapis ${e}" aria-label="Editar bloco" title="Editar bloco" @click=${a=>{a.stopPropagation(),this._haptic("light"),this._openBlockSheet(t)}}>${m("pencil")}</button>`}_renderCovers(t){return d`<div class="shelf" data-resultados>
      ${Rt(t,e=>e.id,e=>{let a=this._pagesOf(e.id).length;return d`<div class="capa" data-resultado style=${this._cv(e)}>
            <button class="cover" @click=${()=>this._openPage(e.id)} aria-label="Abrir ${e.name}">
              <div class="sticker"><b>${e.name}</b>${this._deQuem(e)?d`<small><span class="owner">${At(this._deQuem(e),19)}</span></small>`:g}</div>
              <div class="when"><span>${m("notebook-text")}${it(a,"folha","folhas")}</span></div>
            </button>
            ${this._lapis(e,"na-capa")}
          </div>`})}
    </div>`}_renderShelfList(t,e="",a=""){return this._sel?d`<div class="panel shelf-list" data-resultados>${Rt(t,o=>o.id,o=>this._renderSelRow(o,e))}</div>`:d`<div class="panel shelf-list" data-resultados>
      ${Rt(t,o=>o.id,o=>{let i=this._whenParts(o).map(n=>n.label),r=[it(this._pagesOf(o.id).length,"folha","folhas"),e!=="quem"||o.so?this._deQuem(o):"",this._equipNames(o).filter(n=>e!=="equip"||n!==a).join(", "),...(i.length?i:["Sem hor\xE1rio"]).filter(n=>e!=="hora"||n!==a)].filter(Boolean).map(n=>n.replace(" ","\xA0")).join("\xA0\xB7 ");return d`<div class="bl-linha" data-resultado style=${this._cv(o)}>
            <button class="row block-row" @click=${()=>this._openPage(o.id)} @contextmenu=${n=>this._selSegura(n,o)} aria-label="Abrir ${o.name}">
              <span class="tile">${m("notebook")}</span>
              <span class="grow"><span class="label">${o.name}</span><span class="hint">${r}</span></span>
              <span class="lapis-lugar"></span>${m("chevron-right","chev")}
            </button>
            ${this._lapis(o,"na-linha")}
          </div>`})}
    </div>`}_renderArchived(t){let e=this._archOpen,a=this._shelfList()&&this._sel;return d`<section class="shelf-grp arquivados ${e?"":"shut"}" data-grupo="arquivados">
      <button type="button" class="grp-h" tabindex="-1" aria-expanded=${e?"true":"false"} @click=${o=>{this._archOpen=!this._archOpen,window.semPular.segurar(o.currentTarget),this.requestUpdate()}}><span class="tile">${m("archive")}</span><span class="grp-t"><b>Arquivados</b><span class="grp-n">${it(t.length,"bloco","blocos")}</span></span>${m("chevron-down","seta")}</button>
      ${e?d`<div class="panel shelf-list" data-resultados>${Rt(t,o=>o.id,o=>a?this._renderSelRow(o):d`<button class="row block-row arch-row" data-resultado style=${this._cv(o)} @click=${()=>this._openPage(o.id)} @contextmenu=${i=>this._selSegura(i,o)} aria-label="Abrir ${o.name} (arquivado)">
              <span class="tile">${m("notebook")}</span>
              <span class="grow"><span class="label">${o.name}</span><span class="hint">${[it(this._pagesOf(o.id).length,"folha","folhas"),this._deQuem(o),`arquivado ${this._day(o.archived)}`].filter(Boolean).join(" \xB7 ")}</span></span>
              ${m("chevron-right","chev")}
            </button>`)}</div>`:g}
    </section>`}_podeSel(){return this._catsOn()&&this._cats().length>0||this._ownersOn()}_renderSelHead(t,e){let a=this._sel;if(!a)return d`<div class="sel-head busca">
        <span class="sel-n">${it(e,"bloco","blocos")}</span>
        ${this._podeSel()?d`<button class="text-btn" data-sel-start @click=${()=>this._selStart()}>${m("list-checks")}Selecionar</button>`:g}
      </div>`;let o=t.filter(r=>a.has(r.id)).length,i=o>0&&o===t.length;return d`<div class="sel-head on">
      <button class="icon-btn" @click=${()=>this._selEnd()} aria-label="Cancelar seleção">${m("x")}</button>
      <span class="sel-n">${o?it(o,"selecionado","selecionados"):"Selecionar"}</span>
      <button class="text-btn" data-sel-all @click=${()=>this._selAll(t,i)}>${m(i?"x":"square-check")}${i?"Nenhum":"Todos"}</button>
    </div>`}_renderSelRow(t,e=""){let a=this._sel.has(t.id),o=[e==="cat"?"":this._catNome(t),it(this._pagesOf(t.id).length,"folha","folhas"),e!=="quem"||t.so?this._deQuem(t):"",t.archived?"arquivado":""].filter(Boolean).join(" \xB7 ");return d`<button class="row block-row selr ${a?"on":""}" data-resultado style=${this._cv(t)} role="checkbox" aria-checked=${a?"true":"false"} @click=${()=>this._selToggle(t.id)}>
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
        ${this._renderBlockHead(e.name,[this._catNome(e),this._deQuem(e)].filter(Boolean).join(" \xB7 "),this._cv(e))}
        ${e.archived?d`<div class="hint-card arch-card"><button type="button" class="arch-txt" title="Ajustes do bloco" @click=${()=>this._openBlockSheet(e)}>${m("archive")}<span>Arquivado ${this._day(e.archived)}. Não abre sozinho.</span></button><button class="text-btn" @click=${()=>this._setArchived(e,!1)}>${m("archive-restore")}Desarquivar</button></div>`:g}
        ${this._renderCardapioDoBloco(e)}
        ${this._renderPad({tall:!0})}
      </section>
    `:d`<section class="page">
        ${this._renderBlockHead("Blocos","",zt(this._accent(),this._dark))}
        <div class="panel"><div class="empty"><div class="em-icon">${m("circle-alert")}</div><h3>Bloco não encontrado</h3><p>O bloco pode ter sido apagado em outro aparelho.</p></div></div>
        <div class="sheet-actions"><button class="btn outline" @click=${()=>this._go("/blocos",!0)}>${m("library")}Ver blocos</button></div>
      </section>`}_spread(){return!this._roll()&&this._wide&&(this._spreadWide||this._fullOn())}_roll(){return this._app("view","caderno")==="rolar"&&!this._fullOn()}_fullOn(){if(!this._full||!this._wide||!this._fullAllowed())return!1;let t=this._view();return t.name==="block"||t.name==="now"}_fullAgora(){this._view().name!=="now"||!this._data||(this._peek=null,this._choice=null,this._setPad(this._nowPad()))}_fullAllowed(){return this._app("full_off",!1)!==!0}_renderFullBtn(){if(!this._wide||!this._fullAllowed())return g;let t=this._full?"Sair da tela cheia":"Tela cheia";return d`<button class="mic-top full-btn ${this._full?"on":""}" @click=${()=>this._setFull(!this._full)} aria-label=${t} title=${t}>${m(this._full?"minimize":"maximize")}<span class="top-lbl">${t}</span></button>`}_setFull(t){if(this._haptic("light"),t){let o=[...this.renderRoot.querySelectorAll(".pad textarea.ink")].find(i=>i===this.renderRoot.activeElement);o&&o.blur()}this._full=t,this._fullAgora();let e=document.documentElement;try{window.frameElement&&(e=window.frameElement)}catch{}let a=e.ownerDocument;this._fsDoc!==a&&(this._fsDoc&&this._fsDoc.removeEventListener("fullscreenchange",this._onFsChange),this._fsDoc=a,a.addEventListener("fullscreenchange",this._onFsChange));try{t&&!a.fullscreenElement&&e.requestFullscreen&&e.requestFullscreen().catch(()=>{}),!t&&a.fullscreenElement&&a.exitFullscreen&&a.exitFullscreen().catch(()=>{})}catch{}}_renderFiltros(t,e,a,o){let i=ma(lt.get(e));return d`<button type="button" class="filters-label" id=${t} tabindex="-1" aria-expanded=${i?"false":"true"} @click=${()=>{this._haptic("light"),lt.set(e,!i),this.requestUpdate()}}>${m("sliders-horizontal","lbl-ic")}<span>Filtros</span>${i&&a?d`<span class="filters-val">· ${a}</span>`:g}</button>
      ${i?g:d`<div class="filtros" role="group" aria-labelledby=${t}>${o}</div>`}`}_filtrosVal(t,e){let a=[];return this._whoOn()&&a.push(t==="*"?"Todos":t),this._catsOn()&&e&&a.push(e==="sem"?"Sem categoria":(this._cat(e)||{}).name||""),a.filter(Boolean).join(", ")}_renderSelBar(t){let e=t.filter(a=>this._sel.has(a.id)).length;return d`<div class="sel-bar"><button class="btn primary" data-sel-change ?disabled=${!e} @click=${()=>this._openBulk(t)}>${m("pencil")}${e?`Alterar ${it(e,"bloco","blocos")}`:"Alterar"}</button></div>`}_selStart(t=null){if(this._haptic("light"),!this._sel){this._sel=new Set(t?[t]:[]);try{history.pushState({...history.state||{},rvSel:!0},"")}catch{}}}_selEnd(){history.state&&history.state.rvSel?history.back():this._sel=null}_selToggle(t){this._haptic("light");let e=new Set(this._sel);e.has(t)?e.delete(t):e.add(t),this._sel=e}_selAll(t,e){this._haptic("light"),this._sel=new Set(e?[]:t.map(a=>a.id))}_openBulk(t){let e=t.filter(a=>this._sel.has(a.id)).map(a=>a.id);e.length&&this._openSheet("bulk",{ids:e,category:null,owner:null})}_renderBulkSheet(){let t=this._form,e=it(t.ids.length,"bloco","blocos"),a=this._cats().filter(n=>!n.inactive),o=this._ownersOn()?this._whoNames():[],i=(n,l,c,p=null,h=null)=>{let u=t[n]===l;return d`<button class="pick ${h?"list":""} ${u?"on":""}" role="radio" aria-checked=${u?"true":"false"} style=${h||g} @click=${()=>this._setForm({[n]:l})}>${p?m(p):h?d`<span class="dot"></span>`:g}<span>${c}</span></button>`},r=t.category!==null||t.owner!==null;return d`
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
    `}async _applyBulk(){let t=this._form,e=[];for(let o of t.ids){let i=this._block(o);if(!i)continue;let r={};t.category!==null&&(i.category||"")!==t.category&&(r.category=t.category),t.owner!==null&&!i.so&&!Ct(i.owner||"",t.owner)&&(i.owner||t.owner)&&(r.owner=t.owner),Object.keys(r).length&&e.push({id:o,change:r,before:{category:i.category||"",owner:i.owner||""}})}if(await this._closeSheet(),!e.length)return this._showToast("Nada mudou.");let a=async o=>{for(let i of o)this._putBlock(await this.api.saveBlock({id:i.id,...i.change}))};try{await a(e)}catch(o){return this._showToast(`N\xE3o consegui alterar: ${o.message}`)}this._selEnd(),this._showToast(it(e.length,"bloco alterado","blocos alterados"),{label:"Desfazer",run:()=>a(e.map(o=>({id:o.id,change:Object.fromEntries(Object.keys(o.change).map(i=>[i,o.before[i]]))}))).catch(o=>this._showToast(`N\xE3o consegui desfazer: ${o.message}`))})}_configTabs(){return[["integracoes","Integra\xE7\xF5es","blocks","integra\xE7\xF5es"],["dados","Dados","archive","dados e backup"],["aparencia","Apar\xEAncia","palette","apar\xEAncia"],["opcoes","Op\xE7\xF5es","toggle-right","op\xE7\xF5es"]]}_configTab(){let t=this._configTabs(),e=this._view().tab;return t.some(a=>a[0]===e)?e:t[0][0]}_configPath(t){return t==="integracoes"?"/config":`/config/${t}`}_sideOn(){return!!this._sideWide&&!this._fullOn()}_moreRows(){let t=this._configTabs().map(o=>o[3]),e=`${t.slice(0,-1).join(", ")} e ${t[t.length-1]}.`,a=this._sideOn();return[...this._catsOn()?[["/categorias","tag","Categorias","Para agrupar os blocos, cada uma com a sua cor."]]:[],["/graficos","chart-column","Gr\xE1ficos","Blocos parados, h\xE1bito de escrita e listas por marcar."],["/relatorio","clipboard-list","Relat\xF3rio","Os blocos e as folhas, para imprimir ou salvar em PDF."],["/config","settings-2","Configura\xE7\xF5es",e[0].toUpperCase()+e.slice(1)],["/sobre","info","Sobre","CorrerIA Code, os apps e o GitHub."]].filter(([o])=>!(a&&Op.includes(o)))}_memoriaIaCall(t,e={}){return this.api.memoriaIa(t,e)}_secHead(t,e,a=null){return d`<div class="mais-head"><span class="mais-ic" aria-hidden="true">${m(t)}</span><h2>${e}</h2></div>${a?d`<p class="panel-lead">${a}</p>`:g}`}_renderFoot(){return d`<p class="foot"><b>Memor<span class="ia">IA</span></b><br />v${this._version} · Cadernos de anotação que abrem na hora certa.</p>`}_renderMore(){return d`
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
        ${zn({theme:this._theme,onTheme:a=>this._setTheme(a),icon:m})}
      </div>
      <div class="panel">
        ${this._secHead("palette","Cor do app","Vale para todos os aparelhos.")}
        <div class="row switch-row daily-row">
          <div class="grow"><div class="label">${m("calendar-days","lbl-ic")}Cor do dia</div><div class="hint">Muda a cor do app todo dia.</div></div>
          ${this._switch(t,"Cor do dia",a=>this._saveSettings({app:{accent_daily:a.target.checked?null:!1}}))}
        </div>
        ${ko({palette:pe,value:e,onPick:a=>this._saveSettings({app:{accent:a,accent_daily:!1}})})}
      </div>
      <div class="panel">
        ${this._secHead("pen-line","Letra de m\xE3o")}
        <div class="row switch-row">
          <div class="grow"><div class="label">${m("pen-line","lbl-ic")}Folhas com letra de mão</div><div class="hint" style="white-space:normal">Como num caderno de verdade.</div></div>
          ${this._switch(this._app("hand",!0),"Letra de m\xE3o",a=>this._saveSettings({app:{hand:a.target.checked}}))}
        </div>
      </div>
    `}_renderOptionsTab(){let t=Xt(this._data),e=this._catsOn(),a=this._ownersOn(),o=this._app("view","caderno"),i=(r,n,l)=>d`<button role="radio" aria-checked=${o===r?"true":"false"} class=${o===r?"on":""}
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
      ${Zt.map(r=>d`<div class="row">
          <span class="tile" style=${zt(this._accent(),this._dark)}>${m(r.icon)}</span>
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
    </div>`:g}async _copyShortcut(){let t=this.renderRoot.querySelector("#mm-atalho");try{await navigator.clipboard.writeText(t.value),this._showToast("Caminho copiado")}catch{t.focus(),t.select(),this._showToast("Toque e segure no texto para copiar")}}_renderInventarioPanel(){let t=this._rooms||{},e=this._roomsOn(),a=this._equipsOn(),o=(t.comodos||[]).length,i=(t.itens||[]).length,r=g;if(e||a){let l=!!this._roomsBusy,c=[e&&o?it(o,"c\xF4modo","c\xF4modos"):"",a&&i?it(i,"equipamento","equipamentos"):""].filter(Boolean).join(" \xB7 "),p=l?"off":c?t.erro?"warn":"ok":"bad",h=l?"Verificando\u2026":c||(t.encontrado?"Nada cadastrado":"InventarIA n\xE3o encontrado"),u=l?"":t.erro||(c?"":t.encontrado?"Cadastre os c\xF4modos e os itens no InventarIA.":"Instale ou atualize o InventarIA neste Home Assistant.");r=d`<div class="sub-op"><div class="sub-box"><div class="ai-state ${p}"><span class="dot"></span><div><b>${h}</b>${u?d`<span>${u}</span>`:g}</div></div>
        <div class="ai-actions"><button class="btn outline" ?disabled=${l} @click=${()=>this._refreshRooms()}>${m("rotate-ccw")}Verificar de novo</button></div></div></div>`}let n=(l,c,p,h,u)=>d`<div class="row switch-row">
      <div class="grow"><div class="label">${m(c,"lbl-ic")}${l}</div><div class="hint" style="white-space:normal">${h}</div></div>
      ${this._switch(p,l,f=>this._toggleInv(u,f.target.checked))}
    </div>`;return d`<div class="panel" id="inventario">
      ${this._secHead("house","InventarIA","Para ligar um bloco a um c\xF4modo ou a um equipamento da casa.")}
      ${n("C\xF4modos do InventarIA","door-open",e,"Cada bloco pode ter c\xF4modos, e Blocos agrupa por c\xF4modo.","rooms_on")}
      ${n("Equipamentos do InventarIA","package",a,"Cada bloco pode ser de um equipamento. O InventarIA mostra as anota\xE7\xF5es na ficha do equipamento.","equips_on")}
      ${(e||a)&&(!t.encontrado||t.bens)?n("Bens do InventarIA","car",this._app("bens_on",!1)===!0,"Um bloco pode ser de um bem, como a casa ou o carro.","bens_on"):g}
      ${(e||a)&&t.encontrado&&!t.erro&&!t.bens?d`<div class="row" id="inv-bens-motivo">
            <div class="grow"><div class="label">${m("car","lbl-ic")}Bens do InventarIA</div><div class="hint" style="white-space:normal">O InventarIA não está compartilhando os bens: ligue em InventarIA › Configurações › Opções › Usar bens.</div></div>
          </div>`:g}
      ${r}
    </div>`}async _toggleInv(t,e){await this._saveSettings({app:{[t]:e?!0:null}}),await this._refreshRooms()}async _refreshRooms(){if(this.api.rooms){this._roomsBusy=!0,this.requestUpdate();try{this._rooms=await this.api.rooms(!0)}catch{}this._roomsBusy=!1,this.requestUpdate()}}_renderCorreriaPanel(){let t=this._app("correria",!1)===!0,e=this._correria&&this._correria.ultimo,a="";if(e&&e.em){let o=new Date(e.em);if(!Number.isNaN(o.getTime())){let i=new Date(this._now),r=Math.round((new Date(i.getFullYear(),i.getMonth(),i.getDate())-new Date(o.getFullYear(),o.getMonth(),o.getDate()))/864e5),n=r===0?"hoje":r===1?"ontem":`em ${String(o.getDate()).padStart(2,"0")}/${String(o.getMonth()+1).padStart(2,"0")}`;a=`${e.cliente||"CorrerIA"} usou ${n} \xE0s ${oo(o)}`}}return d`<div class="panel" id="correria">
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
    </div>`}_renderCategories(){let t=this._cats(),e=this._blocks(),a=t.filter(c=>!c.inactive&&this._casa("cats",c.name)),o=t.filter(c=>c.inactive&&this._casa("cats",c.name)),i=this._buscando("cats"),r=(c,p,h)=>d`<div class="mais-head"><span class="mais-ic" aria-hidden="true">${m(c)}</span><h2>${p}</h2><small class="mh-count">${it(h,"categoria","categorias")}</small></div>`,n=d`<button type="button" class="dobrar-tudo" data-cabecas=".cats-panel > .mais-head" data-escopo=".page" data-min="1" hidden></button>`,l=c=>{let p=e.filter(f=>f.category===c.id),h=this._data.blocks.filter(f=>f.archived&&f.category===c.id).length,u=[p.length?`${it(p.length,"bloco","blocos")}: ${p.map(f=>f.name).join(", ")}`:h?"":"Nenhum bloco",h?it(h,"arquivado","arquivados"):""].filter(Boolean).join(" \xB7 ");return d`<button class="row cat-row" data-resultado style=${zt(bt(c.color)||bt("grafite"),this._dark)} @click=${()=>this._openCategorySheet(c)}>
        <span class="tile">${m("tag")}</span>
        <div class="grow"><div class="label">${c.name}</div><div class="hint">${u}</div></div>
        ${m("chevron-right","chev")}
      </button>`};return d`<section class="page">
      ${this._renderHead("Categorias",null,!0)}
      ${t.length>1?this._buscaCampo("cats","Procurar categoria",!a.length&&!o.length,n):t.length?d`<div class="dobrar-linha">${n}</div>`:g}
      ${a.length||!i?d`<section class="panel cats-panel" id="cats-ativas" data-resultados>
            ${t.length?r("tag","Ativas",a.length):g}
            ${t.length?a.length?Rt(a,c=>c.id,l):d`<div class="row"><div class="hint">Nenhuma categoria ativa.</div></div>`:d`<div class="empty"><div class="em-icon">${m("tag")}</div><h3>Agrupe os blocos</h3><p>Por exemplo Trabalho, Casa e Estudos. Em Blocos, filtre por categoria.</p></div>`}
            ${t.length?g:d`<div class="btn-row nova-fim"><button class="btn nova nova-cat" @click=${()=>this._openCategorySheet(null)}>${m("plus")}Nova categoria</button></div>`}
          </section>`:g}
      ${o.length?d`<section class="panel cats-panel inativas ${i?"buscando":""}" id="cats-inativas" data-inicio-fechado data-resultados>${r("eye-off","Inativas",o.length)}${Rt(o,c=>c.id,l)}</section>`:g}
    </section>`}_novidadesLoad(){let t=this._view().name==="sobre",e=t&&!this._sobreAqui;this._sobreAqui=t,!(!e||this._novidades||!this.api.novidades)&&this.api.novidades().then(a=>{this._novidades=a.versoes,this.requestUpdate()},()=>{})}_renderAbout(){return d`<section class="page">
      ${this._renderHead("Sobre",null,!0)} ${Fn({app:"MemorIA",version:this._version,novidades:this._novidades})}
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
        ${t&&t.sem_espaco&&this._app("backup_auto",null)!==!1?d`<p class="data-note">O backup sozinho está parado: há menos de 2 GB livres no Home Assistant. Libere espaço.</p>`:g}
        <div class="row switch-row">
          <div class="grow"><div class="label">${m("calendar-clock","lbl-ic")}Criar backup sozinho</div><div class="hint" style="white-space:normal">Um por semana. Ficam os 10 últimos.</div></div>
          ${this._switch(this._app("backup_auto",null)!==!1,"Criar backup sozinho",r=>this._saveSettings({app:{backup_auto:r.target.checked?null:!1}}))}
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
                ${a&&!e.some(p=>p.id===a)?d`<option value=${a} selected>${Eo(a)}</option>`:g}
              </select>
            </label>
            <label class="field">
              <span class="flabel">${m("scan-text","lbl-ic")}Para ler fotos e PDFs</span>
              <select class="select" aria-label="IA para ler fotos e PDFs" @change=${p=>this._chooseAi(p.target.value,"ai_photos")}>
                <option value="" ?selected=${!o}>Igual à de conversar</option>
                ${e.filter(p=>p.images||p.id===o).map(p=>d`<option value=${p.id} ?selected=${p.id===o}>${p.name}${p.available?"":" (indispon\xEDvel)"}</option>`)}
                ${o&&!e.some(p=>p.id===o)?d`<option value=${o} selected>${Eo(o)}</option>`:g}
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
    </div>`:d`<div class="panel" id="leitura-ia">${c}</div>`}_passoFalar(){let t=this._form||{};return this._sheet==="new"&&(t.step==="voice"||t.step==="loading"&&t.prevStep==="voice")}_renderSheet(){if(!this._sheet)return g;let t=g;this._sheet==="block"?t=this._renderBlockSheet():this._sheet==="category"?t=this._renderCategorySheet():this._sheet==="link"?t=this._renderLinkSheet():this._sheet==="chat"?t=this._renderChatSheet():this._sheet==="pagemenu"?t=this._renderPageMenu():this._sheet==="new"?t=this._renderNewSheet():this._sheet==="confirm"?t=this._renderConfirm():this._sheet==="versions"?t=this._renderVersions():this._sheet==="backups"?t=this._renderBackups():this._sheet==="apagados"?t=this._renderApagados():this._sheet==="folhaversoes"?t=this._renderVersoesDaFolha():this._sheet==="compras"?t=this._renderCompras():this._sheet==="cardapio"?t=this._renderCardapio():this._sheet==="cardapiodia"?t=this._renderCardapioDia():this._sheet==="textos"?t=this._renderTextos():this._sheet==="bulk"?t=this._renderBulkSheet():this._sheet==="graficos"?t=Sr(this,m):this._sheet==="relatorio"&&(t=Mr(this,m));let e=this._passoFalar();return d`
      <div class="scrim ${this._sheet==="chat"?"chat-scrim":""}" @click=${()=>this._sheetBack()}></div>
      <div class="sheet ${Np.has(this._sheet)&&!e?"larga":""} ${e?"falar":""} ${this._sheet==="chat"?"sheet-chat":""}" tabindex="-1" role="dialog" aria-modal="true" @keydown=${a=>a.key==="Escape"&&this._sheetBack()}>
        ${t}
      </div>
      ${this._renderSair()}
    `}_sheetHead(t,e,a=""){return d`<div class="sheet-head">
      ${e?d`<button class="icon-btn back" @click=${e} aria-label="Voltar">${m("chevron-left")}</button>`:g}
      <h3 class="display">${m(a||jp(t),"sh-ic")}${t}</h3>
      <button class="icon-btn" tabindex="-1" @click=${()=>this._sheetBack()} aria-label="Fechar">${m("x")}</button>
    </div>`}_timeSelect(t,e,a){let o=Bt(t)||"",i=Array.from({length:48},(r,n)=>`${wa(n>>1)}:${n%2?"30":"00"}`);return o&&!i.includes(o)&&(i.push(o),i.sort()),d`<select class="select time-select" aria-label=${e} @change=${r=>Bt(r.target.value)&&a(Bt(r.target.value))}>
      ${i.map(r=>d`<option value=${r} ?selected=${r===o}>${r}</option>`)}
    </select>`}_timePicker(t,e="Hor\xE1rio"){let a=r=>r.closest(".add-time-wrap").querySelectorAll("select"),o=r=>{let[n,l]=a(r.currentTarget);n.value="",l.value="",this._tpHour="",window.__selectSheet&&window.__selectSheet.open&&window.__selectSheet.open(n)},i=this._tpHour||"00";if(this._tpTyping===e){let r=n=>{let l=Bt(Ul(n.value));if(!l){this._showToast("Escreva o hor\xE1rio, como 07:10"),n.focus();return}this._tpTyping="",this.requestUpdate(),t(l)};return d`<span class="add-time-wrap"><span class="tp-digitar">
        <input class="tp-input" type="text" inputmode="numeric" maxlength="5" placeholder="07:10" aria-label="Horário" enterkeyhint="done"
          @input=${n=>n.target.value=Ul(n.target.value)}
          @keydown=${n=>{Vt(n)?(n.preventDefault(),r(n.target)):n.key==="Escape"&&(this._tpTyping="",this.requestUpdate())}} />
        <button class="icon-btn tp-ok" aria-label="Pôr o horário" @click=${n=>r(n.currentTarget.parentElement.querySelector("input"))}>${m("check")}</button>
        <button class="icon-btn tp-x" aria-label="Cancelar" @click=${()=>(this._tpTyping="",this.requestUpdate())}>${m("x")}</button>
      </span></span>`}return d`<span class="add-time-wrap"><button class="pick add-time" @click=${o}>${m("plus")}<span>${e}</span></button>
      <select class="tp-box" tabindex="-1" aria-label="Hora" @change=${r=>{if(r.target.value==="digitar"){r.target.value="",this._tpTyping=e,this.requestUpdate(),this._cursorNo(".tp-input");return}this._tpHour=r.target.value,this.requestUpdate();let n=a(r.target)[1];this.updateComplete.then(()=>window.__selectSheet&&window.__selectSheet.open(n))}}><option value="" hidden selected></option><option value="digitar">Digitar o horário</option>${Array.from({length:24},(r,n)=>d`<option value=${wa(n)}>${wa(n)}h</option>`)}</select>
      <select class="tp-box" tabindex="-1" aria-label="Minutos" @change=${r=>{let n=Bt(`${this._tpHour}:${r.target.value}`),[l,c]=a(r.target);l.value="",c.value="",n&&t(n)}}><option value="" hidden selected></option>${Array.from({length:12},(r,n)=>d`<option value=${wa(n*5)}>${i}:${wa(n*5)}</option>`)}</select>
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
          </div>`:g}`}async _nbMandar(t){try{this._notebook=await this.api.notebookMandar(t),this._showToast("Na fila do CorrerIA para o Gemini Notebook")}catch(e){this._showToast(`N\xE3o consegui mandar: ${e.message}`)}}_renderBlockSheet(){let t=this._form,e=Xt(this._data),a=o=>this._setForm({periods:t.periods.includes(o)?t.periods.filter(i=>i!==o):[...t.periods,o]});return d`
      ${this._sheetHead(t.id?"Ajustes do bloco":"Novo bloco")}
      <label class="field">
        <span class="flabel">${m("pencil","lbl-ic")}Nome</span>
        <input type="text" maxlength="60" .value=${t.name} placeholder="Ex.: Diário, Treino, Trabalho" @input=${o=>this._setForm({name:o.target.value})} @keydown=${o=>Vt(o)&&this._saveBlockSheet()} />
      </label>
      ${this._catsOn()&&this._cats().some(o=>!o.inactive||o.id===t.category)?d`<div class="field">
        <span class="flabel">${m("tag","lbl-ic")}Categoria</span>
        <div class="chip-row grid cat-pick">
          <button class="pick ${t.category?"":"on"}" @click=${()=>this._setForm({category:""})}>${m("x")}<span>Sem categoria</span></button>
          ${this._cats().filter(o=>!o.inactive||o.id===t.category).map(o=>d`<button class="pick list ${t.category===o.id?"on":""}" style=${zt(bt(o.color)||bt("grafite"),this._dark)} @click=${()=>this._setForm({category:o.id})}><span class="dot"></span><span>${o.name}</span></button>`)}
        </div>
      </div>`:g}
      ${this._ownersOn()||t.so?this._renderOwnerPick(t):g}
      ${this._renderInvFields(t)}
      <div class="field">
        <span class="flabel">${m("palette","lbl-ic")}Cor da capa</span>
        ${ko({palette:pe,value:t.color,rotulo:"Cor da capa",onPick:o=>this._setForm({color:o})})}
      </div>
      <div class="field">
        <span class="flabel">${m("notebook-text","lbl-ic")}Folha</span>
        <div class="papers">
          ${Xi.map(o=>d`<button class="paper-opt ${t.paper===o?"on":""}" @click=${()=>this._setForm({paper:o})}><span class="sw-paper ${o}"></span>${qp[o]}</button>`)}
        </div>
      </div>
      <div class="field" data-vazio="Nunca">
        <span class="flabel">${m("clock","lbl-ic")}Quando abrir sozinho</span>
        <div class="chip-row grid periods-pick">
          ${Zt.map(o=>d`<button class="pick ${t.periods.includes(o.id)?"on":""}" aria-pressed=${t.periods.includes(o.id)?"true":"false"} @click=${()=>a(o.id)}>${m(o.icon)}<span>${o.label}</span><small class="pick-sub">${e[o.id]}</small></button>`)}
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
              <div class="row">
                <div class="grow">
                  <div class="label">${m("utensils","lbl-ic")}Cardápio da semana</div>
                  <div class="hint">Escolha o que vai em cada dia. O Agora e a Tela cheia mostram o de hoje.</div>
                </div>
                <label class="switch"><input type="checkbox" switch role="switch" .checked=${!!t.cardapio} @change=${o=>this._setForm({cardapio:o.target.checked})} aria-label="Cardápio da semana" /><span class="track"></span></label>
              </div>
              ${this._nbOn()&&!t.so?this._renderNotebookRows(t):g}
            </div>
          </div>`:g}
      <div class="sheet-actions">
        ${t.id?d`<button class="btn danger" @click=${()=>this._confirmDeleteBlock()} aria-label="Apagar bloco">${m("trash")}</button>`:g}
        ${t.id||this._janelaEst&&this._janelaEst.depois==="folha"?g:d`<button class="btn outline outro" ?disabled=${t.busy} @click=${()=>this._saveBlockSheet({},!0)}>${m("plus")}Adicionar e abrir outro</button>`}
        <button class="btn primary" ?disabled=${t.busy} @click=${()=>this._saveBlockSheet()}>${m(t.id?"check":"plus")}${t.id?"Salvar":"Adicionar"}</button>
      </div>
    `}_renderInvFields(t){let e=this._roomsOn(),a=e||this._equipsOn()?this._invRooms():[],o=this._equipsOn()?this._invItems():[];if(!(e&&a.length)&&!o.length)return g;let i=t.equips||[],r=ul({rooms:a,items:o,sel:t.rooms||[],eqs:i,where:t.where||""}),n=e?r.rooms:[],l=r.items,c=(t.rooms||[]).filter(v=>v!==r.bensId),p=(v,$,w)=>d`<button class=${r.now===v?"on":""} aria-pressed=${r.now===v?"true":"false"} @click=${()=>r.now!==v&&this._setForm(ml(v,{bensId:r.bensId,items:o,eqs:i}))}>${m($)}<span>${w}</span></button>`,h=r.bensId?d`<div class="field where-field" data-chave="Onde">
          <span class="flabel">${m("map-pin","lbl-ic")}Onde</span>
          <div class="seg where" role="group" aria-label="Nenhum, Casa ou Bens">${p("nenhum","x","Nenhum")}${p("casa","house","Casa")}${p("bens","car","Bens")}</div>
        </div>`:g,u=g;if(n.length){let v=w=>this._setForm({rooms:c.includes(w)?c.filter(y=>y!==w):[...c,w]}),$=n.length>1&&n.every(w=>c.includes(w.id));u=d`<div class="field" data-chave="Cômodo">
        <span class="flabel">${m("door-open","lbl-ic")}${c.length>1?"C\xF4modos":"C\xF4modo"}</span>
        <div class="chip-row grid room-pick">
          <button class="pick ${c.length?"":"on"}" aria-pressed=${c.length?"false":"true"} @click=${()=>this._setForm({rooms:[]})}>${m("x")}<span>Nenhum</span></button>
          ${n.length>1?d`<button class="pick all-rooms ${$?"on":""}" aria-pressed=${$?"true":"false"} @click=${()=>this._setForm({rooms:$?[]:n.map(w=>w.id)})}>${m("house")}<span>Todos</span></button>`:g}
          ${n.map(w=>{let y=this._comodoCor(w.id);return d`<button class="pick ${y?"list":""} ${c.includes(w.id)?"on":""}" style=${y} aria-pressed=${c.includes(w.id)?"true":"false"} @click=${()=>v(w.id)}>${y?d`<span class="dot"></span>`:m("door-open")}<span>${w.nome}</span></button>`})}
        </div>
      </div>`}let f=g;if(l.length){let v=r.bens?r.bensId:c.find($=>n.some(w=>w.id===$))||null;f=d`<div class="field" data-chave="Equipamento" data-varios=${r.bens?"V\xE1rios bens":"V\xE1rios equipamentos"}>
        <span class="flabel">${m(r.bens?"car":"package","lbl-ic")}${r.bens?i.length>1?"Bens":"Bem":i.length>1?"Equipamentos":"Equipamento"}</span>
        ${pl({lit:{html:d,nothing:g},icon:$=>m($),items:l,bens:r.bens,room:v,roomName:v&&(a.find($=>$.id===v)||{}).nome||"",value:i,query:t.eqQ||"",more:!!t.eqMore,adding:!!t.eqAdding,onQuery:$=>this._setForm({eqQ:$,eqMore:!1}),onMore:()=>this._setForm({eqMore:!0}),onPick:$=>this._setForm({equips:[...new Set([...i,$])].slice(0,10),eqQ:"",eqMore:!1,eqAdding:!1}),onRemove:$=>this._setForm({equips:i.filter(w=>w!==$)}),onAdd:()=>this._setForm({eqAdding:!0,eqQ:"",eqMore:!1})})}
      </div>`}return d`${h}${u}${f}`}_renderOwnerPick(t){let e=this._people||[],a=oa(t.owner||"");if(!e.length||!this._ownersOn())return d`<div class="field so-campo">
        <span class="flabel">${m("user-round","lbl-ic")}De quem é</span>
        ${this._ownersOn()?d`<input type="text" maxlength="80" .value=${t.owner||""} placeholder="Todos" aria-label="De quem é" @input=${i=>this._setForm({owner:i.target.value,so:!1})} />`:g}
        ${this._renderSoEu(t)}
      </div>`;let o=a&&!e.some(i=>Ct(i,a))?[...e,a]:e;return d`<div class="field so-campo">
      <span class="flabel">${m("user-round","lbl-ic")}De quem é</span>
      <div class="chip-row grid owner-pick" role="radiogroup" aria-label="De quem é">
        ${["",...o].map(i=>{let r=i?Ct(a,i):!a,n=i?this._pessoaCor(i):"";return d`<button class="pick ${n?"list":""} ${r?"on":""}" style=${n} role="radio" aria-checked=${r?"true":"false"} @click=${()=>this._setForm({owner:i,...Ct(i,this._me())?{}:{so:!1}})}>${n?d`<span class="dot"></span>`:m(i?"user-round":"users")}<span>${i||"Todos"}</span></button>`})}
      </div>
      ${this._renderSoEu(t)}
    </div>`}_renderSoEu(t){return this._user.login?d`<div class="opt-rows so-eu">
      <div class="row">
        <div class="grow">
          <div class="label">${m("lock","lbl-ic")}Só eu vejo</div>
          <div class="hint">O bloco some para as outras pessoas e para os outros apps. Quem administra o Home Assistant alcança os arquivos do app.</div>
        </div>
        <label class="switch"><input type="checkbox" switch role="switch" .checked=${!!t.so} @change=${e=>this._setForm({so:e.target.checked,...e.target.checked?{owner:this._me()}:{}})} aria-label="Só eu vejo" /><span class="track"></span></label>
      </div>
    </div>`:g}_renderCategorySheet(){let t=this._form;return d`
      ${this._sheetHead(t.id?"Categoria":"Nova categoria")}
      <label class="field">
        <span class="flabel">${m("pencil","lbl-ic")}Nome</span>
        <input type="text" maxlength="40" data-obrigatorio="name" aria-required="true" aria-invalid=${this._falta==="name"?"true":"false"} .value=${t.name} placeholder="Ex.: Trabalho, Casa, Estudos" @input=${e=>this._setForm({name:e.target.value})} @keydown=${e=>Vt(e)&&this._saveCategorySheet()} />
        ${this._falta==="name"?d`<span class="field-error" role="alert">Escreva o nome.</span>`:g}
      </label>
      <div class="field">
        <span class="flabel">${m("palette","lbl-ic")}Cor</span>
        ${ko({palette:pe,value:t.color,rotulo:"Cor",onPick:e=>this._setForm({color:e})})}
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
    `}_renderPageMenu(){let t=this._page(this._form.page);if(!t)return this._sheetHead("Folha");let e=this._pagesOf(t.block),a=e.indexOf(t),o=this._block(t.block),i=o&&o.archived?[...this._blocks(),o]:this._blocks(),r=this._form,n=r.times||[],l=hs(t.text).n,c=p=>[...new Set(p.map(Bt).filter(Boolean))].sort();return d`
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
      <div class="field page-opts" data-vazio="Adicionar link, Copiar texto, Versões${this._temCompras(t)?", Lista de compras":""}${l?", Limpar marcados":""}">
        <span class="flabel">${m("sliders-horizontal","lbl-ic")}Opções</span>
        <div class="opt-rows">
          ${""}
          <button class="menu-row op-dica" @click=${()=>this._openLinkSheet(t.id)}>${m("link")}<span class="op-txt"><b>Adicionar link</b><small>Põe no fim da folha um site que abre num toque.</small></span></button>
          <button class="menu-row op-dica" @click=${()=>this._copyPage(t.id)}>${m("copy")}<span class="op-txt"><b>Copiar texto</b><small>Copia a folha inteira para colar em outro lugar.</small></span></button>
          <button class="menu-row op-dica" @click=${()=>this._openVersoesDaFolha(t.id)}>${m("archive-restore")}<span class="op-txt"><b>Versões desta folha</b><small>Mostra como ela era antes e volta o texto.</small></span></button>
          ${this._temCompras(t)?d`<button class="menu-row op-dica" @click=${()=>this._openCompras(t.id)}>${m("shopping-cart")}<span class="op-txt"><b>Pôr na lista de compras</b><small>Leva os itens da folha para a lista do EconomIA.</small></span></button>`:g}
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
              ${a.map(f=>d`<button class="pick list ${t.target===f.id?"on":""}" style=${this._cv(f)} @click=${()=>this._setForm({target:f.id})}><span class="dot"></span><span>${f.name}</span></button>`)}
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
      `}if(t.step==="review"){let u=t.images&&t.images.length?"Lido":"Organizado",f=t.provider==="local"?"Texto original.":t.provider?`${u} por ${t.provider}.`:"";return d`
        ${this._sheetHead("Revisar folha",i)}
        ${n}
        ${f?d`<p class="sheet-note top">${f}</p>`:g}
        ${t.heard?d`<div class="heard">${m("mic")}<span>${t.heard}</span></div>`:g}
        ${t.note?d`<div class="imp-error soft">${m("sparkles")}<span>${t.note}</span></div>`:g}
        <textarea class="review-text" .value=${t.result} aria-label="Texto da folha" @input=${v=>this._setForm({result:v.target.value})}></textarea>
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
            <span class="imp-tx"><b>Continuar: ${mo(p).replace(/^[☐☑]\s*/,"")}</b><small>${this._block(p.block).name}</small></span>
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
      ${t?t.erro?he(t.erro,()=>this._backupsDeNovo()):t.available===!1?d`<div class="imp-error">${m("circle-alert")}<span>O app não consegue gravar na pasta do Home Assistant onde ficam os backups. Confira se há espaço livre e reinicie o MemorIA em Configurações › Aplicativos do Home Assistant.</span></div>`:!t.backups||!t.backups.length?d`<p class="sheet-note top">Nenhum backup. Toque em Criar backup.</p>`:d`<div class="data-list">
                ${t.backups.slice(0,10).map(a=>d`<div class="data-item"><div><b>${this._dateTime(a.date)}</b><span title=${a.name}>${e(a.size)} · ${a.name}</span></div>
                    <button class="btn outline sm" @click=${()=>this._confirmRestoreBackup(a)}>${m("archive-restore")}Restaurar</button></div>`)}
              </div>`:d`<div class="imp-loading"><span class="spin">${m("loader-circle")}</span><span>Carregando…</span></div>`}
    `}_renderVersions(){let t=this._form,e={"antes-de-importar":"antes de importar","antes-de-restaurar":"antes de restaurar","antes-de-apagar":"antes de apagar tudo"};return d`
      ${this._sheetHead("Vers\xF5es anteriores")}
      ${t.error?he(t.error,()=>(this._setForm({list:null,error:null}),this._lerVersoes())):t.list==null?d`<div class="imp-loading"><span class="spin">${m("loader-circle")}</span><span>Carregando…</span></div>`:t.list.length?d`<div class="data-list">
                ${t.list.map(a=>d`<div class="data-item"><div><b>${this._dateTime(a.when)}</b><span>${it(a.blocks,"bloco","blocos")} · ${it(a.pages,"folha","folhas")} · ${e[a.reason]||"autom\xE1tica"}</span></div>
                    <button class="btn outline sm" @click=${()=>this._confirmRestoreVersion(a)}>${m("archive-restore")}Restaurar</button></div>`)}
              </div>`:d`<p class="sheet-note top">Nenhuma versão anterior. A primeira aparece depois que você mudar alguma coisa.</p>`}
    `}_renderConfirm(){let t=this._form,e=t.icon||Lp(t.label);return d`
      <div class="sheet-head"><h3 class="display">${m(e,"sh-ic")}${t.title}</h3></div>
      <p class="confirm-text">${t.text}</p>
      <div class="sheet-actions">
        <button class="btn outline" @click=${()=>this._sheetBack()}>${m("x")}Cancelar</button>
        <button class="btn ${t.danger||/^Apagar/.test(t.label)?"danger":"primary"}" @click=${()=>t.run()}>${m(e)}${t.label}</button>
      </div>
    `}_renderCamera(){let t=this._cam;if(!t)return g;let e=t.shots.length;return d`
      <div class="cam" role="dialog" aria-label=${t.chat||t.folha?"Tirar foto":"Digitalizar com IA"}>
        <video playsinline muted autoplay></video>
        ${t.flash?d`<div class="cam-flash" .key=${t.flash}></div>`:g}
        <div class="cam-top">
          <button class="cam-btn" aria-label="Fechar" @click=${()=>this._closeCamera()}>${m("x")}</button>
          <span class="cam-title">${t.chat||t.folha?"Tirar foto":"Digitalizar com IA"}</span>
          ${t.torchOk?d`<button class="cam-btn ${t.torch?"on":""}" aria-label="Lanterna" @click=${()=>this._toggleTorch()}>${m("zap")}</button>`:d`<span class="cam-btn ghost"></span>`}
        </div>
        ${t.status==="error"?d`<div class="cam-msg">
              ${m("camera")}
              <p>${t.error}</p>
              <button class="btn primary" @click=${()=>this._cameraFallback()}>${m("images")}Escolher foto</button>
            </div>`:d`<div class="cam-frame"><i></i><i></i><i></i><i></i></div>
              <p class="cam-hint">${t.status==="starting"?"Abrindo a c\xE2mera\u2026":e?`${t.folha?it(e,"foto","fotos"):it(e,"p\xE1gina","p\xE1ginas")}. Fotografe outra ou toque em Pronto.`:t.folha?"Enquadre e toque no bot\xE3o":"Enquadre a anota\xE7\xE3o e toque no bot\xE3o"}</p>`}
        <div class="cam-bottom">
          <div class="cam-shots">${t.shots.slice(-3).map(a=>d`<img src=${a.url} alt="" width="44" height="44" decoding="async" />`)}${e>3?d`<span>+${e-3}</span>`:g}</div>
          <button class="cam-shutter" aria-label="Fotografar" ?disabled=${t.status!=="live"||e>=6} @click=${()=>this._shoot()}><span></span></button>
          <button class="cam-done" ?disabled=${!e} @click=${()=>this._useShots()}>${m("check")}Pronto${e?` (${e})`:""}</button>
        </div>
      </div>
    `}_renderToast(){if(!this._toast)return g;let t=this._toast;return d`<div class="toast ${this._sheet?"has-sheet":""}" role="status">
      <span>${t.text}</span>
      ${t.action?d`<button @click=${()=>{this._toast=null,t.action.run()}}>${m(t.action.icon||(t.action.label==="Desfazer"?"rotate-ccw":"chevron-right"))}${t.action.label}</button>`:g}
    </div>`}};customElements.get("memoria-app")||customElements.define("memoria-app",ni);di();var Xl=fl(location.search);Xl&&gl(window);var Xp=document.getElementById("app"),Po=document.createElement("memoria-app");Po.janela=Xl;Po.env=$l();Po.api=new Do;Xp.replaceChildren(Po);})();
