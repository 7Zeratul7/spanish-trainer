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
  const PERSIST = ['hold', 'drop', 'give', 'wear', 'unwear', 'sleep', 'wake', 'out', 'in', 'near'];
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
          if (st.verb === 'near' && st.args[0] && !v.cast.includes(st.args[0])) err.push(w + ': bij wie?');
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
    v.cast.forEach(id => { s.who[id] = { hold: null, wear: {}, sleep: false, out: false, near: null }; });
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
    else if (st.verb === 'near') p.near = a[0] || null; // dicht bij iemand gaan staan (bv. samen onder een paraplu); zonder naam terug
    return s;
  }
  /** Wie doet iets in regel i (voor de camera bij de verteller). */
  function actor(v, tl, i) {
    const g = plan(v, tl)[i] || []; for (const grp of g) for (const st of grp) if (st.who !== '*' && st.verb !== 'out' && st.verb !== 'leave' && v.cast.includes(st.who)) return st.who; // wie weggaat is geen onderwerp
    return null;
  }

  /* ---------- tekenen op het toneel ---------- */
  // plekken op het lichaam (fractie van de figuur, viewBox 120×182): hand, mond, ogen, hals, hoofd, borst
  const SPOT = { hand: [80, 70], mouth: [52, 46], chest: [60, 58], neck: [50, 52], head: [50, 4], face: [50, 35], body: [50, 62], above: [50, -12] };
  // het voorwerp in de hand van de tekening (alle armstanden), zie .c-prop in cast.js
  const props = (sl, t) => sl.querySelectorAll('.c-prop').forEach(e => {
    const art = t && HOLD_SVG[t], old = e.previousElementSibling && e.previousElementSibling.classList.contains('c-prop-art') ? e.previousElementSibling : null;
    e.textContent = art ? '' : (t || '');
    if (old) old.remove();
    if (art) { const g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); g.setAttribute('class', 'c-prop-art'); g.setAttribute("transform", `translate(${e.getAttribute("x")} ${e.getAttribute("y")}) scale(2.1)`); g.innerHTML = art; e.parentNode.insertBefore(g, e); }
  });
  // kleding getekend in de stijl van de personages, vast aan het lichaam (viewBox 120×182 van de hele figuur)
  const WEAR_SVG = {
    'sueter-naranja': 'body:<path d="SIL" fill="#f28c1b" stroke="#a85a0c" stroke-width="2" stroke-linejoin="round"/><path d="M40 96Q60 106 80 96" fill="none" stroke="#a85a0c" stroke-width="4" stroke-linecap="round"/><path d="M24 140h72" stroke="#a85a0c" stroke-width="3" stroke-dasharray="4 3"/><text x="60" y="124" font-size="20" text-anchor="middle" dominant-baseline="central">🦃</text>',
    'sin-lentes': 'face:',
    'camisa-blanca': 'body:<path d="SIL" fill="#fbfbf8" stroke="#9aa0aa" stroke-width="2" stroke-linejoin="round"/><path d="M46 92 60 104 74 92 70 90 60 99 50 90Z" fill="#fbfbf8" stroke="#9aa0aa" stroke-width="1.3" stroke-linejoin="round"/><path d="M60 104V146" stroke="#9aa0aa" stroke-width="1" opacity=".6"/><circle cx="60" cy="114" r="1.4" fill="#9aa0aa"/><circle cx="60" cy="126" r="1.4" fill="#9aa0aa"/><circle cx="60" cy="138" r="1.4" fill="#9aa0aa"/>',
    'camisa-roja': 'body:<path d="SIL" fill="#e0403a" stroke="#8e2420" stroke-width="2" stroke-linejoin="round"/><path d="M46 92 60 104 74 92 70 90 60 99 50 90Z" fill="#e0403a" stroke="#8e2420" stroke-width="1.3" stroke-linejoin="round"/><path d="M60 104V146" stroke="#8e2420" stroke-width="1" opacity=".6"/><circle cx="60" cy="114" r="1.4" fill="#8e2420"/><circle cx="60" cy="126" r="1.4" fill="#8e2420"/><circle cx="60" cy="138" r="1.4" fill="#8e2420"/>',
    'camisa-amarilla': 'body:<path d="SIL" fill="#f6cf3a" stroke="#a8841a" stroke-width="2" stroke-linejoin="round"/><path d="M46 92 60 104 74 92 70 90 60 99 50 90Z" fill="#f6cf3a" stroke="#a8841a" stroke-width="1.3" stroke-linejoin="round"/><path d="M60 104V146" stroke="#a8841a" stroke-width="1" opacity=".6"/><circle cx="60" cy="114" r="1.4" fill="#a8841a"/><circle cx="60" cy="126" r="1.4" fill="#a8841a"/><circle cx="60" cy="138" r="1.4" fill="#a8841a"/>',
    '👔': 'neck:<path d="M47 91 60 99 55 108Z M73 91 60 99 65 108Z" fill="#fff" stroke="#9aa3b5" stroke-width=".9" stroke-linejoin="round"/><path d="M56.5 97.5h7l-1.3 5h-4.4Z" fill="#2f5fb8" stroke="#1d3a72" stroke-width=".9" stroke-linejoin="round"/><path d="M57.8 102.5h4.4l3.4 19-5.6 6-5.6-6Z" fill="#2f5fb8" stroke="#1d3a72" stroke-width=".9" stroke-linejoin="round"/><path d="M58 107l5 3M57 113l7 4M56 119l8 4" stroke="#f2c14e" stroke-width="1.3" opacity=".8"/>',
    '🧣': 'neck:<path d="M35 92Q60 104 85 92L87 100Q60 113 33 100Z" fill="#d64541" stroke="#8e2b28" stroke-width="1" stroke-linejoin="round"/><path d="M65 101 73 126 66 128 59 103Z" fill="#d64541" stroke="#8e2b28" stroke-width="1" stroke-linejoin="round"/><path d="M42 97 44 104M52 100v6M62 101v6M72 99l-1 6M80 96l-2 6M63 110l6-2M65 117l6-2" stroke="#f6e3b4" stroke-width="1.6" stroke-linecap="round"/><path d="M64 126l1 4M68 125l1.5 4M71 124l2 3.5" stroke="#8e2b28" stroke-width="1.2" stroke-linecap="round"/>',
    'ruana': 'cape:<path d="M35 98Q60 106 85 98L106 111 103 150H17L14 111Z" fill="#7b5e4a" stroke="#4d3a2c" stroke-width="1.6" stroke-linejoin="round"/><path d="M20 126H100M19 138H101" stroke="#e9d8b4" stroke-width="3"/><path d="M19 132H101" stroke="#b33a2e" stroke-width="2"/><path d="M60 106V150" stroke="#4d3a2c" stroke-width="1.6"/><path d="M45 101Q60 109 75 101" fill="none" stroke="#4d3a2c" stroke-width="3.5" stroke-linecap="round"/><path d="M23 150v5M29 150v5M35 150v5M41 150v5M47 150v5M53 150v5M67 150v5M73 150v5M79 150v5M85 150v5M91 150v5M97 150v5" stroke="#4d3a2c" stroke-width="1.4" stroke-linecap="round"/>',
    '🧥': 'body:<path d="M22 112Q26 98 48 93L58 152H22Z" fill="#8a5a3b" stroke="#5a3a26" stroke-width="1.4" stroke-linejoin="round"/><path d="M98 112Q94 98 72 93L62 152H98Z" fill="#8a5a3b" stroke="#5a3a26" stroke-width="1.4" stroke-linejoin="round"/><path d="M48 93 54 112 44 106Z M72 93 66 112 76 106Z" fill="#6e4630" stroke="#5a3a26" stroke-width="1" stroke-linejoin="round"/><circle cx="55" cy="124" r="1.6" fill="#3a2418"/><circle cx="56" cy="136" r="1.6" fill="#3a2418"/><path d="M28 130h12M80 130h12" stroke="#5a3a26" stroke-width="1.4" stroke-linecap="round"/>',
    '🧶': 'body:<path d="SIL" fill="#c94f4f" stroke="#8a3030" stroke-width="2" stroke-linejoin="round"/><path d="M26 112l6 5 6-5 6 5 6-5 6 5 6-5 6 5 6-5 6 5 6-5 6 5 6-5 M24 130l6 5 6-5 6 5 6-5 6 5 6-5 6 5 6-5 6 5 6-5 6 5 6-5 6 5" fill="none" stroke="#f3d9a4" stroke-width="2.2" stroke-linejoin="round"/><path d="M40 96Q60 106 80 96" fill="none" stroke="#8a3030" stroke-width="4" stroke-linecap="round"/>',
    '🕶️': 'face:<path d="M31 60Q42 56 53 60L51 70Q42 75 34 70Z M89 60Q78 56 67 60L69 70Q78 75 86 70Z" fill="#1f2230" stroke="#0b0c12" stroke-width="1.2" stroke-linejoin="round"/><path d="M53 61Q60 58 67 61" fill="none" stroke="#0b0c12" stroke-width="2"/><path d="M35 62l6-2M71 62l6-2" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".5"/>',
    '🎩': 'head:<path d="M44 HAT-22 Q60 HAT-25 76 HAT-22 L74 HAT+5 H46Z" fill="#26232b" stroke="#0e0d10" stroke-width="1.2" stroke-linejoin="round"/><path d="M46 HAT-1 H74 V HAT+4 H46Z" fill="#b8333a"/><ellipse cx="60" cy="HAT+6" rx="28" ry="5.5" fill="#26232b" stroke="#0e0d10" stroke-width="1.2"/><path d="M49 HAT-19 V HAT-4" stroke="#fff" stroke-width="2" opacity=".18" stroke-linecap="round"/>',
    '🧢': 'head:<path d="M32 HAT+12 Q32 HAT-16 60 HAT-16 Q88 HAT-16 88 HAT+12Z" fill="#2e6fd8" stroke="#1a3f7d" stroke-width="1.2" stroke-linejoin="round"/><path d="M80 HAT+9 Q98 HAT+7 104 HAT+13 Q94 HAT+16 80 HAT+14Z" fill="#2459b0" stroke="#1a3f7d" stroke-width="1.2" stroke-linejoin="round"/><circle cx="60" cy="HAT-16" r="2.4" fill="#2459b0"/><path d="M60 HAT-14 V HAT+11" stroke="#1a3f7d" stroke-width=".9" opacity=".6"/><path d="M38 HAT+4 Q42 HAT-10 54 HAT-12" fill="none" stroke="#fff" stroke-width="2" opacity=".25" stroke-linecap="round"/>'
  };
  // grote getekende dingen in het decor (achter de personages)
  const BIG = {
    // kast zonder voordeur (de deur zit aan de achterkant), een beetje scheef; verhaal nl:kast
    'kast-scheef': '<svg viewBox="0 0 70 100"><g transform="rotate(5 35 98)"><rect x="8" y="4" width="54" height="92" rx="2" fill="#c98f55" stroke="#7a4f2a" stroke-width="2.5"/><rect x="13" y="9" width="44" height="82" fill="#8a5a33"/><path d="M13 36H57M13 62H57" stroke="#c98f55" stroke-width="3"/><rect x="17" y="27" width="16" height="8" rx="2" fill="#3a78d6"/><rect x="36" y="25" width="16" height="10" rx="2" fill="#e8344e"/><rect x="18" y="52" width="14" height="9" rx="2" fill="#f6cf3a"/><rect x="35" y="54" width="18" height="7" rx="2" fill="#3a9d5d"/><rect x="20" y="80" width="12" height="10" rx="2" fill="#5a3a26"/><rect x="38" y="80" width="12" height="10" rx="2" fill="#5a3a26"/><rect x="58" y="10" width="7" height="80" rx="1.5" fill="#b07a45" stroke="#7a4f2a" stroke-width="1.5"/><circle cx="61.5" cy="50" r="1.8" fill="#ffd23f"/></g></svg>',
    // losse kastdeur die plat op de grond ligt; verhaal nl:kast
    'kastdeur': '<svg viewBox="0 0 100 24"><path d="M4 18 92 12 96 20 8 23Z" fill="#b07a45" stroke="#7a4f2a" stroke-width="2" stroke-linejoin="round"/><circle cx="80" cy="16" r="2" fill="#ffd23f"/><path d="M14 4l4 4M50 2v5M86 4l-4 4" stroke="#7a4f2a" stroke-width="2" stroke-linecap="round"/></svg>',
    'gato-blanco': '<svg viewBox="0 0 60 60"><path d="M44 50Q58 44 52 30" fill="none" stroke="#c8ccd6" stroke-width="5" stroke-linecap="round"/><ellipse cx="30" cy="44" rx="16" ry="14" fill="#fff" stroke="#9aa0aa" stroke-width="2"/><circle cx="30" cy="22" r="13" fill="#fff" stroke="#9aa0aa" stroke-width="2"/><path d="M19 15 18 3 27 11M41 15 42 3 33 11" fill="#fff" stroke="#9aa0aa" stroke-width="2" stroke-linejoin="round"/><circle cx="25" cy="21" r="2" fill="#3a3a44"/><circle cx="35" cy="21" r="2" fill="#3a3a44"/><path d="M28 26h4l-2 2Z" fill="#e88a9a"/><path d="M14 25h8M14 28h8M38 25h8M38 28h8" stroke="#9aa0aa" stroke-width="1"/></svg>',
    'cama-perro': '<svg viewBox="0 0 100 40"><ellipse cx="50" cy="26" rx="48" ry="13" fill="#c0392b" stroke="#7d241b" stroke-width="2"/><ellipse cx="50" cy="24" rx="36" ry="8" fill="#f3d9a4"/><path d="M8 22Q50 6 92 22" fill="none" stroke="#e0605a" stroke-width="3" opacity=".7"/></svg>',
    'casa-azul': '<svg viewBox="0 0 100 92"><path d="M4 40 50 6 96 40Z" fill="#b8402e" stroke="#7a2a1e" stroke-width="2" stroke-linejoin="round"/><rect x="12" y="38" width="76" height="52" fill="#1f5fd0" stroke="#163f8a" stroke-width="2"/><rect x="42" y="58" width="16" height="32" rx="2" fill="#7a4a2a"/><rect x="20" y="50" width="14" height="14" fill="#cfe8ff" stroke="#fff" stroke-width="2"/><rect x="66" y="50" width="14" height="14" fill="#cfe8ff" stroke="#fff" stroke-width="2"/><path d="M12 86H88" stroke="#163f8a" stroke-width="3"/><circle cx="20" cy="88" r="5" fill="#3a9d5d"/><circle cx="82" cy="88" r="5" fill="#3a9d5d"/></svg>'
  };
  // eten, drinken en kleine dingen staan op een tafeltje of nachtkastje, niet los op de vloer
  const ON_TABLE = ['☕', '🍲', '🌮', '🎂', '🥥', '🍅', '⏰', '🔮', '🥧', '🍰'];
  // dingen in de hand die een kleur moeten hebben (een emoji kan dat niet): getekend rond (0,0), ongeveer 22 breed
  const HOLD_SVG = {};
  HOLD_SVG['sueter-naranja'] = `<path d="M-6 -10 0 -7 6 -10 13 -5 10 1 7 -1 7 11 -7 11 -7 -1 -10 1 -13 -5Z" fill="#f28c1b" stroke="#a85a0c" stroke-width="1.2" stroke-linejoin="round"/><text y="2" font-size="9" text-anchor="middle" dominant-baseline="central">🦃</text>`;
  HOLD_SVG.ruana = `<path d="M-12 -8Q0 -11 12 -8L11 9Q0 7 -11 9Z" stroke-linejoin="round" fill="#7b5e4a" stroke="#4d3a2c" stroke-width="1.2"/><path d="M-11.7 -2H11.7M-11.3 4H11.3" stroke="#e9d8b4" stroke-width="1.8"/><path d="M-11.5 1H11.5" stroke="#b33a2e" stroke-width="1.2"/><path d="M-10 9v3M-6 8.5v3M-2 8v3M2 8v3M6 8.5v3M10 9v3" stroke="#4d3a2c" stroke-width="1" stroke-linecap="round"/>`; // opgevouwen ruana (Colombiaanse wollen omslagdoek)
  [['rucksack-schwarz', '#2a2a30', '#0e0e12', ''], ['rucksack-blau', '#2f5fc8', '#1d3a80', '⭐']].forEach(([k, c, d, star]) => {
    HOLD_SVG[k] = `<path d="M-5 -11Q0 -16 5 -11" fill="none" stroke="${d}" stroke-width="2"/><rect x="-10" y="-11" width="20" height="23" rx="6" fill="${c}" stroke="${d}" stroke-width="1.3"/><rect x="-7" y="2" width="14" height="8" rx="2.5" fill="${c}" stroke="${d}" stroke-width="1.1"/>${star ? '<text y="-4" font-size="8" text-anchor="middle" dominant-baseline="central">⭐</text>' : ''}`;
  });
  [['camisa-blanca', '#fbfbf8', '#9aa0aa'], ['camisa-roja', '#e0403a', '#8e2420'], ['camisa-amarilla', '#f6cf3a', '#a8841a']].forEach(([k, c, d]) => {
    HOLD_SVG[k] = `<path d="M-6 -10 0 -7 6 -10 13 -5 10 1 7 -1 7 11 -7 11 -7 -1 -10 1 -13 -5Z" fill="${c}" stroke="${d}" stroke-width="1.2" stroke-linejoin="round"/><path d="M-3 -9 0 -5 3 -9" fill="none" stroke="${d}" stroke-width="1"/><circle cy="0" r=".9" fill="${d}"/><circle cy="5" r=".9" fill="${d}"/>`;
  });
  const NS = 'http://www.w3.org/2000/svg';
  function dress(sl, wear) {
    const svg = sl.querySelector('svg.cast-svg.cast-full'); if (!svg) return;
    let mid = svg.querySelector('.rg-wear-mid'), top = svg.querySelector('.rg-wear-top');
    if (!mid) {
      mid = document.createElementNS(NS, 'g'); mid.setAttribute('class', 'rg-wear-mid');
      top = document.createElementNS(NS, 'g'); top.setAttribute('class', 'rg-wear-top');
      const hi = [...svg.querySelectorAll('g[clip-path]')].find(g => /-hi\)/.test(g.getAttribute('clip-path')));
      if (hi) svg.insertBefore(mid, hi); else svg.append(mid);
      svg.append(top);
    }
    const sil = (svg.querySelector('clipPath[id$="-lo"] path') || {}).getAttribute ? svg.querySelector('clipPath[id$="-lo"] path').getAttribute('d') : '';
    const hat = +(sl.dataset.hat || headTop(svg));
    let m = '', t = '';
    const ORDER = ['body', 'neck', 'face', 'head'];
    Object.entries(wear || {}).sort((a, b) => ORDER.indexOf(a[0]) - ORDER.indexOf(b[0])).forEach(([spot, em]) => {
      const d = WEAR_SVG[em];
      let art = d ? d.slice(d.indexOf(':') + 1) : `<text x="60" y="${{ head: hat, neck: 100, body: 125, face: 64 }[spot]}" font-size="${spot === 'neck' ? 16 : 24}" text-anchor="middle" dominant-baseline="central">${em}</text>`;
      art = art.replace(/SIL/g, sil).replace(/HAT([+-]\d+)?/g, (x, o) => String(+(hat + (+o || 0)).toFixed(1)));
      if (spot === 'head' || spot === 'face' || (d && d.startsWith('cape:'))) t += art; else m += art; // cape: over de armen heen (ruana, poncho)
    });
    svg.classList.toggle('rg-hatoff', !!(wear && wear.head));
    svg.classList.toggle('rg-noglasses', !!(wear && wear.face === 'sin-lentes')); // «no tengo mis lentes»
    if (mid._w !== m) { mid.innerHTML = m; mid._w = m; }
    if (top._w !== t) { top.innerHTML = t; top._w = t; }
  }
  // bovenkant van het hoofd (zonder oren): hier komt de rand van een hoed
  function headTop(svg) {
    const id = (svg.closest('.cast') || {}).className || '';
    const m = /cast-([\w-]+)/.exec(id); const k = m && HEAD_TOP[m[1]];
    return k || 30;
  }
  const HEAD_TOP = {};
  const h = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
  function setup(sg) {
    Object.entries(sg.slots).forEach(([id, sl]) => {
      const lay = h('div', 'rg-lay');
      lay.innerHTML = '<div class="rg-bed"><i class="rg-headboard"></i><i class="rg-cover"></i></div><div class="rg-shower"><svg viewBox="0 0 100 120" preserveAspectRatio="none"><path d="M50 -20V6" stroke="#8a929c" stroke-width="3.5" stroke-linecap="round"/><path d="M34 14Q50 2 66 14Z" fill="#b9c1ca" stroke="#6e7782" stroke-width="1.4" stroke-linejoin="round"/><g class="rg-water" stroke="#7ec8f5" stroke-width="2.2" stroke-linecap="round" stroke-dasharray="7 9" fill="none" opacity=".9"><path d="M38 16 L28 112" style="animation-delay:-0s"/><path d="M43 16 L38 112" style="animation-delay:-0.15s"/><path d="M48 16 L46 112" style="animation-delay:-0.3s"/><path d="M52 16 L54 112" style="animation-delay:-0.05s"/><path d="M57 16 L62 112" style="animation-delay:-0.22s"/><path d="M62 16 L72 112" style="animation-delay:-0.38s"/><path d="M45 16 L37 112" style="animation-delay:-0.45s"/><path d="M55 16 L63 112" style="animation-delay:-0.1s"/><path d="M50 16 L50 112" style="animation-delay:-0.33s"/></g><g fill="#bfe6ff" opacity=".85"><ellipse cx="30" cy="113" rx="5" ry="2"/><ellipse cx="50" cy="115" rx="7" ry="2.4"/><ellipse cx="70" cy="113" rx="5" ry="2"/></g></svg></div>';
      const hand = h('span', 'rg-prop rg-hand'), fx = h('div', 'rg-fxs');
      const wear = {}; WEAR.forEach(k => { wear[k] = h('span', 'rg-prop rg-wear rg-w-' + k); lay.append(wear[k]); });
      lay.append(hand, fx); sl.append(lay);
      sl._rg = { lay, hand, fx, wear, bed: lay.querySelector('.rg-bed'), shower: lay.querySelector('.rg-shower') };
    });
    const extras = h('div', 'rg-extras'); sg.castL.append(extras);
    const back = h('div', 'rg-extras rg-back'); sg.castL.insertBefore(back, sg.castL.firstChild); // grote dingen áchter de personages
    const sky = h('div', 'rg-sky'); sky.innerHTML = '<div class="rg-rain"></div><div class="rg-snow"></div><div class="rg-sun"></div><div class="rg-wind"><i></i><i></i><i></i></div>';
    sg.el.insertBefore(sky, sg.el.querySelector('.vv-vignet'));
    sg.rg = { extras, back, sky, items: {}, bg: sg.bg0 };
  }
  /** Teken toestand s meteen (zonder animatie): na spoelen of aan het begin. */
  function render(sg, s, v, bgSvg) {
    if (!sg.rg) setup(sg);
    if (sg.rg.bg !== s.bg && bgSvg) sg.bgL.innerHTML = bgSvg(s.bg); // achtergrond + levende laag van die achtergrond
    sg.rg.bg = s.bg;
    const fxAll = ['night', 'dawn', 'dark', 'rain', 'sun', 'snow', 'wind', 'storm', 'hot', 'cold'];
    fxAll.forEach(f => sg.el.classList.toggle('fx-' + f, s.fx.includes(f)));
    sg.el.classList.toggle('rg-indoor', ['casa', 'cafe', 'oficina'].includes(s.bg)); // binnen brandt 's avonds het licht
    sg.el.classList.toggle('rg-sleepy', Object.values(s.who).some(p => p.sleep && !p.out)); // tenzij iedereen slaapt
    Object.entries(s.who).forEach(([id, p]) => {
      const sl = sg.slots[id]; if (!sl || !sl._rg) return;
      const r = sl._rg;
      r.hand.textContent = p.hold || ''; r.hand.classList.toggle('on', !!p.hold);
      const umb = ['☂️', '☂', '🌂'].includes(p.hold); sl.classList.toggle('rg-umb', umb); // paraplu: getekend, boven het hoofd
      sl.classList.toggle('rg-holding', !!p.hold && !umb); // iets vasthouden: arm gebogen, voorwerp voor de borst (niet bungelend bij de vloer)
      props(sl, umb ? '' : p.hold); dress(sl, p.wear);
      WEAR.forEach(k => { r.wear[k].textContent = p.wear[k] || ''; r.wear[k].classList.toggle('on', !!p.wear[k]); });
      sl.classList.toggle('rg-sleep', p.sleep);
      sl.classList.toggle('rg-out', p.out);
    });
    // dicht bij iemand staan: schuif het vak een eind naar die persoon toe (left, zodat walk/translate blijft werken)
    Object.entries(s.who).forEach(([id, p]) => {
      const sl = sg.slots[id]; if (!sl) return;
      const to = p.near && sg.slots[p.near];
      sl.classList.toggle('rg-near', !!to);
      sl.style.left = to ? ((to.offsetLeft - sl.offsetLeft + (parseFloat(sl.style.left) || 0)) * .62).toFixed(1) + 'px' : '';
      sl.style.zIndex = to ? '2' : '';
    });
    // dingen op het toneel
    const want = new Set(Object.keys(s.extras));
    Object.keys(sg.rg.items).forEach(k => { if (!want.has(k)) { sg.rg.items[k].remove(); delete sg.rg.items[k]; } });
    Object.entries(s.extras).forEach(([k, e]) => {
      let el = sg.rg.items[k];
      if (!el && k[0] === '@' && S.Cast) { // iemand die niet praat (bv. «@nico:camisa-amarilla»): een figuur van de cast, eventueel met kleding
        const [id, w] = k.slice(1).split(':'); el = h('span', 'rg-item rg-person'); el.append(S.Cast.avatar(id, 120, 'vv-actor', { full: true }));
        sg.rg.items[k] = el; sg.rg.extras.append(el); if (w) dress(el, { body: w });
      }
      if (!el && BIG[k]) { el = h('span', 'rg-item rg-big'); el.innerHTML = BIG[k]; sg.rg.items[k] = el; sg.rg.back.append(el); }
      if (!el) { el = h('span', 'rg-item' + (ON_TABLE.includes(k) ? ' rg-table' : ''), k); sg.rg.items[k] = el; sg.rg.extras.append(el); }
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
    // tijdelijk iets in de hand (tandenborstel, kopje als er niets vastgehouden wordt); daarna weer wat de toestand zegt
    const tprop = (t, d = ms) => { props(sl, t); setTimeout(() => { const p = s.who[st.who]; props(sl, p && p.hold); }, Math.max(1200, d)); };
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
          const fly = h('span', 'rg-fly', HOLD_SVG[item] ? '' : item); if (HOLD_SVG[item]) fly.innerHTML = '<svg viewBox="-16 -16 32 32" width="1.2em" height="1.2em">' + HOLD_SVG[item] + '</svg>'; const box = el => { const b = el._rg.hand, sl2 = el; return [sg.row.offsetLeft + sl2.offsetLeft + b.offsetLeft, sg.row.offsetTop + sl2.offsetTop + b.offsetTop]; };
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
      case 'near': step(s, st); render(sg, s, v, bgSvg); tmp('walking', sl, 1300); break;
      case 'in': step(s, st); render(sg, s, v, bgSvg); tmp('walking', sl, 1300); break;
      case 'phone': tprop('📱', Math.max(1200, ms)); tmp('rg-phone', sl, Math.max(1200, ms)); break;
      case 'drink': case 'eat': case 'read': case 'write': case 'cook': {
        if (a[0]) { step(s, st); render(sg, s, v, bgSvg); }
        else if (!s.who[st.who].hold) tprop({ drink: '🥤', eat: '🥄', read: '📖', write: '✏️', cook: '🥄' }[st.verb], Math.max(1200, ms));
        tmp('rg-' + st.verb, sl, Math.max(1200, ms)); if (st.verb === 'eat') setTimeout(() => float(sl, '😋', ''), ms * .6); break;
      }
      case 'brush': tprop(a[0] || '🪥', Math.max(1200, ms)); tmp('rg-brush', sl, Math.max(1200, ms)); float(sl, '🫧', 'bubbles', Math.max(1200, ms)); break;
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

  S.Regie = { dress, props, WEAR_SVG, parse, plan, check, state, step, actor, render, play, setup, FX, VERBS: [...PERSIST, ...SHORT], SCENE };
})(window.SPT = window.SPT || {});
