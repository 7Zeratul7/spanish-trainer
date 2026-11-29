/* Duits voor Nederlandstaligen — oefengesprekken zonder AI (js/gesprek.js), A1–B1. Uitleg in het Nederlands.
   Optie [tekst, vertaling] = goed; [tekst, '✗ uitleg'] = fout of onhandig. {me} = je voornaam. Uitzonderingen altijd als «Uitzondering» benoemen. */
(function (S) {
  'use strict';
  if (!S.isCourse || !S.isCourse('de-nl')) return;
  const G = S.GESPREKKEN = S.GESPREKKEN || {};
  Object.assign(G, {
    'de-a1-01': { who: 'Lena', turns: [
      ['Hallo! Ich bin Lena. Wie heißt du?', 'Hoi! Ik ben Lena. Hoe heet jij?', [
        ['Hallo Lena! Ich heiße {me}.', 'Hoi Lena! Ik heet {me}.'],
        ['Ich bin {me}. Freut mich!', 'Ik ben {me}. Leuk je te ontmoeten!'],
        ['Ich heet {me}.', '✗ «Heten» is in het Duits «heißen»: «ich heiße».']]],
      ['Woher kommst du?', 'Waar kom je vandaan?', [
        ['Ich komme aus den Niederlanden.', 'Ik kom uit Nederland.'],
        ['Aus Holland, aus Utrecht. Und du?', 'Uit Nederland, uit Utrecht. En jij?'],
        ['Ich komme aus die Niederlande.', '✗ Na «aus» de derde naamval: «aus den Niederlanden».']]],
      ['Ich komme aus München. Wie geht’s?', 'Ik kom uit München. Hoe gaat het?', [
        ['Gut, danke! Und dir?', 'Goed, dank je! En met jou?'],
        ['Super, danke.', 'Super, dank je.'],
        ['Gut, danke! Und du?', 'Begrijpelijk, maar na «Wie geht’s» zeg je «Und dir?» (derde naamval).']]]
    ], end: ['Herzlich willkommen im Team!', 'Hartelijk welkom in het team!'] },

    'de-a1-02': { who: 'Frau Becker', turns: [
      ['Wer ist das auf dem Foto?', 'Wie is dat op de foto?', [
        ['Das ist mein Bruder. Er heißt Tim.', 'Dat is mijn broer. Hij heet Tim.'],
        ['Das sind meine Eltern.', 'Dat zijn mijn ouders.'],
        ['Das ist meine Bruder.', '✗ «Bruder» is mannelijk: «mein Bruder».']]],
      ['Und wie alt ist er?', 'En hoe oud is hij?', [
        ['Er ist zwanzig Jahre alt.', 'Hij is twintig jaar.'],
        ['Er ist zwanzig.', 'Hij is twintig.'],
        ['Er hat zwanzig Jahre.', '✗ Leeftijd gaat met «sein»: «er ist zwanzig».']]],
      ['Haben Sie auch Schwestern?', 'Heeft u ook zussen?', [
        ['Ja, ich habe eine Schwester.', 'Ja, ik heb één zus.'],
        ['Nein, ich habe keine Schwester. Und Sie?', 'Nee, ik heb geen zus. En u?'],
        ['Nein, ich habe nicht eine Schwester.', '✗ «Geen» + zelfstandig naamwoord is «kein»: «keine Schwester».']]]
    ], end: ['Was für eine schöne Familie!', 'Wat een mooie familie!'] },

    'de-a1-03': { who: 'die Kellnerin', turns: [
      ['Grüß Gott! Was darf’s sein?', 'Goedendag! Wat mag het zijn?', [
        ['Einen Kaffee, bitte.', 'Een koffie, alstublieft.'],
        ['Ich hätte gern eine Melange und ein Stück Apfelstrudel.', 'Ik wil graag een melange en een stuk appelstrudel.'],
        ['Ein Kaffee, bitte.', '✗ Bestellen is lijdend voorwerp (vierde naamval): «einen Kaffee».']]],
      ['Sonst noch etwas?', 'Verder nog iets?', [
        ['Nein, danke. Das ist alles.', 'Nee, dank u. Dat is alles.'],
        ['Ja, noch ein Glas Wasser, bitte.', 'Ja, nog een glas water, graag.'],
        ['Nein, dat is alles.', '✗ «Dat» is in het Duits «das».']]],
      ['Gerne. Bitte schön!', 'Graag. Alstublieft!', [
        ['Was macht das?', 'Hoeveel is dat?'],
        ['Zahlen, bitte!', 'Afrekenen, graag!'],
        ['Hoeveel kostet das?', '✗ «Hoeveel» is «wie viel»: «Wie viel kostet das?».']]]
    ], end: ['Das macht 7,80 Euro.', 'Dat is 7,80 euro.'] },

    'de-a1-04': { who: 'Jonas', turns: [
      ['Wann stehst du auf?', 'Hoe laat sta je op?', [
        ['Ich stehe um sieben Uhr auf.', 'Ik sta om zeven uur op.'],
        ['Meistens um halb sieben.', 'Meestal om half zeven.'],
        ['Ich aufstehe um sieben.', '✗ Scheidbaar werkwoord: het voorvoegsel gaat naar het eind: «ich stehe um sieben auf».']]],
      ['Und was machst du am Abend?', 'En wat doe je ’s avonds?', [
        ['Ich koche und sehe fern.', 'Ik kook en kijk tv.'],
        ['Ich gehe oft ins Fitnessstudio.', 'Ik ga vaak naar de sportschool.'],
        ['Ich kijke fern.', '✗ Tv kijken is «fernsehen»: «ich sehe fern».']]],
      ['Ich gehe um elf ins Bett. Und du?', 'Ik ga om elf uur naar bed. En jij?', [
        ['Ich gehe um Mitternacht ins Bett.', 'Ik ga om middernacht naar bed.'],
        ['Ich auch, so um elf.', 'Ik ook, zo rond elf uur.'],
        ['Ich gehe um Mitternacht nach Bett.', '✗ Naar bed is «ins Bett».']]]
    ], end: ['Gut, dann bin ich leise am Abend.', 'Goed, dan ben ik ’s avonds stil.'] },

    'de-a1-05': { who: 'ein Passant', turns: [
      ['Kann ich Ihnen helfen?', 'Kan ik u helpen?', [
        ['Ja, bitte. Wo ist das Hotel Alster?', 'Ja, graag. Waar is Hotel Alster?'],
        ['Entschuldigung, wie komme ich zum Bahnhof?', 'Pardon, hoe kom ik bij het station?'],
        ['Ja, waar ist das Hotel?', '✗ «Waar» is «wo».']]],
      ['Gehen Sie geradeaus und dann die zweite Straße links.', 'Loop rechtdoor en dan de tweede straat links.', [
        ['Also geradeaus, dann die zweite links?', 'Dus rechtdoor, dan de tweede links?'],
        ['Können Sie das bitte wiederholen?', 'Kunt u dat herhalen alstublieft?'],
        ['Also geradeaus, dann rechts?', '✗ Hij zei «links».']]],
      ['Genau. Es ist nicht weit.', 'Precies. Het is niet ver.', [
        ['Vielen Dank!', 'Heel erg bedankt!'],
        ['Danke schön, schönen Tag noch!', 'Dank u wel, nog een fijne dag!'],
        ['Bitte schön!', '✗ «Bitte schön» zeg je als iemand jóu bedankt.']]]
    ], end: ['Gern geschehen!', 'Graag gedaan!'] },

    'de-a1-06': { who: 'die Verkäuferin', turns: [
      ['Guten Tag! Suchen Sie etwas?', 'Goedendag! Zoekt u iets?', [
        ['Ja, ich suche eine Winterjacke.', 'Ja, ik zoek een winterjas.'],
        ['Haben Sie diese Jacke in Blau?', 'Heeft u deze jas in het blauw?'],
        ['Ja, ich suche nach eine Jacke.', '✗ «Suchen» gaat zonder voorzetsel: «ich suche eine Jacke».']]],
      ['Welche Größe brauchen Sie?', 'Welke maat heeft u nodig?', [
        ['Größe M. Kann ich sie anprobieren?', 'Maat M. Mag ik hem passen?'],
        ['Ich glaube, Größe 40.', 'Ik denk maat 40.'],
        ['Größe M. Kann ich sie passen?', '✗ Passen (aantrekken) is «anprobieren». «Passen» = goed zitten.']]],
      ['Die Jacke passt super! Sie kostet 89 Euro.', 'De jas zit perfect! Hij kost 89 euro.', [
        ['Gut, ich nehme sie.', 'Goed, ik neem hem.'],
        ['Hm, das ist mir zu teuer.', 'Hm, dat is me te duur.'],
        ['Gut, ich nehme ihn.', '✗ «Die Jacke» is vrouwelijk: «ich nehme sie».']]]
    ], end: ['Prima. Zahlen Sie bar oder mit Karte?', 'Prima. Betaalt u contant of met de kaart?'] },

    'de-a1-07': { who: 'der Vermieter', turns: [
      ['Das ist die Wohnung. Wie gefällt sie Ihnen?', 'Dit is de woning. Hoe bevalt hij u?', [
        ['Sehr gut! Wie viele Zimmer hat sie?', 'Heel goed! Hoeveel kamers heeft hij?'],
        ['Schön hell! Gibt es einen Balkon?', 'Mooi licht! Is er een balkon?'],
        ['Hoeveel Zimmer hat sie?', '✗ «Hoeveel» is «wie viele».']]],
      ['Drei Zimmer. Die Miete ist 750 Euro warm.', 'Drie kamers. De huur is 750 euro inclusief.', [
        ['Ist die Wohnung ruhig?', 'Is de woning rustig?'],
        ['Sind die Nebenkosten dabei?', 'Zijn de bijkomende kosten inbegrepen?'],
        ['Ist die Wohnung rustig?', '✗ Rustig is «ruhig».']]],
      ['Ja, sehr ruhig. Nehmen Sie sie?', 'Ja, heel rustig. Neemt u hem?', [
        ['Ja, ich nehme sie!', 'Ja, ik neem hem!'],
        ['Ich überlege es mir noch.', 'Ik denk er nog over na.'],
        ['Ich denke darüber nach morgen.', 'Begrijpelijk, maar de volgorde klinkt raar. Zeg «Ich überlege es mir noch».']]]
    ], end: ['Gut, rufen Sie mich an.', 'Goed, belt u me.'] },

    'de-a1-08': { who: 'Luca', turns: [
      ['Was machst du gern in deiner Freizeit?', 'Wat doe je graag in je vrije tijd?', [
        ['Ich spiele gern Fußball.', 'Ik voetbal graag.'],
        ['Ich lese gern und ich wandere.', 'Ik lees graag en ik wandel.'],
        ['Ich spiele graag Fußball.', '✗ «Graag» is «gern».']]],
      ['Wandern wir am Samstag zusammen?', 'Gaan we zaterdag samen wandelen?', [
        ['Gute Idee! Wann treffen wir uns?', 'Goed idee! Hoe laat spreken we af?'],
        ['Gern! Wohin gehen wir?', 'Graag! Waar gaan we heen?'],
        ['Gute Idee! Wann ontmoeten wir uns?', '✗ Afspreken is «sich treffen».']]],
      ['Um neun am Bahnhof?', 'Om negen uur bij het station?', [
        ['Super, bis Samstag!', 'Super, tot zaterdag!'],
        ['Lieber um zehn, geht das?', 'Liever om tien uur, kan dat?'],
        ['Super, tot Samstag!', '✗ «Tot» is «bis»: «bis Samstag».']]]
    ], end: ['Ich freue mich!', 'Ik verheug me erop!'] },

    'de-a1-09': { who: 'Herr Schmidt', turns: [
      ['Wann haben Sie Zeit für ein Meeting?', 'Wanneer heeft u tijd voor een overleg?', [
        ['Am Dienstag habe ich Zeit.', 'Op dinsdag heb ik tijd.'],
        ['Geht es am Mittwoch um zehn?', 'Kan het woensdag om tien uur?'],
        ['Am Dienstag ich habe Zeit.', '✗ Het werkwoord staat op plek twee: «Am Dienstag habe ich Zeit».']]],
      ['Dienstag kann ich leider nicht. Donnerstag?', 'Dinsdag kan ik helaas niet. Donderdag?', [
        ['Donnerstag passt. Um wie viel Uhr?', 'Donderdag past. Hoe laat?'],
        ['Am Donnerstag habe ich leider einen Termin.', 'Donderdag heb ik helaas een afspraak.'],
        ['Donnerstag past.', '✗ «Passen» vervoegt: «Donnerstag passt».']]],
      ['Um 14 Uhr?', 'Om 14 uur?', [
        ['Perfekt, bis Donnerstag!', 'Perfect, tot donderdag!'],
        ['Ja, das geht.', 'Ja, dat kan.'],
        ['Ja, das gaat.', '✗ «Dat kan» is «das geht».']]]
    ], end: ['Super, ich trage es ein.', 'Top, ik zet het in de agenda.'] },

    'de-a1-10': { who: 'Anna', turns: [
      ['Na, wie war dein Wochenende?', 'En, hoe was je weekend?', [
        ['Toll! Ich habe Freunde besucht.', 'Super! Ik heb vrienden bezocht.'],
        ['Ruhig. Ich habe viel geschlafen.', 'Rustig. Ik heb veel geslapen.'],
        ['Toll! Ich habe Freunde besuchen.', '✗ Perfekt: voltooid deelwoord achteraan: «besucht».']]],
      ['Und am Sonntag?', 'En op zondag?', [
        ['Am Sonntag habe ich gekocht.', 'Op zondag heb ik gekookt.'],
        ['Ich habe einen Film gesehen.', 'Ik heb een film gezien.'],
        ['Am Sonntag ich habe gekocht.', '✗ Werkwoord op plek twee: «Am Sonntag habe ich gekocht».']]],
      ['Schön. Ich war im Kino.', 'Leuk. Ik was in de bioscoop.', [
        ['Echt? Welchen Film hast du gesehen?', 'Echt? Welke film heb je gezien?'],
        ['Cool! War der Film gut?', 'Gaaf! Was de film goed?'],
        ['Echt? Welche Film hast du gesehen?', '✗ «Film» is mannelijk, vierde naamval: «welchen Film».']]]
    ], end: ['Er war super, den musst du sehen!', 'Hij was super, die moet je zien!'] },

    'de-a2-01': { who: 'Sabine', turns: [
      ['Wo warst du im Urlaub?', 'Waar was je op vakantie?', [
        ['Ich bin nach Italien gefahren.', 'Ik ben naar Italië gereden.'],
        ['Ich war zwei Wochen in Spanien.', 'Ik was twee weken in Spanje.'],
        ['Ich habe nach Italien gefahren.', '✗ Beweging naar een plek: Perfekt met «sein»: «ich bin gefahren».']]],
      ['Und was hast du gemacht?', 'En wat heb je gedaan?', [
        ['Ich habe viel gegessen und bin jeden Tag geschwommen.', 'Ik heb veel gegeten en elke dag gezwommen.'],
        ['Wir haben eine Radtour gemacht.', 'We hebben een fietstocht gemaakt.'],
        ['Ich habe jeden Tag geschwommen.', '✗ Uitzondering voor Nederlanders: «schwimmen» gaat vaak met «sein»: «ich bin geschwommen».']]],
      ['Ist etwas passiert?', 'Is er iets gebeurd?', [
        ['Ja, ich habe meinen Koffer verloren!', 'Ja, ik ben mijn koffer kwijtgeraakt!'],
        ['Nein, alles war perfekt.', 'Nee, alles was perfect.'],
        ['Ja, ich bin meinen Koffer verloren.', '✗ In het Nederlands «ben kwijtgeraakt», maar Duits: «ich habe verloren».']]]
    ], end: ['Oh nein! Aber trotzdem schön.', 'O nee! Maar toch leuk.'] },

    'de-a2-02': { who: 'Herr Wagner', turns: [
      ['Als ich klein war, mussten wir viel arbeiten.', 'Toen ik klein was, moesten we veel werken.', [
        ['Ich musste nie im Haushalt helfen.', 'Ik hoefde nooit in het huishouden te helpen.'],
        ['Ich konnte jeden Tag draußen spielen.', 'Ik kon elke dag buiten spelen.'],
        ['Ich muss nie helfen, als ich klein war.', '✗ Verleden tijd: «ich musste».']]],
      ['Durftest du lange aufbleiben?', 'Mocht je lang opblijven?', [
        ['Nein, ich durfte nur bis acht aufbleiben.', 'Nee, ik mocht maar tot acht uur opblijven.'],
        ['Am Wochenende durfte ich länger.', 'In het weekend mocht ik langer.'],
        ['Nein, ich durfte nur bis acht aufbleibe.', '✗ Na een modaal werkwoord de infinitief: «aufbleiben».']]],
      ['Und was wolltest du werden?', 'En wat wilde je worden?', [
        ['Ich wollte Pilot werden.', 'Ik wilde piloot worden.'],
        ['Ich wollte immer Tierärztin werden.', 'Ik wilde altijd dierenarts worden.'],
        ['Ich wollte ein Pilot werden.', '✗ Bij beroepen geen lidwoord: «Pilot werden».']]]
    ], end: ['Und jetzt? Träume werden wahr!', 'En nu? Dromen komen uit!'] },

    'de-a2-03': { who: 'Dr. Hoffmann', turns: [
      ['Was fehlt Ihnen denn?', 'Wat scheelt eraan?', [
        ['Ich habe Halsschmerzen und Fieber.', 'Ik heb keelpijn en koorts.'],
        ['Mir ist schlecht und ich habe Kopfschmerzen.', 'Ik ben misselijk en heb hoofdpijn.'],
        ['Ich bin schlecht.', '✗ Misselijk zijn is «mir ist schlecht». «Ich bin schlecht» = ik ben slecht.']]],
      ['Seit wann haben Sie das?', 'Sinds wanneer heeft u dat?', [
        ['Seit drei Tagen.', 'Sinds drie dagen.'],
        ['Seit Montag.', 'Sinds maandag.'],
        ['Seit drei Tage.', '✗ Na «seit» de derde naamval: «seit drei Tagen».']]],
      ['Sie sollten im Bett bleiben.', 'U zou in bed moeten blijven.', [
        ['Darf ich zur Arbeit gehen?', 'Mag ik naar mijn werk?'],
        ['Muss ich Medikamente nehmen?', 'Moet ik medicijnen nemen?'],
        ['Mag ich zur Arbeit gehen?', '✗ Valse vriend: «mögen» = lusten/houden van. Toestemming is «dürfen»: «Darf ich…?».']]]
    ], end: ['Nein, ruhen Sie sich aus. Gute Besserung!', 'Nee, rust uit. Beterschap!'] },

    'de-a2-04': { who: 'Miriam', turns: [
      ['Was machen wir am Samstag?', 'Wat doen we zaterdag?', [
        ['Lass uns wandern, weil das Wetter schön ist.', 'Laten we wandelen, omdat het mooi weer is.'],
        ['Wir können an den See fahren.', 'We kunnen naar het meer gaan.'],
        ['Wandern, weil das Wetter ist schön.', '✗ Na «weil» gaat het werkwoord naar het eind: «weil das Wetter schön ist».']]],
      ['Aber am Sonntag soll es regnen.', 'Maar zondag gaat het regenen.', [
        ['Dann gehen wir ins Museum.', 'Dan gaan we naar het museum.'],
        ['Dann bleiben wir zu Hause und kochen.', 'Dan blijven we thuis en koken we.'],
        ['Dann wir gehen ins Museum.', '✗ Werkwoord op plek twee: «Dann gehen wir».']]],
      ['Gute Idee! Warum ins Museum?', 'Goed idee! Waarom het museum?', [
        ['Weil es dort eine neue Ausstellung gibt.', 'Omdat er een nieuwe tentoonstelling is.'],
        ['Weil ich Kunst liebe.', 'Omdat ik van kunst hou.'],
        ['Weil es gibt dort eine Ausstellung.', '✗ Na «weil» het werkwoord achteraan: «weil es dort eine Ausstellung gibt».']]]
    ], end: ['Perfekt, der Plan steht!', 'Perfect, het plan staat!'] },

    'de-a2-05': { who: 'der Mitarbeiter', turns: [
      ['Guten Tag, wohin möchten Sie?', 'Goedendag, waar wilt u heen?', [
        ['Eine Fahrkarte nach Berlin, bitte.', 'Een kaartje naar Berlijn, alstublieft.'],
        ['Einmal Berlin, hin und zurück, bitte.', 'Eén keer Berlijn, retour, alstublieft.'],
        ['Eine Fahrkarte zu Berlin.', '✗ Naar een stad: «nach Berlin».']]],
      ['Der Zug fährt um 10:15 von Gleis 7.', 'De trein vertrekt om 10:15 van spoor 7.', [
        ['Muss ich umsteigen?', 'Moet ik overstappen?'],
        ['Hat der Zug Verspätung?', 'Heeft de trein vertraging?'],
        ['Muss ich overstappen?', '✗ Overstappen is «umsteigen».']]],
      ['Ja, in Hannover. Das macht 79 Euro.', 'Ja, in Hannover. Dat is 79 euro.', [
        ['Kann ich mit Karte zahlen?', 'Kan ik met de kaart betalen?'],
        ['Gibt es einen günstigeren Tarif?', 'Is er een goedkoper tarief?'],
        ['Kann ich mit Karte betalen?', '✗ Betalen is «zahlen» of «bezahlen».']]]
    ], end: ['Natürlich. Gute Reise!', 'Natuurlijk. Goede reis!'] },

    'de-a2-06': { who: 'Felix', turns: [
      ['Stadt oder Land – was ist besser?', 'Stad of platteland, wat is beter?', [
        ['Das Land ist ruhiger als die Stadt.', 'Het platteland is rustiger dan de stad.'],
        ['In der Stadt gibt es mehr Kultur.', 'In de stad is meer cultuur.'],
        ['Das Land ist ruhiger dan die Stadt.', '✗ «Dan» is «als».']]],
      ['Aber die Mieten sind auf dem Land billiger.', 'Maar de huren zijn op het platteland goedkoper.', [
        ['Stimmt, aber die Stadt ist am interessantesten.', 'Klopt, maar de stad is het interessantst.'],
        ['Ja, und die Luft ist besser.', 'Ja, en de lucht is beter.'],
        ['Ja, und die Luft ist guter.', '✗ Uitzondering: gut – besser – am besten.']]],
      ['Und wo wohnst du am liebsten?', 'En waar woon je het liefst?', [
        ['Am liebsten wohne ich in einer kleinen Stadt.', 'Het liefst woon ik in een kleine stad.'],
        ['Am liebsten auf dem Land.', 'Het liefst op het platteland.'],
        ['Am liebsten ich wohne in der Stadt.', '✗ Werkwoord op plek twee: «Am liebsten wohne ich…».']]]
    ], end: ['Ein guter Kompromiss!', 'Een goed compromis!'] },

    'de-a2-07': { who: 'eine Partygästin', turns: [
      ['Und was machst du beruflich?', 'En wat doe je voor werk?', [
        ['Ich bin Lehrerin an einer Grundschule.', 'Ik ben lerares op een basisschool.'],
        ['Ich arbeite als Ingenieur bei einer Firma.', 'Ik werk als ingenieur bij een bedrijf.'],
        ['Ich bin eine Lehrerin.', '✗ Bij beroepen geen lidwoord: «Ich bin Lehrerin».']]],
      ['Gefällt dir dein Job?', 'Vind je je baan leuk?', [
        ['Ja, ich finde, dass die Arbeit sehr interessant ist.', 'Ja, ik vind dat het werk heel interessant is.'],
        ['Meistens. Ich glaube, dass ich zu viel arbeite.', 'Meestal. Ik denk dat ik te veel werk.'],
        ['Ja, ich finde, dass die Arbeit ist interessant.', '✗ Na «dass» het werkwoord achteraan: «dass die Arbeit interessant ist».']]],
      ['Und deine Kollegen?', 'En je collega’s?', [
        ['Die sind echt nett.', 'Die zijn echt aardig.'],
        ['Ich finde, dass sie sehr hilfsbereit sind.', 'Ik vind dat ze erg behulpzaam zijn.'],
        ['Die sind echt aardig.', '✗ Aardig is «nett». (Duits «artig» = braaf.)']]]
    ], end: ['Klingt nach einem tollen Job!', 'Klinkt als een toffe baan!'] },

    'de-a2-08': { who: 'Julia', turns: [
      ['Was schenken wir meiner Mutter?', 'Wat geven we mijn moeder?', [
        ['Wir schenken ihr ein Buch.', 'We geven haar een boek.'],
        ['Vielleicht einen Schal?', 'Misschien een sjaal?'],
        ['Wir schenken sie ein Buch.', '✗ Aan wie: derde naamval: «ihr».']]],
      ['Und meinem Vater?', 'En mijn vader?', [
        ['Gib ihm doch eine Flasche Wein.', 'Geef hem toch een fles wijn.'],
        ['Wir kaufen ihm einen Kalender.', 'We kopen een kalender voor hem.'],
        ['Gib ihn eine Flasche Wein.', '✗ Derde naamval: «ihm».']]],
      ['Und den Kindern?', 'En de kinderen?', [
        ['Den Kindern schenken wir Spiele.', 'De kinderen geven we spelletjes.'],
        ['Ihnen kaufen wir Schokolade!', 'Voor hen kopen we chocolade!'],
        ['Die Kinder schenken wir Spiele.', '✗ Derde naamval meervoud: «den Kindern».']]]
    ], end: ['Super, dann ab in die Stadt!', 'Super, dan op naar de stad!'] },

    'de-a2-09': { who: 'der Kellner', turns: [
      ['Haben Sie reserviert?', 'Heeft u gereserveerd?', [
        ['Ja, auf den Namen {me}.', 'Ja, op naam van {me}.'],
        ['Nein, haben Sie noch einen Tisch für eine Person?', 'Nee, heeft u nog een tafel voor één persoon?'],
        ['Ja, op den Namen {me}.', '✗ «Op naam van» is «auf den Namen».']]],
      ['Was möchten Sie bestellen?', 'Wat wilt u bestellen?', [
        ['Ich hätte gern das Wiener Schnitzel, bitte.', 'Ik wil graag de wienerschnitzel.'],
        ['Was können Sie empfehlen?', 'Wat kunt u aanraden?'],
        ['Ich will das Schnitzel.', 'Begrijpelijk, maar bot. Beleefder: «Ich hätte gern…».']]],
      ['Hat es geschmeckt?', 'Heeft het gesmaakt?', [
        ['Sehr gut! Die Rechnung, bitte. Stimmt so.', 'Heel lekker! De rekening graag. Laat maar zitten.'],
        ['Ausgezeichnet, danke. Ich möchte zahlen.', 'Uitstekend, dank u. Ik wil graag betalen.'],
        ['Ja, lecker. Die Quittung, bitte.', '✗ Om te betalen vraag je «die Rechnung». Een «Quittung» is een bonnetje achteraf.']]]
    ], end: ['Vielen Dank, einen schönen Abend!', 'Hartelijk dank, een fijne avond!'] },

    'de-a2-10': { who: 'Nico', turns: [
      ['Wie viel Zeit verbringst du am Handy?', 'Hoeveel tijd zit je op je telefoon?', [
        ['Zu viel! Wenn ich aufwache, schaue ich sofort aufs Handy.', 'Te veel! Als ik wakker word, kijk ik meteen op mijn telefoon.'],
        ['Ungefähr drei Stunden am Tag.', 'Ongeveer drie uur per dag.'],
        ['Wenn ich aufwache, ich schaue aufs Handy.', '✗ Na een bijzin vooraan komt meteen het werkwoord: «…, schaue ich».']]],
      ['Und wie entspannst du dich?', 'En hoe ontspan je?', [
        ['Ich entspanne mich beim Lesen.', 'Ik ontspan bij het lezen.'],
        ['Wenn ich müde bin, lege ich mich hin.', 'Als ik moe ben, ga ik liggen.'],
        ['Ich entspanne beim Lesen.', '✗ «Sich entspannen» is wederkerend: «ich entspanne mich».']]],
      ['Ich ärgere mich oft über Nachrichten.', 'Ik erger me vaak aan het nieuws.', [
        ['Ich mich auch! Dann mache ich das Handy aus.', 'Ik ook! Dan zet ik mijn telefoon uit.'],
        ['Ich interessiere mich mehr für Podcasts.', 'Ik ben meer geïnteresseerd in podcasts.'],
        ['Ich interessiere mich mehr in Podcasts.', '✗ «Sich interessieren für»: «für Podcasts».']]]
    ], end: ['Vielleicht sollten wir beide weniger scrollen!', 'Misschien moeten we allebei minder scrollen!'] },

    'de-b1-01': { who: 'Thomas', turns: [
      ['Ich finde, ein Tempolimit ist Unsinn.', 'Ik vind een snelheidslimiet onzin.', [
        ['Meiner Meinung nach wäre es sicherer.', 'Volgens mij zou het veiliger zijn.'],
        ['Das sehe ich anders, weil es weniger Unfälle gäbe.', 'Dat zie ik anders, omdat er minder ongelukken zouden zijn.'],
        ['Na meiner Meinung ist es sicherer.', '✗ Vaste uitdrukking: «meiner Meinung nach».']]],
      ['Aber wir sind doch freie Bürger!', 'Maar we zijn toch vrije burgers!', [
        ['Das stimmt zwar, aber Sicherheit ist wichtiger.', 'Dat klopt wel, maar veiligheid is belangrijker.'],
        ['Einerseits ja, andererseits schadet es der Umwelt.', 'Enerzijds wel, anderzijds schaadt het het milieu.'],
        ['Das klopt, aber…', '✗ «Dat klopt» is «das stimmt».']]],
      ['Na gut, vielleicht 150?', 'Nou goed, misschien 150?', [
        ['Damit könnte ich leben.', 'Daar zou ik mee kunnen leven.'],
        ['Ich bin dafür, dass wir einen Kompromiss finden.', 'Ik ben ervoor dat we een compromis vinden.'],
        ['Ich bin dafür, dass wir finden einen Kompromiss.', '✗ Na «dass» het werkwoord achteraan.']]]
    ], end: ['Siehst du, wir können doch reden!', 'Zie je, we kunnen toch praten!'] },

    'de-b1-02': { who: 'Paul', turns: [
      ['Wer ist die Frau auf dem Foto?', 'Wie is die vrouw op de foto?', [
        ['Das ist die Kollegin, die mir Deutsch beigebracht hat.', 'Dat is de collega die me Duits heeft geleerd.'],
        ['Das ist meine Nachbarin, mit der ich oft koche.', 'Dat is mijn buurvrouw met wie ik vaak kook.'],
        ['Das ist die Kollegin, die hat mir Deutsch beigebracht.', '✗ Betrekkelijke bijzin: werkwoord achteraan: «die mir … beigebracht hat».']]],
      ['Und der Mann?', 'En de man?', [
        ['Das ist der Freund, den ich in Wien kennengelernt habe.', 'Dat is de vriend die ik in Wenen heb leren kennen.'],
        ['Der Mann, dem das Café gehört.', 'De man van wie het café is.'],
        ['Das ist der Freund, der ich kennengelernt habe.', '✗ Lijdend voorwerp: vierde naamval, «den».']]],
      ['Und das Kind?', 'En het kind?', [
        ['Das ist das Kind, dessen Mutter meine beste Freundin ist.', 'Dat is het kind wiens moeder mijn beste vriendin is.'],
        ['Mein Neffe, der gerade fünf geworden ist.', 'Mijn neefje, dat net vijf is geworden.'],
        ['Das Kind, wessen Mutter meine Freundin ist.', '✗ Bezit in een bijzin: «dessen».']]]
    ], end: ['Du kennst ja viele Leute!', 'Jij kent veel mensen!'] },

    'de-b1-03': { who: 'Max', turns: [
      ['Was würdest du machen, wenn du im Lotto gewinnen würdest?', 'Wat zou je doen als je de loterij won?', [
        ['Wenn ich reich wäre, würde ich die Welt bereisen.', 'Als ik rijk was, zou ik de wereld rondreizen.'],
        ['Ich würde ein Haus am Meer kaufen.', 'Ik zou een huis aan zee kopen.'],
        ['Wenn ich reich bin, würde ich reisen.', '✗ Onwerkelijk: «wenn ich reich wäre».']]],
      ['Und würdest du weiterarbeiten?', 'En zou je blijven werken?', [
        ['Wenn ich Zeit hätte, würde ich ein Café eröffnen.', 'Als ik tijd had, zou ik een café openen.'],
        ['Nein, ich hätte keine Lust mehr.', 'Nee, ik zou geen zin meer hebben.'],
        ['Wenn ich Zeit habe, würde ich…', '✗ Onwerkelijk: «wenn ich Zeit hätte».']]],
      ['Und was würdest du mir schenken?', 'En wat zou je mij geven?', [
        ['Ich würde dir ein Auto kaufen!', 'Ik zou een auto voor je kopen!'],
        ['Hätte ich das Geld, bekämst du eine Reise.', 'Als ik het geld had, kreeg jij een reis.'],
        ['Ich würde du ein Auto kaufen.', '✗ Aan wie: derde naamval: «dir».']]]
    ], end: ['Dann spiel mal schnell Lotto!', 'Speel dan maar snel loterij!'] },

    'de-b1-04': { who: 'Herr Krause', turns: [
      ['Willkommen! Haben Sie Fragen zum Müll?', 'Welkom! Heeft u vragen over het afval?', [
        ['Ja, wo wird das Papier entsorgt?', 'Ja, waar wordt het papier weggegooid?'],
        ['Wie wird hier der Müll getrennt?', 'Hoe wordt het afval hier gescheiden?'],
        ['Wo wird das Papier entsorgen?', '✗ Passief: «werden» + voltooid deelwoord: «entsorgt».']]],
      ['Papier kommt in die blaue Tonne.', 'Papier gaat in de blauwe bak.', [
        ['Und wann werden die Tonnen abgeholt?', 'En wanneer worden de bakken opgehaald?'],
        ['Und was passiert mit den Flaschen?', 'En wat gebeurt er met de flessen?'],
        ['Und wann werden die Tonnen abholen?', '✗ Passief: «abgeholt».']]],
      ['Pfandflaschen werden im Supermarkt zurückgegeben.', 'Statiegeldflessen worden in de supermarkt teruggebracht.', [
        ['Ah, das wird bei uns auch so gemacht.', 'Ah, dat wordt bij ons ook zo gedaan.'],
        ['Danke, das ist sehr hilfreich.', 'Dank u, dat is erg nuttig.'],
        ['Ah, das wird bei uns auch so gedoet.', '✗ «Gedaan» is «gemacht».']]]
    ], end: ['Gern. Bei Fragen klingeln Sie einfach!', 'Graag. Bel gewoon aan als u vragen heeft!'] },

    'de-b1-05': { who: 'Clara', turns: [
      ['Erzähl mir eine Geschichte!', 'Vertel me een verhaal!', [
        ['Es war einmal ein Mädchen, das im Wald wohnte.', 'Er was eens een meisje dat in het bos woonde.'],
        ['Als ich sieben war, verlief ich mich im Wald.', 'Toen ik zeven was, verdwaalde ik in het bos.'],
        ['Wenn ich sieben war, verlief ich mich.', '✗ Eenmalig in het verleden: «als», niet «wenn».']]],
      ['Und was passierte dann?', 'En wat gebeurde er toen?', [
        ['Plötzlich sah sie einen Wolf.', 'Plotseling zag ze een wolf.'],
        ['Es wurde dunkel und ich bekam Angst.', 'Het werd donker en ik werd bang.'],
        ['Plötzlich sehte sie einen Wolf.', '✗ Uitzondering: «sehen» is sterk: Präteritum «sah».']]],
      ['Und wie endet die Geschichte?', 'En hoe eindigt het verhaal?', [
        ['Mein Vater fand mich und wir gingen nach Hause.', 'Mijn vader vond me en we gingen naar huis.'],
        ['Und wenn sie nicht gestorben sind, dann leben sie noch heute.', 'En ze leefden nog lang en gelukkig.'],
        ['Mein Vater findete mich.', '✗ Uitzondering: «finden – fand».']]]
    ], end: ['Was für eine Geschichte!', 'Wat een verhaal!'] },

    'de-b1-06': { who: 'der Hausmeister', turns: [
      ['Was kann ich für Sie tun?', 'Wat kan ik voor u doen?', [
        ['Die Heizung funktioniert seit gestern nicht.', 'De verwarming werkt sinds gisteren niet.'],
        ['Ich möchte mich über den Lärm beschweren.', 'Ik wil een klacht indienen over het lawaai.'],
        ['Ich möchte über den Lärm klagen bei Ihnen.', 'Begrijpelijk, maar natuurlijker: «Ich möchte mich über den Lärm beschweren».']]],
      ['Lärm? Von wem?', 'Lawaai? Van wie?', [
        ['Die Nachbarn über mir feiern jede Nacht.', 'De buren boven me feesten elke nacht.'],
        ['Es ist so laut, dass ich nicht schlafen kann.', 'Het is zo lawaaierig dat ik niet kan slapen.'],
        ['Es ist so laut, dass ich kann nicht schlafen.', '✗ Na «dass» het werkwoord achteraan: «dass ich nicht schlafen kann».']]],
      ['Ich spreche mit ihnen. Und die Heizung?', 'Ik praat met ze. En de verwarming?', [
        ['Könnten Sie bitte bald jemanden schicken?', 'Zou u alstublieft snel iemand kunnen sturen?'],
        ['Es wäre nett, wenn sie heute repariert würde.', 'Het zou fijn zijn als die vandaag gerepareerd werd.'],
        ['Sie müssen sofort kommen!', 'Te bot. Beleefder met de Konjunktiv: «Könnten Sie…?».']]]
    ], end: ['Ich schicke heute noch jemanden.', 'Ik stuur vandaag nog iemand.'] },

    'de-b1-07': { who: 'Katrin', turns: [
      ['Hast du gute Vorsätze?', 'Heb je goede voornemens?', [
        ['Ich versuche, mehr Sport zu treiben.', 'Ik probeer meer te sporten.'],
        ['Ich habe vor, weniger Zucker zu essen.', 'Ik ben van plan minder suiker te eten.'],
        ['Ich versuche mehr Sport treiben.', '✗ Na «versuchen» volgt «zu» + infinitief: «mehr Sport zu treiben».']]],
      ['Warum?', 'Waarom?', [
        ['Um fitter zu werden.', 'Om fitter te worden.'],
        ['Damit ich besser schlafe.', 'Zodat ik beter slaap.'],
        ['Um ich fitter werde.', '✗ «Um … zu» + infinitief, of «damit» + bijzin.']]],
      ['Komm doch mit in meinen Sportverein!', 'Kom toch mee naar mijn sportclub!', [
        ['Gern! Ich habe Lust, es auszuprobieren.', 'Graag! Ik heb zin om het te proberen.'],
        ['Gute Idee, statt allein zu joggen.', 'Goed idee, in plaats van alleen te joggen.'],
        ['Gern, ich habe Lust es zu ausprobieren.', '✗ Bij scheidbare werkwoorden komt «zu» ertussen: «auszuprobieren».']]]
    ], end: ['Super, Dienstag um sieben!', 'Super, dinsdag om zeven uur!'] },

    'de-b1-08': { who: 'die Sachbearbeiterin', turns: [
      ['Guten Tag. Was kann ich für Sie tun?', 'Goedendag. Wat kan ik voor u doen?', [
        ['Ich möchte mich anmelden. Können Sie mir sagen, welche Unterlagen ich brauche?', 'Ik wil me inschrijven. Kunt u zeggen welke documenten ik nodig heb?'],
        ['Ich bin neu in Berlin und muss mich anmelden.', 'Ik ben nieuw in Berlijn en moet me inschrijven.'],
        ['Können Sie mir sagen, welche Unterlagen brauche ich?', '✗ Indirecte vraag: werkwoord achteraan: «welche Unterlagen ich brauche».']]],
      ['Pass und Wohnungsgeberbestätigung, bitte.', 'Paspoort en bevestiging van de verhuurder, graag.', [
        ['Hier, bitte. Wissen Sie, wie lange es dauert?', 'Alstublieft. Weet u hoe lang het duurt?'],
        ['Ich weiß nicht, ob ich die Bestätigung dabeihabe.', 'Ik weet niet of ik de bevestiging bij me heb.'],
        ['Wissen Sie, wie lange dauert es?', '✗ Indirecte vraag: «wie lange es dauert».']]],
      ['Fertig. Hier ist Ihre Meldebescheinigung.', 'Klaar. Hier is uw bewijs van inschrijving.', [
        ['Vielen Dank! Könnten Sie mir noch sagen, wo das Finanzamt ist?', 'Hartelijk dank! Kunt u me nog zeggen waar de belastingdienst is?'],
        ['Danke, schönen Tag noch!', 'Dank u, nog een fijne dag!'],
        ['Danke! Wo ist das Finanzamt, können Sie sagen mir?', '✗ Woordvolgorde. Zeg «Können Sie mir sagen, wo das Finanzamt ist?».']]]
    ], end: ['Gern geschehen. Auf Wiedersehen!', 'Graag gedaan. Tot ziens!'] },

    'de-b1-09': { who: 'der Mitarbeiter', turns: [
      ['Was ist passiert?', 'Wat is er gebeurd?', [
        ['Mein Koffer ist nicht angekommen.', 'Mijn koffer is niet aangekomen.'],
        ['Ich hatte ihn in Amsterdam aufgegeben, aber er ist nicht da.', 'Ik had hem in Amsterdam ingecheckt, maar hij is er niet.'],
        ['Mein Koffer hat nicht angekommen.', '✗ «Ankommen» gaat met «sein»: «ist angekommen».']]],
      ['Wie sieht der Koffer aus?', 'Hoe ziet de koffer eruit?', [
        ['Er ist groß, rot und hat einen Aufkleber.', 'Hij is groot, rood en heeft een sticker.'],
        ['Ein schwarzer Koffer mit vier Rädern.', 'Een zwarte koffer met vier wieltjes.'],
        ['Ein schwarz Koffer.', '✗ Bijvoeglijk naamwoord krijgt een uitgang: «ein schwarzer Koffer».']]],
      ['Wir schicken ihn Ihnen nach, sobald er da ist.', 'We sturen hem na zodra hij er is.', [
        ['Kann ich bis dahin Kleidung kaufen und die Kosten erstattet bekommen?', 'Kan ik tot dan kleding kopen en de kosten vergoed krijgen?'],
        ['Danke. Hier ist meine Adresse.', 'Dank u. Hier is mijn adres.'],
        ['Nachdem ich angekommen war, war mein Koffer weg. Danke.', 'Klopt, maar je beantwoordt de vraag niet. Vraag naar de oplossing.']]]
    ], end: ['Natürlich. Bewahren Sie die Quittungen auf.', 'Natuurlijk. Bewaar de bonnetjes.'] },

    'de-b1-10': { who: 'Jan', turns: [
      ['Wie wird die Welt in 50 Jahren aussehen?', 'Hoe ziet de wereld er over 50 jaar uit?', [
        ['Ich glaube, Roboter werden viele Jobs übernehmen.', 'Ik denk dat robots veel banen overnemen.'],
        ['Wir werden wahrscheinlich weniger Auto fahren.', 'We zullen waarschijnlijk minder autorijden.'],
        ['Roboter werden viele Jobs übernommen.', '✗ Toekomst: «werden» + infinitief: «übernehmen».']]],
      ['Macht dir das Angst?', 'Maakt dat je bang?', [
        ['Je mehr ich darüber lese, desto ruhiger werde ich.', 'Hoe meer ik erover lees, hoe rustiger ik word.'],
        ['Ein bisschen. Je schneller die Technik, desto größer die Risiken.', 'Een beetje. Hoe sneller de techniek, hoe groter de risico’s.'],
        ['Je mehr ich lese, je ruhiger ich werde.', '✗ «Hoe … hoe» is «je … desto», en na «desto» volgt het werkwoord: «desto ruhiger werde ich».']]],
      ['Und was wirst du selbst tun?', 'En wat ga jij zelf doen?', [
        ['Ich werde weiter Sprachen lernen!', 'Ik blijf talen leren!'],
        ['Ich werde versuchen, flexibel zu bleiben.', 'Ik ga proberen flexibel te blijven.'],
        ['Ich werde weiter Sprachen gelernt.', '✗ Na «werden» de infinitief: «lernen».']]]
    ], end: ['Kluge Antwort!', 'Wijs antwoord!'] }
  });
})(window.SPT);
