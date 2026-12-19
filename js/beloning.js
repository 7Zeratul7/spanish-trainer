/* Beloningen die echte groei laten zien (Mark, 2026-12-19):
   📅 Weekoverzicht van de docent: op zondag (en tot dinsdag nog voor de vorige week) een kaartje op Hoy met je winst van de week,
      zoals «12 woorden 🌱 → 🌳, 3 → ⭐». Telling per dag in state.days[k].up (SRS.noteUp in js/core.js).
   🗣️ «Wat je nu kunt zeggen»: na een gehaalde unittoets een kaartje met de doelen van de unit (u.goals) en de zinnen die je nu kunt zeggen (u.say).
   ⭐ Mijlpalen: bij 100, 250 en 500 woorden ⭐ beheerst een feestscherm met een tekening van de docent (Lupe met feesthoedje en slinger).
   Taalonafhankelijk: de docent, zijn zinnen en de doeltaal komen uit de actieve cursus. «Lupe» in een tekst wordt de naam van de docent (js/i18n.js). */
(function (S) {
  'use strict';
  const U = S.U, h = U.h;
  const MILES = [100, 250, 500];
  const DAY = 864e5;

  /* ---------- weken ---------- */
  const keyDate = k => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d, 12); };
  const dateKey = dt => dt.getFullYear() + '-' + String(dt.getMonth() + 1).padStart(2, '0') + '-' + String(dt.getDate()).padStart(2, '0');
  /* Maandag (sleutel) van de week waarin dag k valt. Een dag loopt van 4:00 tot 4:00, net als U.todayKey. */
  function monOf(k) { const dt = keyDate(k); dt.setDate(dt.getDate() - ((dt.getDay() + 6) % 7)); return dateKey(dt); }
  function weekKeys(mon) { const dt = keyDate(mon); return [0, 1, 2, 3, 4, 5, 6].map(i => { const x = new Date(dt); x.setDate(dt.getDate() + i); return dateKey(x); }); }
  const startMs = k => { const dt = keyDate(k); dt.setHours(4, 0, 0, 0); return dt.getTime(); };
  const shift = (mon, weeks) => { const dt = keyDate(mon); dt.setDate(dt.getDate() + weeks * 7); return dateKey(dt); };
  const practiced = x => !!x && (x.min > 0 || x.items > 0 || x.xp > 0);

  /* Wat je in de week van maandag `mon` hebt gewonnen. Alles uit de opgeslagen voortgang. */
  function summary(s, mon, now = Date.now()) {
    const keys = weekKeys(mon), from = startMs(keys[0]), to = startMs(shift(mon, 1)), days = s.days || {};
    const out = { mon, keys, from, to, active: 0, min: 0, items: 0, ok: 0, xp: 0, lessons: 0, plans: 0, upK: 0, upM: 0, newWords: 0, units: [], badges: [], estimated: false };
    out.dots = keys.map(k => { const x = days[k]; return { k, state: startMs(k) > now ? 'future' : x && x.done && x.done.chest ? 'star' : practiced(x) ? 'fire' : 'miss' }; });
    for (const k of keys) {
      const x = days[k]; if (!x) continue;
      if (practiced(x)) out.active++;
      out.min += x.min || 0; out.items += x.items || 0; out.ok += x.ok || 0; out.xp += x.xp || 0;
      const d = x.done || {}; out.lessons += d.learn || 0; if (d.chest) out.plans++;
      if (x.up) { out.upK += x.up.k || 0; out.upM += x.up.m || 0; }
    }
    // vóór de telling per dag bestond (upSince): schatten uit de herhaalkaarten die in die tijd een stap omhoog gingen
    const since = s.upSince || now, until = Math.min(to, since);
    for (const id in s.srs || {}) {
      if (!id.startsWith('w|')) continue;
      const c = s.srs[id];
      if (c.s >= from && c.s < to) out.newWords++;
      if (until > from && c.t >= from && c.t < until && (c.i || 0) >= 7) {
        const prev = c.i <= 3 ? 1 : c.i / Math.max(1.3, (c.e || 2.4) - 0.05);
        if (c.i >= 21 && prev < 21) { out.upM++; out.estimated = true; } else if (c.i < 21 && prev < 7) { out.upK++; out.estimated = true; }
      }
    }
    for (const id in s.units || {}) { const l = (s.units[id] || {}).last; if (l && l.passed && l.t >= from && l.t < to) out.units.push(id); }
    const at = s.badgeAt || {};
    for (const id in at) if (at[id] >= from && at[id] < to) out.badges.push(id);
    out.min = Math.round(out.min);
    out.any = out.active > 0;
    return out;
  }

  /* Welk weekoverzicht Hoy nu laat zien: op zondag deze week, op maandag en dinsdag nog de vorige (als je hem niet zag). */
  function pending(s, now = new Date()) {
    const k = U.todayKey(now), dow = keyDate(k).getDay(), mon = monOf(k), seen = s.weekSeen || '';
    if (dow === 0 && seen < mon) { const sum = summary(s, mon, now.getTime()); return sum.any ? Object.assign(sum, { label: 'Jouw week', current: true }) : null; }
    if (dow === 1 || dow === 2) {
      const prev = shift(mon, -1);
      if (seen < prev) { const sum = summary(s, prev, now.getTime()); return sum.any ? Object.assign(sum, { label: 'Vorige week', current: false }) : null; }
    }
    return null;
  }
  /* Wat de docent erbij zegt. */
  function line(sum) {
    const L = S.Tutor && S.Tutor.lines.week; if (!L) return null;
    const allDays = sum.dots.filter(d => d.state === 'star' || d.state === 'fire').length === 7;
    return allDays ? L.all : sum.upK + sum.upM > 0 ? L.grew : L.keep;
  }

  /* ---------- 📅 het kaartje ---------- */
  const fmtDay = (k, opt) => keyDate(k).toLocaleDateString('nl-NL', opt || { day: 'numeric', month: 'short' });
  const hm = m => m < 60 ? m + ' min' : Math.floor(m / 60) + ' uur' + (m % 60 ? ' ' + (m % 60) + ' min' : '');
  const pl = (n, a, b) => U.plural(n, a, b);
  function unitName(id) { const u = S.C && S.C.get(id); return u ? (u.icon ? u.icon + ' ' : '') + u.title : id; }
  /* opt: { lupe: zin van de docent tonen, done: knop «Mooi!» (Hoy), more: link naar eerdere weken } */
  function card(sum, opt = {}) {
    const S2 = S.SRS.ICON, rows = [];
    const row = (cls, big, txt, sub) => h('div', { class: 'wk-row ' + cls }, h('span', { class: 'wk-big' }, big), h('div', { class: 'wk-txt' }, h('b', null, txt), sub ? h('small', { class: 'muted' }, sub) : null));
    if (sum.upK) rows.push(row('up', S2.learning + ' → ' + S2.known, pl(sum.upK, 'woord', 'woorden') + ' nu bekend', 'Die weet je ook na een week nog.'));
    if (sum.upM) rows.push(row('up star', S2.known + ' → ' + S2.mastered, pl(sum.upM, 'woord', 'woorden') + ' nu beheerst', 'Die weet je na drie weken nog.'));
    if (!sum.upK && !sum.upM) rows.push(row('up none', S2.learning, 'Nog geen woord een stap omhoog', 'Herhaal je woorden een paar dagen achter elkaar, dan groeien ze naar ' + S2.known + '.'));
    if (sum.newWords) rows.push(row('wk-r-new', '🆕', pl(sum.newWords, 'nieuw woord', 'nieuwe woorden') + ' geleerd'));
    const les = [sum.lessons ? pl(sum.lessons, 'les', 'lessen') : '', sum.units.length ? pl(sum.units.length, 'unit', 'units') + ' klaar' : ''].filter(Boolean).join(' · ');
    if (les) rows.push(row('wk-r-les', '📘', les, sum.units.length ? sum.units.map(unitName).join(', ') : ''));
    if (sum.badges.length) rows.push(row('wk-r-bdg', '🏅', pl(sum.badges.length, 'nieuwe badge', 'nieuwe badges'), sum.badges.map(id => { const b = S.Badges && S.Badges.info(id); return b ? b.icon + ' ' + b.name : ''; }).filter(Boolean).join(' · ')));
    const lbl = ['ma', 'di', 'wo', 'do', 'vr', 'za', 'zo'];
    const strip = h('div', { class: 'wk-strip', 'aria-label': pl(sum.active, 'dag', 'dagen') + ' van 7 geoefend' },
      sum.dots.map((d, i) => h('div', { class: 'wk-day ' + d.state }, h('span', { class: 'wk-dot' }, d.state === 'star' ? '⭐' : d.state === 'fire' ? '🔥' : ''), h('small', null, lbl[i]))));
    const range = fmtDay(sum.keys[0]) + ' – ' + fmtDay(sum.keys[6]);
    const el = h('div', { class: 'card wk-card' + (opt.lupe ? ' with-lupe' : '') },
      h('div', { class: 'wk-head' }, h('span', { class: 'wk-cal', 'aria-hidden': 'true' }, '📅'),
        h('div', { class: 'grow' }, h('h3', null, (sum.label || 'Week van ' + fmtDay(sum.keys[0])) + ' met Lupe'), h('small', { class: 'muted' }, range))),
      opt.lupe && S.Tutor ? S.Tutor.coach(line(sum), { size: 58, cls: 'wk-lupe' }) : null,
      h('div', { class: 'wk-rows' }, rows),
      strip,
      h('div', { class: 'wk-foot small muted' }, pl(sum.active, 'dag', 'dagen') + ' van 7 geoefend · ' + hm(sum.min) + (sum.plans ? ' · ' + pl(sum.plans, 'dagplan', 'dagplannen') + ' af' : '')),
      sum.estimated ? h('p', { class: 'wk-est small muted' }, 'Van vóór deze update is de groei geschat uit je herhalingen.') : null,
      opt.done || opt.more ? h('div', { class: 'row gap end wk-btns' },
        opt.more ? h('a', { class: 'btn ghost small', href: '#/week' }, 'Eerdere weken') : null,
        opt.done ? h('button', { class: 'btn primary small', type: 'button', onclick: opt.done }, 'Mooi! 👍') : null) : null);
    return el;
  }
  /* Kaartje voor Hoy, of null. Tik «Mooi!» = gezien, dan komt hij deze week niet terug. */
  function hoyCard(s, save) {
    const sum = pending(s); if (!sum) return null;
    const el = card(sum, { lupe: true, more: true, done: () => { s.weekSeen = sum.mon; save(); el.classList.add('wk-bye'); setTimeout(() => el.remove(), 260); } });
    return el;
  }
  /* Alle weken vanaf deze, terug tot de eerste week waarin je oefende (hooguit `max`). */
  function history(s, max = 12) {
    const now = new Date(), mon = monOf(U.todayKey(now)), first = Object.keys(s.days || {}).filter(k => practiced(s.days[k])).sort()[0];
    const out = [];
    for (let i = 0; i < max; i++) {
      const m = shift(mon, -i); if (first && m < monOf(first)) break;
      const sum = summary(s, m, now.getTime());
      sum.label = i === 0 ? 'Deze week' : i === 1 ? 'Vorige week' : null;
      out.push(sum);
    }
    return out;
  }

  /* ---------- ⭐ mijlpalen ---------- */
  function masteredCount(s) { let n = 0; for (const k in s.srs || {}) if (k.startsWith('w|') && (s.srs[k].i || 0) >= 21) n++; return n; }
  /* De hoogste mijlpaal die je haalde en nog niet vierde (lagere die je oversloeg, tellen als gevierd). */
  function mileDue(s) {
    const n = masteredCount(s), done = s.mile || {};
    const hit = MILES.filter(m => n >= m && !done[m]);
    return hit.length ? hit[hit.length - 1] : null;
  }
  function markMile(s, m) { const d = s.mile || (s.mile = {}); MILES.filter(x => x <= m).forEach(x => { if (!d[x]) d[x] = Date.now(); }); }
  /* Feestversiering rond de docent: slinger, feesthoedje, sterren en confetti (zelfde maten als de hele docent, viewBox -8 14 140 150). */
  function partySvg(n) {
    const flags = ['#e2603a', '#f2b134', '#1b998b', '#2f80ed', '#c2185b', '#9b51e0', '#e2603a', '#f2b134', '#1b998b'];
    const bunt = flags.map((c, i) => { const x = -4 + i * 16, y = 2 + Math.sin(i / 8 * Math.PI) * 8; return `<path d="M${x} ${y}L${x + 14} ${y + 1}L${x + 7} ${y + 13}Z" fill="${c}"/>`; }).join('');
    const star = (x, y, r, col, cls) => { const p = []; for (let i = 0; i < 10; i++) { const a = (i * 36 - 90) * Math.PI / 180, q = i % 2 ? r * .45 : r; p.push((x + q * Math.cos(a)).toFixed(1) + ' ' + (y + q * Math.sin(a)).toFixed(1)); } return `<path class="${cls || ''}" d="M${p.join('L')}Z" fill="${col}"/>`; };
    return `<svg class="mile-deco" viewBox="-8 14 140 150" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
  <path d="M-6 3Q60 21 128 3" fill="none" stroke="#8a5a3c" stroke-width="1.2"/>${bunt}
  <g class="mile-hat" transform="translate(73 37) rotate(16)"><path d="M-11 0L0-30L11 0Z" fill="#2f80ed"/><path d="M-7.3-10L7.3-10M-4-20L4-20" stroke="#f2b134" stroke-width="3"/><circle cx="0" cy="-31" r="4" fill="#e2603a"/><ellipse cx="0" cy="0" rx="12" ry="3" fill="#1d5fb8"/></g>
  ${star(6, 62, 7, '#f2b134', 'tw a')}${star(116, 58, 8, '#f2b134', 'tw b')}${star(12, 120, 5, '#ffd166', 'tw c')}${star(112, 116, 6, '#ffd166', 'tw a')}
  <g class="mile-conf"><rect x="20" y="44" width="4" height="7" rx="1" fill="#c2185b" transform="rotate(25 22 47)"/><rect x="100" y="80" width="4" height="7" rx="1" fill="#1b998b" transform="rotate(-30 102 83)"/><circle cx="104" cy="40" r="2.4" fill="#9b51e0"/><circle cx="16" cy="92" r="2.4" fill="#2f80ed"/><rect x="2" y="140" width="4" height="7" rx="1" fill="#e2603a" transform="rotate(40 4 143)"/></g>
  <g transform="translate(60 176)"><rect x="-27" y="-11" width="54" height="20" rx="10" fill="#f2b134"/><text x="0" y="4.6" text-anchor="middle" font-size="13" font-weight="800" fill="#5a3a00" font-family="system-ui, sans-serif">${n} ⭐</text></g>
</svg>`;
  }
  /* Het feestscherm. */
  function showMile(m, onClose) {
    const root = document.getElementById('modal-root'); if (!root) return;
    const close = () => { root.innerHTML = ''; document.removeEventListener('keydown', key); onClose && onClose(); };
    const key = e => { if (e.key === 'Escape') close(); };
    const art = h('div', { class: 'mile-art' });
    if (S.Tutor) art.append(S.Tutor.avatar(210, 'mile-lupe', { full: true, wave: true }));
    art.insertAdjacentHTML('beforeend', partySvg(m));
    const ln = S.Tutor && S.Tutor.lines.mile && S.Tutor.lines.mile[m];
    const lc = ln ? S.Tutor.loc(ln) : null;
    const next = MILES.find(x => x > m);
    root.append(h('div', { class: 'modal-bg', onclick: e => { if (e.target.classList.contains('modal-bg')) close(); } },
      h('div', { class: 'modal reward mile', role: 'dialog', 'aria-modal': 'true', 'aria-label': m + ' woorden beheerst' },
        art,
        h('h3', null, m + ' woorden ⭐ beheerst!'),
        lc ? h('p', { class: 'mile-es center', lang: lc.lang || 'es', role: 'button', tabindex: 0, title: 'Tik om te horen', onclick: () => S.Tutor.say(lc.es, lc.lang || S.Tutor.lineLang) }, lc.es + ' 🔊') : null,
        lc && lc.nl && S.course.ui === 'nl' ? h('p', { class: 'center muted small mile-nl' }, lc.nl) : null,
        h('p', { class: 'center small' }, 'Deze ' + m + ' woorden weet je ook na drie weken nog. Dat is geen geluk meer: die zitten echt in je hoofd.'),
        next ? h('p', { class: 'center small muted' }, 'Volgende feestje: ' + next + ' woorden ⭐.') : null,
        h('div', { class: 'row gap end' }, h('button', { class: 'btn primary', type: 'button', onclick: close }, 'Hoera! 🎉')))));
    document.addEventListener('keydown', key);
    if (S.confetti) { S.confetti(); setTimeout(S.confetti, 1200); }
    if (S.Sound && S.Sound.win) S.Sound.win();
    // geen automatisch voorlezen: op de iPad mag geluid alleen binnen een tik (zie ipad-geluid-en-focus); tik op de zin = horen
  }
  /* Na het oefenen aanroepen: is er een mijlpaal, dan het feestscherm (één keer per mijlpaal). */
  function checkMile(s, save) {
    const m = mileDue(s); if (!m) return false;
    markMile(s, m); save();
    setTimeout(() => showMile(m), 400);
    return true;
  }

  /* ---------- 🗣️ wat je nu kunt zeggen ---------- */
  function cando(u) {
    if (!u || !((u.goals && u.goals.length) || (u.say && u.say.length))) return null;
    const lang = (S.course && S.course.target) || 'es';
    const can = S.Speech && S.Speech.canSpeak && S.Speech.canSpeak();
    return h('div', { class: 'card cando' },
      h('div', { class: 'cando-head' }, h('span', { class: 'cando-ic', 'aria-hidden': 'true' }, '🗣️'),
        h('div', null, h('h3', null, 'Wat je nu kunt zeggen'), h('small', { class: 'muted' }, (u.icon ? u.icon + ' ' : '') + u.title))),
      u.goals && u.goals.length ? [h('div', { class: 'cando-sub small muted' }, 'Dit kun je nu:'),
        h('ul', { class: 'cando-goals' }, u.goals.map(g => h('li', null, h('span', { class: 'cando-ok', 'aria-hidden': 'true' }, '✓'), h('span', null, g))))] : null,
      u.say && u.say.length ? [h('div', { class: 'cando-sub small muted' }, can ? 'Zo zeg je dat. Tik om het te horen:' : 'Zo zeg je dat:'),
        h('div', { class: 'cando-say' }, u.say.slice(0, 4).map(([t, nl]) => {
          const b = h(can ? 'button' : 'div', { class: 'cando-line', type: can ? 'button' : null, onclick: can ? () => S.Speech.say(t, { lang }) : null },
            can ? h('span', { class: 'cando-spk', 'aria-hidden': 'true' }, '🔊') : null,
            h('span', { class: 'cando-t' }, h('b', { lang }, t), nl ? h('small', { class: 'muted' }, nl) : null));
          return b;
        }))] : null);
  }

  S.Beloning = { MILES, monOf, weekKeys, summary, pending, line, card, hoyCard, history, masteredCount, mileDue, markMile, showMile, checkMile, partySvg, cando };
})(window.SPT);
