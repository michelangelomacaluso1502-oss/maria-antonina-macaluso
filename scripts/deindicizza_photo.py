#!/usr/bin/env python3
"""De-indicizzazione dei 90 URL /photo/N rimossi (Photo Book unico su /photobook):
- Verifica che online restituiscano 404.
- POST IndexNow con la lista completa a TUTTI gli endpoint (rete, Bing, Yandex, Naver, Seznam)
  → i crawler li ricontrollano, vedono il 404 e li tolgono dall'indice.
- GET di rinforzo su Bing/Yandex (un campione + i primi).
- Verifica sitemap pulita e /photobook vivo con le 90 foto.
"""
import json, re, ssl, time, urllib.error, urllib.parse, urllib.request
from datetime import datetime

HOST = "mariaantoninamacaluso.it"
KEY = "a8f3b7c9d2e1f4a6b8c0d2e4f6a8b0c2"
KEY_LOCATION = f"https://{HOST}/{KEY}.txt"
CTX = ssl.create_default_context()
UA = {"User-Agent": "Mozilla/5.0 (compatible; MariaAntoninaBot/1.0; +https://mariaantoninamacaluso.it)",
      "Content-Type": "application/json; charset=utf-8"}

# i 90 numeri di pagina esistenti (il 49 non è mai esistito)
NUMS = list(range(1, 49)) + list(range(50, 92))
RIMOSSE = [f"https://{HOST}/photo/{n}" for n in NUMS]
assert len(RIMOSSE) == 90

endpoints = [
    ("https://api.indexnow.org/indexnow", "IndexNow centrale (rete completa)"),
    ("https://www.bing.com/indexnow", "Bing (alimenta Yahoo, DuckDuckGo, Ecosia)"),
    ("https://yandex.com/indexnow", "Yandex"),
    ("https://searchadvisor.naver.com/indexnow", "Naver"),
    ("https://search.seznam.cz/indexnow", "Seznam"),
]

print(f"DE-INDICIZZAZIONE /photo/N (90 URL) — {datetime.now().isoformat()}")
print("=" * 72)

print("[0] Stato /photobook (deve essere 200) e campione /photo/N (deve essere 404):")
for u in [f"https://{HOST}/photobook"] + RIMOSSE[:3]:
    req = urllib.request.Request(u, method="HEAD", headers=UA)
    try:
        with urllib.request.urlopen(req, timeout=15, context=CTX) as r:
            print(f"    {u} -> {r.status}")
    except urllib.error.HTTPError as e:
        print(f"    {u} -> {e.code}")

print("\n[1] POST IndexNow con le 90 URL rimosse:")
payload = json.dumps({"host": HOST, "key": KEY, "keyLocation": KEY_LOCATION,
                     "urlList": RIMOSSE}).encode()
for ep, label in endpoints:
    try:
        req = urllib.request.Request(ep, data=payload, headers=UA, method="POST")
        with urllib.request.urlopen(req, timeout=30, context=CTX) as r:
            print(f"    OK [{r.status}] {label}")
    except urllib.error.HTTPError as e:
        print(f"    {'OK' if e.code in (200, 202) else '!!'} [{e.code}] {label}")
    except Exception as e:
        print(f"    !! ERRORE {label}: {e}")

print("\n[2] GET di rinforzo (campionio: primo, ultimo e 8 intermedi su Bing e Yandex):")
sample = [RIMOSSE[0], RIMOSSE[-1]] + [RIMOSSE[i] for i in (9, 19, 29, 39, 49, 59, 69, 79)]
for base in ["https://www.bing.com/indexnow", "https://yandex.com/indexnow"]:
    for u in sample:
        url = f"{base}?url={urllib.parse.quote(u, safe='')}&key={KEY}"
        try:
            req = urllib.request.Request(url, headers=UA)
            with urllib.request.urlopen(req, timeout=20, context=CTX) as r:
                print(f"    OK [{r.status}] {base.split('/')[2]} {u.rsplit('/', 1)[1]}")
        except urllib.error.HTTPError as e:
            print(f"    {'OK' if e.code in (200, 202) else '!!'} [{e.code}] {base.split('/')[2]} {u.rsplit('/', 1)[1]}")
        except Exception as e:
            print(f"    !! {u}: {e}")
        time.sleep(0.15)

print("\n[3] Verifiche finali:")
with urllib.request.urlopen(f"https://{HOST}/sitemap.xml", timeout=20, context=CTX) as r:
    urls = re.findall(r"<loc>(.*?)</loc>", r.read().decode())
print(f"    sitemap: {len(urls)} URL (attesi 62), /photo/ residui: {sum(1 for u in urls if '/photo/' in u)}")
with urllib.request.urlopen(f"https://{HOST}/photobook", timeout=20, context=CTX) as r:
    html = r.read().decode()
print(f"    /photobook: 90 foto {'SI' if html.count('/images/photobook/mam-') + html.count('/images/venezia/venezia-') >= 90 else 'NO'},"
      f" visore {'SI' if 'Visore Photo Book' in html else 'NO'},"
      f" link /photo/ residui {len(re.findall(r'href=./photo/', html))}")
print("\nESITO: notifica completa inviata a tutta la rete IndexNow.")
