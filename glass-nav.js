/* Omborchi: shisha (liquid glass) pastki menyu. Xato bo'lsa eski menyu o'z holicha qoladi. */
(function(){try{
var css=
':root{--glass:rgba(255,255,255,.58);--glass-edge:rgba(255,255,255,.75);--glass-line:rgba(255,255,255,.95);--gsh:rgba(20,30,60,.18);'+
'--l1:color-mix(in srgb,var(--ac) 26%,rgba(255,255,255,.4));--l2:color-mix(in srgb,var(--ac) 8%,rgba(255,255,255,.08))}'+
'@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){--glass:rgba(28,30,36,.55);--glass-edge:rgba(255,255,255,.16);--glass-line:rgba(255,255,255,.28);--gsh:rgba(0,0,0,.5);'+
'--l1:color-mix(in srgb,var(--ac) 34%,rgba(18,22,36,.45));--l2:color-mix(in srgb,var(--ac) 12%,rgba(18,22,36,.15))}}'+
'body{padding-bottom:calc(104px + env(safe-area-inset-bottom,0px))}'+
'.fab{bottom:calc(94px + env(safe-area-inset-bottom,0px))}'+
'.gnav{position:fixed;left:10px;right:10px;bottom:calc(10px + env(safe-area-inset-bottom,0px));max-width:560px;margin:0 auto;z-index:6;'+
'display:flex;padding:6px;border-radius:999px;touch-action:none;user-select:none;-webkit-user-select:none;will-change:transform;'+
'background:var(--glass);-webkit-backdrop-filter:blur(18px) saturate(170%);backdrop-filter:blur(18px) saturate(170%);'+
'border:1px solid var(--glass-edge);box-shadow:inset 0 1px 0 var(--glass-line),0 18px 40px var(--gsh)}'+
'.gnav::before{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;opacity:var(--glow,0);transition:opacity .3s;'+
'background:radial-gradient(160px 70px at var(--mx,50%) var(--my,0%),rgba(255,255,255,.35),transparent 70%)}'+
'.gitem{position:relative;z-index:2;flex:1;min-width:0;display:flex;flex-direction:column;align-items:center;gap:3px;padding:9px 0 8px;'+
'border:0;background:none;font:inherit;font-size:10.5px;font-weight:500;color:var(--mut);cursor:pointer;-webkit-tap-highlight-color:transparent;transition:color .2s}'+
'.gitem span{display:block;font-size:inherit}'+
'.gitem svg{width:22px;height:22px;stroke:currentColor;fill:none;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round;transition:transform .35s cubic-bezier(.3,1.6,.5,1)}'+
'.gitem.on{color:var(--ac);font-weight:700}.gitem.on svg{transform:translateY(-1px) scale(1.12)}'+
'.gitem:focus-visible{outline:2px solid var(--ac);outline-offset:-3px;border-radius:999px}'+
'.glens{position:absolute;z-index:1;top:6px;bottom:6px;left:0;border-radius:999px;pointer-events:none;will-change:transform;'+
'background:linear-gradient(180deg,rgba(255,255,255,.55),rgba(255,255,255,.14));'+
'background:linear-gradient(180deg,var(--l1),var(--l2));'+
'-webkit-backdrop-filter:blur(4px) brightness(1.12) saturate(190%);backdrop-filter:blur(4px) brightness(1.12) saturate(190%);'+
'border:1px solid color-mix(in srgb,var(--ac) 45%,rgba(255,255,255,.6));'+
'box-shadow:inset 0 1px 1px rgba(255,255,255,.85),0 6px 16px color-mix(in srgb,var(--ac) 25%,transparent)}'+
'@media (max-width:400px){.gitem{font-size:9.5px}}';
var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);

function GlassNav(nav,tabs,onPick){
 var reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
 nav.className="gnav";nav.innerHTML="";
 var lens=document.createElement("div");lens.className="glens";nav.appendChild(lens);
 var items=tabs.map(function(t){var b=document.createElement("button");b.type="button";b.className="gitem";
  b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+t.icon+'</svg><span>'+t.label+'</span>';nav.appendChild(b);return b});
 var act=0,x=0,v=0,target=0,hover=false,tilt=0,tiltT=0,raf=0;
 function cx(i){return items[i].offsetLeft+items[i].offsetWidth/2}
 function nearest(px){var b=0;items.forEach(function(_,j){if(Math.abs(cx(j)-px)<Math.abs(cx(b)-px))b=j});return b}
 function pos(e){var r=nav.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top,w:r.width}}
 function paint(){var w=items[0].offsetWidth,s=Math.min(.45,Math.abs(v)/40);lens.style.width=w+"px";
  lens.style.transform="translateX("+(x-w/2)+"px) scaleX("+(1+s)+") scaleY("+(1-s*.35)+")";
  nav.style.transform=Math.abs(tilt)<.01?"":"perspective(700px) rotateY("+tilt+"deg)"}
 function frame(){var k=hover?.16:.12,d=hover?.72:.68;v=(v+(target-x)*k)*d;x+=v;tilt+=(tiltT-tilt)*.12;paint();
  if(Math.abs(v)>.02||Math.abs(target-x)>.1||Math.abs(tiltT-tilt)>.02)raf=requestAnimationFrame(frame);
  else{x=target;v=0;tilt=tiltT;paint();raf=0}}
 function kick(){if(reduced){x=target;v=0;tilt=0;paint();return}if(!raf)raf=requestAnimationFrame(frame)}
 function mark(i){act=i;items.forEach(function(b,j){b.classList.toggle("on",j===i);if(j===i)b.setAttribute("aria-current","page");else b.removeAttribute("aria-current")})}
 function pick(i){mark(i);target=cx(i);kick();if(onPick)onPick(tabs[i].key)}
 function leave(){hover=false;target=cx(act);tiltT=0;nav.style.setProperty("--glow",0);kick()}
 nav.addEventListener("pointermove",function(e){var p=pos(e);hover=true;target=Math.max(cx(0),Math.min(cx(items.length-1),p.x));
  tiltT=reduced?0:(p.x/p.w-.5)*8;nav.style.setProperty("--mx",p.x+"px");nav.style.setProperty("--my",p.y+"px");nav.style.setProperty("--glow",1);kick()});
 nav.addEventListener("pointerleave",leave);
 nav.addEventListener("pointerdown",function(e){try{nav.setPointerCapture(e.pointerId)}catch(_){}});
 nav.addEventListener("pointerup",function(e){pick(nearest(pos(e).x));if(e.pointerType!=="mouse")leave()});
 nav.addEventListener("click",function(e){if(e.detail===0){var b=e.target.closest(".gitem");if(b)pick(items.indexOf(b))}});
 function relayout(){x=target=cx(act);v=0;paint()}
 if(window.ResizeObserver)new ResizeObserver(relayout).observe(nav);else addEventListener("resize",relayout);
 mark(0);x=target=cx(0);paint();
 return{set:function(key){var i=tabs.findIndex(function(t){return t.key===key});if(i<0)return;mark(i);target=cx(i);kick()}};
}

var ICON={
 bosh:'<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/>',
 pul:'<rect x="3" y="6" width="18" height="12" rx="2.5"/><circle cx="12" cy="12" r="2.6"/>',
 mijoz:'<circle cx="9" cy="8.5" r="3.2"/><path d="M3 20a6 6 0 0 1 12 0"/><path d="M16 5.5a3 3 0 0 1 0 6"/><path d="M18 14.5A5.5 5.5 0 0 1 21 20"/>',
 ombor:'<path d="M12 3l8 4.2v9.6L12 21l-8-4.2V7.2z"/><path d="M4 7.2l8 4.3 8-4.3M12 11.5V21"/>',
 xodim:'<rect x="3" y="7.5" width="18" height="12" rx="2.5"/><path d="M9 7.5V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1.5"/><path d="M3 12.5h18"/>',
 yana:'<circle cx="5.5" cy="12" r="1.3" fill="currentColor"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/><circle cx="18.5" cy="12" r="1.3" fill="currentColor"/>'};
var GT=TABS.map(function(t){return{key:t[0],label:t[2],icon:ICON[t[0]]||""}});
var GN=null;
draw=function(){$("app").innerHTML=V[tab]();if(!GN)GN=GlassNav($("nav"),GT,function(k){go(k)});GN.set(tab)};
draw();
}catch(e){if(window.console)console.error("glass-nav:",e)}})();
