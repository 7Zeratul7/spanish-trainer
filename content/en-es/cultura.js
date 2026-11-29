/* 🎭 Momentos culturales — Inglés para hispanohablantes (en-es), A1–B1. Cultura de Estados Unidos, con explicación en español latinoamericano
   y comparaciones con Latinoamérica. Ver S.addCultura en js/curriculum.js. Excepciones siempre como «⚠️ <b>Excepción:</b> … Motivo: …». */
(function (S) {
  'use strict';
  if (!S.isCourse || !S.isCourse('en-es')) return;
  const C = S.addCultura;

  /* ───────── A1 ───────── */
  C('en-a1-01', { t: 'Have a nice day!', place: 'Boston 🇺🇸', icon: '😊',
    p: [['In the United States, people often smile and say hi to strangers.', 'En Estados Unidos la gente muchas veces les sonríe y les dice hola a desconocidos.'],
      ['At the store, the cashier asks: “How are you today?” You say: “Good, thanks! And you?”', 'En la tienda, la cajera pregunta: «¿Cómo estás hoy?». Tú dices: «¡Bien, gracias! ¿Y tú?».'],
      ['When you leave, the cashier says: “Have a nice day!”', 'Cuando te vas, la cajera dice: «¡Que tengas un buen día!».']],
    nl: `<p><i>How are you?</i> es sobre todo un <b>saludo</b>, no una pregunta de verdad. No cuentes tu semana: <i>Good, thanks!</i> o <i>Great!</i> es suficiente.</p>
<p>A diferencia de Latinoamérica, en EE. UU. casi nunca se saluda con beso, ni siquiera entre amigas: se da la mano, un abrazo o solo se dice <i>hi</i>.</p>`,
    q: [{ t: 'mc', q: 'What does the cashier say when you leave?', o: ['Have a nice day!', 'Good night!', 'See you never!'] }] });

  C('en-a1-02', { t: 'Thanksgiving', place: 'Chicago 🇺🇸', icon: '🦃',
    p: [['Thanksgiving is a big family holiday in the US. It is on the fourth Thursday of November.', 'Thanksgiving (Día de Acción de Gracias) es una gran fiesta familiar en EE. UU. Es el cuarto jueves de noviembre.'],
      ['The whole family comes home: parents, grandparents, aunts, uncles and cousins.', 'Toda la familia vuelve a casa: papás, abuelos, tías, tíos y primos.'],
      ['They eat turkey, mashed potatoes and pumpkin pie. Before dinner, people say what they are thankful for.', 'Comen pavo, puré de papas y pay de calabaza. Antes de cenar, cada uno dice por qué está agradecido.']],
    nl: `<p>Thanksgiving recuerda una cena de cosecha entre colonos ingleses y el pueblo <b>wampanoag</b> en 1621. Es el día del año en que más gente viaja en EE. UU.: todos quieren estar con la familia, como en Navidad en Latinoamérica.</p>
<p>El día siguiente es <i>Black Friday</i>, el gran día de ofertas, que ya se ha vuelto popular también en Panamá y México.</p>`,
    q: [{ t: 'mc', q: 'When is Thanksgiving?', o: ['On the fourth Thursday of November', 'On July 4', 'On December 25'] }] });

  C('en-a1-03', { t: 'Breakfast at the diner', place: 'New York 🇺🇸', icon: '🥞',
    p: [['A diner is a simple American restaurant. Many diners are open twenty-four hours a day.', 'Un diner es un restaurante estadounidense sencillo. Muchos abren las 24 horas.'],
      ['You can eat breakfast all day: pancakes, eggs, bacon and toast.', 'Puedes desayunar todo el día: panqueques, huevos, tocino y pan tostado.'],
      ['The coffee is cheap, and the server gives you free refills.', 'El café es barato, y el mesero te lo rellena gratis.']],
    nl: `<p>El mesero pregunta: <i>How do you like your eggs?</i> Respondes: <i>scrambled</i> (revueltos), <i>sunny side up</i> (estrellados, sin voltear) o <i>over easy</i> (volteados, con la yema suave).</p>
<p>Los <i>pancakes</i> se comen con mantequilla y <b>maple syrup</b> (jarabe de arce). No olvides la propina: entre 15 y 20 %, que en EE. UU. es parte del sueldo del mesero.</p>`,
    q: [{ t: 'mc', q: 'What does the server give you for free?', o: ['Coffee refills', 'Pancakes', 'A newspaper'] }] });

  C('en-a1-04', { t: 'Coffee to go', place: 'Seattle 🇺🇸', icon: '☕',
    p: [['Many Americans drink coffee in the car or on the way to work.', 'Muchos estadounidenses toman café en el carro o camino al trabajo.'],
      ['They buy a big cup “to go” and walk with it in their hand.', 'Compran un vaso grande «para llevar» y caminan con él en la mano.'],
      ['The first Starbucks opened in Seattle in 1971. The oldest one is still there, at the Pike Place Market.', 'El primer Starbucks abrió en Seattle en 1971. El más antiguo sigue ahí, en el Pike Place Market.']],
    nl: `<p>El café normal en EE. UU. es <i>drip coffee</i>: café de filtro, en vasos enormes. En la cafetería dicen tu nombre en voz alta cuando tu pedido está listo; lo escriben en el vaso (¡y muchas veces mal escrito!).</p>
<p>Muchos granos de las cafeterías de especialidad vienen de Latinoamérica: Colombia, Guatemala, Costa Rica y el famoso café geisha de Boquete, en Panamá.</p>`,
    q: [{ t: 'mc', q: 'Where did the first Starbucks open?', o: ['In Seattle', 'In New York', 'In Panama City'] }] });

  C('en-a1-05', { t: 'The city that never sleeps', place: 'New York 🇺🇸', icon: '🚕',
    p: [['New York is called “the city that never sleeps”.', 'A Nueva York la llaman «la ciudad que nunca duerme».'],
      ['The subway runs twenty-four hours a day, seven days a week.', 'El metro funciona las 24 horas, los siete días de la semana.'],
      ['There are thousands of yellow taxis. To stop one, you raise your hand on the street.', 'Hay miles de taxis amarillos. Para parar uno, levantas la mano en la calle.']],
    nl: `<p>El metro de Nueva York es uno de los pocos del mundo que funciona <b>día y noche</b>. Ahora se paga simplemente con tu tarjeta bancaria o tu celular.</p>
<p>En Nueva York viven más de dos millones de latinos; en muchos barrios, como Washington Heights (dominicano) o el Bronx (puertorriqueño), oirás más español que inglés.</p>`,
    q: [{ t: 'mc', q: 'When does the New York subway run?', o: ['Twenty-four hours a day', 'Only in the morning', 'Only on weekends'] }] });

  C('en-a1-06', { t: 'Black Friday', place: 'Orlando, Florida 🇺🇸', icon: '🛒',
    p: [['The day after Thanksgiving is Black Friday.', 'El día después de Thanksgiving es Black Friday.'],
      ['Stores have big sales. Some stores open very early, at five or six in the morning.', 'Las tiendas tienen grandes ofertas. Algunas abren muy temprano, a las cinco o seis de la mañana.'],
      ['People wait in long lines for cheap TVs, phones and clothes.', 'La gente hace filas largas para comprar televisores, teléfonos y ropa baratos.']],
    nl: `<p>Muchos latinoamericanos viajan a Miami u Orlando en esa época para hacer compras. Recuerda que el precio de la etiqueta <b>no incluye</b> el impuesto (<i>sales tax</i>): se suma en la caja.</p>
<p>El lunes siguiente es <i>Cyber Monday</i>, para comprar en línea. Black Friday abre la temporada de compras navideñas.</p>`,
    q: [{ t: 'mc', q: 'When is Black Friday?', o: ['The day after Thanksgiving', 'On Christmas Day', 'In the summer'] }] });

  C('en-a1-07', { t: 'The Windy City', place: 'Chicago, Illinois 🇺🇸', icon: '🌬️',
    p: [['Chicago is near a big lake, Lake Michigan. In winter it is very cold and windy.', 'Chicago está junto a un lago grande, el lago Míchigan. En invierno hace mucho frío y mucho viento.'],
      ['Its nickname is “the Windy City”.', 'Su apodo es «la Ciudad del Viento».'],
      ['But people say the name is not about the weather. It is about politicians who talk too much!', 'Pero dicen que el nombre no tiene que ver con el clima. ¡Tiene que ver con políticos que hablan demasiado!']],
    nl: `<p>Según una explicación popular, hacia 1880 los periódicos de otras ciudades decían que los de Chicago eran <i>windy</i>: fanfarrones, llenos de «aire caliente».</p>
<p>⚠️ <b>Excepción:</b> EE. UU. mide la temperatura en <b>Fahrenheit</b>, no en grados Celsius como casi todo el mundo (y como Panamá). Motivo: el país adoptó la escala de Fahrenheit en el siglo XVIII y nunca hizo el cambio al sistema métrico. 32 °F = 0 °C; 90 °F ≈ 32 °C, un día normal en Panamá.</p>`,
    q: [{ t: 'mc', q: 'What is the nickname of Chicago?', o: ['The Windy City', 'The Big Apple', 'The City of Angels'] }] });

  C('en-a1-08', { t: 'Super Bowl Sunday', place: 'Austin, Texas 🇺🇸', icon: '🏈',
    p: [['The Super Bowl is the final game of American football. It is in February.', 'El Super Bowl es la final del fútbol americano. Es en febrero.'],
      ['More than a hundred million people watch it on TV.', 'Más de cien millones de personas lo ven por televisión.'],
      ['Friends meet at home, eat chicken wings and watch the funny commercials.', 'Los amigos se reúnen en casa, comen alitas de pollo y ven los comerciales chistosos.']],
    nl: `<p>En el medio tiempo hay un gran concierto. En 2020 lo dieron Shakira y Jennifer Lopez, y en 2026 Bad Bunny, cantando casi todo en español.</p>
<p>⚠️ <b>Excepción:</b> en EE. UU. <i>football</i> es el fútbol americano; nuestro fútbol se llama <b>soccer</b>. Motivo: <i>soccer</i> es una vieja abreviatura británica de <i>association football</i>; en EE. UU. se impuso porque <i>football</i> ya era el nombre de su propio deporte.</p>`,
    q: [{ t: 'mc', q: 'What do friends eat during the Super Bowl?', o: ['Chicken wings', 'Sushi', 'Cake'] }] });

  C('en-a1-09', { t: 'The garage sale', place: 'Austin, Texas 🇺🇸', icon: '🏷️',
    p: [['On Saturday mornings, many Americans have a garage sale.', 'Los sábados en la mañana, muchos estadounidenses hacen una venta de garaje.'],
      ['They put old things in front of the house: books, toys, lamps and clothes.', 'Ponen cosas viejas delante de la casa: libros, juguetes, lámparas y ropa.'],
      ['Everything is cheap. A book is one dollar!', 'Todo es barato. ¡Un libro cuesta un dólar!']],
    nl: `<p>Las casas en EE. UU. suelen tener <b>garaje</b>, entrada para el carro (<i>driveway</i>) y un patio delantero sin reja (<i>front yard</i>). Ahí se monta la venta, con un letrero en la esquina: <i>Yard Sale Saturday 8–12</i>.</p>
<p>Se puede regatear un poco, con amabilidad: <i>Would you take five dollars for this?</i></p>`,
    q: [{ t: 'mc', q: 'Where do people put the old things?', o: ['In front of the house', 'In the kitchen', 'At the school'] }] });

  C('en-a1-10', { t: 'Trick or treat!', place: 'Miami 🇺🇸', icon: '🎃',
    p: [['On October 31, Americans celebrate Halloween.', 'El 31 de octubre los estadounidenses celebran Halloween.'],
      ['Children wear costumes and go from house to house. They say: “Trick or treat!”', 'Los niños se disfrazan y van de casa en casa. Dicen: «¡Dulce o truco!».'],
      ['People give them candy. Many houses have a pumpkin with a face and a light inside.', 'La gente les da dulces. Muchas casas tienen una calabaza con cara y una luz adentro.']],
    nl: `<p>Halloween viene de <b>Irlanda</b> y Escocia (la fiesta celta Samhain); los inmigrantes irlandeses lo llevaron a EE. UU. La calabaza iluminada se llama <i>jack-o’-lantern</i>.</p>
<p>Justo después, el 1 y 2 de noviembre, muchas familias latinas en EE. UU. celebran el <i>Día de Muertos</i> con ofrendas: dos tradiciones que hoy conviven.</p>`,
    q: [{ t: 'mc', q: 'What do children say at the door?', o: ['Trick or treat!', 'Happy New Year!', 'Good morning!'] }] });

  /* ───────── A2 ───────── */
  C('en-a2-01', { t: 'A weekend in Philly', place: 'Philadelphia 🇺🇸', icon: '🔔',
    p: [['Last weekend I went to Philadelphia. I saw the Liberty Bell, a famous old bell with a big crack.', 'El fin de semana pasado fui a Filadelfia. Vi la Campana de la Libertad, una famosa campana vieja con una gran grieta.'],
      ['Then I visited Independence Hall. In 1776 the Declaration of Independence was signed there.', 'Después visité el Independence Hall. Ahí se firmó la Declaración de Independencia en 1776.'],
      ['For lunch I had a cheesesteak: a long sandwich with meat, onions and melted cheese. It was delicious!', 'De almuerzo me comí un cheesesteak: un sándwich largo con carne, cebolla y queso derretido. ¡Estaba delicioso!']],
    nl: `<p>Filadelfia (<i>Philly</i>) fue la primera capital de EE. UU. El 4 de julio de 1776 se declaró la independencia de Gran Bretaña; por eso el 4 de julio es la fiesta nacional, como el 3 de noviembre en Panamá.</p>
<p>Los de Philly discuten sin fin sobre el mejor cheesesteak. Gramática: <i>went, saw, visited, had, was</i> (pasado simple).</p>`,
    q: [{ t: 'mc', q: 'What happened in Independence Hall in 1776?', o: ['The Declaration of Independence was signed', 'The Liberty Bell was made', 'The first cheesesteak was sold'] }] });

  C('en-a2-02', { t: 'Route 66', place: 'Chicago 🇺🇸 → Los Angeles 🇺🇸', icon: '🛣️',
    p: [['Two summers ago, my friends and I drove Route 66 from Chicago to Los Angeles.', 'Hace dos veranos, mis amigos y yo manejamos la Ruta 66 de Chicago a Los Ángeles.'],
      ['The road is almost 4,000 kilometers long. We stopped at old gas stations, diners and motels.', 'La carretera tiene casi 4.000 kilómetros. Paramos en gasolineras viejas, diners y moteles.'],
      ['It took us three weeks. It was the best trip of my life!', 'Nos tomó tres semanas. ¡Fue el mejor viaje de mi vida!']],
    nl: `<p>La Ruta 66 se abrió en <b>1926</b> y la llamaban <i>the Mother Road</i>. En los años treinta, familias pobres del campo la recorrían hacia California buscando trabajo. Desde 1985 ya no es carretera oficial, pero partes se conservan como <i>Historic Route 66</i>.</p>
<p>En EE. UU. las distancias se miden en <b>millas</b>: la ruta tiene unas 2.400. Un <i>road trip</i> es casi una tradición nacional.</p>`,
    q: [{ t: 'mc', q: 'Where did they stop on the trip?', o: ['At gas stations, diners and motels', 'At big airports', 'At the beach every day'] }] });

  C('en-a2-03', { t: 'The drugstore', place: 'Houston, Texas 🇺🇸', icon: '💊',
    p: [['When I had a cold in the US, I went to a drugstore.', 'Cuando tuve gripe en EE. UU., fui a una farmacia.'],
      ['A drugstore sells medicine, but also candy, birthday cards, shampoo, milk and even toys!', '¡Una drugstore vende medicinas, pero también dulces, tarjetas de cumpleaños, champú, leche y hasta juguetes!'],
      ['At the back there is a pharmacy. The pharmacist told me to drink a lot of water and rest.', 'Al fondo hay una farmacia. El farmacéutico me dijo que tomara mucha agua y que descansara.']],
    nl: `<p>Las cadenas grandes son CVS y Walgreens. Las medicinas sin receta (<i>over-the-counter</i>) las tomas tú mismo del estante. Para las medicinas con receta vas al mostrador del fondo; muchas veces hay ventanilla para el carro (<i>drive-thru</i>).</p>
<p>⚠️ <b>Excepción:</b> muchas medicinas que en Latinoamérica compras sin receta, como los <b>antibióticos</b>, en EE. UU. solo se venden con receta médica. Motivo: las leyes federales son estrictas para evitar que las bacterias se vuelvan resistentes.</p>`,
    q: [{ t: 'mc', q: 'What does a drugstore sell?', o: ['Medicine, candy, cards and more', 'Only medicine', 'Only food'] }] });

  C('en-a2-04', { t: 'New York or Los Angeles?', place: 'New York 🇺🇸 · Los Angeles 🇺🇸', icon: '🌆',
    p: [['New York is bigger than Los Angeles, but Los Angeles is much sunnier.', 'Nueva York es más grande que Los Ángeles, pero Los Ángeles es mucho más soleada.'],
      ['In New York, walking is the easiest way to get around. In LA, almost everyone drives, and the traffic is the worst in the country.', 'En Nueva York, caminar es la forma más fácil de moverse. En Los Ángeles casi todos manejan, y el tráfico es el peor del país.'],
      ['New Yorkers think their pizza is the best. People in LA say their tacos are better.', 'Los neoyorquinos creen que su pizza es la mejor. En Los Ángeles dicen que sus tacos son mejores.']],
    nl: `<p>Las dos ciudades más grandes de EE. UU. están en dos costas, con tres horas de diferencia. Los Ángeles se fundó en 1781 como pueblo español: <i>El Pueblo de Nuestra Señora la Reina de los Ángeles</i>. Casi la mitad de sus habitantes es latina.</p>
<p>Gramática: <i>bigger than, sunnier, the easiest, the worst, better</i>. Ojo: <i>good → better → the best</i> es irregular.</p>`,
    q: [{ t: 'mc', q: 'How do most people get around in LA?', o: ['They drive', 'They walk', 'They take the subway'] }] });

  C('en-a2-05', { t: 'Take me out to the ball game', place: 'Miami, Florida 🇺🇸', icon: '⚾',
    p: [['Have you ever been to a baseball game? I went for the first time last summer.', '¿Alguna vez has ido a un partido de béisbol? Yo fui por primera vez el verano pasado.'],
      ['I have never eaten so many hot dogs! A game can last three hours, so people eat, talk and relax.', '¡Nunca he comido tantos hot dogs! Un partido puede durar tres horas, así que la gente come, conversa y se relaja.'],
      ['In the seventh inning, everybody stands up and sings “Take Me Out to the Ball Game”.', 'En la séptima entrada, todos se levantan y cantan «Take Me Out to the Ball Game».']],
    nl: `<p>El béisbol es <i>America’s pastime</i>, el pasatiempo nacional. Y muchas de sus estrellas son latinas: de República Dominicana, Venezuela, Cuba, Puerto Rico y también de Panamá, como <b>Mariano Rivera</b>, el primer jugador elegido por unanimidad al Salón de la Fama (2019).</p>
<p>Gramática: <i>Have you ever been…? I have never eaten…</i> (presente perfecto, para experiencias).</p>`,
    q: [{ t: 'mc', q: 'What do people do in the seventh inning?', o: ['They stand up and sing', 'They go home', 'They start the game'] }] });

  C('en-a2-06', { t: 'The Oregon Trail', place: 'Portland, Oregon 🇺🇸', icon: '🐂',
    p: [['In the 1840s, thousands of families left their homes in the east and traveled to Oregon.', 'En la década de 1840, miles de familias dejaron sus casas en el este y viajaron a Oregón.'],
      ['They walked next to their wagons for about five months. The trip was very dangerous: many people got sick.', 'Caminaron junto a sus carretas durante unos cinco meses. El viaje fue muy peligroso: mucha gente se enfermó.'],
      ['When they finally arrived, they built farms and towns. Some of those towns later became cities like Portland.', 'Cuando por fin llegaron, construyeron granjas y pueblos. Algunos de esos pueblos después se convirtieron en ciudades como Portland.']],
    nl: `<p>La <b>Ruta de Oregón</b> tenía unos 3.500 kilómetros. Los pioneros buscaban tierra fértil en el oeste; para los pueblos indígenas que ya vivían allí, significó perder su tierra.</p>
<p>En la misma época, en 1848, México perdió casi la mitad de su territorio frente a EE. UU.: California, Texas, Nuevo México… Por eso tantos nombres del oeste son españoles. Gramática: <i>left, traveled, got sick, arrived, built</i>.</p>`,
    q: [{ t: 'mc', q: 'How long did the trip take?', o: ['About five months', 'About five days', 'About five years'] }] });

  C('en-a2-07', { t: 'Cinco de Mayo', place: 'San Diego 🇺🇸', icon: '🇲🇽',
    p: [['Next May 5, there will be a big party in San Diego: Cinco de Mayo.', 'El próximo 5 de mayo habrá una gran fiesta en San Diego: el Cinco de Mayo.'],
      ['There will be mariachi music, tacos and dancing in the streets. I’m going to wear a sombrero!', 'Habrá mariachis, tacos y baile en las calles. ¡Voy a ponerme un sombrero!'],
      ['Many Americans think it is Mexico’s Independence Day, but it isn’t.', 'Muchos estadounidenses creen que es el Día de la Independencia de México, pero no lo es.']],
    nl: `<p>El Cinco de Mayo recuerda la victoria del ejército mexicano sobre los franceses en la <b>Batalla de Puebla</b> (1862). La independencia de México se celebra el 16 de septiembre.</p>
<p>⚠️ <b>Excepción:</b> el Cinco de Mayo se celebra <b>más en EE. UU.</b> que en México, donde es fiesta sobre todo en Puebla. Motivo: los mexicoamericanos de California lo convirtieron en el siglo XX en una fiesta de orgullo por sus raíces, y después también en una fiesta comercial. Gramática: <i>there will be, I’m going to wear</i>.</p>`,
    q: [{ t: 'mc', q: 'Is Cinco de Mayo Mexico’s Independence Day?', o: ['No, it isn’t', 'Yes, it is', 'Only in Texas'] }] });

  C('en-a2-08', { t: 'Coca-Cola from Atlanta', place: 'Atlanta, Georgia 🇺🇸', icon: '🥤',
    p: [['Coca-Cola was invented in Atlanta in 1886 by a pharmacist, John Pemberton.', 'La Coca-Cola la inventó en Atlanta en 1886 un farmacéutico, John Pemberton.'],
      ['At first, people bought it at the pharmacy as a medicine. It cost five cents a glass.', 'Al principio la gente la compraba en la farmacia como medicina. Costaba cinco centavos el vaso.'],
      ['Today the company still has its headquarters in Atlanta, and you can visit the World of Coca-Cola museum.', 'Hoy la empresa todavía tiene su sede en Atlanta, y puedes visitar el museo World of Coca-Cola.']],
    nl: `<p>La receta es uno de los <b>secretos comerciales</b> más famosos del mundo; se guarda en una bóveda del museo. En el sur de EE. UU. mucha gente le dice <i>coke</i> a cualquier refresco: «What kind of coke do you want? — A Sprite».</p>
<p>México es uno de los países que más Coca-Cola toma por persona en el mundo. Atlanta es también la ciudad de Martin Luther King Jr.</p>`,
    q: [{ t: 'mc', q: 'Who invented Coca-Cola?', o: ['A pharmacist', 'A teacher', 'A chef'] }] });

  C('en-a2-09', { t: 'How to make s’mores', place: 'Brooklyn, New York 🇺🇸', icon: '🔥',
    p: [['First, make a campfire and put a marshmallow on a long stick.', 'Primero, prende una fogata y pon un malvavisco en un palo largo.'],
      ['Hold it over the fire until it is brown and soft. Don’t let it burn!', 'Sostenlo sobre el fuego hasta que esté dorado y suave. ¡No dejes que se queme!'],
      ['Then put it between two graham crackers with a piece of chocolate. Squeeze them together and eat!', 'Después ponlo entre dos galletas graham con un pedazo de chocolate. ¡Apriétalas y a comer!']],
    nl: `<p><i>S’mores</i> viene de <b>some more</b> («un poco más»): son tan ricos que siempre quieres otro. Es el dulce clásico de los campamentos de verano; la receta ya salió en 1927 en un manual de las Girl Scouts.</p>
<p>Recuerda que las recetas en EE. UU. usan <b>tazas, onzas y Fahrenheit</b>, no gramos ni grados Celsius. Gramática: <i>make, hold, don’t let, put, squeeze</i> (imperativo).</p>`,
    q: [{ t: 'mc', q: 'Where do you put the marshmallow?', o: ['Between two crackers with chocolate', 'In a cup of coffee', 'In the fridge'] }] });

  C('en-a2-10', { t: 'Music City', place: 'Nashville, Tennessee 🇺🇸', icon: '🎸',
    p: [['If you’re free on Saturday night, let’s go to the Grand Ole Opry!', 'Si estás libre el sábado en la noche, ¡vamos al Grand Ole Opry!'],
      ['It’s a famous country music show in Nashville. It has been on the radio every week since 1925.', 'Es un famoso show de música country en Nashville. Sale en la radio todas las semanas desde 1925.'],
      ['If we have time after the show, we can listen to live music on Broadway. The bars there have music all day.', 'Si tenemos tiempo después del show, podemos escuchar música en vivo en Broadway. Los bares de ahí tienen música todo el día.']],
    nl: `<p>Nashville, en Tennessee, se llama <b>Music City</b>. El Grand Ole Opry es el programa de radio más antiguo de EE. UU.: quien canta ahí, ya triunfó en el country.</p>
<p>Ojo: Broadway en Nashville es una calle con <i>honky-tonks</i> (bares con música en vivo), no el distrito de teatros de Nueva York. Gramática: <i>If you’re free…, let’s…; If we have time, we can…</i></p>`,
    q: [{ t: 'mc', q: 'What is the Grand Ole Opry?', o: ['A country music show', 'A restaurant', 'A football team'] }] });

  /* ───────── B1 ───────── */
  C('en-b1-01', { t: 'The drive-in', place: 'San Antonio, Texas 🇺🇸', icon: '🎬',
    p: [['In the 1950s and 60s, families used to watch movies at a drive-in theater.', 'En los años cincuenta y sesenta, las familias solían ver películas en un autocine.'],
      ['They would park their car in front of a giant screen and listen to the sound through a speaker on the window.', 'Estacionaban el carro frente a una pantalla gigante y escuchaban el sonido por una bocina en la ventana.'],
      ['There used to be more than four thousand drive-ins. Today only a few hundred are left, but they’re popular again for nostalgia.', 'Antes había más de cuatro mil autocines. Hoy quedan solo unos cientos, pero vuelven a estar de moda por nostalgia.']],
    nl: `<p>El primer autocine abrió en <b>1933</b> en Nueva Jersey. Los adolescentes iban en su primera cita; los papás llevaban a los niños en pijama. Hoy el sonido se escucha por la radio del carro.</p>
<p>Gramática: <i>used to watch, would park, there used to be</i>: costumbres del pasado, como el imperfecto en español (<i>veían, estacionaban, había</i>).</p>`,
    q: [{ t: 'mc', q: 'How did people hear the sound at a drive-in?', o: ['Through a speaker on the car window', 'They didn’t, the movies were silent', 'Through their phones'] }] });

  C('en-b1-02', { t: 'Running in Central Park', place: 'Central Park, New York 🇺🇸', icon: '🏃',
    p: [['I’ve lived near Central Park for three years, and I’ve been running there almost every morning.', 'Vivo cerca de Central Park desde hace tres años, y corro ahí casi todas las mañanas.'],
      ['The New York City Marathon has finished in Central Park since 1976, and it has become the largest marathon in the world.', 'El Maratón de Nueva York termina en Central Park desde 1976, y se ha convertido en el maratón más grande del mundo.'],
      ['Since I started running, I’ve met people from all over the world, including a lot of runners from Latin America.', 'Desde que empecé a correr, he conocido gente de todo el mundo, incluidos muchos corredores de Latinoamérica.']],
    nl: `<p>El maratón se corre el primer domingo de noviembre y pasa por los <b>cinco distritos</b> de la ciudad. Más de un millón de personas animan en las calles.</p>
<p>Central Park es más grande que el principado de Mónaco. Gramática: <i>I’ve lived … for, I’ve been running, has finished … since, since I started</i>.</p>`,
    q: [{ t: 'mc', q: 'Where does the New York City Marathon finish?', o: ['In Central Park', 'At the airport', 'In Brooklyn'] }] });

  C('en-b1-03', { t: 'Chocolate Town', place: 'Hershey, Pennsylvania 🇺🇸', icon: '🍫',
    p: [['The town of Hershey was built by Milton Hershey, a chocolate maker, in the early 1900s.', 'El pueblo de Hershey fue construido a principios de 1900 por Milton Hershey, un fabricante de chocolate.'],
      ['Houses, schools and a park were built for his workers. Even the streetlights are shaped like chocolate kisses.', 'Se construyeron casas, escuelas y un parque para sus trabajadores. Hasta los postes de luz tienen forma de besos de chocolate.'],
      ['Millions of Hershey’s Kisses are produced there every day, and the air sometimes smells of cocoa.', 'Ahí se producen millones de Hershey’s Kisses cada día, y a veces el aire huele a cacao.']],
    nl: `<p>Milton Hershey quería hacer chocolate con leche <b>barato para todos</b>. Gran parte de su fortuna fue a una escuela para niños de familias pobres, que todavía existe. Hershey también tuvo plantaciones de azúcar en Cuba.</p>
<p>El cacao es originario de América: los mayas y los aztecas ya tomaban <i>xocolatl</i>. Gramática: <i>was built, were built, are produced</i> (voz pasiva).</p>`,
    q: [{ t: 'mc', q: 'What are the streetlights in Hershey shaped like?', o: ['Chocolate kisses', 'Trees', 'Stars'] }] });

  C('en-b1-04', { t: 'If you didn’t tip…', place: 'Los Angeles, California 🇺🇸', icon: '💵',
    p: [['If you didn’t leave a tip in an American restaurant, your server would earn very little.', 'Si no dejaras propina en un restaurante de EE. UU., tu mesero ganaría muy poco.'],
      ['In many states, the minimum wage for servers is only a few dollars an hour, so tips are part of their salary.', 'En muchos estados, el salario mínimo de los meseros es de solo unos dólares por hora, así que las propinas son parte de su sueldo.'],
      ['If I were you, I would tip 15 to 20 percent. And if the service were really bad, I would talk to the manager.', 'Yo que tú, dejaría entre 15 y 20 por ciento de propina. Y si el servicio fuera muy malo, hablaría con el gerente.']],
    nl: `<p>En EE. UU. también se da propina a taxistas, barberos, bartenders (un dólar por trago) y al personal del hotel. En la terminal de pago aparecen botones con 18 %, 20 % o 25 %.</p>
<p>En gran parte de Latinoamérica el 10 % ya viene incluido o es lo normal; en EE. UU. dejar 10 % se ve como tacaño. Gramática: <i>If you didn’t…, would earn; If I were you, I would…</i> (segundo condicional; ojo: <i>were</i> para todas las personas).</p>`,
    q: [{ t: 'mc', q: 'Why are tips important for servers?', o: ['They are part of their salary', 'They are a gift for the cook', 'They are illegal'] }] });

  C('en-b1-05', { t: 'Free museums', place: 'Washington, D.C. 🇺🇸', icon: '🏛️',
    p: [['The Smithsonian, which has more than twenty museums, is the largest museum complex in the world.', 'El Smithsonian, que tiene más de veinte museos, es el complejo de museos más grande del mundo.'],
      ['Most of its museums, which are on the National Mall, are completely free.', 'La mayoría de sus museos, que están en el National Mall, son completamente gratis.'],
      ['One of them, the National Museum of the American Latino, tells the story of the Latinos who helped build the country.', 'Uno de ellos, el Museo Nacional del Latino Estadounidense, cuenta la historia de los latinos que ayudaron a construir el país.']],
    nl: `<p>El Smithsonian se fundó con el dinero de James Smithson, un científico británico que <b>nunca visitó</b> EE. UU. El museo latino fue creado por ley en 2020; mientras se construye su edificio, tiene una galería en el Museo de Historia Americana.</p>
<p>D.C. significa <i>District of Columbia</i>: Washington no está en ningún estado. Gramática: <i>which has, which are, who helped</i> (oraciones de relativo).</p>`,
    q: [{ t: 'mc', q: 'How much do most Smithsonian museums cost?', o: ['They are free', 'Twenty dollars', 'One hundred dollars'] }] });

  C('en-b1-06', { t: 'Remember the Alamo', place: 'San Antonio, Texas 🇺🇸', icon: '🤠',
    p: [['Our guide told us that the Alamo had been a Spanish mission before it became a fort.', 'Nuestra guía nos dijo que el Álamo había sido una misión española antes de convertirse en fuerte.'],
      ['She explained that in 1836 about two hundred Texans had fought there against the Mexican army, and that almost all of them had died.', 'Nos explicó que en 1836 unos doscientos texanos habían peleado ahí contra el ejército mexicano, y que casi todos habían muerto.'],
      ['She said that “Remember the Alamo!” became the battle cry of the Texans, and that Texas was an independent country for nine years.', 'Dijo que «¡Recuerden el Álamo!» se convirtió en el grito de guerra de los texanos, y que Texas fue un país independiente durante nueve años.']],
    nl: `<p>Texas era parte de México. Fue república independiente de <b>1836 a 1845</b> y después un estado de EE. UU. Entre los defensores del Álamo había también <i>tejanos</i>, mexicanos de Texas. La historia se cuenta muy distinto en libros de México y de EE. UU.</p>
<p>San Antonio tiene hoy una mayoría latina. Gramática: <i>told us that … had been, explained that … had fought, said that … became</i> (estilo indirecto).</p>`,
    q: [{ t: 'mc', q: 'What was the Alamo before it became a fort?', o: ['A Spanish mission', 'A hotel', 'A school'] }] });

  C('en-b1-07', { t: 'The Great Chicago Fire', place: 'Chicago, Illinois 🇺🇸', icon: '🔥',
    p: [['In October 1871, a fire started in a barn in Chicago. It hadn’t rained for weeks, and most buildings were made of wood.', 'En octubre de 1871 empezó un incendio en un granero de Chicago. No había llovido en semanas, y la mayoría de los edificios eran de madera.'],
      ['By the time the fire stopped two days later, it had destroyed a large part of the city, and about 100,000 people had lost their homes.', 'Cuando el fuego se detuvo dos días después, había destruido gran parte de la ciudad, y unas 100.000 personas habían perdido su casa.'],
      ['People said a cow had kicked over a lamp, but the reporter who wrote the story later admitted he had made it up.', 'La gente decía que una vaca había tumbado una lámpara, pero el periodista que escribió la historia admitió después que se la había inventado.']],
    nl: `<p>La vaca de la señora <b>O’Leary</b> se volvió leyenda. Después del incendio, Chicago se reconstruyó con piedra y acero, y ahí nació uno de los primeros <b>rascacielos</b> del mundo (1885).</p>
<p>Gramática: <i>hadn’t rained, had destroyed, had lost, had made it up</i> (pasado perfecto, como «había llovido» en español).</p>`,
    q: [{ t: 'mc', q: 'Why did the fire spread so fast?', o: ['It hadn’t rained and buildings were wooden', 'There was a big storm', 'The firefighters were on vacation'] }] });

  C('en-b1-08', { t: 'It must be Mardi Gras', place: 'New Orleans 🇺🇸', icon: '🎭',
    p: [['Everyone is wearing purple, green and gold, and people are throwing beads from floats. It must be Mardi Gras!', 'Todos llevan morado, verde y dorado, y desde las carrozas tiran collares. ¡Debe de ser Mardi Gras!'],
      ['Mardi Gras means “Fat Tuesday” in French. It can’t be a coincidence: New Orleans was a French city for a long time.', 'Mardi Gras significa «martes graso» en francés. No puede ser casualidad: Nueva Orleans fue una ciudad francesa durante mucho tiempo.'],
      ['If someone finds a tiny plastic baby in their king cake, they might have to buy the next one.', 'Si alguien encuentra un bebé de plástico en su king cake, quizá tenga que comprar la siguiente.']],
    nl: `<p>Mardi Gras es el martes antes del Miércoles de Ceniza: el final del carnaval, como en Panamá. La <i>king cake</i> se parece mucho a la <b>rosca de Reyes</b> mexicana, con su muñequito escondido.</p>
<p>⚠️ <b>Excepción:</b> Nueva Orleans fue francesa, pero también fue <b>española</b>, de 1763 a 1800. Motivo: Francia cedió Luisiana a España tras la guerra de los Siete Años, y cuando dos incendios (1788 y 1794) destruyeron la ciudad, se reconstruyó al estilo español; por eso muchas casas del <i>French Quarter</i> son en realidad españolas. Gramática: <i>it must be, it can’t be, they might have to</i>.</p>`,
    q: [{ t: 'mc', q: 'What does “Mardi Gras” mean?', o: ['Fat Tuesday', 'Big Party', 'Green Day'] }] });

  C('en-b1-09', { t: 'New Year’s resolutions', place: 'Denver, Colorado 🇺🇸', icon: '🎯',
    p: [['Every January, millions of Americans promise to start exercising, stop eating junk food or learn a new language.', 'Cada enero, millones de estadounidenses prometen empezar a hacer ejercicio, dejar de comer comida chatarra o aprender un idioma nuevo.'],
      ['Gyms are full in January. But by February, many people have stopped going, and gyms know it!', 'En enero los gimnasios están llenos. Pero para febrero, mucha gente ya dejó de ir, ¡y los gimnasios lo saben!'],
      ['My tip: avoid making ten resolutions. Choose one, and try to practice it every day, like learning a little English.', 'Mi consejo: evita hacer diez propósitos. Elige uno e intenta practicarlo todos los días, como aprender un poco de inglés.']],
    nl: `<p>Los <i>New Year’s resolutions</i> son una tradición muy fuerte en EE. UU. El segundo viernes de enero hasta tiene nombre: <i>Quitter’s Day</i>, el día en que muchos abandonan sus propósitos.</p>
<p>En Latinoamérica hay otros rituales: las doce uvas, la maleta para viajar o la ropa interior amarilla. Gramática: <i>promise to start, stop eating, avoid making, try to practice</i> (-ing o to).</p>`,
    q: [{ t: 'mc', q: 'What happens to many people by February?', o: ['They have stopped going to the gym', 'They go to the gym every day', 'They start a new job'] }] });

  C('en-b1-10', { t: 'The customer is always right', place: 'Seattle, Washington 🇺🇸', icon: '🧾',
    p: [['“The customer is always right” is a famous American saying. It was popularized by department store owners like Marshall Field and Harry Selfridge.', '«El cliente siempre tiene la razón» es un dicho estadounidense famoso. Lo popularizaron dueños de grandes almacenes como Marshall Field y Harry Selfridge.'],
      ['That’s why many American stores let you return products without asking many questions, often within thirty days.', 'Por eso muchas tiendas de EE. UU. te dejan devolver productos sin hacer muchas preguntas, a menudo dentro de treinta días.'],
      ['If you want to complain, ask politely to speak to the manager. Staying calm usually works better than shouting.', 'Si quieres quejarte, pide amablemente hablar con el gerente. Mantener la calma suele funcionar mejor que gritar.']],
    nl: `<p>Devolver algo es muy fácil en EE. UU.: guarda siempre el recibo (<i>receipt</i>). Pides un <i>refund</i> (que te devuelvan el dinero) o un <i>exchange</i> (cambiarlo por otro).</p>
<p>Una queja formal se escribe corta y directa: <i>I’m writing to complain about…, I would appreciate it if you could…</i> Menos rodeos que en una carta formal en español.</p>`,
    q: [{ t: 'mc', q: 'What works better when you complain?', o: ['Staying calm', 'Shouting', 'Leaving without paying'] }] });
})(window.SPT);
