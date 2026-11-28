/* Rede primeiro (atualizações aparecem sozinhas), cache quando estiver offline. */
const APP = "paletas-app-v2";   // mude o número se trocar a lista abaixo
const LANG = "paletas-lang";    // idiomas baixados: sobrevive às atualizações
const CORE = [
  "./", "index.html", "manifest.webmanifest",
  "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-512.png", "icons/apple-touch-icon.png",
  ...["300", "400", "500"].flatMap(w => ["latin", "latin-ext"].map(s => `fonts/dm-mono-${s}-${w}-normal.woff2`))
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(APP)
    .then(c => c.addAll(CORE.map(u => new Request(u, { cache: "reload" }))))
    .then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  // só apaga caches antigos deste app (o domínio github.io é compartilhado entre seus sites)
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith("paletas-app-") && k !== APP).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener("fetch", e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== location.origin) return;
  const isLang = url.pathname.includes("/lang/");
  e.respondWith((async () => {
    const cache = await caches.open(isLang ? LANG : APP);
    const cached = await cache.match(req, { ignoreSearch: true })
      || (req.mode === "navigate" ? await cache.match("index.html") : undefined);
    const net = fetch(req.url, { cache: "no-cache" }).then(async res => {
      // idiomas só são atualizados se o usuário já os baixou
      if (res.ok && (!isLang || cached)) await cache.put(req.url, res.clone());
      return res;
    });
    if (!cached) return net;
    const slow = new Promise(ok => setTimeout(ok, 4000, cached));
    return Promise.race([net.then(r => r.ok ? r : cached), slow]).catch(() => cached);
  })());
});
