/* Overzetten van een ander webadres.
   De browser bewaart de voortgang per webadres. Toen Marks GitHub-account van naam veranderde (markbus7 → 7Zeratul7),
   verhuisde de app van markbus7.github.io naar 7zeratul7.github.io en begon alles daar leeg. Wie synchroniseert, krijgt
   zijn voortgang via de gist terug; wie dat niet deed, had hem alleen nog op het oude adres.
   Een kleine pagina op het oude adres (tools/oude-adres/index.html) leest de opslag daar en stuurt hem hierheen:
   - in de link: …/spanish-trainer/#overzetten=<gegevens> (z. = gzip, j. = gewoon), of
   - als bestand, dat je via «Back-up terugzetten» inleest.
   Tokens en AI-sleutels gaan nooit mee. Bestaande voortgang hier wordt samengevoegd, niet overschreven. */
(function (S) {
  'use strict';
  const TYPE = 'spt-overzetten';
  const SECRET = k => k === 'spt.sync' || /\.sync$/.test(k) || /aikey$/i.test(k);
  const STORE = k => k === 'spt.v1' || /^spt\.p\.[a-z0-9]+(\.[a-z]{2}-[a-z]{2})?$/.test(k);

  const b64u = bytes => { let s = ''; for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000)); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
  const unb64u = s => { s = String(s).replace(/-/g, '+').replace(/_/g, '/'); while (s.length % 4) s += '='; const bin = atob(s), out = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i); return out; };
  async function pipe(bytes, stream) { return new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(stream)).arrayBuffer()); }

  /** Gegevens → tekst voor in de link. */
  async function encode(obj) {
    const raw = new TextEncoder().encode(JSON.stringify(obj));
    if (typeof CompressionStream !== 'undefined') { try { return 'z.' + b64u(await pipe(raw, new CompressionStream('gzip'))); } catch (e) { /* dan zonder */ } }
    return 'j.' + b64u(raw);
  }
  /** Tekst uit de link → gegevens. */
  async function decode(str) {
    str = String(str || '');
    const kind = str.slice(0, 2), bytes = unb64u(str.slice(2));
    let raw = bytes;
    if (kind === 'z.') {
      if (typeof DecompressionStream === 'undefined') throw new Error('Deze browser kan de gegevens niet uitpakken. Gebruik het bestand.');
      raw = await pipe(bytes, new DecompressionStream('gzip'));
    } else if (kind !== 'j.') throw new Error('Onbekende gegevens');
    return check(JSON.parse(new TextDecoder().decode(raw)));
  }
  function check(obj) {
    if (!obj || obj.type !== TYPE || !obj.keys || typeof obj.keys !== 'object') throw new Error('Dit zijn geen overzetgegevens van de app');
    return obj;
  }
  const isPayload = obj => !!(obj && obj.type === TYPE && obj.keys);

  /** Korte beschrijving voor de vraag «overzetten?»: per profiel naam, cursussen en XP. */
  function describe(obj) {
    const keys = obj.keys, out = [];
    let reg = null; try { reg = JSON.parse(keys['spt.profiles'] || 'null'); } catch (e) { reg = null; }
    const list = reg && Array.isArray(reg.list) && reg.list.length ? reg.list : [{ id: 'main', courses: ['es-nl'] }];
    const P = S.Profiles;
    list.forEach(p => {
      const courses = Array.isArray(p.courses) && p.courses.length ? p.courses : ['es-nl'];
      let xp = 0, name = p.name || '';
      courses.forEach(c => {
        const k = P ? P.storeKey(p.id, c) : (c === 'es-nl' ? (p.id === 'main' ? 'spt.v1' : 'spt.p.' + p.id) : 'spt.p.' + p.id + '.' + c);
        try { const d = JSON.parse(keys[k] || 'null'); if (d) { xp += d.xp || 0; if (!name) name = d.name || ''; } } catch (e) { /* negeer */ }
      });
      out.push({ id: p.id, name: name || (p.id === 'main' ? 'Profiel 1' : 'Profiel'), courses, xp });
    });
    return out;
  }

  /** Overzetgegevens hier opslaan. Profielen en cursussen worden toegevoegd; bestaande voortgang wordt samengevoegd. Geeft het aantal geschreven sleutels. */
  function apply(obj) {
    check(obj);
    const keys = obj.keys, Store = S.Store;
    let n = 0;
    const get = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
    const set = (k, v) => { localStorage.setItem(k, v); n++; };
    // 1. profielenregister: profielen erbij, cursuslijsten samenvoegen
    if (keys['spt.profiles']) {
      let inc = null, cur = null;
      try { inc = JSON.parse(keys['spt.profiles']); } catch (e) { inc = null; }
      try { cur = JSON.parse(get('spt.profiles') || 'null'); } catch (e) { cur = null; }
      if (inc && Array.isArray(inc.list)) {
        if (!cur || !Array.isArray(cur.list) || !cur.list.length) cur = S.Profiles && S.Profiles.reg ? JSON.parse(JSON.stringify(S.Profiles.reg)) : { active: 'main', list: [], pin: '' };
        inc.list.forEach(p => {
          if (!p || !p.id) return;
          const mine = cur.list.find(q => q.id === p.id);
          if (!mine) { cur.list.push(Object.assign({}, p)); return; }
          // Staat er hier voor dit profiel nog niets (nieuw apparaat/adres)? Dan de volgorde en actieve cursus van het oude adres
          // overnemen, zodat bv. iemand die Engels leert ook in het Engels uitkomt en niet in een lege Spaanse cursus.
          const empty = (mine.courses || ['es-nl']).every(c => {
            let d = null; try { d = JSON.parse(get(S.Profiles.storeKey(p.id, c)) || 'null'); } catch (e) { d = null; }
            return !d || (!d.xp && !Object.keys(d.units || {}).length && !(d.placement && d.placement.done));
          });
          const first = empty && Array.isArray(p.courses) && p.courses.length ? p.courses : (mine.courses || ['es-nl']);
          const cs = first.slice();
          (mine.courses || ['es-nl']).concat(p.courses || []).forEach(c => { if (!cs.includes(c)) cs.push(c); });
          mine.courses = cs;
          if (empty && p.course && cs.includes(p.course)) mine.course = p.course;
          if (!mine.name && p.name) mine.name = p.name;
          if ((!mine.avatar || mine.avatar === '🙂') && p.avatar) mine.avatar = p.avatar;
        });
        if (!cur.pin && inc.pin) cur.pin = inc.pin;
        set('spt.profiles', JSON.stringify(cur));
      }
    }
    // 2. voortgang per profiel en cursus
    Object.keys(keys).forEach(k => {
      if (k === 'spt.profiles' || SECRET(k) || !/^spt\./.test(k)) return;
      const v = keys[k]; if (typeof v !== 'string') return;
      const here = get(k);
      if (STORE(k)) {
        let inc = null; try { inc = JSON.parse(v); } catch (e) { return; }
        if (!inc || typeof inc !== 'object') return;
        if (inc.settings) inc.settings.aiKey = '';
        if (!here) { set(k, JSON.stringify(inc)); return; }
        let loc = null; try { loc = JSON.parse(here); } catch (e) { loc = null; }
        const merged = loc && Store ? Store.mergeStates(loc, inc) : inc;
        if (merged.settings) merged.settings.aiKey = '';
        set(k, JSON.stringify(merged));
      } else if (here == null) set(k, v); // overige instellingen alleen als ze hier nog niet bestaan
    });
    return n;
  }

  /** Bij het starten: staat er #overzetten=… in de link? Dan die tekst teruggeven en de link opschonen. */
  function take() {
    const m = /^#overzetten=(.+)$/.exec(location.hash || '');
    if (!m) return null;
    try { history.replaceState(null, '', location.pathname + location.search + '#/'); } catch (e) { location.hash = '#/'; }
    return m[1];
  }

  /** Vragen of de meegekomen voortgang hier mag worden opgeslagen, en daarna herladen. */
  async function offer(src) {
    let obj;
    try { obj = typeof src === 'string' ? await decode(src) : check(src); }
    catch (e) { if (S.toast) S.toast('⚠️ Overzetten lukte niet: ' + e.message); return false; }
    const who = describe(obj), CN = S.CNAME || (c => c);
    const text = document.createElement('span');
    text.style.whiteSpace = 'pre-line';
    text.textContent = 'Deze voortgang komt van het oude adres van de app:\n\n' +
      who.map(p => '• ' + p.name + ': ' + p.courses.map(CN).join(', ') + ' (' + p.xp + ' XP)').join('\n') +
      '\n\nHij wordt bij de voortgang op dit apparaat gezet. Wat hier al staat, blijft bewaard en wordt samengevoegd.';
    S.confirm('📦 Voortgang overzetten?', text, 'Overzetten', () => {
      try { apply(obj); S.toast('✅ Voortgang overgezet'); setTimeout(() => location.reload(), 600); }
      catch (e) { S.toast('⚠️ Overzetten lukte niet: ' + e.message); }
    });
    return true;
  }

  S.Overzetten = { TYPE, encode, decode, describe, apply, take, offer, isPayload };
})(window.SPT);
