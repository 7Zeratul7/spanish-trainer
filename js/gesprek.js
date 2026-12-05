/* 💬 Oefengesprek zonder AI: een vooraf geschreven gesprek per unit (bij het rollenspel van de unit).
   Je docent speelt de rol uit het scenario; jij kiest, of zegt hardop, wat je terugzegt. Een fout of onhandig
   antwoord krijgt uitleg. Werkt zonder API-sleutel en telt als «spreken» in het dagplan.

   Lesstof: content/<cursus>/gesprekken.js vult S.GESPREKKEN[unit-id] = {
     who: 'Lotte',                                  // wie de docent speelt
     turns: [[zin, vertaling, [opties]], …],         // wat de ander zegt + jouw keuzes
     end: [zin, vertaling]                           // afsluiter van de ander
   }
   Een optie is [tekst, vertaling] (goed) of [tekst, '✗ uitleg'] (fout of onhandig). Er mogen meer goede opties zijn.
   {me} in een optie wordt je voornaam. Uitzonderingen noem je in de uitleg altijd met «Excepción/Uitzondering» en de reden. */
(function (S) {
  'use strict';
  const { U, Speech, Sound } = S;
  const h = U.h;
  const ES = () => S.course.ui === 'es';
  const L = (nl, es) => ES() ? es : nl;
  const TL = () => S.course.target;
  const data = () => S.GESPREKKEN || {};
  const name = () => ((S.Store.state.name || '').trim().split(/\s+/)[0]) || (ES() ? 'Ana' : 'Sam');
  const fill = t => String(t).replace(/\{me\}/g, name());
  const bad = o => typeof o[1] === 'string' && o[1].charAt(0) === '✗';
  const why = o => o[1].replace(/^✗\s*/, '');

  /* Wat de ander zegt is ingesproken (tools/tts-texts.js): Spaans in naamruimte 'gs', «Op reis» met de stem van het land. */
  function sayNpc(t) {
    const ns = [Speech.placeNs, S.course.ns ? null : 'gs'].find(n => n && Speech.hasClip(t, n));
    return Speech.say(t, ns ? { clipNs: ns } : {});
  }
  /* De vaste reactie van de docent die de AI kiest (S.Tutor.lines.react): ingesproken, met haar eigen stem. */
  function lupeReact(id) {
    const T = S.Tutor, line = T && T.lines.react && T.lines.react[id];
    if (!line) return null;
    const l = T.loc(line);
    if (S.Store.state.settings.tutorVoice !== false) T.say(l.es, l.lang || 'es');
    return h('div', { class: 'gs-lupe' }, T.avatar ? T.avatar(40, 'mini') : null,
      h('div', null, h('div', { class: 'gs-lupe-es', lang: l.lang || 'es' }, l.es), l.nl && S.course.ui === 'nl' ? h('div', { class: 'small muted' }, l.nl) : null));
  }

  function get(u) { const id = typeof u === 'string' ? u : u && u.id; return id && data()[id] || null; }
  function has(u) { return !!get(u); }

  /** De oefenronde: per beurt een gespreksvraag, daarna je eigen zinnen nog eens hardop. */
  function session(u) {
    const g = get(u); if (!g) return null;
    const hist = [], items = [];
    const sc = u.scenario || {};
    g.turns.forEach(([npc, tr, opts], i) => {
      items.push({ kind: 'chat', who: g.who, unit: u.id, n: i, of: g.turns.length, goal: i === 0 ? sc.goal : '', scene: i === 0 ? sc.nl : '',
        hist: hist.slice(), npc, tr, opts: U.shuffle(opts.map(o => [fill(o[0]), o[1]])), prompt: npc, tag: 'chat', skill: 'speak' });
      const good = opts.find(o => !bad(o));
      hist.push([npc, fill(good[0])]);
    });
    items.push({ kind: 'chat', who: g.who, unit: u.id, end: true, hist: hist.slice(), npc: g.end[0], tr: g.end[1], skill: 'speak' });
    // je eigen (goede) zinnen nog een keer hardop
    const mine = U.sample(g.turns.map(t => t[2].find(o => !bad(o))).filter(o => o[0].split(' ').length >= 3), 2);
    mine.forEach(o => items.push({ kind: 'speak', text: fill(o[0]), nl: o[1], tag: 'chat', skill: 'speak' }));
    return { title: '💬 ' + L('Oefengesprek', 'Conversación') + ' · ' + u.title, items, mode: 'learn' };
  }

  /* ---------- weergave in de les (S.Lesson.R.chat) ---------- */
  function npcBubble(who, text, tr, opt = {}) {
    const T = S.Tutor;
    const body = h('div', { class: 'bubble-body' },
      h('div', { class: 'gs-who', 'data-notr': '' }, who),
      h('div', { class: 'gs-line' }, h('span', { lang: TL() }, text), opt.speak !== false ? S.Lesson.speakBtn(text) : null));
    if (tr) {
      const t = h('div', { class: 'gs-tr small muted', hidden: !opt.showTr, 'data-notr': '' }, tr);
      body.append(t);
      if (!opt.showTr) body.append(h('button', { class: 'btn link small gs-trb', type: 'button', onclick: e => { t.hidden = false; e.currentTarget.remove(); } }, L('👁 Vertaling', '👁 Traducción')));
    }
    return h('div', { class: 'msg assistant' }, T && T.avatar ? T.avatar(40, 'mini') : null, body);
  }
  function meBubble(text) { return h('div', { class: 'msg user' }, h('div', { class: 'bubble-body', lang: TL() }, text)); }

  function render(it, ctx) {
    const wrap = h('div', { class: 'gs' });
    if (it.scene) wrap.append(h('div', { class: 'gs-scene' }, h('b', { 'data-notr': '' }, '🎭 ' + it.scene), it.goal ? h('small', { 'data-notr': '' }, '🎯 ' + it.goal) : null));
    wrap.append(h('div', { class: 'instr' }, it.end ? L('Einde van het gesprek', 'Fin de la conversación') : L('Wat zeg je terug?', '¿Qué le contestas?') + (it.of ? ' · ' + (it.n + 1) + '/' + it.of : '')));
    const log = h('div', { class: 'gs-log' });
    it.hist.forEach(([npc, mine]) => log.append(npcBubble(it.who, npc, null, { speak: false }), meBubble(mine)));
    log.append(npcBubble(it.who, it.npc, it.tr, { showTr: !!it.end }));
    wrap.append(log);
    setTimeout(() => { sayNpc(it.npc); const last = log.lastChild; if (last && last.scrollIntoView) last.scrollIntoView({ block: 'nearest' }); }, 250);
    if (it.end) {
      wrap.append(h('p', { class: 'small muted gs-done' }, L('👏 Goed gedaan! Zeg nu twee van jouw zinnen nog een keer hardop.', '👏 ¡Bien hecho! Ahora di otra vez en voz alta dos de tus frases.')));
      ctx.free();
      return wrap;
    }
    const out = h('div', { class: 'gs-out' });
    const opts = h('div', { class: 'options one-col' });
    const btns = it.opts.map((o, i) => h('button', { class: 'opt', type: 'button', 'data-k': i + 1, onclick: () => choose(i) }, h('span', { class: 'k' }, i + 1), h('span', { lang: TL() }, o[0])));
    opts.append(...btns);
    wrap.append(opts);
    const firstGood = it.opts.find(o => !bad(o));
    /* own: { text, fixed, why, react } = eigen antwoord dat de AI goedkeurde (regisseur); het gesprek gaat verder vanaf optie i. */
    function choose(i, heard, own) {
      if (ctx.answered()) return;
      const o = it.opts[i], ok = !bad(o);
      btns.forEach((b, j) => { b.disabled = true; if (!bad(it.opts[j])) b.classList.add('right'); });
      if (!ok) btns[i].classList.add('wrong');
      const said = ok ? o : firstGood;
      log.append(meBubble(own ? own.text : said[0]));
      out.innerHTML = '';
      if (heard && !own) out.append(h('div', { class: 'small muted' }, L('Ik hoorde: ', 'Escuché: '), h('span', { lang: TL() }, '«' + heard + '»')));
      if (own) out.append(ownCard(own, o));
      else if (ok) out.append(h('div', { class: 'gs-ok small', 'data-notr': '' }, '✓ ', said[1]));
      else out.append(h('div', { class: 'gs-why', 'data-notr': '' }, h('b', null, '✗ '), why(o)));
      wrap.querySelectorAll('.gs-mic,.gs-own').forEach(m => m.remove());
      if (!own) Speech.say(said[0]);
      ctx.submit({ ok, user: own ? own.text : o[0], expected: firstGood[0], silent: ok, why: ok ? '' : why(o) });
    }
    /* Uitleg bij een eigen antwoord: Lupes (ingesproken) reactie, je zin verbeterd en wat de AI erover zegt. */
    function ownCard(r, o) {
      const box = h('div', { class: 'gs-ai' });
      const react = lupeReact(r.react); if (react) box.append(react);
      const same = S.check && S.check.norm ? S.check.norm(r.fixed || '') === S.check.norm(r.text) : (r.fixed || '').trim() === r.text.trim();
      if (r.fixed && !same) box.append(h('div', { class: 'gs-fixed' }, h('span', { class: 'small muted', 'data-notr': '' }, L('Beter: ', 'Mejor: ')), h('b', { lang: TL() }, r.fixed), S.Lesson.speakBtn(r.fixed)));
      if (r.why) box.append(h('div', { class: 'small', 'data-notr': '' }, r.why));
      if (o && r.ok) box.append(h('div', { class: 'small muted', 'data-notr': '' }, L('Het gesprek gaat verder alsof je zei: ', 'La conversación sigue como si dijeras: '), h('span', { lang: TL() }, '«' + o[0] + '»')));
      return box;
    }
    /* 🎬 AI als regisseur: een eigen antwoord (getypt of gezegd) laat de AI beoordelen. Ze kiest de voorbereide optie
       die erbij past en een vaste reactie van de docent; past het niet, dan mag je het nog een keer proberen. */
    let asking = false;
    async function judge(text, heard) {
      text = String(text || '').trim();
      if (!text || asking || ctx.answered()) return;
      asking = true; out.innerHTML = ''; out.append(h('div', { class: 'small muted gs-wait' }, L('Lupe luistert…', 'Lupe escucha…')));
      try {
        const r = await S.AI.checkChat({ who: it.who, scene: it.scene || '', npc: it.npc, opts: it.opts, user: text });
        r.text = text;
        if (ctx.answered()) return;
        if (r.ok && r.pick >= 0) { choose(r.pick, heard, r); return; }
        out.innerHTML = '';
        out.append(ownCard(r, null), h('div', { class: 'small muted' }, L('Probeer het nog eens, of kies een antwoord hierboven.', 'Inténtalo otra vez o elige una respuesta arriba.')));
      } catch (e) {
        out.innerHTML = ''; out.append(h('div', { class: 'small warn' }, '⚠️ ' + e.message + ' ' + L('Kies je antwoord hierboven.', 'Elige tu respuesta arriba.')));
      } finally { asking = false; }
    }
    const aiOn = !!(S.AI && S.AI.enabled && S.AI.enabled());
    if (aiOn) {
      const inp = h('input', { class: 'input', type: 'text', lang: TL(), autocomplete: 'off', autocapitalize: 'sentences', spellcheck: 'false', placeholder: L('Of typ je eigen antwoord…', 'O escribe tu propia respuesta…'),
        onkeydown: e => { e.stopPropagation(); if (e.key === 'Enter') { e.preventDefault(); judge(inp.value); } } });
      wrap.append(h('div', { class: 'gs-own' }, h('div', { class: 'row gap' }, inp, h('button', { class: 'btn', type: 'button', onclick: () => judge(inp.value) }, L('Zeg het', 'Decir'))),
        h('p', { class: 'small muted' }, L('🎬 Lupe kiest hoe het gesprek verdergaat op basis van wat jij zegt.', '🎬 Lupe decide cómo sigue la conversación según lo que dices.'))));
    }
    ctx.keys = k => { const n = +k; if (n >= 1 && n <= btns.length) btns[n - 1].click(); };
    // 🎙️ ook hardop antwoorden: de app kiest de optie die het meest lijkt op wat je zei
    if (Speech.canListen()) {
      const live = S.Mic.live(); Speech.warmMic();
      const status = h('div', { class: 'muted small center' }, L('Of tik op de microfoon en zeg je antwoord hardop', 'O toca el micrófono y di tu respuesta en voz alta'));
      const mic = h('button', { class: 'mic', type: 'button', 'aria-label': 'Start opnemen' }, '🎙️');
      let tries = 0;
      mic.onclick = async () => {
        if (mic.classList.contains('rec')) { live.state('stopping'); Speech.stopListening(); return; }
        Speech.stop(); mic.classList.add('rec'); status.textContent = ''; live.start();
        try {
          const alts = await Speech.listen(live.hooks({ expect: it.opts.map(o => o[0]) }));
          mic.classList.remove('rec'); live.hide(); tries++;
          let best = null;
          alts.forEach(a => it.opts.forEach((o, i) => { const s = S.check.spoken(a, o[0]).score; if (!best || s > best.s) best = { s, i, a }; }));
          // met AI: alleen een (bijna) letterlijke optie direct kiezen; iets anders beoordeelt de AI (regisseur)
          if (best && best.s >= (aiOn ? 0.85 : 0.6)) { mic.remove(); status.remove(); choose(best.i, best.a); }
          else if (aiOn && alts[0]) { status.textContent = ''; judge(alts[0], alts[0]); }
          else { status.textContent = L('Dat herkende ik niet goed', 'No te entendí bien') + (best ? ': «' + best.a + '»' : '') + '. ' + (tries >= 2 ? L('Kies je antwoord hierboven.', 'Elige tu respuesta arriba.') : L('Probeer het nog eens.', 'Inténtalo otra vez.')); Sound.bad(); }
        } catch (e) { mic.classList.remove('rec'); live.fail(e); }
      };
      wrap.append(h('div', { class: 'gs-mic' }, h('div', { class: 'center' }, mic), live.el, status));
    }
    wrap.append(out);
    ctx.auto();
    return wrap;
  }

  function hook() { if (S.Lesson && S.Lesson.R) S.Lesson.R.chat = render; }
  hook();

  S.Gesprek = { get, has, session };
})(window.SPT);
