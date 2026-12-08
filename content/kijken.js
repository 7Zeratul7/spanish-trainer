/* 📺 Kijken en luisteren: echt materiaal in de doeltaal om te leren verstaan (geen lesvideo's), per CEFR-niveau.
   Per doeltaal een lijst in S.KIJKEN[taal]. Velden:
   - id: vast en uniek binnen de taal (voortgang «bekeken» staat onder taal + id; nooit hernoemen)
   - lv: niveaus waarvoor het past, bv. ['A2', 'B1']
   - type: 'yt' (YouTube-kanaal), 'serie', 'film', 'podcast'
   - name, url (gecontroleerd; geen verzonnen links), land: landcode voor de vlag (icons/vlaggen/<land>.png) of 'latam'
   - nl: korte uitleg in het Nederlands; es: idem in het Spaans (voor cursussen met Spaanse uitleg: en-es, nl-es)
   - waar (optioneel): op welke dienst, bv. 'Netflix'; kids: true bij kinderprogramma's.
   Links naar series en films gaan naar Netflix, JustWatch of Filmvandaag (waar je het in Nederland kunt zien); het aanbod wisselt. */
(function (S) {
  'use strict';
  S.KIJKEN = {
    /* ---------- Latijns-Amerikaans Spaans (cursus Nederlands → Spaans) ---------- */
    es: [
      { id: 'dreaming', lv: ['A1', 'A2', 'B1'], type: 'yt', land: 'latam', name: 'Dreaming Spanish', url: 'https://www.youtube.com/@DreamingSpanish',
        nl: 'Gemaakt om te leren verstaan: rustig Spaans met tekeningen en gebaren, ingedeeld van «Superbeginner» tot «Advanced». Er zijn gidsen uit Mexico, Colombia, Argentinië en meer (en Spanje): kies video’s met een Latijns-Amerikaanse gids.' },
      { id: 'plaza-sesamo', lv: ['A1', 'A2'], type: 'yt', land: 'latam', kids: true, name: 'Plaza Sésamo', url: 'https://www.youtube.com/@plazasesamo',
        nl: 'De Latijns-Amerikaanse Sesamstraat met Elmo, Abby en Lola. Kort, vrolijk en heel duidelijk uitgesproken: ideaal om je eerste woorden te herkennen.' },
      { id: 'coco', lv: ['A1', 'A2'], type: 'film', land: 'mx', waar: 'Disney+', name: 'Coco', url: 'https://www.justwatch.com/nl/movie/coco',
        nl: 'Pixarfilm over Día de Muertos in Mexico. Kijk hem eerst in het Nederlands, daarna met audio «Español (Latinoamérica)» en Spaanse ondertitels: je kent het verhaal al, dus je hoort veel meer.' },
      { id: 'andrea', lv: ['A2', 'B1'], type: 'podcast', land: 'mx', name: 'Andrea La Mexicana', url: 'https://podcasts.apple.com/podcast/id1775326379',
        nl: 'Wekelijkse podcast van een Mexicaanse docente: verhalen, cultuur en het dagelijks leven, helemaal in begrijpelijk Spaans.' },
      { id: 'easy-spanish', lv: ['A2', 'B1', 'B2'], type: 'yt', land: 'mx', name: 'Easy Spanish', url: 'https://www.youtube.com/@EasySpanish',
        nl: 'Straatinterviews in Mexico-Stad (en Barcelona) met Spaanse én Engelse ondertitels. Je hoort hoe gewone mensen echt praten. Let op: video’s uit Barcelona zijn Spaans uit Spanje (vosotros).' },
      { id: 'spanish-around', lv: ['A2', 'B1'], type: 'yt', land: 'mx', name: 'Spanish Around', url: 'https://www.youtube.com/channel/UClSd_O2_IqGmmo_lbtJ1uJw',
        nl: 'Van de makers van het eerste Easy Spanish: straatgesprekken en uitstapjes met verschillende accenten, met ondertitels.' },
      { id: 'encanto', lv: ['A2', 'B1'], type: 'film', land: 'co', waar: 'Disney+', name: 'Encanto', url: 'https://www.justwatch.com/nl/movie/encanto',
        nl: 'Disneyfilm over een familie in Colombia. Zet de audio op «Español (Latinoamérica)»; de liedjes kun je daarna los opzoeken en meezingen.' },
      { id: 'espanolistos', lv: ['A2', 'B1'], type: 'podcast', land: 'co', name: 'Españolistos', url: 'https://podcasts.apple.com/podcast/id1166015603',
        nl: 'Podcast met gesprekken over gewone onderwerpen, rustig en duidelijk, met Colombiaanse sprekers. Op de website staan transcripties.' },
      { id: 'duolingo-pod', lv: ['A2', 'B1'], type: 'podcast', land: 'latam', name: 'Duolingo Spanish Podcast', url: 'https://podcasts.apple.com/podcast/id1317493077',
        nl: 'Ware verhalen van mensen uit Latijns-Amerika (en Spanje), verteld in eenvoudig Spaans. Tussendoor legt een verteller kort iets uit in het Engels.' },
      { id: 'spanish-and-go', lv: ['B1'], type: 'podcast', land: 'mx', name: 'Spanish and Go (podcast)', url: 'https://spanishandgo.com/podcast',
        nl: 'Een Mexicaanse en een Amerikaan praten in het Spaans over reizen, cultuur en het leven in Mexico. De podcast is helemaal Spaans, op tussenniveau.' },
      { id: 'curiosamente', lv: ['B1', 'B2'], type: 'yt', land: 'mx', name: 'CuriosaMente', url: 'https://www.youtube.com/@curiosamente',
        nl: 'Korte, getekende uitlegvideo’s uit Mexico over wetenschap, geschiedenis en «¿por qué…?»-vragen. De plaatjes helpen je volgen.' },
      { id: 'kurzgesagt', lv: ['B1', 'B2'], type: 'yt', land: 'latam', name: 'En Pocas Palabras – Kurzgesagt', url: 'https://www.youtube.com/@kurzgesagt_es',
        nl: 'De bekende animaties over ruimte, biologie en de mens, ingesproken in neutraal Latijns-Amerikaans Spaans. Ken je ze al in het Engels of Nederlands? Dan is dit makkelijker.' },
      { id: 'cafe-aroma', lv: ['B1', 'B2'], type: 'serie', land: 'co', waar: 'Netflix', name: 'Café con aroma de mujer', url: 'https://www.netflix.com/title/81396406',
        nl: 'Colombiaanse telenovela (2021) op een koffieplantage. Telenovela’s herhalen veel en praten duidelijk: goed om lang mee door te kijken.' },
      { id: 'luisito', lv: ['B1', 'B2'], type: 'yt', land: 'mx', name: 'Luisito Comunica', url: 'https://www.youtube.com/@luisitocomunica',
        nl: 'Reisvlogs van een van de bekendste Mexicaanse youtubers. Snel en informeel, maar je ziet alles wat hij zegt. Zet Spaanse ondertitels aan.' },
      { id: 'garnacha', lv: ['B2'], type: 'yt', land: 'mx', name: 'La Ruta de la Garnacha', url: 'https://www.youtube.com/user/vpedoardo',
        nl: 'Straatvoedsel in Mexico: tacos, tortas en kraampjes. Veel eten-woorden en Mexicaans straat-Spaans.' },
      { id: 'cuervos', lv: ['B2', 'C1'], type: 'serie', land: 'mx', waar: 'Netflix', name: 'Club de Cuervos', url: 'https://www.netflix.com/title/80030346',
        nl: 'Komische serie over een rijke familie die een voetbalclub erft. Veel Mexicaanse spreektaal; kijk met Spaanse ondertitels.' },
      { id: 'casa-flores', lv: ['B2', 'C1'], type: 'serie', land: 'mx', waar: 'Netflix', name: 'La casa de las flores', url: 'https://www.netflix.com/title/80160935',
        nl: 'Zwarte komedie over een rijke familie in Mexico-Stad met een bloemenwinkel. Snel, grappig en vol uitdrukkingen.' },
      { id: 'dw', lv: ['B2', 'C1'], type: 'yt', land: 'latam', name: 'DW Español', url: 'https://www.youtube.com/channel/UCT4Jg8h03dD0iN3Pb5L0PMA',
        nl: 'Nieuws en reportages van de Duitse omroep in het Spaans voor Latijns-Amerika. Duidelijk, neutraal Spaans en korte video’s.' },
      { id: 'bbc-mundo', lv: ['B2', 'C1'], type: 'yt', land: 'latam', name: 'BBC News Mundo', url: 'https://www.youtube.com/@BBCMundo',
        nl: 'Uitlegvideo’s, documentaires en interviews over Latijns-Amerika en de wereld, met sprekers uit veel landen.' },
      { id: 'radio-ambulante', lv: ['B2', 'C1'], type: 'podcast', land: 'latam', name: 'Radio Ambulante', url: 'https://radioambulante.org/en',
        nl: 'Bekroonde verhalenpodcast (NPR) uit heel Latijns-Amerika. Op de website staan transcripties bij elke aflevering: lees mee als het te snel gaat.' },
      { id: 'enchufe', lv: ['C1'], type: 'yt', land: 'ec', name: 'Enchufe.tv', url: 'https://www.youtube.com/user/enchufetv',
        nl: 'Korte comedysketches uit Ecuador. Grappen vragen dat je snel en precies verstaat: een goede C1-test.' },
      { id: 'roma', lv: ['C1', 'C2'], type: 'film', land: 'mx', waar: 'Netflix', name: 'Roma', url: 'https://www.justwatch.com/nl/movie/roma',
        nl: 'Oscarwinnende film van Alfonso Cuarón over een huishoudster in Mexico-Stad in de jaren 70. Natuurlijke gesprekken, ook in het Mixteeks.' },
      { id: 'secreto', lv: ['C1', 'C2'], type: 'film', land: 'ar', name: 'El secreto de sus ojos', url: 'https://www.filmvandaag.nl/film/7733-el-secreto-de-sus-ojos',
        nl: 'Argentijnse thriller (Oscar 2010). Je hoort voseo («vos tenés») en het Argentijnse accent met de «sj»-klank voor ll en y.' },
      { id: 'el-hilo', lv: ['C1', 'C2'], type: 'podcast', land: 'latam', name: 'El hilo', url: 'https://podcasts.apple.com/podcast/id1504713161',
        nl: 'Wekelijkse nieuwspodcast van Radio Ambulante Estudios: één onderwerp uit Latijns-Amerika, met journalisten uit de regio.' },
      { id: 'el-pulso', lv: ['C2'], type: 'yt', land: 'mx', name: 'El Pulso de la República', url: 'https://www.youtube.com/@elpulso',
        nl: 'Satirisch nieuws uit Mexico van Chumel Torres. Snel, vol woordgrapjes, slang en politiek: als je dit snapt, ben je er bijna.' }
    ],

    /* ---------- Engels (en-nl, en-es) ---------- */
    en: [
      { id: 'sesame', lv: ['A1', 'A2'], type: 'yt', land: 'us', kids: true, name: 'Sesame Street', url: 'https://www.youtube.com/sesamestreet',
        nl: 'Het Amerikaanse origineel van Sesamstraat, met volledige afleveringen. Duidelijk Amerikaans Engels.',
        es: 'El Plaza Sésamo original de Estados Unidos, con episodios completos. Inglés americano muy claro.' },
      { id: 'easy-english', lv: ['A2', 'B1', 'B2'], type: 'yt', land: 'us', name: 'Easy English', url: 'https://www.easyenglish.video/',
        nl: 'Straatinterviews met ondertitels: je hoort hoe gewone mensen praten.',
        es: 'Entrevistas en la calle con subtítulos: escuchas cómo habla la gente de verdad.' }
    ],
    /* ---------- Nederlands (nl-es: Nederlands voor Spaanstaligen) ---------- */
    nl: [
      { id: 'easy-dutch', lv: ['A2', 'B1', 'B2'], type: 'yt', land: 'nl', name: 'Easy Dutch', url: 'https://www.easy-languages.org/easy-dutch',
        nl: 'Straatinterviews in Nederland en Vlaanderen, met ondertitels.',
        es: 'Entrevistas en la calle en los Países Bajos y Flandes, con subtítulos en neerlandés e inglés.' }
    ],
    /* ---------- Frans, Duits, Turks (cursussen voor Nederlandstaligen) ---------- */
    fr: [
      { id: 'easy-french', lv: ['A2', 'B1', 'B2'], type: 'yt', land: 'fr', name: 'Easy French', url: 'https://www.easy-languages.org/easy-french',
        nl: 'Straatinterviews in Frankrijk met Franse en Engelse ondertitels.' }
    ],
    de: [
      { id: 'easy-german', lv: ['A2', 'B1', 'B2'], type: 'yt', land: 'de', name: 'Easy German', url: 'https://www.youtube.com/@easygerman',
        nl: 'Straatinterviews en gesprekken in Duitsland met Duitse en Engelse ondertitels; ook een podcast.' }
    ],
    tr: [
      { id: 'easy-turkish', lv: ['A2', 'B1', 'B2'], type: 'yt', land: 'tr', name: 'Easy Turkish', url: 'https://www.easy-languages.org/easy-turkish',
        nl: 'Straatinterviews in Turkije met Turkse en Engelse ondertitels.' },
      { id: 'easy-turkish-pod', lv: ['B1', 'B2'], type: 'podcast', land: 'tr', name: 'Easy Turkish (podcast)', url: 'https://podcasts.apple.com/podcast/id1633455697',
        nl: 'Gesprekken over het dagelijks leven in Turkije, helemaal in het Turks.' }
    ]
  };
})(window.SPT);
