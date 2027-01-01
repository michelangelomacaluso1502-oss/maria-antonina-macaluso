#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""PHOTOBOOK UNICO (v2, hydration-safe) — /photobook resta l'unica pagina con tutte le 90 foto.

Scoperta chiave: le pagine contengono un payload RSC EMBEDDED (self.__next_f) che
il runtime Next.js usa per re-idratare la griglia al load: se si modifica solo il DOM,
l'idratazione lo sovrascrive. Quindi si patchano ENTRAMBI:

1. photobook.html:
   - DOM:     href="/photo/N"  -> href="<immagine>"            (match perfetto col payload)
   - PAYLOAD: \"href\":\"/photo/N\" -> \"href\":\"<immagine>\"  (forma escaped nel file)
   - visore (lightbox) integrato con EVENT DELEGATION (sopravvive all'idratazione)
2. index.html: idem, ma i link puntano a /photobook#scatto-N (deep-link nello scatto).
3. File .rsc/.segments esterni: stessa sostituzione (coerenza build).
4. sitemap.xml: rimossi i 90 <url> /photo/N; lastmod /photobook aggiornato.
5. sw.js -> mam-v19-20260101; version.json -> 20270101-1-photobook.
(NON tocca robots.txt — il 404 deve restare crawlerabile.)
"""
import re, json, sys

WT = "/tmp/deploy-ghp"

# ---------------------------------------------------------------- 1. mappa N -> immagine
ph = open(f"{WT}/photobook.html", encoding="utf-8").read()
pairs = re.findall(
    r'href="/photo/(\d+)"><figure class="relative aspect-square">'
    r'<img src="([^"]+)"', ph)
assert len(pairs) == 90, f"attesi 90 anchor foto, trovati {len(pairs)}"
Mappa = dict(pairs)
assert len(set(Mappa.values())) == 90, "immagini duplicate nella griglia"
print(f"[1] mappa completa: {len(Mappa)} scatti")

# ---------------------------------------------------------------- 2. photobook.html (DOM + payload embedded)
n_dom = n_emb = 0
for n, img in Mappa.items():
    old = f'href="/photo/{n}"'
    c = ph.count(old)
    assert c == 1, f"photobook DOM: {old} trovato {c} volte"
    ph = ph.replace(old, f'href="{img}"')
    n_dom += 1
    old_e = f'\\"href\\":\\"/photo/{n}\\"'
    ce = ph.count(old_e)
    assert ce == 1, f"photobook PAYLOAD: {old_e} trovato {ce} volte"
    ph = ph.replace(old_e, f'\\"href\\":\\"{img}\\"')
    n_emb += 1
assert '"/photo/' not in ph, "residui /photo/ in photobook.html"
print(f"[2] photobook.html: {n_dom} anchor DOM + {n_emb} nel payload embedded -> immagini dirette")

# ---------------------------------------------------------------- 3. lightbox (event delegation, hydration-safe)
LB = r"""<script>
/* Visore Photo Book — unica pagina, delega eventi: funziona anche dopo l'idratazione */
(function(){
  var ov=null,img=null,cap=null,cur=-1,pushed=false;
  function links(){return [].slice.call(document.querySelectorAll('.photobook-grid a[href]'));}
  function ensure(){
    if(ov)return;
    ov=document.createElement('div');
    ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');ov.setAttribute('aria-label','Visore Photo Book');
    ov.style.cssText='position:fixed;inset:0;z-index:9999;display:none;align-items:center;justify-content:center;background:rgba(9,9,11,.95);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);cursor:zoom-out';
    ov.innerHTML='<style>#lb-fig{position:relative;max-width:96vw;max-height:92vh;cursor:default}#lb-img{display:block;max-width:94vw;max-height:84vh;width:auto;height:auto;margin:0 auto;object-fit:contain;border-radius:6px;box-shadow:0 25px 80px rgba(0,0,0,.65);opacity:0;transition:opacity .25s}#lb-cap{text-align:center;color:#f3ecdc;margin-top:14px;font-size:12px;letter-spacing:.14em;text-transform:uppercase;cursor:default}.lb-btn{position:fixed;transform:translateY(-50%);width:46px;height:46px;border:1px solid rgba(243,236,220,.35);border-radius:50%;background:rgba(18,18,22,.72);color:#f3ecdc;font-size:21px;line-height:44px;text-align:center;cursor:pointer;user-select:none;-webkit-user-select:none;transition:background .2s,border-color .2s,color .2s}.lb-btn:hover{background:#c4a054;border-color:transparent;color:#141416}.lb-close{position:fixed;top:16px;right:16px;transform:none;line-height:46px;font-size:17px}.lb-prev{left:14px}.lb-next{right:14px}@media(max-width:640px){.lb-btn{width:42px;height:42px;line-height:40px;font-size:18px}}@media(hover:none){#lb-cap{margin-top:10px}}</style>'
      +'<div id="lb-fig"><img id="lb-img" alt="" decoding="async"><div id="lb-cap"></div></div>'
      +'<div class="lb-btn lb-prev" aria-label="Foto precedente" title="Precedente">&#8249;</div>'
      +'<div class="lb-btn lb-next" aria-label="Foto successiva" title="Successiva">&#8250;</div>'
      +'<div class="lb-btn lb-close" aria-label="Chiudi il visore" title="Chiudi">&#10005;</div>';
    document.body.appendChild(ov);
    img=ov.querySelector('#lb-img');cap=ov.querySelector('#lb-cap');
    ov.addEventListener('click',function(e){if(e.target===ov)close();});
    ov.querySelector('.lb-close').addEventListener('click',close);
    ov.querySelector('.lb-prev').addEventListener('click',function(e){e.stopPropagation();nav(-1);});
    ov.querySelector('.lb-next').addEventListener('click',function(e){e.stopPropagation();nav(1);});
    var tx=0;
    ov.addEventListener('touchstart',function(e){if(e.touches.length===1)tx=e.touches[0].clientX;},{passive:true});
    ov.addEventListener('touchend',function(e){
      if(cur<0)return;
      var dx=e.changedTouches[0].clientX-tx;
      if(Math.abs(dx)>48)nav(dx<0?1:-1);
    },{passive:true});
  }
  function nav(d){if(cur<0)return;show(cur+d);syncHash();}
  function tok(a){var h=a.getAttribute('href');var s=h.substring(h.lastIndexOf('/')+1);return s.replace(/\.\w+$/,"");}
  function capOf(a){var s=a.querySelector('figcaption span');return s?s.textContent.replace(/^\s+|\s+$/g,''):(a.getAttribute('aria-label')||'Scatto');}
  function show(i){
    var L=links();
    if(!L.length)return;
    if(i<0)i=L.length-1;if(i>=L.length)i=0;
    cur=i;var a=L[i];
    img.style.opacity=0;
    img.onload=function(){img.style.opacity=1;};
    img.onerror=function(){img.style.opacity=1;};
    img.src=a.getAttribute('href');
    img.alt=a.getAttribute('aria-label')||'Scatto';
    cap.textContent=capOf(a)+' \u2014 '+(i+1)+' di '+L.length;
    ov.style.display='flex';
    document.documentElement.style.overflow='hidden';
    try{var p=new Image();p.src=L[(i-1+L.length)%L.length].getAttribute('href');
        var q=new Image();q.src=L[(i+1)%L.length].getAttribute('href');}catch(e){}
  }
  function hide(){if(!ov)return;ov.style.display='none';img.removeAttribute('src');cur=-1;document.documentElement.style.overflow='';pushed=false;}
  function close(){if(cur<0)return;if(pushed){try{history.back();return;}catch(e){}}hide();}
  function syncHash(){if(pushed&&cur>=0){var L=links();try{history.replaceState({lb:1},'','#foto-'+tok(L[cur]));}catch(e){}}}
  document.addEventListener('click',function(ev){
    var a=ev.target&&ev.target.closest?ev.target.closest('.photobook-grid a[href]'):null;
    if(!a)return;
    var L=links();var i=L.indexOf(a);
    if(i<0)return;
    ev.preventDefault();ensure();show(i);
    pushed=true;try{history.pushState({lb:1},'','#foto-'+tok(a));}catch(e){pushed=false;}
  });
  document.addEventListener('keydown',function(e){
    if(cur<0)return;
    if(e.key==='Escape')close();
    else if(e.key==='ArrowLeft')nav(-1);
    else if(e.key==='ArrowRight')nav(1);
  });
  window.addEventListener('popstate',function(){if(cur>=0)hide();});
  function openFromHash(){
    var m=/^#foto-(.+)$/.exec(location.hash||'');
    if(m){var L=links();
      for(var i=0;i<L.length;i++){if(tok(L[i])===m[1]){ensure();show(i);return;}}}
  }
  setTimeout(openFromHash,400);
})();
</script>"""

assert ph.count('</body></html>') == 1, "tail non trovato"
ph = ph.replace('</body></html>', LB + '\n</body></html>')
open(f"{WT}/photobook.html", "w", encoding="utf-8").write(ph)
print("[3] visore integrato (delega eventi, idratazione-sicuro)")

# ---------------------------------------------------------------- 4. index.html (DOM + payload embedded)
# deep-link univoco: #foto-<nome-file-immagine> (niente ambiguita' numerazione/posizione)
ix = open(f"{WT}/index.html", encoding="utf-8").read()
n_ix = n_ixe = 0
for n, img in Mappa.items():
    tok = img.rsplit("/", 1)[1].rsplit(".", 1)[0]
    old = f'href="/photo/{n}"'
    c = ix.count(old)
    assert c == 1, f"index DOM: {old} trovato {c} volte"
    ix = ix.replace(old, f'href="/photobook#foto-{tok}"')
    n_ix += 1
    old_e = f'\\"href\\":\\"/photo/{n}\\"'
    ce = ix.count(old_e)
    assert ce == 1, f"index PAYLOAD: {old_e} trovato {ce} volte"
    ix = ix.replace(old_e, f'\\"href\\":\\"/photobook#foto-{tok}\\"')
    n_ixe += 1
assert '"/photo/' not in ix
open(f"{WT}/index.html", "w", encoding="utf-8").write(ix)
print(f"[4] index.html: {n_ix} anchor DOM + {n_ixe} nel payload -> /photobook#foto-<immagine>")

# ---------------------------------------------------------------- 5. .rsc/.segments esterni
def patch_rsc(path, to_img):
    try:
        s = open(f"{WT}/{path}", encoding="utf-8").read()
    except FileNotFoundError:
        return 0
    tot = 0
    for n, img in Mappa.items():
        tok = img.rsplit("/", 1)[1].rsplit(".", 1)[0]
        old = f'"href":"/photo/{n}"'
        if old in s:
            s = s.replace(old, f'"href":"{img}"' if to_img else f'"href":"/photobook#foto-{tok}"')
            tot += 1
    assert '"/photo/' not in s, f"residui in {path}"
    open(f"{WT}/{path}", "w", encoding="utf-8").write(s)
    return tot

for f in ["photobook.rsc", "photobook.segments/_full.segment.rsc",
          "photobook.segments/photobook/__PAGE__.segment.rsc"]:
    print(f"[5] {f}: {patch_rsc(f, True)} link -> immagini")
for f in ["index.rsc", "index.segments/_full.segment.rsc",
          "index.segments/__PAGE__.segment.rsc"]:
    print(f"[5] {f}: {patch_rsc(f, False)} link -> /photobook#scatto-N")

# ---------------------------------------------------------------- 6. sitemap.xml
sm = open(f"{WT}/sitemap.xml", encoding="utf-8").read()
before = len(re.findall(r'<loc>', sm))
sm = re.sub(r'<url>\s*<loc>https://mariaantoninamacaluso\.it/photo/\d+</loc>.*?</url>\s*', '', sm, flags=re.S)
after = len(re.findall(r'<loc>', sm))
assert after == before - 90, f"sitemap: {before} -> {after}"
sm2 = re.sub(r'(<loc>https://mariaantoninamacaluso\.it/photobook</loc>\s*<lastmod>)[^<]+(</lastmod>)',
             r'\g<1>2027-01-01T00:00:00Z\g<2>', sm)
assert sm2 != sm, "lastmod photobook non aggiornato"
open(f"{WT}/sitemap.xml", "w", encoding="utf-8").write(sm2)
print(f"[6] sitemap.xml: {before} -> {after} URL")

# ---------------------------------------------------------------- 7. sw.js + version.json
sw = open(f"{WT}/sw.js", encoding="utf-8").read()
sw = sw.replace('CACHE_VERSION="mam-v18-20261227"', 'CACHE_VERSION="mam-v19-20260101"')
sw = sw.replace('// Versione: mam-v18-20261227', '// Versione: mam-v19-20260101 (photobook unico)')
assert 'mam-v19-20260101' in sw
open(f"{WT}/sw.js", "w", encoding="utf-8").write(sw)
vj = {
    "version": "20270101-1-photobook",
    "deploy": "2027-01-01T00:00:00Z",
    "changes": "Photo Book unico: tutte le 90 foto su /photobook con visore integrato; pagine singole /photo/N rimosse"
}
open(f"{WT}/version.json", "w", encoding="utf-8").write(json.dumps(vj, indent=1, ensure_ascii=False) + "\n")
print("[7] sw.js -> mam-v19-20260101; version.json -> 20270101-1-photobook")
print("\nOK — tutto trasformato (DOM + payload embedded + rsc/segments + sitemap + sw).")
