/* دفتر الحساب - بطاقات الناس: الرصيد المفتوح، عدد الحركات المفتوحة، آخر حركة */
(function(){
  var LP=[];
  function plural(n){return n===1?'حركة واحدة مفتوحة':n===2?'حركتين مفتوحتين':(n>=3&&n<=10)?n+' حركات مفتوحة':n+' حركة مفتوحة'}
  function people(){
    var m={};
    [['toMe',1],['onMe',-1]].forEach(function(p){(db[p[0]]||[]).forEach(function(e){
      if(!e.w)return;
      var o=m[e.w]||(m[e.w]={name:e.w,open:0,cnt:0,last:'',moves:[]});
      var isOpen=!e.s;
      if(isOpen){o.open+=p[1]*e.a;o.cnt++}
      if((e.d||'')>o.last)o.last=e.d||'';
      o.moves.push({e:e,sign:p[1],open:isOpen});
    })});
    var a=Object.keys(m).map(function(k){return m[k]});
    a.sort(function(x,y){
      var xo=x.cnt>0,yo=y.cnt>0;
      if(xo!==yo)return xo?-1:1;
      if(xo)return Math.abs(y.open)-Math.abs(x.open);
      return x.last<y.last?1:x.last>y.last?-1:0;
    });
    return a;
  }
  function amt(v){
    if(pref.hide)return '<span class="am"><bdi>••••</bdi><small>ج</small></span>';
    if(v===0)return '<span class="am" style="color:var(--tx3)"><bdi>0</bdi><small>ج</small></span>';
    return '<span class="am '+(v>0?'pos':'neg')+'"><bdi>'+fmt(Math.abs(v))+'</bdi><small>ج</small></span>';
  }
  window.ledScreen=function(){
    LP=people();
    var tot=0;LP.forEach(function(p){tot+=p.open});
    var h='<div class="pg"><div class="hdr"><div class="brand"><small>أبو أدم</small><b>دفتر الحساب</b></div><div class="icons"><button class="ib" data-go="home" aria-label="رجوع">→</button></div></div>';
    h+='<div class="card" style="text-align:center;padding:20px 16px"><small style="color:var(--tx2)">'+(tot>0?'صافي اللي ليك عند الناس':tot<0?'صافي اللي عليك للناس':'الحساب مع الناس')+'</small><div style="font:800 34px var(--fn);margin-top:6px;'+(tot===0?'color:var(--tx3)':'')+'" class="'+(tot>0?'pos':tot<0?'neg':'')+'">'+(pref.hide?'<bdi>••••</bdi>':'<bdi>'+fmt(Math.abs(tot))+'</bdi>')+' <small style="font-size:13px">ج</small></div></div>';
    if(!LP.length)return h+'<div class="card" style="text-align:center;padding:26px 18px;margin-top:12px"><b>مفيش حسابات مع حد</b><p style="color:var(--tx2);font-size:13px;line-height:1.8;margin:8px 0 0">أول ما تسجّل «ليا» أو «عليا» باسم حد هتلاقيه هنا.</p></div></div>';
    h+='<div class="sec"><h3>الناس</h3><small style="color:var(--tx3);font-size:11.5px">'+LP.length+'</small></div><div class="card" style="padding:0 12px">';
    LP.forEach(function(p,i){
      var open=p.cnt>0;
      h+='<button class="row k-'+(p.open>0?'toMe':p.open<0?'onMe':'')+'" data-ledp="'+i+'"><span class="av">'+esc(p.name.charAt(0))+'</span><span class="rt"><b>'+esc(p.name)+'</b><small>'+(open?(p.open>0?'ليك عنده':p.open<0?'عليك له':'متعادل')+' · '+plural(p.cnt):'كل الحساب متسدد')+(p.last?' · '+dayLabel(p.last):'')+'</small></span>'+amt(open?p.open:0)+'<span style="color:var(--tx3);font-size:20px;margin-inline-start:4px">‹</span></button>';
    });
    return h+'</div></div>';
  };
  window.ledPerson=function(i){
    var p=LP[i];if(!p)return;
    var mv=p.moves.slice().sort(function(a,b){return (a.e.d||'')<(b.e.d||'')?1:-1});
    var h='<div style="text-align:center;margin-bottom:12px"><span class="av" style="margin:0 auto 8px;width:56px;height:56px;font-size:26px">'+esc(p.name.charAt(0))+'</span><b style="font-size:18px">'+esc(p.name)+'</b><div style="margin-top:6px;font:800 28px var(--fn);'+(p.open===0?'color:var(--tx3)':'')+'" class="'+(p.open>0?'pos':p.open<0?'neg':'')+'">'+(pref.hide?'<bdi>••••</bdi>':'<bdi>'+fmt(Math.abs(p.open))+'</bdi>')+' <small style="font-size:12px">ج</small></div><small style="color:var(--tx2)">'+(p.cnt?(p.open>0?'ليك عنده':p.open<0?'عليك له':'متعادل')+' · '+plural(p.cnt):'كل الحساب متسدد')+'</small></div><div class="card rows" style="padding:0 12px;max-height:46vh;overflow:auto">';
    mv.forEach(function(m){
      var e=m.e;
      h+='<button class="row k-'+(m.sign>0?'toMe':'onMe')+(m.open?'':' done')+'" data-open="'+(m.sign>0?'toMe':'onMe')+':'+e.id+'"><span class="rt"><b>'+(m.sign>0?'ليا':'عليا')+(m.open?'':' <span class="tag">اتسدد</span>')+'</b><small>'+dayLabel(e.d)+(e.n?' · '+esc(e.n):'')+'</small></span><span class="am '+(m.open?(m.sign>0?'pos':'neg'):'')+'" style="'+(m.open?'':'color:var(--tx3)')+'">'+(pref.hide?'••••':'<bdi>'+fmt(e.a)+'</bdi>')+'<small>ج</small></span></button>';
    });
    openSheet(h+'</div>');
  };
})();
