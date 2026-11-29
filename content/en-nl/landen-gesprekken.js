/* «Op reis» (Engels, uitleg in het Nederlands): een vast oefengesprek per land zonder AI (id 'pais-en-<land>').
   Hoort bij content/en-nl/landen-praten.js. Optie [tekst, vertaling] = goed; [tekst, '✗ uitleg'] = fout of onhandig.
   De ander praat zoals in het land (lokale woorden staan in de vertaling uitgelegd); jij praat gewoon standaard-Engels.
   Uitzonderingen altijd als «Uitzondering» benoemen, met de reden. */
(function (S) {
  'use strict';
  if (!S.isCourse || !S.isCourse('en-nl')) return;
  const G = S.GESPREKKEN = S.GESPREKKEN || {};
  const P = id => 'pais-en-' + id;
  Object.assign(G, {
    [P('us')]: { who: 'Darlene', turns: [
      ['Mornin’, hon! What can I get y’all today?', 'Goedemorgen, schat! Wat mag het zijn vandaag? («hon» = schat, vriendelijk; «y’all» = jullie, typisch voor het zuiden.)', [
        ['Good morning! Could I get pancakes and coffee, please?', 'Goedemorgen! Mag ik pannenkoeken en koffie?'],
        ['Hi! What are grits?', 'Hoi! Wat zijn grits?'],
        ['Good morning! I become pancakes, please.', '✗ «Become» betekent «worden», niet «krijgen». Zeg «Could I get…» of «I’ll have…».']]],
      ['Grits are like a warm corn porridge, real buttery. Want some on the side?', 'Grits zijn een soort warme maïspap, lekker boterig. Wil je wat als bijgerecht?', [
        ['Sure, I’ll try them!', 'Zeker, ik probeer ze!'],
        ['No, thanks. Just the pancakes.', 'Nee, dank je. Alleen de pannenkoeken.'],
        ['Sure, I will try it them.', '✗ «It» en «them» zijn dubbel. Grits is meervoud: «I’ll try them».']]],
      ['Here you go. Anything else, sugar?', 'Alsjeblieft. Verder nog iets, schat? («sugar» = schat, in het zuiden.)', [
        ['Just the check, please.', 'Alleen de rekening, graag. (Amerikaans: «the check»; Brits: «the bill».)'],
        ['No, that’s all. It was delicious!', 'Nee, dat was het. Het was heerlijk!'],
        ['Only the count, please.', '✗ De rekening is «the check» (Amerikaans) of «the bill». «Count» betekent «tellen».']]]
    ], end: ['Thanks, hon! Y’all come back now, ya hear?', 'Bedankt, schat! Kom nog eens terug, hoor!'] },

    [P('ca')]: { who: 'Dave', turns: [
      ['Hey there! Cold enough for ya, eh? Need some skates?', 'Hoi! Koud genoeg, hè? Schaatsen nodig? («eh?» = hè?, typisch Canadees.)', [
        ['Yes, please. Size forty-three, in European sizes.', 'Ja, graag. Maat drieënveertig, in Europese maten.'],
        ['Hi! Yes, I’d like to rent some skates.', 'Hoi! Ja, ik wil graag schaatsen huren.'],
        ['Yes, I want to lend skates.', '✗ «Lend» is uitlenen (aan iemand). Huren is «rent»: «I’d like to rent skates».']]],
      ['Sure thing. That’s twenty bucks for two hours. A toonie and a loonie won’t cut it, eh?', 'Komt goed. Dat is twintig dollar voor twee uur. Met een toonie en een loonie red je het niet, hè? («bucks» = dollars; toonie/loonie = munt van 2 en 1 dollar.)', [
        ['Ha! Can I pay by card?', 'Ha! Kan ik met de kaart betalen?'],
        ['Here’s a twenty. Thanks!', 'Hier is twintig. Bedankt!'],
        ['Can I pay with the card?', '✗ Bijna: je zegt «pay by card» of «pay with a card».']]],
      ['No problem. Want a hot chocolate after? There’s a stand by the bridge.', 'Geen probleem. Daarna warme chocolademelk? Er staat een kraampje bij de brug.', [
        ['That sounds great. Thanks, Dave!', 'Klinkt geweldig. Bedankt, Dave!'],
        ['Is there also coffee?', 'Hebben ze ook koffie?'],
        ['That sounds great. I make that!', '✗ «Dat doe ik» is «I’ll do that», niet «I make that».']]]
    ], end: ['Have fun out there, and keep your toque on, eh!', 'Veel plezier, en hou je muts op, hè! («toque» = wollen muts.)'] },

    [P('jm')]: { who: 'Miss Paulette', turns: [
      ['Wah gwaan, mi dear? Yuh hungry?', 'Hoe is het, schat? Heb je honger? (Patwa: «wah gwaan?» = what’s going on?; «yuh» = you.)', [
        ['Hi! Yes, I’m hungry. What do you have?', 'Hoi! Ja, ik heb honger. Wat heb je?'],
        ['Everything’s good! I’d like some jerk chicken.', 'Alles goed! Ik wil graag jerk chicken.'],
        ['Hi! Yes, I have hunger.', '✗ Honger hebben is in het Engels «to be hungry»: «I’m hungry».']]],
      ['Jerk chicken wid rice an’ peas. It spicy, yuh know!', 'Jerk chicken met rijst en bonen. Het is pittig, hoor! (Patwa: «wid» = with; «it spicy» = it’s spicy.)', [
        ['How spicy is it?', 'Hoe pittig is het?'],
        ['No problem, I like spicy food.', 'Geen probleem, ik hou van pittig eten.'],
        ['How much spicy is it?', '✗ Bij een bijvoeglijk naamwoord vraag je «how»: «How spicy is it?».']]],
      ['Not too bad. Yuh want a cold drink wid it? Ting or coconut water?', 'Valt mee. Wil je er iets kouds bij? Ting of kokoswater? (Ting = Jamaicaanse grapefruitfrisdrank.)', [
        ['Coconut water, please.', 'Kokoswater, graag.'],
        ['A Ting, please. What does «irie» mean?', 'Een Ting, graag. Wat betekent «irie»?'],
        ['A coconut water, please, thank you please.', '✗ «Please» en «thank you» samen klinkt raar. Kort is beter: «Coconut water, please».']]]
    ], end: ['Everyting irie! Enjoy, mi dear.', 'Alles goed! Eet smakelijk, schat. («irie» = relaxed, alles goed.)'] },

    [P('gb')]: { who: 'Sandra', turns: [
      ['Alright, love? What can I get you?', 'Hoi, schat? Wat mag het zijn? («Alright?» is in Engeland een groet, geen echte vraag; «love» = schat, vriendelijk.)', [
        ['Alright! Fish and chips, please.', 'Hoi! Fish and chips, graag.'],
        ['Hiya! Cod and chips, please.', 'Hoi! Kabeljauw met friet, graag.'],
        ['I’m not alright, I’m hungry!', '✗ «Alright?» is gewoon een groet. Antwoord «Alright!» of «Fine, thanks» en bestel dan.']]],
      ['Salt and vinegar on your chips? Mushy peas?', 'Zout en azijn op je friet? Erwtenpuree?', [
        ['Yes, salt and vinegar, please. No peas, thanks.', 'Ja, zout en azijn graag. Geen erwten, dank je.'],
        ['What are mushy peas?', 'Wat zijn mushy peas?'],
        ['Yes, salt and vinegar on it please, and with the peas.', '✗ Omslachtig. Zeg kort: «Yes please, and mushy peas».']]],
      ['That’s seven pound fifty, love.', 'Dat is zeven pond vijftig, schat. (Uitzondering: in de spreektaal zeggen veel Britten «seven pound» zonder -s; netjes is «seven pounds».)', [
        ['Here you go. Cheers!', 'Alsjeblieft. Bedankt! («cheers» = bedankt.)'],
        ['Can I pay by card?', 'Kan ik met de kaart betalen?'],
        ['Here you go. Cheers, mate, love!', '✗ Kies één aanspreekvorm. «Cheers!» is genoeg.']]]
    ], end: ['Ta, love! Enjoy your tea.', 'Dank je, schat! Smakelijk eten. («ta» = dank je; «tea» = hier: avondeten, in Noord-Engeland.)'] },

    [P('ie')]: { who: 'Maureen', turns: [
      ['You’re very welcome! Come in, come in. How was the journey?', 'Van harte welkom! Kom binnen, kom binnen. Hoe was de reis?', [
        ['Long, but good, thanks. I have a reservation.', 'Lang, maar goed, dank u. Ik heb een reservering.'],
        ['Grand, thanks! What a lovely house.', 'Prima, dank u! Wat een mooi huis. («grand» = prima, Iers.)'],
        ['Long, but good. I have a reserve.', '✗ Een reservering is «a reservation» (of «a booking»). «Reserve» is een voorraad of reservespeler.']]],
      ['Breakfast is from eight. Will you have the full Irish? Eggs, rashers, sausages, the lot.', 'Ontbijt is vanaf acht uur. Wil je het complete Ierse ontbijt? Eieren, spek, worstjes, alles erop en eraan. («rashers» = plakjes spek.)', [
        ['Yes, please! That sounds great.', 'Ja, graag! Dat klinkt geweldig.'],
        ['Just eggs and toast for me, please.', 'Alleen eieren en toast voor mij, graag.'],
        ['Yes, I will have the full Irish man.', '✗ «The full Irish» is het ontbijt; «man» erachter maakt er een Ierse man van.']]],
      ['Lovely. And if you want a bit of craic tonight, there’s music in the pub down the road.', 'Mooi. En als je vanavond wat gezelligheid wilt, er is muziek in de pub verderop. («craic» = lol, gezelligheid; spreek uit: krak.)', [
        ['Brilliant! What time does it start?', 'Geweldig! Hoe laat begint het?'],
        ['I’d love that. Thanks, Maureen!', 'Dat lijkt me heerlijk. Bedankt, Maureen!'],
        ['Brilliant! When does it beginning?', '✗ Na «does» komt het hele werkwoord: «When does it start?».']]]
    ], end: ['Around nine. Sure look, you’ll have a grand time!', 'Rond negen uur. Ach, je gaat het prima hebben! («sure look» = typisch Iers stopwoordje.)'] },

    [P('ng')]: { who: 'Mama Nkechi', turns: [
      ['My customer! How far? Come and see fine ankara!', 'Mijn klant! Hoe is het? Kom mooie ankarastof bekijken! («How far?» = hoe is het?, Nigeriaans.)', [
        ['I’m fine, thanks! How much is this one?', 'Goed, dank je! Hoeveel kost deze?'],
        ['Good afternoon! I like the blue one.', 'Goedemiddag! Ik vind de blauwe mooi.'],
        ['I’m far, thanks!', '✗ «How far?» is een groet, geen vraag naar afstand. Antwoord «I dey» (Pidgin) of «I’m fine».']]],
      ['This one is fifteen thousand naira for six yards. Na quality, o!', 'Deze is vijftienduizend naira voor zes yard. Dat is kwaliteit, hoor! (Pidgin: «na» = het is; «o» geeft nadruk.)', [
        ['That’s a bit expensive. Can you do ten thousand?', 'Dat is een beetje duur. Kan het voor tienduizend?'],
        ['Please, reduce the price small.', 'Alsjeblieft, doe er wat vanaf. («small» = een beetje, in Nigeriaans Engels.)'],
        ['That is too much expensive.', '✗ «Too» en «much» gaan hier niet samen: «That’s too expensive».']]],
      ['Ah, abeg! Twelve thousand, last price. No wahala.', 'Ah, alsjeblieft zeg! Twaalfduizend, laatste prijs. Geen probleem. («abeg» = alsjeblieft; «no wahala» = geen probleem.)', [
        ['Okay, deal! Here you are.', 'Oké, afgesproken! Alsjeblieft.'],
        ['Twelve thousand is fine. Thank you, Mama!', 'Twaalfduizend is prima. Dank je, Mama!'],
        ['Okay, deal! Here are you.', '✗ De vaste uitdrukking is «Here you are» (of «Here you go»).']]]
    ], end: ['Thank you, my customer! Come back again o!', 'Dank je, mijn klant! Kom zeker terug, hoor!'] },

    [P('ke')]: { who: 'Wanjiru', turns: [
      ['Karibu! How can I help you today?', 'Welkom! Hoe kan ik je vandaag helpen? («karibu» = welkom, Swahili.)', [
        ['Asante! I’d like to book a day trip.', 'Dank je! Ik wil graag een dagtocht boeken. («asante» = dank je.)'],
        ['Hi! Do you have safaris to Nairobi National Park?', 'Hoi! Hebben jullie safari’s naar Nairobi National Park?'],
        ['I want to make a booking of a safari for a day trip.', '✗ Dubbel en omslachtig. Zeg: «I’d like to book a day trip».']]],
      ['Sawa! We leave at six in the morning, when the animals are active. It’s eighty dollars.', 'Oké! We vertrekken om zes uur ’s ochtends, als de dieren actief zijn. Het is tachtig dollar. («sawa» = oké.)', [
        ['Six? That’s early! What animals can we see?', 'Zes uur? Dat is vroeg! Welke dieren kunnen we zien?'],
        ['Great. Is lunch included?', 'Mooi. Is de lunch inbegrepen?'],
        ['Which animals can we look?', '✗ «Look» heeft «at» nodig, en «see» past beter: «What animals can we see?».']]],
      ['Lions, giraffes, rhinos, and you can see the city skyline behind them. Poa, eh?', 'Leeuwen, giraffen, neushoorns, en je ziet de skyline van de stad erachter. Cool, hè? («poa» = cool.)', [
        ['Amazing! I’ll book it.', 'Geweldig! Ik boek het.'],
        ['That’s so cool. Can I pay by card?', 'Dat is zo gaaf. Kan ik met de kaart betalen?'],
        ['Amazing! I book it tomorrow morning yesterday.', '✗ «Tomorrow» en «yesterday» botsen. Zeg «I’ll book it for tomorrow».']]]
    ], end: ['Asante sana! See you at six. Hakuna matata!', 'Heel erg bedankt! Tot zes uur. Geen zorgen! («hakuna matata» = geen probleem.)'] },

    [P('za')]: { who: 'Pieter', turns: [
      ['Howzit! Going up the mountain?', 'Hoi, hoe is het? Ga je de berg op? («howzit?» = hoe is het?, Zuid-Afrikaans.)', [
        ['Hi! Yes, one return ticket, please.', 'Hoi! Ja, één retourtje, graag.'],
        ['Yes! Is it windy at the top?', 'Ja! Waait het boven?'],
        ['Yes, one ticket for back and forth.', '✗ Een retourtje is «a return ticket» (Brits) of «a round-trip ticket» (Amerikaans).']]],
      ['It’s lekker today, no wind. But it can change just now, hey.', 'Het is heerlijk vandaag, geen wind. Maar het kan straks veranderen, hoor. (Uitzondering: «just now» betekent in Zuid-Afrika «straks», niet «net»; «lekker» komt uit het Afrikaans.)', [
        ['Good to know. How long is the walk at the top?', 'Goed om te weten. Hoe lang is de wandeling boven?'],
        ['Should I bring a jacket?', 'Moet ik een jas meenemen?'],
        ['Good to know. How long takes the walk?', '✗ In een vraag heb je «does» nodig: «How long does the walk take?».']]],
      ['About an hour. Bring a jacket, it gets cold. Enjoy the view, my bru!', 'Ongeveer een uur. Neem een jas mee, het wordt koud. Geniet van het uitzicht, maat! («bru» = maat.)', [
        ['Thanks, Pieter! Cheers.', 'Bedankt, Pieter! Doei.'],
        ['Thanks a lot. I can’t wait!', 'Heel erg bedankt. Ik heb er zin in!'],
        ['Thanks, I will enjoy from the view.', '✗ «Enjoy» heeft geen «from» nodig: «I’ll enjoy the view».']]]
    ], end: ['Lekker! See you just now.', 'Top! Tot straks. (Uitzondering: «just now» = straks, in Zuid-Afrika.)'] },

    [P('in')]: { who: 'Suresh', turns: [
      ['Yes, sir, where to go?', 'Ja, meneer, waarheen? (In Indiaas Engels hoor je vaak «sir» en «madam».)', [
        ['To the Gateway of India, please.', 'Naar de Gateway of India, alstublieft.'],
        ['Hi! How much to Colaba?', 'Hoi! Hoeveel kost het naar Colaba?'],
        ['To go to the Gateway of India, please, to there.', '✗ Te veel woorden. Kort is goed: «To the Gateway of India, please».']]],
      ['Meter is there, sir. Approximately two hundred rupees only.', 'Er is een meter, meneer. Ongeveer tweehonderd roepie maar. (Uitzondering: «only» staat in Indiaas Engels vaak achteraan voor nadruk.)', [
        ['Okay, please use the meter.', 'Oké, gebruik de meter graag.'],
        ['Great, let’s go.', 'Mooi, we gaan.'],
        ['Okay, please make the meter on.', '✗ Een apparaat aanzetten is «turn on»: «Please turn on the meter».']]],
      ['First time in Mumbai, sir? You are liking it?', 'Eerste keer in Mumbai, meneer? Vindt u het leuk? (Uitzondering: «you are liking it» is Indiaas Engels; standaard is «Do you like it?».)', [
        ['Yes, I love it! It’s very busy.', 'Ja, ik vind het geweldig! Het is erg druk.'],
        ['Yes, it’s my first time. The food is amazing.', 'Ja, het is mijn eerste keer. Het eten is geweldig.'],
        ['Yes, it is very full.', '✗ Een drukke stad is «busy» of «crowded». «Full» zeg je van een bus of een glas.']]]
    ], end: ['Very good, sir! Gateway is coming. Enjoy, and do visit again!', 'Heel goed, meneer! De Gateway komt eraan. Veel plezier, en kom zeker terug!'] },

    [P('sg')]: { who: 'Uncle Tan', turns: [
      ['Yes, what you want?', 'Ja, wat wil je? (Singlish: korte zinnen zonder «do».)', [
        ['One chicken rice, please.', 'Eén kip met rijst, graag.'],
        ['Hi, Uncle! Chicken rice and a lime juice, please.', 'Hoi, Uncle! Kip met rijst en een limoensap, graag. («Uncle» = beleefd tegen een oudere man.)'],
        ['I want one chicken with rice for to eat.', '✗ Omslachtig. Zeg kort: «One chicken rice, please».']]],
      ['Having here or take away?', 'Hier opeten of meenemen? (Uitzondering: «Having here?» is Singlish; standaard is «For here or to go?».)', [
        ['Having here, please.', 'Hier opeten, graag.'],
        ['Take away, please.', 'Meenemen, graag.'],
        ['I have here.', '✗ «I have here» betekent «ik heb hier». Zeg «Having here» of «For here, please».']]],
      ['Okay, five dollar. Very shiok one, can?', 'Oké, vijf dollar. Heel lekker, oké? («shiok» = heerlijk; «can» = oké, prima. Uitzondering: in Singlish zegt men vaak «five dollar» zonder -s.)', [
        ['Can! Here you go.', 'Prima! Alsjeblieft.'],
        ['Thank you, Uncle. Can I pay by card?', 'Dank je, Uncle. Kan ik met de kaart betalen?'],
        ['Can I can?', '✗ «Can» is hier een antwoord: «Can!» = prima. «Can I can?» betekent niets.']]]
    ], end: ['Okay lah, enjoy!', 'Oké hoor, eet smakelijk! («lah» = hoor, nou.)'] },

    [P('ph')]: { who: 'Ate Marites', turns: [
      ['Hi, sir! Good morning po! What will be yours?', 'Hoi, meneer! Goedemorgen! Wat mag het zijn? («po» = beleefdheidswoordje uit het Tagalog; «What will be yours?» = Filipijns Engels voor «What can I get you?».)', [
        ['Good morning! A bottle of water, please.', 'Goedemorgen! Een fles water, graag.'],
        ['Hi! Do you sell phone load?', 'Hoi! Verkoopt u beltegoed? («load» = beltegoed, Filipijns Engels.)'],
        ['Good morning po po!', '✗ «Po» zeg je één keer, als beleefdheidswoord. Zeg «Good morning po!» of gewoon «Good morning!».']]],
      ['Yes, we have load! How much, sir? Fifty or one hundred?', 'Ja, we hebben beltegoed! Hoeveel, meneer? Vijftig of honderd?', [
        ['One hundred, please.', 'Honderd, graag.'],
        ['Fifty is enough, thank you.', 'Vijftig is genoeg, dank u.'],
        ['One hundred, please, for my phone number of my phone.', '✗ Dubbel. Zeg «One hundred, please» en geef je nummer.']]],
      ['Okay, done! Where are you staying, sir? This barangay is very safe.', 'Oké, klaar! Waar logeert u, meneer? Deze buurt is heel veilig. («barangay» = wijk, buurt.)', [
        ['Near here, at my friend’s house.', 'Hier vlakbij, bij een vriend thuis.'],
        ['In a hotel near the mall. Thank you, Ate!', 'In een hotel bij het winkelcentrum. Dank u, Ate! («Ate» = grote zus, beleefd tegen een oudere vrouw.)'],
        ['I am staying at near here.', '✗ «At» en «near» niet samen: «I’m staying near here».']]]
    ], end: ['Okay, sir! Ingat po! Take care.', 'Oké, meneer! Pas goed op jezelf! («ingat» = pas op, Tagalog.)'] },

    [P('au')]: { who: 'Shazza', turns: [
      ['G’day! Wanna hire a board this arvo?', 'Goeiedag! Wil je vanmiddag een plank huren? («g’day» = goeiedag; «arvo» = middag. Uitzondering: Australiërs zeggen «hire», Amerikanen «rent».)', [
        ['G’day! Yes, how much for two hours?', 'Goeiedag! Ja, hoeveel voor twee uur?'],
        ['Hi! Yes, please. I’m a beginner.', 'Hoi! Ja, graag. Ik ben een beginner.'],
        ['Yes, I want to hire me a board.', '✗ «Me» is overbodig: «I want to hire a board».']]],
      ['Thirty bucks. The waves are pretty small today, perfect for beginners. No worries!', 'Dertig dollar. De golven zijn vrij klein vandaag, perfect voor beginners. Geen probleem!', [
        ['Great! Do you also give lessons?', 'Mooi! Geven jullie ook les?'],
        ['Perfect. I’ll take one.', 'Perfect. Ik neem er een.'],
        ['Great! Do you also give lesson?', '✗ Meervoud: «Do you give lessons?».']]],
      ['Yeah, heaps! A lesson is sixty bucks with the board. Tomorrow morning?', 'Ja, heel veel! Een les is zestig dollar met de plank. Morgenochtend? («heaps» = heel veel.)', [
        ['Sounds good. See you tomorrow!', 'Klinkt goed. Tot morgen!'],
        ['Yes, please. What time?', 'Ja, graag. Hoe laat?'],
        ['Sounds good. See you tomorrow yesterday!', '✗ «Tomorrow» en «yesterday» botsen. Zeg «See you tomorrow!».']]]
    ], end: ['Too easy! See ya tomorrow, mate.', 'Prima! Tot morgen, maat. («too easy» = prima, geen probleem.)'] },

    [P('nz')]: { who: 'Mere', turns: [
      ['Kia ora! Planning a walk today?', 'Hallo! Plan je vandaag een wandeling? («kia ora» = hallo, Māori.)', [
        ['Kia ora! Yes, which route do you recommend?', 'Hallo! Ja, welke route raad je aan?'],
        ['Hi! I’d like to do the Tongariro Crossing.', 'Hoi! Ik wil graag de Tongariro Crossing doen.'],
        ['Kia ora! Which route can you advise me?', '✗ Bijna: «advise» gaat over iemand: «What do you advise?» of «Which route do you recommend?».']]],
      ['The Crossing is about seven hours. It’s steep, but sweet as if the weather’s good.', 'De Crossing duurt ongeveer zeven uur. Hij is steil, maar prima als het weer goed is. («sweet as» = prima, top.)', [
        ['Seven hours! What should I bring?', 'Zeven uur! Wat moet ik meenemen?'],
        ['Is there a shorter route?', 'Is er een kortere route?'],
        ['Seven hours! What must I to bring?', '✗ Na «must» geen «to»: «What must I bring?» of «What should I bring?».']]],
      ['Warm layers, a rain jacket, lots of water and snacks. And proper boots, not jandals!', 'Warme lagen, een regenjas, veel water en snacks. En goede schoenen, geen teenslippers! («jandals» = teenslippers.)', [
        ['Got it. Thanks, Mere!', 'Begrepen. Bedankt, Mere!'],
        ['Ha! No jandals. Thanks for the tips.', 'Ha! Geen teenslippers. Bedankt voor de tips.'],
        ['Got it. Thanks for the tipps.', '✗ «Tips» schrijf je in het Engels met één p.']]]
    ], end: ['Chur! Have an awesome walk.', 'Top! Fijne wandeling. («chur» = bedankt, top.)'] }
  });
})(window.SPT);
