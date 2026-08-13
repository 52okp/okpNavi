const CACHE_NAME="okpnavi-icons-v1";

self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",event=>event.waitUntil(self.clients.claim()));
self.addEventListener("fetch",event=>{
  const url=new URL(event.request.url);
  if(event.request.method!=="GET"||url.hostname!=="www.google.com"||!url.pathname.startsWith("/s2/favicons"))return;
  event.respondWith(caches.open(CACHE_NAME).then(async cache=>{
    const cached=await cache.match(event.request);
    if(cached)return cached;
    const response=await fetch(event.request);
    if(response.ok||response.type==="opaque")await cache.put(event.request,response.clone());
    return response;
  }));
});
