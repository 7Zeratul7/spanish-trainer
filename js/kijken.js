/* 📺 Kijken en luisteren (#/kijken, #/kijken/B1): echt materiaal in de doeltaal om te leren verstaan, per CEFR-niveau.
   Mark (2026-12-08): «een sectie met links naar video's enz. per niveau om te kijken om te leren», «niet les videos»:
   dus series, films, vlogs, kinderprogramma's en podcasts, geen uitlegvideo's. Lijsten: content/kijken.js (S.KIJKEN[taal]).
   Taalonafhankelijk: de doeltaal van de cursus kiest de lijst; schermteksten in het Nederlands of Spaans (cursussen en-es, nl-es).
   «Bekeken» staat in Store.state.kijk['<taal>:<id>'] = tijdstip (samengevoegd bij synchroniseren). */
(function (S) {
  'use strict';
  const U = S.U, h = U && U.h;
  const st = () => S.Store.state;
  const ES = !!(S.course && S.course.ui === 'es');
  const L = (nl, es) => (ES ? es : nl);
  const target = () => (S.course && S.course.target) || 'es';
  const LV = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  const TYPES = [
    ['yt', '📺', 'YouTube', 'YouTube', 'YouTube', 'YouTube'],
    ['serie', '🍿', 'Series', 'Series', 'serie', 'serie'],
    ['film', '🎬', 'Films', 'Películas', 'film', 'película'],
    ['podcast', '🎧', 'Podcasts', 'Pódcasts', 'podcast', 'pódcast']
  ];
  const typeOf = id => TYPES.find(t => t[0] === id) || TYPES[0];
  const LAND = {
    latam: ['Latijns-Amerika', 'Latinoamérica'], mx: ['Mexico', 'México'], co: ['Colombia', 'Colombia'], ar: ['Argentinië', 'Argentina'],
    ec: ['Ecuador', 'Ecuador'], pe: ['Peru', 'Perú'], cl: ['Chili', 'Chile'], us: ['Verenigde Staten', 'Estados Unidos'], gb: ['Verenigd Koninkrijk', 'Reino Unido'],
    nl: ['Nederland', 'Países Bajos'], be: ['België', 'Bélgica'], fr: ['Frankrijk', 'Francia'], de: ['Duitsland', 'Alemania'], tr: ['Turkije', 'Turquía']
  };
  const landName = c => (LAND[c] ? LAND[c][ES ? 1 : 0] : c);

  /* ---------- gegevens (zonder DOM, getest in tests/run.js) ---------- */
  function list(tl = target()) { return (S.KIJKEN && S.KIJKEN[tl]) || []; }
  function forLevel(lvl, tl = target(), type = '') { return list(tl).filter(x => x.lv.includes(lvl) && (!type || x.type === type)); }
  const key = (x, tl = target()) => tl + ':' + x.id;
  const kijk = () => st().kijk || (st().kijk = {});
  const seen = (x, tl) => !!kijk()[key(x, tl)];
  function toggle(x, tl) {
    const k = key(x, tl), m = kijk();
    if (m[k]) delete m[k]; else m[k] = Date.now();
    S.Store.save();
    return !!m[k];
  }
  const text = x => (ES ? x.es || x.nl : x.nl);
  /** Niveau om mee te openen: je huidige niveau (zoals op je profiel), anders het laagste met materiaal. */
  function startLevel() {
    let lvl = 'A1';
    try { if (S.P && S.P.estimate) lvl = S.P.estimate().lvl || 'A1'; } catch (e) { /* negeer */ }
    if (forLevel(lvl).length) return lvl;
    return LV.find(l => forLevel(l).length) || 'A1';
  }

  /* ---------- weergave ---------- */
  function flag(c) {
    if (c === 'latam') return h('span', { class: 'kk-globe', 'aria-hidden': 'true' }, '🌎');
    return h('img', { class: 'kk-flag', src: 'icons/vlaggen/' + c + '.png', alt: '', width: 20, height: 15, loading: 'lazy', decoding: 'async' });
  }
  function card(x, tl) {
    const T = typeOf(x.type);
    const btn = h('button', { class: 'btn ghost small kk-seen' + (seen(x, tl) ? ' on' : ''), type: 'button', 'aria-pressed': String(seen(x, tl)) });
    const paint = () => { const on = seen(x, tl); btn.classList.toggle('on', on); btn.setAttribute('aria-pressed', String(on)); btn.textContent = on ? L('✓ Bekeken', '✓ Visto') : L('Bekeken?', '¿Visto?'); };
    btn.onclick = () => { toggle(x, tl); paint(); };
    paint();
    return h('article', { class: 'card kk-item' + (seen(x, tl) ? ' seen' : ''), id: 'kk-' + x.id },
      h('div', { class: 'kk-top' },
        h('span', { class: 'kk-ic', 'aria-hidden': 'true' }, T[1]),
        h('div', { class: 'grow' },
          h('b', { class: 'kk-name', lang: tl }, x.name),
          h('div', { class: 'kk-meta small muted' },
            h('span', { class: 'kk-land' }, flag(x.land), landName(x.land)),
            h('span', null, ' · ' + (ES ? T[5] : T[4]) + (x.waar ? ' · ' + x.waar : '') + (x.kids ? L(' · voor kinderen', ' · para niños') : '')))),
        h('span', { class: 'kk-lv small' }, x.lv.length > 1 ? x.lv[0] + '–' + x.lv[x.lv.length - 1] : x.lv[0])),
      h('p', { class: 'kk-txt' }, text(x)),
      h('div', { class: 'row gap wrap kk-acts' },
        h('a', { class: 'btn primary small kk-open', href: x.url, target: '_blank', rel: 'noopener noreferrer' }, L('Openen ↗', 'Abrir ↗')),
        btn));
  }
  function page(arg) {
    const tl = target();
    const wrap = h('div', { class: 'page kk-page' });
    const back = h('a', { class: 'back', href: '#/practica', onclick: e => { if (history.length > 1) { e.preventDefault(); history.back(); } } }, L('← Terug', '← Volver'));
    const lang = S.course && S.course.name ? (ES ? S.course.name.es : S.course.name.nl) : '';
    wrap.append(back, h('h1', null, L('📺 Kijken en luisteren', '📺 Ver y escuchar')),
      h('p', { class: 'muted' }, L('Echt ' + lang + ' om naar te kijken en te luisteren: series, films, vlogs en podcasts, geen lesvideo’s. Zo leer je het ' + lang + ' verstaan zoals mensen het echt praten. Kies je niveau.',
        lang.charAt(0).toUpperCase() + lang.slice(1) + ' de verdad para ver y escuchar: series, películas, vlogs y pódcasts, no videos de clase. Así aprendes a entender el ' + lang + ' como se habla de verdad. Elige tu nivel.')));
    if (!list(tl).length) { wrap.append(h('div', { class: 'card' }, h('p', null, L('Voor deze cursus staat er nog niets klaar.', 'Para este curso todavía no hay nada.')))); return wrap; }
    let lvl = LV.includes(arg) ? arg : startLevel(), type = '';
    const lvBar = h('nav', { class: 'chips wrap kk-levels', 'aria-label': L('Niveau', 'Nivel') });
    const typeBar = h('nav', { class: 'chips wrap kk-types', 'aria-label': L('Soort', 'Tipo') });
    const out = h('div', { class: 'kk-list' });
    const draw = () => {
      lvBar.innerHTML = ''; typeBar.innerHTML = ''; out.innerHTML = '';
      LV.forEach(l => {
        const n = forLevel(l, tl).length;
        lvBar.append(h('button', { class: 'chip toggle kk-lvchip' + (l === lvl ? ' on' : '') + (n ? '' : ' dim'), type: 'button', 'aria-pressed': String(l === lvl), disabled: n ? null : true,
          onclick: () => { lvl = l; type = ''; history.replaceState(null, '', '#/kijken/' + l); draw(); } }, h('b', null, l), h('small', null, ' ' + n)));
      });
      const here = forLevel(lvl, tl);
      const types = TYPES.filter(t => here.some(x => x.type === t[0]));
      if (types.length > 1) {
        typeBar.append(h('button', { class: 'chip toggle' + (type ? '' : ' on'), type: 'button', onclick: () => { type = ''; draw(); } }, L('Alles', 'Todo')));
        types.forEach(t => typeBar.append(h('button', { class: 'chip toggle' + (type === t[0] ? ' on' : ''), type: 'button', onclick: () => { type = t[0]; draw(); } }, t[1] + ' ' + (ES ? t[3] : t[2]))));
      }
      const L0 = S.C && S.C.level ? S.C.level(lvl) : null;
      out.append(h('p', { class: 'small muted kk-lvtxt' }, lvl + (L0 ? ' · ' + (ES ? L0.es : L0.name) : '') + ' · ' +
        (ES ? here.length + (here.length === 1 ? ' recomendación' : ' recomendaciones') : U.plural(here.length, 'tip', 'tips'))));
      here.filter(x => !type || x.type === type).forEach(x => out.append(card(x, tl)));
    };
    draw();
    wrap.append(lvBar, typeBar, out,
      h('details', { class: 'card kk-how' },
        h('summary', null, h('b', null, L('💡 Zo haal je er het meeste uit', '💡 Cómo sacarle más provecho'))),
        h('ul', { class: 'kk-tips' },
          h('li', null, L('Kies iets wat je leuk vindt en waarvan je ongeveer de helft snapt. Te moeilijk? Ga een niveau lager.', 'Elige algo que te guste y de lo que entiendas más o menos la mitad. ¿Muy difícil? Baja un nivel.')),
          h('li', null, L('Zet ondertitels in de doeltaal aan, niet in het Nederlands. Zo koppel je klank aan woord.', 'Pon los subtítulos en el idioma que aprendes, no en español. Así unes el sonido con la palabra.')),
          h('li', null, L('Niet elk woord vertalen: volg het verhaal. Kijk een stukje gerust twee keer.', 'No traduzcas cada palabra: sigue la historia. Puedes ver una parte dos veces.')),
          h('li', null, L('Liever elke dag 15 minuten dan één keer per week twee uur.', 'Mejor 15 minutos cada día que dos horas una vez por semana.')),
          tl === 'es' ? h('li', null, 'Bij films en series: zet de audio op «Español (Latinoamérica)». «Español (España)» is Spaans uit Spanje, met vosotros.') : null)),
      h('p', { class: 'small muted kk-note' }, L('Links gaan naar andere websites en apps. Het aanbod van Netflix en Disney+ verschilt per land en kan veranderen.',
        'Los enlaces llevan a otras webs y apps. La oferta de Netflix y Disney+ cambia según el país y con el tiempo.')));
    return wrap;
  }

  S.Kijken = { LV, TYPES, list, forLevel, seen, toggle, startLevel, page };
})(window.SPT);
