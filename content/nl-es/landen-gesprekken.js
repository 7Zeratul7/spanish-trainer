/* «De viaje» (neerlandés para hispanohablantes): una conversación guiada sin IA por país (id 'pais-nl-<país>').
   Hace juego con content/nl-es/landen-praten.js. Opción [texto, traducción] = correcta; [texto, '✗ explicación'] = incorrecta.
   La otra persona habla como en su país (las palabras locales se explican en la traducción); tú hablas neerlandés estándar.
   Las excepciones se nombran siempre como «Excepción» con su razón. */
(function (S) {
  'use strict';
  if (!S.isCourse || !S.isCourse('nl-es')) return;
  const G = S.GESPREKKEN = S.GESPREKKEN || {};
  const P = id => 'pais-nl-' + id;
  Object.assign(G, {
    [P('nl')]: { who: 'Henk', turns: [
      ['Goedemiddag! Wilt u een stukje kaas proeven? Deze oude kaas is heerlijk.', '¡Buenas tardes! ¿Quiere probar un pedacito de queso? Este queso viejo está riquísimo.', [
        ['Ja, graag! Dank u wel.', '¡Sí, con gusto! Muchas gracias.'],
        ['Lekker! Hoe oud is deze kaas?', '¡Rico! ¿Cuántos años tiene este queso?'],
        ['Ja, ik wil graag proeven het.', '✗ El verbo en infinitivo va al final: «Ik wil het graag proeven».']]],
      ['Hij is twee jaar oud. Lekker, hè? Hoeveel wilt u?', 'Tiene dos años. Rico, ¿no? ¿Cuánto quiere? («hè?» = ¿no?, ¿verdad?)', [
        ['Een stuk van een pond, alstublieft.', 'Un pedazo de medio kilo, por favor. («een pond» = 500 gramos en los Países Bajos.)'],
        ['Tweehonderd gram, alstublieft.', 'Doscientos gramos, por favor.'],
        ['Een stuk van twee honderd gram.', '✗ Los números se escriben juntos: «tweehonderd».']]],
      ['Alstublieft. Dat is dan zes euro vijftig. Pinnen of contant?', 'Aquí tiene. Son seis euros con cincuenta. ¿Con tarjeta o en efectivo? («pinnen» = pagar con tarjeta de débito.)', [
        ['Pinnen, graag.', 'Con tarjeta, por favor.'],
        ['Contant. Hier is zeven euro.', 'En efectivo. Aquí tiene siete euros.'],
        ['Ik betaal met pinnen.', '✗ «Pinnen» ya es un verbo: «Ik pin» o simplemente «Pinnen, graag».']]]
    ], end: ['Dank u wel en nog een fijne dag! Doei!', '¡Muchas gracias y que tenga un buen día! ¡Chao!'] },

    [P('be')]: { who: 'Mevrouw Peeters', turns: [
      ['Goeiedag! Waarmee kan ik u helpen?', '¡Buenos días! ¿En qué le puedo ayudar? («goeiedag» = saludo típico en Flandes, a cualquier hora.)', [
        ['Ik zoek een doosje pralines als cadeau.', 'Busco una cajita de bombones para regalar.'],
        ['Goeiedag! Mag ik eens kijken?', '¡Buenos días! ¿Puedo mirar?'],
        ['Ik zoek naar een doosje pralines voor cadeau.', '✗ «Als cadeau» = para regalar. «Voor cadeau» no se dice.']]],
      ['Amai, dan zit u hier goed! Een doosje van twaalf of van vierentwintig?', '¡Guau, entonces está en el sitio correcto! ¿Una cajita de doce o de veinticuatro? («amai!» = ¡guau!, flamenco.)', [
        ['Van twaalf, alstublieft. Wat kost dat?', 'De doce, por favor. ¿Cuánto cuesta?'],
        ['Van vierentwintig. Het is voor mijn familie.', 'De veinticuatro. Es para mi familia.'],
        ['Van twaalf. Hoeveel kost dat het?', '✗ Sobra «het»: «Hoeveel kost dat?» o «Wat kost dat?».']]],
      ['Dat is vijftien euro. Allez, ik doe er een gratis praline bij.', 'Son quince euros. Bueno, le pongo un bombón gratis. («allez» = venga, bueno, flamenco.)', [
        ['Dat is heel vriendelijk! Dank u wel.', '¡Qué amable! Muchas gracias.'],
        ['Merci! Hier is twintig euro.', '¡Gracias! Aquí tiene veinte euros. (Excepción: «merci» viene del francés, pero en Flandes se usa mucho para dar las gracias.)'],
        ['Dat is heel vriendelijk van jij!', '✗ Después de «van» va la forma objeto: «van u» (o informal «van jou»).']]]
    ], end: ['Graag gedaan! Nog een schone dag in Brugge!', '¡De nada! ¡Que tenga un lindo día en Brujas! (Excepción: «schoon» = bonito en Flandes; en los Países Bajos «schoon» significa limpio.)'] },

    [P('sr')]: { who: 'Tante Irma', turns: [
      ['Odi! Fa waka? Kom, kijk, de mango’s zijn vandaag heel switi.', '¡Hola! ¿Qué tal? Ven, mira, los mangos hoy están muy dulces. («odi», «fa waka?» y «switi» = hola, qué tal y dulce, en sranan.)', [
        ['Odi! Het gaat goed. Hoeveel kosten de mango’s?', '¡Hola! Bien. ¿Cuánto cuestan los mangos?'],
        ['Goedemorgen! Ik wil graag drie mango’s.', '¡Buenos días! Quiero tres mangos, por favor.'],
        ['Odi! Hoeveel kost de mango’s?', '✗ «Mango’s» es plural, así que el verbo va en plural: «kosten».']]],
      ['Drie voor tien Surinaamse dollar. Wil je ook een roti, mi boi?', 'Tres por diez dólares surinameses. ¿Quieres también un roti, amigo? («mi boi» = amigo, mi pana; roti = pan plano relleno con pollo y papa.)', [
        ['Ja, graag! Met kip, alstublieft.', '¡Sí, por favor! Con pollo.'],
        ['Wat is een roti precies?', '¿Qué es exactamente un roti?'],
        ['Ja, ik wil een roti hebben met kip graag.', '✗ Orden más natural: «Ja, graag een roti met kip».']]],
      ['Hier, mijn kind. Weet je wat «grantangi» betekent?', 'Aquí tienes, hijo. ¿Sabes qué significa «grantangi»?', [
        ['Nee. Wat betekent het?', 'No. ¿Qué significa?'],
        ['Is het «dank je wel»?', '¿Es «muchas gracias»?'],
        ['Nee. Wat betekent het woord betekent?', '✗ El verbo aparece dos veces: «Wat betekent dat woord?».']]]
    ], end: ['Grantangi betekent «dank je wel». Grantangi, mi boi, en tot de volgende keer!', '«Grantangi» significa «muchas gracias». ¡Grantangi, amigo, y hasta la próxima!'] },

    [P('cw')]: { who: 'Mila', turns: [
      ['Bon dia! Bon bini op Mambo Beach! Kon ta bai?', '¡Buenos días! ¡Bienvenido a Mambo Beach! ¿Cómo va? (Papiamento: «bon dia», «bon bini», «kon ta bai?».)', [
        ['Mi ta bon! En met jou?', '¡Estoy bien! ¿Y tú? («mi ta bon» = estoy bien, en papiamento.)'],
        ['Goedemorgen! Goed, dank je.', '¡Buenos días! Bien, gracias.'],
        ['Kon ta bai! Ik ben goed.', '✗ «Kon ta bai?» es la pregunta; contesta «Mi ta bon» o «Goed, dank je». Y en neerlandés se dice «Het gaat goed», no «Ik ben goed».']]],
      ['Heel goed! Wat wil je drinken? Ik heb mango, papaja en passievrucht.', '¡Muy bien! ¿Qué quieres tomar? Tengo mango, papaya y maracuyá.', [
        ['Een batido met mango, graag.', 'Un batido de mango, por favor.'],
        ['Passievrucht klinkt lekker. Eentje, graag.', 'El maracuyá suena rico. Uno, por favor.'],
        ['Een batido van mango, graag.', '✗ Para el sabor se dice «met»: «een batido met mango» (o «een mangobatido»).']]],
      ['Komt eraan! Wil je er ook een pastechi bij? Dat is een gevuld pasteitje.', '¡Ya va! ¿Quieres también un pastechi? Es una empanadita rellena.', [
        ['Ja, lekker! Met kaas, alstublieft.', '¡Sí, qué rico! De queso, por favor.'],
        ['Nee, dank je. Alleen de batido.', 'No, gracias. Solo el batido.'],
        ['Ja, ik heb honger op een pastechi.', '✗ Tener ganas de algo: «Ik heb zin in een pastechi».']]]
    ], end: ['Danki! Geniet van het strand!', '¡Gracias! ¡Disfruta de la playa! («danki» = gracias, en papiamento.)'] },

    [P('za')]: { who: 'Oom Kobus', turns: [
      ['Goeiemôre! Welkom op die plaas. Hoe gaan dit?', '¡Buenos días! Bienvenido a la finca. ¿Cómo te va? (Afrikáans: «goeiemôre» = goedemorgen; «die plaas» = de boerderij; «hoe gaan dit?» = hoe gaat het?)', [
        ['Goedemorgen! Het gaat goed, dank u.', '¡Buenos días! Me va bien, gracias.'],
        ['Goeiemôre! Goed, dank u. Wat een mooie boerderij!', '¡Buenos días! Bien, gracias. ¡Qué finca tan bonita!'],
        ['Goedemorgen! Hoe gaan dit met u?', '✗ «Hoe gaan dit?» es afrikáans. En neerlandés se dice «Hoe gaat het met u?».']]],
      ['Baie dankie! Wil jy ons druiwesap of ons wyn proe?', '¡Muchas gracias! ¿Quieres probar nuestro jugo de uva o nuestro vino? (Afrikáans: «baie dankie» = heel erg bedankt; «wyn proe» = wijn proeven.)', [
        ['Graag de wijn. Is het een rode wijn?', 'El vino, por favor. ¿Es un vino tinto?'],
        ['Het druivensap, graag. Ik moet nog rijden.', 'El jugo de uva, por favor. Todavía tengo que manejar.'],
        ['Ik wil proe de wijn.', '✗ «Proe» es afrikáans. En neerlandés el infinitivo va al final: «Ik wil de wijn proeven».']]],
      ['Lekker, nè? ’n Bottel kos honderd rand.', 'Rico, ¿no? Una botella cuesta cien rand. (Afrikáans: «nè?» = hè?; «’n bottel kos» = een fles kost.)', [
        ['Heerlijk! Ik neem een fles, alstublieft.', '¡Riquísimo! Me llevo una botella, por favor.'],
        ['Het is erg lekker. Mag ik met de kaart betalen?', 'Está muy rico. ¿Puedo pagar con tarjeta?'],
        ['Ik neem ’n bottel.', '✗ Eso es afrikáans. En neerlandés: «Ik neem een fles».']]]
    ], end: ['Dankie, my vriend! Lekker bly in Suid-Afrika!', '¡Gracias, amigo! ¡Que disfrutes Sudáfrica! (Afrikáans: «lekker bly» = geniet van je verblijf.)'] }
  });
})(window.SPT);
