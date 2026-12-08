/* 📺 Video's in het Spaans: losse video's om te kijken en zo te leren verstaan, per CEFR-niveau, afgespeeld in de app.
   Mark (2026-12-08): «de hele sectie alleen naar video's om te kijken in het Spaans», geen links naar kanalen, Netflix
   of vergelijkingssites, en geen lesvideo's. Per doeltaal een lijst in S.KIJKEN[taal]. Velden:
   - id: vast en uniek binnen de taal (voortgang staat onder taal + id; nooit hernoemen)
   - yt: YouTube-video-id (gecontroleerd via een openbare bron met titel en niveau; nooit verzinnen)
   - lv: niveaus waarvoor de video past, aaneengesloten, bv. ['A2', 'B1']
   - t: titel zoals op YouTube; min (alleen als bekend): lengte in minuten; land: landcode van het onderwerp (vlag) of 'latam'
   - nl: waar de video over gaat, in het Nederlands (kort); es: idem in het Spaans (cursussen met Spaanse uitleg)
   - story: true bij een verhaal (kandidaat voor vragen achteraf zodra de tekst bekend en gecontroleerd is). */
(function (S) {
  'use strict';
  S.KIJKEN = {
    es: [
      // A1: superbeginner, met tekeningen en gebaren
      { id: 'fast-things', yt: 'HUH85APB9PM', lv: ['A1'], land: 'latam', t: 'Fast Things - Superbeginner Spanish',
        nl: 'Dreaming Spanish voor echte beginners: snelle dingen, uitgelegd met tekeningen en gebaren. Langzaam en helemaal in het Spaans.' },
      { id: 'vecinos', yt: 'vY7dgXmfqoY', lv: ['A1', 'A2'], min: 9, land: 'latam', story: true, t: 'Spanish story for beginners | My neighbors',
        nl: 'Een kort verhaal over de buren, verteld in eenvoudig Spaans met plaatjes.' },
      { id: 'pablo-1', yt: '0NwfzTYryqk', lv: ['A1', 'A2'], min: 10, land: 'latam', story: true, t: 'Spanish story for beginners | Part 1 | Pablo’s drawing',
        nl: 'Deel 1 van een verhaal over Pablo en zijn tekening, in eenvoudig Spaans.' },
      // A2: verhalen en dagelijks leven
      { id: 'comida-mx', yt: '43b0VChp2Oo', lv: ['A2'], land: 'mx', t: 'Our Favorite Mexican Food - Beginner Spanish',
        nl: 'Dreaming Spanish over hun favoriete Mexicaanse eten. Je hoort veel woorden die je kent uit je lessen over eten.' },
      { id: 'llorona', yt: 'tKcmOuITBI4', lv: ['A2', 'B1'], min: 6, land: 'mx', story: true, t: 'Legend of La Llorona - Beginner Spanish',
        nl: 'De Mexicaanse legende van La Llorona, de huilende vrouw, eenvoudig verteld.' },
      { id: 'buena-gente-1', yt: 'LtCorVH5ukU', lv: ['A2', 'B1'], min: 7, land: 'latam', story: true, t: 'Buena Gente S1 E1',
        nl: 'Aflevering 1 van Buena Gente, een korte serie met gewone gesprekken en een verhaal dat doorloopt.' },
      { id: 'buena-gente-2', yt: 'lTDFYd8OhS8', lv: ['A2', 'B1'], min: 7, land: 'latam', story: true, t: 'Buena Gente S1 E2',
        nl: 'Aflevering 2 van Buena Gente. Kijk eerst aflevering 1.' },
      { id: 'buena-gente-3', yt: '4UZ0FYAxn0s', lv: ['A2', 'B1'], min: 4, land: 'latam', story: true, t: 'Buena Gente S1 E3',
        nl: 'Aflevering 3 van Buena Gente.' },
      // B1: echte gesprekken en verschillende accenten
      { id: 'estereotipos-mx', yt: 'l6P_PKyVtIM', lv: ['B1'], min: 13, land: 'mx', t: '8 Weird Stereotypes About Mexicans That Are Actually TRUE!',
        nl: 'In het Spaans: acht vooroordelen over Mexicanen en welke eigenlijk kloppen. Veel Mexicaanse gewoontes.' },
      { id: 'acentos', yt: 'zTGSmhtL34Q', lv: ['B1', 'B2'], min: 22, land: 'latam', t: 'España vs México vs Argentina vs Guatemala: Vocabulario',
        nl: 'Woorden uit Mexico, Argentinië, Guatemala en Spanje naast elkaar. Let op: de woorden uit Spanje gebruik je in Latijns-Amerika niet.' },
      // B2: een onderwerp in het Spaans (geen les)
      { id: 'aztecas-mayas', yt: '9yc4JIMcZQg', lv: ['B2', 'C1'], min: 5, land: 'mx', t: '¿Qué diferencia a los aztecas de los mayas?',
        nl: 'Korte video over het verschil tussen de Azteken en de Maya’s.' },
      { id: 'origen-espanol', yt: 'N1a0RhutJtg', lv: ['B2', 'C1'], min: 5, land: 'latam', t: '¿De dónde surgió el idioma español?',
        nl: 'Waar komt het Spaans vandaan? Een snelle uitleg in het Spaans over de geschiedenis van je nieuwe taal.' },
      // C1–C2: snel, veel informatie
      { id: 'historia-mx', yt: 'LPyYTHrFdyU', lv: ['C1', 'C2'], min: 10, land: 'mx', t: 'La historia de México en 10 minutos',
        nl: 'De hele geschiedenis van Mexico in tien minuten. Snel en vol namen en jaartallen.' },
      { id: 'historia-ar', yt: 'zhLBGsHw9fQ', lv: ['C1', 'C2'], min: 14, land: 'ar', t: 'La historia argentina en 14 minutos',
        nl: 'De geschiedenis van Argentinië in veertien minuten, snel verteld.' }
    ],

    /* ---------- Engels (en-nl, en-es) ---------- */
    en: [
      { id: 'peppa-en', yt: 'vXq4y8XrUSU', lv: ['A1', 'A2'], land: 'gb', t: 'Peppa Pig Full Episodes',
        nl: 'Peppa Pig in het Engels: korte, duidelijke zinnen over gewone dingen. Let op: Brits Engels.',
        es: 'Peppa Pig en inglés: frases cortas y claras sobre cosas cotidianas. Ojo: es inglés británico.' },
      { id: 'sesame-travel', yt: 'JqMyPTKbolw', lv: ['A1', 'A2'], land: 'us', t: 'Sesame Street: Elmo’s Travel Songs & Games (full episode)',
        nl: 'Een hele aflevering Sesame Street met Elmo: liedjes en spelletjes over reizen, in Amerikaans Engels.',
        es: 'Un episodio completo de Plaza Sésamo en inglés con Elmo: canciones y juegos sobre viajar, en inglés americano.' },
      { id: 'stressful-week', yt: 'Y1IE3qV2Ar4', lv: ['A2', 'B1'], story: true, land: 'us', t: 'Beginner English Story: A Stressful Week (A2–B1)',
        nl: 'Een verhaal over een drukke week, langzaam verteld voor leerders.',
        es: 'Una historia sobre una semana estresante, contada despacio para estudiantes.' }
    ],

    /* ---------- Nederlands (nl-es: Nederlands voor Spaanstaligen) ---------- */
    nl: [
      { id: 'nijntje-dans', yt: '20J8DUJMgA4', lv: ['A1'], land: 'nl', t: 'Dans mee met nijntje • liedje',
        nl: 'Een liedje van Nijntje: heel eenvoudig Nederlands om mee te zingen.',
        es: 'Una canción de Miffy (Nijntje): neerlandés muy sencillo para cantar.' },
      { id: 'jeugdjournaal-reclame', yt: 's38XIaF6DUg', lv: ['B1', 'B2'], land: 'nl', t: '«Kinderen herkennen reclame niet», aldus het Jeugdjournaal',
        nl: 'Een stukje Jeugdjournaal, het nieuws voor kinderen, over reclame.',
        es: 'Un fragmento del Jeugdjournaal, el noticiero para niños, sobre la publicidad. Hablan claro y despacio.' },
      { id: 'klokhuis-radio', yt: 'd4gQ6vBnyzI', lv: ['B1', 'B2'], land: 'nl', t: 'Het Klokhuis – Radio maken',
        nl: 'Het Klokhuis legt uit hoe radio gemaakt wordt.',
        es: 'Het Klokhuis, un programa educativo neerlandés, explica cómo se hace la radio.' }
    ],

    /* ---------- Frans (fr-nl) ---------- */
    fr: [
      { id: 'peppa-fruits', yt: 'VHN09Iz0VSE', lv: ['A1'], land: 'fr', t: 'Peppa Pig Français – Les Fruits',
        nl: 'Peppa Pig in het Frans over fruit: korte zinnen en woorden die je meteen ziet.' },
      { id: 'peppa-fr', yt: 'ocpDy9NWrxc', lv: ['A1', 'A2'], land: 'fr', t: 'Peppa Pig Français',
        nl: 'Meer Peppa Pig in het Frans: eenvoudige gesprekken in een gezin.' },
      { id: 'transport-paris', yt: 'Kw6SlbImmkY', lv: ['A2', 'B1'], land: 'fr', t: 'Public Transport in Paris in Slow French',
        nl: 'Langzaam Frans over metro, bus en trein in Parijs.' },
      { id: 'cps-ferme', yt: 'QdWrfTy0qO0', lv: ['B1', 'B2'], land: 'fr', t: 'C’est pas sorcier – Une journée à la ferme',
        nl: 'C’est pas sorcier, het bekende Franse kennisprogramma: een dag op de boerderij.' },
      { id: 'cps-chocolat', yt: 'jWTtmChsBn0', lv: ['B1', 'B2'], land: 'fr', t: 'C’est pas sorcier – Cacao et chocolat',
        nl: 'Van cacaoboon tot chocola, uitgelegd met proefjes en reportages.' },
      { id: 'cps-pain', yt: 'gdajFlDZ3B4', lv: ['B1', 'B2'], land: 'fr', t: 'C’est pas sorcier – Du blé au pain',
        nl: 'Van graan tot stokbrood: hoe brood gemaakt wordt.' },
      { id: 'cps-louvre', yt: '617_B-rHzLc', lv: ['B2', 'C1'], land: 'fr', t: 'C’est pas sorcier – Louvre 1 : du château fort au grand musée',
        nl: 'De geschiedenis van het Louvre, van burcht tot museum. Veel geschiedeniswoorden.' },
      { id: 'cps-clonage', yt: 'wlwCj0UMuIk', lv: ['C1', 'C2'], land: 'fr', t: 'C’est pas sorcier – Le clonage',
        nl: 'Klonen uitgelegd: wetenschap in snel Frans.' }
    ],

    /* ---------- Duits (de-nl) ---------- */
    de: [
      { id: 'maus-croissant', yt: '2U9vb8Qa_K0', lv: ['A2', 'B1'], land: 'de', t: 'Die Sendung mit der Maus – Croissant',
        nl: 'Een Sachgeschichte uit Die Sendung mit der Maus: hoe een croissant gemaakt wordt, rustig uitgelegd.' },
      { id: 'maus-phantombild', yt: 'vTYuQe2Bplo', lv: ['A2', 'B1'], land: 'de', t: 'Die Sendung mit der Maus – Phantombild',
        nl: 'Hoe maakt de politie een compositietekening? Duidelijk Duits met veel beeld.' },
      { id: 'tobi-bagger', yt: '_jJhtVReQDg', lv: ['A2', 'B1'], land: 'de', t: 'Tobi im Riesen-Bagger',
        nl: 'Checker Tobi bekijkt een reuzengraafmachine. Kinderprogramma, dus duidelijk gesproken.' },
      { id: 'logo-grippe', yt: 'nn5bGlQJxjg', lv: ['B1', 'B2'], land: 'de', t: 'logo! – Grippe oder Erkältung',
        nl: 'Uit logo!, het kinderjournaal van het ZDF: het verschil tussen griep en een verkoudheid.' },
      { id: 'terrax-energie', yt: '_C9eP7Q5-aw', lv: ['C1', 'C2'], land: 'de', t: 'Terra X Lesch & Co – Schaffen wir die Energiewende?',
        nl: 'Natuurkundige Harald Lesch over de energietransitie: snel en vol vaktaal.' }
    ],

    /* ---------- Turks (tr-nl) ---------- */
    tr: [
      { id: 'tr-super', yt: '_kR5vGY0ric', lv: ['A1'], land: 'tr', t: 'Turkish for Super-Beginners // Basic Turkish Vocabulary 4',
        nl: 'Turks voor echte beginners, met plaatjes in plaats van vertalingen.' },
      { id: 'pepee-balerin', yt: 'jzj7yuZ9-9Y', lv: ['A1', 'A2'], land: 'tr', t: 'Pepee – Balerin Duduu',
        nl: 'Pepee, een bekende Turkse tekenfilm voor kleine kinderen: eenvoudig en duidelijk Turks.' },
      { id: 'pepee-oyun', yt: 'F75jP8DGFfg', lv: ['A1', 'A2'], land: 'tr', t: 'Pepee – Yaşasın Oyun Oynamak',
        nl: 'Pepee over buiten spelen.' },
      { id: 'pepee-deniz', yt: '-zOVJjAgBus', lv: ['A1', 'A2'], land: 'tr', t: 'Pepee – Denizde Yüzmek 2',
        nl: 'Pepee gaat zwemmen in de zee.' }
    ]
  };
})(window.SPT);
