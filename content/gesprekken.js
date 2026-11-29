/* Spaans (uitleg in het Nederlands) — oefengesprekken zonder AI (js/gesprek.js), één per unit met een rollenspel.
   Optie [tekst, vertaling] = goed; [tekst, '✗ uitleg'] = fout of onhandig. {me} = je voornaam.
   Latijns-Amerikaans Spaans (ustedes, regionale woorden). Uitzonderingen altijd als «Uitzondering» benoemen, met de reden. */
(function (S) {
  'use strict';
  if (S.isCourse && !S.isCourse('es-nl')) return;
  const G = S.GESPREKKEN = S.GESPREKKEN || {};
  Object.assign(G, {
    /* ───────── A1 ───────── */
    'a1-01': { who: 'Camila', turns: [
      ['¡Hola! Soy Camila. ¿Cómo te llamas?', 'Hoi! Ik ben Camila. Hoe heet je?', [
        ['¡Hola, Camila! Me llamo {me}.', 'Hoi Camila! Ik heet {me}.'],
        ['Mucho gusto. Soy {me}.', 'Aangenaam. Ik ben {me}.'],
        ['Me llamo es {me}.', '✗ «Me llamo» betekent al «ik heet». «Es» erachter is dubbel: zeg «Me llamo {me}» of «Mi nombre es {me}».']]],
      ['¡Mucho gusto! ¿De dónde eres?', 'Aangenaam! Waar kom je vandaan?', [
        ['Soy de Holanda. ¿Y tú?', 'Ik kom uit Nederland. En jij?'],
        ['Soy de los Países Bajos, de Utrecht.', 'Ik kom uit Nederland, uit Utrecht.'],
        ['Estoy de Holanda.', '✗ Herkomst gaat altijd met «ser»: «Soy de…». «Estar» is voor waar je nu bent.']]],
      ['Yo soy de aquí, de Bogotá. ¿Hablas español?', 'Ik kom van hier, uit Bogotá. Spreek je Spaans?', [
        ['Un poco. Estoy aprendiendo.', 'Een beetje. Ik ben het aan het leren.'],
        ['Sí, un poquito.', 'Ja, een klein beetje.'],
        ['Sí, hablo un poco español.', '✗ Bijna: het is «un poco de español» of «hablo español un poco».']]],
      ['¡Qué bien! ¿Cómo estás hoy?', 'Wat goed! Hoe gaat het vandaag?', [
        ['Muy bien, gracias. ¿Y tú?', 'Heel goed, dank je. En met jou?'],
        ['Bien, un poco cansado.', 'Goed, een beetje moe.'],
        ['Soy bien, gracias.', '✗ Hoe je je voelt gaat met «estar»: «Estoy bien». Of kort: «Bien, gracias».']]]
    ], end: ['¡Bienvenido a la oficina! Nos vemos en el almuerzo.', 'Welkom op kantoor! We zien elkaar bij de lunch.'] },

    'a1-02': { who: 'Andrés', turns: [
      ['¡Hola! Soy Andrés. ¿A qué te dedicas?', 'Hoi! Ik ben Andrés. Wat doe je voor werk?', [
        ['Soy profesor. ¿Y tú?', 'Ik ben leraar. En jij?'],
        ['Trabajo en una oficina.', 'Ik werk op een kantoor.'],
        ['Soy un profesor.', '✗ Bij een beroep na «ser» laat je «un/una» weg: «Soy profesor». Anders dan in het Nederlands en Engels.']]],
      ['Yo soy ingeniero. ¿Y de dónde eres?', 'Ik ben ingenieur. En waar kom je vandaan?', [
        ['Soy holandés, de Ámsterdam.', 'Ik ben Nederlander, uit Amsterdam.'],
        ['Soy de Holanda, pero vivo en Lima.', 'Ik kom uit Nederland, maar ik woon in Lima.'],
        ['Soy Holandés.', '✗ Nationaliteiten schrijf je in het Spaans met een kleine letter: «holandés».']]],
      ['¿Y qué idiomas hablas?', 'En welke talen spreek je?', [
        ['Hablo neerlandés, inglés y un poco de español.', 'Ik spreek Nederlands, Engels en een beetje Spaans.'],
        ['Hablo tres idiomas.', 'Ik spreek drie talen.'],
        ['Hablo neerlandés, inglés y español un poco de.', '✗ Zeg «un poco de español» (een beetje Spaans), met «de» vóór het woord.']]],
      ['¡Qué interesante! ¿Trabajas aquí en Lima?', 'Interessant! Werk je hier in Lima?', [
        ['No, estoy de vacaciones.', 'Nee, ik ben op vakantie.'],
        ['Sí, trabajo en un hotel en Miraflores.', 'Ja, ik werk in een hotel in Miraflores.'],
        ['No, soy de vacaciones.', '✗ «Op vakantie zijn» is een toestand: «estoy de vacaciones».']]]
    ], end: ['¡Bienvenido a Lima! Te presento a mis amigos.', 'Welkom in Lima! Ik stel je voor aan mijn vrienden.'] },

    'a1-03': { who: 'doña Rosa', turns: [
      ['Mijo, cuénteme, ¿tiene hermanos?', 'Jongen, vertel eens, heb je broers of zussen?', [
        ['Sí, tengo un hermano y una hermana.', 'Ja, ik heb een broer en een zus.'],
        ['No, soy hijo único.', 'Nee, ik ben enig kind.'],
        ['Sí, tengo dos hermanas mayores y un hermano menor.', 'Ja, ik heb twee oudere zussen en een jongere broer.']]],
      ['¿Y cómo se llaman?', 'En hoe heten ze?', [
        ['Mi hermano se llama Tom y mi hermana se llama Eva.', 'Mijn broer heet Tom en mijn zus heet Eva.'],
        ['Se llaman Tom y Eva.', 'Ze heten Tom en Eva.'],
        ['Mis hermano se llama Tom.', '✗ «Mi» hoort bij één persoon, «mis» bij meer: «mi hermano», «mis hermanos».']]],
      ['¿Cuántos años tiene su hermano?', 'Hoe oud is je broer?', [
        ['Tiene veinticinco años.', 'Hij is vijfentwintig.'],
        ['Es veinticinco años.', '✗ Leeftijd gaat in het Spaans met «tener»: «Tiene veinticinco años».'],
        ['Tiene treinta. Es mayor que yo.', 'Hij is dertig. Hij is ouder dan ik.']]],
      ['¡Qué bonito! ¿Y sus papás viven en Holanda?', 'Wat leuk! En wonen je ouders in Nederland?', [
        ['Sí, viven en Rotterdam.', 'Ja, ze wonen in Rotterdam.'],
        ['Mi mamá vive en Holanda y mi papá en España.', 'Mijn moeder woont in Nederland en mijn vader in Spanje.'],
        ['Sí, vive en Rotterdam.', '✗ Het zijn twee ouders, dus meervoud: «viven».']]]
    ], end: ['¡Qué familia tan linda! Coma, coma, mijo.', 'Wat een mooie familie! Eet, eet maar, jongen.'] },

    'a1-04': { who: 'un señor', turns: [
      ['Buenas, ¿le puedo ayudar?', 'Goedendag, kan ik u helpen?', [
        ['Sí, por favor. ¿Dónde está el museo?', 'Ja, graag. Waar is het museum?'],
        ['Disculpe, ¿hay un cajero por aquí?', 'Pardon, is er hier ergens een geldautomaat?'],
        ['Sí. ¿Dónde es el museo?', '✗ Waar iets zich bevindt gaat met «estar»: «¿Dónde está el museo?». Uitzondering: voor een gebeurtenis zeg je wél «es» («¿Dónde es la fiesta?»), omdat het dan om iets gaat dat plaatsvindt.']]],
      ['Siga derecho dos cuadras y gire a la izquierda.', 'Ga twee blokken rechtdoor en sla linksaf.', [
        ['¿Dos cuadras derecho y luego a la izquierda?', 'Twee blokken rechtdoor en dan links?'],
        ['Perdón, ¿puede repetir, por favor?', 'Sorry, kunt u dat herhalen?'],
        ['¿Dos cuadras y a la derecha?', '✗ Hij zei «a la izquierda» (links). «Derecho» is rechtdoor, «a la derecha» rechtsaf.']]],
      ['Eso. El museo está al lado de la iglesia.', 'Precies. Het museum is naast de kerk.', [
        ['¿Y hay un cajero cerca?', 'En is er een geldautomaat in de buurt?'],
        ['¿Está lejos?', 'Is het ver?'],
        ['¿Y hay el cajero cerca?', '✗ Na «hay» komt geen «el/la»: «¿Hay un cajero cerca?».']]],
      ['Sí, hay uno en la esquina, enfrente del parque.', 'Ja, er is er een op de hoek, tegenover het park.', [
        ['¡Muchas gracias, muy amable!', 'Heel erg bedankt, heel vriendelijk!'],
        ['Mil gracias. ¡Que tenga un buen día!', 'Duizendmaal dank. Nog een fijne dag!'],
        ['¡De nada!', '✗ «De nada» zeg je als iemand jóu bedankt. Jij bedankt hem: «¡Gracias!».']]]
    ], end: ['Con mucho gusto. ¡Disfrute Cartagena!', 'Graag gedaan. Geniet van Cartagena!'] },

    'a1-05': { who: 'Valentina', turns: [
      ['Oye, ¿a qué hora te levantas normalmente?', 'Hé, hoe laat sta je normaal op?', [
        ['Me levanto a las siete.', 'Ik sta om zeven uur op.'],
        ['Normalmente a las seis y media.', 'Normaal om half zeven.'],
        ['Levanto a las siete.', '✗ «Levantarse» is wederkerend: «me levanto». Zonder «me» til je iets op.']]],
      ['¿Y a qué hora empiezas a trabajar?', 'En hoe laat begin je met werken?', [
        ['Empiezo a las nueve.', 'Ik begin om negen uur.'],
        ['Empezo a las nueve.', '✗ «Empezar» verandert van stam: e → ie. «Yo empiezo».'],
        ['A las ocho y media, más o menos.', 'Om half negen, ongeveer.']]],
      ['¿Dónde almuerzas?', 'Waar luncht je?', [
        ['Almuerzo en la oficina.', 'Ik lunch op kantoor.'],
        ['Normalmente almuerzo en un restaurante cerca.', 'Meestal lunch ik in een restaurant in de buurt.'],
        ['Almorzo en la oficina.', '✗ «Almorzar» verandert van stam: o → ue. «Yo almuerzo».']]],
      ['¿Y qué haces en la noche?', 'En wat doe je ’s avonds?', [
        ['Cocino y veo una serie.', 'Ik kook en kijk een serie.'],
        ['Voy al gimnasio y después ceno.', 'Ik ga naar de sportschool en daarna eet ik.'],
        ['Hago cocinar y veo series.', '✗ «Hacer» gebruik je hier niet. Gewoon: «Cocino».']]]
    ], end: ['¡Qué ordenado eres! Yo siempre llego tarde.', 'Wat ben jij geordend! Ik kom altijd te laat.'] },

    'a1-06': { who: 'Juliana', turns: [
      ['¿Qué te gusta hacer en tu tiempo libre?', 'Wat doe je graag in je vrije tijd?', [
        ['Me gusta leer y montar en bici.', 'Ik lees graag en fiets graag.'],
        ['Me encanta bailar salsa.', 'Ik ben dol op salsa dansen.'],
        ['Yo gusto leer.', '✗ Bij «gustar» is het ding het onderwerp: «Me gusta leer» (lezen bevalt mij).']]],
      ['¡A mí también me gusta leer! ¿Te gustan las películas de terror?', 'Ik lees ook graag! Hou je van horrorfilms?', [
        ['No, no me gustan nada.', 'Nee, helemaal niet.'],
        ['Sí, me encantan.', 'Ja, ik ben er dol op.'],
        ['No, no me gusta las películas.', '✗ «Películas» is meervoud, dus «gustan»: «no me gustan las películas».']]],
      ['A mí no me gustan las películas de terror.', 'Ik hou niet van horrorfilms.', [
        ['A mí tampoco.', 'Ik ook niet.'],
        ['A mí sí. ¡Son muy emocionantes!', 'Ik wel. Ze zijn heel spannend!'],
        ['A mí también no.', '✗ «Ik ook niet» is «a mí tampoco». «También» is alleen voor bevestigend.']]],
      ['¿Qué deporte practicas?', 'Welke sport doe je?', [
        ['Juego al fútbol los sábados.', 'Ik voetbal op zaterdag.'],
        ['Nado dos veces por semana.', 'Ik zwem twee keer per week.'],
        ['Jugo fútbol.', '✗ «Jugar» verandert van stam: u → ue. «Juego».']]]
    ], end: ['¡Chévere! Un día jugamos juntos.', 'Gaaf! Een keer spelen we samen.'] },

    'a1-07': { who: 'el taquero', turns: [
      ['¡Buenas! ¿Qué le sirvo, joven?', 'Goedendag! Wat mag het zijn?', [
        ['Me da tres tacos al pastor, por favor.', 'Geeft u mij drie taco’s al pastor, alstublieft.'],
        ['Quiero dos tacos de bistec, por favor.', 'Ik wil twee taco’s met biefstuk, alstublieft.'],
        ['Dame tres tacos.', '✗ Begrijpelijk, maar kortaf. In Mexico zeg je beleefd «¿Me da…?» of «Me da…, por favor».']]],
      ['¿Con todo? ¿Cebolla y cilantro?', 'Met alles? Ui en koriander?', [
        ['Sí, con todo, por favor.', 'Ja, met alles, alstublieft.'],
        ['Sin cebolla, por favor.', 'Zonder ui, alstublieft.'],
        ['Sí, con todos.', '✗ «Met alles» is «con todo» (enkelvoud).']]],
      ['¿Y para tomar?', 'En om te drinken?', [
        ['Un agua de horchata, por favor.', 'Een horchata, alstublieft.'],
        ['Una coca, por favor.', 'Een cola, alstublieft.'],
        ['Por tomar, una agua.', '✗ «Agua» is vrouwelijk, maar begint met beklemtoonde a. Uitzondering: daarom zeg je «un agua» (wel «el agua fría»). En «para tomar», niet «por».']]],
      ['Aquí tiene. ¿Algo más?', 'Alstublieft. Nog iets?', [
        ['¿Pica mucho la salsa verde?', 'Is de groene salsa erg pittig?'],
        ['No, gracias. ¿Me cobra, por favor?', 'Nee, dank u. Mag ik afrekenen?'],
        ['¿Está picante mucho?', '✗ Zeg «¿Pica mucho?» of «¿Es muy picante?».']]]
    ], end: ['Son ochenta pesos. ¡Provecho!', 'Dat is tachtig peso. Eet smakelijk!'] },

    'a1-08': { who: 'doña Mercedes', turns: [
      ['Mijo, ¿a qué hora te despiertas mañana?', 'Jongen, hoe laat word je morgen wakker?', [
        ['Me despierto a las seis y media.', 'Ik word om half zeven wakker.'],
        ['Despierto a las seis y media.', '✗ «Despertarse» is wederkerend: «me despierto».'],
        ['Temprano, a las seis.', 'Vroeg, om zes uur.']]],
      ['¿Te bañas en la mañana o en la noche?', 'Douche je ’s ochtends of ’s avonds?', [
        ['Me baño en la mañana.', 'Ik douche ’s ochtends.'],
        ['En la noche, antes de dormir.', '’s Avonds, voor het slapen.'],
        ['Me baño por la mañana.', 'Goed! In Latijns-Amerika hoor je vaak «en la mañana»; «por la mañana» is ook goed.']]],
      ['¿Qué desayunas?', 'Wat eet je als ontbijt?', [
        ['Desayuno pan con huevo y un café.', 'Ik ontbijt brood met ei en een koffie.'],
        ['Solo tomo un café.', 'Ik drink alleen een koffie.'],
        ['Me desayuno pan.', '✗ «Desayunar» is niet wederkerend: «Desayuno pan».']]],
      ['¿Y a qué hora te acuestas?', 'En hoe laat ga je naar bed?', [
        ['Me acuesto a las once.', 'Ik ga om elf uur naar bed.'],
        ['Me acosto a las once.', '✗ «Acostarse» verandert van stam: o → ue. «Me acuesto».'],
        ['Más o menos a las diez y media.', 'Ongeveer om half elf.']]]
    ], end: ['Perfecto. El desayuno es a las siete, ¿bueno?', 'Perfect. Het ontbijt is om zeven uur, goed?'] },

    'a1-09': { who: 'la vendedora', turns: [
      ['Buenas tardes, ¿a la orden?', 'Goedemiddag, kan ik u helpen?', [
        ['¿Cuánto cuesta esta camisa?', 'Hoeveel kost dit overhemd?'],
        ['Busco una chaqueta.', 'Ik zoek een jas.'],
        ['¿Cuánto cuesta este camisa?', '✗ «Camisa» is vrouwelijk: «esta camisa».']]],
      ['Cuesta ochenta mil pesos. ¿Qué talla usa?', 'Hij kost tachtigduizend peso. Welke maat heeft u?', [
        ['La M, por favor. ¿Me la puedo probar?', 'M, alstublieft. Mag ik hem passen?'],
        ['¿La tiene en azul?', 'Heeft u hem in het blauw?'],
        ['¿Me lo puedo probar?', '✗ «La camisa» is vrouwelijk, dus «me la puedo probar».']]],
      ['Claro, el probador está al fondo. ¿Cómo le queda?', 'Natuurlijk, de paskamer is achterin. Hoe zit hij?', [
        ['Me queda un poco grande.', 'Hij is me een beetje te groot.'],
        ['Me queda perfecta. Me la llevo.', 'Hij past perfect. Ik neem hem.'],
        ['Me queda un poco grando.', '✗ «Grande» verandert niet met mannelijk/vrouwelijk: «grande».']]],
      ['¿Va a pagar en efectivo o con tarjeta?', 'Betaalt u contant of met de kaart?', [
        ['Con tarjeta, por favor.', 'Met de kaart, alstublieft.'],
        ['En efectivo.', 'Contant.'],
        ['Por tarjeta.', '✗ Zeg «con tarjeta».']]]
    ], end: ['Listo. ¡Que la disfrute!', 'Klaar. Veel plezier ermee!'] },

    'a1-10': { who: 'Diego', turns: [
      ['¡Quiubo! ¿Qué estás haciendo?', 'Hé! Wat ben je aan het doen?', [
        ['Estoy cocinando. ¿Y tú?', 'Ik ben aan het koken. En jij?'],
        ['Estoy estudiando español.', 'Ik ben Spaans aan het studeren.'],
        ['Estoy cocino.', '✗ Bezig zijn: «estar» + gerundio: «estoy cocinando».']]],
      ['¿Qué tiempo hace allá?', 'Wat voor weer is het daar?', [
        ['Hace frío y está lloviendo.', 'Het is koud en het regent.'],
        ['Hace sol, pero hace viento.', 'Het is zonnig, maar het waait.'],
        ['Es frío.', '✗ Het weer gaat met «hacer»: «Hace frío».']]],
      ['Aquí hace mucho calor. ¿Qué vas a hacer el fin de semana?', 'Hier is het erg warm. Wat ga je dit weekend doen?', [
        ['Voy a visitar a mis papás.', 'Ik ga mijn ouders bezoeken.'],
        ['Voy a ir al cine con unos amigos.', 'Ik ga met vrienden naar de film.'],
        ['Voy visitar a mis papás.', '✗ Toekomst met «ir»: «voy a + infinitief». Vergeet «a» niet.']]],
      ['¿Y cuándo vienes a Monterrey?', 'En wanneer kom je naar Monterrey?', [
        ['Voy a ir en diciembre.', 'Ik ga in december.'],
        ['¡Pronto, espero!', 'Binnenkort, hoop ik!'],
        ['Voy a venir en el diciembre.', '✗ Bij maanden geen lidwoord: «en diciembre».']]]
    ], end: ['¡Qué padre! Te espero, güey.', 'Wat gaaf! Ik wacht op je, gast.'] },

    /* ───────── A2 ───────── */
    'a2-01': { who: 'Daniela', turns: [
      ['¡Buenos días! ¿Qué hiciste el fin de semana?', 'Goedemorgen! Wat heb je in het weekend gedaan?', [
        ['El sábado fui a la playa.', 'Zaterdag ging ik naar het strand.'],
        ['Descansé mucho y vi una película.', 'Ik heb veel uitgerust en een film gekeken.'],
        ['El sábado iba a la playa.', '✗ Een afgeronde gebeurtenis op een bepaald moment: indefinido, «fui».']]],
      ['¡Pura vida! ¿Y el domingo?', 'Te gek! En zondag?', [
        ['Comí con mi familia.', 'Ik heb met mijn familie gegeten.'],
        ['Me quedé en casa.', 'Ik ben thuisgebleven.'],
        ['Comé con mi familia.', '✗ De vorm van «comer» in de indefinido is «comí».']]],
      ['Yo hice una caminata al volcán Irazú.', 'Ik heb een wandeling naar de vulkaan Irazú gemaakt.', [
        ['¡Qué chiva! ¿Con quién fuiste?', 'Wat gaaf! Met wie ging je?'],
        ['¿Y qué tal estuvo?', 'En hoe was het?'],
        ['¿Con quién fuistes?', '✗ Veelgehoord, maar de juiste vorm is «fuiste», zonder -s.']]],
      ['Con mi hermano. Estuvo increíble.', 'Met mijn broer. Het was geweldig.', [
        ['¡Qué bien! Yo quiero ir también.', 'Wat leuk! Ik wil ook gaan.'],
        ['¿Vieron el cráter?', 'Hebben jullie de krater gezien?'],
        ['¿Vosotros visteis el cráter?', '✗ In Latijns-Amerika gebruik je «ustedes»: «¿Ustedes vieron el cráter?».']]]
    ], end: ['¡Sí, vamos un día! Bueno, a trabajar.', 'Ja, laten we een keer gaan! Goed, aan het werk.'] },

    'a2-02': { who: 'Lucía', turns: [
      ['¿Adónde fuiste de viaje?', 'Waar ben je naartoe gereisd?', [
        ['Fui a México el año pasado.', 'Ik ging vorig jaar naar Mexico.'],
        ['Viajé a Colombia con unos amigos.', 'Ik reisde met vrienden naar Colombia.'],
        ['He ido a México el año pasado.', '✗ Met «el año pasado» (afgesloten tijd) gebruik je de indefinido: «fui».']]],
      ['¿Cuánto tiempo estuviste allá?', 'Hoe lang was je daar?', [
        ['Estuve tres semanas.', 'Ik was er drie weken.'],
        ['Dos semanas, pero fue muy poco.', 'Twee weken, maar het was te kort.'],
        ['Estaba tres semanas.', '✗ Een afgesloten periode telt als één geheel: «estuve».']]],
      ['¿Qué fue lo mejor?', 'Wat was het mooiste?', [
        ['Lo mejor fue la comida.', 'Het beste was het eten.'],
        ['Conocí a mucha gente amable.', 'Ik heb veel aardige mensen ontmoet.'],
        ['El mejor fue la comida.', '✗ «Het beste» als idee is «lo mejor», niet «el mejor».']]],
      ['¿Tuviste algún problema?', 'Had je problemen?', [
        ['Sí, perdí mi maleta el primer día.', 'Ja, ik raakte de eerste dag mijn koffer kwijt.'],
        ['No, todo salió bien.', 'Nee, alles ging goed.'],
        ['Sí, tení un problema.', '✗ Uitzondering: «tener» is onregelmatig in de indefinido: «tuve».']]]
    ], end: ['¡Qué aventura! Yo quiero ir el próximo año.', 'Wat een avontuur! Ik wil volgend jaar gaan.'] },

    'a2-03': { who: 'don Arturo', turns: [
      ['¿Cómo era su niñez, joven?', 'Hoe was uw jeugd, jongeman?', [
        ['Era muy tranquila. Vivíamos en un pueblo.', 'Heel rustig. We woonden in een dorp.'],
        ['Fue muy tranquila.', '✗ Beschrijven hoe iets vroeger was: imperfecto, «era».'],
        ['Era feliz. Jugaba mucho afuera.', 'Ik was gelukkig. Ik speelde veel buiten.']]],
      ['¿Qué hacía después de la escuela?', 'Wat deed u na school?', [
        ['Jugaba al fútbol con mis amigos.', 'Ik voetbalde met mijn vrienden.'],
        ['Ayudaba a mi mamá en la casa.', 'Ik hielp mijn moeder in huis.'],
        ['Jugué al fútbol con mis amigos.', '✗ Een gewoonte van vroeger: imperfecto, «jugaba».']]],
      ['En mi tiempo no había televisión en el pueblo.', 'In mijn tijd was er geen televisie in het dorp.', [
        ['¿Y qué hacían en las noches?', 'En wat deden jullie ’s avonds?'],
        ['¿De verdad? ¿Cómo se divertían?', 'Echt waar? Hoe vermaakten jullie je?'],
        ['¿Y qué hacíais en las noches?', '✗ In Latijns-Amerika gebruik je «ustedes»: «¿Qué hacían?».']]],
      ['Contábamos historias y escuchábamos la radio.', 'We vertelden verhalen en luisterden naar de radio.', [
        ['¡Qué bonito! La vida era más sencilla.', 'Wat mooi! Het leven was eenvoudiger.'],
        ['Mis abuelos también contaban historias.', 'Mijn grootouders vertelden ook verhalen.'],
        ['¡Qué bonito! La vida fue más sencilla.', 'Kan, maar voor een beschrijving van vroeger is «era» natuurlijker.']]]
    ], end: ['Así es, joven. Otros tiempos.', 'Zo is het, jongeman. Andere tijden.'] },

    'a2-04': { who: 'Mariana', turns: [
      ['¡Cuéntame! ¿Qué te pasó?', 'Vertel! Wat is er gebeurd?', [
        ['Iba en el bus y de repente se rompió.', 'Ik zat in de bus en ineens ging hij kapot.'],
        ['Estaba en el mercado cuando me robaron el celular.', 'Ik was op de markt toen ze mijn mobiel stalen.'],
        ['Fui en el bus y de repente se rompía.', '✗ Andersom: achtergrond is imperfecto («iba»), de gebeurtenis indefinido («se rompió»).']]],
      ['¡No puede ser! ¿Y qué hiciste?', 'Niet te geloven! En wat deed je?', [
        ['Llamé a un taxi.', 'Ik belde een taxi.'],
        ['Esperé una hora.', 'Ik heb een uur gewacht.'],
        ['Llamaba a un taxi.', '✗ Eén afgeronde actie in het verhaal: «llamé».']]],
      ['¿Y estabas nervioso?', 'En was je zenuwachtig?', [
        ['Sí, porque tenía una cita importante.', 'Ja, want ik had een belangrijke afspraak.'],
        ['Un poco, pero al final llegué a tiempo.', 'Een beetje, maar uiteindelijk was ik op tijd.'],
        ['Sí, porque tuve una cita.', 'Begrijpelijk, maar een toestand op de achtergrond is natuurlijker in de imperfecto: «tenía».']]],
      ['¿Y cómo terminó la historia?', 'En hoe liep het af?', [
        ['Al final todo salió bien.', 'Uiteindelijk ging alles goed.'],
        ['Llegué tarde, pero no pasó nada.', 'Ik was te laat, maar er gebeurde niets.'],
        ['Al final todo salía bien.', '✗ Het einde is een afgeronde gebeurtenis: «salió».']]]
    ], end: ['¡Qué día tan loco!', 'Wat een gekke dag!'] },

    'a2-05': { who: 'Santiago', turns: [
      ['¿Alguna vez has comido ajiaco?', 'Heb je ooit ajiaco gegeten?', [
        ['Sí, lo he comido en Bogotá.', 'Ja, ik heb het in Bogotá gegeten.'],
        ['No, nunca lo he probado.', 'Nee, ik heb het nooit geproefd.'],
        ['No, nunca lo he comido nunca.', '✗ Eén «nunca» is genoeg: «Nunca lo he comido».']]],
      ['¿Has visitado el Caribe?', 'Ben je in het Caribisch gebied geweest?', [
        ['Sí, ya he estado en Cartagena.', 'Ja, ik ben al in Cartagena geweest.'],
        ['Todavía no, pero quiero ir.', 'Nog niet, maar ik wil gaan.'],
        ['Sí, he visitado Cartagena el año pasado.', '✗ Met een afgesloten tijd («el año pasado») gebruik je de indefinido: «visité».']]],
      ['¿Y has hecho algo loco en tu vida?', 'En heb je iets geks gedaan in je leven?', [
        ['Sí, he saltado en paracaídas.', 'Ja, ik heb parachute gesprongen.'],
        ['No, nunca he hecho nada loco.', 'Nee, ik heb nooit iets geks gedaan.'],
        ['Sí, he hacido paracaidismo.', '✗ Uitzondering: «hacer» heeft een onregelmatig voltooid deelwoord: «hecho».']]],
      ['¡Qué valiente! ¿Y tú qué me preguntas?', 'Wat dapper! En wat vraag jij mij?', [
        ['¿Alguna vez has visto ballenas?', 'Heb je ooit walvissen gezien?'],
        ['¿Has estado en Europa?', 'Ben je in Europa geweest?'],
        ['¿Alguna vez has vido ballenas?', '✗ Uitzondering: «ver» heeft deelwoord «visto».']]]
    ], end: ['¡Sí! En el Pacífico, en Nuquí. ¡Increíble!', 'Ja! In de Stille Oceaan, in Nuquí. Geweldig!'] },

    'a2-06': { who: 'la doctora Ramírez', turns: [
      ['Buenas tardes. ¿Qué le pasa?', 'Goedemiddag. Wat is er aan de hand?', [
        ['Me duele la cabeza y tengo fiebre.', 'Ik heb hoofdpijn en koorts.'],
        ['Me siento mal desde ayer.', 'Ik voel me sinds gisteren niet goed.'],
        ['Me duelen la cabeza.', '✗ «La cabeza» is één ding: «me duele». Meervoud alleen bij meer dingen: «me duelen los pies».']]],
      ['¿Desde cuándo tiene estos síntomas?', 'Sinds wanneer heeft u deze klachten?', [
        ['Desde hace tres días.', 'Sinds drie dagen.'],
        ['Desde el lunes.', 'Sinds maandag.'],
        ['Desde tres días.', '✗ Bij een tijdsduur zeg je «desde hace»: «desde hace tres días».']]],
      ['¿Tiene tos o le duele la garganta?', 'Heeft u hoest of keelpijn?', [
        ['Sí, me duele un poco la garganta.', 'Ja, mijn keel doet een beetje pijn.'],
        ['No, solo estoy muy cansado.', 'Nee, ik ben alleen erg moe.'],
        ['Sí, me duele mi garganta.', '✗ Bij lichaamsdelen gebruik je «la», niet «mi»: «me duele la garganta».']]],
      ['Tome este medicamento y descanse dos días.', 'Neem dit medicijn en rust twee dagen.', [
        ['¿Cuántas veces al día lo tomo?', 'Hoe vaak per dag neem ik het?'],
        ['Gracias, doctora. ¿Puedo trabajar?', 'Dank u, dokter. Mag ik werken?'],
        ['¿Cuántas veces por el día?', '✗ «Per dag» is «al día».']]]
    ], end: ['Tres veces al día. ¡Que se mejore!', 'Drie keer per dag. Beterschap!'] },

    'a2-07': { who: 'Rodrigo', turns: [
      ['¿Me ayudas con la mudanza el sábado?', 'Help je me zaterdag met de verhuizing?', [
        ['Claro, te ayudo.', 'Natuurlijk, ik help je.'],
        ['Sí, con gusto.', 'Ja, met plezier.'],
        ['Claro, lo ayudo.', '✗ Je spreekt Rodrigo aan met «tú», dus «te ayudo».']]],
      ['¿Tienes la camioneta de tu hermano?', 'Heb je het busje van je broer?', [
        ['Sí, la tengo. Te la presto.', 'Ja, ik heb het. Ik leen het je.'],
        ['No, pero se la puedo pedir.', 'Nee, maar ik kan het hem vragen.'],
        ['Sí, te lo presto.', '✗ «La camioneta» is vrouwelijk: «te la presto».']]],
      ['¿Y le diste las llaves a mi mamá?', 'En heb je de sleutels aan mijn moeder gegeven?', [
        ['Sí, ya se las di.', 'Ja, ik heb ze haar al gegeven.'],
        ['Todavía no. Se las doy mañana.', 'Nog niet. Ik geef ze haar morgen.'],
        ['Sí, ya le las di.', '✗ «Le» wordt «se» vóór lo/la/los/las: «se las di».']]],
      ['¡Gracias, amigo! ¿Qué te puedo regalar?', 'Bedankt, vriend! Wat kan ik je geven?', [
        ['Nada, hombre. Me invitas unos tacos.', 'Niks, man. Trakteer me op een paar taco’s.'],
        ['Una cerveza bien fría.', 'Een ijskoud biertje.'],
        ['Nada. Invítasme unos tacos.', '✗ Het voornaamwoord komt vóór het vervoegde werkwoord: «me invitas».']]]
    ], end: ['¡Trato hecho! Nos vemos el sábado.', 'Afgesproken! Tot zaterdag.'] },

    'a2-08': { who: 'Camilo y Sofía', turns: [
      ['Bogotá es más grande que Medellín, ¿no?', 'Bogotá is groter dan Medellín, toch?', [
        ['Sí, pero Medellín es más bonita.', 'Ja, maar Medellín is mooier.'],
        ['Sí, Bogotá es la ciudad más grande de Colombia.', 'Ja, Bogotá is de grootste stad van Colombia.'],
        ['Sí, es más grande de Medellín.', '✗ Bij een vergelijking: «más … que», niet «de».']]],
      ['Pero en Medellín hace mejor clima.', 'Maar in Medellín is het weer beter.', [
        ['Es verdad, Bogotá es más fría.', 'Klopt, Bogotá is kouder.'],
        ['Sí, el clima de Medellín es buenísimo.', 'Ja, het klimaat van Medellín is supergoed.'],
        ['Sí, hace más bueno clima.', '✗ Uitzondering: «bueno» wordt «mejor», niet «más bueno».']]],
      ['¿Y la comida? ¿Cuál es mejor?', 'En het eten? Wat is beter?', [
        ['La comida es tan rica en Bogotá como en Medellín.', 'Het eten is in Bogotá even lekker als in Medellín.'],
        ['¡La bandeja paisa es la mejor!', 'De bandeja paisa is de beste!'],
        ['Es tan rica que en Medellín.', '✗ «Even … als» is «tan … como».']]],
      ['Bueno, ¿dónde vas a vivir?', 'Goed, waar ga je wonen?', [
        ['Voy a vivir en Medellín.', 'Ik ga in Medellín wonen.'],
        ['En Bogotá, porque hay más trabajo.', 'In Bogotá, want er is meer werk.'],
        ['Voy vivir en Medellín.', '✗ «Ir a» + infinitief: «voy a vivir».']]]
    ], end: ['¡Bienvenido! Te va a encantar.', 'Welkom! Je gaat het geweldig vinden.'] },

    'a2-09': { who: 'la licenciada Torres', turns: [
      ['Cuénteme de su experiencia.', 'Vertelt u eens over uw ervaring.', [
        ['Trabajé cinco años en una empresa de turismo.', 'Ik heb vijf jaar bij een toerismebedrijf gewerkt.'],
        ['He trabajado en ventas desde 2020.', 'Ik werk sinds 2020 in de verkoop.'],
        ['Trabajaba cinco años en una empresa.', '✗ Een afgesloten periode met duur: indefinido, «trabajé».']]],
      ['¿Por qué quiere trabajar con nosotros?', 'Waarom wilt u bij ons werken?', [
        ['Porque me encanta trabajar con personas.', 'Omdat ik graag met mensen werk.'],
        ['Su empresa tiene muy buena fama.', 'Uw bedrijf heeft een heel goede naam.'],
        ['Porque me encanto trabajar con personas.', '✗ «Encantar» werkt als «gustar»: «me encanta».']]],
      ['¿Dónde se ve en cinco años?', 'Waar ziet u zichzelf over vijf jaar?', [
        ['Seré gerente de un equipo.', 'Ik zal manager van een team zijn.'],
        ['Tendré más experiencia y hablaré mejor español.', 'Ik zal meer ervaring hebben en beter Spaans spreken.'],
        ['Teneré más experiencia.', '✗ Uitzondering: «tener» heeft een onregelmatige toekomende tijd: «tendré».']]],
      ['¿Tiene alguna pregunta?', 'Heeft u nog vragen?', [
        ['¿Cuál es el horario?', 'Wat zijn de werktijden?'],
        ['¿Cuándo empezaría?', 'Wanneer zou ik beginnen?'],
        ['¿Qué es el horario?', '✗ Bij een keuze uit mogelijkheden gebruik je «cuál»: «¿Cuál es el horario?».']]]
    ], end: ['Muy bien. Le llamamos la próxima semana.', 'Heel goed. We bellen u volgende week.'] },

    'a2-10': { who: 'doña Lupita', turns: [
      ['Primero, lava los tomates, mijo.', 'Eerst de tomaten wassen, jongen.', [
        ['Ya está. ¿Ahora qué hago?', 'Klaar. Wat doe ik nu?'],
        ['¿Los corto también?', 'Snij ik ze ook?'],
        ['¿Los corta también?', '✗ Je vraagt wat jíj doet: «¿Los corto?».']]],
      ['Sí, córtalos en trocitos y ponlos en la olla.', 'Ja, snij ze in stukjes en doe ze in de pan.', [
        ['¿Le echo sal?', 'Doe ik er zout bij?'],
        ['¿Cuánto tiempo los cocino?', 'Hoe lang kook ik ze?'],
        ['¿Echo le sal?', '✗ Het voornaamwoord staat vóór het vervoegde werkwoord: «¿Le echo sal?».']]],
      ['Ahora tú. ¿Cómo se hace un plato de tu país?', 'Nu jij. Hoe maak je een gerecht uit jouw land?', [
        ['Primero, pela las papas y cocínalas.', 'Eerst schil je de aardappels en kook je ze.'],
        ['Corta la cebolla y fríela con mantequilla.', 'Snij de ui en bak hem in boter.'],
        ['Primero, pelas las papas y cocinas.', 'Begrijpelijk, maar voor een recept is de gebiedende wijs natuurlijker: «pela… cocínalas».']]],
      ['¿Y después?', 'En daarna?', [
        ['Mézclalo todo y sírvelo caliente.', 'Meng alles en serveer het warm.'],
        ['Añade la col y no lo cocines mucho.', 'Voeg de kool toe en kook het niet te lang.'],
        ['Mézclalo y sirvelo caliente.', '✗ Bijna: met een voornaamwoord eraan krijgt de klemtoon een accent: «sírvelo».']]]
    ], end: ['¡Qué rico suena! Me lo cocinas un día.', 'Klinkt heerlijk! Kook het een keer voor me.'] },

    'a2-11': { who: 'el encargado', turns: [
      ['Buenas. ¿Qué perdió?', 'Goedendag. Wat bent u kwijt?', [
        ['Perdí mi mochila en el autobús.', 'Ik ben mijn rugzak kwijtgeraakt in de bus.'],
        ['Creo que dejé mi mochila aquí.', 'Ik denk dat ik mijn rugzak hier heb laten liggen.'],
        ['Perdía mi mochila.', '✗ Het kwijtraken is één gebeurtenis: «perdí».']]],
      ['¿Cómo es la mochila?', 'Hoe ziet de rugzak eruit?', [
        ['Es negra y bastante grande.', 'Hij is zwart en vrij groot.'],
        ['Es azul, con una bandera de Holanda.', 'Hij is blauw, met een Nederlandse vlag.'],
        ['Está negra y grande.', '✗ Kenmerken zoals kleur en grootte gaan met «ser»: «Es negra».']]],
      ['¿Tenía algo de valor adentro?', 'Zat er iets waardevols in?', [
        ['No, no tenía nada de valor.', 'Nee, er zat niets waardevols in.'],
        ['Sí, mi pasaporte.', 'Ja, mijn paspoort.'],
        ['No, tenía nada de valor.', '✗ «Nada» ná het werkwoord vraagt «no» ervoor: «no tenía nada».']]],
      ['Lo siento, hoy nadie trajo ninguna mochila negra.', 'Het spijt me, vandaag heeft niemand een zwarte rugzak gebracht.', [
        ['¿Le puedo dejar mi número?', 'Mag ik mijn nummer achterlaten?'],
        ['Qué lástima. Vuelvo mañana.', 'Jammer. Ik kom morgen terug.'],
        ['¿No hay ningún mochila?', '✗ «Mochila» is vrouwelijk: «ninguna mochila».']]]
    ], end: ['Claro. Si aparece, le llamamos.', 'Natuurlijk. Als hij opduikt, bellen we u.'] },

    'a2-12': { who: 'Yokasta', turns: [
      ['¿Y por qué te mudaste a Santo Domingo?', 'En waarom ben je naar Santo Domingo verhuisd?', [
        ['Porque encontré trabajo aquí.', 'Omdat ik hier werk vond.'],
        ['Como me encanta el Caribe, decidí venir.', 'Omdat ik dol ben op het Caribisch gebied, besloot ik te komen.'],
        ['Como encontré trabajo aquí.', '✗ «Como» (omdat) staat aan het begin van een volledige zin met gevolg: «Como encontré trabajo, me mudé». Los antwoord: «Porque…».']]],
      ['¿Y qué es lo que más te gusta?', 'En wat vind je het leukst?', [
        ['Lo que más me gusta es la música.', 'Wat ik het leukst vind, is de muziek.'],
        ['La gente. ¡Todos son muy alegres!', 'De mensen. Iedereen is zo vrolijk!'],
        ['Que más me gusta es la música.', '✗ «Wat» als «datgene wat» is «lo que».']]],
      ['¿Y no extrañas tu país?', 'Mis je je land niet?', [
        ['Sí, aunque aquí estoy muy feliz.', 'Ja, al ben ik hier erg gelukkig.'],
        ['Un poco, así que voy en Navidad.', 'Een beetje, dus ik ga met Kerst.'],
        ['Sí, pero aunque estoy feliz.', '✗ «Pero» en «aunque» betekenen hier hetzelfde; kies er één.']]],
      ['¿Te vas a quedar mucho tiempo?', 'Blijf je lang?', [
        ['Creo que sí. ¡Aquí se vive muy bien!', 'Ik denk het wel. Hier leeft het heerlijk!'],
        ['No sé todavía. Depende del trabajo.', 'Ik weet het nog niet. Het hangt van het werk af.'],
        ['Creo que sí, aquí vive bien.', '✗ «Men leeft hier goed» is «aquí se vive bien», met «se».']]]
    ], end: ['¡Qué chévere! Ya eres medio dominicano.', 'Wat gaaf! Je bent al half Dominicaans.'] },

    /* ───────── B1 ───────── */
    'b1-01': { who: 'la familia Hernández', turns: [
      ['¡Feliz año! ¿Qué deseas para este año?', 'Gelukkig nieuwjaar! Wat wens je voor dit jaar?', [
        ['Ojalá que tenga mucha salud.', 'Hopelijk ben ik heel gezond.'],
        ['Espero que mi familia esté bien.', 'Ik hoop dat het goed gaat met mijn familie.'],
        ['Ojalá que tengo mucha salud.', '✗ Na «ojalá (que)» volgt de subjuntivo: «tenga».']]],
      ['¿Y qué quieres que pase en tu trabajo?', 'En wat wil je dat er op je werk gebeurt?', [
        ['Quiero que me den un aumento.', 'Ik wil dat ze me opslag geven.'],
        ['Espero que mi jefe sea más paciente.', 'Ik hoop dat mijn baas geduldiger is.'],
        ['Quiero que me dan un aumento.', '✗ «Querer que» + ander onderwerp vraagt de subjuntivo: «den».']]],
      ['Aquí comemos doce uvas, una por cada deseo.', 'Hier eten we twaalf druiven, één per wens.', [
        ['¡Qué bonito! Ojalá que se cumplan todos.', 'Wat mooi! Hopelijk komen ze allemaal uit.'],
        ['¡Me encanta esta tradición!', 'Ik vind deze traditie geweldig!'],
        ['Ojalá que se cumplen todos.', '✗ Na «ojalá» de subjuntivo: «se cumplan».']]],
      ['¿Y qué nos deseas a nosotros?', 'En wat wens je ons?', [
        ['Les deseo que sean muy felices.', 'Ik wens jullie dat jullie heel gelukkig zijn.'],
        ['Que tengan un año lleno de amor.', 'Dat jullie een jaar vol liefde hebben.'],
        ['Os deseo que seáis felices.', '✗ In Latijns-Amerika gebruik je «ustedes»: «Les deseo que sean felices».']]]
    ], end: ['¡Gracias, igualmente! ¡Salud!', 'Dank je, jij ook! Proost!'] },

    'b1-02': { who: 'Natalia', turns: [
      ['¿Qué te pareció el final de la serie?', 'Wat vond je van het einde van de serie?', [
        ['Me pareció un poco aburrido.', 'Ik vond het een beetje saai.'],
        ['¡Me encantó! No me lo esperaba.', 'Geweldig! Dat had ik niet verwacht.'],
        ['Me pareció aburrida.', '✗ «El final» is mannelijk: «aburrido».']]],
      ['Yo creo que la protagonista es la mejor actriz del año.', 'Ik denk dat de hoofdrolspeelster de beste actrice van het jaar is.', [
        ['Pues yo no creo que sea la mejor.', 'Nou, ik denk niet dat ze de beste is.'],
        ['Estoy de acuerdo, actúa muy bien.', 'Mee eens, ze speelt heel goed.'],
        ['Yo no creo que es la mejor.', '✗ «No creo que» vraagt de subjuntivo: «sea». (Bevestigend «creo que es» is wel indicativo.)']]],
      ['¿Crees que va a haber otra temporada?', 'Denk je dat er nog een seizoen komt?', [
        ['Dudo que haya otra temporada.', 'Ik betwijfel of er nog een seizoen komt.'],
        ['Creo que sí, porque tuvo mucho éxito.', 'Ik denk van wel, want het was heel succesvol.'],
        ['Dudo que hay otra temporada.', '✗ Na «dudo que» volgt de subjuntivo: «haya».']]],
      ['A mí me molesta que siempre maten a los buenos.', 'Het stoort me dat ze altijd de goeden doodmaken.', [
        ['A mí me molesta que el final sea tan triste.', 'Mij stoort het dat het einde zo verdrietig is.'],
        ['Es verdad. ¡Es injusto!', 'Dat is waar. Het is oneerlijk!'],
        ['A mí me molesta que el final es triste.', '✗ Na «me molesta que» volgt de subjuntivo: «sea».']]]
    ], end: ['Bueno, ¿cuál vemos ahora?', 'Goed, welke kijken we nu?'] },

    'b1-03': { who: 'Ximena', turns: [
      ['Cuando llegues a Lima, avísame, ¿ya?', 'Laat het me weten als je in Lima aankomt, oké?', [
        ['Claro, te escribo cuando llegue.', 'Natuurlijk, ik schrijf je als ik aankom.'],
        ['Te llamo en cuanto salga del aeropuerto.', 'Ik bel je zodra ik het vliegveld uit ben.'],
        ['Te escribo cuando llego.', '✗ «Cuando» over de toekomst vraagt de subjuntivo: «cuando llegue».']]],
      ['No tomes un taxi en la calle. Pide uno por la app.', 'Neem geen taxi op straat. Bestel er een via de app.', [
        ['¿Para que sea más seguro?', 'Zodat het veiliger is?'],
        ['Está bien, lo pido por la app.', 'Oké, ik bestel hem via de app.'],
        ['¿Para que es más seguro?', '✗ «Para que» (zodat) vraagt altijd de subjuntivo: «para que sea».']]],
      ['Exacto. Y quédate en mi casa hasta que encuentres un hotel.', 'Precies. En blijf bij mij tot je een hotel vindt.', [
        ['¡Mil gracias! Me quedo hasta que encuentre algo.', 'Heel erg bedankt! Ik blijf tot ik iets vind.'],
        ['¿No te molesta?', 'Vind je het niet vervelend?'],
        ['Gracias, me quedo hasta que encuentro algo.', '✗ «Hasta que» over de toekomst: subjuntivo, «encuentre».']]],
      ['Para nada. ¿Qué quieres hacer cuando estés aquí?', 'Helemaal niet. Wat wil je doen als je hier bent?', [
        ['Quiero comer ceviche en cuanto pueda.', 'Ik wil zo snel mogelijk ceviche eten.'],
        ['Cuando tenga tiempo, quiero ir a Cusco.', 'Als ik tijd heb, wil ik naar Cusco.'],
        ['Cuando tengo tiempo, voy a ir a Cusco.', '✗ Over de toekomst na «cuando»: subjuntivo, «cuando tenga».']]]
    ], end: ['¡Perfecto! Te espero.', 'Perfect! Ik wacht op je.'] },

    'b1-04': { who: 'Francisca', turns: [
      ['Me ofrecieron un trabajo en Australia. ¿Qué harías tú?', 'Ik kreeg een baan aangeboden in Australië. Wat zou jij doen?', [
        ['Yo que tú, lo aceptaría.', 'Als ik jou was, zou ik het aannemen.'],
        ['Yo lo pensaría bien antes de decidir.', 'Ik zou er goed over nadenken voor ik besloot.'],
        ['Yo que tú, lo aceptaré.', '✗ Bij «yo que tú» gebruik je de condicional: «aceptaría».']]],
      ['Pero voy a extrañar a mi familia.', 'Maar ik ga mijn familie missen.', [
        ['Podrías visitarlos cada año.', 'Je zou ze elk jaar kunnen bezoeken.'],
        ['Deberías hablarlo con ellos primero.', 'Je zou het eerst met hen moeten bespreken.'],
        ['Podrías visitarles cada año.', 'Begrijpelijk, maar in Latijns-Amerika is «visitarlos» de norm.']]],
      ['¿Y si no me gusta?', 'En als het me niet bevalt?', [
        ['Siempre podrías volver.', 'Je zou altijd terug kunnen komen.'],
        ['Yo no me preocuparía tanto.', 'Ik zou me niet zo druk maken.'],
        ['Siempre podrás volverías.', '✗ Eén werkwoord vervoegen: «podrías volver».']]],
      ['Tienes razón. ¿Tú te irías?', 'Je hebt gelijk. Zou jij gaan?', [
        ['Sí, me iría sin pensarlo.', 'Ja, ik zou zonder nadenken gaan.'],
        ['Creo que no. Me costaría mucho.', 'Ik denk het niet. Het zou me zwaar vallen.'],
        ['Sí, me iré sin pensarlo.', '✗ Hypothetisch: condicional, «me iría».']]]
    ], end: ['Gracias, amiga. Lo voy a pensar.', 'Dank je. Ik ga erover nadenken.'] },

    'b1-05': { who: 'Fernanda', turns: [
      ['¡Cuéntame tu día horrible!', 'Vertel over je vreselijke dag!', [
        ['Cuando llegué a la estación, el tren ya se había ido.', 'Toen ik op het station kwam, was de trein al weg.'],
        ['Me desperté tarde porque no había sonado la alarma.', 'Ik werd te laat wakker omdat de wekker niet was gegaan.'],
        ['Cuando llegué, el tren ya se fue.', '✗ Iets wat al vóór een ander moment in het verleden gebeurd was: pluscuamperfecto, «se había ido».']]],
      ['¡No manches! ¿Y qué hiciste?', 'Echt niet! En wat deed je?', [
        ['Tomé un taxi, pero había mucho tráfico.', 'Ik nam een taxi, maar er was veel verkeer.'],
        ['Llamé a mi jefe para avisarle.', 'Ik belde mijn baas om het te laten weten.'],
        ['Tomé un taxi, pero hubo mucho tráfico.', 'Kan, maar het verkeer is achtergrond: «había mucho tráfico» is natuurlijker.']]],
      ['¿Llegaste a la reunión?', 'Was je op tijd voor de vergadering?', [
        ['No, cuando llegué, ya había terminado.', 'Nee, toen ik aankwam, was die al afgelopen.'],
        ['Sí, pero había olvidado mi computadora.', 'Ja, maar ik was mijn laptop vergeten.'],
        ['No, ya ha terminado cuando llegué.', '✗ Gebruik de pluscuamperfecto: «ya había terminado».']]],
      ['¡Qué mala suerte! ¿Algo bueno pasó?', 'Wat een pech! Gebeurde er nog iets goeds?', [
        ['Sí, en la noche cené con mis amigos.', 'Ja, ’s avonds at ik met mijn vrienden.'],
        ['Mi jefe no se enojó. ¡Nunca había sido tan amable!', 'Mijn baas werd niet boos. Hij was nog nooit zo aardig geweest!'],
        ['Sí, en la noche cenaba con mis amigos.', '✗ Eén afgeronde gebeurtenis: «cené».']]]
    ], end: ['¡Menos mal! Mañana será mejor.', 'Gelukkig! Morgen wordt beter.'] },

    'b1-06': { who: 'un turista', turns: [
      ['¿Puedo tocar a las iguanas?', 'Mag ik de leguanen aanraken?', [
        ['No, por favor, no las toque.', 'Nee, raakt u ze alstublieft niet aan.'],
        ['Lo siento, está prohibido tocar a los animales.', 'Sorry, het is verboden de dieren aan te raken.'],
        ['No, por favor, no las toca.', '✗ Een ontkennend bevel gebruikt de subjuntivo: «no las toque».']]],
      ['¿Y les puedo dar comida?', 'En mag ik ze eten geven?', [
        ['No, no les dé comida, por favor.', 'Nee, geeft u ze geen eten, alstublieft.'],
        ['No. La comida humana les hace daño.', 'Nee. Mensenvoedsel is slecht voor ze.'],
        ['No, no les da comida.', '✗ Ontkennend bevel: «no les dé».']]],
      ['Quiero acercarme para una foto.', 'Ik wil dichterbij komen voor een foto.', [
        ['No se acerque demasiado, por favor.', 'Komt u niet te dichtbij, alstublieft.'],
        ['Puede tomar fotos, pero desde aquí.', 'U mag foto’s maken, maar vanaf hier.'],
        ['No acérquese, por favor.', '✗ Bij een ontkennend bevel staat het voornaamwoord vóór het werkwoord: «no se acerque».']]],
      ['¿Y puedo dejar mi botella aquí?', 'En mag ik mijn fles hier laten?', [
        ['No, no deje basura. Llévesela, por favor.', 'Nee, laat geen afval achter. Neemt u hem mee, alstublieft.'],
        ['¡No se preocupe, hay basureros allá!', 'Geen zorgen, daar staan afvalbakken!'],
        ['No, no la deja.', '✗ Ontkennend bevel: «no la deje».']]]
    ], end: ['Entendido. ¡Gracias por cuidar el parque!', 'Begrepen. Bedankt dat jullie het park beschermen!'] },

    'b1-07': { who: 'Andrea', turns: [
      ['¿Qué te dijo el jefe esta mañana?', 'Wat zei de baas vanochtend tegen je?', [
        ['Me dijo que había una reunión a las tres.', 'Hij zei dat er om drie uur een vergadering was.'],
        ['Me contó que va a contratar a más gente.', 'Hij vertelde me dat hij meer mensen gaat aannemen.'],
        ['Me dijo que hay una reunión mañana.', 'Kan in de spreektaal als het nog steeds geldt. In de indirecte rede is «había» de standaard.']]],
      ['¿Y Carlos? ¿Qué te preguntó?', 'En Carlos? Wat vroeg hij je?', [
        ['Me preguntó si quería ir a almorzar.', 'Hij vroeg of ik wilde gaan lunchen.'],
        ['Me preguntó cuándo terminaba el proyecto.', 'Hij vroeg wanneer het project klaar was.'],
        ['Me preguntó que si quiero almorzar.', '✗ Bij een ja/nee-vraag in indirecte rede: «me preguntó si quería».']]],
      ['¿Es verdad que Lucía se va?', 'Is het waar dat Lucía weggaat?', [
        ['Sí, me dijo que se iba a Guatemala.', 'Ja, ze zei dat ze naar Guatemala ging.'],
        ['No sé. Me contó que estaba pensándolo.', 'Weet ik niet. Ze vertelde dat ze erover nadacht.'],
        ['Sí, me dijo que se va a ir ayer.', '✗ «Ayer» past niet bij een toekomst. Zeg: «me dijo ayer que se iba».']]],
      ['¡Qué chisme! ¿Le digo algo?', 'Wat een roddel! Zal ik iets tegen haar zeggen?', [
        ['Mejor no, me pidió que no dijera nada.', 'Liever niet, ze vroeg me niks te zeggen.'],
        ['Pregúntale si necesita ayuda.', 'Vraag haar of ze hulp nodig heeft.'],
        ['Mejor no, me pidió que no digo nada.', '✗ Na «me pidió que» volgt de subjuntivo: «que no dijera».']]]
    ], end: ['Tienes razón. Ni una palabra.', 'Je hebt gelijk. Geen woord.'] },

    'b1-08': { who: 'Esteban', turns: [
      ['¿Por qué crees que hay tanta basura en la playa?', 'Waarom denk je dat er zoveel afval op het strand ligt?', [
        ['Porque la gente usa mucho plástico.', 'Omdat mensen veel plastic gebruiken.'],
        ['Creo que el mar la trae de otros países.', 'Ik denk dat de zee het uit andere landen meebrengt.'],
        ['Porque la gente use mucho plástico.', '✗ Na «porque» volgt gewoon de indicativo: «usa».']]],
      ['¿Y qué podemos hacer?', 'En wat kunnen we doen?', [
        ['Si limpiamos la playa cada semana, ayudamos a las tortugas.', 'Als we het strand elke week schoonmaken, helpen we de schildpadden.'],
        ['Deberíamos usar menos plástico.', 'We zouden minder plastic moeten gebruiken.'],
        ['Si limpiemos la playa, ayudamos.', '✗ Na «si» + heden gebruik je de indicativo: «si limpiamos». Nooit subjuntivo presente na «si».']]],
      ['¿Crees que los turistas van a ayudar?', 'Denk je dat de toeristen gaan helpen?', [
        ['No, a menos que les expliquemos el problema.', 'Nee, tenzij we het probleem uitleggen.'],
        ['Sí, si les damos información.', 'Ja, als we ze informatie geven.'],
        ['No, a menos que les explicamos.', '✗ «A menos que» vraagt altijd de subjuntivo: «expliquemos».']]],
      ['Buena idea. ¿Empezamos mañana?', 'Goed idee. Beginnen we morgen?', [
        ['¡Claro! Deberíamos empezar temprano.', 'Natuurlijk! We zouden vroeg moeten beginnen.'],
        ['Sí, si no llueve.', 'Ja, als het niet regent.'],
        ['¡Claro! Debemos empezaríamos temprano.', '✗ Eén vervoegd werkwoord: «deberíamos empezar».']]]
    ], end: ['¡Perfecto! Las tortugas te lo agradecen.', 'Perfect! De schildpadden zijn je dankbaar.'] },

    'b1-09': { who: 'Emiliano', turns: [
      ['¿Cómo te sentiste cuando te pidieron hablar en público?', 'Hoe voelde je je toen ze je vroegen in het openbaar te spreken?', [
        ['Me puse muy nervioso.', 'Ik werd heel zenuwachtig.'],
        ['Me quedé sin palabras.', 'Ik was sprakeloos.'],
        ['Me hice muy nervioso.', '✗ Een plotselinge emotie: «ponerse» («me puse nervioso»). «Hacerse» is voor veranderingen door eigen inzet.']]],
      ['¿Y qué pasó cuando empezaste?', 'En wat gebeurde er toen je begon?', [
        ['Me puse rojo como un tomate.', 'Ik werd zo rood als een tomaat.'],
        ['Al principio me quedé callado, pero luego seguí.', 'Eerst zei ik niks, maar toen ging ik door.'],
        ['Me volví rojo.', '✗ Een tijdelijke kleur of emotie: «ponerse», niet «volverse».']]],
      ['Al final, ¿cómo te fue?', 'Hoe ging het uiteindelijk?', [
        ['Muy bien. Me quedé muy tranquilo.', 'Heel goed. Ik werd heel rustig.'],
        ['¡Bien! La gente se puso a aplaudir.', 'Goed! De mensen begonnen te klappen.'],
        ['Muy bien, me puse tranquila después.', 'Kan, als je een vrouw bent. Let op: het bijvoeglijk naamwoord past zich aan jou aan.']]],
      ['¿Te volviste más seguro después de eso?', 'Ben je daarna zelfverzekerder geworden?', [
        ['Sí, me volví mucho más seguro.', 'Ja, ik werd veel zekerder van mezelf.'],
        ['Un poco. Ya no me pongo tan nervioso.', 'Een beetje. Ik word niet meer zo zenuwachtig.'],
        ['Sí, me puse más seguro para siempre.', '✗ Een blijvende verandering van karakter: «volverse», niet «ponerse».']]]
    ], end: ['¡Qué padre! Eres todo un orador.', 'Wat gaaf! Je bent een echte spreker.'] },

    'b1-10': { who: 'la moderadora', turns: [
      ['¿Está a favor o en contra del turismo masivo?', 'Bent u voor of tegen massatoerisme?', [
        ['En mi opinión, hay que limitarlo.', 'Volgens mij moeten we het beperken.'],
        ['Estoy en contra, aunque trae dinero.', 'Ik ben ertegen, ook al brengt het geld op.'],
        ['En mi opinión, hay limitarlo.', '✗ «Hay que» + infinitief: vergeet «que» niet.']]],
      ['Pero el turismo crea muchos empleos.', 'Maar toerisme schept veel banen.', [
        ['Es cierto, pero por otro lado sube los precios.', 'Dat klopt, maar aan de andere kant drijft het de prijzen op.'],
        ['Entiendo su punto, sin embargo, los vecinos sufren.', 'Ik begrijp uw punt, maar toch lijden de bewoners eronder.'],
        ['No tiene razón. Es tonto.', '✗ In een debat tegenspreek je beleefd: «Entiendo su punto, sin embargo…».']]],
      ['¿Qué propone, entonces?', 'Wat stelt u dan voor?', [
        ['Propongo que haya un límite de visitantes.', 'Ik stel voor dat er een maximum aantal bezoekers komt.'],
        ['Por lo tanto, deberíamos cobrar una tasa turística.', 'Daarom zouden we een toeristenbelasting moeten heffen.'],
        ['Propongo que hay un límite.', '✗ Na «propongo que» volgt de subjuntivo: «haya».']]],
      ['Gracias. ¿Alguna conclusión?', 'Dank u. Een conclusie?', [
        ['En resumen, el turismo es bueno si se controla.', 'Kortom, toerisme is goed als het gecontroleerd wordt.'],
        ['Para concluir, necesitamos un equilibrio.', 'Tot slot: we hebben een evenwicht nodig.'],
        ['En resumen, el turismo es bueno si se controle.', '✗ Na «si» + heden: indicativo, «se controla».']]]
    ], end: ['Muchas gracias por su participación.', 'Hartelijk dank voor uw deelname.'] }
  });
})(window.SPT);
