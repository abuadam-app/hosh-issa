/* HI web - تخزين مؤقت عشان يفتح من غير نت. النسخة في اسم الكاش: غيّرها مع كل نشرة. */
var C='hi-web-3';
var CORE=['./','index.html','manifest.webmanifest','web.js','directory.js','streets.js','azkar.js',
  'prayer.js','islam.js','services.js','ledger.js','quran.js','adam.png',
  'data/directory.json','data/services.json','data/board.json',
  'fonts/sans-Regular.woff','fonts/sans-Medium.woff','fonts/sans-Bold.woff',
  'fonts/kufi-Bold.woff','fonts/kufi-ExtraBold.woff',
  'icons/icon-192.png','icons/icon-512.png'];
self.addEventListener('install',function(e){
  e.waitUntil(caches.open(C).then(function(c){
    return Promise.all(CORE.map(function(u){return c.add(u).catch(function(){})}));
  }).then(function(){return self.skipWaiting()}));
});
self.addEventListener('activate',function(e){
  e.waitUntil(caches.keys().then(function(ks){
    return Promise.all(ks.map(function(k){if(k!==C)return caches.delete(k)}));
  }).then(function(){return self.clients.claim()}));
});
self.addEventListener('fetch',function(e){
  var r=e.request;
  if(r.method!=='GET')return;
  var u=new URL(r.url);
  if(u.origin!==location.origin)return;
  if(r.mode==='navigate'){
    e.respondWith(fetch(r).then(function(res){
      var cp=res.clone();caches.open(C).then(function(c){c.put('index.html',cp)});
      return res;
    }).catch(function(){return caches.match('index.html').then(function(m){return m||caches.match('./')})}));
    return;
  }
  /* data files (directory/services/board): network first, so a new directory shows up on the next open */
  if(/\/data\/[^/]+\.json$/.test(u.pathname)){
    e.respondWith(fetch(r).then(function(res){
      if(res&&res.ok){var cp=res.clone();caches.open(C).then(function(c){c.put(r,cp)})}
      return res;
    }).catch(function(){return caches.match(r)}));
    return;
  }
  e.respondWith(caches.match(r).then(function(m){
    var net=fetch(r).then(function(res){
      if(res&&res.ok){var cp=res.clone();caches.open(C).then(function(c){c.put(r,cp)})}
      return res;
    }).catch(function(){return m});
    return m||net;
  }));
});
