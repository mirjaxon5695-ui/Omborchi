/* Omborchi: mijozlar qidiruvi (ism / telefon) + joyida tezkor to‘lov */
var KK=1,QM="";
function qm(c){var t=(c.w+" "+(c.p||"")+" "+(c.a||"")).toLowerCase();if(t.indexOf(q)>-1)return true;var d=q.replace(/\D/g,"");return d.length>=3&&(c.p||"").replace(/\D/g,"").indexOf(d)>-1}
function Lmijoz(){var a=[];db.cl.forEach(function(c,i){if((!q||qm(c))&&(!od||cb(c)>0))a.push([c,i])});
 var h='<div class="c"><h4>Mijozlar: '+a.length+' / '+db.cl.length+'</h4>'+(QM?'<p class="in" style="margin:0 0 8px"><b>'+esc(QM)+'</b></p>':'');
 a.slice(0,CL).forEach(function(p){var c=p[0],b=cb(c);
  h+='<div class="it" onclick="cdet('+p[1]+')"><div><b>'+esc(c.w)+'</b><small>'+esc([c.p,c.a].filter(Boolean).join(" · "))+'</small></div><div>'+(Math.abs(b)>0.001?'<b class="'+(b>0?"out":"in")+'">'+f(b)+' '+c.c+'</b>'+(b>0?'<small>qarz</small>':''):'<span class="mut">—</span>')+'</div></div>';
  if(q&&b>0.001)h+='<div class="row" style="margin:0 0 10px"><input id="qp'+p[1]+'" inputmode="decimal" placeholder="To‘lov summasi" onkeydown="if(event.key===\'Enter\')qpay('+p[1]+')"><button class="b" onclick="qpay('+p[1]+')">To‘lov</button></div>'});
 if(a.length>CL)h+='<button class="s" style="width:100%;margin:8px 0 0" onclick="CL+=60;dq()">Yana ko‘rsatish ('+(a.length-CL)+')</button>';
 return h+(a.length?"":'<p class="mut">Hech narsa topilmadi</p>')+'</div>'}
function qpay(i){var c=db.cl[i],e=$("qp"+i);if(!c||!e)return;var s=num(e.value),b=cb(c);
 if(!s||s<=0){e.focus();return}
 if(s>b+0.001&&!confirm("Summa qarzdan ("+f(b)+" "+c.c+") ko‘p. Baribir yozilsinmi?"))return;
 var d=today();c.l.push({t:"p",s:s,m:"To‘lov",d:d});
 if(KK)db.tx.push({t:"k",s:s,c:c.c,d:d,m:"To‘lov: "+c.w});
 QM="✅ "+c.w+": "+f(s)+" "+c.c+" to‘landi. Qolgan qarz: "+f(Math.max(cb(c),0))+" "+c.c;
 save();dq()}
V.mijoz=function(){return'<h2>Mijozlar</h2><input placeholder="Ism yoki telefon raqamini yozing" value="'+esc(q)+'" oninput="q=this.value.toLowerCase();QM=\'\';CL=60;dq()" style="margin:0 0 8px"><label style="display:flex;gap:8px;align-items:center"><input type="checkbox" style="width:auto;margin:0" onchange="od=this.checked;dq()"'+(od?" checked":"")+'> Faqat qarzdorlar</label><label style="display:flex;gap:8px;align-items:center"><input type="checkbox" style="width:auto;margin:0" onchange="KK=this.checked?1:0"'+(KK?" checked":"")+'> To‘lov kassaga ham yozilsin</label><div id="lst">'+Lmijoz()+'</div>'+fab("cform()")};
var _go=go;go=function(t){QM="";_go(t)};
/* Ombor: birlik tugmalari (dona, quti, metr, kg) */
var UN=["dona","quti","metr","kg"];
var _sf=sform;
sform=function(i){_sf(i);var e=$("f_u");if(!e||!e.parentNode)return;
 var lab=e.parentNode,w=document.createElement("div"),bs=[];
 w.className="row";w.style.margin="-4px 0 12px";
 function mk(){var v=e.value.trim().toLowerCase();bs.forEach(function(b){var on=b.textContent==v;b.style.background=on?"var(--ac)":"none";b.style.color=on?"#fff":"var(--tx)"})}
 UN.forEach(function(u){var b=document.createElement("button");b.type="button";b.className="s";b.textContent=u;b.style.margin="0";b.style.padding="9px 4px";b.onclick=function(){e.value=u;mk()};bs.push(b);w.appendChild(b)});
 lab.parentNode.insertBefore(w,lab.nextSibling);e.oninput=mk;mk()};
