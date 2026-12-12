/* 에이블팜 현장 처방 — 오프라인 캐시 (build.ps1 이 만든다, 직접 고치지 말 것) */
var V = 'af-field-202612120952';
var CORE = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './apple-touch-icon.png', '../assets/logo-full.jpg'];
self.addEventListener('install', function (e) { e.waitUntil(caches.open(V).then(function (c) { return c.addAll(CORE); })); self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k.indexOf('af-field-') === 0 && k !== V; }).map(function (k) { return caches.delete(k); })); }));
  self.clients.claim();
});
self.addEventListener('fetch', function (e) {
  var r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== self.location.origin || r.headers.has('range') || /\/video\//.test(r.url)) return; // 영상은 캐시하지 않는다
  e.respondWith(fetch(r).then(function (res) {
    var copy = res.clone(); caches.open(V).then(function (c) { c.put(r, copy); }); return res;
  }).catch(function () { return caches.match(r).then(function (m) { return m || caches.match('./index.html'); }); }));
});