/* Omborchi: kun / tun rejimi (Avto, Kun, Tun). Tanlov shu qurilmada saqlanadi. */
var TH="auto";
try{TH=localStorage.getItem("hk_theme")||"auto"}catch(e){}
if(TH!=="light"&&TH!=="dark")TH="auto";
function thEff(){return TH==="auto"?(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"):TH}
function thSet(m){TH=m;
 try{if(m==="auto")localStorage.removeItem("hk_theme");else localStorage.setItem("hk_theme",m)}catch(e){}
 if(m==="auto")document.documentElement.removeAttribute("data-theme");else document.documentElement.setAttribute("data-theme",m);
 draw()}
function thFlip(){thSet(thEff()==="dark"?"light":"dark")}
function thCard(){function bt(m,t){return'<button class="b'+(TH===m?"":" g")+'" onclick="thSet(\''+m+'\')">'+t+'</button>'}
 return'<div class="c"><h4>Ko‘rinish</h4><div class="row" style="margin-bottom:6px">'+bt("auto","Avto")+bt("light","☀️ Kun")+bt("dark","🌙 Tun")+'</div><small class="mut">Avto: telefoningiz sozlamasiga qarab o‘zgaradi</small></div>'}
try{
 var ths=document.createElement("style");
 ths.textContent=':root[data-theme="dark"]{--glass:rgba(28,30,36,.55);--glass-edge:rgba(255,255,255,.16);--glass-line:rgba(255,255,255,.28);--gsh:rgba(0,0,0,.5);'+
  '--l1:color-mix(in srgb,var(--ac) 34%,rgba(18,22,36,.45));--l2:color-mix(in srgb,var(--ac) 12%,rgba(18,22,36,.15))}';
 document.head.appendChild(ths);
 var _vb2=V.bosh;
 V.bosh=function(){return _vb2().replace(/<h2>([^<]*Omborchi)<\/h2>/,function(_,t){
  return'<div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><h2>'+t+'</h2><button class="s" style="width:auto;margin:14px 0 0;padding:6px 12px;border-radius:999px" onclick="thFlip()">'+(thEff()==="dark"?"☀️ Kun":"🌙 Tun")+'</button></div>'})};
 var _vy=V.yana;
 V.yana=function(){return _vy().replace("<h2>Yana</h2>","<h2>Yana</h2>"+thCard())};
 draw();
}catch(e){if(window.console)console.error("tema-plus:",e)}
