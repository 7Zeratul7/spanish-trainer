/* Duits voor Nederlandstaligen — oefengesprekken zonder AI (js/gesprek.js), B2–C2. Uitleg in het Nederlands.
   Optie [tekst, vertaling] = goed; [tekst, '✗ uitleg'] = fout of onhandig. Uitzonderingen altijd als «Uitzondering» benoemen. */
(function (S) {
  'use strict';
  if (!S.isCourse || !S.isCourse('de-nl')) return;
  const G = S.GESPREKKEN = S.GESPREKKEN || {};
  Object.assign(G, {
    'de-b2-01': { who: 'Stefan', turns: [
      ['Und, wie lief das Vorstellungsgespräch?', 'En, hoe ging het sollicitatiegesprek?', [
        ['Nicht so gut. Ich hätte mich besser vorbereiten sollen.', 'Niet zo goed. Ik had me beter moeten voorbereiden.'],
        ['Mittelmäßig. Ich hätte mehr Fragen stellen sollen.', 'Matig. Ik had meer vragen moeten stellen.'],
        ['Ich hätte mich besser vorbereiten gesollt.', '✗ Uitzondering: bij een modaal werkwoord met infinitief gebruik je geen deelwoord maar een dubbele infinitief: «hätte … vorbereiten sollen».']]],
      ['Was ist denn schiefgelaufen?', 'Wat ging er mis?', [
        ['Ich konnte die Frage nach meinen Schwächen nicht beantworten.', 'Ik kon de vraag naar mijn zwakke punten niet beantwoorden.'],
        ['Ich war so nervös, dass ich den Namen des Chefs vergessen habe.', 'Ik was zo zenuwachtig dat ik de naam van de baas vergat.'],
        ['Ich war so nervös, dass ich habe den Namen vergessen.', '✗ Na «dass» het werkwoord achteraan: «dass ich den Namen vergessen habe».']]],
      ['Na ja, das passiert.', 'Ach ja, dat gebeurt.', [
        ['Was hättest du an meiner Stelle gemacht?', 'Wat had jij in mijn plaats gedaan?'],
        ['Hättest du dich auch so gefühlt?', 'Had jij je ook zo gevoeld?'],
        ['Was würdest du an meiner Stelle gemacht?', '✗ Over het verleden: «Was hättest du … gemacht?».']]]
    ], end: ['Beim nächsten Mal klappt’s bestimmt!', 'Volgende keer lukt het vast!'] },

    'de-b2-02': { who: 'Dirk', turns: [
      ['Wusstest du, dass Einhörner in Schottland entdeckt wurden?', 'Wist je dat er in Schotland eenhoorns zijn ontdekt?', [
        ['Wo hast du das denn gelesen?', 'Waar heb je dat gelezen?'],
        ['Echt? Welche Quelle hast du dafür?', 'Echt? Wat is je bron?'],
        ['Wow, das glaube ich sofort!', 'Leuk, maar je vraagt niet door naar de bron.']]],
      ['Auf einem Blog. Der Autor sagt, er habe es selbst gesehen.', 'Op een blog. De schrijver zegt dat hij het zelf gezien heeft.', [
        ['In der Zeitung stand, es gebe keine Beweise.', 'In de krant stond dat er geen bewijs is.'],
        ['Ein Experte sagt, das Foto sei bearbeitet.', 'Een expert zegt dat de foto bewerkt is.'],
        ['Ein Experte sagt, das Foto ist sei bearbeitet.', '✗ Indirecte rede: alleen Konjunktiv I: «das Foto sei bearbeitet».']]],
      ['Hm. Wie finden wir die Wahrheit?', 'Hm. Hoe vinden we de waarheid?', [
        ['Lass uns einen Faktencheck machen.', 'Laten we het factchecken.'],
        ['Wir sollten seriöse Nachrichtenseiten vergleichen.', 'We moeten serieuze nieuwssites vergelijken.'],
        ['Wir sollten Nachrichten vergleichen gehen werden.', '✗ Te veel werkwoorden. Zeg «Wir sollten Nachrichten vergleichen».']]]
    ], end: ['Okay, vielleicht doch keine Einhörner…', 'Oké, misschien toch geen eenhoorns…'] },

    'de-b2-03': { who: 'Herr Yilmaz', turns: [
      ['Na, Probleme mit dem Müll?', 'Zo, problemen met het afval?', [
        ['Ja. Wohin kommen Joghurtbecher?', 'Ja. Waar gaan yoghurtbekers heen?'],
        ['Ehrlich gesagt verstehe ich das System nicht.', 'Eerlijk gezegd snap ik het systeem niet.'],
        ['Ja. Wo kommen Joghurtbecher hin rein?', '✗ Dubbelop. Zeg «Wohin kommen Joghurtbecher?».']]],
      ['In die gelbe Tonne. Aber Glas darf nicht in den Restmüll geworfen werden.', 'In de gele bak. Maar glas mag niet bij het restafval.', [
        ['Und wo darf Altglas entsorgt werden?', 'En waar mag oud glas weggegooid worden?'],
        ['Verstehe. Muss Papier auch getrennt werden?', 'Snap ik. Moet papier ook gescheiden worden?'],
        ['Und wo darf Altglas entsorgt worden?', '✗ Passief met modaal werkwoord: «entsorgt werden».']]],
      ['Am Container an der Ecke, aber nicht sonntags!', 'In de container op de hoek, maar niet op zondag!', [
        ['Wo kann ich die Regeln nachlesen?', 'Waar kan ik de regels nalezen?'],
        ['Gibt es dafür einen Abfallkalender?', 'Is er een afvalkalender?'],
        ['Warum nicht sonntags? Das ist ja lächerlich.', 'Begrijpelijk, maar weinig diplomatiek tegen de buurman. In Duitsland is de zondag een rustdag.']]]
    ], end: ['Im Internet, auf der Seite der Stadt.', 'Op internet, op de site van de stad.'] },

    'de-b2-04': { who: 'Dr. Gruber', turns: [
      ['Was führt Sie zu mir?', 'Waarvoor komt u?', [
        ['Ich bin zwar müde, aber ich kann nicht schlafen.', 'Ik ben wel moe, maar ik kan niet slapen.'],
        ['Ich habe weder Energie noch Appetit.', 'Ik heb geen energie en geen eetlust.'],
        ['Ich habe weder Energie oder Appetit.', '✗ «Noch … noch» is «weder … noch».']]],
      ['Wie viel arbeiten Sie?', 'Hoeveel werkt u?', [
        ['Sehr viel, oft bis spät in die Nacht.', 'Heel veel, vaak tot laat in de nacht.'],
        ['Zu viel, und ich mache kaum Pausen.', 'Te veel, en ik neem nauwelijks pauze.'],
        ['Zu viel, ich mache keine Pausen nicht.', '✗ Dubbele ontkenning bestaat niet in het Duits: «keine Pausen».']]],
      ['Sie haben Stress. Sie sollten kürzertreten.', 'U heeft stress. U moet het rustiger aan doen.', [
        ['Was genau sollte ich ändern?', 'Wat moet ik precies veranderen?'],
        ['Würde mir eine Krankschreibung helfen?', 'Zou een ziekmelding helpen?'],
        ['Was muss ich ganz anders doen?', '✗ «Doen» is «machen» of «tun».']]]
    ], end: ['Mehr Bewegung, weniger Bildschirm. Gute Besserung!', 'Meer bewegen, minder scherm. Beterschap!'] },

    'de-b2-05': { who: 'Markus', turns: [
      ['Ich überlege, aufs Land zu ziehen. Was meinst du?', 'Ik overweeg naar het platteland te verhuizen. Wat vind jij?', [
        ['Warum willst du denn weg aus der Stadt?', 'Waarom wil je weg uit de stad?'],
        ['Spannend! Was sind deine Gründe?', 'Spannend! Wat zijn je redenen?'],
        ['Warum willst du weg aus die Stadt?', '✗ Na «aus» de derde naamval: «aus der Stadt».']]],
      ['Die steigenden Mieten machen mich fertig.', 'De stijgende huren maken me kapot.', [
        ['Verstehe. Aber denk an die fehlenden Ärzte auf dem Land.', 'Snap ik. Maar denk aan het gebrek aan artsen op het platteland.'],
        ['Und die schlechte Busverbindung?', 'En de slechte busverbinding?'],
        ['Aber denk an die fehlende Ärzte.', '✗ Na «die» meervoud krijgt het bijvoeglijk naamwoord -en: «die fehlenden Ärzte».']]],
      ['Und du, was würdest du wählen?', 'En jij, wat zou jij kiezen?', [
        ['Ich würde in der Stadt bleiben, trotz der Mieten.', 'Ik zou in de stad blijven, ondanks de huren.'],
        ['Ich würde ein Dorf mit guter Zugverbindung suchen.', 'Ik zou een dorp met een goede treinverbinding zoeken.'],
        ['Ich würde in der Stadt bleiben, trotz die Mieten.', '✗ Na «trotz» de tweede naamval: «trotz der Mieten».']]]
    ], end: ['Gute Idee, ich schaue mal.', 'Goed idee, ik ga eens kijken.'] },

    'de-b2-06': { who: 'Tobias', turns: [
      ['Schau mal, die erste Glühbirne!', 'Kijk, de eerste gloeilamp!', [
        ['Wer hat sie eigentlich erfunden?', 'Wie heeft die eigenlijk uitgevonden?'],
        ['Erstaunlich! Wann wurde sie erfunden?', 'Verbazingwekkend! Wanneer werd die uitgevonden?'],
        ['Wer hat sie eigentlich uitgevonden?', '✗ Uitvinden is «erfinden»: «erfunden».']]],
      ['Und welche Erfindung findest du wichtig?', 'En welke uitvinding vind jij belangrijk?', [
        ['Das Fahrrad, ein Gerät, dessen Erfindung alles verändert hat.', 'De fiets, een apparaat waarvan de uitvinding alles veranderde.'],
        ['Den Buchdruck, ohne den es keine Zeitungen gäbe.', 'De boekdrukkunst, zonder welke er geen kranten zouden zijn.'],
        ['Das Fahrrad, ein Gerät, wessen Erfindung alles verändert hat.', '✗ In een betrekkelijke bijzin: «dessen».']]],
      ['Und was gefällt dir hier am besten?', 'En wat bevalt je hier het best?', [
        ['Das Beste, was ich hier gesehen habe, ist die Dampfmaschine.', 'Het beste wat ik hier gezien heb, is de stoommachine.'],
        ['Alles, was mit Raumfahrt zu tun hat.', 'Alles wat met ruimtevaart te maken heeft.'],
        ['Das Beste, das ich gesehen habe…', '✗ Uitzondering: na «das Beste», «alles», «nichts» gebruik je «was», niet «das».']]]
    ], end: ['Dann ab zur Raumfahrt-Abteilung!', 'Dan op naar de ruimtevaartafdeling!'] },

    'de-b2-07': { who: 'Herr Lehmann', turns: [
      ['Hier stand früher die Mauer. Ich war damals dabei.', 'Hier stond vroeger de Muur. Ik was er toen bij.', [
        ['Darf ich fragen, wie Sie den 9. November erlebt haben?', 'Mag ik vragen hoe u 9 november beleefd heeft?'],
        ['Wo waren Sie, als die Mauer fiel?', 'Waar was u toen de Muur viel?'],
        ['Wo waren Sie, wenn die Mauer fiel?', '✗ Eenmalig in het verleden: «als».']]],
      ['Ich habe die ganze Nacht gefeiert!', 'Ik heb de hele nacht gefeest!', [
        ['Das wird eine unglaubliche Nacht gewesen sein.', 'Dat zal een ongelooflijke nacht geweest zijn.'],
        ['Sie werden sicher nie vergessen haben, wie es war.', 'U zult vast nooit vergeten zijn hoe het was.'],
        ['Das wird eine unglaubliche Nacht sein gewesen.', '✗ Volgorde: «gewesen sein».']]],
      ['Seitdem hat sich viel verändert.', 'Sindsdien is er veel veranderd.', [
        ['Was hat sich für Sie am meisten verändert?', 'Wat is er voor u het meest veranderd?'],
        ['Finden Sie, dass Ost und West zusammengewachsen sind?', 'Vindt u dat Oost en West naar elkaar zijn toegegroeid?'],
        ['Was ist sich am meisten verändert?', '✗ «Sich verändern» gaat met «haben»: «Was hat sich verändert?».']]]
    ], end: ['Fast alles. Aber das ist eine lange Geschichte.', 'Bijna alles. Maar dat is een lang verhaal.'] },

    'de-b2-08': { who: 'Florian', turns: [
      ['Ich rede nie wieder mit Lukas!', 'Ik praat nooit meer met Lukas!', [
        ['Was ist denn los?', 'Wat is er aan de hand?'],
        ['Oh je, was hat er denn gemacht?', 'O jee, wat heeft hij gedaan?'],
        ['Was ist denn los mit?', '✗ Zonder «mit»: «Was ist denn los?».']]],
      ['Er hat meinen Geburtstag vergessen!', 'Hij is mijn verjaardag vergeten!', [
        ['Das verstehe ich, das ist echt ärgerlich.', 'Dat begrijp ik, dat is echt vervelend.'],
        ['Vielleicht hatte er einfach viel Stress?', 'Misschien had hij gewoon veel stress?'],
        ['Er ist deinen Geburtstag vergessen?', '✗ «Vergessen» gaat met «haben»: «Er hat … vergessen».']]],
      ['Hm. Was soll ich machen?', 'Hm. Wat moet ik doen?', [
        ['Ruf ihn doch mal an.', 'Bel hem toch eens.'],
        ['Sprich doch mal mit ihm, bevor du ihn abschreibst.', 'Praat toch eens met hem voordat je hem afschrijft.'],
        ['Ruf ihn doch mal op.', '✗ Opbellen is «anrufen»: «Ruf ihn doch mal an».']]]
    ], end: ['Okay, ich rufe ihn heute Abend an.', 'Oké, ik bel hem vanavond.'] },

    'de-b2-09': { who: 'der Bäcker', turns: [
      ['Das macht 4,50 für die Brötchen.', 'Dat is 4,50 voor de broodjes.', [
        ['Wieso ist eigentlich alles so teuer geworden?', 'Waarom is alles eigenlijk zo duur geworden?'],
        ['Puh, letztes Jahr waren es noch drei Euro, oder?', 'Pff, vorig jaar was het nog drie euro, toch?'],
        ['Wieso ist alles so teuer gewesen geworden?', '✗ Te veel hulpwerkwoorden: «teuer geworden».']]],
      ['Mehl, Strom, alles ist teurer.', 'Meel, stroom, alles is duurder.', [
        ['Das kann ich gut nachvollziehen.', 'Dat kan ik goed begrijpen.'],
        ['Das muss für Sie auch schwierig sein.', 'Dat moet voor u ook moeilijk zijn.'],
        ['Das kann ich gut nachvolgen.', '✗ Begrijpen/navoelen is «nachvollziehen».']]],
      ['Und Personal finden ist auch schwer.', 'En personeel vinden is ook moeilijk.', [
        ['Wie viele Mitarbeiter haben Sie denn noch?', 'Hoeveel medewerkers heeft u nog?'],
        ['Hoffentlich finden Sie bald Unterstützung.', 'Hopelijk vindt u snel ondersteuning.'],
        ['Wie viel Mitarbeiter haben Sie?', '✗ Telbaar meervoud: «wie viele Mitarbeiter».']]]
    ], end: ['Danke für Ihr Verständnis. Schönen Tag!', 'Dank voor uw begrip. Fijne dag!'] },

    'de-b2-10': { who: 'Ralf', turns: [
      ['Ein Tempolimit auf der Autobahn? Nie im Leben!', 'Een snelheidslimiet op de Autobahn? Nooit van mijn leven!', [
        ['Einerseits verstehe ich das, andererseits wäre es sicherer.', 'Enerzijds snap ik het, anderzijds zou het veiliger zijn.'],
        ['Ich sehe das etwas anders.', 'Ik zie dat wat anders.'],
        ['Einerseits verstehe ich das, aan der anderen Seite…', '✗ «Anderzijds» is «andererseits».']]],
      ['Freie Fahrt für freie Bürger!', 'Vrij baan voor vrije burgers!', [
        ['Da muss ich Ihnen leider widersprechen.', 'Daar moet ik u helaas tegenspreken.'],
        ['Mit Verlaub, die Zahlen sprechen dagegen.', 'Met alle respect, de cijfers spreken dat tegen.'],
        ['Da muss ich Sie leider widersprechen.', '✗ «Widersprechen» krijgt de derde naamval: «Ihnen».']]],
      ['Na gut, was schlagen Sie vor?', 'Goed, wat stelt u voor?', [
        ['Wie wäre es mit 130 als Kompromiss?', 'Wat dacht u van 130 als compromis?'],
        ['Vielleicht ein Limit nur bei Nässe?', 'Misschien alleen een limiet bij regen?'],
        ['Wie wäre es mit 130 wie Kompromiss?', '✗ «Als compromis» is «als Kompromiss».']]]
    ], end: ['Darüber kann man reden.', 'Daarover valt te praten.'] },

    'de-c1-01': { who: 'Martin', turns: [
      ['„Die von der Regierung im letzten Jahr beschlossene Reform …“ Verstehst du das?', '„De door de regering vorig jaar besloten hervorming …“ Snap je dat?', [
        ['Wo ist denn das Verb? Ah, „beschlossene“ ist ein Partizip.', 'Waar is het werkwoord? Ah, «beschlossene» is een deelwoord.'],
        ['Also: die Reform, die die Regierung letztes Jahr beschlossen hat.', 'Dus: de hervorming die de regering vorig jaar besloot.'],
        ['Die Regierung ist die Reform?', '✗ Lees het deelwoord als bijzin: «die Reform, die die Regierung beschlossen hat».']]],
      ['Genau. Und „die steigenden Preise“?', 'Precies. En «die steigenden Preise»?', [
        ['Die Preise, die steigen.', 'De prijzen die stijgen.'],
        ['Partizip I: etwas, das gerade passiert.', 'Partizip I: iets wat nu gebeurt.'],
        ['Die Preise, die gestiegen sind.', '✗ Dat is «die gestiegenen Preise». Partizip I = nu bezig.']]],
      ['Warum schreiben Zeitungen so?', 'Waarom schrijven kranten zo?', [
        ['Weil es kompakter ist.', 'Omdat het compacter is.'],
        ['Um viele Informationen in einen Satz zu packen.', 'Om veel informatie in één zin te stoppen.'],
        ['Weil es ist kompakter.', '✗ Na «weil» het werkwoord achteraan.']]]
    ], end: ['Du liest wie ein Journalist!', 'Je leest als een journalist!'] },

    'de-c1-02': { who: 'Prof. Weber', turns: [
      ['Ihre Arbeit ist gut, aber der Stil ist zu umgangssprachlich.', 'Uw werk is goed, maar de stijl is te spreektalig.', [
        ['Könnten Sie mir ein Beispiel nennen?', 'Kunt u een voorbeeld geven?'],
        ['Was könnte ich konkret verbessern?', 'Wat zou ik concreet kunnen verbeteren?'],
        ['Was kann ich beter machen, oder so?', 'Te informeel voor het spreekuur.']]],
      ['Hier: „Wir haben rausgefunden, dass …“', 'Hier: «We hebben ontdekt dat …»', [
        ['Besser: „Es konnte gezeigt werden, dass …“', 'Beter: «Er kon aangetoond worden dat …»'],
        ['„Die Untersuchung ergab, dass …“', '«Uit het onderzoek bleek dat …»'],
        ['„Wir haben herausgekriegt, dass …“', '✗ Nog steeds spreektaal. Gebruik «ergab» of een passief.']]],
      ['Gut. Brauchen Sie noch etwas?', 'Goed. Heeft u nog iets nodig?', [
        ['Stünde mir eventuell eine Woche mehr zur Verfügung?', 'Zou ik eventueel een week extra kunnen krijgen?'],
        ['Wäre eine Fristverlängerung möglich?', 'Zou uitstel mogelijk zijn?'],
        ['Kann ich eine Woche länger zur Verfügung?', '✗ «Etwas steht jemandem zur Verfügung»: «Stünde mir eine Woche zur Verfügung?».']]]
    ], end: ['In Ordnung, bis nächsten Freitag.', 'Goed, tot volgende vrijdag.'] },

    'de-c1-03': { who: 'Benedikt', turns: [
      ['Hast du die Pressekonferenz gesehen?', 'Heb je de persconferentie gezien?', [
        ['Nein, was hat die Ministerin gesagt?', 'Nee, wat zei de minister?'],
        ['Leider nicht. Gab es etwas Neues?', 'Helaas niet. Was er iets nieuws?'],
        ['Nein, was hat die Ministerin gezegd?', '✗ «Gezegd» is «gesagt».']]],
      ['Sie sagte, die Steuern würden nicht erhöht.', 'Ze zei dat de belastingen niet verhoogd zouden worden.', [
        ['Einem Bericht zufolge sei das aber schon geplant.', 'Volgens een bericht zou dat al gepland zijn.'],
        ['Laut Süddeutscher habe sie das letzte Woche anders gesagt.', 'Volgens de Süddeutsche zou ze het vorige week anders gezegd hebben.'],
        ['Einem Bericht zufolge ist es geplant gewesen sei.', '✗ Indirecte rede: «sei … geplant» of «sei geplant gewesen».']]],
      ['Glaubst du ihr?', 'Geloof je haar?', [
        ['Ehrlich gesagt bin ich skeptisch.', 'Eerlijk gezegd ben ik sceptisch.'],
        ['Ich warte ab, was tatsächlich beschlossen wird.', 'Ik wacht af wat er werkelijk besloten wordt.'],
        ['Ich glaube sie nicht.', '✗ «Glauben» + persoon: derde naamval: «Ich glaube ihr nicht».']]]
    ], end: ['Wir werden sehen.', 'We zullen zien.'] },

    'de-c1-04': { who: 'die Sachbearbeiterin', turns: [
      ['Wie kann ich Ihnen helfen?', 'Hoe kan ik u helpen?', [
        ['Mir ist ein Ablehnungsbescheid zugestellt worden.', 'Ik heb een afwijzingsbesluit toegestuurd gekregen.'],
        ['Mein Antrag wurde abgelehnt, und ich verstehe den Grund nicht.', 'Mijn aanvraag is afgewezen en ik snap de reden niet.'],
        ['Ich bin ein Bescheid zugestellt worden.', '✗ Passief met meewerkend voorwerp: «Mir ist ein Bescheid zugestellt worden».']]],
      ['Es fehlten Unterlagen.', 'Er ontbraken documenten.', [
        ['Bis wann kann ich sie nachreichen?', 'Tot wanneer kan ik ze nasturen?'],
        ['Welche Frist gilt für einen Widerspruch?', 'Welke termijn geldt voor bezwaar?'],
        ['Bis wann kann ich sie nachsturen?', '✗ Nasturen is «nachreichen».']]],
      ['Sie haben einen Monat Zeit für den Widerspruch.', 'U heeft een maand de tijd voor bezwaar.', [
        ['Muss der Widerspruch schriftlich eingereicht werden?', 'Moet het bezwaar schriftelijk worden ingediend?'],
        ['Kann ich ihn auch online einlegen?', 'Kan ik het ook online indienen?'],
        ['Muss der Widerspruch schriftlich eingereicht worden?', '✗ Passief met modaal werkwoord: «eingereicht werden».']]]
    ], end: ['Ja, schriftlich mit Unterschrift.', 'Ja, schriftelijk met handtekening.'] },

    'de-c1-05': { who: 'Wolfgang', turns: [
      ['Na, wie findest du das Stück bisher?', 'En, hoe vind je het stuk tot nu toe?', [
        ['Ich finde es faszinierend, wenn auch etwas lang.', 'Ik vind het fascinerend, al is het wat lang.'],
        ['Ehrlich gesagt bin ich hin- und hergerissen.', 'Eerlijk gezegd ben ik verscheurd.'],
        ['Ich finde es leuk.', '✗ «Leuk» bestaat niet in het Duits. Zeg «gut», «toll» of «schön».']]],
      ['Furchtbar! Total überinszeniert.', 'Vreselijk! Volledig overgeregisseerd.', [
        ['Da muss ich dir widersprechen, die Bilder sind stark.', 'Daar moet ik je tegenspreken, de beelden zijn sterk.'],
        ['Na ja, die Schauspieler spielen, als ob es um ihr Leben ginge.', 'Nou ja, de acteurs spelen alsof hun leven ervan afhangt.'],
        ['Sie spielen, als ob es geht um ihr Leben.', '✗ Na «als ob» Konjunktiv II, werkwoord achteraan: «als ob es um ihr Leben ginge».']]],
      ['Bleiben wir nach der Pause?', 'Blijven we na de pauze?', [
        ['Ja, ich will wissen, wie es ausgeht.', 'Ja, ik wil weten hoe het afloopt.'],
        ['Lass uns bleiben, sonst ärgern wir uns später.', 'Laten we blijven, anders ergeren we ons later.'],
        ['Ja, ich will weten, wie es ausgeht.', '✗ «Weten» is «wissen».']]]
    ], end: ['Also gut, noch ein Glas Sekt und dann rein.', 'Goed dan, nog een glas sekt en dan naar binnen.'] },

    'de-c1-06': { who: 'Frau Schulze vom Betriebsrat', turns: [
      ['Sie haben von der Automatisierung gehört?', 'U heeft gehoord over de automatisering?', [
        ['Ja. Was bedeutet das konkret für meine Stelle?', 'Ja. Wat betekent dat concreet voor mijn baan?'],
        ['Ja, und ich mache mir Sorgen um meinen Arbeitsplatz.', 'Ja, en ik maak me zorgen over mijn baan.'],
        ['Ja, und ich mache mir Sorgen für meinen Arbeitsplatz.', '✗ «Sich Sorgen machen um»: «um meinen Arbeitsplatz».']]],
      ['Einige Aufgaben fallen weg.', 'Sommige taken vervallen.', [
        ['Kann ich bleiben, sofern ich mich weiterbilde?', 'Kan ik blijven, mits ik me bijschool?'],
        ['Unter welchen Bedingungen wird umgeschult?', 'Onder welke voorwaarden wordt er omgeschoold?'],
        ['Kann ich bleiben, sofern ich bilde mich weiter?', '✗ Na «sofern» het werkwoord achteraan: «sofern ich mich weiterbilde».']]],
      ['Der Betriebsrat verhandelt gerade.', 'De ondernemingsraad onderhandelt nu.', [
        ['Was genau fordert der Betriebsrat?', 'Wat eist de ondernemingsraad precies?'],
        ['Halten Sie mich bitte auf dem Laufenden.', 'Houdt u me alstublieft op de hoogte.'],
        ['Halten Sie mich auf der Höhe.', '✗ Op de hoogte houden is «auf dem Laufenden halten».']]]
    ], end: ['Selbstverständlich. Wir kämpfen für Sie.', 'Vanzelfsprekend. We vechten voor u.'] },

    'de-c1-07': { who: 'Kommissarin Frei', turns: [
      ['Haben Sie gestern Abend etwas bemerkt?', 'Heeft u gisteravond iets gemerkt?', [
        ['Ja, gegen 22 Uhr habe ich Glas klirren hören.', 'Ja, rond 22 uur hoorde ik glas rinkelen.'],
        ['Ich habe einen Mann mit Rucksack gesehen.', 'Ik zag een man met een rugzak.'],
        ['Ich habe Glas klirren gehört.', 'Hoor je vaak, maar netjes is de dubbele infinitief: «klirren hören».']]],
      ['Was schließen Sie daraus?', 'Wat leidt u daaruit af?', [
        ['Der Täter muss durch das Fenster gekommen sein.', 'De dader moet door het raam gekomen zijn.'],
        ['Er dürfte die Nachbarn gekannt haben.', 'Hij zal de buren waarschijnlijk gekend hebben.'],
        ['Der Täter muss durch das Fenster gekommen haben.', '✗ «Kommen» gaat met «sein»: «gekommen sein».']]],
      ['Waren die Nachbarn verreist?', 'Waren de buren op reis?', [
        ['Ja, sie sollen in Italien gewesen sein.', 'Ja, ze zouden in Italië geweest zijn.'],
        ['Soweit ich weiß, ja.', 'Voor zover ik weet wel.'],
        ['Ja, sie sollen in Italien sein gewesen.', '✗ Volgorde: «gewesen sein».']]]
    ], end: ['Danke, das hilft uns weiter.', 'Dank u, dat helpt ons verder.'] },

    'de-c1-08': { who: 'der Billettverkäufer', turns: [
      ['Grüezi! Wohin solls gehen?', 'Goedendag! Waar gaat de reis heen?', [
        ['Grüezi! Ein Billett nach Luzern, bitte.', 'Goedendag! Een kaartje naar Luzern, graag.'],
        ['Einmal Luzern retour, bitte.', 'Eén keer Luzern retour, graag.'],
        ['Hallo! Eine Fahrkarte nach Luzern.', 'Begrijpelijk, maar in Zwitserland zeg je «Grüezi» en «Billett».']]],
      ['Haben Sie ein Velo dabei?', 'Heeft u een fiets bij u?', [
        ['Ja. Brauche ich dafür ein separates Billett?', 'Ja. Heb ik daar een apart kaartje voor nodig?'],
        ['Entschuldigung, was ist ein „Velo“?', 'Pardon, wat is een «Velo»?'],
        ['Nein, ich habe ein Fahrrad.', '✗ «Velo» is het Zwitserse woord voor fiets, dus het antwoord is ja.']]],
      ['Das macht zusammen 64 Franken.', 'Samen is dat 64 frank.', [
        ['Merci vielmal!', 'Hartelijk dank!'],
        ['Danke, auf Wiederluege!', 'Dank u, tot ziens!'],
        ['Merci beaucoup, au revoir.', '✗ In Bern spreken ze Duits. Zwitsers-Duits bedankt met «Merci vielmal».']]]
    ], end: ['Gern gscheh. Gute Reise!', 'Graag gedaan. Goede reis!'] },

    'de-c1-09': { who: 'Frau Dr. Roth', turns: [
      ['Welcher Satz war schwierig für Sie?', 'Welke zin vond u moeilijk?', [
        ['„Ich habe gestern wegen des Regens nicht ins Kino gehen können.“', '«Ik kon gisteren door de regen niet naar de bioscoop.»'],
        ['Der mit den vielen Angaben: Zeit, Grund, Art, Ort.', 'Die met de vele bepalingen: tijd, reden, wijze, plaats.'],
        ['„Ich habe gestern nicht können gehen ins Kino.“', '✗ De werkwoorden staan achteraan, het modale werkwoord als laatste: «… ins Kino gehen können».']]],
      ['Wohin gehört „wegen des Regens“?', 'Waar hoort «wegen des Regens»?', [
        ['Nach TeKaMoLo: Zeit, Grund, Art, Ort.', 'Volgens TeKaMoLo: tijd, reden, wijze, plaats.'],
        ['Nach „gestern“ und vor „ins Kino“.', 'Na «gestern» en vóór «ins Kino».'],
        ['Ganz am Ende des Satzes.', '✗ Het einde is voor de werkwoorden. De reden komt na de tijd.']]],
      ['Formulieren Sie es um.', 'Formuleer het anders.', [
        ['Wegen des Regens konnte ich gestern nicht ins Kino gehen.', 'Door de regen kon ik gisteren niet naar de bioscoop.'],
        ['Gestern bin ich wegen des Regens nicht ins Kino gegangen.', 'Gisteren ben ik door de regen niet naar de bioscoop gegaan.'],
        ['Wegen des Regens ich konnte nicht ins Kino.', '✗ Werkwoord op plek twee: «Wegen des Regens konnte ich …».']]]
    ], end: ['Sehr schön, jetzt fließt es.', 'Heel mooi, nu loopt het.'] },

    'de-c1-10': { who: 'Jana', turns: [
      ['Was ist los? Du bist ja ganz rot!', 'Wat is er? Je bent helemaal rood!', [
        ['Ich bin bei der Frau vom Chef voll ins Fettnäpfchen getreten.', 'Ik heb bij de vrouw van de baas een flinke blunder begaan.'],
        ['Ich habe mich total blamiert.', 'Ik heb me helemaal belachelijk gemaakt.'],
        ['Ich bin mit der Tür ins Haus gefallen.', '✗ Die bestaat ook, maar betekent: te direct beginnen. Een flater slaan is «ins Fettnäpfchen treten».']]],
      ['Was hast du denn gesagt?', 'Wat heb je dan gezegd?', [
        ['Ich habe sie gefragt, ob sie die Tochter vom Chef ist.', 'Ik vroeg of ze de dochter van de baas was.'],
        ['Ich habe über ihr Kleid gelästert, ohne zu wissen, wer sie ist.', 'Ik roddelde over haar jurk zonder te weten wie ze was.'],
        ['Ich habe sie gefragt, ob sie ist die Tochter.', '✗ Na «ob» het werkwoord achteraan.']]],
      ['Oh je! Und jetzt?', 'O jee! En nu?', [
        ['Ich beiße in den sauren Apfel und entschuldige mich.', 'Ik bijt door de zure appel heen en bied mijn excuses aan.'],
        ['Am besten lasse ich Gras über die Sache wachsen.', 'Ik laat er het best gras over groeien.'],
        ['Ich mache einen Elefanten von einer Mücke.', '✗ Andersom: «aus einer Mücke einen Elefanten machen» (overdrijven).']]]
    ], end: ['Kopf hoch, das wird schon!', 'Kop op, het komt goed!'] },

    'de-c2-01': { who: 'Hannes', turns: [
      ['Lies mal vor, was du der Vermieterin schreibst.', 'Lees eens voor wat je de verhuurster schrijft.', [
        ['„Sehr geehrte Frau Möller, leider muss ich Ihnen mitteilen, dass die Heizung defekt ist.“', '«Geachte mevrouw Möller, helaas moet ik u meedelen dat de verwarming kapot is.»'],
        ['„Liebe Frau Möller, ich wollte Ihnen kurz Bescheid geben …“', '«Beste mevrouw Möller, ik wilde u even laten weten …»'],
        ['„Hey Frau Möller, die Heizung ist kaputt, mach mal.“', '✗ Veel te losjes en je tutoyeert haar. Gebruik «Sie».']]],
      ['Etwas steif. Ihr habt doch ein gutes Verhältnis?', 'Wat stijf. Jullie hebben toch een goede verhouding?', [
        ['Stimmt, dann lieber „Liebe Frau Möller“.', 'Klopt, dan liever «Liebe Frau Möller».'],
        ['Also freundlich, aber trotzdem mit „Sie“?', 'Dus vriendelijk, maar toch met «Sie»?'],
        ['Dann schreibe ich „Hallo Ingrid, du“.', '✗ Zonder dat zij het «du» heeft aangeboden, blijf je bij «Sie».']]],
      ['Und wie endest du?', 'En hoe sluit je af?', [
        ['„Ich wäre Ihnen dankbar, wenn Sie sich bald melden könnten. Viele Grüße“', '«Ik zou het op prijs stellen als u snel contact opneemt. Hartelijke groet»'],
        ['„Vielen Dank im Voraus und herzliche Grüße“', '«Alvast hartelijk dank en hartelijke groeten»'],
        ['„Hochachtungsvoll“', '✗ Erg ouderwets en afstandelijk voor een goede verhouding.']]]
    ], end: ['Perfekt, so klingt es genau richtig.', 'Perfect, zo klinkt het precies goed.'] },

    'de-c2-02': { who: 'Frau Albrecht', turns: [
      ['„Wenn ich ein Vöglein wär …“ Was fällt Ihnen auf?', '«Als ik een vogeltje was …» Wat valt u op?', [
        ['„Wär“ ist eine verkürzte Form von „wäre“.', '«Wär» is een verkorte vorm van «wäre».'],
        ['Es ist Konjunktiv II, ein unerfüllbarer Wunsch.', 'Het is Konjunktiv II, een onvervulbare wens.'],
        ['„Wär“ ist ein Rechtschreibfehler.', '✗ Een dichterlijke verkorting, geen fout.']]],
      ['Und hier: „ehe der Tag anbrach“?', 'En hier: «ehe der Tag anbrach»?', [
        ['„Ehe“ bedeutet hier „bevor“, nicht Heirat.', '«Ehe» betekent hier «bevor», niet huwelijk.'],
        ['Also: bevor der Tag begann.', 'Dus: voordat de dag begon.'],
        ['„Ehe“ heißt hier „Ehe“, also Heirat.', '✗ Als voegwoord betekent «ehe» «voordat».']]],
      ['Wie finden Sie den Stil?', 'Wat vindt u van de stijl?', [
        ['Altmodisch, aber sehr musikalisch.', 'Ouderwets, maar heel muzikaal.'],
        ['Ich finde ihn ergreifend, gerade wegen der alten Formen.', 'Ik vind hem ontroerend, juist door de oude vormen.'],
        ['Ich finde es nicht so fijn.', '✗ «Fijn» is Nederlands; zeg «schön» of «angenehm».']]]
    ], end: ['Goethe wäre stolz auf Sie.', 'Goethe zou trots op u zijn.'] },

    'de-c2-03': { who: 'Clemens', turns: [
      ['Wie fängst du an?', 'Hoe begin je?', [
        ['„Liebe Gäste, ich freue mich, Sie heute begrüßen zu dürfen.“', '«Beste gasten, ik ben blij u vandaag te mogen begroeten.»'],
        ['„Stellen Sie sich vor: eine Stadt ohne Autos.“', '«Stelt u zich voor: een stad zonder auto’s.»'],
        ['„Ja, äh, hallo, ich rede jetzt mal.“', '✗ Zwak begin. Begin met een haakje of een nette begroeting.']]],
      ['Gut, aber mach es kraftvoller.', 'Goed, maar maak het krachtiger.', [
        ['„Was uns verbindet, ist stärker als das, was uns trennt.“', '«Wat ons verbindt, is sterker dan wat ons scheidt.»'],
        ['„Was wir heute feiern, ist kein Ende, sondern ein Anfang.“', '«Wat we vandaag vieren, is geen einde maar een begin.»'],
        ['„Was uns verbindet, das ist stärker als dass uns trennt.“', '✗ «Dass» is een voegwoord. Hier: «als das, was uns trennt».']]],
      ['Und eine rhetorische Frage?', 'En een retorische vraag?', [
        ['„Wer von uns hätte das vor zehn Jahren gedacht?“', '«Wie van ons had dat tien jaar geleden gedacht?»'],
        ['„Ist das nicht der beste Beweis, dass es sich gelohnt hat?“', '«Is dat niet het beste bewijs dat het de moeite waard was?»'],
        ['„Wer hat Fragen?“', '✗ Dat is een echte vraag, geen retorische.']]]
    ], end: ['Gänsehaut! So machst du das.', 'Kippenvel! Zo doe je dat.'] },

    'de-c2-04': { who: 'Lea', turns: [
      ['Verstehst du, was Kant mit „das Ding an sich“ meint?', 'Snap je wat Kant bedoelt met «das Ding an sich»?', [
        ['Ich glaube, das Ding, wie es unabhängig von unserer Wahrnehmung ist.', 'Ik denk: het ding zoals het is, los van onze waarneming.'],
        ['Etwas, das wir nie direkt erkennen können.', 'Iets wat we nooit direct kunnen kennen.'],
        ['Das Ding, das man anfassen kann.', '✗ Juist niet: het is wat we níet direct kunnen waarnemen.']]],
      ['Und „der Einzelne“?', 'En «der Einzelne»?', [
        ['Der einzelne Mensch im Gegensatz zur Gesellschaft.', 'De individuele mens tegenover de maatschappij.'],
        ['Ein substantiviertes Adjektiv: das Individuum.', 'Een zelfstandig gebruikt bijvoeglijk naamwoord: het individu.'],
        ['Der Einzelne heißt „der Erste“.', '✗ «Der Einzelne» = het individu.']]],
      ['Hast du ein Beispiel?', 'Heb je een voorbeeld?', [
        ['Die Farbe Rot: Wir sehen sie, aber ist sie „an sich“ rot?', 'De kleur rood: we zien hem, maar is hij «op zich» rood?'],
        ['Eine Wahl: Der Einzelne stimmt ab, die Gesellschaft entscheidet.', 'Een verkiezing: het individu stemt, de maatschappij beslist.'],
        ['Nein, das ist zu kompliziert.', 'Eerlijk, maar probeer een voorbeeld; dat is het doel.']]]
    ], end: ['Du solltest Philosophie studieren!', 'Jij zou filosofie moeten studeren!'] },

    'de-c2-05': { who: 'die Marktfrau', turns: [
      ['Griaß di! Wos derf’s sei?', 'Goedendag! Wat mag het zijn?', [
        ['Grüß Gott! Ein Kilo Kartoffeln, bitte.', 'Goedendag! Een kilo aardappels, alstublieft.'],
        ['Servus! Zwei Brezn und ein Pfund Tomaten, bitte.', 'Hoi! Twee pretzels en een pond tomaten, graag.'],
        ['Was, bitte? Ich verstehe nichts!', 'Begrijpelijk, maar wat bot. Vraag vriendelijk of ze het wil herhalen.']]],
      ['Mogst no a Semmel dazua?', 'Wil je er nog een broodje bij?', [
        ['Entschuldigung, könnten Sie das bitte wiederholen?', 'Pardon, kunt u dat herhalen?'],
        ['Was ist eine „Semmel“?', 'Wat is een «Semmel»?'],
        ['Nein, ich mag keine Semmel essen, ich hasse sie.', '✗ Onvriendelijk. En «Semmel» is gewoon een broodje.']]],
      ['A Semmel is a Brötchen, gell!', 'Een Semmel is een broodje, hè!', [
        ['Ah, dann gern zwei Semmeln!', 'Ah, dan graag twee broodjes!'],
        ['Danke! Pfiat di!', 'Dank je! Dag!'],
        ['Ah, dann zwei Semmel bitte.', 'Begrijpelijk, maar meervoud: «zwei Semmeln».']]]
    ], end: ['Pfiat di, und an Guadn!', 'Dag, en eet smakelijk!'] },

    'de-c2-06': { who: 'der Beamte', turns: [
      ['Sie haben Fragen zum Bescheid?', 'U heeft vragen over het besluit?', [
        ['Ja: „Der Antrag ist zurückzuweisen“. Was heißt das?', 'Ja: «De aanvraag dient te worden afgewezen». Wat betekent dat?'],
        ['Was bedeutet „ist unverzüglich vorzulegen“?', 'Wat betekent «moet onverwijld worden overgelegd»?'],
        ['Was heißt „zurückzuweisen“, kann man das zurück?', '✗ «Ist zurückzuweisen» = moet afgewezen worden.']]],
      ['„Ist zurückzuweisen“ bedeutet „muss zurückgewiesen werden“.', '«Ist zurückzuweisen» betekent «moet afgewezen worden».', [
        ['Und „kann nachgereicht werden“ – ist das Pflicht?', 'En «kan worden nagestuurd», is dat verplicht?'],
        ['Also „sein + zu“ kann „müssen“ bedeuten?', 'Dus «sein + zu» kan «moeten» betekenen?'],
        ['Also „sein + zu“ heißt immer „dürfen“?', '✗ «Sein + zu» betekent moeten of kunnen, niet mogen.']]],
      ['Nein, „kann“ ist freiwillig.', 'Nee, «kann» is vrijwillig.', [
        ['Und wie lege ich Widerspruch ein?', 'En hoe maak ik bezwaar?'],
        ['Gibt es dafür ein Formular?', 'Is daar een formulier voor?'],
        ['Und wie mache ich Bezwaar?', '✗ Bezwaar maken is «Widerspruch einlegen».']]]
    ], end: ['Schriftlich, innerhalb eines Monats.', 'Schriftelijk, binnen een maand.'] },

    'de-c2-07': { who: 'Sven', turns: [
      ['Der Umzugswagen ist kaputt.', 'De verhuiswagen is kapot.', [
        ['Na super, das hat ja gerade noch gefehlt.', 'Nou geweldig, dat ontbrak er nog maar aan.'],
        ['Läuft ja wie geschmiert heute.', 'Het loopt vandaag op rolletjes.'],
        ['Oh nein, wie schrecklich, ich bin so traurig!', 'Begrijpelijk, maar jullie bleven er droog onder: ironie past hier beter.']]],
      ['Und es regnet auch noch.', 'En het regent ook nog.', [
        ['Meinst du das jetzt ernst?', 'Meen je dat nou?'],
        ['Das ist doch mal ein Traumtag.', 'Dat is nog eens een droomdag.'],
        ['Meinst du das jetzt ernsthaft gemeint?', '✗ Dubbelop: «Meinst du das ernst?».']]],
      ['Doch, ehrlich. Der Nachbar hilft aber.', 'Jawel, echt. Maar de buurman helpt.', [
        ['Na, dann wird’s ja doch noch was.', 'Nou, dan komt het toch nog goed.'],
        ['Halt, dann schaffen wir’s eben zu dritt.', 'Nou ja, dan doen we het gewoon met z’n drieën.'],
        ['Na, dann wird es ja eh doch halt mal.', '✗ Te veel toonwoordjes zonder betekenis. Kies er één of twee.']]]
    ], end: ['Genau. Und danach gibt’s Bier.', 'Precies. En daarna is er bier.'] },

    'de-c2-08': { who: 'Oma Gertrud', turns: [
      ['Dieses ganze Englisch, „Meeting“, „Deadline“… schrecklich!', 'Al dat Engels, «Meeting», «Deadline»… vreselijk!', [
        ['Ich finde, manche Wörter bereichern die Sprache.', 'Ik vind dat sommige woorden de taal verrijken.'],
        ['Im Niederländischen ist das noch extremer.', 'In het Nederlands is dat nog extremer.'],
        ['Ja, total cringe, Oma!', 'Grappig, maar daarmee bewijs je haar punt.']]],
      ['Und wie sagt man in einem Brief: „gedownloadet“ oder „downgeloadet“?', 'En hoe zeg je in een brief: «gedownloadet» of «downgeloadet»?', [
        ['Laut Duden „heruntergeladen“, das ist am sichersten.', 'Volgens de Duden «heruntergeladen», dat is het veiligst.'],
        ['„Heruntergeladen“ passt in einem Brief besser.', '«Heruntergeladen» past beter in een brief.'],
        ['„Gedownloaded“, wie im Niederländischen.', '✗ Nederlandse spelling. In het Duits: «heruntergeladen» of «gedownloadet».']]],
      ['Siehst du, Oma hat recht!', 'Zie je, oma heeft gelijk!', [
        ['Zumindest im Brief, ja.', 'In een brief in elk geval wel.'],
        ['Beide Seiten haben ein bisschen recht.', 'Beide kanten hebben een beetje gelijk.'],
        ['Oma hat gelijk.', '✗ «Gelijk hebben» is «recht haben».']]]
    ], end: ['Endlich mal jemand mit Verstand!', 'Eindelijk iemand met verstand!'] },

    'de-c2-09': { who: 'Petra', turns: [
      ['Was hast du denn in der Sitzung gesagt?', 'Wat heb je dan gezegd in de vergadering?', [
        ['„Da ist kein Kraut gegen gewachsen“, wie im Niederländischen.', '«Daar is geen kruid tegen gewassen», zoals in het Nederlands.'],
        ['Ich habe „Nu komt de aap uit de mouw“ übersetzt.', 'Ik heb «Nu komt de aap uit de mouw» vertaald.'],
        ['Ich habe nur Deutsch gesprochen, kein Problem.', '✗ Dan was er geen misverstand geweest. Vertel welke uitdrukking je gebruikte.']]],
      ['Ach so! Auf Deutsch: „Jetzt ist die Katze aus dem Sack.“', 'O zo! In het Duits: «Nu is de kat uit de zak.»', [
        ['Und „dagegen ist kein Kraut gewachsen“ gibt es auch?', 'En «dagegen ist kein Kraut gewachsen» bestaat ook?'],
        ['Witzig, im Niederländischen ist es ein Affe.', 'Grappig, in het Nederlands is het een aap.'],
        ['Also: „Jetzt ist der Affe aus dem Ärmel“?', '✗ Nee, in het Duits is het «die Katze aus dem Sack».']]],
      ['Genau! Und jetzt?', 'Precies! En nu?', [
        ['Übung macht den Meister.', 'Oefening baart kunst.'],
        ['Aller Anfang ist schwer.', 'Alle begin is moeilijk.'],
        ['Übung macht die Kunst.', '✗ Het Duitse spreekwoord is «Übung macht den Meister».']]]
    ], end: ['Du lernst schnell!', 'Je leert snel!'] },

    'de-c2-10': { who: 'Ulrich', turns: [
      ['Lies mal vor.', 'Lees eens voor.', [
        ['„Wir haben zehn Jahre zusammengearbeitet und sind zusammen gewachsen.“', '«We hebben tien jaar samengewerkt en zijn samen gegroeid.»'],
        ['„Ich bin dir dankbar für alles, was du für uns getan hast.“', '«Ik ben je dankbaar voor alles wat je voor ons gedaan hebt.»'],
        ['„Wir sind zehn Jahre zusammengearbeitet.“', '✗ «Zusammenarbeiten» gaat met «haben»: «Wir haben zusammengearbeitet».']]],
      ['Hier steht: „Du warst immer sehr brav.“', 'Hier staat: «Du warst immer sehr brav.»', [
        ['Oh, „brav“ heißt ja „gehorsam“. Ich meinte „tapfer“.', 'O, «brav» betekent «gehoorzaam». Ik bedoelde «dapper».'],
        ['Dann besser: „Du warst immer sehr mutig.“', 'Dan beter: «Je was altijd erg moedig.»'],
        ['„Brav“ passt, das heißt „dapper“.', '✗ Valse vriend: Duits «brav» = braaf, gehoorzaam. Dapper is «tapfer» of «mutig».']]],
      ['Und der letzte Satz?', 'En de laatste zin?', [
        ['„Wir werden dich sehr vermissen.“', '«We zullen je erg missen.»'],
        ['„Für deinen neuen Lebensabschnitt wünschen wir dir alles Gute.“', '«Voor je nieuwe levensfase wensen we je het allerbeste.»'],
        ['„Wir werden dich sehr missen.“', '✗ Iemand missen is «vermissen». «Missen» bestaat vooral als «iets kunnen missen».']]]
    ], end: ['Meisterhaft. Damit rührst du alle zu Tränen.', 'Meesterlijk. Hiermee roer je iedereen tot tranen.'] }
  });
})(window.SPT);
