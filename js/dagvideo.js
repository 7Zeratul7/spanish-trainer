/* 🎬 Video van de dag op Hoy (v1.128.0). Mark (2026-12-13): «in vandaag/hoy ook een video als dagoefening die bij het niveau past.
   Wel optioneel: je hoeft het niet te doen om het dagdoel te halen, maar als extra voor de dag. Het moet onthouden welke video's
   met vragen ik gedaan heb en hoe ik het deed.»
   - Kiest elke dag één video op je niveau (S.Kijken.startLevel): een eigen videoverhaal met vragen (js/verhaal.js) of een echte
     YouTube-video (js/kijken.js). Telt NIET mee voor het dagplan of de dagbeloning (zet niets in state.days[k].done).
   - Volgorde: eerst wat je nog nooit deed (om de dag een verhaal of een YouTube-video), daarna wat het minst goed ging en het
     langst geleden is. Alles op je niveau gedaan en gemiddeld ≥ 80%? Dan een video van een niveau hoger.
   - Uitslagen staan waar ze al stonden: verhalen in state.kijk['<taal>:vv-<id>'] = {t, q beste, l laatste, n, x keer},
     YouTube in state.kijk['<taal>:<id>'] = {t, r 1–3}. De keuze van vandaag: state.dagvideo = {k: dag, tl, kind, id, skip}.
   Taalonafhankelijk: de doeltaal van de cursus kiest de lijsten; schermteksten Nederlands of Spaans. */
(function (S) {
  'use strict';
  const U = S.U, h = U && U.h;
  const st = () => S.Store.state;
  const ES = !!(S.course && S.course.ui === 'es');
  const L = (nl, es) => (ES ? es : nl);
  const target = () => (S.course && S.course.target) || 'es';
  const LV = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  const WAIT_DAYS = 5; // iets wat je al deed, komt niet binnen 5 dagen terug als er nog iets anders is

  /* ---------- gegevens (zonder DOM, getest in tests/run.js) ---------- */
  const keyOf = it => it.kind + ':' + it.id;
  /** Alle video's van één niveau: verhalen met vragen en YouTube-video's. */
  function pool(lvl, tl = target()) {
    const vv = S.Verhaal ? S.Verhaal.forLevel(lvl, tl).map(x => ({ kind: 'vv', id: x.id, item: x })) : [];
    const yt = S.Kijken ? S.Kijken.forLevel(lvl, tl).map(x => ({ kind: 'yt', id: x.id, item: x })) : [];
    return vv.concat(yt);
  }
  /** Hoe het ging: { t, frac 0–1, q, n, r } of null als je hem nog nooit deed. */
  function status(it, tl = target()) {
    if (it.kind === 'vv') { const r = S.Verhaal.result(it.item, tl); return r ? { t: r.t || 0, frac: r.n ? (r.l != null ? r.l : r.q) / r.n : 0, q: r.q, l: r.l, n: r.n, x: r.x || 1 } : null; }
    const r = S.Kijken.get(it.item, tl); return r ? { t: r.t || 0, frac: r.r ? r.r / 3 : 0.67, r: r.r } : null;
  }
  /** Per niveau: hoeveel gedaan en hoe goed gemiddeld (verhalen: goed/vragen, YouTube: begrepen 1–3). */
  function summary(lvl, tl = target()) {
    const all = pool(lvl, tl), done = all.map(it => status(it, tl)).filter(Boolean);
    return { total: all.length, done: done.length, avg: done.length ? done.reduce((a, s) => a + s.frac, 0) / done.length : 0,
      vv: all.filter(it => it.kind === 'vv').length, vvDone: all.filter(it => it.kind === 'vv' && status(it, tl)).length };
  }
  /** Vaste «willekeur» per dag, zodat dezelfde dag dezelfde video geeft. */
  const seeded = (s, day) => { let x = day >>> 0; for (const c of s) x = (x * 31 + c.charCodeAt(0)) >>> 0; x = (x ^ (x >>> 15)) * 2246822519 >>> 0; return x / 4294967296; };
  /** De video's van één niveau in volgorde van voorkeur voor dag `day`. */
  function order(lvl, tl = target(), day = U.dayIndex(), now = Date.now()) {
    const all = pool(lvl, tl).map(it => Object.assign({ s: status(it, tl), lvl }, it));
    const fresh = all.filter(it => !it.s), seen = all.filter(it => it.s);
    const pref = day % 2 === 0 ? 'vv' : 'yt'; // om de dag een verhaal met vragen of een echte video voorop
    fresh.sort((a, b) => (a.kind === pref ? 0 : 1) - (b.kind === pref ? 0 : 1) || seeded(keyOf(a), day) - seeded(keyOf(b), day));
    const old = it => now - it.s.t >= WAIT_DAYS * 864e5;
    seen.sort((a, b) => (old(a) ? 0 : 1) - (old(b) ? 0 : 1) || a.s.frac - b.s.frac || a.s.t - b.s.t);
    return fresh.concat(seen);
  }
  /** Je niveau voor video's; alles daar gedaan en gemiddeld ≥ 80%? Dan schuift het nieuwe op naar een niveau hoger. */
  function levels(tl = target()) {
    const base = S.Kijken ? S.Kijken.startLevel() : 'A1';
    const i = LV.indexOf(base), next = LV[i + 1];
    const sm = summary(base, tl);
    const up = next && sm.total && sm.done === sm.total && sm.avg >= 0.8 && pool(next, tl).length ? next : null;
    return { base, up };
  }
  /** Kandidaten voor vandaag: nieuw op je niveau, dan (als je klaar bent) nieuw op een niveau hoger, dan herhalen. */
  function candidates(tl = target(), day = U.dayIndex(), now = Date.now()) {
    const { base, up } = levels(tl);
    const here = order(base, tl, day, now);
    if (!up) return here;
    const higher = order(up, tl, day, now);
    return higher.filter(it => !it.s).concat(here, higher.filter(it => it.s));
  }
  const findIt = (kind, id, tl) => {
    const x = kind === 'vv' ? S.Verhaal && S.Verhaal.get(id, tl) : S.Kijken && S.Kijken.list(tl).find(v => v.id === id);
    return x ? { kind, id, item: x, lvl: x.lv[0] } : null;
  };
  /** De video van vandaag (blijft de hele dag dezelfde, tenzij je «Een andere» kiest). */
  function today(tl = target()) {
    const s = st(), k = U.todayKey();
    let dv = s.dagvideo;
    if (dv && dv.k === k && dv.tl === tl) { const it = findIt(dv.kind, dv.id, tl); if (it) return Object.assign(it, { s: status(it, tl) }); }
    const skip = dv && dv.k === k && dv.tl === tl ? dv.skip || [] : [];
    const list = candidates(tl);
    if (!list.length) return null;
    const pick = list.find(it => !skip.includes(keyOf(it))) || list[0];
    s.dagvideo = { k, tl, kind: pick.kind, id: pick.id, skip };
    S.Store.save();
    return pick;
  }
  /** «Een andere video»: de huidige overslaan voor vandaag. Na de hele lijst begint het rondje opnieuw. */
  function another(tl = target()) {
    const cur = today(tl); if (!cur) return null;
    const s = st(), dv = s.dagvideo, list = candidates(tl);
    let skip = (dv.skip || []).concat(keyOf(cur));
    let pick = list.find(it => !skip.includes(keyOf(it)));
    if (!pick) { skip = [keyOf(cur)]; pick = list.find(it => keyOf(it) !== keyOf(cur)) || cur; }
    s.dagvideo = { k: dv.k, tl, kind: pick.kind, id: pick.id, skip };
    S.Store.save();
    return pick;
  }
  const doneToday = it => !!(it && it.s && it.s.t && U.todayKey(new Date(it.s.t)) === U.todayKey());
  const isToday = (kind, id, tl = target()) => { const dv = st().dagvideo; return !!(dv && dv.k === U.todayKey() && dv.tl === tl && dv.kind === kind && dv.id === id); };
  const minutes = it => it.kind === 'vv' ? Math.max(1, Math.ceil(S.Verhaal.startAt(it.item, it.item.lines.length) / 60000)) : it.item.min || 0;

  /* ---------- weergave op Hoy ---------- */
  const RATE = [[1, '😕', 'Weinig', 'Poco'], [2, '🙂', 'De helft', 'La mitad'], [3, '😄', 'Bijna alles', 'Casi todo']];
  function thumb(it) {
    if (it.kind === 'vv') {
      const t = h('span', { class: 'vv-thumb' }); t.innerHTML = S.Verhaal.bgSvg(it.item.bg);
      const row = h('span', { class: 'vv-cast n' + it.item.cast.length });
      it.item.cast.forEach(id => row.append(S.Cast.avatar(id, 60, 'vv-actor', { full: true })));
      t.append(row); return t;
    }
    return h('img', { class: 'kk-thumb', src: 'https://i.ytimg.com/vi/' + it.item.yt + '/hqdefault.jpg', alt: '', loading: 'lazy', decoding: 'async', onerror: e => { e.target.remove(); } });
  }
  function resultLine(it) {
    const s = it.s; if (!s) return null;
    const td = doneToday(it);
    if (it.kind === 'vv') {
      const last = s.l != null ? s.l : s.q;
      return h('p', { class: 'small dv-res' + (td ? ' ok' : '') }, td ? L('✓ Vandaag gedaan: ' + last + ' van ' + s.n + ' goed', '✓ Hecho hoy: ' + last + ' de ' + s.n)
        : L('🔁 Eerder gedaan (' + S.Verhaal.dateTxt(s.t) + '): beste ' + s.q + ' van ' + s.n + '. Nu met nieuwe vragen.', '🔁 Ya la hiciste (' + S.Verhaal.dateTxt(s.t) + '): mejor ' + s.q + ' de ' + s.n + '. Ahora con preguntas nuevas.'));
    }
    const r = RATE.find(x => x[0] === s.r);
    return h('p', { class: 'small dv-res' + (td ? ' ok' : '') }, (td ? L('✓ Vandaag gekeken', '✓ Visto hoy') : L('🔁 Eerder gekeken', '🔁 Ya lo viste')) + (r ? ' · ' + r[1] + ' ' + (ES ? r[3] : r[2]).toLowerCase() : ''));
  }
  /** Kaart voor Hoy; tekent zichzelf opnieuw op dezelfde plek (na «Een andere» of een beoordeling). Null zonder video's. */
  function hoyCard() {
    let card = null;
    const rerender = () => { const n = hoyCard(); if (n && card) card.replaceWith(n); };
    const tl = target(), it = today(tl);
    if (!it) return null;
    const x = it.item, td = doneToday(it);
    const { base } = levels(tl);
    const lv = x.lv.includes(base) ? base : x.lv[0], up = LV.indexOf(lv) > LV.indexOf(base);
    const sm = summary(base, tl);
    const media = h('button', { class: 'kk-media dv-media', type: 'button', 'aria-label': L('Kijk: ', 'Ver: ') + x.t }, thumb(it), h('span', { class: 'kk-play', 'aria-hidden': 'true' }, '▶'),
      ...(minutes(it) ? [h('span', { class: 'kk-min' }, '±' + minutes(it) + ' min')] : []));
    const body = h('div', { class: 'dv-body' });
    const rateRow = h('div', { class: 'kk-rate dv-rate' });
    const paintRate = () => {
      rateRow.innerHTML = '';
      const v = S.Kijken.get(x, tl);
      rateRow.append(h('span', { class: 'small muted kk-rq' }, L('Gekeken? Hoeveel begreep je?', '¿Lo viste? ¿Cuánto entendiste?')));
      RATE.forEach(([r, ic, nl, es]) => rateRow.append(h('button', { class: 'chip toggle kk-r' + (v && v.r === r ? ' on' : ''), type: 'button', 'aria-pressed': String(!!(v && v.r === r)),
        onclick: () => { S.Kijken.rate(x, r, tl); paintRate(); if (card) card.classList.toggle('done', !!S.Kijken.get(x, tl)); } }, ic + ' ' + (ES ? es : nl))));
    };
    const play = () => {
      if (it.kind === 'vv') { location.hash = '#/verhaal/' + x.id; return; }
      const fr = h('iframe', { class: 'kk-frame', src: S.Kijken.embed(x) + '&autoplay=1', title: x.t, allow: 'autoplay; encrypted-media; picture-in-picture; fullscreen', allowfullscreen: true, referrerpolicy: 'strict-origin-when-cross-origin' });
      media.replaceWith(h('div', { class: 'kk-media kk-playing dv-media' }, fr));
      paintRate(); rateRow.hidden = false;
    };
    media.onclick = play;
    const kindTxt = it.kind === 'vv' ? L('🎬 Verhaal met ' + x.q.length + ' vragen', '🎬 Historia con ' + x.q.length + ' preguntas') : L('📺 Echte video', '📺 Video de verdad');
    const btns = h('div', { class: 'dv-btns' },
      h('button', { class: 'btn primary small', type: 'button', onclick: play }, td ? L('Nog eens kijken', 'Ver otra vez') : it.kind === 'vv' ? L('▶ Kijken en vragen', '▶ Ver y responder') : L('▶ Kijken', '▶ Ver')),
      h('button', { class: 'btn ghost small dv-other', type: 'button', onclick: () => { another(tl); rerender(); } }, L('🔀 Een andere', '🔀 Otro')));
    rateRow.hidden = true;
    if (it.kind === 'yt' && it.s) { paintRate(); rateRow.hidden = false; }
    body.append(
      h('div', { class: 'dv-tags' }, h('em', { class: 'dp-tag' }, L('Extra', 'Extra')), h('span', { class: 'small muted' }, L('telt niet mee voor je dagplan', 'no cuenta para tu plan del día'))),
      h('b', { class: 'kk-name', lang: tl }, x.t),
      h('div', { class: 'kk-meta small muted' }, h('span', { class: 'kk-lv' }, lv), ' · ', kindTxt, up ? h('span', { class: 'dv-up' }, L(' · 🚀 een stapje hoger', ' · 🚀 un nivel más')) : null),
      h('p', { class: 'kk-txt' }, (ES && x.es) || x.nl),
      ...[resultLine(it), btns, rateRow].filter(Boolean));
    const foot = h('a', { class: 'dv-foot small muted', href: '#/kijken/' + base },
      L('📒 ' + base + ': ' + sm.done + ' van ' + sm.total + ' video’s gedaan', '📒 ' + base + ': ' + sm.done + ' de ' + sm.total + ' videos') +
      (sm.done ? L(' · gemiddeld ' + Math.round(sm.avg * 100) + '% goed', ' · promedio ' + Math.round(sm.avg * 100) + '%') : '') + ' ›');
    card = h('div', { class: 'card dv-card' + (td ? ' done' : '') },
      h('div', { class: 'dv-head' }, h('h2', { class: 'sec-title' }, L('🎬 Video van de dag', '🎬 Video del día'))),
      h('div', { class: 'dv-row' }, media, body), foot);
    return card;
  }

  S.Dagvideo = { pool, status, summary, order, levels, candidates, today, another, doneToday, isToday, minutes, hoyCard, keyOf };
})(window.SPT);
