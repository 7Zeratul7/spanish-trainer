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
    setTimeout(() => { Speech.say(it.npc); const last = log.lastChild; if (last && last.scrollIntoView) last.scrollIntoView({ block: 'nearest' }); }, 250);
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
    function choose(i, heard) {
      if (ctx.answered()) return;
      const o = it.opts[i], ok = !bad(o);
      btns.forEach((b, j) => { b.disabled = true; if (!bad(it.opts[j])) b.classList.add('right'); });
      if (!ok) btns[i].classList.add('wrong');
      const said = ok ? o : firstGood;
      log.append(meBubble(said[0]));
      out.innerHTML = '';
      if (heard) out.append(h('div', { class: 'small muted' }, L('Ik hoorde: ', 'Escuché: '), h('span', { lang: TL() }, '«' + heard + '»')));
      if (ok) out.append(h('div', { class: 'gs-ok small', 'data-notr': '' }, '✓ ', said[1]));
      else out.append(h('div', { class: 'gs-why', 'data-notr': '' }, h('b', null, '✗ '), why(o)));
      const m = wrap.querySelector('.gs-mic'); if (m) m.remove();
      Speech.say(said[0]);
      ctx.submit({ ok, user: o[0], expected: firstGood[0], silent: ok, why: ok ? '' : why(o) });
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
          if (best && best.s >= 0.6) { mic.remove(); status.remove(); choose(best.i, best.a); }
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
