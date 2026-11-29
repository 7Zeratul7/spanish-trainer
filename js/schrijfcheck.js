/* ✍️ Zelfcontrole bij een schrijfopdracht, zonder AI.
   S.SchrijfCheck.report(text, task, unit) controleert lengte, zinnen, woorden uit de unit, hoofdletter en leestekens,
   en woorden waar (waarschijnlijk) een accent of speciale letter ontbreekt. S.SchrijfCheck.render(...) toont het overzicht.
   Taalonafhankelijk: werkt voor elke cursus met de woordenlijst van de unit en de voorbeeldtekst. */
(function (S) {
  'use strict';
  const h = S.U.h;
  const ES = () => S.course.ui === 'es';
  const L = (nl, es) => ES() ? es : nl;
  const TL = () => S.course.target;
  const C = () => S.check;
  // Woorden die met én zonder accent bestaan (es: esta/está, si/sí …): daar geen accent-tip.
  const BOTH = { es: 'esta este estas estos ese esa si el tu mi como que donde cuando quien mas se de te solo aun cual cuanto cuantos cuanta cuantas porque', fr: 'a ou la des du sur', de: '', tr: '', en: '', nl: '' };

  const split = s => String(s || '').replace(/\([^)]*\)/g, ' ').split(/\s*\/\s*/).map(x => C().bare(x)).filter(x => x && x.length > 1);
  function stripArt(b) { const a = S.lang && S.lang.arts; return a ? b.replace(a, '') : b; }
  const countWords = t => (C().norm(t).match(/\S+/g) || []).length;
  const countSentences = t => String(t).split(/[.!?…]+(?:\s|$)/).filter(x => x.trim().split(/\s+/).length >= 2).length;

  function vocabOf(u) { return (u && u.vocab || []).map(v => ({ show: String(v[0]).replace(/[¿?¡!]/g, '').trim(), forms: [...new Set(split(v[0]).flatMap(b => [b, stripArt(b)]).filter(x => x.length > 1))] })); }
  function uses(textBare, words, f) {
    if (f.includes(' ')) return (' ' + textBare + ' ').includes(' ' + f + ' ');
    if (f.length >= 4) return words.some(w => w.startsWith(f) && w.length - f.length <= 6); // ook vervoegd of met uitgang (perros, ailem)
    return words.includes(f);
  }

  function report(text, task, u) {
    const t = String(text || '').trim(), tb = C().bare(t), words = tb.split(' ').filter(Boolean);
    const model = (task && task.model) || '', mw = countWords(model), ms = Math.max(1, countSentences(model));
    const n = countWords(t), ns = countSentences(t);
    const voc = vocabOf(u);
    const used = voc.filter(v => v.forms.some(f => uses(tb, words, f)));
    const mb = C().bare(model), mwords = mb.split(' ');
    const tips = voc.filter(v => !used.includes(v) && v.forms.some(f => uses(mb, mwords, f))).slice(0, 5);
    const needWords = Math.max(8, Math.round(mw * 0.6)), needUsed = Math.min(3, Math.max(1, voc.length));
    // accenten / speciale letters: een woord dat zonder accent gelijk is aan een bekend woord mét accent
    const known = new Map();
    const both = new Set((BOTH[TL()] || '').split(' ').filter(Boolean));
    [model, ...(u && u.vocab || []).map(v => v[0])].join(' ').replace(/\([^)]*\)/g, ' ').split(/[\s/]+/).map(w => C().norm(w)).filter(w => w.length > 1)
      .forEach(w => { const b = C().bare(w); if (b !== w && !both.has(b)) known.set(b, w); });
    const plainKnown = new Set(C().norm(model).split(' '));
    const accents = [...new Set(C().norm(t).split(' '))].filter(w => known.has(w) && !plainKnown.has(w)).map(w => [w, known.get(w)]).slice(0, 5);
    const first = t.match(/\p{L}/u), up = s => (S.upper ? S.upper(s) : s.toUpperCase());
    const punct = [];
    if (first && first[0] !== up(first[0])) punct.push(L('Begin je tekst met een hoofdletter.', 'Empieza tu texto con mayúscula.'));
    if (t && !/[.!?…)»"]\s*$/.test(t)) punct.push(L('Sluit je laatste zin af met een punt, uitroepteken of vraagteken.', 'Termina la última frase con punto, signo de exclamación o de interrogación.'));
    if (TL() === 'es') {
      if ((t.match(/\?/g) || []).length > (t.match(/¿/g) || []).length) punct.push(L('Spaans: een vraag begint met ¿ (¿Cómo estás?).', 'En español la pregunta empieza con ¿ (¿Cómo estás?).'));
      if ((t.match(/!/g) || []).length > (t.match(/¡/g) || []).length) punct.push(L('Spaans: een uitroep begint met ¡ (¡Hola!).', 'En español la exclamación empieza con ¡ (¡Hola!).'));
    }
    if (TL() === 'de') {
      const lowerNouns = voc.map(v => (v.show.match(/^(?:der|die|das)\s+([A-ZÄÖÜ][\wäöüß]+)/) || [])[1]).filter(nn => nn && new RegExp('(^|[\\s,.!?])' + nn.toLowerCase() + '($|[\\s,.!?])').test(t));
      if (lowerNouns.length) punct.push(L('Duits: zelfstandige naamwoorden krijgen een hoofdletter (' + lowerNouns.slice(0, 3).join(', ') + ').', 'Alemán: los sustantivos van con mayúscula (' + lowerNouns.slice(0, 3).join(', ') + ').'));
    }
    const rows = [
      { ok: n >= needWords, ic: '📏', txt: L(n + ' woorden', n + ' palabras'), tip: n >= needWords ? L('Mooie lengte.', 'Buena extensión.') : L('Schrijf nog wat meer: het voorbeeld heeft ±' + mw + ' woorden.', 'Escribe un poco más: el ejemplo tiene unas ' + mw + ' palabras.') },
      { ok: ns >= Math.min(3, ms), ic: '🧩', txt: L(ns + (ns === 1 ? ' zin' : ' zinnen'), ns + (ns === 1 ? ' frase' : ' frases')), tip: ns >= Math.min(3, ms) ? '' : L('Probeer minstens ' + Math.min(3, ms) + ' zinnen.', 'Intenta escribir al menos ' + Math.min(3, ms) + ' frases.') },
      { ok: used.length >= needUsed, ic: '📚', txt: L(used.length + ' woorden uit deze unit', used.length + ' palabras de esta unidad'), words: used.map(v => v.show).slice(0, 10), tip: used.length >= needUsed ? '' : L('Gebruik meer woorden uit de unit.', 'Usa más palabras de la unidad.'), more: tips.map(v => v.show) },
      { ok: !punct.length, ic: '✍️', txt: L('Hoofdletters en leestekens', 'Mayúsculas y puntuación'), list: punct },
      { ok: !accents.length, ic: TL() === 'tr' ? '🔤' : '´', txt: TL() === 'es' || TL() === 'fr' ? L('Accenten', 'Acentos') : L('Speciale letters', 'Letras especiales'), list: accents.map(([w, k]) => L('Bedoel je «' + k + '»? Je schreef «' + w + '».', '¿Quieres decir «' + k + '»? Escribiste «' + w + '».')) }
    ];
    return { rows, score: rows.filter(r => r.ok).length, total: rows.length, n, used: used.length };
  }

  function render(r) {
    const box = h('div', { class: 'sc-check', 'data-notr': '' },
      h('div', { class: 'eyebrow' }, L('✅ Zelfcontrole', '✅ Autocorrección') + ' · ' + r.score + '/' + r.total));
    r.rows.forEach(row => {
      const el = h('div', { class: 'sc-row' + (row.ok ? ' ok' : ' todo') },
        h('span', { class: 'sc-mark' }, row.ok ? '✓' : '•'), h('span', { class: 'sc-ic' }, row.ic),
        h('div', { class: 'grow' }, h('b', null, row.txt), row.tip ? h('div', { class: 'small muted' }, row.tip) : null,
          row.words && row.words.length ? h('div', { class: 'sc-chips' }, row.words.map(w => h('span', { class: 'chip ok', lang: TL() }, w))) : null,
          row.more && row.more.length ? h('div', { class: 'small' }, L('Uit het voorbeeld: ', 'Del ejemplo: '), row.more.map((w, i) => [i ? ', ' : '', h('i', { lang: TL() }, w)])) : null,
          row.list && row.list.length ? h('ul', { class: 'small sc-list' }, row.list.map(x => h('li', null, x))) : null));
      box.append(el);
    });
    box.append(h('p', { class: 'small muted' }, L('De app controleert de vorm, niet of alles klopt. Vergelijk je tekst daarna met het voorbeeld.', 'La app revisa la forma, no si todo es correcto. Después compara tu texto con el ejemplo.')));
    return box;
  }

  S.SchrijfCheck = { report, render };
})(window.SPT);
