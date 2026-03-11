const CACHE_NAME = "gastos-app";

const urlsToCache = [

"/",
"/login.html",
"/index.html",
"/dashboard.html",
"/historial.html",
"/style.css",
"/script.js",
"/dashboard.js",
"/historial.js",
"/login.js"

];

self.addEventListener("install", event => {

event.waitUntil(

caches.open(CACHE_NAME)
.then(cache => cache.addAll(urlsToCache))

);

});

self.addEventListener("fetch", event => {

event.respondWith(

caches.match(event.request)
.then(response => response || fetch(event.request))

);

});