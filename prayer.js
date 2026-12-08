/* مواقيت الصلاة: حساب فلكي بدون إنترنت. طريقة الهيئة المصرية العامة للمساحة: الفجر 19.5° والعشاء 17.5°.
   الصيغ الفلكية المختصرة المعروفة (نفس أسلوب PrayTimes.org). العصر: ظل مثل الشيء (جمهور العلماء). */
(function(){
var D2R=Math.PI/180,R2D=180/Math.PI;
function sin(d){return Math.sin(d*D2R)}function cos(d){return Math.cos(d*D2R)}function tan(d){return Math.tan(d*D2R)}
function asin(x){return Math.asin(x)*R2D}function acos(x){return Math.acos(x)*R2D}function atan(x){return Math.atan(x)*R2D}function acot(x){return Math.atan(1/x)*R2D}
function fix(a,b){a=a-b*Math.floor(a/b);return a<0?a+b:a}
function julian(y,m,d){if(m<=2){y-=1;m+=12}var A=Math.floor(y/100),B=2-A+Math.floor(A/4);return Math.floor(365.25*(y+4716))+Math.floor(30.6001*(m+1))+d+B-1524.5}
function sunPos(jd){var D=jd-2451545.0,g=fix(357.529+0.98560028*D,360),q=fix(280.459+0.98564736*D,360),L=fix(q+1.915*sin(g)+0.020*sin(2*g),360),e=23.439-0.00000036*D,RA=Math.atan2(cos(e)*sin(L),cos(L))*R2D/15;
  RA=fix(RA,24);var dd=asin(sin(e)*sin(L)),eq=q/15-RA;if(eq>12)eq-=24;if(eq<-12)eq+=24;return{decl:dd,eq:eq}}
var CFG={fajr:19.5,isha:17.5,asrF:1};
function T(jd,lat,lng,tz,angle,t,dir){ // time at which sun is `angle` below horizon
  var s=sunPos(jd+t/24),noon=12-s.eq,hA=acos((-sin(angle)-sin(lat)*sin(s.decl))/(cos(lat)*cos(s.decl)))/15;return noon+(dir==='ccw'?-hA:hA)}
function asrT(jd,lat,t,f){var s=sunPos(jd+t/24),a=-acot(f+tan(Math.abs(lat-s.decl)));return a}
function calc(y,m,d,lat,lng,tz,o){o=o||CFG;var jd=julian(y,m,d)-lng/(15*24),
  s=sunPos(jd+0.5),noon=12+tz-lng/15-s.eq;
  function ang(a,t,dir){var s=sunPos(jd+t/24),nn=12+tz-lng/15-s.eq,h=acos((-sin(a)-sin(lat)*sin(s.decl))/(cos(lat)*cos(s.decl)))/15;return dir==='ccw'?nn-h:nn+h}
  var fajr=ang(o.fajr,5,'ccw'),sunrise=ang(0.833,6,'ccw'),dhuhr=noon;
  var asrA=asrT(jd,lat,13,o.asrF),asr=ang(asrA,13,'cw');
  var sunset=ang(0.833,18,'cw'),maghrib=sunset,isha=ang(o.isha,18,'cw');
  return{fajr:fajr,sunrise:sunrise,dhuhr:dhuhr+(o.dh||0)/60,asr:asr,maghrib:maghrib+(o.mg||0)/60,isha:isha}}
function hm(h){h=fix(h+0.5/60,24);var H=Math.floor(h),M=Math.floor((h-H)*60);return(H<10?'0':'')+H+':'+(M<10?'0':'')+M}
window.Prayer={calc:calc,hm:hm,CFG:CFG,ALEX:{lat:31.2001,lng:29.9187,name:'الإسكندرية'}};
})();
