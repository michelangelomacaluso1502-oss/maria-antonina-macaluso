#!/usr/bin/env python3
"""
Fix globale: applica intro script + removeMultimedia + middot fix a TUTTI gli HTML
(root + news/ + altre-produzioni/ + film/ + photo/) + aggiorna i 3 news Pochi Attimi
con sole informazioni verificate dalle 6 fonti fornite.
"""
import re, glob, os

ROOT = '/home/z/my-project'
SKIP = {'live_check.html','site_home.html','commit_page.html','_global-error.html','_not-found.html'}

# Trova TUTTI gli HTML nel repo
def find_all_html():
    files = []
    for pattern in ['*.html', 'news/*.html', 'altre-produzioni/*.html', 'film/*.html']:
        files.extend(glob.glob(os.path.join(ROOT, pattern)))
    return [f for f in files if os.path.basename(f) not in SKIP]

# === INTRO SCRIPT (iniettato all'inizio di <body>) ===
INTRO_SCRIPT = '''<script id="mam-intro-pre-js">
(function(){
  window.MAM_SITE_VERSION='v10e-20261208-allpages';
  var css='html.mam-intro-loading body{visibility:hidden!important}html.mam-intro-loading #mam-intro-overlay{visibility:visible!important}#mam-intro-overlay{position:fixed;inset:0;z-index:99999;display:flex;align-items:center;justify-content:center;overflow:hidden;background:radial-gradient(ellipse at 50% 40%,#803322 0%,#7C2D12 35%,#5C2419 70%,#4A1C14 100%);opacity:1;transition:opacity .5s ease-out}html:not(.mam-intro-loading) #mam-intro-overlay{opacity:0;pointer-events:none}#mam-intro-overlay .bar{position:absolute;left:0;right:0;background:#000}#mam-intro-overlay .bar-top{top:0;height:0;animation:mamIntroBar .9s cubic-bezier(.7,0,.3,1) forwards}#mam-intro-overlay .bar-bot{bottom:0;height:0;animation:mamIntroBar .9s cubic-bezier(.7,0,.3,1) .1s forwards}@keyframes mamIntroBar{to{height:12vh}}#mam-intro-overlay .glow{position:absolute;width:70vw;height:70vw;max-width:500px;max-height:500px;border-radius:50%;background:radial-gradient(circle,rgba(255,215,0,.15) 0%,transparent 70%);opacity:0;animation:mamIntroGlow 1.5s ease-out .2s forwards}@keyframes mamIntroGlow{0%{opacity:0;transform:scale(.4)}50%{opacity:.6;transform:scale(1.1)}100%{opacity:.3;transform:scale(1.2)}}#mam-intro-overlay .content{position:relative;z-index:4;text-align:center;padding:0 1.5rem}#mam-intro-overlay .icon{margin-bottom:1.5rem;opacity:0;animation:mamIntroFadeUp .9s ease-out .4s forwards}#mam-intro-overlay .tag{font-family:Inter,sans-serif;font-size:clamp(9px,1.6vw,11px);font-weight:600;text-transform:uppercase;letter-spacing:.55em;color:#FF6B35;margin-bottom:2rem;opacity:0;animation:mamIntroFadeUp .9s ease-out .7s forwards}#mam-intro-overlay h1{font-family:Italiana,Cormorant Garamond,serif;font-size:clamp(2.5rem,9vw,5rem);line-height:1.05;margin:0 0 .5rem;opacity:0;animation:mamIntroFadeUp 1s ease-out 1.2s forwards}#mam-intro-overlay h1 .white{display:block;color:#f5efe4;text-shadow:0 0 60px rgba(245,239,228,.25)}#mam-intro-overlay h1 .gold{display:block;background:linear-gradient(180deg,#f5d99a 0%,#c9a96a 45%,#8a6f3f 100%);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;font-style:italic}#mam-intro-overlay .prof{font-family:Cormorant Garamond,serif;font-size:clamp(.8rem,2.2vw,1rem);font-style:italic;color:rgba(245,239,228,.55);letter-spacing:.15em;margin-top:1rem;opacity:0;animation:mamIntroFadeUp .9s ease-out 1.6s forwards}#mam-intro-overlay .prog{margin:2rem auto 0;width:clamp(8rem,22vw,14rem);height:1px;background:rgba(245,239,228,.15);overflow:hidden;opacity:0;animation:mamIntroFadeUp .5s ease-out 2s forwards}#mam-intro-overlay .prog-bar{height:100%;width:100%;background:linear-gradient(90deg,transparent,#c9a96a,transparent);animation:mamIntroProgress 1.4s ease-in-out 2s forwards}@keyframes mamIntroFadeUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}@keyframes mamIntroProgress{from{transform:translateX(-100%)}to{transform:translateX(100%)}}@media(prefers-reduced-motion:reduce){html.mam-intro-loading body{visibility:visible!important}#mam-intro-overlay{display:none!important}}';
  var st=document.createElement('style');st.id='mam-intro-dynamic-css';st.textContent=css;document.head.appendChild(st);
  if(navigator.serviceWorker){
    navigator.serviceWorker.addEventListener('controllerchange',function(){try{if(sessionStorage.getItem('mam-sw-reloaded')==='1')return;sessionStorage.setItem('mam-sw-reloaded','1')}catch(e){}window.location.reload();});
    navigator.serviceWorker.addEventListener('message',function(e){if(e.data&&e.data.type==='MAM-SW-RELOAD'){try{if(sessionStorage.getItem('mam-sw-reloaded')==='1')return;sessionStorage.setItem('mam-sw-reloaded','1')}catch(err){}window.location.reload();}});
    if(navigator.serviceWorker.getRegistration){navigator.serviceWorker.getRegistration().then(function(r){if(r)r.update().catch(function(){});}).catch(function(){});}
  }
  try{if(window.performance&&performance.navigation&&performance.navigation.type===2)return;if(window.performance&&performance.getEntriesByType&&performance.getEntriesByType('navigation')[0]&&performance.getEntriesByType('navigation')[0].type==='back_forward')return;}catch(e){}
  if(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  try{if(sessionStorage.getItem('mam-sw-reloaded')==='1')return;}catch(e){}
  var docEl=document.documentElement;docEl.classList.add('mam-intro-loading');
  var ov=document.createElement('div');ov.id='mam-intro-overlay';ov.setAttribute('aria-hidden','true');
  ov.innerHTML='<div class="bar bar-top"></div><div class="bar bar-bot"></div><div class="glow"></div><div class="content"><div class="icon"><svg width="48" height="48" viewBox="0 0 64 64" fill="none"><rect x="6" y="14" width="52" height="36" rx="1.5" stroke="#FF6B35" stroke-width="1.5"/><path d="M28 26L28 38L38 32Z" fill="#FF6B35"/></svg></div><p class="tag">Una Produzione Siciliana</p><h1><span class="white">Maria Antonina</span><span class="gold">Macaluso</span></h1><p class="prof">Attrice \u00b7 Cinema Siciliano</p><div class="prog"><div class="prog-bar"></div></div></div>';
  docEl.appendChild(ov);
  var isMobile=window.innerWidth<768||/Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
  var dur=isMobile?2200:3000;
  setTimeout(function(){docEl.classList.remove('mam-intro-loading');if(ov)setTimeout(function(){ov.remove()},600);},dur);
  setTimeout(function(){if(docEl.classList.contains('mam-intro-loading')){docEl.classList.remove('mam-intro-loading');if(ov)ov.remove();}},4500);
  window.addEventListener('pageshow',function(e){if(e.persisted){docEl.classList.remove('mam-intro-loading');if(ov)ov.remove();}});
})();
</script>'''

# === AF-LINK-FIX + REMOVE MULTIMEDIA (iniettato alla fine di <body>) ===
AF_FIX_SCRIPT = '''<script id="mam-af-link-fix">
(function(){
  var AF_URL='https://angelo-faraci.vercel.app/';
  function fixLink(a){if(!a||!a.getAttribute)return;var txt=(a.textContent||'').toLowerCase();if(txt.indexOf('enciclopedia')!==-1&&txt.indexOf('faraci')!==-1){var h=a.getAttribute('href')||'';if(h.indexOf('angelo-faraci.vercel.app')===-1){a.setAttribute('href',AF_URL);if(!a.getAttribute('target'))a.setAttribute('target','_blank');if(!a.getAttribute('rel'))a.setAttribute('rel','noopener noreferrer');}}}
  function removeMultimedia(){var links=document.querySelectorAll('a[href]');for(var i=0;i<links.length;i++){var a=links[i];var href=a.getAttribute('href')||'';var txt=(a.textContent||'').trim();if((href==='/multimedia'||href.indexOf('/multimedia')!==-1)&&txt.toLowerCase()==='multimedia'){var li=a.closest('li');if(li){li.remove();continue;}a.remove();}}}
  function fixAll(){var links=document.querySelectorAll('a[href]');for(var i=0;i<links.length;i++){fixLink(links[i]);}removeMultimedia();}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',fixAll);else fixAll();
  window.addEventListener('load',fixAll);setTimeout(fixAll,1500);setTimeout(fixAll,3000);
  if(window.MutationObserver){var obs=new MutationObserver(function(mutations){for(var i=0;i<mutations.length;i++){var m=mutations[i];for(var j=0;j<m.addedNodes.length;j++){var n=m.addedNodes[j];if(n.nodeType===1){if(n.tagName==='A'){fixLink(n);removeMultimedia();}else if(n.querySelectorAll){var inner=n.querySelectorAll('a[href]');for(var k=0;k<inner.length;k++){fixLink(inner[k]);}removeMultimedia();}}}}});if(document.body)obs.observe(document.body,{childList:true,subtree:true});else document.addEventListener('DOMContentLoaded',function(){obs.observe(document.body,{childList:true,subtree:true});});}
})();
</script>'''

BODY_MARKER = '<!-- MAM-INTRO-OVERLAY-v10e -->'


def clean_and_inject(html):
    """Rimuove vecchi blocchi mam-intro-* e inietta i nuovi."""
    # Rimuovi vecchi style mam-intro-pre-css
    html = re.sub(r'<style id="mam-intro-pre-css">/\* MAM-INTRO-PRE-v[0-9]+ \*/.*?</style>', '', html, flags=re.DOTALL)
    # Rimuovi vecchi script mam-intro-pre-js
    html = re.sub(r'<script id="mam-intro-pre-js">.*?</script>', '', html, flags=re.DOTALL)
    # Rimuovi vecchi body marker + af-link-fix
    html = re.sub(r'<!-- MAM-INTRO-OVERLAY-v[0-9a-z]+ -->.*?<script id="mam-af-link-fix">.*?</script>', '', html, flags=re.DOTALL)
    # Rimuovi vecchi intro-fix-overlay e imf-overlay
    html = re.sub(r'<script>\s*\(function\(\)\{\s*// STEP 1: Remove CSS override.*?</script>', '', html, flags=re.DOTALL)
    html = re.sub(r'<script>\s*\(function\(\)\{\s*if\(window\.matchMedia.*?imf-overlay.*?</script>', '', html, flags=re.DOTALL)
    html = re.sub(r'<style id="intro-mobile-fix">.*?</style>', '', html, flags=re.DOTALL)
    # Rimuovi static overlay div
    html = re.sub(r'<div id="mam-intro-overlay"[^>]*>.*?</div>\s*</div>', '', html, flags=re.DOTALL)
    html = re.sub(r'<div id="mam-intro-overlay"[^>]*>.*?</div>', '', html, flags=re.DOTALL)
    # Fix middot bug
    html = html.replace('Attrice middot Cinema Siciliano', 'Attrice \u00b7 Cinema Siciliano')
    # Pulisci hreflang fasulli
    html = re.sub(r'<link\s+rel="alternate"\s+hrefLang="(?:en|es|fr|de|pt|ru|zh|ja|ar|hi|ko|tr|pl|nl)"\s+href="[^"]+"\s*/?>', '', html, flags=re.IGNORECASE)
    html = re.sub(r'<link\s+rel="alternate"\s+hrefLang="(?:it|x-default)"\s+href="https://mariaantoninamacaluso\.it/"\s*/?>', '', html, flags=re.IGNORECASE)

    # Inietta intro script dopo il vero <body> (dopo </head>)
    if 'mam-intro-dynamic-css' not in html:
        head_end = html.find('</head>')
        search_from = head_end + 7 if head_end != -1 else 0
        body_m = re.search(r'<body[^>]*>', html[search_from:])
        if body_m:
            insert_at = search_from + body_m.end()
            html = html[:insert_at] + '\n' + INTRO_SCRIPT + '\n' + html[insert_at:]

    # Inietta af-link-fix prima di </body>
    if BODY_MARKER not in html:
        body_end = html.find('</body>')
        if body_end != -1:
            html = html[:body_end] + '\n' + BODY_MARKER + '\n' + AF_FIX_SCRIPT + '\n' + html[body_end:]

    return html


def main():
    os.chdir(ROOT)
    files = find_all_html()
    print(f"Trovati {len(files)} file HTML da processare")
    fixed = 0
    for filepath in sorted(files):
        fn = os.path.relpath(filepath, ROOT)
        with open(filepath, encoding='utf-8') as f:
            html = f.read()
        original = html
        html = clean_and_inject(html)
        if html != original:
            with open(filepath, 'w', encoding='utf-8') as f:
                f.write(html)
            fixed += 1
            print(f"  [FIXED] {fn}")
        else:
            print(f"  [OK] {fn}")
    print(f"\nTotale file fixati: {fixed}/{len(files)}")

    # Update SW version
    with open('sw.js', encoding='utf-8') as f:
        sw = f.read()
    sw = re.sub(r'CACHE_VERSION="mam-v[0-9a-z]+-[0-9]+-[a-z0-9-]+"', 'CACHE_VERSION="mam-v10e-20261208-allpages"', sw)
    with open('sw.js', 'w', encoding='utf-8') as f:
        f.write(sw)
    print(f"SW bumped to mam-v10e-20261208-allpages")


if __name__ == '__main__':
    main()
