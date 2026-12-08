/* 📖 Leermethodes: uitlegpagina #/methodes (S.Methods).
   Legt in gewone taal uit welke andere aanpakken de app inzet bij hardnekkige fouten (js/strategie.js, S.Strat.LIST):
   wat je doet, waarom het werkt (kort, met de leerwetenschap erachter), wanneer de app hem kiest en hoe de app meet
   of hij bij jóu werkt. Taalonafhankelijk: de voorbeelden noemen geen taal, de docent heet zoals in de cursus.
   Een nieuwe strategie in S.Strat.LIST krijgt hier een tekst in TXT (tests/run.js controleert dat).
   Zonder tekst toont de pagina alleen de korte omschrijving uit LIST. */
(function (S) {
  'use strict';
  const { U } = S;
  const h = U.h;
  const dn = s => (S.docentNaam ? S.docentNaam(s) : s);

  /* Per strategie: hoe (wat je in de ronde doet), waarom (leerwetenschap), wanneer (wanneer de app hem kan en kiest), bron. */
  const TXT = {
    regel: {
      hoe: ['Je krijgt eerst één korte regel, een ezelsbruggetje of de uitleg uit de les die precies bij dit onderwerp hoort.', 'Daarna pas je de regel stap voor stap toe: eerst makkelijke vragen, dan moeilijkere. Bij een werkwoord zie je eerst de hele rij en vul je daarna de vormen zelf in.'],
      waarom: 'Als je bij elke vraag opnieuw moet raden, gebruik je je geheugen voor het zoeken in plaats van het leren. Eén duidelijke beslisregel geeft je een vast houvast: «als …, dan …». Onderzoek naar taalonderwijs laat zien dat expliciete uitleg over vorm, gevolgd door oefenen, beter werkt dan alleen veel voorbeelden zien. Belangrijk is dat de uitleg kort is en meteen wordt toegepast.',
      wanneer: 'Kan bij elk onderwerp met minstens 3 oefeningen en een regel of uitleg in de les, en bij elke werkwoordstijd. Staat er voor dit onderwerp een speciale beslisregel klaar, dan begint de app meestal hiermee.',
      bron: 'Expliciete instructie (Norris & Ortega, 2000) · cognitieve belasting (Sweller)'
    },
    contrast: {
      hoe: ['Je ziet eerst de varianten naast elkaar in een tabelletje, met per vorm een voorbeeldzin.', 'Daarna krijg je steeds twee of drie bijna dezelfde zinnen en kies je de goede. Het goede antwoord wisselt steeds, dus je kunt niet op de automatische piloot.'],
      waarom: 'Fouten ontstaan vaak doordat twee vormen op elkaar lijken. Als je ze apart leert, zie je het verschil niet. Door ze direct naast elkaar te zetten, valt het verschil op: je hersenen leren waaraan je de goede vorm herkent. Vragen door elkaar (in plaats van tien keer dezelfde soort) is lastiger, maar blijft beter hangen.',
      wanneer: 'Kan als er minstens 3 invuloefeningen met keuzes zijn, of bij een werkwoordstijd met minstens 3 verschillende vormen.',
      bron: 'Opvallen van het verschil (Schmidt, 1990) · door elkaar oefenen (Kornell & Bjork, 2008)'
    },
    fouten: {
      hoe: ['Je ziet je eigen laatste fouten: jouw antwoord doorgestreept, het goede antwoord ernaast. Ook fouten uit gesprekken met Lupe staan erbij.', 'Je kijkt of je een patroon ziet. Daarna krijg je precies die vragen opnieuw, aangevuld met een paar nieuwe.'],
      waarom: 'Een fout die je bewust bekijkt, onthoud je beter dan een fout die je snel wegklikt. Als je je eigen antwoord naast het goede ziet, merk je wát je steeds doet (bijvoorbeeld steeds dezelfde vorm kiezen). En wie zeker wist dat iets goed was en dan ontdekt dat het fout is, onthoudt de verbetering juist extra goed.',
      wanneer: 'Kan pas als er van dit onderwerp minstens 2 fouten bewaard zijn.',
      bron: 'Correctieve feedback (Lyster & Saito, 2010) · hypercorrectie-effect (Butterfield & Metcalfe, 2001)'
    },
    bouw: {
      hoe: ['Geen keuzes: je zet woorden zelf in de goede volgorde, typt zinnen in en vertaalt.', 'Bij een werkwoord typ je de hele rij in vaste volgorde, twee keer achter elkaar.'],
      waarom: 'Herkennen is makkelijker dan zelf maken. Bij meerkeuze kun je goed scoren zonder het echt te kunnen. Als je het zelf moet bedenken en opschrijven, moet je hersenen het antwoord echt ophalen. Dat kost meer moeite, en juist die moeite zorgt dat het blijft hangen. Bovendien merk je bij het zelf maken pas waar je twijfelt.',
      wanneer: 'Kan als er genoeg hele zinnen of vertaaloefeningen bij dit onderwerp zijn, en bij elke werkwoordstijd.',
      bron: 'Generatie-effect (Slamecka & Graf, 1978) · output-hypothese (Swain, 1985)'
    },
    dictee: {
      hoe: ['Je hoort een hele zin en schrijft hem op.', 'Daarna volgen nog een paar gewone vragen over hetzelfde onderwerp.'],
      waarom: 'Bij invuloefeningen kijk je naar één gat in de zin. Bij een dictee hoor je het patroon in zijn geheel, zoals het in een echt gesprek klinkt. Je verbindt klank, betekenis en spelling tegelijk, en dat geeft je geheugen meer haakjes om het aan op te hangen. Dit helpt vooral als je het op papier wel weet, maar in het echt niet hoort of zegt.',
      wanneer: 'Kan als er minstens 3 hele zinnen van 3 tot 10 woorden bij dit onderwerp zijn, en bij elke werkwoordstijd.',
      bron: 'Dubbele codering (Paivio) · dictee als geïntegreerde oefening (Oller)'
    },
    spreid: {
      hoe: ['Geen lange ronde, maar vijf dagen lang elke dag 3 korte vragen. Ze staan klaar bij je zwakke punten en op Hoy.', 'Eerst komen de vragen die je fout had, aangevuld met andere.'],
      waarom: 'Dit is een van de best onderzochte effecten in de leerwetenschap: wat je over meerdere dagen verspreid oefent, onthoud je veel langer dan wat je in één keer stampt. Tussen de oefendagen vergeet je een beetje, en dat het dan weer terughalen moeite kost, versterkt het geheugen.',
      wanneer: 'Kan bij elk onderwerp met minstens 3 oefeningen en bij elke werkwoordstijd. De vijf dagen moeten binnen tien dagen vallen.',
      bron: 'Spreidingseffect (Ebbinghaus; Cepeda e.a., 2006)'
    },
    beeld: {
      hoe: ['Je ziet een getekend plaatje: een klok met de tijd eronder, of een straatje met een roze speld bij een gebouw.', 'Je zegt (kiest of typt) wat je ziet: «Son las cuatro menos cuarto», «Está al lado del banco», «Va al mercado». Steeds met een korte uitleg erbij als het misgaat.'],
      waarom: 'Een vorm die je alleen als regel kent, blijft abstract. Koppel je hem aan een beeld (deze klok, dít straatje), dan heeft je geheugen twee sporen: woorden én plaatje. Dat heet dubbele codering. Bovendien moet je eerst kijken wat er staat (een el-woord of een la-woord, het uur vóór of na) en dat dwingt je precies de beslissing te nemen die steeds misgaat.',
      wanneer: 'Kan bij klokkijken en bij al / del, in cursussen met Spaans als doeltaal. Bij gewone klokkijkvragen met een tijd erin staat de klok voortaan ook getekend.',
      bron: 'Dubbele codering (Paivio, 1971) · multimediaal leren (Mayer, 2009)'
    },
    lupe: {
      hoe: ['Lupe krijgt te horen wat je steeds fout doet en wat al geprobeerd is.', 'Je docent legt het op een andere manier uit dan in de les: met één ezelsbruggetje, twee contrastvoorbeelden en uitzonderingen duidelijk benoemd. Daarna volgen drie korte vragen, één voor één.'],
      waarom: 'Soms past een uitleg gewoon niet bij hoe jij denkt. Een andere uitleg, met andere voorbeelden, kan dan ineens «klik» geven. In een gesprek kun je ook doorvragen («waarom niet …?»), en zelf uitleggen waarom iets zo is helpt je het beter te begrijpen.',
      wanneer: 'Kan alleen als de AI-docent is ingesteld (Perfil › Instellingen).',
      bron: 'Zelfverklaring en uitleggen (Chi e.a., 1994) · één-op-één begeleiding (Bloom, 1984)'
    }
  };


  /* Dezelfde teksten in het Spaans, voor cursussen met Spaanse uitleg (en-es, nl-es). Latijns-Amerikaans. */
  const TXT_ES = {
    regel: {
      hoe: ['Primero recibes una regla corta, un truco para recordar o la explicación de la lección que corresponde justo a este tema.', 'Luego aplicas la regla paso a paso: primero preguntas fáciles, después más difíciles. Con un verbo ves primero toda la fila y luego llenas tú las formas.'],
      waarom: 'Si en cada pregunta tienes que adivinar otra vez, usas la memoria para buscar en lugar de aprender. Una regla clara para decidir te da un punto fijo: «si …, entonces …». La investigación sobre la enseñanza de idiomas muestra que explicar la forma de manera explícita, y luego practicar, funciona mejor que solo ver muchos ejemplos. Lo importante es que la explicación sea corta y se aplique enseguida.',
      wanneer: 'Se puede con cualquier tema que tenga por lo menos 3 ejercicios y una regla o explicación en la lección, y con cualquier tiempo verbal. Si para este tema hay una regla especial preparada, la app casi siempre empieza con esta.',
      bron: 'Instrucción explícita (Norris y Ortega, 2000) · carga cognitiva (Sweller)'
    },
    contrast: {
      hoe: ['Primero ves las variantes lado a lado en una tablita, con una frase de ejemplo para cada forma.', 'Luego te salen dos o tres frases casi iguales y eliges la correcta. La respuesta correcta cambia todo el tiempo, así que no puedes ir en piloto automático.'],
      waarom: 'Muchos errores pasan porque dos formas se parecen. Si las aprendes por separado, no ves la diferencia. Al ponerlas una al lado de la otra, la diferencia salta a la vista: tu cerebro aprende en qué reconocer la forma correcta. Mezclar las preguntas (en lugar de diez veces el mismo tipo) cuesta más, pero se queda mejor.',
      wanneer: 'Se puede si hay por lo menos 3 ejercicios de llenar espacios con opciones, o con un tiempo verbal que tenga por lo menos 3 formas distintas.',
      bron: 'Notar la diferencia (Schmidt, 1990) · práctica mezclada (Kornell y Bjork, 2008)'
    },
    fouten: {
      hoe: ['Ves tus últimos errores: tu respuesta tachada y la correcta al lado. También salen los errores de tus conversaciones con Lupe.', 'Buscas si hay un patrón. Luego te salen justo esas preguntas otra vez, con algunas nuevas.'],
      waarom: 'Un error que miras con atención lo recuerdas mejor que uno que pasas rápido. Al ver tu respuesta junto a la correcta, notas qué haces una y otra vez (por ejemplo, elegir siempre la misma forma). Y quien estaba seguro de que algo era correcto y descubre que estaba mal, recuerda la corrección todavía mejor.',
      wanneer: 'Solo se puede cuando hay por lo menos 2 errores guardados de este tema.',
      bron: 'Retroalimentación correctiva (Lyster y Saito, 2010) · efecto de hipercorrección (Butterfield y Metcalfe, 2001)'
    },
    bouw: {
      hoe: ['Sin opciones: ordenas tú las palabras, escribes frases y traduces.', 'Con un verbo escribes toda la fila en orden fijo, dos veces seguidas.'],
      waarom: 'Reconocer es más fácil que producir. Con opciones múltiples puedes sacar buena nota sin saberlo de verdad. Si tienes que pensarlo y escribirlo tú, tu cerebro tiene que recuperar la respuesta de verdad. Eso cuesta más esfuerzo, y justo ese esfuerzo hace que se quede. Además, al producirlo tú notas dónde dudas.',
      wanneer: 'Se puede si hay suficientes frases completas o ejercicios de traducción de este tema, y con cualquier tiempo verbal.',
      bron: 'Efecto de generación (Slamecka y Graf, 1978) · hipótesis del output (Swain, 1985)'
    },
    dictee: {
      hoe: ['Escuchas una frase completa y la escribes.', 'Luego vienen unas preguntas normales del mismo tema.'],
      waarom: 'En los ejercicios de llenar espacios miras un solo hueco en la frase. En un dictado oyes el patrón completo, como suena en una conversación de verdad. Unes sonido, significado y ortografía al mismo tiempo, y eso le da a tu memoria más ganchos. Ayuda sobre todo si en papel lo sabes, pero en la vida real no lo oyes ni lo dices.',
      wanneer: 'Se puede si hay por lo menos 3 frases completas de 3 a 10 palabras de este tema, y con cualquier tiempo verbal.',
      bron: 'Doble codificación (Paivio) · el dictado como ejercicio integrado (Oller)'
    },
    spreid: {
      hoe: ['No es una ronda larga, sino cinco días con 3 preguntas cortas al día. Te esperan en tus puntos débiles y en Hoy.', 'Primero salen las preguntas que fallaste, y luego otras.'],
      waarom: 'Es uno de los efectos mejor estudiados de la ciencia del aprendizaje: lo que practicas repartido en varios días lo recuerdas mucho más tiempo que lo que estudias de golpe. Entre un día y otro olvidas un poco, y el esfuerzo de recordarlo otra vez fortalece la memoria.',
      wanneer: 'Se puede con cualquier tema que tenga por lo menos 3 ejercicios y con cualquier tiempo verbal. Los cinco días tienen que caer dentro de diez días.',
      bron: 'Efecto de espaciado (Ebbinghaus; Cepeda y otros, 2006)'
    },
    beeld: {
      hoe: ['Ves un dibujo: un reloj con la hora debajo, o una calle con un alfiler rosa en un edificio.', 'Dices (eliges o escribes) lo que ves: «Son las cuatro menos cuarto», «Está al lado del banco», «Va al mercado». Siempre con una explicación corta si te equivocas.'],
      waarom: 'Una forma que solo conoces como regla se queda abstracta. Si la unes a una imagen (este reloj, esta calle), tu memoria tiene dos caminos: palabras e imagen. Eso se llama codificación dual. Además primero tienes que mirar qué hay (una palabra con el o con la, la hora antes o después), y eso te obliga a tomar justo la decisión que siempre sale mal.',
      wanneer: 'Se puede con la hora y con al / del, en cursos donde aprendes español. En las preguntas normales sobre la hora con una hora escrita, ahora también sale el reloj dibujado.',
      bron: 'Codificación dual (Paivio, 1971) · aprendizaje multimedia (Mayer, 2009)'
    },
    lupe: {
      hoe: ['Lupe se entera de qué fallas una y otra vez y qué ya se probó.', 'Tu profe te lo explica de otra manera que en la lección: con un truco para recordar, dos ejemplos de contraste y las excepciones nombradas claramente. Luego vienen tres preguntas cortas, una por una.'],
      waarom: 'A veces una explicación simplemente no encaja con cómo piensas tú. Otra explicación, con otros ejemplos, de repente puede hacer «clic». En una conversación también puedes preguntar más («¿por qué no …?»), y explicar tú mismo por qué algo es así te ayuda a entenderlo mejor.',
      wanneer: 'Solo se puede si la profe con IA está configurada (Perfil › Ajustes).',
      bron: 'Autoexplicación (Chi y otros, 1994) · tutoría uno a uno (Bloom, 1984)'
    }
  };
  const ES = !!(S.course && S.course.ui === 'es');
  const L = (nl, es) => (ES ? es : nl);
  const nm = s => dn(ES && s.es ? s.es[0] : s.name), wh = s => dn(ES && s.es ? s.es[1] : s.what);
  /** Wat de app bij jou al gemeten heeft voor één methode (of null). */
  function mine(id) {
    const o = S.Strat && S.Strat.stats()[id]; if (!o || !o.n) return null;
    const open = o.n - o.done;
    const parts = [o.werkt ? '✅ ' + o.werkt + L('× werkt', '× funciona') : '', o.beetje ? '↗️ ' + o.beetje + L('× een beetje', '× un poco') : '', o.niet ? '✖️ ' + o.niet + L('× niet', '× no') : '', open ? '⏳ ' + open + L('× nog bezig', '× en curso') : '', o.sticks ? '📌 ' + o.sticks + L('× blijft hangen', '× se queda') : ''].filter(Boolean);
    return h('div', { class: 'mt-mine' + (o.status ? ' off' : '') }, h('b', null, L('Bij jou: ', 'Contigo: ')), o.n + L('× ingezet · ', '× usada · ') + parts.join(' · '),
      o.status === 'uit' ? h('div', null, L('🚫 Uitgezet: werkt bij jou niet, de app stelt hem niet meer voor (zelf kiezen kan nog).', '🚫 Desactivada: a ti no te funciona, la app ya no la propone (todavía puedes elegirla tú).')) : o.status === 'weinig' ? h('div', null, L('🔻 Helpt bij jou weinig: komt minder vaak terug.', '🔻 Te ayuda poco: sale menos seguido.')) : null);
  }

  /* ---------- 📜 Mijn rondes: wat je gedaan hebt en wat het deed ---------- */
  const pcN = x => (x == null ? '?' : Math.round(x * 100) + '%');
  const when = ms => new Date(ms).toLocaleDateString(S.LOC || 'nl-NL', { day: 'numeric', month: 'short' }) + ', ' + new Date(ms).toLocaleTimeString(S.LOC || 'nl-NL', { hour: '2-digit', minute: '2-digit' });
  const VERD = () => ({ open: L('⏳ Nog geen oordeel', '⏳ Todavía sin resultado'), werkt: L('✅ Werkt', '✅ Funciona'), beetje: L('↗️ Helpt een beetje', '↗️ Ayuda un poco'), niet: L('✖️ Hielp niet', '✖️ No ayudó') });
  function roundRow(r) {
    const X = S.Strat, t = r.t, v = r.v, AF = X.AFTER || 12;
    const inRound = r.s.id === 'lupe' ? L('💬 Gesprek met Lupe', '💬 Conversación con Lupe')
      : t.in[1] ? L('In de ronde: ' + t.in[0] + ' van ' + t.in[1] + ' goed', 'En la ronda: ' + t.in[0] + ' de ' + t.in[1] + ' correctas') : L('In de ronde: nog geen antwoorden', 'En la ronda: todavía sin respuestas');
    const drip = r.s.id === 'spreid' && r.days != null ? L(' · dag ' + r.days + ' van ' + X.DRIP_DAYS, ' · día ' + r.days + ' de ' + X.DRIP_DAYS) : '';
    const bar = (lab, val, sub) => h('div', { class: 'mt-rv' }, h('small', { class: 'muted' }, lab), h('b', null, pcN(val)), sub ? h('small', { class: 'muted' }, sub) : null,
      h('span', { class: 'mt-rbar' }, h('i', { style: { width: (val == null ? 0 : Math.max(3, Math.round(val * 100))) + '%' } })));
    const effect = h('div', { class: 'mt-reff' },
      bar(L('Vóór', 'Antes'), v.before, L('laatste antwoorden', 'últimas respuestas')),
      h('span', { class: 'mt-rarrow', 'aria-hidden': 'true' }, '→'),
      bar(L('Ná', 'Después'), v.n ? v.after : null, v.n ? L(v.n + ' van max. ' + AF + ' antwoorden', v.n + ' de máx. ' + AF + ' respuestas') : L('nog geen antwoorden', 'todavía sin respuestas')));
    let note;
    if (v.state === 'open') note = L('Na de ronde heb je ' + v.n + ' van de minstens 4 gewone antwoorden over dit onderwerp gegeven. Oefen het in je lessen, herhaling of zwakke punten; dan zie je hier het effect.',
      'Después de la ronda diste ' + v.n + ' de las por lo menos 4 respuestas normales sobre este tema. Practícalo en tus lecciones, repaso o puntos débiles y aquí verás el efecto.');
    else {
      const d = v.after - (v.before == null ? 0.5 : v.before), pp = Math.round(d * 100);
      note = L((pp >= 0 ? '+' : '') + pp + ' procentpunt ten opzichte van vóór de ronde.', (pp >= 0 ? '+' : '') + pp + ' puntos respecto a antes de la ronda.');
    }
    const later = t.ld[1] >= 3 ? (v.sticks ? L('📌 Een dag later: ' + t.ld[0] + ' van ' + t.ld[1] + ' goed, het blijft hangen', '📌 Un día después: ' + t.ld[0] + ' de ' + t.ld[1] + ' correctas, se te queda') : L('💨 Een dag later: ' + t.ld[0] + ' van ' + t.ld[1] + ' goed, het zakt weer weg', '💨 Un día después: ' + t.ld[0] + ' de ' + t.ld[1] + ' correctas, se te vuelve a olvidar'))
      : L('📅 Een dag later: nog niet gemeten' + (t.ld[1] ? ' (' + t.ld[1] + ' van 3 antwoorden)' : '') + '. Dat gebeurt vanzelf als je dit op een andere dag weer oefent.', '📅 Un día después: todavía sin medir' + (t.ld[1] ? ' (' + t.ld[1] + ' de 3 respuestas)' : '') + '. Pasa solo cuando lo practiques otro día.');
    return h('div', { class: 'mt-round mt-r-' + v.state },
      h('div', { class: 'mt-rhead' }, h('span', { class: 'mt-ric', 'aria-hidden': 'true' }, r.s.icon),
        h('div', { class: 'grow' }, h('b', null, nm(r.s)), h('small', { class: 'muted' }, r.label + ' · ' + when(t.t))),
        h('span', { class: 'mt-rchip' }, VERD()[v.state])),
      h('div', { class: 'small' }, inRound + drip),
      effect,
      h('p', { class: 'small muted mt-rnote' }, note),
      h('p', { class: 'small mt-rnote' }, later));
  }
  function roundsSection() {
    const X = S.Strat; if (!X || !X.rounds) return null;
    const R = X.rounds(), LS = X.LIST;
    const sec = h('section', { class: 'sec', id: 'mt-rondes' }, h('h2', { class: 'sec-title' }, L('📜 Mijn rondes', '📜 Mis rondas')));
    if (!R.length) {
      sec.append(h('div', { class: 'card' }, h('p', { class: 'small' }, L('Je hebt nog geen ronde met een andere aanpak gedaan. Zodra een onderwerp hardnekkig is, zie je bij je zwakke punten een knop «Probeer: …». Elke ronde die je daar doet, komt hier te staan met het effect.', 'Todavía no hiciste ninguna ronda con otra forma. Cuando un tema se vuelva persistente, verás en tus puntos débiles un botón «Prueba: …». Cada ronda que hagas ahí aparece aquí con su efecto.')),
        h('a', { class: 'btn ghost', href: '#/zwak' }, L('🎯 Mijn zwakke punten', '🎯 Mis puntos débiles'))));
      return sec;
    }
    const used = new Set(R.map(r => r.s.id)), cnt = k => R.filter(r => r.v.state === k).length;
    const tile = (n, lab) => h('div', { class: 'mt-tile' }, h('b', null, n), h('small', null, lab));
    sec.append(h('div', { class: 'mt-tiles' },
      tile(R.length, L(R.length === 1 ? 'ronde gedaan' : 'rondes gedaan', R.length === 1 ? 'ronda hecha' : 'rondas hechas')),
      tile(used.size + '/' + LS.length, L('methodes geprobeerd', 'métodos probados')),
      tile(cnt('werkt'), L('✅ werkt', '✅ funciona')),
      tile(cnt('open'), L('⏳ nog geen oordeel', '⏳ sin resultado aún'))));
    // per methode: hoe vaak
    sec.append(h('div', { class: 'card mt-permethod' }, h('b', { class: 'small' }, L('Per methode', 'Por método')),
      LS.map(s => { const n = R.filter(r => r.s.id === s.id).length; return h('a', { class: 'mt-pm' + (n ? '' : ' none'), href: '#/methodes/' + s.id, onclick: e => { e.preventDefault(); const el = document.getElementById('mt-' + s.id); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); } }, h('span', null, s.icon + ' ' + nm(s)), h('b', null, n ? n + '×' : L('nog niet', 'todavía no'))); })));
    const SHOW = 6, list = h('div', { class: 'mt-rounds' }, R.slice(0, SHOW).map(roundRow));
    sec.append(list);
    if (R.length > SHOW) { const more = h('button', { class: 'btn ghost wide', type: 'button', onclick: () => { R.slice(SHOW).forEach(r => list.append(roundRow(r))); more.remove(); } }, L('Alle ' + R.length + ' rondes tonen', 'Mostrar las ' + R.length + ' rondas')); sec.append(more); }
    return sec;
  }

  function methodCard(s, i) {
    const t = (ES ? TXT_ES : TXT)[s.id];
    const sec = (ic, title, body) => h('div', { class: 'mt-sec' }, h('h3', null, h('span', { 'aria-hidden': 'true' }, ic), ' ', title), body);
    return h('article', { class: 'card mt-card', id: 'mt-' + s.id },
      h('header', { class: 'mt-head' }, h('span', { class: 'mt-ic', 'aria-hidden': 'true' }, s.icon),
        h('div', { class: 'grow' }, h('small', { class: 'muted' }, L('Methode ', 'Método ') + (i + 1)), h('h2', null, nm(s)), h('p', { class: 'mt-what' }, wh(s)))),
      t ? [
        sec('🛠️', L('Zo gaat het', 'Así funciona'), h('ul', null, t.hoe.map(x => h('li', null, dn(x))))),
        sec('🧠', L('Waarom het werkt', 'Por qué funciona'), h('p', null, dn(t.waarom))),
        sec('🎯', L('Wanneer kiest de app hem?', '¿Cuándo lo elige la app?'), h('p', null, dn(t.wanneer))),
        t.bron ? h('p', { class: 'mt-bron small muted' }, '📚 ' + t.bron) : null
      ] : null,
      mine(s.id));
  }

  function page(arg) {
    const wrap = h('div', { class: 'page mt-page' });
    const LS = (S.Strat && S.Strat.LIST) || [];
    const MIN = (S.Strat && S.Strat.MIN_DONE) || 3;
    const back = h('a', { class: 'back', href: '#/zwak', onclick: e => { if (history.length > 1) { e.preventDefault(); history.back(); } } }, L('← Terug', '← Volver'));
    wrap.append(back, h('h1', null, L('📖 Leermethodes', '📖 Métodos de estudio')),
      h('p', { class: 'muted' }, L('Blijft iets fout gaan terwijl je het al vaak geoefend hebt, dan helpt «nog meer van hetzelfde» niet. De app pakt het dan anders aan, met een van deze ' + LS.length + ' methodes, en houdt bij welke bij jou het beste werkt.', 'Si algo sigue saliendo mal aunque ya lo practicaste muchas veces, «más de lo mismo» no ayuda. Entonces la app lo intenta de otra forma, con uno de estos ' + LS.length + ' métodos, y anota cuál te funciona mejor a ti.')));

    const rs = roundsSection(); if (rs && S.Strat.rounds().length) wrap.append(rs);
    // het stappenplan in het kort
    const steps = ES ? [
      ['🔁', 'Reconocer', 'Un tema es persistente cuando ya lo practicaste por lo menos 8 veces (un tiempo verbal: 6 veces) y de tus últimas 10 respuestas menos del 70% es correcto.'],
      ['🧪', 'Otra forma', 'La app elige un método que todavía no probaste con este tema, o uno que ya te funcionó antes.'],
      ['📏', 'Medir', 'Después la app compara tus respuestas antes y después del método, y un día después revisa si se te quedó.'],
      ['⚖️', 'Ajustar', 'Lo que a ti te funciona sale más seguido. Lo que después de unas veces no ayuda, la app ya no lo propone.']
    ] : [
      ['🔁', 'Herkennen', 'Een onderwerp is hardnekkig als je het al minstens 8 keer geoefend hebt (een werkwoordstijd: 6 keer) en van je laatste 10 antwoorden minder dan 70% goed is.'],
      ['🧪', 'Anders aanpakken', 'De app kiest een methode die je bij dit onderwerp nog niet geprobeerd hebt, of een die bij jou al eerder werkte.'],
      ['📏', 'Meten', 'Daarna vergelijkt de app je antwoorden vóór en ná de methode, en kijkt een dag later of het blijft hangen.'],
      ['⚖️', 'Bijsturen', 'Wat bij jou werkt, komt vaker terug. Wat na een paar keer niet helpt, stelt de app niet meer voor.']
    ];
    wrap.append(h('ol', { class: 'mt-steps' }, steps.map(([ic, t, x], i) => h('li', { class: 'card' }, h('span', { class: 'mt-step-n', 'aria-hidden': 'true' }, i + 1), h('div', null, h('b', null, ic + ' ' + t), h('p', { class: 'small' }, x))))));

    // snel naar een methode
    wrap.append(h('nav', { class: 'chips wrap mt-jump', 'aria-label': L('Naar een methode', 'Ir a un método') },
      LS.map(s => h('button', { class: 'chip toggle', type: 'button', onclick: () => jump(wrap, s.id) }, s.icon + ' ' + nm(s))),
      h('button', { class: 'chip toggle', type: 'button', onclick: () => jump(wrap, 'meten') }, L('📏 Zo meet de app', '📏 Así mide la app')),
      h('button', { class: 'chip toggle', type: 'button', onclick: () => jump(wrap, 'rondes') }, L('📜 Mijn rondes', '📜 Mis rondas'))));

    wrap.append(h('section', { class: 'sec' }, h('h2', { class: 'sec-title' }, L('🧰 De methodes', '🧰 Los métodos')), LS.map(methodCard)));
    if (rs && !S.Strat.rounds().length) wrap.append(rs);

    // meten en bijsturen
    const scale = ES ? [['werkt', '✅', 'Funciona', 'Después 80% o más correcto, o por lo menos 15 puntos mejor que antes.'],
      ['beetje', '↗️', 'Ayuda un poco', 'De 5 a 15 puntos mejor.'],
      ['niet', '✖️', 'No ayudó', 'Menos de 5 puntos mejor.'],
      ['open', '⏳', 'Todavía es pronto', 'Todavía no hay 4 respuestas normales después del método.']] : [['werkt', '✅', 'Werkt', 'Daarna 80% of meer goed, of minstens 15 procentpunt beter dan ervoor.'],
      ['beetje', '↗️', 'Helpt een beetje', '5 tot 15 procentpunt beter.'],
      ['niet', '✖️', 'Hielp niet', 'Minder dan 5 procentpunt beter.'],
      ['open', '⏳', 'Nog te vroeg', 'Er zijn nog geen 4 gewone antwoorden ná de methode.']];
    wrap.append(h('section', { class: 'sec', id: 'mt-meten' }, h('h2', { class: 'sec-title' }, L('📏 Zo meet de app of het werkt', '📏 Así mide la app si funciona')),
      h('div', { class: 'card mt-meet' },
        h('div', { class: 'mt-ba' },
          h('div', { class: 'mt-ba-box' }, h('small', { class: 'muted' }, L('Vóór', 'Antes')), h('b', null, L('je laatste 10 antwoorden', 'tus últimas 10 respuestas'))),
          h('div', { class: 'mt-ba-mid', 'aria-hidden': 'true' }, L('🧪 methode →', '🧪 método →')),
          h('div', { class: 'mt-ba-box' }, h('small', { class: 'muted' }, L('Ná', 'Después')), h('b', null, L('je volgende 4 tot 12 antwoorden', 'tus siguientes 4 a 12 respuestas')))),
        h('p', { class: 'small' }, L('De vragen uit de ronde zelf tellen niet mee: daar heb je de uitleg nog vers in je hoofd. Pas de gewone vragen daarna, in lessen, herhaling en oefeningen, laten zien of het echt beter gaat.', 'Las preguntas de la ronda misma no cuentan: ahí todavía tienes la explicación fresca. Solo las preguntas normales de después, en lecciones, repaso y ejercicios, muestran si de verdad va mejor.')),
        h('div', { class: 'mt-scale' }, scale.map(([k, ic, t, x]) => h('div', { class: 'mt-sc mt-sc-' + k }, h('b', null, ic + ' ' + t), h('small', null, x)))),
        h('p', { class: 'small' }, h('b', null, L('📌 Blijft het hangen? ', '📌 ¿Se queda? ')), L('Antwoorden op een latere dag tellen apart. Heb je dan nog minstens 75% goed (bij 3 of meer antwoorden), dan blijft het hangen. Zakt het weer weg, dan telt «werkt» minder zwaar.', 'Las respuestas de otro día cuentan aparte. Si entonces todavía tienes por lo menos 75% correcto (con 3 respuestas o más), se te quedó. Si se te vuelve a olvidar, «funciona» cuenta menos.'))),
      h('div', { class: 'card mt-meet' },
        h('h3', null, L('⚖️ Hoe de app bijstuurt', '⚖️ Cómo ajusta la app')),
        h('p', { class: 'small' }, L('Elke poging krijgt punten:', 'Cada intento recibe puntos:')),
        h('div', { class: 'mt-pts' }, (ES ? [['✅ funciona', '1'], ['✅ funciona, pero se vuelve a olvidar', '0,6'], ['↗️ un poco', '0,35'], ['✖️ no', '0']] : [['✅ werkt', '1'], ['✅ werkt, maar zakt weer weg', '0,6'], ['↗️ een beetje', '0,35'], ['✖️ niet', '0']]).map(([a, b]) => h('div', null, h('span', null, a), h('b', null, b)))),
        h('p', { class: 'small' }, L('Pas na ' + MIN + ' afgeronde metingen oordeelt de app over een methode. Gemiddeld onder 0,5: 🔻 helpt weinig, komt minder vaak terug. Onder 0,25: 🚫 uitgezet, de app stelt hem niet meer voor. Zelf kiezen kan altijd nog via «Andere aanpak kiezen», en werkt hij later toch, dan komt hij vanzelf terug.', 'Solo después de ' + MIN + ' mediciones terminadas la app juzga un método. Promedio menor a 0,5: 🔻 ayuda poco, sale menos seguido. Menor a 0,25: 🚫 desactivado, la app ya no lo propone. Siempre puedes elegirlo tú con «Elegir otra forma», y si después sí funciona, vuelve solo.')),
        h('p', { class: 'small' }, L('Bij het kiezen telt ook mee: een methode die je bij dit onderwerp nog niet geprobeerd hebt gaat voor, dezelfde methode komt niet twee keer achter elkaar, en wat bij dit onderwerp al eens niet hielp zakt naar onderen.', 'Al elegir también cuenta: un método que todavía no probaste con este tema va primero, el mismo método no sale dos veces seguidas, y lo que con este tema ya una vez no ayudó baja en la lista.'))),
      h('div', { class: 'card mt-meet' },
        h('h3', null, L('🔬 Een experiment dat doorloopt', '🔬 Un experimento que sigue')),
        h('p', { class: 'small' }, dn(L('Methodes die bij jou bijna nooit werken, kunnen in een volgende versie van de app vervangen worden door een nieuwe. Een flink veranderde methode krijgt dan een nieuwe naam, zodat oude en nieuwe metingen niet door elkaar lopen. Wat er bij jou gemeten is, staat ook in je rapport van Lupe.', 'Los métodos que casi nunca te funcionan pueden cambiarse por uno nuevo en una próxima versión de la app. Un método muy cambiado recibe entonces otro nombre, para que las mediciones viejas y nuevas no se mezclen. Lo que se midió contigo también está en tu reporte de Lupe.'))),
        h('div', { class: 'row gap wrap' }, h('a', { class: 'btn primary', href: '#/zwak' }, L('🎯 Mijn zwakke punten', '🎯 Mis puntos débiles')), h('a', { class: 'btn ghost', href: '#/rapport' }, L('📋 Rapport', '📋 Reporte'))))));
    if (arg) setTimeout(() => jump(wrap, arg), 60);
    return wrap;
  }
  function jump(wrap, id) { const el = wrap.querySelector('#mt-' + id); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  /** Klein linkje «ⓘ Over de methodes» voor bij de strategieblokken. */
  const link = (id, txt) => h('a', { class: 'mt-link small', href: '#/methodes' + (id ? '/' + id : '') }, txt || L('ⓘ Over de methodes', 'ⓘ Sobre los métodos'));

  S.Methods = { TXT, TXT_ES, page, link, roundsSection };
})(window.SPT);
