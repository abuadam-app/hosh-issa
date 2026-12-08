/* قسم إيمانيات: قرآن (تنزيل، نص عثماني) + مواقيت صلاة (الهيئة المصرية) + أذكار (حصن المسلم) + تذكير وتسبيح وقبلة.
   كل المحتوى من مصادر موثقة مذكورة في شاشة المصادر. شغال بدون إنترنت. */
(function(){
var LS='adam.islam.v1';
var S={city:'hosh',adhan:{fajr:1,dhuhr:1,asr:1,maghrib:1,isha:1},off:{},fs:27,qs:0,qa:0,qsearch:'',
  azd:'',azc:{},azx:'',azrM:0,azrE:0,rem:{on:0,int:60,from:9,to:22},tas:{n:0,tot:0,g:33,p:0}};
try{var x=JSON.parse(localStorage.getItem(LS));if(x)for(var k in x)S[k]=x[k]}catch(e){}
function save(){try{localStorage.setItem(LS,JSON.stringify(S))}catch(e){}}
var CITIES=[{k:'alex',n:'الإسكندرية',la:31.2001,ln:29.9187},{k:'hosh',n:'حوش عيسى',la:30.905833,ln:30.29161},{k:'dam',n:'دمنهور',la:31.04056,ln:30.47},{k:'cai',n:'القاهرة',la:30.0444,ln:31.2357}];
function city(){for(var i=0;i<CITIES.length;i++)if(CITIES[i].k===S.city)return CITIES[i];return CITIES[0]}
var PN=[['fajr','الفجر'],['sunrise','الشروق'],['dhuhr','الظهر'],['asr','العصر'],['maghrib','المغرب'],['isha','العشاء']];
function times(d){d=d||new Date();var c=city(),tz=-d.getTimezoneOffset()/60;return window.Prayer.calc(d.getFullYear(),d.getMonth()+1,d.getDate(),c.la,c.ln,tz)}
function tAdj(t,k){return t==null?null:t+((S.off[k]||0)/60)}
function thm(h){if(h==null)return'—';h=((h%24)+24)%24;var H=Math.floor(h),M=Math.round((h-H)*60);if(M===60){M=0;H=(H+1)%24}var ap=H<12?'ص':'م',h12=H%12||12;return '<bdi>'+h12+':'+(M<10?'0':'')+M+' '+ap+'</bdi>'}
function ard(n){return String(n).replace(/\d/g,function(c){return '٠١٢٣٤٥٦٧٨٩'[+c]})}
function nextP(){var now=new Date(),t=times(now),h=now.getHours()+now.getMinutes()/60+now.getSeconds()/3600;
  for(var i=0;i<PN.length;i++){var k=PN[i][0];if(k==='sunrise')continue;var v=tAdj(t[k],k);if(v!=null&&v>h)return{k:k,v:v,d:0}}
  var t2=times(new Date(now.getTime()+86400000));return{k:'fajr',v:tAdj(t2.fajr,'fajr')+24,d:1}}
function pName(k){for(var i=0;i<PN.length;i++)if(PN[i][0]===k)return PN[i][1];return k}
/* أيقونات خطية */
var SV2={
'book':'<path d="M4 4.5A2.5 2.5 0 016.5 2H20v17.5H6.5A2.5 2.5 0 004 22z"/><path d="M4 19.5A2.5 2.5 0 016.5 17H20"/><path d="M9 7h7M9 10.5h5"/>',
'mosque':'<path d="M4 21h16M5 21v-6h14v6M6.5 15c0-4.5 2.5-7 5.5-9 3 2 5.5 4.5 5.5 9M12 6.5V4"/><path d="M10.5 21v-2.5a1.5 1.5 0 013 0V21"/>',
'sun':'<circle cx="12" cy="14" r="4"/><path d="M12 6v2M4.9 10.9l1.5 1.5M19.1 10.9l-1.5 1.5M2 14h2M20 14h2M12 2v1"/>',
'sunset':'<path d="M4 17h16M6 21h12"/><path d="M12 3v6M8.5 6.5L12 10l3.5-3.5"/><path d="M7.5 13.5a4.5 4.5 0 019 0"/>',
'bell':'<path d="M6 9a6 6 0 0112 0c0 5 2 6 2 6H4s2-1 2-6"/><path d="M10 19a2.2 2.2 0 004 0"/>',
'beads':'<circle cx="12" cy="5" r="2.2"/><circle cx="6" cy="8" r="2.2"/><circle cx="18" cy="8" r="2.2"/><circle cx="5" cy="14.5" r="2.2"/><circle cx="19" cy="14.5" r="2.2"/><circle cx="12" cy="17" r="2.2"/><path d="M12 19.5V22"/>',
'compass':'<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
'info':'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>'};
function ic(k){return '<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+SV2[k]+'</svg>'}
/* CSS خاص بالقسم */
var css='@font-face{font-family:AmiriQ;src:url(fonts/AmiriQuran.ttf)}'
+'.itiles{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:4px}'
+'.itile{background:var(--surf);border:1px solid var(--line);border-radius:22px;padding:16px 14px;display:flex;flex-direction:column;gap:8px;text-align:start;color:var(--tx);transition:transform .15s}'
+'.itile:active{transform:scale(.96)}'
+'.itile .ti{width:44px;height:44px;border-radius:15px;background:var(--surf2);display:grid;place-items:center;color:var(--tx)}'
+'.itile .ti svg.i{width:23px;height:23px}'
+'.itile b{font-size:14.5px;font-weight:700}.itile small{color:var(--tx2);font-size:11.5px;line-height:1.5}'
+'.qtxt{font-family:AmiriQ,SansA,serif;line-height:2.3;text-align:justify}'
+'.qbm{background:linear-gradient(135deg,rgba(95,211,182,.14),rgba(164,147,255,.12));border:1px solid var(--line);border-radius:20px;padding:14px 16px;display:flex;align-items:center;gap:12px;width:100%;text-align:start;color:var(--tx);margin-bottom:12px}'
+'.qbm .ti{color:var(--tx)}.qbm b{display:block;font-size:14.5px}.qbm small{color:var(--tx2);font-size:12px}'
+'.qsr{display:flex;align-items:center;gap:12px;width:100%;text-align:start;padding:11px 2px;border-bottom:1px solid var(--line);color:var(--tx)}'
+'.qsr:last-child{border-bottom:0}'
+'.qnum{width:38px;height:38px;flex:none;display:grid;place-items:center;font:700 13px var(--fn);background:var(--surf2);border-radius:50%}'
+'.qsr .rt b{font-size:15px}.qsr .rt small{color:var(--tx2);font-size:11.5px;display:block}'
+'.qhead{text-align:center;margin:6px 0 14px}'
+'.qhead .qb{font-family:AmiriQ,serif;font-size:24px;color:var(--tx);display:block;margin:8px 0 4px}'
+'.qhead small{color:var(--tx2);font-size:12px}'
+'.vmk{font-family:AmiriQ,serif;color:var(--tx2);font-size:.72em;padding:0 2px}'
+'.qtools{display:flex;gap:8px;align-items:center;margin-bottom:12px}'
+'.qtools .chip{flex:1;text-align:center}'
+'.azk{background:var(--surf);border:1px solid var(--line);border-radius:22px;padding:16px;margin-bottom:10px}'
+'.azk .t{font-size:15.5px;line-height:2.1}'
+'.azk .ft{display:flex;align-items:center;gap:10px;margin-top:12px}'
+'.azc{flex:none;min-width:64px;min-height:52px;border-radius:16px;background:var(--tx);color:var(--bg);font:800 19px var(--fn);transition:transform .12s}'
+'.azc:active{transform:scale(.9)}'
+'.azk.done{opacity:.5}.azk.done .azc{background:var(--surf2);color:var(--tx2)}'
+'.azx{font-size:11.5px;color:var(--tx2);font-weight:700}'
+'.azmore{font-size:12px;color:var(--tx2);line-height:1.9;border-top:1px solid var(--line);margin-top:10px;padding-top:10px}'
+'.azmore b{color:var(--tx)}'
+'.ptrow{display:flex;align-items:center;gap:12px;padding:13px 2px;border-bottom:1px solid var(--line)}'
+'.ptrow:last-child{border-bottom:0}'
+'.ptrow .pn{flex:1;font-weight:700;font-size:15px}'
+'.ptrow .pt{font:800 16px var(--fn)}'
+'.ptrow.next .pn,.ptrow.next .pt{color:var(--green)}'
+'.ptgl{width:44px;height:28px;border-radius:20px;background:var(--surf3);position:relative;flex:none;transition:background .2s}'
+'.ptgl:after{content:"";position:absolute;top:3px;inset-inline-start:3px;width:22px;height:22px;border-radius:50%;background:#fff;transition:transform .25s}'
+'.ptgl.on{background:var(--tx)}'
+'.ptgl.on:after{background:var(--bg)}'
+'.ptgl.on:after{transform:translateX(-16px)}'
+'.npbig{text-align:center;padding:18px 0 8px}'
+'.npbig small{color:var(--tx2);font-size:13px;display:block}'
+'.npbig .t{font:800 40px/1.4 var(--fn)}'
+'.npbig .cd{font:700 16px var(--fn);color:var(--green)}'
+'.tasb{text-align:center;padding:14px 0 6px}'
+'.tasb .ph{font:800 24px var(--fn);margin-bottom:8px;min-height:34px}'
+'.tasb .cnt{font:800 64px/1.2 var(--fn)}'
+'.tasb .tot{color:var(--tx2);font-size:12.5px}'
+'.tastap{width:120px;height:120px;border-radius:50%;background:var(--tx);color:var(--bg);font:800 20px var(--fn);margin:16px auto 6px;display:grid;place-items:center;transition:transform .1s;box-shadow:0 10px 30px rgba(255,255,255,.12)}'
+'.tastap:active{transform:scale(.92)}'
+'.qibw{text-align:center;padding:10px 0}'
+'.qibd{position:relative;width:210px;height:210px;margin:10px auto;border:1px solid var(--line);border-radius:50%}'
+'.qibd .nd{position:absolute;inset:0;display:grid;place-items:start center;font:700 13px var(--fn);color:var(--tx2);padding-top:6px}'
+'.qibd .ar{position:absolute;inset:0;display:grid;place-items:center;transition:transform .3s}'
+'.cr li{margin-bottom:10px;line-height:1.9;font-size:13px;color:var(--tx2)}'
+'.cr b{color:var(--tx)}.cr ul{padding-inline-start:18px;margin:8px 0}'
+'.iback{display:flex;align-items:center;gap:10px;margin-bottom:14px}'
+'.iback button{width:40px;height:40px;border-radius:50%;background:var(--surf);border:1px solid var(--line);display:grid;place-items:center;color:var(--tx);font-size:17px}'
+'.iback b{font:800 20px var(--fn)}'
+'.ay{display:inline;padding:0;background:none;border:0;color:inherit;font:inherit;line-height:inherit;cursor:pointer;text-align:justify}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
/* تحميل القرآن عند الحاجة */
var qLoading=false;
function loadQ(cb){if(window.QURAN)return cb();if(qLoading)return;qLoading=true;var s=document.createElement('script');s.src='quran.js';s.onload=function(){qLoading=false;cb()};s.onerror=function(){qLoading=false;toast('مش قادر أحمّل نص القرآن')};document.head.appendChild(s)}
function stripBism(t){var p=t.split(' ');return p.length>4?p.slice(4).join(' '):t}
function ayahTxt(si,ai){var t=window.QURAN[si][2][ai];if(si>=1&&si!==8&&ai===0)t=stripBism(t);return t}
function normA(s){return String(s).replace(/[ً-ٰۖ-ۭ]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه')}
/* ---------- الشاشات ---------- */
var ISUB='home';
function hdr(t){return '<div class="iback"><button data-isub="home" aria-label="رجوع">→</button><b>'+t+'</b></div>'}
function tile(sub,icn,b,sm){return '<button class="itile" data-isub="'+sub+'"><span class="ti">'+ic(icn)+'</span><b>'+b+'</b><small>'+sm+'</small></button>'}
function azLeft(kind){if(S.azd!==today())return -1;var n=0;(window.AZKAR||[]).forEach(function(a){if(kind===1&&a.k===2)return;if(kind===2&&a.k===1)return;var r=S.azc[a.o];n+=(r==null?a.c:r)});return n}
function scrHome(){
  var np=nextP(),h=Math.floor(np.v),m=Math.round((np.v-h)*60);if(m===60){m=0;h++}
  var nl=pName(np.k)+' '+thm(np.v%24),cd=Math.max(h*60+m-(new Date().getHours()*60+new Date().getMinutes()),0);
  var azm=azLeft(1),aze=azLeft(2);
  var h='<div class="pg"><div class="hdr"><div class="brand"><b>إسلاميات</b></div></div>';
  h+='<div class="itiles">';
  h+=tile('quran','book','القرآن الكريم','كامل بالرسم العثماني، بدون إنترنت');
  h+=tile('prayer','mosque','مواقيت الصلاة',city().n+' · القادمة: '+nl);
  h+=tile('azkar1','sun','أذكار الصباح',(azm<0?'':'متبقي '+azm+' · ')+'من حصن المسلم');
  h+=tile('azkar2','sunset','أذكار المساء',(aze<0?'':'متبقي '+aze+' · ')+'من حصن المسلم');
  h+=tile('remind','bell','تذكير','الصلاة على النبي ﷺ'+(S.rem.on?' · كل '+S.rem.int+' د':' · مقفول'));
  h+=tile('tasbih','beads','تسبيح','عدّاد: '+ard(S.tas.tot)+' تسبيحة');
  h+=tile('qibla','compass','اتجاه القبلة','حساب بدون إنترنت');
  h+=tile('credits','info','المصادر','تنزيل، حصن المسلم، الهيئة المصرية');
  h+='</div></div>';
  return h}
/* القرآن */
function scrQuran(){
  if(!window.QURAN){loadQ(function(){render(true)});return '<div class="pg">'+hdr('القرآن الكريم')+'<div class="card empty"><span class="e">📖</span>بنحمّل نص القرآن… لحظة واحدة بس</div></div>'}
  var h='<div class="pg">'+hdr('القرآن الكريم');
  if(S.qs>0){var s0=window.QURAN[S.qs-1];h+='<button class="qbm" data-qs="'+S.qs+'"><span class="ti">'+ic('book')+'</span><span><b>كمّل من حيث وقفت</b><small>سورة '+s0[0]+(S.qa?' · الآية '+ard(S.qa):'')+'</small></span></button>'}
  h+='<label class="search" style="margin-bottom:10px">🔍<input id="iq" placeholder="دوّر باسم السورة" value="'+esc(S.qsearch||'')+'"></label><div class="card" style="padding:4px 14px">';
  var q=normA(S.qsearch||''),n=0;
  for(var i=0;i<114;i++){var s=window.QURAN[i];if(q&&normA(s[0]).indexOf(q)<0&&String(i+1)!==q)continue;n++;
    h+='<button class="qsr" data-qs="'+(i+1)+'"><span class="qnum">'+ard(i+1)+'</span><span class="rt"><b>سورة '+esc(s[0])+'</b><small>'+(s[1]==='م'?'مكية':'مدنية')+' · '+ard(s[2].length)+' آية</small></span><span style="color:var(--tx3)">‹</span></button>'}
  if(!n)h+='<div class="empty" style="padding:20px">مفيش سورة بالاسم ده</div>';
  return h+'</div></div>'}
function scrReader(){
  if(!window.QURAN){loadQ(function(){render(true)});return '<div class="pg">'+hdr('القرآن الكريم')+'<div class="card empty">بنحمّل…</div></div>'}
  var si=(ISLAM.rs||1)-1,s=window.QURAN[si];
  var h='<div class="pg">'+hdr('سورة '+s[0]);
  h+='<div class="qtools">';
  h+='<button class="chip" data-qn="prev"'+(si===0?' disabled style="opacity:.3"':'')+'>‹ السابقة</button>';
  h+='<button class="chip" data-qfs="-1">أ−</button><button class="chip" data-qfs="1">أ+</button>';
  h+='<button class="chip" data-qn="next"'+(si===113?' disabled style="opacity:.3"':'')+'>التالية ›</button></div>';
  h+='<div class="card" style="padding:18px"><div class="qhead"><small>'+(s[1]==='م'?'مكية':'مدنية')+' · '+ard(s[2].length)+' آية · الجزء ده بيتحفظ على موبايلك</small>';
  if(si!==0&&si!==8)h+='<span class="qb">'+esc(window.QURAN[0][2][0])+'</span>';
  h+='</div><div class="qtxt" style="font-size:'+S.fs+'px">';
  for(var a=0;a<s[2].length;a++){h+='<button class="ay" data-qa="'+(si+1)+':'+(a+1)+'">'+esc(ayahTxt(si,a))+' <span class="vmk">﴿'+ard(a+1)+'﴾</span></button> '}
  h+='</div><p style="text-align:center;color:var(--tx3);font-size:11px;margin-top:12px">اضغط على أي آية لتحفظ مكانك في القراءة</p></div></div>';
  return h}
/* مواقيت الصلاة */
function adhanLast(){try{return JSON.parse(Adhan.lastResult())}catch(e){return null}}
function adhanResLine(d){
  if(!d||!d.at)return '';
  if(Date.now()-d.at>6*3600*1000)return '';
  if(d.ok)return '<p style="color:var(--green);font-size:11.5px;margin:2px 4px">آخر تجربة: شغال ✓ على صوت '+(String(d.stream||'').indexOf('ALARM')===0?'المنبه':'الوسائط')+(d.bgAlarm?' والتطبيق مقفول':'')+'</p>';
  return '<p style="color:var(--red);font-size:11.5px;margin:2px 4px;line-height:1.7">مش قادر أشغّل الصوت: '+esc(d.err||'سبب مش معروف')+'<br><span style="color:var(--tx3);font-size:10.5px">'+esc(d.diag||'')+'</span></p>'
}
function adhanTest(){
  var ok=false;
  try{ok=!!(window.Adhan&&Adhan.test&&Adhan.test())}catch(e){ok=false}
  if(!ok){try{if(window.Islam&&Islam.testAdhan)Islam.testAdhan()}catch(e){}}
  var b=document.getElementById('adhnres');
  if(b)b.innerHTML='<p style="color:var(--tx2);font-size:11.5px;margin:2px 4px">بيجرّب يشغّل الأذان…</p>';
  setTimeout(function(){
    var d=null;try{d=JSON.parse(Adhan.lastResult())}catch(e){}
    var x=document.getElementById('adhnres');
    if(x&&d)x.innerHTML=adhanResLine(d);
  },3500);
}
function adhanTestIn2(){
  var ok=false;
  try{ok=!!(window.Adhan&&Adhan.testIn2&&Adhan.testIn2())}catch(e){ok=false}
  var b=document.getElementById('adhnres');
  if(!ok){if(b)b.innerHTML='<p style="color:var(--red);font-size:11.5px;margin:2px 4px">مش قادر أظبط المنبه</p>';return}
  if(b)b.innerHTML='<p style="color:var(--amber);font-size:11.5px;margin:2px 4px;line-height:1.8">المنبه متسجل. اقفل التطبيق خالص دلوقتي واستنى دقيقتين — لازم تسمع الأذان لوحده. بعد ما تسمعه افتح التطبيق تاني وشوف السطر اللي فوق.</p>';
}
function shortOn(){try{if(window.Adhan&&Adhan.isShort)return !!Adhan.isShort()}catch(e){}return false}
function scrPrayer(){
  var t=times(),np=nextP(),now=new Date(),rem=Math.round((np.v-(now.getHours()+now.getMinutes()/60+now.getSeconds()/3600))*60);
  var rh=Math.floor(rem/60),rm=rem%60;
  var h='<div class="pg">'+hdr('مواقيت الصلاة');
  h+=(window.WEB?'<div class="card" style="padding:12px 14px;margin:2px 0 10px"><b style="font-size:13.5px">الأذان مش في نسخة المتصفح</b><p style="margin:6px 0 0;color:var(--tx2);font-size:12.5px;line-height:1.85">المواقيت تحت مظبوطة بنفس طريقة التطبيق، بس الصوت والإشعارات محتاجين تطبيق الأندرويد. <a href="https://github.com/abuadam-app/hosh-issa/releases/latest" style="color:var(--green)">صفحة التحميل</a></p></div>':'<div style="display:flex;gap:8px;margin:2px 0 8px"><button class="big" data-ptest="1" style="flex:1;margin:0;font-size:14px">🔊 اسمع الأذان</button><button class="big sec2" data-ptest2="1" style="flex:1;margin:0;font-size:13px">⏱️ جرّب بعد دقيقتين</button></div><div id="adhnres">'+adhanResLine(adhanLast())+'</div><p style="color:var(--tx3);font-size:11.5px;margin:8px 4px 12px">«جرّب بعد دقيقتين» بيظبط منبه حقيقي زي منبه الصلاة: دوس عليه، اقفل التطبيق خالص من التطبيقات الأخيرة، واستنى — لازم تسمع الأذان لوحده</p>');
  if(window.Adhan&&Adhan.isShort){var shOn=shortOn();h+='<div class="card" style="padding:12px 16px;display:flex;align-items:center;gap:10px;margin:0 0 8px"><span style="flex:1;font-size:13.5px">أذان قصير<small style="display:block;color:var(--tx3);font-size:11.5px;margin-top:3px;line-height:1.7">تكبيرة قصيرة بدل الأذان الكامل — نفس الإشعار ونفس وقت الصلاة</small></span><button class="ptgl'+(shOn?' on':'')+'" data-pshort="1" aria-label="أذان قصير"></button></div>'}
  h+='<div class="chips">'+CITIES.map(function(c){return '<button class="chip'+(S.city===c.k?' on':'')+'" data-pcity="'+c.k+'">'+c.n+'</button>'}).join('')+'</div>';
  h+='<div class="card"><div class="npbig"><small>الصلاة القادمة'+(np.d?' (بكرة)':'')+'</small><span class="t">'+pName(np.k)+'</span><span class="cd" id="npcd">فاضل '+(rh?ard(rh)+' ساعة و':'')+ard(rm)+' دقيقة</span></div>';
  PN.forEach(function(p){var k=p[0],v=tAdj(t[k],k),isN=(k===np.k&&!np.d),on=S.adhan[k];
    h+='<div class="ptrow'+(isN?' next':'')+'"><span class="pn">'+p[1]+'</span><span class="pt">'+thm(v)+'</span>';
    if(k!=='sunrise'){var of=S.off[k]||0;
      h+='<button class="chip" style="flex:none;min-height:34px;padding:0 10px;font-size:11px" data-poff="'+k+'"'+(of?'':' disabled style="opacity:.35"')+'>'+(of?((of>0?'+':'')+of+' د'):'بتوقيتها')+'</button>';
      if(!window.WEB)h+='<button class="ptgl'+(on?' on':'')+'" data-ptog="'+k+'" aria-label="أذان '+p[1]+'"></button>'}
    h+='</div>'});
  h+='</div>';
  h+='<p style="color:var(--tx2);font-size:12px;line-height:1.9;margin:10px 4px">التوقيت بالطريقة المصرية (الهيئة العامة للمساحة): الفجر ١٩٫٥° والعشاء ١٧٫٥°، بدون إنترنت. '+(window.WEB?'':'المفتاح بجانب كل صلاة يشغّل إشعار الأذان في وقتها. ')+'اضغط على زرار الدقائق لو حابب تقدّم أو تأخّر أي صلاة.</p>';
  var stx=brStatus();
  if(stx){h+='<div class="card" style="padding:14px 16px;margin-top:4px"><b style="font-size:13.5px">فحص الإشعارات والتنبيهات</b>';
    function row(ok,label,btn){return '<div style="display:flex;align-items:center;gap:8px;margin-top:10px;font-size:13px"><span>'+(ok?'✅':'⚠️')+'</span><span style="flex:1">'+label+'</span>'+(btn||'')+'</div>'}
    h+=row(stx.notif,'الإشعارات '+(stx.notif?'مفتوحة':'مقفولة من النظام'),stx.notif?'':'<button class="chip" data-pset="notif">افتحها</button>');
    h+=row(stx.exact,'المنبهات الدقيقة '+(stx.exact?'شغالة':'مقفولة'),stx.exact?'':'<button class="chip" data-pset="alarm">فعّلها</button>');
    h+=row(stx.batt,'البطارية '+(stx.batt?'بدون قيود':'مقيدة - ممكن تأخر الأذان'),stx.batt?'':'<button class="chip" data-pbatt="1">بدون قيود</button>');
    var br=(stx.brand||''),hint='',hbtn='';
    if(/xiaomi|redmi|poco/.test(br)){hint='خطوات شاومي: فعّل التشغيل التلقائي + البطارية بدون قيود فوق';hbtn='<button class="chip" data-pauto="1">التشغيل التلقائي</button>'}
    else if(/samsung/.test(br)){hint='خطوات سامسونج: البطارية غير مقيدة (فوق) + شيل التطبيق من «التطبيقات النائمة» في العناية بالجهاز ← البطارية';hbtn='<button class="chip" data-pset="app">معلومات التطبيق</button>'}
    else if(/oppo|realme|oneplus|oplus/.test(br)){hint='خطوات أوبو/ريلمي: فعّل التشغيل التلقائي + البطارية بدون قيود فوق';hbtn='<button class="chip" data-pauto="1">التشغيل التلقائي</button>'}
    else if(/vivo|iqoo/.test(br)){hint='خطوات فيفو: فعّل Autostart + «استهلاك طاقة عالي في الخلفية» من إعدادات البطارية';hbtn='<button class="chip" data-pauto="1">التشغيل التلقائي</button>'}
    else if(/huawei|honor/.test(br)){hint='خطوات هواوي/هونر: إطلاق التطبيقات ← إدارة يدوية ← فعّل الاختيارات التلاتة';hbtn='<button class="chip" data-pauto="1">إطلاق التطبيقات</button>'}
    else if(/infinix|tecno|itel/.test(br)){hint='خطوات إنفينيكس/تكنو: Phone Master أو Power Marathon ← فعّل التشغيل التلقائي واستبعد التطبيق من التنظيف التلقائي';hbtn='<button class="chip" data-pset="app">معلومات التطبيق</button>'}
    else{hint='من إعدادات التطبيق: خلّي نشاط الخلفية والبطارية بدون قيود';hbtn='<button class="chip" data-pset="app">معلومات التطبيق</button>'}
    h+='<div style="display:flex;align-items:center;gap:8px;margin-top:10px;font-size:13px"><span>📱</span><span style="flex:1">'+hint+'</span>'+hbtn+'</div>';
    function fmtT(ms){var nd=new Date(ms),td=new Date(),tom=nd.getDate()!==td.getDate(),nh=nd.getHours(),nm2=nd.getMinutes(),nap=nh<12?'ص':'م',nh12=nh%12||12;return '<bdi>'+nh12+':'+(nm2<10?'0':'')+nm2+' '+nap+(tom?' (بكرة)':'')+'</bdi>'}
    if(stx.next&&stx.next.t){
      if(stx.next.ta)h+='<p style="margin:6px 0 0;font-size:12px;color:var(--green)">⏰ أقرب أذان مجدول: '+stx.next.tia+' - '+fmtT(stx.next.ta)+'</p>';
      if(stx.next.td)h+='<p style="margin:6px 0 0;font-size:12px;color:var(--green)">📿 أقرب ذِكر مجدول: '+stx.next.tid+' - '+fmtT(stx.next.td)+'</p>';
      else if(!S.azrM&&!S.azrE&&!S.rem.on)h+='<p style="margin:6px 0 0;font-size:12px;color:var(--tx2)">📿 الأذكار التلقائية مقفولة - فعّلها من شاشة «تذكير» في إسلاميات.</p>';
      h+='<p style="margin:6px 0 0;font-size:11.5px;color:var(--tx3)">'+(stx.next.n||0)+' تنبيه في قايمة الجدولة.</p>'}
    else h+='<p style="margin:10px 0 0;font-size:12px;color:var(--amber)">⚠️ مفيش تنبيهات مجدولة دلوقتي - اقفل التطبيق وافتحه تاني وهتتجدول لوحدها.</p>';
      var AR=(stx.next&&stx.next.armed)||0;
      h+='<p style="margin:10px 0 0;font-size:12px;color:'+(AR?'var(--green)':'var(--amber)')+'">'+(AR?'⏱️ المنبه متسجل في النظام: '+(stx.next.ati||'')+' - '+fmtT(AR):'⚠️ مفيش منبه متسجل في النظام - اقفل التطبيق وافتحه تاني')+'</p>';
    h+='<div style="display:flex;gap:8px;margin-top:12px"><button class="big sec2" style="flex:1;margin:0" data-ptest="1">🔊 جرّب الأذان</button><button class="big sec2" style="flex:1;margin:0" data-pping="1">🔔 جرّب تنبيه</button><button class="big sec2" style="flex:1;margin:0" data-pdhikr="1">📿 جرّب ذِكر</button></div>';
    h+='<p style="margin:10px 0 0;font-size:11.5px;color:var(--tx3)">جرّب تنبيه: هيوصلك إشعار فورًا وواحد بعد دقيقة. لو الفوري وصل والتاني لأ، المشكلة في الجدولة/البطارية. لو الاتنين ماوصلوش، المشكلة في إذن الإشعارات.</p></div>'}
  else h+='<p style="color:var(--tx3);font-size:11.5px;margin:8px 4px">'+(window.WEB?'نسخة المتصفح من غير أذان ومن غير إشعارات — التطبيق المسطب على الموبايل هو اللي بيشغّلهم.':'إشعارات الأذان بتشتغل جوه التطبيق المسطب على الموبايل. خلي التطبيق شغال في الخلفية ومستبعد من توفير البطارية.')+'</p>';
  return h+'</div>'}
function brStatus(){try{if(window.Islam&&Islam.status)return JSON.parse(Islam.status())}catch(e){}return null}
/* الأذكار */
function azResetIfNew(){var t=today();if(S.azd!==t){S.azd=t;S.azc={};S.azx='';save()}}
function scrAzkar(kind){
  azResetIfNew();
  var h='<div class="pg">'+hdr(kind===1?'أذكار الصباح':'أذكار المساء');
  var items=(window.AZKAR||[]).filter(function(a){return kind===1?a.k!==2:a.k!==1});
  var left=0;items.forEach(function(a){var r=S.azc[a.o];left+=(r==null?a.c:r)});
  h+='<div class="card" style="padding:12px 16px;margin-bottom:12px;display:flex;align-items:center;gap:12px"><span class="ti" style="width:40px;height:40px;border-radius:13px;background:var(--surf2);display:grid;place-items:center">'+ic(kind===1?'sun':'sunset')+'</span><span style="flex:1"><b style="font-size:14px">'+(left===0?'خلّصت أذكارك، تقبل الله ✓':'متبقي '+ard(left)+' ذكر')+'</b><small style="display:block;color:var(--tx2);font-size:11.5px">من كتاب حصن المسلم · بتتصفّر كل يوم</small></span><button class="chip" data-azrst="1">من الأول</button></div>';
  items.forEach(function(a){var r=S.azc[a.o];if(r==null)r=a.c;var done=r===0,open=S.azx===''+a.o;
    h+='<div class="azk'+(done?' done':'')+'"><div class="t qtxt" style="font-size:15.5px">'+esc(a.t)+'</div>';
    h+='<div class="ft"><button class="azc" data-azt="'+a.o+'">'+ard(r)+'</button>';
    h+='<span style="flex:1;font-size:11.5px;color:var(--tx2)">'+(a.c>1?'التكرار: '+ard(a.c)+' مرات':'مرة واحدة')+'</span>';
    if(a.f||a.s)h+='<button class="azx" data-azxx="'+a.o+'">'+(open?'إخفاء ▴':'الفضل والمصدر ▾')+'</button>';
    h+='</div>';
    if(open){h+='<div class="azmore">'+(a.f?'<b>الفضل:</b> '+esc(a.f)+'<br>':'')+(a.s?'<b>المصدر:</b> '+esc(a.s):'')+'</div>'}
    h+='</div>'});
  h+='<div class="card" style="padding:12px 16px"><button class="set" style="padding:6px 0;border:0;min-height:44px" data-azrem="'+kind+'"><span class="ic">🔔</span><b>ذكّرني يومياً '+(kind===1?'بعد الفجر':'بعد المغرب')+'</b><span class="sw'+((kind===1?S.azrM:S.azrE)?' on':'')+'"></span></button></div>';
  h+='<p style="color:var(--tx3);font-size:11.5px;margin:10px 4px">المصدر: حصن المسلم للشيخ سعيد القحطاني، والآيات من نص تنزيل المراجع. التفاصيل في شاشة المصادر.</p>';
  return h+'</div>'}
/* التذكير بالصلاة على النبي */
function scrRemind(){
  var h='<div class="pg">'+hdr('التذكير');
  h+='<div class="card" style="padding:16px"><div class="azk" style="border:0;padding:0;margin:0;background:none"><div class="t qtxt" style="text-align:center;font-size:18px">اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ</div></div>';
  h+='<button class="set" style="padding:10px 0;min-height:52px" data-rmon="1"><span class="ic">🔔</span><b>تذكير بالصلاة على النبي ﷺ</b><span class="sw'+(S.rem.on?' on':'')+'"></span></button></div>';
  h+='<div class="sec"><h3>كل قد إيه؟</h3></div><div class="chips">'+[15,30,60,120].map(function(m){return '<button class="chip'+(S.rem.int===m?' on':'')+'" data-rmint="'+m+'">'+(m>=60?'كل '+ard(m/60)+' ساعة':'كل '+ard(m)+' دقيقة')+'</button>'}).join('')+'</div>';
  h+='<div class="sec"><h3>من الساعة كام لكام؟</h3></div><div class="chips">'+[7,8,9,10].map(function(hh){return '<button class="chip'+(S.rem.from===hh?' on':'')+'" data-rmfrom="'+hh+'">من '+ard(hh)+' ص</button>'}).join('')+'</div>';
  h+='<div class="chips">'+[20,21,22,23].map(function(hh){return '<button class="chip'+(S.rem.to===hh?' on':'')+'" data-rmto="'+hh+'">لـ '+ard(hh-12)+' م</button>'}).join('')+'</div>';
  h+='<p style="color:var(--tx2);font-size:12px;line-height:1.9;margin:10px 4px">هيوصلك إشعار هادي بالذكر في المدة اللي اخترتها. عشان الإشعارات توصل في وقتها، استبعد التطبيق من توفير البطارية.</p>';
  return h+'</div>'}
/* التسبيح */
var TPH=['سُبْحَانَ اللَّهِ','الْحَمْدُ لِلَّهِ','اللَّهُ أَكْبَرُ','لَا إِلَهَ إِلَّا اللَّهُ','أَسْتَغْفِرُ اللَّهَ','سُبْحَانَ اللَّهِ وَبِحَمْدِهِ','لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ'];
function scrTasbih(){
  var g=S.tas.g,pc=g>0?Math.min(S.tas.n/g*100,100):0;
  var h='<div class="pg">'+hdr('تسبيح');
  h+='<div class="chips" style="flex-wrap:wrap">'+TPH.map(function(p,i){return '<button class="chip'+(S.tas.p===i?' on':'')+'" data-tasp="'+i+'" style="flex:none">'+p+'</button>'}).join('')+'</div>';
  h+='<div class="card tasb"><div class="ph qtxt">'+TPH[S.tas.p]+'</div><div class="cnt">'+ard(S.tas.n)+'</div><div class="tot">'+(g>0?'الهدف: '+ard(g)+' · ':'')+'الإجمالي: '+ard(S.tas.tot)+'</div>';
  if(g>0)h+='<div class="prog" style="margin:12px 16px 4px"><i style="width:'+pc+'%"></i></div>';
  h+='<button class="tastap" data-tast="1">سَبِّح</button>';
  h+='<div class="chips" style="justify-content:center">'+[33,100,0].map(function(x){return '<button class="chip'+(S.tas.g===x?' on':'')+'" data-tasg="'+x+'">'+(x===0?'بدون هدف':ard(x))+'</button>'}).join('')+'</div>';
  h+='<button class="big sec2" data-tasr="1">تصفير العدّاد</button></div>';
  h+='<p style="color:var(--tx3);font-size:11.5px;margin:10px 4px;text-align:center">العداد بيفضل محفوظ حتى لو قفلت التطبيق</p>';
  return h+'</div>'}
/* القبلة */
var KA={la:21.4225,ln:39.8262};
function qibla(la,ln){var D=Math.PI/180,dL=(KA.ln-ln)*D,a=Math.atan2(Math.sin(dL),Math.cos(la*D)*Math.tan(KA.la*D)-Math.sin(la*D)*Math.cos(dL));return (a/D+360)%360}
function scrQibla(){
  var c=city(),b=qibla(c.la,c.ln),deg=Math.round(b*10)/10;
  var h='<div class="pg">'+hdr('اتجاه القبلة');
  h+='<div class="card qibw"><small style="color:var(--tx2);font-size:12.5px">من '+c.n+' — اتجاه القبلة حوالي <b><bdi>'+deg+'°</bdi></b> من الشمال</small>';
  h+='<div class="qibd"><div class="nd">ش</div><div class="ar" id="qibar" style="transform:rotate('+b+'deg)"><svg width="70" height="70" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l5 9h-3.5v9h-3v-9H7z"/></svg></div><div style="position:absolute;inset:0;display:grid;place-items:end center;padding-bottom:10px"><span style="font-size:22px">🕋</span></div></div>';
  h+='<p style="color:var(--tx2);font-size:12.5px;line-height:1.9">وجّه موبايلك لحد ما السهم يشاور لفوق الشاشة والموبايل ناحية الشمال الحقيقي. لو موبايلك فيه بوصلة هتلف معاك تلقائياً.</p>';
  h+='<p style="color:var(--tx3);font-size:11.5px">الحساب بيتم على موبايلك بدون إنترنت (دائرة عظمى ناحية الكعبة ٢١٫٤٢٢٥°، ٣٩٫٨٢٦٢°). البوصلة بتعتمد على حساسات الموبايل وممكن تحتاج معايرة (حرّك الموبايل على شكل ٨).</p></div>';
  return h+'</div>'}
/* المصادر */
function scrCredits(){
  var h='<div class="pg">'+hdr('المصادر والحقوق');
  h+='<div class="card cr"><ul>';
  h+='<li><b>نص القرآن الكريم:</b> من مشروع تنزيل (Tanzil Project)، النص العثماني الإملائي المراجع، ١١٤ سورة و٦٢٣٦ آية، رخصة CC BY 3.0 — tanzil.net. النص محفوظ على الموبايل وبيتفحص سلامته رقمياً.</li>';
  h+='<li><b>الأذكار:</b> من كتاب حصن المسلم للشيخ سعيد بن علي بن وهف القحطاني، بمصادرها وفضلها كما وردت. الآيات جوه الأذكار من نص تنزيل المراجع.</li>';
  h+='<li><b>مواقيت الصلاة:</b> حساب فلكي على موبايلك بطريقة الهيئة المصرية العامة للمساحة (الفجر ١٩٫٥° والعشاء ١٧٫٥°)، بدون إنترنت.</li>';
  h+='<li><b>صوت الأذان:</b> تسجيل «Beautiful adhan» للمؤلف Adam-synagda على ويكيميديا كومنز، رخصة CC0 (ملكية عامة).</li>';
  h+='<li><b>الأذان القصير:</b> مقطع من تسجيل أذان على ويكيميديا كومنز (ملف Adhan.ogg)، رخصة CC0 (ملكية عامة) — commons.wikimedia.org/wiki/File:Adhan.ogg</li>';
  h+='<li><b>خط القرآن:</b> خط أميري قرآن (Amiri Quran) — SIL Open Font License.</li>';
  h+='</ul><p style="color:var(--tx3);font-size:11.5px;margin:10px 0 0">لو لقيت أي خطأ في نص أو توقيت، قولّنا عشان نصلحه. دقة المواقيت ممكن تختلف دقيقة عن التقويم الرسمي.</p></div>';
  return h+'</div>'}
/* ---------- الجدولة (إشعارات الأذان والتذكير) ---------- */
function ep(y,m,d,hhmm,offm){var x=new Date(y,m-1,d,0,0,0,0);return x.getTime()+Math.round(hhmm*3600000)+(offm||0)*60000}
function schedAll(){
  if(!(window.Islam&&Islam.sched))return;
  var items=[],now=Date.now(),D=60,i,k;
  for(i=0;i<D;i++){var d=new Date(now+i*86400000),t=times(d);
    for(var pi=0;pi<PN.length;pi++){k=PN[pi][0];if(k==='sunrise'||!S.adhan[k])continue;var v=t[k];if(v==null)continue;
      var ms=ep(d.getFullYear(),d.getMonth()+1,d.getDate(),v,(S.off[k]||0));
      if(ms>now)items.push({t:ms,k:'adhan',ti:'حان الآن وقت صلاة '+pName(k),b:'بتوقيت '+city().n})}
    if(S.azrM&&t.fajr!=null){var m1=ep(d.getFullYear(),d.getMonth()+1,d.getDate(),t.fajr,30);if(m1>now)items.push({t:m1,k:'dhikr',ti:'أذكار الصباح',b:'حان وقت أذكار الصباح'})}
    if(S.azrE&&t.maghrib!=null){var m2=ep(d.getFullYear(),d.getMonth()+1,d.getDate(),t.maghrib,30);if(m2>now)items.push({t:m2,k:'dhikr',ti:'أذكار المساء',b:'حان وقت أذكار المساء'})}}
  if(S.rem.on){var step=S.rem.int*60000,d0=new Date();
    for(i=0;i<14;i++){var dd=new Date(now+i*86400000),y=dd.getFullYear(),mo=dd.getMonth()+1,da=dd.getDate();
      var st0=ep(y,mo,da,S.rem.from),en=ep(y,mo,da,S.rem.to);
      for(var ms2=st0;ms2<=en;ms2+=step){if(ms2>now)items.push({t:ms2,k:'dhikr',ti:'صلِّ على النبي ﷺ',b:'اللهم صلِّ وسلم على نبينا محمد'})}}}
  items.sort(function(a,b){return a.t-b.t});
  try{Islam.sched(JSON.stringify(items.slice(0,900)))}catch(e){}}
/* ---------- التفاعل ---------- */
function click(d,t){
  if(d.isub){ISUB=d.isub;location.hash='iman';render();return true}
  if(d.qs){ISLAM.rs=+d.qs;S.qs=ISLAM.rs;S.qa=0;save();ISUB='reader';render();return true}
  if(d.qn){var ns=(ISLAM.rs||1)+(d.qn==='next'?1:-1);if(ns>=1&&ns<=114){ISLAM.rs=ns;S.qs=ns;S.qa=0;save();render(true);$('screen').scrollTop=0}return true}
  if(d.qfs){S.fs=Math.min(Math.max(S.fs+(+d.qfs)*2,18),40);save();render(true);return true}
  if(d.qa){var pp=d.qa.split(':');S.qs=+pp[0];S.qa=+pp[1];save();toast('اتحفظ مكانك: سورة '+window.QURAN[S.qs-1][0]+' آية '+ard(S.qa));return true}
  if(d.pcity){S.city=d.pcity;save();schedAll();render(true);return true}
  if(d.ptog){S.adhan[d.ptog]=S.adhan[d.ptog]?0:1;save();
    if(S.adhan[d.ptog]){try{if(window.Islam&&Islam.ensureNotif)Islam.ensureNotif()}catch(e){}}
    schedAll();render(true);return true}
  if(d.poff){var o=S.off[d.poff]||0;o+=5;if(o>10)o=-10;S.off[d.poff]=o;save();schedAll();render(true);return true}
  if(d.pset){try{if(window.Islam&&Islam.openSettings)Islam.openSettings(d.pset)}catch(e){}return true}
  if(d.pshort){var sv=!shortOn();try{if(window.Adhan&&Adhan.setShort)Adhan.setShort(sv)}catch(e){}toast(sv?'من دلوقتي الأذان القصير':'رجعنا للأذان الكامل');render(true);return true}
  if(d.ptest){adhanTest();return true}
  if(d.ptest2){adhanTestIn2();return true}
  if(d.pping){try{if(window.Islam&&Islam.testPing)Islam.testPing();else toast('الميزة دي بتشتغل جوه التطبيق المسطب')}catch(e){}return true}
  if(d.pdhikr){try{if(window.Islam&&Islam.testDhikr)Islam.testDhikr();else toast('الميزة دي بتشتغل جوه التطبيق المسطب')}catch(e){}return true}
  if(d.pbatt){try{if(window.Islam&&Islam.battOpt)Islam.battOpt()}catch(e){}return true}
  if(d.pauto){try{if(window.Islam&&Islam.autostart)Islam.autostart()}catch(e){}return true}
  if(d.azt){azResetIfNew();var o=+d.azt,r=S.azc[o];var aa=null;(window.AZKAR||[]).forEach(function(a){if(a.o===o)aa=a});if(!aa)return true;
    if(r==null)r=aa.c;if(r>0)r--;S.azc[o]=r;save();
    var card=t.closest('.azk');if(card&&r===0)card.className='azk done';
    t.textContent=ard(r);if(r===0)toast('تقبل الله ✓');
    var left=azLeft(ISUB==='azkar1'?1:2);var bdg=document.querySelector('.card b');if(bdg&&left>=0&&left>0)bdg.textContent='متبقي '+ard(left)+' ذكر';else if(bdg&&left===0)bdg.textContent='خلّصت أذكارك، تقبل الله ✓';
    return true}
  if(d.azxx){S.azx=(S.azx===d.azxx?'':d.azxx);save();render(true);return true}
  if(d.azrst){azResetIfNew();S.azc={};save();render(true);return true}
  if(d.azrem){if(+d.azrem===1)S.azrM=S.azrM?0:1;else S.azrE=S.azrE?0:1;save();schedAll();render(true);return true}
  if(d.rmon){S.rem.on=S.rem.on?0:1;save();schedAll();render(true);return true}
  if(d.rmint){S.rem.int=+d.rmint;save();schedAll();render(true);return true}
  if(d.rmfrom){S.rem.from=+d.rmfrom;save();schedAll();render(true);return true}
  if(d.rmto){S.rem.to=+d.rmto;save();schedAll();render(true);return true}
  if(d.tasp){S.tas.p=+d.tasp;save();render(true);return true}
  if(d.tasg){S.tas.g=+d.tasg;save();render(true);return true}
  if(d.tast){S.tas.n++;S.tas.tot++;
    if(S.tas.g>0&&S.tas.n>=S.tas.g){S.tas.n=0;toast('خلّصت العدد ✓ '+ard(S.tas.g))}
    save();render(true);return true}
  if(d.tasr){S.tas.n=0;save();render(true);return true}
  return false}
function input(id,el){if(id==='iq'){S.qsearch=el.value;save();var p=el.selectionStart;render(true);var e2=$('iq');if(e2){e2.focus();try{e2.setSelectionRange(p,p)}catch(x){}}return true}return false}
var qibBound=false;
function bindQibla(){if(qibBound||ISUB!=='qibla')return;qibBound=true;
  window.addEventListener('deviceorientationabsolute',qibRot,true);
  window.addEventListener('deviceorientation',qibRot,true)}
function qibRot(ev){if(ev.alpha==null)return;var ar=$('qibar');if(!ar)return;var c=city(),b=qibla(c.la,c.ln);ar.style.transform='rotate('+(b-ev.alpha)+'deg)'}
var tickH=null;
function tick(){clearInterval(tickH);tickH=setInterval(function(){
  if(route!=='iman'){clearInterval(tickH);return}
  var el=$('npcd');if(!el)return;
  var np=nextP(),now=new Date(),rem=Math.max(Math.round((np.v-(now.getHours()+now.getMinutes()/60+now.getSeconds()/3600))*60),0);
  el.textContent='فاضل '+(Math.floor(rem/60)?ard(Math.floor(rem/60))+' ساعة و':'')+ard(rem%60)+' دقيقة'},30000)}
/* ---------- الواجهة ---------- */
window.ISLAM={
  rs:1,
  next:function(){var n=nextP();return{k:n.k,name:pName(n.k),v:n.v,d:n.d}},
  cityName:function(){return city().n},
  thm:thm,
  screen:function(){
    var r=ISUB==='quran'?scrQuran():ISUB==='reader'?scrReader():ISUB==='prayer'?scrPrayer():ISUB==='azkar1'?scrAzkar(1):ISUB==='azkar2'?scrAzkar(2):ISUB==='remind'?scrRemind():ISUB==='tasbih'?scrTasbih():ISUB==='qibla'?scrQibla():ISUB==='credits'?scrCredits():scrHome();
    if(ISUB==='qibla')setTimeout(bindQibla,50);
    return r},
  card:function(){return '<button class="dcn" data-go="iman"><svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+SV2.mosque+'</svg><span><b>إسلاميات</b><small>قرآن · مواقيت · أذكار · تسبيح</small></span></button>'},
  click:click,
  input:input,
  back:function(){if(route==='iman'&&ISUB!=='home'){ISUB='home';render();return true}return false},
  boot:function(){schedAll()},
  tick:tick,
  sub:function(){return ISUB}
};
})();
