/* 📐 Beslisregels en ezelsbruggetjes voor onderwerpen die hardnekkig fout blijven gaan (js/strategie.js, strategie «Beslisregel»).
   Eén korte regel die je bij elke zin kunt nalopen, in plaats van de hele uitleg opnieuw. Sleutel = grammatica-tag uit C.TAGS,
   of één werkwoordstijd ('c|estar|pres'). Uitzonderingen staan er altijd bij als «Uitzondering», mét de reden.
   Andere cursussen kunnen hun eigen lijst toevoegen (S.beslis); zonder regel gebruikt de app de uitleg uit de les. */
(function (S) {
  'use strict';
  if (S.isCourse && !S.isCourse('es-nl')) return; // cursus Spaans (uitleg in het Nederlands)

  /* 🎯 Gerichte tip bij «Vervoeg»-vragen van regelmatige -ar-werkwoorden in het presente (Lupe 12 dec):
     verkeerde persoon → noem de persoon en de uitgang; -e → hoort niet bij -ar; llamarse zonder me/te/se → voornaamwoord erbij. */
  const AR = ['o', 'as', 'a', 'amos', 'an'], PRON = ['me', 'te', 'se', 'nos', 'se'], WIE = ['yo', 'tú', 'usted / hij / zij', 'nosotros', 'ustedes / zij'];
  S.conjFb = function (verb, tense, p, answers) {
    if (tense !== 'pres' || !/ar(se)?$/.test(verb) || !answers || !answers.length || p > 4) return undefined;
    const refl = /se$/.test(verb), stem = verb.replace(/ar(se)?$/, ''), ok = answers[0];
    const form = q => (refl ? PRON[q] + ' ' : '') + stem + AR[q];
    if (ok !== form(p) || ![0, 1, 2, 3, 4].every(q => (S.conj.alternatives(verb, 'pres', q) || [])[0] === form(q))) return undefined; // alleen echt regelmatige -ar
    const out = [];
    if (refl) out.push({ has: stem + AR[p], not: ok, tip: 'Bij <b>' + verb + '</b> hoort het juiste voornaamwoord er altijd bij: ' + WIE[p] + ' → <b>' + ok + '</b>.' });
    [0, 1, 2, 3, 4].filter(q => AR[q] !== AR[p]).forEach(q => out.push({ has: stem + AR[q], tip: 'Eerst de persoon: <b>' + WIE[p] + '</b> → uitgang <b>-' + AR[p] + '</b>: ' + ok + '. (' + stem + AR[q] + ' is voor ' + WIE[q] + '.)' }));
    out.push({ has: ['e', 'es', 'emos', 'en'].map(e => stem + e), tip: 'Een <b>-e</b> hoort niet bij het presente van een -ar-werkwoord. ' + WIE[p] + ' → <b>-' + AR[p] + '</b>: ' + ok + '.' });
    return out;
  };

  /* 🃏 Stamwisselaars (Lupe 19 dec): bij elke Vervoeg-vraag van querer, pedir, poder, servir … na een fout de klinkerkaart
     met het ritme-versje (S.klinkerKaart in content/oefeningen-plus.js) en gerichte tips (pueden ↔ piden, sirva, usted ↔ ustedes). */
  if (S.klinkerKaart) {
    S.conjCard = (verb, tense) => (tense === 'pres' ? S.klinkerKaart(verb) : '') || undefined;
    const arFb = S.conjFb;
    S.conjFb = function (verb, tense, p, answers) {
      const a = arFb(verb, tense, p, answers);
      const b = tense === 'pres' && answers && answers.length && p <= 4 ? S.stemFb(verb, answers[0]) : [];
      return b.length ? b.concat(a || []) : a;
    };
  }

  S.beslis = Object.assign(S.beslis || {}, {
    'contractions': { t: 'Beslisregel: al en del', html: `<p>Stel jezelf bij elke zin twee vragen:</p>
<ol><li>Staat er <b>a</b> of <b>de</b>?</li><li>Komt er direct <b>el</b> achter?</li></ol>
<p>Twee keer ja? Dan plak je ze aan elkaar: <b>a + el = al</b>, <b>de + el = del</b>. In alle andere gevallen (la, los, las) verandert er niets.</p>
<div class="table-wrap"><table class="gtable"><tr><th>el</th><th>la / los / las</th></tr><tr><td>Voy <b>al</b> banco.</td><td>Voy <b>a la</b> farmacia.</td></tr><tr><td>Cerca <b>del</b> parque.</td><td>Cerca <b>de la</b> plaza.</td></tr><tr><td>Al lado <b>del</b> museo.</td><td>Al lado <b>de los</b> baños.</td></tr></table></div>
<p>🧱 <b>Al lado del</b> is één blok: <b>al</b> lado = het begin (a + el lado, want lado is mannelijk), <b>del</b> banco = het einde (van de bank). Eerste gat = <b>al</b>, tweede gat = <b>del</b>: <i>La panadería está <b>al</b> lado <b>del</b> banco.</i> Bij een vrouwelijk woord verandert alleen het einde: <i>al lado <b>de la</b> iglesia</i>.</p>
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
<p>❓ In een vraag beslist het vraagwoord: <b>¿Qué hay…?</b> (wát is er?) en <b>¿Hay un…?</b> (is er een…?) → hay. <b>¿Dónde está…?</b> (wáár is het?) → está. <i>¿Qué hay para ver aquí? · ¿Dónde está la parada de bus?</i></p>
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
    'gustar': { t: 'Beslisregel: gustar in twee vragen', html: `<p><b>1. Wie vindt het leuk?</b> → <b>me</b> (ik) · <b>te</b> (jij) · <b>le</b> (hij, zij, u) · <b>nos</b> (wij) · <b>les</b> (zij, jullie). <i>A nosotros</i> → nos, <i>a ella</i> → le (nooit la), <i>a mis padres</i> → les.</p>
<p><b>2. Wat is leuk?</b> → één ding of een infinitief: <b>gusta / encanta</b>; meer dingen: <b>gustan / encantan</b>. Na gustar komt de infinitief (<i>cocinar</i>), nooit <s>cocinando</s>.</p>
<div class="table-wrap"><table class="gtable"><tr><th>wie?</th><th>wat?</th><th>zin</th></tr><tr><td>wij → nos</td><td>cocinar</td><td>A nosotros <b>nos gusta</b> cocinar.</td></tr><tr><td>ik → me</td><td>los tacos</td><td><b>Me gustan</b> los tacos.</td></tr><tr><td>zij → les</td><td>la música</td><td>A ellos <b>les encanta</b> la música.</td></tr><tr><td>zij → le</td><td>cocinar</td><td><b>Le encanta</b> cocinar.</td></tr></table></div>
<p>⚠️ Uitzondering: twee infinitieven blijven <b>gusta</b>: <i>Me gusta bailar y cantar.</i> Reden: activiteiten tellen samen als één ding.</p>
<p>Draai de zin om: <i>me gusta el café</i> is letterlijk «de koffie bevalt mij». Het ding dat bevalt bepaalt de vorm:</p>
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
${S.conj.laars([['querer', 'ie'], ['poder', 'ue'], ['pedir', 'i']])}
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
    'c|ir|pres': { html: `<p>🧠 Ezelsbruggetje: <b>voy, vas, va, vamos, van</b>. Alles begint met een <b>v</b>, daarna gaat het als een gewoon -ar-werkwoord (vas, va, vamos, van). Alleen <i>yo</i> krijgt <b>-oy</b>.</p>` },
    /* ---- toegevoegd 2026-12-01 (Lupe-voorstellen 1 dec): klokkijken, presente regelmatig, wederkerend na tener que ---- */
    'time': { t: 'Beslisregel: es la / son las (klokkijken)', html: `<p>Stel jezelf twee vragen:</p>
<ol><li><b>Is het uur 1?</b> Dan <b>Es la una</b>. Bij elk ander uur: <b>Son las …</b> <i>Son las tres. Son las diez.</i><br>Bij «om» precies hetzelfde: <b>a la una</b>, anders <b>a las …</b> <i>Ceno a las siete.</i></li>
<li><b>Hoeveel minuten?</b> <b>:15 = y cuarto</b> · <b>:30 = y media</b> · <b>:45 = menos cuarto</b> (van het vólgende uur, of gewoon <i>y cuarenta y cinco</i>).</li></ol>
<div class="table-wrap"><table class="gtable"><tr><th>klok</th><th>Spaans</th><th>Nederlands</th></tr><tr><td>13:30</td><td>Es <b>la</b> una y media.</td><td>half twee</td></tr><tr><td>15:30</td><td>Son <b>las</b> tres y media.</td><td>half vier</td></tr><tr><td>19:15</td><td>Son las siete y cuarto.</td><td>kwart over zeven</td></tr><tr><td>8:45</td><td>Son las nueve menos cuarto.</td><td>kwart voor negen</td></tr><tr><td>om 6:15</td><td>Me levanto <b>a las</b> seis y cuarto.</td><td>om kwart over zes</td></tr></table></div>
<p>🧠 Ezelsbruggetje: <b>las = meer dan één uur → son las / a las</b>. Eén uur is enkelvoud, dus alles enkelvoud: es la una, a la una.</p>
<p>⚠️ Let op: het Spaans telt vanaf het uur dat <b>geweest</b> is. <i>Son las tres y media</i> is 15:30, dus <b>half vier</b> (niet half drie).</p>
<p>⚠️ Uitzondering: <b>Es la una</b> en <b>a la una</b> staan in het enkelvoud, alle andere uren in het meervoud. Reden: <i>una</i> is één (uur), en het werkwoord en het lidwoord passen zich aan het aantal uren aan.</p>
<p>⚖️ <b>Contrastpaar:</b> 3:15 <i>las tres y cuarto</i> · 3:30 <i>las tres y media</i> · 3:45 <i>las <b>cuatro</b> menos cuarto</i>. Bij menos cuarto tel je eerst één uur op: 8:45 → <b>las nueve menos cuarto</b>.</p>
<p>In Mexico en Midden-Amerika hoor je voor kwart voor ook: <i>Es cuarto para las nueve</i>. Dat is ook goed.</p>` },
    'pres-regular': { t: 'Beslisregel: welke uitgang bij welke persoon?', html: `<p>Kijk eerst <b>wie</b> het doet, dan pas naar het werkwoord:</p>
<div class="table-wrap"><table class="gtable"><tr><th>wie</th><th>-ar (hablar)</th><th>-er (comer)</th><th>-ir (vivir)</th></tr><tr><td>yo</td><td>habl<b>o</b></td><td>com<b>o</b></td><td>viv<b>o</b></td></tr><tr><td>tú</td><td>habl<b>as</b></td><td>com<b>es</b></td><td>viv<b>es</b></td></tr><tr><td>él / ella / <b>usted</b></td><td>habl<b>a</b></td><td>com<b>e</b></td><td>viv<b>e</b></td></tr><tr><td>nosotros</td><td>habl<b>amos</b></td><td>com<b>emos</b></td><td>viv<b>imos</b></td></tr><tr><td>ellos / ellas / <b>ustedes</b></td><td>habl<b>an</b></td><td>com<b>en</b></td><td>viv<b>en</b></td></tr></table></div>
<p>🧠 Ezelsbruggetje: <b>usted = zelfde vorm als hij/zij</b>, dus zonder -s. De <b>-s</b> is van <b>tú</b> alleen: <i>¿Hablas inglés?</i> (jij) tegenover <i>¿Habla usted inglés?</i> (u).</p>
<p>🧠 En: <b>-er en -ir zijn tweelingen</b>, alleen bij nosotros verschillen ze: <i>comemos</i> maar <i>viv<b>i</b>mos, escrib<b>i</b>mos</i>. Bij -ir hoor je de i van de infinitief terug.</p>
<p>⚠️ Uitzondering: <b>usted</b> betekent «u» (tegen jou gezegd) maar vervoegt als «hij/zij». Reden: usted komt van <i>vuestra merced</i> («uwe genade»), en daarover praatte je vroeger in de derde persoon. Daarom ook <b>ustedes</b> = <i>ellos</i>-vorm: <i>ustedes hablan</i>.</p>` },
    'c|vivir|pres': { html: `<p>🧠 Ezelsbruggetje: -ir gaat precies als -er (<i>vivo, vives, vive, viven</i>), <b>behalve bij nosotros</b>: daar komt de <b>i</b> van viv<b>i</b>r terug → <b>vivimos</b> (niet <s>vivemos</s>). Zo ook <i>escribimos, abrimos, salimos</i>.</p>
<p>En let op wie het doet: <i>yo</i> → <b>-o</b> (vivo, escribo), <i>usted / él</i> → <b>-e</b> (vive, escribe).</p>` },
    /* Lupe 29 dec: werkwoorden die apart hardnekkig zijn (de app stelde een beslisregel voor, die er nog niet was) */
    'c|jugar|pres': { t: 'Beslisregel: jugar (juego, juegas)', html: `<p><b>Jugar</b> is het enige werkwoord met <b>u → ue</b>. Binnen de laars (yo, tú, usted/él, ustedes/ellos) wordt de u een <b>ue</b>, nosotros blijft gewoon.</p>
${S.conj.laars([['jugar', 'ue']])}
<p>🥁 <b>JUE</b>-go, <b>JUE</b>-gas, <b>JUE</b>-ga, <b>JUE</b>-gan … maar wij: ju-<b>GA</b>-mos.</p>
<p>⚠️ Uitzondering: jugar is het énige werkwoord met u → ue. Reden: in het oude Spaans was het «jogar», met een o, en o wordt ue (zoals poder → puedo).</p>
<p>Bij een sport zeg je in Latijns-Amerika vaak gewoon <i>juego fútbol</i>; <i>juego al fútbol</i> is ook goed.</p>` },
    'c|pensar|pres': { t: 'Beslisregel: pensar (pienso, piensa)', html: `<p><b>Pensar</b> is een laarswerkwoord met <b>e → ie</b>, en het blijft een gewoon <b>-ar</b>-werkwoord: de uitgang is <b>-o, -as, -a, -amos, -an</b>.</p>
${S.conj.laars([['pensar', 'ie']])}
<p>🧠 Twee stappen: 1. binnen de laars? → <b>pien-</b>, nosotros → <b>pens-</b>. 2. uitgang van -ar: piens<b>a</b> (niet <s>piense</s>, dat is de subjuntivo).</p>
<p>⚠️ Uitzondering: <i>pensar en</i> = denken aan (<i>pienso en ti</i>), <i>pensar que</i> = vinden (<i>pienso que es caro</i>). Reden: het voorzetsel verandert de betekenis, niet de vorm.</p>` },
    'c|poder|pres': { t: 'Beslisregel: poder (puedo, puede)', html: `<p><b>Poder</b> (kunnen) heeft <b>o → ue</b> binnen de laars en komt bijna altijd met een <b>infinitief</b> erachter.</p>
${S.conj.laars([['poder', 'ue']])}
<p>🧠 Twee vragen: 1. wie? → yo <b>puedo</b>, usted <b>puede</b>, ustedes <b>pueden</b>, nosotros <b>podemos</b>. 2. wat komt erachter? Een infinitief: <i>¿Puedo pagar con tarjeta?</i></p>
<p>⚠️ Uitzondering: <b>podemos</b> heeft geen ue. Reden: nosotros staat buiten de laars (de klemtoon ligt niet op de stam: po-DE-mos).</p>` },
    'c|llegar|pres': { t: 'Beslisregel: llegar (llego, llegas)', html: `<p><b>Llegar</b> (aankomen) is <b>helemaal regelmatig</b>: de stam <b>lleg-</b> verandert nooit, je plakt alleen de uitgang van -ar erachter.</p>
<div class="table-wrap"><table class="gtable"><tr><th>wie</th><th>vorm</th></tr><tr><td>yo</td><td>lleg<b>o</b></td></tr><tr><td>tú</td><td>lleg<b>as</b></td></tr><tr><td>usted / él / ella</td><td>lleg<b>a</b></td></tr><tr><td>nosotros</td><td>lleg<b>amos</b></td></tr><tr><td>ustedes / ellos</td><td>lleg<b>an</b></td></tr></table></div>
<p>🧠 Het is géén laarswerkwoord: nooit <s>lluego</s> of <s>llueges</s>. Spelling: twee l'en vooraan (ll), en <b>g</b>: lle-go.</p>
<p>⚠️ Uitzondering: in de verleden tijd wordt het <i>yo llegué</i> (met u). Reden: zonder u zou «llegé» klinken als «lleHé» (g vóór e is een j-klank); de u houdt de g hard. In het presente speelt dat niet.</p>` },
    'reflexive': { t: 'Beslisregel: me levanto of levantarme?', html: `<p>Stel jezelf één vraag: <b>staat er al een vervoegd werkwoord vóór</b> (tengo que, quiero, voy a, puedo, necesito, antes de)?</p>
<ul><li><b>Nee</b>: je vervoegt het werkwoord zelf, en het voornaamwoord staat <b>vóór</b>: <i><b>Me levanto</b> a las seis. <b>Me despierto</b> a las siete.</i></li>
<li><b>Ja</b>: dan komt de <b>infinitief</b>, en het voornaamwoord <b>plakt erachter</b>: <i>Tengo que <b>levantarme</b> temprano. Quiero <b>acostarme</b> a las diez.</i></li></ul>
<div class="table-wrap"><table class="gtable"><tr><th>wie</th><th>vervoegd</th><th>na tengo que / quiero</th></tr><tr><td>yo</td><td><b>me</b> levanto</td><td>levantar<b>me</b></td></tr><tr><td>tú</td><td><b>te</b> levantas</td><td>levantar<b>te</b></td></tr><tr><td>él / ella / usted</td><td><b>se</b> levanta</td><td>levantar<b>se</b></td></tr><tr><td>nosotros</td><td><b>nos</b> levantamos</td><td>levantar<b>nos</b></td></tr></table></div>
<p>🧠 Ezelsbruggetje: <b>yo → me, altijd</b>. Het «-se» van levantar<b>se</b> in het woordenboek wordt het woordje van de persoon: ik sta op → levantar<b>me</b>. Nooit <s>tengo que levantarse</s> als jij het bent.</p>
<p>Het voornaamwoord mag ook helemaal vooraan: <i>Me tengo que levantar temprano</i> is ook goed. Maar nooit ertussen: <s>tengo que me levantar</s>.</p>
<p>⚠️ Uitzondering: <b>despertarse</b> en <b>acostarse</b> veranderen hun klinker in de vervoegde vorm: <i>me desp<b>ie</b>rto, me ac<b>ue</b>sto</i>, maar de infinitief blijft gewoon: <i>despertarme, acostarme</i>. Reden: de klinker verandert alleen als de klemtoon op de stam valt (des-PIER-to); in de infinitief ligt de klemtoon achteraan (des-per-TAR-me).</p>
<p>⚠️ Uitzondering: na <b>tengo que</b> komt altijd de onveranderde infinitief, ook bij stamwisselaars: <i>tengo que <b>empezar</b></i>, nooit <s>empiezar</s>. Reden: de infinitief wordt nooit vervoegd; alleen <i>tengo</i> laat zien wie het doet.</p>` },
    /* ---- toegevoegd 2026-12-12 (Lupe-voorstellen 12 dec): vervoegen in vaste volgorde, gustar in twee vragen, contrastparen klok ---- */
    'c|viajar|pres': { html: `<p>📐 <b>Vaste volgorde:</b> 1. wie doet het? 2. kies de uitgang: yo <b>-o</b> · tú <b>-as</b> · usted/hij/zij <b>-a</b> · nosotros <b>-amos</b> · ustedes/zij <b>-an</b>.</p>
<p><i>Yo viajo · tú viajas · ella viaja · nosotros viajamos · <b>ustedes viajan</b>.</i></p>
<p>🧠 Ezelsbruggetje: bij -ar blijft de <b>a</b> staan (behalve bij yo). Een <b>-e</b> (<s>viaje</s>, <s>viajen</s>) hoort niet bij het presente van -ar.</p>
<p>⚠️ Uitzondering: <i>ustedes</i> (jullie, u meervoud) krijgt de ellos-vorm <b>viajan</b>, niet de usted-vorm viaja. Reden: ustedes zijn meer personen, en usted(es) vervoegt als derde persoon (van <i>vuestras mercedes</i>).</p>` },
    'c|cocinar|pres': { html: `<p>📐 <b>Vaste volgorde:</b> 1. wie doet het? 2. kies de uitgang: yo <b>-o</b> · tú <b>-as</b> · usted/hij/zij <b>-a</b> · nosotros <b>-amos</b> · ustedes/zij <b>-an</b>.</p>
<p><i>Yo cocino · tú cocinas · <b>ella cocina</b> · nosotros cocinamos · ustedes cocinan.</i></p>
<p>🧠 Ezelsbruggetje: <b>-e hoort niet bij het presente van -ar</b>. <s>Cocine</s> bestaat wel, maar is een andere wijs (de subjuntivo: «dat ik kook»). In een gewone zin: <b>cocina</b>.</p>` },
    'c|llamarse|pres': { html: `<p>📐 <b>Vaste volgorde:</b> 1. wie? 2. het voornaamwoord: <b>me · te · se · nos · se</b>. 3. de uitgang: -o, -as, -a, -amos, -an.</p>
<p><i><b>Me</b> llamo · <b>te</b> llamas · <b>se</b> llama · <b>nos</b> llamamos · <b>se</b> llaman.</i></p>
<p>🧠 Ezelsbruggetje: llamar<b>se</b> = «zich noemen». Het voornaamwoord hoort er <b>altijd</b> bij: «hoe heet je?» = <b>¿Cómo te llamas?</b> (letterlijk: hoe noem jij jezelf?). Zonder <i>te</i> vraag je «hoe roep jij?».</p>` }
  });

  /* ---- toegevoegd 2026-12-14 (Lupe-voorstellen 14 dec): ser/estar in twee vragen, gustar vraag 3 (lidwoord), spelling getallen, yo = me … -o ---- */
  S.beslis['ser-estar'] = { t: 'Beslisregel: ser of estar in twee vragen', html: `<p>Stel jezelf twee vragen, altijd in deze volgorde:</p>
<p><b>1. Gaat het om waar iets staat of hoe het nu gaat?</b> → <b>estar</b>. <i>El banco está enfrente del parque. ¿Cómo está usted? Todo está bien.</i></p>
<p><b>2. Gaat het om wat of wie iets is, of om wanneer een gebeurtenis plaatsvindt?</b> → <b>ser</b>. <i>Mi hermana es cocinera. Mi almuerzo es a la una. La fiesta es el sábado.</i></p>
<p>🧠 Ezelsbruggetje: ding of persoon + plek of gevoel → <b>estar</b> (een <b>st</b>and of <b>st</b>ek). Gebeurtenis + tijd → <b>ser</b>.</p>
<p>⚠️ Uitzondering: waar een <b>feest of evenement</b> plaatsvindt zeg je met <b>ser</b>: <i>¿Dónde es la fiesta?</i> Reden: het gaat om «plaatsvinden», niet om waar een ding staat.</p>` };
  S.beslis.gustar = Object.assign({}, S.beslis.gustar, { t: 'Beslisregel: gustar in drie vragen', html: S.beslis.gustar.html + `
<p><b>3. Is het een soort of algemeen ding?</b> → na gustar / encantar altijd <b>el / la / los / las</b>: <i>Me gusta <b>la</b> comida picante. No me gusta <b>la</b> salsa.</i> Na <b>bailar</b> (dans) en <b>hablar</b> (taal) géén lidwoord: <i>Bailo salsa. Hablo español.</i></p>
<p>⚠️ Uitzondering: <b>tocar</b> + instrument krijgt meestal wél een lidwoord: <i>Toco la guitarra.</i> Reden: het instrument is een bepaald ding dat je bespeelt, geen naam van een activiteit zoals een dans of taal.</p>` });
  S.beslis.numbers = { t: 'Spellinghulp: getallen', html: `<p>In Latijns-Amerika klinken s en z hetzelfde, dus je hoort de spelling niet. Drie houvasten:</p>
<ol><li><b>diez</b> met een <b>z</b>. 🧠 10 sluit je eerste rijtje af, z sluit het alfabet af.</li>
<li><b>veinti-</b> houdt de <b>ei</b> van veinte: <b>vein</b>ticinco. 🧠 <i>Venti</i> is Italiaans.</li>
<li>Vanaf 31: <b>tiental + y + eenheid</b>: <i>cuarenta y siete, setenta y seis</i>.</li></ol>
<p>⚠️ Uitzondering: veintidós, veintitrés en veintiséis krijgen een accent, de andere 21–29 niet. Reden: de klemtoon valt op de laatste lettergreep en het woord eindigt op een klinker of -s.</p>` };
  S.beslis.reflexive = Object.assign({}, S.beslis.reflexive, { html: `<p>🎧 <b>Tip: yo = me … -o.</b> Over jezelf zeg je altijd twee stukjes: <b>me</b> vooraan, <b>-o</b> achteraan: <i>Me levanto. Me ducho. Me acuesto.</i> Mi hermano → <i>se levanta</i>.</p>
` + S.beslis.reflexive.html });
  /* Lupe 29 dec: bij regelmatige -ar in het presente ook een tip bij -ando erin (bailandamos) en bij een klinkerwissel
     die er niet hoort (llueges): dat werkwoord is geen laarswerkwoord. */
  if (S.conjFb && S.conj && S.conj.alternatives) {
    const fb0 = S.conjFb;
    S.conjFb = function (verb, tense, p, answers) {
      const base = fb0(verb, tense, p, answers) || [];
      if (tense !== 'pres' || !/ar$/.test(verb) || !answers || !answers.length || p > 4) return base.length ? base : undefined;
      const ok = answers[0], stem = verb.slice(0, -2), END = ['o', 'as', 'a', 'amos', 'an'];
      const regular = [0, 1, 2, 3, 4].every(q => (S.conj.alternatives(verb, 'pres', q) || [])[0] === stem + END[q]);
      if (!regular) return base.length ? base : undefined;
      const bare = x => S.check.bare(S.check.norm(x)), out = [];
      out.push({ has: [stem + 'ando', stem + 'andamos', stem + 'andas', stem + 'andan', stem + 'anda'].map(bare), tip: '<b>-ando</b> is het gerundio («aan het …»). In het presente plak je alleen de uitgang aan de stam: <b>' + ok + '</b>.' });
      const i = stem.search(/[eo](?=[^aeiou]*$)/);
      if (i >= 0) {
        const fake = stem[i] === 'e' ? ['ie', 'ue'] : ['ue'];
        const forms = [];
        fake.forEach(f => END.forEach(e => forms.push(bare(stem.slice(0, i) + f + stem.slice(i + 1) + e))));
        // ook met e/es aan het eind (llueges)
        fake.forEach(f => ['e', 'es', 'en'].forEach(e => forms.push(bare(stem.slice(0, i) + f + stem.slice(i + 1) + e))));
        if (/^ll/.test(stem)) forms.slice().forEach(f => forms.push(f.replace(/^ll/, 'l'))); // lueges: ook met één l
        out.push({ has: forms, tip: '<b>' + verb + '</b> is regelmatig, geen laarswerkwoord: de stam <b>' + stem + '-</b> blijft altijd hetzelfde → <b>' + ok + '</b>.' });
      }
      return out.concat(base);
    };
  }
  /* Lupe 29 dec (tweede run): wederkerende -er/-ir met -a/-an (se vistan) → dat is de subjuntivo */
  if (S.conjFb) {
    const fb1 = S.conjFb;
    S.conjFb = function (verb, tense, p, answers) {
      const base = fb1(verb, tense, p, answers) || [];
      if (tense !== 'pres' || !/[ei]rse$/.test(verb) || !answers || !answers.length || p > 4) return base.length ? base : undefined;
      const ok = answers[0], m = /^(\w+) (\S+?)(o|es|e|emos|imos|en)$/.exec(ok);
      if (!m) return base.length ? base : undefined;
      const st = m[2], pr = m[1], bare = x => S.check.bare(S.check.norm(x));
      return [{ has: [pr + ' ' + st + 'a', pr + ' ' + st + 'an', pr + ' ' + st + 'as'].map(bare), tip: 'Een <b>-a</b> aan het eind (<i>' + st + 'a / ' + st + 'an</i>) is de subjuntivo («dat …»). ' + verb.replace(/se$/, '') + ' is een -' + verb.slice(-4, -2) + '-werkwoord: in een gewone zin <b>' + ok + '</b>.' }].concat(base);
    };
  }
})(window.SPT);
