/* 🖼️ Kijken en zeggen (S.Pic): getekende plaatjes bij vragen.
   - Een klok (Talavera-rand, roze middenknop zoals Lupe) bij klokkijken: «¿Qué hora es?».
   - Een straatje met gebouwen bij al / del: «¿Dónde está la farmacia?» → Está al lado del banco.
   Wordt gebruikt door de leerstrategie «Kijken en zeggen» (js/strategie.js, id 'beeld') en tekent ook een klok bij
   gewone klokkijk-oefeningen met een tijd erin (js/lesson.js). Alles is SVG als tekst, zonder DOM: getest in tests/run.js.
   Alleen voor cursussen met Spaans als doeltaal (es-nl, en-es). */
(function (S) {
  'use strict';
  const NUM = ['', 'una', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez', 'once', 'doce'];
  const MIN = { 5: 'cinco', 10: 'diez', 20: 'veinte', 25: 'veinticinco' };
  const MINUTES = [0, 15, 30, 45, 0, 15, 30, 45, 10, 20, 40, 50]; // kwartieren vaker: daar gaat het het meest mis
  const h12 = H => { const x = ((H % 12) + 12) % 12; return x === 0 ? 12 : x; };
  const pad = n => (n < 10 ? '0' : '') + n;
  const rnd = a => a[Math.floor(Math.random() * a.length)];
  const shuffle = a => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  const L = (nl, es) => (S.course && S.course.ui === 'es' ? es : nl);
  /** Uitleg bij een fout wordt als gewone tekst getoond: tags eruit, regelafbreking wordt een spatie. */
  const plain = s => String(s).replace(/<br>/g, '  ').replace(/<[^>]+>/g, '');
  const on = () => !!(S.course && S.course.target === 'es');

  /* ---------- 🕒 klok ---------- */
  /** Uur (in woorden) en minutendeel zoals je het zegt: 15:45 → { hh: 4, rest: ' menos cuarto' }. */
  function parts(H, M) {
    if (M === 0) return { hh: h12(H), rest: '' };
    if (M === 15) return { hh: h12(H), rest: ' y cuarto' };
    if (M === 30) return { hh: h12(H), rest: ' y media' };
    if (M === 45) return { hh: h12(H + 1), rest: ' menos cuarto' };
    if (M < 30) return { hh: h12(H), rest: ' y ' + MIN[M] };
    return { hh: h12(H + 1), rest: ' menos ' + MIN[60 - M] };
  }
  /** «Son las tres y media.» · «Es la una y cuarto.» · met a: true «A las tres y media.» */
  function timeEs(H, M, opt = {}) {
    const p = parts(H, M), one = p.hh === 1;
    return (opt.a ? (one ? 'A la ' : 'A las ') : (one ? 'Es la ' : 'Son las ')) + NUM[p.hh] + p.rest + '.';
  }
  /** Waarom het zo is, in twee stappen (dezelfde beslisregel als bovenaan Mi día). */
  function timeWhy(H, M) {
    const p = parts(H, M), one = p.hh === 1;
    const s1 = one ? L('Het uur is 1 → <b>es la</b> (⚠️ uitzondering: enkelvoud, want <i>una</i> is één uur).', 'La hora es 1 → <b>es la</b> (⚠️ excepción: singular, porque <i>una</i> es una sola hora).')
      : L('Het uur is ' + p.hh + ', niet 1 → <b>son las</b>.', 'La hora es ' + p.hh + ', no 1 → <b>son las</b>.');
    const s2 = M === 0 ? L('Precies op het uur: niets erachter.', 'En punto: nada más.')
      : M === 30 ? L(':30 → <b>y media</b>, en je telt vanaf het uur dat geweest is: ' + pad(H) + ':30 = <i>' + NUM[p.hh] + ' y media</i> (in het Nederlands half ' + NUM_NL[h12(H + 1)] + ').', ':30 → <b>y media</b>, contando desde la hora que ya pasó.')
        : M > 30 ? L(':' + M + ' → <b>menos ' + (M === 45 ? 'cuarto' : MIN[60 - M]) + '</b> van het <b>vólgende</b> uur: ' + NUM[p.hh] + '.', ':' + M + ' → <b>menos ' + (M === 45 ? 'cuarto' : MIN[60 - M]) + '</b> de la hora <b>siguiente</b>: ' + NUM[p.hh] + '.')
          : L(':' + pad(M) + ' → <b>' + p.rest.trim() + '</b>.', ':' + pad(M) + ' → <b>' + p.rest.trim() + '</b>.');
    return '1. ' + s1 + '<br>2. ' + s2;
  }
  const NUM_NL = ['', 'één', 'twee', 'drie', 'vier', 'vijf', 'zes', 'zeven', 'acht', 'negen', 'tien', 'elf', 'twaalf'];
  /** Typische fouten als foute keuzes: es/son verwisseld, het verkeerde uur bij menos/y media, kwart en half door elkaar. */
  function timeWrong(H, M) {
    const p = parts(H, M), one = p.hh === 1, good = timeEs(H, M), out = new Set();
    const say = (hh, rest) => (hh === 1 ? 'Es la ' : 'Son las ') + NUM[hh] + rest + '.';
    out.add((one ? 'Son las ' : 'Es las ') + NUM[p.hh] + p.rest + '.'); // de klassieke fout: Es las tres… / Son las una…
    if (M > 30) out.add(say(h12(H), p.rest)); // menos … bij het verkeerde uur
    if (M === 30) out.add(say(h12(H + 1), p.rest)); // «half vier» = cuatro y media (fout)
    const alt = { ' y cuarto': [' y media', ' menos cuarto'], ' y media': [' y cuarto', ' menos cuarto'], ' menos cuarto': [' y cuarto', ' y media'], '': [' y media', ' y cuarto'] }[p.rest];
    if (alt) alt.forEach(r => out.add(say(p.hh, r)));
    else if (M < 30) { out.add(say(p.hh, ' menos ' + MIN[M])); out.add(say(h12(H + 1), ' menos ' + MIN[M])); }
    else { out.add(say(h12(H), ' y ' + MIN[60 - M])); out.add(say(p.hh, ' y ' + MIN[60 - M])); }
    out.delete(good);
    return [...out];
  }
  /** Een willekeurig tijdstip (overdag en 's avonds), met vaker 1 uur erbij omdat es la una de uitzondering is. */
  function randomTime() {
    const H = Math.random() < 0.2 ? rnd([1, 13]) : rnd([2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 14, 15, 16, 17, 18, 19, 20, 21, 22]);
    let M = rnd(MINUTES);
    if (M === 45 && h12(H + 1) === 1 && Math.random() < 0.5) M = 30;
    return [H, M];
  }

  /** De klok zelf. Uur in 24-uursnotatie; overdag een zonnetje, 's avonds een maantje op de wijzerplaat. */
  function clock(H, M, opt = {}) {
    const size = opt.size || 132, cx = 60, cy = 60;
    const ha = ((H % 12) + M / 60) * 30, ma = M * 6;
    const at = (deg, r) => [cx + r * Math.sin(deg * Math.PI / 180), cy - r * Math.cos(deg * Math.PI / 180)].map(v => Math.round(v * 10) / 10);
    let s = '<svg class="pic-clock" viewBox="0 0 120 120" width="' + size + '" height="' + size + '" role="img" aria-label="' + pad(H) + ':' + pad(M) + '">';
    s += '<circle cx="60" cy="62" r="57" fill="#000" opacity=".12"/>';
    s += '<circle cx="60" cy="60" r="57" fill="#1f4f9e"/><circle cx="60" cy="60" r="57" fill="none" stroke="#173a78" stroke-width="2"/>';
    for (let i = 0; i < 24; i++) { const [x, y] = at(i * 15, 53.5); s += '<circle cx="' + x + '" cy="' + y + '" r="' + (i % 2 ? 1.6 : 2.4) + '" fill="' + (i % 2 ? '#f6c945' : '#fff') + '"/>'; }
    s += '<circle cx="60" cy="60" r="49" fill="#fff8ea" stroke="#3a78d6" stroke-width="1.5"/>';
    for (let i = 0; i < 60; i++) { if (i % 5) { const [x1, y1] = at(i * 6, 46), [x2, y2] = at(i * 6, 44.5); s += '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="#9fb3d6" stroke-width=".8"/>'; } }
    for (let i = 0; i < 12; i++) { const [x1, y1] = at(i * 30, 46), [x2, y2] = at(i * 30, 41.5); s += '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="#173a78" stroke-width="2.2" stroke-linecap="round"/>'; }
    [[12, 0], [3, 90], [6, 180], [9, 270]].forEach(([n, d]) => { const [x, y] = at(d, 34); s += '<text x="' + x + '" y="' + (y + 4.2) + '" text-anchor="middle" font-size="12" font-weight="700" font-family="Georgia,serif" fill="#173a78">' + n + '</text>'; });
    const day = H >= 7 && H < 19;
    s += day ? '<g transform="translate(60 81)"><circle r="4.2" fill="#f6c945"/>' + [0, 45, 90, 135, 180, 225, 270, 315].map(d => '<line x1="0" y1="-6" x2="0" y2="-8" stroke="#f0a020" stroke-width="1.4" stroke-linecap="round" transform="rotate(' + d + ')"/>').join('') + '</g>'
      : '<path d="M63 76a6 6 0 1 0 0 10 4.6 4.6 0 1 1 0-10z" fill="#6b7fb8"/>';
    const [hx, hy] = at(ha, 25), [mx, my] = at(ma, 38), [tx, ty] = at(ma + 180, 7);
    s += '<line x1="60" y1="60" x2="' + hx + '" y2="' + hy + '" stroke="#173a78" stroke-width="5" stroke-linecap="round"/>';
    s += '<line x1="' + tx + '" y1="' + ty + '" x2="' + mx + '" y2="' + my + '" stroke="#e2557f" stroke-width="2.6" stroke-linecap="round"/>';
    s += '<circle cx="60" cy="60" r="4" fill="#f08ab0" stroke="#173a78" stroke-width="1.2"/>';
    return s + '</svg>';
  }
  /** Klok + digitale tijd eronder (de vraag is hoe je het zegt, niet of je een wijzerklok kunt lezen). */
  function clockPic(H, M) {
    return '<div class="pic pic-time">' + clock(H, M) + '<div class="pic-dig">' + pad(H) + ':' + pad(M) + '</div></div>';
  }
  /** Tijd in een gewone oefening (bv. «Hoe laat is het? 15:30»): [H, M] of null. */
  function timeIn(text) {
    const m = String(text || '').match(/\b([01]?\d|2[0-3])[:.]([0-5]\d)\b/);
    return m ? [+m[1], +m[2]] : null;
  }

  /* ---------- 🏘️ straatje ---------- */
  // [id, lidwoord, kleur gevel, kleur rand, tekst op het bord]
  const PLACES = {
    banco: ['el', '#cfd9e8', '#5f7aa6', 'BANCO'], museo: ['el', '#efe3c8', '#a88a52', 'MUSEO'], mercado: ['el', '#f6d7a7', '#c7792b', 'MERCADO'],
    hospital: ['el', '#f3f4f7', '#c44545', 'HOSPITAL'], parque: ['el', '', '', ''], restaurante: ['el', '#f4c9b5', '#b5543b', 'RESTAURANTE'],
    farmacia: ['la', '#d9efdf', '#2e8b57', 'FARMACIA'], 'panadería': ['la', '#f9d9a8', '#c27a2c', 'PANADERÍA'], iglesia: ['la', '#f7e7a8', '#c79a2a', ''],
    tienda: ['la', '#f6cfe0', '#c0507f', 'TIENDA']
  };
  const NL = { banco: 'de bank', museo: 'het museum', mercado: 'de markt', hospital: 'het ziekenhuis', parque: 'het park', restaurante: 'het restaurant', farmacia: 'de apotheek', 'panadería': 'de bakkerij', iglesia: 'de kerk', tienda: 'de winkel' };
  const art = p => PLACES[p][0];
  const withArt = p => art(p) + ' ' + p;
  /** al lado + de + lidwoord: del banco / de la farmacia. */
  const deArt = p => (art(p) === 'el' ? 'del ' : 'de la ') + p;
  const aArt = p => (art(p) === 'el' ? 'al ' : 'a la ') + p;

  function building(p, x) {
    const [, wall, trim, sign] = PLACES[p];
    let s = '<g transform="translate(' + x + ' 0)">';
    if (p === 'parque') { // bomen, bankje en lantaarn in plaats van een gebouw
      s += '<rect x="4" y="112" width="92" height="10" rx="3" fill="#8fcf7a"/>';
      s += '<rect x="22" y="78" width="6" height="36" fill="#7a5233"/><circle cx="25" cy="66" r="20" fill="#4f9d4a"/><circle cx="16" cy="72" r="12" fill="#5fb35a"/><circle cx="34" cy="58" r="11" fill="#6cc066"/>';
      s += '<rect x="68" y="86" width="5" height="28" fill="#7a5233"/><circle cx="70" cy="76" r="15" fill="#3f8f45"/><circle cx="80" cy="82" r="9" fill="#58a957"/>';
      s += '<rect x="38" y="100" width="26" height="4" rx="1.5" fill="#b07a45"/><rect x="40" y="104" width="2.5" height="8" fill="#7a5233"/><rect x="59" y="104" width="2.5" height="8" fill="#7a5233"/>';
      s += '<circle cx="31" cy="64" r="2" fill="#f08ab0"/><circle cx="20" cy="70" r="2" fill="#f6c945"/><circle cx="76" cy="72" r="2" fill="#f08ab0"/>';
      return s + '</g>';
    }
    const tall = p === 'hospital' || p === 'museo' ? 26 : p === 'iglesia' ? 34 : 38;
    s += '<rect x="8" y="' + tall + '" width="84" height="' + (122 - tall) + '" rx="2" fill="' + wall + '" stroke="' + trim + '" stroke-width="2"/>';
    if (p === 'iglesia') { // kerk met klokkentoren en kruis
      s += '<rect x="36" y="8" width="28" height="30" fill="' + wall + '" stroke="' + trim + '" stroke-width="2"/><path d="M33 10 L50 -4 L67 10z" fill="' + trim + '"/>';
      s += '<line x1="50" y1="-12" x2="50" y2="-3" stroke="' + trim + '" stroke-width="2"/><line x1="46" y1="-8.5" x2="54" y2="-8.5" stroke="' + trim + '" stroke-width="2"/>';
      s += '<path d="M44 34 v-12 a6 6 0 0 1 12 0 v12z" fill="#5b4a2e"/><circle cx="50" cy="26" r="3" fill="#f6c945"/>';
      s += '<circle cx="50" cy="56" r="8" fill="#3a78d6" stroke="' + trim + '" stroke-width="2"/><path d="M50 49v14M43 56h14" stroke="#f6c945" stroke-width="1.4"/>';
    } else if (p === 'museo') { // fronton met zuilen
      s += '<path d="M4 28 L50 6 L96 28z" fill="' + wall + '" stroke="' + trim + '" stroke-width="2"/>';
      [18, 34, 66, 82].forEach(cx => { s += '<rect x="' + (cx - 3) + '" y="44" width="6" height="58" fill="#fffaf0" stroke="' + trim + '" stroke-width="1"/>'; });
    } else if (p === 'hospital') {
      s += '<rect x="40" y="10" width="20" height="16" rx="2" fill="#fff" stroke="' + trim + '" stroke-width="1.6"/><path d="M50 13v10M45 18h10" stroke="' + trim + '" stroke-width="3"/>';
    } else { // vlakke gevel met sierrand (koloniaal)
      s += '<rect x="5" y="' + (tall - 6) + '" width="90" height="7" rx="2" fill="' + trim + '"/>';
    }
    if (sign) {
      const fs = sign.length > 8 ? 8.5 : 10;
      s += '<rect x="14" y="' + (tall + 6) + '" width="72" height="15" rx="3" fill="#fffaf0" stroke="' + trim + '" stroke-width="1.5"/>';
      s += '<text x="50" y="' + (tall + 17) + '" text-anchor="middle" font-size="' + fs + '" font-weight="800" font-family="Verdana,sans-serif" fill="' + trim + '" letter-spacing=".3">' + sign + '</text>';
    }
    // embleem per soort
    const ey = tall + 34;
    if (p === 'banco') s += '<circle cx="50" cy="' + ey + '" r="8" fill="#f6c945" stroke="#b58a1a" stroke-width="1.5"/><text x="50" y="' + (ey + 4) + '" text-anchor="middle" font-size="11" font-weight="800" fill="#7a5a00" font-family="Verdana,sans-serif">$</text>';
    if (p === 'farmacia') s += '<path d="M46 ' + (ey - 9) + 'h8v5h5v8h-5v5h-8v-5h-5v-8h5z" fill="#2e8b57"/>';
    if (p === 'panadería') s += '<ellipse cx="50" cy="' + ey + '" rx="11" ry="7" fill="#e9a35a"/><path d="M41 ' + ey + 'q9-8 18 0M43 ' + (ey + 3) + 'q7-6 14 0" stroke="#fff3dc" stroke-width="1.6" fill="none"/>';
    if (p === 'mercado') s += '<circle cx="40" cy="' + ey + '" r="5" fill="#e2412f"/><circle cx="50" cy="' + (ey + 1) + '" r="5" fill="#f6a623"/><circle cx="60" cy="' + ey + '" r="5" fill="#7cc04b"/>';
    if (p === 'restaurante') s += '<path d="M44 ' + (ey - 8) + 'v16M41 ' + (ey - 8) + 'v6q3 3 6 0v-6M56 ' + (ey - 8) + 'q5 4 0 10v6" stroke="#b5543b" stroke-width="1.8" fill="none" stroke-linecap="round"/>';
    if (p === 'tienda') s += '<path d="M42 ' + (ey - 4) + 'h16l-2 12h-12z" fill="#c0507f"/><path d="M45 ' + (ey - 4) + 'q5-8 10 0" stroke="#c0507f" stroke-width="1.6" fill="none"/>';
    // luifel bij winkels
    if (['mercado', 'panadería', 'tienda', 'restaurante', 'farmacia'].includes(p)) {
      for (let i = 0; i < 7; i++) s += '<path d="M' + (12 + i * 11) + ' ' + (tall + 52) + 'h11v7a5.5 5.5 0 0 1-11 0z" fill="' + (i % 2 ? '#fff' : trim) + '"/>';
    }
    // ramen en deur
    if (p !== 'iglesia') s += '<rect x="16" y="98" width="14" height="14" rx="2" fill="#bfe0f5" stroke="' + trim + '" stroke-width="1.2"/><rect x="70" y="98" width="14" height="14" rx="2" fill="#bfe0f5" stroke="' + trim + '" stroke-width="1.2"/>';
    s += '<path d="M42 122 v-18 a8 8 0 0 1 16 0 v18z" fill="#7a5233" stroke="' + trim + '" stroke-width="1.2"/><circle cx="54" cy="114" r="1.2" fill="#f6c945"/>';
    return s + '</g>';
  }
  /** Het straatje: drie plekken naast elkaar. hi = plek met de speld (de plek waar de vraag over gaat), go = plek waar iemand naartoe loopt. */
  function street(row, opt = {}) {
    const W = 110 * row.length + 10;
    let s = '<svg class="pic-street" viewBox="0 -36 ' + W + ' 210" role="img" aria-label="' + row.map(withArt).join(', ') + '">';
    s += '<rect x="0" y="-36" width="' + W + '" height="158" fill="#dff1fb"/><circle cx="' + (W - 24) + '" cy="4" r="10" fill="#f6c945" opacity=".9"/>';
    s += '<rect x="0" y="122" width="' + W + '" height="30" fill="#d8cbb4"/><rect x="0" y="152" width="' + W + '" height="22" fill="#9aa0a8"/>';
    for (let x = 6; x < W; x += 26) s += '<rect x="' + x + '" y="162" width="13" height="2.4" rx="1" fill="#fff"/>';
    row.forEach((p, i) => { s += building(p, 10 + i * 110); });
    row.forEach((p, i) => { s += '<text x="' + (60 + i * 110) + '" y="141" text-anchor="middle" font-size="11" font-weight="700" font-family="Verdana,sans-serif" fill="#5b4a2e" lang="es">' + withArt(p) + '</text>'; });
    if (opt.hi != null) { // roze kaartspeld met vraagteken
      const x = 60 + opt.hi * 110, y = opt.hi === row.indexOf('iglesia') ? -34 : row[opt.hi] === 'museo' || row[opt.hi] === 'hospital' ? -6 : 6;
      s += '<g transform="translate(' + x + ' ' + y + ')"><path d="M0 22 C-9 10 -12 5 -12 0 a12 12 0 0 1 24 0 c0 5 -3 10 -12 22z" fill="#e2557f" stroke="#fff" stroke-width="2"/><text x="0" y="4.5" text-anchor="middle" font-size="13" font-weight="800" fill="#fff" font-family="Verdana,sans-serif">?</text></g>';
    }
    if (opt.go != null) { // poppetje met pijl naar de plek
      const from = opt.go === 0 ? W - 22 : 18, to = 60 + opt.go * 110, dir = to > from ? 1 : -1;
      s += '<g transform="translate(' + from + ' 128)"><circle cx="0" cy="-26" r="5" fill="#f1c7a0"/><path d="M-4 -30 a5 5 0 0 1 9 -1" fill="#4a3426"/><rect x="-5" y="-21" width="10" height="13" rx="3" fill="#3a78d6"/><path d="M-3 -8 l-3 9M3 -8 l3 9" stroke="#173a78" stroke-width="2.6" stroke-linecap="round"/></g>';
      s += '<path d="M' + (from + dir * 12) + ' 118 L' + (to - dir * 14) + ' 118" stroke="#e2557f" stroke-width="3" stroke-dasharray="6 4" stroke-linecap="round"/><path d="M' + (to - dir * 14) + ' 112 l' + dir * 9 + ' 6 l' + -dir * 9 + ' 6z" fill="#e2557f"/>';
    }
    return s + '</svg>';
  }
  const streetPic = (row, opt) => '<div class="pic pic-street-w">' + street(row, opt) + '</div>';
  /** Drie verschillende plekken, minstens één el-woord en één la-woord. */
  function randomRow() {
    const els = Object.keys(PLACES).filter(p => art(p) === 'el'), las = Object.keys(PLACES).filter(p => art(p) === 'la');
    const pick = shuffle(els).slice(0, 1).concat(shuffle(las).slice(0, 1));
    const rest = shuffle(Object.keys(PLACES).filter(p => !pick.includes(p)))[0];
    return shuffle(pick.concat(rest));
  }

  /* ---------- vragen ---------- */
  const tl = (nl, es) => L(nl, es);
  function timeItems(n = 8) {
    const items = [], seen = new Set();
    while (items.length < n) {
      const [H, M] = randomTime(), k = H + ':' + M; if (seen.has(k)) continue; seen.add(k);
      const good = timeEs(H, M), wrong = timeWrong(H, M), x = plain(timeWhy(H, M));
      const i = items.length;
      if (i % 4 === 3) { // zelf typen: het uur (bij menos/media het lastige uur) of es/son
        const p = parts(H, M);
        const word = M > 30 || Math.random() < 0.5 ? NUM[p.hh] : (p.hh === 1 ? 'Es' : 'Son');
        const sentence = word === NUM[p.hh] ? good.replace(new RegExp('\\b' + word + '\\b'), '___') : good.replace(/^(Es|Son)\b/, '___');
        items.push({ kind: 'type', sentence, answers: [word], pic: clockPic(H, M), tag: 'time', x, skill: 'grammar', speakAnswer: true, picKind: 'time' });
      } else {
        items.push({ kind: 'mc', q: '¿Qué hora es?', pic: clockPic(H, M), options: shuffle([good].concat(shuffle(wrong).slice(0, 2))), answer: good, tag: 'time', x, skill: 'grammar', speakAnswer: true, picKind: 'time' });
      }
    }
    return items;
  }
  function placeItems(n = 8) {
    const items = [];
    for (let i = 0; items.length < n && i < 40; i++) {
      const row = randomRow(), kind = items.length % 4;
      if (kind === 3) { // iemand loopt ergens naartoe: al / a la
        const gi = Math.floor(Math.random() * 3), p = row[gi], name = ['Sofía', 'Mateo', 'Lucía', 'Diego'][items.length % 4];
        const good = 'Va ' + aArt(p) + '.', wrongs = [...new Set(['Va a el ' + p + '.', 'Va ' + (art(p) === 'el' ? 'a la ' : 'al ') + p + '.', 'Va ' + deArt(p) + '.'])].filter(w => w !== good);
        items.push({ kind: 'mc', q: '¿Adónde va ' + name + '?', pic: streetPic(row, { go: gi }), options: shuffle([good].concat(wrongs.slice(0, 2))), answer: good, tag: 'contractions', skill: 'grammar', speakAnswer: true, picKind: 'place',
          x: plain(art(p) === 'el' ? L('a + el = <b>al</b>: ', 'a + el = <b>al</b>: ') + '<i>Va al ' + p + '.</i>' : L('Bij <i>la</i> plak je niets: <b>a la</b> ', 'Con <i>la</i> no se junta nada: <b>a la</b> ') + p + '.') });
        continue;
      }
      const hi = 1, p = row[hi], nb = row[Math.random() < 0.5 ? 0 : 2], far = Object.keys(PLACES).find(x => !row.includes(x));
      const q = '¿Dónde está ' + withArt(p) + '?';
      const x = plain(L('<b>al lado</b> staat vooraan (a + el lado = al). Aan het eind kijk je naar het woord: ', '<b>al lado</b> va al principio (a + el lado = al). Al final miras la palabra: ') + '<i>' + withArt(nb) + '</i> → ' + (art(nb) === 'el' ? L('de + el = <b>del</b> ', 'de + el = <b>del</b> ') : '<b>de la</b> ') + nb + '.');
      if (kind === 2) { // zelf typen: het stukje na «al lado»
        items.push({ kind: 'type', sentence: 'Está al lado ___ ' + nb + '.', answers: [art(nb) === 'el' ? 'del' : 'de la'], pic: streetPic(row, { hi }), nl: q, tag: 'contractions', skill: 'grammar', speakAnswer: true, x, picKind: 'place' });
        continue;
      }
      const good = 'Está al lado ' + deArt(nb) + '.';
      const wrongs = [...new Set(['Está al lado de el ' + nb + '.', 'Está a lado ' + deArt(nb) + '.', 'Está al lado ' + (art(nb) === 'el' ? 'de la ' : 'del ') + nb + '.', 'Está al lado ' + deArt(far) + '.'])].filter(w => w !== good);
      // altijd één keuze met een plek die er níet naast staat: je moet echt naar het plaatje kijken
      const opts = [good, wrongs[wrongs.length - 1]].concat(shuffle(wrongs.slice(0, -1)).slice(0, 1));
      items.push({ kind: 'mc', q, pic: streetPic(row, { hi }), options: shuffle(opts), answer: good, tag: 'contractions', skill: 'grammar', speakAnswer: true, x, picKind: 'place' });
    }
    return items;
  }

  /* ---------- 👋 llamarse: personen met een naamkaartje en een spreekballon ---------- */
  const PEOPLE = [['sofia', 'Sofía', 'f'], ['mateo', 'Mateo', 'm'], ['lucia', 'Lucía', 'f'], ['diego', 'Diego', 'm'], ['juliana', 'Juliana', 'f'], ['andres', 'Andrés', 'm'], ['catalina', 'Catalina', 'f'], ['facundo', 'Facundo', 'm']];
  const esc = x => String(x).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  /** Eenvoudig getekend figuurtje als de cast (js/cast.js) er niet is (tests). */
  const stick = c => '<svg viewBox="0 0 60 60" width="72" height="72"><circle cx="30" cy="22" r="13" fill="' + c + '"/><path d="M10 58 a20 18 0 0 1 40 0z" fill="' + c + '"/></svg>';
  function face(id, size) { return S.Cast && S.Cast.svg && S.Cast.get(id) ? S.Cast.svg(id, size || 76) : stick('#e2a37a'); }
  /** Eén persoon: optioneel spreekballon (bubble), naamkaartje (tag) en een pijl «over wie gaat het?» (hi). */
  function person(p, o = {}) {
    return '<div class="pp' + (o.hi ? ' pp-hi' : '') + '">' +
      (o.bubble ? '<div class="pp-bub" lang="es">' + esc(o.bubble).replace('___', '<b class="pp-gap">___</b>') + '</div>' : '<div class="pp-bub pp-none"></div>') +
      (o.hi ? '<div class="pp-arrow" aria-hidden="true">▼</div>' : '') +
      '<div class="pp-av">' + face(p[0], o.size) + '</div>' +
      (o.tag === false ? '' : '<div class="pp-tag"><small>HOLA · me llamo</small><b>' + esc(o.tag || p[1]) + '</b></div>') + '</div>';
  }
  const scene = (inner, cls) => '<div class="pic pic-people' + (cls ? ' ' + cls : '') + '"><div class="pp-row">' + inner + '</div></div>';
  function llamarseItems(n = 8) {
    const P = shuffle(PEOPLE), out = [], t = 'conj';
    const why = {
      yo: L('Je praat over jezelf (yo) → <b>me llamo</b>.', 'Hablas de ti (yo) → <b>me llamo</b>.'),
      tu: L('Je vraagt het aan iemand (tú) → <b>te llamas</b>, met -s.', 'Le preguntas a alguien (tú) → <b>te llamas</b>, con -s.'),
      el: L('Het gaat over hem of haar (él/ella) → <b>se llama</b>, zonder -s.', 'Hablas de él o de ella → <b>se llama</b>, sin -s.'),
      nos: L('Ze praten samen over zichzelf (nosotros) → <b>nos llamamos</b>.', 'Hablan juntos de sí mismos (nosotros) → <b>nos llamamos</b>.'),
      ellos: L('Het gaat over twee mensen (ellos/ellas) → <b>se llaman</b>, met -n.', 'Hablas de dos personas (ellos/ellas) → <b>se llaman</b>, con -n.'),
      ud: L('Beleefd tegen een oudere (usted) → zelfde vorm als hij/zij: <b>se llama</b>.', 'Con respeto a una persona mayor (usted) → igual que él/ella: <b>se llama</b>.')
    };
    const mk = [
      () => { const a = P[0]; return { kind: 'mc', q: '¿Cómo se llama?', pic: scene(person(a, { hi: true }) + person(P[1], { tag: false })), options: shuffle(['Se llama ' + a[1] + '.', 'Me llama ' + a[1] + '.', 'Se llamas ' + a[1] + '.']), answer: 'Se llama ' + a[1] + '.', x: plain(why.el) }; },
      () => { const a = P[1]; return { kind: 'type', sentence: '¡Hola! ___ ' + a[1] + '.', answers: ['Me llamo'], pic: scene(person(a, { bubble: '¡Hola! ___ ' + a[1] + '.' })), nl: L('Wat zegt ' + a[1] + '?', '¿Qué dice ' + a[1] + '?'), x: plain(why.yo) }; },
      () => { const a = P[2], b = P[3]; return { kind: 'mc', q: L('Wat vraagt ' + a[1] + '?', '¿Qué pregunta ' + a[1] + '?'), pic: scene(person(a, { bubble: '¿Cómo ___?' }) + person(b, { tag: '?' })), options: shuffle(['¿Cómo te llamas?', '¿Cómo te llama?', '¿Cómo se llamas?']), answer: '¿Cómo te llamas?', x: plain(why.tu) }; },
      () => { const a = P[4], b = P[5]; return { kind: 'type', sentence: '¡Hola! ___ ' + a[1] + ' y ' + b[1] + '.', answers: ['Nos llamamos'], pic: scene(person(a, { bubble: '¡Hola! ___ ' + a[1] + ' y ' + b[1] + '.' }) + person(b)), nl: L('Ze stellen zich samen voor.', 'Se presentan juntos.'), x: plain(why.nos) }; },
      () => { const a = P[6], b = P[7]; return { kind: 'mc', q: '¿Cómo se llaman?', pic: scene(person(a, { hi: true }) + person(b, { hi: true })), options: shuffle(['Se llaman ' + a[1] + ' y ' + b[1] + '.', 'Se llama ' + a[1] + ' y ' + b[1] + '.', 'Nos llamamos ' + a[1] + ' y ' + b[1] + '.']), answer: 'Se llaman ' + a[1] + ' y ' + b[1] + '.', x: plain(why.ellos) }; },
      () => { const a = P[0]; return { kind: 'mc', q: L(a[1] + ' praat met Abuela Lupe. Wat vraagt ' + a[1] + '?', a[1] + ' habla con la abuela Lupe. ¿Qué pregunta?'), pic: scene(person(a, { bubble: '¿Cómo ___ usted?' }) + person(['abuela-lupe', 'Lupe', 'f'], { tag: '?' })), options: shuffle(['¿Cómo se llama usted?', '¿Cómo te llamas usted?', '¿Cómo se llamas usted?']), answer: '¿Cómo se llama usted?', x: plain(why.ud) }; },
      () => { const a = P[3], am = a[2] === 'f' ? 'Mi amiga' : 'Mi amigo'; return { kind: 'type', sentence: am + ' ___ ' + a[1] + '.', answers: ['se llama'], pic: scene(person(P[2], { bubble: am + ' ___ ' + a[1] + '.' }) + person(a, { hi: true })), nl: L(P[2][1] + ' stelt ' + (a[2] === 'f' ? 'haar vriendin' : 'zijn vriend').replace(/^(haar|zijn)/, P[2][2] === 'f' ? 'haar' : 'zijn') + ' voor.', P[2][1] + ' presenta a ' + (a[2] === 'f' ? 'su amiga' : 'su amigo') + '.'), x: plain(why.el) }; },
      () => { const a = P[5]; return { kind: 'type', sentence: '¿Cómo ___ tú?', answers: ['te llamas'], pic: scene(person(P[4], { bubble: '¿Cómo ___ tú?' }) + person(a, { tag: '?' })), nl: L('Ze vraagt het aan hem.', 'Le pregunta a él.'), x: plain(why.tu) }; }
    ];
    mk.slice(0, n).forEach(f => out.push(Object.assign({ tag: t, skill: 'grammar', speakAnswer: true, picKind: 'people' }, f())));
    // het lege gat in de spreekballon is het gat van de zin: na het antwoord staat de zin compleet in de feedback
    return shuffle(out);
  }

  /* ---------- 💗 gustar: iemand met een hartje (of niet) en één of meer dingen ---------- */
  const FOOD = {
    mango: ['el', 'los', 'mangos', '#f6a623'], taco: ['el', 'los', 'tacos', '#e9b45a'], tamal: ['el', 'los', 'tamales', '#d9c07a'],
    manzana: ['la', 'las', 'manzanas', '#e2412f'], fresa: ['la', 'las', 'fresas', '#e2557f'], 'café': ['el', '', '', '#7a5233'], chocolate: ['el', '', '', '#6b3e26']
  };
  function foodSvg(f) {
    const c = FOOD[f][3];
    const shapes = {
      mango: '<ellipse cx="20" cy="22" rx="14" ry="11" fill="' + c + '" transform="rotate(-25 20 22)"/><path d="M26 10q4-6 9-4" stroke="#4f9d4a" stroke-width="3" fill="none"/>',
      taco: '<path d="M4 30a16 16 0 0 1 32 0z" fill="' + c + '"/><path d="M7 28q5-10 13-3q7-8 13 3" fill="#6cc066"/><circle cx="14" cy="24" r="2.4" fill="#e2412f"/><circle cx="25" cy="23" r="2.4" fill="#e2412f"/>',
      tamal: '<path d="M8 32 L20 6 L32 32z" fill="#c9b26a"/><path d="M12 30 L20 12 L28 30z" fill="' + c + '"/><path d="M20 6v26" stroke="#a88f4a" stroke-width="1.2"/>',
      manzana: '<circle cx="15" cy="22" r="10" fill="' + c + '"/><circle cx="25" cy="22" r="10" fill="' + c + '"/><path d="M20 12q0-6 4-8" stroke="#7a5233" stroke-width="2" fill="none"/><ellipse cx="26" cy="8" rx="5" ry="2.6" fill="#4f9d4a"/>',
      fresa: '<path d="M20 37 C9 29 6 19 9 14 Q20 9 31 14 C34 19 31 29 20 37z" fill="' + c + '"/><path d="M11 13 L15 7 L18 12 L20 5 L22 12 L25 7 L29 13 Q20 16 11 13z" fill="#4f9d4a"/><circle cx="15" cy="20" r="1.1" fill="#ffe9a8"/><circle cx="24" cy="21" r="1.1" fill="#ffe9a8"/><circle cx="19" cy="27" r="1.1" fill="#ffe9a8"/><circle cx="14" cy="26" r="1" fill="#ffe9a8"/><circle cx="25" cy="28" r="1" fill="#ffe9a8"/>',
      'café': '<rect x="8" y="12" width="20" height="20" rx="4" fill="#fffaf0" stroke="#3a78d6" stroke-width="2.4"/><path d="M28 16h3a4 4 0 0 1 0 9h-3" stroke="#3a78d6" stroke-width="2.4" fill="none"/><rect x="10" y="14" width="16" height="5" rx="2" fill="' + c + '"/><path d="M14 9q-2-3 0-6M20 9q-2-3 0-6" stroke="#9aa0a8" stroke-width="1.4" fill="none"/>',
      chocolate: '<rect x="6" y="8" width="28" height="24" rx="3" fill="' + c + '"/><path d="M15 8v24M25 8v24M6 16h28M6 24h28" stroke="#4a2a18" stroke-width="1.2"/>'
    };
    return '<svg viewBox="0 0 40 40" width="46" height="46" aria-hidden="true">' + shapes[f] + '</svg>';
  }
  const heart = like => '<svg viewBox="0 0 40 36" width="40" height="36" aria-hidden="true"><path d="M20 34 C6 24 2 17 2 11 a9 9 0 0 1 18-3 a9 9 0 0 1 18 3 c0 6-4 13-18 23z" fill="' + (like ? '#e2557f' : '#b9bec7') + '"/>' + (like ? '' : '<path d="M8 6 L32 30" stroke="#c44545" stroke-width="4" stroke-linecap="round"/>') + '</svg>';
  function gustarScene(who, f, many, like, bubble) {
    const things = '<div class="gu-things">' + (many ? [0, 1, 2] : [0]).map(() => foodSvg(f)).join('') + '</div>';
    return '<div class="pic pic-people pic-gustar"><div class="pp-row">' + person(who, { tag: false, bubble }) +
      '<div class="gu-side">' + heart(like) + things + '<div class="gu-lbl" lang="es">' + (many ? FOOD[f][1] + ' ' + FOOD[f][2] : FOOD[f][0] + ' ' + f) + '</div></div></div></div>';
  }
  function gustarSent(pron, f, many, like) {
    const art = many ? FOOD[f][1] + ' ' + FOOD[f][2] : FOOD[f][0] + ' ' + f;
    return (like ? '' : 'No ') + (like ? pron[0].toUpperCase() + pron.slice(1) : pron) + ' ' + (many ? 'gustan' : 'gusta') + ' ' + art + '.';
  }
  function gustarItems(n = 8) {
    const out = [], P = shuffle(PEOPLE);
    const countable = Object.keys(FOOD).filter(f => FOOD[f][1]), all = Object.keys(FOOD);
    for (let i = 0; out.length < n && i < 40; i++) {
      const who = P[out.length % P.length], k = out.length % 4;
      const f = k === 0 || k === 2 ? rnd(countable) : rnd(all), many = !!FOOD[f][1] && (k === 0 || (k !== 1 && Math.random() < 0.5)), like = k !== 3 || Math.random() < 0.3;
      const x = plain((many ? L('Meer dan één → <b>gustan</b>. ', 'Más de una cosa → <b>gustan</b>. ') : L('Eén ding → <b>gusta</b>. ', 'Una cosa → <b>gusta</b>. ')) + L('Na gustar komt altijd het lidwoord: <i>', 'Después de gustar siempre va el artículo: <i>') + (many ? FOOD[f][1] + ' ' + FOOD[f][2] : FOOD[f][0] + ' ' + f) + '</i>.');
      if (k === 1) { // spreekballon: zelf zeggen (me gusta)
        const good = gustarSent('me', f, many, like);
        const gap = good.replace(/^(No me|Me) (gusta|gustan)/, '___');
        out.push({ kind: 'type', sentence: gap, answers: [good.match(/^(No me|Me) (gustan|gusta)/)[0]], pic: gustarScene(who, f, many, like, gap), nl: L(who[1] + (like ? ' vertelt wat ' + (who[2] === 'm' ? 'hij' : 'ze') + ' lekker vindt.' : ' vertelt wat ' + (who[2] === 'm' ? 'hij' : 'ze') + ' níet lekker vindt.'), who[1] + (like ? ' cuenta qué le gusta.' : ' cuenta qué no le gusta.')), tag: 'gustar', skill: 'grammar', speakAnswer: true, x, picKind: 'gustar' });
        continue;
      }
      const good = gustarSent('le', f, many, like);
      const art = many ? FOOD[f][1] + ' ' + FOOD[f][2] : FOOD[f][0] + ' ' + f, bare = many ? FOOD[f][2] : f;
      const wrong = [(like ? 'Le' : 'No le') + ' ' + (many ? 'gusta' : 'gustan') + ' ' + art + '.', (like ? 'Le' : 'No le') + ' ' + (many ? 'gustan' : 'gusta') + ' ' + bare + '.', like ? (who[2] === 'f' ? 'Ella' : 'Él') + ' ' + (many ? 'gustan' : 'gusta') + ' ' + art + '.' : 'Le ' + (many ? 'gustan' : 'gusta') + ' ' + art + '.'];
      out.push({ kind: 'mc', q: L('Wat zie je? Kies de goede zin over ' + who[1] + '.', '¿Qué ves? Elige la frase correcta sobre ' + who[1] + '.'), pic: gustarScene(who, f, many, like), options: shuffle([good].concat(shuffle(wrong).slice(0, 2))), answer: good, tag: 'gustar', skill: 'grammar', speakAnswer: true, x: x + (like ? '' : L(' Niet lekker: «No» vooraan.', ' No le gusta: «No» al principio.')), picKind: 'gustar' });
    }
    return out;
  }
  /* ---------- 🧭 ser of estar: iemand met een plaatje ernaast (gevoel, beroep, vlag) of een straatje met een speld ----------
     Andere aanpak voor ser/estar (Lupe-rapport 22 dec: 36% goed, alleen de beslisregel geprobeerd): niet redeneren
     maar kijken. Een tekening van een gevoel (Zzz, thermometer, zonnetje) = hoe het nu is → estar. Een beroep of
     een vlag = wie of wat iemand is → ser. Een speld op de kaart = waar iets staat → estar. ⚠️ Een feest = ser. */
  const BADGE = {
    cansado: '<text x="6" y="30" font-size="20" font-weight="800" fill="#3a78d6" font-family="sans-serif">Z</text><text x="20" y="20" font-size="14" font-weight="800" fill="#5f8fe0" font-family="sans-serif">z</text><text x="29" y="12" font-size="10" font-weight="800" fill="#8fb0ee" font-family="sans-serif">z</text><path d="M8 38q6-4 12 0" stroke="#3a78d6" stroke-width="2" fill="none"/>',
    enfermo: '<rect x="17" y="4" width="7" height="24" rx="3.5" fill="#fffaf0" stroke="#9aa0a8" stroke-width="1.6"/><rect x="19" y="12" width="3" height="16" fill="#e2412f"/><circle cx="20.5" cy="31" r="6" fill="#e2412f"/><path d="M28 9h5M28 15h4M28 21h5" stroke="#9aa0a8" stroke-width="1.4"/>',
    contento: '<circle cx="20" cy="20" r="11" fill="#f6c343"/><g stroke="#f6a623" stroke-width="2.4" stroke-linecap="round"><path d="M20 2v4M20 34v4M2 20h4M34 20h4M7 7l3 3M30 30l3 3M7 33l3-3M30 10l3-3"/></g><circle cx="16" cy="18" r="1.6" fill="#5b4a2e"/><circle cx="24" cy="18" r="1.6" fill="#5b4a2e"/><path d="M15 23q5 5 10 0" stroke="#5b4a2e" stroke-width="1.8" fill="none" stroke-linecap="round"/>',
    medico: '<path d="M10 4v12a10 10 0 0 0 20 0V4" stroke="#5b6b7a" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M20 26v4a6 6 0 0 0 12 0v-6" stroke="#5b6b7a" stroke-width="2.6" fill="none"/><circle cx="32" cy="22" r="4" fill="#3a78d6"/><circle cx="10" cy="4" r="2" fill="#5b6b7a"/><circle cx="30" cy="4" r="2" fill="#5b6b7a"/>',
    cocinero: '<path d="M10 26 C2 24 3 12 11 13 C11 5 22 3 24 10 C30 6 38 13 32 20 C34 23 32 26 30 26z" fill="#fffaf0" stroke="#c9ccd2" stroke-width="1.6"/><rect x="11" y="25" width="19" height="9" rx="2" fill="#fffaf0" stroke="#c9ccd2" stroke-width="1.6"/>',
    mexico: '<rect x="3" y="9" width="11" height="22" fill="#1f7a43"/><rect x="14" y="9" width="12" height="22" fill="#fff"/><rect x="26" y="9" width="11" height="22" fill="#c8202f"/><circle cx="20" cy="20" r="3" fill="#a8742a"/>',
    colombia: '<rect x="3" y="9" width="34" height="11" fill="#f6c800"/><rect x="3" y="20" width="34" height="5.5" fill="#1d4fa0"/><rect x="3" y="25.5" width="34" height="5.5" fill="#c8202f"/>',
    argentina: '<rect x="3" y="9" width="34" height="7.3" fill="#74acdf"/><rect x="3" y="16.3" width="34" height="7.4" fill="#fff"/><rect x="3" y="23.7" width="34" height="7.3" fill="#74acdf"/><circle cx="20" cy="20" r="2.6" fill="#f6b40e"/>',
    fiesta: '<path d="M10 24v14M22 20v18M31 26v12" stroke="#9aa0a8" stroke-width="1"/><ellipse cx="10" cy="15" rx="6" ry="8" fill="#e2557f"/><ellipse cx="22" cy="11" rx="6" ry="8" fill="#3a78d6"/><ellipse cx="31" cy="18" rx="5.5" ry="7.5" fill="#f6c343"/>'
  };
  const badgeSvg = k => '<svg viewBox="0 0 40 40" width="46" height="46" aria-hidden="true">' + BADGE[k] + '</svg>';
  const FLAGBOX = k => '<svg viewBox="0 0 40 40" width="46" height="46" aria-hidden="true"><rect x="2" y="8" width="36" height="24" rx="3" fill="#fff" stroke="#c9ccd2"/>' + BADGE[k] + '</svg>';
  // [badge, mannelijk, vrouwelijk, ser|estar, nl, waarom]
  const SE = {
    cansado: ['cansado', 'cansada', 'estar', 'moe', 'hoe het nú met iemand gaat (moe) → estar'],
    enfermo: ['enfermo', 'enferma', 'estar', 'ziek', 'hoe het nú met iemand gaat (ziek) → estar'],
    contento: ['contento', 'contenta', 'estar', 'blij', 'een gevoel van nu (blij) → estar'],
    medico: ['médico', 'médica', 'ser', 'arts', 'wat iemand is (beroep) → ser, zonder un/una'],
    cocinero: ['cocinero', 'cocinera', 'ser', 'kok', 'wat iemand is (beroep) → ser, zonder un/una'],
    mexico: ['de México', 'de México', 'ser', 'uit Mexico', 'waar iemand vandaan komt → ser de'],
    colombia: ['de Colombia', 'de Colombia', 'ser', 'uit Colombia', 'waar iemand vandaan komt → ser de'],
    argentina: ['de Argentina', 'de Argentina', 'ser', 'uit Argentinië', 'waar iemand vandaan komt → ser de']
  };
  const SE_ES = {
    estar: 'cómo está ahora → estar', ser: 'qué o quién es, o de dónde es → ser'
  };
  function seScene(who, k, bubble) {
    const flag = /mexico|colombia|argentina/.test(k), w = SE[k] ? (who[2] === 'f' ? SE[k][1] : SE[k][0]) : '';
    return '<div class="pic pic-people pic-se"><div class="pp-row">' + person(who, { tag: false, bubble }) +
      '<div class="gu-side se-side se-' + (SE[k] ? SE[k][2] : 'ser') + '">' + (flag ? FLAGBOX(k) : badgeSvg(k)) + '<div class="gu-lbl" lang="es">' + esc(w) + '</div></div></div></div>';
  }
  /** Zin bij een plaatje: «Está cansada.» / «Es médico.» */
  const seSent = (who, k) => (SE[k][2] === 'estar' ? 'Está ' : 'Es ') + (who[2] === 'f' ? SE[k][1] : SE[k][0]) + '.';
  const seWhy = (who, k) => plain(L('Kijk naar het plaatje: ' + SE[k][4] + '. ', 'Mira el dibujo: ' + SE_ES[SE[k][2]] + '. ') + (SE[k][2] === 'estar' ? L('🧠 eSTar = hoe je erbij STaat.', '🧠 eSTar = cómo estás ahora.') : L('🧠 ser = wie je bent, dat verandert niet zomaar.', '🧠 ser = quién eres.')));
  /** Eén vraag bij een plaatje. type: true = zelf typen (Es/Está), anders kiezen. */
  function seItem(who, k, type) {
    const good = seSent(who, k), wrong = (SE[k][2] === 'estar' ? 'Es ' : 'Está ') + good.replace(/^(Es|Está) /, '');
    const base = { tag: 'ser-estar', skill: 'grammar', speakAnswer: true, picKind: 'ser-estar', x: seWhy(who, k) };
    if (type) {
      const gap = good.replace(/^(Está|Es)/, '___');
      return Object.assign(base, { kind: 'type', sentence: gap, answers: [good.split(' ')[0]], pic: seScene(who, k, gap), nl: L(who[1] + ' is ' + SE[k][3] + '.', who[1] + ': ' + SE[k][3]) });
    }
    const extra = SE[k][2] === 'ser' && !/^de /.test(SE[k][0]) ? 'Es un' + (who[2] === 'f' ? 'a ' : ' ') + good.replace(/^Es /, '') : 'Estás ' + good.replace(/^(Es|Está) /, '');
    return Object.assign(base, { kind: 'mc', q: L('Kijk naar ' + who[1] + '. Wat zeg je?', 'Mira a ' + who[1] + '. ¿Qué dices?'), pic: seScene(who, k), options: shuffle([good, wrong, extra]), answer: good });
  }
  /** Straatje: «¿Dónde ___ el banco?» → está (een plek is altijd estar). */
  function seStreet() {
    const row = randomRow(), p = row[1];
    return { kind: 'type', sentence: '¿Dónde ___ ' + withArt(p) + '?', answers: ['está'], pic: streetPic(row, { hi: 1 }), nl: L('Waar is ' + NL[p] + '?', '¿Dónde está?'), tag: 'ser-estar', skill: 'grammar', speakAnswer: true, picKind: 'ser-estar',
      x: plain(L('De speld wijst een plek aan: waar iets staat → <b>está</b>. Nooit «¿Dónde es…?» bij een gebouw.', 'El alfiler marca un lugar: dónde está algo → <b>está</b>.')) };
  }
  /** ⚠️ Uitzondering: een feest «is» ergens (ser). */
  function seParty() {
    const p = rnd(['parque', 'restaurante', 'museo']);
    return { kind: 'mc', q: L('⚠️ Uitzondering: waar is het feest?', '⚠️ Excepción: ¿dónde es la fiesta?'), pic: '<div class="pic pic-people pic-se"><div class="pp-row"><div class="gu-side se-side se-ser">' + badgeSvg('fiesta') + '<div class="gu-lbl" lang="es">la fiesta</div></div>' + streetPic([p, 'farmacia', 'banco'].filter((x, i, a) => a.indexOf(x) === i), { hi: 0 }).replace('class="pic ', 'class="') + '</div></div>',
      options: shuffle(['La fiesta es en el ' + p + '.', 'La fiesta está en el ' + p + '.']), answer: 'La fiesta es en el ' + p + '.', tag: 'ser-estar', skill: 'grammar', speakAnswer: true, picKind: 'ser-estar',
      x: plain(L('⚠️ Uitzondering: een feest of evenement «vindt plaats» → <b>es</b>. Reden: het gaat om wanneer en waar iets gebeurt, niet om waar een ding staat.', '⚠️ Excepción: una fiesta «tiene lugar» → <b>es</b>.')) };
  }
  function serEstarItems(n = 8) {
    const P = shuffle(PEOPLE), feel = shuffle(['cansado', 'enfermo', 'contento']), who = shuffle(['medico', 'cocinero', 'mexico', 'colombia', 'argentina']);
    const plan = [[feel[0], 0], [who[0], 0], [feel[1], 1], [who[1], 1], 'street', [who[2], 0], [feel[2], 1], 'party'];
    return shuffle(plan.slice(0, n).map((x, i) => x === 'street' ? seStreet() : x === 'party' ? seParty() : seItem(P[i % P.length], x[0], !!x[1])));
  }
  /** Vaste oefening met een plaatje (veld picKey in de lesstof): 'se:<plaatje>:<persoon-id>'. */
  function byKey(key) {
    if (/^rx:/.test(key || '')) return rxByKey(key);
    if (/^pr:/.test(key || '')) return PR[key.slice(3)] ? prScene(key.slice(3)) : '';
    const m = /^se:(\w+):([\w-]+)$/.exec(key || ''); if (!m || !SE[m[1]]) return '';
    const who = PEOPLE.find(p => p[0] === m[2]) || PEOPLE[0];
    return seScene(who, m[1]);
  }
  /* ---------- ⏰ wederkerend (me levanto): iemand met een plaatje van de dagelijkse routine ----------
     Andere aanpak (Lupe-rapport 29 dec: reflexive 36%, al geprobeerd: beslisregel, dictee, koppelkaart): niet nadenken
     over «-se» maar kijken wie het doet. Eén persoon die zelf praat → me, je kijkt naar één ander → se …-a, twee mensen
     → se …-an, samen → nos …-amos. Staat er «tengo que» in de spreekballon, dan plakt het woordje erachter (levantarme). */
  const RX = {
    levantarse: ['levantarme', ['me levanto', 'te levantas', 'se levanta', 'nos levantamos', 'se levantan'], 'opstaan', '<path d="M4 30h32v6H4z" fill="#c79a6a"/><rect x="6" y="24" width="12" height="6" rx="3" fill="#fffaf0" stroke="#c9ccd2"/><circle cx="28" cy="12" r="6" fill="#f6c343"/><path d="M28 2v3M28 19v3M18 12h3M35 12h3M21 5l2 2M33 17l2 2M21 19l2-2M33 7l2-2" stroke="#f6a623" stroke-width="1.6" stroke-linecap="round"/>'],
    despertarse: ['despertarme', ['me despierto', 'te despiertas', 'se despierta', 'nos despertamos', 'se despiertan'], 'wakker worden', '<circle cx="20" cy="22" r="12" fill="#fffaf0" stroke="#e2412f" stroke-width="3"/><path d="M20 15v7l5 3" stroke="#5b4a2e" stroke-width="2" stroke-linecap="round" fill="none"/><circle cx="9" cy="9" r="4" fill="#e2412f"/><circle cx="31" cy="9" r="4" fill="#e2412f"/><path d="M12 34l-3 4M28 34l3 4" stroke="#e2412f" stroke-width="2.4" stroke-linecap="round"/>'],
    ducharse: ['ducharme', ['me ducho', 'te duchas', 'se ducha', 'nos duchamos', 'se duchan'], 'douchen', '<path d="M8 6h14a6 6 0 0 1 6 6v2" stroke="#9aa0a8" stroke-width="2.6" fill="none"/><path d="M20 14h16l-3 4H23z" fill="#9aa0a8"/><g stroke="#3a78d6" stroke-width="2" stroke-linecap="round"><path d="M24 22l-2 5M29 22l-1 6M34 22l0 5M26 31l-1 4M32 31l0 4"/></g>'],
    cepillarse: ['cepillarme los dientes', ['me cepillo los dientes', 'te cepillas los dientes', 'se cepilla los dientes', 'nos cepillamos los dientes', 'se cepillan los dientes'], 'tanden poetsen', '<rect x="4" y="22" width="26" height="5" rx="2.5" fill="#3a78d6" transform="rotate(-25 17 24)"/><rect x="24" y="9" width="10" height="7" rx="2" fill="#fffaf0" stroke="#9aa0a8" transform="rotate(-25 29 12)"/><circle cx="33" cy="6" r="2.4" fill="#bfe3f7"/><circle cx="36" cy="12" r="1.8" fill="#bfe3f7"/>'],
    vestirse: ['vestirme', ['me visto', 'te vistes', 'se viste', 'nos vestimos', 'se visten'], 'zich aankleden', '<path d="M13 6 L4 12 L8 19 L12 17 V36 H28 V17 L32 19 L36 12 L27 6 Q20 11 13 6z" fill="#e2557f" stroke="#b33d62" stroke-width="1.2"/><path d="M16 6 Q20 13 24 6" fill="#fffaf0"/>'],
    acostarse: ['acostarme', ['me acuesto', 'te acuestas', 'se acuesta', 'nos acostamos', 'se acuestan'], 'naar bed gaan', '<path d="M4 30h32v6H4z" fill="#7a6a9e"/><rect x="6" y="24" width="12" height="6" rx="3" fill="#fffaf0" stroke="#c9ccd2"/><path d="M30 4a9 9 0 1 0 6 14a8 8 0 0 1-6-14z" fill="#f6d36a"/><text x="20" y="14" font-size="8" font-weight="800" fill="#8fb0ee" font-family="sans-serif">z</text>']
  };
  const rxBadge = (v, time) => '<div class="gu-side se-side se-estar rx-side"><svg viewBox="0 0 40 40" width="46" height="46" aria-hidden="true">' + RX[v][3] + '</svg>' + (time ? '<div class="rx-time">' + time + '</div>' : '') + '</div>';
  const rxScene = (people, v, time, bubble) => '<div class="pic pic-people pic-se"><div class="pp-row">' + people.map((p, i) => person(p, { tag: false, bubble: i === 0 ? bubble : undefined, hi: !bubble })).join('') + rxBadge(v, time) + '</div></div>';
  const RXWHY = [
    L('Je praat over jezelf → <b>me</b> + vorm op <b>-o</b>.', 'Hablas de ti → <b>me</b> + forma en <b>-o</b>.'), '',
    L('Je kijkt naar één ander → <b>se</b> + vorm van él/ella.', 'Miras a otra persona → <b>se</b> + forma de él/ella.'),
    L('Samen, met jezelf erbij → <b>nos</b> + <b>-amos/-imos</b>.', 'Juntos, contigo → <b>nos</b> + <b>-amos/-imos</b>.'),
    L('Twee anderen → <b>se</b> + vorm op <b>-n</b>.', 'Otras dos personas → <b>se</b> + forma en <b>-n</b>.')
  ];
  const cap = s => s[0].toUpperCase() + s.slice(1);
  function reflexiveItems(n = 8) {
    const P = shuffle(PEOPLE), V = shuffle(Object.keys(RX)), T = ['6:30', '7:00', '7:15', '22:30', '23:00', '8:00'];
    const base = { tag: 'reflexive', skill: 'grammar', speakAnswer: true, picKind: 'reflexive' };
    const mk = [
      i => { const v = V[i % V.length], f = RX[v][1][0], gap = '___ ' + (v === 'cepillarse' ? 'los dientes ' : '') + (v === 'acostarse' ? 'por la noche' : 'por la mañana') + '.';
        return { kind: 'type', sentence: gap, answers: [cap(f.replace(' los dientes', ''))], pic: rxScene([P[0]], v, v === 'acostarse' ? '23:00' : T[i % 3], gap), nl: L(P[0][1] + ' vertelt over de ochtend of avond.', P[0][1] + ' habla de su rutina.'), x: plain(RXWHY[0]) }; },
      i => { const v = V[i % V.length], good = cap(RX[v][1][2]) + '.';
        return { kind: 'mc', q: L('Wat doet ' + P[1][1] + '?', '¿Qué hace ' + P[1][1] + '?'), pic: rxScene([P[1]], v), options: shuffle([good, cap(RX[v][1][0]) + '.', cap(v.replace('se', '')) + (v === 'cepillarse' ? ' los dientes' : '') + '.']), answer: good, x: plain(RXWHY[2]) }; },
      i => { const v = V[i % V.length], good = RX[v][1][4];
        return { kind: 'type', sentence: P[2][1] + ' y ' + P[3][1] + ' ___' + (v === 'cepillarse' ? ' los dientes' : '') + '.', answers: [good.replace(' los dientes', '')], pic: rxScene([P[2], P[3]], v), nl: L('Wat doen ze allebei?', '¿Qué hacen los dos?'), x: plain(RXWHY[4]) }; },
      i => { const v = V[i % V.length], good = cap(RX[v][1][3]) + (v === 'cepillarse' ? '' : v === 'acostarse' ? ' a las once' : ' a las siete') + '.', bubble = '___';
        return { kind: 'mc', q: L(P[4][1] + ' en ' + P[5][1] + ' vertellen samen. Wat zeggen ze?', P[4][1] + ' y ' + P[5][1] + ' hablan juntos. ¿Qué dicen?'), pic: rxScene([P[4], P[5]], v, null, bubble), options: shuffle([good, good.replace(/^Nos \w+/, m => 'Se ' + RX[v][1][4].split(' ')[1]), cap(good.replace(/^Nos /, ''))]), answer: good, x: plain(RXWHY[3]) }; },
      i => { const v = V[(i + 1) % V.length], gap = 'Mañana tengo que ___ temprano.';
        return { kind: 'type', sentence: gap, answers: [RX[v][0].replace(' los dientes', '')], pic: rxScene([P[6]], v, '5:00', gap), nl: L('Met «tengo que» ervoor.', 'Con «tengo que» antes.'),
          x: plain(L('Er staat al een vervoegd werkwoord (<b>tengo que</b>) → infinitief met <b>me</b> erachter: ' + RX[v][0] + '.', 'Ya hay un verbo conjugado (<b>tengo que</b>) → infinitivo con <b>me</b> detrás.')) }; }
    ];
    const out = [];
    for (let i = 0; out.length < n; i++) out.push(Object.assign({}, base, mk[i % mk.length](i)));
    return shuffle(out);
  }
  /** Vaste oefening: 'rx:<werkwoord>:<cast-id>[,<cast-id>]:<tijd?>' */
  function rxByKey(key) {
    const m = /^rx:(\w+):([\w,-]+)(?::([\d:]+))?$/.exec(key || ''); if (!m || !RX[m[1]]) return '';
    const ppl = m[2].split(',').map(id => PEOPLE.find(p => p[0] === id) || PEOPLE[0]);
    return rxScene(ppl, m[1], m[3] || null);
  }
  /* ---------- 🐱 plaatswoorden: een kat bij een tafel (Lupe-rapport 29 dec: debajo ↔ encima verwisseld) ----------
     Kijken in plaats van vertalen: de kat zit op, onder, naast, achter of vóór de tafel. */
  const PR = {
    encima: ['encima de', 'op', [100, 38]], debajo: ['debajo de', 'onder', [100, 96]], lado: ['al lado de', 'naast', [190, 92]],
    detras: ['detrás de', 'achter', [112, 58]], delante: ['delante de', 'vóór', [112, 112]]
  };
  function cat(x, y, o = {}) {
    const s = o.s || 1, c = '#f2a65a';
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"' + (o.op ? ' opacity="' + o.op + '"' : '') + '>' +
      '<path d="M14 2 q14 -4 10 -16" stroke="' + c + '" stroke-width="4" fill="none" stroke-linecap="round"/>' +
      '<ellipse cx="0" cy="0" rx="17" ry="11" fill="' + c + '"/><circle cx="-16" cy="-12" r="10" fill="' + c + '"/>' +
      '<path d="M-24 -18 l2 -10 l7 7z M-10 -19 l1 -10 l-8 6z" fill="' + c + '"/>' +
      '<circle cx="-19" cy="-13" r="1.6" fill="#3a2a1a"/><circle cx="-12" cy="-13" r="1.6" fill="#3a2a1a"/><path d="M-17 -8 q1.5 1.5 3 0" stroke="#3a2a1a" stroke-width="1" fill="none"/>' +
      '<path d="M-6 -2 q4 4 0 8 M4 -2 q4 4 0 8" stroke="#d98a3e" stroke-width="2" fill="none"/></g>';
  }
  function table(cloth) {
    // cloth: tafelkleed dat tot bijna op de grond hangt, zodat je bij «detrás» alleen het kopje boven de tafel ziet
    const legs = '<rect x="48" y="62" width="8" height="46" fill="#8f5f33"/><rect x="144" y="62" width="8" height="46" fill="#8f5f33"/>';
    return '<g>' + legs + '<rect x="40" y="52" width="120" height="10" rx="3" fill="#b07a45"/>' + (cloth ? '<path d="M38 56 h124 v40 q-10 6 -20 0 q-10 6 -21 0 q-10 6 -21 0 q-10 6 -21 0 q-10 6 -21 0 q-10 6 -20 0z" fill="#3a6fb0"/><path d="M38 66 h124" stroke="#f6c343" stroke-width="2" stroke-dasharray="6 5"/>' : '') + '</g>';
  }
  function prScene(pos) {
    const [x, y] = PR[pos][2];
    let s = '<svg class="pic-pr" viewBox="0 0 220 128" width="260" height="151" role="img" aria-label="' + PR[pos][1] + '"><rect x="0" y="108" width="220" height="20" fill="#e8d9bf"/><rect x="0" y="0" width="220" height="108" fill="#f6efe2"/>';
    if (pos === 'detras') s += cat(x, y) + table(true);
    else if (pos === 'delante') s += '<g transform="translate(28 27) scale(.75)">' + table() + '</g>' + cat(x, y, { s: 1.35 });
    else s += table() + cat(x, y);
    return '<div class="pic pic-pr-w">' + s + '</svg></div>';
  }
  function prepItems(n = 8) {
    const keys = Object.keys(PR), out = [];
    for (let i = 0; out.length < n; i++) {
      const pos = keys[i % keys.length], good = 'El gato está ' + PR[pos][0] + ' la mesa.';
      const x = plain(L('Kijk waar de kat zit: ' + PR[pos][1] + ' de tafel → <b>' + PR[pos][0] + '</b>. 🧠 encima = boven-op, debajo = onder (de-BA-jo: naar beneden).', 'Mira dónde está el gato → <b>' + PR[pos][0] + '</b>.'));
      if (i % 3 === 2) out.push({ kind: 'type', sentence: 'El gato está ___ la mesa.', answers: [PR[pos][0]], pic: prScene(pos), nl: L('Waar zit de kat?', '¿Dónde está el gato?'), tag: 'prepositions', skill: 'grammar', speakAnswer: true, x, picKind: 'prep' });
      else {
        const wrong = shuffle(keys.filter(k => k !== pos)).slice(0, 2).map(k => 'El gato está ' + PR[k][0] + ' la mesa.');
        if (pos === 'debajo' && !wrong.some(w => /encima/.test(w))) wrong[0] = 'El gato está encima de la mesa.';
        if (pos === 'encima' && !wrong.some(w => /debajo/.test(w))) wrong[0] = 'El gato está debajo de la mesa.';
        out.push({ kind: 'mc', q: '¿Dónde está el gato?', pic: prScene(pos), options: shuffle([good].concat(wrong)), answer: good, tag: 'prepositions', skill: 'grammar', speakAnswer: true, x, picKind: 'prep' });
      }
    }
    return shuffle(out);
  }
  const MAKERS = { time: timeItems, contractions: placeItems, gustar: gustarItems, 'c|llamarse|pres': llamarseItems, 'ser-estar': serEstarItems, reflexive: reflexiveItems, prepositions: prepItems };
  /** Kan «Kijken en zeggen» bij dit onderwerp? */
  const has = key => on() && !!MAKERS[key];
  function items(key, n) { return has(key) ? MAKERS[key](n) : []; }
  /** Uitlegkaart vóór de ronde. */
  function intro(key) {
    if (key === 'time') return tl('<p>Je ziet een klok met de tijd eronder. Zeg wat je ziet, steeds in twee stappen:</p><p><b>1.</b> Is het uur 1? Dan <b>es la una</b>, anders <b>son las …</b><br><b>2.</b> Hoeveel minuten? :15 <b>y cuarto</b> · :30 <b>y media</b> · :45 <b>menos cuarto</b> van het vólgende uur.</p><p>🇲🇽 In Mexico hoor je ook <i>cuarto para las cuatro</i> (kwart voor vier).</p>',
      '<p>Ves un reloj con la hora debajo. Di lo que ves, siempre en dos pasos:</p><p><b>1.</b> ¿La hora es 1? Entonces <b>es la una</b>, si no <b>son las …</b><br><b>2.</b> ¿Cuántos minutos? :15 <b>y cuarto</b> · :30 <b>y media</b> · :45 <b>menos cuarto</b> de la hora siguiente.</p><p>🇲🇽 En México también se dice <i>cuarto para las cuatro</i>.</p>') + '<div class="pic-row">' + clock(15, 30, { size: 96 }) + clock(13, 15, { size: 96 }) + clock(15, 45, { size: 96 }) + '</div><p class="small muted pic-cap" lang="es">Son las tres y media · Es la una y cuarto · Son las cuatro menos cuarto</p>';
    if (key === 'contractions') return tl('<p>Je ziet een straatje. De roze speld staat bij de plek waar de vraag over gaat. Kijk wat ernaast staat en let op het woordje ervoor:</p><p><i>el</i> banco → al lado <b>del</b> banco (de + el = del)<br><i>la</i> farmacia → al lado <b>de la</b> farmacia (niets plakken)</p><p>Loopt er iemand ergens heen? Dan: <i>Va <b>al</b> mercado</i> (a + el = al) · <i>Va <b>a la</b> iglesia</i>.</p>',
      '<p>Ves una calle. El alfiler rosa está en el lugar de la pregunta. Mira qué hay al lado y fíjate en la palabrita de antes:</p><p><i>el</i> banco → al lado <b>del</b> banco (de + el = del)<br><i>la</i> farmacia → al lado <b>de la</b> farmacia (nada se junta)</p><p>¿Alguien va a algún lugar? Entonces: <i>Va <b>al</b> mercado</i> (a + el = al) · <i>Va <b>a la</b> iglesia</i>.</p>') + streetPic(['banco', 'farmacia', 'parque'], { hi: 1 });
    if (key === 'c|llamarse|pres') return tl('<p>Je ziet mensen met een naamkaartje en soms een spreekballon. Kijk eerst <b>wie</b> er praat en <b>over wie</b>:</p><p>over jezelf → <b>me llamo</b> · tegen een ander → <b>te llamas</b> · over hem/haar of tegen <i>usted</i> → <b>se llama</b><br>samen over jullie → <b>nos llamamos</b> · over twee anderen → <b>se llaman</b></p>',
      '<p>Ves personas con una etiqueta y a veces un globo de diálogo. Mira primero <b>quién</b> habla y <b>de quién</b>:</p><p>de ti → <b>me llamo</b> · a otra persona → <b>te llamas</b> · de él/ella o a <i>usted</i> → <b>se llama</b><br>juntos de ustedes → <b>nos llamamos</b> · de otros dos → <b>se llaman</b></p>') + scene(person(PEOPLE[0], { bubble: '¡Hola! Me llamo Sofía.' }) + person(PEOPLE[1], { hi: true }), 'pp-small') + '<p class="small muted pic-cap" lang="es">Me llamo Sofía. · Él se llama Mateo.</p>';
    if (key === 'ser-estar') return tl('<p>Niet nadenken over regels, maar <b>kijken</b>. Naast iemand staat een tekening:</p><p>😴 🤒 ☀️ een gevoel of toestand van <b>nu</b> → <b>está</b> (está cansada, está enfermo, está contenta)<br>🩺 👨‍🍳 🚩 een beroep of een vlag: <b>wie</b> iemand is → <b>es</b> (es médico, es de México)<br>📍 een speld op de kaart: <b>waar</b> iets staat → <b>está</b> (¿Dónde está el banco?)</p><p>⚠️ Uitzondering: 🎈 een feest «is» ergens: <i>La fiesta <b>es</b> en el parque.</i> Reden: een feest vindt plaats, het staat nergens.</p>',
      '<p>No pienses en reglas: <b>mira</b>. Al lado de cada persona hay un dibujo:</p><p>😴 🤒 ☀️ cómo está <b>ahora</b> → <b>está</b> (está cansada, está enfermo)<br>🩺 👨‍🍳 🚩 una profesión o una bandera: <b>quién</b> es → <b>es</b> (es médico, es de México)<br>📍 un alfiler en el mapa: <b>dónde</b> está algo → <b>está</b></p><p>⚠️ Excepción: 🎈 <i>La fiesta <b>es</b> en el parque.</i> Una fiesta tiene lugar.</p>') + '<div class="se-intro">' + seScene(PEOPLE[2], 'cansado') + seScene(PEOPLE[1], 'medico') + '</div><p class="small muted pic-cap" lang="es">Lucía está cansada. · Mateo es médico.</p>';
    if (key === 'reflexive') return tl('<p>Je ziet wie er iets doet en een tekening van wat: ☀️ opstaan, ⏰ wakker worden, 🚿 douchen, 🪥 tanden poetsen, 👕 aankleden, 🌙 naar bed. Kijk eerst <b>wie</b>:</p><p>praat iemand over zichzelf → <b>me</b> levanto · één ander → <b>se</b> levanta · twee anderen → <b>se</b> levantan · samen → <b>nos</b> levantamos</p><p>Staat er <b>tengo que</b> (of quiero, voy a) vóór? Dan plakt het woordje erachter: <i>Tengo que levantar<b>me</b>.</i></p><p>⚠️ Uitzondering: me desp<b>ie</b>rto, me ac<b>ue</b>sto, me v<b>i</b>sto veranderen hun klinker (stamwisselaars). Reden: dezelfde laars als bij querer en poder.</p>',
      '<p>Ves quién hace algo y un dibujo de qué. Mira primero <b>quién</b>:</p><p>habla de sí → <b>me</b> levanto · otra persona → <b>se</b> levanta · dos personas → <b>se</b> levantan · juntos → <b>nos</b> levantamos</p><p>¿Hay <b>tengo que</b> antes? Entonces va detrás: <i>Tengo que levantar<b>me</b>.</i></p>') + rxScene([PEOPLE[0]], 'levantarse', '7:00', '¡Me levanto a las siete!');
    if (key === 'prepositions') return tl('<p>Je ziet een kat en een tafel. Zeg waar de kat zit:</p><p><b>encima de</b> = op · <b>debajo de</b> = onder · <b>al lado de</b> = naast · <b>detrás de</b> = achter · <b>delante de</b> = vóór</p><p>🧠 de-<b>BA</b>-jo klinkt als «naar beneden». En<b>ci</b>ma: denk aan de top (cima) van een berg.</p><p>Let op: bij een woord met <i>el</i> wordt het <b>debajo del</b> sofá (de + el = del), net als bij al/del.</p>',
      '<p>Ves un gato y una mesa. Di dónde está el gato:</p><p><b>encima de</b> · <b>debajo de</b> · <b>al lado de</b> · <b>detrás de</b> · <b>delante de</b></p><p>⚠️ Con <i>el</i>: <b>debajo del</b> sofá.</p>') + '<div class="pic-row">' + prScene('encima') + prScene('debajo') + '</div><p class="small muted pic-cap" lang="es">encima de la mesa · debajo de la mesa</p>';
    if (key === 'gustar') return tl('<p>Je ziet iemand met een hartje (lekker) of een doorgestreept hartje (niet lekker), en één of meer dingen. Kijk naar het aantal:</p><p>één ding → <b>le gusta el</b> mango · meer dingen → <b>le gustan los</b> mangos<br>Het lidwoord komt er altijd bij. Niet lekker? <b>No</b> vooraan: <i>No le gustan las fresas.</i></p>',
      '<p>Ves a alguien con un corazón (le gusta) o un corazón tachado (no le gusta), y una o más cosas. Fíjate en cuántas son:</p><p>una cosa → <b>le gusta el</b> mango · más cosas → <b>le gustan los</b> mangos<br>Siempre con artículo. ¿No le gusta? <b>No</b> al principio: <i>No le gustan las fresas.</i></p>') + gustarScene(PEOPLE[1], 'mango', true, true);
    return '';
  }
  /** Plaatje bij een gewone oefening: een klok bij klokkijken als er een tijd in de vraag staat. */
  function forItem(it) {
    if (!on() || !it || it.pic) return '';
    if (it.picKey) return byKey(it.picKey);
    if (it.tag !== 'time') return '';
    const t = timeIn([it.q, it.prompt, it.nl, it.audio ? '' : ''].filter(Boolean).join(' '));
    return t ? clockPic(t[0], t[1]) : '';
  }

  S.Pic = { PEOPLE, FOOD, SE, RX, PR, reflexiveItems, prepItems, gustarItems, llamarseItems, serEstarItems, byKey, has, items, intro, forItem, clock, clockPic, street, streetPic, timeEs, timeWrong, timeWhy, timeIn, parts, randomRow, deArt, aArt, PLACES, NL };
})(window.SPT);
