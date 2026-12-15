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
   - names / voices: andere naam en stem per personage (verplicht buiten het Spaans: de cast heeft Spaanse stemmen)
   - q: vragen in de uitleg-taal (qes/oes erbij bij cursussen met Spaanse uitleg); o[0] is het goede antwoord (de app husselt); at: [eerste, laatste] regel waar het antwoord zit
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

      /* ---------- v1.128.0: meer verhalen voor de 🎬 Video van de dag op Hoy (A1–B1, elk niveau nu 5) ---------- */
      { id: 'taqueria', lv: ['A1'], t: 'Tacos al pastor', place: '🇲🇽 Ciudad de México', bg: 'cafe', cast: ['sofia', 'mesero'], nv: 'es-US-AlonsoNeural',
        nl: 'Sofía bestelt in een taquería. Let op wat ze eet, wat ze drinkt en hoeveel het kost.',
        lines: [
          ['nar', 'Son las nueve de la noche. Sofía tiene mucha hambre y entra a una taquería.'],
          ['mesero', '¡Buenas noches! ¿Qué le sirvo, señorita?'],
          ['sofia', 'Buenas noches. Quiero tres tacos al pastor, por favor.'],
          ['mesero', '¿Con todo? Con cebolla, cilantro y piña.'],
          ['sofia', 'Con todo, pero sin cebolla, por favor.'],
          ['mesero', 'Muy bien. ¿Y de tomar?'],
          ['sofia', 'Un agua de horchata, por favor. Grande.'],
          ['mesero', 'Aquí tiene las salsas. La verde pica mucho, ¿eh?'],
          ['sofia', 'No hay problema. Me encanta la salsa picante.'],
          ['nar', 'Sofía prueba la salsa verde. Su cara se pone roja.'],
          ['sofia', '¡Ay, sí pica! ¿Me trae más horchata, por favor?'],
          ['mesero', 'Jaja, claro que sí. ¿Algo más?'],
          ['sofia', 'No, gracias. ¿Cuánto le debo?'],
          ['mesero', 'Son noventa pesos. Los tacos y dos horchatas.'],
          ['sofia', 'Aquí tiene. ¡Están riquísimos!']
        ],
        q: [
          { q: 'Hoe laat is het?', o: ['Negen uur ’s avonds', 'Negen uur ’s ochtends', 'Twaalf uur ’s middags'], at: [0, 0] },
          { q: 'Hoeveel taco’s bestelt Sofía?', o: ['Drie', 'Twee', 'Vier'], at: [2, 2] },
          { q: 'Wat wil Sofía níet op haar taco’s?', o: ['Ui', 'Koriander', 'Ananas'], at: [3, 4] },
          { q: 'Wat drinkt Sofía?', o: ['Horchata', 'Cola', 'Koffie'], at: [5, 6] },
          { q: 'Wat gebeurt er als ze de groene salsa proeft?', o: ['Haar gezicht wordt rood: hij is heel pittig', 'Ze vindt hem niet pittig', 'Ze wil meer salsa'], at: [9, 10] },
          { q: 'Hoeveel betaalt Sofía?', o: ['90 pesos', '19 pesos', '60 pesos'], at: [12, 13] }
        ] },

      { id: 'playa', lv: ['A1'], t: 'Un día de playa', place: '🇨🇴 Cartagena', bg: 'playa', cast: ['juliana', 'mateo'], nv: 'es-MX-JorgeNeural',
        nl: 'Juliana en Mateo gaan naar het strand bij Cartagena. Let op het weer, de tijd en wat ze meenemen.',
        lines: [
          ['nar', 'Es domingo. Juliana y Mateo están en Cartagena, en la costa de Colombia.'],
          ['juliana', 'Mateo, hoy hace mucho sol. ¿Vamos a la playa?'],
          ['mateo', '¡Sí, qué buena idea! ¿A qué playa?'],
          ['juliana', 'A Playa Blanca. Está en una isla. Vamos en lancha.'],
          ['mateo', '¿Cuánto tiempo es en lancha?'],
          ['juliana', 'Más o menos cuarenta y cinco minutos.'],
          ['mateo', 'Bueno. ¿Qué llevamos?'],
          ['juliana', 'Toallas, agua y protector solar. El sol aquí es muy fuerte.'],
          ['mateo', 'Y mi gorra. No tengo pelo para el sol, jaja.'],
          ['nar', 'En la playa, una señora vende agua de coco y pescado frito.'],
          ['mateo', '¡Qué rico! Yo quiero un agua de coco.'],
          ['juliana', 'Yo también. Y después vamos a nadar. El agua está caliente.'],
          ['mateo', 'Sí, pero a las cuatro regresamos. La última lancha sale a las cuatro y media.'],
          ['juliana', 'Perfecto. ¡Vamos al agua!']
        ],
        q: [
          { q: 'Welke dag is het?', o: ['Zondag', 'Zaterdag', 'Maandag'], at: [0, 0] },
          { q: 'Hoe gaan ze naar Playa Blanca?', o: ['Met een bootje', 'Met de bus', 'Lopend'], at: [3, 3] },
          { q: 'Hoe lang duurt de tocht?', o: ['Ongeveer drie kwartier', 'Ongeveer een kwartier', 'Ongeveer twee uur'], at: [4, 5] },
          { q: 'Wat neemt Mateo extra mee?', o: ['Een pet', 'Een boek', 'Een bal'], at: [7, 8] },
          { q: 'Wat drinken ze op het strand?', o: ['Kokoswater', 'Sinaasappelsap', 'Koffie'], at: [9, 11] },
          { q: 'Hoe laat vertrekt de laatste boot?', o: ['Om half vijf', 'Om vier uur', 'Om vijf uur'], at: [12, 12] }
        ] },

      { id: 'abuela', lv: ['A1'], t: 'El cumpleaños de la abuela', place: '🇲🇽 Puebla', bg: 'casa', cast: ['paola', 'abuela-lupe'], nv: 'es-US-AlonsoNeural',
        nl: 'Paola belt aan bij Abuela Lupe, die vandaag jarig is. Let op de leeftijd, de gasten en wat er gegeten wordt.',
        lines: [
          ['nar', 'Hoy es el cumpleaños de Abuela Lupe. Paola llega a su casa en Puebla.'],
          ['paola', '¡Feliz cumpleaños, abuelita! ¿Cuántos años cumples?'],
          ['abuela-lupe', 'Gracias, mi niña. Cumplo setenta y ocho años.'],
          ['paola', '¡Qué bien te ves! Te traigo flores. Son amarillas, tus favoritas.'],
          ['abuela-lupe', '¡Ay, qué bonitas! Pásale, pásale.'],
          ['paola', '¿Quién viene a la fiesta?'],
          ['abuela-lupe', 'Toda la familia. Tus tíos, tus primos… Somos veinte personas.'],
          ['paola', '¡Veinte! ¿Y qué vamos a comer?'],
          ['abuela-lupe', 'Mole poblano, claro. Y arroz rojo.'],
          ['paola', '¿Y hay pastel?'],
          ['abuela-lupe', 'Sí, un pastel de chocolate. Lo hizo tu mamá.'],
          ['paola', '¿A qué hora llegan todos?'],
          ['abuela-lupe', 'A las tres. Y a las seis viene un mariachi.'],
          ['paola', '¡Un mariachi! ¡Qué emoción!'],
          ['abuela-lupe', 'Sí, mi niña. Hoy vamos a cantar Las Mañanitas.']
        ],
        q: [
          { q: 'Hoe oud wordt Abuela Lupe?', o: ['78', '87', '68'], at: [1, 2] },
          { q: 'Welke kleur hebben de bloemen?', o: ['Geel', 'Rood', 'Wit'], at: [3, 3] },
          { q: 'Met hoeveel mensen zijn ze op het feest?', o: ['Twintig', 'Twaalf', 'Tien'], at: [5, 6] },
          { q: 'Wie heeft de taart gemaakt?', o: ['De moeder van Paola', 'Abuela Lupe', 'Paola'], at: [9, 10] },
          { q: 'Hoe laat komt de mariachi?', o: ['Om zes uur', 'Om drie uur', 'Om acht uur'], at: [11, 12] }
        ] },

      { id: 'chicken-bus', lv: ['A2'], t: 'El bus a Antigua', place: '🇬🇹 Ciudad de Guatemala', bg: 'calle', cast: ['carlos', 'andrea'], nv: 'es-MX-JorgeNeural',
        nl: 'Andrea uit Costa Rica vertelt Carlos over haar busreis naar Antigua. Verleden tijd: wat gebeurde er onderweg?',
        lines: [
          ['nar', 'Andrea está de vacaciones en Guatemala. Ayer fue en bus a Antigua. Hoy le cuenta todo a Carlos.'],
          ['carlos', '¿Y qué tal el viaje a Antigua? ¿Tomaste un shuttle?'],
          ['andrea', 'No, tomé una camioneta, uno de esos buses de colores. ¡Fue toda una aventura!'],
          ['carlos', 'Jaja, ¿cuánto pagaste?'],
          ['andrea', 'Solo diez quetzales. El shuttle cuesta mucho más.'],
          ['carlos', '¿Y cuánto tiempo tardaste?'],
          ['andrea', 'Casi dos horas. Normalmente es una hora, pero había mucho tráfico.'],
          ['carlos', '¿Ibas sentada?'],
          ['andrea', 'Al principio sí. Pero luego subió una señora con dos gallinas y le di mi asiento.'],
          ['carlos', '¿Con gallinas? Eso es muy normal aquí.'],
          ['andrea', 'Además, el ayudante gritaba todo el tiempo: «¡Antigua, Antigua!». Fue muy divertido.'],
          ['carlos', '¿Y qué hiciste en Antigua?'],
          ['andrea', 'Caminé por el centro y vi el volcán de Agua. Después comí un pepián buenísimo.'],
          ['carlos', '¡Pura vida, como dicen ustedes los ticos!'],
          ['andrea', 'Jaja, ¡exacto! Pero la próxima vez regreso en shuttle. Estoy muy cansada.']
        ],
        q: [
          { q: 'Hoe ging Andrea naar Antigua?', o: ['Met een gekleurde lijnbus', 'Met een shuttlebusje', 'Met de auto van Carlos'], at: [1, 2] },
          { q: 'Hoeveel betaalde ze?', o: ['Tien quetzales', 'Twee quetzales', 'Honderd quetzales'], at: [3, 4] },
          { q: 'Waarom duurde de reis bijna twee uur?', o: ['Er was veel verkeer', 'De bus ging kapot', 'Het regende hard'], at: [5, 6] },
          { q: 'Waarom gaf Andrea haar plaats weg?', o: ['Er stapte een mevrouw met twee kippen in', 'Ze wilde staan', 'Een oude meneer vroeg erom'], at: [7, 8] },
          { q: 'Wat deed Andrea in Antigua?', o: ['Wandelen, de vulkaan zien en pepián eten', 'Een vulkaan beklimmen', 'Inkopen doen op de markt'], at: [11, 12] },
          { q: 'Hoe gaat ze de volgende keer terug?', o: ['Met de shuttle', 'Weer met de lijnbus', 'Met de taxi'], at: [14, 14] }
        ] },

      { id: 'perro-rambla', lv: ['A2'], t: 'Un perro en la rambla', place: '🇺🇾 Montevideo', bg: 'parque', cast: ['catalina', 'facundo'], nv: 'es-MX-JorgeNeural',
        nl: 'Catalina vond gisteren een hond aan de boulevard van Montevideo. Ze vertelt Facundo hoe het afliep.',
        lines: [
          ['nar', 'Catalina, de Chile, vive en Montevideo desde hace un año. Hoy toma mate con su amigo Facundo.'],
          ['facundo', '¿Qué te pasó ayer? No contestaste el teléfono en toda la tarde.'],
          ['catalina', '¡Ay, perdón! Estaba caminando por la rambla y encontré un perro solo.'],
          ['facundo', '¿Un perro? ¿Cómo era?'],
          ['catalina', 'Chiquito, marrón, con una oreja blanca. Tenía mucho miedo.'],
          ['facundo', '¿Y tenía collar?'],
          ['catalina', 'Sí, un collar rojo con un número de teléfono. Llamé, pero nadie contestó.'],
          ['facundo', '¿Y entonces qué hiciste?'],
          ['catalina', 'Lo llevé a mi apartamento y le di agua. Después volví a llamar a las siete.'],
          ['catalina', 'Esta vez contestó un niño. Se llamaba Joaquín y lloraba de alegría.'],
          ['facundo', '¡Qué lindo! ¿Y vinieron a buscarlo?'],
          ['catalina', 'Sí, una hora después llegó con su papá. El perro se llama Pancho.'],
          ['facundo', '¿Y te dieron algo?'],
          ['catalina', 'Me regalaron una caja de alfajores. ¿Quieres uno?'],
          ['facundo', '¡Dale, gracias! Los alfajores uruguayos son los mejores.']
        ],
        q: [
          { q: 'Waar vond Catalina de hond?', o: ['Op de boulevard', 'In het park', 'Bij haar huis'], at: [2, 2] },
          { q: 'Hoe zag de hond eruit?', o: ['Klein en bruin met één wit oor', 'Groot en zwart', 'Wit met een bruin oor'], at: [3, 4] },
          { q: 'Wat stond er op de halsband?', o: ['Een telefoonnummer', 'Een adres', 'Alleen de naam van de hond'], at: [5, 6] },
          { q: 'Wie nam de telefoon op om zeven uur?', o: ['Een jongen, Joaquín', 'De vader', 'Niemand'], at: [8, 9] },
          { q: 'Hoe heet de hond?', o: ['Pancho', 'Joaquín', 'Facundo'], at: [11, 11] },
          { q: 'Wat kreeg Catalina als bedankje?', o: ['Een doos alfajores', 'Geld', 'Bloemen'], at: [12, 13] }
        ] },

      { id: 'consultorio', lv: ['A2'], t: 'Me duele la panza', place: '🇲🇽 Guadalajara', bg: 'oficina', cast: ['daniel', 'doctora'], nv: 'es-MX-JorgeNeural',
        nl: 'Daniel heeft buikpijn en gaat naar de dokter. Let op wat hij gegeten heeft en wat de dokter zegt.',
        lines: [
          ['nar', 'Daniel no se siente bien. Esta mañana fue al consultorio de la doctora.'],
          ['doctora', 'Buenos días, Daniel. ¿Qué le pasa?'],
          ['daniel', 'Me duele mucho la panza, doctora. Desde el sábado.'],
          ['doctora', '¿Tiene fiebre?'],
          ['daniel', 'Un poco. Anoche tenía treinta y ocho grados.'],
          ['doctora', '¿Qué comió el sábado?'],
          ['daniel', 'Fui a un concierto y comí unos elotes y unos tacos de un puesto en la calle.'],
          ['doctora', '¿Y tomó agua de la llave?'],
          ['daniel', 'Sí… tenía mucha sed. ¿Fue eso?'],
          ['doctora', 'Es posible. No es grave, pero tiene una infección en el estómago.'],
          ['doctora', 'Le voy a dar unas pastillas. Tómelas tres veces al día, después de comer.'],
          ['daniel', '¿Por cuántos días?'],
          ['doctora', 'Por cinco días. Y tome mucha agua, pero de garrafón, ¿eh? Nada de picante.'],
          ['daniel', '¿Nada de picante? ¡Ay, doctora, eso es lo más difícil!'],
          ['doctora', 'Solo una semana, Daniel. Si no se siente mejor, regrese el lunes.']
        ],
        q: [
          { q: 'Sinds wanneer heeft Daniel buikpijn?', o: ['Sinds zaterdag', 'Sinds gisteravond', 'Sinds een maand'], at: [2, 2] },
          { q: 'Hoe hoog was zijn koorts?', o: ['38 graden', '39 graden', '37 graden'], at: [3, 4] },
          { q: 'Wat at Daniel zaterdag?', o: ['Maïskolven en taco’s van een kraampje', 'Pizza thuis', 'Vis in een restaurant'], at: [5, 6] },
          { q: 'Hoe vaak moet hij de pillen nemen?', o: ['Drie keer per dag, na het eten', 'Twee keer per dag, voor het eten', 'Eén keer per dag'], at: [10, 10] },
          { q: 'Wat vindt Daniel het moeilijkst?', o: ['Geen pittig eten', 'Veel water drinken', 'Pillen slikken'], at: [12, 13] },
          { q: 'Wanneer moet hij terugkomen als het niet beter gaat?', o: ['Maandag', 'Vrijdag', 'Over een maand'], at: [14, 14] }
        ] },

      { id: 'mudanza', lv: ['B1'], t: 'La mudanza de Lucía', place: '🇵🇪 Lima', bg: 'casa', cast: ['lucia', 'andres'], nv: 'es-MX-JorgeNeural',
        nl: 'Lucía heeft een baan aangeboden gekregen in Arequipa. Ze twijfelt en bespreekt het met Andrés. Let op de voor- en nadelen.',
        lines: [
          ['nar', 'Lucía acaba de recibir una oferta de trabajo en Arequipa, al sur del Perú. Esa noche habla con Andrés.'],
          ['lucia', 'Andrés, tengo que contarte algo. Me ofrecieron un puesto de jefa en una empresa de Arequipa.'],
          ['andres', '¡Qué bien! Felicitaciones. Pero no pareces muy contenta.'],
          ['lucia', 'Es que no sé qué hacer. Ganaría casi el doble, pero tendría que mudarme en enero.'],
          ['andres', '¿Y qué es lo que más te preocupa?'],
          ['lucia', 'Mi familia. Mi mamá está sola desde que se jubiló, y no quiero que se sienta abandonada.'],
          ['andres', 'Entiendo. Pero Arequipa está a una hora en avión. Podrías venir una vez al mes.'],
          ['lucia', 'Sí, eso es verdad. Y en Arequipa casi siempre hay sol. Aquí en Lima el cielo está gris medio año.'],
          ['andres', '¿Y tus amigos? Sé que es difícil empezar de cero en una ciudad nueva.'],
          ['lucia', 'Mi prima Rocío vive allá. Me dijo que me puedo quedar en su casa hasta que encuentre un departamento.'],
          ['andres', 'Entonces, sinceramente, creo que deberías aceptar. Una oportunidad así no se presenta todos los días.'],
          ['lucia', 'Tienes razón. Pero antes de decidir, quiero hablar con mi mamá.'],
          ['andres', 'Me parece bien. ¿Cuándo tienes que responder?'],
          ['lucia', 'El viernes. Así que mañana voy a almorzar con ella y se lo cuento todo.'],
          ['andres', 'Y si aceptas, te ayudo con la mudanza. Pero me invitas a un rocoto relleno en Arequipa.']
        ],
        q: [
          { q: 'Welke baan krijgt Lucía aangeboden?', o: ['Leidinggevende bij een bedrijf in Arequipa', 'Lerares in Lima', 'Verkoopster in Cusco'], at: [1, 1] },
          { q: 'Wat is het grote voordeel van de nieuwe baan?', o: ['Ze zou bijna het dubbele verdienen', 'Ze hoeft minder uren te werken', 'Ze kan thuiswerken'], at: [3, 3] },
          { q: 'Waarom twijfelt Lucía vooral?', o: ['Haar moeder woont alleen sinds haar pensioen', 'Ze is bang om te vliegen', 'Ze houdt niet van zon'], at: [4, 5] },
          { q: 'Wat zegt Lucía over het weer?', o: ['In Arequipa schijnt bijna altijd de zon; in Lima is het vaak grijs', 'In Arequipa regent het veel', 'In Lima is het warmer dan in Arequipa'], at: [7, 7] },
          { q: 'Waar kan Lucía eerst logeren?', o: ['Bij haar nicht Rocío', 'In een hotel', 'Bij Andrés'], at: [9, 9] },
          { q: 'Wanneer moet ze antwoord geven?', o: ['Vrijdag', 'Morgen', 'In januari'], at: [12, 13] }
        ] },

      { id: 'volcan', lv: ['B1'], t: 'Subida al volcán Concepción', place: '🇳🇮 Isla de Ometepe', bg: 'finca', cast: ['norlan', 'turista'], nv: 'es-MX-JorgeNeural',
        nl: 'Gids Norlan legt een toerist uit wat er nodig is om de vulkaan Concepción te beklimmen. Let op de regels en tijden.',
        lines: [
          ['nar', 'En la isla de Ometepe, en el lago de Nicaragua, hay dos volcanes. Un turista quiere subir al más alto, el Concepción.'],
          ['turista', 'Buenas tardes. Quisiera subir al volcán mañana. ¿Es muy difícil?'],
          ['norlan', 'Buenas, amigo. Es bastante duro, no le voy a mentir. Son unas ocho horas, entre subir y bajar.'],
          ['turista', '¿Ocho horas? ¿Y a qué hora salimos?'],
          ['norlan', 'A las cinco de la mañana, antes de que haga demasiado calor. Le recojo en su hotel.'],
          ['turista', '¿Qué tengo que llevar?'],
          ['norlan', 'Por lo menos tres litros de agua, algo de comer y zapatos buenos. Con sandalias no lo dejo subir.'],
          ['turista', 'Entendido. ¿Y se puede llegar hasta el cráter?'],
          ['norlan', 'Depende del viento. Si sopla muy fuerte arriba, nos regresamos. La seguridad es lo primero.'],
          ['turista', '¿Y si llueve?'],
          ['norlan', 'Si llueve mucho, no subimos. Las piedras se ponen resbalosas y es peligroso.'],
          ['turista', '¿Vamos a ver animales?'],
          ['norlan', 'Seguro. En el bosque hay monos congo como yo, jaja. Los va a oír antes de verlos.'],
          ['turista', '¿Cuánto cuesta el tour?'],
          ['norlan', 'Treinta dólares por persona. Y si llegamos al cráter, le invito un vigorón cuando bajemos.']
        ],
        q: [
          { q: 'Hoe lang duurt de tocht ongeveer?', o: ['Ongeveer acht uur', 'Ongeveer drie uur', 'Een hele dag en nacht'], at: [2, 2] },
          { q: 'Waarom vertrekken ze om vijf uur ’s ochtends?', o: ['Voordat het te heet wordt', 'Om de zonsopgang te zien', 'Omdat de boot dan vertrekt'], at: [3, 4] },
          { q: 'Wat mag niet?', o: ['Op sandalen naar boven', 'Eten meenemen', 'Foto’s maken'], at: [5, 6] },
          { q: 'Wanneer keren ze terug vóór de krater?', o: ['Als het boven heel hard waait', 'Als het mistig is', 'Als ze moe zijn'], at: [7, 8] },
          { q: 'Waarom gaan ze niet als het hard regent?', o: ['De stenen worden glad en dat is gevaarlijk', 'De weg naar de vulkaan is dan dicht', 'Dan zie je niets'], at: [9, 10] },
          { q: 'Hoeveel kost de tocht?', o: ['Dertig dollar per persoon', 'Dertien dollar per persoon', 'Dertig dollar voor de groep'], at: [13, 14] }
        ] },

      { id: 'mole', lv: ['B1'], t: 'El mole de la abuela', place: '🇲🇽 Puebla', bg: 'casa', cast: ['abuela-lupe', 'daniel'], nv: 'es-MX-JorgeNeural',
        nl: 'Daniel wil leren mole maken en Abuela Lupe vertelt hoe zij het vroeger leerde. Let op verleden tijd: wat was er vroeger anders?',
        lines: [
          ['nar', 'Daniel visita a Abuela Lupe en Puebla. Quiere aprender a hacer su famoso mole poblano.'],
          ['daniel', 'Abuela, ¿quién le enseñó a hacer mole?'],
          ['abuela-lupe', 'Mi mamá, cuando yo tenía diez años. Vivíamos en un rancho y no había licuadora.'],
          ['daniel', '¿Sin licuadora? ¿Y cómo molían todo?'],
          ['abuela-lupe', 'En el metate, una piedra grande. Tardábamos horas. Me dolían los brazos todo el día.'],
          ['daniel', '¿Y cuántos ingredientes lleva?'],
          ['abuela-lupe', 'Más de veinte: varios chiles, chocolate, ajonjolí, plátano, pan, especias…'],
          ['daniel', '¿Chocolate? ¿Entonces el mole es dulce?'],
          ['abuela-lupe', 'No, mijo. El chocolate solo le quita lo amargo a los chiles. El sabor es picante y profundo.'],
          ['daniel', '¿Y cuándo lo hacían?'],
          ['abuela-lupe', 'Solo para las fiestas: bodas, bautizos, el Día de Muertos. Era un trabajo de toda la familia.'],
          ['daniel', 'Ahora mucha gente lo compra en pasta, ya hecho.'],
          ['abuela-lupe', 'Sí, y no está mal. Pero el de la casa sabe a recuerdos. Por eso quiero que tú lo aprendas.'],
          ['daniel', 'Le prometo que lo voy a hacer en la boda de mi hermano.'],
          ['abuela-lupe', 'Entonces empezamos mañana temprano. Y deja el teléfono, que en la cocina se necesitan las dos manos.']
        ],
        q: [
          { q: 'Hoe oud was Abuela Lupe toen ze mole leerde maken?', o: ['Tien', 'Twintig', 'Zes'], at: [1, 2] },
          { q: 'Hoe maalden ze vroeger alles fijn?', o: ['Met een grote steen, de metate', 'Met een blender', 'In de molen van het dorp'], at: [3, 4] },
          { q: 'Hoeveel ingrediënten zitten er in de mole?', o: ['Meer dan twintig', 'Ongeveer tien', 'Precies vijf'], at: [5, 6] },
          { q: 'Waarom zit er chocola in?', o: ['Het haalt het bittere van de pepers weg', 'Om de mole zoet te maken', 'Voor de kleur'], at: [7, 8] },
          { q: 'Wanneer maakten ze vroeger mole?', o: ['Alleen bij feesten, zoals bruiloften en Día de Muertos', 'Elke zondag', 'Elke dag'], at: [9, 10] },
          { q: 'Waar wil Daniel de mole maken?', o: ['Op de bruiloft van zijn broer', 'Op zijn werk', 'Op zijn eigen verjaardag'], at: [13, 13] }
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
        ] },
      { id: 'santiago', lv: ['B2'], t: '¿Me voy o me quedo?', place: '🇦🇷 Buenos Aires', bg: 'cafe', cast: ['nico', 'valentina-ar'], nv: 'es-MX-JorgeNeural',
        nl: 'Nico heeft een baan aangeboden gekregen in Santiago de Chile. In een café in Buenos Aires praat hij erover met zijn vriendin Valentina. Let op de voorwaarden: wat moet er gebeuren voordat hij ja zegt?',
        lines: [
          ['nar', 'Un jueves a la tarde, en un café de Palermo, Nico le cuenta a Valentina una noticia que lo tiene sin dormir.'],
          ['nico', 'Me ofrecieron un puesto en Santiago. Una empresa de energía solar. Tengo que contestar antes del lunes.'],
          ['valentina-ar', '¡No te puedo creer! ¿Y por qué tenés esa cara? Es lo que siempre quisiste.'],
          ['nico', 'Sí, pero me da miedo. Si acepto, me tengo que mudar en febrero, y mi viejo no está muy bien de salud.'],
          ['valentina-ar', '¿Y tu hermana no puede ayudar? Ella vive a dos cuadras de tus papás.'],
          ['nico', 'Puede, pero no quiero que cargue con todo sola. Ya bastante tiene con los mellizos.'],
          ['valentina-ar', 'Mirá, yo en tu lugar preguntaría si te dejan trabajar desde acá una semana por mes.'],
          ['nico', 'Lo pregunté. Me dijeron que lo podían pensar, siempre que el primer año esté allá todo el tiempo.'],
          ['valentina-ar', 'Bueno, un año pasa volando. Y Santiago está a dos horas de avión. No es la luna.'],
          ['nico', 'Ya sé. Lo que más me preocupa no es la distancia, es la plata. El sueldo es mejor, pero los alquileres allá son carísimos.'],
          ['valentina-ar', '¿Y si les pedís que te paguen los primeros meses de alquiler? Muchas empresas lo hacen.'],
          ['nico', 'No se me había ocurrido. Si me dicen que sí, acepto. Si me dicen que no, me quedo.'],
          ['valentina-ar', 'Hecho. Y si te vas, me prometés que me invitás a conocer la cordillera.'],
          ['nico', 'Te lo prometo. Pero el café de hoy lo pagás vos.'],
          ['nar', 'Valentina se ríe, paga los dos cafés y le dice que lo llame apenas tenga una respuesta.']
        ],
        q: [
          { q: 'Wat voor bedrijf biedt Nico een baan aan?', o: ['Een bedrijf in zonne-energie', 'Een bank', 'Een reisbureau'], at: [1, 1] },
          { q: 'Waarom twijfelt Nico vooral om zijn familie?', o: ['Zijn vader is niet zo gezond', 'Zijn zus gaat trouwen', 'Zijn moeder verhuist'], at: [3, 3] },
          { q: 'Onder welke voorwaarde mag Nico later deels vanuit Buenos Aires werken?', o: ['Als hij het eerste jaar helemaal in Santiago werkt', 'Als hij minder salaris neemt', 'Als hij elke week vliegt'], at: [6, 7] },
          { q: 'Wat is volgens Nico het grootste probleem?', o: ['Het geld: de huren in Santiago zijn erg duur', 'De afstand', 'De taal'], at: [9, 9] },
          { q: 'Waar hangt zijn beslissing uiteindelijk van af?', o: ['Of het bedrijf de eerste maanden huur betaalt', 'Of Valentina meegaat', 'Of zijn zus helpt'], at: [10, 11] },
          { q: 'Wie betaalt de koffie?', o: ['Valentina', 'Nico', 'Ze betalen allebei hun eigen koffie'], at: [13, 14] }
        ] }
    ],

    /* ---------- Engels (en-nl, en-es): vragen in het Nederlands én Spaans ---------- */
    en: [
      { id: 'diner', lv: ['A1'], t: 'Breakfast at the diner', place: '🇺🇸 Chicago', bg: 'cafe', cast: ['ana', 'mesero'], nv: 'en-US-AriaNeural',
        names: { ana: 'Emma', mesero: 'Jake' }, voices: { ana: 'en-US-JennyNeural', mesero: 'en-US-GuyNeural' },
        nl: 'Emma ontbijt in een Amerikaanse diner. Let op wat ze bestelt en wat ze betaalt.',
        es: 'Emma desayuna en un diner de Estados Unidos. Pon atención a lo que pide y a lo que paga.',
        lines: [
          ['nar', 'It’s Sunday morning in Chicago. Emma is very hungry.'],
          ['mesero', 'Good morning! Table for one?'],
          ['ana', 'Yes, please. Can I sit by the window?'],
          ['mesero', 'Sure. Here’s the menu. Coffee?'],
          ['ana', 'No coffee, thanks. Orange juice, please.'],
          ['mesero', 'Are you ready to order?'],
          ['ana', 'Yes. Pancakes with blueberries, please. And two eggs.'],
          ['mesero', 'How do you want your eggs?'],
          ['ana', 'Scrambled, please.'],
          ['mesero', 'Sorry, we don’t have blueberries today. Is banana okay?'],
          ['ana', 'Banana is fine.'],
          ['mesero', 'Here you go. Is everything okay?'],
          ['ana', 'It’s delicious! Can I have the check, please?'],
          ['mesero', 'That’s fourteen dollars.'],
          ['ana', 'Here’s twenty. Keep the change!']
        ],
        q: [
          { q: 'Waar wil Emma zitten?', o: ['Bij het raam', 'Aan de bar', 'Buiten'], qes: '¿Dónde quiere sentarse Emma?', oes: ['Junto a la ventana', 'En la barra', 'Afuera'], at: [2, 2] },
          { q: 'Wat drinkt Emma?', o: ['Sinaasappelsap', 'Koffie', 'Thee'], qes: '¿Qué toma Emma?', oes: ['Jugo de naranja', 'Café', 'Té'], at: [3, 4] },
          { q: 'Hoe wil Emma haar eieren?', o: ['Roerei', 'Gebakken', 'Gekookt'], qes: '¿Cómo quiere Emma sus huevos?', oes: ['Revueltos', 'Estrellados', 'Cocidos'], at: [7, 8] },
          { q: 'Wat komt er op de pannenkoeken?', o: ['Banaan', 'Bosbessen', 'Aardbeien'], qes: '¿Qué llevan los hot cakes?', oes: ['Plátano', 'Arándanos', 'Fresas'], at: [9, 10] },
          { q: 'Hoeveel fooi geeft Emma?', o: ['Zes dollar', 'Veertien dollar', 'Twee dollar'], qes: '¿Cuánta propina deja Emma?', oes: ['Seis dólares', 'Catorce dólares', 'Dos dólares'], at: [13, 14] }
        ] },
      { id: 'weekend', lv: ['A2'], t: 'How was your weekend?', place: '🇺🇸 Denver', bg: 'oficina', cast: ['ana-lucia', 'daniel'], nv: 'en-US-AriaNeural',
        names: { 'ana-lucia': 'Olivia', daniel: 'Ryan' }, voices: { 'ana-lucia': 'en-US-JennyNeural', daniel: 'en-US-GuyNeural' },
        nl: 'Maandagochtend op kantoor: Olivia en Ryan vertellen over hun weekend. Veel verleden tijd.',
        es: 'Lunes en la oficina: Olivia y Ryan cuentan su fin de semana. Mucho pasado simple.',
        lines: [
          ['nar', 'It’s Monday morning. Olivia and Ryan work at the same office in Denver.'],
          ['ana-lucia', 'Hi Ryan! How was your weekend?'],
          ['daniel', 'Great, thanks. I went camping in the mountains with my brother.'],
          ['ana-lucia', 'Camping? In November? Wasn’t it cold?'],
          ['daniel', 'Very cold! At night it was minus five degrees. But we had good sleeping bags.'],
          ['ana-lucia', 'Did you see any animals?'],
          ['daniel', 'Yes, we saw a moose near the lake. It was huge!'],
          ['ana-lucia', 'Wow. I just stayed home and watched movies.'],
          ['daniel', 'That sounds nice too. Which movies?'],
          ['ana-lucia', 'Old Christmas movies. My sister made popcorn, and we watched four in a row.'],
          ['daniel', 'Four! You didn’t go outside at all?'],
          ['ana-lucia', 'Only once, to walk the dog. It was raining.'],
          ['daniel', 'Well, next time come camping with us.'],
          ['ana-lucia', 'Maybe in summer!']
        ],
        q: [
          { q: 'Met wie ging Ryan kamperen?', o: ['Met zijn broer', 'Met zijn vader', 'Met Olivia'], qes: '¿Con quién fue Ryan a acampar?', oes: ['Con su hermano', 'Con su papá', 'Con Olivia'], at: [2, 2] },
          { q: 'Hoe koud was het ’s nachts?', o: ['Min vijf graden', 'Vijf graden', 'Min vijftien graden'], qes: '¿Qué tanto frío hizo en la noche?', oes: ['Cinco grados bajo cero', 'Cinco grados', 'Quince grados bajo cero'], at: [3, 4] },
          { q: 'Welk dier zagen ze bij het meer?', o: ['Een eland', 'Een beer', 'Een hert'], qes: '¿Qué animal vieron cerca del lago?', oes: ['Un alce', 'Un oso', 'Un venado'], at: [5, 6] },
          { q: 'Hoeveel films keek Olivia achter elkaar?', o: ['Vier', 'Twee', 'Veertien'], qes: '¿Cuántas películas vio Olivia seguidas?', oes: ['Cuatro', 'Dos', 'Catorce'], at: [9, 9] },
          { q: 'Waarom ging Olivia één keer naar buiten?', o: ['Om de hond uit te laten', 'Om popcorn te kopen', 'Om te sporten'], qes: '¿Por qué salió Olivia una vez?', oes: ['Para pasear al perro', 'Para comprar palomitas', 'Para hacer ejercicio'], at: [10, 11] }
        ] }
    ],

    /* ---------- Frans (fr-nl) ---------- */
    fr: [
      { id: 'marche', lv: ['A1'], t: 'Au marché', place: '🇫🇷 Lyon', bg: 'mercado', cast: ['sofia', 'diego'], nv: 'fr-FR-VivienneMultilingualNeural',
        names: { sofia: 'Claire', diego: 'Hugo' }, voices: { sofia: 'fr-FR-DeniseNeural', diego: 'fr-FR-HenriNeural' },
        nl: 'Claire doet boodschappen bij de fruitkraam van Hugo. Let op de getallen en de prijs.',
        lines: [
          ['nar', 'C’est samedi matin à Lyon. Claire va au marché. Hugo vend des fruits et des légumes.'],
          ['diego', 'Bonjour madame ! Qu’est-ce que je vous donne ?'],
          ['sofia', 'Bonjour ! Je voudrais six pommes, s’il vous plaît.'],
          ['diego', 'Voilà. Elles sont très bonnes cette semaine. Et avec ça ?'],
          ['sofia', 'Un melon et un kilo de tomates.'],
          ['diego', 'Désolé, je n’ai plus de melons. Il fait trop froid.'],
          ['sofia', 'Pas de problème. Alors, des fraises ?'],
          ['diego', 'Oui, j’ai des fraises. C’est pour un gâteau ?'],
          ['sofia', 'Oui, c’est l’anniversaire de ma fille. Elle a sept ans demain.'],
          ['diego', 'Joyeux anniversaire à elle ! Je vous offre des framboises pour le gâteau.'],
          ['sofia', 'Oh, merci beaucoup ! Ça fait combien ?'],
          ['diego', 'Ça fait douze euros cinquante.'],
          ['sofia', 'Voilà vingt euros.'],
          ['diego', 'Et sept euros cinquante de monnaie. Bonne journée !'],
          ['nar', 'Claire rentre à la maison. Mais elle a oublié ses tomates sur le stand !']
        ],
        q: [
          { q: 'Hoeveel appels koopt Claire?', o: ['Zes', 'Twee', 'Tien'], at: [2, 2] },
          { q: 'Waarom heeft Hugo geen meloenen?', o: ['Het is te koud', 'Ze zijn te duur', 'Hij heeft ze allemaal verkocht aan een restaurant'], at: [4, 5] },
          { q: 'Hoe oud wordt de dochter van Claire morgen?', o: ['Zeven', 'Zes', 'Elf'], at: [8, 8] },
          { q: 'Wat krijgt Claire gratis?', o: ['Frambozen', 'Aardbeien', 'Een meloen'], at: [9, 9] },
          { q: 'Hoeveel wisselgeld krijgt Claire?', o: ['7,50 euro', '2,50 euro', '12,50 euro'], at: [11, 13] },
          { q: 'Wat is Claire vergeten?', o: ['Haar tomaten', 'Haar portemonnee', 'De aardbeien'], at: [14, 14] }
        ] },
      { id: 'train', lv: ['A2'], t: 'Le train est en retard', place: '🇫🇷 Bordeaux', bg: 'calle', cast: ['sofia', 'diego'], nv: 'fr-FR-VivienneMultilingualNeural',
        names: { sofia: 'Claire', diego: 'Hugo' }, voices: { sofia: 'fr-FR-DeniseNeural', diego: 'fr-FR-HenriNeural' },
        nl: 'Claire belt Hugo vanuit de trein: ze heeft vertraging. Tijden, eten en een klein drama met een croissant.',
        lines: [
          ['nar', 'Hugo attend Claire à la gare de Bordeaux. Le train de Paris devait arriver à quinze heures.'],
          ['sofia', 'Allô, Hugo ? C’est Claire. Mon train a du retard.'],
          ['diego', 'Encore ? Combien de temps ?'],
          ['sofia', 'Quarante minutes. Il y a eu un problème technique.'],
          ['diego', 'D’accord. Alors je vais boire un café en face de la gare.'],
          ['sofia', 'Bonne idée. Tu peux m’acheter un croissant ? Je n’ai rien mangé depuis ce matin.'],
          ['diego', 'Bien sûr. Tu veux aussi quelque chose à boire ?'],
          ['sofia', 'Un jus d’orange, s’il te plaît. Pas de café, j’en ai déjà bu trois.'],
          ['diego', 'Trois cafés ! Tu ne vas pas dormir ce soir.'],
          ['sofia', 'C’est vrai… Ah, encore une chose : j’ai une grosse valise.'],
          ['diego', 'Pas de souci, je suis venu en voiture. Elle est garée au parking B.'],
          ['sofia', 'Parfait. À tout à l’heure !'],
          ['nar', 'Finalement, le train arrive à seize heures moins le quart. Claire a très faim… mais Hugo a mangé le croissant.']
        ],
        q: [
          { q: 'Hoe laat moest de trein aankomen?', o: ['Om drie uur ’s middags', 'Om vier uur', 'Om twee uur'], at: [0, 0] },
          { q: 'Hoeveel vertraging heeft de trein?', o: ['Veertig minuten', 'Veertien minuten', 'Een uur'], at: [2, 3] },
          { q: 'Wat wil Claire drinken?', o: ['Sinaasappelsap', 'Koffie', 'Water'], at: [6, 7] },
          { q: 'Waarom is het handig dat Hugo met de auto is?', o: ['Claire heeft een grote koffer', 'Het regent', 'Het station is ver van huis'], at: [9, 10] },
          { q: 'Wat is er met de croissant gebeurd?', o: ['Hugo heeft hem opgegeten', 'Claire heeft hem in de trein gegeten', 'Hij was uitverkocht'], at: [12, 12] }
        ] }
    ],

    /* ---------- Duits (de-nl) ---------- */
    de: [
      { id: 'nachbar', lv: ['A1'], t: 'Der neue Nachbar', place: '🇩🇪 Hamburg', bg: 'casa', cast: ['lucia', 'mateo'], nv: 'de-AT-IngridNeural',
        names: { lucia: 'Lena', mateo: 'Jonas' }, voices: { lucia: 'de-DE-KatjaNeural', mateo: 'de-DE-ConradNeural' },
        nl: 'Lena is net verhuisd naar Hamburg. Haar bovenbuurman Jonas komt kennismaken.',
        lines: [
          ['nar', 'Lena wohnt seit gestern in Hamburg. Es klingelt an der Tür.'],
          ['mateo', 'Hallo! Ich bin Jonas, Ihr Nachbar von oben.'],
          ['lucia', 'Hallo, ich bin Lena. Freut mich!'],
          ['mateo', 'Wollen wir uns duzen? Ich habe einen Kuchen für dich. Apfelkuchen.'],
          ['lucia', 'Oh, wie nett! Danke schön. Komm doch rein.'],
          ['mateo', 'Woher kommst du?'],
          ['lucia', 'Aus München. Ich arbeite jetzt hier als Ärztin im Krankenhaus.'],
          ['mateo', 'Toll! Ich bin Lehrer. Meine Schule ist gleich um die Ecke.'],
          ['lucia', 'Wo kann ich hier gut einkaufen?'],
          ['mateo', 'Der Supermarkt ist in der Bahnhofstraße. Und am Samstag gibt es einen Markt auf dem Platz.'],
          ['lucia', 'Super. Was ist das für ein Geräusch?'],
          ['mateo', 'Das ist Bruno, mein Hund. Er ist sehr laut, aber lieb.'],
          ['lucia', 'Ich mag Hunde! Als Kind hatte ich auch einen.'],
          ['mateo', 'Dann komm morgen um sechs mit uns in den Park.'],
          ['lucia', 'Gern! Bis morgen!']
        ],
        q: [
          { q: 'Sinds wanneer woont Lena in Hamburg?', o: ['Sinds gisteren', 'Sinds een week', 'Sinds een jaar'], at: [0, 0] },
          { q: 'Wat neemt Jonas mee?', o: ['Appeltaart', 'Bloemen', 'Een fles wijn'], at: [3, 3] },
          { q: 'Wat is Lena van beroep?', o: ['Arts', 'Lerares', 'Verpleegkundige'], at: [6, 6] },
          { q: 'Waar is de supermarkt?', o: ['In de Bahnhofstraße', 'Op het plein', 'Om de hoek bij de school'], at: [9, 9] },
          { q: 'Wie is Bruno?', o: ['De hond van Jonas', 'De broer van Jonas', 'Een andere buurman'], at: [10, 11] },
          { q: 'Hoe laat gaan ze morgen naar het park?', o: ['Om zes uur', 'Om zeven uur', 'Om vijf uur'], at: [13, 13] }
        ] },
      { id: 'rucksack', lv: ['A2'], t: 'Im Fundbüro', place: '🇩🇪 Berlin', bg: 'oficina', cast: ['diego', 'sofia'], nv: 'de-AT-IngridNeural',
        names: { diego: 'Max', sofia: 'Frau Becker' }, voices: { diego: 'de-DE-ConradNeural', sofia: 'de-DE-KatjaNeural' },
        nl: 'Max is zijn rugzak kwijt in de trein en gaat naar het bureau voor gevonden voorwerpen.',
        lines: [
          ['nar', 'Max ist mit dem Zug nach Berlin gefahren. Jetzt steht er im Fundbüro.'],
          ['sofia', 'Guten Tag. Wie kann ich Ihnen helfen?'],
          ['diego', 'Guten Tag. Ich habe heute Morgen meinen Rucksack im Zug vergessen.'],
          ['sofia', 'Welcher Zug war das?'],
          ['diego', 'Der ICE aus Köln. Er ist um zehn nach neun in Berlin angekommen.'],
          ['sofia', 'Wie sieht der Rucksack aus?'],
          ['diego', 'Er ist blau und ziemlich groß. Vorne ist ein kleiner gelber Stern.'],
          ['sofia', 'Und was war drin?'],
          ['diego', 'Mein Laptop, ein Buch und eine Jacke. Zum Glück habe ich mein Handy und meinen Ausweis in der Hosentasche.'],
          ['sofia', 'Einen Moment, bitte. Ist das Ihr Rucksack?'],
          ['diego', 'Nein, der ist schwarz. Meiner ist blau.'],
          ['sofia', 'Dann füllen Sie bitte dieses Formular aus. Wir rufen Sie an, wenn wir ihn finden.'],
          ['diego', 'Wie lange dauert das normalerweise?'],
          ['sofia', 'Meistens zwei oder drei Tage.'],
          ['nar', 'Am nächsten Morgen klingelt das Telefon. Der Rucksack ist da, aber die Jacke fehlt.']
        ],
        q: [
          { q: 'Waar heeft Max zijn rugzak laten liggen?', o: ['In de trein', 'In een café', 'Op het perron'], at: [2, 2] },
          { q: 'Hoe laat kwam de trein aan in Berlijn?', o: ['Om tien over negen', 'Om tien voor negen', 'Om negen uur'], at: [4, 4] },
          { q: 'Hoe herken je de rugzak?', o: ['Blauw en groot, met een geel sterretje', 'Zwart, met een rode streep', 'Blauw en klein, met zijn naam erop'], at: [6, 6] },
          { q: 'Wat zat er gelukkig níet in de rugzak?', o: ['Zijn telefoon en identiteitskaart', 'Zijn laptop', 'Zijn jas'], at: [8, 8] },
          { q: 'Hoe lang duurt het meestal?', o: ['Twee of drie dagen', 'Een week', 'Een paar uur'], at: [12, 13] },
          { q: 'Wat ontbreekt er als de rugzak terug is?', o: ['De jas', 'De laptop', 'Het boek'], at: [14, 14] }
        ] }
    ],

    /* ---------- Turks (tr-nl) ---------- */
    tr: [
      { id: 'pazar', lv: ['A1'], t: 'Pazarda', place: '🇹🇷 İstanbul', bg: 'mercado', cast: ['paola', 'tio-beto'],
        names: { paola: 'Ayşe', 'tio-beto': 'Mehmet' }, voices: { paola: 'tr-TR-EmelNeural', 'tio-beto': 'tr-TR-AhmetNeural' },
        nl: 'Ayşe doet boodschappen bij de groentekraam van Mehmet. Let op de prijzen.',
        lines: [
          ['tio-beto', 'Buyurun abla, ne istersiniz?'],
          ['paola', 'Merhaba. Domatesler kaç lira?'],
          ['tio-beto', 'Kilosu otuz lira. Çok taze, bu sabah geldi.'],
          ['paola', 'İki kilo domates lütfen. Bir de salatalık var mı?'],
          ['tio-beto', 'Var tabii. Kaç tane?'],
          ['paola', 'Üç tane. Peynir de satıyor musunuz?'],
          ['tio-beto', 'Hayır, peynir yok. Köşedeki dükkânda var.'],
          ['paola', 'Tamam. Kahvaltı için zeytin de lazım.'],
          ['tio-beto', 'Zeytin de o dükkânda var.'],
          ['paola', 'Teşekkürler. Ne kadar oldu?'],
          ['tio-beto', 'Domates altmış, salatalık on beş. Toplam yetmiş beş lira.'],
          ['paola', 'Buyurun, yüz lira.'],
          ['tio-beto', 'Yirmi beş lira para üstü. Afiyet olsun!']
        ],
        q: [
          { q: 'Hoeveel kost een kilo tomaten?', o: ['30 lira', '13 lira', '60 lira'], at: [1, 2] },
          { q: 'Hoeveel komkommers koopt Ayşe?', o: ['Drie', 'Twee', 'Vijf'], at: [4, 5] },
          { q: 'Waar kan Ayşe kaas kopen?', o: ['In de winkel op de hoek', 'Bij Mehmet', 'Nergens, er is geen kaas'], at: [5, 6] },
          { q: 'Waarvoor heeft Ayşe olijven nodig?', o: ['Voor het ontbijt', 'Voor een salade', 'Voor een feest'], at: [7, 7] },
          { q: 'Hoeveel wisselgeld krijgt Ayşe?', o: ['25 lira', '75 lira', '15 lira'], at: [10, 12] }
        ] },
      { id: 'kedi', lv: ['A2'], t: 'Kayıp kedi', place: '🇹🇷 İzmir', bg: 'calle', cast: ['lupita', 'josue'],
        names: { lupita: 'Zeynep', josue: 'Can' }, voices: { lupita: 'tr-TR-EmelNeural', josue: 'tr-TR-AhmetNeural' },
        nl: 'De kat van Zeynep is weg. Samen met Can zoekt ze in de buurt.',
        lines: [
          ['lupita', 'Can, kedimi gördün mü? Adı Pamuk, beyaz bir kedi.'],
          ['josue', 'Hayır, görmedim. Ne zaman kayboldu?'],
          ['lupita', 'Dün akşam. Pencere açıktı, dışarı çıktı.'],
          ['josue', 'Merak etme, birlikte arayalım. Parka baktın mı?'],
          ['lupita', 'Evet, sabah parka gittim ama orada yoktu.'],
          ['josue', 'Belki fırının arkasındadır. Kediler orada çok oturuyor, çünkü orası sıcak.'],
          ['lupita', 'İyi fikir! Hadi gidelim.'],
          ['josue', 'Bak, şurada bir şey var. Beyaz ama çok küçük.'],
          ['lupita', 'O Pamuk değil, o bir kuş!'],
          ['josue', 'Dur, bir ses var. Çatıda!'],
          ['lupita', 'Pamuk! Orada ne yapıyorsun?'],
          ['josue', 'Galiba inemiyor. Komşudan merdiven isteyelim.'],
          ['lupita', 'Tamam. Sonra sana çay ısmarlıyorum, söz!']
        ],
        q: [
          { q: 'Hoe heet de kat en welke kleur heeft hij?', o: ['Pamuk, wit', 'Pamuk, zwart', 'Can, wit'], at: [0, 0] },
          { q: 'Hoe is de kat ontsnapt?', o: ['Het raam stond open', 'De deur stond open', 'Hij liep mee naar het park'], at: [1, 2] },
          { q: 'Waarom zitten katten graag achter de bakkerij?', o: ['Het is daar warm', 'Er is daar eten', 'Het is daar rustig'], at: [5, 5] },
          { q: 'Wat zien ze eerst?', o: ['Een vogel', 'Een kleine hond', 'Een andere kat'], at: [7, 8] },
          { q: 'Waar zit Pamuk?', o: ['Op het dak', 'In het park', 'Achter de bakkerij'], at: [9, 10] },
          { q: 'Hoe bedankt Zeynep Can?', o: ['Ze trakteert hem op thee', 'Ze geeft hem geld', 'Ze kookt voor hem'], at: [12, 12] }
        ] }
    ],

    /* ---------- Nederlands (nl-es): uitleg en vragen in het Spaans ---------- */
    nl: [
      { id: 'fiets', lv: ['A1'], t: 'Een lekke band', place: '🇳🇱 Utrecht', bg: 'calle', cast: ['sofia', 'mateo'], nv: 'nl-NL-FennaNeural',
        names: { sofia: 'Sanne', mateo: 'Daan' }, voices: { sofia: 'nl-NL-ColetteNeural', mateo: 'nl-NL-MaartenNeural' },
        nl: 'Sanne heeft een lekke band en moet naar haar werk. Buurman Daan helpt.',
        es: 'La bici de Sanne tiene una llanta ponchada y tiene que ir al trabajo. Su vecino Daan la ayuda.',
        lines: [
          ['nar', 'Het is maandagochtend in Utrecht. Sanne moet om negen uur op haar werk zijn.'],
          ['sofia', 'O nee! Mijn fiets heeft een lekke band.'],
          ['mateo', 'Goedemorgen, buurvrouw! Wat is er?'],
          ['sofia', 'Mijn band is lek, en ik moet om negen uur op mijn werk zijn.'],
          ['mateo', 'Neem mijn fiets maar. Ik werk vandaag thuis.'],
          ['sofia', 'Echt? Wat lief! Waar staat hij?'],
          ['mateo', 'In de schuur. Het is de groene fiets. De sleutel zit in het slot.'],
          ['sofia', 'Dank je wel! Ik breng hem vanavond om zes uur terug.'],
          ['mateo', 'Geen probleem. Pas op, de remmen zijn een beetje slap.'],
          ['sofia', 'Oké, ik fiets rustig. En mijn fiets?'],
          ['mateo', 'Die maak ik vanmiddag wel. Ik heb plakspullen.'],
          ['sofia', 'Dan neem ik vanavond appeltaart voor je mee.'],
          ['mateo', 'Afgesproken!']
        ],
        q: [
          { q: 'Wat is er mis met de fiets van Sanne?', o: ['Een lekke band', 'Kapotte remmen', 'Hij is gestolen'], qes: '¿Qué tiene la bici de Sanne?', oes: ['Una llanta ponchada', 'Los frenos rotos', 'Se la robaron'], at: [1, 1] },
          { q: 'Waarom kan Daan zijn fiets uitlenen?', o: ['Hij werkt vandaag thuis', 'Hij heeft twee fietsen', 'Hij gaat met de auto'], qes: '¿Por qué puede Daan prestar su bici?', oes: ['Hoy trabaja en casa', 'Tiene dos bicis', 'Va en carro'], at: [4, 4] },
          { q: 'Welke kleur heeft de fiets van Daan?', o: ['Groen', 'Blauw', 'Zwart'], qes: '¿De qué color es la bici de Daan?', oes: ['Verde', 'Azul', 'Negra'], at: [6, 6] },
          { q: 'Wanneer brengt Sanne de fiets terug?', o: ['Vanavond om zes uur', 'Morgenochtend', 'Om negen uur'], qes: '¿Cuándo devuelve Sanne la bici?', oes: ['Hoy a las seis de la tarde', 'Mañana en la mañana', 'A las nueve'], at: [7, 7] },
          { q: 'Waar moet Sanne op letten?', o: ['De remmen zijn slap', 'De bel doet het niet', 'Het licht is kapot'], qes: '¿Qué debe tener en cuenta Sanne?', oes: ['Los frenos están flojos', 'El timbre no funciona', 'La luz no sirve'], at: [8, 8] },
          { q: 'Wat neemt Sanne vanavond mee?', o: ['Appeltaart', 'Bloemen', 'Plakspullen'], qes: '¿Qué le va a llevar Sanne esta noche?', oes: ['Pay de manzana', 'Flores', 'Parches para la llanta'], at: [10, 11] }
        ] },
      { id: 'huisarts', lv: ['A2'], t: 'Bij de huisarts', place: '🇳🇱 Amsterdam', bg: 'oficina', cast: ['daniel', 'doctora'], nv: 'nl-NL-FennaNeural',
        names: { daniel: 'Tim', doctora: 'Dokter Visser' }, voices: { daniel: 'nl-NL-MaartenNeural', doctora: 'nl-NL-ColetteNeural' },
        nl: 'Tim is al dagen ziek en gaat naar de huisarts.',
        es: 'Tim lleva días enfermo y va al médico de cabecera.',
        lines: [
          ['nar', 'Tim voelt zich al drie dagen niet lekker. Vandaag gaat hij naar de huisarts.'],
          ['doctora', 'Goedemiddag, Tim. Ga zitten. Wat kan ik voor je doen?'],
          ['daniel', 'Ik heb keelpijn en hoofdpijn. En ik ben heel moe.'],
          ['doctora', 'Sinds wanneer heb je die klachten?'],
          ['daniel', 'Sinds zaterdag. Vrijdag was ik nog op een feestje.'],
          ['doctora', 'Heb je ook koorts?'],
          ['daniel', 'Gisteren had ik achtendertig en een half.'],
          ['doctora', 'Even kijken. Doe je mond maar open. Ja, je keel is erg rood.'],
          ['doctora', 'Het is waarschijnlijk een virus. Dan helpen antibiotica niet.'],
          ['daniel', 'Wat moet ik dan doen?'],
          ['doctora', 'Veel water drinken, goed slapen en paracetamol nemen als het nodig is.'],
          ['daniel', 'Mag ik morgen naar mijn werk?'],
          ['doctora', 'Liever niet. Blijf tot donderdag thuis. Is het dan niet beter, bel me dan.']
        ],
        q: [
          { q: 'Wat zijn de klachten van Tim?', o: ['Keelpijn, hoofdpijn en moeheid', 'Buikpijn en koorts', 'Rugpijn'], qes: '¿Qué síntomas tiene Tim?', oes: ['Dolor de garganta, dolor de cabeza y cansancio', 'Dolor de estómago y fiebre', 'Dolor de espalda'], at: [2, 2] },
          { q: 'Sinds wanneer is Tim ziek?', o: ['Sinds zaterdag', 'Sinds vrijdag', 'Sinds gisteren'], qes: '¿Desde cuándo está enfermo Tim?', oes: ['Desde el sábado', 'Desde el viernes', 'Desde ayer'], at: [3, 4] },
          { q: 'Hoe hoog was de koorts gisteren?', o: ['38,5 graden', '39 graden', '37,5 graden'], qes: '¿Cuánta fiebre tenía ayer?', oes: ['38,5 grados', '39 grados', '37,5 grados'], at: [5, 6] },
          { q: 'Waarom krijgt Tim geen antibiotica?', o: ['Het is waarschijnlijk een virus', 'Hij is allergisch', 'Hij is bijna beter'], qes: '¿Por qué no le dan antibióticos?', oes: ['Probablemente es un virus', 'Es alérgico', 'Ya casi está bien'], at: [8, 8] },
          { q: 'Tot wanneer moet Tim thuisblijven?', o: ['Tot donderdag', 'Tot morgen', 'Tot maandag'], qes: '¿Hasta cuándo debe quedarse en casa?', oes: ['Hasta el jueves', 'Hasta mañana', 'Hasta el lunes'], at: [11, 12] }
        ] }
    ]

  };
})(window.SPT = window.SPT || {});
