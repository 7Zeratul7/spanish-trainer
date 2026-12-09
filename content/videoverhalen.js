/* 🎬 Videoverhalen: eigen getekende verhalen met de vaste personages (js/cast.js) en echte stemmen, ZONDER ondertitels,
   met vragen achteraf. Mark (2026-12-09): «optionele oefeningen met vragen over de video's, zo moet ik misschien delen
   goed luisteren om de vraag te kunnen beantwoorden». Bij YouTube-video's kan dat niet betrouwbaar (de tekst is vanuit
   de cloud niet op te halen), hier schrijven we de tekst zelf, dus elke vraag klopt.
   Per doeltaal een lijst in S.VERHALEN[taal]. Velden:
   - id: vast en uniek (voortgang: Store.state.kijk['<taal>:vv-<id>']; nooit hernoemen)
   - lv: niveaus, aaneengesloten; t: titel in de doeltaal; nl (en es bij cursussen met Spaanse uitleg): waar het over gaat
   - place: vlag + plaats; bg: achtergrond (js/verhaal.js BG); cast: personages op het toneel (id's uit js/cast.js)
   - nv: stem van de verteller (moet anders zijn dan de stemmen van de personages)
   - lines: [wie, tekst]; wie = een cast-id of 'nar' (verteller). Opnames: naamruimte 'vv' (tools/tts-texts.js)
   - q: vragen in de uitleg-taal; o[0] is het goede antwoord (de app husselt); at: [eerste, laatste] regel waar het antwoord zit
     (de knop «Luister dit stukje nog eens» speelt precies die regels). Antwoorden alleen uit wat er gezegd wordt. */
(function (S) {
  'use strict';
  S.VERHALEN = {
    es: [
      { id: 'mercado', lv: ['A1'], t: 'En el mercado', place: '🇲🇽 Ciudad de México', bg: 'mercado', cast: ['ana', 'tio-beto'], nv: 'es-US-AlonsoNeural',
        nl: 'Ana doet boodschappen op de markt bij Tío Beto. Let op de getallen en de prijzen.',
        lines: [
          ['nar', 'Es sábado por la mañana. Ana va al mercado de Coyoacán.'],
          ['tio-beto', '¡Buenos días, güerita! ¿Qué le damos?'],
          ['ana', 'Buenos días, don Beto. ¿Tiene mangos?'],
          ['tio-beto', 'Sí, claro. Están muy dulces hoy. ¿Cuántos quiere?'],
          ['ana', 'Cuatro mangos, por favor. Y un kilo de tomates.'],
          ['tio-beto', 'Muy bien. ¿Algo más? Tengo aguacates muy buenos.'],
          ['ana', 'Sí, dos aguacates. Son para el guacamole de esta noche.'],
          ['tio-beto', '¿Va a tener una fiesta?'],
          ['ana', 'Sí, es el cumpleaños de mi hermano. Cumple veinte años.'],
          ['tio-beto', '¡Felicidades! Entonces le regalo un limón para el guacamole.'],
          ['ana', '¡Muchas gracias! ¿Cuánto es todo?'],
          ['tio-beto', 'Son ochenta y cinco pesos.'],
          ['ana', 'Aquí tiene cien.'],
          ['tio-beto', 'Y quince de cambio. ¡Que le vaya bien!'],
          ['nar', 'Ana está contenta. Pero en la casa ve que no compró cebolla.'],
          ['ana', '¡Ay, no! ¡La cebolla!']
        ],
        q: [
          { q: 'Hoeveel mango’s koopt Ana?', o: ['Vier', 'Twee', 'Tien'], at: [3, 4] },
          { q: 'Waarvoor zijn de avocado’s?', o: ['Voor guacamole vanavond', 'Voor een smoothie', 'Voor haar oma'], at: [5, 6] },
          { q: 'Hoe oud wordt de broer van Ana?', o: ['Twintig', 'Twaalf', 'Dertig'], at: [7, 8] },
          { q: 'Wat krijgt Ana gratis?', o: ['Een limoen', 'Een tomaat', 'Een mango'], at: [9, 9] },
          { q: 'Hoeveel wisselgeld krijgt Ana?', o: ['15 pesos', '50 pesos', '5 pesos'], at: [11, 13] },
          { q: 'Wat is Ana vergeten?', o: ['Een ui', 'Tomaten', 'Avocado’s'], at: [14, 15] }
        ] },

      { id: 'familia', lv: ['A1'], t: 'Las fotos de Daniel', place: '🇲🇽 Guadalajara', bg: 'casa', cast: ['sofia', 'daniel'], nv: 'es-MX-JorgeNeural',
        nl: 'Sofía bekijkt foto’s bij Daniel thuis en hoort alles over zijn familie.',
        lines: [
          ['nar', 'Sofía visita a su amigo Daniel en Guadalajara. Daniel tiene muchas fotos.'],
          ['sofia', 'Daniel, ¿quién es esta señora?'],
          ['daniel', 'Es mi abuela Carmen. Tiene ochenta años y vive en un pueblo cerca de aquí.'],
          ['sofia', '¡Qué bonita! ¿Y este niño con el perro?'],
          ['daniel', 'Es mi hermano Toño. Tiene once años. El perro se llama Chocolate.'],
          ['sofia', '¿Chocolate? ¡Pero el perro es blanco!'],
          ['daniel', 'Sí, ya sé. Mi hermano eligió el nombre. Le gusta mucho el chocolate.'],
          ['sofia', '¿Y tus papás?'],
          ['daniel', 'Mi mamá es maestra en una escuela. Mi papá trabaja en un restaurante. Es cocinero.'],
          ['sofia', '¿Por eso cocinas tan bien?'],
          ['daniel', 'Sí. Los domingos cocino con mi papá. Hacemos tortas ahogadas.'],
          ['sofia', '¡Me encantan las tortas ahogadas!'],
          ['daniel', 'Entonces ven el domingo a comer con nosotros.'],
          ['sofia', '¡Sí! ¿A qué hora?'],
          ['daniel', 'A las dos de la tarde.']
        ],
        q: [
          { q: 'Hoe oud is de oma van Daniel?', o: ['Tachtig', 'Achttien', 'Zestig'], at: [2, 2] },
          { q: 'Hoe heet de hond?', o: ['Chocolate', 'Toño', 'Carmen'], at: [4, 4] },
          { q: 'Welke kleur heeft de hond?', o: ['Wit', 'Bruin', 'Zwart'], at: [5, 5] },
          { q: 'Wat doet de vader van Daniel?', o: ['Hij is kok', 'Hij is leraar', 'Hij is arts'], at: [8, 8] },
          { q: 'Hoe laat gaat Sofía zondag eten bij Daniel?', o: ['Om twee uur ’s middags', 'Om acht uur ’s avonds', 'Om twaalf uur'], at: [13, 14] }
        ] },

      { id: 'llaves', lv: ['A2'], t: '¿Dónde están mis llaves?', place: '🇵🇪 Lima', bg: 'casa', cast: ['lucia', 'andres'], nv: 'es-MX-JorgeNeural',
        nl: 'Lucía is haar sleutels weer kwijt. Samen met Andrés zoekt ze uit wat ze gisteravond deed.',
        lines: [
          ['nar', 'Es lunes por la mañana en Lima. Lucía tiene prisa, pero no encuentra sus llaves.'],
          ['lucia', 'Andrés, ¿viste mis llaves? ¡No las encuentro en ningún lado!'],
          ['andres', 'Otra vez… ¿Dónde las usaste la última vez?'],
          ['lucia', 'Anoche, cuando volví de la fiesta. Abrí la puerta y… no me acuerdo.'],
          ['andres', 'Ya. ¿A qué hora llegaste?'],
          ['lucia', 'Como a la una de la mañana. Tomé un taxi porque llovía un poco.'],
          ['andres', '¿Llovía? En Lima casi nunca llueve. Fue la garúa.'],
          ['lucia', 'Bueno, la garúa. Llegué, dejé mi casaca en la silla y me fui a dormir.'],
          ['andres', 'Entonces busca en la casaca.'],
          ['lucia', 'Ya busqué. Solo encontré un chicle y la entrada del concierto.'],
          ['andres', '¿Y en la cocina? Siempre tomas un vaso de agua antes de dormir.'],
          ['lucia', '¡Es verdad! ¡Aquí están! Al lado de la refrigeradora.'],
          ['andres', 'Lucía, te voy a regalar un llavero con alarma.'],
          ['lucia', 'Buena idea. Pero ahora vámonos, ¡ya son las ocho y cuarto!'],
          ['andres', 'Tranquila. El trabajo empieza a las nueve.']
        ],
        q: [
          { q: 'Wanneer had Lucía haar sleutels voor het laatst?', o: ['Gisteravond, toen ze thuiskwam van een feest', 'Vanochtend bij het ontbijt', 'Op haar werk'], at: [3, 3] },
          { q: 'Hoe ging Lucía naar huis?', o: ['Met een taxi', 'Met de bus', 'Lopend'], at: [5, 5] },
          { q: 'Wat vond Lucía in haar jas?', o: ['Een kauwgom en een concertkaartje', 'Haar sleutels', 'Geld en haar telefoon'], at: [9, 9] },
          { q: 'Waar lagen de sleutels?', o: ['In de keuken, naast de koelkast', 'In haar jas', 'Bij de voordeur'], at: [10, 11] },
          { q: 'Hoe laat begint hun werk?', o: ['Om negen uur', 'Om kwart over acht', 'Om acht uur'], at: [13, 14] }
        ] },

      { id: 'museo', lv: ['A2'], t: 'Un día en Bogotá', place: '🇨🇴 Bogotá', bg: 'calle', cast: ['sofia', 'mateo', 'vendedora'], nv: 'es-MX-JorgeNeural',
        nl: 'Sofía is op bezoek in Bogotá en vraagt de weg naar het Goudmuseum. Het loopt anders dan gepland.',
        lines: [
          ['nar', 'Sofía es de la Ciudad de México. Hoy está de visita en Bogotá con su amigo Mateo.'],
          ['sofia', 'Mateo, ¿tú sabes dónde queda el Museo del Oro?'],
          ['mateo', 'Más o menos… Mejor le preguntamos a alguien.'],
          ['sofia', 'Disculpe, señora, ¿el Museo del Oro está cerca?'],
          ['vendedora', 'Sí, sumercé, está muy cerquita. Siga derecho tres cuadras.'],
          ['vendedora', 'Después voltee a la derecha. El museo está al frente de un parque.'],
          ['sofia', '¿Tres cuadras derecho y luego a la derecha?'],
          ['vendedora', 'Exacto. Pero hoy está cerrado, ¿no? Hay un evento privado.'],
          ['mateo', '¡Uy, es verdad! Lo dijeron en las noticias. Qué pena.'],
          ['sofia', 'Bueno… ¿y qué podemos hacer hoy?'],
          ['vendedora', 'Pueden subir a Monserrate. Hay una vista muy linda de toda la ciudad.'],
          ['mateo', 'Buena idea. Pero lleva una chaqueta, que allá arriba hace frío.'],
          ['sofia', 'Uy, sí. Aquí en Bogotá siempre tengo frío.'],
          ['vendedora', 'Si quiere, aquí le vendo una ruana. ¡Bien bonita y calientita!'],
          ['sofia', 'Jaja, ¡bueno, me la llevo!']
        ],
        q: [
          { q: 'Waar wil Sofía naartoe?', o: ['Naar het Goudmuseum', 'Naar het station', 'Naar een park'], at: [1, 1] },
          { q: 'Hoe loop je naar het museum?', o: ['Drie straten rechtdoor en dan rechtsaf', 'Twee straten rechtdoor en dan linksaf', 'Meteen linksaf bij het park'], at: [4, 6] },
          { q: 'Waarom kunnen ze vandaag niet naar het museum?', o: ['Het is dicht door een besloten evenement', 'Het is te duur', 'Het regent te hard'], at: [7, 8] },
          { q: 'Waarom moet Sofía een jas meenemen?', o: ['Boven op Monserrate is het koud', 'Het gaat regenen', 'In het museum is het koud'], at: [10, 11] },
          { q: 'Wat koopt Sofía uiteindelijk?', o: ['Een ruana (een soort poncho)', 'Een jas', 'Een kaartje voor Monserrate'], at: [13, 14] }
        ] },

      { id: 'uyuni', lv: ['B1'], t: 'Amanecer en el salar', place: '🇧🇴 Uyuni', bg: 'salar', cast: ['camila', 'wara'], nv: 'es-MX-JorgeNeural',
        nl: 'Camila uit Chili wil de zoutvlakte van Uyuni zien bij zonsopgang. Gids Wara legt uit wat ze moet weten.',
        lines: [
          ['nar', 'Camila viajó desde Santiago hasta Uyuni, en Bolivia. Mañana quiere ver el salar al amanecer.'],
          ['camila', 'Wara, ¿a qué hora tenemos que salir mañana?'],
          ['wara', 'A las cuatro y media. Es importante que lleguemos antes de que salga el sol.'],
          ['camila', '¿A las cuatro y media? Uf… Estoy acostumbrada a madrugar, pero no tanto.'],
          ['wara', 'Vale la pena, te lo prometo. Cuando hay un poco de agua, el salar parece un espejo gigante.'],
          ['camila', '¿Y hay agua ahora?'],
          ['wara', 'Sí, porque llovió la semana pasada. En la temporada seca todo está blanco y duro.'],
          ['camila', '¿Qué tengo que llevar?'],
          ['wara', 'Ropa abrigadora. Antes del amanecer hace mucho frío, a veces cinco grados bajo cero.'],
          ['wara', 'Y lentes de sol. Cuando sale el sol, la luz es muy fuerte por la sal.'],
          ['camila', '¿Y botas? No quiero que se me mojen los pies.'],
          ['wara', 'No te preocupes, nosotros te prestamos botas de goma.'],
          ['camila', 'Perfecto. ¿Y a qué hora volvemos?'],
          ['wara', 'Como a las diez. Después desayunamos en un hotel hecho de sal.'],
          ['camila', '¿Un hotel de sal? ¿En serio?'],
          ['wara', 'En serio. Hasta las camas y las mesas son de bloques de sal.']
        ],
        q: [
          { q: 'Hoe laat vertrekken ze morgen?', o: ['Om half vijf', 'Om vier uur', 'Om vijf uur'], at: [1, 2] },
          { q: 'Waarom staat er nu water op de zoutvlakte?', o: ['Het heeft vorige week geregend', 'Het is het droge seizoen', 'Er komt smeltwater uit de bergen'], at: [5, 6] },
          { q: 'Hoe koud kan het zijn vóór zonsopgang?', o: ['Vijf graden onder nul', 'Vijf graden boven nul', 'Vijftien graden onder nul'], at: [8, 8] },
          { q: 'Waarom heeft Camila een zonnebril nodig?', o: ['Het licht is heel fel door het zout', 'Het waait hard', 'Voor de foto’s'], at: [9, 9] },
          { q: 'Wat lenen ze Camila?', o: ['Rubberlaarzen', 'Een warme jas', 'Een zonnebril'], at: [10, 11] },
          { q: 'Wat is er bijzonder aan het hotel?', o: ['Het is van zout gemaakt', 'Het staat midden in het water', 'Er zijn geen bedden'], at: [13, 15] }
        ] },

      { id: 'entrevista', lv: ['B1'], t: 'La entrevista de Daniel', place: '🇲🇽 Puerto Vallarta', bg: 'oficina', cast: ['daniel', 'entrevistadora'], nv: 'es-MX-JorgeNeural',
        nl: 'Daniel solliciteert als kok bij een hotel aan zee. Een gesprek met «usted» en de condicional.',
        lines: [
          ['nar', 'Daniel quiere trabajar como cocinero en un hotel de Puerto Vallarta. Hoy tiene una entrevista.'],
          ['entrevistadora', 'Buenos días, Daniel. Siéntese, por favor. Cuénteme un poco de usted.'],
          ['daniel', 'Buenos días. Soy de Guadalajara. Estudié gastronomía y llevo tres años trabajando en una cocina.'],
          ['entrevistadora', '¿Y dónde trabaja ahora?'],
          ['daniel', 'En una fonda familiar en el centro. Hacemos comida tradicional: birria, pozole, tortas ahogadas.'],
          ['entrevistadora', '¿Por qué quiere cambiar de trabajo?'],
          ['daniel', 'Me gustaría aprender cocina internacional. Y también quiero vivir cerca del mar.'],
          ['entrevistadora', 'Aquí trabajamos mucho con turistas. ¿Habla inglés?'],
          ['daniel', 'Un poco. Lo entiendo bien, pero me da pena hablarlo. Estoy tomando clases los sábados.'],
          ['entrevistadora', 'Muy bien. ¿Qué haría si un cliente se queja de un platillo?'],
          ['daniel', 'Primero lo escucharía con calma. Después le prepararía otro platillo, lo más rápido posible.'],
          ['entrevistadora', 'Buena respuesta. El horario es de las tres de la tarde a las once de la noche. ¿Le funciona?'],
          ['daniel', 'Sí, perfecto. Por las mañanas podría seguir con mis clases de inglés.'],
          ['entrevistadora', 'Excelente. Le vamos a llamar el viernes con una respuesta.'],
          ['daniel', 'Muchas gracias por su tiempo. Que tenga un buen día.']
        ],
        q: [
          { q: 'Hoe lang werkt Daniel al in een keuken?', o: ['Drie jaar', 'Dertien jaar', 'Eén jaar'], at: [2, 2] },
          { q: 'Waarom wil Daniel een andere baan?', o: ['Hij wil internationaal leren koken en bij de zee wonen', 'Hij wil meer verdienen en minder werken', 'Hij heeft ruzie met zijn baas'], at: [5, 6] },
          { q: 'Hoe gaat het met Daniels Engels?', o: ['Hij begrijpt het goed, maar durft het nog niet goed te spreken', 'Hij spreekt het vloeiend', 'Hij begrijpt er bijna niets van'], at: [7, 8] },
          { q: 'Wat zou Daniel doen als een klant klaagt?', o: ['Rustig luisteren en snel een nieuw gerecht maken', 'Het geld teruggeven', 'De manager erbij halen'], at: [9, 10] },
          { q: 'Wanneer hoort Daniel of hij de baan krijgt?', o: ['Vrijdag', 'Zaterdag', 'Morgen'], at: [13, 13] }
        ] },

      { id: 'cafe', lv: ['B2'], t: 'La cosecha de doña Flor', place: '🇨🇷 Valle de Orosi', bg: 'finca', cast: ['carlos', 'dona-flor'], nv: 'es-MX-JorgeNeural',
        nl: 'Carlos uit Guatemala bezoekt de koffiefinca van doña Flor in Costa Rica. Ze praten over het weer, de oogst en de toekomst.',
        lines: [
          ['nar', 'Carlos, que creció en una finca de café en Guatemala, visita a doña Flor en el Valle de Orosi, en Costa Rica.'],
          ['dona-flor', 'Pase adelante, don Carlos. ¿Ya probó el café de esta cosecha?'],
          ['carlos', 'Todavía no, doña Flor, pero huele riquísimo. ¿Cómo les fue este año?'],
          ['dona-flor', 'Ay, regular. Las lluvias llegaron tarde y luego cayeron todas de un solo golpe. Se nos perdió casi una cuarta parte de la cosecha.'],
          ['carlos', 'En mi tierra pasó algo parecido. Mi papá dice que el clima ya no es como antes.'],
          ['dona-flor', 'Tiene razón. Antes uno sabía exactamente cuándo florecía el cafeto. Ahora es una lotería.'],
          ['carlos', '¿Y han pensado en sembrar más arriba? Dicen que en la altura el café aguanta mejor el calor.'],
          ['dona-flor', 'Lo pensamos, pero la tierra allá arriba cuesta un ojo de la cara. Y mis hijos viven en San José; ya no quieren trabajar en la finca.'],
          ['carlos', 'Eso es lo que más me preocupa. Si los jóvenes se van, ¿quién va a cuidar las fincas?'],
          ['dona-flor', 'Por eso empecé a recibir turistas. Les enseño todo el proceso, desde la flor hasta la taza.'],
          ['carlos', '¿Y les va bien con el turismo?'],
          ['dona-flor', 'Mejor de lo que esperaba. Con lo que pagan los turistas cubrimos lo que perdimos con la lluvia.'],
          ['carlos', 'Qué buena idea. A lo mejor le cuento a mi papá. Aunque él es bastante terco.'],
          ['dona-flor', 'Todos los cafetaleros somos tercos, don Carlos. Si no, no aguantaríamos este trabajo.']
        ],
        q: [
          { q: 'Hoeveel van de oogst ging verloren?', o: ['Bijna een kwart', 'Bijna de helft', 'Bijna alles'], at: [3, 3] },
          { q: 'Wat ging er mis met het weer?', o: ['De regen kwam laat en viel daarna in één keer', 'Het regende helemaal niet', 'Het werd te koud voor de koffie'], at: [3, 5] },
          { q: 'Waarom gaat doña Flor niet hoger in de bergen telen?', o: ['De grond daar is erg duur en haar kinderen willen niet op de finca werken', 'Daar groeit geen koffie', 'Daar is het te koud'], at: [6, 7] },
          { q: 'Hoe maakt doña Flor het verlies goed?', o: ['Met toeristen die betalen voor een rondleiding', 'Met een lening van de bank', 'Door haar koffie duurder te verkopen'], at: [9, 11] },
          { q: 'Hoe beschrijft Carlos zijn vader?', o: ['Koppig', 'Lui', 'Verlegen'], at: [12, 12] }
        ] }
    ]
  };
})(window.SPT = window.SPT || {});
