/* 🎭 Cultuurmomenten — Latijns-Amerikaans Spaans (cursus es-nl).
   Mark (2026-11-29): «terwijl ik de taal leer, leer ik ook over de cultuur». Per unit een korte tekst in het Spaans,
   op het niveau van de unit, over een gewoonte, gerecht, feest of stuk geschiedenis uit een Spaanstalig land (elke keer een andere regio).
   Vorm: zie S.addCultura in js/curriculum.js. Vragen: mc, eerste optie = juist. Uitzonderingen altijd als «⚠️ <b>Uitzondering:</b> … Reden: …». */
(function (S) {
  'use strict';
  if (S.isCourse && !S.isCourse('es-nl')) return;
  const C = S.addCultura;

  /* ───────── A1 ───────── */
  C('a1-01', { t: '¿Un beso o la mano?', place: 'Buenos Aires 🇦🇷', icon: '😘',
    p: [['En Argentina, la gente se saluda con un beso en la mejilla.', 'In Argentinië begroeten mensen elkaar met een kus op de wang.'],
      ['Los hombres también: dos amigos se dan un beso.', 'Mannen ook: twee vrienden geven elkaar een kus.'],
      ['En una reunión de trabajo, la gente se da la mano.', 'Bij een werkafspraak geven mensen elkaar een hand.']],
    nl: `<p>In heel Latijns-Amerika is het <b>één kus</b> op de rechterwang, geen drie zoals in Nederland. Vaak is het meer wang tegen wang, met een kusgeluidje.</p>
<p>⚠️ <b>Uitzondering:</b> in Argentinië en Uruguay kussen ook mannen elkaar als ze vrienden of familie zijn. Reden: daar hoort de kus bij vriendschap, niet alleen bij vrouwen. In Mexico of Colombia geven mannen elkaar meestal een hand of een korte omhelzing (<i>abrazo</i>).</p>`,
    q: [{ t: 'mc', q: '¿Cómo saludan dos amigos argentinos?', o: ['Con un beso', 'Con la mano', 'No se saludan'] },
      { t: 'mc', q: '¿Qué hace la gente en una reunión de trabajo?', o: ['Se da la mano', 'Se da un beso', 'Canta'] }] });

  C('a1-02', { t: 'Los mariachis', place: 'Ciudad de México 🇲🇽', icon: '🎺',
    p: [['Los mariachis son músicos de México.', 'Mariachi’s zijn muzikanten uit Mexico.'],
      ['Tocan la trompeta, el violín y la guitarra. Llevan un traje negro y un sombrero grande.', 'Ze spelen trompet, viool en gitaar. Ze dragen een zwart pak en een grote hoed.'],
      ['En la Plaza Garibaldi, en la Ciudad de México, hay mariachis todas las noches.', 'Op de Plaza Garibaldi in Mexico-Stad zijn er elke avond mariachi’s.']],
    nl: `<p>Mariachi komt uit de staat <b>Jalisco</b> (rond Guadalajara). Het pak heet <i>traje de charro</i>, het pak van de Mexicaanse ruiter. Sinds 2011 staat mariachi op de lijst van immaterieel erfgoed van UNESCO.</p>
<p>Op de Plaza Garibaldi kun je een liedje bestellen: je betaalt per lied. Op verjaardagen en bruiloften huren mensen een groep voor een serenade.</p>`,
    q: [{ t: 'mc', q: '¿Qué tocan los mariachis?', o: ['La trompeta, el violín y la guitarra', 'El piano y la batería', 'La flauta y el arpa'] },
      { t: 'mc', q: '¿Dónde hay mariachis todas las noches?', o: ['En la Plaza Garibaldi', 'En Lima', 'En el aeropuerto'] }] });

  C('a1-03', { t: 'El domingo en familia', place: 'Puebla 🇲🇽', icon: '👨‍👩‍👧‍👦',
    p: [['En México, el domingo es el día de la familia.', 'In Mexico is zondag de dag van de familie.'],
      ['Los abuelos, los tíos y los primos comen juntos en una mesa grande.', 'De grootouders, ooms en tantes en neven en nichten eten samen aan een grote tafel.'],
      ['La comida es a las tres o a las cuatro, y dura muchas horas.', 'Het eten is om drie of vier uur, en het duurt vele uren.']],
    nl: `<p>Familie is in Latijns-Amerika groot: ook <b>padrinos</b> (peetouders) en goede vrienden horen erbij. Kinderen wonen vaak thuis tot ze trouwen.</p>
<p>De hoofdmaaltijd heet <i>la comida</i> en is ’s middags laat, rond 14.00–16.00 uur. ’s Avonds eet je iets lichts: <i>la cena</i>.</p>`,
    q: [{ t: 'mc', q: '¿Quiénes comen juntos el domingo?', o: ['Los abuelos, los tíos y los primos', 'Solo los niños', 'Los turistas'] },
      { t: 'mc', q: '¿A qué hora es la comida?', o: ['A las tres o a las cuatro', 'A las doce de la noche', 'A las siete de la mañana'] }] });

  C('a1-04', { t: 'La Plaza de Armas', place: 'Cusco 🇵🇪', icon: '⛲',
    p: [['En el centro de Cusco hay una plaza grande: la Plaza de Armas.', 'In het centrum van Cusco is een groot plein: de Plaza de Armas.'],
      ['En la plaza hay una catedral, árboles, bancos y muchas personas.', 'Op het plein staan een kathedraal, bomen, bankjes en heel veel mensen.'],
      ['Casi todas las ciudades de Latinoamérica tienen una plaza así.', 'Bijna alle steden in Latijns-Amerika hebben zo’n plein.']],
    nl: `<p>De Spanjaarden bouwden hun steden volgens een vast plan: een <b>raster van rechte straten</b> rond een centraal plein met de kerk en het stadhuis. Daarom kun je in veel steden de weg vinden met <i>cuadras</i> (blokken) vanaf de plaza.</p>
<p>Het plein heet per land anders: <i>Plaza de Armas</i> 🇵🇪🇨🇱, <i>Plaza Mayor</i> of <i>Parque Central</i> 🇨🇷🇬🇹. ⚠️ <b>Uitzondering:</b> in Mexico heet het <b>el zócalo</b>. Reden: op het grote plein van Mexico-Stad stond lang alleen de sokkel (<i>zócalo</i>) van een standbeeld dat er nooit kwam; die naam ging over op pleinen in heel Mexico.</p>`,
    q: [{ t: 'mc', q: '¿Qué hay en la Plaza de Armas?', o: ['Una catedral, árboles y bancos', 'Un aeropuerto', 'Una playa'] },
      { t: 'mc', q: '¿Cómo se llama la plaza central en México?', o: ['El zócalo', 'La Plaza de Armas', 'El mercado'] }] });

  C('a1-05', { t: 'Las once', place: 'Santiago de Chile 🇨🇱', icon: '☕',
    p: [['En Chile, la gente toma «once» a las cinco o a las seis de la tarde.', 'In Chili «drinken» mensen «once» om vijf of zes uur ’s middags.'],
      ['Comen pan con palta, queso o mermelada, y toman té o café.', 'Ze eten brood met avocado, kaas of jam, en drinken thee of koffie.'],
      ['Para muchas familias, la once es la cena.', 'Voor veel gezinnen is de once het avondeten.']],
    nl: `<p><i>Once</i> betekent «elf», maar het is een maaltijd laat in de middag. Een bekende verklaring: vroeger zeiden mannen dat ze «once» gingen nemen als ze stiekem <i>aguardiente</i> dronken, een woord met <b>elf letters</b>.</p>
<p>🗺️ <b>Palta</b> is het woord voor avocado in Chili, Argentinië en Peru. In Mexico en Colombia zeg je <b>aguacate</b>. Het Chileense brood heet <i>marraqueta</i>.</p>`,
    q: [{ t: 'mc', q: '¿A qué hora toman once en Chile?', o: ['A las cinco o a las seis', 'A las once de la mañana', 'A las doce de la noche'] },
      { t: 'mc', q: '¿Qué es la «palta»?', o: ['Un aguacate', 'Un tipo de té', 'Un pan'] }] });

  C('a1-06', { t: '¿De qué equipo eres?', place: 'Ciudad de México 🇲🇽', icon: '⚽',
    p: [['En México, el deporte favorito es el fútbol.', 'In Mexico is voetbal de favoriete sport.'],
      ['Mucha gente ve los partidos en casa, con amigos y tacos.', 'Veel mensen kijken de wedstrijden thuis, met vrienden en taco’s.'],
      ['Una pregunta muy normal es: «¿De qué equipo eres?»', 'Een heel normale vraag is: «Voor welke club ben jij?»']],
    nl: `<p>Het <b>Estadio Azteca</b> in Mexico-Stad is een van de grootste stadions ter wereld. Er werden twee WK-finales gespeeld (1970 en 1986).</p>
<p>Let op: je zegt <i>¿de qué equipo <b>eres</b>?</i>, met <i>ser</i>: je «bent» van een club, net als je van een stad bent. Een fan heet <i>aficionado</i>, in Argentinië <i>hincha</i>.</p>`,
    q: [{ t: 'mc', q: '¿Cuál es el deporte favorito en México?', o: ['El fútbol', 'El tenis', 'El hockey'] },
      { t: 'mc', q: '¿Con qué ve la gente los partidos?', o: ['Con amigos y tacos', 'Con el profesor', 'Sin televisión'] }] });

  C('a1-07', { t: 'Los tacos al pastor', place: 'Ciudad de México 🇲🇽', icon: '🌮',
    p: [['Los tacos al pastor son muy populares en la Ciudad de México.', 'Taco’s al pastor zijn erg populair in Mexico-Stad.'],
      ['La carne de cerdo está en un trompo, con piña arriba.', 'Het varkensvlees zit aan een draaiend spit, met ananas erbovenop.'],
      ['La gente come los tacos en la calle, con cebolla, cilantro y salsa.', 'Mensen eten de taco’s op straat, met ui, koriander en salsa.']],
    nl: `<p>De tacos al pastor komen eigenlijk van <b>Libanese immigranten</b>: zij brachten de shoarma mee naar Puebla en Mexico-Stad. Mexicanen maakten er hun eigen versie van, met varkensvlees, chili en ananas.</p>
<p>Een taco eet je met je handen, staand bij een <i>taquería</i> of een kraampje. Het draaiende spit heet <i>trompo</i> («tol»).</p>`,
    q: [{ t: 'mc', q: '¿Qué fruta tienen los tacos al pastor?', o: ['Piña', 'Manzana', 'Plátano'] },
      { t: 'mc', q: '¿Dónde come la gente los tacos?', o: ['En la calle', 'En el avión', 'En la escuela'] }] });

  C('a1-08', { t: 'Un tinto, por favor', place: 'Bogotá 🇨🇴', icon: '☕',
    p: [['En Colombia, mucha gente toma café todas las mañanas.', 'In Colombia drinken veel mensen elke ochtend koffie.'],
      ['Un café negro y pequeño se llama «tinto».', 'Een kleine zwarte koffie heet een «tinto».'],
      ['En la calle, venden tintos en vasos pequeños.', 'Op straat verkopen ze tinto’s in kleine bekertjes.']],
    nl: `<p>Colombia is een van de grootste koffieproducenten ter wereld. Op straat lopen <i>tinteros</i> met thermoskannen rond om tinto te verkopen.</p>
<p>⚠️ <b>Uitzondering:</b> in de rest van de Spaanstalige wereld is <i>un tinto</i> een glas <b>rode wijn</b> (<i>vino tinto</i>). Reden: <i>tinto</i> betekent «donker gekleurd»; in Colombia is de koffie het donkere drankje van elke dag. Vraag je in Colombia wijn, zeg dan <i>una copa de vino</i>.</p>`,
    q: [{ t: 'mc', q: '¿Qué es un «tinto» en Colombia?', o: ['Un café negro y pequeño', 'Un vino blanco', 'Un jugo de naranja'] },
      { t: 'mc', q: '¿Cuándo toma café mucha gente?', o: ['Todas las mañanas', 'Nunca', 'Solo en Navidad'] }] });

  C('a1-09', { t: 'El mercado de Otavalo', place: 'Otavalo 🇪🇨', icon: '🧶',
    p: [['Otavalo es una ciudad pequeña en los Andes de Ecuador.', 'Otavalo is een klein stadje in de Andes van Ecuador.'],
      ['Los sábados hay un mercado muy grande. Venden ponchos, suéteres y bolsas de colores.', 'Op zaterdag is er een heel grote markt. Ze verkopen poncho’s, truien en kleurige tassen.'],
      ['¿El precio? Puedes preguntar: «¿Me hace un descuento?»', 'De prijs? Je kunt vragen: «Krijg ik korting?»']],
    nl: `<p>De markt wordt gehouden door de <b>Otavaleños</b>, een Kichwa-volk dat bekend is om zijn weefwerk. Veel verkopers spreken Kichwa en Spaans.</p>
<p>Op markten mag je beleefd <b>afdingen</b>, in winkels met vaste prijzen niet. Ecuador betaalt sinds 2000 met de <b>Amerikaanse dollar</b>.</p>`,
    q: [{ t: 'mc', q: '¿Cuándo hay un mercado grande en Otavalo?', o: ['Los sábados', 'Los lunes', 'Nunca'] },
      { t: 'mc', q: '¿Qué venden en el mercado?', o: ['Ponchos, suéteres y bolsas', 'Carros y computadoras', 'Pescado y helado'] }] });

  C('a1-10', { t: 'El invierno en Costa Rica', place: 'San José 🇨🇷', icon: '🌧️',
    p: [['En Costa Rica hace calor todo el año.', 'In Costa Rica is het het hele jaar warm.'],
      ['De mayo a noviembre llueve casi todas las tardes. Los ticos llaman a esta época «invierno».', 'Van mei tot november regent het bijna elke middag. De Costa Ricanen noemen die tijd «winter».'],
      ['De diciembre a abril no llueve mucho: es el «verano».', 'Van december tot april regent het niet veel: dat is de «zomer».']],
    nl: `<p>Rond de evenaar heb je geen vier seizoenen, maar een <b>natte</b> en een <b>droge</b> tijd. ’s Ochtends schijnt vaak de zon en ’s middags komt de regen. Plan je uitstapjes dus in de ochtend.</p>
<p>⚠️ <b>Uitzondering:</b> in Costa Rica (en een groot deel van Midden-Amerika) is <i>invierno</i> de regentijd, ook al valt die in de Europese zomermaanden. Reden: het woord gaat over het weer (nat en grijs), niet over de kalender. <i>Ticos</i> is de bijnaam van Costa Ricanen.</p>`,
    q: [{ t: 'mc', q: '¿Qué es el «invierno» en Costa Rica?', o: ['La época de lluvia', 'La época de nieve', 'El mes de enero'] },
      { t: 'mc', q: '¿Cuándo llueve en el invierno?', o: ['Casi todas las tardes', 'Solo de noche', 'Nunca'] }] });

  /* ───────── A2 ───────── */
  C('a2-01', { t: 'El Día de Muertos', place: 'Oaxaca 🇲🇽', icon: '💀',
    p: [['El año pasado, el 2 de noviembre, fui al cementerio con la familia de mi amiga Lupita.', 'Vorig jaar, op 2 november, ging ik met de familie van mijn vriendin Lupita naar de begraafplaats.'],
      ['En la casa, pusimos una ofrenda con fotos, flores amarillas, velas y pan de muerto.', 'In huis maakten we een ofrenda (altaartje) met foto’s, gele bloemen, kaarsen en pan de muerto.'],
      ['En el cementerio comimos, cantamos y hablamos de los abuelos. No fue un día triste: fue una fiesta.', 'Op de begraafplaats aten we, zongen we en praatten we over de grootouders. Het was geen droevige dag: het was een feest.']],
    nl: `<p>Op 1 en 2 november komen volgens de traditie de overleden familieleden even op bezoek. De oranje <b>cempasúchil</b>-bloemen (afrikaantjes) wijzen ze met hun kleur en geur de weg naar huis.</p>
<p>Op de <i>ofrenda</i> leg je het lievelingseten van de overledene. De vrolijke schedels (<i>calaveras</i>) van suiker laten zien dat de dood bij het leven hoort. Sinds 2008 is de Día de Muertos UNESCO-erfgoed.</p>`,
    q: [{ t: 'mc', q: '¿Qué pusieron en la ofrenda?', o: ['Fotos, flores, velas y pan de muerto', 'Regalos de Navidad', 'Libros de la escuela'] },
      { t: 'mc', q: '¿Cómo fue el día en el cementerio?', o: ['Fue una fiesta', 'Fue muy triste', 'Fue aburrido'] }] });

  C('a2-02', { t: 'Machu Picchu', place: 'Machu Picchu 🇵🇪', icon: '⛰️',
    p: [['Machu Picchu es una ciudad inca en las montañas de Perú.', 'Machu Picchu is een Incastad in de bergen van Peru.'],
      ['Los incas la construyeron en el siglo XV, sin cemento: las piedras encajan perfectamente.', 'De Inca’s bouwden haar in de 15e eeuw, zonder cement: de stenen passen precies in elkaar.'],
      ['Los españoles nunca la encontraron. El mundo la conoció en 1911.', 'De Spanjaarden vonden haar nooit. De wereld leerde haar kennen in 1911.']],
    nl: `<p>Machu Picchu betekent in het <b>Quechua</b> «oude berg». Quechua is de taal van de Inca’s en wordt nog door miljoenen mensen in Peru, Bolivia en Ecuador gesproken.</p>
<p>Je komt er met de trein tot Aguas Calientes of te voet via de <i>Camino Inca</i> (vier dagen lopen). De Amerikaan Hiram Bingham maakte de stad in 1911 wereldberoemd, maar boeren uit de buurt kenden haar allang.</p>`,
    q: [{ t: 'mc', q: '¿Quiénes construyeron Machu Picchu?', o: ['Los incas', 'Los españoles', 'Los mayas'] },
      { t: 'mc', q: '¿Cuándo conoció el mundo Machu Picchu?', o: ['En 1911', 'En 1492', 'En 2001'] }] });

  C('a2-03', { t: 'Los barriletes gigantes', place: 'Sumpango 🇬🇹', icon: '🪁',
    p: [['Cuando era niño, en Guatemala, cada noviembre volaba barriletes con mis primos.', 'Toen ik klein was, in Guatemala, liet ik elke november vliegers op met mijn neefjes.'],
      ['En el pueblo de Sumpango, los jóvenes hacían barriletes enormes de papel de colores.', 'In het dorp Sumpango maakten de jongeren enorme vliegers van gekleurd papier.'],
      ['La gente decía que los barriletes llevaban mensajes a los muertos.', 'De mensen zeiden dat de vliegers boodschappen naar de doden brachten.']],
    nl: `<p>In Guatemala zeg je <b>barrilete</b> voor vlieger; in Mexico is het <i>papalote</i>, in Colombia <i>cometa</i>. Op 1 november, Allerheiligen, vliegen in Sumpango en Santiago Sacatepéquez vliegers van soms wel <b>twintig meter</b> doorsnede.</p>
<p>Het gebruik verbindt de katholieke feestdag met oude Maya-ideeën over de band tussen levenden en doden.</p>`,
    q: [{ t: 'mc', q: '¿De qué eran los barriletes?', o: ['De papel de colores', 'De madera y metal', 'De plástico negro'] },
      { t: 'mc', q: '¿Qué llevaban los barriletes, según la gente?', o: ['Mensajes a los muertos', 'Comida para los niños', 'Cartas de amor'] }] });

  C('a2-04', { t: 'La leyenda de la Llorona', place: 'México 🇲🇽', icon: '👻',
    p: [['Había una vez una mujer que vivía cerca de un río.', 'Er was eens een vrouw die bij een rivier woonde.'],
      ['Una noche perdió a sus hijos en el agua. Desde entonces, su espíritu camina por las calles y llora: «¡Ay, mis hijos!».', 'Op een nacht verloor ze haar kinderen in het water. Sindsdien loopt haar geest door de straten en huilt ze: «Ach, mijn kinderen!».'],
      ['Cuando yo era niño, mi abuela me contaba esta historia y yo no podía dormir.', 'Toen ik klein was, vertelde mijn oma me dit verhaal en kon ik niet slapen.']],
    nl: `<p>La Llorona («de huilende vrouw») is de bekendste <b>spooklegende</b> van Latijns-Amerika. Bijna elk land heeft een eigen versie. Ouders gebruiken het verhaal om kinderen ’s avonds binnen te houden.</p>
<p>Let op de tijden: <i>había, vivía, contaba</i> (imperfecto) beschrijven de achtergrond; <i>perdió</i> (indefinido) is het ene moment waarop het gebeurde.</p>`,
    q: [{ t: 'mc', q: '¿Dónde vivía la mujer?', o: ['Cerca de un río', 'En una montaña', 'En una isla'] },
      { t: 'mc', q: '¿Quién le contaba la historia al niño?', o: ['Su abuela', 'Su profesor', 'Un turista'] }] });

  C('a2-05', { t: '¿Has probado una arepa?', place: 'Medellín 🇨🇴 · Caracas 🇻🇪', icon: '🫓',
    p: [['¿Has comido arepas alguna vez? Son tortas redondas de maíz.', 'Heb je ooit arepa’s gegeten? Het zijn ronde koeken van maïs.'],
      ['En Colombia la gente las come en el desayuno, con queso o mantequilla.', 'In Colombia eten mensen ze bij het ontbijt, met kaas of boter.'],
      ['En Venezuela las abren y las rellenan con carne, pollo o frijoles. Yo he probado las dos y me han encantado.', 'In Venezuela snijden ze ze open en vullen ze met vlees, kip of bonen. Ik heb ze allebei geproefd en vond ze heerlijk.']],
    nl: `<p>Colombianen en Venezolanen discussiëren graag over wie de beste arepa maakt. Het gerecht is al veel ouder dan de landen zelf: de inheemse volken aten het al voor de Spanjaarden kwamen.</p>
<p>Een beroemde Venezolaanse arepa heet <i>reina pepiada</i>, met kip en avocado.</p>`,
    q: [{ t: 'mc', q: '¿De qué son las arepas?', o: ['De maíz', 'De arroz', 'De chocolate'] },
      { t: 'mc', q: '¿Qué hacen en Venezuela con las arepas?', o: ['Las rellenan', 'Las beben', 'No las comen'] }] });

  C('a2-06', { t: 'El Doctor Simi', place: 'Guadalajara 🇲🇽', icon: '💊',
    p: [['En México hay farmacias en casi todas las esquinas.', 'In Mexico zijn er op bijna elke hoek apotheken.'],
      ['Al lado de muchas farmacias hay un consultorio: un médico te ve por muy poco dinero.', 'Naast veel apotheken zit een spreekkamer: een arts bekijkt je voor heel weinig geld.'],
      ['Delante de la farmacia, a veces baila un muñeco grande con bata blanca: el Doctor Simi.', 'Voor de apotheek danst soms een grote pop in een witte jas: Doctor Simi.']],
    nl: `<p>Doctor Simi is de mascotte van de keten Farmacias Similares, die goedkope merkloze medicijnen verkoopt. Op concerten gooien fans knuffels van Doctor Simi naar het podium.</p>
<p>In de apotheek vraag je hulp aan de apotheker; voor een licht probleem ga je in Mexico vaak niet eerst naar een huisarts, maar naar het <i>consultorio</i> naast de apotheek.</p>`,
    q: [{ t: 'mc', q: '¿Qué hay al lado de muchas farmacias?', o: ['Un consultorio', 'Una escuela', 'Un cine'] },
      { t: 'mc', q: '¿Quién es el Doctor Simi?', o: ['Un muñeco que baila', 'Un presidente', 'Un futbolista'] }] });

  C('a2-07', { t: 'La rosca de Reyes', place: 'Monterrey 🇲🇽', icon: '👑',
    p: [['El 6 de enero es el Día de Reyes. Los Reyes Magos les traen regalos a los niños.', 'Op 6 januari is het Driekoningen. De Drie Koningen brengen de kinderen cadeautjes.'],
      ['Por la tarde, la familia come una rosca de Reyes. Dentro del pan hay un muñequito escondido.', '’s Middags eet de familie een rosca de Reyes. In het brood zit een klein poppetje verstopt.'],
      ['Si te sale el muñequito, tienes que invitarles tamales a todos el 2 de febrero.', 'Krijg jij het poppetje, dan moet je iedereen op 2 februari op tamales trakteren.']],
    nl: `<p>Het poppetje staat voor het kindje Jezus. Op 2 februari, <b>Día de la Candelaria</b>, betaalt wie het vond de <i>tamales</i> (maïsdeeg met vulling, gestoomd in een blad).</p>
<p>In veel families krijgen kinderen hun cadeaus nog steeds op 6 januari en niet (of niet alleen) met Kerst. Een cadeau doe je met de voornaamwoorden uit deze unit: <i>se lo traen</i>, «ze brengen het hem».</p>`,
    q: [{ t: 'mc', q: '¿Qué hay dentro de la rosca?', o: ['Un muñequito', 'Una moneda de oro', 'Un regalo grande'] },
      { t: 'mc', q: '¿Qué tienes que hacer si te sale el muñequito?', o: ['Invitar tamales el 2 de febrero', 'Cantar una canción', 'Comprar otra rosca'] }] });

  C('a2-08', { t: 'La Paz, la ciudad más alta', place: 'La Paz 🇧🇴', icon: '🚡',
    p: [['La Paz está a 3.600 metros de altura. Es la sede de gobierno más alta del mundo.', 'La Paz ligt op 3600 meter hoogte. Het is de hoogste regeringszetel ter wereld.'],
      ['La ciudad está en un valle y El Alto está arriba, más alto todavía.', 'De stad ligt in een dal en El Alto ligt erboven, nog hoger.'],
      ['Para ir de una ciudad a la otra, mucha gente usa el teleférico. Es más rápido que el bus y tiene unas vistas increíbles.', 'Om van de ene stad naar de andere te gaan, nemen veel mensen de kabelbaan. Die is sneller dan de bus en heeft een ongelooflijk uitzicht.']],
    nl: `<p>Het net van kabelbanen heet <b>Mi Teleférico</b> en is een van de grootste kabelbaansystemen voor stadsvervoer ter wereld. De lijnen hebben kleuren als namen: <i>la línea roja, la amarilla…</i></p>
<p>⚠️ <b>Uitzondering:</b> Bolivia heeft twee hoofdsteden. <b>Sucre</b> is volgens de grondwet de hoofdstad, maar regering en parlement zitten in <b>La Paz</b>. Reden: na een conflict rond 1900 verhuisde de regering naar La Paz, terwijl het hooggerechtshof in Sucre bleef.</p>`,
    q: [{ t: 'mc', q: '¿Qué usa mucha gente para ir a El Alto?', o: ['El teleférico', 'El barco', 'El tren de alta velocidad'] },
      { t: 'mc', q: '¿Cómo es el teleférico, comparado con el bus?', o: ['Más rápido', 'Más lento', 'Igual de caro'] }] });

  C('a2-09', { t: 'El aguinaldo', place: 'México 🇲🇽 · Argentina 🇦🇷', icon: '🎁',
    p: [['En diciembre, los trabajadores de México reciben un dinero extra: el aguinaldo.', 'In december krijgen werknemers in Mexico extra geld: het aguinaldo.'],
      ['Por ley, son por lo menos quince días de sueldo. Muchas personas lo usarán para los regalos de Navidad.', 'Volgens de wet is dat minstens vijftien dagen loon. Veel mensen zullen het gebruiken voor de kerstcadeaus.'],
      ['En Argentina lo llaman «medio aguinaldo» o «sueldo anual complementario», y se paga en dos partes.', 'In Argentinië heet het «halve aguinaldo» of «aanvullend jaarloon», en het wordt in twee delen betaald.']],
    nl: `<p>Het <i>aguinaldo</i> lijkt op de Nederlandse eindejaarsuitkering of dertiende maand, maar het is in veel Latijns-Amerikaanse landen <b>wettelijk verplicht</b>. In Mexico moet het vóór 20 december betaald zijn.</p>
<p>Met kerst heet <i>aguinaldo</i> ook een snoepzakje voor kinderen, en in Puerto Rico en Venezuela een kerstlied.</p>`,
    q: [{ t: 'mc', q: '¿Cuándo reciben el aguinaldo en México?', o: ['En diciembre', 'En julio', 'En su cumpleaños'] },
      { t: 'mc', q: '¿Para qué usarán el aguinaldo muchas personas?', o: ['Para los regalos de Navidad', 'Para pagar la escuela en marzo', 'Para nada'] }] });

  C('a2-10', { t: 'Cómo hacer guacamole', place: 'México 🇲🇽', icon: '🥑',
    p: [['Corta dos aguacates maduros y ponlos en un molcajete.', 'Snijd twee rijpe avocado’s en doe ze in een molcajete (stenen vijzel).'],
      ['Agrega cebolla, chile, cilantro, sal y un poco de jugo de limón. Mézclalo todo, pero no demasiado.', 'Voeg ui, chili, koriander, zout en een beetje limoensap toe. Meng alles, maar niet te veel.'],
      ['Sírvelo enseguida con totopos. ¡No lo guardes mucho tiempo!', 'Dien het meteen op met totopos (tortillachips). Bewaar het niet te lang!']],
    nl: `<p>Het woord <b>guacamole</b> komt uit het Nahuatl, de taal van de Azteken: <i>ahuacamolli</i>, «avocadosaus». Ook <i>aguacate, chile, tomate</i> en <i>chocolate</i> komen uit het Nahuatl.</p>
<p>De <i>molcajete</i> is een vijzel van vulkanisch steen. 🗺️ <i>Limón</i> is in Mexico de kleine groene limoen; <i>totopos</i> heten elders <i>nachos</i>.</p>`,
    q: [{ t: 'mc', q: '¿Dónde se pone el aguacate?', o: ['En un molcajete', 'En el horno', 'En el refrigerador'] },
      { t: 'mc', q: '¿Con qué se sirve el guacamole?', o: ['Con totopos', 'Con pan dulce', 'Con helado'] }] });

  C('a2-11', { t: 'Las molas de los guna', place: 'Guna Yala 🇵🇦', icon: '🧵',
    p: [['En las islas de Guna Yala, en Panamá, viven los guna.', 'Op de eilanden van Guna Yala, in Panama, wonen de Guna.'],
      ['Las mujeres guna hacen molas: telas de colores con figuras de animales y plantas. Una mola de verdad nunca se hace a máquina: se hace a mano.', 'Guna-vrouwen maken mola’s: kleurige stoffen met figuren van dieren en planten. Een echte mola wordt nooit met een machine gemaakt: hij wordt met de hand gemaakt.'],
      ['No hay ninguna mola igual a otra.', 'Er is geen enkele mola die op een andere lijkt.']],
    nl: `<p>Een mola bestaat uit <b>meerdere lagen stof</b> die worden uitgeknipt en genaaid, zodat de kleuren van de onderste lagen zichtbaar worden. Vrouwen dragen ze op hun bloes.</p>
<p>De Guna besturen hun gebied zelf (een <i>comarca</i>) en spreken hun eigen taal, <i>dulegaya</i>. Let op de ontkenning uit deze unit: <i>nunca</i>, <i>ninguna</i>, <i>nadie</i>.</p>`,
    q: [{ t: 'mc', q: '¿Quiénes hacen las molas?', o: ['Las mujeres guna', 'Una fábrica', 'Los turistas'] },
      { t: 'mc', q: '¿Cómo se hacen las molas?', o: ['A mano', 'A máquina', 'Con una impresora'] }] });

  C('a2-12', { t: 'Merengue y bachata', place: 'Santo Domingo 🇩🇴', icon: '💃',
    p: [['En la República Dominicana se baila en todas partes: en la casa, en la calle y en el colmado.', 'In de Dominicaanse Republiek wordt overal gedanst: thuis, op straat en bij de buurtwinkel.'],
      ['El merengue es rápido y alegre. La bachata es más lenta y habla de amor.', 'De merengue is snel en vrolijk. De bachata is langzamer en gaat over liefde.'],
      ['Aquí se aprende a bailar de niño, con la familia.', 'Hier leer je als kind dansen, met de familie.']],
    nl: `<p>Merengue en bachata komen allebei uit de Dominicaanse Republiek en staan op de UNESCO-lijst van immaterieel erfgoed. De bachata was lang de muziek van de arme buurten; nu is hij wereldberoemd.</p>
<p>🗺️ Een <i>colmado</i> is de Dominicaanse buurtwinkel: je koopt er brood, rijst en een koud biertje, en vaak staat er muziek aan.</p>`,
    q: [{ t: 'mc', q: '¿Cómo es la bachata?', o: ['Más lenta y habla de amor', 'Muy rápida y sin letra', 'Una música de iglesia'] },
      { t: 'mc', q: '¿Cuándo se aprende a bailar?', o: ['De niño', 'En la universidad', 'Nunca'] }] });

  /* ───────── B1 ───────── */
  C('b1-01', { t: 'Las mañanitas', place: 'México 🇲🇽', icon: '🎂',
    p: [['En México, cuando alguien cumple años, la familia le canta «Las mañanitas», a veces muy temprano, debajo de la ventana.', 'In Mexico zingen familieleden op iemands verjaardag «Las mañanitas», soms heel vroeg, onder het raam.'],
      ['Después, el festejado muerde el pastel y todos gritan: «¡Mordida, mordida!». Y casi siempre alguien le empuja la cara en el pastel.', 'Daarna neemt de jarige een hap uit de taart en roept iedereen: «Hap, hap!». En bijna altijd duwt iemand zijn gezicht in de taart.'],
      ['Es normal desearle: «¡Que cumplas muchos más!» y «Que todos tus deseos se hagan realidad».', 'Het is gewoon om te wensen: «Dat je er nog veel mag worden!» en «Dat al je wensen uitkomen».']],
    nl: `<p>Na een wens met <b>que</b> komt de subjuntivo: <i>¡Que cumplas muchos más!</i>, <i>¡Que te vaya bien!</i>. Het is een verkorte vorm van <i>Ojalá que…</i> of <i>Espero que…</i>.</p>
<p>Wie jarig is heet <i>el festejado / la festejada</i> of <i>el cumpleañero</i>. In veel landen zingen ze het Spaanse «Cumpleaños feliz» op de melodie van «Happy Birthday».</p>`,
    q: [{ t: 'mc', q: '¿Qué gritan cuando el festejado muerde el pastel?', o: ['«¡Mordida, mordida!»', '«¡Salud!»', '«¡Buen provecho!»'] },
      { t: 'mc', q: '¿Qué se le desea al festejado?', o: ['Que cumpla muchos más', 'Que se vaya pronto', 'Que no coma pastel'] }] });

  C('b1-02', { t: 'La sobremesa', place: 'Medellín 🇨🇴', icon: '🍽️',
    p: [['En Latinoamérica, cuando termina la comida, nadie se levanta enseguida. Empieza la sobremesa: se queda uno sentado, tomando café y conversando.', 'Als in Latijns-Amerika het eten klaar is, staat niemand meteen op. Dan begint de sobremesa: je blijft zitten, drinkt koffie en praat.'],
      ['Algunos extranjeros creen que es perder el tiempo. Yo no creo que sea así: es el momento en que de verdad se habla.', 'Sommige buitenlanders denken dat het tijdverspilling is. Ik denk niet dat dat zo is: het is het moment waarop er echt gepraat wordt.'],
      ['Es posible que una sobremesa de domingo dure más que la comida.', 'Het kan zijn dat een zondagse sobremesa langer duurt dan het eten.']],
    nl: `<p>Er bestaat in het Nederlands geen woord voor <b>sobremesa</b>: de tijd ná het eten, aan tafel. Opstaan direct na het laatste hapje kan onbeleefd overkomen, alsof je geen tijd voor de anderen hebt.</p>
<p>Let op: <i>creo que <b>es</b></i> (indicativo), maar <i>no creo que <b>sea</b></i> (subjuntivo) en <i>es posible que <b>dure</b></i> (subjuntivo).</p>`,
    q: [{ t: 'mc', q: '¿Qué se hace en la sobremesa?', o: ['Se toma café y se conversa', 'Se lava la ropa', 'Se duerme la siesta en la cama'] },
      { t: 'mc', q: '¿Qué opina el autor de la sobremesa?', o: ['Que no es perder el tiempo', 'Que es aburrida', 'Que es solo para niños'] }] });

  C('b1-03', { t: 'El Inti Raymi', place: 'Cusco 🇵🇪', icon: '☀️',
    p: [['Cuando llegues a Cusco en junio, verás la ciudad llena de música y colores.', 'Als je in juni in Cusco aankomt, zie je de stad vol muziek en kleuren.'],
      ['El 24 de junio se celebra el Inti Raymi, la fiesta del Sol de los incas, en la fortaleza de Sacsayhuamán.', 'Op 24 juni wordt Inti Raymi gevierd, het Zonnefeest van de Inca’s, bij de vesting Sacsayhuamán.'],
      ['Reserva el hotel antes de que se llene todo, y lleva ropa abrigada para que no tengas frío por la noche.', 'Boek je hotel voordat alles vol is, en neem warme kleren mee, zodat je het ’s nachts niet koud hebt.']],
    nl: `<p>Inti Raymi viert de <b>winterzonnewende</b> op het zuidelijk halfrond: de Inca’s vroegen de zon om terug te komen. De Spanjaarden verboden het feest; sinds 1944 wordt het weer opgevoerd, deels in het Quechua.</p>
<p>Zie de grammatica van deze unit: <i>cuando llegues</i> (toekomst), <i>antes de que se llene</i>, <i>para que no tengas</i>: allemaal met subjuntivo.</p>`,
    q: [{ t: 'mc', q: '¿Qué se celebra en el Inti Raymi?', o: ['La fiesta del Sol', 'La independencia de Perú', 'La Navidad'] },
      { t: 'mc', q: '¿Por qué hay que llevar ropa abrigada?', o: ['Para no tener frío por la noche', 'Porque llueve mucho', 'Porque es obligatorio'] }] });

  C('b1-04', { t: 'Las fondas del dieciocho', place: 'Santiago de Chile 🇨🇱', icon: '🇨🇱',
    p: [['En septiembre, Chile celebra sus Fiestas Patrias. Todo el mundo habla del «dieciocho».', 'In september viert Chili zijn nationale feestdagen. Iedereen heeft het over «de achttiende».'],
      ['La gente va a las fondas: grandes fiestas con comida, música y baile.', 'Mensen gaan naar de fondas: grote feesten met eten, muziek en dans.'],
      ['Yo que tú, probaría una empanada de pino y bailaría una cueca, aunque sea mal. ¡A los chilenos les encantaría!', 'Als ik jou was, zou ik een empanada de pino proeven en een cueca dansen, al is het slecht. Chilenen zouden het geweldig vinden!']],
    nl: `<p>Op <b>18 september</b> 1810 begon Chili aan zijn onafhankelijkheid. Rond die datum zijn er vaak meerdere vrije dagen. De <i>empanada de pino</i> is gevuld met gehakt, ui, ei en olijf.</p>
<p>De <b>cueca</b> is de nationale dans: man en vrouw zwaaien met een zakdoek en dansen om elkaar heen, als een haan die een kip het hof maakt.</p>`,
    q: [{ t: 'mc', q: '¿Qué son las fondas?', o: ['Fiestas con comida, música y baile', 'Tiendas de ropa', 'Escuelas de idiomas'] },
      { t: 'mc', q: '¿Qué haría el autor en tu lugar?', o: ['Probaría una empanada y bailaría cueca', 'Se quedaría en el hotel', 'Iría a la playa'] }] });

  C('b1-05', { t: 'La Guelaguetza', place: 'Oaxaca 🇲🇽', icon: '🪶',
    p: [['Cuando llegamos al auditorio, la Guelaguetza ya había empezado.', 'Toen we bij het openluchttheater aankwamen, was de Guelaguetza al begonnen.'],
      ['Grupos de las ocho regiones de Oaxaca bailaban con sus trajes tradicionales. Las mujeres de la Flor de Piña ya habían salido.', 'Groepen uit de acht regio’s van Oaxaca dansten in hun traditionele kleding. De vrouwen van de Flor de Piña (ananasbloem-dans) waren al opgekomen.'],
      ['Al final, los bailarines tiraron frutas y regalos al público. Nunca había visto una fiesta tan generosa.', 'Aan het eind gooiden de dansers fruit en cadeautjes naar het publiek. Ik had nog nooit zo’n gul feest gezien.']],
    nl: `<p><b>Guelaguetza</b> is een Zapoteeks woord dat ongeveer «geven en ontvangen» betekent. Het feest is in juli, op de twee maandagen na 16 juli (<i>los Lunes del Cerro</i>).</p>
<p>Elke regio laat zijn eigen dans en kleding zien en deelt producten uit: fruit, brood, mezcal. Oaxaca heeft meer dan vijftien inheemse volken.</p>`,
    q: [{ t: 'mc', q: '¿Qué había pasado cuando llegaron?', o: ['La Guelaguetza ya había empezado', 'La fiesta se había cancelado', 'Todavía no había nadie'] },
      { t: 'mc', q: '¿Qué tiraron los bailarines al final?', o: ['Frutas y regalos', 'Agua', 'Flores negras'] }] });

  C('b1-06', { t: 'Las tortugas de Tortuguero', place: 'Tortuguero 🇨🇷', icon: '🐢',
    p: [['De julio a octubre, miles de tortugas verdes llegan a las playas de Tortuguero para poner sus huevos.', 'Van juli tot oktober komen duizenden soepschildpadden naar de stranden van Tortuguero om hun eieren te leggen.'],
      ['Solo puedes ir de noche, con un guía. Las reglas son claras: no uses linterna ni flash, no toques a las tortugas y no hagas ruido.', 'Je mag er alleen ’s nachts heen, met een gids. De regels zijn duidelijk: gebruik geen zaklamp of flits, raak de schildpadden niet aan en maak geen lawaai.'],
      ['¡Y no te preocupes si no ves ninguna la primera noche! Vuelve la noche siguiente.', 'En maak je geen zorgen als je de eerste nacht geen enkele ziet! Kom de volgende nacht terug.']],
    nl: `<p>Tortuguero («schildpaddenplaats») is alleen per boot of vliegtuigje te bereiken. Costa Rica beschermt ongeveer een kwart van zijn grondgebied als natuurgebied.</p>
<p>Licht verwart de schildpadden en de jongen, die op het licht van de zee afgaan. Daarom de ontkennende imperativo: <i>no uses, no toques, no hagas</i>.</p>`,
    q: [{ t: 'mc', q: '¿Qué no se puede usar en la playa?', o: ['Linterna ni flash', 'Zapatos', 'Ropa oscura'] },
      { t: 'mc', q: '¿Qué hacer si no ves tortugas la primera noche?', o: ['Volver la noche siguiente', 'Buscarlas de día', 'Llamar a la policía'] }] });

  C('b1-07', { t: 'El mercado de Chichicastenango', place: 'Chichicastenango 🇬🇹', icon: '🕯️',
    p: [['Nuestra guía, doña Rosa, nos dijo que en Guatemala se hablan más de veinte idiomas mayas.', 'Onze gids, doña Rosa, vertelde ons dat er in Guatemala meer dan twintig Mayatalen worden gesproken.'],
      ['Nos explicó que en Chichicastenango la mayoría de la gente habla k’iche’, y que el mercado de los jueves y domingos es uno de los más grandes de Centroamérica.', 'Ze legde uit dat de meeste mensen in Chichicastenango K’iche’ spreken, en dat de markt op donderdag en zondag een van de grootste van Midden-Amerika is.'],
      ['También nos pidió que no tomáramos fotos dentro de la iglesia, porque allí la gente reza con velas e incienso.', 'Ze vroeg ons ook geen foto’s te maken in de kerk, omdat de mensen daar bidden met kaarsen en wierook.']],
    nl: `<p>Ongeveer <b>40%</b> van de Guatemalteken is Maya. In de kerk van Santo Tomás mengen katholieke en Maya-gebruiken zich: mensen branden wierook op de trappen, zoals hun voorouders deden.</p>
<p>In de K’iche’-taal werd ook de <b>Popol Vuh</b> geschreven, het heilige boek van de Maya’s. Vraag altijd toestemming voordat je mensen fotografeert.</p>`,
    q: [{ t: 'mc', q: '¿Qué idioma habla la mayoría en Chichicastenango?', o: ['K’iche’', 'Inglés', 'Quechua'] },
      { t: 'mc', q: '¿Qué les pidió la guía?', o: ['Que no tomaran fotos en la iglesia', 'Que compraran velas', 'Que hablaran k’iche’'] }] });

  C('b1-08', { t: 'Iquitos, la ciudad sin carreteras', place: 'Iquitos 🇵🇪', icon: '🛶',
    p: [['Iquitos, en la Amazonía peruana, tiene casi medio millón de habitantes, pero ninguna carretera llega hasta allí.', 'Iquitos, in de Peruaanse Amazone, heeft bijna een half miljoen inwoners, maar er komt geen enkele weg naartoe.'],
      ['Si quieres visitarla, tienes que ir en avión o en barco por el río Amazonas, un viaje de varios días.', 'Als je de stad wilt bezoeken, moet je met het vliegtuig of per boot over de Amazone, een reis van een paar dagen.'],
      ['La gente de la región dice: si cuidamos la selva, la selva nos cuida a nosotros.', 'De mensen uit de regio zeggen: als wij voor het oerwoud zorgen, zorgt het oerwoud voor ons.']],
    nl: `<p>Iquitos geldt als de <b>grootste stad ter wereld die je niet over de weg kunt bereiken</b>. In de stad rijden vooral <i>mototaxis</i>. Rond 1900 werd de stad rijk door de rubberhandel.</p>
<p>Het Amazonegebied beslaat meer dan de helft van Peru, maar er woont maar een klein deel van de bevolking. Zie de si-zinnen van deze unit: <i>si quieres…, tienes que…</i>; <i>si cuidamos…, nos cuida</i>.</p>`,
    q: [{ t: 'mc', q: '¿Cómo se puede llegar a Iquitos?', o: ['En avión o en barco', 'En carro por la carretera', 'En tren'] },
      { t: 'mc', q: '¿Qué dice la gente de la región?', o: ['Si cuidamos la selva, la selva nos cuida', 'La selva no es importante', 'Hay que construir más carreteras'] }] });

  C('b1-09', { t: 'El Día del Amor y la Amistad', place: 'Guadalajara 🇲🇽 · Bogotá 🇨🇴', icon: '💌',
    p: [['En México, el 14 de febrero no es solo para las parejas: también es el Día de la Amistad. La gente les regala flores y chocolates a sus amigos.', 'In Mexico is 14 februari niet alleen voor stelletjes: het is ook Vriendschapsdag. Mensen geven hun vrienden bloemen en chocola.'],
      ['Mi amigo Diego se puso rojo cuando su compañera de trabajo le dio una tarjeta. ¡Él pensaba que era una declaración de amor!', 'Mijn vriend Diego werd rood toen zijn collega hem een kaartje gaf. Hij dacht dat het een liefdesverklaring was!'],
      ['En Colombia la fiesta es en septiembre, y en la oficina juegan al «amigo secreto».', 'In Colombia is het feest in september, en op kantoor spelen ze «geheime vriend».']],
    nl: `<p>Bij <i>amigo secreto</i> trekt iedereen een naam en geeft die persoon een paar weken lang kleine cadeautjes, zonder te zeggen wie je bent. Op de laatste dag raad je wie jouw geheime vriend was.</p>
<p>⚠️ <b>Uitzondering:</b> in Colombia is de Día del Amor y la Amistad niet op 14 februari maar op de <b>derde zaterdag van september</b>. Reden: winkeliers kozen in 1969 voor september, omdat februari daar een dure en drukke maand is (het nieuwe schooljaar begint) en er in september geen andere feestdag was.</p>`,
    q: [{ t: 'mc', q: '¿Por qué se puso rojo Diego?', o: ['Pensaba que era una declaración de amor', 'Hacía mucho calor', 'Estaba enfermo'] },
      { t: 'mc', q: '¿Cuándo es la fiesta en Colombia?', o: ['En septiembre', 'El 14 de febrero', 'En diciembre'] }] });

  C('b1-10', { t: 'La hoja de coca', place: 'Cusco 🇵🇪 · La Paz 🇧🇴', icon: '🍃',
    p: [['En los Andes, la gente toma mate de coca, un té de hojas de coca, para combatir el mal de altura.', 'In de Andes drinken mensen mate de coca, een thee van cocabladeren, tegen hoogteziekte.'],
      ['En mi opinión, es importante distinguir: la hoja es una planta tradicional, no es una droga. Los pueblos andinos la usan desde hace miles de años.', 'Volgens mij is het belangrijk om onderscheid te maken: het blad is een traditionele plant, geen drug. Andesvolken gebruiken het al duizenden jaren.'],
      ['Sin embargo, otros piensan que hay que controlarla más, porque con ella también se fabrica cocaína.', 'Anderen vinden echter dat het strenger gecontroleerd moet worden, omdat er ook cocaïne van wordt gemaakt.']],
    nl: `<p>In Peru en Bolivia is het cocablad <b>legaal</b> en heilig in de Andescultuur: het wordt gekauwd, als thee gedronken en gebruikt als offer aan Pachamama (Moeder Aarde). In hotels in Cusco staat vaak gratis mate de coca klaar.</p>
<p>Neem het niet mee naar huis: in Nederland en de meeste andere landen is het blad verboden. Let op de debatwoorden: <i>en mi opinión, sin embargo, otros piensan que…</i></p>`,
    q: [{ t: 'mc', q: '¿Para qué toman mate de coca?', o: ['Para combatir el mal de altura', 'Para dormir mejor', 'Para celebrar la Navidad'] },
      { t: 'mc', q: '¿Qué piensa el autor de la hoja de coca?', o: ['Que es una planta tradicional, no una droga', 'Que hay que prohibirla en todas partes', 'Que no se usa en los Andes'] }] });

  /* ───────── B2 ───────── */
  C('b2-01', { t: 'Macondo y el realismo mágico', place: 'Aracataca 🇨🇴', icon: '🦋',
    p: [['Gabriel García Márquez nació en Aracataca, un pueblo caluroso del Caribe colombiano, y lo convirtió en Macondo, el pueblo de «Cien años de soledad».', 'Gabriel García Márquez werd geboren in Aracataca, een heet dorp aan de Colombiaanse Caraïbische kust, en maakte er Macondo van, het dorp uit «Honderd jaar eenzaamheid».'],
      ['En sus libros llueve durante años, una mujer sube al cielo y nadie se sorprende: eso es el realismo mágico.', 'In zijn boeken regent het jarenlang, stijgt een vrouw op naar de hemel en is niemand verbaasd: dat is magisch realisme.'],
      ['Si tuviera que recomendarte un solo libro latinoamericano, sería ese. Y si pudieras leerlo en español, lo disfrutarías el doble.', 'Als ik je maar één Latijns-Amerikaans boek mocht aanraden, zou het dat zijn. En als je het in het Spaans kon lezen, zou je er dubbel van genieten.']],
    nl: `<p>García Márquez («Gabo») kreeg in 1982 de <b>Nobelprijs</b> voor literatuur. Hij zei dat hij niets verzon: hij schreef op hoe zijn grootmoeder de wereld vertelde, met wonderen als gewone feiten.</p>
<p>In 2006 stemde Aracataca over een naamswijziging naar «Aracataca-Macondo», maar te weinig mensen gingen stemmen. Gele vlinders, uit het boek, zie je overal in het dorp.</p>`,
    q: [{ t: 'mc', q: '¿Qué es Macondo?', o: ['El pueblo de «Cien años de soledad»', 'Un plato colombiano', 'Un río de Venezuela'] },
      { t: 'mc', q: '¿Qué caracteriza el realismo mágico?', o: ['Pasan cosas mágicas y nadie se sorprende', 'Solo hay datos científicos', 'Siempre pasa en Europa'] }] });

  C('b2-02', { t: 'El Señor de los Milagros', place: 'Lima 🇵🇪', icon: '💜',
    p: [['Cada octubre, Lima se viste de morado. Mi abuela me pidió que la acompañara a la procesión del Señor de los Milagros, y no pude decirle que no.', 'Elke oktober kleedt Lima zich in het paars. Mijn oma vroeg me met haar mee te gaan naar de processie van de Señor de los Milagros, en ik kon geen nee zeggen.'],
      ['Miles de personas seguían la imagen de Cristo durante horas. Me sorprendió que hubiera gente de todas las edades y clases sociales.', 'Duizenden mensen volgden het beeld van Christus urenlang. Het verbaasde me dat er mensen van alle leeftijden en klassen waren.'],
      ['Al final, mi abuela quiso que probáramos el turrón de doña Pepa, el dulce típico de la fiesta.', 'Aan het eind wilde mijn oma dat we de turrón de doña Pepa proefden, de typische lekkernij van het feest.']],
    nl: `<p>Het beeld werd in de 17e eeuw door een Angolese slaaf op een muur geschilderd. Bij een zware aardbeving in 1655 stortte alles in, behalve die muur. Sindsdien is het de grootste <b>katholieke processie</b> van Zuid-Amerika.</p>
<p>Oktober heet in Lima <i>el mes morado</i>: veel mensen dragen een paars habijt. Grammatica: <i>me pidió que la <b>acompañara</b></i>, <i>me sorprendió que <b>hubiera</b></i> (subjuntivo in het verleden).</p>`,
    q: [{ t: 'mc', q: '¿Qué le pidió la abuela?', o: ['Que la acompañara a la procesión', 'Que comprara flores', 'Que se quedara en casa'] },
      { t: 'mc', q: '¿Qué le sorprendió al autor?', o: ['Que hubiera gente de todas las edades y clases', 'Que lloviera tanto', 'Que no hubiera nadie'] }] });

  C('b2-03', { t: 'Las Llamadas del candombe', place: 'Montevideo 🇺🇾', icon: '🥁',
    p: [['¿Vos escuchaste alguna vez un candombe? Son tres tambores, el chico, el repique y el piano, que suenan juntos por las calles de los barrios Sur y Palermo.', 'Heb jij ooit candombe gehoord? Het zijn drie trommels, de chico, de repique en de piano, die samen door de straten van de wijken Sur en Palermo klinken.'],
      ['En febrero, durante el Carnaval, son las Llamadas: cientos de tamborileros desfilan y vos no podés quedarte quieto.', 'In februari, tijdens het carnaval, zijn het de Llamadas: honderden trommelaars trekken door de straat en jij kunt niet stil blijven staan.'],
      ['Si venís a Montevideo, andá un domingo a la tarde: muchas veces hay ensayo en la calle.', 'Als je naar Montevideo komt, ga dan op een zondagmiddag: vaak wordt er op straat geoefend.']],
    nl: `<p>Candombe is ontstaan bij de <b>Afrikaanse slaven en hun nazaten</b> in Montevideo. Sinds 2009 is het UNESCO-erfgoed. Het Uruguayaanse carnaval duurt ongeveer veertig dagen en is het langste ter wereld.</p>
<p>Let op het voseo: <i>vos escuchaste, podés, venís, andá</i>. Een tamborilero draagt zijn trom aan een band over de schouder en speelt met één hand en één stok.</p>`,
    q: [{ t: 'mc', q: '¿Cuántos tambores tiene el candombe?', o: ['Tres', 'Uno', 'Diez'] },
      { t: 'mc', q: '¿Cuándo son las Llamadas?', o: ['En febrero, durante el Carnaval', 'En Navidad', 'En julio'] }] });

  C('b2-04', { t: 'Las casas de Neruda', place: 'Valparaíso 🇨🇱', icon: '⚓',
    p: [['Pablo Neruda tenía tres casas en Chile, y las tres parecen barcos: le encantaba el mar, aunque decía que era un «marinero de tierra».', 'Pablo Neruda had drie huizen in Chili, en alle drie lijken op schepen: hij hield van de zee, al noemde hij zichzelf een «zeeman aan wal».'],
      ['La Sebastiana, en los cerros de Valparaíso, tiene una vista increíble del puerto. Si la hubiera visto antes, habría entendido mejor sus poemas.', 'La Sebastiana, op de heuvels van Valparaíso, heeft een ongelooflijk uitzicht op de haven. Als ik het eerder had gezien, had ik zijn gedichten beter begrepen.'],
      ['En Isla Negra está enterrado junto a Matilde, frente al océano Pacífico.', 'In Isla Negra ligt hij begraven naast Matilde, tegenover de Stille Oceaan.']],
    nl: `<p>Neruda (1904–1973) kreeg in 1971 de <b>Nobelprijs</b>. Zijn «Twintig liefdesgedichten en een wanhopig lied» is een van de meest verkochte dichtbundels in het Spaans. Het huis in Santiago heet <i>La Chascona</i>, naar het wilde haar van Matilde.</p>
<p>Valparaíso is beroemd om zijn gekleurde huizen tegen de heuvels en de oude liftjes (<i>ascensores</i>). Grammatica: <i>si la <b>hubiera visto</b>, <b>habría entendido</b></i> (onwerkelijk verleden).</p>`,
    q: [{ t: 'mc', q: '¿A qué se parecen las casas de Neruda?', o: ['A barcos', 'A castillos', 'A iglesias'] },
      { t: 'mc', q: '¿Dónde está enterrado Neruda?', o: ['En Isla Negra, frente al mar', 'En Valparaíso, en el puerto', 'En Santiago, en La Chascona'] }] });

  C('b2-05', { t: 'La pollera panameña', place: 'Las Tablas 🇵🇦', icon: '👗',
    p: [['La pollera es el traje nacional de Panamá. Una pollera de gala es cosida a mano y puede tardar más de un año en terminarse.', 'De pollera is de nationale klederdracht van Panama. Een feestpollera wordt met de hand genaaid en het kan meer dan een jaar duren voor hij af is.'],
      ['Se lleva con joyas de oro y con tembleques, unos adornos que se mueven cuando la mujer baila.', 'Je draagt hem met gouden sieraden en met tembleques, versieringen die bewegen als de vrouw danst.'],
      ['Cada enero, en Las Tablas, se celebra el Desfile de las Mil Polleras. Allí se ven polleras que fueron heredadas de abuelas y bisabuelas.', 'Elke januari wordt in Las Tablas de Optocht van de Duizend Polleras gehouden. Daar zie je polleras die zijn geërfd van oma’s en overgrootmoeders.']],
    nl: `<p>Een goede pollera is een investering van duizenden dollars en gaat van generatie op generatie. De <i>tembleques</i> («trillertjes») zijn van parels, kraaltjes of goud.</p>
<p>Grammatica: <i>es cosida, fueron heredadas</i> (passief met <i>ser</i>) en <i>se lleva, se celebra, se ven</i> (passief met <i>se</i>, veel gewoner in spreektaal).</p>`,
    q: [{ t: 'mc', q: '¿Cuánto puede tardar una pollera de gala?', o: ['Más de un año', 'Un día', 'Una semana'] },
      { t: 'mc', q: '¿Qué son los tembleques?', o: ['Adornos que se mueven al bailar', 'Zapatos de baile', 'Un plato típico'] }] });

  C('b2-06', { t: '¿La salsa nació en Nueva York?', place: 'San Juan 🇵🇷 · Nueva York 🇺🇸', icon: '🎷',
    p: [['Mira, mi pana, la salsa tiene raíces cubanas: el son, el mambo, el chachachá. Pero el nombre «salsa» se hizo famoso en Nueva York en los años sesenta y setenta.', 'Kijk, maat, salsa heeft Cubaanse wortels: de son, de mambo, de chachachá. Maar de naam «salsa» werd beroemd in New York in de jaren zestig en zeventig.'],
      ['Allí, músicos puertorriqueños, cubanos y dominicanos mezclaron sus ritmos con el jazz. El sello Fania Records llevó esa música al mundo entero.', 'Daar mengden Puerto Ricaanse, Cubaanse en Dominicaanse muzikanten hun ritmes met jazz. Het platenlabel Fania Records bracht die muziek naar de hele wereld.'],
      ['Por eso, si le preguntas a un boricua de dónde es la salsa, te va a decir: «Del barrio, chico».', 'Daarom, als je een Puerto Ricaan vraagt waar salsa vandaan komt, zegt hij: «Uit de wijk, jongen».']],
    nl: `<p>Grote namen: Celia Cruz (Cuba), Héctor Lavoe (Puerto Rico), Rubén Blades (Panama), Willie Colón (New York). In Puerto Rico zijn <b>bomba</b> en <b>plena</b> nog ouder: muziek met Afrikaanse en Taíno-wortels.</p>
<p>🗺️ <i>Boricua</i> = Puerto Ricaan (van Borinquen, de Taíno-naam van het eiland). <i>Mi pana</i> = mijn maat. Puerto Ricanen hebben de Amerikaanse nationaliteit, maar spreken in het dagelijks leven vooral Spaans.</p>`,
    q: [{ t: 'mc', q: '¿Dónde se hizo famoso el nombre «salsa»?', o: ['En Nueva York', 'En Madrid', 'En Buenos Aires'] },
      { t: 'mc', q: '¿Qué es un «boricua»?', o: ['Una persona de Puerto Rico', 'Un instrumento', 'Un baile cubano'] }] });

  C('b2-07', { t: 'El compadrazgo', place: 'Ciudad de México 🇲🇽', icon: '🤝',
    p: [['En México, cuando unos padres te invitan a ser padrino de su hijo, te están haciendo un honor y te están convirtiendo en «compadre».', 'Als ouders je in Mexico vragen peetoom van hun kind te worden, bewijzen ze je een eer en maken ze je tot «compadre».'],
      ['El compadrazgo es una relación para toda la vida: los compadres se ayudan, se hablan de usted en ocasiones formales y nunca faltan a una fiesta familiar.', 'Het compadrazgo is een band voor het leven: compadres helpen elkaar, spreken elkaar bij formele gelegenheden met usted aan en ontbreken nooit op een familiefeest.'],
      ['La invitación puede ser muy formal: «Compadre, le agradeceríamos mucho que aceptara ser el padrino de bautizo de nuestra hija».', 'De uitnodiging kan heel formeel zijn: «Compadre, we zouden het zeer op prijs stellen als u peetoom van onze dochter bij haar doop wilde zijn».']],
    nl: `<p>Er zijn in Mexico peetouders voor bijna alles: doop, communie, de <i>quinceañera</i>, de bruiloft… en zelfs <i>padrinos</i> die de taart, de muziek of de ringen betalen. Zo wordt een groot feest door een heel netwerk gedragen.</p>
<p><i>Compadre / comadre</i> zeggen de ouders en de peetouders tegen elkaar. In heel Latijns-Amerika betekent <i>compa</i> of <i>compadre</i> in de spreektaal ook gewoon «maat».</p>`,
    q: [{ t: 'mc', q: '¿Qué es el compadrazgo?', o: ['Una relación para toda la vida entre padres y padrinos', 'Un contrato de trabajo', 'Una fiesta de cumpleaños'] },
      { t: 'mc', q: '¿Qué pueden pagar algunos padrinos en una fiesta?', o: ['El pastel, la música o los anillos', 'El viaje de los novios a Europa', 'La casa de los padres'] }] });

  C('b2-08', { t: 'Tiembla, pero no pasa nada', place: 'Santiago de Chile 🇨🇱', icon: '🌋',
    p: [['En Chile tiembla tan a menudo que, aunque la lámpara se mueva, mucha gente sigue comiendo tranquilamente.', 'In Chili beeft de aarde zo vaak dat veel mensen rustig doorgaan met eten, ook al beweegt de lamp.'],
      ['Por más que el edificio cruja, los chilenos saben que sus construcciones están preparadas: las normas sísmicas son de las más estrictas del mundo.', 'Hoe erg het gebouw ook kraakt, Chilenen weten dat hun gebouwen erop voorbereid zijn: de bouwregels tegen aardbevingen behoren tot de strengste ter wereld.'],
      ['Y a pesar de que el tema es serio, hay humor: en las fondas se toma un «terremoto», un trago de vino blanco con helado de piña.', 'En hoewel het onderwerp serieus is, is er humor: op de fondas drink je een «terremoto», een drankje van witte wijn met ananasijs.']],
    nl: `<p>In 1960 trof Valdivia de <b>zwaarste aardbeving ooit gemeten</b> (9,5). Chilenen maken onderscheid: een <i>temblor</i> is een beving die je voelt, een <i>terremoto</i> is een zware die schade doet.</p>
<p>Wie na een <i>terremoto</i> nog wil, bestelt een <i>réplica</i> (naschok): een kleiner glas. Grammatica: <i>aunque se mueva, por más que cruja, a pesar de que</i>.</p>`,
    q: [{ t: 'mc', q: '¿Qué hace mucha gente cuando tiembla?', o: ['Sigue comiendo tranquilamente', 'Sale corriendo siempre', 'Llama a la familia en Europa'] },
      { t: 'mc', q: '¿Qué es un «terremoto» en las fondas?', o: ['Un trago con vino y helado', 'Un baile típico', 'Una empanada grande'] }] });

  C('b2-09', { t: '¿Lloverá en Lima?', place: 'Lima 🇵🇪', icon: '🌫️',
    p: [['¿Lloverá mañana en Lima? Probablemente no: en Lima casi nunca llueve de verdad. Solo cae una llovizna finita que los limeños llaman «garúa».', 'Zou het morgen regenen in Lima? Waarschijnlijk niet: in Lima regent het bijna nooit echt. Er valt alleen een fijne motregen die de Limeños «garúa» noemen.'],
      ['De junio a noviembre el cielo está gris casi todos los días. Los limeños lo llaman «panza de burro».', 'Van juni tot november is de lucht bijna elke dag grijs. De Limeños noemen dat «ezelsbuik».'],
      ['¿Por qué será? La culpa la tiene el mar: la corriente de Humboldt es muy fría y forma nubes bajas, pero no deja que llueva.', 'Hoe zou dat komen? De zee is de schuldige: de Humboldtstroom is heel koud en vormt lage wolken, maar laat het niet regenen.']],
    nl: `<p>Lima ligt in een <b>woestijn</b> aan de oceaan: na Caïro is het een van de grootste woestijnsteden ter wereld. Veel huizen hebben geen dakgoot en sommige daken zijn half af, omdat regen bijna nooit een probleem is.</p>
<p>Diezelfde koude zee maakt de Peruaanse kust heel rijk aan vis: daarom is <i>ceviche</i> daar zo goed. Grammatica: <i>¿lloverá?, ¿por qué será?</i> (futuro van vermoeden).</p>`,
    q: [{ t: 'mc', q: '¿Qué es la «garúa»?', o: ['Una llovizna muy fina', 'Un plato limeño', 'Una tormenta fuerte'] },
      { t: 'mc', q: '¿Por qué casi no llueve en Lima?', o: ['Por la corriente fría de Humboldt', 'Porque está en una montaña', 'Porque hace mucho calor'] }] });

  C('b2-10', { t: 'La Mitad del Mundo', place: 'Quito 🇪🇨', icon: '🌐',
    p: [['Al norte de Quito hay un monumento, la Mitad del Mundo, en el que los turistas se fotografían con un pie en cada hemisferio.', 'Ten noorden van Quito staat een monument, de Mitad del Mundo, waar toeristen zich laten fotograferen met één voet op elk halfrond.'],
      ['La línea, cuya posición fue calculada por una expedición francesa en el siglo XVIII, no está exactamente allí: el GPS la sitúa a unos doscientos cuarenta metros.', 'De lijn, waarvan de plaats in de 18e eeuw door een Franse expeditie werd berekend, ligt er niet precies: volgens gps ligt hij zo’n 240 meter verderop.'],
      ['Lo cual no les importa a los visitantes, quienes siguen haciendo cola para la foto.', 'Wat de bezoekers niets kan schelen; zij blijven in de rij staan voor de foto.']],
    nl: `<p>Het land dankt er zijn naam aan: <b>Ecuador</b> betekent «evenaar». De Franse geodetische missie (1736–1744) mat er de vorm van de aarde, en bewees dat de aarde aan de polen platter is.</p>
<p>Vlak bij het monument staat een klein museum (<i>Intiñan</i>) dat beweert op de «echte» lijn te liggen. Grammatica: <i>en el que, cuya posición, lo cual, quienes</i>.</p>`,
    q: [{ t: 'mc', q: '¿Dónde está la línea del ecuador, según el GPS?', o: ['A unos 240 metros del monumento', 'Justo en el monumento', 'En Quito centro'] },
      { t: 'mc', q: '¿Qué significa «Ecuador»?', o: ['La línea que divide los hemisferios', 'Montaña alta', 'Ciudad de oro'] }] });

  C('b2-11', { t: 'La Diablada de Oruro', place: 'Oruro 🇧🇴', icon: '👹',
    p: [['Llevo tres años bailando en la Diablada de Oruro y sigo emocionándome cada vez que empieza la música.', 'Ik dans al drie jaar mee in de Diablada van Oruro en ik word nog steeds elke keer ontroerd als de muziek begint.'],
      ['Los grupos llevan meses ensayando, y las máscaras de diablo, con cuernos y ojos enormes, pueden pesar varios kilos.', 'De groepen oefenen al maanden, en de duivelsmaskers, met hoorns en enorme ogen, kunnen kilo’s wegen.'],
      ['El sábado de Carnaval nos pusimos a bailar a las siete de la mañana y acabamos llorando delante de la Virgen del Socavón.', 'Op carnavalszaterdag begonnen we om zeven uur ’s ochtends te dansen en uiteindelijk stonden we te huilen voor de Maagd van de Socavón.']],
    nl: `<p>Het carnaval van Oruro is sinds 2001 <b>UNESCO-meesterwerk</b> van immaterieel erfgoed. De dansers lopen ongeveer vier kilometer naar de kerk van de Virgen del Socavón, de beschermheilige van de mijnwerkers.</p>
<p>De Diablada vertelt de strijd tussen goed en kwaad, en mengt katholieke en Andes-gebruiken: de duivel lijkt op het Tío, de geest van de mijn. Grammatica: <i>llevo… bailando, sigo emocionándome, nos pusimos a bailar, acabamos llorando</i>.</p>`,
    q: [{ t: 'mc', q: '¿Cuánto tiempo lleva el autor bailando en la Diablada?', o: ['Tres años', 'Tres meses', 'Un día'] },
      { t: 'mc', q: '¿Cómo terminaron el sábado?', o: ['Llorando delante de la Virgen', 'Durmiendo en la calle', 'Comiendo en un restaurante'] }] });

  C('b2-12', { t: 'El ñandutí', place: 'Itauguá 🇵🇾', icon: '🕸️',
    p: [['En Itauguá, cerca de Asunción, las mujeres tejen ñandutí, un encaje redondo y de colores que parece una tela de araña.', 'In Itauguá, bij Asunción, weven vrouwen ñandutí, rond kleurig kantwerk dat op een spinnenweb lijkt.'],
      ['De hecho, «ñandutí» quiere decir «tela de araña» en guaraní, la lengua que habla la mayoría de los paraguayos.', '«Ñandutí» betekent ook echt «spinnenweb» in het Guaraní, de taal die de meeste Paraguayanen spreken.'],
      ['Si buscas un regalo que nadie más tenga, busca un ñandutí que haya sido hecho a mano en Itauguá.', 'Als je een cadeau zoekt dat niemand anders heeft, zoek dan een ñandutí die met de hand in Itauguá is gemaakt.']],
    nl: `<p>Het kantwerk kwam met Spaanse kantklossers mee, maar de Paraguayaanse vrouwen gaven het eigen motieven: bloemen, dieren en sterren uit hun omgeving. Elk jaar in juli is er in Itauguá een <i>Festival del Ñandutí</i>.</p>
<p>Paraguay is een uitzonderlijk tweetalig land: <b>Guaraní</b>, een inheemse taal, wordt door bijna iedereen gesproken, ook door mensen zonder inheemse achtergrond. Grammatica: <i>que nadie más <b>tenga</b>, que <b>haya sido</b> hecho</i>.</p>`,
    q: [{ t: 'mc', q: '¿Qué significa «ñandutí» en guaraní?', o: ['Tela de araña', 'Flor roja', 'Mujer trabajadora'] },
      { t: 'mc', q: '¿Quién habla guaraní en Paraguay?', o: ['La mayoría de los paraguayos', 'Solo los turistas', 'Nadie'] }] });

  C('b2-13', { t: 'Un país de béisbol', place: 'Caracas 🇻🇪', icon: '⚾',
    p: [['Según me contó un amigo caraqueño, el deporte rey en Venezuela no es el fútbol, sino el béisbol.', 'Volgens een vriend uit Caracas is de koning van de sporten in Venezuela niet voetbal, maar honkbal.'],
      ['Me dijo que la rivalidad entre los Leones del Caracas y los Navegantes del Magallanes dividía familias enteras, y que en diciembre nadie hablaba de otra cosa.', 'Hij vertelde me dat de rivaliteit tussen de Leones del Caracas en de Navegantes del Magallanes hele families verdeelde, en dat in december niemand het over iets anders had.'],
      ['Añadió que decenas de venezolanos habían llegado a las Grandes Ligas de Estados Unidos y que algunos serían recordados como leyendas.', 'Hij voegde eraan toe dat tientallen Venezolanen de Major League in de VS hadden gehaald en dat sommigen als legendes herinnerd zouden worden.']],
    nl: `<p>⚠️ <b>Uitzondering:</b> in bijna heel Zuid-Amerika is voetbal de grootste sport, maar in Venezuela (net als in Cuba, de Dominicaanse Republiek, Puerto Rico en Nicaragua) is het <b>honkbal</b>. Reden: Amerikaanse oliemaatschappijen en zeelieden brachten het spel in het begin van de 20e eeuw mee, en het werd een sport van de wijk.</p>
<p>Het honkbalseizoen in Venezuela loopt van oktober tot januari, dus rond de feestdagen. Grammatica: <i>me dijo que dividía, añadió que habían llegado, serían recordados</i>.</p>`,
    q: [{ t: 'mc', q: '¿Cuál es el deporte rey en Venezuela?', o: ['El béisbol', 'El fútbol', 'El tenis'] },
      { t: 'mc', q: '¿Qué dijo el amigo sobre la rivalidad?', o: ['Que dividía familias enteras', 'Que no le importaba a nadie', 'Que había terminado'] }] });

  C('b2-14', { t: 'El calendario maya', place: 'Copán Ruinas 🇭🇳', icon: '🗿',
    p: [['Cuando hayas recorrido la Gran Plaza de Copán, entenderás por qué la llaman «la Atenas de los mayas».', 'Als je over het Grote Plein van Copán hebt gelopen, snap je waarom ze het «het Athene van de Maya’s» noemen.'],
      ['Las estelas de piedra cuentan la historia de los reyes con fechas exactas: los mayas usaban un calendario tan preciso que sus astrónomos predecían eclipses.', 'De stenen stèles vertellen de geschiedenis van de koningen met precieze data: de Maya’s gebruikten een kalender die zo nauwkeurig was dat hun sterrenkundigen verduisteringen voorspelden.'],
      ['Y espero que hayas oído hablar de 2012: el calendario no anunciaba el fin del mundo, solo el final de un ciclo largo. Para cuando leas esto, habrá empezado otro.', 'En ik hoop dat je over 2012 hebt gehoord: de kalender kondigde niet het einde van de wereld aan, alleen het einde van een lange cyclus. Tegen de tijd dat je dit leest, is er al een nieuwe begonnen.']],
    nl: `<p>Copán (in Honduras, vlak bij Guatemala) heeft de <b>Hiërogliefentrap</b>, met meer dan tweeduizend tekens de langste Maya-tekst die bekend is. De Maya’s rekenden met een twintigtallig stelsel en kenden het getal nul.</p>
<p>Veel Maya-volken gebruiken de ritueelkalender van 260 dagen nog steeds, bijvoorbeeld om de dag voor een ceremonie te kiezen. Grammatica: <i>cuando hayas recorrido, espero que hayas oído, habrá empezado</i>.</p>`,
    q: [{ t: 'mc', q: '¿Qué podían predecir los astrónomos mayas?', o: ['Eclipses', 'Terremotos', 'El fin del mundo'] },
      { t: 'mc', q: '¿Qué anunciaba realmente el calendario en 2012?', o: ['El final de un ciclo largo', 'El fin del mundo', 'Una guerra'] }] });

  C('b2-15', { t: 'Rubén Darío, el poeta nica', place: 'León 🇳🇮', icon: '🪶',
    p: [['En cuanto llegues a León, pregunta por la casa de Rubén Darío: allí vivió de niño el poeta más querido de Nicaragua.', 'Zodra je in León aankomt, vraag naar het huis van Rubén Darío: daar woonde de geliefdste dichter van Nicaragua als kind.'],
      ['Darío renovó la poesía en español a finales del siglo XIX con el modernismo, y su influencia llegó hasta España.', 'Darío vernieuwde aan het eind van de 19e eeuw de Spaanstalige poëzie met het modernismo, en zijn invloed reikte tot in Spanje.'],
      ['Muchos nicaragüenses se saben versos suyos de memoria, y no dejarán de recitarlos a menos que les pidas que paren.', 'Veel Nicaraguanen kennen verzen van hem uit hun hoofd, en ze houden niet op met voordragen tenzij je ze vraagt te stoppen.']],
    nl: `<p>Nicaragua noemt zich graag het <b>«land van dichters»</b>: in Granada is er elk jaar een groot internationaal poëziefestival. Darío ligt begraven in de kathedraal van León, onder een stenen leeuw.</p>
<p>🗺️ <i>Nica</i> is de gewone (vriendelijke) bijnaam voor Nicaraguanen. Grammatica: <i>en cuanto llegues, a menos que les pidas</i> (subjuntivo na voegwoorden van tijd en voorwaarde).</p>`,
    q: [{ t: 'mc', q: '¿Qué movimiento literario inició Rubén Darío?', o: ['El modernismo', 'El realismo mágico', 'El romanticismo alemán'] },
      { t: 'mc', q: '¿Cuándo dejarán de recitar los nicaragüenses?', o: ['Si les pides que paren', 'Nunca, aunque se lo pidas', 'Cuando llueva'] }] });

  C('b2-16', { t: '¿De quién es el tango?', place: 'Buenos Aires 🇦🇷 · Montevideo 🇺🇾', icon: '🪗',
    p: [['No es que los argentinos y los uruguayos se peleen por todo, pero el tango es un tema delicado: los dos dicen que nació en su orilla del Río de la Plata.', 'Het is niet zo dat Argentijnen en Uruguayanen overal ruzie over maken, maar de tango is een gevoelig onderwerp: allebei zeggen ze dat hij op hun oever van de Río de la Plata is ontstaan.'],
      ['Por un lado, Buenos Aires tiene las milongas más famosas; por otro, «La cumparsita», el tango más conocido del mundo, se compuso en Montevideo.', 'Aan de ene kant heeft Buenos Aires de beroemdste milonga’s; aan de andere kant werd «La cumparsita», de bekendste tango ter wereld, in Montevideo gecomponeerd.'],
      ['Si bien la discusión sigue, en 2009 ambos países presentaron el tango juntos a la UNESCO. El hecho de que lo compartan dice mucho.', 'Hoewel de discussie doorgaat, droegen beide landen de tango in 2009 samen voor bij UNESCO. Dat ze hem delen, zegt veel.']],
    nl: `<p>Tango ontstond rond 1880 in de havenwijken, bij <b>immigranten</b> uit Italië en Spanje, Afro-Argentijnen en mensen van het platteland. Een <i>milonga</i> is een dansavond (en ook een snellere tangosoort); de typische accordeon heet <i>bandoneón</i> en komt uit Duitsland.</p>
<p>Grammatica: <i>no es que se <b>peleen</b></i>, <i>el hecho de que lo <b>compartan</b></i> (subjuntivo), <i>si bien</i> + indicativo, <i>por un lado… por otro</i>.</p>`,
    q: [{ t: 'mc', q: '¿Dónde se compuso «La cumparsita»?', o: ['En Montevideo', 'En Buenos Aires', 'En Madrid'] },
      { t: 'mc', q: '¿Qué hicieron los dos países en 2009?', o: ['Presentaron el tango juntos a la UNESCO', 'Prohibieron el tango', 'Hicieron un partido de fútbol'] }] });

  C('b2-17', { t: 'Las pupusas', place: 'Olocuilta 🇸🇻', icon: '🫓',
    p: [['Ningún salvadoreño que viva lejos deja de soñar con unas pupusas: tortillas gruesas de maíz rellenas de queso, frijoles o chicharrón.', 'Geen Salvadoraan die ver weg woont houdt op met dromen van pupusas: dikke maïstortilla’s gevuld met kaas, bonen of chicharrón.'],
      ['Se comen con las manos y se acompañan de curtido, una ensalada de repollo en vinagre, y salsa de tomate.', 'Je eet ze met je handen en met curtido erbij, een salade van kool in azijn, en tomatensaus.'],
      ['En Olocuilta, «la capital de la pupusa», las hacen de arroz en lugar de maíz. Atrévete a probar las dos y decide por ti mismo.', 'In Olocuilta, «de hoofdstad van de pupusa», maken ze ze van rijst in plaats van maïs. Durf ze allebei te proeven en beslis zelf.']],
    nl: `<p>De pupusa is het nationale gerecht van El Salvador. Sinds 2005 is de <b>tweede zondag van november</b> de <i>Día Nacional de la Pupusa</i>. Ook in Honduras eet men pupusas, en de twee landen strijden om wie de uitvinder is.</p>
<p>Een veelgebruikte vulling is <i>loroco</i>, een eetbare bloem uit Midden-Amerika. Grammatica: <i>soñar <b>con</b>, acompañarse <b>de</b>, atreverse <b>a</b></i>.</p>`,
    q: [{ t: 'mc', q: '¿Qué es el «curtido»?', o: ['Una ensalada de repollo en vinagre', 'Una bebida de maíz', 'Un postre de arroz'] },
      { t: 'mc', q: '¿Qué tienen de especial las pupusas de Olocuilta?', o: ['Son de arroz', 'Son dulces', 'Son pequeñísimas'] }] });

  C('b2-18', { t: 'El gallito pinto', place: 'Valle de Orosi 🇨🇷', icon: '🍳',
    p: [['¿Le sirvo un gallito pinto con un cafecito? Así empieza el día en muchas casas de Costa Rica.', 'Zal ik u een gallito pinto met een kopje koffie geven? Zo begint de dag in veel huizen in Costa Rica.'],
      ['El gallo pinto es arroz con frijoles negros, cebolla, chile dulce y culantro, y se come con huevo, natilla y plátano maduro. Es riquísimo y llena muchísimo.', 'Gallo pinto is rijst met zwarte bonen, ui, paprika en koriander, en je eet het met ei, zure room en rijpe bakbanaan. Het is heerlijk en vult enorm.'],
      ['El secreto, dicen los ticos, es un chorrito de salsa Lizano. Los nicas, en cambio, dicen que el gallo pinto es suyo. ¡Un pleitazo de vecinos!', 'Het geheim, zeggen de Costa Ricanen, is een scheutje Lizano-saus. Maar de Nicaraguanen zeggen dat de gallo pinto van hen is. Een flinke burenruzie!']],
    nl: `<p><i>Gallo pinto</i> betekent «gevlekte haan», naar de kleur van de rijst met de zwarte bonen. Costa Rica en Nicaragua hebben zelfs wedstrijden gehouden om de grootste pan gallo pinto te koken.</p>
<p>Costa Ricanen gebruiken veel verkleinwoorden (<i>cafecito, chorrito, ratito</i>) om vriendelijk en beleefd te klinken, en zeggen vaak <i>usted</i>, ook tegen kinderen. Versterkers: <i>riquísimo, muchísimo, pleitazo</i>.</p>`,
    q: [{ t: 'mc', q: '¿Qué lleva el gallo pinto?', o: ['Arroz con frijoles negros', 'Pasta con queso', 'Pollo con papas'] },
      { t: 'mc', q: '¿Quiénes dicen también que el gallo pinto es suyo?', o: ['Los nicaragüenses', 'Los argentinos', 'Los mexicanos'] }] });

  C('b2-19', { t: 'El huipil de cada pueblo', place: 'Santiago Atitlán 🇬🇹', icon: '🧵',
    p: [['Lo primero que notas en el lago de Atitlán son los colores: cada pueblo tiene su propio huipil, la blusa tejida de las mujeres mayas.', 'Het eerste wat je opvalt bij het meer van Atitlán zijn de kleuren: elk dorp heeft zijn eigen huipil, de geweven bloes van de Mayavrouwen.'],
      ['En Santiago Atitlán, por ejemplo, el huipil lleva pájaros y flores bordados. Lo increíble es lo rápido que una persona de aquí reconoce de dónde viene otra solo por su ropa.', 'In Santiago Atitlán bijvoorbeeld heeft de huipil geborduurde vogels en bloemen. Het ongelooflijke is hoe snel iemand van hier herkent waar een ander vandaan komt, alleen aan de kleding.'],
      ['Un huipil se teje en un telar de cintura y puede tardar meses. Lo de comprar uno barato en el mercado, mejor piénsalo dos veces.', 'Een huipil wordt op een heupweefgetouw geweven en dat kan maanden duren. Dat idee om er goedkoop een te kopen op de markt: denk daar maar twee keer over na.']],
    nl: `<p>Op een <b>heupweefgetouw</b> (<i>telar de cintura</i>) is het ene uiteinde aan een paal of boom vastgemaakt en het andere aan een band om de rug van de weefster. Patronen en kleuren hebben betekenis en gaan van moeder op dochter.</p>
<p>Mannen in Santiago Atitlán dragen soms nog een gestreepte korte broek met borduursel. Grammatica: <i>lo primero, lo increíble, lo rápido que…, lo de comprar</i>.</p>`,
    q: [{ t: 'mc', q: '¿Qué es un huipil?', o: ['La blusa tejida de las mujeres mayas', 'Un barco del lago', 'Un plato de maíz'] },
      { t: 'mc', q: '¿Qué es lo increíble, según el texto?', o: ['Lo rápido que reconocen de dónde es alguien por su ropa', 'Lo barato que es todo', 'Lo frío que está el lago'] }] });

  C('b2-20', { t: 'Un cenote en Yucatán', place: 'Mérida 🇲🇽', icon: '💧',
    p: [['Resulta que en Yucatán casi no hay ríos: el agua corre bajo tierra y aparece en cenotes, pozos naturales de agua dulce y transparente.', 'Het zit zo: in Yucatán zijn bijna geen rivieren: het water stroomt onder de grond en komt tevoorschijn in cenotes, natuurlijke putten met helder zoet water.'],
      ['El domingo fui con unos amigos de Mérida a nadar a uno. Por poco no entro: el agua estaba fría y había raíces de árboles colgando del techo de la cueva.', 'Zondag ging ik met een paar vrienden uit Mérida in eentje zwemmen. Ik ging er bijna niet in: het water was koud en er hingen boomwortels van het plafond van de grot.'],
      ['Total que me tiré y fue lo mejor del viaje. Menos mal que mis amigos insistieron. Para los mayas, los cenotes eran la entrada al inframundo, Xibalbá.', 'Uiteindelijk sprong ik erin en het was het mooiste van de reis. Gelukkig hielden mijn vrienden aan. Voor de Maya’s waren cenotes de ingang naar de onderwereld, Xibalbá.']],
    nl: `<p>Yucatán heeft duizenden cenotes. Ze ontstonden doordat de kalksteenbodem instortte, mogelijk in een ring rond de krater van de <b>meteoriet die de dinosaurussen uitroeide</b>. In de heilige cenote van Chichén Itzá vonden archeologen offers van goud, jade en mensenbotten.</p>
<p>Mérida heet <i>la Ciudad Blanca</i>. Vertelwoorden uit deze unit: <i>resulta que, por poco, total que, menos mal que</i>.</p>`,
    q: [{ t: 'mc', q: '¿Por qué casi no hay ríos en Yucatán?', o: ['Porque el agua corre bajo tierra', 'Porque nunca llueve', 'Porque es una isla'] },
      { t: 'mc', q: '¿Qué eran los cenotes para los mayas?', o: ['La entrada al inframundo', 'Lugares para lavar la ropa', 'Mercados'] }] });
})(window.SPT);
