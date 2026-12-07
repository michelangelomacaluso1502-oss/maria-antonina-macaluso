// Service Worker — Maria Antonina Macaluso
// Versione: mam-v9-20261208-netfirst
// Strategia: NETWORK-FIRST per navigation (HTML), stale-while-revalidate per assets.
// Al activate: CANCELLA TUTTE le cache precedenti + forza reload dei client.
// Questo garantisce che ogni visitatore di ritorno veda immediatamente
// la versione piu' recente del sito, senza dover fare refresh manuale.

const CACHE_VERSION="mam-v10c-20261208-bodystart";
const CP=`${CACHE_VERSION}-p`,CI=`${CACHE_VERSION}-i`,CS=`${CACHE_VERSION}-s`,CF=`${CACHE_VERSION}-f`;
const PC=["/","/biografia","/filmografia","/photobook","/faq","/contatti","/angelo-faraci","/manifest.webmanifest","/robots.txt","/sitemap.xml","/icons/icon.svg","/images/hero-maria-antonina.jpg"];

// INSTALL: pre-cache pagine chiave + skipWaiting per prendere il controllo subito
self.addEventListener("install",e=>{
  e.waitUntil(
    caches.open(CP).then(c=>c.addAll(PC).catch(()=>{}))
  );
  self.skipWaiting();
});

// ACTIVATE: cancella TUTTE le cache che non appartengono a questa versione,
// poi claim tutti i client e invia un messaggio di "reload" a ciascuno.
self.addEventListener("activate",e=>{
  e.waitUntil(
    caches.keys()
      .then(keys=>{
        // Cancella OGNI cache che non inizia con la versione corrente
        const toDelete = keys.filter(n=>!n.startsWith(CACHE_VERSION));
        return Promise.all(toDelete.map(n=>caches.delete(n)));
      })
      .then(()=>{
        // Prendi il controllo di tutti i client immediatamente
        return self.clients.claim();
      })
      .then(()=>{
        // Notifica tutti i client controllati di fare reload
        return self.clients.matchAll({type:"window",includeUncontrolled:true});
      })
      .then(clients=>{
        clients.forEach(client=>{
          // Invia un messaggio al client per triggerare il reload via JS
          client.postMessage({type:"MAM-SW-RELOAD",version:CACHE_VERSION}).catch(()=>{});
        });
      })
  );
});

// Helper: stale-while-revalidate (per assets statici)
function swr(r,c){
  return caches.open(c).then(cache=>
    cache.match(r).then(cached=>{
      const f=fetch(r).then(res=>{
        if(res&&res.status===200&&res.type==="basic") cache.put(r,res.clone()).catch(()=>{});
        return res;
      }).catch(()=>cached);
      return cached||f;
    })
  );
}

// Helper: network-first con timeout (per navigation HTML)
// Prova la rete per prima con un timeout di 3s; se fallisce o e' lenta,
// cade sulla cache; se anche la cache e' vuota, restituisce una risposta
// di fallback offline.
function networkFirst(r,c,timeoutMs){
  const timeout = new Promise((resolve)=>{
    setTimeout(()=>resolve(null), timeoutMs);
  });
  const network = fetch(r).then(res=>{
    if(res&&res.status===200&&(res.type==="basic"||res.type==="default")){
      caches.open(c).then(cache=>cache.put(r,res.clone()).catch(()=>{}));
      return res;
    }
    // Se non 200, prova cache
    return caches.open(c).then(cache=>cache.match(r)).then(c=>c||res);
  }).catch(()=>{
    // Network fallita: usa cache
    return caches.open(c).then(cache=>cache.match(r)).then(c=>c);
  });
  return Promise.race([network, timeout]).then(result=>{
    if(result) return result;
    // Timeout scaduto: usa cache
    return caches.open(c).then(cache=>cache.match(r)).then(c=>c||network);
  });
}

// FETCH handler
self.addEventListener("fetch",e=>{
  const r=e.request;
  if(r.method!=="GET")return;
  const u=new URL(r.url);

  // Richieste cross-origin (fonts Google)
  if(u.origin!==self.location.origin){
    if(u.hostname.includes("fonts.g")) e.respondWith(swr(r,CF));
    return;
  }

  // NAVIGATION (HTML pages): network-first con timeout 3s
  // Questo garantisce che gli utenti vedano sempre la versione piu' fresca
  // del sito, cadendo sulla cache solo se offline.
  if(r.mode==="navigate"){
    e.respondWith(networkFirst(r,CP,3000));
    return;
  }

  // Immagini: stale-while-revalidate (performance)
  if(r.destination==="image"||u.pathname.match(/\.(jpg|jpeg|png|webp|avif|svg|gif)$/i)){
    e.respondWith(swr(r,CI));
    return;
  }

  // Static chunks Next.js: stale-while-revalidate
  if(u.pathname.startsWith("/_next/static/")){
    e.respondWith(swr(r,CS));
    return;
  }

  // Default: stale-while-revalidate
  e.respondWith(swr(r,CS));
});

// MESSAGE handler: il client puo' richiedere l'attivazione immediata
self.addEventListener("message",e=>{
  if(e.data&&e.data.type==="MAM-SKIP_WAITING"){
    self.skipWaiting();
  }
});
