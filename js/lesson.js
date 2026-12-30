/* Lesmotor: toont items één voor één, controleert antwoorden en geeft feedback. */
(function (S) {
  'use strict';
  const { U, Speech, Sound } = S;
  const h = U.h;

  // Engels voor Nederlanders: lof en instructies in het Engels (de doeltaal); anders in het Spaans.
  // Lof en «bijna» in de doeltaal (net als de tabnamen): Spaans in de Spaanse cursus, Engels bij Engels, Nederlands bij Nederlands.
  const PRAISES = {
    es: ['¡Muy bien!', '¡Excelente!', '¡Eso es!', '¡Perfecto!', '¡Bien hecho!', '¡Genial!', '¡Correcto!', '¡Así se hace!'],
    en: ['Well done!', 'Excellent!', 'Spot on!', 'Perfect!', 'Nice one!', 'Great!', 'Correct!', 'Brilliant!'],
    nl: ['Heel goed!', 'Uitstekend!', 'Precies!', 'Perfect!', 'Goed gedaan!', 'Top!', 'Klopt!', 'Zo doe je dat!'],
    de: ['Sehr gut!', 'Ausgezeichnet!', 'Genau!', 'Perfekt!', 'Gut gemacht!', 'Super!', 'Richtig!', 'Toll!'],
    fr: ['Très bien !', 'Excellent !', 'C’est ça !', 'Parfait !', 'Bien joué !', 'Génial !', 'Correct !', 'Bravo !'],
    tr: ['Çok güzel!', 'Harika!', 'Aynen öyle!', 'Mükemmel!', 'Aferin!', 'Süper!', 'Doğru!', 'Bravo!']
  };
  const OOPSES = { es: ['Casi…', 'No exactamente', 'Ups…', 'Todavía no'], en: ['Almost…', 'Not quite', 'Oops…', 'Not yet'], nl: ['Bijna…', 'Niet helemaal', 'Oeps…', 'Nog niet'], de: ['Fast…', 'Nicht ganz', 'Hoppla…', 'Noch nicht'],
    fr: ['Presque…', 'Pas tout à fait', 'Oups…', 'Pas encore'],
    tr: ['Neredeyse…', 'Tam değil', 'Hay aksi…', 'Henüz değil'] };
  // beheersingssymbool bij elke vraag (zelfde grenzen en symbolen als Mijn woordenschat)
  const ST_RANK = { new: 0, learning: 1, known: 2, mastered: 3 };
  const ST_LABEL = { new: 'nieuw', learning: 'aan het leren', known: 'bekend', mastered: 'beheerst' };
  const ST_ICON = s => s === 'new' ? '🆕' : S.SRS.ICON[s];
  const ST_HELP = {
    new: '🆕 Nieuw: dit heb je nog niet in je herhaling.',
    learning: '🌱 Aan het leren: komt binnen een week terug.',
    known: '🌳 Bekend: zo vaak goed dat het pas over een week of later terugkomt.',
    mastered: '⭐ Beheerst: je weet het na 3 weken of langer nog.'
  };
  const PRAISE = PRAISES[S.course.target] || (S.course.ui === 'nl' ? PRAISES.nl : PRAISES.es);
  const OOPS = OOPSES[S.course.target] || (S.course.ui === 'nl' ? OOPSES.nl : OOPSES.es);
  /* Instructies in de doeltaal (bij «uitleg in de doeltaal», standaard vanaf B1) voor cursussen met Nederlandse uitleg.
     Nieuwe doeltaal: hier een rij; zonder rij blijven de instructies Nederlands. */
  const T_X = {
    en: {
      check: 'Check', next: 'Continue', skip: 'Skip', gotit: 'Got it', choose: 'Choose the right answer', fill: 'Fill in the gap', translate: 'Translate into English',
      aslesson: 'Translate as in the lesson', order: 'Put the sentence in order', match: 'Match the pairs', listen: 'Listen and type what you hear', speak: 'Say it out loud',
      conj: 'Conjugate the verb', type: 'Type in English', meaning: 'What does this mean?', howsay: 'How do you say this in English?', hear: 'What do you hear?',
      newword: 'New word', correct: 'Correct answer', retype: 'Type the correct answer', write: 'Writing task',
      typehere: 'Type the correct answer…', rightafter: 'It was right after all!', lessonsays: 'The lesson says: '
    },
    de: {
      check: 'Prüfen', next: 'Weiter', skip: 'Überspringen', gotit: 'Verstanden', choose: 'Wähle die richtige Antwort', fill: 'Ergänze die Lücke', translate: 'Übersetze ins Deutsche',
      aslesson: 'Übersetze wie in der Lektion', order: 'Bringe den Satz in die richtige Reihenfolge', match: 'Verbinde die Paare', listen: 'Hör zu und schreib, was du hörst', speak: 'Sag es laut',
      conj: 'Konjugiere das Verb', type: 'Schreib auf Deutsch', meaning: 'Was bedeutet das?', howsay: 'Wie sagt man das auf Deutsch?', hear: 'Was hörst du?',
      newword: 'Neues Wort', correct: 'Richtige Antwort', retype: 'Schreib die richtige Antwort ab', write: 'Schreibaufgabe',
      typehere: 'Schreib die richtige Antwort…', rightafter: 'Es war doch richtig!', lessonsays: 'In der Lektion steht: '
    },
    fr: {
      check: 'Vérifier', next: 'Continuer', skip: 'Passer', gotit: 'Compris', choose: 'Choisis la bonne réponse', fill: 'Complète', translate: 'Traduis en français',
      aslesson: 'Traduis comme dans la leçon', order: 'Remets la phrase dans l’ordre', match: 'Associe les paires', listen: 'Écoute et écris ce que tu entends', speak: 'Dis-le à voix haute',
      conj: 'Conjugue le verbe', type: 'Écris en français', meaning: 'Qu’est-ce que ça veut dire ?', howsay: 'Comment dit-on en français ?', hear: 'Qu’est-ce que tu entends ?',
      newword: 'Nouveau mot', correct: 'Bonne réponse', retype: 'Recopie la bonne réponse', write: 'Exercice d’écriture',
      typehere: 'Écris la bonne réponse…', rightafter: 'C’était juste, finalement !', lessonsays: 'Dans la leçon : '
    },
    tr: {
      check: 'Kontrol et', next: 'Devam', skip: 'Geç', gotit: 'Anladım', choose: 'Doğru cevabı seç', fill: 'Boşluğu doldur', translate: 'Türkçeye çevir',
      aslesson: 'Dersteki gibi çevir', order: 'Cümleyi sıraya koy', match: 'Çiftleri eşleştir', listen: 'Dinle ve duyduğunu yaz', speak: 'Yüksek sesle söyle',
      conj: 'Fiili çek', type: 'Türkçe yaz', meaning: 'Bu ne demek?', howsay: 'Bu Türkçede nasıl söylenir?', hear: 'Ne duyuyorsun?',
      newword: 'Yeni kelime', correct: 'Doğru cevap', retype: 'Doğru cevabı yaz', write: 'Yazma görevi',
      typehere: 'Doğru cevabı yaz…', rightafter: 'Aslında doğruydu!', lessonsays: 'Derste şöyle yazıyor: '
    }
  };
  const T_EN = (S.course.ui === 'nl' && T_X[S.course.target]) || null, EN = !!T_EN;

  function esMode() {
    if (S.course.ui !== 'nl') return false; // uitleg staat al in het Spaans
    const e = S.Store.state.settings.explain;
    if (e === 'es') return true;
    if (e === 'nl' || e === 'mix') return false;
    const cur = S.C.get(S.Store.state.current);
    return !!(cur && cur.level >= 'B1');
  }
  const T_ = {
    check: ['Controleer', 'Comprobar'], next: ['Verder', 'Continuar'], skip: ['Overslaan', 'Saltar'], gotit: ['Begrepen', 'Entendido'],
    choose: ['Kies het juiste antwoord', 'Elige la respuesta correcta'], fill: ['Vul in', 'Completa'], translate: ['Vertaal naar het Spaans', 'Traduce al español'], aslesson: ['Vertaal zoals in de les', 'Traduce como en la lección'],
    order: ['Zet de zin in de juiste volgorde', 'Ordena la frase'], match: ['Koppel de paren', 'Une las parejas'], listen: ['Luister en typ wat je hoort', 'Escucha y escribe'],
    speak: ['Zeg het hardop', 'Dilo en voz alta'], conj: ['Vervoeg het werkwoord', 'Conjuga el verbo'], type: ['Typ in het Spaans', 'Escribe en español'],
    meaning: ['Wat betekent dit?', '¿Qué significa?'], howsay: ['Hoe zeg je dit in het Spaans?', '¿Cómo se dice en español?'], hear: ['Wat hoor je?', '¿Qué escuchas?'],
    newword: ['Nieuw woord', 'Palabra nueva'], correct: ['Juiste antwoord', 'Respuesta correcta'], retype: ['Typ het juiste antwoord over', 'Copia la respuesta correcta'], write: ['Schrijfopdracht', 'Tarea de escritura']
  };
  function T(k) { const v = T_[k]; return v ? (esMode() ? (EN ? T_EN[k] || v[1] : v[1]) : v[0]) : k; }
  const Q_MAP = { 'Wat betekent dit?': 'meaning', 'Hoe zeg je dit in het Spaans?': 'howsay', 'Wat hoor je?': 'hear', 'Typ in het Spaans': 'type', 'Vertaal naar het Spaans': 'translate', 'Vertaal zoals in de les': 'aslesson', 'Vervoeg': 'conj' };

  /* 🔊 normaal, 🐢 langzaam. Tik je nog eens op de 🐢, dan wordt het een 🐌: heel langzaam (en dat blijft hij bij deze vraag). */
  function speakBtn(text, opt = {}) {
    if (!Speech.canSpeak() || !text) return null;
    if (!opt.slow) return h('button', { class: 'icon-btn speak' + (opt.big ? ' big' : ''), type: 'button', title: 'Beluister', 'aria-label': 'Beluister', onclick: (e) => { e.stopPropagation(); Speech.say(text, opt); } }, '🔊');
    let level = 1;
    const btn = h('button', { class: 'icon-btn speak slow' + (opt.big ? ' big' : ''), type: 'button', title: 'Langzaam (tik nog eens: nog langzamer)', 'aria-label': 'Langzaam beluisteren', onclick: (e) => {
      e.stopPropagation();
      Speech.say(text, Object.assign({}, opt, { slow: level }));
      if (level === 1) { level = 2; btn.textContent = '🐌'; btn.title = 'Heel langzaam beluisteren'; btn.setAttribute('aria-label', 'Heel langzaam beluisteren'); btn.classList.add('slower'); }
    } }, '🐢');
    return btn;
  }
  /* ⓘ Uitleg zonder AI (content/uitleg.js): een knopje dat vooraf geschreven toelichting openklapt. Kost geen tokens. */
  function noteToggle(notes, opt = {}) {
    if (!notes || !notes.length) return null;
    const box = h('div', { class: 'xi-box' + (opt.open ? '' : ' hidden') },
      opt.head ? h('div', { class: 'xi-head' }, opt.head) : null,
      notes.map(n => n.uz ? uitzBox([n]) : h('div', { class: 'xi-note' }, n.t ? h('div', { class: 'xi-t', lang: 'es' }, n.t) : null, h('div', { html: n.html }))));
    if (S.Begrippen) S.Begrippen.decorate(box);
    const btn = h('button', { class: opt.label ? 'btn small ghost xi-more' : 'xi-btn', type: 'button', title: 'Uitleg (gratis, zonder AI)', 'aria-label': 'Uitleg bij deze zin', 'aria-expanded': String(!!opt.open), onclick: e => {
      e.stopPropagation();
      const open = box.classList.toggle('hidden') === false;
      btn.classList.toggle('on', open); btn.setAttribute('aria-expanded', String(open));
    } }, opt.label || 'i');
    if (opt.open) btn.classList.add('on');
    return { btn, box };
  }
  /* Vertaling per zin: een rond knopje met de taal van de uitleg (NL) naast 🔊. Tik = deze zin vertaald, nog eens = weer weg. */
  const TR_LABEL = (S.course.ui || 'nl').toUpperCase();
  function trToggle(fn) {
    return h('button', { class: 'tr-btn', type: 'button', title: 'Vertaling van deze zin', 'aria-label': 'Vertaling van deze zin', 'aria-pressed': 'false', onclick: e => { e.stopPropagation(); fn(); } }, TR_LABEL);
  }
  /* Tik op een woord: de betekenis (js/gloss.js). Uitdrukkingen uit de lessen lichten samen op. */
  function wordTaps(el, opt) {
    if (!S.Gloss) return;
    S.Gloss.decorate(el, S.Gloss.phrases(el.textContent), Object.assign({ lessonFirst: true }, opt));
    el.classList.add('tw-soft');
  }
  const findNotes = (text, opt = {}) => {
    const out = S.Uitleg ? S.Uitleg.find(text, opt) : opt.extra ? [{ html: opt.extra }] : []; // andere cursussen: alleen de uitleg uit de lesstof zelf
    // ⚠️ uitzonderingen in deze zin (woorden en constructies) komen er herkenbaar bij
    if (!opt.noUitz && S.Uitz) S.Uitz.forText(text, opt.seen).forEach(u => out.push({ uz: true, t: u.t, html: u.html }));
    return out;
  };
  /* ⚠️ Uitzondering: herkenbaar blok met de reden (js/uitzonderingen.js). Mark wil uitzonderingen altijd duidelijk benoemd zien. */
  function uitzBox(list) {
    if (!list || !list.length) return null;
    const box = h('div', { class: 'uitz', role: 'note' }, h('div', { class: 'uz-head' }, S.Uitz ? S.Uitz.label() : '⚠️ Uitzondering'),
      list.map(u => h('div', { class: 'uz-item' }, u.t ? h('div', { class: 'uz-t', lang: S.course.target }, u.t) : null, h('div', { class: 'uz-html', html: u.html }))));
    if (S.Begrippen) S.Begrippen.decorate(box); // 📖 begrippen tikbaar
    return box;
  }
  S.uitzBox = uitzBox;

  // Speciale tekens van de doeltaal. Engels heeft ze niet nodig: dan blijft de balk leeg en verborgen.
  const ACCENTS = { es: ['á', 'é', 'í', 'ó', 'ú', 'ñ', 'ü', '¿', '¡'], en: [], nl: ['é', 'ë', 'ï', 'ö', 'ü', 'è'], de: ['ä', 'ö', 'ü', 'ß', 'Ä', 'Ö', 'Ü'],
    fr: ['é', 'è', 'ê', 'à', 'â', 'ç', 'ù', 'û', 'î', 'ï', 'ô', 'œ', 'ë'],
    tr: ['ç', 'ğ', 'ı', 'ö', 'ş', 'ü', 'İ', 'â'] };
  function accentBar(target) {
    const chars = ACCENTS[S.course.target] || [];
    if (!chars.length) return h('div', { class: 'accent-bar', hidden: true });
    return h('div', { class: 'accent-bar', role: 'toolbar', 'aria-label': 'Speciale tekens' },
      chars.map(c => h('button', { type: 'button', tabindex: '-1', onmousedown: e => e.preventDefault(), onclick: () => {
        const input = typeof target === 'function' ? target() : target; if (!input) return;
        const s = input.selectionStart ?? input.value.length, e = input.selectionEnd ?? input.value.length;
        input.value = input.value.slice(0, s) + c + input.value.slice(e);
        input.focus(); input.setSelectionRange(s + 1, s + 1); input.dispatchEvent(new Event('input'));
      } }, c)));
  }
  /* Invulzin met 🔊: de zin wordt voorgelezen met een stilte op de plek van het gat (Speech.sayGap).
     Is het gat al ingevuld, dan hoor je de hele zin. Zet hem ook meteen aan bij een nieuwe vraag (als voorlezen aan staat). */
  function gapSpeak(it, sent, ctx) {
    if (!Speech.canSpeak() || !it.sentence) return null;
    const play = slow => {
      const bl = sent.querySelector('.blank.filled');
      if (bl) Speech.say(it.sentence.replace('___', bl.textContent), { slow }); else Speech.sayGap(it.sentence, { slow });
    };
    if (S.Store.state.settings.autoSpeak) { const t = setTimeout(() => { if (!ctx.answered()) Speech.sayGap(it.sentence); }, 300); ctx.onLeave(() => clearTimeout(t)); }
    ctx.onLeave(() => Speech.stop());
    let level = 1;
    const slow = h('button', { class: 'icon-btn speak slow', type: 'button', title: 'Langzaam', 'aria-label': 'Langzaam beluisteren', onclick: e => { e.stopPropagation(); play(level); if (level === 1) { level = 2; slow.textContent = '🐌'; } } }, '🐢');
    return h('div', { class: 'row gap gap-say' },
      h('button', { class: 'icon-btn speak', type: 'button', title: 'Beluister de zin', 'aria-label': 'Beluister de zin', onclick: e => { e.stopPropagation(); play(0); } }, '🔊'), slow);
  }
  function sentenceEl(s, fillWith) {
    const el = h('div', { class: 'sentence' });
    const partsArr = String(s).split('___');
    partsArr.forEach((p, i) => {
      el.append(p);
      if (i < partsArr.length - 1) el.append(h('span', { class: 'blank' + (fillWith ? ' filled' : '') }, fillWith || ' '));
    });
    return el;
  }
  /* 👆 Eerst denken, dan antwoorden (Lupe-voorstellen 22 dec). Een oefening kan een stap vóór het antwoord hebben:
     - mark: { w, q?, ok? } → tik in de zin op het woord dat beslist (bv. het lidwoord las/los ná gustar);
     - pre:  { q, o: [goed, fout…], no?: [uitleg per fout], ok? } → kies eerst de reden (bv. «p-e-dir: e → i»).
     Pas daarna gaat het invulveld (of de keuzeknoppen) open. Een foute tik telt niet als fout antwoord: je probeert opnieuw.
     preStep(it, sent, onDone) → { el, done(), keys } of null. */
  const plainW = w => S.check.bare(String(w || '').toLowerCase()).replace(/[^a-zñ]/g, '');
  function preStep(it, sent, onDone) {
    if (!it.mark && !it.pre) return null;
    const box = h('div', { class: 'pre-step', 'data-notr': '' });
    const st = h('div', { class: 'pre-st small', 'aria-live': 'polite' });
    let finished = false, keys = null;
    const finish = (msg) => {
      if (finished) return; finished = true;
      box.classList.add('pre-done'); st.className = 'pre-st small pre-ok'; st.innerHTML = '✅ ' + msg;
      onDone();
    };
    if (it.mark && sent) {
      const m = it.mark, want = [].concat(m.w).map(plainW);
      box.append(h('div', { class: 'pre-q' }, '👆 ' + (m.q || 'Tik eerst in de zin op het woord dat beslist.')));
      sent.classList.add('mk-sent');
      [...sent.childNodes].forEach(n => {
        if (n.nodeType !== 3) return;
        const frag = document.createDocumentFragment();
        String(n.textContent).split(/([A-Za-zÀ-ÿñÑ]+)/).forEach((p, i) => {
          if (!p) return;
          if (i % 2 === 0) { frag.append(p); return; }
          const b = h('button', { class: 'mk-w', type: 'button', lang: 'es', onclick: () => {
            if (finished) return;
            if (want.includes(plainW(p))) {
              b.classList.add('mk-ok'); sent.querySelectorAll('.mk-w').forEach(x => { x.disabled = true; });
              finish(m.ok || ('Goed: <b>' + p + '</b> beslist.'));
            } else {
              b.classList.add('mk-bad'); setTimeout(() => b.classList.remove('mk-bad'), 600);
              st.className = 'pre-st small pre-bad'; st.innerHTML = '🤔 <b>' + p + '</b> is het niet. ' + (m.bad || 'Kijk naar het woord ná het gat.');
            }
          } }, p);
          frag.append(b);
        });
        n.replaceWith(frag);
      });
    } else if (it.pre) {
      const p = it.pre, good = p.o[0];
      const order = U.shuffle(p.o.map((o, i) => [o, i]));
      box.append(h('div', { class: 'pre-q' }, '🤔 ' + p.q));
      const opts = h('div', { class: 'options one-col pre-opts' });
      const btns = order.map(([o, i], k) => h('button', { class: 'opt', type: 'button', onclick: () => {
        if (finished || btns[k].disabled) return;
        if (o === good) { btns.forEach(x => { x.disabled = true; if (x !== btns[k]) x.hidden = true; }); btns[k].classList.add('right'); finish(p.ok || ('Goed gekozen: ' + o)); }
        else { btns[k].classList.add('wrong'); btns[k].disabled = true; st.className = 'pre-st small pre-bad'; st.innerHTML = '🤔 ' + ((p.no && p.no[i - 1]) || 'Dat is het niet. Kies nog eens.'); }
      } }, h('span', { class: 'k' }, k + 1), h('span', {}, o)));
      opts.append(...btns); box.append(opts);
      keys = k => { const n = +k; if (!finished && n >= 1 && n <= btns.length) btns[n - 1].click(); };
    } else return null;
    box.append(st);
    return { el: box, done: () => finished, keys };
  }

  /* Hint en "Ik weet het niet" onder een typvraag. Onthulvolgorde (eerste letter + streepjes, dan klinkers,
     dan één medeklinker per woord per hint) staat in js/hint.js, voor alle cursussen. */
  const hintMask = (ans, n) => S.Hint.mask(ans, n);
  // sneltoetsen: Ctrl+H = hint, Ctrl+I = ik weet het niet (werkt ook tijdens het typen, ook op een iPad-toetsenbord)
  const KEY_HINT = 'h', KEY_DK = 'i', KEY_SKIP = 'o'; // Ctrl+O = overtypen na een fout overslaan
  function typeHelp(inp, ctx, answer, onDontKnow) {
    let n = 0;
    const kbd = k => h('kbd', { class: 'kbd-hint', 'aria-hidden': 'true' }, '⌃' + k.toUpperCase());
    const hintLine = h('div', { class: 'type-hint hidden', lang: (S.course && S.course.target) || 'es', 'aria-live': 'polite' });
    const hintLabel = h('span', null, '💡 Hint');
    const hint = () => {
      const a = answer(); const { max } = hintMask(a, 0);
      if (n >= max) return;
      n++; const r = hintMask(a, n);
      hintLine.textContent = '💡 ' + r.text; hintLine.classList.remove('hidden');
      hintLabel.textContent = n >= max ? '💡 Geen hints meer' : r.next === 'vowels' ? '💡 Klinkers erbij' : '💡 Nog een letter';
      hintBtn.disabled = n >= max;
      inp.focus({ preventScroll: true });
    };
    const hintBtn = h('button', { class: 'btn ghost small', type: 'button', title: 'Sneltoets: Ctrl+H', onclick: hint }, hintLabel, kbd(KEY_HINT));
    const dontKnow = () => { if (ctx.answered()) return; inp.disabled = true; row.classList.add('hidden'); onDontKnow(); };
    const dkBtn = h('button', { class: 'btn ghost small', type: 'button', title: 'Sneltoets: Ctrl+I', onclick: dontKnow }, '🤷 Ik weet het niet', kbd(KEY_DK));
    const row = h('div', { class: 'type-help' }, ctx.mode === 'exam' ? null : hintBtn, dkBtn);
    const onKey = e => {
      if (!e.ctrlKey || e.metaKey || e.altKey || ctx.answered() || row.classList.contains('hidden') || !row.isConnected) return;
      const k = (e.key || '').toLowerCase();
      if (k === KEY_HINT && ctx.mode !== 'exam') { e.preventDefault(); e.stopPropagation(); hint(); }
      else if (k === KEY_DK) { e.preventDefault(); e.stopPropagation(); dontKnow(); }
    };
    document.addEventListener('keydown', onKey, true);
    if (ctx.onLeave) ctx.onLeave(() => document.removeEventListener('keydown', onKey, true));
    return { el: h('div', null, hintLine, row), hints: () => n, done: () => row.classList.add('hidden') };
  }
  /* ---------- vervoegen: kaart met uitleg + mini-tabel ---------- */
  // Nederlandse tegenwoordige tijd van veelgebruikte werkwoorden: ik · jij · hij/zij · wij · zij/jullie
  const NL_PRES = {
    ser: 'ben bent is zijn zijn', estar: 'ben bent is zijn zijn', tener: 'heb hebt heeft hebben hebben', ir: 'ga gaat gaat gaan gaan',
    hacer: 'doe doet doet doen doen', poder: 'kan kunt kan kunnen kunnen', querer: 'wil wilt wil willen willen', venir: 'kom komt komt komen komen',
    decir: 'zeg zegt zegt zeggen zeggen', saber: 'weet weet weet weten weten', dar: 'geef geeft geeft geven geven', ver: 'zie ziet ziet zien zien',
    hablar: 'spreek spreekt spreekt spreken spreken', comer: 'eet eet eet eten eten', vivir: 'woon woont woont wonen wonen',
    trabajar: 'werk werkt werkt werken werken', beber: 'drink drinkt drinkt drinken drinken', escribir: 'schrijf schrijft schrijft schrijven schrijven',
    leer: 'lees leest leest lezen lezen', dormir: 'slaap slaapt slaapt slapen slapen', comprar: 'koop koopt koopt kopen kopen',
    necesitar: 'heb … nodig|hebt … nodig|heeft … nodig|hebben … nodig|hebben … nodig', estudiar: 'studeer studeert studeert studeren studeren',
    llamarse: 'heet heet heet heten heten', salir: 'ga uit|gaat uit|gaat uit|gaan uit|gaan uit', jugar: 'speel speelt speelt spelen spelen',
    conocer: 'ken kent kent kennen kennen', pedir: 'vraag om|vraagt om|vraagt om|vragen om|vragen om', pensar: 'denk denkt denkt denken denken'
  };
  const NL_PRON = ['ik', 'jij', 'hij / zij', 'wij', 'zij / jullie'];
  function nlForm(verb, tense, p) {
    if (tense !== 'pres' || !NL_PRES[verb]) return null;
    const raw = NL_PRES[verb]; const f = (raw.includes('|') ? raw.split('|') : raw.split(' '))[p];
    return NL_PRON[p] + ' ' + f;
  }
  function conjCard(it, ctx) {
    const { verb, tense, person: p } = it.conj;
    const Tn = S.conj.TENSES[tense] || {};
    const info = S.conj.info(verb) || {};
    const pNl = S.conj.personNl ? S.conj.personNl(tense, p) : '';
    const nl = nlForm(verb, tense, p);
    const imper = tense === 'imper' || tense === 'neg';
    // invulzin: "tú ___"  (bij gebiedende wijs: "¡___!  (tú)")
    const blank = h('span', { class: 'blank' }, ' ');
    const frame = h('div', { class: 'conj-frame', lang: 'es' }, imper ? ['¡', blank, '! ', h('span', { class: 'cf-pron small' }, '(' + it.person + ')')] : [h('span', { class: 'cf-pron' }, it.person), ' ', blank]);
    // voorbeeld met een andere persoon, zodat je het patroon ziet
    let ex = null;
    if (ctx.mode !== 'exam') {
      const tbl = S.conj.table(verb, tense) || [];
      const q = S.conj.personsFor(tense).find(i => i !== p && tbl[i]);
      if (q != null) {
        const exNl = nlForm(verb, tense, q);
        ex = h('div', { class: 'conj-ex' }, 'Voorbeeld: ', h('b', { lang: 'es' }, (imper ? '¡' + tbl[q] + '! (' + S.conj.personLabel(tense, q) + ')' : S.conj.personLabel(tense, q).split(' / ')[0] + ' ' + tbl[q])), exNl ? ' = ' + exNl : '');
      }
    }
    const el = h('div', { class: 'conj-card' },
      h('div', { class: 'verb', lang: 'es' }, verb),
      info.nl ? h('div', { class: 'conj-mean' }, '= ' + info.nl) : null,
      h('div', { class: 'conj-facts' },
        h('div', { class: 'cf' }, h('span', { class: 'cf-k' }, 'Wie?'), h('span', { class: 'person' }, it.person), pNl ? h('span', { class: 'cf-nl' }, '= ' + pNl) : null),
        h('div', { class: 'cf' }, h('span', { class: 'cf-k' }, 'Tijd?'), h('span', { class: 'cf-t', lang: 'es' }, Tn.es || ''), h('span', { class: 'cf-nl' }, '= ' + (Tn.nl || '')))),
      Tn.tip ? h('div', { class: 'conj-tip' }, '💡 ' + Tn.tip.charAt(0).toUpperCase() + Tn.tip.slice(1)) : null,
      h('div', { class: 'conj-ask' }, 'Vul de juiste vorm in:'),
      frame,
      h('div', { class: 'conj-nl' }, nl ? '🇳🇱 ' + nl : '🇳🇱 ' + (pNl || it.person) + ' + ‘' + (info.nl || verb) + '’'),
      ex);
    return { el, frame };
  }
  function conjTable(it) {
    const { verb, tense, person: p } = it.conj;
    const tbl = S.conj.table(verb, tense) || [];
    const Tn = S.conj.TENSES[tense] || {};
    const rows = S.conj.personsFor(tense).filter(i => tbl[i]).map(i => h('tr', { class: i === p ? 'me' : '' },
      h('td', { class: 'ct-p', lang: 'es' }, S.conj.personLabel(tense, i)),
      h('td', { class: 'ct-f', lang: 'es' }, tbl[i]),
      h('td', { class: 'ct-nl' }, nlForm(verb, tense, i) || S.conj.personNl(tense, i))));
    return h('div', { class: 'conj-table' },
      h('div', { class: 'ct-title' }, '📋 ', h('b', { lang: 'es' }, verb), ' · ' + (Tn.es || '') + ' = ' + (Tn.nl || '')),
      h('table', null, h('tbody', null, rows)));
  }
  /* Invulzin met een werkwoord tussen haakjes («Mis padres ___ a las ocho.» (cenar)): welke vorm (tijd + persoon)
     wordt er gevraagd? Dan gaat de uitleg na een fout over dát werkwoord, niet over een ander stukje van de zin. */
  function gapVerb(it) {
    const v = it && it.sentence && !it.conj && typeof it.h === 'string' ? it.h.trim().toLowerCase() : '';
    if (!/^[a-záéíóúñü]+(ar|er|ir|ír)(se)?$/.test(v) || !S.conj.info(v)) return null;
    const want = (it.answers || []).map(a => S.check.bare(a));
    const tenses = ['pres', ...Object.keys(S.conj.TENSES).filter(t => t !== 'pres')];
    for (const tense of tenses) {
      let tbl = null; try { tbl = S.conj.table(v, tense); } catch (e) { tbl = null; }
      if (!tbl) continue;
      const p = S.conj.personsFor(tense).find(i => tbl[i] && want.includes(S.check.bare(tbl[i])));
      if (p != null) return { verb: v, tense, person: p };
    }
    return null;
  }
  function gapVerbNote(it, r, gv) {
    const info = S.conj.info(gv.verb) || {};
    const Tn = S.conj.TENSES[gv.tense] || {};
    const user = S.check.bare(r.user || '');
    // het onderwerp vóór het gat (kort, zonder leestekens): «Mis padres»
    const before = (it.sentence.split('___')[0] || '').trim();
    const subj = before && before.split(/\s+/).length <= 3 && !/[.,;:¿?¡!]/.test(before) ? before : '';
    const lines = [];
    if (user && user !== S.check.bare(gv.verb) && /(ar|er|ir|ír)(se)?$/.test(user) && S.conj.info(user))
      lines.push(h('div', null, '🔀 Jij typte ', h('b', { lang: 'es' }, r.user), (S.conj.info(user).nl ? ' (' + S.conj.info(user).nl + ')' : ''), ': dat is een ander werkwoord, en nog niet vervoegd. Tussen haakjes staat ', h('b', { lang: 'es' }, gv.verb), '.'));
    else if (user && user === S.check.bare(gv.verb))
      lines.push(h('div', null, '✍️ Je typte het hele werkwoord. Vervoeg het nog: welke vorm hoort bij het onderwerp?'));
    lines.push(h('div', null, '🔤 ', h('b', { lang: 'es' }, gv.verb), (info.nl ? ' = ' + info.nl : ''), ' · ' + (Tn.es || '') + '. ',
      subj ? h('span', null, h('i', { lang: 'es' }, subj), ' = ') : 'Hier hoort de vorm bij ', h('b', { lang: 'es' }, S.conj.personLabel(gv.tense, gv.person)),
      ' → ', h('b', { lang: 'es' }, r.expected), '.'));
    return h('div', { class: 'fb-verb' }, lines, conjTable({ conj: gv }));
  }
  /* Zin met de goede woorden van de vorige poging al ingevuld: alleen de foute woorden zijn vakjes.
     keep = { a: goede antwoord, k: nummers van de woorden die al goed waren }. */
  function partialInput(keep, ctx) {
    const segs = S.check.words(keep.a), kept = new Set(keep.k), inputs = [];
    let current = null;
    const el = h('div', { class: 'partial', lang: 'es' });
    segs.forEach((seg, i) => {
      if (i % 2 === 0) { if (seg) el.append(h('span', { class: 'p-sep' }, seg)); return; }
      const wi = (i - 1) / 2;
      if (kept.has(wi)) { el.append(h('span', { class: 'p-word' }, seg)); return; }
      const inp = h('input', { class: 'p-input', type: 'text', autocomplete: 'off', autocorrect: 'off', autocapitalize: 'off', spellcheck: 'false', lang: 'es', enterkeyhint: inputs.length ? 'done' : 'next',
        'aria-label': 'Woord ' + (wi + 1), style: 'width:' + Math.max(3, [...seg].length + 1.5) + 'ch' });
      inp.dataset.i = i;
      inp.addEventListener('focus', () => { current = inp; });
      inp.addEventListener('input', () => ctx.can(inputs.every(x => x.value.trim())));
      inp.addEventListener('keydown', e => {
        // Enter of spatie in een vakje: door naar het volgende lege vakje
        if ((e.key === 'Enter' || e.key === ' ') && !inputs.every(x => x.value.trim())) {
          const next = inputs.find((x, n) => n > inputs.indexOf(inp) && !x.value.trim()) || inputs.find(x => !x.value.trim());
          if (next && next !== inp) { e.preventDefault(); e.stopPropagation(); next.focus(); }
          else if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); }
        }
      });
      inputs.push(inp); el.append(inp);
    });
    if (inputs.length) inputs[inputs.length - 1].enterKeyHint = 'done';
    return {
      el, inputs,
      current: () => current || inputs[0],
      focus: () => { const f = inputs.find(x => !x.value.trim()) || inputs[0]; if (f) f.focus({ preventScroll: true }); },
      value: () => segs.map((seg, i) => { const inp = inputs.find(x => +x.dataset.i === i); return inp ? inp.value.trim() : seg; }).join(''),
      set disabled(v) { inputs.forEach(x => { x.disabled = v; }); },
      mark: (user, answers) => {
        // na controleren: per vakje laten zien of het nu goed is
        const p = S.check.parts(user, answers);
        if (!p || p.a !== keep.a) return;
        inputs.forEach(x => { const wi = (+x.dataset.i - 1) / 2; x.classList.add(p.st[wi] === 'bad' ? 'bad' : 'ok'); });
      }
    };
  }
  /* Rood woord in een deel dat je ook mag weglaten («A ellos les encanta…» / «Les encanta…»)? Zeg dat dat hele stuk weg mag,
     maar dat het compleet moet als je het wel schrijft: «ellos» zonder «A» blijft fout. Geeft { drop, v } of null. */
  function optionalPart(p, answers) {
    if (!p || !p.a || !Array.isArray(answers)) return null;
    const ew = S.check.words(p.a).filter((_, i) => i % 2), eb = ew.map(w => S.check.bare(w));
    for (const ans of answers) for (const v of S.check.variants(ans)) {
      const vb = S.check.words(v).filter((_, i) => i % 2).map(w => S.check.bare(w)), d = eb.length - vb.length;
      if (d <= 0 || !vb.length) continue;
      for (let i = 0; i + d <= eb.length; i++) {
        if (eb.slice(0, i).join(' ') !== vb.slice(0, i).join(' ') || eb.slice(i + d).join(' ') !== vb.slice(i).join(' ')) continue;
        if (p.st.slice(i, i + d).includes('bad')) return { drop: ew.slice(i, i + d).join(' '), v };
      }
    }
    return null;
  }
  function wordDiff(p) {
    const segs = S.check.words(p.a);
    return h('div', { class: 'word-diff', lang: 'es' }, segs.map((seg, i) => i % 2 === 0 ? seg : h('span', { class: 'wd ' + p.st[(i - 1) / 2] }, seg)));
  }
  function textInput(ph) {
    return h('input', { class: 'answer-input', type: 'text', autocomplete: 'off', autocorrect: 'off', autocapitalize: 'off', spellcheck: 'false', lang: 'es', placeholder: ph || 'Typ je antwoord…', enterkeyhint: 'done' });
  }

  /* ================== Renderers ================== */
  const R = {};

  R.card = (it, ctx) => {
    const w = it.word;
    setTimeout(() => Speech.say(w.es), 250);
    ctx.free();
    return h('div', { class: 'card-word' },
      h('div', { class: 'eyebrow' }, '✨ ' + T('newword')),
      h('div', { class: 'big-es', lang: 'es' }, w.es, speakBtn(w.es)),
      h('div', { class: 'big-nl' }, w.nl),
      // 🗺️ regiowoord: vlaggetjes + waar, standaardwoord en waarom; anders de notitie met vlaggetjes i.p.v. landcodes
      S.Regio && S.Regio.info(w) ? S.Regio.box(w) : w.note ? h('div', { class: 'note' }, '🌎 ', S.Regio ? S.Regio.noteEl(w.note) : w.note) : null,
      S.Uitz ? uitzBox(S.Uitz.forWord(w.es)) : null,
      h('div', { class: 'row gap center' }, speakBtn(w.es, { slow: true })));
  };

  R.info = (it, ctx) => {
    ctx.free(T('gotit'));
    if (it.culture) {
      return h('div', { class: 'info' }, h('div', { class: 'eyebrow' }, '🌎 Cultuur & regio'), h('h2', null, it.culture.t), h('div', { class: 'prose', html: it.culture.html }));
    }
    if (it.strat) { // 🧪 andere aanpak (js/strategie.js): uitlegkaart van een leerstrategie
      const body = h('div', { class: 'prose', html: it.strat.html });
      body.querySelectorAll('p, li').forEach(p => { if (/^\s*(?:⚠️|⚠|📌)?\s*(?:uitzondering|excepción|excepcion)/iu.test(p.textContent)) p.classList.add('uz-p'); });
      return h('div', { class: 'info strat-card' }, h('div', { class: 'eyebrow' }, (it.strat.icon || '🧪') + (S.course.ui === 'es' ? ' Otra forma' : ' Andere aanpak')), h('h2', null, it.strat.title), body);
    }
    const g = it.grammar;
    return h('div', { class: 'info' }, grammarBlock(g));
  };
  function grammarBlock(g) {
    const es = esMode();
    const wrap = h('div', { class: 'grammar' },
      h('div', { class: 'eyebrow' }, S.Icons && S.Icons.has('grammar') ? [S.Icons.el('grammar', 'ic-in'), g.es || S.tl('Gramática')] : '🧩 ' + (g.es || S.tl('Gramática'))),
      h('h2', null, g.t));
    const sumEl = () => S.Tutor.coach({ es: g.sum, lang: S.course.target, nl: es ? '' : 'Kort samengevat, in het Spaans. Tik om het te horen.' }, { size: 54, label: 'Profe Lupe vat samen', cls: 'lc-sum' }) || h('div', { class: 'sum', lang: S.course.target }, (S.course.target === 'es' ? '🇪🇸 ' : S.course.flag + ' ') + g.sum);
    if (g.sum && es) wrap.append(sumEl());
    const body = h('div', { class: 'prose', html: g.html });
    // alinea's die met «Uitzondering» beginnen krijgen de herkenbare uitzonderingsstijl
    body.querySelectorAll('p, li').forEach(p => { if (/^\s*(?:⚠️|⚠|📌)?\s*(?:uitzondering|excepción|excepcion)/iu.test(p.textContent)) p.classList.add('uz-p'); });
    if (S.Begrippen) S.Begrippen.decorate(body); // 📖 grammaticabegrippen tikbaar (js/begrippen.js)
    if (es && !EN) { const d = h('details', null, h('summary', null, 'Uitleg in het Nederlands'), body); wrap.append(d); } else wrap.append(body); // Engels voor Nederlanders: de uitleg blijft altijd open
    if (g.table) {
      const tb = h('table', { class: 'gtable' });
      g.table.forEach((row, ri) => tb.append(h('tr', null, row.map(c => h(ri === 0 ? 'th' : 'td', { html: c })))));
      wrap.append(h('div', { class: 'table-wrap' }, tb));
    }
    const gu = S.Uitz ? S.Uitz.grammar(g) : [];
    if (gu.length) wrap.append(uitzBox(gu.map(x => ({ html: x }))));
    const seen = new Set();
    if (g.ex) wrap.append(h('div', { class: 'examples' }, g.ex.map(([e, n, x]) => {
      const nt = noteToggle(findNotes(e, { extra: x, seen }));
      return h('div', { class: 'ex-line' }, speakBtn(e), h('div', { class: 'grow' }, h('div', { class: 'es', lang: 'es' }, e), h('div', { class: 'nl' }, n), nt && nt.box), nt && nt.btn);
    })));
    if (g.sum && !es) wrap.append(sumEl());
    return wrap;
  }
  S.grammarBlock = grammarBlock;

  R.dialogue = (it, ctx) => {
    const d = it.dialogue; ctx.free();
    const set = S.Store.state.settings;
    const speakers = [...new Set(d.lines.map(l => l[0]))];
    // dialoogzinnen hebben eigen opnames met de stem die bij de spreker past (naamruimte 'ch' = vaste stem per personage uit js/cast.js, tools/tts-texts.js)
    const say = { clipNs: it.clipNs !== undefined ? it.clipNs : S.course.ns ? undefined : 'ch' }; // een dialoog van «Op reis» heeft opnames in de naamruimte van het land
    let showAll = false;
    const seen = new Set();
    /* Personages: elke spreker is een getekend dier uit de vaste cast (js/cast.js). Mark (de leerling) staat altijd rechts. */
    const Cast = S.Cast, me = speakers.includes(d.me || 'Mark') ? d.me || 'Mark' : null; // de bezoeker: Mark, of dialogue.me in een andere cursus
    const mine = Cast && S.Store.state.me && Cast.get(S.Store.state.me); // jouw eigen personage (Perfil)
    const charOf = who => Cast && (who === me ? mine : Cast.forSpeaker(who, d.place));
    const side = who => me ? (who === me ? 'right' : 'left') : (speakers.indexOf(who) % 2 ? 'right' : 'left');
    const look = S.Store.state.meLook || {};
    const face = (who, size, cls, full) => {
      const c = charOf(who);
      if (c) { const el = Cast.avatar(c.id, size, cls, { full, look: c.player ? look : null }); el.dataset.who = who; el.title = who + ' · ' + c.animal; return el; }
      return h('div', { class: 'avatar' + (who === me ? ' me' : ''), title: who, 'data-who': who }, who === me ? 'Jij' : who[0]);
    };
    const lines = d.lines.map(([who, es, nl, x]) => {
      const tr = h('div', { class: 'nl hidden' }, nl);
      const esEl = h('div', { class: 'es', lang: S.course.target }, es);
      const extra = h('div', { class: 'rp-turn' });
      const nt = noteToggle(findNotes(es, { extra: x, seen }));
      const toggle = open => { if (line.classList.contains('mine')) return; const on = tr.classList.toggle('hidden', open === undefined ? undefined : !open) === false; trB.classList.toggle('on', on); trB.setAttribute('aria-pressed', String(on)); };
      const trB = trToggle(() => toggle());
      const line = h('div', { class: 'dl ' + side(who) + (charOf(who) ? ' has-cast' : '') },
        face(who, 46),
        h('div', { class: 'bubble', onclick: () => toggle() },
          h('div', { class: 'who' }, who), esEl, tr, nt && nt.box, extra),
        h('div', { class: 'dl-btns' }, speakBtn(es, say), trB, nt && nt.btn));
      // elk woord aantikbaar: betekenis uit je lessen (ook vervoegde vormen), onderaan de hele zin
      wordTaps(esEl, { sentence: nl, onSentence: () => toggle(true), skip: () => list.classList.contains('masked') || line.classList.contains('mine') && esEl.classList.contains('hide-es') });
      Object.assign(line, { _tr: tr, _es: es, _nl: nl, _who: who, _esEl: esEl, _extra: extra, _note: !!nt, _trB: trB });
      return line;
    });
    const list = h('div', { class: 'dl-list' }, lines);

    /* Het toneel: de personages van deze dialoog groot bovenaan. Wie praat, beweegt zijn mond. Tik = wie is dit? */
    const cast = speakers.filter(w => w !== me && charOf(w)).concat(mine ? [me] : []);
    const info = h('div', { class: 'cast-info hidden' });
    const sceneBubble = h('div', { class: 'scene-bubble hidden', 'aria-live': 'polite' });
    const stage = cast.length ? h('div', { class: 'dl-stage' + (cast.length > 2 ? ' many' : '') }, cast.map(w => {
      const c = charOf(w);
      return h('button', { class: 'cast-pick', type: 'button', onclick: () => {
        const open = info.dataset.who === w && !info.classList.contains('hidden');
        info.classList.toggle('hidden', open); info.dataset.who = w; info.innerHTML = '';
        if (!open) info.append(...(c.player ? [h('b', null, 'Dit ben jij'), ' · ' + c.nl, h('div', { class: 'small' }, 'Een ander personage kiezen kan in Perfil.')]
          : [h('b', null, c.name), ' · ', c.animal + ' (' + c.nl + ') · ' + c.city + ' · ' + c.age + ' jaar', h('div', { class: 'small' }, c.trait)]));
      } }, face(w, cast.length > 2 ? 132 : 158, 'on-stage', true), h('span', { class: 'cast-name' }, c.player ? 'Jij' : c.name));
    })) : null;
    if (Cast && stage) {
      const els = () => [...(stage ? stage.querySelectorAll('[data-who]') : []), ...list.querySelectorAll('[data-who]')];
      const whoSays = new Map(d.lines.map(([w, es]) => [es, w]));
      ctx.onLeave(Cast.onTalk((on, text) => {
        const w = on ? whoSays.get(text) : null;
        els().forEach(el => el.classList.toggle('talking', !!w && el.dataset.who === w));
        stage.classList.toggle('speaking', !!w);
        // tekstballon op het toneel: wat het personage nu zegt (niet als de tekst verborgen is of jij aan de beurt bent)
        const show = !!w && w !== me && !list.classList.contains('masked');
        sceneBubble.classList.toggle('hidden', !show);
        if (show) {
          const i = cast.indexOf(w);
          sceneBubble.style.setProperty('--tail', ((i + .5) / cast.length * 100).toFixed(1) + '%');
          sceneBubble.innerHTML = ''; sceneBubble.append(h('div', { class: 'who' }, w), h('div', { class: 'es', lang: 'es' }, text));
        }
      }));
    }

    /* Eerst luisteren: de Spaanse tekst is wazig tot je hem zelf zichtbaar maakt. */
    const listenFirst = Speech.canSpeak() && set.listenFirst !== false;
    const intro = h('p', { class: 'muted small' });
    const maskBtn = h('button', { class: 'btn ghost', type: 'button', onclick: () => mask(!list.classList.contains('masked')) });
    function mask(on) {
      list.classList.toggle('masked', on);
      maskBtn.textContent = on ? '👀 Toon de tekst' : '🎧 Verberg de tekst';
      intro.textContent = (on ? '🎧 Luister eerst zonder tekst. Hoeveel versta je? Daarna maak je de tekst zichtbaar.' : 'Lees en luister. Tik op een woord voor de betekenis, of op ' + TR_LABEL + ' voor de hele zin.') + (seen.size || lines.some(l => l._note) ? ' Tik op ⓘ voor extra uitleg.' : '');
    }
    mask(listenFirst && !ctx.aside); // naast een vraag (ctx.aside) staat de tekst er meteen leesbaar

    let playing = false;
    async function playAll() {
      playing = true; playBtn.textContent = '⏸ Stop';
      for (const l of lines) { if (!playing) break; l.classList.add('active'); l.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); await Speech.say(l._es, say); l.classList.remove('active'); }
      playing = false; playBtn.textContent = '▶ Alles afspelen';
    }
    const playBtn = h('button', { class: 'btn ghost', type: 'button', onclick: () => {
      if (playing) { playing = false; Speech.stop(); return; }
      if (role.active) stopRole();
      playAll();
    } }, '▶ Alles afspelen');
    const trBtn = h('button', { class: 'btn ghost', type: 'button', onclick: () => { showAll = !showAll; lines.forEach(l => { l._tr.classList.toggle('hidden', !showAll); l._trB.classList.toggle('on', showAll); }); trBtn.textContent = showAll ? '🙈 Verberg alle vertalingen' : '👁 Alles vertalen'; } }, '👁 Alles vertalen');

    /* Rollenspel: jij speelt één persoon. De app speelt de anderen; jouw zinnen spreek je zelf in. */
    const role = { active: false, me: null, scores: [] };
    const rolePanel = h('div', { class: 'rp-panel hidden' });
    const roleBtn = h('button', { class: 'btn ghost', type: 'button', onclick: () => {
      if (role.active) { stopRole(); return; }
      rolePanel.innerHTML = '';
      rolePanel.append(h('div', { class: 'small' }, h('b', null, '🎭 Welke rol speel jij?'), ' Jouw zinnen spreek je zelf in, de app speelt de rest.'),
        h('div', { class: 'row gap wrap' }, speakers.map(w => h('button', { class: 'btn primary', type: 'button', onclick: () => startRole(w) }, w)),
          h('button', { class: 'btn ghost', type: 'button', onclick: () => rolePanel.classList.add('hidden') }, 'Annuleer')));
      rolePanel.classList.remove('hidden');
    } }, '🎭 Speel een rol');
    function resetLines() {
      lines.forEach(l => { l.classList.remove('mine', 'active', 'said'); l._extra.innerHTML = ''; l._esEl.classList.remove('hide-es'); });
    }
    function stopRole() {
      role.active = false; Speech.stop(); Speech.abortListening(); resetLines();
      roleBtn.textContent = '🎭 Speel een rol'; rolePanel.classList.add('hidden');
      if (role.resolve) { role.resolve(null); role.resolve = null; }
    }
    async function startRole(me) {
      playing = false; Speech.stop();
      Object.assign(role, { active: true, me, scores: [] });
      mask(false); resetLines();
      roleBtn.textContent = '⏹ Stop rollenspel';
      rolePanel.innerHTML = ''; rolePanel.append(h('div', { class: 'small' }, '🎭 Jij bent ', h('b', null, me), '. Bij jouw beurt zie je wat je moet zeggen in het Nederlands. Tik op de microfoon en zeg het in het Spaans.'));
      lines.forEach(l => { if (l._who === me) { l.classList.add('mine'); l._esEl.classList.add('hide-es'); l._tr.classList.remove('hidden'); } });
      for (const l of lines) {
        if (!role.active) return;
        l.classList.add('active'); l.scrollIntoView({ block: 'center', behavior: 'smooth' });
        if (l._who === me) {
          const score = await myTurn(l);
          if (!role.active) return;
          if (score !== null) role.scores.push(score);
          l._esEl.classList.remove('hide-es'); l.classList.add('said');
        } else await Speech.say(l._es, say);
        l.classList.remove('active');
      }
      role.active = false; roleBtn.textContent = '🎭 Nog een keer';
      const n = role.scores.length, avg = n ? Math.round(role.scores.reduce((a, b) => a + b, 0) / n) : 0;
      rolePanel.innerHTML = '';
      rolePanel.append(h('div', null, h('b', null, n ? (avg >= 80 ? '🎉 ¡Excelente! ' : avg >= 60 ? '👍 ¡Bien hecho! ' : '💪 ¡Sigue practicando! ') : '🎭 Klaar. '),
        n ? `Je zei ${n} zinnen, gemiddeld ${avg}% goed verstaan.` : 'Je hebt geen zinnen ingesproken.'),
        h('div', { class: 'row gap wrap' }, speakers.filter(w => w !== me).map(w => h('button', { class: 'btn ghost', type: 'button', onclick: () => startRole(w) }, 'Speel nu ' + w))));
      rolePanel.scrollIntoView({ block: 'center', behavior: 'smooth' });
      if (n) { S.Store.save(); if (avg >= 80) Sound.good(); }
    }
    function myTurn(l) {
      return new Promise(resolve => {
        role.resolve = resolve; Speech.warmMic();
        let tries = 0;
        const status = h('div', { class: 'small muted' }, 'Jouw beurt: tik op 🎙️ en zeg het in het Spaans.');
        const finish = score => { role.resolve = null; l._extra.innerHTML = ''; if (score !== null) l._extra.append(h('div', { class: 'small rp-score' + (score >= 75 ? ' good' : '') }, (score >= 75 ? '✅ ' : '〰️ ') + score + '%')); resolve(score); };
        const mic = h('button', { class: 'mic mic-sm', type: 'button', 'aria-label': 'Start opnemen', onclick: async e => {
          e.stopPropagation();
          if (mic.classList.contains('rec')) { live.state('stopping'); Speech.stopListening(); return; }
          mic.classList.add('rec'); status.textContent = ''; live.start();
          try {
            const alts = await Speech.listen(live.hooks({ expect: l._es }));
            mic.classList.remove('rec'); tries++; live.hide();
            const best = alts.map(a => [a, S.check.spoken(a, l._es).score]).sort((a, b) => b[1] - a[1])[0];
            const score = Math.round(best[1] * 100);
            if (best[1] >= 0.75 || tries >= 3) { S.Store.skill('speak', best[1] >= 0.75); if (best[1] >= 0.75) Sound.good(); else Sound.bad(); finish(score); }
            else { Sound.bad(); status.textContent = `Ik hoorde «${best[0]}» (${score}%). Probeer het nog eens (${tries}/3).`; }
          } catch (err) { mic.classList.remove('rec'); live.fail(err); }
        } }, '🎙️');
        const live = S.Mic.live();
        const hint = h('button', { class: 'btn ghost small', type: 'button', onclick: e => { e.stopPropagation(); l._esEl.classList.remove('hide-es'); Speech.say(l._es, say); } }, '💡 Voorzeggen');
        const skip = h('button', { class: 'btn ghost small', type: 'button', onclick: e => { e.stopPropagation(); finish(null); } }, 'Overslaan');
        l._extra.append(h('div', { class: 'row gap wrap rp-ctrl' }, mic, hint, skip), live.el, status);
      });
    }

    ctx.onLeave(() => { playing = false; if (role.active) stopRole(); Speech.stop(); S.Gloss && S.Gloss.close(); });
    return h('div', { class: 'dialogue' },
      h('div', { class: 'eyebrow' }, '💬 ' + (d.place || '')), h('h2', null, d.t),
      stage, stage && sceneBubble, stage && info, intro,
      h('div', { class: 'row gap wrap' }, Speech.canSpeak() ? playBtn : null, Speech.canSpeak() && !ctx.aside ? maskBtn : null, trBtn, Speech.canSpeak() && Speech.canListen() && !ctx.aside ? roleBtn : null),
      rolePanel, list);
  };

  const culturaLabel = () => S.course.ui === 'es' ? 'Momento cultural' : 'Cultuurmoment';
  /* «Wist je dat?»: de uitleg bij een cultuurmoment, in de uitlegtaal. Een alinea die met «Uitzondering» begint krijgt de uitzonderingsstijl. */
  function culturaWeet(c) {
    const body = h('div', { class: 'prose', html: c.nl });
    body.querySelectorAll('p, li').forEach(p => { if (/^\s*(?:⚠️|⚠)?\s*(?:uitzondering|excepción)/iu.test(p.textContent)) p.classList.add('uz-p'); });
    return h('div', { class: 'cult-weet' }, h('b', { class: 'cult-weet-t' }, S.course.ui === 'es' ? '💡 ¿Sabías que…?' : '💡 Wist je dat?'), body);
  }
  R.reading = (it, ctx) => {
    const r = it.reading; ctx.free();
    let showAll = false;
    const seen = new Set();
    const paras = r.p.map(([es, nl, x]) => {
      const tr = h('div', { class: 'nl hidden' }, nl);
      const nt = noteToggle(findNotes(es, { extra: x, seen }));
      const esEl = h('p', { class: 'es', lang: S.course.target }, es);
      const toggle = open => { const on = tr.classList.toggle('hidden', open === undefined ? undefined : !open) === false; trB.classList.toggle('on', on); trB.setAttribute('aria-pressed', String(on)); };
      const trB = trToggle(() => toggle());
      const p = h('div', { class: 'rd-p' }, h('div', { class: 'rd-text', onclick: () => toggle() }, esEl, tr, nt && nt.box), h('div', { class: 'dl-btns' }, speakBtn(es), trB, nt && nt.btn));
      wordTaps(esEl, { sentence: nl, onSentence: () => toggle(true) });
      p._tr = tr; p._es = es; p._trB = trB; return p;
    });
    let playing = false;
    const playBtn = h('button', { class: 'btn ghost', type: 'button', onclick: async () => {
      if (playing) { playing = false; Speech.stop(); return; }
      playing = true; playBtn.textContent = '⏸ Stop';
      for (const p of paras) { if (!playing) break; p.classList.add('active'); p.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); await Speech.say(p._es); p.classList.remove('active'); }
      playing = false; playBtn.textContent = '▶ Voorlezen';
    } }, '▶ Voorlezen');
    const trBtn = h('button', { class: 'btn ghost', type: 'button', onclick: () => { showAll = !showAll; paras.forEach(p => { p._tr.classList.toggle('hidden', !showAll); p._trB.classList.toggle('on', showAll); }); trBtn.textContent = showAll ? '🙈 Verberg alle vertalingen' : '👁 Alles vertalen'; } }, '👁 Alles vertalen');
    ctx.onLeave(() => { playing = false; Speech.stop(); S.Gloss && S.Gloss.close(); });
    const c = r.cult; // 🎭 cultuurmoment: zelfde leestekst, met plek, icoon en «Wist je dat?»
    if (c) return h('div', { class: 'reading cult-card' },
      h('div', { class: 'cult-head' }, h('span', { class: 'cult-ic', 'aria-hidden': 'true' }, c.icon || '🎭'),
        h('div', { class: 'grow' }, h('div', { class: 'eyebrow' }, '🎭 ' + culturaLabel() + (r.place ? ' · ' + r.place : '')), h('h2', { lang: S.course.target }, r.t))),
      ctx.aside ? null : h('p', { class: 'muted small' }, S.course.ui === 'es' ? 'Lee primero sin traducción. Toca una palabra para ver qué significa.' : 'Lees eerst zonder vertaling. Tik op een woord voor de betekenis, of op ' + TR_LABEL + ' voor de hele zin.'),
      h('div', { class: 'row gap wrap' }, Speech.canSpeak() ? playBtn : null, trBtn),
      h('div', { class: 'rd-body' }, paras),
      ctx.aside || !c.nl ? null : culturaWeet(c));
    return h('div', { class: 'reading' },
      h('div', { class: 'eyebrow' }, '📖 ' + (r.type || 'Lectura')), h('h2', null, r.t),
      h('p', { class: 'muted small' }, 'Lees eerst zonder vertaling. Tik op een woord voor de betekenis, of op ' + TR_LABEL + ' voor de hele alinea.' + (seen.size ? ' Tik op ⓘ voor extra uitleg.' : '')),
      h('div', { class: 'row gap wrap' }, Speech.canSpeak() ? playBtn : null, trBtn),
      h('div', { class: 'rd-body' }, paras),
      r.gl && r.gl.length ? h('details', { class: 'rd-gl' }, h('summary', null, '📝 Woordjes bij de tekst'), h('ul', null, r.gl.map(([es, nl]) => h('li', null, h('b', { lang: 'es' }, es), ' — ' + nl)))) : null);
  };

  R.mc = (it, ctx) => {
    const qKey = Q_MAP[it.q];
    const head = it.sentence ? T('fill') : (qKey ? T(qKey) : null);
    const wrap = h('div', { class: 'mc' });
    if (head) wrap.append(h('div', { class: 'instr' }, head));
    if (it.q && !qKey) wrap.append(h('div', { class: 'question' }, it.q));
    picEl(it, wrap);
    if (it.audio) {
      setTimeout(() => Speech.say(it.audio), 250);
      wrap.append(h('div', { class: 'row gap center' }, speakBtn(it.audio, { big: true }), speakBtn(it.audio, { slow: true })));
    }
    if (it.prompt) wrap.append(h('div', { class: 'prompt' + (it.speakPrompt ? ' es' : '') }, it.prompt, it.speakPrompt ? speakBtn(it.prompt) : null));
    if (it.prompt) regioChip(it, wrap);
    if (it.speakPrompt) setTimeout(() => Speech.say(it.prompt), 250);
    let sent = null;
    if (it.sentence) { sent = sentenceEl(it.sentence); wrap.append(h('div', { class: 'sent-row' }, sent, gapSpeak(it, sent, ctx))); }
    if (it.h) wrap.append(h('div', { class: 'hint' }, '(' + it.h + ')'));
    if (it.nl && it.sentence) wrap.append(h('div', { class: 'nl-hint' }, it.nl));
    const opts = h('div', { class: 'options' + (it.pic || it.options.some(o => o.length > 28) ? ' one-col' : '') });
    const btns = it.options.map((o, i) => h('button', { class: 'opt', type: 'button', 'data-k': i + 1, onclick: () => choose(o, btns[i]) }, h('span', { class: 'k' }, i + 1), h('span', { lang: 'es' }, o)));
    // 👆 eerst het beslissende woord aantikken of de reden kiezen, dan pas de keuzeknoppen
    const pre = preStep(it, sent, () => { btns.forEach(b => { b.disabled = false; }); opts.classList.remove('pre-wait'); });
    if (pre) { wrap.append(pre.el); btns.forEach(b => { b.disabled = true; }); opts.classList.add('pre-wait'); }
    opts.append(...btns); wrap.append(opts);
    function choose(o, b) {
      if (ctx.answered() || (pre && !pre.done())) return;
      const ok = o === it.answer;
      btns.forEach(x => { x.disabled = true; if (x.lastChild.textContent === it.answer) x.classList.add('right'); });
      if (!ok) b.classList.add('wrong');
      if (sent) { const bl = sent.querySelector('.blank'); if (bl) { bl.textContent = it.answer; bl.classList.add('filled'); } }
      ctx.submit({ ok, user: o, expected: it.answer, x: it.x });
    }
    ctx.keys = k => { if (pre && !pre.done()) { if (pre.keys) pre.keys(k); return; } const n = +k; if (n >= 1 && n <= btns.length) btns[n - 1].click(); };
    ctx.auto();
    return wrap;
  };

  /* 🖼️ Getekend plaatje bij de vraag (js/plaatjes.js): klok of straatje uit «Kijken en zeggen», of een klok bij een gewone klokkijkvraag. */
  function picEl(it, wrap) {
    const pic = it.pic || (S.Pic ? S.Pic.forItem(it) : '');
    if (pic) wrap.append(h('div', { class: 'q-pic', 'aria-hidden': it.pic ? null : 'true', html: pic }));
  }

  /* 🗺️ Vraag naar een regiowoord: meteen zien in welk land ze het zo zeggen (Mark kende «hermana», niet «ñaña»). */
  function regioChip(it, wrap) {
    const c = it.word && !it.conj && S.Regio ? S.Regio.chip(it.word, { lead: true }) : null;
    if (c) wrap.append(h('div', { class: 'rg-q' }, c));
  }

  /** Mag de AI dit typantwoord herbeoordelen? Vrije vertalingen en woorden (Typ in het Spaans), niet vervoegen of invullen. */
  function canRegrade(it) { return !!(it && it.kind === 'type' && !it.conj && ((it.prompt && (it.translate || (it.word && !it.sentence))) || (it.sentence && !it.prompt))); }
  /** Waaronder Lupe een goedgekeurd antwoord onthoudt: de vraag zelf (bij een invulzin de zin met het woord tussen haakjes). */
  function regradeKey(it) { return it.prompt || (it.sentence ? it.sentence + (it.h ? ' (' + it.h + ')' : '') : ''); }

  R.type = (it, ctx) => {
    const qKey = Q_MAP[it.q];
    const wrap = h('div', { class: 'type' });
    wrap.append(h('div', { class: 'instr' }, it.sentence ? T('fill') : it.conj ? T('conj') : (qKey ? T(qKey) : T('type'))));
    let sent = null;
    picEl(it, wrap);
    if (it.conj) { const c = conjCard(it, ctx); sent = c.frame; wrap.append(c.el); }
    else if (it.prompt) { wrap.append(h('div', { class: 'prompt' }, it.prompt)); regioChip(it, wrap); }
    if (it.mainOnly) wrap.append(h('div', { class: 'p-note' }, it.translate ? '🔁 Je eigen zin was ook goed. Typ nu de zin zoals hij in de les staat.' : '🔁 Je eigen antwoord was ook goed. Typ nu het woord zoals het in de les staat.'));
    if (it.sentence) { sent = sentenceEl(it.sentence); wrap.append(h('div', { class: 'sent-row' }, sent, gapSpeak(it, sent, ctx))); }
    if (it.h) wrap.append(h('div', { class: 'hint' }, '(' + it.h + ')'));
    if (it.nl && it.sentence) wrap.append(h('div', { class: 'nl-hint' }, it.nl));
    // Herhaling van een zin met fouten: de goede woorden staan er al, alleen de foute zijn vakjes
    let part = it.translate && S.check.partsUsable(it.keep) ? partialInput(it.keep, ctx) : null;
    let inp = part ? null : textInput(it.conj ? 'vervoeging…' : undefined);
    const field = () => part || inp;
    const fillBlank = txt => { if (sent) { const bl = sent.querySelector('.blank'); if (bl) { bl.textContent = txt; bl.classList.add('filled'); } } };
    const help = typeHelp({ focus: o => field().focus(o), set disabled(v) { field().disabled = v; } }, ctx, () => it.answers[0], () => {
      fillBlank(it.answers[0]);
      // wat je al wel goed had getypt telt mee: die woorden staan er bij de herhaling al
      const typed = it.translate ? (part ? part.value() : inp.value).trim() : '';
      if (part) part.mark(typed, it.answers);
      const w = wrap.querySelector('.p-whole'); if (w) w.remove();
      ctx.submit({ ok: false, dontKnow: true, user: '', expected: it.answers[0], x: it.x, alts: it.answers, parts: typed ? S.check.parts(typed, it.answers) : null });
    });
    const bar = accentBar(() => part ? part.current() : inp);
    if (part) {
      const whole = h('button', { class: 'btn link small p-whole', type: 'button', onclick: () => {
        if (ctx.answered()) return;
        // toch liever de hele zin zelf typen
        inp = textInput(); inp.addEventListener('input', () => ctx.can(inp.value.trim().length > 0));
        part.el.replaceWith(inp); part = null; whole.remove(); note.remove(); ctx.can(false); inp.focus({ preventScroll: true });
      } }, '✏️ Liever de hele zin typen');
      const note = h('div', { class: 'p-note' }, '🔁 De woorden die je de vorige keer goed had, staan er al. Vul alleen de lege vakjes in.');
      wrap.append(note, part.el, bar, help.el, whole);
    } else {
      inp.addEventListener('input', () => ctx.can(inp.value.trim().length > 0));
      wrap.append(inp, bar, help.el);
    }
    // 👆 eerst het beslissende woord aantikken of de reden kiezen; daarna gaat het typveld open (focus binnen die tik: toetsenbord op iPad)
    const pre = preStep(it, sent, () => { field().disabled = false; bar.hidden = false; help.el.hidden = false; ctx.keys = null; ctx.focusField(); });
    if (pre) {
      (part ? part.el : inp).before(pre.el);
      field().disabled = true; bar.hidden = true; help.el.hidden = true;
      if (pre.keys) ctx.keys = k => pre.keys(k);
    }
    // iPad: het toetsenbord komt alleen als de focus binnen je tik valt. show() roept focusField daarom meteen aan
    // (binnen de tik op «Verder»); de timer hieronder is reserve voor als de vraag zonder tik verschijnt.
    ctx.focusField = () => { if (!pre || pre.done()) field().focus({ preventScroll: true }); };
    setTimeout(() => { const f = field(), el = f && (f.el || f); if (el && !ctx.answered() && !el.contains(document.activeElement)) ctx.focusField(); }, 80);
    ctx.evaluate = () => {
      help.done();
      const user = part ? part.value().trim() : inp.value.trim();
      let r = S.Gen.checkType(user, it);
      // eerder door Lupe goedgekeurd (herbeoordeling): nu meteen goed
      // maar de zin uit de les moet je óók leren: dan komt hij straks terug (alleen de lesversie telt dan)
      const lupeOk = !r.ok && canRegrade(it) && !it.mainOnly && S.Mistakes && S.Mistakes.accepted(regradeKey(it), user);
      if (lupeOk) r = { ok: true, warn: 'lupe', best: user, alt: true };
      field().disabled = true;
      if (part) { part.mark(user, it.answers); const w = wrap.querySelector('.p-whole'); if (w) w.remove(); }
      if (sent) { const bl = sent.querySelector('.blank'); if (bl) { bl.textContent = r.ok ? user : (r.best || it.answers[0]); bl.classList.add('filled'); } }
      const parts = it.translate && !r.ok ? S.check.parts(user, it.answers) : null;
      return { ok: r.ok, user, expected: r.best || it.answers[0], warn: r.warn, gender: r.gender, synonym: r.synonym, main: it.word ? it.word.es : it.answers[0], x: it.x, alts: it.answers, hinted: help.hints(), alt: r.alt, parts, hint: r.hint, form: r.form };
    };
    return wrap;
  };

  R.listen = (it, ctx) => {
    // Herkansing van een dictee met fouten: de woorden die je goed had staan er al, alleen de foute zijn vakjes
    let part = S.check.partsUsable(it.keep) ? partialInput(it.keep, ctx) : null;
    // «Mmm…», «Hmm», «Brr» hoor je niet (de stem slaat ze over, Speech.spoken): die hoef je ook niet te typen (mag wel).
    const full = it.text, said = Speech.spoken(full);
    if (said !== full && /\p{L}/u.test(said)) it = Object.assign({}, it, { text: said });
    const answers = it.text === full ? [full] : [it.text, full];
    setTimeout(() => Speech.say(it.text), 300);
    let inp = part ? null : textInput('Typ wat je hoort…');
    const field = () => part || inp;
    const help = typeHelp({ focus: o => field().focus(o), set disabled(v) { field().disabled = v; } }, ctx, () => it.text,
      () => {
        // wat je al wel goed had getypt telt mee: die woorden staan er bij de herkansing al
        const typed = (part ? part.value() : inp.value).trim();
        if (part) part.mark(typed, [it.text]);
        const w = wrap.querySelector('.p-whole'); if (w) w.remove();
        ctx.submit({ ok: false, dontKnow: true, user: '', expected: it.text, nl: it.nl, parts: typed ? S.check.parts(typed, [it.text]) : null });
      });
    const bar = accentBar(() => part ? part.current() : inp);
    const body = [];
    if (part) {
      const note = h('div', { class: 'p-note' }, '🔁 De woorden die je de vorige keer goed had, staan er al. Luister en vul alleen de lege vakjes in.');
      const whole = h('button', { class: 'btn link small p-whole', type: 'button', onclick: () => {
        if (ctx.answered()) return;
        // toch liever de hele zin zelf typen
        inp = textInput('Typ wat je hoort…'); inp.addEventListener('input', () => ctx.can(inp.value.trim().length > 0));
        part.el.replaceWith(inp); part = null; whole.remove(); note.remove(); ctx.can(false); inp.focus({ preventScroll: true });
      } }, '✏️ Liever de hele zin typen');
      body.push(note, part.el, bar, help.el, whole);
    } else {
      inp.addEventListener('input', () => ctx.can(inp.value.trim().length > 0));
      body.push(inp, bar, help.el);
    }
    // iPad: het toetsenbord komt alleen als de focus binnen je tik valt. show() roept focusField daarom meteen aan
    // (binnen de tik op «Verder»); de timer hieronder is reserve voor als de vraag zonder tik verschijnt.
    ctx.focusField = () => field().focus({ preventScroll: true });
    setTimeout(() => { const f = field(), el = f && (f.el || f); if (el && !ctx.answered() && !el.contains(document.activeElement)) ctx.focusField(); }, 80);
    ctx.evaluate = () => {
      help.done();
      const user = (part ? part.value() : inp.value).trim(); field().disabled = true; const hinted = help.hints();
      if (part) { part.mark(user, [it.text]); const w = wrap.querySelector('.p-whole'); if (w) w.remove(); }
      const r = S.check.check(user, answers, it.noTypo ? { noTypo: true } : {});
      if (r.ok) return { ok: true, user, expected: it.text, warn: r.warn, nl: it.nl, hinted };
      const sim = Math.max(...answers.map(a => S.check.similarity(user, a)));
      // een andere uitgang (hablas i.p.v. habla) is ook in een dictee geen typfout
      const form = r.form || answers.map(a => S.check.formDiff(user, a)).find(Boolean);
      if (form) return { ok: false, user, expected: it.text, nl: it.nl, hinted, warn: 'form', form, parts: S.check.parts(user, [it.text]) };
      if (sim >= 0.88 && !it.noTypo) return { ok: true, user, expected: it.text, warn: 'typo', nl: it.nl, hinted }; // noTypo: spellingdictee, daar telt elke letter
      // per woord: wat had je al goed? (groen/rood in de feedback, en bij de herkansing alvast ingevuld)
      return { ok: false, user, expected: it.text, nl: it.nl, hinted, parts: S.check.parts(user, [it.text]) };
    };
    const wrap = h('div', { class: 'listen' },
      h('div', { class: 'instr' }, T('listen')),
      Speech.canSpeak() ? h('div', { class: 'row gap center' }, speakBtn(it.text, { big: true }), speakBtn(it.text, { slow: true })) : h('p', { class: 'warn' }, 'Je browser heeft geen voorleesfunctie. Lees de zin: ' + it.text),
      it.h ? h('div', { class: 'nl-hint' }, it.h) : null, // bv. «✍️ schrijf het getal in letters»
      ...body);
    return wrap;
  };

  R.speak = (it, ctx) => {
    let tries = 0;
    const heard = h('div', { class: 'heard' });
    const wrap = h('div', { class: 'speak-ex' },
      h('div', { class: 'instr' }, T('speak')),
      h('div', { class: 'prompt es', lang: 'es' }, it.text, speakBtn(it.text)),
      h('div', { class: 'nl-hint' }, it.nl), heard);
    if (Speech.canListen()) {
      const mic = h('button', { class: 'mic', type: 'button', 'aria-label': 'Start opnemen' }, '🎙️');
      const status = h('div', { class: 'muted small center' }, 'Tik op de microfoon en spreek de zin uit');
      Speech.warmMic(); // spraakherkenning op het apparaat alvast klaarzetten
      mic.onclick = async () => {
        if (mic.classList.contains('rec')) { live.state('stopping'); Speech.stopListening(); return; }
        Speech.stop(); mic.classList.add('rec'); status.textContent = ''; live.start();
        try {
          const alts = await Speech.listen(live.hooks({ expect: it.text }));
          mic.classList.remove('rec'); tries++; live.hide();
          const best = alts.map(a => [a, S.check.spoken(a, it.text).score]).sort((a, b) => b[1] - a[1])[0];
          heard.innerHTML = ''; heard.append(h('div', { class: 'small muted' }, 'Ik hoorde:'), h('div', { class: 'es' }, '«' + best[0] + '»'));
          const score = Math.round(best[1] * 100);
          if (best[1] >= 0.75) { status.textContent = ''; ctx.submit({ ok: true, user: best[0], expected: it.text, speakScore: score }); }
          else if (tries >= 3) { status.textContent = ''; ctx.submit({ ok: false, user: best[0], expected: it.text, speakScore: score }); }
          else { status.textContent = `Score ${score}% — probeer het nog eens (poging ${tries}/3)`; Sound.bad(); }
        } catch (e) { mic.classList.remove('rec'); live.fail(e); }
      };
      const live = S.Mic.live();
      wrap.append(h('div', { class: 'center' }, mic), live.el, status);
      ctx.skip('🙊 Kan nu niet praten');
    } else {
      wrap.append(h('p', { class: 'muted small' }, 'Spraakherkenning werkt niet in deze browser (probeer Chrome of Safari). Zeg de zin hardop, luister naar het voorbeeld en beoordeel jezelf:'),
        h('div', { class: 'row gap center' },
          h('button', { class: 'btn ok', type: 'button', onclick: () => ctx.submit({ ok: true, self: true, expected: it.text }) }, '👍 Ging goed'),
          h('button', { class: 'btn ghost', type: 'button', onclick: () => ctx.submit({ ok: false, self: true, expected: it.text }) }, '🤔 Nog lastig')));
      ctx.skip();
    }
    ctx.auto();
    return wrap;
  };

  R.order = (it, ctx) => {
    // Frans zet een spatie vóór ? ! : ; en binnen « »: zo'n los leesteken hoort bij het woord ernaast, niet op een eigen tegel
    const words = it.target.split(/\s+/).reduce((a, w) => { if (a.length && (/^[?!:;»]+$/.test(w) || a[a.length - 1] === '«')) a[a.length - 1] += '\u00a0' + w; else a.push(w); return a; }, []);
    const pool = h('div', { class: 'tiles pool' }), line = h('div', { class: 'tiles line' });
    let order = U.shuffle(words.map((w, i) => ({ w, i })));
    if (order.every((o, i) => o.i === i) && words.length > 1) order = order.reverse();
    const chosen = [];
    /* Typen kiest een tegel (zoals bij Duolingo): "e" → ¿Eres. Beginnen meer woorden zo, typ dan verder.
       Leestekens (¿ ¡ . ,) tellen niet mee en accenten/ñ mogen zonder (e = é, n = ñ). */
    const fold = s => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^\p{L}\p{N}]/gu, '');
    let buf = '';
    const tiles = [];
    const KB_TIP = '⌨️ Met een toetsenbord: typ de eerste letters van een woord.';
    const kbTip = h('p', { class: 'muted small order-kb' }, KB_TIP);
    function paint() {
      const cands = buf ? tiles.filter(x => x.t.parentNode === pool && x.key.startsWith(buf)) : [];
      tiles.forEach(x => {
        const on = buf && x.t.parentNode === pool && x.key.startsWith(buf);
        x.t.classList.toggle('typed', !!on);
        x.t.classList.toggle('dim', !!buf && x.t.parentNode === pool && !on);
        x.t.textContent = '';
        if (!on) { x.t.textContent = x.o.w; return; }
        // markeer de getypte letters: tel letters (zonder leestekens) tot buf.length
        let n = 0, cut = 0;
        for (const ch of x.o.w) { cut += ch.length; if (fold(ch)) n++; if (n >= buf.length) break; }
        x.t.append(h('span', { class: 'tl-hit' }, x.o.w.slice(0, cut)), x.o.w.slice(cut));
      });
      const ex = cands.find(x => x.key === buf);
      kbTip.textContent = ex ? '⏎ Enter of spatie kiest «' + ex.o.w + '», of typ verder.' : KB_TIP;
      kbTip.classList.toggle('show', !!ex);
      return cands;
    }
    // de zin = de tegels in de antwoordrij, in de volgorde waarin ze daar staan (ook na slepen)
    const sync = () => { chosen.length = 0; [...line.children].forEach(t => { const x = tiles.find(y => y.t === t); if (x) chosen.push(x.o); }); ctx.can(chosen.length === words.length); };
    function move(x) {
      // een woord in de zin zetten: meteen uitspreken (zoals bij Duolingo); terugleggen blijft stil
      if (x.t.parentNode === pool) { line.append(x.t); Speech.sayTile(x.o.w); } else pool.append(x.t);
      buf = ''; paint(); sync();
    }
    /* Slepen (pointer events, werkt met vinger op iPad/iPhone én met muis): een tegel uit de woordbank
       direct tussen de woorden in de zin zetten, of een geplaatste tegel naar een andere plek schuiven.
       Tikken zonder te slepen blijft gewoon werken. Een tegel uit de zin naar buiten slepen legt hem terug in de woordbank. */
    let drag = null, noClick = false;
    const caret = h('i', { class: 'tile-caret', 'aria-hidden': 'true' });
    ctx.onLeave(() => { if (drag) { drag.off(); if (drag.ghost) drag.ghost.remove(); caret.remove(); drag = null; } });
    function slotBefore(px, py, skip) {
      // eerste tegel in de zin waar de vinger vóór staat (regel voor regel, links naar rechts)
      for (const t of line.children) {
        if (t === skip || t === caret) continue;
        const r = t.getBoundingClientRect();
        if (py < r.top - 4) return t;
        if (py <= r.bottom + 4 && px < r.left + r.width / 2) return t;
      }
      return null;
    }
    function overLine(px, py) {
      const r = line.getBoundingClientRect();
      return px >= r.left - 24 && px <= r.right + 24 && py >= r.top - 36 && py <= r.bottom + 28;
    }
    function dragStart(x, e) {
      if (ctx.answered() || e.button > 0) return;
      drag = { x, id: e.pointerId, sx: e.clientX, sy: e.clientY, on: false, from: x.t.parentNode, next: x.t.nextSibling };
      // op document luisteren: de tegel verhuist tijdens het slepen in de DOM, dus element-capture zou wegvallen
      const up = ev => dragEnd(ev), cancel = ev => dragEnd(ev, true);
      const off = () => { document.removeEventListener('pointermove', dragMove); document.removeEventListener('pointerup', up); document.removeEventListener('pointercancel', cancel); };
      drag.off = off;
      document.addEventListener('pointermove', dragMove, { passive: false });
      document.addEventListener('pointerup', up); document.addEventListener('pointercancel', cancel);
    }
    function dragMove(e) {
      if (!drag || e.pointerId !== drag.id) return;
      const dx = e.clientX - drag.sx, dy = e.clientY - drag.sy;
      if (!drag.on) {
        if (Math.hypot(dx, dy) < 8) return;
        drag.on = true; buf = ''; paint();
        const r = drag.x.t.getBoundingClientRect();
        drag.ox = drag.sx - r.left; drag.oy = drag.sy - r.top;
        // met een vinger: tegel bóven de vinger tonen, zodat je het invoegstreepje eronder blijft zien
        if (e.pointerType !== 'mouse') { drag.ox = r.width / 2; drag.oy = r.height + 18; }
        drag.ghost = drag.x.t.cloneNode(true);
        drag.ghost.className = 'tile tile-ghost';
        drag.ghost.style.width = r.width + 'px';
        document.body.append(drag.ghost);
        drag.x.t.classList.add('drag-src');
      }
      e.preventDefault();
      drag.ghost.style.transform = 'translate(' + (e.clientX - drag.ox) + 'px,' + (e.clientY - drag.oy) + 'px)';
      /* een streepje laat zien waar de tegel terechtkomt; de rij zelf blijft stil staan,
         zodat de plek onder je vinger niet wegschuift terwijl je sleept */
      const t = drag.x.t;
      drag.inLine = overLine(e.clientX, e.clientY);
      line.classList.toggle('drop', drag.inLine);
      if (!drag.inLine) { caret.remove(); return; }
      drag.before = slotBefore(e.clientX, e.clientY, t);
      const lr = line.getBoundingClientRect(), rest = [...line.children].filter(c => c !== t && c !== caret);
      let cx, cy, ch;
      if (drag.before) { const r = drag.before.getBoundingClientRect(); cx = r.left - 4; cy = r.top; ch = r.height; }
      else if (rest.length) { const r = rest[rest.length - 1].getBoundingClientRect(); cx = r.right + 3; cy = r.top; ch = r.height; }
      else { cx = lr.left; cy = lr.top + 8; ch = 44; }
      caret.style.cssText = 'left:' + (cx - lr.left - 1.5) + 'px;top:' + (cy - lr.top) + 'px;height:' + ch + 'px';
      if (caret.parentNode !== line) line.append(caret);
    }
    function dragEnd(e, cancel) {
      if (!drag || e.pointerId !== drag.id) return;
      const d = drag; drag = null; d.off();
      if (!d.on) return;
      d.ghost.remove(); caret.remove(); d.x.t.classList.remove('drag-src'); line.classList.remove('drop');
      noClick = true; setTimeout(() => { noClick = false; }, 60);
      const t = d.x.t;
      if (!cancel && !ctx.answered()) {
        if (d.inLine) { if (d.before !== t) line.insertBefore(t, d.before || null); if (d.from === pool) Speech.sayTile(d.x.o.w); }
        else if (d.from === line) pool.append(t); // uit de zin gesleept: terug naar de woordbank
      }
      if (t.parentNode !== d.from || t.nextSibling !== d.next) Sound.tap();
      sync();
    }
    order.forEach(o => {
      const t = h('button', { class: 'tile', type: 'button', lang: 'es' }, o.w);
      const x = { o, t, key: fold(o.w) };
      tiles.push(x);
      t.onclick = () => {
        if (ctx.answered() || noClick) return;
        Sound.tap(); move(x);
      };
      t.addEventListener('pointerdown', e => dragStart(x, e));
      pool.append(t);
    });
    ctx.keys = (k, e) => {
      if (ctx.answered()) return false;
      if (k === 'Backspace') {
        if (buf) { buf = buf.slice(0, -1); paint(); }
        else if (chosen.length) { const last = chosen[chosen.length - 1]; move(tiles.find(x => x.o === last)); Sound.tap(); }
        if (e) e.preventDefault();
        return true;
      }
      if (k === 'Escape' && buf) { buf = ''; paint(); return true; }
      // Enter/spatie met getypte letters: kies het woord dat precies zo heet (bijv. "de" naast "del")
      if ((k === 'Enter' || k === ' ') && buf) {
        const ex = tiles.filter(x => x.t.parentNode === pool && x.key === buf);
        if (ex.length) { Sound.tap(); move(ex[0]); }
        if (e) e.preventDefault();
        return true;
      }
      if (typeof k !== 'string' || k.length !== 1) return false;
      const c = fold(k); if (!c) return false;
      const next = buf + c;
      const cands = tiles.filter(x => x.t.parentNode === pool && x.key.startsWith(next));
      if (!cands.length) { // niets past: tegels even laten schudden
        pool.classList.remove('shake'); void pool.offsetWidth; pool.classList.add('shake');
        setTimeout(() => pool.classList.remove('shake'), 400);
        return true;
      }
      buf = next;
      // uniek (of alleen dezelfde woorden, bijv. twee keer "de")? Dan meteen kiezen.
      if (cands.every(x => x.key === cands[0].key)) {
        const x = cands[0]; paint(); Sound.tap();
        x.t.classList.add('picked');
        setTimeout(() => { x.t.classList.remove('picked'); }, 250);
        move(x);
      } else paint();
      return true;
    };
    ctx.evaluate = () => {
      buf = ''; paint();
      const user = chosen.map(c => c.w).join(' ');
      const ok = S.check.norm(user) === S.check.norm(it.target);
      line.classList.add(ok ? 'right' : 'wrong');
      return { ok, user, expected: it.target, nl: it.nl };
    };
    return h('div', { class: 'order' }, h('div', { class: 'instr' }, T('order')), it.support ? h('div', { class: 'p-note' }, '🧩 Deze zin is lastig. Bouw hem eerst met de tegels, daarna typ je hem zelf.') : null, it.nl ? h('div', { class: 'prompt small' }, it.nl) : null, line, pool, kbTip);
  };

  R.match = (it, ctx) => {
    const left = U.shuffle(it.pairs.map((p, i) => ({ t: p[0], i }))), right = U.shuffle(it.pairs.map((p, i) => ({ t: p[1], i })));
    let sel = null, done = 0, mistakes = 0;
    const L = h('div', { class: 'col' }), Rr = h('div', { class: 'col' });
    const LET = 'abcdefghij';
    const btnsL = [], btnsR = [];
    function mk(o, side, n) {
      const key = side === 'l' ? String(n + 1) : LET[n];
      // Label (1–5 links, a–e rechts): tik of typ bijv. "1" en dan "a" om te koppelen.
      const b = h('button', { class: 'mt', type: 'button', 'data-i': o.i, 'data-k': key }, h('span', { class: 'k', 'aria-hidden': 'true' }, key), h('span', { class: 'mt-t', lang: side === 'l' ? 'es' : 'nl' }, o.t));
      (side === 'l' ? btnsL : btnsR).push(b);
      b.onclick = () => {
        if (b.disabled) return;
        if (side === 'l') Speech.say(o.t);
        if (!sel || sel.side === side) { if (sel) sel.b.classList.remove('sel'); sel = { o, b, side }; b.classList.add('sel'); return; }
        if (sel.o.i === o.i) {
          sel.b.classList.remove('sel'); sel.b.classList.add('done'); b.classList.add('done'); sel.b.disabled = b.disabled = true; done++; Sound.good();
          sel = null;
          if (done === it.pairs.length) ctx.submit({ ok: mistakes === 0, matchMistakes: mistakes, silent: true });
        } else {
          mistakes++; Sound.bad(); const a = sel.b; a.classList.add('shake'); b.classList.add('shake');
          setTimeout(() => { a.classList.remove('shake', 'sel'); b.classList.remove('shake'); }, 400); sel = null;
        }
      };
      return b;
    }
    left.forEach((o, n) => L.append(mk(o, 'l', n))); right.forEach((o, n) => Rr.append(mk(o, 'r', n)));
    ctx.keys = k => {
      const key = String(k).toLowerCase();
      const n = +key, li = LET.indexOf(key);
      const b = n >= 1 && n <= btnsL.length ? btnsL[n - 1] : (key.length === 1 && li >= 0 && li < btnsR.length ? btnsR[li] : null);
      if (b && !b.disabled) b.click();
    };
    ctx.auto();
    return h('div', { class: 'match' }, h('div', { class: 'instr' }, T('match')), h('div', { class: 'match-grid' }, L, Rr));
  };

  R.write = (it, ctx) => {
    ctx.free();
    const ta = h('textarea', { class: 'write-area', rows: 6, lang: 'es', spellcheck: 'false', placeholder: 'Escribe aquí… (schrijf hier in het Spaans)' });
    const out = h('div', { class: 'ai-out' });
    const btns = h('div', { class: 'row gap wrap' });
    const modelBtn = h('button', { class: 'btn ghost', type: 'button', onclick: () => {
      out.innerHTML = ''; out.append(h('div', { class: 'model' }, h('div', { class: 'eyebrow' }, '📝 Voorbeeldtekst'), h('p', { lang: 'es' }, it.task.model, speakBtn(it.task.model))));
    } }, '📝 Toon voorbeeld');
    if (S.AI.enabled()) {
      const aiBtn = h('button', { class: 'btn primary', type: 'button', onclick: async () => {
        if (ta.value.trim().length < 10) { S.toast('Schrijf eerst een paar zinnen 🙂'); return; }
        aiBtn.disabled = true; out.innerHTML = ''; const box = h('div', { class: 'ai-feedback' }, '…'); out.append(box);
        try {
          await S.AI.stream({ system: S.AI.writingSystem(), messages: [{ role: 'user', content: 'Task (in ' + (S.course.ui === 'es' ? 'Spanish' : 'Dutch') + '): ' + it.task.nl + '\n\nMy text:\n' + ta.value.trim() }], maxTokens: 2000, effort: 'medium', onText: t => { box.innerHTML = S.md(t); } });
          S.Store.skill('write', true); S.Store.save();
        } catch (e) { box.textContent = '⚠️ ' + e.message; }
        aiBtn.disabled = false;
      } }, '🤖 Feedback van de AI-docent');
      btns.append(aiBtn);
    }
    // ✅ zelfcontrole zonder AI (js/schrijfcheck.js): lengte, woorden uit de unit, leestekens, accenten
    if (S.SchrijfCheck) {
      const ckBtn = h('button', { class: 'btn ' + (S.AI.enabled() ? 'ghost' : 'primary'), type: 'button', onclick: () => {
        if (ta.value.trim().length < 10) { S.toast('Schrijf eerst een paar zinnen 🙂'); return; }
        const r = S.SchrijfCheck.report(ta.value, it.task, S.C.get(it.unit));
        out.innerHTML = '';
        out.append(S.SchrijfCheck.render(r), h('div', { class: 'model' }, h('div', { class: 'eyebrow' }, '📝 Voorbeeldtekst'), h('p', { lang: S.course.target }, it.task.model, speakBtn(it.task.model))));
        if (!it.checked) { it.checked = true; S.Store.skill('write', r.score >= r.total - 1); S.Store.save(); }
      } }, '✅ Controleer mijn tekst');
      btns.append(ckBtn);
    }
    btns.append(modelBtn);
    // iPad: cursor meteen in het schrijfveld. show() roept focusField aan binnen de tik op «Verder»; de timer is reserve.
    ctx.focusField = () => ta.focus({ preventScroll: true });
    setTimeout(() => { if (ta.isConnected && !ta.value && document.activeElement !== ta && !(document.activeElement && /INPUT|TEXTAREA/.test(document.activeElement.tagName))) ctx.focusField(); }, 80);
    return h('div', { class: 'write' }, h('div', { class: 'eyebrow' }, '✍️ ' + T('write')), h('p', { class: 'task' }, it.task.nl), ta, accentBar(ta), btns, out,
      S.AI.enabled() ? null : h('p', { class: 'muted small' }, '💡 Met de zelfcontrole zie je of je tekst lang genoeg is, of je woorden uit de unit gebruikt en of de leestekens en accenten kloppen. Met een AI-sleutel krijg je ook persoonlijke correcties.'));
  };

  /* ================== Runner ================== */
  let active = null;
  function run(session, hooks = {}) {
    if (active) active.close(true);
    const root = document.getElementById('lesson');
    root.innerHTML = ''; root.hidden = false; document.body.classList.add('in-lesson');
    // hervatten: de bewaarde rij, antwoorden en score van een onderbroken les terugzetten
    const R0 = session.resume ? S.Paused.unpack(session.resume) : null;
    const queue = R0 ? R0.queue : session.items.filter(Boolean).slice();
    if (R0) S.Gen.attachSrc(queue); // hervatte toets van vóór v1.16.1: tekst alsnog bij de leesvraag
    const graded = R0 ? R0.graded : new Map(); // item -> first result
    const total = queue.filter(it => !it.orig && isGraded(it)).length;
    let idx = 0, activeMs = 0, last = Date.now(), xp = 0, streak = 0, bestStreak = 0, misses = 0, answered = false, leaveFns = [];
    let paidXp = 0, paidMs = 0; // al bijgeschreven bij een eerdere pauze
    const mistakes = R0 ? R0.mistakes : [];
    if (R0) ({ idx, activeMs, xp, streak, bestStreak, paidXp, paidMs } = R0);
    const canPause = !!hooks.persist && !session.timer;
    function persist(at) {
      if (!canPause) return;
      if (at == null) { hooks.persist(null); return; }
      if (at <= 0 || at > queue.length) return;
      try { hooks.persist(S.Paused.pack({ queue, idx: at, graded, mistakes, xp, streak, bestStreak, activeMs, paidXp, paidMs })); } catch (e) { /* niet te bewaren: dan maar niet */ }
    }
    const timerEnd = session.timer ? Date.now() + session.timer * 1000 : null;

    const bar = h('i'); const count = h('span', { class: 'ls-count' });
    const closeBtn = h('button', { class: 'icon-btn', type: 'button', 'aria-label': 'Stoppen', onclick: () => tryClose() }, '✕');
    const timerEl = timerEnd ? h('span', { class: 'ls-timer' }) : null;
    let body = h('div', { class: 'ls-body' });
    const fb = h('div', { class: 'ls-fb' });
    const mainBtn = h('button', { class: 'btn primary wide', type: 'button' });
    const skipBtn = h('button', { class: 'btn link', type: 'button' });
    // terug naar uitleg/dialoog/kaart die je net (per ongeluk) wegtikte; nooit naar een al beantwoorde vraag
    const backBtn = h('button', { class: 'btn ghost ls-back', type: 'button', hidden: true, 'aria-label': 'Terug naar de vorige uitleg', onclick: () => { if (canBack()) { touch(); idx--; show(); } } }, '← Terug');
    // bij vragen over een dialoog of leestekst: de tekst nog eens bekijken zonder je plek kwijt te raken
    const peekBtn = h('button', { class: 'btn ghost small ls-peek-btn', type: 'button', hidden: true, onclick: () => openPeek() });
    let peekEl = null;
    /* 🐞 Bug of feedback melden bij elke vraag (Mark, 2026-12-30): komt bovenaan het rapport van Lupe en zo in de
       dinsdag-update. Eerder gemelde teksten staan als suggestie klaar tot ze verwerkt zijn (niet telkens opnieuw typen). */
    const bugBtn = h('button', { class: 'btn ghost small ls-bug-btn', type: 'button', title: 'Bug of feedback melden bij deze vraag', 'aria-label': 'Bug of feedback melden bij deze vraag', onclick: () => openBug() },
      h('span', { 'aria-hidden': 'true' }, '🐞'), h('span', { class: 'ls-bug-lbl' }, 'Melden'));
    let bugEl = null;
    function closeBug() { if (!bugEl) return; bugEl.remove(); bugEl = null; document.body.classList.remove('bug-open'); }
    function openBug() {
      const M = S.Mistakes; if (!M || !M.bug) return;
      closeBug();
      const it = queue[Math.min(idx, queue.length - 1)] || {};
      const r = answered ? lastR : null;
      const txt = el => String((el && (el.innerText || el.textContent)) || '').replace(/\s+/g, ' ').trim();
      const id = it.srsId || (it.orig && it.orig.srsId) || '';
      let cat = 'bug';
      const ta = h('textarea', { class: 'ls-bug-ta', rows: 4, maxlength: 1000, placeholder: 'Wat klopt er niet, of wat kan beter? Bijv. «mijn antwoord is ook goed», «verkeerde vertaling», «knop doet niets»…' });
      const send = h('button', { class: 'btn primary grow', type: 'button', disabled: true }, '📨 Zet in mijn rapport');
      ta.addEventListener('input', () => { send.disabled = !ta.value.trim(); });
      const catBtns = [['bug', '🐞 Bug'], ['feedback', '💡 Feedback']].map(([k, l]) => h('button', { class: 'chip toggle' + (k === cat ? ' on' : ''), type: 'button', 'aria-pressed': String(k === cat), onclick: e => {
        cat = k; catBtns.forEach(b => { const on = b === e.currentTarget; b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); });
      } }, l));
      const sug = M.bugSuggest(id);
      const sugBox = sug.length ? h('div', { class: 'ls-bug-sug' },
        h('p', { class: 'small muted' }, 'Eerder gemeld (tik om opnieuw te gebruiken, tot de volgende update):'),
        h('div', { class: 'ls-bug-chips' }, sug.map(x => h('button', { class: 'chip ls-bug-chip' + (x.here ? ' here' : ''), type: 'button', onclick: () => {
          ta.value = x.txt; send.disabled = false; cat = x.cat; catBtns.forEach((b, i) => { const on = (i === 0) === (cat === 'bug'); b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); });
        } }, (x.here ? '📍 ' : '') + (x.txt.length > 70 ? x.txt.slice(0, 68) + '…' : x.txt))))) : null;
      const qShown = (it.dialogue || it.reading) ? null : txt(body).slice(0, 160);
      send.onclick = () => {
        const e = M.bug(ta.value, cat, { it, r, title: session.title || '', scr: txt(body), fb: r ? txt(fb) : '' });
        if (!e) return;
        S.Store.save();
        closeBug(); refocus();
        S.toast && S.toast(cat === 'bug' ? '🐞 Bedankt! Je melding staat in het rapport.' : '💡 Bedankt! Je feedback staat in het rapport.', 3000);
        // hoofdprofiel op Marks account: meteen in de privé-repo voor de dinsdag-update (anders bij de dagelijkse ronde)
        try { if (S.Update && S.Update.available() && S.Profiles && S.Profiles.activeId() === S.Profiles.MAIN) S.Update.publishReport().catch(() => {}); } catch (x) { /* */ }
      };
      bugEl = h('div', { class: 'ls-bug', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Bug of feedback melden' },
        h('div', { class: 'ls-bug-card card' },
          h('h2', null, '🐞 Bug of feedback'),
          qShown ? h('p', { class: 'small muted ls-bug-q' }, 'Bij: «' + qShown + (txt(body).length > 160 ? '…' : '') + '»') : null,
          h('div', { class: 'chips' }, catBtns),
          sugBox, ta,
          h('div', { class: 'row gap wrap' },
            h('button', { class: 'btn ghost', type: 'button', onclick: () => { closeBug(); refocus(); } }, 'Annuleren'), send),
          h('p', { class: 'small muted' }, 'De vraag, je antwoord en wat er op het scherm staat gaan automatisch mee. Je ziet je meldingen terug in 📋 Rapport van Lupe.')));
      bugEl.addEventListener('click', e => { if (e.target === bugEl) { closeBug(); refocus(); } });
      root.append(bugEl); document.body.classList.add('bug-open');
      setTimeout(() => { try { ta.focus(); } catch (e) { /* */ } }, 0);
      try { ta.focus(); } catch (e) { /* binnen de tik: toetsenbord op iPad */ }
    }
    function peekSource() {
      if (answered || timerEnd) return null;
      const cur = queue[idx];
      if (cur && cur.src) return cur.src; // vraag die zijn eigen tekst meebrengt (bijv. leesvraag in de unittoets)
      if (session.mode === 'exam') return null;
      for (let i = Math.min(idx, queue.length) - 1; i >= 0; i--) if (['dialogue', 'reading'].includes(queue[i].kind)) return queue[i];
      return null;
    }
    /* 📖 Tekst en vraag samen in beeld (Mark, 2026-11-27): bij vragen óver een leestekst of dialoog staat die tekst in een
       eigen scrollvak naast de vraag (breed scherm) of erboven (staand/iPhone). Het vak blijft staan zolang de vragen
       over dezelfde tekst gaan, zodat je ook niet steeds opnieuw naar je plek hoeft te scrollen. */
    const srcKey = s => s && (s.reading || s.dialogue);
    const sameSrc = (a, b) => { const x = srcKey(a), y = srcKey(b); return !!x && !!y && (x === y || (!!x.t && x.t === y.t && !!a.reading === !!b.reading)); };
    function textSource() {
      if (timerEnd) return null;
      const cur = queue[idx]; if (!cur) return null;
      if (cur.src) return cur.src;
      // in de les Lezen/Dialoog: alleen de begripsvragen; bij dictee, zin bouwen en uitspreken zou de tekst het antwoord verklappen
      if (session.mode === 'exam' || cur.skill !== 'read' || cur.audio || !['mc', 'type'].includes(cur.kind)) return null;
      for (let i = idx - 1; i >= 0; i--) if (['dialogue', 'reading'].includes(queue[i].kind)) return queue[i];
      return null;
    }
    let txtEl = null, txtSrc = null;
    function dropText() { if (!txtEl) return; txtEl._leave.forEach(f => f()); txtEl.remove(); txtEl = txtSrc = null; lsEl.classList.remove('with-txt'); }
    function syncText() {
      const src = textSource();
      if (!src) return dropText();
      if (txtEl && sameSrc(src, txtSrc)) return;
      dropText();
      const leave = [], ctx = { aside: true, free() {}, auto() {}, onLeave: f => leave.push(f), answered: () => false, submit() {} };
      txtEl = h('div', { class: 'ls-txt', role: 'region', 'aria-label': src.kind === 'dialogue' ? 'Dialoog bij de vraag' : 'Tekst bij de vraag', tabindex: '0' }, R[src.kind](src, ctx));
      txtEl._leave = leave; txtSrc = src;
      body.before(txtEl); lsEl.classList.add('with-txt');
    }
    function closePeek() { if (!peekEl) return; peekEl._leave.forEach(f => f()); peekEl.remove(); peekEl = null; }
    function openPeek() {
      const src = peekSource(); if (!src) return;
      closePeek();
      const leave = [], ctx = { free() {}, auto() {}, onLeave: f => leave.push(f), answered: () => false, submit() {} };
      peekEl = h('div', { class: 'ls-peek', role: 'dialog', 'aria-modal': 'true' },
        h('div', { class: 'ls-peek-top' }, h('button', { class: 'btn primary', type: 'button', onclick: () => { closePeek(); refocus(); } }, '← Terug naar de vraag')),
        h('div', { class: 'ls-body' }, R[src.kind](src, ctx)));
      peekEl._leave = leave;
      root.append(peekEl);
    }
    const footNote = h('p', { class: 'ls-note small muted', hidden: true });
    const foot = h('div', { class: 'ls-foot' }, fb, h('div', { class: 'ls-actions' }, backBtn, skipBtn, mainBtn), footNote);
    /* 🌱🌳⭐ Hoe goed je dit woord / deze zin beheerst (Mark, 2026-12-18): staat direct naast het woord of de zin van de
       vraag (Mark, 2026-12-19: «niet zo verborgen boven»). Tik erop voor wat het symbool betekent. Gaat hij na een goed
       antwoord omhoog, dan springt het symbool en staat het ook in de feedback. */
    let stBtn = null, stCur = null; // stCur = status van de huidige vraag toen hij verscheen
    function stId(it) { return it && (it.srsId || (it.orig && it.orig.srsId)) || null; }
    function stShow(s, up) {
      if (!stBtn) return;
      stBtn.hidden = !s; if (!s) return;
      stBtn.dataset.st = s;
      stBtn.replaceChildren(h('span', { class: 'ls-st-ic', 'aria-hidden': 'true' }, ST_ICON(s)), h('span', { class: 'ls-st-lbl' }, ST_LABEL[s]));
      stBtn.setAttribute('aria-label', 'Hoe goed je dit kent: ' + ST_LABEL[s]);
      stBtn.classList.remove('up'); if (up) { void stBtn.offsetWidth; stBtn.classList.add('up'); }
    }
    // het woord of de zin waar de vraag over gaat; anders de opdrachtregel (bijv. bij een dictee)
    const ST_SPOT = ['.prompt', '.sentence', '.conj-frame', '.big-es', '.question', '.instr'];
    function stSync(it) {
      const id = stId(it);
      stCur = id && session.mode !== 'exam' && !it.support ? S.SRS.status(id) : null;
      stBtn = null;
      if (!stCur) return;
      const spot = ST_SPOT.map(q => body.querySelector(q)).find(Boolean);
      if (!spot) return;
      const b = stBtn = h('button', { class: 'ls-st', type: 'button', onclick: e => { e.stopPropagation(); const s = b.dataset.st; if (s) S.toast(ST_HELP[s]); } });
      spot.append(' ', b);
      stShow(stCur);
    }
    const lsEl = h('div', { class: 'ls' }, h('div', { class: 'ls-top' }, closeBtn, h('div', { class: 'ls-bar' }, bar), timerEl, peekBtn, bugBtn, count), body, foot);
    root.append(lsEl);
    /* Lange feedback scrolt binnen het paneel; een zachte vervaging onderaan laat zien dat er nog meer staat. */
    const fbFade = () => { fb.classList.toggle('scrolls', fb.scrollHeight - fb.scrollTop - fb.clientHeight > 4); };
    fb.addEventListener('scroll', fbFade, { passive: true });
    if (window.ResizeObserver) new ResizeObserver(fbFade).observe(fb); // ook als er later nog uitleg (Lupe) bij komt
    /* Toetsenbord open (iPad/iPhone): de les past zich aan het zichtbare deel van het scherm aan, zodat het invulveld
       niet achter het toetsenbord of het feedbackpaneel verdwijnt. */
    const vv = window.visualViewport;
    const fitViewport = () => {
      if (!vv) return;
      const kb = vv.scale <= 1.01 && window.innerHeight - vv.height > 120; // niet bij knijpzoomen
      lsEl.classList.toggle('kb-open', kb);
      if (kb) { root.style.height = vv.height + 'px'; root.style.top = vv.offsetTop + 'px'; root.style.bottom = 'auto'; }
      else { root.style.height = root.style.top = root.style.bottom = ''; }
      fbFade();
    };
    if (vv) { vv.addEventListener('resize', fitViewport); vv.addEventListener('scroll', fitViewport); }
    window.addEventListener('resize', fbFade);

    let tick = null;
    if (timerEnd) tick = setInterval(() => { const s = Math.max(0, Math.round((timerEnd - Date.now()) / 1000)); timerEl.textContent = '⏱ ' + s + 's'; if (s <= 0) { clearInterval(tick); finish(); } }, 250);

    /* Elke oefening krijgt een nieuw scrollvak. iPadOS/WebKit (Safari, Edge) tekende het hergebruikte
       vak soms niet opnieuw na het wisselen van de inhoud: dan bleef een strookje van de vorige oefening
       staan en waren de antwoordknoppen grotendeels onzichtbaar. */
    function freshBody() { const nb = h('div', { class: 'ls-body' }); body.replaceWith(nb); body = nb; }
    /* Ingezoomd blijven hangen (dubbeltik op iPad) liet bij een nieuwe stap alleen een stukje van het
       scherm zien, bijv. alleen de 🐢-knop en «Verder». Bij elke nieuwe stap zoomen we weer helemaal uit. */
    function unzoom() {
      const vv = window.visualViewport;
      if (!vv || vv.scale <= 1.01) return;
      const m = document.querySelector('meta[name=viewport]'); if (!m) return;
      const c = m.getAttribute('content');
      m.setAttribute('content', c + ', maximum-scale=1');
      setTimeout(() => m.setAttribute('content', c), 300); // daarna mag je weer zelf knijpzoomen
      window.scrollTo(0, 0);
    }
    /* Een zin waar je steeds op vastloopt: eerst de woorden als tegels aanklikken, dan zelf typen.
       Lastig = in je herhaling al 2× of vaker fout (of 3× fout in totaal), of net «Ik weet het niet» / bijna niets goed. */
    function hardSentence(it) {
      const c = it.srsId && S.Store.state.srs[it.srsId];
      return !!(c && ((c.l || 0) >= 2 || (c.f || 0) >= 3));
    }
    function needsTiles(it) {
      if (!it || it.kind !== 'type' || !it.translate || it.tiled || it.mainOnly || !it.answers || !it.answers[0]) return false;
      if (session.mode !== 'learn' && session.mode !== 'review') return false;
      if (session.timer || it.answers[0].split(/\s+/).length < 3) return false;
      return !!it.scaffold || hardSentence(it);
    }
    function isGraded(it) { return !['card', 'info', 'dialogue', 'write'].includes(it.kind); }
    function touch() { const n = Date.now(); activeMs += Math.min(n - last, 60000); last = n; }
    function progress() {
      const doneN = [...graded.keys()].length;
      const pct = total ? doneN / total : idx / Math.max(1, queue.length);
      bar.style.width = Math.round(Math.min(1, session.mode === 'learn' || session.mode === 'review' ? idx / queue.length : pct) * 100) + '%';
      count.textContent = Math.min(idx + 1, queue.length) + '/' + queue.length;
    }
    function onKey(e) {
      if (bugEl) { if (e.key === 'Escape') { e.preventDefault(); closeBug(); refocus(); } return; } // meldvenster open: toetsen zijn voor het venster
      // een vraag die zelf toetsen afhandelt (bijv. woordtegels typen) mag eerst; die geeft true terug als hij de toets gebruikt
      if (!answered && ctxObj && ctxObj.keys && !e.metaKey && !e.ctrlKey && !(e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.isContentEditable))
        && ['Escape', 'Enter', ' ', 'Backspace'].includes(e.key) && ctxObj.keys(e.key, e) === true) return;
      if (e.key === 'Escape') { tryClose(); return; }
      if (e.target && e.target.tagName === 'TEXTAREA') return;
      if (e.key === 'Enter') { if (!mainBtn.disabled && mainBtn.offsetParent) { e.preventDefault(); mainBtn.click(); } return; }
      // spatiebalk = Verder/Controleer, behalve in een tekstveld (daar typ je gewoon een spatie)
      if (e.key === ' ' && !(e.target && (e.target.tagName === 'INPUT' || e.target.isContentEditable))) {
        e.preventDefault(); // ook geen klik op een knop die toevallig de focus heeft
        if (!e.repeat && !mainBtn.disabled && mainBtn.offsetParent) mainBtn.click();
        return;
      }
      if (!answered && ctxObj && ctxObj.keys && !e.metaKey && !e.ctrlKey && !(e.target && e.target.tagName === 'INPUT')) ctxObj.keys(e.key, e);
    }
    document.addEventListener('keydown', onKey);
    let ctxObj = null;

    function canBack() {
      if (answered || idx <= 0 || idx > queue.length || timerEnd || session.mode === 'exam') return false;
      const prev = queue[idx - 1];
      return !!prev && !prev.orig && ['card', 'info', 'dialogue', 'reading', 'write'].includes(prev.kind);
    }
    function show() {
      closePeek(); closeBug(); unzoom();
      leaveFns.forEach(f => f()); leaveFns = [];
      if (idx >= queue.length) return finish();
      // lastige zin? Eerst met woordtegels bouwen, daarna typ je hem zelf
      if (needsTiles(queue[idx])) { queue[idx].tiled = true; queue.splice(idx, 0, { kind: 'order', support: true, target: queue[idx].answers[0], nl: queue[idx].prompt, orig: queue[idx] }); }
      progress(); persist(idx);
      const it = queue[idx];
      syncText();
      answered = false; fb.innerHTML = ''; fb.className = 'ls-fb'; fb.scrollTop = 0; foot.classList.remove('ok', 'bad'); lsEl.classList.remove('retyping');
      skipBtn.hidden = true; skipBtn.onclick = null;
      backBtn.hidden = !canBack();
      if (!backBtn.hidden) { const k = queue[idx - 1].kind; backBtn.textContent = k === 'dialogue' ? '← Dialoog' : k === 'reading' ? '← Tekst' : '← Terug'; }
      const ps = canBack() ? null : peekSource();
      peekBtn.hidden = !ps; if (ps) peekBtn.textContent = txtEl ? '⤢ Groot' : ps.kind === 'dialogue' ? '💬 Dialoog' : '📖 Tekst';
      if (ps) peekBtn.setAttribute('aria-label', (ps.kind === 'dialogue' ? 'Dialoog' : 'Tekst') + ' schermvullend bekijken');
      mainBtn.disabled = true; mainBtn.textContent = T('check'); mainBtn.hidden = false;
      const ctx = ctxObj = {
        answered: () => answered,
        mode: session.mode,
        can: v => { mainBtn.disabled = !v; },
        free: (label) => { mainBtn.disabled = false; mainBtn.textContent = label || T('next'); mainBtn.onclick = () => { touch(); idx++; show(); }; },
        auto: () => { mainBtn.hidden = true; },
        skip: (label) => { skipBtn.hidden = false; skipBtn.textContent = label || T('skip'); skipBtn.onclick = () => { touch(); idx++; show(); }; },
        submit: r => feedback(it, r),
        onLeave: f => leaveFns.push(f),
        evaluate: null, keys: null
      };
      mainBtn.onclick = () => { if (ctx.evaluate) feedback(it, ctx.evaluate()); };
      freshBody();
      const el = (R[it.kind] || R.info)(it, ctx);
      body.append(el);
      stSync(it);
      if (ctx.focusField) { try { ctx.focusField(); } catch (e) { /* */ } } // nog binnen de tik: dan komt het toetsenbord ook op iPad
    }

    function feedback(it, r) {
      if (answered) return; answered = true; touch(); lastR = r;
      skipBtn.hidden = true; backBtn.hidden = true; peekBtn.hidden = true; closePeek();
      if (it.support) { supportFeedback(it, r); return; }
      const first = !graded.has(it.orig || it);
      if (first) graded.set(it.orig || it, r.ok);
      if (r.ok) { streak++; bestStreak = Math.max(bestStreak, streak); xp += it.retry || r.hinted || r.alt ? 5 : 10; } else streak = 0;
      // twee keer achter elkaar fout? Dan eerst een makkelijkere vraag, zodat je niet in een reeks pittige vastloopt
      if (r.ok) misses = 0; else if (++misses >= 2 && session.mode !== 'exam' && !session.timer && S.Gen.easeNext(queue, idx + 1)) misses = 0;
      if (!r.ok && !r.self && r.expected) mistakes.push({ it, r });
      // item direct verwerken (SRS + statistiek) — alleen eerste poging
      if (first && hooks.onItem) hooks.onItem(it, r.ok, r);
      // gepromoveerd? (🌱 → 🌳 → ⭐) Dan zie je dat meteen, ook in de feedback
      if (stCur) { const now = S.SRS.status(stId(it)); r.stUp = ST_RANK[now] > ST_RANK[stCur] && ST_RANK[now] >= 2 ? { from: stCur, to: now } : null; if (now !== stCur) { stShow(now, !!r.stUp); stCur = now; } }
      if (session.mode === 'exam') { idx++; setTimeout(show, 120); return; }
      const retryLater = (!r.ok || r.hinted || r.alt) && !it.retry && (session.mode === 'learn' || session.mode === 'review') && !['match', 'speak', 'chat'].includes(it.kind);
      (r.ok ? Sound.good : Sound.bad)();
      // opnieuw aanbieden in leer-/herhaalmodus
      if (retryLater) {
        const copy = { ...it, retry: true, orig: it.orig || it };
        if (r.alt) mainOnlyCopy(copy);
        // zin half goed: straks alleen de foute woorden opnieuw invullen
        if (S.check.partsUsable(r.parts)) { copy.keep = { a: r.parts.a, k: r.parts.k }; r.keepLater = true; }
        // geen idee of nog niet de helft goed? Dan straks eerst met woordtegels
        if (it.translate && !r.ok && !copy.mainOnly) {
          const n = (S.check.words(it.answers[0]).length - 1) / 2;
          if (r.dontKnow ? !(r.parts && r.parts.k.length) || r.parts.k.length < n / 2 : !(r.parts && r.parts.k.length >= n / 2)) { copy.tiled = false; copy.scaffold = true; r.tilesLater = true; }
          else if (hardSentence(it)) copy.tiled = true; // al tegels gehad deze ronde
        }
        if (copy.options) copy.options = U.shuffle(copy.options);
        // niet alle herkansingen als één blok aan het eind: een paar vragen later terug, tussen de rest door
        const at = idx + 5;
        if (at < queue.length && session.mode === 'review') queue.splice(at, 0, copy); else queue.push(copy);
      }
      touch(); persist(idx + 1); // dit antwoord is verwerkt: na verversen ga je verder met de volgende vraag
      renderFeedback(it, r);
      if (S.Ask) S.Ask.sync(); // kop van het Lupe-paneel: nu «Vraag en jouw antwoord»
      requestAnimationFrame(fbFade);
      mainBtn.hidden = false; mainBtn.disabled = false; mainBtn.textContent = T('next');
      mainBtn.onclick = () => { touch(); idx++; show(); };
      retypeCur = null;
      if (wantsRetype(it, r)) retype(it, r); else setTimeout(() => mainBtn.focus({ preventScroll: true }), 50);
      const sayIt = r.expected && (it.speakAnswer || it.sentence || it.kind === 'listen' || it.word);
      if (sayIt && S.Store.state.settings.autoSpeak && it.kind !== 'speak') {
        let txt = it.sentence ? it.sentence.replace('___', (r.ok ? r.user : r.expected)) : (it.kind === 'mc' && it.word && it.q === 'Wat betekent dit?' ? it.word.es : r.expected);
        // Goed, maar anders getypt (zonder accent, synoniem)? Dan liever de ingesproken versie van het verwachte antwoord.
        if (it.sentence && r.ok && !Speech.hasClip(txt) && Speech.hasClip(it.sentence.replace('___', r.expected))) txt = it.sentence.replace('___', r.expected);
        setTimeout(() => Speech.say(txt), 150);
      }
    }

    /* Na een fout (ook na «Ik weet het niet») bij een typvraag: eerst het juiste antwoord zelf overtypen, dan pas Verder.
       Ook in een toets (unittoets, oefentoets, woordensprint zonder klok): de score staat dan al vast, overtypen verandert niets.
       Overtypen telt niet als goed antwoord en verandert de herhaling (SRS) niet. Bij een zin staan de woorden die je al
       goed had er al; je typt alleen de rest. Echt geen zin in? «Overslaan» (sneltoets Ctrl+O) gaat meteen door. */
    let retypeCur = null;
    /* Cursor terug in het typveld na een tik op 🔊, na «Terug naar de vraag» of na het sluiten van Lupe's paneel.
       Op iPad haalt elke tik op een knop de focus uit het veld (toetsenbord weg); terugzetten kan alleen binnen die tik. */
    function refocus() {
      if (peekEl || bugEl) return;
      try {
        if (retypeCur && retypeCur.focus && retypeCur.focus()) return;
        if (!answered && ctxObj && ctxObj.focusField) ctxObj.focusField();
      } catch (e) { /* */ }
    }
    // capture: vóór de eigen klik-handler van de knop (die vaak stopPropagation doet), nog binnen de tik
    const onSpeakTap = e => { const b = e.target.closest && e.target.closest('.speak'); if (b && !b.closest('.ls-peek') && !b.closest('.ls-fb')) refocus(); };
    root.addEventListener('click', onSpeakTap, true);
    function wantsRetype(it, r) {
      return !r.ok && !!r.expected && !r.self && r.matchMistakes == null && (it.kind === 'type' || it.kind === 'listen')
        && ['learn', 'review', 'test'].includes(session.mode) && !session.timer && S.Store.state.settings.retype !== false;
    }
    /* Overgetypt antwoord goed? Zelfde controle als bij een gewone vraag (hoofdletters, leestekens, haakjes), maar zonder
       typfout-marge. Extra of ontbrekende spaties en schuine strepen tellen niet: «animado/animada» = «animado / animada». */
    function retypeOk(v, answers) {
      if (!v) return false;
      if (answers.some(a => S.check.check(v, [a], { noTypo: true }).ok)) return true;
      const strict = S.Store.state.settings.strictAccents;
      const sq = s => (strict ? S.check.norm(s) : S.check.bare(s)).replace(/[\s/]+/g, '');
      const u = sq(v);
      return !!u && answers.some(a => sq(a) === u);
    }
    function retype(it, r) {
      const target = r.expected;
      const wrap = body.firstElementChild || body;
      // de tekenbalk van het eerste antwoord hoort bij het (nu dichte) invulveld: die maakt plaats voor een nieuwe
      wrap.querySelectorAll('.accent-bar').forEach(b => { b.hidden = true; });
      const keep = r.parts && S.check.partsUsable(r.parts) ? { a: r.parts.a, k: r.parts.k } : null;
      // alle goede vormen tellen: bij «animado / animada» is «animado» óf «animada» óf beide samen goed
      const answers = [...new Set([target, ...(keep ? [keep.a] : []), ...(it.kind === 'type' && Array.isArray(r.alts) ? r.alts : [])].filter(Boolean))];
      let done = false;
      const part = keep ? partialInput(keep, { can() {} }) : null;
      const inp = part ? null : textInput(esMode() ? (EN ? T_EN.typehere : 'Escribe la respuesta correcta…') : 'Typ het juiste antwoord…');
      const value = () => (part ? part.value() : inp.value).trim();
      const focus = () => { if (part) part.focus(); else inp.focus({ preventScroll: true }); };
      const status = h('div', { class: 'retype-st small muted', 'aria-live': 'polite' }, part
        ? '🟩 De groene woorden had je al goed. Typ alleen de rest over.'
        : '👀 Kijk naar het juiste antwoord hieronder en typ het over.');
      const box = h('div', { class: 'retype' },
        h('div', { class: 'retype-lbl' }, '✍️ ' + T('retype')),
        part ? part.el : inp, accentBar(() => part ? part.current() : inp), status);
      const kbd = h('kbd', { class: 'kbd-hint', 'aria-hidden': 'true' }, '⌃' + KEY_SKIP.toUpperCase());
      const finish = () => {
        done = true; skipBtn.hidden = true; skipBtn.onclick = null;
        mainBtn.disabled = false;
      };
      const success = () => {
        if (done) return; finish();
        if (part) part.mark(value(), answers); else inp.classList.remove('bad');
        if (part) part.disabled = true; else inp.disabled = true;
        box.classList.add('ok'); box.querySelectorAll('.accent-bar').forEach(b => { b.hidden = true; }); status.className = 'retype-st small'; status.textContent = '✅ Goed overgetypt! Zo onthoud je hem beter.';
        setTimeout(() => mainBtn.focus({ preventScroll: true }), 50);
      };
      const test = () => retypeOk(value(), answers);
      const onInput = () => { if (done) return; if (inp) inp.classList.remove('bad'); if (test()) success(); };
      (part ? part.inputs : [inp]).forEach(x => x.addEventListener('input', onInput));
      // Enter met een fout: laat zien wat nog niet klopt
      box.addEventListener('keydown', e => {
        if (e.key !== 'Enter' || done) return;
        if (part && !part.inputs.every(x => x.value.trim())) return; // partialInput springt naar het volgende vakje
        e.preventDefault(); e.stopPropagation();
        if (test()) { success(); return; }
        if (part) { part.inputs.forEach(x => x.classList.remove('ok', 'bad')); part.mark(value(), answers); }
        else { inp.classList.remove('bad'); void inp.offsetWidth; inp.classList.add('bad'); }
        status.className = 'retype-st small'; status.textContent = '🔎 Nog niet precies hetzelfde. Kijk nog eens goed naar het juiste antwoord.';
      });
      const skip = () => { if (done || !box.isConnected) return; finish(); touch(); idx++; show(); };
      mainBtn.disabled = true;
      skipBtn.hidden = false; skipBtn.replaceChildren(T('skip'), kbd); skipBtn.title = 'Overtypen overslaan (sneltoets: Ctrl+O)'; skipBtn.onclick = skip;
      const onKey = e => {
        if (!e.ctrlKey || e.metaKey || e.altKey || done || (e.key || '').toLowerCase() !== KEY_SKIP) return;
        e.preventDefault(); e.stopPropagation(); skip();
      };
      document.addEventListener('keydown', onKey, true);
      leaveFns.push(() => document.removeEventListener('keydown', onKey, true));
      wrap.append(box); lsEl.classList.add('retyping'); requestAnimationFrame(fbFade);
      retypeCur = { focus: () => { if (done || !box.isConnected) return false; focus(); return true; }, cancel: () => { if (done) return; finish(); box.remove(); lsEl.classList.remove('retyping'); wrap.querySelectorAll('.accent-bar').forEach(b => { b.hidden = false; }); } };
      focus(); // meteen, nog binnen de tik op «Controleer»: anders komt op iPad het toetsenbord niet
      setTimeout(() => { box.scrollIntoView({ block: 'nearest' }); focus(); }, 60);
    }

    /* Tegelstap vóór een lastige zin: geen punten, geen herhaling; alleen laten zien hoe de zin in elkaar zit. */
    function supportFeedback(it, r) {
      (r.ok ? Sound.good : Sound.bad)();
      foot.classList.add(r.ok ? 'ok' : 'bad'); fb.className = 'ls-fb show';
      fb.append(h('div', { class: 'fb-title' }, r.ok ? 'Mooi, zo zit de zin in elkaar!' : 'Bijna! Zo hoort de zin:'));
      fb.append(h('div', { class: 'fb-exp' }, h('b', { lang: 'es' }, r.expected), speakBtn(r.expected)));
      fb.append(h('div', { class: 'small' }, '⌨️ Nu typ je hem zelf. Je hebt de woorden net gezien.'));
      if (S.Store.state.settings.autoSpeak) setTimeout(() => Speech.say(r.expected), 150);
      touch(); persist(idx + 1);
      mainBtn.hidden = false; mainBtn.disabled = false; mainBtn.textContent = T('next');
      mainBtn.onclick = () => { touch(); idx++; show(); };
      setTimeout(() => mainBtn.focus({ preventScroll: true }), 50);
    }

    /* Vooraf geschreven uitleg bij de zin van deze oefening (niet bij losse woorden). */
    function feedbackNotes(it, r) {
      if (it.word || it.conj || it.kind === 'match') return it.i ? [{ html: it.i }] : [];
      // de uitzonderingen staan al in hun eigen blok (uitzBox)
      const exp = r.expected || it.answer || '';
      const text = it.sentence ? it.sentence.replace('___', exp) : (it.target || it.text || (it.translate ? exp : ''));
      if (!text && !it.i) return [];
      return findNotes(text, { extra: it.i, noUitz: true });
    }

    /* Andere uitgang dan verwacht (recomiendas i.p.v. recomienda): geen typfout, want de uitgang verandert de betekenis.
       Bij het Spaans met je/u/jullie in de vraag: uitleg over tú, usted en ustedes. */
    function formNote(it, r) {
      const u = r.form.u, e = r.form.e, B = (w) => h('b', { lang: S.course.target }, w);
      const q = String(it.prompt || it.nl || '').toLowerCase(), has = re => re.test(q);
      const bu = S.check.bare(u), be = S.check.bare(e);
      let why = null;
      if (S.course.target === 'es' && S.course.ui === 'nl') {
        if (bu === be + 's' && has(/(^|[^\p{L}])u([^\p{L}]|$)/u)) why = ['👔 «u» is beleefd (usted): dan krijgt het werkwoord de vorm van hij/zij, zónder -s: ', B(e), '. Met -s (', B(u), ') is het de je-vorm (tú).'];
        else if (be === bu + 's' && has(/(^|[^\p{L}])(je|jij)([^\p{L}]|$)/u)) why = ['🙂 «je/jij» is informeel (tú): het werkwoord krijgt een -s: ', B(e), '. Zonder -s (', B(u), ') is het de u-vorm (usted) of hij/zij.'];
        else if (be === bu + 'n' && has(/(^|[^\p{L}])jullie([^\p{L}]|$)/u)) why = ['👥 «jullie» is ustedes: het werkwoord eindigt op -n: ', B(e), '. Zonder -n (', B(u), ') is het enkelvoud (usted, hij/zij).'];
      }
      return h('div', { class: 'fb-incomplete fb-tip', 'data-notr': '' },
        h('div', null, '🔤 Geen typfout: ', B(u), ' is een andere vorm dan ', B(e), '. De uitgang bepaalt wie het doet, enkelvoud of meervoud, of mannelijk of vrouwelijk.'),
        why ? h('div', { class: 'small' }, ...why) : null);
    }

    function renderFeedback(it, r) {
      foot.classList.add(r.ok ? 'ok' : 'bad');
      fb.className = 'ls-fb show';
      // Profe Lupe reageert op je antwoord (klein, naast de titel)
      const streakLine = r.ok && session.mode !== 'exam' ? S.Tutor.lines.streak(streak) : null;
      const fbTitle = t => S.Tutor.coachOn() ? h('div', { class: 'fb-head' }, S.Tutor.avatar(44, 'fb-lupe' + (r.ok ? '' : ' sad')), h('div', { class: 'fb-title' }, streakLine || t)) : h('div', { class: 'fb-title' }, streakLine || t);
      if (r.silent && r.ok) { fb.append(fbTitle(U.pick(PRAISE))); return; }
      const lupeRow = h('div', { class: 'fb-lupe-row' });
      fb.append(fbTitle(r.dontKnow ? 'Geen probleem!' : r.ok ? U.pick(PRAISE) : U.pick(OOPS)));
      if (r.stUp) fb.append(h('div', { class: 'fb-st-up' }, ST_ICON(r.stUp.from) + ' → ' + ST_ICON(r.stUp.to) + ' ',
        h('b', null, r.stUp.to === 'mastered' ? 'Nu beheerst!' : 'Nu bekend!'), ' ', h('span', { class: 'small muted' }, r.stUp.to === 'mastered' ? 'Dit komt pas over 3 weken of later terug.' : 'Dit komt pas over een week of later terug.')));
      if (r.dontKnow && !r.tilesLater) fb.append(h('div', { class: 'small' }, '🔁 Dit komt later terug in je herhaling.'));
      if (r.tilesLater) fb.append(h('div', { class: 'small' }, '🧩 Straks bouw je deze zin eerst met woordtegels, daarna typ je hem zelf.'));
      if (r.ok && r.hinted) fb.append(h('div', { class: 'small' }, '💡 Goed, met ' + (r.hinted === 1 ? 'een hint' : r.hinted + ' hints') + ' — je krijgt hem straks nog een keer.'));
      if (r.matchMistakes) fb.append(h('div', null, r.matchMistakes + (r.matchMistakes === 1 ? ' fout' : ' fouten') + ' — die woorden komen terug in je herhaling.'));
      if (r.speakScore != null) fb.append(h('div', null, 'Uitspraakscore: ' + r.speakScore + '%'));
      if (r.ok && r.warn === 'accent') fb.append(h('div', null, (S.course.target === 'tr' && S.course.ui === 'nl' ? '✍️ Let op de Turkse letters (ç, ğ, ı, ö, ş, ü): ' : '✍️ Let op de accenten: '), h('b', { lang: 'es' }, r.expected)));
      if (r.ok && r.warn === 'enye') fb.append(h('div', null, '✍️ Let op de ñ: ', h('b', { lang: 'es' }, r.expected)));
      if (r.ok && r.warn === 'typo') fb.append(h('div', null, '🔤 Kleine typfout — precies: ', h('b', { lang: 'es' }, r.expected)));
      if (r.ok && r.warn === 'article') fb.append(h('div', null, '📌 Vergeet het lidwoord niet: ', h('b', { lang: 'es' }, r.expected)));
      if (r.ok && r.warn === 'lupe') fb.append(h('div', null, '🤖 Lupe keurde dit antwoord eerder goed. In de les staat: ', h('b', { lang: 'es' }, (r.alts || it.answers)[0]), speakBtn((r.alts || it.answers)[0])),
        h('div', { class: 'small' }, it.translate ? '🔁 Leer ook de zin uit de les: je krijgt hem straks nog een keer.' : '🔁 Leer ook het woord uit de les: je krijgt het straks nog een keer.'));
      if (r.ok && r.warn === 'british') fb.append(h('div', null, '🇬🇧 Britse spelling, ook goed! Amerikaans: ', h('b', { lang: 'en' }, r.expected)));
      if (r.ok && r.warn === 'synonym') fb.append(h('div', null, '👍 Ook goed! In de les staat: ', h('b', { lang: 'es' }, r.main)));
      if (!r.ok && r.expected && r.matchMistakes == null) {
        fb.append(h('div', { class: 'fb-exp' }, T('correct') + ': ', h('b', { lang: 'es' }, r.expected), (it.speakAnswer || it.kind === 'listen' || it.sentence) ? speakBtn(it.sentence ? it.sentence.replace('___', r.expected) : r.expected) : null));
        if (r.user && it.kind !== 'mc' && it.kind !== 'chat') fb.append(h('div', { class: 'small muted' }, 'Jouw antwoord: ' + r.user));
        // paar met een schuine streep (el chico / la chica): één van de twee is genoeg, ook met een synoniem (el niño)
        if (it.kind === 'type' && it.word && /\S\s*\/\s*\S/.test(String(r.expected || '').replace(/^(el|la|un|una|los|las)\s*\/\s*(la|una|las)\s/i, ''))) fb.append(h('div', { class: 'small fb-pair' }, '💡 Eén van de twee is genoeg.'));
        // knoppen voor Lupe meteen onder je antwoord: zo blijven ze in beeld, ook als je het antwoord daarna overtypt
        fb.append(lupeRow);
        if (it.kind === 'chat' && r.why) fb.append(h('div', { class: 'small fb-wrong' }, 'Jij koos: ', h('b', { lang: S.course.target }, r.user)), h('div', { class: 'fb-incomplete fb-tip', 'data-notr': '' }, '💬 ' + r.why));
        if (r.parts && r.parts.k.length) {
          fb.append(h('div', { class: 'small fb-wrong' }, 'Per woord: ', wordDiff(r.parts), h('span', { class: 'muted' }, ' (groen goed' + (r.parts.st.includes('accent') ? ' · geel: let op het accent' : '') + ' · rood fout)')));
          const opt = optionalPart(r.parts, it.answers);
          if (opt) fb.append(h('div', { class: 'small fb-pair' }, '💡 «' + opt.drop + '» mag je ook weglaten: «' + opt.v + '» Schrijf je het wel, dan hoort het er helemaal bij.'));
          if (r.keepLater && !r.tilesLater) fb.append(h('div', { class: 'small fb-wrong' }, '🔁 Straks staan de groene woorden er al en vul je alleen de rode opnieuw in.'));
        }
        // 🎯 gerichte tip bij precies deze fout (fb in de lesstof)
        const tip = it.fb && r.user && S.Gen.tipFor ? S.Gen.tipFor(r.user, it.fb) : '';
        if (tip) fb.append(h('div', { class: 'fb-incomplete fb-tip', html: '🎯 ' + tip }));
        // 🃏 geheugenkaartje (klinkerkaart, koppelkaart) uit de lesstof: altijd na een fout
        if (it.card) fb.append(h('div', { class: 'fb-card', 'data-notr': '', html: it.card }));
        if (r.warn === 'form' && r.form) fb.append(formNote(it, r));
        if (r.warn === 'incomplete' && r.hint) fb.append(h('div', { class: 'fb-incomplete' }, '🧩 Bijna! Je mist een stukje: «', h('b', { lang: 'es' }, r.hint), '». Leer de hele uitdrukking.'));
        if (r.warn === 'article-wrong') {
          const noun = r.expected.replace(S.Gen.ART, '');
          fb.append(h('div', null, '📌 Let op het lidwoord: ', h('b', { lang: 'es' }, r.expected), r.gender ? ' (' + noun + ' is ' + r.gender + ')' : ''));
        }
        if (r.synonym && r.main) fb.append(h('div', { class: 'small muted' }, 'In de les staat: ', h('b', { lang: 'es' }, r.main)));
        else if (it.syn && it.syn.length) fb.append(h('div', { class: 'small muted' }, 'Ook goed: ' + it.syn.filter(x => !/\//.test(x)).slice(0, 2).join(', ')));
      }
      if (!r.ok && it.conj && S.conj.table(it.conj.verb, it.conj.tense)) fb.append(conjTable(it));
      // invulzin met een werkwoord tussen haakjes: uitleg over dát werkwoord en de vorm die hier hoort
      const gv = !r.ok && r.expected && r.matchMistakes == null ? gapVerb(it) : null;
      if (gv) fb.append(gapVerbNote(it, r, gv));
      if (r.ok && it.alts && it.alts.length > 1 && it.translate) {
        const other = it.alts.filter(a => S.check.norm(a) !== S.check.norm(r.user)).slice(0, 1);
        if (other.length) fb.append(h('div', { class: 'small muted' }, 'Ook goed: ' + other[0]));
      }
      if (r.nl) fb.append(h('div', { class: 'small muted' }, (S.course.ui === 'es' ? '🌎 ' : '🇳🇱 ') + r.nl));
      // Luistervraag met een woord («Wat hoor je?»): ook bij een goed antwoord zien wat het betekent
      else if (it.word && it.audio && it.word.nl) fb.append(h('div', { class: 'small muted fb-tr' }, (S.course.ui === 'es' ? '🌎 ' : '🇳🇱 '), h('b', { lang: S.course.target }, it.word.es), ' = ' + it.word.nl));
      if (r.x) fb.append(S.Begrippen ? S.Begrippen.decorate(h('div', { class: 'fb-x' }, '💡 ' + r.x)) : h('div', { class: 'fb-x' }, '💡 ' + r.x));
      // ⚠️ Uitzondering: altijd zichtbaar (goed én fout), met de reden
      if (S.Uitz && !r.matchMistakes) { const uz = uitzBox(S.Uitz.forItem(it, r)); if (uz) fb.append(uz); }
      // 🗺️ regiowoord: waar je het zegt + het standaardwoord, ook bij goed
      if (S.Regio && it.word && !it.conj) { const rb = S.Regio.box(it.word); if (rb) fb.append(rb); }
      const notes = feedbackNotes(it, r);
      if (notes.length) {
        // fout: uitleg staat meteen open; goed: klap hem zelf open als je wilt.
        // Ging het om het werkwoord tussen haakjes? Dan staat die uitleg hierboven en is de rest van de zin extra.
        const shut = r.ok || !!gv;
        const nt = noteToggle(notes, { open: !shut, label: gv ? 'ⓘ Meer uitleg bij de zin' : 'ⓘ Uitleg', head: shut ? null : 'ⓘ Uitleg' });
        fb.append(h('div', { class: 'xi-fb' }, shut ? nt.btn : null, nt.box));
      }
      // AI-beoordeling bij vrije vertaling
      if (!r.ok && it.mainOnly && S.Mistakes && S.Mistakes.accepted(regradeKey(it), r.user)) {
        fb.querySelectorAll('.fb-wrong').forEach(x => x.remove());
        fb.append(h('div', { class: 'small' }, '🤖 Dit antwoord keurde Lupe al goed. Nu oefen je de zin zoals hij in de les staat.'));
      } else if (!r.ok && canRegrade(it) && r.user && !S.AI.off()) {
        const b = h('button', { class: 'btn small ghost fb-regrade', type: 'button' }, '🤖 Toch goed? Laat de AI het beoordelen');
        b.onclick = async () => {
          // zonder API-sleutel op dit apparaat (de sleutel wordt niet gesynchroniseerd): eerst de sleutel invullen
          if (!S.AI.enabled()) {
            if (!fb.querySelector('.fb-nokey')) lupeRow.before(h('div', { class: 'small muted fb-nokey' },
              '🔑 Op dit apparaat staat nog geen API-sleutel (die wordt niet mee-gesynchroniseerd). Plak hem in het venster van Lupe en tik daarna nog een keer op deze knop.'));
            if (S.Ask) S.Ask.open(); else location.hash = '#/ajustes';
            return;
          }
          const nk = fb.querySelector('.fb-nokey'); if (nk) nk.remove();
          b.disabled = true; b.textContent = 'AI beoordeelt…';
          try {
            const j = it.sentence && !it.prompt
              ? await S.AI.checkGap(it.sentence, it.h || '', it.nl || '', r.user, r.alts || it.answers)
              : await S.AI.checkTranslation(it.prompt, r.user, r.alts || it.answers);
            b.remove();
            // goedgekeurd: in het rapport voor de volgende update (ontbrekend antwoord of fout modelantwoord)
            const fix = j.correct && S.Mistakes ? S.Mistakes.regrade(Object.assign({}, it.orig || it, { prompt: regradeKey(it) }), r.user, j) : null;
            if (fix) S.Store.save();
            lupeRow.after(h('div', { class: 'fb-ai' }, (j.correct ? '✅ ' : '❌ ') + j.feedback, j.better ? h('div', { class: 'small', lang: 'es' }, '→ ' + j.better) : null,
              fix ? h('div', { class: 'small muted fb-fix' }, '📋 Genoteerd in je rapport voor de volgende update. Dit antwoord telt voortaan als goed.') : null));
            if (j.correct) {
              foot.classList.remove('bad'); foot.classList.add('ok');
              const ft = fb.querySelector('.fb-title'); if (ft) ft.textContent = esMode() ? (EN ? T_EN.rightafter : '¡Sí estaba bien!') : 'Toch goed!';
              const fa = fb.querySelector('.fb-lupe'); if (fa) fa.classList.remove('sad');
              fb.querySelectorAll('.fb-wrong').forEach(x => x.remove());
              const fe = fb.querySelector('.fb-exp'); if (fe && fe.firstChild) fe.firstChild.textContent = esMode() ? (EN ? T_EN.lessonsays : 'En la lección dice: ') : 'In de les staat: ';
              graded.set(it.orig || it, true);
              if (retypeCur) retypeCur.cancel(); // toch goed: niets over te typen
              // de herkansing blijft: dan oefen je de zin zoals hij in de les staat
              const rq = queue.find((q, i) => i > idx && q.orig === (it.orig || it) && q.retry);
              if (rq) { mainOnlyCopy(rq); fb.append(h('div', { class: 'small' }, it.translate ? '🔁 Leer ook de zin uit de les: je krijgt hem straks nog een keer.' : '🔁 Leer ook het woord uit de les: je krijgt het straks nog een keer.')); }
              const mi = mistakes.findIndex(m => m.it === it); if (mi >= 0) mistakes.splice(mi, 1);
              hooks.onItem && hooks.onItem(it, true, { ...r, ok: true, override: true, alt: true });
              xp += 5; progress(); if (idx < queue.length && queue[idx] === it) persist(idx + 1);
            }
          } catch (e) { b.disabled = false; b.textContent = '⚠️ ' + e.message; }
        };
        lupeRow.append(b);
      }
      // 💬 deze fout met Lupe bespreken (of melden dat de uitleg niet klopt): zij ziet de vraag, jouw antwoord en de uitleg
      if (!r.ok && r.expected && r.matchMistakes == null && S.Ask && S.Store.state.settings.lupeAsk !== false && !S.AI.off()) {
        lupeRow.append(h('button', { class: 'btn small ghost fb-ask', type: 'button', onclick: () => S.Ask.ask(r.user ? 'Waarom was mijn antwoord fout?' : 'Leg dit antwoord uit') }, '💬 Vraag Lupe hierover'));
      }
      if (!lupeRow.childNodes.length) lupeRow.remove();
    }

    /* Herkansing na een goedgekeurd alternatief: nu telt alleen de zin uit de les. */
    function mainOnlyCopy(q) { q.mainOnly = true; q.keep = null; if (q.translate) q.q = 'Vertaal zoals in de les'; else q.syn = []; }

    /* Wat Lupe ziet als je haar iets vraagt tijdens de les. */
    let lastR = null;
    function askContext() {
      const it = queue[Math.min(idx, queue.length - 1)];
      if (!it) return null;
      const txt = el => String((el && (el.innerText || el.textContent)) || '').replace(/[ \t]+/g, ' ').replace(/\n{3,}/g, '\n\n').trim().slice(0, 3000);
      let src = null;
      if (queue[idx] && queue[idx].src) src = queue[idx].src;
      else for (let i = Math.min(idx, queue.length - 1); i >= 0; i--) if (['dialogue', 'reading'].includes(queue[i].kind)) { src = queue[i]; break; }
      const parts = [];
      if (session.title) parts.push('Lesson: ' + session.title);
      if (src && src.dialogue) parts.push((src === it ? 'The learner is reading this dialogue' : 'Dialogue from earlier in this lesson') + (src.dialogue.place ? ' (' + src.dialogue.place + ')' : '') + ':\n' + src.dialogue.lines.map(([who, es, nl]) => who + ': ' + es + '  [NL: ' + nl + ']').join('\n'));
      if (src && src.reading && src.reading.cult) parts.push('This is a CULTURE text ("Cultuurmoment") about ' + (src.reading.place || 'the culture') + '. Questions may be about the culture itself: answer them with accurate cultural background, and say when a custom is regional rather than general.' + (src.reading.cult.nl ? '\nExplanation shown to the learner: ' + src.reading.cult.nl.replace(/<[^>]+>/g, '') : ''));
      if (src && src.reading) parts.push((src === it ? 'The learner is reading this text' : 'Text from earlier in this lesson') + ((src.reading.t || src.reading.title) ? ' "' + (src.reading.t || src.reading.title) + '"' : '') + ':\n' + src.reading.p.map(([es, nl]) => es + '  [NL: ' + nl + ']').join('\n'));
      const question = src !== it;
      if (question) {
        parts.push('Current exercise on screen' + (answered ? ' (already answered)' : ' (NOT answered yet)') + ':\n' + txt(body));
        if (answered) parts.push('Feedback shown after the answer:\n' + txt(fb) + (lastR && lastR.user ? '\nLearner answered: ' + lastR.user : '') + (lastR && lastR.expected ? '\nExpected answer: ' + lastR.expected : ''));
        if (answered && lastR && !lastR.ok && lastR.expected) parts.push('THE LEARNER\'S LATEST MISTAKE is this exercise: ' + mistakeLine(it, lastR) + '. If they ask about "my (last) mistake", this is it: explain why it was wrong.');
      }
      // eerdere fouten in deze les (nieuwste eerst)
      const earlier = mistakes.filter(m => !(answered && m.it === it)).slice(-5).reverse();
      if (earlier.length) parts.push('Earlier mistakes in this lesson (newest first):\n' + earlier.map(m => '- ' + mistakeLine(m.it, m.r)).join('\n'));
      const kindNl = it.reading && it.reading.cult ? culturaLabel() : { dialogue: 'Dialoog', reading: 'Leestekst', card: 'Nieuw woord', info: 'Uitleg' }[it.kind];
      const what = kindNl || (answered ? 'Vraag en jouw antwoord' : 'Vraag'), title = session.title || '';
      const label = !title ? what : title.toLowerCase().includes(what.toLowerCase()) ? title : what + ' · ' + title;
      return { label, cult: !!(src && src.reading && src.reading.cult), kind: src === it ? it.kind : 'question', question: question && isGraded(it), answered, ok: lastR ? lastR.ok : null, text: parts.join('\n\n') };
    }

    function mistakeLine(q, r) {
      const what = q.sentence ? '"' + q.sentence + '"' + (q.h ? ' (' + q.h + ')' : '') : q.conj ? 'conjugate ' + q.conj.verb + ' for ' + (q.person || '') : '"' + (q.prompt || q.nl || q.q || '') + '"';
      return what + ' — learner wrote "' + (r.dontKnow ? '(did not know)' : r.user || '') + '", correct: "' + r.expected + '"';
    }
    function summary() {
      const vals = [...graded.values()];
      const okN = vals.filter(Boolean).length;
      // newXp/newMinutes: wat nog niet bij een eerdere pauze is bijgeschreven
      return { total: vals.length, ok: okN, score: vals.length ? okN / vals.length : 1, xp, minutes: activeMs / 60000, newXp: xp - paidXp, newMinutes: Math.max(0, activeMs - paidMs) / 60000, mistakes, bestStreak, mode: session.mode, results: [...graded.entries()].map(([it, ok]) => ({ it, ok })) };
    }
    function finish() {
      touch(); if (tick) clearInterval(tick);
      persist(null);
      const sum = summary();
      const extra = (hooks.onFinish && hooks.onFinish(sum)) || {};
      if (session.mode === 'exam' && extra.silent) { close(true); extra.next && extra.next(); return; }
      dropText(); freshBody(); fb.innerHTML = ''; fb.className = 'ls-fb'; foot.classList.remove('ok', 'bad'); skipBtn.hidden = true;
      bar.style.width = '100%';
      const pct = Math.round(sum.score * 100);
      const passed = extra.passed;
      const emoji = extra.emoji || (passed === false ? '💪' : pct >= 90 ? '🏆' : pct >= 70 ? '🎉' : '👍');
      if (passed !== false && pct >= 80) S.confetti();
      S.Sound.win();
      const line = extra.lupe || S.Tutor.lines.summary({ pct, passed, total: sum.total, mistakes: sum.mistakes.length, unitDone: extra.unitDone });
      body.append(h('div', { class: 'summary' },
        S.Tutor.hero(line, emoji, { speak: true }) || h('div', { class: 'sum-emoji' }, emoji),
        h('h2', null, extra.title || (pct >= 80 ? '¡Muy bien!' : '¡Buen trabajo!')),
        extra.text ? h('p', { class: 'center' }, extra.text) : null,
        h('div', { class: 'stats-row' },
          sum.total ? statBox(pct + '%', 'score') : null,
          statBox('+' + (sum.xp + (extra.bonusXP || 0)), 'XP'),
          statBox(Math.max(1, Math.round(sum.minutes)) + ' min', 'tijd'),
          sum.bestStreak >= 3 ? statBox('🔥 ' + sum.bestStreak, 'op rij') : null),
        // 🗣️ na een gehaalde unittoets: wat je nu kunt zeggen (js/beloning.js)
        typeof extra.cando === 'function' ? extra.cando() : null,
        typeof extra.plan === 'function' ? extra.plan(() => close(true)) : null,
        // na een toets: per onderdeel wat er misging en wat je het beste kunt oefenen (met knoppen)
        typeof extra.advice === 'function' ? extra.advice(fn => { close(true); fn(); }, dedupe(sum.mistakes)) : null,
        !extra.advice && sum.mistakes.length ? h('div', { class: 'mistakes' }, h('h3', null, 'Om te onthouden'),
          dedupe(sum.mistakes).slice(0, 8).map(mistakeRow)) : null));
      mainBtn.hidden = false; mainBtn.disabled = false; mainBtn.textContent = extra.nextLabel || 'Klaar';
      mainBtn.onclick = () => { close(true); extra.next && extra.next(); };
      if (extra.note) { footNote.textContent = extra.note; footNote.hidden = false; }
      // 🔢 rondegrootte kiezen (herhaling): knoppen boven de hoofdknop, de hoofdknop en de notitie lopen mee
      if (extra.sizes) {
        const z = extra.sizes; let cur = z.pick;
        const set = n => {
          cur = n; const o = z.options.find(x => x.n === n);
          row.querySelectorAll('button').forEach(b => { const on = +b.dataset.n === n; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); });
          mainBtn.textContent = z.label(o); if (z.note) { footNote.textContent = z.note(n); footNote.hidden = false; }
        };
        const row = h('div', { class: 'ls-sizes', role: 'group', 'aria-label': z.title },
          h('span', { class: 'ls-sizes-t small muted' }, z.title),
          h('div', { class: 'ls-sizes-b' }, z.options.map(o => h('button', { class: 'ls-size', type: 'button', 'data-n': o.n, onclick: () => set(o.n) }, o.label))));
        foot.insertBefore(row, foot.querySelector('.ls-actions'));
        set(cur);
        mainBtn.onclick = () => { close(true); z.start(cur); };
      }
      if (extra.alt) { skipBtn.hidden = false; skipBtn.textContent = extra.alt.label; skipBtn.onclick = () => { close(true); extra.alt.fn(); }; }
      setTimeout(() => mainBtn.focus({ preventScroll: true }), 50);
    }
    function dedupe(ms) { const seen = new Set(); return ms.filter(m => { const k = (m.it.word ? m.it.word.id : '') + m.r.expected; if (seen.has(k)) return false; seen.add(k); return true; }); }
    function statBox(v, l) { return h('div', { class: 'stat' }, h('b', null, v), h('span', null, l)); }
    function tryClose() {
      if (idx >= queue.length || (idx === 0 && !graded.size)) return close();
      if (canPause) {
        const at = answered ? idx + 1 : idx;
        S.confirm('Pauze nemen?', `Je bent bij vraag ${Math.min(at + 1, queue.length)} van ${queue.length}. Je antwoorden en score blijven bewaard: op de startpagina ga je later verder waar je was, ook op je andere apparaten.`, 'Pauzeren', () => close());
        return;
      }
      S.confirm('Les stoppen?', 'Wat je al geoefend hebt, telt mee voor je herhaling. De stap zelf is nog niet afgerond.', 'Stoppen', () => close());
    }
    function close(silent) {
      touch(); if (tick) clearInterval(tick);
      closePeek(); closeBug(); dropText(); leaveFns.forEach(f => f()); Speech.stop(); Speech.abortListening();
      document.removeEventListener('keydown', onKey); root.removeEventListener('click', onSpeakTap, true);
      if (vv) { vv.removeEventListener('resize', fitViewport); vv.removeEventListener('scroll', fitViewport); }
      window.removeEventListener('resize', fbFade);
      root.style.height = root.style.top = root.style.bottom = '';
      root.hidden = true; root.innerHTML = ''; document.body.classList.remove('in-lesson');
      if (S.Ask) S.Ask.setSource(null);
      if (!silent && hooks.onAbort) {
        hooks.onAbort(summary());
        paidXp = xp; paidMs = activeMs;
        persist(answered ? idx + 1 : idx);
      }
      active = null;
      hooks.onClose && hooks.onClose();
    }
    active = { close, refocus };
    // Profe Lupe (knop rechts) kijkt mee: dialoog/tekst, de vraag, jouw antwoord en de feedback
    if (S.Ask) S.Ask.setSource(() => askContext());
    show();
  }

  /* Eén fout op het eindscherm: het goede antwoord (met luisterknop) en waar het over ging. */
  function mistakeRow(m) {
    const es = m.it.word ? m.it.word.es : m.it.sentence ? m.it.sentence.replace('___', m.r.expected) : m.it.conj ? m.it.person + ' ' + m.r.expected : m.r.expected;
    const sub = m.it.word ? m.it.word.nl : m.it.conj ? m.it.prompt + ' · ' + m.it.sub : (m.it.prompt || m.it.nl || m.it.q || '');
    return h('div', { class: 'mistake' }, speakBtn(m.it.word || m.it.sentence || m.it.speakAnswer || m.it.kind !== 'mc' ? es : null), h('div', null, h('div', { class: 'es', lang: 'es' }, es), h('div', { class: 'small muted' }, sub)));
  }

  S.Lesson = { refocus: () => { if (active) active.refocus(); }, R, culturaWeet, culturaLabel, mistakeRow, run, grammarBlock, speakBtn, accentBar, T, esMode, conjTable, noteToggle, findNotes, wordTaps };
})(window.SPT);
