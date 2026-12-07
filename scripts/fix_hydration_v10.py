#!/usr/bin/env python3
"""
Fix pulito per il problema di idratazione React (errore #418).

PROBLEMA: il <div id="mam-intro-overlay"> iniettato come figlio di <body>
rompe l'idratazione di React perché non è nel DOM server-rendered che React
si aspetta. Risultato: errori console #418, componenti interattivi rotti.

SOLUZIONE v10:
- <style> in <head> (CSS non rompe idratazione)
- Script in <head> che crea l'overlay DYNAMICAMENTE via createElement
  e lo appende a document.documentElement (<html>), NON a <body>.
  Essendo sibling di <body>, React non lo traversea durante l'idratazione.
- Body: solo lo script af-link-fix (nessun div)

Questo script è DESTRUTTIVO: rimuove TUTTI i blocchi mam-intro-* precedenti
(v8, v9, v10 malformati) usando regex aggressive, poi inietta il v10 pulito.
"""
import re
import glob
import os

ROOT = '/home/z/my-project'
SKIP_FILES = {
    'live_check.html', 'site_home.html', 'commit_page.html',
    '_global-error.html', '_not-found.html',
}

# v10c: script iniettato all'INIZIO di <body> (NON in <head>).
# <script> in <body> non rompe l'idratazione di React (test verificato).
# Il script crea dinamicamente <style> in <head> e <div> su <html>.
HEAD_BLOCK = None  # non iniettiamo nulla in head

# === BODY START BLOCK (intro script) ===
BODY_START_SCRIPT = '''<script id="mam-intro-pre-js">
(function(){
  window.MAM_SITE_VERSION='v10d-20261208-nomedia';
  var css='html.mam-intro-loading body{visibility:hidden!important}html.mam-intro-loading #mam-intro-overlay{visibility:visible!important}#mam-intro-overlay{position:fixed;inset:0;z-index:99999;display:flex;align-items:center;justify-content:center;overflow:hidden;background:radial-gradient(ellipse at 50% 40%,#803322 0%,#7C2D12 35%,#5C2419 70%,#4A1C14 100%);opacity:1;transition:opacity .5s ease-out}html:not(.mam-intro-loading) #mam-intro-overlay{opacity:0;pointer-events:none}#mam-intro-overlay .bar{position:absolute;left:0;right:0;background:#000}#mam-intro-overlay .bar-top{top:0;height:0;animation:mamIntroBar .9s cubic-bezier(.7,0,.3,1) forwards}#mam-intro-overlay .bar-bot{bottom:0;height:0;animation:mamIntroBar .9s cubic-bezier(.7,0,.3,1) .1s forwards}@keyframes mamIntroBar{to{height:12vh}}#mam-intro-overlay .glow{position:absolute;width:70vw;height:70vw;max-width:500px;max-height:500px;border-radius:50%;background:radial-gradient(circle,rgba(255,215,0,.15) 0%,transparent 70%);opacity:0;animation:mamIntroGlow 1.5s ease-out .2s forwards}@keyframes mamIntroGlow{0%{opacity:0;transform:scale(.4)}50%{opacity:.6;transform:scale(1.1)}100%{opacity:.3;transform:scale(1.2)}}#mam-intro-overlay .content{position:relative;z-index:4;text-align:center;padding:0 1.5rem}#mam-intro-overlay .icon{margin-bottom:1.5rem;opacity:0;animation:mamIntroFadeUp .9s ease-out .4s forwards}#mam-intro-overlay .tag{font-family:Inter,sans-serif;font-size:clamp(9px,1.6vw,11px);font-weight:600;text-transform:uppercase;letter-spacing:.55em;color:#FF6B35;margin-bottom:2rem;opacity:0;animation:mamIntroFadeUp .9s ease-out .7s forwards}#mam-intro-overlay h1{font-family:Italiana,Cormorant Garamond,serif;font-size:clamp(2.5rem,9vw,5rem);line-height:1.05;margin:0 0 .5rem;opacity:0;animation:mamIntroFadeUp 1s ease-out 1.2s forwards}#mam-intro-overlay h1 .white{display:block;color:#f5efe4;text-shadow:0 0 60px rgba(245,239,228,.25)}#mam-intro-overlay h1 .gold{display:block;background:linear-gradient(180deg,#f5d99a 0%,#c9a96a 45%,#8a6f3f 100%);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;font-style:italic}#mam-intro-overlay .prof{font-family:Cormorant Garamond,serif;font-size:clamp(.8rem,2.2vw,1rem);font-style:italic;color:rgba(245,239,228,.55);letter-spacing:.15em;margin-top:1rem;opacity:0;animation:mamIntroFadeUp .9s ease-out 1.6s forwards}#mam-intro-overlay .prog{margin:2rem auto 0;width:clamp(8rem,22vw,14rem);height:1px;background:rgba(245,239,228,.15);overflow:hidden;opacity:0;animation:mamIntroFadeUp .5s ease-out 2s forwards}#mam-intro-overlay .prog-bar{height:100%;width:100%;background:linear-gradient(90deg,transparent,#c9a96a,transparent);animation:mamIntroProgress 1.4s ease-in-out 2s forwards}@keyframes mamIntroFadeUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}@keyframes mamIntroProgress{from{transform:translateX(-100%)}to{transform:translateX(100%)}}@media(prefers-reduced-motion:reduce){html.mam-intro-loading body{visibility:visible!important}#mam-intro-overlay{display:none!important}}';
  var st=document.createElement('style');
  st.id='mam-intro-dynamic-css';
  st.textContent=css;
  document.head.appendChild(st);
  if(navigator.serviceWorker){
    navigator.serviceWorker.addEventListener('controllerchange',function(){try{if(sessionStorage.getItem('mam-sw-reloaded')==='1')return;sessionStorage.setItem('mam-sw-reloaded','1')}catch(e){}window.location.reload();});
    navigator.serviceWorker.addEventListener('message',function(e){if(e.data&&e.data.type==='MAM-SW-RELOAD'){try{if(sessionStorage.getItem('mam-sw-reloaded')==='1')return;sessionStorage.setItem('mam-sw-reloaded','1')}catch(err){}window.location.reload();}});
    if(navigator.serviceWorker.getRegistration){navigator.serviceWorker.getRegistration().then(function(r){if(r)r.update().catch(function(){});}).catch(function(){});}
  }
  try{if(window.performance&&performance.navigation&&performance.navigation.type===2)return;if(window.performance&&performance.getEntriesByType&&performance.getEntriesByType('navigation')[0]&&performance.getEntriesByType('navigation')[0].type==='back_forward')return;}catch(e){}
  if(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  try{if(sessionStorage.getItem('mam-sw-reloaded')==='1')return;}catch(e){}
  var docEl=document.documentElement;
  docEl.classList.add('mam-intro-loading');
  var ov=document.createElement('div');
  ov.id='mam-intro-overlay';
  ov.setAttribute('aria-hidden','true');
  ov.innerHTML='<div class="bar bar-top"></div><div class="bar bar-bot"></div><div class="glow"></div><div class="content"><div class="icon"><svg width="48" height="48" viewBox="0 0 64 64" fill="none"><rect x="6" y="14" width="52" height="36" rx="1.5" stroke="#FF6B35" stroke-width="1.5"/><path d="M28 26L28 38L38 32Z" fill="#FF6B35"/></svg></div><p class="tag">Una Produzione Siciliana</p><h1><span class="white">Maria Antonina</span><span class="gold">Macaluso</span></h1><p class="prof">Attrice middot Cinema Siciliano</p><div class="prog"><div class="prog-bar"></div></div></div>';
  docEl.appendChild(ov);
  var isMobile=window.innerWidth<768||/Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
  var dur=isMobile?2200:3000;
  setTimeout(function(){docEl.classList.remove('mam-intro-loading');if(ov)setTimeout(function(){ov.remove()},600);},dur);
  setTimeout(function(){if(docEl.classList.contains('mam-intro-loading')){docEl.classList.remove('mam-intro-loading');if(ov)ov.remove();}},4500);
  window.addEventListener('pageshow',function(e){if(e.persisted){docEl.classList.remove('mam-intro-loading');if(ov)ov.remove();}});
})();
</script>'''

# === BODY BLOCK v10 (af-link-fix + rimozione Multimedia footer) ===
BODY_MARKER = '<!-- MAM-INTRO-OVERLAY-v10 -->'
BODY_SCRIPT = '''<script id="mam-af-link-fix">
(function(){
  var AF_URL='https://angelo-faraci.vercel.app/';
  function fixLink(a){
    if(!a||!a.getAttribute)return;
    var txt=(a.textContent||'').toLowerCase();
    if(txt.indexOf('enciclopedia')!==-1&&txt.indexOf('faraci')!==-1){
      var h=a.getAttribute('href')||'';
      if(h.indexOf('angelo-faraci.vercel.app')===-1){
        a.setAttribute('href',AF_URL);
        if(!a.getAttribute('target'))a.setAttribute('target','_blank');
        if(!a.getAttribute('rel'))a.setAttribute('rel','noopener noreferrer');
      }
    }
  }
  // Rimuovi il link Multimedia dal footer (sezione finale del sito)
  function removeMultimedia(){
    var links=document.querySelectorAll('a[href]');
    for(var i=0;i<links.length;i++){
      var a=links[i];
      var href=a.getAttribute('href')||'';
      var txt=(a.textContent||'').trim();
      // Rimuovi solo se è nel footer e punta a /multimedia
      if((href==='/multimedia'||href.indexOf('/multimedia')!==-1)&&txt.toLowerCase()==='multimedia'){
        // Trova il <li> genitore e rimuovilo
        var li=a.closest('li');
        if(li){li.remove();continue;}
        // Se non c'è <li>, rimuovi l'<a> stessa
        a.remove();
      }
    }
  }
  function fixAll(){
    var links=document.querySelectorAll('a[href]');
    for(var i=0;i<links.length;i++)fixLink(links[i]);
    removeMultimedia();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',fixAll);
  else fixAll();
  window.addEventListener('load',fixAll);
  setTimeout(fixAll,1500);
  setTimeout(fixAll,3000);
  if(window.MutationObserver){
    var obs=new MutationObserver(function(mutations){
      for(var i=0;i<mutations.length;i++){
        var m=mutations[i];
        for(var j=0;j<m.addedNodes.length;j++){
          var n=m.addedNodes[j];
          if(n.nodeType===1){
            if(n.tagName==='A'){fixLink(n);removeMultimedia();}
            else if(n.querySelectorAll){var inner=n.querySelectorAll('a[href]');for(var k=0;k<inner.length;k++){fixLink(inner[k]);}removeMultimedia();}
          }
        }
      }
    });
    if(document.body)obs.observe(document.body,{childList:true,subtree:true});
    else document.addEventListener('DOMContentLoaded',function(){obs.observe(document.body,{childList:true,subtree:true});});
  }
})();
</script>'''

BODY_BLOCK = BODY_MARKER + '\n' + BODY_SCRIPT


def clean_html(html):
    """Rimuove TUTTI i blocchi mam-intro-* precedenti (qualsiasi versione)."""
    # 1. Rimuovi lo style block mam-intro-pre-css (qualsiasi versione)
    html = re.sub(
        r'<style id="mam-intro-pre-css">/\* MAM-INTRO-PRE-v[0-9]+ \*/.*?</style>',
        '', html, flags=re.DOTALL
    )
    # 2. Rimuovi lo script mam-intro-pre-js (qualsiasi contenuto, anche malformato)
    # Usa un approccio robusto: trova l'apertura, poi cerca la chiusura </script>
    # che viene DOPO il body marker (per gestire il caso malformato v9)
    pattern = re.compile(
        r'<script id="mam-intro-pre-js">.*?</script>',
        re.DOTALL
    )
    # Prima rimuovi i blocchi ben formati
    html = pattern.sub('', html)
    # Se rimane un blocco mam-intro-pre-js senza chiusura (malformato),
    # rimuovi fino al prossimo </script> che segue il body marker
    if '<script id="mam-intro-pre-js">' in html:
        # Trova l'apertura orfana
        idx = html.find('<script id="mam-intro-pre-js">')
        # Trova il body marker dopo l'apertura
        body_marker_idx = html.find(BODY_MARKER, idx)
        if body_marker_idx == -1:
            # Cerca qualsiasi body marker v*
            body_marker_idx = html.find('<!-- MAM-INTRO-OVERLAY-v', idx)
        if body_marker_idx != -1:
            # Trova il </script> dopo il body marker + af-link-fix
            af_link_idx = html.find('mam-af-link-fix', body_marker_idx)
            if af_link_idx != -1:
                end_script = html.find('</script>', af_link_idx)
                if end_script != -1:
                    # Rimuovi tutto dall'apertura orfana fino alla chiusura dell'af-link-fix
                    html = html[:idx] + html[end_script+9:]
        else:
            # Nessun body marker: rimuovi fino al prossimo </script>
            end = html.find('</script>', idx)
            if end != -1:
                html = html[:idx] + html[end+9:]

    # 3. Rimuovi i body marker + blocchi af-link-fix (qualsiasi versione)
    # Pattern: <!-- MAM-INTRO-OVERLAY-v* -->...<script id="mam-af-link-fix">...</script>
    html = re.sub(
        r'<!-- MAM-INTRO-OVERLAY-v[0-9]+ -->.*?<script id="mam-af-link-fix">.*?</script>',
        '', html, flags=re.DOTALL
    )
    # Se il body marker è orfano (senza af-link-fix), rimuovilo
    html = re.sub(r'<!-- MAM-INTRO-OVERLAY-v[0-9]+ -->', '', html)
    # Se af-link-fix è orfano, rimuovilo
    html = re.sub(r'<script id="mam-af-link-fix">.*?</script>', '', html, flags=re.DOTALL)

    # 4. Rimuovi vecchi overlay script (intro-fix-overlay, imf-overlay) se presenti
    html = re.sub(
        r'<script>\s*\(function\(\)\{\s*// STEP 1: Remove CSS override.*?</script>',
        '', html, flags=re.DOTALL
    )
    html = re.sub(
        r'<script>\s*\(function\(\)\{\s*if\(window\.matchMedia.*?imf-overlay.*?</script>',
        '', html, flags=re.DOTALL
    )
    # Rimuovi <style id="intro-mobile-fix"> se presente
    html = re.sub(r'<style id="intro-mobile-fix">.*?</style>', '', html, flags=re.DOTALL)

    # 5. Rimuovi eventuali <div id="mam-intro-overlay"> STATICI nel body (causa idratazione)
    html = re.sub(r'<div id="mam-intro-overlay"[^>]*>.*?</div>\s*</div>', '', html, flags=re.DOTALL)
    # Se rimane un <div id="mam-intro-overlay" orfano
    html = re.sub(r'<div id="mam-intro-overlay"[^>]*>.*?</div>', '', html, flags=re.DOTALL)

    # 6. Pulisci hreflang fasulli
    html = re.sub(
        r'<link\s+rel="alternate"\s+hrefLang="(?:en|es|fr|de|pt|ru|zh|ja|ar|hi|ko|tr|pl|nl)"\s+href="[^"]+"\s*/?>',
        '', html, flags=re.IGNORECASE
    )
    html = re.sub(
        r'<link\s+rel="alternate"\s+hrefLang="(?:it|x-default)"\s+href="https://mariaantoninamacaluso\.it/"\s*/?>',
        '', html, flags=re.IGNORECASE
    )

    return html


def inject_head(html):
    """Non iniettiamo nulla in head (causa idratazione React)."""
    return html, False


def inject_body_start(html):
    """Inietta lo script intro all'INIZIO di <body> (dopo il vero <body> tag)."""
    if 'mam-intro-dynamic-css' in html:
        return html, False  # gia' iniettato
    # Cerca </head> prima, poi <body> DOPO </head>
    head_end = html.find('</head>')
    search_from = head_end + 7 if head_end != -1 else 0
    body_match = re.search(r'<body[^>]*>', html[search_from:])
    if body_match:
        insert_at = search_from + body_match.end()
        html = html[:insert_at] + '\n' + BODY_START_SCRIPT + '\n' + html[insert_at:]
        return html, True
    return html, False


def inject_body(html):
    """Inietta BODY_BLOCK alla fine di <body> (prima di </body> per minimizzare impatto su React)."""
    if BODY_MARKER in html:
        return html, False  # già iniettato
    # Cerca </body>
    m = re.search(r'</body>', html)
    if m:
        insert_at = m.start()
        html = html[:insert_at] + '\n' + BODY_BLOCK + '\n' + html[insert_at:]
        return html, True
    return html, False


def main():
    os.chdir(ROOT)
    files = sorted(glob.glob('*.html'))
    total = 0
    for fn in files:
        if fn in SKIP_FILES:
            continue
        with open(fn, encoding='utf-8') as f:
            html = f.read()
        original_len = len(html)
        # Step 1: pulisci
        html = clean_html(html)
        # Step 2: inietta body start (intro script)
        html, body_start_ok = inject_body_start(html)
        # Step 3: inietta body end (af-link-fix)
        html, body_ok = inject_body(html)
        # Verifica consistenza
        has_static_div = '<div id="mam-intro-overlay"' in html
        has_head_script = '<script id="mam-intro-pre-js">' in html and '<head>' in html[:html.find('<script id="mam-intro-pre-js">')] if '<script id="mam-intro-pre-js">' in html else False
        has_body_script = 'mam-intro-dynamic-css' in html
        has_v10_body = BODY_MARKER in html
        has_create = "ov.id='mam-intro-overlay'" in html or "ov.id = 'mam-intro-overlay'" in html
        if has_static_div:
            print(f'[WARNING] {fn}: static overlay div STILL present!')
        if has_head_script:
            print(f'[WARNING] {fn}: intro script in HEAD (causes hydration error!)')
        if not (has_body_script and has_v10_body and has_create):
            print(f'[WARNING] {fn}: missing v10 features (body={has_body_script} marker={has_v10_body} create={has_create})')
        with open(fn, 'w', encoding='utf-8') as f:
            f.write(html)
        total += 1
        print(f'[OK] {fn}: cleaned + injected v10 (len {original_len} -> {len(html)}, static_div={has_static_div})')

    # Aggiorna SW version
    sw_path = os.path.join(ROOT, 'sw.js')
    with open(sw_path, encoding='utf-8') as f:
        sw = f.read()
    sw = re.sub(
        r'CACHE_VERSION="mam-v[0-9a-z]+-[0-9]+-[a-z0-9-]+"',
        'CACHE_VERSION="mam-v10d-20261208-nomedia"',
        sw
    )
    with open(sw_path, 'w', encoding='utf-8') as f:
        f.write(sw)
    print(f'\n[OK] sw.js bumped to mam-v10d-20261208-nomedia')
    print(f'Totale file processati: {total}')


if __name__ == '__main__':
    main()
