/* 🎬 Tweede ronde vragen bij de videoverhalen: over HET HELE VERHAAL, niet over één stukje.
   Mark (2026-12-30): verhalen mogen terugkomen, maar dan met andere vragen, «zodat ik niet getest word op het onthouden
   van de antwoorden, maar weer opnieuw op de proef gesteld word». En: «bij herhalingen ga ik misschien het hele verhaal
   begrijpen in plaats van delen». Daarom groeien de vragen mee (js/verhaal.js questionSet):
   - 1e keer: de vragen uit content/videoverhalen.js (q: losse stukjes, met «Luister dit stukje»);
   - 2e keer: deze vragen (waarom, hoe het afloopt, wat de grap is) + «Welke zin hoorde je?» (automatisch, Spaans);
   - daarna: een wisselende mix van alle soorten.
   S.VERHALEN_Q2[taal][id] = [{ q, o }]; o[0] is goed (de app husselt). Cursussen met Spaanse uitleg (en, nl): ook qes/oes.
   Antwoorden alleen uit wat er in het verhaal gebeurt. */
(function (S) {
  'use strict';
  S.VERHALEN_Q2 = {
    es: {
      mercado: [
        { q: 'Waarvoor doet Ana boodschappen?', o: ['Voor het verjaardagsfeest van haar broer', 'Voor een picknick met vrienden', 'Voor haar eigen verjaardag'] },
        { q: 'Waarom geeft Tío Beto iets gratis?', o: ['Omdat Ana’s broer jarig is', 'Omdat Ana een vaste klant is', 'Omdat de limoenen bijna over datum zijn'] },
        { q: 'Hoe loopt het verhaal af?', o: ['Thuis merkt Ana dat ze iets vergeten is', 'Ana krijgt te weinig wisselgeld', 'Tío Beto heeft geen avocado’s meer'] }
      ],
      familia: [
        { q: 'Wat doet Sofía in dit verhaal?', o: ['Ze bekijkt foto’s van Daniels familie', 'Ze kookt samen met Daniel', 'Ze zoekt de hond van Daniel'] },
        { q: 'Wat is er grappig aan de hond?', o: ['Hij is wit maar heet Chocolate', 'Hij eet graag chocola', 'Hij is bang voor katten'] },
        { q: 'Hoe eindigt het gesprek?', o: ['Daniel nodigt Sofía uit om zondag te komen eten', 'Sofía nodigt Daniel uit in haar restaurant', 'Ze gaan samen naar oma Carmen'] }
      ],
      llaves: [
        { q: 'Wat is het probleem in dit verhaal?', o: ['Lucía kan haar sleutels niet vinden', 'Lucía heeft zich verslapen', 'Andrés is zijn jas kwijt'] },
        { q: 'Hoe helpt Andrés?', o: ['Hij laat haar terugdenken aan wat ze gisteravond deed', 'Hij belt de taxichauffeur', 'Hij geeft haar zijn eigen sleutels'] },
        { q: 'Waarom hoeft Lucía zich aan het eind geen zorgen te maken?', o: ['Ze heeft nog tijd, het werk begint pas om negen uur', 'Andrés brengt haar met de auto', 'Haar baas is vandaag vrij'] }
      ],
      museo: [
        { q: 'Waarom gaan Sofía en Mateo niet naar het museum?', o: ['Het is vandaag gesloten', 'Ze kunnen het niet vinden', 'Het is te duur'] },
        { q: 'Wat gaan ze in plaats daarvan doen?', o: ['De berg Monserrate op', 'Naar een ander museum', 'Op een terras zitten'] },
        { q: 'Hoe helpt de verkoopster?', o: ['Ze wijst de weg, geeft tips én verkoopt Sofía iets', 'Ze brengt hen naar het museum', 'Ze belt het museum voor hen'] }
      ],
      uyuni: [
        { q: 'Waar praten Camila en Wara vooral over?', o: ['De voorbereiding van de tocht naar de zoutvlakte', 'Camila’s reis vanuit Santiago', 'Het eten in Bolivia'] },
        { q: 'Waarom is vroeg opstaan de moeite waard volgens Wara?', o: ['De zoutvlakte lijkt dan een enorme spiegel', 'Dan is het nog niet druk met toeristen', 'Dan is het niet zo koud'] },
        { q: 'Hoe reageert Camila op het hotel aan het eind?', o: ['Ze kan bijna niet geloven dat het van zout is', 'Ze vindt het te duur', 'Ze wil er liever niet ontbijten'] }
      ],
      entrevista: [
        { q: 'Wat voor indruk maakt Daniel in het sollicitatiegesprek?', o: ['Rustig en eerlijk, ook over zijn zwakke punt', 'Zenuwachtig en onvoorbereid', 'Arrogant, hij weet alles beter'] },
        { q: 'Wat vindt de interviewster van Daniels antwoorden?', o: ['Ze is tevreden', 'Ze twijfelt over zijn ervaring', 'Ze vindt zijn Engels te slecht'] },
        { q: 'Waarom past het werkrooster goed bij Daniel?', o: ['Hij kan ’s ochtends Engelse les blijven volgen', 'Hij wil ’s avonds vrij zijn', 'Hij woont vlak bij het hotel'] }
      ],
      taqueria: [
        { q: 'Waarom gaat Sofía naar de taquería?', o: ['Ze heeft veel honger', 'Ze heeft er afgesproken met een vriendin', 'Ze werkt er'] },
        { q: 'Wat leert Sofía in dit verhaal?', o: ['De groene salsa is veel pittiger dan ze dacht', 'Taco’s zonder ui zijn lekkerder', 'Horchata is niet zo zoet'] },
        { q: 'Waarom betaalt ze voor twee horchata’s?', o: ['Ze bestelde er nog een na de pittige salsa', 'Ze trakteerde de ober', 'De eerste viel om'] }
      ],
      playa: [
        { q: 'Wat is het plan van Juliana en Mateo?', o: ['Een dagje strand op een eiland', 'Een boottocht langs de kust', 'Vissen op zee'] },
        { q: 'Waarom grapt Mateo over zijn pet?', o: ['Hij heeft geen haar tegen de zon', 'Hij is zijn pet altijd kwijt', 'Zijn pet is veel te groot'] },
        { q: 'Waarom moeten ze om vier uur terug?', o: ['Anders missen ze de laatste boot', 'Dan gaat het regenen', 'Dan sluit het strand'] }
      ],
      abuela: [
        { q: 'Wat voor dag is het voor Abuela Lupe?', o: ['Een groot feest met de hele familie', 'Een rustige dag met alleen Paola', 'Een dag waarop ze moet koken voor een bruiloft'] },
        { q: 'Hoe voelt Paola zich over het feest?', o: ['Ze heeft er zin in, vooral in de mariachi', 'Ze vindt het te druk', 'Ze is verdrietig dat haar moeder niet komt'] },
        { q: 'Wat hebben Paola en haar moeder gedaan voor oma?', o: ['Paola bracht bloemen, haar moeder bakte een taart', 'Ze hebben samen mole gemaakt', 'Ze hebben een mariachi betaald'] }
      ],
      'chicken-bus': [
        { q: 'Hoe vond Andrea de busreis?', o: ['Een avontuur, leuk maar vermoeiend', 'Saai en veel te duur', 'Eng, ze wil nooit meer met de bus'] },
        { q: 'Waarom nam Andrea de bus en niet de shuttle?', o: ['De bus was veel goedkoper', 'De shuttle was vol', 'Carlos raadde de bus aan'] },
        { q: 'Wat besluit Andrea aan het eind?', o: ['De volgende keer neemt ze de shuttle', 'Ze gaat morgen weer met de bus', 'Ze blijft langer in Antigua'] }
      ],
      'perro-rambla': [
        { q: 'Waarom nam Catalina gisteren de telefoon niet op?', o: ['Ze was bezig met een verdwaalde hond', 'Haar telefoon was leeg', 'Ze zat in de bioscoop'] },
        { q: 'Hoe vond Catalina de eigenaar?', o: ['Via het nummer op de halsband', 'Via een bericht op internet', 'Ze zag de jongen in het park'] },
        { q: 'Hoe loopt het verhaal af?', o: ['Goed: de hond is terug en Catalina krijgt een bedankje', 'De eigenaar komt nooit opdagen', 'Catalina houdt de hond zelf'] }
      ],
      consultorio: [
        { q: 'Waardoor is Daniel waarschijnlijk ziek geworden?', o: ['Door eten op straat en kraanwater', 'Door te weinig slaap', 'Door de kou bij het concert'] },
        { q: 'Hoe ernstig is het volgens de dokter?', o: ['Niet ernstig, met pillen en rust gaat het over', 'Heel ernstig, hij moet naar het ziekenhuis', 'Ze weet het niet, hij moet bloed laten prikken'] },
        { q: 'Wat vindt Daniel het lastigst aan het advies?', o: ['Een week geen pittig eten', 'Veel water drinken', 'Drie keer per dag pillen'] }
      ],
      mudanza: [
        { q: 'Voor welke keuze staat Lucía?', o: ['Wel of niet verhuizen voor een nieuwe baan', 'Wel of niet trouwen', 'Wel of niet stoppen met werken'] },
        { q: 'Wat vindt Andrés dat ze moet doen?', o: ['De baan aannemen', 'In Lima blijven bij haar moeder', 'Eerst een jaar wachten'] },
        { q: 'Wat doet Lucía voordat ze beslist?', o: ['Ze gaat eerst met haar moeder praten', 'Ze gaat eerst kijken in Arequipa', 'Ze vraagt meer salaris'] }
      ],
      volcan: [
        { q: 'Wat voor gids is Norlan?', o: ['Eerlijk en voorzichtig, veiligheid gaat voor', 'Haastig, hij wil snel klaar zijn', 'Hij belooft de toerist altijd de krater'] },
        { q: 'Wanneer gaat de tocht níet door of keren ze om?', o: ['Bij harde wind of veel regen', 'Als het te warm is', 'Als er apen op het pad zitten'] },
        { q: 'Wat is de grap van Norlan over de apen?', o: ['Hij noemt zichzelf ook een brulaap', 'Hij zegt dat de apen de weg wijzen', 'Hij zegt dat de apen de lunch stelen'] }
      ],
      mole: [
        { q: 'Waarom wil Abuela Lupe dat Daniel mole leert maken?', o: ['Zelfgemaakte mole smaakt naar herinneringen', 'Ze wil een restaurant beginnen', 'Kant-en-klare mole is te duur'] },
        { q: 'Hoe was mole maken vroeger?', o: ['Zwaar werk voor de hele familie, alleen voor feesten', 'Snel klaar met een blender', 'Iets wat je elke dag at'] },
        { q: 'Wat moet Daniel morgen doen?', o: ['Vroeg beginnen en zijn telefoon wegleggen', 'Chocola kopen op de markt', 'Zijn broer uitnodigen'] }
      ],
      cafe: [
        { q: 'Waar maken doña Flor en Carlos zich zorgen over?', o: ['Het veranderende klimaat en jongeren die vertrekken', 'De lage koffieprijs in Europa', 'Te veel toeristen in het dal'] },
        { q: 'Hoe heeft doña Flor haar probleem opgelost?', o: ['Ze ontvangt toeristen op haar finca', 'Ze teelt nu hoger in de bergen', 'Haar kinderen zijn teruggekomen'] },
        { q: 'Wat bedoelt doña Flor met «alle koffieboeren zijn koppig»?', o: ['Zonder koppigheid hou je dit zware werk niet vol', 'Koffieboeren luisteren nooit naar elkaar', 'Carlos moet zijn vader niet proberen te overtuigen'] }
      ],
      santiago: [
        { q: 'Waarom slaapt Nico slecht?', o: ['Hij twijfelt over een baan in een ander land', 'Hij heeft ruzie met Valentina', 'Hij is zijn baan kwijt'] },
        { q: 'Hoe helpt Valentina?', o: ['Ze bedenkt oplossingen voor elk probleem', 'Ze zegt dat hij moet blijven', 'Ze biedt aan om mee te verhuizen'] },
        { q: 'Hoe eindigt het gesprek?', o: ['Nico weet nu waar zijn besluit van afhangt', 'Nico zegt meteen nee tegen de baan', 'Nico belt ter plekke het bedrijf'] }
      ],
      'gato-perro': [
        { q: 'Wat is de grap van dit verhaal?', o: ['De kat heet Perro en gedraagt zich als een hond', 'De hond is bang voor muizen', 'Daniel is allergisch voor katten'] },
        { q: 'Wie kiest altijd de namen van de dieren?', o: ['Toño, het broertje van Daniel', 'Daniel', 'Sofía'] },
        { q: 'Hoe gaat Chocolate om met de nieuwe kat?', o: ['Hij is bang en verstopt zich', 'Hij speelt de hele dag met de kat', 'Hij slaapt in de doos van de kat'] }
      ],
      salsa: [
        { q: 'Wat beweert Fer aan het begin?', o: ['Dat niets pittig is voor hem', 'Dat hij geen pittig eten lust', 'Dat hij zelf de beste salsa maakt'] },
        { q: 'Waarom vraagt Fer om zoveel water?', o: ['De salsa is toch te pittig, al zegt hij van niet', 'Hij heeft de hele dag niet gedronken', 'Hij wil zijn taco’s afblussen'] },
        { q: 'Waarom vraagt Fer meteen om de rekening?', o: ['Hij durft de echte pittige salsa niet meer te proberen', 'Hij moet snel naar huis', 'Het eten is te duur'] }
      ],
      domingo: [
        { q: 'Waarom heeft Mateo zo’n haast?', o: ['Hij denkt dat hij een belangrijke vergadering heeft', 'Hij moet een vliegtuig halen', 'Hij moet Juliana naar haar werk brengen'] },
        { q: 'Waarom kan Juliana het niet meteen vertellen?', o: ['Mateo laat haar niet uitpraten', 'Ze slaapt nog half', 'Ze weet het zelf ook niet'] },
        { q: 'Wat is de grap aan het eind?', o: ['Het is zondag, hij hoeft helemaal niet te werken', 'Zijn baas belt om af te zeggen', 'Hij draagt twee verschillende schoenen'] }
      ],
      camisa: [
        { q: 'Wat is er grappig aan de verkoopster?', o: ['Ze zegt bij elk overhemd dat het perfect staat', 'Ze verkoopt alleen gele overhemden', 'Ze vergeet steeds de prijs'] },
        { q: 'Waarom kiest Facundo uiteindelijk het gele overhemd?', o: ['Het is vrolijk en vandaag in de aanbieding', 'Het is het enige in zijn maat', 'Zijn vriend Martín raadde het aan'] },
        { q: 'Wat gebeurt er op de bruiloft?', o: ['De bruidegom draagt hetzelfde overhemd', 'Facundo’s overhemd scheurt', 'Iedereen draagt een wit overhemd'] }
      ],
      'casa-azul': [
        { q: 'Waarom loopt het routebeschrijven mis?', o: ['Paola beschrijft per ongeluk de weg naar haar eigen huis', 'De toerist begrijpt geen Spaans', 'De kaart van de toerist klopt niet'] },
        { q: 'Waar is het museum uiteindelijk?', o: ['Precies waar ze staan', 'Naast de markt', 'Aan de andere kant van het plein'] },
        { q: 'Hoe reageert Paola als ze het doorheeft?', o: ['Ze verontschuldigt zich en heet hem welkom', 'Ze loopt boos weg', 'Ze doet alsof het een grap was'] }
      ],
      'cuatro-estaciones': [
        { q: 'Wat bedoelt Mateo met «vier seizoenen op één dag»?', o: ['Het weer in Bogotá verandert steeds', 'Er zijn vier feesten op één dag', 'Hij wil vier plekken bezoeken'] },
        { q: 'Had Mateo gelijk?', o: ['Ja, Sofía had alles nodig', 'Nee, het bleef de hele dag zonnig', 'Half: het regende niet'] },
        { q: 'Wat is de grap aan het eind?', o: ['Mateo geeft goede raad maar heeft zelf geen paraplu', 'Sofía is haar rugzak kwijt', 'Mateo heeft twee paraplu’s bij zich'] }
      ],
      sorpresa: [
        { q: 'Wat organiseren Lucía en Rosa?', o: ['Een verrassingsfeest voor Andrés', 'Een etentje voor Rosa’s verjaardag', 'Een afscheidsfeest'] },
        { q: 'Hoe reageert Andrés eerst?', o: ['Hij schrikt, maar vindt het lief', 'Hij is boos', 'Hij heeft het al door'] },
        { q: 'Wat is het probleem?', o: ['Het feest is een maand te vroeg', 'Er is geen taart', 'Andrés komt veel te laat thuis'] }
      ],
      corazones: [
        { q: 'Waarmee helpt Daniel zijn oma?', o: ['Een bericht sturen met haar nieuwe telefoon', 'Haar badkamer repareren', 'Een recept opzoeken'] },
        { q: 'Wat ging er mis?', o: ['Het bericht ging naar de loodgieter in plaats van naar mama', 'De telefoon viel uit', 'Oma stuurde geen hartjes'] },
        { q: 'Hoe reageert oma op de vergissing?', o: ['Ze vindt het prima en nodigt hem ook uit om te eten', 'Ze schaamt zich heel erg', 'Ze gooit de telefoon weg'] }
      ],
      'primera-cita': [
        { q: 'Hoe verloopt het eerste deel van het afspraakje?', o: ['Moeizaam: ze houden van totaal verschillende dingen', 'Heel gezellig: ze lijken veel op elkaar', 'Ze zeggen bijna niets'] },
        { q: 'Waarom zitten ze in een café?', o: ['Door een misverstand in hun berichtjes', 'Omdat Diego er werkt', 'Omdat het regende'] },
        { q: 'Hoe eindigt het?', o: ['Ze lachen: eindelijk hebben ze iets gemeen', 'Juliana gaat boos weg', 'Diego bestelt nog een koffie'] }
      ],
      mago: [
        { q: 'Wie is de nieuwe buurman?', o: ['Een goochelaar uit Cuba', 'Een verpleger uit Santo Domingo', 'Een kok uit een hotel'] },
        { q: 'Wat gaat er mis met de goocheltruc?', o: ['Hij weet niet hoe hij de sleutels terugtovert', 'De sleutels vallen op de grond', 'Yokasta ziet hoe de truc werkt'] },
        { q: 'Wat vindt Yunior van het werk van Yokasta?', o: ['Dat verpleegkundigen echte magie doen', 'Dat het saai is', 'Dat hij dat ook wil doen'] }
      ],
      gps: [
        { q: 'Waarom wil Carlos niet dat Andrea het verhaal vertelt?', o: ['Het is gênant voor hem', 'Het is een verrassing voor Mónica', 'Zijn moeder was boos'] },
        { q: 'Waarom kwamen ze op de verkeerde finca uit?', o: ['Er zijn veel fincas met dezelfde naam', 'De gps was kapot', 'Andrea gaf het verkeerde adres'] },
        { q: 'Hoe liep het toch nog goed af?', o: ['Ze waren op tijd voor de taart en de kaas werd een top-cadeau', 'Ze bleven bij de koeien en vierden daar feest', 'Mónica stelde de bruiloft uit'] }
      ],
      nieve: [
        { q: 'Waarom praat Paola met haar oma?', o: ['Voor een interview voor school', 'Omdat oma ziek is', 'Om een recept te leren'] },
        { q: 'Wat doet oma met haar verhaal?', o: ['Ze overdrijft om het spannender te maken', 'Ze vertelt alles precies zoals het was', 'Ze weet het niet meer'] },
        { q: 'Welke versie moet Paola van oma opschrijven?', o: ['De spannende versie met de berg', 'De echte versie', 'De versie van haar moeder'] }
      ],
      loro: [
        { q: 'Waarom riep er iemand «¡Ladrón!»?', o: ['De papegaai had het van de telenovela geleerd', 'Er was echt een inbreker', 'Yokasta droomde hardop'] },
        { q: 'Hoe reageerden de agenten?', o: ['Ze moesten erom lachen', 'Ze werden boos op Yokasta', 'Ze namen de papegaai mee'] },
        { q: 'Wat is de grap aan het eind?', o: ['Pepe heeft van de agent een nieuw woord geleerd', 'Pepe is weggevlogen', 'Pepe zegt de naam van Yunior'] }
      ],
      chapulines: [
        { q: 'Hoe ziet Brenda zichzelf?', o: ['Als een avonturier die alles durft', 'Als iemand die snel bang is', 'Als een kenner van Mexicaans eten'] },
        { q: 'Waarom wil Brenda eerst geen chapulines eten?', o: ['Het zijn insecten', 'Ze is vegetariër', 'Ze houdt niet van pittig'] },
        { q: 'Wat is de grap aan het eind?', o: ['Ze eet alles op en Fer krijgt er niets', 'Ze wordt er misselijk van', 'Fer had ze zelf ook nog nooit gegeten'] }
      ],
      sueter: [
        { q: 'Wat vindt Josué eigenlijk van de trui?', o: ['Hij vindt hem lelijk en veel te warm', 'Hij vindt hem prachtig', 'Hij vindt hem te klein'] },
        { q: 'Hoe komt de trui weer bij Marisol terecht?', o: ['Hij ging van hand tot hand en Josué kocht hem terug op de markt', 'Haar oma heeft hem teruggevonden', 'Josué’s broer gaf hem terug'] },
        { q: 'Hoe eindigt het?', o: ['Josué draagt de trui voor oma, ondanks de hitte', 'Josué verkoopt de trui opnieuw', 'Oma breit een nieuwe trui voor Marisol'] }
      ],
      cartas: [
        { q: 'Wat voorspelt de waarzegster?', o: ['Een reis, liefde en geld', 'Een ongeluk en ziekte', 'Een nieuwe baan'] },
        { q: 'Hoe weet ze dat Diego 200 pesos verliest?', o: ['Dat is de prijs van het kaartlezen', 'Dat zag ze echt in de kaarten', 'Ze zag een dief in de markt'] },
        { q: 'Wat voorspelden de kaarten níet?', o: ['Dat het hard ging regenen', 'Zijn reis naar zee', 'Een vrouw met een M'] }
      ],
      sopa: [
        { q: 'Wat is Diego’s probleem?', o: ['Hij werkt veel te veel', 'Hij eet te veel soep', 'Hij kan niet koken'] },
        { q: 'Waarom wil de dokter naar zijn restaurant?', o: ['Ze is zelf ook wat ziek en wil zijn soep', 'Ze wil controleren of hij rust', 'Ze werkt er in het weekend'] },
        { q: 'Wat is de grap aan het eind?', o: ['Diego staat weer te koken, terwijl hij moest slapen', 'Het restaurant is echt dicht', 'De dokter kookt de soep'] }
      ],
      despertador: [
        { q: 'Waarom komt Yokasta te laat?', o: ['Yunior heeft haar wekker meegenomen voor een truc', 'Ze heeft de wekker uitgezet', 'Haar moto doet het niet'] },
        { q: 'Wat gaat er weer mis met Yunior’s truc?', o: ['Uit de hoed komt een kat in plaats van sleutels', 'De hoed is leeg', 'De wekker gaat af in de hoed'] },
        { q: 'Hoe maakt Yunior het goed?', o: ['Hij brengt haar met de moto en maakt haar morgen wakker', 'Hij koopt een nieuwe wekker', 'Hij belt het ziekenhuis'] }
      ],
      'donde-perro': [
        { q: 'Waarom is Daniel zenuwachtig?', o: ['Hij is de kat van Toño kwijt', 'Hij heeft een afspraakje', 'Hij is zijn sleutels kwijt'] },
        { q: 'Waar vinden ze de kat?', o: ['In het mandje van de hond', 'Op de tafel', 'Achter de bank'] },
        { q: 'Wat besluit Toño?', o: ['De hond gaat voortaan «Gato» heten', 'De kat krijgt een eigen mand', 'De kat mag niet meer binnen'] }
      ]
    },
    en: {
      diner: [
        { q: 'Waarom gaat Emma naar de diner?', o: ['Ze heeft veel honger', 'Ze heeft er afgesproken', 'Ze wil er werken'], qes: '¿Por qué va Emma al diner?', oes: ['Tiene mucha hambre', 'Tiene una cita ahí', 'Quiere trabajar ahí'] },
        { q: 'Wat gaat er anders dan Emma bestelde?', o: ['Er zijn geen bosbessen, ze krijgt banaan', 'Haar eieren zijn gekookt', 'Ze krijgt koffie in plaats van sap'], qes: '¿Qué cambia en el pedido de Emma?', oes: ['No hay arándanos y recibe plátano', 'Sus huevos son cocidos', 'Recibe café en vez de jugo'] },
        { q: 'Hoe tevreden is Emma aan het eind?', o: ['Erg: ze geeft een flinke fooi', 'Niet: ze klaagt over het eten', 'Het maakt haar niet uit'], qes: '¿Qué tan contenta está Emma al final?', oes: ['Mucho: deja una buena propina', 'Nada: se queja de la comida', 'Le da igual'] }
      ],
      weekend: [
        { q: 'Hoe verschillen de weekenden van Olivia en Ryan?', o: ['Ryan was buiten in de bergen, Olivia bleef binnen', 'Ze waren allebei op kamp', 'Ze zijn allebei thuisgebleven'], qes: '¿En qué se diferencian los fines de semana de Olivia y Ryan?', oes: ['Ryan estuvo en las montañas, Olivia se quedó en casa', 'Los dos fueron de campamento', 'Los dos se quedaron en casa'] },
        { q: 'Wat vond Ryan van het kamperen?', o: ['Koud, maar geweldig', 'Vreselijk door de kou', 'Saai, er was niets te zien'], qes: '¿Qué le pareció a Ryan el campamento?', oes: ['Frío, pero genial', 'Horrible por el frío', 'Aburrido, no había nada que ver'] },
        { q: 'Hoe eindigt het gesprek?', o: ['Ryan nodigt Olivia uit om een keer mee te gaan', 'Olivia nodigt Ryan uit voor een film', 'Ze spreken af om samen te gaan wandelen met de hond'], qes: '¿Cómo termina la conversación?', oes: ['Ryan invita a Olivia a acampar', 'Olivia invita a Ryan a ver una película', 'Quedan para pasear al perro juntos'] }
      ]
    },
    fr: {
      marche: [
        { q: 'Waarvoor doet Claire boodschappen?', o: ['Voor de verjaardagstaart van haar dochter', 'Voor een etentje met vrienden', 'Voor haar eigen verjaardag'] },
        { q: 'Waarom geeft Hugo iets gratis?', o: ['Omdat Claire’s dochter jarig is', 'Omdat de frambozen bijna op zijn', 'Omdat hij geen meloenen heeft'] },
        { q: 'Hoe loopt het verhaal af?', o: ['Claire laat haar tomaten op de markt liggen', 'Claire krijgt te weinig wisselgeld', 'Hugo vergeet de aardbeien'] }
      ],
      train: [
        { q: 'Wat is het probleem in dit verhaal?', o: ['De trein van Claire heeft vertraging', 'Hugo is zijn auto kwijt', 'Claire heeft de verkeerde trein genomen'] },
        { q: 'Hoe zorgt Hugo voor Claire?', o: ['Hij wacht, koopt iets te eten en komt met de auto', 'Hij neemt haar mee uit eten', 'Hij haalt haar op in Parijs'] },
        { q: 'Wat is de grap aan het eind?', o: ['Hugo heeft de croissant zelf opgegeten', 'Claire heeft geen honger meer', 'De trein is toch op tijd'] }
      ]
    },
    de: {
      nachbar: [
        { q: 'Waarom komt Jonas langs?', o: ['Om zijn nieuwe buurvrouw te begroeten', 'Om te klagen over lawaai', 'Om zijn hond te zoeken'] },
        { q: 'Hoe is de sfeer tussen Lena en Jonas?', o: ['Vriendelijk en open', 'Afstandelijk en formeel', 'Gespannen'] },
        { q: 'Wat spreken ze af?', o: ['Morgen samen met de hond naar het park', 'Zaterdag samen naar de markt', 'Samen een taart bakken'] }
      ],
      rucksack: [
        { q: 'Waarom is Max bij het bureau voor gevonden voorwerpen?', o: ['Hij is zijn rugzak in de trein vergeten', 'Hij heeft een rugzak gevonden', 'Hij is zijn telefoon kwijt'] },
        { q: 'Waarom is het niet zo erg voor Max?', o: ['Zijn telefoon en paspoort zaten in zijn broekzak', 'Er zat niets waardevols in', 'Hij heeft een tweede laptop'] },
        { q: 'Hoe loopt het af?', o: ['De rugzak is terug, maar zonder jas', 'De rugzak wordt nooit gevonden', 'Hij krijgt een verkeerde zwarte rugzak'] }
      ]
    },
    tr: {
      pazar: [
        { q: 'Waarvoor doet Ayşe boodschappen?', o: ['Voor het ontbijt', 'Voor een feest', 'Voor het avondeten'] },
        { q: 'Waarom moet Ayşe nog naar een andere winkel?', o: ['De marktkoopman verkoopt geen kaas en olijven', 'Zijn tomaten zijn op', 'Hij is te duur'] },
        { q: 'Hoe is de marktkoopman?', o: ['Vriendelijk en behulpzaam', 'Onbeleefd', 'Gehaast'] }
      ],
      kedi: [
        { q: 'Wat is het probleem van Zeynep?', o: ['Haar kat is weggelopen', 'Haar kat is ziek', 'Ze heeft een vogel gevonden'] },
        { q: 'Waar vinden ze de kat uiteindelijk?', o: ['Op het dak', 'Achter de bakkerij', 'In het park'] },
        { q: 'Hoe bedankt Zeynep Can?', o: ['Ze trakteert hem op thee', 'Ze geeft hem een kat', 'Ze kookt voor hem'] }
      ]
    },
    nl: {
      fiets: [
        { q: 'Wat is het probleem van Sanne?', o: ['Haar fiets is kapot en ze moet naar haar werk', 'Ze heeft zich verslapen', 'Ze is haar sleutel kwijt'], qes: '¿Cuál es el problema de Sanne?', oes: ['Su bici está rota y tiene que ir al trabajo', 'Se quedó dormida', 'Perdió su llave'] },
        { q: 'Hoe helpt Daan?', o: ['Hij leent zijn fiets uit en plakt haar band', 'Hij brengt haar met de auto', 'Hij belt haar werk'], qes: '¿Cómo ayuda Daan?', oes: ['Le presta su bici y repara su llanta', 'La lleva en carro', 'Llama a su trabajo'] },
        { q: 'Hoe bedankt Sanne Daan?', o: ['Ze neemt appeltaart voor hem mee', 'Ze koopt een nieuwe fiets voor hem', 'Ze nodigt hem uit voor het eten'], qes: '¿Cómo le agradece Sanne a Daan?', oes: ['Le lleva pastel de manzana', 'Le compra una bici nueva', 'Lo invita a cenar'] }
      ],
      huisarts: [
        { q: 'Wat heeft Tim waarschijnlijk?', o: ['Een virus', 'Een ontsteking die antibiotica nodig heeft', 'Een gebroken arm'], qes: '¿Qué tiene Tim probablemente?', oes: ['Un virus', 'Una infección que necesita antibióticos', 'Un brazo roto'] },
        { q: 'Wat is het advies van de dokter?', o: ['Rust, veel drinken en thuisblijven', 'Meteen weer aan het werk', 'Naar het ziekenhuis gaan'], qes: '¿Qué le aconseja la doctora?', oes: ['Descansar, tomar mucha agua y quedarse en casa', 'Volver al trabajo enseguida', 'Ir al hospital'] },
        { q: 'Wanneer moet Tim terugbellen?', o: ['Als het donderdag niet beter is', 'Morgenochtend', 'Na het weekend'], qes: '¿Cuándo tiene que volver a llamar Tim?', oes: ['Si el jueves no está mejor', 'Mañana por la mañana', 'Después del fin de semana'] }
      ],
      kaas: [
        { q: 'Wat doet Lotte op de markt?', o: ['Ze proeft veel kaas en koopt niks', 'Ze verkoopt kaas', 'Ze koopt kaas voor een feest'], qes: '¿Qué hace Lotte en el mercado?', oes: ['Prueba mucho queso y no compra nada', 'Vende queso', 'Compra queso para una fiesta'] },
        { q: 'Waarom koopt Lotte aan het eind niks?', o: ['Ze heeft geen honger meer', 'De kaas is te duur', 'Ze houdt niet van kaas'], qes: '¿Por qué al final Lotte no compra nada?', oes: ['Ya no tiene hambre', 'El queso es muy caro', 'No le gusta el queso'] },
        { q: 'Hoe vindt de kaasboer dat?', o: ['Niet leuk: volgende week moet ze betalen', 'Heel leuk: hij geeft haar een kaas', 'Hij lacht en gaat naar huis'], qes: '¿Qué le parece al quesero?', oes: ['No le gusta: la próxima semana tendrá que pagar', 'Le encanta: le regala un queso', 'Se ríe y se va a casa'] }
      ],
      poes: [
        { q: 'Wat is er grappig aan de hond?', o: ['Hij heet Poes en is bang voor katten', 'Hij kan praten', 'Hij is heel klein'], qes: '¿Qué tiene de chistoso el perro?', oes: ['Se llama Poes («gato») y les tiene miedo a los gatos', 'Puede hablar', 'Es muy pequeño'] },
        { q: 'Hoe is de hond?', o: ['Groot en lief', 'Klein en boos', 'Oud en moe'], qes: '¿Cómo es el perro?', oes: ['Grande y cariñoso', 'Pequeño y enojado', 'Viejo y cansado'] },
        { q: 'Wat gebeurt er aan het eind?', o: ['De hond rent weg voor een kleine kat', 'De hond eet een sok', 'Emma neemt de hond mee'], qes: '¿Qué pasa al final?', oes: ['El perro sale corriendo por un gato pequeño', 'El perro se come un calcetín', 'Emma se lleva al perro'] }
      ],
      regen: [
        { q: 'Waarom gaat de picknick mis?', o: ['Het weer verandert steeds', 'Ze zijn het eten vergeten', 'Het park is dicht'], qes: '¿Por qué sale mal el picnic?', oes: ['El clima cambia todo el tiempo', 'Olvidaron la comida', 'El parque está cerrado'] },
        { q: 'Wat bedoelt Sanne met «vier seizoenen op één dag»?', o: ['Het weer verandert vaak op één dag', 'Ze gaat vier dagen op vakantie', 'Het is een feest'], qes: '¿Qué quiere decir Sanne con «cuatro estaciones en un día»?', oes: ['Que el clima cambia mucho en un solo día', 'Que se va cuatro días de vacaciones', 'Que es una fiesta'] },
        { q: 'Gelooft Daan de weer-app van Sanne?', o: ['Nee, niet echt', 'Ja, helemaal', 'Hij weet niet wat een app is'], qes: '¿Daan le cree a la app del clima de Sanne?', oes: ['No mucho', 'Sí, totalmente', 'No sabe qué es una app'] }
      ],
      verjaardag: [
        { q: 'Wat leert Tim over een Nederlandse verjaardag?', o: ['Je feliciteert iedereen, niet alleen de jarige', 'Je geeft iedereen een cadeau', 'Je zingt alleen een lied'], qes: '¿Qué aprende Tim de un cumpleaños neerlandés?', oes: ['Se felicita a todos, no solo al festejado', 'Se le da un regalo a todos', 'Uno canta una canción solo'] },
        { q: 'Wat is er grappig aan de koektrommel?', o: ['Je krijgt één koekje en de trommel gaat meteen dicht', 'Er zitten geen koekjes in', 'De kat eet alle koekjes op'], qes: '¿Qué tiene de chistoso la lata de galletas?', oes: ['Te dan una sola galleta y la cierran enseguida', 'No tiene galletas', 'La gata se come todas las galletas'] },
        { q: 'Waarom is er eigenlijk een feest?', o: ['De kat wordt drie', 'Lisa is jarig', 'Tante Ria is op bezoek'], qes: '¿Por qué hay fiesta en realidad?', oes: ['La gata cumple tres años', 'Es el cumpleaños de Lisa', 'La tía Ria está de visita'] }
      ],
      bus: [
        { q: 'Wat is het probleem in dit verhaal?', o: ['De bus is te laat door een koe', 'De bus rijdt de verkeerde kant op', 'Fleur mist haar trein'], qes: '¿Cuál es el problema en esta historia?', oes: ['El autobús llega tarde por una vaca', 'El autobús va para el otro lado', 'Fleur pierde su tren'] },
        { q: 'Hoe is meneer de Vries?', o: ['Ongeduldig en een beetje boos', 'Heel rustig en blij', 'Moe en ziek'], qes: '¿Cómo es el señor De Vries?', oes: ['Impaciente y un poco enojado', 'Muy tranquilo y contento', 'Cansado y enfermo'] },
        { q: 'Wat is de grap aan het eind?', o: ['De koe loopt achter de bus aan, alsof ze ook mee wil', 'De koe rijdt de bus', 'Meneer de Vries koopt de koe'], qes: '¿Cuál es el chiste del final?', oes: ['La vaca camina detrás del autobús, como si también quisiera ir', 'La vaca maneja el autobús', 'El señor De Vries compra la vaca'] }
      ],
      kast: [
        { q: 'Wat ging er mis met de kast?', o: ['Joris las de handleiding niet: de kast is scheef en de deur zit verkeerd', 'De kast was te groot voor de kamer', 'De doos was leeg'], qes: '¿Qué salió mal con el clóset?', oes: ['Joris no leyó el instructivo: quedó chueco y con la puerta al revés', 'El clóset no cabía en el cuarto', 'La caja estaba vacía'] },
        { q: 'Hoe is Joris?', o: ['Eigenwijs: hij denkt dat hij alles weet', 'Heel voorzichtig', 'Verlegen'], qes: '¿Cómo es Joris?', oes: ['Terco: cree que lo sabe todo', 'Muy cuidadoso', 'Tímido'] },
        { q: 'Wat gebeurt er aan het eind?', o: ['De deur valt op de grond', 'De kast valt op Joris', 'Noor gaat weg'], qes: '¿Qué pasa al final?', oes: ['La puerta se cae al suelo', 'El clóset se le cae encima a Joris', 'Noor se va'] }
      ]
    }
  };
})(window.SPT);
