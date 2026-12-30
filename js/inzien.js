/* 👀 Voortgang van iemand anders inzien (#/inzien/<bestand>), vanuit «📊 Overzicht van iedereen» (#/beheer).
   Mark (2026-12-29): «Ik zou wel graag willen zien welke woorden ze beheerst en hoe goed enz.»
   Alles komt uit de geheime gists op het gekoppelde GitHub-account (S.Sync.readAll) en blijft in deze browser:
   er wordt niets opgeslagen of naar de (openbare) repo geschreven. Alleen lezen, de voortgang verandert niet.
   Volgt die persoon een andere cursus dan het actieve profiel, dan wordt de lesstof van die cursus los ingelezen
   in een afgeschermde kopie (sandboxUnits), zodat de woorden toch met hun tekst getoond worden. */
(function (S) {
  'use strict';
  const U = S.U, h = U.h;
  const ICON = { learning: '🌱', known: '🌳', mastered: '⭐' };
  const LABEL = { new: 'nog niet gehad', learning: 'aan het leren', known: 'bekend', mastered: 'beheerst' };
  const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

  /* ---------- gegevens (zonder DOM, getest in tests/run.js) ---------- */
  /** Zelfde grenzen als SRS.status, maar voor een losse kaart uit iemand anders z'n voortgang. */
  const status = c => !c ? 'new' : c.i >= 21 ? 'mastered' : c.i >= 7 ? 'known' : 'learning';

  /** Welke cursus hoort bij een voortgangsbestand? Een extra cursus staat in de bestandsnaam (<hoofd>--en-es.json).
      Het hoofdbestand zegt het niet: dan het profiel op dit apparaat, anders afgeleid uit de unitnamen in de herhaling. */
  function guessCourse(file, d, localCourse) {
    const m = /--([a-z]{2}-[a-z]{2})\.json$/.exec(file || '');
    if (m) return m[1];
    if (localCourse) return localCourse;
    const n = {};
    Object.keys((d && d.srs) || {}).forEach(k => { const p = k.split('|')[1] || ''; const pre = /^([a-z]{2})-[abc][12]-/.exec(p); const key = pre ? pre[1] : /^[abc][12]-/.test(p) ? 'es' : ''; if (key) n[key] = (n[key] || 0) + 1; });
    const top = Object.keys(n).sort((a, b) => n[b] - n[a])[0];
    return { es: 'es-nl', nl: 'nl-es', fr: 'fr-nl', de: 'de-nl', tr: 'tr-nl', en: 'en-es' }[top] || 'es-nl';
  }

  /** Alles wat de inzage-pagina toont, uit een voortgang d en de units van die cursus. */
  function analyse(d, units, opt) {
    opt = opt || {};
    const tagLabel = opt.tag || (t => t);
    const steps = opt.steps || [];
    const srs = d.srs || {};
    const today = opt.today != null ? opt.today : U.dayIndex();
    const words = [], per = {};
    const tot = { total: 0, learning: 0, known: 0, mastered: 0 };
    const unitRows = [];
    units.forEach(u => {
      const L = per[u.level] || (per[u.level] = { total: 0, learning: 0, known: 0, mastered: 0 });
      const us = (d.units || {})[u.id] || {};
      let seen = 0;
      (u.vocab || []).forEach((w, i) => {
        const id = 'w|' + u.id + '|' + i, c = srs[id], st = status(c);
        tot.total++; L.total++;
        if (st !== 'new') { tot[st]++; L[st]++; seen++; words.push({ id, es: w[0], nl: w[1], level: u.level, unit: u.title, st, g: c.g || 0, f: c.f || 0, l: c.l || 0, i: c.i || 0, t: c.t || c.s || 0 }); }
      });
      unitRows.push({ id: u.id, level: u.level, title: u.title, icon: u.icon || '', steps: steps.filter(x => (us.steps || {})[x.id] || us.done).length, nSteps: steps.length,
        seen, total: (u.vocab || []).length, best: us.best || 0, done: !!us.done, tested: !!us.tested, started: !!(us.done || us.tested || Object.keys(us.steps || {}).length || seen) });
    });
    // eigen woorden (Mijn woorden)
    Object.entries(d.myWords || {}).forEach(([k, m]) => {
      if (!m || m.del) return;
      const c = srs['w|my|' + k], st = status(c);
      if (st !== 'new') words.push({ id: 'w|my|' + k, es: m.es, nl: m.nl, level: '', unit: 'eigen woord', st, g: c.g || 0, f: c.f || 0, l: c.l || 0, i: c.i || 0, t: c.t || c.s || 0, mine: true });
    });
    tot.seen = tot.learning + tot.known + tot.mastered;
    Object.values(per).forEach(L => { L.seen = L.learning + L.known + L.mastered; });
    const tags = Object.entries(d.tags || {}).map(([k, t]) => ({ k, label: tagLabel(k), ok: t.ok || 0, no: t.no || 0 }))
      .filter(t => t.ok + t.no > 0).map(t => Object.assign(t, { n: t.ok + t.no, pct: Math.round(t.ok / (t.ok + t.no) * 100) }))
      .sort((a, b) => (b.n >= 3) - (a.n >= 3) || a.pct - b.pct || b.n - a.n);
    const skills = Object.entries(d.skills || {}).map(([k, s]) => ({ k, ok: s.ok || 0, no: s.no || 0 })).filter(s => s.ok + s.no > 0)
      .map(s => Object.assign(s, { pct: Math.round(s.ok / (s.ok + s.no) * 100) }));
    const tests = (d.tests || []).map(x => ({ d: x.d || x.date || 0, level: x.level || null, bands: x.bands || {} })).sort((a, b) => b.d - a.d);
    const exams = LEVELS.filter(l => d.levels && d.levels[l] && (d.levels[l].passed || d.levels[l].best)).map(l => ({ level: l, passed: !!d.levels[l].passed, best: d.levels[l].best || 0 }));
    const due = Object.values(srs).filter(c => c && c.d <= today).length;
    const hard = words.filter(w => w.l > 0).sort((a, b) => b.l - a.l || a.i - b.i).slice(0, 10);
    // minuten per dag, laatste 14 dagen (oudste eerst)
    const days = [];
    for (let i = 13; i >= 0; i--) { const k = U.todayKey(new Date(Date.now() - i * 864e5)); const x = (d.days || {})[k] || {}; days.push({ k, min: Math.round(x.min || 0), items: x.items || 0 }); }
    return { words, tot, per, units: unitRows, tags, skills, tests, exams, due, hard, days, videos: videos(d, opt.tl) };
  }
  /** 📺 Welke video's iemand heeft gedaan (Mark 2026-12-30): echte filmpjes (hoeveel begreep je, 1–3) en eigen videoverhalen
      (vragen goed, hoe vaak), uit state.kijk via S.Kijken.overview, plus of het de 🎬 Video van de dag was. */
  function videos(d, tl) {
    if (!tl || !S.Kijken || !S.Kijken.overview) return null;
    const m = d.kijk || {}, ov = S.Kijken.overview(tl, m), dv = d.dagvideo;
    ov.lijst.forEach(x => {
      const v = m[tl + ':' + x.id];
      if (v && typeof v === 'object') { x.x = v.x || (x.soort === 'vv' && v.q != null ? 1 : 0); x.l = v.l; }
      x.dag = dv && dv.tl === tl && dv.kind === x.soort && (x.soort === 'vv' ? 'vv-' + dv.id : dv.id) === x.id ? dv.k || '' : null; // dag waarop het de Video van de dag was
    });
    // Per niveau telt elke video één keer, bij het laagste niveau waar hij bij past (Mark 2026-12-30: «0 van 5» maar de
    // niveaus samen 7, want een filmpje voor A1–A2 telde bij allebei). Zo tellen de niveaus op tot het totaal.
    const items = ((S.KIJKEN && S.KIJKEN[tl]) || []).map(x => ({ lv: x.lv[0], k: tl + ':' + x.id }))
      .concat(((S.VERHALEN && S.VERHALEN[tl]) || []).map(x => ({ lv: x.lv[0], k: tl + ':vv-' + x.id })));
    ov.per = LEVELS.map(lv => { const here = items.filter(x => x.lv === lv); return { lv, totaal: here.length, gezien: here.filter(x => m[x.k] != null).length }; }).filter(p => p.totaal);
    return ov;
  }

  /* Lesstof van een andere cursus inlezen zonder de app zelf te raken: elk contentbestand draait met een
     nep-SPT waarin alleen addUnit/extendUnit/C.TAGS echt iets doen. Alle andere dingen die lesstof vastlegt
     (gesprekken, kaarten, plaatsen…) verdwijnen in een «zwart gat» dat alles slikt. */
  function blackhole() {
    const fn = function () { return hole; };
    const hole = new Proxy(fn, {
      get(t, p) { if (p === Symbol.toPrimitive) return () => ''; if (p === Symbol.iterator) return function* () { /* leeg */ }; if (p === 'then') return undefined; if (p === 'length') return 0; return hole; },
      set() { return true; }, apply() { return hole; }, construct() { return hole; }, has() { return false; }
    });
    return hole;
  }
  function sandboxUnits(codes, course, baseTags) {
    const units = [], byId = {}, TAGS = Object.assign({}, baseTags || {});
    const hole = blackhole();
    const wrap = obj => new Proxy(obj, { get: (t, p) => (p in t ? t[p] : (typeof p === 'symbol' ? undefined : hole)), set: (t, p, v) => { t[p] = v; return true; } });
    const C = wrap({ TAGS, LEVELS: (S.C && S.C.LEVELS) || [], all: () => units, get: id => byId[id], tag: t => TAGS[t] || t, unitsOf: l => units.filter(u => u.level === l) });
    const fake = wrap({
      course: { id: course }, isCourse: id => id === course, C, U, lang: {},
      addUnit(u) { u.vocab = u.vocab || []; units.push(u); byId[u.id] = u; },
      extendUnit(id, add) { const u = byId[id]; if (u && add && add.vocab) u.vocab = u.vocab.concat(add.vocab); },
      addCultura() { /* niet nodig */ }
    });
    const win = { SPT: fake };
    const errors = [];
    codes.forEach(code => {
      try { new Function('window', 'self', 'globalThis', 'document', code)(win, win, win, hole); } catch (e) { errors.push(e.message); }
    });
    return { units, tags: TAGS, errors };
  }
  const loaded = {};
  /** Units van een cursus: de actieve cursus direct, een andere uit de contentbestanden van index.html. */
  function unitsOf(course) {
    if (S.course && course === S.course.id) return Promise.resolve({ units: S.C.all(), tag: S.C.tag });
    if (loaded[course]) return loaded[course];
    const srcs = [...document.querySelectorAll('script[src*="content/"]')].map(s => s.getAttribute('src'));
    loaded[course] = Promise.all(srcs.map(src => fetch(src).then(r => r.ok ? r.text() : '').catch(() => '')))
      .then(texts => {
        const codes = texts.filter(t => /addUnit|extendUnit/.test(t));
        const r = sandboxUnits(codes, course, S.C.TAGS);
        if (!r.units.length) { delete loaded[course]; throw new Error('De lesstof van deze cursus kon niet geladen worden'); }
        return { units: r.units, tag: t => r.tags[t] || t };
      });
    return loaded[course];
  }

  /* ---------- pagina ---------- */
  let last = null; // laatste lijst uit het overzicht, zodat de pagina niet opnieuw alles hoeft op te halen
  function remember(list) { last = { t: Date.now(), list }; }
  function getAll(fresh) {
    if (!fresh && last && Date.now() - last.t < 10 * 60e3) return Promise.resolve(last.list);
    return S.Sync.readAll().then(list => { remember(list); return list; });
  }

  const fmtDate = (t, o) => new Date(t).toLocaleDateString(S.LOC || 'nl-NL', o || { day: 'numeric', month: 'long', year: 'numeric' });
  function stack(ws) {
    const t = Math.max(1, ws.total), seg = (n, c) => n ? h('i', { class: c, style: { width: (n / t * 100) + '%' } }) : null;
    return h('div', { class: 'wstack' }, seg(ws.learning, 'l'), seg(ws.known, 'k'), seg(ws.mastered, 'm'));
  }
  function pbar(frac, cls) { return h('div', { class: 'pbar' + (cls ? ' ' + cls : '') }, h('i', { style: { width: Math.round(U.clamp(frac, 0, 1) * 100) + '%' } })); }
  const pctCls = p => p >= 85 ? 'good' : p >= 70 ? 'mid' : 'low';
  function section(icon, title, meta, open, ...kids) {
    return h('details', Object.assign({ class: 'card iz-sec' }, open ? { open: '' } : {}),
      h('summary', null, h('span', { class: 'iz-ico', 'aria-hidden': 'true' }, icon), h('b', { class: 'grow' }, title), meta ? h('small', { class: 'muted' }, meta) : null, h('span', { class: 'iz-chev', 'aria-hidden': 'true' }, '›')),
      h('div', { class: 'iz-body' }, ...kids));
  }

  function wordList(a) {
    const box = h('div', { class: 'iz-words' });
    let filt = 'all', q = '', max = 25;
    const chips = h('div', { class: 'chips' });
    const search = h('input', { type: 'search', class: 'input iz-search', placeholder: 'Zoek een woord…', 'aria-label': 'Zoek een woord', oninput: e => { q = e.target.value.trim().toLowerCase(); max = 25; draw(); } });
    const list = h('div', { class: 'word-list' });
    const n = { all: a.words.length, mastered: 0, known: 0, learning: 0, hard: 0 };
    a.words.forEach(w => { n[w.st]++; if (w.l > 0) n.hard++; });
    const F = [['all', 'Alle'], ['mastered', ICON.mastered + ' beheerst'], ['known', ICON.known + ' bekend'], ['learning', ICON.learning + ' aan het leren'], ['hard', '🎯 vaak fout']];
    const draw = () => {
      chips.innerHTML = '';
      F.forEach(([k, l]) => chips.append(h('button', { type: 'button', class: 'chip toggle' + (filt === k ? ' on' : ''), 'aria-pressed': filt === k ? 'true' : 'false', onclick: () => { filt = k; max = 25; draw(); } }, l + ' · ' + n[k])));
      const R = { mastered: 3, known: 2, learning: 1 };
      let ws = a.words.filter(w => filt === 'all' || (filt === 'hard' ? w.l > 0 : w.st === filt));
      if (q) ws = ws.filter(w => (w.es + ' ' + w.nl).toLowerCase().includes(q));
      ws = ws.slice().sort(filt === 'hard' ? (x, y) => y.l - x.l : (x, y) => R[y.st] - R[x.st] || y.i - x.i || x.es.localeCompare(y.es));
      list.innerHTML = '';
      if (!ws.length) list.append(h('p', { class: 'muted small' }, q ? 'Geen woorden gevonden.' : 'Hier staan nog geen woorden.'));
      ws.slice(0, max).forEach(w => list.append(h('div', { class: 'word-row iz-word' },
        h('span', { class: 'iz-st', title: LABEL[w.st], 'aria-label': LABEL[w.st] }, ICON[w.st]),
        h('div', { class: 'grow' }, h('b', null, w.es), h('span', null, w.nl), h('small', null, (w.level ? w.level + ' · ' : '') + w.unit)),
        h('small', { class: 'iz-gf' }, w.g || w.f ? w.g + '× goed · ' + w.f + '× fout' : w.l ? w.l + '× fout' : ''))));
      if (ws.length > max) list.append(h('button', { class: 'btn ghost wide', type: 'button', onclick: () => { max += 100; draw(); } }, 'Meer tonen (nog ' + (ws.length - max) + ')'));
    };
    draw();
    box.append(chips, search, list);
    return box;
  }

  function render(wrap, r, a, course) {
    const d = r.data, name = d.name || 'Zonder naam';
    const cname = S.CNAME ? S.CNAME(course) : course;
    const lastDay = (() => { const ks = Object.keys(d.days || {}).filter(k => (d.days[k].min || 0) > 0 || (d.days[k].items || 0) > 0).sort(); return ks[ks.length - 1] || (d.streak && d.streak.last) || null; })();
    const today = U.todayKey(), yest = U.todayKey(new Date(Date.now() - 864e5));
    const streak = d.streak && (d.streak.last === today || d.streak.last === yest) ? d.streak.cur || 0 : 0;
    const week = a.days.slice(-7).reduce((s, x) => s + x.min, 0);
    const testLv = a.tests[0] && a.tests[0].level;
    const stat = (v, l) => h('div', { class: 'admin-stat' }, h('b', null, v), h('small', { class: 'muted' }, l));
    const maxMin = Math.max(10, ...a.days.map(x => x.min));

    wrap.append(h('div', { class: 'card iz-head' },
      h('div', { class: 'row gap between wrap' },
        h('div', null, h('h1', { class: 'iz-name' }, name), h('small', { class: 'muted' }, cname + ' · bijgewerkt ' + fmtDate(r.updated, { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }))),
        testLv ? h('span', { class: 'chip' }, '🧭 ' + testLv) : null),
      h('div', { class: 'admin-stats' },
        stat('🔥 ' + streak, 'dagen op rij (record ' + ((d.streak && d.streak.best) || 0) + ')'),
        stat(lastDay ? (lastDay === today ? 'vandaag' : lastDay === yest ? 'gisteren' : fmtDate(lastDay + 'T12:00:00', { weekday: 'short', day: 'numeric', month: 'short' })) : 'nog nooit', 'laatst geoefend'),
        stat(week + ' min', 'afgelopen 7 dagen'),
        stat('⭐ ' + (d.xp || 0), 'XP · ' + U.plural(a.due, 'herhaling', 'herhalingen') + ' klaar')),
      h('div', { class: 'iz-days', role: 'img', 'aria-label': 'Minuten geoefend, laatste 14 dagen' },
        a.days.map(x => h('div', { class: 'iz-day' + (x.k === today ? ' today' : ''), title: fmtDate(x.k + 'T12:00:00', { weekday: 'short', day: 'numeric', month: 'short' }) + ': ' + x.min + ' min' },
          h('i', { style: { height: Math.max(x.min ? 8 : 2, Math.round(x.min / maxMin * 100)) + '%' } }),
          h('small', null, new Date(x.k + 'T12:00:00').toLocaleDateString(S.LOC || 'nl-NL', { weekday: 'narrow' }))))),
      h('p', { class: 'small muted' }, 'Alleen bekijken: hier verandert niets aan de voortgang van ' + name + '.')));

    // woordenschat
    const lv = LEVELS.filter(l => a.per[l]);
    wrap.append(section('📚', 'Woordenschat', a.tot.seen + ' van ' + a.tot.total, true,
      h('div', { class: 'vocab-big' }, h('b', null, a.tot.seen), h('span', null, ' van ' + a.tot.total + ' woorden geleerd')),
      stack(a.tot),
      h('div', { class: 'legend small' }, h('span', null, ICON.learning + ' ' + a.tot.learning + ' aan het leren'), h('span', null, ICON.known + ' ' + a.tot.known + ' bekend'), h('span', null, ICON.mastered + ' ' + a.tot.mastered + ' beheerst')),
      h('div', { class: 'vocab-levels' }, lv.map(l => h('div', { class: 'lv-bar' }, h('b', null, l), stack(a.per[l]), h('small', null, a.per[l].seen + '/' + a.per[l].total)))),
      h('h3', { class: 'sub' }, 'Alle woorden'),
      h('p', { class: 'small muted' }, ICON.learning + ' komt binnen een week terug · ' + ICON.known + ' onthoudt het een week of langer · ' + ICON.mastered + ' weet het na 3 weken nog.'),
      wordList(a)));

    // grammatica
    const strong = a.tags.filter(t => t.n >= 3);
    wrap.append(section('🧩', 'Grammatica en onderwerpen', strong.length ? U.plural(strong.filter(t => t.pct < 75).length, 'zwak punt', 'zwakke punten') : 'nog weinig gegevens', true,
      a.tags.length ? h('div', { class: 'iz-tags' }, a.tags.map(t => h('div', { class: 'iz-tag' + (t.n < 3 ? ' few' : '') },
        h('span', { class: 'grow' }, t.label), pbar(t.pct / 100, pctCls(t.pct)), h('b', null, t.pct + '%'), h('small', { class: 'muted' }, t.ok + '/' + t.n))))
        : h('p', { class: 'muted small' }, 'Nog geen oefeningen gedaan.'),
      a.tags.some(t => t.n < 3) ? h('p', { class: 'small muted' }, 'Lichtgrijs: minder dan 3 keer geoefend, dus nog niet zo zeker.') : null));

    // units
    const started = a.units.filter(u => u.started);
    wrap.append(section('🗺️', 'Units', U.plural(a.units.filter(u => u.done).length, 'unit', 'units') + ' klaar', false,
      started.length ? LEVELS.filter(l => started.some(u => u.level === l)).map(l => h('div', { class: 'iz-lv' }, h('h3', { class: 'sub' }, l),
        started.filter(u => u.level === l).map(u => h('div', { class: 'iz-unit' },
          h('span', { class: 'iz-ico', 'aria-hidden': 'true' }, u.done ? '✅' : u.tested ? '⏭️' : '📖'),
          h('div', { class: 'grow' }, h('b', null, u.title), h('small', { class: 'muted' }, u.steps + '/' + u.nSteps + ' stappen · ' + u.seen + '/' + u.total + ' woorden' + (u.tested && !u.done ? ' · overgeslagen met niveautest' : ''))),
          u.best ? h('span', { class: 'chip ' + (u.best >= 0.8 ? 'ok' : '') }, 'toets ' + Math.round(u.best * 100) + '%') : null))))
        : h('p', { class: 'muted small' }, 'Nog geen unit begonnen.')));

    // toetsen
    const tdet = [];
    if (a.tests.length) tdet.push(h('h3', { class: 'sub' }, 'Niveautests'), ...a.tests.slice(0, 8).map(x => h('div', { class: 'iz-unit' },
      h('span', { class: 'chip' }, x.level || 'A1−'), h('div', { class: 'grow' }, h('b', null, fmtDate(x.d)), h('small', { class: 'muted' }, LEVELS.filter(l => x.bands[l]).map(l => l + ' ' + Math.round(x.bands[l].ok / Math.max(1, x.bands[l].n) * 100) + '%').join(' · '))))));
    if (a.exams.length) tdet.push(h('h3', { class: 'sub' }, 'Niveau-examens'), ...a.exams.map(x => h('div', { class: 'iz-unit' },
      h('span', { class: 'iz-ico', 'aria-hidden': 'true' }, x.passed ? '🎓' : '📝'), h('div', { class: 'grow' }, h('b', null, 'Examen ' + x.level), h('small', { class: 'muted' }, (x.passed ? 'gehaald' : 'nog niet gehaald') + (x.best ? ' · beste ' + Math.round(x.best * 100) + '%' : ''))))));
    if (a.skills.length) {
      const SK = { vocab: '📚 Woorden', grammar: '🧩 Grammatica', listen: '👂 Luisteren', speak: '🗣️ Spreken', read: '📖 Lezen', write: '✍️ Schrijven' };
      tdet.push(h('h3', { class: 'sub' }, 'Vaardigheden'), h('div', { class: 'iz-tags' }, a.skills.map(s => h('div', { class: 'iz-tag' }, h('span', { class: 'grow' }, SK[s.k] || s.k), pbar(s.pct / 100, pctCls(s.pct)), h('b', null, s.pct + '%'), h('small', { class: 'muted' }, s.ok + '/' + (s.ok + s.no))))));
    }
    wrap.append(section('📝', 'Toetsen en vaardigheden', a.tests.length ? 'laatste niveautest ' + (testLv || 'A1−') : 'nog geen niveautest', false,
      ...(tdet.length ? tdet : [h('p', { class: 'muted small' }, 'Nog geen toetsen gedaan.')])));

    if (a.videos) {
      const V = a.videos, RATE = { 1: ['😕', 'begreep weinig'], 2: ['🙂', 'begreep de helft'], 3: ['😄', 'begreep bijna alles'] };
      wrap.append(section('📺', "Video's", V.gezien + ' van ' + V.totaal + ' gedaan', false,
        V.per.length ? h('div', { class: 'vocab-levels' }, V.per.map(p => h('div', { class: 'lv-bar' }, h('b', null, p.lv), pbar(p.gezien / Math.max(1, p.totaal)),
          h('small', null, p.gezien + '/' + p.totaal)))) : null,
        V.per.length ? h('p', { class: 'small muted' }, 'Een video die bij twee niveaus past (bv. A1–A2), telt bij het laagste.') : null,
        V.lijst.length ? h('div', { class: 'word-list' }, V.lijst.map(x => {
          const vv = x.soort === 'vv';
          const res = vv ? (x.q != null && x.n ? x.q + ' van ' + x.n + ' vragen goed' + (x.x > 1 ? ' · ' + x.x + '× gedaan' : '') : 'bekeken, vragen nog niet gedaan')
            : x.r ? RATE[x.r][0] + ' ' + RATE[x.r][1] : 'bekeken';
          return h('div', { class: 'word-row iz-word iz-vid' },
            h('span', { class: 'iz-st', 'aria-hidden': 'true' }, vv ? '🎬' : '📺'),
            h('div', { class: 'grow' }, h('b', null, x.titel), h('span', null, res),
              h('small', null, (vv ? 'eigen videoverhaal' : 'filmpje') + ' · ' + x.lv.join('–') + (x.t ? ' · ' + fmtDate(x.t, { day: 'numeric', month: 'short' }) : '') + (x.dag != null ? ' · ☀️ video van de dag' + (x.dag && x.dag !== U.todayKey() ? ' (' + fmtDate(x.dag + 'T12:00:00', { day: 'numeric', month: 'short' }) + ')' : '') : ''))),
            vv && x.q != null && x.n ? h('span', { class: 'chip ' + (x.q / x.n >= 0.8 ? 'ok' : '') }, Math.round(x.q / x.n * 100) + '%') : null);
        })) : h('p', { class: 'muted small' }, 'Nog geen video gekeken.')));
    }
    if (a.hard.length) wrap.append(section('🎯', 'Lastigste woorden', U.plural(a.hard.length, 'woord', 'woorden'), false,
      h('p', { class: 'small muted' }, 'De woorden die ' + name + ' het vaakst fout had, met hoe ver het er nu mee staat.'),
      h('div', { class: 'word-list' }, a.hard.map(w => h('div', { class: 'word-row iz-word' }, h('span', { class: 'iz-st', title: LABEL[w.st] }, ICON[w.st]),
        h('div', { class: 'grow' }, h('b', null, w.es), h('span', null, w.nl)), h('small', { class: 'iz-gf' }, w.l + '× fout'))))));
  }

  function page(file) {
    file = decodeURIComponent(file || '');
    const wrap = h('div', { class: 'page iz-page', 'data-notr': '' });
    wrap.append(h('a', { class: 'btn link', href: '#/beheer' }, '← Overzicht van iedereen'));
    if (S.Profiles && S.Profiles.locked()) { wrap.append(h('div', { class: 'card' }, h('p', null, 'Dit zit achter de pincode van de beheerder.'), h('a', { class: 'btn primary', href: '#/beheer' }, '🔒 Naar het overzicht'))); return wrap; }
    if (!S.Sync || !S.Sync.enabled()) { wrap.append(h('div', { class: 'card' }, h('p', null, 'Zet eerst synchroniseren aan in dit profiel.'))); return wrap; }
    const body = h('div', null, h('p', { class: 'muted' }, '🔄 Voortgang ophalen…'));
    wrap.append(body);
    getAll().then(list => {
      const r = list.find(x => x.file === file);
      if (!r) throw new Error('Deze voortgang staat niet (meer) op het account');
      if (r.error) throw new Error(r.error);
      const Pr = S.Profiles;
      let localCourse = null;
      if (Pr) Pr.list().forEach(p => { const b = S.Sync.localBase(p.id) || (p.id === Pr.activeId() ? S.Sync.baseOf(S.Sync.status().file) : ''); if (b && b === r.base && p.courses) localCourse = p.courses[0]; });
      const course = guessCourse(r.file, r.data, localCourse);
      return unitsOf(course).then(cu => ({ r, course, a: analyse(r.data, cu.units, { tag: cu.tag, steps: (S.Gen && S.Gen.STEPS) || [], tl: (S.COURSES && S.COURSES[course] && S.COURSES[course].target) || 'es' }) }));
    }).then(({ r, course, a }) => { body.innerHTML = ''; render(body, r, a, course); })
      .catch(e => { body.innerHTML = ''; body.append(h('div', { class: 'card' }, h('p', { class: 'warn' }, '⚠️ ' + e.message), h('button', { class: 'btn ghost', type: 'button', onclick: () => { last = null; location.reload(); } }, 'Opnieuw proberen'))); });
    return wrap;
  }

  S.Inzien = { status, guessCourse, analyse, sandboxUnits, unitsOf, remember, page };
})(window.SPT = window.SPT || {});
