/* Frans voor Nederlandstaligen — oefengesprekken zonder AI (js/gesprek.js), B2–C2. Uitleg in het Nederlands.
   Optie [tekst, vertaling] = goed; [tekst, '✗ uitleg'] = fout of onhandig. Uitzonderingen altijd als «Uitzondering» benoemen. */
(function (S) {
  'use strict';
  if (!S.isCourse || !S.isCourse('fr-nl')) return;
  const G = S.GESPREKKEN = S.GESPREKKEN || {};
  Object.assign(G, {
    'fr-b2-01': { who: 'Antoine', turns: [
      ['J’ai entendu que le maire allait démissionner. On publie ?', 'Ik hoorde dat de burgemeester zou opstappen. Publiceren we het?', [
        ['Attends. Ta source est fiable ?', 'Wacht. Is je bron betrouwbaar?'],
        ['On a pu le vérifier auprès de la mairie ?', 'Hebben we het bij het stadhuis kunnen checken?'],
        ['Oui, on publie tout de suite !', 'Snel, maar onverstandig: een gerucht check je eerst.']]],
      ['Un seul conseiller me l’a dit.', 'Eén raadslid heeft het me verteld.', [
        ['Alors on écrit : « Le maire démissionnerait. »', 'Dan schrijven we: «De burgemeester zou opstappen.»'],
        ['Il faut le présenter comme une rumeur, au conditionnel.', 'We moeten het als gerucht brengen, in de conditionnel.'],
        ['Alors on écrit : « Le maire démissionne. »', '✗ Dat klinkt als een feit. Een onbevestigd bericht gaat in de conditionnel: «démissionnerait».']]],
      ['Et le titre ?', 'En de kop?', [
        ['« Démission possible du maire »', '«Mogelijk ontslag burgemeester»'],
        ['« Le maire sur le départ ? »', '«Burgemeester op vertrek?»'],
        ['« Le maire a démissionné hier soir »', '✗ Te stellig, en een Franse kop is vaak zonder werkwoord.']]]
    ], end: ['Prudent et efficace. Bravo.', 'Voorzichtig en effectief. Bravo.'] },

    'fr-b2-02': { who: 'Romain', turns: [
      ['Alors, cet entretien ?', 'En, dat sollicitatiegesprek?', [
        ['Bien, je crois, bien que j’aie été un peu stressé.', 'Goed denk ik, al was ik een beetje gestrest.'],
        ['Pas mal, même si j’ai hésité à une question.', 'Niet slecht, al twijfelde ik bij één vraag.'],
        ['Bien, bien que j’ai été stressé.', '✗ Na «bien que» komt de subjonctif: «bien que j’aie été».']]],
      ['Tu regrettes quelque chose ?', 'Heb je ergens spijt van?', [
        ['Je regrette qu’ils ne m’aient pas posé de questions sur mon expérience.', 'Ik vind het jammer dat ze me niets over mijn ervaring vroegen.'],
        ['Je suis déçu de ne pas avoir parlé de mon projet.', 'Ik ben teleurgesteld dat ik mijn project niet noemde.'],
        ['Je regrette qu’ils ne m’ont pas posé de questions.', '✗ Na «regretter que» de subjonctif passé: «qu’ils ne m’aient pas posé».']]],
      ['Tu penses avoir le poste ?', 'Denk je dat je de baan krijgt?', [
        ['Il est probable qu’ils me rappelleront.', 'Het is waarschijnlijk dat ze me terugbellen.'],
        ['Il est possible qu’ils choisissent quelqu’un d’autre.', 'Het kan zijn dat ze iemand anders kiezen.'],
        ['Il est possible qu’ils choisiront quelqu’un d’autre.', '✗ Na «il est possible que» komt de subjonctif: «choisissent». (Uitzondering: na «il est probable que» volgt juist de indicatif.)']]]
    ], end: ['Croisons les doigts !', 'Duimen maar!'] },

    'fr-b2-03': { who: 'Élodie', turns: [
      ['Je suis optimiste : on peut sauver le climat !', 'Ik ben optimistisch: we kunnen het klimaat redden!', [
        ['Oui, à condition que tout le monde fasse des efforts.', 'Ja, op voorwaarde dat iedereen moeite doet.'],
        ['Peut-être, à condition que les gouvernements agissent vite.', 'Misschien, als de regeringen snel handelen.'],
        ['Oui, à condition que tout le monde fait des efforts.', '✗ Na «à condition que» de subjonctif: «fasse».']]],
      ['Tu ne crois pas que ça va s’arranger ?', 'Geloof je niet dat het goed komt?', [
        ['Si, à moins qu’on ne change rien du tout.', 'Jawel, tenzij we helemaal niets veranderen.'],
        ['À moins qu’il ne soit déjà trop tard…', 'Tenzij het al te laat is…'],
        ['À moins qu’on change rien.', '✗ Na «à moins que» subjonctif, en netjes met «ne explétif»: «à moins qu’on ne change».']]],
      ['Et toi, qu’est-ce que tu fais ?', 'En wat doe jij?', [
        ['J’ai toujours un sac en tissu au cas où je ferais des courses.', 'Ik heb altijd een stoffen tas bij me voor het geval ik boodschappen doe.'],
        ['Je prends le train, au cas où tu te poserais la question !', 'Ik neem de trein, voor het geval je je dat afvroeg!'],
        ['Au cas où je fasse des courses.', '✗ Uitzondering: na «au cas où» komt de conditionnel, niet de subjonctif: «au cas où je ferais».']]]
    ], end: ['On fait notre part, alors !', 'We doen dus allebei ons deel!'] },

    'fr-b2-04': { who: 'Hélène', turns: [
      ['Alors, ce roman, tu l’as aimé ?', 'En, vond je die roman goed?', [
        ['Oui, je l’ai trouvé bouleversant.', 'Ja, ik vond hem aangrijpend.'],
        ['Pas vraiment, je l’ai trouvé un peu long.', 'Niet echt, ik vond hem wat lang.'],
        ['Oui, je l’ai trouvée bouleversant.', '✗ «Le roman» is mannelijk: «je l’ai trouvé bouleversant».']]],
      ['Et les lettres de l’héroïne ?', 'En de brieven van de heldin?', [
        ['Les lettres qu’elle a écrites sont magnifiques.', 'De brieven die ze schreef zijn prachtig.'],
        ['Je les ai lues deux fois.', 'Ik heb ze twee keer gelezen.'],
        ['Les lettres qu’elle a écrit sont magnifiques.', '✗ Het lijdend voorwerp staat vóór het deelwoord: overeenstemming, «écrites».']]],
      ['Tu cherches un autre livre ?', 'Zoek je nog een boek?', [
        ['Oui, tu pourrais me conseiller un roman suisse ?', 'Ja, kun je me een Zwitserse roman aanraden?'],
        ['Volontiers. Qu’est-ce que tu as lu récemment ?', 'Graag. Wat heb jij onlangs gelezen?'],
        ['Oui, tu peux me raden un livre ?', '✗ Aanraden is «conseiller» of «recommander».']]]
    ], end: ['Lis Ramuz, tu vas adorer.', 'Lees Ramuz, dat ga je geweldig vinden.'] },

    'fr-b2-05': { who: 'l’autre invité', turns: [
      ['Sans voiture, les commerces du centre vont mourir.', 'Zonder auto’s gaan de winkels in het centrum dood.', [
        ['Certes, certains commerçants auront peur. Pourtant, les études montrent le contraire.', 'Zeker, sommige winkeliers zullen bang zijn. Toch tonen studies het tegendeel.'],
        ['Bien que ce soit un risque, les piétons dépensent souvent plus.', 'Hoewel het een risico is, geven voetgangers vaak meer uit.'],
        ['C’est faux, point.', 'Te bot voor een debat. Geef eerst iets toe: «Certes…, pourtant…».']]],
      ['Mais les gens ont besoin de leur voiture !', 'Maar mensen hebben hun auto nodig!', [
        ['J’ai beau comprendre ça, il faut penser à la santé.', 'Hoe goed ik dat ook begrijp, we moeten aan de gezondheid denken.'],
        ['Cependant, les transports en commun se sont améliorés.', 'Het openbaar vervoer is echter beter geworden.'],
        ['J’ai beau que je comprends.', '✗ «Avoir beau» + infinitief: «j’ai beau comprendre».']]],
      ['Vous êtes un idéaliste.', 'U bent een idealist.', [
        ['Peut-être, mais les chiffres sont de mon côté.', 'Misschien, maar de cijfers staan aan mijn kant.'],
        ['On a beau me le dire, je reste convaincu.', 'Hoe vaak men het me ook zegt, ik blijf overtuigd.'],
        ['Et vous, vous êtes un dinosaure !', 'Grappig, maar een persoonlijke aanval verzwakt je betoog.']]]
    ], end: ['Merci à nos deux invités !', 'Dank aan onze twee gasten!'] },

    'fr-b2-06': { who: 'Martine', turns: [
      ['Bienvenue dans le quartier ! Vous venez d’où ?', 'Welkom in de buurt! Waar komt u vandaan?', [
        ['Des Pays-Bas. La ville dans laquelle j’ai grandi est près de la mer.', 'Uit Nederland. De stad waarin ik opgroeide ligt bij zee.'],
        ['D’Utrecht, une ville à laquelle je pense souvent.', 'Uit Utrecht, een stad waar ik vaak aan denk.'],
        ['La ville dans que j’ai grandi.', '✗ Na een voorzetsel: «dans laquelle».']]],
      ['Et vous travaillez ici ?', 'En werkt u hier?', [
        ['Oui, l’entreprise pour laquelle je travaille est à Lille.', 'Ja, het bedrijf waarvoor ik werk zit in Lille.'],
        ['Oui, avec des collègues avec qui je m’entends très bien.', 'Ja, met collega’s met wie ik goed overweg kan.'],
        ['L’entreprise pour qui je travaille.', '✗ Bij dingen: «pour laquelle». «Qui» na een voorzetsel is voor personen.']]],
      ['Vous connaissez déjà du monde ?', 'Kent u al mensen?', [
        ['Juste le voisin à qui j’ai demandé de l’aide.', 'Alleen de buurman aan wie ik om hulp vroeg.'],
        ['Pas encore, c’est la première fête à laquelle je participe.', 'Nog niet, dit is het eerste feest waaraan ik meedoe.'],
        ['La première fête à lequel je participe.', '✗ «Fête» is vrouwelijk: «à laquelle».']]]
    ], end: ['Venez, je vous présente tout le monde !', 'Kom, ik stel u aan iedereen voor!'] },

    'fr-b2-07': { who: 'Mathieu', turns: [
      ['Il disait quoi, ce message ?', 'Wat stond er in dat bericht?', [
        ['Il disait que mon compte avait été bloqué.', 'Dat mijn rekening was geblokkeerd.'],
        ['On me demandait si j’avais déjà donné mon code.', 'Ze vroegen of ik mijn code al had doorgegeven.'],
        ['Il disait que mon compte a été bloqué.', '✗ Na een verleden tijd: plus-que-parfait, «avait été bloqué».']]],
      ['Et tu as appelé la banque ?', 'En heb je de bank gebeld?', [
        ['Oui, ils m’ont dit qu’ils n’avaient jamais envoyé ce message.', 'Ja, ze zeiden dat ze dat bericht nooit hadden gestuurd.'],
        ['Oui, la conseillère a promis qu’elle me rappellerait.', 'Ja, de adviseur beloofde dat ze me zou terugbellen.'],
        ['Elle a promis qu’elle me rappellera.', '✗ Toekomst in het verleden: conditionnel, «rappellerait».']]],
      ['Heureusement que tu n’as pas cliqué !', 'Gelukkig heb je niet geklikt!', [
        ['Oui, si j’avais cliqué, j’aurais tout perdu.', 'Ja, als ik had geklikt, was ik alles kwijt geweest.'],
        ['C’est clair. Je l’ai signalé à la police.', 'Zeker. Ik heb het bij de politie gemeld.'],
        ['Si j’aurais cliqué…', '✗ Na «si» geen conditionnel: «si j’avais cliqué».']]]
    ], end: ['Bien joué, mon chum !', 'Goed gedaan, makker!'] },

    'fr-b2-08': { who: 'Laure', turns: [
      ['Alors, tu as aimé la pièce ?', 'En, vond je het stuk goed?', [
        ['Oui, j’y pense encore !', 'Ja, ik denk er nog steeds aan!'],
        ['Beaucoup. On en parle autour d’un verre ?', 'Heel erg. Zullen we erover praten bij een drankje?'],
        ['Oui, j’en pense encore.', '✗ «Penser à quelque chose» → «y»: «j’y pense».']]],
      ['Et l’actrice principale ?', 'En de hoofdrolspeelster?', [
        ['Je pense souvent à elle, elle était bouleversante.', 'Ik denk vaak aan haar, ze was aangrijpend.'],
        ['On parle beaucoup d’elle en ce moment.', 'Er wordt nu veel over haar gesproken.'],
        ['J’y pense souvent, à l’actrice.', '✗ Bij personen na «penser à» gebruik je «à elle», niet «y».']]],
      ['Tu as acheté le programme ?', 'Heb je het programma gekocht?', [
        ['Oui, j’en ai pris deux, un pour toi.', 'Ja, ik heb er twee genomen, één voor jou.'],
        ['Non, il n’y en avait plus.', 'Nee, er waren er geen meer.'],
        ['Oui, j’ai pris deux.', '✗ Met een hoeveelheid zonder zelfstandig naamwoord heb je «en» nodig: «j’en ai pris deux».']]]
    ], end: ['Tu es un amour. On y retourne l’an prochain ?', 'Lief van je. Gaan we volgend jaar weer?'] },

    'fr-b2-09': { who: 'Moussa', turns: [
      ['Où te vois-tu dans dix ans ?', 'Waar zie je jezelf over tien jaar?', [
        ['D’ici là, j’aurai fondé ma propre entreprise.', 'Tegen die tijd heb ik mijn eigen bedrijf opgericht.'],
        ['Quand j’aurai fini mes études, je partirai à l’étranger.', 'Als ik mijn studie af heb, ga ik naar het buitenland.'],
        ['Quand j’ai fini mes études, je partirai.', '✗ Wat in de toekomst eerst áf is: futur antérieur, «quand j’aurai fini».']]],
      ['Tu travailles ici depuis longtemps ?', 'Werk je hier al lang?', [
        ['Depuis trois ans.', 'Al drie jaar.'],
        ['Je suis arrivé il y a trois ans.', 'Ik ben drie jaar geleden gekomen.'],
        ['Je travaille ici il y a trois ans.', '✗ «Il y a» = geleden. Iets wat nog duurt: «depuis trois ans».']]],
      ['Et ton prochain grand projet ?', 'En je volgende grote project?', [
        ['Je pars au Sénégal dans six mois.', 'Over zes maanden ga ik naar Senegal.'],
        ['Dans deux ans, j’aurai appris le wolof !', 'Over twee jaar heb ik Wolof geleerd!'],
        ['Je pars au Sénégal en six mois.', '✗ «Over (een tijd)» is «dans»: «dans six mois». «En six mois» = binnen zes maanden.']]]
    ], end: ['Inch’Allah ! On en reparle.', 'Als God het wil! We spreken elkaar nog.'] },

    'fr-b2-10': { who: 'le service client', turns: [
      ['Service client, bonjour. Que puis-je pour vous ?', 'Klantenservice, goedendag. Wat kan ik voor u doen?', [
        ['Bonjour. Après avoir attendu trois semaines, j’ai reçu un colis abîmé.', 'Goedendag. Na drie weken wachten kreeg ik een beschadigd pakket.'],
        ['Je vous appelle au sujet de ma commande n° 4521.', 'Ik bel over mijn bestelling nummer 4521.'],
        ['Après avoir attendu, j’ai reçu un colis kapot.', '✗ Beschadigd is «abîmé» of «endommagé».']]],
      ['Je suis désolé. Vous voulez un bon d’achat ?', 'Het spijt me. Wilt u een tegoedbon?', [
        ['Je souhaiterais plutôt être remboursé.', 'Ik zou liever mijn geld terugkrijgen.'],
        ['Je vous serais reconnaissant de me renvoyer un article neuf.', 'Ik zou het op prijs stellen als u een nieuw artikel stuurt.'],
        ['Non, je veux mon argent maintenant !', 'Duidelijk, maar te bot. Beleefd en vasthoudend werkt beter.']]],
      ['Très bien. Je dois envoyer un technicien ?', 'Goed. Moet ik een monteur sturen?', [
        ['Non, je vais faire réparer l’ancien par un ami.', 'Nee, ik laat de oude door een vriend repareren.'],
        ['Non merci, faites-moi simplement parvenir le remboursement.', 'Nee dank u, laat me gewoon de terugbetaling toekomen.'],
        ['Non, je vais laisser réparer l’ancien.', '✗ Dunglish: «laten repareren» is «faire réparer».']]]
    ], end: ['C’est noté. Vous recevrez un e-mail de confirmation.', 'Genoteerd. U krijgt een bevestigingsmail.'] },

    'fr-c1-01': { who: 'Sandrine', turns: [
      ['Commence ton discours. Comment tu dis « bienvenue à tous » ?', 'Begin je toespraak. Hoe zeg je «welkom allemaal»?', [
        ['Mesdames et Messieurs, je suis heureux de vous accueillir ce soir.', 'Dames en heren, ik ben blij u vanavond te verwelkomen.'],
        ['Chers collègues, permettez-moi de vous souhaiter la bienvenue.', 'Beste collega’s, staat u mij toe u welkom te heten.'],
        ['Salut tout le monde, ça roule ?', 'Prima onder vrienden, maar te informeel voor een receptie.']]],
      ['Bien. Et pour remercier les organisateurs ?', 'Goed. En om de organisatoren te bedanken?', [
        ['Sans doute faut-il d’abord remercier ceux qui ont rendu cette soirée possible.', 'Allereerst moeten we zonder twijfel hen bedanken die deze avond mogelijk maakten.'],
        ['Peut-être devrions-nous commencer par remercier l’équipe.', 'Misschien moeten we beginnen met het team te bedanken.'],
        ['Peut-être nous devrions remercier l’équipe.', '✗ In de schrijftaal komt na «peut-être» vooraan inversie: «peut-être devrions-nous».']]],
      ['Et pour conclure ?', 'En om af te sluiten?', [
        ['Je vous souhaite une excellente soirée.', 'Ik wens u een uitstekende avond.'],
        ['Sur ce, je lève mon verre à notre réussite.', 'Daarop hef ik het glas op ons succes.'],
        ['Voilà, c’est tout, bisous.', 'Te informeel voor een formele toespraak.']]]
    ], end: ['Parfait. Tu vas briller ce soir.', 'Perfect. Je gaat vanavond schitteren.'] },

    'fr-c1-02': { who: 'ta cheffe', turns: [
      ['Alors, le nouveau produit marche ?', 'En, werkt het nieuwe product?', [
        ['Il semblerait que les ventes augmentent légèrement.', 'Het lijkt erop dat de verkoop licht stijgt.'],
        ['Les premiers chiffres sont encourageants, mais encore provisoires.', 'De eerste cijfers zijn bemoedigend, maar nog voorlopig.'],
        ['Oui, c’est sûr à 100 % !', 'Te stellig voor voorlopige resultaten. Nuanceer.']]],
      ['Il me faut une certitude.', 'Ik heb zekerheid nodig.', [
        ['Je comprends. Il me semble que la tendance est positive, mais il faut attendre.', 'Begrijpelijk. Volgens mij is de trend positief, maar we moeten afwachten.'],
        ['Actuellement, nous n’avons que deux semaines de données.', 'Momenteel hebben we pas twee weken aan data.'],
        ['Il me semble que la tendance soit positive.', '✗ Uitzondering: «il me semble que» krijgt de indicatif («est»), terwijl «il semble que» vaak de subjonctif krijgt.']]],
      ['On pourrait l’annoncer à la presse ?', 'Kunnen we het aan de pers bekendmaken?', [
        ['Éventuellement, mais plutôt le mois prochain.', 'Eventueel, maar liever volgende maand.'],
        ['Je proposerais d’attendre les chiffres définitifs.', 'Ik zou voorstellen de definitieve cijfers af te wachten.'],
        ['Eventuellement, et actuellement c’est déjà fait.', '✗ Valse vriend: «actuellement» = momenteel, niet «eigenlijk».']]]
    ], end: ['D’accord, on attend.', 'Goed, we wachten.'] },

    'fr-c1-03': { who: 'Benoît', turns: [
      ['Ils te disent quoi, dans cette lettre ?', 'Wat zeggen ze in die brief?', [
        ['Je me suis vu refuser le permis de construire.', 'Mijn bouwvergunning is geweigerd.'],
        ['Ma demande a été rejetée.', 'Mijn aanvraag is afgewezen.'],
        ['Je me suis vu refusé le permis.', '✗ Bij «se voir» + infinitief: «je me suis vu refuser».']]],
      ['Et pourquoi ?', 'En waarom?', [
        ['En raison d’un dossier incomplet, apparemment.', 'Vanwege een onvolledig dossier, blijkbaar.'],
        ['Faute de documents justificatifs.', 'Bij gebrek aan bewijsstukken.'],
        ['À cause que le dossier est incomplet.', '✗ Fout: «à cause de» + zelfstandig naamwoord, of formeel «en raison de».']]],
      ['Qu’est-ce qu’ils ont décidé exactement ?', 'Wat hebben ze precies besloten?', [
        ['Il a été décidé de suspendre la procédure.', 'Er is besloten de procedure op te schorten.'],
        ['Il a été décidé que je pourrais faire appel.', 'Er is besloten dat ik in beroep kan gaan.'],
        ['On a été décidé…', '✗ Onpersoonlijk passief: «il a été décidé».']]]
    ], end: ['On rédige une réponse ensemble ?', 'Schrijven we samen een antwoord?'] },

    'fr-c1-04': { who: 'Arnaud', turns: [
      ['« Bien qu’il fût tard, il travaillait. » Tu comprends ?', '«Hoewel het laat was, werkte hij.» Begrijp je het?', [
        ['Oui : en français moderne, « bien qu’il soit tard ».', 'Ja: in modern Frans «bien qu’il soit tard».'],
        ['« Fût », c’est le subjonctif imparfait de « être », non ?', '«Fût» is de subjonctif imparfait van «être», toch?'],
        ['« Fût », c’est le passé simple.', '✗ Let op het accent: «fut» is passé simple, «fût» met circonflexe is subjonctif imparfait.']]],
      ['Et « Il fallait qu’il partît » ?', 'En «Il fallait qu’il partît»?', [
        ['Aujourd’hui on dit : « Il fallait qu’il parte. »', 'Vandaag zeg je: «Il fallait qu’il parte.»'],
        ['Le -ît avec circonflexe, c’est le signe du subjonctif imparfait.', 'De -ît met circonflexe is het teken van de subjonctif imparfait.'],
        ['On dit : « Il fallait qu’il partait. »', '✗ Na «il fallait que» blijft het subjonctif: «qu’il parte».']]],
      ['Tu sais comment le reconnaître ?', 'Weet je hoe je hem herkent?', [
        ['Souvent -ss- et un circonflexe : « qu’il eût, qu’il fît, que nous fussions ».', 'Vaak -ss- en een circonflexe: «qu’il eût, qu’il fît, que nous fussions».'],
        ['Il vient du passé simple, avec -sse ou un accent circonflexe.', 'Hij komt van de passé simple, met -sse of een circonflexe.'],
        ['On l’utilise beaucoup à l’oral.', '✗ Tegenwoordig vrijwel alleen in literatuur, nauwelijks gesproken.']]]
    ], end: ['Tu lis comme un vrai lettré !', 'Je leest als een echte letterkundige!'] },

    'fr-c1-05': { who: 'Geneviève', turns: [
      ['« Quoique » ou « quoi que » ? Explique-moi.', '«Quoique» of «quoi que»? Leg uit.', [
        ['« Quoique » veut dire « bien que » ; « quoi que » veut dire « peu importe ce que ».', '«Quoique» = hoewel; «quoi que» = wat ook.'],
        ['« Quoi que tu fasses » : n’importe quoi. « Quoique fatigué » : bien que fatigué.', '«Quoi que tu fasses»: wat je ook doet. «Quoique fatigué»: hoewel moe.'],
        ['C’est la même chose.', '✗ Nee: «quoique» (hoewel) en «quoi que» (wat ook) betekenen iets anders.']]],
      ['Complète : « … soit la météo, on part. »', 'Vul aan: «… soit la météo, on part.»', [
        ['Quelle que soit la météo, on part.', 'Wat het weer ook is, we gaan.'],
        ['Quel que soit le temps, on part.', 'Hoe het weer ook is, we gaan.'],
        ['Quelque soit la météo, on part.', '✗ Klassieke fout: «quel(le) que» in twee woorden, overeenstemmend met het woord.']]],
      ['Et « tout » devant un adjectif féminin ?', 'En «tout» voor een vrouwelijk bijvoeglijk naamwoord?', [
        ['Elle était toute contente.', 'Ze was helemaal blij.'],
        ['Devant une consonne, « toute » s’accorde : toute petite.', 'Voor een medeklinker stemt «toute» overeen: toute petite.'],
        ['Elle était tout contente.', '✗ Uitzondering: «tout» als bijwoord is onveranderlijk, maar vóór een vrouwelijk woord met een medeklinker wordt het «toute».']]]
    ], end: ['Impeccable, je n’ai plus rien à corriger !', 'Onberispelijk, ik hoef niets meer te verbeteren!'] },

    'fr-c1-06': { who: 'Valérie', turns: [
      ['Commence : comment annonces-tu ton plan ?', 'Begin: hoe kondig je je opbouw aan?', [
        ['Dans un premier temps, je présenterai le contexte ; dans un second temps, nos résultats.', 'Eerst schets ik de context, daarna onze resultaten.'],
        ['Mon exposé s’articulera en deux parties.', 'Mijn presentatie bestaat uit twee delen.'],
        ['D’abord je vais parler, après je vais parler encore.', 'Begrijpelijk, maar te vaag voor een congres.']]],
      ['Insiste sur l’idée principale.', 'Leg nadruk op het hoofdidee.', [
        ['Ce qui compte vraiment, c’est la durabilité.', 'Wat echt telt, is duurzaamheid.'],
        ['Ce dont nous avons besoin, c’est d’une vision commune.', 'Wat we nodig hebben, is een gedeelde visie.'],
        ['Ce que nous avons besoin, c’est une vision.', '✗ «Avoir besoin de» → «ce dont».']]],
      ['Et ta conclusion ?', 'En je conclusie?', [
        ['En somme, le projet est prometteur mais exigeant.', 'Kortom, het project is veelbelovend maar veeleisend.'],
        ['Pour conclure, je vous remercie de votre attention.', 'Tot slot dank ik u voor uw aandacht.'],
        ['Bon, voilà, c’est fini.', 'Te abrupt. Sluit af met «En somme…» of «Pour conclure…».']]]
    ], end: ['Très clair. Tu es prêt.', 'Heel helder. Je bent er klaar voor.'] },

    'fr-c1-07': { who: 'la journaliste', turns: [
      ['Que disent les nouveaux chiffres du chômage ?', 'Wat zeggen de nieuwe werkloosheidscijfers?', [
        ['Le chômage a baissé de 0,3 point.', 'De werkloosheid is met 0,3 procentpunt gedaald.'],
        ['Il est passé de 7,4 % à 7,1 %.', 'Hij is van 7,4% naar 7,1% gegaan.'],
        ['Le chômage a baissé avec 0,3 point.', '✗ «Dalen met» is «baisser de».']]],
      ['Et l’inflation ?', 'En de inflatie?', [
        ['Elle a augmenté de 2 % sur un an.', 'Die is in een jaar met 2% gestegen.'],
        ['Elle est passée de 1,5 % à 3,5 %.', 'Die is van 1,5% naar 3,5% gegaan.'],
        ['Elle a augmenté avec 2 %.', '✗ «Stijgen met» is «augmenter de».']]],
      ['Les Français sont inquiets ?', 'Zijn de Fransen ongerust?', [
        ['La plupart des ménages s’inquiètent pour leur pouvoir d’achat.', 'De meeste huishoudens maken zich zorgen over hun koopkracht.'],
        ['La plupart pensent que les prix vont encore monter.', 'De meesten denken dat de prijzen verder stijgen.'],
        ['La plupart des ménages s’inquiète.', '✗ Uitzondering: na «la plupart (des)» staat het werkwoord in het meervoud: «s’inquiètent».']]]
    ], end: ['Merci pour cet éclairage.', 'Dank voor deze toelichting.'] },

    'fr-c1-08': { who: 'Mme Duval', turns: [
      ['Quelle est votre problématique ?', 'Wat is uw probleemstelling?', [
        ['Dans quelle mesure la technologie nous rend-elle plus libres ?', 'In hoeverre maakt technologie ons vrijer?'],
        ['Peut-on être libre sans être responsable ?', 'Kun je vrij zijn zonder verantwoordelijk te zijn?'],
        ['Mon sujet, c’est la technologie.', '✗ Dat is een onderwerp, geen probleemstelling. Formuleer een vraag.']]],
      ['Comment reliez-vous vos deux parties ?', 'Hoe verbindt u uw twee delen?', [
        ['Étant donné que la technologie crée des dépendances, il faut nuancer.', 'Aangezien technologie afhankelijkheid schept, moeten we nuanceren.'],
        ['Les écrans nous isolent, si bien que la liberté devient relative.', 'Schermen isoleren ons, zodat vrijheid relatief wordt.'],
        ['Étant donné que la technologie crée, donc il faut…', '✗ Dubbel: «étant donné que» en «donc» samen. Kies één verbinding.']]],
      ['Et l’objectif de votre conclusion ?', 'En het doel van uw conclusie?', [
        ['Ouvrir le débat afin que le lecteur se pose de nouvelles questions.', 'Het debat openen zodat de lezer zich nieuwe vragen stelt.'],
        ['Proposer une synthèse afin que chacun puisse se faire un avis.', 'Een synthese bieden zodat ieder een mening kan vormen.'],
        ['Ouvrir le débat afin que le lecteur se posera des questions.', '✗ Na «afin que» komt de subjonctif: «se pose».']]]
    ], end: ['Rigoureux. Rédigez-le au propre.', 'Grondig. Werk het netjes uit.'] },

    'fr-c1-09': { who: 'Jean-Pierre', turns: [
      ['Chez nous en Belgique, on dit « septante » et « nonante ».', 'Bij ons in België zeggen we «septante» en «nonante».', [
        ['J’ai septante-deux euros en poche, c’est assez pour un café ?', 'Ik heb tweeënzeventig euro op zak, genoeg voor een koffie?'],
        ['C’est plus logique que « soixante-dix », non ?', 'Dat is logischer dan «soixante-dix», toch?'],
        ['Et « huitante » aussi, en Belgique ?', '✗ «Huitante» zeggen ze in delen van Zwitserland, niet in België (daar «quatre-vingts»).']]],
      ['Et « tantôt », tu sais ce que ça veut dire chez nous ?', 'En weet je wat «tantôt» bij ons betekent?', [
        ['Ça veut dire « cet après-midi » ou « tout à l’heure », non ?', 'Dat betekent «vanmiddag» of «straks», toch?'],
        ['Non, tu peux m’expliquer ?', 'Nee, kun je het uitleggen?'],
        ['Ça veut dire « jamais » ?', '✗ «Tantôt» betekent in België «straks» of «vanmiddag».']]],
      ['Et toi, tu connais un mot du Québec ou d’Afrique ?', 'En ken jij een woord uit Québec of Afrika?', [
        ['Au Québec, on dit « char » pour une voiture.', 'In Québec zeggen ze «char» voor auto.'],
        ['À Dakar, j’ai appris « essencerie » pour une station-service.', 'In Dakar leerde ik «essencerie» voor benzinestation.'],
        ['Au Québec, « déjeuner », c’est le dîner du soir.', '✗ In Québec is «déjeuner» het ontbijt, «dîner» de lunch en «souper» het avondeten.']]]
    ], end: ['Vive la francophonie !', 'Leve de Franstalige wereld!'] },

    'fr-c1-10': { who: 'Clémence', turns: [
      ['Ton texte ? Hmm… ce n’est pas mal.', 'Je tekst? Hmm… niet slecht.', [
        ['« Pas mal », ça veut dire que tu l’as vraiment aimé ?', 'Betekent «pas mal» dat je hem echt goed vond?'],
        ['Sois franche : qu’est-ce qui ne va pas ?', 'Wees eerlijk: wat klopt er niet?'],
        ['Merci, alors c’est mauvais ?', '✗ «Pas mal» is meestal positief, een understatement voor «best goed».']]],
      ['Disons que la fin n’est pas franchement convaincante.', 'Laten we zeggen dat het einde niet echt overtuigt.', [
        ['D’accord, donc la fin ne te plaît guère.', 'Oké, het einde bevalt je dus nauwelijks.'],
        ['Je comprends : il faut retravailler la fin.', 'Begrepen: het einde moet herschreven.'],
        ['Donc la fin te plaît guère beaucoup.', '✗ «Ne … guère» = nauwelijks, zonder «beaucoup»: «la fin ne te plaît guère».']]],
      ['Et toi, tu as lu le mien ?', 'En heb jij de mijne gelezen?', [
        ['Oui, ce n’est pas mal du tout, vraiment !', 'Ja, echt helemaal niet slecht!'],
        ['Oui, ce n’est pas franchement mon style, mais c’est bien écrit.', 'Ja, niet echt mijn stijl, maar goed geschreven.'],
        ['Oui, c’est nul.', 'Misschien eerlijk, maar heel bot in het Frans. Gebruik een understatement.']]]
    ], end: ['On est quittes, alors !', 'Dan staan we quitte!'] },

    'fr-c2-01': { who: 'Bertrand', turns: [
      ['Alors, « L’Étranger » en version originale ?', 'En, «De vreemdeling» in het origineel?', [
        ['Saisissant. La sobriété du style m’a marqué.', 'Indrukwekkend. De soberheid van de stijl is me bijgebleven.'],
        ['Déroutant, mais je l’ai lu d’une traite.', 'Verwarrend, maar ik heb het in één ruk uitgelezen.'],
        ['C’était bien, j’ai aimé.', 'Klopt, maar wat vlak voor een leesclub. Wees preciezer.']]],
      ['« Il entra et s’assit. » Tu dirais ça comment à l’oral ?', 'Hoe zou je «Il entra et s’assit» gesproken zeggen?', [
        ['« Il est entré et il s’est assis. »', '«Hij kwam binnen en ging zitten.»'],
        ['Au passé composé : « il est entré, il s’est assis ».', 'In de passé composé: «il est entré, il s’est assis».'],
        ['« Il a entré et il a assis. »', '✗ Bewegingswerkwoorden en wederkerende werkwoorden gaan met «être».']]],
      ['Et à quoi sert le passé simple dans le récit ?', 'Waarvoor dient de passé simple in het verhaal?', [
        ['Il marque les actions de premier plan, détachées du présent.', 'Hij markeert de hoofdhandelingen, los van het heden.'],
        ['Il crée une distance littéraire.', 'Hij schept een literaire afstand.'],
        ['Il décrit le décor, comme l’imparfait.', '✗ Het decor is voor de imparfait; de passé simple draagt de handeling.']]]
    ], end: ['Analyse remarquable.', 'Opmerkelijke analyse.'] },

    'fr-c2-02': { who: 'le professeur', turns: [
      ['« Je meurs de soif auprès de la fontaine. » Quelle figure ?', '«Ik sterf van dorst bij de bron.» Welke stijlfiguur?', [
        ['Un paradoxe.', 'Een paradox.'],
        ['C’est un oxymore de situation, un paradoxe.', 'Een tegenstrijdigheid in de situatie, een paradox.'],
        ['Une métaphore filée.', '✗ Geen doorgetrokken metafoor; de kern is de tegenstrijdigheid.']]],
      ['Et « cette obscure clarté » ?', 'En «die duistere helderheid»?', [
        ['Un oxymore : deux termes contradictoires réunis.', 'Een oxymoron: twee tegenstrijdige woorden samen.'],
        ['C’est un oxymore, célèbre chez Corneille.', 'Een oxymoron, beroemd bij Corneille.'],
        ['Une litote.', '✗ Een litote is een understatement («Va, je ne te hais point»).']]],
      ['Et l’effet de l’oxymore ?', 'En het effect van het oxymoron?', [
        ['Il crée une tension qui frappe l’imagination.', 'Het schept een spanning die de verbeelding treft.'],
        ['Il rend une réalité complexe en une image saisissante.', 'Het vangt een complexe werkelijkheid in een treffend beeld.'],
        ['Il rend le texte plus facile.', '✗ Eerder het omgekeerde: het vraagt de lezer om na te denken.']]]
    ], end: ['Excellent commentaire.', 'Uitstekend commentaar.'] },

    'fr-c2-03': { who: 'l’agent immobilier', turns: [
      ['Voici le bail. Des questions ?', 'Hier is het huurcontract. Vragen?', [
        ['Que signifie « la garantie locative » ?', 'Wat betekent «la garantie locative»?'],
        ['Qu’entendez-vous par « état des lieux de sortie » ?', 'Wat bedoelt u met «état des lieux de sortie»?'],
        ['Que veut dire « le bail » ? C’est le loyer ?', '✗ «Le bail» is het huurcontract, «le loyer» de huur.']]],
      ['La garantie, c’est trois mois de loyer bloqués sur un compte.', 'De waarborg is drie maanden huur op een geblokkeerde rekening.', [
        ['Et comment résilier le bail ?', 'En hoe zeg ik het contract op?'],
        ['Le préavis est de combien de mois ?', 'Hoeveel maanden is de opzegtermijn?'],
        ['Et comment je résilie le loyer ?', '✗ Je zegt het contract op: «résilier le bail».']]],
      ['Trois mois de préavis, par lettre recommandée.', 'Drie maanden opzegtermijn, per aangetekende brief.', [
        ['Donc je dois envoyer un recommandé trois mois à l’avance.', 'Dus ik moet drie maanden vooraf een aangetekende brief sturen.'],
        ['Si je comprends bien, un simple e-mail ne suffit pas.', 'Als ik het goed begrijp, is een e-mail niet genoeg.'],
        ['Donc un SMS suffit.', '✗ Nee, het moet per aangetekende brief.']]]
    ], end: ['Exactement. On signe ?', 'Precies. Tekenen we?'] },

    'fr-c2-04': { who: 'Yanis', turns: [
      ['Frère, tu parles comme un bouquin ! Détends-toi.', 'Man, je praat als een boek! Ontspan.', [
        ['Ok, vas-y, apprends-moi. « Chelou », c’est quoi ?', 'Oké, leer het me. Wat is «chelou»?'],
        ['Tu fais quoi ce soir, alors ?', 'Wat doe je vanavond dan?'],
        ['Que fais-tu ce soir, mon cher ami ?', 'Correct, maar veel te netjes voor een student in Marseille.']]],
      ['« Chelou », c’est « louche » en verlan : bizarre.', '«Chelou» is «louche» in verlan: vreemd.', [
        ['Ah ! Et « relou » ?', 'Ah! En «relou»?'],
        ['Donc ce prof est chelou !', 'Dus die leraar is vreemd!'],
        ['Donc « chelou » veut dire « gentil » ?', '✗ «Chelou» = vreemd, verdacht.']]],
      ['« Relou », c’est « lourd » : pénible. T’as capté ?', '«Relou» is «lourd»: irritant. Snap je?', [
        ['Ouais, j’ai capté. C’est pas compliqué.', 'Ja, gesnapt. Het is niet moeilijk.'],
        ['Carrément ! Je sais pas pourquoi on l’apprend pas en cours.', 'Absoluut! Ik weet niet waarom we het niet op school leren.'],
        ['Oui, je ne l’ai pas capté.', '✗ Dat zegt het tegendeel, en in spreektaal valt «ne» weg: «j’ai capté».']]]
    ], end: ['T’es un vrai Marseillais maintenant, fada !', 'Je bent nu een echte Marseillais, gekkie!'] },

    'fr-c2-05': { who: 'Agnès', turns: [
      ['« Les réunions se sont succédé » : accord ou pas ?', '«Les réunions se sont succédé»: overeenstemming of niet?', [
        ['Pas d’accord : « se succéder à », le « se » est complément indirect.', 'Geen overeenstemming: bij «se succéder à» is «se» meewerkend voorwerp.'],
        ['C’est juste, « succédé » reste invariable.', 'Klopt, «succédé» blijft onveranderd.'],
        ['Il faut écrire « succédées ».', '✗ Uitzondering: «se» is hier meewerkend voorwerp (succéder à), dus geen overeenstemming.']]],
      ['« Elles se sont lavé… les mains » ?', '«Elles se sont lavé… les mains»?', [
        ['« Lavé » : le COD « les mains » est après le verbe.', '«Lavé»: het lijdend voorwerp «les mains» staat erachter.'],
        ['Pas d’accord, car « les mains » suit le participe.', 'Geen overeenstemming, want «les mains» volgt.'],
        ['« Lavées », car c’est elles.', '✗ Het lijdend voorwerp «les mains» staat na het werkwoord: «lavé».']]],
      ['Et « Les efforts qu’il a fallu » ?', 'En «Les efforts qu’il a fallu»?', [
        ['Invariable : « falloir » est impersonnel.', 'Onveranderlijk: «falloir» is onpersoonlijk.'],
        ['On écrit « fallu », jamais « fallus ».', 'Je schrijft «fallu», nooit «fallus».'],
        ['« Fallus », car « efforts » est avant.', '✗ Onpersoonlijke werkwoorden stemmen nooit overeen.']]]
    ], end: ['Tu es plus fort que le Bescherelle !', 'Je bent beter dan de Bescherelle!'] },

    'fr-c2-06': { who: 'la présentatrice', turns: [
      ['Votre thèse est exagérée, non ?', 'Uw stelling is overdreven, toch?', [
        ['Je vous le concède : certains passages sont provocateurs.', 'Dat geef ik toe: sommige passages zijn provocerend.'],
        ['Je vous accorde que le ton est vif.', 'Ik geef toe dat de toon fel is.'],
        ['Non, vous n’avez rien compris.', 'Te aanvallend. Geef eerst iets toe.']]],
      ['Alors vous reconnaissez votre erreur ?', 'Dus u erkent uw fout?', [
        ['Il n’en reste pas moins que les faits me donnent raison.', 'Dat neemt niet weg dat de feiten me gelijk geven.'],
        ['Pas du tout. Il n’en demeure pas moins que le problème est réel.', 'Helemaal niet. Het probleem blijft echt.'],
        ['Il n’en reste pas plus que…', '✗ De vaste uitdrukking is «il n’en reste pas moins que».']]],
      ['Et si les critiques continuent ?', 'En als de kritiek doorgaat?', [
        ['Quoi qu’on en dise, je maintiens ma position.', 'Wat men er ook van zegt, ik blijf bij mijn standpunt.'],
        ['Quelles que soient les critiques, le débat est utile.', 'Wat de kritiek ook is, het debat is nuttig.'],
        ['Quoiqu’on en dise…', '✗ Hier «quoi qu’» in twee woorden: «wat men ook zegt».']]]
    ], end: ['Merci pour ce débat passionnant.', 'Dank voor dit boeiende debat.'] },

    'fr-c2-07': { who: 'Isabelle', turns: [
      ['« Après qu’il soit parti… » Correct ?', '«Après qu’il soit parti…» Correct?', [
        ['Non : « après qu’il est parti », à l’indicatif.', 'Nee: «après qu’il est parti», in de indicatif.'],
        ['Normalement, c’est l’indicatif après « après que ».', 'Normaal volgt de indicatif na «après que».'],
        ['Oui, après « après que » on met le subjonctif.', '✗ Uitzondering die ook Fransen fout doen: na «après que» de indicatif (anders dan «avant que»).']]],
      ['« Malgré qu’il pleuve » ?', '«Malgré qu’il pleuve»?', [
        ['Mieux : « bien qu’il pleuve » ou « malgré la pluie ».', 'Beter: «bien qu’il pleuve» of «malgré la pluie».'],
        ['« Malgré que » est critiqué ; on préfère « bien que ».', '«Malgré que» wordt afgekeurd; «bien que» is beter.'],
        ['C’est parfait.', '✗ «Malgré que» geldt als slordig; gebruik «bien que».']]],
      ['Et « pallier à un problème » ?', 'En «pallier à un problème»?', [
        ['« Pallier un problème », sans « à ».', '«Pallier un problème», zonder «à».'],
        ['« Pallier » est transitif direct.', '«Pallier» heeft een direct lijdend voorwerp.'],
        ['C’est juste, comme « remédier à ».', '✗ Verleidelijk door «remédier à», maar het is «pallier un problème».']]]
    ], end: ['Vous écrivez mieux que nos stagiaires !', 'U schrijft beter dan onze stagiairs!'] },

    'fr-c2-08': { who: 'l’animateur', turns: [
      ['« Il sortit. Il vit la mer. Il sourit. » Fais une phrase.', '«Hij ging naar buiten. Hij zag de zee. Hij glimlachte.» Maak één zin.', [
        ['Sorti sur la terrasse, il vit la mer et sourit.', 'Op het terras gekomen, zag hij de zee en glimlachte.'],
        ['Ayant aperçu la mer en sortant, il sourit.', 'Toen hij bij het naar buiten gaan de zee zag, glimlachte hij.'],
        ['Sortant, voyant la mer, souriant.', '✗ Geen hoofdzin meer; je hebt een vervoegd werkwoord nodig.']]],
      ['Ajoute une inversion.', 'Voeg een inversie toe.', [
        ['À peine était-il sorti qu’il vit la mer.', 'Nauwelijks was hij buiten of hij zag de zee.'],
        ['Ainsi découvrit-il la mer pour la première fois.', 'Zo ontdekte hij de zee voor het eerst.'],
        ['À peine il était sorti qu’il vit la mer.', '✗ Na «à peine» vooraan in de schrijftaal inversie: «à peine était-il».']]],
      ['Attention au participe en tête !', 'Let op het deelwoord vooraan!', [
        ['Oui, il doit avoir le même sujet que la principale.', 'Ja, het moet hetzelfde onderwerp hebben als de hoofdzin.'],
        ['« Sorti sur la terrasse, la mer brillait » serait fautif.', '«Sorti sur la terrasse, la mer brillait» zou fout zijn.'],
        ['Non, le sujet peut être différent.', '✗ Een losstaand deelwoord moet bij het onderwerp van de hoofdzin horen.']]]
    ], end: ['Voilà une vraie période !', 'Dat is een echte volzin!'] },

    'fr-c2-09': { who: 'Margaux', turns: [
      ['Qu’est-ce qui ne va pas ?', 'Wat is er?', [
        ['J’en veux à Paul : il a raconté mon secret.', 'Ik neem het Paul kwalijk: hij heeft mijn geheim verteld.'],
        ['Paul m’a trahi, je lui en veux.', 'Paul heeft me verraden, ik ben boos op hem.'],
        ['Je veux Paul.', '✗ «En vouloir à quelqu’un» = iemand iets kwalijk nemen.']]],
      ['Oh là là, il a mis les pieds dans le plat !', 'O jee, hij is met de deur in huis gevallen!', [
        ['« Mettre les pieds dans le plat » ? Ça veut dire quoi ?', 'Wat betekent «mettre les pieds dans le plat»?'],
        ['Oui, et maintenant j’en ai ras le bol.', 'Ja, en nu heb ik er genoeg van.'],
        ['Il a marché dans la nourriture ?', '✗ Het is figuurlijk: een gevoelig onderwerp onhandig aansnijden.']]],
      ['Ne t’en fais pas, ça va s’arranger.', 'Maak je geen zorgen, het komt goed.', [
        ['Tu as raison, je vais y réfléchir.', 'Je hebt gelijk, ik ga erover nadenken.'],
        ['J’espère. Je n’y peux rien de toute façon.', 'Ik hoop het. Ik kan er toch niets aan doen.'],
        ['Je vais en réfléchir.', '✗ «Réfléchir à» → «y réfléchir».']]]
    ], end: ['Allez, viens, on va se changer les idées.', 'Kom, we gaan iets leuks doen.'] },

    'fr-c2-10': { who: 'Isabelle', turns: [
      ['« Il a fait une enquête. » Plus précis ?', '«Hij deed een onderzoek.» Preciezer?', [
        ['« Il a mené une enquête. »', '«Hij heeft een onderzoek geleid.»'],
        ['« Il a diligenté une enquête. »', '«Hij heeft een onderzoek ingesteld.»'],
        ['« Il a fait une enquête très bien. »', '✗ Nog vlakker. Kies een precies werkwoord: «mener».']]],
      ['« Il y a des problèmes. » Mieux ?', '«Er zijn problemen.» Beter?', [
        ['« Des problèmes subsistent. »', '«Er blijven problemen bestaan.»'],
        ['« Plusieurs difficultés se posent. »', '«Er doen zich verschillende moeilijkheden voor.»'],
        ['« Il existe des problèmes qui sont là. »', '✗ Dubbelop en niet eleganter.']]],
      ['Traduis : « Kom toch even langs! »', 'Vertaal: «Kom toch even langs!»', [
        ['« Passe donc me voir ! »', '«Kom toch langs!»'],
        ['« Viens donc faire un tour ! »', '«Kom toch even langs!»'],
        ['« Viens quand même passer ! »', '✗ Het Nederlandse «toch» is hier aansporend: «donc», niet «quand même».']]]
    ], end: ['Voilà le mot juste. Texte validé !', 'Dat is het juiste woord. Tekst goedgekeurd!'] }
  });
})(window.SPT);
