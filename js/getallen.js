/* 🔢 Getallen en tijden in herkende spraak (taalonafhankelijk: es, en, nl, de, fr, tr).
   De spraakherkenning schrijft wat je zegt vaak als cijfers: «Son las tres y media» wordt «Son las 3:30»,
   of zelfs «Son las tres 3:30» (het uur dubbel). Dan leek het antwoord niet op de zin uit de les.
   Hier maken we van elk getal/tijdstip in de herkende tekst alle gangbare uitspraken in de doeltaal
   (3:30 → «tres y media», «tres y treinta», …) en kiezen de lezing die het best op de verwachte zin lijkt.
   Gebruik: S.check.spoken(gehoord, verwacht[, taal]) → { score: 0…1, text: beste lezing }. */
(function (S) {
  'use strict';

  /* ---------- getallen in woorden ---------- */
  const ES_U = ['cero', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez', 'once', 'doce', 'trece', 'catorce', 'quince', 'dieciséis', 'diecisiete', 'dieciocho', 'diecinueve',
    'veinte', 'veintiuno', 'veintidós', 'veintitrés', 'veinticuatro', 'veinticinco', 'veintiséis', 'veintisiete', 'veintiocho', 'veintinueve'];
  const ES_T = ['', '', '', 'treinta', 'cuarenta', 'cincuenta', 'sesenta', 'setenta', 'ochenta', 'noventa'];
  const ES_H = ['', 'ciento', 'doscientos', 'trescientos', 'cuatrocientos', 'quinientos', 'seiscientos', 'setecientos', 'ochocientos', 'novecientos'];
  function es(n) {
    if (n < 30) return ES_U[n];
    if (n < 100) return ES_T[Math.floor(n / 10)] + (n % 10 ? ' y ' + ES_U[n % 10] : '');
    if (n === 100) return 'cien';
    if (n < 1000) return ES_H[Math.floor(n / 100)] + (n % 100 ? ' ' + es(n % 100) : '');
    if (n < 1e6) { const k = Math.floor(n / 1000); return (k === 1 ? 'mil' : es(k).replace(/veintiuno$/, 'veintiún').replace(/uno$/, 'un') + ' mil') + (n % 1000 ? ' ' + es(n % 1000) : ''); }
    const m = Math.floor(n / 1e6); return (m === 1 ? 'un millón' : es(m).replace(/uno$/, 'un') + ' millones') + (n % 1e6 ? ' ' + es(n % 1e6) : '');
  }
  const EN_U = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
  const EN_T = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
  function en(n) {
    if (n < 20) return EN_U[n];
    if (n < 100) return EN_T[Math.floor(n / 10)] + (n % 10 ? ' ' + EN_U[n % 10] : '');
    if (n < 1000) return EN_U[Math.floor(n / 100)] + ' hundred' + (n % 100 ? ' ' + en(n % 100) : '');
    if (n < 1e6) return en(Math.floor(n / 1000)) + ' thousand' + (n % 1000 ? ' ' + en(n % 1000) : '');
    return en(Math.floor(n / 1e6)) + ' million' + (n % 1e6 ? ' ' + en(n % 1e6) : '');
  }
  const NL_U = ['nul', 'een', 'twee', 'drie', 'vier', 'vijf', 'zes', 'zeven', 'acht', 'negen', 'tien', 'elf', 'twaalf', 'dertien', 'veertien', 'vijftien', 'zestien', 'zeventien', 'achttien', 'negentien'];
  const NL_T = ['', '', 'twintig', 'dertig', 'veertig', 'vijftig', 'zestig', 'zeventig', 'tachtig', 'negentig'];
  function nl(n) {
    if (n < 20) return NL_U[n];
    if (n < 100) { const u = n % 10; return (u ? NL_U[u] + (/e$/.test(NL_U[u]) ? 'ën' : 'en') : '') + NL_T[Math.floor(n / 10)]; }
    if (n < 1000) { const h = Math.floor(n / 100); return (h === 1 ? '' : NL_U[h]) + 'honderd' + (n % 100 ? nl(n % 100) : ''); }
    if (n < 1e6) { const k = Math.floor(n / 1000); return (k === 1 ? '' : nl(k)) + 'duizend' + (n % 1000 ? ' ' + nl(n % 1000) : ''); }
    return nl(Math.floor(n / 1e6)) + ' miljoen' + (n % 1e6 ? ' ' + nl(n % 1e6) : '');
  }
  const DE_U = ['null', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwölf', 'dreizehn', 'vierzehn', 'fünfzehn', 'sechzehn', 'siebzehn', 'achtzehn', 'neunzehn'];
  const DE_T = ['', '', 'zwanzig', 'dreißig', 'vierzig', 'fünfzig', 'sechzig', 'siebzig', 'achtzig', 'neunzig'];
  function de(n) {
    if (n < 20) return DE_U[n];
    if (n < 100) { const u = n % 10; return (u ? (u === 1 ? 'ein' : DE_U[u]) + 'und' : '') + DE_T[Math.floor(n / 10)]; }
    if (n < 1000) { const h = Math.floor(n / 100); return (h === 1 ? '' : DE_U[h]) + 'hundert' + (n % 100 ? de(n % 100) : ''); }
    if (n < 1e6) { const k = Math.floor(n / 1000); return (k === 1 ? '' : de(k).replace(/eins$/, 'ein')) + 'tausend' + (n % 1000 ? de(n % 1000) : ''); }
    return de(Math.floor(n / 1e6)) + ' Millionen' + (n % 1e6 ? ' ' + de(n % 1e6) : '');
  }
  const FR_U = ['zéro', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix', 'onze', 'douze', 'treize', 'quatorze', 'quinze', 'seize', 'dix-sept', 'dix-huit', 'dix-neuf'];
  const FR_T = ['', '', 'vingt', 'trente', 'quarante', 'cinquante', 'soixante', 'soixante', 'quatre-vingt', 'quatre-vingt'];
  function fr(n) {
    if (n < 20) return FR_U[n];
    if (n < 100) {
      const t = Math.floor(n / 10), r = (t === 7 || t === 9) ? n % 20 : n % 10;
      if (n === 80) return 'quatre-vingts';
      if (!r) return FR_T[t];
      return FR_T[t] + ((r === 1 || r === 11) && t !== 8 && t !== 9 ? ' et ' : '-') + FR_U[r];
    }
    if (n < 1000) { const h = Math.floor(n / 100); return (h === 1 ? 'cent' : FR_U[h] + ' cent' + (n % 100 ? '' : 's')) + (n % 100 ? ' ' + fr(n % 100) : ''); }
    if (n < 1e6) { const k = Math.floor(n / 1000); return (k === 1 ? 'mille' : fr(k) + ' mille') + (n % 1000 ? ' ' + fr(n % 1000) : ''); }
    return fr(Math.floor(n / 1e6)) + ' millions' + (n % 1e6 ? ' ' + fr(n % 1e6) : '');
  }
  const TR_U = ['sıfır', 'bir', 'iki', 'üç', 'dört', 'beş', 'altı', 'yedi', 'sekiz', 'dokuz'];
  const TR_T = ['', 'on', 'yirmi', 'otuz', 'kırk', 'elli', 'altmış', 'yetmiş', 'seksen', 'doksan'];
  function tr(n) {
    if (n < 10) return TR_U[n];
    if (n < 100) return TR_T[Math.floor(n / 10)] + (n % 10 ? ' ' + TR_U[n % 10] : '');
    if (n < 1000) { const h = Math.floor(n / 100); return (h === 1 ? '' : TR_U[h] + ' ') + 'yüz' + (n % 100 ? ' ' + tr(n % 100) : ''); }
    if (n < 1e6) { const k = Math.floor(n / 1000); return (k === 1 ? '' : tr(k) + ' ') + 'bin' + (n % 1000 ? ' ' + tr(n % 1000) : ''); }
    return tr(Math.floor(n / 1e6)) + ' milyon' + (n % 1e6 ? ' ' + tr(n % 1e6) : '');
  }
  const BASE = { es, en, nl, de, fr, tr };

  /** Alle gangbare uitspraken van een getal (met varianten zoals un/una, één, ein/eine, a hundred, jaartallen). */
  function words(n, lang) {
    const f = BASE[lang] || es, w = f(n), out = new Set([w]);
    if (lang === 'es') {
      [w.replace(/\buno$/, 'un'), w.replace(/\buno$/, 'una'), w.replace(/veintiuno$/, 'veintiún'), w.replace(/veintiuno$/, 'veintiuna'), w.replace(/ientos\b/g, 'ientas')].forEach(x => out.add(x));
    } else if (lang === 'en') {
      out.add(w.replace(/^one (hundred|thousand)/, 'a $1'));
      out.add(w.replace(/ hundred (?=\w)/, ' hundred and '));
      if ((n >= 1100 && n < 2000 && n % 100) || (n >= 2010 && n < 2100)) out.add(en(Math.floor(n / 100)) + ' ' + (n % 100 < 10 ? 'oh ' + en(n % 100) : en(n % 100)));
    } else if (lang === 'nl') {
      if (n === 1) out.add('één');
      if (n >= 1100 && n < 2000 && n % 100) out.add(nl(Math.floor(n / 100)) + 'honderd' + nl(n % 100));
      out.add(w.replace(/(honderd|duizend)(?=\S)/g, '$1 ').replace(/(en|ën)(twintig|dertig|veertig|vijftig|zestig|zeventig|tachtig|negentig)/g, ' $1 $2').replace(/\s+/g, ' ').trim());
    } else if (lang === 'de') {
      if (n === 1) { out.add('ein'); out.add('eine'); }
      if (n >= 100 && n < 200) out.add('ein' + w);
      if (n >= 1000 && n < 2000) out.add('ein' + w);
      if (n >= 1100 && n < 2000 && n % 100) out.add(de(Math.floor(n / 100)) + 'hundert' + de(n % 100));
    } else if (lang === 'fr') {
      if (n === 1) out.add('une');
      out.add(w.replace(/-/g, ' '));
    }
    return [...out];
  }

  /* ---------- tijden ---------- */
  const TR_V = s => { const v = (s.match(/[aıoueiöü](?=[^aıoueiöü]*$)/) || ['e'])[0]; return { acc: { a: 'ı', ı: 'ı', o: 'u', u: 'u', e: 'i', i: 'i', ö: 'ü', ü: 'ü' }[v], dat: /[aıou]/.test(v) ? 'a' : 'e' }; };
  const trCase = (w, kind) => { const s = w.replace(/dört$/, 'dörd'), v = TR_V(w); return s + (/[aıoueiöü]$/.test(w) ? 'y' : '') + v[kind]; };
  /** De uitspraken van H:MM, met en zonder het uur vooraan (dat is soms al los herkend: «tres 3:30»). */
  function times(H, M, lang) {
    const h = H % 12 || 12, hn = h % 12 + 1, out = [];
    const add = (...xs) => xs.forEach(x => x && out.push(x.replace(/\s+/g, ' ').trim()));
    if (lang === 'es') {
      const w = x => x === 1 ? 'una' : es(x), hw = w(h), nw = w(hn), las = hn === 1 ? 'la una' : 'las ' + nw;
      if (M === 0) add(hw + ' en punto', hw);
      if (M === 15) add(hw + ' y cuarto');
      if (M === 30) add(hw + ' y media');
      if (M === 45) add(nw + ' menos cuarto', 'cuarto para ' + las);
      if (M) add(hw + ' y ' + es(M), hw + ' ' + es(M));
      if (M > 30) add(nw + ' menos ' + es(60 - M), es(60 - M) + ' para ' + las);
      if (H > 12 || H === 0) add(es(H) + (M ? ' ' + es(M) : ' horas'), es(H) + ' horas' + (M ? ' ' + es(M) : ''));
    } else if (lang === 'en') {
      const hw = en(h), nw = en(hn);
      if (M === 0) add(hw + " o'clock", hw);
      if (M === 15) add('quarter past ' + hw, 'a quarter past ' + hw, 'quarter after ' + hw);
      if (M === 30) add('half past ' + hw);
      if (M === 45) add('quarter to ' + nw, 'a quarter to ' + nw, 'quarter of ' + nw);
      if (M) add(hw + ' ' + (M < 10 ? 'oh ' + en(M) : en(M)));
      if (M && M < 30) add(en(M) + ' past ' + hw, en(M) + ' minutes past ' + hw, en(M) + ' after ' + hw);
      if (M > 30) add(en(60 - M) + ' to ' + nw, en(60 - M) + ' minutes to ' + nw);
    } else if (lang === 'nl') {
      const hw = nl(h), nw = nl(hn);
      if (M === 0) add(hw + ' uur', hw);
      if (M === 15) add('kwart over ' + hw);
      if (M === 30) add('half ' + nw);
      if (M === 45) add('kwart voor ' + nw);
      if (M && M < 15) add(nl(M) + ' over ' + hw);
      if (M > 15 && M < 30) add(nl(30 - M) + ' voor half ' + nw);
      if (M > 30 && M < 45) add(nl(M - 30) + ' over half ' + nw);
      if (M > 45) add(nl(60 - M) + ' voor ' + nw);
      if (M) add(hw + ' uur ' + nl(M), nl(H) + ' uur ' + nl(M));
    } else if (lang === 'de') {
      const hw = de(h), nw = de(hn), uhr = x => (x === 1 ? 'ein' : de(x)) + ' Uhr';
      if (M === 0) add(uhr(h), hw, uhr(H));
      if (M === 15) add('Viertel nach ' + hw, 'viertel ' + nw);
      if (M === 30) add('halb ' + nw);
      if (M === 45) add('Viertel vor ' + nw, 'dreiviertel ' + nw);
      if (M && M < 30 && M !== 15) add(de(M) + ' nach ' + hw);
      if (M > 30 && M !== 45) add(de(60 - M) + ' vor ' + nw);
      if (M > 15 && M < 30) add(de(30 - M) + ' vor halb ' + nw);
      if (M > 30 && M < 45) add(de(M - 30) + ' nach halb ' + nw);
      if (M) add(uhr(h) + ' ' + de(M), uhr(H) + ' ' + de(M));
    } else if (lang === 'fr') {
      const hr = x => x === 0 ? 'minuit' : (x === 1 ? 'une heure' : fr(x) + ' heures'), hw = hr(H), hw12 = hr(h), nw = hr(H + 1 === 24 ? 0 : H + 1);
      if (H === 12 && !M) add('midi');
      if (M === 0) add(hw, hw12);
      if (M === 15) add(hw + ' et quart', hw12 + ' et quart');
      if (M === 30) add(hw + ' et demie', hw12 + ' et demie');
      if (M === 45) add(nw + ' moins le quart', nw + ' moins quart', hr(hn) + ' moins le quart');
      if (M) add(hw + ' ' + fr(M), hw12 + ' ' + fr(M));
      if (M > 30) add(nw + ' moins ' + fr(60 - M), hr(hn) + ' moins ' + fr(60 - M));
    } else if (lang === 'tr') {
      const hw = tr(h), nw = tr(hn);
      if (M === 0) add(hw);
      if (M === 30) add(hw + ' buçuk', h === 12 ? 'yarım' : '');
      if (M === 15) add(trCase(hw, 'acc') + ' çeyrek geçiyor', trCase(hw, 'acc') + ' çeyrek geçe');
      if (M === 45) add(trCase(nw, 'dat') + ' çeyrek var', trCase(nw, 'dat') + ' çeyrek kala');
      if (M && M < 30 && M !== 15) add(trCase(hw, 'acc') + ' ' + tr(M) + ' geçiyor', trCase(hw, 'acc') + ' ' + tr(M) + ' geçe');
      if (M > 30 && M !== 45) add(trCase(nw, 'dat') + ' ' + tr(60 - M) + ' var', trCase(nw, 'dat') + ' ' + tr(60 - M) + ' kala');
      if (M) add(hw + ' ' + tr(M), tr(H) + ' ' + tr(M));
    }
    return [...new Set(out)];
  }
  /** De woorden waarmee het uur van H kan beginnen (om een dubbel herkend uur te herkennen: «tres 3:30»). */
  function hourWords(H, lang) {
    const h = H % 12 || 12, s = new Set();
    [h, H].forEach(x => words(x, lang).forEach(w => s.add(w)));
    if (lang === 'es' && h === 1) s.add('una');
    if (lang === 'de') { s.add(de(h).replace(/s$/, '')); }
    if (lang === 'fr') s.add(h === 1 ? 'une heure' : fr(h) + ' heures');
    return [...s];
  }

  const AMPM = {
    es: { a: ['de la mañana', 'de la madrugada'], p: ['de la tarde', 'de la noche'] },
    en: { a: ['a m', 'am', 'in the morning'], p: ['p m', 'pm', 'in the afternoon', 'in the evening', 'at night'] },
    nl: { a: ["'s ochtends", "'s morgens", "'s nachts"], p: ["'s middags", "'s avonds"] },
    de: { a: ['morgens', 'früh', 'vormittags', 'nachts'], p: ['nachmittags', 'abends'] },
    fr: { a: ['du matin'], p: ["de l'après-midi", 'du soir'] },
    tr: { a: ['sabah'], p: ['öğleden sonra', 'akşam'] }
  };
  const PCT = { es: '% por ciento', en: '% percent', nl: '% procent', de: '% Prozent', fr: '% pour cent', tr: 'yüzde %' };
  const CUR = { es: { '€': ['euros'], $: ['dólares', 'pesos'] }, en: { '€': ['euros'], $: ['dollars'] }, nl: { '€': ['euro'], $: ['dollar'] },
    de: { '€': ['Euro'], $: ['Dollar'] }, fr: { '€': ['euros'], $: ['dollars'] }, tr: { '€': ['euro'], $: ['dolar'], '₺': ['lira'] } };

  /* Getallen, tijden, procenten, bedragen en Turkse achtervoegsels (3'te) in herkende tekst. */
  const RE = /(?<c1>[$€₺]\s?)?(?:(?<th>\d{1,2})\s?(?<sep>[:.]|h)\s?(?<tm>\d{2})(?!\d)|(?<h2>\d{1,2})\s?h(?![\p{L}\p{N}])|(?<n>\d{1,3}(?:[.,   ]\d{3})+(?:,\d+)?(?!\d)|\d+(?:[.,]\d+)?))(?<ap>\s?[ap]\.?\s?m\.?(?![\p{L}]))?(?<uhr>\s?(?:uhr|uur)(?![\p{L}]))?(?<pct>\s?%)?(?<c2>\s?[€$₺])?(?<suf>['’][\p{L}]+)?/giu;
  const lastWord = s => (bareS(s).match(/(\S+)\s*$/) || ['', ''])[1];
  const bareS = s => (S.check ? S.check.bare(s) : String(s).toLowerCase());

  /** Deel een herkende zin op in tekst en getal-stukken; elk getal-stuk krijgt al zijn mogelijke uitspraken. */
  function expand(text, lang) {
    text = String(text || ''); const parts = []; let last = 0;
    for (const m of text.matchAll(RE)) {
      const g = m.groups, before = text.slice(last, m.index);
      let cands = [];
      const num = s => +s;
      if (g.th != null || g.h2 != null) {
        const H = num(g.th != null ? g.th : g.h2), M = g.tm != null ? num(g.tm) : 0;
        if (H <= 24 && M < 60) {
          let tt = times(H, M, lang);
          const prev = lastWord(before);
          // het uur is al los herkend («tres 3:30»): dan ook de lezingen zonder dat uur
          const hw = hourWords(H, lang).map(bareS).sort((a, b) => b.length - a.length);
          const dup = hw.find(w => bareS(before).endsWith(w) && (bareS(before).length === w.length || /\s/.test(bareS(before)[bareS(before).length - w.length - 1])));
          if (dup && prev) tt = tt.concat(tt.map(t => { const b = bareS(t); return b.startsWith(dup + ' ') ? t.split(' ').slice(dup.split(' ').length).join(' ') : null; }).filter(Boolean));
          if (g.ap) { const P = (AMPM[lang] || AMPM.es)[/p/i.test(g.ap) ? 'p' : 'a']; tt = tt.concat(...P.map(x => tt.map(t => t + ' ' + x))); }
          if (g.uhr) tt = tt.concat(tt.map(t => t + ' ' + g.uhr.trim()));
          cands = tt;
        }
        // 3.50 / 3,50 kan ook gewoon een getal met decimalen zijn
        if (g.th != null && g.sep !== ':' && g.sep !== 'h') cands = cands.concat(dec(g.th, g.tm, lang));
      } else if (g.n != null) {
        const raw = g.n;
        if (/^\d+$/.test(raw)) cands = words(num(raw), lang);
        else if (/^\d{1,3}([.,   ]\d{3})+$/.test(raw)) cands = words(num(raw.replace(/\D/g, '')), lang);
        if (/^\d+[.,]\d+$/.test(raw)) { const [a, b] = raw.split(/[.,]/); cands = cands.concat(dec(a, b, lang)); }
        if (!cands.length) { const [a, b] = raw.replace(/[.   ](?=\d{3})/g, '').split(','); cands = b ? dec(a, b, lang) : words(num(a.replace(/\D/g, '')), lang); }
        // hetzelfde getal stond er al als woord vlak voor («tres 3»): dan telt het cijfer niet nog eens
        const prev = lastWord(before);
        if (prev && cands.some(c => bareS(c) === prev)) cands = cands.concat(['']);
        if (g.ap) { const P = (AMPM[lang] || AMPM.es)[/p/i.test(g.ap) ? 'p' : 'a']; cands = cands.concat(...P.map(x => cands.map(t => t + ' ' + x))); }
        if (g.uhr) cands = cands.map(t => t + ' ' + g.uhr.trim());
      }
      if (!cands.length) continue;
      if (g.pct) { const p = PCT[lang] || PCT.es; cands = cands.map(c => p.replace('%', c)); }
      const cur = g.c1 || g.c2;
      if (cur) { const names = ((CUR[lang] || CUR.es)[cur.trim()] || ['']); cands = [].concat(...names.map(nm => cands.map(c => (c + ' ' + nm).trim()))); }
      if (g.suf) cands = cands.map(c => c + g.suf.slice(1));
      parts.push(before, [...new Set(cands)]);
      last = m.index + m[0].length;
    }
    parts.push(text.slice(last));
    return parts;
  }
  function dec(a, b, lang) {
    const f = BASE[lang] || es, A = f(+a), B = /^0/.test(b) ? b.split('').map(d => f(+d)).join(' ') : f(+b);
    const w = { es: ['coma', 'punto'], en: ['point'], nl: ['komma'], de: ['Komma'], fr: ['virgule'], tr: ['virgül', 'nokta'] }[lang] || ['coma'];
    return w.map(x => A + ' ' + x + ' ' + B);
  }
  const join = (parts, pick) => parts.map((p, i) => i % 2 ? p[pick[(i - 1) / 2]] : p).join(' ').replace(/\s+/g, ' ').trim();

  /** Hoeveel lijkt wat de spraakherkenning hoorde op de verwachte zin, als je getallen en tijden als woorden leest? */
  function spoken(heard, expected, lang) {
    lang = lang || (S.course && S.course.target) || 'es';
    const sim = S.check.similarity;
    const A = expand(heard, lang), B = expand(expected, lang);
    const nA = (A.length - 1) / 2, nB = (B.length - 1) / 2;
    const base = { score: sim(heard, expected), text: String(heard || '') };
    if (!nA && !nB) return base;
    const pa = new Array(nA).fill(0), pb = new Array(nB).fill(0);
    const score = () => sim(join(A, pa), join(B, pb));
    let best = score();
    // per getal de beste lezing kiezen terwijl de rest vast blijft; twee rondes is genoeg
    for (let round = 0; round < 2; round++) {
      [[A, pa], [B, pb]].forEach(([P, pick]) => pick.forEach((_, k) => {
        const cands = P[2 * k + 1]; let bk = pick[k];
        cands.forEach((_, c) => { pick[k] = c; const s = score(); if (s > best) { best = s; bk = c; } });
        pick[k] = bk;
      }));
    }
    return best > base.score ? { score: best, text: join(A, pa) } : base;
  }

  S.Getallen = { words, times, expand, spoken };
  if (S.check) S.check.spoken = spoken;
})(window.SPT);
