/* Zwakke punten (#/zwak): alles wat nog niet goed gaat op één plek, met per onderdeel een knop om het meteen te oefenen.
   - Grammatica: onderwerpen (tags) met minder dan 80% goed, of die in de laatste 30 dagen ≥2× misgingen bij Lupe of in oefeningen.
   - Woorden, zinnen en werkwoorden: de 🎯 zwakke kaarten uit de herhaling (S.Vocab.isWeak).
   Gebruikt alleen bestaande gegevens (state.tags, state.srs, state.lupe); niets nieuws om te bewaren. */
(function (S) {
  'use strict';
  const { U, C } = S;
  const h = U.h;
  const st = () => S.Store.state;
  const PCT = 0.8, MIN = 3;
  /* Schermteksten: Nederlands, of Spaans in een cursus met Spaanse uitleg (en-es, nl-es). */
  const ES = !!(S.course && S.course.ui === 'es');
  const L = (nl, es) => (ES ? es : nl);

  /* ---------- gegevens (zonder DOM, getest in tests/run.js) ---------- */
  /** Zwakke grammatica-onderwerpen, zwakste eerst. */
  function topics(now = Date.now()) {
    const tags = st().tags || {};
    const rep = S.Mistakes ? S.Mistakes.report(30, now) : { topics: [], exTopics: [] };
    const lupe = {}, exN = {}, last = {};
    rep.topics.forEach(t => { lupe[t.tag] = t.n; const e = t.ex[0]; if (e) last[t.tag] = { wrong: e.w, right: e.c, t: e.t, src: 'lupe' }; });
    rep.exTopics.forEach(t => { exN[t.tag] = t.n; const e = t.ex[0]; if (e && (!last[t.tag] || e.t > last[t.tag].t)) last[t.tag] = { wrong: e.dk ? '' : e.u, right: e.a, q: e.q, t: e.t, src: 'ex' }; });
    const keys = new Set(Object.keys(tags).concat(Object.keys(lupe), Object.keys(exN)));
    const out = [];
    keys.forEach(tag => {
      if (!tag || tag === 'vocab' || tag === 'other') return;
      const v = tags[tag] || { ok: 0, no: 0 }, n = v.ok + v.no, pct = n ? v.ok / n : 0;
      const lowPct = n >= MIN && pct < PCT, recent = (lupe[tag] || 0) >= 2 || (exN[tag] || 0) >= 2;
      if (!lowPct && !recent) return;
      const unit = uitlegUnit(tag);
      out.push({ tag, label: C.tag(tag), ok: v.ok, n, pct: n ? pct : null, lupe: lupe[tag] || 0, ex: exN[tag] || 0, unit, last: last[tag] || null,
        // hoe erg: weinig goed weegt het zwaarst, recente fouten tellen mee
        score: (n ? 1 - pct : 0.5) + Math.min(0.5, ((lupe[tag] || 0) + (exN[tag] || 0)) * 0.05) });
    });
    return out.sort((a, b) => b.score - a.score || (a.pct == null ? 1 : a.pct) - (b.pct == null ? 1 : b.pct));
  }
  /** Waar het onderwerp wordt uitgelegd: de eerste unit die je al gehad hebt met ≥2 oefeningen erover (dus niet een B1-unit
      als je het in A1 leerde); anders de unit met de meeste oefeningen erover. */
  function uitlegUnit(tag) {
    const done = st().units || {};
    const first = C.all().find(u => done[u.id] && u.ex.filter(e => e.tag === tag).length >= 2);
    return first || (S.Mistakes ? S.Mistakes.unitsFor(tag)[0] || null : null);
  }
  /** Zwakke woorden, zinnen en werkwoorden uit de herhaling (zwakste eerst). */
  function words() {
    if (!S.Vocab) return [];
    return S.Vocab.filter(S.Vocab.all(), { group: 'weak', sort: 'weak' });
  }
  function summary(now) {
    const t = topics(now), w = words();
    return { topics: t, words: w, total: t.length + w.length, nw: w.filter(x => x.type === 'w').length, nx: w.filter(x => x.type === 'x').length, nc: w.filter(x => x.type === 'c').length };
  }

  /* ---------- oefensessies ---------- */
  /** Oefeningen voor deze onderwerpen (ook uit de unit waar het wordt uitgelegd), plus zwakke kaarten. */
  function session(tags, wordIds = [], title = L('Zwakke punten', 'Puntos débiles')) {
    const G = S.Gen;
    let items = tags.length ? S.Mistakes.practice(tags.filter(t => t !== 'conj'), []).items : [];
    if (tags.includes('conj')) items = items.concat(G.weakTraining(['conj']).items.filter(i => i.conj).slice(0, 8));
    if (items.length > 15) items = U.sample(items, 15);
    const ids = wordIds.filter(id => st().srs[id]);
    if (ids.length) items = items.concat(G.reviewSession(ids.length, ids).items);
    return { title, items: G.mix(U.shuffle(items)), mode: 'learn' };
  }
  function run(ses) {
    if (!ses.items.length) { S.toast(L('Nog geen oefeningen hiervoor. Kijk bij de uitleg in de les.', 'Todavía no hay ejercicios para esto. Mira la explicación en la lección.')); return; }
    S.runSession(ses);
  }
  const practiceAll = sm => run(session(sm.topics.slice(0, 4).map(t => t.tag), sm.words.slice(0, 10).map(x => x.id), L('Al je zwakke punten', 'Todos tus puntos débiles')));
  const practiceTopic = t => run(session([t.tag], [], L('Oefen: ', 'Practica: ') + t.label));
  const practiceWords = (list, title) => { const ids = list.slice(0, 20).map(x => x.id); const ses = S.Gen.reviewSession(ids.length, ids); ses.title = title; ses.mode = 'review'; run(ses); };
  function openUitleg(u) {
    try { sessionStorage.setItem('spt.utab', 0); } catch (e) { /* */ }
    location.hash = '#/unit/' + u.id;
    setTimeout(() => { const p = document.querySelector('.tab-pane'), el = p && (p.closest('section') || p); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 300);
  }

  /* ---------- zwak punt van de dag (dagplan op Hoy) ---------- */
  const DAY_SKIP = ['lupe', 'spreid']; // chat en 5-dagenronde passen niet in één dagtaak
  /** Strategie voor een onderwerp: de beste volgens S.Strat (wat bij jou werkt eerst), zonder chat of meerdaagse ronde. */
  function dayStrat(key) {
    if (!S.Strat || /^~/.test(key)) return null;
    const r = S.Strat.rank(key).filter(x => x.status !== 'uit' && !DAY_SKIP.includes(x.s.id))[0];
    return r ? r.s : null;
  }
  /** Eén gekozen zwak punt voor vandaag. Wordt in de dag bewaard (done.wk / done.ws), zodat het de hele dag hetzelfde blijft.
      Volgorde: hardnekkige onderwerpen, dan zwakke grammatica, en anders je zwakke woorden ('~w'). Null als er niets zwak is. */
  function ofDay(day, now = new Date()) {
    const d = day.done || (day.done = {});
    if (!d.wk) {
      const hard = S.Strat ? S.Strat.topics().map(t => t.key) : [];
      const keys = [...new Set(hard.concat(topics(now.getTime()).map(t => t.tag)))];
      const k = S.Dagplan.pickWeak(keys, st().days, now) || (words().length ? '~w' : null);
      if (!k) return null;
      d.wk = k;
      const s = dayStrat(k); if (s) d.ws = s.id;
    }
    const key = d.wk;
    if (key === '~w') { const w = words(); return { key, words: true, label: L('Je zwakke woorden', 'Tus palabras débiles'), n: Math.min(10, w.length), list: w }; }
    const s = d.ws && S.Strat ? S.Strat.LIST.find(x => x.id === d.ws) : null;
    return { key, label: S.Strat ? S.Strat.label(key) : C.tag(key), strat: s && S.Strat.available(key, s.id) ? s : null, stub: !!(S.Strat && S.Strat.isStubborn(key)) };
  }
  function startOfDay(w) {
    if (!w) return;
    if (w.words) {
      const ids = w.list.slice(0, 10).map(x => x.id), ses = S.Gen.reviewSession(ids.length, ids);
      ses.title = L('🎯 Zwak punt van de dag · woorden', '🎯 Punto débil del día · palabras'); ses.mode = 'review';
      if (!ses.items.length) return run(ses);
      return S.runSession(ses, { desc: { kind: 'plain', mark: 'weak' } });
    }
    if (w.strat) return S.Strat.start(w.key, w.strat.id, { mark: 'weak' });
    const ses = session([w.key], [], L('🎯 Zwak punt van de dag · ', '🎯 Punto débil del día · ') + w.label);
    if (!ses.items.length) return run(ses);
    S.runSession(ses, { desc: { kind: 'plain', mark: 'weak' } });
  }

  /* ---------- scherm ---------- */
  const pctTxt = p => Math.round(p * 100) + '%';
  function pbar(p) {
    const col = p < 0.5 ? 'var(--bad)' : p < 0.7 ? 'var(--gold)' : 'var(--blue)';
    return h('div', { class: 'zw-bar', title: pctTxt(p) + L(' goed', ' correcto') }, h('i', { style: { width: Math.max(4, Math.round(p * 100)) + '%', background: col } }));
  }
  function topicRow(t) {
    const why = [];
    if (t.pct != null) why.push(L(t.ok + ' van ' + t.n + ' goed', t.ok + ' de ' + t.n + ' correctas'));
    if (t.lupe) why.push(L('🎭 ' + t.lupe + '× fout bij Lupe deze maand', '🎭 ' + t.lupe + '× mal con Lupe este mes'));
    if (t.ex) why.push(L('✏️ ' + t.ex + '× fout in oefeningen deze maand', '✏️ ' + t.ex + '× mal en ejercicios este mes'));
    const l = t.last;
    const sb = S.Strat ? S.Strat.block(t.tag, { quiet: true }) : null, stub = S.Strat && S.Strat.isStubborn(t.tag);
    return h('div', { class: 'zw-topic' + (stub ? ' zw-stub' : '') },
      h('div', { class: 'zw-top' },
        h('div', { class: 'grow' }, h('b', null, t.label), h('small', { class: 'muted' }, why.join(' · '))),
        t.pct != null ? h('div', { class: 'zw-pct' }, pbar(t.pct), h('b', null, pctTxt(t.pct))) : null),
      l && l.right ? h('div', { class: 'small zw-ex' }, h('span', { class: 'muted' }, L('Laatste fout: ', 'Último error: ')),
        l.wrong ? [h('s', { lang: 'es' }, l.wrong), ' → '] : h('span', { class: 'muted' }, L('(niet geweten) ', '(no lo sabías) ')), h('b', { lang: 'es' }, l.right)) : null,
      sb,
      h('div', { class: 'row gap wrap zw-acts' },
        h('button', { class: 'btn ' + (stub ? 'ghost' : 'primary') + ' small', type: 'button', onclick: () => practiceTopic(t) }, stub ? L('🎯 Gewoon oefenen', '🎯 Practicar normal') : L('🎯 Oefen dit', '🎯 Practica esto')),
        t.unit ? h('button', { class: 'btn ghost small', type: 'button', onclick: () => openUitleg(t.unit) }, L('📘 Uitleg · ', '📘 Explicación · ') + t.unit.level + ' ' + t.unit.title) : null));
  }
  function page() {
    const wrap = h('div', { class: 'page zwak-page' });
    const sm = summary();
    wrap.append(h('a', { class: 'back', href: '#/hoy' }, '← Hoy'), h('h1', null, L('🎯 Mijn zwakke punten', '🎯 Mis puntos débiles')),
      h('p', { class: 'muted' }, L('Alles wat nog niet goed gaat, op één plek: grammatica-onderwerpen en woorden. Tik op 🎯 Oefen dit om meteen gericht te oefenen.', 'Todo lo que todavía no sale bien, en un solo lugar: temas de gramática y palabras. Toca 🎯 Practica esto para practicar justo eso.')));
    if (!sm.total) {
      wrap.append(S.Tutor.coach({ es: '¡Muy bien! Por ahora no veo puntos débiles.', nl: 'Heel goed! Ik zie op dit moment geen zwakke punten.' }, { full: true }) || '',
        h('div', { class: 'card' }, h('p', null, L('💪 Je hebt op dit moment geen zwakke punten.', '💪 Por ahora no tienes puntos débiles.')),
          h('p', { class: 'small muted' }, L('Zodra iets een paar keer misgaat in een les, herhaling of gesprek met Lupe, zie je het hier, met een knop om het te oefenen.', 'En cuanto algo salga mal unas veces en una lección, un repaso o una conversación con Lupe, lo verás aquí, con un botón para practicarlo.')),
          h('a', { class: 'btn primary wide', href: '#/hoy' }, L('Verder met je les', 'Seguir con tu lección'))));
      return wrap;
    }
    const top = sm.topics[0];
    wrap.append(S.Tutor.coach(top ? { es: 'Practiquemos ' + (top.label.length < 40 ? '«' + top.label + '»' : 'esto') + ' un poco más.', nl: 'Laten we «' + top.label + '» nog wat oefenen.' }
      : { es: 'Repasemos estas palabras juntos.', nl: 'Laten we deze woorden samen herhalen.' }, { full: true }) || '');
    const drip = S.Strat && S.Strat.dripCard(); if (drip) wrap.append(drip);
    // één grote knop voor alles samen
    wrap.append(h('div', { class: 'card zw-all' },
      h('div', { class: 'zw-counts' },
        h('a', { class: 'zw-count', href: '#zw-gram', onclick: e => { e.preventDefault(); const el = wrap.querySelector('#zw-gram'); if (el) el.scrollIntoView({ behavior: 'smooth' }); } }, h('b', null, sm.topics.length), h('small', null, L('🧩 grammatica', '🧩 gramática'))),
        h('a', { class: 'zw-count', href: '#zw-woord', onclick: e => { e.preventDefault(); const el = wrap.querySelector('#zw-woord'); if (el) el.scrollIntoView({ behavior: 'smooth' }); } }, h('b', null, sm.words.length), h('small', null, L('📚 woorden en zinnen', '📚 palabras y frases')))),
      h('button', { class: 'btn primary wide', type: 'button', onclick: () => practiceAll(sm) }, L('🎯 Oefen alles door elkaar', '🎯 Practica todo mezclado')),
      h('p', { class: 'small muted' }, L('Een korte ronde met je ' + (sm.topics.length ? 'zwakste onderwerpen' : '') + (sm.topics.length && sm.words.length ? ' en ' : '') + (sm.words.length ? 'zwakste woorden' : '') + '. Of kies hieronder één onderdeel.', 'Una ronda corta con tus ' + (sm.topics.length ? 'temas más débiles' : '') + (sm.topics.length && sm.words.length ? ' y ' : '') + (sm.words.length ? 'palabras más débiles' : '') + '. O elige abajo una parte.'))));
    // grammatica
    const gram = h('section', { class: 'sec', id: 'zw-gram' }, h('h2', { class: 'sec-title' }, L('🧩 Grammatica', '🧩 Gramática')));
    if (sm.topics.length) gram.append(h('p', { class: 'small muted' }, L('Onderwerpen met minder dan 80% goed, of die de laatste tijd vaak misgingen. Zwakste bovenaan.', 'Temas con menos del 80% correcto, o que últimamente salieron mal varias veces. Los más débiles arriba.')), h('div', { class: 'zw-topics' }, sm.topics.map(topicRow)));
    else gram.append(h('div', { class: 'card' }, h('p', { class: 'small' }, L('💪 Geen zwakke grammatica-onderwerpen. ¡Muy bien!', '💪 No hay temas de gramática débiles. ¡Muy bien!'))));
    wrap.append(gram);
    // 🧪 werkwoordstijden die hardnekkig fout blijven gaan, en wat bij jou werkt (js/strategie.js)
    const cr = S.Strat ? S.Strat.conjRows() : [];
    if (cr.length) wrap.append(h('section', { class: 'sec', id: 'zw-conj' }, h('h2', { class: 'sec-title' }, L('🔁 Hardnekkige werkwoorden', '🔁 Verbos persistentes')),
      h('p', { class: 'small muted' }, L('Deze vervoegingen heb je al vaak geoefend en ze gaan nog steeds mis. Tijd voor een andere aanpak.', 'Ya practicaste mucho estas conjugaciones y todavía salen mal. Toca otra forma.')), h('div', { class: 'zw-topics' }, cr)));
    const ov = S.Strat && S.Strat.overview();
    if (ov) wrap.append(h('section', { class: 'sec', id: 'zw-werkt' }, h('h2', { class: 'sec-title' }, L('🧪 Wat werkt voor jou', '🧪 Lo que te funciona')), ov));
    else if (S.Methods) wrap.append(h('a', { class: 'card mt-promo', href: '#/methodes' }, h('span', { class: 'mt-promo-ic', 'aria-hidden': 'true' }, '📖'), h('div', { class: 'grow' }, h('b', null, L('Leermethodes', 'Métodos de estudio')), h('small', { class: 'muted' }, L('Blijft iets fout gaan? Lees hoe de app het dan anders aanpakt en meet wat bij jou werkt.', '¿Algo sigue saliendo mal? Lee cómo la app lo intenta de otra forma y mide qué te funciona.'))), h('span', { class: 'fold-chev', 'aria-hidden': 'true' }, '›')));
    // woorden
    const wsec = h('section', { class: 'sec', id: 'zw-woord' }, h('h2', { class: 'sec-title' }, L('📚 Woorden, zinnen en werkwoorden', '📚 Palabras, frases y verbos')));
    if (sm.words.length) {
      const lines = [];
      if (sm.nw) lines.push(ES ? sm.nw + (sm.nw === 1 ? ' palabra' : ' palabras') : U.plural(sm.nw, 'woord', 'woorden'));
      if (sm.nx) lines.push(ES ? sm.nx + (sm.nx === 1 ? ' frase' : ' frases') : U.plural(sm.nx, 'zin', 'zinnen'));
      if (sm.nc) lines.push(ES ? sm.nc + (sm.nc === 1 ? ' tiempo verbal' : ' tiempos verbales') : U.plural(sm.nc, 'werkwoordstijd', 'werkwoordstijden'));
      const SHOW = 8;
      wsec.append(h('p', { class: 'small muted' }, lines.join(', ') + L(' die je fout had en die nog niet vastzitten. Tik op een regel voor uitleg en een voorbeeldzin.', ' que fallaste y que todavía no se te quedan. Toca una línea para ver la explicación y una frase de ejemplo.')),
        h('div', { class: 'voc-list' }, sm.words.slice(0, SHOW).map(S.Vocab.row)),
        h('div', { class: 'row gap wrap zw-acts' },
          h('button', { class: 'btn primary', type: 'button', onclick: () => practiceWords(sm.words, L('Zwakke woorden', 'Palabras débiles')) }, L('🎯 Oefen ' + (sm.words.length > 20 ? 'de zwakste 20' : sm.words.length === 1 ? 'dit woord' : 'deze ' + sm.words.length), '🎯 Practica ' + (sm.words.length > 20 ? 'las 20 más débiles' : sm.words.length === 1 ? 'esta palabra' : 'estas ' + sm.words.length))),
          sm.words.length > SHOW ? h('button', { class: 'btn ghost', type: 'button', onclick: () => S.Vocab.show('weak') }, L('Alle ' + sm.words.length + ' bekijken', 'Ver las ' + sm.words.length)) : null));
    } else wsec.append(h('div', { class: 'card' }, h('p', { class: 'small' }, L('💪 Geen zwakke woorden. ¡Muy bien!', '💪 No hay palabras débiles. ¡Muy bien!'))));
    wrap.append(wsec);
    // meer
    wrap.append(h('section', { class: 'sec' }, h('h2', { class: 'sec-title' }, L('Meer', 'Más')),
      h('div', { class: 'row gap wrap' },
        h('a', { class: 'btn ghost', href: '#/rapport' }, L('📋 Rapport van Lupe', '📋 Reporte de Lupe')),
        h('a', { class: 'btn ghost', href: '#/woordenschat' }, L('📋 Al mijn woorden', '📋 Todas mis palabras')),
        h('a', { class: 'btn ghost', href: '#/perfil' }, L('📊 Mijn voortgang', '📊 Mi progreso')))));
    return wrap;
  }

  /** Kaart voor Hoy: hoeveel zwakke punten, de zwakste genoemd, met Oefen nu + Bekijk. Null als er niets is. */
  function hoyCard() {
    const sm = summary(), drip = S.Strat && S.Strat.dripCard();
    if (!sm.total) return drip;
    const hard = S.Strat ? S.Strat.topics()[0] : null;
    const names = sm.topics.slice(0, 2).map(t => t.label);
    const parts = [];
    if (sm.topics.length) parts.push(ES ? sm.topics.length + (sm.topics.length === 1 ? ' tema' : ' temas') : U.plural(sm.topics.length, 'onderwerp', 'onderwerpen'));
    if (sm.words.length) parts.push(ES ? sm.words.length + (sm.words.length === 1 ? ' palabra' : ' palabras') : U.plural(sm.words.length, 'woord', 'woorden'));
    return h('div', { class: 'card zw-hoy' },
      h('a', { class: 'zw-hoy-head', href: '#/zwak' },
        h('span', { class: 'zw-hoy-ic', 'aria-hidden': 'true' }, '🎯'),
        h('div', { class: 'grow' }, h('b', null, L('Je zwakke punten', 'Tus puntos débiles')), h('small', { class: 'muted' }, parts.join(' · ') + (names.length ? L(' · vooral ', ' · sobre todo ') + names.join(', ') : ''))),
        h('span', { class: 'fold-chev', 'aria-hidden': 'true' }, '›')),
      hard && hard.next ? h('div', { class: 'zw-hoy-hard small' }, h('span', { class: 'st-chip' }, L('🔁 Hardnekkig', '🔁 Persistente')), ' ', h('b', null, hard.label), L(' blijft fout gaan. ', ' sigue saliendo mal. '),
        h('button', { class: 'btn link small', type: 'button', onclick: () => S.Strat.start(hard.key, hard.next.id) }, L('🧪 Probeer het anders: ', '🧪 Pruébalo de otra forma: ') + hard.next.icon + ' ' + (S.docentNaam ? S.docentNaam(ES && hard.next.es ? hard.next.es[0] : hard.next.name) : hard.next.name))) : null,
      drip ? h('div', { class: 'zw-hoy-drip' }, [...drip.querySelectorAll('button')]) : null,
      h('div', { class: 'row gap wrap' },
        h('button', { class: 'btn primary', type: 'button', onclick: () => practiceAll(sm) }, L('🎯 Oefen nu', '🎯 Practica ahora')),
        h('a', { class: 'btn ghost', href: '#/zwak' }, L('Bekijk wat en waarom', 'Ver qué y por qué'))));
  }

  S.Weak = { topics, words, summary, session, page, hoyCard, ofDay, startOfDay, dayStrat };
})(window.SPT);
