/* 🎭 Momentos culturales — Neerlandés para hispanohablantes (nl-es), A1–B1.
   Por unidad un texto corto en neerlandés sobre la cultura de los Países Bajos (y Flandes, Surinam). Explicación en español latinoamericano.
   Ver S.addCultura en js/curriculum.js. Excepciones siempre como «⚠️ <b>Excepción:</b> … Motivo: …». */
(function (S) {
  'use strict';
  if (!S.isCourse || !S.isCourse('nl-es')) return;
  const C = S.addCultura;

  /* ───────── A1 ───────── */
  C('nl-a1-01', { t: 'Gefeliciteerd met je moeder!', place: 'Ámsterdam 🇳🇱', icon: '🎂',
    p: [['Mijn moeder is jarig. Ik geef een feestje.', 'Mi mamá cumple años. Hago una fiesta.'],
      ['Mijn vriend komt binnen. Hij geeft mijn moeder een hand en zegt: „Gefeliciteerd!”', 'Llega mi amigo. Le da la mano a mi mamá y le dice: «¡Felicidades!».'],
      ['Dan geeft hij mij een hand en zegt: „Gefeliciteerd met je moeder!”', 'Después me da la mano a mí y me dice: «¡Felicidades por tu mamá!».']],
    nl: `<p>En los Países Bajos no solo se felicita a quien cumple años, sino también a <b>toda la familia</b>: <i>gefeliciteerd met je moeder, met je zus, met je opa</i>. A los extranjeros les parece muy raro, pero es lo normal.</p>
<p>Un buen amigo te saluda con <b>tres besos</b> en la mejilla (derecha, izquierda, derecha); con desconocidos, se da la mano.</p>`,
    q: [{ t: 'mc', q: 'Wat zegt de vriend tegen mij?', o: ['Gefeliciteerd met je moeder!', 'Goedemorgen!', 'Tot morgen!'] }] });

  C('nl-a1-02', { t: 'Sinterklaas', place: 'Utrecht 🇳🇱', icon: '🎁',
    p: [['Op 5 december is het pakjesavond.', 'El 5 de diciembre es la «noche de los paquetes».'],
      ['De hele familie zit samen. Sinterklaas brengt cadeautjes voor de kinderen.', 'Toda la familia está junta. San Nicolás trae regalitos para los niños.'],
      ['Bij elk cadeautje is er een gedicht. Iedereen lacht!', 'Con cada regalito hay un poema. ¡Todos se ríen!']],
    nl: `<p>Sinterklaas llega en barco a mediados de noviembre, «desde España», con sus ayudantes, los <i>Pieten</i>. Los niños ponen el zapato junto a la chimenea y cantan canciones.</p>
<p>Entre adultos se hace un <b>sorteo</b> (<i>lootjes trekken</i>): cada uno compra un regalo para otra persona y escribe un poema divertido sobre ella. La Navidad es una fiesta más tranquila.</p>`,
    q: [{ t: 'mc', q: 'Wanneer is het pakjesavond?', o: ['Op 5 december', 'Op 25 december', 'Op 1 januari'] }] });

  C('nl-a1-03', { t: 'Hagelslag', place: 'Utrecht 🇳🇱', icon: '🍫',
    p: [['Nederlanders eten brood bij het ontbijt.', 'Los neerlandeses comen pan en el desayuno.'],
      ['Op het brood is er boter en hagelslag: kleine stukjes chocolade.', 'Sobre el pan hay mantequilla y «hagelslag»: pedacitos de chocolate.'],
      ['Kinderen eten het. Volwassenen ook!', 'Los niños lo comen. ¡Los adultos también!']],
    nl: `<p>Los neerlandeses comen cada año millones de kilos de <b>hagelslag</b> (granitos de chocolate). Lo inventó la empresa Venz en 1936; el nombre significa «granizo».</p>
<p>Una rebanada de pan con algo encima se llama <i>boterham</i>. En el desayuno y el almuerzo es normal comer pan con queso, jamón o algo dulce, y tomar un vaso de leche o <i>karnemelk</i> (suero de mantequilla).</p>`,
    q: [{ t: 'mc', q: 'Wat is hagelslag?', o: ['Kleine stukjes chocolade', 'Een soort kaas', 'Een drankje'] }] });

  C('nl-a1-04', { t: 'De lunch', place: 'Den Haag 🇳🇱', icon: '🥪',
    p: [['Om twaalf uur heb ik lunchpauze.', 'A las doce tengo la pausa del almuerzo.'],
      ['Ik eet twee boterhammen met kaas en ik drink een glas melk.', 'Me como dos sándwiches de queso y me tomo un vaso de leche.'],
      ['De pauze is kort: een half uur. Om zes uur eet ik warm.', 'La pausa es corta: media hora. A las seis como caliente.']],
    nl: `<p>En los Países Bajos el almuerzo es <b>frío y rápido</b>: pan, queso, quizá una sopa. Muchos llevan su comida de casa en una cajita (<i>broodtrommel</i>). La comida caliente es la cena, temprano: entre las 18:00 y las 19:00.</p>
<p>⚠️ <b>Excepción:</b> en un restaurante holandés puedes pedir un <i>uitsmijter</i>: pan con huevos fritos, jamón y queso, una comida caliente al mediodía. Motivo: era el plato de la madrugada en los bares, para «echar» (<i>uitsmijten</i>) a los últimos clientes con algo en el estómago.</p>`,
    q: [{ t: 'mc', q: 'Hoe lang is de lunchpauze?', o: ['Een half uur', 'Drie uur', 'Een hele dag'] }] });

  C('nl-a1-05', { t: 'Smalle huizen', place: 'Ámsterdam 🇳🇱', icon: '🏠',
    p: [['In Amsterdam zijn de huizen aan de gracht hoog en smal.', 'En Ámsterdam las casas junto a los canales son altas y angostas.'],
      ['Boven aan het huis is er een haak.', 'Arriba de la casa hay un gancho.'],
      ['De trap is heel smal. Met de haak gaat een bank door het raam naar binnen.', 'La escalera es muy angosta. Con el gancho, un sofá entra por la ventana.']],
    nl: `<p>Antes se pagaban <b>impuestos según el ancho</b> de la fachada, por eso las casas son tan angostas. Muchas casas están un poco inclinadas hacia adelante, a propósito: así los muebles no chocan con la pared al subirlos con la cuerda.</p>
<p>Ámsterdam tiene unos 165 canales y más de 1.500 puentes. Los canales del centro son Patrimonio de la Humanidad desde 2010.</p>`,
    q: [{ t: 'mc', q: 'Hoe gaat een bank naar binnen?', o: ['Met de haak door het raam', 'Via de trap', 'Door de deur'] }] });

  C('nl-a1-06', { t: 'Een Tikkie', place: 'Róterdam 🇳🇱', icon: '📱',
    p: [['Ik ga met vrienden naar een café. We drinken koffie en eten appeltaart.', 'Voy con amigos a un café. Tomamos café y comemos tarta de manzana.'],
      ['Mijn vriendin betaalt alles met haar pinpas.', 'Mi amiga paga todo con su tarjeta de débito.'],
      ['Thuis krijg ik een Tikkie op mijn telefoon. Ik betaal haar vijf euro.', 'En casa me llega un «Tikkie» al celular. Le pago cinco euros.']],
    nl: `<p><b>Tikkie</b> es una app para pedir dinero: quien pagó manda un enlace y los demás pagan su parte. En los Países Bajos es muy normal pagar <b>cada uno lo suyo</b> (<i>ieder betaalt voor zich</i>, o «pagar a la holandesa»), también entre amigos.</p>
<p>Casi todo se paga con tarjeta o celular (<i>pinnen</i>); en algunas tiendas ya no aceptan efectivo.</p>`,
    q: [{ t: 'mc', q: 'Wat krijg ik op mijn telefoon?', o: ['Een Tikkie', 'Een foto', 'Een liedje'] }] });

  C('nl-a1-07', { t: 'Uitwaaien', place: 'Scheveningen 🇳🇱', icon: '🌬️',
    p: [['Het is koud en het waait hard. Ik ga naar het strand.', 'Hace frío y sopla mucho viento. Voy a la playa.'],
      ['Ik loop een uur langs de zee. Mijn haar is wild!', 'Camino una hora a lo largo del mar. ¡Tengo el pelo alborotado!'],
      ['Dat heet uitwaaien. Daarna drink ik warme chocolademelk.', 'Eso se llama «uitwaaien». Después tomo chocolate caliente.']],
    nl: `<p><b>Uitwaaien</b> no tiene traducción: es salir a caminar con mucho viento para «despejar la cabeza». Los neerlandeses lo hacen sobre todo en otoño e invierno, en la playa o junto a un dique.</p>
<p>Del clima se habla mucho: llueve unos 130 días al año, pero casi siempre poquito. Un dicho: <i>Er is geen slecht weer, alleen slechte kleding</i> (no hay mal clima, solo mala ropa).</p>`,
    q: [{ t: 'mc', q: 'Wat is uitwaaien?', o: ['Lopen in de wind', 'Slapen in de zon', 'Zwemmen in de winter'] }] });

  C('nl-a1-08', { t: 'Alles is oranje!', place: 'Leiden 🇳🇱', icon: '🧡',
    p: [['Vanavond speelt Nederland. Ik kijk met vrienden.', 'Esta noche juega Holanda. Lo veo con amigos.'],
      ['We dragen een oranje shirt. Ook de straat is oranje!', 'Llevamos una camiseta naranja. ¡También la calle está de naranja!'],
      ['We roepen: „Hup Holland Hup!”', 'Gritamos: «¡Vamos, Holanda, vamos!».']],
    nl: `<p>Cuando juega la selección, casas, tiendas y bares se pintan de naranja. Los aficionados se llaman <i>Oranjefans</i> y el equipo, simplemente, <b>Oranje</b>.</p>
<p>⚠️ <b>Excepción:</b> la bandera neerlandesa es roja, blanca y azul, pero el color nacional es el <b>naranja</b>. Motivo: la familia real es la Casa de <i>Orange</i>-Nassau (Orange es una ciudad del sur de Francia); el naranja quedó como símbolo de la nación.</p>`,
    q: [{ t: 'mc', q: 'Welke kleur dragen ze?', o: ['Oranje', 'Rood', 'Groen'] }] });

  C('nl-a1-09', { t: 'Wonen op een boot', place: 'Ámsterdam 🇳🇱', icon: '🛥️',
    p: [['Mijn vriend woont niet in een huis. Hij woont op een boot!', 'Mi amigo no vive en una casa. ¡Vive en un barco!'],
      ['De woonboot heeft een keuken, een badkamer en een slaapkamer.', 'La casa flotante tiene cocina, baño y dormitorio.'],
      ['In de zomer zit hij op het dak. Hij ziet de gracht en de eenden.', 'En verano se sienta en el techo. Ve el canal y los patos.']],
    nl: `<p>Ámsterdam tiene unas <b>2.500 casas flotantes</b> (<i>woonboten</i>). Muchas eran antes barcos de carga; hoy tienen agua, electricidad y una dirección postal como cualquier casa. Hay hasta un museo en una casa flotante.</p>
<p>En un país con tanta agua y poco espacio, vivir sobre el agua es una solución práctica. En Ámsterdam ya no se dan permisos nuevos.</p>`,
    q: [{ t: 'mc', q: 'Waar woont mijn vriend?', o: ['Op een boot', 'In een flat', 'Bij zijn ouders'] }] });

  C('nl-a1-10', { t: 'Oud en Nieuw', place: 'Ámsterdam 🇳🇱', icon: '🎆',
    p: [['Op 31 december eten we oliebollen. Dat zijn ronde, warme bollen met suiker.', 'El 31 de diciembre comemos «oliebollen». Son bolas redondas y calientes con azúcar.'],
      ['Om twaalf uur gaan we naar buiten. Er is overal vuurwerk.', 'A las doce salimos a la calle. Hay fuegos artificiales por todas partes.'],
      ['We zeggen: „Gelukkig nieuwjaar!” en we geven drie zoenen.', 'Decimos: «¡Feliz año nuevo!» y nos damos tres besos.']],
    nl: `<p>Los <b>oliebollen</b> son buñuelos fritos, a veces con pasas, que se venden en puestos callejeros en diciembre. Cada año un diario elige el mejor puesto del país.</p>
<p>El 1 de enero, miles de personas se meten al mar helado en la playa de Scheveningen: el <i>Nieuwjaarsduik</i>, el «chapuzón de Año Nuevo», con gorro naranja.</p>`,
    q: [{ t: 'mc', q: 'Wat zijn oliebollen?', o: ['Ronde, warme bollen met suiker', 'Kleine stukjes kaas', 'Een soort vuurwerk'] }] });

  /* ───────── A2 ───────── */
  C('nl-a2-01', { t: 'Naar de Keukenhof', place: 'Lisse 🇳🇱', icon: '🌷',
    p: [['Vorig weekend ben ik naar de Keukenhof geweest.', 'El fin de semana pasado fui a Keukenhof.'],
      ['Ik heb miljoenen tulpen gezien: rood, geel, paars en zelfs bijna zwart!', 'Vi millones de tulipanes: rojos, amarillos, morados ¡y hasta casi negros!'],
      ['Daarna hebben we een fiets gehuurd en zijn we langs de bloembollenvelden gefietst.', 'Después rentamos una bicicleta y pedaleamos junto a los campos de flores.']],
    nl: `<p>Keukenhof es un parque de flores que abre solo unas <b>ocho semanas en primavera</b> (de marzo a mayo). Se plantan unos siete millones de bulbos cada año. Los campos de alrededor parecen un tapete de colores.</p>
<p>El tulipán llegó del Imperio otomano en el siglo XVI; en 1637 hubo una «fiebre de los tulipanes» y un bulbo costaba más que una casa. Gramática: <i>ik ben geweest, ik heb gezien, we hebben gehuurd, we zijn gefietst</i>.</p>`,
    q: [{ t: 'mc', q: 'Wat hebben ze na de Keukenhof gedaan?', o: ['Ze hebben gefietst', 'Ze hebben gezwommen', 'Ze zijn naar huis gegaan'] }] });

  C('nl-a2-02', { t: 'Met de caravan naar Frankrijk', place: 'Francia 🇫🇷', icon: '🚐',
    p: [['In de zomer gaan veel Nederlanders met de caravan op vakantie.', 'En verano, muchos neerlandeses se van de vacaciones con su caravana.'],
      ['Vorig jaar zijn wij naar een camping in Frankrijk gereden. We hebben onze eigen koffie en hagelslag meegenomen!', 'El año pasado manejamos hasta un camping en Francia. ¡Llevamos nuestro propio café y hagelslag!'],
      ['Op de camping waren nog tien Nederlandse families.', 'En el camping había otras diez familias neerlandesas.']],
    nl: `<p>Los neerlandeses están entre los <b>mayores fans de las caravanas</b> en Europa. En las autopistas francesas, en julio, se ven filas de carros con placa amarilla y una caravana detrás.</p>
<p>Hay un chiste famoso: los neerlandeses llevan su comida de casa para gastar poco en el extranjero. Se dice <i>zuinig</i> (ahorrativo), una cualidad que ellos mismos ven como algo positivo.</p>`,
    q: [{ t: 'mc', q: 'Wat hebben ze meegenomen?', o: ['Koffie en hagelslag', 'Een hond', 'Een fiets'] }] });

  C('nl-a2-03', { t: 'De stiltecoupé', place: 'Ámsterdam Centraal 🇳🇱', icon: '🤫',
    p: [['In de trein zit ik graag in de stiltecoupé.', 'En el tren me gusta sentarme en el vagón de silencio.'],
      ['Daar mag je niet bellen en niet hard praten. Iedereen leest of slaapt.', 'Ahí no se puede hablar por teléfono ni hablar fuerte. Todos leen o duermen.'],
      ['Een man begon te bellen. Een vrouw wees op het bordje met „Stilte”. Hij stopte meteen.', 'Un señor empezó a hablar por teléfono. Una mujer señaló el letrero de «Silencio». Él paró enseguida.']],
    nl: `<p>Los trenes neerlandeses tienen vagones de silencio desde los años noventa. Los neerlandeses respetan mucho las <b>reglas compartidas</b> y no les da pena decir algo si alguien no las cumple.</p>
<p>Para viajar usas la tarjeta <i>OV-chipkaart</i> o tu tarjeta bancaria: haces <i>check-in</i> al entrar y <i>check-out</i> al salir. ¡Si se te olvida el check-out, pagas más!</p>`,
    q: [{ t: 'mc', q: 'Wat mag je niet in de stiltecoupé?', o: ['Bellen', 'Lezen', 'Slapen'] }] });

  C('nl-a2-04', { t: 'Beschuit met muisjes', place: 'Leiden 🇳🇱', icon: '👶',
    p: [['Mijn buurvrouw heeft een baby gekregen. Ze is thuis bevallen.', 'Mi vecina tuvo un bebé. Dio a luz en casa.'],
      ['Een week lang komt de kraamverzorgster elke dag. Ze helpt met de baby en ze controleert de moeder.', 'Durante una semana viene todos los días la enfermera de maternidad. Ayuda con el bebé y revisa a la mamá.'],
      ['Toen ik op bezoek ging, kreeg ik beschuit met roze muisjes. Het is een meisje!', 'Cuando fui de visita, me dieron una galleta con «ratoncitos» rosados. ¡Es niña!']],
    nl: `<p>En los Países Bajos todavía un porcentaje notable de los partos es <b>en casa</b>, con la partera (<i>verloskundige</i>). Después llega la <i>kraamzorg</i>: una enfermera que ayuda en la casa la primera semana. Es un sistema muy especial en Europa.</p>
<p>Los <i>muisjes</i> son anís cubierto de azúcar: rosado para niña, azul para niño. Se comen sobre un <i>beschuit</i>, un pan tostado redondo.</p>`,
    q: [{ t: 'mc', q: 'Wat betekenen roze muisjes?', o: ['Het is een meisje', 'Het is een jongen', 'De baby is ziek'] }] });

  C('nl-a2-05', { t: 'Lager dan de zee', place: 'Róterdam 🇳🇱', icon: '🌊',
    p: [['Een groot deel van Nederland ligt lager dan de zee. Het laagste punt is bijna zeven meter onder zeeniveau, bij Rotterdam.', 'Una gran parte de los Países Bajos está más baja que el mar. El punto más bajo está casi siete metros bajo el nivel del mar, cerca de Róterdam.'],
      ['Daarom zijn de dijken heel belangrijk. Ze zijn sterker en hoger dan in bijna elk ander land.', 'Por eso los diques son muy importantes. Son más fuertes y más altos que en casi cualquier otro país.'],
      ['De Maeslantkering is een van de grootste beweegbare stormvloedkeringen ter wereld.', 'La Maeslantkering es una de las barreras móviles contra tormentas más grandes del mundo.']],
    nl: `<p>Hay un dicho: <i>God schiep de wereld, maar de Nederlanders schiepen Nederland</i> («Dios creó el mundo, pero los neerlandeses crearon los Países Bajos»). Mucha tierra se ganó al mar con molinos que sacaban el agua: los <b>pólderes</b>.</p>
<p>La Maeslantkering cierra el puerto de Róterdam con dos brazos tan largos como la Torre Eiffel cuando hay tormenta fuerte. Gramática: <i>lager dan, het laagste, sterker en hoger dan</i>.</p>`,
    q: [{ t: 'mc', q: 'Waarom zijn de dijken belangrijk?', o: ['Omdat het land lager ligt dan de zee', 'Omdat het veel sneeuwt', 'Voor de toeristen'] }] });

  C('nl-a2-06', { t: 'De papadag', place: 'Eindhoven 🇳🇱', icon: '👨‍👧',
    p: [['Mijn collega Joost werkt vier dagen per week. Op woensdag heeft hij zijn papadag.', 'Mi colega Joost trabaja cuatro días a la semana. Los miércoles tiene su «día de papá».'],
      ['Dan is hij thuis met zijn dochter. Ze gaan samen naar de speeltuin en naar zwemles.', 'Ese día está en casa con su hija. Van juntos al parque y a la clase de natación.'],
      ['In Nederland werken veel mensen parttime. Op woensdagmiddag zijn de scholen vaak vrij.', 'En los Países Bajos mucha gente trabaja medio tiempo. Los miércoles en la tarde las escuelas suelen estar libres.']],
    nl: `<p>Los Países Bajos son el país de Europa donde <b>más personas trabajan medio tiempo</b>: casi la mitad de los trabajadores. Muchos padres y madres trabajan cuatro días o menos para estar con sus hijos.</p>
<p>En el trabajo, la jerarquía es plana: se tutea al jefe, se le llama por su nombre y se puede no estar de acuerdo con él en una reunión.</p>`,
    q: [{ t: 'mc', q: 'Wat doet Joost op woensdag?', o: ['Hij is thuis met zijn dochter', 'Hij werkt op kantoor', 'Hij gaat naar de dokter'] }] });

  C('nl-a2-07', { t: 'Zwemdiploma A', place: 'Groninga 🇳🇱', icon: '🏊',
    p: [['Toen ik zes jaar was, ging ik elke zaterdag naar zwemles.', 'Cuando tenía seis años, iba todos los sábados a clase de natación.'],
      ['We moesten met kleren en schoenen aan zwemmen en onder water door een gat zwemmen.', 'Teníamos que nadar con ropa y zapatos, y pasar por un agujero debajo del agua.'],
      ['Na een jaar kreeg ik mijn zwemdiploma A. Ik was heel trots!', 'Después de un año recibí mi diploma de natación A. ¡Estaba muy orgulloso!']],
    nl: `<p>En un país lleno de canales, lagos y zanjas, casi <b>todos los niños</b> sacan el <i>zwemdiploma A</i> (y después B y C). Aprenden a nadar con ropa porque, si caes a un canal, estarás vestido.</p>
<p>Gramática del pasado: <i>toen ik zes was</i>, <i>ik ging, we moesten, ik kreeg, ik was</i> (imperfecto, para recuerdos de la infancia).</p>`,
    q: [{ t: 'mc', q: 'Waarom zwemmen kinderen met kleren aan?', o: ['Omdat je met kleren in het water kunt vallen', 'Omdat het koud is', 'Voor de mode'] }] });

  C('nl-a2-08', { t: 'De vrijmarkt', place: 'Utrecht 🇳🇱', icon: '👑',
    p: [['Volgend jaar ga ik op Koningsdag op de vrijmarkt staan.', 'El próximo año voy a poner un puesto en el mercado libre del Día del Rey.'],
      ['Ik ga mijn oude boeken en kleren verkopen. Iedereen mag die dag op straat verkopen, zonder vergunning.', 'Voy a vender mis libros y mi ropa vieja. Ese día todos pueden vender en la calle, sin permiso.'],
      ['Ik zal vroeg opstaan, want de beste plekken zijn om zes uur ’s ochtends al weg!', 'Me voy a levantar temprano, ¡porque a las seis de la mañana ya no quedan los mejores lugares!']],
    nl: `<p><b>Koningsdag</b> es el 27 de abril, el cumpleaños del rey Guillermo Alejandro. Todo el país se viste de naranja; hay música, fiestas en los canales y el <i>vrijmarkt</i>, el mercado de pulgas más grande del mundo, en las calles.</p>
<p>⚠️ <b>Excepción:</b> si el 27 de abril cae en domingo, Koningsdag se celebra el <b>26</b>, el sábado. Motivo: por tradición religiosa no se quiere hacer fiesta en domingo. Gramática: <i>ik ga … verkopen, ik zal opstaan</i> (futuro).</p>`,
    q: [{ t: 'mc', q: 'Waarom staat de schrijver vroeg op?', o: ['De beste plekken zijn snel weg', 'Hij moet werken', 'Hij gaat naar school'] }] });

  C('nl-a2-09', { t: 'Stamppot', place: 'Ámsterdam 🇳🇱', icon: '🥔',
    p: [['Schil de aardappelen en kook ze twintig minuten met de boerenkool.', 'Pela las papas y cuécelas veinte minutos con la col rizada.'],
      ['Giet het water af en stamp alles fijn met een beetje melk en boter.', 'Escurre el agua y machaca todo con un poco de leche y mantequilla.'],
      ['Maak een kuiltje in het midden voor de jus en leg er een rookworst bij. Eet smakelijk!', 'Haz un hoyito en el centro para la salsa y pon una salchicha ahumada al lado. ¡Buen provecho!']],
    nl: `<p>La <b>stamppot</b> es el plato de invierno por excelencia: papas machacadas con verduras (<i>boerenkool</i>, <i>zuurkool</i> o zanahoria y cebolla, el <i>hutspot</i>). El hoyito con salsa se llama <i>kuiltje jus</i>.</p>
<p>El <i>hutspot</i> tiene historia: según la tradición, los habitantes de Leiden lo encontraron en el campamento español abandonado en 1574, al terminar el asedio de la ciudad. Leiden todavía lo come cada 3 de octubre.</p>`,
    q: [{ t: 'mc', q: 'Wat maak je in het midden?', o: ['Een kuiltje voor de jus', 'Een gat voor de worst', 'Niets'] }] });

  C('nl-a2-10', { t: 'Keti Koti', place: 'Ámsterdam 🇳🇱 · Paramaribo 🇸🇷', icon: '⛓️',
    p: [['Op 1 juli vieren veel mensen in Nederland en Suriname Keti Koti.', 'El 1 de julio mucha gente en los Países Bajos y Surinam celebra Keti Koti.'],
      ['Keti Koti betekent „de ketenen zijn gebroken”. Op 1 juli 1863 kwam er een einde aan de slavernij in Suriname.', 'Keti Koti significa «las cadenas están rotas». El 1 de julio de 1863 terminó la esclavitud en Surinam.'],
      ['Mijn vriendin Shanti neemt me mee naar het feest in het park. We eten roti en luisteren naar muziek.', 'Mi amiga Shanti me lleva a la fiesta en el parque. Comemos roti y escuchamos música.']],
    nl: `<p>Surinam fue colonia neerlandesa hasta <b>1975</b>; hoy unas 350.000 personas de origen surinamés viven en los Países Bajos. Muchas palabras del neerlandés de la calle vienen del <i>sranantongo</i>, como <i>switi</i> (dulce, rico).</p>
<p>⚠️ <b>Excepción:</b> la esclavitud se abolió en 1863, pero las personas esclavizadas tuvieron que seguir trabajando <b>diez años más</b> en las plantaciones, hasta 1873. Motivo: el gobierno quiso compensar a los dueños de plantaciones, no a las personas. En 2022 el gobierno neerlandés pidió perdón oficialmente.</p>`,
    q: [{ t: 'mc', q: 'Wat betekent Keti Koti?', o: ['De ketenen zijn gebroken', 'Goed eten', 'Gelukkig nieuwjaar'] }] });

  /* ───────── B1 ───────── */
  C('nl-b1-01', { t: 'Polderen', place: 'Den Haag 🇳🇱', icon: '🤝',
    p: [['Nederlanders zeggen vaak direct wat ze vinden. Toch zoeken ze uiteindelijk bijna altijd een compromis.', 'Los neerlandeses suelen decir directamente lo que piensan. Aun así, al final casi siempre buscan un acuerdo.'],
      ['Dat heet polderen: iedereen praat mee, ook als het lang duurt, tot er een oplossing is waar iedereen mee kan leven.', 'Eso se llama «polderen»: todos opinan, aunque tarde mucho, hasta que haya una solución con la que todos puedan vivir.'],
      ['Ik vind het soms te traag, maar ik denk wel dat het werkt. Volgens mij komt het door de strijd tegen het water.', 'A veces me parece demasiado lento, pero sí creo que funciona. En mi opinión, viene de la lucha contra el agua.']],
    nl: `<p>Una explicación popular: en la Edad Media, todos los que vivían en un <b>pólder</b> tenían que colaborar para mantener los diques secos, sin importar si eran ricos o pobres, amigos o enemigos. Si no, se inundaban todos.</p>
<p>El <i>poldermodel</i> se usa también en política y economía: sindicatos, empresas y gobierno negocian juntos. Expresiones de opinión: <i>ik vind, ik denk wel dat, volgens mij</i>.</p>`,
    q: [{ t: 'mc', q: 'Wat vindt de schrijver van polderen?', o: ['Soms te traag, maar het werkt', 'Heel slecht', 'Altijd snel'] }] });

  C('nl-b1-02', { t: 'Het huis van Rietveld', place: 'Utrecht 🇳🇱', icon: '🟥',
    p: [['Het Rietveld Schröderhuis is een huis dat Gerrit Rietveld in 1924 ontwierp voor Truus Schröder.', 'La Casa Rietveld Schröder es una casa que Gerrit Rietveld diseñó en 1924 para Truus Schröder.'],
      ['Het is een huis waarvan de muren kunnen bewegen: boven kun je van één grote ruimte vier kamers maken.', 'Es una casa cuyas paredes se pueden mover: arriba puedes convertir un gran espacio en cuatro cuartos.'],
      ['De kleuren die je ziet, rood, geel, blauw, wit en zwart, zijn de kleuren van De Stijl, net als in de schilderijen van Mondriaan.', 'Los colores que ves, rojo, amarillo, azul, blanco y negro, son los colores de De Stijl, igual que en los cuadros de Mondrian.']],
    nl: `<p><b>De Stijl</b> fue un movimiento artístico neerlandés (1917) que buscaba la belleza en líneas rectas y colores primarios. La casa es Patrimonio de la Humanidad desde 2000. Rietveld diseñó también la famosa silla roja y azul.</p>
<p>Truus Schröder vivió en la casa sesenta años. Gramática: <i>een huis <b>dat</b> Rietveld ontwierp</i>, <i>een huis <b>waarvan</b> de muren…</i>, <i>de kleuren <b>die</b> je ziet</i>.</p>`,
    q: [{ t: 'mc', q: 'Wat is bijzonder aan het huis?', o: ['De muren kunnen bewegen', 'Het is heel oud', 'Het heeft geen ramen'] }] });

  C('nl-b1-03', { t: 'Delfts blauw', place: 'Delft 🇳🇱', icon: '🫖',
    p: [['Delfts blauw wordt sinds de zeventiende eeuw in Delft gemaakt.', 'La cerámica azul de Delft se hace en Delft desde el siglo XVII.'],
      ['Eerst wordt de klei in een vorm gegoten. Daarna wordt elk stuk met de hand beschilderd door een schilder.', 'Primero se vierte el barro en un molde. Después, un pintor pinta a mano cada pieza.'],
      ['De verf is eerst zwart. Pas in de oven wordt hij blauw!', 'La pintura al principio es negra. ¡Solo en el horno se vuelve azul!']],
    nl: `<p>Los comerciantes neerlandeses de la <b>Compañía de las Indias Orientales</b> traían porcelana azul y blanca de China. Era carísima, así que los alfareros de Delft hicieron su propia versión. Hoy solo queda una fábrica del siglo XVII: <i>Royal Delft</i>.</p>
<p>Cuidado con los souvenirs baratos: muchos están impresos, no pintados a mano. Gramática: <i>wordt gemaakt, wordt gegoten, wordt beschilderd</i> (voz pasiva).</p>`,
    q: [{ t: 'mc', q: 'Welke kleur heeft de verf voor de oven?', o: ['Zwart', 'Blauw', 'Wit'] }] });

  C('nl-b1-04', { t: 'De Nachtwacht', place: 'Ámsterdam 🇳🇱', icon: '🖼️',
    p: [['Als ik in de zeventiende eeuw had geleefd, zou ik Rembrandt graag aan het werk hebben gezien.', 'Si hubiera vivido en el siglo XVII, me habría gustado ver trabajar a Rembrandt.'],
      ['Zijn beroemdste schilderij, De Nachtwacht, is bijna vier meter hoog. Als je ervoor staat, lijkt het alsof de mannen echt bewegen.', 'Su cuadro más famoso, La ronda de noche, mide casi cuatro metros de alto. Si te paras enfrente, parece que los hombres se mueven de verdad.'],
      ['Als ik rijk was, zou ik nog steeds geen Rembrandt kopen: zijn schilderijen horen in een museum, voor iedereen.', 'Si yo fuera rico, de todos modos no compraría un Rembrandt: sus cuadros deben estar en un museo, para todos.']],
    nl: `<p>⚠️ <b>Excepción:</b> <i>La ronda de noche</i> en realidad pasa <b>de día</b>. Motivo: el barniz se oscureció con los siglos y el cuadro parecía de noche; el nombre se lo pusieron en el siglo XVIII. Su título original habla de la compañía del capitán Frans Banninck Cocq.</p>
<p>El cuadro está en el <i>Rijksmuseum</i>. Gramática: <i>als ik … had geleefd, zou ik … hebben gezien</i>; <i>als ik rijk was, zou ik…</i> (situaciones imaginarias).</p>`,
    q: [{ t: 'mc', q: 'Wat zou de schrijver doen als hij rijk was?', o: ['Geen Rembrandt kopen', 'De Nachtwacht kopen', 'Een museum kopen'] }] });

  C('nl-b1-05', { t: 'De watersnoodramp', place: 'Zelanda 🇳🇱', icon: '🌀',
    p: [['In de nacht van 31 januari op 1 februari 1953 stormde het heel hard. De zee was veel hoger gekomen dan iemand had verwacht.', 'En la noche del 31 de enero al 1 de febrero de 1953 hubo una tormenta muy fuerte. El mar había subido mucho más de lo que nadie esperaba.'],
      ['De dijken in Zeeland waren gebroken voordat de mensen gewaarschuwd waren. Meer dan 1800 mensen kwamen om het leven.', 'Los diques de Zelanda se habían roto antes de que la gente fuera avisada. Murieron más de 1.800 personas.'],
      ['Na de ramp besloot Nederland dat zoiets nooit meer mocht gebeuren. Zo begonnen de Deltawerken.', 'Después del desastre, los Países Bajos decidieron que algo así nunca más debía pasar. Así empezaron las obras del Delta.']],
    nl: `<p>Las <b>obras del Delta</b> (<i>Deltawerken</i>) son un sistema de presas, esclusas y barreras que protege el suroeste del país. La barrera del Escalda Oriental se puede cerrar cuando hay tormenta, pero normalmente queda abierta para la naturaleza.</p>
<p>Gramática: <i>was gekomen, had verwacht, waren gebroken</i> (pluscuamperfecto: lo que pasó antes de otro momento del pasado).</p>`,
    q: [{ t: 'mc', q: 'Wat begon na de ramp?', o: ['De Deltawerken', 'Een nieuwe oorlog', 'De Elfstedentocht'] }] });

  C('nl-b1-06', { t: 'Het Achterhuis', place: 'Ámsterdam 🇳🇱', icon: '📔',
    p: [['De gids vertelde dat Anne Frank zich met haar familie meer dan twee jaar in het Achterhuis had verstopt.', 'La guía contó que Ana Frank se había escondido con su familia más de dos años en la Casa de atrás.'],
      ['Ze zei dat Anne in haar dagboek had geschreven dat ze later schrijfster wilde worden.', 'Dijo que Ana había escrito en su diario que de grande quería ser escritora.'],
      ['Ze legde uit dat alleen haar vader de oorlog had overleefd, en dat hij besloot het dagboek te laten publiceren.', 'Explicó que solo su papá había sobrevivido a la guerra, y que él decidió publicar el diario.']],
    nl: `<p>El <i>Diario de Ana Frank</i> se publicó en 1947 con el título <b>Het Achterhuis</b> y se ha traducido a más de setenta idiomas. La casa del canal Prinsengracht es hoy un museo; hay que reservar boletos con semanas de anticipación.</p>
<p>El 4 de mayo los Países Bajos guardan <b>dos minutos de silencio</b> por las víctimas de la guerra; el 5 de mayo celebran la liberación. Gramática: <i>vertelde dat … had verstopt, zei dat … wilde worden</i> (discurso indirecto).</p>`,
    q: [{ t: 'mc', q: 'Wie heeft de oorlog overleefd?', o: ['Alleen haar vader', 'De hele familie', 'Niemand'] }] });

  C('nl-b1-07', { t: 'Meer fietsen dan mensen', place: 'Utrecht 🇳🇱', icon: '🚲',
    p: [['Waar denk je aan bij Nederland? De meeste mensen denken eerst aan fietsen.', '¿En qué piensas cuando piensas en los Países Bajos? La mayoría piensa primero en bicicletas.'],
      ['Er zijn meer fietsen dan inwoners: ongeveer 23 miljoen. Iedereen fietst erop: kinderen, ministers en zelfs de koning.', 'Hay más bicicletas que habitantes: unos 23 millones. Todos andan en ellas: niños, ministros y hasta el rey.'],
      ['In Utrecht staat de grootste fietsenstalling ter wereld, met plek voor ruim 12.000 fietsen. Daar ben ik echt van geschrokken!', 'En Utrecht está el estacionamiento de bicicletas más grande del mundo, con lugar para más de 12.000. ¡Eso sí que me sorprendió!']],
    nl: `<p>En los años setenta había mucho tráfico y morían muchos niños en las calles. Hubo protestas (<i>Stop de Kindermoord</i>) y el país construyó miles de kilómetros de <b>ciclovías</b> separadas.</p>
<p>Nadie usa casco, salvo en bicicletas deportivas: las ciclovías son seguras y los carros respetan a los ciclistas. Gramática con <i>er</i>: <i>waar denk je aan?, fietst erop, daar ben ik van geschrokken</i>.</p>`,
    q: [{ t: 'mc', q: 'Hoeveel fietsen zijn er in Nederland?', o: ['Ongeveer 23 miljoen', 'Ongeveer 2 miljoen', 'Ongeveer 100.000'] }] });

  C('nl-b1-08', { t: 'Blijf Nederlands spreken!', place: 'Zwolle 🇳🇱', icon: '🗣️',
    p: [['Als je probeert Nederlands te spreken, antwoorden veel Nederlanders meteen in het Engels.', 'Cuando intentas hablar neerlandés, muchos neerlandeses te contestan enseguida en inglés.'],
      ['Ze doen dat om je te helpen, niet om onbeleefd te zijn. Bijna 90 procent van de Nederlanders spreekt Engels.', 'Lo hacen para ayudarte, no para ser groseros. Casi el 90 por ciento de los neerlandeses habla inglés.'],
      ['Mijn tip: vraag vriendelijk om Nederlands te blijven praten. Zeg: „Ik probeer Nederlands te leren. Wilt u Nederlands met me spreken?”', 'Mi consejo: pide amablemente que sigan hablando en neerlandés. Di: «Estoy intentando aprender neerlandés. ¿Puede hablarme en neerlandés?».']],
    nl: `<p>Los Países Bajos están entre los países donde <b>mejor se habla inglés</b> como segunda lengua. Las películas y series no se doblan: se ven con subtítulos, y así los niños aprenden inglés desde pequeños.</p>
<p>Para el examen de integración (<i>inburgering</i>) sí necesitas el neerlandés, así que vale la pena insistir. Gramática: <i>probeert … te spreken, om je te helpen, blijven praten</i>.</p>`,
    q: [{ t: 'mc', q: 'Waarom antwoorden Nederlanders in het Engels?', o: ['Om je te helpen', 'Om onbeleefd te zijn', 'Omdat ze geen Nederlands spreken'] }] });

  C('nl-b1-09', { t: 'Prinsjesdag', place: 'La Haya 🇳🇱', icon: '🎩',
    p: [['Op de derde dinsdag van september is het Prinsjesdag. De koning rijdt dan in een koets naar het parlement.', 'El tercer martes de septiembre es Prinsjesdag. El rey va en carroza al parlamento.'],
      ['Daar leest hij de Troonrede voor: wat de regering het volgende jaar wil doen. Hij heeft die tekst niet zelf mogen schrijven: dat doet de regering.', 'Ahí lee el Discurso del Trono: lo que el gobierno quiere hacer el próximo año. Él no ha podido escribir ese texto: lo hace el gobierno.'],
      ['Vrouwen in het parlement dragen een opvallende hoed. Vorig jaar heb ik er een foto van moeten maken: die hoeden zijn kunstwerken!', 'Las mujeres del parlamento llevan un sombrero llamativo. El año pasado tuve que tomar una foto: ¡esos sombreros son obras de arte!']],
    nl: `<p>El mismo día, el ministro de Finanzas presenta el <b>presupuesto</b> en un maletín especial, el <i>koffertje</i>. Es el inicio del año político.</p>
<p>⚠️ <b>Excepción:</b> el rey lee el discurso, pero el texto no es suyo: lo escribe el gobierno. Motivo: en la monarquía constitucional neerlandesa, los ministros son responsables de todo lo que dice el rey, no el rey mismo. Gramática: <i>heeft niet mogen schrijven, heb moeten maken</i>.</p>`,
    q: [{ t: 'mc', q: 'Wie schrijft de Troonrede?', o: ['De regering', 'De koning', 'De journalisten'] }] });

  C('nl-b1-10', { t: 'Nederlands in Vlaanderen', place: 'Amberes 🇧🇪', icon: '🇧🇪',
    p: [['In Vlaanderen, het noorden van België, spreken ze ook Nederlands, maar het klinkt zachter en vaak beleefder.', 'En Flandes, el norte de Bélgica, también se habla neerlandés, pero suena más suave y muchas veces más cortés.'],
      ['Vlamingen zeggen vaker „u”, ook tegen collega’s. In een klachtbrief schrijven ze: „Ik zou u vriendelijk willen vragen om…”', 'Los flamencos dicen más a menudo «u» (usted), también a los colegas. En una carta de queja escriben: «Quisiera pedirle amablemente que…».'],
      ['Een Nederlander schrijft misschien gewoon: „Ik wil mijn geld terug.” Allebei is correct, maar de toon is anders.', 'Un neerlandés quizá escriba simplemente: «Quiero que me devuelvan mi dinero». Las dos cosas son correctas, pero el tono es distinto.']],
    nl: `<p>El neerlandés es una sola lengua con una ortografía común, regulada por la <b>Taalunie</b> (Países Bajos, Flandes y Surinam). Hay diferencias de vocabulario: en Flandes <i>een gsm</i> (celular), <i>goesting</i> (ganas), <i>een frietkot</i> (puesto de papas).</p>
<p>⚠️ <b>Excepción:</b> en el habla diaria flamenca se oye <i>ge</i> / <i>gij</i> en vez de <i>jij</i> (<i>Hebt ge dat gezien?</i>). Motivo: es una forma antigua del neerlandés que se perdió en los Países Bajos pero sobrevivió en el sur. En una carta formal, se usa siempre <i>u</i>.</p>`,
    q: [{ t: 'mc', q: 'Hoe klinkt het Nederlands in Vlaanderen?', o: ['Zachter en vaak beleefder', 'Harder en directer', 'Precies hetzelfde'] }] });
})(window.SPT);
