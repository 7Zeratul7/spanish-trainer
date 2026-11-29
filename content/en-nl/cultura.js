/* 🎭 Cultuurmomenten — Nederlands → Engels (en-nl), A1–B1. Amerikaanse cultuur (de basis van de cursus), met Britse verschillen in de uitleg.
   Zie S.addCultura in js/curriculum.js. */
(function (S) {
  'use strict';
  if (!S.isCourse || !S.isCourse('en-nl')) return;
  const C = S.addCultura;

  /* ───────── A1 ───────── */
  C('en-a1-01', { t: 'Have a nice day!', place: 'Boston 🇺🇸', icon: '😊',
    p: [['In the United States, people often smile and say hi to strangers.', 'In de Verenigde Staten glimlachen mensen vaak naar onbekenden en zeggen ze hoi.'],
      ['At the store, the cashier asks: “How are you today?” You say: “Good, thanks! And you?”', 'In de winkel vraagt de caissière: «Hoe gaat het vandaag?» Jij zegt: «Goed, dank je! En met jou?»'],
      ['When you leave, the cashier says: “Have a nice day!”', 'Als je weggaat, zegt de caissière: «Nog een fijne dag!»']],
    nl: `<p><i>How are you?</i> is in Amerika vooral een <b>begroeting</b>, geen echte vraag. Je vertelt dus niet hoe je echt slaapt of hoe je baan gaat: <i>Good, thanks!</i> of <i>Great!</i> is genoeg.</p>
<p>🇬🇧 In Groot-Brittannië zijn mensen terughoudender tegen onbekenden. Daar hoor je vaak <i>You alright?</i> als begroeting, en het antwoord is gewoon <i>Yeah, you?</i></p>`,
    q: [{ t: 'mc', q: 'What does the cashier say when you leave?', o: ['Have a nice day!', 'Good night!', 'See you never!'] }] });

  C('en-a1-02', { t: 'Thanksgiving', place: 'Chicago 🇺🇸', icon: '🦃',
    p: [['Thanksgiving is a big family holiday in the US. It is on the fourth Thursday of November.', 'Thanksgiving is een grote familiefeestdag in de VS. Het valt op de vierde donderdag van november.'],
      ['The whole family comes home: parents, grandparents, aunts, uncles and cousins.', 'De hele familie komt naar huis: ouders, grootouders, tantes, ooms en neven en nichten.'],
      ['They eat turkey, mashed potatoes and pumpkin pie. Before dinner, people say what they are thankful for.', 'Ze eten kalkoen, aardappelpuree en pompoentaart. Voor het eten zegt iedereen waar hij dankbaar voor is.']],
    nl: `<p>Thanksgiving herdenkt een oogstmaaltijd van Engelse kolonisten en de <b>Wampanoag</b> in 1621. Het is de drukste reisdag van het jaar: miljoenen Amerikanen vliegen of rijden naar hun familie. Veel mensen kijken ’s middags American football.</p>
<p>De dag erna is <i>Black Friday</i>, de grote koopjesdag. Canadezen vieren Thanksgiving al in oktober.</p>`,
    q: [{ t: 'mc', q: 'When is Thanksgiving?', o: ['On the fourth Thursday of November', 'On July 4', 'On December 25'] }] });

  C('en-a1-03', { t: 'Breakfast at the diner', place: 'New York 🇺🇸', icon: '🥞',
    p: [['A diner is a simple American restaurant. Many diners are open twenty-four hours a day.', 'Een diner is een eenvoudig Amerikaans restaurant. Veel diners zijn 24 uur per dag open.'],
      ['You can eat breakfast all day: pancakes, eggs, bacon and toast.', 'Je kunt de hele dag ontbijten: pannenkoeken, eieren, spek en geroosterd brood.'],
      ['The coffee is cheap, and the server gives you free refills.', 'De koffie is goedkoop, en de bediening schenkt gratis bij.']],
    nl: `<p>Een klassieke diner ziet eruit als een oude treinwagon met chroom, rode banken en een lange bar. De serveerster vraagt: <i>How do you like your eggs?</i> Je antwoordt: <i>scrambled</i> (roerei), <i>sunny side up</i> (spiegelei) of <i>over easy</i> (omgedraaid).</p>
<p>Amerikaanse pancakes zijn klein en dik, met boter en <b>maple syrup</b>. Vergeet de fooi niet: 15–20% voor de bediening.</p>`,
    q: [{ t: 'mc', q: 'What does the server give you for free?', o: ['Coffee refills', 'Pancakes', 'A newspaper'] }] });

  C('en-a1-04', { t: 'Coffee to go', place: 'Seattle 🇺🇸', icon: '☕',
    p: [['Many Americans drink coffee in the car or on the way to work.', 'Veel Amerikanen drinken koffie in de auto of onderweg naar hun werk.'],
      ['They buy a big cup “to go” and walk with it in their hand.', 'Ze kopen een grote beker «om mee te nemen» en lopen ermee in hun hand.'],
      ['The first Starbucks opened in Seattle in 1971. The oldest one is still there, at the Pike Place Market.', 'De eerste Starbucks ging in 1971 open in Seattle. De oudste zit er nog steeds, bij de Pike Place Market.']],
    nl: `<p>Een gewone koffie in Amerika is vaak <i>drip coffee</i>: filterkoffie, in grote bekers. Bij de koffiebar zeggen ze je naam hardop als je bestelling klaar is; ze schrijven hem op de beker.</p>
<p>🇬🇧 In Engeland zeg je <i>takeaway</i> in plaats van <i>to go</i>, en veel Britten drinken liever thee met melk.</p>`,
    q: [{ t: 'mc', q: 'Where did the first Starbucks open?', o: ['In Seattle', 'In New York', 'In London'] }] });

  C('en-a1-05', { t: 'The city that never sleeps', place: 'New York 🇺🇸', icon: '🚕',
    p: [['New York is called “the city that never sleeps”.', 'New York wordt «de stad die nooit slaapt» genoemd.'],
      ['The subway runs twenty-four hours a day, seven days a week.', 'De metro rijdt 24 uur per dag, zeven dagen per week.'],
      ['There are thousands of yellow taxis. To stop one, you raise your hand on the street.', 'Er zijn duizenden gele taxi’s. Om er een te laten stoppen, steek je op straat je hand op.']],
    nl: `<p>De metro van New York is een van de weinige ter wereld die <b>dag en nacht</b> rijdt. Een metrokaart heet een <i>MetroCard</i>, maar je kunt nu ook gewoon met je bankpas of telefoon betalen (OMNY).</p>
<p>🇬🇧 Amerikanen zeggen <i>subway</i>; in Londen heet de metro <i>the Underground</i> of <i>the Tube</i>, en <i>a subway</i> is daar een voetgangerstunnel.</p>`,
    q: [{ t: 'mc', q: 'When does the New York subway run?', o: ['Twenty-four hours a day', 'Only in the morning', 'Only on weekends'] }] });

  C('en-a1-06', { t: 'Black Friday', place: 'San Francisco 🇺🇸', icon: '🛒',
    p: [['The day after Thanksgiving is Black Friday.', 'De dag na Thanksgiving is Black Friday.'],
      ['Stores have big sales. Some stores open very early, at five or six in the morning.', 'Winkels hebben grote uitverkoop. Sommige winkels gaan heel vroeg open, om vijf of zes uur ’s ochtends.'],
      ['People wait in long lines for cheap TVs, phones and clothes.', 'Mensen wachten in lange rijen op goedkope tv’s, telefoons en kleding.']],
    nl: `<p>De naam komt volgens de bekendste uitleg uit de boekhouding: op deze dag komen winkels «uit het rood» en gaan ze «in het zwart». Op de maandag erna is <i>Cyber Monday</i>, voor online kopen.</p>
<p>Black Friday is de start van het kerstinkoopseizoen. In Nederland is de dag vooral bekend via webwinkels.</p>`,
    q: [{ t: 'mc', q: 'When is Black Friday?', o: ['The day after Thanksgiving', 'On Christmas Day', 'In the summer'] }] });

  C('en-a1-07', { t: 'The Windy City', place: 'Chicago 🇺🇸', icon: '🌬️',
    p: [['Chicago is near a big lake, Lake Michigan. In winter it is very cold and windy.', 'Chicago ligt bij een groot meer, het Michiganmeer. In de winter is het er heel koud en winderig.'],
      ['Its nickname is “the Windy City”.', 'De bijnaam is «de winderige stad».'],
      ['But people say the name is not about the weather. It is about politicians who talk too much!', 'Maar mensen zeggen dat de naam niet over het weer gaat. Hij gaat over politici die te veel praten!']],
    nl: `<p>Volgens een veelgehoorde uitleg noemden kranten uit andere steden de inwoners van Chicago rond 1880 «windy»: grootsprakig, vol <b>hete lucht</b>. Chicago is trouwens niet de winderigste stad van de VS.</p>
<p>In de winter vriest Lake Michigan soms gedeeltelijk dicht. Amerikanen geven de temperatuur in <b>Fahrenheit</b>: 32 °F is het vriespunt, 0 °C.</p>`,
    q: [{ t: 'mc', q: 'What is the nickname of Chicago?', o: ['The Windy City', 'The Big Apple', 'The City of Angels'] }] });

  C('en-a1-08', { t: 'Super Bowl Sunday', place: 'Denver 🇺🇸', icon: '🏈',
    p: [['The Super Bowl is the final game of American football. It is in February.', 'De Super Bowl is de finale van het American football. Die is in februari.'],
      ['More than a hundred million people watch it on TV.', 'Meer dan honderd miljoen mensen kijken ernaar op tv.'],
      ['Friends meet at home, eat chicken wings and watch the funny commercials.', 'Vrienden komen bij iemand thuis, eten kippenvleugels en kijken naar de grappige reclames.']],
    nl: `<p>De reclames tijdens de Super Bowl zijn zo duur en zo beroemd dat veel mensen vooral voor de <b>commercials</b> en de halftime show kijken. Een paar seconden reclame kost miljoenen dollars.</p>
<p>⚠️ <b>Uitzondering:</b> in Amerika is <i>football</i> American football; ons voetbal heet daar <b>soccer</b>. Reden: <i>soccer</i> is een oude Britse afkorting van <i>association football</i>; in de VS werd het gangbaar omdat <i>football</i> daar al voor hun eigen sport stond.</p>`,
    q: [{ t: 'mc', q: 'What do friends eat during the Super Bowl?', o: ['Chicken wings', 'Sushi', 'Cake'] }] });

  C('en-a1-09', { t: 'The garage sale', place: 'Austin, Texas 🇺🇸', icon: '🏷️',
    p: [['On Saturday mornings, many Americans have a garage sale.', 'Op zaterdagochtend houden veel Amerikanen een garage sale.'],
      ['They put old things in front of the house: books, toys, lamps and clothes.', 'Ze zetten oude spullen voor het huis: boeken, speelgoed, lampen en kleding.'],
      ['Everything is cheap. A book is one dollar!', 'Alles is goedkoop. Een boek kost één dollar!']],
    nl: `<p>Amerikaanse huizen hebben vaak een <b>garage</b>, een oprit (<i>driveway</i>) en een tuin aan de voorkant (<i>front yard</i>) zonder hek. Daar staat de garage sale, met een bordje in de buurt: <i>Yard Sale Saturday 8–12</i>.</p>
<p>🇬🇧 In Groot-Brittannië heet zoiets een <i>car boot sale</i>: mensen verkopen spullen uit de kofferbak van hun auto op een veld of parkeerplaats.</p>`,
    q: [{ t: 'mc', q: 'Where do people put the old things?', o: ['In front of the house', 'In the kitchen', 'At the school'] }] });

  C('en-a1-10', { t: 'Trick or treat!', place: 'Miami 🇺🇸', icon: '🎃',
    p: [['On October 31, Americans celebrate Halloween.', 'Op 31 oktober vieren Amerikanen Halloween.'],
      ['Children wear costumes and go from house to house. They say: “Trick or treat!”', 'Kinderen dragen een verkleedpak en gaan van huis tot huis. Ze zeggen: «Snoep of ik schiet!»'],
      ['People give them candy. Many houses have a pumpkin with a face and a light inside.', 'Mensen geven hun snoep. Veel huizen hebben een pompoen met een gezicht en een lichtje erin.']],
    nl: `<p>Halloween komt oorspronkelijk uit <b>Ierland</b> en Schotland (het Keltische feest Samhain); Ierse immigranten brachten het naar Amerika. De pompoen met lichtje heet een <i>jack-o’-lantern</i>.</p>
<p>Ook volwassenen verkleden zich, voor feestjes of op het werk. Het lijkt op Sint-Maarten, maar dan in kostuum en met griezelige versiering.</p>`,
    q: [{ t: 'mc', q: 'What do children say at the door?', o: ['Trick or treat!', 'Happy New Year!', 'Good morning!'] }] });

  /* ───────── A2 ───────── */
  C('en-a2-01', { t: 'A weekend in Philly', place: 'Philadelphia 🇺🇸', icon: '🔔',
    p: [['Last weekend I went to Philadelphia. I saw the Liberty Bell, a famous old bell with a big crack.', 'Vorig weekend ging ik naar Philadelphia. Ik zag de Liberty Bell, een beroemde oude klok met een grote barst.'],
      ['Then I visited Independence Hall. In 1776 the Declaration of Independence was signed there.', 'Daarna bezocht ik Independence Hall. In 1776 werd daar de Onafhankelijkheidsverklaring ondertekend.'],
      ['For lunch I had a cheesesteak: a long sandwich with meat, onions and melted cheese. It was delicious!', 'Als lunch had ik een cheesesteak: een lang broodje met vlees, uien en gesmolten kaas. Het was heerlijk!']],
    nl: `<p>Philadelphia (bijnaam <i>Philly</i>) was de eerste hoofdstad van de VS. Op 4 juli 1776 werd daar de onafhankelijkheid van Groot-Brittannië verklaard: daarom is 4 juli de nationale feestdag.</p>
<p>Inwoners discussiëren eindeloos over de beste cheesesteak, met of zonder <i>Cheez Whiz</i> (smeerkaas). Bestel zoals een local: <i>one whiz wit</i> (met kaassaus en ui). Grammatica: <i>went, saw, visited, had, was</i> (past simple).</p>`,
    q: [{ t: 'mc', q: 'What happened in Independence Hall in 1776?', o: ['The Declaration of Independence was signed', 'The Liberty Bell was made', 'The first cheesesteak was sold'] }] });

  C('en-a2-02', { t: 'Route 66', place: 'Chicago 🇺🇸 → Los Angeles 🇺🇸', icon: '🛣️',
    p: [['Two summers ago, my friends and I drove Route 66 from Chicago to Los Angeles.', 'Twee zomers geleden reden mijn vrienden en ik Route 66 van Chicago naar Los Angeles.'],
      ['The road is almost 4,000 kilometers long. We stopped at old gas stations, diners and motels.', 'De weg is bijna 4000 kilometer lang. We stopten bij oude tankstations, diners en motels.'],
      ['It took us three weeks. It was the best trip of my life!', 'We deden er drie weken over. Het was de mooiste reis van mijn leven!']],
    nl: `<p>Route 66 werd in <b>1926</b> geopend en heette <i>the Mother Road</i>; in de jaren dertig reden arme boerenfamilies erover naar Californië op zoek naar werk. Sinds 1985 is hij officieel geen snelweg meer, maar delen ervan zijn bewaard als <i>Historic Route 66</i>.</p>
<p>Amerikanen meten afstanden in <b>miles</b>: de route is ongeveer 2.400 mijl. Een <i>road trip</i> is in Amerika bijna een traditie.</p>`,
    q: [{ t: 'mc', q: 'Where did they stop on the trip?', o: ['At gas stations, diners and motels', 'At big airports', 'At the beach every day'] }] });

  C('en-a2-03', { t: 'The drugstore', place: 'Minneapolis 🇺🇸', icon: '💊',
    p: [['When I had a cold in the US, I went to a drugstore.', 'Toen ik in de VS verkouden was, ging ik naar een drogisterij.'],
      ['A drugstore sells medicine, but also candy, birthday cards, shampoo, milk and even toys!', 'Een drugstore verkoopt medicijnen, maar ook snoep, verjaardagskaarten, shampoo, melk en zelfs speelgoed!'],
      ['At the back there is a pharmacy. The pharmacist told me to drink a lot of water and rest.', 'Achterin is een apotheek. De apotheker zei dat ik veel water moest drinken en moest rusten.']],
    nl: `<p>Grote ketens zijn CVS en Walgreens. Medicijnen zonder recept (<i>over-the-counter</i>) pak je zelf uit het rek. Voor medicijnen op recept ga je naar de <i>pharmacy counter</i> achterin; vaak kun je zelfs met de auto langs een loket (<i>drive-thru</i>).</p>
<p>Amerikanen zweren bij <b>chicken soup</b> tegen verkoudheid. 🇬🇧 In Engeland heet zo’n winkel een <i>chemist’s</i>.</p>`,
    q: [{ t: 'mc', q: 'What does a drugstore sell?', o: ['Medicine, candy, cards and more', 'Only medicine', 'Only food'] }] });

  C('en-a2-04', { t: 'New York or Los Angeles?', place: 'New York 🇺🇸 · Los Angeles 🇺🇸', icon: '🌆',
    p: [['New York is bigger than Los Angeles, but Los Angeles is much sunnier.', 'New York is groter dan Los Angeles, maar Los Angeles is veel zonniger.'],
      ['In New York, walking is the easiest way to get around. In LA, almost everyone drives, and the traffic is the worst in the country.', 'In New York is lopen de makkelijkste manier om je te verplaatsen. In LA rijdt bijna iedereen auto, en het verkeer is het ergste van het land.'],
      ['New Yorkers think their pizza is the best. People in LA say their tacos are better.', 'New Yorkers vinden hun pizza de beste. Mensen in LA zeggen dat hun taco’s lekkerder zijn.']],
    nl: `<p>De twee grootste steden van de VS liggen aan twee kusten: de <b>East Coast</b> en de <b>West Coast</b>, met vier uur tijdsverschil. New York is snel en dichtbebouwd; Los Angeles is uitgestrekt, met de filmindustrie in Hollywood.</p>
<p>In LA wonen veel mensen met Mexicaanse wortels; je hoort er overal Spaans. Grammatica: <i>bigger than, sunnier, the easiest, the worst, better</i>.</p>`,
    q: [{ t: 'mc', q: 'How do most people get around in LA?', o: ['They drive', 'They walk', 'They take the subway'] }] });

  C('en-a2-05', { t: 'Take me out to the ball game', place: 'Austin, Texas 🇺🇸', icon: '⚾',
    p: [['Have you ever been to a baseball game? I went for the first time last summer.', 'Ben je ooit bij een honkbalwedstrijd geweest? Ik ging er vorige zomer voor het eerst heen.'],
      ['I have never eaten so many hot dogs! A game can last three hours, so people eat, talk and relax.', 'Ik heb nog nooit zoveel hotdogs gegeten! Een wedstrijd kan drie uur duren, dus mensen eten, praten en ontspannen.'],
      ['In the seventh inning, everybody stands up and sings “Take Me Out to the Ball Game”.', 'In de zevende inning staat iedereen op en zingt «Take Me Out to the Ball Game».']],
    nl: `<p>Honkbal heet <i>America’s pastime</i>, het nationale tijdverdrijf. De pauze in de zevende inning heet de <b>seventh-inning stretch</b>: je rekt je even uit. Het lied is uit 1908 en vrijwel elke Amerikaan kent het.</p>
<p>Een speciale traditie: wie een bal vangt die het publiek in vliegt, mag hem houden. Grammatica: <i>Have you ever been…? I have never eaten…</i> (present perfect).</p>`,
    q: [{ t: 'mc', q: 'What do people do in the seventh inning?', o: ['They stand up and sing', 'They go home', 'They start the game'] }] });

  C('en-a2-06', { t: 'The Oregon Trail', place: 'Portland, Oregon 🇺🇸', icon: '🐂',
    p: [['In the 1840s, thousands of families left their homes in the east and traveled to Oregon.', 'In de jaren 1840 verlieten duizenden gezinnen hun huis in het oosten en reisden ze naar Oregon.'],
      ['They walked next to their wagons for about five months. The trip was very dangerous: many people got sick.', 'Ze liepen ongeveer vijf maanden naast hun huifkarren. De reis was heel gevaarlijk: veel mensen werden ziek.'],
      ['When they finally arrived, they built farms and towns. Some of those towns later became cities like Portland.', 'Toen ze eindelijk aankwamen, bouwden ze boerderijen en dorpen. Sommige van die dorpen werden later steden als Portland.']],
    nl: `<p>De <b>Oregon Trail</b> was ongeveer 3.500 kilometer lang. De pioniers zochten vruchtbare grond in het westen. Voor de inheemse volken die er al woonden, betekende de trek verlies van land.</p>
<p>Veel Amerikanen kennen de route van een oude <b>computerspel</b> uit school: <i>The Oregon Trail</i>, waarin je zin <i>You have died of dysentery</i> beroemd werd. Grammatica: <i>left, traveled, got sick, arrived, built</i>.</p>`,
    q: [{ t: 'mc', q: 'How long did the trip take?', o: ['About five months', 'About five days', 'About five years'] }] });

  C('en-a2-07', { t: 'Cinco de Mayo', place: 'San Diego 🇺🇸', icon: '🇲🇽',
    p: [['Next May 5, there will be a big party in San Diego: Cinco de Mayo.', 'Op 5 mei is er weer een groot feest in San Diego: Cinco de Mayo.'],
      ['There will be mariachi music, tacos and dancing in the streets. I’m going to wear a sombrero!', 'Er zal mariachimuziek zijn, taco’s en dansen op straat. Ik ga een sombrero dragen!'],
      ['Many Americans think it is Mexico’s Independence Day, but it isn’t.', 'Veel Amerikanen denken dat het de onafhankelijkheidsdag van Mexico is, maar dat is niet zo.']],
    nl: `<p>Cinco de Mayo herdenkt de overwinning van het Mexicaanse leger op de Fransen bij <b>Puebla</b> in 1862. De Mexicaanse onafhankelijkheidsdag is 16 september.</p>
<p>⚠️ <b>Uitzondering:</b> Cinco de Mayo wordt in de <b>VS</b> groter gevierd dan in Mexico zelf, waar het vooral in Puebla een feestdag is. Reden: Mexicaanse Amerikanen in Californië maakten er in de 20e eeuw een feest van trots op hun afkomst, en later ook een commercieel feest. Grammatica: <i>there will be, I’m going to wear</i>.</p>`,
    q: [{ t: 'mc', q: 'Is Cinco de Mayo Mexico’s Independence Day?', o: ['No, it isn’t', 'Yes, it is', 'Only in Texas'] }] });

  C('en-a2-08', { t: 'Coca-Cola from Atlanta', place: 'Atlanta 🇺🇸', icon: '🥤',
    p: [['Coca-Cola was invented in Atlanta in 1886 by a pharmacist, John Pemberton.', 'Coca-Cola werd in 1886 in Atlanta uitgevonden door een apotheker, John Pemberton.'],
      ['At first, people bought it at the pharmacy as a medicine. It cost five cents a glass.', 'In het begin kochten mensen het bij de apotheek als medicijn. Het kostte vijf cent per glas.'],
      ['Today the company still has its headquarters in Atlanta, and you can visit the World of Coca-Cola museum.', 'Nu heeft het bedrijf nog steeds zijn hoofdkantoor in Atlanta, en je kunt het museum World of Coca-Cola bezoeken.']],
    nl: `<p>Het recept is een van de beroemdste <b>bedrijfsgeheimen</b> ter wereld; het ligt in een kluis in het museum. In het Zuiden van de VS zeggen veel mensen <i>coke</i> tegen elke frisdrank: «What kind of coke do you want? — A Sprite.»</p>
<p>Elders in de VS hoor je <i>soda</i> (oostkust, Californië) of <i>pop</i> (Midwesten). Atlanta is ook de stad van Martin Luther King Jr.</p>`,
    q: [{ t: 'mc', q: 'Who invented Coca-Cola?', o: ['A pharmacist', 'A teacher', 'A chef'] }] });

  C('en-a2-09', { t: 'How to make s’mores', place: 'Seattle 🇺🇸', icon: '🔥',
    p: [['First, make a campfire and put a marshmallow on a long stick.', 'Maak eerst een kampvuur en steek een marshmallow aan een lange stok.'],
      ['Hold it over the fire until it is brown and soft. Don’t let it burn!', 'Houd hem boven het vuur tot hij bruin en zacht is. Laat hem niet verbranden!'],
      ['Then put it between two graham crackers with a piece of chocolate. Squeeze them together and eat!', 'Leg hem dan tussen twee graham crackers met een stukje chocola. Druk ze tegen elkaar en eet op!']],
    nl: `<p><i>S’mores</i> komt van <b>some more</b>: zo lekker dat je er meer van wilt. Het is het klassieke snoepje van Amerikaanse zomerkampen en kampeertrips; het recept stond al in 1927 in een handboek voor padvindsters.</p>
<p><i>Graham crackers</i> zijn zoete, licht honingachtige koekjes; in Nederland kun je een digestive gebruiken. Grammatica: <i>make, hold, don’t let, put, squeeze</i> (gebiedende wijs).</p>`,
    q: [{ t: 'mc', q: 'Where do you put the marshmallow?', o: ['Between two crackers with chocolate', 'In a cup of coffee', 'In the fridge'] }] });

  C('en-a2-10', { t: 'Music City', place: 'Nashville 🇺🇸', icon: '🎸',
    p: [['If you’re free on Saturday night, let’s go to the Grand Ole Opry!', 'Als je zaterdagavond vrij bent, laten we naar de Grand Ole Opry gaan!'],
      ['It’s a famous country music show in Nashville. It has been on the radio every week since 1925.', 'Het is een beroemde countrymuziekshow in Nashville. Hij is sinds 1925 elke week op de radio.'],
      ['If we have time after the show, we can listen to live music on Broadway. The bars there have music all day.', 'Als we na de show nog tijd hebben, kunnen we naar livemuziek luisteren op Broadway. De bars daar hebben de hele dag muziek.']],
    nl: `<p>Nashville in Tennessee heet <b>Music City</b>. De Grand Ole Opry is het langstlopende radioprogramma van de VS. Wie er mag optreden, heeft het als countryzanger echt gemaakt.</p>
<p>Let op: Broadway in Nashville is een straat met <i>honky-tonks</i> (bars met livemuziek), niet het theaterdistrict van New York. Grammatica: <i>If you’re free…, let’s…; If we have time, we can…</i></p>`,
    q: [{ t: 'mc', q: 'What is the Grand Ole Opry?', o: ['A country music show', 'A restaurant', 'A football team'] }] });

  /* ───────── B1 ───────── */
  C('en-b1-01', { t: 'The drive-in', place: 'Cleveland 🇺🇸', icon: '🎬',
    p: [['In the 1950s and 60s, families used to watch movies at a drive-in theater.', 'In de jaren vijftig en zestig keken gezinnen vaak films in een drive-inbioscoop.'],
      ['They would park their car in front of a giant screen and listen to the sound through a speaker on the window.', 'Ze parkeerden hun auto voor een reusachtig doek en luisterden naar het geluid via een luidspreker aan het raam.'],
      ['There used to be more than four thousand drive-ins. Today only a few hundred are left, but they’re popular again for nostalgia.', 'Vroeger waren er meer dan vierduizend drive-ins. Nu zijn er nog maar een paar honderd over, maar ze zijn weer populair uit nostalgie.']],
    nl: `<p>De eerste drive-in opende in <b>1933</b> in New Jersey. Tieners gingen er op hun eerste date; ouders namen de kinderen in pyjama mee. Tegenwoordig hoor je het geluid via de autoradio.</p>
<p>Cleveland heeft de <i>Rock and Roll Hall of Fame</i>: een radio-dj uit Cleveland maakte de term «rock and roll» populair. Grammatica: <i>used to watch, would park, there used to be</i>.</p>`,
    q: [{ t: 'mc', q: 'How did people hear the sound at a drive-in?', o: ['Through a speaker on the car window', 'They didn’t, the movies were silent', 'Through their phones'] }] });

  C('en-b1-02', { t: 'Sweet tea and y’all', place: 'Charleston, South Carolina 🇺🇸', icon: '🫖',
    p: [['I’ve lived in Charleston for two years, and I’ve already learned two important words: “sweet tea” and “y’all”.', 'Ik woon al twee jaar in Charleston, en ik heb al twee belangrijke woorden geleerd: «sweet tea» en «y’all».'],
      ['Sweet tea is iced tea with a lot of sugar. People in the South have been drinking it for more than a century.', 'Sweet tea is ijsthee met heel veel suiker. Mensen in het Zuiden drinken het al meer dan een eeuw.'],
      ['And “y’all” means “you all”. Since I moved here, my neighbors have always welcomed me with: “How are y’all doing?”', 'En «y’all» betekent «jullie allemaal». Sinds ik hier woon, verwelkomen mijn buren me altijd met: «Hoe gaat het met jullie?»']],
    nl: `<p>Het Zuiden staat bekend om <b>Southern hospitality</b>: mensen zijn heel beleefd en gastvrij, zeggen <i>yes ma’am, no sir</i> en praten graag met onbekenden. Een bekende uitdrukking: <i>Bless your heart</i>, die lief kan zijn, maar ook spottend.</p>
<p><i>Y’all</i> vult een gat in het Engels: <i>you</i> is zowel jij als jullie. Grammatica: <i>I’ve lived … for, have been drinking, since I moved</i>.</p>`,
    q: [{ t: 'mc', q: 'What does “y’all” mean?', o: ['You all', 'Yes, always', 'Your aunt'] }] });

  C('en-b1-03', { t: 'Chocolate Town', place: 'Hershey, Pennsylvania 🇺🇸', icon: '🍫',
    p: [['The town of Hershey was built by Milton Hershey, a chocolate maker, in the early 1900s.', 'Het stadje Hershey werd begin 1900 gebouwd door Milton Hershey, een chocolademaker.'],
      ['Houses, schools and a park were built for his workers. Even the streetlights are shaped like chocolate kisses.', 'Er werden huizen, scholen en een park gebouwd voor zijn arbeiders. Zelfs de straatlantaarns hebben de vorm van chocoladekusjes.'],
      ['Millions of Hershey’s Kisses are produced there every day, and the air sometimes smells of cocoa.', 'Er worden daar elke dag miljoenen Hershey’s Kisses gemaakt, en de lucht ruikt soms naar cacao.']],
    nl: `<p>Milton Hershey wilde melkchocola <b>goedkoop genoeg</b> maken voor iedereen. Zijn vermogen ging grotendeels naar een school voor kinderen uit arme gezinnen, de Milton Hershey School, die nog altijd bestaat.</p>
<p>Amerikaanse melkchocola smaakt anders dan Europese: iets zuurder. Grammatica: <i>was built, were built, are produced</i> (passief).</p>`,
    q: [{ t: 'mc', q: 'What are the streetlights in Hershey shaped like?', o: ['Chocolate kisses', 'Trees', 'Stars'] }] });

  C('en-b1-04', { t: 'If you didn’t tip…', place: 'Las Vegas 🇺🇸', icon: '💵',
    p: [['If you didn’t leave a tip in an American restaurant, your server would earn very little.', 'Als je in een Amerikaans restaurant geen fooi zou geven, zou je ober heel weinig verdienen.'],
      ['In many states, the minimum wage for servers is only a few dollars an hour, so tips are part of their salary.', 'In veel staten is het minimumloon voor bediening maar een paar dollar per uur, dus fooien zijn een deel van hun salaris.'],
      ['If I were you, I would tip 15 to 20 percent. And if the service were really bad, I would talk to the manager.', 'Als ik jou was, zou ik 15 tot 20 procent fooi geven. En als de bediening echt slecht was, zou ik met de manager praten.']],
    nl: `<p>Amerikanen geven ook fooi aan taxichauffeurs, kappers, barkeepers (een dollar per drankje) en hotelpersoneel. Op de betaalautomaat verschijnen vaak al knoppen met 18%, 20% of 25%.</p>
<p>🇬🇧 In Groot-Brittannië en Nederland is fooi een extraatje, geen deel van het loon; 10% is daar royaal. Grammatica: <i>If you didn’t…, would earn; If I were you, I would…</i> (tweede voorwaardelijke wijs).</p>`,
    q: [{ t: 'mc', q: 'Why are tips important for servers?', o: ['They are part of their salary', 'They are a gift for the cook', 'They are illegal'] }] });

  C('en-b1-05', { t: 'Free museums', place: 'Washington, D.C. 🇺🇸', icon: '🏛️',
    p: [['The Smithsonian, which has more than twenty museums, is the largest museum complex in the world.', 'Het Smithsonian, dat meer dan twintig musea heeft, is het grootste museumcomplex ter wereld.'],
      ['Most of its museums, which are on the National Mall, are completely free.', 'De meeste van zijn musea, die aan de National Mall liggen, zijn helemaal gratis.'],
      ['It was founded with money from James Smithson, a British scientist who had never visited America.', 'Het werd opgericht met geld van James Smithson, een Britse wetenschapper die nooit in Amerika was geweest.']],
    nl: `<p>Smithson liet in 1829 zijn hele vermogen na aan de VS, om een instituut voor kennis op te richten. Waarom precies, weet niemand. In het luchtvaartmuseum hangt het vliegtuig van de gebroeders Wright.</p>
<p>D.C. staat voor <b>District of Columbia</b>: Washington ligt in geen enkele staat. Grammatica: <i>which has, which are, who had</i> (betrekkelijke bijzinnen; bij <i>which</i> met komma’s is het extra informatie).</p>`,
    q: [{ t: 'mc', q: 'How much do most Smithsonian museums cost?', o: ['They are free', 'Twenty dollars', 'One hundred dollars'] }] });

  C('en-b1-06', { t: 'Remember the Alamo', place: 'San Antonio, Texas 🇺🇸', icon: '🤠',
    p: [['Our guide told us that the Alamo had been a Spanish mission before it became a fort.', 'Onze gids vertelde dat de Alamo een Spaanse missiepost was geweest voordat het een fort werd.'],
      ['She explained that in 1836 about two hundred Texans had fought there against the Mexican army, and that almost all of them had died.', 'Ze legde uit dat in 1836 zo’n tweehonderd Texanen er tegen het Mexicaanse leger hadden gevochten, en dat bijna allemaal waren omgekomen.'],
      ['She said that “Remember the Alamo!” became the battle cry of the Texans, and that Texas was an independent country for nine years.', 'Ze zei dat «Remember the Alamo!» de strijdkreet van de Texanen werd, en dat Texas negen jaar een onafhankelijk land was.']],
    nl: `<p>Texas was van <b>1836 tot 1845</b> een eigen republiek, daarna werd het een staat van de VS. Texanen zijn daar trots op; de vlag met één ster (<i>Lone Star</i>) zie je overal. Onder de verdedigers waren ook Tejanos, Mexicaanse Texanen.</p>
<p>In Texas mengen Amerikaanse en Mexicaanse cultuur: <i>Tex-Mex</i>-eten, Spaanse straatnamen, rodeo. Grammatica: <i>told us that … had been, explained that … had fought, said that … became</i>.</p>`,
    q: [{ t: 'mc', q: 'What was the Alamo before it became a fort?', o: ['A Spanish mission', 'A hotel', 'A school'] }] });

  C('en-b1-07', { t: 'The Great Chicago Fire', place: 'Chicago 🇺🇸', icon: '🔥',
    p: [['In October 1871, a fire started in a barn in Chicago. It hadn’t rained for weeks, and most buildings were made of wood.', 'In oktober 1871 brak er een brand uit in een schuur in Chicago. Het had wekenlang niet geregend, en de meeste gebouwen waren van hout.'],
      ['By the time the fire stopped two days later, it had destroyed a large part of the city, and about 100,000 people had lost their homes.', 'Tegen de tijd dat de brand twee dagen later stopte, had hij een groot deel van de stad verwoest, en hadden zo’n 100.000 mensen hun huis verloren.'],
      ['People said a cow had kicked over a lamp, but the reporter who wrote the story later admitted he had made it up.', 'Mensen zeiden dat een koe een lamp had omgeschopt, maar de verslaggever die het verhaal schreef, gaf later toe dat hij het had verzonnen.']],
    nl: `<p>De koe van mevrouw <b>O’Leary</b> werd een beroemde legende. Na de brand bouwde Chicago opnieuw, nu met steen en staal, en ontstond er een van de eerste <b>wolkenkrabbers</b> ter wereld (1885).</p>
<p>Daarom heeft Chicago nu zo’n beroemde architectuur; de boottour over de rivier is een aanrader. Grammatica: <i>hadn’t rained, had destroyed, had lost, had made it up</i> (past perfect).</p>`,
    q: [{ t: 'mc', q: 'Why did the fire spread so fast?', o: ['It hadn’t rained and buildings were wooden', 'There was a big storm', 'The firefighters were on vacation'] }] });

  C('en-b1-08', { t: 'It must be Mardi Gras', place: 'New Orleans 🇺🇸', icon: '🎭',
    p: [['Everyone is wearing purple, green and gold, and people are throwing beads from floats. It must be Mardi Gras!', 'Iedereen draagt paars, groen en goud, en vanaf praalwagens worden kralenkettingen gegooid. Het moet Mardi Gras zijn!'],
      ['Mardi Gras means “Fat Tuesday” in French. It can’t be a coincidence: New Orleans was a French city for a long time.', 'Mardi Gras betekent «Vette Dinsdag» in het Frans. Dat kan geen toeval zijn: New Orleans is lang een Franse stad geweest.'],
      ['If someone finds a tiny plastic baby in their king cake, they might have to buy the next one.', 'Als iemand een klein plastic baby’tje in zijn king cake vindt, moet hij misschien de volgende kopen.']],
    nl: `<p>Mardi Gras is de dag vóór Aswoensdag, het eind van carnaval. De kleuren staan voor rechtvaardigheid (paars), geloof (groen) en macht (goud). De <i>king cake</i> lijkt op de Mexicaanse <i>rosca de Reyes</i> en de Franse <i>galette des rois</i>.</p>
<p>New Orleans heeft een mengcultuur van Frans, Spaans, Afrikaans en Caribisch: jazz ontstond hier. Grammatica: <i>it must be, it can’t be, they might have to</i> (vermoedens).</p>`,
    q: [{ t: 'mc', q: 'What does “Mardi Gras” mean?', o: ['Fat Tuesday', 'Big Party', 'Green Day'] }] });

  C('en-b1-09', { t: 'A night on Broadway', place: 'New York 🇺🇸', icon: '🎭',
    p: [['I really enjoy going to musicals, but Broadway tickets can cost more than two hundred dollars.', 'Ik ga heel graag naar musicals, maar kaartjes op Broadway kunnen meer dan tweehonderd dollar kosten.'],
      ['So I decided to try the TKTS booth in Times Square, where you can buy tickets for that night at a discount.', 'Dus besloot ik het kaartjeskraam TKTS op Times Square te proberen, waar je kaartjes voor dezelfde avond met korting kunt kopen.'],
      ['I’d recommend arriving early and avoiding Saturday nights. And don’t forget to stop clapping only when the curtain falls!', 'Ik zou aanraden vroeg te komen en zaterdagavond te vermijden. En vergeet niet pas te stoppen met klappen als het doek valt!']],
    nl: `<p>Broadway heeft ongeveer <b>veertig grote theaters</b> rond Times Square. Musicals zoals <i>The Lion King</i> en <i>Wicked</i> lopen er al tientallen jaren. Na afloop wachten fans bij de artiesteningang (<i>stage door</i>) op handtekeningen.</p>
<p>Je kunt ook meedoen aan de <i>lottery</i> of <i>rush</i> voor goedkope kaartjes. Grammatica: <i>enjoy going, decided to try, recommend arriving, avoiding, forget to stop</i>.</p>`,
    q: [{ t: 'mc', q: 'What can you buy at the TKTS booth?', o: ['Discount tickets for that night', 'Only souvenirs', 'Subway cards'] }] });

  C('en-b1-10', { t: 'The customer is always right', place: 'Chicago 🇺🇸', icon: '🧾',
    p: [['“The customer is always right” is a famous American saying. It was popularized by department store owners like Marshall Field and Harry Selfridge.', '«De klant is koning» is een beroemd Amerikaans gezegde. Het werd populair gemaakt door eigenaren van warenhuizen zoals Marshall Field en Harry Selfridge.'],
      ['That’s why many American stores let you return products without asking many questions, often within thirty days.', 'Daarom laten veel Amerikaanse winkels je producten terugbrengen zonder veel vragen te stellen, vaak binnen dertig dagen.'],
      ['If you want to complain, ask politely to speak to the manager. Staying calm usually works better than shouting.', 'Als je wilt klagen, vraag dan beleefd om de manager te spreken. Rustig blijven werkt meestal beter dan schreeuwen.']],
    nl: `<p>Harry Selfridge werkte eerst bij Marshall Field’s in Chicago en opende in 1909 <b>Selfridges</b> in Londen, waarmee hij het Amerikaanse winkelidee naar Engeland bracht.</p>
<p>Amerikaanse klantenservice is vaak heel vriendelijk; formele klachten schrijf je kort en zakelijk: <i>I’m writing to complain about…, I would appreciate it if you could…</i> Voor een product terugbrengen zeg je <i>return</i>, je geld terug is een <i>refund</i>.</p>`,
    q: [{ t: 'mc', q: 'What works better when you complain?', o: ['Staying calm', 'Shouting', 'Leaving without paying'] }] });
})(window.SPT);
