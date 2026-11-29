/* Turks voor Nederlandstaligen — oefengesprekken zonder AI (js/gesprek.js), A1–B1. Uitleg in het Nederlands.
   Optie [tekst, vertaling] = goed; [tekst, '✗ uitleg'] = fout of onhandig. {me} = je voornaam. Uitzonderingen altijd als «Uitzondering» benoemen. */
(function (S) {
  'use strict';
  if (!S.isCourse || !S.isCourse('tr-nl')) return;
  const G = S.GESPREKKEN = S.GESPREKKEN || {};
  Object.assign(G, {
    'tr-a1-01': { who: 'Zeynep', turns: [
      ['Merhaba! Benim adım Zeynep. Senin adın ne?', 'Hallo! Ik heet Zeynep. Hoe heet jij?', [
        ['Merhaba Zeynep! Benim adım {me}.', 'Hallo Zeynep! Ik heet {me}.'],
        ['Ben {me}. Memnun oldum!', 'Ik ben {me}. Aangenaam!'],
        ['Benim ad {me}.', '✗ «Mijn naam» krijgt een bezitsuitgang: «benim adım».']]],
      ['Ben de memnun oldum. Nasılsın?', 'Ook aangenaam. Hoe gaat het?', [
        ['İyiyim, teşekkürler. Sen nasılsın?', 'Goed, dank je. En met jou?'],
        ['Çok iyiyim, sağ ol!', 'Heel goed, dank je!'],
        ['İyi, teşekkürler.', 'Begrijpelijk, maar over jezelf: «İyiyim» (ik ben goed).']]],
      ['Ben de iyiyim. Kursa hoş geldin!', 'Met mij ook goed. Welkom op de cursus!', [
        ['Hoş bulduk!', 'Dank je! (vaste reactie op «hoş geldin»)'],
        ['Teşekkür ederim, hoş bulduk.', 'Dank je wel, fijn hier te zijn.'],
        ['Hoş geldin!', '✗ Op «hoş geldin» antwoord je met de vaste formule «hoş bulduk».']]]
    ], end: ['Görüşürüz!', 'Tot ziens!'] },

    'tr-a1-02': { who: 'Mehmet', turns: [
      ['Nerelisin?', 'Waar kom je vandaan?', [
        ['Hollandalıyım. Ya sen?', 'Ik ben Nederlander. En jij?'],
        ['Hollanda’dan geliyorum, Utrecht’ten.', 'Ik kom uit Nederland, uit Utrecht.'],
        ['Hollanda’danım geliyorum.', '✗ Dubbelop. Zeg «Hollandalıyım» of «Hollanda’dan geliyorum».']]],
      ['Ben İzmirliyim. Ne iş yapıyorsun?', 'Ik kom uit İzmir. Wat voor werk doe je?', [
        ['Öğretmenim.', 'Ik ben leraar.'],
        ['Bir şirkette çalışıyorum.', 'Ik werk bij een bedrijf.'],
        ['Ben bir öğretmenim.', 'Kan, maar bij beroepen laat je «bir» meestal weg: «Öğretmenim».']]],
      ['Güzel! Türkçeyi nerede öğreniyorsun?', 'Mooi! Waar leer je Turks?', [
        ['İstanbul’da bir kursta öğreniyorum.', 'Ik leer het op een cursus in İstanbul.'],
        ['Bir uygulamayla öğreniyorum.', 'Ik leer het met een app.'],
        ['İstanbul’de öğreniyorum.', '✗ Klinkerharmonie: na «İstanbul» (laatste klinker u) wordt het «’da».']]]
    ], end: ['Aferin sana! Çay ister misin?', 'Goed zo! Wil je thee?'] },

    'tr-a1-03': { who: 'Fatma Nine', turns: [
      ['Kardeşin var mı?', 'Heb je broers of zussen?', [
        ['Evet, bir ablam var.', 'Ja, ik heb een oudere zus.'],
        ['Hayır, kardeşim yok.', 'Nee, ik heb geen broers of zussen.'],
        ['Evet, bir ablam var mı.', '✗ «Mı» maakt er een vraag van. Zonder: «bir ablam var».']]],
      ['Annen ve baban ne iş yapıyor?', 'Wat doen je moeder en vader?', [
        ['Annem doktor, babam emekli.', 'Mijn moeder is arts, mijn vader is gepensioneerd.'],
        ['Annem öğretmen, babam mühendis.', 'Mijn moeder is lerares, mijn vader ingenieur.'],
        ['Benim anne doktor.', '✗ Bezit: «annem» (mijn moeder).']]],
      ['Benim on iki torunum var!', 'Ik heb twaalf kleinkinderen!', [
        ['Maşallah! Çok kalabalık bir aile.', 'Wat geweldig! Een grote familie.'],
        ['Vay! Hepsi nerede yaşıyor?', 'Wauw! Waar wonen ze allemaal?'],
        ['On iki torunlar!', '✗ Na een getal blijft het woord enkelvoud: «on iki torun».']]]
    ], end: ['Gel, sana fotoğrafları göstereyim.', 'Kom, ik laat je de foto’s zien.'] },

    'tr-a1-04': { who: 'görevli', turns: [
      ['Adınız ve soyadınız?', 'Uw voor- en achternaam?', [
        ['Adım {me}, soyadım De Vries.', 'Mijn naam is {me}, mijn achternaam De Vries.'],
        ['{me} De Vries.', '{me} De Vries.'],
        ['Benim adım {me}, senin adın ne?', '✗ Je geeft je gegevens; je hoeft niet terug te vragen.']]],
      ['Kaç yaşındasınız?', 'Hoe oud bent u?', [
        ['Otuz iki yaşındayım.', 'Ik ben tweeëndertig.'],
        ['Otuz iki.', 'Tweeëndertig.'],
        ['Otuz iki yaşım var.', '✗ Leeftijd: «… yaşındayım».']]],
      ['Telefon numaranız?', 'Uw telefoonnummer?', [
        ['Sıfır beş yüz otuz iki, yüz yirmi üç, kırk beş, altmış yedi.', '0532 123 45 67'],
        ['Hemen söylüyorum. Ders saat kaçta?', 'Ik zeg het meteen. Hoe laat is de les?'],
        ['Sıfır beş üç iki bir iki üç dört beş altı yedi.', 'Begrijpelijk, maar Turken lezen nummers in groepjes: «beş yüz otuz iki…».']]]
    ], end: ['Teşekkürler. Ders saat yedide başlıyor.', 'Dank u. De les begint om zeven uur.'] },

    'tr-a1-05': { who: 'garson', turns: [
      ['Hoş geldiniz! Ne alırsınız?', 'Welkom! Wat neemt u?', [
        ['Bir mercimek çorbası, lütfen.', 'Een linzensoep, alstublieft.'],
        ['Etsiz yemek var mı?', 'Is er eten zonder vlees?'],
        ['Bir mercimek çorbası, teşekkürler.', 'Begrijpelijk, maar bij een bestelling past «lütfen» (alstublieft).']]],
      ['İçecek olarak?', 'En te drinken?', [
        ['Bir çay, şekersiz lütfen.', 'Een thee, zonder suiker graag.'],
        ['Bir ayran, lütfen.', 'Een ayran, graag.'],
        ['Bir çay, şekerli değil.', '✗ «Zonder suiker» is «şekersiz».']]],
      ['Afiyet olsun!', 'Eet smakelijk!', [
        ['Teşekkürler. Hesap lütfen.', 'Dank u. De rekening graag.'],
        ['Çok lezzetliydi, ellerinize sağlık!', 'Het was heel lekker, complimenten aan de kok!'],
        ['Afiyet olsun!', '✗ Dat zegt de ober. Jij bedankt: «Teşekkürler» of «Ellerinize sağlık».']]]
    ], end: ['Hemen getiriyorum.', 'Ik breng hem meteen.'] },

    'tr-a1-06': { who: 'Burak', turns: [
      ['Sabah saat kaçta kalkıyorsun?', 'Hoe laat sta je ’s ochtends op?', [
        ['Yedide kalkıyorum.', 'Ik sta om zeven uur op.'],
        ['Genelde altı buçukta.', 'Meestal om half zeven.'],
        ['Yedi kalkıyorum.', '✗ «Om» zeven uur krijgt de uitgang -de: «yedide».']]],
      ['Banyoyu ne zaman kullanıyorsun?', 'Wanneer gebruik je de badkamer?', [
        ['Sabah yedide duş alıyorum.', 'Ik douche om zeven uur ’s ochtends.'],
        ['Akşamları, işten sonra.', '’s Avonds, na het werk.'],
        ['Sabah yedide duş yapıyorum.', '✗ Douchen is «duş almak».']]],
      ['Hafta sonu ne yapıyorsun?', 'Wat doe je in het weekend?', [
        ['Cumartesi spor yapıyorum, pazar evdeyim.', 'Zaterdag sport ik, zondag ben ik thuis.'],
        ['Arkadaşlarımla buluşuyorum. Ya sen?', 'Ik spreek af met vrienden. En jij?'],
        ['Cumartesi spora yapıyorum.', '✗ «Spor yapmak» zonder -a: «spor yapıyorum».']]]
    ], end: ['Tamam, o zaman ben sekizde duş alırım.', 'Oké, dan douche ik om acht uur.'] },

    'tr-a1-07': { who: 'bir yaya', turns: [
      ['Buyurun, yardım edebilir miyim?', 'Kan ik u helpen?', [
        ['Pardon, Galata Kulesi nerede?', 'Pardon, waar is de Galatatoren?'],
        ['Galata Kulesi’ne nasıl gidebilirim?', 'Hoe kom ik bij de Galatatoren?'],
        ['Galata Kulesi’de nerede?', '✗ «Waar is …?» is gewoon «… nerede?», zonder uitgang.']]],
      ['Düz gidin, sonra sola dönün.', 'Ga rechtdoor en dan linksaf.', [
        ['Düz, sonra sol. Uzak mı?', 'Rechtdoor, dan links. Is het ver?'],
        ['Tekrar eder misiniz, lütfen?', 'Kunt u dat herhalen?'],
        ['Düz, sonra sağ?', '✗ Hij zei «sola» (links). «Sağ» = rechts.']]],
      ['Hayır, yürüyerek on dakika.', 'Nee, tien minuten lopen.', [
        ['Çok teşekkür ederim!', 'Heel erg bedankt!'],
        ['Sağ olun, iyi günler!', 'Dank u, fijne dag!'],
        ['Rica ederim!', '✗ «Rica ederim» = graag gedaan; dat zegt hij.']]]
    ], end: ['Rica ederim, iyi gezmeler!', 'Graag gedaan, veel plezier!'] },

    'tr-a1-08': { who: 'satıcı', turns: [
      ['Buyurun, bakabilirsiniz!', 'Kijkt u gerust!', [
        ['Bu halı ne kadar?', 'Hoeveel kost dit tapijt?'],
        ['Bu tabak kaç lira?', 'Hoeveel lira kost dit bord?'],
        ['Bu halı kaç para mı?', '✗ Er zit al een vraagwoord in; «mı» is overbodig.']]],
      ['Size özel, iki bin lira.', 'Speciaal voor u, tweeduizend lira.', [
        ['Çok pahalı! Bin lira olur mu?', 'Veel te duur! Kan het voor duizend?'],
        ['Biraz indirim yapar mısınız?', 'Kunt u wat korting geven?'],
        ['Çok ucuz! Alıyorum.', '✗ «Ucuz» = goedkoop. Op de bazaar ding je af.']]],
      ['Peki, bin beş yüz. Son fiyat!', 'Goed, vijftienhonderd. Laatste prijs!', [
        ['Tamam, anlaştık!', 'Oké, afgesproken!'],
        ['Bin iki yüz olursa alırım.', 'Als het twaalfhonderd wordt, koop ik het.'],
        ['Tamam, anlaşıyoruz.', '✗ Een deal sluiten: verleden tijd «anlaştık».']]]
    ], end: ['Güle güle kullanın!', 'Veel plezier ermee!'] },

    'tr-a1-09': { who: 'Can', turns: [
      ['Hafta sonu ne yaptın?', 'Wat heb je in het weekend gedaan?', [
        ['Cumartesi müzeye gittim.', 'Zaterdag ging ik naar het museum.'],
        ['Evde dinlendim.', 'Ik heb thuis uitgerust.'],
        ['Cumartesi müzeye gidiyorum.', '✗ Over het verleden: «gittim».']]],
      ['Pazar günü?', 'En zondag?', [
        ['Arkadaşlarla kahvaltı yaptık.', 'We hebben met vrienden ontbeten.'],
        ['Bir film izledim.', 'Ik heb een film gekeken.'],
        ['Bir film izledik ben.', '✗ «İzledik» is «wij». Voor «ik»: «izledim».']]],
      ['Ben de maç izledim.', 'Ik heb een wedstrijd gekeken.', [
        ['Kim kazandı?', 'Wie heeft er gewonnen?'],
        ['Güzel miydi?', 'Was het leuk?'],
        ['Kim kazanıyor?', '✗ Over een wedstrijd die al voorbij is: «kazandı».']]]
    ], end: ['Galatasaray kazandı, tabii ki!', 'Galatasaray won, natuurlijk!'] },

    'tr-a1-10': { who: 'Deniz', turns: [
      ['Yarın ne yapacaksın?', 'Wat ga je morgen doen?', [
        ['Bir şey yapmayacağım. Buluşalım mı?', 'Niets. Zullen we afspreken?'],
        ['Hava güzel olacak. Sahile gidelim mi?', 'Het wordt mooi weer. Zullen we naar het strand?'],
        ['Yarın sahile gittim.', '✗ «Yarın» (morgen) vraagt de toekomende tijd: «gideceğim».']]],
      ['İyi fikir! Saat kaçta?', 'Goed idee! Hoe laat?', [
        ['Saat onda buluşalım.', 'Laten we om tien uur afspreken.'],
        ['Öğleden sonra ikide olur mu?', 'Kan het om twee uur ’s middags?'],
        ['Saat on buluşalım.', '✗ «Om» tien uur: «saat onda».']]],
      ['Nerede buluşalım?', 'Waar spreken we af?', [
        ['Vapur iskelesinde buluşalım.', 'Laten we bij de veerboot afspreken.'],
        ['Benim evimin önünde.', 'Voor mijn huis.'],
        ['Vapur iskelesi buluşalım.', '✗ Plek krijgt -de/-da: «iskelesinde».']]]
    ], end: ['Tamam, yarın görüşürüz!', 'Oké, tot morgen!'] },

    'tr-a2-01': { who: 'Emre', turns: [
      ['Genellikle sabah ne yaparsın?', 'Wat doe je meestal ’s ochtends?', [
        ['Genellikle erken kalkarım ve koşarım.', 'Ik sta meestal vroeg op en ga hardlopen.'],
        ['Kahvaltı yaparım, sonra işe giderim.', 'Ik ontbijt en ga dan naar mijn werk.'],
        ['Genellikle erken kalkıyorum yarın.', '✗ Een gewoonte gaat met de geniş zaman: «kalkarım». «Yarın» past niet.']]],
      ['Ben bulaşık yıkamayı sevmem. Sen?', 'Ik hou niet van afwassen. Jij?', [
        ['Ben bulaşığı yıkarım, sen yemek yaparsın.', 'Ik was af, jij kookt.'],
        ['Ben de sevmem, sırayla yapalım.', 'Ik ook niet, laten we om de beurt doen.'],
        ['Ben bulaşığı yıkarım, sen yemek yapmaz.', '✗ «Sen» vraagt «yaparsın». En de ontkenning zegt hier het tegenovergestelde.']]],
      ['Tamam. Çöpü kim çıkarır?', 'Oké. Wie brengt het vuilnis weg?', [
        ['Ben çıkarırım.', 'Ik doe het.'],
        ['Her hafta değişelim.', 'Laten we elke week wisselen.'],
        ['Ben çıkarmam ama yaparım.', '✗ Tegenstrijdig: «çıkarmam» = ik doe het niet.']]]
    ], end: ['Anlaştık, ev arkadaşım!', 'Afgesproken, huisgenoot!'] },

    'tr-a2-02': { who: 'Ayşe Hanım', turns: [
      ['Çay içer misiniz?', 'Drinkt u thee?', [
        ['Evet, çok teşekkür ederim.', 'Ja, heel erg bedankt.'],
        ['Memnuniyetle, açık olsun lütfen.', 'Graag, slap graag.'],
        ['Evet, içerim misiniz.', '✗ Je antwoordt, dus geen vraagpartikel: «Evet, içerim».']]],
      ['Biraz daha börek alın!', 'Neem nog wat börek!', [
        ['Çok teşekkürler ama doydum.', 'Heel erg bedankt, maar ik zit vol.'],
        ['Çok lezzetli, ama yeter, sağ olun.', 'Heel lekker, maar het is genoeg, dank u.'],
        ['Hayır, istemiyorum.', 'Klopt, maar te bot. Sla beleefd af: «Teşekkürler, doydum».']]],
      ['Beğendiniz mi?', 'Vond u het lekker?', [
        ['Çok beğendim, ellerinize sağlık!', 'Heel lekker, complimenten!'],
        ['Harikaydı, tarifini verir misiniz?', 'Het was heerlijk, geeft u me het recept?'],
        ['Afiyet olsun!', '✗ Dat zegt de gastvrouw. Jij zegt «Ellerinize sağlık».']]]
    ], end: ['Afiyet olsun, yine bekleriz!', 'Graag gedaan, kom gauw terug!'] },

    'tr-a2-03': { who: 'Can', turns: [
      ['Gitar çalabiliyor musun?', 'Kun je gitaar spelen?', [
        ['Evet, biraz çalabiliyorum.', 'Ja, ik kan een beetje spelen.'],
        ['Hayır, çalamıyorum ama şarkı söyleyebiliyorum.', 'Nee, ik kan niet spelen, maar wel zingen.'],
        ['Hayır, çalabilmiyorum.', '✗ Uitzondering: de ontkenning van «-ebil» is niet «-ebilme» maar «-eme»: «çalamıyorum».']]],
      ['Futbol oynayabilir misin?', 'Kun je voetballen?', [
        ['Evet, her hafta oynarım.', 'Ja, ik speel elke week.'],
        ['Pek iyi oynayamam.', 'Ik kan niet zo goed spelen.'],
        ['Evet, futbolu oynarım.', '✗ «Futbol oynamak» zonder -u.']]],
      ['Salı akşamı antrenman var. Gelebilir misin?', 'Dinsdagavond is er training. Kun je komen?', [
        ['Salı gelemem ama perşembe gelebilirim.', 'Dinsdag kan ik niet, maar donderdag wel.'],
        ['Evet, gelebilirim!', 'Ja, ik kan komen!'],
        ['Salı gelmeyebilirim, kesin gelirim.', '✗ Tegenstrijdig: «gelmeyebilirim» = ik kom misschien niet.']]]
    ], end: ['Süper, görüşürüz!', 'Super, tot dan!'] },

    'tr-a2-04': { who: 'doktor', turns: [
      ['Neyiniz var?', 'Wat scheelt eraan?', [
        ['Başım ağrıyor ve ateşim var.', 'Ik heb hoofdpijn en koorts.'],
        ['Midem bulanıyor.', 'Ik ben misselijk.'],
        ['Ben baş ağrıyorum.', '✗ «Mijn hoofd doet pijn»: «başım ağrıyor».']]],
      ['Ne zamandan beri?', 'Sinds wanneer?', [
        ['Üç günden beri.', 'Sinds drie dagen.'],
        ['Pazartesiden beri.', 'Sinds maandag.'],
        ['Üç gün beri.', '✗ Voor «beri» de uitgang -den: «üç günden beri».']]],
      ['Dinlenmeniz lazım.', 'U moet rusten.', [
        ['İlaç almam gerekiyor mu?', 'Moet ik medicijnen nemen?'],
        ['İşe gidebilir miyim?', 'Mag ik naar mijn werk?'],
        ['İşe gitmek miyim?', '✗ «Mag ik gaan?»: «gidebilir miyim?».']]]
    ], end: ['İki gün evde kalın. Geçmiş olsun!', 'Blijf twee dagen thuis. Beterschap!'] },

    'tr-a2-05': { who: 'emlakçı', turns: [
      ['Bu daire üç oda bir salon.', 'Dit appartement heeft drie kamers en een woonkamer.', [
        ['Kira ne kadar?', 'Hoeveel is de huur?'],
        ['Balkon var mı?', 'Is er een balkon?'],
        ['Kiranın ne kadar?', '✗ «De huur»: «kira ne kadar?».']]],
      ['Kira on beş bin lira, depozito iki kira.', 'De huur is vijftienduizend lira, borg twee maanden.', [
        ['Aidat dahil mi?', 'Zijn de servicekosten inbegrepen?'],
        ['Biraz pahalı ama manzara çok güzel.', 'Wat duur, maar het uitzicht is prachtig.'],
        ['Aidat dahil değil mi var?', '✗ Dubbelop. Zeg «Aidat dahil mi?».']]],
      ['Nasıl, beğendiniz mi?', 'En, bevalt het?', [
        ['Çok beğendim, tutuyorum.', 'Heel erg, ik neem het.'],
        ['Biraz düşünmem lazım.', 'Ik moet er even over nadenken.'],
        ['Beğendim ama tutmuyorum, tutarım.', '✗ Tegenstrijdig. Kies één antwoord.']]]
    ], end: ['Tamam, beni arayın.', 'Goed, belt u me.'] },

    'tr-a2-06': { who: 'Mert', turns: [
      ['Çocukken nasıldın?', 'Hoe was je als kind?', [
        ['Çok utangaçtım.', 'Ik was heel verlegen.'],
        ['Çok yaramazdım!', 'Ik was heel ondeugend!'],
        ['Çok utangaçım.', '✗ Verleden: «-dım/-dim»: «utangaçtım».']]],
      ['Nerede oturuyordunuz?', 'Waar woonden jullie?', [
        ['Küçük bir köyde oturuyorduk.', 'We woonden in een klein dorp.'],
        ['Amsterdam’ın yakınında.', 'Bij Amsterdam.'],
        ['Küçük bir köyde oturuyoruz.', '✗ Dat is tegenwoordige tijd. Verleden: «oturuyorduk».']]],
      ['Köpeğin var mıydı?', 'Had je een hond?', [
        ['Evet, bir köpeğim vardı.', 'Ja, ik had een hond.'],
        ['Hayır, ama bir kedim vardı.', 'Nee, maar ik had een kat.'],
        ['Evet, bir köpeğim var.', '✗ Verleden: «vardı».']]]
    ], end: ['Ne güzel anılar!', 'Wat een mooie herinneringen!'] },

    'tr-a2-07': { who: 'Selin', turns: [
      ['Neredeydin? Bir saattir bekliyorum!', 'Waar was je? Ik wacht al een uur!', [
        ['Çok özür dilerim! Otobüs bozuldu.', 'Het spijt me echt! De bus ging kapot.'],
        ['Kusura bakma, yolda kaza vardı.', 'Sorry, er was een ongeluk onderweg.'],
        ['Özür dilerim, otobüs bozuluyor.', '✗ Het gebeurde al: «bozuldu».']]],
      ['Ne oldu? Anlat!', 'Wat gebeurde er? Vertel!', [
        ['Otobüste oturuyordum, birden motor durdu.', 'Ik zat in de bus, plotseling stopte de motor.'],
        ['Müzik dinliyordum ve birden bir ses duydum.', 'Ik luisterde muziek en hoorde plotseling een geluid.'],
        ['Otobüste oturdum, birden motor duruyordu.', '✗ Andersom: achtergrond -iyordu, plotselinge gebeurtenis -di.']]],
      ['Sonra?', 'En toen?', [
        ['Sonunda taksiye bindim.', 'Uiteindelijk nam ik een taxi.'],
        ['Yürüdüm ve buraya geldim.', 'Ik liep en kwam hierheen.'],
        ['Sonunda taksiyi bindim.', '✗ «Binmek» vraagt de -e-vorm: «taksiye bindim».']]]
    ], end: ['Tamam, affettim. Çay ısmarla!', 'Oké, vergeven. Trakteer op thee!'] },

    'tr-a2-08': { who: 'resepsiyonist', turns: [
      ['İyi akşamlar! Rezervasyonunuz var mı?', 'Goedenavond! Heeft u een reservering?', [
        ['Evet, {me} adına bir rezervasyonum var.', 'Ja, ik heb een reservering op naam van {me}.'],
        ['İyi akşamlar, iki gece için rezervasyon yaptım.', 'Goedenavond, ik heb voor twee nachten gereserveerd.'],
        ['Evet, {me} adı rezervasyon.', '✗ «Op naam van»: «… adına».']]],
      ['Hoş geldiniz. Kahvaltı yedi ile on arasında.', 'Welkom. Het ontbijt is tussen zeven en tien.', [
        ['Balon turu için saat kaçta kalkmalıyım?', 'Hoe laat moet ik opstaan voor de ballonvaart?'],
        ['Balon turu dahil mi?', 'Is de ballonvaart inbegrepen?'],
        ['Kahvaltı saat kaçta mı?', '✗ Met een vraagwoord geen «mı».']]],
      ['Servis sabah beşte gelir.', 'Het busje komt om vijf uur ’s ochtends.', [
        ['Tamam, beni dörtte uyandırır mısınız?', 'Goed, kunt u me om vier uur wekken?'],
        ['Çok erken ama değer!', 'Heel vroeg, maar het is het waard!'],
        ['Beşte mi? Çok geç!', '✗ Vijf uur ’s ochtends is niet laat, maar juist vroeg («erken»).']]]
    ], end: ['Elbette. İyi geceler!', 'Natuurlijk. Welterusten!'] },

    'tr-a2-09': { who: 'sekreter', turns: [
      ['Alo, buyurun?', 'Hallo, zegt u het maar?', [
        ['Merhaba, ben {me}. Ahmet Bey’le görüşebilir miyim?', 'Hallo, met {me}. Kan ik meneer Ahmet spreken?'],
        ['İyi günler, randevumu değiştirmek istiyorum.', 'Goedendag, ik wil mijn afspraak verzetten.'],
        ['Alo, ben {me}’yim.', 'Begrijpelijk, maar aan de telefoon zeg je gewoon «Ben {me}».']]],
      ['Randevunuz yarın saat onda.', 'Uw afspraak is morgen om tien uur.', [
        ['Maalesef yarın gelemiyorum. Perşembe olur mu?', 'Helaas kan ik morgen niet. Kan het donderdag?'],
        ['Cuma öğleden sonra müsait misiniz?', 'Heeft u vrijdagmiddag tijd?'],
        ['Yarın gelmiyorum, perşembe gelir mi?', '✗ «Kan het donderdag?»: «Perşembe olur mu?».']]],
      ['Perşembe saat üç uygun.', 'Donderdag om drie uur kan.', [
        ['Çok teşekkür ederim, iyi günler!', 'Hartelijk dank, fijne dag!'],
        ['Harika, görüşmek üzere.', 'Geweldig, tot dan.'],
        ['Tamam, bay bay!', 'Begrijpelijk, maar te informeel voor een kantoor.']]]
    ], end: ['Rica ederim, iyi günler.', 'Graag gedaan, fijne dag.'] },

    'tr-a2-10': { who: 'Zeynep', turns: [
      ['Hollanda’da en önemli bayram hangisi?', 'Wat is het belangrijkste feest in Nederland?', [
        ['Kral Günü. Herkes turuncu giyer.', 'Koningsdag. Iedereen draagt oranje.'],
        ['Sinterklaas, çocuklar için çok önemli.', 'Sinterklaas, heel belangrijk voor kinderen.'],
        ['Kral Günü. Herkes turuncu giyiyor her yıl.', 'Begrijpelijk, maar een vaste gewoonte gaat met de geniş zaman: «giyer».']]],
      ['Bizde Şeker Bayramı’nda büyüklerin elini öperiz.', 'Bij ons kussen we met het Suikerfeest de hand van ouderen.', [
        ['Ne güzel! Hiç bayram kutlamadım.', 'Wat mooi! Ik heb nog nooit een bayram gevierd.'],
        ['Bizde böyle bir gelenek yok.', 'Bij ons bestaat zo’n traditie niet.'],
        ['Hiç bayram kutladım.', '✗ «Nooit» vraagt een ontkenning: «hiç kutlamadım».']]],
      ['Bu yıl bize gel!', 'Kom dit jaar bij ons!', [
        ['Çok isterim, teşekkürler!', 'Heel graag, dank je!'],
        ['Gerçekten mi? Harika olur!', 'Echt? Dat zou geweldig zijn!'],
        ['Bayramın kutlu olsun!', '✗ Die wens hoort bij het feest zelf, niet bij een uitnodiging.']]]
    ], end: ['Bayramda görüşürüz!', 'Tot op het feest!'] },

    'tr-b1-01': { who: 'Zeynep', turns: [
      ['Duydun mu? Ali ile Ayşe evlenmişler!', 'Heb je het gehoord? Ali en Ayşe zijn getrouwd!', [
        ['Gerçekten mi? Kimden duydun?', 'Echt? Van wie heb je het gehoord?'],
        ['Hiç haberim yoktu! Ne zaman evlenmişler?', 'Ik wist het niet! Wanneer zijn ze getrouwd?'],
        ['Evlendiler mi? Ben gördüm.', '✗ Je was er niet bij; bij gehoord nieuws gebruik je «-miş».']]],
      ['Ben de bir şey duydum: Can işten ayrılmış.', 'Ik hoorde ook iets: Can schijnt ontslag te hebben genomen.', [
        ['Ben de duydum, İzmir’e taşınacakmış.', 'Ik hoorde het ook, hij gaat naar İzmir verhuizen.'],
        ['Hiç sanmıyorum, dün onu ofiste gördüm.', 'Dat denk ik niet, ik zag hem gisteren op kantoor.'],
        ['İzmir’e taşınacaktım.', '✗ «Taşınacaktım» = ik zou verhuizen. Over hem, gehoord: «taşınacakmış».']]],
      ['Sen de bir haber ver!', 'Vertel jij ook eens nieuws!', [
        ['Müdür yeni bir ofis açacakmış.', 'De directeur gaat naar verluidt een nieuw kantoor openen.'],
        ['Kantinin fiyatları artmış!', 'De prijzen in de kantine zijn gestegen, hoor ik!'],
        ['Müdür yeni ofis açtım.', '✗ «Açtım» = ik opende. Over de directeur: «açacakmış» of «açmış».']]]
    ], end: ['Vay be, ne çok haber var!', 'Jeetje, wat veel nieuws!'] },

    'tr-b1-02': { who: 'Emre', turns: [
      ['Bak, şurada oturan kadın müdürümüz.', 'Kijk, de vrouw die daar zit is onze directeur.', [
        ['Peki, onunla konuşan adam kim?', 'En wie is de man die met haar praat?'],
        ['Kırmızı ceketli adam kim?', 'Wie is de man met de rode jas?'],
        ['Peki, onunla konuşuyor adam kim?', '✗ Een bijzin over het onderwerp: «konuşan adam».']]],
      ['O, geçen ay işe başlayan Tolga.', 'Dat is Tolga, die vorige maand begon.', [
        ['Benim tanıdığım tek kişi sensin!', 'Jij bent de enige die ik ken!'],
        ['Pencerenin yanında duran kız da yeni mi?', 'Is het meisje bij het raam ook nieuw?'],
        ['Benim tanıyan tek kişi sensin.', '✗ Lijdend voorwerp: «tanıdığım» (die ik ken).']]],
      ['Gel, seni tanıştırayım.', 'Kom, ik stel je voor.', [
        ['Olur, çok sevinirim.', 'Goed, heel graag.'],
        ['Önce bir çay alayım, sonra gelirim.', 'Ik pak eerst een thee, dan kom ik.'],
        ['Olur, tanıştırırsın beni.', 'Begrijpelijk, maar natuurlijker: «Olur, çok sevinirim».']]]
    ], end: ['Hadi gel!', 'Kom maar!'] },

    'tr-b1-03': { who: 'Selin', turns: [
      ['Bu akşam ne izleyelim?', 'Wat zullen we vanavond kijken?', [
        ['En sevdiğim dizi «Masumlar Apartmanı». İzledin mi?', 'Mijn favoriete serie is «Masumlar Apartmanı». Heb je hem gezien?'],
        ['Geçen hafta izlediğim filmi önerebilirim.', 'Ik kan de film aanraden die ik vorige week zag.'],
        ['En sevdiğim dizim izledim.', '✗ Onvolledige zin. Zeg «En sevdiğim diziyi izledim».']]],
      ['Nasıldı? Beğendin mi?', 'Hoe was hij? Vond je hem goed?', [
        ['Çok beğendim, oyuncular harikaydı.', 'Heel goed, de acteurs waren geweldig.'],
        ['Fena değildi ama sonu biraz sıkıcıydı.', 'Niet slecht, maar het einde was wat saai.'],
        ['Çok beğendim, oyuncular harika olacak.', '✗ Over het verleden: «harikaydı».']]],
      ['Tamam, onu izleyelim!', 'Goed, die kijken we!', [
        ['Ben patlamış mısır yapayım.', 'Ik maak popcorn.'],
        ['Süper, çayı ben demlerim.', 'Super, ik zet de thee.'],
        ['Ben patlamış mısır yapıyordum.', '✗ «Yapıyordum» = ik was bezig. Aanbod: «yapayım».']]]
    ], end: ['Haydi başlasın!', 'Laten we beginnen!'] },

    'tr-b1-04': { who: 'Can', turns: [
      ['Sence sosyal medya iyi mi kötü mü?', 'Is sociale media volgens jou goed of slecht?', [
        ['Bence hem iyi hem kötü.', 'Volgens mij zowel goed als slecht.'],
        ['Bana göre insanları yalnızlaştırıyor.', 'Volgens mij maakt het mensen eenzaam.'],
        ['Benim için iyi ve kötü.', 'Begrijpelijk, maar een mening: «Bence» of «Bana göre».']]],
      ['Ama herkesle iletişim kurabiliyoruz!', 'Maar we kunnen met iedereen contact hebben!', [
        ['Haklısın ama çok vakit kaybediyoruz.', 'Je hebt gelijk, maar we verliezen veel tijd.'],
        ['Katılmıyorum, gerçek arkadaşlık başka.', 'Daar ben ik het niet mee eens, echte vriendschap is anders.'],
        ['Haklıyım ama vakit kaybediyoruz.', '✗ «Haklıyım» = ik heb gelijk. Je bedoelt: «Haklısın».']]],
      ['Uzmanlar ne diyor?', 'Wat zeggen experts?', [
        ['Uzmanlara göre gençler günde altı saat telefonda.', 'Volgens experts zitten jongeren zes uur per dag op hun telefoon.'],
        ['Araştırmalar uykuyu etkilediğini söylüyor.', 'Onderzoek zegt dat het de slaap beïnvloedt.'],
        ['Uzmanlar göre gençler telefonda.', '✗ «Göre» vraagt -e: «uzmanlara göre».']]]
    ], end: ['İkimiz de biraz haklıyız galiba.', 'We hebben allebei een beetje gelijk, denk ik.'] },

    'tr-b1-05': { who: 'Deniz', turns: [
      ['Kırk beş derece! Hollanda’da iklim değişikliği nasıl?', 'Vijfenveertig graden! Hoe is de klimaatverandering in Nederland?', [
        ['Bizde deniz seviyesi en büyük sorun.', 'Bij ons is de zeespiegel het grootste probleem.'],
        ['Kışlar artık çok sıcak.', 'De winters zijn nu heel warm.'],
        ['Bizde deniz seviye sorun.', '✗ Samenstelling: «deniz seviyesi».']]],
      ['Sen kendin ne yapıyorsun?', 'Wat doe je zelf?', [
        ['Bisiklete biniyorum ve et yemiyorum.', 'Ik fiets en eet geen vlees.'],
        ['Uçağa daha az biniyorum.', 'Ik vlieg minder.'],
        ['Bisiklete biniyorum, eti yemiyorum.', 'Begrijpelijk, maar algemeen (geen specifiek vlees): «et yemiyorum».']]],
      ['Böyle devam ederse ne olur?', 'Wat gebeurt er als het zo doorgaat?', [
        ['Böyle devam ederse şehirler sular altında kalır.', 'Als het zo doorgaat, komen steden onder water te staan.'],
        ['Bir şey yapmazsak çok geç olacak.', 'Als we niets doen, wordt het te laat.'],
        ['Böyle devam ederse şehirler sular altında kaldı.', '✗ Een gevolg in de toekomst: «kalır» of «kalacak».']]]
    ], end: ['Haklısın, birlikte bir şey yapmalıyız.', 'Je hebt gelijk, we moeten samen iets doen.'] },

    'tr-b1-06': { who: 'Emre', turns: [
      ['Piyangoyu kazansan ne yaparsın?', 'Wat zou je doen als je de loterij won?', [
        ['Kazansam dünyayı gezerdim.', 'Als ik won, zou ik de wereld rondreizen.'],
        ['Deniz kenarında bir ev alırdım.', 'Ik zou een huis aan zee kopen.'],
        ['Kazanırsam dünyayı gezerdim.', '✗ Onwerkelijk: «kazansam … gezerdim».']]],
      ['Keşke param olsa! Senin bir dileğin var mı?', 'Had ik maar geld! Heb jij een wens?', [
        ['Keşke daha çok zamanım olsa.', 'Had ik maar meer tijd.'],
        ['Keşke Türkçeyi çocukken öğrenseydim.', 'Had ik maar als kind Turks geleerd.'],
        ['Keşke daha çok zamanım var.', '✗ Na «keşke» de wensvorm: «olsa».']]],
      ['Bilet aldım bile. Sence kazanır mıyım?', 'Ik heb al een lot gekocht. Denk je dat ik win?', [
        ['Bence parayı biriktirsen daha iyi olur.', 'Volgens mij kun je beter sparen.'],
        ['Kim bilir! Ama çok umutlanma.', 'Wie weet! Maar maak je niet te veel hoop.'],
        ['Bence biriktirirsin daha iyi.', '✗ Advies: «biriktirsen daha iyi olur».']]]
    ], end: ['Kazanırsam sana da bir ev alırım!', 'Als ik win, koop ik voor jou ook een huis!'] },

    'tr-b1-07': { who: 'rehber', turns: [
      ['Çay yaprakları elle toplanır.', 'De theebladeren worden met de hand geplukt.', [
        ['Yapraklar ne zaman toplanır?', 'Wanneer worden de bladeren geplukt?'],
        ['Sonra nasıl kurutulur?', 'Hoe worden ze daarna gedroogd?'],
        ['Yapraklar ne zaman toplar?', '✗ Passief: «toplanır».']]],
      ['Mayıstan ekime kadar. Hollanda’da ne üretilir?', 'Van mei tot oktober. Wat wordt er in Nederland geproduceerd?', [
        ['Peynir üretilir. Süt önce ısıtılır.', 'Er wordt kaas gemaakt. De melk wordt eerst verwarmd.'],
        ['Laleler yetiştirilir ve ihraç edilir.', 'Er worden tulpen geteeld en geëxporteerd.'],
        ['Peynir üretir.', '✗ Passief: «üretilir».']]],
      ['Peynir nasıl yapılır?', 'Hoe wordt kaas gemaakt?', [
        ['Süt mayalanır, sonra preslenir ve bekletilir.', 'De melk wordt gestremd, dan geperst en gerijpt.'],
        ['Önce süt ısıtılır, sonra peynir mayası eklenir.', 'Eerst wordt de melk verwarmd, dan wordt stremsel toegevoegd.'],
        ['Süt ısıtılıyor, sonra eklenirdi.', '✗ Een algemeen proces: geniş zaman, «ısıtılır … eklenir».']]]
    ], end: ['Çok ilginç! Bir gün Hollanda’ya gelmeliyim.', 'Heel interessant! Ik moet ooit naar Nederland.'] },

    'tr-b1-08': { who: 'kuaför', turns: [
      ['Hoş geldiniz! Ne yapalım?', 'Welkom! Wat gaan we doen?', [
        ['Saçımı biraz kısaltmak istiyorum.', 'Ik wil mijn haar wat korter.'],
        ['Saçımı kestirmek ve boyatmak istiyorum.', 'Ik wil mijn haar laten knippen en verven.'],
        ['Saçımı kesmek istiyorum.', '✗ Dan knip je zelf. Laten knippen: «kestirmek».']]],
      ['Tamam. Özel bir gün mü?', 'Goed. Een speciale dag?', [
        ['Evet, bir düğüne gidiyorum.', 'Ja, ik ga naar een bruiloft.'],
        ['Evet, takım elbisemi de ütületeceğim.', 'Ja, ik laat ook mijn pak strijken.'],
        ['Evet, takım elbisemi ütüleyeceğim terziye.', '✗ Door een ander laten doen: «ütületeceğim».']]],
      ['Hepsi bin lira.', 'Alles samen duizend lira.', [
        ['Kartla ödeyebilir miyim?', 'Kan ik met de kaart betalen?'],
        ['Tamam, çok güzel oldu, teşekkürler!', 'Prima, het is heel mooi geworden, dank u!'],
        ['Kart ödeyebilir miyim?', '✗ «Met» de kaart: «kartla».']]]
    ], end: ['Sıhhatler olsun! İyi eğlenceler!', 'Gezondheid! (wat je zegt na de kapper) Veel plezier!'] },

    'tr-b1-09': { who: 'insan kaynakları müdürü', turns: [
      ['Neden bu işe başvurdunuz?', 'Waarom heeft u op deze baan gesolliciteerd?', [
        ['Hem Hollandaca hem Türkçe bildiğim için.', 'Omdat ik zowel Nederlands als Turks spreek.'],
        ['İhracat alanında çalışmak istediğim için başvurdum.', 'Ik heb gesolliciteerd omdat ik in de export wil werken.'],
        ['Hollandaca biliyorum için.', '✗ «Omdat»: «bildiğim için».']]],
      ['Deneyiminiz var mı?', 'Heeft u ervaring?', [
        ['Beş yıldır bir lojistik firmasında çalışıyorum.', 'Ik werk al vijf jaar bij een logistiek bedrijf.'],
        ['Daha önce satış bölümünde çalıştım.', 'Ik heb eerder op de verkoopafdeling gewerkt.'],
        ['Beş yıl önce çalışıyorum.', '✗ «Al vijf jaar»: «beş yıldır». «Beş yıl önce» = vijf jaar geleden.']]],
      ['Sizin sorunuz var mı?', 'Heeft u nog vragen?', [
        ['Çalışma saatleri nasıl?', 'Hoe zijn de werktijden?'],
        ['Seyahat etmem gerekecek mi?', 'Zal ik moeten reizen?'],
        ['Maaş ne kadar ve izin ne zaman ve ofis nerede?', 'Begrijpelijk, maar stel één duidelijke vraag tegelijk.']]]
    ], end: ['Size en kısa zamanda döneceğiz.', 'We nemen zo snel mogelijk contact met u op.'] },

    'tr-b1-10': { who: 'Selin', turns: [
      ['Duydun mu? Haberlere göre benzine yine zam gelmiş!', 'Heb je het gehoord? Volgens het nieuws is benzine weer duurder!', [
        ['Hangi kanalda duydun?', 'Op welke zender heb je het gehoord?'],
        ['Kaynağı ne? Resmi bir açıklama mı?', 'Wat is de bron? Een officiële verklaring?'],
        ['Haberlere göre zam geldi, ben de gördüm.', '✗ Je hebt het niet zelf gezien; doorvertellen gaat met «-miş».']]],
      ['Komşum söyledi, o da internette okumuş.', 'Mijn buurvrouw zei het, zij las het op internet.', [
        ['O zaman emin değiliz. Resmi siteye bakalım.', 'Dan weten we het niet zeker. Laten we op de officiële site kijken.'],
        ['İnternetteki her şeye inanma!', 'Geloof niet alles op internet!'],
        ['O zaman kesin doğru.', '✗ Een buurvrouw die iets op internet las, is geen betrouwbare bron.']]],
      ['Sen haberleri nasıl takip ediyorsun?', 'Hoe volg jij het nieuws?', [
        ['Her sabah bir haber sitesini okuyorum.', 'Elke ochtend lees ik een nieuwssite.'],
        ['Genelde radyoda dinliyorum.', 'Meestal luister ik naar de radio.'],
        ['Her sabah haber sitesi okurdum yarın.', '✗ Tijden door elkaar. Zeg «Her sabah bir haber sitesini okuyorum».']]]
    ], end: ['Sen haklısın, ben de dikkat edeceğim.', 'Je hebt gelijk, ik zal ook opletten.'] }
  });
})(window.SPT);
