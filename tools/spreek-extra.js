/* Wat de app nog meer voorleest dan de vaste lesstof: zinnen die pas tijdens het oefenen ontstaan.
   Zonder opname valt de app daar terug op de apparaatstem (robotachtig), dus ook deze zinnen worden ingesproken.
   - na een goed antwoord: het antwoord zoals jij het gaf (elk goed alternatief van een vertaal- of invulzin, elke helft van «el chico / la chica»)
   - 🖼️ Kijken en zeggen (js/plaatjes.js): klok, straatje, namen, gustar, ser/estar, wederkerend, voorzetsels
   - 🧪 andere aanpak (js/strategie.js): dictee van vervoegingen («él es»)
   - de invulzin met het gat (stukken rond ___) en het ingevulde antwoord
   Gebruik: require('./spreek-extra')(S) → lijst met teksten (doeltaal van de geladen cursus).
   tools/tts-texts.js neemt ze op; tests/run.js controleert dat elke tekst een opname heeft. */
'use strict';

/* Vaste volgorde van «toevallige» keuzes, zodat elke run dezelfde lijst geeft. */
function seeded(seed) {
  let x = seed >>> 0 || 1;
  return () => { x ^= x << 13; x >>>= 0; x ^= x >>> 17; x ^= x << 5; x >>>= 0; return x / 4294967296; };
}
/* Hoe vaak we elke plaatjesmaker laten draaien: tot er niets nieuws meer bijkomt (gemeten: klok en wederkerend tot ± 1300 rondes, de rest binnen 300). */
const PIC_ROUNDS = { reflexive: 3000, time: 3000, 'c|llamarse|pres': 1000 };

module.exports = function spreekExtra(S, opt = {}) {
  const out = new Set(), Sp = S.Speech, G = S.Gen;
  const add = t => { if (t && /\p{L}/u.test(String(t))) out.add(String(t).trim()); };
  const gap = s => (Sp.gapParts(s) || []).forEach(p => p && add(p));
  /* Wat lesson.js na het antwoord voorleest (renderFeedback: sayIt) voor elk antwoord dat goed gerekend wordt. */
  function item(it) {
    if (!it) return;
    if (it.sentence) gap(it.sentence);
    if (it.audio) add(it.audio);
    if (it.speakPrompt) add(it.prompt);
    if (it.kind === 'listen' || it.kind === 'speak') add(it.text);
    const say = it.speakAnswer || it.sentence || it.word;
    if (!say) return;
    const answers = it.kind === 'mc' ? [it.answer] : (it.answers || []).concat(it.syn || []);
    answers.forEach(a => add(it.sentence ? it.sentence.replace('___', a) : a));
    if (it.person && it.answers) it.answers.forEach(a => add(it.person + ' ' + a));
  }
  const units = S.C.all();
  for (const u of units) {
    S.C.words(u).forEach(w => item(G.wordItem(w, 'type', u)));
    u.ex.forEach((e, i) => item(G.normEx(e, u, i)));
    [u.dialogue && u.dialogue.q, u.reading && u.reading.q, u.cultura && u.cultura.q].forEach(qs => (qs || []).forEach(q => item(G.normEx(q, null, null, { noSrs: true }))));
  }
  // vervoegen en 🧪 dictee van een vervoeging («él es», eerste persoon van het label): de werkwoorden en tijden van de units
  if (S.conj && S.course.target === 'es') {
    const seen = new Set();
    for (const u of units) for (const v of u.verbs || []) for (const t of u.tenses || []) {
      if (seen.has(v + '|' + t) || !S.conj.table(v, t)) continue;
      seen.add(v + '|' + t);
      S.conj.personsFor(t).forEach(p => {
        S.conj.alternatives(v, t, p).forEach(add);
        add((S.conj.personLabel(t, p).split(' / ')[0] + ' ' + S.conj.conj(v, t, p)).trim());
      });
    }
  }
  // 🖼️ Kijken en zeggen: de zinnen worden met toeval samengesteld; we laten elke maker vaak genoeg draaien
  if (S.Pic && S.course.target === 'es' && opt.pics !== false) {
    const M = opt.Math || Math, keep = M.random;
    M.random = seeded(opt.seed || 20270102);
    try {
      ['time', 'contractions', 'c|llamarse|pres', 'ser-estar', 'reflexive', 'prepositions', 'gustar'].forEach(k => {
        if (!S.Pic.has(k)) return;
        const n = Math.round((PIC_ROUNDS[k] || 300) * (opt.picScale || 1));
        for (let r = 0; r < n; r++) S.Pic.items(k, 8).forEach(item);
      });
    } finally { M.random = keep; }
  }
  return [...out];
};
module.exports.seeded = seeded;
