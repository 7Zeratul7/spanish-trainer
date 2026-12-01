/* 📐 Beslisregels en ezelsbruggetjes voor onderwerpen die hardnekkig fout blijven gaan (js/strategie.js, strategie «Beslisregel»).
   Eén korte regel die je bij elke zin kunt nalopen, in plaats van de hele uitleg opnieuw. Sleutel = grammatica-tag uit C.TAGS,
   of één werkwoordstijd ('c|estar|pres'). Uitzonderingen staan er altijd bij als «Uitzondering», mét de reden.
   Andere cursussen kunnen hun eigen lijst toevoegen (S.beslis); zonder regel gebruikt de app de uitleg uit de les. */
(function (S) {
  'use strict';
  if (S.isCourse && !S.isCourse('es-nl')) return; // cursus Spaans (uitleg in het Nederlands)

  S.beslis = Object.assign(S.beslis || {}, {
    'contractions': { t: 'Beslisregel: al en del', html: `<p>Stel jezelf bij elke zin twee vragen:</p>
<ol><li>Staat er <b>a</b> of <b>de</b>?</li><li>Komt er direct <b>el</b> achter?</li></ol>
<p>Twee keer ja? Dan plak je ze aan elkaar: <b>a + el = al</b>, <b>de + el = del</b>. In alle andere gevallen (la, los, las) verandert er niets.</p>
<div class="table-wrap"><table class="gtable"><tr><th>el</th><th>la / los / las</th></tr><tr><td>Voy <b>al</b> banco.</td><td>Voy <b>a la</b> farmacia.</td></tr><tr><td>Cerca <b>del</b> parque.</td><td>Cerca <b>de la</b> plaza.</td></tr><tr><td>Al lado <b>del</b> museo.</td><td>Al lado <b>de los</b> baños.</td></tr></table></div>
<p>🧠 Ezelsbruggetje: <b>alleen «el» smelt</b>. De l van el blijft staan, de e verdwijnt: a+<s>e</s>l, de+<s>e</s>l.</p>
<p>⚠️ Uitzondering: <b>él</b> met accent (= hij) smelt niet: <i>el libro es de él</i>. Reden: él is een persoon, geen lidwoord.</p>
<p>⚠️ Uitzondering: een naam die met El begint smelt in geschreven Spaans niet: <i>Voy a El Salvador</i>. Reden: El hoort bij de naam.</p>` },
    'ser-estar': { t: 'Beslisregel: ser of estar', html: `<p>Vraag je af: zeg ik <b>wat</b> iets is, of <b>hoe of waar</b> het nu is?</p>
<ul><li><b>Wat het is</b> (naam, beroep, herkomst, karakter, tijd): <b>ser</b>. <i>Soy Mark. Es doctora. Somos de Holanda. Son las tres.</i></li>
<li><b>Hoe het nu is</b> (gevoel, toestand) of <b>waar het is</b>: <b>estar</b>. <i>Estoy cansado. El baño está allí.</i></li></ul>
<p>🧠 Ezelsbruggetje: bij <b>estar</b> hoort een <b>st</b>and of een <b>st</b>ek (plaats).</p>
<p>⚠️ Uitzondering: waar een <b>feest of evenement</b> plaatsvindt zeg je met <b>ser</b>: <i>¿Dónde es la fiesta?</i> Reden: het gaat om «plaatsvinden», niet om waar een ding staat.</p>` },
    'hay-estar': { t: 'Beslisregel: hay of estar', html: `<p>Kijk naar het woord dat erachter komt:</p>
<ul><li><b>un / una, een getal of niets</b> ervoor (iets nieuws noemen): <b>hay</b>. <i>Hay un banco. Hay dos farmacias.</i></li>
<li><b>el / la, mi / tu of een naam</b> (iets bekends): <b>estar</b>. <i>El banco está en la plaza.</i></li></ul>
<p>🧠 Ezelsbruggetje: <b>hay = «er is»</b>. Past «er is / er zijn» in je Nederlandse zin, dan is het hay. <i>Hay</i> verandert nooit, ook niet in het meervoud.</p>` },
    'por-para': { t: 'Beslisregel: por of para', html: `<p>Teken in gedachten een pijl:</p>
<ul><li><b>para →</b> wijst vooruit naar een <b>doel, bestemming, ontvanger of deadline</b>: <i>Es para ti. Salgo para México. Estudio para aprender. Para el lunes.</i></li>
<li><b>por ↔</b> gaat over de <b>reden, de weg erdoorheen, de duur of een ruil</b>: <i>Gracias por la ayuda. Camino por el parque. Por dos horas. Diez pesos por un taco.</i></li></ul>
<p>🧠 Ezelsbruggetje: <b>para = pijl</b> (waarheen, voor wie), <b>por = oorzaak</b> (waardoor, waarlangs).</p>` },
    'gender': { t: 'Beslisregel: el of la', html: `<p>Kijk naar het einde van het woord:</p>
<ul><li>eindigt op <b>-o</b>: meestal <b>el</b> (el libro, el banco)</li><li>eindigt op <b>-a, -ción, -sión, -dad, -tad</b>: meestal <b>la</b> (la casa, la estación, la ciudad)</li></ul>
<p>⚠️ Uitzondering: woorden op <b>-ma</b> uit het Grieks zijn mannelijk: <i>el problema, el tema, el idioma, el clima</i>. Reden: in het Grieks waren ze onzijdig.</p>
<p>⚠️ Uitzondering: <i>la mano, la foto, la moto</i> zijn vrouwelijk. Reden: mano was al vrouwelijk in het Latijn; foto en moto zijn afkortingen van la fotografía en la motocicleta.</p>
<p>⚠️ Uitzondering: <i>el día</i> is mannelijk, ook al eindigt het op -a. Reden: het Latijnse woord (dies) was al mannelijk. Leer het met het lidwoord erbij.</p>` },
    'muy-mucho': { t: 'Beslisregel: muy of mucho', html: `<p>Kijk naar het woord dat erachter komt:</p>
<ul><li>een <b>bijvoeglijk naamwoord of bijwoord</b> (hoe iets is): <b>muy</b>. <i>muy grande, muy bien</i></li>
<li>een <b>zelfstandig naamwoord</b> (een ding): <b>mucho / mucha / muchos / muchas</b>. <i>mucho trabajo, muchas gracias</i></li>
<li><b>na een werkwoord</b> (veel doen): <b>mucho</b>. <i>Trabajo mucho.</i></li></ul>
<p>🧠 Ezelsbruggetje: <b>muy = «heel»</b>, <b>mucho = «veel»</b>. Vertaal je zin naar het Nederlands en je weet het.</p>` },
    'gustar': { t: 'Beslisregel: gusta of gustan', html: `<p>Draai de zin om: <i>me gusta el café</i> is letterlijk «de koffie bevalt mij». Het ding dat bevalt bepaalt de vorm:</p>
<ul><li>één ding of een werkwoord: <b>gusta</b>. <i>Me gusta el café. Me gusta bailar.</i></li><li>meer dingen: <b>gustan</b>. <i>Me gustan los tacos.</i></li></ul>
<p>En wie het leuk vindt staat vooraan: <b>me, te, le, nos, les</b>. Na gustar komt altijd een lidwoord: <i>me gusta <b>el</b> chocolate</i>.</p>
<p>🧠 Ezelsbruggetje: tel wat er ná gustar staat, niet wie er spreekt.</p>` },
    'pret-imp': { t: 'Beslisregel: indefinido of imperfecto', html: `<p>Stel je een film voor:</p>
<ul><li><b>Wat er gebeurde</b> (één keer, afgerond, de actie): <b>indefinido</b>. <i>Ayer comí tacos. Llegó a las ocho.</i></li>
<li><b>Het decor</b> (hoe het was, wat je altijd deed, wat er bezig was): <b>imperfecto</b>. <i>Hacía calor. De niño jugaba fútbol.</i></li></ul>
<p>🧠 Ezelsbruggetje: signaalwoorden. <b>ayer, anoche, una vez, de repente</b> → indefinido. <b>siempre, todos los días, mientras, de niño</b> → imperfecto.</p>` },
    /* ---- toegevoegd 2026-12-01: de vaakst geoefende A1–B1-onderwerpen die nog geen eigen beslisregel hadden ---- */
    'articles': { t: 'Beslisregel: un/una of el/la', html: `<p>Vraag je af: <b>weet de ander al welk ding ik bedoel?</b></p>
<ul><li><b>Nee</b>, je noemt het voor het eerst (een, ergens één van): <b>un / una / unos / unas</b>. <i>Tengo un perro. Hay una farmacia aquí cerca.</i></li>
<li><b>Ja</b>, het is bekend, uniek of al genoemd: <b>el / la / los / las</b>. <i>El perro se llama Toby. La farmacia está cerrada.</i></li></ul>
<p>🧠 Ezelsbruggetje: precies zoals «een» en «de/het» in het Nederlands. Na <b>hay</b> komt bijna altijd <i>un/una</i>; na <b>gustar</b> en bij algemene dingen komt altijd <i>el/la</i>: <i>Me gusta <b>el</b> café.</i></p>
<p>⚠️ Uitzondering: bij een <b>beroep</b> na ser laat je het lidwoord weg: <i>Soy profesor. Ella es doctora.</i> Reden: het beroep werkt hier als een eigenschap, niet als een ding.</p>
<p>⚠️ Uitzondering: bij <b>de klok</b> en <b>dagen</b> staat juist wél een lidwoord waar het Nederlands er geen heeft: <i>Son <b>las</b> tres. <b>El</b> lunes voy al gimnasio.</i> Reden: het Spaans telt «de uren» en bedoelt met el lunes «op maandag».</p>` },
    'adj-agree': { t: 'Beslisregel: bijvoeglijk naamwoord laten passen', html: `<p>Zoek bij elk bijvoeglijk naamwoord eerst <b>het woord waar het bij hoort</b> en stel twee vragen:</p>
<ol><li><b>Mannelijk of vrouwelijk?</b> -o wordt -a: <i>un carro nuevo, una casa nueva</i>.</li><li><b>Eén of meer?</b> Plak er -s (na een klinker) of -es (na een medeklinker) achter: <i>casas nuevas, ciudades grandes, ojos azules</i>.</li></ol>
<p>🧠 Ezelsbruggetje: <b>het bijvoeglijk naamwoord is een kameleon</b>: het neemt de kleur van zijn zelfstandig naamwoord over. En het staat meestal <b>áchter</b> het zelfstandig naamwoord: <i>una película interesante</i>.</p>
<p>⚠️ Uitzondering: woorden op <b>-e</b> of een medeklinker (<i>grande, verde, azul, fácil</i>) blijven gelijk voor mannelijk en vrouwelijk: <i>un carro verde, una casa verde</i>. Reden: alleen woorden op -o hebben een aparte vrouwelijke vorm.</p>
<p>⚠️ Uitzondering: nationaliteiten op een medeklinker krijgen wél een -a: <i>español → española, alemán → alemana</i>. Reden: ze worden behandeld als woorden voor personen, die een vrouwelijke vorm hebben.</p>` },
    'stem-change': { t: 'Beslisregel: stamwisselaars (quiero, puedo, pido)', html: `<p>Bij stamwisselaars verandert de klinker in de stam (<b>e → ie</b>, <b>o → ue</b>, <b>e → i</b>). Teken de vormen als een <b>laars</b>:</p>
<div class="table-wrap"><table class="gtable"><tr><th>in de laars (verandert)</th><th>buiten de laars (blijft)</th></tr><tr><td>quiero, quieres, quiere, quieren</td><td>queremos</td></tr><tr><td>puedo, puedes, puede, pueden</td><td>podemos</td></tr><tr><td>pido, pides, pide, piden</td><td>pedimos</td></tr></table></div>
<p>🧠 Ezelsbruggetje: <b>alleen nosotros blijft buiten de laars</b>. Daar ligt de klemtoon niet op de stam (que-RE-mos), dus hoeft die ook niet te veranderen.</p>
<p>⚠️ Uitzondering: <b>jugar</b> gaat van <b>u → ue</b>: <i>juego, juegas, jugamos</i>. Reden: jugar kwam van het oude jogar, en die o-klank leeft voort in ue.</p>
<p>⚠️ Uitzondering: <b>tener</b> en <b>venir</b> zijn in de yo-vorm extra onregelmatig: <i>tengo, vengo</i> (maar wel <i>tienes, vienes</i>). Reden: de yo-vorm kreeg een g, net als <i>pongo, salgo, hago</i>.</p>` },
    'object-pron': { t: 'Beslisregel: lo/la of le', html: `<p>Vraag in het Nederlands: <b>wát</b> of <b>aan/voor wie</b>?</p>
<ul><li><b>Wat / wie direct</b> (lijdend voorwerp, «het», «hem», «haar»): <b>lo, la, los, las</b>. <i>¿El libro? Lo compré. ¿Las llaves? No las encuentro.</i></li>
<li><b>Aan wie / voor wie</b> (meewerkend voorwerp): <b>le, les</b>. <i>Le escribo a mi mamá. Les doy un regalo.</i></li></ul>
<p>🧠 Ezelsbruggetje: <b>plaats</b>: het voornaamwoord staat <b>vóór</b> een vervoegd werkwoord (<i>lo veo</i>), en wordt <b>áán</b> een infinitief, gerundio of bevestigende imperativo geplakt (<i>quiero verlo, estoy haciéndolo, ¡cómpralo!</i>).</p>
<p>⚠️ Uitzondering: <b>le/les + lo/la</b> wordt <b>se lo / se la</b>: <i>Se lo doy</i> (ik geef het aan hem), nooit <s>le lo</s>. Reden: twee l-woordjes na elkaar klonken te zwaar, dus werd le in de loop van de eeuwen se.</p>` },
    'perfect': { t: 'Beslisregel: he comido of comí', html: `<p>In Latijns-Amerika gebruik je de <b>pretérito perfecto</b> (<i>he comido</i>) veel minder dan in Spanje. Stel jezelf één vraag: <b>is de periode nog niet voorbij, of gaat het om «ooit / nog nooit / al / nog niet»?</b></p>
<ul><li><b>Ja</b> (ervaring, tot nu toe): <b>perfecto</b>. <i>¿Has estado en México? Nunca he visto la nieve. Todavía no he terminado.</i></li>
<li><b>Nee</b>, het gebeurde op een moment dat voorbij is (ayer, el año pasado, hace dos días, en 2020): <b>indefinido</b>. <i>Ayer comí tacos. Llegué hace una hora.</i></li></ul>
<p>🧠 Ezelsbruggetje: <b>ya, todavía no, nunca, alguna vez</b> → perfecto. <b>Een tijdstip in het verleden</b> → indefinido. Twijfel je in Latijns-Amerika? Kies het indefinido: <i>¿Ya comiste?</i> is daar heel gewoon.</p>
<p>⚠️ Uitzondering: met <b>hoy / esta mañana / esta semana</b> zeggen ze in Latijns-Amerika vaak toch het indefinido: <i>Hoy me levanté temprano.</i> Reden: voor de spreker is die handeling al afgerond, ook al is de dag nog bezig. In Spanje zou je daar he gebruiken.</p>` },
    'imperative': { t: 'Beslisregel: de gebiedende wijs (tú en usted)', html: `<p>Kies eerst <b>tegen wie</b> je praat, dan is de vorm makkelijk:</p>
<ul><li><b>tú</b>: neem de <b>él/ella-vorm</b> van de presente. <i>Habla → ¡Habla más despacio! Come → ¡Come! Escribe → ¡Escribe!</i></li>
<li><b>usted / ustedes</b>: wissel de klinker om (<b>-ar → -e</b>, <b>-er/-ir → -a</b>), vanuit de yo-vorm. <i>hablo → hable(n), como → coma(n), tengo → tenga(n)</i>.</li></ul>
<p>🧠 Ezelsbruggetje: bij usted <b>ruil je de klinker</b>: ar-werkwoorden krijgen een e, er/ir-werkwoorden een a. Zo klinkt het minder bot, en daarom is het beleefd.</p>
<p>⚠️ Uitzondering: acht korte tú-vormen moet je los leren: <b>di, haz, ve, pon, sal, sé, ten, ven</b> (decir, hacer, ir, poner, salir, ser, tener, venir). Reden: het zijn veelgebruikte werkwoorden die in de loop van de tijd zijn afgesleten tot één lettergreep.</p>` },
    'neg-imperative': { t: 'Beslisregel: ¡No hables! (ontkennende imperativo)', html: `<p>Een verbod maak je altijd met <b>no + de vorm met de geruilde klinker</b>, ook voor tú:</p>
<ul><li><b>-ar → -es</b>: <i>hablar → ¡No hables! · llegar → ¡No llegues tarde!</i></li><li><b>-er / -ir → -as</b>: <i>comer → ¡No comas! · abrir → ¡No abras!</i></li></ul>
<p>🧠 Ezelsbruggetje: <b>«no» maakt alles om</b>: de klinker ruilt (zoals bij usted) en voor tú komt er een <b>-s</b> achter. Begin bij de yo-vorm, dan gaan onregelmatige vormen vanzelf goed: <i>tengo → no tengas, hago → no hagas, digo → no digas</i>.</p>
<p>⚠️ Uitzondering: voornaamwoorden staan bij een verbod <b>vóór</b> het werkwoord, niet erachter: <i>¡Hazlo!</i> maar <i>¡No lo hagas!</i> Reden: in alle zinnen met «no» staat het voornaamwoord vóór het vervoegde werkwoord; alleen het bevestigende bevel is anders.</p>
<p>⚠️ Uitzondering: <b>ir, ser, estar, dar, saber</b> volgen de yo-vorm niet: <i>no vayas, no seas, no estés, no des, no sepas</i>. Reden: hun yo-vorm (voy, soy, estoy, doy, sé) eindigt niet op -o, dus er valt geen klinker te ruilen.</p>` },
    'comparatives': { t: 'Beslisregel: más … que en tan … como', html: `<p>Kies eerst: is het <b>ongelijk</b> of <b>gelijk</b>?</p>
<ul><li><b>Ongelijk</b>: <b>más / menos + woord + que</b>. <i>México es más grande que Guatemala. Este carro es menos caro que el otro.</i></li>
<li><b>Gelijk</b> met een bijvoeglijk naamwoord: <b>tan + woord + como</b>. <i>Soy tan alto como mi papá.</i> Met een ding: <b>tanto/a/os/as + ding + como</b>. <i>Tengo tantos libros como tú.</i></li></ul>
<p>🧠 Ezelsbruggetje: <b>más → que, tan → como</b>. Hoor je «dan» in het Nederlands, dan is het que; hoor je «even … als», dan is het como.</p>
<p>⚠️ Uitzondering: <b>bueno → mejor, malo → peor, grande (leeftijd) → mayor, pequeño (leeftijd) → menor</b>. Nooit <s>más bueno</s> of <s>más malo</s> als je «beter» of «slechter» bedoelt. Reden: deze vormen komen rechtstreeks uit het Latijn (melior, peior, maior, minor).</p>
<p>⚠️ Uitzondering: vóór een <b>getal</b> zeg je <b>más de</b>, niet más que: <i>Hay más de cien personas.</i> Reden: je vergelijkt dan niet twee dingen, je noemt een grens.</p>` },
    'subj-wish': { t: 'Beslisregel: quiero que + subjuntivo', html: `<p>Tel de <b>personen</b> in de zin:</p>
<ul><li><b>Eén persoon</b> (wil zelf iets doen): werkwoord + <b>infinitief</b>. <i>Quiero viajar. Prefiero quedarme.</i></li>
<li><b>Twee personen</b> (de een wil iets van de ander): <b>que + subjuntivo</b>. <i>Quiero que tú viajes conmigo. Te pido que me ayudes.</i></li></ul>
<p>🧠 Ezelsbruggetje: <b>wens + que + iemand anders = subjuntivo</b>. Denk aan het Nederlandse «ik wil dát jij…»: dat «dat» is het seintje.</p>
<p>⚠️ Uitzondering: na <b>ojalá</b> volgt altijd de subjuntivo, ook zonder tweede persoon en zonder que: <i>Ojalá llueva mañana.</i> Reden: ojalá komt uit het Arabisch («als God het wil») en is zelf al een wens, dus er volgt altijd een wensvorm.</p>` },
    'subj-opinion': { t: 'Beslisregel: creo que of no creo que', html: `<p>Vraag je af: <b>presenteer ik het als waar, of twijfel ik?</b></p>
<ul><li><b>Ik vind het waar</b> (creo que, pienso que, es verdad que, estoy seguro de que): <b>indicativo</b>. <i>Creo que <b>tiene</b> razón.</i></li>
<li><b>Ik twijfel of ontken</b> (no creo que, dudo que, no es verdad que) of <b>ik geef een oordeel</b> (es importante que, es mejor que, es normal que): <b>subjuntivo</b>. <i>No creo que <b>tenga</b> razón. Es importante que <b>llegues</b> a tiempo.</i></li></ul>
<p>🧠 Ezelsbruggetje: <b>zeker = indicativo, onzeker of mening over = subjuntivo</b>. Zet je er «no» voor, dan wisselt het meestal om.</p>
<p>⚠️ Uitzondering: <b>no dudo que</b> en <b>es obvio / es cierto que</b> krijgen de indicativo. Reden: die zinnen drukken juist zekerheid uit, ook al zit er «no» of «es … que» in.</p>` },
    'subj-time': { t: 'Beslisregel: cuando + subjuntivo', html: `<p>Kijk of het moment <b>al gebeurd / gewoonte</b> is, of nog <b>in de toekomst</b> ligt:</p>
<ul><li><b>Gewoonte of verleden</b>: <b>indicativo</b>. <i>Cuando llego a casa, como. Cuando llegué, comí.</i></li>
<li><b>Nog niet gebeurd</b> (toekomst, plan, bevel): <b>subjuntivo</b>. <i>Cuando llegues, avísame. Cuando tenga dinero, voy a viajar.</i></li></ul>
<p>🧠 Ezelsbruggetje: <b>staat er in de andere helft een futuro, ir a of een bevel? Dan subjuntivo na cuando.</b> Hetzelfde geldt voor <i>en cuanto, hasta que, después de que</i>.</p>
<p>⚠️ Uitzondering: in een <b>vraag</b> met <i>¿cuándo?</i> komt nooit de subjuntivo: <i>¿Cuándo llegas?</i> Reden: het vraagwoord vraagt naar een feit; de subjuntivo hoort alleen bij cuando als verbindingswoord.</p>
<p>⚠️ Uitzondering: <b>antes de que</b> krijgt altijd de subjuntivo, ook in het verleden: <i>Salí antes de que llegara.</i> Reden: iets wat «nog niet» gebeurd was op dat moment, blijft onwerkelijk.</p>` },
    'si-clause': { t: 'Beslisregel: si-zinnen', html: `<p>Vraag je af hoe <b>echt</b> de voorwaarde is:</p>
<ul><li><b>Kan echt gebeuren</b>: <b>si + presente</b>, en daarna presente, futuro of een bevel. <i>Si llueve, me quedo en casa. Si tienes tiempo, llámame.</i></li>
<li><b>Onwaarschijnlijk of fantasie</b> (B2): <b>si + imperfecto de subjuntivo</b>, en daarna condicional. <i>Si tuviera tiempo, viajaría más.</i></li></ul>
<p>🧠 Ezelsbruggetje: <b>na «si» komt nooit een toekomende tijd, nooit een condicional en nooit de presente de subjuntivo</b>. Dus nooit <s>si lloverá</s>, <s>si tendría</s> of <s>si tenga</s>.</p>
<p>⚠️ Uitzondering: betekent <b>si</b> «of» (indirecte vraag), dan mag de toekomende tijd wél: <i>No sé si vendrá.</i> Reden: dan is si geen voorwaarde maar een vraagwoordje, net als het Nederlandse «of».</p>` },
    'c|estar|pres': { html: `<p>🧠 Ezelsbruggetje: bij <b>estar</b> ligt de klemtoon altijd op de <b>a</b>, daarom staat er een accent op <b>estás, está, están</b>. Alleen <i>yo</i> is anders: <b>estoy</b>, net als <i>soy, voy, doy</i>.</p>
<p>⚠️ Uitzondering: <b>estamos</b> heeft geen accent. Reden: de klemtoon valt daar vanzelf al op de a (voorlaatste lettergreep).</p>` },
    'c|ser|pres': { html: `<p>🧠 Ezelsbruggetje: <b>soy, eres, es, somos, son</b>. Ser is helemaal onregelmatig, dus leer de rij als een rijmpje. <i>Yo</i> eindigt op <b>-oy</b>, net als <i>estoy, voy, doy</i>.</p>` },
    'c|ir|pres': { html: `<p>🧠 Ezelsbruggetje: <b>voy, vas, va, vamos, van</b>. Alles begint met een <b>v</b>, daarna gaat het als een gewoon -ar-werkwoord (vas, va, vamos, van). Alleen <i>yo</i> krijgt <b>-oy</b>.</p>` }
  });
})(window.SPT);
