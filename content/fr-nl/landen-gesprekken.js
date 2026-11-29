/* «Op reis» (Frans, uitleg in het Nederlands): een vast oefengesprek per land zonder AI (id 'pais-fr-<land>').
   Hoort bij content/fr-nl/landen-praten.js. Optie [tekst, vertaling] = goed; [tekst, '✗ uitleg'] = fout of onhandig.
   De ander praat zoals in het land (lokale woorden staan in de vertaling uitgelegd); jij praat gewoon standaard-Frans.
   Uitzonderingen altijd als «Uitzondering» benoemen, met de reden. */
(function (S) {
  'use strict';
  if (!S.isCourse || !S.isCourse('fr-nl')) return;
  const G = S.GESPREKKEN = S.GESPREKKEN || {};
  const P = id => 'pais-fr-' + id;
  Object.assign(G, {
    [P('fr')]: { who: 'Madame Morel', turns: [
      ['Bonjour monsieur ! Qu’est-ce que je vous sers ?', 'Goedendag meneer! Wat mag het zijn? (In Frankrijk begin je altijd met «Bonjour», anders vinden ze je onbeleefd.)', [
        ['Bonjour madame ! Une baguette et un croissant, s’il vous plaît.', 'Goedendag mevrouw! Een stokbrood en een croissant, alstublieft.'],
        ['Bonjour ! Je voudrais une baguette, s’il vous plaît.', 'Goedendag! Ik wil graag een stokbrood.'],
        ['Une baguette, s’il vous plaît.', '✗ Niet fout, maar zonder «Bonjour» vinden Fransen het bot. Begin met «Bonjour madame !».']]],
      ['Bien cuite ou pas trop cuite, la baguette ?', 'Goed doorbakken of niet te hard, het stokbrood?', [
        ['Pas trop cuite, s’il vous plaît.', 'Niet te hard, alstublieft.'],
        ['Bien cuite, merci.', 'Goed doorbakken, dank u.'],
        ['Pas trop cuit, s’il vous plaît.', '✗ «La baguette» is vrouwelijk: «pas trop cuite».']]],
      ['Voilà. Ça fait deux euros quarante.', 'Alstublieft. Dat is twee euro veertig.', [
        ['Voilà. Merci, bonne journée !', 'Alstublieft. Dank u, fijne dag!'],
        ['Je peux payer par carte ?', 'Kan ik met de kaart betalen?'],
        ['Voilà. Merci, bon jour !', '✗ «Fijne dag» is «Bonne journée !» (vrouwelijk, aan elkaar). «Bonjour» is een groet.']]]
    ], end: ['Merci à vous ! Bonne journée, monsieur.', 'Dank u! Fijne dag, meneer.'] },

    [P('be')]: { who: 'Monsieur Jacques', turns: [
      ['Bonjour ! Une frite, avec quelle sauce ?', 'Goedendag! Een friet, met welke saus? (In België is «une frite» een portie friet.)', [
        ['Une grande frite avec de l’andalouse, s’il vous plaît.', 'Een grote friet met andalousesaus, alstublieft.'],
        ['Une petite frite, mayonnaise, s’il vous plaît.', 'Een kleine friet, mayonaise, alstublieft.'],
        ['Une frite avec du andalouse.', '✗ Voor een klinker wordt «de la» → «de l’»: «de l’andalouse».']]],
      ['Ça fait quatre euros septante-cinq.', 'Dat is vier euro vijfenzeventig. (Uitzondering: in België zeg je «septante» voor zeventig, niet «soixante-dix» zoals in Frankrijk.)', [
        ['Voilà, cinq euros.', 'Alstublieft, vijf euro.'],
        ['Septante-cinq ? Je peux payer par carte ?', 'Vijfenzeventig? Kan ik met de kaart betalen?'],
        ['Voilà quatre euros soixante-quinze septante.', '✗ Kies één vorm: «soixante-quinze» (Frankrijk) of «septante-cinq» (België).']]],
      ['Merci ! Il drache aujourd’hui, hein ? Vous restez manger ici ?', 'Dank u! Het giet vandaag, hè? Eet u hier? («il drache» = het giet, Belgisch.)', [
        ['Oui, je reste ici. Il pleut beaucoup !', 'Ja, ik blijf hier. Het regent hard!'],
        ['Non, je l’emporte. Merci beaucoup !', 'Nee, ik neem hem mee. Hartelijk dank!'],
        ['Oui, je reste à manger ici dehors sous la drache.', '✗ Dat zou betekenen dat je in de stortbui buiten gaat eten. Zeg gewoon «Oui, je reste ici».']]]
    ], end: ['Bon appétit, et à la prochaine !', 'Eet smakelijk, en tot de volgende keer!'] },

    [P('ch')]: { who: 'Madame Favre', turns: [
      ['Bonjour ! Où est-ce que vous voulez aller ?', 'Goedendag! Waar wilt u heen?', [
        ['Un billet pour Lausanne, s’il vous plaît.', 'Een kaartje naar Lausanne, alstublieft.'],
        ['Bonjour ! Un aller-retour pour Lausanne, s’il vous plaît.', 'Goedendag! Een retourtje Lausanne, alstublieft.'],
        ['Un billet à Lausanne, s’il vous plaît.', '✗ Een kaartje náár een plaats is «un billet pour Lausanne».']]],
      ['Ça fait vingt-deux francs. Le train part à huit heures septante… euh, à neuf heures dix.', 'Dat is tweeëntwintig frank. De trein vertrekt om acht uur zeventig… eh, om tien over negen. (Een grapje: in Zwitserland zeg je «septante» en «huitante», maar niet voor de klok.)', [
        ['Merci. De quel quai part le train ?', 'Dank u. Van welk perron vertrekt de trein?'],
        ['Parfait. Je peux payer par carte ?', 'Perfect. Kan ik met de kaart betalen?'],
        ['Merci. De quelle voie le train partit ?', '✗ «Partit» is een verleden tijd. In een vraag: «Le train part de quel quai ?».']]],
      ['Du quai trois. Bon voyage, et ça joue pour le retour aussi !', 'Van perron drie. Goede reis, en de terugreis is ook geregeld! («ça joue» = het is goed, het komt in orde, Zwitsers.)', [
        ['Merci vilmal… euh, merci beaucoup !', 'Bedankt… eh, hartelijk dank! («Merci vilmal» is Zwitserduits, maar ook in het Franstalige deel hoor je het.)'],
        ['Merci, au revoir !', 'Dank u, tot ziens!'],
        ['Merci, bonne voyage !', '✗ «Voyage» is mannelijk: «bon voyage». En dat zegt de ander tegen jou, niet andersom.']]]
    ], end: ['Je vous en prie. Bonne journée !', 'Graag gedaan. Fijne dag!'] },

    [P('ca')]: { who: 'Ginette', turns: [
      ['Bonjour-hi ! Ça va bien ?', 'Hallo! Gaat het goed? («Bonjour-hi» is typisch Montréal: half Frans, half Engels, zodat iedereen in de eigen taal kan antwoorden.)', [
        ['Ça va bien, merci ! Je cherche quelque chose à boire.', 'Goed, dank je! Ik zoek iets te drinken.'],
        ['Bonjour ! Oui, merci. Vous avez de l’eau ?', 'Goedendag! Ja, dank u. Heeft u water?'],
        ['Hi bonjour bien !', '✗ Dat zijn alleen groeten door elkaar. Antwoord «Ça va bien, merci !».']]],
      ['Les breuvages sont dans le frigo au fond. Tu veux des chips avec ça ?', 'De drankjes staan in de koelkast achterin. Wil je er chips bij? (Uitzondering: «breuvage» = drankje in Québec; in Frankrijk zeg je «boisson».)', [
        ['Oui, un sac de chips, s’il vous plaît.', 'Ja, een zak chips, alstublieft.'],
        ['Non, merci. Juste une eau.', 'Nee, dank je. Alleen een water.'],
        ['Oui, des chips avec ça avec.', '✗ «Avec ça» staat er twee keer. Zeg «Oui, des chips, s’il vous plaît».']]],
      ['Ça fait quatre piasses. Autre chose ?', 'Dat is vier dollar. Nog iets? («piasse» = dollar, spreektaal in Québec.)', [
        ['Oui, où est le métro, s’il vous plaît ?', 'Ja, waar is de metro, alstublieft?'],
        ['Non, c’est tout. Voilà quatre dollars.', 'Nee, dat is alles. Alstublieft, vier dollar.'],
        ['Oui, où est la métro ?', '✗ «Métro» is mannelijk: «le métro».']]]
    ], end: ['Le métro ? Deux coins de rue à droite. Bonne journée, là !', 'De metro? Twee blokken naar rechts. Fijne dag, hoor! («là» achteraan = typisch Québec, geeft nadruk.)'] },

    [P('ht')]: { who: 'Madame Roseline', turns: [
      ['Bonjou ! Sak pase ?', 'Goedendag! Hoe gaat het? (Haïtiaans Creools: «bonjou», «sak pase?».)', [
        ['N ap boule ! Combien coûtent les mangues ?', 'Het gaat prima! Hoeveel kosten de mango’s? («n ap boule» = het gaat prima, Creools.)'],
        ['Bonjour madame ! Ça va bien, merci.', 'Goedendag mevrouw! Het gaat goed, dank u.'],
        ['Sak pase ! Sak pase !', '✗ Dat is de vraag zelf. Antwoord met «N ap boule !» (het gaat prima).']]],
      ['Les mangues, c’est cinquante gourdes les trois. Elles sont bien sucrées !', 'De mango’s zijn vijftig gourde voor drie. Ze zijn heel zoet! (De gourde is de munt van Haïti.)', [
        ['Je prends trois mangues, s’il vous plaît.', 'Ik neem drie mango’s, alstublieft.'],
        ['Et les bananes, c’est combien ?', 'En de bananen, hoeveel kosten die?'],
        ['Je prends trois de mangues.', '✗ Na een getal geen «de»: «trois mangues».']]],
      ['Voilà, chéri. Tu veux apprendre un mot en créole ? « Mèsi anpil » !', 'Alsjeblieft, schat. Wil je een woord Creools leren? «Mèsi anpil»!', [
        ['Oui ! Ça veut dire « merci beaucoup » ?', 'Ja! Betekent dat «hartelijk dank»?'],
        ['Mèsi anpil, madame !', 'Heel erg bedankt, mevrouw! («mèsi anpil» = heel erg bedankt.)'],
        ['Oui ! Ça veut dit « merci beaucoup » ?', '✗ Na «veut» komt het hele werkwoord: «ça veut dire».']]]
    ], end: ['Wi ! Mèsi anpil, ak bon vwayaj !', 'Ja! Heel erg bedankt, en goede reis! (Creools: «wi» = ja; «bon vwayaj» = goede reis.)'] },

    [P('ma')]: { who: 'Hassan', turns: [
      ['Bienvenue, mon ami ! Regarde, juste regarder, c’est gratuit !', 'Welkom, mijn vriend! Kijk, alleen kijken is gratis!', [
        ['Merci ! Combien coûte cette lampe ?', 'Dank je! Hoeveel kost deze lamp?'],
        ['Bonjour ! J’aime bien ces babouches.', 'Goedendag! Ik vind die sloffen mooi.'],
        ['Merci ! Combien coûte ce lampe ?', '✗ «Lampe» is vrouwelijk: «cette lampe».']]],
      ['Pour toi, prix spécial : six cents dirhams. Un thé à la menthe, inchallah ?', 'Voor jou een speciale prijs: zeshonderd dirham. Een muntthee, als God het wil? («inchallah» = als God het wil, hopelijk.)', [
        ['Avec plaisir, merci ! Mais c’est trop cher. Trois cents ?', 'Graag, dank je! Maar het is te duur. Driehonderd?'],
        ['Oui, merci. Vous me faites un meilleur prix ?', 'Ja, dank je. Doet u me een betere prijs?'],
        ['Avec plaisir ! Mais c’est trop beaucoup cher.', '✗ «Trop» en «beaucoup» niet samen: «c’est trop cher».']]],
      ['Trois cents ? Tu veux me ruiner ! Allez, quatre cents, et c’est safi.', 'Driehonderd? Wil je me ruïneren! Kom, vierhonderd, en dan is het afgesproken. («safi» = klaar, afgesproken, Marokkaans Arabisch.)', [
        ['D’accord, quatre cents. Merci, Hassan !', 'Goed, vierhonderd. Dank je, Hassan!'],
        ['Trois cent cinquante, et c’est d’accord.', 'Driehonderdvijftig, en dan is het goed.'],
        ['D’accord, quatre cent dirhams.', '✗ Uitzondering: «cents» krijgt een -s als er niets achter het getal staat: «quatre cents dirhams». Alleen bij «quatre cent cinquante» valt de -s weg.']]]
    ], end: ['Wakha, mon ami ! Bonne affaire pour toi et pour moi.', 'Oké, mijn vriend! Een goede deal voor jou en voor mij. («wakha» = oké.)'] },

    [P('sn')]: { who: 'Ibrahima', turns: [
      ['Nanga def ? Bonjour, mon frère ! Ça va, la famille ?', 'Hoe gaat het? Goedendag, broer! Hoe is het met de familie? (In Senegal groet je uitgebreid: eerst naar elkaar en de familie vragen. «Nanga def?» = hoe gaat het, Wolof.)', [
        ['Mangi fi ! La famille va bien, merci. Et vous ?', 'Het gaat goed! Met de familie gaat het goed, dank u. En met u? («mangi fi» = het gaat goed.)'],
        ['Bonjour ! Ça va bien, merci. Et chez vous ?', 'Goedendag! Goed, dank u. En bij u thuis?'],
        ['À l’hôtel Lagon, vite.', '✗ Niet fout, maar te snel: in Senegal groet je eerst. Antwoord «Ça va, merci. Et vous ?».']]],
      ['Tout le monde va bien, alhamdoulillah. On va où ?', 'Met iedereen gaat het goed, God zij dank. Waar gaan we heen?', [
        ['À l’île de Gorée, au port. C’est combien ?', 'Naar het eiland Gorée, naar de haven. Hoeveel is het?'],
        ['Au marché Sandaga, s’il vous plaît.', 'Naar de Sandaga-markt, alstublieft.'],
        ['À le port, s’il vous plaît.', '✗ «À» + «le» wordt «au»: «au port».']]],
      ['Pour toi, trois mille francs. On est ensemble !', 'Voor jou drieduizend frank. We staan er samen voor! («on est ensemble» = typisch Senegalese uitdrukking van verbondenheid.)', [
        ['Deux mille cinq cents ? On est ensemble !', 'Tweeduizend vijfhonderd? We staan er samen voor!'],
        ['D’accord, trois mille. Jërëjëf !', 'Goed, drieduizend. Dank je! («jërëjëf» = dank je, Wolof.)'],
        ['D’accord, trois milles francs.', '✗ «Mille» krijgt nooit een -s: «trois mille».']]]
    ], end: ['Jërëjëf ! Monte, on y va.', 'Dank je! Stap in, we gaan.'] },

    [P('ci')]: { who: 'Tantie Awa', turns: [
      ['On dit quoi ? Bienvenue au maquis ! Tu manges quoi ?', 'Hoe is het? Welkom in de maquis! Wat eet je? («on dit quoi?» = hoe is het, Ivoriaans; «le maquis» = openluchtrestaurant.)', [
        ['On est là ! C’est quoi, le garba ?', 'Het gaat wel! Wat is garba? («on est là» = het gaat wel, we zijn er nog.)'],
        ['Bonjour ! Un alloco, s’il vous plaît.', 'Goedendag! Een alloco, alstublieft.'],
        ['On dit quoi ! Je mange quoi ?', '✗ Dat zijn haar vragen herhaald. Antwoord «On est là !» en bestel dan.']]],
      ['Le garba, c’est l’attiéké avec du thon frit et du piment. L’alloco, c’est la banane plantain frite.', 'Garba is attiéké (cassavegriesmeel) met gebakken tonijn en pepers. Alloco is gebakken bakbanaan.', [
        ['Je prends un garba, s’il vous plaît.', 'Ik neem een garba, alstublieft.'],
        ['Les deux ont l’air bons ! Un alloco, s’il vous plaît.', 'Ze zien er allebei lekker uit! Een alloco, alstublieft.'],
        ['Je prends une garba.', '✗ «Garba» is mannelijk: «un garba».']]],
      ['Et à boire ? Du bissap ou du gnamankoudji ?', 'En om te drinken? Bissap of gnamankoudji? (bissap = hibiscusdrank; gnamankoudji = gemberdrank.)', [
        ['Un bissap bien frais, s’il vous plaît.', 'Een koude bissap, alstublieft.'],
        ['C’est quoi, le gnamankoudji ?', 'Wat is gnamankoudji?'],
        ['Un bissap bien fraîche.', '✗ «Bissap» is mannelijk: «bien frais».']]]
    ], end: ['Ça va aller ! Bon appétit, mon fils.', 'Het komt goed! Eet smakelijk, jongen. («ça va aller» = het komt goed.)'] },

    [P('cd')]: { who: 'Maître Papy', turns: [
      ['Mbote ! Bienvenue chez le roi de la sape ! Tu veux une chemise ou un costume ?', 'Hallo! Welkom bij de koning van de mode! Wil je een overhemd of een pak? («mbote» = hallo, Lingala; «la sape» = de kunst van het elegant kleden.)', [
        ['Mbote ! Une chemise, s’il vous plaît.', 'Hallo! Een overhemd, alstublieft.'],
        ['Bonjour ! Je voudrais une chemise colorée.', 'Goedendag! Ik wil graag een kleurig overhemd.'],
        ['Mbote ! Un chemise, s’il vous plaît.', '✗ «Chemise» is vrouwelijk: «une chemise».']]],
      ['Quelle couleur ? Pour un vrai sapeur, il faut oser : rose, jaune, vert !', 'Welke kleur? Een echte sapeur durft: roze, geel, groen!', [
        ['Je prends le jaune ! Je fais du quarante.', 'Ik neem de gele! Ik heb maat veertig.'],
        ['Plutôt bleu. Ma taille, c’est M.', 'Liever blauw. Mijn maat is M.'],
        ['Je prends la jaune.', '✗ Je bedoelt de kleur, en kleuren zijn mannelijk: «le jaune».']]],
      ['Très bien ! Ce sera prêt jeudi. Ça fait septante dollars.', 'Heel goed! Het is donderdag klaar. Dat is zeventig dollar. (Uitzondering: in Congo zegt men net als in België «septante» voor zeventig.)', [
        ['Parfait ! Je reviens jeudi. Merci beaucoup !', 'Perfect! Ik kom donderdag terug. Hartelijk dank!'],
        ['D’accord. Je peux payer la moitié maintenant ?', 'Goed. Kan ik nu de helft betalen?'],
        ['Parfait ! Je reviens le jeudi.', '✗ «Le jeudi» betekent «elke donderdag». Voor deze donderdag: «Je reviens jeudi».']]]
    ], end: ['Malamu ! Jeudi, tu seras le plus élégant de Kinshasa !', 'Goed zo! Donderdag ben jij de elegantste van Kinshasa! («malamu» = goed, Lingala.)'] }
  });
})(window.SPT);
