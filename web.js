/* نسخة المتصفح: تسجيل الـservice worker بس. مفيش أذان ولا إشعارات هنا. */
(function(){
  window.WEB=true;
  if('serviceWorker' in navigator){
    window.addEventListener('load',function(){
      navigator.serviceWorker.register('sw.js').catch(function(){});
    });
  }
})();
