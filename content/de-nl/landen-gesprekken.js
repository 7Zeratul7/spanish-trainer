/* «Op reis» (Duits, uitleg in het Nederlands): een vast oefengesprek per land zonder AI (id 'pais-de-<land>').
   Hoort bij content/de-nl/landen-praten.js. Optie [tekst, vertaling] = goed; [tekst, '✗ uitleg'] = fout of onhandig.
   De ander praat zoals in het land (lokale woorden staan in de vertaling uitgelegd); jij praat gewoon standaard-Duits.
   Uitzonderingen altijd als «Uitzondering» benoemen, met de reden. */
(function (S) {
  'use strict';
  if (!S.isCourse || !S.isCourse('de-nl')) return;
  const G = S.GESPREKKEN = S.GESPREKKEN || {};
  const P = id => 'pais-de-' + id;
  Object.assign(G, {
    [P('de')]: { who: 'Herr Krause', turns: [
      ['Na? Wat darf’s sein?', 'En? Wat mag het zijn? (Berlijns: «wat» = was; «darf’s» = darf es. Kortaf, maar niet onvriendelijk.)', [
        ['Guten Morgen! Zwei Schrippen, bitte.', 'Goedemorgen! Twee broodjes, alstublieft. (Uitzondering: «Schrippe» = broodje in Berlijn; elders zeg je «Brötchen».)'],
        ['Zwei Brötchen und einen Kaffee, bitte.', 'Twee broodjes en een koffie, alstublieft.'],
        ['Zwei Brötchen und ein Kaffee, bitte.', '✗ «Der Kaffee» is mannelijk; na «und» bestel je in de 4e naamval: «einen Kaffee».']]],
      ['Kaffee mit Milch oder schwarz?', 'Koffie met melk of zwart?', [
        ['Mit Milch, bitte.', 'Met melk, alstublieft.'],
        ['Schwarz, bitte. Was kostet das?', 'Zwart, alstublieft. Wat kost dat?'],
        ['Mit Milch, bitte schön danke.', '✗ «Bitte schön» en «danke» door elkaar klinkt raar. Zeg «Mit Milch, bitte».']]],
      ['Macht vier Euro zwanzig. Passt so?', 'Dat is vier euro twintig. Klopt zo? («Passt so» = laat maar zitten / klopt zo.)', [
        ['Hier sind fünf Euro. Stimmt so!', 'Hier is vijf euro. Laat maar zitten! («Stimmt so» = houd het wisselgeld.)'],
        ['Kann ich mit Karte zahlen?', 'Kan ik met de kaart betalen?'],
        ['Hier ist fünf Euro.', '✗ Bij een meervoud hoort «sind»: «Hier sind fünf Euro».']]]
    ], end: ['Danke. Schönen Tag noch!', 'Dank je. Nog een fijne dag!'] },

    [P('at')]: { who: 'Herr Franz', turns: [
      ['Grüß Gott! Was darf ich Ihnen bringen, der Herr?', 'Goedendag! Wat mag ik u brengen, meneer? («Grüß Gott» = goedendag, Oostenrijks en Zuid-Duits.)', [
        ['Grüß Gott! Eine Melange, bitte.', 'Goedendag! Een melange, alstublieft. (Melange = Weense koffie met opgeschuimde melk.)'],
        ['Guten Tag! Was empfehlen Sie?', 'Goedendag! Wat raadt u aan?'],
        ['Grüß Gott! Ein Melange, bitte.', '✗ «Die Melange» is vrouwelijk: «eine Melange».']]],
      ['Sehr gern. Dazu ein Stück Sachertorte oder einen Apfelstrudel?', 'Heel graag. Een stuk Sachertaart of appelstrudel erbij?', [
        ['Ein Stück Sachertorte mit Schlag, bitte.', 'Een stuk Sachertaart met slagroom, alstublieft. (Uitzondering: «Schlag» = slagroom in Wenen; in Duitsland «Sahne».)'],
        ['Einen Apfelstrudel, bitte.', 'Een appelstrudel, alstublieft.'],
        ['Ein Stück Sachertorte mit Sahnen.', '✗ Slagroom is geen meervoud: «mit Sahne» (in Wenen: «mit Schlag»).']]],
      ['Darf’s sonst noch etwas sein?', 'Mag het verder nog iets zijn?', [
        ['Nein, danke. Zahlen, bitte!', 'Nee, dank u. Mag ik afrekenen?'],
        ['Die Rechnung, bitte.', 'De rekening, alstublieft.'],
        ['Nein, danke. Bezahlen mir, bitte!', '✗ Afrekenen vraag je met «Zahlen, bitte!» of «Ich möchte zahlen».']]]
    ], end: ['Sehr wohl. Baba und auf Wiederschauen!', 'Zeer wel. Doei en tot ziens! («Baba» = doei, Weens; «Auf Wiederschauen» = Oostenrijks voor «Auf Wiedersehen».)'] },

    [P('ch')]: { who: 'Frau Meier', turns: [
      ['Grüezi! Wohin möchten Sie fahren?', 'Goedendag! Waar wilt u heen? («Grüezi» = goedendag, Zwitsers.)', [
        ['Grüezi! Ein Billett nach Luzern, bitte.', 'Goedendag! Een kaartje naar Luzern, alstublieft. (Uitzondering: «das Billett» = het kaartje in Zwitserland; in Duitsland «die Fahrkarte».)'],
        ['Guten Tag! Eine Fahrkarte nach Luzern, bitte.', 'Goedendag! Een kaartje naar Luzern, alstublieft.'],
        ['Ein Billett zu Luzern, bitte.', '✗ Naar een stad is «nach»: «nach Luzern».']]],
      ['Einfach oder retour?', 'Enkele reis of retour? (Uitzondering: «retour» is Zwitsers; in Duitsland zeg je «hin und zurück».)', [
        ['Retour, bitte. Was kostet das?', 'Retour, alstublieft. Wat kost dat?'],
        ['Einfach, bitte.', 'Enkele reis, alstublieft.'],
        ['Retour, bitte. Was kostet es das?', '✗ Dubbel: «Was kostet das?».']]],
      ['Das macht fünfzig Franken. Der Zug fährt um zehn Uhr auf Gleis sieben.', 'Dat is vijftig frank. De trein vertrekt om tien uur van spoor zeven.', [
        ['Merci vielmals! Kann ich mit Karte zahlen?', 'Hartelijk dank! Kan ik met de kaart betalen? («Merci» hoor je in Zwitserland heel vaak, ook in het Duits.)'],
        ['Vielen Dank! Auf Wiedersehen.', 'Hartelijk dank! Tot ziens.'],
        ['Danke! Der Zug fahrt um zehn Uhr?', '✗ «Fahren» krijgt bij er/sie/es een umlaut: «der Zug fährt».']]]
    ], end: ['Gern geschehen. Uf Wiederluege und gute Reise!', 'Graag gedaan. Tot ziens en goede reis! («Uf Wiederluege» = tot ziens, Zwitserduits.)'] },

    [P('li')]: { who: 'Herr Marxer', turns: [
      ['Hoi und willkommen in Vaduz! Wie kann ich helfen?', 'Hoi en welkom in Vaduz! Hoe kan ik helpen? («Hoi» = gewone groet in Liechtenstein, ook tegen onbekenden.)', [
        ['Hoi! Was kann man hier sehen?', 'Hoi! Wat kun je hier zien?'],
        ['Guten Tag! Ich möchte einen Stempel in meinen Pass.', 'Goedendag! Ik wil graag een stempel in mijn paspoort.'],
        ['Hoi! Was kann man hier zu sehen?', '✗ Na «kann» komt het werkwoord zonder «zu»: «Was kann man hier sehen?».']]],
      ['Das Schloss vom Fürsten, das Kunstmuseum und die Weinberge. Und natürlich den Stempel!', 'Het kasteel van de vorst, het kunstmuseum en de wijngaarden. En natuurlijk de stempel!', [
        ['Super! Was kostet der Stempel?', 'Super! Wat kost de stempel?'],
        ['Kann man das Schloss besuchen?', 'Kun je het kasteel bezoeken?'],
        ['Super! Was kostet die Stempel?', '✗ «Der Stempel» is mannelijk.']]],
      ['Drei Franken. Das Schloss ist privat, da wohnt der Fürst. Aber die Aussicht ist toll!', 'Drie frank. Het kasteel is privé, daar woont de vorst. Maar het uitzicht is geweldig!', [
        ['Dann nehme ich einen Stempel, bitte.', 'Dan neem ik een stempel, alstublieft.'],
        ['Vielen Dank für die Tipps!', 'Hartelijk dank voor de tips!'],
        ['Dann ich nehme einen Stempel.', '✗ Na «dann» staat het werkwoord op de tweede plek: «Dann nehme ich…».']]]
    ], end: ['Bitte sehr! Schöne Zeit im Ländle!', 'Alstublieft! Fijne tijd in het landje! («das Ländle» = koosnaam voor Liechtenstein.)'] },

    [P('lu')]: { who: 'Frau Schmit', turns: [
      ['Moien! Bonjour! Hallo! Was darf’s sein?', 'Hallo! Goedendag! Hallo! Wat mag het zijn? («Moien» = hallo, Luxemburgs. Ze probeert drie talen tegelijk.)', [
        ['Moien! Einen Kaffee, bitte.', 'Hallo! Een koffie, alstublieft.'],
        ['Hallo! Einen Kaffee und ein Croissant, bitte.', 'Hallo! Een koffie en een croissant, alstublieft.'],
        ['Moien! Ein Kaffee, bitte.', '✗ «Der Kaffee» is mannelijk; je bestelt in de 4e naamval: «einen Kaffee».']]],
      ['Gerne. Sie sprechen Deutsch? Hier sprechen wir Luxemburgisch, Französisch und Deutsch.', 'Graag. U spreekt Duits? Hier spreken we Luxemburgs, Frans en Duits.', [
        ['Drei Sprachen! Welche sprechen Sie am meisten?', 'Drie talen! Welke spreekt u het meest?'],
        ['Ein bisschen. Ich lerne noch.', 'Een beetje. Ik ben nog aan het leren.'],
        ['Drei Sprachen! Welcher sprechen Sie am meisten?', '✗ «Die Sprache» is vrouwelijk; in het meervoud: «Welche…».']]],
      ['Zu Hause Luxemburgisch, bei der Arbeit Französisch, und im Fernsehen oft Deutsch. Hier, Ihr Kaffee.', 'Thuis Luxemburgs, op het werk Frans, en op tv vaak Duits. Hier, uw koffie.', [
        ['Merci! Das ist sehr interessant.', 'Dank u! Dat is heel interessant. («Merci» zeggen ze in Luxemburg ook in het Duits.)'],
        ['Danke schön! Ich zahle mit Karte.', 'Dank u wel! Ik betaal met de kaart.'],
        ['Danke! Das ist sehr interessiert.', '✗ Iets is «interessant»; «interessiert» zeg je van een persoon.']]]
    ], end: ['Gär geschitt! Äddi!', 'Graag gedaan! Dag! (Luxemburgs: «gär geschitt» = graag gedaan; «Äddi» = dag.)'] },

    [P('be')]: { who: 'Frau Schmitz', turns: [
      ['Guten Tag! Eine Portion Fritten?', 'Goedendag! Een portie friet? (In Oost-België zeg je «Fritten», net als in Nederland «friet».)', [
        ['Ja, eine große Portion mit Mayo, bitte.', 'Ja, een grote portie met mayo, alstublieft.'],
        ['Guten Tag! Eine kleine Portion mit Ketchup, bitte.', 'Goedendag! Een kleine portie met ketchup, alstublieft.'],
        ['Ja, ein große Portion, bitte.', '✗ «Die Portion» is vrouwelijk: «eine große Portion».']]],
      ['Das macht vier Euro fünfzig. Sie kommen aus den Niederlanden, oder?', 'Dat is vier euro vijftig. U komt uit Nederland, toch?', [
        ['Ja, genau. Und Sie sprechen Deutsch und Französisch?', 'Ja, precies. En u spreekt Duits en Frans?'],
        ['Ja! Woran hören Sie das?', 'Ja! Waaraan hoort u dat?'],
        ['Ja, ich komme aus Niederlanden.', '✗ «Die Niederlande» heeft een lidwoord: «aus den Niederlanden».']]],
      ['Ja, und ein bisschen Niederländisch. Belgien hat drei Amtssprachen!', 'Ja, en een beetje Nederlands. België heeft drie officiële talen!', [
        ['Toll! Vielen Dank und guten Appetit mir!', '✗ «Guten Appetit» wens je een ander, niet jezelf. Zeg «Vielen Dank!».'],
        ['Das ist toll! Vielen Dank.', 'Dat is geweldig! Hartelijk dank.'],
        ['Drei Sprachen! Hier ist das Geld.', 'Drie talen! Hier is het geld.']]]
    ], end: ['Bitte schön! Schönen Tag noch in Eupen!', 'Graag gedaan! Nog een fijne dag in Eupen!'] }
  });
})(window.SPT);
