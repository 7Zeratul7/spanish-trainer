/* 🎬 Videoverhalen (#/verhaal/<id>): eigen getekende verhalen met de vaste personages en echte stemmen, zonder ondertitels,
   met vragen achteraf. Inhoud: content/videoverhalen.js (S.VERHALEN[taal]). Ze staan in 📺 Video's kijken, per niveau.
   Mark (2026-12-09): vragen waarvoor je «delen goed moet luisteren». Daarom heeft elke vraag een knop
   «Luister dit stukje nog eens» die precies de regels met het antwoord afspeelt, plus een tijdstip («rond 0:40»).
   Opslag: Store.state.kijk['<taal>:vv-<id>'] = { t, r, q: beste aantal goed, n: aantal vragen }.
   Ondertitels zijn er bewust niet; de tekst kun je pas lezen nadat je alle vragen hebt beantwoord. */
(function (S) {
  'use strict';
  const U = S.U, h = U && U.h;
  const st = () => S.Store.state;
  const ES = !!(S.course && S.course.ui === 'es');
  const L = (nl, es) => (ES ? es : nl);
  const target = () => (S.course && S.course.target) || 'es';
  const NS = 'vv';

  /* ---------- gegevens (zonder DOM, getest in tests/run.js) ---------- */
  function list(tl = target()) { return (S.VERHALEN && S.VERHALEN[tl]) || []; }
  function forLevel(lvl, tl = target()) { return list(tl).filter(x => x.lv.includes(lvl)); }
  function get(id, tl = target()) { return list(tl).find(x => x.id === id) || null; }
  const key = (v, tl = target()) => tl + ':vv-' + v.id;
  const kijk = () => st().kijk || (st().kijk = {});
  function result(v, tl) { const r = kijk()[key(v, tl)]; return r && typeof r === 'object' ? r : null; }
  /** Uitslag van de vragen bewaren: q = beste, l = laatste, x = hoe vaak gedaan, t = wanneer (v1.128.0: l en x erbij voor de Video van de dag). */
  function saveScore(v, good, n, tl) {
    const k = key(v, tl), cur = result(v, tl) || {};
    kijk()[k] = Object.assign({}, cur, { t: Date.now(), q: Math.max(cur.q || 0, good), n, l: good, x: (cur.x || 0) + 1 });
    S.Store.save();
    return kijk()[k];
  }
  /** Geschatte duur van een regel in ms (±14 tekens per seconde plus een korte pauze), voor «rond 0:40» vóór het afspelen. */
  const estMs = t => Math.round(String(t).length / 14 * 1000) + 500;
  /** Tijdstip (ms) waarop regel i begint: gemeten als je het verhaal hebt afgespeeld, anders geschat. */
  /** Duur van regel j: de echte lengte van de opname als we die kennen (content/mond-vv.js), anders geschat. */
  function lineMs(v, j) {
    const t = v.lines[j][1], env = S.MOND && S.Speech && S.Speech.clipKey && S.MOND[S.Speech.clipKey(t, NS)];
    return env ? env.length * 40 + 480 : estMs(t);
  }
  function startAt(v, i, measured) {
    if (measured && measured[i] != null) return measured[i];
    let ms = 0; for (let j = 0; j < i; j++) ms += lineMs(v, j);
    return ms;
  }
  const clock = ms => { const s = Math.round(ms / 1000); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
  /** Antwoorden in vaste, maar gehusselde volgorde (zelfde vraag = zelfde volgorde). Geeft [{t, ok}]. */
  const hash = str => { let seed = 0; for (const c of String(str)) seed = (seed * 31 + c.charCodeAt(0)) >>> 0; return seed; };
  function shuffle(arr, seed) {
    const o = arr.slice();
    for (let i = o.length - 1; i > 0; i--) { seed = (seed * 1103515245 + 12345) >>> 0; const j = seed % (i + 1); [o[i], o[j]] = [o[j], o[i]]; }
    return o;
  }
  function optionsOf(q, key) { return shuffle(((ES && q.oes) || q.o).map((t, i) => ({ t, ok: i === 0 })), hash(key)); }
  function options(v, qi) { return optionsOf(v.q[qi], v.id + qi); }

  /* ---------- vragen die meegroeien (Mark 2026-12-30) ----------
     Een verhaal komt terug (Video van de dag, unitpagina, 📺), maar dan met ándere vragen: eerst losse stukjes (q),
     daarna het hele verhaal (content/videoverhalen-q2.js) en «Welke zin hoorde je?», daarna een wisselende mix.
     Zo test de herhaling je oren, niet je geheugen voor de antwoorden van de vorige keer. */
  // «Welke zin hoorde je?»: één woord vervangen door een woord dat erop lijkt of het tegenovergestelde betekent,
  // precies de woorden die je bij luisteren makkelijk mist (getallen, wie, wanneer, waar).
  const PAIRS = [['dos', 'doce'], ['tres', 'trece'], ['cuatro', 'catorce'], ['cinco', 'quince'], ['seis', 'dieciséis'], ['siete', 'diecisiete'],
    ['diez', 'doce'], ['once', 'doce'], ['veinte', 'treinta'], ['treinta', 'cuarenta'], ['cuarenta', 'cincuenta'], ['sesenta', 'setenta'], ['ochenta', 'noventa'], ['cien', 'mil'],
    ['ocho', 'nueve'], ['lunes', 'martes'], ['jueves', 'viernes'], ['sábado', 'domingo'], ['enero', 'junio'], ['febrero', 'marzo'],
    ['hoy', 'ayer'], ['mañana', 'tarde'], ['noche', 'tarde'], ['antes', 'después'], ['siempre', 'nunca'], ['mucho', 'poco'],
    ['aquí', 'allí'], ['cerca', 'lejos'], ['derecha', 'izquierda'], ['encima', 'debajo'], ['delante', 'detrás'], ['arriba', 'abajo'],
    ['grande', 'pequeño'], ['caro', 'barato'], ['cara', 'barata'], ['frío', 'calor'], ['bien', 'mal'], ['con', 'sin'], ['blanco', 'negro'], ['blanca', 'negra'],
    ['rojo', 'verde'], ['roja', 'verde'], ['azul', 'amarillo'], ['amarilla', 'azul'], ['hermano', 'primo'], ['hermana', 'prima'], ['mamá', 'tía'], ['papá', 'tío'],
    ['tengo', 'tienes'], ['tiene', 'tienen'], ['quiero', 'quiere'], ['puedo', 'puede'], ['voy', 'vas'], ['va', 'van'], ['está', 'están'], ['es', 'era'],
    ['fue', 'fui'], ['hay', 'había'], ['compré', 'compro'], ['llegué', 'llego'], ['tomé', 'tomo'], ['me', 'te'], ['mi', 'tu'], ['mis', 'tus'], ['su', 'mi'],
    ['este', 'ese'], ['esta', 'esa'], ['primero', 'último'], ['primera', 'última'], ['nuevo', 'viejo'], ['nueva', 'vieja'], ['contento', 'cansado'], ['contenta', 'cansada']];
  const SWAP = new Map(); PAIRS.forEach(([a, b]) => { if (!SWAP.has(a)) SWAP.set(a, b); if (!SWAP.has(b)) SWAP.set(b, a); });
  /** Varianten van een zin met telkens één woord anders. */
  function variants(text) {
    const out = [], seen = new Set([text]);
    const re = /[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+/g; let m;
    while ((m = re.exec(text))) {
      const w = m[0], alt = SWAP.get(w.toLowerCase()); if (!alt) continue;
      const rep = w[0] === w[0].toUpperCase() && w[0] !== w[0].toLowerCase() ? alt[0].toUpperCase() + alt.slice(1) : alt;
      const t = text.slice(0, m.index) + rep + text.slice(m.index + w.length);
      if (!seen.has(t)) { seen.add(t); out.push(t); }
    }
    return out;
  }
  /** Automatische vragen «Welke zin hoorde je?» (alleen Spaans): n regels, gekozen met seed. */
  function zinQs(v, seed, n, tl = target()) {
    if (tl !== 'es') return [];
    const cand = v.lines.map(([who, t], i) => ({ i, t, vs: variants(t) })).filter(x => x.t.length >= 14 && x.t.length <= 110 && x.vs.length >= 2);
    return shuffle(cand, seed + 7).slice(0, n).sort((a, b) => a.i - b.i).map(x => {
      const vs = shuffle(x.vs, seed + x.i).slice(0, 2);
      return { kind: 'zin', q: 'Welke zin hoorde je? Luister naar het stukje en kies wat er precies gezegd wordt.', qes: '¿Qué frase oíste? Escucha la parte y elige lo que se dice exactamente.', o: [x.t, ...vs], at: [x.i, x.i] };
    });
  }
  const q2Of = (v, tl = target()) => ((S.VERHALEN_Q2 && S.VERHALEN_Q2[tl]) || {})[v.id] || [];
  /** De vragen voor ronde r (0 = eerste keer). Elk item: {q, o, at?, kind: 'deel' | 'heel' | 'zin'}. */
  function questionSet(v, r = 0, tl = target()) {
    const deel = v.q.map(q => Object.assign({ kind: 'deel' }, q)), heel = q2Of(v, tl).map(q => Object.assign({ kind: 'heel' }, q));
    if (!r) return deel;
    const pick = (arr, n, off) => arr.length <= n ? arr.slice() : Array.from({ length: n }, (_, k) => arr[(off + k) % arr.length]);
    let set;
    if (r === 1) set = [...zinQs(v, r, 2, tl), ...heel];
    else set = [...pick(deel, 2, r * 2), ...zinQs(v, r, 2, tl), ...pick(heel, 2, r)];
    if (set.length < 4) set = [...set, ...pick(deel.filter(q => !set.includes(q)), 4 - set.length, r)];
    return set;
  }
  /** Verhaal bij een unit (unitpagina): op het niveau van de unit, het minst gedane eerst, per unit een andere volgorde. */
  function forUnit(u, tl = target()) {
    const pool = forLevel(u.level, tl); if (!pool.length) return null;
    return pool.slice().sort((a, b) => roundOf(a, tl) - roundOf(b, tl) || hash(u.id + a.id) - hash(u.id + b.id))[0];
  }
  /** Ronde = hoe vaak je dit verhaal al hebt gedaan. */
  const roundOf = (v, tl) => { const res = result(v, tl); return res ? res.x || 1 : 0; };
  const ROUND = r => !r ? L('Eerste keer: vragen over losse stukjes', 'Primera vez: preguntas sobre partes')
    : r === 1 ? L('Ronde 2: nieuwe vragen, nu over het hele verhaal', 'Ronda 2: preguntas nuevas sobre toda la historia')
    : L('Ronde ' + (r + 1) + ': een nieuwe mix van vragen', 'Ronda ' + (r + 1) + ': una mezcla nueva de preguntas');
  const qText = (q, f) => (ES && q[f + 'es']) || q[f];
  /** Naam en stem van een spreker: per verhaal te overschrijven (names, voices), want de cast heeft Spaanse stemmen. */
  const nameOf = (v, who) => who === 'nar' ? L('Verteller', 'Narrador') : (v.names && v.names[who]) || (S.Cast.get(who) || { name: who }).name;
  function voiceOf(v, who) {
    if (who === 'nar') return { v: v.nv, pitch: 0, rate: 0 };
    const o = v.voices && v.voices[who];
    if (o) return typeof o === 'string' ? { v: o, pitch: 0, rate: 0 } : Object.assign({ pitch: 0, rate: 0 }, o);
    const c = S.Cast && S.Cast.get(who); return c && c.voice;
  }

  /* ---------- achtergronden (320×180) ---------- */
  const sky = (a, b) => `<defs><linearGradient id="vvsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="320" height="180" fill="url(#vvsky)"/>`;
  const BG = {
    mercado: () => sky('#ffd9a8', '#ffeccf') +
      `<rect y="128" width="320" height="52" fill="#d9a066"/>` +
      [0, 1, 2, 3].map(i => { const x = 8 + i * 80, c = ['#e8344e', '#2fa79a', '#f28c1b', '#9a6ad8'][i];
        return `<rect x="${x}" y="70" width="70" height="62" fill="#a8693c"/><path d="M${x - 4} 70L${x + 4} 48H${x + 66}L${x + 74} 70Z" fill="${c}"/>` +
          `<path d="M${x - 4} 70h78" stroke="#fff" stroke-width="3" stroke-dasharray="8 8"/>` +
          [0, 1, 2, 3, 4].map(k => `<circle cx="${x + 9 + k * 13}" cy="${86 + (k % 2) * 4}" r="6" fill="${['#ffb703', '#e63946', '#2a9d8f', '#f4a261', '#90be6d'][(k + i) % 5]}"/>`).join(''); }).join('') +
      `<path d="M0 40Q40 30 80 40T160 40T240 40T320 40" stroke="#e8344e" stroke-width="2" fill="none"/>` +
      [20, 60, 100, 140, 180, 220, 260, 300].map((x, i) => `<path d="M${x - 8} ${39 + (i % 2)}h16l-3 12h-10Z" fill="${['#f0789f', '#ffd23f', '#3a78d6', '#3a9d5d'][i % 4]}"/>`).join(''),
    casa: () => sky('#fff3e2', '#fde6cf') +
      `<rect y="132" width="320" height="48" fill="#c98b5a"/><path d="M0 132h320" stroke="#a8693c" stroke-width="3"/>` +
      `<rect x="30" y="34" width="70" height="56" rx="4" fill="#bde3f4" stroke="#fff" stroke-width="5"/><path d="M65 34v56M30 62h70" stroke="#fff" stroke-width="4"/>` +
      `<rect x="130" y="40" width="34" height="26" fill="#f0789f" stroke="#7a4a2c" stroke-width="3"/><rect x="172" y="46" width="26" height="20" fill="#3a9d5d" stroke="#7a4a2c" stroke-width="3"/>` +
      `<rect x="214" y="96" width="92" height="36" rx="10" fill="#2fa79a"/><rect x="220" y="80" width="80" height="24" rx="10" fill="#3dbdb0"/><rect x="226" y="128" width="8" height="8" fill="#7a4a2c"/><rect x="286" y="128" width="8" height="8" fill="#7a4a2c"/>` +
      `<path d="M14 132V96h20v36" fill="#7a4a2c"/><circle cx="24" cy="88" r="13" fill="#3a9d5d"/>`,
    calle: () => sky('#cfe8ff', '#eef6ff') +
      `<rect y="140" width="320" height="40" fill="#9aa0a8"/><rect y="132" width="320" height="10" fill="#c7ccd2"/>` +
      [[0, 60, '#e9c46a'], [62, 44, '#f4a261'], [108, 70, '#e76f51'], [180, 54, '#8ab17d'], [236, 84, '#d4a5a5']].map(([x, w, c], i) => {
        const top = 40 + (i % 3) * 14; let win = '';
        for (let y = top + 12; y < 120; y += 24) for (let k = x + 8; k < x + w - 10; k += 18) win += `<rect x="${k}" y="${y}" width="10" height="14" fill="#fff8e7" stroke="#6b4f3a" stroke-width="1.5"/>`;
        return `<rect x="${x}" y="${top}" width="${w}" height="${132 - top}" fill="${c}"/><rect x="${x}" y="${top}" width="${w}" height="6" fill="#00000022"/>${win}`; }).join('') +
      `<path d="M0 160h320" stroke="#fff" stroke-width="3" stroke-dasharray="18 14"/><path d="M200 30Q240 10 290 22" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".8"/>`,
    salar: () => sky('#f9b98a', '#fde2c8') +
      `<circle cx="250" cy="96" r="22" fill="#ffe08a"/>` +
      `<path d="M0 100L40 78 70 92 110 70 150 96 200 84 240 98 280 80 320 96V112H0Z" fill="#9b7fb0"/>` +
      `<rect y="110" width="320" height="70" fill="#f3f1f7"/><path d="M0 110L40 132 70 118 110 140 150 114 200 126 240 112 280 130 320 114V110Z" fill="#9b7fb0" opacity=".25"/>` +
      `<circle cx="250" cy="124" r="20" fill="#ffe08a" opacity=".35"/>` +
      [[20, 150], [90, 166], [170, 150], [260, 168], [300, 146]].map(([x, y]) => `<path d="M${x - 14} ${y}l14 -6 14 6 -14 6Z" fill="none" stroke="#d8d2e2" stroke-width="1.5"/>`).join(''),
    cafe: () => sky('#fff1e0', '#ffe4c4') +
      `<rect y="124" width="320" height="56" fill="#b5835a"/><path d="M0 124h320" stroke="#8a5a3c" stroke-width="3"/>` +
      `<rect x="18" y="26" width="96" height="62" rx="6" fill="#bfe3f7" stroke="#fff" stroke-width="5"/><path d="M66 26v62" stroke="#fff" stroke-width="4"/>` +
      `<rect x="136" y="22" width="78" height="50" rx="4" fill="#2d3a33"/><path d="M146 36h40M146 46h52M146 56h34" stroke="#f4f1e8" stroke-width="3" stroke-linecap="round"/>` +
      `<rect x="228" y="86" width="92" height="40" fill="#e8344e"/><rect x="224" y="80" width="96" height="8" rx="3" fill="#f4f1e8"/>` +
      `<circle cx="252" cy="72" r="8" fill="#fff"/><path d="M246 66h12" stroke="#c9483b" stroke-width="3"/><rect x="276" y="62" width="10" height="18" rx="2" fill="#ffd23f"/>` +
      `<path d="M30 14h100" stroke="#8a5a3c" stroke-width="2"/>` + [44, 80, 116].map(x => `<path d="M${x} 14v8" stroke="#8a5a3c" stroke-width="2"/><circle cx="${x}" cy="24" r="4" fill="#ffd23f"/>`).join(''),
    oficina: () => sky('#eef1f6', '#e2e7ef') +
      `<rect y="128" width="320" height="52" fill="#b9c0cc"/>` +
      `<rect x="20" y="24" width="110" height="70" fill="#9fd3f0" stroke="#fff" stroke-width="5"/><path d="M20 70Q75 56 130 70V94H20Z" fill="#3a78d6" opacity=".7"/><circle cx="104" cy="44" r="9" fill="#ffd23f"/>` +
      `<rect x="96" y="100" width="128" height="10" rx="3" fill="#7a4a2c"/><rect x="104" y="110" width="8" height="26" fill="#7a4a2c"/><rect x="208" y="110" width="8" height="26" fill="#7a4a2c"/>` +
      `<rect x="146" y="84" width="30" height="18" rx="2" fill="#3a3a46"/><rect x="186" y="92" width="22" height="8" fill="#fff"/>` +
      `<rect x="250" y="30" width="44" height="56" fill="#fff" stroke="#c7ccd2" stroke-width="3"/><path d="M258 44h28M258 54h28M258 64h18" stroke="#9aa0a8" stroke-width="3"/>` +
      `<path d="M290 128V100h16v28" fill="#7a4a2c"/><circle cx="298" cy="92" r="14" fill="#3a9d5d"/>`,
    finca: () => sky('#bfe3f7', '#e9f6ff') +
      `<path d="M0 90Q60 40 130 70T260 56T320 70V180H0Z" fill="#5c9e5a"/><path d="M0 120Q80 90 160 112T320 104V180H0Z" fill="#3f7f45"/>` +
      [30, 70, 110, 150, 190, 230, 270, 310].map((x, i) => `<g><circle cx="${x}" cy="${118 + (i % 2) * 8}" r="13" fill="#2c6b37"/>${[0, 1, 2].map(k => `<circle cx="${x - 5 + k * 5}" cy="${118 + (i % 2) * 8 + (k % 2 ? 4 : -2)}" r="2.6" fill="#c1121f"/>`).join('')}</g>`).join('') +
      `<path d="M210 150h90v-30l-45 -22 -45 22Z" fill="#f4e1c1"/><path d="M204 122l51 -28 51 28" fill="none" stroke="#c1440e" stroke-width="7" stroke-linejoin="round"/><rect x="246" y="130" width="16" height="20" fill="#7a4a2c"/>` +
      `<path d="M30 30q20 -12 40 0" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".85"/>`,
    playa: () => sky('#8fd3f4', '#dff4ff') +
      `<circle cx="270" cy="34" r="16" fill="#ffd23f"/><path d="M40 28q16 -10 32 0M110 20q12 -8 24 0" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".85"/>` +
      `<rect y="92" width="320" height="40" fill="#2fa7c9"/><path d="M0 100q20 -6 40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0" stroke="#bfeaf7" stroke-width="3" fill="none"/>` +
      `<path d="M228 92l18 -12h30l-4 12Z" fill="#e8344e"/><path d="M252 80v-20l14 16" fill="#fff"/>` +
      `<path d="M0 124q80 -10 160 0t160 0V180H0Z" fill="#f6dca6"/><path d="M0 134q60 -6 120 0" stroke="#fff" stroke-width="3" fill="none" opacity=".7"/>` +
      `<path d="M38 170q-4 -46 10 -78" stroke="#8a5a3c" stroke-width="7" fill="none" stroke-linecap="round"/>` +
      [[-34, -6], [-20, -24], [6, -26], [24, -8], [-6, -32]].map(([dx, dy]) => `<path d="M48 92q${dx / 2} ${dy - 6} ${dx} ${dy}" stroke="#2c8a4a" stroke-width="8" fill="none" stroke-linecap="round"/>`).join('') +
      `<circle cx="44" cy="96" r="4" fill="#6b4f3a"/><circle cx="52" cy="98" r="4" fill="#6b4f3a"/>` +
      `<path d="M150 150l40 -34" stroke="#7a4a2c" stroke-width="3"/><path d="M152 118q38 -26 76 0Z" fill="#f28c1b"/><path d="M171 118q19 -26 38 0" fill="#ffd23f"/>` +
      `<rect x="200" y="148" width="40" height="10" rx="3" fill="#3a78d6"/>`,
    parque: () => sky('#cdeafc', '#f1f9ff') +
      `<rect y="100" width="320" height="30" fill="#5aa9d6"/><path d="M0 108q30 -5 60 0t60 0t60 0t60 0t60 0t60 0" stroke="#d8f0fb" stroke-width="2.5" fill="none"/>` +
      `<path d="M250 100l30 -22 30 22Z" fill="#c7ccd2"/><rect x="276" y="60" width="8" height="40" fill="#f4f1e8"/><circle cx="280" cy="58" r="5" fill="#ffd23f"/>` +
      `<rect y="128" width="320" height="52" fill="#d8c7a6"/><rect y="126" width="320" height="6" fill="#efe6d2"/>` +
      `<path d="M0 132h320" stroke="#b9a684" stroke-width="2"/>` +
      [[40, 70], [120, 60], [200, 74]].map(([x, top]) => `<rect x="${x - 3}" y="${top}" width="6" height="58" fill="#7a4a2c"/><circle cx="${x}" cy="${top}" r="18" fill="#3f8f4a"/><circle cx="${x - 12}" cy="${top + 8}" r="12" fill="#4fa95a"/><circle cx="${x + 12}" cy="${top + 6}" r="12" fill="#357a3f"/>`).join('') +
      `<rect x="70" y="144" width="54" height="6" rx="2" fill="#8a5a3c"/><rect x="74" y="150" width="4" height="12" fill="#5a3a24"/><rect x="116" y="150" width="4" height="12" fill="#5a3a24"/><rect x="70" y="134" width="54" height="5" rx="2" fill="#8a5a3c"/>` +
      `<path d="M260 170v-34" stroke="#3a3a46" stroke-width="3"/><circle cx="260" cy="134" r="6" fill="#fff8c8" stroke="#3a3a46" stroke-width="2"/>`
  };
  const bgSvg = name => `<svg class="vv-bg" viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${(BG[name] || BG.casa)()}</svg>`;

  /* ---------- regie (zonder DOM, getest in tests/run.js) ----------
     Mark (2026-12-30): «twee stilstaande personages waar de monden een beetje klapperen, dat kan veel en veel beter».
     Daarom regisseert de app nu elk verhaal als een tekenfilm: een camera die knipt en inzoomt op wie praat, personages
     die binnenlopen, naar elkaar kijken, gebaren maken en op de zin reageren, en monden die op het echte geluid bewegen. */
  /** Hoe een zin klinkt: lachen, schrikken, uitroep, vraag of nadenken. Bepaalt hoe het personage beweegt. */
  function mood(text) {
    const t = String(text).toLowerCase();
    if (/\b(ja|je|ji|ha|he|hi)[ -]?(ja|je|ji|ha|he|hi)\b|jajaja|hahaha|kkk/.test(t)) return 'laugh';
    if (/¡\s*(ay,? no|no|uy,? no|híjole|dios mío|caramba|qué susto|socorro|auxilio)\b|\b(oh,? no|oh nein|oh non|o nee|eyvah|oh my god)\b/.test(t)) return 'shock';
    if (/[¡!]/.test(t)) return 'excl';
    if (/[¿?]/.test(t)) return 'ask';
    if (/…|\.\.\./.test(t)) return 'think';
    return '';
  }
  /** Het camerashot per regel: wide (verteller), two (iedereen, iets dichterbij), close (wie praat), xclose (grote emotie).
     cut = harde knip zoals shot–tegenshot in een film; anders zwenkt de camera rustig. */
  function shots(v, tl = target()) {
    const out = []; let n = 0;
    v.lines.forEach(([who, text], i) => {
      // de verteller vertelt wat iemand doet: dan kijkt de camera naar wie het doet (js/regie.js)
      const doer = who === 'nar' && S.Regie ? S.Regie.actor(v, tl, i) : null;
      if (doer) { const last = out[i - 1]; out.push({ who, focus: doer, k: 'close', mood: '', cut: !!(last && (last.focus || last.who) !== doer && last.k !== 'wide') }); return; }
      const prev = i ? v.lines[i - 1][0] : null, m = who === 'nar' ? '' : mood(text);
      let k;
      if (who === 'nar') k = 'wide';
      else if (prev == null || prev === 'nar' || !v.lines.slice(0, i).some(l => l[0] === who)) k = 'two';
      else if (m === 'shock' || m === 'laugh') k = 'xclose';
      else k = ++n % 5 === 0 ? 'two' : 'close';
      const last = out[i - 1];
      out.push({ who, k, mood: m, cut: !!(last && last.who !== who && last.k !== 'wide' && k !== 'wide' && (k !== 'two' || last.k !== 'two')) });
    });
    return out;
  }
  const END = { es: '¡Fin!', en: 'The End', fr: 'Fin', de: 'Ende', tr: 'Son', nl: 'Einde' };

  /* ---------- toneel ---------- */
  // levende achtergrond: wolken, vogels, golven, stoom… (bovenop de tekening van BG)
  const cloud = (y, s, dur, delay) => `<g class="amb-drift" style="animation-duration:${dur}s;animation-delay:-${delay}s"><g transform="translate(0 ${y}) scale(${s})"><path d="M0 14q2 -12 14 -10q6 -10 18 -4q12 -4 14 8q8 2 6 8H2q-6 0 -2 -2Z" fill="#fff" opacity=".9"/></g></g>`;
  const birds = (y, dur, delay) => `<g class="amb-fly" style="animation-duration:${dur}s;animation-delay:-${delay}s"><g transform="translate(0 ${y})" fill="none" stroke="#3a3a46" stroke-width="1.4" stroke-linecap="round"><path class="amb-flap" d="M0 0q4 -4 8 0q4 -4 8 0"/><path class="amb-flap" style="animation-delay:-.2s" d="M14 8q3 -3 6 0q3 -3 6 0"/></g></g>`;
  const steam = (x, y) => [0, 1, 2].map(k => `<path class="amb-steam" style="animation-delay:-${k * .9}s" d="M${x + k * 5} ${y}q-4 -6 0 -12q4 -6 0 -12" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/>`).join('');
  const AMB = {
    mercado: () => cloud(6, .6, 70, 10) + birds(22, 26, 8),
    casa: () => `<path class="amb-ray" d="M30 34L0 132H60L100 34Z" fill="#fff6c8"/>` + steam(250, 78),
    calle: () => cloud(8, .7, 80, 30) + cloud(26, .45, 60, 5) + birds(14, 22, 14),
    salar: () => cloud(30, .5, 90, 40) + `<circle class="amb-glow" cx="250" cy="96" r="30" fill="#ffe08a" opacity=".25"/>` + birds(50, 30, 4),
    cafe: () => steam(250, 62) + steam(281, 58),
    oficina: () => cloud(30, .4, 70, 20) + `<g class="amb-sway" style="transform-origin:298px 128px"><circle cx="292" cy="88" r="7" fill="#4fa95a"/><circle cx="305" cy="90" r="6" fill="#357a3f"/></g>`,
    finca: () => cloud(14, .6, 75, 50) + cloud(40, .4, 55, 10) + birds(30, 24, 18) + steam(240, 96),
    playa: () => cloud(40, .5, 85, 25) + birds(30, 20, 3) +
      `<path class="amb-wave" d="M-40 104q20 -6 40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0" stroke="#e6f7fd" stroke-width="2.5" fill="none" opacity=".8"/>` +
      `<g class="amb-sail"><g class="amb-bob"><path d="M0 92l7 -5h12l-2 5Z" fill="#3a78d6"/><path d="M10 87v-9l6 7" fill="#fff"/></g></g>` +
      [60, 120, 180].map((x, i) => `<circle class="amb-spark" style="animation-delay:-${i * .7}s" cx="${x}" cy="${112 + (i % 2) * 6}" r="1.6" fill="#fff"/>`).join(''),
    parque: () => cloud(10, .6, 80, 12) + birds(24, 25, 9) +
      [50, 130, 210].map((x, i) => `<path class="amb-leaf" style="animation-delay:-${i * 2.3}s;--x:${x}px" d="M0 0q4 -4 8 0q-4 4 -8 0Z" fill="${['#4fa95a', '#e9c46a', '#f28c1b'][i]}"/>`).join('')
  };
  const ambSvg = name => `<svg class="vv-amb" viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${(AMB[name] || (() => ''))()}</svg>`;
  function stage(v) {
    const el = h('div', { class: 'vv-stage' });
    const bgL = h('div', { class: 'vv-layer vv-bgl' }), castL = h('div', { class: 'vv-layer vv-castl' });
    bgL.innerHTML = bgSvg(v.bg) + ambSvg(v.bg);
    const row = h('div', { class: 'vv-cast n' + v.cast.length });
    const actors = {}, slots = {};
    v.cast.forEach((id, i) => {
      const a = S.Cast.avatar(id, 120, 'vv-actor', { full: true });
      // niet iedereen knippert en ademt tegelijk
      const eyes = a.querySelector('.c-eyes'); if (eyes) eyes.style.animationDelay = -(i * 2.3 + 1) + 's';
      const sv = a.querySelector('svg'); if (sv) sv.style.animationDelay = -(i * 1.3) + 's';
      const slot = h('div', { class: 'vv-slot', 'data-side': i < v.cast.length / 2 ? 'l' : 'r' }, h('span', { class: 'vv-bubble', 'aria-hidden': 'true' }, h('i'), h('i'), h('i')), a);
      actors[id] = a; slots[id] = slot; row.append(slot);
    });
    castL.append(row);
    const nar = h('div', { class: 'vv-nar', 'aria-hidden': 'true' }, '📖');
    const card = h('div', { class: 'vv-card' }, h('span', { class: 'vv-card-play', 'aria-hidden': 'true' }, '▶'), h('b', { class: 'vv-card-t', lang: target() }, v.t), h('span', { class: 'vv-card-p' }, v.place));
    const fin = h('div', { class: 'vv-card vv-fin', hidden: true }, h('b', { class: 'vv-card-t' }, END[target()] || 'Fin'));
    el.append(bgL, castL, h('div', { class: 'vv-vignet', 'aria-hidden': 'true' }), nar, card, fin);
    const sg = { el, actors, slots, row, bgL, castL, nar, card, fin, bg0: v.bg };
    if (S.Regie) S.Regie.setup(sg);
    return sg;
  }
  /** Camera: zoom en positie voor een shot, met parallax (de achtergrond beweegt minder dan de personages). */
  const ZOOM = { wide: 1, drift: 1.08, two: 1.12, close: 1.42, xclose: 1.62 };
  function aim(sg, shot, instant) {
    const W = sg.el.clientWidth, H = sg.el.clientHeight; if (!W || !H) return;
    const z = ZOOM[shot.k] || 1, ids = Object.keys(sg.slots);
    const box = id => { const s = sg.slots[id], a = sg.actors[id]; return { cx: sg.row.offsetLeft + s.offsetLeft + s.offsetWidth / 2, top: sg.row.offsetTop + s.offsetTop + a.offsetTop, hgt: a.offsetHeight }; };
    let fx = W / 2, fy = H / 2, X = W / 2, Y = H / 2;
    const fw = shot.focus || shot.who, me = fw && sg.slots[fw] ? box(fw) : null;
    if (me && shot.k !== 'wide') {
      const others = ids.filter(id => id !== fw).map(box), ox = others.length ? others.reduce((t, b) => t + b.cx, 0) / others.length : W / 2;
      if (shot.k === 'two') { fx = W / 2 + (me.cx - W / 2) * .35; X = W / 2; fy = Y = H * .62; }
      else { fx = me.cx; X = W * (.5 - .09 * Math.sign(ox - me.cx)); fy = me.top + me.hgt * .3; Y = H * .44; } // kijkruimte naar de ander toe
    }
    const headTop = me ? me.top - me.hgt * .1 : 0; // ruimte voor oren, hoedjes en zwevende tekens boven het hoofd
    const put = (layer, zz) => {
      const tx = Math.min(0, Math.max(W - W * zz, X - fx * zz));
      let ty = Math.min(0, Math.max(H - H * zz, Y - fy * zz));
      if (me && layer === sg.castL) ty = Math.min(0, Math.max(H - H * zz, Math.max(ty, H * .02 - headTop * zz)));
      if (instant) layer.style.transition = 'none';
      layer.style.transform = `translate(${tx.toFixed(1)}px, ${ty.toFixed(1)}px) scale(${zz.toFixed(3)})`;
      if (instant) { void layer.offsetWidth; layer.style.transition = ''; }
    };
    put(sg.castL, z); put(sg.bgL, 1 + (z - 1) * .55);
  }
  /** Mond op het echte geluid: content/mond-vv.js (tools/mond-make.py) zegt per 40 ms hoe ver de mond open is. */
  function loadMond() {
    if (S.MOND || loadMond.p || typeof document === 'undefined') return;
    loadMond.p = true;
    const sc = document.createElement('script'); sc.src = 'content/mond-vv.js' + (self.SPT_VERSION ? '?v=' + self.SPT_VERSION.number : ''); sc.async = true; document.head.append(sc);
  }
  /** «✓ Beste uitslag: 5 van 6 goed · laatst 4 · 2× gedaan · 12 dec» */
  const MON = ['jan', 'feb', 'mrt', 'apr', 'mei', 'jun', 'jul', 'aug', 'sep', 'okt', 'nov', 'dec'];
  const MES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
  const dateTxt = t => { const d = new Date(t); return d.getDate() + ' ' + (ES ? MES : MON)[d.getMonth()]; };
  function scoreText(r) {
    let s = L('✓ Beste uitslag: ' + r.q + ' van ' + r.n + ' goed', '✓ Mejor resultado: ' + r.q + ' de ' + r.n);
    if (r.x > 1 && r.l != null && r.l !== r.q) s += L(' · laatst ' + r.l, ' · última vez ' + r.l);
    if (r.x > 1) s += ' · ' + r.x + L('× gedaan', ' veces');
    if (r.t) s += ' · ' + dateTxt(r.t);
    return s;
  }
  /** Kaartje voor de lijst in 📺 Video's kijken. */
  function card(v, tl = target()) {
    const r = result(v, tl);
    const thumb = h('span', { class: 'vv-thumb' });
    thumb.innerHTML = bgSvg(v.bg);
    const row = h('span', { class: 'vv-cast n' + v.cast.length });
    v.cast.forEach(id => row.append(S.Cast.avatar(id, 70, 'vv-actor', { full: true })));
    thumb.append(row, h('span', { class: 'kk-play', 'aria-hidden': 'true' }, '▶'), h('span', { class: 'vv-badge' }, L('🎬 Verhaal met vragen', '🎬 Historia con preguntas')));
    const go = () => { location.hash = '#/verhaal/' + v.id; };
    return h('article', { class: 'card kk-item vv-item' + (r ? ' seen' : '') },
      h('button', { class: 'kk-media vv-media', type: 'button', 'aria-label': L('Bekijk het verhaal: ', 'Ver la historia: ') + v.t, onclick: go }, thumb),
      h('div', { class: 'kk-body' },
        h('b', { class: 'kk-name', lang: tl }, v.t),
        h('div', { class: 'kk-meta small muted' }, v.place, ' · ', h('span', { class: 'kk-lv' }, v.lv.length > 1 ? v.lv[0] + '–' + v.lv[v.lv.length - 1] : v.lv[0]),
          ' · ', ES ? v.q.length + ' preguntas' : v.q.length + ' vragen', r ? ' · ' + L('🔄 nieuwe vragen', '🔄 preguntas nuevas') : ''),
        h('p', { class: 'kk-txt' }, (ES && v.es) || v.nl),
        r ? h('p', { class: 'small vv-score' }, scoreText(r)) : null,
        h('button', { class: 'btn small primary', type: 'button', onclick: go }, r ? L('▶ Opnieuw, met nieuwe vragen', '▶ Otra vez, con preguntas nuevas') : L('▶ Kijken en vragen beantwoorden', '▶ Ver y responder'))));
  }

  function page(arg) {
    const tl = target(), v = get(arg, tl);
    const wrap = h('div', { class: 'page kk-page vv-page' });
    const back = h('a', { class: 'back', href: '#/kijken', onclick: e => { if (history.length > 1) { e.preventDefault(); history.back(); } } }, L('← Terug', '← Volver'));
    if (!v) { wrap.append(back, h('div', { class: 'card' }, h('p', null, L('Dit verhaal bestaat niet (meer).', 'Esta historia no existe.')))); return wrap; }
    const sg = stage(v), plan = shots(v, tl);
    const rplan = S.Regie ? S.Regie.plan(v, tl) : v.lines.map(() => []);
    const bgFn = name => bgSvg(name) + ambSvg(name);
    let rs = S.Regie ? S.Regie.state(v, tl, 0) : null;
    /** Toestand van het toneel op regel i (na spoelen naar een stukje of opnieuw beginnen). */
    const resetTo = i => { if (!S.Regie) return; rs = S.Regie.state(v, tl, i); S.Regie.render(sg, rs, v, bgFn); };
    /** Handelingen van regel i, verdeeld over de duur van de zin. */
    function act(i, my) {
      if (!S.Regie) return;
      const groups = rplan[i]; if (!groups.length) return;
      const dur = lineMs(v, i) - 400, slice = dur * .9 / groups.length;
      groups.forEach((g, k) => setTimeout(() => { if (my !== token) return; g.forEach(st => S.Regie.play(sg, rs, st, slice, v, bgFn)); }, 120 + k * slice));
    }
    loadMond();
    const bar = h('div', { class: 'vv-bar', role: 'progressbar', 'aria-valuemin': '0', 'aria-valuemax': String(v.lines.length) });
    const segs = v.lines.map((ln, i) => { const s = h('button', { class: 'vv-seg', type: 'button', 'aria-label': L('Vanaf stukje ', 'Desde la parte ') + (i + 1), onclick: () => run(i, v.lines.length - 1) }); s.style.flex = String(estMs(ln[1])); bar.append(s); return s; });
    const time = h('span', { class: 'vv-time small muted' }, '0:00 / ±' + clock(startAt(v, v.lines.length)));
    const playBtn = h('button', { class: 'btn primary vv-play', type: 'button' }, L('▶ Afspelen', '▶ Reproducir'));
    const restart = h('button', { class: 'btn ghost small vv-restart', type: 'button', onclick: () => run(0, v.lines.length - 1) }, L('⏮ Vanaf het begin', '⏮ Desde el inicio'));
    const measured = [];
    let token = 0, at = 0, playing = false, t0 = 0, shot = { k: 'wide' }, raf = 0, lipEl = null, entered = false, drift = 0;
    const wait = ms => new Promise(r => setTimeout(r, ms));
    const MOODS = ['m-laugh', 'm-shock', 'm-excl', 'm-ask', 'm-think', 'r-laugh', 'r-shock', 'speaking', 'look-l', 'look-r', 'bye'];
    const lipStop = () => { cancelAnimationFrame(raf); if (lipEl) { lipEl.classList.remove('lip'); lipEl.style.removeProperty('--mo'); } lipEl = null; };
    /** Mond precies zo ver open als het geluid op dit moment (zonder gegevens: het gewone klapperen). */
    function lipStart(actor, text) {
      const k = S.Speech.clipKey(text, NS), env = S.MOND && S.MOND[k];
      if (!actor || !env || !S.Speech.hasClip(text, NS) || typeof requestAnimationFrame !== 'function') return;
      lipEl = actor; actor.classList.add('lip');
      const tick = () => {
        const el = S.Speech.el; let o = 0;
        if (el && !el.paused && String(el.src).includes(k)) { const f = (el.currentTime + .05) * 25, i = Math.floor(f), w = f - i; o = (((+env[i] || 0) * (1 - w)) + ((+env[i + 1] || 0) * w)) / 9; }
        actor.style.setProperty('--mo', o.toFixed(2));
        raf = requestAnimationFrame(tick);
      };
      tick();
    }
    const clean = () => { lipStop(); Object.values(sg.slots).forEach(sl => sl.classList.remove(...MOODS)); Object.values(sg.actors).forEach(a => a.classList.remove('talking')); sg.nar.classList.remove('on'); sg.el.classList.remove('nar-on', 'slow'); clearTimeout(drift); };
    const stop = () => { token++; playing = false; try { S.Speech.stop(); } catch (e) { /* */ } clean(); sg.el.classList.remove('speaking'); paintBtn(); };
    const paintBtn = () => { playBtn.textContent = playing ? L('⏸ Pauze', '⏸ Pausa') : at > 0 && at < v.lines.length ? L('▶ Verder', '▶ Seguir') : L('▶ Afspelen', '▶ Reproducir'); };
    const paintBar = (cur, from, to) => segs.forEach((s, i) => { s.classList.toggle('done', i < cur); s.classList.toggle('cur', i === cur); s.classList.toggle('part', from != null && i >= from && i <= to); });
    const voiceOpt = who => ({ clipNs: NS, lang: tl });
    /** Regie van één regel: camera, wie kijkt naar wie, hoe de spreker en de luisteraars reageren. */
    function direct(i) {
      const p = plan[i], who = p.who, me = sg.slots[who];
      clean();
      shot = p;
      const away = id => id && sg.slots[id] && sg.slots[id].classList.contains('rg-out'); // wie (nog) niet op het toneel staat, bijv. aan de telefoon
      if (away(p.focus || p.who)) { const seen = v.cast.find(id => !away(id)); shot = { k: seen ? 'close' : 'wide', who: seen || null }; }
      aim(sg, shot, p.cut);
      if (!me && p.focus) { sg.nar.classList.add('on'); return; } // verteller vertelt wat iemand doet: camera op die persoon
      if (!me) { // verteller: rustig, langzaam inzoomen zoals in een documentaire
        sg.nar.classList.add('on'); sg.el.classList.add('nar-on');
        const my = token; drift = setTimeout(() => { if (my !== token || shot !== p) return; sg.el.classList.add('slow'); aim(sg, { k: 'drift', who: null }); }, 1050);
        return;
      }
      const ids = Object.keys(sg.slots), pos = id => ids.indexOf(id);
      me.classList.add('speaking'); if (p.mood) me.classList.add('m-' + p.mood);
      // de spreker kijkt naar wie het dichtst bij staat, de anderen kijken naar de spreker
      const near = ids.filter(id => id !== who).sort((x, y) => Math.abs(pos(x) - pos(who)) - Math.abs(pos(y) - pos(who)))[0];
      if (near) me.classList.add(pos(near) < pos(who) ? 'look-l' : 'look-r');
      ids.filter(id => id !== who).forEach(id => {
        const sl = sg.slots[id]; sl.classList.add(pos(who) < pos(id) ? 'look-l' : 'look-r');
        if (p.mood === 'laugh' || p.mood === 'shock') sl.classList.add('r-' + p.mood);
      });
    }
    /** Begin van de film: titel weg, de personages lopen het beeld in (de verteller mag al beginnen). */
    async function enter(my, first) {
      entered = true;
      const all = Object.values(sg.slots);
      all.forEach(sl => { sl.style.transition = 'none'; sl.classList.add('off'); void sl.offsetWidth; sl.style.transition = ''; });
      sg.card.classList.add('gone'); sg.fin.hidden = true;
      aim(sg, { k: 'wide' }, true);
      await wait(350); if (my !== token) return;
      all.forEach((sl, i) => setTimeout(() => { sl.classList.add('walking'); sl.classList.remove('off'); }, i * 220));
      const done = wait(1500 + all.length * 220).then(() => all.forEach(sl => sl.classList.remove('walking')));
      if (first !== 'nar') await done;
    }
    async function ending(my) {
      Object.values(sg.slots).forEach(sl => sl.classList.add('bye'));
      aim(sg, { k: 'two', who: v.cast[0] });
      await wait(900); if (my !== token) return;
      sg.fin.hidden = false;
      await wait(1600);
      Object.values(sg.slots).forEach(sl => sl.classList.remove('bye'));
    }
    /** Speel de regels from..to af. Vanaf het begin tot het eind = «hele verhaal»: dan meten we de tijdstippen. */
    async function run(from, to, onDone) {
      stop(); const my = ++token; playing = true; paintBtn();
      try { S.Speech.unlock(); } catch (e) { /* */ }
      const whole = to === v.lines.length - 1;
      sg.fin.hidden = true;
      resetTo(from);
      if (from === 0 && whole) { await enter(my, v.lines[0][0]); if (my !== token) return; t0 = Date.now(); }
      else if (!entered) { entered = true; sg.card.classList.add('gone'); }
      sg.el.classList.add('speaking');
      for (let i = from; i <= to; i++) {
        if (my !== token) return;
        at = i; paintBar(i, whole ? null : from, to);
        const est = startAt(v, i, measured);
        if (whole && t0 && from === 0) measured[i] = Date.now() - t0;
        const cur = measured[i] != null ? measured[i] : est; time.textContent = clock(cur) + ' / ±' + clock(Math.max(cur + lineMs(v, i), startAt(v, v.lines.length, measured)));
        const [who, text] = v.lines[i];
        const a = sg.actors[who];
        direct(i);
        if (plan[i].cut || i === from) await wait(120); // even het nieuwe shot laten zien voor de eerste klank
        act(i, my);
        if (a) { a.classList.add('talking'); lipStart(a, text); }
        await S.Speech.say(text, voiceOpt(who)).catch(() => { /* */ });
        lipStop();
        if (a) a.classList.remove('talking'); else sg.nar.classList.remove('on');
        if (my !== token) return;
        await wait(plan[i + 1] && plan[i + 1].who !== who ? 420 : 300);
      }
      if (my !== token) return;
      clean(); sg.el.classList.remove('speaking');
      if (whole && from === 0 && t0) { measured[v.lines.length] = Date.now() - t0; stamps.forEach(f => f()); }
      if (whole) await ending(my);
      if (my !== token) return;
      playing = false; at = to + 1; paintBar(whole ? v.lines.length : -1); paintBtn();
      time.textContent = clock(startAt(v, Math.min(at, v.lines.length), measured)) + ' / ' + clock(startAt(v, v.lines.length, measured));
      if (onDone) onDone();
      else if (whole) { qs.hidden = false; qs.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    }
    playBtn.onclick = () => { if (playing) { stop(); return; } run(at >= v.lines.length ? 0 : at, v.lines.length - 1); };
    sg.card.onclick = sg.fin.onclick = () => { if (!playing) run(0, v.lines.length - 1); };
    const onResize = () => aim(sg, shot, true);
    if (typeof window !== 'undefined') window.addEventListener('resize', onResize);

    /* vragen */
    const qs = h('section', { class: 'vv-questions' });
    const stamps = []; // tijdstippen bij de vragen bijwerken zodra het hele verhaal is afgespeeld (gemeten i.p.v. geschat)
    const textBox = h('details', { class: 'card vv-text', hidden: true },
      h('summary', null, h('b', null, L('📜 Lees de tekst', '📜 Lee el texto'))),
      h('ol', { class: 'vv-lines', lang: tl }, v.lines.map(([who, text]) => h('li', null, h('b', null, nameOf(v, who)), ': ', text))));
    /** Bouw de vragen van ronde r (0 = eerste keer; daarna nieuwe vragen, zie questionSet). */
    function buildQs(r) {
      const set = questionSet(v, r, tl), n = set.length, answers = new Array(n).fill(null);
      const resultBox = h('div', { class: 'vv-result' });
      stamps.length = 0; qs.innerHTML = ''; textBox.hidden = true;
      const finish = () => {
        if (answers.some(a => a == null)) return;
        const good = answers.filter(Boolean).length, res = saveScore(v, good, n, tl);
        resultBox.innerHTML = '';
        resultBox.append(h('div', { class: 'card vv-done' }, h('span', { class: 'vv-done-ic', 'aria-hidden': 'true' }, good === n ? '🏆' : good >= n / 2 ? '👏' : '🌱'),
          h('div', { class: 'grow' }, h('b', null, L(good + ' van de ' + n + ' goed', good + ' de ' + n + ' correctas')),
            h('p', { class: 'small muted' }, good === n ? L('Alles goed verstaan, zonder ondertitels!', '¡Entendiste todo sin subtítulos!')
              : L('Tip: luister de stukjes met een fout nog eens, en daarna het hele verhaal. Beste uitslag tot nu toe: ' + res.q + ' van ' + res.n + '.', 'Consejo: escucha otra vez las partes con un error. Mejor resultado: ' + res.q + ' de ' + res.n + '.')))),
          h('button', { class: 'btn ghost small vv-again', type: 'button', onclick: () => { buildQs(roundOf(v, tl)); qs.scrollIntoView({ behavior: 'smooth', block: 'start' }); } },
            L('🔄 Nog een ronde met nieuwe vragen', '🔄 Otra ronda con preguntas nuevas')));
        textBox.hidden = false;
        // was dit de 🎬 Video van de dag? Dan een knop terug naar Hoy (js/dagvideo.js)
        if (S.Dagvideo && S.Dagvideo.isToday('vv', v.id, tl)) resultBox.append(h('a', { class: 'btn ghost small vv-tohoy', href: '#/hoy' }, L('← Terug naar Vandaag', '← Volver a Hoy')));
      };
      qs.append(h('h2', null, L('❓ Vragen', '❓ Preguntas')),
        h('p', { class: 'vv-round' }, (r ? '🔄 ' : '🧩 ') + ROUND(r)),
        h('p', { class: 'small muted' }, L('Weet je het niet zeker? Tik op «🔁 Luister dit stukje» om precies dat deel nog eens te horen.', '¿No estás seguro? Toca «🔁 Escucha esta parte» para oír justo esa parte otra vez.')));
      set.forEach((q, qi) => {
        const box = h('div', { class: 'card vv-q vv-' + q.kind });
        const opts = h('div', { class: 'vv-opts' });
        const fb = h('p', { class: 'small vv-fb' });
        const key = v.id + ':' + r + ':' + qi, oo = optionsOf(q, key);
        let replay;
        if (q.at) {
          replay = h('button', { class: 'btn ghost small vv-replay', type: 'button', onclick: () => { sg.el.scrollIntoView({ behavior: 'smooth', block: 'center' }); run(q.at[0], q.at[1], () => paintBar(-1)); } },
            q.kind === 'zin' ? L('🔊 Luister naar de zin', '🔊 Escucha la frase') : L('🔁 Luister dit stukje', '🔁 Escucha esta parte'), h('small', { class: 'muted' }, ' · ' + L('rond ', 'hacia el ') + clock(startAt(v, q.at[0], measured))));
          stamps.push(() => { replay.lastChild.textContent = ' · ' + L('rond ', 'hacia el ') + clock(startAt(v, q.at[0], measured)); });
        } else replay = h('button', { class: 'btn ghost small vv-replay', type: 'button', onclick: () => { sg.el.scrollIntoView({ behavior: 'smooth', block: 'center' }); run(0, v.lines.length - 1, () => paintBar(-1)); } },
          L('🎬 Bekijk het hele verhaal nog eens', '🎬 Mira toda la historia otra vez'));
        oo.forEach(o => {
          const b = h('button', { class: 'opt vv-opt', type: 'button', lang: q.kind === 'zin' ? tl : null }, o.t);
          b.onclick = () => {
            if (answers[qi] != null) return;
            answers[qi] = o.ok;
            [...opts.children].forEach((c, k) => { c.disabled = true; const ok = oo[k].ok; c.classList.toggle('right', ok); if (c === b && !ok) c.classList.add('wrong'); });
            fb.textContent = o.ok ? L('✓ Goed!', '✓ ¡Correcto!') : q.kind === 'heel' ? L('✗ Niet goed. Bekijk het verhaal nog eens en let op hoe het afloopt.', '✗ No. Mira la historia otra vez.') : L('✗ Niet goed. Luister het stukje nog eens om te horen waarom.', '✗ No. Escucha la parte otra vez para oír por qué.');
            fb.className = 'small vv-fb ' + (o.ok ? 'ok' : 'bad');
            finish();
          };
          opts.append(b);
        });
        const tag = q.kind === 'heel' ? L('Het hele verhaal', 'Toda la historia') : q.kind === 'zin' ? L('Precies verstaan', 'Entender exacto') : null;
        if (tag) box.append(h('span', { class: 'vv-tag' }, tag)); // los: DOM-append schrijft «null» als tekst
        box.append(h('b', { class: 'vv-qt' }, (qi + 1) + '. ' + qText(q, 'q')), opts, fb, replay);
        qs.append(box);
      });
      qs.append(resultBox, textBox);
      if (measured[v.lines.length] != null) stamps.forEach(f => f());
    }
    buildQs(roundOf(v, tl));
    // De vragen staan er meteen (optioneel), maar het advies is: eerst kijken.
    wrap.append(back,
      h('h1', { lang: tl }, '🎬 ' + v.t),
      h('p', { class: 'muted' }, v.place + ' · ' + v.lv.join('–') + ' · ' + ((ES && v.es) || v.nl)),
      sg.el, bar,
      h('div', { class: 'vv-controls' }, playBtn, restart, time),
      h('p', { class: 'small muted vv-hint' }, L('Geen ondertitels: luisteren is de oefening. Daarna beantwoord je de vragen.', 'Sin subtítulos: escuchar es el ejercicio. Después respondes las preguntas.')),
      qs);
    const off = () => { stop(); window.removeEventListener('hashchange', off); window.removeEventListener('resize', onResize); };
    window.addEventListener('hashchange', off);
    return wrap;
  }

  S.Verhaal = { NS, mood, shots, variants, zinQs, questionSet, roundOf, forUnit, q2Of, optionsOf, list, forLevel, get, key, result, saveScore, scoreText, dateTxt, bgSvg, startAt, estMs, clock, options, nameOf, voiceOf, card, page, BG: Object.keys(BG) };
})(window.SPT);
