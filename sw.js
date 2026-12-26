// Service Worker — Maria Antonina Macaluso
// Versione: mam-v11-20261209-external
// Strategia: NETWORK-FIRST per navigation, stale-while-revalidate per assets.

const CACHE_VERSION="mam-v15-20261227-michelangelo";
const CP=`${CACHE_VERSION}-p`,CI=`${CACHE_VERSION}-i`,CS=`${CACHE_VERSION}-s`,CF=`${CACHE_VERSION}-f`;
const PC=["/","/biografia","/michelangelo-macaluso","/filmografia","/photobook","/faq","/contatti","/angelo-faraci","/news/","/manifest.webmanifest","/robots.txt","/sitemap.xml","/icons/icon.svg","/images/hero-maria-antonina.jpg","/intro-loader.js","/af-link-fix.js"];

self.addEventListener("install",e=>{
  e.waitUntil(caches.open(CP).then(c=>c.addAll(PC).catch(()=>{})));
  self.skipWaiting();
});

self.addEventListener("activate",e=>{
  e.waitUntil(
    caches.keys()
      .then(keys=>Promise.all(keys.filter(n=>!n.startsWith(CACHE_VERSION)).map(n=>caches.delete(n))))
      .then(()=>self.clients.claim())
      .then(()=>self.clients.matchAll({type:"window",includeUncontrolled:true}))
      .then(clients=>{clients.forEach(c=>{try{c.postMessage({type:"MAM-SW-RELOAD",version:CACHE_VERSION});}catch(e){}});})
  );
});

function swr(r,c){
  return caches.open(c).then(cache=>
    cache.match(r).then(cached=>{
      const f=fetch(r).then(res=>{
        if(res&&res.status===200&&res.type==="basic")cache.put(r,res.clone()).catch(()=>{});
        return res;
      }).catch(()=>cached);
      return cached||f;
    })
  );
}

function networkFirst(r,c,timeoutMs){
  const timeout=new Promise(resolve=>setTimeout(()=>resolve(null),timeoutMs));
  const network=fetch(r).then(res=>{
    if(res&&res.status===200&&(res.type==="basic"||res.type==="default")){
      caches.open(c).then(cache=>cache.put(r,res.clone()).catch(()=>{}));
      return res;
    }
    return caches.open(c).then(cache=>cache.match(r)).then(c=>c||res);
  }).catch(()=>caches.open(c).then(cache=>cache.match(r)).then(c=>c));
  return Promise.race([network,timeout]).then(result=>{
    if(result)return result;
    return caches.open(c).then(cache=>cache.match(r)).then(c=>c||network);
  });
}

self.addEventListener("fetch",e=>{
  const r=e.request;
  if(r.method!=="GET")return;
  const u=new URL(r.url);
  if(u.origin!==self.location.origin){
    if(u.hostname.includes("fonts.g"))e.respondWith(swr(r,CF));
    return;
  }
  if(r.mode==="navigate"){e.respondWith(networkFirst(r,CP,3000));return;}
  if(r.destination==="image"||u.pathname.match(/\.(jpg|jpeg|png|webp|avif|svg|gif)$/i)){e.respondWith(swr(r,CI));return;}
  if(u.pathname.startsWith("/_next/static/")){e.respondWith(swr(r,CS));return;}
  e.respondWith(swr(r,CS));
});

self.addEventListener("message",e=>{
  if(e.data&&e.data.type==="MAM-SKIP_WAITING")self.skipWaiting();
});
