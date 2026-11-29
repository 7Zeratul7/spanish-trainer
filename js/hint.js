/* Hints bij typvragen, voor elke cursus (taalonafhankelijk).
   Volgorde per woord, en elke hint geeft ÉLK woord iets meer:
     1e hint: lidwoord + eerste letter, de rest als streepjes (je ziet meteen hoe lang elk woord is);
     2e hint: alle klinkers erbij (c a _ _ → je herkent de vorm van het woord het snelst);
     daarna:  één medeklinker meer per woord, van links naar rechts.
   De laatste letter van een woord blijft altijd verborgen (die verraadt vaak het geslacht of de vervoeging),
   behalve bij woorden van één letter. Een woord zonder extra klinkers slaat de klinkerstap over en krijgt
   meteen een medeklinker, zodat elke hint in elk woord iets oplevert. */
(function (S) {
  'use strict';
  // lidwoorden die bij de eerste hint meteen helemaal zichtbaar worden, per taal van het antwoord
  const ARTICLES = {
    es: ['el', 'la', 'los', 'las', 'un', 'una'],
    nl: ['de', 'het', 'een'],
    en: ['the', 'a', 'an'],
    fr: ['le', 'la', 'les', 'un', 'une', 'des'],
    de: ['der', 'die', 'das', 'den', 'dem', 'des', 'ein', 'eine', 'einen', 'einem', 'einer'],
    tr: []
  };
  const isL = c => /[\p{L}\p{N}]/u.test(c);
  // klinker = letter waarvan de grondletter a e i o u is (dus ook á, é, ä, ö, ü, è, ê …), plus het Turkse ı
  const isVowel = c => c === 'ı' || /^[aeiou]$/i.test(c.normalize('NFD').replace(/[\u0300-\u036f]/g, ''));
  function lang() { return (S.course && S.course.target) || 'es'; }
  function splitArticle(ans, lg) {
    const list = ARTICLES[lg || lang()] || ARTICLES.es;
    if ((lg || lang()) === 'fr') { const m = ans.match(/^l['’]/i); if (m) return [m[0], ans.slice(m[0].length)]; }
    const m = ans.match(/^(\S+)\s+/);
    if (m && list.includes(m[1].toLowerCase()) && ans.slice(m[0].length).trim()) return [m[0], ans.slice(m[0].length)];
    return ['', ans];
  }
  // per woord: de stappen (lijst met letterposities) in onthulvolgorde
  function wordSteps(chars) {
    const idx = chars.map((c, i) => isL(c) ? i : -1).filter(i => i >= 0);
    if (idx.length <= 1) return idx.length ? [[idx[0]]] : [];
    const first = idx[0], mid = idx.slice(1, -1); // idx[idx.length - 1] = laatste letter: blijft verborgen
    const steps = [[first]];
    const vowels = mid.filter(i => isVowel(chars[i]));
    if (vowels.length) { vowels.vowels = true; steps.push(vowels); }
    mid.filter(i => !vowels.includes(i)).forEach(i => steps.push([i]));
    return steps;
  }
  /* mask(antwoord, n) → { text, max, next }: text = wat er na n hints te zien is, max = aantal mogelijke hints,
     next = 'vowels' als de volgende hint de klinkers geeft, anders 'letter' (of null als er niets meer komt). */
  function mask(ans, n, lg) {
    const [art, rest] = splitArticle(String(ans || '').trim(), lg);
    const words = rest.trim().split(/\s+/).filter(Boolean).map(w => [...w]);
    const steps = words.map(wordSteps);
    const max = Math.max(1, ...steps.map(s => s.length));
    const text = art + words.map((w, wi) => {
      const shown = new Set(steps[wi].slice(0, n).flat());
      return w.map((c, i) => !isL(c) || shown.has(i) ? c : '_').join('\u202f'); // smalle harde spatie: een woord breekt niet midden in de streepjes
    }).join('   ');
    let next = null;
    if (n < max) next = n === 1 && steps.some(s => s[1] && s[1].vowels) ? 'vowels' : 'letter';
    return { text, max, next };
  }
  S.Hint = { mask, isVowel, ARTICLES };
})(window.SPT);
