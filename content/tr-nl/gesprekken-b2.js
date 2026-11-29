/* Turks voor Nederlandstaligen — oefengesprekken zonder AI (js/gesprek.js), B2–C2. Uitleg in het Nederlands.
   Optie [tekst, vertaling] = goed; [tekst, '✗ uitleg'] = fout of onhandig. Uitzonderingen altijd als «Uitzondering» benoemen. */
(function (S) {
  'use strict';
  if (!S.isCourse || !S.isCourse('tr-nl')) return;
  const G = S.GESPREKKEN = S.GESPREKKEN || {};
  Object.assign(G, {
    'tr-b2-01': { who: 'Burcu', turns: [
      ['Neden bir gün geç geldin?', 'Waarom kwam je een dag te laat?', [
        ['Havalimanına vardığımda uçak çoktan kalkmıştı.', 'Toen ik op het vliegveld aankwam, was het vliegtuig al vertrokken.'],
        ['Trafik yüzünden uçağı kaçırdım.', 'Door het verkeer miste ik het vliegtuig.'],
        ['Havalimanına vardığımda uçak çoktan kalktı.', '✗ Wat al eerder gebeurd was: «-mıştı»: «kalkmıştı».']]],
      ['Peki ne yaptın?', 'En wat deed je toen?', [
        ['Ertesi sabahki uçağa binecektim ama o da iptal oldu.', 'Ik zou de volgende ochtend het vliegtuig nemen, maar dat werd ook geannuleerd.'],
        ['Geceyi havalimanında geçirdim.', 'Ik bracht de nacht door op het vliegveld.'],
        ['Ertesi sabah uçağa binecektim ve bindim.', '✗ «-ecekti» = zou (maar het ging niet door). Hier past dat niet bij «ve bindim».']]],
      ['Sonunda nasıl geldin?', 'Hoe kwam je er uiteindelijk?', [
        ['Sonunda otobüsle geldim, on iki saat sürdü!', 'Uiteindelijk kwam ik met de bus, het duurde twaalf uur!'],
        ['Bir arkadaş beni arabayla getirdi.', 'Een vriend bracht me met de auto.'],
        ['Sonunda otobüs ile geldim, on iki saat sürmüştü.', '✗ Het slot van het verhaal: gewone verleden tijd «sürdü».']]]
    ], end: ['Vay be, tam bir macera!', 'Jeetje, een echt avontuur!'] },

    'tr-b2-02': { who: 'Pınar', turns: [
      ['Murat Bey aradı.', 'Meneer Murat belde.', [
        ['Ne dedi tam olarak?', 'Wat zei hij precies?'],
        ['Bir şey sordu mu?', 'Vroeg hij iets?'],
        ['Ne diyecekti?', '✗ «Diyecekti» = hij zou zeggen. Vraag wat hij zei: «Ne dedi?».']]],
      ['Toplantıya gelip gelmeyeceğini sordu.', 'Hij vroeg of je naar de vergadering komt.', [
        ['Geleceğimi söyle lütfen.', 'Zeg alsjeblieft dat ik kom.'],
        ['Toplantıda fiyatların artacağı söylendi mi?', 'Werd er in de vergadering gezegd dat de prijzen stijgen?'],
        ['Geliyorum diye söyleyeceğimi söyle.', '✗ Te ingewikkeld. Zeg «Geleceğimi söyle».']]],
      ['Başka bir şey söylemedi.', 'Verder zei hij niets.', [
        ['Tamam, onu yarın sabah ararım.', 'Goed, ik bel hem morgenochtend.'],
        ['Teşekkürler, toplantıdan sonra dönüş yaparım.', 'Dank je, ik bel na de vergadering terug.'],
        ['Tamam, onu dün ararım.', '✗ «Dün» (gisteren) past niet bij toekomst.']]]
    ], end: ['Tamam, not alıyorum.', 'Goed, ik noteer het.'] },

    'tr-b2-03': { who: 'Komiser Nevin', turns: [
      ['Kolye kayboldu. Dün akşam evde kim vardı?', 'De ketting is verdwenen. Wie was er gisteravond thuis?', [
        ['Sadece ev sahibi ve ben vardık.', 'Alleen de huiseigenaar en ik.'],
        ['Akşam yemeğine iki misafir geldi.', 'Er kwamen twee gasten eten.'],
        ['Sadece ev sahibi ve ben varız.', '✗ Over gisteravond: verleden tijd «vardık».']]],
      ['Kapı kilitliydi. Ne düşünüyorsunuz?', 'De deur was op slot. Wat denkt u?', [
        ['Kolye hâlâ evde olmalı.', 'De ketting moet nog in huis zijn.'],
        ['Hırsız misafirlerden biri olabilir.', 'De dief kan een van de gasten zijn.'],
        ['Kolye evde olmalıydı mı?', '✗ Een vermoeden is geen vraag: «evde olmalı».']]],
      ['Ev sahibi bütün gece uyuyormuş.', 'De eigenaar sliep naar eigen zeggen de hele nacht.', [
        ['O zaman o olamaz.', 'Dan kan zij het niet zijn.'],
        ['Belki uyumuyordu, bilmiyoruz.', 'Misschien sliep ze niet, we weten het niet.'],
        ['O zaman o olmalı.', '✗ Als ze sliep, ligt «olamaz» (kan niet) meer voor de hand.']]]
    ], end: ['İyi gözlem. Devam edelim.', 'Goed opgemerkt. Laten we verdergaan.'] },

    'tr-b2-04': { who: 'Hatice Teyze', turns: [
      ['Rotterdam’a geleli kırk beş yıl oldu.', 'Het is vijfenveertig jaar geleden dat ik naar Rotterdam kwam.', [
        ['Geldiğinizden beri neler değişti?', 'Wat is er veranderd sinds u kwam?'],
        ['Geldiğinizde nasıldı burası?', 'Hoe was het hier toen u kwam?'],
        ['Geleli neler değişiyor?', '✗ «Sinds»: «geldiğinizden beri», en wat veranderd is: «değişti».']]],
      ['Her şey! Peki sen ne zamandır Türkçe öğreniyorsun?', 'Alles! En sinds wanneer leer jij Turks?', [
        ['Türkiye’yi ilk gördüğümden beri öğreniyorum.', 'Sinds ik Turkije voor het eerst zag.'],
        ['Türkçe öğrenmeye başlayalı iki yıl oldu.', 'Het is twee jaar geleden dat ik begon met Turks.'],
        ['İki yıldan beri başladım.', '✗ Een beginpunt is één moment: «iki yıl önce başladım».']]],
      ['Peki Türkiye’ye gidince ne hissediyorsun?', 'En wat voel je als je naar Turkije gaat?', [
        ['Uçaktan iner inmez kendimi evimde hissediyorum.', 'Zodra ik uit het vliegtuig stap, voel ik me thuis.'],
        ['Havalimanına varır varmaz çay içiyorum!', 'Zodra ik op het vliegveld ben, drink ik thee!'],
        ['Uçaktan iner inmiyor kendimi evde hissediyorum.', '✗ «Zodra»: «-ir -mez»: «iner inmez».']]]
    ], end: ['Ah, iki vatan, iki yürek.', 'Ach, twee vaderlanden, twee harten.'] },

    'tr-b2-05': { who: 'Gül', turns: [
      ['Ne oldu? Çok üzgün görünüyorsun.', 'Wat is er? Je ziet er erg verdrietig uit.', [
        ['Ela ile kavga ettik, anlaşamıyoruz.', 'Ik heb ruzie met Ela, we kunnen het niet eens worden.'],
        ['En iyi arkadaşım bana kırıldı.', 'Mijn beste vriendin is gekwetst door mij.'],
        ['Ela ile kavga yaptık.', '✗ Ruzie maken: «kavga etmek».']]],
      ['Neden?', 'Waarom?', [
        ['Doğum gününü unuttum, çok kırıldı.', 'Ik vergat haar verjaardag, ze is erg gekwetst.'],
        ['Sırrını başkasına anlattığımı düşünüyor.', 'Ze denkt dat ik haar geheim aan iemand anders vertelde.'],
        ['Sırrını başkasına anlatmamı düşünüyor.', '✗ Een bewering: «anlattığımı düşünüyor».']]],
      ['Bence onunla konuşmalısın.', 'Volgens mij moet je met haar praten.', [
        ['Haklısın, bu akşam onu arayacağım.', 'Je hebt gelijk, ik bel haar vanavond.'],
        ['Önce bir mektup yazacağım.', 'Ik schrijf haar eerst een brief.'],
        ['Haklısın, bu akşam onu aradım.', '✗ Een plan voor vanavond: «arayacağım».']]]
    ], end: ['Aferin. Her şey düzelir.', 'Goed zo. Alles komt goed.'] },

    'tr-b2-06': { who: 'Onur', turns: [
      ['Sen sigara içmiyor musun artık?', 'Rook je niet meer?', [
        ['Hayır, sigarayı bırakmaya karar verdim.', 'Nee, ik heb besloten te stoppen met roken.'],
        ['Üç aydır içmiyorum!', 'Ik rook al drie maanden niet!'],
        ['Hayır, sigarayı bırakmak karar verdim.', '✗ «Besluiten om»: «bırakmaya karar verdim».']]],
      ['Bence bırakmak çok zor.', 'Volgens mij is stoppen heel moeilijk.', [
        ['Zor ama spor yapmaya başlayınca kolaylaştı.', 'Moeilijk, maar toen ik begon te sporten werd het makkelijker.'],
        ['Denemeye değer, hadi sen de bırak!', 'Het is het proberen waard, stop jij ook!'],
        ['Denemek değer.', '✗ «Het proberen waard»: «denemeye değer».']]],
      ['Belki yeni yılda…', 'Misschien met nieuwjaar…', [
        ['Bahane bulma, yarın başla!', 'Zoek geen excuus, begin morgen!'],
        ['Benimle koşmaya gelmeye ne dersin?', 'Wat vind je ervan om met me te gaan hardlopen?'],
        ['Bahaneler bulmaya karar vermeye başla.', '✗ Te ingewikkeld en het zegt het tegenovergestelde.']]]
    ], end: ['Peki, peki, ikna oldum!', 'Goed, goed, je hebt me overtuigd!'] },

    'tr-b2-07': { who: 'Cem', turns: [
      ['İstanbul’u bırakıp bir köye taşınacağım!', 'Ik verlaat İstanbul en verhuis naar een dorp!', [
        ['Köy sakin, ancak iş bulmak zor.', 'Het dorp is rustig, maar werk vinden is moeilijk.'],
        ['Hem huzurlu hem ucuz ama sıkılmaz mısın?', 'Rustig en goedkoop, maar verveel je je niet?'],
        ['Köy sakin, çünkü iş bulmak zor.', '✗ «Çünkü» (omdat) klopt hier niet; een tegenstelling is «ancak» of «ama».']]],
      ['İnternetten çalışabilirim.', 'Ik kan via internet werken.', [
        ['Peki, ama köyde internet iyi mi?', 'Oké, maar is het internet goed in het dorp?'],
        ['Üstelik hastane de uzak olabilir.', 'Bovendien kan het ziekenhuis ver weg zijn.'],
        ['Üstelik hastane yakın, ama uzak.', '✗ Tegenstrijdig.']]],
      ['Sen olsan nerede yaşardın?', 'Als jij het was, waar zou je wonen?', [
        ['Ben olsam küçük bir sahil kasabasında yaşardım.', 'Als ik het was, zou ik in een klein kustplaatsje wonen.'],
        ['Şehirde kalırdım, kültürü severim.', 'Ik zou in de stad blijven, ik hou van cultuur.'],
        ['Ben olsam küçük bir kasabada yaşıyorum.', '✗ Onwerkelijk: «yaşardım».']]]
    ], end: ['Hmm, bir kasaba… Düşüneceğim.', 'Hmm, een stadje… Ik denk erover na.'] },

    'tr-b2-08': { who: 'Ece', turns: [
      ['Şu ayakkabılara bak, yüzde elli indirim!', 'Kijk die schoenen, vijftig procent korting!', [
        ['Sanki bedavaymış gibi konuşuyorsun!', 'Je praat alsof ze gratis zijn!'],
        ['Yine de pahalı, ihtiyacın var mı?', 'Nog steeds duur, heb je ze nodig?'],
        ['Sanki bedava gibi konuşuyor.', '✗ «Alsof» vraagt een vervoegde vorm: «bedavaymış gibi», en «sen»: «konuşuyorsun».']]],
      ['Ama çok güzeller!', 'Maar ze zijn zo mooi!', [
        ['Geçen yıl ben de indirimde bir mont aldım, hiç giymedim.', 'Vorig jaar kocht ik ook een jas in de uitverkoop, nooit gedragen.'],
        ['Almasaydım keşke, diye pişman oldum.', 'Ik had spijt en dacht: had ik hem maar niet gekocht.'],
        ['Geçen yıl bir mont alacağım.', '✗ «Geçen yıl» is verleden: «aldım».']]],
      ['Tamam, sadece bakıyorum…', 'Oké, ik kijk alleen…', [
        ['Sanki sadece bakacakmışsın gibi!', 'Alsof je alleen gaat kijken!'],
        ['Peki, ama cüzdanını bana ver!', 'Goed, maar geef mij je portemonnee!'],
        ['Sanki sadece bakıyorsun.', '✗ «Sanki» krijgt meestal «-miş gibi»: «bakacakmışsın gibi».']]]
    ], end: ['Haha, tamam, bu sefer almıyorum.', 'Haha, oké, deze keer koop ik niks.'] },

    'tr-b2-09': { who: 'memur', turns: [
      ['Buyurun, ne için gelmiştiniz?', 'Zegt u het maar, waarvoor komt u?', [
        ['İkamet izni başvurumun durumunu öğrenmek istiyorum.', 'Ik wil weten hoe het staat met mijn verblijfsvergunning.'],
        ['Başvurum hakkında bilgi almak istiyorum efendim.', 'Ik wil graag informatie over mijn aanvraag, meneer.'],
        ['İkamet izni nerede?', 'Te kortaf voor een formeel loket.']]],
      ['Dosyanızda sağlık sigortası belgesi eksik.', 'In uw dossier ontbreekt het bewijs van ziektekostenverzekering.', [
        ['Belgeyi ne zamana kadar teslim etmem gerekiyor?', 'Tot wanneer moet ik het document inleveren?'],
        ['Online olarak yükleyebilir miyim?', 'Kan ik het online uploaden?'],
        ['Belgeyi ne zaman teslim ettim?', '✗ «Ettim» is verleden tijd; je vraagt naar de termijn.']]],
      ['On beş gün içinde şahsen teslim etmeniz gerekmektedir.', 'U dient het binnen vijftien dagen persoonlijk in te leveren.', [
        ['Anladım, en kısa zamanda getireceğim.', 'Begrepen, ik breng het zo snel mogelijk.'],
        ['Teşekkür ederim, iyi çalışmalar.', 'Dank u, prettig werken verder.'],
        ['Tamam abi, getiririm.', '✗ «Abi» is te familiair voor een ambtenaar.']]]
    ], end: ['Rica ederim, iyi günler.', 'Graag gedaan, fijne dag.'] },

    'tr-b2-10': { who: 'Berk', turns: [
      ['Naber? Dün niye gelmedin ya?', 'Hoe is ’t? Waarom kwam je gisteren niet?', [
        ['Ya, kusura bakma, çok yorgundum.', 'Ach, sorry, ik was heel moe.'],
        ['Valla unuttum, özür dilerim!', 'Echt waar, ik was het vergeten, sorry!'],
        ['Kusura bakmayınız, efendim.', 'Correct, maar veel te formeel tegen een vriend.']]],
      ['Hadi ya! Herkes oradaydı.', 'Kom op! Iedereen was er.', [
        ['Biliyorum ya, çok yazık oldu.', 'Ik weet het, echt jammer.'],
        ['Off, kaçırdım yani. Napıyosunuz bu akşam?', 'Pff, dus ik heb het gemist. Wat doen jullie vanavond?'],
        ['Biliyorum, bu yüzden sevindim.', '✗ «Sevindim» (ik was blij) past niet; je hebt spijt.']]],
      ['Akşam Moda’da buluşuyoruz. Gelsene!', 'Vanavond spreken we af in Moda. Kom toch!', [
        ['Tamam, bu sefer kesin geliyorum!', 'Oké, deze keer kom ik zeker!'],
        ['Olur, saat kaçta?', 'Goed, hoe laat?'],
        ['Tamam, geldim.', '✗ «Geldim» = ik ben gekomen. Toezegging: «geliyorum» of «gelirim».']]]
    ], end: ['Süper, bekliyoruz kanka!', 'Top, we wachten op je, maat!'] },

    'tr-c1-01': { who: 'Deniz', turns: [
      ['Asgari ücret haberini okudun mu?', 'Heb je het nieuws over het minimumloon gelezen?', [
        ['Evet, asgari ücretin yüzde otuz artırılacağı açıklandı.', 'Ja, er is aangekondigd dat het minimumloon met dertig procent omhooggaat.'],
        ['Okudum, ama henüz resmi bir karar yok.', 'Ja, maar er is nog geen officieel besluit.'],
        ['Evet, yüzde otuz artırıyor.', '✗ Onduidelijk wie verhoogt. Officieel nieuws: «artırılacağı açıklandı».']]],
      ['Sendikalar grev yapacakmış.', 'De vakbonden zouden gaan staken.', [
        ['Bu sadece iddia, henüz doğrulanmadı.', 'Dat is alleen een bewering, nog niet bevestigd.'],
        ['Sendika başkanının greve gidileceğini söylediği iddia ediliyor.', 'Er wordt beweerd dat de vakbondsleider zei dat er gestaakt wordt.'],
        ['Grev kesinlikle yapıldı.', '✗ Het is nog niet gebeurd en niet bevestigd.']]],
      ['Sen ne düşünüyorsun?', 'Wat denk jij?', [
        ['Bence zam gerekli, ama enflasyonu da artırabilir.', 'Volgens mij is de verhoging nodig, maar ze kan ook de inflatie verhogen.'],
        ['Bana kalırsa grev son çare olmalı.', 'Wat mij betreft moet staken een laatste redmiddel zijn.'],
        ['Bence zam gerekli, çünkü enflasyonu artırabilir.', '✗ «Çünkü» maakt de inflatie de reden; je bedoelt een tegenstelling: «ama».']]]
    ], end: ['Bakalım ne olacak.', 'We zullen zien wat er gebeurt.'] },

    'tr-c1-02': { who: 'danışman', turns: [
      ['Araştırmanızı kısaca özetler misiniz?', 'Kunt u uw onderzoek kort samenvatten?', [
        ['Bu çalışmada göçmen ailelerde dil kullanımını inceledim.', 'In deze studie onderzocht ik taalgebruik in migrantengezinnen.'],
        ['Bulgular gösteriyor ki ikinci kuşak iki dili de aktif kullanıyor.', 'De bevindingen tonen aan dat de tweede generatie beide talen actief gebruikt.'],
        ['Ben şeyler araştırdım, dil falan.', '✗ Veel te vaag en informeel voor een begeleider.']]],
      ['Örneklem biraz küçük değil mi?', 'Is de steekproef niet wat klein?', [
        ['Haklısınız, bu çalışmanın bir sınırlılığı.', 'U heeft gelijk, dat is een beperking van het onderzoek.'],
        ['Evet, ancak nitel bir çalışma olduğu için bilinçli bir tercihti.', 'Ja, maar omdat het kwalitatief onderzoek is, was het een bewuste keuze.'],
        ['Hayır, küçük değil.', 'Te stellig. Erken eerst de beperking.']]],
      ['Gelecek hafta ne getireceksiniz?', 'Wat brengt u volgende week mee?', [
        ['Yöntem bölümünü yeniden yazıp getireceğim.', 'Ik herschrijf het methodehoofdstuk en breng het mee.'],
        ['Sınırlılıkları tartışan bir bölüm ekleyeceğim.', 'Ik voeg een deel toe dat de beperkingen bespreekt.'],
        ['Yöntem bölümünü yazdım getirdim.', '✗ Over volgende week: toekomende tijd «getireceğim».']]]
    ], end: ['Güzel. Kolay gelsin.', 'Mooi. Succes ermee.'] },

    'tr-c1-03': { who: 'Selin', turns: [
      ['Müşteri hizmetlerinde yapay zekâ kullanmalıyız.', 'We moeten AI gebruiken voor klantcontact.', [
        ['Haklısın ama bazı müşteriler insanla konuşmak ister.', 'Je hebt gelijk, maar sommige klanten willen met een mens praten.'],
        ['Bir yere kadar katılıyorum, ancak veri güvenliği konusunda endişelerim var.', 'Tot op zekere hoogte ben ik het eens, maar ik heb zorgen over gegevensbeveiliging.'],
        ['Hayır, saçmalık.', 'Te bot in een vergadering. Geef eerst gedeeltelijk gelijk.']]],
      ['Ama maliyetleri ciddi şekilde düşürür.', 'Maar het verlaagt de kosten flink.', [
        ['Doğru, yine de müşteri memnuniyeti düşebilir.', 'Klopt, toch kan de klanttevredenheid dalen.'],
        ['Kısa vadede evet, uzun vadede emin değilim.', 'Op korte termijn wel, op lange termijn weet ik het niet zeker.'],
        ['Doğru, bu yüzden müşteri memnuniyeti düşer.', '✗ «Bu yüzden» maakt een oorzaak van de kostenverlaging; je bedoelt een tegenwerping.']]],
      ['Peki ne öneriyorsun?', 'Wat stel je dan voor?', [
        ['Önce küçük bir pilot proje yapalım.', 'Laten we eerst een klein pilotproject doen.'],
        ['Yapay zekâ basit sorulara, insanlar karmaşık sorulara baksın.', 'Laat AI de simpele vragen doen en mensen de ingewikkelde.'],
        ['Hiçbir şey önermiyorum.', '✗ Je wordt om een voorstel gevraagd.']]]
    ], end: ['Makul bir orta yol. Anlaştık.', 'Een redelijke middenweg. Afgesproken.'] },

    'tr-c1-04': { who: 'Zeynep', turns: [
      ['Kulak misafiri oldum: Kerem istifa ediyormuş!', 'Ik heb het per ongeluk opgevangen: Kerem neemt ontslag!', [
        ['Yok artık! Kimden duydun?', 'Niet te geloven! Van wie heb je het?'],
        ['Hiç beklemiyordum, ağzım açık kaldı.', 'Dat had ik nooit verwacht, ik sta met mijn mond open.'],
        ['Kulak misafiri mi? Misafirin mi geldi?', '✗ «Kulak misafiri olmak» = iets toevallig opvangen; er was geen gast.']]],
      ['Patronla arası açılmış galiba.', 'Hij heeft het blijkbaar aan de stok met de baas.', [
        ['Zaten bir süredir gergindi.', 'Hij was al een tijdje gespannen.'],
        ['Bence doğru karar, yerinde olsam ben de giderdim.', 'Ik vind het een goede beslissing, in zijn plaats zou ik ook gaan.'],
        ['Arası açılmış mı? Kapıyı mı açmış?', '✗ «Arası açılmak» = gebrouilleerd raken.']]],
      ['Ama kimseye söyleme, tamam mı?', 'Maar zeg het tegen niemand, oké?', [
        ['Merak etme, ağzım sıkıdır.', 'Geen zorgen, ik kan zwijgen.'],
        ['Söz, bu aramızda kalacak.', 'Beloofd, het blijft tussen ons.'],
        ['Merak etme, herkese söylerim.', '✗ Dat is het tegenovergestelde van wat ze vraagt.']]]
    ], end: ['Biliyordum, sana güvenilir!', 'Ik wist het, op jou kun je bouwen!'] },

    'tr-c1-05': { who: 'Kemal Bey', turns: [
      ['Metre fiyatımız yüz yirmi lira.', 'Onze meterprijs is honderdtwintig lira.', [
        ['Bir şey rica edecektim: büyük sipariş için biraz indirim mümkün mü?', 'Ik wilde iets vragen: is er bij een grote bestelling wat korting mogelijk?'],
        ['Rakiplerinizin teklifi biraz daha uygun, açıkçası.', 'Eerlijk gezegd is het aanbod van uw concurrenten wat gunstiger.'],
        ['Çok pahalı, indirim yapın.', 'Duidelijk, maar te direct. Diplomatieker: «Bir şey rica edecektim».']]],
      ['Yüz on lira olabilir.', 'Het kan honderdtien lira worden.', [
        ['Yüz liraya, altmış gün vadeyle anlaşabiliriz.', 'Voor honderd lira met zestig dagen betalingstermijn kunnen we het eens worden.'],
        ['Teslimat süresini de kısaltırsanız kabul ederiz.', 'Als u ook de levertijd verkort, gaan we akkoord.'],
        ['Yüz lira, anlaştık mı değil mi?', 'Begrijpelijk, maar te bot voor een onderhandeling.']]],
      ['Peki, yüz beş lira ve kırk beş gün vade.', 'Goed, honderdvijf lira en vijfenveertig dagen termijn.', [
        ['Anlaştık. Teslimat süresini e-postayla netleştirelim.', 'Afgesproken. Laten we de levertijd per e-mail vastleggen.'],
        ['Fiyat ve vade tamam; teslimat konusu açık kalıyor.', 'Prijs en termijn zijn rond; de levering staat nog open.'],
        ['Anlaştık, teslimatı unutalım.', '✗ De levertijd is juist nog niet geregeld.']]]
    ], end: ['Hayırlı olsun, iyi çalışmalar.', 'Gefeliciteerd met de deal, prettig werken.'] },

    'tr-c1-06': { who: 'Nermin Hanım', turns: [
      ['Hikâyeyi nasıl buldunuz?', 'Wat vond u van het verhaal?', [
        ['Çok etkilendim; adamın her akşam iskelede beklemesi içimi burktu.', 'Het raakte me; dat de man elke avond op de steiger wachtte, deed me pijn.'],
        ['Hüzünlü ama çok güzel yazılmış.', 'Droevig, maar prachtig geschreven.'],
        ['İyiydi.', 'Klopt, maar wat mager voor een leesclub. Vertel wat je raakte.']]],
      ['Atmosferi nasıl tarif edersiniz?', 'Hoe zou u de sfeer beschrijven?', [
        ['Melankolik ve durgun, sanki zaman durmuş gibi.', 'Melancholisch en stil, alsof de tijd stilstaat.'],
        ['Yalnızlık ve bekleyiş her satırda hissediliyor.', 'Eenzaamheid en wachten voel je in elke regel.'],
        ['Sanki zaman durmuş.', 'Kan, maar compleet met «gibi»: «sanki zaman durmuş gibi».']]],
      ['Sonu sizce ne anlatıyor?', 'Wat zegt het einde volgens u?', [
        ['Bence beklediği kişinin hiç gelmeyeceğini biliyordu.', 'Volgens mij wist hij dat degene op wie hij wachtte nooit zou komen.'],
        ['Belki de beklemek, onun için yaşamanın bir yoluydu.', 'Misschien was wachten voor hem een manier om te leven.'],
        ['Beklediği kişi geldi ve mutlu oldular.', '✗ Het verhaal eindigt juist zonder dat iemand komt.']]]
    ], end: ['Ne güzel yorumladınız!', 'Wat mooi geïnterpreteerd!'] },

    'tr-c1-07': { who: 'Av. Aslı Hanım', turns: [
      ['Durumunuzu anlatır mısınız?', 'Kunt u uw situatie uitleggen?', [
        ['Ev sahibim kirayı iki katına çıkarmak istiyor ve beni çıkarmakla tehdit ediyor.', 'Mijn verhuurder wil de huur verdubbelen en dreigt me eruit te zetten.'],
        ['Kira sözleşmem bitmeden tahliye edilmekle tehdit ediliyorum.', 'Ik word bedreigd met uitzetting voordat mijn contract afloopt.'],
        ['Ev sahibi kirayı iki kat yaptı, ben çıktım.', '✗ Het is nog niet gebeurd; hij dreigt ermee.']]],
      ['Kira artışı yasal sınırın üzerinde.', 'De huurverhoging ligt boven de wettelijke grens.', [
        ['O hâlde haklarım neler?', 'Wat zijn dan mijn rechten?'],
        ['Yani bu artışı kabul etmek zorunda değil miyim?', 'Dus ik ben niet verplicht deze verhoging te accepteren?'],
        ['O hâlde kabul etmeliyim.', '✗ Als het boven de wettelijke grens ligt, hoef je het juist niet te accepteren.']]],
      ['Önce ihtarname göndereceğiz.', 'Eerst sturen we een formele ingebrekestelling.', [
        ['Peki, gerekli belgeleri ne zaman getireyim?', 'Goed, wanneer moet ik de documenten brengen?'],
        ['Anladım. Dava açmak gerekirse ne kadar sürer?', 'Begrepen. Als we moeten procederen, hoe lang duurt dat?'],
        ['İhtarname nedir, bir mektup mu? Gerek yok.', 'Een terechte vraag, maar sla de stap niet zomaar af; het is een formele aanmaning.']]]
    ], end: ['Hafta içi büromuza uğrayın.', 'Kom doordeweeks langs op ons kantoor.'] },

    'tr-c1-08': { who: 'Elif’in dedesi', turns: [
      ['Evladım, bu meseleye bir cevap ver bakalım.', 'Kind, geef eens antwoord op deze kwestie.', [
        ['«Cevap» yerine bugün «yanıt» da deniyor, değil mi?', 'Vandaag zegt men ook «yanıt» in plaats van «cevap», toch?'],
        ['«Mesele» ne demek? «Sorun» mu?', 'Wat betekent «mesele»? «Sorun»?'],
        ['«Cevap» eski bir Türkçe kelimedir.', '✗ «Cevap» komt uit het Arabisch; «yanıt» is het nieuw gevormde Turkse woord.']]],
      ['Bizim zamanımızda «talebe» derdik, şimdi «öğrenci».', 'In onze tijd zeiden we «talebe», nu «öğrenci».', [
        ['Peki «mektep» de «okul» mu demek?', 'En betekent «mektep» ook «okul»?'],
        ['Dil reformundan sonra mı değişti?', 'Veranderde het na de taalhervorming?'],
        ['«Talebe» yeni bir kelime mi?', '✗ Andersom: «talebe» is het oude woord.']]],
      ['Evet, mektep okul demek. Gençler artık bilmiyor.', 'Ja, mektep betekent school. Jongeren weten het niet meer.', [
        ['Ama eski kelimeler çok güzel, öğrenmek istiyorum.', 'Maar de oude woorden zijn prachtig, ik wil ze leren.'],
        ['Bana başka eski kelimeler de öğretir misiniz?', 'Leert u me nog meer oude woorden?'],
        ['Evet, eski kelimeler gereksiz.', 'Een mening, maar onbeleefd tegenover een tachtigjarige.']]]
    ], end: ['Maşallah, sen benim en iyi talebemsin!', 'Prachtig, jij bent mijn beste leerling!'] },

    'tr-c1-09': { who: 'Murat', turns: [
      ['Amerika’daki bursu kabul etseydim hayatım bambaşka olurdu.', 'Als ik de beurs in Amerika had aangenomen, was mijn leven heel anders geweest.', [
        ['Pişman mısın?', 'Heb je spijt?'],
        ['Ama o zaman eşinle tanışmazdın, değil mi?', 'Maar dan had je je vrouw niet ontmoet, toch?'],
        ['Kabul etsen hayatın farklı olur.', '✗ Over het verleden: «kabul etseydin … olurdu».']]],
      ['Sen hiç böyle bir dönüm noktası yaşadın mı?', 'Heb jij ooit zo’n keerpunt gehad?', [
        ['Evet, o işi kabul etmeseydim Türkiye’ye hiç gelmezdim.', 'Ja, als ik die baan niet had aangenomen, was ik nooit naar Turkije gekomen.'],
        ['Üniversitede bölüm değiştirmeseydim şimdi avukat olurdum.', 'Als ik niet van studie was veranderd, was ik nu advocaat geweest.'],
        ['O işi kabul etmeseydim Türkiye’ye gelmezdim ve geldim.', '✗ «Ve geldim» maakt de zin onlogisch.']]],
      ['Gitseydim ne olurdu, hep merak ederim.', 'Ik vraag me altijd af wat er gebeurd zou zijn als ik was gegaan.', [
        ['Kim bilir, belki daha mutsuz olurdun.', 'Wie weet, misschien was je ongelukkiger geweest.'],
        ['Bence her yol bir şey öğretir.', 'Volgens mij leert elke weg je iets.'],
        ['Gitseydin daha mutlu olacaksın.', '✗ Onwerkelijk verleden: «olurdun».']]]
    ], end: ['Haklısın. Çayını tazeleyeyim.', 'Je hebt gelijk. Ik schenk je thee bij.'] },

    'tr-c1-10': { who: 'Ceren', turns: [
      ['Hani beşte gelecektin?', 'Je zou toch om vijf uur komen?', [
        ['Haklısın, çok özür dilerim. Metro yarım saat durdu!', 'Je hebt gelijk, het spijt me echt. De metro stond een half uur stil!'],
        ['Biliyorum, biliyorum… Ama sana çiçek aldım!', 'Ik weet het, ik weet het… Maar ik heb bloemen voor je gekocht!'],
        ['Beşte geldim zaten.', '✗ Je bent juist te laat. Bied je excuses aan.']]],
      ['Bahane bulmakta üstüne yok!', 'Niemand is beter in excuses verzinnen dan jij!', [
        ['Sen de geçen hafta bir saat geç kalmıştın ama!', 'Maar jij was vorige week een uur te laat!'],
        ['Bu sefer bahane değil, gerçek!', 'Deze keer is het geen excuus, het is echt!'],
        ['Teşekkür ederim!', '✗ Het is geen compliment; ze plaagt je.']]],
      ['Tamam, bu seferlik affettim.', 'Oké, voor deze keer vergeven.', [
        ['O zaman kahveler benden!', 'Dan trakteer ik op koffie!'],
        ['Söz, bir daha olmayacak.', 'Beloofd, het gebeurt niet meer.'],
        ['O zaman kahveler senden!', 'Grappig, maar jij was te laat, dus trakteer jij.']]]
    ], end: ['İşte bu! Hadi gidelim.', 'Zo mag ik het horen! Kom, we gaan.'] },

    'tr-c2-01': { who: 'Tarık', turns: [
      ['Nasıl başlayacaksın?', 'Hoe ga je beginnen?', [
        ['«Sayın konuklar, değerli çalışma arkadaşlarım…»', '«Geachte gasten, gewaardeerde collega’s…»'],
        ['«Bugün burada, otuz yılı geride bırakan bir dostu uğurlamak için toplandık.»', '«Vandaag zijn we hier om een vriend uit te zwaaien die dertig jaar achter zich laat.»'],
        ['«Selam millet, naber?»', '✗ Veel te informeel voor een afscheidsspeech.']]],
      ['Biraz resmî oldu. Daha sıcak yapalım.', 'Wat formeel. Laten we het warmer maken.', [
        ['«Sevgili Ahmet Abi, sensiz bu ofis eskisi gibi olmayacak.»', '«Lieve Ahmet Abi, zonder jou wordt dit kantoor nooit meer hetzelfde.»'],
        ['«Hepimizin ilk günden beri yanında olan bir dost…»', '«Een vriend die vanaf de eerste dag aan ons aller zijde stond…»'],
        ['«Ahmet, git artık, yeter.»', '✗ Dat klinkt alsof je blij bent dat hij gaat.']]],
      ['Nasıl bitireceksin?', 'Hoe ga je afsluiten?', [
        ['«Yeni hayatında sağlık ve mutluluk diliyoruz.»', '«We wensen je gezondheid en geluk in je nieuwe leven.»'],
        ['«Yolun açık olsun, kapımız sana her zaman açık.»', '«Een goede reis, onze deur staat altijd voor je open.»'],
        ['«Başın sağ olsun.»', '✗ Dat is een condoleance, geen afscheidswens.']]]
    ], end: ['Mükemmel. Gözler yaşaracak!', 'Perfect. Er zullen tranen vloeien!'] },

    'tr-c2-02': { who: 'pazarcı teyze', turns: [
      ['Napıyon gari? Nerelisin sen?', 'Wat doe je, hè? Waar kom jij vandaan?', [
        ['Hollandalıyım teyzeciğim. «Gari» ne demek?', 'Ik kom uit Nederland, tante. Wat betekent «gari»?'],
        ['Hollanda’dan geldim. «Napıyon» ne demek, «ne yapıyorsun» mu?', 'Ik kom uit Nederland. Betekent «napıyon» «ne yapıyorsun»?'],
        ['Anlamadım, Türkçe konuşun lütfen.', 'Begrijpelijk, maar ze spreekt gewoon Turks met een streekaccent. Vraag vriendelijk naar het woord.']]],
      ['«Gari» bizde «artık, işte» demek. Ege ağzı bu!', '«Gari» betekent bij ons «nu, nou». Dit is Egeïsch dialect!', [
        ['İstanbul’da hiç duymadım, çok tatlı!', 'In İstanbul heb ik het nooit gehoord, wat schattig!'],
        ['Karadeniz’de «da» diyorlardı, burada «gari».', 'Aan de Zwarte Zee zeiden ze «da», hier «gari».'],
        ['Yani «gari» kötü bir kelime mi?', '✗ Nee, het is een onschuldig vulwoord.']]],
      ['Al bakayım şu domatesi, bal gibi!', 'Neem deze tomaat eens, zoet als honing!', [
        ['Bir kilo alayım teyze, eline sağlık.', 'Ik neem een kilo, tante, dank u.'],
        ['Vay, gerçekten bal gibi! Bir kilo da biber.', 'Wauw, echt zoet als honing! En een kilo paprika.'],
        ['Bal mı? Domates istiyorum, bal değil.', '✗ «Bal gibi» betekent «heel zoet, heerlijk».']]]
    ], end: ['Afiyet olsun gari, yine gel!', 'Eet smakelijk, kom terug, hè!'] },

    'tr-c2-03': { who: 'Defne', turns: [
      ['«Gelin tanış olalım, işi kolay kılalım.» Ne hissettirdi?', '«Kom, laten we kennismaken en het werk makkelijk maken.» Wat voelde je?', [
        ['Sıcak ve davetkâr; insanları bir araya çağırıyor.', 'Warm en uitnodigend; het roept mensen samen.'],
        ['Çok sade ama derin.', 'Heel eenvoudig, maar diep.'],
        ['Hiçbir şey anlamadım.', 'Eerlijk, maar probeer iets te zeggen over het gevoel.']]],
      ['«Kılalım» ne demek, biliyor musun?', 'Weet je wat «kılalım» betekent?', [
        ['«Yapalım» gibi, eski bir fiil.', 'Zoals «yapalım», een oud werkwoord.'],
        ['«Kolay kılmak», «kolaylaştırmak» demek herhalde.', '«Kolay kılmak» betekent vermoedelijk «makkelijker maken».'],
        ['«Kılmak» «kesmek» demek.', '✗ «Kılmak» = maken, doen (vgl. «namaz kılmak»).']]],
      ['Hadi, biz de bir dörtlük yazalım!', 'Kom, laten wij ook een kwatrijn schrijven!', [
        ['«Çay demlenir, gönül dinlenir.»', '«De thee trekt, het hart rust.»'],
        ['«Dil öğrenen, yol bulur; yol bulan, dost bulur.»', '«Wie een taal leert, vindt een weg; wie een weg vindt, vindt een vriend.»'],
        ['«Ben çay içtim, sonra gittim.»', '✗ Dat is een gewone zin, geen poëzie.']]]
    ], end: ['Yunus Emre duysa gurur duyardı!', 'Yunus Emre zou trots zijn!'] },

    'tr-c2-04': { who: 'İdris', turns: [
      ['Temel denize maya çalmış. Sormuşlar: «Ne yapıyorsun?» «Ya tutarsa!» demiş.', 'Temel deed gist in de zee. Ze vroegen: «Wat doe je?» Hij zei: «En als het nou pakt!»', [
        ['Haha! «Tutmak» hem yoğurt olmak hem de başarılı olmak demek!', 'Haha! «Tutmak» betekent zowel yoghurt worden als slagen!'],
        ['Yani denizi yoğurt yapmaya çalışmış, çok iyi!', 'Hij probeerde dus van de zee yoghurt te maken, geweldig!'],
        ['Temel kim? Gerçek bir insan mı?', '✗ Temel is het vaste typetje uit de Zwarte Zee-moppen.']]],
      ['Hadi, sen de bir fıkra anlat!', 'Kom, vertel jij ook een mop!', [
        ['Bir gün Nasreddin Hoca eşeğine ters binmiş…', 'Op een dag ging Nasreddin Hoca achterstevoren op zijn ezel zitten…'],
        ['Hollandalı biri Türkiye’ye gelmiş, «Çay?» demişler, «Biraz» demiş, on bardak içmiş!', 'Een Nederlander kwam naar Turkije, ze vroegen «Thee?», hij zei «een beetje» en dronk tien glazen!'],
        ['Bir gün Nasreddin Hoca eşeğine ters bindi.', 'Begrijpelijk, maar Turkse moppen vertel je met «-miş»: «binmiş».']]],
      ['Haha! Sen tam Karadenizli oldun!', 'Haha! Jij bent een echte Zwarte Zee-bewoner geworden!', [
        ['Daha hamsi yemedim ama!', 'Maar ik heb nog geen ansjovis gegeten!'],
        ['Ula, sağ ol!', 'Hé, dank je!'],
        ['Hayır, ben Hollandalıyım.', 'Klopt, maar het is een compliment. Speel mee!']]]
    ], end: ['Hadi bir çay daha, hamsiyi de ısmarlarım!', 'Nog een thee, en ik trakteer op ansjovis!'] },

    'tr-c2-05': { who: 'Mert', turns: [
      ['Kanka, dünkü konser efsaneydi ya!', 'Maat, het concert van gisteren was legendarisch!', [
        ['Aynen, kafayı yedim resmen!', 'Precies, ik ging helemaal uit mijn dak!'],
        ['Cidden mi? Ben kaçırdım, çok yazık.', 'Echt? Ik heb het gemist, wat jammer.'],
        ['Evet, konser çok güzeldi, efendim.', 'Correct, maar te formeel tussen studievrienden.']]],
      ['Bu arada Selin’le aram bozuk, takma kafana ama.', 'Trouwens, Selin en ik hebben ruzie, maar zit er niet mee.', [
        ['«Takma kafana» ne demek? «Dert etme» mi?', 'Wat betekent «takma kafana»? «Maak je geen zorgen»?'],
        ['Yine mi? Boş ver, geçer.', 'Alweer? Laat maar, het gaat over.'],
        ['Kafana bir şey mi takacağım? Şapka mı?', '✗ «Kafaya takmak» = ergens mee zitten.']]],
      ['Aynen öyle. Sen ne diyorsun, barışayım mı?', 'Precies. Wat zeg jij, zal ik het goedmaken?', [
        ['Bence yaz ona, uzatma.', 'Volgens mij moet je haar schrijven, laat het niet slepen.'],
        ['Kesin barış, ikiniz çok tatlısınız.', 'Maak het zeker goed, jullie zijn zo leuk samen.'],
        ['Bence beklemen gerekmektedir.', 'Grammaticaal correct, maar «gerekmektedir» is schrijftaal, niet voor onder vrienden.']]]
    ], end: ['Tamam kanka, yazıyorum hemen.', 'Oké maat, ik schrijf haar meteen.'] },

    'tr-c2-06': { who: 'Ayla', turns: [
      ['«Muhterem efendim, mektubunuzu aldım.» Ne demek?', '«Muhterem efendim, mektubunuzu aldım.» Wat betekent dat?', [
        ['«Saygıdeğer beyefendi, mektubunuzu aldım.»', '«Geachte heer, ik heb uw brief ontvangen.»'],
        ['«Muhterem» bugün «sayın» ya da «saygıdeğer» olur.', '«Muhterem» wordt vandaag «sayın» of «saygıdeğer».'],
        ['«Muhterem» bir isim, adamın adı.', '✗ Het is een aanspreekvorm (geacht), geen naam.']]],
      ['«Ahvaliniz nasıldır?»', '«Ahvaliniz nasıldır?»', [
        ['«Durumunuz nasıl?» yani «Nasılsınız?»', '«Hoe is uw toestand?», dus «Hoe gaat het?»'],
        ['«Ahval», «hâl»in çoğulu, Arapçadan.', '«Ahval» is het meervoud van «hâl», uit het Arabisch.'],
        ['«Ahval» bir şehir adı.', '✗ «Ahval» = toestand, omstandigheden.']]],
      ['Son satır: «Hürmetlerimi takdim ederim.»', 'Laatste regel: «Hürmetlerimi takdim ederim.»', [
        ['«Saygılarımı sunarım.»', '«Met de meeste hoogachting.»'],
        ['Bugünkü mektuplarda «Saygılarımla» yazardık.', 'In brieven van nu zouden we «Saygılarımla» schrijven.'],
        ['«Hediyemi veriyorum.»', '✗ «Takdim etmek» betekent hier aanbieden, maar het gaat om respect, geen cadeau.']]]
    ], end: ['Harika! Büyük dedem gurur duyardı.', 'Geweldig! Mijn overgrootvader zou trots zijn.'] },

    'tr-c2-07': { who: 'Hayriye Teyze', turns: [
      ['Torunum oldu dün!', 'Ik heb gisteren een kleinkind gekregen!', [
        ['Allah analı babalı büyütsün!', 'Moge het opgroeien met moeder en vader! (vaste geboortewens)'],
        ['Hayırlı olsun teyzeciğim, maşallah!', 'Gefeliciteerd, tante!'],
        ['Başınız sağ olsun.', '✗ Dat is een condoleance. Bij een geboorte: «Allah analı babalı büyütsün».']]],
      ['Al bir dilim daha baklava!', 'Neem nog een stuk baklava!', [
        ['Çok teşekkürler ama gerçekten doydum.', 'Heel erg bedankt, maar ik zit echt vol.'],
        ['Gönül ister ama midem almıyor, ellerinize sağlık!', 'Mijn hart wil wel, maar mijn maag niet; heerlijk gemaakt!'],
        ['Hayır, sevmiyorum.', 'Eerlijk, maar heel kwetsend voor een gastvrouw in Gaziantep.']]],
      ['«Gönül ne kahve ister ne kahvehane, gönül sohbet ister.» Kalsana biraz!', '«Het hart wil geen koffie of koffiehuis, het wil gezelschap.» Blijf nog even!', [
        ['Peki teyzeciğim, bir kahve içerim o zaman.', 'Goed tante, dan drink ik een koffie.'],
        ['Sizin sohbetinize doyum olmaz!', 'Van uw gezelschap krijg je nooit genoeg!'],
        ['Kahve istemiyorum, kahvehaneye gidiyorum.', '✗ Het spreekwoord betekent: het gaat om het gezelschap. Blijf dus.']]]
    ], end: ['Gözümün nuru, otur bakalım!', 'Mijn lieve kind, ga zitten!'] },

    'tr-c2-08': { who: 'Yusuf', turns: [
      ['Bu cümlenin öznesi nerede, buldun mu?', 'Heb je het onderwerp van deze zin gevonden?', [
        ['Sanırım en sonda, fiilden hemen önce.', 'Ik denk helemaal aan het eind, vlak voor het werkwoord.'],
        ['Araya giren ortaçlar yüzünden kayboldum, ama «adam» özne galiba.', 'Ik raakte de weg kwijt door de deelwoorden ertussen, maar «adam» is het onderwerp, denk ik.'],
        ['Özne ilk kelime olmalı.', '✗ In lange Turkse zinnen staat het onderwerp vaak ver van het begin.']]],
      ['«Bırakın yardım etmeyi, selam bile vermedi.» Ne demek?', 'Wat betekent «Bırakın yardım etmeyi, selam bile vermedi»?', [
        ['«Laat staan helpen, hij groette niet eens.»', '«Laat staan helpen, hij groette niet eens.»'],
        ['«Bırakın … -i» = «laat staan».', '«Bırakın … -i» betekent «laat staan».'],
        ['«Yardım etmeyi bırakın» = «stop met helpen».', '✗ Hier is het een vaste constructie: «laat staan».']]],
      ['Tanpınar neden bu kadar uzun cümle kurar?', 'Waarom maakt Tanpınar zulke lange zinnen?', [
        ['Zamanın akışını ve hatırlamayı hissettirmek için.', 'Om de stroom van de tijd en het herinneren voelbaar te maken.'],
        ['Okuru düşüncenin içinde dolaştırmak için.', 'Om de lezer door de gedachte te laten dwalen.'],
        ['Çünkü nokta koymayı unutmuş.', 'Grappig, maar het is een bewuste stijlkeuze.']]]
    ], end: ['Sen artık Tanpınar okuru oldun!', 'Jij bent nu een echte Tanpınar-lezer!'] },

    'tr-c2-09': { who: 'Barış', turns: [
      ['Gooool! Sen de bağır!', 'Goaaal! Schreeuw jij ook!', [
        ['Gooool! Helal olsun!', 'Goaaal! Bravo!'],
        ['Yaşasın! Ne gol ama!', 'Hoera! Wat een goal!'],
        ['Sakin ol, sadece bir gol.', 'Kan, maar je kijkt mee met een derby. Leef mee!']]],
      ['Kop: «Bakandan flaş açıklama!» Uzun yaz.', 'Kop: «Bakandan flaş açıklama!» Schrijf het voluit.', [
        ['«Bakan, beklenmedik ve önemli bir açıklama yaptı.»', '«De minister heeft een onverwachte, belangrijke verklaring afgelegd.»'],
        ['«Bakan şaşırtıcı bir açıklamada bulundu.»', '«De minister deed een verrassende verklaring.»'],
        ['«Bakan flaş oldu.»', '✗ «Flaş» betekent hier «opvallend, verrassend» en hoort bij de verklaring.']]],
      ['Şimdi sen bir kop uydur!', 'Verzin nu zelf een kop!', [
        ['«Derbide nefes kesen gece!»', '«Adembenemende avond in de derby!»'],
        ['«Son dakikada gelen zafer!»', '«Overwinning in de laatste minuut!»'],
        ['«Bugün bir maç vardı ve bitti.»', 'Klopt, maar geen krantenkop. Koppen zijn kort en pakkend.']]]
    ], end: ['Gazeteci olmalısın, abi!', 'Jij zou journalist moeten worden!'] },

    'tr-c2-10': { who: 'Zeynep Hoca', turns: [
      ['Müdüre «yarın gelemem» de.', 'Zeg tegen de directeur: «ik kan morgen niet komen».', [
        ['«Efendim, yarın maalesef işe gelemeyeceğim.»', '«Meneer, morgen kan ik helaas niet komen.»'],
        ['«Yarın gelemeyeceğimi bildirmek isterim.»', '«Ik wil graag laten weten dat ik morgen niet kan komen.»'],
        ['«Kanka, yarın yokum.»', '✗ Veel te informeel tegen een directeur.']]],
      ['Şimdi aynı şeyi en yakın arkadaşına.', 'Nu hetzelfde tegen je beste vriend.', [
        ['«Yarın gelemem ya, kusura bakma.»', '«Morgen lukt niet, sorry hoor.»'],
        ['«Yarın olmuyor kanka.»', '«Morgen gaat niet, maat.»'],
        ['«Yarın gelemeyeceğimi bildirmek isterim.»', '✗ Veel te stijf tegen je beste vriend.']]],
      ['Son soru: «Kadın sinirli» Hollandacada ne demek değil?', 'Laatste vraag: wat betekent «Kadın sinirli» níet in het Nederlands?', [
        ['«Zenuwachtig» değil, «boos» demek.', 'Niet «zenuwachtig», het betekent «boos».'],
        ['«Sinirli» = boos, geprikkeld; zenuwachtig «gergin» olur.', '«Sinirli» = boos, geprikkeld; zenuwachtig is «gergin».'],
        ['«Sinirli» = zenuwachtig.', '✗ Valse vriend: «sinirli» betekent boos/geïrriteerd.']]]
    ], end: ['Tebrikler, artık her kapıyı açabilirsin!', 'Gefeliciteerd, nu kun je elke deur openen!'] }
  });
})(window.SPT);
