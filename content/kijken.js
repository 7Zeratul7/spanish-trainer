/* 📺 Video's in het Spaans: losse video's om te kijken en zo te leren verstaan, per CEFR-niveau, afgespeeld in de app.
   Mark (2026-12-08): «de hele sectie alleen naar video's om te kijken in het Spaans», geen links naar kanalen, Netflix
   of vergelijkingssites, en geen lesvideo's. Mark (2026-12-09): ook geen video's die voor taalleerders gemaakt zijn
   (Dreaming Spanish, «Spanish story for beginners», Slow French e.d.): alleen echte filmpjes om te kijken en te luisteren. Per doeltaal een lijst in S.KIJKEN[taal]. Velden:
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
      // A1–A2: Plaza Sésamo, de Mexicaanse Sesamstraat (tv voor kleine kinderen, geen taalles)
      { id: 'ps-avion', yt: '4o-ZVLnra2o', lv: ['A1', 'A2'], land: 'mx', t: 'Plaza Sésamo: ¿Elmo y Lola podrán ayudar a que el avión vuele?',
        nl: 'Plaza Sésamo, de Mexicaanse Sesamstraat: Elmo en Lola proberen een vliegtuigje te laten vliegen. Duidelijk en vrolijk Spaans.' },
      { id: 'ps-concurso', yt: 'bJu2gGRvDmc', lv: ['A1', 'A2'], land: 'mx', t: 'Plaza Sésamo: ¿Abelardo podrá ganar el concurso de su programa favorito?',
        nl: 'Abelardo (de Mexicaanse Pino) doet mee aan een wedstrijd van zijn lievelingsprogramma.' },
      { id: 'ps-manzanas', yt: 'V-evBMpUDbg', lv: ['A1', 'A2'], land: 'mx', t: 'Plaza Sésamo: ¿Quién se comió las manzanas de Abelardo?',
        nl: 'Wie heeft de appels van Abelardo opgegeten? Een klein mysterie in Plaza Sésamo.' },
      { id: 'ps-benito', yt: 'hquPtgXMug4', lv: ['A1', 'A2'], land: 'mx', t: 'Plaza Sésamo: ¡El reportero Abelardo conoce la casa de Benito!',
        nl: 'Abelardo is verslaggever en gaat op bezoek bij Benito thuis.' },
      { id: 'ps-bolivia', yt: 'pfaFa5YJomM', lv: ['A1', 'A2'], land: 'bo', t: 'Plaza Sésamo: ¡Lola viaja a Bolivia! ¿Qué descubrirá?',
        nl: 'Lola reist naar Bolivia en ontdekt wat daar te zien is.' },
      { id: 'ps-carrera', yt: 'Eb7Ai2tt5aE', lv: ['A1', 'A2'], land: 'mx', t: 'Plaza Sésamo: Abelardo se prepara para la carrera de Elmo',
        nl: 'Abelardo traint voor de hardloopwedstrijd van Elmo. Veel korte zinnen over bewegen, rennen en moe zijn.' },
      { id: 'ps-ovejas', yt: 'QEXtJGXek6k', lv: ['A1', 'A2'], land: 'mx', t: 'Plaza Sésamo: ¡Ayuda a Elmo a encontrar las ovejas!',
        nl: 'Elmo zoekt de schaapjes en jij helpt mee zoeken. Kort en eenvoudig, met veel herhaling.' },
      { id: 'ps-salsa', yt: 'dXvFCsK7VPU', lv: ['A1', 'A2'], land: 'mx', t: 'Plaza Sésamo: ¡Abelardo aprende a bailar salsa!',
        nl: 'Abelardo leert salsa dansen. Muziek, bewegen en korte zinnen.' },
      { id: 'ps-baile', yt: '5XbTGqygET4', lv: ['A1', 'A2'], land: 'mx', t: 'Plaza Sésamo: ¡Baila con Elmo en la gran fiesta de baile! ¿Podrás hacer todos los pasos?',
        nl: 'Elmo geeft een groot dansfeest en jij doet de passen mee. Muziek en korte opdrachten.' },
      { id: 'ps-orquesta', yt: 'luE-Y_6ow-4', lv: ['A1', 'A2'], land: 'mx', t: 'Plaza Sésamo: ¿Conoces a la gran orquesta de Elmo?',
        nl: 'Elmo stelt zijn grote orkest voor. Muziek en instrumenten.' },
      { id: 'ps-dormir', yt: 'NMXmME0lkOc', lv: ['A1', 'A2'], land: 'mx', t: 'Plaza Sésamo: Lola y Abelardo y la rutina perfecta para dormir',
        nl: 'Lola en Abelardo laten een goede routine voor het slapengaan zien. Hetzelfde onderwerp als Mi rutina.' },
      { id: 'ps-invento', yt: '4g8m_ql2_44', lv: ['A1', 'A2'], land: 'mx', t: 'Plaza Sésamo: Abelardo descubre el nuevo invento de Pancho',
        nl: 'Een hele aflevering: Abelardo ontdekt de nieuwe uitvinding van Pancho.' },
      { id: 'ps-loteria', yt: 'FCyjhPOwxtw', lv: ['A1', 'A2'], land: 'mx', t: 'Plaza Sésamo: ¡Juega con Lola y Abelardo lotería!',
        nl: 'Lola en Abelardo spelen lotería, het Mexicaanse plaatjesbingo.' },
      // A2–B1: koken op een ranch in Michoacán (echte YouTube-kookvideo's, rustig gesproken)
      { id: 'rancho-carnitas-pollo', yt: '5rmw1WKAJ8Q', lv: ['A2', 'B1'], land: 'mx', t: 'Pollo a las Carnitas | Hoy Las Hicimos Con Mi Hijo El Chino',
        nl: 'De mi rancho a tu cocina: doña Ángela kookt buiten op haar ranch in Michoacán, samen met haar zoon. Rustig, alledaags Mexicaans Spaans.' },
      { id: 'rancho-carnitas', yt: 'TW00J77CoEI', lv: ['A2', 'B1'], land: 'mx', t: 'Carnitas Auténticas de Michoacán',
        nl: 'Doña Ángela maakt echte carnitas uit Michoacán. Je ziet steeds wat ze doet terwijl ze praat, dus je kunt goed meevolgen.' },
      { id: 'rancho-enchiladas', yt: 'Z1c4c3LLwe4', lv: ['A2', 'B1'], land: 'mx', t: 'Enchiladas Placeras Michoacanas',
        nl: 'Doña Ángela maakt enchiladas placeras, een gerecht van de markt in Michoacán.' },
      // B1–B2: Kipatla, Mexicaanse kinderserie (gespeeld, echte gesprekken)
      { id: 'kipatla-tere', yt: 'RBGLW-84kRA', lv: ['B1', 'B2'], land: 'mx', story: true, t: 'Kipatla – Tere, de sueños y aspiradoras',
        nl: 'Kipatla is een Mexicaanse tv-serie over kinderen in een dorp. Gewone gesprekken thuis en op school, gespeeld door kinderen en volwassenen. Deze aflevering gaat over Tere en haar dromen.' },
      { id: 'kipatla-yaro', yt: 'tbTGa-JZXKo', lv: ['B1', 'B2'], land: 'mx', story: true, t: 'Kipatla – Ndaku para Yaro',
        nl: 'Kipatla: een aflevering over Yaro, gespeeld in alledaags Mexicaans Spaans.' },
      { id: 'kipatla-elda', yt: 'AJUtKkpPMO0', lv: ['B1', 'B2'], land: 'mx', story: true, t: 'Kipatla – Elda la niña nueva',
        nl: 'Kipatla: Elda is het nieuwe meisje in de klas.' },
      { id: 'kipatla-aurelia', yt: '5sxbIQ1wh1c', lv: ['B1', 'B2'], land: 'mx', story: true, t: 'Kipatla – Aurelia y los colores',
        nl: 'Kipatla: een aflevering over Aurelia en de kleuren.' },
      { id: 'kipatla-cristina', yt: 'FMl2HEatZGI', lv: ['B1', 'B2'], land: 'mx', story: true, t: 'Kipatla – El talento de Cristina',
        nl: 'Kipatla, de allereerste aflevering: Cristina heeft een talent, maar niet iedereen gelooft in haar.' },
      { id: 'kipatla-carlos', yt: 'B_nr_IFIBtc', lv: ['B1', 'B2'], land: 'mx', story: true, t: 'Kipatla – Los tenis de Carlos',
        nl: 'Kipatla: Carlos en zijn gympen. Gesprekken thuis, op school en tussen vrienden.' },
      { id: 'kipatla-paula', yt: 'TtPzBiahWy4', lv: ['B1', 'B2'], land: 'mx', story: true, t: 'Kipatla – En los zapatos de Paula',
        nl: 'Kipatla: een aflevering over Paula. De titel betekent «In de schoenen van Paula»: je verplaatsen in een ander.' },
      { id: 'kipatla-maria', yt: '-FDSKbdQlSM', lv: ['B1', 'B2'], land: 'mx', story: true, t: 'Kipatla – María y el polvo debajo del tapete',
        nl: 'Kipatla: een aflevering over María. De titel betekent «María en het stof onder het tapijt».' },
      // B2–C1: een onderwerp in het Spaans (geen taalles)
      { id: 'aztecas-mayas', yt: '9yc4JIMcZQg', lv: ['B2', 'C1'], min: 5, land: 'mx', t: '¿Qué diferencia a los aztecas de los mayas?',
        nl: 'Korte video over het verschil tussen de Azteken en de Maya’s.' },
      { id: 'origen-espanol', yt: 'N1a0RhutJtg', lv: ['B2', 'C1'], min: 5, land: 'latam', t: '¿De dónde surgió el idioma español?',
        nl: 'Waar komt het Spaans vandaan? Een snelle video in het Spaans over de geschiedenis van de taal.' },
      // C1–C2: snel, veel informatie of humor
      { id: 'historia-mx', yt: 'LPyYTHrFdyU', lv: ['C1', 'C2'], min: 10, land: 'mx', t: 'La historia de México en 10 minutos',
        nl: 'De hele geschiedenis van Mexico in tien minuten. Snel en vol namen en jaartallen.' },
      { id: 'historia-ar', yt: 'zhLBGsHw9fQ', lv: ['C1', 'C2'], min: 14, land: 'ar', t: 'La historia argentina en 14 minutos',
        nl: 'De geschiedenis van Argentinië in veertien minuten, snel verteld.' },
      { id: 'german-indirectas', yt: '0MZ774hfLuU', lv: ['C1', 'C2'], min: 8, land: 'cl', t: 'Indirectas | Hola Soy Germán',
        nl: 'De Chileense youtuber Germán Garmendia over hints die niemand begrijpt. Heel snel, veel grapjes en Chileense spreektaal.' }
    ],

    /* ---------- Engels (en-nl, en-es) ---------- */
    en: [
      { id: 'peppa-en', yt: 'vXq4y8XrUSU', lv: ['A1', 'A2'], land: 'gb', t: 'Peppa Pig Full Episodes',
        nl: 'Peppa Pig in het Engels: korte, duidelijke zinnen over gewone dingen. Let op: Brits Engels.',
        es: 'Peppa Pig en inglés: frases cortas y claras sobre cosas cotidianas. Ojo: es inglés británico.' },
      { id: 'sesame-travel', yt: 'JqMyPTKbolw', lv: ['A1', 'A2'], land: 'us', t: 'Sesame Street: Elmo’s Travel Songs & Games (full episode)',
        nl: 'Een hele aflevering Sesame Street met Elmo: liedjes en spelletjes over reizen, in Amerikaans Engels.',
        es: 'Un episodio completo de Plaza Sésamo en inglés con Elmo: canciones y juegos sobre viajar, en inglés americano.' },
      { id: 'kz-asteroid', yt: 'dKm7T13X7n4', lv: ['B2', 'C1'], land: 'world', t: 'Can Humanity Stop A Planet-Killing Asteroid?',
        nl: 'Kurzgesagt: kan de mensheid een planetoïde tegenhouden? Een getekende video met een snelle, duidelijke verteller.',
        es: 'Kurzgesagt: ¿puede la humanidad detener un asteroide? Un video animado con un narrador rápido y claro.' },
      { id: 'kz-loophole', yt: 'VMm-U2pHrXE', lv: ['C1', 'C2'], land: 'world', t: 'We Found a Loophole to Survive the End of the Universe',
        nl: 'Kurzgesagt over een manier om het einde van het heelal te overleven. Veel moeilijke woorden, hoog tempo.',
        es: 'Kurzgesagt sobre una forma de sobrevivir al fin del universo. Mucho vocabulario difícil y ritmo rápido.' }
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
        es: 'Het Klokhuis, un programa educativo neerlandés, explica cómo se hace la radio.' },
      // 2026-12-30: meer echte filmpjes voor A1–A2 (Mark: «waarom heeft Spaans → Nederlands zo weinig video's?»). Titel en kanaal
      // gecontroleerd via YouTube oEmbed (werkt alleen als insluiten mag). Inhoud alleen uit de titel, niets verzonnen.
      { id: 'dikkie-ijs', yt: 'p-F7et2j7c4', lv: ['A1'], land: 'nl', t: 'Op het ijs | Voorleesverhalen voor Kinderen | Dikkie Dik', story: true,
        nl: 'Dikkie Dik, de rode kat uit de bekende prentenboeken, op het ijs. Een kort verhaaltje dat rustig wordt voorgelezen.',
        es: 'Dikkie Dik, el gato pelirrojo de los libros infantiles más conocidos de los Países Bajos, en el hielo. Un cuento corto leído con calma.' },
      { id: 'dikkie-inkt', yt: '1gxNSE4Kl08', lv: ['A1'], land: 'nl', t: 'Inkt | Voorleesverhalen voor Kinderen | Dikkie Dik', story: true,
        nl: 'Een kort voorleesverhaal van Dikkie Dik over inkt.',
        es: 'Un cuento corto de Dikkie Dik sobre la tinta, leído en voz alta.' },
      { id: 'dikkie-vlinder', yt: 'ZCEczZww6Sg', lv: ['A1'], land: 'nl', t: 'Vlinder | Voorleesverhalen voor Kinderen | Dikkie Dik', story: true,
        nl: 'Dikkie Dik en een vlinder: een kort voorleesverhaal.',
        es: 'Dikkie Dik y una mariposa: un cuento corto leído en voz alta.' },
      { id: 'dikkie-vogeltje', yt: 'BeGh9JCPMhw', lv: ['A1'], land: 'nl', t: 'Het vogeltje | Voorleesverhalen voor Kinderen | Dikkie Dik', story: true,
        nl: 'Dikkie Dik en een vogeltje: een kort voorleesverhaal.',
        es: 'Dikkie Dik y un pajarito: un cuento corto leído en voz alta.' },
      { id: 'dikkie-logeren', yt: 'LvKx9DqQtyU', lv: ['A1'], land: 'nl', t: 'Logeren | Voorleesverhalen voor Kinderen | Dikkie Dik', story: true,
        nl: 'Dikkie Dik gaat logeren (een nachtje ergens anders slapen). Een kort voorleesverhaal.',
        es: 'Dikkie Dik va a quedarse a dormir en otra casa («logeren»). Un cuento corto leído en voz alta.' },
      { id: 'nijntje-bal', yt: 'Jy7OkRdu_L0', lv: ['A1'], land: 'nl', t: 'nijntje speelt met de bal • nijntje en vriendjes',
        nl: 'Een tekenfilmpje van nijntje en haar vriendjes: nijntje speelt met de bal.',
        es: 'Una caricatura de Miffy (nijntje) y sus amigos: Miffy juega con la pelota.' },
      { id: 'sesam-logeren', yt: 'AMF1B1dilPw', lv: ['A1', 'A2'], land: 'nl', t: 'Sesamstraat - Logeren - Tommie & Ieniemienie (Origineel)',
        nl: 'Een stukje uit de Nederlandse Sesamstraat: de hond Tommie en Ieniemienie gaan logeren.',
        es: 'Un fragmento de Sesamstraat, el Plaza Sésamo neerlandés: el perro Tommie e Ieniemienie se quedan a dormir fuera de casa.' },
      { id: 'dikkie-dieren', yt: 'uAn80Pv62K8', lv: ['A1', 'A2'], land: 'nl', t: 'Dikkie Dik ontmoet veel dieren! 🐦 | Compilatie | Voorleesverhalen voor Kinderen', story: true,
        nl: 'Een reeks voorleesverhalen achter elkaar: Dikkie Dik ontmoet veel dieren.',
        es: 'Varios cuentos seguidos: Dikkie Dik conoce a muchos animales.' },
      { id: 'dikkie-winter', yt: 'Sy4iQVsHfz0', lv: ['A1', 'A2'], land: 'nl', t: 'Dikkie Dik in de winter ❄️ | Compilatie | Voorleesverhalen voor Kinderen', story: true,
        nl: 'Een reeks voorleesverhalen van Dikkie Dik in de winter.',
        es: 'Varios cuentos seguidos de Dikkie Dik en invierno.' },
      { id: 'peppa-teddy', yt: 'aqtooBEBZWI', lv: ['A1', 'A2'], land: 'nl', t: 'Peppa Pig Nederlands Compilatie 🧸 Teddy Gaat Een Dagje Uit 🧸 Tekenfilm',
        nl: 'Peppa Pig (Peppa de Big) in het Nederlands, van het officiële kanaal: een reeks afleveringen, met Teddy die een dagje uitgaat.',
        es: 'Peppa Pig en neerlandés, del canal oficial: varios episodios seguidos, entre ellos el día de paseo de Teddy.' },
      { id: 'peppa-verkleed', yt: 'XWO69pmUBhY', lv: ['A1', 'A2'], land: 'nl', t: 'Peppa Pig Nederlands Compilatie | Verkleedpartijtje | Tekenfilm',
        nl: 'Peppa Pig in het Nederlands: een reeks afleveringen, met een verkleedpartijtje.',
        es: 'Peppa Pig en neerlandés: varios episodios seguidos, entre ellos una fiesta de disfraces.' },
      { id: 'sam-goed-bezig', yt: '5lnYWSn74LA', lv: ['A2'], land: 'nl', t: 'Brandweerman Sam Nederlands | Goed bezig! - volledige aflevering',
        nl: 'Een hele aflevering van Brandweerman Sam in het Nederlands. Meer tempo en meer personages dan bij Peppa.',
        es: 'Un episodio completo de Bombero Sam (Brandweerman Sam) en neerlandés. Más rápido y con más personajes que Peppa.' },
      { id: 'klokhuis-vierdaagse', yt: '1bASGXiBiC4', lv: ['B1', 'B2'], land: 'nl', t: 'De organisatie van de Vierdaagse | Het Klokhuis',
        nl: 'Het Klokhuis kijkt hoe de Vierdaagse in Nijmegen georganiseerd wordt, het grote wandelevenement.',
        es: 'Het Klokhuis muestra cómo se organiza la Vierdaagse de Nimega, una gran caminata de cuatro días.' }
    ],

    /* ---------- Frans (fr-nl) ---------- */
    fr: [
      { id: 'peppa-fruits', yt: 'VHN09Iz0VSE', lv: ['A1'], land: 'fr', t: 'Peppa Pig Français – Les Fruits',
        nl: 'Peppa Pig in het Frans over fruit: korte zinnen en woorden die je meteen ziet.' },
      { id: 'peppa-fr', yt: 'ocpDy9NWrxc', lv: ['A1', 'A2'], land: 'fr', t: 'Peppa Pig Français',
        nl: 'Meer Peppa Pig in het Frans: eenvoudige gesprekken in een gezin.' },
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
      { id: 'pepee-balerin', yt: 'jzj7yuZ9-9Y', lv: ['A1', 'A2'], land: 'tr', t: 'Pepee – Balerin Duduu',
        nl: 'Pepee, een bekende Turkse tekenfilm voor kleine kinderen: eenvoudig en duidelijk Turks.' },
      { id: 'pepee-oyun', yt: 'F75jP8DGFfg', lv: ['A1', 'A2'], land: 'tr', t: 'Pepee – Yaşasın Oyun Oynamak',
        nl: 'Pepee over buiten spelen.' },
      { id: 'pepee-deniz', yt: '-zOVJjAgBus', lv: ['A1', 'A2'], land: 'tr', t: 'Pepee – Denizde Yüzmek 2',
        nl: 'Pepee gaat zwemmen in de zee.' },
      { id: 'rafadan-17', yt: 'pKcmxBPV1hc', lv: ['A2', 'B1'], land: 'tr', t: 'Rafadan Tayfa 17. Bölüm (Grup Rafadan)',
        nl: 'Rafadan Tayfa, een populaire Turkse tekenfilm over een groep kinderen in een buurt in Istanbul. Deze aflevering heet «Grup Rafadan».' },
      { id: 'rafadan-91', yt: 'hCme5YDCDG4', lv: ['A2', 'B1'], land: 'tr', t: 'Rafadan Tayfa 91. Bölüm Sağlık Muhafızları',
        nl: 'Rafadan Tayfa: de kinderen worden «gezondheidsbewakers».' },
      { id: 'evrim-ahlak', yt: 'RPMMdqQ31fU', lv: ['C1', 'C2'], land: 'tr', t: 'Ahlakın Temeli ve Evrimsel Kökenleri',
        nl: 'Evrim Ağacı, een Turks wetenschapskanaal, over waar moraal vandaan komt. Lange zinnen en veel vaktaal.' }
    ]
  };
})(window.SPT);
