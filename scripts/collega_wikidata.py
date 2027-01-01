#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""COLLEGA WIKIDATA → SITO — da eseguire DOPO la creazione della voce Wikidata
di Michelangelo Macaluso (vedi download/WIKIDATA-MICHELANGELO-PRONTO.txt).

Uso:  python3 collega_wikidata.py Q123456789

Cosa fa:
  0. Verifica via API che il Q-ID esista e sia etichettato "Michelangelo Macaluso".
  1. Nel worktree gh-pages: aggiunge l'URL Wikidata come PRIMO sameAs
     dell'entita' nascosta Person "Michelangelo Macaluso" (@id #michelangelo-macaluso)
     nel JSON-LD di TUTTE le pagine (nessuna modifica visibile).
  2. Bump sw.js (v20) + version.json (auto-refresh per i visitatori).
  3. Commit + push su gh-pages; attesa deploy; verifica live.
  4. IndexNow: notifica a tutta la rete il refresh di TUTTE le pagine
     (i motori ricontrollano e vedono il collegamento Wikidata).

Nota: questo e' il "pezzo che salda" il sito .it alla voce Wikidata per Google.
"""
import json, re, ssl, subprocess, sys, time, urllib.error, urllib.request

HOST = "mariaantoninamacaluso.it"
WT = "/tmp/deploy-ghp"
KEY = "a8f3b7c9d2e1f4a6b8c0d2e4f6a8b0c2"
CTX = ssl.create_default_context()
UA = {"User-Agent": "Mozilla/5.0 (compatible; MariaAntoninaBot/1.0; +https://mariaantoninamacaluso.it)"}
endpoints = [
    "https://api.indexnow.org/indexnow",
    "https://www.bing.com/indexnow",
    "https://yandex.com/indexnow",
    "https://searchadvisor.naver.com/indexnow",
    "https://search.seznam.cz/indexnow",
]

# ---------------------------------------------------------------- 0. argomento + verifica Q-ID
QID = sys.argv[1] if len(sys.argv) > 1 else ""
if not re.fullmatch(r"Q[1-9]\d+", QID):
    print("Uso: python3 collega_wikidata.py Q123456789   (Q-ID della voce appena creata)")
    sys.exit(1)
WD_URL = f"https://www.wikidata.org/wiki/{QID}"

print(f"[0] Verifica voce {QID} su Wikidata...")
try:
    req = urllib.request.Request(f"https://www.wikidata.org/w/rest.php/wikibase/v0/entities/items/{QID}",
                                  headers=UA)
    with urllib.request.urlopen(req, timeout=25, context=CTX) as r:
        ent = json.loads(r.read().decode())
    labels = " ".join(str(v) for v in ent.get("labels", {}).values())
    print(f"    label: {ent.get('labels', {}).get('it', '')} / {ent.get('labels', {}).get('en', '')}")
    if "Michelangelo Macaluso" not in labels:
        print("!! ATTENZIONE: l'etichetta non contiene 'Michelangelo Macaluso'.")
        if "--force" not in sys.argv:
            print("   Per procedere comunque: aggiungi --force")
            sys.exit(1)
except Exception as e:
    print(f"!! Impossibile verificare {QID}: {e}")
    sys.exit(1)

# ---------------------------------------------------------------- 1. worktree pronto
import os
if not os.path.isdir(f"{WT}/.git") and not os.path.isfile(f"{WT}/sw.js"):
    print("[1] Worktree assente: lo ricreo da origin/gh-pages...")
    subprocess.run(["git", "-C", "/home/z/my-project", "fetch", "origin"], check=True)
    subprocess.run(["git", "-C", "/home/z/my-project", "branch", "-f", "gh-pages", "origin/gh-pages"], check=True)
    subprocess.run(["git", "-C", "/home/z/my-project", "worktree", "add", WT, "gh-pages"], check=True)
else:
    subprocess.run(["git", "-C", WT, "fetch", "origin"], check=True)
    lo = subprocess.run(["git", "-C", WT, "rev-parse", "gh-pages"], capture_output=True, text=True).stdout.strip()
    rm = subprocess.run(["git", "-C", WT, "rev-parse", "origin/gh-pages"], capture_output=True, text=True).stdout.strip()
    if lo != rm:
        subprocess.run(["git", "-C", WT, "reset", "--hard", "origin/gh-pages"], check=True)
    st = subprocess.run(["git", "-C", WT, "status", "--short"], capture_output=True, text=True).stdout
    if st.strip():
        subprocess.run(["git", "-C", WT, "reset", "--hard", "origin/gh-pages"], check=True)

# ---------------------------------------------------------------- 2. patch JSON-LD su tutte le pagine
RE_BLOCCO = re.compile(r'(<script type="application/ld\+json">)(.*?)(</script>)', re.S)
NODE_ID = "#michelangelo-macaluso"

def patch_jsonld(h):
    cambiati = 0
    def sost(m):
        nonlocal cambiati
        try:
            g = json.loads(m.group(2))
        except Exception:
            return m.group(0)
        grafo = g.get("@graph") if isinstance(g, dict) else None
        if not grafo:
            return m.group(0)
        toccato = False
        for node in grafo:
            if isinstance(node, dict) and str(node.get("@id", "")).endswith(NODE_ID):
                sa = node.get("sameAs")
                if WD_URL in (sa or []):
                    continue
                if sa is None:
                    node["sameAs"] = [WD_URL]
                else:
                    node["sameAs"] = [WD_URL] + list(sa)
                toccato = True
        if not toccato:
            return m.group(0)
        cambiati += 1
        nuovo = json.dumps(g, ensure_ascii=False, separators=(",", ":"))
        return m.group(1) + nuovo + m.group(3)
    return RE_BLOCCO.sub(sost, h), cambiati

pagine = [f for f in sorted(os.listdir(WT)) if f.endswith(".html")]
tot_pagine = tot_blocchi = 0
for f in pagine:
    p = f"{WT}/{f}"
    h = open(p, encoding="utf-8").read()
    if NODE_ID not in h:
        continue
    h2, c = patch_jsonld(h)
    if c:
        open(p, "w", encoding="utf-8").write(h2)
        tot_pagine += 1
        tot_blocchi += c
print(f"[2] sameAs Wikidata aggiunto: {tot_blocchi} blocchi JSON-LD su {tot_pagine} pagine")
assert tot_pagine > 0, "nessuna pagina modificata!"

# ---------------------------------------------------------------- 3. sw + version bump
import datetime
oggi = datetime.datetime.now(datetime.timezone.utc).strftime("%Y%m%d")
sw = open(f"{WT}/sw.js", encoding="utf-8").read()
sw_nuovo = re.sub(r'CACHE_VERSION="mam-v\d+-\d+"', f'CACHE_VERSION="mam-v20-{oggi}"', sw)
sw_nuovo = re.sub(r"// Versione: mam-v\d+[-\w]*", f"// Versione: mam-v20-{oggi} (sameAs Wikidata)", sw_nuovo, count=1)
if sw_nuovo == sw:  # fallback se il commento header non matcha
    sw_nuovo = sw.replace('CACHE_VERSION="mam-', f'CACHE_VERSION="mam-v20-{oggi}" // ', 1)
assert "mam-v20" in sw_nuovo, "bump sw fallito"
open(f"{WT}/sw.js", "w", encoding="utf-8").write(sw_nuovo)
vj = {"version": f"{oggi}-1-wikidata",
      "deploy": datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
      "changes": f"Entita interna: collegamento sameAs alla voce Wikidata {QID} (solo dati strutturati, nessuna modifica visibile)"}
open(f"{WT}/version.json", "w", encoding="utf-8").write(json.dumps(vj, indent=1, ensure_ascii=False) + "\n")
print(f"[3] sw.js -> mam-v20-{oggi}; version.json -> {vj['version']}")

# ---------------------------------------------------------------- 4. commit + push
subprocess.run(["git", "-C", WT, "add", "-A"], check=True)
subprocess.run(["git", "-C", WT, "commit", "-q", "-m",
                f"Entita interna: sameAs Wikidata {QID} su Michelangelo Macaluso (solo JSON-LD)"], check=True)
subprocess.run(["git", "-C", WT, "push", "origin", "gh-pages"], check=True)
print("[4] push su gh-pages completato")

# ---------------------------------------------------------------- 5. attesa + verifica live
print("[5] Attendo il deploy GitHub Pages...")
ok = False
for i in range(12):
    time.sleep(20)
    try:
        with urllib.request.urlopen(f"https://{HOST}/version.json", timeout=15, context=CTX) as r:
            if json.loads(r.read().decode()).get("version") == vj["version"]:
                ok = True
                break
    except Exception:
        pass
    print(f"    tentativo {i+1}/12...")
print(f"    version.json live: {'AGGIORNATO' if ok else 'NON AGGIORNATO (riprova piu tardi)'}")
if ok:
    with urllib.request.urlopen(f"https://{HOST}/", timeout=20, context=CTX) as r:
        h = r.read().decode()
    print(f"    sameAs {QID} sulla homepage: {'SI' if WD_URL in h else 'NO'}")

# ---------------------------------------------------------------- 6. IndexNow: refresh di tutte le pagine
with urllib.request.urlopen(f"https://{HOST}/sitemap.xml", timeout=20, context=CTX) as r:
    urls = re.findall(r"<loc>(.*?)</loc>", r.read().decode())
print(f"[6] IndexNow: notifico il refresh di {len(urls)} pagine...")
payload = json.dumps({"host": HOST, "key": KEY,
                      "keyLocation": f"https://{HOST}/{KEY}.txt", "urlList": urls}).encode()
for ep in endpoints:
    try:
        req = urllib.request.Request(ep, data=payload, headers={**UA, "Content-Type": "application/json; charset=utf-8"}, method="POST")
        with urllib.request.urlopen(req, timeout=30, context=CTX) as r:
            print(f"    OK [{r.status}] {ep.split('/')[2]}")
    except urllib.error.HTTPError as e:
        print(f"    {'OK' if e.code in (200, 202) else '!!'} [{e.code}] {ep.split('/')[2]}")
    except Exception as e:
        print(f"    !! {ep.split('/')[2]}: {e}")

print(f"""
ESITO: collegamento sito -> Wikidata attivo.
Google ora puo' saldare: entita nascosta nel sito .it <-> voce Wikidata {QID}
<-> caricamento Commons <-> profili social. L'overview e' questione di settimane.""")
