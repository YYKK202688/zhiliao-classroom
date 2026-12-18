/* 知了课堂 · 离线缓存 Service Worker */
var CACHE = 'zhiliao-v92';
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
      /* 逐个缓存：单个 404 不影响整体，避免 addAll 一处失败让新版永远装不上 */
      return Promise.all(ASSETS.map(function (u) {
        return fetch(new Request(u, { cache: 'reload' })).then(function (res) {
          if (res && res.ok) return c.put(u, res);
        }).catch(function () {});
      }));
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

var NET_TIMEOUT = 3500;

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== location.origin) return;

  /* 音频不拦截：交给浏览器 HTTP 缓存，避免 SW 缓存膨胀到 50MB+ */
  if (/audio/.test(url.pathname) && /\.mp3$/.test(url.pathname)) return;

  /* HTML 页面：network-first（保证更新立刻生效），超时或离线回退缓存 */
  var isDoc = req.mode === 'navigate' || req.destination === 'document' ||
              /\.html$/.test(url.pathname) || url.pathname.slice(-1) === '/';
  if (isDoc) {
    e.respondWith(new Promise(function (resolve) {
      var done = false;
      var timer = setTimeout(function () {
        caches.match(req, { ignoreSearch: true }).then(function (hit) {
          if (!done && hit) { done = true; resolve(hit); }
        });
      }, NET_TIMEOUT);
      fetch(req).then(function (res) {
        clearTimeout(timer);
        if (res && res.ok) {
          var copy = res.clone();
          caches.open(CACHE).then(function (c) { c.put(req, copy); });
        }
        if (!done) { done = true; resolve(res); }
      }).catch(function () {
        clearTimeout(timer);
        if (done) return;
        caches.match(req, { ignoreSearch: true }).then(function (hit) {
          done = true;
          resolve(hit || caches.match('./index.html'));
        });
      });
    }));
    return;
  }

  /* 其他静态资源：stale-while-revalidate（先返回缓存保证速度，同时后台更新） */
  e.respondWith(
    caches.match(req).then(function (hit) {
      var fetchPromise = fetch(req).then(function (res) {
        if (res && res.ok) {
          var copy = res.clone();
          caches.open(CACHE).then(function (c) { c.put(req, copy); });
        }
        return res;
      }).catch(function () { return hit; });
      return hit || fetchPromise;
    })
  );
});
