/* Extra grammatica-oefeningen voor A2 en B1 (november 2026), zodat oefenen en unittoetsen minder op elkaar lijken.
   Onderaan: A1-aanvulling uit de voorstellen van Lupe (rapport 24 november 2026): al/del, hay vs. estar,
   lidwoord na gustar, het weer met hacer, ir a + infinitief, bijvoeglijke naamwoorden in het meervoud en cuánto/cuánta.
   Alles wordt achteraan de bestaande unit toegevoegd (zie S.extendUnit), zodat je voortgang blijft kloppen. */
(function (S) {
  'use strict';
  if (S.isCourse && !S.isCourse('es-nl')) return; // lesstof van de cursus Spaans (uitleg in het Nederlands)
  const X = S.extendUnit;
  /* 🎯 Gerichte tips bij een bekende fout (fb, zie S.Gen.tipFor): has = woorden die in het foute antwoord staan
     (zonder accenten), not = woorden die er dan níet in mogen staan. De eerste regel die past, wordt getoond. */
  const SER_FB = [
    { has: ['somos', 'soy', 'eres', 'es', 'son'], tip: 'Dat is een vorm van <b>ser</b> (wie of wat je bent). Bij een <b>plek</b> hoort <b>estar</b>, en elke vorm daarvan begint met <b>est-</b>: estoy, estás, está, estamos, están.' },
    { has: ['esas', 'esa', 'esos', 'eso', 'ese'], tip: 'Bijna! Estar begint altijd met <b>est-</b> (met een t): estás, está, están. «Esa / esas» betekent «die».' },
    { has: 'esto', tip: '⚠️ Uitzondering: bij yo is het <b>estoy</b>, niet esto. Korte werkwoorden krijgen bij yo -oy (soy, voy, doy, estoy).' },
    { has: ['estoy', 'estas', 'esta', 'estamos', 'estan'], tip: 'Het goede werkwoord, maar de verkeerde persoon. Kijk wie het doet en zeg het rijtje op: estoy, estás, está · estamos, están.' }
  ];
  const AL_FB = [
    { has: ['al salvador', 'del salvador'], tip: '⚠️ Uitzondering: <b>El</b> hoort bij de naam van het land. Een naam verander je niet: <b>a El Salvador</b>, <b>de El Salvador</b>.' },
    { has: ['a el', 'de el'], not: ['a el salvador', 'de el salvador'], tip: 'A + el en de + el plak je altijd aan elkaar: <b>al</b> en <b>del</b>.' },
    { has: ['voy del', 'voy de'], tip: '<b>Voy</b> is altijd heen (voy a). Terugkomen is <b>venir de</b>: <i>vengo del parque</i>.' },
    { has: 'de señor', tip: 'Over iemand praten doe je met het lidwoord: <i>el señor Pérez</i>. Dus de + el = <b>del señor</b>.' },
    { has: 'a', tip: 'Na <i>a</i> volgt hier het lidwoord <i>el</i>, en dan plak je: a + el = <b>al</b>.' },
    { has: 'de', tip: 'Na <i>de</i> volgt hier het lidwoord <i>el</i>, en dan plak je: de + el = <b>del</b>.' }
  ];
  const CITY_FB = [
    { has: ['cuidad', 'cuidades', 'cuidat', 'ciudat'], tip: 'Spelling: <b>ciudad</b>. Eerst c-i, dan de u (ciu-dad), en een d aan het eind.' },
    { has: ['center', 'centrum', 'centre', 'sentro'], tip: 'In het Spaans is het <b>centro</b>: met een c en -o aan het eind.' },
    { has: ['park', 'parke', 'parc', 'parqe'], tip: 'Spelling: <b>parque</b>, met <b>qu</b>.' },
    { has: ['parrada', 'parade', 'pareda'], tip: 'Spelling: <b>parada</b>, met één r.' },
    { has: ['esta un', 'esta una', 'es un', 'es una'], tip: '<i>Un / una</i> is onbepaald (iets nieuws) → <b>hay</b>: hay un parque, hay una parada.' },
    { has: ['hay el', 'hay la'], tip: 'Na <i>hay</i> komt nooit el/la. Met <i>el / la</i> (iets bekends) zeg je waar het is met <b>está</b>.' }
  ];
  const IZQ = [
    { has: ['izquierda', 'izquerda', 'isquierda', 'izqierda'], not: ['a la izquierda', 'a la izquerda', 'a la isquierda', 'a la izqierda'], tip: 'Links = <b>a la</b> izquierda. Leer het als één geheel, net als <i>a la derecha</i>.' },
    { has: ['izquerda', 'isquierda', 'izqierda'], tip: 'Spelling: iz-<b>qui</b>-er-da → <b>izquierda</b>.' },
    { has: ['gira', 'va', 've', 'vas'], tip: 'Tegen <i>u</i> (usted) zeg je <b>gire</b>. <i>Gira</i> zeg je tegen <i>jou</i> (tú).' }
  ];

  /* ======================= A2 ======================= */
  X('a2-01', { ex: [
    { t: 'cloze', s: 'Anoche nosotros ___ tacos al pastor.', h: 'cenar', a: ['cenamos'], nl: 'Gisteravond aten we tacos al pastor.', tag: 'pret-regular' },
    { t: 'cloze', s: 'Yo ___ el partido a las nueve.', h: 'empezar', a: ['empecé'], nl: 'Ik begon om negen uur aan de wedstrijd.', x: 'Empezar → empecé: z wordt c voor e.', tag: 'pret-regular' },
    { t: 'cloze', s: '¿A qué hora ___ ustedes del trabajo?', h: 'salir', a: ['salieron'], nl: 'Hoe laat gingen jullie van je werk weg?', tag: 'pret-regular' },
    { t: 'mc', q: 'Mi hermana ___ un libro muy bueno. (leer)', o: ['leyó', 'leió', 'lió'], x: 'Tussen twee klinkers wordt i een y: leyó, leyeron.', tag: 'pret-regular' },
    { t: 'order', s: 'El lunes pasado compré un celular nuevo.', nl: 'Afgelopen maandag kocht ik een nieuwe mobiel.', tag: 'pret-regular' },
    { t: 'tr', nl: 'Wij hebben gisteren de hele dag gewerkt.', a: ['Ayer trabajamos todo el día.', 'Nosotros trabajamos todo el día ayer.', 'Trabajamos todo el día ayer.'], x: 'In Latijns-Amerika: indefinido, niet «hemos trabajado».', tag: 'pret-regular' }
  ] });
  X('a2-02', { ex: [
    { t: 'cloze', s: 'El año pasado mis papás ___ a Cartagena.', h: 'ir', a: ['fueron'], nl: 'Vorig jaar gingen mijn ouders naar Cartagena.', tag: 'pret-irregular' },
    { t: 'cloze', s: '¿Dónde ___ (tú) las llaves?', h: 'poner', a: ['pusiste'], nl: 'Waar heb je de sleutels gelegd?', tag: 'pret-irregular' },
    { t: 'cloze', s: 'Nosotros no ___ ir a la playa por la lluvia.', h: 'poder', a: ['pudimos'], nl: 'We konden niet naar het strand vanwege de regen.', tag: 'pret-irregular' },
    { t: 'mc', q: 'Ellos me ___ la verdad. (decir)', o: ['dijeron', 'dijieron', 'decieron'], x: 'Na j valt de i weg: dijeron, trajeron, condujeron.', tag: 'pret-irregular' },
    { t: 'mc', q: '«Fue» kan betekenen:', o: ['hij ging én hij was', 'alleen hij ging', 'alleen hij was'], x: 'Ser en ir hebben in de indefinido dezelfde vormen. De zin maakt duidelijk welke bedoeld is.', tag: 'pret-irregular' },
    { t: 'tr', nl: 'Ik moest vroeg opstaan.', a: ['Tuve que levantarme temprano.', 'Me tuve que levantar temprano.', 'Tuve que despertarme temprano.'], tag: 'pret-irregular' }
  ] });
  X('a2-03', { ex: [
    { t: 'cloze', s: 'De niño, yo ___ en un pueblo pequeño.', h: 'vivir', a: ['vivía'], nl: 'Als kind woonde ik in een klein dorp.', tag: 'imperfect' },
    { t: 'cloze', s: 'Mi abuela siempre nos ___ cuentos.', h: 'contar', a: ['contaba'], nl: 'Mijn oma vertelde ons altijd verhaaltjes.', tag: 'imperfect' },
    { t: 'cloze', s: 'Antes nosotros ___ al colegio en bus.', h: 'ir', a: ['íbamos'], nl: 'Vroeger gingen we met de bus naar school.', tag: 'imperfect' },
    { t: 'mc', q: 'Welke vorm is GEEN imperfecto?', o: ['comí', 'comía', 'comíamos'], tag: 'imperfect' },
    { t: 'order', s: 'Cuando era chico me gustaba jugar en la calle.', nl: 'Toen ik klein was speelde ik graag op straat.', tag: 'imperfect' },
    { t: 'tr', nl: 'Vroeger had mijn vader een rode auto.', a: ['Antes mi papá tenía un carro rojo.', 'Antes mi padre tenía un carro rojo.', 'Antes mi papá tenía un auto rojo.', 'Mi papá antes tenía un carro rojo.'], tag: 'imperfect' }
  ] });
  X('a2-04', { ex: [
    { t: 'cloze', s: 'Mientras yo ___, sonó el teléfono.', a: ['cocinaba'], o: ['cocinaba', 'cociné', 'cocino'], nl: 'Terwijl ik aan het koken was, ging de telefoon.', x: 'Decor (aan de gang) = imperfecto, de onderbreking = indefinido.', tag: 'pret-imp' },
    { t: 'cloze', s: 'Era tarde y ___ mucho frío.', a: ['hacía'], o: ['hacía', 'hizo', 'hace'], nl: 'Het was laat en erg koud.', tag: 'pret-imp' },
    { t: 'cloze', s: 'De repente ___ un ruido muy fuerte.', a: ['escuchamos'], o: ['escuchamos', 'escuchábamos', 'escuchar'], nl: 'Plotseling hoorden we een heel hard geluid.', x: '«De repente» kondigt een gebeurtenis aan: indefinido.', tag: 'pret-imp' },
    { t: 'mc', q: '«Ayer conocí a Lucía.» Wat betekent «conocí» hier?', o: ['ik heb leren kennen', 'ik kende al', 'ik wist'], x: 'Conocer in de indefinido = voor het eerst ontmoeten.', tag: 'pret-imp' },
    { t: 'mc', q: '«No quise ir.» betekent:', o: ['Ik weigerde te gaan.', 'Ik had geen zin om te gaan.', 'Ik wil niet gaan.'], tag: 'pret-imp' },
    { t: 'tr', nl: 'Het regende toen we aankwamen.', a: ['Llovía cuando llegamos.', 'Estaba lloviendo cuando llegamos.', 'Cuando llegamos llovía.', 'Cuando llegamos, llovía.', 'Cuando llegamos estaba lloviendo.'], tag: 'pret-imp' }
  ] });
  X('a2-05', { ex: [
    { t: 'cloze', s: '¿Alguna vez ___ (tú) mole poblano?', h: 'probar', a: ['has probado'], nl: 'Heb je ooit mole poblano geproefd?', tag: 'perfect' },
    { t: 'cloze', s: 'Nunca he ___ una novela en español.', h: 'escribir', a: ['escrito'], nl: 'Ik heb nooit een roman in het Spaans geschreven.', tag: 'perfect' },
    { t: 'cloze', s: 'Mis amigos todavía no han ___ de Perú.', h: 'volver', a: ['vuelto'], nl: 'Mijn vrienden zijn nog niet terug uit Peru.', tag: 'perfect' },
    { t: 'mc', q: 'Participio van «romper»:', o: ['roto', 'rompido', 'rompto'], tag: 'perfect' },
    { t: 'cloze', s: 'Acabo de ___ con mi jefe.', a: ['hablar'], o: ['hablar', 'hablado', 'hablo'], nl: 'Ik heb net met mijn baas gesproken.', tag: 'periphrasis' },
    { t: 'tr', nl: 'Ik ben nog nooit in Bolivia geweest.', a: ['Nunca he estado en Bolivia.', 'Todavía no he estado en Bolivia.', 'Nunca he ido a Bolivia.', 'No he estado nunca en Bolivia.'], tag: 'perfect' }
  ] });
  X('a2-06', { ex: [
    { t: 'cloze', s: 'A mi hijo le ___ los oídos.', a: ['duelen'], o: ['duelen', 'duele', 'duelo'], nl: 'Mijn zoon heeft oorpijn.', x: 'Meervoud (los oídos) → duelen.', tag: 'doler' },
    { t: 'cloze', s: '¿Te ___ la garganta?', a: ['duele'], o: ['duele', 'duelen', 'dueles'], nl: 'Heb je keelpijn?', tag: 'doler' },
    { t: 'cloze', s: 'Usted ___ tomar mucha agua.', a: ['debe'], o: ['debe', 'tiene', 'hay'], nl: 'U moet veel water drinken.', tag: 'obligation' },
    { t: 'mc', q: '«Hay que descansar.» betekent:', o: ['Je moet rusten (algemeen).', 'Er is rust.', 'Hij moet rusten.'], tag: 'obligation' },
    { t: 'order', s: 'Me duele mucho la cabeza desde ayer.', nl: 'Ik heb sinds gisteren erge hoofdpijn.', tag: 'doler' },
    { t: 'tr', nl: 'Ik heb buikpijn.', a: ['Me duele el estómago.', 'Me duele la panza.', 'Me duele la barriga.', 'Tengo dolor de estómago.'], x: 'In Mexico zeg je vaak «la panza».', tag: 'doler' }
  ] });
  X('a2-07', { ex: [
    { t: 'cloze', s: '¿Las flores? Yo ___ compré en el mercado.', a: ['las'], o: ['las', 'les', 'los'], nl: 'De bloemen? Die heb ik op de markt gekocht.', tag: 'object-pron' },
    { t: 'cloze', s: 'A mi mamá ___ regalé un perfume.', a: ['le'], o: ['le', 'la', 'lo'], nl: 'Ik gaf mijn moeder een parfum.', tag: 'object-pron' },
    { t: 'cloze', s: '¿El libro? Ya ___ di a Pedro.', a: ['se lo'], o: ['se lo', 'le lo', 'lo le'], nl: 'Het boek? Dat heb ik al aan Pedro gegeven.', x: 'Le + lo wordt se lo.', tag: 'object-pron' },
    { t: 'mc', q: '«Te lo explico.» betekent:', o: ['Ik leg het je uit.', 'Jij legt het mij uit.', 'Ik leg het hem uit.'], tag: 'object-pron' },
    { t: 'order', s: 'Mis amigos me la mandaron ayer.', nl: 'Mijn vrienden hebben hem (de foto) me gisteren gestuurd.', tag: 'object-pron' },
    { t: 'tr', nl: 'Kun je het mij lenen?', a: ['¿Me lo puedes prestar?', '¿Puedes prestármelo?', '¿Me la puedes prestar?', '¿Puedes prestármela?', '¿Me lo prestas?'], tag: 'object-pron' }
  ] });
  X('a2-08', { ex: [
    { t: 'cloze', s: 'Lima es ___ grande que Cusco.', a: ['más'], o: ['más', 'tan', 'muy'], nl: 'Lima is groter dan Cusco.', tag: 'comparatives' },
    { t: 'cloze', s: 'Mi barrio es tan tranquilo ___ el tuyo.', a: ['como'], o: ['como', 'que', 'de'], nl: 'Mijn wijk is net zo rustig als de jouwe.', tag: 'comparatives' },
    { t: 'cloze', s: 'Este café es ___ que el de ayer.', a: ['mejor'], o: ['mejor', 'más bueno', 'buenísimo'], nl: 'Deze koffie is beter dan die van gisteren.', tag: 'comparatives' },
    { t: 'mc', q: 'La comida aquí es ___. (heel lekker)', o: ['riquísima', 'muy riquísima', 'más rica'], tag: 'comparatives' },
    { t: 'mc', q: 'Medellín tiene más ___ dos millones de habitantes.', o: ['de', 'que', 'como'], x: 'Bij getallen: más de.', tag: 'comparatives' },
    { t: 'tr', nl: 'Bogotá is de grootste stad van Colombia.', a: ['Bogotá es la ciudad más grande de Colombia.'], tag: 'comparatives' }
  ] });
  X('a2-09', { ex: [
    { t: 'cloze', s: 'El próximo año ___ (yo) un trabajo nuevo.', h: 'tener', a: ['tendré'], nl: 'Volgend jaar heb ik een nieuwe baan.', tag: 'future' },
    { t: 'cloze', s: 'Mañana ___ calor en Monterrey.', h: 'hacer', a: ['hará'], nl: 'Morgen wordt het warm in Monterrey.', tag: 'future' },
    { t: 'cloze', s: '¿Qué ___ ustedes después de la universidad?', h: 'hacer', a: ['harán'], nl: 'Wat gaan jullie doen na de universiteit?', tag: 'future' },
    { t: 'cloze', s: 'Trabajo ___ ganar dinero.', a: ['para'], o: ['para', 'por'], nl: 'Ik werk om geld te verdienen.', tag: 'por-para' },
    { t: 'cloze', s: 'Gracias ___ tu ayuda.', a: ['por'], o: ['por', 'para'], nl: 'Bedankt voor je hulp.', tag: 'por-para' },
    { t: 'tr', nl: 'Ik zal je morgen bellen.', a: ['Te llamaré mañana.', 'Mañana te llamaré.', 'Te voy a llamar mañana.', 'Mañana te voy a llamar.'], tag: 'future' }
  ] });
  X('a2-10', { ex: [
    { t: 'cloze', s: '¡___ la puerta, por favor! (tú, cerrar)', a: ['Cierra'], nl: 'Doe de deur dicht, alsjeblieft!', tag: 'imperative' },
    { t: 'cloze', s: '___ aquí, señora. (sentarse, usted)', a: ['Siéntese'], nl: 'Gaat u hier zitten, mevrouw.', tag: 'imperative' },
    { t: 'cloze', s: '___ temprano, chicos. (venir, ustedes)', a: ['Vengan'], nl: 'Kom vroeg, jongens.', tag: 'imperative' },
    { t: 'mc', q: 'Imperativo van «hacer» voor tú:', o: ['haz', 'hace', 'haga'], tag: 'imperative' },
    { t: 'mc', q: '«Dímelo.» betekent:', o: ['Zeg het me.', 'Ik zeg het je.', 'Zeg het hem.'], tag: 'imperative' },
    { t: 'tr', nl: 'Neem de eerste straat rechts. (usted)', a: ['Tome la primera calle a la derecha.', 'Agarre la primera calle a la derecha.', 'Tome la primera a la derecha.'], tag: 'imperative' }
  ] });
  X('a2-11', { ex: [
    { t: 'cloze', s: 'No hay ___ en la oficina.', a: ['nadie'], o: ['nadie', 'alguien', 'nada'], nl: 'Er is niemand op kantoor.', tag: 'negation' },
    { t: 'cloze', s: 'No compré ___ en el mercado.', a: ['nada'], o: ['nada', 'algo', 'nunca'], nl: 'Ik heb niets op de markt gekocht.', tag: 'negation' },
    { t: 'cloze', s: '¿Tienes ___ libro de cocina?', a: ['algún'], o: ['algún', 'alguno', 'ningún'], nl: 'Heb je een kookboek?', x: 'Voor een mannelijk woord: algún, ningún.', tag: 'negation' },
    { t: 'cloze', s: '¿Quieres venir ___?', a: ['conmigo'], o: ['conmigo', 'con mí', 'con yo'], nl: 'Wil je met mij meekomen?', tag: 'prep-pron' },
    { t: 'mc', q: '«Tampoco» betekent:', o: ['ook niet', 'ook', 'nooit'], tag: 'negation' },
    { t: 'tr', nl: 'Ik heb nooit iemand gezien.', a: ['Nunca he visto a nadie.', 'Nunca vi a nadie.', 'No he visto nunca a nadie.', 'No vi nunca a nadie.'], tag: 'negation' }
  ] });
  X('a2-12', { ex: [
    { t: 'cloze', s: 'Este es el barrio ___ crecí.', a: ['donde'], o: ['donde', 'que', 'lo que'], nl: 'Dit is de wijk waar ik ben opgegroeid.', tag: 'relative' },
    { t: 'cloze', s: 'No entiendo ___ dices.', a: ['lo que'], o: ['lo que', 'que', 'qué'], nl: 'Ik begrijp niet wat je zegt.', tag: 'relative' },
    { t: 'cloze', s: 'En Chile ___ come mucho pan.', a: ['se'], o: ['se', 'le', 'uno se'], nl: 'In Chili eet men veel brood.', tag: 'se-impersonal' },
    { t: 'cloze', s: 'Me gusta la ciudad, ___ es un poco cara.', a: ['pero'], o: ['pero', 'porque', 'entonces'], nl: 'Ik vind de stad leuk, maar hij is wat duur.', tag: 'connectors' },
    { t: 'mc', q: 'No salí ___ estaba cansado.', o: ['porque', 'por eso', 'aunque'], tag: 'connectors' },
    { t: 'tr', nl: 'Hier spreekt men Spaans.', a: ['Aquí se habla español.', 'Acá se habla español.'], tag: 'se-impersonal' }
  ] });

  /* ======================= B1 ======================= */
  X('b1-01', { ex: [
    { t: 'cloze', s: 'Ojalá que ___ buen tiempo el sábado.', h: 'hacer', a: ['haga'], nl: 'Hopelijk is het zaterdag mooi weer.', tag: 'subj-wish' },
    { t: 'cloze', s: 'Mi jefa quiere que nosotros ___ más temprano.', h: 'empezar', a: ['empecemos'], nl: 'Mijn baas wil dat we eerder beginnen.', x: 'Empezar → empiece, maar nosotros: empecemos.', tag: 'subj-wish' },
    { t: 'cloze', s: 'Te recomiendo que ___ el ceviche.', h: 'probar', a: ['pruebes'], nl: 'Ik raad je aan de ceviche te proberen.', tag: 'subj-wish' },
    { t: 'mc', q: 'Subjuntivo van «estar» (yo):', o: ['esté', 'este', 'estoy'], x: 'Let op het accent: esté. «Este» is «deze».', tag: 'subj-wish' },
    { t: 'order', s: 'Espero que te vaya muy bien en el examen.', nl: 'Ik hoop dat je examen heel goed gaat.', tag: 'subj-wish' },
    { t: 'tr', nl: 'Ik wil dat je me helpt.', a: ['Quiero que me ayudes.', 'Necesito que me ayudes.'], tag: 'subj-wish' }
  ] });
  X('b1-02', { ex: [
    { t: 'cloze', s: 'No creo que Ana ___ razón.', h: 'tener', a: ['tenga'], nl: 'Ik denk niet dat Ana gelijk heeft.', tag: 'subj-opinion' },
    { t: 'cloze', s: 'Creo que Ana ___ razón.', h: 'tener', a: ['tiene'], nl: 'Ik denk dat Ana gelijk heeft.', x: 'Bevestigend creo que → indicativo.', tag: 'subj-opinion' },
    { t: 'cloze', s: 'Es importante que todos ___ a tiempo a la reunión.', h: 'llegar', a: ['lleguen'], nl: 'Het is belangrijk dat iedereen op tijd op de vergadering is.', tag: 'subj-opinion' },
    { t: 'cloze', s: 'Me alegra que ustedes ___ aquí.', h: 'estar', a: ['estén'], nl: 'Ik ben blij dat jullie hier zijn.', tag: 'subj-emotion' },
    { t: 'mc', q: 'Es verdad que el examen ___ difícil.', o: ['es', 'sea', 'ser'], x: 'Es verdad / es cierto / es obvio que → indicativo.', tag: 'subj-opinion' },
    { t: 'tr', nl: 'Het is mogelijk dat het morgen regent.', a: ['Es posible que llueva mañana.', 'Es posible que mañana llueva.', 'Puede que llueva mañana.', 'Puede ser que llueva mañana.'], tag: 'subj-opinion' }
  ] });
  X('b1-03', { ex: [
    { t: 'cloze', s: 'Cuando ___ a casa, te llamo.', h: 'llegar, yo', a: ['llegue'], nl: 'Als ik thuiskom, bel ik je.', tag: 'subj-time' },
    { t: 'cloze', s: 'Cuando ___ a casa, siempre te llamo.', h: 'llegar, yo', a: ['llego'], nl: 'Als ik thuiskom, bel ik je altijd.', x: 'Een gewoonte → indicativo.', tag: 'subj-time' },
    { t: 'cloze', s: 'Te lo explico para que lo ___.', h: 'entender', a: ['entiendas'], nl: 'Ik leg het je uit zodat je het begrijpt.', tag: 'subj-purpose' },
    { t: 'cloze', s: 'Salimos antes de que ___ a llover.', h: 'empezar', a: ['empiece'], nl: 'We gaan weg voordat het begint te regenen.', tag: 'subj-purpose' },
    { t: 'mc', q: 'En cuanto ___ el dinero, te pago.', o: ['tenga', 'tengo', 'tendré'], tag: 'subj-time' },
    { t: 'tr', nl: 'Bel me als je in Quito bent.', a: ['Llámame cuando estés en Quito.', 'Llámame cuando llegues a Quito.', 'Cuando estés en Quito, llámame.', 'Cuando llegues a Quito, llámame.'], tag: 'subj-time' }
  ] });
  X('b1-04', { ex: [
    { t: 'cloze', s: 'Yo que tú, ___ con ella.', h: 'hablar', a: ['hablaría'], nl: 'Als ik jou was, zou ik met haar praten.', tag: 'conditional' },
    { t: 'cloze', s: '¿___ (usted) cerrar la ventana, por favor?', h: 'poder', a: ['Podría'], nl: 'Zou u het raam dicht willen doen?', tag: 'conditional' },
    { t: 'cloze', s: 'Con más tiempo, nosotros ___ más.', h: 'viajar', a: ['viajaríamos'], nl: 'Met meer tijd zouden we meer reizen.', tag: 'conditional' },
    { t: 'mc', q: 'Condicional van «decir» (ellos):', o: ['dirían', 'decirían', 'dicerían'], tag: 'conditional' },
    { t: 'mc', q: '«Serían las diez cuando llegó.» betekent:', o: ['Het zal ongeveer tien uur geweest zijn toen hij kwam.', 'Het wordt tien uur als hij komt.', 'Het was precies tien uur.'], x: 'Condicional voor een vermoeden over het verleden.', tag: 'conditional' },
    { t: 'tr', nl: 'Ik zou graag een koffie willen.', a: ['Me gustaría un café.', 'Quisiera un café.', 'Me gustaría tomar un café.'], tag: 'conditional' }
  ] });
  X('b1-05', { ex: [
    { t: 'cloze', s: 'Cuando llegamos, la película ya ___.', h: 'empezar', a: ['había empezado'], nl: 'Toen we aankwamen, was de film al begonnen.', tag: 'pluperfect' },
    { t: 'cloze', s: 'Nunca ___ (yo) tanta nieve antes.', h: 'ver', a: ['había visto'], nl: 'Ik had nog nooit zoveel sneeuw gezien.', tag: 'pluperfect' },
    { t: 'cloze', s: 'Ellos ya se ___ cuando sonó la alarma.', h: 'despertar', a: ['habían despertado'], nl: 'Ze waren al wakker toen de wekker ging.', tag: 'pluperfect' },
    { t: 'mc', q: 'Pluscuamperfecto van «hacer» (tú):', o: ['habías hecho', 'habías hacido', 'hubiste hecho'], tag: 'pluperfect' },
    { t: 'order', s: 'Me dijo que ya había comido.', nl: 'Hij zei dat hij al had gegeten.', tag: 'pluperfect' },
    { t: 'tr', nl: 'Ze had haar paspoort thuis vergeten.', a: ['Había olvidado su pasaporte en casa.', 'Se le había olvidado el pasaporte en casa.', 'Ella había olvidado su pasaporte en casa.', 'Había dejado su pasaporte en casa.'], tag: 'pluperfect' }
  ] });
  X('b1-06', { ex: [
    { t: 'cloze', s: '¡No ___ tan rápido! (tú, manejar)', a: ['manejes'], nl: 'Rij niet zo hard!', tag: 'neg-imperative' },
    { t: 'cloze', s: 'No ___ nada a nadie. (tú, decir)', a: ['digas'], nl: 'Zeg niets tegen niemand.', tag: 'neg-imperative' },
    { t: 'cloze', s: 'Por favor, no ___ aquí. (ustedes, fumar)', a: ['fumen'], nl: 'Alstublieft niet roken hier.', tag: 'neg-imperative' },
    { t: 'mc', q: 'Ontkenning van «Dímelo»:', o: ['No me lo digas.', 'No dímelo.', 'No me lo dices.'], tag: 'neg-imperative' },
    { t: 'mc', q: '«No te vayas.» betekent:', o: ['Ga niet weg.', 'Je gaat niet weg.', 'Ga weg.'], tag: 'neg-imperative' },
    { t: 'tr', nl: 'Maak je geen zorgen, alles komt goed.', a: ['No te preocupes, todo va a salir bien.', 'No te preocupes, todo saldrá bien.', 'No te preocupes, todo va a estar bien.', 'Tranquilo, todo va a salir bien.'], tag: 'neg-imperative' }
  ] });
  X('b1-07', { ex: [
    { t: 'cloze', s: '«Estoy cansada.» → Ella dijo que ___ cansada.', a: ['estaba'], o: ['estaba', 'está', 'estuvo'], nl: 'Ze zei dat ze moe was.', tag: 'reported' },
    { t: 'cloze', s: '«Voy a llamar.» → Dijo que ___ a llamar.', a: ['iba'], o: ['iba', 'va', 'fue'], nl: 'Hij zei dat hij zou bellen.', tag: 'reported' },
    { t: 'cloze', s: '«Lo terminaré mañana.» → Dijo que lo ___ al día siguiente.', a: ['terminaría'], o: ['terminaría', 'terminará', 'terminaba'], nl: 'Hij zei dat hij het de volgende dag zou afmaken.', tag: 'reported' },
    { t: 'cloze', s: '«Ven a las ocho.» → Me pide que ___ a las ocho.', a: ['venga'], o: ['venga', 'vengo', 'ven'], nl: 'Ze vraagt me om acht uur te komen.', x: 'Een verzoek doorgeven: pedir que + subjuntivo.', tag: 'reported' },
    { t: 'mc', q: '«¿Tienes hambre?» → Me preguntó ___ tenía hambre.', o: ['si', 'que', 'qué'], tag: 'reported' },
    { t: 'tr', nl: 'Hij zegt dat hij morgen komt.', a: ['Dice que viene mañana.', 'Dice que vendrá mañana.', 'Dice que va a venir mañana.'], x: 'Dice que (heden) → geen tijdsverschuiving.', tag: 'reported' }
  ] });
  X('b1-08', { ex: [
    { t: 'cloze', s: 'Si ___ el bus, llegaremos tarde.', h: 'perder, nosotros', a: ['perdemos'], nl: 'Als we de bus missen, komen we te laat.', x: 'Si + presente, nooit si + futuro.', tag: 'si-clause' },
    { t: 'cloze', s: 'Si reciclamos más, ___ menos basura.', h: 'haber', a: ['habrá'], nl: 'Als we meer recyclen, zal er minder afval zijn.', tag: 'si-clause' },
    { t: 'cloze', s: 'Te presto el carro siempre que lo ___ con cuidado.', h: 'manejar', a: ['manejes'], nl: 'Ik leen je de auto, mits je voorzichtig rijdt.', tag: 'subj-opinion' },
    { t: 'mc', q: 'No iremos a menos que ___ buen tiempo.', o: ['haga', 'hace', 'hará'], tag: 'subj-opinion' },
    { t: 'order', s: 'Si apagas la luz, ahorras energía.', nl: 'Als je het licht uitdoet, bespaar je energie.', tag: 'si-clause' },
    { t: 'tr', nl: 'Als je wilt, kunnen we samen gaan.', a: ['Si quieres, podemos ir juntos.', 'Si quieres podemos ir juntos.', 'Si quieres, podemos ir juntas.', 'Podemos ir juntos si quieres.'], tag: 'si-clause' }
  ] });
  X('b1-09', { ex: [
    { t: 'cloze', s: 'Cuando vio el precio, se ___ pálido.', a: ['puso'], o: ['puso', 'volvió', 'hizo'], nl: 'Toen hij de prijs zag, werd hij bleek.', x: 'Ponerse = een tijdelijke verandering (kleur, stemming).', tag: 'become' },
    { t: 'cloze', s: 'Con los años, mi abuelo se ___ muy sabio.', a: ['volvió'], o: ['volvió', 'puso', 'quedó'], nl: 'Met de jaren werd mijn opa erg wijs.', tag: 'become' },
    { t: 'cloze', s: 'Después del accidente se ___ ciego.', a: ['quedó'], o: ['quedó', 'puso', 'hizo'], nl: 'Na het ongeluk werd hij blind.', tag: 'become' },
    { t: 'cloze', s: 'Ella se ___ médica después de muchos años de estudio.', a: ['hizo'], o: ['hizo', 'puso', 'quedó'], nl: 'Na jaren studie werd ze arts.', x: 'Hacerse = worden door eigen inzet.', tag: 'become' },
    { t: 'mc', q: '«Juan es listo» vs. «Juan está listo»:', o: ['slim vs. klaar', 'klaar vs. slim', 'allebei slim'], tag: 'ser-estar' },
    { t: 'tr', nl: 'Ik word nerveus als ik moet spreken.', a: ['Me pongo nervioso cuando tengo que hablar.', 'Me pongo nerviosa cuando tengo que hablar.', 'Me pongo nervioso cuando hablo.', 'Cuando tengo que hablar me pongo nervioso.'], tag: 'become' }
  ] });
  X('b1-10', { ex: [
    { t: 'cloze', s: 'Aunque ___ cansado, voy a ir. (ik ben het echt)', h: 'estar', a: ['estoy'], nl: 'Hoewel ik moe ben, ga ik.', x: 'Een feit → aunque + indicativo.', tag: 'argument' },
    { t: 'cloze', s: 'Aunque ___ mañana, iremos a la playa. (misschien)', h: 'llover', a: ['llueva'], nl: 'Zelfs als het morgen regent, gaan we naar het strand.', x: 'Onzeker → aunque + subjuntivo.', tag: 'argument' },
    { t: 'mc', q: 'Welk woord leidt een tegenargument in?', o: ['Sin embargo', 'Además', 'Por lo tanto'], tag: 'argument' },
    { t: 'mc', q: '«Por lo tanto» betekent:', o: ['daarom', 'bovendien', 'hoewel'], tag: 'argument' },
    { t: 'order', s: 'Por un lado es barato, pero por otro lado es lento.', nl: 'Aan de ene kant is het goedkoop, maar aan de andere kant is het traag.', tag: 'argument' },
    { t: 'tr', nl: 'Daar ben ik het niet mee eens.', a: ['No estoy de acuerdo con eso.', 'No estoy de acuerdo.', 'Con eso no estoy de acuerdo.'], tag: 'argument' }
  ] });
  /* ======================= A1 · voorstellen van Lupe (24 nov 2026) ======================= */
  // Wat er al verwerkt is, zodat Lupe in haar rapport/voorstellen niet opnieuw hetzelfde voorstelt
  // (oude foutcijfers blijven namelijk staan). Bij een nieuwe ronde: regel toevoegen of bijwerken.
  // date = moment van mergen (UTC). Punten zonder nieuwe fouten daarna laat het rapport voor Lupe weg.
  S.reworked = (S.reworked || []).concat([
    { tag: 'contractions', unit: 'a1-04', v: '1.63.1', date: '2026-11-24T21:19:00Z', what: 'uitleg al/del + uitzondering bij namen, ±20 invul-, meerkeuze- en vertaaloefeningen' },
    { tag: 'hay-estar', unit: 'a1-04', v: '1.63.2', date: '2026-11-24T21:28:00Z', what: 'korte regel hay vs. estar (nooit ser voor een plek, wél es bij een evenement: ¿dónde es la fiesta?), «¿Qué hay para ver?», ±22 oefeningen met keuze hay/está/es' },
    { tag: 'stem-change', unit: 'a1-07', v: '1.63.2', date: '2026-11-24T21:28:00Z', what: 'invuloefeningen recomendar/preferir/empezar (e → ie) met yo/usted/ustedes/nosotros' },
    { tag: 'pres-regular', unit: 'a1-05', v: '1.63.2', date: '2026-11-24T21:28:00Z', what: 'waarschuwing «trabajando» ≠ «ik werk» (trabajo) + oefeningen yo/usted/nosotros' },
    { tag: 'connectors', unit: 'a2-12', v: '1.63.2', date: '2026-11-24T21:28:00Z', what: 'uitleg «que» na creer/pensar/decir (nooit weglaten) + está vs. esta, 5 oefeningen' },
    { tag: 'tu-usted', unit: 'a1-01', v: '1.63.2', date: '2026-11-24T21:28:00Z', what: 'don/doña alleen voor een ander, nooit voor jezelf, 3 oefeningen' },
    { tag: 'conj', unit: 'a1-04', v: '1.63.3', date: '2026-11-24T21:36:00Z', what: '8 typoefeningen gemengd vervoegen (ser, estar, ir, vivir, tener) in een stad-context' },
    { tag: 'plural', unit: 'a1-02', v: '1.63.3', date: '2026-11-24T21:36:00Z', what: '6 typoefeningen meervoud (-s, -es, -z → -ces) met beroepen en personen' },
    { tag: 'possessive', unit: 'a1-03', v: '1.63.3', date: '2026-11-24T21:36:00Z', what: '6 oefeningen mi/tu/su/nuestro, su = zijn/haar/uw/hun' },
    { tag: 'hay-estar', unit: 'a1-04', v: '1.64.2', date: '2026-11-25T00:40:00Z', what: 'beslisregel bepaald (el/la/mi/ese/naam) → está, onbepaald (un/una/geen lidwoord/getal) → hay; woordtegels en vertaalzinnen; ¿Dónde queda…? goed' },
    { tag: 'contractions', unit: 'a1-04', v: '1.64.2', date: '2026-11-25T00:40:00Z', what: 'meervoud zonder samentrekking (de los, a las) en al centro, 7 oefeningen' },
    { tag: 'conj', unit: 'a1-04', v: '1.64.2', date: '2026-11-25T00:40:00Z', what: 'tabel estar + llamarse (me/te/se) en 8 invuloefeningen met de persoon in de zin' },
    { ids: ['w|a1-04|48', 'w|a1-04|29'], v: '1.64.2', date: '2026-11-25T00:40:00Z', what: '¿puede ayudarme? telt goed; hay blijft hay bij meervoud; zinnen met enfrente de' },
    { tag: 'numbers', unit: 'a1-03', v: '1.64.2', date: '2026-11-25T00:40:00Z', what: 'uitzondering un vóór een zelfstandig naamwoord (ochenta y un años), 5 typoefeningen' },
    { tag: 'gender', unit: 'a1-02', v: '1.65.1', date: '2026-11-25T00:52:00Z', what: '-ma-woorden in zinnen (el/un + mannelijk bijv. nw. typen) en vrouwelijke beroepen: -o → -a, -or → -ora, ⚠ -tor → -triz, -ista/-e gelijk' },
    { tag: 'articles', unit: 'a1-02', v: '1.65.1', date: '2026-11-25T00:52:00Z', what: 'beroepszinnen als woordtegels, vertalen en dictee (el señor López es ingeniero, soy cocinero), spelling beroepen' },
    { tag: 'prepositions', unit: 'a1-04', v: '1.65.1', date: '2026-11-25T00:52:00Z', what: 'está of hay met plaatsvoorzetsels (encima de, detrás de, al lado de, enfrente de), 5 meerkeuze' },
    { ids: ['w|a1-04|48', 'w|a1-04|29', 'w|a1-04|37'], v: '1.65.1', date: '2026-11-25T00:52:00Z', what: 'dicteezinnen met hay una enfrente del banco, la catedral en ¿me puede ayudar?' },
    { tag: 'hay-estar', unit: 'a1-04', v: '1.65.2', date: '2026-11-25T01:20:00Z', what: '5 vrije typvertalingen hay un/una/dos + enfrente de (⚠ hay uno zonder zelfst. nw.), no hay ningún' },
    { tag: 'ser-estar', unit: 'a1-04', v: '1.65.2', date: '2026-11-25T01:20:00Z', what: '4 typvertalingen ¿Dónde está/están…? met accent (locatie = estar, nooit ¿dónde es?)' },
    { tag: 'articles', unit: 'a1-02', v: '1.63.1', date: '2026-11-24T21:19:00Z', what: 'uitleg wél/géén lidwoord (beroep na ser, na gustar), ±15 oefeningen in a1-02 en a1-06' },
    { tag: 'gender', unit: 'a1-02', v: '1.63.1', date: '2026-11-24T21:19:00Z', what: 'lijstje woorden op -ma (el problema, el idioma…) met oefeningen' },
    { tag: 'adj-agree', unit: 'a1-03', v: '1.62.0', date: '2026-11-24T20:57:00Z', what: 'uitleg bijvoeglijke naamwoorden in het meervoud, 8 oefeningen' },
    { tag: 'numbers', unit: 'a1-03', v: '1.63.1', date: '2026-11-24T21:19:00Z', what: 'uitleg getallen 30–99 (sesenta/setenta), 12 oefeningen' },
    { tag: 'weather', unit: 'a1-10', v: '1.62.0', date: '2026-11-24T20:57:00Z', what: 'uitleg hace bij het weer, oefeningen' },
    { tag: 'ir-a', unit: 'a1-10', v: '1.62.0', date: '2026-11-24T20:57:00Z', what: 'ir a + infinitief, 7 oefeningen' },
    { tag: 'questions', unit: 'a1-10', v: '1.62.0', date: '2026-11-24T20:57:00Z', what: 'cuánto/cuánta/cuántos/cuántas, 7 oefeningen' },
    { ids: ['w|a1-01|17'], v: '1.62.0', date: '2026-11-24T20:57:00Z', what: '«mucho gusto» telt goed' },
    { ids: ['w|a1-03|32', 'w|a1-03|37', 'w|a1-03|47', 'w|a1-03|48'], v: '1.63.1', date: '2026-11-24T21:19:00Z', what: 'suegro, divorciado, carnal en ñaña in voorbeeldzinnen geoefend' }
  ]);
  // A1 · 2 Personas y profesiones: wanneer wél en wanneer géén lidwoord
  X('a1-02', {
    grammar: [
      { t: 'Wél of géén lidwoord?', es: '¿Con o sin artículo?',
        html: `<p>Het Spaans gebruikt <b>vaker een lidwoord</b> dan het Nederlands:</p>
<p>✅ Als je iets <b>in het algemeen</b> bedoelt: <i><b>La</b> gente aquí es muy simpática. <b>Los</b> médicos trabajan mucho.</i></p>
<p>✅ Bij <b>señor / señora + naam</b> als je óver iemand praat: <i><b>La</b> señora García es abogada.</i> (Spreek je iemand direct aan, dan zonder: <i>Buenos días, señora García.</i>)</p>
<p>✅ Na <b>gustar</b> en <b>encantar</b>: <i>Me gusta <b>el</b> trabajo. Me gustan <b>los</b> tacos.</i></p>
<p>❌ Géén lidwoord bij een beroep of nationaliteit na <b>ser</b>: <i>Soy médico. Es argentina.</i> Maar mét een bijvoeglijk naamwoord erbij wel <i>un/una</i>: <i>Es <b>un</b> médico excelente.</i></p>`,
        sum: 'Lo general lleva artículo (la gente, los tacos). La profesión después de «ser», no: soy médico.' },
      { t: 'Woorden op -ma: vaak mannelijk', es: 'El problema, el idioma…',
        html: `<p>Veel woorden op <b>-ma</b> komen uit het Grieks en zijn <b>mannelijk</b>, ook al eindigen ze op -a. Leer ze met <i>el</i> erbij.</p>
<p>⚠️ Niet alle: <i>la cama</i> (het bed), <i>la forma</i> (de vorm) en <i>la mamá</i> zijn gewoon vrouwelijk.</p>`,
        table: [['mannelijk (el)', 'betekenis'], ['el problema', 'het probleem'], ['el idioma', 'de taal'], ['el sistema', 'het systeem'], ['el programa', 'het programma'], ['el tema', 'het onderwerp'], ['el clima', 'het klimaat / weer'], ['el drama', 'het drama']],
        sum: 'El problema, el idioma, el sistema, el tema, el clima: masculinos.' }
    ],
    ex: [
      { t: 'mc', q: 'Welke zin is goed?', o: ['La señora García es abogada.', 'Señora García es abogada.', 'La señora García es una abogada.'], x: 'Over iemand praten: la señora García. Beroep na ser: zonder lidwoord.', tag: 'articles' },
      { t: 'mc', q: '«Hij is een uitstekende arts.»', o: ['Es un médico excelente.', 'Es médico excelente.', 'Es el médico excelente.'], x: 'Beroep mét bijvoeglijk naamwoord: dan wél un/una.', tag: 'articles' },
      { t: 'cloze', s: '___ profesores de mi universidad son muy simpáticos.', a: ['Los'], o: ['Los', 'Las', 'El'], nl: 'De docenten van mijn universiteit zijn heel aardig.', tag: 'articles' },
      { t: 'cloze', s: '___ gente en Lima es muy amable.', a: ['La'], o: ['La', 'El', 'Los'], nl: 'De mensen in Lima zijn heel vriendelijk.', x: 'La gente is enkelvoud en vrouwelijk, en krijgt in het Spaans een lidwoord.', tag: 'articles' },
      { t: 'cloze', s: 'Me gusta ___ trabajo de periodista.', a: ['el'], o: ['el', 'la', 'un'], nl: 'Ik vind het werk van journalist leuk.', x: 'Na gustar komt een lidwoord: me gusta el trabajo.', tag: 'articles' },
      { t: 'cloze', s: 'A Andrés le gustan ___ ciudades grandes.', a: ['las'], o: ['las', 'los', 'la'], nl: 'Andrés houdt van grote steden.', tag: 'articles' },
      { t: 'mc', q: '«Mijn zus is lerares.»', o: ['Mi hermana es profesora.', 'Mi hermana es una profesora.', 'Mi hermana es la profesora.'], tag: 'articles' },
      { t: 'tr', nl: 'Meneer López is ingenieur.', a: ['El señor López es ingeniero.'], x: 'El señor López (over iemand), ingeniero zonder lidwoord.', tag: 'articles' },
      { t: 'mc', q: '«Mijn zus is dokter.»', o: ['Mi hermana es doctora.', 'Mi hermana es una doctora.', 'Mi hermana es la doctora.'], x: 'Beroep na ser: zonder lidwoord.', tag: 'articles' },
      { t: 'cloze', s: '___ problema es grande.', a: ['El'], o: ['El', 'La', 'Los'], nl: 'Het probleem is groot.', x: 'Problema eindigt op -a, maar is mannelijk.', tag: 'gender' },
      { t: 'cloze', s: 'Me gusta ___ café.', a: ['el'], o: ['el', 'la', 'un'], nl: 'Ik hou van koffie.', tag: 'articles' },
      { t: 'cloze', s: 'Me gusta ___ música.', a: ['la'], o: ['la', 'el', 'los'], nl: 'Ik hou van muziek.', tag: 'articles' },
      { t: 'tr', nl: 'Pedro is kok.', a: ['Pedro es cocinero.'], x: 'Beroep na ser: zonder lidwoord.', tag: 'articles' },
      { t: 'cloze', s: 'El español es ___ idioma muy bonito.', a: ['un'], o: ['un', 'una', 'unos'], nl: 'Spaans is een heel mooie taal.', x: 'El idioma is mannelijk: un idioma.', tag: 'gender' },
      { t: 'cloze', s: '___ tema de hoy es la familia.', a: ['El'], o: ['El', 'La', 'Los'], nl: 'Het onderwerp van vandaag is de familie.', tag: 'gender' },
      { t: 'mc', q: 'Welke is vrouwelijk?', o: ['la cama', 'el problema', 'el sistema'], x: 'Cama is gewoon vrouwelijk; problema en sistema zijn mannelijk.', tag: 'gender' },
      { t: 'tr', nl: 'Ik ben student.', a: ['Soy estudiante.', 'Yo soy estudiante.'], x: 'Beroep/studie na ser: zonder lidwoord.', tag: 'articles' }
    ]
  });

  // A1 · 3 Mi familia: bijvoeglijke naamwoorden in het meervoud
  X('a1-03', {
    grammar: [
      { t: 'Bijvoeglijke naamwoorden in het meervoud', es: 'Adjetivos en plural',
        html: `<p>Gaat het over meer personen of dingen, dan krijgt ook het bijvoeglijk naamwoord een meervoud: <b>-o → -os</b>, <b>-a → -as</b>, <b>-e → -es</b>, medeklinker <b>+ -es</b>.</p>
<p>Een <b>gemengde groep</b> (man + vrouw) krijgt de mannelijke vorm: <i>mi hermano y mi hermana → mis hermanos viven <b>solos</b></i>.</p>`,
        table: [['enkelvoud', 'meervoud'], ['mi primo es alto', 'mis primos son altos'], ['mi tía es simpática', 'mis tías son simpáticas'], ['mi abuelo es inteligente', 'mis abuelos son inteligentes'], ['mi hermana es joven', 'mis hermanas son jóvenes']],
        sum: 'Mis hermanos viven solos. Mis abuelas son muy simpáticas.' },
      { t: 'Getallen 30–99', es: 'Los números del 30 al 99',
        html: `<p>Vanaf 31 maak je getallen met <b>tiental + y + eenheid</b>, in drie losse woorden: <i>treinta <b>y</b> uno, cuarenta <b>y</b> siete, setenta <b>y</b> seis</i>. (16–29 schrijf je juist als één woord: <i>veintiséis</i>.)</p>
<p>⚠️ Let op de tientallen die op elkaar lijken: <b>sesenta</b> (60) en <b>setenta</b> (70).</p>`,
        table: [['tiental', '', 'voorbeeld'], ['30', 'treinta', '34 treinta y cuatro'], ['40', 'cuarenta', '47 cuarenta y siete'], ['50', 'cincuenta', '58 cincuenta y ocho'], ['60', 'sesenta', '63 sesenta y tres'], ['70', 'setenta', '76 setenta y seis'], ['80', 'ochenta', '85 ochenta y cinco'], ['90', 'noventa', '99 noventa y nueve']],
        sum: 'Cuarenta y siete, setenta y seis, noventa y nueve: siempre con «y».' }
    ],
    ex: [
      { t: 'cloze', s: 'Mis hermanos viven ___.', h: 'solo', a: ['solos'], nl: 'Mijn broer en zus wonen alleen.', x: 'Gemengde groep → mannelijk meervoud: solos.', tag: 'adj-agree' },
      { t: 'cloze', s: 'Mis abuelas son muy ___.', h: 'simpático', a: ['simpáticas'], nl: 'Mijn oma’s zijn heel aardig.', tag: 'adj-agree' },
      { t: 'cloze', s: 'Mis primos son ___.', h: 'alto', a: ['altos'], nl: 'Mijn neven zijn lang.', tag: 'adj-agree' },
      { t: 'cloze', s: 'Mis tías son ___.', h: 'joven', a: ['jóvenes'], nl: 'Mijn tantes zijn jong.', x: 'Joven → jóvenes: het accent komt erbij om de klemtoon te houden.', tag: 'adj-agree' },
      { t: 'cloze', s: 'Los perros de mi tío son muy ___.', h: 'grande', a: ['grandes'], nl: 'De honden van mijn oom zijn heel groot.', tag: 'adj-agree' },
      { t: 'mc', q: '«Mijn broer en mijn zus zijn getrouwd.»', o: ['Mi hermano y mi hermana están casados.', 'Mi hermano y mi hermana están casadas.', 'Mi hermano y mi hermana están casado.'], x: 'Man + vrouw samen → mannelijk meervoud.', tag: 'adj-agree' },
      { t: 'tr', nl: 'Mijn ouders zijn heel aardig.', a: ['Mis papás son muy simpáticos.', 'Mis padres son muy simpáticos.', 'Mis papás son muy amables.', 'Mis padres son muy amables.'], tag: 'adj-agree' },
      { t: 'tr', nl: 'Mijn zussen zijn lang.', a: ['Mis hermanas son altas.'], tag: 'adj-agree' },
      { t: 'cloze', s: 'Mi abuelo tiene ___ años. (76)', a: ['setenta y seis'], nl: 'Mijn opa is 76 jaar.', x: '70 = setenta (niet sesenta) + y + seis.', tag: 'numbers' },
      { t: 'cloze', s: 'Mi tía tiene ___ años. (47)', a: ['cuarenta y siete'], nl: 'Mijn tante is 47 jaar.', tag: 'numbers' },
      { t: 'cloze', s: 'Mi papá tiene ___ años. (63)', a: ['sesenta y tres'], nl: 'Mijn vader is 63 jaar.', tag: 'numbers' },
      { t: 'cloze', s: 'Mi abuela tiene ___ años. (85)', a: ['ochenta y cinco'], nl: 'Mijn oma is 85 jaar.', tag: 'numbers' },
      { t: 'cloze', s: 'Mi mamá tiene ___ años. (58)', a: ['cincuenta y ocho'], nl: 'Mijn moeder is 58 jaar.', tag: 'numbers' },
      { t: 'mc', q: 'Hoe schrijf je 76?', o: ['setenta y seis', 'sesenta y seis', 'setentaiseis'], x: '70 = setenta, 60 = sesenta.', tag: 'numbers' },
      { t: 'mc', q: 'Hoe schrijf je 94?', o: ['noventa y cuatro', 'nueventa y cuatro', 'noventicuatro'], tag: 'numbers' },
      { t: 'mc', q: '«sesenta y ocho» is…', o: ['68', '78', '86'], tag: 'numbers' },
      { t: 'tr', nl: 'Mijn opa is negenenveertig jaar.', a: ['Mi abuelo tiene cuarenta y nueve años.', 'Mi abuelo tiene 49 años.'], tag: 'numbers' },
      { t: 'cloze', s: 'Mi profesor tiene ___ años. (53)', a: ['cincuenta y tres'], nl: 'Mijn leraar is 53 jaar.', tag: 'numbers' },
      { t: 'cloze', s: 'Mi bisabuela tiene ___ años. (81)', a: ['ochenta y un', 'ochenta y uno'], nl: 'Mijn overgrootmoeder is 81 jaar.', x: 'Voor een mannelijk woord (años) wordt uno → un: ochenta y un años.', tag: 'numbers' },
      { t: 'cloze', s: 'Mi prima tiene ___ años. (29)', a: ['veintinueve'], nl: 'Mijn nicht is 29 jaar.', x: 'Tot en met 29 één woord: veintinueve.', tag: 'numbers' },
      // familiewoorden die vaak misgaan (Lupe-rapport): in een zin
      { t: 'tr', nl: 'Mijn schoonmoeder kookt heel lekker.', a: ['Mi suegra cocina muy rico.', 'Mi suegra cocina muy bien.', 'Mi suegra cocina riquísimo.'], tag: 'vocab' },
      { t: 'cloze', s: 'El papá de mi esposa es mi ___.', a: ['suegro'], nl: 'De vader van mijn vrouw is mijn schoonvader.', tag: 'vocab' },
      { t: 'tr', nl: 'Mijn ouders zijn gescheiden.', a: ['Mis papás están divorciados.', 'Mis padres están divorciados.', 'Mis papás son divorciados.', 'Mis padres son divorciados.'], x: 'In Latijns-Amerika meestal: están divorciados.', tag: 'vocab' },
      { t: 'cloze', s: 'Mi tía está ___.', h: 'divorciado', a: ['divorciada'], nl: 'Mijn tante is gescheiden.', tag: 'adj-agree' },
      { t: 'mc', q: 'Een Mexicaan zegt «Mi carnal vive en Monterrey». Wie is dat?', o: ['zijn broer of heel goede vriend', 'zijn vader', 'zijn buurman'], tag: 'vocab' },
      { t: 'mc', q: 'Een Ecuadoriaanse zegt «Mi ñaña tiene veinte años». Wie is dat?', o: ['haar zus', 'haar oma', 'haar dochter'], x: 'Ñaña = zus, ñaño = broer (Ecuador, informeel).', tag: 'vocab' }
    ]
  });

  // A1 · 4 Mi ciudad: al / del (en wanneer níet) + hay vs. estar
  X('a1-04', {
    grammar: [
      { t: 'al en del: wanneer wel, wanneer niet', es: '¿Al, a la, del, de la?',
        html: `<p><b>a + el = al</b> en <b>de + el = del</b>. Dat is verplicht: <s>a el</s> en <s>de el</s> schrijf je nooit.</p>
<p>⚠️ Het gebeurt <b>alleen bij el</b>. Bij <b>la</b>, <b>los</b> en <b>las</b> blijven de woordjes los: <i>a la plaza, de la iglesia, a los parques, de las tiendas</i>.</p>
<p>📌 Ook <b>niet</b> als <i>El</i> bij een <b>naam</b> hoort (met hoofdletter): <i>Viajo <b>a El</b> Salvador. Leo una noticia <b>de El</b> Tiempo</i> (een Colombiaanse krant).</p>`,
        table: [['', 'a (naar)', 'de (van / uit)'], ['el museo', 'al museo', 'del museo'], ['la plaza', 'a la plaza', 'de la plaza'], ['los parques', 'a los parques', 'de los parques'], ['las tiendas', 'a las tiendas', 'de las tiendas']],
        ex: [['Voy al museo y vengo del parque.', 'Ik ga naar het museum en ik kom van het park.'], ['El banco está enfrente de la iglesia.', 'De bank is tegenover de kerk.']],
        sum: 'Solo con «el»: al, del. Con la, los, las no se junta nada.' },
      { t: 'Kort: hay = er is · estar = waar het is', es: 'Hay o está: la regla corta',
        html: `<p><b>hay</b> = <i>er is / er zijn</i>: je vertelt dát iets er is (iets nieuws, met <i>un/una</i>, een getal, of zonder lidwoord). Na <i>hay</i> komt nooit <s>el/la</s>.</p>
<p><b>estar</b> = <i>waar</i> iets bekends is (met <i>el/la</i>, <i>mi/tu</i> of een naam).</p>
<p>❌ <b>ser</b> gebruik je níet voor de plek van een gebouw of ding: <i>¿Dónde <b>está</b> el hospital?</i>, nooit <s>¿dónde es?</s>. Kort: <b>¿Dónde está + el/la/mi …?</b> en <b>¿Hay + un/una/mucho …?</b></p>`,
        table: [['hay (er is …)', 'estar (waar is …)'], ['¿Qué hay para ver aquí?', '¿Dónde está el museo?'], ['Hay un mercado en el centro.', 'El mercado está en el centro.'], ['Hay muchos restaurantes.', 'Los restaurantes están en la plaza.'], ['No hay supermercado.', 'Mi casa está cerca.']],
        sum: '«Hay» dice que algo existe; «estar» dice dónde está algo conocido.' }
    ],
    ex: [
      // al / del
      { t: 'cloze', s: 'Voy ___ museo.', a: ['al'], o: ['al', 'a el', 'a la'], nl: 'Ik ga naar het museum.', tag: 'contractions' },
      { t: 'cloze', s: 'Vengo ___ parque.', a: ['del'], o: ['del', 'de el', 'de la'], nl: 'Ik kom van het park.', tag: 'contractions' },
      { t: 'cloze', s: 'Vamos ___ plaza.', a: ['a la'], o: ['a la', 'al', 'a el'], nl: 'We gaan naar het plein.', x: 'Bij la geen samentrekking: a la plaza.', tag: 'contractions' },
      { t: 'cloze', s: 'La parada está enfrente ___ estación.', a: ['de la'], o: ['de la', 'del', 'de el'], nl: 'De halte is tegenover het station.', x: 'La estación is vrouwelijk: de la, niet del.', tag: 'contractions' },
      { t: 'cloze', s: 'El hotel está cerca ___ mercados.', a: ['de los'], o: ['de los', 'del', 'dels'], nl: 'Het hotel is dicht bij de markten.', x: 'Bij los geen samentrekking: de los.', tag: 'contractions' },
      { t: 'cloze', s: 'Mañana vamos ___ tiendas del centro.', a: ['a las'], o: ['a las', 'al', 'a los'], nl: 'Morgen gaan we naar de winkels in het centrum.', tag: 'contractions' },
      { t: 'cloze', s: 'El cajero está al lado ___ hospital.', a: ['del'], o: ['del', 'de la', 'de el'], nl: 'De geldautomaat is naast het ziekenhuis.', tag: 'contractions' },
      { t: 'mc', q: 'Welke zin is goed?', o: ['Voy al banco.', 'Voy a el banco.', 'Voy del banco.'], x: 'a + el = al, altijd.', tag: 'contractions' },
      { t: 'mc', q: 'Welke zin is goed?', o: ['Salgo de la farmacia.', 'Salgo del farmacia.', 'Salgo de el farmacia.'], x: 'La farmacia → de la farmacia. Del alleen bij el.', tag: 'contractions' },
      { t: 'tr', nl: 'Ik ga naar het museum en ik kom van het park.', a: ['Voy al museo y vengo del parque.', 'Yo voy al museo y vengo del parque.'], tag: 'contractions' },
      { t: 'tr', nl: 'We gaan naar het centrum.', a: ['Vamos al centro.', 'Nosotros vamos al centro.'], tag: 'contractions' },
      { t: 'order', s: 'El museo está lejos del centro.', nl: 'Het museum is ver van het centrum.', tag: 'contractions' },
      // hay vs. estar
      { t: 'cloze', s: '¿Qué ___ para ver aquí?', a: ['hay'], o: ['hay', 'está', 'es'], nl: 'Wat is er hier te zien?', tag: 'hay-estar' },
      { t: 'cloze', s: '¿Dónde ___ el museo?', a: ['está'], o: ['está', 'hay', 'es'], nl: 'Waar is het museum?', tag: 'hay-estar' },
      { t: 'cloze', s: 'En el centro ___ muchos restaurantes.', a: ['hay'], o: ['hay', 'están', 'son'], nl: 'In het centrum zijn veel restaurants.', tag: 'hay-estar' },
      { t: 'cloze', s: 'Los restaurantes ___ en la plaza.', a: ['están'], o: ['están', 'hay', 'son'], nl: 'De restaurants zijn op het plein.', x: 'Los restaurantes (bekend, met los) → estar.', tag: 'hay-estar' },
      { t: 'cloze', s: 'En mi calle no ___ supermercado.', a: ['hay'], o: ['hay', 'está', 'es'], nl: 'In mijn straat is geen supermarkt.', x: 'Ontkenning: no hay, vaak zonder lidwoord.', tag: 'hay-estar' },
      { t: 'cloze', s: '¿Dónde ___ mi celular? No lo encuentro.', a: ['está'], o: ['está', 'hay', 'es'], nl: 'Waar is mijn mobiel? Ik kan hem niet vinden.', tag: 'hay-estar' },
      { t: 'mc', q: 'Welke zin is goed?', o: ['La catedral está en la plaza.', 'Hay la catedral en la plaza.', 'La catedral hay en la plaza.'], x: 'Na hay nooit el/la. Een bekend gebouw → estar.', tag: 'hay-estar' },
      { t: 'mc', q: 'Welke zin is goed?', o: ['Hay dos parques cerca.', 'Están dos parques cerca.', 'Son dos parques cerca.'], x: 'Een getal (iets nieuws noemen) → hay.', tag: 'hay-estar' },
      { t: 'tr', nl: 'Wat is er hier te zien?', a: ['¿Qué hay para ver aquí?', '¿Qué hay para ver por aquí?', '¿Qué hay que ver aquí?'], tag: 'hay-estar' },
      { t: 'tr', nl: 'Er is een markt in het centrum.', a: ['Hay un mercado en el centro.', 'En el centro hay un mercado.'], tag: 'hay-estar' },
      { t: 'tr', nl: 'De markt is in het centrum.', a: ['El mercado está en el centro.'], tag: 'hay-estar' },
      { t: 'cloze', s: 'El libro es ___ profesor.', a: ['del'], o: ['del', 'de el', 'al'], nl: 'Het boek is van de leraar.', tag: 'contractions' },
      { t: 'cloze', s: 'Mañana vamos ___ mercado.', a: ['al'], o: ['al', 'a el', 'a la'], nl: 'Morgen gaan we naar de markt.', tag: 'contractions' },
      { t: 'cloze', s: 'El banco está al lado ___ hotel.', a: ['del'], o: ['del', 'de la', 'al'], nl: 'De bank is naast het hotel.', tag: 'contractions' },
      { t: 'mc', q: '«Ik reis naar El Salvador.»', o: ['Viajo a El Salvador.', 'Viajo al Salvador.', 'Viajo a la Salvador.'], x: 'El hoort bij de naam van het land, dus geen samentrekking.', tag: 'contractions' },
      { t: 'cloze', s: '¿___ un banco aquí?', a: ['Hay'], o: ['Hay', 'Está', 'Es'], nl: 'Is er hier een bank?', tag: 'hay-estar' },
      { t: 'cloze', s: 'La farmacia ___ cerca.', a: ['está'], o: ['está', 'hay', 'es'], nl: 'De apotheek is in de buurt.', x: 'La farmacia (bekend) → estar. Ser gebruik je nooit voor een plek.', tag: 'hay-estar' },
      { t: 'tr', nl: 'In mijn stad zijn veel parken.', a: ['En mi ciudad hay muchos parques.', 'Hay muchos parques en mi ciudad.'], tag: 'hay-estar' },
      { t: 'cloze', s: 'La escuela está cerca ___ parque.', a: ['del'], o: ['del', 'de el', 'de la'], nl: 'De school is dicht bij het park.', tag: 'contractions' },
      { t: 'cloze', s: 'Vamos ___ playa mañana.', a: ['a la'], o: ['a la', 'al', 'a el'], nl: 'We gaan morgen naar het strand.', tag: 'contractions' },
      { t: 'cloze', s: 'El carro es ___ profesor.', a: ['del'], o: ['del', 'de la', 'de el'], nl: 'De auto is van de leraar.', tag: 'contractions' },
      { t: 'cloze', s: '¿Dónde ___ el hospital?', a: ['está'], o: ['está', 'es', 'hay'], nl: 'Waar is het ziekenhuis?', x: 'Plek van een gebouw: estar, nooit ser.', tag: 'hay-estar' },
      { t: 'mc', q: '«Pardon, waar is het ziekenhuis?»', o: ['Disculpe, ¿dónde está el hospital?', 'Disculpe, ¿dónde es el hospital?', 'Disculpe, ¿dónde hay el hospital?'], x: 'Dónde está + el/la: estar. Ser niet voor een plek, en na hay nooit el.', tag: 'hay-estar' },
      { t: 'tr', nl: 'Is er een bank in de buurt?', a: ['¿Hay un banco cerca?', '¿Hay un banco por aquí?', '¿Hay un banco cerca de aquí?'], tag: 'hay-estar' },
      { t: 'tr', nl: 'Wat is er hier mooi om te zien?', a: ['¿Qué hay bonito para ver aquí?', '¿Qué hay de bonito para ver aquí?', '¿Qué hay bonito para ver por aquí?', '¿Qué hay de bonito para ver por aquí?'], x: 'Hay voor «er is», niet es.', tag: 'hay-estar' }
    ]
  });

  // A1 · 6 ¿Qué te gusta?: na gustar komt een lidwoord
  X('a1-06', {
    grammar: [
      { t: 'Na gustar: mét lidwoord', es: 'Me gusta el picante',
        html: `<p>In het Nederlands zeg je <i>ik hou van tacos</i>, zonder lidwoord. In het Spaans zet je na <b>gustar</b>, <b>encantar</b> en <b>interesar</b> wél een lidwoord: <i>Me gustan <b>los</b> tacos. Me gusta <b>el</b> picante. Me encanta <b>la</b> música.</i></p>
<p>Na gustar komt een <b>werkwoord</b>? Dan juist géén lidwoord: <i>Me gusta bailar.</i></p>`,
        ex: [['Me gusta el picante.', 'Ik hou van pittig eten.'], ['¿Te gustan los gatos?', 'Hou je van katten?']],
        sum: 'Me gusta + el/la/los/las + cosa · me gusta + infinitivo.' }
    ],
    ex: [
      { t: 'cloze', s: 'Me gusta ___ picante.', a: ['el'], o: ['el', 'la', 'los'], nl: 'Ik hou van pittig eten.', tag: 'articles' },
      { t: 'cloze', s: 'Me gustan ___ tacos.', a: ['los'], o: ['los', 'las', 'el'], nl: 'Ik vind tacos lekker.', tag: 'articles' },
      { t: 'cloze', s: 'A Lucía le encanta ___ música cubana.', a: ['la'], o: ['la', 'el', 'los'], nl: 'Lucía is dol op Cubaanse muziek.', tag: 'articles' },
      { t: 'cloze', s: 'No me gustan ___ películas de terror.', a: ['las'], o: ['las', 'los', 'la'], nl: 'Ik hou niet van horrorfilms.', tag: 'articles' },
      { t: 'cloze', s: 'Nos gusta ___ café de Colombia.', a: ['el'], o: ['el', 'la', 'los'], nl: 'Wij houden van Colombiaanse koffie.', tag: 'articles' },
      { t: 'mc', q: '«Ik vind tacos lekker.»', o: ['Me gustan los tacos.', 'Me gustan tacos.', 'Me gusta los tacos.'], x: 'Na gustar een lidwoord, en gustan omdat tacos meervoud is.', tag: 'articles' },
      { t: 'mc', q: '«Ik dans graag.»', o: ['Me gusta bailar.', 'Me gusta el bailar.', 'Me gusta la bailar.'], x: 'Bij een werkwoord géén lidwoord.', tag: 'articles' },
      { t: 'tr', nl: 'Ik hou van pittig eten.', a: ['Me gusta la comida picante.', 'Me gusta el picante.', 'A mí me gusta la comida picante.', 'Me encanta la comida picante.', 'Me encanta el picante.'], tag: 'articles' },
      { t: 'tr', nl: 'Wij houden van voetbal.', a: ['Nos gusta el fútbol.', 'A nosotros nos gusta el fútbol.', 'Nos encanta el fútbol.'], tag: 'articles' },
      { t: 'tr', nl: 'Hou je van katten?', a: ['¿Te gustan los gatos?', '¿A ti te gustan los gatos?', '¿Le gustan los gatos?'], tag: 'articles' }
    ]
  });

  // A1 · 10 Planes y el clima: weer met hacer, ir a + infinitief, cuánto/cuánta
  X('a1-10', {
    grammar: [
      { t: 'Het weer: hace, niet es', es: '¿Qué tiempo hace?',
        html: `<p>Voor het weer gebruik je <b>hacer</b>: <i>¿Qué tiempo <b>hace</b>? · ¿Qué clima <b>hace</b>? — <b>Hace</b> calor / frío / sol / buen tiempo.</i> Nooit <s>es calor</s> of <s>es frío</s>.</p>
<p>Over het weer van morgen? Gebruik <b>ir a + infinitief</b>: <i>Mañana <b>va a hacer</b> calor. <b>Va a llover.</b></i> Na <b>ir a</b> komt altijd het hele werkwoord: <i>voy a <b>hacer</b></i>, niet <s>voy a hago</s> of <s>voy hacer</s>.</p>`,
        ex: [['¿Qué tiempo hace hoy? — Hace mucho sol.', 'Wat voor weer is het vandaag? — De zon schijnt volop.'], ['Mañana va a hacer frío.', 'Morgen wordt het koud.']],
        sum: 'El clima con «hacer»: hace calor. El futuro: va a hacer calor, va a llover.' },
      { t: 'Hoeveel? cuánto, cuánta, cuántos, cuántas', es: '¿Cuánto o cuánta?',
        html: `<p><b>Cuánto</b> past zich aan het woord erna aan, net als een bijvoeglijk naamwoord.</p>
<p>Zonder zelfstandig naamwoord erachter gebruik je <b>cuánto</b>: <i>¿Cuánto cuesta?</i></p>`,
        table: [['', 'enkelvoud', 'meervoud'], ['mannelijk', '¿cuánto tiempo?', '¿cuántos días?'], ['vrouwelijk', '¿cuánta lluvia?', '¿cuántas horas?']],
        sum: 'Cuánto tiempo, cuánta lluvia, cuántos días, cuántas horas.' }
    ],
    ex: [
      // weer met hacer
      { t: 'cloze', s: '¿Qué tiempo ___ hoy?', a: ['hace'], o: ['hace', 'es', 'está'], nl: 'Wat voor weer is het vandaag?', tag: 'weather' },
      { t: 'cloze', s: 'Hoy ___ buen tiempo.', a: ['hace'], o: ['hace', 'es', 'está'], nl: 'Vandaag is het lekker weer.', tag: 'weather' },
      { t: 'mc', q: '«Het is koud.»', o: ['Hace frío.', 'Es frío.', 'Tiene frío.'], x: 'Weer = hacer. Tener frío is: (iemand) heeft het koud.', tag: 'weather' },
      { t: 'tr', nl: 'Wat voor weer is het?', a: ['¿Qué tiempo hace?', '¿Qué clima hace?', '¿Cómo está el clima?', '¿Cómo está el tiempo?'], tag: 'weather' },
      // ir a + infinitief
      { t: 'cloze', s: 'Mañana ___ a hacer calor.', h: 'ir', a: ['va'], nl: 'Morgen wordt het warm.', tag: 'ir-a' },
      { t: 'cloze', s: 'Este sábado yo ___ a ir a la playa.', h: 'ir', a: ['voy'], nl: 'Deze zaterdag ga ik naar het strand.', tag: 'ir-a' },
      { t: 'cloze', s: '¿Qué ___ a hacer tú esta noche?', h: 'ir', a: ['vas'], nl: 'Wat ga jij vanavond doen?', tag: 'ir-a' },
      { t: 'cloze', s: 'Ellos van a ___ a Cusco en mayo.', h: 'viajar', a: ['viajar'], nl: 'Zij gaan in mei naar Cusco reizen.', x: 'Na ir a komt altijd de infinitief.', tag: 'ir-a' },
      { t: 'mc', q: 'Welke zin is goed?', o: ['Voy a hacer la maleta.', 'Voy hacer la maleta.', 'Voy a hago la maleta.'], x: 'ir + a + infinitief: voy a hacer.', tag: 'ir-a' },
      { t: 'tr', nl: 'Morgen gaat het regenen.', a: ['Mañana va a llover.', 'Va a llover mañana.'], tag: 'ir-a' },
      { t: 'tr', nl: 'Dit weekend gaan we koken.', a: ['Este fin de semana vamos a cocinar.', 'Vamos a cocinar este fin de semana.'], tag: 'ir-a' },
      // cuánto / cuánta
      { t: 'cloze', s: '¿___ tiempo vas a estar en Chile?', a: ['Cuánto'], o: ['Cuánto', 'Cuánta', 'Cuántos'], nl: 'Hoe lang blijf je in Chili?', x: 'El tiempo is mannelijk enkelvoud: cuánto tiempo.', tag: 'questions' },
      { t: 'cloze', s: '¿___ días vas a estar en Cusco?', a: ['Cuántos'], o: ['Cuántos', 'Cuántas', 'Cuánto'], nl: 'Hoeveel dagen blijf je in Cusco?', tag: 'questions' },
      { t: 'cloze', s: '¿___ horas de sol hay en verano?', a: ['Cuántas'], o: ['Cuántas', 'Cuántos', 'Cuánta'], nl: 'Hoeveel uur zon is er in de zomer?', tag: 'questions' },
      { t: 'cloze', s: '¿___ lluvia cae en abril?', a: ['Cuánta'], o: ['Cuánta', 'Cuánto', 'Cuántas'], nl: 'Hoeveel regen valt er in april?', x: 'La lluvia is vrouwelijk enkelvoud: cuánta.', tag: 'questions' },
      { t: 'cloze', s: '¿___ grados hace hoy?', a: ['Cuántos'], o: ['Cuántos', 'Cuánto', 'Cuántas'], nl: 'Hoeveel graden is het vandaag?', tag: 'questions' },
      { t: 'mc', q: '«Hoeveel koffers neem je mee?»', o: ['¿Cuántas maletas llevas?', '¿Cuántos maletas llevas?', '¿Cuánta maletas llevas?'], tag: 'questions' },
      { t: 'tr', nl: 'Hoeveel tijd hebben we?', a: ['¿Cuánto tiempo tenemos?'], tag: 'questions' }
    ]
  });
  /* ---------- Lupe-rapport 24 nov, vierde ronde ---------- */
  // A1 · 1: don / doña nooit voor jezelf
  X('a1-01', {
    grammar: [
      { t: 'don en doña: alleen voor een ander', es: 'Don y doña',
        html: `<p><b>don</b> (voor een man) en <b>doña</b> (voor een vrouw) zet je beleefd vóór de <b>voornaam van een ander</b>, vaak iemand die ouder is: <i>Buenos días, don Pedro. ¿Cómo está, doña Rosa?</i></p>
<p>❌ Over <b>jezelf</b> gebruik je het nooit: <i>Soy Mark</i> of <i>Me llamo Mark</i>, niet <s>Soy don Mark</s>.</p>`,
        sum: '«Don» y «doña» son para otras personas, nunca para uno mismo.' }
    ],
    ex: [
      { t: 'mc', q: 'Je stelt jezelf voor aan een oudere meneer. Wat zeg je?', o: ['Mucho gusto, don Pedro. Me llamo Mark.', 'Mucho gusto, Pedro. Soy don Mark.', 'Mucho gusto. Me llamo don Mark.'], x: 'Don voor de ander, nooit voor jezelf.', tag: 'tu-usted' },
      { t: 'mc', q: '— ¿Cómo se llama usted? Wat antwoord je?', o: ['Me llamo Mark.', 'Me llamo don Mark.', 'Soy don Mark.'], tag: 'tu-usted' },
      { t: 'cloze', s: 'Buenos días, ___ Rosa. ¿Cómo está?', a: ['doña'], o: ['doña', 'don', 'señorita'], nl: 'Goedemorgen, mevrouw Rosa. Hoe gaat het met u?', tag: 'tu-usted' }
    ]
  });

  // A1 · 4: hay / está / es (es bij een evenement)
  X('a1-04', {
    grammar: [
      { t: 'Hay, está of es?', es: '¿Hay, está o es?',
        html: `<p>🔎 <b>Wat is er (te zien / te doen)?</b> = <i>¿Qué <b>hay</b> para ver / para hacer?</i></p>
<p>📍 <b>Waar is het museum?</b> = <i>¿Dónde <b>está</b> el museo?</i> (een plek, een gebouw, een ding)</p>
<p>🎉 <b>Waar is het feest?</b> = <i>¿Dónde <b>es</b> la fiesta?</i> Bij een <b>evenement</b> (feest, concert, vergadering, les) gebruik je wél <b>ser</b>: het gaat om waar het plaatsvindt.</p>`,
        sum: 'Lugar de una cosa: está. Evento: es (la fiesta es en mi casa). Existencia: hay.' }
    ],
    ex: [
      { t: 'cloze', s: '¿Qué ___ para ver en tu ciudad?', a: ['hay'], o: ['hay', 'es', 'está'], nl: 'Wat is er te zien in jouw stad?', tag: 'hay-estar' },
      { t: 'cloze', s: 'En mi barrio ___ un parque bonito.', a: ['hay'], o: ['hay', 'es', 'está'], nl: 'In mijn buurt is een mooi park.', tag: 'hay-estar' },
      { t: 'cloze', s: 'El hotel ___ cerca de la plaza.', a: ['está'], o: ['está', 'es', 'hay'], nl: 'Het hotel is vlak bij het plein.', tag: 'hay-estar' },
      { t: 'cloze', s: '¿Dónde ___ la fiesta de Ana?', a: ['es'], o: ['es', 'está', 'hay'], nl: 'Waar is het feest van Ana?', x: 'Een evenement (feest, concert) → ser: la fiesta es en su casa.', tag: 'hay-estar' },
      { t: 'cloze', s: 'El concierto ___ en el parque.', a: ['es'], o: ['es', 'está', 'hay'], nl: 'Het concert is in het park.', x: 'Evenement → es.', tag: 'hay-estar' },
      { t: 'cloze', s: 'Mi casa ___ cerca del parque.', a: ['está'], o: ['está', 'es', 'hay'], nl: 'Mijn huis ligt dicht bij het park.', tag: 'hay-estar' },
      { t: 'tr', nl: 'Wat is er hier te doen?', a: ['¿Qué hay para hacer aquí?', '¿Qué hay que hacer aquí?', '¿Qué hay para hacer por aquí?'], tag: 'hay-estar' }
    ]
  });

  // A1 · 5: «trabajando» is niet «ik werk»
  X('a1-05', {
    grammar: [
      { t: 'Let op: trabajo, niet trabajando', es: 'Trabajo, no «trabajando»',
        html: `<p>«Ik werk» is gewoon de presente: <b>trabajo</b>. De vorm <i>trabajando</i> (werkend) kan nooit alleen staan; je gebruikt hem pas later met <i>estar</i>: <i>estoy trabajando</i> = ik ben aan het werk.</p>
<p>Kijk goed naar de persoon: <i>yo trabaj<b>o</b> · usted trabaj<b>a</b> · nosotros trabaj<b>amos</b></i>.</p>`,
        sum: 'Yo trabajo, usted trabaja, nosotros trabajamos.' }
    ],
    ex: [
      { t: 'cloze', s: 'Yo ___ en una oficina.', h: 'trabajar', a: ['trabajo'], nl: 'Ik werk op een kantoor.', x: 'Ik werk = trabajo (niet trabajando).', tag: 'pres-regular' },
      { t: 'mc', q: '«Ik werk in Utrecht.»', o: ['Trabajo en Utrecht.', 'Trabajando en Utrecht.', 'Trabaja en Utrecht.'], x: 'Yo → -o: trabajo.', tag: 'pres-regular' },
      { t: 'cloze', s: '¿Dónde ___ usted?', h: 'vivir', a: ['vive'], nl: 'Waar woont u?', x: 'Usted krijgt de vorm van él/ella: vive.', tag: 'pres-regular' },
      { t: 'cloze', s: 'Nosotros ___ español los martes.', h: 'estudiar', a: ['estudiamos'], nl: 'Wij studeren Spaans op dinsdag.', tag: 'pres-regular' },
      { t: 'cloze', s: '¿___ usted inglés?', h: 'hablar', a: ['Habla'], nl: 'Spreekt u Engels?', tag: 'pres-regular' }
    ]
  });

  // A1 · 7: stamwisselaars met usted / ustedes
  X('a1-07', {
    ex: [
      { t: 'cloze', s: '¿Qué ___ usted?', h: 'recomendar', a: ['recomienda'], nl: 'Wat raadt u aan?', x: 'Recomendar: e → ie (recomiendo, recomienda), maar nosotros recomendamos.', tag: 'stem-change' },
      { t: 'cloze', s: '¿Qué ___ ustedes?', h: 'recomendar', a: ['recomiendan'], nl: 'Wat raden jullie aan?', tag: 'stem-change' },
      { t: 'cloze', s: 'Te ___ los tacos al pastor.', h: 'recomendar, yo', a: ['recomiendo'], nl: 'Ik raad je de tacos al pastor aan.', tag: 'stem-change' },
      { t: 'cloze', s: 'Ella ___ comer tacos.', h: 'preferir', a: ['prefiere'], nl: 'Zij eet liever taco’s.', tag: 'stem-change' },
      { t: 'cloze', s: 'Nosotros ___ a las ocho.', h: 'empezar', a: ['empezamos'], nl: 'Wij beginnen om acht uur.', x: 'Bij nosotros geen ie: empezamos.', tag: 'stem-change' },
      { t: 'tr', nl: 'Wat raadt u aan?', a: ['¿Qué recomienda?', '¿Qué me recomienda?', '¿Qué recomienda usted?', '¿Usted qué recomienda?'], tag: 'stem-change' }
    ]
  });

  // A2 · 12: que na creer / pensar / decir, está vs. esta
  X('a2-12', {
    grammar: [
      { t: 'Ik denk dát …: que mag niet weg', es: 'Creo que…',
        html: `<p>In het Nederlands mag <i>dat</i> soms weg (<i>ik denk het is mooi</i>). In het Spaans <b>nooit</b>: na <b>creer, pensar, decir, saber</b> komt altijd <b>que</b>: <i>Creo <b>que</b> la ciudad es bonita.</i></p>
<p>✍️ Let op het accent: <b>está</b> = is (estar) · <b>esta</b> = deze: <i>Creo que <b>esta</b> casa <b>está</b> limpia.</i></p>`,
        sum: 'Creo que…, pienso que…, dice que…: el «que» nunca se omite.' }
    ],
    ex: [
      { t: 'cloze', s: 'Creo ___ la ciudad es bonita.', a: ['que'], o: ['que', 'de', 'qué'], nl: 'Ik denk dat de stad mooi is.', x: 'Na creer altijd que (zonder accent).', tag: 'connectors' },
      { t: 'cloze', s: 'Mi amiga dice ___ aquí se vive bien.', a: ['que'], o: ['que', 'qué', 'lo'], nl: 'Mijn vriendin zegt dat je hier goed leeft.', tag: 'connectors' },
      { t: 'cloze', s: 'Pienso que la playa ___ muy tranquila hoy.', a: ['está'], o: ['está', 'esta', 'es'], nl: 'Ik denk dat het strand vandaag heel rustig is.', x: 'Está (met accent) = is; esta = deze.', tag: 'connectors' },
      { t: 'cloze', s: 'Creo que ___ casa es grande.', a: ['esta'], o: ['esta', 'está', 'este'], nl: 'Ik denk dat dit huis groot is.', x: 'Esta (zonder accent) = deze/dit, bij casa (vrouwelijk).', tag: 'connectors' },
      { t: 'tr', nl: 'Ik denk dat het mooi is.', a: ['Creo que es bonito.', 'Creo que está bonito.', 'Pienso que es bonito.', 'Creo que es bonita.', 'Creo que está bonita.', 'Creo que es lindo.'], tag: 'connectors' }
    ]
  });
  /* ---------- Lupe-rapport 24 nov, vijfde ronde ---------- */
  X('a1-04', { ex: [
    { t: 'cloze', s: 'Yo ___ en una ciudad grande.', h: 'vivir', a: ['vivo'], nl: 'Ik woon in een grote stad.', tag: 'conj' },
    { t: 'cloze', s: 'Nosotros ___ al centro en metro.', h: 'ir', a: ['vamos'], nl: 'Wij gaan met de metro naar het centrum.', tag: 'conj' },
    { t: 'cloze', s: 'Ustedes ___ muchos museos en su ciudad.', h: 'tener', a: ['tienen'], nl: 'Jullie hebben veel musea in jullie stad.', tag: 'conj' },
    { t: 'cloze', s: 'Tú ___ de Lima, ¿verdad?', h: 'ser', a: ['eres'], nl: 'Jij komt uit Lima, toch?', tag: 'conj' },
    { t: 'cloze', s: '¿Dónde ___ usted ahora?', h: 'estar', a: ['está'], nl: 'Waar bent u nu?', tag: 'conj' },
    { t: 'cloze', s: '¿Tú ___ al mercado hoy?', h: 'ir', a: ['vas'], nl: 'Ga jij vandaag naar de markt?', tag: 'conj' },
    { t: 'cloze', s: 'Mis amigos ___ en el barrio de San Telmo.', h: 'vivir', a: ['viven'], nl: 'Mijn vrienden wonen in de wijk San Telmo.', tag: 'conj' },
    { t: 'cloze', s: 'Yo no ___ carro, voy en bus.', h: 'tener', a: ['tengo'], nl: 'Ik heb geen auto, ik ga met de bus.', tag: 'conj' }
  ] });
  X('a1-02', { ex: [
    { t: 'cloze', s: 'Los ___ trabajan aquí.', h: 'doctor', a: ['doctores'], nl: 'De dokters werken hier.', x: 'Medeklinker aan het eind → -es.', tag: 'plural' },
    { t: 'cloze', s: 'Dos ___ hablan inglés.', h: 'profesor', a: ['profesores'], nl: 'Twee leraren spreken Engels.', tag: 'plural' },
    { t: 'cloze', s: 'Las ___ son simpáticas.', h: 'mujer', a: ['mujeres'], nl: 'De vrouwen zijn aardig.', tag: 'plural' },
    { t: 'cloze', s: 'Tres ___ viven en mi ciudad.', h: 'juez', a: ['jueces'], nl: 'Drie rechters wonen in mijn stad.', x: '-z wordt -ces: juez → jueces.', tag: 'plural' },
    { t: 'cloze', s: 'Mis ___ son cocineros.', h: 'amigo', a: ['amigos'], nl: 'Mijn vrienden zijn koks.', x: 'Klinker aan het eind → -s.', tag: 'plural' },
    { t: 'cloze', s: 'Ellos son ___.', h: 'alemán', a: ['alemanes'], nl: 'Zij zijn Duitsers.', x: 'Alemán → alemanes: het accent valt weg, want de klemtoon blijft op -ma-.', tag: 'plural' }
  ] });
  X('a1-03', { ex: [
    { t: 'cloze', s: '___ padres viven en Quito.', h: 'mijn', a: ['Mis'], nl: 'Mijn ouders wonen in Quito.', x: 'Meervoud (padres) → mis.', tag: 'possessive' },
    { t: 'cloze', s: 'Ella habla con ___ hermano.', h: 'haar', a: ['su'], nl: 'Zij praat met haar broer.', tag: 'possessive' },
    { t: 'cloze', s: 'Nosotros queremos mucho a ___ abuela.', h: 'onze', a: ['nuestra'], nl: 'Wij houden veel van onze oma.', x: 'Nuestro past zich aan: abuela → nuestra.', tag: 'possessive' },
    { t: 'cloze', s: 'Señor López, ¿cómo está ___ familia?', h: 'uw', a: ['su'], nl: 'Meneer López, hoe is het met uw familie?', tag: 'possessive' },
    { t: 'cloze', s: 'Ellos visitan a ___ tíos.', h: 'hun', a: ['sus'], nl: 'Zij bezoeken hun ooms en tantes.', tag: 'possessive' },
    { t: 'tr', nl: 'Is dat jouw hond?', a: ['¿Ese es tu perro?', '¿Es tu perro?'], tag: 'possessive' }
  ] });
  /* ---------- Lupe-rapport 25 nov (op basis van nieuwe fouten) ---------- */
  X('a1-04', {
    grammar: [
      { t: 'Beslisregel: está of hay?', es: '¿Está o hay? La regla',
        html: `<p>Kijk naar het woordje <b>vóór</b> het ding:</p>
<p>📍 <b>bepaald</b>: <i>el, la, los, las, mi, tu, ese, esa</i> of een <b>naam</b> → <b>está / están</b><br><i>El banco está cerca. Mis llaves están en la mesa. ¿Dónde está el museo Frida Kahlo?</i></p>
<p>✨ <b>onbepaald</b>: <i>un, una, unos</i>, een <b>getal</b>, <i>mucho/muchos</i> of <b>geen lidwoord</b> → <b>hay</b><br><i>Hay un banco cerca. Hay dos hoteles. ¿Hay baños aquí?</i></p>
<p>⚠️ <b>Uitzondering:</b> <i>hay</i> verandert nooit, ook niet bij meervoud: <i>hay un hotel · hay dos hoteles</i> (nooit <s>han</s> of <s>están dos hoteles</s>).</p>`,
        table: [['bepaald → está(n)', 'onbepaald → hay'], ['¿Dónde está el banco?', 'Hay un banco cerca.'], ['El museo está en el centro.', 'Hay un museo en el centro.'], ['Mis llaves están en la mesa.', 'Hay unas llaves en la mesa.'], ['Los baños están allí.', '¿Hay baños aquí?']],
        sum: 'El/la/mi + cosa → está. Un/una/número/nada → hay.' },
      { t: 'De los, a las: geen samentrekking in het meervoud', es: 'De los, a las',
        html: `<p>Samentrekken doe je <b>alleen bij el</b> (mannelijk enkelvoud): <i>al centro, del parque</i>.</p>
<p>⚠️ <b>Uitzondering</b> waar het vaak misgaat: in het <b>meervoud</b> blijft alles los: <i>cerca <b>de los</b> mercados · vamos <b>a las</b> playas</i> (nooit <s>dels</s> of <s>als</s>).</p>`,
        table: [['', 'enkelvoud', 'meervoud'], ['mannelijk', 'al centro · del parque', 'a los parques · de los mercados'], ['vrouwelijk', 'a la playa · de la plaza', 'a las playas · de las plazas']],
        sum: 'Al y del solo con «el». De los, de las, a los, a las: separados.' },
      { t: 'estar en llamarse in de presente', es: 'Estar y llamarse',
        html: `<p>Kijk naar de persoon in de zin en kies de vorm. Bij <b>llamarse</b> hoort er altijd een klein woordje vóór: <b>me, te, se, nos</b>.</p>
<p>⚠️ <b>Uitzondering</b> om op te letten: <i>usted</i> en <i>ustedes</i> krijgen de vorm van <i>él</i> en <i>ellos</i>: <i>usted está, usted se llama · ustedes están, ustedes se llaman</i>.</p>`,
        table: [['persoon', 'estar', 'llamarse'], ['yo', 'estoy', 'me llamo'], ['tú', 'estás', 'te llamas'], ['él / ella / usted', 'está', 'se llama'], ['nosotros', 'estamos', 'nos llamamos'], ['ellos / ellas / ustedes', 'están', 'se llaman']],
        sum: '¿Cómo te llamas? — Me llamo Mark. ¿Dónde estás? — Estoy en la plaza.' }
    ],
    ex: [
      // hay / está: woordtegels en vertalen
      { t: 'order', s: '¿Dónde está el banco?', nl: 'Waar is de bank?', tag: 'hay-estar' },
      { t: 'order', s: 'Hay un banco cerca.', nl: 'Er is een bank in de buurt.', tag: 'hay-estar' },
      { t: 'order', s: 'Mis llaves están en la mesa.', nl: 'Mijn sleutels liggen op tafel.', tag: 'hay-estar' },
      { t: 'tr', nl: 'Zijn er hier toiletten?', a: ['¿Hay baños aquí?', '¿Hay baños por aquí?', '¿Aquí hay baños?'], tag: 'hay-estar' },
      { t: 'tr', nl: 'Het museum is in het centrum.', a: ['El museo está en el centro.'], x: 'El museo (bepaald) → está.', tag: 'hay-estar' },
      { t: 'tr', nl: 'Er zijn twee hotels.', a: ['Hay dos hoteles.'], x: 'Hay blijft hay, ook bij meervoud.', tag: 'hay-estar' },
      { t: 'tr', nl: 'Er is een apotheek tegenover de bank.', a: ['Hay una farmacia enfrente del banco.', 'Enfrente del banco hay una farmacia.'], tag: 'hay-estar' },
      // al / del: meervoud en centro
      { t: 'cloze', s: 'Vamos ___ centro.', a: ['al'], nl: 'We gaan naar het centrum.', tag: 'contractions' },
      { t: 'cloze', s: 'La farmacia está lejos ___ parque.', a: ['del'], nl: 'De apotheek is ver van het park.', tag: 'contractions' },
      { t: 'cloze', s: 'Vamos ___ playas de Cartagena.', a: ['a las'], nl: 'We gaan naar de stranden van Cartagena.', x: 'Meervoud: geen samentrekking, a las.', tag: 'contractions' },
      { t: 'cloze', s: 'Es la casa ___ señor López.', a: ['del'], nl: 'Het is het huis van meneer López.', x: 'De + el señor = del señor.', tag: 'contractions' },
      { t: 'cloze', s: 'El hostal está cerca ___ museos.', a: ['de los'], nl: 'Het hostel is dicht bij de musea.', tag: 'contractions' },
      { t: 'cloze', s: 'Voy ___ tiendas del centro.', a: ['a las'], nl: 'Ik ga naar de winkels in het centrum.', tag: 'contractions' },
      { t: 'cloze', s: 'La catedral está enfrente ___ plaza.', a: ['de la'], nl: 'De kathedraal is tegenover het plein.', tag: 'contractions' },
      // estar / llamarse
      { t: 'cloze', s: 'Tú ___ en la plaza.', h: 'estar', a: ['estás'], nl: 'Jij bent op het plein.', tag: 'conj' },
      { t: 'cloze', s: 'Ellos ___ en el hotel.', h: 'estar', a: ['están'], nl: 'Zij zijn in het hotel.', tag: 'conj' },
      { t: 'cloze', s: 'Usted ___ cerca del banco.', h: 'estar', a: ['está'], nl: 'U bent dicht bij de bank.', x: 'Usted → vorm van él/ella: está.', tag: 'conj' },
      { t: 'cloze', s: 'Nosotros ___ en el centro.', h: 'estar', a: ['estamos'], nl: 'Wij zijn in het centrum.', tag: 'conj' },
      { t: 'cloze', s: '¿Cómo ___ (tú)?', h: 'llamarse', a: ['te llamas'], nl: 'Hoe heet je?', x: 'Llamarse heeft altijd me/te/se: te llamas.', tag: 'conj' },
      { t: 'cloze', s: 'Yo me ___ Mark.', h: 'llamarse', a: ['llamo'], nl: 'Ik heet Mark.', tag: 'conj' },
      { t: 'cloze', s: '¿Cómo ___ usted?', h: 'llamarse', a: ['se llama'], nl: 'Hoe heet u?', tag: 'conj' },
      { t: 'cloze', s: 'Mis amigas ___ Ana y Lucía.', h: 'llamarse', a: ['se llaman'], nl: 'Mijn vriendinnen heten Ana en Lucía.', tag: 'conj' },
      // hulp vragen
      { t: 'tr', nl: 'Pardon, kunt u me helpen?', a: ['Disculpe, ¿me puede ayudar?', 'Disculpe, ¿puede ayudarme?', 'Perdón, ¿me puede ayudar?', 'Perdón, ¿puede ayudarme?', 'Disculpe, ¿me podría ayudar?'], tag: 'vocab' }
    ]
  });
  X('a1-03', {
    grammar: [
      { t: 'Uno wordt un vóór een zelfstandig naamwoord', es: 'Ochenta y un años',
        html: `<p>Getallen bouw je met <b>tiental + y + eenheid</b>: <i>cuarenta y siete, setenta y seis</i>.</p>
<p>⚠️ <b>Uitzondering:</b> eindigt het getal op <b>uno</b> en komt er een (mannelijk) zelfstandig naamwoord achter, dan wordt het <b>un</b>: <i>ochenta y <b>un</b> años, veinti<b>ún</b> años, sesenta y <b>un</b> días</i>. Bij een vrouwelijk woord: <i>treinta y <b>una</b> casas</i>. Los getal (bij tellen): <i>ochenta y uno</i>.</p>`,
        sum: 'Ochenta y un años, treinta y una casas, contar: ochenta y uno.' }
    ],
    ex: [
      { t: 'cloze', s: 'Mi tío tiene ___ años. (47)', a: ['cuarenta y siete'], nl: 'Mijn oom is 47 jaar.', tag: 'numbers' },
      { t: 'cloze', s: 'Mi abuela tiene ___ años. (81)', a: ['ochenta y un'], nl: 'Mijn oma is 81 jaar.', x: 'Uitzondering: vóór años wordt uno → un.', tag: 'numbers' },
      { t: 'cloze', s: 'Mi padre tiene ___ años. (61)', a: ['sesenta y un'], nl: 'Mijn vader is 61 jaar.', x: 'Uitzondering: vóór años wordt uno → un.', tag: 'numbers' },
      { t: 'cloze', s: 'Mi tía tiene ___ años. (76)', a: ['setenta y seis'], nl: 'Mijn tante is 76 jaar.', tag: 'numbers' },
      { t: 'cloze', s: 'En mi calle hay ___ casas. (31)', a: ['treinta y una'], nl: 'In mijn straat staan 31 huizen.', x: 'Vrouwelijk woord (casas) → una.', tag: 'numbers' }
    ]
  });
  /* ---------- Lupe-rapport 25 nov, tweede ronde ---------- */
  X('a1-02', {
    grammar: [
      { t: 'Beroepen: mannelijk en vrouwelijk', es: 'Profesiones: masculino y femenino',
        html: `<p>De regel: <b>-o → -a</b> (<i>ingeniero → ingeniera</i>) en <b>-or → -ora</b> (<i>doctor → doctora, profesor → profesora</i>).</p>
<p>Woorden op <b>-ista</b> en <b>-e</b> blijven gelijk, alleen het lidwoord verandert: <i>el / la dentista, el / la periodista, el / la estudiante</i>.</p>
<p>⚠️ <b>Uitzondering:</b> <b>-tor → -triz</b> bij een paar woorden: <i>el actor → la actriz</i> (net als <i>el emperador → la emperatriz</i>). Niet <s>la actora</s>.</p>
<p>✍️ Spelling: <i>ingeniero</i> (niet <s>ingenieur</s>), <i>cocinero</i>, <i>abogado</i>, <i>médico</i>. Over iemand: <i><b>el</b> señor López es ingeniero</i>; over jezelf: <i>Soy cocinero</i> (zonder lidwoord).</p>`,
        table: [['mannelijk', 'vrouwelijk', ''], ['el ingeniero', 'la ingeniera', '-o → -a'], ['el doctor', 'la doctora', '-or → -ora'], ['el dentista', 'la dentista', '-ista: gelijk'], ['el estudiante', 'la estudiante', '-e: gelijk'], ['el actor', 'la actriz', '⚠️ -tor → -triz']],
        sum: 'Doctor → doctora; dentista no cambia; ¡ojo! actor → actriz.' }
    ],
    ex: [
      // -ma-woorden in een zin: lidwoord + woord samen
      { t: 'cloze', s: '___ problema es difícil.', a: ['El'], nl: 'Het probleem is moeilijk.', x: '-ma = bijna altijd el: el problema.', tag: 'gender' },
      { t: 'cloze', s: 'Es ___ tema interesante.', a: ['un'], nl: 'Het is een interessant onderwerp.', x: 'El tema → un tema.', tag: 'gender' },
      { t: 'cloze', s: '___ idioma español es bonito.', a: ['El'], nl: 'De Spaanse taal is mooi.', tag: 'gender' },
      { t: 'cloze', s: 'Es un tema muy ___.', h: 'complicado / complicada', a: ['complicado'], nl: 'Het is een heel ingewikkeld onderwerp.', x: 'Tema is mannelijk (-ma), dus ook het bijvoeglijk naamwoord: complicado.', tag: 'gender' },
      { t: 'cloze', s: '___ programa de hoy es corto.', a: ['El'], nl: 'Het programma van vandaag is kort.', tag: 'gender' },
      // vrouwelijke beroepen
      { t: 'mc', q: 'Vrouwelijke vorm van «el doctor»:', o: ['la doctora', 'la doctriz', 'la doctor'], x: '-or → -ora.', tag: 'gender' },
      { t: 'mc', q: 'Vrouwelijke vorm van «el dentista»:', o: ['la dentista', 'la dentisto', 'la dentistra'], x: '-ista blijft gelijk.', tag: 'gender' },
      { t: 'mc', q: '«Zij is actrice.»', o: ['Es actriz.', 'Es actora.', 'Es una actor.'], x: '⚠️ Uitzondering: actor → actriz.', tag: 'gender' },
      { t: 'mc', q: 'Vrouwelijke vorm van «el profesor»:', o: ['la profesora', 'la profesriz', 'la profesor'], tag: 'gender' },
      // beroepszinnen: woordtegels en vertalen
      { t: 'order', s: 'El señor López es ingeniero.', nl: 'Meneer López is ingenieur.', tag: 'articles' },
      { t: 'order', s: 'La señora Díaz es doctora.', nl: 'Mevrouw Díaz is dokter.', tag: 'articles' },
      { t: 'tr', nl: 'Mijn moeder is advocaat.', a: ['Mi madre es abogada.', 'Mi mamá es abogada.'], x: 'Vrouw → abogada, zonder lidwoord.', tag: 'articles' },
      { t: 'tr', nl: 'Ik ben kok.', a: ['Soy cocinero.', 'Soy cocinera.', 'Yo soy cocinero.', 'Yo soy cocinera.'], tag: 'articles' }
    ],
    say: [['El señor López es ingeniero.', 'Meneer López is ingenieur.'], ['Mi madre es abogada.', 'Mijn moeder is advocaat.'], ['La señora Díaz es doctora.', 'Mevrouw Díaz is dokter.']]
  });
  X('a1-04', {
    ex: [
      { t: 'cloze', s: 'El libro ___ encima de la mesa.', a: ['está'], o: ['está', 'hay', 'es'], nl: 'Het boek ligt op tafel.', x: 'El libro (bepaald) → está, ook met een voorzetsel erna.', tag: 'prepositions' },
      { t: 'cloze', s: '___ un banco cerca de aquí.', a: ['Hay'], o: ['Hay', 'Está', 'Es'], nl: 'Er is hier dichtbij een bank.', tag: 'prepositions' },
      { t: 'cloze', s: 'Mi carro ___ detrás del hotel.', a: ['está'], o: ['está', 'hay', 'es'], nl: 'Mijn auto staat achter het hotel.', tag: 'prepositions' },
      { t: 'cloze', s: 'La catedral ___ al lado del parque.', a: ['está'], o: ['está', 'hay', 'es'], nl: 'De kathedraal ligt naast het park.', tag: 'prepositions' },
      { t: 'cloze', s: '___ una farmacia enfrente del banco.', a: ['Hay'], o: ['Hay', 'Está', 'Es'], nl: 'Er is een apotheek tegenover de bank.', tag: 'prepositions' },
      { t: 'order', s: 'Hay un hotel enfrente de la catedral.', nl: 'Er is een hotel tegenover de kathedraal.', tag: 'prepositions' }
    ],
    // ook als dictee (Práctica › Luisteren) en spreekoefening
    say: [['Sí, hay una enfrente del banco.', 'Ja, er is er een tegenover de bank.'], ['La catedral está enfrente del parque.', 'De kathedraal ligt tegenover het park.'], ['¿Me puede ayudar, por favor?', 'Kunt u me helpen, alstublieft?'], ['Hay un hotel enfrente de la catedral.', 'Er is een hotel tegenover de kathedraal.']]
  });
  // Lupe 25 nov: hay un/una + enfrente de en ¿Dónde está/están…? helemaal zelf typen
  X('a1-04', {
    ex: [
      { t: 'tr', nl: 'Er is een apotheek tegenover het hotel.', a: ['Hay una farmacia enfrente del hotel.', 'Enfrente del hotel hay una farmacia.'], x: 'Hay + una (onbepaald). Tegenover = enfrente de, en de + el = del. Zonder «el frente».', tag: 'hay-estar' },
      { t: 'tr', nl: 'Is er een bank hier in de buurt?', a: ['¿Hay un banco cerca de aquí?', '¿Hay un banco por aquí?', '¿Hay un banco cerca?'], tag: 'hay-estar' },
      { t: 'tr', nl: 'Ja, er is er een tegenover het plein.', a: ['Sí, hay uno enfrente de la plaza.'], x: '⚠️ Uitzondering: zonder zelfstandig naamwoord erna wordt un → uno («er is er een» = hay uno, voor el banco). Bij een vrouwelijk woord blijft het una: hay una.', tag: 'hay-estar' },
      { t: 'tr', nl: 'Nee, er is geen restaurant tegenover het park.', a: ['No, no hay ningún restaurante enfrente del parque.', 'No, no hay restaurante enfrente del parque.', 'No, no hay restaurantes enfrente del parque.'], x: 'Geen = no hay (ningún) …: twee keer no is in het Spaans gewoon goed.', tag: 'hay-estar' },
      { t: 'tr', nl: 'Er zijn twee winkels tegenover de kerk.', a: ['Hay dos tiendas enfrente de la iglesia.', 'Enfrente de la iglesia hay dos tiendas.'], x: 'Ook in het meervoud blijft het hay. La iglesia → de la (niet del).', tag: 'hay-estar' },
      { t: 'tr', nl: 'Waar zijn de taxi\'s?', a: ['¿Dónde están los taxis?'], x: 'Plaats = estar; los taxis is meervoud → están. Dónde krijgt een accent in een vraag.', tag: 'ser-estar' },
      { t: 'tr', nl: 'Waar is jouw huis?', a: ['¿Dónde está tu casa?'], x: 'Waar iets is = estar, nooit «¿dónde es?». Dónde met accent.', tag: 'ser-estar' },
      { t: 'tr', nl: 'Waar is het busstation?', a: ['¿Dónde está la estación de autobuses?', '¿Dónde está la terminal de autobuses?', '¿Dónde está la estación de buses?', '¿Dónde está la terminal de buses?', '¿Dónde está la estación de autobús?', '¿Dónde está la terminal de autobús?', '¿Dónde está la parada de autobús?', '¿Dónde está la parada de bus?', '¿Dónde está la parada de autobuses?', '¿Dónde está la parada de buses?'], x: 'Het grote busstation is la estación (of la terminal) de autobuses. La parada is de halte op straat; dat telt hier ook goed.', tag: 'ser-estar' },
      { t: 'tr', nl: 'Waar is mijn telefoon?', a: ['¿Dónde está mi celular?', '¿Dónde está mi teléfono?'], x: 'In Latijns-Amerika zeg je meestal celular (in Spanje móvil).', tag: 'ser-estar' }
    ],
    say: [['Sí, hay uno enfrente de la plaza.', 'Ja, er is er een tegenover het plein.'], ['¿Dónde están los taxis?', 'Waar zijn de taxi\'s?']]
  });
  /* ---------- Lupe-rapport 27 nov, achtste ronde ---------- */
  S.reworked = S.reworked.concat([
    { tag: 'contractions', unit: 'a1-04', v: '1.69.1', date: '2026-11-26T23:51:00Z', what: 'tip «lado de» → al lado del, «a» → al; 9 typoefeningen waarin je de hele combinatie typt (al lado del, al, del, al lado de la)' },
    { tag: 'hay-estar', unit: 'a1-04', v: '1.69.1', date: '2026-11-26T23:51:00Z', what: '5 typoefeningen hay of está met het lidwoord als hint (un/una → hay, el/la → está), «centro» (niet centrum) en ¿Dónde está…? met accent' },
    { tag: 'conj', unit: 'a1-04', v: '1.69.1', date: '2026-11-26T23:51:00Z', what: 'ser en llamarse met nosotros/ustedes/usted in de zin: somos/son, nos llamamos/se llaman/se llama, 9 oefeningen in a1-01 en a1-04' },
    { tag: 'ser', unit: 'a1-01', v: '1.69.1', date: '2026-11-26T23:51:00Z', what: 'nosotros somos ↔ ustedes son, ustedes se llaman ↔ usted se llama, 6 invuloefeningen' },
    { tag: 'prepositions', unit: 'a1-04', v: '1.69.1', date: '2026-11-26T23:51:00Z', what: 'a la derecha / a la izquierda / debajo de / enfrente de als hele uitdrukking: uitleg, 8 typoefeningen; alleen «derecha» typen geeft de hint «a la …»' },
    { ids: ['w|a1-04|25', 'w|a1-04|41'], v: '1.69.1', date: '2026-11-26T23:51:00Z', what: 'voorbeeldzinnen a la derecha en debajo de, hint «a la …» / «… de» als een stukje ontbreekt' },
    { ids: ['w|a1-01|6'], v: '1.69.1', date: '2026-11-26T23:51:00Z', what: '«¿Cómo estás?» telt goed bij «hoe is het?» (ook zonder accenten en vraagtekens)' }
  ]);
  X('a1-01', { ex: [
    // het onderwerp staat in de zin: kies/typ de goede vorm
    { t: 'cloze', s: 'Nosotros ___ de Perú.', a: ['somos'], o: ['somos', 'son', 'es'], nl: 'Wij komen uit Peru.', x: 'Nosotros (wij) → somos. Son hoort bij ustedes / ellos.', tag: 'ser' },
    { t: 'cloze', s: 'Ustedes ___ de Chile, ¿no?', a: ['son'], o: ['son', 'somos', 'eres'], nl: 'Jullie komen uit Chili, toch?', x: 'Ustedes gebruikt dezelfde vorm als ellos: son. In Latijns-Amerika is ustedes zowel «jullie» als «u» (meervoud).', tag: 'ser' },
    { t: 'cloze', s: 'Nosotros nos ___ Ana y Luis.', h: 'llamarse', a: ['llamamos'], nl: 'Wij heten Ana en Luis.', x: 'Nosotros → nos llamamos (de uitgang -amos, niet «llamos»).', tag: 'ser' },
    { t: 'cloze', s: 'Ella se ___ Marta.', h: 'llamarse', a: ['llama'], nl: 'Zij heet Marta.', tag: 'ser' },
    { t: 'cloze', s: 'Ustedes se ___ López, ¿verdad?', a: ['llaman'], o: ['llaman', 'llama', 'llamamos'], nl: 'Jullie heten López, toch?', x: 'Ustedes = meer personen → se llaman. Eén persoon met usted → se llama.', tag: 'ser' },
    { t: 'cloze', s: 'Usted se ___ Daniel, ¿verdad?', h: 'llamarse', a: ['llama'], nl: 'U heet Daniel, toch?', x: 'Usted is één persoon en krijgt de vorm van él/ella: se llama.', tag: 'tu-usted' }
  ] });
  X('a1-04', {
    grammar: [
      { t: 'Tip: al lado del en al', es: 'Al lado del banco',
        html: `<p>Kijk wat er <b>vóór el</b> staat:</p>
<p>👉 <b>lado de</b> + el → <b>al lado del</b>: <i>La panadería está <b>al lado del</b> banco.</i> Hier zitten er dus twee in: <i>al</i> (vast in <i>al lado</i>) en <i>del</i> (de + el).</p>
<p>👉 <b>a</b> + el → <b>al</b>: <i>Voy <b>al</b> mercado.</i> En <b>de</b> + el → <b>del</b>: <i>después <b>del</b> trabajo.</i></p>
<p>Bij <b>la</b> trek je niets samen, maar <i>al lado</i> blijft: <i>al lado <b>de la</b> plaza</i>.</p>`,
        ex: [['La panadería está al lado del banco.', 'De bakkerij is naast de bank.'], ['Vamos al cine después del trabajo.', 'We gaan na het werk naar de bioscoop.']],
        sum: 'Lado de + el = al lado del. A + el = al.' },
      { t: 'Plaatswoorden: altijd de hele uitdrukking', es: 'A la derecha, debajo de, enfrente de',
        html: `<p>Deze woorden hebben vaste kleine woordjes erbij. Leer ze <b>als één geheel</b>:</p>
<p>✅ <b>a la</b> derecha / <b>a la</b> izquierda (niet alleen <s>derecha</s>), <b>debajo de</b> (onder, met <i>de</i>; <s>abajo</s> = beneden), <b>enfrente de</b> (tegenover, aan elkaar).</p>
<p>Komt er <i>el</i> achter, dan wordt <i>de + el</i> weer <b>del</b>: <i>debajo <b>del</b> carro, enfrente <b>del</b> hotel</i>.</p>`,
        table: [['uitdrukking', 'betekenis', 'voorbeeld'], ['a la derecha', 'rechts', 'El banco está a la derecha.'], ['a la izquierda', 'links', 'Gire a la izquierda.'], ['debajo de', 'onder', 'El gato está debajo de la mesa.'], ['enfrente de', 'tegenover', 'Hay una tienda enfrente del hotel.']],
        sum: 'A la derecha, a la izquierda, debajo de, enfrente de: siempre completos.' }
    ],
    ex: [
      // al / del: de hele combinatie zelf typen
      { t: 'cloze', s: 'La panadería está ___ banco.', h: 'naast', a: ['al lado del'], nl: 'De bakkerij is naast de bank.', x: 'Al lado de + el banco → al lado del banco.', tag: 'contractions' },
      { t: 'cloze', s: 'Voy ___ mercado.', h: 'naar de', a: ['al'], nl: 'Ik ga naar de markt.', x: 'A + el = al.', tag: 'contractions' },
      { t: 'cloze', s: 'El hotel está ___ museo.', h: 'naast', a: ['al lado del'], nl: 'Het hotel is naast het museum.', tag: 'contractions' },
      { t: 'cloze', s: 'La parada está ___ plaza.', h: 'naast', a: ['al lado de la'], nl: 'De halte is naast het plein.', x: 'La plaza is vrouwelijk: de la, géén samentrekking. Al lado blijft wel al.', tag: 'contractions' },
      { t: 'tr', nl: 'De bakkerij is naast de bank.', a: ['La panadería está al lado del banco.'], x: 'Lado de + el → al lado del.', tag: 'contractions' },
      { t: 'tr', nl: 'Ik ga naar de markt.', a: ['Voy al mercado.'], x: 'A + el = al.', tag: 'contractions' },
      { t: 'tr', nl: 'Het hotel is naast het museum.', a: ['El hotel está al lado del museo.'], tag: 'contractions' },
      { t: 'tr', nl: 'De halte is naast het park.', a: ['La parada está al lado del parque.'], tag: 'contractions' },
      { t: 'tr', nl: 'We gaan na het werk naar de bioscoop.', a: ['Vamos al cine después del trabajo.', 'Después del trabajo vamos al cine.'], x: 'Al cine (a + el) en después del trabajo (de + el).', tag: 'contractions' },
      // hay of está: het lidwoord is de hint
      { t: 'cloze', s: '¿___ una farmacia por aquí?', h: 'hay / está · let op: una', a: ['Hay'], nl: 'Is er hier een apotheek?', x: 'Una = onbepaald (iets nieuws) → hay.', tag: 'hay-estar' },
      { t: 'cloze', s: 'El mercado ___ en el centro.', h: 'hay / está · let op: el', a: ['está'], nl: 'De markt is in het centrum.', x: 'El mercado = bepaald → está. Let op: centro, niet «centrum».', tag: 'hay-estar' },
      { t: 'cloze', s: '¿Dónde ___ la parada de bus?', h: 'hay / está · let op: la', a: ['está'], nl: 'Waar is de bushalte?', x: '¿Dónde está + el/la …? Dónde en está allebei met accent.', tag: 'hay-estar' },
      { t: 'cloze', s: '___ un banco cerca del parque.', h: 'hay / está · let op: un', a: ['Hay'], nl: 'Er is een bank bij het park.', x: 'Un = onbepaald → hay.', tag: 'hay-estar' },
      { t: 'cloze', s: 'La catedral ___ enfrente del museo.', h: 'hay / está · let op: la', a: ['está'], nl: 'De kathedraal is tegenover het museum.', tag: 'hay-estar' },
      { t: 'tr', nl: 'Er is een markt in het centrum.', a: ['Hay un mercado en el centro.', 'En el centro hay un mercado.'], x: 'Un mercado → hay. In het Spaans: el centro (niet «centrum»).', tag: 'hay-estar' },
      { t: 'tr', nl: 'Waar is de markt?', a: ['¿Dónde está el mercado?'], x: 'Dónde krijgt in een vraag altijd een accent.', tag: 'ser-estar' },
      // ser / llamarse met het onderwerp in de zin
      { t: 'cloze', s: 'Nosotros ___ turistas holandeses.', h: 'ser', a: ['somos'], nl: 'Wij zijn Nederlandse toeristen.', x: 'Nosotros → somos. Son is voor ustedes / ellos.', tag: 'conj' },
      { t: 'cloze', s: 'Ustedes ___ de aquí, ¿verdad?', h: 'ser', a: ['son'], nl: 'Jullie zijn van hier, toch?', tag: 'conj' },
      { t: 'cloze', s: 'Nosotros nos ___ Mark y Ana.', h: 'llamarse', a: ['llamamos'], nl: 'Wij heten Mark en Ana.', x: 'Nos llamamos: -amos bij nosotros.', tag: 'conj' },
      // plaatswoorden: de hele uitdrukking typen
      { t: 'cloze', s: 'El banco está ___.', h: 'rechts', a: ['a la derecha'], nl: 'De bank is rechts.', x: 'Altijd met a la: a la derecha.', tag: 'prepositions' },
      { t: 'cloze', s: 'El gato está ___ la mesa.', h: 'onder', a: ['debajo de'], nl: 'De kat zit onder de tafel.', x: 'Debajo de = onder (met de). Abajo = beneden.', tag: 'prepositions' },
      { t: 'cloze', s: 'Hay una tienda ___ hotel.', h: 'tegenover', a: ['enfrente del'], nl: 'Er is een winkel tegenover het hotel.', x: 'Enfrente de (aan elkaar) + el hotel → enfrente del hotel.', tag: 'prepositions' },
      { t: 'tr', nl: 'De bank is rechts.', a: ['El banco está a la derecha.'], x: 'Rechts = a la derecha, de hele uitdrukking.', tag: 'prepositions' },
      { t: 'tr', nl: 'De kat zit onder de tafel.', a: ['El gato está debajo de la mesa.'], tag: 'prepositions' },
      { t: 'tr', nl: 'Er is een winkel tegenover het hotel.', a: ['Hay una tienda enfrente del hotel.', 'Enfrente del hotel hay una tienda.'], tag: 'prepositions' },
      { t: 'tr', nl: 'Ga links af. (u)', a: ['Gire a la izquierda.', 'Doble a la izquierda.', 'Voltee a la izquierda.'], x: 'Links = a la izquierda. Voltee hoor je vooral in Mexico.', fb: IZQ, tag: 'prepositions' },
      { t: 'tr', nl: 'De hond ligt onder de auto.', a: ['El perro está debajo del carro.', 'El perro está debajo del auto.'], x: 'Debajo de + el carro → debajo del carro. In Latijns-Amerika: el carro (of el auto).', tag: 'prepositions' }
    ],
    say: [['La panadería está al lado del banco.', 'De bakkerij is naast de bank.'], ['El banco está a la derecha.', 'De bank is rechts.'], ['El perro está debajo del carro.', 'De hond ligt onder de auto.']]
  });

  /* ---------- Lupe-rapport 27 nov, negende ronde: een ándere aanpak bij estar en al/del ----------
     Mark (27 nov): wat steeds fout blijft gaan, niet met nóg meer van hetzelfde oefenen. Daarom hier:
     ezelsbruggetje + ritme, koppelen (match), foutenjacht met zijn eigen fouten, een stappenplan in twee vragen
     en een gerichte tip bij precies de fout die hij maakt (fb, zie S.Gen.tipFor). */
  S.reworked = S.reworked.concat([
    { tag: 'conj', unit: 'a1-04', v: '1.88.0', date: '2026-11-27T21:35:00Z', what: 'ANDERE AANPAK estar: ezelsbruggetje (eSTAr = waar iets STAat, alle vormen beginnen met est-), vormen koppelen, foutenjacht, hardop in ritme, 6 typoefeningen alleen estar met gerichte tip bij somos/eres/esas' },
    { ids: ['c|estar|pres'], v: '1.88.0', date: '2026-11-27T21:35:00Z', what: 'estar apart geoefend (zie [conj] a1-04), tip bij verwisseling met ser' },
    { tag: 'contractions', unit: 'a1-04', v: '1.88.0', date: '2026-11-27T21:35:00Z', what: 'ANDERE AANPAK al/del: stappenplan in twee vragen (heen = a / vandaan = de; volgt het lidwoord el?), kiezen uit a/al/de/del, koppelen, paar ir a ↔ venir de, uitzondering a El Salvador met reden, gerichte tip bij «a el», «al Salvador», «voy del»' },
    { ids: ['x|a1-04|14', 'x|a1-04|28', 'x|a1-04|45', 'x|a1-04|81'], v: '1.88.0', date: '2026-11-27T21:35:00Z', what: 'zelfde stof in nieuwe oefenvormen (kiezen a/al/de/del, koppelen, ir a ↔ venir de)' },
    { tag: 'hay-estar', unit: 'a1-04', v: '1.88.0', date: '2026-11-27T21:35:00Z', what: 'vertaal- en dicteezinnen met ciudad, centro, parque, parada (hay en está samen), speltip bij «cuidad» en «center»' },
    { ids: ['x|a1-04|18', 'x|a1-04|10', 'x|a1-04|40', 'x|a1-04|48'], v: '1.88.0', date: '2026-11-27T21:35:00Z', what: 'spelling kernwoorden (ciudad, centro, parada) in typ- en dicteezinnen' },
    { tag: 'ser-estar', unit: 'a1-04', v: '1.88.0', date: '2026-11-27T21:35:00Z', what: '«parada de bus/autobús» telt goed bij het busstation; accenten tellen niet als fout maar worden wel getoond; tip «a la izquierda» en spelling izquierda' },
    { ids: ['x|a1-04|107', 'x|a1-04|108', 'x|a1-04|134'], v: '1.88.0', date: '2026-11-27T21:35:00Z', what: 'parada de bus/autobús en teléfono/celular goed; gerichte tip bij «izquierda» zonder «a la» en bij «izquerda»' },
    { ids: ['w|a1-04|35', 'w|a1-01|24'], v: '1.88.0', date: '2026-11-27T21:35:00Z', what: '«el correo» telt goed bij het postkantoor (met tip); zinnen en speloefeningen voor perdón, Medellín, el pie ↔ la piel' }
  ]);
  X('a1-04', {
    grammar: [
      { t: 'Ezelsbruggetje: eSTAr = waar iets STAat', es: 'Estoy, estás, está, estamos, están',
        html: `<p>Ser en estar betekenen allebei «zijn». Stel jezelf één vraag: gaat het over <b>waar</b> iemand of iets is? Dan is het altijd <b>estar</b>.</p>
<p>🧠 <b>Ezelsbruggetje:</b> in e<b>STA</b>r zit het Nederlandse <b>sta</b>an. <i>De bank <b>staat</b> naast het park</i> → <i>El banco <b>está</b> al lado del parque.</i></p>
<p>👀 <b>Controle in één oogopslag:</b> alle vormen van estar beginnen met <b>est-</b>. Geen enkele vorm van ser doet dat (<i>soy, eres, es, somos, son</i>). Typ je bij een plek <s>somos</s> of <s>eres</s>, dan weet je meteen dat het niet kan: <i>est</i>amos, <i>est</i>ás.</p>
<p>🥁 <b>Zeg het hardop, op ritme:</b> <i>estoy, estás, está · estamos, están</i>. De klemtoon valt steeds op het laatste stuk, daarom krijgen <i>estás, está</i> en <i>están</i> een accent.</p>
<p>⚠️ <b>Uitzondering:</b> bij <i>yo</i> is het <b>estoy</b> en niet <s>esto</s>. Reden: een paar heel korte werkwoorden krijgen bij <i>yo</i> <b>-oy</b> (<i>soy, voy, doy, estoy</i>). En let op: <i>esta</i> zonder accent is een ander woord (<i>esta casa</i> = dit huis).</p>`,
        table: [['wie', 'estar (waar?)', 'ser (wie / wat?)'], ['yo', 'estoy', 'soy'], ['tú', 'estás', 'eres'], ['él / ella / usted', 'está', 'es'], ['nosotros', 'estamos', 'somos'], ['ustedes / ellos', 'están', 'son']],
        ex: [['Soy de Holanda, pero ahora estoy en México.', 'Ik kom uit Nederland, maar nu ben ik in Mexico.'], ['Nosotros estamos en el centro.', 'Wij zijn in het centrum.']],
        sum: '¿Dónde? → estar: estoy, estás, está, estamos, están.' },
      { t: 'al of del in twee vragen', es: '¿A, al, de o del?',
        html: `<p>Twijfel je? Stel jezelf steeds dezelfde <b>twee vragen</b>, in deze volgorde:</p>
<p><b>1. Heen of vandaan?</b> Ergens <b>heen</b> = <b>a</b> (<i>voy a…</i>). Ergens <b>vandaan</b> of <b>van iemand</b> = <b>de</b> (<i>vengo de…, la casa de…</i>).</p>
<p><b>2. Staat er daarna het lidwoordje <i>el</i>?</b> Ja → plakken: <b>al</b> / <b>del</b>. Nee (<i>la, los, las</i> of geen lidwoord) → niets plakken.</p>
<p>🔁 <b>Onthoud ze als paar:</b> <i>ir <b>a</b></i> (heen) en <i>venir <b>de</b></i> (terug): <i>Voy <b>al</b> museo y vengo <b>del</b> parque.</i> Niet <s>voy del parque</s>: voy is altijd heen.</p>
<p>⚠️ <b>Uitzondering:</b> hoort <i>El</i> met een <b>hoofdletter</b> bij een <b>naam</b>, dan plak je niet: <i>Viajamos <b>a El</b> Salvador</i>, <i>vengo <b>de El</b> Salvador</i>. Reden: <i>El</i> is daar geen lidwoord maar een stukje van de naam, en een naam verander je niet.</p>`,
        table: [['wat volgt er?', 'heen (a)', 'vandaan / van (de)'], ['el banco', 'al banco', 'del banco'], ['la escuela', 'a la escuela', 'de la escuela'], ['los parques', 'a los parques', 'de los parques'], ['⚠️ El Salvador (naam)', 'a El Salvador', 'de El Salvador']],
        sum: 'Primero: ¿a o de? Después: ¿sigue «el»? Entonces al / del.' }
    ],
    ex: [
      // ---- estar: koppelen, foutenjacht en daarna pas typen ----
      { t: 'match', p: [['estoy', 'yo'], ['estás', 'tú'], ['está', 'usted / él / ella'], ['estamos', 'nosotros'], ['están', 'ustedes / ellos']], nog: true, tag: 'conj' }, // nog: geen woordbetekenis voor de tikvertaling
      { t: 'mc', q: 'Foutenjacht: welke zin is goed? «Wij zijn in het centrum.»', o: ['Nosotros estamos en el centro.', 'Nosotros somos en el centro.', 'Nosotros están en el centro.'], x: 'Waar je bent = estar, en alle vormen beginnen met est-: nosotros estamos.', fb: SER_FB, tag: 'conj' },
      { t: 'mc', q: 'Foutenjacht: welke zin is goed? «Jij bent in het park.»', o: ['Tú estás en el parque.', 'Tú eres en el parque.', 'Tú esas en el parque.'], x: 'Tú → estás: est- + ás, met accent. «Esas» betekent «die» (esas casas).', fb: SER_FB, tag: 'conj' },
      { t: 'mc', q: 'In «Ustedes son cerca del banco» zit een fout. Wat moet er staan in plaats van «son»?', o: ['están', 'es', 'somos'], x: 'Cerca del banco is een plek → estar. Ustedes → están.', tag: 'conj' },
      { t: 'cloze', s: 'Soy de Holanda, pero ahora ___ en México.', a: ['estoy'], o: ['estoy', 'soy', 'es'], nl: 'Ik kom uit Nederland, maar nu ben ik in Mexico.', x: 'Waar je vandaan komt = ser (soy de). Waar je nu bent = estar (estoy en).', tag: 'conj' },
      { t: 'cloze', s: 'Tú ___ en el parque.', h: 'estar', a: ['estás'], nl: 'Jij bent in het park.', fb: SER_FB, tag: 'conj' },
      { t: 'cloze', s: 'Nosotros ___ en el centro de la ciudad.', h: 'estar', a: ['estamos'], nl: 'Wij zijn in het centrum van de stad.', fb: SER_FB, tag: 'conj' },
      { t: 'cloze', s: 'Ustedes ___ cerca del banco.', h: 'estar', a: ['están'], nl: 'Jullie zijn dicht bij de bank.', x: 'Ustedes is in Latijns-Amerika «jullie» én «u» (meervoud): están.', fb: SER_FB, tag: 'conj' },
      { t: 'cloze', s: 'Yo ___ en la casa de mi tío.', h: 'estar', a: ['estoy'], nl: 'Ik ben in het huis van mijn oom.', uitz: 'Bij yo is het <b>estoy</b>, niet <s>esto</s>. Reden: heel korte werkwoorden krijgen bij yo -oy (soy, voy, doy, estoy).', fb: SER_FB, tag: 'conj' },
      { t: 'cloze', s: 'Usted ___ al lado de la farmacia.', h: 'estar', a: ['está'], nl: 'U staat naast de apotheek.', x: 'Usted krijgt de vorm van él/ella: está, met accent.', fb: SER_FB, tag: 'conj' },
      { t: 'cloze', s: 'Mis padres ___ en casa.', h: 'estar', a: ['están'], nl: 'Mijn ouders zijn thuis.', fb: SER_FB, tag: 'conj' },
      { t: 'order', s: 'Nosotros estamos en el centro.', nl: 'Wij zijn in het centrum.', tag: 'conj' },
      // ---- al / del: koppelen, kiezen uit vier, ir a ↔ venir de ----
      { t: 'match', p: [['al', 'a + el'], ['del', 'de + el'], ['a la', 'a + la'], ['de los', 'de + los'], ['a El Salvador', 'a + El Salvador (naam)']], nog: true, tag: 'contractions' },
      { t: 'cloze', s: 'Vamos ___ banco.', a: ['al'], o: ['al', 'a', 'de', 'del'], nl: 'Wij gaan naar de bank.', x: 'Heen → a. Daarna el banco → plakken: al.', tag: 'contractions' },
      { t: 'cloze', s: 'Vengo ___ mercado.', a: ['del'], o: ['del', 'de', 'a', 'al'], nl: 'Ik kom van de markt.', x: 'Vandaan → de. Daarna el mercado → plakken: del.', tag: 'contractions' },
      { t: 'cloze', s: 'Es el carro ___ señor Pérez.', a: ['del'], o: ['del', 'de', 'a', 'al'], nl: 'Het is de auto van meneer Pérez.', x: 'Van iemand → de. Je zegt el señor Pérez, dus de + el = del.', tag: 'contractions' },
      { t: 'cloze', s: 'Vengo ___ la escuela.', a: ['de'], o: ['de', 'del', 'a', 'al'], nl: 'Ik kom van school.', x: 'Vandaan → de. Daarna la (niet el) → niets plakken: de la escuela.', tag: 'contractions' },
      { t: 'cloze', s: 'Voy ___ la farmacia.', a: ['a'], o: ['a', 'al', 'de', 'del'], nl: 'Ik ga naar de apotheek.', x: 'Heen → a. Daarna la → niets plakken: a la farmacia.', tag: 'contractions' },
      { t: 'cloze', s: 'Viajamos ___ El Salvador.', a: ['a'], o: ['a', 'al', 'de', 'del'], nl: 'Wij reizen naar El Salvador.', uitz: 'Geen <i>al</i>: <b>El</b> (hoofdletter) hoort bij de naam van het land. Een naam verander je niet, dus <i>a El Salvador</i>.', tag: 'contractions' },
      { t: 'cloze', s: 'Mi amiga es ___ El Salvador.', a: ['de'], o: ['de', 'del', 'a', 'al'], nl: 'Mijn vriendin komt uit El Salvador.', uitz: 'Geen <i>del</i>: <b>El</b> hoort bij de naam van het land, dus <i>de El Salvador</i>.', tag: 'contractions' },
      { t: 'mc', q: 'Foutenjacht: welke zin is goed? «Ik ga naar het museum en kom van het park.»', o: ['Voy al museo y vengo del parque.', 'Voy al museo y voy del parque.', 'Voy a el museo y vengo de el parque.'], x: 'Heen = ir a (voy al), terug = venir de (vengo del). En a + el / de + el plak je altijd.', tag: 'contractions' },
      { t: 'cloze', s: 'Voy al mercado y ___ del mercado.', h: 'venir, yo', a: ['vengo'], nl: 'Ik ga naar de markt en kom van de markt.', x: 'Ir a (heen) ↔ venir de (terug): voy al…, vengo del…', fb: [{ has: 'voy', tip: '<b>Voy</b> = ik ga (heen, met <i>a</i>). Ergens vandaan komen is <b>venir de</b>: <i>vengo del mercado</i>.' }, { has: ['veno', 'viengo', 'vino'], tip: 'Venir is bij yo onregelmatig: <b>vengo</b> (met een g, net als tengo).' }], tag: 'contractions' },
      { t: 'cloze', s: 'Voy ___ museo y vengo del parque.', h: 'naar het', a: ['al'], nl: 'Ik ga naar het museum en kom van het park.', fb: AL_FB, tag: 'contractions' },
      { t: 'cloze', s: 'Voy al museo y vengo ___ parque.', h: 'van het', a: ['del'], nl: 'Ik ga naar het museum en kom van het park.', fb: AL_FB, tag: 'contractions' },
      { t: 'tr', nl: 'Wij reizen naar El Salvador.', a: ['Viajamos a El Salvador.'], uitz: 'Geen <i>al</i>: <b>El</b> hoort bij de naam van het land, dus <i>a El Salvador</i>.', fb: AL_FB, tag: 'contractions' },
      { t: 'tr', nl: 'Het is de auto van meneer Pérez.', a: ['Es el carro del señor Pérez.', 'Es el auto del señor Pérez.'], x: 'De + el señor = del señor. In Latijns-Amerika: el carro (of el auto).', fb: AL_FB, tag: 'contractions' },
      { t: 'order', s: 'Voy al museo y vengo del parque.', nl: 'Ik ga naar het museum en kom van het park.', tag: 'contractions' },
      // ---- hay / está met de kernwoorden van de stad: regel en spelling tegelijk ----
      { t: 'cloze', s: 'Vivo en una ___ grande.', h: 'stad', a: ['ciudad'], nl: 'Ik woon in een grote stad.', x: 'Ciudad: eerst c-i, dan u (ciu-dad).', fb: CITY_FB, tag: 'hay-estar' },
      { t: 'cloze', s: 'El hotel está en el ___.', h: 'centrum', a: ['centro'], nl: 'Het hotel is in het centrum.', fb: CITY_FB, tag: 'hay-estar' },
      { t: 'mc', q: '«Er is een bushalte, en de halte is dichtbij.»', o: ['Hay una parada y la parada está cerca.', 'Está una parada y la parada hay cerca.', 'Hay una parada y la parada es cerca.'], x: 'Una parada (nieuw, onbepaald) → hay. La parada (bekend) + waar → está.', tag: 'hay-estar' },
      { t: 'tr', nl: 'In mijn stad is een groot park.', a: ['En mi ciudad hay un parque grande.', 'Hay un parque grande en mi ciudad.'], x: 'Un parque (onbepaald) → hay.', fb: CITY_FB, tag: 'hay-estar' },
      { t: 'tr', nl: 'Het centrum is dichtbij.', a: ['El centro está cerca.', 'El centro queda cerca.'], x: 'El centro (bepaald) + waar → está.', fb: CITY_FB, tag: 'hay-estar' },
      { t: 'tr', nl: 'Er is een bushalte op de hoek.', a: ['Hay una parada de autobús en la esquina.', 'Hay una parada de bus en la esquina.', 'Hay una parada en la esquina.', 'En la esquina hay una parada de autobús.', 'En la esquina hay una parada de bus.', 'En la esquina hay una parada.'], fb: CITY_FB, tag: 'hay-estar' },
      { t: 'tr', nl: 'Is er een bank in het centrum?', a: ['¿Hay un banco en el centro?'], fb: CITY_FB, tag: 'hay-estar' },
      { t: 'tr', nl: 'De bushalte is tegenover het park.', a: ['La parada está enfrente del parque.', 'La parada de autobús está enfrente del parque.', 'La parada de bus está enfrente del parque.', 'La parada está frente al parque.', 'La parada de autobús está frente al parque.', 'La parada de bus está frente al parque.'], x: 'La parada (bepaald) → está. Enfrente de + el parque → enfrente del parque.', fb: CITY_FB, tag: 'hay-estar' },
      // ---- richtingen: a la izquierda ----
      { t: 'cloze', s: 'Gire a la ___.', h: 'links', a: ['izquierda'], nl: 'Ga links af. (u)', x: 'Izquierda: i-z-q-u-i-e-r-d-a, met «qui» in het midden.', tag: 'prepositions' },
      { t: 'tr', nl: 'De bushalte is links.', a: ['La parada está a la izquierda.', 'La parada de autobús está a la izquierda.', 'La parada de bus está a la izquierda.'], fb: IZQ, tag: 'prepositions' },
      // ---- woorden: a pie ↔ la piel, el correo ----
      { t: 'mc', q: '«Voy al centro a pie.» Hoe ga ik?', o: ['te voet', 'met de bus', 'met de auto'], x: 'El pie = de voet, a pie = te voet. Niet verwarren met la piel = de huid.', tag: 'vocab' },
      { t: 'cloze', s: 'Me duele el ___.', h: 'voet', a: ['pie'], nl: 'Mijn voet doet pijn.', fb: [{ has: 'piel', tip: '<b>La piel</b> = de huid. De voet is <b>el pie</b>, zonder l.' }], tag: 'vocab' },
      { t: 'cloze', s: 'La ___ es suave.', h: 'huid', a: ['piel'], nl: 'De huid is zacht.', fb: [{ has: 'pie', tip: '<b>El pie</b> = de voet. De huid is <b>la piel</b>, met een l erachter.' }], tag: 'vocab' },
      { t: 'tr', nl: 'Waar is het postkantoor?', a: ['¿Dónde está la oficina de correos?', '¿Dónde está el correo?', '¿Dónde queda la oficina de correos?', '¿Dónde queda el correo?'], x: 'Voluit: la oficina de correos. Kort zeg je in Latijns-Amerika ook el correo.', tag: 'ser-estar' }
    ],
    // dictee (Práctica › Luisteren) en hardop zeggen: horen en spreken in plaats van alleen typen
    say: [['Estoy, estás, está, estamos, están.', 'Ik ben, jij bent, hij is, wij zijn, zij zijn (estar).'], ['Nosotros estamos en el centro.', 'Wij zijn in het centrum.'],
      ['Voy al museo y vengo del parque.', 'Ik ga naar het museum en kom van het park.'], ['Viajamos a El Salvador.', 'Wij reizen naar El Salvador.'],
      ['En mi ciudad hay un parque grande.', 'In mijn stad is een groot park.'], ['El centro está cerca.', 'Het centrum is dichtbij.'],
      ['Hay una parada de autobús en la esquina.', 'Er is een bushalte op de hoek.'], ['¿Hay un banco en el centro?', 'Is er een bank in het centrum?'],
      ['La parada está enfrente del parque.', 'De bushalte is tegenover het park.'], ['Gire a la izquierda.', 'Ga links af. (u)']]
  });
  X('a1-01', {
    ex: [
      { t: 'mc', q: 'Hoe schrijf je «pardon»?', o: ['perdón', 'perdon', 'pérdon'], x: 'De klemtoon ligt op de laatste lettergreep (per-DÓN) en het woord eindigt op -n: dan komt er een accent op de o.', tag: 'vocab' },
      { t: 'mc', q: 'Hoe schrijf je deze stad in Colombia?', o: ['Medellín', 'Medelín', 'Medellin'], x: 'Twee l\'en (ll klinkt als j: me-de-JIEN) en een accent op de í, want de klemtoon ligt achteraan en het woord eindigt op -n.', tag: 'vocab' },
      { t: 'cloze', s: 'Vivo en ___, Colombia.', h: 'stad met ll en í', a: ['Medellín'], nl: 'Ik woon in Medellín, Colombia.', fb: [{ has: ['medelin'], tip: 'Medellín heeft een <b>dubbele l</b> en een accent op de <b>í</b>.' }], tag: 'vocab' },
      { t: 'tr', nl: 'Pardon, waar is de wc?', a: ['Perdón, ¿dónde está el baño?', 'Disculpe, ¿dónde está el baño?', 'Perdone, ¿dónde está el baño?', 'Disculpa, ¿dónde está el baño?'], x: 'Perdón met accent op de o, dónde en está ook met accent.', tag: 'vocab' }
    ],
    say: [['Vivo en Medellín.', 'Ik woon in Medellín.'], ['Perdón, ¿dónde está el baño?', 'Pardon, waar is de wc?']]
  });

  /* ---------- Lupe-rapport 1 dec, tiende ronde: telkens een ándere aanpak ----------
     klokkijken → beslisregel in twee vragen bovenaan a1-05 + gerichte tip; presente → minitabel en contrastparen tú ↔ usted;
     al lado del → één blok met twee gaten; hay/está → vraagwoord koppelen (woordtegels en dicteezinnen);
     wederkerend → kiezen tussen vervoegd (me levanto) en infinitief (tengo que levantarme). */
  S.reworked = S.reworked.concat([
    { tag: 'time', unit: 'a1-05', v: '1.117.0', date: '2026-12-01T22:30:00Z', what: 'ANDERE AANPAK klokkijken: beslisregel in twee vragen bovenaan a1-05 (is het uur 1? → es la / a la, anders son las / a las; :15 y cuarto, :30 y media, :45 menos cuarto), ezelsbruggetje «las = meer dan één uur», 13 oefeningen' },
    { ids: ['x|a1-05|7', 'x|a1-05|18'], v: '1.117.0', date: '2026-12-01T22:30:00Z', what: 'gerichte tip bij «Es las…», «y cuarto» in plaats van «y media» en «a la» bij meer uren' },
    { tag: 'pres-regular', unit: 'a1-05', v: '1.117.0', date: '2026-12-01T22:30:00Z', what: 'ANDERE AANPAK: minitabel -ar/-er/-ir met usted = vorm van hij/zij, 10 contrastparen tú ↔ usted (en -emos ↔ -imos), -ir met nosotros, gerichte tip bij de tú-vorm na usted' },
    { ids: ['x|a1-05|24', 'x|a1-05|22', 'x|a1-05|5', 'c|vivir|pres'], v: '1.117.0', date: '2026-12-01T22:30:00Z', what: 'gerichte tip bij hablas/vives na usted en bij de verkeerde persoon; beslisregel vivir: -imos bij nosotros' },
    { tag: 'contractions', unit: 'a1-04', v: '1.117.0', date: '2026-12-01T22:30:00Z', what: 'ANDERE AANPAK: «al lado del» als één blok (eerste gat al, tweede gat del), zinnen met twee gaten, blok kiezen en typen' },
    { ids: ['x|a1-04|14', 'x|a1-04|5'], v: '1.117.0', date: '2026-12-01T22:30:00Z', what: 'gerichte tip: begin van het blok = al lado, einde = del + ding' },
    { tag: 'hay-estar', unit: 'a1-04', v: '1.117.0', date: '2026-12-01T22:30:00Z', what: 'ANDERE AANPAK: vraagwoord koppelen (¿Qué hay…? / ¿Hay un…? ↔ ¿Dónde está…?) met woordtegels, dictee- en vertaalzinnen naast elkaar' },
    { ids: ['x|a1-04|39', 'x|a1-04|18'], v: '1.117.0', date: '2026-12-01T22:30:00Z', what: 'gerichte tip bij «¿Qué está…?» en «¿Dónde hay…?»' },
    { tag: 'reflexive', unit: 'a1-08', v: '1.117.0', date: '2026-12-01T22:30:00Z', what: 'ANDERE AANPAK: beslisregel «staat er al een vervoegd werkwoord vóór?» → me levanto of levantarme, kiezen en typen, stamwisseling als uitzondering met reden' },
    { tag: 'obligation', unit: 'a2-06', v: '1.117.0', date: '2026-12-01T22:30:00Z', what: 'tener que + infinitief (ook wederkerend: levantarte, cuidarse), «tengo que empezar» (niet empiezar)' }
  ]);
  // een bestaande oefening opzoeken op haar tekst (zo blijft de nummering van je voortgang ongemoeid)
  const find = (unit, key, t) => { const e = S.C.get(unit).ex.find(x => (!t || x.t === t) && (x.q === key || x.s === key || x.nl === key)); if (!e) throw new Error('Lupe 1 dec: oefening niet gevonden: ' + key); return e; };

  /* 🕒 klokkijken */
  const TIME_FB = [
    { has: ['es las'], tip: '<b>Es</b> hoort alleen bij <b>één</b> uur (es la una). Bij twee uur en later is het meervoud: <b>son las</b> tres. Ezelsbruggetje: <b>las = meer dan één uur → son las</b>.' },
    { has: ['son las una', 'a las una', 'es la uno', 'es las uno'], tip: '⚠️ Uitzondering: één uur is enkelvoud: <b>es la una</b>, <b>a la una</b>. Reden: una is één (uur), dus werkwoord en lidwoord in het enkelvoud.' },
    { has: ['a la', 'son la'], not: ['a la una', 'es la una'], tip: 'Bij meer dan één uur is het meervoud: <b>a las</b> siete, <b>son las</b> seis. Alleen bij één uur zeg je a la / es la.' },
    { has: ['las dos y media', 'las cuatro y media'], tip: 'Het Spaans telt vanaf het uur dat geweest is: 13:30 = <i>la una y media</i>, 15:30 = <i>las tres y media</i> (in het Nederlands half twee en half vier).' },
    { has: ['y cuarto', 'y media', 'menos cuarto'], tip: 'Kijk naar de minuten: <b>:15 = y cuarto</b> (kwart over) · <b>:30 = y media</b> (half) · <b>:45 = menos cuarto</b> (kwart voor het volgende uur).' }
  ];
  Object.assign(find('a1-05', 'Hoe laat is het? 15:30'), { fb: TIME_FB, x: 'Twee vragen: is het uur 1? Nee (3) → son las. Minuten :30 → y media. Dus: Son las tres y media (half vier).' });
  Object.assign(find('a1-05', '«Hoe laat begint de les?» — De les begint om één uur:'), { fb: TIME_FB });
  S.C.get('a1-05').grammar.unshift(
    { t: 'Beslisregel: hoe laat is het?', es: '¿Es la una o son las…?',
      html: `<p>Stel jezelf twee vragen, in deze volgorde:</p>
<p><b>1. Is het uur 1?</b> Dan <b>Es la una</b>. Anders: <b>Son las …</b> Bij «om» geldt hetzelfde: <b>a la una</b>, anders <b>a las …</b></p>
<p><b>2. Hoeveel minuten?</b> <b>:15 = y cuarto</b> · <b>:30 = y media</b> · <b>:45 = menos cuarto</b> (van het volgende uur), of gewoon <i>y cuarenta y cinco</i>.</p>
<p>🧠 <b>Ezelsbruggetje:</b> <b>las = meer dan één uur → son las / a las</b>.</p>
<p>⚠️ Let op: <i>Son las tres y media</i> = 15:30 = <b>half vier</b>. Het Spaans telt vanaf het uur dat geweest is.</p>
<p>⚠️ Uitzondering: alleen bij één uur is het enkelvoud (<i>es la una, a la una</i>). Reden: <i>una</i> is één uur, dus werkwoord en lidwoord in het enkelvoud.</p>`,
      table: [['klok', 'Spaans', 'Nederlands'], ['13:30', 'Es la una y media.', 'Het is half twee.'], ['15:30', 'Son las tres y media.', 'Het is half vier.'], ['19:15', 'Son las siete y cuarto.', 'Het is kwart over zeven.'], ['om 6:15', 'Me levanto a las seis y cuarto.', 'Ik sta om kwart over zes op.'], ['om 10:00', 'La clase empieza a las diez.', 'De les begint om tien uur.']],
      sum: '¿Es la una? Si no: son las… / a las…' },
    { t: 'Minitabel: welke uitgang bij welke persoon?', es: 'Usted = la forma de él / ella',
      html: `<p>Kijk eerst <b>wie</b> het doet. De regel die het vaakst misgaat: <b>usted = zelfde vorm als hij/zij</b>, dus <b>zonder -s</b>. De -s hoort alleen bij <i>tú</i>.</p>
<p><i>¿Hablas inglés?</i> (jij) ↔ <i>¿Habla usted inglés?</i> (u) · <i>¿Dónde vives?</i> (jij) ↔ <i>¿Dónde vive usted?</i> (u)</p>
<p>-er en -ir gaan hetzelfde, behalve bij <b>nosotros</b>: <i>comemos</i> maar <i>viv<b>i</b>mos, escrib<b>i</b>mos</i>.</p>
<p>⚠️ Uitzondering: <i>usted</i> betekent «u» maar vervoegt als «hij/zij». Reden: usted komt van <i>vuestra merced</i> («uwe genade»), waar je in de derde persoon over sprak. Daarom ook <i>ustedes</i> → <i>ellos</i>-vorm: <i>ustedes viven</i>.</p>`,
      table: [['wie', '-ar (hablar)', '-er (comer)', '-ir (vivir)'], ['yo', 'hablo', 'como', 'vivo'], ['tú', 'hablas', 'comes', 'vives'], ['él / ella / usted', 'habla', 'come', 'vive'], ['nosotros', 'hablamos', 'comemos', 'vivimos'], ['ellos / ustedes', 'hablan', 'comen', 'viven']],
      sum: 'Usted habla, usted vive: sin -s.' }
  );
  /* 👤 presente: de tú-vorm na usted, en -imos bij -ir */
  const TU_FB = (tu, ok) => [{ has: tu, tip: '<b>' + tu + '</b> is de vorm van <i>tú</i> (met -s). <b>Usted</b> krijgt de vorm van hij/zij, zonder -s: <b>' + ok + '</b>.' }];
  const IR_FB = [{ has: ['vivemos', 'escribemos', 'abremos', 'recibemos'], tip: '-ir-werkwoorden krijgen bij nosotros <b>-imos</b> (de i van de infinitief): viv<b>i</b>mos, escrib<b>i</b>mos. Alleen -er heeft -emos.' }];
  Object.assign(find('a1-05', '¿___ usted inglés?'), { fb: TU_FB('hablas', 'habla') });
  Object.assign(find('a1-05', '¿Dónde ___ usted?'), { fb: TU_FB('vives', 'vive') });
  Object.assign(find('a1-05', 'Mis padres ___ a las ocho.'), { fb: [{ has: ['ceno', 'cenas', 'cena', 'cenamos'], tip: '<i>Mis padres</i> = <b>ellos</b> (meer personen) → <b>-an</b>: cenan.' }], nl: 'Mijn ouders eten om acht uur (avondeten).' });

  X('a1-05', {
    ex: [
      // 🕒 klokkijken: eerst kiezen met de regel, dan zelf typen
      { t: 'mc', q: 'Hoe laat is het? 13:30', o: ['Es la una y media.', 'Son las una y media.', 'Es las una y media.'], x: 'Vraag 1: het uur is 1 → es la una. Vraag 2: :30 → y media. In het Nederlands: half twee.', fb: TIME_FB, tag: 'time' },
      { t: 'mc', q: 'Hoe laat is het? 19:15', o: ['Son las siete y cuarto.', 'Es las siete y cuarto.', 'Son las siete y media.'], x: 'Het uur is niet 1 → son las. :15 → y cuarto.', fb: TIME_FB, tag: 'time' },
      { t: 'cloze', s: 'Me levanto ___ seis y cuarto.', a: ['a las'], o: ['a las', 'a la', 'las'], nl: 'Ik sta om kwart over zes op.', x: 'Om + meer dan één uur → a las.', fb: TIME_FB, tag: 'time' },
      { t: 'cloze', s: 'La clase empieza a ___ diez.', a: ['las'], o: ['las', 'la', 'los'], nl: 'De les begint om tien uur.', x: 'Las = meer dan één uur: a las diez.', tag: 'time' },
      { t: 'cloze', s: 'La reunión es ___ una.', a: ['a la'], o: ['a la', 'a las', 'la'], nl: 'De vergadering is om één uur.', x: '⚠️ Uitzondering: één uur → a la una (enkelvoud). Reden: una is één uur.', tag: 'time' },
      { t: 'cloze', s: '___ las ocho menos cuarto.', a: ['Son'], o: ['Son', 'Es', 'Están'], nl: 'Het is kwart voor acht.', x: 'Las ocho = meer dan één uur → son. Menos cuarto = kwart vóór.', tag: 'time' },
      { t: 'cloze', s: '___ la una y cuarto.', a: ['Es'], o: ['Es', 'Son'], nl: 'Het is kwart over één.', x: '⚠️ Uitzondering: bij één uur es la una. Reden: una is één uur, dus enkelvoud.', tag: 'time' },
      { t: 'cloze', s: 'Son las tres y ___.', h: ':30', a: ['media'], nl: 'Het is half vier.', x: ':30 = y media. Son las tres y media = 15:30 = half vier.', fb: TIME_FB, tag: 'time' },
      { t: 'cloze', s: 'Son las nueve ___ cuarto.', h: '8:45', a: ['menos'], nl: 'Het is kwart voor negen.', x: ':45 = menos cuarto van het volgende uur: las nueve menos cuarto.', tag: 'time' },
      { t: 'tr', nl: 'Het is half twee.', a: ['Es la una y media.'], x: 'Half twee = 13:30. Het uur is 1 → es la una; :30 → y media.', fb: TIME_FB, tag: 'time' },
      { t: 'tr', nl: 'Het is kwart over drie.', a: ['Son las tres y cuarto.'], fb: TIME_FB, tag: 'time' },
      { t: 'tr', nl: 'Het is kwart voor negen.', a: ['Son las nueve menos cuarto.', 'Son las ocho y cuarenta y cinco.', 'Es cuarto para las nueve.', 'Son cuarto para las nueve.', 'Es un cuarto para las nueve.'], x: 'Menos cuarto, of gewoon y cuarenta y cinco. In Mexico en Midden-Amerika hoor je ook: cuarto para las nueve.', fb: TIME_FB, tag: 'time' },
      { t: 'tr', nl: 'Ik eet om zeven uur.', a: ['Como a las siete.', 'Ceno a las siete.', 'Yo como a las siete.', 'Yo ceno a las siete.', 'A las siete como.', 'A las siete ceno.'], x: 'Om zeven uur = a las siete (meer dan één uur → las).', fb: TIME_FB, tag: 'time' },
      // 👤 contrastparen: kies tussen de tú-vorm en de usted-vorm
      { t: 'cloze', s: '¿___ usted español?', h: 'hablar', a: ['Habla'], o: ['Habla', 'Hablas'], nl: 'Spreekt u Spaans?', x: 'Usted = vorm van hij/zij, zonder -s: habla.', tag: 'pres-regular' },
      { t: 'cloze', s: '¿___ tú español?', h: 'hablar', a: ['Hablas'], o: ['Hablas', 'Habla'], nl: 'Spreek jij Spaans?', x: 'Tú krijgt de -s: hablas.', tag: 'pres-regular' },
      { t: 'cloze', s: '¿Dónde ___ tú?', h: 'vivir', a: ['vives'], o: ['vives', 'vive'], nl: 'Waar woon jij?', x: 'Tú → vives (met -s). Usted → vive.', tag: 'pres-regular' },
      { t: 'cloze', s: 'Usted ___ mucho, ¿no?', h: 'trabajar', a: ['trabaja'], o: ['trabaja', 'trabajas'], nl: 'U werkt veel, toch?', x: 'Usted = vorm van hij/zij: trabaja.', tag: 'pres-regular' },
      { t: 'cloze', s: '¿Usted ___ café o té?', h: 'tomar', a: ['toma'], o: ['toma', 'tomas'], nl: 'Drinkt u koffie of thee?', x: 'Usted → toma (zonder -s).', tag: 'pres-regular' },
      { t: 'cloze', s: 'Yo ___ a las siete.', h: 'desayunar', a: ['desayuno'], o: ['desayuno', 'desayuna'], nl: 'Ik ontbijt om zeven uur.', x: 'Yo → -o: desayuno. Desayuna is hij/zij/u.', tag: 'pres-regular' },
      { t: 'cloze', s: 'Yo ___ un correo.', h: 'escribir', a: ['escribo'], o: ['escribo', 'escribe'], nl: 'Ik schrijf een e-mail.', x: 'Yo → -o: escribo.', tag: 'pres-regular' },
      { t: 'cloze', s: 'Nosotros ___ en Lima.', h: 'vivir', a: ['vivimos'], o: ['vivimos', 'vivemos'], nl: 'Wij wonen in Lima.', x: '-ir bij nosotros → -imos: vivimos. «Vivemos» bestaat niet.', fb: IR_FB, tag: 'pres-regular' },
      { t: 'cloze', s: 'Nosotros ___ muchos mensajes.', h: 'escribir', a: ['escribimos'], o: ['escribimos', 'escribemos'], nl: 'Wij schrijven veel berichten.', x: '-ir bij nosotros → -imos: escribimos.', fb: IR_FB, tag: 'pres-regular' },
      { t: 'cloze', s: 'Mis abuelos ___ a las siete.', h: 'cenar', a: ['cenan'], o: ['cenan', 'cena'], nl: 'Mijn opa en oma eten om zeven uur (avondeten).', x: 'Mis abuelos = ellos → -an: cenan.', tag: 'pres-regular' },
      // daarna zelf typen
      { t: 'cloze', s: '¿___ usted con tarjeta?', h: 'pagar', a: ['Paga'], nl: 'Betaalt u met de kaart?', fb: TU_FB('pagas', 'paga'), tag: 'pres-regular' },
      { t: 'cloze', s: 'Nosotros ___ en Guadalajara.', h: 'vivir', a: ['vivimos'], nl: 'Wij wonen in Guadalajara.', fb: IR_FB, tag: 'pres-regular' },
      { t: 'cloze', s: 'Yo ___ un mensaje a mi hermana.', h: 'escribir', a: ['escribo'], nl: 'Ik schrijf een bericht aan mijn zus.', fb: [{ has: ['escribe', 'escribes'], tip: 'Yo → altijd <b>-o</b>: escribo.' }], tag: 'pres-regular' },
      { t: 'cloze', s: 'Ustedes ___ en un restaurante.', h: 'comer', a: ['comen'], nl: 'Jullie eten in een restaurant.', x: 'Ustedes = vorm van ellos: comen.', fb: [{ has: ['comemos', 'comes', 'come'], tip: '<b>Ustedes</b> krijgt de vorm van ellos: <b>-en</b> → comen.' }], tag: 'pres-regular' },
      { t: 'tr', nl: 'Waar woont u?', a: ['¿Dónde vive usted?', '¿Dónde vive?', '¿Usted dónde vive?'], fb: TU_FB('vives', 'vive'), tag: 'pres-regular' },
      { t: 'tr', nl: 'Spreekt u Spaans?', a: ['¿Habla usted español?', '¿Habla español?', '¿Usted habla español?'], fb: TU_FB('hablas', 'habla'), tag: 'pres-regular' },
      { t: 'order', s: '¿Dónde vive usted?', nl: 'Waar woont u?', tag: 'pres-regular' },
      { t: 'order', s: 'Nosotros vivimos en Lima.', nl: 'Wij wonen in Lima.', tag: 'pres-regular' }
    ],
    say: [['Son las tres y media.', 'Het is half vier.'], ['Es la una y media.', 'Het is half twee.'], ['¿Habla usted español?', 'Spreekt u Spaans?']]
  });

  /* 🧱 al lado del als één blok · ❓ ¿Qué hay…? ↔ ¿Dónde está…? */
  const LADO_FB = [
    { has: ['del lado'], tip: 'Het blok begint altijd met <b>al lado</b>. <i>Del</i> komt pas aan het einde: al lado <b>del</b> banco.' },
    { has: ['al lado al'], tip: 'Tweede gat = het einde, «van de bank»: <b>del</b>. Eerste gat al, tweede gat del.' },
    { has: ['a lado'], tip: 'Het begin is <b>al</b> lado: a + el lado (lado is mannelijk).' },
    { has: ['al lado de el'], tip: 'De + el plak je aan elkaar: al lado <b>del</b>.' },
    { has: ['al lado de'], not: ['al lado del', 'al lado de la', 'al lado de los', 'al lado de las'], tip: 'Na <i>al lado de</i> volgt hier <i>el</i>, dus plakken: al lado <b>del</b>.' }
  ];
  Object.assign(find('a1-04', 'La panadería está ___ lado del banco.'), { fb: [{ has: ['del', 'a el'], tip: 'Eerste gat = het <b>begin</b> van het blok: <b>al</b> lado. <i>Del</i> staat al aan het einde (del banco).' }] });
  Object.assign(find('a1-04', 'La farmacia está al lado ___ banco.'), { fb: [{ has: ['al'], not: ['del'], tip: 'Tweede gat = het <b>einde</b>: van de bank = <b>del</b> banco. <i>Al</i> staat al vooraan (al lado).' }, { has: ['de el'], tip: 'De + el plak je: <b>del</b>.' }] });
  const HAY_Q_FB = [
    { has: ['que esta', 'que es', 'que estan'], tip: '<b>¿Qué…?</b> vraagt wát er is → <b>hay</b>: ¿Qué hay para ver aquí? Está hoort bij <b>¿Dónde…?</b> (wáár iets is).' },
    { has: ['donde hay'], tip: '<b>¿Dónde…?</b> vraagt wáár iets is → <b>está</b>: ¿Dónde está la parada? <i>Hay</i> hoort bij ¿Qué hay…? en ¿Hay un…?' },
    { has: ['esta un', 'esta una', 'es un', 'es una'], tip: '«Is er een…?» = <b>¿Hay un / una…?</b>' }
  ];
  Object.assign(find('a1-04', 'Wat is er hier te zien?', 'tr'), { fb: HAY_Q_FB, x: '¿Qué…? (wat is er?) → hay. ¿Dónde…? (waar is het?) → está.' });
  Object.assign(find('a1-04', 'Pardon, waar is de bushalte?', 'tr'), { fb: HAY_Q_FB });
  X('a1-04', {
    grammar: [
      { t: 'Al lado del: één blok met twee gaten', es: 'Al lado del banco',
        html: `<p>Leer <b>al lado del</b> als één blok, niet als losse keuzes:</p>
<p>🧱 <b>al lado</b> = het <b>begin</b>: a + el lado (het woord <i>lado</i> is mannelijk).<br>🧱 <b>del banco</b> = het <b>einde</b>: van de bank.</p>
<p>🧠 <b>Ezelsbruggetje: eerste gat = al, tweede gat = del.</b> <i>La panadería está <b>al</b> lado <b>del</b> banco.</i></p>
<p>Is het ding vrouwelijk, dan verandert alleen het einde: <i>al lado <b>de la</b> iglesia</i>. Het begin blijft altijd <b>al lado</b>.</p>`,
        table: [['begin (altijd)', 'einde', 'voorbeeld'], ['al lado', 'del + el-woord', 'al lado del parque'], ['al lado', 'de la + la-woord', 'al lado de la plaza'], ['al lado', 'de los / de las', 'al lado de los baños']],
        ex: [['El museo está al lado del parque.', 'Het museum is naast het park.'], ['El hotel está al lado de la plaza.', 'Het hotel is naast het plein.']],
        sum: 'Primer hueco: al. Segundo hueco: del.' },
      { t: '¿Qué hay…? of ¿Dónde está…?', es: 'La pregunta decide',
        html: `<p>In een vraag beslist het <b>vraagwoord</b>:</p>
<p>❓ <b>¿Qué hay…?</b> (wát is er?) en <b>¿Hay un / una…?</b> (is er een…?) → <b>hay</b>.</p>
<p>📍 <b>¿Dónde está…?</b> (wáár is het?) → <b>está</b>, met <i>el / la</i> erachter.</p>
<p>🧠 <b>Ezelsbruggetje:</b> <b>wat → hay, waar → está</b>. Zeg ze steeds als paar: <i>¿Qué hay en el centro? — ¿Dónde está el centro?</i></p>`,
        table: [['hay (wat / is er?)', 'está (waar?)'], ['¿Qué hay para ver aquí?', '¿Dónde está el museo?'], ['¿Qué hay en el centro?', '¿Dónde está la parada de bus?'], ['Disculpe, ¿hay un banco cerca?', '¿Dónde está el banco?'], ['¿Qué hay de comer?', '¿Dónde está el restaurante?']],
        sum: '¿Qué? → hay. ¿Dónde? → está.' }
    ],
    ex: [
      // 🧱 al lado del: twee gaten, één blok
      { t: 'mc', q: 'Welke twee woordjes passen? «La panadería está ___ lado ___ banco.» (De bakkerij is naast de bank.)', o: ['al … del', 'del … al', 'al … al', 'a … de'], x: 'Eerste gat = begin van het blok: al lado. Tweede gat = einde: del banco.', tag: 'contractions' },
      { t: 'mc', q: 'Welke twee woordjes passen? «El museo está ___ lado ___ parque.» (Het museum is naast het park.)', o: ['al … del', 'del … al', 'del … del', 'a … de el'], x: 'Al lado (begin) + del parque (einde).', tag: 'contractions' },
      { t: 'mc', q: 'Welke twee woordjes passen? «El hotel está ___ lado ___ la plaza.» (Het hotel is naast het plein.)', o: ['al … de', 'al … del', 'del … de', 'a … del'], x: 'Begin blijft al lado. La plaza is vrouwelijk: de la, niets plakken.', tag: 'contractions' },
      { t: 'cloze', s: 'El hotel está ___ lado de la plaza.', a: ['al'], o: ['al', 'del', 'a la'], nl: 'Het hotel is naast het plein.', x: 'Het begin is altijd al lado, ook als er de la volgt.', fb: LADO_FB, tag: 'contractions' },
      { t: 'cloze', s: 'La farmacia está al lado de ___ iglesia.', a: ['la'], o: ['la', 'el', 'del'], nl: 'De apotheek is naast de kerk.', x: 'La iglesia is vrouwelijk → de la. Alleen el plakt.', tag: 'contractions' },
      { t: 'cloze', s: 'El banco está al lado ___ mercado.', a: ['del'], o: ['del', 'de el', 'al'], nl: 'De bank is naast de markt.', x: 'Einde van het blok: de + el mercado = del mercado.', fb: LADO_FB, tag: 'contractions' },
      { t: 'cloze', s: 'La escuela está ___ cine.', h: 'naast', a: ['al lado del'], o: ['al lado del', 'del lado al', 'al lado de el'], nl: 'De school is naast de bioscoop.', x: 'Het hele blok: al lado del cine.', fb: LADO_FB, tag: 'contractions' },
      { t: 'cloze', s: 'El café está ___ hospital.', h: 'naast', a: ['al lado del'], nl: 'Het café is naast het ziekenhuis.', x: 'Al lado (begin) + del hospital (einde).', fb: LADO_FB, tag: 'contractions' },
      { t: 'cloze', s: 'La tienda está ___ estación.', h: 'naast', a: ['al lado de la'], nl: 'De winkel is naast het station.', x: 'La estación is vrouwelijk: al lado de la estación.', fb: LADO_FB, tag: 'contractions' },
      { t: 'order', s: 'El museo está al lado del parque.', nl: 'Het museum is naast het park.', tag: 'contractions' },
      { t: 'tr', nl: 'Het museum is naast het park.', a: ['El museo está al lado del parque.'], fb: LADO_FB, tag: 'contractions' },
      // ❓ ¿Qué hay…? ↔ ¿Dónde está…? als paar
      { t: 'order', s: '¿Qué hay para ver aquí?', nl: 'Wat is er hier te zien?', tag: 'hay-estar' },
      { t: 'order', s: '¿Dónde está la parada de bus?', nl: 'Waar is de bushalte?', tag: 'hay-estar' },
      { t: 'order', s: '¿Qué hay en el centro?', nl: 'Wat is er in het centrum?', tag: 'hay-estar' },
      { t: 'order', s: 'Disculpe, ¿hay un banco cerca?', nl: 'Pardon, is er een bank in de buurt?', tag: 'hay-estar' },
      { t: 'order', s: '¿Qué hay de comer?', nl: 'Wat is er te eten?', tag: 'hay-estar' },
      { t: 'cloze', s: '¿Qué ___ en el centro?', a: ['hay'], o: ['hay', 'está', 'es'], nl: 'Wat is er in het centrum?', x: '¿Qué…? → hay.', fb: HAY_Q_FB, tag: 'hay-estar' },
      { t: 'cloze', s: '¿Dónde ___ el museo?', a: ['está'], o: ['está', 'hay', 'es'], nl: 'Waar is het museum?', x: '¿Dónde…? → está.', fb: HAY_Q_FB, tag: 'hay-estar' },
      { t: 'cloze', s: '¿Qué ___ de comer?', a: ['hay'], o: ['hay', 'está'], nl: 'Wat is er te eten?', x: '¿Qué…? → hay.', fb: HAY_Q_FB, tag: 'hay-estar' },
      { t: 'cloze', s: 'Disculpe, ¿___ un banco cerca?', a: ['hay'], o: ['hay', 'está'], nl: 'Pardon, is er een bank in de buurt?', x: '«Is er een…?» = ¿hay un…?', fb: HAY_Q_FB, tag: 'hay-estar' },
      { t: 'tr', nl: 'Wat is er in het centrum?', a: ['¿Qué hay en el centro?'], fb: HAY_Q_FB, tag: 'hay-estar' },
      { t: 'tr', nl: 'Wat is er te eten?', a: ['¿Qué hay de comer?', '¿Qué hay para comer?'], fb: HAY_Q_FB, tag: 'hay-estar' },
      { t: 'tr', nl: 'Pardon, is er een bank in de buurt?', a: ['Disculpe, ¿hay un banco cerca?', 'Disculpe, ¿hay un banco por aquí?', 'Disculpe, ¿hay un banco aquí cerca?', 'Perdón, ¿hay un banco cerca?', 'Perdón, ¿hay un banco por aquí?', 'Disculpa, ¿hay un banco cerca?'], fb: HAY_Q_FB, tag: 'hay-estar' },
      { t: 'tr', nl: 'Waar is het museum?', a: ['¿Dónde está el museo?', '¿Dónde queda el museo?'], fb: HAY_Q_FB, tag: 'hay-estar' }
    ],
    say: [['La panadería está al lado del banco.', 'De bakkerij is naast de bank.'], ['¿Qué hay para ver aquí?', 'Wat is er hier te zien?'], ['¿Dónde está la parada de bus?', 'Waar is de bushalte?'], ['¿Qué hay de comer?', 'Wat is er te eten?']]
  });

  /* 🛏️ wederkerend: vervoegd (me levanto) of infinitief (tengo que levantarme)? */
  const INF_FB = (inf, conj) => [
    { has: ['que me ' + inf.replace(/(me|te|se)$/, ''), 'me ' + inf.replace(/(me|te|se)$/, '')], tip: 'Nooit ertussen: <s>tengo que me …</s>. Plak het voornaamwoord áchter de infinitief: <b>' + inf + '</b> (of helemaal vooraan: me tengo que …).' },
    { has: conj, tip: 'Er staat al een vervoegd werkwoord vóór (tengo que / quiero). Dan komt de <b>infinitief</b> met het voornaamwoord erachter: <b>' + inf + '</b>.' },
    { has: inf.replace(/(me|te|se)$/, ''), not: inf, tip: 'Je mist het wederkerende stukje. Ik → <b>me</b>, en in de infinitief plak je het erachter: <b>' + inf + '</b>.' },
    { has: ['acuestarme', 'despiertarme'], tip: '⚠️ Uitzondering: de klinker verandert alleen in de vervoegde vorm (me acuesto). De infinitief blijft: <b>acostarme, despertarme</b>. Reden: de klemtoon ligt dan achteraan.' }
  ];
  const CONJ_FB = (conj, inf) => [
    { has: 'me ' + inf.replace(/me$/, ''), tip: 'Hier staat géén tengo que / quiero vóór, dus geen infinitief: vervoeg zelf. Yo → -o: <b>' + conj + '</b>.' },
    { has: inf, tip: 'Hier staat géén tengo que / quiero vóór: jij doet het zelf (yo), dus vervoegen met <b>me</b> vooraan: <b>' + conj + '</b>.' },
    { has: conj.replace(/^me /, ''), not: conj, tip: 'Vergeet het wederkerende stukje niet: yo → <b>me</b>. ' + conj + '.' }
  ];
  X('a1-08', {
    grammar: [
      { t: 'Beslisregel: me levanto of levantarme?', es: '¿Me levanto o tengo que levantarme?',
        html: `<p>Stel één vraag: <b>staat er al een vervoegd werkwoord vóór</b> (tengo que, quiero, voy a, puedo)?</p>
<p>❌ <b>Nee</b> → vervoeg zelf, <i>me</i> staat vóór: <i><b>Me levanto</b> a las seis.</i></p>
<p>✅ <b>Ja</b> → infinitief, <i>me</i> plakt erachter: <i>Tengo que <b>levantarme</b> temprano.</i></p>
<p>🧠 <b>Ezelsbruggetje:</b> <b>yo → me</b>, altijd. Het <i>-se</i> uit het woordenboek (levantar<b>se</b>) wordt het woordje van de persoon: levantar<b>me</b>. Mag ook helemaal vooraan (<i>me tengo que levantar</i>), maar nooit ertussen: <s>tengo que me levantar</s>.</p>
<p>⚠️ Uitzondering: <i>despertarse</i> en <i>acostarse</i> veranderen hun klinker alleen in de vervoegde vorm: <i>me desp<b>ie</b>rto, me ac<b>ue</b>sto</i>, maar <i>despertarme, acostarme</i>. Reden: de klinker verandert alleen als de klemtoon op de stam valt; in de infinitief ligt hij achteraan. Zo ook <i>tengo que empezar</i>, nooit <s>empiezar</s>.</p>`,
        table: [['geen werkwoord ervoor', 'tengo que / quiero ervoor'], ['Me levanto a las seis.', 'Tengo que levantarme temprano.'], ['Me acuesto a las diez.', 'Quiero acostarme a las diez.'], ['Me despierto a las siete.', 'Voy a despertarme a las siete.']],
        sum: '¿Hay otro verbo antes? → levantarme. ¿No? → me levanto.' }
    ],
    ex: [
      { t: 'cloze', s: 'El lunes tengo que ___ a las cinco.', a: ['levantarme'], o: ['levantarme', 'me levanto', 'levantar'], nl: 'Maandag moet ik om vijf uur opstaan.', x: 'Tengo que staat al vóór → infinitief + me: levantarme.', fb: INF_FB('levantarme', 'me levanto'), tag: 'reflexive' },
      { t: 'cloze', s: 'Normalmente ___ a las siete.', a: ['me levanto'], o: ['me levanto', 'levantarme', 'me levantar'], nl: 'Normaal sta ik om zeven uur op.', x: 'Geen ander werkwoord ervoor → zelf vervoegen: me levanto.', fb: CONJ_FB('me levanto', 'levantarme'), tag: 'reflexive' },
      { t: 'cloze', s: 'Esta noche quiero ___ temprano.', a: ['acostarme'], o: ['acostarme', 'me acuesto', 'acuestarme'], nl: 'Vanavond wil ik vroeg naar bed.', x: 'Quiero staat al vóór → acostarme (de infinitief verandert niet: geen ue).', fb: INF_FB('acostarme', 'me acuesto'), tag: 'reflexive' },
      { t: 'cloze', s: 'Voy a ___ ahora.', a: ['bañarme'], o: ['bañarme', 'me baño', 'bañarse'], nl: 'Ik ga nu douchen.', x: 'Voy a + infinitief, en yo → me: bañarme. «Bañarse» is de woordenboekvorm, niet voor ik.', fb: INF_FB('bañarme', 'me baño'), tag: 'reflexive' },
      { t: 'cloze', s: 'Mañana tengo que ___ temprano.', h: 'levantarse', a: ['levantarme'], nl: 'Morgen moet ik vroeg opstaan.', x: 'Tengo que + infinitief, me erachter: levantarme.', fb: INF_FB('levantarme', 'me levanto'), tag: 'reflexive' },
      { t: 'cloze', s: 'Todos los días yo ___ a las seis.', h: 'levantarse', a: ['me levanto'], nl: 'Elke dag sta ik om zes uur op.', x: 'Geen ander werkwoord ervoor → me levanto.', fb: CONJ_FB('me levanto', 'levantarme'), tag: 'reflexive' },
      { t: 'cloze', s: 'Quiero ___ a las diez.', h: 'acostarse', a: ['acostarme'], nl: 'Ik wil om tien uur naar bed gaan.', fb: INF_FB('acostarme', 'me acuesto'), tag: 'reflexive' },
      { t: 'cloze', s: 'Me ___ a las siete.', h: 'despertarse', a: ['despierto'], nl: 'Ik word om zeven uur wakker.', uitz: 'Despertarse is een stamwisselaar: me desp<b>ie</b>rto. Reden: de klemtoon valt op de stam (des-PIER-to); in de infinitief (despertarme) niet.', fb: [{ has: ['desperto', 'despierta', 'despertar'], tip: '⚠️ Uitzondering: e → <b>ie</b> als de klemtoon op de stam valt: me <b>despierto</b>. Yo → -o.' }], tag: 'reflexive' },
      { t: 'tr', nl: 'Morgen moet ik vroeg opstaan.', a: ['Mañana tengo que levantarme temprano.', 'Mañana me tengo que levantar temprano.', 'Tengo que levantarme temprano mañana.', 'Mañana tengo que levantarme pronto.'], x: 'Tengo que levantarme (of: me tengo que levantar).', fb: INF_FB('levantarme', 'me levanto'), tag: 'reflexive' },
      { t: 'tr', nl: 'Ik wil om tien uur naar bed gaan.', a: ['Quiero acostarme a las diez.', 'Me quiero acostar a las diez.'], fb: INF_FB('acostarme', 'me acuesto'), tag: 'reflexive' },
      { t: 'order', s: 'Mañana tengo que levantarme temprano.', nl: 'Morgen moet ik vroeg opstaan.', tag: 'reflexive' }
    ],
    say: [['Mañana tengo que levantarme temprano.', 'Morgen moet ik vroeg opstaan.'], ['Todos los días me levanto a las seis.', 'Elke dag sta ik om zes uur op.']]
  });
  X('a2-06', { ex: [
    { t: 'cloze', s: 'Tengo que ___ ahora.', h: 'empezar', a: ['empezar'], nl: 'Ik moet nu beginnen.', x: 'Na tengo que komt de infinitief, onveranderd: empezar.', uitz: 'Empezar is een stamwisselaar (emp<b>ie</b>zo), maar na <i>tengo que</i> blijft de infinitief gewoon <b>empezar</b>. Reden: alleen <i>tengo</i> wordt vervoegd.', fb: [{ has: ['empiezar', 'empiezo', 'empieza'], tip: 'Na <i>tengo que</i> blijft het werkwoord onveranderd: <b>empezar</b>. De ie komt alleen in vervoegde vormen (empiezo).' }], tag: 'obligation' },
    { t: 'cloze', s: 'Mañana tienes que ___ temprano.', h: 'levantarse', a: ['levantarte'], nl: 'Morgen moet je vroeg opstaan.', x: 'Tú → te, achter de infinitief: levantarte.', fb: [{ has: ['levantarse', 'levantarme'], tip: 'Het voornaamwoord past bij wie het doet: tú → <b>te</b>: levantar<b>te</b>.' }, { has: ['te levantas'], tip: 'Na tienes que komt de infinitief: <b>levantarte</b>.' }], tag: 'obligation' },
    { t: 'cloze', s: 'Usted tiene que ___ mucho.', h: 'cuidarse', a: ['cuidarse'], nl: 'U moet goed op uzelf passen.', x: 'Usted → se, achter de infinitief: cuidarse.', tag: 'obligation' },
    { t: 'tr', nl: 'Ik moet nu beginnen.', a: ['Tengo que empezar ahora.', 'Ahora tengo que empezar.'], fb: [{ has: ['empiezar', 'empiezo'], tip: 'Na tengo que blijft het werkwoord onveranderd: <b>empezar</b>.' }], tag: 'obligation' },
    { t: 'tr', nl: 'Ik moet om zes uur opstaan.', a: ['Tengo que levantarme a las seis.', 'Me tengo que levantar a las seis.'], fb: INF_FB('levantarme', 'me levanto'), tag: 'obligation' }
  ] });
  /* ---------- Lupe-rapport 12 dec, elfde ronde: weer een ándere vorm ----------
     gustar → beslisregel in twee vragen bovenaan a1-06 (wie? → me/te/le/nos/les · wat? → gusta/gustan) + kies-en-typ;
     klokkijken → contrastparen y cuarto / y media / menos cuarto voor hetzelfde uur, daarna de hele zin typen;
     al lado del → dictee en vertaling van hele zinnen, met spellingtip (drie losse woorden);
     presente -ar → vaste volgorde «eerst de persoon, dan de uitgang», typoefeningen met viajar, cocinar en llamarse. */
  S.reworked = S.reworked.concat([
    { tag: 'gustar', unit: 'a1-06', v: '1.127.0', date: '2026-12-12T15:30:00Z', what: 'ANDERE AANPAK gustar: beslisregel in twee vragen bovenaan a1-06 (wie vindt het leuk? → me/te/le/nos/les, «a nosotros» → nos · wat is leuk? één ding of infinitief → gusta/encanta, meer dingen → gustan/encantan; na gustar infinitief, nooit -ando), 16 kies-en-typ-oefeningen' },
    { ids: ['x|a1-06|16', 'x|a1-06|12', 'x|a1-06|1', 'x|a1-06|24', 'x|a1-06|8'], v: '1.127.0', date: '2026-12-12T15:30:00Z', what: 'gerichte tip bij les/nosotros na «a nosotros», gusta + meervoud, «la encanta» en -ando na gustar' },
    { tag: 'time', unit: 'a1-05', v: '1.127.0', date: '2026-12-12T15:30:00Z', what: 'ANDERE AANPAK klokkijken: contrastparen (hetzelfde uur met y cuarto / y media / menos cuarto), regel «menos cuarto noemt het volgende uur» (8:45 = las nueve menos cuarto), daarna de hele zin typen; a la una / a las siete' },
    { ids: ['x|a1-05|7', 'x|a1-05|17'], v: '1.127.0', date: '2026-12-12T15:30:00Z', what: 'gerichte tip bij «las ocho menos cuarto» voor 8:45 en bij «y cuarto» voor :30' },
    { tag: 'contractions', unit: 'a1-04', v: '1.127.0', date: '2026-12-12T15:30:00Z', what: 'ANDERE AANPAK al lado del: dictee en vertaling van hele zinnen met het blok al lado del / de la, spellingtip «drie losse woorden: al · lado · del»' },
    { ids: ['x|a1-04|14', 'x|a1-04|5', 'x|a1-04|184'], v: '1.127.0', date: '2026-12-12T15:30:00Z', what: 'gerichte tip bij «delado», «allado» en «del lado»' },
    { ids: ['c|viajar|pres', 'c|cocinar|pres', 'c|llamarse|pres'], v: '1.127.0', date: '2026-12-12T15:30:00Z', what: 'ANDERE AANPAK vervoegen: vaste volgorde (eerst de persoon, dan de uitgang -o/-as/-a/-amos/-an), tip «-e hoort niet bij het presente van -ar», llamarse altijd met me/te/se; gerichte tip bij elke vervoegvraag; 4 typoefeningen per werkwoord' }
  ]);

  /* ✅ «elke dag» = todos los días of cada día: staat in content/synoniemen.js */

  /* ❤️ gustar: wie? en wat? */
  const GUS_FB = [
    { has: ['a nosotros les', 'a nosotros me', 'a nosotros nosotros', 'a nosotros le'], tip: 'Vraag 1: wie vindt het leuk? <b>A nosotros</b> = wij → <b>nos</b>. <i>A nosotros nos encanta bailar.</i>' },
    { has: ['nosotros'], not: ['a nosotros nos'], tip: 'Vraag 1: wie vindt het leuk? Wij → <b>nos</b>. <i>Nosotros</i> zelf komt nooit direct vóór gusta: <i>(A nosotros) <b>nos</b> gusta…</i>' },
    { has: ['la encanta', 'la gusta', 'lo encanta', 'lo gusta', 'la gustan', 'lo gustan'], tip: 'Bij gustar en encantar is het altijd <b>le</b> voor hij én zij: <i>(A ella) <b>le</b> encanta cocinar.</i> La/lo horen hier niet.' },
    { has: ['cocinando', 'bailando', 'cantando', 'viajando', 'leyendo', 'nadando', 'comiendo', 'escribiendo', 'jugando'], tip: 'Na gustar / encantar komt altijd de <b>infinitief</b> (-ar, -er, -ir), nooit -ando/-iendo: <i>Le encanta <b>cocinar</b>.</i>' },
    { has: ['gusta los', 'gusta las', 'encanta los', 'encanta las', 'interesa los', 'interesa las'], tip: 'Vraag 2: wat is leuk? <i>Los tacos</i> zijn méér dingen → <b>gustan / encantan</b>: <i>Me gustan los tacos.</i>' },
    { has: ['gustan el', 'gustan la', 'encantan el', 'encantan la', 'gustan bailar', 'gustan cocinar', 'encantan cocinar', 'encantan bailar'], tip: 'Vraag 2: wat is leuk? Eén ding of een infinitief → <b>gusta / encanta</b>: <i>Me gusta el café. Nos encanta bailar.</i>' }
  ];
  // bij een invulzin is je antwoord alleen het woordje in het gat: daarom per zin een eigen tip
  const WIE = (ok, wie) => [{ has: ['me', 'te', 'le', 'nos', 'les', 'la', 'lo', 'se', 'nosotros'].filter(x => x !== ok), tip: 'Vraag 1: wie vindt het leuk? ' + wie + ' → <b>' + ok + '</b>. (me ik · te jij · le hij/zij/u · nos wij · les zij/jullie)' }];
  const WAT = (ok, wat) => [{ has: ok.endsWith('n') ? ok.slice(0, -1) : ok + 'n', tip: 'Vraag 2: wat is leuk? ' + wat + ' → <b>' + ok + '</b>.' }];
  find('a1-06', 'A nosotros ___ encanta bailar.', 'cloze').fb = WIE('nos', '<i>A nosotros</i> = wij');
  find('a1-06', 'A nosotros ___ encanta viajar.', 'cloze').fb = WIE('nos', '<i>A nosotros</i> = wij');
  find('a1-06', 'A mis padres ___ gustan los perros.', 'cloze').fb = WIE('les', '<i>A mis padres</i> = zij (meer)');
  find('a1-06', 'Me ___ las películas de terror.', 'cloze').fb = WAT('gustan', '<i>Las películas</i> = meer dingen');
  [['Zij is dol op koken.', 'tr'], ['«Ik vind tacos lekker.»', 'mc']].forEach(([k, t]) => { const e = find('a1-06', k, t); e.fb = GUS_FB.concat(e.fb || []); });
  Object.assign(find('a1-06', '— No me gusta el reguetón. — Ik wel!', 'mc'), { x: 'Reageren op «no me gusta»: ik wel = <b>a mí sí</b>. Ik ook = a mí también (na een positieve zin), ik ook niet = a mí tampoco (na een negatieve zin).' });
  S.C.get('a1-06').grammar.unshift(
    { t: 'Beslisregel: gustar in twee vragen', es: '¿A quién le gusta? ¿Qué le gusta?',
      html: `<p>Stel jezelf twee vragen, altijd in deze volgorde:</p>
<p><b>1. Wie vindt het leuk?</b> Dat geeft het woordje vooraan: <b>me</b> (ik) · <b>te</b> (jij) · <b>le</b> (hij, zij, u) · <b>nos</b> (wij) · <b>les</b> (zij, jullie, ustedes). Staat er <i>a nosotros</i>, dan is het <b>nos</b>; <i>a ella</i> → <b>le</b>; <i>a mis padres</i> → <b>les</b>.</p>
<p><b>2. Wat is leuk?</b> Eén ding of een infinitief → <b>gusta / encanta</b>. Meer dingen → <b>gustan / encantan</b>.</p>
<p>🧠 <b>Ezelsbruggetje:</b> wie → het woordje vooraan, wat → het einde van gusta. Na gustar komt altijd de <b>infinitief</b> (cocinar, bailar), nooit <s>cocinando</s>.</p>
<p>⚠️ Uitzondering: twee of meer infinitieven blijven <b>gusta</b>: <i>Me gusta bailar y cantar.</i> Reden: activiteiten tellen samen als één ding (het dansen en zingen), niet als meervoud.</p>`,
      table: [['wie?', 'wat?', 'zin', 'Nederlands'], ['wij → nos', 'cocinar (infinitief)', 'A nosotros nos gusta cocinar.', 'Wij koken graag.'], ['ik → me', 'los tacos (meer)', 'Me gustan los tacos.', 'Ik vind tacos lekker.'], ['zij (meer) → les', 'la música (één)', 'A ellos les encanta la música.', 'Zij zijn dol op muziek.'], ['zij → le', 'cocinar (infinitief)', 'Le encanta cocinar.', 'Zij is dol op koken.'], ['wij → nos', 'el fútbol (één)', 'Nos gusta el fútbol.', 'Wij houden van voetbal.']],
      sum: '¿Quién? → me/te/le/nos/les. ¿Qué? → gusta o gustan.' }
  );
  X('a1-06', {
    ex: [
      // stap 1: kies het woordje (wie?)
      { t: 'cloze', s: 'A nosotros ___ gusta cocinar.', a: ['nos'], o: ['nos', 'les', 'nosotros'], nl: 'Wij koken graag.', x: 'Wie? A nosotros = wij → nos.', fb: WIE('nos', '<i>A nosotros</i> = wij'), tag: 'gustar' },
      { t: 'cloze', s: 'A ellos ___ encanta la música.', a: ['les'], o: ['les', 'le', 'nos'], nl: 'Zij zijn dol op muziek.', x: 'Wie? A ellos = zij (meer) → les.', fb: WIE('les', '<i>A ellos</i> = zij (meer)'), tag: 'gustar' },
      { t: 'cloze', s: 'A ella ___ encanta cocinar.', a: ['le'], o: ['le', 'la', 'les'], nl: 'Zij is dol op koken.', x: 'Wie? A ella = zij (één) → le. Nooit la.', fb: WIE('le', '<i>A ella</i> = zij (één); ook bij een vrouw nooit la'), tag: 'gustar' },
      { t: 'cloze', s: 'A ustedes ___ gusta viajar, ¿verdad?', a: ['les'], o: ['les', 'nos', 'le'], nl: 'Jullie reizen graag, toch?', x: 'Wie? A ustedes = jullie → les.', fb: WIE('les', '<i>A ustedes</i> = jullie'), tag: 'gustar' },
      // stap 2: kies de vorm (wat?)
      { t: 'cloze', s: 'Me ___ los tacos.', a: ['gustan'], o: ['gustan', 'gusta'], nl: 'Ik vind tacos lekker.', x: 'Wat? Los tacos = meer dingen → gustan.', fb: WAT('gustan', '<i>Los tacos</i> = meer dingen'), tag: 'gustar' },
      { t: 'cloze', s: 'Nos ___ el fútbol.', a: ['gusta'], o: ['gusta', 'gustan'], nl: 'Wij houden van voetbal.', x: 'Wat? El fútbol = één ding → gusta.', fb: WAT('gusta', '<i>El fútbol</i> = één ding'), tag: 'gustar' },
      { t: 'cloze', s: 'A mi mamá le ___ las flores.', a: ['encantan'], o: ['encantan', 'encanta'], nl: 'Mijn moeder is dol op bloemen.', x: 'Wat? Las flores = meer → encantan.', fb: WAT('encantan', '<i>Las flores</i> = meer dingen'), tag: 'gustar' },
      { t: 'cloze', s: 'Le encanta ___.', h: 'koken', a: ['cocinar'], o: ['cocinar', 'cocinando', 'cocina'], nl: 'Zij is dol op koken.', x: 'Na encantar de infinitief: cocinar.', fb: GUS_FB, tag: 'gustar' },
      // daarna zelf typen
      { t: 'cloze', s: 'A nosotros ___ encanta la comida mexicana.', h: 'wij', a: ['nos'], nl: 'Wij zijn dol op Mexicaans eten.', fb: WIE('nos', '<i>A nosotros</i> = wij'), tag: 'gustar' },
      { t: 'cloze', s: 'A mis amigos ___ gusta el béisbol.', h: 'zij', a: ['les'], nl: 'Mijn vrienden houden van honkbal.', fb: WIE('les', '<i>A mis amigos</i> = zij (meer)'), tag: 'gustar' },
      { t: 'cloze', s: 'Me ___ las frutas tropicales.', h: 'gustar', a: ['gustan'], nl: 'Ik hou van tropisch fruit.', fb: WAT('gustan', '<i>Las frutas</i> = meer dingen'), tag: 'gustar' },
      { t: 'cloze', s: 'A mi papá le ___ bailar salsa.', h: 'encantar', a: ['encanta'], nl: 'Mijn vader is dol op salsa dansen.', fb: WAT('encanta', '<i>Bailar</i> = een infinitief, telt als één ding').concat(GUS_FB), tag: 'gustar' },
      { t: 'tr', nl: 'Wij koken graag.', a: ['Nos gusta cocinar.', 'A nosotros nos gusta cocinar.', 'Nos encanta cocinar.', 'A nosotros nos encanta cocinar.'], fb: GUS_FB, tag: 'gustar' },
      { t: 'tr', nl: 'Ik vind tacos lekker.', a: ['Me gustan los tacos.', 'A mí me gustan los tacos.', 'Me encantan los tacos.'], fb: GUS_FB, tag: 'gustar' },
      { t: 'tr', nl: 'Zij zijn dol op muziek.', a: ['Les encanta la música.', 'A ellos les encanta la música.', 'A ellas les encanta la música.'], fb: GUS_FB, tag: 'gustar' },
      { t: 'tr', nl: 'Wij houden van voetbal.', a: ['Nos gusta el fútbol.', 'A nosotros nos gusta el fútbol.', 'Nos encanta el fútbol.'], fb: GUS_FB, tag: 'gustar' }
    ],
    say: [['A nosotros nos gusta cocinar.', 'Wij koken graag.'], ['Me gustan los tacos.', 'Ik vind tacos lekker.'], ['A ellos les encanta la música.', 'Zij zijn dol op muziek.'], ['Le encanta cocinar.', 'Zij is dol op koken.']]
  });

  /* 🕒 klokkijken: contrastparen voor hetzelfde uur */
  const KLOK_FB = [
    { has: ['las ocho menos cuarto'], tip: '<b>Menos cuarto</b> noemt het <b>volgende</b> uur: 8:45 is kwart vóór negen → <b>las nueve menos cuarto</b>. Las ocho menos cuarto is 7:45.' },
    { has: ['las tres menos cuarto'], tip: '<b>Menos cuarto</b> noemt het <b>volgende</b> uur: 3:45 → <b>las cuatro menos cuarto</b>. Las tres menos cuarto is 2:45.' },
    { has: ['a la uno', 'es la uno', 'la uno'], tip: 'Het is <b>la una</b> (vrouwelijk, want <i>la hora</i>): es la una, a la una. Nooit <s>la uno</s>.' }
  ].concat(TIME_FB);
  Object.assign(find('a1-05', 'Hoe zeg je «Het is kwart voor negen»?', 'mc'), { fb: KLOK_FB, x: 'Menos cuarto noemt het volgende uur: 8:45 = kwart vóór negen = las nueve menos cuarto.' });
  find('a1-05', 'Hoe laat is het? 15:30', 'mc').fb = KLOK_FB;
  const KLOK3 = (h, nxt) => [`Son las ${h} y cuarto.`, `Son las ${h} y media.`, `Son las ${nxt} menos cuarto.`];
  const kies = (t, i, h, nxt, x) => { const o = KLOK3(h, nxt); return { t: 'mc', q: 'Hoe laat is het? ' + t, o: [o[i]].concat(o.filter((_, j) => j !== i)), x, fb: KLOK_FB, tag: 'time' }; };
  X('a1-05', {
    grammar: [
      { t: 'Contrastparen: y cuarto, y media of menos cuarto?', es: 'El mismo reloj, tres horas distintas',
        html: `<p>Kijk naar <b>dezelfde klok</b> met drie standen van de grote wijzer:</p>
<p><b>:15 → y cuarto</b> (kwart óver het uur dat geweest is) · <b>:30 → y media</b> (half, ook vanaf het uur dat geweest is) · <b>:45 → menos cuarto</b> (kwart vóór het <b>volgende</b> uur).</p>
<p>🧠 <b>Regel bij menos cuarto:</b> tel er eerst één uur bij op. 8:45 → 9 → <b>las nueve menos cuarto</b>. 12:45 → 1 → <b>la una menos cuarto</b>.</p>
<p>⚠️ Let op bij <b>y media</b>: <i>las tres y media</i> = 15:30 = half <b>vier</b> in het Nederlands. Het Spaans noemt het uur dat geweest is, het Nederlands het uur dat komt.</p>
<p>⚠️ Uitzondering: <i>Es la una menos cuarto</i> (12:45) staat in het enkelvoud, ook al is het nog geen één uur. Reden: het uur dat je noemt is <i>la una</i>, en es/la passen zich aan dat genoemde uur aan.</p>`,
        table: [['klok', 'Spaans', 'Nederlands'], ['3:15', 'Son las tres y cuarto.', 'kwart over drie'], ['3:30', 'Son las tres y media.', 'half vier'], ['3:45', 'Son las cuatro menos cuarto.', 'kwart voor vier'], ['8:45', 'Son las nueve menos cuarto.', 'kwart voor negen'], ['1:15', 'Es la una y cuarto.', 'kwart over één']],
        sum: ':15 y cuarto · :30 y media · :45 menos cuarto (+1 hora)' }
    ],
    ex: [
      // kiezen: telkens hetzelfde uur, drie standen
      kies('3:15', 0, 'tres', 'cuatro', ':15 = y cuarto (kwart over drie).'),
      kies('3:30', 1, 'tres', 'cuatro', ':30 = y media. Son las tres y media = half vier.'),
      kies('3:45', 2, 'tres', 'cuatro', ':45 = menos cuarto van het volgende uur: las cuatro menos cuarto.'),
      kies('8:15', 0, 'ocho', 'nueve', ':15 = y cuarto.'),
      kies('8:30', 1, 'ocho', 'nueve', ':30 = y media (half negen).'),
      kies('8:45', 2, 'ocho', 'nueve', ':45 → tel één uur op: 9 → las nueve menos cuarto.'),
      { t: 'mc', q: 'Hoe laat is het? 8:45', o: ['Son las nueve menos cuarto.', 'Son las ocho menos cuarto.'], x: 'Menos cuarto noemt het volgende uur. Las ocho menos cuarto = 7:45.', fb: KLOK_FB, tag: 'time' },
      { t: 'mc', q: 'Hoe laat is het? 1:15', o: ['Es la una y cuarto.', 'Son las una y cuarto.', 'Es la uno y cuarto.'], x: 'Het uur is 1 → es la una (enkelvoud, vrouwelijk).', fb: KLOK_FB, tag: 'time' },
      { t: 'cloze', s: 'Almuerzo ___ una.', a: ['a la'], o: ['a la', 'a las', 'a la uno'], nl: 'Ik lunch om één uur.', x: 'Om één uur = a la una.', fb: KLOK_FB, tag: 'time' },
      { t: 'cloze', s: 'Mi clase es ___ siete.', a: ['a las'], o: ['a las', 'a la', 'las'], nl: 'Mijn les is om zeven uur.', x: 'Om + meer dan één uur → a las.', fb: KLOK_FB, tag: 'time' },
      // daarna de hele zin typen
      { t: 'tr', nl: 'Hoe laat is het? 8:45 (kwart voor negen)', a: ['Son las nueve menos cuarto.', 'Son las ocho y cuarenta y cinco.', 'Es cuarto para las nueve.', 'Son cuarto para las nueve.'], x: 'Menos cuarto: tel eerst één uur op (8 → 9).', fb: KLOK_FB, tag: 'time' },
      { t: 'tr', nl: 'Hoe laat is het? 15:30 (half vier)', a: ['Son las tres y media.', 'Son las tres y treinta.'], x: 'Het Spaans noemt het uur dat geweest is: las tres y media.', fb: KLOK_FB, tag: 'time' },
      { t: 'tr', nl: 'Hoe laat is het? 3:15 (kwart over drie)', a: ['Son las tres y cuarto.', 'Son las tres y quince.'], fb: KLOK_FB, tag: 'time' },
      { t: 'tr', nl: 'Hoe laat is het? 1:15 (kwart over één)', a: ['Es la una y cuarto.', 'Es la una y quince.'], fb: KLOK_FB, tag: 'time' },
      { t: 'tr', nl: 'Mijn les is om zeven uur.', a: ['Mi clase es a las siete.', 'Mi clase empieza a las siete.', 'Tengo clase a las siete.'], fb: KLOK_FB, tag: 'time' },
      { t: 'tr', nl: 'Ik lunch om één uur.', a: ['Almuerzo a la una.', 'Yo almuerzo a la una.', 'A la una almuerzo.', 'Como a la una.', 'Yo como a la una.'], x: 'Om één uur = a la una (enkelvoud).', fb: KLOK_FB, tag: 'time' },
      // presente: ustedes -an
      { t: 'cloze', s: 'Ustedes ___ muy bien español.', h: 'hablar', a: ['hablan'], nl: 'Jullie spreken heel goed Spaans.', x: 'Ustedes → -an: hablan.', fb: [{ has: ['habla', 'hablas', 'hablamos', 'hablo'], tip: 'Eerst de persoon: <b>ustedes</b> → uitgang <b>-an</b>: habl<b>an</b>. Habla is alleen voor usted/hij/zij (één persoon).' }], tag: 'pres-regular' }
    ],
    say: [['Son las nueve menos cuarto.', 'Het is kwart voor negen.'], ['Son las tres y media.', 'Het is half vier.'], ['Es la una y cuarto.', 'Het is kwart over één.'], ['Mi clase es a las siete.', 'Mijn les is om zeven uur.'], ['Almuerzo a la una.', 'Ik lunch om één uur.']]
  });

  /* 🧱 al lado del: hele zinnen als dictee en vertaling + spelling */
  const SPEL_FB = [{ has: ['delado', 'allado', 'alado', 'aldo'], tip: '✍️ <b>Al lado del</b> schrijf je als <b>drie losse woorden</b>: <b>al · lado · del</b>. Nooit aan elkaar (<s>delado</s>, <s>allado</s>).' }];
  [['La panadería está ___ lado del banco.', 'cloze'], ['La farmacia está al lado ___ banco.', 'cloze'], ['El café está ___ hospital.', 'cloze']].forEach(([k, t]) => { const e = find('a1-04', k, t); e.fb = SPEL_FB.concat(e.fb || []); });
  const BLOK_FB = SPEL_FB.concat(LADO_FB);
  X('a1-04', {
    grammar: [
      { t: 'Al lado del: luisteren en schrijven', es: 'Al · lado · del',
        html: `<p>Oefen <b>al lado del</b> nu als <b>hele zin</b>: luister, schrijf hem helemaal op en vertaal. Zo wordt het blok automatisch.</p>
<p>✍️ <b>Spelling:</b> het blok bestaat uit <b>drie losse woorden</b>: <b>al · lado · del</b>. Je hoort het als één woord («alladodel»), maar je schrijft het nooit aan elkaar.</p>
<p>Vrouwelijk woord erachter? Dan vier woorden: <b>al · lado · de · la</b> iglesia.</p>`,
        table: [['Spaans', 'Nederlands'], ['El banco está al lado del hotel.', 'De bank ligt naast het hotel.'], ['La panadería está al lado del banco.', 'De bakkerij ligt naast de bank.'], ['El café está al lado del hospital.', 'Het café ligt naast het ziekenhuis.'], ['La farmacia está al lado de la iglesia.', 'De apotheek ligt naast de kerk.']],
        sum: 'al · lado · del — tres palabras' }
    ],
    ex: [
      { t: 'tr', nl: 'De bank ligt naast het hotel.', a: ['El banco está al lado del hotel.', 'El banco queda al lado del hotel.'], x: 'Drie losse woorden: al lado del hotel.', fb: BLOK_FB, tag: 'contractions' },
      { t: 'tr', nl: 'De bakkerij ligt naast de bank.', a: ['La panadería está al lado del banco.', 'La panadería queda al lado del banco.'], fb: BLOK_FB, tag: 'contractions' },
      { t: 'tr', nl: 'Het café ligt naast het ziekenhuis.', a: ['El café está al lado del hospital.', 'El café queda al lado del hospital.'], fb: BLOK_FB, tag: 'contractions' },
      { t: 'tr', nl: 'De apotheek ligt naast de kerk.', a: ['La farmacia está al lado de la iglesia.', 'La farmacia queda al lado de la iglesia.'], x: 'La iglesia is vrouwelijk: al lado de la iglesia.', fb: BLOK_FB, tag: 'contractions' },
      { t: 'cloze', s: 'El banco está ___ hotel.', h: 'naast (3 woorden)', a: ['al lado del'], nl: 'De bank ligt naast het hotel.', x: 'Al · lado · del: drie losse woorden.', fb: BLOK_FB, tag: 'contractions' },
      { t: 'cloze', s: 'La farmacia está ___ iglesia.', h: 'naast (4 woorden)', a: ['al lado de la'], nl: 'De apotheek ligt naast de kerk.', fb: BLOK_FB, tag: 'contractions' },
      { t: 'mc', q: 'Hoe schrijf je «naast de bank»?', o: ['al lado del banco', 'alado del banco', 'al lado delbanco', 'del lado al banco'], x: 'Drie losse woorden + het ding: al · lado · del banco.', tag: 'contractions' }
    ],
    say: [['El banco está al lado del hotel.', 'De bank ligt naast het hotel.'], ['La panadería está al lado del banco.', 'De bakkerij ligt naast de bank.'], ['El café está al lado del hospital.', 'Het café ligt naast het ziekenhuis.'], ['La farmacia está al lado de la iglesia.', 'De apotheek ligt naast de kerk.']]
  });

  /* 👤 vervoegen -ar: eerst de persoon, dan de uitgang */
  const VERV_FB = (ok, wie, uit) => [{ has: ['viaje', 'viajes', 'viajemos', 'viajen', 'cocine', 'cocines', 'cocinemos', 'cocinen', 'llame', 'llames', 'llamemos', 'llamen'], tip: 'Een <b>-e</b> hoort niet bij het presente van een <b>-ar</b>-werkwoord. Eerst de persoon (<b>' + wie + '</b>), dan de uitgang <b>' + uit + '</b>: ' + ok + '.' }];
  const LLAM_FB = (ok, pron) => [{ has: ok.replace(/^\w+ /, ''), not: ok, tip: 'Bij <b>llamarse</b> hoort het voornaamwoord er altijd bij: <b>' + pron + '</b> → ' + ok + '.' }];
  S.C.get('a1-04').grammar.unshift(
    { t: 'Beslisregel: vervoegen in vaste volgorde', es: 'Primero la persona, luego la terminación',
      html: `<p>Bij een regelmatig <b>-ar</b>-werkwoord (viajar, cocinar, hablar) doe je altijd twee stappen:</p>
<p><b>1. Wie doet het?</b> Zoek het onderwerp: yo, tú, usted/él/ella, nosotros of ustedes/ellos. <i>Mis padres</i> = ellos, <i>mi hermana</i> = ella.</p>
<p><b>2. Kies de uitgang:</b> yo <b>-o</b> · tú <b>-as</b> · usted/hij/zij <b>-a</b> · nosotros <b>-amos</b> · ustedes/zij <b>-an</b>.</p>
<p>🧠 <b>Ezelsbruggetje:</b> bij een -ar-werkwoord blijft de <b>a</b> staan (behalve bij yo). Een <b>-e</b> (<s>cocine</s>, <s>viajen</s>) hoort niet bij het presente van -ar.</p>
<p>Bij <b>llamarse</b> hoort het voornaamwoord er altijd bij: <b>me</b> llamo, <b>te</b> llamas, <b>se</b> llama, <b>nos</b> llamamos, <b>se</b> llaman.</p>
<p>⚠️ Uitzondering: <i>ustedes</i> betekent «jullie» of «u (meervoud)» maar krijgt de uitgang van ellos: <b>-an</b>, en <i>usted</i> de uitgang van hij/zij: <b>-a</b>. Reden: usted(es) komt van <i>vuestra(s) merced(es)</i>, waarover je in de derde persoon sprak.</p>`,
      table: [['wie', 'viajar', 'cocinar', 'llamarse'], ['yo', 'viajo', 'cocino', 'me llamo'], ['tú', 'viajas', 'cocinas', 'te llamas'], ['usted / él / ella', 'viaja', 'cocina', 'se llama'], ['nosotros', 'viajamos', 'cocinamos', 'nos llamamos'], ['ustedes / ellos', 'viajan', 'cocinan', 'se llaman']],
      sum: '¿Quién? → -o, -as, -a, -amos, -an.' }
  );
  X('a1-04', {
    ex: [
      { t: 'cloze', s: 'Ustedes ___ mucho.', h: 'viajar', a: ['viajan'], nl: 'Jullie reizen veel.', x: 'Ustedes → -an: viajan.', fb: [{ has: ['viaja', 'viajas', 'viajamos'], tip: 'Eerst de persoon: <b>ustedes</b> → <b>-an</b>: viaj<b>an</b>. Viaja is voor usted (één persoon).' }].concat(VERV_FB('viajan', 'ustedes', '-an')), tag: 'conj' },
      { t: 'cloze', s: 'Mi hermana ___ a Perú en julio.', h: 'viajar', a: ['viaja'], nl: 'Mijn zus reist in juli naar Peru.', x: 'Mi hermana = ella → -a: viaja.', fb: VERV_FB('viaja', 'ella', '-a'), tag: 'conj' },
      { t: 'cloze', s: 'Yo ___ en bus.', h: 'viajar', a: ['viajo'], nl: 'Ik reis met de bus.', fb: VERV_FB('viajo', 'yo', '-o'), tag: 'conj' },
      { t: 'cloze', s: 'Nosotros ___ a México en diciembre.', h: 'viajar', a: ['viajamos'], nl: 'Wij reizen in december naar Mexico.', fb: VERV_FB('viajamos', 'nosotros', '-amos'), tag: 'conj' },
      { t: 'cloze', s: 'Ella ___ bien.', h: 'cocinar', a: ['cocina'], nl: 'Zij kookt goed.', x: 'Ella → -a: cocina.', fb: VERV_FB('cocina', 'ella', '-a'), tag: 'conj' },
      { t: 'cloze', s: 'Nosotros ___ en casa.', h: 'cocinar', a: ['cocinamos'], nl: 'Wij koken thuis.', fb: VERV_FB('cocinamos', 'nosotros', '-amos'), tag: 'conj' },
      { t: 'cloze', s: '¿Tú ___ todos los días?', h: 'cocinar', a: ['cocinas'], nl: 'Kook jij elke dag?', fb: VERV_FB('cocinas', 'tú', '-as'), tag: 'conj' },
      { t: 'cloze', s: 'Mis padres ___ los domingos.', h: 'cocinar', a: ['cocinan'], nl: 'Mijn ouders koken op zondag.', x: 'Mis padres = ellos → -an.', fb: VERV_FB('cocinan', 'ellos', '-an'), tag: 'conj' },
      { t: 'cloze', s: 'Tú ___ llamas Ana.', a: ['te'], nl: 'Jij heet Ana.', x: 'Tú → te llamas.', fb: [{ has: ['se', 'me'], tip: 'Het voornaamwoord past bij de persoon: tú → <b>te</b>.' }], tag: 'conj' },
      { t: 'cloze', s: '¿Cómo ___ tú?', h: 'llamarse', a: ['te llamas'], nl: 'Hoe heet jij?', fb: LLAM_FB('te llamas', 'te'), tag: 'conj' },
      { t: 'cloze', s: 'Ella ___ Lucía.', h: 'llamarse', a: ['se llama'], nl: 'Zij heet Lucía.', fb: LLAM_FB('se llama', 'se'), tag: 'conj' },
      { t: 'cloze', s: 'Ustedes ___ Pedro y Ana, ¿verdad?', h: 'llamarse', a: ['se llaman'], nl: 'Jullie heten Pedro en Ana, toch?', fb: LLAM_FB('se llaman', 'se').concat([{ has: ['se llama'], not: ['se llaman'], tip: 'Ustedes → <b>-an</b>: se llam<b>an</b>.' }]), tag: 'conj' }
    ],
    say: [['Ustedes viajan mucho.', 'Jullie reizen veel.'], ['Ella cocina bien.', 'Zij kookt goed.'], ['Nosotros cocinamos en casa.', 'Wij koken thuis.'], ['¿Cómo te llamas?', 'Hoe heet jij?']]
  });

  /* ---------- Lupe-rapport 14 dec, twaalfde ronde: weer een ándere vorm ----------
     lidwoord na gustar → derde vraag in de gustar-beslisregel (algemeen ding → el/la/los/las; dans/taal na bailar/hablar → geen) + minimale paren;
     ser/estar → beslisregel in twee vragen bovenaan a1-04 (waar/hoe nu → estar · wat/wie, wanneer een gebeurtenis → ser) + kies-en-typ;
     getallen → spellinghulp (diez met z, veinti- met ei, y vanaf 31) + echt dictee (🎧, nieuw oefentype 'dict') met gerichte tip;
     wederkerend → dictee van hele zinnen met yo = me … -o;
     accenten → sí/si, más/mas, reguetón als woorden met voorbeeldzin, uitleg waarom één lettergreep hier tóch een accent krijgt. */
  const i5 = S.C.get('a1-05').vocab.length, i6 = S.C.get('a1-06').vocab.length, i3 = S.C.get('a1-03').vocab.length;
  const RW14 = { v: '1.128.0', date: '2026-12-14T01:00:00Z' };
  S.reworked = S.reworked.concat([
    Object.assign({ tag: 'articles', unit: 'a1-06', what: 'ANDERE AANPAK lidwoord na gustar: derde vraag in de gustar-beslisregel («is het een soort/algemeen ding? → el/la/los/las; na bailar/hablar + dans/taal geen lidwoord»), 6 minimale paren met/zonder lidwoord, invullen en vertalen, tip bij «comido»' }, RW14),
    Object.assign({ ids: ['x|a1-06|26', 'x|a1-06|27'], what: 'gerichte tip bij een ontbrekend lidwoord na gustar/encantar en bij «comido» (= gegeten) in plaats van «comida»' }, RW14),
    Object.assign({ tag: 'ser-estar', unit: 'a1-04', what: 'ANDERE AANPAK ser/estar: beslisregel in twee vragen bovenaan a1-04 (waar iets staat of hoe het nu gaat → estar · wat/wie iets is of wanneer een gebeurtenis plaatsvindt → ser), uitzondering ¿Dónde es la fiesta? met reden, 10 kies-en-typ-oefeningen + 3 vertalingen' }, RW14),
    Object.assign({ tag: 'numbers', unit: 'a1-03', what: 'ANDERE AANPAK getallen: spellinghulp (diez met z, veinti- = «vein» zoals veinte, nooit «venti»; tiental + y + eenheid vanaf 31) en 7 dicteegetallen (luisteren en in letters schrijven) met gerichte tip bij «dies» en «venticinco»' }, RW14),
    Object.assign({ ids: ['x|a1-03|18', 'x|a1-03|8'], what: 'gerichte tip bij setentaiséis/sesenta en cuatro y siete/cuarentisiete: tiental + y + eenheid' }, RW14),
    Object.assign({ tag: 'reflexive', unit: 'a1-08', what: 'ANDERE AANPAK me levanto: 6 dicteezinnen (yo steeds met me), tip «yo = me … -o», gerichte tip bij «me levanta» en «levanto» zonder me' }, RW14),
    Object.assign({ ids: ['w|a1-06|' + i6, 'w|a1-06|' + (i6 + 1), 'w|a1-05|' + i5], what: 'accenten die de betekenis veranderen: sí/si, más/mas en reguetón als woorden met voorbeeldzin en tip, kiesoefeningen' }, RW14)
  ]);

  /* ❤️ lidwoord na gustar: vraag 3 */
  const ART_FB = [
    { has: 'comido', tip: '<b>Comido</b> betekent «gegeten». Het eten (het ding) is <b>la comida</b>: <i>Me gusta <b>la comida</b> picante.</i>' },
    { has: ['bailo la', 'bailar la', 'bailamos la', 'baila la', 'hablo el', 'hablar el', 'hablamos el', 'habla el'], tip: 'Vraag 3: na <b>bailar</b> (een dans) en <b>hablar</b> (een taal) komt <b>géén</b> lidwoord: <i>Bailo salsa. Hablo español.</i>' },
    { has: ['gusta comida', 'encanta comida', 'gusta futbol', 'encanta futbol', 'gusta salsa', 'encanta salsa', 'gusta musica', 'encanta musica', 'gusta cafe', 'gusta regueton', 'encanta regueton', 'gusta reggaeton', 'gusta picante', 'mas regueton', 'gustan tacos', 'encantan tacos', 'gusta chocolate', 'gusta cumbia'],
      tip: 'Vraag 3: is het een soort of algemeen ding? Dan na gustar / encantar <b>altijd</b> el / la / los / las: <i>Me gusta <b>la</b> comida picante. Nos gusta <b>el</b> fútbol. No me gusta <b>la</b> salsa.</i>' }
  ];
  [['Ik hou van pittig eten.', 'tr'], ['Wij houden van voetbal.', 'tr']].forEach(([k, t]) => { const e = find('a1-06', k, t); e.fb = ART_FB.concat(e.fb || []); });
  {
    const g = S.C.get('a1-06').grammar[0]; // de gustar-beslisregel van 12 dec: nu met een derde vraag
    g.t = 'Beslisregel: gustar in drie vragen';
    g.html += `
<p><b>3. Is het een soort of algemeen ding?</b> (eten, muziek, een sport, een dans in het algemeen) → na gustar / encantar <b>altijd el / la / los / las</b>: <i>Me gusta <b>la</b> comida picante. Nos gusta <b>el</b> fútbol. No me gusta <b>la</b> salsa. Me gusta <b>el</b> reguetón.</i></p>
<p>Na <b>bailar</b> (een dans) en <b>hablar</b> (een taal) zeg je juist <b>géén</b> lidwoord: <i>Bailo salsa. Hablo español.</i> Net als in het Nederlands: «ik dans salsa», «ik spreek Spaans».</p>
<p>🧠 <b>Ezelsbruggetje:</b> vindt iemand iets leuk (gustar, encantar, odiar)? Dan staat het ding er mét lidwoord. Dóe je het (bailar, hablar)? Dan zonder.</p>
<p>⚠️ Uitzondering: bij <b>tocar</b> + instrument zeg je meestal wél het lidwoord: <i>Toco <b>la</b> guitarra.</i> Reden: het instrument is een bepaald ding dat je bespeelt (zoals «de gitaar pakken»), geen naam van een activiteit zoals een dans of een taal.</p>`;
    g.table = g.table.concat([['ik → me', 'la comida (algemeen → la)', 'Me gusta la comida picante.', 'Ik hou van pittig eten.'], ['— (bailar)', 'salsa (dans → geen lidwoord)', 'Bailo salsa.', 'Ik dans salsa.']]);
    g.sum = '¿Quién? → me/te/le/nos/les. ¿Qué? → gusta o gustan. ¿Algo en general? → el/la/los/las.';
  }

  /* ✍️ accenten die de betekenis veranderen */
  const SI_FB = [{ has: 'si', tip: '<b>Sí</b> met accent = «ja». <b>Si</b> zonder accent = «als». Je hoort geen verschil, het accent laat zien welk woord het is.' }];
  const MAS_FB = [{ has: 'mas', tip: '<b>Más</b> met accent = «meer». Zonder accent (<i>mas</i>) is een ouderwets woord voor «maar»; daarvoor zeg je nu <i>pero</i>.' }];
  X('a1-05', {
    vocab: [
      ['si', 'als (voorwaarde)', 'Zonder accent. Si tengo tiempo, voy. = Als ik tijd heb, ga ik. Met accent is het sí = ja.'],
      ['más tarde', 'later', 'Más met accent = meer (letterlijk «meer laat»). Hasta más tarde = tot straks.']
    ]
  });
  X('a1-06', {
    vocab: [
      ['el reguetón', 'reguetón (muziek)', 'Uit Puerto Rico. Met accent: re-gue-TÓN. Me gusta el reguetón. = Ik hou van reguetón.'],
      ['más', 'meer', 'Met accent. Sí, me gusta más el reguetón. = Ja, ik hou meer van reguetón.']
    ],
    grammar: [
      { t: 'Accenten die de betekenis veranderen: sí, más, reguetón', es: 'Sí, me gusta más el reguetón.',
        html: `<p>Sommige woorden klinken precies hetzelfde. Het accent laat zien welk woord je bedoelt:</p>
<ul><li><b>sí</b> = ja · <b>si</b> = als. <i>¿Te gusta? — <b>Sí</b>. · <b>Si</b> tengo tiempo, voy.</i></li>
<li><b>más</b> = meer · <i>mas</i> = maar (ouderwets; zeg <i>pero</i>). <i>Me gusta <b>más</b> la salsa.</i></li></ul>
<p>⚠️ Uitzondering: woorden van één lettergreep krijgen normaal <b>géén</b> accent (sol, mar, fue). <b>Sí</b> en <b>más</b> (en ook tú, él, mí) wél. Reden: het accent onderscheidt twee woorden die hetzelfde klinken: sí ↔ si, más ↔ mas, tú ↔ tu.</p>
<p><b>Reguetón</b> volgt gewoon de regel: de klemtoon ligt op de laatste lettergreep (re-gue-<b>TÓN</b>) en het woord eindigt op <b>-n</b>, dus komt er een accent. Zo ook: canción, corazón, jamón.</p>
<p>🧠 <b>Ezelsbruggetje:</b> «ja» is een stellig woord en krijgt een streepje erbij: <b>sí</b>. «Meer» is méér, dus ook iets extra: <b>más</b>.</p>`,
        table: [['met accent', 'zonder accent', 'voorbeeld'], ['sí = ja', 'si = als', 'Sí, voy si tengo tiempo.'], ['más = meer', 'mas = maar (ouderwets)', 'Me gusta más el reguetón.'], ['tú = jij', 'tu = jouw', 'Tú tienes tu libro.']],
        sum: 'sí (ja) · si (als) · más (meer) · reguetón' }
    ],
    ex: [
      // lidwoord: minimale paren (met of zonder?)
      { t: 'mc', q: '«Ik hou van pittig eten.» Met of zonder lidwoord?', o: ['Me gusta la comida picante.', 'Me gusta comida picante.'], x: 'Algemeen ding na gustar → altijd lidwoord: la comida.', fb: ART_FB, tag: 'articles' },
      { t: 'mc', q: '«Wij houden van voetbal.» Met of zonder lidwoord?', o: ['Nos gusta el fútbol.', 'Nos gusta fútbol.'], x: 'Een sport in het algemeen na gustar → el fútbol.', fb: ART_FB, tag: 'articles' },
      { t: 'mc', q: '«Ik hou niet van salsa.» Met of zonder lidwoord?', o: ['No me gusta la salsa.', 'No me gusta salsa.'], x: 'Ook in een ontkenning: na gustar het lidwoord, la salsa.', fb: ART_FB, tag: 'articles' },
      { t: 'mc', q: '«Ik dans salsa.» Met of zonder lidwoord?', o: ['Bailo salsa.', 'Bailo la salsa.'], x: 'Na bailar (een dans) géén lidwoord: bailo salsa.', fb: ART_FB, tag: 'articles' },
      { t: 'mc', q: '«Ik hou van reguetón.» Met of zonder lidwoord?', o: ['Me gusta el reguetón.', 'Me gusta reguetón.'], x: 'Muziek in het algemeen na gustar → el reguetón.', fb: ART_FB, tag: 'articles' },
      { t: 'mc', q: '«Ik spreek Spaans.» Met of zonder lidwoord?', o: ['Hablo español.', 'Hablo el español.'], x: 'Na hablar (een taal) géén lidwoord: hablo español.', fb: ART_FB, tag: 'articles' },
      { t: 'cloze', s: 'Me encanta ___ comida mexicana.', h: 'lidwoord', a: ['la'], nl: 'Ik ben dol op Mexicaans eten.', x: 'Algemeen ding na encantar → la comida.', tag: 'articles' },
      { t: 'cloze', s: 'No me gusta ___ café sin azúcar.', h: 'lidwoord', a: ['el'], nl: 'Ik hou niet van koffie zonder suiker.', x: 'Ook na no me gusta: el café.', tag: 'articles' },
      { t: 'cloze', s: 'A mi hermana le gustan ___ perros.', h: 'lidwoord', a: ['los'], nl: 'Mijn zus houdt van honden.', x: 'Meer honden, algemeen → los perros.', tag: 'articles' },
      { t: 'tr', nl: 'Ik hou niet van salsa.', a: ['No me gusta la salsa.', 'A mí no me gusta la salsa.'], fb: ART_FB, tag: 'articles' },
      { t: 'tr', nl: 'Ik dans salsa.', a: ['Bailo salsa.', 'Yo bailo salsa.'], x: 'Na bailar geen lidwoord.', fb: ART_FB, tag: 'articles' },
      { t: 'tr', nl: 'Ik hou van reguetón.', a: ['Me gusta el reguetón.', 'A mí me gusta el reguetón.', 'Me encanta el reguetón.'], fb: ART_FB, tag: 'articles' },
      // accenten: sí / si, más
      { t: 'cloze', s: '¿Te gusta la salsa? — ¡___, mucho!', a: ['Sí'], o: ['Sí', 'Si'], nl: 'Hou je van salsa? — Ja, heel erg!', x: 'Ja = sí, met accent.', fb: SI_FB },
      { t: 'cloze', s: '___ tengo tiempo, voy a la fiesta.', a: ['Si'], o: ['Si', 'Sí'], nl: 'Als ik tijd heb, ga ik naar het feest.', x: 'Als = si, zonder accent.', fb: SI_FB },
      { t: 'cloze', s: 'Me gusta ___ el reguetón que la salsa.', a: ['más'], o: ['más', 'mas'], nl: 'Ik hou meer van reguetón dan van salsa.', x: 'Meer = más, met accent.', fb: MAS_FB },
      { t: 'mc', q: '«Ja, ik hou meer van reguetón.»', o: ['Sí, me gusta más el reguetón.', 'Si, me gusta mas el reguetón.', 'Sí, me gusta más reguetón.'], x: 'Sí (ja) en más (meer) met accent, en na gustar het lidwoord: el reguetón.', fb: [{ has: 'mas regueton', tip: ART_FB[2].tip }, { has: 'si', tip: 'Let op de accenten: <b>sí</b> = ja (si = als) en <b>más</b> = meer.' }] },
      { t: 'tr', nl: 'Ja, ik hou meer van reguetón.', a: ['Sí, me gusta más el reguetón.', 'Sí, a mí me gusta más el reguetón.', 'Sí, me encanta más el reguetón.'], x: 'Let op de accenten: sí, más, reguetón.', fb: ART_FB }
    ],
    say: [['Me gusta la comida picante.', 'Ik hou van pittig eten.'], ['No me gusta la salsa.', 'Ik hou niet van salsa.'], ['Bailo salsa.', 'Ik dans salsa.'], ['Sí, me gusta más el reguetón.', 'Ja, ik hou meer van reguetón.']]
  });

  /* 📐 ser of estar: beslisregel in twee vragen, bovenaan a1-04 */
  const SE = (ok, tip) => [{ has: ok === 'es' ? ['esta', 'estan', 'estoy', 'estas', 'estamos'] : ['es', 'son', 'soy', 'eres', 'somos'], tip }];
  const T_EVENT = 'Vraag 2: wanneer een <b>gebeurtenis</b> plaatsvindt (lunch, feest, les) → <b>ser</b>: <i>es a la una, es el sábado</i>.';
  const T_WIE = 'Vraag 2: <b>wat of wie</b> iemand is (beroep, naam, herkomst) → <b>ser</b>: <i>es cocinera</i>.';
  const T_WAAR = 'Vraag 1: <b>waar</b> iets staat of ligt → <b>estar</b>: <i>está enfrente del parque</i>.';
  const T_HOE = 'Vraag 1: <b>hoe het nu gaat</b> → <b>estar</b>: <i>¿Cómo está usted? Está bien.</i>';
  S.C.get('a1-04').grammar.unshift(
    { t: 'Beslisregel: ser of estar in twee vragen', es: '¿Dónde o cómo? → estar. ¿Qué, quién o cuándo? → ser.',
      html: `<p>Stel jezelf twee vragen, altijd in deze volgorde:</p>
<p><b>1. Gaat het om waar iets staat of hoe het nu gaat?</b> → <b>estar</b>. <i>El banco <b>está</b> enfrente del parque. ¿Cómo <b>está</b> usted? Todo <b>está</b> bien.</i></p>
<p><b>2. Gaat het om wat of wie iets is, of om wanneer een gebeurtenis plaatsvindt?</b> → <b>ser</b>. <i>Mi hermana <b>es</b> cocinera. Mi almuerzo <b>es</b> a la una. La fiesta <b>es</b> el sábado.</i></p>
<p>🧠 <b>Ezelsbruggetje:</b> een ding of persoon + een plek of gevoel → <b>estar</b>. Een gebeurtenis (almuerzo, fiesta, clase, concierto) + een tijd → <b>ser</b>.</p>
<p>⚠️ Uitzondering: ook <b>waar</b> een gebeurtenis plaatsvindt zeg je met <b>ser</b>: <i>¿Dónde <b>es</b> la fiesta? El concierto <b>es</b> en el parque.</i> Reden: een feest «staat» nergens zoals een gebouw; ser betekent hier «plaatsvinden».</p>
<p><i>Está bien</i> (oké, het is goed) is een vaste uitdrukking met estar: het zegt hoe iets nu is.</p>`,
      table: [['vraag', 'werkwoord', 'zin', 'Nederlands'], ['waar staat het?', 'estar', 'El banco está enfrente del parque.', 'De bank is tegenover het park.'], ['hoe gaat het nu?', 'estar', '¿Cómo está usted?', 'Hoe gaat het met u?'], ['wanneer is de gebeurtenis?', 'ser', 'Mi almuerzo es a la una.', 'Mijn lunch is om één uur.'], ['wanneer is de gebeurtenis?', 'ser', 'La fiesta es el sábado.', 'Het feest is op zaterdag.'], ['wie of wat is het?', 'ser', 'Mi hermana es cocinera.', 'Mijn zus is kokkin.']],
      sum: '¿Dónde o cómo está? → estar · ¿Qué, quién, cuándo es? → ser' }
  );
  X('a1-04', {
    ex: [
      // kiezen
      { t: 'cloze', s: 'Mi almuerzo ___ a la una.', a: ['es'], o: ['es', 'está'], nl: 'Mijn lunch is om één uur.', x: 'Wanneer een gebeurtenis plaatsvindt → ser: es.', fb: SE('es', T_EVENT), tag: 'ser-estar' },
      { t: 'cloze', s: 'El banco ___ enfrente del parque.', a: ['está'], o: ['está', 'es'], nl: 'De bank is tegenover het park.', x: 'Waar iets staat → estar: está.', fb: SE('está', T_WAAR), tag: 'ser-estar' },
      { t: 'cloze', s: 'La fiesta ___ el sábado.', a: ['es'], o: ['es', 'está'], nl: 'Het feest is op zaterdag.', x: 'Wanneer een gebeurtenis plaatsvindt → ser: es.', fb: SE('es', T_EVENT), tag: 'ser-estar' },
      { t: 'cloze', s: '¿Cómo ___ usted?', a: ['está'], o: ['está', 'es'], nl: 'Hoe gaat het met u?', x: 'Hoe het nu gaat → estar: está.', fb: SE('está', T_HOE), tag: 'ser-estar' },
      { t: 'cloze', s: 'Mi hermana ___ cocinera.', a: ['es'], o: ['es', 'está'], nl: 'Mijn zus is kokkin.', x: 'Wat iemand is (beroep) → ser: es.', fb: SE('es', T_WIE), tag: 'ser-estar' },
      // zelf typen
      { t: 'cloze', s: 'La clase ___ a las diez.', h: 'ser / estar', a: ['es'], nl: 'De les is om tien uur.', x: 'Gebeurtenis + tijd → ser.', fb: SE('es', T_EVENT), tag: 'ser-estar' },
      { t: 'cloze', s: 'Todo ___ bien, gracias.', h: 'ser / estar', a: ['está'], nl: 'Alles is goed, dank je.', x: 'Hoe het nu gaat → estar.', fb: SE('está', T_HOE), tag: 'ser-estar' },
      { t: 'cloze', s: 'El hotel ___ cerca de la playa.', h: 'ser / estar', a: ['está'], nl: 'Het hotel ligt dicht bij het strand.', x: 'Waar iets staat → estar.', fb: SE('está', T_WAAR), tag: 'ser-estar' },
      { t: 'cloze', s: 'Mi papá ___ doctor.', h: 'ser / estar', a: ['es'], nl: 'Mijn vader is dokter.', x: 'Beroep → ser.', fb: SE('es', T_WIE), tag: 'ser-estar' },
      { t: 'cloze', s: 'El concierto ___ en el parque.', h: 'ser / estar', a: ['es'], nl: 'Het concert is in het park.', x: '⚠️ Uitzondering: waar een gebeurtenis plaatsvindt → ser. Reden: een concert «staat» nergens; ser = plaatsvinden.', fb: SE('es', '⚠️ Uitzondering: een <b>gebeurtenis</b> (concierto, fiesta) vindt plaats → <b>ser</b>, ook bij een plek. Reden: een concert «staat» nergens zoals een gebouw.'), tag: 'ser-estar' },
      // vertalen
      { t: 'tr', nl: 'Het feest is op zaterdag.', a: ['La fiesta es el sábado.', 'La fiesta es este sábado.'], fb: [{ has: ['esta el', 'esta este', 'esta en'], tip: T_EVENT }], tag: 'ser-estar' },
      { t: 'tr', nl: 'Mijn lunch is om één uur.', a: ['Mi almuerzo es a la una.', 'Almuerzo a la una.', 'Yo almuerzo a la una.'], fb: [{ has: ['esta a', 'estan a'], tip: T_EVENT }], tag: 'ser-estar' },
      { t: 'tr', nl: 'De bank is tegenover het park.', a: ['El banco está enfrente del parque.', 'El banco queda enfrente del parque.', 'El banco está frente al parque.'], fb: [{ has: ['es enfrente', 'es frente', 'es en'], tip: T_WAAR }].concat(LADO_FB || []), tag: 'ser-estar' }
    ],
    say: [['Mi almuerzo es a la una.', 'Mijn lunch is om één uur.'], ['El banco está enfrente del parque.', 'De bank is tegenover het park.'], ['La fiesta es el sábado.', 'Het feest is op zaterdag.'], ['¿Cómo está usted?', 'Hoe gaat het met u?'], ['Mi hermana es cocinera.', 'Mijn zus is kokkin.']]
  });

  /* 🔢 getallen: spellinghulp + echt dictee */
  const EEN = ['uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve'];
  const NUM_FB = [
    { has: ['dies', 'diesiseis', 'diesisiete', 'diesiocho', 'diesinueve'], tip: '✍️ Tien is <b>diez</b>, met een <b>z</b>. In Latijns-Amerika klinken s en z hetzelfde, dus je moet het zien: 10 is het einde van je eerste rijtje, en de z is de laatste letter van het alfabet: die<b>z</b>.' },
    { has: ['venti', 'vente'].concat(EEN.map(e => 'venti' + e)), tip: '✍️ Twintig is <b>veinte</b>, dus 21–29 beginnen ook met <b>vein</b>: <b>vein</b>ticinco. <i>Venti</i> is Italiaans; het Spaans heeft de <b>ei</b> van veinte.' },
    { has: EEN.map(e => 'veinte ' + e).concat(EEN.map(e => 'veinte y ' + e), EEN.map(e => 'veinte' + e)), tip: '21–29 schrijf je als <b>één woord</b>, en de -e van veinte wordt een <b>-i</b>: veinte + cinco → <b>veinticinco</b>.' },
    { has: ['setentaiseis', 'setentayseis', 'setenta seis', 'cuarentaisiete', 'cuarentaysiete', 'cuarenta siete', 'cuarentisiete', 'cuatro y siete', 'setentiseis'], tip: 'Vanaf 31: <b>tiental + y + eenheid</b>, in drie losse woorden: <b>setenta y seis</b>, <b>cuarenta y siete</b>.' },
    { has: 'sesenta', tip: '<b>Sesenta</b> is 60. Zeventig is <b>setenta</b> (met een t, zoals «siete»).' }
  ];
  find('a1-03', 'Hoe schrijf je 76?', 'mc').fb = NUM_FB;
  find('a1-03', 'Hoe schrijf je 47?', 'mc').fb = NUM_FB;
  const LETTERS = '✍️ Schrijf het getal in letters';
  X('a1-03', {
    vocab: [['veinticinco', 'vijfentwintig', 'Eén woord, met ei zoals veinte: vein-ti-cin-co. Nooit «venti».']],
    grammar: [
      { t: 'Spellinghulp: diez, veinticinco en de y', es: 'Diez con z, veinti con ei',
        html: `<p>In Latijns-Amerika klinken <b>s</b>, <b>z</b> en <b>c</b> (vóór e/i) precies hetzelfde. Je hoort de spelling dus niet: leer deze drie houvasten.</p>
<ol><li><b>diez</b> (10) schrijf je met een <b>z</b>, niet met een s. 🧠 10 is het einde van je eerste rijtje getallen, en de z is de laatste letter van het alfabet.</li>
<li><b>veinti-</b> (21–29) houdt de <b>ei</b> van <b>veinte</b>: vein-ti-cin-co. 🧠 <i>Venti</i> is Italiaans (zoals de grote beker koffie); het Spaans heeft een <b>i</b> extra: v<b>ei</b>nticinco. De -e van veinte wordt -i, en alles is één woord.</li>
<li>Vanaf <b>31</b>: <b>tiental + y + eenheid</b>, drie losse woorden: <i>cuarenta y siete, setenta y seis</i>.</li></ol>
<p>16–19 gaan net zo als 21–29: <i>dieci</i>séis, <i>dieci</i>siete. De z van diez wordt hier een <b>c</b>, omdat er een i achter komt.</p>
<p>⚠️ Uitzondering: <b>veintidós, veintitrés, veintiséis</b> (en dieciséis) krijgen een accent, de andere niet. Reden: de klemtoon valt op de laatste lettergreep en het woord eindigt op een klinker of -s; dan schrijf je het accent.</p>`,
        table: [['getal', 'Spaans', 'let op'], ['10', 'diez', 'z, niet s'], ['20', 'veinte', 'vein-'], ['25', 'veinticinco', 'vein + ti + cinco, één woord'], ['47', 'cuarenta y siete', 'drie woorden met y'], ['76', 'setenta y seis', 'setenta (70), niet sesenta (60)']],
        sum: 'diez · veinticinco · cuarenta y siete' }
    ],
    ex: [
      { t: 'dict', s: 'diez', nl: 'tien (10)', h: LETTERS, noTypo: true, x: 'Diez met een z.', fb: NUM_FB, tag: 'numbers' },
      { t: 'dict', s: 'veinticinco', nl: 'vijfentwintig (25)', h: LETTERS, noTypo: true, x: 'Vein-ti-cin-co: één woord, met ei zoals veinte.', fb: NUM_FB, tag: 'numbers' },
      { t: 'dict', s: 'setenta y seis', nl: 'zesenzeventig (76)', h: LETTERS, noTypo: true, x: 'Tiental + y + eenheid.', fb: NUM_FB, tag: 'numbers' },
      { t: 'dict', s: 'cuarenta y siete', nl: 'zevenenveertig (47)', h: LETTERS, noTypo: true, x: 'Tiental + y + eenheid.', fb: NUM_FB, tag: 'numbers' },
      { t: 'dict', s: 'Tengo veinte años.', nl: 'Ik ben twintig jaar.', h: LETTERS, noTypo: true, fb: NUM_FB, tag: 'numbers' },
      { t: 'dict', s: 'Mi hijo tiene diez años.', nl: 'Mijn zoon is tien jaar.', h: LETTERS, noTypo: true, fb: NUM_FB, tag: 'numbers' },
      { t: 'dict', s: 'Mi mamá tiene veinticinco primos.', nl: 'Mijn moeder heeft vijfentwintig neven en nichten.', h: LETTERS, noTypo: true, fb: NUM_FB, tag: 'numbers' }
    ],
    say: [['Tengo veinte años.', 'Ik ben twintig jaar.'], ['Mi hijo tiene diez años.', 'Mijn zoon is tien jaar.'], ['Mi mamá tiene veinticinco primos.', 'Mijn moeder heeft vijfentwintig neven en nichten.']]
  });

  /* 🪥 wederkerend: yo = me … -o, als dictee */
  const YO_FB = [
    { has: ['me levanta', 'me ducha', 'me acuesta', 'me despierta', 'me lava', 'me viste'], tip: '<b>yo = me … -o</b>: bij yo hoort me én de uitgang -o: <b>me levanto</b>, me ducho, me acuesto. (Me levanta betekent «hij/zij tilt mij op».)' },
    { has: ['se levanto', 'me levanta tarde', 'le levanta', 'te levanta'], tip: 'Mi hermano = él → <b>se</b> + <b>-a</b>: <b>se levanta</b>. Het rijtje: me levanto · te levantas · se levanta.' },
    { has: ['levanto', 'ducho', 'acuesto', 'despierto'], not: ['me levanto', 'me ducho', 'me acuesto', 'me despierto'], tip: '<b>yo = me … -o</b>: zonder <i>me</i> til je iets anders op (levanto la mano = ik steek mijn hand op). Jezelf opstaan = <b>me levanto</b>.' }
  ];
  X('a1-08', {
    grammar: [
      { t: 'Tip: yo = me … -o', es: 'Me levanto, me ducho, me acuesto',
        html: `<p>Zeg je iets over <b>jezelf</b> met een wederkerend werkwoord? Dan zijn er altijd <b>twee</b> stukjes: <b>me</b> vooraan en <b>-o</b> achteraan.</p>
<p><b>yo = me … -o</b>: <i><b>Me</b> levant<b>o</b> a las seis. <b>Me</b> duch<b>o</b> por la mañana. <b>Me</b> acuest<b>o</b> a las diez.</i></p>
<p>Gaat het over iemand anders (mi hermano = él)? Dan <b>se … -a</b>: <i>Mi hermano <b>se</b> levant<b>a</b> tarde.</i></p>
<p>🧠 <b>Ezelsbruggetje:</b> <b>m</b>e en <b>m</b>ijzelf: hoor je «ik», zeg dan eerst «me».</p>`,
        table: [['wie', 'stukje vooraan', 'uitgang', 'zin'], ['yo', 'me', '-o', 'Me levanto a las seis.'], ['yo', 'me', '-o', 'Me acuesto a las diez.'], ['mi hermano (él)', 'se', '-a', 'Mi hermano se levanta tarde.']],
        sum: 'yo = me … -o · él = se … -a' }
    ],
    ex: [
      { t: 'dict', s: 'Me levanto a las seis.', nl: 'Ik sta om zes uur op.', x: 'yo = me … -o.', fb: YO_FB, noTypo: true, tag: 'reflexive' },
      { t: 'dict', s: 'Me ducho por la mañana.', nl: 'Ik douche ’s ochtends.', x: 'yo = me … -o.', fb: YO_FB, noTypo: true, tag: 'reflexive' },
      { t: 'dict', s: 'Me acuesto a las diez.', nl: 'Ik ga om tien uur naar bed.', x: 'yo = me … -o (met ue: acuesto).', fb: YO_FB, noTypo: true, tag: 'reflexive' },
      { t: 'dict', s: 'Mi hermano se levanta tarde.', nl: 'Mijn broer staat laat op.', x: 'él = se … -a.', fb: YO_FB, noTypo: true, tag: 'reflexive' },
      { t: 'dict', s: 'Me despierto a las siete.', nl: 'Ik word om zeven uur wakker.', x: 'yo = me … -o (met ie: despierto).', fb: YO_FB, noTypo: true, tag: 'reflexive' },
      { t: 'dict', s: 'Los sábados me levanto tarde.', nl: 'Op zaterdag sta ik laat op.', x: 'yo = me … -o.', fb: YO_FB, noTypo: true, tag: 'reflexive' },
      { t: 'tr', nl: 'Ik douche ’s ochtends.', a: ['Me ducho por la mañana.', 'Me ducho en la mañana.', 'Por la mañana me ducho.', 'En la mañana me ducho.', 'Yo me ducho por la mañana.'], fb: YO_FB, tag: 'reflexive' },
      { t: 'tr', nl: 'Ik ga om tien uur naar bed.', a: ['Me acuesto a las diez.', 'Yo me acuesto a las diez.', 'A las diez me acuesto.'], fb: YO_FB, tag: 'reflexive' }
    ],
    say: [['Me levanto a las seis.', 'Ik sta om zes uur op.'], ['Me ducho por la mañana.', 'Ik douche ’s ochtends.'], ['Me acuesto a las diez.', 'Ik ga om tien uur naar bed.'], ['Mi hermano se levanta tarde.', 'Mijn broer staat laat op.']]
  });

  /* ---------- Lupe-rapport 17 dec, dertiende ronde: weer een ándere vorm ----------
     extra goede antwoorden → «Ella es una mujer amable.» (x|a1-02|11) en «las montañas» (w|a1-06|20, in synoniemen.js);
     stamwisselaars → beslisregel «laars» bovenaan a1-07 + contrastparen: eerst kiezen (ie of e), dan de hele zin typen; tips bij quieremos/empazamos;
     gustar → 5 dicteezinnen met persoon + gusta/gustan + lidwoord samen; tip bij «se encantan» en «gustan libros»;
     beroep na ser → regel bovenaan a1-02 + minimale paren als meerkeuze mét reden (met bijvoeglijk naamwoord wél un/una);
     klokkijken → media (30) en cuarto (15) als eigen contrast: typoefeningen + ezelsbrug. */
  const RW17 = { v: '1.134.0', date: '2026-12-17T22:00:00Z' };
  S.reworked = S.reworked.concat([
    Object.assign({ ids: ['x|a1-02|11', 'w|a1-06|20'], what: 'extra goede antwoorden: «Ella es una mujer amable.» / «Es una mujer amable.» en «las montañas» bij «de berg(en)»' }, RW17),
    Object.assign({ tag: 'stem-change', unit: 'a1-07', what: 'ANDERE AANPAK stamwisselaars: beslisregel «laars» bovenaan a1-07 (yo/tú/usted/ustedes → ie, nosotros blijft gewoon) + 5 contrastparen: eerst kiezen tussen ie en e, dan de hele zin typen; tip bij «quieremos» en «empazamos»' }, RW17),
    Object.assign({ ids: ['x|a1-07|17', 'x|a1-07|24', 'x|a1-07|25'], what: 'gerichte tip bij quieremos, empazamos/empiezamos en recomendar (usted → recomienda)' }, RW17),
    Object.assign({ tag: 'gustar', unit: 'a1-06', what: 'ANDERE AANPAK gustar: 5 dicteezinnen waarin je de hele zin schrijft (me/te/le/nos/les + gusta/gustan + lidwoord); tip bij «se encantan» (le, niet se) en «gustan libros» zonder lidwoord' }, RW17),
    Object.assign({ ids: ['x|a1-06|4', 'x|a1-06|11', 'x|a1-06|12', 'x|a1-06|26'], what: 'gerichte tip bij se encanta(n) en gustan zonder lidwoord' }, RW17),
    Object.assign({ tag: 'articles', unit: 'a1-02', what: 'ANDERE AANPAK beroep na ser: regel bovenaan a1-02 («ser + beroep, zonder un/una; met bijvoeglijk naamwoord wél») + minimale paren als meerkeuze waarin je ook de reden kiest' }, RW17),
    Object.assign({ ids: ['x|a1-02|9', 'x|a1-02|17'], what: 'gerichte tip bij «Soy un médico» en «Estoy médico»' }, RW17),
    Object.assign({ tag: 'time', unit: 'a1-05', what: 'ANDERE AANPAK media/cuarto: ezelsbrug «media = half uur, cuarto = kwart» + 5 typoefeningen die :30 en :15 tegenover elkaar zetten' }, RW17),
    Object.assign({ ids: ['x|a1-05|7'], what: 'gerichte tip bij «y cuarto» als het 15:30 is' }, RW17)
  ]);

  /* ✅ extra goede antwoorden */
  find('a1-02', 'Zij is een aardige vrouw.', 'tr').a.push('Ella es una mujer amable.', 'Es una mujer amable.');

  /* 👢 stamwisselaars: beslisregel «laars» + contrastparen */
  const LAARS = 'Laarsregel: bij <b>nosotros</b> blijft de stam gewoon, zonder ie: <b>queremos</b>, <b>empezamos</b>. Alleen yo, tú, usted/hij/zij en ustedes/zij krijgen ie: <i>quiero, empiezan</i>.';
  const STEM_FB = [
    { has: ['quieremos', 'empiezamos', 'piensamos', 'prefierimos', 'cierramos', 'recomiendamos', 'entiendemos'], tip: LAARS },
    { has: ['empazamos', 'empazar', 'empaza', 'empazan', 'empazo'], tip: 'De stam van <b>empezar</b> is <b>empez-</b> (em-pe-zar). Bij nosotros blijft die gewoon: <b>empezamos</b>. Bij de andere personen wordt de e een ie: <b>empiezo, empiezan</b>.' },
    { has: ['queremos', 'empezamos', 'recomendamos', 'quero', 'empezan', 'empezo', 'recomenda', 'recomendan'], not: ['nosotros queremos', 'nosotros empezamos', 'nosotros recomendamos'], tip: 'Bij <b>yo, tú, usted/hij/zij en ustedes/zij</b> staat de vorm ín de laars: de e wordt <b>ie</b>. <i>Yo quiero · ellos empiezan · usted recomienda.</i> Alleen nosotros blijft gewoon.' },
    { has: ['recomendas', 'recomende', 'recomiende'], tip: '<b>Recomendar</b> is een stamwisselaar (e → ie). Usted zit ín de laars: <b>¿Qué recomienda?</b> = Wat raadt u aan?' }
  ];
  S.C.get('a1-07').grammar.unshift(
    { t: 'Beslisregel: ie of gewoon? De laars', es: 'Yo quiero, nosotros queremos.',
      html: `<p>Stel jezelf één vraag: <b>is het nosotros?</b></p>
<p><b>Nee</b> (yo, tú, usted/hij/zij, ustedes/zij) → de e wordt <b>ie</b>: <i>qu<b>ie</b>ro, qu<b>ie</b>res, qu<b>ie</b>re, qu<b>ie</b>ren · emp<b>ie</b>zo, emp<b>ie</b>zan · ¿Qué recom<b>ie</b>nda?</i></p>
<p><b>Ja</b> (nosotros) → de stam blijft <b>gewoon</b>, precies zoals in de infinitief: <i>querer → <b>que</b>remos · empezar → <b>empe</b>zamos</i>.</p>
<p>🧠 <b>Ezelsbruggetje: de laars.</b> Zet de vormen in twee kolommen: links yo, tú en usted/hij/zij, rechts nosotros en ustedes/zij. Trek een lijn om de vormen met ie: dat is een laars. De linkerkolom is de schacht, ustedes/zij onderaan is de neus. <b>Nosotros steekt rechtsboven uit: die staat buiten de laars</b>.</p>${S.conj.laars([['querer', 'ie'], ['empezar', 'ie'], ['recomendar', 'ie']])}<p> Wil je het zeker weten? Haal -ar/-er van de infinitief af: <i>empez-ar</i> → bij nosotros hoor je diezelfde stam terug: <b>empez</b>amos (nooit <s>empazamos</s>).</p>`,
      table: [['wie', 'querer', 'empezar', 'recomendar'], ['yo', 'quiero', 'empiezo', 'recomiendo'], ['tú', 'quieres', 'empiezas', 'recomiendas'], ['usted / él / ella', 'quiere', 'empieza', 'recomienda'], ['nosotros (buiten de laars)', 'queremos', 'empezamos', 'recomendamos'], ['ustedes / ellos', 'quieren', 'empiezan', 'recomiendan']],
      sum: 'yo/tú/usted/ustedes → ie · nosotros → gewoon (queremos, empezamos)' }
  );
  // bestaande oefeningen (er staan er soms twee met dezelfde zin: allebei)
  S.C.get('a1-07').ex.filter(e => ['Nosotros ___ comer aquí.', 'Nosotros ___ a las ocho.', 'Wat raadt u aan?'].includes(e.s || e.nl)).forEach(e => { e.fb = STEM_FB.concat(e.fb || []); });
  X('a1-07', {
    ex: [
      // contrastpaar 1: willen
      { t: 'cloze', s: 'Nosotros ___ comer aquí.', a: ['queremos'], o: ['queremos', 'quieremos'], nl: 'Wij willen hier eten.', x: 'Nosotros staat buiten de laars: queremos.', fb: STEM_FB, tag: 'stem-change' },
      { t: 'cloze', s: 'Yo ___ comer aquí.', a: ['quiero'], o: ['quiero', 'quero'], nl: 'Ik wil hier eten.', x: 'Yo staat ín de laars: quiero.', fb: STEM_FB, tag: 'stem-change' },
      { t: 'tr', nl: 'Wij willen hier eten.', a: ['Queremos comer aquí.', 'Nosotros queremos comer aquí.'], fb: STEM_FB, tag: 'stem-change' },
      { t: 'tr', nl: 'Ik wil hier eten.', a: ['Quiero comer aquí.', 'Yo quiero comer aquí.'], fb: STEM_FB, tag: 'stem-change' },
      // contrastpaar 2: beginnen
      { t: 'cloze', s: 'Ellos ___ a las ocho.', a: ['empiezan'], o: ['empiezan', 'empezan'], nl: 'Zij beginnen om acht uur.', x: 'Ellos staat ín de laars: empiezan.', fb: STEM_FB, tag: 'stem-change' },
      { t: 'cloze', s: 'Nosotros ___ a las ocho.', a: ['empezamos'], o: ['empezamos', 'empiezamos'], nl: 'Wij beginnen om acht uur.', x: 'Nosotros staat buiten de laars: empezamos.', fb: STEM_FB, tag: 'stem-change' },
      { t: 'tr', nl: 'Zij beginnen om acht uur.', a: ['Empiezan a las ocho.', 'Ellos empiezan a las ocho.', 'Ellas empiezan a las ocho.'], fb: STEM_FB, tag: 'stem-change' },
      { t: 'tr', nl: 'Wij beginnen om acht uur.', a: ['Empezamos a las ocho.', 'Nosotros empezamos a las ocho.'], fb: STEM_FB, tag: 'stem-change' },
      // contrastpaar 3: aanraden
      { t: 'cloze', s: '¿Qué ___ usted?', a: ['recomienda'], o: ['recomienda', 'recomenda'], nl: 'Wat raadt u aan?', x: 'Usted staat ín de laars: recomienda.', fb: STEM_FB, tag: 'stem-change' },
      { t: 'cloze', s: 'Nosotros ___ los tacos.', a: ['recomendamos'], o: ['recomendamos', 'recomiendamos'], nl: 'Wij raden de taco’s aan.', x: 'Nosotros staat buiten de laars: recomendamos.', fb: STEM_FB, tag: 'stem-change' },
      { t: 'tr', nl: 'Wat raadt u aan?', a: ['¿Qué recomienda?', '¿Qué me recomienda?', '¿Qué recomienda usted?', '¿Usted qué recomienda?', '¿Qué nos recomienda?'], fb: STEM_FB, tag: 'stem-change' }
    ],
    say: [['Nosotros queremos comer aquí.', 'Wij willen hier eten.'], ['Yo quiero comer aquí.', 'Ik wil hier eten.'], ['Ellos empiezan a las ocho.', 'Zij beginnen om acht uur.'], ['Nosotros empezamos a las ocho.', 'Wij beginnen om acht uur.'], ['¿Qué recomienda usted?', 'Wat raadt u aan?']]
  });

  /* ❤️ gustar: hele zinnen als dictee */
  const ENC = ['se encanta', 'se encantan', 'se gusta', 'se gustan', 'se interesa', 'se interesan'];
  const GUS17_FB = [
    { has: ENC, tip: 'Bij gustar en encantar is het woordje voor hij/zij/u altijd <b>le</b>, nooit <s>se</s>: <i>(A ella) <b>le</b> encanta cocinar.</i> Het rijtje: me · te · <b>le</b> · nos · <b>les</b>.' },
    { has: ['ella encanta', 'ella gusta', 'el encanta', 'el gusta', 'ella le encantan', 'nosotros encanta', 'nosotros gusta', 'yo gusta', 'yo me gusta', 'tu gustan', 'tu gusta'], tip: 'Vraag 1: wie vindt het leuk? Het woordje <b>me / te / le / nos / les</b> moet er altijd staan; <i>ella</i> of <i>nosotros</i> mag alleen met <b>a</b> ervoor: <i><b>A ella le</b> encanta… · <b>A nosotros nos</b> encanta…</i>' },
    { has: ['gustan libros', 'gustan perros', 'gustan gatos', 'gusta comida', 'encantan gatos', 'encantan perros', 'gustan tacos'], tip: 'Vraag 3: na gustar / encantar komt <b>altijd het lidwoord</b>: <i>¿Te gustan <b>los</b> libros? A mis padres les gustan <b>los</b> perros.</i>' },
    { has: ['ella encantan', 'le encantan cocinar', 'nos encantan viajar', 'gustan la', 'gusta los', 'gusta las'], tip: 'Vraag 2: tel wat er ná gustar staat. Eén ding of een infinitief → <b>gusta / encanta</b> (le encanta cocinar). Meer dingen → <b>gustan</b> (les gustan los perros).' },
    { has: 'comido', tip: ART_FB[0].tip }
  ];
  const DICT_G = '🎧 Schrijf de hele zin';
  X('a1-06', {
    ex: [
      { t: 'dict', s: '¿Te gustan los libros?', nl: 'Hou je van boeken?', h: DICT_G, x: 'te (jij) · gustan (meer boeken) · los libros.', fb: GUS17_FB, tag: 'gustar' },
      { t: 'dict', s: 'Le encanta cocinar.', nl: 'Zij is dol op koken.', h: DICT_G, x: 'le (zij, nooit se) · encanta (een infinitief) · geen lidwoord voor cocinar.', fb: GUS17_FB, tag: 'gustar' },
      { t: 'dict', s: 'A nosotros nos encanta viajar.', nl: 'Wij houden erg van reizen.', h: DICT_G, x: 'a nosotros → nos · encanta (een infinitief).', fb: GUS17_FB, tag: 'gustar' },
      { t: 'dict', s: 'Me gusta la comida picante.', nl: 'Ik hou van pittig eten.', h: DICT_G, x: 'me (ik) · gusta (één ding) · la comida.', fb: GUS17_FB, tag: 'gustar' },
      { t: 'dict', s: 'A mis padres les gustan los perros.', nl: 'Mijn ouders houden van honden.', h: DICT_G, x: 'a mis padres → les · gustan (meer honden) · los perros.', fb: GUS17_FB, tag: 'gustar' }
    ]
  });
  [['A nosotros ___ encanta viajar.', 'cloze'], ['Hou je van boeken?', 'tr'], ['Zij is dol op koken.', 'tr'], ['Ik hou van pittig eten.', 'tr']].forEach(([k, t]) => { const e = find('a1-06', k, t); e.fb = GUS17_FB.slice(0, 4).concat(e.fb || []); });

  /* 👩‍⚕️ beroep na ser: geen un/una, met bijvoeglijk naamwoord wél */
  const BER = 'Beroep na <b>ser</b>: géén un/una: <b>Soy médico.</b> Pas als er een bijvoeglijk naamwoord bij komt, wél: <i>Soy <b>un</b> buen médico.</i>';
  const BER_FB = [
    { has: ['estoy medico', 'estoy medica', 'esta medico', 'estoy ingeniero', 'estoy ingeniera', 'esta ingeniera', 'esta cocinero', 'estoy cocinero', 'esta un', 'estoy un', 'estoy una'], tip: 'Een beroep zegt <b>wat</b> je bent, dus <b>ser</b>, nooit estar: <b>Soy médico.</b>' },
    { has: ['soy un medico', 'soy una medica', 'es un cocinero', 'es una ingeniera', 'es un ingeniero', 'es un medico', 'es una cocinera', 'soy un ingeniero', 'soy una ingeniera'], not: ['bueno', 'buena', 'buen', 'excelente', 'muy'], tip: BER }
  ];
  S.C.get('a1-02').grammar.unshift(
    { t: 'Regel: beroep na ser, zonder un/una', es: 'Soy médico. Soy un buen médico.',
      html: `<p><b>Beroep = ser + beroep</b>, zonder <i>un/una</i>: <i>Soy médico. Ella es ingeniera. Mi padre es cocinero.</i></p>
<p>Komt er een <b>bijvoeglijk naamwoord</b> bij (goed, heel goed, uitstekend)? Dan zet je <b>wél un/una</b>: <i>Soy <b>un</b> buen médico. Es <b>una</b> ingeniera muy buena.</i></p>
<p>🧠 <b>Ezelsbruggetje:</b> alleen het beroep is een <b>etiket</b> (wat je bent) → geen lidwoord, net als in het Nederlands «ik ben arts». Zeg je iets óver die persoon (goed, slecht)? Dan wordt het weer «een»: «ik ben <b>een</b> goede arts».</p>
<p>En altijd <b>ser</b>, nooit estar: een beroep zegt wát je bent, niet hoe je je nu voelt of waar je bent.</p>
<p><i>Buen</i> of <i>bueno</i>? Vóór het woord wordt bueno korter: <i>un <b>buen</b> médico</i>; erachter blijft het <i>un médico <b>bueno</b></i>. Allebei goed.</p>`,
      table: [['zonder bijvoeglijk naamwoord', 'met bijvoeglijk naamwoord'], ['Soy médico.', 'Soy un buen médico.'], ['Ella es ingeniera.', 'Es una ingeniera muy buena.'], ['Mi padre es cocinero.', 'Mi padre es un cocinero excelente.']],
      sum: 'ser + beroep (geen un/una) · ser + un/una + beroep + bijvoeglijk naamwoord' }
  );
  X('a1-02', {
    ex: [
      { t: 'mc', q: '«Ik ben arts.» Welke zin en welke reden?', o: ['Soy médico. Alleen een beroep: geen un.', 'Soy un médico. Zoals «een» in het Nederlands.', 'Estoy médico. Zo voel ik me nu.'], x: BER.replace(/<[^>]+>/g, ''), fb: BER_FB, tag: 'articles' },
      { t: 'mc', q: '«Ik ben een goede arts.» Welke zin en welke reden?', o: ['Soy un buen médico. Er staat een bijvoeglijk naamwoord bij: wél un.', 'Soy buen médico. Beroep na ser: nooit un.', 'Estoy un buen médico. Een goede arts ben je nu.'], x: 'Met een bijvoeglijk naamwoord (buen, bueno, excelente) komt un/una terug.', tag: 'articles' },
      { t: 'mc', q: '«Zij is ingenieur.»', o: ['Ella es ingeniera.', 'Ella es una ingeniera.', 'Ella está ingeniera.'], x: 'Alleen het beroep → geen una, en ser.', fb: BER_FB, tag: 'articles' },
      { t: 'mc', q: '«Zij is een heel goede ingenieur.»', o: ['Es una ingeniera muy buena.', 'Es ingeniera muy buena.', 'Está una ingeniera muy buena.'], x: 'Met «muy buena» erbij → wél una.', tag: 'articles' },
      { t: 'tr', nl: 'Mijn vader is kok.', a: ['Mi padre es cocinero.', 'Mi papá es cocinero.'], fb: BER_FB, tag: 'articles' },
      { t: 'tr', nl: 'Ik ben arts.', a: ['Soy médico.', 'Soy médica.', 'Yo soy médico.', 'Yo soy médica.', 'Soy doctor.', 'Soy doctora.'], fb: BER_FB, tag: 'articles' },
      { t: 'tr', nl: 'Ik ben een goede arts.', a: ['Soy un buen médico.', 'Soy un médico bueno.', 'Soy una buena médica.', 'Soy una médica buena.', 'Soy un buen doctor.', 'Soy una buena doctora.', 'Yo soy un buen médico.', 'Yo soy una buena médica.'], fb: [{ has: ['soy buen', 'soy buena', 'soy medico bueno', 'soy medica buena'], tip: 'Er staat een bijvoeglijk naamwoord bij (buen/bueno), dus komt <b>un/una</b> terug: <i>Soy <b>un</b> buen médico.</i>' }].concat(BER_FB.slice(0, 1)), tag: 'articles' }
    ],
    say: [['Soy médico.', 'Ik ben arts.'], ['Soy un buen médico.', 'Ik ben een goede arts.'], ['Ella es ingeniera.', 'Zij is ingenieur.'], ['Es una ingeniera muy buena.', 'Zij is een heel goede ingenieur.'], ['Mi padre es cocinero.', 'Mijn vader is kok.']]
  });
  [['«Ik ben arts» in het Spaans:', 'mc'], ['Welke zin is goed?', 'mc']].forEach(([k, t]) => { const e = find('a1-02', k, t); e.fb = BER_FB.concat(e.fb || []); });

  /* 🕒 klokkijken: media (30) tegenover cuarto (15) */
  const MC_FB = [
    { has: ['tres y cuarto', 'una y cuarto', 'diez y cuarto'], not: ['cuatro menos cuarto'], tip: '<b>Cuarto</b> = kwart = <b>15</b> minuten. Bij <b>:30</b> is het een half uur → <b>y media</b>. 🧠 <i>media = half uur, cuarto = kwart.</i>' },
    { has: ['tres y media', 'cuatro y media'], not: [], tip: '<b>Media</b> = half uur = <b>30</b> minuten. Bij <b>:15</b> is het een kwart → <b>y cuarto</b>. 🧠 <i>media = half uur, cuarto = kwart.</i>' },
    { has: ['tres menos cuarto', 'cuatro menos media', 'tres y cuarenta'], not: ['tres y cuarenta y cinco'], tip: '15:45 = kwart vóór vier → <b>las cuatro menos cuarto</b>: bij menos cuarto noem je het vólgende uur.' },
    { has: ['dos y media', 'nueve y media', 'cero y media'], tip: 'Het Spaans telt vanaf het uur dat <b>geweest</b> is: 1:30 = <b>la una y media</b>, 10:30 = <b>las diez y media</b> (Nederlands: half twee, half elf).' }
  ];
  {
    const g = S.C.get('a1-05').grammar.find(x => /^Contrastparen/.test(x.t));
    g.html += `
<p>🧠 <b>Ezelsbrug: media = half uur, cuarto = kwart.</b> <i>Media</i> lijkt op «midden»: de grote wijzer staat midden onderaan (:30). <i>Cuarto</i> lijkt op «kwart»: een kwart van de klok (:15).</p>`;
  }
  X('a1-05', {
    ex: [
      { t: 'cloze', s: 'Son las tres y ___.', h: '15:30', a: ['media'], nl: 'Het is half vier (15:30).', x: ':30 = half uur → media.', fb: [{ has: 'cuarto', tip: MC_FB[0].tip }], tag: 'time' },
      { t: 'cloze', s: 'Son las tres y ___.', h: '15:15', a: ['cuarto'], nl: 'Het is kwart over drie (15:15).', x: ':15 = kwart → cuarto.', fb: [{ has: 'media', tip: MC_FB[1].tip }], tag: 'time' },
      { t: 'cloze', s: 'Son las cuatro menos ___.', h: '15:45', a: ['cuarto'], nl: 'Het is kwart voor vier (15:45).', x: 'Kwart vóór het volgende uur → menos cuarto.', fb: [{ has: 'media', tip: 'Bij <b>:45</b> is het nog een <b>kwart</b> tot het volgende uur → <b>menos cuarto</b>. 🧠 <i>media = half uur, cuarto = kwart.</i>' }], tag: 'time' },
      { t: 'tr', nl: 'Het is half twee (1:30).', a: ['Es la una y media.', 'Es la una y treinta.'], fb: MC_FB, tag: 'time' },
      { t: 'tr', nl: 'Het is half elf (10:30).', a: ['Son las diez y media.', 'Son las diez y treinta.'], fb: MC_FB, tag: 'time' }
    ],
    say: [['Son las tres y media.', 'Het is half vier.'], ['Son las tres y cuarto.', 'Het is kwart over drie.'], ['Son las cuatro menos cuarto.', 'Het is kwart voor vier.'], ['Es la una y media.', 'Het is half twee.']]
  });
  { const e = find('a1-05', 'Hoe laat is het? 15:30', 'mc'); e.fb = MC_FB.slice(0, 1).concat(e.fb || []); }
  /* ---------- Lupe-rapport 19 dec, veertiende ronde: weer een ándere vorm ----------
     stamwisselaars → 🥁 ritme-versje per werkwoord + 🃏 klinkerkaart («welke klinker verandert») die na élke fout verschijnt,
       ook bij Vervoeg-vragen (S.conjCard), en dicteezinnen waarin je de klank van de stam hoort en schrijft;
     pedir/servir (e → i) en poder (o → ue) → per werkwoord 4 typvragen met de persoon al in de zin, pedir ↔ poder als minimaal paar,
       gerichte tips (S.stemFb) bij pueden/piden-verwisseling, sirva/pida (-a) en usted ↔ ustedes (-n);
     gustar → kaartje «gusta/gustan hoort bij WAT je leuk vindt» + vertaalparen waarin alleen het getal verandert;
     wederkerend → koppeloefening (wie ↔ me/te/se/nos) + koppelkaart na een fout + invulzinnen in de vraagvorm;
     accenten → tabel sí/si, está/esta, más/mas + typoefening waarin het accent telt (strict). */
  const RW19 = { v: '1.138.0', date: '2026-12-19T22:00:00Z' };
  S.reworked = S.reworked.concat([
    Object.assign({ tag: 'stem-change', unit: 'a1-07', what: 'ANDERE AANPAK stamwisselaars: geheugensteun bovenaan a1-07 met een ritme-versje per werkwoord (klap op de klinker die verandert), een klinkerkaart die na elke fout verschijnt (ook bij Vervoeg) en 6 dicteezinnen met hele zinnen' }, RW19),
    Object.assign({ ids: ['x|a1-07|4', 'x|a1-07|22', 'x|a1-07|32', 'c|servir|pres', 'c|pedir|pres', 'c|poder|pres'], what: 'klinkerkaart na een fout + gerichte tip bij pueden ↔ piden, sirva/pida (-a) en usted ↔ ustedes' }, RW19),
    Object.assign({ tag: 'conj', unit: 'a1-07', what: 'ANDERE AANPAK pedir/servir (e → i) en poder (o → ue): per werkwoord 4 typvragen met de persoon al in de zin, tip «usted zonder -n, ustedes met -n», en pedir ↔ poder als minimaal paar' }, RW19),
    Object.assign({ tag: 'gustar', unit: 'a1-06', what: 'ANDERE AANPAK gustar: kaartje «gusta/gustan hoort bij WAT je leuk vindt, niet bij wie» + 8 vertaalzinnen in minimale paren waarin alleen het getal verandert' }, RW19),
    Object.assign({ ids: ['x|a1-06|1', 'x|a1-06|5', 'x|a1-06|12'], what: 'kaartje gusta/gustan (WAT bepaalt de vorm) en me/te/le/nos/les (WIE) na een fout' }, RW19),
    Object.assign({ tag: 'reflexive', unit: 'a1-08', what: 'ANDERE AANPAK wederkerend: koppeloefening wie ↔ me/te/se/nos, koppelkaart na een fout («kijk naar de uitgang: -o → me, -as → te») en 8 invulzinnen, vaak in de vraagvorm' }, RW19),
    Object.assign({ ids: ['x|a1-08|24', 'x|a1-08|1'], what: 'koppelkaart me/te/se na een fout' }, RW19),
    Object.assign({ tag: 'ser-estar', unit: 'a1-04', what: 'accenten die de betekenis veranderen: tabel sí/si, está/esta, más/mas en 8 typzinnen waarin het accent telt' }, RW19)
  ]);

  /* 🥁 klinkerkaart per stamwisselaar: [van, naar, versje]. Hoofdletters = klap = klemtoon = daar verandert de klinker. */
  const KK = {
    querer: ['e', 'ie', 'QUIE-ro, QUIE-res, QUIE-re, QUIE-ren … maar wij: que-RE-mos.'],
    preferir: ['e', 'ie', 'pre-FIE-ro, pre-FIE-res, pre-FIE-re, pre-FIE-ren … maar wij: pre-fe-RI-mos.'],
    pensar: ['e', 'ie', 'PIEN-so, PIEN-sas, PIEN-sa, PIEN-san … maar wij: pen-SA-mos.'],
    empezar: ['e', 'ie', 'em-PIE-zo, em-PIE-zas, em-PIE-za, em-PIE-zan … maar wij: em-pe-ZA-mos.'],
    recomendar: ['e', 'ie', 're-co-MIEN-do, re-co-MIEN-das, re-co-MIEN-da, re-co-MIEN-dan … maar wij: re-co-men-DA-mos.'],
    entender: ['e', 'ie', 'en-TIEN-do, en-TIEN-des, en-TIEN-de, en-TIEN-den … maar wij: en-ten-DE-mos.'],
    cerrar: ['e', 'ie', 'CIE-rro, CIE-rras, CIE-rra, CIE-rran … maar wij: ce-RRA-mos.'],
    poder: ['o', 'ue', 'PUE-do, PUE-des, PUE-de, PUE-den … maar wij: po-DE-mos.'],
    almorzar: ['o', 'ue', 'al-MUER-zo, al-MUER-zas, al-MUER-za, al-MUER-zan … maar wij: al-mor-ZA-mos.'],
    costar: ['o', 'ue', 'CUES-ta (één), CUES-tan (meer) … ¿Cuánto cuesta? ¿Cuánto cuestan?'],
    dormir: ['o', 'ue', 'DUER-mo, DUER-mes, DUER-me, DUER-men … maar wij: dor-MI-mos.'],
    volver: ['o', 'ue', 'VUEL-vo, VUEL-ves, VUEL-ve, VUEL-ven … maar wij: vol-VE-mos.'],
    encontrar: ['o', 'ue', 'en-CUEN-tro, en-CUEN-tras, en-CUEN-tra, en-CUEN-tran … maar wij: en-con-TRA-mos.'],
    jugar: ['u', 'ue', 'JUE-go, JUE-gas, JUE-ga, JUE-gan … maar wij: ju-GA-mos.'],
    pedir: ['e', 'i', 'PI-do, PI-des, PI-de, PI-den … maar wij: pe-DI-mos.'],
    servir: ['e', 'i', 'SIR-vo, SIR-ves, SIR-ve, SIR-ven … maar wij: ser-VI-mos.'],
    repetir: ['e', 'i', 're-PI-to, re-PI-tes, re-PI-te, re-PI-ten … maar wij: re-pe-TI-mos.']
  };
  const KK_GROEP = {
    'e>ie': 'De <b>e</b> krijgt een i ervóór: <b>ie</b> (klinkt als «jè»).',
    'o>ue': 'De <b>o</b> wordt <b>ue</b> (klinkt als «wè»).',
    'u>ue': 'De <b>u</b> wordt <b>ue</b>, net als bij o → ue.',
    'e>i': 'De <b>e</b> wordt een korte <b>i</b>. Niet verwarren met poder (o → ue): <i>pide</i> ↔ <i>puede</i>.'
  };
  /** 🃏 klinkerkaart (html) voor één werkwoord of een lijst; '' als het geen stamwisselaar uit de lijst is. */
  S.klinkerKaart = function (verbs) {
    return [].concat(verbs).filter(v => KK[v]).map(v => {
      const [van, naar, vers] = KK[v];
      return '<span class="kk-t">🃏 Klinkerkaart: ' + v + ' · ' + van + ' → ' + naar + '</span>' +
        '<span class="kk-v">🥁 ' + vers + '</span>' +
        '<span class="kk-n">' + KK_GROEP[van + '>' + naar] + ' Klap op de hoofdletters: daar ligt de klemtoon, en alleen dáár verandert de klinker. Nosotros heeft de klemtoon achteraan en blijft gewoon.</span>';
    }).join('<br>');
  };
  S.klinkerKaart.list = Object.keys(KK);
  /** 🎯 gerichte tips voor een stamwisselaar bij het juiste antwoord ok (bv. pedir, 'piden'). */
  const BASE_FORMS = { pedir: ['ped', 'i'], servir: ['serv', 'i'], repetir: ['repet', 'i'], poder: ['pod', 'e'], volver: ['volv', 'e'], dormir: ['dorm', 'i'], querer: ['quer', 'e'], preferir: ['prefer', 'i'], entender: ['entend', 'e'] };
  S.stemFb = function (verb, ok) {
    if (!KK[verb] || !ok) return [];
    const out = [], [van, naar] = KK[verb], okb = S.check.bare(S.check.norm(ok)), n = /n$/.test(okb), forms = [0, 1, 2, 3, 4].map(q => (S.conj.alternatives(verb, 'pres', q) || [])[0]).filter(Boolean);
    // pedir ↔ poder: allebei met p, allebei veel gebruikt
    if (verb === 'pedir') out.push({ has: ['puedo', 'puedes', 'puede', 'pueden', 'podemos'], tip: '<b>Pueden</b> is van <b>poder</b> (kunnen). Bestellen is <b>pedir</b>: e → <b>i</b>, dus <b>' + ok + '</b>. 🧠 Kijk naar de klinker van de infinitief: p<b>e</b>dir heeft een e, en een e wordt nooit ue.' });
    if (verb === 'poder') out.push({ has: ['pido', 'pides', 'pide', 'piden', 'pedimos'], tip: '<b>Pide(n)</b> is van <b>pedir</b> (bestellen). Kunnen is <b>poder</b>: o → <b>ue</b>, dus <b>' + ok + '</b>. 🧠 Kijk naar de klinker van de infinitief: p<b>o</b>der heeft een o, en een o wordt altijd ue.' });
    // -a / -an aan het eind bij -er/-ir (sirva, pida, pueda): dat is de subjuntivo
    if (/(er|ir)$/.test(verb)) {
      const st = ok.replace(/(o|es|e|emos|imos|en)$/, '');
      out.push({ has: [st + 'a', st + 'an', st + 'as'].map(x => S.check.bare(x)), tip: 'Een <b>-a</b> op het eind (<i>' + st + 'a</i>) is de subjuntivo («dat hij …»). In een gewone zin eindigt een -er/-ir-werkwoord op <b>-e</b>: <b>' + ok + '</b>.' });
    }
    // stam niet veranderd (peden, serve, poden)
    const b = BASE_FORMS[verb];
    if (b && naar !== van) {
      const plain = ['o', b[1] === 'i' ? 'es' : 'es', 'e', 'en'].map(e => b[0] + e);
      out.push({ has: plain, not: forms.map(f => S.check.bare(f)), tip: '<b>' + verb + '</b> is een stamwisselaar: ' + van + ' → <b>' + naar + '</b> (behalve bij nosotros): <b>' + ok + '</b>.' });
    }
    // nosotros mét klinkerwissel (quieremos, puedemos, pidimos): nosotros staat buiten de laars
    if (forms[3] && forms[0] && okb === S.check.bare(forms[3])) out.push({ has: S.check.bare(forms[0].replace(/o$/, '') + forms[3].slice(-4)), tip: 'Bij <b>nosotros</b> blijft de stam gewoon: <b>' + forms[3] + '</b>. 🥁 ' + KK[verb][2].split('…')[1].trim() });
    // usted ↔ ustedes: -n
    if (forms[2] && forms[4]) {
      if (n) out.push({ has: S.check.bare(forms[2]), not: S.check.bare(forms[4]), tip: 'Meer personen (ellos, ellas, <b>ustedes</b>) → de vorm eindigt op <b>-n</b>: <b>' + forms[4] + '</b>. Usted (één persoon) heeft géén -n: ' + forms[2] + '.' });
      else if (okb === S.check.bare(forms[2])) out.push({ has: S.check.bare(forms[4]), tip: 'Eén persoon (él, ella, <b>usted</b>) → géén -n: <b>' + forms[2] + '</b>. De -n hoort bij ustedes/ellos (meer personen): ' + forms[4] + '.' });
    }
    return out;
  };

  /* 👢 geheugensteun bovenaan a1-07: versjes + kaartjes */
  {
    const row = v => { const [van, naar, vers] = KK[v]; return [v, van + ' → ' + naar, vers]; };
    S.C.get('a1-07').grammar.unshift(
      { t: 'Geheugensteun: welke klinker verandert? (versjes)', es: 'PUE-do, PUE-des, PUE-de, PUE-den … po-DE-mos.',
        html: `<p>Een regel onthouden lukt, maar in het moment gaat het toch mis. Daarom nu via je <b>oor en ritme</b>: elk werkwoord heeft een <b>versje</b>. Zeg het hardop en <b>klap op de hoofdletters</b>. Daar ligt de klemtoon, en precies dáár verandert de klinker.</p>
<p><b>Drie soorten:</b></p>
<ul><li><b>e → ie</b> (klinkt als «jè»): <i>qu<b>ie</b>ro, pref<b>ie</b>ren, emp<b>ie</b>zan, recom<b>ie</b>ndo</i></li>
<li><b>o → ue</b> (klinkt als «wè»): <i>p<b>ue</b>do, p<b>ue</b>den, alm<b>ue</b>rzo, c<b>ue</b>sta</i></li>
<li><b>e → i</b>: <i>p<b>i</b>do, p<b>i</b>den, s<b>i</b>rve</i></li></ul>
<p>🧠 <b>Kijk naar de klinker van de infinitief.</b> Een <b>o</b> kan alleen <b>ue</b> worden (p<b>o</b>der → p<b>ue</b>den). Een <b>e</b> wordt <b>ie</b> of <b>i</b>, nooit ue. Daarom is «bestellen» nooit <s>pueden</s>: p<b>e</b>dir → <b>piden</b>.</p>
<p>🎵 <b>Het einde van het versje</b> is altijd «maar wij: …». Bij nosotros schuift de klemtoon naar achteren (po-DE-mos), dus blijft de stam gewoon.</p>
<p>🃏 Maak je een fout, dan krijg je het <b>klinkerkaartje</b> van dat werkwoord te zien. Zeg het versje dan één keer hardop.</p>
<p>⚠️ Uitzondering: <b>jugar</b> gaat van <b>u → ue</b> (<i>juego, juegan</i>), het enige werkwoord met een u. Reden: jugar kwam van het oude jogar, en die o-klank leeft voort in ue.</p>`,
        table: [['werkwoord', 'klinker', 'versje (klap op de hoofdletters)']].concat(['querer', 'preferir', 'empezar', 'recomendar', 'poder', 'almorzar', 'pedir', 'servir', 'jugar'].map(row)),
        sum: 'e → ie · o → ue · e → i · nosotros blijft gewoon' }
    );
  }
  const DICT_S = '🎧 Schrijf de hele zin · let op de klank van de stam';
  const STEM19_FB = STEM_FB.concat([
    { has: ['prefera', 'preferan', 'preferen', 'prefere', 'prefiren'], tip: '<b>Preferir</b>: e → <b>ie</b> bij ustedes, en een -ir-werkwoord eindigt op <b>-en</b>: <b>prefieren</b>. 🥁 pre-FIE-ren.' },
    { has: ['recomiendas', 'recomienda'], not: ['usted recomienda'], tip: 'Yo → <b>-o</b>: <b>recomiendo</b>. (Recomiendas is tú, recomienda is usted/hij/zij.) 🥁 re-co-MIEN-do.' },
    { has: ['empenzan', 'empensan', 'empiesan', 'empizan', 'empiezen'], tip: 'Empezar: <b>em-PIE-zan</b>. De stam is <b>empez-</b>, met een z en zonder n; de e wordt <b>ie</b>: emp<b>ie</b>zan.' },
    { has: ['pueden', 'puede'], tip: S.stemFb('pedir', 'piden')[0].tip },
    { has: ['sirva', 'sirvan', 'serva', 'servan', 'serven', 'serve'], tip: '<b>Servir</b>: e → <b>i</b>, en een -ir-werkwoord eindigt op <b>-e(n)</b>: <b>sirven</b>, <b>sirve</b>. 🥁 SIR-ven.' },
    { has: ['peden', 'pede', 'pida', 'pidan'], tip: '<b>Pedir</b>: e → <b>i</b>, en eindigt op <b>-e(n)</b>: <b>pide</b>, <b>piden</b>. 🥁 PI-den.' }
  ]);
  const KKp = S.klinkerKaart;
  X('a1-07', {
    ex: [
      // 🎧 dictee met hele zinnen: de klank van de stam horen en schrijven
      { t: 'dict', s: 'Ustedes prefieren té o café.', nl: 'Jullie hebben liever thee of koffie.', h: DICT_S, x: 'pre-FIE-ren: e → ie, ustedes → -n.', fb: STEM19_FB, card: KKp('preferir'), noTypo: true, tag: 'stem-change' },
      { t: 'dict', s: 'Yo te recomiendo los tacos.', nl: 'Ik raad je de taco’s aan.', h: DICT_S, x: 're-co-MIEN-do: e → ie, yo → -o.', fb: STEM19_FB, card: KKp('recomendar'), noTypo: true, tag: 'stem-change' },
      { t: 'dict', s: 'Ellos empiezan a las ocho.', nl: 'Zij beginnen om acht uur.', h: DICT_S, x: 'em-PIE-zan: e → ie.', fb: STEM19_FB, card: KKp('empezar'), noTypo: true, tag: 'stem-change' },
      { t: 'dict', s: 'Ella pide una cerveza.', nl: 'Zij bestelt een biertje.', h: DICT_S, x: 'PI-de: e → i.', fb: STEM19_FB, card: KKp('pedir'), noTypo: true, tag: 'stem-change' },
      { t: 'dict', s: 'Ellos piden agua y sirven café.', nl: 'Zij bestellen water en serveren koffie.', h: DICT_S, x: 'PI-den en SIR-ven: allebei e → i.', fb: STEM19_FB, card: KKp(['pedir', 'servir']), noTypo: true, tag: 'stem-change' },
      { t: 'dict', s: 'No puedo comer picante.', nl: 'Ik kan niet pittig eten.', h: DICT_S, x: 'PUE-do: o → ue.', fb: STEM19_FB, card: KKp('poder'), noTypo: true, tag: 'stem-change' }
    ],
    say: [['Ustedes prefieren té o café.', 'Jullie hebben liever thee of koffie.'], ['Yo te recomiendo los tacos.', 'Ik raad je de taco’s aan.'], ['Ellos empiezan a las ocho.', 'Zij beginnen om acht uur.'], ['Ella pide una cerveza.', 'Zij bestelt een biertje.'], ['Ellos piden agua y sirven café.', 'Zij bestellen water en serveren koffie.']]
  });

  /* 🍽 pedir / servir (e → i) en poder (o → ue): persoon al in de zin + minimaal paar */
  const USTED_N = 'Let op de <b>-n</b>: usted (één persoon) → zonder -n; ustedes / ellos (meer personen) → mét -n.';
  const P = (s, verb, a, nl, x) => ({ t: 'cloze', s, h: verb, a: [a], nl, x: x || USTED_N.replace(/<[^>]+>/g, ''), fb: S.stemFb(verb, a), card: KKp(verb), tag: 'conj' });
  S.C.get('a1-07').grammar.splice(1, 0,
    { t: 'Minimaal paar: pedir of poder?', es: 'Ellos piden agua. · Ellos pueden venir.',
      html: `<p><b>pedir</b> (bestellen, vragen om) en <b>poder</b> (kunnen) beginnen allebei met <b>p</b> en lijken op elkaar. Kijk naar de <b>klinker van de infinitief</b>:</p>
<ul><li>p<b>e</b>dir → e → <b>i</b>: <i>pido, pide, <b>piden</b></i></li><li>p<b>o</b>der → o → <b>ue</b>: <i>puedo, puede, <b>pueden</b></i></li></ul>
<p>🧠 <b>e blijft dun (i), o wordt rond (ue).</b> En let op de <b>-n</b>: <i>usted pide</i> (één) ↔ <i>ustedes piden</i> (meer).</p>
<p><b>servir</b> (serveren) gaat net als pedir: <i>sirvo, sirve, sirven</i>. Een <b>-a</b> op het eind (<s>sirva</s>, <s>pida</s>) hoort hier niet: dat is een andere wijs (subjuntivo).</p>`,
      table: [['wie', 'pedir (e → i)', 'poder (o → ue)', 'servir (e → i)'], ['yo', 'pido', 'puedo', 'sirvo'], ['usted / él / ella', 'pide', 'puede', 'sirve'], ['nosotros', 'pedimos', 'podemos', 'servimos'], ['ustedes / ellos', 'piden', 'pueden', 'sirven']],
      sum: 'pedir → pide(n) · poder → puede(n) · servir → sirve(n)' }
  );
  X('a1-07', {
    ex: [
      P('Usted ___ una sopa.', 'pedir', 'pide', 'U bestelt een soep.'),
      P('Ustedes ___ una sopa.', 'pedir', 'piden', 'Jullie bestellen een soep.'),
      P('Yo siempre ___ la cuenta.', 'pedir', 'pido', 'Ik vraag altijd om de rekening.', 'Yo → -o: pido. e → i.'),
      P('Nosotros ___ tacos para todos.', 'pedir', 'pedimos', 'Wij bestellen taco’s voor iedereen.', 'Nosotros blijft gewoon: pedimos.'),
      P('Ella ___ venir.', 'poder', 'puede', 'Zij kan komen.'),
      P('Ellos ___ venir.', 'poder', 'pueden', 'Zij kunnen komen.'),
      P('Yo no ___ comer picante.', 'poder', 'puedo', 'Ik kan niet pittig eten.', 'Yo → -o: puedo. o → ue.'),
      P('Nosotros ___ pagar con tarjeta.', 'poder', 'podemos', 'Wij kunnen met de kaart betalen.', 'Nosotros blijft gewoon: podemos.'),
      P('El restaurante ___ café.', 'servir', 'sirve', 'Het restaurant serveert koffie.', 'Het restaurant = één → sirve, zonder -n. e → i.'),
      P('Los meseros ___ la comida.', 'servir', 'sirven', 'De obers serveren het eten.'),
      P('Yo ___ el agua.', 'servir', 'sirvo', 'Ik schenk het water in.', 'Yo → -o: sirvo. e → i.'),
      P('Nosotros ___ la cena a las ocho.', 'servir', 'servimos', 'Wij serveren het diner om acht uur.', 'Nosotros blijft gewoon: servimos.'),
      // minimaal paar: pedir ↔ poder
      { t: 'cloze', s: 'Ellos ___ agua.', h: 'bestellen', a: ['piden'], o: ['piden', 'pueden'], nl: 'Zij bestellen water.', x: 'Bestellen = pedir: e → i → piden.', fb: S.stemFb('pedir', 'piden'), card: KKp(['pedir', 'poder']), tag: 'conj' },
      { t: 'cloze', s: 'Ellos ___ venir.', h: 'kunnen', a: ['pueden'], o: ['pueden', 'piden'], nl: 'Zij kunnen komen.', x: 'Kunnen = poder: o → ue → pueden.', fb: S.stemFb('poder', 'pueden'), card: KKp(['poder', 'pedir']), tag: 'conj' },
      { t: 'cloze', s: 'Usted ___ un café.', h: 'bestellen', a: ['pide'], o: ['pide', 'puede', 'piden'], nl: 'U bestelt een koffie.', x: 'pedir, usted (één) → pide.', fb: S.stemFb('pedir', 'pide'), card: KKp('pedir'), tag: 'conj' },
      { t: 'cloze', s: 'Usted no ___ fumar aquí.', h: 'kunnen', a: ['puede'], o: ['puede', 'pide', 'pueden'], nl: 'U mag hier niet roken.', x: 'poder, usted (één) → puede.', fb: S.stemFb('poder', 'puede'), card: KKp('poder'), tag: 'conj' }
    ],
    say: [['Usted pide una sopa.', 'U bestelt een soep.'], ['Ustedes piden una sopa.', 'Jullie bestellen een soep.'], ['Ella puede venir.', 'Zij kan komen.'], ['Ellos pueden venir.', 'Zij kunnen komen.'], ['El restaurante sirve café.', 'Het restaurant serveert koffie.']]
  });
  // bestaande stamwisselaar-oefeningen: klinkerkaart na een fout + de nieuwe tips
  ['a1-07', 'a1-05', 'a1-06', 'a1-08'].forEach(id => S.C.get(id).ex.forEach(e => {
    if (e.tag !== 'stem-change' || e.card) return;
    const v = String(e.h || '').split(/[ ,]/)[0];
    if (KK[v]) e.card = KKp(v);
  }));
  { const e = find('a1-07', 'Zij beginnen om acht uur.', 'tr'); e.card = KKp('empezar'); e.fb = STEM19_FB.slice(STEM_FB.length).concat(e.fb || []); }
  { const e = find('a1-07', '¿Ustedes ___ té o café?', 'cloze'); e.fb = STEM19_FB.slice(STEM_FB.length, STEM_FB.length + 1).concat(S.stemFb('preferir', 'prefieren'), e.fb || []); }
  { const e = find('a1-07', 'Te ___ los tacos al pastor.', 'cloze'); e.fb = STEM19_FB.slice(STEM_FB.length + 1, STEM_FB.length + 2).concat(e.fb || []); }

  /* ❤️ gustar: gusta/gustan hoort bij WAT je leuk vindt */
  const GUS_CARD = '<span class="kk-t">🃏 gusta of gustan? Kijk naar WAT.</span><span class="kk-v">Me gusta <b>la película</b> (één) · Me gustan <b>las películas</b> (meer).</span><span class="kk-n">Gusta/gustan hoort bij <b>wat</b> je leuk vindt, niet bij wie. Wie het leuk vindt zit in het woordje ervoor: me · te · le · nos · <b>les</b> (nooit los/las).</span>';
  const GUS19_FB = [
    { has: ['gusta las', 'gusta los', 'encanta las', 'encanta los'], tip: 'Kijk naar <b>wat</b> je leuk vindt: <i>las películas, los perros</i> = meer dingen → <b>gustan / encantan</b>. Hoeveel mensen het leuk vinden maakt niet uit.' },
    { has: ['gustan la', 'gustan el', 'encantan la', 'encantan el', 'gustan cocinar', 'encantan cocinar'], tip: 'Kijk naar <b>wat</b> je leuk vindt: één ding of een infinitief → <b>gusta / encanta</b>, ook als het om veel mensen gaat: <i>A mis padres les <b>gusta</b> el perro.</i>' },
    { has: ['los gusta', 'los gustan', 'las gusta', 'las gustan', 'los encanta', 'los encantan'], tip: 'Wie het leuk vindt (meer personen) is <b>les</b>, nooit los/las: <i>A mis padres <b>les</b> gustan los perros.</i>' },
    { has: ['me gusto', 'me gustas'], tip: '<b>Gusto</b> betekent «ik beval». Het ding bevalt jou: <b>me gusta</b> (één) of <b>me gustan</b> (meer).' }
  ];
  {
    const g = S.C.get('a1-06').grammar[0];
    g.html += `
<p>🃏 <b>Ezelsbrug: gusta/gustan hoort bij WAT je leuk vindt, niet bij wie.</b> Wijs in gedachten naar het ding: één film → gust<b>a</b>, meer films → gust<b>an</b>. Of het nu één persoon of tien personen zijn die het leuk vinden, dat zie je alleen aan <i>me/te/le/nos/les</i>.</p>
<div class="table-wrap"><table class="gtable"><tr><th>één ding</th><th>meer dingen</th></tr><tr><td>Me <b>gusta</b> la película.</td><td>Me <b>gustan</b> las películas.</td></tr><tr><td>A mis padres les <b>gusta</b> el perro.</td><td>A mis padres les <b>gustan</b> los perros.</td></tr><tr><td>Nos <b>gusta</b> el café.</td><td>Nos <b>gustan</b> los museos.</td></tr></table></div>`;
  }
  const G = (nl, a, x) => ({ t: 'tr', nl, a, x, fb: GUS19_FB.concat(GUS17_FB.slice(0, 1)), card: GUS_CARD, tag: 'gustar' });
  X('a1-06', {
    ex: [
      G('Ik vind de film leuk.', ['Me gusta la película.', 'A mí me gusta la película.'], 'Eén film → gusta.'),
      G('Ik vind de films leuk.', ['Me gustan las películas.', 'A mí me gustan las películas.'], 'Meer films → gustan. Alleen het getal is veranderd.'),
      G('Mijn ouders houden van de hond.', ['A mis padres les gusta el perro.', 'A mis papás les gusta el perro.'], 'Eén hond → gusta, ook al zijn het twee ouders.'),
      G('Mijn ouders houden van honden.', ['A mis padres les gustan los perros.', 'A mis papás les gustan los perros.'], 'Meer honden → gustan. A mis padres → les.'),
      G('Zij is dol op Mexicaans eten.', ['Le encanta la comida mexicana.', 'A ella le encanta la comida mexicana.'], 'Eén ding (la comida) → encanta.'),
      G('Zij is dol op taco’s.', ['Le encantan los tacos.', 'A ella le encantan los tacos.'], 'Meer taco’s → encantan.'),
      G('Wij houden van koffie.', ['Nos gusta el café.', 'A nosotros nos gusta el café.', 'A nosotras nos gusta el café.'], 'Eén ding → gusta. Wij → nos.'),
      G('Wij houden van musea.', ['Nos gustan los museos.', 'A nosotros nos gustan los museos.', 'A nosotras nos gustan los museos.'], 'Meer musea → gustan. Wij → nos.')
    ],
    say: [['Me gusta la película.', 'Ik vind de film leuk.'], ['Me gustan las películas.', 'Ik vind de films leuk.'], ['A mis padres les gustan los perros.', 'Mijn ouders houden van honden.'], ['A nosotros nos gusta el café.', 'Wij houden van koffie.']]
  });
  [['x|a1-06|1', 1], ['x|a1-06|5', 5], ['x|a1-06|12', 12]].forEach(([, i]) => { const e = S.C.get('a1-06').ex[i]; e.card = GUS_CARD; e.fb = (e.fb || []).concat(GUS19_FB); });

  /* 🪥 wederkerend: wie ↔ me/te/se/nos koppelen */
  const REF_CARD = '<span class="kk-t">🃏 Koppelkaart: wie → welk woordje?</span><span class="kk-v">yo → <b>me</b> · tú → <b>te</b> · él / ella / usted → <b>se</b> · nosotros → <b>nos</b> · ellos / ustedes → <b>se</b></span><span class="kk-n">🧠 Kijk naar de uitgang van het werkwoord: -o → me (me levant<b>o</b>) · -as/-es → te (te acuest<b>as</b>) · -a/-e → se · -amos → nos · -an/-en → se.</span>';
  const WHO = { me: 'yo (uitgang -o)', te: 'tú (uitgang -as/-es)', se: 'él / ella / usted / ellos / ustedes', nos: 'nosotros (uitgang -amos)' };
  const R = (s, a, nl) => ({ t: 'cloze', s, h: 'me / te / se / nos', a: [a], nl, x: WHO[a] + ' → ' + a + '.', card: REF_CARD, tag: 'reflexive',
    fb: [{ has: ['me', 'te', 'se', 'nos', 'le', 'lo', 'la'].filter(w => w !== a), tip: 'Wie doet het? ' + WHO[a] + ' → <b>' + a + '</b>.' }, { has: ['levanto', 'acuestas', 'bana', 'acostamos', 'levanta', 'duchas', 'despiertan'], tip: 'Het werkwoord staat er al. In het gat hoort alleen het woordje: <b>' + a + '</b>.' }] });
  X('a1-08', {
    ex: [
      { t: 'match', p: [['yo', 'me'], ['tú', 'te'], ['nosotros', 'nos'], ['él / ella / usted', 'se']], nog: true, x: 'yo → me · tú → te · nosotros → nos · él/ella/usted → se.', tag: 'reflexive' },
      { t: 'match', p: [['yo', 'me levanto'], ['tú', 'te levantas'], ['usted', 'se levanta'], ['nosotros', 'nos levantamos'], ['ustedes', 'se levantan']], nog: true, x: 'Het woordje en de uitgang horen bij elkaar: me … -o · te … -as · se … -a · nos … -amos · se … -an.', tag: 'reflexive' },
      R('¿A qué hora ___ acuestas tú?', 'te', 'Hoe laat ga jij naar bed?'),
      R('Yo ___ levanto a las seis.', 'me', 'Ik sta om zes uur op.'),
      R('Ella ___ baña por la noche.', 'se', 'Zij neemt ’s avonds een bad.'),
      R('Nosotros ___ acostamos tarde.', 'nos', 'Wij gaan laat naar bed.'),
      R('¿Usted ___ levanta temprano?', 'se', 'Staat u vroeg op?'),
      R('¿Tú ___ duchas por la mañana?', 'te', 'Douche jij ’s ochtends?'),
      R('¿A qué hora ___ despiertan ustedes?', 'se', 'Hoe laat worden jullie wakker?'),
      R('¿___ levantas temprano los lunes?', 'te', 'Sta je op maandag vroeg op?')
    ],
    say: [['¿A qué hora te acuestas tú?', 'Hoe laat ga jij naar bed?'], ['Yo me levanto a las seis.', 'Ik sta om zes uur op.'], ['¿Usted se levanta temprano?', 'Staat u vroeg op?'], ['Nosotros nos acostamos tarde.', 'Wij gaan laat naar bed.']]
  });
  [24, 1].forEach(i => { S.C.get('a1-08').ex[i].card = REF_CARD; });

  /* ✍️ accenten die de betekenis veranderen: sí/si, está/esta, más/mas */
  const ACC = {
    si: 'Ja = <b>sí</b>, mét accent. Zonder accent is <b>si</b> = «als». Je hoort het verschil niet; het accent laat zien welk woord het is.',
    esta: '<b>Está</b> (met accent) = «is» (van estar): <i>El banco está aquí.</i> <b>Esta</b> (zonder) = «deze»: <i>esta semana</i>. Je hoort het verschil: es-<b>TÁ</b> ↔ <b>ES</b>-ta.',
    mas: 'Meer = <b>más</b>, mét accent. <i>Mas</i> zonder accent is een ouderwets woord voor «maar»; nu zeg je <i>pero</i>.'
  };
  const A = (s, a, h, nl, k, x) => ({ t: 'cloze', s, h, a: [a], nl, x, strict: true, fb: [{ has: k, tip: ACC[k] }] });
  X('a1-04', {
    grammar: [
      { t: 'Accenten die de betekenis veranderen: sí/si, está/esta, más/mas', es: 'Sí, el banco está aquí. Esta semana trabajo más.',
        html: `<p>Deze woorden bestaan twee keer: <b>met</b> en <b>zonder</b> accent, en dan betekenen ze iets anders. Bij typen telt het accent hier dus wél.</p>
<p>🧠 <b>Ezelsbrug:</b> «ja» en «meer» zijn stellige woorden en krijgen een streepje: <b>sí</b>, <b>más</b>. Bij <b>está</b> hoor je het: de klemtoon ligt achteraan (es-<b>TÁ</b>), bij <b>esta</b> (deze) vooraan (<b>ES</b>-ta).</p>
<p>⚠️ Uitzondering: woorden van één lettergreep krijgen normaal géén accent (sol, mar, fue). <b>Sí</b> en <b>más</b> wél. Reden: het accent onderscheidt twee woorden die hetzelfde klinken (sí ↔ si, más ↔ mas).</p>`,
        table: [['met accent', 'zonder accent', 'voorbeeld'], ['sí = ja', 'si = als', '¿Quieres tacos? —Sí, me gustan. · Si quieres, vamos.'], ['está = is (estar)', 'esta = deze', 'El banco está aquí. · Esta semana trabajo mucho.'], ['más = meer', 'mas = maar (ouderwets)', 'Quiero más agua.']],
        sum: 'sí (ja) / si (als) · está (is) / esta (deze) · más (meer)' }
    ],
    ex: [
      A('¿Quieres tacos? —___, me gustan.', 'Sí', 'sí of si?', 'Wil je taco’s? —Ja, ik hou ervan.', 'si', 'Ja = sí, met accent.'),
      A('___ quieres, vamos.', 'Si', 'sí of si?', 'Als je wilt, gaan we.', 'si', 'Als = si, zonder accent.'),
      A('El banco ___ aquí.', 'está', 'está of esta?', 'De bank is hier.', 'esta', 'Is (estar) = está, met accent.'),
      A('___ semana trabajo mucho.', 'Esta', 'está of esta?', 'Deze week werk ik veel.', 'esta', 'Deze = esta, zonder accent.'),
      A('Quiero ___ agua.', 'más', 'más of mas?', 'Ik wil meer water.', 'mas', 'Meer = más, met accent.'),
      A('¿Dónde ___ la parada de bus?', 'está', 'está of esta?', 'Waar is de bushalte?', 'esta', 'Waar is… = ¿Dónde está…?, met accent.'),
      A('___ calle es muy bonita.', 'Esta', 'está of esta?', 'Deze straat is heel mooi.', 'esta', 'Deze = esta, zonder accent.'),
      A('¿Vas al museo? —___, voy con Ana.', 'Sí', 'sí of si?', 'Ga je naar het museum? —Ja, ik ga met Ana.', 'si', 'Ja = sí, met accent.')
    ],
    say: [['¿Quieres tacos? —Sí, me gustan.', 'Wil je taco’s? —Ja, ik hou ervan.'], ['Si quieres, vamos.', 'Als je wilt, gaan we.'], ['El banco está aquí.', 'De bank is hier.'], ['Esta semana trabajo mucho.', 'Deze week werk ik veel.'], ['Quiero más agua.', 'Ik wil meer water.']]
  });

  /* ---------- Lupe-rapport 22 dec, vijftiende ronde: eerst denken, dan typen ----------
     Nieuw in de lessen: 👆 een stap vóór het antwoord (preStep in js/lesson.js). LET OP: die stap is op 2027-01-02 weer weggehaald
     (Mark: dubbel werk, je antwoord laat het al zien); pre/mark leveren nu alleen de 💡-uitleg in de feedback (js/gen.js preWhy):
       pre  = eerst de reden kiezen (bv. «p-e-dir: e → i»), mark = eerst in de zin het woord aantikken dat beslist.
     stamwisselaars → beslisregel-kaart «welke klinker staat er in de stam: e of o?» met de laars-tekeningen van pedir/poder/preferir;
       bij de bestaande en 7 nieuwe invulzinnen (veel usted/ustedes-vragen) eerst de reden kiezen, dan pas typen;
     gustar → ezelsbrug «de -n van gustan staat voor de -s van las/los» + eerst het lidwoord achter het gat aantikken;
     klokkijken → 5 dicteezinnen waarin Es la / Son las als vast blok met het uur meeverandert;
     bijvoeglijk naamwoord bij eten/drinken → eerst het zelfstandig naamwoord aantikken (el/la), dan -o of -a typen; picante als uitzondering;
     un agua (uitzondering mét reden) + bestelzinnen met «Sí,» waarin het accent telt. */
  const RW22 = { v: '1.139.0', date: '2026-12-22T12:00:00Z' };
  S.reworked = S.reworked.concat([
    Object.assign({ tag: 'stem-change', unit: 'a1-07', what: 'ANDERE AANPAK stamwisselaars: beslisregel-kaart «welke klinker staat er in de stam: e of o?» (pedir e → i, poder o → ue, preferir/recomendar e → ie) met laars-tekeningen; bij 12 invulzinnen eerst de reden kiezen en pas daarna typen' }, RW22),
    Object.assign({ ids: ['x|a1-07|2', 'x|a1-07|3', 'x|a1-07|4', 'x|a1-07|15', 'x|a1-07|22'], what: 'eerst de reden kiezen (welke klinker in de stam) en dan pas typen' }, RW22),
    Object.assign({ tag: 'gustar', unit: 'a1-06', what: 'ANDERE AANPAK gustar: ezelsbrug «de -n van gustan staat voor de -s van las/los» + eerst het lidwoord achter het gat aantikken, dan pas antwoorden (6 nieuwe invulzinnen)' }, RW22),
    Object.assign({ ids: ['x|a1-06|1'], what: 'eerst het lidwoord achter het gat aantikken' }, RW22),
    Object.assign({ tag: 'time', unit: 'a1-05', what: 'ANDERE AANPAK Es/Son: 5 dicteezinnen waarin alleen het uur verandert, zodat Es la / Son las als vast blok met het uur meekomt; kaartje na een fout' }, RW22),
    Object.assign({ ids: ['x|a1-05|7', 'x|a1-05|25'], what: 'kaartje «Es la / Son las: één blok met het uur» na een fout' }, RW22),
    Object.assign({ tag: 'adj-agree', unit: 'a1-07', what: 'ANDERE AANPAK geslacht bij eten en drinken: eerst het zelfstandig naamwoord aantikken (la salsa, una cerveza), dan -o of -a typen; 6 invulzinnen, picante als uitzondering' }, RW22),
    Object.assign({ tag: 'gender', unit: 'a1-07', what: 'uitleg un agua / el agua (vrouwelijk, maar un/el; uitzondering mét reden) + invulzin «Sí, un agua»' }, RW22),
    Object.assign({ ids: ['w|a1-06|46'], what: 'bestelzinnen met «Sí,» waarin het accent telt' }, RW22)
  ]);

  /* 👢 stamwisselaars: welke klinker staat er in de stam? Eerst de reden, dan typen. */
  const STAM = { pedir: ['p<b>e</b>dir', 'e', 'i'], servir: ['s<b>e</b>rvir', 'e', 'i'], poder: ['p<b>o</b>der', 'o', 'ue'], preferir: ['pref<b>e</b>rir', 'e', 'ie'], recomendar: ['recom<b>e</b>ndar', 'e', 'ie'], querer: ['qu<b>e</b>rer', 'e', 'ie'] };
  const R_I = 'een e → wordt i', R_UE = 'een o → wordt ue', R_IE = 'een e → wordt ie', R_NOS = 'nosotros: buiten de laars, de stam blijft gewoon';
  /** pre-stap voor een stamwisselaar: kies eerst de reden. nos = het is nosotros (geen wissel). */
  const STAMPRE = (verb, nos) => {
    const [sy, van, naar] = STAM[verb], plain = sy.replace(/<[^>]+>/g, '');
    const good = nos ? R_NOS : naar === 'i' ? R_I : naar === 'ue' ? R_UE : R_IE;
    const wrong = [R_I, R_UE, R_IE, R_NOS].filter(r => r !== good && !(nos ? false : r === R_NOS)).slice(0, nos ? 2 : 2);
    const why = r => r === R_NOS ? 'Het is geen nosotros: de vorm staat ín de laars, dus de klinker verandert wél.'
      : nos ? 'Bij <b>nosotros</b> verandert er niets: die staat buiten de laars (' + plain.replace(/(ar|er|ir)$/, '') + '-imos/-emos/-amos).'
      : r === R_UE ? '<b>' + plain + '</b> heeft een <b>' + van + '</b> in de stam (' + sy + '). Alleen een <b>o</b> wordt ue (p<b>o</b>der → puede).'
      : van === 'o' ? '<b>' + plain + '</b> heeft een <b>o</b> in de stam (' + sy + '), en een o wordt altijd <b>ue</b>.'
      : r === R_I ? 'Allebei een e, maar <b>' + plain + '</b> hoort bij de ie-groep (net als querer, preferir, recomendar). De i-groep is klein: <b>pedir, servir, repetir</b>.'
      : 'Allebei een e, maar <b>' + plain + '</b> hoort bij de kleine i-groep: <b>pedir, servir, repetir</b> → p<b>i</b>de.';
    return { q: 'Welke klinker staat er in de stam van ' + plain + ': e of o? En wat wordt hij?', o: [good].concat(wrong), no: wrong.map(why),
      ok: nos ? 'Nosotros staat buiten de laars: de stam blijft <b>' + plain.replace(/(ar|er|ir)$/, '') + '-</b>. Typ nu de vorm.' : sy + ': ' + van + ' → <b>' + naar + '</b>. Typ nu de vorm.' };
  };
  S.C.get('a1-07').grammar.unshift(
    { t: 'Beslisregel: e of o in de stam? (pedir of poder)', es: 'pedir → pide · poder → puede · preferir → prefiere',
      html: `<p>Stel jezelf vóór het typen één vraag: <b>welke klinker staat er in de stam: e of o?</b> Kijk daarvoor naar de infinitief, niet naar wat je denkt te horen.</p>
<ul><li><b>o</b> → altijd <b>ue</b>: p<b>o</b>der → p<b>ue</b>de, p<b>ue</b>den. Een o wordt nooit i.</li>
<li><b>e</b> → meestal <b>ie</b>: pref<b>e</b>rir → pref<b>ie</b>ren, recom<b>e</b>ndar → recom<b>ie</b>ndo, qu<b>e</b>rer → qu<b>ie</b>ro.</li>
<li><b>e</b> → <b>i</b> in een klein groepje -ir-werkwoorden: p<b>e</b>dir → p<b>i</b>de, s<b>e</b>rvir → s<b>i</b>rve, rep<b>e</b>tir → rep<b>i</b>te.</li></ul>
<p>🧠 <b>pedir of poder?</b> Bestellen = p<b>e</b>dir: een <b>e</b>, dus nooit <s>pueden</s>. Kunnen = p<b>o</b>der: een <b>o</b>, dus nooit <s>pide</s>. Wie de klinker van de stam ziet, kan ze niet meer verwisselen.</p>
<p>💡 Stel jezelf die vraag in je hoofd en typ meteen. Gaat het fout, dan zie je in de uitleg welke klinker het was. En dan nog de laars: <b>nosotros</b> blijft altijd gewoon.</p>
${S.conj.laars([['pedir', 'i'], ['poder', 'ue'], ['preferir', 'ie']])}
<p>Let ook op de <b>-n</b>: <i>¿Usted pide…?</i> (één) ↔ <i>¿Ustedes piden…?</i> (meer). En een -ir-werkwoord eindigt op <b>-en</b>, niet <s>-an</s>: <b>prefieren</b>, niet <s>prefieran</s>.</p>`,
      table: [['klinker in de stam', 'wordt', 'voorbeelden'], ['o (poder)', 'ue', 'puedo, puede, pueden'], ['e (preferir, recomendar, querer)', 'ie', 'prefiero, recomienda, quieren'], ['e (pedir, servir, repetir)', 'i', 'pido, pide, sirven'], ['nosotros', 'niets', 'podemos, pedimos, preferimos']],
      sum: 'o → ue · e → ie · e → i (pedir, servir, repetir) · nosotros blijft gewoon' }
  );
  [['¿___ pagar con tarjeta?', 'poder'], ['Mi hermana siempre ___ pescado.', 'pedir'], ['¿Ustedes ___ té o café?', 'preferir'], ['Yo ___ el pollo con arroz.', 'pedir'], ['Te ___ los tacos al pastor.', 'recomendar']]
    .forEach(([k, v]) => S.C.get('a1-07').ex.filter(e => e.s === k && e.t === 'cloze' && !e.o).forEach(e => { e.pre = STAMPRE(v); }));
  const PF = { prefieran: 'Een -ir-werkwoord eindigt bij ustedes op <b>-en</b>: <b>prefieren</b>. <i>Prefieran</i> (met -an) is een andere wijs (subjuntivo).' };
  const SP = (s, verb, a, nl, nos, x) => ({ t: 'cloze', s, h: verb, a: [a], nl, x: x || STAMPRE(verb, nos).ok.replace(/<[^>]+>/g, '').replace(' Typ nu de vorm.', ''), pre: STAMPRE(verb, nos),
    fb: S.stemFb(verb, a).concat(verb === 'preferir' ? [{ has: ['prefieran', 'prefiera', 'preferan'], tip: PF.prefieran }] : []), card: KKp(verb), tag: 'stem-change' });
  X('a1-07', {
    ex: [
      SP('¿Qué ___ ustedes?', 'pedir', 'piden', 'Wat bestellen jullie?'),
      SP('¿___ ustedes pagar aquí?', 'poder', 'Pueden', 'Kunnen jullie hier betalen?'),
      SP('¿Usted ___ el pollo o el pescado?', 'preferir', 'prefiere', 'Heeft u liever de kip of de vis?'),
      SP('¿___ usted repetir, por favor?', 'poder', 'Puede', 'Kunt u dat herhalen, alstublieft?'),
      SP('¿Usted ___ la sopa del día?', 'pedir', 'pide', 'Bestelt u de soep van de dag?'),
      SP('¿Qué nos ___ usted?', 'recomendar', 'recomienda', 'Wat raadt u ons aan?'),
      SP('Nosotros ___ dos cervezas.', 'pedir', 'pedimos', 'Wij bestellen twee biertjes.', true)
    ],
    say: [['¿Qué piden ustedes?', 'Wat bestellen jullie?'], ['¿Pueden ustedes pagar aquí?', 'Kunnen jullie hier betalen?'], ['¿Usted prefiere el pollo o el pescado?', 'Heeft u liever de kip of de vis?'], ['¿Qué nos recomienda usted?', 'Wat raadt u ons aan?']]
  });

  /* ❤️ gustan: de -n van gustan staat voor de -s van las/los. Eerst het lidwoord aantikken. */
  const GUS22_CARD = '<span class="kk-t">🃏 Ezelsbrug: de -n van gustan = de -s van las/los</span><span class="kk-v">Me gusta<b>n</b> la<b>s</b> películas · Me gusta la película.</span><span class="kk-n">Lees eerst het lidwoord ná het werkwoord. Zie je <b>las</b> of <b>los</b> (met -s)? Dan <b>gustan</b> (met -n). Zie je <b>la</b>, <b>el</b> of een infinitief? Dan <b>gusta</b>.</span>';
  const GMQ = 'Tik eerst op het woord ná het gat dat beslist: las/los, la/el of een infinitief?';
  const GMB = 'Zoek het woord dat ná het gat komt: het lidwoord (las, los, la, el) of een werkwoord.';
  const GM = { las: '<b>las</b> eindigt op -s → meer dingen → gusta<b>n</b>. De -s van las = de -n van gustan.', los: '<b>los</b> eindigt op -s → meer dingen → gusta<b>n</b>. De -s van los = de -n van gustan.', la: '<b>la</b>: geen -s → één ding → <b>gusta</b>, zonder -n.', el: '<b>el</b>: geen -s → één ding → <b>gusta</b>, zonder -n.' };
  {
    const g = S.C.get('a1-06').grammar[0];
    g.html += `
<p>🔤 <b>Ezelsbrug: de -n van gusta<u>n</u> staat voor de -s van la<u>s</u> / lo<u>s</u>.</b> Lees eerst het lidwoord <b>ná</b> het werkwoord. Zie je <i>las</i> of <i>los</i>? Dan schrijf je gusta<b>n</b>. Zie je <i>la</i>, <i>el</i> of een infinitief (<i>cocinar</i>)? Dan gusta, zonder -n. In de oefeningen tik je dat lidwoord eerst aan, en pas dan kies of typ je.</p>`;
  }
  const GU = (s, a, nl, w, h) => ({ t: 'cloze', s, h: h || 'gustar', a: [a], nl, x: GM[w] ? GM[w].replace(/<[^>]+>/g, '') : 'Een infinitief telt als één ding → ' + a + '.', mark: { w, q: GMQ, bad: GMB, ok: GM[w] || '<b>' + w + '</b> is een infinitief: dat telt als één ding → <b>' + a + '</b>.' },
    fb: GUS19_FB.concat(GUS17_FB.slice(0, 1)), card: GUS22_CARD, tag: 'gustar' });
  X('a1-06', {
    ex: [
      GU('Me ___ las películas de terror.', 'gustan', 'Ik hou van horrorfilms.', 'las'),
      GU('Me ___ la película de terror.', 'gusta', 'Ik vind de horrorfilm leuk.', 'la'),
      GU('Nos ___ los tacos.', 'gustan', 'Wij houden van taco’s.', 'los'),
      GU('Le ___ cocinar.', 'encanta', 'Zij is dol op koken.', 'cocinar', 'encantar'),
      GU('¿Te ___ los perros?', 'gustan', 'Hou je van honden?', 'los'),
      GU('A mi hermana le ___ el café.', 'gusta', 'Mijn zus houdt van koffie.', 'el')
    ],
    say: [['Me gustan las películas de terror.', 'Ik hou van horrorfilms.'], ['Me gusta la película de terror.', 'Ik vind de horrorfilm leuk.'], ['Nos gustan los tacos.', 'Wij houden van taco’s.'], ['A mi hermana le gusta el café.', 'Mijn zus houdt van koffie.']]
  });
  { const e = S.C.get('a1-06').ex[1]; if (e.s === 'Me ___ las películas de terror.') { e.mark = { w: 'las', q: GMQ, bad: GMB, ok: GM.las }; e.card = GUS22_CARD; } }

  /* 🕒 Es la / Son las: één blok met het uur, als dictee */
  const ESSON_CARD = '<span class="kk-t">🃏 Es la · Son las: één blok met het uur</span><span class="kk-v">Es la una y media · Son las dos y media · Son las tres y media</span><span class="kk-n">Het blok hangt alleen aan het <b>uur</b>: één uur → <b>Es la</b> una; twee uur of later → <b>Son las</b>. De minuten (y media, y cuarto) veranderen er niets aan.</span>';
  const ESSON_FB = [
    { has: ['es las'], tip: '<b>Es</b> en <b>la</b> horen samen, net als <b>Son</b> en <b>las</b>: nooit <s>Es las</s>. Twee uur of later → <b>Son las</b> tres.' },
    { has: ['son las una', 'son la una', 'es las una'], tip: '⚠️ <b>Uitzondering</b>: bij één uur is het enkelvoud → <b>Es la una</b>. Reden: het is maar één uur (la hora una).' },
    { has: ['es la dos', 'es la tres', 'es la siete', 'son la dos', 'son la tres', 'son la siete'], tip: 'Twee uur of later is meervoud: <b>Son las</b> dos / tres / siete, allebei met s-klank.' },
    { has: ['la uno', 'las uno'], tip: 'Bij de klok is het <b>una</b> (la hora): <b>Es la una</b>.' }
  ];
  const DICT_K = '🎧 Schrijf de hele zin · Es la of Son las?';
  X('a1-05', {
    ex: [
      { t: 'dict', s: 'Es la una y media.', nl: 'Het is half twee.', h: DICT_K, x: 'Eén uur → Es la una.', fb: ESSON_FB, card: ESSON_CARD, tag: 'time' },
      { t: 'dict', s: 'Son las dos y media.', nl: 'Het is half drie.', h: DICT_K, x: 'Twee uur → Son las dos.', fb: ESSON_FB, card: ESSON_CARD, tag: 'time' },
      { t: 'dict', s: 'Son las tres y media.', nl: 'Het is half vier.', h: DICT_K, x: 'Drie uur → Son las tres.', fb: ESSON_FB, card: ESSON_CARD, tag: 'time' },
      { t: 'dict', s: 'Es la una y cuarto.', nl: 'Het is kwart over één.', h: DICT_K, x: 'Eén uur → Es la una, ook met y cuarto.', fb: ESSON_FB, card: ESSON_CARD, tag: 'time' },
      { t: 'dict', s: 'Son las siete y media.', nl: 'Het is half acht.', h: DICT_K, x: 'Zeven uur → Son las siete.', fb: ESSON_FB, card: ESSON_CARD, tag: 'time' }
    ]
  });
  [7, 25].forEach(i => { const e = S.C.get('a1-05').ex[i]; if (e && e.tag === 'time') e.card = ESSON_CARD; });

  /* 🌶️ bijvoeglijk naamwoord bij eten en drinken: eerst het zelfstandig naamwoord aantikken */
  S.C.get('a1-07').grammar.push(
    { t: 'Eten en drinken: -o of -a?', es: 'La salsa es roja. Quiero una cerveza oscura.',
      html: `<p>Het <b>zelfstandig naamwoord beslist</b>. Is het <b>la / una</b> (vrouwelijk)? Dan eindigt het bijvoeglijk naamwoord op <b>-a</b>: <i>la salsa roj<b>a</b>, una cerveza oscur<b>a</b>, la sopa frí<b>a</b></i>. Is het <b>el / un</b>? Dan <b>-o</b>: <i>el café frí<b>o</b>, el pollo ric<b>o</b></i>.</p>
<p>💡 Kijk dus eerst naar het zelfstandig naamwoord (<i>salsa</i>, <i>cerveza</i>) en typ dan meteen de goede uitgang.</p>
<p>⚠️ <b>Uitzondering:</b> bijvoeglijke naamwoorden op <b>-e</b> blijven gelijk: <i>el pollo picant<b>e</b>, la salsa picant<b>e</b></i>. Reden: woorden op -e hebben geen aparte vrouwelijke vorm; alleen woorden op -o krijgen -a.</p>`,
      table: [['vrouwelijk (la / una)', 'mannelijk (el / un)'], ['la salsa roja', 'el chile rojo'], ['una cerveza oscura', 'un café oscuro'], ['la sopa fría', 'el café frío'], ['la salsa picante', 'el pollo picante']],
      sum: 'la → -a · el → -o · -e blijft gelijk (picante)' }
  );
  const AJQ = 'Tik eerst op het woord dat beslist: welk zelfstandig naamwoord (met el/la) hoort erbij?';
  const AJ = (s, h, a, nl, noun, art, fem, wrong) => ({ t: 'cloze', s, h, a: [a], nl,
    x: fem == null ? '⚠️ Uitzondering: picante eindigt op -e en blijft gelijk. Reden: woorden op -e hebben geen aparte vrouwelijke vorm.' : (art + ' ' + noun + ' is ' + (fem ? 'vrouwelijk → -a: ' : 'mannelijk → -o: ') + a + '.'),
    mark: { w: [noun, art], q: AJQ, bad: 'Zoek het eten of drinken waar het over gaat.', ok: fem == null ? '<b>' + noun + '</b> is vrouwelijk, maar <i>picante</i> eindigt op -e: dat blijft gelijk.' : '<b>' + art + ' ' + noun + '</b> is ' + (fem ? 'vrouwelijk → typ het woord met <b>-a</b>.' : 'mannelijk → typ het woord met <b>-o</b>.') },
    fb: [{ has: wrong, tip: fem == null ? '⚠️ <b>Uitzondering:</b> <i>picante</i> blijft gelijk: la salsa picante. Reden: woorden op -e hebben geen aparte vrouwelijke vorm.' : '<b>' + noun + '</b> is ' + (fem ? 'vrouwelijk (' + art + ' ' + noun + '), dus <b>' + a + '</b>.' : 'mannelijk (' + art + ' ' + noun + '), dus <b>' + a + '</b>.') }], tag: 'adj-agree' });
  X('a1-07', {
    ex: [
      AJ('La salsa es ___.', 'rojo', 'roja', 'De saus is rood.', 'salsa', 'la', true, ['rojo']),
      AJ('Quiero una cerveza ___.', 'oscuro', 'oscura', 'Ik wil een donker biertje.', 'cerveza', 'una', true, ['oscuro']),
      AJ('Me gusta la comida ___.', 'mexicano', 'mexicana', 'Ik hou van Mexicaans eten.', 'comida', 'la', true, ['mexicano']),
      AJ('El café está ___.', 'frío', 'frío', 'De koffie is koud.', 'café', 'el', false, ['fria']),
      AJ('La sopa está ___.', 'frío', 'fría', 'De soep is koud.', 'sopa', 'la', true, ['frio']),
      AJ('La salsa verde es muy ___.', 'picante', 'picante', 'De groene saus is erg pittig.', 'salsa', 'la', null, ['picanta'])
    ],
    say: [['La salsa es roja.', 'De saus is rood.'], ['Quiero una cerveza oscura.', 'Ik wil een donker biertje.'], ['El café está frío.', 'De koffie is koud.'], ['La sopa está fría.', 'De soep is koud.']]
  });

  /* 💧 un agua + «Sí,» bij het bestellen */
  const AGUA = '⚠️ <b>Uitzondering:</b> <i>agua</i> is vrouwelijk, maar krijgt <b>un / el</b>: <b>un agua fría</b>. Reden: agua begint met een beklemtoonde a (Á-gua); «una agua» zou klinken als één lange a.';
  const SI = 'Ja = <b>sí</b>, mét accent. <i>Si</i> zonder accent betekent «als».';
  S.C.get('a1-07').grammar.push(
    { t: 'Un agua, el agua (en «Sí,» bij het bestellen)', es: 'Un agua fría, por favor. — Sí, los tacos, por favor.',
      html: `<p>⚠️ <b>Uitzondering:</b> <i>agua</i> is vrouwelijk, maar in het enkelvoud zeg je <b>un agua</b> en <b>el agua</b>. Het bijvoeglijk naamwoord blijft wél vrouwelijk: <i>un agua <b>fría</b></i>. In het meervoud is het gewoon <b>las aguas</b>. Reden: agua begint met een beklemtoonde a (<b>Á</b>-gua); «una agua» of «la agua» zou klinken als één lange a, daarom zeg je un/el.</p>
<p>✍️ <b>«Sí,» bij het bestellen:</b> zeg je ja op een vraag van de mesero, dan schrijf je <b>sí</b> mét accent en een komma: <i>¿Los tacos? — <b>Sí,</b> los tacos, por favor.</i> Zonder accent is <i>si</i> «als».</p>`,
      table: [['', 'enkelvoud', 'meervoud'], ['agua (Á-gua)', 'un agua fría · el agua', 'unas aguas frías · las aguas'], ['sopa (gewoon)', 'una sopa fría · la sopa', 'unas sopas · las sopas']],
      sum: 'un agua fría · el agua · las aguas · Sí (ja) / si (als)' }
  );
  X('a1-07', {
    ex: [
      { t: 'tr', nl: 'Een koud water, alstublieft.', a: ['Un agua fría, por favor.', 'Quiero un agua fría, por favor.', 'Me da un agua fría, por favor.', '¿Me da un agua fría, por favor?'], x: 'agua: un/el, maar fría (vrouwelijk).', fb: [{ has: ['una agua', 'la agua'], tip: AGUA }, { has: ['agua frio'], tip: 'Agua blijft vrouwelijk, alleen het lidwoord is un/el: <b>un agua fría</b>.' }], tag: 'gender' },
      { t: 'cloze', s: '¿Quiere agua? —Sí, ___ agua.', a: ['un'], nl: 'Wilt u water? —Ja, een water.', x: 'un agua: uitzondering door de beklemtoonde a.', fb: [{ has: ['una', 'la'], tip: AGUA }], tag: 'gender' },
      { t: 'cloze', s: '¿Los tacos? —___, los tacos, por favor.', a: ['Sí'], nl: 'De taco’s? —Ja, de taco’s graag.', x: 'Ja = sí, met accent.', strict: true, fb: [{ has: 'si', tip: SI }] },
      { t: 'cloze', s: '¿Quiere la sopa? —___, quiero la sopa.', a: ['Sí'], nl: 'Wilt u de soep? —Ja, ik wil de soep.', x: 'Ja = sí, met accent.', strict: true, fb: [{ has: 'si', tip: SI }] },
      { t: 'tr', nl: 'Ja, de taco’s graag.', a: ['Sí, los tacos, por favor.', 'Sí, los tacos por favor.', 'Sí, los tacos.'], x: 'Ja = sí, met accent.', strict: true, fb: [{ has: 'si los', tip: SI }] }
    ],
    say: [['Un agua fría, por favor.', 'Een koud water, alstublieft.'], ['Sí, los tacos, por favor.', 'Ja, de taco’s graag.'], ['¿Quiere agua? —Sí, un agua.', 'Wilt u water? —Ja, een water.'], ['Sí, quiero la sopa.', 'Ja, ik wil de soep.']]
  });

  /* ---------- Lupe-rapport 22 dec, tweede set (samengevoegd met de eerste, geen dubbele oefeningen) ----------
     pedir ↔ poder → eerst de betekenis uit de zin halen (bestellen = pedir, kunnen + infinitief = poder), dan typen;
     gustar → 5 dicteezinnen waarin het lidwoord het signaal is; vaste uitdrukkingen (al pastor, un plato de, un vaso de, la roja, Soy cocinero)
     als kies-en-typ; klok → meerkeuze waarin alleen Es la / Son las verschilt; woordparen eten + bijvoeglijk naamwoord. */
  S.reworked = S.reworked.concat([
    Object.assign({ tag: 'stem-change', unit: 'a1-07', what: 'ANDERE AANPAK pedir ↔ poder: eerst de betekenis uit de zin kiezen (bestellen → pedir, kunnen + infinitief → poder), dan pas de vorm typen; regel erbij in de beslisregel-kaart' }, RW22),
    Object.assign({ tag: 'articles', unit: 'a1-07', what: 'ANDERE AANPAK vaste uitdrukkingen met/zonder lidwoord bij eten (tacos al pastor, un plato de tacos, un vaso de agua, la roja, Soy cocinero): uitleg in a1-07 en a1-02 + kies-en-typ-zinnen' }, RW22),
    Object.assign({ ids: ['x|a1-02|9'], what: 'uitleg vaste uitdrukkingen zonder lidwoord (Soy médico, un vaso de agua)' }, RW22),
    Object.assign({ ids: ['x|a1-06|12', 'x|a1-06|5'], what: 'dicteezinnen waarin het lidwoord het signaal is voor gustan/encantan' }, RW22)
  ]);

  /* 🍽 pedir of poder? Eerst de betekenis */
  const BET_P = 'bestellen / vragen om iets → pedir (e → i)', BET_O = 'kunnen + infinitief → poder (o → ue)';
  const BETPRE = (isPedir, nxt) => ({ q: 'Wat betekent het gat hier: iets bestellen, of iets kunnen?', o: isPedir ? [BET_P, BET_O] : [BET_O, BET_P],
    no: [isPedir ? 'Kijk wat er ná het gat staat: <b>' + nxt + '</b> is iets wat je bestelt, geen infinitief. Dus <b>pedir</b>.' : 'Na het gat staat een infinitief (<b>' + nxt + '</b>): iets kúnnen doen. Dus <b>poder</b>.'],
    ok: isPedir ? 'Bestellen → <b>pedir</b>: e → i. Typ nu de vorm.' : 'Kunnen + infinitief → <b>poder</b>: o → ue. Typ nu de vorm.' });
  const BP = (s, a, nl, isPedir, nxt) => ({ t: 'cloze', s, h: 'pedir of poder?', a: [a], nl, x: isPedir ? 'Bestellen = pedir (e → i).' : 'Kunnen + infinitief = poder (o → ue).', pre: BETPRE(isPedir, nxt),
    fb: S.stemFb(isPedir ? 'pedir' : 'poder', a.toLowerCase()), card: KKp(isPedir ? ['pedir', 'poder'] : ['poder', 'pedir']), tag: 'stem-change' });
  X('a1-07', {
    ex: [
      BP('Yo ___ un café.', 'pido', 'Ik bestel een koffie.', true, 'un café'),
      BP('Ellos ___ sopa de pollo.', 'piden', 'Zij bestellen kippensoep.', true, 'sopa de pollo'),
      BP('Ustedes ___ comer aquí.', 'pueden', 'Jullie kunnen hier eten.', false, 'comer'),
      BP('¿___ ver el menú?', 'Puedo', 'Kan ik het menu zien?', false, 'ver'),
      BP('¿Usted ___ la cuenta?', 'pide', 'Vraagt u om de rekening?', true, 'la cuenta')
    ],
    say: [['Yo pido un café.', 'Ik bestel een koffie.'], ['Ellos piden sopa de pollo.', 'Zij bestellen kippensoep.'], ['Ustedes pueden comer aquí.', 'Jullie kunnen hier eten.'], ['¿Puedo ver el menú?', 'Kan ik het menu zien?']]
  });
  {
    const g = S.C.get('a1-07').grammar.find(x => /e of o in de stam/.test(x.t));
    g.html += `
<p>🍽 <b>Twijfel je tussen pedir en poder? Haal eerst de betekenis uit de zin.</b> Iets <b>bestellen</b> in een restaurant (un café, la cuenta, sopa) → <b>pedir</b> (i): <i>Yo pido un café.</i> Volgt er een <b>infinitief</b> (comer, pagar, ver) → <b>poder</b> (ue): <i>Ustedes pueden comer aquí.</i></p>`;
  }

  /* ❤️ gustan: dictee waarin het lidwoord het signaal is */
  const DICT_G22 = '🎧 Schrijf de hele zin · let op het lidwoord: las/los = -n';
  X('a1-06', {
    ex: [
      { t: 'dict', s: 'Me gustan los tacos.', nl: 'Ik hou van taco’s.', h: DICT_G22, x: 'los (-s) → gustan (-n).', fb: GUS19_FB, card: GUS22_CARD, tag: 'gustar' },
      { t: 'dict', s: 'Me gusta el taco.', nl: 'Ik vind de taco lekker.', h: DICT_G22, x: 'el (geen -s) → gusta.', fb: GUS19_FB, card: GUS22_CARD, tag: 'gustar' },
      { t: 'dict', s: 'Nos gustan las películas de terror.', nl: 'Wij houden van horrorfilms.', h: DICT_G22, x: 'las (-s) → gustan (-n).', fb: GUS19_FB, card: GUS22_CARD, tag: 'gustar' },
      { t: 'dict', s: 'Le encantan los perros.', nl: 'Zij is dol op honden.', h: DICT_G22, x: 'los (-s) → encantan (-n).', fb: GUS19_FB.concat(GUS17_FB.slice(0, 1)), card: GUS22_CARD, tag: 'gustar' },
      { t: 'dict', s: 'A mis padres les gustan las fiestas.', nl: 'Mijn ouders houden van feestjes.', h: DICT_G22, x: 'las (-s) → gustan (-n). A mis padres → les.', fb: GUS19_FB, card: GUS22_CARD, tag: 'gustar' }
    ]
  });

  /* 🌮 vaste uitdrukkingen met en zonder lidwoord bij eten */
  const VU = `<p>Sommige stukjes zeg je altijd op dezelfde manier. Leer ze als <b>één blok</b>:</p>
<ul><li><b>tacos al pastor</b>: vaste naam van het gerecht, zonder «los» ervoor en altijd <b>al</b> (nooit <s>de pastor</s>).</li>
<li><b>un plato de tacos · un vaso de agua · una taza de café</b>: na een hoeveelheid alleen <b>de</b>, géén lidwoord (nooit <s>de los tacos</s>, <s>del agua</s>).</li>
<li><b>la roja</b>, <b>la verde</b>: wijs je één saus aan, dan blijft het lidwoord staan: <i>Solo <b>la</b> roja pica.</i></li>
<li><b>Soy cocinero.</b> Beroep na ser: géén un/una.</li></ul>`;
  S.C.get('a1-07').grammar.push({ t: 'Vaste blokken: al pastor, un plato de, un vaso de', es: 'Quiero tacos al pastor. Un vaso de agua, por favor.', html: VU,
    table: [['zo zeg je het', 'niet'], ['tacos al pastor', 'los tacos de pastor'], ['un plato de tacos', 'un plato de los tacos'], ['un vaso de agua', 'un vaso del agua'], ['Solo la roja pica.', 'Solo roja pica.'], ['Soy cocinero.', 'Soy un cocinero.']],
    sum: 'tacos al pastor · un plato de / un vaso de + zonder lidwoord · la roja · Soy cocinero' });
  S.C.get('a1-02').grammar.push({ t: 'Vaste blokken zonder lidwoord (ook bij eten)', es: 'Soy médico. Un vaso de agua.', html: VU, sum: 'Soy médico · un vaso de agua · tacos al pastor' });
  const VU_FB = [
    { has: ['de los', 'del agua', 'de la sopa', 'del cafe'], tip: 'Na een hoeveelheid (un plato, un vaso, una taza) komt alleen <b>de</b>, zonder lidwoord: <b>un vaso de agua</b>, <b>un plato de tacos</b>.' },
    { has: ['de pastor', 'a los pastor', 'los tacos al'], tip: '<b>Tacos al pastor</b> is de vaste naam: altijd <b>al</b>, en geen «los» ervoor als je ze bestelt.' }
  ];
  X('a1-07', {
    ex: [
      { t: 'cloze', s: 'Quiero tacos ___ pastor.', a: ['al'], o: ['al', 'de', 'a los'], nl: 'Ik wil tacos al pastor.', x: 'Vaste naam: tacos al pastor.', fb: VU_FB, tag: 'articles' },
      { t: 'cloze', s: 'Un plato ___ tacos, por favor.', a: ['de'], o: ['de', 'de los', 'del'], nl: 'Een bord taco’s, alstublieft.', x: 'Na een hoeveelheid alleen de.', fb: VU_FB, tag: 'articles' },
      { t: 'cloze', s: 'Un vaso ___ agua, por favor.', a: ['de'], o: ['de', 'del', 'de la'], nl: 'Een glas water, alstublieft.', x: 'Na een hoeveelheid alleen de.', fb: VU_FB, tag: 'articles' },
      { t: 'cloze', s: '¿Cuál pica? —Solo ___ roja.', a: ['la'], o: ['la', 'una', 'lo'], nl: 'Welke is pittig? —Alleen de rode.', x: 'Je wijst één saus aan: la roja.', tag: 'articles' },
      { t: 'mc', q: '«Ik ben kok.»', o: ['Soy cocinero.', 'Soy un cocinero.', 'Soy el cocinero.'], x: 'Beroep na ser: géén un/una.', tag: 'articles' },
      { t: 'tr', nl: 'Ik wil tacos al pastor.', a: ['Quiero tacos al pastor.', 'Quiero unos tacos al pastor.', 'Yo quiero tacos al pastor.'], fb: VU_FB, tag: 'articles' },
      { t: 'tr', nl: 'Een glas water, alstublieft.', a: ['Un vaso de agua, por favor.', 'Un vaso de agua por favor.'], fb: VU_FB, tag: 'articles' },
      { t: 'tr', nl: 'Een bord taco’s, alstublieft.', a: ['Un plato de tacos, por favor.', 'Un plato de tacos por favor.'], fb: VU_FB, tag: 'articles' }
    ],
    say: [['Quiero tacos al pastor.', 'Ik wil tacos al pastor.'], ['Un plato de tacos, por favor.', 'Een bord taco’s, alstublieft.'], ['Un vaso de agua, por favor.', 'Een glas water, alstublieft.'], ['Solo la roja pica.', 'Alleen de rode is pittig.']]
  });

  /* 🕒 Es la / Son las: meerkeuze waarin alleen dat verschilt */
  const ES_MC = (q, good, bad) => ({ t: 'mc', q, o: [good, bad], x: /^Es la/.test(good) ? 'Eén uur → Es la una.' : 'Twee uur of later → Son las.', fb: ESSON_FB, card: ESSON_CARD, tag: 'time' });
  X('a1-05', {
    ex: [
      ES_MC('Hoe laat is het? 15:30', 'Son las tres y media.', 'Es las tres y media.'),
      ES_MC('Hoe laat is het? 13:30', 'Es la una y media.', 'Son las una y media.'),
      ES_MC('Hoe laat is het? 14:15', 'Son las dos y cuarto.', 'Es la dos y cuarto.'),
      ES_MC('Hoe laat is het? 13:15', 'Es la una y cuarto.', 'Son la una y cuarto.')
    ]
  });

  /* 🌶️ woordparen: eten + bijvoeglijk naamwoord */
  X('a1-07', {
    vocab: [
      ['la salsa roja', 'de rode saus', '-a woord → -a: roja'], ['la cerveza oscura', 'het donkere bier', '-a woord → -a: oscura'],
      ['la comida picante', 'het pittige eten', '⚠️ picante blijft gelijk (eindigt op -e)'], ['la sopa caliente', 'de hete soep', '⚠️ caliente blijft gelijk (eindigt op -e)']
    ]
  });

  /* ---------- Lupe-rapport 22 dec, derde set: alleen wat nog niet in v1.139.0 zat ----------
     woordenschat (149× fout, nog geen aanpak) → lidwoord en voorbeeldzin bij la tarde / el tomate / cincuenta, spellingdictee van
       woorden die vaak fout gespeld worden, contrast cincuenta ↔ quince en cuatro ↔ cuarto;
     ¿Me puede traer…? → regel «me staat vóór puede, of vast achter de infinitief (traerme), nooit ertussen» + woordtegels. */
  const RW22c = { v: '1.142.0', date: '2026-12-22T14:00:00Z' };
  S.reworked = S.reworked.concat([
    Object.assign({ ids: ['w|a1-05|13', 'w|a1-07|33', 'w|a1-03|28'], what: 'lidwoord en voorbeeldzin bij het woord (Por la tarde…, un tomate, cincuenta años) + spellingdictee' }, RW22c),
    Object.assign({ tag: 'numbers', unit: 'a1-03', what: 'ANDERE AANPAK getallen: contrast cincuenta (50) ↔ quince (15) en cuatro (4) ↔ cuarto (kwart/kamer) als meerkeuze + dictee' }, RW22c),
    Object.assign({ tag: 'object-pron', unit: 'a1-07', what: 'regel «¿Me puede traer…? of ¿Puede traerme…?, nooit puede me traer» + 5 woordtegel-zinnen voor beleefde verzoeken in het restaurant (ook in a2-07)' }, RW22c),
    Object.assign({ tag: 'pres-regular', unit: 'a1-07', what: 'tip «¿Me trae…?» (vorm van usted), niet «me traer»' }, RW22c)
  ]);

  /* 🔤 woorden met lidwoord + voorbeeldzin (de opmerking verschijnt bij het woord) */
  [['a1-05', 'la tarde', 'altijd LA tarde (vrouwelijk, net als la noche) · Por la tarde como una ensalada.'],
   ['a1-07', 'el tomate / el jitomate', 'EL tomate (mannelijk, eindigt op -e) · jitomate: MX · Quiero un tomate para la salsa.'],
   ['a1-03', 'cincuenta', 'cin-CUEN-ta = 50 (niet quince = 15) · Tengo cincuenta años.']].forEach(([u, es, note]) => {
    const w = S.C.get(u).vocab.find(v => v[0] === es); if (w) w[2] = note;
  });
  const SPELL = [
    { has: ['el tarde'], tip: 'Het is <b>la tarde</b>, vrouwelijk (net als <i>la noche</i>). Ezelsbrug: de middag en de nacht zijn allebei «la».' },
    { has: ['tomado', 'tomato', 'la tomate'], tip: '<b>el tomate</b>: met een <b>-e</b> op het eind en mannelijk. <i>Tomado</i> betekent «gedronken/genomen».' },
    { has: ['cerversa', 'servesa', 'cervesa', 'serveza'], tip: '<b>cerveza</b>: c-e-r-v-e-<b>z</b>-a. Eén r, en een <b>z</b> (geen s).' },
    { has: ['empenzar', 'empensar', 'empesar', 'empenzo'], tip: '<b>empezar</b>: e-m-p-e-<b>z</b>-a-r, zonder n in het midden.' },
    { has: ['biciklete', 'bisicleta', 'bicicleta'.replace('ta', 'te')], tip: '<b>bicicleta</b>: met c\'s (bi-ci-cle-ta) en een <b>-a</b> op het eind. De Spaanse k komt bijna alleen in leenwoorden voor.' },
    { has: ['ejempre', 'siempe', 'siempra'], tip: '<b>siempre</b>: si-em-pre, met een <b>r</b> vóór de laatste e.' },
    { has: ['quarto', 'cuarto hijos', 'quatro'], tip: 'Het getal 4 is <b>cuatro</b> (cua-<b>TRO</b>). <i>Cuarto</i> (cuar-TO) is een kwart of een kamer. En nooit met qu.' },
    { has: ['quince anos', 'quince años'], tip: '<b>cincuenta</b> = 50 (cin-CUEN-ta), <b>quince</b> = 15. Ezelsbrug: cin-<b>cuen</b>-ta lijkt op cin-co (5) → vijftig.' }
  ];
  const DICT_SP = '🎧 Schrijf de hele zin · let op de spelling';
  const SD = (unit, s, nl, x, tag) => X(unit, { ex: [{ t: 'dict', s, nl, h: DICT_SP, x, fb: SPELL, noTypo: true, tag: tag || 'vocab' }] });
  SD('a1-05', 'Por la tarde como una ensalada.', '’s Middags eet ik een salade.', 'la tarde: vrouwelijk.');
  SD('a1-05', 'Siempre empiezo a las ocho.', 'Ik begin altijd om acht uur.', 'siempre · empiezo (empezar, met z).', 'stem-change');
  SD('a1-07', 'Quiero un tomate para la salsa.', 'Ik wil een tomaat voor de saus.', 'un tomate: mannelijk, met -e.');
  SD('a1-07', 'Quiero una cerveza fría.', 'Ik wil een koud biertje.', 'cerveza: met z.');
  SD('a1-03', 'Tengo cincuenta años.', 'Ik ben vijftig jaar.', 'cincuenta = 50.', 'numbers');
  SD('a1-03', 'Mi hermano tiene cuatro hijos.', 'Mijn broer heeft vier kinderen.', 'cuatro = 4 (niet cuarto).', 'numbers');
  SD('a1-06', 'Me gusta montar en bicicleta.', 'Ik fiets graag.', 'bicicleta: met c\'s en -a.');
  X('a1-03', {
    ex: [
      { t: 'mc', q: 'Welk getal is «cincuenta»?', o: ['50', '15', '5'], x: 'cin-CUEN-ta = 50 · quince = 15 · cinco = 5.', tag: 'numbers' },
      { t: 'mc', q: '«vijftien» in het Spaans:', o: ['quince', 'cincuenta', 'cinco'], x: 'quince = 15 · cincuenta = 50.', tag: 'numbers' },
      { t: 'mc', q: '«Mijn broer heeft vier kinderen.»', o: ['Mi hermano tiene cuatro hijos.', 'Mi hermano tiene cuarto hijos.'], x: 'cuatro = 4 · cuarto = kwart / kamer.', fb: SPELL, tag: 'numbers' },
      { t: 'mc', q: '«Het is kwart over vier.»', o: ['Son las cuatro y cuarto.', 'Son las cuarto y cuatro.'], x: 'Eerst het uur (cuatro = 4), dan het kwart (cuarto).', tag: 'numbers' }
    ]
  });

  /* 🙏 ¿Me puede traer…? */
  const MEP = `<p>Bij een beleefd verzoek staat het woordje <b>me / nos</b> op één van twee plekken, <b>nooit ertussen</b>:</p>
<ul><li><b>vóór puede</b>: <i>¿<b>Me</b> puede traer la cuenta?</i></li>
<li><b>vast achter de infinitief</b>: <i>¿Puede traer<b>me</b> la cuenta?</i> Ook helemaal goed.</li></ul>
<p>Nooit <s>puede me traer</s>: <i>me</i> mag niet los tussen de twee werkwoorden staan.</p>
<p>Zonder puede is het nog korter: <b>¿Me trae…?</b> (vorm van usted), niet <s>me traer</s>. De infinitief (traer) gebruik je alleen ná puede.</p>`;
  const MEP_FB = [
    { has: ['puede me', 'puedes me', 'pueden me', 'puede nos'], tip: 'Het woordje <b>me</b> staat vóór puede (<b>¿Me puede traer…?</b>) of vast achter de infinitief (<b>¿Puede traerme…?</b>), nooit los ertussen.' },
    { has: ['me traer', 'nos traer'], not: ['puede traer', 'puedes traer'], tip: 'Zonder puede vervoeg je traer: <b>¿Me trae…?</b> (usted). De infinitief <i>traer</i> komt alleen ná puede.' }
  ];
  S.C.get('a1-07').grammar.push({ t: '¿Me puede traer…? Waar staat me?', es: '¿Me puede traer la cuenta? · ¿Puede traerme la cuenta?', html: MEP,
    table: [['goed', 'ook goed', 'fout'], ['¿Me puede traer la cuenta?', '¿Puede traerme la cuenta?', 'Puede me traer…'], ['¿Nos puede traer más salsa?', '¿Puede traernos más salsa?', 'Puede nos traer…'], ['¿Me trae un vaso de agua?', '—', 'Me traer…']],
    sum: 'me vóór puede of vast achter de infinitief · ¿Me trae…?' });
  S.C.get('a2-07').grammar.push({ t: '¿Me puede traer…? Waar staat me?', es: '¿Me puede traer la cuenta? · ¿Puede traerme la cuenta?', html: MEP, sum: 'me vóór puede of vast achter de infinitief' });
  X('a1-07', {
    ex: [
      { t: 'order', s: '¿Me puede traer la cuenta?', nl: 'Kunt u mij de rekening brengen?', tag: 'object-pron' },
      { t: 'order', s: '¿Me trae un vaso de agua?', nl: 'Brengt u mij een glas water?', tag: 'object-pron' },
      { t: 'order', s: '¿Me puede recomendar un plato?', nl: 'Kunt u mij een gerecht aanraden?', tag: 'object-pron' },
      { t: 'order', s: '¿Nos puede traer más salsa?', nl: 'Kunt u ons meer saus brengen?', tag: 'object-pron' },
      { t: 'order', s: '¿Me puede ayudar?', nl: 'Kunt u mij helpen?', tag: 'object-pron' },
      { t: 'tr', nl: 'Kunt u mij de rekening brengen?', a: ['¿Me puede traer la cuenta?', '¿Puede traerme la cuenta?', '¿Me podría traer la cuenta?', '¿Podría traerme la cuenta?'], x: 'Allebei goed: ¿Me puede traer…? en ¿Puede traerme…?', fb: MEP_FB, tag: 'object-pron' },
      { t: 'tr', nl: 'Kunt u ons meer saus brengen?', a: ['¿Nos puede traer más salsa?', '¿Puede traernos más salsa?'], x: 'Allebei goed: ¿Nos puede traer…? en ¿Puede traernos…?', fb: MEP_FB, tag: 'object-pron' },
      { t: 'tr', nl: 'Brengt u mij een glas water?', a: ['¿Me trae un vaso de agua?', '¿Me trae un vaso de agua, por favor?'], x: 'Zonder puede: ¿Me trae…? (usted).', fb: MEP_FB, tag: 'pres-regular' }
    ],
    say: [['¿Me puede traer la cuenta?', 'Kunt u mij de rekening brengen?'], ['¿Puede traerme la cuenta?', 'Kunt u mij de rekening brengen?'], ['¿Me trae un vaso de agua?', 'Brengt u mij een glas water?'], ['¿Nos puede traer más salsa?', 'Kunt u ons meer saus brengen?']]
  });
  /* ---------- Lupe-rapport 22 dec (dinsdag-update, voorstellen door Claude uit het privé-rapport): zestiende ronde ----------
     ser/estar (36% goed, alleen de beslisregel geprobeerd) → ANDERE AANPAK: kijken in plaats van redeneren, plaatjes bij de vraag
       (gevoel = estar, beroep/vlag = ser, speld = estar; ook als strategie «Kijken en zeggen», js/plaatjes.js);
     «jullie» = vosotros gekozen (2× bij dezelfde vraag) → kaartje + tip, en ustedes met werkwoord in zinnen;
     stamwisselaars -ar met -e (subjuntivo-vorm) en een weggevallen klinker → gerichte tips bij elke Vervoeg-vraag;
     mi + meervoud → eerst het ding aantikken (zelfde idee als gusta/gustan: het ding beslist);
     manejar (auto) ↔ montar en bici (fiets) als minimaal paar. */
  const RW22d = { v: '1.144.0', date: '2026-12-22T21:30:00Z' };
  S.reworked = S.reworked.concat([
    Object.assign({ tag: 'ser-estar', unit: 'a1-04', what: 'ANDERE AANPAK ser/estar: kijken en zeggen met tekeningen (Zzz/thermometer/zonnetje = hoe het nu is → está, beroep/vlag = wie iemand is → es, speld = waar → está, ⚠️ feest = es), 8 vaste oefeningen met plaatje in a1-04 + strategie «Kijken en zeggen»' }, RW22d),
    Object.assign({ ids: ['x|a1-01|9'], tag: 'pronouns', unit: 'a1-01', what: 'kaartje «jullie = ustedes, vosotros alleen in Spanje» na een fout (uitzondering met reden) + 5 oefeningen ustedes + werkwoord op -n' }, RW22d),
    Object.assign({ ids: ['c|pensar|pres', 'c|servir|pres'], tag: 'stem-change', unit: 'a1-07', what: 'gerichte tip bij -e aan het eind van een -ar-stamwisselaar (piense → piensa) en bij een weggevallen klinker (sirvs → sirves); 4 invulzinnen met pensar' }, RW22d),
    Object.assign({ tag: 'possessive', unit: 'a1-03', what: 'ANDERE AANPAK mi/mis: eerst het ding aantikken (één → mi, meer → mis), 6 invulzinnen + kaartje' }, RW22d),
    Object.assign({ ids: ['w|a1-06|32'], what: 'minimaal paar manejar (auto) ↔ montar en bicicleta (fiets), spelling ma-ne-jar' }, RW22d)
  ]);

  /* 🧭 ser / estar met een plaatje (S.Pic.byKey tekent het, veld picKey) */
  const SE_FB = [
    { has: ['es cansad', 'es enferm', 'es content'], tip: 'Kijk naar het plaatje: moe, ziek of blij is hoe het <b>nu</b> gaat → <b>está</b>. Morgen kan het anders zijn.' },
    { has: ['esta medic', 'esta cociner', 'esta de '], tip: 'Kijk naar het plaatje: een beroep of een vlag zegt <b>wie</b> iemand is → <b>es</b>.' },
    { has: ['es un', 'es una'], tip: 'Beroep na ser: géén un/una. <b>Es médico.</b>' }
  ];
  const SEP = (who, k, nm, f, ok, nl) => ({ t: 'cloze', s: nm + ' ___ ' + (f ? S.Pic_SE_F[k] : S.Pic_SE_M[k]) + '.', a: [ok], o: ok === 'es' ? ['es', 'está'] : ['está', 'es'], nl, picKey: 'se:' + k + ':' + who, fb: SE_FB,
    x: ok === 'está' ? 'Het plaatje toont hoe het nu gaat → está.' : 'Het plaatje toont wie iemand is (beroep of land) → es.', tag: 'ser-estar' });
  S.Pic_SE_M = { cansado: 'cansado', enfermo: 'enfermo', contento: 'contento', medico: 'médico', cocinero: 'cocinero', mexico: 'de México', colombia: 'de Colombia', argentina: 'de Argentina' };
  S.Pic_SE_F = Object.assign({}, S.Pic_SE_M, { cansado: 'cansada', enfermo: 'enferma', contento: 'contenta', medico: 'médica', cocinero: 'cocinera' });
  X('a1-04', {
    ex: [
      SEP('lucia', 'cansado', 'Lucía', true, 'está', 'Lucía is moe.'),
      SEP('mateo', 'medico', 'Mateo', false, 'es', 'Mateo is arts.'),
      SEP('diego', 'enfermo', 'Diego', false, 'está', 'Diego is ziek.'),
      SEP('juliana', 'colombia', 'Juliana', true, 'es', 'Juliana komt uit Colombia.'),
      SEP('catalina', 'contento', 'Catalina', true, 'está', 'Catalina is blij.'),
      SEP('andres', 'cocinero', 'Andrés', false, 'es', 'Andrés is kok.'),
      { t: 'dict', s: 'Sofía está cansada y Facundo es de Argentina.', nl: 'Sofía is moe en Facundo komt uit Argentinië.', h: '🎧 Schrijf de hele zin', fb: SE_FB, x: 'Moe = hoe het nu gaat → está · uit Argentinië = wie hij is → es.', tag: 'ser-estar' },
      { t: 'mc', q: '⚠️ Uitzondering: «Het feest is in het park.»', o: ['La fiesta es en el parque.', 'La fiesta está en el parque.'], x: 'Uitzondering: een feest of evenement «vindt plaats» → es. Reden: het gaat om waar iets gebeurt, niet om waar een ding staat.', tag: 'ser-estar' }
    ]
  });

  /* 🌎 jullie = ustedes */
  const UDS_CARD = '<b>Jullie = ustedes</b> (in heel Latijns-Amerika, ook tegen vrienden). Werkwoord zoals bij ellos, met <b>-n</b>: <i>ustedes son, hablan, viven</i>.<br>⚠️ Uitzondering: <i>vosotros</i> hoor je alleen in Spanje. Reden: in Latijns-Amerika is die vorm al eeuwen geleden verdwenen; ustedes is daar zowel vriendelijk als beleefd.';
  const UDS_FB = [
    { has: ['vosotros', 'sois', 'habláis', 'hablais', 'vivís', 'vivis', 'tenéis', 'teneis'], tip: 'Dat is Spanje-Spaans. In Latijns-Amerika zeg je <b>ustedes</b>, met het werkwoord op <b>-n</b>: <i>ustedes son, ustedes hablan</i>.' },
    { has: ['ustedes es', 'ustedes habla ', 'ustedes vive '], tip: 'Ustedes is meer dan één persoon → werkwoord met <b>-n</b>: <i>son, hablan, viven</i>.' }
  ];
  (function () {
    const e = find('a1-01', 'Hoe zeg je «jullie» in Latijns-Amerika?', 'mc');
    e.card = UDS_CARD; e.fb = UDS_FB; e.x = 'In Latijns-Amerika: ustedes. Vosotros alleen in Spanje (uitzondering).';
  })();
  X('a1-01', {
    ex: [
      { t: 'mc', q: 'Je praat met twee vrienden in Bogotá: «Waar komen jullie vandaan?»', o: ['¿De dónde son ustedes?', '¿De dónde sois vosotros?', '¿De dónde es usted?'], x: 'Tegen twee vrienden in Latijns-Amerika: ustedes + son.', fb: UDS_FB, card: UDS_CARD, tag: 'pronouns' },
      { t: 'cloze', s: '¿Ustedes ___ español?', h: 'hablar', a: ['hablan'], nl: 'Spreken jullie Spaans?', x: 'Ustedes → -n: hablan.', fb: UDS_FB, card: UDS_CARD, tag: 'pronouns' },
      { t: 'cloze', s: 'Chicos, ¿dónde ___ ustedes?', h: 'vivir', a: ['viven'], nl: 'Jongens, waar wonen jullie?', x: 'Ustedes → -n: viven.', fb: UDS_FB, card: UDS_CARD, tag: 'pronouns' },
      { t: 'cloze', s: '___ son mis amigos.', a: ['Ustedes'], o: ['Ustedes', 'Vosotros', 'Usted'], nl: 'Jullie zijn mijn vrienden.', x: 'Jullie = ustedes, ook tegen vrienden.', fb: UDS_FB, card: UDS_CARD, tag: 'pronouns' },
      { t: 'tr', nl: 'Waar wonen jullie?', a: ['¿Dónde viven ustedes?', '¿Dónde viven?', '¿Ustedes dónde viven?'], x: 'Ustedes + viven (met -n).', fb: UDS_FB, card: UDS_CARD, tag: 'pronouns' }
    ]
  });

  /* 🥾 stamwisselaars: -e aan het eind bij -ar, of een klinker vergeten (piense, sirvs) */
  const stemFb0 = S.stemFb;
  S.stemFb = function (verb, ok) {
    const base = stemFb0(verb, ok);
    if (!KK[verb] || !ok) return base;
    const out = [], okb = S.check.bare(S.check.norm(ok));
    if (/ar$/.test(verb) && /a(s|n)?$/.test(okb)) {
      const e = okb.replace(/a(s|n)?$/, m => 'e' + m.slice(1));
      out.push({ has: e, tip: 'Een <b>-e</b> op het eind (<i>' + e + '</i>) is de subjuntivo («dat hij …»). Een -ar-werkwoord eindigt in een gewone zin op <b>-a</b>: <b>' + ok + '</b>. 🧠 pensar → piens<b>a</b>, net als habl<b>a</b>.' });
    }
    const miss = okb.replace(/[aeiou](s|n|mos)$/, '$1');
    if (miss !== okb) out.push({ has: miss, not: okb, tip: 'Er mist een klinker vóór de uitgang: <b>' + ok + '</b>. De uitgang is <b>-' + okb.match(/([aeiou](s|n|mos))$/)[1] + '</b>.' });
    return out.concat(base);
  };
  const PENS = (s, a, nl, wie) => ({ t: 'cloze', s, h: 'pensar', a: [a], nl, x: 'PIEN-s' + a.slice(-1 * (a.length - 5)) + ': e → ie, en een -ar-werkwoord houdt zijn -a.', fb: S.stemFb('pensar', a), card: S.klinkerKaart ? S.klinkerKaart('pensar') : undefined, tag: 'stem-change' });
  X('a1-07', {
    ex: [
      PENS('Mi esposa ___ que los tacos están muy buenos.', 'piensa', 'Mijn vrouw vindt de taco’s erg lekker.'),
      PENS('¿Tú qué ___?', 'piensas', 'Wat vind jij?'),
      PENS('Ellos ___ que el restaurante es caro.', 'piensan', 'Zij vinden het restaurant duur.'),
      PENS('Nosotros ___ comer aquí mañana.', 'pensamos', 'Wij denken erover morgen hier te eten.')
    ]
  });

  /* 👪 mi / mis: het ding beslist (net als gusta / gustan) */
  const MIS_Q = 'Tik eerst het ding aan waar het over gaat.';
  const MIS_FB = [
    { has: ['mi amigos', 'mi hermanos', 'mi hijos', 'mi padres', 'mi papas', 'tu amigos', 'tu hermanos', 'su hijos'], tip: 'Meer dingen of mensen → <b>mis / tus / sus</b>, met een s, net als het woord erachter: <i>mis amigos</i>.' },
    { has: ['mis amigo ', 'mis hermana ', 'mis casa', 'tus casa'], tip: 'Eén ding of persoon → <b>mi / tu / su</b>, zonder s: <i>mi casa</i>.' }
  ];
  const MIS = (s, a, w, nl) => ({ t: 'cloze', s, a: [a], o: [a, a.endsWith('s') ? a.slice(0, -1) : a + 's'], nl, fb: MIS_FB, tag: 'possessive',
    x: (/s$/.test(w) ? 'Meer dan één (' + w + ') → ' : 'Eén (' + w + ') → ') + a + '.',
    mark: { w, q: MIS_Q, bad: 'Zoek het woord ná het gat: wie of wat is van mij?', ok: '<b>' + w + '</b> is ' + (/s$/.test(w) ? 'meervoud → met s: <b>' + a + '</b>.' : 'enkelvoud → zonder s: <b>' + a + '</b>.') } });
  X('a1-03', {
    grammar: [{ t: 'mi of mis? Het ding beslist', es: 'mi amigo · mis amigos', html: '<p>Kijk niet naar jezelf, maar naar het <b>ding of de persoon erachter</b>, net als bij <i>gusta / gustan</i>:</p><ul><li>één → <b>mi / tu / su</b>: <i>mi amigo, tu casa, su hijo</i></li><li>meer → <b>mis / tus / sus</b>: <i>mis amigos, tus casas, sus hijos</i></li></ul><p>🧠 De s van <b>mis</b> en de s van ami<b>gos</b> horen bij elkaar: staat er een s achter, dan ook ervoor.</p>', table: [['één', 'meer'], ['mi amigo', 'mis amigos'], ['tu hermana', 'tus hermanas'], ['su hijo', 'sus hijos']], sum: 'mi/tu/su + één · mis/tus/sus + meer' }],
    ex: [
      MIS('Te presento a ___ amigos.', 'mis', 'amigos', 'Ik stel je voor aan mijn vrienden.'),
      MIS('___ hermana vive en Utrecht.', 'Mi', 'hermana', 'Mijn zus woont in Utrecht.'),
      MIS('¿Dónde viven ___ papás?', 'tus', 'papás', 'Waar wonen je ouders?'),
      MIS('___ hijos tienen ocho y diez años.', 'Mis', 'hijos', 'Mijn kinderen zijn acht en tien.'),
      MIS('Ella vive con ___ abuela.', 'su', 'abuela', 'Zij woont bij haar oma.'),
      MIS('Los sábados juego con ___ amigos.', 'mis', 'amigos', 'Op zaterdag speel ik met mijn vrienden.')
    ]
  });

  /* 🚲 manejar ↔ montar en bicicleta */
  const MAN_FB = [
    { has: ['manejar el bici', 'manejar la bici', 'manejo la bici', 'manejar bici', 'monejar'], tip: '<b>Manejar</b> (ma-ne-jar) is autorijden. Fietsen = <b>montar en bicicleta</b> (MX/AR ook: <i>andar en bici</i>).' },
    { has: ['montar en carro', 'monto en carro', 'monto el carro'], tip: 'Een auto <b>manejas</b>: <i>manejo el carro</i>. Montar en … is voor een fiets of een paard.' }
  ];
  X('a1-06', {
    ex: [
      { t: 'mc', q: '«Ik fiets graag.»', o: ['Me gusta montar en bicicleta.', 'Me gusta manejar la bicicleta.', 'Me gusta manejar.'], x: 'Fietsen = montar en bicicleta. Manejar = autorijden.', fb: MAN_FB, tag: 'vocab' },
      { t: 'mc', q: '«Ik rij elke dag in de auto naar mijn werk.»', o: ['Manejo al trabajo todos los días.', 'Monto en bicicleta al trabajo todos los días.'], x: 'Autorijden = manejar (Spanje: conducir).', fb: MAN_FB, tag: 'vocab' },
      { t: 'cloze', s: 'Los domingos me gusta ___ en bicicleta.', a: ['montar', 'andar'], nl: 'Op zondag fiets ik graag.', x: 'montar en bicicleta (MX/AR ook andar en bici).', fb: MAN_FB, tag: 'vocab' },
      { t: 'dict', s: 'Mi papá maneja y yo monto en bicicleta.', nl: 'Mijn vader rijdt auto en ik fiets.', h: '🎧 Schrijf de hele zin · ma-ne-ja', x: 'maneja (ma-ne-ja) · monto en bicicleta.', fb: MAN_FB.concat(SPELL), noTypo: true, tag: 'vocab' }
    ]
  });
  /* ---------- Lupe-rapport 29 dec (dinsdag-update, voorstellen door Claude uit het privé-rapport): zeventiende ronde ----------
     wederkerend (36%, al: beslisregel, dictee, koppelkaart) → ANDERE AANPAK: kijken wie het doet, met tekeningen van de
       dagelijkse routine (S.Pic.reflexiveItems, vaste oefeningen met picKey 'rx:…' in a1-08);
     recomendar met te/le vóór het gat («Te ___» → recomiendas) → het woordje vóór het gat is níet wie het doet: eerst de
       doener aantikken; ustedes → -n;
     gustar: «A nosotros les», «me gusta a pintar», «nos gustamos» → gerichte tips;
     regelmatige -ar met -ando of een valse klinkerwissel (bailandamos, llueges) → tip bij elke Vervoeg-vraag;
     «Ustedes eres» → tip; videojuegos als één woord. Beslisregels voor jugar, pensar, poder en llegar staan in beslisregels.js. */
  const RW29 = { v: '1.147.0', date: '2026-12-29T02:30:00Z' };
  S.reworked = S.reworked.concat([
    Object.assign({ tag: 'reflexive', unit: 'a1-08', what: 'ANDERE AANPAK wederkerend: kijken en zeggen met tekeningen van de routine (opstaan, douchen, tanden poetsen, aankleden, naar bed): wie doet het? → me/se/nos, met tengo que → levantarme; 7 vaste oefeningen met plaatje in a1-08 + strategie «Kijken en zeggen»' }, RW29),
    Object.assign({ ids: ['x|a1-08|15', 'x|a1-08|20', 'x|a1-08|12'], what: 'gerichte tip bij «cepillarse» (vervoegen: se cepillan) en vertaalhulp me visto' }, RW29),
    Object.assign({ tag: 'stem-change', unit: 'a1-07', ids: ['x|a1-07|21', 'x|a1-07|22', 'x|a1-07|36'], what: 'ANDERE AANPAK: het woordje vóór het gat (te/le/les) is níet wie het doet: eerst de doener aantikken, dan vervoegen (Te recomiendo = ik raad jou aan); 5 nieuwe invulzinnen; tip ustedes → -n' }, RW29),
    Object.assign({ ids: ['x|a1-06|4', 'x|a1-06|18', 'x|a1-06|27'], what: 'gerichte tip bij «A nosotros les», «me gusta a pintar» en «nos gustamos»' }, RW29),
    Object.assign({ ids: ['c|llegar|pres', 'c|bailar|pres', 'c|jugar|pres', 'c|pensar|pres', 'c|poder|pres', 'x|a1-01|5', 'w|a1-06|11'], what: 'beslisregels jugar/pensar/poder/llegar, tip bij -ando en valse klinkerwissel in het presente, «Ustedes eres» → son, videojuegos als één woord' }, RW29)
  ]);

  /* ⏰ wederkerend met een plaatje */
  const RX_FB = [
    { has: ['levantarme', 'ducharme', 'vestirme', 'acostarme', 'despertarme', 'cepillarme'], not: ['tengo que', 'quiero', 'voy a', 'necesito'], tip: 'Er staat géén tengo que / quiero vóór → zelf vervoegen, met <b>me</b> ervoor: <i>me levanto</i>.' },
    { has: ['levantarse', 'ducharse', 'vestirse', 'acostarse', 'cepillarse', 'despertarse'], tip: 'De vorm op <b>-se</b> is de woordenboekvorm. Kijk wie het doet en vervoeg: ellos → <b>se cepillan</b>, yo → <b>me</b> cepillo.' },
    { has: ['me levanta', 'me ducha', 'me viste', 'me acuesta'], tip: 'Bij <b>me</b> (ik) hoort de vorm op <b>-o</b>: <i>me levanto, me ducho, me visto, me acuesto</i>.' },
    { has: ['se cepilla', 'se levanta', 'se ducha', 'se acuesta', 'se viste'], not: ['se cepillan', 'se levantan', 'se duchan', 'se acuestan', 'se visten'], tip: 'Twee mensen of meer → vorm op <b>-n</b>: <i>se cepillan, se levantan</i>.' }
  ];
  const RXP = (key, s, a, nl, x) => ({ t: 'cloze', s, a: [a], nl, picKey: key, fb: RX_FB, x, tag: 'reflexive' });
  X('a1-08', {
    ex: [
      RXP('rx:levantarse:sofia:6:30', '—¿A qué hora te levantas? —___ a las seis y media.', 'Me levanto', '—Hoe laat sta je op? —Ik sta om half zeven op.', 'Je praat over jezelf → me levanto.'),
      RXP('rx:ducharse:mateo', 'Mateo ___ por la mañana.', 'se ducha', 'Mateo doucht ’s ochtends.', 'Eén ander → se ducha.'),
      RXP('rx:cepillarse:lucia,diego', 'Lucía y Diego ___ los dientes.', 'se cepillan', 'Lucía en Diego poetsen hun tanden.', 'Twee mensen → se cepillan.'),
      RXP('rx:vestirse:andres', 'Primero ___ y después desayuno.', 'me visto', 'Eerst kleed ik me aan en daarna ontbijt ik.', 'Yo → me visto (vestir: e → i, ⚠️ uitzondering: stamwisselaar).'),
      RXP('rx:acostarse:juliana,facundo', 'Nosotros ___ a las once.', 'nos acostamos', 'Wij gaan om elf uur naar bed.', 'Nosotros → nos acostamos (buiten de laars: geen ue).'),
      RXP('rx:despertarse:catalina:5:00', 'Mañana tengo que ___ a las cinco.', 'despertarme', 'Morgen moet ik om vijf uur wakker worden.', 'Na tengo que → infinitief met me erachter.'),
      { t: 'mc', q: '«Hoe laat gaan jullie naar bed?»', o: ['¿A qué hora se acuestan ustedes?', '¿A qué hora os acostáis?', '¿A qué hora se acuesta usted?'], picKey: 'rx:acostarse:mateo,lucia', x: 'Jullie = ustedes → se acuestan (met -n).', fb: UDS_FB, tag: 'reflexive' }
    ]
  });
  (function () {
    const e15 = S.C.get('a1-08').ex[15]; if (e15 && e15.s === 'Mis hijos ___ los dientes después de comer.') { e15.fb = RX_FB.concat(e15.fb || []); e15.x = e15.x || 'Mis hijos = ellos → se cepillan.'; }
    const e12 = S.C.get('a1-08').ex[12]; if (e12 && e12.t === 'tr') e12.x = e12.x || 'zich aankleden = vestirse → yo: me visto (e → i). ontbijten = desayunar → desayuno.';
  })();

  /* 👉 wie doet het? Het woordje vóór het gat (te/le/les/me) is níet de doener */
  const DOER_Q = 'Tik eerst aan wie het dóét.';
  const DOER_CARD = '<b>Te / le / les / me vóór het werkwoord = aan wie</b> (wie het krijgt), niet wie het doet.<br><i>Te recomiendo</i> = <b>ik</b> raad <b>jou</b> aan. Wie het doet zie je aan de uitgang (-o = ik) of aan het woord in de zin (ustedes, yo).';
  const DOER = (s, a, h, nl, doer, bad) => ({ t: 'cloze', s, h, a: [a], nl, tag: 'stem-change', card: DOER_CARD,
    fb: [{ has: bad, tip: 'Het woordje vóór het gat is aan wíe. Wie doet het? <b>' + doer + '</b> → <b>' + a + '</b>.' }].concat(S.stemFb(h.split(',')[0], a)),
    mark: { w: doer === 'yo (ik)' ? (/^\S+ /.exec(s) || [s.split(' ')[0]])[0].trim() : doer.split(' ')[0], q: DOER_Q, bad: 'Zoek wie het doet, niet aan wie.', ok: 'Juist: <b>' + doer + '</b> doet het → <b>' + a + '</b>.' } });
  X('a1-07', {
    ex: [
      DOER('Le ___ la sopa de tortilla.', 'recomiendo', 'recomendar, yo', 'Ik raad u de tortillasoep aan.', 'yo (ik)', ['recomienda', 'recomiendas']),
      DOER('Les ___ el pollo con mole.', 'recomiendo', 'recomendar, yo', 'Ik raad jullie de kip met mole aan.', 'yo (ik)', ['recomiendan', 'recomienda']),
      DOER('Te ___ un café, ¿sí?', 'pido', 'pedir, yo', 'Ik bestel een koffie voor je, goed?', 'yo (ik)', ['pides', 'pide']),
      DOER('¿Qué nos ___ ustedes?', 'recomiendan', 'recomendar', 'Wat raden jullie ons aan?', 'ustedes', ['recomienda', 'recomendamos']),
      DOER('¿Me ___ usted más agua?', 'sirve', 'servir', 'Schenkt u mij meer water in?', 'usted', ['sirvo', 'sirves'])
    ]
  });
  // de mark-stap zoekt een woord in de zin: bij «yo» staat de doener er niet, dan tik je het woordje vóór het gat aan als «niet de doener»
  S.C.get('a1-07').ex.slice(-5).forEach(e => { if (/^yo/.test(e.h.split(', ')[1] || '')) e.mark = { w: e.s.split(' ')[0], q: 'Tik het woordje aan dat zegt aan wíe (niet wie het doet).', bad: 'Zoek het woordje vóór het gat: te, le, les.', ok: '<b>' + e.s.split(' ')[0] + '</b> = aan wie. Wie doet het dan? Ik (yo) → <b>' + e.a[0] + '</b>.' }; });
  (function () {
    const ex = S.C.get('a1-07').ex;
    const e22 = ex.find(e => e.s === 'Te ___ los tacos al pastor.'), e21 = ex.find(e => e.s === '¿Qué ___ ustedes?');
    if (e22) { e22.fb = [{ has: 'recomiendas', tip: '<b>Te</b> = aan jóú. Wie raadt aan? Ik (yo) → <b>recomiendo</b>.' }].concat(e22.fb || []); e22.card = DOER_CARD; }
    if (e21) e21.fb = [{ has: 'recomienda', tip: '<b>Ustedes</b> is meer dan één persoon → met <b>-n</b>: <b>recomiendan</b>.' }].concat(e21.fb || []);
    const e36 = ex[36]; if (e36 && e36.t === 'tr') e36.fb = [{ has: ['recomianda', 'recomenda', 'recomende', 'recomiende'], tip: 'recomendar: e → <b>ie</b>, en usted eindigt op <b>-a</b>: <b>¿Qué recomienda?</b> (re-co-MIEN-da). <i>Usted</i> mag weg.' }].concat(e36.fb || []);
  })();

  /* 💗 gustar: drie gerichte tips */
  (function () {
    const ex = S.C.get('a1-06').ex;
    const e4 = ex[4], e18 = ex[18], e27 = ex[27];
    if (e4 && e4.s === 'A nosotros ___ encanta viajar.') e4.fb = [{ has: 'les', tip: '<b>A nosotros</b> → <b>nos</b>. 🧠 Zelfde begin: <b>nos</b>otros ↔ <b>nos</b>. Les is voor ellos/ustedes.' }].concat(e4.fb || []);
    if (e18 && e18.t === 'tr') e18.fb = [{ has: ['gusta a', 'encanta a'], tip: 'Na <b>me gusta</b> komt de infinitief meteen, zonder <i>a</i>: <b>me gusta pintar</b>.' }].concat(e18.fb || []);
    if (e27 && e27.t === 'tr') e27.fb = [{ has: ['gustamos', 'gustan el', 'encantamos'], tip: 'Gustar vervoeg je niet naar wie het leuk vindt. Wij → <b>nos</b>, en het ding (el fútbol, één ding) → <b>gusta</b>: <b>Nos gusta el fútbol.</b>' }].concat(e27.fb || []);
  })();

  /* 👥 Ustedes eres → son */
  (function () { const e = S.C.get('a1-01').ex[5]; if (e && e.s === 'Ustedes ___ de Colombia.') { e.fb = [{ has: 'eres', tip: '<b>Eres</b> is voor tú (één persoon). <b>Ustedes</b> = meer personen → <b>son</b>, met -n.' }].concat(UDS_FB); e.card = UDS_CARD; } })();

  /* 🎮 videojuegos */
  (function () { const w = S.C.get('a1-06').vocab[11]; if (w && w[0] === 'los videojuegos') w[2] = 'één woord: video + juegos (juego = spel) · Me gustan los videojuegos.'; })();
  /* ---------- Lupe-rapport 29 dec, tweede run (21:00): alleen wat sinds vannacht nieuw is ----------
     debajo ↔ encima verwisseld (meerkeuze, na v1.69.1) → ANDERE AANPAK: kijken waar de kat zit (tekening, S.Pic.prepItems)
       in plaats van vertalen; ezelsbrug de-BA-jo = naar beneden, en-CI-ma = de top (cima);
     «se vistan» (vestirse) → tip: -a/-an is de subjuntivo, -ir in het presente eindigt op -e/-en (zie beslisregels.js). */
  const RW29b = { v: '1.148.0', date: '2026-12-29T21:30:00Z' };
  S.reworked = S.reworked.concat([
    Object.assign({ tag: 'prepositions', unit: 'a1-04', ids: ['x|a1-04|17'], what: 'ANDERE AANPAK plaatswoorden: kijk waar de kat zit (getekend: encima / debajo / al lado / detrás / delante de la mesa), ezelsbrug de-BA-jo = naar beneden; 6 vaste oefeningen met plaatje + strategie «Kijken en zeggen»' }, RW29b),
    Object.assign({ ids: ['c|vestirse|pres'], what: 'tip bij -a/-an aan het eind van een wederkerend -ir-werkwoord (se vistan → se visten)' }, RW29b)
  ]);
  const PR_FB = [
    { has: 'encima', tip: '<b>Encima de</b> = óp (bovenop). Zit de kat eronder? Dan <b>debajo de</b>. 🧠 de-BA-jo = naar beneden.' },
    { has: 'debajo', tip: '<b>Debajo de</b> = onder. Zit de kat erop? Dan <b>encima de</b>. 🧠 en-CI-ma: de top (cima) van een berg.' },
    { has: 'hay', tip: 'Waar een bekend ding of dier is (<i>el gato</i>) → <b>está</b>, niet hay.' }
  ];
  const PRP = (pos, a, nl) => ({ t: 'cloze', s: 'El gato está ___ la mesa.', a: [a], nl, picKey: 'pr:' + pos, fb: PR_FB, x: 'Kijk naar de tekening: ' + nl.toLowerCase(), tag: 'prepositions' });
  X('a1-04', {
    ex: [
      PRP('debajo', 'debajo de', 'De kat zit onder de tafel.'),
      PRP('encima', 'encima de', 'De kat zit op de tafel.'),
      PRP('lado', 'al lado de', 'De kat zit naast de tafel.'),
      PRP('detras', 'detrás de', 'De kat zit achter de tafel.'),
      { t: 'mc', q: '¿Dónde está el gato?', o: ['Debajo de la mesa.', 'Encima de la mesa.', 'Al lado de la mesa.'], picKey: 'pr:debajo', fb: PR_FB, x: 'Onder = debajo de.', tag: 'prepositions' },
      { t: 'mc', q: '¿Dónde está el gato?', o: ['Encima de la mesa.', 'Debajo de la mesa.', 'Detrás de la mesa.'], picKey: 'pr:encima', fb: PR_FB, x: 'Op = encima de.', tag: 'prepositions' }
    ]
  });
  (function () { const e = S.C.get('a1-04').ex[17]; if (e && e.q === 'De kat zit ónder de tafel:') { e.picKey = 'pr:debajo'; e.fb = PR_FB; } })();
})(window.SPT);
