/* 🎭 Cultuurmomenten — Nederlands → Duits (de-nl), A1–B1.
   Per unit een korte Duitse tekst over de cultuur van Duitsland, Oostenrijk en Zwitserland. Zie S.addCultura in js/curriculum.js. */
(function (S) {
  'use strict';
  if (!S.isCourse || !S.isCourse('de-nl')) return;
  const C = S.addCultura;

  /* ───────── A1 ───────── */
  C('de-a1-01', { t: 'Moin, Servus, Grüezi!', place: 'Deutschland 🇩🇪 · Österreich 🇦🇹 · Schweiz 🇨🇭', icon: '👋',
    p: [['In Hamburg sagt man „Moin!“. Das sagt man den ganzen Tag, auch am Abend.', 'In Hamburg zeg je «Moin!». Dat zeg je de hele dag, ook ’s avonds.'],
      ['In München und in Wien sagt man „Servus!“ oder „Grüß Gott!“.', 'In München en Wenen zeg je «Servus!» of «Grüß Gott!».'],
      ['Und in Zürich sagt man „Grüezi!“.', 'En in Zürich zeg je «Grüezi!».']],
    nl: `<p>De begroeting verraadt waar iemand vandaan komt. <b>Moin</b> komt waarschijnlijk van het Platduitse <i>moi</i> (mooi, goed), niet van <i>Morgen</i>: daarom kan het ook ’s avonds. <i>Servus</i> is Latijn voor «(uw) dienaar» en kan zowel hallo als dag betekenen.</p>
<p><i>Guten Tag</i> begrijpt en gebruikt iedereen. <i>Grüezi</i> is beleefd (u); tegen vrienden zeggen Zwitsers <i>Hoi</i> of <i>Sali</i>.</p>`,
    q: [{ t: 'mc', q: 'Was sagt man in Zürich?', o: ['Grüezi', 'Moin', 'Servus'] },
      { t: 'mc', q: 'Wann sagt man in Hamburg „Moin“?', o: ['Den ganzen Tag', 'Nur am Morgen', 'Nie'] }] });

  C('de-a1-02', { t: 'Der Sonntag', place: 'Köln 🇩🇪', icon: '🌳',
    p: [['In Deutschland sind am Sonntag fast alle Geschäfte geschlossen.', 'In Duitsland zijn op zondag bijna alle winkels dicht.'],
      ['Viele Familien machen einen Spaziergang. Danach gibt es Kaffee und Kuchen bei Oma.', 'Veel gezinnen maken een wandeling. Daarna is er koffie met taart bij oma.'],
      ['Am Sonntag ist es ruhig. Man mäht nicht den Rasen und bohrt keine Löcher.', 'Op zondag is het rustig. Je maait het gras niet en je boort geen gaten.']],
    nl: `<p>De zondag is in Duitsland wettelijk een <b>rustdag</b>. Winkels mogen alleen open op een paar <i>verkaufsoffene Sonntage</i> per jaar. Bakkers, tankstations en winkels op stations zijn wel open.</p>
<p>Lawaai maken op zondag (gras maaien, boren, glas wegbrengen) kan je problemen met de buren of zelfs een boete opleveren. Doe je boodschappen dus op zaterdag.</p>`,
    q: [{ t: 'mc', q: 'Was machen viele Familien am Sonntag?', o: ['Einen Spaziergang', 'Einkaufen im Supermarkt', 'Den Rasen mähen'] }] });

  C('de-a1-03', { t: 'Das Wiener Kaffeehaus', place: 'Wien 🇦🇹', icon: '☕',
    p: [['In Wien geht man ins Kaffeehaus. Man trinkt eine Melange und liest die Zeitung.', 'In Wenen ga je naar het koffiehuis. Je drinkt een melange en leest de krant.'],
      ['Der Kaffee kommt immer mit einem Glas Wasser.', 'De koffie komt altijd met een glas water.'],
      ['Man kann stundenlang sitzen. Niemand sagt: „Bitte gehen Sie jetzt.“', 'Je kunt er urenlang zitten. Niemand zegt: «Gaat u nu alstublieft weg.»']],
    nl: `<p>De Weense koffiehuiscultuur staat sinds 2011 op de Oostenrijkse lijst van <b>immaterieel UNESCO-erfgoed</b>. Een <i>Melange</i> lijkt op een cappuccino. De ober heet <i>Herr Ober</i>.</p>
<p>Er zijn tientallen soorten koffie: <i>ein Kleiner Schwarzer</i> (espresso), <i>ein Einspänner</i> (met slagroom, in een glas). Bij een koffiehuis horen kranten aan houten stokken.</p>`,
    q: [{ t: 'mc', q: 'Was kommt immer mit dem Kaffee?', o: ['Ein Glas Wasser', 'Ein Stück Kuchen', 'Die Rechnung'] }] });

  C('de-a1-04', { t: 'Das Abendbrot', place: 'Deutschland 🇩🇪', icon: '🍞',
    p: [['Mittags essen viele Deutsche warm. Abends gibt es oft nur Brot.', '’s Middags eten veel Duitsers warm. ’s Avonds is er vaak alleen brood.'],
      ['Das heißt Abendbrot: Brot mit Wurst, Käse, Tomaten und Gurken.', 'Dat heet «Abendbrot»: brood met worst, kaas, tomaten en komkommer.'],
      ['Die Familie isst um sechs oder um sieben Uhr zusammen.', 'Het gezin eet om zes of zeven uur samen.']],
    nl: `<p>Het <i>Abendbrot</i> (avondbrood) is een koude maaltijd, vooral in het noorden en oosten. In het zuiden zeggen mensen eerder <i>Abendessen</i> of <i>Brotzeit</i>, en eten ze ’s avonds steeds vaker warm.</p>
<p>Een boterham met beleg heet een <i>Butterbrot</i> of <i>Stulle</i> (Berlijn). Zoet beleg zoals hagelslag kennen Duitsers nauwelijks.</p>`,
    q: [{ t: 'mc', q: 'Was isst man beim Abendbrot?', o: ['Brot mit Wurst und Käse', 'Pizza', 'Suppe und Fisch'] }] });

  C('de-a1-05', { t: 'Ein Fischbrötchen, bitte!', place: 'Hamburg 🇩🇪', icon: '🐟',
    p: [['Hamburg hat einen sehr großen Hafen. Dort gibt es viele Schiffe.', 'Hamburg heeft een heel grote haven. Daar liggen veel schepen.'],
      ['Am Hafen isst man ein Fischbrötchen: ein Brötchen mit Hering oder Krabben.', 'Bij de haven eet je een visbroodje: een broodje met haring of garnalen.'],
      ['Am Sonntag gibt es um fünf Uhr morgens den Fischmarkt.', 'Op zondag is om vijf uur ’s ochtends de vismarkt.']],
    nl: `<p>De haven van Hamburg is een van de grootste van Europa. Op de <b>Fischmarkt</b> in Altona kopen vroege vogels vis en fruit, en nachtbrakers die nog niet geslapen hebben een ontbijt.</p>
<p>⚠️ <b>Uitzondering:</b> in Hamburg eet je een <i>Brötchen</i>, maar in Beieren een <i>Semmel</i>, in Zwitserland een <i>Weggli</i> en in Berlijn soms een <i>Schrippe</i>. Reden: een broodje is een oud, alledaags woord en elke streek hield zijn eigen dialectwoord. Iedereen begrijpt <i>Brötchen</i>.</p>`,
    q: [{ t: 'mc', q: 'Was ist ein Fischbrötchen?', o: ['Ein Brötchen mit Fisch', 'Ein Fisch aus Brot', 'Ein Schiff'] }] });

  C('de-a1-06', { t: 'Das Land der Brote', place: 'Frankfurt 🇩🇪', icon: '🥨',
    p: [['In Deutschland gibt es mehr als dreitausend Brotsorten.', 'In Duitsland bestaan meer dan drieduizend soorten brood.'],
      ['Das Brot ist oft dunkel, mit Roggen oder Körnern. Es kostet beim Bäcker drei oder vier Euro.', 'Het brood is vaak donker, met rogge of zaden. Het kost bij de bakker drie of vier euro.'],
      ['Am Morgen kauft man frische Brötchen oder eine Brezel.', '’s Ochtends koop je verse broodjes of een pretzel.']],
    nl: `<p>De Duitse broodcultuur staat sinds 2014 op de Duitse lijst van <b>immaterieel erfgoed</b>. Een <i>Brezel</i> (in Beieren <i>Breze</i>) is een gedraaid broodje met grof zout.</p>
<p>Bij de bakker vraag je <i>Ich hätte gern…</i> of gewoon <i>Ein Roggenbrot, bitte.</i> Veel Duitsers betalen bij de bakker nog contant.</p>`,
    q: [{ t: 'mc', q: 'Wie viele Brotsorten gibt es in Deutschland?', o: ['Mehr als dreitausend', 'Zehn', 'Hundert'] }] });

  C('de-a1-07', { t: 'Der Schrebergarten', place: 'Leipzig 🇩🇪', icon: '🌻',
    p: [['Viele Deutsche wohnen in einer Wohnung ohne Garten.', 'Veel Duitsers wonen in een appartement zonder tuin.'],
      ['Deshalb haben sie einen Schrebergarten: einen kleinen Garten mit einem Häuschen am Rand der Stadt.', 'Daarom hebben ze een volkstuin: een klein tuintje met een huisje aan de rand van de stad.'],
      ['Dort gibt es Blumen, Gemüse und im Sommer einen Grill.', 'Daar staan bloemen, groente en in de zomer een barbecue.']],
    nl: `<p>De naam komt van de Leipziger arts <b>Moritz Schreber</b>; in 1864 werd in Leipzig de eerste <i>Schreberverein</i> opgericht. Er zijn in Duitsland bijna een miljoen volkstuintjes.</p>
<p>Er gelden vaak strenge regels: hoe hoog de heg mag zijn, hoeveel van de tuin groente moet zijn, wanneer je mag maaien. Dat past bij het Duitse <i>Ordnung muss sein</i>.</p>`,
    q: [{ t: 'mc', q: 'Was ist ein Schrebergarten?', o: ['Ein kleiner Garten mit Häuschen', 'Ein großer Park', 'Ein Zimmer in der Wohnung'] }] });

  C('de-a1-08', { t: 'Schwimmen im Fluss', place: 'Bern 🇨🇭', icon: '🏊',
    p: [['Im Sommer schwimmen die Leute in Bern in der Aare.', 'In de zomer zwemmen de mensen in Bern in de Aare.'],
      ['Man geht zu Fuß den Fluss hinauf und lässt sich dann zurück in die Stadt treiben.', 'Je loopt langs de rivier stroomopwaarts en laat je dan terugdrijven naar de stad.'],
      ['Das Wasser ist sehr sauber, aber kalt: nur zwanzig Grad!', 'Het water is heel schoon, maar koud: maar twintig graden!']],
    nl: `<p>Zwitsers zwemmen ook in Zürich (Limmat) en Basel (Rijn). In Basel stoppen ze hun kleren in een waterdichte zak in de vorm van een vis, de <i>Wickelfisch</i>, en drijven daarmee mee.</p>
<p>De Aare stroomt snel. Zwem alleen waar het mag en ga er bij de <i>Treppe</i> weer uit.</p>`,
    q: [{ t: 'mc', q: 'Wie ist das Wasser der Aare?', o: ['Sauber, aber kalt', 'Warm und schmutzig', 'Salzig'] }] });

  C('de-a1-09', { t: 'Wer Geburtstag hat, bezahlt', place: 'Hannover 🇩🇪', icon: '🎂',
    p: [['In Deutschland bringt das Geburtstagskind den Kuchen mit, zum Beispiel ins Büro.', 'In Duitsland neemt de jarige zelf de taart mee, bijvoorbeeld naar kantoor.'],
      ['Im Restaurant bezahlt oft das Geburtstagskind für die Freunde.', 'In het restaurant betaalt vaak de jarige voor de vrienden.'],
      ['Man sagt: „Herzlichen Glückwunsch zum Geburtstag!“ oder „Alles Gute!“', 'Je zegt: «Gefeliciteerd met je verjaardag!» of «Het allerbeste!»']],
    nl: `<p>In Nederland trakteert de jarige ook, dus dat is herkenbaar. Wat níét gebeurt: de hele familie feliciteren (<i>gefeliciteerd met je zus</i>). In Duitsland feliciteer je alleen de jarige zelf.</p>
<p>En nooit <b>vóór</b> de dag zelf feliciteren: dat brengt volgens het bijgeloof ongeluk. Daarom vieren mensen graag <i>reinfeiern</i>: om middernacht de verjaardag in feesten.</p>`,
    q: [{ t: 'mc', q: 'Wer bringt den Kuchen ins Büro?', o: ['Das Geburtstagskind', 'Der Chef', 'Niemand'] }] });

  C('de-a1-10', { t: 'Die Frauenkirche', place: 'Dresden 🇩🇪', icon: '⛪',
    p: [['Gestern habe ich in Dresden die Frauenkirche besucht.', 'Gisteren heb ik in Dresden de Frauenkirche bezocht.'],
      ['Im Krieg, im Jahr 1945, ist die Kirche zerstört worden. Viele Jahre hat dort nur ein Berg aus Steinen gelegen.', 'In de oorlog, in 1945, werd de kerk verwoest. Jarenlang lag er alleen een berg stenen.'],
      ['Dann haben die Menschen sie wieder aufgebaut. Ich habe die alten schwarzen Steine zwischen den neuen hellen Steinen gesehen.', 'Toen hebben de mensen haar weer opgebouwd. Ik heb de oude zwarte stenen tussen de nieuwe lichte stenen gezien.']],
    nl: `<p>Na de bombardementen van februari 1945 bleef de ruïne in de DDR-tijd liggen als <b>monument tegen de oorlog</b>. Na de hereniging werd de kerk tussen 1994 en 2005 herbouwd, met geld uit de hele wereld, ook uit Groot-Brittannië. Het kruis op de koepel werd gemaakt door een Britse smid wiens vader een van de bommenwerperpiloten was.</p>
<p>Let op: in gesproken Duits vertel je over gisteren in het <b>Perfekt</b>: <i>ich habe besucht, ich habe gesehen</i>.</p>`,
    q: [{ t: 'mc', q: 'Was ist im Jahr 1945 passiert?', o: ['Die Kirche ist zerstört worden', 'Die Kirche ist gebaut worden', 'Nichts'] }] });

  /* ───────── A2 ───────── */
  C('de-a2-01', { t: 'Die Skiwoche', place: 'Innsbruck 🇦🇹', icon: '⛷️',
    p: [['In Österreich lernen viele Kinder schon mit drei oder vier Jahren Ski fahren.', 'In Oostenrijk leren veel kinderen al op hun derde of vierde skiën.'],
      ['In der Schule gibt es oft eine Skiwoche: Die ganze Klasse fährt eine Woche in die Berge.', 'Op school is er vaak een skiweek: de hele klas gaat een week naar de bergen.'],
      ['Letzten Winter bin ich mit meinen Freunden in Innsbruck gewesen. Wir sind jeden Tag gefahren und haben abends Kaiserschmarrn gegessen.', 'Afgelopen winter ben ik met mijn vrienden in Innsbruck geweest. We hebben elke dag geskied en ’s avonds Kaiserschmarrn gegeten.']],
    nl: `<p>Skiën is in Oostenrijk een <b>volkssport</b>, en skiërs als Marcel Hirscher zijn nationale helden. <i>Kaiserschmarrn</i> is een gescheurde, zoete pannenkoek met poedersuiker en appelmoes, volgens het verhaal genoemd naar keizer Franz Joseph.</p>
<p>Let op: <i>ich bin gewesen, wir sind gefahren</i> (met <i>sein</i>, beweging/verandering), maar <i>wir haben gegessen</i>.</p>`,
    q: [{ t: 'mc', q: 'Was ist eine Skiwoche?', o: ['Die Klasse fährt eine Woche in die Berge', 'Eine Woche ohne Schule zu Hause', 'Ein Skirennen im Fernsehen'] }] });

  C('de-a2-02', { t: 'Die Kuckucksuhr', place: 'Schwarzwald 🇩🇪', icon: '🕰️',
    p: [['Als ich ein Kind war, hatte meine Oma eine Kuckucksuhr.', 'Toen ik klein was, had mijn oma een koekoeksklok.'],
      ['Jede Stunde kam ein kleiner Vogel aus der Uhr und rief „Kuckuck!“. Ich wartete immer davor.', 'Elk uur kwam er een vogeltje uit de klok dat «koekoek!» riep. Ik wachtte er altijd voor.'],
      ['Die Uhr kam aus dem Schwarzwald, wie fast alle echten Kuckucksuhren.', 'De klok kwam uit het Zwarte Woud, zoals bijna alle echte koekoeksklokken.']],
    nl: `<p>Boeren in het Zwarte Woud maakten in de lange winters houten klokken; sinds de 18e eeuw zijn koekoeksklokken er een bekend product. Bij Triberg hangt een van de grootste ter wereld, zo groot als een huis.</p>
<p>Uit het Zwarte Woud komen ook de <i>Schwarzwälder Kirschtorte</i> (met kersen en kirsch) en de <i>Bollenhut</i>, een strohoed met rode wollen bollen. Grammatica: <i>als ich ein Kind war, hatte, kam, rief, wartete</i> (Präteritum).</p>`,
    q: [{ t: 'mc', q: 'Was kam jede Stunde aus der Uhr?', o: ['Ein kleiner Vogel', 'Musik', 'Ein Licht'] }] });

  C('de-a2-03', { t: 'Lüften!', place: 'Deutschland 🇩🇪', icon: '🪟',
    p: [['In Deutschland muss man jeden Tag lüften, auch im Winter.', 'In Duitsland moet je elke dag luchten, ook in de winter.'],
      ['Man öffnet die Fenster ganz weit, fünf oder zehn Minuten lang. Das heißt Stoßlüften.', 'Je zet de ramen helemaal open, vijf of tien minuten lang. Dat heet «Stoßlüften».'],
      ['Viele Deutsche glauben: Frische Luft ist gut gegen Erkältungen. Und wenn jemand niest, sagt man: „Gesundheit!“', 'Veel Duitsers geloven: frisse lucht is goed tegen verkoudheid. En als iemand niest, zeg je: «Gezondheid!»']],
    nl: `<p>Een raam de hele dag op een kiertje (<i>gekippt</i>) vinden Duitsers verspilling van warmte. Korte, flinke ventilatie voorkomt schimmel, en in huurcontracten staat soms zelfs dat je moet luchten.</p>
<p>Duitsers zijn bang voor <i>Zugluft</i> (tocht): daar zou je ziek van worden. Een bekend gezegde is <i>Wer krank ist, gehört ins Bett</i>, wie ziek is hoort in bed.</p>`,
    q: [{ t: 'mc', q: 'Was ist Stoßlüften?', o: ['Die Fenster kurz ganz weit öffnen', 'Die Fenster immer zu lassen', 'Die Heizung ausmachen'] }] });

  C('de-a2-04', { t: 'Der Strandkorb', place: 'Ostsee 🇩🇪', icon: '🏖️',
    p: [['An der Ostsee und an der Nordsee sieht man am Strand viele Strandkörbe.', 'Aan de Oostzee en de Noordzee zie je op het strand veel strandstoelen met een kap.'],
      ['Ein Strandkorb ist ein großer Stuhl aus Korb mit einem Dach. Darin sitzt man gemütlich, auch wenn es windig ist.', 'Een Strandkorb is een grote rieten stoel met een dak. Je zit er knus in, ook als het waait.'],
      ['Morgen soll die Sonne scheinen. Wir wollen einen Strandkorb mieten und den ganzen Tag lesen.', 'Morgen gaat de zon schijnen. We willen een strandstoel huren en de hele dag lezen.']],
    nl: `<p>De <i>Strandkorb</i> werd in <b>1882</b> in Rostock uitgevonden voor een vrouw met reuma die toch aan zee wilde zitten. Hij beschermt tegen de wind, die aan de kust bijna altijd waait. Je huurt hem per dag of per week en krijgt een sleutel.</p>
<p>Duitsers zeggen: <i>Es gibt kein schlechtes Wetter, nur falsche Kleidung</i>. Bij de G8-top van 2007 in Heiligendamm zaten de wereldleiders voor de foto in een reuzenstrandkorb.</p>`,
    q: [{ t: 'mc', q: 'Wogegen schützt der Strandkorb?', o: ['Gegen den Wind', 'Gegen Hunde', 'Gegen das Meer'] }] });

  C('de-a2-05', { t: 'Das Deutschlandticket', place: 'Deutschland 🇩🇪', icon: '🚆',
    p: [['Seit 2023 gibt es in Deutschland das Deutschlandticket.', 'Sinds 2023 is er in Duitsland het Deutschlandticket.'],
      ['Mit einem Ticket pro Monat kann man in ganz Deutschland mit Bus, U-Bahn, Straßenbahn und Regionalzug fahren.', 'Met één kaartje per maand kun je in heel Duitsland met de bus, metro, tram en stoptrein reizen.'],
      ['Nur für den ICE, den schnellen Zug, braucht man eine andere Fahrkarte.', 'Alleen voor de ICE, de snelle trein, heb je een ander kaartje nodig.']],
    nl: `<p>Het ticket is een abonnement dat je maandelijks kunt opzeggen, meestal als app op je telefoon. Het begon als «49-Euro-Ticket»; inmiddels is het duurder. Met regionale treinen kun je zo, met wat geduld, van de Noordzee tot de Alpen reizen.</p>
<p>Voor de ICE en IC heb je een gewone kaart van de Deutsche Bahn nodig. Kom je vertraging tegen: <i>Verspätung</i> is het meest gehoorde woord op Duitse perrons.</p>`,
    q: [{ t: 'mc', q: 'Wofür braucht man eine andere Fahrkarte?', o: ['Für den ICE', 'Für den Bus', 'Für die Straßenbahn'] }] });

  C('de-a2-06', { t: 'Der Stammtisch', place: 'Schwarzwald 🇩🇪', icon: '🍺',
    p: [['Auf dem Land ist die Dorfkneipe oft wichtiger als in der Stadt.', 'Op het platteland is het dorpscafé vaak belangrijker dan in de stad.'],
      ['Dort gibt es einen Stammtisch: einen Tisch nur für die Gäste, die jede Woche kommen. Fremde setzen sich besser nicht daran.', 'Daar is een stamtafel: een tafel alleen voor de gasten die elke week komen. Vreemden kunnen er beter niet aan gaan zitten.'],
      ['Am Stammtisch spricht man über das Dorf, den Fußball und die Politik. In der Stadt ist das Leben anonymer.', 'Aan de stamtafel praat je over het dorp, het voetbal en de politiek. In de stad is het leven anoniemer.']],
    nl: `<p>Een stamtafel herken je vaak aan een bordje of een vlaggetje met <i>Stammtisch</i>. Het woord heeft ook een tweede betekenis: <i>Stammtischparolen</i> zijn simpele meningen zonder nuance, «café-praat».</p>
<p>In Duitse kroegen zet de ober vaak een streepje op je bierviltje voor elk glas; je betaalt aan het eind. Grammatica: <i>wichtiger als, anonymer</i> (vergrotende trap).</p>`,
    q: [{ t: 'mc', q: 'Wer sitzt am Stammtisch?', o: ['Die Gäste, die jede Woche kommen', 'Die Touristen', 'Nur der Wirt'] }] });

  C('de-a2-07', { t: 'Mahlzeit!', place: 'Düsseldorf 🇩🇪', icon: '🍽️',
    p: [['Um zwölf Uhr gehen viele Kollegen zusammen in die Kantine.', 'Om twaalf uur gaan veel collega’s samen naar de kantine.'],
      ['Auf dem Flur sagen sie zueinander: „Mahlzeit!“ Das bedeutet so viel wie „Guten Appetit“ oder einfach „Hallo“ am Mittag.', 'Op de gang zeggen ze tegen elkaar: «Mahlzeit!». Dat betekent zoiets als «eet smakelijk» of gewoon «hallo» rond het middaguur.'],
      ['Nach Feierabend arbeitet man nicht mehr. E-Mails liest man am nächsten Tag.', 'Na werktijd werk je niet meer. E-mails lees je de volgende dag.']],
    nl: `<p><b>Mahlzeit</b> («maaltijd») hoor je vooral op kantoren en in fabrieken, rond twaalf tot twee uur. Sommigen vinden het een beetje ouderwets, maar je hoort het nog veel.</p>
<p><i>Feierabend</i> is heilig: na werktijd bellen of mailen collega’s je liever niet. Collega’s zeggen op het werk vaak <i>Sie</i>, ook als ze al jaren samenwerken.</p>`,
    q: [{ t: 'mc', q: 'Wann sagt man „Mahlzeit!“?', o: ['Am Mittag', 'Am Abend im Bett', 'Am Morgen um sechs'] }] });

  C('de-a2-08', { t: 'Karneval in Köln', place: 'Köln 🇩🇪', icon: '🎭',
    p: [['In Köln beginnt der Karneval am 11. November um 11:11 Uhr.', 'In Keulen begint het carnaval op 11 november om 11.11 uur.'],
      ['Der Höhepunkt ist im Februar, am Rosenmontag. Dann gibt es einen großen Umzug, und von den Wagen wirft man Süßigkeiten und Blumen.', 'Het hoogtepunt is in februari, op Rosenmontag. Dan is er een grote optocht, en vanaf de wagens worden snoep en bloemen gegooid.'],
      ['Die Leute rufen „Kölle Alaaf!“, singen und feiern in den Kneipen. Ich schenke meinen Freunden immer ein buntes Kostüm.', 'De mensen roepen «Kölle Alaaf!», zingen en feesten in de kroegen. Ik geef mijn vrienden altijd een kleurig kostuum.']],
    nl: `<p>Ook Düsseldorf en Mainz vieren groot carnaval. ⚠️ <b>Uitzondering:</b> in Düsseldorf roept men niet <i>Alaaf</i> maar <b>Helau</b>. Reden: de twee steden zijn oude rivalen en elke stad houdt zijn eigen carnavalsroep. Roep in Keulen dus nooit «Helau»!</p>
<p>Op <i>Weiberfastnacht</i>, de donderdag ervoor, knippen vrouwen de stropdassen van mannen af.</p>`,
    q: [{ t: 'mc', q: 'Wann beginnt der Karneval in Köln?', o: ['Am 11. November um 11:11 Uhr', 'Am 1. Januar', 'Im Sommer'] },
      { t: 'mc', q: 'Was ruft man in Köln?', o: ['Kölle Alaaf!', 'Helau!', 'Prost Neujahr!'] }] });

  C('de-a2-09', { t: 'Salzburger Nockerl', place: 'Salzburg 🇦🇹', icon: '🏔️',
    p: [['In Salzburg habe ich zum ersten Mal Salzburger Nockerl gegessen.', 'In Salzburg heb ik voor het eerst Salzburger Nockerl gegeten.'],
      ['Das ist eine warme, süße Nachspeise aus Eischnee. Sie ist leicht wie eine Wolke und sieht aus wie drei kleine Berge mit Schnee.', 'Dat is een warm, zoet nagerecht van opgeklopt eiwit. Het is licht als een wolk en ziet eruit als drie besneeuwde bergjes.'],
      ['Ich würde gern noch einmal hinfahren. Könnten Sie mir ein gutes Restaurant empfehlen?', 'Ik zou er graag nog eens heen gaan. Zou u me een goed restaurant kunnen aanraden?']],
    nl: `<p>De drie bergtoppen staan voor de drie heuvels rond Salzburg. Je moet ze meteen eten, voordat ze inzakken: in het restaurant wacht je er dus even op.</p>
<p>Salzburg is de geboortestad van <b>Mozart</b>; overal kun je <i>Mozartkugeln</i> kopen. Beleefd vragen: <i>Ich würde gern…, Könnten Sie…?</i></p>`,
    q: [{ t: 'mc', q: 'Wie sehen die Salzburger Nockerl aus?', o: ['Wie drei kleine Berge mit Schnee', 'Wie ein Fisch', 'Wie eine Wurst'] }] });

  C('de-a2-10', { t: 'Vier Sprachen, ein Land', place: 'Schweiz 🇨🇭', icon: '🇨🇭',
    p: [['Die Schweiz hat vier Landessprachen: Deutsch, Französisch, Italienisch und Rätoromanisch.', 'Zwitserland heeft vier landstalen: Duits, Frans, Italiaans en Reto-Romaans.'],
      ['In Zürich und Bern sprechen die Leute Schweizerdeutsch. Im Fernsehen und in der Zeitung schreibt man aber Hochdeutsch.', 'In Zürich en Bern spreken de mensen Zwitserduits. Op tv en in de krant schrijft men echter Standaardduits.'],
      ['Ein bekanntes Wort ist „Chuchichäschtli“: der Küchenschrank. Ausländer können es fast nie richtig sagen!', 'Een bekend woord is «Chuchichäschtli»: het keukenkastje. Buitenlanders kunnen het bijna nooit goed uitspreken!']],
    nl: `<p>Zwitserduits is geen accent maar een groep <b>dialecten</b>; Duitsers verstaan het vaak niet. Zwitsers schakelen bij buitenlanders meestal over op Standaardduits.</p>
<p>⚠️ <b>Uitzondering:</b> in Zwitserland schrijft men nooit <b>ß</b>, maar altijd <i>ss</i>: <i>Strasse, gross</i>. Reden: oude Zwitserse typemachines moesten ook Franse en Italiaanse letters hebben, en de ß verdween; in 1938 schaften de scholen in Zürich hem af en de rest volgde.</p>`,
    q: [{ t: 'mc', q: 'Wie viele Landessprachen hat die Schweiz?', o: ['Vier', 'Eine', 'Zwei'] }] });

  /* ───────── B1 ───────── */
  C('de-b1-01', { t: 'Das beste Deutsch aus Hannover?', place: 'Hannover 🇩🇪', icon: '🗣️',
    p: [['Man sagt oft, dass man in Hannover das reinste Hochdeutsch spricht.', 'Men zegt vaak dat in Hannover het zuiverste Standaardduits wordt gesproken.'],
      ['Meiner Meinung nach stimmt das nur zum Teil: Auch in Hannover gibt es einen eigenen Ton, und viele junge Leute sprechen überall ähnlich.', 'Volgens mij klopt dat maar gedeeltelijk: ook in Hannover is er een eigen toon, en veel jongeren spreken overal ongeveer hetzelfde.'],
      ['Andererseits ist es eine schöne Idee: Eine Stadt ohne Dialekt wird zum Vorbild für das ganze Land.', 'Aan de andere kant is het een mooi idee: een stad zonder dialect wordt het voorbeeld voor het hele land.']],
    nl: `<p>Een verklaring: in het noorden spraken mensen vroeger Platduits en leerden ze het Hoogduits als een <b>schrijftaal</b>, letter voor letter. Daardoor klonk hun Hoogduits «netjes». Veel nieuwslezers komen echter uit heel Duitsland.</p>
<p>Duitse discussies zijn vaak <b>direct</b>: je zegt gewoon dat je het ergens niet mee eens bent. Woorden voor je mening: <i>meiner Meinung nach, zum Teil, andererseits</i>.</p>`,
    q: [{ t: 'mc', q: 'Was denkt der Autor über das Hochdeutsch in Hannover?', o: ['Das stimmt nur zum Teil', 'Das stimmt hundertprozentig', 'Dort spricht man nur Dialekt'] }] });

  C('de-b1-02', { t: 'Bach in Leipzig', place: 'Leipzig 🇩🇪', icon: '🎼',
    p: [['Johann Sebastian Bach, der von 1723 bis 1750 in Leipzig lebte, war Kantor an der Thomaskirche.', 'Johann Sebastian Bach, die van 1723 tot 1750 in Leipzig woonde, was cantor van de Thomaskirche.'],
      ['Er leitete den Thomanerchor, einen Knabenchor, den es seit über 800 Jahren gibt.', 'Hij leidde het Thomanerchor, een jongenskoor dat al meer dan 800 jaar bestaat.'],
      ['Heute liegt Bach in der Kirche begraben, in der er so viele Kantaten komponiert hat.', 'Nu ligt Bach begraven in de kerk waarin hij zoveel cantates heeft gecomponeerd.']],
    nl: `<p>Het Thomanerchor werd opgericht in <b>1212</b>. Elke vrijdag en zaterdag zingen de jongens nog in de Thomaskirche, vaak muziek van Bach. In juni is er het grote Bachfest.</p>
<p>Leipzig was ook de stad van de <b>Montagsdemonstrationen</b> van 1989, die hielpen de Muur te laten vallen. Grammatica: <i>der … lebte, den es … gibt, in der er … komponiert hat</i> (betrekkelijke bijzinnen, werkwoord achteraan).</p>`,
    q: [{ t: 'mc', q: 'Wo liegt Bach begraben?', o: ['In der Thomaskirche', 'In Berlin', 'In Wien'] }] });

  C('de-b1-03', { t: 'Fondue und seine Regeln', place: 'Zürich 🇨🇭', icon: '🫕',
    p: [['Wenn du in der Schweiz zu einem Fondue eingeladen wärst, müsstest du ein paar Regeln kennen.', 'Als je in Zwitserland voor een fondue was uitgenodigd, zou je een paar regels moeten kennen.'],
      ['Wenn dein Brot in den Käse fiele, müsstest du eine Runde Getränke bezahlen, oder du müsstest singen.', 'Als je brood in de kaas zou vallen, zou je een rondje drankjes moeten betalen, of zou je moeten zingen.'],
      ['Und am Schluss würde man dir das Beste anbieten: die knusprige Käsekruste am Boden, die „Grossmutter“ heisst.', 'En aan het eind zou men je het lekkerste aanbieden: de knapperige kaaskorst op de bodem, die «grootmoeder» heet.']],
    nl: `<p>Bij fondue drink je volgens de traditie <b>witte wijn of thee</b>, geen koud water: dat zou de kaas in je maag hard maken (dat is bijgeloof, maar veel Zwitsers geloven het). De korst heet ook <i>la religieuse</i> (Frans: de non).</p>
<p>Let op de Zwitserse spelling: <i>heisst</i> met ss. Grammatica: <i>wenn du eingeladen wärst, müsstest du…, wenn es fiele, würde man…</i> (Konjunktiv II).</p>`,
    q: [{ t: 'mc', q: 'Was passiert, wenn dein Brot in den Käse fällt?', o: ['Du bezahlst eine Runde oder singst', 'Du musst nach Hause gehen', 'Nichts'] }] });

  C('de-b1-04', { t: 'Vauban: ein Stadtteil ohne Autos', place: 'Freiburg 🇩🇪', icon: '🚲',
    p: [['Der Stadtteil Vauban in Freiburg wurde auf einem alten Militärgelände gebaut.', 'De wijk Vauban in Freiburg werd gebouwd op een oud militair terrein.'],
      ['Die Häuser werden mit Sonnenenergie geheizt, und viele produzieren mehr Strom, als sie verbrauchen.', 'De huizen worden met zonne-energie verwarmd, en veel produceren meer stroom dan ze verbruiken.'],
      ['Autos dürfen in den Straßen nicht geparkt werden. Die Kinder spielen deshalb auf der Straße, und die Einkäufe werden mit dem Lastenrad gemacht.', 'Auto’s mogen in de straten niet geparkeerd worden. De kinderen spelen daarom op straat, en de boodschappen worden met de bakfiets gedaan.']],
    nl: `<p>Freiburg heet de <b>«groene stad»</b> van Duitsland: veel zon, veel fietsers en een sterke milieubeweging. Wie in Vauban een auto heeft, moet een dure plek kopen in een parkeergarage aan de rand van de wijk.</p>
<p>Duitsers scheiden hun afval in vier of vijf bakken en brengen flessen terug voor <i>Pfand</i>. Grammatica: <i>wurde gebaut, werden geheizt, dürfen nicht geparkt werden</i> (passief).</p>`,
    q: [{ t: 'mc', q: 'Womit werden die Häuser in Vauban geheizt?', o: ['Mit Sonnenenergie', 'Mit Kohle', 'Mit Holz aus dem Wald'] }] });

  C('de-b1-05', { t: 'Die Brüder Grimm', place: 'Kassel 🇩🇪', icon: '📖',
    p: [['Jacob und Wilhelm Grimm lebten viele Jahre in Kassel. Dort sammelten sie alte Märchen.', 'Jacob en Wilhelm Grimm woonden vele jaren in Kassel. Daar verzamelden ze oude sprookjes.'],
      ['Sie hörten den Leuten zu, die ihnen Geschichten erzählten, und schrieben alles auf. 1812 erschien das erste Buch.', 'Ze luisterden naar mensen die hun verhalen vertelden, en schreven alles op. In 1812 verscheen het eerste boek.'],
      ['Die ersten Märchen waren ziemlich grausam. Erst später machten die Brüder sie freundlicher für Kinder.', 'De eerste sprookjes waren behoorlijk wreed. Pas later maakten de broers ze vriendelijker voor kinderen.']],
    nl: `<p>Uit hun verzameling komen <b>Roodkapje, Hans en Grietje, Assepoester en Sneeuwwitje</b>. De handexemplaren staan op de UNESCO-lijst «Memory of the World». Jacob Grimm begon ook aan het grootste Duitse woordenboek; het was pas in 1961 af.</p>
<p>De <i>Deutsche Märchenstraße</i> loopt van Hanau naar Bremen langs plekken uit de sprookjes. In verhalen gebruik je het <b>Präteritum</b>: <i>lebten, sammelten, schrieben, erschien</i>.</p>`,
    q: [{ t: 'mc', q: 'Wie waren die ersten Märchen?', o: ['Ziemlich grausam', 'Sehr lustig', 'Ganz kurz'] }] });

  C('de-b1-06', { t: 'Der Wiener Gemeindebau', place: 'Wien 🇦🇹', icon: '🏢',
    p: [['Fast ein Viertel der Wiener wohnt in einem Gemeindebau, einer Wohnung der Stadt.', 'Bijna een kwart van de Weners woont in een Gemeindebau, een woning van de stad.'],
      ['Der berühmteste ist der Karl-Marx-Hof, dessen Fassade über einen Kilometer lang ist.', 'De beroemdste is de Karl-Marx-Hof, waarvan de gevel meer dan een kilometer lang is.'],
      ['Wegen der niedrigen Mieten und trotz des Wachstums der Stadt gilt Wien als eine der lebenswertesten Städte der Welt.', 'Vanwege de lage huren en ondanks de groei van de stad geldt Wenen als een van de leefbaarste steden ter wereld.']],
    nl: `<p>Na de Eerste Wereldoorlog bouwde het «Rode Wenen» in de jaren 1920 tienduizenden woningen met binnenplaatsen, wasruimtes en kleuterscholen. In veel <i>Gemeindebauten</i> wonen nog steeds mensen met heel verschillende inkomens.</p>
<p>Wenen staat al jaren bovenaan lijstjes van leefbaarste steden. Grammatica: <i>der Wiener, dessen Fassade, wegen der Mieten, trotz des Wachstums, der Welt</i> (Genitiv).</p>`,
    q: [{ t: 'mc', q: 'Wie lang ist die Fassade des Karl-Marx-Hofs?', o: ['Über einen Kilometer', 'Zehn Meter', 'Hundert Meter'] }] });

  C('de-b1-07', { t: 'Die Wiesn', place: 'München 🇩🇪', icon: '🥨',
    p: [['Um das Oktoberfest richtig zu erleben, sollte man früh am Morgen kommen, sonst sind die Zelte voll.', 'Om het Oktoberfest echt te beleven, moet je vroeg in de ochtend komen, anders zitten de tenten vol.'],
      ['Viele Münchner tragen Dirndl oder Lederhose, und man trinkt Bier aus einer Maß, einem Glas mit einem Liter.', 'Veel Münchenaars dragen een dirndl of lederhosen, en je drinkt bier uit een Maß, een glas van een liter.'],
      ['Um gesund zu bleiben, isst man dazu eine Brezel oder ein halbes Hendl und trinkt zwischendurch Wasser.', 'Om gezond te blijven, eet je er een pretzel of een halve kip bij en drink je tussendoor water.']],
    nl: `<p>Het eerste Oktoberfest was in <b>1810</b>, ter ere van de bruiloft van kroonprins Ludwig en prinses Therese; het veld heet daarom <i>Theresienwiese</i>, kortweg <i>Wiesn</i>.</p>
<p>⚠️ <b>Uitzondering:</b> het Oktoberfest begint al in <b>september</b> en eindigt begin oktober. Reden: het feest werd naar voren geschoven omdat het weer in september warmer is en de avonden langer zijn. Grammatica: <i>um … zu erleben, um gesund zu bleiben</i>.</p>`,
    q: [{ t: 'mc', q: 'Was ist eine Maß?', o: ['Ein Glas mit einem Liter Bier', 'Eine Brezel', 'Ein Tanz'] },
      { t: 'mc', q: 'Wann beginnt das Oktoberfest?', o: ['Im September', 'Im November', 'Im Juli'] }] });

  C('de-b1-08', { t: 'Wo stand die Mauer?', place: 'Berlin 🇩🇪', icon: '🧱',
    p: [['Viele Touristen fragen sich, wo die Berliner Mauer genau stand. Das ist heute gar nicht so leicht zu sehen.', 'Veel toeristen vragen zich af waar de Berlijnse Muur precies stond. Dat is nu helemaal niet zo makkelijk te zien.'],
      ['In der Stadt gibt es eine doppelte Reihe von Pflastersteinen, die zeigt, wo die Mauer bis 1989 verlief.', 'In de stad ligt een dubbele rij straatstenen die laat zien waar de Muur tot 1989 liep.'],
      ['Wer wissen möchte, ob noch ein Stück steht, kann zur East Side Gallery gehen: Dort ist die Mauer über einen Kilometer lang bemalt.', 'Wie wil weten of er nog een stuk staat, kan naar de East Side Gallery gaan: daar is de Muur over meer dan een kilometer beschilderd.']],
    nl: `<p>De Muur stond van <b>1961 tot 1989</b> en scheidde Oost- en West-Berlijn. Op 9 november 1989 ging hij open, na een verwarde persconferentie waarin een DDR-politicus zei dat de nieuwe reisregels «direct» golden.</p>
<p>Het beroemde schilderij van de kus tussen Brezjnev en Honecker staat op de East Side Gallery. Grammatica: <i>fragen sich, wo … stand; wissen möchte, ob …</i> (indirecte vragen, werkwoord achteraan).</p>`,
    q: [{ t: 'mc', q: 'Was zeigt die doppelte Reihe von Pflastersteinen?', o: ['Wo die Mauer verlief', 'Wo die U-Bahn fährt', 'Wo es Restaurants gibt'] }] });

  C('de-b1-09', { t: 'Tuffi und die Schwebebahn', place: 'Wuppertal 🇩🇪', icon: '🐘',
    p: [['Die Wuppertaler Schwebebahn hängt seit 1901 an einer Schiene über dem Fluss Wupper.', 'De Wuppertaler zweefspoor hangt sinds 1901 aan een rail boven de rivier de Wupper.'],
      ['Im Juli 1950 wollte ein Zirkus Werbung machen. Er hatte ein junges Elefantenmädchen namens Tuffi in einen Wagen gesetzt.', 'In juli 1950 wilde een circus reclame maken. Het had een jonge olifant, Tuffi, in een wagon gezet.'],
      ['Nachdem die Bahn losgefahren war, bekam Tuffi Angst und sprang aus dem Fenster in den Fluss. Zum Glück war ihr fast nichts passiert.', 'Nadat de trein vertrokken was, werd Tuffi bang en sprong ze uit het raam in de rivier. Gelukkig was haar bijna niets overkomen.']],
    nl: `<p>Tuffi viel zo’n tien meter naar beneden in het ondiepe water en had maar een schrammetje. Ze werd beroemd: op melkpakken en ansichtkaarten, en tot vandaag op souvenirs in Wuppertal.</p>
<p>De <i>Schwebebahn</i> is een van de oudste elektrische hangbanen ter wereld en nog dagelijks in gebruik. Grammatica: <i>hatte gesetzt, nachdem … losgefahren war, war passiert</i> (Plusquamperfekt).</p>`,
    q: [{ t: 'mc', q: 'Was machte Tuffi, nachdem die Bahn losgefahren war?', o: ['Sie sprang in den Fluss', 'Sie schlief ein', 'Sie fuhr bis zum Ende'] }] });

  C('de-b1-10', { t: 'Das erste Auto', place: 'Stuttgart 🇩🇪', icon: '🚗',
    p: [['1886 baute Carl Benz in Mannheim das erste Auto mit Benzinmotor. Kurz danach entwickelte Gottlieb Daimler bei Stuttgart seinen eigenen Wagen.', 'In 1886 bouwde Carl Benz in Mannheim de eerste auto met benzinemotor. Kort daarna ontwikkelde Gottlieb Daimler bij Stuttgart zijn eigen wagen.'],
      ['Bertha Benz, seine Frau, fuhr 1888 ohne ihren Mann 106 Kilometer zu ihrer Mutter. Je weiter sie fuhr, desto mehr Leute wollten das Auto sehen.', 'Bertha Benz, zijn vrouw, reed in 1888 zonder haar man 106 kilometer naar haar moeder. Hoe verder ze reed, hoe meer mensen de auto wilden zien.'],
      ['Werden wir in Zukunft noch selbst fahren? Viele Ingenieure in Stuttgart glauben, dass Autos bald allein fahren werden.', 'Zullen we in de toekomst nog zelf rijden? Veel ingenieurs in Stuttgart denken dat auto’s binnenkort zelf zullen rijden.']],
    nl: `<p>Bertha Benz liet haar man de reis niet eens weten. Onderweg kocht ze benzine bij een <b>apotheek</b>, die daarmee het eerste tankstation werd. Haar route is nu de <i>Bertha Benz Memorial Route</i>.</p>
<p>Stuttgart is de stad van Mercedes-Benz en Porsche. Grammatica: <i>je weiter, desto mehr</i>; <i>werden wir … fahren?, fahren werden</i> (toekomende tijd).</p>`,
    q: [{ t: 'mc', q: 'Wohin fuhr Bertha Benz 1888?', o: ['Zu ihrer Mutter', 'Nach Paris', 'Zum Arzt'] }] });
})(window.SPT);
