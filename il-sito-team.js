// il-sito-team.js — Sezione "Il sito e chi lo realizza" + crediti Michelangelo Macaluso
// Pattern difensivo: DOMContentLoaded + load + retry + MutationObserver (come af-link-fix.js)
// Le stringhe coincidono ESATTAMENTE con le chiavi dei dizionari /translations/*.json
(function(){
  var MAM_PAGE='/michelangelo-macaluso';
  var isHome=(location.pathname==='/'||location.pathname==='/index.html'||location.pathname==='');

  function teamSection(){
    if(!isHome)return;
    if(document.getElementById('mam-il-sito'))return;
    var footer=document.querySelector('footer');
    if(!footer)return;
    var sec=document.createElement('section');
    sec.id='mam-il-sito';
    sec.setAttribute('aria-labelledby','mam-il-sito-title');
    sec.style.cssText='padding:96px 0;background:linear-gradient(180deg,rgba(12,10,8,0) 0%,rgba(12,10,8,0.55) 100%)';
    sec.innerHTML=
      '<div style="max-width:1200px;margin:0 auto;padding:0 20px">'+
        '<div style="max-width:42rem;margin:0 auto 56px;text-align:center">'+
          '<p style="display:inline-block;margin:0 0 16px;padding:6px 18px;border:1px solid rgba(201,169,106,0.45);border-radius:999px;font-size:11px;letter-spacing:0.22em;text-transform:uppercase;color:#c9a96a">' + "Sviluppatore Web" + '</p>'+
          '<h2 id="mam-il-sito-title" style="margin:0;font-family:Italiana,serif;font-weight:400;font-size:clamp(32px,5vw,56px);line-height:1.1;color:#f5efe4"><span style="background:linear-gradient(135deg,#e8d3a3,#c9a96a 55%,#9a7b4f);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent">' + "Il sito e chi lo realizza" + '</span></h2>'+
          '<p style="margin:20px auto 0;max-width:40rem;font-size:16px;line-height:1.7;color:rgba(245,239,228,0.68)">' + "Archivio digitale ufficiale di Maria Antonina Macaluso. Il sito è sviluppato e curato da Michelangelo Macaluso, fratello di Maria Antonina, con la collaborazione del team di Ancora Cinematografica." + '</p>'+
        '</div>'+
        '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:20px;max-width:64rem;margin:0 auto">'+
          card("Attrice","Maria Antonina Macaluso","Attrice siciliana. Protagonista del sito ufficiale, del Photo Book e dell'enciclopedia digitale.", null)+
          card("Regista","Angelo Faraci","Regista e compagno artistico e di vita di Maria Antonina. La dirige in nove produzioni dal 2019 al 2026.", null)+
          card("Sviluppatore Web","Michelangelo Macaluso","Sviluppatore web. Nato a Partinico il 15 febbraio 2007, sviluppa i siti web ufficiali di Maria Antonina Macaluso e Angelo Faraci. Fratello di Maria Antonina e membro del team di Ancora Cinematografica.", MAM_PAGE)+
        '</div>'+
      '</div>';
    footer.parentNode.insertBefore(sec,footer);
  }

  function card(label,name,desc,href){
    var inner=
      '<p style="margin:0 0 8px;font-size:11px;letter-spacing:0.18em;text-transform:uppercase;color:rgba(201,169,106,0.75)">'+label+'</p>'+
      '<h3 style="margin:0 0 12px;font-family:Italiana,serif;font-weight:400;font-size:24px;color:#f5efe4">'+name+'</h3>'+
      '<p style="margin:0;font-size:13.5px;line-height:1.7;color:rgba(245,239,228,0.62)">'+desc+'</p>';
    if(href){
      inner+='<a href="'+href+'" style="display:inline-flex;align-items:center;gap:6px;margin-top:16px;font-size:13px;color:#c9a96a;text-decoration:none;border-bottom:1px solid rgba(201,169,106,0.35);padding-bottom:2px">' + "Scopri di più" + '</a><span aria-hidden="true" style="margin-left:6px;color:#c9a96a">&rarr;</span>';
    }
    return '<div style="background:rgba(16,13,10,0.62);border:1px solid rgba(201,169,106,0.18);border-radius:14px;padding:28px 24px;-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)">'+inner+'</div>';
  }

  function footerCredit(){
    if(document.getElementById('mam-credit-dev'))return;
    var ps=document.querySelectorAll('footer p');
    for(var i=0;i<ps.length;i++){
      var p=ps[i];
      var t=(p.textContent||'').trim();
      if(t.indexOf('Realizzato con cura cinematografica')!==-1){
        var credit=document.createElement('p');
        credit.id='mam-credit-dev';
        credit.style.cssText='font-size:11px;letter-spacing:0.02em;color:rgba(245,239,228,0.35);margin:0;flex-basis:100%;text-align:center';
        credit.innerHTML='<span>' + "Sito ufficiale sviluppato da" + '</span> <a href="'+MAM_PAGE+'" style="color:rgba(201,169,106,0.75);text-decoration:none">Michelangelo Macaluso</a> — <span>' + "Fratello di Maria Antonina" + '</span>';
        if(p.parentNode)p.parentNode.appendChild(credit);
        return;
      }
    }
  }

  function wrapRiproduzione(){
    var strongs=document.querySelectorAll('footer strong');
    for(var i=0;i<strongs.length;i++){
      var s=strongs[i];
      if((s.textContent||'').indexOf('Legge 22 aprile')===-1)continue;
      var p=s.parentNode;
      if(!p||p.getAttribute('data-mam-rv'))continue;
      for(var j=0;j<p.childNodes.length;j++){
        var n=p.childNodes[j];
        if(n.nodeType===3&&(n.textContent||'').indexOf('Riproduzione vietata')!==-1){
          var raw=n.textContent;
          var dashPos=raw.indexOf('\u2014');
          if(dashPos>=0){
            var lead=raw.slice(0,dashPos);
            var span=document.createElement('span');
            span.textContent=raw.slice(dashPos).replace(/^\s+/,'');
            n.textContent=lead+' ';
            p.insertBefore(span,n.nextSibling);
            p.setAttribute('data-mam-rv','1');
          }
          break;
        }
      }
    }
  }

  function runAll(){teamSection();footerCredit();wrapRiproduzione();}

  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',runAll);
  else runAll();

  window.addEventListener('load',runAll);
  setTimeout(runAll,1500);
  setTimeout(runAll,3000);
  setTimeout(runAll,6000);

  if(window.MutationObserver){
    var pending=null;
    var obs=new MutationObserver(function(){
      if(pending)return;
      pending=setTimeout(function(){pending=null;runAll();},400);
    });
    var start=function(){
      if(document.body)obs.observe(document.body,{childList:true,subtree:true});
      else document.addEventListener('DOMContentLoaded',function(){obs.observe(document.body,{childList:true,subtree:true});});
    };
    start();
  }
})();
