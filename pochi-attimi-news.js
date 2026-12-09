// pochi-attimi-news.js — Sezione dedicata con informazioni VERIFICATE
// Fonti: EventiPress, MessinaToday, RadioAmica (6 URL verificati)
// Solo fatti concreti e verificabili. Nessuna informazione non confermata.

(function(){
  if(window.__mamPaNewsLoaded)return;
  window.__mamPaNewsLoaded=true;

  var path = window.location.pathname;

  // Solo sulle 3 news page di Pochi Attimi
  var pages = {
    '/news/pochi-attimi-proiezione-messina': {
      title: 'Pochi Attimi — Prima Nazionale a Messina, 25 Ottobre 2026',
      subtitle: 'Sold out al Multisala Apollo con il cast al completo e il sindaco Federico Basile',
      facts: [
        ['Data', 'Domenica 25 Ottobre 2026, ore 18:30'],
        ['Luogo', 'Multisala Apollo (Cine Apollo), Messina'],
        ['Evento', 'Prima Nazionale — esclusiva per Messina e provincia'],
        ['Sold out', 'Clamoroso super sold out: sala gremita in ogni ordine di posto'],
        ['Regia', 'Angelo Faraci (nato a Palermo, 13 agosto 1989)'],
        ['Sceneggiatura', 'Rosaria Lo Porto'],
        ['Colonna sonora', 'Roy Poleschi ed Enza Leonardi'],
        ['Produzione', 'Ancora Cinematografica'],
        ['Distribuzione', 'Corsenal Production Srl (Salerno)'],
        ['Presentatore', 'Giovanni Remigare'],
        ['Cast', 'Angelo Faraci, Maria Antonina Macaluso, Marika Faraci, Mario Romano, Salvatore Martines, Massimo Spata, Tot\u00f2 Borgese, Enio Drovandi'],
        ['Presenze', 'Sindaco di Messina Federico Basile, cast artistico, maestranze tecniche, critica cinematografica'],
        ['Tagline', '\u00abQuando la terra trema, il tempo si ferma\u00bb'],
        ['Tema', 'Catastrofi ambientali italiane, terremoto del Belice 1968, terremoto di Messina 1908'],
        ['Reazione', 'Applausi a scena aperta, pubblico entusiasta, serata definita indimenticabile'],
        ['Distribuzione On Demand', 'Dopo le proiezioni in sala, il film andrà direttamente sul mercato on-demand (annunciato l\'8 dicembre 2026)'],
        ['Sold out confermati', 'Palermo, Messina, Enna e tutto l\'entroterra siciliano — interesse anche nel Lazio e a Roma'],
        ['Protagonista', 'Salvatore, interpretato da Angelo Faraci'],
        ['Rai', 'Angelo Faraci apparso recentemente nella serie «Livatino» su Rai con Michele Placido']
      ],
      sources: [
        ['EventiPress', 'https://www.eventipress.com/2026/10/26/il-neorealismo-di-angelo-faraci-conquista-messina-sold-out-al-multisala-apollo-per-la-prima-di-pochi-attimi/'],
        ['EventiPress (Prima Nazionale)', 'https://www.eventipress.com/2026/10/14/pochi-attimi-il-nuovo-film-di-angelo-faraci-al-cine-apollo-a-messina-la-prima-nazionale/'],
        ['MessinaToday', 'https://www.messinatoday.it/attualita/pochi-attimi-faraci-cinema-apollo.html'],
        ['RadioAmica', 'https://www.radioamica.it/dal-successo-di-messina-allanteprima-di-partinico-con-pochi-attimi-di-angelo-faraci-protagoniste-maria-antonina-macaluso-e-beatrice-quatrosi/'],
        ['CinemaItaliano.info (On Demand)', 'https://www.cinemaitaliano.info/news/95072/pochi-attimi-dopo-la-sala-presto-on-demand.html']
      ]
    },
    '/news/pochi-attimi-cinema-empire-partinico': {
      title: 'Pochi Attimi — Anteprima al Cinema Empire di Partinico, 14 Novembre 2026',
      subtitle: 'Esordio assoluto di Angelo Faraci a Partinico con Maria Antonina Macaluso e Beatrice Quatrosi',
      facts: [
        ['Data', 'Sabato 14 Novembre 2026, ore 18:00'],
        ['Luogo', 'Multisala Empire (Empire Cinemas), Partinico (PA)'],
        ['Evento', 'Anteprima — esclusiva per Palermo e Partinico'],
        ['Significato', 'Esordio assoluto del regista Angelo Faraci nella cittadina partinicese'],
        ['Regia', 'Angelo Faraci (Premio Leone Lungo, Venezia 83)'],
        ['Protagoniste', 'Maria Antonina Macaluso (originaria di Camporeale) e Beatrice Quatrosi (giovane promessa del cinema di Partinico)'],
        ['Organizzatore', 'Mario Simonte'],
        ['Sponsor', 'Salvatore Brugnano (So Raw Cocktail Bar), Francesco Cangemi (Bar Jato)'],
        ['Cast', 'Angelo Faraci, Maria Antonina Macaluso, Beatrice Quatrosi, Tot\u00f2 Borgese, Mario Romano, Marika Faraci, Massimo Spata'],
        ['Sceneggiatura', 'Rosaria Lo Porto'],
        ['Produzione', 'Ancora Cinematografica'],
        ['Distribuzione', 'Corsenal Production Srl'],
        ['Tema', 'Catastrofi ambientali italiane, terremoto del Belice 1968, terremoto di Messina 1908'],
        ['Distribuzione On Demand', 'Dopo le proiezioni in sala, il film andr\u00e0 direttamente sul mercato on-demand (annunciato l\'8 dicembre 2026)'],
        ['Sold out confermati', 'Palermo, Messina, Enna e tutto l\'entroterra siciliano \u2014 interesse anche nel Lazio e a Roma'],
        ['Proiezioni future', 'Previste altre proiezioni di esclusiva a sorpresa prima del passaggio on-demand'],
        ['Protagonista', 'Salvatore, interpretato da Angelo Faraci'],
        ['Rai', 'Angelo Faraci apparso recentemente nella serie \u00abLivatino\u00bb su Rai con Michele Placido']
      ],
      sources: [
        ['RadioAmica', 'https://www.radioamica.it/dal-successo-di-messina-allanteprima-di-partinico-con-pochi-attimi-di-angelo-faraci-protagoniste-maria-antonina-macaluso-e-beatrice-quatrosi/'],
        ['MessinaToday (tour dates)', 'https://www.messinatoday.it/attualita/pochi-attimi-faraci-cinema-apollo.html'],
        ['CinemaItaliano.info (On Demand)', 'https://www.cinemaitaliano.info/news/95072/pochi-attimi-dopo-la-sala-presto-on-demand.html']
      ]
    },
    '/news/pochi-attimi-venezia-83': {
      title: 'Pochi Attimi — Premio Leone Lungo alla 83\u00aa Mostra del Cinema di Venezia',
      subtitle: 'Il film di Angelo Faraci trionfa in Laguna e porta la Sicilia sul podio del cinema',
      facts: [
        ['Evento', '83\u00aa Mostra Internazionale d\u2019Arte Cinematografica di Venezia'],
        ['Data premio', '6 settembre 2026'],
        ['Riconoscimento', 'Premio Speciale \u00abLeone Lungo\u00bb ad Angelo Faraci'],
        ['Regia', 'Angelo Faraci (nato a Palermo, 13 agosto 1989)'],
        ['Film', 'Pochi Attimi (2026) — lungometraggio storico e culturale'],
        ['Cast', 'Angelo Faraci (Salvatore), Maria Antonina Macaluso, Marika Faraci (Giornalista), Tot\u00f2 Borgese (Salvatore anziano), Enio Drovandi (Don Luigi), Massimo Spata (Don Masino), Mario Romano (Tonino Adulto)'],
        ['Sceneggiatura', 'Rosaria Lo Porto'],
        ['Produzione', 'Ancora Cinematografica'],
        ['Distribuzione', 'Corsenal Production Srl'],
        ['Tema', 'Catastrofi ambientali italiane, terremoto del Belice 1968, terremoto di Messina 1908'],
        ['Tagline', '\u00abQuando la terra trema, il tempo si ferma\u00bb'],
        ['Protagoniste', 'Maria Antonina Macaluso (Camporeale, PA) e Beatrice Quatrosi (Partinico, PA)'],
        ['Tour italiano', '25 Ottobre Messina \u00b7 30 Ottobre Vetralla (Roma) \u00b7 14 Novembre Partinico (Palermo) \u00b7 29 Novembre Santa Margherita di Belice \u00b7 3 Dicembre Nicosia (Enna)'],
        ['Distribuzione On Demand', 'Dopo le proiezioni in sala, il film andr\u00e0 direttamente sul mercato on-demand (annunciato l\'8 dicembre 2026)'],
        ['Sold out confermati', 'Palermo, Messina, Enna e tutto l\'entroterra siciliano \u2014 interesse anche nel Lazio e a Roma'],
        ['Proiezioni future', 'Previste altre proiezioni di esclusiva a sorpresa prima del passaggio on-demand'],
        ['Protagonista', 'Salvatore, interpretato da Angelo Faraci (attore trasformista, cast prettamente siciliano e italiano)'],
        ['Rai', 'Angelo Faraci apparso recentemente nella serie \u00abLivatino\u00bb su Rai con Michele Placido']
      ],
      sources: [
        ['RadioAmica (Venezia)', 'https://www.radioamica.it/pochi-attimi-trionfa-a-venezia-la-camporealese-macaluso-e-la-partinicese-quatrosi-portano-la-sicilia-sul-podio-del-cinema/'],
        ['IMDb', 'https://m.imdb.com/title/tt39376885'],
        ['CinemaItaliano.info (scheda film)', 'https://www.cinemaitaliano.info/pochiattimi'],
        ['CinemaItaliano.info (On Demand)', 'https://www.cinemaitaliano.info/news/95072/pochi-attimi-dopo-la-sala-presto-on-demand.html'],
        ['MessinaToday (tour)', 'https://www.messinatoday.it/attualita/pochi-attimi-faraci-cinema-apollo.html'],
        ['EventiPress', 'https://www.eventipress.com/2026/10/14/pochi-attimi-il-nuovo-film-di-angelo-faraci-al-cine-apollo-a-messina-la-prima-nazionale/']
      ]
    }
  };

  var data = pages[path];
  if(!data) return;

  function buildSection(){
    var factsHtml = '';
    for(var i = 0; i < data.facts.length; i++){
      var label = data.facts[i][0];
      var value = data.facts[i][1];
      factsHtml += '<div style="display:flex;gap:12px;padding:8px 0;border-bottom:1px solid rgba(201,169,106,0.15)"><strong style="min-width:140px;color:#c9a96a;font-size:13px;text-transform:uppercase;letter-spacing:0.05em">' + label + '</strong><span style="color:#f5efe4;font-size:15px;line-height:1.6">' + value + '</span></div>';
    }
    var sourcesHtml = '';
    for(var j = 0; j < data.sources.length; j++){
      var name = data.sources[j][0];
      var url = data.sources[j][1];
      sourcesHtml += '<li style="margin-bottom:6px"><a href="' + url + '" target="_blank" rel="noopener noreferrer" style="color:#c9a96a;text-decoration:underline;font-size:14px">' + name + '</a></li>';
    }
    return '<div id="mam-verified-facts" style="background:linear-gradient(135deg,#1a0e0a 0%,#2d1510 100%);border:1px solid rgba(201,169,106,0.3);border-radius:12px;padding:24px;margin:24px 0;font-family:Inter,sans-serif">' +
      '<h2 style="color:#f5efe4;font-family:Italiana,serif;font-size:28px;margin:0 0 8px">' + data.title + '</h2>' +
      '<p style="color:rgba(245,239,228,0.7);font-style:italic;font-size:16px;margin:0 0 20px">' + data.subtitle + '</p>' +
      '<div style="background:rgba(0,0,0,0.3);border-radius:8px;padding:16px 20px;margin-bottom:20px">' + factsHtml + '</div>' +
      '<div style="margin-top:20px"><p style="color:#c9a96a;font-size:12px;text-transform:uppercase;letter-spacing:0.1em;margin:0 0 10px">Fonti verificate</p><ul style="list-style:none;padding:0;margin:0">' + sourcesHtml + '</ul></div>' +
      '<p style="color:rgba(245,239,228,0.4);font-size:11px;margin-top:16px;border-top:1px solid rgba(201,169,106,0.1);padding-top:12px">Informazioni verificate da fonti giornalistiche. Aggiornato il 9 dicembre 2026.</p>' +
      '</div>';
  }

  function inject(){
    if(document.getElementById('mam-verified-facts')) return;
    var div = document.createElement('div');
    div.innerHTML = buildSection();
    var target = document.querySelector('main') || document.querySelector('article') || document.querySelector('[role="main"]') || document.querySelector('.cinematic-container');
    if(target){
      target.insertBefore(div.firstChild, target.firstChild);
    } else {
      document.body.insertBefore(div.firstChild, document.body.firstChild);
    }
  }

  // Re-inietta se React rimuove il contenuto
  if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', inject);
  } else {
    inject();
  }
  setTimeout(inject, 500);
  setTimeout(inject, 1500);
  setTimeout(inject, 3000);
  setTimeout(inject, 5000);
  window.addEventListener('load', inject);

  // MutationObserver: re-inietta se React rimuove il div
  if(window.MutationObserver){
    var obs = new MutationObserver(function(){
      if(!document.getElementById('mam-verified-facts')){
        inject();
      }
    });
    if(document.body){
      obs.observe(document.body, {childList:true, subtree:true});
    } else {
      document.addEventListener('DOMContentLoaded', function(){
        obs.observe(document.body, {childList:true, subtree:true});
      });
    }
  }
})();
