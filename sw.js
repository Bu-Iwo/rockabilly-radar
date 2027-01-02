/*
  ROCKABILLY RADAR – Offline-Speicher (Service Worker)
  Diese Datei muss nicht angepasst werden.

  Wie es funktioniert:
  - Die App-Dateien und alle Termine werden auf dem Handy zwischengespeichert, damit die App auch ohne Netz startet.
  - Ist eine Internetverbindung da, holt die App immer zuerst die neueste Version von GitHub.
    Neue Termine erscheinen also, sobald du die Dateien hochgeladen hast und die App das nächste Mal geöffnet wird.
  - Kartenbilder (OpenStreetMap) werden nicht gespeichert. Ohne Netz oder ohne Zustimmung zeigt die App die vereinfachte Europakarte.
*/

var CACHE = 'rr-v5';
var DATEIEN = [
  './', 'index.html', 'rechtliches.html', 'europe.js', 'events.js',
  'events-country-1.js', 'events-country-2.js', 'events-country-3.js', 'events-world.js', 'pruefung.js', 'uebersetzung-en.js', 'plz.js',
  'manifest.json', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'apple-touch-icon.png',
  'schriften/yellowtail-400-normal.woff2', 'schriften/bebas-neue-latin-400-normal.woff2',
  'schriften/barlow-condensed-latin-400-normal.woff2', 'schriften/barlow-condensed-latin-600-normal.woff2', 'schriften/barlow-condensed-latin-700-normal.woff2'
];
var WARTEZEIT = 4000;

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) {
      return Promise.all(DATEIEN.map(function (d) {
        return cache.add(new Request(d, { cache: 'reload' })).catch(function () { /* einzelne Datei fehlt: weiter */ });
      }));
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (namen) {
      return Promise.all(namen.filter(function (n) { return n !== CACHE; }).map(function (n) { return caches.delete(n); }));
    }).then(function () { return self.clients.claim(); })
  );
});

/* Zuerst Netz (frische Termine), bei Ausfall oder langsamer Verbindung der gespeicherte Stand */
function netzZuerst(request, istSeite) {
  return new Promise(function (resolve) {
    var fertig = false;
    function ausCache() {
      return caches.match(request, { ignoreSearch: true }).then(function (r) {
        return r || (istSeite ? caches.match('index.html') : null);
      });
    }
    var timer = setTimeout(function () {
      ausCache().then(function (r) { if (r && !fertig) { fertig = true; resolve(r); } });
    }, WARTEZEIT);
    fetch(request.url, { cache: 'no-cache', credentials: 'same-origin' }).then(function (antwort) {
      clearTimeout(timer);
      if (antwort && antwort.ok) {
        var kopie = antwort.clone();
        caches.open(CACHE).then(function (c) { c.put(request.url, kopie); });
      }
      if (!fertig) { fertig = true; resolve(antwort); }
    }).catch(function () {
      clearTimeout(timer);
      ausCache().then(function (r) {
        if (!fertig) { fertig = true; resolve(r || Response.error()); }
      });
    });
  });
}

/* Schriften ändern sich nie: gespeicherte Version sofort, sonst aus dem Netz holen und merken */
function schriften(request) {
  return caches.match(request.url).then(function (gespeichert) {
    return gespeichert || fetch(request).then(function (antwort) {
      if (antwort && antwort.ok) { var kopie = antwort.clone(); caches.open(CACHE).then(function (c) { c.put(request.url, kopie); }); }
      return antwort;
    });
  });
}

self.addEventListener('fetch', function (event) {
  var request = event.request;
  if (request.method !== 'GET') { return; }
  var url = new URL(request.url);
  if (url.origin === self.location.origin) {
    event.respondWith(/\/schriften\//.test(url.pathname) ? schriften(request) : netzZuerst(request, request.mode === 'navigate'));
  }
  /* alles andere (Karte, Buchungsseiten) läuft ganz normal übers Netz */
});
