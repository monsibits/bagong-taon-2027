/* Media Noche 2027 Party Games — offline cache (network-first for pages, cache-first for icons) */
var CACHE = "bagong-taon-2027-v7";
var ASSETS = [
  "./",
  "./index.html",
  "./family-feud.html",
  "./feud-data.js",
  "./fullscreen.js",
  "./festive.js",
  "./festive.css",
  "./bawal-magkasabay.html",
  "./bring-me.html",
  "./sino-ako.html",
  "./boom.html",
  "./simon-says.html",
  "./group-games.js",
  "./group-games.css",
  "./countdown.html",
  "./minute-to-win-it.html",
  "./hula-resolution.html",
  "./puffer-bagong-taon.html",
  "./word-games.html",
  "./host.html",
  "./manifest.json",
  "./icon-192.png",
  "./icon-512.png",
  "./apple-touch-icon.png",
  "./favicon.png"
];

self.addEventListener("install", function (e) {
  e.waitUntil(
    caches.open(CACHE).then(function (c) {
      return Promise.all(ASSETS.map(function (u) {
        return c.add(new Request(u, { cache: "reload" })).catch(function () {});
      }));
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) {
        if (k !== CACHE && k.indexOf("bagong-taon-2027") === 0) return caches.delete(k);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

function putInCache(req, res) {
  if (res && res.ok && res.type === "basic") {
    var copy = res.clone();
    caches.open(CACHE).then(function (c) { c.put(req, copy); });
  }
  return res;
}

self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET") return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  var isPage = (url.pathname.endsWith("/feud-data.js") || url.pathname.endsWith("/fullscreen.js") || url.pathname.endsWith("/festive.js") || url.pathname.endsWith("/festive.css") || url.pathname.endsWith("/group-games.js") || url.pathname.endsWith("/group-games.css")) || req.mode === "navigate" || /\.html$/.test(url.pathname) || /\/$/.test(url.pathname);

  if (isPage) {
    e.respondWith(
      fetch(req, { cache: "no-cache" }).then(function (res) {
        return putInCache(req, res);
      }).catch(function () {
        return caches.match(req, { ignoreSearch: true }).then(function (hit) {
          if (hit) return hit;
          var path = url.pathname.split("/").pop();
          if (path && /\.html$/.test(path)) return caches.match("./" + path);
          return caches.match("./index.html").then(function (h) { return h || caches.match("./"); });
        }).then(function (hit) { return hit || Response.error(); });
      })
    );
    return;
  }

  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then(function (hit) {
      if (hit) return hit;
      return fetch(req).then(function (res) { return putInCache(req, res); })
        .catch(function () { return Response.error(); });
    })
  );
});
