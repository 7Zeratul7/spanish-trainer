/* 📺 Video's in het Spaans: losse video's om te kijken en zo te leren verstaan, per CEFR-niveau, afgespeeld in de app.
   Mark (2026-12-08): «de hele sectie alleen naar video's om te kijken in het Spaans», geen links naar kanalen, Netflix
   of vergelijkingssites, en geen lesvideo's. Per doeltaal een lijst in S.KIJKEN[taal]. Velden:
   - id: vast en uniek binnen de taal (voortgang staat onder taal + id; nooit hernoemen)
   - yt: YouTube-video-id (gecontroleerd via een openbare bron met titel en niveau; nooit verzinnen)
   - lv: niveaus waarvoor de video past, aaneengesloten, bv. ['A2', 'B1']
   - t: titel zoals op YouTube; min: lengte in minuten (ongeveer); land: landcode van het onderwerp (vlag) of 'latam'
   - nl: waar de video over gaat, in het Nederlands (kort); es: idem in het Spaans (cursussen met Spaanse uitleg)
   - story: true bij een verhaal (kandidaat voor vragen achteraf zodra de tekst bekend en gecontroleerd is). */
(function (S) {
  'use strict';
  S.KIJKEN = {
    es: [
      // A1: superbeginner, met tekeningen en gebaren
      { id: 'fast-things', yt: 'HUH85APB9PM', lv: ['A1'], min: 10, land: 'latam', t: 'Fast Things - Superbeginner Spanish',
        nl: 'Dreaming Spanish voor echte beginners: snelle dingen, uitgelegd met tekeningen en gebaren. Langzaam en helemaal in het Spaans.' },
      { id: 'vecinos', yt: 'vY7dgXmfqoY', lv: ['A1', 'A2'], min: 9, land: 'latam', story: true, t: 'Spanish story for beginners | My neighbors',
        nl: 'Een kort verhaal over de buren, verteld in eenvoudig Spaans met plaatjes.' },
      { id: 'pablo-1', yt: '0NwfzTYryqk', lv: ['A1', 'A2'], min: 10, land: 'latam', story: true, t: 'Spanish story for beginners | Part 1 | Pablo’s drawing',
        nl: 'Deel 1 van een verhaal over Pablo en zijn tekening, in eenvoudig Spaans.' },
      // A2: verhalen en dagelijks leven
      { id: 'comida-mx', yt: '43b0VChp2Oo', lv: ['A2'], min: 15, land: 'mx', t: 'Our Favorite Mexican Food - Beginner Spanish',
        nl: 'Dreaming Spanish over hun favoriete Mexicaanse eten. Je hoort veel woorden die je kent uit je lessen over eten.' },
      { id: 'llorona', yt: 'tKcmOuITBI4', lv: ['A2', 'B1'], min: 6, land: 'mx', story: true, t: 'Legend of La Llorona - Beginner Spanish',
        nl: 'De Mexicaanse legende van La Llorona, de huilende vrouw, eenvoudig verteld.' },
      { id: 'buena-gente-1', yt: 'LtCorVH5ukU', lv: ['A2', 'B1'], min: 7, land: 'latam', story: true, t: 'Buena Gente S1 E1',
        nl: 'Aflevering 1 van Buena Gente, een korte serie met gewone gesprekken en een verhaal dat doorloopt.' },
      { id: 'buena-gente-2', yt: 'lTDFYd8OhS8', lv: ['A2', 'B1'], min: 7, land: 'latam', story: true, t: 'Buena Gente S1 E2',
        nl: 'Aflevering 2 van Buena Gente. Kijk eerst aflevering 1.' },
      { id: 'buena-gente-3', yt: '4UZ0FYAxn0s', lv: ['A2', 'B1'], min: 4, land: 'latam', story: true, t: 'Buena Gente S1 E3',
        nl: 'Aflevering 3 van Buena Gente.' },
      // B1: echte gesprekken en verschillende accenten
      { id: 'estereotipos-mx', yt: 'l6P_PKyVtIM', lv: ['B1'], min: 13, land: 'mx', t: '8 Weird Stereotypes About Mexicans That Are Actually TRUE!',
        nl: 'In het Spaans: acht vooroordelen over Mexicanen en welke eigenlijk kloppen. Veel Mexicaanse gewoontes.' },
      { id: 'acentos', yt: 'zTGSmhtL34Q', lv: ['B1', 'B2'], min: 22, land: 'latam', t: 'España vs México vs Argentina vs Guatemala: Vocabulario',
        nl: 'Woorden uit Mexico, Argentinië, Guatemala en Spanje naast elkaar. Let op: de woorden uit Spanje gebruik je in Latijns-Amerika niet.' },
      // B2: een onderwerp in het Spaans (geen les)
      { id: 'aztecas-mayas', yt: '9yc4JIMcZQg', lv: ['B2', 'C1'], min: 5, land: 'mx', t: '¿Qué diferencia a los aztecas de los mayas?',
        nl: 'Korte video over het verschil tussen de Azteken en de Maya’s.' },
      { id: 'origen-espanol', yt: 'N1a0RhutJtg', lv: ['B2', 'C1'], min: 5, land: 'latam', t: '¿De dónde surgió el idioma español?',
        nl: 'Waar komt het Spaans vandaan? Een snelle uitleg in het Spaans over de geschiedenis van je nieuwe taal.' },
      // C1–C2: snel, veel informatie
      { id: 'historia-mx', yt: 'LPyYTHrFdyU', lv: ['C1', 'C2'], min: 10, land: 'mx', t: 'La historia de México en 10 minutos',
        nl: 'De hele geschiedenis van Mexico in tien minuten. Snel en vol namen en jaartallen.' },
      { id: 'historia-ar', yt: 'zhLBGsHw9fQ', lv: ['C1', 'C2'], min: 14, land: 'ar', t: 'La historia argentina en 14 minutos',
        nl: 'De geschiedenis van Argentinië in veertien minuten, snel verteld.' }
    ]
  };
})(window.SPT);
