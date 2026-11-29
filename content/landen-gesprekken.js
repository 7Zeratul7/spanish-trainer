/* «Op reis» (Spaans, uitleg in het Nederlands): een vast oefengesprek per land, voor wie geen AI-docent gebruikt.
   Hoort bij content/landen-praten.js (talk): het id is S.Mundo.talkScenario(land).id = 'pais-es-<land>'.
   Vorm zoals content/gesprekken.js: [tekst, vertaling] = goed; [tekst, '✗ uitleg'] = fout of onhandig.
   De ander praat zoals in het land (lokale woorden staan in de vertaling uitgelegd); jij praat neutraal Latijns-Amerikaans
   Spaans, zoals in de basiscursus. Afwijkingen van de regel (vos, vosotros) staan er als «Uitzondering», met de reden. */
(function (S) {
  'use strict';
  if (S.isCourse && !S.isCourse('es-nl')) return;
  const G = S.GESPREKKEN = S.GESPREKKEN || {};
  const P = id => 'pais-es-' + id;
  Object.assign(G, {
    [P('mx')]: { who: 'Doña Chayo', turns: [
      ['¡Qué onda, güerito! Pásele, pásele. ¿Qué le doy?', 'Hoi, blondje! Kom maar, kom maar. Wat mag het zijn? («¿Qué onda?» = hoe is het; «güerito» = blondje, vriendelijk bedoeld; «pásele» = kom verder.)', [
        ['Hola, buenas. ¿Cuánto cuesta esta pulsera?', 'Hallo, goedemiddag. Hoeveel kost deze armband?'],
        ['¡Buenas! Quiero ver las pulseras, por favor.', 'Goedemiddag! Ik wil de armbanden graag zien.'],
        ['¿Cuánto es costar la pulsera?', '✗ «Costar» moet je vervoegen: «¿Cuánto cuesta la pulsera?» of kort: «¿Cuánto es?».']]],
      ['Esa está bien chida, ¿eh? Se la dejo en ciento cincuenta pesos.', 'Die is echt tof, hè? Je krijgt hem voor honderdvijftig peso. («chido» = tof, Mexicaans.)', [
        ['Es un poco cara. ¿Me la deja en cien?', 'Hij is een beetje duur. Mag ik hem voor honderd?'],
        ['¿No me hace un descuento?', 'Geeft u me geen korting?'],
        ['Es muy caro. ¿Me lo deja en cien?', '✗ «La pulsera» is vrouwelijk, dus «cara» en «me la deja». Op de markt een beetje afdingen mag, maar blijf vriendelijk.']]],
      ['¡Órale! Ni pa’ usted ni pa’ mí: ciento veinte, y le regalo un esquite.', 'Oké! Niet voor jou en niet voor mij: honderdtwintig, en je krijgt er een bakje esquites bij. («¡Órale!» = oké / kom op; «pa’» = para.)', [
        ['¡Trato hecho! Aquí tiene. Muchas gracias.', 'Afgesproken! Alstublieft. Hartelijk dank.'],
        ['¡Qué padre! Sí, me la llevo.', 'Wat tof! Ja, ik neem hem.'],
        ['¡Trato hecho! Aquí está la lana, güey.', '✗ «Lana» (geld) kan, maar «güey» (gast) zeg je alleen tegen vrienden van je eigen leeftijd, niet tegen een oudere verkoopster.']]],
      ['Gracias a usted. ¿Y de dónde nos visita?', 'Jij ook bedankt. En waar kom je vandaan?', [
        ['Soy de Holanda. Me encanta México.', 'Ik kom uit Nederland. Ik vind Mexico geweldig.'],
        ['De los Países Bajos. Es mi primera vez aquí.', 'Uit Nederland. Het is mijn eerste keer hier.'],
        ['Estoy de Holanda.', '✗ Herkomst gaat met «ser»: «Soy de Holanda».']]]
    ], end: ['¡Qué padre! Que le vaya bien, joven. ¡Vuelva pronto!', 'Wat leuk! Het ga je goed, jongeman. Kom gauw terug!'] },

    [P('gt')]: { who: 'Maynor', turns: [
      ['¡Buenos días! Bienvenido a la finca. ¿Vos ya probaste el café chapín?', 'Goedemorgen! Welkom op de finca. Heb jij de Guatemalteekse koffie al geproefd? (Uitzondering: «vos probaste» = jij proefde. In Guatemala gebruiken veel mensen «vos» in plaats van «tú»; jij mag gewoon «tú» of «usted» blijven zeggen.)', [
        ['Todavía no. ¿Cómo se hace el café?', 'Nog niet. Hoe wordt koffie gemaakt?'],
        ['No, es mi primera vez. ¡Quiero probarlo!', 'Nee, het is mijn eerste keer. Ik wil het proeven!'],
        ['No, nunca no probé.', '✗ Eén ontkenning is genoeg als «no» vooraan staat: «No, nunca lo probé» of «Nunca lo probé».']]],
      ['Primero cortamos los granos rojos a mano, después los secamos al sol. Es mucha chamba.', 'Eerst plukken we de rode bessen met de hand, daarna drogen we ze in de zon. Het is veel werk. («la chamba» = het werk.)', [
        ['¡Qué interesante! ¿Cuánto tiempo se secan?', 'Wat interessant! Hoe lang drogen ze?'],
        ['¿Y quién corta los granos?', 'En wie plukt de bessen?'],
        ['¡Qué interesado!', '✗ «Interesado» = geïnteresseerd (een persoon). Iets is «interesante».']]],
      ['Unas dos semanas. Mirá, aquí tenés una taza. ¿Qué tal?', 'Een week of twee. Kijk, hier heb je een kopje. Hoe is ie? (Uitzondering: «mirá», «tenés» zijn vos-vormen van «mira», «tienes».)', [
        ['¡Está riquísimo! ¡Qué chilero!', 'Hij is heerlijk! Wat tof! («¡Qué chilero!» = wat tof, Guatemalteeks.)'],
        ['Es muy suave. Me gusta mucho.', 'Hij is heel zacht. Ik vind hem heel lekker.'],
        ['¡Es rico!', '✗ Over hoe eten of drinken nú smaakt zeg je «está rico» (estar), niet «es rico». «Es rico» betekent eerder «hij is rijk».']]],
      ['¡A la gran! Te gustó. ¿Querés llevar una bolsa? Son cincuenta quetzales.', 'Wauw! Je vond hem lekker. Wil je een zak meenemen? Dat is vijftig quetzal. («¡A la gran!» = wauw; «querés» = vos-vorm van «quieres».)', [
        ['Sí, me llevo una. Aquí tienes.', 'Ja, ik neem er een. Alsjeblieft.'],
        ['Sí, por favor. ¿Puedo pagar con tarjeta?', 'Ja, graag. Kan ik met de kaart betalen?'],
        ['Sí, me lo llevo una.', '✗ «Una» (bolsa) is al het lijdend voorwerp; «lo» erbij is dubbel. Zeg «Me llevo una».']]]
    ], end: ['¡Buen viaje, pues! Saludos al volcán de Agua.', 'Goede reis dan! De groeten aan de Agua-vulkaan.'] },

    [P('sv')]: { who: 'Kevin', turns: [
      ['¡Hola, chero! ¿Querés aprender a surfear?', 'Hoi, maat! Wil je leren surfen? («chero» = maat; «querés» is de vos-vorm. Uitzondering: in El Salvador praten vrienden vaak met «vos».)', [
        ['¡Sí! ¿A qué hora es la clase?', 'Ja! Hoe laat is de les?'],
        ['Sí, me gustaría. Nunca he surfeado.', 'Ja, dat zou ik leuk vinden. Ik heb nog nooit gesurft.'],
        ['Sí, quiero a surfear.', '✗ Na «querer» komt het werkwoord direct, zonder «a»: «Quiero surfear».']]],
      ['La mejor hora es a las siete de la mañana, cuando las olas están suaves.', 'Het beste moment is zeven uur ’s ochtends, als de golven rustig zijn.', [
        ['Perfecto. ¿Cuánto cuesta?', 'Perfect. Hoeveel kost het?'],
        ['¿Tan temprano? Bueno, está bien.', 'Zo vroeg? Goed, prima.'],
        ['Perfecto. ¿Cuánto cuestan?', '✗ Je vraagt naar één les: «¿Cuánto cuesta?» (enkelvoud).']]],
      ['Son veinticinco dólares, con la tabla incluida. ¡Bien chivo!', 'Dat is vijfentwintig dollar, met de plank erbij. Echt tof! («chivo» = tof, Salvadoraans. In El Salvador betaal je met de dollar.)', [
        ['¿Y qué tengo que traer?', 'En wat moet ik meenemen?'],
        ['¡Qué bien! ¿Necesito traer algo?', 'Wat goed! Moet ik iets meenemen?'],
        ['¿Y qué tengo traer?', '✗ «Tener que» + werkwoord = moeten: «¿Qué tengo que traer?».']]],
      ['Solo bloqueador y agua. Y después te invito a unas pupusas.', 'Alleen zonnebrand en water. En daarna trakteer ik je op een paar pupusas. (la pupusa = gevulde maïspannenkoek.)', [
        ['¡Genial! Nos vemos mañana a las siete.', 'Geweldig! Tot morgen om zeven uur.'],
        ['¡Me encantan las pupusas! Hasta mañana.', 'Ik ben dol op pupusas! Tot morgen.'],
        ['¡Genial! Nos vemos mañana en las siete.', '✗ Een tijdstip gaat met «a»: «a las siete».']]]
    ], end: ['¡Va pues, chero! Mañana a las siete en la playa.', 'Oké dan, maat! Morgen om zeven uur op het strand.'] },

    [P('hn')]: { who: 'Doña Reina', turns: [
      ['¡Buenas, mi amor! ¿Va para las ruinas hoy?', 'Goedemiddag, schat! Ga je vandaag naar de ruïnes? («mi amor» is in Honduras een gewone, vriendelijke aanspreekvorm.)', [
        ['Sí. ¿Cómo llego a las ruinas?', 'Ja. Hoe kom ik bij de ruïnes?'],
        ['Sí, quiero ir. ¿Están lejos?', 'Ja, ik wil erheen. Is het ver?'],
        ['Sí. ¿Dónde es las ruinas?', '✗ Waar iets ís gaat met «estar»: «¿Dónde están las ruinas?».']]],
      ['Están a un kilómetro. Puede caminar, son quince minutos. ¡Cheque!', 'Ze liggen op een kilometer. Je kunt lopen, het is een kwartier. Prima! («¡Cheque!» = oké, prima, Hondurees.)', [
        ['¿Y cuánto cuesta la entrada?', 'En hoeveel kost de toegang?'],
        ['Perfecto, voy caminando. ¿Hay que pagar?', 'Perfect, ik ga lopen. Moet je betalen?'],
        ['¿Y cuánto vale la entrada para entrar?', '✗ «Entrada» betekent al toegangskaartje; «para entrar» is dubbel.']]],
      ['Para extranjeros son quince dólares, pero vale la pena. Hay guacamayas rojas.', 'Voor buitenlanders is het vijftien dollar, maar het is de moeite waard. Er zijn rode ara’s.', [
        ['¡Qué bonito! ¿Dónde puedo comer después?', 'Wat mooi! Waar kan ik daarna eten?'],
        ['Me encantan los pájaros. ¿Y dónde como algo rico?', 'Ik ben dol op vogels. En waar eet ik iets lekkers?'],
        ['¡Qué bonito! ¿Dónde puedo a comer?', '✗ Na «poder» komt het werkwoord direct: «¿Dónde puedo comer?».']]],
      ['Aquí en la esquina hacen las mejores baleadas. ¡Bien tuani!', 'Hier op de hoek maken ze de beste baleadas. Echt tof! (la baleada = gevulde tortilla met bonen; «tuani» = tof.)', [
        ['¡Gracias, doña Reina! Voy a probarlas.', 'Dank u, doña Reina! Ik ga ze proberen.'],
        ['¡Qué rico! Muchas gracias por todo.', 'Wat lekker! Hartelijk dank voor alles.'],
        ['¡Gracias, doña Reina! Voy a probarlos.', '✗ «Las baleadas» is vrouwelijk: «probarlas».']]]
    ], end: ['¡Que le vaya bonito, mi amor! Aquí lo espero para la cena.', 'Het ga je goed, schat! Ik verwacht je hier voor het avondeten.'] },

    [P('ni')]: { who: 'Marlon', turns: [
      ['¡Idiay, chavalo! ¿Vas para Ometepe?', 'Hé, jongen! Ga je naar Ometepe? («¿Idiay?» = hé / en?; «chavalo» = jongen, Nicaraguaans.)', [
        ['Sí. ¿A qué hora sale la lancha?', 'Ja. Hoe laat vertrekt de boot?'],
        ['¡Sí! ¿Cuánto cuesta el viaje?', 'Ja! Hoeveel kost de overtocht?'],
        ['Sí. ¿A qué hora se sale la lancha?', '✗ «Salir» (vertrekken) heeft hier geen «se» nodig: «¿A qué hora sale la lancha?».']]],
      ['Sale a las diez. Son cuarenta córdobas, y el viaje dura una hora.', 'Hij vertrekt om tien uur. Het is veertig córdoba, en de overtocht duurt een uur.', [
        ['Perfecto. ¿Qué volcanes hay en la isla?', 'Perfect. Welke vulkanen zijn er op het eiland?'],
        ['Bien. ¿Se puede subir a los volcanes?', 'Goed. Kun je de vulkanen beklimmen?'],
        ['Perfecto. ¿Cuáles volcanes están en la isla?', '✗ Bij «er zijn» gebruik je «hay»: «¿Qué volcanes hay en la isla?».']]],
      ['Son dos: Concepción, que todavía está activo, y Maderas, con un lago arriba. ¡Bien tuani!', 'Het zijn er twee: Concepción, die nog actief is, en Maderas, met een meertje bovenop. Heel tof! («tuani» = tof.)', [
        ['¡Qué increíble! ¿Me recomiendas uno?', 'Wat ongelooflijk! Raad je me er een aan?'],
        ['¿Es peligroso subir al Concepción?', 'Is het gevaarlijk om de Concepción te beklimmen?'],
        ['¡Qué increíble! ¿Me recomiendas un?', '✗ Zonder zelfstandig naamwoord erachter wordt «un» → «uno»: «¿Me recomiendas uno?».']]],
      ['Maderas es más fácil. Si querés, te consigo un guía. ¿Dale pues?', 'Maderas is makkelijker. Als je wilt, regel ik een gids voor je. Doen we? (Uitzondering: «querés» is de vos-vorm; in Nicaragua spreken ook veel mensen met «vos». «¡Dale pues!» = oké, doen we.)', [
        ['¡Dale! Muchas gracias, Marlon.', 'Doen we! Hartelijk dank, Marlon.'],
        ['Sí, por favor. ¿Cuánto cobra el guía?', 'Ja, graag. Hoeveel vraagt de gids?'],
        ['¡Dale! Gracias por todos.', '✗ «Gracias por todo» = bedankt voor alles. «Todos» betekent «iedereen».']]]
    ], end: ['¡Va pues! Nos vemos en el muelle a las diez.', 'Oké dan! Tot om tien uur op de steiger.'] },

    [P('cr')]: { who: 'Greivin', turns: [
      ['¡Pura vida, mae! ¿Listo para el bosque nuboso?', 'Top, gast! Klaar voor het nevelwoud? («¡Pura vida!» = top / hallo; «mae» = gast, Costa Ricaans.)', [
        ['¡Pura vida! Sí. ¿Qué animales vamos a ver?', 'Top! Ja. Welke dieren gaan we zien?'],
        ['¡Sí, listo! ¿Cuánto dura la caminata?', 'Ja, klaar! Hoe lang duurt de wandeling?'],
        ['¡Sí, estoy listo para ver los animales que hay!', '✗ Niet echt fout, maar wel omslachtig. Vraag liever kort: «¿Qué animales vamos a ver?».', ]]],
      ['Con suerte vemos un quetzal, monos y muchos colibríes. La caminata dura tres horas.', 'Met geluk zien we een quetzal, apen en veel kolibries. De wandeling duurt drie uur.', [
        ['¡Qué emoción! ¿Qué tengo que llevar?', 'Wat spannend! Wat moet ik meenemen?'],
        ['¿Tres horas? ¿Es difícil?', 'Drie uur? Is het zwaar?'],
        ['¡Qué emocionado!', '✗ Over een situatie zeg je «¡Qué emoción!» (wat spannend). «Emocionado» gaat over een persoon: «Estoy emocionado».']]],
      ['Una jacket para la lluvia y buenos zapatos. Aquí siempre llueve un poquito.', 'Een regenjas en goede schoenen. Hier regent het altijd een beetje.', [
        ['Perfecto, tengo una chaqueta. ¡Vamos!', 'Perfect, ik heb een jas. Kom op!'],
        ['Entendido. ¿Y hay algún lugar para tomar café después?', 'Begrepen. En is er daarna een plek om koffie te drinken?'],
        ['Perfecto, tengo un chaqueta.', '✗ «Chaqueta» is vrouwelijk: «una chaqueta».']]],
      ['¡Claro! Después nos tomamos un cafecito. ¡Qué chiva que viniste!', 'Natuurlijk! Daarna drinken we een kopje koffie. Wat tof dat je gekomen bent! («¡Qué chiva!» = wat tof.)', [
        ['¡Gracias, mae! ¡Pura vida!', 'Bedankt, gast! Top!'],
        ['¡Me encanta la idea! Vamos.', 'Goed idee! Kom, we gaan.'],
        ['¡Gracias, señor mae!', '✗ «Mae» is los en gezellig; «señor» erbij past niet. Zeg gewoon «¡Gracias, mae!» of «¡Gracias, Greivin!».']]]
    ], end: ['¡Pura vida! Vamos despacito, que el quetzal es tímido.', 'Top! We lopen rustig, want de quetzal is verlegen.'] },

    [P('pa')]: { who: 'Rubén', turns: [
      ['¿Qué xopá? ¿Pa’ dónde vamos?', 'Hoe is het? Waar gaan we heen? («¿Qué xopá?» spreek je uit als «ke sjopá» = hoe is het, Panamees.)', [
        ['Hola. A las esclusas de Miraflores, por favor.', 'Hallo. Naar de sluizen van Miraflores, alstublieft.'],
        ['Buenas. Quiero ir al canal. ¿Cuánto cuesta?', 'Goedemiddag. Ik wil naar het kanaal. Hoeveel kost het?'],
        ['Hola. A el canal, por favor.', '✗ «A» + «el» wordt altijd samen «al»: «Al canal, por favor».']]],
      ['Son quince dólares. ¿Le parece?', 'Dat is vijftien dollar. Is dat goed?', [
        ['Está bien. ¡Vamos!', 'Prima. We gaan!'],
        ['¿Me lo deja en doce?', 'Mag het voor twaalf?'],
        ['Está bueno. ¡Vamos!', '✗ «Akkoord, prima» is «Está bien». «Está bueno» gaat over eten dat lekker is.']]],
      ['¡Ofi! ¿Sabía que por el canal pasan unos treinta y cinco barcos al día?', 'Tuurlijk! Wist je dat er zo’n vijfendertig schepen per dag door het kanaal gaan? («¡Ofi!» = oké, tuurlijk, van het Engelse «official».)', [
        ['¡No lo sabía! ¿Cuánto tiempo tarda un barco?', 'Dat wist ik niet! Hoe lang doet een schip erover?'],
        ['¡Qué increíble! ¿Son muy grandes?', 'Wat ongelooflijk! Zijn ze erg groot?'],
        ['¡No lo conocía!', '✗ Een feit weet je: «saber» («No lo sabía»). «Conocer» is voor mensen en plaatsen.']]],
      ['Unas ocho o diez horas. Después, ¿quiere comer algo rico?', 'Zo’n acht à tien uur. Wil je daarna iets lekkers eten?', [
        ['Sí. ¿Dónde puedo comer pescado fresco?', 'Ja. Waar kan ik verse vis eten?'],
        ['¡Claro! ¿Qué me recomienda?', 'Zeker! Wat raadt u me aan?'],
        ['Sí. ¿Dónde puedo comer un pez fresco?', '✗ Vis als eten is «pescado». «Pez» is een levende vis in het water.']]]
    ], end: ['¡Juega vivo! En el Mercado de Mariscos el ceviche está buenísimo.', 'Slimme keus! Op de vismarkt is de ceviche heerlijk. («¡Juega vivo!» = wees slim.)'] },

    [P('cu')]: { who: 'Mayelín', turns: [
      ['¡Asere, bienvenido! ¿Qué bolá? Siéntate donde quieras.', 'Hé, welkom! Hoe is het? Ga zitten waar je wilt. («asere» = maat; «¿Qué bolá?» = hoe is het, Cubaans.)', [
        ['¡Gracias! Todo bien. ¿Qué me recomiendas?', 'Dank je! Alles goed. Wat raad je me aan?'],
        ['¡Hola! ¿Tienes la carta, por favor?', 'Hallo! Heb je de menukaart, alsjeblieft?'],
        ['¡Gracias! ¿Qué bolá es esto?', '✗ «¿Qué bolá?» is een groet (hoe is het), geen vraag naar een ding. Antwoord gewoon «Todo bien» of «Bien, ¿y tú?».']]],
      ['Hoy tenemos ropa vieja con arroz congrí y tostones. ¡Está buenísimo!', 'Vandaag hebben we «ropa vieja» met congrí-rijst en tostones. Heerlijk! (ropa vieja = draadjesvlees; congrí = rijst met zwarte bonen; tostones = gebakken bakbanaan.)', [
        ['¿Qué es la ropa vieja?', 'Wat is ropa vieja?'],
        ['Suena rico. Quiero eso, por favor.', 'Klinkt lekker. Dat wil ik graag.'],
        ['¿Qué es el ropa vieja?', '✗ «Ropa» is vrouwelijk: «la ropa vieja».']]],
      ['Es carne de res deshilachada con tomate. ¿Y para tomar? ¿Un mojito, un jugo?', 'Het is draadjesrundvlees met tomaat. En om te drinken? Een mojito, een sapje?', [
        ['Un jugo de mango, por favor.', 'Een mangosap, alstublieft.'],
        ['Un mojito, por favor. ¿Y esta música?', 'Een mojito graag. En deze muziek?'],
        ['Un jugo de mango, para favor.', '✗ «Alstublieft» is «por favor», niet «para favor».']]],
      ['Es son cubano, la música de mi abuelo. Por la noche hay música en vivo. ¡Qué bárbaro!', 'Dat is Cubaanse son, de muziek van mijn opa. ’s Avonds is er livemuziek. Geweldig! («¡Qué bárbaro!» = geweldig.)', [
        ['¡Me encanta! Vuelvo esta noche.', 'Ik vind het prachtig! Ik kom vanavond terug.'],
        ['¿A qué hora empieza la música?', 'Hoe laat begint de muziek?'],
        ['¡Me encanto!', '✗ Iets wat jij mooi vindt: «Me encanta» (de muziek bevalt mij). «Me encanto» zou betekenen dat je jezelf geweldig vindt.']]]
    ], end: ['¡Dale, asere! Esta noche te guardo una mesa.', 'Prima, maat! Vanavond houd ik een tafeltje voor je vrij.'] },

    [P('do')]: { who: 'Wilkin', turns: [
      ['¿Qué lo que, mi hermano? ¿Tú quieres aprender merengue?', 'Hoe is het, broer? Wil je merengue leren? («¿Qué lo que?» = hoe is het, Dominicaans.)', [
        ['¡Sí! ¿Cuándo tienes clase?', 'Ja! Wanneer heb je les?'],
        ['Sí, pero no sé bailar nada.', 'Ja, maar ik kan helemaal niet dansen.'],
        ['¡Sí! Quiero aprender de bailar.', '✗ Na «aprender» komt «a» + werkwoord: «Quiero aprender a bailar».']]],
      ['Tranquilo, el merengue es fácil: un, dos, un, dos. Hay clase mañana a las cinco.', 'Rustig maar, merengue is makkelijk: één, twee, één, twee. Morgen om vijf uur is er les.', [
        ['Perfecto. ¿Cuánto cuesta la clase?', 'Perfect. Hoeveel kost de les?'],
        ['¡Bien! ¿Y también enseñas bachata?', 'Goed! En geef je ook les in bachata?'],
        ['Perfecto. ¿Cuánto cuesta el clase?', '✗ «Clase» is vrouwelijk: «la clase».']]],
      ['Son quinientos pesos. Y después vamos al colmado, que siempre hay música. ¡Qué chévere!', 'Dat is vijfhonderd peso. En daarna gaan we naar de buurtwinkel, daar is altijd muziek. Wat tof! («el colmado» = de buurtwinkel, waar mensen ook samen muziek luisteren; «chévere» = tof.)', [
        ['¡Me parece genial! ¿Dónde está el colmado?', 'Klinkt geweldig! Waar is de colmado?'],
        ['¿En el colmado? ¡Qué divertido!', 'In de buurtwinkel? Wat leuk!'],
        ['¡Me parezco genial!', '✗ «Me parece genial» = dat lijkt me geweldig. «Me parezco» = ik lijk op iemand.']]],
      ['Aquí mismo, en la esquina. ¿Nos vemos mañana entonces?', 'Hier vlakbij, op de hoek. Zien we elkaar morgen dan?', [
        ['¡Claro! Hasta mañana a las cinco.', 'Zeker! Tot morgen om vijf uur.'],
        ['Sí, ahí estaré. ¡Gracias, Wilkin!', 'Ja, ik zal er zijn. Bedankt, Wilkin!'],
        ['¡Claro! Hasta mañana a los cinco.', '✗ Bij uren hoort «las» (las horas): «a las cinco».']]]
    ], end: ['¡Eso! Mañana bailamos, tíguere.', 'Zo! Morgen gaan we dansen, slimmerd. («tíguere» = slimme gast, met een knipoog.)'] },

    [P('pr')]: { who: 'Marisela', turns: [
      ['¡Wepa! Bienvenido a Viejo San Juan. ¿Es tu primera vez en la isla?', 'Joepie! Welkom in Oud San Juan. Is het je eerste keer op het eiland? («¡Wepa!» = joepie, Puerto Ricaans.)', [
        ['Sí, es mi primera vez. ¿Qué tengo que ver?', 'Ja, het is mijn eerste keer. Wat moet ik zien?'],
        ['¡Sí! Las calles son muy bonitas.', 'Ja! De straten zijn heel mooi.'],
        ['Sí, es mi primero vez.', '✗ «Vez» is vrouwelijk: «mi primera vez».']]],
      ['Tienes que ver El Morro, el fuerte viejo frente al mar. Puedes ir a pie o en la guagua gratis.', 'Je moet El Morro zien, het oude fort aan zee. Je kunt lopend of met de gratis bus. («la guagua» = de bus, ook in Cuba en de Dominicaanse Republiek.)', [
        ['¿Cómo llego a pie?', 'Hoe kom ik er te voet?'],
        ['Prefiero caminar. ¿Está lejos?', 'Ik loop liever. Is het ver?'],
        ['¿Cómo llego en pie?', '✗ «Te voet» is «a pie», niet «en pie» (dat betekent «staand»).']]],
      ['Sigue derecho por esta calle y luego a la izquierda. Son diez minutos.', 'Ga rechtdoor door deze straat en dan naar links. Het is tien minuten.', [
        ['Gracias. ¿Y qué tengo que probar aquí?', 'Dank je. En wat moet ik hier proeven?'],
        ['Perfecto. ¿Hay algo típico para comer?', 'Perfect. Is er iets typisch om te eten?'],
        ['Gracias. ¿Y qué tengo que tratar aquí?', '✗ «Proberen/proeven» van eten is «probar». «Tratar» is «behandelen» of «proberen te».']]],
      ['¡El mofongo, nene! Plátano majado con ajo. Y esta noche janguea con el corillo en La Placita.', 'Mofongo, jongen! Gestampte bakbanaan met knoflook. En ga vanavond uit met de groep op La Placita. («janguear» = uitgaan, van het Engelse «to hang out»; «el corillo» = de vriendengroep.)', [
        ['¡Brutal! Voy a probar el mofongo.', 'Geweldig! Ik ga mofongo proberen. («brutal» = geweldig in Puerto Rico.)'],
        ['¡Qué bien! ¿A qué hora empieza la fiesta?', 'Wat goed! Hoe laat begint het feest?'],
        ['¡Gracias! Voy a probar la mofongo.', '✗ «Mofongo» is mannelijk: «el mofongo».']]]
    ], end: ['¡Disfruta, boricua honorario! Nos vemos en La Placita.', 'Geniet ervan, ere-Puerto Ricaan! Tot op La Placita.'] },

    [P('ve')]: { who: 'Señora Yajaira', turns: [
      ['¡Epa, chamo! ¿Qué más? ¿Qué arepa te provoca?', 'Hé, jongen! Hoe gaat het? Waar heb je zin in? («¡Epa!» = hé; «chamo» = jongen; «¿Qué más?» = hoe gaat het; «te provoca» = heb je zin in, Venezolaans.)', [
        ['¡Hola! Bien, gracias. ¿Qué rellenos tiene?', 'Hallo! Goed, dank u. Welke vullingen heeft u?'],
        ['¡Epa! Todo bien. ¿Qué me recomienda?', 'Hé! Alles goed. Wat raadt u me aan?'],
        ['¡Hola! Bien. ¿Qué rellenos hay tiene?', '✗ Twee werkwoorden door elkaar: zeg «¿Qué rellenos hay?» of «¿Qué rellenos tiene?».']]],
      ['La reina pepiada es la más famosa: pollo, aguacate y mayonesa. ¡Burda de buena!', 'De «reina pepiada» is de bekendste: kip, avocado en mayonaise. Superlekker! («burda de» = heel erg, Venezolaans.)', [
        ['Una reina pepiada, por favor.', 'Een reina pepiada, alstublieft.'],
        ['Suena rica. ¿También tiene con queso?', 'Klinkt lekker. Heeft u ze ook met kaas?'],
        ['Una reina pepiada para mí, gracias por favor.', '✗ «Gracias» en «por favor» tegelijk klinkt raar. Kies er één: «Una reina pepiada, por favor».']]],
      ['¡Chévere! ¿Y para tomar? Tengo papelón con limón, bien frío.', 'Top! En om te drinken? Ik heb papelón met citroen, lekker koud. (papelón = drank van rietsuiker.)', [
        ['Sí, uno, por favor. ¿Hace cuánto tiene la arepera?', 'Ja, één graag. Hoe lang heeft u de arepera al?'],
        ['¿Qué es el papelón?', 'Wat is papelón?'],
        ['Sí, una, por favor.', '✗ «Papelón» is mannelijk: «uno».']]],
      ['Treinta años, mi amor. Aquí comen los panas de todo el barrio.', 'Dertig jaar, schat. Hier eten de vrienden uit de hele buurt. («el pana» = de maat.)', [
        ['¡Qué bonito! Está riquísima, gracias.', 'Wat mooi! Hij is heerlijk, dank u.'],
        ['¡Treinta años! Con razón está tan rica.', 'Dertig jaar! Geen wonder dat hij zo lekker is.'],
        ['¡Qué bonito! Es riquísima, gracias.', '✗ Hoe eten nu smaakt: «está riquísima» (estar).']]]
    ], end: ['¡Gracias a ti, chamo! Vuelve cuando quieras.', 'Jij bedankt, jongen! Kom terug wanneer je wilt.'] },

    [P('co')]: { who: 'Don Octavio', turns: [
      ['¡Quiubo, sumercé! Bienvenido a la finca. ¿Le provoca un tinto?', 'Hoe is het, beste vriend! Welkom op de finca. Zin in een zwarte koffie? («¿Quiubo?» = hoe is het; «sumercé» = beleefd «u» uit de Andes; «un tinto» = een zwarte koffie.)', [
        ['¡Sí, con mucho gusto! Gracias.', 'Ja, heel graag! Dank u.'],
        ['¡Hola, don Octavio! Sí, por favor.', 'Hallo, don Octavio! Ja, graag.'],
        ['Sí, pero un tinto blanco, por favor.', '✗ «Tinto» is in Colombia juist zwarte koffie. Koffie met melk is «un café con leche» of «un perico».']]],
      ['Esta finca es de mi familia desde hace cien años. Todo se cosecha a mano.', 'Deze finca is al honderd jaar van mijn familie. Alles wordt met de hand geoogst.', [
        ['¡Qué impresionante! ¿Cuántas personas trabajan aquí?', 'Wat indrukwekkend! Hoeveel mensen werken hier?'],
        ['¿Cien años? ¡Qué bacano!', 'Honderd jaar? Wat tof! («bacano» = tof, Colombiaans.)'],
        ['¡Qué impresionante! ¿Cuántos personas trabajan aquí?', '✗ «Persona» is altijd vrouwelijk, ook voor mannen: «cuántas personas».']]],
      ['En cosecha somos veinte. Pruebe este café: es suave, con notas de chocolate.', 'In de oogsttijd zijn we met twintig. Proef deze koffie: hij is zacht, met tonen van chocola.', [
        ['¡Está delicioso! ¿Puedo comprar un paquete?', 'Hij is heerlijk! Kan ik een pak kopen?'],
        ['¡Uy, qué rico! ¿Cuánto vale una libra?', 'O, wat lekker! Hoeveel kost een pond?'],
        ['¡Es delicioso! ¿Puedo comprar uno paquete?', '✗ Voor een zelfstandig naamwoord wordt «uno» → «un»: «un paquete».']]],
      ['Claro. La libra le sale en treinta mil pesos. ¿Se la empaco?', 'Natuurlijk. Een pond kost u dertigduizend peso. Zal ik het voor u inpakken? («le sale en» = kost u.)', [
        ['Sí, por favor. Aquí tiene la plata.', 'Ja, graag. Hier is het geld. («la plata» = het geld.)'],
        ['Sí, dos libras, por favor.', 'Ja, twee pond graag.'],
        ['Sí, por favor. Aquí tiene el plata.', '✗ «Plata» is vrouwelijk: «la plata».']]]
    ], end: ['¡Con mucho gusto, sumercé! Que disfrute el Eje Cafetero.', 'Graag gedaan, beste vriend! Geniet van de koffiestreek.'] },

    [P('ec')]: { who: 'Señora Tamia', turns: [
      ['¡Buenas, mi vecino! Venga, venga, mire estos ponchos. ¿Qué le doy?', 'Goedemiddag, buurman! Kom, kom, kijk naar deze poncho’s. Wat mag het zijn? («mi vecino» = vriendelijke aanspreekvorm op de markt.)', [
        ['Busco una bufanda. ¿De qué está hecha?', 'Ik zoek een sjaal. Waar is hij van gemaakt?'],
        ['¡Qué bonitos! ¿Cuánto cuesta este poncho?', 'Wat mooi! Hoeveel kost deze poncho?'],
        ['Busco un bufanda.', '✗ «Bufanda» is vrouwelijk: «una bufanda».']]],
      ['Es de lana de alpaca, tejida aquí en Otavalo. Muy calientita.', 'Hij is van alpacawol, hier in Otavalo geweven. Heel lekker warm.', [
        ['Es muy suave. ¿Cuánto vale?', 'Hij is heel zacht. Hoeveel kost hij?'],
        ['¡Qué linda! ¿La tejió usted?', 'Wat mooi! Heeft u hem zelf geweven?'],
        ['Está muy suave. ¿Cuánto vale?', '✗ Een vaste eigenschap van de stof: «Es muy suave» (ser).']]],
      ['Para usted, veinte dólares. Es trabajo a mano.', 'Voor jou twintig dollar. Het is handwerk. (In Ecuador betaal je met de dollar.)', [
        ['¿Me la deja en quince?', 'Mag ik hem voor vijftien?'],
        ['¿Y si llevo dos, me hace un descuento?', 'En als ik er twee neem, krijg ik dan korting?'],
        ['¿Me lo deja en quince?', '✗ «La bufanda» is vrouwelijk: «¿Me la deja en quince?».']]],
      ['Ya, déjeme pensar… Diecisiete, y le regalo esta pulserita. ¡Achachay, qué frío hace hoy!', 'Goed, even denken… Zeventien, en je krijgt dit armbandje erbij. Brr, wat is het koud vandaag! («¡Achachay!» = brr, koud!, uit het Kichwa.)', [
        ['¡Trato hecho! Justo a tiempo, con este frío.', 'Afgesproken! Precies op tijd, met deze kou.'],
        ['Muy bien, gracias. Aquí tiene.', 'Heel goed, dank u. Alstublieft.'],
        ['¡Trato hecho! Hace mucho frío hoy, ¿no es?', '✗ Bijna: een bevestigingsvraag is «¿no?» of «¿verdad?», niet «¿no es?».']]]
    ], end: ['¡Gracias, mi vecino! Que le abrigue bonito.', 'Dank je, buurman! Moge hij je lekker warm houden.'] },

    [P('pe')]: { who: 'Renzo', turns: [
      ['¡Buenas tardes, causa! ¿Ya sabe qué va a pedir?', 'Goedemiddag, maat! Weet u al wat u wilt bestellen? («causa» = maat, Peruaans.)', [
        ['Quiero un ceviche, por favor.', 'Ik wil graag een ceviche.'],
        ['Todavía no. ¿Qué me recomienda?', 'Nog niet. Wat raadt u me aan?'],
        ['Quiero pedir por un ceviche.', '✗ «Pedir» heeft geen «por» nodig: «Quiero pedir un ceviche».']]],
      ['El ceviche clásico es de pescado con limón, cebolla y ají. ¿Lo quiere picante?', 'De klassieke ceviche is vis met limoen, ui en ají-peper. Wilt u hem pittig?', [
        ['¿Es muy picante?', 'Is hij erg pittig?'],
        ['Un poco picante, por favor.', 'Een beetje pittig, graag.'],
        ['Sí, pero no tan picoso como posible.', '✗ «Zo min mogelijk» is «lo menos posible». Zeg gewoon «Poco picante, por favor».']]],
      ['Un poquito nomás, no se preocupe. ¿Y para tomar? ¿Una chicha morada?', 'Maar een klein beetje, maakt u zich geen zorgen. En om te drinken? Een chicha morada? (chicha morada = zoete drank van paarse maïs.)', [
        ['Sí, una chicha morada, por favor.', 'Ja, een chicha morada, graag.'],
        ['¿Qué es la chicha morada?', 'Wat is chicha morada?'],
        ['Sí, un chicha morada, por favor.', '✗ «Chicha» is vrouwelijk: «una chicha morada».']]],
      ['¡Ya! Aquí está su ceviche. ¿Qué tal está?', 'Oké! Hier is uw ceviche. Hoe smaakt hij? («¡Ya!» = oké, Peruaans.)', [
        ['¡Bacán! Está buenísimo. La cuenta, por favor.', 'Top! Hij is heerlijk. De rekening, graag. («bacán» = tof.)'],
        ['¡Delicioso! ¿Me trae la cuenta, por favor?', 'Heerlijk! Wilt u me de rekening brengen?'],
        ['¡Está buenísimo! El cuento, por favor.', '✗ De rekening is «la cuenta». «El cuento» is een verhaaltje.']]]
    ], end: ['¡Con gusto, causa! Vuelva pronto a Miraflores.', 'Graag gedaan, maat! Kom gauw terug naar Miraflores.'] },

    [P('bo')]: { who: 'Doña Sabina', turns: [
      ['¡Buenas, joven! ¿Para el salar? ¿Cuántos días quiere ir?', 'Goedemiddag, jongeman! Naar de zoutvlakte? Hoeveel dagen wilt u gaan?', [
        ['Tres días, por favor. ¿Cuánto cuesta?', 'Drie dagen, alstublieft. Hoeveel kost het?'],
        ['No sé. ¿Qué me recomienda?', 'Ik weet het niet. Wat raadt u me aan?'],
        ['Por tres días, por favor.', '✗ Een duur zeg je zonder «por»: «Tres días, por favor».']]],
      ['El tour de tres días es el mejor: el salar, las lagunas de colores y los flamencos. Son ochocientos bolivianos.', 'De tocht van drie dagen is de beste: de zoutvlakte, de gekleurde meren en de flamingo’s. Het is achthonderd boliviano.', [
        ['¿Está incluida la comida?', 'Is het eten inbegrepen?'],
        ['¡Suena increíble! ¿Dónde dormimos?', 'Klinkt ongelooflijk! Waar slapen we?'],
        ['¿Es incluida la comida?', '✗ «Inbegrepen zijn» gaat met «estar»: «¿Está incluida la comida?».']]],
      ['Sí, todo incluido. Pero lleve ropa abrigada: en la noche hace mucho frío, hasta diez bajo cero.', 'Ja, alles inbegrepen. Maar neem warme kleren mee: ’s nachts is het erg koud, tot tien graden onder nul.', [
        ['¿Diez bajo cero? ¿Qué ropa necesito?', 'Tien onder nul? Welke kleren heb ik nodig?'],
        ['Entendido. Tengo una chaqueta gruesa.', 'Begrepen. Ik heb een dikke jas.'],
        ['¿Diez bajo cero? ¡Tengo mucho frío ya!', '✗ «Tengo frío» = ik heb het nú koud. Je bedoelt dat het koud gaat worden: «¡Va a hacer mucho frío!».']]],
      ['Un gorro, guantes y una buena chamarra. Y tome mate de coca para el soroche.', 'Een muts, handschoenen en een goede jas. En drink cocathee tegen de hoogteziekte. («la chamarra» = de jas; «el soroche» = de hoogteziekte.)', [
        ['¡Gracias por el consejo! Reservo el tour.', 'Bedankt voor de tip! Ik boek de tocht.'],
        ['Perfecto. ¿A qué hora salimos mañana?', 'Perfect. Hoe laat vertrekken we morgen?'],
        ['¡Gracias por el consejo! Reservo la tour.', '✗ «Tour» is mannelijk: «el tour».']]]
    ], end: ['¡Ya, joven! Mañana a las diez salimos. ¡Jallalla!', 'Goed, jongeman! Morgen om tien uur vertrekken we. Proost op de reis! («¡Jallalla!» = hoera / proost, uit het Aymara.)'] },

    [P('py')]: { who: 'Ña Deolinda', turns: [
      ['¡Mba’éichapa! ¿Qué buscás, mi hijo?', 'Hoe gaat het? Wat zoek je, jongen? (Uitzondering: «buscás» is de vos-vorm; in Paraguay gebruikt men «vos». «¿Mba’éichapa?» = hoe gaat het, in het Guaraní. «Ña» = korte vorm van «doña».)', [
        ['¡Hola! Busco hierbas para el tereré.', 'Hallo! Ik zoek kruiden voor de tereré.'],
        ['Bien, gracias. ¿Qué hierbas tiene?', 'Goed, dank u. Welke kruiden heeft u?'],
        ['¡Hola! Busco por hierbas para el tereré.', '✗ «Buscar» betekent al «zoeken naar»: geen «por». Zeg «Busco hierbas».']]],
      ['Para el calor, menta’i y cedrón. Los machaco aquí mismo, recién.', 'Tegen de hitte: munt en citroenverbena. Ik stamp ze hier ter plekke, vers. («menta’i» = muntje, met het Guaraní-verkleinwoord «-’i».)', [
        ['¡Qué bien! ¿Qué significa «menta’i»?', 'Wat goed! Wat betekent «menta’i»?'],
        ['Perfecto. Quiero un poco de cada una.', 'Perfect. Ik wil van elk een beetje.'],
        ['¡Qué bien! ¿Qué quiere decir de «menta’i»?', '✗ «Querer decir» (betekenen) gaat zonder «de»: «¿Qué quiere decir “menta’i”?».']]],
      ['Es «mentita» en guaraní. Aquí casi todos hablamos español y guaraní. ¡Nde, qué curioso sos!', 'Het is «muntje» in het Guaraní. Hier spreekt bijna iedereen Spaans én Guaraní. Zeg, wat ben jij nieuwsgierig! («¡Nde!» = zeg / hé; Uitzondering: «sos» = vos-vorm van «eres».)', [
        ['¡Me encanta! ¿Cuánto le debo?', 'Prachtig! Hoeveel ben ik u schuldig?'],
        ['¡Qué interesante! Quiero aprender un poco de guaraní.', 'Wat interessant! Ik wil een beetje Guaraní leren.'],
        ['¡Me encanta! ¿Cuánto le debo a usted de dinero?', '✗ Niet fout, maar dubbelop: «¿Cuánto le debo?» is genoeg.']]],
      ['Diez mil guaraníes. Y llevate una chipa, recién salida del horno.', 'Tienduizend guaraní. En neem een chipa mee, net uit de oven. (la chipa = kaasbroodje; «llevate» is de vos-vorm van «llévate».)', [
        ['¡Muchas gracias, ña Deolinda! Aquí tiene.', 'Hartelijk dank, ña Deolinda! Alstublieft.'],
        ['¡Qué amable! Gracias.', 'Wat aardig! Dank u.'],
        ['¡Muchas gracias! Aquí tiene diez mil guaraní.', '✗ Bijna: in het meervoud is het «guaraníes»: «diez mil guaraníes».']]]
    ], end: ['¡Jaha! Andá tranquilo, mi hijo, y tomá mucho tereré.', 'Kom, ga maar rustig, jongen, en drink veel tereré. («¡Jaha!» = kom, we gaan, Guaraní; «andá», «tomá» zijn vos-vormen.)'] },

    [P('cl')]: { who: 'Nacho', turns: [
      ['¡Hola, po! ¿Primera vez en Valpo? ¿Cachai las escaleras?', 'Hoi! Eerste keer in Valparaíso? Zie je die trappen? («po» = een Chileens stopwoordje; «¿cachai?» = snap je / zie je; «Valpo» = Valparaíso.)', [
        ['Sí, primera vez. ¡Hay muchos cerros!', 'Ja, eerste keer. Er zijn veel heuvels!'],
        ['¡Sí! ¿Cómo subo al cerro Alegre?', 'Ja! Hoe kom ik de Cerro Alegre op?'],
        ['Sí, primera vez. ¡Están muchos cerros!', '✗ «Er zijn» = «hay»: «¡Hay muchos cerros!».']]],
      ['Puedes tomar el ascensor, es muy antiguo y cuesta trescientos pesos. Arriba hay murales bacanes.', 'Je kunt de kabeltrein nemen, die is heel oud en kost driehonderd peso. Boven zijn toffe muurschilderingen. («bacán» = tof.)', [
        ['¡Qué bacán! Vamos en el ascensor.', 'Wat tof! We gaan met de kabeltrein.'],
        ['¿Quién pinta los murales?', 'Wie schildert de muurschilderingen?'],
        ['¡Qué bacán! Vamos por el ascensor.', '✗ Met een vervoermiddel gaat met «en»: «en el ascensor».']]],
      ['Artistas de todo Chile. Oye, ¿querís ir a un bar esta noche? Hay música en vivo.', 'Kunstenaars uit heel Chili. Zeg, wil je vanavond naar een bar? Er is livemuziek. (Uitzondering: «querís» is Chileense spreektaal voor «quieres»; zelf zeg je gewoon «quieres».)', [
        ['¡Sí, me encantaría! ¿A qué hora?', 'Ja, heel graag! Hoe laat?'],
        ['Sí, ¿pero no es muy tarde?', 'Ja, maar is het niet heel laat?'],
        ['¡Sí, me encantaría! ¿A qué hora querís?', '✗ «Querís» is Chileense straattaal tussen vrienden. Als leerling zeg je «¿A qué hora quieres?» of kort «¿A qué hora?».']]],
      ['A las diez, aquí en la plaza. ¡Al tiro nomás!', 'Om tien uur, hier op het plein. Prima, meteen! («al tiro» = meteen, Chileens.)', [
        ['¡Perfecto! Nos vemos a las diez.', 'Perfect! Tot om tien uur.'],
        ['¡Genial! Gracias por todo, Nacho.', 'Geweldig! Bedankt voor alles, Nacho.'],
        ['¡Perfecto! Nos vemos en diez.', '✗ «En diez» = over tien (minuten). Een tijdstip is «a las diez».']]]
    ], end: ['¡Ya po, nos vemos! Y no te pierdas en los cerros.', 'Oké, tot zo! En verdwaal niet in de heuvels.'] },

    [P('ar')]: { who: 'Flor', turns: [
      ['¡Hola, che! ¿Buscás algo en particular?', 'Hoi! Zoek je iets in het bijzonder? («che» = hé, joh. Uitzondering: «buscás» is de vos-vorm. In Argentinië zegt iedereen «vos» in plaats van «tú»; jij mag «tú» blijven gebruiken.)', [
        ['Sí, ¿me recomiendas un libro argentino?', 'Ja, raad je me een Argentijns boek aan?'],
        ['Hola. Busco algo de Borges.', 'Hallo. Ik zoek iets van Borges.'],
        ['Sí, ¿me recomiendas un libro argentina?', '✗ «Libro» is mannelijk, dus «un libro argentino».']]],
      ['¡Dale! Te recomiendo «Ficciones» de Borges. Es re lindo, pero un poco raro.', 'Oké! Ik raad je «Ficciones» van Borges aan. Het is heel mooi, maar een beetje vreemd. («dale» = oké; «re» = heel: «re lindo» = heel mooi.)', [
        ['Perfecto, me lo llevo.', 'Perfect, ik neem het.'],
        ['¿Es difícil para un estudiante de español?', 'Is het moeilijk voor iemand die Spaans leert?'],
        ['Perfecto, me la llevo.', '✗ «El libro» is mannelijk: «me lo llevo».']]],
      ['Un poquito, pero vale la pena. ¿Querés un café mientras? Tenemos medialunas.', 'Een beetje, maar het is de moeite waard. Wil je ondertussen een koffie? We hebben croissantjes. (la medialuna = croissantje; «querés» = vos-vorm van «quieres».)', [
        ['Sí, un cortado y una medialuna, por favor.', 'Ja, een cortado en een croissantje, graag. (cortado = espresso met een scheutje melk.)'],
        ['¡Sí, gracias! ¿Qué es una medialuna?', 'Ja, dank je! Wat is een medialuna?'],
        ['Sí, un cortado y un medialuna, por favor.', '✗ «Medialuna» is vrouwelijk: «una medialuna».']]],
      ['Acá en Corrientes las librerías están abiertas hasta la madrugada. ¿Qué te parece Buenos Aires?', 'Hier aan Corrientes zijn de boekwinkels open tot diep in de nacht. Wat vind je van Buenos Aires? («acá» = hier.)', [
        ['¡Me encanta! Es una ciudad muy viva.', 'Ik vind het geweldig! Het is een heel levendige stad.'],
        ['¡Qué copado! Me gusta mucho la ciudad.', 'Wat tof! Ik vind de stad heel leuk. («copado» = tof, Argentijns.)'],
        ['¡Me encanta! Es una ciudad muy vivo.', '✗ «Ciudad» is vrouwelijk: «muy viva».']]]
    ], end: ['¡Qué bueno! Disfrutá el libro y el café, che.', 'Wat leuk! Geniet van het boek en de koffie. («disfrutá» = vos-vorm van «disfruta».)'] },

    [P('uy')]: { who: 'Gonzalo', turns: [
      ['¡Buenas, bo! ¿Qué vas a comer? La parrilla está prendida.', 'Goedemiddag, joh! Wat ga je eten? De grill staat aan. («bo» = hé jij, joh, Uruguayaans. Uitzondering: in Uruguay hoor je «tú» én «vos» door elkaar, vaak «tú vas» naast «vos querés».)', [
        ['¡Hola! ¿Qué me recomiendas?', 'Hallo! Wat raad je me aan?'],
        ['Quiero carne. ¿Qué tienes hoy?', 'Ik wil vlees. Wat heb je vandaag?'],
        ['¡Hola! ¿Qué me recomiendas a mí comer?', '✗ Omslachtig: zeg gewoon «¿Qué me recomiendas?».']]],
      ['El asado de tira está bárbaro. O un chivito: carne, jamón, queso, huevo… ¡de todo!', 'De runderribbetjes zijn geweldig. Of een chivito: vlees, ham, kaas, ei… van alles! («bárbaro» = geweldig; el chivito = groot broodje met biefstuk, typisch Uruguayaans.)', [
        ['Un chivito, por favor. ¡Tengo mucha hambre!', 'Een chivito, graag. Ik heb veel honger!'],
        ['El asado, por favor. ¿Con qué viene?', 'Het asado, graag. Waar wordt het bij geserveerd?'],
        ['Un chivito, por favor. ¡Estoy mucha hambre!', '✗ Honger hebben gaat met «tener»: «Tengo mucha hambre».']]],
      ['¡Ta! Sale enseguida. ¿Y viste el partido de anoche? Ganó Peñarol.', 'Oké! Komt eraan. En heb je de wedstrijd van gisteravond gezien? Peñarol won. («¡Ta!» = oké, Uruguayaans; Peñarol is een grote voetbalclub uit Montevideo.)', [
        ['No lo vi. ¿Eres de Peñarol o de Nacional?', 'Ik heb hem niet gezien. Ben jij voor Peñarol of voor Nacional?'],
        ['Sí, ¡qué partido! ¿Siempre ves el fútbol aquí?', 'Ja, wat een wedstrijd! Kijk je hier altijd voetbal?'],
        ['No lo miré a él.', '✗ «A él» na «lo» is dubbel en gaat over een persoon. Over de wedstrijd zeg je gewoon «No lo vi».']]],
      ['¡De Peñarol, toda la vida! Acá todos tomamos mate y hablamos de fútbol. ¿Querés probar el mate?', 'Peñarol, mijn hele leven al! Hier drinken we allemaal mate en praten we over voetbal. Wil je de mate proberen?', [
        ['¡Sí, me gustaría probarlo!', 'Ja, dat zou ik graag proberen!'],
        ['Sí, gracias. ¿Es amargo?', 'Ja, dank je. Is het bitter?'],
        ['¡Sí, me gustaría probarla!', '✗ «El mate» is mannelijk: «probarlo».']]]
    ], end: ['¡Salado! Acá tenés el chivito y un mate. ¡Buen provecho, bo!', 'Cool! Hier heb je de chivito en een mate. Eet smakelijk, joh! («¡Salado!» = cool / heftig.)'] },

    [P('es')]: { who: 'Paco', turns: [
      ['¡Hola, chicos! ¿Qué os pongo?', 'Hoi jongens! Wat mag het zijn? («¿Qué os pongo?» = wat zal ik jullie geven? Uitzondering: «os» = jullie, de vosotros-vorm. In Spanje zeg je «vosotros» tegen een groep die je tutoyeert; in Latijns-Amerika is dat altijd «ustedes» / «les».)', [
        ['Hola. Unas cañas y unas patatas bravas, por favor.', 'Hallo. Een paar biertjes en patatas bravas, graag. (una caña = een klein glas tapbier; patatas bravas = gebakken aardappeltjes met pittige saus.)'],
        ['Buenas. ¿Qué tapas nos recomienda?', 'Goedemiddag. Welke tapas raadt u ons aan?'],
        ['Hola. Unas cañas y unos patatas bravas, por favor.', '✗ «Patatas» is vrouwelijk: «unas patatas bravas».']]],
      ['¡Vale! Las croquetas de jamón están de muerte, y la tortilla también. ¿Cuántos sois?', 'Oké! De hamkroketjes zijn verrukkelijk, en de tortilla ook. Met hoeveel zijn jullie? («¡Vale!» = oké; Uitzondering: «sois» is de vosotros-vorm van «son», alleen in Spanje.)', [
        ['Somos cuatro. Una ración de croquetas, por favor.', 'We zijn met z’n vieren. Een portie kroketjes, graag.'],
        ['Somos cuatro. Croquetas y tortilla, por favor.', 'We zijn met z’n vieren. Kroketjes en tortilla, graag.'],
        ['Sois cuatro. Una ración de croquetas.', '✗ Over jezelf en je groep zeg je «somos» (wij zijn). «Sois» betekent «jullie zijn».']]],
      ['Marchando. ¿Algo más para beber? ¿Un tinto de verano?', 'Komt eraan. Nog iets te drinken? Een tinto de verano? (tinto de verano = rode wijn met limonade. Let op: in Colombia is «un tinto» juist zwarte koffie!)', [
        ['Sí, dos tintos de verano, por favor.', 'Ja, twee tinto de verano, graag.'],
        ['No, gracias. Estamos bien así.', 'Nee, dank je. Zo is het goed.'],
        ['Sí, dos tinto de veranos, por favor.', '✗ Het meervoud zit op het eerste woord: «dos tintos de verano».']]],
      ['¡Aquí tenéis! ¿Os ha gustado todo?', 'Alsjeblieft! Hebben jullie van alles genoten? (Uitzondering: «tenéis» en «os» zijn vosotros-vormen. In Spanje gebruikt men voor iets van vandaag vaak de voltooide tijd: «os ha gustado».)', [
        ['¡Sí, todo muy rico! La cuenta, por favor.', 'Ja, alles heel lekker! De rekening, graag.'],
        ['¡Muy bueno, gracias! ¿Nos cobra, por favor?', 'Heel lekker, dank je! Mogen we afrekenen?'],
        ['¡Sí, todo muy rico! El cuento, por favor.', '✗ De rekening is «la cuenta». «El cuento» is een verhaaltje.']]]
    ], end: ['¡Venga, chicos, hasta luego! ¡Que tengáis buena noche!', 'Oké jongens, tot ziens! Een fijne avond! (Uitzondering: «tengáis» is vosotros, alleen in Spanje.)'] },

    [P('gq')]: { who: 'Mamá Consuelo', turns: [
      ['¡Buenos días, hijo! Mira qué piñas tan dulces. ¿Qué quieres?', 'Goedemorgen, jongen! Kijk wat een zoete ananassen. Wat wil je?', [
        ['Buenos días. Quiero una piña, por favor.', 'Goedemorgen. Ik wil graag een ananas.'],
        ['¡Qué bonitas! ¿Cuánto cuesta una piña?', 'Wat mooi! Hoeveel kost een ananas?'],
        ['Buenos días. Quiero un piña, por favor.', '✗ «Piña» is vrouwelijk: «una piña».']]],
      ['Mil francos la piña. Y estos mangos son de Bioko, recién cogidos.', 'Duizend frank voor een ananas. En deze mango’s komen van Bioko, net geplukt. (In Equatoriaal-Guinea betaal je met de CFA-frank. Uitzondering: «coger» = plukken, pakken; in Spanje en hier gewoon, maar in een groot deel van Latijns-Amerika een grof woord. Zeg zelf «agarrar» of «tomar».)', [
        ['También dos mangos, por favor.', 'Ook twee mango’s, graag.'],
        ['¡Qué rico! ¿Usted vive aquí en Malabo?', 'Wat lekker! Woont u hier in Malabo?'],
        ['También dos mangas, por favor.', '✗ Een mango (vrucht) is «el mango». «La manga» is een mouw.']]],
      ['Sí, toda la vida. Aquí hablamos español, pero en casa hablo bubi, la lengua de la isla.', 'Ja, mijn hele leven. Hier spreken we Spaans, maar thuis spreek ik Bubi, de taal van het eiland. (Equatoriaal-Guinea is het enige land in Afrika met Spaans als officiële taal.)', [
        ['¡Qué interesante! ¿Hablan otros idiomas también?', 'Wat interessant! Spreken jullie ook nog andere talen?'],
        ['No sabía que se habla español en África.', 'Ik wist niet dat er in Afrika Spaans wordt gesproken.'],
        ['¡Qué interesante! ¿Hablan otros idiomas también aquí, sí?', '✗ «¿…, sí?» klopt niet als bevestigingsvraag. Zeg «¿verdad?» of laat het weg.']]],
      ['¡Claro! Fang, bubi, francés, pidgin… ¡Vale, hijo! Son tres mil francos.', 'Zeker! Fang, Bubi, Frans, Pidgin… Oké, jongen! Dat is drieduizend frank. («¡Vale!» = oké, zoals in Spanje.)', [
        ['Aquí tiene. ¡Muchas gracias, mamá Consuelo!', 'Alstublieft. Hartelijk dank, mamá Consuelo!'],
        ['Gracias. ¡Qué bonita es la isla!', 'Dank u. Wat is het eiland mooi!'],
        ['Aquí tiene. ¡Muchas gracias, mamá Consuela!', '✗ Haar naam is «Consuelo»; die eindigt op -o, ook al is ze een vrouw. Uitzondering: sommige vrouwennamen eindigen op -o (Consuelo, Rosario, Amparo), omdat ze van een Mariabijnaam komen.']]]
    ], end: ['¡Gracias a ti, hijo! Que disfrutes Malabo.', 'Jij bedankt, jongen! Geniet van Malabo.'] },

    [P('us')]: { who: 'Jessica', turns: [
      ['Hey, ¿qué onda? Welcome! ¿Qué vas a querer para el lonche?', 'Hé, hoe is het? Welkom! Wat wil je als lunch? («el lonche» = de lunch, Spanglish van het Engelse «lunch»; neutraal: «el almuerzo». In de VS wisselen veel mensen tussen Engels en Spaans.)', [
        ['Hola. Tres tacos al pastor, por favor.', 'Hallo. Drie tacos al pastor, graag.'],
        ['¡Hola! ¿Qué me recomiendas?', 'Hallo! Wat raad je me aan?'],
        ['Hola. Tres tacos de la pastor, por favor.', '✗ Het gerecht heet «tacos al pastor» (op herderswijze).']]],
      ['¡Buena choice! ¿Con todo? Cebolla, cilantro y salsa verde.', 'Goede keuze! Met alles erop? Ui, koriander en groene saus. («choice» is gewoon Engels door het Spaans heen.)', [
        ['Sí, con todo, por favor.', 'Ja, met alles erop, graag.'],
        ['Sin cebolla, por favor. ¿La salsa pica?', 'Zonder ui, graag. Is de saus pittig?'],
        ['Sí, con todos, por favor.', '✗ «Con todo» = met alles. «Todos» = iedereen.']]],
      ['Pica poquito. Oye, ¿parqueaste la troca enfrente? Ahí te ponen ticket.', 'Een beetje pittig. Zeg, heb je je pick-up voor de deur geparkeerd? Daar krijg je een bon. («parquear» = parkeren, van «to park»; neutraal «estacionar». «la troca» = de pick-up, van «truck».)', [
        ['No, vine en autobús. ¿Por qué?', 'Nee, ik ben met de bus gekomen. Hoezo?'],
        ['No tengo carro. Vine caminando.', 'Ik heb geen auto. Ik ben komen lopen.'],
        ['No, vine con autobús.', '✗ Met een vervoermiddel gaat met «en»: «en autobús».']]],
      ['¡Ah, qué bueno! Aquí tienes tus tacos. Son diez dólares. ¿Pagas cash o con tarjeta?', 'Ah, mooi! Hier zijn je taco’s. Dat is tien dollar. Betaal je contant of met de kaart? («cash» = contant, Engels; neutraal «en efectivo».)', [
        ['En efectivo. Aquí tienes. ¡Gracias!', 'Contant. Alsjeblieft. Dank je!'],
        ['Con tarjeta, por favor.', 'Met de kaart, graag.'],
        ['En efectivo. Aquí tiene diez dólar.', '✗ Meervoud: «diez dólares».']]]
    ], end: ['¡Gracias! Enjoy, y vuelve pronto, ¿okay?', 'Dank je! Eet smakelijk, en kom gauw terug, oké?'] }
  });
})(window.SPT);
