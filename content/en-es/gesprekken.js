/* Inglés para hispanohablantes — conversaciones guiadas sin IA (js/gesprek.js), una por unidad (el rollenspel).
   Opción [texto, traducción] = correcta; [texto, '✗ explicación'] = incorrecta o poco natural. {me} = tu nombre.
   Inglés estadounidense. Las excepciones se nombran siempre como «Excepción» con su razón. */
(function (S) {
  'use strict';
  if (!S.isCourse || !S.isCourse('en-es')) return;
  const G = S.GESPREKKEN = S.GESPREKKEN || {};
  Object.assign(G, {
    /* ───────── A1 ───────── */
    'en-a1-01': { who: 'Jessica', turns: [
      ['Hi! I’m Jessica. What’s your name?', '¡Hola! Soy Jessica. ¿Cómo te llamas?', [
        ['Hi Jessica! My name is {me}.', '¡Hola, Jessica! Me llamo {me}.'],
        ['Hi! I’m {me}. Nice to meet you.', '¡Hola! Soy {me}. Mucho gusto.'],
        ['Hi! I have {me}.', '✗ «Have» es tener. Para el nombre: «My name is…» o «I’m…».']]],
      ['Nice to meet you too! Where are you from?', '¡Mucho gusto también! ¿De dónde eres?', [
        ['I’m from Mexico. And you?', 'Soy de México. ¿Y tú?'],
        ['I from Mexico.', '✗ Falta el verbo «to be»: «I’m from Mexico». En inglés el verbo nunca se omite.'],
        ['I am of Mexico.', '✗ Para el origen se usa «from», no «of».']]],
      ['I’m from Miami, Florida. Do you speak English?', 'Soy de Miami, Florida. ¿Hablas inglés?', [
        ['A little. I’m learning English.', 'Un poco. Estoy aprendiendo inglés.'],
        ['Yes, a little bit.', 'Sí, un poquito.'],
        ['Yes, I speak a little english.', '✗ Los idiomas van con mayúscula en inglés: «English».']]],
      ['Great! How are you today?', '¡Genial! ¿Cómo estás hoy?', [
        ['I’m good, thanks! How about you?', '¡Bien, gracias! ¿Y tú?'],
        ['Fine, thank you. And you?', 'Bien, gracias. ¿Y tú?'],
        ['I have good, thanks.', '✗ Para estados de ánimo se usa «to be»: «I’m good».']]]
    ], end: ['I’m great, thanks! See you at lunch!', '¡Muy bien, gracias! ¡Nos vemos en el almuerzo!'] },

    'en-a1-02': { who: 'Tom', turns: [
      ['Nice photo! Who is that?', '¡Bonita foto! ¿Quién es?', [
        ['That’s my mom. Her name is Rosa.', 'Es mi mamá. Se llama Rosa.'],
        ['That’s my mom. His name is Rosa.', '✗ Para una mujer el posesivo es «her», no «his». En inglés el posesivo concuerda con quien posee.'],
        ['Is my mom.', '✗ En inglés siempre hace falta sujeto: «That’s my mom» o «She’s my mom».']]],
      ['How old is she?', '¿Cuántos años tiene?', [
        ['She’s fifty.', 'Tiene cincuenta.'],
        ['She’s fifty years old.', 'Tiene cincuenta años.'],
        ['She has fifty years.', '✗ La edad va con «to be» en inglés: «She’s fifty (years old)».']]],
      ['Do you have any brothers or sisters?', '¿Tienes hermanos o hermanas?', [
        ['Yes, I have one brother and two sisters.', 'Sí, tengo un hermano y dos hermanas.'],
        ['No, I’m an only child.', 'No, soy hijo/a único/a.'],
        ['Yes, I have two sister.', '✗ Con dos o más: plural con -s: «two sisters».']]],
      ['And who’s the man with the dog?', '¿Y quién es el señor con el perro?', [
        ['That’s my grandpa. He lives with us.', 'Es mi abuelo. Vive con nosotros.'],
        ['That’s my grandpa. He live with us.', '✗ Con he/she/it el verbo en presente lleva -s: «he lives».'],
        ['My uncle. His dog is Max.', 'Mi tío. Su perro es Max.']]]
    ], end: ['What a nice family!', '¡Qué linda familia!'] },

    'en-a1-03': { who: 'the server', turns: [
      ['Hi there! What can I get you to drink?', '¡Hola! ¿Qué te traigo de tomar?', [
        ['A coffee, please.', 'Un café, por favor.'],
        ['Can I have an iced tea, please?', '¿Me da un té helado, por favor?'],
        ['Give me coffee.', '✗ Suena muy brusco. Mejor: «A coffee, please» o «Can I have a coffee?».']]],
      ['Sure. Anything to eat?', 'Claro. ¿Algo de comer?', [
        ['Yes, a bagel with cream cheese, please.', 'Sí, un bagel con queso crema, por favor.'],
        ['I’d like a muffin, please.', 'Quisiera un muffin, por favor.'],
        ['Yes, a sandwich of cheese.', '✗ En inglés el ingrediente va antes: «a cheese sandwich».']]],
      ['Anything else?', '¿Algo más?', [
        ['No, that’s all, thanks.', 'No, eso es todo, gracias.'],
        ['A glass of water, please.', 'Un vaso de agua, por favor.'],
        ['No, is all.', '✗ Falta el sujeto: «That’s all» o «That’s it».']]],
      ['Here you go. Enjoy!', 'Aquí tienes. ¡Que lo disfrutes!', [
        ['Thank you! Can I get the check, please?', '¡Gracias! ¿Me trae la cuenta, por favor?'],
        ['Thanks! How much is it?', '¡Gracias! ¿Cuánto es?'],
        ['Thank you! The account, please.', '✗ En un restaurante en EE. UU. se dice «the check». «Account» es una cuenta de banco.']]]
    ], end: ['Sure, that’s $8.50. Have a great day!', 'Claro, son $8.50. ¡Que tengas un buen día!'] },

    'en-a1-04': { who: 'Megan', turns: [
      ['What time do you usually get up?', '¿A qué hora te levantas normalmente?', [
        ['I get up at seven.', 'Me levanto a las siete.'],
        ['Usually at six thirty.', 'Normalmente a las seis y media.'],
        ['I get up in seven.', '✗ Con horas se usa «at»: «at seven».']]],
      ['How do you get to work?', '¿Cómo llegas al trabajo?', [
        ['I take the bus.', 'Tomo el autobús.'],
        ['I go by car.', 'Voy en carro.'],
        ['I go in bus.', '✗ Medio de transporte: «by bus» o «I take the bus».']]],
      ['What do you do in the evening?', '¿Qué haces en la noche?', [
        ['I cook dinner and watch TV.', 'Preparo la cena y veo la tele.'],
        ['I usually go to the gym.', 'Normalmente voy al gimnasio.'],
        ['I usually going to the gym.', '✗ Para rutinas se usa el presente simple: «I usually go».']]],
      ['Does your sister live with you?', '¿Tu hermana vive contigo?', [
        ['No, she doesn’t. She lives in Bogotá.', 'No. Vive en Bogotá.'],
        ['Yes, she does.', 'Sí.'],
        ['No, she don’t.', '✗ Con he/she/it se usa «doesn’t»: «she doesn’t».']]]
    ], end: ['Cool! My day is pretty boring, haha.', '¡Qué bien! Mi día es bastante aburrido, jaja.'] },

    'en-a1-05': { who: 'a New Yorker', turns: [
      ['Hey, do you need help?', 'Oye, ¿necesitas ayuda?', [
        ['Yes, please. Where is the subway station?', 'Sí, por favor. ¿Dónde está la estación del metro?'],
        ['Excuse me, how do I get to the museum?', 'Disculpa, ¿cómo llego al museo?'],
        ['Yes. Where is the metro?', 'Se entiende, pero en Nueva York se dice «the subway».']]],
      ['Go straight and turn left on 5th Avenue.', 'Sigue derecho y dobla a la izquierda en la Quinta Avenida.', [
        ['Straight and then left on 5th Avenue?', '¿Derecho y luego a la izquierda en la Quinta Avenida?'],
        ['Sorry, can you repeat that?', 'Perdón, ¿puedes repetirlo?'],
        ['Straight and then right?', '✗ Dijo «left» (izquierda), no «right».']]],
      ['Yes. It’s next to the bank.', 'Sí. Está al lado del banco.', [
        ['Is it far?', '¿Está lejos?'],
        ['Can I walk there?', '¿Puedo ir caminando?'],
        ['Is it long?', '✗ «Long» es largo. Para distancia se dice «far».']]],
      ['No, it’s about five minutes.', 'No, unos cinco minutos.', [
        ['Thanks a lot!', '¡Muchas gracias!'],
        ['Thank you so much. Have a nice day!', 'Muchísimas gracias. ¡Que tengas buen día!'],
        ['You’re welcome!', '✗ «You’re welcome» es «de nada»: lo dice quien ayudó, no tú.']]]
    ], end: ['No problem. Enjoy the city!', '¡De nada! Disfruta la ciudad.'] },

    'en-a1-06': { who: 'the salesperson', turns: [
      ['Hi! Can I help you?', '¡Hola! ¿Te puedo ayudar?', [
        ['Yes, how much is this shirt?', 'Sí, ¿cuánto cuesta esta camisa?'],
        ['I’m just looking, thanks.', 'Solo estoy mirando, gracias.'],
        ['Yes, how much costs this shirt?', '✗ Se dice «How much is this shirt?» o «How much does this shirt cost?».']]],
      ['It’s $35, but today it’s 20% off.', 'Cuesta $35, pero hoy tiene 20 % de descuento.', [
        ['Great! Do you have it in a medium?', '¡Genial! ¿La tiene en talla M?'],
        ['Do you have it in blue?', '¿La tiene en azul?'],
        ['Great! Do you have it in size medium in blue color?', 'Se entiende, pero suena pesado. Basta: «Do you have it in a medium? In blue?».']]],
      ['Here you go. Do you want to try it on?', 'Aquí tienes. ¿Te la quieres probar?', [
        ['Yes, please. Where are the fitting rooms?', 'Sí, por favor. ¿Dónde están los probadores?'],
        ['Sure. It fits great!', 'Claro. ¡Me queda perfecta!'],
        ['Yes, I want to prove it.', '✗ «Prove» es demostrar. Probarse ropa: «try on».']]],
      ['How would you like to pay?', '¿Cómo quieres pagar?', [
        ['By card, please.', 'Con tarjeta, por favor.'],
        ['Cash.', 'En efectivo.'],
        ['With card.', 'Se entiende, pero lo normal es «by card» o «with a credit card».']]]
    ], end: ['Perfect. Here’s your receipt!', '¡Perfecto! Aquí está tu recibo.'] },

    'en-a1-07': { who: 'Ken', turns: [
      ['Hey! What’s the weather like there?', '¡Hola! ¿Qué tiempo hace allá?', [
        ['It’s hot and sunny.', 'Hace calor y sol.'],
        ['It’s really warm today. 86 degrees!', 'Hoy hace mucho calor. ¡86 grados!'],
        ['It makes hot.', '✗ Traducción literal de «hace calor». En inglés: «It’s hot».']]],
      ['Here it’s snowing and it’s 20 degrees.', 'Aquí está nevando y hace 20 grados.', [
        ['Wow, that’s cold! I don’t like snow.', '¡Uy, qué frío! No me gusta la nieve.'],
        ['Is it always so cold in Chicago?', '¿Siempre hace tanto frío en Chicago?'],
        ['Wow! I no like snow.', '✗ La negación en presente: «I don’t like snow».']]],
      ['Can you skate?', '¿Sabes patinar?', [
        ['No, I can’t. But I can swim really well.', 'No, no sé. Pero nado muy bien.'],
        ['Yes, I can. I love it!', 'Sí. ¡Me encanta!'],
        ['No, I can’t to skate.', '✗ Después de «can» el verbo va sin «to»: «I can’t skate».']]],
      ['Are you coming to Chicago sometime?', '¿Vienes a Chicago algún día?', [
        ['Maybe in the summer!', '¡Quizás en verano!'],
        ['Yes, in July. It’s warmer then.', 'Sí, en julio. Hace más calor.'],
        ['Yes, in the summer, is more hot.', '✗ «Hot» forma «hotter». Y falta sujeto: «it’s hotter».']]]
    ], end: ['Awesome! We can go to the beach on the lake.', '¡Genial! Podemos ir a la playa del lago.'] },

    'en-a1-08': { who: 'Ryan', turns: [
      ['So, what do you like to do in your free time?', 'Y, ¿qué te gusta hacer en tu tiempo libre?', [
        ['I like playing soccer and reading.', 'Me gusta jugar fútbol y leer.'],
        ['I love music. I play the guitar.', 'Me encanta la música. Toco la guitarra.'],
        ['I like play soccer.', '✗ Después de «like»: «like playing» o «like to play».']]],
      ['How often do you play?', '¿Cada cuánto juegas?', [
        ['Twice a week.', 'Dos veces por semana.'],
        ['Almost every day.', 'Casi todos los días.'],
        ['Two times for week.', '✗ Se dice «twice a week» (o «two times a week»), con «a», no «for».']]],
      ['Cool. I’m into video games. Do you play?', 'Qué bien. A mí me gustan los videojuegos. ¿Tú juegas?', [
        ['Sometimes, but not very often.', 'A veces, pero no muy seguido.'],
        ['Yes! Let’s play together.', '¡Sí! Juguemos juntos.'],
        ['Yes, I am playing every day.', '✗ Para hábitos se usa el presente simple: «I play every day».']]],
      ['Do you want to do something on Saturday?', '¿Quieres hacer algo el sábado?', [
        ['Sure! How about soccer in the park?', '¡Claro! ¿Qué tal fútbol en el parque?'],
        ['Sounds good. What do you want to do?', 'Me parece bien. ¿Qué quieres hacer?'],
        ['Sure! On the Saturday.', '✗ Con días se dice «on Saturday», sin «the».']]]
    ], end: ['Deal! Soccer on Saturday.', '¡Hecho! Fútbol el sábado.'] },

    'en-a1-09': { who: 'the landlord', turns: [
      ['Hello, you’re calling about the apartment?', 'Hola, ¿llama por el apartamento?', [
        ['Yes. How many bedrooms does it have?', 'Sí. ¿Cuántas habitaciones tiene?'],
        ['Yes, is it still available?', 'Sí, ¿sigue disponible?'],
        ['Yes. How many bedrooms it has?', '✗ En preguntas se usa «does»: «How many bedrooms does it have?».']]],
      ['Two bedrooms and one bathroom.', 'Dos habitaciones y un baño.', [
        ['Does it have air conditioning?', '¿Tiene aire acondicionado?'],
        ['How much is the rent?', '¿Cuánto es el alquiler?'],
        ['It has air conditioner?', 'Se entiende en el habla, pero lo correcto es «Does it have air conditioning?».']]],
      ['Yes, it does. The rent is $1,800 a month.', 'Sí. El alquiler es $1,800 al mes.', [
        ['Are utilities included?', '¿Los servicios están incluidos?'],
        ['That’s a little expensive.', 'Es un poco caro.'],
        ['Is included the electricity?', '✗ Orden en preguntas: «Is electricity included?».']]],
      ['No, they’re not. Would you like to see it?', 'No. ¿Le gustaría verlo?', [
        ['Yes, please. Can I come tomorrow?', 'Sí, por favor. ¿Puedo ir mañana?'],
        ['Sure. Is Friday at five OK?', 'Claro. ¿Le parece bien el viernes a las cinco?'],
        ['Yes. I can come tomorrow?', '✗ En preguntas «can» va antes del sujeto: «Can I come tomorrow?».']]]
    ], end: ['Sure. See you then!', '¡Claro, nos vemos!'] },

    'en-a1-10': { who: 'Megan', turns: [
      ['Hey! Any plans for the weekend?', '¡Hola! ¿Planes para el fin de semana?', [
        ['Not yet. Do you want to see a movie on Saturday?', 'Todavía no. ¿Quieres ver una película el sábado?'],
        ['Let’s go to Central Park!', '¡Vamos a Central Park!'],
        ['Not yet. You want see a movie?', '✗ Falta «do» y «to»: «Do you want to see a movie?».']]],
      ['I can’t on Saturday, I work. Sunday?', 'El sábado no puedo, trabajo. ¿El domingo?', [
        ['Sunday is perfect. What time?', 'El domingo es perfecto. ¿A qué hora?'],
        ['OK, Sunday then. How about three?', 'Está bien, el domingo. ¿Qué tal a las tres?'],
        ['OK, Sunday. What hour?', '✗ Para preguntar la hora se dice «What time?».']]],
      ['Three is good. Where should we meet?', 'A las tres está bien. ¿Dónde nos vemos?', [
        ['In front of the movie theater?', '¿Frente al cine?'],
        ['Let’s meet at the coffee shop on the corner.', 'Veámonos en la cafetería de la esquina.'],
        ['In the front of the cinema.', 'Se entiende, pero en EE. UU. se dice «movie theater», y «in front of» sin «the».']]],
      ['Great! What movie do you want to see?', '¡Genial! ¿Qué película quieres ver?', [
        ['A comedy sounds fun.', 'Una comedia suena divertido.'],
        ['You choose!', '¡Elige tú!'],
        ['I don’t know still.', '✗ «Todavía no lo sé» = «I don’t know yet».']]]
    ], end: ['Awesome, see you Sunday!', '¡Genial, nos vemos el domingo!'] },

    /* ───────── A2 ───────── */
    'en-a2-01': { who: 'Ashley', turns: [
      ['Good morning! How was your weekend?', '¡Buenos días! ¿Qué tal tu fin de semana?', [
        ['It was great! I went to the beach.', '¡Muy bien! Fui a la playa.'],
        ['Pretty relaxing. I slept a lot.', 'Bastante relajado. Dormí mucho.'],
        ['It was great! I goed to the beach.', '✗ Excepción: «go» es irregular; el pasado es «went», no «goed».']]],
      ['What else did you do?', '¿Qué más hiciste?', [
        ['On Sunday I visited my parents.', 'El domingo visité a mis papás.'],
        ['I watched a movie with friends.', 'Vi una película con amigos.'],
        ['On Sunday I visit my parents.', '✗ Para algo terminado en el pasado: «I visited».']]],
      ['Nice! I binge-watched a series all weekend.', '¡Qué bien! Yo vi una serie todo el fin de semana.', [
        ['Which series did you watch?', '¿Qué serie viste?'],
        ['Was it good?', '¿Estuvo buena?'],
        ['Which series did you watched?', '✗ Después de «did» el verbo va en forma base: «did you watch».']]],
      ['A crime show. So good! Want to grab a coffee?', 'Una serie policiaca. ¡Buenísima! ¿Vamos por un café?', [
        ['Sure! I didn’t have breakfast.', '¡Claro! No desayuné.'],
        ['Yes, let’s go!', '¡Sí, vamos!'],
        ['Sure! I didn’t had breakfast.', '✗ Después de «didn’t» va la forma base: «I didn’t have».']]]
    ], end: ['Let’s go!', '¡Vamos!'] },

    'en-a2-02': { who: 'Mike', turns: [
      ['Where did you go on vacation?', '¿Adónde fuiste de vacaciones?', [
        ['I went to Peru.', 'Fui a Perú.'],
        ['I traveled to Peru with my sister.', 'Viajé a Perú con mi hermana.'],
        ['I was in Peru for vacation.', 'Estuve en Perú de vacaciones. Correcto (lo normal es «on vacation»).']]],
      ['Cool! How long did you stay?', '¡Genial! ¿Cuánto tiempo te quedaste?', [
        ['Two weeks.', 'Dos semanas.'],
        ['We stayed for ten days.', 'Nos quedamos diez días.'],
        ['During two weeks.', 'Se entiende, pero para duración se usa «for»: «for two weeks».']]],
      ['What did you see?', '¿Qué viste?', [
        ['We saw Machu Picchu. It was amazing!', 'Vimos Machu Picchu. ¡Fue increíble!'],
        ['We seed Machu Picchu.', '✗ Excepción: «see» es irregular; el pasado es «saw».'],
        ['We hiked a lot in the mountains.', 'Caminamos mucho en la montaña.']]],
      ['And the food?', '¿Y la comida?', [
        ['Delicious! I ate ceviche every day.', '¡Deliciosa! Comí ceviche todos los días.'],
        ['Really good, but a little spicy.', 'Muy rica, pero un poco picante.'],
        ['Delicious! I eated ceviche every day.', '✗ Excepción: «eat» es irregular; el pasado es «ate».']]]
    ], end: ['I want to go there someday!', '¡Quiero ir algún día!'] },

    'en-a2-03': { who: 'Dr. Lee', turns: [
      ['Hi, what seems to be the problem?', 'Hola, ¿qué le pasa?', [
        ['I have a headache and I feel very tired.', 'Me duele la cabeza y me siento muy cansado/a.'],
        ['I don’t feel well. I have a fever.', 'No me siento bien. Tengo fiebre.'],
        ['I have pain of head.', '✗ En inglés se forma una palabra: «a headache».']]],
      ['How long have you felt like this?', '¿Desde cuándo se siente así?', [
        ['For three days.', 'Desde hace tres días.'],
        ['Since Monday.', 'Desde el lunes.'],
        ['Since three days.', '✗ Con una cantidad de tiempo se usa «for»; «since» es para un punto en el tiempo (since Monday).']]],
      ['You should drink lots of water and rest.', 'Debería tomar mucha agua y descansar.', [
        ['Should I take any medicine?', '¿Debo tomar alguna medicina?'],
        ['Can I go to work?', '¿Puedo ir a trabajar?'],
        ['Should I to take medicine?', '✗ Después de «should» el verbo va sin «to»: «Should I take…».']]],
      ['You shouldn’t go to work for a couple of days.', 'No debería ir a trabajar un par de días.', [
        ['OK, thank you, doctor.', 'De acuerdo, gracias, doctor/a.'],
        ['Can you give me a note for work?', '¿Me puede dar una nota para el trabajo?'],
        ['OK, thanks, doctor. I will rest me.', '✗ «Rest» no es reflexivo en inglés: «I will rest».']]]
    ], end: ['You’re welcome. Feel better soon!', 'De nada. ¡Que se mejore!'] },

    'en-a2-04': { who: 'Linda', turns: [
      ['Which is better for me: Panama City or Boquete?', '¿Qué es mejor para mí: Ciudad de Panamá o Boquete?', [
        ['Boquete is quieter and cooler.', 'Boquete es más tranquilo y más fresco.'],
        ['Panama City is busier, but more exciting.', 'Ciudad de Panamá tiene más movimiento, pero es más emocionante.'],
        ['Boquete is more quiet and more cool.', '✗ Adjetivos cortos usan -er: «quieter», «cooler».']]],
      ['Is Panama City much more expensive?', '¿Ciudad de Panamá es mucho más cara?', [
        ['Yes, rent is higher than in Boquete.', 'Sí, el alquiler es más alto que en Boquete.'],
        ['A little, but it’s the most modern city.', 'Un poco, pero es la ciudad más moderna.'],
        ['Yes, more expensive that Boquete.', '✗ Después de un comparativo se usa «than»: «more expensive than».']]],
      ['Which place has the best weather?', '¿Qué lugar tiene el mejor clima?', [
        ['Boquete has the best weather. It’s like spring.', 'Boquete tiene el mejor clima. Es como primavera.'],
        ['I think Boquete. It’s not as hot.', 'Creo que Boquete. No hace tanto calor.'],
        ['Boquete has the goodest weather.', '✗ Excepción: «good» es irregular: good – better – best.']]],
      ['So where should I live?', 'Entonces, ¿dónde debería vivir?', [
        ['I think Boquete is the best place for you.', 'Creo que Boquete es el mejor lugar para ti.'],
        ['If you like nature, Boquete!', '¡Si te gusta la naturaleza, Boquete!'],
        ['I think Boquete is the more good.', '✗ El superlativo de «good» es «the best».']]]
    ], end: ['Thanks! Boquete it is.', '¡Gracias! Entonces Boquete.'] },

    'en-a2-05': { who: 'Jake', turns: [
      ['Have you ever been to New York?', '¿Alguna vez has ido a Nueva York?', [
        ['No, I’ve never been there.', 'No, nunca he ido.'],
        ['Yes, I have. I went there in 2019.', 'Sí. Fui en 2019.'],
        ['Yes, I have been there in 2019.', '✗ Con una fecha concreta se usa el pasado simple: «I went there in 2019».']]],
      ['Have you ever eaten sushi?', '¿Alguna vez has comido sushi?', [
        ['Yes, many times. I love it!', 'Sí, muchas veces. ¡Me encanta!'],
        ['No, never.', 'No, nunca.'],
        ['Yes, I have ate sushi.', '✗ Con «have» va el participio: «eaten». Excepción: «eat – ate – eaten» es irregular.']]],
      ['Your turn! Ask me something.', '¡Tu turno! Pregúntame algo.', [
        ['Have you ever seen a famous person?', '¿Alguna vez has visto a una persona famosa?'],
        ['Have you ever been to Mexico?', '¿Alguna vez has ido a México?'],
        ['Did you ever seen a famous person?', '✗ Se dice «Have you ever seen…?» (have + participio).']]],
      ['Yes! I met Taylor Swift at an airport once.', '¡Sí! Una vez conocí a Taylor Swift en un aeropuerto.', [
        ['No way! What did you say?', '¡No puede ser! ¿Qué le dijiste?'],
        ['Really? That’s so cool!', '¿En serio? ¡Qué padre!'],
        ['No way! What you said?', '✗ Pregunta en pasado: «What did you say?».']]]
    ], end: ['I just said “hi”. I was so nervous!', 'Solo le dije «hola». ¡Estaba muy nervioso!'] },

    'en-a2-06': { who: 'Chris', turns: [
      ['So I was walking home last night when I saw a raccoon!', 'Anoche iba caminando a casa cuando vi un mapache.', [
        ['No way! What happened?', '¡No puede ser! ¿Qué pasó?'],
        ['Really? Was it big?', '¿En serio? ¿Era grande?'],
        ['No way! What happen?', '✗ En pasado: «What happened?».']]],
      ['It was eating my pizza! Now you. Tell me a story.', '¡Se estaba comiendo mi pizza! Ahora tú. Cuéntame una historia.', [
        ['Once I was cooking when the lights went out.', 'Una vez estaba cocinando cuando se fue la luz.'],
        ['Last year I lost my passport at the airport.', 'El año pasado perdí mi pasaporte en el aeropuerto.'],
        ['Once I cooked when the lights were going out.', '✗ Al revés: la acción larga va en «was …ing» y la corta en pasado simple: «I was cooking when the lights went out».']]],
      ['Oh no! What did you do?', '¡Ay no! ¿Qué hiciste?', [
        ['I called my neighbor and she helped me.', 'Llamé a mi vecina y me ayudó.'],
        ['I lit a candle and kept cooking.', 'Encendí una vela y seguí cocinando.'],
        ['I call my neighbor and she help me.', '✗ La historia es en pasado: «I called… she helped».']]],
      ['Ha! Good thinking.', '¡Ja! Bien pensado.', [
        ['Thanks! It was a funny night.', '¡Gracias! Fue una noche divertida.'],
        ['Yeah, but the food was terrible!', 'Sí, ¡pero la comida quedó terrible!'],
        ['Thanks! It was a fun night', 'Correcto. «Fun» = divertido (bueno); «funny» = gracioso.']]]
    ], end: ['Classic! Great story.', '¡Clásico! Buena historia.'] },

    'en-a2-07': { who: 'Madame Rose', turns: [
      ['Give me your hand… I see a trip. Are you going to travel this year?', 'Dame tu mano… Veo un viaje. ¿Vas a viajar este año?', [
        ['Yes, I’m going to visit my cousins in Texas.', 'Sí, voy a visitar a mis primos en Texas.'],
        ['Maybe. I’m going to save money first.', 'Quizás. Primero voy a ahorrar dinero.'],
        ['Yes, I going to visit my cousins.', '✗ Falta «am»: «I’m going to visit».']]],
      ['I also see a new job…', 'También veo un trabajo nuevo…', [
        ['Really? Will I be rich?', '¿En serio? ¿Seré rico/a?'],
        ['I’m going to apply for a job next month!', '¡Voy a solicitar un trabajo el mes que viene!'],
        ['Really? I will to be rich?', '✗ Pregunta con «will»: «Will I be rich?», sin «to».']]],
      ['The cards say… you will meet someone special.', 'Las cartas dicen… que conocerás a alguien especial.', [
        ['Wow! When will that happen?', '¡Guau! ¿Cuándo va a pasar?'],
        ['I don’t believe you, haha.', 'No te creo, jaja.'],
        ['Wow! When that will happen?', '✗ En preguntas «will» va antes del sujeto: «When will that happen?».']]],
      ['Soon… very soon. That will be twenty dollars.', 'Pronto… muy pronto. Son veinte dólares.', [
        ['Twenty dollars? I didn’t see that in the future!', '¿Veinte dólares? ¡Eso no lo vi en el futuro!'],
        ['OK, here you go.', 'Bueno, aquí tienes.'],
        ['Twenty dollars? Is very expensive!', '✗ Falta sujeto: «That’s very expensive!».']]]
    ], end: ['The future is never free!', '¡El futuro nunca es gratis!'] },

    'en-a2-08': { who: 'Ms. Carter', turns: [
      ['Tell me about your experience.', 'Hábleme de su experiencia.', [
        ['I worked at a hotel in Cancún for three years.', 'Trabajé tres años en un hotel en Cancún.'],
        ['I’ve worked in hotels for five years.', 'Llevo cinco años trabajando en hoteles.'],
        ['I work at a hotel since three years.', '✗ Para algo que empezó en el pasado y sigue: «I’ve worked … for three years».']]],
      ['What languages do you speak?', '¿Qué idiomas habla?', [
        ['Spanish, English, and a little French.', 'Español, inglés y un poco de francés.'],
        ['I speak Spanish and English fluently.', 'Hablo español e inglés con fluidez.'],
        ['I speak spanish and english.', '✗ Los idiomas van con mayúscula: «Spanish», «English».']]],
      ['Why do you want to work here?', '¿Por qué quiere trabajar aquí?', [
        ['Because I love working with people.', 'Porque me encanta trabajar con gente.'],
        ['Your hotel has a great reputation.', 'Su hotel tiene muy buena reputación.'],
        ['Because I love work with people.', '✗ Después de «love»: «working» o «to work».']]],
      ['Do you have any questions?', '¿Tiene alguna pregunta?', [
        ['What are the working hours?', '¿Cuál es el horario?'],
        ['Do I have to wear a uniform?', '¿Tengo que usar uniforme?'],
        ['Which is the schedule?', 'Se entiende, pero se dice «What’s the schedule?».']]]
    ], end: ['Great questions. We’ll call you next week.', 'Buenas preguntas. Le llamamos la semana que viene.'] },

    'en-a2-09': { who: 'Danny', turns: [
      ['So what are we cooking?', 'Entonces, ¿qué cocinamos?', [
        ['Arepas! They’re from Colombia and Venezuela.', '¡Arepas! Son de Colombia y Venezuela.'],
        ['Tacos al pastor!', '¡Tacos al pastor!'],
        ['We are going to cooking arepas.', '✗ Después de «going to» va el verbo base: «We’re going to cook arepas».']]],
      ['What do we need?', '¿Qué necesitamos?', [
        ['Corn flour, water, salt, and cheese.', 'Harina de maíz, agua, sal y queso.'],
        ['We need some cheese and a lot of corn flour.', 'Necesitamos algo de queso y mucha harina de maíz.'],
        ['We need many cheese.', '✗ «Cheese» es incontable: «a lot of cheese» o «much cheese».']]],
      ['How much water?', '¿Cuánta agua?', [
        ['About two cups.', 'Unas dos tazas.'],
        ['Not too much. A little at a time.', 'No mucha. Poco a poco.'],
        ['How many water?', '✗ «Water» es incontable: «How much water?».']]],
      ['What do I do first?', '¿Qué hago primero?', [
        ['First, mix the flour with water and salt.', 'Primero, mezcla la harina con agua y sal.'],
        ['First, wash your hands!', '¡Primero, lávate las manos!'],
        ['First, you mixing the flour.', '✗ Para instrucciones se usa el imperativo: «First, mix the flour».']]]
    ], end: ['Smells good already!', '¡Ya huele rico!'] },

    'en-a2-10': { who: 'Alex', turns: [
      ['I miss you! How are you feeling?', '¡Te extraño! ¿Cómo te sientes?', [
        ['I miss you too. I’m a little tired.', 'Yo también te extraño. Estoy un poco cansado/a.'],
        ['Good! I’m happy to see you.', '¡Bien! Me alegra verte.'],
        ['I’m missing you too.', 'Se entiende y se oye, pero lo normal es «I miss you too».']]],
      ['When are you coming to Chicago?', '¿Cuándo vienes a Chicago?', [
        ['When I have vacation, I’ll come.', 'Cuando tenga vacaciones, voy.'],
        ['If I can, in April.', 'Si puedo, en abril.'],
        ['When I will have vacation, I come.', '✗ Después de «when/if» va el presente; «will» va en la otra parte: «When I have vacation, I’ll come».']]],
      ['What do you want to do when you’re here?', '¿Qué quieres hacer cuando estés aquí?', [
        ['If the weather is nice, let’s walk by the lake.', 'Si hace buen tiempo, caminemos por el lago.'],
        ['I want to try deep-dish pizza!', '¡Quiero probar la pizza estilo Chicago!'],
        ['If the weather will be nice, we walk.', '✗ «If» + presente y «will» en la otra parte: «If the weather is nice, we’ll walk».']]],
      ['And if it rains?', '¿Y si llueve?', [
        ['Then we’ll go to a museum.', 'Entonces vamos a un museo.'],
        ['Then we’ll stay home and watch movies.', 'Entonces nos quedamos en casa viendo películas.'],
        ['Then we go to museum.', '✗ Falta el artículo: «a museum». Y mejor «we’ll go».']]]
    ], end: ['I can’t wait!', '¡No puedo esperar!'] },

    /* ───────── B1 ───────── */
    'en-b1-01': { who: 'Grandpa Joe', turns: [
      ['When I was young, I used to ride my horse to school!', '¡Cuando era joven, iba a caballo a la escuela!', [
        ['Really? I used to walk to school.', '¿En serio? Yo iba caminando a la escuela.'],
        ['Wow! I used to take the bus.', '¡Guau! Yo tomaba el autobús.'],
        ['Really? I use to walk to school.', '✗ En pasado es «used to», con -d.']]],
      ['What did you use to do after school?', '¿Qué solías hacer después de la escuela?', [
        ['I used to play soccer in the street.', 'Solía jugar fútbol en la calle.'],
        ['I used to help my mom in her store.', 'Solía ayudar a mi mamá en su tienda.'],
        ['I used to playing soccer.', '✗ Después de «used to» va el verbo base: «used to play».']]],
      ['Did you use to have a TV?', '¿Tenían televisión?', [
        ['Yes, but we didn’t use to watch it much.', 'Sí, pero no solíamos verla mucho.'],
        ['Yes, we had one small TV.', 'Sí, teníamos una tele pequeña.'],
        ['Yes, but we didn’t used to watch it.', '✗ Después de «didn’t» va «use to» (sin -d).']]],
      ['Life was simpler back then.', 'La vida era más sencilla en esa época.', [
        ['Maybe, but now we have the internet!', 'Quizás, ¡pero ahora tenemos internet!'],
        ['I agree. People used to talk more.', 'Estoy de acuerdo. La gente hablaba más.'],
        ['Maybe, but now is more easy.', '✗ Falta sujeto y el comparativo es «easier»: «now it’s easier».']]]
    ], end: ['Ha! True. But I still like my horse.', '¡Ja! Es verdad. Pero sigo prefiriendo mi caballo.'] },

    'en-b1-02': { who: 'Coach Kim', turns: [
      ['Welcome to the club! How long have you been running?', '¡Bienvenido/a al club! ¿Cuánto tiempo llevas corriendo?', [
        ['I’ve been running for two years.', 'Llevo dos años corriendo.'],
        ['Since 2023.', 'Desde 2023.'],
        ['I run since two years.', '✗ Para algo que empezó y sigue: «I’ve been running for two years».']]],
      ['Have you ever run a marathon?', '¿Has corrido alguna vez un maratón?', [
        ['Not yet, but I’ve run two half marathons.', 'Todavía no, pero he corrido dos medios maratones.'],
        ['No, never. That’s my goal!', 'No, nunca. ¡Es mi meta!'],
        ['Not yet, but I’ve ran two half marathons.', '✗ Excepción: «run» es irregular: run – ran – run. Con «have»: «I’ve run».']]],
      ['How long have you lived in New York?', '¿Cuánto tiempo llevas viviendo en Nueva York?', [
        ['I’ve lived here for six months.', 'Llevo seis meses viviendo aquí.'],
        ['Since last summer.', 'Desde el verano pasado.'],
        ['I live here since six months.', '✗ «I’ve lived here for six months» (presente perfecto + for).']]],
      ['Any questions for me?', '¿Alguna pregunta para mí?', [
        ['How long have you been a coach?', '¿Cuánto tiempo llevas como entrenadora?'],
        ['How often do you train together?', '¿Cada cuánto entrenan juntos?'],
        ['Since when you are a coach?', '✗ Mejor: «How long have you been a coach?».']]]
    ], end: ['Ten years! See you Saturday at 7 a.m.', '¡Diez años! Nos vemos el sábado a las 7 a.m.'] },

    'en-b1-03': { who: 'Karen', turns: [
      ['How is coffee made?', '¿Cómo se hace el café?', [
        ['First, the coffee cherries are picked by hand.', 'Primero, los granos se recogen a mano.'],
        ['The beans are dried in the sun.', 'Los granos se secan al sol.'],
        ['First, the cherries are pick by hand.', '✗ La pasiva usa el participio: «are picked».']]],
      ['Who picks them?', '¿Quién los recoge?', [
        ['They’re picked by local workers.', 'Los recogen trabajadores locales.'],
        ['Families from the area pick them.', 'Familias de la zona los recogen.'],
        ['They’re picked from local workers.', '✗ En la pasiva el agente va con «by».']]],
      ['And then?', '¿Y luego?', [
        ['Then the beans are roasted.', 'Luego los granos se tuestan.'],
        ['After that, the coffee is packed and sold.', 'Después, el café se empaca y se vende.'],
        ['Then the beans roast.', '✗ Los granos no se tuestan solos: «the beans are roasted».']]],
      ['Where is it sold?', '¿Dónde se vende?', [
        ['It’s sold all over the world.', 'Se vende en todo el mundo.'],
        ['Most of it is exported to the U.S.', 'La mayoría se exporta a EE. UU.'],
        ['It sells all over the world.', 'Se entiende y es correcto coloquialmente, pero la pasiva «It’s sold» es más clara.']]]
    ], end: ['Fascinating! Can I try a cup?', '¡Fascinante! ¿Puedo probar una taza?'] },

    'en-b1-04': { who: 'Brandon', turns: [
      ['What would you do if you won a million dollars?', '¿Qué harías si ganaras un millón de dólares?', [
        ['If I won a million dollars, I’d buy a house.', 'Si ganara un millón, compraría una casa.'],
        ['I’d travel around the world.', 'Viajaría por el mundo.'],
        ['If I would win, I would buy a house.', '✗ Después de «if» va el pasado simple: «If I won…, I’d buy…».']]],
      ['What superpower would you choose?', '¿Qué superpoder elegirías?', [
        ['I’d choose to fly.', 'Elegiría volar.'],
        ['I’d like to be invisible.', 'Me gustaría ser invisible.'],
        ['I’d choose fly.', '✗ «Choose to fly».']]],
      ['I want to quit my job and open a food truck. What would you do if you were me?', 'Quiero dejar mi trabajo y abrir un food truck. ¿Qué harías si fueras yo?', [
        ['If I were you, I’d make a plan first.', 'Si yo fuera tú, primero haría un plan.'],
        ['I wouldn’t quit right away.', 'Yo no renunciaría enseguida.'],
        ['If I was you, I’ll make a plan.', '✗ Se dice «If I were you, I’d…». «Were» se usa con todas las personas en esta fórmula.']]],
      ['Maybe you’re right.', 'Quizás tengas razón.', [
        ['You could try it on weekends first.', 'Podrías probar primero los fines de semana.'],
        ['It would be amazing if it worked!', '¡Sería increíble si funcionara!'],
        ['You could to try on weekends.', '✗ Después de «could» va el verbo sin «to».']]]
    ], end: ['Good advice. First, I’ll buy a lottery ticket!', 'Buen consejo. ¡Primero compro un boleto!'] },

    'en-b1-05': { who: 'the clerk', turns: [
      ['Hi! What are you looking for?', '¡Hola! ¿Qué busca?', [
        ['I need the thing that you use to hang pictures.', 'Necesito la cosa que se usa para colgar cuadros.'],
        ['I’m looking for something that holds two pieces of wood together.', 'Busco algo que une dos piezas de madera.'],
        ['I need the thing what you use for hang pictures.', '✗ El relativo para cosas es «that/which», y «to hang».']]],
      ['Hmm, is it something that you hit with a hammer?', 'Mmm, ¿es algo que golpeas con un martillo?', [
        ['Yes! It’s small and made of metal.', '¡Sí! Es pequeño y de metal.'],
        ['Exactly, and it’s very sharp.', 'Exacto, y es muy puntiagudo.'],
        ['Yes! Is small and of metal.', '✗ Falta sujeto: «It’s small and made of metal».']]],
      ['Oh, you mean nails!', '¡Ah, quiere decir clavos!', [
        ['Yes, nails! Where can I find them?', '¡Sí, clavos! ¿Dónde los encuentro?'],
        ['That’s the word! Thank you.', '¡Esa es la palabra! Gracias.'],
        ['Yes! Where I can find them?', '✗ En preguntas: «Where can I find them?».']]],
      ['Aisle 7. Anything else?', 'Pasillo 7. ¿Algo más?', [
        ['Yes, the person who works here, can he cut wood?', 'Sí, la persona que trabaja aquí, ¿puede cortar madera?'],
        ['No, that’s all. Thanks!', 'No, eso es todo. ¡Gracias!'],
        ['Yes, the man which works here.', '✗ Para personas: «who», no «which».']]]
    ], end: ['Sure, Mike can help you with that.', 'Claro, Mike le puede ayudar.'] },

    'en-b1-06': { who: 'Lauren', turns: [
      ['Guess what Paul said? He said he was quitting!', '¿Adivina qué dijo Paul? ¡Dijo que renunciaba!', [
        ['No way! Did he say why?', '¡No puede ser! ¿Dijo por qué?'],
        ['What exactly did he say?', '¿Qué dijo exactamente?'],
        ['No way! He said that he quits?', 'En estilo indirecto se suele dar un paso atrás en el tiempo: «he said he was quitting».']]],
      ['He said he had a new job in Seattle. What did people tell you this week?', 'Dijo que tenía un trabajo nuevo en Seattle. ¿Qué te dijeron a ti esta semana?', [
        ['My boss asked me if I could work on Saturday.', 'Mi jefe me preguntó si podía trabajar el sábado.'],
        ['Sarah told me she was pregnant!', '¡Sarah me dijo que estaba embarazada!'],
        ['My boss asked me can I work on Saturday.', '✗ Pregunta indirecta: «asked me if I could work».']]],
      ['What? And what did you say?', '¿Qué? ¿Y qué le dijiste?', [
        ['I said I didn’t know yet.', 'Le dije que todavía no sabía.'],
        ['I told him I would think about it.', 'Le dije que lo pensaría.'],
        ['I said him I didn’t know.', '✗ «Say» no lleva persona directa: «I told him…» o «I said (to him)…».']]],
      ['Don’t tell anyone, OK?', 'No se lo digas a nadie, ¿sí?', [
        ['Of course not. My lips are sealed.', 'Claro que no. Mis labios están sellados.'],
        ['I promise!', '¡Lo prometo!'],
        ['Of course not, I don’t tell nobody.', '✗ En inglés estándar no hay doble negación: «I won’t tell anybody».']]]
    ], end: ['Good. Coffee?', 'Bien. ¿Un café?'] },

    'en-b1-07': { who: 'Tyler', turns: [
      ['What was your worst trip?', '¿Cuál fue tu peor viaje?', [
        ['When I got to the airport, my flight had already left.', 'Cuando llegué al aeropuerto, mi vuelo ya había salido.'],
        ['A trip to Cancún. It rained every day.', 'Un viaje a Cancún. Llovió todos los días.'],
        ['When I got to the airport, my flight already left.', '✗ Para algo anterior a otro pasado: «had already left».']]],
      ['Oh no! Why were you late?', '¡Ay no! ¿Por qué llegaste tarde?', [
        ['I had forgotten my passport at home.', 'Había olvidado mi pasaporte en casa.'],
        ['The taxi hadn’t arrived on time.', 'El taxi no había llegado a tiempo.'],
        ['I had forgot my passport.', '✗ Excepción: «forget» es irregular: forget – forgot – forgotten.']]],
      ['What did you do?', '¿Qué hiciste?', [
        ['I bought a new ticket for the next day.', 'Compré un boleto nuevo para el día siguiente.'],
        ['I slept at the airport.', 'Dormí en el aeropuerto.'],
        ['I buyed a new ticket.', '✗ Excepción: el pasado de «buy» es «bought».']]],
      ['That’s terrible!', '¡Qué horror!', [
        ['Yeah, but now it’s a funny story.', 'Sí, pero ahora es una historia graciosa.'],
        ['I know. I had never felt so stupid.', 'Lo sé. Nunca me había sentido tan tonto/a.'],
        ['Yeah, but now is a funny story.', '✗ Falta sujeto: «now it’s a funny story».']]]
    ], end: ['Ha! I’ve got one too. Remind me later.', '¡Ja! Yo también tengo una. Recuérdamelo luego.'] },

    'en-b1-08': { who: 'Mr. Garcia', turns: [
      ['My package isn’t here. The app says it was delivered!', 'Mi paquete no está. ¡La app dice que se entregó!', [
        ['It might be at another neighbor’s house.', 'Podría estar en casa de otro vecino.'],
        ['Someone must have taken it.', 'Alguien se lo debe de haber llevado.'],
        ['It must to be at the neighbor’s.', '✗ Después de «must» va el verbo sin «to»: «It must be…».']]],
      ['But the dog was barking all afternoon.', 'Pero el perro estuvo ladrando toda la tarde.', [
        ['Then someone must have come to the door.', 'Entonces alguien debió venir a la puerta.'],
        ['It can’t have been the mailman. He comes in the morning.', 'No pudo ser el cartero. Él viene en la mañana.'],
        ['Then someone must came.', '✗ Para deducciones del pasado: «must have come».']]],
      ['Look! There’s a box behind the plants.', '¡Mira! Hay una caja detrás de las plantas.', [
        ['That must be your package!', '¡Ese debe ser tu paquete!'],
        ['It might be yours. Let’s check the name.', 'Podría ser tuyo. Revisemos el nombre.'],
        ['That can be your package!', 'Se entiende, pero para una deducción fuerte se usa «must be».']]],
      ['It is! The delivery guy must have hidden it.', '¡Sí es! El repartidor lo debió de esconder.', [
        ['Mystery solved!', '¡Misterio resuelto!'],
        ['He might have been worried about the rain.', 'A lo mejor le preocupaba la lluvia.'],
        ['He might worried about the rain.', '✗ Pasado: «might have been worried».']]]
    ], end: ['Thanks, detective!', '¡Gracias, detective!'] },

    'en-b1-09': { who: 'Hannah', turns: [
      ['What are your New Year’s resolutions?', '¿Cuáles son tus propósitos de Año Nuevo?', [
        ['I want to start exercising every day.', 'Quiero empezar a hacer ejercicio cada día.'],
        ['I’m going to try to drink less coffee.', 'Voy a intentar tomar menos café.'],
        ['I want start to exercise.', '✗ «Want to start exercising» (want + to).']]],
      ['What do you want to stop doing?', '¿Qué quieres dejar de hacer?', [
        ['I want to stop eating junk food.', 'Quiero dejar de comer comida chatarra.'],
        ['I’ve already stopped smoking!', '¡Ya dejé de fumar!'],
        ['I want to stop to eat junk food.', '✗ Ojo: «stop to eat» = parar PARA comer. Dejar de comer = «stop eating».']]],
      ['I spend every night on my phone. Any advice?', 'Paso todas las noches con el celular. ¿Algún consejo?', [
        ['Try putting it away at ten o’clock.', 'Intenta guardarlo a las diez.'],
        ['You should read a book instead.', 'Deberías leer un libro en lugar de eso.'],
        ['You should to read a book.', '✗ Después de «should» va el verbo sin «to».']]],
      ['Good idea! Have you managed to do anything yet?', '¡Buena idea! ¿Ya has logrado algo?', [
        ['Yes, I’ve managed to go to the gym three times.', 'Sí, he logrado ir al gimnasio tres veces.'],
        ['Not yet, but I enjoy trying.', 'Todavía no, pero disfruto intentándolo.'],
        ['Not yet, but I enjoy to try.', '✗ Después de «enjoy» va -ing: «I enjoy trying».']]]
    ], end: ['Good for you! Keep it up!', '¡Bien por ti! ¡Sigue así!'] },

    'en-b1-10': { who: 'customer service', turns: [
      ['Hi, how can I help you?', 'Hola, ¿cómo le puedo ayudar?', [
        ['Hi. I’d like to return this blender. It stopped working.', 'Hola. Quisiera devolver esta licuadora. Dejó de funcionar.'],
        ['I bought this last week and it’s already broken.', 'Compré esto la semana pasada y ya está roto.'],
        ['This blender is broken. I want my money now!', '✗ Se entiende, pero suena grosero. Mejor: «I’d like a refund, please».']]],
      ['I’m sorry to hear that. Do you have the receipt?', 'Lamento oír eso. ¿Tiene el recibo?', [
        ['Yes, here it is.', 'Sí, aquí está.'],
        ['Yes, I bought it two weeks ago.', 'Sí, lo compré hace dos semanas.'],
        ['Yes, I bought it before two weeks.', '✗ «Hace dos semanas» = «two weeks ago».']]],
      ['Would you like an exchange or a refund?', '¿Prefiere un cambio o un reembolso?', [
        ['I’d prefer a refund, please.', 'Preferiría un reembolso, por favor.'],
        ['A new one is fine.', 'Una nueva está bien.'],
        ['I prefer that you give me back the money.', 'Se entiende, pero lo natural es «I’d like a refund».']]],
      ['No problem. Please fill out this form.', 'No hay problema. Por favor llene este formulario.', [
        ['Sure. Where do I sign?', 'Claro. ¿Dónde firmo?'],
        ['How long will the refund take?', '¿Cuánto tarda el reembolso?'],
        ['Sure. Where I sign?', '✗ En preguntas hace falta «do»: «Where do I sign?».']]]
    ], end: ['The money will be back on your card in 3 to 5 days.', 'El dinero volverá a su tarjeta en 3 a 5 días.'] }
  });
})(window.SPT);
