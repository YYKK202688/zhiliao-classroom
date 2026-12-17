/* 知了课堂 · 离线缓存 Service Worker */
var CACHE = 'zhiliao-v90';
var ASSETS = [
  './',
  './index.html',
  './styles.css',
  './manifest.webmanifest',
  './game.html',
  './game.css',
  './report.html',
  './report.css',
  './print.html',
  './print.css',
  './ios.html',
  './parent.html',
  './parent.css',
  './game.html',
  './game.css',
  './icons/apple-touch-icon.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  'js/anim-core.js',
  'js/anim-easy.js',
  'js/anim-easy10.js',
  'js/anim-easy11.js',
  'js/anim-easy12.js',
  'js/anim-easy13.js',
  'js/anim-easy14.js',
  'js/anim-easy2.js',
  'js/anim-easy3.js',
  'js/anim-easy4.js',
  'js/anim-easy5.js',
  'js/anim-easy6.js',
  'js/anim-easy7.js',
  'js/anim-easy8.js',
  'js/anim-easy9.js',
  'js/anim-high.js',
  'js/anim-high10.js',
  'js/anim-high11.js',
  'js/anim-high12.js',
  'js/anim-high2.js',
  'js/anim-high3.js',
  'js/anim-high4.js',
  'js/anim-high5.js',
  'js/anim-high6.js',
  'js/anim-high7.js',
  'js/anim-high8.js',
  'js/anim-high9.js',
  'js/anim-mid.js',
  'js/anim-mid10.js',
  'js/anim-mid11.js',
  'js/anim-mid12.js',
  'js/anim-mid13.js',
  'js/anim-mid14.js',
  'js/anim-mid2.js',
  'js/anim-mid3.js',
  'js/anim-mid4.js',
  'js/anim-mid5.js',
  'js/anim-mid6.js',
  'js/anim-mid7.js',
  'js/anim-mid8.js',
  'js/anim-mid9.js',
  'js/app.js',
  'js/audio-manifest.js',
  'js/exam-data.js',
  'js/game.js',
  'js/lessons.js',
  'js/parent.js',
  'js/print.js',
  'js/report.js',
  'js/teaching-data.js'
];

self.addEventListener('install', function (e) {
  e.waitUntil(
    caches.open(CACHE).then(function (c) {
      return c.addAll(ASSETS);
    }).then(function () {
      return self.skipWaiting();
    })
  );
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) {
        return caches.delete(k);
      }));
    }).then(function () {
      return self.clients.claim();
    })
  );
});

self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request).then(function (hit) {
      if (hit) return hit;
      return fetch(e.request).then(function (resp) {
        if (resp && resp.ok && e.request.url.indexOf(self.location.origin) === 0) {
          var copy = resp.clone();
          caches.open(CACHE).then(function (c) { c.put(e.request, copy); });
        }
        return resp;
      }).catch(function () {
        return caches.match('./index.html');
      });
    })
  );
});