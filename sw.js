/* Startseite GCC: nichts im Gerät ablegen, immer frisch aus dem Netz (die Adresse ändert sich). Der Service Worker
   ist nur da, damit Chrome die Seite als App aufs Handy legen kann. */
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== self.location.origin) return;
  e.respondWith(fetch(e.request, {cache: "no-store"}).catch(() => new Response(
    "<!doctype html><meta charset=utf-8><meta name=viewport content='width=device-width'><p style='font:18px sans-serif;padding:20px'>Kein Netz. Bitte später noch einmal tippen.</p>",
    {headers: {"Content-Type": "text/html; charset=utf-8"}})));
});
