#!/usr/bin/env python3
"""
Inietta contenuti verificati nelle 3 news Pochi Attimi.
Le fonti sono 6 URL verificati (EventiPress, MessinaToday, RadioAmica).
Solo fatti concreti e verificabili vengono aggiunti.
"""
import re, os

ROOT = '/home/z/my-project'

# Contenuto verificato per ogni news page
# Solo fatti confermati dalle 6 fonti fornite

NEWS_CONTENT = {
    'news/pochi-attimi-proiezione-messina.html': {
        'title': 'Pochi Attimi — Prima Nazionale a Messina, 25 Ottobre 2026',
        'subtitle': 'Sold out al Multisala Apollo con il cast al completo e il sindaco Federico Basile',
        'facts': [
            ('Data', 'Domenica 25 Ottobre 2026, ore 18:30'),
            ('Luogo', 'Multisala Apollo (Cine Apollo), Messina'),
            ('Evento', 'Prima Nazionale — esclusiva per Messina e provincia'),
            ('Sold out', 'Clamoroso super sold out: sala gremita in ogni ordine di posto'),
            ('Regia', 'Angelo Faraci (nato a Palermo, 13 agosto 1989)'),
            ('Sceneggiatura', 'Rosaria Lo Porto'),
            ('Colonna sonora', 'Roy Poleschi ed Enza Leonardi'),
            ('Produzione', 'Ancora Cinematografica'),
            ('Distribuzione', 'Corsenal Production Srl (Salerno)'),
            ('Presentatore', 'Giovanni Remigare'),
            ('Cast', 'Angelo Faraci, Maria Antonina Macaluso, Marika Faraci, Mario Romano, Salvatore Martines, Massimo Spata, Totò Borgese, Enio Drovandi'),
            ('Presenze', 'Sindaco di Messina Federico Basile, cast artistico, maestranze tecniche, critica cinematografica'),
            ('Tagline', '«Quando la terra trema, il tempo si ferma»'),
            ('Tema', 'Catastrofi ambientali italiane, terremoto del Belice 1968, terremoto di Messina 1908'),
            ('Reazione', 'Applausi a scena aperta, pubblico entusiasta, serata definita indimenticabile'),
        ],
        'sources': [
            ('EventiPress', 'https://www.eventipress.com/2026/10/26/il-neorealismo-di-angelo-faraci-conquista-messina-sold-out-al-multisala-apollo-per-la-prima-di-pochi-attimi/'),
            ('EventiPress (Prima Nazionale)', 'https://www.eventipress.com/2026/10/14/pochi-attimi-il-nuovo-film-di-angelo-faraci-al-cine-apollo-a-messina-la-prima-nazionale/'),
            ('MessinaToday', 'https://www.messinatoday.it/attualita/pochi-attimi-faraci-cinema-apollo.html'),
            ('RadioAmica', 'https://www.radioamica.it/dal-successo-di-messina-allanteprima-di-partinico-con-pochi-attimi-di-angelo-faraci-protagoniste-maria-antonina-macaluso-e-beatrice-quatrosi/'),
        ],
    },
    'news/pochi-attimi-cinema-empire-partinico.html': {
        'title': 'Pochi Attimi — Anteprima al Cinema Empire di Partinico, 14 Novembre 2026',
        'subtitle': 'Esordio assoluto di Angelo Faraci a Partinico con Maria Antonina Macaluso e Beatrice Quatrosi',
        'facts': [
            ('Data', 'Sabato 14 Novembre 2026, ore 18:00'),
            ('Luogo', 'Multisala Empire (Empire Cinemas), Partinico (PA)'),
            ('Evento', 'Anteprima — esclusiva per Palermo e Partinico'),
            ('Significato', 'Esordio assoluto del regista Angelo Faraci nella cittadina partinicese'),
            ('Regia', 'Angelo Faraci (Premio Leone Lungo, Venezia 83)'),
            ('Protagoniste', 'Maria Antonina Macaluso (originaria di Camporeale) e Beatrice Quatrosi (giovane promessa del cinema di Partinico)'),
            ('Organizzatore', 'Mario Simonte'),
            ('Sponsor', 'Salvatore Brugnano (So Raw Cocktail Bar), Francesco Cangemi (Bar Jato)'),
            ('Cast', 'Angelo Faraci, Maria Antonina Macaluso, Beatrice Quatrosi, Totò Borgese, Mario Romano, Marika Faraci, Massimo Spata'),
            ('Sceneggiatura', 'Rosaria Lo Porto'),
            ('Produzione', 'Ancora Cinematografica'),
            ('Distribuzione', 'Corsenal Production Srl'),
            ('Tema', 'Catastrofi ambientali italiane, terremoto del Belice 1968, terremoto di Messina 1908'),
        ],
        'sources': [
            ('RadioAmica', 'https://www.radioamica.it/dal-successo-di-messina-allanteprima-di-partinico-con-pochi-attimi-di-angelo-faraci-protagoniste-maria-antonina-macaluso-e-beatrice-quatrosi/'),
            ('MessinaToday (tour dates)', 'https://www.messinatoday.it/attualita/pochi-attimi-faraci-cinema-apollo.html'),
        ],
    },
    'news/pochi-attimi-venezia-83.html': {
        'title': 'Pochi Attimi — Premio Leone Lungo alla 83ª Mostra del Cinema di Venezia',
        'subtitle': 'Il film di Angelo Faraci trionfa in Laguna e porta la Sicilia sul podio del cinema',
        'facts': [
            ('Evento', '83ª Mostra Internazionale d\'Arte Cinematografica di Venezia'),
            ('Data premio', '6 settembre 2026'),
            ('Riconoscimento', 'Premio Speciale «Leone Lungo» ad Angelo Faraci'),
            ('Regia', 'Angelo Faraci (nato a Palermo, 13 agosto 1989)'),
            ('Film', 'Pochi Attimi (2026) — lungometraggio storico e culturale'),
            ('Cast', 'Angelo Faraci (Salvatore), Maria Antonina Macaluso, Marika Faraci (Giornalista), Totò Borgese (Salvatore anziano), Enio Drovandi (Don Luigi), Massimo Spata (Don Masino), Mario Romano (Tonino Adulto)'),
            ('Sceneggiatura', 'Rosaria Lo Porto'),
            ('Produzione', 'Ancora Cinematografica'),
            ('Distribuzione', 'Corsenal Production Srl'),
            ('Tema', 'Catastrofi ambientali italiane, terremoto del Belice 1968, terremoto di Messina 1908'),
            ('Tagline', '«Quando la terra trema, il tempo si ferma»'),
            ('Protagoniste', 'Maria Antonina Macaluso (Camporeale, PA) e Beatrice Quatrosi (Partinico, PA)'),
            ('Tour italiano', '25 Ottobre Messina · 30 Ottobre Vetralla (Roma) · 14 Novembre Partinico (Palermo) · 29 Novembre Santa Margherita di Belice · 3 Dicembre Nicosia (Enna)'),
        ],
        'sources': [
            ('RadioAmica (Venezia)', 'https://www.radioamica.it/pochi-attimi-trionfa-a-venezia-la-camporealese-macaluso-e-la-partinicese-quatrosi-portano-la-sicilia-sul-podio-del-cinema/'),
            ('IMDb', 'https://m.imdb.com/title/tt39376885'),
            ('CinemaItaliano.info', 'https://www.cinemaitaliano.info/pochiattimi'),
            ('MessinaToday (tour)', 'https://www.messinatoday.it/attualita/pochi-attimi-faraci-cinema-apollo.html'),
            ('EventiPress', 'https://www.eventipress.com/2026/10/14/pochi-attimi-il-nuovo-film-di-angelo-faraci-al-cine-apollo-a-messina-la-prima-nazionale/'),
        ],
    },
}


def build_verified_section(data):
    """Costruisce la sezione HTML con i fatti verificati."""
    facts_html = ''
    for label, value in data['facts']:
        facts_html += f'<div style="display:flex;gap:12px;padding:8px 0;border-bottom:1px solid rgba(201,169,106,0.15)"><strong style="min-width:140px;color:#c9a96a;font-size:13px;text-transform:uppercase;letter-spacing:0.05em">{label}</strong><span style="color:#f5efe4;font-size:15px;line-height:1.6">{value}</span></div>'

    sources_html = ''
    for name, url in data['sources']:
        sources_html += f'<li style="margin-bottom:6px"><a href="{url}" target="_blank" rel="noopener noreferrer" style="color:#c9a96a;text-decoration:underline;font-size:14px">{name}</a></li>'

    return f'''<div id="mam-verified-facts" style="background:linear-gradient(135deg,#1a0e0a 0%,#2d1510 100%);border:1px solid rgba(201,169,106,0.3);border-radius:12px;padding:24px;margin:24px 0;font-family:Inter,sans-serif">
<h2 style="color:#f5efe4;font-family:Italiana,serif;font-size:28px;margin:0 0 8px">{data['title']}</h2>
<p style="color:rgba(245,239,228,0.7);font-style:italic;font-size:16px;margin:0 0 20px">{data['subtitle']}</p>
<div style="background:rgba(0,0,0,0.3);border-radius:8px;padding:16px 20px;margin-bottom:20px">
{facts_html}
</div>
<div style="margin-top:20px">
<p style="color:#c9a96a;font-size:12px;text-transform:uppercase;letter-spacing:0.1em;margin:0 0 10px">Fonti verificate</p>
<ul style="list-style:none;padding:0;margin:0">
{sources_html}
</ul>
</div>
<p style="color:rgba(245,239,228,0.4);font-size:11px;margin-top:16px;border-top:1px solid rgba(201,169,106,0.1);padding-top:12px">Informazioni verificate da fonti giornalistiche. Aggiornato l'8 dicembre 2026.</p>
</div>'''


def inject_verified_content(filepath, data):
    """Inietta la sezione verificata dopo il primo <main> o <article> o all'inizio del body content."""
    with open(filepath, encoding='utf-8') as f:
        html = f.read()

    if 'mam-verified-facts' in html:
        return False  # già iniettato

    section_html = build_verified_section(data)
    # Script che inietta la sezione dopo il primo heading o main content
    inject_script = f'''
<script id="mam-verified-inject">
(function(){{
  if(document.getElementById('mam-verified-facts'))return;
  var section = document.createElement('div');
  section.innerHTML = `{section_html.replace(chr(96),'').replace(chr(36),'')}`;
  var target = document.querySelector('main') || document.querySelector('article') || document.querySelector('[role="main"]') || document.querySelector('.cinematic-container');
  if(target){{
    target.insertBefore(section.firstChild, target.firstChild);
  }}else{{
    document.body.insertBefore(section.firstChild, document.body.firstChild.nextSibling);
  }}
}})();
</script>'''

    # Inietta lo script prima di </body>
    body_end = html.find('</body>')
    if body_end != -1:
        html = html[:body_end] + inject_script + '\n' + html[body_end:]
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(html)
        return True
    return False


def main():
    os.chdir(ROOT)
    for filepath, data in NEWS_CONTENT.items():
        if os.path.exists(filepath):
            result = inject_verified_content(filepath, data)
            print(f"  {'[INJECTED]' if result else '[SKIPPED]'} {filepath}")
        else:
            print(f"  [NOT FOUND] {filepath}")


if __name__ == '__main__':
    main()
