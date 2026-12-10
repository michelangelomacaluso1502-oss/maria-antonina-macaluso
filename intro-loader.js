// intro-loader.js — Maria Antonina Macaluso
// Animazione intro caricata come script ESTERNO (non interferisce con React idratazione)
(function(){
  if(window.__mamIntroLoaded)return;
  window.__mamIntroLoaded=true;
  window.MAM_SITE_VERSION='v12b-20261209-nobot';

  // SALTA per bot dei motori di ricerca (Googlebot, Bingbot, Yandex, ecc.)
  // I bot devono vedere il contenuto completo, non l'intro che nasconde il body
  var botPattern=/Googlebot|Bingbot|Slurp|DuckDuckBot|Baiduspider|YandexBot|Sogou|Exabot|facebot|ia_archiver|AhrefsBot|SemrushBot|bot|crawl|spider/i;
  if(botPattern.test(navigator.userAgent))return;

  // Salta su back/forward (bfcache)
  try{
    if(window.performance&&performance.getEntriesByType&&performance.getEntriesByType('navigation')[0]&&performance.getEntriesByType('navigation')[0].type==='back_forward')return;
  }catch(e){}
  // Salta se reduced-motion
  if(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  // Salta se post SW reload
  try{if(sessionStorage.getItem('mam-sw-reloaded')==='1')return;}catch(e){}

  // Inietta CSS
  var css='html.mam-intro-loading body{visibility:hidden!important}html.mam-intro-loading #mam-intro-overlay{visibility:visible!important}#mam-intro-overlay{position:fixed;inset:0;z-index:99999;display:flex;align-items:center;justify-content:center;overflow:hidden;background:radial-gradient(ellipse at 50% 40%,#803322 0%,#7C2D12 35%,#5C2419 70%,#4A1C14 100%);opacity:1;transition:opacity .5s ease-out}html:not(.mam-intro-loading) #mam-intro-overlay{opacity:0;pointer-events:none}#mam-intro-overlay .bar{position:absolute;left:0;right:0;background:#000}#mam-intro-overlay .bar-top{top:0;height:0;animation:mamIntroBar .9s cubic-bezier(.7,0,.3,1) forwards}#mam-intro-overlay .bar-bot{bottom:0;height:0;animation:mamIntroBar .9s cubic-bezier(.7,0,.3,1) .1s forwards}@keyframes mamIntroBar{to{height:12vh}}#mam-intro-overlay .glow{position:absolute;width:70vw;height:70vw;max-width:500px;max-height:500px;border-radius:50%;background:radial-gradient(circle,rgba(255,215,0,.15) 0%,transparent 70%);opacity:0;animation:mamIntroGlow 1.5s ease-out .2s forwards}@keyframes mamIntroGlow{0%{opacity:0;transform:scale(.4)}50%{opacity:.6;transform:scale(1.1)}100%{opacity:.3;transform:scale(1.2)}}#mam-intro-overlay .content{position:relative;z-index:4;text-align:center;padding:0 1.5rem}#mam-intro-overlay .icon{margin-bottom:1.5rem;opacity:0;animation:mamIntroFadeUp .9s ease-out .4s forwards}#mam-intro-overlay .tag{font-family:Inter,sans-serif;font-size:clamp(9px,1.6vw,11px);font-weight:600;text-transform:uppercase;letter-spacing:.55em;color:#FF6B35;margin-bottom:2rem;opacity:0;animation:mamIntroFadeUp .9s ease-out .7s forwards}#mam-intro-overlay h1{font-family:Italiana,Cormorant Garamond,serif;font-size:clamp(2.5rem,9vw,5rem);line-height:1.05;margin:0 0 .5rem;opacity:0;animation:mamIntroFadeUp 1s ease-out 1.2s forwards}#mam-intro-overlay h1 .white{display:block;color:#f5efe4;text-shadow:0 0 60px rgba(245,239,228,.25)}#mam-intro-overlay h1 .gold{display:block;background:linear-gradient(180deg,#f5d99a 0%,#c9a96a 45%,#8a6f3f 100%);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;font-style:italic}#mam-intro-overlay .prof{font-family:Cormorant Garamond,serif;font-size:clamp(.8rem,2.2vw,1rem);font-style:italic;color:rgba(245,239,228,.55);letter-spacing:.15em;margin-top:1rem;opacity:0;animation:mamIntroFadeUp .9s ease-out 1.6s forwards}#mam-intro-overlay .prog{margin:2rem auto 0;width:clamp(8rem,22vw,14rem);height:1px;background:rgba(245,239,228,.15);overflow:hidden;opacity:0;animation:mamIntroFadeUp .5s ease-out 2s forwards}#mam-intro-overlay .prog-bar{height:100%;width:100%;background:linear-gradient(90deg,transparent,#c9a96a,transparent);animation:mamIntroProgress 1.4s ease-in-out 2s forwards}@keyframes mamIntroFadeUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}@keyframes mamIntroProgress{from{transform:translateX(-100%)}to{transform:translateX(100%)}}@media(prefers-reduced-motion:reduce){html.mam-intro-loading body{visibility:visible!important}#mam-intro-overlay{display:none!important}}';
  var st=document.createElement('style');
  st.id='mam-intro-dynamic-css';
  st.textContent=css;
  document.head.appendChild(st);

  // SW reload listener
  if(navigator.serviceWorker){
    navigator.serviceWorker.addEventListener('controllerchange',function(){
      try{if(sessionStorage.getItem('mam-sw-reloaded')==='1')return;sessionStorage.setItem('mam-sw-reloaded','1')}catch(e){}
      window.location.reload();
    });
    navigator.serviceWorker.addEventListener('message',function(e){
      if(e.data&&e.data.type==='MAM-SW-RELOAD'){
        try{if(sessionStorage.getItem('mam-sw-reloaded')==='1')return;sessionStorage.setItem('mam-sw-reloaded','1')}catch(err){}
        window.location.reload();
      }
    });
  }

  // Mostra intro
  var docEl=document.documentElement;
  docEl.classList.add('mam-intro-loading');

  var ov=document.createElement('div');
  ov.id='mam-intro-overlay';
  ov.setAttribute('aria-hidden','true');
  ov.innerHTML='<div class="bar bar-top"></div><div class="bar bar-bot"></div><div class="glow"></div><div class="content"><div class="icon"><svg width="48" height="48" viewBox="0 0 64 64" fill="none"><rect x="6" y="14" width="52" height="36" rx="1.5" stroke="#FF6B35" stroke-width="1.5"/><path d="M28 26L28 38L38 32Z" fill="#FF6B35"/></svg></div><p class="tag">Una Produzione Siciliana</p><h1><span class="white">Maria Antonina</span><span class="gold">Macaluso</span></h1><p class="prof">Attrice \u00b7 Cinema Siciliano</p><div class="prog"><div class="prog-bar"></div></div></div>';
  docEl.appendChild(ov);

  var isMobile=window.innerWidth<768||/Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
  var dur=isMobile?2200:3000;

  setTimeout(function(){
    docEl.classList.remove('mam-intro-loading');
    if(ov)setTimeout(function(){ov.remove()},600);
  },dur);

  // Safety: rivela dopo 4.5s
  setTimeout(function(){
    if(docEl.classList.contains('mam-intro-loading')){
      docEl.classList.remove('mam-intro-loading');
      if(ov)ov.remove();
    }
  },4500);

  // bfcache
  window.addEventListener('pageshow',function(e){
    if(e.persisted){
      docEl.classList.remove('mam-intro-loading');
      if(ov)ov.remove();
    }
  });
})();
