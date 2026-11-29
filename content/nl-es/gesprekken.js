/* Neerlandés para hispanohablantes — conversaciones guiadas sin IA (js/gesprek.js), una por unidad (el rollenspel).
   Opción [texto, traducción] = correcta; [texto, '✗ explicación'] = incorrecta o poco natural. {me} = tu nombre.
   Las excepciones se nombran siempre como «Excepción» con su razón. */
(function (S) {
  'use strict';
  if (!S.isCourse || !S.isCourse('nl-es')) return;
  const G = S.GESPREKKEN = S.GESPREKKEN || {};
  Object.assign(G, {
    /* ───────── A1 ───────── */
    'nl-a1-01': { who: 'Lotte', turns: [
      ['Hoi! Ik ben Lotte. Hoe heet jij?', '¡Hola! Soy Lotte. ¿Cómo te llamas?', [
        ['Hoi Lotte! Ik heet {me}.', '¡Hola, Lotte! Me llamo {me}.'],
        ['Ik ben heet {me}.', '✗ Se dice «ik heet» (me llamo) o «ik ben» (soy), pero no las dos juntas.'],
        ['Hoe heet jij?', '✗ Lotte te preguntó tu nombre: primero contesta tú.']]],
      ['Leuk je te ontmoeten! Waar kom je vandaan?', '¡Mucho gusto! ¿De dónde eres?', [
        ['Ik kom uit Colombia. En jij?', 'Soy de Colombia. ¿Y tú?'],
        ['Ik kom van Colombia.', '✗ Para el origen se usa «uit»: «Ik kom uit Colombia». «Van» no se usa aquí.'],
        ['Ik woon Colombia.', '✗ Falta la preposición: «Ik woon in Colombia». Y ella preguntó de dónde vienes: «Ik kom uit…».']]],
      ['Ik kom uit Utrecht. Spreek je Nederlands?', 'Soy de Utrecht. ¿Hablas neerlandés?', [
        ['Een beetje. Ik leer Nederlands.', 'Un poco. Estoy aprendiendo neerlandés.'],
        ['Ja, ik spreekt een beetje.', '✗ Con «ik» el verbo va sin -t: «ik spreek». La -t es para jij/hij/zij: «hij spreekt».'],
        ['Een beetje. Ik leren Nederlands.', '✗ Con «ik» se usa la raíz del verbo: «ik leer». «Leren» es el infinitivo.']]],
      ['Goed zo! Hoe gaat het met je?', '¡Muy bien! ¿Cómo estás?', [
        ['Goed, dank je! En met jou?', '¡Bien, gracias! ¿Y tú?'],
        ['Het gaat goed, dank u.', 'Bien, gracias (formal). Correcto, pero con una compañera de clase lo normal es «dank je».'],
        ['Ik ben goed, dank je.', '✗ Es una traducción literal del inglés. En neerlandés se dice «Het gaat goed» o simplemente «Goed».']]]
    ], end: ['Met mij ook goed! Tot morgen in de les!', '¡Yo también bien! ¡Hasta mañana en clase!'] },

    'nl-a1-02': { who: 'Daan', turns: [
      ['Wat een leuke foto! Wie is dat?', '¡Qué foto tan bonita! ¿Quién es?', [
        ['Dat is mijn moeder. Ze heet Rosa.', 'Es mi mamá. Se llama Rosa.'],
        ['Dat is mijn moeder. Ze heeft Rosa.', '✗ «Hebben» es tener. Para el nombre se usa «heten»: «Ze heet Rosa».'],
        ['Die is mijn moeder.', '✗ Para presentar a alguien se usa «Dat is…», aunque sea una persona.']]],
      ['Hoe oud is ze?', '¿Cuántos años tiene?', [
        ['Ze is vijftig jaar.', 'Tiene cincuenta años.'],
        ['Ze heeft vijftig jaar.', '✗ En neerlandés la edad va con «zijn» (ser), no con «hebben»: «Ze is vijftig (jaar)».'],
        ['Ze is vijftig jaren.', '✗ Después de un número se usa «jaar», en singular: «vijftig jaar».']]],
      ['Heb je broers of zussen?', '¿Tienes hermanos o hermanas?', [
        ['Ja, ik heb een broer en twee zussen.', 'Sí, tengo un hermano y dos hermanas.'],
        ['Ja, ik heb een broer en twee zusters.', 'Se entiende, pero «zuster» suele significar enfermera o monja. Para hermana se dice «zus».'],
        ['Ja, ik hebt een broer.', '✗ Con «ik» es «ik heb». «Hebt» es para «jij» (en preguntas: «heb jij»).']]],
      ['En wie is die man met de hond?', '¿Y quién es ese señor con el perro?', [
        ['Dat is mijn opa. Hij woont bij ons.', 'Es mi abuelo. Vive con nosotros.'],
        ['Dat is mijn opa. Hij wonen bij ons.', '✗ Con «hij» el verbo lleva -t: «hij woont».'],
        ['Dat is mijn opa. Zijn hond heet Max.', 'Es mi abuelo. Su perro se llama Max.']]]
    ], end: ['Wat een gezellige familie!', '¡Qué familia tan acogedora!'] },

    'nl-a1-03': { who: 'de ober', turns: [
      ['Goedemiddag! Wat wilt u drinken?', '¡Buenas tardes! ¿Qué desea tomar?', [
        ['Een koffie, alstublieft.', 'Un café, por favor.'],
        ['Ik wil een koffie, alstublieft.', 'Quiero un café, por favor. Correcto. Con «Ik wil graag…» suena aún más amable.'],
        ['Geef koffie.', '✗ Suena muy brusco. Mejor: «Een koffie, alstublieft» o «Ik wil graag een koffie».']]],
      ['Wilt u er iets bij eten?', '¿Desea comer algo con eso?', [
        ['Ja, graag. Een broodje kaas.', 'Sí, por favor. Un sándwich de queso.'],
        ['Ja, graag. Een kaas broodje.', '✗ En neerlandés el plato va primero: «een broodje kaas» (un pan de queso).'],
        ['Nee, dank je wel. Alleen koffie.', 'No, gracias. Solo café. Correcto, aunque al mesero se le dice mejor «dank u wel».']]],
      ['Verder nog iets?', '¿Algo más?', [
        ['Nee, dat is alles, dank u.', 'No, eso es todo, gracias.'],
        ['Nee, dat is alle.', '✗ «Eso es todo» se dice «dat is alles».'],
        ['Ja, een glas water, graag.', 'Sí, un vaso de agua, por favor.']]],
      ['Alstublieft, uw koffie en uw broodje. Eet smakelijk!', 'Aquí tiene su café y su sándwich. ¡Buen provecho!', [
        ['Dank u wel! Mag ik straks de rekening?', '¡Muchas gracias! ¿Me trae la cuenta luego?'],
        ['Dank u wel! Mag ik de rekening, alstublieft?', '¡Gracias! ¿Me trae la cuenta, por favor?'],
        ['Dank u wel! Ik wil betalen de rekening.', '✗ El orden está mal. Se dice «Ik wil de rekening betalen» (el infinitivo va al final) o «Mag ik de rekening?».']]]
    ], end: ['Natuurlijk. Dat is dan zeven euro vijftig.', 'Claro. Son siete euros con cincuenta.'] },

    'nl-a1-04': { who: 'Bram', turns: [
      ['Hoe laat sta je meestal op?', '¿A qué hora te levantas normalmente?', [
        ['Ik sta om zeven uur op.', 'Me levanto a las siete.'],
        ['Ik opsta om zeven uur.', '✗ «Opstaan» es un verbo separable: «op» va al final. «Ik sta om zeven uur op».'],
        ['Ik sta op om zeven uur.', 'Se entiende y se oye en el habla, pero lo normal es «op» al final: «Ik sta om zeven uur op».']]],
      ['En hoe ga je naar je werk?', '¿Y cómo vas al trabajo?', [
        ['Ik ga met de fiets.', 'Voy en bici.'],
        ['Ik fiets naar mijn werk.', 'Voy en bici a mi trabajo.'],
        ['Ik ga op de fiets naar werk.', '✗ Casi: falta «mijn» o «het»: «naar mijn werk» / «naar het werk». Y lo normal es «met de fiets».']]],
      ['Wat doe je ’s avonds?', '¿Qué haces por las noches?', [
        ['Ik kook en daarna kijk ik tv.', 'Cocino y después veo la tele.'],
        ['Ik kook en daarna ik kijk tv.', '✗ Después de «daarna» el verbo va en segundo lugar: «daarna kijk ik tv» (inversión).'],
        ['’s Avonds lees ik een boek.', 'Por la noche leo un libro.']]],
      ['Hoe laat ga je naar bed?', '¿A qué hora te acuestas?', [
        ['Om elf uur, meestal.', 'A las once, normalmente.'],
        ['Om half elf.', 'A las diez y media. Ojo: «half elf» es media hora ANTES de las once.'],
        ['Om elf uren.', '✗ Con la hora se dice «uur» en singular: «om elf uur».']]]
    ], end: ['Wat vroeg! Ik ga pas om één uur slapen.', '¡Qué temprano! Yo no me duermo hasta la una.'] },

    'nl-a1-05': { who: 'een Amsterdammer', turns: [
      ['Kan ik je helpen?', '¿Te puedo ayudar?', [
        ['Ja, graag. Waar is het Rijksmuseum?', 'Sí, por favor. ¿Dónde está el Rijksmuseum?'],
        ['Ja, graag. Waar is het station?', 'Sí, por favor. ¿Dónde está la estación?'],
        ['Ja. Waar is de Rijksmuseum?', '✗ «Museum» es una palabra «het»: «het Rijksmuseum».']]],
      ['Ga hier rechtdoor en neem de tweede straat links.', 'Sigue derecho y toma la segunda calle a la izquierda.', [
        ['Rechtdoor en dan de tweede straat links?', '¿Derecho y luego la segunda calle a la izquierda?'],
        ['Rechtdoor en de tweede straat rechts?', '✗ Dijo «links» (izquierda), no «rechts» (derecha).'],
        ['Sorry, kunt u dat herhalen?', 'Perdón, ¿puede repetirlo?']]],
      ['Ja, precies. Dan zie je het museum aan de rechterkant.', 'Exacto. Luego ves el museo a la derecha.', [
        ['Is het ver lopen?', '¿Está lejos a pie?'],
        ['Is het ver?', '¿Está lejos?'],
        ['Is het lang?', '✗ «Lang» es largo. Para distancia se dice «ver».']]],
      ['Nee hoor, tien minuten lopen.', 'No, a diez minutos caminando.', [
        ['Dank je wel! Fijne dag!', '¡Muchas gracias! ¡Que tengas buen día!'],
        ['Hartelijk bedankt!', '¡Muchísimas gracias!'],
        ['Graag gedaan!', '✗ «Graag gedaan» es «de nada»: lo dice quien ayudó, no quien da las gracias.']]]
    ], end: ['Graag gedaan! Veel plezier in het museum.', '¡De nada! Que disfrutes el museo.'] },

    'nl-a1-06': { who: 'de verkoopster', turns: [
      ['Goedemiddag! Kan ik u helpen?', '¡Buenas tardes! ¿Le puedo ayudar?', [
        ['Ja, graag. Hoeveel kost deze jas?', 'Sí, por favor. ¿Cuánto cuesta esta chaqueta?'],
        ['Ja. Hoeveel kost dit jas?', '✗ «Jas» es una palabra «de», así que es «deze jas». «Dit» solo va con palabras «het».'],
        ['Ik kijk alleen even, dank u.', 'Solo estoy mirando, gracias.']]],
      ['Hij kost negentig euro. Vandaag is er twintig procent korting!', 'Cuesta noventa euros. ¡Hoy hay veinte por ciento de descuento!', [
        ['Mooi! Heeft u hem ook in maat M?', '¡Qué bien! ¿La tiene también en talla M?'],
        ['Mooi! Heeft u het ook in maat M?', '✗ La chaqueta es «de jas», así que se dice «hem» (él). «Het» solo para palabras «het».'],
        ['Heeft u hem ook in het blauw?', '¿La tiene también en azul?']]],
      ['Ja, alstublieft. Wilt u hem passen?', 'Sí, aquí tiene. ¿Se la quiere probar?', [
        ['Ja, graag. Waar zijn de paskamers?', 'Sí, por favor. ¿Dónde están los probadores?'],
        ['Ja, graag. Hij past goed!', 'Sí. ¡Me queda bien!'],
        ['Ja, ik wil hem proberen.', '✗ Para ropa se dice «passen» (probarse). «Proberen» es intentar.']]],
      ['Hoe wilt u betalen?', '¿Cómo quiere pagar?', [
        ['Met de pinpas, graag.', 'Con tarjeta, por favor.'],
        ['Kan ik pinnen?', '¿Puedo pagar con tarjeta?'],
        ['Met kaart, alstublieft.', 'Se entiende. Pero en los Países Bajos se dice casi siempre «pinnen» o «met de pinpas».']]]
    ], end: ['Prima. Alstublieft, uw bon. Fijne dag nog!', 'Perfecto. Aquí tiene su recibo. ¡Que tenga buen día!'] },

    'nl-a1-07': { who: 'Sem', turns: [
      ['Hoi! Wat voor weer is het bij jou?', '¡Hola! ¿Qué tiempo hace donde estás?', [
        ['Het is warm en de zon schijnt.', 'Hace calor y hace sol.'],
        ['Het is heet vandaag. Dertig graden!', 'Hoy hace muchísimo calor. ¡Treinta grados!'],
        ['Het maakt warm.', '✗ Traducción literal de «hace calor». En neerlandés: «Het is warm».']]],
      ['Hier regent het en het is maar vijf graden.', 'Aquí llueve y hace solo cinco grados.', [
        ['Wat koud! Ik hou niet van regen.', '¡Qué frío! No me gusta la lluvia.'],
        ['Brr! Is het altijd zo koud?', '¡Brr! ¿Siempre hace tanto frío?'],
        ['Wat koud! Ik hou niet de regen.', '✗ «Houden van» siempre lleva «van»: «Ik hou niet van regen».']]],
      ['Kun je schaatsen?', '¿Sabes patinar sobre hielo?', [
        ['Nee, dat kan ik niet. Maar ik kan goed zwemmen.', 'No, no sé. Pero sé nadar bien.'],
        ['Nee, ik kan niet schaatsen.', 'No, no sé patinar.'],
        ['Nee, ik kan niet schaatst.', '✗ Después de «kunnen» va el infinitivo: «ik kan niet schaatsen».']]],
      ['Kom je een keer naar Groningen?', '¿Vienes alguna vez a Groninga?', [
        ['Ja, graag! Maar in de zomer.', '¡Sí, me encantaría! Pero en verano.'],
        ['Misschien in juli. Dan is het warmer.', 'Quizás en julio. Entonces hace más calor.'],
        ['Ja, ik kom in de winter, ik hou van kou!', '¡Sí, voy en invierno, me encanta el frío! Correcto (y valiente).']]]
    ], end: ['Leuk! Dan gaan we samen fietsen.', '¡Genial! Entonces vamos juntos en bici.'] },

    'nl-a1-08': { who: 'Thijs', turns: [
      ['Wat doe je graag in je vrije tijd?', '¿Qué te gusta hacer en tu tiempo libre?', [
        ['Ik voetbal graag en ik lees veel.', 'Me gusta jugar fútbol y leo mucho.'],
        ['Ik speel graag gitaar.', 'Me gusta tocar la guitarra.'],
        ['Ik graag voetbal.', '✗ El verbo va en segundo lugar y «graag» después: «Ik voetbal graag».']]],
      ['Hoe vaak sport je?', '¿Con qué frecuencia haces deporte?', [
        ['Twee keer per week.', 'Dos veces por semana.'],
        ['Bijna elke dag.', 'Casi todos los días.'],
        ['Twee keren per week.', '✗ Con un número se dice «keer» en singular: «twee keer».']]],
      ['Ik hou van muziek en gamen. Speel jij ook games?', 'A mí me gustan la música y los videojuegos. ¿Tú también juegas?', [
        ['Soms, maar niet vaak.', 'A veces, pero no a menudo.'],
        ['Ja! Zullen we samen gamen?', '¡Sí! ¿Jugamos juntos?'],
        ['Nee, ik speel niet games.', '✗ Con un sustantivo sin artículo la negación es «geen»: «Ik speel geen games».']]],
      ['Zullen we zaterdag samen iets doen?', '¿Hacemos algo juntos el sábado?', [
        ['Goed idee! Zullen we gaan zwemmen?', '¡Buena idea! ¿Vamos a nadar?'],
        ['Ja, leuk! Wat wil je doen?', '¡Sí, qué bien! ¿Qué quieres hacer?'],
        ['Ja, leuk! Wij gaan zwemmen zaterdag?', '✗ En una pregunta el verbo va primero: «Gaan we zaterdag zwemmen?».']]]
    ], end: ['Top, dan gaan we zaterdag zwemmen!', '¡Genial, entonces el sábado vamos a nadar!'] },

    'nl-a1-09': { who: 'Anouk', turns: [
      ['Met Anouk. U belt over het appartement?', 'Habla Anouk. ¿Llama por el apartamento?', [
        ['Ja, goedemiddag. Hoeveel slaapkamers heeft het?', 'Sí, buenas tardes. ¿Cuántos dormitorios tiene?'],
        ['Ja. Hoeveel slaapkamers heeft hij?', '✗ «Appartement» es una palabra «het», así que se dice «het», no «hij».'],
        ['Ja. Is het appartement nog vrij?', 'Sí. ¿El apartamento sigue disponible?']]],
      ['Twee slaapkamers en een kleine keuken.', 'Dos dormitorios y una cocina pequeña.', [
        ['Is er ook een balkon?', '¿Tiene también balcón?'],
        ['Heeft het ook een balkon?', '¿Tiene también balcón?'],
        ['Is er ook balkon?', '✗ Falta el artículo: «Is er ook een balkon?».']]],
      ['Ja, een balkon op het zuiden. De huur is 1.400 euro per maand.', 'Sí, un balcón orientado al sur. El alquiler es de 1400 euros al mes.', [
        ['Is dat met gas en licht?', '¿Eso incluye gas y luz?'],
        ['Dat is een beetje duur.', 'Es un poco caro.'],
        ['Is dat met inclusief gas en licht?', '✗ «Met» e «inclusief» significan lo mismo aquí; usa uno: «inclusief gas en licht».']]],
      ['Nee, dat is exclusief. Wilt u het komen bekijken?', 'No, eso no está incluido. ¿Quiere venir a verlo?', [
        ['Ja, graag. Kan het morgen?', 'Sí, por favor. ¿Puede ser mañana?'],
        ['Ja, graag. Kan ik morgen om vijf uur komen?', 'Sí. ¿Puedo ir mañana a las cinco?'],
        ['Ja. Ik kom morgen kijken het.', '✗ Mejor: «Ik kom het morgen bekijken». El pronombre va pronto y el infinitivo al final.']]]
    ], end: ['Prima, tot morgen om vijf uur!', '¡Perfecto, hasta mañana a las cinco!'] },

    'nl-a1-10': { who: 'Femke', turns: [
      ['Hé! Heb je zin om iets te doen dit weekend?', '¡Hola! ¿Tienes ganas de hacer algo este fin de semana?', [
        ['Ja! Zullen we zaterdag naar de film gaan?', '¡Sí! ¿Vamos al cine el sábado?'],
        ['Ja! Heb jij zin in een terrasje?', '¡Sí! ¿Te apetece tomar algo en una terraza?'],
        ['Ja! Zullen we gaan naar de film?', '✗ El infinitivo va al final: «Zullen we naar de film gaan?».']]],
      ['Zaterdag kan ik niet, dan werk ik. Zondag wel!', 'El sábado no puedo, trabajo. ¡El domingo sí!', [
        ['Oké, zondag dan. Hoe laat?', 'Está bien, el domingo entonces. ¿A qué hora?'],
        ['Jammer! Dan zondag. Om drie uur?', '¡Qué pena! Entonces el domingo. ¿A las tres?'],
        ['Oké, zondag dan. Hoeveel laat?', '✗ «¿A qué hora?» se dice «Hoe laat?».']]],
      ['Om drie uur is goed. Waar spreken we af?', 'A las tres está bien. ¿Dónde quedamos?', [
        ['Bij het Centraal Station?', '¿En la Estación Central?'],
        ['Zullen we afspreken bij het café op de hoek?', '¿Quedamos en el café de la esquina?'],
        ['Op het Centraal Station?', 'Se entiende, pero para quedar en un lugar se dice «bij het station» (junto a / en la estación).']]],
      ['Top! Wat voor film gaan we kijken?', '¡Genial! ¿Qué película vamos a ver?', [
        ['Een comedy, lijkt me leuk.', 'Una comedia, me parece divertido.'],
        ['Kies jij maar!', '¡Elige tú!'],
        ['Ik weet niet nog.', '✗ El orden es «Ik weet het nog niet» (no lo sé todavía).']]]
    ], end: ['Leuk, tot zondag!', '¡Qué bien, hasta el domingo!'] },

    /* ───────── A2 ───────── */
    'nl-a2-01': { who: 'Sanne', turns: [
      ['Goedemorgen! Hoe was je weekend?', '¡Buenos días! ¿Qué tal tu fin de semana?', [
        ['Leuk! Ik heb met vrienden gefietst.', '¡Bien! Fui en bici con amigos.'],
        ['Rustig. Ik heb lekker uitgeslapen.', 'Tranquilo. Dormí hasta tarde.'],
        ['Leuk! Ik heb met vrienden gefietsd.', '✗ La regla de ’t kofschip: «fietsen» tiene raíz «fiets», que termina en -s, así que el participio lleva -t: «gefietst».']]],
      ['Wat heb je nog meer gedaan?', '¿Qué más hiciste?', [
        ['Zondag ben ik naar mijn ouders gegaan.', 'El domingo fui a ver a mis padres.'],
        ['Zondag heb ik naar mijn ouders gegaan.', '✗ Los verbos de movimiento hacia un lugar usan «zijn»: «ik ben gegaan».'],
        ['Ik heb een film gekeken.', 'Vi una película.']]],
      ['Gezellig! Ik heb het hele weekend series gekeken.', '¡Qué bien! Yo pasé todo el finde viendo series.', [
        ['Welke serie heb je gekeken?', '¿Qué serie viste?'],
        ['Was het leuk?', '¿Estuvo bien?'],
        ['Welke serie heb je gekijkt?', '✗ «Kijken» es irregular. Excepción: su participio es «gekeken», no «gekijkt».']]],
      ['Een Deense misdaadserie. Echt spannend! Zullen we koffie halen?', 'Una serie policiaca danesa. ¡Muy emocionante! ¿Vamos por un café?', [
        ['Goed idee! Ik heb nog niet ontbeten.', '¡Buena idea! Todavía no he desayunado.'],
        ['Ja, lekker!', '¡Sí, qué rico!'],
        ['Goed idee! Ik ben nog niet ontbeten.', '✗ «Ontbijten» va con «hebben»: «Ik heb nog niet ontbeten».']]]
    ], end: ['Kom, dan gaan we!', '¡Ven, vamos!'] },

    'nl-a2-02': { who: 'Mark', turns: [
      ['Waar ben je op vakantie geweest?', '¿Adónde fuiste de vacaciones?', [
        ['Ik ben naar Peru geweest.', 'Fui a Perú.'],
        ['Ik ben in Peru geweest.', 'Estuve en Perú.'],
        ['Ik heb naar Peru geweest.', '✗ «Zijn» usa «zijn» como auxiliar: «Ik ben … geweest».']]],
      ['Wat leuk! Met wie ben je gegaan?', '¡Qué bien! ¿Con quién fuiste?', [
        ['Met mijn zus. We zijn twee weken gebleven.', 'Con mi hermana. Nos quedamos dos semanas.'],
        ['Alleen. Dat vond ik heel fijn.', 'Solo/a. Me gustó mucho.'],
        ['Met mijn zus. We hebben twee weken gebleven.', '✗ «Blijven» usa «zijn» aunque no sea movimiento. Excepción: es un verbo de estado que en neerlandés va con «zijn». «We zijn gebleven».']]],
      ['Wat hebben jullie gezien?', '¿Qué vieron?', [
        ['We hebben Machu Picchu gezien. Prachtig!', 'Vimos Machu Picchu. ¡Precioso!'],
        ['We hebben Machu Picchu gezeen.', '✗ «Zien» es irregular: el participio es «gezien».'],
        ['We hebben veel gewandeld in de bergen.', 'Caminamos mucho en la montaña.']]],
      ['En het eten?', '¿Y la comida?', [
        ['Heerlijk! Ik heb elke dag ceviche gegeten.', '¡Riquísima! Comí ceviche todos los días.'],
        ['Heel lekker, maar soms een beetje pittig.', 'Muy rica, pero a veces un poco picante.'],
        ['Heerlijk! Ik heb elke dag ceviche geëet.', '✗ «Eten» es irregular: el participio es «gegeten».']]]
    ], end: ['Daar wil ik ook een keer heen!', '¡Yo también quiero ir algún día!'] },

    'nl-a2-03': { who: 'de loketmedewerker', turns: [
      ['Goedemorgen, waarmee kan ik u helpen?', 'Buenos días, ¿en qué le puedo ayudar?', [
        ['Een kaartje naar Maastricht, alstublieft.', 'Un boleto a Maastricht, por favor.'],
        ['Ik wil graag een retourtje Maastricht.', 'Quisiera un boleto de ida y vuelta a Maastricht.'],
        ['Een kaart naar Maastricht.', 'Se entiende, pero para el tren se dice «kaartje». Y añade «alstublieft».']]],
      ['Enkele reis of retour?', '¿Solo ida o ida y vuelta?', [
        ['Enkele reis, alstublieft.', 'Solo ida, por favor.'],
        ['Retour, graag.', 'Ida y vuelta, por favor.'],
        ['Een reis enkele.', '✗ Se dice «enkele reis».']]],
      ['Dat is 27 euro. De trein vertrekt om 10.15 uur van spoor 5b.', 'Son 27 euros. El tren sale a las 10:15 del andén 5b.', [
        ['Moet ik overstappen?', '¿Tengo que hacer transbordo?'],
        ['Spoor 5b? Dank u. Moet ik ergens overstappen?', '¿Andén 5b? Gracias. ¿Tengo que transbordar en algún sitio?'],
        ['Moet ik overstap?', '✗ Después de «moeten» va el infinitivo: «Moet ik overstappen?».']]],
      ['Ja, in Utrecht. Daar heeft u acht minuten.', 'Sí, en Utrecht. Allí tiene ocho minutos.', [
        ['Prima, dank u wel!', '¡Perfecto, muchas gracias!'],
        ['Hoe laat kom ik in Maastricht aan?', '¿A qué hora llego a Maastricht?'],
        ['Hoe laat ik kom aan in Maastricht?', '✗ En una pregunta el verbo va justo después de la palabra interrogativa, y «aan» al final: «Hoe laat kom ik in Maastricht aan?».']]]
    ], end: ['Om 12.40 uur. Goede reis!', 'A las 12:40. ¡Buen viaje!'] },

    'nl-a2-04': { who: 'dokter De Vries', turns: [
      ['Goedemiddag. Wat is er aan de hand?', 'Buenas tardes. ¿Qué le pasa?', [
        ['Ik heb hoofdpijn en ik ben erg moe.', 'Tengo dolor de cabeza y estoy muy cansado/a.'],
        ['Ik voel me niet lekker. Ik heb koorts.', 'No me siento bien. Tengo fiebre.'],
        ['Ik heb pijn de hoofd.', '✗ En neerlandés se forma una palabra: «hoofdpijn» (dolor de cabeza).']]],
      ['Sinds wanneer heeft u dat?', '¿Desde cuándo lo tiene?', [
        ['Sinds drie dagen.', 'Desde hace tres días.'],
        ['Al drie dagen.', 'Ya hace tres días.'],
        ['Voor drie dagen.', '✗ «Voor drie dagen» es «durante/para tres días». Para «desde hace» se dice «sinds» o «al».']]],
      ['U moet veel drinken en rust nemen.', 'Tiene que beber mucho y descansar.', [
        ['Mag ik wel sporten?', '¿Puedo hacer deporte?'],
        ['Moet ik medicijnen nemen?', '¿Tengo que tomar medicinas?'],
        ['Mag ik wel sport?', '✗ Después de «mogen» va un verbo en infinitivo: «Mag ik wel sporten?».']]],
      ['Liever niet. U kunt beter een paar dagen thuisblijven.', 'Mejor no. Es mejor que se quede en casa unos días.', [
        ['Oké, dank u wel, dokter.', 'De acuerdo, muchas gracias, doctor/a.'],
        ['Mag ik een briefje voor mijn werk?', '¿Me puede dar una nota para el trabajo?'],
        ['Oké, dank je, dokter.', 'Se entiende, pero al médico normalmente se le habla de «u»: «dank u wel».']]]
    ], end: ['Graag gedaan. Beterschap!', 'De nada. ¡Que se mejore!'] },

    'nl-a2-05': { who: 'Emma', turns: [
      ['Welke stad is beter om te studeren: Amsterdam of Utrecht?', '¿Qué ciudad es mejor para estudiar: Ámsterdam o Utrecht?', [
        ['Utrecht is rustiger en goedkoper.', 'Utrecht es más tranquila y más barata.'],
        ['Amsterdam is drukker, maar ook leuker.', 'Ámsterdam tiene más ajetreo, pero también es más divertida.'],
        ['Utrecht is meer rustig.', '✗ Los adjetivos cortos usan -er: «rustiger». «Meer» no se usa así.']]],
      ['Is Amsterdam veel duurder?', '¿Ámsterdam es mucho más cara?', [
        ['Ja, het is de duurste stad van Nederland.', 'Sí, es la ciudad más cara de los Países Bajos.'],
        ['Ja, een kamer is daar duurder dan in Utrecht.', 'Sí, una habitación allí es más cara que en Utrecht.'],
        ['Ja, duurder als Utrecht.', 'Se oye mucho, pero la forma correcta tras un comparativo es «dan»: «duurder dan Utrecht».']]],
      ['Ben jij ooit in Utrecht geweest?', '¿Alguna vez has estado en Utrecht?', [
        ['Ja, twee keer. Het is een heel mooie stad.', 'Sí, dos veces. Es una ciudad muy bonita.'],
        ['Nee, nog nooit.', 'No, nunca.'],
        ['Ja, het is een heel mooi stad.', '✗ «Stad» es palabra «de»: el adjetivo lleva -e: «een mooie stad».']]],
      ['Welke stad vind jij het best?', '¿Qué ciudad te parece la mejor?', [
        ['Ik vind Utrecht het best voor jou.', 'Creo que Utrecht es la mejor para ti.'],
        ['Utrecht! Het is gezellig en niet te groot.', '¡Utrecht! Es acogedora y no demasiado grande.'],
        ['Ik vind Utrecht het goedst.', '✗ Excepción: «goed» es irregular: goed – beter – best. Nunca «goedst».']]]
    ], end: ['Dank je! Dan ga ik naar Utrecht.', '¡Gracias! Entonces me voy a Utrecht.'] },

    'nl-a2-06': { who: 'mevrouw Bakker', turns: [
      ['Welkom. Vertelt u eens iets over uzelf.', 'Bienvenido/a. Cuénteme algo sobre usted.', [
        ['Ik ben {me} en ik heb drie jaar in een hotel gewerkt.', 'Soy {me} y trabajé tres años en un hotel.'],
        ['Ik heet {me}. Ik werk al twee jaar in de horeca.', 'Me llamo {me}. Llevo dos años trabajando en hostelería.'],
        ['Ik ben {me} en ik heb drie jaren in een hotel gewerkt.', '✗ Después de un número: «drie jaar» en singular.']]],
      ['Welke talen spreekt u?', '¿Qué idiomas habla?', [
        ['Spaans, Engels en een beetje Nederlands.', 'Español, inglés y un poco de neerlandés.'],
        ['Ik spreek Spaans en Engels, en ik leer Nederlands.', 'Hablo español e inglés, y estoy aprendiendo neerlandés.'],
        ['Ik spreek spaans en engels.', '✗ Los idiomas se escriben con mayúscula en neerlandés: «Spaans», «Engels».']]],
      ['Waarom wilt u bij ons werken?', '¿Por qué quiere trabajar con nosotros?', [
        ['Omdat ik graag met mensen werk.', 'Porque me gusta trabajar con gente.'],
        ['Omdat uw hotel een goede naam heeft.', 'Porque su hotel tiene buena reputación.'],
        ['Omdat ik werk graag met mensen.', '✗ Después de «omdat» el verbo va al final: «omdat ik graag met mensen werk».']]],
      ['Heeft u nog vragen?', '¿Tiene alguna pregunta?', [
        ['Ja, wat zijn de werktijden?', 'Sí, ¿cuál es el horario de trabajo?'],
        ['Moet ik ook in het weekend werken?', '¿También tengo que trabajar los fines de semana?'],
        ['Ja, wat zijn je werktijden?', '✗ En una entrevista se habla de «u»: «uw werktijden» o «de werktijden».']]]
    ], end: ['Goede vragen. U hoort binnen een week van ons.', 'Buenas preguntas. Tendrá noticias nuestras en una semana.'] },

    'nl-a2-07': { who: 'Daan', turns: [
      ['Ben jij dat op die foto? Waar woonde je toen?', '¿Eres tú en esa foto? ¿Dónde vivías entonces?', [
        ['Ja! Toen woonde ik in Cali.', '¡Sí! Entonces vivía en Cali.'],
        ['Ja! Toen ik woonde in Cali.', '✗ Después de «toen» (entonces) el verbo va segundo: «Toen woonde ik in Cali».'],
        ['Ja, ik woonde toen bij mijn oma.', 'Sí, entonces vivía con mi abuela.']]],
      ['Wat deed je altijd na school?', '¿Qué hacías siempre después del colegio?', [
        ['Ik speelde altijd buiten met mijn vrienden.', 'Siempre jugaba afuera con mis amigos.'],
        ['Ik voetbalde elke middag.', 'Jugaba fútbol todas las tardes.'],
        ['Ik speelden altijd buiten.', '✗ Con «ik» el pasado es singular: «ik speelde». «-den» es plural.']]],
      ['Hoe was je als kind?', '¿Cómo eras de niño/a?', [
        ['Ik was heel verlegen.', 'Era muy tímido/a.'],
        ['Ik was druk en ik praatte veel.', 'Era muy inquieto/a y hablaba mucho.'],
        ['Ik ben verlegen geweest.', 'Gramaticalmente correcto, pero para describir cómo eras en el pasado se usa el imperfecto: «Ik was verlegen».']]],
      ['Ik ging elke zomer naar de camping. En jij?', 'Yo iba de campamento cada verano. ¿Y tú?', [
        ['Wij gingen altijd naar het strand.', 'Nosotros siempre íbamos a la playa.'],
        ['Wij gaten altijd naar het strand.', '✗ «Gaan» es irregular: el pasado es «ging / gingen».'],
        ['Wij bleven meestal thuis.', 'Nosotros normalmente nos quedábamos en casa.']]]
    ], end: ['Wat mooi! Je moet me meer foto’s laten zien.', '¡Qué bonito! Tienes que enseñarme más fotos.'] },

    'nl-a2-08': { who: 'Fleur', turns: [
      ['Wat zijn je plannen voor volgend jaar?', '¿Qué planes tienes para el próximo año?', [
        ['Ik ga een cursus Nederlands volgen.', 'Voy a hacer un curso de neerlandés.'],
        ['Ik wil verhuizen om dichter bij mijn werk te wonen.', 'Quiero mudarme para vivir más cerca del trabajo.'],
        ['Ik ga volgen een cursus.', '✗ El infinitivo va al final: «Ik ga een cursus volgen».']]],
      ['Waarom wil je Nederlands leren?', '¿Por qué quieres aprender neerlandés?', [
        ['Om hier een goede baan te vinden.', 'Para encontrar un buen trabajo aquí.'],
        ['Om met mijn buren te praten.', 'Para hablar con mis vecinos.'],
        ['Om te vinden een baan.', '✗ Con «om … te» el infinitivo va al final: «om een baan te vinden».']]],
      ['Zal ik je helpen met oefenen?', '¿Te ayudo a practicar?', [
        ['Ja, graag! Dat is heel lief.', '¡Sí, por favor! Eres muy amable.'],
        ['Graag! Zullen we elke week een uur praten?', '¡Sí! ¿Hablamos una hora cada semana?'],
        ['Ja, je zal me helpen.', '✗ «Zal ik…?» es una oferta. Para aceptar basta «Ja, graag!».']]],
      ['Zullen we dinsdag beginnen?', '¿Empezamos el martes?', [
        ['Dinsdag is perfect.', 'El martes es perfecto.'],
        ['Dinsdag kan ik niet. Woensdag?', 'El martes no puedo. ¿El miércoles?'],
        ['Dinsdag ik kan niet.', '✗ Si la frase empieza con «dinsdag», el verbo va segundo: «Dinsdag kan ik niet».']]]
    ], end: ['Afgesproken!', '¡Trato hecho!'] },

    'nl-a2-09': { who: 'Jeroen', turns: [
      ['Wat gaan we koken?', '¿Qué vamos a cocinar?', [
        ['Arepas! Dat is typisch Colombiaans en Venezolaans.', '¡Arepas! Es típico de Colombia y Venezuela.'],
        ['Guacamole met tortillachips.', 'Guacamole con totopos.'],
        ['We gaan koken arepas.', '✗ El infinitivo va al final: «We gaan arepas koken».']]],
      ['Wat hebben we nodig?', '¿Qué necesitamos?', [
        ['Maïsmeel, water, zout en kaas.', 'Harina de maíz, agua, sal y queso.'],
        ['We hebben maïsmeel nodig, en kaas.', 'Necesitamos harina de maíz, y queso.'],
        ['We nodig hebben maïsmeel.', '✗ «Nodig hebben» se separa: «We hebben maïsmeel nodig».']]],
      ['Hoeveel kaas? Ik heb nog een stuk.', '¿Cuánto queso? Tengo un trozo.', [
        ['Hoeveel heb je er nog?', '¿Cuánto te queda?'],
        ['Een stuk is genoeg.', 'Un trozo es suficiente.'],
        ['Ik heb ook twee. ', '✗ Con un número sin sustantivo se necesita «er»: «Ik heb er ook twee».']]],
      ['Wat moet ik eerst doen?', '¿Qué hago primero?', [
        ['Eerst meng je het meel met water en zout.', 'Primero mezclas la harina con agua y sal.'],
        ['Doe eerst het meel in een kom.', 'Primero pon la harina en un bol.'],
        ['Eerst je mengt het meel.', '✗ Después de «eerst» el verbo va segundo: «Eerst meng je het meel».']]]
    ], end: ['Ruikt al lekker!', '¡Ya huele rico!'] },

    'nl-a2-10': { who: 'Thijs', turns: [
      ['Ik mis je! Hoe voel je je?', '¡Te extraño! ¿Cómo te sientes?', [
        ['Ik mis jou ook. Ik voel me een beetje moe.', 'Yo también te extraño. Me siento un poco cansado/a.'],
        ['Goed! Ik ben blij dat ik je zie.', '¡Bien! Me alegra verte.'],
        ['Ik voel mij moe.', 'Correcto, aunque al hablar lo normal es «Ik voel me moe».']]],
      ['Wanneer kom je naar Amsterdam?', '¿Cuándo vienes a Ámsterdam?', [
        ['Als ik vakantie heb, kom ik.', 'Cuando tenga vacaciones, voy.'],
        ['Als het lukt, in april.', 'Si se puede, en abril.'],
        ['Als ik heb vakantie, ik kom.', '✗ Después de «als» el verbo va al final («als ik vakantie heb») y luego viene el verbo principal: «kom ik».']]],
      ['Wat wil je doen als je hier bent?', '¿Qué quieres hacer cuando estés aquí?', [
        ['Als het mooi weer is, gaan we fietsen.', 'Si hace buen tiempo, vamos en bici.'],
        ['Ik wil naar de Keukenhof.', 'Quiero ir al Keukenhof.'],
        ['Als het mooi weer is, we gaan fietsen.', '✗ Tras una frase con «als» el verbo principal va primero: «…, gaan we fietsen».']]],
      ['En als het regent?', '¿Y si llueve?', [
        ['Dan gaan we naar een museum.', 'Entonces vamos a un museo.'],
        ['Dan blijven we lekker thuis.', 'Entonces nos quedamos en casa a gusto.'],
        ['Dan we gaan naar een museum.', '✗ Después de «dan» el verbo va segundo: «Dan gaan we…».']]]
    ], end: ['Ik kan niet wachten!', '¡No puedo esperar!'] },

    /* ───────── B1 ───────── */
    'nl-b1-01': { who: 'Ruben', turns: [
      ['Vanaf volgende maand mogen we niet meer thuiswerken. Wat vind jij?', 'Desde el mes que viene ya no podemos trabajar desde casa. ¿Tú qué opinas?', [
        ['Ik vind het geen goed idee.', 'No me parece buena idea.'],
        ['Ik ben het er niet mee eens.', 'No estoy de acuerdo.'],
        ['Ik ben niet eens.', '✗ La expresión es «het (er) mee eens zijn»: «Ik ben het er niet mee eens».']]],
      ['Waarom niet?', '¿Por qué no?', [
        ['Omdat ik thuis veel beter kan concentreren.', 'Porque en casa me concentro mucho mejor.'],
        ['Ik reis elke dag twee uur, dus thuis bespaar ik tijd.', 'Viajo dos horas cada día, así que en casa ahorro tiempo.'],
        ['Omdat ik kan thuis beter concentreren.', '✗ Con «omdat» los verbos van al final: «omdat ik me thuis beter kan concentreren».']]],
      ['Maar op kantoor kunnen we beter samenwerken.', 'Pero en la oficina colaboramos mejor.', [
        ['Daar heb je gelijk in.', 'En eso tienes razón.'],
        ['Dat klopt, maar twee dagen per week is genoeg.', 'Es cierto, pero dos días por semana es suficiente.'],
        ['Je hebt recht.', '✗ «Tener razón» es «gelijk hebben»: «Je hebt gelijk». «Recht hebben op» es tener derecho a algo.']]],
      ['Zullen we een voorstel doen aan de baas?', '¿Le hacemos una propuesta al jefe?', [
        ['Goed plan. Laten we het opschrijven.', 'Buen plan. Vamos a escribirlo.'],
        ['Ja, dat lijkt me verstandig.', 'Sí, me parece sensato.'],
        ['Ja, laten we het schrijven op.', '✗ «Opschrijven» es separable; en infinitivo va junto y al final: «laten we het opschrijven».']]]
    ], end: ['Top, ik maak een afspraak met haar.', 'Genial, pido una cita con ella.'] },

    'nl-b1-02': { who: 'de makelaar', turns: [
      ['Dit is de woonkamer. Wat vindt u ervan?', 'Esta es la sala. ¿Qué le parece?', [
        ['Mooi licht! Hoe hoog zijn de servicekosten?', '¡Qué luz tan bonita! ¿De cuánto son los gastos de comunidad?'],
        ['Hij is groter dan ik dacht.', 'Es más grande de lo que pensaba.'],
        ['Ik vind het mooi ervan.', '✗ Se contesta sin «ervan»: «Ik vind het mooi».']]],
      ['Vijfenzeventig euro per maand. De borg is één maand huur.', 'Setenta y cinco euros al mes. El depósito es un mes de alquiler.', [
        ['Is dat de buurt waar veel studenten wonen?', '¿Es el barrio donde viven muchos estudiantes?'],
        ['Hoe zijn de buren?', '¿Cómo son los vecinos?'],
        ['Is dat de buurt die veel studenten wonen?', '✗ Para un lugar se usa «waar»: «de buurt waar veel studenten wonen».']]],
      ['Het is een rustige buurt. De buren die hiernaast wonen, zijn erg aardig.', 'Es un barrio tranquilo. Los vecinos de al lado son muy amables.', [
        ['Is er een supermarkt in de buurt?', '¿Hay un supermercado cerca?'],
        ['Mag ik ook de slaapkamer zien die aan de achterkant ligt?', '¿Puedo ver también el dormitorio que da a la parte de atrás?'],
        ['Mag ik de slaapkamer zien dat achter ligt?', '✗ «Slaapkamer» es palabra «de», así que el relativo es «die», no «dat».']]],
      ['Natuurlijk. Heeft u nog vragen?', 'Claro. ¿Tiene alguna pregunta más?', [
        ['Vanaf wanneer is het appartement beschikbaar?', '¿Desde cuándo está disponible el apartamento?'],
        ['Mogen er huisdieren in het appartement?', '¿Se permiten mascotas?'],
        ['Wanneer kan ik in?', 'Se entiende en el habla, pero mejor completo: «Wanneer kan ik erin?» o «Wanneer kan ik er wonen?».']]]
    ], end: ['Per 1 maart. Ik stuur u de informatie per mail.', 'Desde el 1 de marzo. Le mando la información por correo.'] },

    'nl-b1-03': { who: 'de toerist', turns: [
      ['Hoe wordt deze kaas gemaakt?', '¿Cómo se hace este queso?', [
        ['De melk wordt eerst verwarmd.', 'Primero se calienta la leche.'],
        ['Hij wordt van koeienmelk gemaakt.', 'Se hace con leche de vaca.'],
        ['De melk is eerst verwarmen.', '✗ La voz pasiva se forma con «worden» + participio: «wordt verwarmd».']]],
      ['En door wie wordt de kaas gedragen?', '¿Y quién lleva el queso?', [
        ['Door de kaasdragers. Ze dragen witte kleren.', 'Los cargadores de queso. Visten de blanco.'],
        ['Hij wordt door de kaasdragers gedragen.', 'Es llevado por los cargadores de queso.'],
        ['Van de kaasdragers.', '✗ En la pasiva el agente va con «door», no con «van».']]],
      ['Sinds wanneer bestaat deze markt?', '¿Desde cuándo existe este mercado?', [
        ['Sinds de zestiende eeuw, denk ik.', 'Desde el siglo XVI, creo.'],
        ['Hij wordt al eeuwen gehouden.', 'Se celebra desde hace siglos.'],
        ['Sinds zestiende eeuw.', '✗ Falta el artículo: «sinds de zestiende eeuw».']]],
      ['Waar wordt de kaas verkocht?', '¿Dónde se vende el queso?', [
        ['Hier op de markt en in de winkels in de stad.', 'Aquí en el mercado y en las tiendas de la ciudad.'],
        ['Hij wordt over de hele wereld verkocht.', 'Se vende en todo el mundo.'],
        ['Hij is verkocht in de winkels.', 'Ojo: «is verkocht» significa «ya fue vendido». Para algo habitual: «wordt verkocht».']]]
    ], end: ['Wat interessant! Mag ik een stukje proeven?', '¡Qué interesante! ¿Puedo probar un trocito?'] },

    'nl-b1-04': { who: 'Tom', turns: [
      ['Wat zou jij doen als je de loterij won?', '¿Qué harías si ganaras la lotería?', [
        ['Als ik de loterij won, zou ik een huis kopen.', 'Si ganara la lotería, compraría una casa.'],
        ['Ik zou eerst een grote reis maken.', 'Primero haría un gran viaje.'],
        ['Als ik de loterij win, ik zou een huis kopen.', '✗ Para algo imaginario se usa el pasado («won») y después el verbo va primero: «…, zou ik een huis kopen».']]],
      ['En welke superkracht zou je kiezen?', '¿Y qué superpoder elegirías?', [
        ['Ik zou willen vliegen.', 'Me gustaría volar.'],
        ['Ik zou onzichtbaar willen zijn.', 'Me gustaría ser invisible.'],
        ['Ik zou kiezen vliegen.', '✗ Mejor: «Ik zou kiezen om te vliegen» o «Ik zou willen vliegen».']]],
      ['Ik wil mijn baan opzeggen en een café openen. Wat zou jij doen als je mij was?', 'Quiero dejar mi trabajo y abrir un café. ¿Qué harías si fueras yo?', [
        ['Als ik jou was, zou ik eerst een plan maken.', 'Si yo fuera tú, primero haría un plan.'],
        ['Ik zou het niet meteen doen.', 'Yo no lo haría enseguida.'],
        ['Als ik jij was, zou ik…', '✗ Se dice «als ik jou was» (con «jou»). Es una fórmula fija.']]],
      ['Misschien heb je gelijk.', 'Quizás tengas razón.', [
        ['Je zou het eerst in het weekend kunnen proberen.', 'Podrías probarlo primero los fines de semana.'],
        ['Het zou leuk zijn als het lukt!', '¡Sería genial si sale bien!'],
        ['Je zou kunnen het proberen.', '✗ Los infinitivos van al final: «Je zou het kunnen proberen».']]]
    ], end: ['Goed advies. Eerst maar eens een lot kopen!', 'Buen consejo. ¡Primero compro un boleto!'] },

    'nl-b1-05': { who: 'de agent', turns: [
      ['Wat is er gebeurd?', '¿Qué pasó?', [
        ['Er is ingebroken in mijn huis.', 'Entraron a robar en mi casa.'],
        ['Toen ik thuiskwam, was de deur open.', 'Cuando llegué a casa, la puerta estaba abierta.'],
        ['Iemand heeft mijn huis ingebroken.', '✗ Se dice «Er is ingebroken in mijn huis» o «Iemand heeft in mijn huis ingebroken».']]],
      ['Had u de deur op slot gedaan?', '¿Había cerrado la puerta con llave?', [
        ['Ja, ik had de deur op slot gedaan.', 'Sí, había cerrado la puerta con llave.'],
        ['Ik dacht van wel, maar ik weet het niet zeker.', 'Creo que sí, pero no estoy seguro/a.'],
        ['Ja, ik heb de deur op slot gedaan gehad.', '✗ El pluscuamperfecto es «had» + participio: «Ik had de deur op slot gedaan».']]],
      ['Wat is er weg?', '¿Qué falta?', [
        ['Mijn laptop en wat sieraden.', 'Mi laptop y algunas joyas.'],
        ['Ze hadden mijn laptop meegenomen.', 'Se habían llevado mi laptop.'],
        ['Mijn laptop is gestolen geweest.', 'Suena raro. Mejor: «Mijn laptop is gestolen».']]],
      ['Had iemand iets gezien?', '¿Alguien había visto algo?', [
        ['Mijn buurvrouw had een man bij de deur gezien.', 'Mi vecina había visto a un hombre en la puerta.'],
        ['Nee, niemand had iets gezien.', 'No, nadie había visto nada.'],
        ['Nee, niemand heeft niets gezien.', '✗ En neerlandés no hay doble negación: «niemand heeft iets gezien».']]]
    ], end: ['Dank u. We gaan het onderzoeken.', 'Gracias. Vamos a investigarlo.'] },

    'nl-b1-06': { who: 'Lisa', turns: [
      ['Weet je wat Pieter zei? Hij zei dat hij ontslag neemt!', '¿Sabes qué dijo Pieter? ¡Dijo que renuncia!', [
        ['Echt waar? Zei hij ook waarom?', '¿En serio? ¿Dijo también por qué?'],
        ['Wat zei hij precies?', '¿Qué dijo exactamente?'],
        ['Echt? Hij zei dat hij neemt ontslag?', '✗ Después de «dat» el verbo va al final: «dat hij ontslag neemt».']]],
      ['Hij zei dat hij een nieuwe baan in Utrecht heeft. Wat hebben ze tegen jou gezegd deze week?', 'Dijo que tiene un trabajo nuevo en Utrecht. ¿Qué te dijeron a ti esta semana?', [
        ['Mijn baas vroeg of ik op zaterdag kan werken.', 'Mi jefe me preguntó si puedo trabajar el sábado.'],
        ['Sanne zei dat ze zwanger is!', '¡Sanne dijo que está embarazada!'],
        ['Mijn baas vroeg dat ik op zaterdag kan werken.', '✗ Para una pregunta de sí/no en estilo indirecto se usa «of»: «vroeg of ik…».']]],
      ['Wat? En wat heb je geantwoord?', '¿Qué? ¿Y qué contestaste?', [
        ['Ik zei dat ik het niet wist.', 'Dije que no lo sabía.'],
        ['Ik heb gezegd dat ik er nog over nadenk.', 'Dije que todavía lo estoy pensando.'],
        ['Ik zei dat ik weet het niet.', '✗ Después de «dat» el verbo va al final: «dat ik het niet weet».']]],
      ['Vertel het aan niemand, hoor!', '¡No se lo cuentes a nadie, eh!', [
        ['Natuurlijk niet. Mijn lippen zijn verzegeld.', 'Claro que no. Mis labios están sellados.'],
        ['Beloofd!', '¡Prometido!'],
        ['Natuurlijk niet, ik vertel het aan niemand niet.', '✗ Sin doble negación: «ik vertel het aan niemand».']]]
    ], end: ['Goed zo. Koffie?', 'Muy bien. ¿Un café?'] },

    'nl-b1-07': { who: 'Merel', turns: [
      ['Waar denk je aan?', '¿En qué piensas?', [
        ['Aan mijn familie. Ik mis ze.', 'En mi familia. Los extraño.'],
        ['Ik denk aan mijn vakantie.', 'Pienso en mis vacaciones.'],
        ['Ik denk over mijn familie.', 'Ojo: «denken over» es reflexionar sobre algo. «Pensar en» alguien se dice «denken aan».']]],
      ['Waar ben je bang voor?', '¿A qué le tienes miedo?', [
        ['Ik ben bang voor spinnen.', 'Le tengo miedo a las arañas.'],
        ['Voor het examen volgende week.', 'Al examen de la semana que viene.'],
        ['Ik ben bang van spinnen.', '✗ Se dice «bang voor», no «bang van».']]],
      ['Ik ook! En waar heb je zin in?', '¡Yo también! ¿Y qué te ilusiona?', [
        ['Ik heb zin in de zomer.', 'Tengo ganas de que llegue el verano.'],
        ['Ik heb er zin in om naar huis te gaan.', 'Tengo ganas de ir a casa.'],
        ['Ik heb zin aan de zomer.', '✗ Es «zin hebben in»: «Ik heb zin in de zomer».']]],
      ['Heb je al aan je examen gewerkt?', '¿Ya has trabajado en tu examen?', [
        ['Ja, ik ben er gisteren mee begonnen.', 'Sí, empecé ayer.'],
        ['Nee, ik heb er nog geen tijd voor gehad.', 'No, todavía no he tenido tiempo para eso.'],
        ['Ja, ik ben met het begonnen.', '✗ Con una preposición «het» se convierte en «er»: «Ik ben ermee begonnen».']]]
    ], end: ['Succes! Je kunt het.', '¡Suerte! Tú puedes.'] },

    'nl-b1-08': { who: 'Sanne', turns: [
      ['Wat zijn jouw goede voornemens?', '¿Cuáles son tus propósitos de Año Nuevo?', [
        ['Ik probeer elke dag te sporten.', 'Intento hacer deporte cada día.'],
        ['Ik wil proberen minder koffie te drinken.', 'Quiero intentar tomar menos café.'],
        ['Ik probeer sporten elke dag.', '✗ Después de «proberen» va «te» + infinitivo al final: «Ik probeer elke dag te sporten».']]],
      ['Waarmee wil je stoppen?', '¿Qué quieres dejar?', [
        ['Ik wil stoppen met roken.', 'Quiero dejar de fumar.'],
        ['Ik ben gestopt met snoepen.', 'Dejé de comer dulces.'],
        ['Ik wil stoppen te roken.', '✗ Se dice «stoppen met» + infinitivo: «stoppen met roken».']]],
      ['Ik lig elke avond op mijn telefoon te kijken. Heb jij een tip?', 'Me paso todas las noches mirando el celular. ¿Tienes algún consejo?', [
        ['Probeer je telefoon om tien uur weg te leggen.', 'Intenta dejar el celular a las diez.'],
        ['Je zou een boek kunnen lezen.', 'Podrías leer un libro.'],
        ['Probeer je telefoon weg leggen.', '✗ Falta «te»: «probeer je telefoon weg te leggen».']]],
      ['Goed idee! Is er al iets gelukt?', '¡Buena idea! ¿Ya has logrado algo?', [
        ['Ja, het is me gelukt om drie keer te sporten.', 'Sí, he logrado hacer deporte tres veces.'],
        ['Nog niet, maar ik blijf het proberen.', 'Todavía no, pero sigo intentándolo.'],
        ['Ja, ik ben gelukt om te sporten.', '✗ «Lukken» es impersonal: «Het is me gelukt».']]]
    ], end: ['Knap van je! Volhouden!', '¡Muy bien! ¡No te rindas!'] },

    'nl-b1-09': { who: 'de gemeentemedewerker', turns: [
      ['Goedemorgen. U wilt zich inschrijven?', 'Buenos días. ¿Quiere empadronarse?', [
        ['Ja, ik ben net verhuisd naar Haarlem.', 'Sí, me acabo de mudar a Haarlem.'],
        ['Ja, welke documenten moet ik meenemen?', 'Sí, ¿qué documentos tengo que traer?'],
        ['Ja, ik wil mij inschrijven me.', '✗ El pronombre reflexivo aparece una vez: «Ik wil me inschrijven».']]],
      ['Heeft u uw paspoort en huurcontract bij u?', '¿Tiene su pasaporte y su contrato de alquiler?', [
        ['Ja, alstublieft.', 'Sí, aquí tiene.'],
        ['Mijn paspoort wel, maar het huurcontract niet.', 'El pasaporte sí, pero el contrato no.'],
        ['Ja, ik heb ze bij mij.', 'Correcto, aunque en el habla se dice más «bij me».']]],
      ['Waarom komt u nu pas? U woont hier al twee maanden.', '¿Por qué viene apenas ahora? Ya vive aquí hace dos meses.', [
        ['Ik heb veel moeten werken.', 'Tuve que trabajar mucho.'],
        ['Ik heb niet eerder een afspraak kunnen maken.', 'No pude conseguir una cita antes.'],
        ['Ik heb veel gemoeten werken.', '✗ Con otro verbo, «moeten» queda en infinitivo (doble infinitivo): «Ik heb moeten werken».']]],
      ['Wilt u dit formulier invullen en ondertekenen?', '¿Puede rellenar y firmar este formulario?', [
        ['Natuurlijk. Wanneer krijg ik mijn BSN?', 'Claro. ¿Cuándo recibo mi número BSN?'],
        ['Ja. Moet ik daarna nog iets doen?', 'Sí. ¿Tengo que hacer algo más después?'],
        ['Natuurlijk. Ik vul het in en onderteken.', 'Se entiende, pero falta el objeto en la segunda parte: «Ik vul het in en onderteken het».']]]
    ], end: ['U krijgt uw BSN binnen een week per post.', 'Recibirá su BSN por correo en una semana.'] },

    'nl-b1-10': { who: 'de klantenservice', turns: [
      ['Goedemiddag, waarmee kan ik u helpen?', 'Buenas tardes, ¿en qué le puedo ayudar?', [
        ['Ik heb een klacht. Deze waterkoker is na een week kapot gegaan.', 'Tengo una queja. Este hervidor se dañó a la semana.'],
        ['Ik zou graag deze waterkoker willen ruilen.', 'Me gustaría cambiar este hervidor.'],
        ['Deze waterkoker is kapot. Ik wil nu mijn geld!', '✗ Se entiende, pero suena muy brusco. Con cortesía: «Ik zou graag mijn geld terug willen».']]],
      ['Wat vervelend. Heeft u de bon nog?', 'Qué fastidio. ¿Conserva el recibo?', [
        ['Ja, alstublieft. Ik heb hem twee weken geleden gekocht.', 'Sí, aquí tiene. Lo compré hace dos semanas.'],
        ['Ja, die zit in de doos.', 'Sí, está en la caja.'],
        ['Ja, ik heb hem gekocht twee weken geleden.', '✗ El participio va al final: «Ik heb hem twee weken geleden gekocht».']]],
      ['Wilt u hem ruilen of wilt u uw geld terug?', '¿Lo quiere cambiar o quiere que le devolvamos el dinero?', [
        ['Ik wil liever mijn geld terug.', 'Prefiero que me devuelvan el dinero.'],
        ['Een nieuwe is prima.', 'Uno nuevo está bien.'],
        ['Ik wil liever terug mijn geld.', '✗ «Terug» va al final: «mijn geld terug».']]],
      ['Dan moet u dit formulier even invullen.', 'Entonces tiene que rellenar este formulario.', [
        ['Geen probleem. Waar moet ik tekenen?', 'No hay problema. ¿Dónde firmo?'],
        ['Natuurlijk. Hoe lang duurt het?', 'Claro. ¿Cuánto tarda?'],
        ['Geen probleem. Waar teken ik moet?', '✗ El verbo conjugado va segundo y el infinitivo al final: «Waar moet ik tekenen?».']]]
    ], end: ['Het geld staat binnen drie dagen op uw rekening.', 'El dinero estará en su cuenta en tres días.'] }
  });
})(window.SPT);
