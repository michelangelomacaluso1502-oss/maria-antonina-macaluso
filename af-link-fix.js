// af-link-fix.js — Fix difensivo link Angelo Faraci + rimozione Multimedia footer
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

  function removeMultimedia(){
    var links=document.querySelectorAll('a[href]');
    for(var i=0;i<links.length;i++){
      var a=links[i];
      var href=a.getAttribute('href')||'';
      var txt=(a.textContent||'').trim();
      if((href==='/multimedia'||href.indexOf('/multimedia')!==-1)&&txt.toLowerCase()==='multimedia'){
        var li=a.closest('li');
        if(li){li.remove();continue;}
        a.remove();
      }
    }
  }

  function fixAll(){
    var links=document.querySelectorAll('a[href]');
    for(var i=0;i<links.length;i++){fixLink(links[i]);}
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
            else if(n.querySelectorAll){
              var inner=n.querySelectorAll('a[href]');
              for(var k=0;k<inner.length;k++){fixLink(inner[k]);}
              removeMultimedia();
            }
          }
        }
      }
    });
    if(document.body)obs.observe(document.body,{childList:true,subtree:true});
    else document.addEventListener('DOMContentLoaded',function(){obs.observe(document.body,{childList:true,subtree:true});});
  }
})();
