// Red primero; si no hay conexión, usa la copia guardada (app, Firebase y portadas)
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  const u = new URL(e.request.url);
  if (u.origin !== location.origin && !["www.gstatic.com", "s4.anilist.co"].includes(u.hostname)) return;
  e.respondWith(caches.open("ani-v1").then(async c => {
    try { const r = await fetch(e.request); c.put(e.request, r.clone()); return r; }
    catch { return (await c.match(e.request)) || Response.error(); }
  }));
});
