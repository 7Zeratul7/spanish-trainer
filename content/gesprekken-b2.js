/* Spaans (uitleg in het Nederlands) — oefengesprekken zonder AI voor B2 (js/gesprek.js). Formaat: zie content/gesprekken.js. */
(function (S) {
  'use strict';
  if (S.isCourse && !S.isCourse('es-nl')) return;
  const G = S.GESPREKKEN = S.GESPREKKEN || {};
  Object.assign(G, {
    'b2-01': { who: 'Laura', turns: [
      ['¿Qué harías si te ganaras la lotería?', 'Wat zou je doen als je de loterij won?', [
        ['Si me ganara la lotería, viajaría por toda Sudamérica.', 'Als ik de loterij won, zou ik door heel Zuid-Amerika reizen.'],
        ['Me compraría una casa en la playa.', 'Ik zou een huis aan het strand kopen.'],
        ['Si me ganaría la lotería, viajaría.', '✗ Na «si» nooit de condicional: «si me ganara», daarna «viajaría».']]],
      ['¿Y dejarías de trabajar?', 'En zou je stoppen met werken?', [
        ['No, si tuviera tanto dinero, abriría mi propio negocio.', 'Nee, als ik zoveel geld had, zou ik een eigen zaak beginnen.'],
        ['Sí, si pudiera, no trabajaría nunca más.', 'Ja, als ik kon, zou ik nooit meer werken.'],
        ['No, si tendría dinero, abriría un negocio.', '✗ Na «si» de imperfecto de subjuntivo: «si tuviera».']]],
      ['Yo le daría la mitad a mi familia. ¿Y tú?', 'Ik zou de helft aan mijn familie geven. En jij?', [
        ['Yo también, si ellos lo necesitaran.', 'Ik ook, als zij het nodig hadden.'],
        ['Si fuera rico, ayudaría a una fundación.', 'Als ik rijk was, zou ik een stichting helpen.'],
        ['Si fuera rico, ayudaré a una fundación.', '✗ Bij een hypothese hoort de condicional: «ayudaría».']]]
    ], end: ['¡Bueno, primero hay que comprar el billete!', 'Nou, eerst moeten we een lot kopen!'] },

    'b2-02': { who: 'Joaquín', turns: [
      ['¿Qué te dijo mi mamá ayer?', 'Wat zei mijn moeder gisteren tegen je?', [
        ['Me pidió que trajera las flores.', 'Ze vroeg me de bloemen mee te nemen.'],
        ['Quería que llegara temprano a la iglesia.', 'Ze wilde dat ik vroeg in de kerk was.'],
        ['Me pidió que traiga las flores ayer.', '✗ Hoofdzin in de verleden tijd («pidió»), dus imperfecto de subjuntivo: «que trajera».']]],
      ['¿Y el fotógrafo?', 'En de fotograaf?', [
        ['Me dijo que le avisara cuando llegaran los novios.', 'Hij zei dat ik hem moest waarschuwen als het bruidspaar kwam.'],
        ['Me pidió que no nos moviéramos durante las fotos.', 'Hij vroeg dat we niet zouden bewegen tijdens de foto’s.'],
        ['Me dijo que le avisaba.', '✗ «Decir que» als opdracht vraagt de subjuntivo: «que le avisara».']]],
      ['¡Gracias por ayudarme tanto, hermano!', 'Bedankt dat je me zo helpt, broer!', [
        ['Con gusto. Tu mamá quería que todo fuera perfecto.', 'Graag. Je moeder wilde dat alles perfect was.'],
        ['De nada. Me alegró que me lo pidieras.', 'Graag gedaan. Ik was blij dat je het me vroeg.'],
        ['De nada. Me alegró que me lo pidas.', '✗ Na een verleden tijd («alegró») volgt «pidieras».']]]
    ], end: ['¡Va a ser la mejor boda de Lima!', 'Het wordt de beste bruiloft van Lima!'] },

    'b2-03': { who: 'Facu', turns: [
      ['¿Vos sos de Holanda, no? ¿Qué hacés en Buenos Aires?', 'Jij komt uit Nederland, toch? Wat doe je in Buenos Aires?', [
        ['Sí, soy de Holanda. Estoy de vacaciones. ¿Y vos?', 'Ja, ik kom uit Nederland. Ik ben op vakantie. En jij?'],
        ['Estudio español. ¿Vos sabés dónde hay una buena escuela?', 'Ik studeer Spaans. Weet jij waar een goede school is?'],
        ['Estoy de vacaciones. ¿Y vos sabes?', '✗ Bij «vos» krijgt het werkwoord de klemtoon op het eind: «vos sabés».']]],
      ['¿Querés probar un submarino? Es leche con chocolate.', 'Wil je een submarino proberen? Melk met chocolade.', [
        ['¡Dale! ¿Vos qué tomás?', 'Goed! Wat neem jij?'],
        ['Sí, quiero uno. ¿Vos querés otro café?', 'Ja, ik wil er een. Wil jij nog een koffie?'],
        ['¡Dale! ¿Vos qué tomas?', '✗ Met «vos»: «tomás», met accent op de laatste lettergreep.']]],
      ['Che, ¿y qué pensás de Buenos Aires?', 'Hé, en wat vind je van Buenos Aires?', [
        ['Me encanta. Vos tenés mucha suerte de vivir acá.', 'Ik vind het geweldig. Jij hebt veel geluk dat je hier woont.'],
        ['Es hermosa. ¿Vos sos de Palermo?', 'Het is prachtig. Ben jij uit Palermo?'],
        ['Me encanta. Vos tienes mucha suerte.', '✗ Met «vos» verdwijnt de klinkerwisseling: «vos tenés», niet «tienes».']]]
    ], end: ['¡Bárbaro! Vení, te muestro el barrio.', 'Top! Kom, ik laat je de wijk zien.'] },

    'b2-04': { who: 'Catalina', turns: [
      ['¿Te arrepientes de algo?', 'Heb je ergens spijt van?', [
        ['Si hubiera estudiado más, habría encontrado otro trabajo.', 'Als ik meer gestudeerd had, had ik ander werk gevonden.'],
        ['Sí, si hubiera aprendido español antes, habría viajado más.', 'Ja, als ik eerder Spaans had geleerd, had ik meer gereisd.'],
        ['Si habría estudiado más, habría encontrado otro trabajo.', '✗ Na «si» nooit «habría»: gebruik «si hubiera estudiado».']]],
      ['Yo, si no me hubiera ido a Santiago, no te habría conocido.', 'Als ik niet naar Santiago was gegaan, had ik je niet leren kennen.', [
        ['¡Qué bueno que te fuiste, entonces!', 'Wat goed dat je gegaan bent, dan!'],
        ['Es verdad. Y si yo no hubiera venido, tampoco.', 'Klopt. En als ik niet gekomen was, ook niet.'],
        ['Y si yo no habría venido, tampoco.', '✗ Na «si»: «hubiera venido».']]],
      ['¿Qué habrías hecho distinto?', 'Wat had je anders gedaan?', [
        ['Habría pasado más tiempo con mis abuelos.', 'Ik had meer tijd met mijn grootouders doorgebracht.'],
        ['Nada. Todo me trajo hasta aquí.', 'Niets. Alles heeft me hier gebracht.'],
        ['Hubiera pasado más tiempo con mis abuelos.', 'Goed! «Hubiera» mag ook in de hoofdzin; «habría» is gebruikelijker in geschreven taal.']]]
    ], end: ['Bonita respuesta. ¿Otra empanada?', 'Mooi antwoord. Nog een empanada?'] },

    'b2-05': { who: 'el guía Ricardo', turns: [
      ['¿Sabe usted quién construyó el canal?', 'Weet u wie het kanaal gebouwd heeft?', [
        ['Fue construido por Estados Unidos, ¿no?', 'Het werd door de Verenigde Staten gebouwd, toch?'],
        ['Creo que fue empezado por los franceses.', 'Ik denk dat het door de Fransen werd begonnen.'],
        ['Fue construida por Estados Unidos.', '✗ «El canal» is mannelijk: «fue construido».']]],
      ['Exacto. Fue inaugurado en 1914. ¿Y cuándo fue devuelto a Panamá?', 'Precies. Het werd in 1914 geopend. En wanneer werd het teruggegeven aan Panama?', [
        ['Fue devuelto en 1999.', 'Het werd in 1999 teruggegeven.'],
        ['Creo que fue entregado en el año 2000.', 'Ik denk dat het in 2000 werd overgedragen.'],
        ['Fue devolvido en 1999.', '✗ Uitzondering: «devolver» heeft deelwoord «devuelto».']]],
      ['Oiga, ¿y su gorra?', 'Hé, en uw pet?', [
        ['¡Ay, se me cayó al agua!', 'Oei, hij is in het water gevallen!'],
        ['¡Se me olvidó en el bus!', 'Ik ben hem in de bus vergeten!'],
        ['¡Ay, me cayó al agua!', '✗ Per ongeluk iets laten vallen: «se me cayó». Zonder «se» zeg je dat ík in het water viel.']]]
    ], end: ['¡No se preocupe, aquí venden gorras del canal!', 'Geen zorgen, hier verkopen ze petten van het kanaal!'] },

    'b2-06': { who: 'el colmadero', turns: [
      ['¿Qué tú quieres, mi pana?', 'Wat wil je, maat?', [
        ['Una botella de agua, por favor. ¿Y cómo llego al Malecón?', 'Een fles water, alstublieft. En hoe kom ik bij de boulevard?'],
        ['Una cerveza fría, por favor.', 'Een koud biertje, alstublieft.'],
        ['¿Qué quieres tú?', '✗ Hij vroeg wat jíj wilt. «¿Qué tú quieres?» is Caribisch Spaans: het onderwerp staat er vóór het werkwoord.']]],
      ['Coge la guagua en la esquina y te bajas en la Máximo Gómez.', 'Neem de bus op de hoek en stap uit bij de Máximo Gómez.', [
        ['Perdón, ¿qué es una guagua?', 'Sorry, wat is een guagua?'],
        ['¿La guagua? ¿Es el autobús?', 'De guagua? Is dat de bus?'],
        ['¿Coger? ¿Eso no es una mala palabra?', 'In Mexico en Argentinië is «coger» grof, maar in het Caribisch gebied gewoon «nemen». Goede vraag!']]],
      ['Sí, la guagua es el autobús. ¡Está chévere el día!', 'Ja, de guagua is de bus. Mooi weer vandaag!', [
        ['¡Sí, qué calor! ¿Cuánto le debo?', 'Ja, wat warm! Hoeveel ben ik u schuldig?'],
        ['Gracias, mi pana. ¿Cuánto es?', 'Bedankt, maat. Hoeveel is het?'],
        ['¿Cuánto te debo yo a ti a usted?', '✗ Kies één aanspreekvorm: «¿Cuánto le debo?» (beleefd) of «¿Cuánto te debo?».']]]
    ], end: ['Cincuenta pesos. ¡Disfruta el Malecón!', 'Vijftig peso. Geniet van de boulevard!'] },

    'b2-07': { who: 'la directora Morales', turns: [
      ['Buenos días. ¿Podría presentarse brevemente?', 'Goedemorgen. Zou u zich kort kunnen voorstellen?', [
        ['Con mucho gusto. Me llamo {me} y soy profesor de idiomas.', 'Graag. Ik heet {me} en ik ben taaldocent.'],
        ['Claro. Tengo cinco años de experiencia en la enseñanza.', 'Natuurlijk. Ik heb vijf jaar ervaring in het onderwijs.'],
        ['Hola, ¿qué tal? Pues mira, soy {me}.', '✗ Te informeel voor een sollicitatie. Gebruik «usted» en een beleefde opening.']]],
      ['¿Por qué le interesa trabajar en nuestra escuela?', 'Waarom wilt u bij onze school werken?', [
        ['Me interesa mucho su método y quisiera crecer profesionalmente.', 'Uw methode interesseert me zeer en ik zou graag professioneel groeien.'],
        ['Su escuela tiene muy buena reputación.', 'Uw school heeft een uitstekende reputatie.'],
        ['Porque necesito plata.', '✗ Eerlijk, maar te informeel en ongelukkig in een sollicitatiegesprek.']]],
      ['¿Tiene alguna pregunta?', 'Heeft u nog vragen?', [
        ['Sí, ¿podría decirme cuál sería el horario?', 'Ja, zou u me kunnen vertellen wat de werktijden zouden zijn?'],
        ['Quisiera saber cuándo empezaría.', 'Ik zou graag willen weten wanneer ik zou beginnen.'],
        ['¿Puedes decirme el horario?', '✗ Blijf bij «usted» en beleefd: «¿Podría decirme…?».']]],
      ['Le enviaremos una respuesta esta semana.', 'We sturen u deze week een antwoord.', [
        ['Le agradecería que me escribiera por correo.', 'Ik zou het op prijs stellen als u me mailt.'],
        ['Muchas gracias por su tiempo.', 'Hartelijk dank voor uw tijd.'],
        ['Le agradecería que me escribe.', '✗ Na «le agradecería que» volgt de imperfecto de subjuntivo: «escribiera».']]]
    ], end: ['Con gusto. Que tenga buen día.', 'Graag. Nog een fijne dag.'] },

    'b2-08': { who: 'Catalina', turns: [
      ['Dicen que va a llover mañana. Mejor no vamos.', 'Ze zeggen dat het morgen gaat regenen. We gaan maar niet.', [
        ['Aunque llueva, vamos. ¡Tenemos buenas chaquetas!', 'Ook al regent het, we gaan. We hebben goede jassen!'],
        ['A pesar del pronóstico, el paisaje vale la pena.', 'Ondanks de voorspelling is het landschap de moeite waard.'],
        ['Aunque llueve, vamos.', '✗ Een onzekere situatie in de toekomst: «aunque llueva» (subjuntivo). «Aunque llueve» = het regent nu echt.']]],
      ['Pero hace mucho frío arriba.', 'Maar het is erg koud boven.', [
        ['Aunque haga frío, la vista es increíble.', 'Ook al is het koud, het uitzicht is geweldig.'],
        ['Llevamos un termo con café. ¡Aunque sea por eso!', 'We nemen een thermosfles koffie mee. Al was het maar daarom!'],
        ['Aunque hace frío mañana, vamos.', '✗ Over morgen (onzeker) gebruik je «aunque haga».']]],
      ['Bueno… ¿y si me canso?', 'Oké… en als ik moe word?', [
        ['Descansamos todas las veces que quieras.', 'We rusten zo vaak als je wilt.'],
        ['A pesar de que estés cansada, vas a llegar. ¡Eres fuerte!', 'Ook al ben je moe, je komt er. Je bent sterk!'],
        ['Descansamos todas las veces que quieres.', 'Kan, maar met een open toekomst («hoe vaak je ook wilt») klinkt «quieras» natuurlijker.']]]
    ], end: ['Ya, me convenciste. ¡Vamos!', 'Oké, je hebt me overtuigd. We gaan!'] },

    'b2-09': { who: 'Rocío', turns: [
      ['Ya son las ocho y Martín no llega. ¿Dónde estará?', 'Het is al acht uur en Martín komt niet. Waar zou hij zijn?', [
        ['Estará en el tráfico.', 'Hij zal wel in de file staan.'],
        ['A lo mejor se quedó dormido.', 'Misschien is hij in slaap gevallen.'],
        ['Estaría en el tráfico.', '✗ Een vermoeden over nú gaat met de futuro: «estará». «Estaría» is een vermoeden over het verleden.']]],
      ['No contesta el teléfono.', 'Hij neemt zijn telefoon niet op.', [
        ['Se le habrá acabado la batería.', 'Zijn batterij zal wel leeg zijn.'],
        ['Habrá olvidado el celular en casa.', 'Hij zal zijn mobiel thuis vergeten zijn.'],
        ['Habrá olvidó el celular.', '✗ «Habrá» + voltooid deelwoord: «habrá olvidado».']]],
      ['¿Y si le pasó algo?', 'En als hem iets is overkomen?', [
        ['Tranquila, seguro que ya viene.', 'Rustig, hij komt vast al.'],
        ['A lo mejor ya está en camino.', 'Misschien is hij al onderweg.'],
        ['A lo mejor esté en camino.', '✗ Na «a lo mejor» volgt altijd de indicativo: «a lo mejor está».']]]
    ], end: ['¡Mira, ahí viene corriendo!', 'Kijk, daar komt hij aanrennen!'] },

    'b2-10': { who: 'Valeria', turns: [
      ['Bienvenido a la isla. ¿Qué quieres saber?', 'Welkom op het eiland. Wat wil je weten?', [
        ['¿Cuál es la isla en la que viven las tortugas gigantes?', 'Op welk eiland leven de reuzenschildpadden?'],
        ['¿Quién es la persona con quien trabajas aquí?', 'Wie is de persoon met wie je hier werkt?'],
        ['¿Cuál es la isla que viven las tortugas?', '✗ Bij een voorzetsel hoort «en la que»: «la isla en la que viven…».']]],
      ['Las tortugas viven en Santa Cruz. ¿Ves ese pájaro azul?', 'De schildpadden leven op Santa Cruz. Zie je die blauwe vogel?', [
        ['¿Es el piquero del que hablaste?', 'Is dat de jan-van-gent waar je het over had?'],
        ['¡Qué bonito! ¿Es el animal por el que viene la gente?', 'Wat mooi! Is dat het dier waarvoor de mensen komen?'],
        ['¿Es el piquero que hablaste?', '✗ «Hablar de», dus «del que hablaste».']]],
      ['Sí. ¿Tienes alguna otra pregunta?', 'Ja. Heb je nog een vraag?', [
        ['¿Hay alguien a quien pueda preguntar por las excursiones?', 'Is er iemand aan wie ik kan vragen naar de excursies?'],
        ['¿Cuál es la playa a la que vamos mañana?', 'Naar welk strand gaan we morgen?'],
        ['¿Hay alguien que pueda preguntar?', '✗ Jij vraagt áán iemand: «a quien pueda preguntar».']]]
    ], end: ['Claro, pregúntale a Diego, el guía con quien vamos mañana.', 'Natuurlijk, vraag het aan Diego, de gids met wie we morgen gaan.'] },

    'b2-11': { who: 'Wara', turns: [
      ['¿Cuánto tiempo llevas viajando?', 'Hoe lang reis je al?', [
        ['Llevo tres semanas viajando por Bolivia.', 'Ik reis al drie weken door Bolivia.'],
        ['Llevo un mes viajando por Sudamérica.', 'Ik reis al een maand door Zuid-Amerika.'],
        ['Llevo viajar tres semanas.', '✗ «Llevar» + tijd + gerundio: «llevo tres semanas viajando».']]],
      ['¿Y cuánto llevas aprendiendo español?', 'En hoe lang leer je al Spaans?', [
        ['Llevo dos años estudiándolo.', 'Ik leer het al twee jaar.'],
        ['Llevo poco, pero sigo practicando todos los días.', 'Nog niet lang, maar ik blijf elke dag oefenen.'],
        ['Llevo dos años que estudio.', '✗ Zeg: «llevo dos años estudiando» of «hace dos años que estudio».']]],
      ['¿Y tú, Wara, cuánto llevas trabajando de guía?', 'En jij, Wara, hoe lang werk je al als gids?', [
        ['¿Sigues trabajando aquí en invierno?', 'Blijf je hier ’s winters ook werken?'],
        ['¿Te gusta? ¿Piensas seguir haciéndolo?', 'Vind je het leuk? Wil je ermee doorgaan?'],
        ['¿Sigues trabajar aquí en invierno?', '✗ «Seguir» + gerundio: «sigues trabajando».']]],
      ['Diez años. Mira, el sol está a punto de ponerse.', 'Tien jaar. Kijk, de zon gaat bijna onder.', [
        ['¡Qué bonito! Estoy a punto de llorar.', 'Wat mooi! Ik moet bijna huilen.'],
        ['¡Rápido, una foto!', 'Snel, een foto!'],
        ['¡Estoy a punto llorar!', '✗ «A punto de» + infinitief: «estoy a punto de llorar».']]]
    ], end: ['Es el lugar más lindo del mundo.', 'Het is de mooiste plek ter wereld.'] },

    'b2-12': { who: 'doña Ramona', turns: [
      ['¿Qué tipo de pieza busca?', 'Wat voor kamer zoekt u?', [
        ['Busco una pieza que tenga ventana y que no sea muy cara.', 'Ik zoek een kamer met een raam die niet te duur is.'],
        ['Necesito algo que esté cerca del centro.', 'Ik heb iets nodig dat dicht bij het centrum is.'],
        ['Busco una pieza que tiene ventana.', '✗ Je zoekt iets wat misschien niet bestaat: subjuntivo, «que tenga».']]],
      ['Esta tiene ventana al patio. ¿Algo más?', 'Deze heeft een raam aan de patio. Nog iets?', [
        ['¿Hay alguien en la casa que hable inglés?', 'Is er iemand in huis die Engels spreekt?'],
        ['¿Hay algún supermercado que abra los domingos?', 'Is er een supermarkt die op zondag open is?'],
        ['¿Hay alguien que habla inglés?', '✗ Bij een vraag naar iets onbekends: subjuntivo, «que hable».']]],
      ['No hay nadie que hable inglés, pero mi hijo habla un poco.', 'Er is niemand die Engels spreekt, maar mijn zoon een beetje.', [
        ['No importa. ¿Cuáles son las reglas de la casa?', 'Geeft niet. Wat zijn de huisregels?'],
        ['Perfecto, así practico español.', 'Perfect, dan oefen ik Spaans.'],
        ['No importa. ¿Qué son las reglas?', '✗ Gebruik «cuáles» voor een keuze uit meerdere: «¿Cuáles son las reglas?».']]]
    ], end: ['Sencillas: nada de ruido después de las diez. ¡Y tereré los domingos!', 'Eenvoudig: geen lawaai na tienen. En tereré op zondag!'] },

    'b2-13': { who: 'Mariela', turns: [
      ['¿Te enteraste? El alcalde dijo que arreglarían la plaza.', 'Heb je het gehoord? De burgemeester zei dat ze het plein zouden opknappen.', [
        ['Sí, y según el periódico, empiezan la próxima semana.', 'Ja, en volgens de krant beginnen ze volgende week.'],
        ['¿En serio? Al parecer va a haber un concierto también.', 'Echt? Blijkbaar komt er ook een concert.'],
        ['Sí, dijo que arreglarán la plaza.', 'Begrijpelijk, maar in de indirecte rede in het verleden is «arreglarían» de norm.']]],
      ['¿Y tú qué escuchaste?', 'En wat heb jij gehoord?', [
        ['Mi vecina me contó que abrirían una arepera nueva.', 'Mijn buurvrouw vertelde dat er een nieuwe arepazaak zou openen.'],
        ['El dueño de la panadería dijo que se jubilaba.', 'De eigenaar van de bakkerij zei dat hij met pensioen ging.'],
        ['Mi vecina me contó que abrirá una arepera ayer.', '✗ «Ayer» hoort bij het vertellen: «ayer me contó que abrirían».']]],
      ['¡Qué noticia! ¿Cuándo?', 'Wat een nieuws! Wanneer?', [
        ['Según ella, el sábado.', 'Volgens haar zaterdag.'],
        ['Al parecer, este fin de semana.', 'Blijkbaar dit weekend.'],
        ['Según a ella, el sábado.', '✗ «Según» heeft geen «a» nodig: «según ella».']]]
    ], end: ['¡Lo digo en la radio esta tarde!', 'Dat zeg ik vanmiddag op de radio!'] },

    'b2-14': { who: 'Suyapa', turns: [
      ['Antes de que salgas, ¿qué quieres tener listo?', 'Wat wil je klaar hebben voordat je vertrekt?', [
        ['Espero que el hotel ya haya confirmado la reserva.', 'Ik hoop dat het hotel de reservering al bevestigd heeft.'],
        ['Ojalá que hayan arreglado el bus.', 'Hopelijk hebben ze de bus gerepareerd.'],
        ['Espero que el hotel ya ha confirmado.', '✗ Na «espero que» de subjuntivo: «haya confirmado».']]],
      ['¿Y para el fin de semana?', 'En tegen het weekend?', [
        ['Para el sábado habré visitado las ruinas.', 'Tegen zaterdag zal ik de ruïnes bezocht hebben.'],
        ['Para entonces habré llegado a la Ceiba.', 'Tegen die tijd zal ik in La Ceiba aangekomen zijn.'],
        ['Para el sábado habrá visitado las ruinas.', '✗ Met «yo»: «habré». «Habrá» is hij/zij/u.']]],
      ['¿Me escribes cuando hayas llegado?', 'Stuur je me een bericht als je aangekomen bent?', [
        ['Claro, te escribo en cuanto haya llegado.', 'Natuurlijk, ik schrijf je zodra ik aangekomen ben.'],
        ['Cuando haya llegado al hotel, te mando una foto.', 'Als ik in het hotel ben, stuur ik je een foto.'],
        ['Claro, te escribo cuando he llegado.', '✗ «Cuando» over de toekomst: «cuando haya llegado».']]]
    ], end: ['¡Buen viaje, catracho honorario!', 'Goede reis, ere-Hondurees!'] },

    'b2-15': { who: 'Norlan', turns: [
      ['Mañana salimos temprano. ¿Te parece a las cinco?', 'Morgen vertrekken we vroeg. Is vijf uur goed?', [
        ['Sí. En cuanto me despierte, te aviso.', 'Ja. Zodra ik wakker ben, laat ik het je weten.'],
        ['Perfecto, a no ser que llueva mucho.', 'Perfect, tenzij het hard regent.'],
        ['Sí. En cuanto me despierto, te aviso.', '✗ «En cuanto» over de toekomst: «en cuanto me despierte».']]],
      ['¿Hasta dónde quieres subir?', 'Tot waar wil je klimmen?', [
        ['Hasta la cima, a menos que haya mucha neblina.', 'Tot de top, tenzij er veel mist is.'],
        ['Hasta donde pueda.', 'Zo ver als ik kan.'],
        ['Hasta la cima, a menos que hay neblina.', '✗ «A menos que» vraagt altijd de subjuntivo: «haya».']]],
      ['Lleva una chaqueta, por si hace frío arriba.', 'Neem een jas mee, voor het geval het boven koud is.', [
        ['Bueno, y llevo agua por si acaso.', 'Goed, en ik neem water mee voor de zekerheid.'],
        ['Claro. ¿Llevo también algo de comer?', 'Natuurlijk. Neem ik ook iets te eten mee?'],
        ['Bueno, por si haga frío.', '✗ Uitzondering: na «por si» volgt de indicativo, niet de subjuntivo: «por si hace frío».']]]
    ], end: ['Perfecto. ¡Nos vemos a las cinco, chele!', 'Perfect. Tot vijf uur, blondje!'] },

    'b2-16': { who: 'Nico', turns: [
      ['Yo creo que el fútbol es más importante que la cultura.', 'Ik vind voetbal belangrijker dan cultuur.', [
        ['No es que no me guste el fútbol, pero la cultura nos une más.', 'Het is niet dat ik voetbal niet leuk vind, maar cultuur verbindt ons meer.'],
        ['No estoy de acuerdo: los museos educan a la gente.', 'Ik ben het niet eens: musea voeden mensen op.'],
        ['No es que no me gusta el fútbol.', '✗ «No es que» vraagt de subjuntivo: «no es que no me guste».']]],
      ['Pero el fútbol une a millones de personas.', 'Maar voetbal verbindt miljoenen mensen.', [
        ['En eso tenés razón, pero también divide mucho.', 'Daar heb je gelijk in, maar het verdeelt ook veel.'],
        ['Es cierto, aunque la música también lo hace.', 'Dat klopt, al doet muziek dat ook.'],
        ['En eso tenés razón, sin embargo es tonto.', '✗ Beleefd debatteren: geef deels gelijk zonder de ander af te kraken.']]],
      ['Bueno, ¿y tu conclusión?', 'Goed, en je conclusie?', [
        ['Que los dos son importantes, pero la cultura dura más.', 'Dat beide belangrijk zijn, maar cultuur langer blijft.'],
        ['No es que el fútbol sea malo, es que no lo es todo.', 'Het is niet dat voetbal slecht is, het is dat het niet alles is.'],
        ['No es que el fútbol es malo.', '✗ Ook hier: «no es que… sea».']]]
    ], end: ['Te gané el debate, pero te invito el café.', 'Ik heb het debat gewonnen, maar ik trakteer op koffie.'] },

    'b2-17': { who: 'Yesenia', turns: [
      ['¿Con qué sueñas?', 'Waar droom je van?', [
        ['Sueño con vivir cerca del mar.', 'Ik droom ervan aan zee te wonen.'],
        ['Sueño con hablar español perfectamente.', 'Ik droom ervan perfect Spaans te spreken.'],
        ['Sueño de vivir cerca del mar.', '✗ «Soñar con» (dromen van), niet «de».']]],
      ['¿Y te atreves a surfear la ola grande?', 'En durf je de grote golf te surfen?', [
        ['Todavía no me atrevo a hacerlo.', 'Ik durf het nog niet.'],
        ['¡Sí! Me atrevo a todo.', 'Ja! Ik durf alles.'],
        ['No me atrevo de hacerlo.', '✗ «Atreverse a» + infinitief.']]],
      ['Tranquilo, puedes contar conmigo.', 'Rustig, je kunt op mij rekenen.', [
        ['Gracias, cuento contigo.', 'Dank je, ik reken op je.'],
        ['¡Confío en ti!', 'Ik vertrouw op je!'],
        ['Gracias, cuento en ti.', '✗ «Contar con» (rekenen op): «cuento contigo».']]]
    ], end: ['¡Vamos al agua!', 'Het water in!'] },

    'b2-18': { who: 'doña Flor', turns: [
      ['¿Le sirvo un cafecito?', 'Mag ik u een kopje koffie inschenken?', [
        ['Sí, muchísimas gracias, doña Flor.', 'Ja, hartelijk bedankt, doña Flor.'],
        ['Con mucho gusto, solo un poquito.', 'Graag, maar een klein beetje.'],
        ['Sí, dame café.', '✗ Te kortaf tegenover een oudere gastvrouw. Gebruik «usted» en «muchas gracias».']]],
      ['Este café es de nuestra finca. ¿Qué tal?', 'Deze koffie komt van onze finca. Hoe is hij?', [
        ['¡Está riquísimo! ¿Cómo lo preparan?', 'Hij is overheerlijk! Hoe maken jullie hem?'],
        ['Buenísimo. ¿Lo secan al sol?', 'Superlekker. Drogen jullie hem in de zon?'],
        ['¡Está muy riquísimo!', '✗ «-ísimo» betekent al «heel»: «muy» erbij is dubbel.']]],
      ['Sí, lo secamos al sol unos días. ¿Quiere un pancito?', 'Ja, we drogen hem een paar dagen in de zon. Wilt u een broodje?', [
        ['Bueno, un pedacito nada más.', 'Goed, alleen een klein stukje.'],
        ['¡Qué amable! Un poquitito.', 'Wat vriendelijk! Een heel klein beetje.'],
        ['Bueno, un pedazito.', '✗ Spelling: het verkleinwoord van «pedazo» is «pedacito» (z → c voor i).']]]
    ], end: ['¡Pura vida! Lleve un paquetito para su casa.', 'Pura vida! Neem een pakje mee naar huis.'] },

    'b2-19': { who: 'Ana Lucía', turns: [
      ['¿Qué es lo mejor del viaje hasta ahora?', 'Wat is tot nu toe het beste van de reis?', [
        ['Lo mejor es la gente, tan amable.', 'Het beste zijn de mensen, zo vriendelijk.'],
        ['Lo más bonito fue el amanecer en el lago.', 'Het mooiste was de zonsopkomst bij het meer.'],
        ['El mejor es la gente.', '✗ Als idee («het beste») gebruik je «lo mejor».']]],
      ['¿Y lo peor?', 'En het ergste?', [
        ['Lo de las lanchas: ¡siempre llegan tarde!', 'Dat gedoe met de bootjes: ze komen altijd te laat!'],
        ['Lo malo es que me picaron los zancudos.', 'Het vervelende is dat de muggen me gestoken hebben.'],
        ['Lo de que las lanchas llegan tarde.', 'Begrijpelijk, maar «lo de las lanchas» is korter en natuurlijker.']]],
      ['¿Y qué es lo que más vas a extrañar?', 'En wat ga je het meest missen?', [
        ['Lo que más voy a extrañar es el silencio.', 'Wat ik het meest zal missen is de stilte.'],
        ['¡Las tortillas de tu abuela, sin duda!', 'De tortilla’s van je oma, zonder twijfel!'],
        ['Que más voy a extrañar es el silencio.', '✗ «Wat» als «datgene wat» is «lo que».']]]
    ], end: ['¡Ay, qué lindo! Aquí siempre tienes tu casa.', 'Ach, wat lief! Hier heb je altijd een thuis.'] },

    'b2-20': { who: 'Sofía', turns: [
      ['¡Cuéntame tu mejor historia del viaje!', 'Vertel me je beste verhaal van de reis!', [
        ['Resulta que me perdí en Chichén Itzá y terminé en una boda maya.', 'Het zit zo: ik verdwaalde in Chichén Itzá en belandde op een Mayabruiloft.'],
        ['Un día iba en bus cuando de repente se subió un mariachi.', 'Op een dag zat ik in de bus toen er ineens een mariachi instapte.'],
        ['Un día fui en bus cuando subía un mariachi.', '✗ Andersom: achtergrond «iba», gebeurtenis «se subió».']]],
      ['¿En serio? ¿Y qué pasó?', 'Echt? En wat gebeurde er?', [
        ['Al final me invitaron a bailar toda la noche.', 'Uiteindelijk nodigden ze me uit de hele nacht te dansen.'],
        ['Total, que acabé cantando con ellos.', 'Kortom, ik eindigde met hen mee te zingen.'],
        ['Al final me invitaban a bailar.', '✗ De afloop is één gebeurtenis: «me invitaron».']]],
      ['A mí una vez se me escapó un perro en el aeropuerto…', 'Bij mij ontsnapte een keer een hond op het vliegveld…', [
        ['¡No me digas! ¿Y lo encontraste?', 'Echt niet! En vond je hem terug?'],
        ['¡Qué fuerte! ¿Qué hiciste?', 'Wat heftig! Wat deed je?'],
        ['¡No me dices!', '✗ Het is een vaste uitdrukking met de subjuntivo: «¡No me digas!».']]]
    ], end: ['Sí, ¡estaba en la cafetería comiéndose un sándwich!', 'Ja, hij zat in het café een broodje te eten!'] }
  });
})(window.SPT);
