/* Omborchi: bosh sahifaga Qarzdorlar, Mening qarzlarim, Viloyatlar bo'limlari + mijozga viloyat tanlash */
var VIL=["Andijon viloyati","Buxoro viloyati","Farg‘ona viloyati","Jizzax viloyati","Namangan viloyati","Navoiy viloyati","Qashqadaryo viloyati","Qoraqalpog‘iston Respublikasi","Samarqand viloyati","Sirdaryo viloyati","Surxondaryo viloyati","Toshkent viloyati","Toshkent shahri","Xorazm viloyati"];
var VOPT=[["","— tanlanmagan —"]].concat(VIL.map(function(v){return[v,v]}));
var VO=0,SD=0,SO=0;
function vgo(i){go("mijoz");q=VIL[i].toLowerCase();draw()}
function dformM(){dform();var e=$("f_dr");if(e)e.value="menga"}
function ordC(a,b){return CUR.indexOf(a.c)-CUR.indexOf(b.c)||b.s-a.s}
function dueList(){var a=[];
 db.cl.forEach(function(c,i){var b=cb(c);if(b>0.001)a.push({w:c.w,s:b,c:c.c,sub:["Mijoz",c.p].filter(Boolean).join(" · "),go:"cdet("+i+")"})});
 db.debt.forEach(function(d,i){if(!d.p&&d.dr==="menga")a.push({w:d.w,s:d.s,c:d.c,sub:["Qarz daftari",d.m].filter(Boolean).join(" · "),go:"dform("+i+")"})});
 return a.sort(ordC)}
function oweList(){var a=[];
 db.debt.forEach(function(d,i){if(!d.p&&d.dr==="men")a.push({w:d.w,s:d.s,c:d.c,sub:[d.m,d.d].filter(Boolean).join(" · "),go:"dform("+i+")"})});
 return a.sort(ordC)}
function totC(a){var o={};a.forEach(function(x){o[x.c]=(o[x.c]||0)+x.s});return o}
function bRows(a,cls,all,flag){var h="";
 a.slice(0,all?a.length:8).forEach(function(x){h+='<div class="it" onclick="'+x.go+'"><div><b>'+esc(x.w)+'</b>'+(x.sub?'<small>'+esc(x.sub)+'</small>':'')+'</div><b class="'+cls+'">'+f(x.s)+' '+x.c+'</b></div>'});
 if(!all&&a.length>8)h+='<button class="s" style="width:100%;margin:8px 0 0" onclick="'+flag+'=1;draw()">Yana ko‘rsatish ('+(a.length-8)+')</button>';
 return h}
function bSec(title,a,cls,all,flag,add,empty){
 return'<div class="c"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><h4 style="margin:0">'+title+'</h4>'+
  '<button class="s" style="width:auto;margin:0;padding:6px 10px" onclick="'+add+'">+ Qo‘shish</button></div>'+
  (a.length?'<div class="big '+cls+'" style="margin-bottom:4px">'+fmt(totC(a))+'</div>'+bRows(a,cls,all,flag):'<p class="mut" style="margin:0">'+empty+'</p>')+'</div>'}
function secDue(){return bSec("Qarzdorlar · menga qarz",dueList(),"in",SD,"SD","dformM()","Hozircha qarzdor yo‘q")}
function secOwe(){return bSec("Mening qarzlarim · men qarzman",oweList(),"out",SO,"SO","dform()","Hozircha qarzingiz yo‘q")}
function secVil(){var m={},nv=0;VIL.forEach(function(v){m[v]={n:0,d:{}}});
 db.cl.forEach(function(c){var o=m[c.v];if(!o){nv++;return}o.n++;var b=cb(c);if(b>0.001)o.d[c.c]=(o.d[c.c]||0)+b});
 var h='<details class="c"'+(VO?" open":"")+' ontoggle="VO=this.open?1:0"><summary><h4 style="margin:0">Viloyatlar · '+VIL.length+' ta</h4></summary><div style="margin-top:8px">';
 VIL.forEach(function(v,i){var o=m[v];h+='<div class="it" onclick="vgo('+i+')"><span>'+esc(v)+'</span><span class="mut" style="text-align:right">'+
  (o.n?'<b style="color:var(--tx)">'+o.n+'</b> mijoz'+(Object.keys(o.d).length?' · <b class="in">'+fmt(o.d)+'</b>':''):'—')+'</span></div>'});
 if(nv)h+='<div class="it" style="cursor:default"><span class="mut">Viloyat belgilanmagan</span><span class="mut"><b>'+nv+'</b> mijoz</span></div>';
 return h+'</div></details>'}
try{
 var bst=document.createElement("style");
 bst.textContent='details.c>summary{list-style:none;cursor:pointer;display:flex;justify-content:space-between;align-items:center}details.c>summary::-webkit-details-marker{display:none}details.c>summary::after{content:"▾";color:var(--mut)}details.c[open]>summary::after{content:"▴"}';
 document.head.appendChild(bst);
 cform=function(i){var c=i==null?{c:"UZS",l:[]}:db.cl[i];
  form(i==null?"Yangi mijoz":"Tahrirlash",[["w","Ism","text",c.w],["p","Telefon","tel",c.p],["v","Viloyat","sel",c.v||"",VOPT],["a","Manzil / obyekt","text",c.a],["m","Izoh","text",c.m],["c","Qarz valyutasi","sel",c.c,CUR]],
   function(o){if(!o.w)return false;o.l=c.l;if(i==null)db.cl.push(o);else db.cl[i]=o},i==null?0:function(){db.cl.splice(i,1)},i==null?0:function(){cdet(i)})};
 var _vb=V.bosh;V.bosh=function(){return _vb()+secDue()+secOwe()+secVil()};
 draw();
}catch(e){if(window.console)console.error("bosh-plus:",e)}
