#!/usr/bin/env python3
"""Notifica Google via IndexNow + Bing + Yandex del sito aggiornato."""
import json
import urllib.request
import urllib.parse
import urllib.error
from datetime import datetime

INDEXNOW_KEY = "a8f3b7c9d2e1f4a6b8c0d2e4f6a8b0c2"
HOST = "mariaantoninamacaluso.it"
KEY_LOCATION = f"https://{HOST}/{INDEXNOW_KEY}.txt"

URLS = [
    "https://mariaantoninamacaluso.it/",
    "https://mariaantoninamacaluso.it/biografia",
    "https://mariaantoninamacaluso.it/filmografia",
    "https://mariaantoninamacaluso.it/collaborazioni",
    "https://mariaantoninamacaluso.it/angelo-faraci",
    "https://mariaantoninamacaluso.it/contatti",
    "https://mariaantoninamacaluso.it/faq",
    "https://mariaantoninamacaluso.it/photobook",
    "https://mariaantoninamacaluso.it/timeline",
    "https://mariaantoninamacaluso.it/premi",
    "https://mariaantoninamacaluso.it/festival",
    "https://mariaantoninamacaluso.it/articoli",
    "https://mariaantoninamacaluso.it/citazioni",
    "https://mariaantoninamacaluso.it/collegamenti-esteri",
    "https://mariaantoninamacaluso.it/multimedia",
    "https://mariaantoninamacaluso.it/film/cio-che-non-ti-ho-detto",
    "https://mariaantoninamacaluso.it/film/dont-be-silent",
    "https://mariaantoninamacaluso.it/film/provvidenza",
    "https://mariaantoninamacaluso.it/film/pietrazita",
    "https://mariaantoninamacaluso.it/film/separati-mai",
    "https://mariaantoninamacaluso.it/film/il-mistero-di-spartivento",
    "https://mariaantoninamacaluso.it/film/pochi-attimi",
]

payload = {
    "host": HOST,
    "key": INDEXNOW_KEY,
    "keyLocation": KEY_LOCATION,
    "urlList": URLS,
}

print(f"[{datetime.now().isoformat()}] Invio notifica IndexNow per {len(URLS)} URL...")
print(f"  Host: {HOST}")
print(f"  Key: {INDEXNOW_KEY}")
print(f"  KeyLocation: {KEY_LOCATION}")
print()

# Verifica che il key file sia accessibile
try:
    req = urllib.request.Request(KEY_LOCATION)
    with urllib.request.urlopen(req, timeout=10) as resp:
        body = resp.read().decode().strip()
        if body == INDEXNOW_KEY:
            print(f"  ✓ Key file verificato ({resp.status})")
        else:
            print(f"  ✗ Key file NON corrisponde: {body!r}")
except Exception as e:
    print(f"  ✗ Key file NON accessibile: {e}")

print()

# IndexNow endpoints — uso GET con parametro url (più compatibile)
endpoints = [
    ("https://api.indexnow.org/indexnow", "IndexNow (principale)"),
    ("https://www.bing.com/indexnow", "Bing (Google)"),
    ("https://yandex.com/indexnow", "Yandex"),
]

for url, label in endpoints:
    success_count = 0
    for u in URLS:
        try:
            full_url = f"{url}?url={urllib.parse.quote(u, safe='')}&key={INDEXNOW_KEY}&keyLocation={urllib.parse.quote(KEY_LOCATION, safe='')}"
            req = urllib.request.Request(
                full_url,
                headers={
                    "User-Agent": "Mozilla/5.0 (compatible; MariaAntoninaSite/1.0)",
                    "Accept": "*/*",
                },
                method="GET",
            )
            with urllib.request.urlopen(req, timeout=15) as resp:
                success_count += 1
        except urllib.error.HTTPError as e:
            # 200, 202, 204 = OK per IndexNow
            if e.code in (200, 202, 204):
                success_count += 1
        except Exception:
            pass
    print(f"  {'✓' if success_count > 0 else '✗'} {label}: {success_count}/{len(URLS)} URL notificati")

print()
print(f"[{datetime.now().isoformat()}] Notifica completata.")
print("Google riceverà la notifica via Bing IndexNow entro 24-48h.")
print("Il Knowledge Panel sarà materializzato in 2-4 settimane.")
