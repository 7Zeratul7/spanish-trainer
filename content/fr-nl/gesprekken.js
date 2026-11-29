/* Frans voor Nederlandstaligen — oefengesprekken zonder AI (js/gesprek.js), A1–B1. Uitleg in het Nederlands.
   Optie [tekst, vertaling] = goed; [tekst, '✗ uitleg'] = fout of onhandig. {me} = je voornaam. Uitzonderingen altijd als «Uitzondering» benoemen. */
(function (S) {
  'use strict';
  if (!S.isCourse || !S.isCourse('fr-nl')) return;
  const G = S.GESPREKKEN = S.GESPREKKEN || {};
  Object.assign(G, {
    'fr-a1-01': { who: 'Camille', turns: [
      ['Bonjour ! Je m’appelle Camille. Et toi ?', 'Hallo! Ik heet Camille. En jij?', [
        ['Bonjour Camille ! Je m’appelle {me}. Enchanté.', 'Hallo Camille! Ik heet {me}. Aangenaam.'],
        ['Moi, c’est {me}. Ravi de te rencontrer !', 'Ik ben {me}. Leuk je te ontmoeten!'],
        ['Je suis appelle {me}.', '✗ «Ik heet» is «je m’appelle», wederkerend, zonder «suis».']]],
      ['Tu viens d’où ?', 'Waar kom je vandaan?', [
        ['Je viens des Pays-Bas, d’Utrecht.', 'Ik kom uit Nederland, uit Utrecht.'],
        ['Je suis néerlandais. Et toi ?', 'Ik ben Nederlander. En jij?'],
        ['Je viens de Pays-Bas.', '✗ Uitzondering: «les Pays-Bas» is meervoud, dus «des Pays-Bas».']]],
      ['Moi, je suis de Bordeaux. Tu parles bien français !', 'Ik kom uit Bordeaux. Je spreekt goed Frans!', [
        ['Merci, j’apprends encore !', 'Dank je, ik ben het nog aan het leren!'],
        ['Merci, c’est gentil.', 'Dank je, aardig van je.'],
        ['Merci, je parle un peu le français bien.', '✗ Te letterlijk. Zeg «Merci, je parle un peu français».']]]
    ], end: ['Bienvenue dans l’équipe !', 'Welkom in het team!'] },

    'fr-a1-02': { who: 'Léa', turns: [
      ['C’est qui, sur la photo ?', 'Wie is dat op de foto?', [
        ['C’est mon frère. Il s’appelle Thomas.', 'Dat is mijn broer. Hij heet Thomas.'],
        ['Ce sont mes parents.', 'Dat zijn mijn ouders.'],
        ['C’est ma frère.', '✗ «Frère» is mannelijk: «mon frère».']]],
      ['Il a quel âge ?', 'Hoe oud is hij?', [
        ['Il a vingt-cinq ans.', 'Hij is vijfentwintig.'],
        ['Vingt-cinq ans.', 'Vijfentwintig.'],
        ['Il est vingt-cinq ans.', '✗ Leeftijd gaat in het Frans met «avoir»: «il a 25 ans».']]],
      ['Tu as des sœurs ?', 'Heb je zussen?', [
        ['Oui, j’ai une sœur.', 'Ja, ik heb één zus.'],
        ['Non, je n’ai pas de sœur.', 'Nee, ik heb geen zus.'],
        ['Non, je n’ai pas une sœur.', '✗ Na een ontkenning wordt «un/une» meestal «de»: «pas de sœur».']]]
    ], end: ['Elle est très jolie, ta famille !', 'Je familie is heel leuk!'] },

    'fr-a1-03': { who: 'le serveur', turns: [
      ['Bonjour ! Qu’est-ce que je vous sers ?', 'Goedendag! Wat mag het zijn?', [
        ['Un café, s’il vous plaît.', 'Een koffie, alstublieft.'],
        ['Je voudrais un croque-monsieur, s’il vous plaît.', 'Ik wil graag een croque-monsieur.'],
        ['Je veux un café.', 'Begrijpelijk, maar bot. Beleefder: «Je voudrais…».']]],
      ['Et avec ceci ?', 'Verder nog iets?', [
        ['Une eau minérale aussi, merci.', 'Ook een mineraalwater, dank u.'],
        ['C’est tout, merci.', 'Dat is alles, dank u.'],
        ['Un eau minérale.', '✗ «Eau» is vrouwelijk: «une eau».']]],
      ['Voilà. Bon appétit !', 'Alstublieft. Eet smakelijk!', [
        ['Merci ! L’addition, s’il vous plaît.', 'Dank u! De rekening, alstublieft.'],
        ['Je peux payer par carte ?', 'Kan ik met de kaart betalen?'],
        ['Merci ! La facture, s’il vous plaît.', '✗ In een café vraag je «l’addition». Een «facture» is een factuur.']]]
    ], end: ['Bien sûr. Ça fait 12 euros.', 'Natuurlijk. Dat is 12 euro.'] },

    'fr-a1-04': { who: 'Nadia', turns: [
      ['Tu te lèves à quelle heure ?', 'Hoe laat sta je op?', [
        ['Je me lève à sept heures.', 'Ik sta om zeven uur op.'],
        ['En général, à six heures et demie.', 'Meestal om half zeven.'],
        ['Je lève à sept heures.', '✗ «Opstaan» is wederkerend: «je me lève».']]],
      ['Et tu commences le travail quand ?', 'En wanneer begin je met werken?', [
        ['Je commence à neuf heures.', 'Ik begin om negen uur.'],
        ['Vers huit heures et quart.', 'Rond kwart over acht.'],
        ['Je commence om neuf heures.', '✗ «Om» is in het Frans «à».']]],
      ['Et le soir ?', 'En ’s avonds?', [
        ['Je me couche vers onze heures. Et toi ?', 'Ik ga rond elf uur naar bed. En jij?'],
        ['Je fais la cuisine et je regarde la télé.', 'Ik kook en kijk tv.'],
        ['Je vais au lit à onze heures et toi tu vas aussi ?', 'Begrijpelijk, maar omslachtig. «Je me couche à onze heures. Et toi ?» is natuurlijker.']]]
    ], end: ['Moi aussi, je suis un lève-tôt !', 'Ik ben ook een vroege vogel!'] },

    'fr-a1-05': { who: 'une passante', turns: [
      ['Vous cherchez quelque chose ?', 'Zoekt u iets?', [
        ['Oui, excusez-moi, où est le musée ?', 'Ja, pardon, waar is het museum?'],
        ['Pardon, je cherche le musée d’Aquitaine.', 'Pardon, ik zoek het Musée d’Aquitaine.'],
        ['Oui, où est la musée ?', '✗ Uitzondering: woorden op -ée zijn meestal vrouwelijk, maar «musée» is mannelijk: «le musée».']]],
      ['Allez tout droit, puis tournez à gauche.', 'Ga rechtdoor en dan linksaf.', [
        ['Tout droit, puis à gauche. Merci !', 'Rechtdoor, dan links. Dank u!'],
        ['Pardon, vous pouvez répéter ?', 'Pardon, kunt u dat herhalen?'],
        ['Tout droit, puis à droite ?', '✗ Ze zei «à gauche» (links). «Droite» = rechts, «tout droit» = rechtdoor.']]],
      ['C’est à cinq minutes à pied.', 'Het is vijf minuten lopen.', [
        ['Merci beaucoup, bonne journée !', 'Heel erg bedankt, fijne dag!'],
        ['Super, merci madame.', 'Top, dank u mevrouw.'],
        ['De rien !', '✗ «De rien» zeg je als iemand jóu bedankt.']]]
    ], end: ['Avec plaisir. Bonne visite !', 'Graag gedaan. Veel plezier!'] },

    'fr-a1-06': { who: 'la vendeuse', turns: [
      ['Bonjour ! Je peux vous aider ?', 'Hallo! Kan ik u helpen?', [
        ['Oui, je cherche un pull pour un ami.', 'Ja, ik zoek een trui voor een vriend.'],
        ['Il coûte combien, ce pull ?', 'Hoeveel kost deze trui?'],
        ['Oui, je cherche pour un pull.', '✗ «Chercher» heeft geen voorzetsel nodig: «je cherche un pull».']]],
      ['Il fait 45 dollars. Quelle taille ?', 'Hij kost 45 dollar. Welke maat?', [
        ['Taille M, s’il vous plaît.', 'Maat M, alstublieft.'],
        ['Vous l’avez en bleu ?', 'Heeft u hem in het blauw?'],
        ['Taille medium, alsjeblieft.', '✗ Gebruik Frans: «Taille M, s’il vous plaît».']]],
      ['Voilà. Il vous plaît ?', 'Alstublieft. Vindt u hem mooi?', [
        ['Oui, je le prends.', 'Ja, ik neem hem.'],
        ['Non, il est un peu trop cher.', 'Nee, hij is een beetje te duur.'],
        ['Oui, je la prends.', '✗ «Pull» is mannelijk, dus «le»: «je le prends».']]]
    ], end: ['Parfait. Vous payez comment ?', 'Perfect. Hoe betaalt u?'] },

    'fr-a1-07': { who: 'Julien', turns: [
      ['Quel temps fait-il chez toi ?', 'Wat voor weer is het bij jou?', [
        ['Il pleut, comme d’habitude !', 'Het regent, zoals altijd!'],
        ['Il fait beau et chaud.', 'Het is mooi en warm weer.'],
        ['Il est beau.', '✗ Bij het weer gebruik je «il fait»: «il fait beau».']]],
      ['Tu fais quoi pendant les vacances ?', 'Wat doe je in de vakantie?', [
        ['Je vais à la mer avec des amis.', 'Ik ga met vrienden naar zee.'],
        ['Je voudrais faire du vélo en Provence.', 'Ik wil graag fietsen in de Provence.'],
        ['Je vais à le mer.', '✗ «Mer» is vrouwelijk: «à la mer». (Bij mannelijk wordt het «au».)']]],
      ['Super ! Tu aimes nager ?', 'Super! Hou je van zwemmen?', [
        ['Oui, j’adore nager.', 'Ja, ik zwem heel graag.'],
        ['Pas trop, je préfère marcher.', 'Niet echt, ik wandel liever.'],
        ['Oui, j’aime le nager.', '✗ Na «aimer» direct de infinitief: «j’aime nager».']]]
    ], end: ['Bonnes vacances alors !', 'Fijne vakantie dan!'] },

    'fr-a1-08': { who: 'Manon', turns: [
      ['Qu’est-ce que tu fais pendant ton temps libre ?', 'Wat doe je in je vrije tijd?', [
        ['Je joue au tennis et je lis beaucoup.', 'Ik tennis en lees veel.'],
        ['J’aime la photographie et la randonnée.', 'Ik hou van fotografie en wandelen.'],
        ['Je joue du tennis.', '✗ Sport: «jouer au», muziek: «jouer du». Dus «je joue au tennis».']]],
      ['Et tu fais du sport le dimanche ?', 'En sport je op zondag?', [
        ['Non, je ne fais jamais de sport le dimanche.', 'Nee, op zondag sport ik nooit.'],
        ['Oui, je cours souvent.', 'Ja, ik ren vaak.'],
        ['Non, je fais jamais pas de sport.', '✗ Ontkenning: «ne … jamais», zonder «pas».']]],
      ['Moi, je joue de la guitare. Et toi ?', 'Ik speel gitaar. En jij?', [
        ['Je joue du piano.', 'Ik speel piano.'],
        ['Moi, je ne joue pas d’instrument.', 'Ik speel geen instrument.'],
        ['Je joue au piano.', '✗ Een instrument: «jouer du piano».']]]
    ], end: ['On pourrait faire de la musique ensemble !', 'We zouden samen muziek kunnen maken!'] },

    'fr-a1-09': { who: 'l’agent immobilier', turns: [
      ['Voici le salon. Qu’est-ce que vous en pensez ?', 'Dit is de woonkamer. Wat vindt u ervan?', [
        ['Il est très lumineux. Il y a combien de chambres ?', 'Hij is heel licht. Hoeveel slaapkamers zijn er?'],
        ['C’est joli. Il y a un balcon ?', 'Mooi. Is er een balkon?'],
        ['Il y a combien des chambres ?', '✗ Na «combien» komt «de»: «combien de chambres».']]],
      ['Deux chambres. Le loyer est de 900 euros.', 'Twee slaapkamers. De huur is 900 euro.', [
        ['Les charges sont comprises ?', 'Zijn de servicekosten inbegrepen?'],
        ['C’est un peu cher pour moi.', 'Dat is een beetje duur voor mij.'],
        ['Le gaz et la lumière sont inclusive ?', '✗ Dunglish. In het Frans: «Les charges sont comprises ?».']]],
      ['Le quartier est très calme. Vous le prenez ?', 'De buurt is heel rustig. Neemt u het?', [
        ['Oui, je le prends.', 'Ja, ik neem het.'],
        ['Je vais réfléchir.', 'Ik ga erover nadenken.'],
        ['Je dois penser.', '✗ «Nadenken» is «réfléchir»: «je vais réfléchir».']]]
    ], end: ['Très bien. Appelez-moi demain.', 'Prima. Bel me morgen.'] },

    'fr-a1-10': { who: 'Aïssatou', turns: [
      ['Samedi, c’est mon anniversaire ! Tu viens ?', 'Zaterdag ben ik jarig! Kom je?', [
        ['Avec plaisir ! C’est à quelle heure ?', 'Graag! Hoe laat is het?'],
        ['Oui, je viens ! J’apporte quelque chose ?', 'Ja, ik kom! Zal ik iets meenemen?'],
        ['Oui, avec plaisir ! Quand commence ça ?', 'Begrijpelijk, maar beter: «Ça commence à quelle heure ?».']]],
      ['À vingt heures. Tu peux rester toute la soirée ?', 'Om acht uur. Kun je de hele avond blijven?', [
        ['Pas toute la soirée, je vais partir vers onze heures.', 'Niet de hele avond, ik ga rond elf uur weg.'],
        ['Malheureusement non, après je vais voir ma sœur.', 'Helaas niet, daarna ga ik naar mijn zus.'],
        ['Non, après je vais partir à minuit.', 'Kan, maar je mist het woordje «vers» (rond) of een reden.']]],
      ['Pas de problème ! Apporte une boisson si tu veux.', 'Geen probleem! Neem drinken mee als je wilt.', [
        ['D’accord, j’apporte du jus.', 'Oké, ik neem sap mee.'],
        ['Super, à samedi !', 'Super, tot zaterdag!'],
        ['D’accord, j’emporte du jus.', '✗ Iets naar een feest meenemen is «apporter». «Emporter» = meenemen naar elders.']]]
    ], end: ['Génial, à samedi !', 'Top, tot zaterdag!'] },

    'fr-a2-01': { who: 'Hugo', turns: [
      ['Alors, ton week-end ?', 'En, je weekend?', [
        ['Super ! Samedi, je suis allé à la plage.', 'Super! Zaterdag ben ik naar het strand gegaan.'],
        ['Calme. Je suis resté à la maison.', 'Rustig. Ik ben thuisgebleven.'],
        ['Samedi, j’ai allé à la plage.', '✗ Uitzondering: «aller» gaat met «être»: «je suis allé».']]],
      ['Et dimanche ?', 'En zondag?', [
        ['J’ai vu un film avec des amis.', 'Ik heb een film gekeken met vrienden.'],
        ['J’ai rendu visite à mes parents.', 'Ik ben bij mijn ouders op bezoek geweest.'],
        ['J’ai visité mes parents.', '✗ «Visiter» is voor plekken. Mensen bezoeken: «rendre visite à».']]],
      ['Moi, j’ai travaillé. Et tu es sorti samedi soir ?', 'Ik heb gewerkt. Ben je zaterdagavond uitgegaan?', [
        ['Non, je suis resté chez moi.', 'Nee, ik ben thuisgebleven.'],
        ['Oui, nous sommes allés au cinéma.', 'Ja, we zijn naar de bioscoop gegaan.'],
        ['Oui, nous avons sorti.', '✗ «Sortir» (uitgaan) gaat met «être»: «nous sommes sortis».']]]
    ], end: ['Bon, au boulot maintenant !', 'Goed, nu aan het werk!'] },

    'fr-a2-02': { who: 'Inès', turns: [
      ['Raconte ! Tu es allé où ?', 'Vertel! Waar ben je heen geweest?', [
        ['Je suis allé en Italie pendant deux semaines.', 'Ik ben twee weken naar Italië geweest.'],
        ['Nous sommes partis en Corse.', 'We zijn naar Corsica gegaan.'],
        ['Je suis allé à Italie.', '✗ Bij vrouwelijke landen: «en Italie».']]],
      ['Il s’est passé quelque chose ?', 'Is er iets gebeurd?', [
        ['Oui, j’ai perdu mon passeport !', 'Ja, ik ben mijn paspoort kwijtgeraakt!'],
        ['On a raté le train, mais c’était drôle.', 'We hebben de trein gemist, maar het was grappig.'],
        ['Oui, j’ai perdé mon passeport.', '✗ Deelwoord van «perdre» is «perdu».']]],
      ['Et tu as mangé quoi ?', 'En wat heb je gegeten?', [
        ['J’ai mangé des pâtes tous les jours !', 'Ik heb elke dag pasta gegeten!'],
        ['Beaucoup de pizzas et de glaces.', 'Veel pizza en ijs.'],
        ['J’ai mangé beaucoup des pizzas.', '✗ Na «beaucoup» komt «de»: «beaucoup de pizzas».']]]
    ], end: ['Tu as de la chance !', 'Wat heb jij een geluk!'] },

    'fr-a2-03': { who: 'Mamie Jeanne', turns: [
      ['Quand j’étais petite, on n’avait pas de télé.', 'Toen ik klein was, hadden we geen tv.', [
        ['Vraiment ? Qu’est-ce que vous faisiez le soir ?', 'Echt? Wat deed u ’s avonds?'],
        ['Moi, je regardais souvent des dessins animés.', 'Ik keek vaak tekenfilms.'],
        ['Moi, j’ai regardé souvent des dessins animés.', '✗ Een gewoonte in het verleden: imparfait, «je regardais».']]],
      ['On jouait dehors. Et toi, où habitais-tu ?', 'We speelden buiten. En jij, waar woonde je?', [
        ['J’habitais dans un petit village.', 'Ik woonde in een klein dorp.'],
        ['On habitait près d’Amsterdam.', 'We woonden bij Amsterdam.'],
        ['J’ai habité dans un village quand j’étais petit.', 'Kan, maar voor een situatie van toen is de imparfait natuurlijker: «j’habitais».']]],
      ['Et tu allais à l’école à pied ?', 'En ging je lopend naar school?', [
        ['Non, j’allais à l’école à vélo.', 'Nee, ik fietste naar school.'],
        ['Oui, c’était tout près.', 'Ja, het was vlakbij.'],
        ['Non, j’allais à l’école en vélo.', 'Hoor je vaak, maar de norm is «à vélo».']]]
    ], end: ['Ah, le bon vieux temps !', 'Ach, de goede oude tijd!'] },

    'fr-a2-04': { who: 'le docteur Favre', turns: [
      ['Qu’est-ce qui ne va pas ?', 'Wat is er aan de hand?', [
        ['J’ai mal à la gorge et j’ai de la fièvre.', 'Ik heb keelpijn en koorts.'],
        ['J’ai mal au ventre.', 'Ik heb buikpijn.'],
        ['J’ai mal à le ventre.', '✗ «À + le» wordt «au»: «j’ai mal au ventre».']]],
      ['Depuis quand ?', 'Sinds wanneer?', [
        ['Depuis deux jours.', 'Sinds twee dagen.'],
        ['Depuis mardi.', 'Sinds dinsdag.'],
        ['Pour deux jours.', '✗ «Al twee dagen» is «depuis deux jours».']]],
      ['Reposez-vous et buvez beaucoup d’eau.', 'Rust uit en drink veel water.', [
        ['Je dois prendre des médicaments ?', 'Moet ik medicijnen nemen?'],
        ['D’accord, merci docteur.', 'Oké, dank u dokter.'],
        ['Je dois prendre des médicines ?', '✗ Medicijnen zijn «des médicaments».']]]
    ], end: ['Prenez ce sirop. Bon rétablissement !', 'Neem deze siroop. Beterschap!'] },

    'fr-a2-05': { who: 'le serveur', turns: [
      ['Vous avez choisi ?', 'Heeft u gekozen?', [
        ['Oui, en entrée, je voudrais la soupe à l’oignon.', 'Ja, als voorgerecht graag de uiensoep.'],
        ['Qu’est-ce que vous me conseillez ?', 'Wat raadt u me aan?'],
        ['Oui, comme entrée je prends le soupe.', '✗ «Soupe» is vrouwelijk: «la soupe».']]],
      ['Et comme plat ?', 'En als hoofdgerecht?', [
        ['Le steak-frites, à point, s’il vous plaît.', 'De biefstuk met friet, medium, alstublieft.'],
        ['Le poisson du jour.', 'De vis van de dag.'],
        ['Le steak-frites, medium.', '✗ Medium gebakken is «à point» in het Frans.']]],
      ['Et à boire ?', 'En te drinken?', [
        ['Une carafe d’eau et un verre de vin rouge.', 'Een karaf water en een glas rode wijn.'],
        ['Juste de l’eau, merci.', 'Alleen water, dank u.'],
        ['Un verre de rouge vin.', '✗ In het Frans staat de kleur achter het woord: «vin rouge».']]]
    ], end: ['Très bon choix.', 'Heel goede keuze.'] },

    'fr-a2-06': { who: 'Émilie', turns: [
      ['Tu préfères vivre à la ville ou à la campagne ?', 'Woon je liever in de stad of op het platteland?', [
        ['À la campagne. C’est plus calme que la ville.', 'Op het platteland. Het is rustiger dan de stad.'],
        ['À la ville, c’est plus animé.', 'In de stad, daar is meer te doen.'],
        ['À la campagne, c’est plus calme comme la ville.', '✗ «Dan» is «que»: «plus calme que».']]],
      ['Et Montréal ou Amsterdam ?', 'En Montréal of Amsterdam?', [
        ['Amsterdam est moins grande, mais il fait moins froid.', 'Amsterdam is kleiner, maar het is minder koud.'],
        ['Montréal est la meilleure ville pour la neige !', 'Montréal is de beste stad voor sneeuw!'],
        ['Montréal est la plus bonne ville.', '✗ Uitzondering: bon – meilleur – le meilleur.']]],
      ['Et où est-ce qu’on mange le mieux ?', 'En waar eet je het best?', [
        ['À Montréal, on mange mieux, c’est sûr !', 'In Montréal eet je beter, zeker weten!'],
        ['Je pense qu’on mange le mieux à Amsterdam.', 'Ik denk dat je het best eet in Amsterdam.'],
        ['On mange plus bien à Montréal.', '✗ Uitzondering: bien – mieux – le mieux.']]]
    ], end: ['Viens à Montréal, tu verras !', 'Kom naar Montréal, dan zul je zien!'] },

    'fr-a2-07': { who: 'la réceptionniste', turns: [
      ['Société Ivoire Tech, bonjour.', 'Ivoire Tech, goedendag.', [
        ['Bonjour, je suis {me}, je suis ingénieur. Je voudrais parler à M. Kouamé.', 'Goedendag, ik ben {me}, ik ben ingenieur. Ik wil graag meneer Kouamé spreken.'],
        ['Bonjour, est-ce que je pourrais parler à M. Kouamé ?', 'Goedendag, zou ik meneer Kouamé kunnen spreken?'],
        ['Bonjour, je suis un ingénieur.', '✗ Bij beroepen geen lidwoord: «je suis ingénieur».']]],
      ['Désolée, il n’est pas là. Vous voulez laisser un message ?', 'Sorry, hij is er niet. Wilt u een bericht achterlaten?', [
        ['Oui, il peut me rappeler, s’il vous plaît ?', 'Ja, kan hij me terugbellen alstublieft?'],
        ['Oui, dites-lui que j’ai appelé.', 'Ja, zeg hem dat ik heb gebeld.'],
        ['Oui, il peut me terugbellen ?', '✗ Terugbellen is «rappeler».']]],
      ['Il a votre numéro ?', 'Heeft hij uw nummer?', [
        ['Je pense que oui, mais je vous le donne.', 'Ik denk het wel, maar ik geef het u.'],
        ['Non. C’est le 06 12 34 56 78.', 'Nee. Het is 06 12 34 56 78.'],
        ['Je pense que ja.', '✗ «Ik denk het wel» is «je pense que oui».']]]
    ], end: ['C’est noté. Bonne journée !', 'Genoteerd. Fijne dag!'] },

    'fr-a2-08': { who: 'Fatou', turns: [
      ['Qu’est-ce que tu feras dans dix ans ?', 'Wat doe je over tien jaar?', [
        ['J’habiterai peut-être en France.', 'Misschien woon ik dan in Frankrijk.'],
        ['Je serai médecin, j’espère.', 'Dan ben ik hopelijk arts.'],
        ['J’habiterais en France.', '✗ Dat is de conditionnel (zou). De futur is «j’habiterai».']]],
      ['Et tu auras des enfants ?', 'En heb je dan kinderen?', [
        ['Oui, j’aurai deux enfants, je pense.', 'Ja, ik denk dat ik twee kinderen heb.'],
        ['Je ne sais pas encore.', 'Dat weet ik nog niet.'],
        ['Oui, j’avrai deux enfants.', '✗ Uitzondering: de futur van «avoir» is «j’aurai».']]],
      ['Moi, j’ouvrirai un restaurant à Dakar !', 'Ik ga een restaurant openen in Dakar!', [
        ['Super ! Je viendrai manger chez toi.', 'Super! Ik kom bij je eten.'],
        ['Quel genre de restaurant ?', 'Wat voor restaurant?'],
        ['Super ! Je venirai manger.', '✗ Uitzondering: de futur van «venir» is «je viendrai».']]]
    ], end: ['Tu seras mon premier client !', 'Jij wordt mijn eerste klant!'] },

    'fr-a2-09': { who: 'Nathalie', turns: [
      ['Tu as l’air fatigué ! Qu’est-ce qui s’est passé ?', 'Je ziet er moe uit! Wat is er gebeurd?', [
        ['D’abord, il y avait un orage. Puis le chien a aboyé toute la nuit.', 'Eerst was er onweer. Toen blafte de hond de hele nacht.'],
        ['Il faisait très chaud et je n’ai pas dormi.', 'Het was heel warm en ik heb niet geslapen.'],
        ['D’abord, il a eu un orage.', '✗ Decor en achtergrond: imparfait, «il y avait un orage».']]],
      ['Oh non ! Et après ?', 'O nee! En toen?', [
        ['Puis, à trois heures, l’électricité a coupé.', 'Toen viel om drie uur de stroom uit.'],
        ['Je me suis levé et j’ai lu un livre.', 'Ik stond op en las een boek.'],
        ['Je me levais et je lisais un livre.', '✗ Gebeurtenissen die elkaar opvolgen: passé composé, «je me suis levé».']]],
      ['Et finalement ?', 'En uiteindelijk?', [
        ['Enfin, je me suis endormi à cinq heures.', 'Uiteindelijk viel ik om vijf uur in slaap.'],
        ['Enfin, le soleil s’est levé. Quelle nuit !', 'Uiteindelijk kwam de zon op. Wat een nacht!'],
        ['Enfin, j’ai endormi à cinq heures.', '✗ «S’endormir» is wederkerend: «je me suis endormi».']]]
    ], end: ['Pauvre de toi ! Prends un café.', 'Arme jij! Neem een koffie.'] },

    'fr-a2-10': { who: 'Youssef', turns: [
      ['Voilà ma tante. C’est elle qui fait le meilleur couscous de Fès.', 'Dat is mijn tante. Zij maakt de beste couscous van Fès.', [
        ['Enchanté ! C’est la dame que j’ai vue au marché ?', 'Aangenaam! Is dat de mevrouw die ik op de markt zag?'],
        ['Bonjour madame, je viens de goûter votre thé, il est délicieux.', 'Goedendag mevrouw, ik heb net uw thee geproefd, hij is heerlijk.'],
        ['C’est la dame qui j’ai vue au marché ?', '✗ Lijdend voorwerp: «que», niet «qui».']]],
      ['Et voici la place où mon grand-père vendait du cuir.', 'En hier is het plein waar mijn opa leer verkocht.', [
        ['C’est magnifique ! C’est le quartier où tu as grandi ?', 'Prachtig! Is dit de wijk waar je opgegroeid bent?'],
        ['Je viens de prendre une photo.', 'Ik heb net een foto gemaakt.'],
        ['C’est le quartier que tu as grandi ?', '✗ Een plek: «où». «Le quartier où tu as grandi».']]],
      ['Tu as faim ?', 'Heb je honger?', [
        ['Non merci, je viens de manger.', 'Nee dank je, ik heb net gegeten.'],
        ['Oui, très ! Ça sent tellement bon.', 'Ja, heel erg! Het ruikt zo lekker.'],
        ['Non, je viens manger.', '✗ «Net gedaan» is «venir de»: «je viens de manger». «Je viens manger» = ik kom eten.']]]
    ], end: ['Alors, à table !', 'Kom, aan tafel!'] },

    'fr-b1-01': { who: 'Lucas', turns: [
      ['Bon, la maison est un vrai bazar. Qu’est-ce qu’il faut faire ?', 'Goed, het huis is een puinhoop. Wat moet er gebeuren?', [
        ['Il faut que quelqu’un fasse la vaisselle.', 'Iemand moet de afwas doen.'],
        ['Il faut sortir les poubelles.', 'De vuilnis moet buiten gezet worden.'],
        ['Il faut que quelqu’un fait la vaisselle.', '✗ Na «il faut que» komt de subjonctif: «fasse».']]],
      ['Et toi, tu veux que je fasse quoi ?', 'En wat wil jij dat ik doe?', [
        ['Je voudrais que tu nettoies la salle de bains.', 'Ik zou willen dat jij de badkamer schoonmaakt.'],
        ['J’aimerais que tu passes l’aspirateur.', 'Ik zou graag willen dat jij stofzuigt.'],
        ['Je veux que tu nettoyer la salle de bains.', '✗ Na «je veux que» een vervoegde subjonctif: «que tu nettoies».']]],
      ['D’accord. Et toi ?', 'Oké. En jij?', [
        ['Moi, je fais les courses et la cuisine.', 'Ik doe de boodschappen en kook.'],
        ['Je m’occupe des poubelles.', 'Ik zorg voor de vuilnis.'],
        ['Je fais les boodschappen.', '✗ Boodschappen zijn «les courses».']]]
    ], end: ['Parfait, on fait un planning !', 'Perfect, we maken een rooster!'] },

    'fr-b1-02': { who: 'Marc', turns: [
      ['Si tu gagnais au loto, tu ferais quoi ?', 'Als je de loterij won, wat zou je doen?', [
        ['Je ferais le tour du monde.', 'Ik zou de wereld rondreizen.'],
        ['J’achèterais une maison au bord du lac.', 'Ik zou een huis aan het meer kopen.'],
        ['Si je gagnerais, je ferais le tour du monde.', '✗ Na «si» geen conditionnel: «si je gagnais».']]],
      ['Pas mal ! Et tu arrêterais de travailler ?', 'Niet slecht! En zou je stoppen met werken?', [
        ['Non, je travaillerais moins, c’est tout.', 'Nee, ik zou minder werken, dat is alles.'],
        ['Oui, j’arrêterais tout de suite !', 'Ja, ik zou meteen stoppen!'],
        ['Non, je travaillerai moins.', '✗ Zonder s is het de futur. «Zou» is «je travaillerais».']]],
      ['Et toi, tu me demandes quelque chose ?', 'En vraag jij mij iets?', [
        ['Tu pourrais me prêter ton bateau ?', 'Zou je me je boot kunnen lenen?'],
        ['Est-ce que tu voudrais venir avec moi ?', 'Zou je met me mee willen?'],
        ['Tu peux me lenen ton bateau ?', '✗ Iets aan iemand lenen is «prêter», en beleefder met «pourrais».']]]
    ], end: ['Ha ! Si je gagne, d’accord !', 'Ha! Als ik win, goed!'] },

    'fr-b1-03': { who: 'Chloé', turns: [
      ['Je t’ai attendu une heure hier !', 'Ik heb gisteren een uur op je gewacht!', [
        ['Je suis désolé ! Paul m’a dit que tu avais annulé.', 'Het spijt me! Paul zei dat je had afgezegd.'],
        ['Pardon ! On m’avait dit que c’était aujourd’hui.', 'Sorry! Ze hadden me gezegd dat het vandaag was.'],
        ['Paul m’a dit que tu as annulé.', 'Hoor je, maar netter is een stap terug in de tijd: «que tu avais annulé».']]],
      ['Paul ? Il a dit ça ? Je lui ai dit que je viendrais !', 'Paul? Zei hij dat? Ik had hem gezegd dat ik zou komen!', [
        ['Ah, c’est un malentendu alors.', 'Ah, dan is het een misverstand.'],
        ['Il m’a demandé si j’étais libre samedi, c’est tout.', 'Hij vroeg alleen of ik zaterdag vrij was.'],
        ['Il m’a demandé si je suis libre samedi.', 'Kan in gesproken Frans, maar met de tijdsverschuiving: «si j’étais libre».']]],
      ['Bon, on se voit quand alors ?', 'Goed, wanneer zien we elkaar dan?', [
        ['Samedi, à midi ? Je t’invite.', 'Zaterdag om twaalf uur? Ik trakteer.'],
        ['Demain soir, si tu veux.', 'Morgenavond, als je wilt.'],
        ['Samedi, je t’inviterais.', '✗ Een toezegging is futur of présent: «je t’invite». «Inviterais» = zou uitnodigen.']]]
    ], end: ['D’accord. Mais cette fois, tu viens !', 'Goed. Maar deze keer kom je!'] },

    'fr-b1-04': { who: 'Olivier', turns: [
      ['Tu as un tournevis ?', 'Heb je een schroevendraaier?', [
        ['Oui, je te le prête.', 'Ja, ik leen hem je.'],
        ['Oui, tiens, je te le donne.', 'Ja, hier, ik geef hem je.'],
        ['Oui, je le te prête.', '✗ Volgorde: «me/te/nous/vous» vóór «le/la/les»: «je te le prête».']]],
      ['Et les boîtes, je les mets où ?', 'En de dozen, waar zet ik die?', [
        ['Mets-les dans la cuisine.', 'Zet ze in de keuken.'],
        ['Pose-les près de la porte.', 'Zet ze bij de deur.'],
        ['Les mets dans la cuisine.', '✗ Bij een bevestigende gebiedende wijs komt het voornaamwoord achteraan: «mets-les».']]],
      ['Et le canapé ? Il pèse une tonne !', 'En de bank? Hij weegt een ton!', [
        ['On le porte ensemble. Donne-le-moi !', 'We dragen hem samen. Geef maar!'],
        ['Attends, je vais demander à Marc de nous aider.', 'Wacht, ik vraag of Marc ons helpt.'],
        ['Donne-moi-le !', '✗ In de gebiedende wijs: «donne-le-moi».']]]
    ], end: ['Merci, t’es un vrai pote !', 'Dank je, je bent een echte vriend!'] },

    'fr-b1-05': { who: 'Patrice', turns: [
      ['Tu as entendu les nouvelles ?', 'Heb je het nieuws gehoord?', [
        ['Oui, un nouveau pont a été inauguré à Kinshasa.', 'Ja, er is een nieuwe brug geopend in Kinshasa.'],
        ['On dit que les prix vont encore augmenter.', 'Ze zeggen dat de prijzen weer gaan stijgen.'],
        ['Oui, un nouveau pont a inauguré.', '✗ Passief: «a été inauguré».']]],
      ['Et le match d’hier ?', 'En de wedstrijd van gisteren?', [
        ['Les Léopards ont été battus 2 à 1.', 'De Léopards zijn met 2-1 verslagen.'],
        ['On a gagné ! Le but a été marqué à la dernière minute.', 'We hebben gewonnen! Het doelpunt viel in de laatste minuut.'],
        ['Les Léopards ont été battu.', '✗ Bij «être» stemt het deelwoord overeen: «battus».']]],
      ['Et toi, qu’est-ce que tu veux savoir ?', 'En wat wil jij weten?', [
        ['Est-ce qu’on sait qui a gagné les élections ?', 'Weten ze al wie de verkiezingen heeft gewonnen?'],
        ['Quel temps on annonce pour demain ?', 'Welk weer wordt er voor morgen voorspeld?'],
        ['Quel temps est annoncé pour demain qu’il fera ?', '✗ Te ingewikkeld. Zeg «Quel temps on annonce pour demain ?».']]]
    ], end: ['Beau temps, paraît-il !', 'Mooi weer, schijnt het!'] },

    'fr-b1-06': { who: 'Sophie', turns: [
      ['Tu as l’air en pleine forme ! Tu fais comment ?', 'Je ziet er topfit uit! Hoe doe je dat?', [
        ['Je reste en forme en allant au travail à vélo.', 'Ik blijf fit door op de fiets naar mijn werk te gaan.'],
        ['En courant trois fois par semaine.', 'Door drie keer per week te hardlopen.'],
        ['En aller au travail à vélo.', '✗ Gérondif: «en allant».']]],
      ['Et pourquoi tu fais ça ?', 'En waarom doe je dat?', [
        ['Parce que ça me détend après le travail.', 'Omdat het me ontspant na het werk.'],
        ['Pour avoir plus d’énergie.', 'Om meer energie te hebben.'],
        ['Parce que ça me détende.', '✗ Na «parce que» geen subjonctif: «ça me détend».']]],
      ['Moi, je n’ai jamais le temps…', 'Ik heb nooit tijd…', [
        ['Tu devrais marcher en téléphonant !', 'Je zou kunnen wandelen terwijl je belt!'],
        ['Essaie de prendre l’escalier au lieu de l’ascenseur.', 'Probeer de trap in plaats van de lift.'],
        ['Tu dois marcher en téléphoner.', '✗ Gérondif: «en téléphonant». Een advies: «tu devrais».']]]
    ], end: ['Bonne idée, je vais essayer !', 'Goed idee, ik ga het proberen!'] },

    'fr-b1-07': { who: 'Geneviève', turns: [
      ['Moi, je pense qu’il faut interdire les voitures en ville.', 'Ik vind dat auto’s verboden moeten worden in de stad.', [
        ['Je ne pense pas que ce soit réaliste.', 'Ik denk niet dat dat realistisch is.'],
        ['À mon avis, c’est une bonne idée, mais pas partout.', 'Volgens mij is het een goed idee, maar niet overal.'],
        ['Je ne pense pas que c’est réaliste.', '✗ Na «je ne pense pas que» komt de subjonctif: «soit».']]],
      ['Mais l’air serait plus propre !', 'Maar de lucht zou schoner zijn!', [
        ['Je suis d’accord avec toi sur ce point.', 'Op dat punt ben ik het met je eens.'],
        ['C’est vrai, mais il faut que les transports soient meilleurs.', 'Klopt, maar het openbaar vervoer moet beter worden.'],
        ['Je suis d’accord à toi.', '✗ «Het eens zijn met» is «être d’accord avec».']]],
      ['Alors, on fait un compromis ?', 'Sluiten we dan een compromis?', [
        ['Oui, une zone piétonne au centre, ça me va.', 'Ja, een voetgangerszone in het centrum vind ik goed.'],
        ['D’accord, mais je doute que tout le monde soit content.', 'Goed, maar ik betwijfel of iedereen blij is.'],
        ['D’accord, mais je doute que tout le monde est content.', '✗ Na «douter que» komt de subjonctif: «soit».']]]
    ], end: ['Marché conclu !', 'Afgesproken!'] },

    'fr-b1-08': { who: 'Karim', turns: [
      ['Tu regrettes quelque chose ?', 'Heb je ergens spijt van?', [
        ['J’aurais dû apprendre le français plus tôt.', 'Ik had eerder Frans moeten leren.'],
        ['Oui, je n’aurais pas dû quitter mon ancien travail.', 'Ja, ik had mijn oude baan niet moeten opzeggen.'],
        ['Je devrais apprendre le français plus tôt.', '✗ Spijt over het verleden: «j’aurais dû».']]],
      ['Et si tu étais resté là-bas ?', 'En als je daar was gebleven?', [
        ['Si j’étais resté, je n’aurais pas rencontré ma femme.', 'Als ik was gebleven, had ik mijn vrouw niet ontmoet.'],
        ['Je serais peut-être plus riche, mais moins heureux.', 'Dan was ik misschien rijker, maar minder gelukkig.'],
        ['Si je serais resté, …', '✗ Na «si» geen conditionnel: «si j’étais resté».']]],
      ['La vie est bien faite, finalement.', 'Het leven zit toch goed in elkaar.', [
        ['Tu as raison. Il ne faut rien regretter.', 'Je hebt gelijk. Je moet nergens spijt van hebben.'],
        ['Oui, tout arrive pour une raison.', 'Ja, alles gebeurt met een reden.'],
        ['Tu as droit.', '✗ «Gelijk hebben» is «avoir raison».']]]
    ], end: ['À la vie !', 'Op het leven!'] },

    'fr-b1-09': { who: 'l’agent', turns: [
      ['Qu’est-ce que vous cherchez exactement ?', 'Wat zoekt u precies?', [
        ['Ce que je cherche, c’est un appartement avec terrasse.', 'Wat ik zoek is een appartement met terras.'],
        ['Ce dont j’ai besoin, c’est d’une deuxième chambre.', 'Wat ik nodig heb is een tweede slaapkamer.'],
        ['Ce que j’ai besoin, c’est une chambre.', '✗ «Avoir besoin de» vraagt «ce dont».']]],
      ['Celui-ci a une terrasse avec vue sur la mer.', 'Dit heeft een terras met uitzicht op zee.', [
        ['Il y a la climatisation ?', 'Is er airconditioning?'],
        ['C’est loin du centre ?', 'Is het ver van het centrum?'],
        ['Il y a de l’aircondition ?', '✗ Airco is «la climatisation» of «la clim».']]],
      ['Alors, il vous plaît ?', 'En, bevalt het?', [
        ['Oui, ce qui me plaît surtout, c’est la vue.', 'Ja, wat me vooral bevalt is het uitzicht.'],
        ['Beaucoup ! C’est exactement ce dont je rêvais.', 'Heel erg! Precies waar ik van droomde.'],
        ['Oui, ce que me plaît, c’est la vue.', '✗ Onderwerp: «ce qui me plaît».']]]
    ], end: ['Je vous prépare le contrat ?', 'Zal ik het contract klaarmaken?'] },

    'fr-b1-10': { who: 'Jade', turns: [
      ['Wesh ! Ce film, il est trop ouf !', 'Hé! Die film is echt te gek!', [
        ['« Ouf », ça veut dire quoi ?', 'Wat betekent «ouf»?'],
        ['Ah oui ? C’est toi qui l’as choisi ?', 'O ja? Heb jij hem uitgekozen?'],
        ['Ouf, ça va ?', '✗ «Ouf» is verlan voor «fou» (gek, geweldig). Vraag wat het betekent.']]],
      ['Ça veut dire « fou ». Et il dure que deux heures.', 'Het betekent «gek». En hij duurt maar twee uur.', [
        ['Moi, je n’ai qu’une heure ce soir.', 'Ik heb vanavond maar één uur.'],
        ['Je n’ai plus le temps aujourd’hui, désolé.', 'Ik heb vandaag geen tijd meer, sorry.'],
        ['Je n’ai pas qu’une heure.', '✗ «Maar» is «ne … que»: «je n’ai qu’une heure».']]],
      ['T’inquiète ! On le regarde demain ?', 'Maak je geen zorgen! Kijken we hem morgen?', [
        ['Ouais, c’est moi qui apporte le pop-corn.', 'Ja, ik neem de popcorn mee.'],
        ['Grave ! Demain, c’est parfait.', 'Zeker! Morgen is perfect.'],
        ['Oui, c’est moi qui apporte le pop-corn et c’est toi qui le film choisit.', '✗ Na «c’est toi qui» klopt het werkwoord met «toi»: «c’est toi qui choisis le film».']]]
    ], end: ['Trop bien, à demain !', 'Top, tot morgen!'] }
  });
})(window.SPT);
