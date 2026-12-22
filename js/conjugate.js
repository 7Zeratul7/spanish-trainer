/* Vervoegingsmachine — Latijns-Amerikaans Spaans (geen vosotros).
   Personen: 0 yo · 1 tú · 2 él/ella/usted · 3 nosotros · 4 ellos/ellas/ustedes */
(function (S) {
  'use strict';

  const PERSONS = ['yo', 'tú', 'él / ella / usted', 'nosotros', 'ellos / ellas / ustedes'];
  const REFL = ['me', 'te', 'se', 'nos', 'se'];
  /* Nederlandse betekenis van de personen (voor uitleg bij vervoegingsvragen) */
  const PERSONS_NL = ['ik', 'jij', 'hij / zij / u', 'wij', 'zij / jullie'];
  const PERSONS_NL_IMPER = ['', 'jij (bevel)', 'u (bevel)', '', 'jullie (bevel)'];

  const TENSES = {
    pres:  { es: 'presente',               nl: 'tegenwoordige tijd',          level: 'A1', tip: 'wat nu gebeurt of wat je gewoonlijk doet' },
    prog:  { es: 'presente progresivo',    nl: 'bezig zijn met (estar + -ndo)', level: 'A1', tip: 'waar je op dit moment mee bezig bent: estar + -ando/-iendo' },
    ira:   { es: 'ir a + infinitivo',      nl: 'nabije toekomst',             level: 'A1', tip: 'wat je straks gaat doen: ir + a + hele werkwoord' },
    pret:  { es: 'pretérito indefinido',   nl: 'verleden tijd (afgerond)',    level: 'A2', tip: 'iets wat in het verleden gebeurde en klaar is (ayer, el año pasado)' },
    imp:   { es: 'pretérito imperfecto',   nl: 'verleden tijd (gewoonte/achtergrond)', level: 'A2', tip: 'hoe het vroeger was of wat je vroeger vaak deed' },
    perf:  { es: 'pretérito perfecto',     nl: 'voltooide tijd (he + -do)',   level: 'A2', tip: 'iets wat (vandaag/ooit) gebeurd is: haber + -ado/-ido' },
    fut:   { es: 'futuro simple',          nl: 'toekomende tijd',             level: 'A2', tip: 'wat er later zal gebeuren' },
    imper: { es: 'imperativo',             nl: 'gebiedende wijs',             level: 'A2', tip: 'een opdracht of verzoek geven' },
    cond:  { es: 'condicional',            nl: 'voorwaardelijke wijs',        level: 'B1', tip: 'wat je zou doen' },
    subj:  { es: 'presente de subjuntivo', nl: 'aanvoegende wijs',            level: 'B1', tip: 'na wensen, twijfel of gevoel (quiero que…, ojalá…)' },
    plus:  { es: 'pretérito pluscuamperfecto', nl: 'voltooid verleden tijd (había + -do)', level: 'B1', tip: 'wat al gebeurd was vóór iets anders in het verleden' },
    neg:   { es: 'imperativo negativo',    nl: 'ontkennende gebiedende wijs (no + …)', level: 'B1', tip: 'zeggen dat iemand iets níét moet doen' },
    impsubj: { es: 'imperfecto de subjuntivo', nl: 'aanvoegende wijs verleden (si tuviera…)', level: 'B2', tip: 'in \'als\'-zinnen die niet echt zijn (si tuviera…)' },
    condperf: { es: 'condicional compuesto',  nl: 'zou hebben (habría + -do)',  level: 'B2', tip: 'wat je zou hebben gedaan' },
    plussubj: { es: 'pluscuamperfecto de subjuntivo', nl: 'had … (si hubiera + -do)', level: 'B2', tip: 'als iets anders was gegaan (si hubiera…)' },
    perfsubj: { es: 'pretérito perfecto de subjuntivo', nl: 'aanvoegende wijs voltooid (espero que haya + -do)', level: 'B2', tip: 'na hopen, twijfel of gevoel over iets wat al gebeurd is (espero que hayas…)' },
    futperf: { es: 'futuro perfecto', nl: 'zal hebben (habré + -do)', level: 'B2', tip: 'wat tegen een bepaald moment klaar zal zijn (para el viernes habré…)' }
  };

  /* stem: 'ie' | 'ue' | 'i' | 'uue' (jugar)
     yo:   onregelmatige yo-vorm in presente (bepaalt ook subjuntivo-stam)
     fs:   onregelmatige stam futuro/condicional
     pret: volledige pretérito-tabel, imp: volledige imperfecto-tabel
     pres: volledige presente-tabel, subj: volledige subjuntivo-tabel
     tu:   onregelmatige imperativo tú, ger: gerundio, part: participio */
  const VERBS = {
    // ---------- volledig / sterk onregelmatig ----------
    ser:    { nl: 'zijn (blijvend)', pres: ['soy','eres','es','somos','son'], pret: ['fui','fuiste','fue','fuimos','fueron'],
              imp: ['era','eras','era','éramos','eran'], subj: ['sea','seas','sea','seamos','sean'], tu: 'sé' },
    estar:  { nl: 'zijn (tijdelijk/plaats)', pres: ['estoy','estás','está','estamos','están'],
              pret: ['estuve','estuviste','estuvo','estuvimos','estuvieron'], subj: ['esté','estés','esté','estemos','estén'] },
    ir:     { nl: 'gaan', pres: ['voy','vas','va','vamos','van'], pret: ['fui','fuiste','fue','fuimos','fueron'],
              imp: ['iba','ibas','iba','íbamos','iban'], subj: ['vaya','vayas','vaya','vayamos','vayan'], tu: 've', ger: 'yendo' },
    haber:  { nl: 'hebben (hulpww.)', pres: ['he','has','ha','hemos','han'], pret: ['hube','hubiste','hubo','hubimos','hubieron'],
              subj: ['haya','hayas','haya','hayamos','hayan'], fs: 'habr', noImper: true },
    tener:  { nl: 'hebben', stem: 'ie', yo: 'tengo', fs: 'tendr', tu: 'ten',
              pret: ['tuve','tuviste','tuvo','tuvimos','tuvieron'] },
    hacer:  { nl: 'doen, maken', yo: 'hago', fs: 'har', tu: 'haz', part: 'hecho',
              pret: ['hice','hiciste','hizo','hicimos','hicieron'] },
    poder:  { nl: 'kunnen', stem: 'ue', fs: 'podr', ger: 'pudiendo', noImper: true,
              pret: ['pude','pudiste','pudo','pudimos','pudieron'] },
    querer: { nl: 'willen, houden van', stem: 'ie', fs: 'querr', noImper: true,
              pret: ['quise','quisiste','quiso','quisimos','quisieron'] },
    decir:  { nl: 'zeggen', stem: 'i', yo: 'digo', fs: 'dir', tu: 'di', ger: 'diciendo', part: 'dicho',
              pret: ['dije','dijiste','dijo','dijimos','dijeron'] },
    venir:  { nl: 'komen', stem: 'ie', yo: 'vengo', fs: 'vendr', tu: 'ven', ger: 'viniendo',
              pret: ['vine','viniste','vino','vinimos','vinieron'] },
    poner:  { nl: 'zetten, leggen', yo: 'pongo', fs: 'pondr', tu: 'pon', part: 'puesto',
              pret: ['puse','pusiste','puso','pusimos','pusieron'] },
    salir:  { nl: 'uitgaan, vertrekken', yo: 'salgo', fs: 'saldr', tu: 'sal' },
    saber:  { nl: 'weten', pres: ['sé','sabes','sabe','sabemos','saben'], fs: 'sabr', subj: ['sepa','sepas','sepa','sepamos','sepan'],
              pret: ['supe','supiste','supo','supimos','supieron'] },
    dar:    { nl: 'geven', pres: ['doy','das','da','damos','dan'], pret: ['di','diste','dio','dimos','dieron'],
              subj: ['dé','des','dé','demos','den'] },
    ver:    { nl: 'zien', pres: ['veo','ves','ve','vemos','ven'], pret: ['vi','viste','vio','vimos','vieron'],
              imp: ['veía','veías','veía','veíamos','veían'], part: 'visto' },
    traer:  { nl: 'meebrengen', yo: 'traigo', ger: 'trayendo', pret: ['traje','trajiste','trajo','trajimos','trajeron'] },
    oír:    { nl: 'horen', pres: ['oigo','oyes','oye','oímos','oyen'], yo: 'oigo', ger: 'oyendo',
              pret: ['oí','oíste','oyó','oímos','oyeron'], imp: ['oía','oías','oía','oíamos','oían'], fut: ['oiré','oirás','oirá','oiremos','oirán'] },
    caer:   { nl: 'vallen', yo: 'caigo', ger: 'cayendo', pret: ['caí','caíste','cayó','caímos','cayeron'] },
    leer:   { nl: 'lezen', ger: 'leyendo', pret: ['leí','leíste','leyó','leímos','leyeron'] },
    creer:  { nl: 'geloven', ger: 'creyendo', pret: ['creí','creíste','creyó','creímos','creyeron'] },
    conocer:{ nl: 'kennen', yo: 'conozco' },
    conducir:{ nl: 'rijden (ES; LatAm: manejar)', yo: 'conduzco', pret: ['conduje','condujiste','condujo','condujimos','condujeron'] },
    traducir:{ nl: 'vertalen', yo: 'traduzco', pret: ['traduje','tradujiste','tradujo','tradujimos','tradujeron'] },
    ofrecer:{ nl: 'aanbieden', yo: 'ofrezco' },
    parecer:{ nl: 'lijken', yo: 'parezco' },
    construir:{ nl: 'bouwen', pres: ['construyo','construyes','construye','construimos','construyen'], yo: 'construyo', ger: 'construyendo',
              pret: ['construí','construiste','construyó','construimos','construyeron'] },
    seguir: { nl: 'volgen, doorgaan', stem: 'i', yo: 'sigo' },
    elegir: { nl: 'kiezen', stem: 'i', yo: 'elijo' },
    escoger:{ nl: 'kiezen', yo: 'escojo' },
    // ---------- stamwisselaars ----------
    pensar:  { nl: 'denken', stem: 'ie' }, empezar: { nl: 'beginnen', stem: 'ie' }, cerrar: { nl: 'sluiten', stem: 'ie' },
    entender:{ nl: 'begrijpen', stem: 'ie' }, perder: { nl: 'verliezen', stem: 'ie' }, preferir: { nl: 'liever hebben', stem: 'ie' },
    sentir:  { nl: 'voelen', stem: 'ie' }, despertarse: { nl: 'wakker worden', stem: 'ie' }, sentarse: { nl: 'gaan zitten', stem: 'ie' },
    sentirse:{ nl: 'zich voelen', stem: 'ie' }, recomendar: { nl: 'aanraden', stem: 'ie' }, nevar: { nl: 'sneeuwen', stem: 'ie' },
    dormir:  { nl: 'slapen', stem: 'ue' }, volver: { nl: 'terugkomen', stem: 'ue', part: 'vuelto' }, encontrar: { nl: 'vinden', stem: 'ue' },
    costar:  { nl: 'kosten', stem: 'ue' }, acostarse: { nl: 'naar bed gaan', stem: 'ue' }, almorzar: { nl: 'lunchen', stem: 'ue' },
    morir:   { nl: 'sterven', stem: 'ue', part: 'muerto' }, doler: { nl: 'pijn doen', stem: 'ue' }, llover: { nl: 'regenen', stem: 'ue' },
    recordar:{ nl: 'herinneren', stem: 'ue' }, devolver: { nl: 'teruggeven', stem: 'ue', part: 'devuelto' }, acordarse: { nl: 'zich herinneren', stem: 'ue' },
    contar:  { nl: 'tellen, vertellen', stem: 'ue' }, freír: { nl: 'bakken', stem: 'i', part: 'frito', pres: ['frío','fríes','fríe','freímos','fríen'], pret: ['freí','freíste','frió','freímos','frieron'], subj: ['fría','frías','fría','friamos','frían'] }, mostrar: { nl: 'laten zien', stem: 'ue' }, probar: { nl: 'proeven, proberen', stem: 'ue' },
    jugar:   { nl: 'spelen (sport/spel)', stem: 'uue' },
    pedir:   { nl: 'vragen, bestellen', stem: 'i' }, servir: { nl: 'serveren, dienen', stem: 'i' }, repetir: { nl: 'herhalen', stem: 'i' },
    vestirse:{ nl: 'zich aankleden', stem: 'i' },
    // ---------- regelmatig ----------
    hablar: { nl: 'spreken' }, trabajar: { nl: 'werken' }, estudiar: { nl: 'studeren' }, vivir: { nl: 'wonen, leven' },
    comer: { nl: 'eten' }, beber: { nl: 'drinken' }, tomar: { nl: 'nemen, drinken' }, escribir: { nl: 'schrijven', part: 'escrito' },
    abrir: { nl: 'openen', part: 'abierto' }, aprender: { nl: 'leren' }, comprender: { nl: 'begrijpen' }, llamarse: { nl: 'heten' },
    levantarse: { nl: 'opstaan' }, ducharse: { nl: 'douchen' }, bañarse: { nl: 'baden, douchen (LatAm)' }, lavarse: { nl: 'zich wassen' },
    cepillarse: { nl: 'poetsen (tanden)' }, maquillarse: { nl: 'zich opmaken' }, quedarse: { nl: 'blijven' },
    soñar: { nl: 'dromen', stem: 'ue' }, depender: { nl: 'afhangen' }, quejarse: { nl: 'klagen' }, atreverse: { nl: 'durven' }, tardar: { nl: 'er lang over doen' }, tratar: { nl: 'proberen; behandelen' },
    llegar: { nl: 'aankomen' }, buscar: { nl: 'zoeken' }, tocar: { nl: 'aanraken, bespelen' }, practicar: { nl: 'oefenen' },
    pagar: { nl: 'betalen' }, sacar: { nl: 'halen, nemen (foto)' }, cruzar: { nl: 'oversteken' }, organizar: { nl: 'organiseren' },
    escuchar: { nl: 'luisteren' }, mirar: { nl: 'kijken' }, cocinar: { nl: 'koken' }, caminar: { nl: 'lopen, wandelen' },
    manejar: { nl: 'rijden (auto)' }, viajar: { nl: 'reizen' }, visitar: { nl: 'bezoeken' }, comprar: { nl: 'kopen' },
    necesitar: { nl: 'nodig hebben' }, llevar: { nl: 'dragen, meenemen' }, usar: { nl: 'gebruiken' }, ayudar: { nl: 'helpen' },
    bailar: { nl: 'dansen' }, cantar: { nl: 'zingen' }, nadar: { nl: 'zwemmen' }, descansar: { nl: 'uitrusten' },
    preparar: { nl: 'klaarmaken' }, desayunar: { nl: 'ontbijten' }, cenar: { nl: 'avondeten' }, terminar: { nl: 'afmaken' },
    esperar: { nl: 'wachten, hopen' }, ganar: { nl: 'winnen, verdienen' }, gastar: { nl: 'uitgeven' }, olvidar: { nl: 'vergeten' },
    regresar: { nl: 'terugkeren' }, entrar: { nl: 'binnengaan' }, invitar: { nl: 'uitnodigen' }, cambiar: { nl: 'veranderen, wisselen' },
    deber: { nl: 'moeten' }, correr: { nl: 'rennen' }, vender: { nl: 'verkopen' }, romper: { nl: 'breken', part: 'roto' },
    recibir: { nl: 'ontvangen' }, decidir: { nl: 'besluiten' }, subir: { nl: 'omhooggaan, instappen' }, compartir: { nl: 'delen' },
    describir: { nl: 'beschrijven', part: 'descrito' }, descubrir: { nl: 'ontdekken', part: 'descubierto' },
    alquilar: { nl: 'huren' }, reservar: { nl: 'reserveren' }, enviar: { nl: 'sturen' }, contestar: { nl: 'antwoorden' },
    tomarse: { nl: 'innemen (medicijn)' }, cuidar: { nl: 'zorgen voor' }, doblar: { nl: 'afslaan' }, girar: { nl: 'draaien, afslaan' },
    prestar: { nl: 'uitlenen' }, regalar: { nl: 'cadeau geven' }, explicar: { nl: 'uitleggen' }, mandar: { nl: 'sturen' },
    crecer: { nl: 'groeien', yo: 'crezco' }, nacer: { nl: 'geboren worden', yo: 'nazco' },
    // ---------- B1 ----------
    sugerir: { nl: 'voorstellen', stem: 'ie' }, invertir: { nl: 'investeren', stem: 'ie' }, resolver: { nl: 'oplossen', stem: 'ue', part: 'resuelto' },
    proteger: { nl: 'beschermen', yo: 'protejo' }, preocuparse: { nl: 'zich zorgen maken' }, alegrarse: { nl: 'blij zijn' }, enojarse: { nl: 'boos worden' },
    casarse: { nl: 'trouwen' }, mudarse: { nl: 'verhuizen' }, molestar: { nl: 'storen, ergeren' }, dudar: { nl: 'twijfelen' }, permitir: { nl: 'toestaan' },
    reciclar: { nl: 'recyclen' }, contaminar: { nl: 'vervuilen' }, votar: { nl: 'stemmen' }, opinar: { nl: 'vinden, een mening hebben' }, apoyar: { nl: 'steunen' },
    mejorar: { nl: 'verbeteren' }, avisar: { nl: 'laten weten, waarschuwen' }, llamar: { nl: 'bellen, roepen' }, preguntar: { nl: 'vragen' }, responder: { nl: 'antwoorden' },
    ahorrar: { nl: 'sparen' }, acabar: { nl: 'eindigen; net (acabar de)' }, dejar: { nl: 'laten; achterlaten; stoppen (dejar de)' }, conseguir: { nl: 'krijgen, bereiken', stem: 'i', yo: 'consigo' },
    ponerse: { nl: 'worden (tijdelijk); aantrekken', yo: 'pongo', fs: 'pondr', tu: 'pon', part: 'puesto', pret: ['puse','pusiste','puso','pusimos','pusieron'] },
    enamorarse: { nl: 'verliefd worden' }, beneficiar: { nl: 'ten goede komen aan' }, limitar: { nl: 'beperken' },
    proponer: { nl: 'voorstellen', yo: 'propongo', fs: 'propondr', tu: 'propón', part: 'propuesto', pret: ['propuse','propusiste','propuso','propusimos','propusieron'] },
    volverse: { nl: 'worden (blijvend)', stem: 'ue', part: 'vuelto' }, darse: { nl: 'zich geven (darse cuenta)', pres: ['doy','das','da','damos','dan'], pret: ['di','diste','dio','dimos','dieron'], subj: ['dé','des','dé','demos','den'] }
  };

  const END = {
    pres: { ar: ['o','as','a','amos','an'], er: ['o','es','e','emos','en'], ir: ['o','es','e','imos','en'] },
    pret: { ar: ['é','aste','ó','amos','aron'], er: ['í','iste','ió','imos','ieron'], ir: ['í','iste','ió','imos','ieron'] },
    imp:  { ar: ['aba','abas','aba','ábamos','aban'], er: ['ía','ías','ía','íamos','ían'], ir: ['ía','ías','ía','íamos','ían'] },
    subj: { ar: ['e','es','e','emos','en'], er: ['a','as','a','amos','an'], ir: ['a','as','a','amos','an'] }
  };
  const FUT = ['é','ás','á','emos','án'];
  const COND = ['ía','ías','ía','íamos','ían'];

  function parse(inf, plain) {
    let refl = false, base = inf;
    if (inf.endsWith('se') && inf.length > 4 && /[aeií]r$/.test(inf.slice(0, -2))) { refl = true; base = inf.slice(0, -2); }
    const cls = base.endsWith('ar') ? 'ar' : (base.endsWith('er') ? 'er' : 'ir'); // ír (oír) → ir
    const stem = base.slice(0, -2);
    const data = plain ? {} : (VERBS[inf] || VERBS[base] || {});
    return { inf, base, refl, cls, stem, data };
  }

  function replaceLast(str, from, to) {
    const i = str.lastIndexOf(from);
    return i < 0 ? str : str.slice(0, i) + to + str.slice(i + from.length);
  }
  function changedStem(v) {
    const t = v.data.stem;
    if (t === 'ie') return replaceLast(v.stem, 'e', 'ie');
    if (t === 'ue') return replaceLast(v.stem, 'o', 'ue');
    if (t === 'uue') return replaceLast(v.stem, 'u', 'ue');
    if (t === 'i') return replaceLast(v.stem, 'e', 'i');
    return v.stem;
  }
  // -ir stamwisselaars: e→i / o→u (pret 3e pers., subj nosotros, gerundio)
  function weakStem(v) {
    if (v.cls !== 'ir' || !v.data.stem) return v.stem;
    if (v.data.stem === 'ie' || v.data.stem === 'i') return replaceLast(v.stem, 'e', 'i');
    if (v.data.stem === 'ue') return replaceLast(v.stem, 'o', 'u');
    return v.stem;
  }
  // spelling vóór e: c→qu, g→gu, z→c
  function softenForE(stem) {
    if (/c$/.test(stem)) return stem.slice(0, -1) + 'qu';
    if (/g$/.test(stem)) return stem + 'u';
    if (/z$/.test(stem)) return stem.slice(0, -1) + 'c';
    return stem;
  }

  function presente(v) {
    if (v.data.pres) return v.data.pres.slice();
    const e = END.pres[v.cls], cs = changedStem(v);
    const out = [cs + e[0], cs + e[1], cs + e[2], v.stem + e[3], cs + e[4]];
    if (v.data.yo) out[0] = v.data.yo;
    return out;
  }
  function preterito(v) {
    if (v.data.pret) return v.data.pret.slice();
    const e = END.pret[v.cls];
    const out = e.map(x => v.stem + x);
    if (v.cls === 'ar') out[0] = softenForE(v.stem) + 'é';
    if (v.cls === 'ir' && v.data.stem) { const w = weakStem(v); out[2] = w + e[2]; out[4] = w + e[4]; }
    return out;
  }
  function imperfecto(v) {
    if (v.data.imp) return v.data.imp.slice();
    return END.imp[v.cls].map(x => v.stem + x);
  }
  function futuro(v, endings) {
    if (endings === FUT && v.data.fut) return v.data.fut.slice();
    const st = v.data.fs || v.base.replace(/í(r)$/, 'i$1');
    return endings.map(x => st + x);
  }
  function subjuntivo(v) {
    if (v.data.subj) return v.data.subj.slice();
    const e = END.subj[v.cls];
    let strong, nos;
    if (v.data.yo) {
      strong = v.data.yo.slice(0, -1); nos = strong;
    } else {
      strong = changedStem(v); nos = weakStem(v);
    }
    if (v.cls === 'ar') { strong = softenForE(strong); nos = softenForE(nos); }
    return [strong + e[0], strong + e[1], strong + e[2], nos + e[3], strong + e[4]];
  }
  // imperfecto de subjuntivo: 3e persoon meervoud van de indefinido zonder -ron + -ra (hablaron → hablara, tuvieron → tuviera)
  const ACC = { a: 'á', e: 'é', i: 'í', o: 'ó', u: 'ú' };
  function impSubjuntivo(v) {
    if (v.data.impsubj) return v.data.impsubj.slice();
    const st = preterito(v)[4].replace(/ron$/, '');
    const nos = st.replace(/[aeiou]$/, c => ACC[c]);
    return [st + 'ra', st + 'ras', st + 'ra', nos + 'ramos', st + 'ran'];
  }
  function gerundio(v) {
    if (v.data.ger) return v.data.ger;
    if (v.cls === 'ar') return v.stem + 'ando';
    if (/[aeo]$/.test(v.stem)) return v.stem + 'yendo';
    return weakStem(v) + 'iendo';
  }
  function participio(v) {
    if (v.data.part) return v.data.part;
    if (v.cls === 'ar') return v.stem + 'ado';
    if (/[aeo]$/.test(v.stem)) return v.stem + 'ído';
    return v.stem + 'ido';
  }
  function withRefl(v, forms) {
    return v.refl ? forms.map((f, i) => REFL[i] + ' ' + f) : forms;
  }

  /** Geeft 5 vormen terug (of null als niet van toepassing). */
  function table(inf, tense, plain) {
    const v = parse(inf, plain);
    switch (tense) {
      case 'pres': return withRefl(v, presente(v));
      case 'pret': return withRefl(v, preterito(v));
      case 'imp':  return withRefl(v, imperfecto(v));
      case 'fut':  return withRefl(v, futuro(v, FUT));
      case 'cond': return withRefl(v, futuro(v, COND));
      case 'subj': return withRefl(v, subjuntivo(v));
      case 'perf': { const p = participio(v); return withRefl(v, VERBS.haber.pres.map(h => h + ' ' + p)); }
      case 'plus': { const p = participio(v); return withRefl(v, imperfecto(parse('haber')).map(h => h + ' ' + p)); }
      case 'impsubj': return withRefl(v, impSubjuntivo(v));
      case 'condperf': { const p = participio(v); return withRefl(v, futuro(parse('haber'), COND).map(h => h + ' ' + p)); }
      case 'plussubj': { const p = participio(v); return withRefl(v, impSubjuntivo(parse('haber')).map(h => h + ' ' + p)); }
      case 'perfsubj': { const p = participio(v); return withRefl(v, subjuntivo(parse('haber')).map(h => h + ' ' + p)); }
      case 'futperf': { const p = participio(v); return withRefl(v, futuro(parse('haber'), FUT).map(h => h + ' ' + p)); }
      case 'neg': {
        if (v.data.noImper) return null;
        const s = withRefl(v, subjuntivo(v));
        return [null, 'no ' + s[1], 'no ' + s[2], null, 'no ' + s[4]];
      }
      case 'prog': { const g = gerundio(v); return withRefl(v, VERBS.estar.pres.map(h => h + ' ' + g)); }
      case 'ira':  return withRefl(v, VERBS.ir.pres.map(h => h + ' a ' + v.base));
      case 'imper': {
        if (v.refl || v.data.noImper) return null;
        const s = subjuntivo(v);
        const tu = v.data.tu || presente(v)[2];
        return [null, tu, s[2], null, s[4]]; // tú · usted · ustedes
      }
    }
    return null;
  }
  function conj(inf, tense, person) {
    const t = table(inf, tense);
    return t ? t[person] : null;
  }
  /** Alternatieve correcte antwoorden (bijv. "estoy duchándome", "voy a levantarme"). */
  function alternatives(inf, tense, person) {
    const main = conj(inf, tense, person);
    if (!main) return [];
    const alts = [main];
    const v = parse(inf);
    if (v.refl && (tense === 'prog' || tense === 'ira')) {
      const rest = main.split(' ').slice(1).join(' ');
      if (tense === 'ira') alts.push(rest + REFL[person]);
      if (tense === 'prog') alts.push(rest.replace(/([aei])(ndo)$/, (m, a, b) => ({ a: 'á', e: 'é', i: 'é' }[a] || a) + b) + REFL[person]);
    }
    return alts;
  }
  function personsFor(tense) { return tense === 'imper' || tense === 'neg' ? [1, 2, 4] : [0, 1, 2, 3, 4]; }
  function personLabel(tense, p) {
    if (tense === 'imper' || tense === 'neg') return ['', 'tú', 'usted', '', 'ustedes'][p];
    return PERSONS[p];
  }
  function personNl(tense, p) { return (tense === 'imper' || tense === 'neg' ? PERSONS_NL_IMPER : PERSONS_NL)[p] || ''; }
  function info(inf) { return VERBS[inf] || VERBS[parse(inf).base] || null; }

  /* 👢 De laars (Marks wens 22 dec): stamwisselaars getekend als laars. Links yo, tú, él; onder ellos/ustedes = de voet;
     nosotros staat rechtsboven buiten de laars. Geen vosotros-rij (Latijns-Amerikaans). Alles SVG als tekst (getest in tests/run.js).
     laars([['querer', 'ie'], ['poder', 'ue']]) → html met één laars per werkwoord; de veranderde klinker is gekleurd. */
  function laarsOne(inf, ch) {
    const f = table(inf, 'pres'); if (!f) return '';
    const esc = x => String(x).replace(/&/g, '&amp;').replace(/</g, '&lt;');
    const form = (w, mark) => { const i = mark ? w.indexOf(ch) : -1; return i < 0 ? esc(w) : esc(w.slice(0, i)) + '<tspan class="lz-ch">' + esc(ch) + '</tspan>' + esc(w.slice(i + ch.length)); };
    const cell = (x, y, who, w, out) => `<g${out ? ' class="lz-out"' : ''}><rect class="lz-cell" x="${x}" y="${y}" width="108" height="44" rx="9"/>` +
      `<text class="lz-who" x="${x + 54}" y="${y + 15}" text-anchor="middle">${who}</text><text class="lz-f" x="${x + 54}" y="${y + 35}" text-anchor="middle"${w.length > 11 ? ' style="font-size:13px"' : w.length > 9 ? ' style="font-size:14.5px"' : ''}>${form(w, !out)}</text></g>`;
    return `<svg class="laars-svg" viewBox="0 0 262 226" role="img" aria-label="${esc(inf)}: laars">` +
      `<text class="lz-inf" x="71" y="14" text-anchor="middle">${esc(inf)}</text>` +
      `<path class="lz-boot" d="M10,30 H134 V146 H214 Q254,150 254,186 V204 Q254,210 248,210 H16 Q10,210 10,204 Z"/>` +
      `<rect class="lz-cuff" x="5" y="22" width="134" height="14" rx="6"/>` +
      `<rect class="lz-sole" x="10" y="210" width="244" height="6" rx="3"/><rect class="lz-sole" x="10" y="210" width="46" height="13" rx="3"/>` +
      cell(18, 44, 'yo', f[0]) + cell(18, 98, 'tú', f[1]) + cell(18, 156, 'él · ella · usted', f[2]) +
      cell(142, 44, 'nosotros', f[3], true) + cell(142, 156, 'ellos · ustedes', f[4]) + '</svg>';
  }
  function laars(list) {
    return '<div class="laars-row" lang="es">' + list.map(([v, ch]) => laarsOne(v, ch)).join('') + '</div>' +
      '<div class="laars-cap">👢 <b>In de laars</b> verandert de klinker (gekleurd). <b>Nosotros</b> steekt eruit: daar blijft de stam gewoon.</div>';
  }

  S.conj = { table, laars, conj, alternatives, PERSONS, TENSES, VERBS, personsFor, personLabel, personNl, PERSONS_NL, info, gerundio: inf => gerundio(parse(inf)), participio: inf => participio(parse(inf)),
    /* zoals een volledig regelmatig werkwoord het zou doen (voor «⚠️ Uitzondering», js/uitzonderingen.js) */
    plainTable: (inf, tense) => table(inf, tense, true), plainGerundio: inf => gerundio(parse(inf, true)), plainParticipio: inf => participio(parse(inf, true)) };
})(typeof window !== 'undefined' ? (window.SPT = window.SPT || {}) : (globalThis.SPT = globalThis.SPT || {}));
