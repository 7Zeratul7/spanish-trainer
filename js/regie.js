/* 🎬 Regie van de videoverhalen: wat er gezegd wordt, zie je ook gebeuren.
   Mark (2026-12-30): «Er wordt van alles gezegd maar niet uitgevoerd. Hij staat op, maar je ziet het niet, geen koude
   douche, je ziet hem geen koffie drinken of op zijn telefoon kijken. Terwijl dit kan helpen om de tekst te begrijpen.»
   Per verhaal een draaiboek in content/videoverhalen-regie.js: S.VERHAAL_REGIE[taal][id] = { regel: 'stap | stap' }.
   Een stap: «wie werkwoord argument»; wie = een cast-id of * (het toneel). «|» = na elkaar (verdeeld over de duur van
   de zin), «+» = tegelijk. Voorbeelden: 'mateo sleep', 'mateo hold ☕ | mateo drink', '* fx night', '* extra 📦 30 78'.
   Blijvend (blijft staan tot het verandert): hold/drop/give, wear/unwear, sleep/wake, out/in, bg, fx, extra/remove/move.
   Kort (alleen tijdens de stap): drink, eat, phone, brush, shower, shiver, sweat, search, find, point, emote, think,
   jump, dance, cry, nod, shake, wave, walk, enter/leave (dieren of dingen die het beeld in/uit lopen).
   Sleutel start: hoe het toneel begint (bijv. 'andres out': komt pas later binnen met 'andres in').
   Spring je naar een stukje (🔁 Luister dit stukje), dan bouwt state() de toestand van dat moment op. */
(function (S) {
  'use strict';
  const PERSIST = ['hold', 'drop', 'give', 'wear', 'unwear', 'sleep', 'wake', 'out', 'in'];
  const SHORT = ['drink', 'eat', 'phone', 'brush', 'shower', 'shiver', 'sweat', 'search', 'find', 'point', 'emote', 'think', 'jump', 'dance', 'cry', 'nod', 'shake', 'wave', 'walk', 'sit', 'read', 'write', 'cook', 'look'];
  const SCENE = ['bg', 'fx', 'extra', 'remove', 'move', 'enter', 'leave', 'wiggle', 'pop'];
  const FX = ['night', 'dawn', 'day', 'rain', 'sun', 'snow', 'wind', 'dark', 'light', 'clear', 'hot', 'cold', 'storm'];
  const WEAR = ['head', 'neck', 'body', 'face'];

  /* ---------- lezen en controleren (zonder DOM, getest in tests/run.js) ---------- */
  function parse(str) {
    return String(str || '').split('|').map(g => g.split('+').map(s => {
      const p = s.trim().split(/\s+/); return { who: p[0], verb: p[1], args: p.slice(2) };
    }).filter(x => x.who && x.verb)).filter(g => g.length);
  }
  const of = (v, tl) => ((S.VERHAAL_REGIE && S.VERHAAL_REGIE[tl]) || {})[v.id] || {};
  /** Alle stappen per regel: [[groep, groep], …] (lege lijst voor regels zonder regie). */
  const plan = (v, tl) => { const r = of(v, tl); return v.lines.map((_, i) => parse(r[i])); };
  /** Fouten in een draaiboek (lege lijst = in orde). */
  function check(v, tl, bgs) {
    const r = of(v, tl), err = [];
    Object.keys(r).forEach(k => {
      const i = +k; if (k !== 'start' && !(i >= 0 && i < v.lines.length && String(i) === k)) err.push('regel ' + k + ' bestaat niet');
      parse(r[k]).forEach(g => g.forEach(st => {
        const w = 'regel ' + k + ' «' + st.who + ' ' + st.verb + '»';
        if (st.who === '*') {
          if (!SCENE.includes(st.verb)) err.push(w + ': onbekend voor het toneel');
          if (st.verb === 'fx' && !FX.includes(st.args[0])) err.push(w + ': onbekend weer/licht');
          if (st.verb === 'bg' && bgs && !bgs.includes(st.args[0])) err.push(w + ': onbekende achtergrond');
          if (['extra', 'move', 'enter'].includes(st.verb) && !(st.args[0] && st.args.slice(1).every(a => /^-?\d+(\.\d+)?$/.test(a)))) err.push(w + ': ding + getallen');
          if (['remove', 'leave', 'wiggle', 'pop'].includes(st.verb) && !st.args[0]) err.push(w + ': welk ding?');
        } else {
          if (!v.cast.includes(st.who)) err.push(w + ': niet op het toneel');
          if (![...PERSIST, ...SHORT].includes(st.verb)) err.push(w + ': onbekende handeling');
          if (st.verb === 'give' && !v.cast.includes(st.args[0])) err.push(w + ': aan wie?');
          if (['hold', 'emote', 'think', 'find'].includes(st.verb) && !st.args[0]) err.push(w + ': wat?');
          if (st.verb === 'wear' && !(st.args[0] && WEAR.includes(st.args[1] || 'body'))) err.push(w + ': wat en waar (head/neck/body/face)?');
        }
      }));
    });
    return err;
  }
  /** Toestand vóór regel i: wat iedereen vasthoudt/draagt, wie slaapt of weg is, achtergrond, weer, dingen op het toneel. */
  function state(v, tl, upto) {
    const s = { who: {}, bg: v.bg, fx: [], extras: {} };
    v.cast.forEach(id => { s.who[id] = { hold: null, wear: {}, sleep: false, out: false }; });
    [parse(of(v, tl).start), ...plan(v, tl).slice(0, upto)].forEach(groups => groups.forEach(g => g.forEach(st => step(s, st)))); // start: zo begint het toneel (bijv. iemand is er nog niet)
    return s;
  }
  /** Eén stap op de toestand toepassen (alleen de blijvende gevolgen). */
  function step(s, st) {
    const a = st.args;
    if (st.who === '*') {
      if (st.verb === 'bg') s.bg = a[0];
      else if (st.verb === 'fx') {
        const light = ['night', 'dawn', 'day', 'dark', 'light'], sky = ['rain', 'sun', 'snow', 'wind', 'storm', 'hot', 'cold'];
        if (a[0] === 'clear') s.fx = s.fx.filter(f => light.includes(f));
        else if (light.includes(a[0])) s.fx = s.fx.filter(f => !light.includes(f)).concat(a[0] === 'day' || a[0] === 'light' ? [] : [a[0]]);
        else if (sky.includes(a[0])) s.fx = s.fx.filter(f => !sky.includes(f)).concat([a[0]]);
      } else if (st.verb === 'extra' || st.verb === 'enter') s.extras[a[0]] = { x: +a[1] || 50, y: +a[2] || 80, s: +a[3] || 1 };
      else if (st.verb === 'move' && s.extras[a[0]]) Object.assign(s.extras[a[0]], { x: +a[1], y: +(a[2] || s.extras[a[0]].y) });
      else if (st.verb === 'remove' || st.verb === 'leave') delete s.extras[a[0]];
      return s;
    }
    const p = s.who[st.who]; if (!p) return s;
    if (st.verb === 'hold' || st.verb === 'find') p.hold = a[0];
    else if (['drink', 'eat', 'read', 'write', 'cook'].includes(st.verb) && a[0]) p.hold = a[0];
    else if (st.verb === 'drop') p.hold = null;
    else if (st.verb === 'give') { if (s.who[a[0]]) s.who[a[0]].hold = p.hold; p.hold = null; }
    else if (st.verb === 'wear') p.wear[a[1] || 'body'] = a[0];
    else if (st.verb === 'unwear') { if (a[0]) p.wear[a[0]] = null; else p.wear = {}; }
    else if (st.verb === 'sleep') p.sleep = true;
    else if (st.verb === 'wake') p.sleep = false;
    else if (st.verb === 'out') p.out = true;
    else if (st.verb === 'in') p.out = false;
    return s;
  }
  /** Wie doet iets in regel i (voor de camera bij de verteller). */
  function actor(v, tl, i) {
    const g = plan(v, tl)[i] || []; for (const grp of g) for (const st of grp) if (st.who !== '*' && v.cast.includes(st.who)) return st.who;
    return null;
  }

  /* ---------- tekenen op het toneel ---------- */
  // plekken op het lichaam (fractie van de figuur, viewBox 120×182): hand, mond, ogen, hals, hoofd, borst
  const SPOT = { hand: [80, 70], mouth: [52, 46], chest: [60, 58], neck: [50, 52], head: [50, 4], face: [50, 35], body: [50, 62], above: [50, -12] };
  const h = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
  function setup(sg) {
    Object.entries(sg.slots).forEach(([id, sl]) => {
      const lay = h('div', 'rg-lay');
      lay.innerHTML = '<div class="rg-bed"><i class="rg-head"></i><i class="rg-cover"></i></div><div class="rg-shower"><i></i><i></i><i></i><i></i><i></i><i></i></div>';
      const hand = h('span', 'rg-prop rg-hand'), fx = h('div', 'rg-fxs');
      const wear = {}; WEAR.forEach(k => { wear[k] = h('span', 'rg-prop rg-wear rg-w-' + k); lay.append(wear[k]); });
      lay.append(hand, fx); sl.append(lay);
      sl._rg = { lay, hand, fx, wear, bed: lay.querySelector('.rg-bed'), shower: lay.querySelector('.rg-shower') };
    });
    const extras = h('div', 'rg-extras'); sg.castL.append(extras);
    const sky = h('div', 'rg-sky'); sky.innerHTML = '<div class="rg-rain"></div><div class="rg-snow"></div><div class="rg-sun"></div><div class="rg-wind"><i></i><i></i><i></i></div>';
    sg.el.insertBefore(sky, sg.el.querySelector('.vv-vignet'));
    sg.rg = { extras, sky, items: {}, bg: sg.bg0 };
  }
  /** Teken toestand s meteen (zonder animatie): na spoelen of aan het begin. */
  function render(sg, s, v, bgSvg) {
    if (!sg.rg) setup(sg);
    if (sg.rg.bg !== s.bg && bgSvg) sg.bgL.innerHTML = bgSvg(s.bg); // achtergrond + levende laag van die achtergrond
    sg.rg.bg = s.bg;
    const fxAll = ['night', 'dawn', 'dark', 'rain', 'sun', 'snow', 'wind', 'storm', 'hot', 'cold'];
    fxAll.forEach(f => sg.el.classList.toggle('fx-' + f, s.fx.includes(f)));
    Object.entries(s.who).forEach(([id, p]) => {
      const sl = sg.slots[id]; if (!sl || !sl._rg) return;
      const r = sl._rg;
      r.hand.textContent = p.hold || ''; r.hand.classList.toggle('on', !!p.hold);
      WEAR.forEach(k => { r.wear[k].textContent = p.wear[k] || ''; r.wear[k].classList.toggle('on', !!p.wear[k]); });
      sl.classList.toggle('rg-sleep', p.sleep);
      sl.classList.toggle('rg-out', p.out);
    });
    // dingen op het toneel
    const want = new Set(Object.keys(s.extras));
    Object.keys(sg.rg.items).forEach(k => { if (!want.has(k)) { sg.rg.items[k].remove(); delete sg.rg.items[k]; } });
    Object.entries(s.extras).forEach(([k, e]) => {
      let el = sg.rg.items[k]; if (!el) { el = h('span', 'rg-extra', k); sg.rg.items[k] = el; sg.rg.extras.append(el); }
      el.style.left = e.x + '%'; el.style.top = e.y + '%'; el.style.fontSize = 'calc(' + (e.s || 1) + ' * var(--rg-size))';
    });
  }
  /** Een vrolijk zwevend teken boven iemand (😱, ❓, 💤 …). */
  function float(sl, txt, cls, ms) {
    const e = h('span', 'rg-float ' + (cls || ''), txt); sl._rg.fx.append(e);
    setTimeout(() => e.remove(), ms || 1800);
    return e;
  }
  /** Voer één stap uit, met animatie. ms = hoeveel tijd de stap heeft. Geeft de nieuwe toestand terug. */
  function play(sg, s, st, ms, v, bgSvg) {
    const sl = sg.slots[st.who], a = st.args, r = sl && sl._rg;
    const tmp = (cls, el = sl, t = ms) => { el.classList.add(cls); setTimeout(() => el.classList.remove(cls), Math.max(500, t)); };
    if (st.who === '*') {
      if (st.verb === 'enter') { step(s, st); render(sg, s, v, bgSvg); const el = sg.rg.items[a[0]]; if (el) { el.classList.add('rg-enter'); setTimeout(() => el.classList.remove('rg-enter'), 1400); } return s; }
      if (st.verb === 'leave') { const el = sg.rg.items[a[0]]; if (el) { el.classList.add('rg-leave'); setTimeout(() => { step(s, st); render(sg, s, v, bgSvg); }, 1100); } else step(s, st); return s; }
      if (st.verb === 'wiggle') { const el = sg.rg.items[a[0]]; if (el) tmp('rg-wiggle', el); return s; }
      if (st.verb === 'pop') { const el = sg.rg.items[a[0]]; if (el) tmp('rg-pop', el, 700); return s; }
      if (st.verb === 'extra') { step(s, st); render(sg, s, v, bgSvg); const el = sg.rg.items[a[0]]; if (el) tmp('rg-pop', el, 700); return s; }
      step(s, st); render(sg, s, v, bgSvg); return s;
    }
    if (!r) return s;
    switch (st.verb) {
      case 'hold': case 'find': step(s, st); render(sg, s, v, bgSvg); tmp('rg-got', r.hand, 600); if (st.verb === 'find') { float(sl, '❗', 'big'); tmp('rg-hop'); } break;
      case 'drop': step(s, st); render(sg, s, v, bgSvg); break;
      case 'give': {
        const to = sg.slots[a[0]]; const item = s.who[st.who].hold;
        if (to && item) {
          const fly = h('span', 'rg-fly', item), box = el => { const b = el._rg.hand, sl2 = el; return [sg.row.offsetLeft + sl2.offsetLeft + b.offsetLeft, sg.row.offsetTop + sl2.offsetTop + b.offsetTop]; };
          const [x0, y0] = box(sl), [x1, y1] = box(to);
          fly.style.left = x0 + 'px'; fly.style.top = y0 + 'px'; sg.castL.append(fly);
          step(s, st); s.who[a[0]].hold = null; render(sg, s, v, bgSvg);
          requestAnimationFrame(() => { fly.style.transform = `translate(${x1 - x0}px, ${y1 - y0}px)`; });
          setTimeout(() => { fly.remove(); s.who[a[0]].hold = item; render(sg, s, v, bgSvg); }, 750);
        } else step(s, st);
        break;
      }
      case 'wear': step(s, st); render(sg, s, v, bgSvg); tmp('rg-got', r.wear[a[1] || 'body'], 600); break;
      case 'unwear': step(s, st); render(sg, s, v, bgSvg); break;
      case 'sleep': step(s, st); render(sg, s, v, bgSvg); float(sl, '💤', 'zz', Math.max(1800, ms)); break;
      case 'wake': step(s, st); render(sg, s, v, bgSvg); tmp('rg-hop'); break;
      case 'out': sl.classList.add('rg-leaving'); setTimeout(() => { sl.classList.remove('rg-leaving'); step(s, st); render(sg, s, v, bgSvg); }, 900); break;
      case 'in': step(s, st); render(sg, s, v, bgSvg); tmp('walking', sl, 1300); break;
      case 'phone': { const p = s.who[st.who], had = p.hold; if (!had) { p.hold = '📱'; render(sg, s, v, bgSvg); } tmp('rg-phone'); if (!had) setTimeout(() => { if (p.hold === '📱') { p.hold = null; render(sg, s, v, bgSvg); } }, Math.max(1200, ms)); break; }
      case 'drink': case 'eat': case 'read': case 'write': case 'cook': {
        if (a[0]) { step(s, st); render(sg, s, v, bgSvg); }
        tmp('rg-' + st.verb); if (st.verb === 'eat') setTimeout(() => float(sl, '😋', ''), ms * .6); break;
      }
      case 'brush': { const e = float(sl, a[0] || '🪥', 'rg-brushing', Math.max(1200, ms)); e.style.animationDuration = '.25s'; float(sl, '🫧', 'bubbles', Math.max(1200, ms)); break; }
      case 'shower': tmp('rg-showering'); if (sg.el.classList.contains('fx-cold') || a[0] === 'cold') { tmp('rg-shiver'); float(sl, '🥶', ''); } break;
      case 'shiver': tmp('rg-shiver'); float(sl, a[0] || '🥶', ''); break;
      case 'sweat': tmp('rg-sweat'); float(sl, a[0] || '💦', ''); break;
      case 'search': tmp('rg-search'); float(sl, a[0] || '❓', ''); break;
      case 'point': tmp(sg.slots[a[0]] && Object.keys(sg.slots).indexOf(a[0]) < Object.keys(sg.slots).indexOf(st.who) ? 'rg-point-l' : 'rg-point-r'); if (sg.slots[a[0]] === undefined && a[0]) float(sl, a[0], 'side'); break;
      case 'emote': float(sl, a[0], a[1] === 'big' ? 'big' : ''); break;
      case 'think': { const e = float(sl, a.join(' '), 'think', Math.max(1800, ms)); e.dataset.t = '💭'; break; }
      case 'cry': tmp('rg-cry'); float(sl, '💧', 'tear'); break;
      case 'look': tmp(a[0] === 'up' ? 'rg-look-up' : a[0] === 'down' ? 'rg-look-down' : 'rg-search'); break;
      case 'walk': tmp('walking', sl, Math.max(900, ms)); break;
      default: tmp('rg-' + st.verb); // jump, dance, nod, shake, wave, sit
    }
    return s;
  }

  S.Regie = { parse, plan, check, state, step, actor, render, play, setup, FX, VERBS: [...PERSIST, ...SHORT], SCENE };
})(window.SPT = window.SPT || {});
