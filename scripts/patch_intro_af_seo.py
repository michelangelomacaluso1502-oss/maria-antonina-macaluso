#!/usr/bin/env python3
"""
Patch unificato per il sito statico di Maria Antonina Macaluso.

Risolve:
1. Animazione intro: ora è UNA sola, iniettata nell'<head> (no FOUC),
   presente su TUTTE le pagine, durata più snella su mobile (2.2s) e desktop (3s).
   Rimuove anche i due overlay duplicati (#intro-fix-overlay e #imf-overlay) in index.html.
2. Link "Enciclopedia digitale — Angelo Faraci": fix difensivo lato client che
   riscrive qualsiasi <a> con testo "Enciclopedia...Faraci" verso
   https://angelo-faraci.vercel.app/ (protezione contro cache SW stantia).
3. Service Worker: bump versione cache mam-v7-20261130-safe -> mam-v8-20261208-introfix
   per forzare l'invalidazione della cache su tutti i visitatori di ritorno.
4. SEO: rimuove gli hreflang fasulli (tutti puntavano alla stessa URL,
   solo l'italiano esiste realmente); mantiene solo it-IT e x-default.

Sicuro e idempotente: può essere rieseguito più volte.
"""
import re
import glob
import os
import sys

ROOT = '/home/z/my-project'

# File HTML da patchare (skip file temporanei/di servizio)
SKIP_FILES = {
    'live_check.html', 'site_home.html', 'commit_page.html',
    '_global-error.html', '_not-found.html',
}

# ---------------------------------------------------------------------------
# 1. BLOCCO HEAD: stile + script che nasconde il body immediatamente
# ---------------------------------------------------------------------------
INTRO_HEAD_MARKER = '/* MAM-INTRO-PRE-v9 */'
INTRO_HEAD_BLOCK = (
    '<style id="mam-intro-pre-css">' + INTRO_HEAD_MARKER + """
html.mam-intro-loading body{visibility:hidden!important}
html.mam-intro-loading #mam-intro-overlay{visibility:visible!important}
#mam-intro-overlay{position:fixed;inset:0;z-index:99999;display:flex;align-items:center;justify-content:center;overflow:hidden;background:radial-gradient(ellipse at 50% 40%,#803322 0%,#7C2D12 35%,#5C2419 70%,#4A1C14 100%);opacity:1;transition:opacity .5s ease-out}
html:not(.mam-intro-loading) #mam-intro-overlay{opacity:0;pointer-events:none}
#mam-intro-overlay .bar{position:absolute;left:0;right:0;background:#000}
#mam-intro-overlay .bar-top{top:0;height:0;animation:mamIntroBar .9s cubic-bezier(.7,0,.3,1) forwards}
#mam-intro-overlay .bar-bot{bottom:0;height:0;animation:mamIntroBar .9s cubic-bezier(.7,0,.3,1) .1s forwards}
@keyframes mamIntroBar{to{height:12vh}}
#mam-intro-overlay .glow{position:absolute;width:70vw;height:70vw;max-width:500px;max-height:500px;border-radius:50%;background:radial-gradient(circle,rgba(255,215,0,.15) 0%,transparent 70%);opacity:0;animation:mamIntroGlow 1.5s ease-out .2s forwards}
@keyframes mamIntroGlow{0%{opacity:0;transform:scale(.4)}50%{opacity:.6;transform:scale(1.1)}100%{opacity:.3;transform:scale(1.2)}}
#mam-intro-overlay .content{position:relative;z-index:4;text-align:center;padding:0 1.5rem}
#mam-intro-overlay .icon{margin-bottom:1.5rem;opacity:0;animation:mamIntroFadeUp .9s ease-out .4s forwards}
#mam-intro-overlay .tag{font-family:Inter,sans-serif;font-size:clamp(9px,1.6vw,11px);font-weight:600;text-transform:uppercase;letter-spacing:.55em;color:#FF6B35;margin-bottom:2rem;opacity:0;animation:mamIntroFadeUp .9s ease-out .7s forwards}
#mam-intro-overlay h1{font-family:Italiana,Cormorant Garamond,serif;font-size:clamp(2.5rem,9vw,5rem);line-height:1.05;margin:0 0 .5rem;opacity:0;animation:mamIntroFadeUp 1s ease-out 1.2s forwards}
#mam-intro-overlay h1 .white{display:block;color:#f5efe4;text-shadow:0 0 60px rgba(245,239,228,.25)}
#mam-intro-overlay h1 .gold{display:block;background:linear-gradient(180deg,#f5d99a 0%,#c9a96a 45%,#8a6f3f 100%);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;font-style:italic}
#mam-intro-overlay .prof{font-family:Cormorant Garamond,serif;font-size:clamp(.8rem,2.2vw,1rem);font-style:italic;color:rgba(245,239,228,.55);letter-spacing:.15em;margin-top:1rem;opacity:0;animation:mamIntroFadeUp .9s ease-out 1.6s forwards}
#mam-intro-overlay .prog{margin:2rem auto 0;width:clamp(8rem,22vw,14rem);height:1px;background:rgba(245,239,228,.15);overflow:hidden;opacity:0;animation:mamIntroFadeUp .5s ease-out 2s forwards}
#mam-intro-overlay .prog-bar{height:100%;width:100%;background:linear-gradient(90deg,transparent,#c9a96a,transparent);animation:mamIntroProgress 1.4s ease-in-out 2s forwards}
@keyframes mamIntroFadeUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}
@keyframes mamIntroProgress{from{transform:translateX(-100%)}to{transform:translateX(100%)}}
@media(prefers-reduced-motion:reduce){html.mam-intro-loading body{visibility:visible!important}#mam-intro-overlay{display:none!important}}
</style>
<script id="mam-intro-pre-js">
(function(){
  // === VERSION GUARD v9 ===
  // Se questa pagina e' stata servita dalla cache SW vecchia, il marker v9
  // mancherebbe. Ma siccome il marker e' iniettato lato server, se il JS
  // gira allora l'HTML e' nuovo. Verifichiamo comunque la coerenza.
  window.MAM_SITE_VERSION = 'v9-20261208-netfirst';
  // === LISTENER PER AUTO-RELOAD QUANDO IL SW AGGIORNA ===
  // Quando il nuovo SW (v9) si attiva, il browser lancia 'controllerchange'.
  // Ricarichiamo la pagina per servire subito la versione fresca.
  if(navigator.serviceWorker){
    navigator.serviceWorker.addEventListener('controllerchange', function(){
      // Evita loop di reload: ricarica una sola volta per sessione
      try{
        if(sessionStorage.getItem('mam-sw-reloaded') === '1') return;
        sessionStorage.setItem('mam-sw-reloaded', '1');
      }catch(e){}
      window.location.reload();
    });
    // Messaggio dal SW (activate event): 'MAM-SW-RELOAD'
    navigator.serviceWorker.addEventListener('message', function(e){
      if(e.data && e.data.type === 'MAM-SW-RELOAD'){
        try{
          if(sessionStorage.getItem('mam-sw-reloaded') === '1') return;
          sessionStorage.setItem('mam-sw-reloaded', '1');
        }catch(err){}
        window.location.reload();
      }
    });
    // Forza il check di un nuovo SW immediatamente
    if(navigator.serviceWorker.getRegistration){
      navigator.serviceWorker.getRegistration().then(function(reg){
        if(reg) reg.update().catch(function(){});
      }).catch(function(){});
    }
  }
  // === INTRO ANIMATION ===
  // Salta se l'utente e' arrivato via back/forward (bfcache)
  try{
    if(window.performance && performance.navigation && performance.navigation.type===2) return;
    if(window.performance && performance.getEntriesByType && performance.getEntriesByType('navigation')[0] && performance.getEntriesByType('navigation')[0].type==='back_forward') return;
  }catch(e){}
  // Salta se preferenze riduzione movimento
  if(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  // Salta se abbiamo gia' ricaricato per SW update in questa sessione
  // (per evitare di mostrare di nuovo l'intro subito dopo il reload)
  try{
    if(sessionStorage.getItem('mam-sw-reloaded') === '1') return;
  }catch(e){}
  // Nascondi il body immediatamente, prima che venga renderizzato
  var docEl = document.documentElement;
  docEl.classList.add('mam-intro-loading');
  // Sicurezza: se qualcosa va storto, rivela dopo 4s massimo
  setTimeout(function(){
    if(docEl.classList.contains('mam-intro-loading')){
      docEl.classList.remove('mam-intro-loading');
      var ov=document.getElementById('mam-intro-overlay'); if(ov) ov.remove();
    }
  }, 4000);
  // Rivela al page-show dal bfcache
  window.addEventListener('pageshow', function(e){
    if(e.persisted){
      docEl.classList.remove('mam-intro-loading');
      var ov=document.getElementById('mam-intro-overlay'); if(ov) ov.remove();
    }
  });
})();
</script>
"""
)

# ---------------------------------------------------------------------------
# 2. BLOCCO BODY: markup overlay + script di rimozione + fix difensivo AF
# ---------------------------------------------------------------------------
INTRO_BODY_MARKER = '<!-- MAM-INTRO-OVERLAY-v9 -->'
INTRO_BODY_BLOCK = INTRO_BODY_MARKER + """
<div id="mam-intro-overlay" aria-hidden="true">
  <div class="bar bar-top"></div>
  <div class="bar bar-bot"></div>
  <div class="glow"></div>
  <div class="content">
    <div class="icon"><svg width="48" height="48" viewBox="0 0 64 64" fill="none"><rect x="6" y="14" width="52" height="36" rx="1.5" stroke="#FF6B35" stroke-width="1.5"/><path d="M28 26L28 38L38 32Z" fill="#FF6B35"/></svg></div>
    <p class="tag">Una Produzione Siciliana</p>
    <h1><span class="white">Maria Antonina</span><span class="gold">Macaluso</span></h1>
    <p class="prof">Attrice &middot; Cinema Siciliano</p>
    <div class="prog"><div class="prog-bar"></div></div>
  </div>
</div>
<script id="mam-intro-remove-js">
(function(){
  var docEl=document.documentElement;
  if(!docEl.classList.contains('mam-intro-loading')){
    var ov=document.getElementById('mam-intro-overlay'); if(ov) ov.remove(); return;
  }
  var isMobile=window.innerWidth<768||/Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
  var dur=isMobile?2200:3000; // ms - piu' snello su mobile
  setTimeout(function(){
    docEl.classList.remove('mam-intro-loading');
    var ov=document.getElementById('mam-intro-overlay');
    if(ov){ setTimeout(function(){ ov.remove(); }, 600); }
  }, dur);
})();
</script>
<script id="mam-af-link-fix">
// Fix difensivo: ogni link con testo "Enciclopedia" + "Faraci" deve puntare
// ad https://angelo-faraci.vercel.app/ (protezione contro cache stantia)
(function(){
  var AF_URL='https://angelo-faraci.vercel.app/';
  function fixLink(a){
    if(!a||!a.getAttribute) return;
    var txt=(a.textContent||'').toLowerCase();
    if(txt.indexOf('enciclopedia')!==-1 && txt.indexOf('faraci')!==-1){
      var h=a.getAttribute('href')||'';
      if(h.indexOf('angelo-faraci.vercel.app')===-1){
        a.setAttribute('href', AF_URL);
        if(!a.getAttribute('target')) a.setAttribute('target','_blank');
        if(!a.getAttribute('rel')) a.setAttribute('rel','noopener noreferrer');
      }
    }
  }
  function fixAll(){
    var links=document.querySelectorAll('a[href]');
    for(var i=0;i<links.length;i++) fixLink(links[i]);
  }
  if(document.readyState==='loading'){
    document.addEventListener('DOMContentLoaded', fixAll);
  } else { fixAll(); }
  // Safety: re-run after load + late rendering
  window.addEventListener('load', fixAll);
  setTimeout(fixAll, 1500);
  // Observer per link iniettati dinamicamente
  if(window.MutationObserver){
    var obs=new MutationObserver(function(mutations){
      for(var i=0;i<mutations.length;i++){
        var m=mutations[i];
        for(var j=0;j<m.addedNodes.length;j++){
          var n=m.addedNodes[j];
          if(n.nodeType===1){
            if(n.tagName==='A') fixLink(n);
            else if(n.querySelectorAll){ var inner=n.querySelectorAll('a[href]'); for(var k=0;k<inner.length;k++) fixLink(inner[k]); }
          }
        }
      }
    });
    if(document.body) obs.observe(document.body,{childList:true,subtree:true});
    else document.addEventListener('DOMContentLoaded',function(){ obs.observe(document.body,{childList:true,subtree:true}); });
  }
})();
</script>
"""

# ---------------------------------------------------------------------------
# 3. Pattern per rimuovere i vecchi overlay duplicati in index.html
# ---------------------------------------------------------------------------
# Rimuove il blocco <script>...intro-fix-overlay...</script> (STEP 1..3)
OLD_INTRO_FIX_PATTERN = re.compile(
    r'<script>\s*\(function\(\)\{\s*// STEP 1: Remove CSS override.*?</script>',
    re.DOTALL
)
# Rimuove il blocco <script>...imf-overlay...</script>
OLD_IMF_PATTERN = re.compile(
    r'<script>\s*\(function\(\)\{\s*if\(window\.matchMedia&&window\.matchMedia\("\(prefers-reduced-motion: reduce\)"\)\.matches\)return;.*?</script>',
    re.DOTALL
)

# ---------------------------------------------------------------------------
# 4. Pattern per pulire hreflang fasulli (manteniamo solo it-IT e x-default)
# ---------------------------------------------------------------------------
HREFLANG_FAKE_PATTERN = re.compile(
    r'<link\s+rel="alternate"\s+hrefLang="(?:en|es|fr|de|pt|ru|zh|ja|ar|hi|ko|tr|pl|nl)"\s+href="[^"]+"\s*/?>',
    re.IGNORECASE
)
# Rimuove anche i duplicati hreflang it / x-default che puntano a / (slash finale)
# mantenendo solo quelli che puntano all'URL canonico corretto della pagina
HREFLANG_DUP_PATTERN = re.compile(
    r'<link\s+rel="alternate"\s+hrefLang="(?:it|x-default)"\s+href="https://mariaantoninamacaluso\.it/"\s*/?>',
    re.IGNORECASE
)


def patch_html_file(fn):
    with open(fn, encoding='utf-8') as f:
        html = f.read()
    original = html
    head_injected = False
    body_injected = False
    changes = []

    # --- Rimuovi vecchi overlay duplicati (solo in index.html, ma sicuro ovunque) ---
    new_html, n1 = OLD_INTRO_FIX_PATTERN.subn('', html)
    if n1:
        changes.append(f'removed {n1} old intro-fix-overlay script(s)')
        html = new_html
    new_html, n2 = OLD_IMF_PATTERN.subn('', html)
    if n2:
        changes.append(f'removed {n2} old imf-overlay script(s)')
        html = new_html

    # --- Rimuovi vecchi marker se presenti (idempotente跨 versione) ---
    # Rimuovi qualsiasi blocco mam-intro-pre-css (v8, v9, future versioni)
    html = re.sub(
        r'<style id="mam-intro-pre-css">/\* MAM-INTRO-PRE-v[0-9]+ \*/.*?</style>',
        '', html, flags=re.DOTALL
    )
    # Rimuovi qualsiasi blocco mam-intro-pre-js
    html = re.sub(
        r'<script id="mam-intro-pre-js">.*?</script>',
        '', html, flags=re.DOTALL
    )
    # Rimuovi qualsiasi blocco mam-intro body (marker v* + overlay + scripts)
    html = re.sub(
        r'<!-- MAM-INTRO-OVERLAY-v[0-9]+ -->.*?<script id="mam-af-link-fix">.*?</script>',
        '', html, flags=re.DOTALL
    )

    # --- Inietta HEAD block subito dopo <head> ---
    if INTRO_HEAD_MARKER not in html:
        m = re.search(r'<head>', html)
        if m:
            insert_at = m.end()
            html = html[:insert_at] + '\n' + INTRO_HEAD_BLOCK + html[insert_at:]
            head_injected = True
            changes.append('injected HEAD intro block')

    # --- Inietta BODY block subito dopo <body ...> ---
    if INTRO_BODY_MARKER not in html:
        m = re.search(r'<body[^>]*>', html)
        if m:
            insert_at = m.end()
            html = html[:insert_at] + '\n' + INTRO_BODY_BLOCK + html[insert_at:]
            body_injected = True
            changes.append('injected BODY intro+AF-fix block')

    # --- Pulisci hreflang fasulli ---
    new_html, n3 = HREFLANG_FAKE_PATTERN.subn('', html)
    if n3:
        changes.append(f'removed {n3} bogus hreflang tags (en/es/fr/.../nl)')
        html = new_html
    new_html, n4 = HREFLANG_DUP_PATTERN.subn('', html)
    if n4:
        changes.append(f'removed {n4} duplicate it/x-default hreflang pointing to /')
        html = new_html

    if html != original:
        with open(fn, 'w', encoding='utf-8') as f:
            f.write(html)
        return True, changes
    return False, changes


def patch_sw():
    sw_path = os.path.join(ROOT, 'sw.js')
    with open(sw_path, encoding='utf-8') as f:
        sw = f.read()
    original = sw
    new_version = 'mam-v9-20261208-netfirst'
    sw = re.sub(
        r'CACHE_VERSION="mam-v[0-9]+-[0-9]+-[a-z0-9-]+"',
        f'CACHE_VERSION="{new_version}"',
        sw
    )
    if sw != original:
        with open(sw_path, 'w', encoding='utf-8') as f:
            f.write(sw)
        return True, [f'bumped SW cache version -> {new_version}']
    return False, []


def main():
    os.chdir(ROOT)
    files = sorted(glob.glob('*.html'))
    total_changed = 0
    for fn in files:
        if fn in SKIP_FILES:
            continue
        changed, changes = patch_html_file(fn)
        if changed:
            total_changed += 1
            print(f'[PATCHED] {fn}: {", ".join(changes)}')
        else:
            print(f'[OK]       {fn}: no changes needed')
    # Patch sw.js
    sw_changed, sw_changes = patch_sw()
    if sw_changed:
        print(f'[PATCHED] sw.js: {", ".join(sw_changes)}')
    else:
        print(f'[OK]       sw.js: already at target version')
    print(f'\nTotale file HTML patchati: {total_changed}')


if __name__ == '__main__':
    main()
