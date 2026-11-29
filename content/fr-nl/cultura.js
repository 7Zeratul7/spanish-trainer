/* 🎭 Cultuurmomenten — Nederlands → Frans (fr-nl), A1–B1.
   Per unit een korte Franse tekst over de cultuur van Frankrijk en de francophonie (België, Zwitserland, Québec, Afrika, Haïti).
   Zie S.addCultura in js/curriculum.js. Teksten gaan door S.frTypo (vaste spatie vóór ? ! : ;). */
(function (S) {
  'use strict';
  if (!S.isCourse || !S.isCourse('fr-nl')) return;
  const C = (id, c) => S.addCultura(id, S.frTypo(c));

  /* ───────── A1 ───────── */
  C('fr-a1-01', { t: 'La bise', place: 'France 🇫🇷', icon: '😘',
    p: [['En France, les amis se font la bise : un petit bisou sur la joue.', 'In Frankrijk geven vrienden elkaar «la bise»: een klein kusje op de wang.'],
      ['À Paris, on fait deux bises. Dans le sud, c’est souvent trois !', 'In Parijs geef je er twee. In het zuiden zijn het er vaak drie!'],
      ['Au travail, on se serre la main.', 'Op het werk geef je elkaar een hand.']],
    nl: `<p>Hoeveel kussen je geeft verschilt per streek: twee in Parijs, drie rond Montpellier, soms zelfs vier in delen van het noorden. Op de website <i>combiendebises.free.fr</i> kun je per departement kijken. Twijfel je? Laat de ander beginnen.</p>
<p>Je begint meestal met de <b>rechterwang</b> (dus je hoofd naar links). Mannen geven elkaar vaak een hand; goede vrienden en familie ook een bise.</p>`,
    q: [{ t: 'mc', q: 'Combien de bises à Paris ?', o: ['Deux', 'Une', 'Cinq'] },
      { t: 'mc', q: 'Au travail, on…', o: ['se serre la main', 'fait trois bises', 'ne dit rien'] }] });

  C('fr-a1-02', { t: 'La Saint-Nicolas', place: 'Bruxelles 🇧🇪', icon: '🎁',
    p: [['En Belgique, le 6 décembre, c’est la Saint-Nicolas.', 'In België is het op 6 december Sinterklaas.'],
      ['Les enfants mettent leurs chaussures devant la cheminée. Le matin, il y a des cadeaux et des chocolats.', 'De kinderen zetten hun schoen voor de schoorsteen. ’s Ochtends liggen er cadeautjes en chocola.'],
      ['Chez nous, toute la famille fête ensemble : les grands-parents, les oncles et les tantes.', 'Bij ons viert de hele familie samen: de grootouders, de ooms en de tantes.']],
    nl: `<p>⚠️ <b>Uitzondering:</b> in België en Noord-Frankrijk vieren kinderen Sinterklaas op <b>6 december</b> (de feestdag van de heilige), niet op de avond van 5 december zoals in Nederland. Reden: in Nederland werd de avond ervóór het moment van het feest (<i>pakjesavond</i>); in België brengt de Sint de cadeaus ’s nachts en vinden kinderen ze ’s ochtends.</p>
<p>Zijn knecht heet in Wallonië en Frankrijk <i>le Père Fouettard</i>. In de rest van Frankrijk krijgen kinderen hun cadeaus vooral met Kerst, van <i>le Père Noël</i>.</p>`,
    q: [{ t: 'mc', q: 'Quand est la Saint-Nicolas en Belgique ?', o: ['Le 6 décembre', 'Le 25 décembre', 'Le 1er janvier'] }] });

  C('fr-a1-03', { t: 'La baguette', place: 'Paris 🇫🇷', icon: '🥖',
    p: [['En France, on achète du pain tous les jours à la boulangerie.', 'In Frankrijk koop je elke dag brood bij de bakker.'],
      ['Le pain préféré des Français, c’est la baguette. Elle est longue et croustillante.', 'Het favoriete brood van de Fransen is het stokbrood. Het is lang en knapperig.'],
      ['Souvent, on mange le bout de la baguette dans la rue. C’est le meilleur morceau !', 'Vaak eet je het puntje van het stokbrood al op straat. Dat is het lekkerste stuk!']],
    nl: `<p>Fransen kopen ongeveer <b>zes miljard</b> stokbroden per jaar. Sinds 2022 staan het vakmanschap en de cultuur van de baguette op de UNESCO-lijst van immaterieel erfgoed.</p>
<p>Brood eet je bij elke maaltijd; het ligt naast je bord op tafel, niet op een bordje. Een gewone baguette is na één dag oud, daarom gaan mensen elke dag naar de <i>boulangerie</i>.</p>`,
    q: [{ t: 'mc', q: 'Où achète-t-on la baguette ?', o: ['À la boulangerie', 'À la pharmacie', 'À la banque'] },
      { t: 'mc', q: 'Comment est la baguette ?', o: ['Longue et croustillante', 'Petite et ronde', 'Noire et sucrée'] }] });

  C('fr-a1-04', { t: 'La pause de midi', place: 'Rennes 🇫🇷', icon: '🍽️',
    p: [['En France, la pause de midi est importante.', 'In Frankrijk is de middagpauze belangrijk.'],
      ['Beaucoup de gens déjeunent de midi à deux heures. Ils mangent une entrée, un plat et un dessert.', 'Veel mensen lunchen van twaalf tot twee uur. Ze eten een voorgerecht, een hoofdgerecht en een toetje.'],
      ['Dans les petites villes, les magasins ferment à midi.', 'In kleine steden gaan de winkels om twaalf uur dicht.']],
    nl: `<p>Een boterham achter je bureau is in Frankrijk ongewoon: de lunch (<i>le déjeuner</i>) is een echte warme maaltijd, vaak in de kantine of een restaurantje met een <i>menu du jour</i>. Veel werkgevers geven <i>tickets-restaurant</i> (maaltijdbonnen).</p>
<p>Let op: <i>déjeuner</i> is in Frankrijk de lunch, maar in België, Zwitserland en Québec het ontbijt. Daar heet de lunch <i>le dîner</i>.</p>`,
    q: [{ t: 'mc', q: 'Quand déjeunent beaucoup de Français ?', o: ['De midi à deux heures', 'À dix heures', 'À six heures du soir'] }] });

  C('fr-a1-05', { t: 'Le marché', place: 'Bordeaux 🇫🇷', icon: '🧺',
    p: [['Dans chaque ville française, il y a un marché une ou deux fois par semaine.', 'In elke Franse stad is er een of twee keer per week een markt.'],
      ['On achète des fruits, des légumes, du fromage et du poisson. Les produits viennent de la région.', 'Je koopt er fruit, groente, kaas en vis. De producten komen uit de streek.'],
      ['Le dimanche matin, le marché est un lieu pour se promener et parler avec les voisins.', 'Op zondagochtend is de markt een plek om te wandelen en met de buren te praten.']],
    nl: `<p>Op de markt mag je vaak proeven: een stukje kaas of een druif. De marchand zegt <i>«Et avec ceci ?»</i> (en verder nog iets?). Je zegt eerst <b>bonjour</b>, anders word je minder vriendelijk geholpen.</p>
<p>Het Marché des Capucins in Bordeaux heet «de buik van Bordeaux»; er eet je ’s ochtends al oesters met een glaasje witte wijn.</p>`,
    q: [{ t: 'mc', q: 'D’où viennent les produits du marché ?', o: ['De la région', 'De Chine', 'Du supermarché'] }] });

  C('fr-a1-06', { t: 'Magasiner à Montréal', place: 'Montréal 🇨🇦', icon: '🛍️',
    p: [['Au Québec, on ne dit pas « faire du shopping ». On dit « magasiner ».', 'In Québec zeg je niet «faire du shopping». Je zegt «magasiner».'],
      ['Le samedi, beaucoup de gens magasinent dans la ville souterraine de Montréal.', 'Op zaterdag gaan veel mensen winkelen in de ondergrondse stad van Montréal.'],
      ['Attention : le prix sur l’étiquette n’est pas le prix final. On ajoute les taxes à la caisse.', 'Let op: de prijs op het etiket is niet de eindprijs. Bij de kassa komen de belastingen erbij.']],
    nl: `<p>⚠️ <b>Uitzondering:</b> in Québec gebruiken mensen vaak een Frans woord waar Fransen juist een Engels woord nemen: <i>magasiner</i> (shoppen), <i>la fin de semaine</i> (le week-end), <i>stationner</i> (se garer, parkeren). Reden: Québec is een Franstalig eiland in Engelstalig Noord-Amerika en beschermt het Frans bewust tegen het Engels.</p>
<p>Op de prijs komen bij de kassa nog <b>twee belastingen</b>: de TPS (Canada) en de TVQ (Québec), samen bijna 15%.</p>`,
    q: [{ t: 'mc', q: 'Comment dit-on « faire du shopping » au Québec ?', o: ['Magasiner', 'Shopper', 'Acheter fort'] }] });

  C('fr-a1-07', { t: 'La lavande', place: 'Valensole 🇫🇷', icon: '💜',
    p: [['En Provence, en juillet, il fait chaud et il fait beau.', 'In de Provence is het in juli warm en mooi weer.'],
      ['Les champs de lavande sont violets. Ça sent très bon !', 'De lavendelvelden zijn paars. Het ruikt heerlijk!'],
      ['Beaucoup de touristes viennent pour faire des photos. Les habitants achètent du miel et du savon de lavande.', 'Veel toeristen komen om foto’s te maken. De inwoners kopen lavendelhoning en lavendelzeep.']],
    nl: `<p>De lavendel bloeit van <b>half juni tot half juli</b>; daarna wordt hij geoogst. Rond Valensole liggen de beroemdste velden. In Grasse, verderop, wordt lavendel al eeuwen gebruikt voor parfum.</p>
<p>Het weer in het zuiden: veel zon, en soms de <i>mistral</i>, een sterke koude wind uit het noorden die dagen kan aanhouden.</p>`,
    q: [{ t: 'mc', q: 'De quelle couleur sont les champs de lavande ?', o: ['Violets', 'Jaunes', 'Rouges'] }] });

  C('fr-a1-08', { t: 'Le rugby à Toulouse', place: 'Toulouse 🇫🇷', icon: '🏉',
    p: [['À Toulouse, le sport préféré n’est pas le football : c’est le rugby !', 'In Toulouse is de favoriete sport niet voetbal: het is rugby!'],
      ['Le week-end, les familles vont au stade pour voir le Stade Toulousain.', 'In het weekend gaan gezinnen naar het stadion om Stade Toulousain te zien.'],
      ['Après le match, on mange un cassoulet avec les amis.', 'Na de wedstrijd eet je cassoulet met vrienden.']],
    nl: `<p>⚠️ <b>Uitzondering:</b> in het grootste deel van Frankrijk is voetbal sport nummer één, maar in het <b>zuidwesten</b> (Toulouse, Bordeaux, Biarritz) is het rugby. Reden: rond 1900 kwam rugby onder meer via Engelse wijnhandelaren en studenten in Bordeaux binnen, en het werd daar de sport van de dorpen en kleine steden.</p>
<p>Stade Toulousain is de succesvolste club van Europa. <i>Cassoulet</i> is een stoofpot van witte bonen met eend en worst.</p>`,
    q: [{ t: 'mc', q: 'Quel est le sport préféré à Toulouse ?', o: ['Le rugby', 'Le football', 'Le tennis'] }] });

  C('fr-a1-09', { t: 'Les toilettes à part', place: 'France 🇫🇷', icon: '🚽',
    p: [['Dans beaucoup d’appartements français, les toilettes sont dans une petite pièce à part.', 'In veel Franse appartementen is de wc een apart klein kamertje.'],
      ['La salle de bains, c’est une autre pièce : il y a la douche ou la baignoire et le lavabo.', 'De badkamer is een andere kamer: daar staan de douche of het bad en de wastafel.'],
      ['Chez des amis, on demande : « Où sont les toilettes, s’il te plaît ? »', 'Bij vrienden vraag je: «Waar is de wc, alsjeblieft?»']],
    nl: `<p>Een badkamer met een wc erin is in Frankrijk minder gewoon dan in Nederland. In een advertentie staat dan <i>WC séparés</i> als pluspunt.</p>
<p>⚠️ <b>Uitzondering:</b> <i>les toilettes</i> is altijd <b>meervoud</b>, ook als er maar één wc is. Reden: het woord kwam van <i>la toilette</i> (het je wassen en aankleden), en in de betekenis «wc» werd het meervoud vast. Zo ook <i>les WC</i>.</p>`,
    q: [{ t: 'mc', q: 'Où sont souvent les toilettes en France ?', o: ['Dans une petite pièce à part', 'Dans la cuisine', 'Dans le jardin'] }] });

  C('fr-a1-10', { t: 'L’apéro', place: 'France 🇫🇷', icon: '🥂',
    p: [['Tu es invité chez des Français à vingt heures ? Arrive à vingt heures quinze : c’est le quart d’heure de politesse.', 'Ben je om acht uur bij Fransen uitgenodigd? Kom om kwart over acht: dat is het «beleefdheidskwartiertje».'],
      ['D’abord, on prend l’apéro : un verre avec des chips, des olives ou du saucisson.', 'Eerst neem je de borrel: een drankje met chips, olijven of worst.'],
      ['Puis on passe à table. Le dîner peut durer trois heures !', 'Daarna ga je aan tafel. Het diner kan drie uur duren!']],
    nl: `<p>Precies op tijd aanbellen bij een etentje kan in Frankrijk zelfs ongemakkelijk zijn: de gastheer is misschien nog aan het koken. Neem iets mee: een fles wijn, bloemen of een dessert (geen chrysanten: die zijn voor begrafenissen).</p>
<p>Een <i>apéro dînatoire</i> is een borrel met zoveel hapjes dat het het avondeten vervangt.</p>`,
    q: [{ t: 'mc', q: 'Invité à vingt heures, tu arrives…', o: ['à vingt heures quinze', 'à dix-neuf heures', 'à minuit'] },
      { t: 'mc', q: 'Qu’est-ce qu’on prend d’abord ?', o: ['L’apéro', 'Le dessert', 'Le café'] }] });

  /* ───────── A2 ───────── */
  C('fr-a2-01', { t: 'Le 14 juillet', place: 'Paris 🇫🇷', icon: '🎆',
    p: [['Le 14 juillet dernier, je suis allé à Paris pour la fête nationale.', 'Afgelopen 14 juli ben ik naar Parijs gegaan voor de nationale feestdag.'],
      ['Le matin, nous avons regardé le défilé militaire sur les Champs-Élysées. Le soir, nous avons vu le feu d’artifice à la tour Eiffel.', '’s Ochtends hebben we naar de militaire parade op de Champs-Élysées gekeken. ’s Avonds hebben we het vuurwerk bij de Eiffeltoren gezien.'],
      ['Après, nous sommes allés au bal des pompiers. Nous avons dansé jusqu’à deux heures du matin !', 'Daarna zijn we naar het brandweerbal gegaan. We hebben tot twee uur ’s nachts gedanst!']],
    nl: `<p>Op 14 juli 1789 bestormden de Parijzenaars de <b>Bastille</b>, een gevangenis die voor de macht van de koning stond. Het werd het begin van de Franse Revolutie. Fransen zeggen gewoon <i>le 14 Juillet</i>, zelden «fête nationale».</p>
<p>Op de avond van 13 of 14 juli openen brandweerkazernes hun deuren voor een feest: <i>le bal des pompiers</i>. Let op: <i>je suis allé, nous sommes allés</i> (met <i>être</i>), maar <i>nous avons vu</i> (met <i>avoir</i>).</p>`,
    q: [{ t: 'mc', q: 'Où est le défilé militaire ?', o: ['Sur les Champs-Élysées', 'À Marseille', 'Dans le métro'] },
      { t: 'mc', q: 'Qu’est-ce qu’ils ont fait au bal des pompiers ?', o: ['Ils ont dansé', 'Ils ont dormi', 'Ils ont travaillé'] }] });

  C('fr-a2-02', { t: 'La bouillabaisse', place: 'Marseille 🇫🇷', icon: '🐟',
    p: [['Pendant notre voyage à Marseille, nous sommes allés au Vieux-Port tôt le matin.', 'Tijdens onze reis naar Marseille zijn we vroeg in de ochtend naar de Oude Haven gegaan.'],
      ['Les pêcheurs vendaient leurs poissons directement sur le quai. Le soir, nous avons mangé une bouillabaisse.', 'De vissers verkochten hun vis direct op de kade. ’s Avonds hebben we bouillabaisse gegeten.'],
      ['On l’a servie en deux fois : d’abord la soupe avec du pain et de la rouille, puis les poissons.', 'Hij werd in twee keer opgediend: eerst de soep met brood en rouille, daarna de vissen.']],
    nl: `<p>Bouillabaisse was oorspronkelijk het eten van <b>vissers</b>: ze kookten de vis die ze niet konden verkopen. Nu is het een duur feestgerecht. Een echte bouillabaisse bevat meerdere soorten rotsvis, zoals <i>rascasse</i> (schorpioenvis).</p>
<p><i>Rouille</i> is een saus met knoflook, saffraan en olijfolie. Marseille is de oudste stad van Frankrijk: Grieken stichtten haar rond 600 voor Christus.</p>`,
    q: [{ t: 'mc', q: 'Où vendaient les pêcheurs leurs poissons ?', o: ['Sur le quai', 'Au supermarché', 'Sur Internet'] }] });

  C('fr-a2-03', { t: 'Tintin et la BD', place: 'Bruxelles 🇧🇪', icon: '📚',
    p: [['Quand j’étais petit, je lisais Tintin tous les week-ends.', 'Toen ik klein was, las ik elk weekend Kuifje.'],
      ['Tintin était un jeune reporter belge. Il voyageait partout avec son chien Milou.', 'Kuifje was een jonge Belgische verslaggever. Hij reisde overal naartoe met zijn hond Bobbie.'],
      ['À Bruxelles, il y a des dessins de BD sur les murs de la ville. Mon père m’emmenait les voir.', 'In Brussel staan stripfiguren op de muren van de stad. Mijn vader nam me mee om ze te bekijken.']],
    nl: `<p>Kuifje werd in 1929 bedacht door de Brusselaar <b>Hergé</b> (Georges Remi; zijn initialen R.G. uitgesproken in het Frans). In België en Frankrijk heet de strip <i>le neuvième art</i>, de negende kunst. In Brussel staat een groot stripmuseum.</p>
<p>⚠️ <b>Uitzondering:</b> de Nederlandse namen wijken af: Tintin = Kuifje, Milou = Bobbie, le capitaine Haddock = kapitein Haddock. Reden: de vertalers kozen namen die voor Nederlandstalige kinderen natuurlijk klonken. Let op de imparfait: <i>je lisais, il voyageait, m’emmenait</i> (gewoontes van vroeger).</p>`,
    q: [{ t: 'mc', q: 'Qui était Tintin ?', o: ['Un jeune reporter belge', 'Un roi de France', 'Un footballeur'] }] });

  C('fr-a2-04', { t: 'La croix verte', place: 'France 🇫🇷', icon: '⚕️',
    p: [['En France, on reconnaît une pharmacie à sa croix verte lumineuse.', 'In Frankrijk herken je een apotheek aan het groene lichtkruis.'],
      ['Le pharmacien donne beaucoup de conseils. Si tu as mal à la gorge, va d’abord à la pharmacie.', 'De apotheker geeft veel advies. Als je keelpijn hebt, ga dan eerst naar de apotheek.'],
      ['En automne, certains pharmaciens peuvent même vérifier si tes champignons sont bons à manger !', 'In de herfst kunnen sommige apothekers zelfs controleren of je paddenstoelen eetbaar zijn!']],
    nl: `<p>Apothekers in Frankrijk leren tijdens hun opleiding <b>paddenstoelen</b> herkennen. Wie in het bos heeft geplukt, kan ze gratis laten controleren (al doen niet alle apotheken dat nog).</p>
<p>Voor elk medicijn ga je naar de apotheek; in de supermarkt koop je geen paracetamol. ’s Nachts en op zondag is er een <i>pharmacie de garde</i> (dienstapotheek).</p>`,
    q: [{ t: 'mc', q: 'Comment reconnaît-on une pharmacie ?', o: ['À sa croix verte', 'À sa porte rouge', 'À son drapeau'] }] });

  C('fr-a2-05', { t: 'Le pays du fromage', place: 'France 🇫🇷', icon: '🧀',
    p: [['En France, il y a plus de mille sortes de fromages.', 'In Frankrijk zijn er meer dan duizend soorten kaas.'],
      ['Au restaurant, le fromage arrive après le plat et avant le dessert. Le serveur vous demande : « Fromage ou dessert ? »', 'In het restaurant komt de kaas na het hoofdgerecht en vóór het toetje. De ober vraagt u: «Kaas of dessert?»'],
      ['Le général de Gaulle a dit : « Comment voulez-vous gouverner un pays qui a deux cent quarante-six variétés de fromage ? »', 'Generaal de Gaulle zei: «Hoe wilt u een land besturen dat tweehonderdzesenveertig soorten kaas heeft?»']],
    nl: `<p>Fransen eten kaas als aparte gang, met brood, <b>niet</b> op brood als beleg bij het ontbijt. Elke streek heeft zijn eigen kazen: camembert (Normandië), comté (Jura), roquefort (zuiden).</p>
<p>In het restaurant krijg je gratis een <i>carafe d’eau</i> (kraanwater) als je erom vraagt, en de bediening zit al in de prijs (<i>service compris</i>); een kleine fooi mag.</p>`,
    q: [{ t: 'mc', q: 'Quand arrive le fromage au restaurant ?', o: ['Après le plat, avant le dessert', 'Au petit-déjeuner', 'Avec l’apéro'] }] });

  C('fr-a2-06', { t: 'La ville souterraine', place: 'Montréal 🇨🇦', icon: '❄️',
    p: [['L’hiver à Montréal est plus froid qu’à Paris : parfois, il fait moins vingt degrés !', 'De winter in Montréal is kouder dan in Parijs: soms is het min twintig graden!'],
      ['Mais les Montréalais ont une solution : une ville souterraine de plus de trente kilomètres.', 'Maar de Montréalais hebben een oplossing: een ondergrondse stad van meer dan dertig kilometer.'],
      ['Sous la terre, il y a autant de magasins que dans un grand centre commercial, et on peut aller au travail sans manteau.', 'Onder de grond zijn evenveel winkels als in een groot winkelcentrum, en je kunt zonder jas naar je werk.']],
    nl: `<p>Het netwerk heet <b>RÉSO</b> en verbindt metrostations, kantoren, hotels, universiteiten en winkels. In de zomer is Montréal juist een stad van terrassen en festivals, zoals het jazzfestival.</p>
<p>Québécois zeggen in de winter graag: <i>Il fait frette !</i> (spreektaal voor <i>froid</i>). Grammatica: <i>plus froid qu’à Paris, autant de magasins que…</i></p>`,
    q: [{ t: 'mc', q: 'Comment est l’hiver à Montréal, comparé à Paris ?', o: ['Plus froid', 'Plus chaud', 'Pareil'] }] });

  C('fr-a2-07', { t: 'Le maquis', place: 'Abidjan 🇨🇮', icon: '🍲',
    p: [['À Abidjan, après le travail, les collègues vont souvent au maquis.', 'In Abidjan gaan collega’s na het werk vaak naar de maquis.'],
      ['Un maquis, c’est un petit restaurant en plein air. On mange du poisson braisé avec de l’attiéké, une semoule de manioc.', 'Een maquis is een klein openluchtrestaurant. Je eet er gegrilde vis met attiéké, een griesmeel van cassave.'],
      ['On parle du travail, du football et de la musique. Il y a toujours de la musique !', 'Je praat over het werk, voetbal en muziek. Er is altijd muziek!']],
    nl: `<p>Ivoorkust is een van de grootste Franstalige landen van Afrika. Op straat hoor je ook <b>nouchi</b>, de stadsjongerentaal van Abidjan, met woorden uit het Frans, het Engels en lokale talen. <i>On est ensemble</i> (we zijn samen) betekent er ongeveer «tot ziens, we houden contact».</p>
<p>Aan het werk zeg je in Ivoorkust heel vaak <i>bonne arrivée</i> (welkom) en vraag je uitgebreid naar de familie voordat je over zaken praat.</p>`,
    q: [{ t: 'mc', q: 'Qu’est-ce qu’un maquis ?', o: ['Un petit restaurant en plein air', 'Un bureau', 'Un marché de vêtements'] }] });

  C('fr-a2-08', { t: 'L’ataya : trois verres de thé', place: 'Dakar 🇸🇳', icon: '🍵',
    p: [['Ce soir, chez mon ami Moussa, nous boirons l’ataya, le thé sénégalais.', 'Vanavond drinken we bij mijn vriend Moussa ataya, de Senegalese thee.'],
      ['Nous boirons trois verres. Le premier sera amer, comme la vie. Le deuxième sera doux, comme l’amour. Le troisième sera sucré, comme l’amitié.', 'We drinken drie glazen. Het eerste is bitter, zoals het leven. Het tweede is zacht, zoals de liefde. Het derde is zoet, zoals de vriendschap.'],
      ['La préparation durera au moins une heure. On n’aura pas besoin de se dépêcher.', 'De bereiding duurt minstens een uur. We hoeven ons niet te haasten.']],
    nl: `<p>Het theezetten hoort bij <b>teranga</b>, de Senegalese gastvrijheid. De thee wordt heel hoog uitgeschonken, van glaasje naar glaasje, tot er een dikke schuimlaag op staat. Vaak zet de jongste van het gezelschap de thee.</p>
<p>Senegalezen spreken naast Frans (de officiële taal) bijna allemaal <i>Wolof</i>. Grammatica: <i>nous boirons, sera, durera, on n’aura pas</i> (futur simple).</p>`,
    q: [{ t: 'mc', q: 'Comment sera le troisième verre ?', o: ['Sucré, comme l’amitié', 'Amer, comme la vie', 'Froid, comme l’hiver'] }] });

  C('fr-a2-09', { t: 'La Citadelle', place: 'Cap-Haïtien 🇭🇹', icon: '🏰',
    p: [['En 1804, Haïti est devenue la première république noire indépendante du monde.', 'In 1804 werd Haïti de eerste onafhankelijke zwarte republiek ter wereld.'],
      ['Le roi Henri Christophe avait peur d’une nouvelle attaque française. Alors, il a fait construire une immense forteresse sur une montagne : la Citadelle Laferrière.', 'Koning Henri Christophe was bang voor een nieuwe Franse aanval. Daarom liet hij een enorme vesting op een berg bouwen: de Citadelle Laferrière.'],
      ['Les Français ne sont jamais revenus, mais la Citadelle est toujours là. Aujourd’hui, c’est le symbole de la liberté haïtienne.', 'De Fransen zijn nooit teruggekomen, maar de Citadelle staat er nog steeds. Nu is het het symbool van de Haïtiaanse vrijheid.']],
    nl: `<p>Haïti was een Franse slavenkolonie; na een opstand onder leiding van onder anderen Toussaint Louverture en Jean-Jacques Dessalines werd het land onafhankelijk. De Citadelle staat sinds 1982 op de UNESCO-werelderfgoedlijst.</p>
<p>In Haïti spreken bijna alle mensen <b>Kreyòl</b> (Haïtiaans Creools); Frans is de tweede officiële taal. Bij verhalen vertellen roept de verteller <i>Krik?</i> en het publiek antwoordt <i>Krak!</i></p>`,
    q: [{ t: 'mc', q: 'Pourquoi le roi a-t-il construit la Citadelle ?', o: ['Il avait peur d’une attaque française', 'Pour les touristes', 'Pour y habiter avec sa famille'] }] });

  C('fr-a2-10', { t: 'Le hammam', place: 'Fès 🇲🇦', icon: '🛁',
    p: [['Dans la médina de Fès, chaque quartier a son hammam, son four à pain, sa fontaine et sa mosquée.', 'In de medina van Fès heeft elke wijk zijn eigen hammam, broodoven, fontein en moskee.'],
      ['Le hammam est un bain public très chaud. Les femmes et les hommes y vont à des heures différentes.', 'De hammam is een heel warm openbaar badhuis. Vrouwen en mannen gaan er op verschillende uren heen.'],
      ['On y va une fois par semaine pour se laver avec du savon noir, mais aussi pour voir ses amis et parler.', 'Je gaat er eens per week heen om je te wassen met zwarte zeep, maar ook om vrienden te zien en te praten.']],
    nl: `<p>In de hammam word je stevig geschrobd met een ruw handschoentje (<i>kessa</i>). Voor veel Marokkanen is het een sociale plek, net als de buurtcafés voor de mannen.</p>
<p>⚠️ <b>Uitzondering:</b> in Marokko hoor je overal Frans (op straat, in de zaken, op universiteiten), maar het is <b>geen officiële taal</b>. Reden: de officiële talen zijn Arabisch en Amazigh (Berbers); het Frans bleef na het Franse protectoraat (1912–1956) belangrijk in onderwijs en economie.</p>`,
    q: [{ t: 'mc', q: 'Qu’est-ce qu’un hammam ?', o: ['Un bain public très chaud', 'Un marché', 'Une école'] }] });

  /* ───────── B1 ───────── */
  C('fr-b1-01', { t: 'Les vraies frites', place: 'Bruxelles 🇧🇪', icon: '🍟',
    p: [['Si tu viens à Bruxelles, il faut que tu goûtes les frites d’une friterie.', 'Als je naar Brussel komt, moet je de friet van een frituur proeven.'],
      ['Pour qu’elles soient parfaites, il faut qu’on les cuise deux fois, de préférence dans de la graisse de bœuf.', 'Om ze perfect te maken, moeten ze twee keer gebakken worden, het liefst in rundvet.'],
      ['Et surtout, ne les appelle pas « french fries » : les Belges disent qu’elles sont belges !', 'En noem ze vooral geen «french fries»: Belgen zeggen dat ze Belgisch zijn!']],
    nl: `<p>In België vind je een <b>friterie</b> (fritkot) op bijna elk plein. Je kiest uit tientallen sauzen: andalouse, samouraï, américaine… Volgens een Belgisch verhaal heetten ze «french fries» omdat Amerikaanse soldaten in de Eerste Wereldoorlog ze in Franstalig België leerden kennen.</p>
<p>Grammatica: na <i>il faut que</i> en <i>pour que</i> komt de subjonctif: <i>tu goûtes, on les cuise, elles soient</i>.</p>`,
    q: [{ t: 'mc', q: 'Combien de fois faut-il cuire les frites ?', o: ['Deux fois', 'Une fois', 'Quatre fois'] }] });

  C('fr-b1-02', { t: 'Les votations', place: 'Lausanne 🇨🇭', icon: '🗳️',
    p: [['En Suisse, les citoyens votent environ quatre fois par an, sur des questions très concrètes.', 'In Zwitserland stemmen burgers ongeveer vier keer per jaar, over heel concrete vragen.'],
      ['Si j’étais Suisse, je pourrais voter sur le prix des trains, les vacances ou la protection des loups.', 'Als ik Zwitser was, zou ik kunnen stemmen over de prijs van treinen, vakantiedagen of de bescherming van wolven.'],
      ['Il suffit de 100 000 signatures pour proposer une nouvelle loi. Est-ce que tu aimerais ce système chez toi ?', 'Er zijn maar 100.000 handtekeningen nodig om een nieuwe wet voor te stellen. Zou jij dat systeem bij jou thuis willen?']],
    nl: `<p>Dit heet <b>directe democratie</b>. Zwitsers stemmen vaak per post. Ze hebben ook al eens nee gezegd tegen meer vakantiedagen (2012) en ja tegen een verbod op nieuwe minaretten (2009).</p>
<p>⚠️ <b>Uitzondering:</b> vrouwen kregen in Zwitserland pas in <b>1971</b> stemrecht op landelijk niveau, en in het kanton Appenzell Innerrhoden pas in 1990. Reden: voor elke verandering was een stemming nodig, en daar mochten alleen mannen aan meedoen.</p>`,
    q: [{ t: 'mc', q: 'Combien de fois par an votent les Suisses ?', o: ['Environ quatre fois', 'Une fois tous les dix ans', 'Jamais'] }] });

  C('fr-b1-03', { t: 'La Joconde', place: 'Paris 🇫🇷', icon: '🖼️',
    p: [['Au Louvre, notre guide nous a dit que la Joconde était beaucoup plus petite que nous le pensions.', 'In het Louvre vertelde onze gids dat de Mona Lisa veel kleiner was dan we dachten.'],
      ['Elle nous a expliqué que Léonard de Vinci l’avait apportée en France et que le roi François Ier l’avait achetée.', 'Ze legde ons uit dat Leonardo da Vinci haar naar Frankrijk had meegenomen en dat koning Frans I haar had gekocht.'],
      ['Elle a ajouté qu’en 1911 quelqu’un l’avait volée, et que c’est ce vol qui l’avait rendue si célèbre.', 'Ze voegde eraan toe dat iemand haar in 1911 had gestolen, en dat juist die diefstal haar zo beroemd had gemaakt.']],
    nl: `<p>Het schilderij is maar 77 bij 53 centimeter. In 1911 nam een Italiaanse klusjesman het mee onder zijn jas; het kwam pas na twee jaar terug. Al die tijd stond het in alle kranten.</p>
<p>Het Louvre is het meest bezochte museum ter wereld. Grammatica (discours indirect): <i>elle nous a dit que… était</i>, <i>avait apportée</i>, <i>l’avait volée</i>.</p>`,
    q: [{ t: 'mc', q: 'Qu’est-ce qui a rendu la Joconde si célèbre, selon la guide ?', o: ['Le vol de 1911', 'Sa grande taille', 'Son prix'] }] });

  C('fr-b1-04', { t: 'La cabane à sucre', place: 'Québec 🇨🇦', icon: '🍁',
    p: [['Au printemps, quand la neige fond, les Québécois vont à la cabane à sucre pour fêter le sirop d’érable.', 'In het voorjaar, als de sneeuw smelt, gaan Québécois naar de «suikerhut» om de ahornsiroop te vieren.'],
      ['On te sert des crêpes, des fèves au lard et du jambon, et on t’en met du sirop sur tout !', 'Ze geven je pannenkoeken, bonen met spek en ham, en ze gieten overal siroop overheen!'],
      ['À la fin, on verse du sirop chaud sur la neige et on te le donne sur un bâton : c’est la tire.', 'Aan het eind wordt hete siroop op sneeuw gegoten en die krijg je op een stokje: dat is de «tire».']],
    nl: `<p>Québec maakt ongeveer <b>70%</b> van alle ahornsiroop ter wereld. Het sap wordt uit de esdoorns getapt en urenlang ingekookt: voor één liter siroop heb je zo’n 40 liter sap nodig.</p>
<p>Het esdoornblad staat op de vlag van Canada. Grammatica: <i>on te sert, on t’en met, on te le donne</i> (twee voornaamwoorden achter elkaar).</p>`,
    q: [{ t: 'mc', q: 'Qu’est-ce que la tire ?', o: ['Du sirop chaud sur la neige', 'Une crêpe', 'Un jeu de cartes'] }] });

  C('fr-b1-05', { t: 'La rumba congolaise', place: 'Kinshasa 🇨🇩', icon: '🎸',
    p: [['En 2021, la rumba congolaise a été inscrite au patrimoine culturel immatériel de l’UNESCO.', 'In 2021 werd de Congolese rumba op de UNESCO-lijst van immaterieel cultureel erfgoed gezet.'],
      ['Elle a été présentée ensemble par les deux Congo : Kinshasa et Brazzaville, deux capitales séparées seulement par le fleuve.', 'Hij werd samen voorgedragen door de twee Congo’s: Kinshasa en Brazzaville, twee hoofdsteden die alleen door de rivier worden gescheiden.'],
      ['On dit que la rumba est jouée dans tous les bars, à tous les mariages et à tous les enterrements.', 'Men zegt dat de rumba in elke bar, op elke bruiloft en op elke begrafenis wordt gespeeld.']],
    nl: `<p>De Congolese rumba heeft wortels in de <i>nkumba</i>-dans en in Cubaanse muziek die via grammofoonplaten terugkwam naar Afrika. Bekende namen: Franco, Papa Wemba, Koffi Olomide. De gitaren klinken snel en melodieus.</p>
<p>Kinshasa en Brazzaville zijn de twee hoofdsteden die <b>het dichtst bij elkaar</b> liggen ter wereld (na Rome en Vaticaanstad). Grammatica: <i>a été inscrite, a été présentée, est jouée</i> (passief).</p>`,
    q: [{ t: 'mc', q: 'Qui a présenté la rumba à l’UNESCO ?', o: ['Les deux Congo ensemble', 'La France', 'Cuba'] }] });

  C('fr-b1-06', { t: 'Le Tour de France', place: 'France 🇫🇷', icon: '🚴',
    p: [['Chaque juillet, depuis 1903, les coureurs du Tour de France parcourent environ 3 500 kilomètres en trois semaines.', 'Elke juli, sinds 1903, rijden de renners van de Tour de France ongeveer 3500 kilometer in drie weken.'],
      ['Grâce à la télévision, des millions de gens découvrent les paysages et les villages de France.', 'Dankzij de televisie ontdekken miljoenen mensen de landschappen en dorpen van Frankrijk.'],
      ['Comme la course passe par la montagne, les étapes des Alpes et des Pyrénées sont les plus dures. C’est pourquoi le public y est si nombreux.', 'Omdat de koers door de bergen gaat, zijn de etappes in de Alpen en de Pyreneeën het zwaarst. Daarom staat daar zoveel publiek.']],
    nl: `<p>De leider draagt de <b>gele trui</b> (<i>maillot jaune</i>), geel omdat de krant die de Tour bedacht, <i>L’Auto</i>, op geel papier werd gedrukt. Langs de weg kamperen fans dagenlang op de Alpe d’Huez; in de bocht van de Nederlanders staat het altijd vol oranje.</p>
<p>⚠️ <b>Uitzondering:</b> de Tour eindigt bijna altijd op de Champs-Élysées in Parijs, maar in 2024 eindigde hij in <b>Nice</b>. Reden: Parijs had de Olympische Spelen en kon de weg niet vrijmaken. Oorzaak en gevolg: <i>grâce à, comme, c’est pourquoi</i>.</p>`,
    q: [{ t: 'mc', q: 'Pourquoi les étapes de montagne sont-elles les plus dures ?', o: ['Parce que la course passe par les Alpes et les Pyrénées', 'Parce qu’il pleut toujours', 'Parce qu’elles sont la nuit'] }] });

  C('fr-b1-07', { t: 'La loi 101', place: 'Montréal 🇨🇦', icon: '⚜️',
    p: [['Au Québec, depuis 1977, la loi 101 fait du français la seule langue officielle de la province.', 'In Québec maakt de wet 101 sinds 1977 het Frans tot de enige officiële taal van de provincie.'],
      ['À mon avis, c’est grâce à cette loi que le français est resté vivant en Amérique du Nord, entouré de plus de 300 millions d’anglophones.', 'Volgens mij is het dankzij die wet dat het Frans springlevend is gebleven in Noord-Amerika, omringd door meer dan 300 miljoen Engelstaligen.'],
      ['Pourtant, certains trouvent qu’elle va trop loin, par exemple quand elle oblige les commerces à mettre le français en plus grand sur les affiches.', 'Toch vinden sommigen dat hij te ver gaat, bijvoorbeeld als winkels verplicht worden het Frans groter op hun borden te zetten.']],
    nl: `<p>Door de wet moeten de meeste kinderen van immigranten naar een <b>Franstalige</b> school, en zijn werk, winkels en reclame in het Frans. Op verkeersborden staat in Québec <i>ARRÊT</i> in plaats van «STOP» (al is <i>stop</i> ook Frans).</p>
<p>Het motto van Québec op elke nummerplaat is <i>Je me souviens</i> («ik herinner me»). Meningswoorden: <i>à mon avis, pourtant, certains trouvent que</i>.</p>`,
    q: [{ t: 'mc', q: 'Que pense l’auteur de la loi 101 ?', o: ['Qu’elle a gardé le français vivant', 'Qu’elle est inutile', 'Qu’il faut parler anglais'] }] });

  C('fr-b1-08', { t: 'Le thé à la menthe', place: 'Casablanca 🇲🇦', icon: '🫖',
    p: [['Chez mes amis marocains, j’ai refusé le deuxième verre de thé. J’aurais dû l’accepter !', 'Bij mijn Marokkaanse vrienden heb ik het tweede glas thee geweigerd. Ik had het moeten aannemen!'],
      ['Au Maroc, on sert le thé vert à la menthe trois fois. Refuser trop vite, ça peut paraître impoli.', 'In Marokko wordt de groene muntthee drie keer geschonken. Te snel weigeren kan onbeleefd overkomen.'],
      ['Si j’avais su, j’aurais pris les trois verres et j’aurais remercié mon hôte pour sa générosité.', 'Als ik het had geweten, had ik de drie glazen genomen en mijn gastheer bedankt voor zijn gulheid.']],
    nl: `<p>De thee wordt van hoog uit de zilveren pot geschonken, zodat er schuim op komt; dat laat zien dat de thee goed is. De thee is heel zoet. Je drinkt hem uit een glaasje, niet uit een kopje.</p>
<p>Gastvrijheid is in Marokko heel belangrijk: ook in winkeltjes in de souk krijg je soms thee aangeboden. Grammatica: <i>j’aurais dû, si j’avais su, j’aurais pris</i> (spijt over het verleden).</p>`,
    q: [{ t: 'mc', q: 'Qu’est-ce que l’auteur aurait dû faire ?', o: ['Accepter le deuxième verre', 'Refuser le thé', 'Apporter du café'] }] });

  C('fr-b1-09', { t: 'L’île de Gorée', place: 'Gorée 🇸🇳', icon: '🚪',
    p: [['L’île de Gorée, en face de Dakar, est un endroit dont tout le monde au Sénégal connaît l’histoire.', 'Het eiland Gorée, tegenover Dakar, is een plek waarvan iedereen in Senegal de geschiedenis kent.'],
      ['La Maison des Esclaves, dont la « porte du voyage sans retour » donne sur l’océan, rappelle la traite des esclaves.', 'Het Slavenhuis, waarvan de «deur van de reis zonder terugkeer» uitkijkt op de oceaan, herinnert aan de slavenhandel.'],
      ['Ce dont on se souvient en partant, c’est le silence de l’île, où il n’y a pas de voitures.', 'Wat je je bij het vertrek herinnert, is de stilte van het eiland, waar geen auto’s rijden.']],
    nl: `<p>Gorée staat sinds 1978 op de UNESCO-werelderfgoedlijst. Het eiland was eeuwenlang een handelspost van Portugezen, Nederlanders, Engelsen en Fransen. Historici discussiëren over hoeveel mensen er precies werden verscheept; het huis is vooral een plek van herinnering.</p>
<p>Ook de Nederlanders waren er: <i>Goede Reede</i> is een van de verklaringen voor de naam. Grammatica: <i>dont</i> (waarvan), <i>ce dont on se souvient</i>, <i>où</i>.</p>`,
    q: [{ t: 'mc', q: 'Qu’est-ce qu’on remarque sur l’île ?', o: ['Le silence, il n’y a pas de voitures', 'Les grands hôtels', 'Les embouteillages'] }] });

  C('fr-b1-10', { t: 'La Fête de la musique', place: 'Paris 🇫🇷', icon: '🎶',
    p: [['Le 21 juin, franchement, c’est trop bien : y a de la musique partout, dans la rue, dans les bars, même devant la boulangerie !', 'Op 21 juni is het echt supergaaf: er is overal muziek, op straat, in de kroegen, zelfs voor de bakker!'],
      ['N’importe qui peut jouer : un groupe de rock, ta voisine avec sa guitare, des gamins avec des casseroles. C’est gratuit et on sort tous.', 'Iedereen mag spelen: een rockband, je buurvrouw met haar gitaar, kinderen met pannen. Het is gratis en iedereen gaat de straat op.'],
      ['Moi, je reste jamais à la maison ce soir-là. Tu viens avec nous ?', 'Ik blijf die avond nooit thuis. Ga je mee?']],
    nl: `<p>De Fête de la musique begon in <b>1982</b> in Frankrijk, op de langste dag van het jaar, en wordt nu in meer dan honderd landen gevierd. Het woordspel: <i>Faites de la musique</i> (maak muziek) klinkt hetzelfde als <i>Fête de la musique</i>.</p>
<p>Spreektaal in deze tekst: <i>y a</i> (= il y a), <i>trop bien</i> (supergoed), <i>gamins</i> (kinderen), <i>je reste jamais</i> (zonder <i>ne</i>). In geschreven Frans schrijf je <i>je ne reste jamais</i>.</p>`,
    q: [{ t: 'mc', q: 'Qui peut jouer à la Fête de la musique ?', o: ['N’importe qui', 'Seulement les musiciens célèbres', 'Seulement les enfants'] }] });
})(window.SPT);
