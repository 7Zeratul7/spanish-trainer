/* Engels voor Nederlandstaligen — oefengesprekken zonder AI (js/gesprek.js), A1–B1. Amerikaans Engels, uitleg in het Nederlands.
   Optie [tekst, vertaling] = goed; [tekst, '✗ uitleg'] = fout of onhandig. {me} = je voornaam. Uitzonderingen altijd als «Uitzondering» benoemen. */
(function (S) {
  'use strict';
  if (!S.isCourse || !S.isCourse('en-nl')) return;
  const G = S.GESPREKKEN = S.GESPREKKEN || {};
  Object.assign(G, {
    'en-a1-01': { who: 'Jessica', turns: [
      ['Hi! I’m Jessica. What’s your name?', 'Hoi! Ik ben Jessica. Hoe heet je?', [
        ['Hi Jessica! I’m {me}. Nice to meet you.', 'Hoi Jessica! Ik ben {me}. Leuk je te ontmoeten.'],
        ['My name is {me}.', 'Ik heet {me}.'],
        ['I am called {me}.', 'Klopt grammaticaal, maar klinkt stijf. Zeg «I’m {me}» of «My name is {me}».']]],
      ['Nice to meet you too! Where are you from?', 'Ook leuk! Waar kom je vandaan?', [
        ['I’m from the Netherlands. And you?', 'Ik kom uit Nederland. En jij?'],
        ['I’m from Holland, from Utrecht.', 'Ik kom uit Nederland, uit Utrecht.'],
        ['I come out of the Netherlands.', '✗ Letterlijk vertaald. «Uit» is hier «from»: «I’m from the Netherlands».']]],
      ['I’m from Miami. How are you today?', 'Ik kom uit Miami. Hoe gaat het vandaag?', [
        ['I’m good, thanks. How about you?', 'Goed, dank je. En met jou?'],
        ['Great, thank you!', 'Super, dank je!'],
        ['It goes good, thanks.', '✗ Letterlijk «het gaat goed». In het Engels: «I’m good» of «I’m fine».']]]
    ], end: ['I’m great! Welcome to the team!', 'Super! Welkom in het team!'] },

    'en-a1-02': { who: 'Emily', turns: [
      ['Who’s that in the picture?', 'Wie is dat op de foto?', [
        ['That’s my brother. His name is Tom.', 'Dat is mijn broer. Hij heet Tom.'],
        ['That’s my mom and my dad.', 'Dat zijn mijn moeder en mijn vader.'],
        ['That’s my brother. Her name is Tom.', '✗ Bij een man hoort «his», bij een vrouw «her».']]],
      ['How old is he?', 'Hoe oud is hij?', [
        ['He’s twenty-five.', 'Hij is vijfentwintig.'],
        ['He’s twenty-five years old.', 'Hij is vijfentwintig jaar.'],
        ['He’s twenty-five years.', '✗ Zeg «twenty-five» of «twenty-five years old», niet alleen «years».']]],
      ['Do you have any sisters?', 'Heb je zussen?', [
        ['Yes, I have one sister.', 'Ja, ik heb één zus.'],
        ['No, I don’t.', 'Nee.'],
        ['Yes, I have two sister.', '✗ Meervoud: «two sisters».']]]
    ], end: ['Your family looks really nice!', 'Je familie ziet er heel leuk uit!'] },

    'en-a1-03': { who: 'the server', turns: [
      ['Hi, welcome! What can I get you?', 'Hoi, welkom! Wat mag het zijn?', [
        ['Can I have a cheeseburger, please?', 'Mag ik een cheeseburger, alstublieft?'],
        ['I’d like the pancakes, please.', 'Ik wil graag de pannenkoeken.'],
        ['I get a cheeseburger.', '✗ Letterlijk «ik krijg». Zeg «Can I have…» of «I’ll have…».']]],
      ['Sure. Anything to drink?', 'Prima. Iets te drinken?', [
        ['A Coke, please.', 'Een cola, alstublieft.'],
        ['Just water, thanks.', 'Alleen water, dank je.'],
        ['Yes, a cola.', 'Begrijpelijk, maar in de VS zeg je meestal «a Coke» of «a soda».']]],
      ['Here you go. Enjoy your meal!', 'Alsjeblieft. Eet smakelijk!', [
        ['Thanks! Could I get the check, please?', 'Dank je! Mag ik de rekening?'],
        ['Thank you! Can we pay, please?', 'Dank je! Mogen we betalen?'],
        ['Thanks! The bill, please.', 'Kan, maar in een Amerikaanse diner zeg je meestal «the check».']]]
    ], end: ['Sure thing. That’s $14.50.', 'Natuurlijk. Dat is $14,50.'] },

    'en-a1-04': { who: 'Mike', turns: [
      ['What time do you get up?', 'Hoe laat sta je op?', [
        ['I get up at seven.', 'Ik sta om zeven uur op.'],
        ['Usually at half past six.', 'Meestal om half zeven.'],
        ['I get up at half seven.', '✗ Instinker: «half seven» is in het Engels half áchter zeven (7:30), niet 6:30.']]],
      ['Does your partner work too?', 'Werkt je partner ook?', [
        ['Yes, she works at a hospital.', 'Ja, zij werkt in een ziekenhuis.'],
        ['No, he doesn’t.', 'Nee, hij niet.'],
        ['Yes, she work at a hospital.', '✗ Bij he/she/it krijgt het werkwoord een -s: «she works».']]],
      ['What do you do after work?', 'Wat doe je na het werk?', [
        ['I go to the gym and then I cook.', 'Ik ga naar de sportschool en dan kook ik.'],
        ['I watch TV. Do you?', 'Ik kijk tv. Jij?'],
        ['I make dinner and I look TV.', '✗ «Tv kijken» is «watch TV», niet «look».']]]
    ], end: ['Sounds like a nice routine!', 'Klinkt als een fijne routine!'] },

    'en-a1-05': { who: 'a New Yorker', turns: [
      ['You look lost. Can I help?', 'Je ziet er verdwaald uit. Kan ik helpen?', [
        ['Yes, please. Where’s Central Park?', 'Ja, graag. Waar is Central Park?'],
        ['How do I get to Times Square?', 'Hoe kom ik bij Times Square?'],
        ['Yes. Where is Central Park located at?', '✗ Dubbel: «located» én «at». Gewoon: «Where is Central Park?».']]],
      ['Go straight for two blocks, then turn right.', 'Twee blokken rechtdoor en dan rechtsaf.', [
        ['Two blocks, then right. Got it!', 'Twee blokken, dan rechts. Begrepen!'],
        ['Sorry, could you say that again?', 'Sorry, kunt u dat herhalen?'],
        ['Two blocks, then left?', '✗ Ze zei «right» (rechts).']]],
      ['Yep. You can’t miss it!', 'Ja. Je kunt het niet missen!', [
        ['Thanks so much!', 'Heel erg bedankt!'],
        ['Thank you. Have a nice day!', 'Dank je. Fijne dag!'],
        ['You’re welcome!', '✗ «You’re welcome» zeg je als iemand jóu bedankt.']]]
    ], end: ['No problem. Enjoy New York!', 'Graag gedaan. Geniet van New York!'] },

    'en-a1-06': { who: 'the salesperson', turns: [
      ['Hi there! Looking for anything special?', 'Hoi! Zoek je iets speciaals?', [
        ['Yes, I’m looking for a jacket.', 'Ja, ik zoek een jas.'],
        ['How much is this sweater?', 'Hoeveel kost deze trui?'],
        ['Yes, I search a jacket.', '✗ «Zoeken naar» is «look for»: «I’m looking for a jacket».']]],
      ['This one is $60. What size are you?', 'Deze is $60. Welke maat heb je?', [
        ['Medium. Can I try it on?', 'Medium. Mag ik hem passen?'],
        ['Do you have it in black?', 'Heeft u hem in het zwart?'],
        ['Medium. Can I fit it?', '✗ Passen is «try on». «Fit» betekent dat iets goed zit: «It fits!».']]],
      ['How does it fit?', 'Hoe zit hij?', [
        ['It fits great. I’ll take it.', 'Hij zit perfect. Ik neem hem.'],
        ['It’s a little too big.', 'Hij is een beetje te groot.'],
        ['It fits great. I take it.', 'Begrijpelijk, maar bij een besluit op dat moment zeg je «I’ll take it».']]]
    ], end: ['Awesome. Cash or card?', 'Top. Contant of met de kaart?'] },

    'en-a1-07': { who: 'Ryan', turns: [
      ['What’s the weather like today?', 'Wat voor weer is het vandaag?', [
        ['It’s sunny and warm.', 'Het is zonnig en warm.'],
        ['It’s raining, unfortunately.', 'Het regent helaas.'],
        ['It is sun today.', '✗ «Sun» is een zelfstandig naamwoord. Zeg «It’s sunny».']]],
      ['Can you swim? Let’s go to the lake!', 'Kun je zwemmen? Laten we naar het meer gaan!', [
        ['Yes, I can. Let’s go!', 'Ja. Kom op!'],
        ['I can swim, but I can’t dive.', 'Ik kan zwemmen, maar niet duiken.'],
        ['Yes, I can to swim.', '✗ Na «can» geen «to»: «I can swim».']]],
      ['Great! Can you bring some snacks?', 'Top! Kun je wat snacks meenemen?', [
        ['Sure, I can bring chips.', 'Tuurlijk, ik kan chips meenemen.'],
        ['Of course. What do you want?', 'Natuurlijk. Wat wil je?'],
        ['Sure, I can bring crisps.', 'Kan, maar «crisps» is Brits. Amerikanen zeggen «chips».']]]
    ], end: ['Perfect, see you at noon!', 'Perfect, tot twaalf uur!'] },

    'en-a1-08': { who: 'Hannah', turns: [
      ['Hey! What are you doing right now?', 'Hé! Wat ben je nu aan het doen?', [
        ['I’m cooking dinner.', 'Ik ben aan het koken.'],
        ['I’m watching a movie.', 'Ik kijk een film.'],
        ['I cook dinner.', '✗ Iets wat je nú doet: present continuous, «I’m cooking».']]],
      ['What do you do in your free time?', 'Wat doe je in je vrije tijd?', [
        ['I play tennis and I read a lot.', 'Ik tennis en lees veel.'],
        ['I like hiking and photography.', 'Ik hou van wandelen en fotografie.'],
        ['I’m playing tennis every week.', '✗ Een gewoonte gaat met de present simple: «I play tennis every week».']]],
      ['Cool! Do you want to play together on Sunday?', 'Gaaf! Wil je zondag samen spelen?', [
        ['Sure! What time?', 'Tuurlijk! Hoe laat?'],
        ['I’d love to.', 'Heel graag.'],
        ['Yes, gladly.', 'Begrijpelijk, maar «gladly» klinkt stijf. Zeg «Sure!» of «I’d love to».']]]
    ], end: ['Ten o’clock at the park!', 'Tien uur in het park!'] },

    'en-a1-09': { who: 'the realtor', turns: [
      ['So, this is the living room. What do you think?', 'Dit is de woonkamer. Wat vind je?', [
        ['It’s nice and bright. How many bedrooms are there?', 'Mooi licht. Hoeveel slaapkamers zijn er?'],
        ['I like it. Is there a balcony?', 'Ik vind hem mooi. Is er een balkon?'],
        ['How much bedrooms are there?', '✗ Bij telbare dingen: «how many», niet «how much».']]],
      ['Two bedrooms. The rent is $1,500 a month.', 'Twee slaapkamers. De huur is $1500 per maand.', [
        ['Are utilities included?', 'Zijn gas en licht inbegrepen?'],
        ['That’s a bit expensive.', 'Dat is een beetje duur.'],
        ['Is that inclusive gas and light?', '✗ Dunglish. Zeg «Are utilities included?».']]],
      ['No, they’re not. Do you want it?', 'Nee. Wil je het?', [
        ['Yes, I’ll take it.', 'Ja, ik neem het.'],
        ['I need to think about it.', 'Ik moet erover nadenken.'],
        ['I must think about it.', 'Kan, maar «I need to think about it» is natuurlijker.']]]
    ], end: ['No problem. Call me tomorrow.', 'Geen probleem. Bel me morgen.'] },

    'en-a1-10': { who: 'Jake', turns: [
      ['I’m having a party on Saturday. Can you come?', 'Ik geef zaterdag een feestje. Kun je komen?', [
        ['Sure! What time does it start?', 'Tuurlijk! Hoe laat begint het?'],
        ['I’d love to. Where is it?', 'Heel graag. Waar is het?'],
        ['Yes! When begins it?', '✗ Vraag met «does»: «When does it start?».']]],
      ['At eight, at my place. Can you bring something?', 'Om acht uur, bij mij. Kun je iets meenemen?', [
        ['Sure, I’ll bring some drinks.', 'Tuurlijk, ik neem drinken mee.'],
        ['What do you need?', 'Wat heb je nodig?'],
        ['Sure, I take some drinks with.', '✗ «Meenemen» is «bring»: «I’ll bring some drinks».']]],
      ['Great! Bring a friend if you want.', 'Top! Neem een vriend mee als je wilt.', [
        ['Thanks! See you Saturday.', 'Dank je! Tot zaterdag.'],
        ['Awesome, I’ll ask my roommate.', 'Top, ik vraag mijn huisgenoot.'],
        ['Thanks! Until Saturday.', '✗ Letterlijk «tot zaterdag». Zeg «See you Saturday!».']]]
    ], end: ['It’s gonna be fun!', 'Het wordt leuk!'] },

    'en-a2-01': { who: 'Lisa', turns: [
      ['How was your weekend?', 'Hoe was je weekend?', [
        ['Great! I went to the beach.', 'Super! Ik ging naar het strand.'],
        ['Pretty quiet. I stayed home.', 'Vrij rustig. Ik bleef thuis.'],
        ['Great! I have been to the beach on Saturday.', '✗ Met een tijdstip («on Saturday») gebruik je de past simple: «I went».']]],
      ['Nice! What else did you do?', 'Leuk! Wat deed je nog meer?', [
        ['I saw a movie with friends.', 'Ik zag een film met vrienden.'],
        ['I visited my parents.', 'Ik bezocht mijn ouders.'],
        ['I seed a movie.', '✗ Uitzondering: «see» is onregelmatig, verleden tijd «saw».']]],
      ['I just relaxed. Did you go out on Sunday?', 'Ik heb gewoon gerelaxt. Ging je zondag uit?', [
        ['No, I didn’t. I was tired.', 'Nee. Ik was moe.'],
        ['Yes, we had brunch downtown.', 'Ja, we gingen brunchen in de stad.'],
        ['No, I didn’t went out.', '✗ Na «didn’t» de basisvorm: «I didn’t go out».']]]
    ], end: ['Sounds nice. Back to work!', 'Klinkt fijn. Weer aan het werk!'] },

    'en-a2-02': { who: 'Sarah', turns: [
      ['Where did you go on vacation?', 'Waar ging je heen op vakantie?', [
        ['I went to Italy.', 'Ik ging naar Italië.'],
        ['We drove to the south of France.', 'We reden naar Zuid-Frankrijk.'],
        ['I goed to Italy.', '✗ Uitzondering: verleden tijd van «go» is «went».']]],
      ['What did you eat?', 'Wat heb je gegeten?', [
        ['I ate pizza every day!', 'Ik at elke dag pizza!'],
        ['We had lots of pasta.', 'We aten veel pasta.'],
        ['I eated pizza.', '✗ Uitzondering: «eat – ate».']]],
      ['Did you buy anything?', 'Heb je iets gekocht?', [
        ['I bought some olive oil.', 'Ik kocht olijfolie.'],
        ['No, I didn’t buy anything.', 'Nee, niets.'],
        ['I buyed some olive oil.', '✗ Uitzondering: «buy – bought».']]]
    ], end: ['Lucky you! I want to go too.', 'Bofkont! Ik wil ook gaan.'] },

    'en-a2-03': { who: 'Dr. Patel', turns: [
      ['What seems to be the problem?', 'Wat is er aan de hand?', [
        ['I have a sore throat and a fever.', 'Ik heb keelpijn en koorts.'],
        ['My stomach hurts.', 'Ik heb buikpijn.'],
        ['I have pain in my throat.', 'Begrijpelijk, maar natuurlijker: «I have a sore throat».']]],
      ['How long have you felt sick?', 'Hoe lang voel je je al ziek?', [
        ['Since Tuesday.', 'Sinds dinsdag.'],
        ['For two days.', 'Twee dagen.'],
        ['Since two days.', '✗ Bij een duur gebruik je «for»: «for two days». «Since» is voor een tijdstip.']]],
      ['You should rest and drink lots of fluids.', 'Je moet rusten en veel drinken.', [
        ['Should I take any medicine?', 'Moet ik medicijnen nemen?'],
        ['Okay, thank you, doctor.', 'Oké, dank u, dokter.'],
        ['Must I take medicine?', 'Kan, maar Amerikanen zeggen «Should I…» of «Do I need to…».']]]
    ], end: ['Take this twice a day. Feel better!', 'Neem dit twee keer per dag. Beterschap!'] },

    'en-a2-04': { who: 'Chris', turns: [
      ['So, Chicago or Denver?', 'Dus, Chicago of Denver?', [
        ['Denver is smaller, but it’s closer to the mountains.', 'Denver is kleiner, maar dichter bij de bergen.'],
        ['Chicago is bigger and more exciting.', 'Chicago is groter en spannender.'],
        ['Chicago is more big.', '✗ Korte bijvoeglijke naamwoorden: «bigger».']]],
      ['Which one is cheaper?', 'Welke is goedkoper?', [
        ['Denver is cheaper than Chicago.', 'Denver is goedkoper dan Chicago.'],
        ['I think Chicago is less expensive.', 'Ik denk dat Chicago minder duur is.'],
        ['Denver is cheaper as Chicago.', '✗ «Dan» is «than», niet «as».']]],
      ['And which city has the best weather?', 'En welke stad heeft het beste weer?', [
        ['Denver has the best weather.', 'Denver heeft het beste weer.'],
        ['Denver. It’s sunnier.', 'Denver. Het is zonniger.'],
        ['Denver has the goodest weather.', '✗ Uitzondering: good – better – best.']]]
    ], end: ['Denver it is!', 'Dan wordt het Denver!'] },

    'en-a2-05': { who: 'Kayla', turns: [
      ['Have you ever been to Canada?', 'Ben je ooit in Canada geweest?', [
        ['Yes, I have. I went there in 2022.', 'Ja. Ik ging er in 2022 heen.'],
        ['No, I’ve never been there.', 'Nee, nooit.'],
        ['Yes, I have been there in 2022.', '✗ Met een jaartal gebruik je de past simple: «I went there in 2022».']]],
      ['Have you ever eaten a hot dog at a ballgame?', 'Heb je ooit een hotdog gegeten bij een honkbalwedstrijd?', [
        ['No, never! I’d love to.', 'Nee, nooit! Lijkt me geweldig.'],
        ['Yes, in Boston. It was great.', 'Ja, in Boston. Het was geweldig.'],
        ['No, I have never ate one.', '✗ Uitzondering: voltooid deelwoord van «eat» is «eaten».']]],
      ['Your turn! Ask me something.', 'Jouw beurt! Vraag me iets.', [
        ['Have you ever been to Europe?', 'Ben je ooit in Europa geweest?'],
        ['Have you ever met someone famous?', 'Heb je ooit iemand beroemds ontmoet?'],
        ['Did you ever went to Europe?', '✗ Zeg «Have you ever been to Europe?».']]]
    ], end: ['Not yet, but it’s on my list!', 'Nog niet, maar het staat op mijn lijstje!'] },

    'en-a2-06': { who: 'Officer Brown', turns: [
      ['What happened?', 'Wat is er gebeurd?', [
        ['Someone stole my bag.', 'Iemand heeft mijn tas gestolen.'],
        ['I was walking in the park when a man took my phone.', 'Ik liep in het park toen een man mijn telefoon pakte.'],
        ['Someone has stolen my bag yesterday.', '✗ Met «yesterday» gebruik je de past simple: «stole».']]],
      ['What were you doing at the time?', 'Wat was je op dat moment aan het doen?', [
        ['I was waiting for the bus.', 'Ik stond op de bus te wachten.'],
        ['I was talking on the phone.', 'Ik was aan het bellen.'],
        ['I waited for the bus when it happened.', 'Begrijpelijk, maar een achtergrondactie: «I was waiting».']]],
      ['Can you describe the thief?', 'Kun je de dief beschrijven?', [
        ['He was tall and had a black hoodie.', 'Hij was lang en had een zwarte hoodie.'],
        ['He had short hair and a beard.', 'Hij had kort haar en een baard.'],
        ['He was long and had a black hoodie.', '✗ Bij mensen is lang «tall», niet «long».']]]
    ], end: ['Thank you. We’ll do our best.', 'Dank u. We doen ons best.'] },

    'en-a2-07': { who: 'Daniel', turns: [
      ['What are your plans for next year?', 'Wat zijn je plannen voor volgend jaar?', [
        ['I’m going to learn Spanish.', 'Ik ga Spaans leren.'],
        ['I’m moving to a new apartment in June.', 'In juni verhuis ik naar een nieuw appartement.'],
        ['I go learn Spanish.', '✗ Een plan: «I’m going to learn».']]],
      ['Do you think you’ll stay at this company?', 'Denk je dat je bij dit bedrijf blijft?', [
        ['I think I’ll stay for a few years.', 'Ik denk dat ik een paar jaar blijf.'],
        ['Probably not. I’ll start my own business.', 'Waarschijnlijk niet. Ik begin een eigen zaak.'],
        ['I think I will to stay.', '✗ Na «will» geen «to».']]],
      ['Want to join my team next month?', 'Wil je volgende maand bij mijn team komen?', [
        ['Sure, I’ll think about it.', 'Tuurlijk, ik denk erover na.'],
        ['I’d love to!', 'Heel graag!'],
        ['Sure, I think about it.', '✗ Een spontaan besluit: «I’ll think about it».']]]
    ], end: ['Great, let me know by Friday.', 'Top, laat het me voor vrijdag weten.'] },

    'en-a2-08': { who: 'Karen', turns: [
      ['Welcome! Any questions on your first day?', 'Welkom! Vragen op je eerste dag?', [
        ['Do I have to wear a suit?', 'Moet ik een pak dragen?'],
        ['What time do I need to be here?', 'Hoe laat moet ik hier zijn?'],
        ['Must I wear a suit?', 'Kan, maar klinkt formeel. «Do I have to…?» is gebruikelijker.']]],
      ['No, you don’t have to. Casual is fine.', 'Nee, dat hoeft niet. Casual is prima.', [
        ['Can I work from home on Fridays?', 'Mag ik op vrijdag thuiswerken?'],
        ['Great. Am I allowed to eat at my desk?', 'Top. Mag ik aan mijn bureau eten?'],
        ['Great. May I eat on my desk?', '✗ Aan je bureau is «at your desk». «On» = er bovenop.']]],
      ['Yes. But you mustn’t share your password.', 'Ja. Maar je mag je wachtwoord niet delen.', [
        ['Of course, I won’t.', 'Natuurlijk niet.'],
        ['Got it. Thanks!', 'Begrepen. Dank je!'],
        ['Of course, I don’t have to.', '✗ «Don’t have to» = hoeft niet. «Mustn’t» = mag niet. Hier: «I won’t».']]]
    ], end: ['Perfect. Let’s get you set up!', 'Perfect. Laten we je installeren!'] },

    'en-a2-09': { who: 'Emma', turns: [
      ['So what Dutch dish are we making?', 'Welk Nederlands gerecht maken we?', [
        ['Stamppot! It’s mashed potatoes with kale.', 'Stamppot! Aardappelpuree met boerenkool.'],
        ['Pancakes, Dutch style.', 'Pannenkoeken, op z’n Nederlands.'],
        ['We make stamppot.', 'Kan, maar «We’re making stamppot» past beter bij een plan van nu.']]],
      ['How many potatoes do we need?', 'Hoeveel aardappels hebben we nodig?', [
        ['About ten potatoes and a bag of kale.', 'Ongeveer tien aardappels en een zak boerenkool.'],
        ['A lot! We’re hungry.', 'Veel! We hebben honger.'],
        ['How much potatoes? Ten.', '✗ Telbaar: «how many potatoes».']]],
      ['What’s the first step?', 'Wat is de eerste stap?', [
        ['First, peel the potatoes.', 'Eerst de aardappels schillen.'],
        ['Boil the potatoes for twenty minutes.', 'Kook de aardappels twintig minuten.'],
        ['First, you must peel the potatoes.', 'Kan, maar in een recept is de gebiedende wijs gebruikelijk: «Peel the potatoes».']]]
    ], end: ['This smells amazing!', 'Dit ruikt geweldig!'] },

    'en-a2-10': { who: 'Tyler', turns: [
      ['What should we do on Saturday?', 'Wat zullen we zaterdag doen?', [
        ['If it’s sunny, let’s go hiking.', 'Als het zonnig is, gaan we wandelen.'],
        ['If you’re free, we can see a game.', 'Als je vrij bent, kunnen we een wedstrijd zien.'],
        ['If it will be sunny, we go hiking.', '✗ Na «if» geen «will»: «If it’s sunny, we’ll go hiking».']]],
      ['And if it rains?', 'En als het regent?', [
        ['Then we’ll go to a museum.', 'Dan gaan we naar een museum.'],
        ['We’ll stay in and play games.', 'Dan blijven we binnen en doen we spelletjes.'],
        ['Then we go to museum.', '✗ Lidwoord: «a museum».']]],
      ['Sounds good. What time?', 'Klinkt goed. Hoe laat?', [
        ['Let’s meet at ten.', 'Laten we om tien uur afspreken.'],
        ['I’ll text you when I wake up.', 'Ik app je als ik wakker ben.'],
        ['I’ll text you when I will wake up.', '✗ Na «when» over de toekomst geen «will»: «when I wake up».']]]
    ], end: ['Deal!', 'Afgesproken!'] },

    'en-b1-01': { who: 'Grandpa Bill', turns: [
      ['Back in my day, we used to walk to school.', 'Vroeger liepen wij naar school.', [
        ['I used to bike to school.', 'Ik fietste vroeger naar school.'],
        ['Really? How far was it?', 'Echt? Hoe ver was het?'],
        ['I use to bike to school.', '✗ Verleden: «used to», met -d.']]],
      ['Did you use to watch a lot of TV?', 'Keek je vroeger veel tv?', [
        ['No, I didn’t use to. I played outside.', 'Nee. Ik speelde buiten.'],
        ['Yes, I used to watch cartoons every day.', 'Ja, ik keek elke dag tekenfilms.'],
        ['No, I didn’t used to.', '✗ Na «didn’t»: «use to», zonder -d.']]],
      ['Things are so different now.', 'Alles is nu zo anders.', [
        ['True. Now kids are always on their phones.', 'Waar. Nu zitten kinderen altijd op hun telefoon.'],
        ['I’m used to it now.', 'Ik ben er nu aan gewend.'],
        ['I’m used to use my phone.', '✗ «Be used to» + -ing: «I’m used to using my phone».']]]
    ], end: ['Kids these days!', 'De jeugd van tegenwoordig!'] },

    'en-b1-02': { who: 'Olivia', turns: [
      ['How long have you known the bride?', 'Hoe lang ken je de bruid al?', [
        ['I’ve known her for ten years.', 'Ik ken haar al tien jaar.'],
        ['Since college.', 'Sinds de universiteit.'],
        ['I know her for ten years.', '✗ Typische Nederlandse fout. Iets wat tot nu duurt: «I’ve known her for ten years».']]],
      ['How long have you lived in the US?', 'Hoe lang woon je al in de VS?', [
        ['I’ve lived here since 2021.', 'Ik woon hier sinds 2021.'],
        ['For three years now.', 'Nu drie jaar.'],
        ['I live here since 2021.', '✗ Zeg «I’ve lived here since 2021».']]],
      ['And how long have you been learning English?', 'En hoe lang leer je al Engels?', [
        ['I’ve been learning it for years.', 'Ik leer het al jaren.'],
        ['Since I was a kid.', 'Sinds ik een kind was.'],
        ['I’m learning it since years.', '✗ «I’ve been learning it for years».']]]
    ], end: ['Your English is great!', 'Je Engels is geweldig!'] },

    'en-b1-03': { who: 'the tour guide', turns: [
      ['Welcome to the factory! Any questions?', 'Welkom in de fabriek! Vragen?', [
        ['How are the guitars made?', 'Hoe worden de gitaren gemaakt?'],
        ['Where is the wood bought?', 'Waar wordt het hout gekocht?'],
        ['How do the guitars make?', '✗ Passief: «How are the guitars made?».']]],
      ['First, the wood is cut by machines.', 'Eerst wordt het hout door machines gezaagd.', [
        ['And then is it painted by hand?', 'En wordt het daarna met de hand geverfd?'],
        ['How long are they dried?', 'Hoe lang worden ze gedroogd?'],
        ['And then is it painting by hand?', '✗ Passief: «is it painted».']]],
      ['Yes. Each guitar is tested before it’s sold.', 'Ja. Elke gitaar wordt getest voordat hij verkocht wordt.', [
        ['Where are they sold?', 'Waar worden ze verkocht?'],
        ['How many are made each year?', 'Hoeveel worden er per jaar gemaakt?'],
        ['Where are they selled?', '✗ Uitzondering: «sell – sold – sold».']]]
    ], end: ['They’re sold all over the world!', 'Ze worden over de hele wereld verkocht!'] },

    'en-b1-04': { who: 'Ashley', turns: [
      ['What would you do with a million dollars?', 'Wat zou je doen met een miljoen dollar?', [
        ['I would travel the world.', 'Ik zou de wereld rondreizen.'],
        ['If I had a million dollars, I’d buy a house.', 'Als ik een miljoen had, zou ik een huis kopen.'],
        ['If I would have a million, I’d buy a house.', '✗ Na «if» geen «would»: «If I had…».']]],
      ['I want to quit my job. What should I do?', 'Ik wil mijn baan opzeggen. Wat moet ik doen?', [
        ['If I were you, I’d talk to my boss first.', 'Als ik jou was, zou ik eerst met mijn baas praten.'],
        ['I wouldn’t quit without a new job.', 'Ik zou niet stoppen zonder nieuwe baan.'],
        ['If I was you, I will talk to my boss.', '✗ Vaste vorm: «If I were you, I’d…».']]],
      ['Do you have any wishes?', 'Heb je wensen?', [
        ['I wish I had more free time.', 'Ik wou dat ik meer vrije tijd had.'],
        ['I wish I could speak more languages.', 'Ik wou dat ik meer talen sprak.'],
        ['I wish I have more free time.', '✗ Na «I wish» een stap terug in de tijd: «I had».']]]
    ], end: ['Me too!', 'Ik ook!'] },

    'en-b1-05': { who: 'Ben', turns: [
      ['See that woman? She’s the one who organized this party.', 'Zie je die vrouw? Zij heeft dit feest georganiseerd.', [
        ['Is she the woman whose husband is a senator?', 'Is zij de vrouw van wie de man senator is?'],
        ['And who’s the man that’s talking to her?', 'En wie is de man die met haar praat?'],
        ['Is she the woman who her husband is a senator?', '✗ Bezit: «whose husband».']]],
      ['That’s Tom, who works at the White House.', 'Dat is Tom, die in het Witte Huis werkt.', [
        ['Is that the restaurant where he had his birthday?', 'Is dat het restaurant waar hij zijn verjaardag had?'],
        ['Cool! Is he the guy who wrote that book?', 'Gaaf! Is hij die man die dat boek schreef?'],
        ['Is he the guy which wrote that book?', '✗ Bij personen: «who» of «that», niet «which».']]],
      ['Yeah! Want me to introduce you?', 'Ja! Zal ik je voorstellen?', [
        ['Sure, that would be great.', 'Graag, dat zou leuk zijn.'],
        ['Maybe later. Who’s the woman that’s singing?', 'Straks misschien. Wie is die vrouw die zingt?'],
        ['Yes, I would like that you introduce me.', '✗ Dunglish. Zeg «I’d like you to introduce me» of «Sure!».']]]
    ], end: ['Come on, let’s go say hi.', 'Kom, laten we hallo zeggen.'] },

    'en-b1-06': { who: 'Jen', turns: [
      ['I missed the meeting! What did the boss say?', 'Ik miste de vergadering! Wat zei de baas?', [
        ['She said that the project was delayed.', 'Ze zei dat het project vertraging had.'],
        ['She told us we had to work on Saturday.', 'Ze zei dat we zaterdag moesten werken.'],
        ['She said us the project was delayed.', '✗ «Say» heeft geen persoon nodig: «she said that…» of «she told us that…».']]],
      ['Did anyone ask about the budget?', 'Vroeg iemand naar het budget?', [
        ['Mark asked if we could hire more people.', 'Mark vroeg of we meer mensen konden aannemen.'],
        ['Yes, Lisa asked how much money we had left.', 'Ja, Lisa vroeg hoeveel geld we nog hadden.'],
        ['Lisa asked how much money did we have.', '✗ In een indirecte vraag geen vraagvolgorde: «how much money we had».']]],
      ['Anything else?', 'Nog iets?', [
        ['She said she would send an email today.', 'Ze zei dat ze vandaag een e-mail zou sturen.'],
        ['No, that was it.', 'Nee, dat was het.'],
        ['She said she will send an email.', 'Kan als het nog geldt, maar in de indirecte rede is «would» gebruikelijk.']]]
    ], end: ['Thanks for filling me in!', 'Bedankt dat je me bijpraat!'] },

    'en-b1-07': { who: 'Matt', turns: [
      ['How was your trip?', 'Hoe was je reis?', [
        ['A disaster! When I got to the airport, my flight had already left.', 'Een ramp! Toen ik op het vliegveld kwam, was mijn vlucht al weg.'],
        ['Terrible. I was sleeping when the alarm went off.', 'Vreselijk. Ik sliep toen het alarm afging.'],
        ['When I got to the airport, my flight already left.', '✗ Wat al eerder gebeurd was: past perfect, «had already left».']]],
      ['What did you do?', 'Wat deed je?', [
        ['I booked a new flight for the next morning.', 'Ik boekte een nieuwe vlucht voor de volgende ochtend.'],
        ['I slept at the airport.', 'Ik sliep op het vliegveld.'],
        ['I was booking a new flight.', 'Kan, maar een afgeronde actie in een verhaal: «I booked».']]],
      ['Why were you late?', 'Waarom was je te laat?', [
        ['I had forgotten my passport at home.', 'Ik was mijn paspoort thuis vergeten.'],
        ['The train had broken down.', 'De trein was kapotgegaan.'],
        ['I had forgot my passport.', '✗ Uitzondering: «forget – forgot – forgotten».']]]
    ], end: ['What a story!', 'Wat een verhaal!'] },

    'en-b1-08': { who: 'Zoe', turns: [
      ['Someone ate my cake! Who could it be?', 'Iemand heeft mijn taart opgegeten! Wie zou het zijn?', [
        ['It must be the dog. Look at his face!', 'Het moet de hond zijn. Kijk naar zijn snuit!'],
        ['It might be your brother.', 'Het zou je broer kunnen zijn.'],
        ['It must to be the dog.', '✗ Na «must» geen «to».']]],
      ['But my brother is in Florida.', 'Maar mijn broer is in Florida.', [
        ['Then it can’t be him.', 'Dan kan hij het niet zijn.'],
        ['So it can’t have been your brother.', 'Dus het kan je broer niet geweest zijn.'],
        ['Then it mustn’t be him.', '✗ Een logische onmogelijkheid: «can’t». «Mustn’t» betekent «mag niet».']]],
      ['There are crumbs on the dog’s bed!', 'Er liggen kruimels in de hondenmand!', [
        ['He must have eaten it!', 'Hij moet hem opgegeten hebben!'],
        ['Mystery solved!', 'Mysterie opgelost!'],
        ['He must have ate it!', '✗ Na «have» het voltooid deelwoord: «eaten».']]]
    ], end: ['Bad dog! But so cute.', 'Stoute hond! Maar wel schattig.'] },

    'en-b1-09': { who: 'Noah', turns: [
      ['Got any New Year’s resolutions?', 'Heb je goede voornemens?', [
        ['I want to start running.', 'Ik wil gaan hardlopen.'],
        ['I’m going to stop eating junk food.', 'Ik ga stoppen met junkfood.'],
        ['I want start running.', '✗ «Want to start».']]],
      ['What do you enjoy doing?', 'Wat doe je graag?', [
        ['I enjoy reading and cooking.', 'Ik lees en kook graag.'],
        ['I love hiking.', 'Ik hou van wandelen.'],
        ['I enjoy to read.', '✗ Na «enjoy» altijd -ing: «I enjoy reading».']]],
      ['Do you remember making a resolution last year?', 'Weet je nog dat je vorig jaar een voornemen had?', [
        ['Yes, I remember promising to learn guitar.', 'Ja, ik weet nog dat ik beloofde gitaar te leren.'],
        ['I don’t remember. Haha!', 'Weet ik niet meer. Haha!'],
        ['Yes, I remember to promise it.', '✗ Herinnering aan iets uit het verleden: «remember promising».']]]
    ], end: ['Let’s try again this year!', 'Laten we het dit jaar opnieuw proberen!'] },

    'en-b1-10': { who: 'customer service', turns: [
      ['Thank you for calling. How can I help?', 'Bedankt voor het bellen. Hoe kan ik helpen?', [
        ['Hi, I’d like to make a complaint about my order.', 'Hoi, ik wil een klacht indienen over mijn bestelling.'],
        ['My package arrived damaged.', 'Mijn pakket kwam beschadigd aan.'],
        ['I want to complain about my order. I am very angry!', 'Duidelijk, maar beleefder: «I’d like to make a complaint».']]],
      ['I’m sorry to hear that. What’s wrong?', 'Wat vervelend. Wat is er mis?', [
        ['The screen is broken.', 'Het scherm is kapot.'],
        ['It doesn’t work at all.', 'Het werkt helemaal niet.'],
        ['The screen is kapot.', '✗ Gebroken = «broken».']]],
      ['Would you like a refund or a replacement?', 'Wil je je geld terug of een vervanging?', [
        ['A refund, please.', 'Mijn geld terug, graag.'],
        ['I’d prefer a replacement.', 'Liever een vervanging.'],
        ['I would like my money back, if that’s possible please thank you.', 'Begrijpelijk, maar te veel beleefdheden achter elkaar. «A refund, please» is genoeg.']]]
    ], end: ['No problem. You’ll get an email shortly.', 'Geen probleem. Je krijgt zo een e-mail.'] }
  });
})(window.SPT);
