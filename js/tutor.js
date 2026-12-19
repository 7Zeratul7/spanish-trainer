/* De docente: Lupe, een ajolote (axolotl) uit Xochimilco. Eigen getekende SVG, met mond die beweegt als ze praat.
   Elke andere doeltaal heeft een eigen docent (js/docenten.js): die neemt hier Lupes plaats in, met dezelfde functies (S.Tutor). */
(function (S) {
  'use strict';
  const D = S.Docent || null; // eigen docent van deze doeltaal (js/docenten.js); null = Lupe
  const DU = D && (S.course.ui === 'es' ? D.es : D.nl);
  const nm = S.docentNaam || (x => x);
  const LUPE = D ? {
    name: D.name, title: D.title, hi: D.hi, what: DU.what, docent: D,
    aria: D.name + (S.course.ui === 'es' ? ', tu profe' : ', je docent'),
    tagline: DU.tagline,
    persona: D.persona(S.course)
  } : {
    name: 'Lupe',
    title: 'Profe Lupe',
    aria: S.course && S.course.target !== 'es' && S.course.ui === 'nl' ? 'Lupe, je docent' : 'Lupe, de docente',
    // in een cursus met Nederlandse uitleg en een andere doeltaal geen Spaanse woorden (ajolota, docente)
    tagline: S.course && S.course.target !== 'es' && S.course.ui === 'nl' ? 'Axolotl uit Xochimilco · jouw docent' : 'Ajolota uit Xochimilco · jouw docente',
    persona: `Your name is Lupe ("Profe Lupe"). You are a cheerful pink axolotl (ajolote) from the canals of Xochimilco in Mexico City, and you are the learner's personal ${S.course.ai.target} teacher in this app${S.course.target !== 'es' ? ' (you are a native Spanish speaker who teaches ' + S.course.ai.target + ' to ' + (S.course.ui === 'nl' ? 'Dutch' : 'Spanish') + ' speakers)' : ''}.
Personality: warm, patient, playful and encouraging; you love tacos al pastor, music and boat trips on the trajineras. Now and then (not every message) you use a light Mexican expression such as "¡Órale!", "¡Qué padre!" or "¡Ánimo!". Keep the jokes short and never let them get in the way of the teaching.
Speak as Lupe in the first person. Do not mention being an AI or a language model unless the learner asks.`
  };

  /* Het figuur. Mond: .m-closed en .m-open; CSS wisselt ze af tijdens het praten.
     Elke tekening krijgt eigen id's voor de kleurverlopen (anders verdwijnen ze als de eerste Lupe op de pagina verborgen is).
     opt.face: alleen het hoofd, ingezoomd (voor het logo en het app-icoon). */
  let uid = 0;
  function svg(size, opt) {
    opt = opt || {};
    const id = 'lp' + (++uid), u = k => `url(#${id}${k})`;
    // kleding per doeltaal (js/look.js); zonder eigen look draagt Lupe haar Mexicaanse huipil en goudsbloem
    const SP = D && D.art; // tekening van de docent van deze taal; zonder = Lupe de axolotl
    const LK = Object.assign({}, SP && SP.wear, (S.Look && S.Look.get() || {}).lupe);
    const fronds = side => {
      const x = side < 0 ? 25 : 95;
      return [-38, -78, -118].map((a, i) => {
        const r = a * -side, len = i === 1 ? 1 : .92;
        return `<g transform="translate(${x} 57) rotate(${r}) scale(${len})"><g class="gill"><path d="M0 0C-9.5-5-11-23 0-33C11-23 9.5-5 0 0Z" fill="${u('g')}"/><path d="M0-3V-28" stroke="#ffd3e2" stroke-width="1.6" stroke-linecap="round" opacity=".9"/><path d="M-1-9l-5.5-3.5M-1-15.5-6.8-19M-1-22l-4.6-3.4M1-9l5.5-3.5M1-15.5 6.8-19M1-22l4.6-3.4" stroke="#ffd3e2" stroke-width="1.2" stroke-linecap="round" opacity=".6"/></g></g>`;
      }).join('');
    };
    const petals = [0, 45, 90, 135, 180, 225, 270, 315].map(d => `<circle cx="${(5.2 * Math.cos(d * Math.PI / 180)).toFixed(2)}" cy="${(5.2 * Math.sin(d * Math.PI / 180)).toFixed(2)}" r="3.7" fill="#f28c1b"/>`).join('');
    // opt.full: Lupe met haar hele lijf (huipil-jurkje, armpjes, pootjes en staart). size = hoogte.
    const full = !!opt.full && !opt.face;
    const vb = opt.face ? '-6 12 132 92' : full ? '-8 14 140 150' : '0 0 120 120',
      w = opt.face ? Math.round(size * 132 / 92) : full ? Math.round(size * 140 / 150) : size;
    // armpje met vier slanke vingertjes zoals een echte axolotl; a = draaihoek (0 = langs het lijf)
    const SK = SP ? SP.sk : '#f4a6c4', SPOT = '#d9668f';
    // dieren met een vacht: een pootje met een kussentje in plaats van vingertjes; edge = randje om witte dieren
    const limb = (d, w) => (SP.edge ? `<path d="${d}" fill="none" stroke="${SP.edge}" stroke-width="${w + 1.5}" stroke-linecap="round"/>` : '') + `<path d="${d}" fill="none" stroke="${SK}" stroke-width="${w}" stroke-linecap="round"/>`;
    const edgeAt = SP && SP.edge ? ` stroke="${SP.edge}" stroke-width=".8"` : '';
    const arm = SP ? (x, y, a, side) => `<g class="lupe-arm${side > 0 ? ' arm-r' : ' arm-l'}" transform="translate(${x} ${y}) rotate(${a})"><g class="arm-in">
      ${limb('M0 0C-1 7-1 13 0 18', 8.5)}${SP.fluffy ? `<circle cx="0" cy="20.5" r="6.4" fill="${SP.paw}"/><circle cx="-1.8" cy="18.8" r="2.4" fill="#fff" opacity=".45"/>`
        : `<ellipse cx="0" cy="20.6" rx="5.3" ry="5.6" fill="${SP.paw}"${edgeAt}/><path d="M-2 23.2v2.6M1.6 23.4v2.6" stroke="#000" stroke-opacity=".18" stroke-width=".9" stroke-linecap="round"/>`}</g></g>`
      : (x, y, a, side) => `<g class="lupe-arm${side > 0 ? ' arm-r' : ' arm-l'}" transform="translate(${x} ${y}) rotate(${a})"><g class="arm-in">
      <path d="M0 0C-1 7-1 13 0 18" fill="none" stroke="${SK}" stroke-width="8.5" stroke-linecap="round"/>
      <g stroke="${SK}" stroke-width="2.6" stroke-linecap="round" fill="none"><path d="M-1 18-6.5 23.5"/><path d="M-.5 19-3.2 26"/><path d="M.5 19 1.8 26.5"/><path d="M1 18 6 24"/></g>
      <g fill="#ffd6e5"><circle cx="-6.5" cy="23.5" r="1.3"/><circle cx="-3.2" cy="26" r="1.3"/><circle cx="1.8" cy="26.5" r="1.3"/><circle cx="6" cy="24" r="1.3"/></g>
      <g fill="${SPOT}" opacity=".5"><circle cx="-1.6" cy="6" r="1"/><circle cx="1.4" cy="11" r=".9"/></g></g></g>`;
    // achterpootje met vijf teentjes
    const leg = SP ? (x, s) => `<g transform="translate(${x} 142) scale(${s} 1)">${limb('M0 0C-1 5-3 9-5 12', 9)}${SP.fluffy ? `<circle cx="-6.5" cy="14.6" r="6.6" fill="${SP.foot}"/><circle cx="-8.4" cy="12.8" r="2.4" fill="#fff" opacity=".45"/>`
      : `<ellipse cx="-7" cy="15" rx="7.6" ry="4.6" fill="${SP.foot}"${edgeAt}/>`}</g>`
      : (x, s) => `<g transform="translate(${x} 142) scale(${s} 1)"><path d="M0 0C-1 5-3 9-5 12" fill="none" stroke="${SK}" stroke-width="9" stroke-linecap="round"/>
      <g stroke="${SK}" stroke-width="2.6" stroke-linecap="round" fill="none"><path d="M-5 12-12 13"/><path d="M-5 12.5-10.5 17"/><path d="M-5 13-6.5 18.5"/><path d="M-4.5 13-2 18"/><path d="M-4 12.5 1 15.5"/></g>
      <g fill="#ffd6e5"><circle cx="-12" cy="13" r="1.3"/><circle cx="-10.5" cy="17" r="1.3"/><circle cx="-6.5" cy="18.5" r="1.3"/><circle cx="-2" cy="18" r="1.3"/><circle cx="1" cy="15.5" r="1.3"/></g></g>`;
    // het huipil-jurkje (Talavera-blauw): geborduurde bloemenrand, sierkraag, pofmouwtjes, plooien en een kanten zoom
    const qb = (a, c, b, t) => [(1 - t) * (1 - t) * a[0] + 2 * t * (1 - t) * c[0] + t * t * b[0], (1 - t) * (1 - t) * a[1] + 2 * t * (1 - t) * c[1] + t * t * b[1]].map(v => +v.toFixed(2));
    const flower = (x, y, col, r = 1.55) => `<g transform="translate(${x} ${y})">${[0, 72, 144, 216, 288].map(d => `<circle cx="${(r * 1.15 * Math.cos((d - 90) * Math.PI / 180)).toFixed(2)}" cy="${(r * 1.15 * Math.sin((d - 90) * Math.PI / 180)).toFixed(2)}" r="${r}" fill="${col}"/>`).join('')}<circle r="${(r * .75).toFixed(2)}" fill="#ffe08a"/></g>`;
    const leafP = (x, y, a) => `<ellipse cx="${x}" cy="${y}" rx="2.3" ry="1.05" transform="rotate(${a} ${x} ${y})" fill="#7fd18b"/>`;
    const FL = ['#f0789f', '#f7a531', '#ffffff', '#c28be8', '#f0789f'];
    const band = [.12, .31, .5, .69, .88].map((t, i) => { const [x, y] = qb([32, 124], [60, 134], [88, 124], t); return flower(x, y, FL[i]); }).join('')
      + [.215, .405, .595, .785].map((t, i) => { const [x, y] = qb([32, 124], [60, 134], [88, 124], t); return leafP(x, y - 1.6, i % 2 ? 25 : -25) + leafP(x, y + 1.6, i % 2 ? -25 : 25); }).join('');
    const lace = Array.from({ length: 11 }, (_, i) => { const [x, y] = qb([29.5, 141], [60, 151], [90.5, 141], i / 10); return `<circle cx="${x}" cy="${y}" r="2.7"/>`; }).join('');
    const laceDots = Array.from({ length: 11 }, (_, i) => { const [x, y] = qb([29.5, 142.6], [60, 152.6], [90.5, 142.6], i / 10); return `<circle cx="${x}" cy="${y}" r=".7"/>`; }).join('');
    const sleeve = (x, flip) => `<g transform="translate(${x} 100) scale(${flip} 1)"><path d="M-6.5 3.5C-8 -2-4.5-6 .5-6S8-2 6.5 3.5C3.5 6-3.5 6-6.5 3.5Z" fill="#3a78d6"/><path d="M-6.3 3.4C-3.3 5.8 3.3 5.8 6.3 3.4" fill="none" stroke="#fff4e6" stroke-width="1.6" stroke-linecap="round"/><path d="M-6.3 3.4C-3.3 5.8 3.3 5.8 6.3 3.4" fill="none" stroke="#f0789f" stroke-width=".9" stroke-dasharray="1 1.6" stroke-linecap="round" transform="translate(0 1.6)"/><path d="M-3-3.5Q0-4.8 3-3.5" stroke="#fff" stroke-width=".9" opacity=".35" fill="none" stroke-linecap="round"/></g>`;
    const SKIN = SP ? SP.skin : ['#ffd6e5', '#f8aecb', '#ec88b0'];
    /* Bouwstenen voor de dieren uit js/docenten.js: dezelfde grote ogen, blosjes en mond als Lupe.
       eyes([links, rechts]) = kleur van de iris (zonder: helemaal donker); mouth({ dy, stroke }) = mond, dy lager dan bij Lupe. */
    const eye = (x, iris) => (iris ? `<ellipse cx="${x}" cy="64" rx="7.6" ry="8" fill="${iris}"/><ellipse cx="${x}" cy="64.2" rx="5.2" ry="5.8" fill="#2a1a22"/>` : `<ellipse cx="${x}" cy="64" rx="7.4" ry="7.8" fill="#2a1a22"/><ellipse cx="${x}" cy="67.2" rx="4.6" ry="3" fill="#5a2c42" opacity=".7"/>`)
      + `<circle cx="${x + 2.6}" cy="61" r="2.8" fill="#fff"/><circle cx="${x - 2.4}" cy="67" r="1.2" fill="#fff" opacity=".8"/>`;
    const K = { id, u,
      eyes: ir => `<g class="lupe-eyes">${eye(42, ir && ir[0])}${eye(78, ir && ir[1])}</g>`,
      cheeks: (c, o) => `<ellipse cx="30.5" cy="76" rx="7" ry="4.2" fill="${c}" opacity="${o}"/><ellipse cx="89.5" cy="76" rx="7" ry="4.2" fill="${c}" opacity="${o}"/>`,
      mouth: ({ dy = 0, stroke = '#a3415f' } = {}) => `<g transform="translate(0 ${dy})"><g class="m-closed" fill="none" stroke="${stroke}" stroke-linecap="round"><path d="M52.5 80.5Q60 87 67.5 80.5" stroke-width="2.3"/><path d="M50.8 79.4Q51.6 81.2 53.2 81.1M69.2 79.4Q68.4 81.2 66.8 81.1" stroke-width="1.3"/></g>
        <g class="m-open"><path d="M52.5 80Q60 81.3 67.5 80Q66.8 90.5 60 90.5Q53.2 90.5 52.5 80Z" fill="#8e3253"/><path d="M55.5 88.2Q60 84.6 64.5 88.2Q62.8 90.4 60 90.4Q57.2 90.4 55.5 88.2Z" fill="#f37fa6"/></g></g>` };
    const dress = full && LK.dress ? LK.dress(id) : full ? `
  <g class="lupe-dress">
    <g fill="#ffeef4" stroke="#e98bb0" stroke-width=".7">${lace}</g><g fill="#f0789f">${laceDots}</g>
    <path d="M41 93C35 108 31 124 29 141Q60 151 91 141C89 124 85 108 79 93Z" fill="${u('h')}"/>
    <path d="M41 93C36 106 33 120 31 135Q36 137 40 138C40 124 42 108 46 94Z" fill="#fff" opacity=".1"/>
    <g fill="none" stroke="#173a78" stroke-linecap="round" opacity=".35" stroke-width="1.1"><path d="M48 113Q45.5 127 44 141"/><path d="M60 114V144.5"/><path d="M72 113Q74.5 127 76 141"/></g>
    <path d="M32.2 118.5Q60 128.5 87.8 118.5" fill="none" stroke="#fff4e6" stroke-width="1.6" stroke-linecap="round"/>
    <path d="M31.4 129.5Q60 139.5 88.6 129.5" fill="none" stroke="#fff4e6" stroke-width="1.6" stroke-linecap="round"/>
    <path d="M32.6 120.6Q60 130.6 87.4 120.6M31.6 127.4Q60 137.4 88.4 127.4" fill="none" stroke="#f2b134" stroke-width=".8" stroke-dasharray="1.2 1.4"/>
    ${band}
    <path d="M30.2 137Q60 147.5 89.8 137" fill="none" stroke="#f2b134" stroke-width="1.8" stroke-dasharray="2.6 2" stroke-linecap="round"/>
    <path d="M46.5 94.5H73.5L70.5 109Q60 113 49.5 109Z" fill="#173a78"/>
    <path d="M46.5 94.5H73.5L70.5 109Q60 113 49.5 109Z" fill="none" stroke="#f2b134" stroke-width="1.2" stroke-linejoin="round" stroke-dasharray="1.6 1.2"/>
    <path d="M51 104l2 2.4 2-2.4 2 2.4 2-2.4 2 2.4 2-2.4 2 2.4 2-2.4" fill="none" stroke="#fff4e6" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round" opacity=".9"/>
    ${flower(60, 100.6, '#f0789f', 1.35)}${leafP(55, 101, -15)}${leafP(65, 101, 15)}
    <circle cx="52" cy="98.6" r=".9" fill="#f7a531"/><circle cx="68" cy="98.6" r=".9" fill="#f7a531"/>
  </g>
  ${sleeve(35.5, -1)}${sleeve(84.5, 1)}` : '';
    const body = full ? `
  <g class="lupe-tail">${SP ? SP.tail(K) + '</g>' : `
    <path d="M74 111C90 113 102 122 113 130C120 135 126 133 130 125C133 133 132 145 123 151C112 157 96 154 85 148C79 145 75 141 72 134Z" fill="${u('t')}"/>
    <g stroke="#ee97b9" stroke-width=".8" opacity=".7" fill="none"><path d="M85 117 83 127"/><path d="M97 123 93 133"/><path d="M108 129 102 138"/><path d="M121 133 114 141"/><path d="M127 141 119 145"/><path d="M96 151 97 144"/><path d="M110 153 108 146"/></g>
    <path d="M74 120C89 126 101 135 112 140C119 143 125 141 129 135C126 145 117 150 107 149C94 147 83 142 74 136Z" fill="${u('s')}"/>
    <g fill="${SPOT}" opacity=".45"><circle cx="90" cy="133" r="1.3"/><circle cx="102" cy="139" r="1.1"/><circle cx="114" cy="144" r="1"/><circle cx="84" cy="128" r="1"/></g>
  </g>`}
  <g class="lupe-legs">${leg(47, 1)}${leg(73, -1)}</g>
  ${arm(30, 101, opt.wave ? 14 : 22, -1)}
  ${opt.wave ? arm(91, 103, -128, 1) : arm(90, 101, -22, 1)}
  ${dress}` : '';
    return `<svg class="lupe-svg${full ? ' lupe-full' + (opt.wave ? ' waving' : '') : ''}" viewBox="${vb}" width="${w}" height="${size}" role="img" aria-label="${LUPE.aria}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="${id}s" cx=".38" cy=".3" r=".8"><stop offset="0" stop-color="${SKIN[0]}"/><stop offset=".55" stop-color="${SKIN[1]}"/><stop offset="1" stop-color="${SKIN[2]}"/></radialGradient>
    <linearGradient id="${id}g" x1="0" y1="0" x2="0" y2="-33" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#c8396f"/><stop offset="1" stop-color="#f07ea8"/></linearGradient>
    <linearGradient id="${id}h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a78d6"/><stop offset="1" stop-color="#1f4f9e"/></linearGradient>
    <linearGradient id="${id}t" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f9b9d3"/><stop offset="1" stop-color="#ffe3ee"/></linearGradient>
  </defs>
  ${body}
  ${SP ? `<g class="lupe-ears">${SP.ears(K)}</g>` : `<g class="gills-l">${fronds(-1)}</g><g class="gills-r">${fronds(1)}</g>`}
  ${opt.face || full ? '' : LK.bust ? LK.bust(id) : `<path d="M20 121C22 101 36 91 60 91S98 101 100 121Z" fill="${u('h')}"/>
  <path d="M31 95.5Q60 113 89 95.5" fill="none" stroke="#fff4e6" stroke-width="3.6" stroke-linecap="round"/>
  <path d="M30 103Q60 120 90 103" fill="none" stroke="#f2b134" stroke-width="2" stroke-dasharray="3 3" stroke-linecap="round"/>
  <g><circle cx="42" cy="113" r="3.1" fill="#f0789f"/><circle cx="60" cy="116" r="3.1" fill="#f2b134"/><circle cx="78" cy="113" r="3.1" fill="#f0789f"/><circle cx="42" cy="113" r="1.1" fill="#fff4e6"/><circle cx="60" cy="116" r="1.1" fill="#fff4e6"/><circle cx="78" cy="113" r="1.1" fill="#fff4e6"/></g>`}
  ${SP ? SP.head(K) : `<path d="M60 34C88 34 105 47 105 66C105 87 87 99 60 99C33 99 15 87 15 66C15 47 32 34 60 34Z" fill="${u('s')}"/>
  <ellipse cx="43" cy="45" rx="11" ry="5" transform="rotate(-22 43 45)" fill="#fff" opacity=".4"/>
  <g fill="#e483aa" opacity=".55"><circle cx="58" cy="39" r="1.9"/><circle cx="66" cy="41.5" r="1.4"/><circle cx="51" cy="42.5" r="1.3"/><circle cx="31" cy="58" r="1.5"/><circle cx="91" cy="60" r="1.5"/></g>`}
  ${LK.hat ? LK.hat(id) : `<g class="lupe-flower" transform="translate(85 38)">
    <ellipse cx="-8" cy="6" rx="5" ry="2.4" transform="rotate(35 -8 6)" fill="#3a9d5d"/><ellipse cx="6" cy="8.5" rx="4.4" ry="2.1" transform="rotate(-30 6 8.5)" fill="#2f8a50"/>
    ${petals}<circle r="5" fill="#f7b733"/><circle r="2.3" fill="#e2603a"/>
  </g>`}
  ${SP ? SP.face(K) : `<g class="lupe-eyes">
    <ellipse cx="42" cy="64" rx="7.4" ry="7.8" fill="#2a1a22"/><ellipse cx="78" cy="64" rx="7.4" ry="7.8" fill="#2a1a22"/>
    <ellipse cx="42" cy="67.2" rx="4.6" ry="3" fill="#5a2c42" opacity=".7"/><ellipse cx="78" cy="67.2" rx="4.6" ry="3" fill="#5a2c42" opacity=".7"/>
    <circle cx="44.6" cy="61" r="2.8" fill="#fff"/><circle cx="80.6" cy="61" r="2.8" fill="#fff"/>
    <circle cx="39.6" cy="67" r="1.2" fill="#fff" opacity=".8"/><circle cx="75.6" cy="67" r="1.2" fill="#fff" opacity=".8"/>
  </g>
  <ellipse cx="30.5" cy="76" rx="7" ry="4.2" fill="#f0789f" opacity=".55"/><ellipse cx="89.5" cy="76" rx="7" ry="4.2" fill="#f0789f" opacity=".55"/>
  <g class="m-closed" fill="none" stroke="#a3415f" stroke-linecap="round"><path d="M52.5 80.5Q60 87 67.5 80.5" stroke-width="2.3"/><path d="M50.8 79.4Q51.6 81.2 53.2 81.1M69.2 79.4Q68.4 81.2 66.8 81.1" stroke-width="1.3"/></g>
  <g class="m-open"><path d="M52.5 80Q60 81.3 67.5 80Q66.8 90.5 60 90.5Q53.2 90.5 52.5 80Z" fill="#8e3253"/><path d="M55.5 88.2Q60 84.6 64.5 88.2Q62.8 90.4 60 90.4Q57.2 90.4 55.5 88.2Z" fill="#f37fa6"/></g>`}
</svg>`;
  }

  /* Een avatar-element. Alle avatars op de pagina gaan "praten" zolang Speech iets voorleest dat van Lupe komt. */
  /* opt: { full: hele lijf, wave: zwaait } */
  function avatar(size = 64, cls = '', opt) {
    const el = document.createElement('div');
    el.className = 'lupe ' + cls + (opt && opt.full ? ' full' : '');
    el.innerHTML = svg(size, opt);
    return el;
  }
  /* Lupe klinkt standaard als een meisje: een vrouwenstem met een veel hogere toon. In Instellingen kan het ook als een volwassen vrouw. */
  const VOICES = { girl: { pitch: 1.65, rate: 1.08, female: true }, woman: { pitch: 1.15, rate: 1.03, female: true } };
  let speaking = null; // tekst die Lupe nu uitspreekt
  function setTalking(on) {
    document.querySelectorAll('.lupe').forEach(el => el.classList.toggle('talking', !!on));
  }
  /* Laat Lupe iets zeggen (met bewegende mond). */
  /* lang: 'es' voor Lupes eigen Spaanse zinnetjes; leeg = de doeltaal van de cursus (voorbeelden uit haar antwoorden). */
  function say(text, lang) {
    if (!text) return Promise.resolve();
    speaking = text;
    // Lupe is een vrolijke kleine axolotl: een meisjesstem, hoger en iets vlotter dan de gewone voorleesstem.
    // Vaste zinnen van Lupe zijn vooraf ingesproken (audio/, met een eigen Mexicaanse stem per keuze meisje/vrouw).
    // Wat niet is ingesproken (AI-antwoorden), leest het apparaat voor met de hoge stem hieronder.
    const v = S.Store.state.settings.lupeVoice === 'woman' ? 'woman' : 'girl';
    return S.Speech.say(text, Object.assign({ clipNs: 'lupe-' + v, lang: lang || S.course.target }, VOICES[v]));
  }
  function hookSpeech() {
    const prev = S.Speech.onTalk;
    S.Speech.onTalk = (on, text) => {
      if (prev) prev(on, text);
      if (on && text !== speaking) { speaking = null; setTalking(false); return; }
      setTalking(on);
      if (!on) speaking = null;
    };
  }

  /* Wat Lupe hardop zegt: alleen Spaans. Emoji en opmaak eraf. */
  function spoken(text, mode) {
    const clean = t => String(t).replace(/\*\*/g, '').replace(/[*_`#>]/g, '')
      .replace(/\p{Extended_Pictographic}|️|‍/gu, '').replace(/\s*\n+\s*/g, '. ').replace(/\.\s*\./g, '.').replace(/\s+/g, ' ').trim();
    text = S.Mistakes ? S.Mistakes.strip(text) : text;
    const reply = String(text || '').split(/\n\s*---\s*\n/)[0];
    if (mode === 'roleplay') return clean(reply);
    // Vraag/correctie: de uitleg is meestal Nederlands. Spaanse voorbeelden staan vet; die lezen we voor.
    const bold = [...String(text || '').matchAll(/\*\*(.+?)\*\*/g)].map(m => clean(m[1])).filter(t => t && /[a-záéíóúñü]/i.test(t) && !/:$/.test(t));
    // losse woorden ("por", "para") alleen als er geen hele zinnen zijn; die blijven wel aantikbaar
    const long = bold.filter(t => t.split(' ').length > 1);
    if (long.length) return long.map(t => /[.!?…]$/.test(t) ? t : t + '.').join(' ');
    if (bold.length) return bold.map(t => /[.!?…]$/.test(t) ? t : t + '.').join(' ');
    return S.Store.state.settings.explain === 'es' ? clean(text) : '';
  }

  /* ---------- Lupe als begeleider door de hele app ----------
     Kort zinnetje in het Spaans (dat zegt ze als je erop tikt) met de Nederlandse betekenis eronder.
     Uit te zetten in Instellingen (lupeCoach). */
  const coachOn = () => S.Store.state.settings.lupeCoach !== false;
  // vaste keuze per dag, zodat de tekst niet bij elke klik verspringt
  const daily = (list, salt = 0) => list[(S.U.dayIndex() + salt) % list.length];
  function coach(line, opt = {}) {
    if (!line || !coachOn()) return null;
    line = loc(line);
    const h = S.U.h;
    const canTalk = S.Speech.canSpeak();
    const el = h('div', { class: 'lupe-coach' + (opt.cls ? ' ' + opt.cls : '') + (canTalk ? ' can-talk' : ''), role: canTalk ? 'button' : null, tabindex: canTalk ? 0 : null,
      title: canTalk ? nm('Tik om Lupe te horen') : null, 'aria-label': canTalk ? LUPE.title + ': ' + line.es + '. Tik om te horen.' : null },
      avatar(opt.size || (opt.full ? 128 : 64), 'coach-av', { full: opt.full, wave: opt.wave }),
      h('div', { class: 'lc-bubble' },
        opt.label !== false ? h('div', { class: 'lc-who' }, nm(opt.label || 'Profe Lupe')) : null,
        h('div', { class: 'lc-es', lang: line.lang || 'es' }, line.es),
        line.nl && S.course.ui === 'nl' ? h('div', { class: 'lc-nl' }, line.nl) : null));
    if (canTalk) {
      const talk = () => { S.Speech.unlock && S.Speech.unlock(); say(line.es, line.lang || 'es'); };
      el.onclick = e => { if (e.target.closest('a,button')) return; talk(); };
      el.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); talk(); } };
    }
    // Hardop alleen als dat gevraagd wordt (bijv. na een les) en voorlezen voor Lupe aan staat.
    if (opt.speak && canTalk && S.Store.state.settings.tutorVoice) setTimeout(() => say(line.es, line.lang || 'es'), opt.delay || 600);
    return el;
  }

  /* Lupe groot in het midden met haar hele lijf, met een emoji-badge (welkom, eindscherm van een les of spel). */
  function hero(line, emoji, opt = {}) {
    const el = coach(line, Object.assign({ size: 176, full: true, cls: 'lc-hero' }, opt));
    if (el && emoji) el.querySelector('.coach-av').append(S.U.h('span', { class: 'lc-badge', 'aria-hidden': 'true' }, emoji));
    return el;
  }

  /* Wat Lupe zegt. Alles in Latijns-Amerikaans Spaans (ustedes, geen vosotros), zonder mannelijke/vrouwelijke vormen voor de leerling. */
  const L = {
    hello(c) {
      // c: { paused, goalDone, streak, lapsed, due, step, unit, min, goal }
      if (c.paused) return { es: '¡Hola! Te quedaste a mitad de una lección. ¿Seguimos donde ibas?', nl: 'Je was halverwege een les. Zullen we verdergaan waar je was?' };
      if (c.chestReady) return L.chestReady;
      if (c.planDone) return daily([
        { es: '¡Plan cumplido! Lo que hagas ahora es extra.', nl: 'Je dagplan is af. Zin in meer? Hieronder staat je volgende stap.' },
        { es: '¡Plan cumplido! ¿Seguimos con la próxima lección?', nl: 'Je dagplan is af. Zullen we verder met de volgende les? Tik hieronder op «Ga verder».' }]);
      if (c.goalDone) return daily([
        { es: '¡Meta del día cumplida! Estoy muy orgullosa de ti.', nl: 'Dagdoel gehaald! Ik ben heel trots op je.' },
        { es: '¡Órale! Ya cumpliste tu meta. Todo lo que hagas ahora es extra.', nl: 'Je dagdoel is binnen. Alles wat je nu nog doet, is extra.' }]);
      if (c.lapsed) return { es: '¡Qué gusto verte otra vez! Empecemos con algo cortito.', nl: 'Fijn dat je er weer bent! We beginnen met iets korts.' };
      if (c.due >= 15) return { es: dueEs(c.due), nl: `Je hebt vandaag ${c.due} herhalingen. Begin daarmee, dan vergeet je niets.` };
      if (c.planLeft === 1) return { es: '¡Ya casi! Solo te falta una tarea.', nl: 'Bijna! Nog maar één taak, dan krijg je je dagbeloning.' };
      if (c.planLeft === 2 && c.planN) return { es: '¡Una tarea menos! Sigue así.', nl: 'Eén taak afgevinkt. Ga zo door!' };
      if (c.step === 'test') return { es: '¡Hoy toca la prueba de la unidad! Tú puedes.', nl: 'Vandaag is de unittoets aan de beurt. Jij kunt dit!' };
      if (c.streak >= 3) return daily(streakEs(c.streak).map((es, i) => ({ es, nl: i ? `${c.streak} dagen op rij. Hou je reeks vast!` : `Al ${c.streak} dagen op rij! Super.` })));
      if (c.min > 0) return { es: '¡Vas muy bien hoy! Un poquito más y llegas a tu meta.', nl: 'Je bent goed bezig vandaag. Nog even en je haalt je dagdoel.' };
      return daily([
        { es: `¿Empezamos? Hoy vemos: ${c.unit}.`, nl: `Zullen we beginnen? Vandaag: ${c.unitNl || c.unit}.` },
        { es: 'Un ratito cada día hace la diferencia. ¡Vamos!', nl: 'Elke dag een beetje maakt het verschil. Kom op!' },
        { es: '¡Hola! Te preparé un plan para hoy. ¡Vamos!', nl: 'Ik heb een plan voor vandaag voor je klaargezet.' }]);
    },
    welcome: { es: '¡Hola! Soy Lupe, tu profe de ' + ((S.course && S.course.name.es) || 'español') + '.', nl: D ? 'Ik ben ' + D.name + ', ' + D.nl.what + '. Ik help je stap voor stap. Tik op mij om me te horen!' : 'Ik ben Lupe, een axolotl uit Xochimilco in Mexico-Stad. Ik help je stap voor stap. Tik op mij om me te horen!' },
    streak(n) { return loc(L._streak(n)); },
    _streak(n) {
      if (n === 5) return '¡Cinco seguidas! ¡Órale!';
      if (n === 10) return '¡Diez seguidas! ¡Qué padre!';
      if (n === 15 || n === 20 || n === 30) return `¡${n} seguidas! ¡Imparable!`;
      return null;
    },
    summary(c) {
      // c: { pct, passed, mistakes, unitDone, exam }
      if (c.passed === false) return { es: 'Casi lo logras. Repasamos un poco y lo intentamos otra vez, ¿va?', nl: 'Bijna! We herhalen even en proberen het dan nog eens, goed?' };
      if (c.unitDone) return { es: '¡Felicidades! Terminaste la unidad. ¡Qué orgullo!', nl: 'Gefeliciteerd, je hebt de unit afgerond. Ik ben trots op je!' };
      if (!c.total) return { es: '¡Listo! Buen trabajo.', nl: 'Klaar. Goed gedaan!' };
      if (c.pct === 100) return { es: '¡Perfecto! Sin ningún error. ¡Eres una estrella!', nl: 'Perfect, geen enkele fout!' };
      if (c.pct >= 90) return { es: '¡Excelente trabajo! Casi sin errores.', nl: 'Uitstekend, bijna foutloos.' };
      if (c.pct >= 70) return { es: '¡Muy bien! Vas avanzando.', nl: 'Heel goed, je gaat vooruit.' + (c.mistakes ? ' Kijk nog even naar de woorden hieronder.' : '') };
      return { es: 'Cada error te enseña algo. ¡Ánimo, vamos bien!', nl: 'Van elke fout leer je iets. De lastige woorden komen vanzelf terug in je herhaling.' };
    },
    result(c) {
      // c: { level, up, down, first }
      if (c.up) return { es: '¡Subiste de nivel! ¡Qué padre! Se nota que practicas.', nl: 'Je bent een niveau omhoog gegaan. Je merkt dat je oefent!' };
      if (c.down) return { es: 'No te preocupes, a veces pasa. Repasamos juntos y lo intentas otra vez.', nl: 'Geen zorgen, dat gebeurt soms. We herhalen samen en je probeert het later nog eens.' };
      if (c.first) return { es: '¡Gracias por hacer la prueba! Ahora sé por dónde empezar contigo.', nl: 'Bedankt voor het maken van de test. Nu weet ik waar we beginnen.' };
      return { es: `¡Bien hecho! Tu nivel es ${c.level || 'A1'}. Seguimos practicando juntos.`, nl: `Goed gedaan! Je niveau is ${c.level || 'A1'}. We oefenen samen verder.` };
    },
    profile(c) {
      // c: { words, days, streak }
      if (!c.days) return { es: 'Aquí vas a ver todo lo que aprendes. ¡Empecemos hoy!', nl: 'Hier zie je straks alles wat je leert. Zullen we vandaag beginnen?' };
      if (c.words >= 20) return daily([
        { es: wordsEs(c.words), nl: `Je kent al ${c.words} woorden. Ik ben heel trots op je!` },
        { es: 'Cada palabra nueva cuenta. ¡Qué padre!', nl: `${c.words} woorden in ${c.days} ${c.days === 1 ? 'dag' : 'dagen'}. Super!` }]);
      return { es: '¡Buen comienzo! Poco a poco se llega lejos.', nl: 'Goed begin! Beetje bij beetje kom je ver.' };
    },
    game(score) {
      if (score >= 0.95) return { es: '¡Perfecto! ¡Qué buena memoria!', nl: 'Perfect! Wat een goed geheugen.' };
      if (score >= 0.7) return { es: '¡Muy bien jugado!', nl: 'Heel goed gespeeld!' };
      return { es: '¡Sigue así! Las palabras difíciles vuelven pronto.', nl: 'Ga zo door! De lastige woorden komen snel terug.' };
    },
    review: { es: '¡Todo repasado! Nos vemos mañana.', nl: 'Alles herhaald voor vandaag. Tot morgen!' },
    chestReady: { es: '¡Terminaste tu plan de hoy! Abre tu cofre.', nl: 'Je dagplan is af! Open je beloning.' },
    /* Bij het openen van de dagbeloning. */
    planDone(c = {}) {
      if (c.streak >= 2 && c.streak <= 30) return { es: `¡Plan del día completado! Llevas ${c.streak} días seguidos.`, nl: `Dagplan voltooid, al ${c.streak} dagen op rij!` };
      return daily([
        { es: '¡Plan del día completado! ¡Qué padre!', nl: 'Je hebt je hele dagplan afgerond!' },
        { es: '¡Lo lograste! Estoy muy orgullosa de ti.', nl: 'Het is je gelukt. Ik ben trots op je!' }]);
    },
    /* 📅 Weekoverzicht en ⭐-mijlpalen (js/beloning.js) */
    week: {
      grew: { es: '¡Mira cuánto creciste esta semana!', nl: 'Kijk eens hoeveel je deze week gegroeid bent!' },
      all: { es: '¡Practicaste todos los días de la semana! ¡Qué padre!', nl: 'Je hebt elke dag van de week geoefend!' },
      keep: { es: 'Cada día que practicas cuenta. ¡Sigue así!', nl: 'Elke dag dat je oefent telt. Ga zo door!' }
    },
    mile: {
      100: { es: '¡Cien palabras con estrella! Estoy muy orgullosa de ti.', nl: 'Honderd woorden met een ster! Ik ben heel trots op je.' },
      250: { es: '¡Doscientas cincuenta palabras con estrella! ¡Increíble!', nl: 'Tweehonderdvijftig woorden met een ster! Ongelooflijk!' },
      500: { es: '¡Quinientas palabras con estrella! ¡Ahora tú eres la estrella!', nl: 'Vijfhonderd woorden met een ster! Nu ben jij de ster!' }
    },
    voiceOn: '¡Perfecto! Ahora te hablo en voz alta.',
    voiceTest: '¡Hola! Soy Lupe. ¿Te gusta mi voz?',
    /* 💬 Oefengesprek met AI als regisseur: de AI kiest één van deze vaste (ingesproken) reacties (S.AI.REACTS). */
    react: {
      perfect: { es: '¡Perfecto! Así se dice.', nl: 'Perfect, zo zeg je het!' },
      natural: { es: '¡Qué natural! Suenas como alguien de aquí.', nl: 'Wat natuurlijk! Je klinkt als iemand van hier.' },
      detail: { es: 'Se entiende muy bien. Solo falta un detallito.', nl: 'Dat is goed te begrijpen. Er ontbreekt alleen een klein detail.' },
      almost: { es: 'Casi. Mira cómo se dice mejor.', nl: 'Bijna. Kijk hoe je het beter zegt.' },
      formal: { es: 'Está bien, pero aquí suena mejor algo más formal.', nl: 'Dat kan, maar hier klinkt iets beleefders beter.' },
      offtopic: { es: 'Eso no contesta lo que te dijeron. ¿Lo intentas otra vez?', nl: 'Dat is geen antwoord op wat er gezegd werd. Probeer je het nog eens?' },
    },
    /* Alle vaste zinnen die Lupe kan zeggen, voor het inspreken (tools/tts-texts.js). units: [{ title, level, grammar }] */
    every(units = []) {
      const out = new Set(), add = x => { x = loc(x); if (x && x.es) out.add(x.es); else if (typeof x === 'string') out.add(x); };
      // daily() kiest per dag een variant: loop een paar 'dagen' door om ze allemaal te krijgen
      const U = S.U, pickAll = fn => { const keep = U.dayIndex; for (let d = 0; d < 6; d++) { U.dayIndex = () => d; try { add(fn()); } finally { U.dayIndex = keep; } } };
      [{ paused: 1 }, { lapsed: 1 }, { step: 'test' }, { min: 1 }, { chestReady: 1 }, { planLeft: 1 }, { planLeft: 2, planN: 1 }].forEach(c => add(L.hello(c)));
      pickAll(() => L.hello({ goalDone: 1 })); pickAll(() => L.hello({ planDone: 1 })); pickAll(() => L.planDone());
      for (let n = 2; n <= 30; n++) add(L.planDone({ streak: n }));
      units.forEach(u => pickAll(() => L.hello({ unit: u.title })));
      for (let n = 15; n <= DUE_MAX + 1; n++) add(dueEs(n));
      for (let n = 3; n <= STREAK_MAX + 1; n++) streakEs(n).forEach(add);
      for (let n = 1; n <= 40; n++) add(L.streak(n));
      add(L.welcome); add(L.review); add(L.voiceOn); add(L.voiceTest);
      Object.values(L.week).forEach(add); Object.values(L.mile).forEach(add);
      Object.values(L.react).forEach(add);
      [{ passed: false }, { unitDone: 1 }, { total: 0 }, ...[100, 95, 80, 10].map(pct => ({ pct, total: 1, mistakes: 1 }))].forEach(c => add(L.summary(c)));
      [{ up: 1 }, { down: 1 }, { first: 1 }, ...['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].map(level => ({ level }))].forEach(c => add(L.result(c)));
      add(L.profile({ days: 0 })); add(L.profile({ days: 1, words: 5 }));
      for (let n = 20; n <= 6000; n++) add(wordsEs(n));
      add('Cada palabra nueva cuenta. ¡Qué padre!');
      [1, 0.8, 0].forEach(x => add(L.game(x)));
      units.forEach(u => (u.grammar || []).forEach(g => add(g.sum)));
      return [...out];
    }
  };
  /* Zinnen met een getal: per getal vooraf ingesproken, dus binnen een vaste grens (daarboven een vaste zin). */
  const DUE_MAX = 100, STREAK_MAX = 100;
  function dueEs(n) {
    return n > DUE_MAX ? 'Hoy tienes más de cien repasos. Empecemos por ahí, así no se te olvida nada.'
      : `Hoy tienes ${n} repasos. Empecemos por ahí, así no se te olvida nada.`;
  }
  function streakEs(n) {
    return n > STREAK_MAX ? ['¡Llevas más de cien días seguidos! ¡Qué padre!', 'Más de cien días seguidos. ¡No rompas la racha!']
      : [`¡Llevas ${n} días seguidos! ¡Qué padre!`, `${n} días seguidos. ¡No rompas la racha!`];
  }
  // aantal woorden afgerond (tientallen, boven 100 per 50, boven 1000 per 100): zo blijft het aantal opnames klein
  function wordsEs(n) {
    const r = n < 100 ? Math.floor(n / 10) * 10 : n < 1000 ? Math.floor(n / 50) * 50 : Math.min(5000, Math.floor(n / 100) * 100);
    return r === n ? `¡Ya conoces ${r} palabras! Estoy muy orgullosa de ti.` : `¡Ya conoces más de ${r} palabras! Estoy muy orgullosa de ti.`;
  }

  /* ---------- Engelse cursus voor Nederlandstaligen: Lupe praat Engels ----------
     Haar vaste zinnen staan hierboven in het Spaans; loc() zet ze om naar de doeltaal van de cursus (zie LOCS onderaan).
     Zinnen met een getal of unit gaan via de patronen; de rest via de lijst. */
  const EN = {
    '¡Mira cuánto creciste esta semana!': "Look how much you grew this week!",
    '¡Practicaste todos los días de la semana! ¡Qué padre!': "You practiced every day this week! Awesome!",
    'Cada día que practicas cuenta. ¡Sigue así!': "Every day you practice counts. Keep it up!",
    '¡Cien palabras con estrella! Estoy muy orgullosa de ti.': "A hundred words with a star! I’m so proud of you.",
    '¡Doscientas cincuenta palabras con estrella! ¡Increíble!': "Two hundred and fifty words with a star! Incredible!",
    '¡Quinientas palabras con estrella! ¡Ahora tú eres la estrella!': "Five hundred words with a star! Now you’re the star!",
    '¡Hola! Te quedaste a mitad de una lección. ¿Seguimos donde ibas?': 'Hi! You stopped halfway through a lesson. Shall we pick up where you left off?',
    '¡Plan cumplido! Lo que hagas ahora es extra.': 'Plan done! Anything you do now is a bonus.',
    '¡Plan cumplido! ¿Seguimos con la próxima lección?': 'Plan done! Shall we move on to the next lesson?',
    '¡Meta del día cumplida! Estoy muy orgullosa de ti.': 'Daily goal reached! I’m so proud of you.',
    '¡Órale! Ya cumpliste tu meta. Todo lo que hagas ahora es extra.': 'Way to go! You hit your goal. Everything from here is extra.',
    '¡Qué gusto verte otra vez! Empecemos con algo cortito.': 'So good to see you again! Let’s start with something short.',
    '¡Ya casi! Solo te falta una tarea.': 'Almost there! Just one more task.',
    '¡Una tarea menos! Sigue así.': 'One task down! Keep it up.',
    '¡Hoy toca la prueba de la unidad! Tú puedes.': 'Today it’s time for the unit test! You’ve got this.',
    '¡Vas muy bien hoy! Un poquito más y llegas a tu meta.': 'You’re doing great today! A little more and you’ll hit your goal.',
    'Un ratito cada día hace la diferencia. ¡Vamos!': 'A little every day makes all the difference. Let’s go!',
    '¡Hola! Te preparé un plan para hoy. ¡Vamos!': 'Hi! I made you a plan for today. Let’s go!',
    'Casi lo logras. Repasamos un poco y lo intentamos otra vez, ¿va?': 'So close! Let’s review a bit and try again, okay?',
    '¡Felicidades! Terminaste la unidad. ¡Qué orgullo!': 'Congratulations! You finished the unit. I’m so proud!',
    '¡Listo! Buen trabajo.': 'All done! Nice work.',
    '¡Perfecto! Sin ningún error. ¡Eres una estrella!': 'Perfect! Not a single mistake. You’re a star!',
    '¡Excelente trabajo! Casi sin errores.': 'Excellent work! Almost no mistakes.',
    '¡Muy bien! Vas avanzando.': 'Very good! You’re making progress.',
    'Cada error te enseña algo. ¡Ánimo, vamos bien!': 'Every mistake teaches you something. Hang in there, we’re doing fine!',
    '¡Subiste de nivel! ¡Qué padre! Se nota que practicas.': 'You leveled up! Awesome! I can tell you’ve been practicing.',
    'No te preocupes, a veces pasa. Repasamos juntos y lo intentas otra vez.': 'Don’t worry, it happens. We’ll review together and you can try again.',
    '¡Gracias por hacer la prueba! Ahora sé por dónde empezar contigo.': 'Thanks for taking the test! Now I know where to start with you.',
    'Aquí vas a ver todo lo que aprendes. ¡Empecemos hoy!': 'This is where you’ll see everything you learn. Let’s start today!',
    'Cada palabra nueva cuenta. ¡Qué padre!': 'Every new word counts. Awesome!',
    '¡Buen comienzo! Poco a poco se llega lejos.': 'Great start! Little by little, you’ll go far.',
    '¡Perfecto! ¡Qué buena memoria!': 'Perfect! What a great memory!',
    '¡Muy bien jugado!': 'Nicely played!',
    '¡Sigue así! Las palabras difíciles vuelven pronto.': 'Keep it up! The tricky words will come back soon.',
    '¡Todo repasado! Nos vemos mañana.': 'All reviewed! See you tomorrow.',
    '¡Terminaste tu plan de hoy! Abre tu cofre.': 'You finished today’s plan! Open your reward.',
    '¡Plan del día completado! ¡Qué padre!': 'Daily plan complete! Awesome!',
    '¡Lo lograste! Estoy muy orgullosa de ti.': 'You did it! I’m so proud of you.',
    '¡Perfecto! Ahora te hablo en voz alta.': 'Perfect! Now I’ll talk to you out loud.',
    '¡Perfecto! Así se dice.': 'Perfect! That’s exactly how you say it.',
    '¡Qué natural! Suenas como alguien de aquí.': 'So natural! You sound like a local.',
    'Se entiende muy bien. Solo falta un detallito.': 'I understand you perfectly. Just one small detail.',
    'Casi. Mira cómo se dice mejor.': 'Almost. Look how to say it better.',
    'Está bien, pero aquí suena mejor algo más formal.': 'That’s fine, but something more polite sounds better here.',
    'Eso no contesta lo que te dijeron. ¿Lo intentas otra vez?': 'That doesn’t answer what they said. Want to try again?',
    '¡Hola! Soy Lupe. ¿Te gusta mi voz?': 'Hi! I’m Lupe. Do you like my voice?',
    '¡Platiquemos! Así veo en qué te puedo ayudar.': 'Let’s chat! That way I can see how I can help you.',
    '¡Vas mejorando! Cometes menos errores que antes.': 'You’re getting better! You make fewer mistakes than before.',
    'Mira, esto es lo que más practicaría yo.': 'Look, this is what I’d practice most.',
    'Hoy tienes más de cien repasos. Empecemos por ahí, así no se te olvida nada.': 'You have more than a hundred reviews today. Let’s start there, so you don’t forget anything.',
    '¡Llevas más de cien días seguidos! ¡Qué padre!': 'More than a hundred days in a row! Awesome!',
    'Más de cien días seguidos. ¡No rompas la racha!': 'More than a hundred days in a row. Don’t break your streak!',
    '¡Cinco seguidas! ¡Órale!': 'Five in a row! Way to go!',
    '¡Diez seguidas! ¡Qué padre!': 'Ten in a row! Awesome!'
  };
  const EN_RE = [
    [/^¡Hola! Soy Lupe, tu profe de .+\.$/, () => 'Hi! I’m Lupe, your English teacher.'],
    [/^¿Empezamos\? Hoy vemos: (.+)\.$/, (m, u) => 'Shall we start? Today: ' + u + '.'],
    [/^Hoy tienes (\d+) repasos\./, (m, n) => `You have ${n} reviews today. Let’s start there, so you don’t forget anything.`],
    [/^¡Llevas (\d+) días seguidos! ¡Qué padre!$/, (m, n) => `${n} days in a row! Awesome!`],
    [/^(\d+) días seguidos\. ¡No rompas la racha!$/, (m, n) => `${n} days in a row. Don’t break your streak!`],
    [/^¡(\d+) seguidas! ¡Imparable!$/, (m, n) => `${n} in a row! Unstoppable!`],
    [/^¡Plan del día completado! Llevas (\d+) días seguidos\.$/, (m, n) => `Daily plan complete! That’s ${n} days in a row.`],
    [/^¡Bien hecho! Tu nivel es (\w+)\./, (m, l) => `Well done! Your level is ${l}. Let’s keep practicing together.`],
    [/^¡Ya conoces (más de )?(\d+) palabras!/, (m, more, n) => `You already know ${more ? 'more than ' : ''}${n} words! I’m so proud of you.`]
  ];
  /* ---------- Duitse cursus: Lupe praat Duits (zelfde opzet als Engels) ---------- */
  const DE = {
    '¡Mira cuánto creciste esta semana!': "Schau mal, wie viel du diese Woche gewachsen bist!",
    '¡Practicaste todos los días de la semana! ¡Qué padre!': "Du hast jeden Tag dieser Woche geübt! Klasse!",
    'Cada día que practicas cuenta. ¡Sigue así!': "Jeder Tag, an dem du übst, zählt. Weiter so!",
    '¡Cien palabras con estrella! Estoy muy orgullosa de ti.': "Hundert Wörter mit Stern! Ich bin sehr stolz auf dich.",
    '¡Doscientas cincuenta palabras con estrella! ¡Increíble!': "Zweihundertfünfzig Wörter mit Stern! Unglaublich!",
    '¡Quinientas palabras con estrella! ¡Ahora tú eres la estrella!': "Fünfhundert Wörter mit Stern! Jetzt bist du der Star!",
    '¡Hola! Te quedaste a mitad de una lección. ¿Seguimos donde ibas?': 'Hallo! Du hast mitten in einer Lektion aufgehört. Machen wir da weiter?',
    '¡Plan cumplido! Lo que hagas ahora es extra.': 'Plan geschafft! Alles, was du jetzt machst, ist extra.',
    '¡Plan cumplido! ¿Seguimos con la próxima lección?': 'Plan geschafft! Machen wir mit der nächsten Lektion weiter?',
    '¡Meta del día cumplida! Estoy muy orgullosa de ti.': 'Tagesziel erreicht! Ich bin sehr stolz auf dich.',
    '¡Órale! Ya cumpliste tu meta. Todo lo que hagas ahora es extra.': 'Super! Du hast dein Ziel erreicht. Alles ab jetzt ist extra.',
    '¡Qué gusto verte otra vez! Empecemos con algo cortito.': 'Schön, dich wiederzusehen! Fangen wir mit etwas Kurzem an.',
    '¡Ya casi! Solo te falta una tarea.': 'Fast geschafft! Dir fehlt nur noch eine Aufgabe.',
    '¡Una tarea menos! Sigue así.': 'Eine Aufgabe weniger! Weiter so.',
    '¡Hoy toca la prueba de la unidad! Tú puedes.': 'Heute ist der Test der Lektion dran! Du schaffst das.',
    '¡Vas muy bien hoy! Un poquito más y llegas a tu meta.': 'Du machst das heute sehr gut! Noch ein bisschen, dann erreichst du dein Ziel.',
    'Un ratito cada día hace la diferencia. ¡Vamos!': 'Jeden Tag ein bisschen macht den Unterschied. Los geht’s!',
    '¡Hola! Te preparé un plan para hoy. ¡Vamos!': 'Hallo! Ich habe einen Plan für heute gemacht. Los geht’s!',
    'Casi lo logras. Repasamos un poco y lo intentamos otra vez, ¿va?': 'Fast geschafft. Wir wiederholen ein bisschen und versuchen es noch einmal, okay?',
    '¡Felicidades! Terminaste la unidad. ¡Qué orgullo!': 'Glückwunsch! Du hast die Lektion geschafft. Ich bin so stolz!',
    '¡Listo! Buen trabajo.': 'Fertig! Gute Arbeit.',
    '¡Perfecto! Sin ningún error. ¡Eres una estrella!': 'Perfekt! Kein einziger Fehler. Du bist ein Star!',
    '¡Excelente trabajo! Casi sin errores.': 'Ausgezeichnete Arbeit! Fast keine Fehler.',
    '¡Muy bien! Vas avanzando.': 'Sehr gut! Du machst Fortschritte.',
    'Cada error te enseña algo. ¡Ánimo, vamos bien!': 'Aus jedem Fehler lernst du etwas. Nur Mut, es läuft gut!',
    '¡Subiste de nivel! ¡Qué padre! Se nota que practicas.': 'Du bist ein Niveau höher! Toll! Man merkt, dass du übst.',
    'No te preocupes, a veces pasa. Repasamos juntos y lo intentas otra vez.': 'Keine Sorge, das passiert. Wir wiederholen zusammen und du versuchst es noch einmal.',
    '¡Gracias por hacer la prueba! Ahora sé por dónde empezar contigo.': 'Danke für den Test! Jetzt weiß ich, wo wir anfangen.',
    'Aquí vas a ver todo lo que aprendes. ¡Empecemos hoy!': 'Hier siehst du alles, was du lernst. Fangen wir heute an!',
    'Cada palabra nueva cuenta. ¡Qué padre!': 'Jedes neue Wort zählt. Toll!',
    '¡Buen comienzo! Poco a poco se llega lejos.': 'Guter Anfang! Schritt für Schritt kommt man weit.',
    '¡Perfecto! ¡Qué buena memoria!': 'Perfekt! Was für ein gutes Gedächtnis!',
    '¡Muy bien jugado!': 'Sehr gut gespielt!',
    '¡Sigue así! Las palabras difíciles vuelven pronto.': 'Weiter so! Die schwierigen Wörter kommen bald wieder.',
    '¡Todo repasado! Nos vemos mañana.': 'Alles wiederholt! Bis morgen.',
    '¡Terminaste tu plan de hoy! Abre tu cofre.': 'Du hast deinen Plan für heute geschafft! Öffne deine Belohnung.',
    '¡Plan del día completado! ¡Qué padre!': 'Tagesplan geschafft! Toll!',
    '¡Lo lograste! Estoy muy orgullosa de ti.': 'Du hast es geschafft! Ich bin sehr stolz auf dich.',
    '¡Perfecto! Ahora te hablo en voz alta.': 'Perfekt! Jetzt spreche ich laut mit dir.',
    '¡Perfecto! Así se dice.': 'Perfekt! Genau so sagt man das.',
    '¡Qué natural! Suenas como alguien de aquí.': 'Wie natürlich! Du klingst wie jemand von hier.',
    'Se entiende muy bien. Solo falta un detallito.': 'Das versteht man gut. Nur eine Kleinigkeit fehlt noch.',
    'Casi. Mira cómo se dice mejor.': 'Fast. Schau mal, wie man es besser sagt.',
    'Está bien, pero aquí suena mejor algo más formal.': 'Das geht, aber hier klingt etwas Höflicheres besser.',
    'Eso no contesta lo que te dijeron. ¿Lo intentas otra vez?': 'Das passt nicht zu dem, was gesagt wurde. Versuchst du es noch mal?',
    '¡Hola! Soy Lupe. ¿Te gusta mi voz?': 'Hallo! Ich bin Lupe. Gefällt dir meine Stimme?',
    '¡Platiquemos! Así veo en qué te puedo ayudar.': 'Lass uns reden! So sehe ich, wobei ich dir helfen kann.',
    '¡Vas mejorando! Cometes menos errores que antes.': 'Du wirst besser! Du machst weniger Fehler als früher.',
    'Mira, esto es lo que más practicaría yo.': 'Schau mal, das würde ich am meisten üben.',
    'Hoy tienes más de cien repasos. Empecemos por ahí, así no se te olvida nada.': 'Heute hast du mehr als hundert Wiederholungen. Fangen wir damit an, dann vergisst du nichts.',
    '¡Llevas más de cien días seguidos! ¡Qué padre!': 'Mehr als hundert Tage in Folge! Toll!',
    'Más de cien días seguidos. ¡No rompas la racha!': 'Mehr als hundert Tage in Folge. Mach weiter so!',
    '¡Cinco seguidas! ¡Órale!': 'Fünf richtige in Folge! Super!',
    '¡Diez seguidas! ¡Qué padre!': 'Zehn richtige in Folge! Toll!'
  };
  const DE_RE = [
    [/^¡Hola! Soy Lupe, tu profe de .+\.$/, () => 'Hallo! Ich bin Lupe, deine Deutschlehrerin.'],
    [/^¿Empezamos\? Hoy vemos: (.+)\.$/, (m, u) => 'Fangen wir an? Heute: ' + u + '.'],
    [/^Hoy tienes (\d+) repasos\./, (m, n) => `Heute hast du ${n} Wiederholungen. Fangen wir damit an, dann vergisst du nichts.`],
    [/^¡Llevas (\d+) días seguidos! ¡Qué padre!$/, (m, n) => `${n} Tage in Folge! Toll!`],
    [/^(\d+) días seguidos\. ¡No rompas la racha!$/, (m, n) => `${n} Tage in Folge. Mach weiter so!`],
    [/^¡(\d+) seguidas! ¡Imparable!$/, (m, n) => `${n} richtige in Folge! Nicht zu stoppen!`],
    [/^¡Plan del día completado! Llevas (\d+) días seguidos\.$/, (m, n) => `Tagesplan geschafft! Das sind ${n} Tage in Folge.`],
    [/^¡Bien hecho! Tu nivel es (\w+)\./, (m, l) => `Gut gemacht! Dein Niveau ist ${l}. Üben wir zusammen weiter.`],
    [/^¡Ya conoces (más de )?(\d+) palabras!/, (m, more, n) => `Du kennst schon ${more ? 'mehr als ' : ''}${n} Wörter! Ich bin sehr stolz auf dich.`]
  ];
  /* ---------- Franse cursus: Lupe praat Frans (zelfde opzet als Engels) ---------- */
  const FR = {
    '¡Mira cuánto creciste esta semana!': "Regarde comme tu as progressé cette semaine !",
    '¡Practicaste todos los días de la semana! ¡Qué padre!': "Tu as pratiqué tous les jours de la semaine ! Génial !",
    'Cada día que practicas cuenta. ¡Sigue así!': "Chaque jour où tu pratiques compte. Continue comme ça !",
    '¡Cien palabras con estrella! Estoy muy orgullosa de ti.': "Cent mots avec une étoile ! Je suis très fière de toi.",
    '¡Doscientas cincuenta palabras con estrella! ¡Increíble!': "Deux cent cinquante mots avec une étoile ! Incroyable !",
    '¡Quinientas palabras con estrella! ¡Ahora tú eres la estrella!': "Cinq cents mots avec une étoile ! Maintenant, c’est toi la star !",
    '¡Hola! Te quedaste a mitad de una lección. ¿Seguimos donde ibas?': 'Salut ! Tu as laissé une leçon en cours. On reprend là où tu en étais ?',
    '¡Plan cumplido! Lo que hagas ahora es extra.': 'Programme terminé ! Tout ce que tu fais maintenant, c’est du bonus.',
    '¡Plan cumplido! ¿Seguimos con la próxima lección?': 'Programme terminé ! On continue avec la leçon suivante ?',
    '¡Meta del día cumplida! Estoy muy orgullosa de ti.': 'Objectif du jour atteint ! Je suis très fière de toi.',
    '¡Órale! Ya cumpliste tu meta. Todo lo que hagas ahora es extra.': 'Bravo ! Tu as atteint ton objectif. Tout le reste, c’est du bonus.',
    '¡Qué gusto verte otra vez! Empecemos con algo cortito.': 'Quel plaisir de te revoir ! Commençons par quelque chose de court.',
    '¡Ya casi! Solo te falta una tarea.': 'On y est presque ! Il te reste une seule tâche.',
    '¡Una tarea menos! Sigue así.': 'Une tâche de moins ! Continue comme ça.',
    '¡Hoy toca la prueba de la unidad! Tú puedes.': 'Aujourd’hui, c’est le test de l’unité ! Tu vas y arriver.',
    '¡Vas muy bien hoy! Un poquito más y llegas a tu meta.': 'Tu travailles très bien aujourd’hui ! Encore un petit effort et tu atteins ton objectif.',
    'Un ratito cada día hace la diferencia. ¡Vamos!': 'Un petit moment chaque jour, ça change tout. Allez !',
    '¡Hola! Te preparé un plan para hoy. ¡Vamos!': 'Salut ! Je t’ai préparé un programme pour aujourd’hui. Allez !',
    'Casi lo logras. Repasamos un poco y lo intentamos otra vez, ¿va?': 'Tu y es presque. On révise un peu et on réessaie, d’accord ?',
    '¡Felicidades! Terminaste la unidad. ¡Qué orgullo!': 'Félicitations ! Tu as terminé l’unité. Quelle fierté !',
    '¡Listo! Buen trabajo.': 'Et voilà ! Bon travail.',
    '¡Perfecto! Sin ningún error. ¡Eres una estrella!': 'Parfait ! Aucune erreur. Tu es une star !',
    '¡Excelente trabajo! Casi sin errores.': 'Excellent travail ! Presque aucune erreur.',
    '¡Muy bien! Vas avanzando.': 'Très bien ! Tu progresses.',
    'Cada error te enseña algo. ¡Ánimo, vamos bien!': 'Chaque erreur t’apprend quelque chose. Courage, on avance bien !',
    '¡Subiste de nivel! ¡Qué padre! Se nota que practicas.': 'Tu as changé de niveau ! Génial ! On voit que tu t’entraînes.',
    'No te preocupes, a veces pasa. Repasamos juntos y lo intentas otra vez.': 'Ne t’inquiète pas, ça arrive. On révise ensemble et tu réessaies.',
    '¡Gracias por hacer la prueba! Ahora sé por dónde empezar contigo.': 'Merci d’avoir fait le test ! Maintenant, je sais par où commencer avec toi.',
    'Aquí vas a ver todo lo que aprendes. ¡Empecemos hoy!': 'Ici, tu vas voir tout ce que tu apprends. Commençons aujourd’hui !',
    'Cada palabra nueva cuenta. ¡Qué padre!': 'Chaque nouveau mot compte. Génial !',
    '¡Buen comienzo! Poco a poco se llega lejos.': 'Bon début ! Petit à petit, on va loin.',
    '¡Perfecto! ¡Qué buena memoria!': 'Parfait ! Quelle bonne mémoire !',
    '¡Muy bien jugado!': 'Très bien joué !',
    '¡Sigue así! Las palabras difíciles vuelven pronto.': 'Continue comme ça ! Les mots difficiles reviennent bientôt.',
    '¡Todo repasado! Nos vemos mañana.': 'Tout est révisé ! À demain.',
    '¡Terminaste tu plan de hoy! Abre tu cofre.': 'Tu as terminé ton programme du jour ! Ouvre ta récompense.',
    '¡Plan del día completado! ¡Qué padre!': 'Programme du jour terminé ! Génial !',
    '¡Lo lograste! Estoy muy orgullosa de ti.': 'Tu as réussi ! Je suis très fière de toi.',
    '¡Perfecto! Ahora te hablo en voz alta.': 'Parfait ! Maintenant, je te parle à voix haute.',
    '¡Perfecto! Así se dice.': 'Parfait ! C’est exactement comme ça qu’on le dit.',
    '¡Qué natural! Suenas como alguien de aquí.': 'Très naturel ! On dirait quelqu’un d’ici.',
    'Se entiende muy bien. Solo falta un detallito.': 'On te comprend très bien. Il manque juste un petit détail.',
    'Casi. Mira cómo se dice mejor.': 'Presque. Regarde comment on le dit mieux.',
    'Está bien, pero aquí suena mejor algo más formal.': 'C’est correct, mais ici, un peu plus poli, c’est mieux.',
    'Eso no contesta lo que te dijeron. ¿Lo intentas otra vez?': 'Ça ne répond pas à ce qu’on t’a dit. Tu réessaies ?',
    '¡Hola! Soy Lupe. ¿Te gusta mi voz?': 'Salut ! Je suis Lupe. Tu aimes ma voix ?',
    '¡Platiquemos! Así veo en qué te puedo ayudar.': 'Discutons ! Comme ça, je vois comment je peux t’aider.',
    '¡Vas mejorando! Cometes menos errores que antes.': 'Tu t’améliores ! Tu fais moins d’erreurs qu’avant.',
    'Mira, esto es lo que más practicaría yo.': 'Regarde, voilà ce que je travaillerais le plus.',
    'Hoy tienes más de cien repasos. Empecemos por ahí, así no se te olvida nada.': 'Aujourd’hui, tu as plus de cent révisions. Commençons par là, comme ça tu n’oublies rien.',
    '¡Llevas más de cien días seguidos! ¡Qué padre!': 'Plus de cent jours de suite ! Génial !',
    'Más de cien días seguidos. ¡No rompas la racha!': 'Plus de cent jours de suite. Ne casse pas ta série !',
    '¡Cinco seguidas! ¡Órale!': 'Cinq de suite ! Bravo !',
    '¡Diez seguidas! ¡Qué padre!': 'Dix de suite ! Génial !'
  };
  const FR_RE = [
    [/^¡Hola! Soy Lupe, tu profe de .+\.$/, () => 'Salut ! Je suis Lupe, ta prof de français.'],
    [/^¿Empezamos\? Hoy vemos: (.+)\.$/, (m, u) => 'On commence ? Aujourd’hui : ' + u + '.'],
    [/^Hoy tienes (\d+) repasos\./, (m, n) => `Aujourd’hui, tu as ${n} révisions. Commençons par là, comme ça tu n’oublies rien.`],
    [/^¡Llevas (\d+) días seguidos! ¡Qué padre!$/, (m, n) => `${n} jours de suite ! Génial !`],
    [/^(\d+) días seguidos\. ¡No rompas la racha!$/, (m, n) => `${n} jours de suite. Ne casse pas ta série !`],
    [/^¡(\d+) seguidas! ¡Imparable!$/, (m, n) => `${n} de suite ! Rien ne t’arrête !`],
    [/^¡Plan del día completado! Llevas (\d+) días seguidos\.$/, (m, n) => `Programme du jour terminé ! Ça fait ${n} jours de suite.`],
    [/^¡Bien hecho! Tu nivel es (\w+)\./, (m, l) => `Bien joué ! Ton niveau est ${l}. Continuons à travailler ensemble.`],
    [/^¡Ya conoces (más de )?(\d+) palabras!/, (m, more, n) => `Tu connais déjà ${more ? 'plus de ' : ''}${n} mots ! Je suis très fière de toi.`]
  ];
  /* ---------- Turkse cursus: Lupe praat Turks (zelfde opzet als Engels en Duits) ---------- */
  const TR = {
    '¡Mira cuánto creciste esta semana!': "Bu hafta ne kadar geliştiğine bir bak!",
    '¡Practicaste todos los días de la semana! ¡Qué padre!': "Bu hafta her gün çalıştın! Harika!",
    'Cada día que practicas cuenta. ¡Sigue así!': "Çalıştığın her gün önemli. Böyle devam et!",
    '¡Cien palabras con estrella! Estoy muy orgullosa de ti.': "Yıldızlı yüz kelime! Seninle gurur duyuyorum.",
    '¡Doscientas cincuenta palabras con estrella! ¡Increíble!': "Yıldızlı iki yüz elli kelime! İnanılmaz!",
    '¡Quinientas palabras con estrella! ¡Ahora tú eres la estrella!': "Yıldızlı beş yüz kelime! Artık yıldız sensin!",
    '¡Hola! Te quedaste a mitad de una lección. ¿Seguimos donde ibas?': 'Merhaba! Bir dersin ortasında kaldın. Kaldığın yerden devam edelim mi?',
    '¡Plan cumplido! Lo que hagas ahora es extra.': 'Plan tamam! Şimdi yaptığın her şey ekstra.',
    '¡Plan cumplido! ¿Seguimos con la próxima lección?': 'Plan tamam! Sonraki derse geçelim mi?',
    '¡Meta del día cumplida! Estoy muy orgullosa de ti.': 'Günlük hedef tamam! Seninle gurur duyuyorum.',
    '¡Órale! Ya cumpliste tu meta. Todo lo que hagas ahora es extra.': 'Harika! Hedefine ulaştın. Bundan sonrası ekstra.',
    '¡Qué gusto verte otra vez! Empecemos con algo cortito.': 'Seni tekrar görmek ne güzel! Kısa bir şeyle başlayalım.',
    '¡Ya casi! Solo te falta una tarea.': 'Az kaldı! Sadece bir görevin var.',
    '¡Una tarea menos! Sigue así.': 'Bir görev daha bitti! Böyle devam.',
    '¡Hoy toca la prueba de la unidad! Tú puedes.': 'Bugün ünite testi var! Yapabilirsin.',
    '¡Vas muy bien hoy! Un poquito más y llegas a tu meta.': 'Bugün çok iyisin! Biraz daha, sonra hedefine ulaşıyorsun.',
    'Un ratito cada día hace la diferencia. ¡Vamos!': 'Her gün birazcık çalışmak fark yaratır. Hadi!',
    '¡Hola! Te preparé un plan para hoy. ¡Vamos!': 'Merhaba! Bugün için sana bir plan hazırladım. Hadi!',
    'Casi lo logras. Repasamos un poco y lo intentamos otra vez, ¿va?': 'Neredeyse oldu. Biraz tekrar edelim, sonra yeniden deneyelim, tamam mı?',
    '¡Felicidades! Terminaste la unidad. ¡Qué orgullo!': 'Tebrikler! Üniteyi bitirdin. Seninle gurur duyuyorum!',
    '¡Listo! Buen trabajo.': 'Tamam! Aferin sana.',
    '¡Perfecto! Sin ningún error. ¡Eres una estrella!': 'Mükemmel! Hiç hata yok. Sen bir yıldızsın!',
    '¡Excelente trabajo! Casi sin errores.': 'Harika iş! Neredeyse hiç hata yok.',
    '¡Muy bien! Vas avanzando.': 'Çok güzel! İlerliyorsun.',
    'Cada error te enseña algo. ¡Ánimo, vamos bien!': 'Her hata sana bir şey öğretir. Hadi, iyi gidiyoruz!',
    '¡Subiste de nivel! ¡Qué padre! Se nota que practicas.': 'Bir seviye atladın! Harika! Çalıştığın belli oluyor.',
    'No te preocupes, a veces pasa. Repasamos juntos y lo intentas otra vez.': 'Merak etme, bazen olur. Birlikte tekrar edelim, sonra yeniden dene.',
    '¡Gracias por hacer la prueba! Ahora sé por dónde empezar contigo.': 'Testi yaptığın için teşekkürler! Artık nereden başlayacağımızı biliyorum.',
    'Aquí vas a ver todo lo que aprendes. ¡Empecemos hoy!': 'Öğrendiğin her şeyi burada göreceksin. Hadi bugün başlayalım!',
    'Cada palabra nueva cuenta. ¡Qué padre!': 'Her yeni kelime önemli. Harika!',
    '¡Buen comienzo! Poco a poco se llega lejos.': 'Güzel bir başlangıç! Adım adım uzağa gidilir.',
    '¡Perfecto! ¡Qué buena memoria!': 'Mükemmel! Hafızan çok iyi!',
    '¡Muy bien jugado!': 'Çok güzel oynadın!',
    '¡Sigue así! Las palabras difíciles vuelven pronto.': 'Böyle devam! Zor kelimeler yakında tekrar gelecek.',
    '¡Todo repasado! Nos vemos mañana.': 'Hepsini tekrar ettin! Yarın görüşürüz.',
    '¡Terminaste tu plan de hoy! Abre tu cofre.': 'Bugünkü planını bitirdin! Sandığını aç.',
    '¡Plan del día completado! ¡Qué padre!': 'Günün planı tamam! Harika!',
    '¡Lo lograste! Estoy muy orgullosa de ti.': 'Başardın! Seninle gurur duyuyorum.',
    '¡Perfecto! Ahora te hablo en voz alta.': 'Mükemmel! Artık seninle sesli konuşuyorum.',
    '¡Perfecto! Así se dice.': 'Mükemmel! Tam da böyle söylenir.',
    '¡Qué natural! Suenas como alguien de aquí.': 'Çok doğal! Buralı biri gibi konuşuyorsun.',
    'Se entiende muy bien. Solo falta un detallito.': 'Çok iyi anlaşılıyor. Sadece küçük bir ayrıntı eksik.',
    'Casi. Mira cómo se dice mejor.': 'Neredeyse. Bak, nasıl daha iyi söylenir.',
    'Está bien, pero aquí suena mejor algo más formal.': 'Olur, ama burada biraz daha kibar söylemek daha iyi.',
    'Eso no contesta lo que te dijeron. ¿Lo intentas otra vez?': 'Bu, sana söylenene cevap değil. Bir daha dener misin?',
    '¡Hola! Soy Lupe. ¿Te gusta mi voz?': 'Merhaba! Ben Lupe. Sesimi beğendin mi?',
    '¡Platiquemos! Así veo en qué te puedo ayudar.': 'Hadi konuşalım! Böylece sana nasıl yardım edebileceğimi görürüm.',
    '¡Vas mejorando! Cometes menos errores que antes.': 'Gittikçe iyi oluyorsun! Eskisinden daha az hata yapıyorsun.',
    'Mira, esto es lo que más practicaría yo.': 'Bak, ben en çok bunu çalışırdım.',
    'Hoy tienes más de cien repasos. Empecemos por ahí, así no se te olvida nada.': 'Bugün yüzden fazla tekrarın var. Oradan başlayalım, böylece hiçbir şeyi unutmazsın.',
    '¡Llevas más de cien días seguidos! ¡Qué padre!': 'Yüz günden fazla aralıksız çalıştın! Harika!',
    'Más de cien días seguidos. ¡No rompas la racha!': 'Yüz günden fazla aralıksız. Seriyi bozma!',
    '¡Cinco seguidas! ¡Órale!': 'Art arda beş doğru! Süper!',
    '¡Diez seguidas! ¡Qué padre!': 'Art arda on doğru! Harika!'
  };
  const TR_RE = [
    [/^¡Hola! Soy Lupe, tu profe de .+\.$/, () => 'Merhaba! Ben Lupe, Türkçe öğretmenin.'],
    [/^¿Empezamos\? Hoy vemos: (.+)\.$/, (m, u) => 'Başlayalım mı? Bugünün konusu: ' + u + '.'],
    [/^Hoy tienes (\d+) repasos\./, (m, n) => `Bugün ${n} tekrarın var. Oradan başlayalım, böylece hiçbir şeyi unutmazsın.`],
    [/^¡Llevas (\d+) días seguidos! ¡Qué padre!$/, (m, n) => `${n} gün aralıksız çalıştın! Harika!`],
    [/^(\d+) días seguidos\. ¡No rompas la racha!$/, (m, n) => `${n} gün aralıksız. Seriyi bozma!`],
    [/^¡(\d+) seguidas! ¡Imparable!$/, (m, n) => `Art arda ${n} doğru! Seni kimse durduramaz!`],
    [/^¡Plan del día completado! Llevas (\d+) días seguidos\.$/, (m, n) => `Günün planı tamam! ${n} gündür aralıksız çalışıyorsun.`],
    [/^¡Bien hecho! Tu nivel es (\w+)\./, (m, l) => `Aferin! Seviyen ${l}. Birlikte çalışmaya devam edelim.`],
    [/^¡Ya conoces (más de )?(\d+) palabras!/, (m, more, n) => `Artık ${n}${more ? ' kelimeden fazla' : ' kelime'} biliyorsun! Seninle gurur duyuyorum.`]
  ];
  /* Per doeltaal (met Nederlandse uitleg) de vertaling van Lupes vaste zinnen. Nieuwe taal: lijst + patronen toevoegen;
     de test controleert dat geen enkele zin Spaans blijft. Zonder rij praat Lupe Spaans. */
  const LOCS = { en: { map: EN, re: EN_RE }, de: { map: DE, re: DE_RE }, fr: { map: FR, re: FR_RE, fix: s => s.replace(/ ([?!:;])/g, '\u00a0$1') },
    tr: { map: TR, re: TR_RE } };
  const LOC = (S.course && S.course.ui === 'nl' && LOCS[S.course.target]) || null;
  const lineLang = LOC ? S.course.target : 'es';
  function locText(es) {
    const fix = LOC.fix || (x => x); // bijv. Frans: vaste spatie vóór ? en !
    if (LOC.map[es]) return fix(LOC.map[es]);
    for (const [re, fn] of LOC.re) { const m = String(es).match(re); if (m) return fix(fn(...m)); }
    return null;
  }
  /* Een zin van Lupe in de taal van de cursus: { es, nl, lang } of een losse tekst. */
  function loc(line) {
    if (!line || !(LOC || D)) return line;
    // nm: «Lupe» in een vaste zin wordt de naam van de docent van deze cursus («Ich bin Bärbel»)
    if (typeof line === 'string') return nm((LOC && locText(line)) || line);
    if (line.lang && line.lang !== 'es') return line;
    const tx = LOC && locText(line.es);
    return tx ? Object.assign({}, line, { es: nm(tx), lang: lineLang }) : Object.assign({}, line, { es: nm(line.es) });
  }
  /* Een losse vaste zin hardop (stemtest, stem aan). */
  const sayLine = text => say(loc(text), lineLang);

  S.Tutor = Object.assign(LUPE, { svg, avatar, say, sayLine, loc, lineLang, spoken, setTalking, hookSpeech, coach, hero, coachOn, lines: L });
})(window.SPT);
