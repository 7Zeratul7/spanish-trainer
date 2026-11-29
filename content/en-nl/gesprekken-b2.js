/* Engels voor Nederlandstaligen — oefengesprekken zonder AI (js/gesprek.js), B2–C2. Amerikaans Engels, uitleg in het Nederlands.
   Optie [tekst, vertaling] = goed; [tekst, '✗ uitleg'] = fout of onhandig. Uitzonderingen altijd als «Uitzondering» benoemen. */
(function (S) {
  'use strict';
  if (!S.isCourse || !S.isCourse('en-nl')) return;
  const G = S.GESPREKKEN = S.GESPREKKEN || {};
  Object.assign(G, {
    'en-b2-01': { who: 'Megan', turns: [
      ['What’s the biggest decision you’ve ever made?', 'Wat is de grootste beslissing die je ooit hebt genomen?', [
        ['Probably moving abroad. If I hadn’t moved, I wouldn’t have met my partner.', 'Waarschijnlijk verhuizen naar het buitenland. Als ik niet was verhuisd, had ik mijn partner niet ontmoet.'],
        ['Quitting my job to go back to school.', 'Mijn baan opzeggen om weer te gaan studeren.'],
        ['If I didn’t move, I wouldn’t meet my partner.', '✗ Over het verleden: «If I hadn’t moved, I wouldn’t have met…».']]],
      ['Do you have any regrets?', 'Heb je ergens spijt van?', [
        ['I wish I had studied something more practical.', 'Ik wou dat ik iets praktischers had gestudeerd.'],
        ['Not really. I’d do it all again.', 'Niet echt. Ik zou het allemaal opnieuw doen.'],
        ['I wish I would have studied something else.', 'Hoor je in de VS vaak, maar het correcte is «I wish I had studied».']]],
      ['How would your life be different now?', 'Hoe zou je leven nu anders zijn?', [
        ['If I had stayed, I’d probably still be living in my hometown.', 'Als ik was gebleven, woonde ik nu waarschijnlijk nog in mijn geboorteplaats.'],
        ['I’d have a totally different job now.', 'Dan had ik nu een totaal andere baan.'],
        ['If I had stayed, I would have still lived there now.', '✗ Gemengde conditional: verleden oorzaak, gevolg nú → «I’d still be living there».']]]
    ], end: ['Funny how one choice changes everything.', 'Grappig hoe één keuze alles verandert.'] },

    'en-b2-02': { who: 'Mrs. Lopez', turns: [
      ['Oh, detective! Someone took the bike next door last night.', 'O, rechercheur! Iemand heeft vannacht de fiets van de buren meegenomen.', [
        ['Did you see anyone suspicious?', 'Heeft u iemand verdachts gezien?'],
        ['What time did you notice it was gone?', 'Hoe laat merkte u dat hij weg was?'],
        ['Have you seen someone suspicious last night?', '✗ Met «last night» de past simple: «Did you see…».']]],
      ['Well, the gate was open this morning, and the dog didn’t bark.', 'Nou, het hek stond vanochtend open en de hond blafte niet.', [
        ['Then it must have been someone the dog knows.', 'Dan moet het iemand zijn geweest die de hond kent.'],
        ['The thief might have had a key to the gate.', 'De dief kan een sleutel van het hek hebben gehad.'],
        ['It must be someone the dog knew.', '✗ Een conclusie over het verleden: «must have been».']]],
      ['Their son was at a party in Austin all night.', 'Hun zoon was de hele nacht op een feest in Austin.', [
        ['So it can’t have been the son.', 'Dan kan het de zoon niet geweest zijn.'],
        ['Then he couldn’t have taken it.', 'Dan kan hij hem niet hebben meegenomen.'],
        ['So it mustn’t have been the son.', '✗ Onmogelijk in het verleden: «can’t have been», niet «mustn’t».']]]
    ], end: ['Ooh, you’re good at this!', 'Oei, je bent hier goed in!'] },

    'en-b2-03': { who: 'Bob', turns: [
      ['So, what do you want done in the bathroom?', 'Wat wil je laten doen in de badkamer?', [
        ['I’d like to have the tiles replaced.', 'Ik wil de tegels laten vervangen.'],
        ['I want to get a new shower installed.', 'Ik wil een nieuwe douche laten installeren.'],
        ['I want to let the tiles replace.', '✗ Dunglish: «laten doen» is «have/get something done».']]],
      ['That’ll be around eight grand.', 'Dat wordt ongeveer achtduizend.', [
        ['Does that include materials?', 'Zijn de materialen inbegrepen?'],
        ['Could you send me a written quote?', 'Kunt u me een offerte op papier sturen?'],
        ['Can you send me an offer?', '✗ Een prijsopgave is «a quote» of «an estimate». «Offer» is een aanbod.']]],
      ['We can start next week. It should be done in ten days.', 'We kunnen volgende week beginnen. Het moet over tien dagen klaar zijn.', [
        ['What happens if there are delays?', 'Wat gebeurt er als er vertraging is?'],
        ['Great. Will the old tiles be removed by your team?', 'Top. Worden de oude tegels door jullie team weggehaald?'],
        ['Great. When will it be ready made?', '✗ Klaar = «done» of «finished».']]]
    ], end: ['Sounds like a plan. I’ll email you the quote.', 'Goed plan. Ik mail je de offerte.'] },

    'en-b2-04': { who: 'Coach Amy', turns: [
      ['Tell me about your job.', 'Vertel eens over je baan.', [
        ['I work as a project manager at a tech company.', 'Ik werk als projectmanager bij een techbedrijf.'],
        ['I’m in charge of a small team.', 'Ik ben verantwoordelijk voor een klein team.'],
        ['I work by a tech company.', '✗ Dunglish: «werken bij» is «work at» of «work for».']]],
      ['And how do you like it?', 'En hoe bevalt het?', [
        ['I really enjoy it, but it can be stressful.', 'Ik vind het echt leuk, maar het kan stressvol zijn.'],
        ['It’s great. My colleagues are really nice.', 'Super. Mijn collega’s zijn heel aardig.'],
        ['I find it very nice.', 'Begrijpelijk, maar Dunglish. Zeg «I really like it» of «I enjoy it».']]],
      ['What did you do last weekend?', 'Wat heb je vorig weekend gedaan?', [
        ['I went to a concert. The band was amazing.', 'Ik ging naar een concert. De band was geweldig.'],
        ['I made a long walk in the dunes.', '✗ «Een wandeling maken» is «take a walk» of «go for a walk».'],
        ['I spent the weekend with my family.', 'Ik bracht het weekend door met mijn familie.']]]
    ], end: ['Nice! No Dunglish traps there.', 'Mooi! Geen Dunglish-valkuilen.'] },

    'en-b2-05': { who: 'your manager', turns: [
      ['How’s the website project going?', 'Hoe gaat het websiteproject?', [
        ['We’re a bit behind, but we’ll catch up next week.', 'We lopen wat achter, maar we halen het volgende week in.'],
        ['Good. We’ve sorted out most of the bugs.', 'Goed. We hebben de meeste bugs opgelost.'],
        ['We are a bit behind, but we’ll catch in next week.', '✗ Inhalen is «catch up».']]],
      ['Any problems I should know about?', 'Problemen waar ik van moet weten?', [
        ['The client keeps changing their mind.', 'De klant verandert steeds van gedachten.'],
        ['We ran into an issue with the server.', 'We liepen tegen een probleem met de server aan.'],
        ['We ran against a problem.', '✗ «Tegen een probleem aanlopen» is «run into a problem».']]],
      ['Okay. Can you follow up with them?', 'Oké. Kun je het met ze opvolgen?', [
        ['Sure, I’ll set up a call tomorrow.', 'Tuurlijk, ik plan morgen een call.'],
        ['I’ll reach out to them this afternoon.', 'Ik neem vanmiddag contact met ze op.'],
        ['Sure, I’ll call them up tomorrow back.', '✗ Terugbellen is «call back»: «I’ll call them back».']]]
    ], end: ['Great, keep me posted.', 'Top, houd me op de hoogte.'] },

    'en-b2-06': { who: 'Coach Ray', turns: [
      ['So, what’s your goal this year?', 'Wat is je doel dit jaar?', [
        ['I’ve been trying to get more sleep.', 'Ik probeer al een tijdje meer te slapen.'],
        ['I want to stop checking my phone in bed.', 'Ik wil stoppen met op mijn telefoon kijken in bed.'],
        ['I am trying to sleep more since January.', '✗ Iets wat sinds januari doorloopt: «I’ve been trying since January».']]],
      ['What have you tried so far?', 'Wat heb je tot nu toe geprobeerd?', [
        ['I’ve tried reading instead of scrolling.', 'Ik heb geprobeerd te lezen in plaats van te scrollen.'],
        ['I’ve started going to bed at eleven.', 'Ik ga nu om elf uur naar bed.'],
        ['I tried to read but I stopped to do it.', '✗ «Stop doing» = ermee ophouden. «Stop to do» = stoppen óm iets te doen.']]],
      ['Have you noticed any difference?', 'Merk je verschil?', [
        ['Yes, I’ve been feeling much more rested.', 'Ja, ik voel me veel uitgeruster.'],
        ['A little, but I keep forgetting.', 'Een beetje, maar ik vergeet het steeds.'],
        ['Yes, I feel me more rested.', '✗ «Feel» is in het Engels niet wederkerend: «I feel more rested».']]]
    ], end: ['Small steps. Keep it up!', 'Kleine stapjes. Ga zo door!'] },

    'en-b2-07': { who: 'the spokesperson', turns: [
      ['We have nothing to hide.', 'We hebben niets te verbergen.', [
        ['Then why were the documents deleted?', 'Waarom zijn de documenten dan verwijderd?'],
        ['Can you confirm that the CEO knew about it?', 'Kunt u bevestigen dat de CEO ervan wist?'],
        ['Then why were the documents removed weg?', '✗ Gewoon «deleted» of «removed».']]],
      ['The CEO had no knowledge of it.', 'De CEO wist er niets van.', [
        ['So you deny that he was informed?', 'U ontkent dus dat hij op de hoogte was?'],
        ['Will there be an investigation?', 'Komt er een onderzoek?'],
        ['So you deny that he was informed about it, yes or no, please answer me now!', 'Scherp, maar te agressief voor een interview. Kort en zakelijk werkt beter.']]],
      ['Now, how would you summarize this interview?', 'Hoe zou je dit interview samenvatten?', [
        ['He denied that the CEO had known about it.', 'Hij ontkende dat de CEO ervan had geweten.'],
        ['He promised that there would be an investigation.', 'Hij beloofde dat er een onderzoek zou komen.'],
        ['He denied that the CEO knows about it.', '✗ Indirecte rede: een stap terug in de tijd, «had known».']]]
    ], end: ['No further comment.', 'Verder geen commentaar.'] },

    'en-b2-08': { who: 'the realtor', turns: [
      ['This one in Brooklyn is $2,800, the Queens one is $2,300.', 'Deze in Brooklyn is $2800, die in Queens $2300.', [
        ['The Brooklyn one is way nicer, but it’s much more expensive.', 'Die in Brooklyn is veel mooier, maar ook veel duurder.'],
        ['The more I see, the harder it gets to choose.', 'Hoe meer ik zie, hoe moeilijker het kiezen wordt.'],
        ['How more I see, how harder it is.', '✗ «Hoe… hoe…» is «the more…, the harder…».']]],
      ['What else do you want to know?', 'Wat wil je nog meer weten?', [
        ['What’s the neighborhood like?', 'Hoe is de buurt?'],
        ['Is the landlord responsive?', 'Reageert de huisbaas snel?'],
        ['How is the neighborhood like?', '✗ «What is it like?» of «How is it?», niet allebei.']]],
      ['You’d need to pay first and last month’s rent upfront.', 'Je moet de eerste en laatste maand vooraf betalen.', [
        ['Is there a broker’s fee as well?', 'Is er ook makelaarscourtage?'],
        ['That’s a lot. Is it negotiable?', 'Dat is veel. Valt erover te praten?'],
        ['Must there also be paid a fee?', '✗ Te letterlijk. Zeg «Is there a fee as well?».']]]
    ], end: ['I’ll send you both listings.', 'Ik stuur je beide advertenties.'] },

    'en-b2-09': { who: 'your mentor', turns: [
      ['Where do you see yourself in five years?', 'Waar zie je jezelf over vijf jaar?', [
        ['By then, I’ll have finished my master’s.', 'Tegen die tijd heb ik mijn master afgerond.'],
        ['I’ll be leading my own team, hopefully.', 'Dan leid ik hopelijk mijn eigen team.'],
        ['By then I will finish my master’s.', '✗ Iets wat tegen een moment áf is: «will have finished».']]],
      ['What will you be doing this time next year?', 'Wat ben je volgend jaar om deze tijd aan het doen?', [
        ['I’ll be working in Boston.', 'Dan ben ik in Boston aan het werk.'],
        ['I’ll be studying for my certification.', 'Dan studeer ik voor mijn certificaat.'],
        ['I will work in Boston at that moment.', 'Kan, maar iets wat dan bezig is: «I’ll be working».']]],
      ['What’s your first step?', 'Wat is je eerste stap?', [
        ['I’m meeting with HR next week.', 'Ik heb volgende week een afspraak met HR.'],
        ['I’m going to sign up for a course.', 'Ik ga me inschrijven voor een cursus.'],
        ['I meet HR next week.', 'Kan voor een dienstregeling, maar een afspraak: «I’m meeting HR».']]]
    ], end: ['You’ve got a clear plan. I like it.', 'Je hebt een helder plan. Mooi.'] },

    'en-b2-10': { who: 'customer service', turns: [
      ['How can I help you today?', 'Hoe kan ik u vandaag helpen?', [
        ['I ordered a laptop two weeks ago and it still hasn’t arrived.', 'Ik bestelde twee weken geleden een laptop en hij is nog steeds niet aangekomen.'],
        ['I’m calling about an order that was charged twice.', 'Ik bel over een bestelling die twee keer is afgeschreven.'],
        ['I have ordered a laptop two weeks ago.', '✗ Met «ago» de past simple: «I ordered».']]],
      ['I’m sorry. It seems the package was lost.', 'Het spijt me. Het pakket lijkt kwijt te zijn.', [
        ['I’d appreciate it if you could send a new one right away.', 'Ik zou het waarderen als u meteen een nieuwe stuurt.'],
        ['In that case, I’d like a full refund.', 'Dan wil ik graag mijn volledige geld terug.'],
        ['That is your problem, not mine.', 'Misschien waar, maar te bot. Beleefd en stevig werkt beter.']]],
      ['I can offer you a 10% discount on your next order.', 'Ik kan u 10% korting bieden op uw volgende bestelling.', [
        ['I appreciate that, but I’d rather have my money back.', 'Dank u, maar ik heb liever mijn geld terug.'],
        ['Thanks, but that doesn’t really solve the problem.', 'Dank u, maar dat lost het probleem niet echt op.'],
        ['I’d rather to have my money back.', '✗ Na «I’d rather» geen «to».']]]
    ], end: ['Understood. I’ve processed a full refund.', 'Begrepen. Ik heb uw volledige terugbetaling verwerkt.'] },

    'en-c1-01': { who: 'Coach Dana', turns: [
      ['Let’s start strong. How do you open?', 'Laten we sterk beginnen. Hoe open je?', [
        ['Never before have we had such a successful year.', 'Nog nooit hebben we zo’n succesvol jaar gehad.'],
        ['Rarely does a team pull together like this.', 'Zelden werkt een team zo goed samen.'],
        ['Never before we have had such a year.', '✗ Na een ontkennend begin komt inversie: «Never before have we had».']]],
      ['Good! Now thank the team.', 'Goed! Bedank nu het team.', [
        ['Not only did you hit every target, but you also helped each other.', 'Jullie haalden niet alleen elk doel, jullie hielpen elkaar ook.'],
        ['Without you, none of this would have been possible.', 'Zonder jullie was niets hiervan mogelijk geweest.'],
        ['Not only you hit every target, but…', '✗ Na «Not only» inversie: «Not only did you hit…».']]],
      ['And a strong closing line?', 'En een sterke slotzin?', [
        ['Only by working together can we keep this up.', 'Alleen door samen te werken kunnen we dit volhouden.'],
        ['So here’s to an even better year!', 'Dus op een nog beter jaar!'],
        ['Only together we can keep this up.', '✗ «Only by…» gevolgd door inversie: «can we».']]]
    ], end: ['That’s a speech people will remember.', 'Dat is een toespraak die mensen onthouden.'] },

    'en-c1-02': { who: 'Jordan', turns: [
      ['You never sent me the report!', 'Je hebt me het rapport nooit gestuurd!', [
        ['I did send it. I sent it on Monday.', 'Ik heb het wel gestuurd. Maandag.'],
        ['I did email it, but maybe it ended up in spam.', 'Ik heb het wel gemaild, maar misschien zit het in je spam.'],
        ['I sent it really. On Monday.', 'Begrijpelijk, maar emfatisch «did» is natuurlijker: «I did send it».']]],
      ['Well, I needed the final version.', 'Nou, ik had de definitieve versie nodig.', [
        ['What I sent you was the final version.', 'Wat ik je stuurde wás de definitieve versie.'],
        ['It was the final version that I sent.', 'Het was juist de definitieve versie die ik stuurde.'],
        ['That what I sent was the final version.', '✗ Cleft sentence: «What I sent you was…».']]],
      ['Oh. Then what’s missing?', 'O. Wat ontbreekt er dan?', [
        ['What we need now is the budget from finance.', 'Wat we nu nodig hebben is het budget van finance.'],
        ['It’s the appendix that’s missing.', 'Het is de bijlage die ontbreekt.'],
        ['What we need now are the budget.', '✗ «The budget» is enkelvoud: «What we need now is…».']]]
    ], end: ['My bad. Thanks for clearing that up.', 'Mijn fout. Bedankt voor de uitleg.'] },

    'en-c1-03': { who: 'Taylor', turns: [
      ['So, be honest. How was my presentation?', 'Wees eerlijk. Hoe was mijn presentatie?', [
        ['Overall, really strong. The opening grabbed everyone.', 'Over het geheel heel sterk. De opening greep iedereen.'],
        ['I loved the visuals. There were a couple of things I’d tweak.', 'De beelden waren top. Een paar dingen zou ik bijschaven.'],
        ['It was too long and boring.', 'Eerlijk, maar te bot voor Amerikaanse collega’s. Begin positief.']]],
      ['What would you change?', 'Wat zou jij veranderen?', [
        ['You might want to cut a few slides in the middle.', 'Je zou een paar dia’s in het midden kunnen schrappen.'],
        ['It might be worth slowing down a little.', 'Het is misschien de moeite waard iets langzamer te gaan.'],
        ['You must cut slides.', 'Begrijpelijk, maar klinkt als een bevel. Gebruik «You might want to…».']]],
      ['Thanks. Anything else?', 'Dank je. Nog iets?', [
        ['Just that the ending could be a bit stronger.', 'Alleen dat het slot iets sterker kan.'],
        ['No, honestly, great job.', 'Nee, echt, goed gedaan.'],
        ['The ending was not so good, to be honest.', 'Klopt misschien, maar Amerikanen verzachten: «could be a bit stronger».']]]
    ], end: ['That’s super helpful. Thanks!', 'Heel nuttig. Dank je!'] },

    'en-c1-04': { who: 'the editor', turns: [
      ['Let’s make your sentences sound natural. How was your week?', 'Laten we je zinnen natuurlijk maken. Hoe was je week?', [
        ['I made a lot of progress on my project.', 'Ik boekte veel vooruitgang met mijn project.'],
        ['I had a lot on my plate.', 'Ik had veel op mijn bord.'],
        ['I did a lot of progress.', '✗ Collocatie: «make progress», niet «do».']]],
      ['Did you take any big decisions?', 'Heb je grote beslissingen genomen?', [
        ['Yes, I made a big decision about my career.', 'Ja, ik nam een grote beslissing over mijn carrière.'],
        ['Not really. I’m still weighing my options.', 'Niet echt. Ik weeg mijn opties nog af.'],
        ['Yes, I took a big decision.', 'Kan in het Brits. In het Amerikaans: «make a decision».']]],
      ['How do you relax?', 'Hoe ontspan je?', [
        ['I take a long walk and do some yoga.', 'Ik maak een lange wandeling en doe wat yoga.'],
        ['I usually do the dishes while I listen to a podcast.', 'Ik doe meestal de afwas met een podcast aan.'],
        ['I make some yoga.', '✗ Collocatie: «do yoga».']]]
    ], end: ['Much better. That sounds native.', 'Veel beter. Dat klinkt als een moedertaalspreker.'] },

    'en-c1-05': { who: 'your team lead', turns: [
      ['Okay team, let’s get the ball rolling on the new app.', 'Oké team, laten we beginnen aan de nieuwe app.', [
        ['Sounds good. What’s the timeline?', 'Klinkt goed. Wat is de planning?'],
        ['I’m on board. Who’s taking the lead?', 'Ik doe mee. Wie neemt de leiding?'],
        ['Which ball?', '✗ «Get the ball rolling» betekent «van start gaan», er is geen bal.']]],
      ['We’re on a tight budget, so let’s not reinvent the wheel.', 'We hebben een krap budget, dus laten we het wiel niet opnieuw uitvinden.', [
        ['Good point. We could reuse our old code.', 'Goed punt. We kunnen onze oude code hergebruiken.'],
        ['Agreed. Let’s keep it simple.', 'Eens. Laten we het simpel houden.'],
        ['Agreed, let’s not invent the bicycle again.', '✗ Het idioom is «reinvent the wheel».']]],
      ['Great. Let’s touch base on Friday.', 'Top. Laten we vrijdag even afstemmen.', [
        ['Sounds good. I’ll touch base with design before then.', 'Prima. Ik stem daarvoor af met design.'],
        ['Works for me.', 'Prima voor mij.'],
        ['Okay, where is the base?', '✗ «Touch base» betekent «even afstemmen».']]]
    ], end: ['Perfect. Let’s hit the ground running.', 'Perfect. Laten we vliegend van start gaan.'] },

    'en-c1-06': { who: 'the editor', turns: [
      ['«Because I was tired, I went home.» Can you make that shorter?', '«Omdat ik moe was, ging ik naar huis.» Kun je dat korter maken?', [
        ['Feeling tired, I went home.', 'Moe als ik was, ging ik naar huis.'],
        ['Being tired, I went home early.', 'Omdat ik moe was, ging ik vroeg naar huis.'],
        ['Tired being, I went home.', '✗ Volgorde: «Being tired» of «Feeling tired».']]],
      ['«After she had finished the report, she left.»', '«Nadat ze het rapport af had, vertrok ze.»', [
        ['Having finished the report, she left.', 'Toen ze het rapport af had, vertrok ze.'],
        ['After finishing the report, she left.', 'Na het afronden van het rapport vertrok ze.'],
        ['Finished the report, she left.', '✗ Voltooid: «Having finished».']]],
      ['Careful! What’s wrong with «Walking home, the rain started»?', 'Pas op! Wat is er mis met «Walking home, the rain started»?', [
        ['It sounds like the rain was walking home.', 'Het klinkt alsof de regen naar huis liep.'],
        ['It should be «Walking home, I got caught in the rain».', 'Het moet zijn «Walking home, I got caught in the rain».'],
        ['Nothing, it’s fine.', '✗ Een «dangling participle»: het onderwerp moet degene zijn die loopt.']]]
    ], end: ['Exactly. Tight and elegant.', 'Precies. Strak en elegant.'] },

    'en-c1-07': { who: 'Professor Hayes', turns: [
      ['Tell me about your research.', 'Vertel me over je onderzoek.', [
        ['I’m researching how social media affects sleep.', 'Ik onderzoek hoe sociale media de slaap beïnvloeden.'],
        ['My research focuses on climate policy.', 'Mijn onderzoek richt zich op klimaatbeleid.'],
        ['I’m doing a research on social media.', '✗ «Research» is ontelbaar: geen «a». Zeg «doing research».']]],
      ['What kind of data will you use?', 'Wat voor data gebruik je?', [
        ['I’ll gather information from surveys.', 'Ik verzamel informatie via enquêtes.'],
        ['Mostly interviews and some existing data.', 'Vooral interviews en wat bestaande data.'],
        ['I’ll gather informations from surveys.', '✗ Uitzondering: «information» heeft geen meervoud.']]],
      ['Any advice you’d like from me?', 'Wil je nog advies van me?', [
        ['Yes, any advice on the methodology would help.', 'Ja, advies over de methode zou helpen.'],
        ['Could you give me some feedback on my draft?', 'Kunt u feedback geven op mijn concept?'],
        ['Yes, can you give me an advice?', '✗ «Advice» is ontelbaar: «some advice» of «a piece of advice».']]]
    ], end: ['Send me your draft by Monday.', 'Stuur me je concept voor maandag.'] },

    'en-c1-08': { who: 'Dr. Kim', turns: [
      ['You claim remote work increases productivity. Prove it.', 'Je beweert dat thuiswerken de productiviteit verhoogt. Bewijs het.', [
        ['Several studies suggest that remote workers tend to be more productive.', 'Meerdere studies wijzen erop dat thuiswerkers vaak productiever zijn.'],
        ['The evidence seems to indicate a modest increase.', 'Het bewijs lijkt op een bescheiden stijging te wijzen.'],
        ['It is a fact that everybody works better at home.', 'Te stellig voor een academisch gesprek. Gebruik voorzichtige taal: «suggest», «tend to».']]],
      ['But what about collaboration?', 'Maar hoe zit het met samenwerking?', [
        ['That’s a fair point. Collaboration may suffer to some extent.', 'Terecht punt. Samenwerking kan er tot op zekere hoogte onder lijden.'],
        ['Admittedly, the data on teamwork is less clear.', 'Toegegeven, de data over teamwerk zijn minder duidelijk.'],
        ['No, that’s not true.', 'Te bot. Erken eerst het punt: «That’s a fair point, but…».']]],
      ['So what’s your conclusion?', 'Wat is dan je conclusie?', [
        ['On balance, a hybrid model appears to work best.', 'Alles afwegend lijkt een hybride model het best te werken.'],
        ['It would seem that both sides have merit.', 'Het lijkt erop dat beide kanten iets hebben.'],
        ['On balance, a hybrid model works best for sure.', '✗ «For sure» botst met de voorzichtige toon. Zeg «appears to work best».']]]
    ], end: ['A well-reasoned position.', 'Een goed beargumenteerd standpunt.'] },

    'en-c1-09': { who: 'Coach Dana', turns: [
      ['You have 30 seconds. Pitch me your idea.', 'Je hebt 30 seconden. Pitch je idee.', [
        ['Imagine never forgetting a word again. That’s what our app does.', 'Stel je voor dat je nooit meer een woord vergeet. Dat doet onze app.'],
        ['Every year, millions of people give up on learning a language. We want to change that.', 'Elk jaar geven miljoenen mensen het leren van een taal op. Dat willen wij veranderen.'],
        ['Hello, my name is {me} and I will now tell you about my app.', 'Klopt, maar zwak begin. Begin met een haakje: een vraag of een probleem.']]],
      ['Okay. Why should I care?', 'Oké. Waarom zou het me iets kunnen schelen?', [
        ['Because our users learn twice as fast.', 'Omdat onze gebruikers twee keer zo snel leren.'],
        ['Because it’s fun, so people actually stick with it.', 'Omdat het leuk is, dus mensen houden het echt vol.'],
        ['Because it is very nice and handy.', '✗ Vaag en Dunglish («handy»). Geef een concreet voordeel.']]],
      ['And what do you need from me?', 'En wat heb je van mij nodig?', [
        ['We’re looking for $200,000 to launch in the US.', 'We zoeken $200.000 om in de VS te lanceren.'],
        ['Your feedback, and ideally an introduction to investors.', 'Je feedback, en het liefst een introductie bij investeerders.'],
        ['Euhm, money maybe?', 'Te onzeker. Noem een concreet bedrag of verzoek.']]]
    ], end: ['Much sharper. Now do it again, slower.', 'Veel scherper. Nu nog een keer, langzamer.'] },

    'en-c1-10': { who: 'the chair', turns: [
      ['The board will now hear your recommendation.', 'De raad hoort nu uw aanbeveling.', [
        ['Thank you. We recommend that the company expand into Canada.', 'Dank u. Wij bevelen aan dat het bedrijf uitbreidt naar Canada.'],
        ['I would propose that we postpone the launch until spring.', 'Ik stel voor dat we de lancering uitstellen tot het voorjaar.'],
        ['We recommend that the company expands to Canada.', 'Kan in het Brits, maar formeel Amerikaans gebruikt de basisvorm: «that the company expand».']]],
      ['Some members are concerned about the cost.', 'Sommige leden maken zich zorgen over de kosten.', [
        ['I understand the concern. However, the long-term gains outweigh the costs.', 'Ik begrijp de zorg. De voordelen op lange termijn wegen echter zwaarder.'],
        ['That’s a valid concern, which is why we suggest a phased approach.', 'Terechte zorg, en daarom stellen we een gefaseerde aanpak voor.'],
        ['That is not a problem, trust me.', 'Te informeel voor een raad van bestuur. Erken de zorg en onderbouw.']]],
      ['Shall we put it to a vote?', 'Zullen we stemmen?', [
        ['I’d be grateful if you could.', 'Ik zou het op prijs stellen.'],
        ['Yes, thank you, Madam Chair.', 'Ja, dank u, mevrouw de voorzitter.'],
        ['Yes, let’s go!', 'Te informeel in deze setting.']]]
    ], end: ['The motion is carried.', 'Het voorstel is aangenomen.'] },

    'en-c2-01': { who: 'Morgan', turns: [
      ['Let’s write Jake’s review. He misses deadlines a lot.', 'Laten we Jakes beoordeling schrijven. Hij mist vaak deadlines.', [
        ['How about: «Jake would benefit from improving his time management.»', 'Wat dacht je van: «Jake zou baat hebben bij beter tijdmanagement.»'],
        ['«Meeting deadlines consistently is an area for growth.»', '«Consequent deadlines halen is een groeipunt.»'],
        ['«Jake is lazy and always late.»', 'Misschien eerlijk, maar ongepast in een beoordeling. Beschrijf gedrag, geen karakter.']]],
      ['But he’s also really creative.', 'Maar hij is ook heel creatief.', [
        ['«Jake consistently brings fresh ideas to the team.»', '«Jake brengt steeds nieuwe ideeën in het team.»'],
        ['«His creativity has been invaluable on several projects.»', '«Zijn creativiteit was bij meerdere projecten onbetaalbaar.»'],
        ['«His creativity has been worthless.»', '✗ Pas op: «invaluable» = onbetaalbaar, «worthless» = waardeloos.']]],
      ['How should we end it?', 'Hoe sluiten we af?', [
        ['«We look forward to supporting Jake’s continued growth.»', '«We kijken ernaar uit Jakes verdere groei te ondersteunen.»'],
        ['«With clearer priorities, Jake has the potential to excel.»', '«Met duidelijkere prioriteiten kan Jake uitblinken.»'],
        ['«We hope Jake will finally do better.»', 'Het woord «finally» klinkt verwijtend. Houd het positief.']]]
    ], end: ['Honest, but kind. Perfect.', 'Eerlijk, maar vriendelijk. Perfect.'] },

    'en-c2-02': { who: 'Sam', turns: [
      ['Man, this project is a total dumpster fire.', 'Man, dit project is één grote puinhoop.', [
        ['Tell me about it. We’re way behind.', 'Zeg dat wel. We lopen ver achter.'],
        ['Yeah, it’s gone south pretty fast.', 'Ja, het is snel misgegaan.'],
        ['Oh no, is there a real fire?', '✗ «Dumpster fire» betekent een totale chaos, geen echte brand.']]],
      ['The boss wants it done by Friday. Talk about moving the goalposts.', 'De baas wil het vrijdag af. Praat over de regels tijdens het spel veranderen.', [
        ['Seriously. We’ll have to pull an all-nighter.', 'Serieus. We zullen een nachtje door moeten halen.'],
        ['Ugh. Let’s just bite the bullet and get it done.', 'Bah. Laten we gewoon door de zure appel heen bijten.'],
        ['Let’s bite in the sour apple.', '✗ Het Amerikaanse idioom is «bite the bullet».']]],
      ['Lunch first, though?', 'Eerst lunch, toch?', [
        ['Absolutely. I’m starving.', 'Absoluut. Ik verga van de honger.'],
        ['Sure, my treat.', 'Tuurlijk, ik trakteer.'],
        ['Sure, I’m hungry like a wolf.', 'Begrijpelijk, maar ongebruikelijk. Zeg «I’m starving».']]]
    ], end: ['Let’s roll.', 'Kom, we gaan.'] },

    'en-c2-03': { who: 'Pat', turns: [
      ['It’s pouring rain. Great day for a picnic, huh?', 'Het giet. Mooie dag voor een picknick, hè?', [
        ['Oh, absolutely. Perfect weather.', 'O, absoluut. Perfect weer.'],
        ['Yeah, I brought my sunscreen and everything.', 'Ja, ik heb zelfs zonnebrand meegenomen.'],
        ['No, it is raining, so it’s not a good day.', '✗ Pat is sarcastisch. Speel mee of lach erom.']]],
      ['I spilled coffee on my laptop. It’s a bit wet.', 'Ik heb koffie over mijn laptop gegooid. Hij is een tikje nat.', [
        ['«A bit»? It’s practically a swimming pool.', '«Een tikje»? Het is praktisch een zwembad.'],
        ['That’s one way to start a Monday.', 'Ook een manier om de maandag te beginnen.'],
        ['A bit wet is not so bad.', '✗ «A bit wet» is een understatement: het is juist erg.']]],
      ['Want to join me for the 7 AM meeting tomorrow?', 'Ga je morgen mee naar de vergadering van 7 uur?', [
        ['Can’t wait. Best part of my week.', 'Kan niet wachten. Hoogtepunt van mijn week.'],
        ['Oh, I wouldn’t miss it for the world.', 'O, voor geen goud zou ik het missen.'],
        ['Yes, I am very excited about it.', 'Kan, maar zonder ironie klinkt het hier vreemd serieus.']]]
    ], end: ['Ha! You’re getting the hang of this.', 'Ha! Je krijgt het door.'] },

    'en-c2-04': { who: 'Cody', turns: [
      ['Wanna grab tacos tonight?', 'Zin om vanavond taco’s te halen?', [
        ['I’m down. What time?', 'Ik doe mee. Hoe laat?'],
        ['Sounds good to me.', 'Prima.'],
        ['Yes, I would like to come with you to get tacos.', 'Klopt, maar veel te lang. Kort en losjes: «I’m down».']]],
      ['Seven-ish? You driving?', 'Rond zevenen? Rij jij?', [
        ['Sure, I can drive.', 'Tuurlijk, ik rij.'],
        ['Can’t, my car’s in the shop.', 'Kan niet, mijn auto staat in de garage.'],
        ['Yes, I am driving.', 'Kan, maar Amerikanen zeggen kort «Sure» of «Yep».']]],
      ['Cool. Wanna invite Ashley too?', 'Top. Zullen we Ashley ook vragen?', [
        ['Totally. I’ll text her.', 'Zeker. Ik app haar.'],
        ['Sure, the more the merrier.', 'Tuurlijk, hoe meer zielen hoe meer vreugd.'],
        ['Sure, I will send her a message on WhatsApp.', 'Kan, maar in de VS zeg je meestal «I’ll text her».']]]
    ], end: ['Sweet, see ya at seven.', 'Top, tot zeven uur.'] },

    'en-c2-05': { who: 'Coach Alex', turns: [
      ['Investors hear a hundred pitches a day. What’s your hook?', 'Investeerders horen honderd pitches per dag. Wat is je haakje?', [
        ['We’ve cut onboarding time by 60 percent.', 'We hebben de inwerktijd met 60 procent verlaagd.'],
        ['Our platform is the only one built for small clinics.', 'Ons platform is het enige dat voor kleine klinieken is gebouwd.'],
        ['Our product is very innovative and unique.', 'Klinkt vaag. Investeerders willen concrete cijfers.']]],
      ['What’s your business model?', 'Wat is je verdienmodel?', [
        ['We charge a monthly subscription per user.', 'We rekenen een maandabonnement per gebruiker.'],
        ['It’s a freemium model with paid upgrades.', 'Het is een freemiummodel met betaalde upgrades.'],
        ['We earn money with subscriptions and so.', '✗ «And so» klinkt onaf. Wees precies.']]],
      ['Why you and not a big company?', 'Waarom jullie en niet een groot bedrijf?', [
        ['Because we’re small enough to move fast.', 'Omdat we klein genoeg zijn om snel te schakelen.'],
        ['Our team has spent ten years in this industry.', 'Ons team zit al tien jaar in deze branche.'],
        ['Our team is in this industry since ten years.', '✗ Typische fout: «has been in this industry for ten years».']]]
    ], end: ['Now that’s a pitch I’d invest in.', 'Dat is een pitch waar ik in zou investeren.'] },

    'en-c2-06': { who: 'Jamie', turns: [
      ['So, how long are you in Boston already?', 'Hoe lang ben je al in Boston?', [
        ['I’ve been here for about six months.', 'Ik ben hier ongeveer zes maanden.'],
        ['Since June, so almost half a year.', 'Sinds juni, dus bijna een half jaar.'],
        ['I am here since six months.', '✗ Typische Nederlandse fout: «I’ve been here for six months».']]],
      ['And how’s the job?', 'En hoe is de baan?', [
        ['It’s going really well. I’m learning a lot.', 'Het gaat echt goed. Ik leer veel.'],
        ['Busy, but I like the people.', 'Druk, maar de mensen zijn leuk.'],
        ['It’s going good, I learn a lot of new things every day.', 'Begrijpelijk, maar iets wat nu bezig is: «I’m learning a lot».']]],
      ['Do you miss home?', 'Mis je thuis?', [
        ['Sometimes. I miss biking everywhere.', 'Soms. Ik mis het overal fietsen.'],
        ['Mostly I miss my family.', 'Vooral mijn familie.'],
        ['Sometimes. I miss to bike everywhere.', '✗ Na «miss» een -ing-vorm: «I miss biking».']]]
    ], end: ['Your English is flawless, honestly.', 'Je Engels is echt foutloos.'] },

    'en-c2-07': { who: 'the editor', turns: [
      ['Your sentence: «The report, that we wrote last week is ready.» Fix it.', 'Je zin: «The report, that we wrote last week is ready.» Verbeter hem.', [
        ['The report that we wrote last week is ready.', 'Het rapport dat we vorige week schreven is klaar.'],
        ['The report, which we wrote last week, is ready.', 'Het rapport, dat we vorige week schreven, is klaar.'],
        ['The report, that we wrote last week, is ready.', '✗ Uitzondering in het Amerikaans: na een komma «which», niet «that».']]],
      ['Now give this rhythm: «We worked hard. We failed. We tried again.»', 'Geef dit ritme: «We werkten hard. We faalden. We probeerden het opnieuw.»', [
        ['We worked hard, we failed, and we tried again.', 'We werkten hard, faalden en probeerden het opnieuw.'],
        ['We worked hard. We failed. And then — we tried again.', 'We werkten hard. We faalden. En toen probeerden we het opnieuw.'],
        ['We worked hard we failed and we tried again.', '✗ Een run-on zonder leestekens. Gebruik komma’s of punten.']]],
      ['Last one: «Its a big deal for it’s team.»', 'Laatste: «Its a big deal for it’s team.»', [
        ['It’s a big deal for its team.', 'Het is een big deal voor het team.'],
        ['That’s backwards: «it’s» means «it is», and «its» shows possession.', 'Andersom: «it’s» = «it is», «its» = bezit.'],
        ['Its a big deal for its team.', '✗ «Het is» wordt «It’s», met apostrof.']]]
    ], end: ['Clean, tight copy. Well done.', 'Schone, strakke tekst. Goed gedaan.'] },

    'en-c2-08': { who: 'Tyler', turns: [
      ['Dude, how’s it going?', 'Man, hoe gaat het?', [
        ['Not bad, man. You?', 'Niet slecht, man. Jij?'],
        ['Pretty good! Just chilling.', 'Best goed! Gewoon aan het chillen.'],
        ['I am fine, thank you. And how are you?', 'Correct, maar te formeel voor een vriend. Houd het los.']]],
      ['Wanna hit the beach later?', 'Zin om straks naar het strand te gaan?', [
        ['For sure. What time are you thinking?', 'Zeker. Hoe laat dacht je?'],
        ['I’m in. Let me grab my board.', 'Ik doe mee. Even mijn board pakken.'],
        ['Yes, that would be very pleasant.', 'Klopt, maar klinkt stijf. Zeg «For sure» of «I’m in».']]],
      ['Traffic on the 405 is gonna be brutal though.', 'Het verkeer op de 405 wordt wel bruut.', [
        ['Ugh, tell me about it. Let’s leave early.', 'Ugh, zeg dat wel. Laten we vroeg gaan.'],
        ['Let’s just take Lincoln instead.', 'Laten we Lincoln nemen.'],
        ['Brutal? Is it dangerous?', '✗ «Brutal» betekent hier «verschrikkelijk druk», niet gevaarlijk.']]]
    ], end: ['Sweet. Pick you up at two.', 'Top. Ik haal je om twee uur op.'] },

    'en-c2-09': { who: 'the buyer', turns: [
      ['Your price is 15 percent above your competitors.', 'Uw prijs ligt 15 procent boven die van de concurrentie.', [
        ['I understand. That reflects our quality and support.', 'Ik begrijp het. Dat weerspiegelt onze kwaliteit en service.'],
        ['That’s fair, but our failure rate is much lower.', 'Terecht, maar ons uitvalpercentage is veel lager.'],
        ['Then go to the competitors.', 'Te bot. Je verliest de deal.']]],
      ['Could you do 10 percent off?', 'Kunt u 10 procent korting geven?', [
        ['We could go to 5 percent if you sign a two-year contract.', 'We kunnen naar 5 procent als u voor twee jaar tekent.'],
        ['That would be difficult, but let’s see what we can do.', 'Dat wordt lastig, maar laten we kijken wat we kunnen doen.'],
        ['No, that is not possible.', 'Te gesloten. Doe een tegenvoorstel.']]],
      ['Five percent and free shipping, and we have a deal.', 'Vijf procent en gratis verzending, dan hebben we een deal.', [
        ['That works for us. I’ll draw up the contract.', 'Dat werkt voor ons. Ik stel het contract op.'],
        ['Deal. Looking forward to working with you.', 'Deal. Ik kijk uit naar de samenwerking.'],
        ['Okay, I will make the contract ready.', '✗ Dunglish. Zeg «I’ll draw up the contract» of «I’ll prepare the contract».']]]
    ], end: ['Pleasure doing business with you.', 'Prettig zaken met u te doen.'] },

    'en-c2-10': { who: 'Miss Dottie', turns: [
      ['Well, bless your heart, you came all the way from Holland?', 'Ach, lieverd, je bent helemaal uit Nederland gekomen?', [
        ['Yes, ma’am! I’m road-tripping through the South.', 'Ja, mevrouw! Ik maak een roadtrip door het Zuiden.'],
        ['I sure did. Y’all are so friendly here.', 'Zeker. Jullie zijn hier zo vriendelijk.'],
        ['Why do you bless my heart? Is something wrong?', '✗ «Bless your heart» is hier gewoon hartelijk. (Soms is het spottend, afhankelijk van de toon.)']]],
      ['Y’all hungry? I’m fixin’ to make some biscuits.', 'Hebben jullie honger? Ik sta op het punt biscuits te maken.', [
        ['That sounds amazing, thank you!', 'Dat klinkt geweldig, dank u!'],
        ['I’d love some. What are biscuits here, exactly?', 'Graag. Wat zijn biscuits hier precies?'],
        ['What do you need to fix?', '✗ «Fixin’ to» is Zuidelijk voor «van plan zijn», er is niets kapot.']]],
      ['You’re sweeter than sweet tea, honey.', 'Je bent zoeter dan zoete ijsthee, schat.', [
        ['Well, now I’m blushing!', 'Nou, nu bloos ik!'],
        ['Then I’d better have a glass to compare.', 'Dan moet ik toch een glas proberen om te vergelijken.'],
        ['Thank you, but I don’t drink tea with sugar.', 'Klopt misschien, maar het is een compliment. Grap mee!']]]
    ], end: ['Ha! You’re alright, sugar. Come back anytime.', 'Ha! Jij bent oké, schat. Kom maar terug wanneer je wilt.'] }
  });
})(window.SPT);
