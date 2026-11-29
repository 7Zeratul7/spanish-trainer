/* 🎭 Cultuurmomenten — Nederlands → Turks (tr-nl), A1–B1. Korte Turkse teksten over de cultuur van Turkije. Zie S.addCultura in js/curriculum.js. */
(function (S) {
  'use strict';
  if (!S.isCourse || !S.isCourse('tr-nl')) return;
  const C = S.addCultura;

  /* ───────── A1 ───────── */
  C('tr-a1-01', { t: 'Hoş geldin! Hoş bulduk!', place: 'İstanbul 🇹🇷', icon: '🤗',
    p: [['Bir eve gidiyorsun. Ev sahibi kapıda: “Hoş geldin!”', 'Je gaat naar iemands huis. De gastheer staat in de deur: «Welkom!»'],
      ['Sen de “Hoş bulduk!” diyorsun.', 'Jij zegt dan «Hoş bulduk!».'],
      ['Bu çok önemli. Herkes bunu söylüyor.', 'Dit is heel belangrijk. Iedereen zegt het.']],
    nl: `<p>Op <i>Hoş geldin</i> (welkom, letterlijk «fijn dat je gekomen bent») antwoord je altijd <b>Hoş bulduk</b> («fijn dat we jullie aantreffen»). Het is een vast paar, net als <i>Kolay gelsin</i> (succes met je werk) en <i>Sağ ol</i> (dank je).</p>
<p>Tegen meerdere mensen of beleefd zeg je <i>Hoş geldiniz</i>. Het antwoord blijft <i>Hoş bulduk</i>.</p>`,
    q: [{ t: 'mc', q: '“Hoş geldin!” Ne diyorsun?', o: ['Hoş bulduk!', 'Güle güle!', 'İyi geceler!'] }] });

  C('tr-a1-02', { t: 'Yedi bölge', place: 'Türkiye 🇹🇷', icon: '🗺️',
    p: [['Türkiye büyük bir ülke. Türkiye’de yedi bölge var.', 'Turkije is een groot land. In Turkije zijn er zeven regio’s.'],
      ['Karadeniz’de çok yağmur var. Ege’de zeytin var. Doğu Anadolu’da dağlar var.', 'Aan de Zwarte Zee regent het veel. In de Egeïsche regio zijn er olijven. In Oost-Anatolië zijn er bergen.'],
      ['Türkler sık sık soruyor: “Nerelisin?”', 'Turken vragen vaak: «Waar kom je vandaan?»']],
    nl: `<p>De zeven regio’s zijn: <b>Marmara, Ege, Akdeniz, Karadeniz, İç Anadolu, Doğu Anadolu en Güneydoğu Anadolu</b>. Elke regio heeft eigen gerechten, muziek en een eigen accent.</p>
<p>Met <i>Nerelisin?</i> bedoelen Turken vaak: uit welke stad komt je familie oorspronkelijk? Ook iemand die in İstanbul geboren is, zegt dan bijvoorbeeld <i>Aslen Trabzonluyum</i> (van oorsprong kom ik uit Trabzon).</p>`,
    q: [{ t: 'mc', q: 'Türkiye’de kaç bölge var?', o: ['Yedi', 'Üç', 'On'] }] });

  C('tr-a1-03', { t: 'Ayakkabılar kapıda', place: 'Ankara 🇹🇷', icon: '🥿',
    p: [['Türkiye’de evde ayakkabı giyilmez. Ayakkabılar kapıda kalıyor.', 'In Turkije draag je in huis geen schoenen. De schoenen blijven bij de deur.'],
      ['Ev sahibi sana terlik veriyor.', 'De gastheer geeft je pantoffels.'],
      ['Evde annem, babam, kardeşim ve ben terlik giyiyoruz.', 'Thuis dragen mijn moeder, mijn vader, mijn broer of zus en ik pantoffels.']],
    nl: `<p>Schoenen uitdoen is een teken van <b>netheid en respect</b>: in Turkse huizen liggen tapijten en vaak wordt er op de grond gebeden of gezeten. Bij de deur staat meestal een schoenenkast (<i>ayakkabılık</i>) en een rij gastenpantoffels.</p>
<p>📌 <i>Evde ayakkabı giyilmez</i> («in huis worden geen schoenen gedragen») is een passieve vorm die je pas bij B1 leert. Turken gebruiken die onpersoonlijke vorm graag voor huisregels; onthoud hem hier gewoon als vaste zin.</p>`,
    q: [{ t: 'mc', q: 'Ev sahibi sana ne veriyor?', o: ['Terlik', 'Ayakkabı', 'Çay'] }] });

  C('tr-a1-04', { t: 'Saat Kulesi', place: 'İzmir 🇹🇷', icon: '🕰️',
    p: [['İzmir’de, Konak Meydanı’nda, güzel bir saat kulesi var.', 'In İzmir, op het Konakplein, staat een mooie klokkentoren.'],
      ['Kule çok eski. Yaşı yüz yirmi beş.', 'De toren is heel oud. Hij is honderdvijfentwintig jaar oud.'],
      ['İnsanlar kulenin önünde buluşuyor: “Saat beşte Saat Kulesi’nde!”', 'Mensen spreken af voor de toren: «Om vijf uur bij de Klokkentoren!»']],
    nl: `<p>De klokkentoren van İzmir werd in <b>1901</b> gebouwd, voor het 25-jarig jubileum van sultan Abdülhamit II. De klok was een cadeau van de Duitse keizer Wilhelm II. Hij is het symbool van de stad.</p>
<p>Klokkijken: <i>saat beş</i> (vijf uur), <i>saat beşte</i> (om vijf uur), <i>beşi çeyrek geçiyor</i> (kwart over vijf).</p>`,
    q: [{ t: 'mc', q: 'İnsanlar nerede buluşuyor?', o: ['Saat Kulesi’nin önünde', 'Evde', 'Okulda'] }] });

  C('tr-a1-05', { t: 'Simit ve çay', place: 'İstanbul 🇹🇷', icon: '🥯',
    p: [['Sabah İstanbul’da her yerde simitçi var.', '’s Ochtends zijn er overal in İstanbul simitverkopers.'],
      ['Simit yuvarlak bir ekmek. Üstünde susam var.', 'Een simit is een rond brood. Er zit sesam op.'],
      ['Bir simit ve bir çay, lütfen! Çok ucuz ve çok lezzetli.', 'Een simit en een thee, alstublieft! Heel goedkoop en heel lekker.']],
    nl: `<p>De <b>simit</b> wordt voor het bakken in druivenstroop (<i>pekmez</i>) gedoopt en dan in sesam gerold. Verkopers dragen ze op een dienblad op hun hoofd of verkopen ze vanuit rode karretjes.</p>
<p>Op de veerboot gooien mensen stukjes simit naar de meeuwen. Een simit met <i>beyaz peynir</i> (witte kaas) en thee is het snelste ontbijt van İstanbul.</p>`,
    q: [{ t: 'mc', q: 'Simitin üstünde ne var?', o: ['Susam', 'Şeker', 'Peynir'] }] });

  C('tr-a1-06', { t: 'Pazar kahvaltısı', place: 'İstanbul 🇹🇷', icon: '🍳',
    p: [['Hafta içi ailem hızlı kahvaltı yapıyor.', 'Door de week ontbijt mijn familie snel.'],
      ['Ama pazar günü uzun bir kahvaltı yapıyoruz: peynir, zeytin, domates, salatalık, bal, yumurta ve çok çay!', 'Maar op zondag houden we een lang ontbijt: kaas, olijven, tomaten, komkommer, honing, eieren en veel thee!'],
      ['Kahvaltı iki saat sürüyor.', 'Het ontbijt duurt twee uur.']],
    nl: `<p>Het Turkse woord <b>kahvaltı</b> betekent letterlijk «vóór de koffie» (<i>kahve altı</i>): je ontbijt eerst, de koffie komt daarna. Tijdens het ontbijt drink je thee.</p>
<p>In het weekend gaan veel mensen uit ontbijten; een <i>serpme kahvaltı</i> is een ontbijt met tientallen schaaltjes op tafel. Een bekend gerecht is <i>menemen</i>: eieren met tomaat en paprika.</p>`,
    q: [{ t: 'mc', q: 'Pazar günü kahvaltı ne kadar sürüyor?', o: ['İki saat', 'On dakika', 'Bütün gün'] }] });

  C('tr-a1-07', { t: 'Kapalıçarşı', place: 'İstanbul 🇹🇷', icon: '🏮',
    p: [['Kapalıçarşı İstanbul’da, Beyazıt’ta.', 'De Grote Bazaar ligt in İstanbul, in Beyazıt.'],
      ['Çarşıda dört bin dükkân var: halı, altın, lamba ve baharat.', 'In de bazaar zijn vierduizend winkels: tapijten, goud, lampen en specerijen.'],
      ['Çarşıdan çıkıyorum ve Mısır Çarşısı’na gidiyorum.', 'Ik ga de bazaar uit en ga naar de Egyptische Bazaar.']],
    nl: `<p>De Kapalıçarşı («overdekte markt») is een van de <b>oudste en grootste overdekte markten</b> ter wereld; de bouw begon in de 15e eeuw. Er werken duizenden mensen en elke dag komen er tienduizenden bezoekers.</p>
<p>In de <i>Mısır Çarşısı</i> (Egyptische Bazaar) koop je specerijen en lokum. Let op de naamvallen: <i>çarşı<b>da</b></i> (in), <i>çarşı<b>dan</b></i> (uit), <i>Çarşısı’<b>na</b></i> (naar).</p>`,
    q: [{ t: 'mc', q: 'Kapalıçarşı’da kaç dükkân var?', o: ['Dört bin', 'Dört', 'Kırk'] }] });

  C('tr-a1-08', { t: 'Lokum', place: 'İstanbul 🇹🇷', icon: '🍬',
    p: [['— Merhaba, bu lokum ne kadar?', '— Hallo, hoeveel kost deze lokum?'],
      ['— Bu güllü lokum, kilosu üç yüz lira. Bu da fıstıklı, kilosu dört yüz lira.', '— Dit is rozenlokum, driehonderd lira per kilo. En dit is met pistache, vierhonderd lira per kilo.'],
      ['— Yarım kilo güllü lokum, lütfen. Bir tane deneyebilir miyim?', '— Een halve kilo rozenlokum, alstublieft. Mag ik er een proeven?']],
    nl: `<p>Lokum (Turks fruit) bestaat al eeuwen. De bekendste winkel, <b>Hacı Bekir</b>, opende in 1777 in İstanbul en bestaat nog steeds. In de winkels mag je bijna altijd proeven.</p>
<p>Lokum wordt vaak bij de koffie geserveerd en is een gewoon cadeau als je op bezoek gaat. De prijzen in de tekst zijn een voorbeeld: door de inflatie veranderen prijzen in Turkije snel.</p>`,
    q: [{ t: 'mc', q: 'Müşteri ne kadar lokum istiyor?', o: ['Yarım kilo', 'Beş kilo', 'Bir tane'] }] });

  C('tr-a1-09', { t: 'Dün hamama gittim', place: 'Ankara 🇹🇷', icon: '♨️',
    p: [['Dün arkadaşımla hamama gittim.', 'Gisteren ben ik met mijn vriend naar de hamam gegaan.'],
      ['Önce sıcak mermerin üstünde yattık. Sonra tellak beni keseyle yıkadı.', 'Eerst lagen we op de warme marmeren steen. Daarna waste de badmeester me met een ruw washandje.'],
      ['Hamamdan sonra çay içtik. Çok rahatladım!', 'Na de hamam dronken we thee. Ik was helemaal ontspannen!']],
    nl: `<p>De <b>hamam</b> is een Turks badhuis met een grote verwarmde marmeren steen in het midden (<i>göbek taşı</i>). De <i>tellak</i> (voor vrouwen de <i>natır</i>) schrobt je met de <i>kese</i> en zeept je in met veel schuim.</p>
<p>Vrouwen en mannen gaan apart, in een eigen deel of op andere uren. Vroeger was de hamam een sociale plek: vrouwen gingen er bijvoorbeeld voor de bruiloft samen heen.</p>`,
    q: [{ t: 'mc', q: 'Hamamdan sonra ne yaptılar?', o: ['Çay içtiler', 'Futbol oynadılar', 'Uyudular'] }] });

  C('tr-a1-10', { t: 'Hıdrellez', place: 'Edirne 🇹🇷', icon: '🌹',
    p: [['Yarın 6 Mayıs, Hıdrellez. Bahar geliyor!', 'Morgen is het 6 mei, Hıdrellez. De lente komt eraan!'],
      ['Bu akşam bir kâğıda dilek yazacağız. Sonra kâğıdı bir gül ağacına asacağız.', 'Vanavond gaan we een wens op een papiertje schrijven. Daarna gaan we het papiertje in een rozenstruik hangen.'],
      ['Yarın sabah dilekler gerçek olacak. İnşallah!', 'Morgenochtend gaan de wensen in vervulling. Hopelijk!']],
    nl: `<p>Hıdrellez is een oud <b>lentefeest</b> in de nacht van 5 op 6 mei. Volgens de legende ontmoeten de profeten Hızır en İlyas elkaar dan op aarde. In Edirne en op de Balkan wordt het groot gevierd, met muziek en dans.</p>
<p>Sinds 2017 staat Hıdrellez op de UNESCO-lijst, samen met Noord-Macedonië. Grammatica: <i>yazacağız, asacağız, olacak</i> (toekomende tijd).</p>`,
    q: [{ t: 'mc', q: 'Dilekleri nereye asacaklar?', o: ['Bir gül ağacına', 'Kapıya', 'Denize'] }] });

  /* ───────── A2 ───────── */
  C('tr-a2-01', { t: 'Bayramda el öpmek', place: 'Bursa 🇹🇷', icon: '🤲',
    p: [['Bayram sabahı herkes yeni kıyafetler giyer ve büyüklerini ziyaret eder.', 'Op de ochtend van het suikerfeest trekt iedereen nieuwe kleren aan en bezoekt de ouderen in de familie.'],
      ['Çocuklar büyüklerin elini öper ve sonra alnına koyar. Bu saygı demektir.', 'Kinderen kussen de hand van de ouderen en leggen die daarna tegen hun voorhoofd. Dat betekent respect.'],
      ['Büyükler de çocuklara harçlık ya da şeker verir. Çocuklar bu yüzden bayramı çok sever!', 'De ouderen geven de kinderen dan zakgeld of snoep. Daarom houden kinderen zo van het feest!']],
    nl: `<p>Er zijn twee grote feesten: het <b>Ramazan Bayramı</b> (ook Şeker Bayramı, «suikerfeest») na de vastenmaand, en het <b>Kurban Bayramı</b> (offerfeest). Ook niet-gelovige families zoeken dan vaak de grootouders op.</p>
<p>Wat altijd gebeurt, zeg je met de brede tijd (<i>geniş zaman</i>): <i>giyer, ziyaret eder, öper, koyar, verir, sever</i>.</p>`,
    q: [{ t: 'mc', q: 'Çocuklar büyüklerin elini öptükten sonra ne yapar?', o: ['Alnına koyar', 'Yıkar', 'Hiçbir şey yapmaz'] }] });

  C('tr-a2-02', { t: 'Kolonya', place: 'Bursa 🇹🇷', icon: '🍋',
    p: [['Bir Türk evine misafir olduğunda, ev sahibi ellerine kolonya döker.', 'Als je bij een Turks gezin op bezoek bent, giet de gastheer eau de cologne over je handen.'],
      ['En sevilen koku limondur. Kolonya elleri temizler ve ferahlatır.', 'De favoriete geur is citroen. Cologne maakt je handen schoon en verfrist.'],
      ['Sonra çay ve kurabiye gelir. “Bir çay daha içer misin?” diye sorarlar. Hayır demek zordur!', 'Daarna komen thee en koekjes. Ze vragen: «Wil je nog een thee?» Nee zeggen is moeilijk!']],
    nl: `<p>Kolonya hoort bij de Turkse <b>gastvrijheid</b>: je krijgt het bij binnenkomst, na het eten, in de bus op lange reizen en in het ziekenhuis. Tijdens de coronapandemie werd kolonya, met veel alcohol, in Turkije een populair desinfectiemiddel.</p>
<p>Wil je echt geen thee meer? Leg je theelepeltje dwars over je glas: dat betekent beleefd «nee, dank je».</p>`,
    q: [{ t: 'mc', q: 'En sevilen kolonya kokusu nedir?', o: ['Limon', 'Gül', 'Kahve'] }] });

  C('tr-a2-03', { t: 'Karagöz ile Hacivat', place: 'Bursa 🇹🇷', icon: '🎭',
    p: [['Karagöz ile Hacivat, Türk gölge oyununun iki kahramanıdır.', 'Karagöz en Hacivat zijn de twee helden van het Turkse schimmenspel.'],
      ['Hacivat çok kitap okumuş ve süslü konuşur. Karagöz onu hiç anlayamaz ve her şeyi yanlış anlar.', 'Hacivat heeft veel boeken gelezen en praat deftig. Karagöz kan hem nooit begrijpen en begrijpt alles verkeerd.'],
      ['Ben de bir gölge oyunu oynatmayı denedim, ama iki elle iki kukla oynatamadım!', 'Ik heb ook geprobeerd een schimmenspel te spelen, maar ik kon met twee handen geen twee poppen bewegen!']],
    nl: `<p>Volgens de legende waren Karagöz en Hacivat twee <b>bouwvakkers in Bursa</b> in de 14e eeuw die zo grappig waren dat niemand meer werkte. De figuren zijn gemaakt van gekleurd kamelenleer en worden achter een wit doek met licht bewogen.</p>
<p>Het schimmenspel staat sinds 2009 op de UNESCO-lijst. Je zag het vroeger vooral tijdens de avonden van de ramadan.</p>`,
    q: [{ t: 'mc', q: 'Karagöz, Hacivat’ı anlayabilir mi?', o: ['Hayır, hiç anlayamaz', 'Evet, her zaman anlar', 'Sadece sabahları anlar'] }] });

  C('tr-a2-04', { t: 'Pamukkale’nin sıcak suyu', place: 'Pamukkale 🇹🇷', icon: '♨️',
    p: [['Doktor bana “Sırtın ağrıyorsa, kaplıcaya gitmelisin” dedi.', 'De dokter zei tegen me: «Als je rugpijn hebt, moet je naar een warmwaterbron gaan.»'],
      ['Türkiye’de çok kaplıca var. En ünlüsü Pamukkale: beyaz taşların üstünden sıcak su akar.', 'Turkije heeft veel warmwaterbronnen. De beroemdste is Pamukkale: over witte stenen stroomt warm water.'],
      ['Ayakkabılarını çıkarman gerekiyor, çünkü taşlar çok hassas.', 'Je moet je schoenen uitdoen, want de stenen zijn heel kwetsbaar.']],
    nl: `<p><b>Pamukkale</b> betekent «katoenkasteel»: kalk uit het warme water vormt witte terrassen. Erboven ligt de Romeinse stad Hiërapolis, waar mensen al 2000 jaar geleden kwamen kuren. Sinds 1988 is het UNESCO-werelderfgoed.</p>
<p>Turken gaan graag naar een <i>kaplıca</i> (thermale bron) tegen reuma en rugpijn. Grammatica: <i>gitmelisin</i> (je moet), <i>çıkarman gerekiyor</i> (het is nodig dat je…).</p>`,
    q: [{ t: 'mc', q: 'Pamukkale’de neden ayakkabı çıkarman gerekiyor?', o: ['Taşlar çok hassas', 'Su çok soğuk', 'Ayakkabı pahalı'] }] });

  C('tr-a2-05', { t: 'Boş tabak geri verilmez', place: 'İzmir 🇹🇷', icon: '🍽️',
    p: [['Yeni bir eve taşındık. İlk gün komşumuz bize bir tabak börek getirdi.', 'We zijn naar een nieuw huis verhuisd. De eerste dag bracht onze buurvrouw ons een bord börek.'],
      ['Annem bana “Bu tabak komşunun. Boş geri vermeyiz” dedi.', 'Mijn moeder zei tegen me: «Dit bord is van de buurvrouw. We geven het niet leeg terug.»'],
      ['Ertesi gün tabağa kurabiye koyduk ve komşuya götürdük. Şimdi onun evi bizim evimiz gibi.', 'De volgende dag deden we koekjes op het bord en brachten het naar de buurvrouw. Nu is haar huis als ons eigen huis.']],
    nl: `<p>Een Turks spreekwoord zegt: <i>Komşu komşunun külüne muhtaçtır</i>, «een buur heeft zelfs de as van zijn buur nodig». <b>Komşuluk</b> (burenrelaties) is belangrijk: buren lenen suiker, passen op kinderen en komen op bezoek bij ziekte.</p>
<p>Een bord nooit leeg teruggeven geldt in heel Turkije. Bezit: <i>komşu<b>nun</b></i> (van de buurvrouw), <i>bizim evimiz</i> (ons huis).</p>`,
    q: [{ t: 'mc', q: 'Tabağa ne koydular?', o: ['Kurabiye', 'Hiçbir şey', 'Para'] }] });

  C('tr-a2-06', { t: 'Mevlana ve semazenler', place: 'Konya 🇹🇷', icon: '🌀',
    p: [['Mevlana Celaleddin Rumi büyük bir şairdi. 13. yüzyılda Konya’da yaşardı.', 'Mevlana Celaleddin Rumi was een groot dichter. Hij leefde in de 13e eeuw in Konya.'],
      ['Onun şiirleri sevgi ve hoşgörü hakkındaydı. Bugün bile bütün dünyada okunuyor.', 'Zijn gedichten gingen over liefde en verdraagzaamheid. Ook nu nog worden ze over de hele wereld gelezen.'],
      ['Semazenler beyaz elbiseleriyle dönerek dans ederler. Bir eli göğe, bir eli yere bakar.', 'De derwisjen draaien in witte kleding rond. Eén hand wijst naar de hemel, de andere naar de aarde.']],
    nl: `<p>Een beroemde regel van Rumi is <i>Gel, gel, ne olursan ol yine gel</i>: «Kom, kom, wie je ook bent, kom toch». Elk jaar in december herdenkt Konya zijn sterfdag met de <b>Şeb-i Arus</b>, de «huwelijksnacht» met God.</p>
<p>De ceremonie van de draaiende derwisjen (<i>sema</i>) staat op de UNESCO-lijst. Grammatica: <i>şairdi, yaşardı, hakkındaydı</i> (was, leefde vroeger).</p>`,
    q: [{ t: 'mc', q: 'Mevlana’nın şiirleri ne hakkındaydı?', o: ['Sevgi ve hoşgörü', 'Futbol', 'Para'] }] });

  C('tr-a2-07', { t: 'Kız Kulesi efsanesi', place: 'İstanbul 🇹🇷', icon: '🗼',
    p: [['Bir zamanlar bir padişahın çok güzel bir kızı vardı. Bir falcı “Kızın on sekiz yaşında bir yılan yüzünden ölecek” dedi.', 'Er was eens een sultan met een heel mooie dochter. Een waarzegger zei: «Je dochter zal op haar achttiende door een slang sterven.»'],
      ['Padişah korktu ve denizin ortasında bir kule yaptırdı. Kız orada yaşadı.', 'De sultan werd bang en liet midden in zee een toren bouwen. Het meisje woonde daar.'],
      ['On sekizinci doğum gününde biri ona bir sepet üzüm getirdi. Ama üzümlerin içinde bir yılan vardı…', 'Op haar achttiende verjaardag bracht iemand haar een mand druiven. Maar in de druiven zat een slang…']],
    nl: `<p>De <b>Kız Kulesi</b> («Meisjestoren») staat op een eilandje in de Bosporus, tegenover Üsküdar. Er bestaan meer legendes over, ook een Griekse over Hero en Leander. Nu is er een museum en een café.</p>
<p>Turken vertellen een verhaal met de verleden tijd <i>-di</i>: <i>vardı, dedi, korktu, yaptırdı, getirdi</i>. Wil je weten hoe het afloopt? Vraag het je docent: <i>Sonra ne oldu?</i></p>`,
    q: [{ t: 'mc', q: 'Padişah neden kule yaptırdı?', o: ['Kızını yılandan korumak için', 'Turistler için', 'Deniz manzarası için'] }] });

  C('tr-a2-08', { t: 'Efes', place: 'Selçuk 🇹🇷', icon: '🏛️',
    p: [['Efes antik kentine sabah erkenden gittik, çünkü öğleden sonra çok sıcak oluyor.', 'We gingen vroeg in de ochtend naar de antieke stad Efeze, want ’s middags wordt het heel heet.'],
      ['Celsus Kütüphanesi’ni gördükten sonra büyük tiyatroya çıktık. Tiyatroda yirmi beş bin kişi oturabiliyordu!', 'Nadat we de Bibliotheek van Celsus hadden gezien, klommen we naar het grote theater. In het theater konden vijfentwintigduizend mensen zitten!'],
      ['Efes’ten çıkar çıkmaz Şirince köyüne gittik ve meyve şarabı tattık.', 'Zodra we Efeze uit kwamen, gingen we naar het dorp Şirince en proefden we vruchtenwijn.']],
    nl: `<p>Efeze was een van de grootste steden van het <b>Romeinse Rijk</b>. De Tempel van Artemis bij Efeze was een van de zeven wereldwonderen; er staat nog één zuil. Sinds 2015 is Efeze UNESCO-werelderfgoed.</p>
<p>Het bergdorp <i>Şirince</i> was vroeger een Grieks dorp. Grammatica: <i>gördükten sonra</i> (nadat), <i>çıkar çıkmaz</i> (zodra).</p>`,
    q: [{ t: 'mc', q: 'Tiyatroda kaç kişi oturabiliyordu?', o: ['Yirmi beş bin', 'İki yüz', 'Bir milyon'] }] });

  C('tr-a2-09', { t: 'Bir fincan kahve', place: 'İstanbul 🇹🇷', icon: '☕',
    p: [['— Alo, Zeynep? Yarın boş musun? Bir kahve içelim mi?', '— Hallo, Zeynep? Ben je morgen vrij? Zullen we een koffie drinken?'],
      ['— Olur! Saat üçte Kadıköy’de buluşalım. Bir kahvenin kırk yıl hatırı vardır, değil mi?', '— Goed! Laten we om drie uur in Kadıköy afspreken. Een kop koffie wordt veertig jaar onthouden, toch?'],
      ['— Kesinlikle! Kahveden sonra fincanı kapatırız, ben senin falına bakarım.', '— Absoluut! Na de koffie keren we het kopje om, dan lees ik jouw toekomst.']],
    nl: `<p>Het spreekwoord <i>Bir fincan kahvenin kırk yıl hatırı vardır</i> betekent: wie je ooit iets aardigs heeft gedaan (al is het één kop koffie), vergeet je veertig jaar niet. Turkse koffie staat sinds 2013 op de UNESCO-lijst.</p>
<p>Na het drinken keer je het kopje om op het schoteltje; uit de koffieprut lees je de toekomst (<b>kahve falı</b>), meer voor de gezelligheid dan echt. Bij de koffie krijg je altijd een glas water.</p>`,
    q: [{ t: 'mc', q: 'Saat kaçta buluşacaklar?', o: ['Üçte', 'Sekizde', 'On ikide'] }] });

  C('tr-a2-10', { t: 'Antep baklavası', place: 'Gaziantep 🇹🇷', icon: '🍯',
    p: [['Gaziantep, baklavasıyla ünlüdür. Bence dünyanın en güzel baklavası orada yapılır.', 'Gaziantep is beroemd om zijn baklava. Volgens mij wordt de lekkerste baklava ter wereld daar gemaakt.'],
      ['Antep baklavası hem çok ince hem de çok çıtır. İçinde yeşil Antep fıstığı var.', 'Antep-baklava is zowel heel dun als heel knapperig. Er zit groene pistache uit Antep in.'],
      ['Bayramda baklavasız bir ev neredeyse yoktur. Hiç kimse “hayır, istemem” demez!', 'Met het feest is er bijna geen huis zonder baklava. Niemand zegt «nee, ik hoef niet»!']],
    nl: `<p>Gaziantep-baklava kreeg in <b>2013</b> als eerste Turkse product een beschermde geografische aanduiding van de Europese Unie. Een goede baklava heeft wel veertig flinterdunne lagen deeg (<i>yufka</i>). Gaziantep staat ook bij UNESCO als «gastronomiestad».</p>
<p>Grammatica: <i>hem … hem de</i> (zowel … als), <i>baklavasız</i> (zonder baklava), <i>hiç kimse … demez</i> (niemand zegt).</p>`,
    q: [{ t: 'mc', q: 'Antep baklavasının içinde ne var?', o: ['Antep fıstığı', 'Çikolata', 'Peynir'] }] });

  /* ───────── B1 ───────── */
  C('tr-b1-01', { t: 'Tombili', place: 'İstanbul 🇹🇷', icon: '🐈',
    p: [['Duydun mu? İstanbul’da Tombili diye ünlü bir kedi varmış.', 'Heb je het gehoord? In İstanbul schijnt een beroemde kat te hebben bestaan die Tombili heette.'],
      ['Ziverbey’de bir kaldırımda hep aynı şekilde otururmuş: bir koluyla yaslanıp insanlara bakarmış.', 'In Ziverbey zat hij altijd op dezelfde manier op de stoep: leunend op één poot keek hij naar de mensen.'],
      ['Tombili 2016’da ölmüş. Mahalleli o kadar üzülmüş ki onun heykelini yaptırmış.', 'Tombili stierf in 2016. De buurtbewoners waren zo verdrietig dat ze een standbeeld van hem lieten maken.']],
    nl: `<p>İstanbul is de stad van de <b>straatkatten</b>: honderdduizenden katten leven vrij op straat, en buurtbewoners zetten water en eten voor ze neer. De documentaire <i>Kedi</i> (2016) maakte dat wereldberoemd.</p>
<p>Met <i>-mış</i> vertel je iets wat je gehoord hebt, niet zelf gezien: <i>varmış, otururmuş, ölmüş, üzülmüş</i>.</p>`,
    q: [{ t: 'mc', q: 'Mahalleli neden heykel yaptırmış?', o: ['Tombili öldüğü için çok üzülmüşler', 'Turistler istemiş', 'Kedileri sevmiyorlarmış'] }] });

  C('tr-b1-02', { t: 'Yer altında yaşayan insanlar', place: 'Kapadokya 🇹🇷', icon: '🕳️',
    p: [['Kapadokya’da yerin altında, sekiz kat aşağı inen şehirler var.', 'In Cappadocië liggen onder de grond steden die acht verdiepingen naar beneden gaan.'],
      ['Derinkuyu’da, düşmanlardan saklanan binlerce insan aylarca yaşayabiliyormuş.', 'In Derinkuyu konden duizenden mensen die zich voor vijanden verstopten, maandenlang leven.'],
      ['Ahırları, mutfakları ve kiliseleri olan bu şehri gezen turistler buna çok şaşırıyor.', 'Toeristen die door deze stad met stallen, keukens en kerken lopen, zijn daar heel verbaasd over.']],
    nl: `<p>Derinkuyu werd in <b>1963</b> herontdekt toen een man bij het verbouwen van zijn huis een muur wegbrak en er een tunnel achter vond. De ingangen konden worden afgesloten met grote ronde stenen, als molenstenen.</p>
<p>In Cappadocië hakten mensen ook huizen en kerken uit de zachte tufsteen, de beroemde «feeënschoorstenen» (<i>peribacaları</i>). Grammatica: <i>inen şehirler, saklanan insanlar, olan bu şehir, gezen turistler</i> (bijzinnen met -en/-an).</p>`,
    q: [{ t: 'mc', q: 'İnsanlar neden yer altında yaşıyormuş?', o: ['Düşmanlardan saklanmak için', 'Hava çok sıcak olduğu için', 'Ev çok pahalı olduğu için'] }] });

  C('tr-b1-03', { t: 'En sevdiğim yemek: mantı', place: 'Kayseri 🇹🇷', icon: '🥟',
    p: [['En sevdiğim yemek, annemin yaptığı Kayseri mantısıdır.', 'Mijn lievelingseten is de mantı uit Kayseri die mijn moeder maakt.'],
      ['Mantılar o kadar küçük ki bir kaşığa kırk tane sığması gerektiği söylenir.', 'De mantı’s zijn zo klein dat men zegt dat er veertig op een lepel moeten passen.'],
      ['Eskiden, yeni gelinin yaptığı mantıların büyüklüğüne bakıp onun ne kadar usta olduğunu anlarlarmış.', 'Vroeger keek men naar de grootte van de mantı’s die een nieuwe bruid maakte, om te zien hoe handig ze was.']],
    nl: `<p>Mantı zijn kleine deegpakketjes met gehakt, geserveerd met <b>knoflookyoghurt</b> en gesmolten boter met rode peper. Ze komen oorspronkelijk uit Centraal-Azië, net als de Turkse taal.</p>
<p>Kayseri is ook bekend om <i>pastırma</i> (gedroogd gekruid vlees). Grammatica: <i>annemin yaptığı</i> (die mijn moeder maakt), <i>gelinin yaptığı mantılar</i> (de mantı die de bruid maakte).</p>`,
    q: [{ t: 'mc', q: 'Bir kaşığa kaç mantı sığmalı?', o: ['Kırk', 'İki', 'Yüz'] }] });

  C('tr-b1-04', { t: 'Galatasaray mı, Fenerbahçe mi?', place: 'İstanbul 🇹🇷', icon: '⚽',
    p: [['Türkiye’de birine ilk sorulan sorulardan biri şudur: “Hangi takımı tutuyorsun?”', 'In Turkije is een van de eerste vragen die iemand krijgt: «Voor welk team ben jij?»'],
      ['Arkadaşım Emre, Galatasaray’ın en büyük takım olduğunu söylüyor. Bence haklı değil, çünkü Fenerbahçe’nin taraftarı da çok fazla.', 'Mijn vriend Emre zegt dat Galatasaray de grootste club is. Volgens mij heeft hij geen gelijk, want Fenerbahçe heeft ook heel veel fans.'],
      ['Ama ikimiz de aynı fikirdeyiz: derbi günü İstanbul’da hayat durur!', 'Maar we zijn het allebei eens: op de dag van de derby staat het leven in İstanbul stil!']],
    nl: `<p>De drie grote clubs zijn <b>Galatasaray, Fenerbahçe en Beşiktaş</b>, alle drie uit İstanbul. Galatasaray ligt (oorspronkelijk) aan de Europese kant, Fenerbahçe aan de Aziatische kant: de derby is dus ook een wedstrijd tussen twee werelddelen.</p>
<p>In 2000 won Galatasaray de UEFA Cup, als eerste Turkse club. Grammatica: <i>olduğunu söylüyor</i> (zegt dat … is), <i>bence haklı değil</i>, <i>aynı fikirdeyiz</i>.</p>`,
    q: [{ t: 'mc', q: 'Derbi günü İstanbul’da ne olur?', o: ['Hayat durur', 'Herkes tatile gider', 'Hiçbir şey olmaz'] }] });

  C('tr-b1-05', { t: 'Lale nereden geldi?', place: 'İstanbul 🇹🇷 · Hollanda 🇳🇱', icon: '🌷',
    p: [['Çoğu kişi lalenin Hollanda çiçeği olduğunu düşünür, ama lale Hollanda’ya Osmanlı İmparatorluğu’ndan gitti.', 'Veel mensen denken dat de tulp een Nederlandse bloem is, maar de tulp ging vanuit het Ottomaanse Rijk naar Nederland.'],
      ['Osmanlılar laleyi o kadar severdi ki 18. yüzyılın başındaki döneme “Lale Devri” denir.', 'De Ottomanen hielden zo van de tulp dat de periode in het begin van de 18e eeuw het «Tulpentijdperk» heet.'],
      ['Bugün her nisan İstanbul’da milyonlarca lale açar. Eğer o zaman gidersen, Emirgan Korusu’nu mutlaka gör!', 'Nu bloeien er elke april miljoenen tulpen in İstanbul. Als je dan gaat, moet je zeker het Emirgan-park zien!']],
    nl: `<p>Het woord «tulp» komt waarschijnlijk van het Turkse <i>tülbent</i> (tulband): Europeanen vonden dat de bloem op een tulband leek. De Turkse naam is <b>lale</b>. Rond 1590 bracht Carolus Clusius de tulp naar Leiden; in de jaren 1630 volgde de Hollandse tulpenmanie.</p>
<p>De tulp is ook het symbool van de stad İstanbul. Grammatica: <i>eğer o zaman gidersen</i> (als je dan gaat), met de voorwaarde-uitgang <i>-se/-sa</i>.</p>`,
    q: [{ t: 'mc', q: 'Lale Hollanda’ya nereden gitti?', o: ['Osmanlı İmparatorluğu’ndan', 'Çin’den', 'Amerika’dan'] }] });

  C('tr-b1-06', { t: 'Nazar boncuğu', place: 'İzmir 🇹🇷', icon: '🧿',
    p: [['Türkiye’de her yerde mavi bir göz görürsün: evlerde, arabalarda, bebeklerin üstünde. Buna nazar boncuğu denir.', 'In Turkije zie je overal een blauw oog: in huizen, in auto’s, op babykleding. Dat heet een nazar boncuğu.'],
      ['İnsanlar onun kötü bakışlardan, yani nazardan koruduğuna inanır. Boncuk çatlarsa, “seni korudu” derler.', 'Mensen geloven dat het je beschermt tegen boze blikken, dus tegen het «boze oog». Als het kraaltje barst, zeggen ze: «het heeft je beschermd».'],
      ['Geçen yıl sınavım kötü geçti. Keşke çantamda bir nazar boncuğu olsaydı, diye şaka yaptım!', 'Vorig jaar ging mijn examen slecht. Ik grapte: had ik maar een boze-oogkraaltje in mijn tas gehad!']],
    nl: `<p>Het blauwe kraaltje wordt van <b>glas</b> gemaakt, vooral in dorpjes rond İzmir zoals Görece en Kurudere. Als iemand een baby prijst, zeggen mensen ook <i>Maşallah</i> om het kind te beschermen, of kloppen ze op hout.</p>
<p>Veel jonge Turken dragen het meer als traditie of mode dan uit geloof. Grammatica: <i>keşke … olsaydı</i> (had ik maar), <i>çatlarsa</i> (als het barst).</p>`,
    q: [{ t: 'mc', q: 'Nazar boncuğu çatlarsa ne derler?', o: ['Seni korudu', 'Yeni bir tane al', 'Kötü şans'] }] });

  C('tr-b1-07', { t: 'Türk kahvesi nasıl yapılır?', place: 'İstanbul 🇹🇷', icon: '☕',
    p: [['Türk kahvesi cezvede yapılır. Her fincan için bir fincan soğuk su ve bir tatlı kaşığı kahve konur.', 'Turkse koffie wordt in een cezve gemaakt. Voor elk kopje gaat er een kopje koud water en een theelepel koffie in.'],
      ['Şeker isteniyorsa, şimdi eklenir. Kahve kısık ateşte yavaş yavaş pişirilir; asla kaynatılmaz.', 'Als er suiker wordt gewild, gaat die er nu in. De koffie wordt op laag vuur langzaam verwarmd; hij wordt nooit gekookt.'],
      ['Köpüğü kabarınca fincanlara paylaştırılır ve yanında bir bardak suyla servis edilir.', 'Als het schuim omhoogkomt, wordt hij over de kopjes verdeeld en met een glas water geserveerd.']],
    nl: `<p>Bij de bestelling zeg je meteen hoe zoet: <i>sade</i> (zonder suiker), <i>az şekerli</i> (weinig), <i>orta</i> (middel) of <i>şekerli</i> (zoet). Het <b>schuim</b> is het belangrijkste: een koffie zonder schuim is mislukt.</p>
<p>Vroeger moest een bruid bij het aanzoek koffie zetten voor de familie van de bruidegom; soms deed ze zout in zijn kopje om te zien of hij niet klaagde. Grammatica: <i>yapılır, konur, eklenir, pişirilir, servis edilir</i> (passief).</p>`,
    q: [{ t: 'mc', q: 'Türk kahvesi neyle servis edilir?', o: ['Bir bardak suyla', 'Sütle', 'Buzla'] }] });

  C('tr-b1-08', { t: 'Kına gecesi', place: 'Gaziantep 🇹🇷', icon: '🌿',
    p: [['Düğünden bir gece önce kına gecesi yapılır. Gelin kırmızı bir elbise giyer ve başına kırmızı bir örtü örtülür.', 'De avond voor de bruiloft is de hennanacht. De bruid draagt een rode jurk en er wordt een rode sluier over haar hoofd gelegd.'],
      ['Kadınlar etrafında dönerek hüzünlü türküler söyler ve gelini ağlatırlar, çünkü gelin artık ailesinin evinden ayrılacaktır.', 'De vrouwen draaien om haar heen, zingen droevige liederen en laten de bruid huilen, want ze gaat het huis van haar familie verlaten.'],
      ['Sonra gelinin avucuna kına yaktırırlar. Kınanın üstüne bir altın koyarlar.', 'Daarna laten ze henna in de handpalm van de bruid aanbrengen. Op de henna leggen ze een gouden munt.']],
    nl: `<p>Vroeger was de kına gecesi alleen voor vrouwen; nu is het vaak een groot feest met muziek en dans. De bruid houdt haar hand eerst dicht en opent hem pas als haar schoonmoeder er een gouden munt of geld in legt.</p>
<p>Grammatica: <i>gelini ağlatırlar</i> (ze laten de bruid huilen), <i>kına yaktırırlar</i> (ze laten henna aanbrengen): de laten-doen-vorm met <i>-t-</i> en <i>-tır-</i>.</p>`,
    q: [{ t: 'mc', q: 'Kınanın üstüne ne koyarlar?', o: ['Bir altın', 'Bir çiçek', 'Bir mektup'] }] });

  C('tr-b1-09', { t: 'Harf Devrimi', place: 'Ankara 🇹🇷', icon: '🔤',
    p: [['1928’e kadar Türkçe, Arap harfleriyle yazılıyordu.', 'Tot 1928 werd het Turks met Arabische letters geschreven.'],
      ['Okuma yazmayı kolaylaştırmak için Atatürk, Latin harflerine dayanan yeni bir alfabe hazırlattı. Kendisi de okullara ve köylere gidip harfleri öğretti.', 'Om lezen en schrijven makkelijker te maken, liet Atatürk een nieuw alfabet maken op basis van Latijnse letters. Hij ging zelf ook naar scholen en dorpen om de letters te leren.'],
      ['Bu zor bir değişiklikti; yine de birkaç yıl içinde milyonlarca insan okuma yazma öğrendi.', 'Het was een moeilijke verandering; toch leerden binnen een paar jaar miljoenen mensen lezen en schrijven.']],
    nl: `<p>Daarom heeft het Turks letters als <b>ç, ğ, ı, ö, ş, ü</b>: zo past de spelling precies bij de klanken. Het Turks spel je bijna helemaal zoals je het uitspreekt. Atatürk heette de «hoofdleraar» (<i>Başöğretmen</i>).</p>
<p>⚠️ <b>Uitzondering:</b> de <i>ğ</i> (<i>yumuşak g</i>, zachte g) spreek je bijna niet uit; hij verlengt de klinker ervoor: <i>dağ</i> klinkt als «daa». Reden: in het oude Turks was het een keelklank die in het İstanbulse Turks verdween, maar de letter bleef om de woordvorm te laten zien. Grammatica: <i>kolaylaştırmak için</i> (om te), <i>yine de</i> (toch).</p>`,
    q: [{ t: 'mc', q: 'Atatürk yeni alfabeyi neden hazırlattı?', o: ['Okuma yazmayı kolaylaştırmak için', 'Turistler için', 'Arapça öğrenmek için'] }] });

  C('tr-b1-10', { t: 'Göbekli Tepe', place: 'Şanlıurfa 🇹🇷', icon: '🗿',
    p: [['Arkeologlara göre Göbekli Tepe, yaklaşık on bir bin beş yüz yıllık bir tapınak alanı.', 'Volgens archeologen is Göbekli Tepe een tempelterrein van ongeveer elfduizend vijfhonderd jaar oud.'],
      ['Haberlere göre burası, Stonehenge’den yaklaşık altı bin yıl daha eski. Taşların üstünde tilki, yılan ve akrep resimleri var.', 'Volgens het nieuws is de plek ongeveer zesduizend jaar ouder dan Stonehenge. Op de stenen staan afbeeldingen van vossen, slangen en schorpioenen.'],
      ['Bilim insanları şaşırdı, çünkü bu tapınak insanlar daha tarım yapmadan önce inşa edilmiş.', 'Wetenschappers waren verrast, want deze tempel werd gebouwd voordat mensen landbouw bedreven.']],
    nl: `<p>Göbekli Tepe veranderde wat we over de prehistorie dachten: men nam aan dat mensen eerst boeren werden en daarna tempels bouwden. Hier lijkt het andersom. Sinds 2018 staat het op de <b>UNESCO-werelderfgoedlijst</b>.</p>
<p>Şanlıurfa is ook beroemd om zijn <i>çiğ köfte</i> en de vijver met heilige karpers. Nieuwstaal: <i>arkeologlara göre, haberlere göre</i> (volgens), <i>inşa edilmiş</i> (schijnt gebouwd te zijn).</p>`,
    q: [{ t: 'mc', q: 'Göbekli Tepe, Stonehenge’den ne kadar eski?', o: ['Yaklaşık altı bin yıl', 'On yıl', 'Daha yeni'] }] });
})(window.SPT);
