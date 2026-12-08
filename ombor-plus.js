/* Omborchi: Ombor "Tez kirim" qatori, xo'jalik buyumlariga mos birlik yozuvi, mijozni o'chirish tugmasi */
var QK="";
function qfind(name){var t=String(name||"").trim().toLowerCase();if(!t)return{k:-1};
 var ex=-1,part=[];db.stock.forEach(function(s,k){var w=String(s.w||"").toLowerCase();if(w===t)ex=k;else if(w.indexOf(t)>-1)part.push(k)});
 if(ex>-1)return{k:ex};if(part.length===1)return{k:part[0]};return{k:-1,many:part.length>1}}
function qinfo(){var el=$("qk_i");if(!el)return;var r=qfind($("qk_n").value),n=num($("qk_q").value),s=r.k>-1?db.stock[r.k]:null;
 el.innerHTML=s?'Hozir: <b>'+f(s.q||0)+' '+esc(s.u||"")+'</b>'+(n?' → keyin: <b class="in">'+f((s.q||0)+n)+' '+esc(s.u||"")+'</b>':''):(r.many?'Bir nechta tovar mos keldi, to‘liqroq yozing':'')}
function qadd(k){var e=$("qk_q");e.value=k?String(Math.round((num(e.value)+k)*1000)/1000):"";QK="";qinfo()}
function qkirim(){var ne=$("qk_n"),qe=$("qk_q"),name=ne.value.trim(),n=num(qe.value);
 if(!name){ne.focus();return}
 if(!(n>0)){qe.focus();return}
 var r=qfind(name);
 if(r.many){QK="Bir nechta tovar mos keldi, nomini to‘liqroq yozing";draw();return}
 if(r.k<0){if(confirm("“"+name+"” ombor ro‘yxatida yo‘q. Yangi tovar sifatida qo‘shaymi?")){sform();var a=$("f_w"),b=$("f_q");if(a)a.value=name;if(b)b.value=n}return}
 var s=db.stock[r.k];s.q=(s.q||0)+n;save();
 QK="✅ "+s.w+": +"+f(n)+" "+(s.u||"")+" kirim qilindi. Hozir: "+f(s.q)+" "+(s.u||"");draw()}
function qkCard(){return'<div class="c"><h4>Tez kirim · yangi tovar keldi</h4>'+(QK?'<p class="in" style="margin:0 0 8px"><b>'+esc(QK)+'</b></p>':'')+
 '<input id="qk_n" list="qk_l" placeholder="Tovar nomi" autocomplete="off" oninput="QK=\'\';qinfo()"><datalist id="qk_l">'+db.stock.map(function(s){return'<option value="'+esc(s.w)+'">'}).join("")+'</datalist>'+
 '<div class="row" style="margin:8px 0"><input id="qk_q" inputmode="decimal" placeholder="Soni" oninput="QK=\'\';qinfo()" onkeydown="if(event.key===\'Enter\')qkirim()" style="margin:0"><button class="b" onclick="qkirim()">+ Kirim</button></div>'+
 '<div class="row" style="margin:0 0 6px">'+[1,5,10,50,100].map(function(k){return'<button class="s" style="margin:0;padding:9px 2px" onclick="qadd('+k+')">+'+k+'</button>'}).join("")+'<button class="s" style="margin:0;padding:9px 2px" onclick="qadd(0)">0</button></div>'+
 '<div id="qk_i" style="font-size:13px"></div></div>'}
function cclose(i){var c=db.cl[i];if(!c)return;var b=cb(c),m="“"+c.w+"” mijozi butunlay o‘chiriladi"+(c.l.length?" ("+c.l.length+" ta yozuv bilan)":"")+".";
 if(b>0.001)m+="\n\n⚠️ Bu mijozning qarzi bor: "+f(b)+" "+c.c+". O‘chirsangiz qarz ham hisobdan chiqadi.";
 if(!confirm(m+"\n\nDavom etilsinmi?"))return;
 if(b>0.001&&!confirm("Qarz "+f(b)+" "+c.c+" yo‘qoladi. Aniq o‘chiraymi?"))return;
 db.cl.splice(i,1);save();closeM();draw()}
try{
 var _vo=V.ombor;V.ombor=function(){return _vo().replace("<h2>Ombor</h2>","<h2>Ombor</h2>"+qkCard())};
 var _sf4=sform;sform=function(i){_sf4(i);var e=$("f_u");if(e&&e.parentNode&&e.parentNode.firstChild&&e.parentNode.firstChild.nodeType===3)e.parentNode.firstChild.nodeValue="Birlik (dona, quti, kg, litr...)"};
 var _cd2=cdet;cdet=function(i){_cd2(i);var rs=$("sh").querySelectorAll(".row");if(rs[1])rs[1].insertAdjacentHTML("afterend",'<div class="row"><button class="b d" onclick="cclose('+i+')">🗑 Aloqa tugadi · mijozni o‘chirish</button></div>')};
 draw();
}catch(e){if(window.console)console.error("ombor-plus:",e)}
