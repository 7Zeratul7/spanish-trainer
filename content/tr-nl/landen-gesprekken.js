/* «Op reis» (Turks, uitleg in het Nederlands): een vast oefengesprek per land zonder AI (id 'pais-tr-<land>').
   Hoort bij content/tr-nl/landen-praten.js. Optie [tekst, vertaling] = goed; [tekst, '✗ uitleg'] = fout of onhandig.
   De ander praat zoals in het land (lokale woorden staan in de vertaling uitgelegd); jij praat gewoon standaard-Turks.
   Uitzonderingen altijd als «Uitzondering» benoemen, met de reden. */
(function (S) {
  'use strict';
  if (!S.isCourse || !S.isCourse('tr-nl')) return;
  const G = S.GESPREKKEN = S.GESPREKKEN || {};
  const P = id => 'pais-tr-' + id;
  Object.assign(G, {
    [P('tr')]: { who: 'Hasan Amca', turns: [
      ['Buyrun abla, buyrun! Domatesler çok taze!', 'Kom maar, kom maar! De tomaten zijn heel vers! («Buyrun» = alstublieft / kom maar; «abla» = grote zus, beleefd tegen een vrouw, «abi» tegen een man.)', [
        ['Merhaba! Bir kilo domates, lütfen.', 'Hallo! Een kilo tomaten, alstublieft.'],
        ['Domatesler kaç lira?', 'Hoeveel lira kosten de tomaten?'],
        ['Merhaba! Bir kilo domatesler, lütfen.', '✗ Na een getal blijft het woord enkelvoud: «bir kilo domates», «iki elma».']]],
      ['Kilosu otuz lira. Başka bir şey?', 'Dertig lira per kilo. Verder nog iets?', [
        ['Yarım kilo da çilek, lütfen.', 'Ook een halve kilo aardbeien, alstublieft.'],
        ['Hayır, teşekkürler. Bu kadar.', 'Nee, dank u. Dat was het.'],
        ['Evet, iki kilolar elma.', '✗ Na een getal geen meervoud: «iki kilo elma».']]],
      ['Tamam, toplam elli lira.', 'Goed, in totaal vijftig lira.', [
        ['Buyurun. Kolay gelsin!', 'Alstublieft. Succes met uw werk! («Kolay gelsin» = moge het makkelijk gaan; dat wens je iemand die aan het werk is.)'],
        ['Kartla ödeyebilir miyim?', 'Kan ik met de kaart betalen?'],
        ['Buyurun. Afiyet olsun!', '✗ «Afiyet olsun» = eet smakelijk. Tegen iemand die werkt zeg je «Kolay gelsin!».']]]
    ], end: ['Sağ ol! Yine bekleriz.', 'Dank je! We verwachten je weer terug.'] },

    [P('cy')]: { who: 'Ali Dayı', turns: [
      ['Hoş geldin! Napan be? Ne yiyecen?', 'Welkom! Hoe is het, joh? Wat ga je eten? (Cypriotisch: «napan?» = hoe is het; «be» = joh; «yiyecen» = yiyeceksin.)', [
        ['Hoş bulduk! Hellim istiyorum, lütfen.', 'Fijn om hier te zijn! Ik wil graag hellim. («Hoş bulduk» is het vaste antwoord op «Hoş geldin».)'],
        ['İyiyim, sağ olun. Ne önerirsiniz?', 'Goed, dank u. Wat raadt u aan?'],
        ['Hoş geldin! Hellim istiyorum.', '✗ Op «Hoş geldin» antwoord je «Hoş bulduk», niet hetzelfde terug.']]],
      ['Hellim ızgarada çok güzel olur. Şeftali kebabı da ister misin?', 'Hellim is heel lekker van de grill. Wil je ook şeftali kebabı? (Uitzondering: «şeftali» betekent perzik, maar şeftali kebabı is een worstje van gehakt in vetnet, zonder perzik.)', [
        ['Şeftali kebabı nedir?', 'Wat is şeftali kebabı?'],
        ['Evet, lütfen. İkisini de alayım.', 'Ja, graag. Ik neem ze allebei.'],
        ['Evet, şeftali ile kebabı istiyorum.', '✗ Het is één gerecht, «şeftali kebabı»: geen «ile» (met) ertussen.']]],
      ['Köfte gibi, ama çok daha lezzetli! Hemen geliyor.', 'Een soort gehaktbal, maar veel lekkerder! Komt eraan.', [
        ['Harika! Teşekkür ederim.', 'Geweldig! Dank u wel.'],
        ['Çok güzel. Bir de ayran, lütfen.', 'Heel goed. En een ayran, alstublieft.'],
        ['Harika! Teşekkür ederiz ben.', '✗ «Ederiz» is «wij»; met «ben» (ik) wordt het «Teşekkür ederim».']]]
    ], end: ['Afiyet olsun be! Yine gel.', 'Eet smakelijk, joh! Kom nog eens terug.'] },

    [P('bg')]: { who: 'Mustafa Dede', turns: [
      ['Abe, hoş geldin evladım! Nerelisin?', 'Hé, welkom, mijn kind! Waar kom je vandaan? («abe» = hé, zeg, tegen een man; Balkan-Turks.)', [
        ['Hollandalıyım. Adım {me}.', 'Ik kom uit Nederland. Ik heet {me}.'],
        ['Hoş bulduk! Hollanda’dan geliyorum.', 'Fijn om hier te zijn! Ik kom uit Nederland.'],
        ['Hollanda’yım.', '✗ «Ik ben uit Nederland» is «Hollandalıyım» (met -lı) of «Hollanda’dan geliyorum».']]],
      ['Hollanda! Benim oğlum da orada çalıştı. Bir boza içer misin?', 'Nederland! Mijn zoon heeft daar ook gewerkt. Drink je een boza? (Boza = dikke, zoetzure drank van gegiste granen.)', [
        ['Evet, isterim. Boza nedir?', 'Ja, graag. Wat is boza?'],
        ['Tabii, teşekkürler!', 'Natuurlijk, dank u!'],
        ['Evet, içerim bir boza.', '✗ In het Turks staat het werkwoord achteraan: «Bir boza içerim».']]],
      ['Ayde, şerefe! Burada Türkçe, Bulgarca, hepsi karışık.', 'Kom op, proost! Hier is Turks, Bulgaars, alles door elkaar. (Uitzondering: «ayde» is Balkan-Turks; in Turkije zeg je «hadi».)', [
        ['Şerefe! Çok güzel.', 'Proost! Heel lekker.'],
        ['Şerefe! İki dil de konuşuyor musunuz?', 'Proost! Spreekt u beide talen?'],
        ['Şerefe! Çok güzeller.', '✗ Je praat over de boza (één ding): «Çok güzel».']]]
    ], end: ['Sağ ol, evladım! Yolun açık olsun.', 'Dank je, mijn kind! Goede reis. («Yolun açık olsun» = moge je weg open zijn.)'] },

    [P('de')]: { who: 'Cem Usta', turns: [
      ['Hallo, merhaba! Ne alırsın? Döner mi, dürüm mü?', 'Hallo! Wat neem je? Döner of dürüm? (In Kreuzberg wisselen mensen vaak tussen Duits en Turks.)', [
        ['Bir döner, lütfen.', 'Een döner, alstublieft.'],
        ['Merhaba! Bir dürüm alayım.', 'Hallo! Ik neem een dürüm.'],
        ['Bir döneri, lütfen.', '✗ Bij een onbepaald ding geen -i: «bir döner».']]],
      ['Her şey olsun mu? Soğan, domates, lahana? Sos ne olsun?', 'Alles erop? Ui, tomaat, kool? Welke saus?', [
        ['Her şey olsun, sarımsaklı sos lütfen.', 'Alles erop, knoflooksaus alstublieft.'],
        ['Soğansız olsun, acılı sos lütfen.', 'Zonder ui, pittige saus alstublieft.'],
        ['Her şey olsun, sos sarımsak ile ile.', '✗ «İle» staat er twee keer. Zeg «sarımsaklı sos» (saus met knoflook).']]],
      ['Tamam. Almanya’da yirmi yıldır yaşıyorum. Sen Berlin’i sevdin mi?', 'Oké. Ik woon al twintig jaar in Duitsland. Vind jij Berlijn leuk?', [
        ['Evet, çok sevdim! Almanya’da yaşamak nasıl?', 'Ja, heel leuk! Hoe is het om in Duitsland te wonen?'],
        ['Çok sevdim. Burada da Türkçe konuşuyorlar!', 'Heel leuk. Hier praten ze ook Turks!'],
        ['Evet, Berlin’i çok sevdin.', '✗ «Sevdin» is «jij vond leuk». Over jezelf: «sevdim».']]]
    ], end: ['Afiyet olsun! Tschüss, görüşürüz!', 'Eet smakelijk! Doei, tot ziens!'] },

    [P('nl')]: { who: 'Osman Amca', turns: [
      ['Hoş geldin! Ne lazım?', 'Welkom! Wat heb je nodig?', [
        ['Bir ekmek ve yarım kilo zeytin, lütfen.', 'Een brood en een halve kilo olijven, alstublieft.'],
        ['Merhaba! Çay da var mı?', 'Hallo! Heeft u ook thee?'],
        ['Bir ekmek ve yarım kilo zeytinler.', '✗ Na een hoeveelheid geen meervoud: «yarım kilo zeytin».']]],
      ['Siyah zeytin mi, yeşil mi? Gemlik zeytini çok güzel.', 'Zwarte of groene olijven? De olijven uit Gemlik zijn heel lekker.', [
        ['Siyah olsun, lütfen.', 'Zwarte, alstublieft.'],
        ['Gemlik zeytini alayım.', 'Ik neem de olijven uit Gemlik.'],
        ['Siyahı olsun yeşil.', '✗ Kies één: «Siyah olsun» of «Yeşil olsun».']]],
      ['Sen Hollandalı mısın? Türkçen çok iyi!', 'Ben jij Nederlander? Je Turks is heel goed!', [
        ['Evet, Hollandalıyım. Türkçe öğreniyorum.', 'Ja, ik ben Nederlander. Ik leer Turks.'],
        ['Teşekkür ederim! Biraz konuşuyorum.', 'Dank u! Ik spreek het een beetje.'],
        ['Evet, Hollandaca’yım.', '✗ «Hollandaca» is de taal. Een Nederlander is «Hollandalı»: «Hollandalıyım».']]]
    ], end: ['Aferin sana! Hadi, kolay gelsin.', 'Goed zo! Succes verder.'] },

    [P('az')]: { who: 'Rəşad', turns: [
      ['Salam! Xoş gəlmisən! Necəsən?', 'Hallo! Welkom! Hoe gaat het? (Azerbeidzjaans: «salam» = merhaba; «xoş gəlmisən» = hoş geldin; «necəsən?» = nasılsın?)', [
        ['Salam! İyiyim, teşekkürler. Siz nasılsınız?', 'Hallo! Goed, dank u. Hoe gaat het met u?'],
        ['Merhaba! Çok iyiyim. Bir çay, lütfen.', 'Hallo! Heel goed. Een thee, alstublieft.'],
        ['Salam! Necəsən!', '✗ Dat is zijn vraag («hoe gaat het?»). Antwoord «İyiyim» (Turks) of «Yaxşıyam» (Azerbeidzjaans).']]],
      ['Çay mürəbbə ilə? Gilas, ərik, ya da ağ gilas mürəbbəsi var.', 'Thee met jam? Er is kersen-, abrikozen- of witte-kersenjam. (Azerbeidzjaans: «mürəbbə» = reçel; «ərik» = kayısı.)', [
        ['Kayısı reçeli, lütfen.', 'Abrikozenjam, alstublieft.'],
        ['Ərik! Kayısı demek, değil mi?', 'Ərik! Dat betekent abrikoos, toch?'],
        ['Kayısı reçel, lütfen.', '✗ Bij een samenstelling krijgt het tweede woord -i: «kayısı reçeli».']]],
      ['Bəli! Türk qardaşlarımız bizi yaxşı anlayır. Amma diqqət: biz «qız» deyirik, siz «kız» deyirsiniz!', 'Ja! Onze Turkse broeders begrijpen ons goed. Maar let op: wij zeggen «qız», jullie «kız» (meisje)! (Het Azerbeidzjaans schrijft vaak «q» waar het Turks «k» heeft.)', [
        ['Çok ilginç! Dilleriniz çok benziyor.', 'Heel interessant! Jullie talen lijken erg op elkaar.'],
        ['Ha ha! Teşekkürler, çok güzel bir çay.', 'Haha! Dank u, heel lekkere thee.'],
        ['Çok ilginç! Dilleriniz çok benziyorlar.', '✗ Bij een onderwerp in het meervoud dat geen personen zijn, blijft het werkwoord meestal enkelvoud: «benziyor».']]]
    ], end: ['Sağ ol! Nuş olsun!', 'Dank je! Eet smakelijk! («Nuş olsun» = afiyet olsun, Azerbeidzjaans.)'] }
  });
})(window.SPT);
