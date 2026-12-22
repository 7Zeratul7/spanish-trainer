/* 📺 Video's in het Spaans (#/kijken, #/kijken/B1): losse video's per CEFR-niveau, afgespeeld in de app (YouTube zonder cookies).
   Mark (2026-12-08): eerst «links naar video's enz. per niveau om te kijken», daarna: «niet les videos», «de hele sectie
   alleen naar videos om te kijken in het spaans», geen links naar kanalen of streamingdiensten. Lijsten: content/kijken.js.
   Na het kijken: «Hoeveel begreep je?» (1 = weinig, 2 = de helft, 3 = bijna alles). Dat telt als bekeken en geeft niveau-advies.
   Opslag: Store.state.kijk['<taal>:<id>'] = { t: tijdstip, r: 1–3 } (een getal = oud formaat «bekeken», v1.121.0).
   Taalonafhankelijk: de doeltaal van de cursus kiest de lijst; schermteksten Nederlands of Spaans (cursussen en-es, nl-es). */
(function (S) {
  'use strict';
  const U = S.U, h = U && U.h;
  const st = () => S.Store.state;
  const ES = !!(S.course && S.course.ui === 'es');
  const L = (nl, es) => (ES ? es : nl);
  const target = () => (S.course && S.course.target) || 'es';
  const LV = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  const RATE = [[1, '😕', 'Weinig', 'Poco'], [2, '🙂', 'De helft', 'La mitad'], [3, '😄', 'Bijna alles', 'Casi todo']];
  const LAND = {
    latam: ['Latijns-Amerika', 'Latinoamérica'], world: ['Wereld', 'Mundo'], bo: ['Bolivia', 'Bolivia'], mx: ['Mexico', 'México'], co: ['Colombia', 'Colombia'], ar: ['Argentinië', 'Argentina'],
    ec: ['Ecuador', 'Ecuador'], pe: ['Peru', 'Perú'], cl: ['Chili', 'Chile'], us: ['Verenigde Staten', 'Estados Unidos'], gb: ['Verenigd Koninkrijk', 'Reino Unido'],
    nl: ['Nederland', 'Países Bajos'], fr: ['Frankrijk', 'Francia'], de: ['Duitsland', 'Alemania'], tr: ['Turkije', 'Turquía']
  };
  const landName = c => (LAND[c] ? LAND[c][ES ? 1 : 0] : c);

  /* ---------- gegevens (zonder DOM, getest in tests/run.js) ---------- */
  function list(tl = target()) { return (S.KIJKEN && S.KIJKEN[tl]) || []; }
  function forLevel(lvl, tl = target()) { return list(tl).filter(x => x.lv.includes(lvl)); }
  const key = (x, tl = target()) => tl + ':' + x.id;
  const kijk = () => st().kijk || (st().kijk = {});
  function get(x, tl) { const v = kijk()[key(x, tl)]; return v == null ? null : typeof v === 'number' ? { t: v, r: 0 } : v; }
  const seen = (x, tl) => !!get(x, tl);
  /** Hoeveel je begreep (1–3) bewaren; dezelfde knop nog eens = weer weg. Geeft de nieuwe waarde terug (0 = niets). */
  function rate(x, r, tl) {
    const k = key(x, tl), m = kijk(), cur = get(x, tl);
    if (cur && cur.r === r) delete m[k]; else m[k] = { t: Date.now(), r };
    S.Store.save();
    return m[k] ? r : 0;
  }
  /** Afspelen telt al als bekeken (ook zonder «hoeveel begreep je»), zodat het overzicht klopt. */
  function played(x, tl) {
    const k = key(x, tl), m = kijk();
    if (!m[k]) { m[k] = { t: Date.now(), r: 0 }; S.Store.save(); }
  }
  /** Overzicht van wat je al bekeken hebt (Mark 2026-12-22: hoeveel en welke video's, met niveau, zodat nieuwe video's
      bij je niveau passen). YouTube en eigen verhalen samen; ook gebruikt in wekelijkse-update.json (js/update.js).
      m = state.kijk (standaard die van nu). Geeft { gezien, totaal, per: [{ lv, gezien, totaal, yt, vv }], lijst: [...] }. */
  function overview(tl = target(), m = kijk()) {
    const yt = list(tl).map(x => ({ soort: 'yt', id: x.id, lv: x.lv, titel: x.t, v: m[tl + ':' + x.id] }));
    const vv = ((S.VERHALEN && S.VERHALEN[tl]) || []).map(x => ({ soort: 'vv', id: 'vv-' + x.id, lv: x.lv, titel: x.t, v: m[tl + ':vv-' + x.id] }));
    const all = yt.concat(vv).map(x => Object.assign(x, { v: x.v == null ? null : typeof x.v === 'number' ? { t: x.v } : x.v }));
    const seenAll = all.filter(x => x.v);
    const per = LV.map(lv => {
      const here = all.filter(x => x.lv.includes(lv)), g = here.filter(x => x.v);
      return { lv, gezien: g.length, totaal: here.length, yt: g.filter(x => x.soort === 'yt').length, vv: g.filter(x => x.soort === 'vv').length };
    }).filter(p => p.totaal);
    const lijst = seenAll.sort((a, b) => (b.v.t || 0) - (a.v.t || 0)).map(x => ({ soort: x.soort, id: x.id, lv: x.lv, titel: x.titel, t: x.v.t || 0,
      r: x.soort === 'yt' ? x.v.r || 0 : undefined, q: x.soort === 'vv' ? x.v.q : undefined, n: x.soort === 'vv' ? x.v.n : undefined }));
    return { gezien: seenAll.length, totaal: all.length, per, lijst };
  }
  /** Advies per niveau: na 2 video's «bijna alles» → hoger; na 2 «weinig» → lager. */
  function advice(lvl, tl = target()) {
    const rs = forLevel(lvl, tl).map(x => get(x, tl)).filter(v => v && v.r).map(v => v.r);
    const i = LV.indexOf(lvl);
    if (rs.filter(r => r === 3).length >= 2 && i < LV.length - 1 && forLevel(LV[i + 1], tl).length) return { dir: 1, lvl: LV[i + 1] };
    if (rs.filter(r => r === 1).length >= 2 && i > 0 && forLevel(LV[i - 1], tl).length) return { dir: -1, lvl: LV[i - 1] };
    return null;
  }
  /** Niveau om mee te openen: je huidige niveau (zoals op je profiel), anders het laagste met video's. */
  function startLevel() {
    let lvl = 'A1';
    try { if (S.P && S.P.estimate) lvl = S.P.estimate().lvl || 'A1'; } catch (e) { /* negeer */ }
    if (forLevel(lvl).length) return lvl;
    return LV.find(l => forLevel(l).length) || 'A1';
  }
  /** Speler zonder cookies; ondertitels standaard uit (Mark: anders lees je mee in plaats van te luisteren). */
  const embed = x => 'https://www.youtube-nocookie.com/embed/' + x.yt + '?rel=0&playsinline=1&modestbranding=1&iv_load_policy=3&cc_load_policy=0&hl=' + target();
  const thumb = x => 'https://i.ytimg.com/vi/' + x.yt + '/hqdefault.jpg';

  /* ---------- weergave ---------- */
  function flag(c) {
    if (c === 'latam' || c === 'world') return h('span', { class: 'kk-globe', 'aria-hidden': 'true' }, c === 'world' ? '🌍' : '🌎');
    return h('img', { class: 'kk-flag', src: 'icons/vlaggen/' + c + '.png', alt: '', width: 20, height: 15, loading: 'lazy', decoding: 'async' });
  }
  function card(x, tl, onRate) {
    const art = h('article', { class: 'card kk-item' + (seen(x, tl) ? ' seen' : ''), id: 'kk-' + x.id });
    const media = h('button', { class: 'kk-media', type: 'button', 'aria-label': L('Speel af: ', 'Reproducir: ') + x.t },
      h('img', { class: 'kk-thumb', src: thumb(x), alt: '', loading: 'lazy', decoding: 'async', onerror: e => { e.target.remove(); } }),
      h('span', { class: 'kk-play', 'aria-hidden': 'true' }, '▶'),
      x.min ? h('span', { class: 'kk-min' }, '±' + x.min + ' min') : null);
    media.onclick = () => {
      played(x, tl); paint();
      const fr = h('iframe', { class: 'kk-frame', src: embed(x) + '&autoplay=1', title: x.t, allow: 'autoplay; encrypted-media; picture-in-picture; fullscreen', allowfullscreen: true, referrerpolicy: 'strict-origin-when-cross-origin' });
      media.replaceWith(h('div', { class: 'kk-media kk-playing' }, fr));
    };
    const rates = h('div', { class: 'kk-rate' });
    const paint = () => {
      const v = get(x, tl); rates.innerHTML = '';
      art.classList.toggle('seen', !!v);
      rates.append(h('span', { class: 'small muted kk-rq' }, v && v.r ? L('✓ Bekeken · zoveel begreep je:', '✓ Visto · entendiste:') : v ? L('✓ Bekeken · hoeveel begreep je?', '✓ Visto · ¿cuánto entendiste?') : L('Gekeken? Hoeveel begreep je?', '¿Lo viste? ¿Cuánto entendiste?')));
      RATE.forEach(([r, ic, nl, es]) => rates.append(h('button', { class: 'chip toggle kk-r' + (v && v.r === r ? ' on' : ''), type: 'button', 'aria-pressed': String(!!(v && v.r === r)),
        onclick: () => { rate(x, r, tl); paint(); if (onRate) onRate(); } }, ic + ' ' + (ES ? es : nl))));
    };
    paint();
    art.append(media,
      h('div', { class: 'kk-body' },
        h('b', { class: 'kk-name', lang: tl }, x.t),
        h('div', { class: 'kk-meta small muted' }, h('span', { class: 'kk-land' }, flag(x.land), landName(x.land)), ' · ', h('span', { class: 'kk-lv' }, x.lv.length > 1 ? x.lv[0] + '–' + x.lv[x.lv.length - 1] : x.lv[0])),
        h('p', { class: 'kk-txt' }, ES ? x.es || x.nl : x.nl),
        rates));
    return art;
  }
  /** Kaart «Wat je al bekeken hebt»: aantal per niveau en de lijst, nieuwste eerst. */
  function summary(tl) {
    const o = overview(tl);
    const box = h('details', { class: 'card kk-sum' });
    const chips = h('span', { class: 'kk-sum-lv' }, o.per.map(p => h('span', { class: 'kk-sum-chip' + (p.gezien ? ' on' : '') }, h('b', null, p.lv), ' ' + p.gezien + '/' + p.totaal)));
    box.append(h('summary', null, h('b', null, L('📊 Bekeken: ', '📊 Vistos: ') + o.gezien + L(' van ', ' de ') + o.totaal), chips));
    if (!o.lijst.length) { box.append(h('p', { class: 'small muted' }, L('Nog niets bekeken. Tik op een video of verhaal om te beginnen.', 'Todavía no has visto nada. Toca un video o una historia para empezar.'))); return box; }
    const res = x => x.soort === 'vv' ? (x.n ? ' · ' + x.q + '/' + x.n + L(' goed', ' bien') : '') : (x.r ? ' · ' + RATE[x.r - 1][1] : '');
    const day = t => { try { return new Date(t).toLocaleDateString(ES ? 'es' : 'nl', { day: 'numeric', month: 'short' }); } catch (e) { return ''; } };
    box.append(h('ul', { class: 'kk-sum-list' }, o.lijst.map(x => h('li', null,
      h('span', { class: 'kk-sum-tag' }, x.lv[0]), ' ', x.soort === 'vv' ? '🎬 ' : '📺 ', h('span', { lang: tl }, x.titel),
      h('small', { class: 'muted' }, (x.t ? ' · ' + day(x.t) : '') + res(x))))));
    return box;
  }

  function page(arg) {
    const tl = target();
    const wrap = h('div', { class: 'page kk-page' });
    const back = h('a', { class: 'back', href: '#/practica', onclick: e => { if (history.length > 1) { e.preventDefault(); history.back(); } } }, L('← Terug', '← Volver'));
    const lang = S.course && S.course.name ? (ES ? S.course.name.es : S.course.name.nl) : '';
    wrap.append(back, h('h1', null, L('📺 Video’s in het ' + lang, '📺 Videos en ' + lang)),
      h('p', { class: 'muted' }, L('Kijk en luister: geen les, gewoon ' + lang + '. Je hoeft niet alles te snappen, volg het verhaal. Kies je niveau en tik op een video.',
        'Mira y escucha: no es una clase, solo ' + lang + '. No tienes que entender todo, sigue la historia. Elige tu nivel y toca un video.')));
    if (!list(tl).length) { wrap.append(h('div', { class: 'card' }, h('p', null, L('Voor deze cursus staan er nog geen video’s klaar.', 'Para este curso todavía no hay videos.')))); return wrap; }
    let lvl = LV.includes(arg) ? arg : startLevel();
    const lvBar = h('nav', { class: 'chips wrap kk-levels', 'aria-label': L('Niveau', 'Nivel') });
    const tip = h('div', { class: 'kk-advice' });
    const out = h('div', { class: 'kk-list' });
    const go = l => { lvl = l; history.replaceState(null, '', '#/kijken/' + l); draw(); window.scrollTo(0, 0); };
    const drawTip = () => {
      tip.innerHTML = '';
      const a = advice(lvl, tl); if (!a) return;
      tip.append(h('div', { class: 'card kk-tip' }, h('span', { class: 'kk-tip-ic', 'aria-hidden': 'true' }, a.dir > 0 ? '🚀' : '🌱'),
        h('div', { class: 'grow' }, a.dir > 0 ? L('Je begrijpt de video’s op ' + lvl + ' bijna helemaal. Probeer ' + a.lvl + '!', 'Entiendes casi todo en ' + lvl + '. ¡Prueba ' + a.lvl + '!')
          : L('Op ' + lvl + ' begreep je nog weinig. Dat is normaal: kijk eerst wat video’s op ' + a.lvl + '.', 'En ' + lvl + ' entendiste poco. Es normal: mira primero videos de ' + a.lvl + '.')),
        h('button', { class: 'btn small primary', type: 'button', onclick: () => go(a.lvl) }, a.lvl)));
    };
    const draw = () => {
      lvBar.innerHTML = ''; out.innerHTML = '';
      LV.forEach(l => {
        const n = forLevel(l, tl).length + (S.Verhaal ? S.Verhaal.forLevel(l, tl).length : 0);
        lvBar.append(h('button', { class: 'chip toggle kk-lvchip' + (l === lvl ? ' on' : '') + (n ? '' : ' dim'), type: 'button', 'aria-pressed': String(l === lvl), disabled: n ? null : true,
          onclick: () => go(l) }, h('b', null, l), h('small', null, ' ' + n)));
      });
      const here = forLevel(lvl, tl), L0 = S.C && S.C.level ? S.C.level(lvl) : null;
      out.append(h('p', { class: 'small muted kk-lvtxt' }, lvl + (L0 ? ' · ' + (ES ? L0.es : L0.name) : '') + ' · ' +
        (ES ? here.length + (here.length === 1 ? ' video' : ' videos') : U.plural(here.length, 'video', 'video’s'))));
      const vv = S.Verhaal ? S.Verhaal.forLevel(lvl, tl) : [];
      if (vv.length) out.append(h('p', { class: 'small muted kk-lvtxt vv-intro' }, L('🎬 Eigen verhalen met de personages uit de app, met vragen achteraf:', '🎬 Historias con los personajes de la app, con preguntas al final:')));
      vv.forEach(v => out.append(S.Verhaal.card(v, tl)));
      if (vv.length && here.length) out.append(h('p', { class: 'small muted kk-lvtxt' }, L('📺 Echte video’s van YouTube:', '📺 Videos de verdad de YouTube:')));
      here.forEach(x => out.append(card(x, tl, drawTip)));
      drawTip();
    };
    draw();
    wrap.append(lvBar, tip, summary(tl), out,
      h('details', { class: 'card kk-how' },
        h('summary', null, h('b', null, L('💡 Zo haal je er het meeste uit', '💡 Cómo sacarle más provecho'))),
        h('ul', { class: 'kk-tips' },
          h('li', null, L('Laat de ondertitels uit: luisteren is de oefening. Snap je de helft? Dan zit je goed.', 'Deja los subtítulos apagados: escuchar es el ejercicio. ¿Entiendes la mitad? Vas bien.')),
          h('li', null, L('Niet elk woord vertalen: volg het verhaal. Een stukje twee keer kijken mag altijd.', 'No traduzcas cada palabra: sigue la historia. Siempre puedes ver una parte dos veces.')),
          h('li', null, L('Liever elke dag één korte video dan één keer per week een uur.', 'Mejor un video corto cada día que una hora una vez por semana.')))),
      h('p', { class: 'small muted kk-note' }, L('De video’s komen van YouTube en spelen hier in de app af.', 'Los videos son de YouTube y se reproducen aquí en la app.')));
    return wrap;
  }

  S.Kijken = { LV, list, forLevel, get, seen, rate, played, overview, advice, startLevel, embed, page };
})(window.SPT);
